/** The result panels of the calculator */

import type { parseXYZ } from '../core/parseXYZ';
import type { WorkerResult } from '../core/scfJob';
import { atomicNumberToElementName } from '../core/constants';
import { renderOrbitalDiagram, renderROHFOrbitalDiagram, renderUHFOrbitalDiagram } from './orbitalDiagram';
import { renderConvergenceGraph } from './convergenceGraph';
import { renderDensityHeatmap } from './densityHeatmap';
import { renderSpectrumChart } from './spectrumChart';
import { enhanceToggleGroup } from './radioGroup';
import { t, tf } from './i18n';

/** A finished calculation with the settings it was made with */
export interface LastResult {
  result: WorkerResult;
  atoms: ReturnType<typeof parseXYZ>;
  elapsed: string;
  iterations: Array<{ iter: number; deltaE: number }>;
  theory: string;
  basis: string;
  charge: number;
  multiplicity: number;
}

export function showResults(root: HTMLElement, data: LastResult): void {
  root.querySelector<HTMLElement>('#results-panel')!.style.display = 'block';
  // The settings above may have been changed since
  root.querySelector('#results-conditions')!.textContent =
    `${data.theory} / ${data.basis} / ${t('set.charge')} ${data.charge} / ${t('set.multiplicity')} ${data.multiplicity}`;

  showEnergySummary(root, data);
  showOrbitalsAndProperties(root, data);
  showGradient(root, data);
  showFrequencies(root, data);
  showConvergence(root, data);
  showDensity(root, data);
  showSpectrum(root, data);
  showOrbitalExport(root, data);
}

