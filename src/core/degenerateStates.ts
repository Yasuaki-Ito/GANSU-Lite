/** Degenerate sets of excited states — port of GANSU2's handling of ties. */

import type { CISExcitedState } from './cis';

/** States closer than this (Eh) count as one level: the SCF fixes orbital energies to ~1e-6 */
const SAME_ENERGY = 1e-5;
/** With an integration grid the partners of a set differ by up to a few 1e-4 Eh */
export const SAME_ENERGY_GRID = 5e-4;

/**
 * Within a degenerate set only the sum of the oscillator strengths is defined; the single
 * values depend on how the eigensolver happened to rotate the set. Give each the average.
 */
export function averageDegenerateStrengths(states: CISExcitedState[]): void {
  for (let first = 0; first < states.length;) {
    let end = first + 1;
    while (end < states.length && states[end].energy - states[first].energy <= SAME_ENERGY) end++;
    const set = states.slice(first, end);
    const mean = set.reduce((s, x) => s + x.oscillatorStrength, 0) / set.length;
    if (set.length > 1) for (const s of set) s.oscillatorStrength = mean;
    first = end;
  }
}

/**
 * Whether the number of states ends inside a degenerate set: which of its members are
 * listed is then arbitrary, and their partners are missing from the spectrum.
 */
export function cutsDegenerateSet(
  states: CISExcitedState[], nextEnergy: number | undefined, tolerance = SAME_ENERGY,
): boolean {
  return states.length > 0 && nextEnergy !== undefined &&
    Math.abs(nextEnergy - states[states.length - 1].energy) <= tolerance;
}
