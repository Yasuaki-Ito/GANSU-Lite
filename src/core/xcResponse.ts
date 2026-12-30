/**
 * First-order change of the UKS potential matrices, V_xc[D + δD] − V_xc[D], for the
 * stability analysis.
 *
 * The kernel f_xc is taken at each grid point by differences of the energy density, once
 * per analysis; after that the response to a trial rotation is linear algebra on stored
 * basis function values. The first derivatives a functional returns are not used: the GGAs
 * difference them with a fixed step of 1e-6, which is meaningless at low density.
 */

import type { PrimitiveShell } from './types';
import type { GridPoint } from './grid';
import type { XCFunctional } from './xcFunctional';
import { Matrix } from '../linalg/matrix';
import { matmul, matmulAtB } from '../linalg/matmul';
import { buildShellNormCache, evaluateBasisFunctionsScreened } from './xcIntegration';

/** Below this density a point is skipped, as in computeXC; so is a spin without density. */
const RHO_MIN = 1e-10;

/** Local variables: ρα, ρβ, γαα, γββ, γαβ, and τα, τβ of a meta-GGA */
const NVAR = 7;

/** Relative step of the differences */
const STEP = 1e-3;

/**
 * Derivatives of ε·ρ at the local variables u: the symmetric NVAR × NVAR matrix of second
 * ones into kernel (from kOff), and those by γαα, γββ, γαβ into vgamma (from vOff).
 */
function differentiate(
  f: XCFunctional, u: number[], gga: boolean, meta: boolean,
  kernel: Float64Array, kOff: number, vgamma: Float64Array, vOff: number,
) {
  const inp = { rhoA: 0, rhoB: 0, gammaAA: 0, gammaBB: 0, gammaAB: 0, tauA: 0, tauB: 0 };
  const energy = (x: number[]) => {
    [inp.rhoA, inp.rhoB, inp.gammaAA, inp.gammaBB, inp.gammaAB, inp.tauA, inp.tauB] = x;
    return (f.energyPerParticle?.(inp) ?? f.evaluate(inp).exc) * (x[0] + x[1]);
  };
  const A = u[0] > RHO_MIN, B = u[1] > RHO_MIN;
  const active = [A, B, gga && A, gga && B, gga && A && B, meta && A, meta && B];
  const gammaFloor = 1e-3 * (u[0] + u[1]) ** (8 / 3);
  const h = u.map((x, q) => STEP * (q < 2 ? x : Math.max(Math.abs(x), gammaFloor)));
  if (meta) {
    // TPSS correlation varies with ξ² = |∇ζ|²/4k_F² on the scale 1/M + ξ², which is far below
    // that of γ itself where the density decays; ξ² is linear in the γs.
    const rho = u[0] + u[1], xa = u[0] / rho, gTot = u[2] + 2 * u[4] + u[3];
    const M = 0.5 * ((2 * Math.max(xa, 1e-6)) ** (-4 / 3) + (2 * Math.max(1 - xa, 1e-6)) ** (-4 / 3));
    const gZeta = Math.max(0, u[2] - 2 * xa * (u[2] + u[4]) + xa * xa * gTot); // ρ²|∇ζ|²/4
    const limit = (3 * Math.PI * Math.PI) ** (2 / 3) * rho ** (8 / 3) / M + gZeta;
    for (let q = 2; q < 5; q++) h[q] = Math.min(h[q], Math.max(STEP * limit, 3e-3 * h[q]));
  }
  const c = u.slice();
  for (let q = 2; q < 4; q++) c[q] = Math.max(c[q], h[q]); // |∇ρ|² − h must not be negative
  if (meta) {
    // τ is never below |∇ρ|²/8ρ, and equal to it where one orbital makes up the density. The
    // functional has a kink there: keep all the differences on the physical side.
    for (let s = 0; s < 2; s++) {
      if (!active[5 + s]) continue;
      const floor = 0.3 * (6 * Math.PI * Math.PI) ** (2 / 3) * u[s] ** (5 / 3);
      c[5 + s] = Math.max(u[5 + s], (1 + 5 * STEP) * c[2 + s] / (8 * c[s]), STEP * floor);
      h[5 + s] = STEP * c[5 + s];
    }
  }

  const at = (p: number, dp: number, q: number, dq: number) => {
    const x = c.slice();
    x[p] += dp * h[p];
    x[q] += dq * h[q];
    return energy(x);
  };
  const e0 = energy(c);
  const sum = new Float64Array(NVAR); // E(+h) + E(−h) per variable
  for (let q = 0; q < NVAR; q++) {
    if (!active[q]) continue;
    const plus = at(q, 1, q, 0), minus = at(q, -1, q, 0);
    sum[q] = plus + minus;
    kernel[kOff + q * NVAR + q] = (sum[q] - 2 * e0) / (h[q] * h[q]);
    if (q >= 2 && q < 5) vgamma[vOff + q - 2] = (plus - minus) / (2 * h[q]);
    for (let p = 0; p < q; p++) {
      if (!active[p]) continue;
      const k = (at(p, 1, q, 1) + at(p, -1, q, -1) - sum[p] - sum[q] + 2 * e0) / (2 * h[p] * h[q]);
      kernel[kOff + p * NVAR + q] = k;
      kernel[kOff + q * NVAR + p] = k;
    }
  }
}