/** Energies, gap, spin, correlation and dispersion */
function showEnergySummary(root: HTMLElement, { result, elapsed }: LastResult): void {
  const energySummary = root.querySelector<HTMLDivElement>('#energy-summary')!;
  let energyRows = `
      <tr title="${t('res.totalHFTip')}"><td>${t('res.totalHF')}</td><td>${result.totalEnergy.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.nuclearRepulsionTip')}"><td>${t('res.nuclearRepulsion')}</td><td>${result.nuclearRepulsion.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.electronicEnergyTip')}"><td>${t('res.electronicEnergy')}</td><td>${(result.totalEnergy - result.nuclearRepulsion).toFixed(10)} Hartree</td></tr>`;
  if (result.energyComponents) {
    const ec = result.energyComponents;
    energyRows += `
      <tr title="${t('res.oneElectronTip')}"><td>${t('res.oneElectron')}</td><td>${ec.oneElectron.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.kineticTip')}"><td>&nbsp;&nbsp;${t('res.kinetic')}</td><td>${ec.kinetic.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.nuclearAttractionTip')}"><td>&nbsp;&nbsp;${t('res.nuclearAttraction')}</td><td>${ec.nuclearAttraction.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.twoElectronTip')}"><td>${t('res.twoElectron')}</td><td>${ec.twoElectron.toFixed(10)} Hartree</td></tr>`;
    // Virial ratio: -V/T (should be ≈2 at equilibrium)
    if (ec.kinetic !== 0) {
      const V = ec.nuclearAttraction + ec.twoElectron + result.nuclearRepulsion;
      const virial = -V / ec.kinetic;
      energyRows += `<tr title="${t('res.virialTip')}"><td>${t('res.virialRatio')}</td><td>${virial.toFixed(6)}</td></tr>`;
    }
  }
  // DFT grid quality: ∫ρ dr should reproduce the electron count
  if (result.gridElectrons !== undefined) {
    const nElec = result.numOccupiedBeta !== undefined
      ? result.numOccupied + result.numOccupiedBeta
      : result.numOccupied * 2;
    const dev = Math.abs(result.gridElectrons - nElec);
    const devClass = dev < 1e-4 ? '' : dev < 1e-2
      ? ' style="color:var(--color-warning,#b26a00)"'
      : ' style="color:var(--color-error)"';
    const pts = result.gridPoints ? ` (${result.gridPoints.toLocaleString()} pts)` : '';
    energyRows += `<tr title="${t('res.gridElectronsTip')}"><td>${t('res.gridElectrons')}${pts}</td>`
      + `<td${devClass}>${result.gridElectrons.toFixed(6)} &nbsp;(dev ${dev.toExponential(1)})</td></tr>`;
  }
  // HOMO-LUMO gap & Koopmans IP/EA
  if (result.orbitalEnergies.length > 0) {
    const nocc = result.numOccupied;
    const isUHF = result.orbitalEnergiesBeta != null && result.orbitalEnergiesBeta.length > 0;
    const HA_TO_EV = 27.2114;
    if (isUHF) {
      const eA = result.orbitalEnergies;
      const eB = result.orbitalEnergiesBeta!;
      const noccB = result.numOccupiedBeta ?? 0;
      const homoA = nocc > 0 ? eA[nocc - 1] : NaN;
      const homoB = noccB > 0 ? eB[noccB - 1] : NaN;
      const lumoA = nocc < eA.length ? eA[nocc] : NaN;
      const lumoB = noccB < eB.length ? eB[noccB] : NaN;
      const homo = Math.max(homoA, homoB);
      const lumo = Math.min(lumoA, lumoB);
      if (!isNaN(homo) && !isNaN(lumo)) {
        const gap = (lumo - homo) * HA_TO_EV;
        energyRows += `<tr title="${t('res.homoLumoTip')}"><td>${t('res.homoLumoGap')}</td><td>${gap.toFixed(4)} eV</td></tr>`;
      }
      if (!isNaN(homo)) energyRows += `<tr title="${t('res.ipTip')}"><td>${t('res.ip')}</td><td>${(-homo * HA_TO_EV).toFixed(4)} eV</td></tr>`;
      if (!isNaN(lumo)) energyRows += `<tr title="${t('res.eaTip')}"><td>${t('res.ea')}</td><td>${(-lumo * HA_TO_EV).toFixed(4)} eV</td></tr>`;
    } else {
      const homo = nocc > 0 ? result.orbitalEnergies[nocc - 1] : NaN;
      const lumo = nocc < result.orbitalEnergies.length ? result.orbitalEnergies[nocc] : NaN;
      if (!isNaN(homo) && !isNaN(lumo)) {
        const gap = (lumo - homo) * HA_TO_EV;
        energyRows += `<tr title="${t('res.homoLumoTip')}"><td>${t('res.homoLumoGap')}</td><td>${gap.toFixed(4)} eV</td></tr>`;
      }
      if (!isNaN(homo)) energyRows += `<tr title="${t('res.ipTip')}"><td>${t('res.ip')}</td><td>${(-homo * HA_TO_EV).toFixed(4)} eV</td></tr>`;
      if (!isNaN(lumo)) energyRows += `<tr title="${t('res.eaTip')}"><td>${t('res.ea')}</td><td>${(-lumo * HA_TO_EV).toFixed(4)} eV</td></tr>`;
    }
  }
  if (result.s2) {
    energyRows += `
      <tr title="${t('res.s2Tip')}"><td>${t('res.s2')}</td><td>${result.s2.computed.toFixed(4)} (${t('res.exact')} ${result.s2.exact.toFixed(4)})</td></tr>`;
  }
  if (result.mp3Energy != null && result.mp2Energy != null) {
    const totalMP3 = result.totalEnergy + result.mp2Energy + result.mp3Energy;
    energyRows += `
      <tr title="${t('res.mp2CorrTip')}"><td>${t('res.mp2Corr')}</td><td>${result.mp2Energy.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.mp3CorrTip')}"><td>${t('res.mp3Corr')}</td><td>${result.mp3Energy.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.totalMP3Tip')}"><td>${t('res.totalMP3')}</td><td>${totalMP3.toFixed(10)} Hartree</td></tr>`;
  } else if (result.mp2Energy != null) {
    const totalMP2 = result.totalEnergy + result.mp2Energy;
    energyRows += `
      <tr title="${t('res.mp2CorrTip')}"><td>${t('res.mp2Corr')}</td><td>${result.mp2Energy.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.totalMP2Tip')}"><td>${t('res.totalMP2')}</td><td>${totalMP2.toFixed(10)} Hartree</td></tr>`;
  }
  if (result.ccsdEnergy != null) {
    const totalCCSD = result.totalEnergy + result.ccsdEnergy;
    energyRows += `
      <tr title="${t('res.ccsdCorrTip')}"><td>${t('res.ccsdCorr')}</td><td>${result.ccsdEnergy.toFixed(10)} Hartree</td></tr>
      <tr title="${t('res.totalCCSDTip')}"><td>${t('res.totalCCSD')}</td><td>${totalCCSD.toFixed(10)} Hartree</td></tr>`;
    if (result.ccsdNotConverged) {
      energyRows += `
      <tr><td colspan="2" style="color:var(--color-error);white-space:normal">${t('res.ccsdNotConverged')}</td></tr>`;
    }
  }
  if (result.dispersionEnergy != null && result.dispersionMethod && result.dispersionMethod !== 'none') {
    const tag = result.dispersionMethod === 'd2' ? 'D2'
              : result.dispersionMethod === 'd3bj' ? 'D3(BJ)' : result.dispersionMethod;
    const totalWithDisp = result.totalEnergy + result.dispersionEnergy;
    const tip = result.dispersionMethod === 'd3bj'
      ? t('res.dispersionD3Tip')
      : t('res.dispersionD2Tip');
    energyRows += `
      <tr title="${tip}"><td>${tf('res.dispersion', { tag })}</td><td>${result.dispersionEnergy.toFixed(10)} Hartree</td></tr>
      <tr title="${tf('res.totalDispersionTip', { tag })}"><td>${tf('res.totalDispersion', { tag })}</td><td>${totalWithDisp.toFixed(10)} Hartree</td></tr>`;
  } else if (result.d2Energy != null) {
    const totalWithD2 = result.totalEnergy + result.d2Energy;
    energyRows += `
      <tr title="${t('res.dispersionD2Tip')}"><td>${tf('res.dispersion', { tag: 'D2' })}</td><td>${result.d2Energy.toFixed(10)} Hartree</td></tr>
      <tr title="${tf('res.totalDispersionTip', { tag: 'D2' })}"><td>${tf('res.totalDispersion', { tag: 'D2' })}</td><td>${totalWithD2.toFixed(10)} Hartree</td></tr>`;
  }
  energyRows += `<tr><td>${t('res.time')}</td><td>${elapsed} s</td></tr>`;
  energySummary.innerHTML = `<h2 title="${t('res.energySummaryTip')}">${t('res.energySummary')}</h2><table class="result-table">${energyRows}</table>`;
}

