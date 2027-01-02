import"./escapeHtml-CiLk01gp.js";import{p as st}from"./parseXYZ-VAAom939.js";import{I as Yt,J as qt,k as Zt,l as bt,h as Gt}from"./ri-ChJ5EYmn.js";import{t as W,a as jt,w as Ut,b as vt,H as Vt}from"./theoryControls-DsKcrfpx.js";import{t as $,i as Dt,c as _t,r as Wt,a as Jt,b as Qt,d as it,g as Tt}from"./nav-Bui8dndb.js";import{e as Et}from"./radioGroup-C7LT8iiA.js";const Mt={1:.31,2:.28,3:1.28,4:.96,5:.84,6:.76,7:.71,8:.66,9:.57,10:.58,11:1.66,12:1.41,13:1.21,14:1.11,15:1.07,16:1.05,17:1.02,18:1.06,19:2.03,20:1.76,21:1.7,22:1.6,23:1.53,24:1.39,25:1.39,26:1.32,27:1.26,28:1.24,29:1.32,30:1.22,31:1.22,32:1.2,33:1.19,34:1.2,35:1.2,36:1.16},te=[[0,0,1,"H"],[0,17,2,"He"],[1,0,3,"Li"],[1,1,4,"Be"],[1,12,5,"B"],[1,13,6,"C"],[1,14,7,"N"],[1,15,8,"O"],[1,16,9,"F"],[1,17,10,"Ne"],[2,0,11,"Na"],[2,1,12,"Mg"],[2,12,13,"Al"],[2,13,14,"Si"],[2,14,15,"P"],[2,15,16,"S"],[2,16,17,"Cl"],[2,17,18,"Ar"],[3,0,19,"K"],[3,1,20,"Ca"],[3,2,21,"Sc"],[3,3,22,"Ti"],[3,4,23,"V"],[3,5,24,"Cr"],[3,6,25,"Mn"],[3,7,26,"Fe"],[3,8,27,"Co"],[3,9,28,"Ni"],[3,10,29,"Cu"],[3,11,30,"Zn"],[3,12,31,"Ga"],[3,13,32,"Ge"],[3,14,33,"As"],[3,15,34,"Se"],[3,16,35,"Br"],[3,17,36,"Kr"]];function Ft(t,n,r,o,s=18){const e=document.createElement("div");e.className="pte-grid";for(const[d,i,c,p]of te){const m=document.createElement("div");m.className="pte-cell",m.style.gridRow=String(d+1),m.style.gridColumn=String(i+1);const f=c>s;f&&m.classList.add("pte-disabled");const h=c<=2||c<=4||c>=11&&c<=12||c>=19&&c<=20?"pte-s":c>=21&&c<=30?"pte-d":"pte-p";m.classList.add(h),c===o&&m.classList.add("pte-selected"),m.innerHTML=`<span class="pte-z">${c}</span><span class="pte-sym">${p}</span>`,f||m.addEventListener("click",()=>t(p,c)),e.appendChild(m)}return Et(e,{label:n,key:r,itemSelector:".pte-cell",selectedClass:"pte-selected",disabledClass:"pte-disabled",coords:d=>({row:Number(d.style.gridRow)||0,col:Number(d.style.gridColumn)||0})}),e}function ee(t,n,r){let o=n??null,s=r??null;const e=document.createElement("div");e.className="pte-overlay";const d=document.createElement("div");d.className="pte-modal pte-dual",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label",$("opt.customSelect"));function i(){d.innerHTML="";const h=document.createElement("div");h.className="pte-tables";const F=document.createElement("div");F.className="pte-col";const v=document.createElement("div");v.className="pte-title",v.textContent=`${$("opt.customAtomA")}${o?": "+o.symbol:""}`,F.appendChild(v),F.appendChild(Ft((L,A)=>{o={symbol:L,z:A},i()},$("opt.customAtomA"),"pte-atom-a",o?.z,20)),h.appendChild(F);const b=document.createElement("div");b.className="pte-col";const k=document.createElement("div");k.className="pte-title",k.textContent=`${$("opt.customAtomB")}${s?": "+s.symbol:""}`,b.appendChild(k),b.appendChild(Ft((L,A)=>{s={symbol:L,z:A},i()},$("opt.customAtomB"),"pte-atom-b",s?.z,12)),h.appendChild(b),d.appendChild(h);const S=document.createElement("div");S.className="pte-btn-row";const x=document.createElement("button");x.className="pte-btn pte-btn-cancel",x.textContent="Cancel",x.addEventListener("click",()=>p()),S.appendChild(x);const g=document.createElement("button");g.className="pte-btn pte-btn-ok",g.textContent="OK",g.disabled=!o||!s,g.addEventListener("click",()=>{o&&s&&(p(),t(o.symbol,o.z,s.symbol,s.z))}),S.appendChild(g),d.appendChild(S)}const c=document.activeElement;function p(){e.remove(),document.removeEventListener("keydown",f,!0),c?.focus?.()}function m(){return Array.from(d.querySelectorAll('[tabindex="0"], button:not([disabled])'))}function f(h){if(h.key==="Escape"){h.preventDefault(),p();return}if(h.key!=="Tab")return;const F=m();if(F.length===0)return;const v=F[0],b=F[F.length-1],k=document.activeElement;d.contains(k)?h.shiftKey&&k===v?(h.preventDefault(),b.focus()):!h.shiftKey&&k===b&&(h.preventDefault(),v.focus()):(h.preventDefault(),(h.shiftKey?b:v).focus())}i(),e.appendChild(d),e.addEventListener("click",h=>{h.target===e&&p()}),document.addEventListener("keydown",f,!0),document.body.appendChild(e),m()[0]?.focus()}const zt=[{id:"h2",category:"dissociation",labelKey:"opt.scenH2",descKey:"opt.descH2",paramType:"bond",defaultMin:.4,defaultMax:3,defaultSteps:20,defaultCharge:0,defaultMult:1,basisOptions:["3-21G","6-31G"],generateXYZ:t=>`2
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
`)}},{id:"c2h6",category:"geometry",labelKey:"opt.scenC2H6",descKey:"opt.descC2H6",paramType:"dihedral",defaultMin:0,defaultMax:120,defaultSteps:12,defaultCharge:0,defaultMult:1,basisOptions:["STO-3G"],generateXYZ:t=>{const o=109.47*Math.PI/180,s=1.09*Math.cos(Math.PI-o),e=1.09*Math.sin(Math.PI-o),d=["8",`C2H6 dih=${t.toFixed(1)}`];d.push("C   0.000000  0.000000  0.000000"),d.push(`C   0.000000  0.000000  ${1.54.toFixed(6)}`);const i=t*Math.PI/180;for(let c=0;c<3;c++){const p=c*2*Math.PI/3;d.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(-s).toFixed(6)}`)}for(let c=0;c<3;c++){const p=c*2*Math.PI/3+i;d.push(`H   ${(e*Math.cos(p)).toFixed(6)}  ${(e*Math.sin(p)).toFixed(6)}  ${(1.54+s).toFixed(6)}`)}return d.join(`
`)}}],oe=["STO-3G","3-21G","6-31G"];let C=zt[0],ot="STO-3G",N=!0,O=!1,j=0,U=1,X="HF",K=C.defaultMin,B=C.defaultMax,J=C.defaultSteps,I=!1,at=!1,H=[],Y=!1,Lt=0,P=0,D=null,_=null;function ae(t,n){const r=Mt[t.z]??1,o=Mt[n.z]??1,s=r+o,e=t.z+n.z,d=t.symbol===n.symbol?`${t.symbol}₂`:`${t.symbol}${n.symbol}`;return{id:`custom_${t.symbol}_${n.symbol}`,category:"dissociation",labelKey:"",descKey:"",paramType:"bond",defaultMin:Math.max(.4,Math.round(s*.5*10)/10),defaultMax:Math.min(5,Math.round(s*3*10)/10),defaultSteps:20,defaultCharge:0,defaultMult:e%2===0?1:2,basisOptions:["STO-3G"],generateXYZ:i=>`2
${d} R=${i.toFixed(3)}
${t.symbol}  0.0  0.0  0.0
${n.symbol}  0.0  0.0  ${i.toFixed(6)}`}}const wt=new Map;async function ne(t){const n=wt.get(t);if(n)return n;const r=`/GANSU-Lite/basis/${t.toLowerCase()}.gbs`,o=await fetch(r);if(!o.ok)throw new Error(`Failed to load basis set: ${t}`);const s=await o.text(),e=Gt.fromGBS(s);return wt.set(t,e),e}function Q(t){return t==="rhf"?it()?"#00d4ff":"#0077cc":it()?"#ff8844":"#cc4400"}function ct(){const t=[];return N&&t.push({key:"rhf",label:W(X,!0),color:Q("rhf")}),O&&t.push({key:"uhf",label:W(X,!1),color:Q("uhf")}),t}const T=document.getElementById("app");function q(){const t=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å";T.innerHTML=`
    <div class="opt-page">
      ${Wt("optimize")}

      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("opt.scenario")}</h2>
          <div class="opt-scenario-grid" id="scenario-grid"></div>

          <h2>${$("opt.basis")}</h2>
          <div class="opt-basis-row" id="basis-row"></div>

          <h2>${$("opt.method")}</h2>
          <div class="opt-method-row">
            <button id="btn-rhf" class="opt-method-btn${N?" active":""}" style="--method-color:${Q("rhf")}">${W(X,!0)}</button>
            ${C.category!=="geometry"?`<button id="btn-uhf" class="opt-method-btn${O?" active":""}" style="--method-color:${Q("uhf")}">${W(X,!1)}</button>`:""}
          </div>

          <div class="opt-charge-row">
            <label>
              <span>${$("opt.charge")}</span>
              <input id="inp-charge" type="number" min="-3" max="3" value="${j}" />
            </label>
            <label>
              <span>${$("opt.mult")}</span>
              <input id="inp-mult" type="number" min="1" max="5" value="${U}" />
            </label>
          </div>

          <h2>${$("opt.param")}</h2>
          <div class="opt-param-form">
            <label>
              <span>${$("opt.min")}</span>
              <input id="param-min" type="number" step="0.1" value="${K}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${$("opt.max")}</span>
              <input id="param-max" type="number" step="0.1" value="${B}" />
              <span class="opt-unit">${t}</span>
            </label>
            <label>
              <span>${$("opt.steps")}</span>
              <input id="param-steps" type="number" min="3" max="50" value="${J}" />
            </label>
          </div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${jt("theory-sel",X,"",Vt)}
          </div>

          <button id="run-btn" class="opt-run-btn" ${I?"disabled":""}>
            ${I?$("opt.running"):$("opt.run")}
          </button>
          ${I?`<button id="stop-btn" class="opt-stop-btn">${$("opt.stop")}</button>`:""}

          <div id="progress-area"></div>
          <div id="result-summary"></div>
        </div>

        <div class="opt-panel opt-graph-panel">
          <div id="mol-vis"></div>
          <div id="graph-container">
            ${!Y&&!I?`<p class="opt-hint">${$("opt.waiting")}</p>`:""}
          </div>
          <div id="scan-slider-area"></div>
        </div>
      </div>
    </div>`,pe();const n=T.querySelector("#scenario-grid"),r=[{key:"dissociation",labelKey:"opt.catDissociation"},{key:"geometry",labelKey:"opt.catGeometry"}];for(const i of r){const c=zt.filter(f=>f.category===i.key);if(c.length===0)continue;const p=document.createElement("div");p.className="opt-category-header",p.textContent=$(i.labelKey),n.appendChild(p);const m=document.createElement("div");m.className="opt-category-row";for(const f of c){const h=document.createElement("div");h.className="opt-scenario-card"+(f.id===C.id?" selected":""),h.innerHTML=`<strong>${$(f.labelKey)}</strong><span>${$(f.descKey)}</span>`,h.addEventListener("click",()=>{I||(C=f,K=f.defaultMin,B=f.defaultMax,J=f.defaultSteps,j=f.defaultCharge,U=f.defaultMult,f.category==="geometry"&&(O=!1,N=!0),D=null,_=null,H=[],Y=!1,q())}),m.appendChild(h)}n.appendChild(m)}{const i=document.createElement("div");i.className="opt-category-header",i.textContent=$("opt.catCustom"),n.appendChild(i);const c=document.createElement("div");c.className="opt-category-row";const p=C.id.startsWith("custom_"),m=document.createElement("div");m.className="opt-scenario-card"+(p?" selected":"");const f=D&&_?`${D.symbol} + ${_.symbol}`:$("opt.customSelect");m.innerHTML=`<strong>${f}</strong><span>${$("opt.catCustom")}</span>`,m.addEventListener("click",()=>{I||ee((h,F,v,b)=>{D={symbol:h,z:F},_={symbol:v,z:b},o()},D,_)}),c.appendChild(m),n.appendChild(c)}Et(n,{label:$("opt.scenario")});function o(){if(!D||!_)return;const i=ae(D,_);C=i,K=i.defaultMin,B=i.defaultMax,J=i.defaultSteps,j=i.defaultCharge,U=i.defaultMult,(D.z+_.z-j)%2!==0?(N=!1,O=!0):(N=!0,O=!0),H=[],Y=!1,q()}const s=T.querySelector("#basis-row"),e=C.basisOptions??oe;e.includes(ot)||(ot=e[0]);for(const i of e){const c=document.createElement("button");c.className="opt-basis-btn"+(i===ot?" selected":""),c.textContent=i,c.addEventListener("click",()=>{I||(ot=i,H=[],Y=!1,q())}),s.appendChild(c)}T.querySelector("#btn-rhf").addEventListener("click",()=>{I||N&&!O||(N=!N,H=[],Y=!1,q())}),T.querySelector("#btn-uhf")?.addEventListener("click",()=>{I||O&&!N||(O=!O,H=[],Y=!1,q())});for(const i of T.querySelectorAll(".opt-charge-row input, .opt-param-form input"))i.disabled=I;const d=()=>{H=[],Y=!1,T.querySelector("#graph-container").innerHTML=`<p class="opt-hint">${$("opt.waiting")}</p>`,T.querySelector("#result-summary").innerHTML="",T.querySelector("#scan-slider-area").innerHTML="",nt([{param:(K+B)/2}])};T.querySelector("#inp-charge").addEventListener("change",i=>{j=parseInt(i.target.value,10),d()}),T.querySelector("#inp-mult").addEventListener("change",i=>{U=parseInt(i.target.value,10),d()}),T.querySelector("#nav-theme").addEventListener("click",()=>{Jt(),q()}),T.querySelector("#nav-lang").addEventListener("click",()=>{Qt(),q()}),Ut(T,"theory-sel",I,i=>{X=i,H=[],Y=!1,q()}),T.querySelector("#run-btn").addEventListener("click",re),T.querySelector("#stop-btn")?.addEventListener("click",()=>{at=!0}),T.querySelector("#param-min").addEventListener("change",i=>{K=parseFloat(i.target.value)}),T.querySelector("#param-max").addEventListener("change",i=>{B=parseFloat(i.target.value)}),T.querySelector("#param-steps").addEventListener("change",i=>{const c=i.target;let p=parseInt(c.value,10);(isNaN(p)||p<3)&&(p=3),p>50&&(p=50),c.value=String(p),J=p}),H.length>0&&rt(H,Y),Y?(se(),ie(),At()):nt([{param:(K+B)/2}])}async function re(){if(I)return;const t=st(C.generateXYZ(B)),n=Yt(t,j);if(!qt(n,U)){alert($("opt.badMult").replace("{n}",String(n)).replace("{m}",String(U)));return}if(N&&U!==1){alert($("opt.rhfOpenShell").replace("{m}",String(U)));return}if(X!=="HF"&&O&&N&&J>=15){const m=Math.round(J*2*8/60);if(!confirm(`This scan combines DFT × RHF+UHF × ${J} points → estimated ~${m} min.