export class XCResponse {
  private readonly meta: boolean;
  /** Basis functions, and for a GGA their x, y, z derivatives (points × nbasis) */
  private readonly ao: Matrix[];
  /** The same quantities of the occupied orbitals, per spin (points × nocc) */
  private readonly occ: Matrix[][];
  private readonly weight: Float64Array;
  /** ∇ρ per spin: x, y, z of each point */
  private readonly grad: Float64Array[];
  /** vγαα, vγββ, vγαβ of each point */
  private readonly vgamma: Float64Array;
  private readonly kernel: Float64Array;

  constructor(
    f: XCFunctional, grid: GridPoint[], shells: PrimitiveShell[], normFactors: number[],
    private readonly nbasis: number, Cocc: Matrix[],
  ) {
    this.meta = f.type === 'meta-GGA';
    const gga = f.type !== 'LDA';
    const ncomp = gga ? 4 : 1;
    const n = nbasis, npts = grid.length;
    const norms = buildShellNormCache(shells);

    this.ao = Array.from({ length: ncomp }, () => new Matrix(npts, n));
    grid.forEach((g, p) => {
      const b = evaluateBasisFunctionsScreened(shells, norms, normFactors, n, g.x, g.y, g.z, gga);
      const parts = [b.phi, b.dphiDx, b.dphiDy, b.dphiDz];
      for (let c = 0; c < ncomp; c++) this.ao[c].data.set(parts[c], p * n);
    });
    this.occ = Cocc.map(C => this.ao.map(A => matmul(A, C)));

    this.weight = new Float64Array(npts);
    this.grad = [new Float64Array(3 * npts), new Float64Array(3 * npts)];
    this.vgamma = new Float64Array(3 * npts);
    this.kernel = new Float64Array(NVAR * NVAR * npts);
    const rho = this.occ.map(o => pointProduct(o[0], o[0]));
    for (let c = 1; c < ncomp; c++) {
      this.occ.forEach((o, s) => {
        const d = pointProduct(o[c], o[0]);
        for (let p = 0; p < npts; p++) this.grad[s][3 * p + c - 1] = 2 * d[p];
      });
    }
    const tau = this.meta ? this.occ.map(o => kineticProduct(o, o)) : [];
    for (let p = 0; p < npts; p++) {
      if (rho[0][p] + rho[1][p] < RHO_MIN) continue; // weight 0
      this.weight[p] = grid[p].weight;
      const [a, b] = this.grad;
      const u = [rho[0][p], rho[1][p], 0, 0, 0, 0, 0];
      if (this.meta) { u[5] = 0.5 * tau[0][p]; u[6] = 0.5 * tau[1][p]; }
      for (let c = 3 * p; c < 3 * p + 3; c++) {
        u[2] += a[c] * a[c];
        u[3] += b[c] * b[c];
        u[4] += a[c] * b[c];
      }
      differentiate(f, u, gga, this.meta, this.kernel, NVAR * NVAR * p, this.vgamma, 3 * p);
    }
  }

