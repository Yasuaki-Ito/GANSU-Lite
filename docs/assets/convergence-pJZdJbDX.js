import{e as G}from"./escapeHtml-CiLk01gp.js";import{p as D}from"./parseXYZ-BdNzjV6k.js";import{a as Z,H as _,w as j,P as A,C as U}from"./pageCalculator-U2Cm-FMh.js";import{i as X,c as Y,r as J,t as d,a as Q,b as W,g as ee,d as te}from"./nav-Bui8dndb.js";import{e as oe}from"./radioGroup-C7LT8iiA.js";import"./hessian-ePy5z12N.js";const O=[{id:"h2",labelKey:"conv.scenH2",descKey:"conv.descH2",charge:0,mult:1,xyz:`2
H2
H  0.0  0.0  0.0
H  0.0  0.0  0.740000`},{id:"hf",labelKey:"conv.scenHF",descKey:"conv.descHF",charge:0,mult:1,xyz:`2
HF
H  0.0  0.0  0.0
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"conv.scenH2O",descKey:"conv.descH2O",charge:0,mult:1,xyz:(()=>{const t=104*Math.PI/180,o=t/2,r=.96*Math.sin(o),e=.96*Math.cos(o);return`3
H2O
O  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${e.toFixed(6)}`})()},{id:"lih",labelKey:"conv.scenLiH",descKey:"conv.descLiH",charge:0,mult:1,xyz:`2
LiH
Li  0.0  0.0  0.0
H   0.0  0.0  1.596000`},{id:"n2",labelKey:"conv.scenN2",descKey:"conv.descN2",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"nh3",labelKey:"conv.scenNH3",descKey:"conv.descNH3",charge:0,mult:1,xyz:(()=>{const o=Math.sqrt(.878983),r=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${o.toFixed(6)}  0.000000  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(o*r).toFixed(6)}  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(-o*r).toFixed(6)}  0.000000`].join(`
`)})()}],y=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","def2-SVP","def2-TZVP"],re=new Set(["cc-pVTZ","def2-TZVP"]);let k=O[0],p=[],m=!1,T=!1;const L=new A;let v=!1,P=0,z="HF";const h=document.getElementById("app");function b(){h.innerHTML=`
    <div class="opt-page">
      ${J("convergence")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${d("conv.molecule")}</h2>
          <div class="opt-scenario-grid" id="mol-grid"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${Z("theory-sel",z,"",_)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${m?"disabled":""}>
            ${m?d("conv.running"):d("conv.run")}
          </button>
          ${m?`<button id="stop-btn" class="opt-stop-btn">${d("conv.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-table"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!v&&!m?`<p class="opt-hint">${d("conv.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,se();const a=h.querySelector("#mol-grid"),t=document.createElement("div");t.className="opt-category-row";for(const o of O){const r=document.createElement("div");r.className="opt-scenario-card"+(o.id===k.id?" selected":""),r.innerHTML=`<strong>${d(o.labelKey)}</strong><span class="conv-desc">${d(o.descKey)}</span>`,r.addEventListener("click",()=>{m||(k=o,p=[],v=!1,b())}),t.appendChild(r)}a.appendChild(t),oe(a,{label:d("conv.molecule")}),h.querySelector("#nav-theme").addEventListener("click",()=>{Q(),b()}),h.querySelector("#nav-lang").addEventListener("click",()=>{W(),b()}),j(h,"theory-sel",m,o=>{z=o,p=[],v=!1,b()}),h.querySelector("#run-btn").addEventListener("click",()=>{m||ne()}),h.querySelector("#stop-btn")?.addEventListener("click",()=>{T=!0,L.stop()}),p.length>0&&(V(),B())}async function ne(){m=!0,T=!1,L.begin(),p=[],v=!1,b();const a=performance.now(),t=D(k.xyz),o=z!=="HF";for(let r=0;r<y.length&&!T;r++){const e=y[r];if(o&&re.has(e)){p.push({basis:e,nbasis:0,energy:NaN,timeMs:0,error:"skipped (DFT × TZ too slow)"});continue}ie(e,r,y.length);try{const{energy:i,numSpherical:s,timeMs:$}=await L.scf({basis:e,atoms:t,charge:k.charge,multiplicity:k.mult,theory:z});p.push({basis:e,nbasis:s,energy:i,timeMs:$}),V(),B()}catch(i){if(i instanceof U)break;const s=i instanceof Error?i.message:String(i);console.error(`Error computing ${e}:`,i),p.push({basis:e,nbasis:0,energy:NaN,timeMs:0,error:s})}}P=performance.now()-a,m=!1,v=!0,b()}function ie(a,t,o){const r=h.querySelector("#progress-area");if(!r)return;const e=(t/o*100).toFixed(0);r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${e}%"></div></div>
    <div class="opt-progress-text">${a}... (${t}/${o})</div>`}function B(){const a=h.querySelector("#result-table");if(!a||p.length===0)return;const t=p.filter(i=>isFinite(i.energy)),o=t.length>0?t[t.length-1]:null,r=v?` (${(P/1e3).toFixed(1)}s)`:"";let e=`<div class="opt-summary">
    <h3>${v?d("conv.done")+r:d("conv.running")}</h3>
    <table>
      <tr>
        <th>${d("conv.colBasis")}</th>
        <th style="text-align:right">M</th>
        <th style="text-align:right">${d("conv.colEnergy")}</th>
        <th style="text-align:right">${d("conv.colTime")}</th>
      </tr>`;for(const i of p){const s=o&&i.basis===o.basis,$=i.timeMs<1e3?`${i.timeMs.toFixed(0)} ms`:`${(i.timeMs/1e3).toFixed(1)} s`;i.error?e+=`<tr style="color:var(--color-error)">
        <td>${i.basis}</td>
        <td></td>
        <td colspan="2" style="font-size:0.7rem">${G(i.error)}</td>
      </tr>`:e+=`<tr${s?' style="font-weight:600"':""}>
        <td>${i.basis}</td>
        <td style="text-align:right">${i.nbasis}</td>
        <td style="text-align:right;font-family:monospace">${i.energy.toFixed(6)}</td>
        <td style="text-align:right">${$}</td>
      </tr>`}e+="</table></div>",a.innerHTML=e}function V(){const a=h.querySelector("#graph-container");if(!a||p.length===0)return;const t=ee(),o=520,r=360,e=80,i=24,s=36,$=44,u=o-e-i,x=r-s-$,g=p.filter(n=>isFinite(n.energy));if(g.length===0)return;const E=g.map(n=>n.energy),N=Math.min(...E),K=Math.max(...E),C=Math.max((K-N)*.15,.005),H=N-C,q=K+C,M=n=>e+n/(y.length-1)*u,F=n=>s+x-(n-H)/(q-H)*x;let l=`<svg width="${o}" height="${r}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o} ${r}" style="max-width:100%;">`;l+=`<rect x="${e}" y="${s}" width="${u}" height="${x}" fill="${t.surface}" rx="2"/>`;for(let n=0;n<=5;n++){const c=H+(q-H)*n/5,f=F(c);l+=`<line x1="${e}" y1="${f}" x2="${e+u}" y2="${f}" stroke="${t.grid}" stroke-width="0.5"/>`,l+=`<text x="${e-6}" y="${f+3}" text-anchor="end" font-size="9" fill="${t.dim}">${c.toFixed(4)}</text>`}l+=`<line x1="${e}" y1="${s}" x2="${e}" y2="${s+x}" stroke="${t.axis}" stroke-width="1"/>`,l+=`<line x1="${e}" y1="${s+x}" x2="${e+u}" y2="${s+x}" stroke="${t.axis}" stroke-width="1"/>`;for(let n=0;n<y.length;n++){const c=M(n);l+=`<line x1="${c}" y1="${s+x}" x2="${c}" y2="${s+x+4}" stroke="${t.axis}" stroke-width="1"/>`,l+=`<text x="${c}" y="${s+x+16}" text-anchor="middle" font-size="8.5" fill="${t.dim}">${y[n]}</text>`}const S=te()?"#00d4ff":"#0077cc";if(g.length>=2){let n="";for(let c=0;c<g.length;c++){const f=y.indexOf(g[c].basis),w=M(f),I=F(g[c].energy);n+=c===0?`M${w.toFixed(1)},${I.toFixed(1)}`:` L${w.toFixed(1)},${I.toFixed(1)}`}l+=`<path d="${n}" fill="none" stroke="${S}" stroke-width="2"/>`}for(const n of g){const c=y.indexOf(n.basis),f=M(c),w=F(n.energy);l+=`<circle cx="${f}" cy="${w}" r="4" fill="${S}"/>`,l+=`<text x="${f}" y="${w-8}" text-anchor="middle" font-size="8" fill="${t.dim}">${n.nbasis}</text>`}if(g.length>=2){const n=g[g.length-1].energy,c=F(n);l+=`<line x1="${e}" y1="${c}" x2="${e+u}" y2="${c}" stroke="${S}" stroke-width="0.8" stroke-dasharray="4,3" opacity="0.5"/>`}l+=`<text x="${e+u/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${t.titleSvg}">${d("conv.graphTitle")}</text>`,l+=`<text x="${e+u/2}" y="${r-4}" text-anchor="middle" font-size="10" fill="${t.dim}">${d("conv.xBasis")}</text>`,l+=`<text x="14" y="${s+x/2}" text-anchor="middle" font-size="10" fill="${t.dim}" transform="rotate(-90,14,${s+x/2})">${d("conv.yEnergy")}</text>`,l+="</svg>",a.innerHTML=l}let R=!1;function se(){if(R)return;R=!0;const a=document.createElement("style");a.textContent=`
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--color-bg);
      color: var(--color-text);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      min-height: 100vh;
    }
    .opt-page { max-width: 960px; margin: 0 auto; padding: 16px 20px; }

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
    .opt-category-row { display: flex; flex-wrap: wrap; gap: 5px; }
    .opt-scenario-card {
      padding: 5px 10px; border: 1px solid var(--color-border); border-radius: 6px;
      cursor: pointer; transition: all 0.15s; flex: 0 0 auto;
    }
    .opt-scenario-card:hover { background: var(--color-surface-alt); }
    .opt-scenario-card.selected {
      border-color: var(--color-accent); background: var(--color-surface-alt);
      box-shadow: 0 0 0 1px var(--color-accent);
    }
    .opt-scenario-card strong { display: block; font-size: 0.78rem; white-space: nowrap; }
    .conv-desc { display: block !important; font-size: 0.68rem; color: var(--color-text-dim); }

    .opt-run-btn {
      width: 100%; margin-top: 14px; padding: 10px; border: none; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer;
      background: var(--color-accent); color: var(--color-accent-on);
      transition: background 0.15s;
    }
    .opt-run-btn:hover:not([disabled]) { background: var(--color-accent-hover); }
    .opt-run-btn[disabled] { opacity: 0.6; cursor: not-allowed; }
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

    #graph-container { width: 100%; text-align: center; }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }

    @media (max-width: 700px) {
      .opt-content { flex-direction: column; }
      .opt-controls { flex: none; }
    }
  `,document.head.appendChild(a)}X();Y();b();
