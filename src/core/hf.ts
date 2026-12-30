/** Abstract HF/KS base class with SCF loop — port of GANSU hf.cu */

import type { Atom, PrimitiveShell, ShellTypeInfo, BasisRange } from './types';
import { Matrix } from '../linalg/matrix';
import { jacobiEigen } from '../linalg/eigendecomposition';
import { matmul, matmulAtB } from '../linalg/matmul';
import { computeOneElectronIntegrals } from './integrals1e';
import { computeLongRangeERIs } from './integrals2e';
import { ERIStored } from './eri';
import type { SCFAccelMethod, SCFAccelParams, SCFAccelerator } from './scfAccelerator';
import { createAccelerator } from './accelFactory';
import type { XCFunctional } from './xcFunctional';
import type { GridPoint, GridLevel } from './grid';
import type { RIData } from './ri';
import { isWasmAvailable, computeFockUhfWasm } from './eriWasm';
import { XCResponse } from './xcResponse';
import {
  columns, symmetricProduct, UNSTABLE_THRESHOLD, type ResponseBuilder, type StabilityResult,
} from './uhfStability';

export type EriBackend = 'auto' | 'js' | 'wasm';
export type EriAlgorithm = 'auto' | 'md' | 'os' | 'rys' | 'hgp';

export interface SCFCallbacks {
  onIteration?: (iter: number, energy: number, deltaE: number) => void;
  onProgress?: (message: string) => void;
  onPhase?: (phase: string, status: 'start' | 'done') => void;
  eriBackend?: EriBackend;
  /** Converge the density further than usual (for finite differences of gradients). */
  tightConvergence?: boolean;
  scfAccelMethod?: SCFAccelMethod;
  scfAccelParams?: SCFAccelParams;
}

export abstract class HF {
  readonly numBasis: number;
  readonly numElectrons: number;
  readonly numAlphaSpins: number;
  readonly numBetaSpins: number;
  readonly atoms: Atom[];
  readonly primitiveShells: PrimitiveShell[];
  readonly shellTypeInfos: ShellTypeInfo[];
  readonly atomToBasisRange: BasisRange[];
  readonly normFactors: number[];

  protected overlapMatrix!: Matrix;
  protected coreHamiltonianMatrix!: Matrix;
  protected kineticMatrix!: Matrix;
  protected transformMatrix!: Matrix;
  protected nuclearRepulsionEnergy = 0;

  get overlap(): Matrix { return this.overlapMatrix; }
  get coreHamiltonian(): Matrix { return this.coreHamiltonianMatrix; }
  get kinetic(): Matrix { return this.kineticMatrix; }
  get nuclearRepulsion(): number { return this.nuclearRepulsionEnergy; }

  protected maxIter = 200;
  protected eriBackend: EriBackend = 'auto';
  protected scfAccelerator?: SCFAccelerator;

  protected abstract readonly methodName: 'RHF' | 'UHF' | 'ROHF';
  protected readonly convergenceThreshold = 1e-8;
  /** RMS change of the density matrices required along with the energy */
  protected readonly densityThreshold = 1e-6;
  /** Largest element of FPS - SPF accepted as self-consistent */
  protected readonly commutatorThreshold = 1e-4;

  // DFT configuration (null = pure HF)
  protected _xcFunctional?: XCFunctional;
  protected _grid?: GridPoint[];
  protected _coarseGrid?: GridPoint[];
  protected _targetGrid?: GridPoint[];
  protected _gridLevel: GridLevel = 'medium';
  protected _xcEnergy = 0;
  protected _gridElectrons?: number;
  protected _gridSwitched = false;

  get xcFunctional(): XCFunctional | undefined { return this._xcFunctional; }
  get grid(): GridPoint[] | undefined { return this._grid; }
  get xcEnergy(): number { return this._xcEnergy; }
  /** ∫ρ dr evaluated on the XC grid (DFT only). Deviation from the electron
   *  count is the standard sanity check on grid quality. */
  get gridElectrons(): number | undefined { return this._gridElectrons; }