Proceed?`))return}I=!0,at=!1,H=[],Y=!1,q();const r=Math.max(3,Math.min(50,J)),o=[];for(let m=0;m<=r;m++)o.push(K+(B-K)*m/r);const s=Zt(t,j,U),e=performance.now(),d=(N?o.length:0)+(O?o.length:0);let i=0;try{const m=await ne(ot);let f=null;if(N)for(let h=0;h<o.length&&!at;h++){const F=o[h],v=st(C.generateXYZ(F)),b=new bt(v,m,j,s),k=await vt(b,m,X,"RHF");f&&k.setInitialDensityGuess(f);const S=await k.solve({eriBackend:"js"});f=k.density.clone(),H.push({param:F,rhf:S}),i++,Ht(i,d),rt(H,!1);{const x=[{param:F,label:W(X,!0),color:Q("rhf")}];O&&x.push({param:(K+B)/2,label:W(X,!1),color:Q("uhf")}),nt(x)}await new Promise(x=>setTimeout(x,0))}else for(const h of o)H.push({param:h,rhf:NaN});if(O&&!at){let h=null,F=null;for(let v=0;v<o.length&&!at;v++){const b=o[v],k=st(C.generateXYZ(b));try{const S=new bt(k,m,j,s),x=await vt(S,m,X,"UHF");h&&F&&x.setInitialDensityGuessAlphaBeta(h,F);let g=1/0;const L=await x.solve({eriBackend:"js",onIteration:(A,Z,E)=>{g=Math.abs(E)}});g<1e-6?(h=x.densityAlphaMatrix.clone(),F=x.densityBetaMatrix.clone(),H[v].uhf=L):console.warn(`UHF not converged at param=${b}, deltaE=${g}`)}catch(S){console.warn("UHF error at param",b,S)}i++,Ht(i,d),rt(H,!1);{const S=[];if(N){const x=H.filter(L=>isFinite(L.rhf)),g=x.length>0?x.reduce((L,A)=>L.rhf<A.rhf?L:A):null;S.push({param:g?.param??(K+B)/2,label:W(X,!0),color:Q("rhf")})}S.push({param:b,label:W(X,!1),color:Q("uhf")}),nt(S)}await new Promise(S=>setTimeout(S,0))}}}catch(m){console.error("Scan error:",m)}Lt=performance.now()-e,I=!1,Y=!0;const c=N?"rhf":"uhf";let p=0;for(let m=1;m<H.length;m++){const f=H[m][c],h=H[p][c];f!=null&&isFinite(f)&&(h==null||!isFinite(h)||f<h)&&(p=m)}P=p,q()}function Ht(t,n){const r=T.querySelector("#progress-area");if(!r)return;const o=(t/n*100).toFixed(0),s=$("opt.progress").replace("{n}",String(t)).replace("{total}",String(n));r.innerHTML=`
    <div class="opt-progress">
      <div class="opt-progress-bar" style="width:${o}%"></div>
    </div>
    <p class="opt-progress-text">${s}</p>`}function se(){const t=T.querySelector("#result-summary");if(!t||H.length===0)return;const n=C.paramType==="angle"||C.paramType==="dihedral"?"°":"Å",r=(Lt/1e3).toFixed(1),o=ct();let s="";for(const e of o){const d=H.filter(c=>c[e.key]!=null&&isFinite(c[e.key])).map(c=>({param:c.param,e:c[e.key]}));if(d.length===0)continue;let i=d[0];for(const c of d)c.e<i.e&&(i=c);s+=`<tr>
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
    </div>`}function ie(){const t=T.querySelector("#scan-slider-area");if(!t||H.length===0)return;P>=H.length&&(P=0);const n=C.paramType==="angle"||C.paramType==="dihedral",r=n?"°":" Å",o=n?H[P].param.toFixed(1):H[P].param.toFixed(3);t.innerHTML=`
    <div class="walsh-slider">
      <input type="range" id="scan-slider" min="0" max="${H.length-1}" value="${P}" />
      <div class="walsh-slider-label">${o}${r}</div>
    </div>`,T.querySelector("#scan-slider")?.addEventListener("input",s=>{P=parseInt(s.target.value);const e=H[P].param,d=T.querySelector(".walsh-slider-label");d&&(d.textContent=`${n?e.toFixed(1):e.toFixed(3)}${r}`),rt(H,!0),At()})}function At(){if(H.length===0)return;P>=H.length&&(P=0);const t=H[P],n=ct(),r=[];for(const o of n)r.push({param:t.param,label:o.label,color:o.color});r.length>0&&nt(r)}const le={H:"#999",He:"#0CC",Li:"#C2C",Be:"#6C0",B:"#F90",C:"#555",N:"#35F",O:"#F22",F:"#9E5"},Ct={H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.76,N:.71,O:.66,F:.57};function Kt(t){if(C.paramType==="height")return{pU:"x",pV:"z",pW:"y"};const n=["x","y","z"].map(r=>({a:r,r:Math.max(...t.map(o=>o[r]))-Math.min(...t.map(o=>o[r]))})).sort((r,o)=>o.r-r.r);return{pU:n[0].a,pV:n[1].a,pW:n[2].a}}function Nt(t,n){const r=n??Kt(t);if(C.paramType==="height"){const o=Math.cos(Math.PI/6),s=Math.sin(Math.PI/6);return t.map(e=>({u:e.x*o+e.y*s,v:e.z}))}return t.map(o=>({u:o[r.pU],v:o[r.pV]}))}function lt(t){const n=t.split(`
