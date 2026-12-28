/** Web Worker for SCF computation — runs the Calculator's job off the main thread */

import { runSCFJob, type WorkerRequest } from './scfJob';

self.onmessage = (e: MessageEvent<WorkerRequest>) => runSCFJob(e.data, msg => self.postMessage(msg));