  setDFT(functional: XCFunctional, grid: GridPoint[], coarseGrid?: GridPoint[]) {
    this._xcFunctional = functional;
    this._targetGrid = grid;
    this._coarseGrid = coarseGrid;
    // Start with coarse grid if available, otherwise use target
    this._grid = coarseGrid ?? grid;
    this._gridSwitched = !coarseGrid;
  }

  /** Switch to target (fine) grid when SCF is nearly converged */
  protected switchToTargetGrid(): void {
    if (!this._gridSwitched && this._targetGrid) {
      this._grid = this._targetGrid;
      this._gridSwitched = true;
      // The DIIS/ADIIS history holds Fock matrices built on the coarse grid. They are
      // inconsistent with the new objective, and when the density can no longer change
      // (H2/STO-3G: fixed by symmetry) the error vectors vanish and the extrapolation
      // returns an arbitrary mixture of coarse- and target-grid Fock matrices — the
      // energy still converges but orbital energies come out 0.5 eV off. Start afresh.
      this.scfAccelerator?.reset();
    }
  }

  /** RI has no long-range integrals: a range-separated hybrid would silently lose that exchange. */
  protected requireNoRangeSeparation() {
    if (this._xcFunctional?.rangeSeparation?.beta) {
      throw new Error(`${this._xcFunctional.name} needs stored ERIs: RI has no long-range exchange`);
    }
  }

  /** Range-separated hybrids: the integrals of the operator [α + β·erf(ωr)]/r that the exact
   *  exchange uses. Undefined for other functionals, whose exchange is a fraction of eri. */
  protected rangeSeparatedExchangeERI(
    eri: ERIStored, onProgress?: (percent: number, msg?: string) => void,
  ): ERIStored | undefined {
    const rs = this._xcFunctional?.rangeSeparation;
    if (!rs || rs.beta === 0 || rs.omega <= 0) return undefined;
    onProgress?.(50, `Long-range ERI (ω=${rs.omega})`);
    const data = computeLongRangeERIs(
      this.primitiveShells, this.normFactors, this.numBasis, rs.omega, 1e-10,
    );
    for (let k = 0; k < data.length; k++) data[k] = rs.alpha * eri.data[k] + rs.beta * data[k];
    onProgress?.(100, 'Long-range ERI done');
    return new ERIStored(data, this.numBasis);
  }

  get isDFT(): boolean { return this._xcFunctional !== undefined; }

  constructor(
    numBasis: number, numElectrons: number, numAlphaSpins: number, numBetaSpins: number,
    atoms: Atom[], primitiveShells: PrimitiveShell[], shellTypeInfos: ShellTypeInfo[],
    atomToBasisRange: BasisRange[], normFactors: number[],
  ) {
    this.numBasis = numBasis;
    this.numElectrons = numElectrons;
    this.numAlphaSpins = numAlphaSpins;
    this.numBetaSpins = numBetaSpins;
    this.atoms = atoms;
    this.primitiveShells = primitiveShells;
    this.shellTypeInfos = shellTypeInfos;
    this.atomToBasisRange = atomToBasisRange;
    this.normFactors = normFactors;
  }

  /** Compute nuclear repulsion energy E_nuc = Σ_i Σ_{j>i} Z_i*Z_j / r_ij */
  computeNuclearRepulsionEnergy(): number {
    let E = 0;
    for (let i = 0; i < this.atoms.length; i++) {
      for (let j = i + 1; j < this.atoms.length; j++) {
        const ai = this.atoms[i], aj = this.atoms[j];
        const dx = ai.coordinate.x - aj.coordinate.x;
        const dy = ai.coordinate.y - aj.coordinate.y;
        const dz = ai.coordinate.z - aj.coordinate.z;
        const r = Math.sqrt(dx * dx + dy * dy + dz * dz);
        E += ai.atomicNumber * aj.atomicNumber / r;
      }
    }
    this.nuclearRepulsionEnergy = E;
    return E;
  }

  /** Compute overlap and core Hamiltonian matrices */
  computeCoreHamiltonianMatrix() {
    const { overlap, coreHamiltonian, kinetic } = computeOneElectronIntegrals(
      this.primitiveShells, this.atoms, this.normFactors, this.numBasis,
    );
    this.overlapMatrix = overlap;
    this.coreHamiltonianMatrix = coreHamiltonian;
    this.kineticMatrix = kinetic;
  }

