import"./escapeHtml-CiLk01gp.js";import{i as xe,c as me,r as fe,t as h,a as ue,b as ye,d as be,g as re}from"./nav-Bui8dndb.js";import{e as $e}from"./radioGroup-C7LT8iiA.js";const ae=[{id:"h2",labelKey:"ladder.scenH2",descKey:"ladder.descH2",charge:0,mult:1,xyz:`2
H2
H  0.0  0.0  0.0
H  0.0  0.0  0.740000`},{id:"beh2",labelKey:"ladder.scenBeH2",descKey:"ladder.descBeH2",charge:0,mult:1,xyz:`3
BeH2
Be  0.0  0.0  0.0
H  0.0  0.0  1.334000
H  0.0  0.0  -1.334000`},{id:"lih",labelKey:"ladder.scenLiH",descKey:"ladder.descLiH",charge:0,mult:1,xyz:`2
LiH
Li  0.0  0.0  0.0
H   0.0  0.0  1.596000`},{id:"bh3",labelKey:"ladder.scenBH3",descKey:"ladder.descBH3",charge:0,mult:1,xyz:`4
BH3
B  0.0  0.0  0.0
${[0,120,240].map(o=>o*Math.PI/180).map(o=>`H  ${(1.19*Math.cos(o)).toFixed(6)}  ${(1.19*Math.sin(o)).toFixed(6)}  0.0`).join(`
`)}`},{id:"hf",labelKey:"ladder.scenHF",descKey:"ladder.descHF",charge:0,mult:1,xyz:`2
HF
H  0.0  0.0  0.0
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"ladder.scenH2O",descKey:"ladder.descH2O",charge:0,mult:1,xyz:(()=>{const e=104*Math.PI/180,r=e/2,o=.96*Math.sin(r),a=.96*Math.cos(r);return`3
H2O
O  0.0  0.0  0.0
H  ${o.toFixed(6)}  0.0  ${a.toFixed(6)}
H  ${(-o).toFixed(6)}  0.0  ${a.toFixed(6)}`})()},{id:"nh3",labelKey:"ladder.scenNH3",descKey:"ladder.descNH3",charge:0,mult:1,xyz:(()=>{const r=Math.sqrt(.878983),o=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${r.toFixed(6)}  0.000000  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(r*o).toFixed(6)}  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(-r*o).toFixed(6)}  0.000000`].join(`
`)})()},{id:"ch4",labelKey:"ladder.scenCH4",descKey:"ladder.descCH4",charge:0,mult:1,xyz:(()=>{const e=1.089/Math.sqrt(3);return["5","CH4","C   0.000000  0.000000  0.000000",`H   ${e.toFixed(6)}  ${e.toFixed(6)}  ${e.toFixed(6)}`,`H   ${e.toFixed(6)}  ${(-e).toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${e.toFixed(6)}  ${(-e).toFixed(6)}`,`H   ${(-e).toFixed(6)}  ${(-e).toFixed(6)}  ${e.toFixed(6)}`].join(`
`)})()},{id:"co",labelKey:"ladder.scenCO",descKey:"ladder.descCO",charge:0,mult:1,xyz:`2
CO
C  0.0  0.0  0.0
O  0.0  0.0  1.128000`},{id:"n2",labelKey:"ladder.scenN2",descKey:"ladder.descN2",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"f2",labelKey:"ladder.scenF2",descKey:"ladder.descF2",charge:0,mult:1,xyz:`2
F2
F  0.0  0.0  0.0
F  0.0  0.0  1.412000`}],ve=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","aug-cc-pVDZ","def2-SVP","cc-pVTZ","def2-TZVP"],F=[{id:"HF",label:"HF",category:"Post-HF",type:"hf"},{id:"MP2",label:"MP2",category:"Post-HF",type:"postHF"},{id:"MP3",label:"MP3",category:"Post-HF",type:"postHF"},{id:"CCSD",label:"CCSD",category:"Post-HF",type:"postHF"},{id:"SVWN",label:"SVWN",category:"LDA",type:"dft",functional:"SVWN"},{id:"BLYP",label:"BLYP",category:"GGA",type:"dft",functional:"BLYP"},{id:"PBE",label:"PBE",category:"GGA",type:"dft",functional:"PBE"},{id:"B3LYP",label:"B3LYP",category:"Hybrid",type:"dft",functional:"B3LYP"}];let W=ae[0],R="STO-3G",B=new Set(F.map(t=>t.id)),y=[],K=[],C=!1,J=!1,T=!1,D=[],I=[],U=[],Y=0,j=null,ee=0,A="none";const te=new Map;async function we(t){const e=te.get(t);if(e)return e;const r=`/GANSU-Lite/basis/${t.toLowerCase()}.gbs`,o=await fetch(r);if(!o.ok)throw new Error(`Failed to load basis set: ${t}`);const a=await o.text();return te.set(t,a),a}const ke={HF:"#1f77b4",MP2:"#2ca02c",MP3:"#ff7f0e",CCSD:"#d62728",SVWN:"#9467bd",BLYP:"#8c564b",PBE:"#e377c2",B3LYP:"#17becf"},Fe={HF:"#4dabf7",MP2:"#51cf66",MP3:"#ffa94d",CCSD:"#ff6b6b",SVWN:"#b197fc",BLYP:"#c4956a",PBE:"#f59fda",B3LYP:"#66d9e8"};function q(t){return be()?Fe[t]??"#ccc":ke[t]??"#666"}function He(){ne(),D=F.map(a=>B.has(a.id)?"pending":"skipped"),I=F.map(()=>0),U=F.map(a=>B.has(a.id)?"":"skipped"),ee=performance.now(),Y=0,A="none";const t=document.createElement("div");t.id="acc-progress-overlay",t.className="acc-prog-overlay";const e=document.createElement("div");e.className="acc-prog-modal",e.id="acc-progress-modal";const r=document.createElement("div");r.id="acc-progress-body";const o=document.createElement("button");o.id="acc-prog-cancel",o.className="acc-prog-cancel-btn",o.textContent=h("acc.stop"),o.addEventListener("click",()=>{o.disabled=!0,J=!0,Q?.()}),e.append(r,o),t.appendChild(e),document.body.appendChild(t),j=setInterval(()=>{Y=performance.now()-ee;const a=document.getElementById("acc-prog-elapsed");a&&(a.textContent=(Y/1e3).toFixed(1)+"s")},200),Z()}function Z(){const t=document.getElementById("acc-progress-body");if(!t)return;const r=(D.filter(s=>s==="done"||s==="skipped").length/F.length*100).toFixed(0),o=(Y/1e3).toFixed(1),a=A==="wasm-simd"?"active":"inactive",p=A==="wasm"?"active":"inactive",n=A==="js"?"active":"inactive";let x=`
    <div class="acc-prog-header">
      <span class="acc-prog-title">${h("acc.running")}</span>
      <div class="pt-badges">
        <span class="pt-badge simd ${a}">SIMD</span>
        <span class="pt-badge ${p}">WASM</span>
        <span class="pt-badge ${n}">JS</span>
      </div>
      <span class="acc-prog-elapsed" id="acc-prog-elapsed">${o}s</span>
    </div>
    <div class="acc-prog-bar-wrap">
      <div class="acc-prog-bar" style="width:${r}%"></div>
    </div>
    <div class="acc-prog-list">`;for(let s=0;s<F.length;s++){const c=F[s],d=D[s],m=q(c.id);let f,v,w;if(d==="done"){const H=I[s]<1e3?`${I[s].toFixed(0)}ms`:`${(I[s]/1e3).toFixed(1)}s`;f='<span class="acc-prog-check">&#10003;</span>',v=H,w="acc-prog-done"}else d==="running"?(f='<span class="acc-prog-spinner"></span>',v=U[s]||"...",w="acc-prog-active"):d==="skipped"?(f='<span class="acc-prog-skip">&#8212;</span>',v="stopped",w="acc-prog-skipped"):(f='<span class="acc-prog-pending">&#9675;</span>',v="",w="acc-prog-pending-row");s===4&&(x+='<div class="acc-prog-sep"></div>'),x+=`
      <div class="acc-prog-row ${w}">
        <span class="acc-prog-icon">${f}</span>
        <span class="acc-prog-label" style="color:${m}">${c.label}</span>
        <span class="acc-prog-cat">${c.category}</span>
        <span class="acc-prog-status">${v}</span>
      </div>`}x+="</div>",t.innerHTML=x}function ce(t,e,r){D[t]=e,r!==void 0&&(U[t]=r),Z()}function Me(t,e){I[t]=e}function Ce(t,e){let r=e;e.includes("Converged")?r=e:e.includes("ERIs")?r="ERI "+(e.match(/(\d+)%/)?.[0]??""):e.includes("nuclear")?r="V_nn":e.includes("one-electron")?r="1e integrals":e.includes("two-electron")?r="ERI":e.includes("transformation")?r="S^{-1/2}":e.includes("SAD")?r="SAD guess":e.includes("GWH")?r="GWH guess":e.includes("initial Fock")?r="H_core guess":e.includes("grid")?r="grid switch":e.includes("SCF did not")?r="not converged":e.includes("SCF iteration")&&(r=e.replace(/^.*?(SCF iteration)/,"$1")),U[t]=r,Z()}function ne(){j&&(clearInterval(j),j=null),document.getElementById("acc-progress-overlay")?.remove()}const S=document.getElementById("app");function P(){const t=W.id==="h2";!t&&R==="cc-pVTZ"&&(R="cc-pVDZ");const e=ve.map(c=>{const d=c==="cc-pVTZ"&&!t?"disabled":"";return`<option value="${c}" ${c===R?"selected":""} ${d}>${c}${d?" (H₂ only)":""}</option>`}).join("");S.innerHTML=`
    <div class="opt-page">
      ${fe("accuracy")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${h("acc.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${h("acc.basis")}</h2>
          <select id="basis-select" class="acc-basis-select" ${C?"disabled":""}>
            ${e}
          </select>

          <h2>${h("acc.colMethod")}</h2>
          <div class="acc-method-toggles" id="method-toggles"></div>

          <button id="run-btn" class="opt-run-btn" ${C?"disabled":""}>
            ${C?h("acc.running"):h("acc.run")}
          </button>

          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!T&&!C?`<p class="opt-hint">${h("acc.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,Be();const r=S.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const c of ae){const d=document.createElement("div");d.className="opt-scenario-card"+(c.id===W.id?" selected":""),d.innerHTML=`<strong>${h(c.labelKey)}</strong><span class="conv-desc">${h(c.descKey)}</span>`,d.addEventListener("click",()=>{C||(W=c,y=[],T=!1,P())}),o.appendChild(d)}r.appendChild(o),$e(r,{label:h("acc.molecule")}),S.querySelector("#basis-select").addEventListener("change",c=>{R=c.target.value,y=[],T=!1,P(),S.querySelector("#basis-select")?.focus()});const a=S.querySelector("#method-toggles"),p=document.createElement("div");p.className="acc-method-group",p.innerHTML='<span class="acc-method-group-label">Post-HF</span>';const n=document.createElement("div");n.className="acc-method-group-btns",p.appendChild(n);const x=document.createElement("div");x.className="acc-method-group",x.innerHTML='<span class="acc-method-group-label">DFT</span>';const s=document.createElement("div");s.className="acc-method-group-btns",x.appendChild(s);for(const c of F){const d=document.createElement("button"),m=c.type==="hf",f=B.has(c.id);d.className="acc-method-btn"+(f?" active":"")+(m?" always-on":""),d.textContent=c.label,d.disabled=C||m,d.style.color=f?q(c.id):"",d.title=m?"HF is always required":"",d.addEventListener("click",()=>{C||m||(B.has(c.id)?B.delete(c.id):B.add(c.id),P())}),c.type==="hf"||c.type==="postHF"?n.appendChild(d):s.appendChild(d)}a.appendChild(p),a.appendChild(x),S.querySelector("#nav-theme").addEventListener("click",()=>{ue(),P()}),S.querySelector("#nav-lang").addEventListener("click",()=>{ye(),P()}),S.querySelector("#run-btn").addEventListener("click",()=>{C||Se()}),y.length>0&&(ie(),se())}let Q=null;async function Se(){C=!0,J=!1,y=[],K=F.filter(e=>B.has(e.id)),T=!1,P(),He();const t=W;try{const e=await we(R);if(J)throw new Error("Cancelled");const r=new Worker(new URL("/GANSU-Lite/assets/accuracyWorker-CBqo8vDj.js",import.meta.url),{type:"module"});r.postMessage({type:"run",xyzText:t.xyz,basisGBS:e,charge:t.charge,multiplicity:t.mult,selectedMethods:Array.from(B),baseUrl:"/GANSU-Lite/"}),await new Promise((o,a)=>{Q=()=>a(new Error("Cancelled")),r.onmessage=p=>{const n=p.data;switch(n.type){case"method-state":ce(n.index,n.state,n.info);break;case"method-info":Ce(n.index,n.msg);break;case"method-time":Me(n.index,n.ms);break;case"backend":A=n.backend,Z();break;case"method-result":y.push({method:F[n.methodIndex],totalEnergy:n.totalEnergy,diffFromHF:n.diffFromHF,timeMs:n.timeMs}),ie(),se();break;case"done":o();break;case"error":a(new Error(n.message));break}},r.onerror=p=>{a(new Error(p.message||"Worker failed"))}}).finally(()=>{r.terminate(),Q=null})}catch(e){e instanceof Error&&e.message==="Cancelled"?ze(0):console.error("Accuracy computation error:",e)}Ee()}function ze(t){for(let e=t;e<F.length;e++)(D[e]==="pending"||D[e]==="running")&&ce(e,"skipped")}function Ee(){C=!1,T=!0,setTimeout(()=>{ne(),P()},600)}function se(){const t=S.querySelector("#summary-area");if(!t||y.length===0)return;const e=y.reduce((o,a)=>o+a.timeMs,0);let r=`<div class="opt-summary">
    <h3>${T?h("acc.done"):h("acc.running")}</h3>
    <table>
      <tr>
        <th>${h("acc.colMethod")}</th>
        <th>${h("acc.colCategory")}</th>
        <th>${h("acc.colEnergy")}</th>
        <th>${h("acc.colDiff")}</th>
        <th>${h("acc.colTime")}</th>
      </tr>`;for(const o of y){const a=o.totalEnergy.toFixed(6),p=o.method.type==="hf"?"—":`${o.diffFromHF.toFixed(2)} mEh`,n=o.timeMs<1e3?`${o.timeMs.toFixed(0)}ms`:`${(o.timeMs/1e3).toFixed(1)}s`,x=q(o.method.id);r+=`<tr>
      <td><span style="color:${x};font-weight:600">${o.method.label}</span></td>
      <td style="font-size:0.65rem;color:var(--color-text-dim)">${o.method.category}</td>
      <td style="font-family:monospace">${a}</td>
      <td style="font-family:monospace">${p}</td>
      <td style="text-align:right">${n}</td>
    </tr>`}r+=`</table>
    ${T?`<div style="margin-top:6px;font-size:0.72rem;color:var(--color-text-dim)">${h("acc.totalTime")}: ${(e/1e3).toFixed(1)}s</div>`:""}
  </div>`,t.innerHTML=r}function ie(){const t=S.querySelector("#graph-container");!t||y.length===0||(t.innerHTML=Le()+Pe())}function Le(){const t=re(),e=680,r=300,o=82,a=20,p=36,n=52,x=e-o-a,s=r-p-n,c=y.map(b=>b.totalEnergy),d=Math.min(...c),m=Math.max(...c),f=Math.max((m-d)*.15,.002),v=d-f,w=m+f,H=b=>p+s-(b-v)/(w-v)*s,i=x/K.length;let g=`<svg width="${e}" height="${r}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${r}" style="max-width:100%;">`;g+=`<rect x="${o}" y="${p}" width="${x}" height="${s}" fill="${t.surface}" rx="2"/>`;for(let b=0;b<=5;b++){const $=v+(w-v)*b/5,u=H($);g+=`<line x1="${o}" y1="${u}" x2="${o+x}" y2="${u}" stroke="${t.grid}" stroke-width="0.5"/>`,g+=`<text x="${o-6}" y="${u+3}" text-anchor="end" font-size="9" fill="${t.dim}">${$.toFixed(4)}</text>`}const z=K.filter(b=>b.type!=="dft").length,E=K.length-z,l=o+i*z;E>0&&(g+=`<line x1="${l}" y1="${p}" x2="${l}" y2="${p+s}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`);const k=o+i*z/2,M=o+i*(z+E/2);g+=`<text x="${k}" y="${r-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,E>0&&(g+=`<text x="${M}" y="${r-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`),g+=`<line x1="${o}" y1="${p}" x2="${o}" y2="${p+s}" stroke="${t.axis}" stroke-width="1"/>`,g+=`<line x1="${o}" y1="${p+s}" x2="${o+x}" y2="${p+s}" stroke="${t.axis}" stroke-width="1"/>`;const G=y[0].totalEnergy;for(const[b,$]of y.entries()){const u=K.indexOf($.method),O=q($.method.id),N=o+i*u+i/2,L=H($.totalEnergy);if($.method.type!=="hf"){const V=H(G),_=o+i*u+i*.15,pe=i*.7,ge=Math.min(L,V),he=Math.abs(V-L);g+=`<rect x="${_}" y="${ge}" width="${pe}" height="${he}" fill="${O}" opacity="0.25" rx="2"/>`}const de=o+i*u+i*.1,le=o+i*u+i*.9;g+=`<line x1="${de}" y1="${L}" x2="${le}" y2="${L}" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`,g+=`<text x="${N}" y="${L-8}" text-anchor="middle" font-size="8" fill="${O}" font-weight="600">${$.totalEnergy.toFixed(4)}</text>`,g+=`<text x="${N}" y="${p+s+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${$.method.label}</text>`,$.method.type==="dft"&&(g+=`<text x="${N}" y="${p+s+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${$.method.category}</text>`);const X=y[b-1];if(X&&X.method===K[u-1]&&u!==z){const V=H(X.totalEnergy),_=o+i*(u-1)+i/2;g+=`<line x1="${_}" y1="${V}" x2="${N}" y2="${L}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}}return g+=`<text x="${o+x/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${t.titleSvg}">${h("acc.graphTitle")}</text>`,g+=`<text x="14" y="${p+s/2}" text-anchor="middle" font-size="10" fill="${t.dim}" transform="rotate(-90,14,${p+s/2})">${h("acc.yEnergy")}</text>`,g+="</svg>",g}function Pe(){const t=re(),e=y.filter(l=>l.method.type!=="hf");if(e.length<1)return"";const r=680,o=200,a=82,p=20,n=28,x=48,s=r-a-p,c=o-n-x,d=e.length,m=s/d,f=e.map(l=>l.diffFromHF),w=Math.max(Math.abs(Math.min(...f)),Math.abs(Math.max(...f)),1)*1.2,H=l=>n+c/2-l/w*(c/2);let i=`<svg width="${r}" height="${o}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="max-width:100%;margin-top:8px;">`;i+=`<rect x="${a}" y="${n}" width="${s}" height="${c}" fill="${t.surface}" rx="2"/>`;const g=e.filter(l=>l.method.type==="postHF").length;if(g>0&&g<d){const l=a+m*g;i+=`<line x1="${l}" y1="${n}" x2="${l}" y2="${n+c}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}const z=4;for(let l=-z;l<=z;l++){const k=w*l/z,M=H(k);M<n||M>n+c||(i+=`<line x1="${a}" y1="${M}" x2="${a+s}" y2="${M}" stroke="${t.grid}" stroke-width="${l===0?1:.5}"/>`,i+=`<text x="${a-6}" y="${M+3}" text-anchor="end" font-size="8" fill="${t.dim}">${k.toFixed(0)}</text>`)}const E=H(0);i+=`<line x1="${a}" y1="${E}" x2="${a+s}" y2="${E}" stroke="${t.axis}" stroke-width="1"/>`,i+=`<line x1="${a}" y1="${n}" x2="${a}" y2="${n+c}" stroke="${t.axis}" stroke-width="1"/>`;for(let l=0;l<d;l++){const k=e[l],M=q(k.method.id),G=a+m*l+m/2,b=a+m*l+m*.2,$=m*.6,u=H(f[l]),O=Math.abs(u-E),N=Math.min(u,E);i+=`<rect x="${b}" y="${N}" width="${$}" height="${O}" fill="${M}" opacity="0.75" rx="2"/>`;const L=f[l]<0?u+12:u-5;i+=`<text x="${G}" y="${L}" text-anchor="middle" font-size="9" fill="${M}" font-weight="700">${f[l].toFixed(1)}</text>`,i+=`<text x="${G}" y="${n+c+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${k.method.label}</text>`,k.method.type==="dft"&&(i+=`<text x="${G}" y="${n+c+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${k.method.category}</text>`)}if(g>0&&g<d){const l=a+m*g/2,k=a+m*(g+(d-g)/2);i+=`<text x="${l}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,i+=`<text x="${k}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`}return i+=`<text x="${a+s/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${t.titleSvg}">${h("acc.diffTitle")}</text>`,i+=`<text x="14" y="${n+c/2}" text-anchor="middle" font-size="9" fill="${t.dim}" transform="rotate(-90,14,${n+c/2})">${h("acc.yDiff")}</text>`,i+="</svg>",i}let oe=!1;function Be(){if(oe)return;oe=!0;const t=document.createElement("style");t.textContent=`
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--color-bg);
      color: var(--color-text);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      min-height: 100vh;
    }
    .opt-page { max-width: 1040px; margin: 0 auto; padding: 16px 20px; }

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

    .acc-basis-select {
      width: 100%; padding: 6px 8px; border: 1px solid var(--color-border);
      border-radius: 6px; background: var(--color-surface);
      color: var(--color-text); font-size: 0.82rem;
    }

    .opt-run-btn {
      width: 100%; margin-top: 14px; padding: 10px; border: none; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer;
      background: var(--color-accent); color: var(--color-accent-on);
      transition: background 0.15s;
    }
    .opt-run-btn:hover:not([disabled]) { background: var(--color-accent-hover); }
    .opt-run-btn[disabled] { opacity: 0.6; cursor: not-allowed; }

    .opt-summary {
      margin-top: 14px; padding: 12px; background: var(--color-surface-alt);
      border-radius: 8px; border: 1px solid var(--color-border);
    }
    .opt-summary h3 {
      font-size: 0.82rem; color: var(--color-converged); margin-bottom: 8px;
    }
    .opt-summary table { width: 100%; font-size: 0.72rem; border-collapse: collapse; }
    .opt-summary th {
      font-size: 0.65rem; color: var(--color-text-dim); text-align: left;
      padding: 2px 4px; font-weight: 500;
    }
    .opt-summary td { padding: 3px 4px; }

    #graph-container { width: 100%; text-align: center; }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }

    /* ── Progress modal ── */
    .acc-prog-overlay {
      position: fixed; inset: 0; z-index: 9000;
      background: rgba(0,0,0,0.45);
      display: flex; align-items: center; justify-content: center;
    }
    .acc-prog-modal {
      background: var(--color-surface, #fff); border: 1px solid var(--color-border, #ddd);
      border-radius: 12px; padding: 20px 24px; width: 380px; max-width: 92vw;
      box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    }
    .acc-prog-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 10px;
    }
    .acc-prog-title { font-size: 0.9rem; font-weight: 600; color: var(--color-text); }
    .acc-prog-elapsed { font-size: 0.78rem; color: var(--color-text-dim); font-family: monospace; }

    .acc-prog-bar-wrap {
      height: 6px; background: var(--color-progress-bg, #e0e4ea);
      border-radius: 3px; margin-bottom: 14px; overflow: hidden;
    }
    .acc-prog-bar {
      height: 100%; background: var(--color-accent, #4a90d9);
      border-radius: 3px; transition: width 0.3s ease;
    }

    .acc-prog-list { display: flex; flex-direction: column; gap: 3px; }

    .acc-prog-sep {
      height: 1px; background: var(--color-border, #ddd);
      margin: 4px 0;
    }

    .acc-prog-row {
      display: flex; align-items: center; gap: 8px;
      padding: 4px 6px; border-radius: 5px; font-size: 0.78rem;
    }
    .acc-prog-active {
      background: var(--color-surface-alt, #f5f5f5);
    }
    .acc-prog-icon { width: 18px; text-align: center; flex-shrink: 0; }
    .acc-prog-label { font-weight: 600; width: 50px; }
    .acc-prog-cat { font-size: 0.65rem; color: var(--color-text-dim); width: 52px; }
    .acc-prog-status {
      flex: 1; text-align: right; font-size: 0.7rem;
      color: var(--color-text-dim); font-family: monospace;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .acc-prog-check { color: var(--color-converged, #2ecc71); font-weight: 700; }
    .acc-prog-skip { color: var(--color-text-dim, #999); }
    .acc-prog-pending { color: var(--color-text-dim, #ccc); font-size: 0.6rem; }
    .acc-prog-pending-row { opacity: 0.5; }
    .acc-prog-skipped { opacity: 0.4; }

    .acc-prog-spinner {
      display: inline-block; width: 14px; height: 14px;
      border: 2px solid var(--color-border, #ddd);
      border-top-color: var(--color-accent, #4a90d9);
      border-radius: 50%;
      animation: acc-spin 0.8s linear infinite;
    }
    @keyframes acc-spin { to { transform: rotate(360deg); } }

    .acc-prog-cancel-btn {
      display: block; width: 100%; margin-top: 14px;
      padding: 8px; border: 1px solid var(--color-error, #e74c3c);
      border-radius: 8px; font-size: 0.8rem; font-weight: 600;
      cursor: pointer; background: none;
      color: var(--color-error, #e74c3c);
    }
    .acc-prog-cancel-btn:hover { background: rgba(231,76,60,0.08); }

    /* ── Method toggle buttons ── */
    .acc-method-toggles { display: flex; flex-direction: column; gap: 5px; }
    .acc-method-group { display: flex; align-items: center; gap: 4px; }
    .acc-method-group-label {
      font-size: 0.6rem; color: var(--color-text-dim); font-weight: 500;
      letter-spacing: 0.03em; width: 40px; flex-shrink: 0;
    }
    .acc-method-group-btns { display: flex; gap: 3px; flex: 1; }
    .acc-method-btn {
      padding: 3px 0; border: 1px solid var(--color-border);
      border-radius: 4px; font-size: 0.7rem; font-weight: 600;
      cursor: pointer; background: var(--color-surface);
      color: var(--color-text-dim); transition: all 0.15s;
      flex: 1; text-align: center; min-width: 0;
    }
    .acc-method-btn:hover:not([disabled]) { background: var(--color-surface-alt); }
    .acc-method-btn.active {
      border-color: currentColor; background: var(--color-surface-alt);
      box-shadow: 0 0 0 1px currentColor;
    }
    .acc-method-btn.always-on {
      opacity: 0.7; cursor: default;
    }
    .acc-method-btn[disabled]:not(.always-on) { opacity: 0.5; cursor: not-allowed; }

    @media (max-width: 700px) {
      .opt-content { flex-direction: column; }
      .opt-controls { flex: none; }
    }
  `,document.head.appendChild(t)}xe();me();P();
