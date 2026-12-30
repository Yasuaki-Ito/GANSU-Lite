/// Boys function F_n(x) = ∫₀¹ t^(2n) exp(-x t²) dt, accurate to about machine precision
/// (relative) for all orders.
///
/// x < 32 : F_n of the highest order from a Taylor expansion around the nearest grid point,
///          lower orders from the downward recurrence. Every term of that recurrence is
///          positive, so it does not lose digits.
/// x >= 32: F_0 = √(π/x)/2 (the missing erfc(√x) is below 1e-15) and the upward recurrence,
///          which is stable for x > n.
///
/// Keep in step with src/core/boys.ts.

use std::sync::OnceLock;

const X_MAX: f64 = 32.0; // end of the tabulated range
const POINTS_PER_UNIT: f64 = 32.0; // grid spacing 1/32, so |Δx| <= 1/64
const N_POINTS: usize = 32 * 32 + 1;
const N_MAX: usize = 30; // highest order served from the table
const N_ORDERS: usize = N_MAX + 6; // the Taylor expansion needs orders n … n+5

/// Table of F_n(i/32), stored as grid[i * N_ORDERS + n]; built on first use.
static GRID: OnceLock<Vec<f64>> = OnceLock::new();

/// F_n(x) from the convergent series e^(-x) Σ_k (2x)^k / [(2n+1)(2n+3)…(2n+2k+1)] (all terms positive).
fn boys_series(n: usize, x: f64) -> f64 {
    let mut term = 1.0 / (2 * n + 1) as f64;
    let mut sum = term;
    let mut k = 1;
    while term > 1e-17 * sum {
        term *= 2.0 * x / (2 * n + 2 * k + 1) as f64;
        sum += term;
        k += 1;
    }
    (-x).exp() * sum
}

fn build_grid() -> Vec<f64> {
    let mut g = vec![0.0; N_POINTS * N_ORDERS];
    for i in 0..N_POINTS {
        let x = i as f64 / POINTS_PER_UNIT;
        let ex = (-x).exp();
        let row = i * N_ORDERS;
        let mut f = boys_series(N_ORDERS - 1, x);
        g[row + N_ORDERS - 1] = f;
        for n in (1..N_ORDERS).rev() {
            f = (2.0 * x * f + ex) / (2 * n - 1) as f64;
            g[row + n - 1] = f;
        }
    }
    g
}

/// Compute Boys functions F_0(x) through F_n(x) into `boys` slice.
pub fn boys_all(n: usize, x: f64, boys: &mut [f64]) {
    if x < X_MAX {
        let mut f = if n <= N_MAX {
            let grid = GRID.get_or_init(build_grid);
            let i = (x * POINTS_PER_UNIT + 0.5) as usize;
            let d = i as f64 / POINTS_PER_UNIT - x; // F_n(x) = Σ_k F_(n+k)(x_i) d^k / k!
            let g = &grid[i * N_ORDERS + n..i * N_ORDERS + n + 6];
            g[0] + d * (g[1] + d / 2.0 * (g[2] + d / 3.0 * (g[3] + d / 4.0 * (g[4] + d / 5.0 * g[5]))))
        } else {
            boys_series(n, x)
        };
        boys[n] = f;
        if n > 0 {
            let ex = (-x).exp();
            let x2 = 2.0 * x;
            for j in (1..=n).rev() {
                f = (x2 * f + ex) / (2 * j - 1) as f64;
                boys[j - 1] = f;
            }
        }
    } else {
        // exp(-x) no longer contributes to F_n beyond x ≈ 38 + 3n
        let ex = if x < 38.0 + 3.0 * n as f64 { (-x).exp() } else { 0.0 };
        let recip2x = 0.5 / x;
        let mut f = 0.5 * (std::f64::consts::PI / x).sqrt();
        boys[0] = f;
        for j in 1..=n {
            f = ((2 * j - 1) as f64 * f - ex) * recip2x;
            boys[j] = f;
        }
    }
}
