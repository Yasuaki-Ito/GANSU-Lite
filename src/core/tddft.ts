/**
 * TDDFT (Time-Dependent DFT) excited states.
 *   - Tamm-Dancoff Approximation (TDA): solves A·X = ω·X
 *   - Full Casida (RPA): solves the [A,B;-B,-A] super-eigenproblem
 *
 * Casida matrices in the singles space (occ → vir, Mulliken notation):
 *
 *   A_{ia,jb} = δ_{ij}δ_{ab}(ε_a - ε_i)
 *             + 2(ia|jb) - α(ij|ab) - β(ij|ab)_LR + 2(ia|f^S_xc|jb)   [singlet]
 *             - α(ij|ab) - β(ij|ab)_LR + 2(ia|f^T_xc|jb)              [triplet]
 *
 *   B_{ia,jb} = 2(ia|bj) - α(ib|aj) - β(ib|aj)_LR + 2(ia|f^S_xc|jb)   [singlet]
 *             - α(ib|aj) - β(ib|aj)_LR + 2(ia|f^T_xc|jb)              [triplet]
 *
 * The full Casida problem reduces to the Hermitian form (when A-B > 0):
 *   (A-B)^{1/2} (A+B) (A-B)^{1/2} · Q = ω² · Q
 * with X+Y = (A-B)^{-1/2}·Q used for oscillator strengths.
 *
 * For pure DFT (α = 0): the HF-exchange terms vanish; kernel + Coulomb provide response.
 * RSH long-range exchange uses a separate LR ERI store passed in.
 *
 * Implementation notes:
 *   - f^S and f^T are the second derivatives of the XC energy with respect to the total and
 *     the spin density, with the gradient (GGA) and τ (meta-GGA) response (see xcKernel.ts).
 *   - An unstable ground state gives imaginary ω. For a triplet instability A+B has a negative
 *     eigenvalue; A-B can have one too (instability toward complex orbitals). Such solutions
 *     are counted and left out. If A-B is not positive definite, the same reduction is done
 *     with (A+B)^{1/2} (A-B) (A+B)^{1/2}; if neither is, TDA is used.
 */

import type { ERIStored } from './eri';
import type { PrimitiveShell } from './types';
import type { XCFunctional } from './xcFunctional';
import type { GridPoint } from './grid';
import { Matrix, type FloatArray } from '../linalg/matrix';
import { jacobiEigen } from '../linalg/eigendecomposition';
import { computeDipoleIntegrals } from './integralsDipole';
import { computeXCKernelMatrix } from './xcKernel';
import { transformERItoMO } from './cphf';
import { transformERItoMOWasm, isTransformERItoMOWasmAvailable } from './eriWasm';
import type { CISExcitedState } from './cis';
import { averageDegenerateStrengths, cutsDegenerateSet, SAME_ENERGY_GRID } from './degenerateStates';

const HA_TO_EV = 27.211386245988;

export interface TDDFTResult {
  states: CISExcitedState[];
  isTriplet: boolean;
  /** The last state has a degenerate partner that is not listed */
  cutsSet: boolean;
  /** Number of Casida solutions with imaginary ω (unstable ground state); not in states */
  imaginary: number;
  /** 'TDA' also when full Casida was asked for but has no usable solution */
  method: 'TDA' | 'Casida';
}

/** M = U·D·U^T with √D, or null if M is not positive definite. */
interface SymmetricRoot { U: Matrix; sqrtD: Float64Array }

function symmetricRoot(M: Matrix): SymmetricRoot | null {
  const { eigenvalues, eigenvectors } = jacobiEigen(M);
  if (eigenvalues.some(d => d <= 1e-10)) return null;
  return { U: eigenvectors, sqrtD: Float64Array.from(eigenvalues, d => Math.sqrt(d)) };
}

