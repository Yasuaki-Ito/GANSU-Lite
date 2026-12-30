import"./escapeHtml-jWC1LhoW.js";import{p as $t}from"./parseXYZ-eX2a-Q9n.js";import{h as bt,g as Yt}from"./ri-DnTrIAyE.js";import{t as D,a as qt,b as vt,H as Zt}from"./theoryControls-D1E1DRwr.js";import{t as v,i as Gt,c as jt,r as Ut,a as Vt,b as Dt,d as st,g as Tt}from"./nav-C1qiAPwu.js";import{e as Et}from"./radioGroup-C7LT8iiA.js";const Mt={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},_t=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function Ft(t,n,s,o,i=18){const e=document.createElement("div");e.className="pte-grid";for(const[c,d,r,p]of _t){const m=document.createElement("div");m.className="pte-cell",m.style.gridRow=String(c+1),m.style.gridColumn=String(d+1);const f=r>i;f&&m.classList.add("pte-disabled");const g=r<=2||r<=4||r>=11&&r<=12||r>=19&&r<=20?"pte-s":r>=21&&r<=30?"pte-d":"pte-p";m.classList.add(g),r===o&&m.classList.add("pte-selected"),m.innerHTML=`<span class="pte-z">${r}</span><span class="pte-sym">${p}</span>`,f||m.addEventListener("click",()=>t(p,r)),e.appendChild(m)}return Et(e,{label:n,key:s,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:c=>({row:Number(c.style.gridRow)||0,col:Number(c.style.gridColumn)||0})}),e}function Wt(t,n,s){let o=n??null,i=s??null;const e=document.createElement("div");e.className="pte-overlay";const c=document.createElement("div");c.className="pte-modal pte-dual",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label",v("opt.customSelect"));function d(){c.innerHTML="";const g=document.createElement("div");g.className="pte-tables";const w=document.createElement("div");w.className="pte-col";const F=document.createElement("div");F.className="pte-title",F.textContent=`${v("opt.customAtomA")}${o?": "+o.symbol:""}`,w.appendChild(F),w.appendChild(Ft((I,L)=>{o={symbol:I,z:L},d()},v("opt.customAtomA"),"pte-atom-a",o?.z,20)),g.appendChild(w);const x=document.createElement("div");x.className="pte-col";const b=document.createElement("div");b.className="pte-title",b.textContent=`${v("opt.customAtomB")}${i?": "+i.symbol:""}`,x.appendChild(b),x.appendChild(Ft((I,L)=>{i={symbol:I,z:L},d()},v("opt.customAtomB"),"pte-atom-b",i?.z,12)),g.appendChild(x),c.appendChild(g);const z=document.createElement("div");z.className="pte-btn-row";const $=document.createElement("button");$.className="pte-btn pte-btn-cancel",$.textContent="Cancel",$.addEventListener("click",()=>p()),z.appendChild($);const y=document.createElement("button");y.className="pte-btn pte-btn-ok",y.textContent="OK",y.disabled=!o||!i,y.addEventListener("click",()=>{o&&i&&(p(),t(o.symbol,o.z,i.symbol,i.z))}),z.appendChild(y),c.appendChild(z)}const r=document.activeElement;function p(){e.remove(),document.removeEventListener("keydown",f,!0),r?.focus?.()}function m(){return Array.from(c.querySelectorAll('[tabindex="0"], button:not([disabled])'))}function f(g){if(g.key==="Escape"){g.preventDefault(),p();return}if(g.key!=="Tab")return;const w=m();if(w.length===0)return;const F=w[0],x=w[w.length-1],b=document.activeElement;c.contains(b)?g.shiftKey&&b===F?(g.preventDefault(),x.focus()):!g.shiftKey&&b===x&&(g.preventDefault(),F.focus()):(g.preventDefault(),(g.shiftKey?x:F).focus())}d(),e.appendChild(c),e.addEventListener("click",g=>{g.target===e&&p()}),document.addEventListener("keydown",f,!0),document.body.appendChild(e),m()[0]?.focus()}const zt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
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
H  0.0  0.0  ${(t+1.06).toFixed(6)}`},{id:"c2h4",category:"dissociation",labelKey:"opt.scenC2H4",descKey:"opt.descC2H4",paramType:"bond",defaultMin:1,defaultMax:2.5,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const s=121.7*Math.PI/180,o=1.08*Math.sin(s-Math.PI/2)*-1,i=1.08*Math.cos(s-Math.PI/2),e=Math.abs(o);return["6",`C2H4 CC=${t.toFixed(3)}`,"C   0.000000  0.000000  0.000000",`C   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(-i).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(-i).toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(t+i).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(t+i).toFixed(6)}`].join(`
`)}},{id:"h2o_bond",category:"dissociation",labelKey:"opt.scenH2Obond",descKey:"opt.descH2Obond",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],paramAtomPair:[0,2],generateXYZ:t=>{const n=Math.sin(52*Math.PI/180),s=Math.cos(52*Math.PI/180);return["3",`H2O R=${t.toFixed(3)}`,"O   0.000000  0.000000  0.000000",`H   ${(.96*n).toFixed(6)}  0.000000  ${(.96*s).toFixed(6)}`,`H   ${(-t*n).toFixed(6)}  0.000000  ${(t*s).toFixed(6)}`].join(`
`)}},{id:"h2o",category:"geometry",labelKey:"opt.scenH2O",descKey:"opt.descH2O",paramType:"angle",defaultMin:80,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=.96*Math.sin(o),e=.96*Math.cos(o);return`3
H2O angle=${t.toFixed(1)}
O  0.0  0.0  0.0
H  ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"beh2",category:"geometry",labelKey:"opt.scenBeH2",descKey:"opt.descBeH2",paramType:"angle",defaultMin:90,defaultMax:270,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=1.33*Math.sin(o),e=1.33*Math.cos(o);return`3
BeH2 angle=${t.toFixed(1)}
Be  0.0  0.0  0.0
H   ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H   ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"nh3",category:"geometry",labelKey:"opt.scenNH3",descKey:"opt.descNH3",paramType:"height",defaultMin:0,defaultMax:.5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const s=Math.sqrt(Math.max(0,1.024144-t*t)),o=Math.sqrt(3)/2;return["4",`NH3 h=${t.toFixed(3)}`,`N   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${s.toFixed(6)}  0.000000  0.000000`,`H   ${(-s/2).toFixed(6)}  ${(s*o).toFixed(6)}  0.000000`,`H   ${(-s/2).toFixed(6)}  ${(-s*o).toFixed(6)}  0.000000`].join(`
`)}},{id:"ch2",category:"geometry",labelKey:"opt.scenCH2",descKey:"opt.descCH2",paramType:"angle",defaultMin:90,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,i=1.08*Math.sin(o),e=1.08*Math.cos(o);return`3
CH2 angle=${t.toFixed(1)}
C  0.0  0.0  0.0
H  ${i.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-i).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"fhf",category:"geometry",labelKey:"opt.scenFHF",descKey:"opt.descFHF",paramType:"bond",defaultMin:.8,defaultMax:1.5,defaultSteps:20,defaultCharge:-1,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>["3",`FHF- FH=${t.toFixed(3)}`,"F   0.000000  0.000000  0.000000",`H   0.000000  0.000000  ${t.toFixed(6)}`,`F   0.000000  0.000000  ${2.3.toFixed(6)}`].join(`
`)},{id:"h3plus",category:"geometry",labelKey:"opt.scenH3plus",descKey:"opt.descH3plus",paramType:"bond",defaultMin:.5,defaultMax:2.5,defaultSteps:20,defaultCharge:1,defaultMult:1,generateXYZ:t=>{const n=Math.sqrt(3)/2;return["3",`H3+ R=${t.toFixed(3)}`,"H   0.000000  0.000000  0.000000",`H   ${t.toFixed(6)}  0.000000  0.000000`,`H   ${(t/2).toFixed(6)}  ${(t*n).toFixed(6)}  0.000000`].join(`
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,i=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),c=["8",`C2H6 dih=${t.toFixed(1)}`];c.push("C   0.000000  0.000000  0.000000"),c.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const d=t*Math.PI/180;for(let r=0;r<3;r++){const p=r*2*Math.PI/3;c.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(-i).toFixed(6)}`)}for(let r=0;r<3;r++){const p=r*2*Math.PI/3+d;c.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(1.54+i).toFixed(6)}`)}return c.join(`
`)}}],Jt=["STO-3G","3-21G","6-31G"];let C=zt[0],et="STO-3G",N=!0,B=!1,J=0,ot=1,P="HF",K=C.defaultMin,X=C.defaultMax,_=C.defaultSteps,O=!1,at=!1,k=[],q=!1,Lt=0,R=0,U=null,V=null;function Qt(t,n){const s=Mt[t.z]??1,o=Mt[n.z]??1,i=s+o,e=t.z+n.z,c=t.symbol===n.symbol?`${t.symbol}₂`:`${t.symbol}${n.symbol}`;return{id:`custom_${t.symbol}_${n.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(i*.5*10)/10),defaultMax:Math.min(5,Math.round(i*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:d=>`2
${c} R=${d.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${n.symbol}  0.0  0.0  ${d.toFixed(6)}`}}const wt=new Map;async function te(t){const n=wt.get(t);if(n)return n;const s=`/GANSU-Lite/basis/${t.toLowerCase()}.gbs`,o=await fetch(s);if(!o.ok)throw new Error(`Failed to load basis set: ${t}`);const i=await o.text(),e=Yt.fromGBS(i);return wt.set(t,e),e}function W(t){return t==="rhf"?st()?"#00d4ff":"#0077cc":st()?"#ff8844":"#cc4400"}function lt(){const t=[];return N&&t.push({key:"rhf",label:D(P,!0),color:W("rhf")}),B&&t.push({key:"uhf",label:D(P,!1),color:W("uhf")}),t}const T=document.getElementById("app");function Y(){const t=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å";T.innerHTML=`
    <div class="opt-page">
      ${Ut("optimize")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${v("opt.scenario")}</h2>
          <div class="opt-scenario-grid" id="scenario-grid"></div>

          <h2>${v("opt.basis")}</h2>
          <div class="opt-basis-row" id="basis-row"></div>

          <h2>${v("opt.method")}</h2>
          <div class="opt-method-row">
            <button id="btn-rhf" class="opt-method-btn${N?" active":""}" style="--method-color:${W("rhf")}">${D(P,!0)}</button>
            ${C.category!=="geometry"?`<button id="btn-uhf" class="opt-method-btn${B?" active":""}" style="--method-color:${W("uhf")}">${D(P,!1)}</button>`:""}
          </div>

          <div class="opt-charge-row">
            <label>
              <span>${v("opt.charge")}</span>
              <input id="inp-charge" type="number" min="-3" max="3" value="${J}" />
            </label>
            <label>
              <span>${v("opt.mult")}</span>
              <input id="inp-mult" type="number" min="1" max="5" value="${ot}" />
            </label>
          </div>

          <h2>${v("opt.param")}</h2>
          <div class="opt-param-form">
            <label>
              <span>${v("opt.min")}</span>
              <input id="param-min" type="number" step="0.1" value="${K}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${v("opt.max")}</span>
              <input id="param-max" type="number" step="0.1" value="${X}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${v("opt.steps")}</span>
              <input id="param-steps" type="number" min="3" max="50" value="${_}" />
            </label>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${qt("theory-sel",P,"",Zt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${O?"disabled":""}>
            ${O?v("opt.running"):v("opt.run")}
          </button>
          ${O?`<button id="stop-btn" class="opt-stop-btn">${v("opt.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-summary"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis"></div>
          <div id="graph-container">
            ${!q&&!O?`<p class="opt-hint">${v("opt.waiting")}</p>`:""}
          </div>
          <div id="scan-slider-area"></div>
        </div>
      </div>
    </div>`,ie();const n=T.querySelector("#scenario-grid"),s=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const d of s){const r=zt.filter(f=>f.category===d.key);if(r.length===0)continue;const p=document.createElement("div");p.className="opt-category-header",p.textContent=v(d.labelKey),n.appendChild(p);const m=document.createElement("div");m.className="opt-category-row";for(const f of r){const g=document.createElement("div");g.className="opt-scenario-card"+(f.id===C.id?" selected":""),g.innerHTML=`<strong>${v(f.labelKey)}</strong><span>${v(f.descKey)}</span>`,g.addEventListener("click",()=>{O||(C=f,K=f.defaultMin,X=f.defaultMax,_=f.defaultSteps,J=f.defaultCharge,ot=f.defaultMult,f.category==="geometry"&&(B=!1,N=!0),U=null,V=null,k=[],q=!1,Y())}),m.appendChild(g)}n.appendChild(m)}{const d=document.createElement("div");d.className="opt-category-header",d.textContent=v("opt.catCustom"),n.appendChild(d);const r=document.createElement("div");r.className="opt-category-row";const p=C.id.startsWith("custom_"),m=document.createElement("div");m.className="opt-scenario-card"+(p?" selected":"");const f=U&&V?`${U.symbol} + ${V.symbol}`:v("opt.customSelect");m.innerHTML=`<strong>${f}</strong><span>${v("opt.catCustom")}</span>`,m.addEventListener("click",()=>{O||Wt((g,w,F,x)=>{U={symbol:g,z:w},V={symbol:F,z:x},o()},U,V)}),r.appendChild(m),n.appendChild(r)}Et(n,{label:v("opt.scenario")});function o(){if(!U||!V)return;const d=Qt(U,V);C=d,K=d.defaultMin,X=d.defaultMax,_=d.defaultSteps,J=d.defaultCharge,ot=d.defaultMult,(U.z+V.z-J)%2!==0?(N=!1,B=!0):(N=!0,B=!0),k=[],q=!1,Y()}const i=T.querySelector("#basis-row"),e=C.basisOptions??Jt;e.includes(et)||(et=e[0]);for(const d of e){const r=document.createElement("button");r.className="opt-basis-btn"+(d===et?" selected":""),r.textContent=d,r.addEventListener("click",()=>{O||(et=d,k=[],q=!1,Y())}),i.appendChild(r)}T.querySelector("#btn-rhf").addEventListener("click",()=>{O||N&&!B||(N=!N,k=[],q=!1,Y())}),T.querySelector("#btn-uhf")?.addEventListener("click",()=>{O||B&&!N||(B=!B,k=[],q=!1,Y())}),T.querySelector("#inp-charge").addEventListener("change",d=>{J=parseInt(d.target.value,10)}),T.querySelector("#inp-mult").addEventListener("change",d=>{ot=parseInt(d.target.value,10)}),T.querySelector("#nav-theme").addEventListener("click",()=>{Vt(),Y()}),T.querySelector("#nav-lang").addEventListener("click",()=>{Dt(),Y()});const c=T.querySelector("#theory-sel");c&&c.addEventListener("change",()=>{P=c.value,Y()}),T.querySelector("#run-btn").addEventListener("click",ee),T.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0}),T.querySelector("#param-min").addEventListener("change",d=>{K=parseFloat(d.target.value)}),T.querySelector("#param-max").addEventListener("change",d=>{X=parseFloat(d.target.value)}),T.querySelector("#param-steps").addEventListener("change",d=>{const r=d.target;let p=parseInt(r.value,10);(isNaN(p)||p<3)&&(p=3),p>50&&(p=50),r.value=String(p),_=p}),k.length>0&&rt(k,q),q?(oe(),ae(),Kt()):nt([{param:(K+X)/2}])}async function ee(){if(O)return;if(P!=="HF"&&B&&N&&_>=15){const r=Math.round(_*2*8/60);if(!confirm(`This scan combines DFT × RHF+UHF × ${_} points → estimated ~${r} min.
Proceed?`))return}O=!0,at=!1,k=[],q=!1,Y();const t=Math.max(3,Math.min(50,_)),n=[];for(let r=0;r<=t;r++)n.push(K+(X-K)*r/t);const s=Math.floor((ot-1)/2),o=performance.now(),i=(N?n.length:0)+(B?n.length:0);let e=0;try{const r=await te(et);let p=null;if(N)for(let m=0;m<n.length&&!at;m++){const f=n[m],g=$t(C.generateXYZ(f)),w=new bt(g,r,J,s),F=await vt(w,r,P,"RHF");p&&F.setInitialDensityGuess(p);const x=await F.solve({eriBackend:"js"});p=F.density.clone(),k.push({param:f,rhf:x}),e++,Ht(e,i),rt(k,!1);{const b=[{param:f,label:D(P,!0),color:W("rhf")}];B&&b.push({param:(K+X)/2,label:D(P,!1),color:W("uhf")}),nt(b)}await new Promise(b=>setTimeout(b,0))}else for(const m of n)k.push({param:m,rhf:NaN});if(B&&!at){let m=null,f=null;for(let g=0;g<n.length&&!at;g++){const w=n[g],F=$t(C.generateXYZ(w));try{const x=new bt(F,r,J,s),b=await vt(x,r,P,"UHF");m&&f&&b.setInitialDensityGuessAlphaBeta(m,f);let z=1/0;const $=await b.solve({eriBackend:"js",onIteration:(y,I,L)=>{z=Math.abs(L)}});z<1e-6?(m=b.densityAlphaMatrix.clone(),f=b.densityBetaMatrix.clone(),k[g].uhf=$):console.warn(`UHF not converged at param=${w}, deltaE=${z}`)}catch(x){console.warn("UHF error at param",w,x)}e++,Ht(e,i),rt(k,!1);{const x=[];if(N){const b=k.filter($=>isFinite($.rhf)),z=b.length>0?b.reduce(($,y)=>$.rhf<y.rhf?$:y):null;x.push({param:z?.param??(K+X)/2,label:D(P,!0),color:W("rhf")})}x.push({param:w,label:D(P,!1),color:W("uhf")}),nt(x)}await new Promise(x=>setTimeout(x,0))}}}catch(r){console.error("Scan error:",r)}Lt=performance.now()-o,O=!1,q=!0;const c=N?"rhf":"uhf";let d=0;for(let r=1;r<k.length;r++){const p=k[r][c],m=k[d][c];p!=null&&isFinite(p)&&(m==null||!isFinite(m)||p<m)&&(d=r)}R=d,Y()}function Ht(t,n){const s=T.querySelector("#progress-area");if(!s)return;const o=(t/n*100).toFixed(0),i=v("opt.progress").replace("{n}",String(t)).replace("{total}",String(n));s.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${i}</p>`}function oe(){const t=T.querySelector("#result-summary");if(!t||k.length===0)return;const n=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å",s=(Lt/1e3).toFixed(1),o=lt();let i="";for(const e of o){const c=k.filter(r=>r[e.key]!=null&&isFinite(r[e.key])).map(r=>({param:r.param,e:r[e.key]}));if(c.length===0)continue;let d=c[0];for(const r of c)r.e<d.e&&(d=r);i+=`<tr>
      <td><span class="opt-dot" style="background:${e.color}"></span>${e.label}</td>
      <td>${d.param.toFixed(4)} ${n}</td>
      <td><strong>${d.e.toFixed(8)} Eh</strong></td>
    </tr>`}t.innerHTML=`
    <div class="opt-summary">
      <h3>${v("opt.done")} (${s} s)</h3>
      <table>
        <tr><th></th><th>${v("opt.resultParam")}</th><th>${v("opt.resultEnergy")}</th></tr>
        ${i}
      </table>
    </div>`}function ae(){const t=T.querySelector("#scan-slider-area");if(!t||k.length===0)return;R>=k.length&&(R=0);const n=C.paramType==="angle"||C.paramType==="dihedral",s=n?"°":" Å",o=n?k[R].param.toFixed(1):k[R].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" min="0" max="${k.length-1}" value="${R}" />
      <div class="walsh-slider-label">${o}${s}</div>
    </div>`,T.querySelector("#scan-slider")?.addEventListener("input",i=>{R=parseInt(i.target.value);const e=k[R].param,c=T.querySelector(".walsh-slider-label");c&&(c.textContent=`${n?e.toFixed(1):e.toFixed(3)}${s}`),rt(k,!0),Kt()})}function Kt(){if(k.length===0)return;R>=k.length&&(R=0);const t=k[R],n=lt(),s=[];for(const o of n)s.push({param:t.param,label:o.label,color:o.color});s.length>0&&nt(s)}const ne={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},Ct={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function At(t){if(C.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const n=["x","y","z"].map(s=>({a:s,r:Math.max(...t.map(o=>o[s]))-Math.min(...t.map(o=>o[s]))})).sort((s,o)=>o.r-s.r);return{pU:n[0].a,pV:n[1].a,pW:n[2].a}}function Nt(t,n){const s=n??At(t);if(C.paramType==="height"){const o=Math.cos(Math.PI/6),i=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*i,v:e.z}))}return t.map(o=>({u:o[s.pU],v:o[s.pV]}))}function it(t){const n=t.split(`
`),s=parseInt(n[0].trim()),o=[];for(let i=2;i<2+s;i++){const e=n[i].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function re(t,n,s){let o=[];for(const $ of[K,X])o.push(...it(C.generateXYZ($)));const i=At(o);let e=[],c=[];for(const $ of[K,X]){const y=Nt(it(C.generateXYZ($)),i);e.push(...y.map(I=>I.u)),c.push(...y.map(I=>I.v))}const d=Math.min(...e),r=Math.max(...e),p=Math.min(...c),m=Math.max(...c),f=r-d||.01,g=m-p||.01,w=s,F=s+30,x=Math.min((t-2*s)/f,(n-w-F)/g,120),b=(p+m)/2,z=(w-F)/2;return{scale:x,uMid:(d+r)/2,vMid:b,cySvgOffset:z,axes:i}}function kt(t,n,s,o,i){const e=it(C.generateXYZ(t));if(e.length===0)return"";const c=Tt(),d=35,{scale:r,uMid:p,vMid:m,cySvgOffset:f,axes:g}=re(n,s,d),w=n/2,F=s/2+f,x=a=>w+(a-p)*r,b=a=>F-(a-m)*r,z=18,$=Nt(e,g);let y="";for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++){const u=e[a].x-e[l].x,h=e[a].y-e[l].y,H=e[a].z-e[l].z,M=Math.sqrt(u*u+h*h+H*H),A=1.4*((Ct[e[a].sym]??.7)+(Ct[e[l].sym]??.7));M<A&&(y+=`<line x1="${x($[a].u)}" y1="${b($[a].v)}" x2="${x($[l].u)}" y2="${b($[l].v)}" stroke="${c.grid}" stroke-width="4" stroke-linecap="round"/>`)}const I=e.map((a,l)=>l).sort((a,l)=>e[a][g.pW]-e[l][g.pW]);for(const a of I){const l=x($[a].u),u=b($[a].v),h=ne[e[a].sym]??"#888";y+=`<circle cx="${l}" cy="${u}" r="${z}" fill="${h}" stroke="${c.axis}" stroke-width="1.2"/>`,y+=`<text x="${l}" y="${u}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[a].sym}</text>`}const L=C.paramType==="angle"||C.paramType==="dihedral",G=L?"°":"Å",j=`${L?t.toFixed(1):t.toFixed(3)} ${G}`,E=i??c.accent;if(C.paramType==="bond"){const[a,l]=C.paramAtomPair??[0,1],u=x($[a].u),h=x($[l].u),H=Math.max(b($[a].v),b($[l].v))+z+10;y+=`<line x1="${u}" y1="${H}" x2="${h}" y2="${H}" stroke="${E}" stroke-width="1.2"/>`,y+=`<line x1="${u}" y1="${H-4}" x2="${u}" y2="${H+4}" stroke="${E}" stroke-width="1.2"/>`,y+=`<line x1="${h}" y1="${H-4}" x2="${h}" y2="${H+4}" stroke="${E}" stroke-width="1.2"/>`;const M=h>u?1:-1;y+=`<polygon points="${u},${H} ${u+M*6},${H-3} ${u+M*6},${H+3}" fill="${E}"/>`,y+=`<polygon points="${h},${H} ${h-M*6},${H-3} ${h-M*6},${H+3}" fill="${E}"/>`,y+=`<text x="${(u+h)/2}" y="${H+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${E}">${j}</text>`}else if(C.paramType==="angle"){const a=x($[0].u),l=b($[0].v),u=x($[1].u),h=b($[1].v),H=x($[2].u),M=b($[2].v),A=Math.atan2(h-l,u-a),Q=Math.atan2(M-l,H-a),Z=22,ct=a+Z*Math.cos(A),dt=l+Z*Math.sin(A),pt=a+Z*Math.cos(Q),ut=l+Z*Math.sin(Q),Rt=(ct-a)*(ut-l)-(dt-l)*(pt-a)>0?1:0;y+=`<path d="M ${ct} ${dt} A ${Z} ${Z} 0 0 ${Rt} ${pt} ${ut}" fill="none" stroke="${E}" stroke-width="1.5"/>`;let tt=Q-A;tt>Math.PI&&(tt-=2*Math.PI),tt<-Math.PI&&(tt+=2*Math.PI);const ft=A+tt/2,ht=Z+14;y+=`<text x="${a+ht*Math.cos(ft)}" y="${l+ht*Math.sin(ft)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${E}">${j}</text>`;const mt=e[1].x-e[0].x,xt=e[1].y-e[0].y,yt=e[1].z-e[0].z,It=Math.sqrt(mt*mt+xt*xt+yt*yt),Bt=(a+u)/2,Pt=(l+h)/2,gt=Math.atan2(h-l,u-a),Ot=Bt+12*Math.cos(gt+Math.PI/2),Xt=Pt+12*Math.sin(gt+Math.PI/2);y+=`<text x="${Ot}" y="${Xt}" text-anchor="middle" dy="0.35em" font-size="9" fill="${c.dim}">${It.toFixed(2)} Å</text>`}else if(C.paramType==="height"){const a=x($[0].u),l=b($[0].v),u=b(0),h=Math.min(...$.slice(1).map(M=>x(M.u)))-20,H=Math.max(...$.slice(1).map(M=>x(M.u)))+20;if(y+=`<line x1="${h}" y1="${u}" x2="${H}" y2="${u}" stroke="${c.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,y+=`<text x="${H+4}" y="${u}" dy="0.35em" font-size="9" fill="${c.dim}">H₃ plane</text>`,Math.abs(l-u)>8){const M=a>w?-24:24;y+=`<line x1="${a+M}" y1="${l}" x2="${a+M}" y2="${u}" stroke="${E}" stroke-width="1.5"/>`,y+=`<line x1="${a+M-5}" y1="${l}" x2="${a+M+5}" y2="${l}" stroke="${E}" stroke-width="1.5"/>`,y+=`<line x1="${a+M-5}" y1="${u}" x2="${a+M+5}" y2="${u}" stroke="${E}" stroke-width="1.5"/>`;const A=l<u?1:-1;y+=`<polygon points="${a+M},${l} ${a+M-3},${l+A*6} ${a+M+3},${l+A*6}" fill="${E}"/>`,y+=`<polygon points="${a+M},${u} ${a+M-3},${u-A*6} ${a+M+3},${u-A*6}" fill="${E}"/>`;const Q=a+M+(M>0?10:-10),Z=M>0?"start":"end";y+=`<text x="${Q}" y="${(l+u)/2}" text-anchor="${Z}" dy="0.35em" font-size="11" font-weight="600" fill="${E}">h = ${j}</text>`}else y+=`<text x="${a}" y="${u+z+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${E}">h = ${j}</text>`}else if(C.paramType==="dihedral"){const a=Math.max(...$.map(l=>b(l.v)))+z+12;y+=`<text x="${w}" y="${a}" text-anchor="middle" font-size="11" font-weight="600" fill="${E}">φ = ${j}</text>`}return o&&(y+=`<text x="${n/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${E}">${o}</text>`),y}function nt(t){const n=T.querySelector("#mol-vis");if(!n||t.length===0)return;const s=520,o=200;if(t.length===1){const i=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" style="width:100%;max-width:${s}px;display:block;margin:0 auto;">${kt(i.param,s,o,i.label,i.color)}</svg>`;n.innerHTML=e}else{const i=Math.floor(s/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const c of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${o}" style="flex:1;max-width:${i}px;">${kt(c.param,i,o,c.label,c.color)}</svg>`;e+="</div>",n.innerHTML=e}}function rt(t,n){const s=T.querySelector("#graph-container");if(!s||t.length<1)return;const o=Tt(),e={bond:v("opt.xBond"),angle:v("opt.xAngle"),height:v("opt.xHeight"),dihedral:v("opt.xDihedral")}[C.paramType],c=lt(),d=520,r=360,p=72,m=24,f=36,g=44,w=d-p-m,F=r-f-g,x=[];for(const a of c)for(const l of t){const u=l[a.key];u!=null&&isFinite(u)&&x.push(u)}x.length===0&&x.push(0);const b=Math.min(...x),z=Math.max(...x),$=(z-b)*.1||.01,y=b-$,I=z+$,L=a=>p+(a-K)/(X-K||1)*w,G=a=>f+F-(a-y)/(I-y||1)*F;let S=`<svg width="${d}" height="${r}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${d}px;" viewBox="0 0 ${d} ${r}">`;S+=`<rect x="${p}" y="${f}" width="${w}" height="${F}" fill="${o.surface}" rx="2"/>`;for(let a=0;a<=5;a++){const l=y+(I-y)*a/5,u=G(l);S+=`<line x1="${p}" y1="${u}" x2="${p+w}" y2="${u}" stroke="${o.grid}" stroke-width="0.5"/>`,S+=`<text x="${p-6}" y="${u+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${l.toFixed(4)}</text>`}for(let a=0;a<=5;a++){const l=K+(X-K)*a/5,u=L(l);S+=`<line x1="${u}" y1="${f}" x2="${u}" y2="${f+F}" stroke="${o.grid}" stroke-width="0.5"/>`,S+=`<text x="${u}" y="${f+F+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${l.toFixed(2)}</text>`}S+=`<line x1="${p}" y1="${f}" x2="${p}" y2="${f+F}" stroke="${o.axis}" stroke-width="1"/>`,S+=`<line x1="${p}" y1="${f+F}" x2="${p+w}" y2="${f+F}" stroke="${o.axis}" stroke-width="1"/>`;for(const a of c){const l=t.filter(h=>h[a.key]!=null&&isFinite(h[a.key])).map(h=>({x:h.param,y:h[a.key]}));if(l.length<2){for(const h of l)S+=`<circle cx="${L(h.x).toFixed(1)}" cy="${G(h.y).toFixed(1)}" r="3" fill="${a.color}"/>`;continue}let u="";for(let h=0;h<l.length;h++){const H=L(l[h].x),M=G(l[h].y);u+=h===0?`M${H.toFixed(1)},${M.toFixed(1)}`:` L${H.toFixed(1)},${M.toFixed(1)}`}S+=`<path d="${u}" fill="none" stroke="${a.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const h of l)S+=`<circle cx="${L(h.x).toFixed(1)}" cy="${G(h.y).toFixed(1)}" r="3" fill="${a.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(l.length>=3&&n){let h=l[0];for(const A of l)A.y<h.y&&(h=A);const H=L(h.x),M=G(h.y);S+=`<line x1="${H}" y1="${M}" x2="${H}" y2="${f+F}" stroke="${a.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,S+=se(H,M,6,a.color)}}if(n&&R>=0&&R<t.length){const a=t[R],l=L(a.param),u=st()?"#ffd700":"#cc8800";S+=`<line x1="${l}" y1="${f}" x2="${l}" y2="${f+F}" stroke="${u}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const h of c){const H=a[h.key];H!=null&&isFinite(H)&&(S+=`<circle cx="${l}" cy="${G(H)}" r="5" fill="${h.color}" stroke="${u}" stroke-width="2"/>`)}}const j=p+8;let E=f+14;for(const a of c)S+=`<rect x="${j}" y="${E-7}" width="10" height="3" rx="1" fill="${a.color}"/>`,S+=`<text x="${j+14}" y="${E-3}" font-size="9" font-weight="600" fill="${o.dim}">${a.label}</text>`,E+=14;S+=`<text x="${p+w/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${v("opt.graphTitle")}</text>`,S+=`<text x="${p+w/2}" y="${r-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,S+=`<text x="14" y="${f+F/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${f+F/2})">${v("opt.yEnergy")}</text>`,S+="</svg>",s.innerHTML=S}function se(t,n,s,o){const i=[];for(let e=0;e<10;e++){const c=Math.PI/2+e*Math.PI/5,d=e%2===0?s:s*.4;i.push(`${(t+d*Math.cos(c)).toFixed(1)},${(n-d*Math.sin(c)).toFixed(1)}`)}return`<polygon points="${i.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}let St=!1;function ie(){if(St)return;St=!0;const t=document.createElement("style");t.textContent=`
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
  `,document.head.appendChild(t)}Gt();jt();Y();
