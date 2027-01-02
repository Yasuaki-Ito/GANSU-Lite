import{l as ge}from"./escapeHtml-BriGDL7_.js";import{i as me}from"./pageStyles-f51D9732.js";import{i as fe,d as xe,r as ye,t as g,f as ue,b as $e,c as be,h as ve,g as oe}from"./nav-C484Wxoo.js";import{o as we}from"./modalDialog-6iQZeHaI.js";const ce=[{id:"h2",labelKey:"ladder.scenH2",descKey:"ladder.descH2",charge:0,mult:1,xyz:`2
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
F  0.0  0.0  0.917000`},{id:"h2o",labelKey:"ladder.scenH2O",descKey:"ladder.descH2O",charge:0,mult:1,xyz:(()=>{const e=104*Math.PI/180,c=e/2,o=.96*Math.sin(c),n=.96*Math.cos(c);return`3
H2O
O  0.0  0.0  0.0
H  ${o.toFixed(6)}  0.0  ${n.toFixed(6)}
H  ${(-o).toFixed(6)}  0.0  ${n.toFixed(6)}`})()},{id:"nh3",labelKey:"ladder.scenNH3",descKey:"ladder.descNH3",charge:0,mult:1,xyz:(()=>{const c=Math.sqrt(.878983),o=Math.sqrt(3)/2;return["4","NH3",`N   0.000000  0.000000  ${.381.toFixed(6)}`,`H   ${c.toFixed(6)}  0.000000  0.000000`,`H   ${(-c/2).toFixed(6)}  ${(c*o).toFixed(6)}  0.000000`,`H   ${(-c/2).toFixed(6)}  ${(-c*o).toFixed(6)}  0.000000`].join(`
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
F  0.0  0.0  1.412000`}],He=["STO-3G","STO-6G","3-21G","6-31G","6-31G(d,p)","cc-pVDZ","aug-cc-pVDZ","def2-SVP","cc-pVTZ","def2-TZVP"],k=[{id:"HF",label:"HF",category:"Post-HF",type:"hf"},{id:"MP2",label:"MP2",category:"Post-HF",type:"postHF"},{id:"MP3",label:"MP3",category:"Post-HF",type:"postHF"},{id:"CCSD",label:"CCSD",category:"Post-HF",type:"postHF"},{id:"SVWN",label:"SVWN",category:"LDA",type:"dft",functional:"SVWN"},{id:"BLYP",label:"BLYP",category:"GGA",type:"dft",functional:"BLYP"},{id:"PBE",label:"PBE",category:"GGA",type:"dft",functional:"PBE"},{id:"B3LYP",label:"B3LYP",category:"Hybrid",type:"dft",functional:"B3LYP"}];let W=ce[0],A="STO-3G",T=new Set(k.map(t=>t.id)),u=[],K=[],S=!1,J=!1,B=!1,D=[],G=[],Z=[],Y=0,j=null,te=0,I="none";const Fe={HF:"#1f77b4",MP2:"#2ca02c",MP3:"#ff7f0e",CCSD:"#d62728",SVWN:"#9467bd",BLYP:"#8c564b",PBE:"#e377c2",B3LYP:"#17becf"},ke={HF:"#4dabf7",MP2:"#51cf66",MP3:"#ffa94d",CCSD:"#ff6b6b",SVWN:"#b197fc",BLYP:"#c4956a",PBE:"#f59fda",B3LYP:"#66d9e8"};function q(t){return ve()?ke[t]??"#ccc":Fe[t]??"#666"}function Me(){ne(),D=k.map(n=>T.has(n.id)?"pending":"skipped"),G=k.map(()=>0),Z=k.map(n=>T.has(n.id)?"":"skipped"),te=performance.now(),Y=0,I="none";const t=document.createElement("div");t.id="acc-progress-overlay",t.className="acc-prog-overlay";const e=document.createElement("div");e.className="acc-prog-modal",e.id="acc-progress-modal";const c=document.createElement("div");c.id="acc-progress-body";const o=document.createElement("button");o.id="acc-prog-cancel",o.className="acc-prog-cancel-btn",o.textContent=g("acc.stop"),o.addEventListener("click",()=>{o.disabled=!0,J=!0,ee?.()}),e.append(c,o),t.appendChild(e),document.body.appendChild(t),Q=we(e,g("acc.running"),()=>o.click()),j=setInterval(()=>{Y=performance.now()-te;const n=document.getElementById("acc-prog-elapsed");n&&(n.textContent=(Y/1e3).toFixed(1)+"s")},200),U()}function U(){const t=document.getElementById("acc-progress-body");if(!t)return;const c=(D.filter(s=>s==="done"||s==="skipped").length/k.length*100).toFixed(0),o=(Y/1e3).toFixed(1),n=I==="wasm-simd"?"active":"inactive",l=I==="wasm"?"active":"inactive",r=I==="js"?"active":"inactive";let m=`
    <div class="acc-prog-header">
      <span class="acc-prog-title">${g("acc.running")}</span>
      <div class="pt-badges">
        <span class="pt-badge simd ${n}">SIMD</span>
        <span class="pt-badge ${l}">WASM</span>
        <span class="pt-badge ${r}">JS</span>
      </div>
      <span class="acc-prog-elapsed" id="acc-prog-elapsed">${o}s</span>
    </div>
    <div class="acc-prog-bar-wrap">
      <div class="acc-prog-bar" style="width:${c}%"></div>
    </div>
    <div class="acc-prog-list">`;for(let s=0;s<k.length;s++){const a=k[s],i=D[s],f=q(a.id);let x,v,w;if(i==="done"){const M=G[s]<1e3?`${G[s].toFixed(0)}ms`:`${(G[s]/1e3).toFixed(1)}s`;x='<span class="acc-prog-check">&#10003;</span>',v=M,w="acc-prog-done"}else i==="running"?(x='<span class="acc-prog-spinner"></span>',v=Z[s]||"...",w="acc-prog-active"):i==="skipped"?(x='<span class="acc-prog-skip">&#8212;</span>',v=g("acc.stopped"),w="acc-prog-skipped"):(x='<span class="acc-prog-pending">&#9675;</span>',v="",w="acc-prog-pending-row");s===4&&(m+='<div class="acc-prog-sep"></div>'),m+=`
      <div class="acc-prog-row ${w}">
        <span class="acc-prog-icon">${x}</span>
        <span class="acc-prog-label" style="color:${f}">${a.label}</span>
        <span class="acc-prog-cat">${a.category}</span>
        <span class="acc-prog-status">${v}</span>
      </div>`}m+="</div>",t.innerHTML=m}function ae(t,e,c){D[t]=e,c!==void 0&&(Z[t]=c),U()}function Ce(t,e){G[t]=e}function Se(t,e){let c=e;e.includes("Converged")?c=e:e.includes("ERIs")?c="ERI "+(e.match(/(\d+)%/)?.[0]??""):e.includes("nuclear")?c="V_nn":e.includes("one-electron")?c="1e integrals":e.includes("two-electron")?c="ERI":e.includes("transformation")?c="S^{-1/2}":e.includes("SAD")?c="SAD guess":e.includes("GWH")?c="GWH guess":e.includes("initial Fock")?c="H_core guess":e.includes("grid")?c="grid switch":e.includes("SCF did not")?c="not converged":e.includes("SCF iteration")&&(c=e.replace(/^.*?(SCF iteration)/,"$1")),Z[t]=c,U()}let Q=null;function ne(){j&&(clearInterval(j),j=null),Q?.(),Q=null,document.getElementById("acc-progress-overlay")?.remove()}const F=document.getElementById("app");function L(){const t=W.id==="h2";!t&&A==="cc-pVTZ"&&(A="cc-pVDZ");const e=He.map(a=>{const i=a==="cc-pVTZ"&&!t?"disabled":"";return`<option value="${a}" ${a===A?"selected":""} ${i}>${a}${i?" (H₂ only)":""}</option>`}).join("");F.innerHTML=`
    <div class="opt-page">
      ${ye("accuracy")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${g("acc.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${g("acc.basis")}</h2>
          <select id="basis-select" class="acc-basis-select" ${S?"disabled":""}>
            ${e}
          </select>

          <h2>${g("acc.colMethod")}</h2>
          <div class="acc-method-toggles" id="method-toggles"></div>

          <button id="run-btn" class="opt-run-btn" ${S?"disabled":""}>
            ${S?g("acc.running"):g("acc.run")}
          </button>

          <div id="summary-area"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!B&&!S?`<p class="opt-hint">${g("acc.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,Be();const c=F.querySelector("#scen-grid"),o=document.createElement("div");o.className="opt-category-row";for(const a of ce){const i=document.createElement("div");i.className="opt-scenario-card"+(a.id===W.id?" selected":""),i.innerHTML=`<strong>${g(a.labelKey)}</strong><span class="conv-desc">${g(a.descKey)}</span>`,i.addEventListener("click",()=>{S||(W=a,u=[],B=!1,L())}),o.appendChild(i)}c.appendChild(o),ue(c,{label:g("acc.molecule")}),F.querySelector("#basis-select").addEventListener("change",a=>{A=a.target.value,u=[],B=!1,L(),F.querySelector("#basis-select")?.focus()});const n=F.querySelector("#method-toggles"),l=document.createElement("div");l.className="acc-method-group",l.setAttribute("role","group"),l.setAttribute("aria-label","Post-HF"),l.innerHTML='<span class="acc-method-group-label">Post-HF</span>';const r=document.createElement("div");r.className="acc-method-group-btns",l.appendChild(r);const m=document.createElement("div");m.className="acc-method-group",m.setAttribute("role","group"),m.setAttribute("aria-label","DFT"),m.innerHTML='<span class="acc-method-group-label">DFT</span>';const s=document.createElement("div");s.className="acc-method-group-btns",m.appendChild(s);for(const a of k){const i=document.createElement("button"),f=a.type==="hf",x=T.has(a.id);i.className="acc-method-btn"+(x?" active":"")+(f?" always-on":""),i.textContent=a.label,i.dataset.method=a.id,i.setAttribute("aria-pressed",String(x)),i.disabled=S||f,i.style.color=x?q(a.id):"",i.title=f?g("acc.hfRequired"):"",i.addEventListener("click",()=>{S||f||(T.has(a.id)?T.delete(a.id):T.add(a.id),L(),F.querySelector(`[data-method="${a.id}"]`)?.focus())}),a.type==="hf"||a.type==="postHF"?r.appendChild(i):s.appendChild(i)}n.appendChild(l),n.appendChild(m),F.querySelector("#nav-theme").addEventListener("click",()=>{$e(),L()}),F.querySelector("#nav-lang").addEventListener("click",()=>{be(),L()}),F.querySelector("#run-btn").addEventListener("click",()=>{S||Ee()}),u.length>0&&(se(),re())}let ee=null;async function Ee(){S=!0,J=!1,u=[],K=k.filter(e=>T.has(e.id)),B=!1,L(),Me();const t=W;try{const e=await ge(A);if(J)throw new Error("Cancelled");const c=new Worker(new URL("/GANSU-Lite/assets/accuracyWorker-CvWiiQoH.js",import.meta.url),{type:"module"});c.postMessage({type:"run",xyzText:t.xyz,basisGBS:e,charge:t.charge,multiplicity:t.mult,selectedMethods:Array.from(T),baseUrl:"/GANSU-Lite/"}),await new Promise((o,n)=>{ee=()=>n(new Error("Cancelled")),c.onmessage=l=>{const r=l.data;switch(r.type){case"method-state":ae(r.index,r.state,r.info);break;case"method-info":Se(r.index,r.msg);break;case"method-time":Ce(r.index,r.ms);break;case"backend":I=r.backend,U();break;case"method-result":u.push({method:k[r.methodIndex],totalEnergy:r.totalEnergy,diffFromHF:r.diffFromHF,timeMs:r.timeMs}),se(),re();break;case"done":o();break;case"error":n(new Error(r.message));break}},c.onerror=l=>{n(new Error(l.message||"Worker failed"))}}).finally(()=>{c.terminate(),ee=null})}catch(e){e instanceof Error&&e.message==="Cancelled"?ze(0):console.error("Accuracy computation error:",e)}Pe()}function ze(t){for(let e=t;e<k.length;e++)(D[e]==="pending"||D[e]==="running")&&ae(e,"skipped")}function Pe(){S=!1,B=!0,setTimeout(()=>{L(),ne()},600)}function re(){const t=F.querySelector("#summary-area");if(!t||u.length===0)return;const e=u.reduce((o,n)=>o+n.timeMs,0);let c=`<div class="opt-summary">
    <h3>${B?g("acc.done"):g("acc.running")}</h3>
    <table>
      <tr>
        <th>${g("acc.colMethod")}</th>
        <th>${g("acc.colCategory")}</th>
        <th>${g("acc.colEnergy")}</th>
        <th>${g("acc.colDiff")}</th>
        <th>${g("acc.colTime")}</th>
      </tr>`;for(const o of u){const n=o.totalEnergy.toFixed(6),l=o.method.type==="hf"?"—":`${o.diffFromHF.toFixed(2)} mEh`,r=o.timeMs<1e3?`${o.timeMs.toFixed(0)}ms`:`${(o.timeMs/1e3).toFixed(1)}s`,m=q(o.method.id);c+=`<tr>
      <td><span style="color:${m};font-weight:600">${o.method.label}</span></td>
      <td style="font-size:0.65rem;color:var(--color-text-dim)">${o.method.category}</td>
      <td style="font-family:monospace">${n}</td>
      <td style="font-family:monospace">${l}</td>
      <td style="text-align:right">${r}</td>
    </tr>`}c+=`</table>
    ${B?`<div style="margin-top:6px;font-size:0.72rem;color:var(--color-text-dim)">${g("acc.totalTime")}: ${(e/1e3).toFixed(1)}s</div>`:""}
  </div>`,t.innerHTML=c}function se(){const t=F.querySelector("#graph-container");!t||u.length===0||(t.innerHTML=Le()+Te())}function Le(){const t=oe(),e=680,c=300,o=82,n=20,l=36,r=52,m=e-o-n,s=c-l-r,a=u.map($=>$.totalEnergy),i=Math.min(...a),f=Math.max(...a),x=Math.max((f-i)*.15,.002),v=i-x,w=f+x,M=$=>l+s-($-v)/(w-v)*s,d=m/K.length;let h=`<svg width="${e}" height="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${c}" style="max-width:100%;">`;h+=`<rect x="${o}" y="${l}" width="${m}" height="${s}" fill="${t.surface}" rx="2"/>`;for(let $=0;$<=5;$++){const b=v+(w-v)*$/5,y=M(b);h+=`<line x1="${o}" y1="${y}" x2="${o+m}" y2="${y}" stroke="${t.grid}" stroke-width="0.5"/>`,h+=`<text x="${o-6}" y="${y+3}" text-anchor="end" font-size="9" fill="${t.dim}">${b.toFixed(4)}</text>`}const E=K.filter($=>$.type!=="dft").length,z=K.length-E,p=o+d*E;z>0&&(h+=`<line x1="${p}" y1="${l}" x2="${p}" y2="${l+s}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`);const H=o+d*E/2,C=o+d*(E+z/2);h+=`<text x="${H}" y="${c-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,z>0&&(h+=`<text x="${C}" y="${c-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`),h+=`<line x1="${o}" y1="${l}" x2="${o}" y2="${l+s}" stroke="${t.axis}" stroke-width="1"/>`,h+=`<line x1="${o}" y1="${l+s}" x2="${o+m}" y2="${l+s}" stroke="${t.axis}" stroke-width="1"/>`;const O=u[0].totalEnergy;for(const[$,b]of u.entries()){const y=K.indexOf(b.method),R=q(b.method.id),N=o+d*y+d/2,P=M(b.totalEnergy);if(b.method.type!=="hf"){const V=M(O),_=o+d*y+d*.15,le=d*.7,pe=Math.min(P,V),he=Math.abs(V-P);h+=`<rect x="${_}" y="${pe}" width="${le}" height="${he}" fill="${R}" opacity="0.25" rx="2"/>`}const ie=o+d*y+d*.1,de=o+d*y+d*.9;h+=`<line x1="${ie}" y1="${P}" x2="${de}" y2="${P}" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,h+=`<text x="${N}" y="${P-8}" text-anchor="middle" font-size="8" fill="${R}" font-weight="600">${b.totalEnergy.toFixed(4)}</text>`,h+=`<text x="${N}" y="${l+s+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${b.method.label}</text>`,b.method.type==="dft"&&(h+=`<text x="${N}" y="${l+s+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${b.method.category}</text>`);const X=u[$-1];if(X&&X.method===K[y-1]&&y!==E){const V=M(X.totalEnergy),_=o+d*(y-1)+d/2;h+=`<line x1="${_}" y1="${V}" x2="${N}" y2="${P}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}}return h+=`<text x="${o+m/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${t.titleSvg}">${g("acc.graphTitle")}</text>`,h+=`<text x="14" y="${l+s/2}" text-anchor="middle" font-size="10" fill="${t.dim}" transform="rotate(-90,14,${l+s/2})">${g("acc.yEnergy")}</text>`,h+="</svg>",h}function Te(){const t=oe(),e=u.filter(p=>p.method.type!=="hf");if(e.length<1)return"";const c=680,o=200,n=82,l=20,r=28,m=48,s=c-n-l,a=o-r-m,i=e.length,f=s/i,x=e.map(p=>p.diffFromHF),w=Math.max(Math.abs(Math.min(...x)),Math.abs(Math.max(...x)),1)*1.2,M=p=>r+a/2-p/w*(a/2);let d=`<svg width="${c}" height="${o}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c} ${o}" style="max-width:100%;margin-top:8px;">`;d+=`<rect x="${n}" y="${r}" width="${s}" height="${a}" fill="${t.surface}" rx="2"/>`;const h=e.filter(p=>p.method.type==="postHF").length;if(h>0&&h<i){const p=n+f*h;d+=`<line x1="${p}" y1="${r}" x2="${p}" y2="${r+a}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="4,3"/>`}const E=4;for(let p=-E;p<=E;p++){const H=w*p/E,C=M(H);C<r||C>r+a||(d+=`<line x1="${n}" y1="${C}" x2="${n+s}" y2="${C}" stroke="${t.grid}" stroke-width="${p===0?1:.5}"/>`,d+=`<text x="${n-6}" y="${C+3}" text-anchor="end" font-size="8" fill="${t.dim}">${H.toFixed(0)}</text>`)}const z=M(0);d+=`<line x1="${n}" y1="${z}" x2="${n+s}" y2="${z}" stroke="${t.axis}" stroke-width="1"/>`,d+=`<line x1="${n}" y1="${r}" x2="${n}" y2="${r+a}" stroke="${t.axis}" stroke-width="1"/>`;for(let p=0;p<i;p++){const H=e[p],C=q(H.method.id),O=n+f*p+f/2,$=n+f*p+f*.2,b=f*.6,y=M(x[p]),R=Math.abs(y-z),N=Math.min(y,z);d+=`<rect x="${$}" y="${N}" width="${b}" height="${R}" fill="${C}" opacity="0.75" rx="2"/>`;const P=x[p]<0?y+12:y-5;d+=`<text x="${O}" y="${P}" text-anchor="middle" font-size="9" fill="${C}" font-weight="700">${x[p].toFixed(1)}</text>`,d+=`<text x="${O}" y="${r+a+14}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">${H.method.label}</text>`,H.method.type==="dft"&&(d+=`<text x="${O}" y="${r+a+25}" text-anchor="middle" font-size="7" fill="${t.dim}" opacity="0.7">${H.method.category}</text>`)}if(h>0&&h<i){const p=n+f*h/2,H=n+f*(h+(i-h)/2);d+=`<text x="${p}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">Post-HF</text>`,d+=`<text x="${H}" y="${o-4}" text-anchor="middle" font-size="9" fill="${t.dim}" font-weight="600">DFT</text>`}return d+=`<text x="${n+s/2}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="${t.titleSvg}">${g("acc.diffTitle")}</text>`,d+=`<text x="14" y="${r+a/2}" text-anchor="middle" font-size="9" fill="${t.dim}" transform="rotate(-90,14,${r+a/2})">${g("acc.yDiff")}</text>`,d+="</svg>",d}function Be(){me("wide",`
    .opt-page {
      max-width: 1040px;
      margin: 0 auto;
      padding: 16px 20px;
    }
    .acc-basis-select {
      width: 100%;
      padding: 6px 8px;
      border: 1px solid var(--color-border);
      border-radius: 6px;
      background: var(--color-surface);
      color: var(--color-text);
      font-size: 0.82rem;
    }
    .opt-summary table {
      width: 100%;
      font-size: 0.72rem;
      border-collapse: collapse;
    }
    .opt-summary th {
      font-size: 0.65rem;
      color: var(--color-text-dim);
      text-align: left;
      padding: 2px 4px;
      font-weight: 500;
    }
    .acc-prog-overlay {
      position: fixed;
      inset: 0;
      z-index: 9000;
      background: rgba(0,0,0,0.45);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .acc-prog-modal {
      background: var(--color-surface, #fff);
      border: 1px solid var(--color-border, #ddd);
      border-radius: 12px;
      padding: 20px 24px;
      width: 380px;
      max-width: 92vw;
      box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    }
    .acc-prog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .acc-prog-title {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--color-text);
    }
    .acc-prog-elapsed {
      font-size: 0.78rem;
      color: var(--color-text-dim);
      font-family: monospace;
    }
    .acc-prog-bar-wrap {
      height: 6px;
      background: var(--color-progress-bg, #e0e4ea);
      border-radius: 3px;
      margin-bottom: 14px;
      overflow: hidden;
    }
    .acc-prog-bar {
      height: 100%;
      background: var(--color-accent, #4a90d9);
      border-radius: 3px;
      transition: width 0.3s ease;
    }
    .acc-prog-list {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .acc-prog-sep {
      height: 1px;
      background: var(--color-border, #ddd);
      margin: 4px 0;
    }
    .acc-prog-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 6px;
      border-radius: 5px;
      font-size: 0.78rem;
    }
    .acc-prog-active {
      background: var(--color-surface-alt, #f5f5f5);
    }
    .acc-prog-icon {
      width: 18px;
      text-align: center;
      flex-shrink: 0;
    }
    .acc-prog-label {
      font-weight: 600;
      width: 50px;
    }
    .acc-prog-cat {
      font-size: 0.65rem;
      color: var(--color-text-dim);
      width: 52px;
    }
    .acc-prog-status {
      flex: 1;
      text-align: right;
      font-size: 0.7rem;
      color: var(--color-text-dim);
      font-family: monospace;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .acc-prog-check {
      color: var(--color-converged, #2ecc71);
      font-weight: 700;
    }
    .acc-prog-skip {
      color: var(--color-text-dim, #999);
    }
    .acc-prog-pending {
      color: var(--color-text-dim, #ccc);
      font-size: 0.6rem;
    }
    .acc-prog-pending-row {
      opacity: 0.5;
    }
    .acc-prog-skipped {
      opacity: 0.4;
    }
    .acc-prog-spinner {
      display: inline-block;
      width: 14px;
      height: 14px;
      border: 2px solid var(--color-border, #ddd);
      border-top-color: var(--color-accent, #4a90d9);
      border-radius: 50%;
      animation: acc-spin 0.8s linear infinite;
    }
    @keyframes acc-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .acc-prog-cancel-btn {
      display: block;
      width: 100%;
      margin-top: 14px;
      padding: 8px;
      border: 1px solid var(--color-error, #e74c3c);
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      background: none;
      color: var(--color-error, #e74c3c);
    }
    .acc-prog-cancel-btn:hover {
      background: rgba(231,76,60,0.08);
    }
    .acc-method-toggles {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .acc-method-group {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .acc-method-group-label {
      font-size: 0.6rem;
      color: var(--color-text-dim);
      font-weight: 500;
      letter-spacing: 0.03em;
      width: 40px;
      flex-shrink: 0;
    }
    .acc-method-group-btns {
      display: flex;
      gap: 3px;
      flex: 1;
    }
    .acc-method-btn {
      padding: 3px 0;
      border: 1px solid var(--color-border);
      border-radius: 4px;
      font-size: 0.7rem;
      font-weight: 600;
      cursor: pointer;
      background: var(--color-surface);
      color: var(--color-text-dim);
      transition: all 0.15s;
      flex: 1;
      text-align: center;
      min-width: 0;
    }
    .acc-method-btn:hover:not([disabled]) {
      background: var(--color-surface-alt);
    }
    .acc-method-btn.active {
      border-color: currentColor;
      background: var(--color-surface-alt);
      box-shadow: 0 0 0 1px currentColor;
    }
    .acc-method-btn.always-on {
      opacity: 0.7;
      cursor: default;
    }
    .acc-method-btn[disabled]:not(.always-on) {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `)}fe();xe();L();
