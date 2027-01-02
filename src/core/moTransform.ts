/** AO → MO transformation of two-electron integrals for a range of orbitals per index, O(N⁵).
 *
 *  halfTransform:       (μν|λσ) → (pq|λσ)
 *  secondHalfTransform: (pq|λσ) → (pq|rs)
 */

import type { ERIStored } from './eri';
import type { Matrix } from '../linalg/matrix';

/** Consecutive columns of a coefficient matrix */
export interface OrbitalRange {
  C: Matrix;
  start: number;
  count: number;
}

/** Coefficients of a range as a dense N × count array */
function rangeCoefficients({ C, start, count }: OrbitalRange, N: number): Float64Array {
  const c = new Float64Array(N * count);
  for (let mu = 0; mu < N; mu++) {
    for (let p = 0; p < count; p++) c[mu * count + p] = C.get(mu, start + p);
  }
  return c;
}

/** out[p, q] = Σ_μν L[μ, p] · M[μ, ν] · R[ν, q], with M read at offset `from` and out
 *  written at offset `to` in steps of `step`. `tmp` holds N × nq values. */
function transformPair(
  M: Float64Array, from: number, N: number,
  L: Float64Array, np: number, R: Float64Array, nq: number,
  tmp: Float64Array, out: Float64Array, to: number, step: number,
): void {
  tmp.fill(0);
  for (let mu = 0; mu < N; mu++) {
    const row = mu * nq;
    for (let nu = 0; nu < N; nu++) {
      const m = M[from + mu * N + nu];
      if (m === 0) continue;
      const col = nu * nq;
      for (let q = 0; q < nq; q++) tmp[row + q] += m * R[col + q];
    }
  }
  for (let p = 0; p < np; p++) {
    for (let q = 0; q < nq; q++) {
      let s = 0;
      for (let mu = 0; mu < N; mu++) s += L[mu * np + p] * tmp[mu * nq + q];
      out[to + (p * nq + q) * step] = s;
    }
  }
}

/** (pq|λσ), stored at [(p·nq + q)·N² + λ·N + σ] */
export function halfTransform(eri: ERIStored, N: number, P: OrbitalRange, Q: OrbitalRange): Float64Array {
  const cp = rangeCoefficients(P, N), cq = rangeCoefficients(Q, N);
  const N2 = N * N, nPairs = P.count * Q.count;
  const half = new Float64Array(nPairs * N2);
  const ao = new Float64Array(N2);
  const tmp = new Float64Array(N * Q.count);
  for (let lam = 0; lam < N; lam++) {
    for (let sig = 0; sig <= lam; sig++) {
      for (let mu = 0; mu < N; mu++) {
        for (let nu = 0; nu <= mu; nu++) {
          ao[mu * N + nu] = ao[nu * N + mu] = eri.get(mu, nu, lam, sig);
        }
      }
      transformPair(ao, 0, N, cp, P.count, cq, Q.count, tmp, half, lam * N + sig, N2);
      if (sig === lam) continue;
      for (let pq = 0; pq < nPairs; pq++) half[pq * N2 + sig * N + lam] = half[pq * N2 + lam * N + sig];
    }
  }
  return half;
}

/** (pq|rs) from the result of halfTransform, stored at [(p·nq + q)·nr·ns + r·ns + s] */
export function secondHalfTransform(half: Float64Array, N: number, R: OrbitalRange, S: OrbitalRange): Float64Array {
  const cr = rangeCoefficients(R, N), cs = rangeCoefficients(S, N);
  const N2 = N * N, nrs = R.count * S.count, nPairs = half.length / N2;
  const out = new Float64Array(nPairs * nrs);
  const tmp = new Float64Array(N * S.count);
  for (let pq = 0; pq < nPairs; pq++) {
    transformPair(half, pq * N2, N, cr, R.count, cs, S.count, tmp, out, pq * nrs, 1);
  }
  return out;
}
