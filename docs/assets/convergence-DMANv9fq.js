import{e as V}from"./escapeHtml-CiLk01gp.js";import{p as A}from"./parseXYZ-VAAom939.js";import{k as D,l as Z,h as j}from"./ri-ChJ5EYmn.js";import{a as _,H as U,w as X,b as Y}from"./theoryControls-DsKcrfpx.js";import{i as J,c as Q,r as W,t as d,a as ee,b as te,g as oe,d as re}from"./nav-Bui8dndb.js";import{e as ne}from"./radioGroup-C7LT8iiA.js";const O=[{id:"h2",labelKey:"conv.scenH2",descKey:"conv.descH2",charge:0,mult:1,xyz:`2
H2
H  0.0  0.0  0.0
H  0.0  0.0  0.740000`},{id:"hf",labelKey:"conv.scenHF",descKey:"conv.descHF",charge:0,mult:1,xyz:`2
HF
H  0.0  0.0  0.0
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"conv.scenH2O",descKey:"conv.descH2O",charge:0,mult:1,xyz:(()=>{const e=104*Math.PI/180,o=e/2,r=.96*Math.sin(o),t=.96*Math.cos(o);return`3
H2O
O  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${t.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${t.toFixed(6)}`})()},{id:"lih",labelKey:"conv.scenLiH",descKey:"conv.descLiH",charge:0,mult:1,xyz:`2
LiH
Li  0.0  0.0  0.0
H   0.0  0.0  1.596000`},{id:"n2",labelKey:"conv.scenN2",descKey:"conv.descN2",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"nh3",labelKey:"conv.scenNH3",descKey:"conv.descNH3",charge:0,mult:1,xyz:(()=>{const o=Math.sqrt(.878983),r=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${o.toFixed(6)}  0.000000  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(o*r).toFixed(6)}  0.000000`,`H   ${(-o/2).toFixed(6)}  ${(-o*r).toFixed(6)}  0.000000`].join(`
`)})()}],b=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","def2-SVP","def2-TZVP"],se=new Set(["cc-pVTZ","def2-TZVP"]);let w=O[0],g=[],f=!1,L=!1,$=!1,R=0,S="HF";const q=new Map;async function ie(a){const e=q.get(a);if(e)return e;const o=`/GANSU-Lite/basis/${a.toLowerCase()}.gbs`,r=await fetch(o);if(!r.ok)throw new Error(`Failed to load basis set: ${a}`);const t=await r.text(),n=j.fromGBS(t);return q.set(a,n),n}const m=document.getElementById("app");function v(){m.innerHTML=`
    <div class="opt-page">
      ${W("convergence")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${d("conv.molecule")}</h2>
          <div class="opt-scenario-grid" id="mol-grid"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${_("theory-sel",S,"",U)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${f?"disabled":""}>
            ${f?d("conv.running"):d("conv.run")}
          </button>
          ${f?`<button id="stop-btn" class="opt-stop-btn">${d("conv.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-table"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!$&&!f?`<p class="opt-hint">${d("conv.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,le();const a=m.querySelector("#mol-grid"),e=document.createElement("div");e.className="opt-category-row";for(const o of O){const r=document.createElement("div");r.className="opt-scenario-card"+(o.id===w.id?" selected":""),r.innerHTML=`<strong>${d(o.labelKey)}</strong><span class="conv-desc">${d(o.descKey)}</span>`,r.addEventListener("click",()=>{f||(w=o,g=[],$=!1,v())}),e.appendChild(r)}a.appendChild(e),ne(a,{label:d("conv.molecule")}),m.querySelector("#nav-theme").addEventListener("click",()=>{ee(),v()}),m.querySelector("#nav-lang").addEventListener("click",()=>{te(),v()}),X(m,"theory-sel",f,o=>{S=o,g=[],$=!1,v()}),m.querySelector("#run-btn").addEventListener("click",()=>{f||ae()}),m.querySelector("#stop-btn")?.addEventListener("click",()=>{L=!0}),g.length>0&&(P(),G())}async function ae(){f=!0,L=!1,g=[],$=!1,v();const a=performance.now(),e=A(w.xyz),o=D(e,w.charge,w.mult),r=S!=="HF";for(let t=0;t<b.length&&!L;t++){const n=b[t];if(r&&se.has(n)){g.push({basis:n,nbasis:0,energy:NaN,timeMs:0,error:"skipped (DFT × TZ too slow)"});continue}ce(n,t,b.length);try{const i=performance.now(),y=await ie(n),h=new Z(e,y,w.charge,o),x=await(await Y(h,y,S)).solve({eriBackend:"js"}),H=performance.now()-i;g.push({basis:n,nbasis:h.numSpherical,energy:x,timeMs:H}),P(),G()}catch(i){const y=i instanceof Error?i.message:String(i);console.error(`Error computing ${n}:`,i),g.push({basis:n,nbasis:0,energy:NaN,timeMs:0,error:y})}await new Promise(i=>setTimeout(i,0))}R=performance.now()-a,f=!1,$=!0,v()}function ce(a,e,o){const r=m.querySelector("#progress-area");if(!r)return;const t=(e/o*100).toFixed(0);r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${t}%"></div></div>
    <div class="opt-progress-text">${a}... (${e}/${o})</div>`}function G(){const a=m.querySelector("#result-table");if(!a||g.length===0)return;const e=g.filter(n=>isFinite(n.energy)),o=e.length>0?e[e.length-1]:null,r=$?` (${(R/1e3).toFixed(1)}s)`:"";let t=`<div class="opt-summary">
    <h3>${$?d("conv.done")+r:d("conv.running")}</h3>
    <table>
      <tr>
        <th>${d("conv.colBasis")}</th>
        <th style="text-align:right">M</th>
        <th style="text-align:right">${d("conv.colEnergy")}</th>
        <th style="text-align:right">${d("conv.colTime")}</th>
      </tr>`;for(const n of g){const i=o&&n.basis===o.basis,y=n.timeMs<1e3?`${n.timeMs.toFixed(0)} ms`:`${(n.timeMs/1e3).toFixed(1)} s`;n.error?t+=`<tr style="color:var(--color-error)">
        <td>${n.basis}</td>
        <td></td>
        <td colspan="2" style="font-size:0.7rem">${V(n.error)}</td>
      </tr>`:t+=`<tr${i?' style="font-weight:600"':""}>
        <td>${n.basis}</td>
        <td style="text-align:right">${n.nbasis}</td>
        <td style="text-align:right;font-family:monospace">${n.energy.toFixed(6)}</td>
        <td style="text-align:right">${y}</td>
      </tr>`}t+="</table></div>",a.innerHTML=t}function P(){const a=m.querySelector("#graph-container");if(!a||g.length===0)return;const e=oe(),o=520,r=360,t=80,n=24,i=36,y=44,h=o-t-n,p=r-i-y,x=g.filter(s=>isFinite(s.energy));if(x.length===0)return;const H=x.map(s=>s.energy),E=Math.min(...H),N=Math.max(...H),K=Math.max((N-E)*.15,.005),F=E-K,B=N+K,z=s=>t+s/(b.length-1)*h,T=s=>i+p-(s-F)/(B-F)*p;let l=`<svg width="${o}" height="${r}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o} ${r}" style="max-width:100%;">`;l+=`<rect x="${t}" y="${i}" width="${h}" height="${p}" fill="${e.surface}" rx="2"/>`;for(let s=0;s<=5;s++){const c=F+(B-F)*s/5,u=T(c);l+=`<line x1="${t}" y1="${u}" x2="${t+h}" y2="${u}" stroke="${e.grid}" stroke-width="0.5"/>`,l+=`<text x="${t-6}" y="${u+3}" text-anchor="end" font-size="9" fill="${e.dim}">${c.toFixed(4)}</text>`}l+=`<line x1="${t}" y1="${i}" x2="${t}" y2="${i+p}" stroke="${e.axis}" stroke-width="1"/>`,l+=`<line x1="${t}" y1="${i+p}" x2="${t+h}" y2="${i+p}" stroke="${e.axis}" stroke-width="1"/>`;for(let s=0;s<b.length;s++){const c=z(s);l+=`<line x1="${c}" y1="${i+p}" x2="${c}" y2="${i+p+4}" stroke="${e.axis}" stroke-width="1"/>`,l+=`<text x="${c}" y="${i+p+16}" text-anchor="middle" font-size="8.5" fill="${e.dim}">${b[s]}</text>`}const M=re()?"#00d4ff":"#0077cc";if(x.length>=2){let s="";for(let c=0;c<x.length;c++){const u=b.indexOf(x[c].basis),k=z(u),C=T(x[c].energy);s+=c===0?`M${k.toFixed(1)},${C.toFixed(1)}`:` L${k.toFixed(1)},${C.toFixed(1)}`}l+=`<path d="${s}" fill="none" stroke="${M}" stroke-width="2"/>`}for(const s of x){const c=b.indexOf(s.basis),u=z(c),k=T(s.energy);l+=`<circle cx="${u}" cy="${k}" r="4" fill="${M}"/>`,l+=`<text x="${u}" y="${k-8}" text-anchor="middle" font-size="8" fill="${e.dim}">${s.nbasis}</text>`}if(x.length>=2){const s=x[x.length-1].energy,c=T(s);l+=`<line x1="${t}" y1="${c}" x2="${t+h}" y2="${c}" stroke="${M}" stroke-width="0.8" stroke-dasharray="4,3" opacity="0.5"/>`}l+=`<text x="${t+h/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${e.titleSvg}">${d("conv.graphTitle")}</text>`,l+=`<text x="${t+h/2}" y="${r-4}" text-anchor="middle" font-size="10" fill="${e.dim}">${d("conv.xBasis")}</text>`,l+=`<text x="14" y="${i+p/2}" text-anchor="middle" font-size="10" fill="${e.dim}" transform="rotate(-90,14,${i+p/2})">${d("conv.yEnergy")}</text>`,l+="</svg>",a.innerHTML=l}let I=!1;function le(){if(I)return;I=!0;const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a)}J();Q();v();
