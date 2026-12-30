/**
 * Exchange-correlation kernel of a closed-shell density: the second derivatives of the XC
 * energy with respect to the density, its gradient and (meta-GGA) the kinetic energy density.
 *
 * The energy per volume e(ρα, ρβ, ∇ρα, ∇ρβ, τα, τβ) is expanded around ρα = ρβ = ρ/2 in
 *   singlet:  a change of the total density (δρ, δ∇ρ, δτ), shared equally by both spins
 *   triplet:  the same for the spin density ρα − ρβ
 * The derivatives are central differences of the energy with steps relative to the natural
 * scale of each variable.
 */

import type { PrimitiveShell } from './types';
import type { XCFunctional } from './xcFunctional';
import type { GridPoint } from './grid';
import type { Matrix } from '../linalg/matrix';
import { buildShellNormCache, evaluateBasisFunctionsScreened } from './xcIntegration';

/** Second derivatives; p is the gradient component along ∇ρ, perp either one across it. */
export interface XCKernelPoint {
  rr: number; rp: number; pp: number; perp: number;
  rt: number; pt: number; tt: number;
}

const RHO_MIN = 1e-10; // as in the XC integration
const H = 2e-3;        // relative step

/** Kernel at one point with total density rho, |∇ρ| = grad and total kinetic energy density tau. */
export function xcKernelAtPoint(
  fn: XCFunctional, rho: number, grad: number, tau: number, isTriplet: boolean,
): XCKernelPoint {
  const isGGA = fn.type !== 'LDA', isMeta = fn.type === 'meta-GGA';

  // e as a function of the displacements: r (density), p, q (gradient along / across ∇ρ), t (τ)
  const e = (r: number, p: number, q: number, t: number): number => {
    const s = isTriplet ? -1 : 1; // β gets the opposite change in the triplet case
    const rhoA = (rho + r) / 2, rhoB = (rho + s * r) / 2;
    const ax = (grad + p) / 2, bx = (grad + s * p) / 2, ay = q / 2, by = s * q / 2;
    const inp = {
      rhoA, rhoB,
      gammaAA: ax * ax + ay * ay, gammaBB: bx * bx + by * by, gammaAB: ax * bx + ay * by,
      tauA: (tau + t) / 2, tauB: (tau + s * t) / 2,
    };
    return (fn.energyPerParticle?.(inp) ?? fn.evaluate(inp).exc) * (rhoA + rhoB);
  };

  const hr = H * rho;
  const hp = H * Math.max(grad, 2 * rho * Math.cbrt(rho));
  const ht = H * tau;
  const e0 = e(0, 0, 0, 0);
  const second = (f: (x: number) => number, h: number): number =>
    (16 * (f(h) + f(-h)) - (f(2 * h) + f(-2 * h)) - 30 * e0) / (12 * h * h);
  const mixed = (f: (x: number, y: number) => number, hx: number, hy: number): number =>
    (f(hx, hy) - f(hx, -hy) - f(-hx, hy) + f(-hx, -hy)) / (4 * hx * hy);

  const k: XCKernelPoint = {
    rr: second(x => e(x, 0, 0, 0), hr), rp: 0, pp: 0, perp: 0, rt: 0, pt: 0, tt: 0,
  };
  if (isGGA) {
    k.pp = second(x => e(0, x, 0, 0), hp);
    k.perp = second(x => e(0, 0, x, 0), hp);
    k.rp = mixed((x, y) => e(x, y, 0, 0), hr, hp);
  }
  if (isMeta && ht > 0) {
    k.tt = second(x => e(0, 0, 0, x), ht);
    k.rt = mixed((x, y) => e(x, 0, 0, y), hr, ht);
    k.pt = mixed((x, y) => e(0, x, 0, y), hp, ht);
  }
  return k;
}

/** Kernel matrix (ia|f_xc|jb) over the singles i → a (flat, symmetric, index i·nvir + a),
 *  the second derivative with respect to the total (singlet) or spin (triplet) density. */
