/**
 * Internal stability of an SCF solution — port of GANSU2's --uhf_stability, extended to
 * RHF and ROHF.
 *
 * The SCF stops at any stationary point, saddle points included: stretched H2 started
 * from a spin-symmetric guess stays on the RHF curve although a lower UHF solution
 * exists. The lowest eigenvalue of the orbital Hessian A+B for real UHF→UHF rotations
 * tells the two apart, and its eigenvector is the way down (the "internal" analysis of
 * PySCF's uhf.stability).
 *
 * A trial vector x stacks the alpha block, then the beta block, each nvir × nocc
 * (row-major). Virtuals are counted up to numMO, so the fake orbitals of the null
 * directions never take part.
 */

import { Matrix } from '../linalg/matrix';
import { matmul, matmulAtB, matmulABt } from '../linalg/matmul';
import { jacobiEigen } from '../linalg/eigendecomposition';

/** Below this the solution is reported as unstable (same value as PySCF). */
export const UNSTABLE_THRESHOLD = -1e-5;

const RESIDUAL_THRESHOLD = 1e-5;
const MAX_ITERATIONS = 60;
const MAX_SUBSPACE = 40;
const CHECKED_ROOTS = 3;

/**
 * V_s = J[D_α + D_β] − K[D_s] for D_s = Y_s C_occ,sᵀ + C_occ,s Y_sᵀ, given the
 * n × nocc factors Y_s = C_vir,s x_s.
 */
export type ResponseBuilder = (Y: [Matrix, Matrix]) => [Matrix, Matrix];

export interface StabilityProblem {
  /** MO coefficients per spin (n × n, occupied first) */
  coeff: [Matrix, Matrix];
  /** Fock matrices of these orbitals, AO basis */
  fock: [Matrix, Matrix];
  nocc: [number, number];
  /** Real orbitals: the first numMO columns of coeff */
  numMO: number;
  response: ResponseBuilder;
}

export interface StabilityResult {
  eigenvalue: number;
  vector: Float64Array;
  converged: boolean;
  /** The rotation each element of the vector belongs to (RHF, ROHF) */
  pairs?: OrbitalPair[];
}

/** Columns [from, to) of A */
export function columns(A: Matrix, from: number, to: number): Matrix {
  const R = new Matrix(A.rows, to - from);
  for (let i = 0; i < A.rows; i++) {
    for (let j = from; j < to; j++) R.data[i * R.cols + j - from] = A.data[i * A.cols + j];
  }
  return R;
}

function dot(a: Float64Array, b: Float64Array): number {
  let s = 0;
  for (let k = 0; k < a.length; k++) s += a[k] * b[k];
  return s;
}

/** Lowest eigenvalue of the orbital Hessian by Davidson; null if there is no rotation. */
export async function lowestStabilityEigenvalue(p: StabilityProblem): Promise<StabilityResult | null> {
  const spins = [0, 1].map(s => {
    const nocc = p.nocc[s], nvir = p.numMO - nocc;
    const Cocc = columns(p.coeff[s], 0, nocc);
    const Cvir = columns(p.coeff[s], nocc, p.numMO);
    return {
      nocc, nvir, Cocc, Cvir, size: nocc * nvir,
      Foo: matmul(matmulAtB(Cocc, p.fock[s]), Cocc),
      Fvv: matmul(matmulAtB(Cvir, p.fock[s]), Cvir),
    };
  });
  const dim = spins[0].size + spins[1].size;
  if (dim === 0) return null;

  // Diagonal ε_a − ε_i, from the Fock matrix itself: the stored orbital energies belong
  // to the accelerated Fock matrix, which a level shift moves.
  const diag = new Float64Array(dim);
  let at = 0;
  for (const { nocc, nvir, Foo, Fvv } of spins) {
    for (let a = 0; a < nvir; a++) {
      for (let i = 0; i < nocc; i++) diag[at++] = Fvv.data[a * nvir + a] - Foo.data[i * nocc + i];
    }
  }

  const applyHessian = (x: Float64Array): Float64Array => {
    let off = 0;
    const X = spins.map(({ nocc, nvir, size }) => {
      const m = new Matrix(nvir, nocc, x.slice(off, off + size));
      off += size;
      return m;
    });
    const V = p.response([matmul(spins[0].Cvir, X[0]), matmul(spins[1].Cvir, X[1])]);
    const sigma = new Float64Array(dim);
    off = 0;
    spins.forEach(({ Cocc, Cvir, Foo, Fvv, size }, s) => {
      const R = matmul(matmulAtB(Cvir, V[s]), Cocc);
      const FX = matmul(Fvv, X[s]);
      const XF = matmul(X[s], Foo);
      for (let k = 0; k < size; k++) sigma[off + k] = R.data[k] + FX.data[k] - XF.data[k];
      off += size;
    });
    return sigma;
  };

  return lowestEigenvalue(diag, applyHessian);
}

/** Rotations of one set of orbitals shared by both spins: [upper, lower] orbital of each. */
export type OrbitalPair = [number, number];

