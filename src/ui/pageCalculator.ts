/** Runs the calculations of a demo page in a Web Worker, one at a time, so that the page stays responsive */

import { runPageJob, type PageEvent, type PageJob, type PageResult, type SCFPageJob, type HessianPageJob } from '../core/pageJob';
import type { PageWorkerMessage } from '../core/pageWorker';

/** The run was stopped by the user */
export class Cancelled extends Error {
  constructor() { super('Cancelled'); }
}

type Input<J extends PageJob> = Omit<J, 'kind' | 'basisGBS' | 'baseUrl'> & { basis: string };

const basisTexts = new Map<string, Promise<string>>();
function loadBasis(name: string): Promise<string> {
  let text = basisTexts.get(name);
  if (!text) {
    text = fetch(`${import.meta.env.BASE_URL}basis/${name.toLowerCase()}.gbs`).then(r => {
      if (!r.ok) throw new Error(`Failed to load basis set: ${name}`);
      return r.text();
    });
    text.catch(() => basisTexts.delete(name)); // try again next time
    basisTexts.set(name, text);
  }
  return text;
}

export class PageCalculator {
  private worker?: Worker; // kept between the jobs, as it has to load WASM
  private workerFailed = false;
  private stopped = false;
  private abort?: () => void;

  /** Call at the start of a run, which may consist of many jobs */
  begin(): void { this.stopped = false; }

  /** Stop the run: the job at work and any that follow fail with Cancelled */
  stop(): void {
    this.stopped = true;
    this.abort?.();
  }

  scf(input: Input<SCFPageJob>, onEvent?: (e: PageEvent) => void) {
    return this.start<SCFPageJob>('scf', input, onEvent);
  }

  hessian(input: Input<HessianPageJob>, onEvent?: (e: PageEvent) => void) {
    return this.start<HessianPageJob>('hessian', input, onEvent);
  }

  private async start<J extends PageJob>(
    kind: J['kind'], { basis, ...input }: Input<J>, onEvent: (e: PageEvent) => void = () => {},
  ): Promise<PageResult<J>> {
    const basisGBS = await loadBasis(basis);
    if (this.stopped) throw new Cancelled();
    const job = { ...input, kind, basisGBS, baseUrl: import.meta.env.BASE_URL } as unknown as J;
    if (!this.workerFailed) {
      const result = await this.runInWorker(job, onEvent);
      if (result) return result;
      console.warn('The Web Worker failed: calculating on the main thread');
      this.workerFailed = true;
    }
    return this.runHere(job, onEvent);
  }

  /** Null if there is no working Worker */
  private runInWorker<J extends PageJob>(job: J, onEvent: (e: PageEvent) => void): Promise<PageResult<J> | null> {
    return new Promise((resolve, reject) => {
      let worker: Worker;
      try {
        worker = this.worker ??= new Worker(new URL('../core/pageWorker.ts', import.meta.url), { type: 'module' });
      } catch {
        resolve(null);
        return;
      }
      const drop = () => { worker.terminate(); this.worker = undefined; };
      this.abort = () => { drop(); reject(new Cancelled()); };
      worker.onerror = () => { drop(); resolve(null); };
      worker.onmessage = ({ data }: MessageEvent<PageWorkerMessage>) => {
        if (data.type === 'event') onEvent(data.event);
        else if (data.type === 'result') resolve(data.result as PageResult<J>);
        else reject(new Error(data.message));
      };
      worker.postMessage(job);
    }).finally(() => { this.abort = undefined; }) as Promise<PageResult<J> | null>;
  }

  private async runHere<J extends PageJob>(job: J, onEvent: (e: PageEvent) => void): Promise<PageResult<J>> {
    await new Promise(r => setTimeout(r, 0)); // let the page draw, and a click on Stop through
    if (this.stopped) throw new Cancelled();
    return runPageJob(job, event => {
      if (this.stopped) throw new Cancelled();
      onEvent(event);
    });
  }
}
