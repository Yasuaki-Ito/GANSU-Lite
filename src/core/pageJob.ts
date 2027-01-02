/** The calculations of the demo pages, run by pageWorker.ts (or on the main thread without Workers) */

import type { Atom } from './types';
import { BasisSet } from './basisSet';
import { Molecular, betaToAlphaFor } from './molecular';
import { buildHF, type DFTConfig, type HFMethod } from './builder';
import type { FunctionalName } from './xcFunctional';
import type { RHF } from './rhf';
import type { UHF } from './uhf';
import { RIData, defaultAuxBasis } from './ri';
import { atomicNumberToElementName } from './constants';
import { Matrix } from '../linalg/matrix';
import { computeMullikenCharges, computeDipoleMoment, type DipoleMoment } from './properties';
import { computeRHFGradient } from './gradient';
import { computeHessianAuto, type HessianResult } from './hessian';
import { initWasm, getActiveBackend } from './eriWasm';

/** Hartree-Fock or the name of a functional */
export type Theory = 'HF' | FunctionalName;

interface JobBase {
  basisGBS: string;
  atoms: Atom[];
  charge: number;
  theory: Theory;
  baseUrl: string;
}

export interface SCFPageJob extends JobBase {
  kind: 'scf';
  multiplicity: number;
  method?: HFMethod; // RHF if left out
  /** Density matrices to start from: total for RHF, alpha and beta for UHF */
  initialDensity?: Float64Array[];
  gradient?: boolean; // RHF only
}

export interface HessianPageJob extends JobBase {
  kind: 'hessian';
}

export type PageJob = SCFPageJob | HessianPageJob;

export interface SCFPageResult {
  energy: number;
  /** Last change of the energy: large if the SCF gave up */
  lastDeltaE: number;
  /** Cartesian functions, and those of the variational basis (fewer with pure d/f) */
  numBasis: number;
  numSpherical: number;
  numAlpha: number;
  orbitalEnergies: number[]; // RHF only
  density: Float64Array[]; // as initialDensity takes it
  charges: number[];
  dipole: DipoleMoment;
  gradient?: Float64Array;
  timeMs: number; // without the loading of WASM
}

export type PageResult<J extends PageJob> = J extends SCFPageJob ? SCFPageResult : HessianResult;

export type PageEvent =
  | { type: 'backend'; backend: ReturnType<typeof getActiveBackend> }
  | { type: 'progress'; message: string }
  | { type: 'iteration'; iter: number; deltaE: number };

const basisSets = new Map<string, BasisSet>();
function parseBasis(gbs: string): BasisSet {
  let basis = basisSets.get(gbs);
  if (!basis) basisSets.set(gbs, basis = BasisSet.fromGBS(gbs));
  return basis;
}

/** Run a job. `emit` may throw, to leave a job that runs on the main thread. */
export async function runPageJob<J extends PageJob>(job: J, emit: (e: PageEvent) => void): Promise<PageResult<J>> {
  await initWasm(job.baseUrl);
  emit({ type: 'backend', backend: getActiveBackend() });
  return (job.kind === 'scf' ? runSCF(job, emit) : runHessian(job, emit)) as Promise<PageResult<J>>;
}

const dftConfigOf = (theory: Theory): DFTConfig | undefined =>
  theory === 'HF' ? undefined : { functional: theory, gridLevel: 'medium' };

async function runHessian(job: HessianPageJob, emit: (e: PageEvent) => void): Promise<HessianResult> {
  return computeHessianAuto(
    job.atoms.map(a => a.atomicNumber),
    Float64Array.from(job.atoms.flatMap(({ coordinate: c }) => [c.x, c.y, c.z])),
    parseBasis(job.basisGBS), job.charge, 5e-4,
    message => emit({ type: 'progress', message }), dftConfigOf(job.theory),
  );
}

async function runSCF(job: SCFPageJob, emit: (e: PageEvent) => void): Promise<SCFPageResult> {
  const basis = parseBasis(job.basisGBS);
  const mol = new Molecular(job.atoms, basis, job.charge, betaToAlphaFor(job.atoms, job.charge, job.multiplicity));
  const method = job.method ?? 'RHF';
  const n = mol.numBasis;

  const t0 = performance.now();
  const hf = buildHF(mol, method, dftConfigOf(job.theory)) as RHF | UHF;
  // Functionals without exact exchange take RI-J, as in the calculator
  if (hf.xcFunctional?.exactExchangeFraction === 0) {
    const elements = [...new Set(mol.atoms.map(a => atomicNumberToElementName(a.atomicNumber)))];
    hf.setRIData(await RIData.build(
      mol.primitiveShells, mol.cgtoNormalizationFactors, n, mol.atoms, defaultAuxBasis(basis, elements),
    ));
  }
  const start = job.initialDensity?.map(P => new Matrix(n, n, P));
  if (start && method === 'UHF') (hf as UHF).setInitialDensityGuessAlphaBeta(start[0], start[1]);
  else if (start) hf.setInitialDensityGuess(start[0]);

  let lastDeltaE = Infinity;
  const energy = await hf.solve({
    eriBackend: 'auto',
    onIteration: (iter, _energy, deltaE) => {
      lastDeltaE = Math.abs(deltaE);
      emit({ type: 'iteration', iter, deltaE });
    },
    onProgress: message => emit({ type: 'progress', message }),
  });
  const timeMs = performance.now() - t0;

  return {
    energy, lastDeltaE,
    numBasis: n, numSpherical: mol.numSpherical, numAlpha: mol.numAlphaSpins,
    orbitalEnergies: method === 'RHF' ? Array.from((hf as RHF).orbitalEnergies) : [],
    density: (method === 'UHF' ? [(hf as UHF).densityAlphaMatrix, (hf as UHF).densityBetaMatrix] : [hf.density])
      .map(P => Float64Array.from(P.data)),
    charges: Array.from(computeMullikenCharges(hf.density, hf.overlap, mol.atoms, mol.atomToBasisRange)),
    dipole: computeDipoleMoment(hf.density, mol.atoms, mol.primitiveShells, mol.cgtoNormalizationFactors, n),
    gradient: job.gradient ? computeRHFGradient(
      mol.primitiveShells, mol.atoms, mol.cgtoNormalizationFactors, n, mol.numAlphaSpins,
      hf.density, (hf as RHF).coefficients, (hf as RHF).orbitalEnergies, undefined,
      hf.xcFunctional && hf.grid ? { functional: hf.xcFunctional, grid: hf.grid } : undefined,
    ).total : undefined,
    timeMs,
  };
}
