import"./escapeHtml-jWC1LhoW.js";import{i as le,c as pe,r as ge,t as h,a as he,b as xe,d as me,g as te}from"./nav-D9Q3wrGv.js";import{e as fe}from"./radioGroup-C7LT8iiA.js";const oe=[{id:"h2",labelKey:"ladder.scenH2",descKey:"ladder.descH2",charge:0,mult:1,xyz:`2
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
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"ladder.scenH2O",descKey:"ladder.descH2O",charge:0,mult:1,xyz:(()=>{const t=104*Math.PI/180,r=t/2,o=.96*Math.sin(r),a=.96*Math.cos(r);return`3
H2O
O  0.0  0.0  0.0
H  ${o.toFixed(6)}  0.0  ${a.toFixed(6)}
H  ${(-o).toFixed(6)}  0.0  ${a.toFixed(6)}`})()},{id:"nh3",labelKey:"ladder.scenNH3",descKey:"ladder.descNH3",charge:0,mult:1,xyz:(()=>{const r=Math.sqrt(.878983),o=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${r.toFixed(6)}  0.000000  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(r*o).toFixed(6)}  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(-r*o).toFixed(6)}  0.000000`].join(`
`)})()},{id:"ch4",labelKey:"ladder.scenCH4",descKey:"ladder.descCH4",charge:0,mult:1,xyz:(()=>{const t=1.089/Math.sqrt(3);return["5","CH4","C   0.000000  0.000000  0.000000",`H   ${t.toFixed(6)}  ${t.toFixed(6)}  ${t.toFixed(6)}`,`H   ${t.toFixed(6)}  ${(-t).toFixed(6)}  ${(-t).toFixed(6)}`,`H   ${(-t).toFixed(6)}  ${t.toFixed(6)}  ${(-t).toFixed(6)}`,`H   ${(-t).toFixed(6)}  ${(-t).toFixed(6)}  ${t.toFixed(6)}`].join(`
`)})()},{id:"co",labelKey:"ladder.scenCO",descKey:"ladder.descCO",charge:0,mult:1,xyz:`2
CO
C  0.0  0.0  0.0
O  0.0  0.0  1.128000`},{id:"n2",labelKey:"ladder.scenN2",descKey:"ladder.descN2",charge:0,mult:1,xyz:`2
N2
N  0.0  0.0  0.0
N  0.0  0.0  1.098000`},{id:"f2",labelKey:"ladder.scenF2",descKey:"ladder.descF2",charge:0,mult:1,xyz:`2
F2
F  0.0  0.0  0.0
F  0.0  0.0  1.412000`}],ue=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","aug-cc-pVDZ","def2-SVP","cc-pVTZ","def2-TZVP"],H=[{id:"HF",label:"HF",category:"Post-HF",type:"hf"},{id:"MP2",label:"MP2",category:"Post-HF",type:"postHF"},{id:"MP3",label:"MP3",category:"Post-HF",type:"postHF"},{id:"CCSD",label:"CCSD",category:"Post-HF",type:"postHF"},{id:"SVWN",label:"SVWN",category:"LDA",type:"dft",functional:"SVWN"},{id:"BLYP",label:"BLYP",category:"GGA",type:"dft",functional:"BLYP"},{id:"PBE",label:"PBE",category:"GGA",type:"dft",functional:"PBE"},{id:"B3LYP",label:"B3LYP",category:"Hybrid",type:"dft",functional:"B3LYP"}];let A=oe[0],G="STO-3G",T=new Set(H.map(e=>e.id)),b=[],C=!1,X=!1,N=!1,K=[],R=[],W=[],V=0,q=null,J=0,D="none";const Q=new Map;async function ye(e){const t=Q.get(e);if(t)return t;const r=`/GANSU-Lite/basis/${e.toLowerCase()}.gbs`,o=await fetch(r);if(!o.ok)throw new Error(`Failed to load basis set: ${e}`);const a=await o.text();return Q.set(e,a),a}const be={HF:"#1f77b4",MP2:"#2ca02c",MP3:"#ff7f0e",CCSD:"#d62728",SVWN:"#9467bd",BLYP:"#8c564b",PBE:"#e377c2",B3LYP:"#17becf"},$e={HF:"#4dabf7",MP2:"#51cf66",MP3:"#ffa94d",CCSD:"#ff6b6b",SVWN:"#b197fc",BLYP:"#c4956a",PBE:"#f59fda",B3LYP:"#66d9e8"};function O(e){return me()?$e[e]??"#ccc":be[e]??"#666"}function ve(){ae(),K=H.map(a=>T.has(a.id)?"pending":"skipped"),R=H.map(()=>0),W=H.map(a=>T.has(a.id)?"":"skipped"),J=performance.now(),V=0,D="none";const e=document.createElement("div");e.id="acc-progress-overlay",e.className="acc-prog-overlay";const t=document.createElement("div");t.className="acc-prog-modal",t.id="acc-progress-modal";const r=document.createElement("div");r.id="acc-progress-body";const o=document.createElement("button");o.id="acc-prog-cancel",o.className="acc-prog-cancel-btn",o.textContent=h("acc.stop"),o.addEventListener("click",()=>{o.disabled=!0,X=!0,_?.()}),t.append(r,o),e.appendChild(t),document.body.appendChild(e),q=setInterval(()=>{V=performance.now()-J;const a=document.getElementById("acc-prog-elapsed");a&&(a.textContent=(V/1e3).toFixed(1)+"s")},200),Y()}function Y(){const e=document.getElementById("acc-progress-body");if(!e)return;const r=(K.filter(s=>s==="done"||s==="skipped").length/H.length*100).toFixed(0),o=(V/1e3).toFixed(1),a=D==="wasm-simd"?"active":"inactive",d=D==="wasm"?"active":"inactive",n=D==="js"?"active":"inactive";let m=`
    <div class="acc-prog-header">
      <span class="acc-prog-title">${h("acc.running")}</span>
      <div class="pt-badges">
        <span class="pt-badge simd ${a}">SIMD</span>
        <span class="pt-badge ${d}">WASM</span>
        <span class="pt-badge ${n}">JS</span>
      </div>
      <span class="acc-prog-elapsed" id="acc-prog-elapsed">${o}s</span>
    </div>
    <div class="acc-prog-bar-wrap">
      <div class="acc-prog-bar" style="width:${r}%"></div>
    </div>
    <div class="acc-prog-list">`;for(let s=0;s<H.length;s++){const c=H[s],i=K[s],f=O(c.id);let y,v,w;if(i==="done"){const F=R[s]<1e3?`${R[s].toFixed(0)}ms`:`${(R[s]/1e3).toFixed(1)}s`;y='<span class="acc-prog-check">&#10003;</span>',v=F,w="acc-prog-done"}else i==="running"?(y='<span class="acc-prog-spinner"></span>',v=W[s]||"...",w="acc-prog-active"):i==="skipped"?(y='<span class="acc-prog-skip">&#8212;</span>',v="stopped",w="acc-prog-skipped"):(y='<span class="acc-prog-pending">&#9675;</span>',v="",w="acc-prog-pending-row");s===4&&(m+='<div class="acc-prog-sep"></div>'),m+=`
      <div class="acc-prog-row ${w}">
        <span class="acc-prog-icon">${y}</span>
        <span class="acc-prog-label" style="color:${f}">${c.label}</span>
        <span class="acc-prog-cat">${c.category}</span>
        <span class="acc-prog-status">${v}</span>
      </div>`}m+="</div>",e.innerHTML=m}function re(e,t,r){K[e]=t,r!==void 0&&(W[e]=r),Y()}function we(e,t){R[e]=t}function ke(e,t){let r=t;t.includes("Converged")?r=t:t.includes("ERIs")?r="ERI "+(t.match(/(\d+)%/)?.[0]??""):t.includes("nuclear")?r="V_nn":t.includes("one-electron")?r="1e integrals":t.includes("two-electron")?r="ERI":t.includes("transformation")?r="S^{-1/2}":t.includes("SAD")?r="SAD guess":t.includes("GWH")?r="GWH guess":t.includes("initial Fock")?r="H_core guess":t.includes("grid")?r="grid switch":t.includes("SCF did not")?r="not converged":t.includes("SCF iteration")&&(r=t.replace(/^.*?(SCF iteration)/,"$1")),W[e]=r,Y()}function ae(){q&&(clearInterval(q),q=null),document.getElementById("acc-progress-overlay")?.remove()}const E=document.getElementById("app");function P(){const e=A.id==="h2";!e&&G==="cc-pVTZ"&&(G="cc-pVDZ");const t=ue.map(c=>{const i=c==="cc-pVTZ"&&!e?"disabled":"";return`<option value="${c}" ${c===G?"selected":""} ${i}>${c}${i?" (H₂ only)":""}</option>`}).join("");E.innerHTML=`
    <div class="opt-page">
      ${ge("accuracy")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${h("acc.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${h("acc.basis")}</h2>
          <select id="basis-select" class="acc-basis-select" ${C?"disabled":""}>
            ${t}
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
            ${!N&&!C?`<p class="opt-hint">${h("acc.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,ze();const r=E.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const c of oe){const i=document.createElement("div");i.className="opt-scenario-card"+(c.id===A.id?" selected":""),i.innerHTML=`<strong>${h(c.labelKey)}</strong><span class="conv-desc">${h(c.descKey)}</span>`,i.addEventListener("click",()=>{C||(A=c,b=[],N=!1,P())}),o.appendChild(i)}r.appendChild(o),fe(r,{label:h("acc.molecule")}),E.querySelector("#basis-select").addEventListener("change",c=>{G=c.target.value,P()});const a=E.querySelector("#method-toggles"),d=document.createElement("div");d.className="acc-method-group",d.innerHTML='<span class="acc-method-group-label">Post-HF</span>';const n=document.createElement("div");n.className="acc-method-group-btns",d.appendChild(n);const m=document.createElement("div");m.className="acc-method-group",m.innerHTML='<span class="acc-method-group-label">DFT</span>';const s=document.createElement("div");s.className="acc-method-group-btns",m.appendChild(s);for(const c of H){const i=document.createElement("button"),f=c.type==="hf",y=T.has(c.id);i.className="acc-method-btn"+(y?" active":"")+(f?" always-on":""),i.textContent=c.label,i.disabled=C||f,i.style.color=y?O(c.id):"",i.title=f?"HF is always required":"",i.addEventListener("click",()=>{C||f||(T.has(c.id)?T.delete(c.id):T.add(c.id),P())}),c.type==="hf"||c.type==="postHF"?n.appendChild(i):s.appendChild(i)}a.appendChild(d),a.appendChild(m),E.querySelector("#nav-theme").addEventListener("click",()=>{he(),P()}),E.querySelector("#nav-lang").addEventListener("click",()=>{xe(),P()}),E.querySelector("#run-btn").addEventListener("click",()=>{C||He()}),b.length>0&&(ne(),ce())}let _=null;async function He(){C=!0,X=!1,b=[],N=!1,P(),ve();const e=A;try{const t=await ye(G);if(X)throw new Error("Cancelled");const r=new Worker(new URL("/GANSU-Lite/assets/accuracyWorker-CBqo8vDj.js",import.meta.url),{type:"module"});r.postMessage({type:"run",xyzText:e.xyz,basisGBS:t,charge:e.charge,multiplicity:e.mult,selectedMethods:Array.from(T),baseUrl:"/GANSU-Lite/"}),await new Promise((o,a)=>{_=()=>a(new Error("Cancelled")),r.onmessage=d=>{const n=d.data;switch(n.type){case"method-state":re(n.index,n.state,n.info);break;case"method-info":ke(n.index,n.msg);break;case"method-time":we(n.index,n.ms);break;case"backend":D=n.backend,Y();break;case"method-result":b.push({method:H[n.methodIndex],totalEnergy:n.totalEnergy,diffFromHF:n.diffFromHF,timeMs:n.timeMs}),ne(),ce();break;case"done":o();break;case"error":a(new Error(n.message));break}},r.onerror=d=>{a(new Error(d.message||"Worker failed"))}}).finally(()=>{r.terminate(),_=null})}catch(t){t instanceof Error&&t.message==="Cancelled"?Fe(0):console.error("Accuracy computation error:",t)}Me()}function Fe(e){for(let t=e;t<H.length;t++)(K[t]==="pending"||K[t]==="running")&&re(t,"skipped")}function Me(){C=!1,N=!0,setTimeout(()=>{ae(),P()},600)}function ce(){const e=E.querySelector("#summary-area");if(!e||b.length===0)return;const t=b.reduce((o,a)=>o+a.timeMs,0);let r=`<div class="opt-summary">
    <h3>${N?h("acc.done"):h("acc.running")}</h3>
    <table>
      <tr>
        <th>${h("acc.colMethod")}</th>
        <th>${h("acc.colCategory")}</th>
        <th>${h("acc.colEnergy")}</th>
        <th>${h("acc.colDiff")}</th>
        <th>${h("acc.colTime")}</th>
      </tr>`;for(const o of b){const a=o.totalEnergy.toFixed(6),d=o.method.type==="hf"?"—":`${o.diffFromHF.toFixed(2)} mEh`,n=o.timeMs<1e3?`${o.timeMs.toFixed(0)}ms`:`${(o.timeMs/1e3).toFixed(1)}s`,m=O(o.method.id);r+=`<tr>
      <td><span style="color:${m};font-weight:600">${o.method.label}</span></td>
      <td style="font-size:0.65rem;color:var(--color-text-dim)">${o.method.category}</td>
      <td style="font-family:monospace">${a}</td>
      <td style="font-family:monospace">${d}</td>
      <td style="text-align:right">${n}</td>
    </tr>`}r+=`</table>
    ${N?`<div style="margin-top:6px;font-size:0.72rem;color:var(--color-text-dim)">${h("acc.totalTime")}: ${(t/1e3).toFixed(1)}s</div>`:""}
  </div>`,e.innerHTML=r}function ne(){const e=E.querySelector("#graph-container");!e||b.length===0||(e.innerHTML=Ce()+Se())}function Ce(){const e=te(),t=680,r=300,o=82,a=20,d=36,n=52,m=t-o-a,s=r-d-n,c=b.map(g=>g.totalEnergy),i=Math.min(...c),f=Math.max(...c),y=Math.max((f-i)*.15,.002),v=i-y,w=f+y,F=g=>d+s-(g-v)/(w-v)*s,u=b.length,p=m/H.length;let x=`<svg width="${t}" height="${r}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${r}" style="max-width:100%;">`;x+=`<rect x="${o}" y="${d}" width="${m}" height="${s}" fill="${e.surface}" rx="2"/>`;for(let g=0;g<=5;g++){const $=v+(w-v)*g/5,S=F($);x+=`<line x1="${o}" y1="${S}" x2="${o+m}" y2="${S}" stroke="${e.grid}" stroke-width="0.5"/>`,x+=`<text x="${o-6}" y="${S+3}" text-anchor="end" font-size="9" fill="${e.dim}">${$.toFixed(4)}</text>`}const B=o+p*4;x+=`<line x1="${B}" y1="${d}" x2="${B}" y2="${d+s}" stroke="${e.grid}" stroke-width="1" stroke-dasharray="4,3"/>`;const l=o+p*2,k=o+p*6;x+=`<text x="${l}" y="${r-4}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">Post-HF</text>`,x+=`<text x="${k}" y="${r-4}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">DFT</text>`,x+=`<line x1="${o}" y1="${d}" x2="${o}" y2="${d+s}" stroke="${e.axis}" stroke-width="1"/>`,x+=`<line x1="${o}" y1="${d+s}" x2="${o+m}" y2="${d+s}" stroke="${e.axis}" stroke-width="1"/>`;const M=b[0].totalEnergy;for(let g=0;g<u;g++){const $=b[g],S=O($.method.id),z=o+p*g+p/2,L=F($.totalEnergy);if($.method.type!=="hf"){const I=F(M),Z=o+p*g+p*.15,se=p*.7,ie=Math.min(L,I),de=Math.abs(I-L);x+=`<rect x="${Z}" y="${ie}" width="${se}" height="${de}" fill="${S}" opacity="0.25" rx="2"/>`}const j=o+p*g+p*.1,U=o+p*g+p*.9;if(x+=`<line x1="${j}" y1="${L}" x2="${U}" y2="${L}" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,x+=`<text x="${z}" y="${L-8}" text-anchor="middle" font-size="8" fill="${S}" font-weight="600">${$.totalEnergy.toFixed(4)}</text>`,x+=`<text x="${z}" y="${d+s+14}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">${$.method.label}</text>`,$.method.type==="dft"&&(x+=`<text x="${z}" y="${d+s+25}" text-anchor="middle" font-size="7" fill="${e.dim}" opacity="0.7">${$.method.category}</text>`),g>0&&g!==4){const I=F(b[g-1].totalEnergy),Z=o+p*(g-1)+p/2;x+=`<line x1="${Z}" y1="${I}" x2="${z}" y2="${L}" stroke="${e.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}}return x+=`<text x="${o+m/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${e.titleSvg}">${h("acc.graphTitle")}</text>`,x+=`<text x="14" y="${d+s/2}" text-anchor="middle" font-size="10" fill="${e.dim}" transform="rotate(-90,14,${d+s/2})">${h("acc.yEnergy")}</text>`,x+="</svg>",x}function Se(){const e=te(),t=b.filter(l=>l.method.type!=="hf");if(t.length<1)return"";const r=680,o=200,a=82,d=20,n=28,m=48,s=r-a-d,c=o-n-m,i=t.length,f=s/i,y=t.map(l=>l.diffFromHF),w=Math.max(Math.abs(Math.min(...y)),Math.abs(Math.max(...y)),1)*1.2,F=l=>n+c/2-l/w*(c/2);let u=`<svg width="${r}" height="${o}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="max-width:100%;margin-top:8px;">`;u+=`<rect x="${a}" y="${n}" width="${s}" height="${c}" fill="${e.surface}" rx="2"/>`;const p=t.filter(l=>l.method.type==="postHF").length;if(p>0&&p<i){const l=a+f*p;u+=`<line x1="${l}" y1="${n}" x2="${l}" y2="${n+c}" stroke="${e.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}const x=4;for(let l=-x;l<=x;l++){const k=w*l/x,M=F(k);M<n||M>n+c||(u+=`<line x1="${a}" y1="${M}" x2="${a+s}" y2="${M}" stroke="${e.grid}" stroke-width="${l===0?1:.5}"/>`,u+=`<text x="${a-6}" y="${M+3}" text-anchor="end" font-size="8" fill="${e.dim}">${k.toFixed(0)}</text>`)}const B=F(0);u+=`<line x1="${a}" y1="${B}" x2="${a+s}" y2="${B}" stroke="${e.axis}" stroke-width="1"/>`,u+=`<line x1="${a}" y1="${n}" x2="${a}" y2="${n+c}" stroke="${e.axis}" stroke-width="1"/>`;for(let l=0;l<i;l++){const k=t[l],M=O(k.method.id),g=a+f*l+f/2,$=a+f*l+f*.2,S=f*.6,z=F(y[l]),L=Math.abs(z-B),j=Math.min(z,B);u+=`<rect x="${$}" y="${j}" width="${S}" height="${L}" fill="${M}" opacity="0.75" rx="2"/>`;const U=y[l]<0?z+12:z-5;u+=`<text x="${g}" y="${U}" text-anchor="middle" font-size="9" fill="${M}" font-weight="700">${y[l].toFixed(1)}</text>`,u+=`<text x="${g}" y="${n+c+14}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">${k.method.label}</text>`,k.method.type==="dft"&&(u+=`<text x="${g}" y="${n+c+25}" text-anchor="middle" font-size="7" fill="${e.dim}" opacity="0.7">${k.method.category}</text>`)}if(p>0&&p<i){const l=a+f*p/2,k=a+f*(p+(i-p)/2);u+=`<text x="${l}" y="${o-4}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">Post-HF</text>`,u+=`<text x="${k}" y="${o-4}" text-anchor="middle" font-size="9" fill="${e.dim}" font-weight="600">DFT</text>`}return u+=`<text x="${a+s/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${e.titleSvg}">${h("acc.diffTitle")}</text>`,u+=`<text x="14" y="${n+c/2}" text-anchor="middle" font-size="9" fill="${e.dim}" transform="rotate(-90,14,${n+c/2})">${h("acc.yDiff")}</text>`,u+="</svg>",u}let ee=!1;function ze(){if(ee)return;ee=!0;const e=document.createElement("style");e.textContent=`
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
  `,document.head.appendChild(e)}le();pe();P();
