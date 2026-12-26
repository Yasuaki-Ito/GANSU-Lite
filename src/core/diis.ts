/** DIIS (Direct Inversion in the Iterative Subspace) — port of GANSU diis.hpp */

import { solveLinearSystem } from '../linalg/solve';
import { copyToFloatArray, type FloatArray } from '../linalg/matrix';

export class DIIS {
  private readonly maxSize: number;
  private readonly minSize: number;
  private readonly fockHistory: FloatArray[] = [];
  private readonly errorHistory: FloatArray[] = [];

  constructor(maxSize = 8, minSize = 2) {
    this.maxSize = maxSize;
    this.minSize = minSize;
  }

  push(fock: FloatArray, error: FloatArray) {
    this.fockHistory.push(copyToFloatArray(fock));
    this.errorHistory.push(copyToFloatArray(error));

    if (this.fockHistory.length > this.maxSize) {
      this.fockHistory.shift();
      this.errorHistory.shift();
    }
  }

  canExtrapolate(): boolean {
    return this.fockHistory.length >= this.minSize;
  }

  /** Extrapolate a new Fock matrix from the history */
  extrapolate(): FloatArray {
    const m = this.fockHistory.length;
    const n = m + 1; // B matrix is (m+1) x (m+1) with Lagrange constraint
    const vecSize = this.fockHistory[0].length;

    // Build B matrix: B[i][j] = <e_i | e_j>, plus Lagrange multiplier row/col
    // B-matrix solve stays Float64Array for numerical stability (small matrix)
    const B = new Float64Array(n * n);
    const rhs = new Float64Array(n);

    for (let i = 0; i < m; i++) {
      for (let j = i; j < m; j++) {
        let dot = 0;
        for (let k = 0; k < this.errorHistory[i].length; k++) {
          dot += this.errorHistory[i][k] * this.errorHistory[j][k];
        }
        B[i * n + j] = dot;
        B[j * n + i] = dot;
      }
      // Lagrange constraint
      B[i * n + m] = -1;
      B[m * n + i] = -1;
    }
    B[m * n + m] = 0;
    rhs[m] = -1;

    // Solve B * c = rhs
    const c = solveLinearSystem(B, rhs, n);

    // New Fock = sum c_i * F_i
    const newFock = copyToFloatArray(new Float64Array(vecSize));
    for (let i = 0; i < m; i++) {
      for (let k = 0; k < vecSize; k++) {
        newFock[k] += c[i] * this.fockHistory[i][k];
      }
    }

    return newFock;
  }

  /**
   * Drop the entries whose error adds no new direction to the newer ones. The equations
   * are singular with them, and the coefficients arbitrary: in H2/STO-3G the error of a
   * spin has a single degree of freedom, so already three entries are too many.
   */
  dropDependent() {
    const newest = this.errorHistory[this.errorHistory.length - 1];
    const directions: FloatArray[] = [];
    for (let i = this.errorHistory.length - 2; i >= 0; i--) {
      const d = this.errorHistory[i].map((e, k) => e - newest[k]);
      const norm = Math.sqrt(dotProduct(d, d));
      for (let pass = 0; pass < 2; pass++) {
        for (const q of directions) {
          const c = dotProduct(q, d);
          for (let k = 0; k < d.length; k++) d[k] -= c * q[k];
        }
      }
      const rest = Math.sqrt(dotProduct(d, d));
      if (rest > 1e-4 * norm) {
        directions.push(d.map(v => v / rest));
      } else {
        this.fockHistory.splice(i, 1);
        this.errorHistory.splice(i, 1);
      }
    }
  }

  reset() {
    this.fockHistory.length = 0;
    this.errorHistory.length = 0;
  }
}

function dotProduct(a: FloatArray, b: FloatArray): number {
  let s = 0;
  for (let k = 0; k < a.length; k++) s += a[k] * b[k];
  return s;
}

/**
 * DIIS over the spin channels of a Fock matrix. By default each channel is extrapolated
 * on its own. Coupled, the channels share one set of coefficients and dependent history
 * entries are dropped; the SCF uses this whenever alpha and beta differ. Independent
 * coefficients mix Fock matrices of different iterations between the spins, and the UHF
 * then wanders for hundreds of iterations (GANSU2: computeFockMatrixDIIS_UHF).
 */
export class ChannelDIIS {
  private readonly maxHist: number;
  private instances: DIIS[] = [];
  private coupled = false;

  constructor(maxHist: number) {
    this.maxHist = maxHist;
  }

  push(fock: FloatArray[], error: FloatArray[]) {
    const f = this.coupled ? [concat(fock)] : fock;
    const e = this.coupled ? [concat(error)] : error;
    while (this.instances.length < f.length) this.instances.push(new DIIS(this.maxHist, 2));
    for (let ch = 0; ch < f.length; ch++) {
      this.instances[ch].push(f[ch], e[ch]);
      if (this.coupled) this.instances[ch].dropDependent();
    }
  }

  canExtrapolate(): boolean {
    return this.instances[0].canExtrapolate();
  }

  /** One extrapolated Fock matrix per channel; size = elements in a channel */
  extrapolate(size: number): FloatArray[] {
    const out = this.instances.map(d => d.extrapolate());
    if (!this.coupled) return out;
    const all = out[0];
    return Array.from({ length: all.length / size }, (_, ch) => all.slice(ch * size, (ch + 1) * size));
  }

  /** Forget the history; the coupling stays as it is unless given */
  reset(coupleChannels = this.coupled) {
    this.instances = [];
    this.coupled = coupleChannels;
  }
}

function concat(parts: FloatArray[]): FloatArray {
  const out = new Float64Array(parts.reduce((s, p) => s + p.length, 0));
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}
