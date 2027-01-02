/** Web Worker of the demo pages: runs their calculations off the main thread */

import { runPageJob, type PageEvent, type PageJob, type PageResult } from './pageJob';

export type PageWorkerMessage =
  | { type: 'event'; event: PageEvent }
  | { type: 'result'; result: PageResult<PageJob> }
  | { type: 'error'; message: string };

const post = (message: PageWorkerMessage) => self.postMessage(message);

self.onmessage = async (e: MessageEvent<PageJob>) => {
  try {
    post({ type: 'result', result: await runPageJob(e.data, event => post({ type: 'event', event })) });
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) });
  }
};