  /**
   * Cartesian → spherical map T (numBasis × nSph), set when the basis is used with
   * pure d/f functions. Every integral stays Cartesian; T only restricts the
   * variational space, inside computeTransformMatrix.
   */
  protected sphericalTransform: Matrix | null = null;

  setSphericalTransform(T: Matrix) {
    if (T.rows !== this.numBasis) throw new Error(`Spherical map has ${T.rows} rows, basis has ${this.numBasis}`);
    this.sphericalTransform = T;
  }

  /**
   * Columns of X that span nothing: linearly dependent directions, and in a
   * spherical basis the Cartesian-only combinations (the s hidden in a d shell, the
   * p in an f shell). Diagonalising X^T F X leaves one fake orbital per such column.
   */
  protected nullDirections: number[] = [];

  /**
   * Energy given to the fake orbitals so they sort above every real one. They have
   * identically zero coefficients, so any correlation method sees them as virtuals
   * whose integrals all vanish and that therefore contribute nothing.
   */
  static readonly NULL_ORBITAL_ENERGY = 1e4;

  /** Real molecular orbitals: the first numMO columns of C (and entries of ε). */
  get numMO(): number { return this.numBasis - this.nullDirections.length; }

  /**
   * Compute the orthogonalising transformation X (numBasis × numBasis).
   *
   * Cartesian basis: X = U s^{-1/2}, with near-singular directions zeroed.
   * Spherical basis: X = T U' s'^{-1/2}, where U', s' diagonalise T^T S T. Only the
   * first nSph columns are non-zero, so every matrix keeps its Cartesian size —
   * nothing downstream has to know about two dimensions — while C = X C' can only
   * ever contain pure functions.
   */
  computeTransformMatrix() {
    const n = this.numBasis;
    const T = this.sphericalTransform;
    const S = T ? matmul(matmulAtB(T, this.overlapMatrix), T) : this.overlapMatrix;
    const m = S.rows;
    const { eigenvalues, eigenvectors } = jacobiEigen(S);

    // U s^{-1/2} (filter out near-zero eigenvalues for linear dependence)
    const sInvSqrt = new Matrix(m, m);
    for (let i = 0; i < m; i++) {
      if (eigenvalues[i] > 1e-6) {
        sInvSqrt.set(i, i, 1.0 / Math.sqrt(eigenvalues[i]));
      }
    }
    const Xsub = matmul(eigenvectors, sInvSqrt);

    if (!T) {
      this.transformMatrix = Xsub;
    } else {
      const Xsph = matmul(T, Xsub); // n × m
      const X = new Matrix(n, n);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) X.data[i * n + j] = Xsph.data[i * m + j];
      }
      this.transformMatrix = X;
    }

    this.nullDirections = [];
    const X = this.transformMatrix;
    for (let j = 0; j < n; j++) {
      let zero = true;
      for (let i = 0; i < n && zero; i++) if (X.data[i * n + j] !== 0) zero = false;
      if (zero) this.nullDirections.push(j);
    }
  }

  /**
   * F' = X^T F X, with the null directions pushed to NULL_ORBITAL_ENERGY. Without
   * the shift they diagonalise to ε = 0, which sits below a positive LUMO and would
   * be reported as one.
   */
  protected toOrthogonalBasis(F: Matrix): Matrix {
    const X = this.transformMatrix;
    const Fp = matmul(matmulAtB(X, F), X);
    for (const k of this.nullDirections) Fp.set(k, k, HF.NULL_ORBITAL_ENERGY);
    return Fp;
  }

  /**
   * DIIS error for a restricted variational space. FPS - SPF in the AO basis does
   * not vanish at convergence when F couples the occupied space to functions
   * outside it, so the commutator is measured in the orthogonal basis instead.
   * A full Cartesian basis is returned unchanged, keeping that path bit-identical.
   */
  protected projectError(e: Matrix): Matrix {
    if (this.nullDirections.length === 0) return e;
    const X = this.transformMatrix;
    return matmul(matmulAtB(X, e), X);
  }

  /** FPS - SPF */
  protected commutator(F: Matrix, P: Matrix): Matrix {
    const S = this.overlapMatrix;
    return matmul(matmul(F, P), S).subMatrix(matmul(matmul(S, P), F));
  }

  /** FPS - SPF of the Fock matrices just built, zero at self-consistency: one per set of
   *  orbitals. */
  protected abstract commutatorErrors(): Matrix[];

  /** Abstract methods implemented by derived classes */
  abstract precomputeERI(onProgress?: (percent: number, msg?: string) => void, backend?: EriBackend): Promise<void>;
  abstract guessInitialFockMatrix(): void;
  abstract computeCoefficientMatrix(): void;
  abstract computeDensityMatrix(): void;
  abstract computeFockMatrix(): void | Promise<void>;
  abstract computeEnergy(): number;
  abstract updateFockMatrix(): void;
  abstract getTotalEnergy(): number;

  /** Optional SAD initial density (set before solve) */
  protected initialDensityGuess?: Matrix;
  /** Initial guess type: 'core' (default) | 'gwh' */
  protected initialGuessType: 'core' | 'gwh' = 'core';

  setInitialDensityGuess(density: Matrix) {
    this.initialDensityGuess = density;
  }

  setInitialGuessType(type: 'core' | 'gwh') {
    this.initialGuessType = type;
  }

  /** Override in subclasses to set the density matrix from SAD guess */
  protected setInitialDensity(_density: Matrix): void {
    // default no-op; subclasses override
  }

  /** Build GWH (Generalized Wolfsberg-Helmholz) Fock matrix.
   *  Diagonal: F_ii = H_ii, Off-diagonal: F_ij = K * S_ij * (H_ii + H_jj) / 2 */
  protected buildGWHFock(): Matrix {
    const K = 1.75;
    const n = this.numBasis;
    const F = new Matrix(n, n);
    for (let i = 0; i < n; i++) {
      F.set(i, i, this.coreHamiltonianMatrix.get(i, i));
      for (let j = i + 1; j < n; j++) {
        const val = K * this.overlapMatrix.get(i, j) *
          (this.coreHamiltonianMatrix.get(i, i) + this.coreHamiltonianMatrix.get(j, j)) / 2;
        F.set(i, j, val);
        F.set(j, i, val);
      }
    }
    return F;
  }

  /** GWH initial Fock guess — subclasses override to set their Fock field(s) */
  guessInitialFockMatrixGWH(): void {
    // fallback: use core Hamiltonian (subclasses should override)
    this.guessInitialFockMatrix();
  }

  // ── Internal stability ─────────────────────────────────────────────

  /** The lowest converged solution left so far for being unstable */
  protected lowestSaddle?: { energy: number; restore: () => void };

  /** RHF, UHF, ROHF or their KS counterparts */
  protected get label(): string {
    return this.isDFT ? this.methodName.replace('HF', 'KS') : this.methodName;
  }

  /** The members that make up the converged state */
  protected abstract orbitalState(): object;

  /**
   * Called when the SCF has converged. A subclass that finds a way further down says how
   * the SCF goes on: 'continue' from the orbitals, density, Fock matrices and energy it has
   * left here, or 'restart' from the density and its Fock matrices alone. Returning false
   * must leave the state untouched.
   */
  protected abstract afterConvergence(callbacks?: SCFCallbacks): Promise<false | 'continue' | 'restart'>;

  /** Atomic densities (SAD), for a second start of RHF and ROHF */
  protected atomicDensity?: () => Matrix;
  private restarted = false;

  setAtomicDensity(density: () => Matrix) {
    this.atomicDensity = density;
  }

  /** Forget the orbitals, as before the first iteration (RHF, ROHF) */
  protected clearOrbitals(): void {}

  /**
   * RHF and ROHF from the bare core or GWH guess often fill the wrong orbitals (N2/STO-3G:
   * 0.7 Eh too high), which leaves a saddle point. Then start once more from the atomic
   * densities; the lower solution is kept. The instability itself is not followed as in UHF:
   * it also leads to solutions of broken symmetry, such as an N2+ with a dipole moment. A
   * given density (SAD, or a neighbouring geometry) is trusted.
   */
  protected async restartIfUnstable(
    analyse: () => Promise<StabilityResult | null>, callbacks?: SCFCallbacks,
  ): Promise<false | 'restart'> {
    if (this.initialDensityGuess || !this.atomicDensity || this.restarted) return false;
    if (this._xcFunctional?.type !== 'meta-GGA') { // no response of these functionals: always restart
      const result = await analyse();
      if (!result) return false;
      const unstable = result.eigenvalue < UNSTABLE_THRESHOLD;
      callbacks?.onProgress?.(
        `${this.label} stability: lowest Hessian eigenvalue ${result.eigenvalue.toFixed(8)} (${unstable ? 'unstable' : 'stable'})`,
      );
      if (!unstable) return false;
    }
    this.restarted = true;
    this.lowestSaddle = { energy: this.getTotalEnergy(), restore: this.saveState() };
    callbacks?.onProgress?.('This may not be the lowest solution: SCF starts again from atomic densities (SAD)');
    this.clearOrbitals();
    this.setInitialDensity(this.atomicDensity());
    await this.computeFockMatrix();
    return 'restart';
  }

  /** Remember the converged state; the returned function puts it back. */
  protected saveState(): () => void {
    const { _xcEnergy, _gridElectrons } = this;
    const state = { ...this.orbitalState(), _xcEnergy, _gridElectrons };
    return () => { Object.assign(this, state); };
  }

  /** Response of the Fock matrices to a first-order change of the orbitals (one set per spin) */
  protected stabilityResponse(
    coeff: [Matrix, Matrix], eri: ERIStored, rangeSeparated?: ERIStored, ri?: RIData,
  ): ResponseBuilder {
    const Cocc = [columns(coeff[0], 0, this.numAlphaSpins), columns(coeff[1], 0, this.numBetaSpins)];
    const xc = this._xcFunctional;
    const twoElectron = this.twoElectronResponse(
      xc ? xc.exactExchangeFraction : 1, Cocc, eri, rangeSeparated, ri);
    if (!xc) return twoElectron;

    // The coarse grid is enough here: eigenvalues move by ~1e-3 at most, and whether a
    // rotation really goes down is decided by energies on the target grid.
    const grid = this._coarseGrid ?? this._grid!;
    const kernel = new XCResponse(xc, grid, this.primitiveShells, this.normFactors, this.numBasis, Cocc);
    return (Y) => {
      const V = twoElectron(Y), Vxc = kernel.apply(Y);
      return [V[0].addMatrix(Vxc[0]), V[1].addMatrix(Vxc[1])];
    };
  }

  /** J[δD_α + δD_β] − exchange · K[δD_s], by the same route as the Fock matrix */
  private twoElectronResponse(
    exchange: number, Cocc: Matrix[], eri: ERIStored, rangeSeparated?: ERIStored, ri?: RIData,
  ): ResponseBuilder {
    const n = this.numBasis;
    if (ri) {
      const X = Cocc.map(C => ri.halfTransform(C));
      return (Y) => {
        const J = ri.buildCoulomb(symmetricProduct(Y[0], Cocc[0]).addMatrix(symmetricProduct(Y[1], Cocc[1])));
        if (exchange === 0) return [J, J];
        const V = (s: 0 | 1) => {
          const K = ri.buildExchangeSymmetric(X[s], ri.halfTransform(Y[s]), Cocc[s].cols);
          return J.subMatrix(exchange === 1 ? K : K.scale(exchange));
        };
        return [V(0), V(1)];
      };
    }

    const eriK = rangeSeparated ?? eri;
    if (rangeSeparated) exchange = 1; // the fractions are in the integrals
    const zero = new Matrix(n, n);
    return (Y) => {
      const Da = symmetricProduct(Y[0], Cocc[0]);
      const Db = symmetricProduct(Y[1], Cocc[1]);
      const Dt = Da.addMatrix(Db);
      if (exchange !== 1) { // K is linear in the spin densities
        for (let k = 0; k < n * n; k++) { Da.data[k] *= exchange; Db.data[k] *= exchange; }
      }

      if (this.eriBackend !== 'js' && isWasmAvailable()) {
        let v = computeFockUhfWasm(
          eriK.data, Da.data, Db.data, (rangeSeparated ? zero : Dt).data, zero.data, n,
        );
        if (v && rangeSeparated) { // J has integrals of its own: add it to −K
          const J = computeFockUhfWasm(eri.data, zero.data, zero.data, Dt.data, zero.data, n);
          v = J && {
            fockAlpha: J.fockAlpha.map((x, k) => x + v!.fockAlpha[k]),
            fockBeta: J.fockBeta.map((x, k) => x + v!.fockBeta[k]),
          };
        }
        if (v) return [new Matrix(n, n, v.fockAlpha), new Matrix(n, n, v.fockBeta)];
      }

      const Va = new Matrix(n, n);
      const Vb = new Matrix(n, n);
      for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
          let J = 0, Ka = 0, Kb = 0;
          for (let k = 0; k < n; k++) {
            for (let l = 0; l < n; l++) {
              const kl = k * n + l;
              const Kij = eriK.get(i, k, j, l);
              J += Dt.data[kl] * eri.get(i, j, k, l);
              Ka += Da.data[kl] * Kij;
              Kb += Db.data[kl] * Kij;
            }
          }
          Va.set(i, j, J - Ka); Va.set(j, i, J - Ka);
          Vb.set(i, j, J - Kb); Vb.set(j, i, J - Kb);
        }
      }
      return [Va, Vb];
    };
  }

  /**
   * The spin densities, if this SCF is to treat alpha and beta as one coupled problem:
   * one set of DIIS coefficients for both (as GANSU2 does). Null keeps a DIIS per channel.
   */
  protected spinDensities(): Matrix[] | null {
    return null;
  }

  /** The density matrices, for the convergence test. */
  protected abstract allDensities(): Matrix[];

  /** Run the SCF procedure */
  async solve(callbacks?: SCFCallbacks): Promise<number> {
    this.lowestSaddle = undefined;
    this.restarted = false;
    const energy = await this.iterate(callbacks);

    // The SCF is not a descent: going on, it can still end above the point it left.
    const saddle = this.lowestSaddle as { energy: number; restore: () => void } | undefined;
    if (!saddle || energy <= saddle.energy + 1e-7) return energy;
    saddle.restore();
    callbacks?.onProgress?.(
      `Warning: the SCF ended higher (E = ${energy.toFixed(10)}); back to the lowest converged, unstable solution`,
    );
    return this.getTotalEnergy();
  }

  private async iterate(callbacks?: SCFCallbacks): Promise<number> {
    if (callbacks?.eriBackend) this.eriBackend = callbacks.eriBackend;
    const accelMethod = callbacks?.scfAccelMethod ?? 'diis';
    this.scfAccelerator = createAccelerator(accelMethod, callbacks?.scfAccelParams);

    callbacks?.onPhase?.('integrals', 'start');

    callbacks?.onProgress?.('Computing nuclear repulsion energy...');
    this.computeNuclearRepulsionEnergy();

    callbacks?.onProgress?.('Computing one-electron integrals...');
    this.computeCoreHamiltonianMatrix();

    callbacks?.onProgress?.('Computing two-electron integrals...');
    await this.precomputeERI((p, backendInfo) => {
      if (backendInfo) {
        callbacks?.onProgress?.(`Computing ERIs... ${p.toFixed(0)}% [${backendInfo}]`);
      } else {
        callbacks?.onProgress?.(`Computing ERIs... ${p.toFixed(0)}%`);
      }
    }, callbacks?.eriBackend);

    callbacks?.onProgress?.('Computing transformation matrix...');
    this.computeTransformMatrix();

    if (this.initialDensityGuess) {
      callbacks?.onProgress?.('Setting SAD initial density...');
      this.setInitialDensity(this.initialDensityGuess);
      await this.computeFockMatrix();
    } else if (this.initialGuessType === 'gwh') {
      callbacks?.onProgress?.('Computing GWH initial Fock matrix...');
      this.guessInitialFockMatrixGWH();
    } else {
      callbacks?.onProgress?.('Guessing initial Fock matrix...');
      this.guessInitialFockMatrix();
    }

    callbacks?.onPhase?.('integrals', 'done');
    callbacks?.onPhase?.('scf', 'start');

    let prevEnergy = 0;
    let prevDensities: Matrix[] | null = null;
    let quietIters = 0; // consecutive iterations with a stationary energy
    let iterLimit = this.maxIter;
    if (this.spinDensities()) this.scfAccelerator.reset(true);

    for (let iter = 0; iter < iterLimit; iter++) {
      this.computeCoefficientMatrix();
      this.computeDensityMatrix();
      await this.computeFockMatrix();
      let energy = this.computeEnergy();

      const deltaE = energy - prevEnergy;
      const totalEnergy = energy + this.nuclearRepulsionEnergy;

      callbacks?.onIteration?.(iter, totalEnergy, deltaE);

      // A stationary energy alone is not enough: its error is quadratic in that of the
      // density, and orbital energies and forces follow the density. Where the density can
      // move at constant energy (partly filled degenerate orbitals), give up waiting for it.
      const densities = this.allDensities();
      const densityTol = callbacks?.tightConvergence ? 1e-7 : this.densityThreshold;
      quietIters = Math.abs(deltaE) < this.convergenceThreshold ? quietIters + 1 : 0;
      const densityConverged = quietIters > 20 ||
        (prevDensities !== null && rmsChange(densities, prevDensities) < densityTol);
      prevDensities = densities;

      // Switch to target grid when close to convergence (DFT only)
      const switchedThisIter = !!this._xcFunctional && !this._gridSwitched && iter > 0 && Math.abs(deltaE) < 1e-4;

      // The energy of the switching iteration was evaluated on the coarse grid, so it
      // must never satisfy the convergence test: small systems (e.g. H2/STO-3G) converge
      // on the coarse grid within the same iteration and would otherwise return without
      // a single target-grid evaluation (1e-4 Eh error, ∫ρ off by 2e-4).
      const stationary = !switchedThisIter && iter > 0 &&
        Math.abs(deltaE) < this.convergenceThreshold && densityConverged;
      // Nothing moves, but this is not a solution: the accelerator is stuck. EDIIS does so with
      // a functional, whose energy is not the quadratic form it interpolates (H2O/PBE: -72 Eh).
      const stuck = stationary &&
        this.commutatorErrors().some(e => e.data.some(v => Math.abs(v) > this.commutatorThreshold));
      if (stuck) {
        callbacks?.onProgress?.('SCF is stuck short of self-consistency: continuing with DIIS');
        this.scfAccelerator = createAccelerator('diis');
        this.scfAccelerator.reset(this.spinDensities() !== null);
        quietIters = 0;
      } else if (stationary) {
        const next = await this.afterConvergence(callbacks);
        if (!next) {
          callbacks?.onProgress?.(`Converged after ${iter + 1} iterations`);
          callbacks?.onPhase?.('scf', 'done');
          return totalEnergy;
        }
        // The accelerator's history leads back to the point just left
        this.scfAccelerator.reset(true);
        prevDensities = null;
        quietIters = 0;
        iterLimit = iter + 1 + this.maxIter;
        if (next === 'restart') {
          prevEnergy = 0;
          continue;
        }
        energy = this.getTotalEnergy() - this.nuclearRepulsionEnergy;
      }

      if (switchedThisIter) {
        this.switchToTargetGrid();
        quietIters = 0;
        callbacks?.onProgress?.(`Switching to target grid (${this._grid!.length} points)`);
        // Rebuild for the same density: a coarse-grid Fock matrix must not enter the
        // accelerator's fresh history, where it makes the next steps stall
        await this.computeFockMatrix();
        this.computeEnergy();
      }
      this.updateFockMatrix();
      prevEnergy = energy;

      // Yield to browser event loop
      await new Promise<void>(r => setTimeout(r, 0));
    }

    callbacks?.onProgress?.(`Warning: SCF did not converge in ${iterLimit} iterations`);
    callbacks?.onPhase?.('scf', 'done');
    return this.getTotalEnergy();
  }
}

/** RMS difference between two sets of matrices */
function rmsChange(a: Matrix[], b: Matrix[]): number {
  let sum = 0, count = 0;
  a.forEach((m, s) => {
    for (let k = 0; k < m.data.length; k++) sum += (m.data[k] - b[s].data[k]) ** 2;
    count += m.data.length;
  });
  return Math.sqrt(sum / count);
}
