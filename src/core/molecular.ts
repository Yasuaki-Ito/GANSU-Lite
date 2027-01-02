/** Molecular class — port of GANSU molecular.hpp */

import type { Atom, PrimitiveShell, ShellTypeInfo, BasisRange } from './types';
import { atomicNumberToElementName, shellNameToType, shellTypeToNumBasis } from './constants';
import { BasisSet } from './basisSet';
import { Matrix } from '../linalg/matrix';
import { buildCartesianToSpherical, type ContractedShellLayout } from './sphericalBasis';

const SPIN_NAMES = ['', 'singlet', 'doublet', 'triplet', 'quartet', 'quintet'];

export function countElectrons(atoms: Atom[], charge: number): number {
  return atoms.reduce((z, a) => z + a.atomicNumber, 0) - charge;
}

/** M − 1 unpaired electrons: the rest must pair up */
export function isMultiplicityPossible(numElectrons: number, multiplicity: number): boolean {
  const unpaired = multiplicity - 1;
  return numElectrons >= 1 && Number.isInteger(unpaired) && unpaired >= 0 &&
    unpaired <= numElectrons && (numElectrons - unpaired) % 2 === 0;
}

/**
 * Electrons to move from beta to alpha for a multiplicity, counted from the lowest one the
 * number of electrons allows. Throws if they cannot have that multiplicity: rounding would
 * silently compute another state (H2O as a "doublet" gave the singlet).
 */
export function betaToAlphaFor(atoms: Atom[], charge: number, multiplicity: number): number {
  const n = countElectrons(atoms, charge);
  if (!isMultiplicityPossible(n, multiplicity)) {
    const state = SPIN_NAMES[multiplicity];
    throw new Error(`${n} electrons cannot have multiplicity ${multiplicity}${state ? ` (${state})` : ''}. ` +
      'An even number of electrons needs an odd multiplicity, an odd number an even one.');
  }
  return Math.floor((multiplicity - 1) / 2);
}

export class Molecular {
  readonly atoms: Atom[];
  readonly primitiveShells: PrimitiveShell[];
  readonly shellTypeInfos: ShellTypeInfo[];
  readonly atomToBasisRange: BasisRange[];
  readonly numBasis: number;
  readonly cgtoNormalizationFactors: number[];
  readonly numElectrons: number;
  readonly numAlphaSpins: number;
  readonly numBetaSpins: number;
  /** Contracted shells in basis order — what a Cartesian→spherical map is built from. */
  readonly contractedShells: ContractedShellLayout[];
  /**
   * Cartesian → spherical map T (numBasis × numSpherical) when the basis set is
   * used with pure d/f functions; null for a Cartesian basis or one without d/f.
   * numBasis always counts Cartesian functions, because every integral is
   * computed over them; the spherical restriction is applied in the SCF.
   */
  readonly sphericalTransform: Matrix | null;
  /** Functions in the variational basis: the spherical count if pure, else numBasis. */
  readonly numSpherical: number;

  constructor(atoms: Atom[], readonly basisSet: BasisSet, charge = 0, betaToAlpha = 0) {
    this.atoms = atoms;
    if (atoms.length === 0) throw new Error('No atoms given');

    // Build primitive shells and normalization factors
    const primitiveShells: PrimitiveShell[] = [];
    const normFactors: number[] = [];
    const basisRanges: BasisRange[] = [];
    const contracted: ContractedShellLayout[] = [];
    let basisIndex = 0;

    for (let ai = 0; ai < atoms.length; ai++) {
      const atom = atoms[ai];
      const startIndex = basisIndex;
      const elementName = atomicNumberToElementName(atom.atomicNumber);
      const ebs = basisSet.get(elementName);

      for (const cg of ebs.contractedGausses) {
        const shellType = shellNameToType(cg.type);
        contracted.push({ basisIndex, shellType });

        for (const prim of cg.primitives) {
          primitiveShells.push({
            exponent: prim.exponent,
            coefficient: prim.coefficient,
            coordinate: { ...atom.coordinate },
            shellType,
            basisIndex,
            atomIndex: ai,
          });
        }

        basisIndex += shellTypeToNumBasis(shellType);
        normFactors.push(...cg.getNormalizationFactors());
      }

      basisRanges.push({ startIndex, endIndex: basisIndex });
    }

    this.numBasis = basisIndex;
    this.cgtoNormalizationFactors = normFactors;
    this.atomToBasisRange = basisRanges;
    this.contractedShells = contracted;

    const sph = basisSet.pure ? buildCartesianToSpherical(contracted, basisIndex) : null;
    this.sphericalTransform = sph?.T ?? null;
    this.numSpherical = sph?.numSpherical ?? basisIndex;

    if (this.numBasis !== normFactors.length) {
      throw new Error(`Basis count mismatch: numBasis=${this.numBasis}, normFactors=${normFactors.length}`);
    }

    // Sort primitive shells by shell type, then by basis index
    primitiveShells.sort((a, b) =>
      a.shellType !== b.shellType ? a.shellType - b.shellType : a.basisIndex - b.basisIndex
    );

    // Compute shell type infos
    const maxShellType = primitiveShells[primitiveShells.length - 1].shellType;
    const infos: ShellTypeInfo[] = [];
    for (let t = 0; t <= maxShellType; t++) {
      infos.push({ count: 0, startIndex: 0 });
    }
    for (const ps of primitiveShells) {
      infos[ps.shellType].count++;
    }
    infos[0].startIndex = 0;
    for (let t = 1; t < infos.length; t++) {
      infos[t].startIndex = infos[t - 1].startIndex + infos[t - 1].count;
    }

    this.primitiveShells = primitiveShells;
    this.shellTypeInfos = infos;

    // Electron count
    let totalZ = 0;
    for (const atom of atoms) totalZ += atom.atomicNumber;
    if (!Number.isInteger(charge)) throw new Error(`The charge must be an integer, not ${charge}`);
    this.numElectrons = totalZ - charge;
    if (this.numElectrons < 1) throw new Error('Number of electrons is less than 1');

    if (!Number.isInteger(betaToAlpha) || betaToAlpha < 0) {
      throw new Error(`The number of electrons moved from beta to alpha must be 0 or a positive integer, not ${betaToAlpha}`);
    }
    this.numAlphaSpins = Math.ceil(this.numElectrons / 2) + betaToAlpha;
    this.numBetaSpins = Math.floor(this.numElectrons / 2) - betaToAlpha;
    if (this.numBetaSpins < 0) throw new Error('Number of beta-spin electrons is negative');
    if (this.numAlphaSpins > this.numSpherical) {
      throw new Error(`The basis set has ${this.numSpherical} functions, too few for ${this.numAlphaSpins} electrons of one spin`);
    }
  }
}