/** Orbital energies, populations, dipole moment and bond orders */
function showOrbitalsAndProperties(root: HTMLElement, { result, atoms }: LastResult): void {
  if (result.orbitalEnergies.length > 0) {
    const energies = new Float64Array(result.orbitalEnergies); // Always FP64 for display
    const nocc = result.numOccupied;
    const isUHF = result.orbitalEnergiesBeta != null && result.orbitalEnergiesBeta.length > 0;
    const isROHF = result.method === 'ROHF';
    const noccBeta = result.numOccupiedBeta ?? 0;

    const orbitalDiv = root.querySelector<HTMLDivElement>('#orbital-diagram')!;

    if (isUHF) {
      // UHF: side-by-side alpha/beta tables
      const betaEnergies = new Float64Array(result.orbitalEnergiesBeta!);

      const makeTable = (label: string, e: Float64Array, nOcc: number) => {
        let html = `<table class="result-table"><tr><th>${t('res.orbCol.index')}</th><th>${t('res.orbCol.hartree')}</th><th>${t('res.orbCol.ev')}</th><th></th></tr>`;
        for (let i = 0; i < e.length; i++) {
          const eV = e[i] * 27.2114;
          let lbl = '';
          if (i === nOcc - 1) lbl = 'HOMO';
          else if (i === nOcc) lbl = 'LUMO';
          else if (i < nOcc) lbl = t('res.occ');
          else lbl = t('res.vir');
          const cls = i < nOcc ? 'occ' : 'vir';
          html += `<tr class="${cls}"><td>${i + 1}</td><td>${e[i].toFixed(6)}</td><td>${eV.toFixed(3)}</td><td>${lbl}</td></tr>`;
        }
        html += '</table>';
        return `<div><h3>${label}</h3>${html}</div>`;
      };

      orbitalDiv.innerHTML = `<h2 title="${t('res.orbitalEnergiesTip')}">${t('res.orbitalEnergies')}</h2>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          ${makeTable(t('res.alphaSpin'), energies, nocc)}
          ${makeTable(t('res.betaSpin'), betaEnergies, noccBeta)}
        </div>`;

      // SVG orbital diagram (UHF side-by-side)
      const svgDiv = document.createElement('div');
      orbitalDiv.appendChild(svgDiv);
      renderUHFOrbitalDiagram(svgDiv, energies, nocc, betaEnergies, noccBeta);
    } else if (isROHF) {
      // ROHF: single table with docc/SOMO/vir labels
      let orbTable = `<h2 title="${t('res.orbitalEnergiesTip')}">${t('res.orbitalEnergies')}</h2><table class="result-table">`;
      orbTable += `<tr><th>${t('res.orbCol.index')}</th><th>${t('res.orbCol.hartree')}</th><th>${t('res.orbCol.ev')}</th><th></th></tr>`;
      for (let i = 0; i < energies.length; i++) {
        const eV = energies[i] * 27.2114;
        let label = '';
        if (i < noccBeta) label = t('res.docc');
        else if (i < nocc) label = 'SOMO';
        else if (i === nocc) label = 'LUMO';
        else label = t('res.vir');
        if (i === nocc - 1 && label === t('res.docc')) label = 'HOMO';
        const cls = i < nocc ? 'occ' : 'vir';
        orbTable += `<tr class="${cls}"><td>${i + 1}</td><td>${energies[i].toFixed(6)}</td><td>${eV.toFixed(3)}</td><td>${label}</td></tr>`;
      }
      orbTable += '</table>';
      orbitalDiv.innerHTML = orbTable;

      // SVG orbital diagram (ROHF)
      const svgDiv = document.createElement('div');
      orbitalDiv.appendChild(svgDiv);
      renderROHFOrbitalDiagram(svgDiv, energies, nocc, noccBeta);
    } else {
      // RHF: single table
      let orbTable = `<h2 title="${t('res.orbitalEnergiesTip')}">${t('res.orbitalEnergies')}</h2><table class="result-table">`;
      orbTable += `<tr><th>${t('res.orbCol.index')}</th><th>${t('res.orbCol.hartree')}</th><th>${t('res.orbCol.ev')}</th><th></th></tr>`;
      for (let i = 0; i < energies.length; i++) {
        const eV = energies[i] * 27.2114;
        let label = '';
        if (i === nocc - 1) label = 'HOMO';
        else if (i === nocc) label = 'LUMO';
        else if (i < nocc) label = t('res.occ');
        else label = t('res.vir');
        const cls = i < nocc ? 'occ' : 'vir';
        orbTable += `<tr class="${cls}"><td>${i + 1}</td><td>${energies[i].toFixed(6)}</td><td>${eV.toFixed(3)}</td><td>${label}</td></tr>`;
      }
      orbTable += '</table>';
      orbitalDiv.innerHTML = orbTable;

      // SVG orbital diagram (RHF)
      const svgDiv = document.createElement('div');
      orbitalDiv.appendChild(svgDiv);
      renderOrbitalDiagram(svgDiv, energies, nocc);
    }

    // Population analysis (Mulliken + Löwdin)
    const mullikenDiv = root.querySelector<HTMLDivElement>('#mulliken-panel')!;
    const hasLowdin = result.lowdinCharges && result.lowdinCharges.length > 0;
    let mulTable = `<h2 title="${t('res.populationTip')}">${t('res.population')}</h2><table class="result-table">`;
    mulTable += `<tr><th>${t('res.colAtom')}</th><th title="${t('res.mullikenTip')}">${t('res.colMulliken')}</th>${hasLowdin ? `<th title="${t('res.lowdinTip')}">${t('res.colLowdin')}</th>` : ''}</tr>`;
    for (let i = 0; i < atoms.length; i++) {
      const elem = atomicNumberToElementName(atoms[i].atomicNumber);
      mulTable += `<tr><td>${elem}${i + 1}</td><td>${result.mullikenCharges[i].toFixed(4)}</td>`;
      if (hasLowdin) mulTable += `<td>${result.lowdinCharges![i].toFixed(4)}</td>`;
      mulTable += '</tr>';
    }
    mulTable += '</table>';
    mullikenDiv.innerHTML = mulTable;

    // Dipole moment
    const dipoleDiv = root.querySelector<HTMLDivElement>('#dipole-panel')!;
    const d = result.dipole;
    dipoleDiv.innerHTML = `<h2 title="${t('res.dipoleTip')}">${t('res.dipole')}</h2>
      <table class="result-table">
        <tr title="${t('res.dipole.xTip')}"><td>x</td><td>${d.x.toFixed(6)} a.u.</td></tr>
        <tr title="${t('res.dipole.yTip')}"><td>y</td><td>${d.y.toFixed(6)} a.u.</td></tr>
        <tr title="${t('res.dipole.zTip')}"><td>z</td><td>${d.z.toFixed(6)} a.u.</td></tr>
        <tr title="${t('res.dipole.auTip')}"><td>|&mu;|</td><td>${d.total.toFixed(6)} a.u.</td></tr>
        <tr title="${t('res.dipole.dbyTip')}"><td>|&mu;|</td><td>${d.debye.toFixed(4)} Debye</td></tr>
      </table>${d.origin ? `<p class="result-note">${t('res.dipole.ionNote')}</p>` : ''}`;

    // Bond orders
    const bondDiv = root.querySelector<HTMLDivElement>('#bondorder-panel')!;
    if (result.bondOrders && result.bondOrders.length > 0) {
      let bondTable = `<h2 title="${t('res.bondOrdersTip')}">${t('res.bondOrders')}</h2><table class="result-table">`;
      bondTable += `<tr><th>${t('res.colBond')}</th><th title="${t('res.orderTip')}">${t('res.colOrder')}</th></tr>`;
      const sorted = [...result.bondOrders].sort((a, b) => b.order - a.order);
      for (const bo of sorted) {
        const elemI = atomicNumberToElementName(atoms[bo.i].atomicNumber);
        const elemJ = atomicNumberToElementName(atoms[bo.j].atomicNumber);
        bondTable += `<tr><td>${elemI}${bo.i + 1}\u2013${elemJ}${bo.j + 1}</td><td>${bo.order.toFixed(3)}</td></tr>`;
      }
      bondTable += '</table>';
      bondDiv.innerHTML = bondTable;
    } else {
      bondDiv.innerHTML = '';
    }
  }
}

