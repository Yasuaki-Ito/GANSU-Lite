import"./escapeHtml-C3X9h4FT.js";import{p as it}from"./parseXYZ-DPWAdxKf.js";import{V as Yt,W as qt}from"./hessian-BHlibVLg.js";import{t as _,a as Bt,w as Zt,P as Gt,C as Mt,H as Vt}from"./pageCalculator-BJFXHSDI.js";import{t as m,f as lt,i as jt,d as Ut,r as Dt,a as _t,b as Wt,h as ct,g as Tt,c as Jt}from"./nav-s-bM2BaM.js";import{o as Qt}from"./modalDialog-6iQZeHaI.js";const Ft={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},te=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function wt(t,n,r,o,s=18){const e=document.createElement("div");e.className="pte-grid";for(const[p,l,i,d]of te){const g=document.createElement("div");g.className="pte-cell",g.style.gridRow=String(p+1),g.style.gridColumn=String(l+1);const u=i>s;u&&g.classList.add("pte-disabled");const w=i<=2||i<=4||i>=11&&i<=12||i>=19&&i<=20?"pte-s":i>=21&&i<=30?"pte-d":"pte-p";g.classList.add(w),i===o&&g.classList.add("pte-selected"),g.innerHTML=`<span class="pte-z">${i}</span><span class="pte-sym">${d}</span>`,u||g.addEventListener("click",()=>t(d,i)),e.appendChild(g)}return lt(e,{label:n,key:r,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:p=>({row:Number(p.style.gridRow)||0,col:Number(p.style.gridColumn)||0})}),e}function ee(t,n,r){let o=n??null,s=r??null;const e=document.createElement("div");e.className="pte-overlay";const p=document.createElement("div");p.className="pte-modal pte-dual";function l(){p.innerHTML="";const g=document.createElement("div");g.className="pte-tables";const u=document.createElement("div");u.className="pte-col";const w=document.createElement("div");w.className="pte-title",w.textContent=`${m("opt.customAtomA")}${o?": "+o.symbol:""}`,u.appendChild(w),u.appendChild(wt(($,y)=>{o={symbol:$,z:y},l()},m("opt.customAtomA"),"pte-atom-a",o?.z,20)),g.appendChild(u);const k=document.createElement("div");k.className="pte-col";const H=document.createElement("div");H.className="pte-title",H.textContent=`${m("opt.customAtomB")}${s?": "+s.symbol:""}`,k.appendChild(H),k.appendChild(wt(($,y)=>{s={symbol:$,z:y},l()},m("opt.customAtomB"),"pte-atom-b",s?.z,12)),g.appendChild(k),p.appendChild(g);const x=document.createElement("div");x.className="pte-btn-row";const S=document.createElement("button");S.className="pte-btn pte-btn-cancel",S.textContent=m("progress.cancel"),S.addEventListener("click",()=>i()),x.appendChild(S);const L=document.createElement("button");L.className="pte-btn pte-btn-ok",L.textContent=m("common.ok"),L.disabled=!o||!s,L.addEventListener("click",()=>{o&&s&&(i(),t(o.symbol,o.z,s.symbol,s.z))}),x.appendChild(L),p.appendChild(x)}function i(){d(),e.remove()}l(),e.appendChild(p),e.addEventListener("click",g=>{g.target===e&&i()}),document.body.appendChild(e);const d=Qt(p,m("opt.customSelect"),i);p.querySelector('[tabindex="0"]')?.focus()}const zt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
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
H  0.0  0.0  ${(t+1.06).toFixed(6)}`},{id:"c2h4",category:"dissociation",labelKey:"opt.scenC2H4",descKey:"opt.descC2H4",paramType:"bond",defaultMin:1,defaultMax:2.5,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const r=121.7*Math.PI/180,o=1.08*Math.sin(r-Math.PI/2)*-1,s=1.08*Math.cos(r-Math.PI/2),e=Math.abs(o);return["6",`C2H4 CC=${t.toFixed(3)}`,"C   0.000000  0.000000  0.000000",`C   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(-s).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(-s).toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(t+s).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(t+s).toFixed(6)}`].join(`
`)}},{id:"h2o_bond",category:"dissociation",labelKey:"opt.scenH2Obond",descKey:"opt.descH2Obond",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],paramAtomPair:[0,2],generateXYZ:t=>{const n=Math.sin(52*Math.PI/180),r=Math.cos(52*Math.PI/180);return["3",`H2O R=${t.toFixed(3)}`,"O   0.000000  0.000000  0.000000",`H   ${(.96*n).toFixed(6)}  0.000000  ${(.96*r).toFixed(6)}`,`H   ${(-t*n).toFixed(6)}  0.000000  ${(t*r).toFixed(6)}`].join(`
`)}},{id:"h2o",category:"geometry",labelKey:"opt.scenH2O",descKey:"opt.descH2O",paramType:"angle",defaultMin:80,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,s=.96*Math.sin(o),e=.96*Math.cos(o);return`3
H2O angle=${t.toFixed(1)}
O  0.0  0.0  0.0
H  ${s.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-s).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"beh2",category:"geometry",labelKey:"opt.scenBeH2",descKey:"opt.descBeH2",paramType:"angle",defaultMin:90,defaultMax:270,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,s=1.33*Math.sin(o),e=1.33*Math.cos(o);return`3
BeH2 angle=${t.toFixed(1)}
Be  0.0  0.0  0.0
H   ${s.toFixed(6)}  0.0  ${e.toFixed(6)}
H   ${(-s).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"nh3",category:"geometry",labelKey:"opt.scenNH3",descKey:"opt.descNH3",paramType:"height",defaultMin:0,defaultMax:.5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const r=Math.sqrt(Math.max(0,1.024144-t*t)),o=Math.sqrt(3)/2;return["4",`NH3 h=${t.toFixed(3)}`,`N   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${r.toFixed(6)}  0.000000  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(r*o).toFixed(6)}  0.000000`,`H   ${(-r/2).toFixed(6)}  ${(-r*o).toFixed(6)}  0.000000`].join(`
`)}},{id:"ch2",category:"geometry",labelKey:"opt.scenCH2",descKey:"opt.descCH2",paramType:"angle",defaultMin:90,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,s=1.08*Math.sin(o),e=1.08*Math.cos(o);return`3
CH2 angle=${t.toFixed(1)}
C  0.0  0.0  0.0
H  ${s.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-s).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"fhf",category:"geometry",labelKey:"opt.scenFHF",descKey:"opt.descFHF",paramType:"bond",defaultMin:.8,defaultMax:1.5,defaultSteps:20,defaultCharge:-1,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>["3",`FHF- FH=${t.toFixed(3)}`,"F   0.000000  0.000000  0.000000",`H   0.000000  0.000000  ${t.toFixed(6)}`,`F   0.000000  0.000000  ${2.3.toFixed(6)}`].join(`
`)},{id:"h3plus",category:"geometry",labelKey:"opt.scenH3plus",descKey:"opt.descH3plus",paramType:"bond",defaultMin:.5,defaultMax:2.5,defaultSteps:20,defaultCharge:1,defaultMult:1,generateXYZ:t=>{const n=Math.sqrt(3)/2;return["3",`H3+ R=${t.toFixed(3)}`,"H   0.000000  0.000000  0.000000",`H   ${t.toFixed(6)}  0.000000  0.000000`,`H   ${(t/2).toFixed(6)}  ${(t*n).toFixed(6)}  0.000000`].join(`
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,s=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),p=["8",`C2H6 dih=${t.toFixed(1)}`];p.push("C   0.000000  0.000000  0.000000"),p.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const l=t*Math.PI/180;for(let i=0;i<3;i++){const d=i*2*Math.PI/3;p.push(`H   ${(e*Math.cos(d)).toFixed(6)}  ${(e*Math.sin(d)).toFixed(6)}  ${(-s).toFixed(6)}`)}for(let i=0;i<3;i++){const d=i*2*Math.PI/3+l;p.push(`H   ${(e*Math.cos(d)).toFixed(6)}  ${(e*Math.sin(d)).toFixed(6)}  ${(1.54+s).toFixed(6)}`)}return p.join(`
`)}}],oe=["STO-3G","3-21G","6-31G"];let F=zt[0],ot="STO-3G",E=!0,I=!1,Q=0,Z=1,X="HF",N=F.defaultMin,P=F.defaultMax,W=F.defaultSteps,R=!1,at=!1;const rt=new Gt;let M=[],O=!1,Lt=0,A=0,U=null,D=null;function ae(t,n){const r=Ft[t.z]??1,o=Ft[n.z]??1,s=r+o,e=t.z+n.z,p=t.symbol===n.symbol?`${t.symbol}₂`:`${t.symbol}${n.symbol}`;return{id:`custom_${t.symbol}_${n.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(s*.5*10)/10),defaultMax:Math.min(5,Math.round(s*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:l=>`2
${p} R=${l.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${n.symbol}  0.0  0.0  ${l.toFixed(6)}`}}function J(t){return t==="rhf"?ct()?"#00d4ff":"#0077cc":ct()?"#ff8844":"#cc4400"}function pt(){const t=[];return E&&t.push({key:"rhf",label:_(X,!0),color:J("rhf")}),I&&t.push({key:"uhf",label:_(X,!1),color:J("uhf")}),t}const C=document.getElementById("app");function Y(){const t=F.paramType==="angle"||F.paramType==="dihedral"?"°":"Å";C.innerHTML=`
    <div class="opt-page">
      ${Dt("optimize")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${m("opt.scenario")}</h2>
          <div class="opt-scenario-grid" id="scenario-grid"></div>

          <h2>${m("opt.basis")}</h2>
          <div class="opt-basis-row" id="basis-row"></div>

          <h2>${m("opt.method")}</h2>
          <div class="opt-method-row" role="group" aria-label="${m("opt.method")}">
            <button id="btn-rhf" aria-pressed="${E}" class="opt-method-btn${E?" active":""}" style="--method-color:${J("rhf")}">${_(X,!0)}</button>
            ${F.category!=="geometry"?`<button id="btn-uhf" aria-pressed="${I}" class="opt-method-btn${I?" active":""}" style="--method-color:${J("uhf")}">${_(X,!1)}</button>`:""}
          </div>

          <div class="opt-charge-row">
            <label>
              <span>${m("opt.charge")}</span>
              <input id="inp-charge" type="number" min="-3" max="3" value="${Q}" />
            </label>
            <label>
              <span>${m("opt.mult")}</span>
              <input id="inp-mult" type="number" min="1" max="5" value="${Z}" />
            </label>
          </div>

          <h2>${m("opt.param")}</h2>
          <div class="opt-param-form">
            <label>
              <span>${m("opt.min")}</span>
              <input id="param-min" type="number" step="0.1" value="${N}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${m("opt.max")}</span>
              <input id="param-max" type="number" step="0.1" value="${P}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${m("opt.steps")}</span>
              <input id="param-steps" type="number" min="3" max="50" value="${W}" />
            </label>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${m("common.theory")}:</label>${Bt("theory-sel",X,"",Vt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${R?"disabled":""}>
            ${R?m("opt.running"):m("opt.run")}
          </button>
          ${R?`<button id="stop-btn" class="opt-stop-btn">${m("opt.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-summary"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis"></div>
          <div id="graph-container">
            ${!O&&!R?`<p class="opt-hint">${m("opt.waiting")}</p>`:""}
          </div>
          <div id="scan-slider-area"></div>
        </div>
      </div>
    </div>`,de();const n=C.querySelector("#scenario-grid"),r=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const l of r){const i=zt.filter(u=>u.category===l.key);if(i.length===0)continue;const d=document.createElement("div");d.className="opt-category-header",d.textContent=m(l.labelKey),n.appendChild(d);const g=document.createElement("div");g.className="opt-category-row";for(const u of i){const w=document.createElement("div");w.className="opt-scenario-card"+(u.id===F.id?" selected":""),w.innerHTML=`<strong>${m(u.labelKey)}</strong><span>${m(u.descKey)}</span>`,w.addEventListener("click",()=>{R||(F=u,N=u.defaultMin,P=u.defaultMax,W=u.defaultSteps,Q=u.defaultCharge,Z=u.defaultMult,u.category==="geometry"&&(I=!1,E=!0),U=null,D=null,M=[],O=!1,Y())}),g.appendChild(w)}n.appendChild(g)}{const l=document.createElement("div");l.className="opt-category-header",l.textContent=m("opt.catCustom"),n.appendChild(l);const i=document.createElement("div");i.className="opt-category-row";const d=F.id.startsWith("custom_"),g=document.createElement("div");g.className="opt-scenario-card"+(d?" selected":"");const u=U&&D?`${U.symbol} + ${D.symbol}`:m("opt.customSelect");g.innerHTML=`<strong>${u}</strong><span>${m("opt.catCustom")}</span>`,g.addEventListener("click",()=>{R||ee((w,k,H,x)=>{U={symbol:w,z:k},D={symbol:H,z:x},o()},U,D)}),i.appendChild(g),n.appendChild(i)}lt(n,{label:m("opt.scenario")});function o(){if(!U||!D)return;const l=ae(U,D);F=l,N=l.defaultMin,P=l.defaultMax,W=l.defaultSteps,Q=l.defaultCharge,Z=l.defaultMult,(U.z+D.z-Q)%2!==0?(E=!1,I=!0):(E=!0,I=!0),M=[],O=!1,Y()}const s=C.querySelector("#basis-row"),e=F.basisOptions??oe;e.includes(ot)||(ot=e[0]);for(const l of e){const i=document.createElement("button");i.className="opt-basis-btn"+(l===ot?" selected":""),i.textContent=l,i.addEventListener("click",()=>{R||(ot=l,M=[],O=!1,Y())}),s.appendChild(i)}lt(s,{label:m("opt.basis"),itemSelector:".opt-basis-btn"}),C.querySelector("#btn-rhf").addEventListener("click",()=>{R||E&&!I||(E=!E,M=[],O=!1,Y(),C.querySelector("#btn-rhf")?.focus())}),C.querySelector("#btn-uhf")?.addEventListener("click",()=>{R||I&&!E||(I=!I,M=[],O=!1,Y(),C.querySelector("#btn-uhf")?.focus())});for(const l of C.querySelectorAll(".opt-charge-row input, .opt-param-form input"))l.disabled=R;const p=()=>{M=[],O=!1,C.querySelector("#graph-container").innerHTML=`<p class="opt-hint">${m("opt.waiting")}</p>`,C.querySelector("#result-summary").innerHTML="",C.querySelector("#scan-slider-area").innerHTML="",nt([{param:(N+P)/2}])};C.querySelector("#inp-charge").addEventListener("change",l=>{Q=parseInt(l.target.value,10),p()}),C.querySelector("#inp-mult").addEventListener("change",l=>{Z=parseInt(l.target.value,10),p()}),C.querySelector("#nav-theme").addEventListener("click",()=>{_t(),Y()}),C.querySelector("#nav-lang").addEventListener("click",()=>{Wt(),Y()}),Zt(C,"theory-sel",R,l=>{X=l,M=[],O=!1,Y()}),C.querySelector("#run-btn").addEventListener("click",ne),C.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0,rt.stop()}),C.querySelector("#param-min").addEventListener("change",l=>{N=parseFloat(l.target.value)}),C.querySelector("#param-max").addEventListener("change",l=>{P=parseFloat(l.target.value)}),C.querySelector("#param-steps").addEventListener("change",l=>{const i=l.target;let d=parseInt(i.value,10);(isNaN(d)||d<3)&&(d=3),d>50&&(d=50),i.value=String(d),W=d}),M.length>0&&st(M,O),O?(re(),se(),Et()):nt([{param:(N+P)/2}])}async function ne(){if(R)return;const t=it(F.generateXYZ(P)),n=Yt(t,Q);if(!qt(n,Z)){alert(m("opt.badMult").replace("{n}",String(n)).replace("{m}",String(Z)));return}if(E&&Z!==1){alert(m("opt.rhfOpenShell").replace("{m}",String(Z)));return}if(X!=="HF"&&I&&E&&W>=15){const d=Math.round(W*2*8/60);if(!confirm(Jt("opt.confirmSlow",{n:W,min:d})))return}R=!0,at=!1,rt.begin(),M=[],O=!1,Y();const r=Math.max(3,Math.min(50,W)),o=[];for(let d=0;d<=r;d++)o.push(N+(P-N)*d/r);const s=performance.now(),e=(E?o.length:0)+(I?o.length:0);let p=0;try{const d={basis:ot,charge:Q,multiplicity:Z,theory:X};let g;if(E)for(let u=0;u<o.length&&!at;u++){const w=o[u],k=it(F.generateXYZ(w)),H=await rt.scf({...d,atoms:k,initialDensity:g});g=H.density,M.push({param:w,rhf:H.energy}),p++,Ht(p,e),st(M,!1);{const x=[{param:w,label:_(X,!0),color:J("rhf")}];I&&x.push({param:(N+P)/2,label:_(X,!1),color:J("uhf")}),nt(x)}}else for(const u of o)M.push({param:u,rhf:NaN});if(I&&!at){let u;for(let w=0;w<o.length&&!at;w++){const k=o[w],H=it(F.generateXYZ(k));try{const x=await rt.scf({...d,method:"UHF",atoms:H,initialDensity:u});x.lastDeltaE<1e-6?(u=x.density,M[w].uhf=x.energy):console.warn(`UHF not converged at param=${k}, deltaE=${x.lastDeltaE}`)}catch(x){if(x instanceof Mt)break;console.warn("UHF error at param",k,x)}p++,Ht(p,e),st(M,!1);{const x=[];if(E){const S=M.filter($=>isFinite($.rhf)),L=S.length>0?S.reduce(($,y)=>$.rhf<y.rhf?$:y):null;x.push({param:L?.param??(N+P)/2,label:_(X,!0),color:J("rhf")})}x.push({param:k,label:_(X,!1),color:J("uhf")}),nt(x)}}}}catch(d){d instanceof Mt||console.error("Scan error:",d)}Lt=performance.now()-s,R=!1,O=!0;const l=E?"rhf":"uhf";let i=0;for(let d=1;d<M.length;d++){const g=M[d][l],u=M[i][l];g!=null&&isFinite(g)&&(u==null||!isFinite(u)||g<u)&&(i=d)}A=i,Y()}function Ht(t,n){const r=C.querySelector("#progress-area");if(!r)return;const o=(t/n*100).toFixed(0),s=m("opt.progress").replace("{n}",String(t)).replace("{total}",String(n));r.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${s}</p>`}function re(){const t=C.querySelector("#result-summary");if(!t||M.length===0)return;const n=F.paramType==="angle"||F.paramType==="dihedral"?"°":"Å",r=(Lt/1e3).toFixed(1),o=pt();let s="";for(const e of o){const p=M.filter(i=>i[e.key]!=null&&isFinite(i[e.key])).map(i=>({param:i.param,e:i[e.key]}));if(p.length===0)continue;let l=p[0];for(const i of p)i.e<l.e&&(l=i);s+=`<tr>
      <td><span class="opt-dot" style="background:${e.color}"></span>${e.label}</td>
      <td>${l.param.toFixed(4)} ${n}</td>
      <td><strong>${l.e.toFixed(8)} Eh</strong></td>
    </tr>`}t.innerHTML=`
    <div class="opt-summary">
      <h3>${m("opt.done")} (${r} s)</h3>
      <table>
        <tr><th></th><th>${m("opt.resultParam")}</th><th>${m("opt.resultEnergy")}</th></tr>
        ${s}
      </table>
    </div>`}function se(){const t=C.querySelector("#scan-slider-area");if(!t||M.length===0)return;A>=M.length&&(A=0);const n=F.paramType==="angle"||F.paramType==="dihedral",r=n?"°":" Å",o=n?M[A].param.toFixed(1):M[A].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" aria-label="${m("opt.param")}" min="0" max="${M.length-1}" value="${A}" />
      <div class="walsh-slider-label">${o}${r}</div>
    </div>`,C.querySelector("#scan-slider")?.addEventListener("input",s=>{A=parseInt(s.target.value);const e=M[A].param,p=C.querySelector(".walsh-slider-label");p&&(p.textContent=`${n?e.toFixed(1):e.toFixed(3)}${r}`),st(M,!0),Et()})}function Et(){if(M.length===0)return;A>=M.length&&(A=0);const t=M[A],n=pt(),r=[];for(const o of n)r.push({param:t.param,label:o.label,color:o.color});r.length>0&&nt(r)}const ie={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},Ct={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function Nt(t){if(F.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const n=["x","y","z"].map(r=>({a:r,r:Math.max(...t.map(o=>o[r]))-Math.min(...t.map(o=>o[r]))})).sort((r,o)=>o.r-r.r);return{pU:n[0].a,pV:n[1].a,pW:n[2].a}}function Kt(t,n){const r=n??Nt(t);if(F.paramType==="height"){const o=Math.cos(Math.PI/6),s=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*s,v:e.z}))}return t.map(o=>({u:o[r.pU],v:o[r.pV]}))}function dt(t){const n=t.split(`
`),r=parseInt(n[0].trim()),o=[];for(let s=2;s<2+r;s++){const e=n[s].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function le(t,n,r){let o=[];for(const $ of[N,P])o.push(...dt(F.generateXYZ($)));const s=Nt(o);let e=[],p=[];for(const $ of[N,P]){const y=Kt(dt(F.generateXYZ($)),s);e.push(...y.map(G=>G.u)),p.push(...y.map(G=>G.v))}const l=Math.min(...e),i=Math.max(...e),d=Math.min(...p),g=Math.max(...p),u=i-l||.01,w=g-d||.01,k=r,H=r+30,x=Math.min((t-2*r)/u,(n-k-H)/w,120),S=(d+g)/2,L=(k-H)/2;return{scale:x,uMid:(l+i)/2,vMid:S,cySvgOffset:L,axes:s}}function kt(t,n,r,o,s){const e=dt(F.generateXYZ(t));if(e.length===0)return"";const p=Tt(),l=35,{scale:i,uMid:d,vMid:g,cySvgOffset:u,axes:w}=le(n,r,l),k=n/2,H=r/2+u,x=a=>k+(a-d)*i,S=a=>H-(a-g)*i,L=18,$=Kt(e,w);let y="";for(let a=0;a<e.length;a++)for(let c=a+1;c<e.length;c++){const f=e[a].x-e[c].x,h=e[a].y-e[c].y,v=e[a].z-e[c].z,b=Math.sqrt(f*f+h*h+v*v),K=1.4*((Ct[e[a].sym]??.7)+(Ct[e[c].sym]??.7));b<K&&(y+=`<line x1="${x($[a].u)}" y1="${S($[a].v)}" x2="${x($[c].u)}" y2="${S($[c].v)}" stroke="${p.grid}" stroke-width="4" stroke-linecap="round"/>`)}const G=e.map((a,c)=>c).sort((a,c)=>e[a][w.pW]-e[c][w.pW]);for(const a of G){const c=x($[a].u),f=S($[a].v),h=ie[e[a].sym]??"#888";y+=`<circle cx="${c}" cy="${f}" r="${L}" fill="${h}" stroke="${p.axis}" stroke-width="1.2"/>`,y+=`<text x="${c}" y="${f}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[a].sym}</text>`}const q=F.paramType==="angle"||F.paramType==="dihedral",V=q?"°":"Å",j=`${q?t.toFixed(1):t.toFixed(3)} ${V}`,z=s??p.accent;if(F.paramType==="bond"){const[a,c]=F.paramAtomPair??[0,1],f=x($[a].u),h=x($[c].u),v=Math.max(S($[a].v),S($[c].v))+L+10;y+=`<line x1="${f}" y1="${v}" x2="${h}" y2="${v}" stroke="${z}" stroke-width="1.2"/>`,y+=`<line x1="${f}" y1="${v-4}" x2="${f}" y2="${v+4}" stroke="${z}" stroke-width="1.2"/>`,y+=`<line x1="${h}" y1="${v-4}" x2="${h}" y2="${v+4}" stroke="${z}" stroke-width="1.2"/>`;const b=h>f?1:-1;y+=`<polygon points="${f},${v} ${f+b*6},${v-3} ${f+b*6},${v+3}" fill="${z}"/>`,y+=`<polygon points="${h},${v} ${h-b*6},${v-3} ${h-b*6},${v+3}" fill="${z}"/>`,y+=`<text x="${(f+h)/2}" y="${v+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">${j}</text>`}else if(F.paramType==="angle"){const a=x($[0].u),c=S($[0].v),f=x($[1].u),h=S($[1].v),v=x($[2].u),b=S($[2].v),K=Math.atan2(h-c,f-a),tt=Math.atan2(b-c,v-a),B=22,ut=a+B*Math.cos(K),ft=c+B*Math.sin(K),ht=a+B*Math.cos(tt),mt=c+B*Math.sin(tt),Rt=(ut-a)*(mt-c)-(ft-c)*(ht-a)>0?1:0;y+=`<path d="M ${ut} ${ft} A ${B} ${B} 0 0 ${Rt} ${ht} ${mt}" fill="none" stroke="${z}" stroke-width="1.5"/>`;let et=tt-K;et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI);const xt=K+et/2,gt=B+14;y+=`<text x="${a+gt*Math.cos(xt)}" y="${c+gt*Math.sin(xt)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${z}">${j}</text>`;const yt=e[1].x-e[0].x,$t=e[1].y-e[0].y,bt=e[1].z-e[0].z,It=Math.sqrt(yt*yt+$t*$t+bt*bt),At=(a+f)/2,Pt=(c+h)/2,vt=Math.atan2(h-c,f-a),Ot=At+12*Math.cos(vt+Math.PI/2),Xt=Pt+12*Math.sin(vt+Math.PI/2);y+=`<text x="${Ot}" y="${Xt}" text-anchor="middle" dy="0.35em" font-size="9" fill="${p.dim}">${It.toFixed(2)} Å</text>`}else if(F.paramType==="height"){const a=x($[0].u),c=S($[0].v),f=S(0),h=Math.min(...$.slice(1).map(b=>x(b.u)))-20,v=Math.max(...$.slice(1).map(b=>x(b.u)))+20;if(y+=`<line x1="${h}" y1="${f}" x2="${v}" y2="${f}" stroke="${p.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,y+=`<text x="${v+4}" y="${f}" dy="0.35em" font-size="9" fill="${p.dim}">H₃ plane</text>`,Math.abs(c-f)>8){const b=a>k?-24:24;y+=`<line x1="${a+b}" y1="${c}" x2="${a+b}" y2="${f}" stroke="${z}" stroke-width="1.5"/>`,y+=`<line x1="${a+b-5}" y1="${c}" x2="${a+b+5}" y2="${c}" stroke="${z}" stroke-width="1.5"/>`,y+=`<line x1="${a+b-5}" y1="${f}" x2="${a+b+5}" y2="${f}" stroke="${z}" stroke-width="1.5"/>`;const K=c<f?1:-1;y+=`<polygon points="${a+b},${c} ${a+b-3},${c+K*6} ${a+b+3},${c+K*6}" fill="${z}"/>`,y+=`<polygon points="${a+b},${f} ${a+b-3},${f-K*6} ${a+b+3},${f-K*6}" fill="${z}"/>`;const tt=a+b+(b>0?10:-10),B=b>0?"start":"end";y+=`<text x="${tt}" y="${(c+f)/2}" text-anchor="${B}" dy="0.35em" font-size="11" font-weight="600" fill="${z}">h = ${j}</text>`}else y+=`<text x="${a}" y="${f+L+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">h = ${j}</text>`}else if(F.paramType==="dihedral"){const a=Math.max(...$.map(c=>S(c.v)))+L+12;y+=`<text x="${k}" y="${a}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">φ = ${j}</text>`}return o&&(y+=`<text x="${n/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${z}">${o}</text>`),y}function nt(t){const n=C.querySelector("#mol-vis");if(!n||t.length===0)return;const r=520,o=200;if(t.length===1){const s=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="width:100%;max-width:${r}px;display:block;margin:0 auto;">${kt(s.param,r,o,s.label,s.color)}</svg>`;n.innerHTML=e}else{const s=Math.floor(r/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const p of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" style="flex:1;max-width:${s}px;">${kt(p.param,s,o,p.label,p.color)}</svg>`;e+="</div>",n.innerHTML=e}}function st(t,n){const r=C.querySelector("#graph-container");if(!r||t.length<1)return;const o=Tt(),e={bond:m("opt.xBond"),angle:m("opt.xAngle"),height:m("opt.xHeight"),dihedral:m("opt.xDihedral")}[F.paramType],p=pt(),l=520,i=360,d=72,g=24,u=36,w=44,k=l-d-g,H=i-u-w,x=[];for(const a of p)for(const c of t){const f=c[a.key];f!=null&&isFinite(f)&&x.push(f)}x.length===0&&x.push(0);const S=Math.min(...x),L=Math.max(...x),$=(L-S)*.1||.01,y=S-$,G=L+$,q=a=>d+(a-N)/(P-N||1)*k,V=a=>u+H-(a-y)/(G-y||1)*H;let T=`<svg width="${l}" height="${i}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${l}px;" viewBox="0 0 ${l} ${i}">`;T+=`<rect x="${d}" y="${u}" width="${k}" height="${H}" fill="${o.surface}" rx="2"/>`;for(let a=0;a<=5;a++){const c=y+(G-y)*a/5,f=V(c);T+=`<line x1="${d}" y1="${f}" x2="${d+k}" y2="${f}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${d-6}" y="${f+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${c.toFixed(4)}</text>`}for(let a=0;a<=5;a++){const c=N+(P-N)*a/5,f=q(c);T+=`<line x1="${f}" y1="${u}" x2="${f}" y2="${u+H}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${f}" y="${u+H+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${c.toFixed(2)}</text>`}T+=`<line x1="${d}" y1="${u}" x2="${d}" y2="${u+H}" stroke="${o.axis}" stroke-width="1"/>`,T+=`<line x1="${d}" y1="${u+H}" x2="${d+k}" y2="${u+H}" stroke="${o.axis}" stroke-width="1"/>`;for(const a of p){const c=t.filter(h=>h[a.key]!=null&&isFinite(h[a.key])).map(h=>({x:h.param,y:h[a.key]}));if(c.length<2){for(const h of c)T+=`<circle cx="${q(h.x).toFixed(1)}" cy="${V(h.y).toFixed(1)}" r="3" fill="${a.color}"/>`;continue}let f="";for(let h=0;h<c.length;h++){const v=q(c[h].x),b=V(c[h].y);f+=h===0?`M${v.toFixed(1)},${b.toFixed(1)}`:` L${v.toFixed(1)},${b.toFixed(1)}`}T+=`<path d="${f}" fill="none" stroke="${a.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const h of c)T+=`<circle cx="${q(h.x).toFixed(1)}" cy="${V(h.y).toFixed(1)}" r="3" fill="${a.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(c.length>=3&&n){let h=c[0];for(const K of c)K.y<h.y&&(h=K);const v=q(h.x),b=V(h.y);T+=`<line x1="${v}" y1="${b}" x2="${v}" y2="${u+H}" stroke="${a.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,T+=ce(v,b,6,a.color)}}if(n&&A>=0&&A<t.length){const a=t[A],c=q(a.param),f=ct()?"#ffd700":"#cc8800";T+=`<line x1="${c}" y1="${u}" x2="${c}" y2="${u+H}" stroke="${f}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const h of p){const v=a[h.key];v!=null&&isFinite(v)&&(T+=`<circle cx="${c}" cy="${V(v)}" r="5" fill="${h.color}" stroke="${f}" stroke-width="2"/>`)}}const j=d+8;let z=u+14;for(const a of p)T+=`<rect x="${j}" y="${z-7}" width="10" height="3" rx="1" fill="${a.color}"/>`,T+=`<text x="${j+14}" y="${z-3}" font-size="9" font-weight="600" fill="${o.dim}">${a.label}</text>`,z+=14;T+=`<text x="${d+k/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${m("opt.graphTitle")}</text>`,T+=`<text x="${d+k/2}" y="${i-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,T+=`<text x="14" y="${u+H/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${u+H/2})">${m("opt.yEnergy")}</text>`,T+="</svg>",r.innerHTML=T}function ce(t,n,r,o){const s=[];for(let e=0;e<10;e++){const p=Math.PI/2+e*Math.PI/5,l=e%2===0?r:r*.4;s.push(`${(t+l*Math.cos(p)).toFixed(1)},${(n-l*Math.sin(p)).toFixed(1)}`)}return`<polygon points="${s.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}let St=!1;function de(){if(St)return;St=!0;const t=document.createElement("style");t.textContent=`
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
      background: var(--method-color); color: var(--color-accent-on);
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
      font-family: monospace; text-align: center;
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
      font-family: monospace;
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
  `,document.head.appendChild(t)}jt();Ut();Y();