`),r=parseInt(n[0].trim()),o=[];for(let s=2;s<2+r;s++){const e=n[s].trim().split(/\s+/);o.push({sym:e[0],x:+e[1],y:+e[2],z:+e[3]})}return o}function ce(t,n,r){let o=[];for(const x of[K,B])o.push(...lt(C.generateXYZ(x)));const s=Kt(o);let e=[],d=[];for(const x of[K,B]){const g=Nt(lt(C.generateXYZ(x)),s);e.push(...g.map(L=>L.u)),d.push(...g.map(L=>L.v))}const i=Math.min(...e),c=Math.max(...e),p=Math.min(...d),m=Math.max(...d),f=c-i||.01,h=m-p||.01,F=r,v=r+30,b=Math.min((t-2*r)/f,(n-F-v)/h,120),k=(p+m)/2,S=(F-v)/2;return{scale:b,uMid:(i+c)/2,vMid:k,cySvgOffset:S,axes:s}}function kt(t,n,r,o,s){const e=lt(C.generateXYZ(t));if(e.length===0)return"";const d=Tt(),i=35,{scale:c,uMid:p,vMid:m,cySvgOffset:f,axes:h}=ce(n,r,i),F=n/2,v=r/2+f,b=a=>F+(a-p)*c,k=a=>v-(a-m)*c,S=18,x=Nt(e,h);let g="";for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++){const u=e[a].x-e[l].x,y=e[a].y-e[l].y,w=e[a].z-e[l].z,M=Math.sqrt(u*u+y*y+w*w),R=1.4*((Ct[e[a].sym]??.7)+(Ct[e[l].sym]??.7));M<R&&(g+=`<line x1="${b(x[a].u)}" y1="${k(x[a].v)}" x2="${b(x[l].u)}" y2="${k(x[l].v)}" stroke="${d.grid}" stroke-width="4" stroke-linecap="round"/>`)}const L=e.map((a,l)=>l).sort((a,l)=>e[a][h.pW]-e[l][h.pW]);for(const a of L){const l=b(x[a].u),u=k(x[a].v),y=le[e[a].sym]??"#888";g+=`<circle cx="${l}" cy="${u}" r="${S}" fill="${y}" stroke="${d.axis}" stroke-width="1.2"/>`,g+=`<text x="${l}" y="${u}" text-anchor="middle" dy="0.38em" font-size="11" font-weight="bold" fill="#fff" stroke="#0003" stroke-width="0.3">${e[a].sym}</text>`}const A=C.paramType==="angle"||C.paramType==="dihedral",Z=A?"°":"Å",V=`${A?t.toFixed(1):t.toFixed(3)} ${Z}`,z=s??d.accent;if(C.paramType==="bond"){const[a,l]=C.paramAtomPair??[0,1],u=b(x[a].u),y=b(x[l].u),w=Math.max(k(x[a].v),k(x[l].v))+S+10;g+=`<line x1="${u}" y1="${w}" x2="${y}" y2="${w}" stroke="${z}" stroke-width="1.2"/>`,g+=`<line x1="${u}" y1="${w-4}" x2="${u}" y2="${w+4}" stroke="${z}" stroke-width="1.2"/>`,g+=`<line x1="${y}" y1="${w-4}" x2="${y}" y2="${w+4}" stroke="${z}" stroke-width="1.2"/>`;const M=y>u?1:-1;g+=`<polygon points="${u},${w} ${u+M*6},${w-3} ${u+M*6},${w+3}" fill="${z}"/>`,g+=`<polygon points="${y},${w} ${y-M*6},${w-3} ${y-M*6},${w+3}" fill="${z}"/>`,g+=`<text x="${(u+y)/2}" y="${w+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">${V}</text>`}else if(C.paramType==="angle"){const a=b(x[0].u),l=k(x[0].v),u=b(x[1].u),y=k(x[1].v),w=b(x[2].u),M=k(x[2].v),R=Math.atan2(y-l,u-a),tt=Math.atan2(M-l,w-a),G=22,dt=a+G*Math.cos(R),pt=l+G*Math.sin(R),ut=a+G*Math.cos(tt),ft=l+G*Math.sin(tt),Rt=(dt-a)*(ft-l)-(pt-l)*(ut-a)>0?1:0;g+=`<path d="M ${dt} ${pt} A ${G} ${G} 0 0 ${Rt} ${ut} ${ft}" fill="none" stroke="${z}" stroke-width="1.5"/>`;let et=tt-R;et>Math.PI&&(et-=2*Math.PI),et<-Math.PI&&(et+=2*Math.PI);const ht=R+et/2,mt=G+14;g+=`<text x="${a+mt*Math.cos(ht)}" y="${l+mt*Math.sin(ht)}" text-anchor="middle" dy="0.35em" font-size="11" font-weight="600" fill="${z}">${V}</text>`;const xt=e[1].x-e[0].x,yt=e[1].y-e[0].y,gt=e[1].z-e[0].z,It=Math.sqrt(xt*xt+yt*yt+gt*gt),Pt=(a+u)/2,Bt=(l+y)/2,$t=Math.atan2(y-l,u-a),Ot=Pt+12*Math.cos($t+Math.PI/2),Xt=Bt+12*Math.sin($t+Math.PI/2);g+=`<text x="${Ot}" y="${Xt}" text-anchor="middle" dy="0.35em" font-size="9" fill="${d.dim}">${It.toFixed(2)} Å</text>`}else if(C.paramType==="height"){const a=b(x[0].u),l=k(x[0].v),u=k(0),y=Math.min(...x.slice(1).map(M=>b(M.u)))-20,w=Math.max(...x.slice(1).map(M=>b(M.u)))+20;if(g+=`<line x1="${y}" y1="${u}" x2="${w}" y2="${u}" stroke="${d.dim}" stroke-width="1" stroke-dasharray="5,3"/>`,g+=`<text x="${w+4}" y="${u}" dy="0.35em" font-size="9" fill="${d.dim}">H₃ plane</text>`,Math.abs(l-u)>8){const M=a>F?-24:24;g+=`<line x1="${a+M}" y1="${l}" x2="${a+M}" y2="${u}" stroke="${z}" stroke-width="1.5"/>`,g+=`<line x1="${a+M-5}" y1="${l}" x2="${a+M+5}" y2="${l}" stroke="${z}" stroke-width="1.5"/>`,g+=`<line x1="${a+M-5}" y1="${u}" x2="${a+M+5}" y2="${u}" stroke="${z}" stroke-width="1.5"/>`;const R=l<u?1:-1;g+=`<polygon points="${a+M},${l} ${a+M-3},${l+R*6} ${a+M+3},${l+R*6}" fill="${z}"/>`,g+=`<polygon points="${a+M},${u} ${a+M-3},${u-R*6} ${a+M+3},${u-R*6}" fill="${z}"/>`;const tt=a+M+(M>0?10:-10),G=M>0?"start":"end";g+=`<text x="${tt}" y="${(l+u)/2}" text-anchor="${G}" dy="0.35em" font-size="11" font-weight="600" fill="${z}">h = ${V}</text>`}else g+=`<text x="${a}" y="${u+S+14}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">h = ${V}</text>`}else if(C.paramType==="dihedral"){const a=Math.max(...x.map(l=>k(l.v)))+S+12;g+=`<text x="${F}" y="${a}" text-anchor="middle" font-size="11" font-weight="600" fill="${z}">φ = ${V}</text>`}return o&&(g+=`<text x="${n/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${z}">${o}</text>`),g}function nt(t){const n=T.querySelector("#mol-vis");if(!n||t.length===0)return;const r=520,o=200;if(t.length===1){const s=t[0],e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${o}" style="width:100%;max-width:${r}px;display:block;margin:0 auto;">${kt(s.param,r,o,s.label,s.color)}</svg>`;n.innerHTML=e}else{const s=Math.floor(r/t.length);let e='<div style="display:flex;gap:4px;justify-content:center;">';for(const d of t)e+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}" style="flex:1;max-width:${s}px;">${kt(d.param,s,o,d.label,d.color)}</svg>`;e+="</div>",n.innerHTML=e}}function rt(t,n){const r=T.querySelector("#graph-container");if(!r||t.length<1)return;const o=Tt(),e={bond:$("opt.xBond"),angle:$("opt.xAngle"),height:$("opt.xHeight"),dihedral:$("opt.xDihedral")}[C.paramType],d=ct(),i=520,c=360,p=72,m=24,f=36,h=44,F=i-p-m,v=c-f-h,b=[];for(const a of d)for(const l of t){const u=l[a.key];u!=null&&isFinite(u)&&b.push(u)}b.length===0&&b.push(0);const k=Math.min(...b),S=Math.max(...b),x=(S-k)*.1||.01,g=k-x,L=S+x,A=a=>p+(a-K)/(B-K||1)*F,Z=a=>f+v-(a-g)/(L-g||1)*v;let E=`<svg width="${i}" height="${c}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;max-width:${i}px;" viewBox="0 0 ${i} ${c}">`;E+=`<rect x="${p}" y="${f}" width="${F}" height="${v}" fill="${o.surface}" rx="2"/>`;for(let a=0;a<=5;a++){const l=g+(L-g)*a/5,u=Z(l);E+=`<line x1="${p}" y1="${u}" x2="${p+F}" y2="${u}" stroke="${o.grid}" stroke-width="0.5"/>`,E+=`<text x="${p-6}" y="${u+3}" text-anchor="end" font-size="9" font-family="monospace" fill="${o.dim}">${l.toFixed(4)}</text>`}for(let a=0;a<=5;a++){const l=K+(B-K)*a/5,u=A(l);E+=`<line x1="${u}" y1="${f}" x2="${u}" y2="${f+v}" stroke="${o.grid}" stroke-width="0.5"/>`,E+=`<text x="${u}" y="${f+v+14}" text-anchor="middle" font-size="9" fill="${o.dim}">${l.toFixed(2)}</text>`}E+=`<line x1="${p}" y1="${f}" x2="${p}" y2="${f+v}" stroke="${o.axis}" stroke-width="1"/>`,E+=`<line x1="${p}" y1="${f+v}" x2="${p+F}" y2="${f+v}" stroke="${o.axis}" stroke-width="1"/>`;for(const a of d){const l=t.filter(y=>y[a.key]!=null&&isFinite(y[a.key])).map(y=>({x:y.param,y:y[a.key]}));if(l.length<2){for(const y of l)E+=`<circle cx="${A(y.x).toFixed(1)}" cy="${Z(y.y).toFixed(1)}" r="3" fill="${a.color}"/>`;continue}let u="";for(let y=0;y<l.length;y++){const w=A(l[y].x),M=Z(l[y].y);u+=y===0?`M${w.toFixed(1)},${M.toFixed(1)}`:` L${w.toFixed(1)},${M.toFixed(1)}`}E+=`<path d="${u}" fill="none" stroke="${a.color}" stroke-width="2" stroke-linejoin="round"/>`;for(const y of l)E+=`<circle cx="${A(y.x).toFixed(1)}" cy="${Z(y.y).toFixed(1)}" r="3" fill="${a.color}" stroke="${o.surface}" stroke-width="0.8"/>`;if(l.length>=3&&n){let y=l[0];for(const R of l)R.y<y.y&&(y=R);const w=A(y.x),M=Z(y.y);E+=`<line x1="${w}" y1="${M}" x2="${w}" y2="${f+v}" stroke="${a.color}" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>`,E+=de(w,M,6,a.color)}}if(n&&P>=0&&P<t.length){const a=t[P],l=A(a.param),u=it()?"#ffd700":"#cc8800";E+=`<line x1="${l}" y1="${f}" x2="${l}" y2="${f+v}" stroke="${u}" stroke-width="1" stroke-dasharray="3,2" opacity="0.6"/>`;for(const y of d){const w=a[y.key];w!=null&&isFinite(w)&&(E+=`<circle cx="${l}" cy="${Z(w)}" r="5" fill="${y.color}" stroke="${u}" stroke-width="2"/>`)}}const V=p+8;let z=f+14;for(const a of d)E+=`<rect x="${V}" y="${z-7}" width="10" height="3" rx="1" fill="${a.color}"/>`,E+=`<text x="${V+14}" y="${z-3}" font-size="9" font-weight="600" fill="${o.dim}">${a.label}</text>`,z+=14;E+=`<text x="${p+F/2}" y="20" text-anchor="middle" font-size="12" font-weight="600" fill="${o.titleSvg}">${$("opt.graphTitle")}</text>`,E+=`<text x="${p+F/2}" y="${c-4}" text-anchor="middle" font-size="10" fill="${o.dim}">${e}</text>`,E+=`<text x="14" y="${f+v/2}" text-anchor="middle" font-size="10" fill="${o.dim}" transform="rotate(-90,14,${f+v/2})">${$("opt.yEnergy")}</text>`,E+="</svg>",r.innerHTML=E}function de(t,n,r,o){const s=[];for(let e=0;e<10;e++){const d=Math.PI/2+e*Math.PI/5,i=e%2===0?r:r*.4;s.push(`${(t+i*Math.cos(d)).toFixed(1)},${(n-i*Math.sin(d)).toFixed(1)}`)}return`<polygon points="${s.join(" ")}" fill="${o}" stroke="${o}" stroke-width="0.5"/>`}let St=!1;function pe(){if(St)return;St=!0;const t=document.createElement("style");t.textContent=`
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
  `,document.head.appendChild(t)}Dt();_t();q();