/** Nuclear gradient */
function showGradient(root: HTMLElement, { result, atoms }: LastResult): void {
  const gradDiv = root.querySelector<HTMLDivElement>('#gradient-panel')!;
  if (result.gradient && result.gradient.length > 0) {
    const grad = result.gradient;
    const nAtom = atoms.length;
    let maxForce = 0, rmsSum = 0;
    for (let i = 0; i < grad.length; i++) {
      maxForce = Math.max(maxForce, Math.abs(grad[i]));
      rmsSum += grad[i] * grad[i];
    }
    const rmsForce = Math.sqrt(rmsSum / grad.length);

    let html = `<h2 title="${t('res.gradientTip')}">${t('res.gradient')}</h2><table class="result-table">`;
    html += `<tr><th>${t('res.colAtom')}</th><th>dE/dx</th><th>dE/dy</th><th>dE/dz</th></tr>`;
    for (let i = 0; i < nAtom; i++) {
      const elem = atomicNumberToElementName(atoms[i].atomicNumber);
      html += `<tr><td>${elem}${i + 1}</td>`;
      for (let d = 0; d < 3; d++) html += `<td>${grad[3 * i + d].toFixed(8)}</td>`;
      html += '</tr>';
    }
    html += '</table>';
    html += `<div style="margin-top:6px;font-size:0.85em;color:var(--color-text-dim);">`;
    html += `${t('res.maxForce')}: ${maxForce.toFixed(6)} Eh/bohr &nbsp; ${t('res.rmsForce')}: ${rmsForce.toFixed(6)} Eh/bohr</div>`;
    gradDiv.innerHTML = html;
  } else {
    gradDiv.innerHTML = '';
  }
}

