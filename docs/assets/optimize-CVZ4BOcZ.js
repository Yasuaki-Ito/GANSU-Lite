import"./styles-C22XBgWP.js";import{p as nt}from"./parseXYZ-1pCXTbye.js";import{g as it,f as qt,M as Mt}from"./ri-DmQFpm7b.js";import{t as _,a as Zt,b as lt,H as Gt}from"./theoryControls-DXCxXYJu.js";import{t as F,i as jt,c as Dt,r as Ut,a as Vt,b as _t,d as ct,g as Et}from"./nav-CXh7CZwI.js";import{e as zt}from"./radioGroup-C7LT8iiA.js";const Ft={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},Wt=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function wt(t,a,r,o,i=18){const e=document.createElement("div");e.className="pte-grid";for(const[c,l,s,p]of Wt){const m=document.createElement("div");m.className="pte-cell",m.style.gridRow=String(c+1),m.style.gridColumn=String(l+1);const u=s>i;u&&m.classList.add("pte-disabled");const y=s<=2||s<=4||s>=11&&s<=12||s>=19&&s<=20?"pte-s":s>=21&&s<=30?"pte-d":"pte-p";m.classList.add(y),s===o&&m.classList.add("pte-selected"),m.innerHTML=`<span class="pte-z">${s}</span><span class="pte-sym">${p}</span>`,u||m.addEventListener("click",()=>t(p,s)),e.appendChild(m)}return zt(e,{label:a,key:r,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:c=>({row:Number(c.style.gridRow)||0,col:Number(c.style.gridColumn)||0})}),e}function Jt(t,a,r){let o=a??null,i=r??null;const e=document.createElement("div");e.className="pte-overlay";const c=document.createElement("div");c.className="pte-modal pte-dual",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label",F("opt.customSelect"));function l(){c.innerHTML="";const y=document.createElement("div");y.className="pte-tables";const f=document.createElement("div");f.className="pte-col";const v=document.createElement("div");v.className="pte-title",v.textContent=`${F("opt.customAtomA")}${o?": "+o.symbol:""}`,f.appendChild(v),f.appendChild(wt((E,z)=>{o={symbol:E,z},l()},F("opt.customAtomA"),"pte-atom-a",o?.z,20)),y.appendChild(f);const M=document.createElement("div");M.className="pte-col";const $=document.createElement("div");$.className="pte-title",$.textContent=`${F("opt.customAtomB")}${i?": "+i.symbol:""}`,M.appendChild($),M.appendChild(wt((E,z)=>{i={symbol:E,z},l()},F("opt.customAtomB"),"pte-atom-b",i?.z,12)),y.appendChild(M),c.appendChild(y);const T=document.createElement("div");T.className="pte-btn-row";const g=document.createElement("button");g.className="pte-btn pte-btn-cancel",g.textContent="Cancel",g.addEventListener("click",()=>p()),T.appendChild(g);const b=document.createElement("button");b.className="pte-btn pte-btn-ok",b.textContent="OK",b.disabled=!o||!i,b.addEventListener("click",()=>{o&&i&&(p(),t(o.symbol,o.z,i.symbol,i.z))}),T.appendChild(b),c.appendChild(T)}const s=document.activeElement;function p(){e.remove(),document.removeEventListener("keydown",u,!0),s?.focus?.()}function m(){return Array.from(c.querySelectorAll('[tabindex="0"], button:not([disabled])'))}function u(y){if(y.key==="Escape"){y.preventDefault(),p();return}if(y.key!=="Tab")return;const f=m();if(f.length===0)return;const v=f[0],M=f[f.length-1],$=document.activeElement;c.contains($)?y.shiftKey&&$===v?(y.preventDefault(),M.focus()):!y.shiftKey&&$===M&&(y.preventDefault(),v.focus()):(y.preventDefault(),(y.shiftKey?M:v).focus())}l(),e.appendChild(c),e.addEventListener("click",y=>{y.target===e&&p()}),document.addEventListener("keydown",u,!0),document.body.appendChild(e),m()[0]?.focus()}const Lt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
H2 R=${t.toFixed(3)}
H  0.0  0.0  0.0
H  0.0  0.0  ${t.toFixed(6)}`},{id:"hf",category:"dissociation",labelKey:"opt.scenHF",descKey:"opt.descHF",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
HF R=${t.toFixed(3)}
H  0.0  0.0  0.0
F  0.0  0.0  ${t.toFixed(6)}`},{id:"lih",category:"dissociation",labelKey:"opt.scenLiH",descKey:"opt.descLiH",paramType:"bond",defaultMin:.8,defaultMax:4,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
LiH R=${t.toFixed(3)}
Li  0.0  0.0  0.0
H   0.0  0.0  ${t.toFixed(6)}`},{id:"n2",category:"dissociation",labelKey:"opt.scenN2",descKey:"opt.descN2",paramType:"bond",defaultMin:.8,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
N2 R=${t.toFixed(3)}
N  0.0  0.0  0.0
N  0.0  0.0  ${t.toFixed(6)}`},{id:"f2",category:"dissociation",labelKey:"opt.scenF2",descKey:"opt.descF2",paramType:"bond",defaultMin:.8,defaultMax:3.5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
F2 R=${t.toFixed(3)}
F  0.0  0.0  0.0
F  0.0  0.0  ${t.toFixed(6)}`},{id:"heh+",category:"dissociation",labelKey:"opt.scenHeH",descKey:"opt.descHeH",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:1,defaultMult:1,generateXYZ:t=>`2
HeH+ R=${t.toFixed(3)}
He  0.0  0.0  0.0
H   0.0  0.0  ${t.toFixed(6)}`},{id:"li2",category:"dissociation",labelKey:"opt.scenLi2",descKey:"opt.descLi2",paramType:"bond",defaultMin:1.5,defaultMax:5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
Li2 R=${t.toFixed(3)}
Li  0.0  0.0  0.0
Li  0.0  0.0  ${t.toFixed(6)}`},{id:"he2",category:"dissociation",labelKey:"opt.scenHe2",descKey:"opt.descHe2",paramType:"bond",defaultMin:1,defaultMax:5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>`2
He2 R=${t.toFixed(3)}
He  0.0  0.0  0.0
He  0.0  0.0  ${t.toFixed(6)}`},{id:"c2h2",category:"dissociation",labelKey:"opt.scenC2H2",descKey:"opt.descC2H2",paramType:"bond",defaultMin:.9,defaultMax:2.5,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],paramAtomPair:[1,2],generateXYZ:t=>`4
C2H2 CC=${t.toFixed(3)}
H  0.0  0.0  ${(-1.06).toFixed(6)}
C  0.0  0.0  0.0
C  0.0  0.0  ${t.toFixed(6)}
H  0.0  0.0  ${(t+1.06).toFixed(6)}`},{id:"c2h4",category:"dissociation",labelKey:"opt.scenC2H4",descKey:"opt.descC2H4",paramType:"bond",defaultMin:1,defaultMax:2.5,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const r=121.7*Math.PI/180,o=1.08*Math.sin(r-Math.PI/2)*-1,i=1.08*Math.cos(r-Math.PI/2),e=Math.abs(o);return["6",`C2H4 CC=${t.toFixed(3)}`,"C   0.000000  0.000000  0.000000",`C   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(-i).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(-i).toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(t+i).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(t+i).toFixed(6)}`].join(`
`)}},{id:"h2o_bond",category:"dissociation",labelKey:"opt.scenH2Obond",descKey:"opt.descH2Obond",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],paramAtomPair:[0,2],generateXYZ:t=>{const a=Math.sin(52*Math.PI/180),r=Math.cos(52*Math.PI/180);return["3",`H2O R=${t.toFixed(3)}`,"O   0.000000  0.000000  0.000000",`H   ${(.96*a).toFixed(6)}  0.000000  ${(.96*r).toFixed(6)}`,`H   ${(-t*a).toFixed(6)}  0.000000  ${(t*r).toFixed(6)}`].join(`
`)}},{id:"h2o",category:"geometry",labelKey:"opt.scenH2O",descKey:"opt.descH2O",paramType:"angle",defaultMin:80,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=.96*Math.sin(o),e=.96*Math.cos(o);return`3
H2O angle=${t.toFixed(1)}
O  0.0  0.0  0.0
H  ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"beh2",category:"geometry",labelKey:"opt.scenBeH2",descKey:"opt.descBeH2",paramType:"angle",defaultMin:90,defaultMax:270,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=1.33*Math.sin(o),e=1.33*Math.cos(o);return`3
BeH2 angle=${t.toFixed(1)}
Be  0.0  0.0  0.0
H   ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H   ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"nh3",category:"geometry",labelKey:"opt.scenNH3",descKey:"opt.descNH3",paramType:"height",defaultMin:0,defaultMax:.5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const r=Math.sqrt(Math.max(0,1.024144-t*t)),o=Math.sqrt(3)/2;return["4",`NH3 h=${t.toFixed(3)}`,`N   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${r.toFixed(6)}  0.000000  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(r*o).toFixed(6)}  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(-r*o).toFixed(6)}  0.000000`].join(`
`)}},{id:"ch2",category:"geometry",labelKey:"opt.scenCH2",descKey:"opt.descCH2",paramType:"angle",defaultMin:90,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=1.08*Math.sin(o),e=1.08*Math.cos(o);return`3
CH2 angle=${t.toFixed(1)}
C  0.0  0.0  0.0
H  ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"fhf",category:"geometry",labelKey:"opt.scenFHF",descKey:"opt.descFHF",paramType:"bond",defaultMin:.8,defaultMax:1.5,defaultSteps:20,defaultCharge:-1,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>["3",`FHF- FH=${t.toFixed(3)}`,"F   0.000000  0.000000  0.000000",`H   0.000000  0.000000  ${t.toFixed(6)}`,`F   0.000000  0.000000  ${2.3.toFixed(6)}`].join(`
`)},{id:"h3plus",category:"geometry",labelKey:"opt.scenH3plus",descKey:"opt.descH3plus",paramType:"bond",defaultMin:.5,defaultMax:2.5,defaultSteps:20,defaultCharge:1,defaultMult:1,generateXYZ:t=>{const a=Math.sqrt(3)/2;return["3",`H3+ R=${t.toFixed(3)}`,"H   0.000000  0.000000  0.000000",`H   ${t.toFixed(6)}  0.000000  0.000000`,`H   ${(t/2).toFixed(6)}  ${(t*a).toFixed(6)}  0.000000`].join(`
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,i=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),c=["8",`C2H6 dih=${t.toFixed(1)}`];c.push("C   0.000000  0.000000  0.000000"),c.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const l=t*Math.PI/180;for(let s=0;s<3;s++){const p=s*2*Math.PI/3;c.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(-i).toFixed(6)}`)}for(let s=0;s<3;s++){const p=s*2*Math.PI/3+l;c.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(1.54+i).toFixed(6)}`)}return c.join(`
`)}}],Qt=["STO-3G","3-21G","6-31G"];let H=Lt[0],et="STO-3G",B=!0,O=!1,D=0,ot=1,K="HF",N=H.defaultMin,q=H.defaultMax,W=H.defaultSteps,Y=!1,at=!1,S=[],G=!1,At=0,P=0,U=null,V=null;function te(t,a){const r=Ft[t.z]??1,o=Ft[a.z]??1,i=r+o,e=t.z+a.z,c=t.symbol===a.symbol?`${t.symbol}₂`:`${t.symbol}${a.symbol}`;return{id:`custom_${t.symbol}_${a.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(i*.5*10)/10),defaultMax:Math.min(5,Math.round(i*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:l=>`2
${c} R=${l.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${a.symbol}  0.0  0.0  ${l.toFixed(6)}`}}const Ht=new Map;async function ee(t){const a=Ht.get(t);if(a)return a;const r=`/GANSU-Lite/basis/${t.toLowerCase()}.gbs`,o=await fetch(r);if(!o.ok)throw new Error(`Failed to load basis set: ${t}`);const i=await o.text(),e=qt.fromGBS(i);return Ht.set(t,e),e}function J(t){return t==="rhf"?ct()?"#00d4ff":"#0077cc":ct()?"#ff8844":"#cc4400"}function pt(){const t=[];return B&&t.push({key:"rhf",label:_(K,!0),color:J("rhf")}),O&&t.push({key:"uhf",label:_(K,!1),color:J("uhf")}),t}const A=document.getElementById("app");function Z(){const t=H.paramType==="angle"||H.paramType==="dihedral"?"°":"Å";A.innerHTML=`
    <div class="opt-page">
      ${Ut("optimize")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${F("opt.scenario")}</h2>
          <div class="opt-scenario-grid" id="scenario-grid"></div>

          <h2>${F("opt.basis")}</h2>
          <div class="opt-basis-row" id="basis-row"></div>

          <h2>${F("opt.method")}</h2>
          <div class="opt-method-row">
            <button id="btn-rhf" class="opt-method-btn${B?" active":""}" style="--method-color:${J("rhf")}">${_(K,!0)}</button>
            ${H.category!=="geometry"?`<button id="btn-uhf" class="opt-method-btn${O?" active":""}" style="--method-color:${J("uhf")}">${_(K,!1)}</button>`:""}
          </div>

          <div class="opt-charge-row">
            <label>
              <span>${F("opt.charge")}</span>
              <input id="inp-charge" type="number" min="-3" max="3" value="${D}" />
            </label>
            <label>
              <span>${F("opt.mult")}</span>
              <input id="inp-mult" type="number" min="1" max="5" value="${ot}" />
            </label>
          </div>

          <h2>${F("opt.param")}</h2>
          <div class="opt-param-form">
            <label>
              <span>${F("opt.min")}</span>
              <input id="param-min" type="number" step="0.1" value="${N}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${F("opt.max")}</span>
              <input id="param-max" type="number" step="0.1" value="${q}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${F("opt.steps")}</span>
              <input id="param-steps" type="number" min="3" max="50" value="${W}" />
            </label>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${Zt("theory-sel",K,"",Gt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${Y?"disabled":""}>
            ${Y?F("opt.running"):F("opt.run")}
          </button>
          ${Y?`<button id="stop-btn" class="opt-stop-btn">${F("opt.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-summary"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis"></div>
          <div id="graph-container">
            ${!G&&!Y?`<p class="opt-hint">${F("opt.waiting")}</p>`:""}
          </div>
          <div id="scan-slider-area"></div>
        </div>
      </div>
    </div>`,ce();const a=A.querySelector("#scenario-grid"),r=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const l of r){const s=Lt.filter(u=>u.category===l.key);if(s.length===0)continue;const p=document.createElement("div");p.className="opt-category-header",p.textContent=F(l.labelKey),a.appendChild(p);const m=document.createElement("div");m.className="opt-category-row";for(const u of s){const y=document.createElement("div");y.className="opt-scenario-card"+(u.id===H.id?" selected":""),y.innerHTML=`<strong>${F(u.labelKey)}</strong><span>${F(u.descKey)}</span>`,y.addEventListener("click",()=>{Y||(H=u,N=u.defaultMin,q=u.defaultMax,W=u.defaultSteps,D=u.defaultCharge,ot=u.defaultMult,u.category==="geometry"&&(O=!1,B=!0),U=null,V=null,S=[],G=!1,Z())}),m.appendChild(y)}a.appendChild(m)}{const l=document.createElement("div");l.className="opt-category-header",l.textContent=F("opt.catCustom"),a.appendChild(l);const s=document.createElement("div");s.className="opt-category-row";const p=H.id.startsWith("custom_"),m=document.createElement("div");m.className="opt-scenario-card"+(p?" selected":"");const u=U&&V?`${U.symbol} + ${V.symbol}`:F("opt.customSelect");m.innerHTML=`<strong>${u}</strong><span>${F("opt.catCustom")}</span>`,m.addEventListener("click",()=>{Y||Jt((y,f,v,M)=>{U={symbol:y,z:f},V={symbol:v,z:M},o()},U,V)}),s.appendChild(m),a.appendChild(s)}zt(a,{label:F("opt.scenario")});function o(){if(!U||!V)return;const l=te(U,V);H=l,N=l.defaultMin,q=l.defaultMax,W=l.defaultSteps,D=l.defaultCharge,ot=l.defaultMult,(U.z+V.z-D)%2!==0?(B=!1,O=!0):(B=!0,O=!0),S=[],G=!1,Z()}const i=A.querySelector("#basis-row"),e=H.basisOptions??Qt;e.includes(et)||(et=e[0]);for(const l of e){const s=document.createElement("button");s.className="opt-basis-btn"+(l===et?" selected":""),s.textContent=l,s.addEventListener("click",()=>{Y||(et=l,S=[],G=!1,Z())}),i.appendChild(s)}A.querySelector("#btn-rhf").addEventListener("click",()=>{Y||B&&!O||(B=!B,S=[],G=!1,Z())}),A.querySelector("#btn-uhf")?.addEventListener("click",()=>{Y||O&&!B||(O=!O,S=[],G=!1,Z())}),A.querySelector("#inp-charge").addEventListener("change",l=>{D=parseInt(l.target.value,10)}),A.querySelector("#inp-mult").addEventListener("change",l=>{ot=parseInt(l.target.value,10)}),A.querySelector("#nav-theme").addEventListener("click",()=>{Vt(),Z()}),A.querySelector("#nav-lang").addEventListener("click",()=>{_t(),Z()});const c=A.querySelector("#theory-sel");c&&c.addEventListener("change",()=>{K=c.value,Z()}),A.querySelector("#run-btn").addEventListener("click",ae),A.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0}),A.querySelector("#param-min").addEventListener("change",l=>{N=parseFloat(l.target.value)}),A.querySelector("#param-max").addEventListener("change",l=>{q=parseFloat(l.target.value)}),A.querySelector("#param-steps").addEventListener("change",l=>{const s=l.target;let p=parseInt(s.value,10);(isNaN(p)||p<3)&&(p=3),p>50&&(p=50),s.value=String(p),W=p}),S.length>0&&rt(S,G),G?(ne(),se(),Kt()):st([{param:(N+q)/2}])}function oe(t,a,r,o){if(o<=0||o>=r)return;const i=Math.PI/4,e=Math.cos(i),c=Math.sin(i),l=o-1,s=o,p=a.clone();for(let f=0;f<r;f++)p.set(f,l,e*a.get(f,l)+c*a.get(f,s));const m=a.clone();for(let f=0;f<r;f++)m.set(f,l,e*a.get(f,l)-c*a.get(f,s));const u=new Mt(r,r),y=new Mt(r,r);for(let f=0;f<r;f++)for(let v=0;v<r;v++){let M=0,$=0;for(let T=0;T<o;T++)M+=p.get(f,T)*p.get(v,T),$+=m.get(f,T)*m.get(v,T);u.set(f,v,M),y.set(f,v,$)}t.setInitialDensityGuessAlphaBeta(u,y)}async function ae(){if(Y)return;if(K!=="HF"&&O&&B&&W>=15){const s=Math.round(W*2*8/60);if(!confirm(`This scan combines DFT × RHF+UHF × ${W} points → estimated ~${s} min.
Proceed?`))return}Y=!0,at=!1,S=[],G=!1,Z();const t=Math.max(3,Math.min(50,W)),a=[];for(let s=0;s<=t;s++)a.push(N+(q-N)*s/t);const r=Math.floor((ot-1)/2),o=performance.now(),i=(B?a.length:0)+(O?a.length:0);let e=0;try{const s=await ee(et);let p=null;if(B)for(let m=0;m<a.length&&!at;m++){const u=a[m],y=nt(H.generateXYZ(u)),f=new it(y,s,D,r),v=await lt(f,s,K,"RHF");p&&v.setInitialDensityGuess(p);const M=await v.solve({eriBackend:"js"});p=v.density.clone(),S.push({param:u,rhf:M}),e++,kt(e,i),rt(S,!1);{const $=[{param:u,label:_(K,!0),color:J("rhf")}];O&&$.push({param:(N+q)/2,label:_(K,!1),color:J("uhf")}),st($)}await new Promise($=>setTimeout($,0))}else for(const m of a)S.push({param:m,rhf:NaN});if(O&&!at){let m=null,u=null;const y=K!=="HF";let f=null;const M=(H.defaultCharge!==void 0?(a.length>0?nt(H.generateXYZ(a[0])).reduce(($,T)=>$+T.atomicNumber,0):0)-D:0)%2===0;if(y&&M){const $=nt(H.generateXYZ(a[a.length-1])),T=new it($,s,D,r),g=await lt(T,s,K,"RHF");p&&g.setInitialDensityGuess(p),await g.solve({eriBackend:"js"}),f=g.coefficients}for(let $=0;$<a.length&&!at;$++){const T=y?a.length-1-$:$,g=a[T],b=nt(H.generateXYZ(g));try{const E=new it(b,s,D,r),z=await lt(E,s,K,"UHF");m&&u?z.setInitialDensityGuessAlphaBeta(m,u):f&&oe(z,f,E.numBasis,E.numAlphaSpins);let R=1/0;const C=await z.solve({eriBackend:"js",onIteration:(X,L,n)=>{R=Math.abs(n)}});R<1e-6?(m=z.densityAlphaMatrix.clone(),u=z.densityBetaMatrix.clone(),S[T].uhf=C):console.warn(`UHF not converged at param=${g}, deltaE=${R}`)}catch(E){console.warn("UHF error at param",g,E)}e++,kt(e,i),rt(S,!1);{const E=[];if(B){const z=S.filter(C=>isFinite(C.rhf)),R=z.length>0?z.reduce((C,X)=>C.rhf<X.rhf?C:X):null;E.push({param:R?.param??(N+q)/2,label:_(K,!0),color:J("rhf")})}E.push({param:g,label:_(K,!1),color:J("uhf")}),st(E)}await new Promise(E=>setTimeout(E,0))}}}catch(s){console.error("Scan error:",s)}At=performance.now()-o,Y=!1,G=!0;const c=B?"rhf":"uhf";let l=0;for(let s=1;s<S.length;s++){const p=S[s][c],m=S[l][c];p!=null&&isFinite(p)&&(m==null||!isFinite(m)||p<m)&&(l=s)}P=l,Z()}function kt(t,a){const r=A.querySelector("#progress-area");if(!r)return;const o=(t/a*100).toFixed(0),i=F("opt.progress").replace("{n}",String(t)).replace("{total}",String(a));r.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${i}</p>`}function ne(){const t=A.querySelector("#result-summary");if(!t||S.length===0)return;const a=H.paramType==="angle"||H.paramType==="dihedral"?"°":"Å",r=(At/1e3).toFixed(1),o=pt();let i="";for(const e of o){const c=S.filter(s=>s[e.key]!=null&&isFinite(s[e.key])).map(s=>({param:s.param,e:s[e.key]}));if(c.length===0)continue;let l=c[0];for(const s of c)s.e<l.e&&(l=s);i+=`<tr>
      <td><span class="opt-dot" style="background:${e.color}"></span>${e.label}</td>
      <td>${l.param.toFixed(4)} ${a}</td>
      <td><strong>${l.e.toFixed(8)} Eh</strong></td>
    </tr>`}t.innerHTML=`
    <div class="opt-summary">
      <h3>${F("opt.done")} (${r} s)</h3>
      <table>
        <tr><th></th><th>${F("opt.resultParam")}</th><th>${F("opt.resultEnergy")}</th></tr>
        ${i}
      </table>
    </div>`}function se(){const t=A.querySelector("#scan-slider-area");if(!t||S.length===0)return;P>=S.length&&(P=0);const a=H.paramType==="angle"||H.paramType==="dihedral",r=a?"°":" Å",o=a?S[P].param.toFixed(1):S[P].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" min="0" max="${S.length-1}" value="${P}" />
      <div class="walsh-slider-label">${o}${r}</div>
    </div>`,A.querySelector("#scan-slider")?.addEventListener("input",i=>{P=parseInt(i.target.value);const e=S[P].param,c=A.querySelector(".walsh-slider-label");c&&(c.textContent=`${a?e.toFixed(1):e.toFixed(3)}${r}`),rt(S,!0),Kt()})}function Kt(){if(S.length===0)return;P>=S.length&&(P=0);const t=S[P],a=pt(),r=[];for(const o of a)r.push({param:t.param,label:o.label,color:o.color});r.length>0&&st(r)}const re={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},Ct={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function Nt(t){if(H.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const a=["x","y","z"].map(r=>({a:r,r:Math.max(...t.map(o=>o[r]))-Math.min(...t.map(o=>o[r]))})).sort((r,o)=>o.r-r.r);return{pU:a[0].a,pV:a[1].a,pW:a[2].a}}function Rt(t,a){const r=a??Nt(t);if(H.paramType==="height"){const o=Math.cos(Math.PI/6),i=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*i,v:e.z}))}return t.map(o=>({u:o[r.pU],v:o[r.pV]}))}function dt(t){const a=t.split(`
`),r=parseInt(a[0].trim()),o=[];for(let i=2;i<2+r;i++){const e=a[i].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function ie(t,a,r){let o=[];for(const g of[N,q])o.push(...dt(H.generateXYZ(g)));const i=Nt(o);let e=[],c=[];for(const g of[N,q]){const b=Rt(dt(H.generateXYZ(g)),i);e.push(...b.map(E=>E.u)),c.push(...b.map(E=>E.v))}const l=Math.min(...e),s=Math.max(...e),p=Math.min(...c),m=Math.max(...c),u=s-l||.01,y=m-p||.01,f=r,v=r+30,M=Math.min((t-2*r)/u,(a-f-v)/y,120),$=(p+m)/2,T=(f-v)/2;return{scale:M,uMid:(l+s)/2,vMid:$,cySvgOffset:T,axes:i}}function St(t,a,r,o,i){const e=dt(H.generateXYZ(t));if(e.length===0)return"";const c=Et(),l=35,{scale:s,uMid:p,vMid:m,cySvgOffset:u,axes:y}=ie(a,r,l),f=a/2,v=r/2+u,M=n=>f+(n-p)*s,$=n=>v-(n-m)*s,T=18,g=Rt(e,y);let b="";for(let n=0;n<e.length;n++)for(let d=n+1;d<e.length;d++){const h=e[n].x-e[d].x,x=e[n].y-e[d].y,k=e[n].z-e[d].z,w=Math.sqrt(h*h+x*x+k*k),I=1.4*((Ct[e[n].sym]??.7)+(Ct[e[d].sym]??.7));w<I&&(b+=`<line x1="${M(g[n].u)}" y1="${$(g[n].v)}" x2="${M(g[d].u)}" y2="${$(g[d].v)}" stroke="${c.grid}" stroke-width="4" stroke-linecap="round"/>`)}const E=e.map((n,d)=>d).sort((n,d)=>e[n][y.pW]-e[d][y.pW]);for(const n of E){const d=M(g[n].u),h=$(g[n].v),x=re[e[n].sym]??"#888";b+=`<circle cx="${d}" cy="${h}" r="${T}" fill="${x}" stroke="${c.axis}" stroke-width="1.2"/>`,b+=`<text x="${d}" y="${h}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[n].sym}</text>`}const z=H.paramType==="angle"||H.paramType==="dihedral",R=z?"°":"Å",X=`${z?t.toFixed(1):t.toFixed(3)} ${R}`,L=i??c.accent;if(H.paramType==="bond"){const[n,d]=H.paramAtomPair??[0,1],h=M(g[n].u),x=M(g[d].u),k=Math.max($(g[n].v),$(g[d].v))+T+10;b+=`<line x1="${h}" y1="${k}" x2="${x}" y2="${k}" stroke="${L}" stroke-width="1.2"/>`,b+=`<line x1="${h}" y1="${k-4}" x2="${h}" y2="${k+4}" stroke="${L}" stroke-width="1.2"/>`,b+=`<line x1="${x}" y1="${k-4}" x2="${x}" y2="${k+4}" stroke="${L}" stroke-width="1.2"/>`;const w=x>h?1:-1;b+=`<polygon points="${h},${k} ${h+w*6},${k-3} ${h+w*6},${k+3}" fill="${L}"/>`,b+=`<polygon points="${x},${k} ${x-w*6},${k-3} ${x-w*6},${k+3}" fill="${L}"/>`,b+=`<text x="${(h+x)/2}" y="${k+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">${X}</text>`}else if(H.paramType==="angle"){const n=M(g[0].u),d=$(g[0].v),h=M(g[1].u),x=$(g[1].v),k=M(g[2].u),w=$(g[2].v),I=Math.atan2(x-d,h-n),Q=Math.atan2(w-d,k-n),j=22,ut=n+j*Math.cos(I),ft=d+j*Math.sin(I),ht=n+j*Math.cos(Q),mt=d+j*Math.sin(Q),It=(ut-n)*(mt-d)-(ft-d)*(ht-n)>0?1:0;b+=`<path d="M ${ut} ${ft} A ${j} ${j} 0 0 ${It} ${ht} ${mt}" fill="none" stroke="${L}" stroke-width="1.5"/>`;let tt=Q-I;tt>Math.PI&&(tt-=2*Math.PI),tt<-Math.PI&&(tt+=2*Math.PI);const xt=I+tt/2,gt=j+14;b+=`<text x="${n+gt*Math.cos(xt)}" y="${d+gt*Math.sin(xt)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${L}">${X}</text>`;const yt=e[1].x-e[0].x,$t=e[1].y-e[0].y,bt=e[1].z-e[0].z,Bt=Math.sqrt(yt*yt+$t*$t+bt*bt),Pt=(n+h)/2,Ot=(d+x)/2,vt=Math.atan2(x-d,h-n),Xt=Pt+12*Math.cos(vt+Math.PI/2),Yt=Ot+12*Math.sin(vt+Math.PI/2);b+=`<text x="${Xt}" y="${Yt}" text-anchor="middle" dy="0.35em" font-size="9" fill="${c.dim}">${Bt.toFixed(2)} Å</text>`}else if(H.paramType==="height"){const n=M(g[0].u),d=$(g[0].v),h=$(0),x=Math.min(...g.slice(1).map(w=>M(w.u)))-20,k=Math.max(...g.slice(1).map(w=>M(w.u)))+20;if(b+=`<line x1="${x}" y1="${h}" x2="${k}" y2="${h}" stroke="${c.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,b+=`<text x="${k+4}" y="${h}" dy="0.35em" font-size="9" fill="${c.dim}">H₃ plane</text>`,Math.abs(d-h)>8){const w=n>f?-24:24;b+=`<line x1="${n+w}" y1="${d}" x2="${n+w}" y2="${h}" stroke="${L}" stroke-width="1.5"/>`,b+=`<line x1="${n+w-5}" y1="${d}" x2="${n+w+5}" y2="${d}" stroke="${L}" stroke-width="1.5"/>`,b+=`<line x1="${n+w-5}" y1="${h}" x2="${n+w+5}" y2="${h}" stroke="${L}" stroke-width="1.5"/>`;const I=d<h?1:-1;b+=`<polygon points="${n+w},${d} ${n+w-3},${d+I*6} ${n+w+3},${d+I*6}" fill="${L}"/>`,b+=`<polygon points="${n+w},${h} ${n+w-3},${h-I*6} ${n+w+3},${h-I*6}" fill="${L}"/>`;const Q=n+w+(w>0?10:-10),j=w>0?"start":"end";b+=`<text x="${Q}" y="${(d+h)/2}" text-anchor="${j}" dy="0.35em" font-size="11" font-weight="600" fill="${L}">h = ${X}</text>`}else b+=`<text x="${n}" y="${h+T+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">h = ${X}</text>`}else if(H.paramType==="dihedral"){const n=Math.max(...g.map(d=>$(d.v)))+T+12;b+=`<text x="${f}" y="${n}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">φ = ${X}</text>`}return o&&(b+=`<text x="${a/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${L}">${o}</text>`),b}function st(t){const a=A.querySelector("#mol-vis");if(!a||t.length===0)return;const r=520,o=200;if(t.length===1){const i=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="width:100%;max-width:${r}px;display:block;margin:0 auto;">${St(i.param,r,o,i.label,i.color)}</svg>`;a.innerHTML=e}else{const i=Math.floor(r/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const c of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${o}" style="flex:1;max-width:${i}px;">${St(c.param,i,o,c.label,c.color)}</svg>`;e+="</div>",a.innerHTML=e}}function rt(t,a){const r=A.querySelector("#graph-container");if(!r||t.length<1)return;const o=Et(),e={bond:F("opt.xBond"),angle:F("opt.xAngle"),height:F("opt.xHeight"),dihedral:F("opt.xDihedral")}[H.paramType],c=pt(),l=520,s=360,p=72,m=24,u=36,y=44,f=l-p-m,v=s-u-y,M=[];for(const n of c)for(const d of t){const h=d[n.key];h!=null&&isFinite(h)&&M.push(h)}M.length===0&&M.push(0);const $=Math.min(...M),T=Math.max(...M),g=(T-$)*.1||.01,b=$-g,E=T+g,z=n=>p+(n-N)/(q-N||1)*f,R=n=>u+v-(n-b)/(E-b||1)*v;let C=`<svg width="${l}" height="${s}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${l}px;" viewBox="0 0 ${l} ${s}">`;C+=`<rect x="${p}" y="${u}" width="${f}" height="${v}" fill="${o.surface}" rx="2"/>`;for(let n=0;n<=5;n++){const d=b+(E-b)*n/5,h=R(d);C+=`<line x1="${p}" y1="${h}" x2="${p+f}" y2="${h}" stroke="${o.grid}" stroke-width="0.5"/>`,C+=`<text x="${p-6}" y="${h+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${d.toFixed(4)}</text>`}for(let n=0;n<=5;n++){const d=N+(q-N)*n/5,h=z(d);C+=`<line x1="${h}" y1="${u}" x2="${h}" y2="${u+v}" stroke="${o.grid}" stroke-width="0.5"/>`,C+=`<text x="${h}" y="${u+v+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${d.toFixed(2)}</text>`}C+=`<line x1="${p}" y1="${u}" x2="${p}" y2="${u+v}" stroke="${o.axis}" stroke-width="1"/>`,C+=`<line x1="${p}" y1="${u+v}" x2="${p+f}" y2="${u+v}" stroke="${o.axis}" stroke-width="1"/>`;for(const n of c){const d=t.filter(x=>x[n.key]!=null&&isFinite(x[n.key])).map(x=>({x:x.param,y:x[n.key]}));if(d.length<2){for(const x of d)C+=`<circle cx="${z(x.x).toFixed(1)}" cy="${R(x.y).toFixed(1)}" r="3" fill="${n.color}"/>`;continue}let h="";for(let x=0;x<d.length;x++){const k=z(d[x].x),w=R(d[x].y);h+=x===0?`M${k.toFixed(1)},${w.toFixed(1)}`:` L${k.toFixed(1)},${w.toFixed(1)}`}C+=`<path d="${h}" fill="none" stroke="${n.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const x of d)C+=`<circle cx="${z(x.x).toFixed(1)}" cy="${R(x.y).toFixed(1)}" r="3" fill="${n.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(d.length>=3&&a){let x=d[0];for(const I of d)I.y<x.y&&(x=I);const k=z(x.x),w=R(x.y);C+=`<line x1="${k}" y1="${w}" x2="${k}" y2="${u+v}" stroke="${n.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,C+=le(k,w,6,n.color)}}if(a&&P>=0&&P<t.length){const n=t[P],d=z(n.param),h=ct()?"#ffd700":"#cc8800";C+=`<line x1="${d}" y1="${u}" x2="${d}" y2="${u+v}" stroke="${h}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const x of c){const k=n[x.key];k!=null&&isFinite(k)&&(C+=`<circle cx="${d}" cy="${R(k)}" r="5" fill="${x.color}" stroke="${h}" stroke-width="2"/>`)}}const X=p+8;let L=u+14;for(const n of c)C+=`<rect x="${X}" y="${L-7}" width="10" height="3" rx="1" fill="${n.color}"/>`,C+=`<text x="${X+14}" y="${L-3}" font-size="9" font-weight="600" fill="${o.dim}">${n.label}</text>`,L+=14;C+=`<text x="${p+f/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${F("opt.graphTitle")}</text>`,C+=`<text x="${p+f/2}" y="${s-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,C+=`<text x="14" y="${u+v/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${u+v/2})">${F("opt.yEnergy")}</text>`,C+="</svg>",r.innerHTML=C}function le(t,a,r,o){const i=[];for(let e=0;e<10;e++){const c=Math.PI/2+e*Math.PI/5,l=e%2===0?r:r*.4;i.push(`${(t+l*Math.cos(c)).toFixed(1)},${(a-l*Math.sin(c)).toFixed(1)}`)}return`<polygon points="${i.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}let Tt=!1;function ce(){if(Tt)return;Tt=!0;const t=document.createElement("style");t.textContent=`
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
    .opt-category-header {
      font-size: 0.7rem; font-weight: 600; color: var(--color-text-dim);
      text-transform: uppercase; letter-spacing: 0.03em;
      margin-top: 4px;
    }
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
    .opt-scenario-card span { display: none; }

    .opt-basis-row { display: flex; gap: 6px; }
    .opt-basis-btn {
      flex: 1; padding: 6px 0; border: 1px solid var(--color-border); border-radius: 6px;
      background: none; cursor: pointer; font-size: 0.78rem; color: var(--color-text);
      transition: all 0.15s;
    }
    .opt-basis-btn:hover { background: var(--color-surface-alt); }
    .opt-basis-btn.selected {
      border-color: var(--color-accent); color: var(--color-accent);
      font-weight: 600; box-shadow: 0 0 0 1px var(--color-accent);
    }

    .opt-method-row { display: flex; gap: 6px; }
    .opt-method-btn {
      flex: 1; padding: 7px 0; border: 2px solid var(--method-color); border-radius: 6px;
      background: none; cursor: pointer; font-size: 0.82rem; font-weight: 600;
      color: var(--method-color); transition: all 0.15s;
    }
    .opt-method-btn:hover { background: color-mix(in srgb, var(--method-color) 12%, transparent); }
    .opt-method-btn.active {
      background: var(--method-color); color: #fff;
    }

    .opt-charge-row {
      display: flex; gap: 10px; margin-top: 10px;
    }
    .opt-charge-row label {
      flex: 1; display: flex; align-items: center; gap: 6px; font-size: 0.72rem;
      color: var(--color-text-secondary);
    }
    .opt-charge-row input {
      width: 50px; padding: 4px 6px; border: 1px solid var(--color-border-input); border-radius: 5px;
      background: var(--color-input); color: var(--color-text); font-size: 0.8rem;
      outline: none; font-family: monospace; text-align: center;
    }

    .opt-param-form { display: flex; flex-direction: column; gap: 6px; }
    .opt-param-form label {
      display: flex; align-items: center; gap: 6px; font-size: 0.78rem;
    }
    .opt-param-form label span:first-child {
      flex: 0 0 50px; color: var(--color-text-secondary); font-size: 0.72rem;
    }
    .opt-param-form input {
      flex: 1; padding: 5px 8px; border: 1px solid var(--color-border-input); border-radius: 5px;
      background: var(--color-input); color: var(--color-text); font-size: 0.8rem;
      outline: none; font-family: monospace;
    }
    .opt-unit { font-size: 0.72rem; color: var(--color-text-dim); flex: 0 0 16px; }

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
    .opt-summary strong { color: var(--color-text); }
    .opt-dot {
      display: inline-block; width: 8px; height: 8px; border-radius: 50%;
      margin-right: 5px; vertical-align: middle;
    }

    #mol-vis { width: 100%; margin-bottom: 8px; }
    #graph-container { width: 100%; text-align: center; }

    .walsh-slider {
      width: 100%; max-width: 520px; margin: 8px auto 0;
      display: flex; align-items: center; gap: 10px;
    }
    .walsh-slider input[type=range] { flex: 1; cursor: pointer; }
    .walsh-slider-label {
      font-size: 0.85rem; font-weight: 600; min-width: 56px; text-align: center;
      color: var(--color-text);
    }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }

    @media (max-width: 700px) {
      .opt-content { flex-direction: column; }
      .opt-controls { flex: none; }
    }
  `,document.head.appendChild(t)}jt();Dt();Z();
