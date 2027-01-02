import"./escapeHtml-BriGDL7_.js";import{i as gt}from"./pageStyles-f51D9732.js";import{p as ft}from"./parseXYZ-BkGWEbVf.js";import{a as yt,H as mt,w as pt,P as wt,C as ut}from"./pageCalculator-D9ijnolj.js";import{i as vt,d as Mt,r as bt,t as h,f as kt,b as Et,c as Ft,g as ct,h as G}from"./nav-C484Wxoo.js";import"./hessian-DcDS26yy.js";function st(l,n,a){const x=a*Math.PI/180/2,v=n*Math.sin(x),p=n*Math.cos(x);return`3
${l}H2
${l}  0.0  0.0  0.0
H  ${v.toFixed(6)}  0.0  ${p.toFixed(6)}
H  ${(-v).toFixed(6)}  0.0  ${p.toFixed(6)}`}const dt=[{id:"h2o",labelKey:"walsh.scenH2O",descKey:"walsh.descH2O",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:l=>st("O",.96,l)},{id:"beh2",labelKey:"walsh.scenBeH2",descKey:"walsh.descBeH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:l=>st("Be",1.334,l)},{id:"ch2",labelKey:"walsh.scenCH2",descKey:"walsh.descCH2",charge:0,mult:1,angleMin:80,angleMax:180,steps:21,nCore:1,buildXYZ:l=>st("C",1.11,l)}];let A=dt[0],o=[],et=0,j=0,T=!1,lt=!1;const it=new wt;let S=!1,$t=0,rt="HF",F=0;const E=document.getElementById("app");function X(){E.innerHTML=`
    <div class="opt-page">
      ${bt("walsh")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${h("walsh.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <div class="theory-row" style="margin:12px 0 8px;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${h("common.theory")}:</label>${yt("theory-sel",rt,"",mt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${T?"disabled":""}>
            ${T?h("walsh.running"):h("walsh.run")}
          </button>
          ${T?`<button id="stop-btn" class="opt-stop-btn">${h("walsh.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!S&&!T?`<p class="opt-hint">${h("walsh.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
        </div>
      </div>
    </div>`,qt();const l=E.querySelector("#scen-grid"),n=document.createElement("div");n.className="opt-category-row";for(const a of dt){const d=document.createElement("div");d.className="opt-scenario-card"+(a.id===A.id?" selected":""),d.innerHTML=`<strong>${h(a.labelKey)}</strong><span class="conv-desc">${h(a.descKey)}</span>`,d.addEventListener("click",()=>{T||(A=a,o=[],S=!1,X())}),n.appendChild(d)}l.appendChild(n),kt(l,{label:h("walsh.molecule")}),E.querySelector("#nav-theme").addEventListener("click",()=>{Et(),X()}),E.querySelector("#nav-lang").addEventListener("click",()=>{Ft(),X()}),pt(E,"theory-sel",T,a=>{rt=a,o=[],S=!1,X()}),E.querySelector("#run-btn").addEventListener("click",()=>{T||zt()}),E.querySelector("#stop-btn")?.addEventListener("click",()=>{lt=!0,it.stop()}),o.length>0&&(at(),Ct(),S&&(Tt(),ht()))}async function zt(){T=!0,lt=!1,it.begin(),o=[],S=!1,et=0,j=0,X();const l=A,n=performance.now(),a=(l.angleMax-l.angleMin)/(l.steps-1);for(let d=0;d<l.steps&&!lt;d++){const x=l.angleMin+d*a;St(x,d,l.steps);try{const v=l.buildXYZ(x),p=ft(v),C=await it.scf({basis:"STO-3G",atoms:p,charge:l.charge,multiplicity:l.mult,theory:rt});j=C.numBasis,et=C.numAlpha,o.push({angle:x,orbitalEnergies:C.orbitalEnergies,totalEnergy:C.energy}),at()}catch(v){if(v instanceof ut)break;console.error(`Error at angle ${x}°:`,v)}}$t=performance.now()-n,T=!1,S=!0,X()}function St(l,n,a){const d=E.querySelector("#progress-area");if(!d)return;const x=(n/a*100).toFixed(0);d.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${x}%"></div></div>
    <div class="opt-progress-text">${l.toFixed(0)}° (${n+1}/${a})</div>`}function Ct(){const l=E.querySelector("#summary-area");if(!l||o.length===0)return;let n=0;for(let p=1;p<o.length;p++)o[p].totalEnergy<o[n].totalEnergy&&(n=p);const a=j-A.nCore,d=et-A.nCore,x=($t/1e3).toFixed(1);let v=`<div class="opt-summary">
    <h3>${S?h("walsh.done"):h("walsh.running")}</h3>
    <table>
      <tr><td style="color:var(--color-text-dim)">${h("walsh.basis")}</td><td>STO-3G (M=${j})</td></tr>
      <tr><td style="color:var(--color-text-dim)">${h("walsh.nOcc")}</td><td>${d} / ${a}</td></tr>
      <tr><td style="color:var(--color-text-dim)">${h("walsh.minAngle")}</td><td>${o[n].angle.toFixed(1)}°</td></tr>
      <tr><td style="color:var(--color-text-dim)">${h("walsh.minEnergy")}</td><td style="font-family:monospace">${o[n].totalEnergy.toFixed(6)} Eh</td></tr>
      ${S?`<tr><td style="color:var(--color-text-dim)">${h("walsh.time")}</td><td>${x}s</td></tr>`:""}
    </table>
  </div>`;l.innerHTML=v}const Ht=["#d62728","#1f77b4","#2ca02c","#9467bd","#ff7f0e","#8c564b","#e377c2","#17becf","#bcbd22","#7f7f7f"],Lt=["#ff6b6b","#4dabf7","#51cf66","#cc5de8","#ffa94d","#d4a373","#f783ac","#38d9f5","#d9e363","#adb5bd"];function at(){const l=E.querySelector("#graph-container");if(!l||o.length===0)return;const n=ct(),a=G()?Lt:Ht,d=A,x=d.nCore,v=j,p=560,C=380,r=72,y=52,g=36,B=44,b=p-r-y,w=C-g-B,P=[];for(const t of o)for(let s=x;s<t.orbitalEnergies.length;s++)P.push(t.orbitalEnergies[s]);if(P.length===0)return;const D=Math.min(...P),K=Math.max(...P),N=Math.max((K-D)*.08,.05),R=D-N,L=K+N,k=t=>r+(t-d.angleMin)/(d.angleMax-d.angleMin)*b,z=t=>g+w-(t-R)/(L-R)*w;let e=`<svg width="${p}" height="${C}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} ${C}" style="max-width:100%;">`;e+=`<rect x="${r}" y="${g}" width="${b}" height="${w}" fill="${n.surface}" rx="2"/>`;for(let t=0;t<=5;t++){const s=R+(L-R)*t/5,i=z(s);e+=`<line x1="${r}" y1="${i}" x2="${r+b}" y2="${i}" stroke="${n.grid}" stroke-width="0.5"/>`,e+=`<text x="${r-6}" y="${i+3}" text-anchor="end" font-size="9" fill="${n.dim}">${s.toFixed(2)}</text>`}for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),i=k(s);e+=`<line x1="${i}" y1="${g}" x2="${i}" y2="${g+w}" stroke="${n.grid}" stroke-width="0.3"/>`,e+=`<line x1="${i}" y1="${g+w}" x2="${i}" y2="${g+w+4}" stroke="${n.axis}" stroke-width="1"/>`,e+=`<text x="${i}" y="${g+w+16}" text-anchor="middle" font-size="9" fill="${n.dim}">${s}°</text>`}e+=`<line x1="${r}" y1="${g}" x2="${r}" y2="${g+w}" stroke="${n.axis}" stroke-width="1"/>`,e+=`<line x1="${r}" y1="${g+w}" x2="${r+b}" y2="${g+w}" stroke="${n.axis}" stroke-width="1"/>`;for(let t=x;t<v;t++){const s=t-x,i=t<et,m=a[s%a.length],nt=i?2:1.2,ot=i?"":' stroke-dasharray="6,3"';let _="";for(let H=0;H<o.length;H++){if(t>=o[H].orbitalEnergies.length)continue;const Q=k(o[H].angle),tt=z(o[H].orbitalEnergies[t]);_+=H===0?`M${Q.toFixed(1)},${tt.toFixed(1)}`:` L${Q.toFixed(1)},${tt.toFixed(1)}`}if(_&&(e+=`<path d="${_}" fill="none" stroke="${m}" stroke-width="${nt}"${ot}/>`),o.length>0){const H=o[o.length-1];if(t<H.orbitalEnergies.length){const Q=k(H.angle)+4,tt=z(H.orbitalEnergies[t])+3,xt=i?`${s+1}`:`${s+1}*`;e+=`<text x="${Q}" y="${tt}" font-size="8" fill="${m}" font-weight="${i?"600":"400"}">${xt}</text>`}}}const c=g+10;if(e+=`<line x1="${r+8}" y1="${c}" x2="${r+28}" y2="${c}" stroke="${n.dim}" stroke-width="2"/>`,e+=`<text x="${r+32}" y="${c+3}" font-size="7.5" fill="${n.dim}">${h("walsh.occupied")}</text>`,e+=`<line x1="${r+8}" y1="${c+14}" x2="${r+28}" y2="${c+14}" stroke="${n.dim}" stroke-width="1.2" stroke-dasharray="6,3"/>`,e+=`<text x="${r+32}" y="${c+17}" font-size="7.5" fill="${n.dim}">${h("walsh.virtual")}</text>`,S&&F>=0&&F<o.length){const t=o[F],s=k(t.angle),i=G()?"#ffd700":"#cc8800";e+=`<line x1="${s}" y1="${g}" x2="${s}" y2="${g+w}" stroke="${i}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(let m=x;m<v;m++){if(m>=t.orbitalEnergies.length)continue;const nt=m-x,ot=a[nt%a.length],_=z(t.orbitalEnergies[m]);e+=`<circle cx="${s}" cy="${_}" r="4.5" fill="${ot}" stroke="#fff" stroke-width="1"/>`}}e+=`<text x="${r+b/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${n.titleSvg}">${h("walsh.graphTitle")}</text>`,e+=`<text x="${r+b/2}" y="${C-4}" text-anchor="middle" font-size="10" fill="${n.dim}">${h("walsh.xAngle")}</text>`,e+=`<text x="14" y="${g+w/2}" text-anchor="middle" font-size="10" fill="${n.dim}" transform="rotate(-90,14,${g+w/2})">${h("walsh.yOrbEnergy")}</text>`,e+="</svg>";const f=140,$=16,M=f-$-36,q=o.map(t=>t.totalEnergy),W=Math.min(...q),U=Math.max(...q),V=Math.max((U-W)*.15,.002),I=W-V,J=U+V,Y=t=>$+M-(t-I)/(J-I)*M;let u=`<svg width="${p}" height="${f}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} ${f}" style="max-width:100%;margin-top:8px;">`;u+=`<rect x="${r}" y="${$}" width="${b}" height="${M}" fill="${n.surface}" rx="2"/>`;for(let t=0;t<=3;t++){const s=I+(J-I)*t/3,i=Y(s);u+=`<line x1="${r}" y1="${i}" x2="${r+b}" y2="${i}" stroke="${n.grid}" stroke-width="0.5"/>`,u+=`<text x="${r-6}" y="${i+3}" text-anchor="end" font-size="8" fill="${n.dim}">${s.toFixed(4)}</text>`}u+=`<line x1="${r}" y1="${$}" x2="${r}" y2="${$+M}" stroke="${n.axis}" stroke-width="1"/>`,u+=`<line x1="${r}" y1="${$+M}" x2="${r+b}" y2="${$+M}" stroke="${n.axis}" stroke-width="1"/>`;for(let t=d.angleMin;t<=d.angleMax+.1;t+=20){const s=Math.round(t),i=k(s);u+=`<line x1="${i}" y1="${$+M}" x2="${i}" y2="${$+M+4}" stroke="${n.axis}" stroke-width="1"/>`,u+=`<text x="${i}" y="${$+M+14}" text-anchor="middle" font-size="8" fill="${n.dim}">${s}°</text>`}const Z=G()?"#00d4ff":"#0077cc";if(o.length>=2){let t="";for(let s=0;s<o.length;s++){const i=k(o[s].angle),m=Y(o[s].totalEnergy);t+=s===0?`M${i.toFixed(1)},${m.toFixed(1)}`:` L${i.toFixed(1)},${m.toFixed(1)}`}u+=`<path d="${t}" fill="none" stroke="${Z}" stroke-width="2"/>`}for(const t of o)u+=`<circle cx="${k(t.angle).toFixed(1)}" cy="${Y(t.totalEnergy).toFixed(1)}" r="2.5" fill="${Z}"/>`;if(o.length>0){let t=0;for(let m=1;m<o.length;m++)o[m].totalEnergy<o[t].totalEnergy&&(t=m);const s=k(o[t].angle),i=Y(o[t].totalEnergy);u+=`<circle cx="${s}" cy="${i}" r="5" fill="none" stroke="${Z}" stroke-width="1.5"/>`,u+=`<text x="${s}" y="${i-8}" text-anchor="middle" font-size="8" fill="${Z}">${o[t].angle.toFixed(0)}°</text>`}if(S&&F>=0&&F<o.length){const t=o[F],s=k(t.angle),i=Y(t.totalEnergy),m=G()?"#ffd700":"#cc8800";u+=`<line x1="${s}" y1="${$}" x2="${s}" y2="${$+M}" stroke="${m}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`,u+=`<circle cx="${s}" cy="${i}" r="5" fill="${Z}" stroke="${m}" stroke-width="2"/>`}u+=`<text x="${r+b/2}" y="10" text-anchor="middle" font-size="10" font-weight="600" fill="${n.titleSvg}">${h("walsh.totalEnergy")}</text>`,u+=`<text x="${r+b/2}" y="${f-2}" text-anchor="middle" font-size="9" fill="${n.dim}">${h("walsh.xAngle")}</text>`,u+=`<text x="14" y="${$+M/2}" text-anchor="middle" font-size="9" fill="${n.dim}" transform="rotate(-90,14,${$+M/2})">${h("walsh.yTotalEnergy")}</text>`,u+="</svg>",l.innerHTML=e+u}function Tt(){const l=E.querySelector("#slider-area");!l||o.length===0||(F>=o.length&&(F=0),l.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="angle-slider" min="0" max="${o.length-1}" value="${F}" />
      <div class="walsh-slider-label">${o[F].angle.toFixed(0)}°</div>
    </div>`,E.querySelector("#angle-slider")?.addEventListener("input",n=>{F=parseInt(n.target.value);const a=E.querySelector(".walsh-slider-label");a&&(a.textContent=`${o[F].angle.toFixed(0)}°`),at(),ht()}))}const Ot={H:"#999",Be:"#6C0",C:"#555",O:"#F22"};function ht(){const l=E.querySelector("#mol-vis");if(!l||!S||o.length===0)return;const n=ct(),a=A,d=o[F].angle,x=220,v=180,p=30,r=a.buildXYZ(d).split(`
`),y=[];for(let e=2;e<r.length;e++){const c=r[e].trim().split(/\s+/);c.length>=4&&y.push({sym:c[0],x:parseFloat(c[1]),z:parseFloat(c[3])})}let g=0,B=0,b=0,w=0;for(const e of[a.angleMin,a.angleMax]){const f=a.buildXYZ(e).split(`
`);for(let $=2;$<f.length;$++){const O=f[$].trim().split(/\s+/),M=parseFloat(O[1]),q=parseFloat(O[3]);g=Math.min(g,M),B=Math.max(B,M),b=Math.min(b,q),w=Math.max(w,q)}}const P=B-g||.01,D=w-b||.01,K=Math.min((x-2*p)/P,(v-2*p)/D),N=(g+B)/2,R=(b+w)/2,L=e=>x/2+(e-N)*K,k=e=>v/2-(e-R)*K;let z=`<svg width="${x}" height="${v}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} ${v}" style="max-width:100%;">`;for(let e=0;e<y.length;e++)for(let c=e+1;c<y.length;c++){const f=y[c].x-y[e].x,$=y[c].z-y[e].z;Math.sqrt(f*f+$*$)<2.5&&(z+=`<line x1="${L(y[e].x)}" y1="${k(y[e].z)}" x2="${L(y[c].x)}" y2="${k(y[c].z)}" stroke="${n.grid}" stroke-width="4" stroke-linecap="round"/>`)}for(const e of y){const c=L(e.x),f=k(e.z),$=e.sym==="H"?14:18;z+=`<circle cx="${c}" cy="${f}" r="${$}" fill="${Ot[e.sym]||"#888"}" stroke="${n.axis}" stroke-width="1.5"/>`,z+=`<text x="${c}" y="${f+4}" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">${e.sym}</text>`}if(y.length>=3){const e=L(y[0].x),c=k(y[0].z),f=28,$=Math.atan2(k(y[1].z)-c,L(y[1].x)-e),O=Math.atan2(k(y[2].z)-c,L(y[2].x)-e),M=e+f*Math.cos($),q=c+f*Math.sin($),W=e+f*Math.cos(O),U=c+f*Math.sin(O),V=G()?"#ffd700":"#cc8800";z+=`<path d="M ${M.toFixed(1)} ${q.toFixed(1)} A ${f} ${f} 0 0 0 ${W.toFixed(1)} ${U.toFixed(1)}" fill="none" stroke="${V}" stroke-width="1.5"/>`;const I=($+O)/2,J=e+(f+14)*Math.cos(I),Y=c+(f+14)*Math.sin(I);z+=`<text x="${J.toFixed(1)}" y="${Y.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${V}">${d.toFixed(0)}°</text>`}z+="</svg>",l.innerHTML=z}function qt(){gt("wide",`
    #mol-vis {
      width: 100%;
      text-align: center;
    }
    .walsh-slider {
      width: 100%;
      max-width: 560px;
      margin: 8px auto 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .walsh-slider input[type=range] {
      flex: 1;
      cursor: pointer;
    }
    .walsh-slider-label {
      font-size: 0.85rem;
      font-weight: 600;
      min-width: 40px;
      text-align: center;
      color: var(--color-text);
    }
  `)}vt();Mt();X();
