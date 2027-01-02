import"./escapeHtml-BriGDL7_.js";import{i as Xt}from"./pageStyles-f51D9732.js";import{p as lt}from"./parseXYZ-BkGWEbVf.js";import{V as Yt,W as qt}from"./hessian-DcDS26yy.js";import{t as _,a as Bt,w as Zt,P as Gt,C as vt,H as Vt}from"./pageCalculator-D9ijnolj.js";import{t as m,f as it,i as jt,d as Ut,r as Dt,b as _t,c as Wt,h as ct,g as kt,a as Jt}from"./nav-C484Wxoo.js";import{o as Qt}from"./modalDialog-6iQZeHaI.js";const Ft={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},te=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function Ht(t,n,s,o,r=18){const e=document.createElement("div");e.className="pte-grid";for(const[p,i,l,d]of te){const y=document.createElement("div");y.className="pte-cell",y.style.gridRow=String(p+1),y.style.gridColumn=String(i+1);const u=l>r;u&&y.classList.add("pte-disabled");const H=l<=2||l<=4||l>=11&&l<=12||l>=19&&l<=20?"pte-s":l>=21&&l<=30?"pte-d":"pte-p";y.classList.add(H),l===o&&y.classList.add("pte-selected"),y.innerHTML=`<span class="pte-z">${l}</span><span class="pte-sym">${d}</span>`,u||y.addEventListener("click",()=>t(d,l)),e.appendChild(y)}return it(e,{label:n,key:s,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:p=>({row:Number(p.style.gridRow)||0,col:Number(p.style.gridColumn)||0})}),e}function ee(t,n,s){let o=n??null,r=s??null;const e=document.createElement("div");e.className="pte-overlay";const p=document.createElement("div");p.className="pte-modal pte-dual";function i(){p.innerHTML="";const y=document.createElement("div");y.className="pte-tables";const u=document.createElement("div");u.className="pte-col";const H=document.createElement("div");H.className="pte-title",H.textContent=`${m("opt.customAtomA")}${o?": "+o.symbol:""}`,u.appendChild(H),u.appendChild(Ht((g,$)=>{o={symbol:g,z:$},i()},m("opt.customAtomA"),"pte-atom-a",o?.z,20)),y.appendChild(u);const S=document.createElement("div");S.className="pte-col";const C=document.createElement("div");C.className="pte-title",C.textContent=`${m("opt.customAtomB")}${r?": "+r.symbol:""}`,S.appendChild(C),S.appendChild(Ht((g,$)=>{r={symbol:g,z:$},i()},m("opt.customAtomB"),"pte-atom-b",r?.z,12)),y.appendChild(S),p.appendChild(y);const x=document.createElement("div");x.className="pte-btn-row";const k=document.createElement("button");k.className="pte-btn pte-btn-cancel",k.textContent=m("progress.cancel"),k.addEventListener("click",()=>l()),x.appendChild(k);const E=document.createElement("button");E.className="pte-btn pte-btn-ok",E.textContent=m("common.ok"),E.disabled=!o||!r,E.addEventListener("click",()=>{o&&r&&(l(),t(o.symbol,o.z,r.symbol,r.z))}),x.appendChild(E),p.appendChild(x)}function l(){d(),e.remove()}i(),e.appendChild(p),e.addEventListener("click",y=>{y.target===e&&l()}),document.body.appendChild(e);const d=Qt(p,m("opt.customSelect"),l);p.querySelector('[tabindex="0"]')?.focus()}const Tt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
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
H  0.0  0.0  ${(t+1.06).toFixed(6)}`},{id:"c2h4",category:"dissociation",labelKey:"opt.scenC2H4",descKey:"opt.descC2H4",paramType:"bond",defaultMin:1,defaultMax:2.5,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const s=121.7*Math.PI/180,o=1.08*Math.sin(s-Math.PI/2)*-1,r=1.08*Math.cos(s-Math.PI/2),e=Math.abs(o);return["6",`C2H4 CC=${t.toFixed(3)}`,"C   0.000000  0.000000  0.000000",`C   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(-r).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(-r).toFixed(6)}`,`H   ${e.toFixed(6)}  0.000000  ${(t+r).toFixed(6)}`,`H   ${(-e).toFixed(6)}  0.000000  ${(t+r).toFixed(6)}`].join(`
`)}},{id:"h2o_bond",category:"dissociation",labelKey:"opt.scenH2Obond",descKey:"opt.descH2Obond",paramType:"bond",defaultMin:.5,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],paramAtomPair:[0,2],generateXYZ:t=>{const n=Math.sin(52*Math.PI/180),s=Math.cos(52*Math.PI/180);return["3",`H2O R=${t.toFixed(3)}`,"O   0.000000  0.000000  0.000000",`H   ${(.96*n).toFixed(6)}  0.000000  ${(.96*s).toFixed(6)}`,`H   ${(-t*n).toFixed(6)}  0.000000  ${(t*s).toFixed(6)}`].join(`
`)}},{id:"h2o",category:"geometry",labelKey:"opt.scenH2O",descKey:"opt.descH2O",paramType:"angle",defaultMin:80,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,r=.96*Math.sin(o),e=.96*Math.cos(o);return`3
H2O angle=${t.toFixed(1)}
O  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"beh2",category:"geometry",labelKey:"opt.scenBeH2",descKey:"opt.descBeH2",paramType:"angle",defaultMin:90,defaultMax:270,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,r=1.33*Math.sin(o),e=1.33*Math.cos(o);return`3
BeH2 angle=${t.toFixed(1)}
Be  0.0  0.0  0.0
H   ${r.toFixed(6)}  0.0  ${e.toFixed(6)}
H   ${(-r).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"nh3",category:"geometry",labelKey:"opt.scenNH3",descKey:"opt.descNH3",paramType:"height",defaultMin:0,defaultMax:.5,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const s=Math.sqrt(Math.max(0,1.024144-t*t)),o=Math.sqrt(3)/2;return["4",`NH3 h=${t.toFixed(3)}`,`N   0.000000  0.000000  ${t.toFixed(6)}`,`H   ${s.toFixed(6)}  0.000000  0.000000`,`H   ${(-s/2).toFixed(6)}  ${(s*o).toFixed(6)}  0.000000`,`H   ${(-s/2).toFixed(6)}  ${(-s*o).toFixed(6)}  0.000000`].join(`
`)}},{id:"ch2",category:"geometry",labelKey:"opt.scenCH2",descKey:"opt.descCH2",paramType:"angle",defaultMin:90,defaultMax:180,defaultSteps:20,defaultCharge:0,defaultMult:1,generateXYZ:t=>{const o=t*Math.PI/180/2,r=1.08*Math.sin(o),e=1.08*Math.cos(o);return`3
CH2 angle=${t.toFixed(1)}
C  0.0  0.0  0.0
H  ${r.toFixed(6)}  0.0  ${e.toFixed(6)}
H  ${(-r).toFixed(6)}  0.0  ${e.toFixed(6)}`}},{id:"fhf",category:"geometry",labelKey:"opt.scenFHF",descKey:"opt.descFHF",paramType:"bond",defaultMin:.8,defaultMax:1.5,defaultSteps:20,defaultCharge:-1,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>["3",`FHF- FH=${t.toFixed(3)}`,"F   0.000000  0.000000  0.000000",`H   0.000000  0.000000  ${t.toFixed(6)}`,`F   0.000000  0.000000  ${2.3.toFixed(6)}`].join(`
`)},{id:"h3plus",category:"geometry",labelKey:"opt.scenH3plus",descKey:"opt.descH3plus",paramType:"bond",defaultMin:.5,defaultMax:2.5,defaultSteps:20,defaultCharge:1,defaultMult:1,generateXYZ:t=>{const n=Math.sqrt(3)/2;return["3",`H3+ R=${t.toFixed(3)}`,"H   0.000000  0.000000  0.000000",`H   ${t.toFixed(6)}  0.000000  0.000000`,`H   ${(t/2).toFixed(6)}  ${(t*n).toFixed(6)}  0.000000`].join(`
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,r=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),p=["8",`C2H6 dih=${t.toFixed(1)}`];p.push("C   0.000000  0.000000  0.000000"),p.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const i=t*Math.PI/180;for(let l=0;l<3;l++){const d=l*2*Math.PI/3;p.push(`H   ${(e*Math.cos(d)).toFixed(6)}  ${(e*Math.sin(d)).toFixed(6)}  ${(-r).toFixed(6)}`)}for(let l=0;l<3;l++){const d=l*2*Math.PI/3+i;p.push(`H   ${(e*Math.cos(d)).toFixed(6)}  ${(e*Math.sin(d)).toFixed(6)}  ${(1.54+r).toFixed(6)}`)}return p.join(`
`)}}],oe=["STO-3G","3-21G","6-31G"];let F=Tt[0],ot="STO-3G",z=!0,P=!1,Q=0,Z=1,X="HF",N=F.defaultMin,I=F.defaultMax,W=F.defaultSteps,R=!1,at=!1;const st=new Gt;let v=[],O=!1,Lt=0,A=0,U=null,D=null;function ae(t,n){const s=Ft[t.z]??1,o=Ft[n.z]??1,r=s+o,e=t.z+n.z,p=t.symbol===n.symbol?`${t.symbol}₂`:`${t.symbol}${n.symbol}`;return{id:`custom_${t.symbol}_${n.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(r*.5*10)/10),defaultMax:Math.min(5,Math.round(r*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:i=>`2
${p} R=${i.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${n.symbol}  0.0  0.0  ${i.toFixed(6)}`}}function J(t){return t==="rhf"?ct()?"#00d4ff":"#0077cc":ct()?"#ff8844":"#cc4400"}function pt(){const t=[];return z&&t.push({key:"rhf",label:_(X,!0),color:J("rhf")}),P&&t.push({key:"uhf",label:_(X,!1),color:J("uhf")}),t}const w=document.getElementById("app");function Y(){const t=F.paramType==="angle"||F.paramType==="dihedral"?"°":"Å";w.innerHTML=`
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
            <button id="btn-rhf" aria-pressed="${z}" class="opt-method-btn${z?" active":""}" style="--method-color:${J("rhf")}">${_(X,!0)}</button>
            ${F.category!=="geometry"?`<button id="btn-uhf" aria-pressed="${P}" class="opt-method-btn${P?" active":""}" style="--method-color:${J("uhf")}">${_(X,!1)}</button>`:""}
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
              <input id="param-max" type="number" step="0.1" value="${I}" />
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
    </div>`,de();const n=w.querySelector("#scenario-grid"),s=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const i of s){const l=Tt.filter(u=>u.category===i.key);if(l.length===0)continue;const d=document.createElement("div");d.className="opt-category-header",d.textContent=m(i.labelKey),n.appendChild(d);const y=document.createElement("div");y.className="opt-category-row";for(const u of l){const H=document.createElement("div");H.className="opt-scenario-card"+(u.id===F.id?" selected":""),H.innerHTML=`<strong>${m(u.labelKey)}</strong><span>${m(u.descKey)}</span>`,H.addEventListener("click",()=>{R||(F=u,N=u.defaultMin,I=u.defaultMax,W=u.defaultSteps,Q=u.defaultCharge,Z=u.defaultMult,u.category==="geometry"&&(P=!1,z=!0),U=null,D=null,v=[],O=!1,Y())}),y.appendChild(H)}n.appendChild(y)}{const i=document.createElement("div");i.className="opt-category-header",i.textContent=m("opt.catCustom"),n.appendChild(i);const l=document.createElement("div");l.className="opt-category-row";const d=F.id.startsWith("custom_"),y=document.createElement("div");y.className="opt-scenario-card"+(d?" selected":"");const u=U&&D?`${U.symbol} + ${D.symbol}`:m("opt.customSelect");y.innerHTML=`<strong>${u}</strong><span>${m("opt.catCustom")}</span>`,y.addEventListener("click",()=>{R||ee((H,S,C,x)=>{U={symbol:H,z:S},D={symbol:C,z:x},o()},U,D)}),l.appendChild(y),n.appendChild(l)}it(n,{label:m("opt.scenario")});function o(){if(!U||!D)return;const i=ae(U,D);F=i,N=i.defaultMin,I=i.defaultMax,W=i.defaultSteps,Q=i.defaultCharge,Z=i.defaultMult,(U.z+D.z-Q)%2!==0?(z=!1,P=!0):(z=!0,P=!0),v=[],O=!1,Y()}const r=w.querySelector("#basis-row"),e=F.basisOptions??oe;e.includes(ot)||(ot=e[0]);for(const i of e){const l=document.createElement("button");l.className="opt-basis-btn"+(i===ot?" selected":""),l.textContent=i,l.addEventListener("click",()=>{R||(ot=i,v=[],O=!1,Y())}),r.appendChild(l)}it(r,{label:m("opt.basis"),itemSelector:".opt-basis-btn"}),w.querySelector("#btn-rhf").addEventListener("click",()=>{R||z&&!P||(z=!z,v=[],O=!1,Y(),w.querySelector("#btn-rhf")?.focus())}),w.querySelector("#btn-uhf")?.addEventListener("click",()=>{R||P&&!z||(P=!P,v=[],O=!1,Y(),w.querySelector("#btn-uhf")?.focus())});for(const i of w.querySelectorAll(".opt-charge-row input, .opt-param-form input"))i.disabled=R;const p=()=>{v=[],O=!1,w.querySelector("#graph-container").innerHTML=`<p class="opt-hint">${m("opt.waiting")}</p>`,w.querySelector("#result-summary").innerHTML="",w.querySelector("#scan-slider-area").innerHTML="",nt([{param:(N+I)/2}])};w.querySelector("#inp-charge").addEventListener("change",i=>{Q=parseInt(i.target.value,10),p()}),w.querySelector("#inp-mult").addEventListener("change",i=>{Z=parseInt(i.target.value,10),p()}),w.querySelector("#nav-theme").addEventListener("click",()=>{_t(),Y()}),w.querySelector("#nav-lang").addEventListener("click",()=>{Wt(),Y()}),Zt(w,"theory-sel",R,i=>{X=i,v=[],O=!1,Y()}),w.querySelector("#run-btn").addEventListener("click",ne),w.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0,st.stop()}),w.querySelector("#param-min").addEventListener("change",i=>{N=parseFloat(i.target.value)}),w.querySelector("#param-max").addEventListener("change",i=>{I=parseFloat(i.target.value)}),w.querySelector("#param-steps").addEventListener("change",i=>{const l=i.target;let d=parseInt(l.value,10);(isNaN(d)||d<3)&&(d=3),d>50&&(d=50),l.value=String(d),W=d}),v.length>0&&rt(v,O),O?(se(),re(),Et()):nt([{param:(N+I)/2}])}async function ne(){if(R)return;const t=lt(F.generateXYZ(I)),n=Yt(t,Q);if(!qt(n,Z)){alert(m("opt.badMult").replace("{n}",String(n)).replace("{m}",String(Z)));return}if(z&&Z!==1){alert(m("opt.rhfOpenShell").replace("{m}",String(Z)));return}if(X!=="HF"&&P&&z&&W>=15){const d=Math.round(W*2*8/60);if(!confirm(Jt("opt.confirmSlow",{n:W,min:d})))return}R=!0,at=!1,st.begin(),v=[],O=!1,Y();const s=Math.max(3,Math.min(50,W)),o=[];for(let d=0;d<=s;d++)o.push(N+(I-N)*d/s);const r=performance.now(),e=(z?o.length:0)+(P?o.length:0);let p=0;try{const d={basis:ot,charge:Q,multiplicity:Z,theory:X};let y;if(z)for(let u=0;u<o.length&&!at;u++){const H=o[u],S=lt(F.generateXYZ(H)),C=await st.scf({...d,atoms:S,initialDensity:y});y=C.density,v.push({param:H,rhf:C.energy}),p++,Ct(p,e),rt(v,!1);{const x=[{param:H,label:_(X,!0),color:J("rhf")}];P&&x.push({param:(N+I)/2,label:_(X,!1),color:J("uhf")}),nt(x)}}else for(const u of o)v.push({param:u,rhf:NaN});if(P&&!at){let u;for(let H=0;H<o.length&&!at;H++){const S=o[H],C=lt(F.generateXYZ(S));try{const x=await st.scf({...d,method:"UHF",atoms:C,initialDensity:u});x.lastDeltaE<1e-6?(u=x.density,v[H].uhf=x.energy):console.warn(`UHF not converged at param=${S}, deltaE=${x.lastDeltaE}`)}catch(x){if(x instanceof vt)break;console.warn("UHF error at param",S,x)}p++,Ct(p,e),rt(v,!1);{const x=[];if(z){const k=v.filter(g=>isFinite(g.rhf)),E=k.length>0?k.reduce((g,$)=>g.rhf<$.rhf?g:$):null;x.push({param:E?.param??(N+I)/2,label:_(X,!0),color:J("rhf")})}x.push({param:S,label:_(X,!1),color:J("uhf")}),nt(x)}}}}catch(d){d instanceof vt||console.error("Scan error:",d)}Lt=performance.now()-r,R=!1,O=!0;const i=z?"rhf":"uhf";let l=0;for(let d=1;d<v.length;d++){const y=v[d][i],u=v[l][i];y!=null&&isFinite(y)&&(u==null||!isFinite(u)||y<u)&&(l=d)}A=l,Y()}function Ct(t,n){const s=w.querySelector("#progress-area");if(!s)return;const o=(t/n*100).toFixed(0),r=m("opt.progress").replace("{n}",String(t)).replace("{total}",String(n));s.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${r}</p>`}function se(){const t=w.querySelector("#result-summary");if(!t||v.length===0)return;const n=F.paramType==="angle"||F.paramType==="dihedral"?"°":"Å",s=(Lt/1e3).toFixed(1),o=pt();let r="";for(const e of o){const p=v.filter(l=>l[e.key]!=null&&isFinite(l[e.key])).map(l=>({param:l.param,e:l[e.key]}));if(p.length===0)continue;let i=p[0];for(const l of p)l.e<i.e&&(i=l);r+=`<tr>
      <td><span class="opt-dot" style="background:${e.color}"></span>${e.label}</td>
      <td>${i.param.toFixed(4)} ${n}</td>
      <td><strong>${i.e.toFixed(8)} Eh</strong></td>
    </tr>`}t.innerHTML=`
    <div class="opt-summary">
      <h3>${m("opt.done")} (${s} s)</h3>
      <table>
        <tr><th></th><th>${m("opt.resultParam")}</th><th>${m("opt.resultEnergy")}</th></tr>
        ${r}
      </table>
    </div>`}function re(){const t=w.querySelector("#scan-slider-area");if(!t||v.length===0)return;A>=v.length&&(A=0);const n=F.paramType==="angle"||F.paramType==="dihedral",s=n?"°":" Å",o=n?v[A].param.toFixed(1):v[A].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" aria-label="${m("opt.param")}" min="0" max="${v.length-1}" value="${A}" />
      <div class="walsh-slider-label">${o}${s}</div>
    </div>`,w.querySelector("#scan-slider")?.addEventListener("input",r=>{A=parseInt(r.target.value);const e=v[A].param,p=w.querySelector(".walsh-slider-label");p&&(p.textContent=`${n?e.toFixed(1):e.toFixed(3)}${s}`),rt(v,!0),Et()})}function Et(){if(v.length===0)return;A>=v.length&&(A=0);const t=v[A],n=pt(),s=[];for(const o of n)s.push({param:t.param,label:o.label,color:o.color});s.length>0&&nt(s)}const le={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},wt={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function zt(t){if(F.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const n=["x","y","z"].map(s=>({a:s,r:Math.max(...t.map(o=>o[s]))-Math.min(...t.map(o=>o[s]))})).sort((s,o)=>o.r-s.r);return{pU:n[0].a,pV:n[1].a,pW:n[2].a}}function Nt(t,n){const s=n??zt(t);if(F.paramType==="height"){const o=Math.cos(Math.PI/6),r=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*r,v:e.z}))}return t.map(o=>({u:o[s.pU],v:o[s.pV]}))}function dt(t){const n=t.split(`
`),s=parseInt(n[0].trim()),o=[];for(let r=2;r<2+s;r++){const e=n[r].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function ie(t,n,s){let o=[];for(const g of[N,I])o.push(...dt(F.generateXYZ(g)));const r=zt(o);let e=[],p=[];for(const g of[N,I]){const $=Nt(dt(F.generateXYZ(g)),r);e.push(...$.map(G=>G.u)),p.push(...$.map(G=>G.v))}const i=Math.min(...e),l=Math.max(...e),d=Math.min(...p),y=Math.max(...p),u=l-i||.01,H=y-d||.01,S=s,C=s+30,x=Math.min((t-2*s)/u,(n-S-C)/H,120),k=(d+y)/2,E=(S-C)/2;return{scale:x,uMid:(i+l)/2,vMid:k,cySvgOffset:E,axes:r}}function St(t,n,s,o,r){const e=dt(F.generateXYZ(t));if(e.length===0)return"";const p=kt(),i=35,{scale:l,uMid:d,vMid:y,cySvgOffset:u,axes:H}=ie(n,s,i),S=n/2,C=s/2+u,x=a=>S+(a-d)*l,k=a=>C-(a-y)*l,E=18,g=Nt(e,H);let $="";for(let a=0;a<e.length;a++)for(let c=a+1;c<e.length;c++){const f=e[a].x-e[c].x,h=e[a].y-e[c].y,M=e[a].z-e[c].z,b=Math.sqrt(f*f+h*h+M*M),K=1.4*((wt[e[a].sym]??.7)+(wt[e[c].sym]??.7));b<K&&($+=`<line x1="${x(g[a].u)}" y1="${k(g[a].v)}" x2="${x(g[c].u)}" y2="${k(g[c].v)}" stroke="${p.grid}" stroke-width="4" stroke-linecap="round"/>`)}const G=e.map((a,c)=>c).sort((a,c)=>e[a][H.pW]-e[c][H.pW]);for(const a of G){const c=x(g[a].u),f=k(g[a].v),h=le[e[a].sym]??"#888";$+=`<circle cx="${c}" cy="${f}" r="${E}" fill="${h}" stroke="${p.axis}" stroke-width="1.2"/>`,$+=`<text x="${c}" y="${f}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[a].sym}</text>`}const q=F.paramType==="angle"||F.paramType==="dihedral",V=q?"°":"Å",j=`${q?t.toFixed(1):t.toFixed(3)} ${V}`,L=r??p.accent;if(F.paramType==="bond"){const[a,c]=F.paramAtomPair??[0,1],f=x(g[a].u),h=x(g[c].u),M=Math.max(k(g[a].v),k(g[c].v))+E+10;$+=`<line x1="${f}" y1="${M}" x2="${h}" y2="${M}" stroke="${L}" stroke-width="1.2"/>`,$+=`<line x1="${f}" y1="${M-4}" x2="${f}" y2="${M+4}" stroke="${L}" stroke-width="1.2"/>`,$+=`<line x1="${h}" y1="${M-4}" x2="${h}" y2="${M+4}" stroke="${L}" stroke-width="1.2"/>`;const b=h>f?1:-1;$+=`<polygon points="${f},${M} ${f+b*6},${M-3} ${f+b*6},${M+3}" fill="${L}"/>`,$+=`<polygon points="${h},${M} ${h-b*6},${M-3} ${h-b*6},${M+3}" fill="${L}"/>`,$+=`<text x="${(f+h)/2}" y="${M+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">${j}</text>`}else if(F.paramType==="angle"){const a=x(g[0].u),c=k(g[0].v),f=x(g[1].u),h=k(g[1].v),M=x(g[2].u),b=k(g[2].v),K=Math.atan2(h-c,f-a),tt=Math.atan2(b-c,M-a),B=22,ut=a+B*Math.cos(K),ft=c+B*Math.sin(K),ht=a+B*Math.cos(tt),mt=c+B*Math.sin(tt),Kt=(ut-a)*(mt-c)-(ft-c)*(ht-a)>0?1:0;$+=`<path d="M ${ut} ${ft} A ${B} ${B} 0 0 ${Kt} ${ht} ${mt}" fill="none" stroke="${L}" stroke-width="1.5"/>`;let et=tt-K;et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI);const xt=K+et/2,yt=B+14;$+=`<text x="${a+yt*Math.cos(xt)}" y="${c+yt*Math.sin(xt)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${L}">${j}</text>`;const $t=e[1].x-e[0].x,gt=e[1].y-e[0].y,bt=e[1].z-e[0].z,Rt=Math.sqrt($t*$t+gt*gt+bt*bt),Pt=(a+f)/2,At=(c+h)/2,Mt=Math.atan2(h-c,f-a),It=Pt+12*Math.cos(Mt+Math.PI/2),Ot=At+12*Math.sin(Mt+Math.PI/2);$+=`<text x="${It}" y="${Ot}" text-anchor="middle" dy="0.35em" font-size="9" fill="${p.dim}">${Rt.toFixed(2)} Å</text>`}else if(F.paramType==="height"){const a=x(g[0].u),c=k(g[0].v),f=k(0),h=Math.min(...g.slice(1).map(b=>x(b.u)))-20,M=Math.max(...g.slice(1).map(b=>x(b.u)))+20;if($+=`<line x1="${h}" y1="${f}" x2="${M}" y2="${f}" stroke="${p.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,$+=`<text x="${M+4}" y="${f}" dy="0.35em" font-size="9" fill="${p.dim}">H₃ plane</text>`,Math.abs(c-f)>8){const b=a>S?-24:24;$+=`<line x1="${a+b}" y1="${c}" x2="${a+b}" y2="${f}" stroke="${L}" stroke-width="1.5"/>`,$+=`<line x1="${a+b-5}" y1="${c}" x2="${a+b+5}" y2="${c}" stroke="${L}" stroke-width="1.5"/>`,$+=`<line x1="${a+b-5}" y1="${f}" x2="${a+b+5}" y2="${f}" stroke="${L}" stroke-width="1.5"/>`;const K=c<f?1:-1;$+=`<polygon points="${a+b},${c} ${a+b-3},${c+K*6} ${a+b+3},${c+K*6}" fill="${L}"/>`,$+=`<polygon points="${a+b},${f} ${a+b-3},${f-K*6} ${a+b+3},${f-K*6}" fill="${L}"/>`;const tt=a+b+(b>0?10:-10),B=b>0?"start":"end";$+=`<text x="${tt}" y="${(c+f)/2}" text-anchor="${B}" dy="0.35em" font-size="11" font-weight="600" fill="${L}">h = ${j}</text>`}else $+=`<text x="${a}" y="${f+E+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">h = ${j}</text>`}else if(F.paramType==="dihedral"){const a=Math.max(...g.map(c=>k(c.v)))+E+12;$+=`<text x="${S}" y="${a}" text-anchor="middle" font-size="11" font-weight="600" fill="${L}">φ = ${j}</text>`}return o&&($+=`<text x="${n/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${L}">${o}</text>`),$}function nt(t){const n=w.querySelector("#mol-vis");if(!n||t.length===0)return;const s=520,o=200;if(t.length===1){const r=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" style="width:100%;max-width:${s}px;display:block;margin:0 auto;">${St(r.param,s,o,r.label,r.color)}</svg>`;n.innerHTML=e}else{const r=Math.floor(s/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const p of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="flex:1;max-width:${r}px;">${St(p.param,r,o,p.label,p.color)}</svg>`;e+="</div>",n.innerHTML=e}}function rt(t,n){const s=w.querySelector("#graph-container");if(!s||t.length<1)return;const o=kt(),e={bond:m("opt.xBond"),angle:m("opt.xAngle"),height:m("opt.xHeight"),dihedral:m("opt.xDihedral")}[F.paramType],p=pt(),i=520,l=360,d=72,y=24,u=36,H=44,S=i-d-y,C=l-u-H,x=[];for(const a of p)for(const c of t){const f=c[a.key];f!=null&&isFinite(f)&&x.push(f)}x.length===0&&x.push(0);const k=Math.min(...x),E=Math.max(...x),g=(E-k)*.1||.01,$=k-g,G=E+g,q=a=>d+(a-N)/(I-N||1)*S,V=a=>u+C-(a-$)/(G-$||1)*C;let T=`<svg width="${i}" height="${l}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${i}px;" viewBox="0 0 ${i} ${l}">`;T+=`<rect x="${d}" y="${u}" width="${S}" height="${C}" fill="${o.surface}" rx="2"/>`;for(let a=0;a<=5;a++){const c=$+(G-$)*a/5,f=V(c);T+=`<line x1="${d}" y1="${f}" x2="${d+S}" y2="${f}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${d-6}" y="${f+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${c.toFixed(4)}</text>`}for(let a=0;a<=5;a++){const c=N+(I-N)*a/5,f=q(c);T+=`<line x1="${f}" y1="${u}" x2="${f}" y2="${u+C}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${f}" y="${u+C+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${c.toFixed(2)}</text>`}T+=`<line x1="${d}" y1="${u}" x2="${d}" y2="${u+C}" stroke="${o.axis}" stroke-width="1"/>`,T+=`<line x1="${d}" y1="${u+C}" x2="${d+S}" y2="${u+C}" stroke="${o.axis}" stroke-width="1"/>`;for(const a of p){const c=t.filter(h=>h[a.key]!=null&&isFinite(h[a.key])).map(h=>({x:h.param,y:h[a.key]}));if(c.length<2){for(const h of c)T+=`<circle cx="${q(h.x).toFixed(1)}" cy="${V(h.y).toFixed(1)}" r="3" fill="${a.color}"/>`;continue}let f="";for(let h=0;h<c.length;h++){const M=q(c[h].x),b=V(c[h].y);f+=h===0?`M${M.toFixed(1)},${b.toFixed(1)}`:` L${M.toFixed(1)},${b.toFixed(1)}`}T+=`<path d="${f}" fill="none" stroke="${a.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const h of c)T+=`<circle cx="${q(h.x).toFixed(1)}" cy="${V(h.y).toFixed(1)}" r="3" fill="${a.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(c.length>=3&&n){let h=c[0];for(const K of c)K.y<h.y&&(h=K);const M=q(h.x),b=V(h.y);T+=`<line x1="${M}" y1="${b}" x2="${M}" y2="${u+C}" stroke="${a.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,T+=ce(M,b,6,a.color)}}if(n&&A>=0&&A<t.length){const a=t[A],c=q(a.param),f=ct()?"#ffd700":"#cc8800";T+=`<line x1="${c}" y1="${u}" x2="${c}" y2="${u+C}" stroke="${f}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const h of p){const M=a[h.key];M!=null&&isFinite(M)&&(T+=`<circle cx="${c}" cy="${V(M)}" r="5" fill="${h.color}" stroke="${f}" stroke-width="2"/>`)}}const j=d+8;let L=u+14;for(const a of p)T+=`<rect x="${j}" y="${L-7}" width="10" height="3" rx="1" fill="${a.color}"/>`,T+=`<text x="${j+14}" y="${L-3}" font-size="9" font-weight="600" fill="${o.dim}">${a.label}</text>`,L+=14;T+=`<text x="${d+S/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${m("opt.graphTitle")}</text>`,T+=`<text x="${d+S/2}" y="${l-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,T+=`<text x="14" y="${u+C/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${u+C/2})">${m("opt.yEnergy")}</text>`,T+="</svg>",s.innerHTML=T}function ce(t,n,s,o){const r=[];for(let e=0;e<10;e++){const p=Math.PI/2+e*Math.PI/5,i=e%2===0?s:s*.4;r.push(`${(t+i*Math.cos(p)).toFixed(1)},${(n-i*Math.sin(p)).toFixed(1)}`)}return`<polygon points="${r.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}function de(){Xt("wide",`
    .opt-category-header {
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--color-text-dim);
      text-transform: uppercase;
      letter-spacing: 0.03em;
      margin-top: 4px;
    }
    .opt-scenario-card span {
      display: none;
    }
    .opt-basis-row {
      display: flex;
      gap: 6px;
    }
    .opt-basis-btn {
      flex: 1;
      padding: 6px 0;
      border: 1px solid var(--color-border);
      border-radius: 6px;
      background: none;
      cursor: pointer;
      font-size: 0.78rem;
      color: var(--color-text);
      transition: all 0.15s;
    }
    .opt-basis-btn:hover {
      background: var(--color-surface-alt);
    }
    .opt-basis-btn.selected {
      border-color: var(--color-accent);
      color: var(--color-accent);
      font-weight: 600;
      box-shadow: 0 0 0 1px var(--color-accent);
    }
    .opt-method-row {
      display: flex;
      gap: 6px;
    }
    .opt-method-btn {
      flex: 1;
      padding: 7px 0;
      border: 2px solid var(--method-color);
      border-radius: 6px;
      background: none;
      cursor: pointer;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--method-color);
      transition: all 0.15s;
    }
    .opt-method-btn:hover {
      background: color-mix(in srgb, var(--method-color) 12%, transparent);
    }
    .opt-method-btn.active {
      background: var(--method-color);
      color: var(--color-accent-on);
    }
    .opt-charge-row {
      display: flex;
      gap: 10px;
      margin-top: 10px;
    }
    .opt-charge-row label {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      color: var(--color-text-secondary);
    }
    .opt-charge-row input {
      width: 50px;
      padding: 4px 6px;
      border: 1px solid var(--color-border-input);
      border-radius: 5px;
      background: var(--color-input);
      color: var(--color-text);
      font-size: 0.8rem;
      font-family: monospace;
      text-align: center;
    }
    .opt-param-form {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .opt-param-form label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.78rem;
    }
    .opt-param-form label span:first-child {
      flex: 0 0 50px;
      color: var(--color-text-secondary);
      font-size: 0.72rem;
    }
    .opt-param-form input {
      flex: 1;
      padding: 5px 8px;
      border: 1px solid var(--color-border-input);
      border-radius: 5px;
      background: var(--color-input);
      color: var(--color-text);
      font-size: 0.8rem;
      font-family: monospace;
    }
    .opt-unit {
      font-size: 0.72rem;
      color: var(--color-text-dim);
      flex: 0 0 16px;
    }
    .opt-summary strong {
      color: var(--color-text);
    }
    .opt-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 5px;
      vertical-align: middle;
    }
    #mol-vis {
      width: 100%;
      margin-bottom: 8px;
    }
    .walsh-slider {
      width: 100%;
      max-width: 520px;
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
      min-width: 56px;
      text-align: center;
      color: var(--color-text);
    }
  `)}jt();Ut();Y();