/** Vibrational frequencies, IR spectrum and thermodynamics */
function showFrequencies(root: HTMLElement, { result }: LastResult): void {
  const freqDiv = root.querySelector<HTMLDivElement>('#frequency-panel')!;
  if (result.frequencies && result.frequencies.length > 0) {
    const freqs = result.frequencies;
    const irInt = result.irIntensities ?? [];
    const imagFreqs = freqs.filter(f => f < 0);
    const hasIR = irInt.length > 0;

    // ── Frequency table with IR intensities ──
    let html = `<h2 title="${t('res.frequenciesTip')}">${t('res.frequencies')}</h2><table class="result-table">`;
    html += `<tr><th>#</th><th>${t('res.colFreq')}</th>${hasIR ? `<th>${t('res.colIR')}</th>` : ''}<th>${t('res.colType')}</th></tr>`;
    let modeIdx = 1;
    for (let fi = 0; fi < freqs.length; fi++) {
      const f = freqs[fi];
      if (f === 0) continue; // translation or rotation
      const type = f < 0 ? t('res.imaginary') : t('res.real');
      const ir = hasIR ? irInt[fi] : 0;
      html += `<tr${f < 0 ? ' style="color:var(--color-error)"' : ''}>`;
      html += `<td>${modeIdx++}</td><td>${Math.abs(f).toFixed(1)}</td>`;
      if (hasIR) html += `<td>${ir.toFixed(1)}</td>`;
      html += `<td>${type}</td></tr>`;
    }
    html += '</table>';
    if (result.zpe != null) {
      html += `<div style="margin-top:6px;font-size:0.82em;">${t('res.zpe')}: ${result.zpe.toFixed(6)} Eh (${(result.zpe * 627.509).toFixed(2)} kcal/mol)</div>`;
    }
    if (imagFreqs.length > 0) {
      html += `<div style="margin-top:4px;font-size:0.78em;color:var(--color-error);">${tf('res.notMinimum', { n: imagFreqs.length })}</div>`;
    }

    // ── IR Spectrum SVG (Lorentzian broadening) ──
    if (hasIR) {
      const vibFreqs: number[] = [], vibIR: number[] = [];
      for (let fi = 0; fi < freqs.length; fi++) {
        if (freqs[fi] > 0 && irInt[fi] > 0.01) { vibFreqs.push(freqs[fi]); vibIR.push(irInt[fi]); }
      }
      if (vibFreqs.length > 0) {
        const W = 460, H = 200, PAD = { l: 50, r: 15, t: 24, b: 36 };
        const pw = W - PAD.l - PAD.r, ph = H - PAD.t - PAD.b;
        const xMin = 400, xMax = 4800; // cm⁻¹ range
        const gamma = 30; // Lorentzian half-width cm⁻¹

        // Build spectrum curve (transmittance-like: peaks go DOWN)
        const nPts = 300;
        const spectrum = new Float64Array(nPts);
        for (let p = 0; p < nPts; p++) {
          const nu = xMin + (xMax - xMin) * p / (nPts - 1);
          let absorbance = 0;
          for (let k = 0; k < vibFreqs.length; k++) {
            const d = nu - vibFreqs[k];
            absorbance += vibIR[k] * gamma * gamma / (d * d + gamma * gamma);
          }
          spectrum[p] = absorbance;
        }
        const maxAbs = Math.max(...spectrum) || 1;

        const sx = (nu: number) => PAD.l + (nu - xMin) / (xMax - xMin) * pw;
        const sy = (a: number) => PAD.t + (a / maxAbs) * ph; // 0=top (100%T), maxAbs=bottom (0%T)

        let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;background:var(--color-surface);border:1px solid var(--color-border);border-radius:6px;margin-top:8px;">`;
        svg += `<text x="${W / 2}" y="15" text-anchor="middle" font-size="11" fill="var(--color-text)" font-weight="600">${t('res.irSpectrum')}</text>`;
        // Axes
        svg += `<line x1="${PAD.l}" y1="${PAD.t}" x2="${PAD.l}" y2="${H - PAD.b}" stroke="var(--color-border)"/>`;
        svg += `<line x1="${PAD.l}" y1="${H - PAD.b}" x2="${W - PAD.r}" y2="${H - PAD.b}" stroke="var(--color-border)"/>`;
        // X axis label & ticks
        svg += `<text x="${PAD.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="9" fill="var(--color-text-dim)">${t('res.wavenumber')}</text>`;
        for (let tick = 500; tick <= 4500; tick += 500) {
          if (tick < xMin || tick > xMax) continue;
          const x = sx(tick);
          svg += `<line x1="${x}" y1="${H - PAD.b}" x2="${x}" y2="${H - PAD.b + 3}" stroke="var(--color-border)"/>`;
          svg += `<text x="${x}" y="${H - PAD.b + 13}" text-anchor="middle" font-size="7" fill="var(--color-text-dim)">${tick}</text>`;
        }
        // Y axis label
        svg += `<text x="8" y="${PAD.t + ph / 2}" text-anchor="middle" font-size="8" fill="var(--color-text-dim)" transform="rotate(-90,8,${PAD.t + ph / 2})">${t('res.absorbance')}</text>`;
        // 100% T line
        svg += `<line x1="${PAD.l}" y1="${PAD.t}" x2="${W - PAD.r}" y2="${PAD.t}" stroke="var(--color-border)" stroke-dasharray="2,3"/>`;

        // Spectrum curve
        const pts: string[] = [];
        for (let p = 0; p < nPts; p++) {
          const nu = xMin + (xMax - xMin) * p / (nPts - 1);
          pts.push(`${sx(nu).toFixed(1)},${sy(spectrum[p]).toFixed(1)}`);
        }
        svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--color-accent)" stroke-width="1.5"/>`;

        // Fill under curve
        svg += `<polygon points="${sx(xMin).toFixed(1)},${PAD.t} ${pts.join(' ')} ${sx(xMax).toFixed(1)},${PAD.t}" fill="var(--color-accent)" opacity="0.15"/>`;

        // Peak labels
        for (let k = 0; k < vibFreqs.length; k++) {
          if (vibIR[k] < maxAbs * 0.05) continue; // skip weak
          const x = sx(vibFreqs[k]), y = sy(vibIR[k] * gamma * gamma / (0 + gamma * gamma));
          svg += `<text x="${x}" y="${Math.max(y - 4, PAD.t + 10)}" text-anchor="middle" font-size="7" fill="var(--color-text)">${vibFreqs[k].toFixed(0)}</text>`;
        }

        svg += '</svg>';
        html += svg;
      } else {
        html += `<div style="font-size:0.78rem;color:var(--color-text-dim);margin:6px 0;padding:8px;background:var(--color-surface-alt);border-radius:6px;">${t('res.noIR')}</div>`;
      }
    }

    // Thermodynamic quantities table
    if (result.thermo) {
      const th = result.thermo;
      const f6 = (v: number) => v.toFixed(6);
      const f2 = (v: number) => v.toFixed(2);
      html += `<h3 style="margin-top:12px;font-size:0.82rem;">${t('res.thermo')} (${th.temperature.toFixed(1)} K, ${th.pressure.toFixed(1)} atm)</h3>`;
      html += '<table class="result-table" style="font-size:0.78rem;">';
      html += `<tr><td>${t('res.thermoZPE')}</td><td>${f2(th.ZPE)} kcal/mol</td></tr>`;
      html += `<tr><td>${t('res.thermoThermal')}</td><td>${f6(th.thermalCorr)} Eh</td></tr>`;
      html += `<tr><td>${t('res.thermoEnthalpy')}</td><td>${f6(th.enthalpyCorr)} Eh</td></tr>`;
      html += `<tr><td>${t('res.thermoGibbs')}</td><td>${f6(th.gibbsCorr)} Eh</td></tr>`;
      html += '<tr><td colspan="2" style="border-top:1px solid var(--color-border);padding-top:4px;"></td></tr>';
      html += `<tr><td>E + ${t('res.thermoThermal')}</td><td>${f6(th.E_tot)} Eh</td></tr>`;
      html += `<tr><td>H (${t('res.thermoH')})</td><td>${f6(th.H)} Eh</td></tr>`;
      html += `<tr><td>G (${t('res.thermoG')})</td><td>${f6(th.G)} Eh</td></tr>`;
      html += '<tr><td colspan="2" style="border-top:1px solid var(--color-border);padding-top:4px;"></td></tr>';
      html += `<tr><td>S (${t('res.thermoS')})</td><td>${f2(th.S_tot)} cal/(mol\u00b7K)</td></tr>`;
      html += `<tr><td>&nbsp;&nbsp;${t('res.thermoSTrans')}</td><td>${f2(th.S_trans)}</td></tr>`;
      html += `<tr><td>&nbsp;&nbsp;${t('res.thermoSRot')} (\u03c3 = ${th.symmetryNumber})</td><td>${f2(th.S_rot)}</td></tr>`;
      html += `<tr><td>&nbsp;&nbsp;${t('res.thermoSVib')}</td><td>${f2(th.S_vib)}</td></tr>`;
      html += `<tr><td>C\u1d65 (${t('res.thermoCv')})</td><td>${f2(th.Cv_tot)} cal/(mol\u00b7K)</td></tr>`;
      html += '</table>';
    }

    freqDiv.innerHTML = html;
  } else {
    freqDiv.innerHTML = '';
  }
}

