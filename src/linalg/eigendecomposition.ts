/** Jacobi eigendecomposition for real symmetric matrices */

import { Matrix, type FloatArray } from './matrix';

/** Diagonalise the symmetric n × n matrix `a` in place, always rotating away the largest
 *  off-diagonal element. Returns the eigenvectors as the rows of an n × n array.
 *
 *  The largest element of each row is kept, so that finding the pivot costs O(n) instead of
 *  O(n²) and the whole decomposition O(n³). */
export function jacobiRotations(a: Float64Array, n: number, tolerance: number): Float64Array {
  const V = new Float64Array(n * n);
  for (let i = 0; i < n; i++) V[i * n + i] = 1;

  // Largest |a[i, j]| with j > i, and the first j that has it
  const rowMax = new Float64Array(n);
  const rowCol = new Int32Array(n);
  const scanRow = (i: number) => {
    let max = 0, col = -1;
    for (let j = i + 1; j < n; j++) {
      const v = Math.abs(a[i * n + j]);
      if (v > max) { max = v; col = j; }
    }
    rowMax[i] = max;
    rowCol[i] = col;
  };
  for (let i = 0; i < n; i++) scanRow(i);

  // The tolerance is not scaled with the matrix: with pure d and f functions the Fock matrix has
  // null directions at a very high placeholder energy, beside which everything else would pass
  const maxRotations = 100 * n * n;
  for (let rotation = 0; ; rotation++) {
    let p = -1, max = 0;
    for (let i = 0; i < n; i++) if (rowMax[i] > max) { max = rowMax[i]; p = i; }
    if (p < 0 || max < tolerance) break;
    if (rotation === maxRotations) {
      console.warn(`Jacobi eigendecomposition (${n}×${n}) not converged: largest off-diagonal element ${max.toExponential(1)}`);
      break;
    }
    const q = rowCol[p];

    const app = a[p * n + p], aqq = a[q * n + q], apq = a[p * n + q];
    const theta = Math.abs(app - aqq) < 1e-30 ? Math.PI / 4 : 0.5 * Math.atan2(2 * apq, app - aqq);
    const c = Math.cos(theta), s = Math.sin(theta);

    for (let i = 0; i < n; i++) {
      if (i === p || i === q) continue;
      const aip = a[i * n + p], aiq = a[i * n + q];
      a[i * n + p] = a[p * n + i] = c * aip + s * aiq;
      a[i * n + q] = a[q * n + i] = -s * aip + c * aiq;
    }
    a[p * n + p] = c * c * app + 2 * s * c * apq + s * s * aqq;
    a[q * n + q] = s * s * app - 2 * s * c * apq + c * c * aqq;
    a[p * n + q] = a[q * n + p] = 0;

    for (let i = 0; i < n; i++) {
      const vp = V[p * n + i], vq = V[q * n + i];
      V[p * n + i] = c * vp + s * vq;
      V[q * n + i] = -s * vp + c * vq;
    }

    // Of the rows above q only the columns p and q have changed, except in row p itself
    for (let i = 0; i < q; i++) {
      if (i === p || rowCol[i] === p || rowCol[i] === q) { scanRow(i); continue; }
      for (let j = i < p ? p : q; ; j = q) {
        const v = Math.abs(a[i * n + j]);
        if (v > rowMax[i] || (v === rowMax[i] && j < rowCol[i])) { rowMax[i] = v; rowCol[i] = j; }
        if (j === q) break;
      }
    }
    scanRow(q);
  }
  return V;
}

/** Returns { eigenvalues, eigenvectors } where eigenvectors columns are the eigenvectors.
 *  eigenvalues are sorted ascending. */
export function jacobiEigen(A: Matrix): { eigenvalues: FloatArray; eigenvectors: Matrix } {
  const n = A.rows;
  const a = new Float64Array(A.data);
  const V = jacobiRotations(a, n, 1e-12);

  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => a[i * n + i] - a[j * n + j]);
  const eigenvectors = new Matrix(n, n);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) eigenvectors.data[i * n + j] = V[order[j] * n + i];
  }
  return { eigenvalues: Float64Array.from(order, i => a[i * n + i]), eigenvectors };
}
