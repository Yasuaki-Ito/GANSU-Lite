/**
 * Reusable theory selector for demo pages (Walsh, PES Scan, Charges, Basis Set):
 * a compact `<select>` from theorySelectHTML, connected by wireTheorySelect after each render.
 * The calculations themselves run through pageCalculator.ts.
 */

import type { Theory } from '../core/pageJob';
import { t } from './i18n';

export type TheoryChoice = Theory;

/** Functionals to expose in the dropdown. SVWN/BLYP/PBE = pure DFT;
 *  B3LYP/PBE0/TPSS = hybrid; CAM-B3LYP/ωB97X-D omitted (they need a second set of
 *  4-center integrals, too slow for the demo pages). */
const THEORY_OPTIONS: TheoryChoice[] = ['HF', 'SVWN', 'BLYP', 'PBE', 'PBE0', 'B3LYP', 'TPSS'];

/** Display label for a theory choice. HF → "HF"; functional → "DFT/<name>". */
export function theoryDisplayLabel(choice: TheoryChoice): string {
  return choice === 'HF' ? 'HF' : `DFT/${choice}`;
}

/** Restricted/unrestricted variant prefix combined with theory.
 *  e.g. "RHF" / "UHF" for HF, "RKS/B3LYP" / "UKS/B3LYP" for DFT. */
export function theoryMethodLabel(choice: TheoryChoice, restricted: boolean): string {
  if (choice === 'HF') return restricted ? 'RHF' : 'UHF';
  return restricted ? `RKS/${choice}` : `UKS/${choice}`;
}

/** Render a `<select>` element for choosing HF or a DFT functional.
 *
 *  Optional `exclude` list lets pages skip slow functionals. TPSS uses
 *  numerical FD for V_xc (~5-10× slower than pure DFT or standard hybrids),
 *  so iterative pages (Geom Opt, Freq Analysis, PES Scan) can omit it. */
export function theorySelectHTML(
  idAttr: string,
  current: TheoryChoice = 'HF',
  extraStyle: string = '',
  exclude: TheoryChoice[] = [],
): string {
  const opts = THEORY_OPTIONS
    .filter(o => !exclude.includes(o))
    .map(o => `<option value="${o}" title="${t(`theory.${o}`)}"${o === current ? ' selected' : ''}>${theoryDisplayLabel(o)}</option>`)
    .join('');
  return `<select id="${idAttr}" class="theory-select" style="${extraStyle}">${opts}</select>`;
}

/** Connect the `<select>` after each render. `onChange` stores the choice, drops the results of
 *  the old one and renders again. Locked during a run, which reads the choice at every step. */
export function wireTheorySelect(
  root: HTMLElement, idAttr: string, running: boolean, onChange: (choice: TheoryChoice) => void,
): void {
  const find = () => root.querySelector<HTMLSelectElement>(`#${idAttr}`);
  const select = find();
  if (!select) return;
  select.disabled = running;
  select.addEventListener('change', () => {
    onChange(select.value as TheoryChoice);
    find()?.focus(); // rendering replaced the element
  });
}

/** Iterative pages exclude TPSS — its FD-based V_xc is too slow for many SCF runs. */
export const HEAVY_ITERATIVE_EXCLUDE: TheoryChoice[] = ['TPSS'];
