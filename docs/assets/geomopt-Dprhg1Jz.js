import"./escapeHtml-jWC1LhoW.js";import{p as et}from"./parseXYZ-VAAom939.js";import{m as xt,l as ut,h as ht,d as yt,B as J,n as bt}from"./ri-ChJ5EYmn.js";import{a as vt,H as $t,b as wt,c as Ft}from"./theoryControls-cQj6sFJ8.js";import{c as Mt}from"./gradient-DfKNQ_JP.js";import{c as St,i as zt,r as Ht,t as $,a as kt,b as At,g as Et}from"./nav-D9Q3wrGv.js";import{e as Nt}from"./radioGroup-C7LT8iiA.js";import{c as qt}from"./moleculeViewer3D-B4p7jhwh.js";function L(g){return`${g.length}
geomopt
${g.map(([a,s,r,t])=>`${a}  ${s.toFixed(6)}  ${r.toFixed(6)}  ${t.toFixed(6)}`).join(`
`)}`}const dt=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:L([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:L([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const a=95*Math.PI/180,s=1.05*Math.cos(a),r=1.05*Math.sin(a);return L([["N",0,0,0],["H",r,0,s],["H",-r*.5,r*Math.sqrt(3)/2,s],["H",-r*.5,-r*Math.sqrt(3)/2,s]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:L([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const a=100*Math.PI/180,s=Math.sin(a),r=Math.cos(a);return L([["C",0,0,0],["H",1.15*s,0,1.15*r],["H",-1.15*s*.5,1.15*s*Math.sqrt(3)/2,1.15*r],["H",-1.15*s*.5,-1.15*s*Math.sqrt(3)/2,1.15*r],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:L([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],pt=[{label:"Steepest Descent",items:[{id:"sd",name:"SD"}]},{label:"Conjugate Gradient",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"Quasi-Newton",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let O=dt[0],N="bfgs",b=[],T=!1,tt=!1,j=!1,P=!1,gt=0,X=50,q=0,W="HF";const _=45e-5;let D=null,it="auto";const st=new Map;async function Ct(g){const a=st.get(g);if(a)return a;const s=`/GANSU-Lite/basis/${g.toLowerCase()}.gbs`,r=ht.fromGBS(await(await fetch(s)).text());return st.set(g,r),r}function lt(g,a,s){const r=3*s,t=[];for(let o=0;o<3;o++){const i=new Float64Array(r);for(let n=0;n<s;n++)i[3*n+o]=1;t.push(i)}let m=0,x=0,l=0;for(let o=0;o<s;o++)m+=a[3*o],x+=a[3*o+1],l+=a[3*o+2];m/=s,x/=s,l/=s;const e=[];for(let o=0;o<3;o++){const i=new Float64Array(r);for(let n=0;n<s;n++){const c=a[3*n]-m,u=a[3*n+1]-x,w=a[3*n+2]-l;o===0?(i[3*n+1]=-w,i[3*n+2]=u):o===1?(i[3*n]=w,i[3*n+2]=-c):(i[3*n]=-u,i[3*n+1]=c)}e.push(i)}const p=[];for(const o of[...t,...e]){const i=new Float64Array(o);for(const c of p){let u=0;for(let w=0;w<r;w++)u+=i[w]*c[w];for(let w=0;w<r;w++)i[w]-=u*c[w]}let n=0;for(let c=0;c<r;c++)n+=i[c]*i[c];if(n=Math.sqrt(n),n>1e-10){for(let c=0;c<r;c++)i[c]/=n;p.push(i)}}for(const o of p){let i=0;for(let n=0;n<r;n++)i+=g[n]*o[n];for(let n=0;n<r;n++)g[n]-=i*o[n]}}function Lt(g,a,s,r){const t=a.length;let m=0,x=0,l=0,e=0,p=0;for(let o=0;o<t;o++){const i=a[o]-s[o];m+=a[o]*a[o],x+=s[o]*s[o],l+=a[o]*i,e+=i*r[o],p+=a[o]*r[o]}if(x<1e-30)return 0;switch(g){case"cg-fr":return m/x;case"cg-pr":return Math.max(0,l/x);case"cg-hs":return e>1e-30?l/e:0;case"cg-dy":return e>1e-30?m/e:0;default:return 0}}function Tt(g,a,s,r,t){let m=0;for(let o=0;o<t;o++)m+=s[o]*r[o];if(g==="sr1"){const o=new Float64Array(t);for(let c=0;c<t;c++){let u=s[c];for(let w=0;w<t;w++)u-=a[c*t+w]*r[w];o[c]=u}let i=0;for(let c=0;c<t;c++)i+=o[c]*r[c];if(Math.abs(i)<1e-12*Math.sqrt(m>0?m:1))return a;const n=new Float64Array(a);for(let c=0;c<t;c++)for(let u=0;u<t;u++)n[c*t+u]+=o[c]*o[u]/i;return n}if(m<1e-14)return a;const x=1/m,l=new Float64Array(t);for(let o=0;o<t;o++){let i=0;for(let n=0;n<t;n++)i+=a[o*t+n]*r[n];l[o]=i}let e=0;for(let o=0;o<t;o++)e+=r[o]*l[o];const p=new Float64Array(t*t);if(g==="bfgs")for(let o=0;o<t;o++)for(let i=0;i<t;i++)p[o*t+i]=a[o*t+i]-x*(s[o]*l[i]+l[o]*s[i])+x*(x*e+1)*s[o]*s[i];else for(let o=0;o<t;o++)for(let i=0;i<t;i++)p[o*t+i]=a[o*t+i]-l[o]*l[i]/(e||1)+x*s[o]*s[i];return p}const G=[],Gt=6;function It(g){const a=G.length;if(a<2)return null;const s=new Float64Array((a+1)*(a+1));for(let e=0;e<a;e++)for(let p=0;p<a;p++){let o=0;for(let i=0;i<g;i++)o+=G[e].grad[i]*G[p].grad[i];s[e*(a+1)+p]=o}for(let e=0;e<a;e++)s[a*(a+1)+e]=-1,s[e*(a+1)+a]=-1;s[a*(a+1)+a]=0;const r=new Float64Array(a+1);r[a]=-1;const t=a+1,m=new Float64Array(t*(t+1));for(let e=0;e<t;e++){for(let p=0;p<t;p++)m[e*(t+1)+p]=s[e*t+p];m[e*(t+1)+t]=r[e]}for(let e=0;e<t;e++){let p=e,o=Math.abs(m[e*(t+1)+e]);for(let n=e+1;n<t;n++){const c=Math.abs(m[n*(t+1)+e]);c>o&&(o=c,p=n)}if(o<1e-14)return null;if(p!==e)for(let n=0;n<=t;n++){const c=m[e*(t+1)+n];m[e*(t+1)+n]=m[p*(t+1)+n],m[p*(t+1)+n]=c}const i=m[e*(t+1)+e];for(let n=e;n<=t;n++)m[e*(t+1)+n]/=i;for(let n=0;n<t;n++){if(n===e)continue;const c=m[n*(t+1)+e];for(let u=e;u<=t;u++)m[n*(t+1)+u]-=c*m[e*(t+1)+u]}}const x=new Float64Array(a);for(let e=0;e<a;e++)x[e]=m[e*(t+1)+t];const l=new Float64Array(g);for(let e=0;e<a;e++)for(let p=0;p<g;p++)l[p]+=x[e]*G[e].coords[p];return l}async function Rt(){T=!0,tt=!1,b=[],j=!1,P=!1,q=0,G.length=0,R();const g=O,a=performance.now();await xt("/GANSU-Lite/"),it=bt()!=="js"?"wasm":"auto";const t=await Ct(g.basisName),m=et(g.xyz),x=m.length,l=3*x;let e=new Float64Array(l);for(let S=0;S<x;S++)e[3*S]=m[S].coordinate.x,e[3*S+1]=m[S].coordinate.y,e[3*S+2]=m[S].coordinate.z;const p=m.map(S=>S.atomicNumber);let o=.3,i=null,n=null,c=null,u=!1;const w=N.startsWith("cg-"),I=N==="bfgs"||N==="dfp"||N==="sr1",V=N==="gdiis";for(let S=0;S<X&&!tt;S++){const A=p.map((h,d)=>({atomicNumber:h,coordinate:{x:e[3*d],y:e[3*d+1],z:e[3*d+2]},atomIndex:d})),v=new ut(A,t,g.charge),F=await wt(v,t,W,"RHF"),C=await F.solve({eriBackend:it}),B=v.numAlphaSpins,ft=F.xcFunctional&&F.grid?{functional:F.xcFunctional,grid:F.grid}:void 0,M=Mt(v.primitiveShells,v.atoms,v.cgtoNormalizationFactors,v.numBasis,B,F.density,F.coefficients,F.orbitalEnergies,void 0,ft).total;lt(M,e,x);let K=0,at=0;for(let h=0;h<l;h++)K=Math.max(K,Math.abs(M[h])),at+=M[h]*M[h];if(b.push({energy:C,maxForce:K,rmsForce:Math.sqrt(at/l),coords:Array.from(e),gradient:Array.from(M)}),q=b.length-1,Bt(S+1,K),ot(),mt(),rt(),K<_){P=!0;break}if(b.length>=2&&C>b[b.length-2].energy&&(!I||!u)){const h=b[b.length-2];for(let d=0;d<l;d++)e[d]=h.coords[d];o*=.5,n=null,await new Promise(d=>setTimeout(d,0));continue}let H=new Float64Array(l);if(N==="sd")for(let h=0;h<l;h++)H[h]=-M[h];else if(w){let h=0;i&&n&&(h=Lt(N,M,i,n));for(let f=0;f<l;f++)H[f]=-M[f]+h*(n?n[f]:0);let d=0;for(let f=0;f<l;f++)d+=H[f]*M[f];if(d>0)for(let f=0;f<l;f++)H[f]=-M[f]}else if(I){if(!c){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1}if(i&&b.length>=2){const d=b[b.length-2].coords,f=new Float64Array(l),y=new Float64Array(l);for(let z=0;z<l;z++)f[z]=e[z]-d[z],y[z]=M[z]-i[z];lt(f,e,x);let E=0,Z=0,nt=0;for(let z=0;z<l;z++)E+=f[z]*y[z],Z+=y[z]*y[z],nt+=f[z]*f[z];if(E>1e-14&&nt>1e-20){if(!u&&Z>1e-14){const z=E/Z;for(let Y=0;Y<l;Y++)c[Y*l+Y]=z;u=!0}c=Tt(N,c,f,y,l)}}for(let d=0;d<l;d++){let f=0;for(let y=0;y<l;y++)f+=c[d*l+y]*-M[y];H[d]=f}let h=0;for(let d=0;d<l;d++)h+=H[d]*M[d];if(h>0){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1;u=!1;for(let d=0;d<l;d++)H[d]=-M[d]}}else if(V){G.push({coords:Float64Array.from(e),grad:Float64Array.from(M)}),G.length>Gt&&G.shift();const h=It(l);if(h){for(let y=0;y<l;y++)H[y]=h[y]-e[y];const d=Math.sqrt(H.reduce((y,E)=>y+E*E,0));let f=0;for(let y=0;y<l;y++)f+=H[y]*M[y];if(d<1e-12||f>0)for(let y=0;y<l;y++)H[y]=-M[y];else{const y=new Float64Array(l);for(let E=0;E<l;E++)y[E]=e[E]+H[E];e=y,i=Float64Array.from(M),n=H,await new Promise(E=>setTimeout(E,0));continue}}else for(let d=0;d<l;d++)H[d]=-M[d]}const U=.5,Q=Math.sqrt(H.reduce((h,d)=>h+d*d,0));if(I&&u){const h=Q>U?U/Q:1,d=new Float64Array(l);for(let f=0;f<l;f++)d[f]=e[f]+h*H[f];e=d}else{const h=Math.min(o,U)/(Q||1),d=new Float64Array(l);for(let f=0;f<l;f++)d[f]=e[f]+h*H[f];e=d}(!I||!u)&&(o=Math.min(o*1.2,U)),i=Float64Array.from(M),n=H,await new Promise(h=>setTimeout(h,0))}gt=performance.now()-a,T=!1,j=!0,R()}let ct=!1;function jt(){if(ct)return;ct=!0;const g=document.createElement("style");g.textContent=`
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: var(--color-bg); color: var(--color-text);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; min-height: 100vh; }
    .opt-page { max-width: 980px; margin: 0 auto; padding: 16px 20px; }
    .opt-content { display: flex; gap: 20px; }
    .opt-panel { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 10px; padding: 16px 18px; }
    .opt-controls { flex: 0 0 280px; }
    .opt-graph-panel { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; padding-top: 8px; }
    .opt-controls h2 {
      font-size: 0.72rem; font-weight: 600; color: var(--color-text-secondary);
      text-transform: uppercase; letter-spacing: 0.04em; margin: 10px 0 5px; }
    .opt-controls h2:first-child { margin-top: 0; }
    .opt-scenario-grid { display: flex; flex-direction: column; gap: 5px; }
    .opt-scenario-card {
      padding: 7px 12px; border: 2px solid var(--color-border); border-radius: 8px;
      cursor: pointer; transition: all 0.15s; display: flex; align-items: baseline; gap: 8px; }
    .opt-scenario-card:hover { background: var(--color-surface-alt); border-color: var(--color-text-dim); }
    .opt-scenario-card.selected { border-color: var(--color-accent); background: var(--color-surface-alt); box-shadow: 0 0 0 1px var(--color-accent); }
    .opt-scenario-card strong { font-size: 0.85rem; white-space: nowrap; }
    .conv-desc { font-size: 0.7rem; color: var(--color-text-dim); }

    .gopt-algo-group { margin-bottom: 4px; }
    .gopt-algo-label { font-size: 0.65rem; color: var(--color-text-dim); margin-bottom: 2px; }
    .gopt-algo-row { display: flex; gap: 3px; margin-bottom: 3px; }
    .gopt-algo-btn {
      flex: 1; padding: 4px 2px; border: 1px solid var(--color-border); border-radius: 5px;
      background: none; color: var(--color-text); font-size: 0.7rem; cursor: pointer;
      transition: all 0.12s; text-align: center; }
    .gopt-algo-btn:hover { background: var(--color-surface-alt); }
    .gopt-algo-btn.active { border-color: var(--color-accent); background: var(--color-surface-alt); font-weight: 600; box-shadow: 0 0 0 1px var(--color-accent); }

    .opt-run-btn {
      width: 100%; margin-top: 10px; padding: 10px; border: none; border-radius: 8px;
      font-size: 0.85rem; font-weight: 600; cursor: pointer;
      background: var(--color-accent); color: var(--color-accent-on); transition: background 0.15s; }
    .opt-run-btn:hover:not([disabled]) { background: var(--color-accent-hover); }
    .opt-run-btn[disabled] { opacity: 0.6; cursor: not-allowed; }
    .opt-stop-btn {
      width: 100%; margin-top: 6px; padding: 8px; border: 1px solid var(--color-error); border-radius: 8px;
      font-size: 0.8rem; font-weight: 600; cursor: pointer; background: none; color: var(--color-error); }

    .opt-progress { height: 6px; background: var(--color-progress-bg, #e0e4ea); border-radius: 3px; margin-top: 10px; overflow: hidden; }
    .opt-progress-bar { height: 100%; background: var(--color-accent); border-radius: 3px; transition: width 0.2s ease; }
    .opt-progress-text { font-size: 0.72rem; color: var(--color-text-dim); text-align: center; margin-top: 4px; }

    .opt-summary { margin-top: 10px; padding: 10px; background: var(--color-surface-alt); border-radius: 8px; border: 1px solid var(--color-border); }
    .opt-summary h3 { font-size: 0.8rem; margin-bottom: 6px; }
    .opt-summary table { width: 100%; font-size: 0.72rem; border-collapse: collapse; }
    .opt-summary td { padding: 2px 4px; }

    #graph-container { width: 100%; text-align: center; }
    #mol-vis { width: 100%; max-width: 400px; margin: 6px auto 0; }
    .opt-hint { color: var(--color-text-dim); font-size: 0.85rem; padding: 60px 20px; }
    .gopt-slider { width: 100%; max-width: 500px; margin: 6px auto 0; display: flex; align-items: center; gap: 10px; }
    .gopt-slider input[type=range] { flex: 1; cursor: pointer; }
    .gopt-slider-label { font-size: 0.78rem; font-weight: 600; min-width: 90px; text-align: center; }
    .gopt-step-info { font-size: 0.72rem; color: var(--color-text-dim); text-align: center; margin-top: 2px; }
    .gopt-xyz-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .gopt-xyz-block { background: var(--color-surface-alt); border: 1px solid var(--color-border); border-radius: 6px; padding: 6px 8px; overflow: hidden; }
    .gopt-xyz-label { font-size: 0.65rem; color: var(--color-text-dim); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 3px; font-weight: 600; }
    .gopt-xyz-pre { font-family: ui-monospace, 'SF Mono', Consolas, monospace; font-size: 0.65rem; line-height: 1.35; color: var(--color-text); white-space: pre; overflow-x: auto; margin: 0; }
    @media (max-width: 700px) { .gopt-xyz-grid { grid-template-columns: 1fr; } }
    @media (max-width: 700px) { .opt-content { flex-direction: column; } .opt-controls { flex: none; } }
  `,document.head.appendChild(g)}const k=document.getElementById("app");function R(){D=null,k.innerHTML=`
    <div class="opt-page">
      ${Ht("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${$("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${vt("theory-sel",W,"",$t)}
          </div>

          <div style="margin:6px 0 0;">
            <label style="font-size:0.72rem;">${$("gopt.maxIter")}
              <input type="number" id="max-iter" min="5" max="200" value="${X}" style="width:50px;margin-left:4px;">
            </label>
          </div>

          <button id="run-btn" class="opt-run-btn" ${T?"disabled":""}>
            ${T?$("gopt.running"):$("gopt.run")}
          </button>
          ${T?`<button id="stop-btn" class="opt-stop-btn">${$("gopt.stop")}</button>`:""}
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!j&&!T&&b.length===0?`<p class="opt-hint">${$("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,jt();const g=k.querySelector("#scen-grid");for(const r of dt){const t=document.createElement("div");t.className="opt-scenario-card"+(r.id===O.id?" selected":""),t.innerHTML=`<strong>${$(r.labelKey)}</strong><span class="conv-desc">${$(r.descKey)}</span>`,t.addEventListener("click",()=>{T||(O=r,b=[],j=!1,P=!1,q=0,D=null,R())}),g.appendChild(t)}Nt(g,{label:$("gopt.molecule")});const a=k.querySelector("#algo-area");for(const r of pt){const t=document.createElement("div");t.className="gopt-algo-group",t.innerHTML=`<div class="gopt-algo-label">${r.label}</div><div class="gopt-algo-row">${r.items.map(m=>`<button class="gopt-algo-btn${m.id===N?" active":""}" data-algo="${m.id}">${m.name}</button>`).join("")}</div>`,a.appendChild(t)}for(const r of k.querySelectorAll(".gopt-algo-btn"))r.addEventListener("click",()=>{if(!T){N=r.dataset.algo;for(const t of k.querySelectorAll(".gopt-algo-btn"))t.classList.remove("active");r.classList.add("active")}});k.querySelector("#nav-theme").addEventListener("click",()=>{kt(),R()}),k.querySelector("#nav-lang").addEventListener("click",()=>{At(),R()});const s=k.querySelector("#theory-sel");s&&s.addEventListener("change",()=>{W=s.value}),k.querySelector("#run-btn").addEventListener("click",()=>{T||(X=+(k.querySelector("#max-iter")?.value??50),Rt())}),k.querySelector("#stop-btn")?.addEventListener("click",()=>{tt=!0}),b.length>0&&(ot(),Kt(),mt(),rt())}function Bt(g,a,s){const r=k.querySelector("#progress-area");if(!r)return;const t=`Step ${g} | Max|F| = ${a.toExponential(2)}`;r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,g/X*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${t}</div>`}function Kt(){const g=k.querySelector("#summary-area");if(!g||b.length===0)return;const a=b[0],s=b[b.length-1],r=P?"var(--color-accent)":"var(--color-error)",t=P?`✅ ${$("gopt.converged")}`:j?`⚠️ ${$("gopt.notConverged")}`:$("gopt.running"),m=pt.flatMap(p=>p.items).find(p=>p.id===N),x=(p,o)=>`<tr><td style="color:var(--color-text-dim)">${p}</td><td>${o}</td></tr>`,l=et(O.xyz).map(p=>p.atomicNumber),e=p=>{const o=[];for(let i=0;i<l.length;i++){const n=yt(l[i]),c=(p[3*i]*J).toFixed(6).padStart(11),u=(p[3*i+1]*J).toFixed(6).padStart(11),w=(p[3*i+2]*J).toFixed(6).padStart(11);o.push(`${n.padEnd(2)}${c}${u}${w}`)}return o.join(`
`)};g.innerHTML=`<div class="opt-summary"><h3 style="color:${r}">${t}</h3><table>
    ${x("Theory",Ft(W))}
    ${x($("gopt.algorithm"),m?.name??N)}
    ${x($("gopt.steps"),String(b.length))}
    ${x($("gopt.initEnergy"),a.energy.toFixed(8)+" Eh")}
    ${x($("gopt.finalEnergy"),s.energy.toFixed(8)+" Eh")}
    ${x($("gopt.energyChange"),(s.energy-a.energy).toFixed(8)+" Eh")}
    ${x($("gopt.maxForce"),s.maxForce.toExponential(4)+" Eh/bohr")}
    ${x($("gopt.threshold"),_.toExponential(1)+" Eh/bohr")}
    ${j?x($("gopt.time"),(gt/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Initial (Å)</div>
      <pre class="gopt-xyz-pre">${e(Array.from(a.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Final (Å)</div>
      <pre class="gopt-xyz-pre">${e(Array.from(s.coords))}</pre>
    </div>
  </div>
  </div>`}function mt(){const g=k.querySelector("#slider-area");if(!g||b.length<2)return;const a=b[q];g.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">Step ${q+1}/${b.length}</span>
      <input type="range" id="step-slider" min="0" max="${b.length-1}" value="${q}" step="1">
    </div>
    <div class="gopt-step-info">E = ${a.energy.toFixed(8)} Eh &nbsp; Max|F| = ${a.maxForce.toExponential(3)}</div>`,k.querySelector("#step-slider").addEventListener("input",s=>{q=+s.target.value,ot(),rt();const r=b[q];g.querySelector(".gopt-slider-label").textContent=`Step ${q+1}/${b.length}`,g.querySelector(".gopt-step-info").innerHTML=`E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}`})}function ot(){const g=k.querySelector("#graph-container");if(!g||b.length<1)return;const a=500,s=155,r={l:70,r:20,t:24,b:28},t=Et();function m(x,l,e,p){const o=e.length,i=1,n=Math.max(o,2);let c,u;if(p){const v=e.map(F=>Math.log10(Math.max(F,1e-15)));c=Math.min(...v),u=Math.max(...v),u-c<.5&&(c-=.25,u+=.25)}else{c=Math.min(...e),u=Math.max(...e);const v=(u-c)*.1||.001;c-=v,u+=v}const w=a-r.l-r.r,I=s-r.t-r.b,V=v=>r.l+(v-i)/(n-i)*w,S=v=>r.t+(1-(v-c)/(u-c))*I;let A=`<svg viewBox="0 0 ${a} ${s}" style="width:100%;max-width:${a}px;background:${t.surface};border-radius:6px;margin-bottom:4px;">`;A+=`<text x="${a/2}" y="14" text-anchor="middle" font-size="10" fill="${t.titleSvg}" font-weight="600">${x}</text>`,A+=`<line x1="${r.l}" y1="${r.t}" x2="${r.l}" y2="${s-r.b}" stroke="${t.grid}"/>`,A+=`<line x1="${r.l}" y1="${s-r.b}" x2="${a-r.r}" y2="${s-r.b}" stroke="${t.grid}"/>`,A+=`<text x="12" y="${s/2}" text-anchor="middle" font-size="7" fill="${t.dim}" transform="rotate(-90,12,${s/2})">${l}</text>`,A+=`<text x="${r.l+w/2}" y="${s-3}" text-anchor="middle" font-size="7" fill="${t.dim}">${$("gopt.xStep")}</text>`;for(let v=0;v<=4;v++){const F=c+(u-c)*v/4,C=S(F);A+=`<line x1="${r.l-3}" y1="${C}" x2="${a-r.r}" y2="${C}" stroke="${t.grid}" stroke-dasharray="2,3"/>`,A+=`<text x="${r.l-5}" y="${C+3}" text-anchor="end" font-size="6.5" fill="${t.dim}">${p?`1e${F.toFixed(1)}`:F.toPrecision(6)}</text>`}if(p){const v=S(Math.log10(_));v>=r.t&&v<=s-r.b&&(A+=`<line x1="${r.l}" y1="${v}" x2="${a-r.r}" y2="${v}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${a-r.r-2}" y="${v-3}" text-anchor="end" font-size="7" fill="#ef4444">threshold</text>`)}if(o>=1){const v=e.map((F,C)=>`${V(C+1).toFixed(1)},${S(p?Math.log10(Math.max(F,1e-15)):F).toFixed(1)}`);A+=`<polyline points="${v.join(" ")}" fill="none" stroke="${t.occupied}" stroke-width="1.5"/>`;for(let F=0;F<o;F++){const C=p?Math.log10(Math.max(e[F],1e-15)):e[F],B=F===q;A+=`<circle cx="${V(F+1).toFixed(1)}" cy="${S(C).toFixed(1)}" r="${B?5:2.5}" fill="${B?t.accent:t.occupied}" ${B?`stroke="${t.titleSvg}" stroke-width="1.5"`:""} />`}}return A+="</svg>",A}g.innerHTML=m($("gopt.graphEnergy"),$("gopt.yEnergy"),b.map(x=>x.energy),!1)+m($("gopt.graphGrad"),$("gopt.yForce"),b.map(x=>x.maxForce),!0)}function rt(){const g=k.querySelector("#mol-vis");if(!g||b.length===0)return;const a=b[q],s=et(O.xyz).map(r=>r.atomicNumber);D?D.update(a.coords,a.gradient,_):D=qt(g,s,a.coords,a.gradient,_)}St();zt();R();