  /** δV_α and δV_β for δD_s = Y_s C_occ,sᵀ + C_occ,s Y_sᵀ */
  apply(Y: Matrix[]): Matrix[] {
    const n = this.nbasis, npts = this.weight.length;
    const gga = this.ao.length > 1;
    const y = Y.map(M => this.ao.map(A => matmul(A, M)));
    const dRho = [0, 1].map(s => pointProduct(this.occ[s][0], y[s][0])); // half of δρ
    const dGrad = [0, 1].map(s => [1, 2, 3].slice(0, this.ao.length - 1).map(c => {
      const l = pointProduct(this.occ[s][c], y[s][0]), r = pointProduct(this.occ[s][0], y[s][c]);
      return l.map((v, p) => 2 * (v + r[p]));
    }));

    const dTau = this.meta ? [0, 1].map(s => kineticProduct(this.occ[s], y[s])) : [];

    const T = [new Matrix(npts, n), new Matrix(npts, n)];
    const vtau = [new Float64Array(this.meta ? npts : 0), new Float64Array(this.meta ? npts : 0)];
    const du = new Float64Array(NVAR), dv = new Float64Array(NVAR);
    for (let p = 0; p < npts; p++) {
      const w = this.weight[p];
      if (w === 0) continue;
      du.fill(0);
      du[0] = 2 * dRho[0][p];
      du[1] = 2 * dRho[1][p];
      if (gga) {
        for (let c = 0; c < 3; c++) {
          const a = this.grad[0][3 * p + c], b = this.grad[1][3 * p + c];
          const da = dGrad[0][c][p], db = dGrad[1][c][p];
          du[2] += 2 * a * da;
          du[3] += 2 * b * db;
          du[4] += a * db + b * da;
        }
      }
      if (this.meta) {
        du[5] = dTau[0][p];
        du[6] = dTau[1][p];
      }
      for (let i = 0; i < NVAR; i++) {
        let v = 0;
        for (let j = 0; j < NVAR; j++) v += this.kernel[NVAR * (NVAR * p + i) + j] * du[j];
        dv[i] = v;
      }
      for (let s = 0; s < 2; s++) {
        const row = p * n, t = T[s].data;
        const f0 = 0.5 * w * dv[s];
        for (let mu = row; mu < row + n; mu++) t[mu] = f0 * this.ao[0].data[mu];
        if (this.meta) vtau[s][p] = 0.25 * w * dv[5 + s]; // ½ δv_τ ∇φ_μ·∇φ_ν, half of it
        if (!gga) continue;
        // δ(2 vγss ∇ρ_s + vγαβ ∇ρ_s')
        for (let c = 0; c < 3; c++) {
          const o = 1 - s, k = 3 * p + c;
          const f = w * (2 * dv[2 + s] * this.grad[s][k] + 2 * this.vgamma[3 * p + s] * dGrad[s][c][p]
            + dv[4] * this.grad[o][k] + this.vgamma[3 * p + 2] * dGrad[o][c][p]);
          const d = this.ao[c + 1].data;
          for (let mu = row; mu < row + n; mu++) t[mu] += f * d[mu];
        }
      }
    }
    return T.map((t, s) => {
      const half = matmulAtB(this.ao[0], t);
      if (this.meta) {
        for (let c = 1; c < 4; c++) {
          const d = this.ao[c].data;
          for (let p = 0; p < npts; p++) {
            for (let mu = p * n; mu < (p + 1) * n; mu++) t.data[mu] = vtau[s][p] * d[mu];
          }
          const part = matmulAtB(this.ao[c], t).data;
          for (let k = 0; k < part.length; k++) half.data[k] += part[k];
        }
      }
      return half.addMatrix(half.transpose());
    });
  }
}

/** Σ_i ∇A[p, i]·∇B[p, i] for each row p, given values and derivatives of both */
function kineticProduct(A: Matrix[], B: Matrix[]): Float64Array {
  const [x, y, z] = [1, 2, 3].map(c => pointProduct(A[c], B[c]));
  return x.map((v, p) => v + y[p] + z[p]);
}

/** Σ_i A[p, i] B[p, i] for each row p */
function pointProduct(A: Matrix, B: Matrix): Float64Array {
  const out = new Float64Array(A.rows);
  for (let p = 0; p < A.rows; p++) {
    let s = 0;
    for (let k = p * A.cols; k < (p + 1) * A.cols; k++) s += A.data[k] * B.data[k];
    out[p] = s;
  }
  return out;
}