/** Solve P^{1/2}·Q·P^{1/2} q = ω² q, with P given by its root; q refers to the eigenbasis of P. */
function solveReduced(root: SymmetricRoot, Q: Matrix): { omega2: Float64Array; vectors: Matrix } {
  const { U, sqrtD } = root;
  const dim = Q.rows;
  const tmp = new Matrix(dim, dim); // Q·U
  for (let i = 0; i < dim; i++) for (let j = 0; j < dim; j++) {
    let s = 0;
    for (let k = 0; k < dim; k++) s += Q.data[i * dim + k] * U.data[k * dim + j];
    tmp.data[i * dim + j] = s;
  }
  const M = new Matrix(dim, dim);
  for (let i = 0; i < dim; i++) for (let j = 0; j < dim; j++) {
    let s = 0;
    for (let k = 0; k < dim; k++) s += U.data[k * dim + i] * tmp.data[k * dim + j];
    M.data[i * dim + j] = sqrtD[i] * s * sqrtD[j];
  }
  // Remove the asymmetry left by rounding
  for (let i = 0; i < dim; i++) for (let j = i + 1; j < dim; j++) {
    const v = 0.5 * (M.data[i * dim + j] + M.data[j * dim + i]);
    M.data[i * dim + j] = v; M.data[j * dim + i] = v;
  }
  const { eigenvalues, eigenvectors } = jacobiEigen(M);
  return { omega2: Float64Array.from(eigenvalues), vectors: eigenvectors };
}

/** Compute TDDFT excited states (TDA or Full Casida).
 *  C, epsilon: KS (or HF) orbitals
 *  eri: full AO ERIs
 *  eriLR: optional long-range AO ERIs (for RSH); null otherwise
 *  xcFunctional: the XC functional (used only for the kernel)
 *  grid: integration grid points
 *  hfFraction: short-range HF coefficient α (= exactExchangeFraction)
 *  rsBeta: additional long-range HF coefficient β (0 for non-RSH)
 *  useFullCasida: if true, build B and solve full Casida equations (default: TDA only) */
