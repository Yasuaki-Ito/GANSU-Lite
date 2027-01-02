import"./escapeHtml-C3X9h4FT.js";import{i as me,d as fe,r as ue,t as h,f as ye,a as be,b as $e,h as ve,g as ae}from"./nav-s-bM2BaM.js";import{o as we}from"./modalDialog-6iQZeHaI.js";const ce=[{id:"h2",labelKey:"ladder.scenH2",descKey:"ladder.descH2",charge:0,mult:1,xyz:`2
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
F  0.0  0.0  1.412000`}],ke=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","aug-cc-pVDZ","def2-SVP","cc-pVTZ","def2-TZVP"],H=[{id:"HF",label:"HF",category:"Post-HF",type:"hf"},{id:"MP2",label:"MP2",category:"Post-HF",type:"postHF"},{id:"MP3",label:"MP3",category:"Post-HF",type:"postHF"},{id:"CCSD",label:"CCSD",category:"Post-HF",type:"postHF"},{id:"SVWN",label:"SVWN",category:"LDA",type:"dft",functional:"SVWN"},{id:"BLYP",label:"BLYP",category:"GGA",type:"dft",functional:"BLYP"},{id:"PBE",label:"PBE",category:"GGA",type:"dft",functional:"PBE"},{id:"B3LYP",label:"B3LYP",category:"Hybrid",type:"dft",functional:"B3LYP"}];let W=ce[0],G="STO-3G",T=new Set(H.map(t=>t.id)),y=[],K=[],S=!1,J=!1,B=!1,R=[],O=[],U=[],Y=0,j=null,te=0,I="none";const oe=new Map;async function Fe(t){const e=oe.get(t);if(e)return e;const r=`/GANSU-Lite/basis/${t.toLowerCase()}.gbs`,o=await fetch(r);if(!o.ok)throw new Error(`Failed to load basis set: ${t}`);const a=await o.text();return oe.set(t,a),a}const He={HF:"#1f77b4",MP2:"#2ca02c",MP3:"#ff7f0e",CCSD:"#d62728",SVWN:"#9467bd",BLYP:"#8c564b",PBE:"#e377c2",B3LYP:"#17becf"},Me={HF:"#4dabf7",MP2:"#51cf66",MP3:"#ffa94d",CCSD:"#ff6b6b",SVWN:"#b197fc",BLYP:"#c4956a",PBE:"#f59fda",B3LYP:"#66d9e8"};function V(t){return ve()?Me[t]??"#ccc":He[t]??"#666"}function Ce(){se(),R=H.map(a=>T.has(a.id)?"pending":"skipped"),O=H.map(()=>0),U=H.map(a=>T.has(a.id)?"":"skipped"),te=performance.now(),Y=0,I="none";const t=document.createElement("div");t.id="acc-progress-overlay",t.className="acc-prog-overlay";const e=document.createElement("div");e.className="acc-prog-modal",e.id="acc-progress-modal";const r=document.createElement("div");r.id="acc-progress-body";const o=document.createElement("button");o.id="acc-prog-cancel",o.className="acc-prog-cancel-btn",o.textContent=h("acc.stop"),o.addEventListener("click",()=>{o.disabled=!0,J=!0,ee?.()}),e.append(r,o),t.appendChild(e),document.body.appendChild(t),Q=we(e,h("acc.running"),()=>o.click()),j=setInterval(()=>{Y=performance.now()-te;const a=document.getElementById("acc-prog-elapsed");a&&(a.textContent=(Y/1e3).toFixed(1)+"s")},200),Z()}function Z(){const t=document.getElementById("acc-progress-body");if(!t)return;const r=(R.filter(s=>s==="done"||s==="skipped").length/H.length*100).toFixed(0),o=(Y/1e3).toFixed(1),a=I==="wasm-simd"?"active":"inactive",l=I==="wasm"?"active":"inactive",n=I==="js"?"active":"inactive";let x=`
    <div class="acc-prog-header">
      <span class="acc-prog-title">${h("acc.running")}</span>
      <div class="pt-badges">
        <span class="pt-badge simd ${a}">SIMD</span>
        <span class="pt-badge ${l}">WASM</span>
        <span class="pt-badge ${n}">JS</span>
      </div>
      <span class="acc-prog-elapsed" id="acc-prog-elapsed">${o}s</span>
    </div>
    <div class="acc-prog-bar-wrap">
      <div class="acc-prog-bar" style="width:${r}%"></div>
    </div>
    <div class="acc-prog-list">`;for(let s=0;s<H.length;s++){const c=H[s],i=R[s],m=V(c.id);let f,v,w;if(i==="done"){const M=O[s]<1e3?`${O[s].toFixed(0)}ms`:`${(O[s]/1e3).toFixed(1)}s`;f='<span class="acc-prog-check">&#10003;</span>',v=M,w="acc-prog-done"}else i==="running"?(f='<span class="acc-prog-spinner"></span>',v=U[s]||"...",w="acc-prog-active"):i==="skipped"?(f='<span class="acc-prog-skip">&#8212;</span>',v=h("acc.stopped"),w="acc-prog-skipped"):(f='<span class="acc-prog-pending">&#9675;</span>',v="",w="acc-prog-pending-row");s===4&&(x+='<div class="acc-prog-sep"></div>'),x+=`
      <div class="acc-prog-row ${w}">
        <span class="acc-prog-icon">${f}</span>
        <span class="acc-prog-label" style="color:${m}">${c.label}</span>
        <span class="acc-prog-cat">${c.category}</span>
        <span class="acc-prog-status">${v}</span>
      </div>`}x+="</div>",t.innerHTML=x}function ne(t,e,r){R[t]=e,r!==void 0&&(U[t]=r),Z()}function Se(t,e){O[t]=e}function ze(t,e){let r=e;e.includes("Converged")?r=e:e.includes("ERIs")?r="ERI "+(e.match(/(\d+)%/)?.[0]??""):e.includes("nuclear")?r="V_nn":e.includes("one-electron")?r="1e integrals":e.includes("two-electron")?r="ERI":e.includes("transformation")?r="S^{-1/2}":e.includes("SAD")?r="SAD guess":e.includes("GWH")?r="GWH guess":e.includes("initial Fock")?r="H_core guess":e.includes("grid")?r="grid switch":e.includes("SCF did not")?r="not converged":e.includes("SCF iteration")&&(r=e.replace(/^.*?(SCF iteration)/,"$1")),U[t]=r,Z()}let Q=null;function se(){j&&(clearInterval(j),j=null),Q?.(),Q=null,document.getElementById("acc-progress-overlay")?.remove()}const F=document.getElementById("app");function P(){const t=W.id==="h2";!t&&G==="cc-pVTZ"&&(G="cc-pVDZ");const e=ke.map(c=>{const i=c==="cc-pVTZ"&&!t?"disabled":"";return`<option value="${c}" ${c===G?"selected":""} ${i}>${c}${i?" (H₂ only)":""}</option>`}).join("");F.innerHTML=`
    <div class="opt-page">
      ${ue("accuracy")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${h("acc.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${h("acc.basis")}</h2>
          <select id="basis-select" class="acc-basis-select" ${S?"disabled":""}>
            ${e}
          </select>

          <h2>${h("acc.colMethod")}</h2>
          <div class="acc-method-toggles" id="method-toggles"></div>

          <button id="run-btn" class="opt-run-btn" ${S?"disabled":""}>
            ${S?h("acc.running"):h("acc.run")}
          </button>

          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!B&&!S?`<p class="opt-hint">${h("acc.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,Ne();const r=F.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const c of ce){const i=document.createElement("div");i.className="opt-scenario-card"+(c.id===W.id?" selected":""),i.innerHTML=`<strong>${h(c.labelKey)}</strong><span class="conv-desc">${h(c.descKey)}</span>`,i.addEventListener("click",()=>{S||(W=c,y=[],B=!1,P())}),o.appendChild(i)}r.appendChild(o),ye(r,{label:h("acc.molecule")}),F.querySelector("#basis-select").addEventListener("change",c=>{G=c.target.value,y=[],B=!1,P(),F.querySelector("#basis-select")?.focus()});const a=F.querySelector("#method-toggles"),l=document.createElement("div");l.className="acc-method-group",l.setAttribute("role","group"),l.setAttribute("aria-label","Post-HF"),l.innerHTML='<span class="acc-method-group-label">Post-HF</span>';const n=document.createElement("div");n.className="acc-method-group-btns",l.appendChild(n);const x=document.createElement("div");x.className="acc-method-group",x.setAttribute("role","group"),x.setAttribute("aria-label","DFT"),x.innerHTML='<span class="acc-method-group-label">DFT</span>';const s=document.createElement("div");s.className="acc-method-group-btns",x.appendChild(s);for(const c of H){const i=document.createElement("button"),m=c.type==="hf",f=T.has(c.id);i.className="acc-method-btn"+(f?" active":"")+(m?" always-on":""),i.textContent=c.label,i.dataset.method=c.id,i.setAttribute("aria-pressed",String(f)),i.disabled=S||m,i.style.color=f?V(c.id):"",i.title=m?h("acc.hfRequired"):"",i.addEventListener("click",()=>{S||m||(T.has(c.id)?T.delete(c.id):T.add(c.id),P(),F.querySelector(`[data-method="${c.id}"]`)?.focus())}),c.type==="hf"||c.type==="postHF"?n.appendChild(i):s.appendChild(i)}a.appendChild(l),a.appendChild(x),F.querySelector("#nav-theme").addEventListener("click",()=>{be(),P()}),F.querySelector("#nav-lang").addEventListener("click",()=>{$e(),P()}),F.querySelector("#run-btn").addEventListener("click",()=>{S||Ee()}),y.length>0&&(de(),ie())}let ee=null;async function Ee(){S=!0,J=!1,y=[],K=H.filter(e=>T.has(e.id)),B=!1,P(),Ce();const t=W;try{const e=await Fe(G);if(J)throw new Error("Cancelled");const r=new Worker(new URL("/GANSU-Lite/assets/accuracyWorker-Brb6RVX-.js",import.meta.url),{type:"module"});r.postMessage({type:"run",xyzText:t.xyz,basisGBS:e,charge:t.charge,multiplicity:t.mult,selectedMethods:Array.from(T),baseUrl:"/GANSU-Lite/"}),await new Promise((o,a)=>{ee=()=>a(new Error("Cancelled")),r.onmessage=l=>{const n=l.data;switch(n.type){case"method-state":ne(n.index,n.state,n.info);break;case"method-info":ze(n.index,n.msg);break;case"method-time":Se(n.index,n.ms);break;case"backend":I=n.backend,Z();break;case"method-result":y.push({method:H[n.methodIndex],totalEnergy:n.totalEnergy,diffFromHF:n.diffFromHF,timeMs:n.timeMs}),de(),ie();break;case"done":o();break;case"error":a(new Error(n.message));break}},r.onerror=l=>{a(new Error(l.message||"Worker failed"))}}).finally(()=>{r.terminate(),ee=null})}catch(e){e instanceof Error&&e.message==="Cancelled"?Le(0):console.error("Accuracy computation error:",e)}Pe()}function Le(t){for(let e=t;e<H.length;e++)(R[e]==="pending"||R[e]==="running")&&ne(e,"skipped")}function Pe(){S=!1,B=!0,setTimeout(()=>{P(),se()},600)}function ie(){const t=F.querySelector("#summary-area");if(!t||y.length===0)return;const e=y.reduce((o,a)=>o+a.timeMs,0);let r=`<div class="opt-summary">
    <h3>${B?h("acc.done"):h("acc.running")}</h3>
    <table>
      <tr>
        <th>${h("acc.colMethod")}</th>
        <th>${h("acc.colCategory")}</th>
        <th>${h("acc.colEnergy")}</th>
        <th>${h("acc.colDiff")}</th>
        <th>${h("acc.colTime")}</th>
      </tr>`;for(const o of y){const a=o.totalEnergy.toFixed(6),l=o.method.type==="hf"?"—":`${o.diffFromHF.toFixed(2)} mEh`,n=o.timeMs<1e3?`${o.timeMs.toFixed(0)}ms`:`${(o.timeMs/1e3).toFixed(1)}s`,x=V(o.method.id);r+=`<tr>
      <td><span style="color:${x};font-weight:600">${o.method.label}</span></td>
      <td style="font-size:0.65rem;color:var(--color-text-dim)">${o.method.category}</td>
      <td style="font-family:monospace">${a}</td>
      <td style="font-family:monospace">${l}</td>
      <td style="text-align:right">${n}</td>
    </tr>`}r+=`</table>
    ${B?`<div style="margin-top:6px;font-size:0.72rem;color:var(--color-text-dim)">${h("acc.totalTime")}: ${(e/1e3).toFixed(1)}s</div>`:""}
  </div>`,t.innerHTML=r}function de(){const t=F.querySelector("#graph-container");!t||y.length===0||(t.innerHTML=Te()+Be())}function Te(){const t=ae(),e=680,r=300,o=82,a=20,l=36,n=52,x=e-o-a,s=r-l-n,c=y.map(b=>b.totalEnergy),i=Math.min(...c),m=Math.max(...c),f=Math.max((m-i)*.15,.002),v=i-f,w=m+f,M=b=>l+s-(b-v)/(w-v)*s,d=x/K.length;let g=`<svg width="${e}" height="${r}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${r}" style="max-width:100%;">`;g+=`<rect x="${o}" y="${l}" width="${x}" height="${s}" fill="${t.surface}" rx="2"/>`;for(let b=0;b<=5;b++){const $=v+(w-v)*b/5,u=M($);g+=`<line x1="${o}" y1="${u}" x2="${o+x}" y2="${u}" stroke="${t.grid}" stroke-width="0.5"/>`,g+=`<text x="${o-6}" y="${u+3}" text-anchor="end" font-size="9" fill="${t.dim}">${$.toFixed(4)}</text>`}const z=K.filter(b=>b.type!=="dft").length,E=K.length-z,p=o+d*z;E>0&&(g+=`<line x1="${p}" y1="${l}" x2="${p}" y2="${l+s}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`);const k=o+d*z/2,C=o+d*(z+E/2);g+=`<text x="${k}" y="${r-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,E>0&&(g+=`<text x="${C}" y="${r-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`),g+=`<line x1="${o}" y1="${l}" x2="${o}" y2="${l+s}" stroke="${t.axis}" stroke-width="1"/>`,g+=`<line x1="${o}" y1="${l+s}" x2="${o+x}" y2="${l+s}" stroke="${t.axis}" stroke-width="1"/>`;const A=y[0].totalEnergy;for(const[b,$]of y.entries()){const u=K.indexOf($.method),D=V($.method.id),N=o+d*u+d/2,L=M($.totalEnergy);if($.method.type!=="hf"){const q=M(A),_=o+d*u+d*.15,ge=d*.7,he=Math.min(L,q),xe=Math.abs(q-L);g+=`<rect x="${_}" y="${he}" width="${ge}" height="${xe}" fill="${D}" opacity="0.25" rx="2"/>`}const le=o+d*u+d*.1,pe=o+d*u+d*.9;g+=`<line x1="${le}" y1="${L}" x2="${pe}" y2="${L}" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`,g+=`<text x="${N}" y="${L-8}" text-anchor="middle" font-size="8" fill="${D}" font-weight="600">${$.totalEnergy.toFixed(4)}</text>`,g+=`<text x="${N}" y="${l+s+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${$.method.label}</text>`,$.method.type==="dft"&&(g+=`<text x="${N}" y="${l+s+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${$.method.category}</text>`);const X=y[b-1];if(X&&X.method===K[u-1]&&u!==z){const q=M(X.totalEnergy),_=o+d*(u-1)+d/2;g+=`<line x1="${_}" y1="${q}" x2="${N}" y2="${L}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}}return g+=`<text x="${o+x/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${t.titleSvg}">${h("acc.graphTitle")}</text>`,g+=`<text x="14" y="${l+s/2}" text-anchor="middle" font-size="10" fill="${t.dim}" transform="rotate(-90,14,${l+s/2})">${h("acc.yEnergy")}</text>`,g+="</svg>",g}function Be(){const t=ae(),e=y.filter(p=>p.method.type!=="hf");if(e.length<1)return"";const r=680,o=200,a=82,l=20,n=28,x=48,s=r-a-l,c=o-n-x,i=e.length,m=s/i,f=e.map(p=>p.diffFromHF),w=Math.max(Math.abs(Math.min(...f)),Math.abs(Math.max(...f)),1)*1.2,M=p=>n+c/2-p/w*(c/2);let d=`<svg width="${r}" height="${o}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="max-width:100%;margin-top:8px;">`;d+=`<rect x="${a}" y="${n}" width="${s}" height="${c}" fill="${t.surface}" rx="2"/>`;const g=e.filter(p=>p.method.type==="postHF").length;if(g>0&&g<i){const p=a+m*g;d+=`<line x1="${p}" y1="${n}" x2="${p}" y2="${n+c}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}const z=4;for(let p=-z;p<=z;p++){const k=w*p/z,C=M(k);C<n||C>n+c||(d+=`<line x1="${a}" y1="${C}" x2="${a+s}" y2="${C}" stroke="${t.grid}" stroke-width="${p===0?1:.5}"/>`,d+=`<text x="${a-6}" y="${C+3}" text-anchor="end" font-size="8" fill="${t.dim}">${k.toFixed(0)}</text>`)}const E=M(0);d+=`<line x1="${a}" y1="${E}" x2="${a+s}" y2="${E}" stroke="${t.axis}" stroke-width="1"/>`,d+=`<line x1="${a}" y1="${n}" x2="${a}" y2="${n+c}" stroke="${t.axis}" stroke-width="1"/>`;for(let p=0;p<i;p++){const k=e[p],C=V(k.method.id),A=a+m*p+m/2,b=a+m*p+m*.2,$=m*.6,u=M(f[p]),D=Math.abs(u-E),N=Math.min(u,E);d+=`<rect x="${b}" y="${N}" width="${$}" height="${D}" fill="${C}" opacity="0.75" rx="2"/>`;const L=f[p]<0?u+12:u-5;d+=`<text x="${A}" y="${L}" text-anchor="middle" font-size="9" fill="${C}" font-weight="700">${f[p].toFixed(1)}</text>`,d+=`<text x="${A}" y="${n+c+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${k.method.label}</text>`,k.method.type==="dft"&&(d+=`<text x="${A}" y="${n+c+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${k.method.category}</text>`)}if(g>0&&g<i){const p=a+m*g/2,k=a+m*(g+(i-g)/2);d+=`<text x="${p}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,d+=`<text x="${k}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`}return d+=`<text x="${a+s/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${t.titleSvg}">${h("acc.diffTitle")}</text>`,d+=`<text x="14" y="${n+c/2}" text-anchor="middle" font-size="9" fill="${t.dim}" transform="rotate(-90,14,${n+c/2})">${h("acc.yDiff")}</text>`,d+="</svg>",d}let re=!1;function Ne(){if(re)return;re=!0;const t=document.createElement("style");t.textContent=`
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
  `,document.head.appendChild(t)}me();fe();P();