/**
 * The same for RHF and ROHF, where one set of orbitals serves both spins. The rotations
 * connect the closed, open and virtual spaces: nocc = [closed + open, closed].
 *
 * With K the rotation, D_s the occupations and F_s the Fock matrices over the orbitals,
 *   E(K) = E + ½ Σ_s tr(F_s [K,[K,D_s]]) + ½ Σ_s tr(V_s [K,D_s]).
 * A single spin is not stationary in ROHF, so the first term needs all blocks of F_s.
 *
 * Null also if no pair of orbitals is closer than stableGap in energy.
 */
export async function lowestRestrictedStability(
  p: Omit<StabilityProblem, 'coeff' | 'response'> & { coeff: Matrix; response: () => ResponseBuilder },
  stableGap = Infinity,
): Promise<StabilityResult | null> {
  const n = p.numMO;
  const C = columns(p.coeff, 0, n);
  const F = p.fock.map(f => matmul(matmulAtB(C, f), C));
  const [occupied, closed] = p.nocc;
  const space = (i: number) => (i < closed ? 0 : i < occupied ? 1 : 2);

  const pairs: OrbitalPair[] = [];
  for (let a = closed; a < n; a++) {
    for (let i = 0; i < occupied; i++) if (space(a) > space(i)) pairs.push([a, i]);
  }
  if (pairs.length === 0) return null;

  // ε_a − ε_i, averaged over the spins as the rest: a doubly occupied orbital then
  // counts as in the UHF Hessian
  let smallestGap = Infinity;
  const diag = new Float64Array(pairs.map(([a, i]) => {
    let d = 0;
    F.forEach((f, s) => {
      if (i >= p.nocc[s] || a < p.nocc[s]) return;
      const gap = f.data[a * n + a] - f.data[i * n + i];
      smallestGap = Math.min(smallestGap, gap);
      d += 0.5 * gap;
    });
    return d;
  }));
  if (smallestGap > stableGap) return null;
  const response = p.response();

  const applyHessian = (x: Float64Array): Float64Array => {
    const K = generator(pairs, x, n, 1);
    const Y = p.nocc.map(no => matmul(C, columns(K, 0, no))) as [Matrix, Matrix];
    const V = response(Y).map(v => matmul(matmulAtB(C, v), C));
    const sigma = new Float64Array(pairs.length);
    F.forEach((f, s) => {
      const no = p.nocc[s];
      const occ = (i: number) => (i < no ? 1 : 0);
      const FK = matmul(f, K).data, KF = matmul(K, f).data;
      // [K,D] for the diagonal D
      const dD = new Matrix(n, n);
      for (let r = 0; r < n; r++) {
        for (let q = 0; q < n; q++) dD.data[r * n + q] = K.data[r * n + q] * (occ(q) - occ(r));
      }
      const DF = matmul(dD, f).data, FD = matmul(f, dD).data;
      pairs.forEach(([a, i], k) => {
        const ai = a * n + i;
        const w = occ(a) - occ(i);
        const M = 0.5 * (w * (FK[ai] - KF[ai]) + DF[ai] - FD[ai]);
        sigma[k] -= 0.5 * (M + w * V[s].data[ai]);
      });
    });
    return sigma;
  };

  return { ...await lowestEigenvalue(diag, applyHessian), pairs };
}

