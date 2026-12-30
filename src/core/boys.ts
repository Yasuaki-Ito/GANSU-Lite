/**
 * Boys function F_n(x) = ∫₀¹ t^(2n) exp(-x t²) dt, accurate to about machine precision
 * (relative) for all orders.
 *
 * x < 32 : F_n of the highest order from a Taylor expansion around the nearest grid point,
 *          lower orders from the downward recurrence. Every term of that recurrence is
 *          positive, so it does not lose digits.
 * x >= 32: F_0 = √(π/x)/2 (the missing erfc(√x) is below 1e-15) and the upward recurrence,
 *          which is stable for x > n.
 *
 * Keep in step with wasm-eri/src/boys.rs.
 */

const X_MAX = 32;            // end of the tabulated range
const POINTS_PER_UNIT = 32;  // grid spacing 1/32, so |Δx| <= 1/64
const N_POINTS = X_MAX * POINTS_PER_UNIT + 1;
const N_MAX = 30;            // highest order served from the table
const N_ORDERS = N_MAX + 6;  // the Taylor expansion needs orders n … n+5

let grid: Float64Array | null = null;

/** F_n(x) from the convergent series e^(-x) Σ_k (2x)^k / [(2n+1)(2n+3)…(2n+2k+1)] (all terms positive). */
function boysSeries(n: number, x: number): number {
  let term = 1 / (2 * n + 1);
  let sum = term;
  for (let k = 1; term > 1e-17 * sum; k++) {
    term *= (2 * x) / (2 * n + 2 * k + 1);
    sum += term;
  }
  return Math.exp(-x) * sum;
}

/** Table of F_n(i/32), stored as grid[i * N_ORDERS + n]; built on first use (about a millisecond). */
function buildGrid(): Float64Array {
  const g = new Float64Array(N_POINTS * N_ORDERS);
  for (let i = 0; i < N_POINTS; i++) {
    const x = i / POINTS_PER_UNIT, ex = Math.exp(-x), row = i * N_ORDERS;
    let f = boysSeries(N_ORDERS - 1, x);
    g[row + N_ORDERS - 1] = f;
    for (let n = N_ORDERS - 1; n > 0; n--) {
      f = (2 * x * f + ex) / (2 * n - 1);
      g[row + n - 1] = f;
    }
  }
  return g;
}

/** Compute Boys functions F_0(x), F_1(x), ..., F_n(x) */
export function boysAll(n: number, x: number): Float64Array {
  const boys = new Float64Array(n + 1);

  if (x < X_MAX) {
    let f: number;
    if (n <= N_MAX) {
      grid ??= buildGrid();
      const i = Math.round(x * POINTS_PER_UNIT);
      const d = i / POINTS_PER_UNIT - x;  // F_n(x) = Σ_k F_(n+k)(x_i) d^k / k!
      const p = i * N_ORDERS + n;
      f = grid[p] + d * (grid[p + 1] + d / 2 * (grid[p + 2] + d / 3 * (grid[p + 3]
        + d / 4 * (grid[p + 4] + d / 5 * grid[p + 5]))));
    } else {
      f = boysSeries(n, x);
    }
    boys[n] = f;
    if (n > 0) {
      const ex = Math.exp(-x), x2 = 2 * x;
      for (let j = n; j > 0; j--) {
        f = (x2 * f + ex) / (2 * j - 1);
        boys[j - 1] = f;
      }
    }
  } else {
    // exp(-x) no longer contributes to F_n beyond x ≈ 38 + 3n
    const ex = x < 38 + 3 * n ? Math.exp(-x) : 0;
    const recip2x = 0.5 / x;
    let f = 0.5 * Math.sqrt(Math.PI / x);
    boys[0] = f;
    for (let j = 1; j <= n; j++) {
      f = ((2 * j - 1) * f - ex) * recip2x;
      boys[j] = f;
    }
  }

  return boys;
}

/** Range-separated Boys function for erf(ωr)/r (long-range) Coulomb operator.
 *  F_n^{erf}(x, η, ω) = ξ^(n+1/2) · F_n(ξ x),  where ξ = ω²/(η + ω²).
 *  Reduces to standard F_n when ω → ∞, and to 0 when ω → 0.
 *  @param n  highest order requested (returns F_0 ... F_n)
 *  @param x  standard Boys argument (η · |R_PQ|²)
 *  @param eta η = pq/(p+q) for the shell quartet
 *  @param omega range-separation parameter (Bohr⁻¹) */
export function boysAllOmega(n: number, x: number, eta: number, omega: number): Float64Array {
  if (omega <= 0) return new Float64Array(n + 1); // erf with ω=0 is zero
  const omega2 = omega * omega;
  const xi = omega2 / (eta + omega2);
  const xPrime = xi * x;
  const fStandard = boysAll(n, xPrime);
  const result = new Float64Array(n + 1);
  let factor = Math.sqrt(xi); // ξ^(0+1/2)
  for (let j = 0; j <= n; j++) {
    result[j] = factor * fStandard[j];
    factor *= xi; // ξ^(j+1+1/2) for next iteration
  }
  return result;
}
