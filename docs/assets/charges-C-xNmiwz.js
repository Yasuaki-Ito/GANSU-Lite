import"./escapeHtml-BriGDL7_.js";import{i as P}from"./pageStyles-f51D9732.js";import{p as j}from"./parseXYZ-BkGWEbVf.js";import{a as A,w as I,P as G,C as q}from"./pageCalculator-D9ijnolj.js";import{g as Y,B as L}from"./hessian-DcDS26yy.js";import{i as _,d as V,r as D,t as i,f as Q,b as U,c as W,g as X}from"./nav-C484Wxoo.js";import{a as Z}from"./moleculeViewer3D-Cl5b7uqZ.js";const F=[{id:"h2",labelKey:"chg.scenH2",descKey:"chg.descH2",category:"homo",charge:0,mult:1,xyz:`2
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
O  0.0  0.0  1.128000`},{id:"h2o",labelKey:"chg.scenH2O",descKey:"chg.descH2O",category:"poly",charge:0,mult:1,xyz:(()=>{const e=104*Math.PI/180,o=e/2,r=.96*Math.sin(o),a=.96*Math.cos(o);return`3
H2O
O  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${a.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${a.toFixed(6)}`})()},{id:"nh3",labelKey:"chg.scenNH3",descKey:"chg.descNH3",category:"poly",charge:0,mult:1,xyz:(()=>{const o=Math.sqrt(.878983),r=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${o.toFixed(6)}  0.000000  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(o*r).toFixed(6)}  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(-o*r).toFixed(6)}  0.000000`].join(`
`)})()},{id:"ch4",labelKey:"chg.scenCH4",descKey:"chg.descCH4",category:"poly",charge:0,mult:1,xyz:(()=>{const e=1.089/Math.sqrt(3);return["5","CH4","C   0.000000  0.000000  0.000000",`H   ${e.toFixed(6)}  ${e.toFixed(6)}  ${e.toFixed(6)}`,`H   ${e.toFixed(6)}  ${(-e).toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${e.toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${(-e).toFixed(6)}  ${e.toFixed(6)}`].join(`
`)})()},{id:"bh3",labelKey:"chg.scenBH3",descKey:"chg.descBH3",category:"poly",charge:0,mult:1,xyz:`4
BH3
B  0.0  0.0  0.0
${[0,120,240].map(r=>r*Math.PI/180).map(r=>`H  ${(1.19*Math.cos(r)).toFixed(6)}  ${(1.19*Math.sin(r)).toFixed(6)}  0.0`).join(`
`)}`},{id:"heh",labelKey:"chg.scenHeH",descKey:"chg.descHeH",category:"ion",charge:1,mult:1,xyz:`2
HeH+
He  0.0  0.0  0.0
H   0.0  0.0  0.774000`},{id:"bh4",labelKey:"chg.scenBH4",descKey:"chg.descBH4",category:"ion",charge:-1,mult:1,xyz:(()=>{const e=1.255/Math.sqrt(3);return["5","BH4-","B   0.000000  0.000000  0.000000",`H   ${e.toFixed(6)}  ${e.toFixed(6)}  ${e.toFixed(6)}`,`H   ${e.toFixed(6)}  ${(-e).toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${e.toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${(-e).toFixed(6)}  ${e.toFixed(6)}`].join(`
`)})()}],J={homo:"chg.catHomo",hetero:"chg.catHetero",poly:"chg.catPoly",ion:"chg.catIon"};let H=F[0],m=new Map,h=!1,N=!1;const S=new G;let R="HF";const g=document.getElementById("app");function y(){const t=m.has(H.id);g.innerHTML=`
    <div class="opt-page">
      ${D("charges")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${i("chg.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <div class="ladder-basis-info">
            <span style="color:var(--color-text-dim);font-size:0.72rem">${i("chg.basis")}: STO-3G</span>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${i("common.theory")}:</label>${A("theory-sel",R)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${h?"disabled":""}>
            ${h?i("chg.running"):t?i("chg.rerun"):i("chg.run")}
          </button>
          <button id="run-all-btn" class="opt-run-all-btn" ${h?"disabled":""}>
            ${i("chg.runAll")}
          </button>
          ${h?`<button id="stop-btn" class="opt-stop-btn">${i("chg.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis">
            ${!t&&!h?`<p class="opt-hint">${i("chg.waiting")}</p>`:""}
          </div>
          <div id="compare-chart"></div>
        </div>
      </div>
    </div>`,ie();const e=g.querySelector("#scen-grid"),o=["homo","hetero","poly","ion"];for(const r of o){const a=F.filter(n=>n.category===r);if(a.length===0)continue;const c=document.createElement("div");c.className="chg-cat-label",c.textContent=i(J[r]),e.appendChild(c);const x=document.createElement("div");x.className="opt-category-row";for(const n of a){const b=document.createElement("div"),u=m.has(n.id);b.className="opt-scenario-card"+(n.id===H.id?" selected":"")+(u?" computed":""),b.innerHTML=`<strong>${i(n.labelKey)}</strong><span class="conv-desc">${i(n.descKey)}</span>`,b.addEventListener("click",()=>{h||(H=n,y())}),x.appendChild(b)}e.appendChild(x)}Q(e,{label:i("chg.molecule")}),g.querySelector("#nav-theme").addEventListener("click",()=>{U(),y()}),g.querySelector("#nav-lang").addEventListener("click",()=>{W(),y()}),I(g,"theory-sel",h,r=>{R=r,m.clear(),y()}),g.querySelector("#run-btn").addEventListener("click",()=>{h||ee(H)}),g.querySelector("#run-all-btn").addEventListener("click",()=>{h||te()}),g.querySelector("#stop-btn")?.addEventListener("click",()=>{N=!0,S.stop()}),t&&(ce(m.get(H.id)),re(m.get(H.id))),m.size>1&&ne()}async function T(t){const e=j(t.xyz),{charges:o,dipole:r,timeMs:a}=await S.scf({basis:"STO-3G",atoms:e,charge:t.charge,multiplicity:t.mult,theory:R}),c=[],x=[];for(const n of e)c.push(Y(n.atomicNumber)),x.push({x:n.coordinate.x*L,y:n.coordinate.y*L,z:n.coordinate.z*L});return{molId:t.id,charges:o,dipole:r,atomSymbols:c,atomCoords:x,timeMs:a}}async function ee(t){h=!0,S.begin(),y();try{const e=await T(t);m.set(t.id,e)}catch(e){e instanceof q||console.error("Charge computation error:",e)}h=!1,y()}async function te(){h=!0,N=!1,S.begin(),y();for(let t=0;t<F.length&&!N;t++){const e=F[t];oe(t,F.length,i(e.labelKey));try{const o=await T(e);m.set(e.id,o)}catch(o){o instanceof q||console.error(`Error computing ${e.id}:`,o)}}h=!1,y()}function oe(t,e,o){const r=g.querySelector("#progress-area");if(!r)return;const a=(t/e*100).toFixed(0);r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${a}%"></div></div>
    <div class="opt-progress-text">${o} (${t+1}/${e})</div>`}function re(t){const e=g.querySelector("#summary-area");if(!e)return;let o=`<div class="opt-summary">
    <h3>${i("chg.done")}</h3>
    <table>
      <tr>
        <th>${i("chg.colAtom")}</th>
        <th>${i("chg.colCharge")}</th>
      </tr>`;for(let r=0;r<t.atomSymbols.length;r++){const a=t.charges[r],c=E(a);o+=`<tr>
      <td>${t.atomSymbols[r]}${r+1}</td>
      <td style="font-family:monospace;font-weight:600"><span style="display:inline-block;width:10px;height:10px;margin-right:6px;border:1px solid var(--color-border-input);background:${c}"></span>${a>=0?"+":""}${a.toFixed(4)}</td>
    </tr>`}o+=`</table>
    <div style="margin-top:8px;font-size:0.75rem;">
      <span style="color:var(--color-text-dim)">${i("chg.dipole")}:</span>
      <strong>${t.dipole.debye.toFixed(3)} D</strong>
      ${t.dipole.origin?`<div style="font-size:0.68rem;color:var(--color-text-dim)">${i("res.dipole.ionNote")}</div>`:""}
    </div>
    <div style="font-size:0.68rem;color:var(--color-text-dim);margin-top:2px">
      ${i("chg.time")}: ${t.timeMs<1e3?t.timeMs.toFixed(0)+"ms":(t.timeMs/1e3).toFixed(1)+"s"}
    </div>
  </div>`,e.innerHTML=o}function E(t){const o=Math.max(-.6,Math.min(.6,t))/.6;if(o>0){const r=Math.round(255*(1-o)),a=Math.round(255*(1-o));return`rgb(${r},${a},255)`}else{const r=-o,a=Math.round(255*(1-r)),c=Math.round(255*(1-r));return`rgb(255,${a},${c})`}}function ce(t){const e=g.querySelector("#mol-vis");e&&Z(e,t)}function ne(){const t=g.querySelector("#compare-chart");if(!t||m.size<2)return;const e=X(),o=[];for(const l of F){const s=m.get(l.id);if(!s)continue;let $=0;for(let f=1;f<s.atomSymbols.length;f++)s.atomSymbols[f]!=="H"&&s.atomSymbols[$]==="H"&&($=f);const K=s.atomSymbols[$];o.push({label:`${i(l.labelKey)} (${K})`,charge:s.charges[$]})}if(o.length<2)return;const r=560,a=200,c=82,x=20,n=28,b=60,u=r-c-x,p=a-n-b,w=Math.max(.1,...o.map(l=>Math.abs(l.charge)))*1.2,M=u/o.length,C=l=>n+p/2-l/w*(p/2);let d=`<svg width="${r}" height="${a}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${a}" style="max-width:100%;margin-top:12px;">`;d+=`<rect x="${c}" y="${n}" width="${u}" height="${p}" fill="${e.surface}" rx="2"/>`;const v=C(0);d+=`<line x1="${c}" y1="${v}" x2="${c+u}" y2="${v}" stroke="${e.axis}" stroke-width="1"/>`;const O=[w*.5,-w*.5,w,-w];for(const l of O){const s=C(l);s>=n&&s<=n+p&&(d+=`<line x1="${c}" y1="${s}" x2="${c+u}" y2="${s}" stroke="${e.grid}" stroke-width="0.5"/>`,d+=`<text x="${c-6}" y="${s+3}" text-anchor="end" font-size="8" fill="${e.dim}">${l>=0?"+":""}${l.toFixed(2)}</text>`)}d+=`<text x="${c-6}" y="${v+3}" text-anchor="end" font-size="8" fill="${e.dim}">0</text>`,d+=`<line x1="${c}" y1="${n}" x2="${c}" y2="${n+p}" stroke="${e.axis}" stroke-width="1"/>`;for(let l=0;l<o.length;l++){const s=o[l],$=c+M*l+M/2,K=c+M*l+M*.2,f=M*.6,z=C(s.charge),k=E(s.charge);s.charge>=0?d+=`<rect x="${K}" y="${z}" width="${f}" height="${v-z}" fill="${k}" opacity="0.85" rx="2"/>`:d+=`<rect x="${K}" y="${v}" width="${f}" height="${z-v}" fill="${k}" opacity="0.85" rx="2"/>`;const B=s.charge>=0?z-5:z+12;d+=`<text x="${$}" y="${B}" text-anchor="middle" font-size="8" fill="var(--color-text)" font-weight="700">${s.charge>=0?"+":""}${s.charge.toFixed(3)}</text>`,d+=`<text x="${$}" y="${n+p+12}" text-anchor="middle" font-size="7.5" fill="${e.dim}" transform="rotate(-30,${$},${n+p+12})">${s.label}</text>`}d+=`<text x="${c+u/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${e.titleSvg}">${i("chg.compareTitle")}</text>`,d+=`<text x="14" y="${n+p/2}" text-anchor="middle" font-size="9" fill="${e.dim}" transform="rotate(-90,14,${n+p/2})">${i("chg.yCharge")}</text>`,d+="</svg>",t.innerHTML=d}function ie(){P("wide",`
    .opt-page {
      max-width: 1000px;
      margin: 0 auto;
      padding: 16px 20px;
    }
    .opt-category-row {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-bottom: 6px;
    }
    .opt-scenario-card.computed {
      border-left: 3px solid var(--color-converged);
    }
    .chg-cat-label {
      font-size: 0.68rem;
      font-weight: 600;
      color: var(--color-text-dim);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-top: 4px;
    }
    .ladder-basis-info {
      margin-top: 10px;
    }
    .opt-run-all-btn {
      width: 100%;
      margin-top: 6px;
      padding: 8px;
      border: 1px solid var(--color-accent);
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      background: none;
      color: var(--color-accent);
    }
    .opt-run-all-btn:hover:not([disabled]) {
      background: var(--color-surface-alt);
    }
    .opt-run-all-btn[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }
    #mol-vis {
      width: 100%;
      text-align: center;
    }
    #compare-chart {
      width: 100%;
      text-align: center;
    }
  `)}_();V();y();
