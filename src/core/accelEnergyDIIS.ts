/**
 * EDIIS and ADIIS: the next Fock matrix is an interpolation Σ c_i F_i (c_i ≥ 0, Σ c_i = 1) of
 * the previous ones, with the coefficients that minimise an estimate of the energy of the
 * interpolated density. Close to convergence, where interpolation is slow, DIIS takes over.
 *
 * With ⟨A, B⟩ = Σ_s tr(A_s B_s) over the spins, the HF energy of D = Σ c_i D_i is
 *   EDIIS:  Σ_i c_i E_i − ¼ Σ_ij c_i c_j ⟨F_i − F_j, D_i − D_j⟩           (JCP 116, 8255 (2002))
 *   ADIIS:  E_n + Σ_i c_i ⟨F_n, D_i − D_n⟩ + ½ Σ_ij c_i c_j ⟨F_i − F_n, D_j − D_n⟩
 *           with n the newest iteration                                 (JCP 132, 054109 (2010))
 * Both are exact and equal there; with a functional, they are two approximations.
 */

import type { SCFAccelerator, SCFAccelInput, SCFAccelOutput } from './scfAccelerator';
import { copyToFloatArray, type FloatArray } from '../linalg/matrix';
import { solveLinearSystem } from '../linalg/solve';
import { ChannelDIIS } from './diis';

/** Iterations to interpolate between: the minimisation visits every subset of them */
const MAX_INTERPOLATED = 10;

interface Entry {
  fock: FloatArray[];
  /** Per spin, for the energy */
  spinFock: FloatArray[];
  spinDensity: FloatArray[];
  energy: number;
}

export class AccelEnergyDIIS implements SCFAccelerator {
  readonly name: string;
  private readonly diis: ChannelDIIS;
  private history: Entry[] = [];

  constructor(
    private readonly kind: 'EDIIS' | 'ADIIS', private readonly maxHist = 8,
    private readonly switchThreshold = 0.1,
  ) {
    this.name = `${kind}+DIIS`;
    this.diis = new ChannelDIIS(maxHist);
  }

  accelerate(input: SCFAccelInput): SCFAccelOutput {
    this.diis.push(input.fock, input.error);
    this.history.push({
      fock: input.fock.map(copyToFloatArray),
      spinFock: (input.spinFock ?? input.fock).map(copyToFloatArray),
      spinDensity: (input.spinDensity ?? input.density).map(copyToFloatArray),
      energy: input.energy,
    });
    if (this.history.length > Math.min(this.maxHist, MAX_INTERPOLATED)) this.history.shift();

    const error = Math.max(...input.error.map(e => Math.sqrt(dot(e, e))));
    if (error < this.switchThreshold && this.diis.canExtrapolate()) {
      return { fock: this.diis.extrapolate(input.numBasis * input.numBasis) };
    }

    const { linear, quadratic } = this.energyEstimate(input.spinWeight ?? 1);
    const c = minimizeOnSimplex(linear, quadratic);
    return {
      fock: input.fock.map((f, ch) => {
        const out = copyToFloatArray(new Float64Array(f.length));
        this.history.forEach((h, i) => {
          if (c[i] !== 0) for (let k = 0; k < out.length; k++) out[k] += c[i] * h.fock[ch][k];
        });
        return out;
      }),
    };
  }

  /** The estimate as linear·c + ½ c·quadratic·c, up to a constant */
  private energyEstimate(weight: number): { linear: Float64Array; quadratic: Float64Array } {
    const m = this.history.length;
    const n = m - 1;
    const FD = new Float64Array(m * m); // ⟨F_i, D_j⟩
    this.history.forEach((a, i) => this.history.forEach((b, j) => {
      a.spinFock.forEach((f, s) => { FD[i * m + j] += weight * dot(f, b.spinDensity[s]); });
    }));
    const linear = new Float64Array(m);
    const quadratic = new Float64Array(m * m);
    for (let i = 0; i < m; i++) {
      linear[i] = this.kind === 'EDIIS'
        ? this.history[i].energy - this.history[n].energy
        : FD[n * m + i] - FD[n * m + n];
      for (let j = 0; j < m; j++) {
        const about = (i: number, j: number, k: number, l: number) => // ⟨F_i − F_j, D_k − D_l⟩
          FD[i * m + k] - FD[i * m + l] - FD[j * m + k] + FD[j * m + l];
        quadratic[i * m + j] = this.kind === 'EDIIS'
          ? -0.5 * about(i, j, i, j)
          : 0.5 * (about(i, n, j, n) + about(j, n, i, n));
      }
    }
    return { linear, quadratic };
  }

  reset(coupleChannels?: boolean) {
    this.history = [];
    this.diis.reset(coupleChannels);
  }
}

/**
 * Global minimum of g·c + ½ c·H·c with c ≥ 0 and Σ c = 1. H need not be positive, so there can
 * be several local minima; each of them is the stationary point of the face it lies on.
 */
export function minimizeOnSimplex(g: Float64Array, H: Float64Array): Float64Array {
  const m = g.length;
  let best = new Float64Array(m);
  let bestValue = Infinity;
  for (let face = 1; face < 1 << m; face++) {
    const on: number[] = [];
    for (let i = 0; i < m; i++) if (face & (1 << i)) on.push(i);
    const k = on.length;
    // Differences to the first vertex: (k − 1) free coefficients
    const [o] = on;
    const A = new Float64Array((k - 1) * (k - 1));
    const b = new Float64Array(k - 1);
    for (let p = 1; p < k; p++) {
      const i = on[p];
      b[p - 1] = -(g[i] - g[o] + H[i * m + o] - H[o * m + o]);
      for (let q = 1; q < k; q++) {
        const j = on[q];
        A[(p - 1) * (k - 1) + q - 1] = H[i * m + j] - H[i * m + o] - H[o * m + j] + H[o * m + o];
      }
    }
    const x = solveLinearSystem(A, b, k - 1);
    const c = new Float64Array(m);
    c[o] = 1 - x.reduce((s, v) => s + v, 0);
    for (let p = 1; p < k; p++) c[on[p]] = x[p - 1];
    if (!on.every(i => c[i] >= 0)) continue; // also NaN
    let value = 0;
    for (const i of on) {
      value += g[i] * c[i];
      for (const j of on) value += 0.5 * c[i] * H[i * m + j] * c[j];
    }
    if (value < bestValue) {
      bestValue = value;
      best = c;
    }
  }
  return best;
}

function dot(a: FloatArray, b: FloatArray): number {
  let s = 0;
  for (let k = 0; k < a.length; k++) s += a[k] * b[k];
  return s;
}
