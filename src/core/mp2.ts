/** MP2 (second-order Moller-Plesset perturbation theory) correlation energy.
 *
 *  E_MP2 = Σ_{ij,ab} (ia|jb)[2(ia|jb) - (ib|ja)] / (ε_i + ε_j - ε_a - ε_b)
 *
 *  The (ia|jb) come from two half transformations of the AO integrals, O(N⁵) in total.
 */

import type { ERIStored } from './eri';
import { Matrix, type FloatArray } from '../linalg/matrix';
import { halfTransform, secondHalfTransform } from './moTransform';
import { semicanonicalize, singlesMP2Energy } from './semicanonical';

/** Compute MP2 correlation energy from converged RHF results.
 *  @param C       MO coefficient matrix (AO x MO), columns sorted by orbital energy
 *  @param epsilon Orbital energies (sorted)
 *  @param eri     AO basis ERI storage
 *  @param nocc    Number of occupied orbitals
 *  @param nbasis  Number of basis functions
 */
export function computeMP2Energy(
  C: Matrix,
  epsilon: FloatArray,
  eri: ERIStored,
  nocc: number,
  nbasis: number,
): number {
  const nvir = nbasis - nocc;
  const occ = { C, start: 0, count: nocc }, vir = { C, start: nocc, count: nvir };
  const ovov = secondHalfTransform(halfTransform(eri, nbasis, occ, vir), nbasis, occ, vir);
  const nov = nocc * nvir;

  let emp2 = 0;
  for (let i = 0; i < nocc; i++) {
    for (let j = i; j < nocc; j++) {
      const factor = (i === j) ? 1.0 : 2.0; // account for i<j symmetry
      for (let a = 0; a < nvir; a++) {
        for (let b = 0; b < nvir; b++) {
          const iajb = ovov[(i * nvir + a) * nov + j * nvir + b];
          const ibja = ovov[(i * nvir + b) * nov + j * nvir + a];
          const denom = epsilon[i] + epsilon[j] - epsilon[nocc + a] - epsilon[nocc + b];
          emp2 += factor * iajb * (2 * iajb - ibja) / denom;
        }
      }
    }
  }

  return emp2;
}

// ---------------------------------------------------------------------------
// UMP2 / ROMP2
// ---------------------------------------------------------------------------

/** Σ_{i<j} Σ_{a<b} [(ia|jb) - (ib|ja)]² / denominator over the electrons of one spin */
function sameSpinMP2(ovov: Float64Array, epsilon: FloatArray, nocc: number, nvir: number): number {
  const nov = nocc * nvir;
  let e = 0;
  for (let i = 0; i < nocc; i++) {
    for (let j = i + 1; j < nocc; j++) {
      for (let a = 0; a < nvir; a++) {
        for (let b = a + 1; b < nvir; b++) {
          const antisym = ovov[(i * nvir + a) * nov + j * nvir + b] - ovov[(i * nvir + b) * nov + j * nvir + a];
          e += antisym * antisym / (epsilon[i] + epsilon[j] - epsilon[nocc + a] - epsilon[nocc + b]);
        }
      }
    }
  }
  return e;
}

/** Compute UMP2 correlation energy from converged UHF results.
 *  E = E_αα + E_ββ + E_αβ
 */
export function computeUMP2Energy(
  Ca: Matrix, Cb: Matrix,
  epsilonA: FloatArray, epsilonB: FloatArray,
  eri: ERIStored,
  noccA: number, noccB: number,
  nbasis: number,
): number {
  const N = nbasis;
  const nvirA = N - noccA;
  const nvirB = N - noccB;

  const occA = { C: Ca, start: 0, count: noccA }, virA = { C: Ca, start: noccA, count: nvirA };
  const occB = { C: Cb, start: 0, count: noccB }, virB = { C: Cb, start: noccB, count: nvirB };
  const halfA = halfTransform(eri, N, occA, virA);
  const halfB = halfTransform(eri, N, occB, virB);

  let emp2 = sameSpinMP2(secondHalfTransform(halfA, N, occA, virA), epsilonA, noccA, nvirA)
    + sameSpinMP2(secondHalfTransform(halfB, N, occB, virB), epsilonB, noccB, nvirB);

  // αβ: Σ (iα aα|jβ bβ)² / denominator
  const ab = secondHalfTransform(halfA, N, occB, virB);
  let k = 0;
  for (let i = 0; i < noccA; i++) {
    for (let a = 0; a < nvirA; a++) {
      for (let j = 0; j < noccB; j++) {
        for (let b = 0; b < nvirB; b++) {
          const iajb = ab[k++];
          emp2 += iajb * iajb / (epsilonA[i] + epsilonB[j] - epsilonA[noccA + a] - epsilonB[noccB + b]);
        }
      }
    }
  }

  return emp2;
}

/** MP2 correlation energy from converged ROHF results (ROHF-MBPT(2)): UMP2 over the
 *  semicanonical orbitals plus the single excitations. */
export function computeROMP2Energy(
  C: Matrix,
  Fa: Matrix, Fb: Matrix,
  eri: ERIStored,
  noccA: number, noccB: number,
  nbasis: number,
): number {
  const a = semicanonicalize(C, Fa, noccA), b = semicanonicalize(C, Fb, noccB);
  return computeUMP2Energy(a.C, b.C, a.epsilon, b.epsilon, eri, noccA, noccB, nbasis) + singlesMP2Energy([a, b]);
}
