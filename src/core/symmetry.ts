/**
 * Does a density have the symmetry of the molecule?
 *
 * Restricted solutions of broken symmetry can lie below the regular one (one π orbital of
 * C2 doubly occupied, N2+ with a dipole moment). They are artefacts of the method rather than
 * the state asked for, so the search for lower solutions has to tell them apart.
 */

import type { Atom, PrimitiveShell } from './types';
import { matmul } from '../linalg/matmul';
import { Matrix } from '../linalg/matrix';
import { buildShellNormCache, evaluateBasisFunctionsScreened } from './xcIntegration';

type Vec = [number, number, number];
/** Rows of a 3 × 3 orthogonal matrix, acting about the centre of the nuclei */
type Operation = [Vec, Vec, Vec];

const TOLERANCE = 1e-3; // bohr

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec =>
  [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const scale = (a: Vec, f: number): Vec => [a[0] * f, a[1] * f, a[2] * f];
const norm = (a: Vec) => Math.sqrt(dot(a, a));
const apply = (R: Operation, v: Vec): Vec => [dot(R[0], v), dot(R[1], v), dot(R[2], v)];

/** Σ_k to_k from_kᵀ: takes one orthonormal frame to another */
function frameMap(from: Vec[], to: Vec[]): Operation {
  const row = (r: number): Vec => [0, 1, 2].map(c =>
    from.reduce((s, f, k) => s + to[k][r] * f[c], 0)) as Vec;
  return [row(0), row(1), row(2)];
}

/** Orthonormal frame with the first axis along a and the second in the plane of a and b */
function frame(a: Vec, b: Vec, hand: 1 | -1 = 1): Vec[] {
  const x = scale(a, 1 / norm(a));
  const y0 = sub(b, scale(x, dot(x, b)));
  const y = scale(y0, 1 / norm(y0));
  return [x, y, scale(cross(x, y), hand)];
}

function nuclearCentre(atoms: Atom[]): Vec {
  const z = atoms.reduce((s, a) => s + a.atomicNumber, 0);
  return scale(atoms.reduce<Vec>((s, { atomicNumber: q, coordinate: r }) =>
    [s[0] + q * r.x, s[1] + q * r.y, s[2] + q * r.z], [0, 0, 0]), 1 / z);
}

/** Symmetry operations of the nuclei. Of the rotations about the axis of a linear molecule,
 *  and of those of an atom, quarter turns: they tell the components of a p shell apart. */
export function symmetryOperations(atoms: Atom[]): Operation[] {
  const centre = nuclearCentre(atoms);
  const pos = atoms.map(({ coordinate: r }) => sub([r.x, r.y, r.z], centre));
  const keepsNuclei = (R: Operation) => pos.every((p, i) => {
    const q = apply(R, p);
    return pos.some((o, j) => atoms[j].atomicNumber === atoms[i].atomicNumber && norm(sub(q, o)) < TOLERANCE);
  });

  const first = pos.reduce((m, p, i) => (norm(p) > norm(pos[m]) ? i : m), 0);
  const a = pos[first];
  if (norm(a) < TOLERANCE) {
    return [[[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]]];
  }
  const second = pos.findIndex(p => norm(cross(a, p)) > 1e-2 * norm(a));
  if (second < 0) {
    const [x, y, z] = frame(a, Math.abs(a[0]) < 0.9 * norm(a) ? [1, 0, 0] : [0, 1, 0]);
    return [frameMap([x, y, z], [x, z, scale(y, -1)]), frameMap([x, y, z], [scale(x, -1), scale(y, -1), scale(z, -1)])]
      .filter(keepsNuclei);
  }

  const from = frame(a, pos[second]);
  const like = (i: number, j: number) => atoms[i].atomicNumber === atoms[j].atomicNumber &&
    Math.abs(norm(pos[i]) - norm(pos[j])) < TOLERANCE;
  const ops: Operation[] = [];
  pos.forEach((p, i) => {
    if (!like(i, first)) return;
    pos.forEach((q, j) => {
      if (!like(j, second) || norm(cross(p, q)) < 1e-3 * norm(p)) return;
      for (const hand of [1, -1] as const) {
        const R = frameMap(from, frame(p, q, hand));
        if (keepsNuclei(R)) ops.push(R);
      }
    });
  });
  return ops;
}

const isInversion = (R: Operation) => R.every((row, i) => Math.abs(row[i] + 1) < 1e-6);

export interface Asymmetry {
  /** Under inversion. No state of a centrosymmetric molecule changes under it. */
  inversion: number;
  /** Under the other operations, for the spin that changes less. An open degenerate shell
   *  breaks them for one spin (the hole in the π shell of N2+), a doubly occupied π orbital
   *  next to an empty one for both. */
  rest: number;
}

/** Largest change of the densities under the operations of the molecule, relative to the
 *  largest value, sampled at points around the nuclei. */
export function densityAsymmetry(
  densities: Matrix[], atoms: Atom[], shells: PrimitiveShell[], normFactors: number[], nbasis: number,
): Asymmetry {
  const ops = symmetryOperations(atoms);
  const centre = nuclearCentre(atoms);
  const points: Vec[] = [];
  // Directions without any symmetry of their own
  const directions: Vec[] = [[0.83, 0.47, 0.30], [-0.35, 0.86, -0.37], [0.28, -0.41, 0.87], [-0.74, -0.22, -0.64]];
  for (const { coordinate: r } of atoms) {
    for (const d of directions) {
      for (const t of [0.7, 1.4]) points.push(sub([r.x + t * d[0], r.y + t * d[1], r.z + t * d[2]], centre));
    }
  }

  const norms = buildShellNormCache(shells);
  const values = (at: Vec[]): number[][] => {
    const phi = new Matrix(at.length, nbasis);
    at.forEach((p, k) => phi.data.set(evaluateBasisFunctionsScreened(
      shells, norms, normFactors, nbasis, p[0] + centre[0], p[1] + centre[1], p[2] + centre[2], false,
    ).phi, k * nbasis));
    return densities.map(P => {
      const phiP = matmul(phi, P);
      return at.map((_, k) => {
        let v = 0;
        for (let m = 0; m < nbasis; m++) v += phiP.data[k * nbasis + m] * phi.data[k * nbasis + m];
        return v;
      });
    });
  };

  const reference = values(points);
  const largest = reference.map(rho => Math.max(...rho, 1e-12));
  let inversion = 0;
  const rest = densities.map(() => 0);
  for (const R of ops) {
    values(points.map(p => apply(R, p))).forEach((rho, s) => {
      const change = Math.max(...rho.map((v, k) => Math.abs(v - reference[s][k]))) / largest[s];
      if (isInversion(R)) inversion = Math.max(inversion, change);
      else rest[s] = Math.max(rest[s], change);
    });
  }
  return { inversion, rest: Math.min(...rest) };
}
