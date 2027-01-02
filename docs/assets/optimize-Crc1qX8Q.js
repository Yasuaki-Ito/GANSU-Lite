import"./escapeHtml-CiLk01gp.js";import{p as it}from"./parseXYZ-BdNzjV6k.js";import{V as Yt,W as Bt}from"./hessian-ePy5z12N.js";import{t as _,a as qt,w as Zt,P as Gt,C as vt,H as Vt}from"./pageCalculator-U2Cm-FMh.js";import{t as $,i as jt,c as Dt,r as Ut,a as _t,b as Wt,d as lt,g as St}from"./nav-Bui8dndb.js";import{e as Tt}from"./radioGroup-C7LT8iiA.js";const Mt={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},Jt=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function Ft(t,n,r,o,s=18){const e=document.createElement("div");e.className="pte-grid";for(const[p,i,c,l]of Jt){const b=document.createElement("div");b.className="pte-cell",b.style.gridRow=String(p+1),b.style.gridColumn=String(i+1);const u=c>s;u&&b.classList.add("pte-disabled");const x=c<=2||c<=4||c>=11&&c<=12||c>=19&&c<=20?"pte-s":c>=21&&c<=30?"pte-d":"pte-p";b.classList.add(x),c===o&&b.classList.add("pte-selected"),b.innerHTML=`<span class="pte-z">${c}</span><span class="pte-sym">${l}</span>`,u||b.addEventListener("click",()=>t(l,c)),e.appendChild(b)}return Tt(e,{label:n,key:r,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:p=>({row:Number(p.style.gridRow)||0,col:Number(p.style.gridColumn)||0})}),e}function Qt(t,n,r){let o=n??null,s=r??null;const e=document.createElement("div");e.className="pte-overlay";const p=document.createElement("div");p.className="pte-modal pte-dual",p.setAttribute("role","dialog"),p.setAttribute("aria-modal","true"),p.setAttribute("aria-label",$("opt.customSelect"));function i(){p.innerHTML="";const x=document.createElement("div");x.className="pte-tables";const M=document.createElement("div");M.className="pte-col";const F=document.createElement("div");F.className="pte-title",F.textContent=`${$("opt.customAtomA")}${o?": "+o.symbol:""}`,M.appendChild(F),M.appendChild(Ft((X,P)=>{o={symbol:X,z:P},i()},$("opt.customAtomA"),"pte-atom-a",o?.z,20)),x.appendChild(M);const h=document.createElement("div");h.className="pte-col";const k=document.createElement("div");k.className="pte-title",k.textContent=`${$("opt.customAtomB")}${s?": "+s.symbol:""}`,h.appendChild(k),h.appendChild(Ft((X,P)=>{s={symbol:X,z:P},i()},$("opt.customAtomB"),"pte-atom-b",s?.z,12)),x.appendChild(h),p.appendChild(x);const E=document.createElement("div");E.className="pte-btn-row";const g=document.createElement("button");g.className="pte-btn pte-btn-cancel",g.textContent="Cancel",g.addEventListener("click",()=>l()),E.appendChild(g);const y=document.createElement("button");y.className="pte-btn pte-btn-ok",y.textContent="OK",y.disabled=!o||!s,y.addEventListener("click",()=>{o&&s&&(l(),t(o.symbol,o.z,s.symbol,s.z))}),E.appendChild(y),p.appendChild(E)}const c=document.activeElement;function l(){e.remove(),document.removeEventListener("keydown",u,!0),c?.focus?.()}function b(){return Array.from(p.querySelectorAll('[tabindex="0"], button:not([disabled])'))}function u(x){if(x.key==="Escape"){x.preventDefault(),l();return}if(x.key!=="Tab")return;const M=b();if(M.length===0)return;const F=M[0],h=M[M.length-1],k=document.activeElement;p.contains(k)?x.shiftKey&&k===F?(x.preventDefault(),h.focus()):!x.shiftKey&&k===h&&(x.preventDefault(),F.focus()):(x.preventDefault(),(x.shiftKey?h:F).focus())}i(),e.appendChild(p),e.addEventListener("click",x=>{x.target===e&&l()}),document.addEventListener("keydown",u,!0),document.body.appendChild(e),b()[0]?.focus()}const zt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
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
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,s=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),p=["8",`C2H6 dih=${t.toFixed(1)}`];p.push("C   0.000000  0.000000  0.000000"),p.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const i=t*Math.PI/180;for(let c=0;c<3;c++){const l=c*2*Math.PI/3;p.push(`H   ${(e*Math.cos(l)).toFixed(6)}  ${(e*Math.sin(l)).toFixed(6)}  ${(-s).toFixed(6)}`)}for(let c=0;c<3;c++){const l=c*2*Math.PI/3+i;p.push(`H   ${(e*Math.cos(l)).toFixed(6)}  ${(e*Math.sin(l)).toFixed(6)}  ${(1.54+s).toFixed(6)}`)}return p.join(`
`)}}],te=["STO-3G","3-21G","6-31G"];let C=zt[0],ot="STO-3G",K=!0,O=!1,Q=0,G=1,B="HF",L=C.defaultMin,I=C.defaultMax,W=C.defaultSteps,R=!1,at=!1;const rt=new Gt;let H=[],Y=!1,Et=0,A=0,D=null,U=null;function ee(t,n){const r=Mt[t.z]??1,o=Mt[n.z]??1,s=r+o,e=t.z+n.z,p=t.symbol===n.symbol?`${t.symbol}₂`:`${t.symbol}${n.symbol}`;return{id:`custom_${t.symbol}_${n.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(s*.5*10)/10),defaultMax:Math.min(5,Math.round(s*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:i=>`2
${p} R=${i.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${n.symbol}  0.0  0.0  ${i.toFixed(6)}`}}function J(t){return t==="rhf"?lt()?"#00d4ff":"#0077cc":lt()?"#ff8844":"#cc4400"}function dt(){const t=[];return K&&t.push({key:"rhf",label:_(B,!0),color:J("rhf")}),O&&t.push({key:"uhf",label:_(B,!1),color:J("uhf")}),t}const S=document.getElementById("app");function q(){const t=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å";S.innerHTML=`
    <div class="opt-page">
      ${Ut("optimize")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("opt.scenario")}</h2>
          <div class="opt-scenario-grid" id="scenario-grid"></div>

          <h2>${$("opt.basis")}</h2>
          <div class="opt-basis-row" id="basis-row"></div>

          <h2>${$("opt.method")}</h2>
          <div class="opt-method-row">
            <button id="btn-rhf" class="opt-method-btn${K?" active":""}" style="--method-color:${J("rhf")}">${_(B,!0)}</button>
            ${C.category!=="geometry"?`<button id="btn-uhf" class="opt-method-btn${O?" active":""}" style="--method-color:${J("uhf")}">${_(B,!1)}</button>`:""}
          </div>

          <div class="opt-charge-row">
            <label>
              <span>${$("opt.charge")}</span>
              <input id="inp-charge" type="number" min="-3" max="3" value="${Q}" />
            </label>
            <label>
              <span>${$("opt.mult")}</span>
              <input id="inp-mult" type="number" min="1" max="5" value="${G}" />
            </label>
          </div>

          <h2>${$("opt.param")}</h2>
          <div class="opt-param-form">
            <label>
              <span>${$("opt.min")}</span>
              <input id="param-min" type="number" step="0.1" value="${L}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${$("opt.max")}</span>
              <input id="param-max" type="number" step="0.1" value="${I}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${$("opt.steps")}</span>
              <input id="param-steps" type="number" min="3" max="50" value="${W}" />
            </label>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${qt("theory-sel",B,"",Vt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${R?"disabled":""}>
            ${R?$("opt.running"):$("opt.run")}
          </button>
          ${R?`<button id="stop-btn" class="opt-stop-btn">${$("opt.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-summary"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis"></div>
          <div id="graph-container">
            ${!Y&&!R?`<p class="opt-hint">${$("opt.waiting")}</p>`:""}
          </div>
          <div id="scan-slider-area"></div>
        </div>
      </div>
    </div>`,le();const n=S.querySelector("#scenario-grid"),r=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const i of r){const c=zt.filter(u=>u.category===i.key);if(c.length===0)continue;const l=document.createElement("div");l.className="opt-category-header",l.textContent=$(i.labelKey),n.appendChild(l);const b=document.createElement("div");b.className="opt-category-row";for(const u of c){const x=document.createElement("div");x.className="opt-scenario-card"+(u.id===C.id?" selected":""),x.innerHTML=`<strong>${$(u.labelKey)}</strong><span>${$(u.descKey)}</span>`,x.addEventListener("click",()=>{R||(C=u,L=u.defaultMin,I=u.defaultMax,W=u.defaultSteps,Q=u.defaultCharge,G=u.defaultMult,u.category==="geometry"&&(O=!1,K=!0),D=null,U=null,H=[],Y=!1,q())}),b.appendChild(x)}n.appendChild(b)}{const i=document.createElement("div");i.className="opt-category-header",i.textContent=$("opt.catCustom"),n.appendChild(i);const c=document.createElement("div");c.className="opt-category-row";const l=C.id.startsWith("custom_"),b=document.createElement("div");b.className="opt-scenario-card"+(l?" selected":"");const u=D&&U?`${D.symbol} + ${U.symbol}`:$("opt.customSelect");b.innerHTML=`<strong>${u}</strong><span>${$("opt.catCustom")}</span>`,b.addEventListener("click",()=>{R||Qt((x,M,F,h)=>{D={symbol:x,z:M},U={symbol:F,z:h},o()},D,U)}),c.appendChild(b),n.appendChild(c)}Tt(n,{label:$("opt.scenario")});function o(){if(!D||!U)return;const i=ee(D,U);C=i,L=i.defaultMin,I=i.defaultMax,W=i.defaultSteps,Q=i.defaultCharge,G=i.defaultMult,(D.z+U.z-Q)%2!==0?(K=!1,O=!0):(K=!0,O=!0),H=[],Y=!1,q()}const s=S.querySelector("#basis-row"),e=C.basisOptions??te;e.includes(ot)||(ot=e[0]);for(const i of e){const c=document.createElement("button");c.className="opt-basis-btn"+(i===ot?" selected":""),c.textContent=i,c.addEventListener("click",()=>{R||(ot=i,H=[],Y=!1,q())}),s.appendChild(c)}S.querySelector("#btn-rhf").addEventListener("click",()=>{R||K&&!O||(K=!K,H=[],Y=!1,q())}),S.querySelector("#btn-uhf")?.addEventListener("click",()=>{R||O&&!K||(O=!O,H=[],Y=!1,q())});for(const i of S.querySelectorAll(".opt-charge-row input, .opt-param-form input"))i.disabled=R;const p=()=>{H=[],Y=!1,S.querySelector("#graph-container").innerHTML=`<p class="opt-hint">${$("opt.waiting")}</p>`,S.querySelector("#result-summary").innerHTML="",S.querySelector("#scan-slider-area").innerHTML="",nt([{param:(L+I)/2}])};S.querySelector("#inp-charge").addEventListener("change",i=>{Q=parseInt(i.target.value,10),p()}),S.querySelector("#inp-mult").addEventListener("change",i=>{G=parseInt(i.target.value,10),p()}),S.querySelector("#nav-theme").addEventListener("click",()=>{_t(),q()}),S.querySelector("#nav-lang").addEventListener("click",()=>{Wt(),q()}),Zt(S,"theory-sel",R,i=>{B=i,H=[],Y=!1,q()}),S.querySelector("#run-btn").addEventListener("click",oe),S.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0,rt.stop()}),S.querySelector("#param-min").addEventListener("change",i=>{L=parseFloat(i.target.value)}),S.querySelector("#param-max").addEventListener("change",i=>{I=parseFloat(i.target.value)}),S.querySelector("#param-steps").addEventListener("change",i=>{const c=i.target;let l=parseInt(c.value,10);(isNaN(l)||l<3)&&(l=3),l>50&&(l=50),c.value=String(l),W=l}),H.length>0&&st(H,Y),Y?(ae(),ne(),Lt()):nt([{param:(L+I)/2}])}async function oe(){if(R)return;const t=it(C.generateXYZ(I)),n=Yt(t,Q);if(!Bt(n,G)){alert($("opt.badMult").replace("{n}",String(n)).replace("{m}",String(G)));return}if(K&&G!==1){alert($("opt.rhfOpenShell").replace("{m}",String(G)));return}if(B!=="HF"&&O&&K&&W>=15){const l=Math.round(W*2*8/60);if(!confirm(`This scan combines DFT × RHF+UHF × ${W} points → estimated ~${l} min.
Proceed?`))return}R=!0,at=!1,rt.begin(),H=[],Y=!1,q();const r=Math.max(3,Math.min(50,W)),o=[];for(let l=0;l<=r;l++)o.push(L+(I-L)*l/r);const s=performance.now(),e=(K?o.length:0)+(O?o.length:0);let p=0;try{const l={basis:ot,charge:Q,multiplicity:G,theory:B};let b;if(K)for(let u=0;u<o.length&&!at;u++){const x=o[u],M=it(C.generateXYZ(x)),F=await rt.scf({...l,atoms:M,initialDensity:b});b=F.density,H.push({param:x,rhf:F.energy}),p++,wt(p,e),st(H,!1);{const h=[{param:x,label:_(B,!0),color:J("rhf")}];O&&h.push({param:(L+I)/2,label:_(B,!1),color:J("uhf")}),nt(h)}}else for(const u of o)H.push({param:u,rhf:NaN});if(O&&!at){let u;for(let x=0;x<o.length&&!at;x++){const M=o[x],F=it(C.generateXYZ(M));try{const h=await rt.scf({...l,method:"UHF",atoms:F,initialDensity:u});h.lastDeltaE<1e-6?(u=h.density,H[x].uhf=h.energy):console.warn(`UHF not converged at param=${M}, deltaE=${h.lastDeltaE}`)}catch(h){if(h instanceof vt)break;console.warn("UHF error at param",M,h)}p++,wt(p,e),st(H,!1);{const h=[];if(K){const k=H.filter(g=>isFinite(g.rhf)),E=k.length>0?k.reduce((g,y)=>g.rhf<y.rhf?g:y):null;h.push({param:E?.param??(L+I)/2,label:_(B,!0),color:J("rhf")})}h.push({param:M,label:_(B,!1),color:J("uhf")}),nt(h)}}}}catch(l){l instanceof vt||console.error("Scan error:",l)}Et=performance.now()-s,R=!1,Y=!0;const i=K?"rhf":"uhf";let c=0;for(let l=1;l<H.length;l++){const b=H[l][i],u=H[c][i];b!=null&&isFinite(b)&&(u==null||!isFinite(u)||b<u)&&(c=l)}A=c,q()}function wt(t,n){const r=S.querySelector("#progress-area");if(!r)return;const o=(t/n*100).toFixed(0),s=$("opt.progress").replace("{n}",String(t)).replace("{total}",String(n));r.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${s}</p>`}function ae(){const t=S.querySelector("#result-summary");if(!t||H.length===0)return;const n=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å",r=(Et/1e3).toFixed(1),o=dt();let s="";for(const e of o){const p=H.filter(c=>c[e.key]!=null&&isFinite(c[e.key])).map(c=>({param:c.param,e:c[e.key]}));if(p.length===0)continue;let i=p[0];for(const c of p)c.e<i.e&&(i=c);s+=`<tr>
      <td><span class="opt-dot" style="background:${e.color}"></span>${e.label}</td>
      <td>${i.param.toFixed(4)} ${n}</td>
      <td><strong>${i.e.toFixed(8)} Eh</strong></td>
    </tr>`}t.innerHTML=`
    <div class="opt-summary">
      <h3>${$("opt.done")} (${r} s)</h3>
      <table>
        <tr><th></th><th>${$("opt.resultParam")}</th><th>${$("opt.resultEnergy")}</th></tr>
        ${s}
      </table>
    </div>`}function ne(){const t=S.querySelector("#scan-slider-area");if(!t||H.length===0)return;A>=H.length&&(A=0);const n=C.paramType==="angle"||C.paramType==="dihedral",r=n?"°":" Å",o=n?H[A].param.toFixed(1):H[A].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" min="0" max="${H.length-1}" value="${A}" />
      <div class="walsh-slider-label">${o}${r}</div>
    </div>`,S.querySelector("#scan-slider")?.addEventListener("input",s=>{A=parseInt(s.target.value);const e=H[A].param,p=S.querySelector(".walsh-slider-label");p&&(p.textContent=`${n?e.toFixed(1):e.toFixed(3)}${r}`),st(H,!0),Lt()})}function Lt(){if(H.length===0)return;A>=H.length&&(A=0);const t=H[A],n=dt(),r=[];for(const o of n)r.push({param:t.param,label:o.label,color:o.color});r.length>0&&nt(r)}const re={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},Ht={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function Kt(t){if(C.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const n=["x","y","z"].map(r=>({a:r,r:Math.max(...t.map(o=>o[r]))-Math.min(...t.map(o=>o[r]))})).sort((r,o)=>o.r-r.r);return{pU:n[0].a,pV:n[1].a,pW:n[2].a}}function Nt(t,n){const r=n??Kt(t);if(C.paramType==="height"){const o=Math.cos(Math.PI/6),s=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*s,v:e.z}))}return t.map(o=>({u:o[r.pU],v:o[r.pV]}))}function ct(t){const n=t.split(`
`),r=parseInt(n[0].trim()),o=[];for(let s=2;s<2+r;s++){const e=n[s].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function se(t,n,r){let o=[];for(const g of[L,I])o.push(...ct(C.generateXYZ(g)));const s=Kt(o);let e=[],p=[];for(const g of[L,I]){const y=Nt(ct(C.generateXYZ(g)),s);e.push(...y.map(X=>X.u)),p.push(...y.map(X=>X.v))}const i=Math.min(...e),c=Math.max(...e),l=Math.min(...p),b=Math.max(...p),u=c-i||.01,x=b-l||.01,M=r,F=r+30,h=Math.min((t-2*r)/u,(n-M-F)/x,120),k=(l+b)/2,E=(M-F)/2;return{scale:h,uMid:(i+c)/2,vMid:k,cySvgOffset:E,axes:s}}function Ct(t,n,r,o,s){const e=ct(C.generateXYZ(t));if(e.length===0)return"";const p=St(),i=35,{scale:c,uMid:l,vMid:b,cySvgOffset:u,axes:x}=se(n,r,i),M=n/2,F=r/2+u,h=a=>M+(a-l)*c,k=a=>F-(a-b)*c,E=18,g=Nt(e,x);let y="";for(let a=0;a<e.length;a++)for(let d=a+1;d<e.length;d++){const f=e[a].x-e[d].x,m=e[a].y-e[d].y,w=e[a].z-e[d].z,v=Math.sqrt(f*f+m*m+w*w),N=1.4*((Ht[e[a].sym]??.7)+(Ht[e[d].sym]??.7));v<N&&(y+=`<line x1="${h(g[a].u)}" y1="${k(g[a].v)}" x2="${h(g[d].u)}" y2="${k(g[d].v)}" stroke="${p.grid}" stroke-width="4" stroke-linecap="round"/>`)}const X=e.map((a,d)=>d).sort((a,d)=>e[a][x.pW]-e[d][x.pW]);for(const a of X){const d=h(g[a].u),f=k(g[a].v),m=re[e[a].sym]??"#888";y+=`<circle cx="${d}" cy="${f}" r="${E}" fill="${m}" stroke="${p.axis}" stroke-width="1.2"/>`,y+=`<text x="${d}" y="${f}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[a].sym}</text>`}const P=C.paramType==="angle"||C.paramType==="dihedral",V=P?"°":"Å",j=`${P?t.toFixed(1):t.toFixed(3)} ${V}`,z=s??p.accent;if(C.paramType==="bond"){const[a,d]=C.paramAtomPair??[0,1],f=h(g[a].u),m=h(g[d].u),w=Math.max(k(g[a].v),k(g[d].v))+E+10;y+=`<line x1="${f}" y1="${w}" x2="${m}" y2="${w}" stroke="${z}" stroke-width="1.2"/>`,y+=`<line x1="${f}" y1="${w-4}" x2="${f}" y2="${w+4}" stroke="${z}" stroke-width="1.2"/>`,y+=`<line x1="${m}" y1="${w-4}" x2="${m}" y2="${w+4}" stroke="${z}" stroke-width="1.2"/>`;const v=m>f?1:-1;y+=`<polygon points="${f},${w} ${f+v*6},${w-3} ${f+v*6},${w+3}" fill="${z}"/>`,y+=`<polygon points="${m},${w} ${m-v*6},${w-3} ${m-v*6},${w+3}" fill="${z}"/>`,y+=`<text x="${(f+m)/2}" y="${w+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">${j}</text>`}else if(C.paramType==="angle"){const a=h(g[0].u),d=k(g[0].v),f=h(g[1].u),m=k(g[1].v),w=h(g[2].u),v=k(g[2].v),N=Math.atan2(m-d,f-a),tt=Math.atan2(v-d,w-a),Z=22,pt=a+Z*Math.cos(N),ut=d+Z*Math.sin(N),ft=a+Z*Math.cos(tt),ht=d+Z*Math.sin(tt),Rt=(pt-a)*(ht-d)-(ut-d)*(ft-a)>0?1:0;y+=`<path d="M ${pt} ${ut} A ${Z} ${Z} 0 0 ${Rt} ${ft} ${ht}" fill="none" stroke="${z}" stroke-width="1.5"/>`;let et=tt-N;et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI);const mt=N+et/2,xt=Z+14;y+=`<text x="${a+xt*Math.cos(mt)}" y="${d+xt*Math.sin(mt)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${z}">${j}</text>`;const yt=e[1].x-e[0].x,gt=e[1].y-e[0].y,$t=e[1].z-e[0].z,At=Math.sqrt(yt*yt+gt*gt+$t*$t),It=(a+f)/2,Pt=(d+m)/2,bt=Math.atan2(m-d,f-a),Ot=It+12*Math.cos(bt+Math.PI/2),Xt=Pt+12*Math.sin(bt+Math.PI/2);y+=`<text x="${Ot}" y="${Xt}" text-anchor="middle" dy="0.35em" font-size="9" fill="${p.dim}">${At.toFixed(2)} Å</text>`}else if(C.paramType==="height"){const a=h(g[0].u),d=k(g[0].v),f=k(0),m=Math.min(...g.slice(1).map(v=>h(v.u)))-20,w=Math.max(...g.slice(1).map(v=>h(v.u)))+20;if(y+=`<line x1="${m}" y1="${f}" x2="${w}" y2="${f}" stroke="${p.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,y+=`<text x="${w+4}" y="${f}" dy="0.35em" font-size="9" fill="${p.dim}">H₃ plane</text>`,Math.abs(d-f)>8){const v=a>M?-24:24;y+=`<line x1="${a+v}" y1="${d}" x2="${a+v}" y2="${f}" stroke="${z}" stroke-width="1.5"/>`,y+=`<line x1="${a+v-5}" y1="${d}" x2="${a+v+5}" y2="${d}" stroke="${z}" stroke-width="1.5"/>`,y+=`<line x1="${a+v-5}" y1="${f}" x2="${a+v+5}" y2="${f}" stroke="${z}" stroke-width="1.5"/>`;const N=d<f?1:-1;y+=`<polygon points="${a+v},${d} ${a+v-3},${d+N*6} ${a+v+3},${d+N*6}" fill="${z}"/>`,y+=`<polygon points="${a+v},${f} ${a+v-3},${f-N*6} ${a+v+3},${f-N*6}" fill="${z}"/>`;const tt=a+v+(v>0?10:-10),Z=v>0?"start":"end";y+=`<text x="${tt}" y="${(d+f)/2}" text-anchor="${Z}" dy="0.35em" font-size="11" font-weight="600" fill="${z}">h = ${j}</text>`}else y+=`<text x="${a}" y="${f+E+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">h = ${j}</text>`}else if(C.paramType==="dihedral"){const a=Math.max(...g.map(d=>k(d.v)))+E+12;y+=`<text x="${M}" y="${a}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">φ = ${j}</text>`}return o&&(y+=`<text x="${n/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${z}">${o}</text>`),y}function nt(t){const n=S.querySelector("#mol-vis");if(!n||t.length===0)return;const r=520,o=200;if(t.length===1){const s=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="width:100%;max-width:${r}px;display:block;margin:0 auto;">${Ct(s.param,r,o,s.label,s.color)}</svg>`;n.innerHTML=e}else{const s=Math.floor(r/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const p of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" style="flex:1;max-width:${s}px;">${Ct(p.param,s,o,p.label,p.color)}</svg>`;e+="</div>",n.innerHTML=e}}function st(t,n){const r=S.querySelector("#graph-container");if(!r||t.length<1)return;const o=St(),e={bond:$("opt.xBond"),angle:$("opt.xAngle"),height:$("opt.xHeight"),dihedral:$("opt.xDihedral")}[C.paramType],p=dt(),i=520,c=360,l=72,b=24,u=36,x=44,M=i-l-b,F=c-u-x,h=[];for(const a of p)for(const d of t){const f=d[a.key];f!=null&&isFinite(f)&&h.push(f)}h.length===0&&h.push(0);const k=Math.min(...h),E=Math.max(...h),g=(E-k)*.1||.01,y=k-g,X=E+g,P=a=>l+(a-L)/(I-L||1)*M,V=a=>u+F-(a-y)/(X-y||1)*F;let T=`<svg width="${i}" height="${c}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${i}px;" viewBox="0 0 ${i} ${c}">`;T+=`<rect x="${l}" y="${u}" width="${M}" height="${F}" fill="${o.surface}" rx="2"/>`;for(let a=0;a<=5;a++){const d=y+(X-y)*a/5,f=V(d);T+=`<line x1="${l}" y1="${f}" x2="${l+M}" y2="${f}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${l-6}" y="${f+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${d.toFixed(4)}</text>`}for(let a=0;a<=5;a++){const d=L+(I-L)*a/5,f=P(d);T+=`<line x1="${f}" y1="${u}" x2="${f}" y2="${u+F}" stroke="${o.grid}" stroke-width="0.5"/>`,T+=`<text x="${f}" y="${u+F+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${d.toFixed(2)}</text>`}T+=`<line x1="${l}" y1="${u}" x2="${l}" y2="${u+F}" stroke="${o.axis}" stroke-width="1"/>`,T+=`<line x1="${l}" y1="${u+F}" x2="${l+M}" y2="${u+F}" stroke="${o.axis}" stroke-width="1"/>`;for(const a of p){const d=t.filter(m=>m[a.key]!=null&&isFinite(m[a.key])).map(m=>({x:m.param,y:m[a.key]}));if(d.length<2){for(const m of d)T+=`<circle cx="${P(m.x).toFixed(1)}" cy="${V(m.y).toFixed(1)}" r="3" fill="${a.color}"/>`;continue}let f="";for(let m=0;m<d.length;m++){const w=P(d[m].x),v=V(d[m].y);f+=m===0?`M${w.toFixed(1)},${v.toFixed(1)}`:` L${w.toFixed(1)},${v.toFixed(1)}`}T+=`<path d="${f}" fill="none" stroke="${a.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const m of d)T+=`<circle cx="${P(m.x).toFixed(1)}" cy="${V(m.y).toFixed(1)}" r="3" fill="${a.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(d.length>=3&&n){let m=d[0];for(const N of d)N.y<m.y&&(m=N);const w=P(m.x),v=V(m.y);T+=`<line x1="${w}" y1="${v}" x2="${w}" y2="${u+F}" stroke="${a.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,T+=ie(w,v,6,a.color)}}if(n&&A>=0&&A<t.length){const a=t[A],d=P(a.param),f=lt()?"#ffd700":"#cc8800";T+=`<line x1="${d}" y1="${u}" x2="${d}" y2="${u+F}" stroke="${f}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const m of p){const w=a[m.key];w!=null&&isFinite(w)&&(T+=`<circle cx="${d}" cy="${V(w)}" r="5" fill="${m.color}" stroke="${f}" stroke-width="2"/>`)}}const j=l+8;let z=u+14;for(const a of p)T+=`<rect x="${j}" y="${z-7}" width="10" height="3" rx="1" fill="${a.color}"/>`,T+=`<text x="${j+14}" y="${z-3}" font-size="9" font-weight="600" fill="${o.dim}">${a.label}</text>`,z+=14;T+=`<text x="${l+M/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${$("opt.graphTitle")}</text>`,T+=`<text x="${l+M/2}" y="${c-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,T+=`<text x="14" y="${u+F/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${u+F/2})">${$("opt.yEnergy")}</text>`,T+="</svg>",r.innerHTML=T}function ie(t,n,r,o){const s=[];for(let e=0;e<10;e++){const p=Math.PI/2+e*Math.PI/5,i=e%2===0?r:r*.4;s.push(`${(t+i*Math.cos(p)).toFixed(1)},${(n-i*Math.sin(p)).toFixed(1)}`)}return`<polygon points="${s.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}let kt=!1;function le(){if(kt)return;kt=!0;const t=document.createElement("style");t.textContent=`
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
  `,document.head.appendChild(t)}jt();Dt();q();