export function computeTDDFT(
  C: Matrix,
  epsilon: FloatArray,
  eri: ERIStored,
  eriLR: ERIStored | null,
  xcFunctional: XCFunctional | null,
  grid: GridPoint[] | null,
  shells: PrimitiveShell[],
  normFactors: number[],
  nocc: number,
  nbasis: number,
  nStates: number,
  isTriplet: boolean,
  hfFraction: number,
  rsBeta: number,
  onProgress?: (msg: string) => void,
  useFullCasida: boolean = false,
): TDDFTResult {
  const nvir = nbasis - nocc;
  const dim = nocc * nvir;
  const N = nbasis;
  const tag = useFullCasida ? 'TDDFT-Casida' : 'TDDFT-TDA';

  onProgress?.(`${tag} ${isTriplet ? 'triplet' : 'singlet'}: building A (${dim}×${dim})...`);

  // XC kernel, the same in A and B
  let kxc: Float64Array | null = null;
  if (xcFunctional && grid) {
    onProgress?.(`${tag}: XC kernel on grid...`);
    kxc = computeXCKernelMatrix(xcFunctional, grid, shells, normFactors, C, nocc, nbasis, isTriplet);
  }

  // ── Pre-compute MO ERIs (full and long-range) using WASM where available ──
  onProgress?.('TDDFT-TDA: AO → MO ERI transform...');
  const Cflat = new Float64Array(C.data);
  let moERI: Float64Array;
  if (isTransformERItoMOWasmAvailable()) {
    const r = transformERItoMOWasm(Cflat, new Float64Array(eri.data), N);
    moERI = r ?? transformERItoMO(C, eri, N);
  } else {
    moERI = transformERItoMO(C, eri, N);
  }
  let moERILR: Float64Array | null = null;
  if (eriLR && rsBeta !== 0) {
    onProgress?.('TDDFT-TDA: AO → MO long-range ERI transform...');
    if (isTransformERItoMOWasmAvailable()) {
      const r = transformERItoMOWasm(Cflat, new Float64Array(eriLR.data), N);
      moERILR = r ?? transformERItoMO(C, eriLR, N);
    } else {
      moERILR = transformERItoMO(C, eriLR, N);
    }
  }

  // MO-ERI accessor: moERI is laid out as ((p*N + q)*N + r)*N + s = (pq|rs) (Mulliken)
  const N2 = N * N, N3 = N2 * N;
  const moGet = (p: number, q: number, r: number, s: number, table: Float64Array): number =>
    table[p * N3 + q * N2 + r * N + s];

  // Helper: build the A or B matrix in the singles basis.
  // For A: Coulomb (ia|jb), exchange (ij|ab), kernel (ia|f|jb)
  // For B: Coulomb (ia|bj), exchange (ib|aj), kernel (ia|f|jb)  (kernel symmetric in a↔b swap)
  function buildABMatrix(isB: boolean): Matrix {
    const M = new Matrix(dim, dim);
    for (let i = 0; i < nocc; i++) {
      for (let a = 0; a < nvir; a++) {
        const ia = i * nvir + a;
        const aMO = nocc + a;
        for (let j = 0; j < nocc; j++) {
          for (let b = 0; b < nvir; b++) {
            const jb = j * nvir + b;
            const bMO = nocc + b;
            let val = 0;

            // Diagonal (only A)
            if (!isB && i === j && a === b) val += epsilon[aMO] - epsilon[i];

            // Coulomb (singlet only)
            //   A: 2 (ia|jb)_MO,  B: 2 (ia|bj)_MO  (in Mulliken, swap j↔b in 2nd pair)
            if (!isTriplet) {
              val += 2 * (isB ? moGet(i, aMO, bMO, j, moERI) : moGet(i, aMO, j, bMO, moERI));
            }

            // HF exchange
            //   A: -α (ij|ab)_MO - β (ij|ab)_MO_LR
            //   B: -α (ib|aj)_MO - β (ib|aj)_MO_LR
            if (hfFraction !== 0) {
              val -= hfFraction * (isB ? moGet(i, bMO, aMO, j, moERI) : moGet(i, j, aMO, bMO, moERI));
            }
            if (moERILR && rsBeta !== 0) {
              val -= rsBeta * (isB ? moGet(i, bMO, aMO, j, moERILR) : moGet(i, j, aMO, bMO, moERILR));
            }

            // XC kernel: same for A and B (real orbitals)
            if (kxc) val += 2 * kxc[ia * dim + jb];

            M.set(ia, jb, val);
          }
        }
      }
    }
    return M;
  }

  const A = buildABMatrix(false);

  // ── Diagonalise: TDA solves A·X=ωX directly; Casida builds B and solves the
  //    Hermitian reduced form M·Q = ω²·Q with M = (A-B)^{1/2}(A+B)(A-B)^{1/2}.
  let eigenvalues: Float64Array;
  let eigenvectors: Matrix;          // for TDA: cols are X; for Casida: cols are X+Y
  let imaginary = 0;                 // number of states with ω² < 0 (instability), left out
  let usedTDA = !useFullCasida;

  if (!useFullCasida) {
    onProgress?.(`${tag}: diagonalising (${dim}×${dim})...`);
    const eig = jacobiEigen(A);
    eigenvalues = eig.eigenvalues;
    eigenvectors = eig.eigenvectors;
  } else {
    onProgress?.(`${tag}: building B (${dim}×${dim})...`);
    const B = buildABMatrix(true);
    // (A±B) — both are symmetric
    const APlusB = new Matrix(dim, dim);
    const AMinusB = new Matrix(dim, dim);
    for (let i = 0; i < dim * dim; i++) {
      APlusB.data[i] = A.data[i] + B.data[i];
      AMinusB.data[i] = A.data[i] - B.data[i];
    }
    onProgress?.(`${tag}: eigendecomposing A-B...`);
    // One of A-B and A+B must be positive definite for a Hermitian reduced form.
    // A-B usually is; if not, exchange the roles of the two matrices.
    let root = symmetricRoot(AMinusB);
    const swapped = root === null;
    if (swapped) root = symmetricRoot(APlusB);

    if (root) {
      onProgress?.(`${tag}: diagonalising M' (${dim}×${dim})...`);
      const { omega2, vectors } = solveReduced(root, swapped ? AMinusB : APlusB);
      // ω² < 0: ω is imaginary, no excitation. omega2 is ascending, so these come first.
      while (imaginary < dim && omega2[imaginary] < 0) imaginary++;
      // Recover X+Y, normalised to <X+Y|X-Y> = 1, from q (unit norm):
      //   A-B route: X+Y = (A-B)^{1/2} q / √ω      A+B route: X+Y = (A+B)^{-1/2} q √ω
      // so that f = (2/3)·ω·|<X+Y, √2 μ>|² has the same form as in TDA.
      eigenvalues = omega2.map(w2 => Math.sqrt(Math.max(0, w2)));
      eigenvectors = new Matrix(dim, dim);
      const { U, sqrtD } = root;
      for (let n = imaginary; n < dim; n++) {
        const s = Math.sqrt(eigenvalues[n]);
        const scale = swapped ? s : (s > 1e-5 ? 1 / s : 0);
        for (let i = 0; i < dim; i++) {
          let v = 0;
          for (let k = 0; k < dim; k++) {
            v += U.data[i * dim + k] * (swapped ? 1 / sqrtD[k] : sqrtD[k]) * vectors.data[k * dim + n];
          }
          eigenvectors.data[i * dim + n] = v * scale;
        }
      }
      if (imaginary > 0) onProgress?.(`${tag}: ${imaginary} state(s) with imaginary ω left out (instability)`);
    } else {
      // Neither is positive definite: the ground state is unstable in both respects and the
      // Casida equations have no usable solution. TDA stays well defined.
      onProgress?.(`${tag}: A-B and A+B are both indefinite (instability); using TDA instead`);
      usedTDA = true;
      const eig = jacobiEigen(A);
      eigenvalues = eig.eigenvalues;
      eigenvectors = eig.eigenvectors;
    }
  }

  // Oscillator strengths (singlet only)
  let dipX: Float64Array | null = null, dipY: Float64Array | null = null, dipZ: Float64Array | null = null;
  if (!isTriplet) {
    const { Dx, Dy, Dz } = computeDipoleIntegrals(shells, normFactors, nbasis);
    dipX = new Float64Array(dim); dipY = new Float64Array(dim); dipZ = new Float64Array(dim);
    for (let i = 0; i < nocc; i++) {
      for (let a = 0; a < nvir; a++) {
        const ia = i * nvir + a;
        let dx = 0, dy = 0, dz = 0;
        for (let mu = 0; mu < N; mu++) {
          const Cmi = C.get(mu, i);
          if (Math.abs(Cmi) < 1e-15) continue;
          for (let nu = 0; nu < N; nu++) {
            const w = Cmi * C.get(nu, nocc + a);
            dx += w * Dx.get(mu, nu);
            dy += w * Dy.get(mu, nu);
            dz += w * Dz.get(mu, nu);
          }
        }
        dipX[ia] = dx; dipY[ia] = dy; dipZ[ia] = dz;
      }
    }
  }

  const states: CISExcitedState[] = [];
  const last = Math.min(imaginary + nStates, dim);
  for (let n = imaginary; n < last; n++) {
    let f = 0;
    if (!isTriplet && dipX && dipY && dipZ) {
      let tdx = 0, tdy = 0, tdz = 0;
      for (let ia = 0; ia < dim; ia++) {
        const c = eigenvectors.get(ia, n);
        tdx += c * dipX[ia]; tdy += c * dipY[ia]; tdz += c * dipZ[ia];
      }
      tdx *= Math.SQRT2; tdy *= Math.SQRT2; tdz *= Math.SQRT2;
      f = (2 / 3) * eigenvalues[n] * (tdx * tdx + tdy * tdy + tdz * tdz);
    }
    const transitions: Array<{ i: number; a: number; coeff: number }> = [];
    for (let i = 0; i < nocc; i++) {
      for (let a = 0; a < nvir; a++) {
        const c = eigenvectors.get(i * nvir + a, n);
        if (Math.abs(c) > 0.1) transitions.push({ i, a: a + nocc, coeff: c });
      }
    }
    transitions.sort((x, y) => Math.abs(y.coeff) - Math.abs(x.coeff));
    states.push({
      energy: eigenvalues[n],
      energyEV: eigenvalues[n] * HA_TO_EV,
      oscillatorStrength: Math.max(0, f),
      dominantTransitions: transitions.slice(0, 3),
    });
  }

  averageDegenerateStrengths(states);

  onProgress?.(`${tag}: ${states.length} states computed`);
  const cutsSet = cutsDegenerateSet(states, eigenvalues[last], SAME_ENERGY_GRID);
  return { states, isTriplet, cutsSet, imaginary, method: usedTDA ? 'TDA' : 'Casida' };
}
