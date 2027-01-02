/** Main UI controller */

import { parseXYZ, parseCoordinate } from '../core/parseXYZ';
import { BasisSet } from '../core/basisSet';
import { Molecular, betaToAlphaFor, countElectrons, isMultiplicityPossible } from '../core/molecular';
import type { HFMethod } from '../core/builder';
import { RHF } from '../core/rhf';
import { UHF } from '../core/uhf';
import { ROHF } from '../core/rohf';
import { ELEMENT_NAME_TO_ATOMIC_NUMBER, ATOMIC_GROUND_MULT } from '../core/constants';
import { runSCFJob, type WorkerRequest, type WorkerResponse, type WorkerResult, type EriBackend, type SCFAccelMethod, type SCFAccelParams } from '../core/scfJob';
import { loadBasisGBS } from './basisLoader';
import { SAMPLE_MOLECULES } from './sampleMolecules';
import { showResults, type LastResult } from './results';
import { toggleTheme } from './theme';
import { renderMoleculePreview } from './moleculeViewer3D';
import { ProgressTracker, type StepDef } from './progressTracker';
import { t, tf, toggleLang, initLang } from './i18n';
import { enhanceToggleGroup } from './radioGroup';
import { renderHeader } from './nav';
import type { DFTConfig } from '../core/builder';
import type { FunctionalName } from '../core/xcFunctional';
import type { GridLevel } from '../core/grid';
import { escapeHtml } from './escapeHtml';

/** The Worker did not load or crashed; runHere does the same job on the main thread. */
class WorkerUnavailableError extends Error {
  constructor(readonly runHere: () => Promise<WorkerResult>) { super('Worker failed'); }
}

/** What survives rebuilding the page in the other language */
interface PageState {
  xyz: string;
  toggles: Record<string, string>; // selected button of each group, by the id of the group
  fields: Record<string, string | boolean>; // values of the inputs and selects, by id
  autoUHF: boolean;
  autoD2: boolean;
  log: string;
  lastResult: LastResult | null;
  scrollY: number;
}

