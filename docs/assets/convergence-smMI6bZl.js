import{e as B}from"./escapeHtml-BriGDL7_.js";import{i as G}from"./pageStyles-f51D9732.js";import{p as Z}from"./parseXYZ-BkGWEbVf.js";import{a as D,H as _,w as A,P as j,C as X}from"./pageCalculator-D9ijnolj.js";import{i as Y,d as U,r as J,t as c,f as Q,b as W,c as ee,g as te,h as ne}from"./nav-C484Wxoo.js";import"./hessian-DcDS26yy.js";const O=[{id:"h2",labelKey:"conv.scenH2",descKey:"conv.descH2",charge:0,mult:1,xyz:`2
H2
H  0.0  0.0  0.0
H  0.0  0.0  0.740000`},{id:"hf",labelKey:"conv.scenHF",descKey:"conv.descHF",charge:0,mult:1,xyz:`2
HF
H  0.0  0.0  0.0
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"conv.scenH2O",descKey:"conv.descH2O",charge:0,mult:1,xyz:(()=>{const t=104*Math.PI/180,n=t/2,s=.96*Math.sin(n),e=.96*Math.cos(n);return`3
H2O
O  0.0  0.0  0.0
H  ${s.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-s).toFixed(6)}  0.0  ${e.toFixed(6)}`})()},{id:"lih",labelKey:"conv.scenLiH",descKey:"conv.descLiH",charge:0,mult:1,xyz:`2
LiH
Li  0.0  0.0  0.0
H   0.0  0.0  1.596000`},{id:"n2",labelKey:"conv.scenN2",descKey:"conv.descN2",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"nh3",labelKey:"conv.scenNH3",descKey:"conv.descNH3",charge:0,mult:1,xyz:(()=>{const n=Math.sqrt(.878983),s=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${n.toFixed(6)}  0.000000  0.000000`,`H   ${(-n/2).toFixed(6)}  ${(n*s).toFixed(6)}  0.000000`,`H   ${(-n/2).toFixed(6)}  ${(-n*s).toFixed(6)}  0.000000`].join(`
`)})()}],m=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","def2-SVP","def2-TZVP"],se=new Set(["cc-pVTZ","def2-TZVP"]);let w=O[0],h=[],x=!1,k=!1;const E=new j;let u=!1,R=0,S="HF";const y=document.getElementById("app");function v(){y.innerHTML=`
    <div class="opt-page">
      ${J("convergence")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${c("conv.molecule")}</h2>
          <div class="opt-scenario-grid" id="mol-grid"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${c("common.theory")}:</label>${D("theory-sel",S,"",_)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${x?"disabled":""}>
            ${x?c("conv.running"):c("conv.run")}
          </button>
          ${x?`<button id="stop-btn" class="opt-stop-btn">${c("conv.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-table"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!u&&!x?`<p class="opt-hint">${c("conv.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,re();const d=y.querySelector("#mol-grid"),t=document.createElement("div");t.className="opt-category-row";for(const n of O){const s=document.createElement("div");s.className="opt-scenario-card"+(n.id===w.id?" selected":""),s.innerHTML=`<strong>${c(n.labelKey)}</strong><span class="conv-desc">${c(n.descKey)}</span>`,s.addEventListener("click",()=>{x||(w=n,h=[],u=!1,v())}),t.appendChild(s)}d.appendChild(t),Q(d,{label:c("conv.molecule")}),y.querySelector("#nav-theme").addEventListener("click",()=>{W(),v()}),y.querySelector("#nav-lang").addEventListener("click",()=>{ee(),v()}),A(y,"theory-sel",x,n=>{S=n,h=[],u=!1,v()}),y.querySelector("#run-btn").addEventListener("click",()=>{x||oe()}),y.querySelector("#stop-btn")?.addEventListener("click",()=>{k=!0,E.stop()}),h.length>0&&(V(),I())}async function oe(){x=!0,k=!1,E.begin(),h=[],u=!1,v();const d=performance.now(),t=Z(w.xyz),n=S!=="HF";for(let s=0;s<m.length&&!k;s++){const e=m[s];if(n&&se.has(e)){h.push({basis:e,nbasis:0,energy:NaN,timeMs:0,error:"conv.skippedTZ"});continue}ie(e,s,m.length);try{const{energy:i,numSpherical:r,timeMs:b}=await E.scf({basis:e,atoms:t,charge:w.charge,multiplicity:w.mult,theory:S});h.push({basis:e,nbasis:r,energy:i,timeMs:b}),V(),I()}catch(i){if(i instanceof X)break;const r=i instanceof Error?i.message:String(i);console.error(`Error computing ${e}:`,i),h.push({basis:e,nbasis:0,energy:NaN,timeMs:0,error:r})}}R=performance.now()-d,x=!1,u=!0,v()}function ie(d,t,n){const s=y.querySelector("#progress-area");if(!s)return;const e=(t/n*100).toFixed(0);s.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${e}%"></div></div>
    <div class="opt-progress-text">${d}... (${t}/${n})</div>`}function I(){const d=y.querySelector("#result-table");if(!d||h.length===0)return;const t=h.filter(i=>isFinite(i.energy)),n=t.length>0?t[t.length-1]:null,s=u?` (${(R/1e3).toFixed(1)}s)`:"";let e=`<div class="opt-summary">
    <h3>${u?c("conv.done")+s:c("conv.running")}</h3>
    <table>
      <tr>
        <th>${c("conv.colBasis")}</th>
        <th style="text-align:right">M</th>
        <th style="text-align:right">${c("conv.colEnergy")}</th>
        <th style="text-align:right">${c("conv.colTime")}</th>
      </tr>`;for(const i of h){const r=n&&i.basis===n.basis,b=i.timeMs<1e3?`${i.timeMs.toFixed(0)} ms`:`${(i.timeMs/1e3).toFixed(1)} s`;i.error?e+=`<tr style="color:var(--color-error)">
        <td>${i.basis}</td>
        <td></td>
        <td colspan="2" style="font-size:0.7rem">${B(c(i.error))}</td>
      </tr>`:e+=`<tr${r?' style="font-weight:600"':""}>
        <td>${i.basis}</td>
        <td style="text-align:right">${i.nbasis}</td>
        <td style="text-align:right;font-family:monospace">${i.energy.toFixed(6)}</td>
        <td style="text-align:right">${b}</td>
      </tr>`}e+="</table></div>",d.innerHTML=e}function V(){const d=y.querySelector("#graph-container");if(!d||h.length===0)return;const t=te(),n=520,s=360,e=80,i=24,r=36,b=44,f=n-e-i,$=s-r-b,g=h.filter(o=>isFinite(o.energy));if(g.length===0)return;const N=g.map(o=>o.energy),z=Math.min(...N),K=Math.max(...N),q=Math.max((K-z)*.15,.005),F=z-q,C=K+q,T=o=>e+o/(m.length-1)*f,M=o=>r+$-(o-F)/(C-F)*$;let a=`<svg width="${n}" height="${s}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${s}" style="max-width:100%;">`;a+=`<rect x="${e}" y="${r}" width="${f}" height="${$}" fill="${t.surface}" rx="2"/>`;for(let o=0;o<=5;o++){const l=F+(C-F)*o/5,p=M(l);a+=`<line x1="${e}" y1="${p}" x2="${e+f}" y2="${p}" stroke="${t.grid}" stroke-width="0.5"/>`,a+=`<text x="${e-6}" y="${p+3}" text-anchor="end" font-size="9" fill="${t.dim}">${l.toFixed(4)}</text>`}a+=`<line x1="${e}" y1="${r}" x2="${e}" y2="${r+$}" stroke="${t.axis}" stroke-width="1"/>`,a+=`<line x1="${e}" y1="${r+$}" x2="${e+f}" y2="${r+$}" stroke="${t.axis}" stroke-width="1"/>`;for(let o=0;o<m.length;o++){const l=T(o);a+=`<line x1="${l}" y1="${r+$}" x2="${l}" y2="${r+$+4}" stroke="${t.axis}" stroke-width="1"/>`,a+=`<text x="${l}" y="${r+$+16}" text-anchor="middle" font-size="8.5" fill="${t.dim}">${m[o]}</text>`}const L=ne()?"#00d4ff":"#0077cc";if(g.length>=2){let o="";for(let l=0;l<g.length;l++){const p=m.indexOf(g[l].basis),H=T(p),P=M(g[l].energy);o+=l===0?`M${H.toFixed(1)},${P.toFixed(1)}`:` L${H.toFixed(1)},${P.toFixed(1)}`}a+=`<path d="${o}" fill="none" stroke="${L}" stroke-width="2"/>`}for(const o of g){const l=m.indexOf(o.basis),p=T(l),H=M(o.energy);a+=`<circle cx="${p}" cy="${H}" r="4" fill="${L}"/>`,a+=`<text x="${p}" y="${H-8}" text-anchor="middle" font-size="8" fill="${t.dim}">${o.nbasis}</text>`}if(g.length>=2){const o=g[g.length-1].energy,l=M(o);a+=`<line x1="${e}" y1="${l}" x2="${e+f}" y2="${l}" stroke="${L}" stroke-width="0.8" stroke-dasharray="4,3" opacity="0.5"/>`}a+=`<text x="${e+f/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${t.titleSvg}">${c("conv.graphTitle")}</text>`,a+=`<text x="${e+f/2}" y="${s-4}" text-anchor="middle" font-size="10" fill="${t.dim}">${c("conv.xBasis")}</text>`,a+=`<text x="14" y="${r+$/2}" text-anchor="middle" font-size="10" fill="${t.dim}" transform="rotate(-90,14,${r+$/2})">${c("conv.yEnergy")}</text>`,a+="</svg>",d.innerHTML=a}function re(){G("wide",`

  `)}Y();U();v();