export function computeXCKernelMatrix(
  fn: XCFunctional, grid: GridPoint[],
  shells: PrimitiveShell[], normFactors: number[],
  C: Matrix, nocc: number, nbasis: number, isTriplet: boolean,
): Float64Array {
  const nvir = nbasis - nocc;
  const dim = nocc * nvir;
  const isGGA = fn.type !== 'LDA', isMeta = fn.type === 'meta-GGA';
  const nc = isMeta ? 5 : isGGA ? 4 : 1; // ρ, ∇ρ, τ of the transition density
  const BLOCK = 128;
  const K = new Float64Array(dim * dim);
  // [pair][component][point]: transition densities X and kernel · weight · X
  const stride = nc * BLOCK;
  const X = new Float64Array(dim * stride), Y = new Float64Array(dim * stride);
  const mo = new Float64Array(nbasis * (isGGA ? 4 : 1)); // value, then x, y, z derivatives
  const shellNorms = buildShellNormCache(shells);

  let filled = 0;
  const flush = () => {
    if (filled === 0) return;
    for (let ia = 0; ia < dim; ia++) {
      for (let jb = 0; jb <= ia; jb++) {
        let s = 0;
        for (let c = 0; c < nc; c++) {
          const xo = ia * stride + c * BLOCK, yo = jb * stride + c * BLOCK;
          for (let g = 0; g < filled; g++) s += X[xo + g] * Y[yo + g];
        }
        K[ia * dim + jb] += s;
      }
    }
    filled = 0;
  };

  for (const gp of grid) {
    const { phi, dphiDx, dphiDy, dphiDz, sigIdx, nsig } = evaluateBasisFunctionsScreened(
      shells, shellNorms, normFactors, nbasis, gp.x, gp.y, gp.z, isGGA,
    );
    if (nsig === 0) continue;
    mo.fill(0);
    for (let ii = 0; ii < nsig; ii++) {
      const mu = sigIdx[ii], row = mu * nbasis;
      for (let p = 0; p < nbasis; p++) {
        const c = C.data[row + p];
        mo[p] += c * phi[mu];
        if (isGGA) {
          mo[nbasis + p] += c * dphiDx[mu];
          mo[2 * nbasis + p] += c * dphiDy[mu];
          mo[3 * nbasis + p] += c * dphiDz[mu];
        }
      }
    }

    let rho = 0, gx = 0, gy = 0, gz = 0, tau = 0;
    for (let i = 0; i < nocc; i++) {
      const v = mo[i];
      rho += 2 * v * v;
      if (isGGA) {
        const x = mo[nbasis + i], y = mo[2 * nbasis + i], z = mo[3 * nbasis + i];
        gx += 4 * v * x; gy += 4 * v * y; gz += 4 * v * z;
        tau += x * x + y * y + z * z;
      }
    }
    if (rho < RHO_MIN) continue;
    const grad = Math.sqrt(gx * gx + gy * gy + gz * gz);
    const k = xcKernelAtPoint(fn, rho, grad, tau, isTriplet);
    const w = gp.weight;
    const nx = grad > 0 ? gx / grad : 0, ny = grad > 0 ? gy / grad : 0, nz = grad > 0 ? gz / grad : 0;

    for (let i = 0; i < nocc; i++) {
      const vi = mo[i];
      for (let a = 0; a < nvir; a++) {
        const va = mo[nocc + a];
        const r1 = vi * va;
        let o = (i * nvir + a) * stride + filled;
        X[o] = r1;
        if (!isGGA) { Y[o] = w * k.rr * r1; continue; }
        const ix = mo[nbasis + i], iy = mo[2 * nbasis + i], iz = mo[3 * nbasis + i];
        const ax = mo[nbasis + nocc + a], ay = mo[2 * nbasis + nocc + a], az = mo[3 * nbasis + nocc + a];
        const dx = vi * ax + va * ix, dy = vi * ay + va * iy, dz = vi * az + va * iz;
        const dn = nx * dx + ny * dy + nz * dz;
        const t1 = isMeta ? 0.5 * (ix * ax + iy * ay + iz * az) : 0;
        const along = k.rp * r1 + (k.pp - k.perp) * dn + k.pt * t1;
        Y[o] = w * (k.rr * r1 + k.rp * dn + k.rt * t1);
        o += BLOCK; X[o] = dx; Y[o] = w * (k.perp * dx + along * nx);
        o += BLOCK; X[o] = dy; Y[o] = w * (k.perp * dy + along * ny);
        o += BLOCK; X[o] = dz; Y[o] = w * (k.perp * dz + along * nz);
        if (isMeta) { o += BLOCK; X[o] = t1; Y[o] = w * (k.rt * r1 + k.pt * dn + k.tt * t1); }
      }
    }
    if (++filled === BLOCK) flush();
  }
  flush();
  for (let ia = 0; ia < dim; ia++) for (let jb = 0; jb < ia; jb++) K[jb * dim + ia] = K[ia * dim + jb];
  return K;
}
