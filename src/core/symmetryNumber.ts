/** Rotational symmetry number σ: how many proper rotations bring the molecule onto itself */

type V3 = [number, number, number];

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 =>
  [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3) => Math.sqrt(dot(a, a));
const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const distance = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Right-handed orthonormal axes, the first along a and the second in the plane of a and b */
function frame(a: V3, b: V3): [V3, V3, V3] {
  const e1 = scale(a, 1 / norm(a));
  const n = cross(a, b);
  const e3 = scale(n, 1 / norm(n));
  return [e1, cross(e3, e1), e3];
}

/** True if the products of the permutations are all among them */
function isGroup(perms: number[][]): boolean {
  const known = new Set(perms.map(p => p.join()));
  return perms.every(p => perms.every(q => known.has(q.map(k => p[k]).join())));
}

/**
 * σ from the geometry. Atoms are equivalent if their masses are equal and a rotation takes one
 * to within `tolerance` (bohr) of the other, as optimized and typed geometries are never exact.
 */
export function rotationalSymmetryNumber(
  masses: number[], coords: ArrayLike<number>, tolerance = 0.03,
): number {
  const nAtom = masses.length;
  if (nAtom < 2) return 1;

  const total = masses.reduce((s, m) => s + m, 0);
  const center: V3 = [0, 0, 0];
  for (let i = 0; i < nAtom; i++)
    for (let k = 0; k < 3; k++) center[k] += masses[i] * coords[3 * i + k] / total;
  const pos = masses.map((_, i): V3 =>
    [coords[3 * i] - center[0], coords[3 * i + 1] - center[1], coords[3 * i + 2] - center[2]]);

  /** Where a map sends each atom, or null if it does not bring the molecule onto itself */
  const permutation = (map: (r: V3) => V3, tol: number): number[] | null => {
    const used = new Set<number>();
    const perm: number[] = [];
    for (let i = 0; i < nAtom; i++) {
      const r = map(pos[i]);
      const j = pos.findIndex((p, k) => !used.has(k) && masses[k] === masses[i] && distance(r, p) < tol);
      if (j < 0) return null;
      used.add(j);
      perm.push(j);
    }
    return perm;
  };

  // Two atoms not in line with the center fix a rotation: take the pair that spans the largest area
  let a = 0, b = 0, area = 0;
  for (let i = 0; i < nAtom; i++)
    for (let j = i + 1; j < nAtom; j++) {
      const s = norm(cross(pos[i], pos[j]));
      if (s > area) { a = i; b = j; area = s; }
    }
  const size = Math.max(...pos.map(norm));
  if (area < 1e-2 * size * size) {
    // Linear: only the turn end over end counts
    return permutation(r => scale(r, -1), tolerance) ? 2 : 1;
  }

  const from = frame(pos[a], pos[b]);
  for (let tol = tolerance; tol > 1e-4; tol /= 2) {
    const perms: number[][] = [];
    for (let i = 0; i < nAtom; i++) {
      if (masses[i] !== masses[a] || Math.abs(norm(pos[i]) - norm(pos[a])) > tol) continue;
      for (let j = 0; j < nAtom; j++) {
        if (j === i || masses[j] !== masses[b] || Math.abs(norm(pos[j]) - norm(pos[b])) > tol) continue;
        if (Math.abs(distance(pos[i], pos[j]) - distance(pos[a], pos[b])) > 2 * tol) continue;
        const to = frame(pos[i], pos[j]);
        const perm = permutation(r => {
          const c = [dot(from[0], r), dot(from[1], r), dot(from[2], r)];
          return [0, 1, 2].map(k => c[0] * to[0][k] + c[1] * to[1][k] + c[2] * to[2][k]) as V3;
        }, tol);
        if (perm) perms.push(perm);
      }
    }
    // A distortion close to the tolerance can pass for some of the rotations only
    if (isGroup(perms)) return perms.length;
  }
  return 1;
}
