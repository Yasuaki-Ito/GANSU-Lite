import"./escapeHtml-CiLk01gp.js";import{p as $t}from"./parseXYZ-BdNzjV6k.js";import{a as ft,H as mt,w as yt,P as ut,C as bt}from"./pageCalculator-U2Cm-FMh.js";import{i as wt,c as vt,r as kt,t as p,a as Mt,b as zt,g as dt,d as j}from"./nav-Bui8dndb.js";import{e as Et}from"./radioGroup-C7LT8iiA.js";import"./hessian-ePy5z12N.js";function nt(n,o,l){const h=l*Math.PI/180/2,w=o*Math.sin(h),y=o*Math.cos(h);return`3
${n}H2
${n}  0.0  0.0  0.0
H  ${w.toFixed(6)}  0.0  ${y.toFixed(6)}
H  ${(-w).toFixed(6)}  0.0  ${y.toFixed(6)}`}const xt=[{id:"h2o",labelKey:"walsh.scenH2O",descKey:"walsh.descH2O",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:n=>nt("O",.96,n)},{id:"beh2",labelKey:"walsh.scenBeH2",descKey:"walsh.descBeH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:n=>nt("Be",1.334,n)},{id:"ch2",labelKey:"walsh.scenCH2",descKey:"walsh.descCH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:n=>nt("C",1.11,n)}];let R=xt[0],r=[],et=0,G=0,T=!1,st=!1;const it=new ut;let S=!1,pt=0,at="HF",E=0;const z=document.getElementById("app");function B(){z.innerHTML=`
    <div class="opt-page">
      ${kt("walsh")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${p("walsh.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <div class="theory-row" style="margin:12px 0 8px;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${ft("theory-sel",at,"",mt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${T?"disabled":""}>
            ${T?p("walsh.running"):p("walsh.run")}
          </button>
          ${T?`<button id="stop-btn" class="opt-stop-btn">${p("walsh.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!S&&!T?`<p class="opt-hint">${p("walsh.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
        </div>
      </div>
    </div>`,qt();const n=z.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const l of xt){const d=document.createElement("div");d.className="opt-scenario-card"+(l.id===R.id?" selected":""),d.innerHTML=`<strong>${p(l.labelKey)}</strong><span class="conv-desc">${p(l.descKey)}</span>`,d.addEventListener("click",()=>{T||(R=l,r=[],S=!1,B())}),o.appendChild(d)}n.appendChild(o),Et(n,{label:p("walsh.molecule")}),z.querySelector("#nav-theme").addEventListener("click",()=>{Mt(),B()}),z.querySelector("#nav-lang").addEventListener("click",()=>{zt(),B()}),yt(z,"theory-sel",T,l=>{at=l,r=[],S=!1,B()}),z.querySelector("#run-btn").addEventListener("click",()=>{T||Ft()}),z.querySelector("#stop-btn")?.addEventListener("click",()=>{st=!0,it.stop()}),r.length>0&&(lt(),Ct(),S&&(Tt(),ht()))}async function Ft(){T=!0,st=!1,it.begin(),r=[],S=!1,et=0,G=0,B();const n=R,o=performance.now(),l=(n.angleMax-n.angleMin)/(n.steps-1);for(let d=0;d<n.steps&&!st;d++){const h=n.angleMin+d*l;St(h,d,n.steps);try{const w=n.buildXYZ(h),y=$t(w),C=await it.scf({basis:"STO-3G",atoms:y,charge:n.charge,multiplicity:n.mult,theory:at});G=C.numBasis,et=C.numAlpha,r.push({angle:h,orbitalEnergies:C.orbitalEnergies,totalEnergy:C.energy}),lt()}catch(w){if(w instanceof bt)break;console.error(`Error at angle ${h}°:`,w)}}pt=performance.now()-o,T=!1,S=!0,B()}function St(n,o,l){const d=z.querySelector("#progress-area");if(!d)return;const h=(o/l*100).toFixed(0);d.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${h}%"></div></div>
    <div class="opt-progress-text">${n.toFixed(0)}° (${o+1}/${l})</div>`}function Ct(){const n=z.querySelector("#summary-area");if(!n||r.length===0)return;let o=0;for(let y=1;y<r.length;y++)r[y].totalEnergy<r[o].totalEnergy&&(o=y);const l=G-R.nCore,d=et-R.nCore,h=(pt/1e3).toFixed(1);let w=`<div class="opt-summary">
    <h3>${S?p("walsh.done"):p("walsh.running")}</h3>
    <table>
      <tr><td style="color:var(--color-text-dim)">${p("walsh.basis")}</td><td>STO-3G (M=${G})</td></tr>
      <tr><td style="color:var(--color-text-dim)">${p("walsh.nOcc")}</td><td>${d} / ${l}</td></tr>
      <tr><td style="color:var(--color-text-dim)">${p("walsh.minAngle")}</td><td>${r[o].angle.toFixed(1)}°</td></tr>
      <tr><td style="color:var(--color-text-dim)">${p("walsh.minEnergy")}</td><td style="font-family:monospace">${r[o].totalEnergy.toFixed(6)} Eh</td></tr>
      ${S?`<tr><td style="color:var(--color-text-dim)">${p("walsh.time")}</td><td>${h}s</td></tr>`:""}
    </table>
  </div>`;n.innerHTML=w}const Ht=["#d62728","#1f77b4","#2ca02c","#9467bd","#ff7f0e","#8c564b","#e377c2","#17becf","#bcbd22","#7f7f7f"],Lt=["#ff6b6b","#4dabf7","#51cf66","#cc5de8","#ffa94d","#d4a373","#f783ac","#38d9f5","#d9e363","#adb5bd"];function lt(){const n=z.querySelector("#graph-container");if(!n||r.length===0)return;const o=dt(),l=j()?Lt:Ht,d=R,h=d.nCore,w=G,y=560,C=380,a=72,f=52,g=36,X=44,k=y-a-f,u=C-g-X,A=[];for(const t of r)for(let s=h;s<t.orbitalEnergies.length;s++)A.push(t.orbitalEnergies[s]);if(A.length===0)return;const D=Math.min(...A),P=Math.max(...A),N=Math.max((P-D)*.08,.05),K=D-N,L=P+N,M=t=>a+(t-d.angleMin)/(d.angleMax-d.angleMin)*k,F=t=>g+u-(t-K)/(L-K)*u;let e=`<svg width="${y}" height="${C}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${y} ${C}" style="max-width:100%;">`;e+=`<rect x="${a}" y="${g}" width="${k}" height="${u}" fill="${o.surface}" rx="2"/>`;for(let t=0;t<=5;t++){const s=K+(L-K)*t/5,i=F(s);e+=`<line x1="${a}" y1="${i}" x2="${a+k}" y2="${i}" stroke="${o.grid}" stroke-width="0.5"/>`,e+=`<text x="${a-6}" y="${i+3}" text-anchor="end" font-size="9" fill="${o.dim}">${s.toFixed(2)}</text>`}for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),i=M(s);e+=`<line x1="${i}" y1="${g}" x2="${i}" y2="${g+u}" stroke="${o.grid}" stroke-width="0.3"/>`,e+=`<line x1="${i}" y1="${g+u}" x2="${i}" y2="${g+u+4}" stroke="${o.axis}" stroke-width="1"/>`,e+=`<text x="${i}" y="${g+u+16}" text-anchor="middle" font-size="9" fill="${o.dim}">${s}°</text>`}e+=`<line x1="${a}" y1="${g}" x2="${a}" y2="${g+u}" stroke="${o.axis}" stroke-width="1"/>`,e+=`<line x1="${a}" y1="${g+u}" x2="${a+k}" y2="${g+u}" stroke="${o.axis}" stroke-width="1"/>`;for(let t=h;t<w;t++){const s=t-h,i=t<et,m=l[s%l.length],ot=i?2:1.2,rt=i?"":' stroke-dasharray="6,3"';let _="";for(let H=0;H<r.length;H++){if(t>=r[H].orbitalEnergies.length)continue;const Q=M(r[H].angle),tt=F(r[H].orbitalEnergies[t]);_+=H===0?`M${Q.toFixed(1)},${tt.toFixed(1)}`:` L${Q.toFixed(1)},${tt.toFixed(1)}`}if(_&&(e+=`<path d="${_}" fill="none" stroke="${m}" stroke-width="${ot}"${rt}/>`),r.length>0){const H=r[r.length-1];if(t<H.orbitalEnergies.length){const Q=M(H.angle)+4,tt=F(H.orbitalEnergies[t])+3,gt=i?`${s+1}`:`${s+1}*`;e+=`<text x="${Q}" y="${tt}" font-size="8" fill="${m}" font-weight="${i?"600":"400"}">${gt}</text>`}}}const c=g+10;if(e+=`<line x1="${a+8}" y1="${c}" x2="${a+28}" y2="${c}" stroke="${o.dim}" stroke-width="2"/>`,e+=`<text x="${a+32}" y="${c+3}" font-size="7.5" fill="${o.dim}">${p("walsh.occupied")}</text>`,e+=`<line x1="${a+8}" y1="${c+14}" x2="${a+28}" y2="${c+14}" stroke="${o.dim}" stroke-width="1.2" stroke-dasharray="6,3"/>`,e+=`<text x="${a+32}" y="${c+17}" font-size="7.5" fill="${o.dim}">${p("walsh.virtual")}</text>`,S&&E>=0&&E<r.length){const t=r[E],s=M(t.angle),i=j()?"#ffd700":"#cc8800";e+=`<line x1="${s}" y1="${g}" x2="${s}" y2="${g+u}" stroke="${i}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(let m=h;m<w;m++){if(m>=t.orbitalEnergies.length)continue;const ot=m-h,rt=l[ot%l.length],_=F(t.orbitalEnergies[m]);e+=`<circle cx="${s}" cy="${_}" r="4.5" fill="${rt}" stroke="#fff" stroke-width="1"/>`}}e+=`<text x="${a+k/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${p("walsh.graphTitle")}</text>`,e+=`<text x="${a+k/2}" y="${C-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${p("walsh.xAngle")}</text>`,e+=`<text x="14" y="${g+u/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${g+u/2})">${p("walsh.yOrbEnergy")}</text>`,e+="</svg>";const $=140,x=16,v=$-x-36,q=r.map(t=>t.totalEnergy),W=Math.min(...q),U=Math.max(...q),V=Math.max((U-W)*.15,.002),I=W-V,J=U+V,Y=t=>x+v-(t-I)/(J-I)*v;let b=`<svg width="${y}" height="${$}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${y} ${$}" style="max-width:100%;margin-top:8px;">`;b+=`<rect x="${a}" y="${x}" width="${k}" height="${v}" fill="${o.surface}" rx="2"/>`;for(let t=0;t<=3;t++){const s=I+(J-I)*t/3,i=Y(s);b+=`<line x1="${a}" y1="${i}" x2="${a+k}" y2="${i}" stroke="${o.grid}" stroke-width="0.5"/>`,b+=`<text x="${a-6}" y="${i+3}" text-anchor="end" font-size="8" fill="${o.dim}">${s.toFixed(4)}</text>`}b+=`<line x1="${a}" y1="${x}" x2="${a}" y2="${x+v}" stroke="${o.axis}" stroke-width="1"/>`,b+=`<line x1="${a}" y1="${x+v}" x2="${a+k}" y2="${x+v}" stroke="${o.axis}" stroke-width="1"/>`;for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),i=M(s);b+=`<line x1="${i}" y1="${x+v}" x2="${i}" y2="${x+v+4}" stroke="${o.axis}" stroke-width="1"/>`,b+=`<text x="${i}" y="${x+v+14}" text-anchor="middle" font-size="8" fill="${o.dim}">${s}°</text>`}const Z=j()?"#00d4ff":"#0077cc";if(r.length>=2){let t="";for(let s=0;s<r.length;s++){const i=M(r[s].angle),m=Y(r[s].totalEnergy);t+=s===0?`M${i.toFixed(1)},${m.toFixed(1)}`:` L${i.toFixed(1)},${m.toFixed(1)}`}b+=`<path d="${t}" fill="none" stroke="${Z}" stroke-width="2"/>`}for(const t of r)b+=`<circle cx="${M(t.angle).toFixed(1)}" cy="${Y(t.totalEnergy).toFixed(1)}" r="2.5" fill="${Z}"/>`;if(r.length>0){let t=0;for(let m=1;m<r.length;m++)r[m].totalEnergy<r[t].totalEnergy&&(t=m);const s=M(r[t].angle),i=Y(r[t].totalEnergy);b+=`<circle cx="${s}" cy="${i}" r="5" fill="none" stroke="${Z}" stroke-width="1.5"/>`,b+=`<text x="${s}" y="${i-8}" text-anchor="middle" font-size="8" fill="${Z}">${r[t].angle.toFixed(0)}°</text>`}if(S&&E>=0&&E<r.length){const t=r[E],s=M(t.angle),i=Y(t.totalEnergy),m=j()?"#ffd700":"#cc8800";b+=`<line x1="${s}" y1="${x}" x2="${s}" y2="${x+v}" stroke="${m}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`,b+=`<circle cx="${s}" cy="${i}" r="5" fill="${Z}" stroke="${m}" stroke-width="2"/>`}b+=`<text x="${a+k/2}" y="10" text-anchor="middle" font-size="10" font-weight="600" fill="${o.titleSvg}">${p("walsh.totalEnergy")}</text>`,b+=`<text x="${a+k/2}" y="${$-2}" text-anchor="middle" font-size="9" fill="${o.dim}">${p("walsh.xAngle")}</text>`,b+=`<text x="14" y="${x+v/2}" text-anchor="middle" font-size="9" fill="${o.dim}" transform="rotate(-90,14,${x+v/2})">${p("walsh.yTotalEnergy")}</text>`,b+="</svg>",n.innerHTML=e+b}function Tt(){const n=z.querySelector("#slider-area");!n||r.length===0||(E>=r.length&&(E=0),n.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="angle-slider" min="0" max="${r.length-1}" value="${E}" />
      <div class="walsh-slider-label">${r[E].angle.toFixed(0)}°</div>
    </div>`,z.querySelector("#angle-slider")?.addEventListener("input",o=>{E=parseInt(o.target.value);const l=z.querySelector(".walsh-slider-label");l&&(l.textContent=`${r[E].angle.toFixed(0)}°`),lt(),ht()}))}const Ot={H:"#999",Be:"#6C0",C:"#555",O:"#F22"};function ht(){const n=z.querySelector("#mol-vis");if(!n||!S||r.length===0)return;const o=dt(),l=R,d=r[E].angle,h=220,w=180,y=30,a=l.buildXYZ(d).split(`
`),f=[];for(let e=2;e<a.length;e++){const c=a[e].trim().split(/\s+/);c.length>=4&&f.push({sym:c[0],x:parseFloat(c[1]),z:parseFloat(c[3])})}let g=0,X=0,k=0,u=0;for(const e of[l.angleMin,l.angleMax]){const $=l.buildXYZ(e).split(`
`);for(let x=2;x<$.length;x++){const O=$[x].trim().split(/\s+/),v=parseFloat(O[1]),q=parseFloat(O[3]);g=Math.min(g,v),X=Math.max(X,v),k=Math.min(k,q),u=Math.max(u,q)}}const A=X-g||.01,D=u-k||.01,P=Math.min((h-2*y)/A,(w-2*y)/D),N=(g+X)/2,K=(k+u)/2,L=e=>h/2+(e-N)*P,M=e=>w/2-(e-K)*P;let F=`<svg width="${h}" height="${w}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${h} ${w}" style="max-width:100%;">`;for(let e=0;e<f.length;e++)for(let c=e+1;c<f.length;c++){const $=f[c].x-f[e].x,x=f[c].z-f[e].z;Math.sqrt($*$+x*x)<2.5&&(F+=`<line x1="${L(f[e].x)}" y1="${M(f[e].z)}" x2="${L(f[c].x)}" y2="${M(f[c].z)}" stroke="${o.grid}" stroke-width="4" stroke-linecap="round"/>`)}for(const e of f){const c=L(e.x),$=M(e.z),x=e.sym==="H"?14:18;F+=`<circle cx="${c}" cy="${$}" r="${x}" fill="${Ot[e.sym]||"#888"}" stroke="${o.axis}" stroke-width="1.5"/>`,F+=`<text x="${c}" y="${$+4}" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">${e.sym}</text>`}if(f.length>=3){const e=L(f[0].x),c=M(f[0].z),$=28,x=Math.atan2(M(f[1].z)-c,L(f[1].x)-e),O=Math.atan2(M(f[2].z)-c,L(f[2].x)-e),v=e+$*Math.cos(x),q=c+$*Math.sin(x),W=e+$*Math.cos(O),U=c+$*Math.sin(O),V=j()?"#ffd700":"#cc8800";F+=`<path d="M ${v.toFixed(1)} ${q.toFixed(1)} A ${$} ${$} 0 0 0 ${W.toFixed(1)} ${U.toFixed(1)}" fill="none" stroke="${V}" stroke-width="1.5"/>`;const I=(x+O)/2,J=e+($+14)*Math.cos(I),Y=c+($+14)*Math.sin(I);F+=`<text x="${J.toFixed(1)}" y="${Y.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${V}">${d.toFixed(0)}°</text>`}F+="</svg>",n.innerHTML=F}let ct=!1;function qt(){if(ct)return;ct=!0;const n=document.createElement("style");n.textContent=`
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
  `,document.head.appendChild(n)}wt();vt();B();