/** Lowest eigenvalue of a symmetric operator by Davidson */
async function lowestEigenvalue(
  diag: Float64Array, applyHessian: (x: Float64Array) => Float64Array,
): Promise<StabilityResult> {
  const dim = diag.length;
  const V: Float64Array[] = [];
  const S: Float64Array[] = [];
  /** Orthonormalise x against V and append it with its σ; false if nothing is left. */
  const extend = (x: Float64Array): boolean => {
    for (let pass = 0; pass < 2; pass++) {
      const before = Math.sqrt(dot(x, x));
      if (before < 1e-12) return false;
      for (let k = 0; k < dim; k++) x[k] /= before;
      for (const v of V) {
        const d = dot(v, x);
        for (let k = 0; k < dim; k++) x[k] -= d * v[k];
      }
      if (Math.sqrt(dot(x, x)) < 1e-8) return false;
    }
    const norm = Math.sqrt(dot(x, x));
    for (let k = 0; k < dim; k++) x[k] /= norm;
    V.push(x);
    S.push(applyHessian(x));
    return true;
  };

  // Guesses: the smallest diagonal entries, plus one vector without any symmetry. σ keeps
  // the point-group symmetry of x, so unit vectors alone would never reach an instability
  // in an irreducible representation that none of them belongs to.
  const order = Array.from({ length: dim }, (_, k) => k).sort((a, b) => diag[a] - diag[b]);
  for (const k of order.slice(0, 4)) {
    const x = new Float64Array(dim);
    x[k] = 1;
    extend(x);
  }
  let seed = 1;
  extend(diag.map(d => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647 - 0.5) / Math.max(Math.abs(d), 0.1);
  }));

  let eigenvalue = 0;
  let vector = new Float64Array(dim);
  let converged = false;
  for (let iter = 0; iter < MAX_ITERATIONS; iter++) {
    const m = V.length;
    const G = new Matrix(m, m);
    for (let a = 0; a < m; a++) {
      for (let b = a; b < m; b++) {
        const g = 0.5 * (dot(V[a], S[b]) + dot(V[b], S[a]));
        G.set(a, b, g);
        G.set(b, a, g);
      }
    }
    const { eigenvalues, eigenvectors } = jacobiEigen(G);
    const ritz = (root: number) => {
      const x = new Float64Array(dim);
      const sigma = new Float64Array(dim);
      for (let a = 0; a < m; a++) {
        const y = eigenvectors.get(a, root);
        for (let k = 0; k < dim; k++) {
          x[k] += y * V[a][k];
          sigma[k] += y * S[a][k];
        }
      }
      const theta = eigenvalues[root];
      const residual = sigma.map((s, k) => s - theta * x[k]);
      return { theta, x, sigma, residual, norm: Math.sqrt(dot(residual, residual)) };
    };
    // Some eigenvalue lies within |r| of each Ritz value. The lowest root is trusted only
    // once the next ones cannot drop below it either: a converged root of one symmetry
    // says nothing about the others.
    const roots = Array.from({ length: Math.min(m, CHECKED_ROOTS) }, (_, k) => ritz(k));
    eigenvalue = roots[0].theta;
    vector = roots[0].x;
    const open = roots.find((r, k) =>
      r.norm >= RESIDUAL_THRESHOLD && (k === 0 || r.theta - r.norm < eigenvalue));
    if (!open) { converged = true; break; }

    if (m >= MAX_SUBSPACE) { // restart from the Ritz vectors
      V.length = 0;
      S.length = 0;
      for (const r of roots) { V.push(r.x); S.push(r.sigma); }
    }
    const correction = open.residual.map((r, k) => {
      const d = diag[k] - open.theta;
      return r / (Math.abs(d) > 1e-4 ? d : (d < 0 ? -1e-4 : 1e-4));
    });
    if (!extend(correction)) break;

    // Yield to browser event loop
    await new Promise<void>(r => setTimeout(r, 0));
  }
  return { eigenvalue, vector, converged };
}

/** exp(A) of an antisymmetric matrix (orthogonal): scaling and squaring of the Taylor series */
function expAntisymmetric(A: Matrix): Matrix {
  const n = A.rows;
  let norm = 0;
  for (let i = 0; i < n; i++) {
    let row = 0;
    for (let j = 0; j < n; j++) row += Math.abs(A.data[i * n + j]);
    norm = Math.max(norm, row);
  }
  let squarings = 0;
  while (norm > 0.25) { norm *= 0.5; squarings++; }
  const S = A.scale(0.5 ** squarings);
  let term = Matrix.identity(n);
  let sum = Matrix.identity(n);
  for (let k = 1; k <= 14; k++) {
    term = matmul(term, S).scale(1 / k);
    sum = sum.addMatrix(term);
  }
  for (let k = 0; k < squarings; k++) sum = matmul(sum, sum);
  return sum;
}

/** θK with K[a][i] = x and K[i][a] = −x for every pair (a, i) */
export function generator(pairs: OrbitalPair[], x: Float64Array, numMO: number, theta: number): Matrix {
  const K = new Matrix(numMO, numMO);
  pairs.forEach(([a, i], k) => {
    const v = theta * x[k];
    K.set(a, i, v);
    K.set(i, a, -v);
  });
  return K;
}

/** The pairs of one spin in the order of its nvir × nocc block */
export function virtualOccupiedPairs(nocc: number, numMO: number): OrbitalPair[] {
  const pairs: OrbitalPair[] = [];
  for (let a = nocc; a < numMO; a++) for (let i = 0; i < nocc; i++) pairs.push([a, i]);
  return pairs;
}

/** C·exp(K). Columns from K's size on (the null directions) are left alone. */
export function rotateOrbitals(C: Matrix, K: Matrix): Matrix {
  const numMO = K.rows;
  const rotated = matmul(columns(C, 0, numMO), expAntisymmetric(K));
  const R = C.clone();
  for (let r = 0; r < C.rows; r++) {
    for (let j = 0; j < numMO; j++) R.data[r * C.cols + j] = rotated.data[r * numMO + j];
  }
  return R;
}

/** A with columns i and j exchanged */
export function swapColumns(A: Matrix, i: number, j: number): Matrix {
  const R = A.clone();
  for (let r = 0; r < A.rows; r++) {
    R.set(r, i, A.get(r, j));
    R.set(r, j, A.get(r, i));
  }
  return R;
}

/** Y Cᵀ + C Yᵀ */
export function symmetricProduct(Y: Matrix, C: Matrix): Matrix {
  const YC = matmulABt(Y, C);
  return YC.addMatrix(YC.transpose());
}