/** Course of the SCF */
function showConvergence(root: HTMLElement, { iterations }: LastResult): void {
  const convDiv = root.querySelector<HTMLDivElement>('#convergence-graph')!;
  if (iterations.length >= 2) {
    renderConvergenceGraph(convDiv, iterations, 1e-8);
  } else {
    convDiv.innerHTML = '';
  }
}

/** Density matrix, with alpha/beta tabs for UHF */
function showDensity(root: HTMLElement, { result }: LastResult): void {
  const densDiv = root.querySelector<HTMLDivElement>('#density-panel')!;
  if (result.densityMatrix && result.numBasis > 0) {
    const isUHFDensity = result.densityMatrixAlpha != null && result.densityMatrixBeta != null;
    if (isUHFDensity) {
      // Tabbed view: Total / α / β
      densDiv.innerHTML = '';
      const tabBar = document.createElement('div');
      tabBar.className = 'density-tabs';
      const labels = [t('res.densityTotal'), t('res.alphaSpin'), t('res.betaSpin')];
      const matrices = [result.densityMatrix, result.densityMatrixAlpha!, result.densityMatrixBeta!];
      const heatmapContainer = document.createElement('div');

      labels.forEach((label, idx) => {
        const btn = document.createElement('button');
        btn.className = 'density-tab' + (idx === 0 ? ' active' : '');
        btn.textContent = label;
        btn.addEventListener('click', () => {
          tabBar.querySelectorAll('.density-tab').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderDensityHeatmap(heatmapContainer, matrices[idx], result.numBasis);
        });
        tabBar.appendChild(btn);
      });

      enhanceToggleGroup(tabBar, { label: t('density.title') }, '.density-tab');
      densDiv.appendChild(tabBar);
      densDiv.appendChild(heatmapContainer);
      renderDensityHeatmap(heatmapContainer, result.densityMatrix, result.numBasis);
    } else {
      renderDensityHeatmap(densDiv, result.densityMatrix, result.numBasis);
    }
  } else {
    densDiv.innerHTML = '';
  }
}

