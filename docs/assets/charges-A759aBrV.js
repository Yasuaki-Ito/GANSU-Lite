import"./escapeHtml-C3X9h4FT.js";import{p as j}from"./parseXYZ-NPEcOdY_.js";import{a as A,w as P,P as G,C as E}from"./pageCalculator-C6L3abFC.js";import{g as Y,B as C}from"./hessian-Bx4nDEbb.js";import{i as _,d as U,r as V,t as c,f as D,a as Q,b as W,g as X}from"./nav-s-bM2BaM.js";import{a as Z}from"./moleculeViewer3D-Cz7g0_qo.js";const w=[{id:"h2",labelKey:"chg.scenH2",descKey:"chg.descH2",category:"homo",charge:0,mult:1,xyz:`2
H2
H  0.0  0.0  0.0
H  0.0  0.0  0.740000`},{id:"n2",labelKey:"chg.scenN2",descKey:"chg.descN2",category:"homo",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"f2",labelKey:"chg.scenF2",descKey:"chg.descF2",category:"homo",charge:0,mult:1,xyz:`2
F2
F  0.0  0.0  0.0
F  0.0  0.0  1.412000`},{id:"lih",labelKey:"chg.scenLiH",descKey:"chg.descLiH",category:"hetero",charge:0,mult:1,xyz:`2
LiH
Li  0.0  0.0  0.0
H   0.0  0.0  1.596000`},{id:"lif",labelKey:"chg.scenLiF",descKey:"chg.descLiF",category:"hetero",charge:0,mult:1,xyz:`2
LiF
Li  0.0  0.0  0.0
F   0.0  0.0  1.564000`},{id:"hf",labelKey:"chg.scenHF",descKey:"chg.descHF",category:"hetero",charge:0,mult:1,xyz:`2
HF
H  0.0  0.0  0.0
F  0.0  0.0  0.917000`},{id:"co",labelKey:"chg.scenCO",descKey:"chg.descCO",category:"hetero",charge:0,mult:1,xyz:`2
CO
C  0.0  0.0  0.0
O  0.0  0.0  1.128000`},{id:"h2o",labelKey:"chg.scenH2O",descKey:"chg.descH2O",category:"poly",charge:0,mult:1,xyz:(()=>{const e=104*Math.PI/180,o=e/2,r=.96*Math.sin(o),i=.96*Math.cos(o);return`3
H2O
O  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${i.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${i.toFixed(6)}`})()},{id:"nh3",labelKey:"chg.scenNH3",descKey:"chg.descNH3",category:"poly",charge:0,mult:1,xyz:(()=>{const o=Math.sqrt(.878983),r=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${o.toFixed(6)}  0.000000  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(o*r).toFixed(6)}  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(-o*r).toFixed(6)}  0.000000`].join(`
`)})()},{id:"ch4",labelKey:"chg.scenCH4",descKey:"chg.descCH4",category:"poly",charge:0,mult:1,xyz:(()=>{const e=1.089/Math.sqrt(3);return["5","CH4","C   0.000000  0.000000  0.000000",`H   ${e.toFixed(6)}  ${e.toFixed(6)}  ${e.toFixed(6)}`,`H   ${e.toFixed(6)}  ${(-e).toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${e.toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${(-e).toFixed(6)}  ${e.toFixed(6)}`].join(`
`)})()},{id:"bh3",labelKey:"chg.scenBH3",descKey:"chg.descBH3",category:"poly",charge:0,mult:1,xyz:`4
BH3
B  0.0  0.0  0.0
${[0,120,240].map(r=>r*Math.PI/180).map(r=>`H  ${(1.19*Math.cos(r)).toFixed(6)}  ${(1.19*Math.sin(r)).toFixed(6)}  0.0`).join(`
`)}`},{id:"heh",labelKey:"chg.scenHeH",descKey:"chg.descHeH",category:"ion",charge:1,mult:1,xyz:`2
HeH+
He  0.0  0.0  0.0
H   0.0  0.0  0.774000`},{id:"bh4",labelKey:"chg.scenBH4",descKey:"chg.descBH4",category:"ion",charge:-1,mult:1,xyz:(()=>{const e=1.255/Math.sqrt(3);return["5","BH4-","B   0.000000  0.000000  0.000000",`H   ${e.toFixed(6)}  ${e.toFixed(6)}  ${e.toFixed(6)}`,`H   ${e.toFixed(6)}  ${(-e).toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${e.toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${(-e).toFixed(6)}  ${e.toFixed(6)}`].join(`
`)})()}],J={homo:"chg.catHomo",hetero:"chg.catHetero",poly:"chg.catPoly",ion:"chg.catIon"};let H=w[0],g=new Map,p=!1,L=!1;const S=new G;let R="HF";const h=document.getElementById("app");function m(){const t=g.has(H.id);h.innerHTML=`
    <div class="opt-page">
      ${V("charges")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${c("chg.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <div class="ladder-basis-info">
            <span style="color:var(--color-text-dim);font-size:0.72rem">${c("chg.basis")}: STO-3G</span>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${c("common.theory")}:</label>${A("theory-sel",R)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${p?"disabled":""}>
            ${p?c("chg.running"):t?c("chg.rerun"):c("chg.run")}
          </button>
          <button id="run-all-btn" class="opt-run-all-btn" ${p?"disabled":""}>
            ${c("chg.runAll")}
          </button>
          ${p?`<button id="stop-btn" class="opt-stop-btn">${c("chg.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis">
            ${!t&&!p?`<p class="opt-hint">${c("chg.waiting")}</p>`:""}
          </div>
          <div id="compare-chart"></div>
        </div>
      </div>
    </div>`,ce();const e=h.querySelector("#scen-grid"),o=["homo","hetero","poly","ion"];for(const r of o){const i=w.filter(a=>a.category===r);if(i.length===0)continue;const n=document.createElement("div");n.className="chg-cat-label",n.textContent=c(J[r]),e.appendChild(n);const y=document.createElement("div");y.className="opt-category-row";for(const a of i){const $=document.createElement("div"),f=g.has(a.id);$.className="opt-scenario-card"+(a.id===H.id?" selected":"")+(f?" computed":""),$.innerHTML=`<strong>${c(a.labelKey)}</strong><span class="conv-desc">${c(a.descKey)}</span>`,$.addEventListener("click",()=>{p||(H=a,m())}),y.appendChild($)}e.appendChild(y)}D(e,{label:c("chg.molecule")}),h.querySelector("#nav-theme").addEventListener("click",()=>{Q(),m()}),h.querySelector("#nav-lang").addEventListener("click",()=>{W(),m()}),P(h,"theory-sel",p,r=>{R=r,g.clear(),m()}),h.querySelector("#run-btn").addEventListener("click",()=>{p||ee(H)}),h.querySelector("#run-all-btn").addEventListener("click",()=>{p||te()}),h.querySelector("#stop-btn")?.addEventListener("click",()=>{L=!0,S.stop()}),t&&(ne(g.get(H.id)),re(g.get(H.id))),g.size>1&&ae()}async function T(t){const e=j(t.xyz),{charges:o,dipole:r,timeMs:i}=await S.scf({basis:"STO-3G",atoms:e,charge:t.charge,multiplicity:t.mult,theory:R}),n=[],y=[];for(const a of e)n.push(Y(a.atomicNumber)),y.push({x:a.coordinate.x*C,y:a.coordinate.y*C,z:a.coordinate.z*C});return{molId:t.id,charges:o,dipole:r,atomSymbols:n,atomCoords:y,timeMs:i}}async function ee(t){p=!0,S.begin(),m();try{const e=await T(t);g.set(t.id,e)}catch(e){e instanceof E||console.error("Charge computation error:",e)}p=!1,m()}async function te(){p=!0,L=!1,S.begin(),m();for(let t=0;t<w.length&&!L;t++){const e=w[t];oe(t,w.length,c(e.labelKey));try{const o=await T(e);g.set(e.id,o)}catch(o){o instanceof E||console.error(`Error computing ${e.id}:`,o)}}p=!1,m()}function oe(t,e,o){const r=h.querySelector("#progress-area");if(!r)return;const i=(t/e*100).toFixed(0);r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${i}%"></div></div>
    <div class="opt-progress-text">${o} (${t+1}/${e})</div>`}function re(t){const e=h.querySelector("#summary-area");if(!e)return;let o=`<div class="opt-summary">
    <h3>${c("chg.done")}</h3>
    <table>
      <tr>
        <th>${c("chg.colAtom")}</th>
        <th>${c("chg.colCharge")}</th>
      </tr>`;for(let r=0;r<t.atomSymbols.length;r++){const i=t.charges[r],n=O(i);o+=`<tr>
      <td>${t.atomSymbols[r]}${r+1}</td>
      <td style="font-family:monospace;font-weight:600"><span style="display:inline-block;width:10px;height:10px;margin-right:6px;border:1px solid var(--color-border-input);background:${n}"></span>${i>=0?"+":""}${i.toFixed(4)}</td>
    </tr>`}o+=`</table>
    <div style="margin-top:8px;font-size:0.75rem;">
      <span style="color:var(--color-text-dim)">${c("chg.dipole")}:</span>
      <strong>${t.dipole.debye.toFixed(3)} D</strong>
    </div>
    <div style="font-size:0.68rem;color:var(--color-text-dim);margin-top:2px">
      ${c("chg.time")}: ${t.timeMs<1e3?t.timeMs.toFixed(0)+"ms":(t.timeMs/1e3).toFixed(1)+"s"}
    </div>
  </div>`,e.innerHTML=o}function O(t){const o=Math.max(-.6,Math.min(.6,t))/.6;if(o>0){const r=Math.round(255*(1-o)),i=Math.round(255*(1-o));return`rgb(${r},${i},255)`}else{const r=-o,i=Math.round(255*(1-r)),n=Math.round(255*(1-r));return`rgb(255,${i},${n})`}}function ne(t){const e=h.querySelector("#mol-vis");e&&Z(e,t)}function ae(){const t=h.querySelector("#compare-chart");if(!t||g.size<2)return;const e=X(),o=[];for(const l of w){const s=g.get(l.id);if(!s)continue;let u=0;for(let b=1;b<s.atomSymbols.length;b++)s.atomSymbols[b]!=="H"&&s.atomSymbols[u]==="H"&&(u=b);const M=s.atomSymbols[u];o.push({label:`${c(l.labelKey)} (${M})`,charge:s.charges[u]})}if(o.length<2)return;const r=560,i=200,n=82,y=20,a=28,$=60,f=r-n-y,x=i-a-$,F=Math.max(.1,...o.map(l=>Math.abs(l.charge)))*1.2,z=f/o.length,K=l=>a+x/2-l/F*(x/2);let d=`<svg width="${r}" height="${i}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${i}" style="max-width:100%;margin-top:12px;">`;d+=`<rect x="${n}" y="${a}" width="${f}" height="${x}" fill="${e.surface}" rx="2"/>`;const v=K(0);d+=`<line x1="${n}" y1="${v}" x2="${n+f}" y2="${v}" stroke="${e.axis}" stroke-width="1"/>`;const B=[F*.5,-F*.5,F,-F];for(const l of B){const s=K(l);s>=a&&s<=a+x&&(d+=`<line x1="${n}" y1="${s}" x2="${n+f}" y2="${s}" stroke="${e.grid}" stroke-width="0.5"/>`,d+=`<text x="${n-6}" y="${s+3}" text-anchor="end" font-size="8" fill="${e.dim}">${l>=0?"+":""}${l.toFixed(2)}</text>`)}d+=`<text x="${n-6}" y="${v+3}" text-anchor="end" font-size="8" fill="${e.dim}">0</text>`,d+=`<line x1="${n}" y1="${a}" x2="${n}" y2="${a+x}" stroke="${e.axis}" stroke-width="1"/>`;for(let l=0;l<o.length;l++){const s=o[l],u=n+z*l+z/2,M=n+z*l+z*.2,b=z*.6,k=K(s.charge),N=O(s.charge);s.charge>=0?d+=`<rect x="${M}" y="${k}" width="${b}" height="${v-k}" fill="${N}" opacity="0.85" rx="2"/>`:d+=`<rect x="${M}" y="${v}" width="${b}" height="${k-v}" fill="${N}" opacity="0.85" rx="2"/>`;const I=s.charge>=0?k-5:k+12;d+=`<text x="${u}" y="${I}" text-anchor="middle" font-size="8" fill="var(--color-text)" font-weight="700">${s.charge>=0?"+":""}${s.charge.toFixed(3)}</text>`,d+=`<text x="${u}" y="${a+x+12}" text-anchor="middle" font-size="7.5" fill="${e.dim}" transform="rotate(-30,${u},${a+x+12})">${s.label}</text>`}d+=`<text x="${n+f/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${e.titleSvg}">${c("chg.compareTitle")}</text>`,d+=`<text x="14" y="${a+x/2}" text-anchor="middle" font-size="9" fill="${e.dim}" transform="rotate(-90,14,${a+x/2})">${c("chg.yCharge")}</text>`,d+="</svg>",t.innerHTML=d}let q=!1;function ce(){if(q)return;q=!0;const t=document.createElement("style");t.textContent=`
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--color-bg);
      color: var(--color-text);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      min-height: 100vh;
    }
    .opt-page { max-width: 1000px; margin: 0 auto; padding: 16px 20px; }

    .opt-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 20px; padding-bottom: 12px;
      border-bottom: 1px solid var(--color-border);
    }
    .opt-header-left { display: flex; flex-direction: column; gap: 2px; }
    .opt-back-link { font-size: 0.75rem; color: var(--color-link); text-decoration: none; }
    .opt-back-link:hover { text-decoration: underline; }
    .opt-title { font-size: 1rem; font-weight: 600; }
    .opt-header-right { display: flex; gap: 6px; }
    .opt-header-right button {
      background: none; border: 1px solid var(--color-border); border-radius: 6px;
      padding: 4px 8px; cursor: pointer; color: var(--color-text); font-size: 0.8rem;
    }
    .opt-header-right button:hover { background: var(--color-surface-alt); }

    .opt-content { display: flex; gap: 20px; }
    .opt-panel {
      background: var(--color-surface); border: 1px solid var(--color-border);
      border-radius: 10px; padding: 16px 18px;
    }
    .opt-controls { flex: 0 0 300px; }
    .opt-graph-panel { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; padding-top: 8px; }
    .opt-controls h2 {
      font-size: 0.78rem; font-weight: 600; color: var(--color-text-secondary);
      text-transform: uppercase; letter-spacing: 0.04em;
      margin: 14px 0 8px;
    }
    .opt-controls h2:first-child { margin-top: 0; }

    .opt-scenario-grid { display: flex; flex-direction: column; gap: 4px; }
    .opt-category-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 6px; }
    .opt-scenario-card {
      padding: 5px 10px; border: 1px solid var(--color-border); border-radius: 6px;
      cursor: pointer; transition: all 0.15s; flex: 0 0 auto;
    }
    .opt-scenario-card:hover { background: var(--color-surface-alt); }
    .opt-scenario-card.selected {
      border-color: var(--color-accent); background: var(--color-surface-alt);
      box-shadow: 0 0 0 1px var(--color-accent);
    }
    .opt-scenario-card.computed { border-left: 3px solid var(--color-converged); }
    .opt-scenario-card strong { display: block; font-size: 0.78rem; white-space: nowrap; }
    .conv-desc { display: block !important; font-size: 0.68rem; color: var(--color-text-dim); }

    .chg-cat-label {
      font-size: 0.68rem; font-weight: 600; color: var(--color-text-dim);
      text-transform: uppercase; letter-spacing: 0.04em;
      margin-top: 4px;
    }

    .ladder-basis-info { margin-top: 10px; }

    .opt-run-btn {
      width: 100%; margin-top: 14px; padding: 10px; border: none; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer;
      background: var(--color-accent); color: var(--color-accent-on);
      transition: background 0.15s;
    }
    .opt-run-btn:hover:not([disabled]) { background: var(--color-accent-hover); }
    .opt-run-btn[disabled] { opacity: 0.6; cursor: not-allowed; }
    .opt-run-all-btn {
      width: 100%; margin-top: 6px; padding: 8px; border: 1px solid var(--color-accent); border-radius: 8px;
      font-size: 0.8rem; font-weight: 600; cursor: pointer;
      background: none; color: var(--color-accent);
    }
    .opt-run-all-btn:hover:not([disabled]) { background: var(--color-surface-alt); }
    .opt-run-all-btn[disabled] { opacity: 0.6; cursor: not-allowed; }
    .opt-stop-btn {
      width: 100%; margin-top: 6px; padding: 8px; border: 1px solid var(--color-error); border-radius: 8px;
      font-size: 0.8rem; font-weight: 600; cursor: pointer;
      background: none; color: var(--color-error);
    }

    .opt-progress {
      height: 6px; background: var(--color-progress-bg, #e0e4ea);
      border-radius: 3px; margin-top: 12px; overflow: hidden;
    }
    .opt-progress-bar {
      height: 100%; background: var(--color-accent); border-radius: 3px;
      transition: width 0.2s ease;
    }
    .opt-progress-text {
      font-size: 0.72rem; color: var(--color-text-dim); text-align: center; margin-top: 4px;
    }

    .opt-summary {
      margin-top: 14px; padding: 12px; background: var(--color-surface-alt);
      border-radius: 8px; border: 1px solid var(--color-border);
    }
    .opt-summary h3 {
      font-size: 0.82rem; color: var(--color-converged); margin-bottom: 8px;
    }
    .opt-summary table { width: 100%; font-size: 0.78rem; border-collapse: collapse; }
    .opt-summary th {
      font-size: 0.68rem; color: var(--color-text-dim); text-align: left;
      padding: 2px 4px; font-weight: 500;
    }
    .opt-summary td { padding: 3px 4px; }

    #mol-vis { width: 100%; text-align: center; }
    #compare-chart { width: 100%; text-align: center; }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }

    @media (max-width: 700px) {
      .opt-content { flex-direction: column; }
      .opt-controls { flex: none; }
    }
  `,document.head.appendChild(t)}_();U();m();
