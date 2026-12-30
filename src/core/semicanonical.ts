/**
 * ROHF reference for MP2, MP3 and CCSD: semicanonical orbitals, and the single excitations.
 *
 * Diagonalising the occupied and the virtual block of F_α and F_β separately gives each spin
 * its own orbitals, as in UHF. Unlike there, F_ia between the two blocks does not vanish:
 * ROHF only makes the sum over the spins stationary. Single excitations therefore enter in
 * second order already (ROHF-MBPT; Lauderdale et al., Chem. Phys. Lett. 187, 21 (1991)).
 */

import { Matrix } from '../linalg/matrix';
import { jacobiEigen } from '../linalg/eigendecomposition';
import { matmul, matmulAtB } from '../linalg/matmul';
import type { ERIStored } from './eri';

export interface SemicanonicalOrbitals {
  /** MO coefficients, occupied first */
  C: Matrix;
  epsilon: Float64Array;
  nocc: number;
  /** F_ia, nocc × nvir */
  Fov: Matrix;
}

/** Orbitals of one spin from the ROHF orbitals C and the Fock matrix of that spin (AO) */
export function semicanonicalize(C: Matrix, F: Matrix, nocc: number): SemicanonicalOrbitals {
  const N = C.cols, nvir = N - nocc;
  const FMO = matmul(matmulAtB(C, F), C);
  const U = new Matrix(N, N);
  const epsilon = new Float64Array(N);
  for (const [start, size] of [[0, nocc], [nocc, nvir]]) {
    if (size === 0) continue;
    const block = new Matrix(size, size);
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) block.set(i, j, FMO.get(start + i, start + j));
    }
    const { eigenvalues, eigenvectors } = jacobiEigen(block);
    for (let i = 0; i < size; i++) {
      epsilon[start + i] = eigenvalues[i];
      for (let j = 0; j < size; j++) U.set(start + i, start + j, eigenvectors.get(i, j));
    }
  }
  const rotated = matmul(matmulAtB(U, FMO), U);
  const Fov = new Matrix(nocc, nvir);
  for (let i = 0; i < nocc; i++) {
    for (let a = 0; a < nvir; a++) Fov.set(i, a, rotated.get(i, nocc + a));
  }
  return { C: matmul(C, U), epsilon, nocc, Fov };
}

/** First-order amplitudes of the single excitations, F_ia / (ε_i − ε_a) */
function singles({ epsilon, nocc, Fov }: SemicanonicalOrbitals): Matrix {
  const t = new Matrix(Fov.rows, Fov.cols);
  for (let i = 0; i < t.rows; i++) {
    for (let a = 0; a < t.cols; a++) t.set(i, a, Fov.get(i, a) / (epsilon[i] - epsilon[nocc + a]));
  }
  return t;
}

/** Second-order energy of the single excitations */
export function singlesMP2Energy(spins: SemicanonicalOrbitals[]): number {
  let e = 0;
  for (const s of spins) singles(s).data.forEach((t, k) => { e += t * s.Fov.data[k]; });
  return e;
}

/**
 * Third-order energy of the single excitations, given the doubles part of MP2 as a function
 * of the two sets of coefficients (at fixed orbital energies).
 *
 * Coupling singles with doubles needs Σ t_ij^ab δ<ij||ab>, with the integrals changed to first
 * order by the rotation φ_i + Σ_a t_i^a φ_a, φ_a − Σ_i t_i^a φ_i. As t_ij^ab = <ij||ab>/D, that
 * is the derivative of the MP2 energy along the rotation. The rest, singles with singles and
 * F_ia between singles and doubles, adds up to ½ tr(D G[D]) for D = Σ_ia t_ia (φ_i φ_a + φ_a φ_i).
 */
export function singlesMP3Energy(
  spins: [SemicanonicalOrbitals, SemicanonicalOrbitals], eri: ERIStored,
  doublesMP2: (Ca: Matrix, Cb: Matrix) => number,
): number {
  const N = spins[0].C.rows;
  const t = spins.map(singles);
  if (t.every(x => x.data.every(v => Math.abs(v) < 1e-12))) return 0;

  const rotated = (lambda: number) => spins.map(({ C, nocc }, s) => {
    const R = C.clone();
    for (let mu = 0; mu < N; mu++) {
      for (let i = 0; i < nocc; i++) {
        for (let a = 0; a < t[s].cols; a++) {
          const x = lambda * t[s].get(i, a);
          R.data[mu * N + i] += x * C.get(mu, nocc + a);
          R.data[mu * N + nocc + a] -= x * C.get(mu, i);
        }
      }
    }
    return R;
  });
  const at = (lambda: number) => { const [a, b] = rotated(lambda); return doublesMP2(a, b); };
  // The energy is a polynomial in λ t, and t is small: this difference is exact to ~1e-12
  const h = 0.1;
  const coupling = (8 * (at(h) - at(-h)) - (at(2 * h) - at(-2 * h))) / (12 * h);

  const D = spins.map(({ C, nocc }, s) => {
    const d = new Matrix(N, N);
    for (let mu = 0; mu < N; mu++) {
      for (let nu = 0; nu < N; nu++) {
        let v = 0;
        for (let i = 0; i < nocc; i++) {
          for (let a = 0; a < t[s].cols; a++) {
            v += t[s].get(i, a) * (C.get(mu, i) * C.get(nu, nocc + a) + C.get(mu, nocc + a) * C.get(nu, i));
          }
        }
        d.set(mu, nu, v);
      }
    }
    return d;
  });
  let rest = 0;
  for (let p = 0; p < N; p++) {
    for (let q = 0; q < N; q++) {
      for (let r = 0; r < N; r++) {
        for (let s = 0; s < N; s++) {
          const pq = p * N + q, rs = r * N + s, pr = p * N + r, qs = q * N + s;
          const w = (D[0].data[pq] + D[1].data[pq]) * (D[0].data[rs] + D[1].data[rs])
            - D[0].data[pr] * D[0].data[qs] - D[1].data[pr] * D[1].data[qs];
          if (Math.abs(w) > 1e-15) rest += 0.5 * w * eri.get(p, q, r, s);
        }
      }
    }
  }
  return coupling + rest;
}
