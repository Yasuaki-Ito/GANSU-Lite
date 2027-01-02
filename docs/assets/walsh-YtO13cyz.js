import"./escapeHtml-CiLk01gp.js";import{p as $t}from"./parseXYZ-VAAom939.js";import{k as ft,l as mt,h as yt}from"./ri-ChJ5EYmn.js";import{a as ut,H as wt,w as bt,b as vt}from"./theoryControls-DsKcrfpx.js";import{i as kt,c as Mt,r as Et,t as $,a as zt,b as Ft,g as dt,d as _}from"./nav-Bui8dndb.js";import{e as St}from"./radioGroup-C7LT8iiA.js";function nt(r,o,l){const p=l*Math.PI/180/2,y=o*Math.sin(p),f=o*Math.cos(p);return`3
${r}H2
${r}  0.0  0.0  0.0
H  ${y.toFixed(6)}  0.0  ${f.toFixed(6)}
H  ${(-y).toFixed(6)}  0.0  ${f.toFixed(6)}`}const xt=[{id:"h2o",labelKey:"walsh.scenH2O",descKey:"walsh.descH2O",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:r=>nt("O",.96,r)},{id:"beh2",labelKey:"walsh.scenBeH2",descKey:"walsh.descBeH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:r=>nt("Be",1.334,r)},{id:"ch2",labelKey:"walsh.scenCH2",descKey:"walsh.descCH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:r=>nt("C",1.11,r)}];let R=xt[0],n=[],et=0,j=0,L=!1,st=!1,S=!1,pt=0,it="HF",z=0;const lt=new Map;async function Ct(r){const o=lt.get(r);if(o)return o;const l=`/GANSU-Lite/basis/${r.toLowerCase()}.gbs`,d=await fetch(l);if(!d.ok)throw new Error(`Failed to load basis set: ${r}`);const p=await d.text(),y=yt.fromGBS(p);return lt.set(r,y),y}const E=document.getElementById("app");function Y(){E.innerHTML=`
    <div class="opt-page">
      ${Et("walsh")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("walsh.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <div class="theory-row" style="margin:12px 0 8px;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${ut("theory-sel",it,"",wt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${L?"disabled":""}>
            ${L?$("walsh.running"):$("walsh.run")}
          </button>
          ${L?`<button id="stop-btn" class="opt-stop-btn">${$("walsh.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!S&&!L?`<p class="opt-hint">${$("walsh.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
        </div>
      </div>
    </div>`,It();const r=E.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const l of xt){const d=document.createElement("div");d.className="opt-scenario-card"+(l.id===R.id?" selected":""),d.innerHTML=`<strong>${$(l.labelKey)}</strong><span class="conv-desc">${$(l.descKey)}</span>`,d.addEventListener("click",()=>{L||(R=l,n=[],S=!1,Y())}),o.appendChild(d)}r.appendChild(o),St(r,{label:$("walsh.molecule")}),E.querySelector("#nav-theme").addEventListener("click",()=>{zt(),Y()}),E.querySelector("#nav-lang").addEventListener("click",()=>{Ft(),Y()}),bt(E,"theory-sel",L,l=>{it=l,n=[],S=!1,Y()}),E.querySelector("#run-btn").addEventListener("click",()=>{L||Ht()}),E.querySelector("#stop-btn")?.addEventListener("click",()=>{st=!0}),n.length>0&&(at(),Tt(),S&&(qt(),ht()))}async function Ht(){L=!0,st=!1,n=[],S=!1,et=0,j=0,Y();const r=R,o=performance.now(),l=await Ct("STO-3G"),d=(r.angleMax-r.angleMin)/(r.steps-1);for(let p=0;p<r.steps&&!st;p++){const y=r.angleMin+p*d;Lt(y,p,r.steps);try{const f=r.buildXYZ(y),T=$t(f),i=ft(T,r.charge,r.mult),h=new mt(T,l,r.charge,i);p===0&&(j=h.numBasis,et=h.numAlphaSpins);const g=await vt(h,l,it),O=await g.solve({eriBackend:"js"}),w=Array.from(g.orbitalEnergies);n.push({angle:y,orbitalEnergies:w,totalEnergy:O}),at()}catch(f){console.error(`Error at angle ${y}°:`,f)}await new Promise(f=>setTimeout(f,0))}pt=performance.now()-o,L=!1,S=!0,Y()}function Lt(r,o,l){const d=E.querySelector("#progress-area");if(!d)return;const p=(o/l*100).toFixed(0);d.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${p}%"></div></div>
    <div class="opt-progress-text">${r.toFixed(0)}° (${o+1}/${l})</div>`}function Tt(){const r=E.querySelector("#summary-area");if(!r||n.length===0)return;let o=0;for(let f=1;f<n.length;f++)n[f].totalEnergy<n[o].totalEnergy&&(o=f);const l=j-R.nCore,d=et-R.nCore,p=(pt/1e3).toFixed(1);let y=`<div class="opt-summary">
    <h3>${S?$("walsh.done"):$("walsh.running")}</h3>
    <table>
      <tr><td style="color:var(--color-text-dim)">${$("walsh.basis")}</td><td>STO-3G (M=${j})</td></tr>
      <tr><td style="color:var(--color-text-dim)">${$("walsh.nOcc")}</td><td>${d} / ${l}</td></tr>
      <tr><td style="color:var(--color-text-dim)">${$("walsh.minAngle")}</td><td>${n[o].angle.toFixed(1)}°</td></tr>
      <tr><td style="color:var(--color-text-dim)">${$("walsh.minEnergy")}</td><td style="font-family:monospace">${n[o].totalEnergy.toFixed(6)} Eh</td></tr>
      ${S?`<tr><td style="color:var(--color-text-dim)">${$("walsh.time")}</td><td>${p}s</td></tr>`:""}
    </table>
  </div>`;r.innerHTML=y}const Ot=["#d62728","#1f77b4","#2ca02c","#9467bd","#ff7f0e","#8c564b","#e377c2","#17becf","#bcbd22","#7f7f7f"],Bt=["#ff6b6b","#4dabf7","#51cf66","#cc5de8","#ffa94d","#d4a373","#f783ac","#38d9f5","#d9e363","#adb5bd"];function at(){const r=E.querySelector("#graph-container");if(!r||n.length===0)return;const o=dt(),l=_()?Bt:Ot,d=R,p=d.nCore,y=j,f=560,T=380,i=72,h=52,g=36,O=44,w=f-i-h,b=T-g-O,X=[];for(const t of n)for(let s=p;s<t.orbitalEnergies.length;s++)X.push(t.orbitalEnergies[s]);if(X.length===0)return;const D=Math.min(...X),P=Math.max(...X),N=Math.max((P-D)*.08,.05),K=D-N,H=P+N,M=t=>i+(t-d.angleMin)/(d.angleMax-d.angleMin)*w,F=t=>g+b-(t-K)/(H-K)*b;let e=`<svg width="${f}" height="${T}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f} ${T}" style="max-width:100%;">`;e+=`<rect x="${i}" y="${g}" width="${w}" height="${b}" fill="${o.surface}" rx="2"/>`;for(let t=0;t<=5;t++){const s=K+(H-K)*t/5,a=F(s);e+=`<line x1="${i}" y1="${a}" x2="${i+w}" y2="${a}" stroke="${o.grid}" stroke-width="0.5"/>`,e+=`<text x="${i-6}" y="${a+3}" text-anchor="end" font-size="9" fill="${o.dim}">${s.toFixed(2)}</text>`}for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),a=M(s);e+=`<line x1="${a}" y1="${g}" x2="${a}" y2="${g+b}" stroke="${o.grid}" stroke-width="0.3"/>`,e+=`<line x1="${a}" y1="${g+b}" x2="${a}" y2="${g+b+4}" stroke="${o.axis}" stroke-width="1"/>`,e+=`<text x="${a}" y="${g+b+16}" text-anchor="middle" font-size="9" fill="${o.dim}">${s}°</text>`}e+=`<line x1="${i}" y1="${g}" x2="${i}" y2="${g+b}" stroke="${o.axis}" stroke-width="1"/>`,e+=`<line x1="${i}" y1="${g+b}" x2="${i+w}" y2="${g+b}" stroke="${o.axis}" stroke-width="1"/>`;for(let t=p;t<y;t++){const s=t-p,a=t<et,u=l[s%l.length],ot=a?2:1.2,rt=a?"":' stroke-dasharray="6,3"';let Z="";for(let C=0;C<n.length;C++){if(t>=n[C].orbitalEnergies.length)continue;const Q=M(n[C].angle),tt=F(n[C].orbitalEnergies[t]);Z+=C===0?`M${Q.toFixed(1)},${tt.toFixed(1)}`:` L${Q.toFixed(1)},${tt.toFixed(1)}`}if(Z&&(e+=`<path d="${Z}" fill="none" stroke="${u}" stroke-width="${ot}"${rt}/>`),n.length>0){const C=n[n.length-1];if(t<C.orbitalEnergies.length){const Q=M(C.angle)+4,tt=F(C.orbitalEnergies[t])+3,gt=a?`${s+1}`:`${s+1}*`;e+=`<text x="${Q}" y="${tt}" font-size="8" fill="${u}" font-weight="${a?"600":"400"}">${gt}</text>`}}}const c=g+10;if(e+=`<line x1="${i+8}" y1="${c}" x2="${i+28}" y2="${c}" stroke="${o.dim}" stroke-width="2"/>`,e+=`<text x="${i+32}" y="${c+3}" font-size="7.5" fill="${o.dim}">${$("walsh.occupied")}</text>`,e+=`<line x1="${i+8}" y1="${c+14}" x2="${i+28}" y2="${c+14}" stroke="${o.dim}" stroke-width="1.2" stroke-dasharray="6,3"/>`,e+=`<text x="${i+32}" y="${c+17}" font-size="7.5" fill="${o.dim}">${$("walsh.virtual")}</text>`,S&&z>=0&&z<n.length){const t=n[z],s=M(t.angle),a=_()?"#ffd700":"#cc8800";e+=`<line x1="${s}" y1="${g}" x2="${s}" y2="${g+b}" stroke="${a}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(let u=p;u<y;u++){if(u>=t.orbitalEnergies.length)continue;const ot=u-p,rt=l[ot%l.length],Z=F(t.orbitalEnergies[u]);e+=`<circle cx="${s}" cy="${Z}" r="4.5" fill="${rt}" stroke="#fff" stroke-width="1"/>`}}e+=`<text x="${i+w/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${$("walsh.graphTitle")}</text>`,e+=`<text x="${i+w/2}" y="${T-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${$("walsh.xAngle")}</text>`,e+=`<text x="14" y="${g+b/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${g+b/2})">${$("walsh.yOrbEnergy")}</text>`,e+="</svg>";const m=140,x=16,k=m-x-36,q=n.map(t=>t.totalEnergy),U=Math.min(...q),W=Math.max(...q),G=Math.max((W-U)*.15,.002),A=U-G,J=W+G,I=t=>x+k-(t-A)/(J-A)*k;let v=`<svg width="${f}" height="${m}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f} ${m}" style="max-width:100%;margin-top:8px;">`;v+=`<rect x="${i}" y="${x}" width="${w}" height="${k}" fill="${o.surface}" rx="2"/>`;for(let t=0;t<=3;t++){const s=A+(J-A)*t/3,a=I(s);v+=`<line x1="${i}" y1="${a}" x2="${i+w}" y2="${a}" stroke="${o.grid}" stroke-width="0.5"/>`,v+=`<text x="${i-6}" y="${a+3}" text-anchor="end" font-size="8" fill="${o.dim}">${s.toFixed(4)}</text>`}v+=`<line x1="${i}" y1="${x}" x2="${i}" y2="${x+k}" stroke="${o.axis}" stroke-width="1"/>`,v+=`<line x1="${i}" y1="${x+k}" x2="${i+w}" y2="${x+k}" stroke="${o.axis}" stroke-width="1"/>`;for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),a=M(s);v+=`<line x1="${a}" y1="${x+k}" x2="${a}" y2="${x+k+4}" stroke="${o.axis}" stroke-width="1"/>`,v+=`<text x="${a}" y="${x+k+14}" text-anchor="middle" font-size="8" fill="${o.dim}">${s}°</text>`}const V=_()?"#00d4ff":"#0077cc";if(n.length>=2){let t="";for(let s=0;s<n.length;s++){const a=M(n[s].angle),u=I(n[s].totalEnergy);t+=s===0?`M${a.toFixed(1)},${u.toFixed(1)}`:` L${a.toFixed(1)},${u.toFixed(1)}`}v+=`<path d="${t}" fill="none" stroke="${V}" stroke-width="2"/>`}for(const t of n)v+=`<circle cx="${M(t.angle).toFixed(1)}" cy="${I(t.totalEnergy).toFixed(1)}" r="2.5" fill="${V}"/>`;if(n.length>0){let t=0;for(let u=1;u<n.length;u++)n[u].totalEnergy<n[t].totalEnergy&&(t=u);const s=M(n[t].angle),a=I(n[t].totalEnergy);v+=`<circle cx="${s}" cy="${a}" r="5" fill="none" stroke="${V}" stroke-width="1.5"/>`,v+=`<text x="${s}" y="${a-8}" text-anchor="middle" font-size="8" fill="${V}">${n[t].angle.toFixed(0)}°</text>`}if(S&&z>=0&&z<n.length){const t=n[z],s=M(t.angle),a=I(t.totalEnergy),u=_()?"#ffd700":"#cc8800";v+=`<line x1="${s}" y1="${x}" x2="${s}" y2="${x+k}" stroke="${u}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`,v+=`<circle cx="${s}" cy="${a}" r="5" fill="${V}" stroke="${u}" stroke-width="2"/>`}v+=`<text x="${i+w/2}" y="10" text-anchor="middle" font-size="10" font-weight="600" fill="${o.titleSvg}">${$("walsh.totalEnergy")}</text>`,v+=`<text x="${i+w/2}" y="${m-2}" text-anchor="middle" font-size="9" fill="${o.dim}">${$("walsh.xAngle")}</text>`,v+=`<text x="14" y="${x+k/2}" text-anchor="middle" font-size="9" fill="${o.dim}" transform="rotate(-90,14,${x+k/2})">${$("walsh.yTotalEnergy")}</text>`,v+="</svg>",r.innerHTML=e+v}function qt(){const r=E.querySelector("#slider-area");!r||n.length===0||(z>=n.length&&(z=0),r.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="angle-slider" min="0" max="${n.length-1}" value="${z}" />
      <div class="walsh-slider-label">${n[z].angle.toFixed(0)}°</div>
    </div>`,E.querySelector("#angle-slider")?.addEventListener("input",o=>{z=parseInt(o.target.value);const l=E.querySelector(".walsh-slider-label");l&&(l.textContent=`${n[z].angle.toFixed(0)}°`),at(),ht()}))}const At={H:"#999",Be:"#6C0",C:"#555",O:"#F22"};function ht(){const r=E.querySelector("#mol-vis");if(!r||!S||n.length===0)return;const o=dt(),l=R,d=n[z].angle,p=220,y=180,f=30,i=l.buildXYZ(d).split(`
`),h=[];for(let e=2;e<i.length;e++){const c=i[e].trim().split(/\s+/);c.length>=4&&h.push({sym:c[0],x:parseFloat(c[1]),z:parseFloat(c[3])})}let g=0,O=0,w=0,b=0;for(const e of[l.angleMin,l.angleMax]){const m=l.buildXYZ(e).split(`
`);for(let x=2;x<m.length;x++){const B=m[x].trim().split(/\s+/),k=parseFloat(B[1]),q=parseFloat(B[3]);g=Math.min(g,k),O=Math.max(O,k),w=Math.min(w,q),b=Math.max(b,q)}}const X=O-g||.01,D=b-w||.01,P=Math.min((p-2*f)/X,(y-2*f)/D),N=(g+O)/2,K=(w+b)/2,H=e=>p/2+(e-N)*P,M=e=>y/2-(e-K)*P;let F=`<svg width="${p}" height="${y}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} ${y}" style="max-width:100%;">`;for(let e=0;e<h.length;e++)for(let c=e+1;c<h.length;c++){const m=h[c].x-h[e].x,x=h[c].z-h[e].z;Math.sqrt(m*m+x*x)<2.5&&(F+=`<line x1="${H(h[e].x)}" y1="${M(h[e].z)}" x2="${H(h[c].x)}" y2="${M(h[c].z)}" stroke="${o.grid}" stroke-width="4" stroke-linecap="round"/>`)}for(const e of h){const c=H(e.x),m=M(e.z),x=e.sym==="H"?14:18;F+=`<circle cx="${c}" cy="${m}" r="${x}" fill="${At[e.sym]||"#888"}" stroke="${o.axis}" stroke-width="1.5"/>`,F+=`<text x="${c}" y="${m+4}" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">${e.sym}</text>`}if(h.length>=3){const e=H(h[0].x),c=M(h[0].z),m=28,x=Math.atan2(M(h[1].z)-c,H(h[1].x)-e),B=Math.atan2(M(h[2].z)-c,H(h[2].x)-e),k=e+m*Math.cos(x),q=c+m*Math.sin(x),U=e+m*Math.cos(B),W=c+m*Math.sin(B),G=_()?"#ffd700":"#cc8800";F+=`<path d="M ${k.toFixed(1)} ${q.toFixed(1)} A ${m} ${m} 0 0 0 ${U.toFixed(1)} ${W.toFixed(1)}" fill="none" stroke="${G}" stroke-width="1.5"/>`;const A=(x+B)/2,J=e+(m+14)*Math.cos(A),I=c+(m+14)*Math.sin(A);F+=`<text x="${J.toFixed(1)}" y="${I.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${G}">${d.toFixed(0)}°</text>`}F+="</svg>",r.innerHTML=F}let ct=!1;function It(){if(ct)return;ct=!0;const r=document.createElement("style");r.textContent=`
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
    #mol-vis { width: 100%; text-align: center; }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }

    .walsh-slider {
      width: 100%; max-width: 560px; margin: 8px auto 0;
      display: flex; align-items: center; gap: 10px;
    }
    .walsh-slider input[type=range] { flex: 1; cursor: pointer; }
    .walsh-slider-label {
      font-size: 0.85rem; font-weight: 600; min-width: 40px; text-align: center;
      color: var(--color-text);
    }

    @media (max-width: 700px) {
      .opt-content { flex-direction: column; }
      .opt-controls { flex: none; }
    }
  `,document.head.appendChild(r)}kt();Mt();Y();
