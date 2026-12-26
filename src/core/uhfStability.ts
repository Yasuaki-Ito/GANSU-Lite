/**
 * Internal stability of a UHF solution — port of GANSU2's --uhf_stability.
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

/**
 * C·exp(θK) for one spin, K[a][i] = x_ai and K[i][a] = −x_ai, where x is that spin's
 * nvir × nocc block. Columns from numMO on (the null directions) are left alone.
 */
export function rotateOrbitals(C: Matrix, x: Float64Array, nocc: number, numMO: number, theta: number): Matrix {
  const K = new Matrix(numMO, numMO);
  for (let a = nocc; a < numMO; a++) {
    for (let i = 0; i < nocc; i++) {
      const v = theta * x[(a - nocc) * nocc + i];
      K.set(a, i, v);
      K.set(i, a, -v);
    }
  }
  const rotated = matmul(columns(C, 0, numMO), expAntisymmetric(K));
  const R = C.clone();
  for (let r = 0; r < C.rows; r++) {
    for (let j = 0; j < numMO; j++) R.data[r * C.cols + j] = rotated.data[r * numMO + j];
  }
  return R;
}

/** Y Cᵀ + C Yᵀ */
export function symmetricProduct(Y: Matrix, C: Matrix): Matrix {
  const YC = matmulABt(Y, C);
  return YC.addMatrix(YC.transpose());
}