export function initApp(root: HTMLElement, restored?: PageState) {
  initLang();
  root.innerHTML = `
    ${renderHeader('calc')}
    <div class="controls">
      <div class="panel">
        <h2>${t('panel.molecule')}</h2>
        <label for="sample-select">${t('mol.sample')}</label>
        <select id="sample-select" title="${t('mol.sampleTip')}">
          <option value="">${t('mol.selectDefault')}</option>
        </select>
        <label for="xyz-input">${t('mol.xyzLabel')}</label>
        <textarea id="xyz-input" placeholder="${t('mol.xyzPlaceholder')}" title="${t('mol.xyzTip')}"></textarea>
        <div id="xyz-error" class="xyz-error"></div>
        <div id="mol-preview"></div>
        <div id="mol-info" class="mol-info"></div>
      </div>
      <div class="panel">
        <h2>${t('panel.settings')}</h2>
        <label>${t('common.theory')}</label>
        <div class="backend-toggles" id="theory-toggles">
          <button type="button" class="backend-btn active" data-theory="hf">HF</button>
          <button type="button" class="backend-btn" data-theory="dft">DFT</button>
        </div>
        <label>${t('set.basisSet')}</label>
        <div class="backend-toggles" id="basis-toggles">
          <button type="button" class="backend-btn active" data-basis="sto-3g" title="${t('tip.sto3g')}">STO-3G</button>
          <button type="button" class="backend-btn" data-basis="3-21g" title="${t('tip.321g')}">3-21G</button>
          <button type="button" class="backend-btn" data-basis="6-31g" title="${t('tip.631g')}">6-31G</button>
          <button type="button" class="backend-btn" data-basis="cc-pvdz" title="${t('tip.ccpvdz')}">cc-pVDZ</button>
          <button type="button" class="backend-btn" data-basis="aug-cc-pvdz" title="${t('tip.augccpvdz')}">aug-cc-pVDZ</button>
          <button type="button" class="backend-btn" data-basis="def2-svp" title="${t('tip.def2svp')}">def2-SVP</button>
          <button type="button" class="backend-btn" data-basis="def2-tzvp" title="${t('tip.def2tzvp')}">def2-TZVP</button>
        </div>
        <label title="${t('tip.purity')}">${t('set.basisPurity')}</label>
        <div class="backend-toggles" id="purity-toggles">
          <button type="button" class="backend-btn active" data-purity="auto" title="${t('tip.purityAuto')}">${t('purity.auto')}</button>
          <button type="button" class="backend-btn" data-purity="spherical" title="${t('tip.puritySph')}">${t('purity.sph')}</button>
          <button type="button" class="backend-btn" data-purity="cartesian" title="${t('tip.purityCart')}">${t('purity.cart')}</button>
        </div>
        <label>${t('set.method')}</label>
        <div class="backend-toggles" id="method-toggles">
          <button type="button" class="backend-btn active" data-method="RHF" title="${t('tip.rhf')}">RHF</button>
          <button type="button" class="backend-btn" data-method="UHF" title="${t('tip.uhf')}">UHF</button>
          <button type="button" class="backend-btn" data-method="ROHF" title="${t('tip.rohf')}">ROHF</button>
        </div>
        <div id="functional-row" style="display:none;">
          <label>${t('set.functional')}</label>
          <div class="backend-toggles" id="functional-toggles">
            <button type="button" class="backend-btn active" data-functional="SVWN">SVWN</button>
            <button type="button" class="backend-btn" data-functional="BLYP">BLYP</button>
            <button type="button" class="backend-btn" data-functional="PBE">PBE</button>
            <button type="button" class="backend-btn" data-functional="PBE0">PBE0</button>
            <button type="button" class="backend-btn" data-functional="TPSS" title="${t('tip.tpss')}">TPSS</button>
            <button type="button" class="backend-btn" data-functional="B3LYP">B3LYP</button>
            <button type="button" class="backend-btn" data-functional="CAM-B3LYP" title="${t('tip.camb3lyp')}">CAM-B3LYP</button>
            <button type="button" class="backend-btn" data-functional="ωB97X-D" title="${t('tip.wb97xd')}">ωB97X-D</button>
          </div>
          <label>${t('set.grid')}</label>
          <div class="backend-toggles" id="grid-toggles">
            <button type="button" class="backend-btn" data-grid="coarse">${t('grid.coarse')}</button>
            <button type="button" class="backend-btn active" data-grid="medium">${t('grid.medium')}</button>
            <button type="button" class="backend-btn" data-grid="fine">${t('grid.fine')}</button>
          </div>
        </div>
        <label>${t('set.charge')}</label>
        <div class="backend-toggles" id="charge-toggles">
          <button type="button" class="backend-btn" data-charge="-2" title="${t('tip.charge.-2')}">-2</button>
          <button type="button" class="backend-btn" data-charge="-1" title="${t('tip.charge.-1')}">-1</button>
          <button type="button" class="backend-btn active" data-charge="0" title="${t('tip.charge.0')}">0</button>
          <button type="button" class="backend-btn" data-charge="1" title="${t('tip.charge.1')}">+1</button>
          <button type="button" class="backend-btn" data-charge="2" title="${t('tip.charge.2')}">+2</button>
        </div>
        <label>${t('set.multiplicity')}</label>
        <div class="backend-toggles" id="mult-toggles">
          <button type="button" class="backend-btn active" data-mult="1" title="${t('tip.singlet')}">${t('mult.1')}</button>
          <button type="button" class="backend-btn" data-mult="2" title="${t('tip.doublet')}">${t('mult.2')}</button>
          <button type="button" class="backend-btn" data-mult="3" title="${t('tip.triplet')}">${t('mult.3')}</button>
          <button type="button" class="backend-btn" data-mult="4" title="${t('tip.quartet')}">${t('mult.4')}</button>
        </div>
        <div id="mult-preview" class="mult-preview"></div>
        <label>${t('set.eriMethod')}</label>
        <div class="backend-toggles" id="eri-method-toggles">
          <button type="button" class="backend-btn active" data-erimethod="auto" title="${t('tip.eriAuto')}">${t('common.auto')}</button>
          <button type="button" class="backend-btn" data-erimethod="stored" title="${t('tip.eriStored')}">Stored</button>
          <button type="button" class="backend-btn" data-erimethod="ri" title="${t('tip.eriRI')}">RI</button>
        </div>
        <div id="aux-basis-row" style="display:none;">
          <label>${t('set.auxBasis')}</label>
          <div class="backend-toggles" id="aux-basis-toggles">
          </div>
        </div>
        <label>${t('set.eriBackend')}</label>
        <div class="backend-toggles" id="backend-toggles">
          <button type="button" class="backend-btn active" data-backend="auto" title="${t('tip.backendAuto')}">${t('common.auto')}</button>
          <button type="button" class="backend-btn" data-backend="wasm" title="${t('tip.wasm')}">WASM</button>
          <button type="button" class="backend-btn" data-backend="js" title="${t('tip.js')}">JS</button>
        </div>
        <label>${t('set.initialGuess')}</label>
        <div class="backend-toggles" id="guess-toggles">
          <button type="button" class="backend-btn active" data-guess="sad" title="${t('tip.sad')}">SAD</button>
          <button type="button" class="backend-btn" data-guess="gwh" title="${t('tip.gwh')}">GWH</button>
          <button type="button" class="backend-btn" data-guess="core" title="${t('tip.coreH')}">Core H</button>
        </div>
        <label>${t('set.scfConvergence')}</label>
        <div class="backend-toggles" id="scf-accel-toggles">
          <button type="button" class="backend-btn active" data-accel="diis" title="${t('tip.diis')}">DIIS</button>
          <button type="button" class="backend-btn" data-accel="damping" title="${t('tip.damp')}">Damp</button>
          <button type="button" class="backend-btn" data-accel="level-shift" title="${t('tip.lshift')}">L-Shift</button>
          <button type="button" class="backend-btn" data-accel="ediis" title="${t('tip.ediis')}">EDIIS</button>
          <button type="button" class="backend-btn" data-accel="adiis-diis" title="${t('tip.adiis')}">ADIIS</button>
        </div>
        <div id="scf-params" class="scf-params">
          <div id="param-diis" class="param-row">
            <label>${t('param.histSize')} <input type="number" id="p-diis-hist" min="2" max="20" value="8" step="1"></label>
            <span class="param-hint">${t('param.diisHint')}</span>
          </div>
          <div id="param-damping" class="param-row" style="display:none">
            <label>${t('param.newRatio')} <input type="number" id="p-damp-alpha" min="0.05" max="0.95" value="0.50" step="0.05"></label>
            <span class="param-hint">${t('param.dampHint')}</span>
          </div>
          <div id="param-level-shift" class="param-row" style="display:none">
            <label>${t('param.shift')} <input type="number" id="p-ls-shift" min="0.1" max="5.0" value="0.50" step="0.1"></label>
            <span class="param-hint">${t('param.shiftHint')}</span>
          </div>
          <div id="param-ediis" class="param-row" style="display:none">
            <label>${t('param.histSize')} <input type="number" id="p-ediis-hist" min="2" max="20" value="8" step="1"></label>
            <span class="param-hint">${t('param.ediisHint')}</span>
          </div>
          <div id="param-adiis-diis" class="param-row" style="display:none">
            <label>${t('param.histSize')} <input type="number" id="p-adiis-hist" min="2" max="20" value="8" step="1"></label>
            <label>${t('param.diisSwitch')} <input type="number" id="p-adiis-thresh" min="0.01" max="1.0" value="0.10" step="0.01"></label>
            <span class="param-hint">${t('param.adiisHint')}</span>
          </div>
        </div>
        <label>${t('set.postHF')}</label>
        <div class="backend-toggles" id="posthf-toggles">
          <button type="button" class="backend-btn active" data-posthf="none" title="${t('tip.none')}">${t('posthf.none')}</button>
          <span class="posthf-group-label" data-group="corr">${t('posthf.corr')}</span>
          <button type="button" class="backend-btn" data-posthf="mp2" data-group="corr" title="${t('tip.mp2')}">MP2</button>
          <button type="button" class="backend-btn" data-posthf="mp3" data-group="corr" title="${t('tip.mp3')}">MP3</button>
          <button type="button" class="backend-btn" data-posthf="ccsd" data-group="corr" title="${t('tip.ccsd')}">CCSD</button>
          <span class="posthf-group-label" data-group="excited">${t('posthf.excited')}</span>
          <button type="button" class="backend-btn" data-posthf="cis" data-group="excited" title="${t('tip.cis')}">CIS</button>
          <button type="button" class="backend-btn" data-posthf="adc2" data-group="excited" title="${t('tip.adc2')}">ADC(2)</button>
        </div>
        <div id="cis-options" style="display:none;margin-top:4px;">
          <label>${t('set.spinType')}
            <select id="cis-spin-type">
              <option value="singlet">${t('set.cisSinglet')}</option>
              <option value="triplet">${t('set.excitedTriplet')}</option>
            </select>
          </label>
          <label>${t('set.nStates')} <input type="number" id="cis-nstates" min="1" max="20" value="5" step="1" style="width:48px"></label>
          <label id="full-casida-row" title="${t('set.fullCasidaTip')}">
            <input type="checkbox" id="full-casida-check"> ${t('set.fullCasida')}
          </label>
        </div>
        <div style="margin-top:6px;">
          <label title="${t('set.gradientTip')}"><input type="checkbox" id="gradient-check"> ${t('set.gradient')}</label>
        </div>
        <div style="margin-top:4px;">
          <label title="${t('set.hessianTip')}"><input type="checkbox" id="hessian-check"> ${t('set.hessian')}</label>
        </div>
        <div style="margin-top:4px;">
          <span class="opt-sublabel">${t('set.dispersion')}:</span>
          <div class="backend-toggles" id="dispersion-toggles" style="display:inline-flex;vertical-align:middle;margin-bottom:0;">
            <button type="button" class="backend-btn active" data-disp="none" title="${t('set.dispersionNone')}" style="flex:0 0 auto;white-space:nowrap;">${t('set.dispersionNone')}</button>
            <button type="button" class="backend-btn" data-disp="d2" title="${t('set.dispersionD2Tip')}" style="flex:0 0 auto;white-space:nowrap;">D2</button>
            <button type="button" class="backend-btn" data-disp="d3bj" title="${t('set.dispersionD3BJTip')}" style="flex:0 0 auto;white-space:nowrap;">D3(BJ)</button>
          </div>
        </div>
      </div>
    </div>
    <button id="run-btn" title="${t('btn.runTip')}">${t('btn.run')}</button>
    <progress id="eri-progress" max="100" value="0" style="display:none;"></progress>
    <div class="output-panel" id="output"></div>
    <div id="results-panel" class="results-panel" style="display:none;">
      <h2>${t('panel.results')} <span id="results-conditions" class="results-conditions"></span></h2>
      <div class="results-grid">
        <div class="panel" id="energy-summary"></div>
        <div class="panel" id="orbital-diagram"></div>
        <div class="panel" id="convergence-graph"></div>
        <div class="panel" id="density-panel"></div>
        <div class="panel" id="mulliken-panel"></div>
        <div class="panel" id="bondorder-panel"></div>
        <div class="panel" id="dipole-panel"></div>
        <div class="panel" id="gradient-panel"></div>
        <div class="panel" id="frequency-panel"></div>
        <div class="panel" id="spectrum-panel"></div>
        <div class="panel" id="molden-panel"></div>
      </div>
    </div>
  `;

  const sampleSelect = root.querySelector<HTMLSelectElement>('#sample-select')!;
  // Populate sample dropdown — molecules first, single atoms grouped in an <optgroup>
  const molGroup = document.createElement('optgroup');
  molGroup.label = t('mol.groupMolecules');
  const atomGroup = document.createElement('optgroup');
  atomGroup.label = t('mol.groupAtoms');
  SAMPLE_MOLECULES.forEach((mol, i) => {
    const rawName = mol.xyz.split(/\r?\n/)[1]?.trim() || `Sample ${i}`;
    const atomCount = parseInt(mol.xyz.split(/\r?\n/)[0].trim(), 10) || 0;
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = t(`sample.${rawName}`) !== `sample.${rawName}` ? t(`sample.${rawName}`) : rawName;
    (atomCount === 1 ? atomGroup : molGroup).appendChild(opt);
  });
  sampleSelect.appendChild(molGroup);
  sampleSelect.appendChild(atomGroup);
  // Default to Water (index 10)
  sampleSelect.value = '10';
  const xyzInput = root.querySelector<HTMLTextAreaElement>('#xyz-input')!;
  const molInfo = root.querySelector<HTMLDivElement>('#mol-info')!;
  const molPreview = root.querySelector<HTMLDivElement>('#mol-preview')!;
  const xyzError = root.querySelector<HTMLDivElement>('#xyz-error')!;

  function validateXYZ(text: string): string[] {
    const errors: string[] = [];
    const lines = text.split(/\r?\n/);
    if (lines.length < 3) { errors.push(t('xyz.tooShort')); return errors; }
    const count = parseInt(lines[0].trim(), 10);
    if (isNaN(count) || count < 1) { errors.push(t('xyz.badCount')); return errors; }
    if (lines.length - 2 < count) errors.push(tf('xyz.missingAtoms', { n: count, m: lines.length - 2 }));
    const elements = ELEMENT_NAME_TO_ATOMIC_NUMBER;
    for (let i = 2; i < 2 + count && i < lines.length; i++) {
      const line = lines[i];
      if (!line || !line.trim()) { errors.push(tf('xyz.emptyLine', { line: i + 1 })); continue; }
      const parts = line.trim().split(/\s+/);
      if (parts.length < 4) { errors.push(tf('xyz.badLine', { line: i + 1 })); continue; }
      if (!(parts[0] in elements)) errors.push(tf('xyz.unknownElement', { line: i + 1, v: parts[0] }));
      for (let k = 1; k <= 3; k++) {
        if (!Number.isFinite(parseCoordinate(parts[k]))) errors.push(tf('xyz.badCoordinate', { line: i + 1, v: parts[k] }));
      }
    }
    return errors;
  }

  function updateMolPreview() {
    const text = xyzInput.value.trim();
    if (!text) {
      molPreview.innerHTML = '';
      xyzError.textContent = '';
      xyzError.style.display = 'none';
      return;
    }
    const errors = validateXYZ(text);
    if (errors.length > 0) {
      xyzError.innerHTML = errors.slice(0, 5).map(e => `\u26a0 ${escapeHtml(e)}`).join('<br>');
      xyzError.style.display = 'block';
    } else {
      xyzError.textContent = '';
      xyzError.style.display = 'none';
    }
    renderMoleculePreview(molPreview, text);
    syncMult();
    updateMultPreview();
  }

  function selectButton(group: typeof multGroup, attr: string, value: string) {
    for (const b of group.btns) b.classList.toggle('active', b.dataset[attr] === value);
    group.value = value;
  }

  let autoUHF = false; // UHF was switched on by an open shell, not by the user
  /** RHF cannot do open shells: use UHF for those, and go back once the shell is closed */
  function matchMethodToMult() {
    const open = multGroup.value !== '1';
    if (open && methodGroup.value === 'RHF') {
      selectButton(methodGroup, 'method', 'UHF');
      autoUHF = true;
    } else if (!open && autoUHF) {
      if (methodGroup.value === 'UHF') selectButton(methodGroup, 'method', 'RHF');
      autoUHF = false;
    }
  }

  /** Offer only the multiplicities the electrons can have, and leave an impossible one */
  function syncMult() {
    let nElec: number;
    try {
      nElec = countElectrons(parseXYZ(xyzInput.value.trim()), parseInt(chargeGroup.value, 10) || 0);
    } catch {
      return; // being edited
    }
    const possible: string[] = [];
    for (const b of multGroup.btns) {
      const ok = isMultiplicityPossible(nElec, Number(b.dataset.mult));
      b.disabled = !ok;
      b.classList.toggle('unsupported', !ok);
      if (ok) possible.push(b.dataset.mult!);
    }
    if (possible.length > 0 && !possible.includes(multGroup.value)) selectButton(multGroup, 'mult', possible[0]);
    matchMethodToMult();
  }

  /** Update the α/β preview + validate (electrons, mult) consistency. */
  function updateMultPreview() {
    const previewEl = root.querySelector<HTMLDivElement>('#mult-preview');
    if (!previewEl) return;
    const text = xyzInput.value.trim();
    if (!text) { previewEl.textContent = ''; previewEl.className = 'mult-preview'; return; }
    let nElec: number;
    try {
      nElec = countElectrons(parseXYZ(text), parseInt(chargeGroup.value, 10) || 0);
    } catch {
      previewEl.textContent = '';
      previewEl.className = 'mult-preview';
      return;
    }
    if (nElec < 1) {
      previewEl.textContent = `\u26a0 ${tf('mult.chargeTooHigh', { n: nElec })}`;
      previewEl.className = 'mult-preview error';
      return;
    }
    const mult = parseInt(multGroup.value, 10) || 1;
    const nUnpaired = mult - 1;
    if (!isMultiplicityPossible(nElec, mult)) {
      previewEl.textContent = `\u26a0 ${tf('mult.impossible', { n: nElec, name: t(`mult.${mult}`).toLowerCase(), m: mult })}`;
      previewEl.className = 'mult-preview error';
      return;
    }
    const nAlpha = (nElec + nUnpaired) / 2;
    const nBeta = (nElec - nUnpaired) / 2;
    previewEl.textContent = `\u2192 \u03b1${nAlpha} \u03b2${nBeta} (${tf('mult.electrons', { n: nElec })})`;
    previewEl.className = 'mult-preview';
  }

  // ── Generic toggle-group helper ──
  function initToggleGroup(containerId: string, dataAttr: string, initial: string, onChange?: (val: string) => void) {
    const container = root.querySelector<HTMLDivElement>(`#${containerId}`)!;
    const btns = container.querySelectorAll<HTMLButtonElement>('.backend-btn');
    const state = { value: initial };
    for (const btn of btns) {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        for (const b of btns) b.classList.remove('active');
        btn.classList.add('active');
        state.value = btn.dataset[dataAttr] ?? initial;
        if (onChange) onChange(state.value);
      });
    }
    return { get value() { return state.value; }, set value(v: string) { state.value = v; },
             container, btns };
  }

  const basisGroup = initToggleGroup('basis-toggles', 'basis', 'sto-3g', () => { updatePostHFButtons(); updateAuxBasisRow(); });
  const purityGroup = initToggleGroup('purity-toggles', 'purity', 'auto', () => { updatePostHFButtons(); });
  /** Apply the d/f choice; 'auto' keeps the convention read from the basis file. */
  function applyPurity(bs: BasisSet): BasisSet {
    if (purityGroup.value === 'cartesian') bs.pure = false;
    else if (purityGroup.value === 'spherical') bs.pure = true;
    return bs;
  }
  const theoryGroup = initToggleGroup('theory-toggles', 'theory', 'hf', () => { updateTheoryUI(); syncDispersion(); updatePostHFButtons(); updateCasidaVisibility(postHFGroup.value); });
  const methodGroup = initToggleGroup('method-toggles', 'method', 'RHF', () => { autoUHF = false; updatePostHFButtons(); });
  const chargeGroup = initToggleGroup('charge-toggles', 'charge', '0', () => { syncMult(); updatePostHFButtons(); updateMultPreview(); });
  const multGroup = initToggleGroup('mult-toggles', 'mult', '1', () => { matchMethodToMult(); updatePostHFButtons(); updateMultPreview(); });
  let autoD2 = false; // D2 was switched on by choosing ωB97X-D, not by the user
  const dispersionGroup = initToggleGroup('dispersion-toggles', 'disp', 'none', () => { autoD2 = false; });
  /** ωB97X-D is defined with its D2 term: select it with the functional, and undo that afterwards. */
  function syncDispersion() {
    const click = (v: string) => root.querySelector<HTMLButtonElement>(`#dispersion-toggles [data-disp="${v}"]`)!.click();
    const isWB97XD = theoryGroup.value === 'dft' && functionalGroup.value === 'ωB97X-D';
    if (isWB97XD && dispersionGroup.value === 'none') { click('d2'); autoD2 = true; }
    else if (!isWB97XD && autoD2) click('none');
  }
  const auxBasisRow = root.querySelector<HTMLDivElement>('#aux-basis-row')!;
  const auxBasisContainer = root.querySelector<HTMLDivElement>('#aux-basis-toggles')!;
  let auxBasisValue = 'auto';

  function updateAuxBasisRow() {
    const isRI = eriMethodGroup.value === 'ri';
    auxBasisRow.style.display = isRI ? '' : 'none';
    if (!isRI) return;

    const basis = basisGroup.value;
    const hasOptimized = basis in AUX_BASIS_MAP;

    // Rebuild buttons
    auxBasisContainer.innerHTML = '';
    const makeBtn = (value: string, label: string, title: string) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'backend-btn';
      btn.dataset.auxbasis = value;
      btn.title = title;
      btn.textContent = label;
      btn.addEventListener('click', () => {
        for (const b of auxBasisContainer.querySelectorAll<HTMLButtonElement>('.backend-btn')) b.classList.remove('active');
        btn.classList.add('active');
        auxBasisValue = value;
      });
      return btn;
    };

    const autoBtn = makeBtn('auto', 'def2-universal-jkfit', t('tip.auxAuto'));
    auxBasisContainer.appendChild(autoBtn);
    autoBtn.classList.add('active');
    auxBasisValue = 'auto';

    if (hasOptimized) {
      const name = AUX_BASIS_MAP[basis];
      const optBtn = makeBtn('optimized', name, t('tip.auxOptimized'));
      auxBasisContainer.appendChild(optBtn);
    }
  }

  const eriMethodGroup = initToggleGroup('eri-method-toggles', 'erimethod', 'auto', () => { updateAuxBasisRow(); updatePostHFButtons(); });
  const backendGroup = initToggleGroup('backend-toggles', 'backend', 'auto');
  const guessGroup = initToggleGroup('guess-toggles', 'guess', 'sad');
  const accelGroup = initToggleGroup('scf-accel-toggles', 'accel', 'diis', (val) => {
    const paramIds = ['param-diis', 'param-damping', 'param-level-shift', 'param-ediis', 'param-adiis-diis'];
    for (const id of paramIds) {
      const el = root.querySelector<HTMLDivElement>(`#${id}`);
      if (el) el.style.display = id === `param-${val}` ? '' : 'none';
    }
  });
  const cisOptionsDiv = root.querySelector<HTMLDivElement>('#cis-options')!;
  const fullCasidaRow = root.querySelector<HTMLLabelElement>('#full-casida-row')!;
  const fullCasidaCheck = root.querySelector<HTMLInputElement>('#full-casida-check')!;
  function updateCasidaVisibility(val: string) {
    // Full Casida only meaningful for TDDFT (DFT excited states), not CIS or ADC(2)
    const isDFT = theoryGroup.value === 'dft';
    fullCasidaRow.style.display = (val === 'cis' && isDFT) ? '' : 'none';
    if (!(val === 'cis' && isDFT)) fullCasidaCheck.checked = false;
  }
  const postHFGroup = initToggleGroup('posthf-toggles', 'posthf', 'none', (val) => {
    cisOptionsDiv.style.display = (val === 'cis' || val === 'adc2') ? '' : 'none';
    updateCasidaVisibility(val);
  });
  const functionalGroup = initToggleGroup('functional-toggles', 'functional', 'SVWN', syncDispersion);
  const gridGroup = initToggleGroup('grid-toggles', 'grid', 'medium');

  const functionalRow = root.querySelector<HTMLDivElement>('#functional-row')!;
  const postHFLabel = root.querySelector<HTMLDivElement>('#posthf-toggles')?.parentElement;
  // Find Post-HF label
  const postHFToggleContainer = root.querySelector<HTMLDivElement>('#posthf-toggles')!;

  function updateTheoryUI() {
    const isDFT = theoryGroup.value === 'dft';
    functionalRow.style.display = isDFT ? '' : 'none';
    // Dynamic label: Post-HF (HF reference) ↔ Excited states (DFT reference)
    const postHFLabelEl = postHFToggleContainer.previousElementSibling;
    if (postHFLabelEl && postHFLabelEl.tagName === 'LABEL') {
      (postHFLabelEl as HTMLElement).textContent = isDFT ? t('set.excitedStates') : t('set.postHF');
    }
    // For DFT: show only CIS (becomes TDDFT) + None; hide correlation group entirely
    // For HF: show everything
    const postHFBtns = postHFToggleContainer.querySelectorAll<HTMLButtonElement>('.backend-btn');
    for (const b of postHFBtns) {
      const v = b.dataset.posthf;
      const grp = b.dataset.group;
      if (isDFT) {
        // Hide MP2/MP3/CCSD (correlation) and ADC(2) — only TDDFT applies for DFT
        if (grp === 'corr' || v === 'adc2') {
          b.style.display = 'none';
        } else {
          b.style.display = '';
        }
        b.disabled = false;
        b.classList.remove('opt-disabled');
        if (v === 'cis') b.textContent = 'TDDFT';
      } else {
        b.style.display = '';
        b.disabled = false;
        b.classList.remove('opt-disabled');
        if (v === 'cis') b.textContent = 'CIS';
      }
    }
    // Hide both group sub-labels for DFT (section label is already "Excited states")
    const groupLabels = postHFToggleContainer.querySelectorAll<HTMLSpanElement>('.posthf-group-label');
    for (const lbl of groupLabels) {
      lbl.style.display = isDFT ? 'none' : '';
    }
    // Update method labels for DFT
    const methodBtns = root.querySelectorAll<HTMLButtonElement>('#method-toggles .backend-btn');
    for (const btn of methodBtns) {
      const m = btn.dataset.method;
      if (isDFT) {
        if (m === 'RHF') btn.textContent = 'RKS';
        else if (m === 'UHF') btn.textContent = 'UKS';
        else if (m === 'ROHF') { btn.textContent = 'ROKS'; btn.disabled = false; }
      } else {
        if (m === 'RHF') btn.textContent = 'RHF';
        else if (m === 'UHF') btn.textContent = 'UHF';
        else if (m === 'ROHF') { btn.textContent = 'ROHF'; btn.disabled = false; }
      }
    }
  }

  for (const toggles of root.querySelectorAll<HTMLElement>('.backend-toggles')) {
    enhanceToggleGroup(toggles, { labelledBy: toggles.previousElementSibling as HTMLElement }, '.backend-btn');
  }

  // ── Backend support detection ──
  {
    const wasmSupported = typeof WebAssembly !== 'undefined';
    for (const btn of backendGroup.btns) {
      const backend = btn.dataset.backend!;
      const supported = backend === 'auto' || backend === 'js' ||
        (backend === 'wasm' && wasmSupported);
      if (!supported) { btn.disabled = true; btn.classList.add('unsupported'); }
    }
  }

  sampleSelect.addEventListener('change', () => {
    const idx = parseInt(sampleSelect.value, 10);
    const mol = isNaN(idx) ? undefined : SAMPLE_MOLECULES[idx];
    if (mol) {
      xyzInput.value = mol.xyz;
      for (const b of chargeGroup.btns) b.classList.remove('active');
      const chargeBtn = chargeGroup.container.querySelector<HTMLButtonElement>(`[data-charge="${mol.charge}"]`);
      if (chargeBtn) { chargeBtn.classList.add('active'); chargeGroup.value = String(mol.charge); }

      // Multiplicity: explicit > single-atom ground state > lowest possible
      const parsed = parseXYZ(mol.xyz);
      const mult = mol.mult ?? (parsed.length === 1 ? ATOMIC_GROUND_MULT[parsed[0].atomicNumber] : undefined) ?? 1;
      selectButton(multGroup, 'mult', String(mult));
    }
    updateMolPreview();
    updatePostHFButtons();
  });

  const AUX_BASIS_MAP: Record<string, string> = {
    'cc-pvdz': 'cc-pvdz-rifit',
    'cc-pvtz': 'cc-pvtz-rifit',
  };

  async function loadAuxGBS(basisName: string): Promise<string | null> {
    const auxName = AUX_BASIS_MAP[basisName];
    if (!auxName) return null;
    return loadBasisGBS(`auxiliary/${auxName}`).catch(() => null);
  }

  const SHELL_LABELS = ['s', 'p', 'd', 'f', 'g'];
  const SHELL_NBASIS = [1, 3, 6, 10, 15]; // Cartesian basis functions per shell type

  /** Count contracted shells and basis functions by angular momentum type */
  function shellBreakdownDetail(mol: Molecular): { label: string; nBasis: number }[] {
    // A pure d/f basis has 2l+1 functions per shell, not the Cartesian count.
    const pure = mol.sphericalTransform !== null;
    const perShell = (l: number) => (pure && l >= 2 ? 2 * l + 1 : (SHELL_NBASIS[l] ?? 1));
    const seen = new Set<number>();
    const counts: number[] = [];
    for (const ps of mol.primitiveShells) {
      if (!seen.has(ps.basisIndex)) {
        seen.add(ps.basisIndex);
        while (counts.length <= ps.shellType) counts.push(0);
        counts[ps.shellType]++;
      }
    }
    return counts
      .map((c, i) => c > 0 ? { label: SHELL_LABELS[i] ?? `L${i}`, nBasis: c * perShell(i), count: c } : null)
      .filter((x): x is { label: string; nBasis: number; count: number } => x !== null)
      .map(x => ({ label: `${x.count}${x.label}`, nBasis: x.nBasis }));
  }

  /** Enable the calculations the method can do, and show the size of the molecule */
  function updatePostHFButtons() {
    const isRI = eriMethodGroup.value === 'ri';
    const method = methodGroup.value;
    const isDFT = theoryGroup.value === 'dft';
    const isEmpty = !xyzInput.value.trim();
    for (const btn of postHFGroup.btns) {
      const m = btn.dataset.posthf ?? 'none';
      // RI availability: MP2 supported for RHF/UHF, everything else unsupported
      const riUnsupported = isRI && m !== 'none' && (
        m === 'mp3' || m === 'ccsd' ||
        (m === 'mp2' && method === 'ROHF')
      );
      // CIS only available for RHF
      const cisUnsupported = (m === 'cis' || m === 'adc2') && method !== 'RHF';
      // DFT hides everything but TDDFT: a hidden button must not stay selected
      const dftUnsupported = isDFT && m !== 'none' && m !== 'cis';
      const unsupported = riUnsupported || cisUnsupported || dftUnsupported || (isEmpty && m !== 'none');
      btn.disabled = unsupported;
      btn.classList.toggle('unsupported', unsupported);
      // If currently selected button becomes disabled, fall back to 'none'
      if (unsupported && btn.classList.contains('active')) {
        btn.classList.remove('active');
        const noneBtn = Array.from(postHFGroup.btns).find((b: HTMLButtonElement) => b.dataset.posthf === 'none');
        if (noneBtn) noneBtn.classList.add('active');
        postHFGroup.value = 'none';
        cisOptionsDiv.style.display = 'none';
      }
    }

    // Gradient & Hessian: available for RHF (HF) and RKS (closed-shell DFT)
    // For DFT, Hessian is numerical (FD of analytic KS gradient) — slower but correct
    const gradCheck = root.querySelector<HTMLInputElement>('#gradient-check')!;
    const hessCheck = root.querySelector<HTMLInputElement>('#hessian-check')!;
    const gradientSupported = method === 'RHF';
    const hessianSupported = method === 'RHF';
    gradCheck.disabled = !gradientSupported;
    hessCheck.disabled = !hessianSupported;
    if (!gradientSupported) gradCheck.checked = false;
    if (!hessianSupported) hessCheck.checked = false;
    // Visually grey out the labels when unsupported
    const gradLabel = gradCheck.parentElement;
    const hessLabel = hessCheck.parentElement;
    if (gradLabel) gradLabel.classList.toggle('opt-disabled', !gradientSupported);
    if (hessLabel) hessLabel.classList.toggle('opt-disabled', !hessianSupported);
    void updateMolInfo();
  }

  let molInfoRequest = 0; // only the latest may write: the basis set files can arrive in any order
  async function updateMolInfo() {
    const request = ++molInfoRequest;
    const xyzText = xyzInput.value.trim();
    if (!xyzText) { molInfo.innerHTML = ''; return; }
    try {
      const gbsText = await loadBasisGBS(basisGroup.value);
      if (request !== molInfoRequest) return;
      const atoms = parseXYZ(xyzText);
      const basisSet = applyPurity(BasisSet.fromGBS(gbsText));
      const charge = parseInt(chargeGroup.value, 10);
      const mult = parseInt(multGroup.value, 10);
      const betaToAlpha = betaToAlphaFor(atoms, charge, mult);
      const mol = new Molecular(atoms, basisSet, charge, betaToAlpha);
      // Size of the variational basis — the spherical count when d/f are pure.
      const n = mol.numSpherical;

      // Build enriched molecule info table
      const nAtoms = atoms.length;
      const nElec = mol.numElectrons;
      const nAlpha = mol.numAlphaSpins;
      const nBeta = mol.numBetaSpins;
      const shellDetail = shellBreakdownDetail(mol);
      const nPrim = mol.primitiveShells.length;
      const nocc = Math.floor(nElec / 2);
      const nvirt = n - nocc;

      // Shell breakdown: "3s(3) + 2p(6) = 9"
      const shellRows = shellDetail
        .map(s => `<span class="mol-row-shell"><b>${s.label}</b><span class="mol-row-dim">(${s.nBasis})</span></span>`)
        .join('<span class="mol-row-dim"> + </span>')
        + `<span class="mol-row-dim"> = ${n}</span>`;

      const elecStr = mult > 1 ? `${nElec} <span class="mol-row-dim">(\u03B1${nAlpha} \u03B2${nBeta})</span>` : `${nElec}`;

      let html = '<div class="mol-row">';
      html += `<span class="mol-row-label">${t('info.atoms')}</span><span class="mol-row-val">${nAtoms}</span>`;
      html += `<span class="mol-row-label">${t('info.electrons')}</span><span class="mol-row-val">${elecStr}</span>`;
      html += '</div><div class="mol-row">';
      html += `<span class="mol-row-label">${t('info.basis')}</span><span class="mol-row-val">${n} <span class="mol-row-dim">(${nPrim} ${t('info.primitives')})</span></span>`;
      html += '</div><div class="mol-row">';
      html += `<span class="mol-row-label">${t('info.orbitals')}</span><span class="mol-row-val">${nocc} ${t('info.occVirt').split(' / ')[0]} / ${nvirt} ${t('info.occVirt').split(' / ')[1]}</span>`;
      html += '</div><div class="mol-row">';
      html += `<span class="mol-row-label">${t('info.shells')}</span><span class="mol-row-val mol-row-shells">${shellRows}</span>`;
      html += '</div>';

      molInfo.innerHTML = html;
    } catch {
      // Being edited, or the basis set lacks an element: do not go on showing the previous molecule
      if (request === molInfoRequest) molInfo.innerHTML = '';
    }
  }

  const runBtn = root.querySelector<HTMLButtonElement>('#run-btn')!;
  const output = root.querySelector<HTMLDivElement>('#output')!;
  const eriProgress = root.querySelector<HTMLProgressElement>('#eri-progress')!;
  const resultsPanel = root.querySelector<HTMLDivElement>('#results-panel')!;

  // Theme toggle
  const themeBtn = root.querySelector<HTMLButtonElement>('#nav-theme')!;
  let lastResultData: LastResult | null = null;
  themeBtn.addEventListener('click', () => {
    const next = toggleTheme();
    themeBtn.textContent = next === 'dark' ? '\u2600' : '\u263E';
    if (lastResultData && resultsPanel.style.display !== 'none') {
      showResults(root, lastResultData);
    }
  });

  const toggleGroups = () => [...root.querySelectorAll<HTMLElement>('.controls .backend-toggles')];
  const fields = () => [...root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('.controls input[id], .controls select[id]')];
  const isCheckbox = (el: Element): el is HTMLInputElement => el instanceof HTMLInputElement && el.type === 'checkbox';
  /** The data attribute that holds the value of a button, such as data-basis */
  const toggleValue = (btn: HTMLElement) =>
    Object.entries(btn.dataset).find(([key]) => key !== 'group')?.[1] ?? '';

  function saveState(): PageState {
    return {
      xyz: xyzInput.value,
      toggles: Object.fromEntries(toggleGroups().flatMap(g => {
        const active = g.querySelector<HTMLElement>('.backend-btn.active');
        return active ? [[g.id, toggleValue(active)]] : [];
      })),
      fields: Object.fromEntries(fields().map(el => [el.id, isCheckbox(el) ? el.checked : el.value])),
      autoUHF, autoD2,
      log: output.innerHTML,
      lastResult: resultsPanel.style.display !== 'none' ? lastResultData : null,
      scrollY: window.scrollY,
    };
  }

  function restoreState(state: PageState) {
    xyzInput.value = state.xyz;
    // The buttons depend on each other: the electrons decide the multiplicities on offer, these the
    // method, and the method the calculations; the auxiliary bases come with the RI button
    const order = ['basis-toggles', 'charge-toggles', 'mult-toggles', 'method-toggles', 'theory-toggles', 'eri-method-toggles'];
    const ids = [...order, ...Object.keys(state.toggles).filter(id => !order.includes(id) && id !== 'dispersion-toggles'),
      'dispersion-toggles']; // last, as choosing ωB97X-D switches D2 on
    updateMolPreview();
    for (const id of ids) {
      const btn = [...root.querySelectorAll<HTMLButtonElement>(`#${id} .backend-btn`)]
        .find(b => toggleValue(b) === state.toggles[id]);
      if (btn && !btn.classList.contains('active')) btn.click();
    }
    autoUHF = state.autoUHF;
    autoD2 = state.autoD2;
    for (const el of fields()) {
      const value = state.fields[el.id];
      if (value === undefined) continue;
      if (isCheckbox(el)) el.checked = value as boolean;
      else el.value = value as string;
    }
    output.innerHTML = state.log;
    lastResultData = state.lastResult;
    if (lastResultData) showResults(root, lastResultData);
    window.scrollTo(0, state.scrollY);
  }

  // Language toggle — rebuild entire UI, with the input and the results
  const langBtn = root.querySelector<HTMLButtonElement>('#nav-lang')!;
  langBtn.addEventListener('click', () => {
    const state = saveState();
    // What is still pending here would write into the new page
    if (xyzDebounce !== null) clearTimeout(xyzDebounce);
    molInfoRequest++;
    toggleLang();
    initApp(root, state);
  });

  // Live-update preview as user edits XYZ (debounced)
  let xyzDebounce: number | null = null;
  xyzInput.addEventListener('input', () => {
    if (xyzDebounce !== null) clearTimeout(xyzDebounce);
    xyzDebounce = window.setTimeout(() => { updateMolPreview(); updatePostHFButtons(); xyzDebounce = null; }, 300);
  });

  // Drag & drop .xyz files onto textarea
  xyzInput.addEventListener('dragover', (e) => {
    e.preventDefault();
    xyzInput.classList.add('dragover');
  });
  xyzInput.addEventListener('dragleave', () => {
    xyzInput.classList.remove('dragover');
  });
  xyzInput.addEventListener('drop', (e) => {
    e.preventDefault();
    xyzInput.classList.remove('dragover');
    const file = e.dataTransfer?.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        xyzInput.value = reader.result as string;
        sampleSelect.value = '';
        updateMolPreview();
        updatePostHFButtons();
      };
      reader.readAsText(file);
    }
  });

  // Pre-fill Water (index 10)
  xyzInput.value = SAMPLE_MOLECULES[10].xyz;
  if (restored) restoreState(restored);
  else updateMolPreview();
  updatePostHFButtons();

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    langBtn.disabled = true; // rebuilding the page would lose the run
    output.textContent = '';
    resultsPanel.style.display = 'none';
    eriProgress.style.display = 'none';

    const log = (msg: string, cls = '') => {
      const span = document.createElement('span');
      span.className = cls;
      span.textContent = msg + '\n';
      output.appendChild(span);
      output.scrollTop = output.scrollHeight;
    };

    let wasmBackend: 'wasm-simd' | 'wasm' | 'js' = 'js';

    const handleProgress = (msg: string) => {
      const eriMatch = msg.match(/Computing ERIs\.\.\. (\d+)%/);
      if (eriMatch) {
        eriProgress.style.display = 'block';
        eriProgress.value = parseInt(eriMatch[1], 10);
      } else if (eriProgress.style.display !== 'none') {
        eriProgress.style.display = 'none';
      }
      // Track backend tier from Config message
      if (msg.startsWith('Config: WASM SIMD')) wasmBackend = 'wasm-simd';
      else if (msg.startsWith('Config: WASM')) wasmBackend = 'wasm';
      // Detect backend from progress message markers [WASM] / [JS]
      if (tracker) {
        if (msg.includes('[WASM]')) tracker.setBackend(wasmBackend);
        else if (msg.includes('[JS]')) tracker.setBackend('js');
      }
      log(msg, 'progress');
    };

    const iterHistory: Array<{ iter: number; deltaE: number }> = [];
    let tracker: ProgressTracker | null = null;

    try {
      const xyzText = xyzInput.value.trim();
      if (!xyzText) { log(t('log.noXYZ'), 'error'); return; }

      const basisName = basisGroup.value;
      const method = methodGroup.value as HFMethod;
      const charge = parseInt(chargeGroup.value, 10);
      const multiplicity = parseInt(multGroup.value, 10);
      const postHF = postHFGroup.value;
      const runMP2 = postHF === 'mp2';
      const runMP3 = postHF === 'mp3';
      const runCCSD = postHF === 'ccsd';
      const runCIS = postHF === 'cis';
      const runADC2 = postHF === 'adc2';
      const runGradient = root.querySelector<HTMLInputElement>('#gradient-check')!.checked;
      const runHessian = root.querySelector<HTMLInputElement>('#hessian-check')!.checked;
      const dispersion = (dispersionGroup.value as 'none' | 'd2' | 'd3bj');
      const runD2 = dispersion === 'd2';
      const excitedTriplet = (root.querySelector<HTMLSelectElement>('#cis-spin-type')!.value === 'triplet');
      const cisNStates = +(root.querySelector<HTMLInputElement>('#cis-nstates')!.value) || 5;
      const fullCasida = fullCasidaCheck.checked;
      const initialGuess = guessGroup.value as 'core' | 'sad' | 'gwh';
      const eriBackend = backendGroup.value as EriBackend;
      const eriMethod = eriMethodGroup.value; // 'auto' | 'stored' | 'ri'
      const useRI = eriMethod === 'ri';
      const auxBasisMode = auxBasisValue;
      const scfAccelMethod = accelGroup.value as SCFAccelMethod;
      const scfAccelParams: SCFAccelParams = {
        diisHistory: +(root.querySelector<HTMLInputElement>('#p-diis-hist')!.value),
        dampingAlpha: +(root.querySelector<HTMLInputElement>('#p-damp-alpha')!.value),
        levelShift: +(root.querySelector<HTMLInputElement>('#p-ls-shift')!.value),
        ediisHistory: +(root.querySelector<HTMLInputElement>('#p-ediis-hist')!.value),
        adiisHistory: +(root.querySelector<HTMLInputElement>('#p-adiis-hist')!.value),
        adiisThreshold: +(root.querySelector<HTMLInputElement>('#p-adiis-thresh')!.value),
      };
      const isDFT = theoryGroup.value === 'dft';
      const dftConfig: DFTConfig | undefined = isDFT ? {
        functional: functionalGroup.value as FunctionalName,
        gridLevel: gridGroup.value as GridLevel,
      } : undefined;

      const theoryLabel = isDFT ? `${functionalGroup.value}/${method.replace('HF', 'KS')}` : method;
      const eriLabel = eriMethod === 'ri' ? 'RI' : eriMethod === 'auto' ? 'Auto' : 'Stored';
      log(`Theory: ${theoryLabel}  Basis: ${basisName}  Charge: ${charge}  Mult: ${multiplicity}  Guess: ${initialGuess.toUpperCase()}  ERI: ${eriLabel}  SCF: ${scfAccelMethod.toUpperCase()}${isDFT ? `  Grid: ${gridGroup.value}` : ''}${runMP2 ? '  +MP2' : ''}${runMP3 ? '  +MP3' : ''}${runCCSD ? '  +CCSD' : ''}${runCIS ? `  +${isDFT ? 'TDDFT' : 'CIS'}(${excitedTriplet ? 'T' : 'S'})` : ''}${runADC2 ? '  +ADC(2)' : ''}${runGradient ? '  +Grad' : ''}${runHessian ? '  +Hessian' : ''}`, 'progress');

      // Load basis set GBS text (needed for both worker and main-thread)
      log(`Loading basis set: ${basisName}...`, 'progress');
      const gbsText = await loadBasisGBS(basisName);

      // Parse atoms for showResults (element names)
      const atoms = parseXYZ(xyzText);

      // Estimate calculation time and confirm if > 60s
      {
        const basisSet = applyPurity(BasisSet.fromGBS(gbsText));
        const betaToAlpha = betaToAlphaFor(atoms, charge, multiplicity);
        const mol = new Molecular(atoms, basisSet, charge, betaToAlpha);
        const N = mol.numBasis;
        const nocc = Math.ceil(mol.numElectrons / 2);
        // Empirical scaling estimates (seconds)
        let est = 2e-7 * N * N * N * 20; // SCF ~20 iterations
        if (runMP2) est += 5e-9 * nocc * N * N * N * N;
        if (runMP3) est += 1e-8 * nocc * nocc * N * N * N * N;
        if (runCCSD) est += 1e-8 * nocc * nocc * N * N * N * N;
        if (runGradient) est += 2e-8 * N * N * N * N;
        if (runHessian) est += 6 * atoms.length * 2e-8 * N * N * N * N; // 6N gradient evals
        if (est > 60) {
          const m = Math.floor(est / 60);
          const s = Math.round(est % 60);
          const timeStr = m > 0 ? `${m}m ${s}s` : `${s}s`;
          if (!confirm(t('confirm.time').replace('{time}', timeStr))) {
            runBtn.disabled = false;
            return;
          }
        }
      }

      // Build step definitions based on config
      const stepDefs: StepDef[] = [
        { id: 'setup', label: t('progress.setup') },
      ];
      if (useRI) {
        stepDefs.push({ id: 'ri-2c', label: t('progress.ri2c') });
        stepDefs.push({ id: 'ri-3c', label: t('progress.ri3c') });
        stepDefs.push({ id: 'ri-b', label: t('progress.riB') });
      } else {
        stepDefs.push({ id: 'integrals', label: t('progress.integrals') });
      }
      stepDefs.push({ id: 'scf', label: t('progress.scf') });
      if (runMP2) stepDefs.push({ id: 'mp2', label: t('progress.mp2') });
      if (runMP3) stepDefs.push({ id: 'mp3', label: t('progress.mp3') });
      if (runCCSD) stepDefs.push({ id: 'ccsd', label: t('progress.ccsd') });
      if (runCIS) stepDefs.push({ id: 'cis', label: isDFT ? 'TDDFT-TDA' : t('progress.cis') });
      if (runADC2) stepDefs.push({ id: 'adc2', label: t('progress.adc2') });
      if (runGradient) stepDefs.push({ id: 'gradient', label: t('progress.gradient') });
      if (runHessian) stepDefs.push({ id: 'hessian', label: t('progress.hessian') });
      stepDefs.push({ id: 'properties', label: t('progress.props') });

      let cancelWorker: (() => void) | null = null;

      tracker = new ProgressTracker(stepDefs, () => {
        cancelWorker?.();
      });

      const handleStep = (id: string, status: 'start' | 'done' | 'update', detail?: string) => {
        if (!tracker) return;
        if (status === 'start') {
          tracker.startStep(id, detail);
          // Set backend badge based on step type
          if (id === 'setup' || id === 'properties') {
            tracker.setBackend('js');
          } else if (id === 'integrals' || id === 'scf' || id === 'ri-2c' || id === 'ri-3c' || id === 'ri-b') {
            tracker.setBackend(wasmBackend);
          } else if (id === 'mp2' || id === 'mp3' || id === 'ccsd') {
            tracker.setBackend(wasmBackend);
          } else if (id === 'cis') {
            tracker.setBackend('js');
          }
        } else if (status === 'update') {
          tracker.updateStep(id, detail ?? '');
        } else {
          tracker.completeStep(id, detail);
        }
      };

      const handleIteration = (iter: number, deltaE: number) => {
        tracker?.updateStep('scf', `Iter ${iter + 1}  dE=${deltaE.toExponential(2)}`);
      };

      const t0 = performance.now();

      // Web Worker; if it cannot run, the same job on the main thread
      const cisOpts = runCIS ? { runCIS: true, excitedTriplet, cisNStates, fullCasida } : undefined;
      let ri: WorkerRequest['ri'] = eriMethod === 'stored' ? false : undefined;
      if (useRI) {
        const auxGBS = auxBasisMode === 'optimized' ? await loadAuxGBS(basisName) : null;
        if (auxBasisMode === 'optimized' && !auxGBS) {
          log(t('log.auxMissing'), 'progress');
        }
        ri = auxGBS ? { auxGBS, auxName: AUX_BASIS_MAP[basisName] } : {};
      }
      let workerResult: WorkerResult;
      try {
        const run = runInWorker(xyzText, gbsText, method, charge, multiplicity, runMP2, runMP3, runCCSD, initialGuess, eriBackend, scfAccelMethod, scfAccelParams, log, handleProgress, iterHistory, handleStep, handleIteration, dftConfig, cisOpts, runGradient, runHessian, runADC2, runD2, dispersion, ri);
        cancelWorker = run.cancel;
        workerResult = await run.promise;
      } catch (workerErr) {
        // Cancelled, or an error of the calculation itself, which would only come up again
        if (!(workerErr instanceof WorkerUnavailableError)) throw workerErr;
        log(t('log.workerFallback'), 'progress');
        cancelWorker = null;
        iterHistory.length = 0;
        workerResult = await workerErr.runHere();
      }

      const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
      log('', '');
      log(`Total Energy: ${workerResult.totalEnergy.toFixed(10)} Hartree`, 'energy');
      if (workerResult.dispersionEnergy != null && workerResult.dispersionMethod && workerResult.dispersionMethod !== 'none') {
        const tag = workerResult.dispersionMethod === 'd2' ? 'D2'
                  : workerResult.dispersionMethod === 'd3bj' ? 'D3(BJ)' : workerResult.dispersionMethod;
        log(`${tag} dispersion: ${workerResult.dispersionEnergy.toFixed(10)} Hartree`, 'energy');
        log(`Total + ${tag}:   ${(workerResult.totalEnergy + workerResult.dispersionEnergy).toFixed(10)} Hartree`, 'energy');
      } else if (workerResult.d2Energy != null) {
        // Backward compat path
        log(`D2 dispersion: ${workerResult.d2Energy.toFixed(10)} Hartree`, 'energy');
        log(`Total + D2:    ${(workerResult.totalEnergy + workerResult.d2Energy).toFixed(10)} Hartree`, 'energy');
      }
      log(`Time: ${elapsed} s`, 'converged');

      lastResultData = {
        result: workerResult, atoms, elapsed, iterations: iterHistory,
        theory: theoryLabel, basis: basisName, charge, multiplicity,
      };
      showResults(root, lastResultData);

      // Close modal after brief delay so user sees final state
      setTimeout(() => tracker?.close(), 600);

    } catch (e) {
      const isCancelled = e instanceof Error && e.message === 'Cancelled';
      if (isCancelled) {
        tracker?.cancel();
        log(t('log.cancelled'), 'progress');
      } else {
        tracker?.failRemaining();
        log(`Error: ${e instanceof Error ? e.message : String(e)}`, 'error');
        console.error(e);
        setTimeout(() => tracker?.close(), 2000);
      }
    } finally {
      runBtn.disabled = false;
      langBtn.disabled = false;
    }
  });

  function runInWorker(
    xyzText: string, basisGBS: string, method: HFMethod, charge: number, multiplicity: number, runMP2: boolean, runMP3: boolean, runCCSD: boolean,
    initialGuess: 'core' | 'sad' | 'gwh', eriBackend: EriBackend, scfAccelMethod: SCFAccelMethod, scfAccelParams: SCFAccelParams,
    log: (msg: string, cls: string) => void,
    handleProgress: (msg: string) => void,
    iterHistory: Array<{ iter: number; deltaE: number }>,
    handleStep: (id: string, status: 'start' | 'done' | 'update', detail?: string) => void,
    handleIteration: (iter: number, deltaE: number) => void,
    dftConfig?: DFTConfig,
    cisOpts?: { runCIS: boolean; excitedTriplet: boolean; cisNStates: number; fullCasida?: boolean },
    runGradient?: boolean,
    runHessian?: boolean,
    runADC2?: boolean,
    runD2?: boolean,
    dispersion?: 'none' | 'd2' | 'd3bj',
    ri?: WorkerRequest['ri'],
  ): { promise: Promise<WorkerResult>; cancel: () => void } {
    let cancelFn: () => void = () => {};
    const request: WorkerRequest = {
      type: 'run-scf', xyzText, basisGBS, basisPurity: purityGroup.value as 'auto' | 'cartesian' | 'spherical', method, charge, multiplicity, runMP2, runMP3, runCCSD, runGradient, runHessian, runD2, dispersion, initialGuess, eriBackend, scfAccelMethod, scfAccelParams,
      baseUrl: import.meta.env.BASE_URL,
      dftConfig,
      ri,
      ...(cisOpts?.runCIS ? { runCIS: true, excitedTriplet: cisOpts.excitedTriplet, cisNStates: cisOpts.cisNStates, fullCasida: cisOpts.fullCasida } : {}),
      ...(runADC2 ? { runADC2: true, excitedTriplet: root.querySelector<HTMLSelectElement>('#cis-spin-type')!.value === 'triplet', cisNStates: +(root.querySelector<HTMLInputElement>('#cis-nstates')!.value) || 5 } : {}),
    };

    const receiver = (resolve: (r: WorkerResult) => void, reject: (e: Error) => void) =>
      (msg: WorkerResponse) => {
        switch (msg.type) {
          case 'progress':
            handleProgress(msg.message);
            break;
          case 'iteration': {
            const line = `Iter ${String(msg.iter).padStart(3)}: E = ${msg.energy.toFixed(10)}  dE = ${msg.deltaE.toExponential(4)}`;
            log(line, 'iteration');
            iterHistory.push({ iter: msg.iter, deltaE: msg.deltaE });
            handleIteration(msg.iter, msg.deltaE);
            break;
          }
          case 'step':
            handleStep(msg.id, msg.status, msg.detail);
            break;
          case 'result':
            resolve(msg);
            break;
          case 'error':
            reject(new Error(msg.message));
            break;
        }
      };
    const runHere = () => new Promise<WorkerResult>((resolve, reject) => {
      void runSCFJob(request, receiver(resolve, reject));
    });

    const promise = new Promise<WorkerResult>((resolve, reject) => {
      let worker: Worker;
      try {
        worker = new Worker(
          new URL('../core/scfWorker.ts', import.meta.url),
          { type: 'module' },
        );
      } catch {
        reject(new WorkerUnavailableError(runHere));
        return;
      }

      cancelFn = () => {
        worker.terminate();
        reject(new Error('Cancelled'));
      };

      const receive = receiver(resolve, reject);
      worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
        if (e.data.type === 'result' || e.data.type === 'error') worker.terminate();
        receive(e.data);
      };

      worker.onerror = () => {
        worker.terminate();
        reject(new WorkerUnavailableError(runHere));
      };

      worker.postMessage(request);
    });
    return { promise, cancel: () => cancelFn() };
  }
}