/** Excited states */
function showSpectrum(root: HTMLElement, { result }: LastResult): void {
  const spectrumDiv = root.querySelector<HTMLDivElement>('#spectrum-panel')!;
  if (result.cisStates && (result.cisStates.length > 0 || result.cisImaginary)) {
    const warning = result.cisUsedTDA ? t('spectrum.usedTDA')
      : result.cisImaginary ? t('spectrum.imaginary').replace('{n}', String(result.cisImaginary)) : undefined;
    renderSpectrumChart(spectrumDiv, result.cisStates, result.excitedTriplet ?? false, result.cisCutsSet, warning);
  } else {
    spectrumDiv.innerHTML = '';
  }
}

function downloadMolden(text: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'gansu-web.molden';
  a.click();
  URL.revokeObjectURL(url);
}

/** Orbitals for MOrbVis and as a Molden file */
function showOrbitalExport(root: HTMLElement, { result }: LastResult): void {
  const moldenDiv = root.querySelector<HTMLDivElement>('#molden-panel')!;
  if (result.moldenText) {
    moldenDiv.innerHTML =
      `<h2 title="${t('morbvis.headingTip')}">${t('morbvis.heading')}</h2>` +
      '<div class="morbvis-feature">' +
        `<p class="morbvis-desc">${t('morbvis.desc')}</p>` +
        '<div class="morbvis-feature-actions"></div>' +
      '</div>' +
      '<div class="molden-secondary"></div>';

    // MOrbVis primary button
    const morbvisBtn = document.createElement('button');
    morbvisBtn.className = 'morbvis-primary-btn';
    morbvisBtn.textContent = t('morbvis.open');
    morbvisBtn.addEventListener('click', () => {
      try {
        sessionStorage.setItem('gansu-molden', result.moldenText!);
        const morbvisUrl = new URL('/morbvis/', window.location.origin).href;
        window.open(morbvisUrl, '_blank');
      } catch {
        downloadMolden(result.moldenText!);
      }
    });
    moldenDiv.querySelector('.morbvis-feature-actions')!.appendChild(morbvisBtn);

    // Molden download — secondary
    const moldenBtn = document.createElement('button');
    moldenBtn.className = 'molden-btn';
    moldenBtn.textContent = t('morbvis.download');
    moldenBtn.addEventListener('click', () => {
      downloadMolden(result.moldenText!);
    });
    const secondary = moldenDiv.querySelector('.molden-secondary')!;
    secondary.appendChild(moldenBtn);
  } else {
    moldenDiv.innerHTML = '';
  }
}
