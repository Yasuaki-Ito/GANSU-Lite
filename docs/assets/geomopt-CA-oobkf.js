import"./escapeHtml-jWC1LhoW.js";import{p as tt}from"./parseXYZ-Bzols8Us.js";import{k as ft,h as xt,g as ut,c as ht,l as yt}from"./ri-1NSmChdR.js";import{a as bt,H as vt,b as $t,c as wt}from"./theoryControls-DDe_QWsK.js";import{c as Ft}from"./gradient-DAWceSYU.js";import{c as Mt,i as St,r as zt,t as $,a as Ht,b as kt,g as At}from"./nav-g_qXphP0.js";import{e as Et}from"./radioGroup-C7LT8iiA.js";import{c as Nt}from"./moleculeViewer3D-BmcWGI0X.js";function L(p){return`${p.length}
geomopt
${p.map(([a,s,r,e])=>`${a}  ${s.toFixed(6)}  ${r.toFixed(6)}  ${e.toFixed(6)}`).join(`
`)}`}const ct=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:L([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:L([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const a=95*Math.PI/180,s=1.05*Math.cos(a),r=1.05*Math.sin(a);return L([["N",0,0,0],["H",r,0,s],["H",-r*.5,r*Math.sqrt(3)/2,s],["H",-r*.5,-r*Math.sqrt(3)/2,s]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:L([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:L([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const a=100*Math.PI/180,s=Math.sin(a),r=Math.cos(a);return L([["C",0,0,0],["H",1.15*s,0,1.15*r],["H",-1.15*s*.5,1.15*s*Math.sqrt(3)/2,1.15*r],["H",-1.15*s*.5,-1.15*s*Math.sqrt(3)/2,1.15*r],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:L([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],dt=[{label:"Steepest Descent",items:[{id:"sd",name:"SD"}]},{label:"Conjugate Gradient",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"Quasi-Newton",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let O=ct[0],N="bfgs",b=[],T=!1,J=!1,K=!1,P=!1,pt=0,X=50,q=0,W="HF";const _=45e-5;let D=null,nt="auto";const it=new Map;async function qt(p){const a=it.get(p);if(a)return a;const s=`/GANSU-Lite/basis/${p.toLowerCase()}.gbs`,r=ut.fromGBS(await(await fetch(s)).text());return it.set(p,r),r}function st(p,a,s){const r=3*s,e=[];for(let t=0;t<3;t++){const i=new Float64Array(r);for(let n=0;n<s;n++)i[3*n+t]=1;e.push(i)}let g=0,x=0,l=0;for(let t=0;t<s;t++)g+=a[3*t],x+=a[3*t+1],l+=a[3*t+2];g/=s,x/=s,l/=s;const o=[];for(let t=0;t<3;t++){const i=new Float64Array(r);for(let n=0;n<s;n++){const c=a[3*n]-g,u=a[3*n+1]-x,w=a[3*n+2]-l;t===0?(i[3*n+1]=-w,i[3*n+2]=u):t===1?(i[3*n]=w,i[3*n+2]=-c):(i[3*n]=-u,i[3*n+1]=c)}o.push(i)}const m=[];for(const t of[...e,...o]){const i=new Float64Array(t);for(const c of m){let u=0;for(let w=0;w<r;w++)u+=i[w]*c[w];for(let w=0;w<r;w++)i[w]-=u*c[w]}let n=0;for(let c=0;c<r;c++)n+=i[c]*i[c];if(n=Math.sqrt(n),n>1e-10){for(let c=0;c<r;c++)i[c]/=n;m.push(i)}}for(const t of m){let i=0;for(let n=0;n<r;n++)i+=p[n]*t[n];for(let n=0;n<r;n++)p[n]-=i*t[n]}}function Ct(p,a,s,r){const e=a.length;let g=0,x=0,l=0,o=0,m=0;for(let t=0;t<e;t++){const i=a[t]-s[t];g+=a[t]*a[t],x+=s[t]*s[t],l+=a[t]*i,o+=i*r[t],m+=a[t]*r[t]}if(x<1e-30)return 0;switch(p){case"cg-fr":return g/x;case"cg-pr":return Math.max(0,l/x);case"cg-hs":return o>1e-30?l/o:0;case"cg-dy":return o>1e-30?g/o:0;default:return 0}}function Lt(p,a,s,r,e){let g=0;for(let t=0;t<e;t++)g+=s[t]*r[t];if(p==="sr1"){const t=new Float64Array(e);for(let c=0;c<e;c++){let u=s[c];for(let w=0;w<e;w++)u-=a[c*e+w]*r[w];t[c]=u}let i=0;for(let c=0;c<e;c++)i+=t[c]*r[c];if(Math.abs(i)<1e-12*Math.sqrt(g>0?g:1))return a;const n=new Float64Array(a);for(let c=0;c<e;c++)for(let u=0;u<e;u++)n[c*e+u]+=t[c]*t[u]/i;return n}if(g<1e-14)return a;const x=1/g,l=new Float64Array(e);for(let t=0;t<e;t++){let i=0;for(let n=0;n<e;n++)i+=a[t*e+n]*r[n];l[t]=i}let o=0;for(let t=0;t<e;t++)o+=r[t]*l[t];const m=new Float64Array(e*e);if(p==="bfgs")for(let t=0;t<e;t++)for(let i=0;i<e;i++)m[t*e+i]=a[t*e+i]-x*(s[t]*l[i]+l[t]*s[i])+x*(x*o+1)*s[t]*s[i];else for(let t=0;t<e;t++)for(let i=0;i<e;i++)m[t*e+i]=a[t*e+i]-l[t]*l[i]/(o||1)+x*s[t]*s[i];return m}const I=[],Tt=6;function Gt(p){const a=I.length;if(a<2)return null;const s=new Float64Array((a+1)*(a+1));for(let o=0;o<a;o++)for(let m=0;m<a;m++){let t=0;for(let i=0;i<p;i++)t+=I[o].grad[i]*I[m].grad[i];s[o*(a+1)+m]=t}for(let o=0;o<a;o++)s[a*(a+1)+o]=-1,s[o*(a+1)+a]=-1;s[a*(a+1)+a]=0;const r=new Float64Array(a+1);r[a]=-1;const e=a+1,g=new Float64Array(e*(e+1));for(let o=0;o<e;o++){for(let m=0;m<e;m++)g[o*(e+1)+m]=s[o*e+m];g[o*(e+1)+e]=r[o]}for(let o=0;o<e;o++){let m=o,t=Math.abs(g[o*(e+1)+o]);for(let n=o+1;n<e;n++){const c=Math.abs(g[n*(e+1)+o]);c>t&&(t=c,m=n)}if(t<1e-14)return null;if(m!==o)for(let n=0;n<=e;n++){const c=g[o*(e+1)+n];g[o*(e+1)+n]=g[m*(e+1)+n],g[m*(e+1)+n]=c}const i=g[o*(e+1)+o];for(let n=o;n<=e;n++)g[o*(e+1)+n]/=i;for(let n=0;n<e;n++){if(n===o)continue;const c=g[n*(e+1)+o];for(let u=o;u<=e;u++)g[n*(e+1)+u]-=c*g[o*(e+1)+u]}}const x=new Float64Array(a);for(let o=0;o<a;o++)x[o]=g[o*(e+1)+e];const l=new Float64Array(p);for(let o=0;o<a;o++)for(let m=0;m<p;m++)l[m]+=x[o]*I[o].coords[m];return l}async function It(){T=!0,J=!1,b=[],K=!1,P=!1,q=0,I.length=0,j();const p=O,a=performance.now();await ft("/GANSU-Lite/"),nt=yt()!=="js"?"wasm":"auto";const e=await qt(p.basisName),g=tt(p.xyz),x=g.length,l=3*x;let o=new Float64Array(l);for(let S=0;S<x;S++)o[3*S]=g[S].coordinate.x,o[3*S+1]=g[S].coordinate.y,o[3*S+2]=g[S].coordinate.z;const m=g.map(S=>S.atomicNumber);let t=.3,i=null,n=null,c=null,u=!1;const w=N.startsWith("cg-"),G=N==="bfgs"||N==="dfp"||N==="sr1",V=N==="gdiis";for(let S=0;S<X&&!J;S++){const A=m.map((h,d)=>({atomicNumber:h,coordinate:{x:o[3*d],y:o[3*d+1],z:o[3*d+2]},atomIndex:d})),v=new xt(A,e,p.charge),F=await $t(v,e,W,"RHF"),C=await F.solve({eriBackend:nt}),R=v.numAlphaSpins,mt=F.xcFunctional&&F.grid?{functional:F.xcFunctional,grid:F.grid}:void 0,M=Ft(v.primitiveShells,v.atoms,v.cgtoNormalizationFactors,v.numBasis,R,F.density,F.coefficients,F.orbitalEnergies,void 0,mt).total;st(M,o,x);let B=0,rt=0;for(let h=0;h<l;h++)B=Math.max(B,Math.abs(M[h])),rt+=M[h]*M[h];if(b.push({energy:C,maxForce:B,rmsForce:Math.sqrt(rt/l),coords:Array.from(o),gradient:Array.from(M)}),q=b.length-1,Kt(S+1,B),et(),gt(),ot(),B<_){P=!0;break}if(b.length>=2&&C>b[b.length-2].energy&&(!G||!u)){const h=b[b.length-2];for(let d=0;d<l;d++)o[d]=h.coords[d];t*=.5,n=null,await new Promise(d=>setTimeout(d,0));continue}let H=new Float64Array(l);if(N==="sd")for(let h=0;h<l;h++)H[h]=-M[h];else if(w){let h=0;i&&n&&(h=Ct(N,M,i,n));for(let f=0;f<l;f++)H[f]=-M[f]+h*(n?n[f]:0);let d=0;for(let f=0;f<l;f++)d+=H[f]*M[f];if(d>0)for(let f=0;f<l;f++)H[f]=-M[f]}else if(G){if(!c){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1}if(i&&b.length>=2){const d=b[b.length-2].coords,f=new Float64Array(l),y=new Float64Array(l);for(let z=0;z<l;z++)f[z]=o[z]-d[z],y[z]=M[z]-i[z];st(f,o,x);let E=0,Z=0,at=0;for(let z=0;z<l;z++)E+=f[z]*y[z],Z+=y[z]*y[z],at+=f[z]*f[z];if(E>1e-14&&at>1e-20){if(!u&&Z>1e-14){const z=E/Z;for(let Y=0;Y<l;Y++)c[Y*l+Y]=z;u=!0}c=Lt(N,c,f,y,l)}}for(let d=0;d<l;d++){let f=0;for(let y=0;y<l;y++)f+=c[d*l+y]*-M[y];H[d]=f}let h=0;for(let d=0;d<l;d++)h+=H[d]*M[d];if(h>0){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1;u=!1;for(let d=0;d<l;d++)H[d]=-M[d]}}else if(V){I.push({coords:Float64Array.from(o),grad:Float64Array.from(M)}),I.length>Tt&&I.shift();const h=Gt(l);if(h){for(let y=0;y<l;y++)H[y]=h[y]-o[y];const d=Math.sqrt(H.reduce((y,E)=>y+E*E,0));let f=0;for(let y=0;y<l;y++)f+=H[y]*M[y];if(d<1e-12||f>0)for(let y=0;y<l;y++)H[y]=-M[y];else{const y=new Float64Array(l);for(let E=0;E<l;E++)y[E]=o[E]+H[E];o=y,i=Float64Array.from(M),n=H,await new Promise(E=>setTimeout(E,0));continue}}else for(let d=0;d<l;d++)H[d]=-M[d]}const U=.5,Q=Math.sqrt(H.reduce((h,d)=>h+d*d,0));if(G&&u){const h=Q>U?U/Q:1,d=new Float64Array(l);for(let f=0;f<l;f++)d[f]=o[f]+h*H[f];o=d}else{const h=Math.min(t,U)/(Q||1),d=new Float64Array(l);for(let f=0;f<l;f++)d[f]=o[f]+h*H[f];o=d}(!G||!u)&&(t=Math.min(t*1.2,U)),i=Float64Array.from(M),n=H,await new Promise(h=>setTimeout(h,0))}pt=performance.now()-a,T=!1,K=!0,j()}let lt=!1;function jt(){if(lt)return;lt=!0;const p=document.createElement("style");p.textContent=`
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
  `,document.head.appendChild(p)}const k=document.getElementById("app");function j(){D=null,k.innerHTML=`
    <div class="opt-page">
      ${zt("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${$("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${bt("theory-sel",W,"",vt)}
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
            ${!K&&!T&&b.length===0?`<p class="opt-hint">${$("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,jt();const p=k.querySelector("#scen-grid");for(const r of ct){const e=document.createElement("div");e.className="opt-scenario-card"+(r.id===O.id?" selected":""),e.innerHTML=`<strong>${$(r.labelKey)}</strong><span class="conv-desc">${$(r.descKey)}</span>`,e.addEventListener("click",()=>{T||(O=r,b=[],K=!1,P=!1,q=0,D=null,j())}),p.appendChild(e)}Et(p,{label:$("gopt.molecule")});const a=k.querySelector("#algo-area");for(const r of dt){const e=document.createElement("div");e.className="gopt-algo-group",e.innerHTML=`<div class="gopt-algo-label">${r.label}</div><div class="gopt-algo-row">${r.items.map(g=>`<button class="gopt-algo-btn${g.id===N?" active":""}" data-algo="${g.id}">${g.name}</button>`).join("")}</div>`,a.appendChild(e)}for(const r of k.querySelectorAll(".gopt-algo-btn"))r.addEventListener("click",()=>{if(!T){N=r.dataset.algo;for(const e of k.querySelectorAll(".gopt-algo-btn"))e.classList.remove("active");r.classList.add("active")}});k.querySelector("#nav-theme").addEventListener("click",()=>{Ht(),j()}),k.querySelector("#nav-lang").addEventListener("click",()=>{kt(),j()});const s=k.querySelector("#theory-sel");s&&s.addEventListener("change",()=>{W=s.value}),k.querySelector("#run-btn").addEventListener("click",()=>{T||(X=+(k.querySelector("#max-iter")?.value??50),It())}),k.querySelector("#stop-btn")?.addEventListener("click",()=>{J=!0}),b.length>0&&(et(),Rt(),gt(),ot())}function Kt(p,a,s){const r=k.querySelector("#progress-area");if(!r)return;const e=`Step ${p} | Max|F| = ${a.toExponential(2)}`;r.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,p/X*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${e}</div>`}function Rt(){const p=k.querySelector("#summary-area");if(!p||b.length===0)return;const a=b[0],s=b[b.length-1],r=P?"var(--color-accent)":"var(--color-error)",e=P?`✅ ${$("gopt.converged")}`:K?`⚠️ ${$("gopt.notConverged")}`:$("gopt.running"),g=dt.flatMap(t=>t.items).find(t=>t.id===N),x=(t,i)=>`<tr><td style="color:var(--color-text-dim)">${t}</td><td>${i}</td></tr>`,l=.529177210903,o=tt(O.xyz).map(t=>t.atomicNumber),m=t=>{const i=[];for(let n=0;n<o.length;n++){const c=ht(o[n]),u=(t[3*n]*l).toFixed(6).padStart(11),w=(t[3*n+1]*l).toFixed(6).padStart(11),G=(t[3*n+2]*l).toFixed(6).padStart(11);i.push(`${c.padEnd(2)}${u}${w}${G}`)}return i.join(`
`)};p.innerHTML=`<div class="opt-summary"><h3 style="color:${r}">${e}</h3><table>
    ${x("Theory",wt(W))}
    ${x($("gopt.algorithm"),g?.name??N)}
    ${x($("gopt.steps"),String(b.length))}
    ${x($("gopt.initEnergy"),a.energy.toFixed(8)+" Eh")}
    ${x($("gopt.finalEnergy"),s.energy.toFixed(8)+" Eh")}
    ${x($("gopt.energyChange"),(s.energy-a.energy).toFixed(8)+" Eh")}
    ${x($("gopt.maxForce"),s.maxForce.toExponential(4)+" Eh/bohr")}
    ${x($("gopt.threshold"),_.toExponential(1)+" Eh/bohr")}
    ${K?x($("gopt.time"),(pt/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Initial (Å)</div>
      <pre class="gopt-xyz-pre">${m(Array.from(a.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Final (Å)</div>
      <pre class="gopt-xyz-pre">${m(Array.from(s.coords))}</pre>
    </div>
  </div>
  </div>`}function gt(){const p=k.querySelector("#slider-area");if(!p||b.length<2)return;const a=b[q];p.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">Step ${q+1}/${b.length}</span>
      <input type="range" id="step-slider" min="0" max="${b.length-1}" value="${q}" step="1">
    </div>
    <div class="gopt-step-info">E = ${a.energy.toFixed(8)} Eh &nbsp; Max|F| = ${a.maxForce.toExponential(3)}</div>`,k.querySelector("#step-slider").addEventListener("input",s=>{q=+s.target.value,et(),ot();const r=b[q];p.querySelector(".gopt-slider-label").textContent=`Step ${q+1}/${b.length}`,p.querySelector(".gopt-step-info").innerHTML=`E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}`})}function et(){const p=k.querySelector("#graph-container");if(!p||b.length<1)return;const a=500,s=155,r={l:70,r:20,t:24,b:28},e=At();function g(x,l,o,m){const t=o.length,i=1,n=Math.max(t,2);let c,u;if(m){const v=o.map(F=>Math.log10(Math.max(F,1e-15)));c=Math.min(...v),u=Math.max(...v),u-c<.5&&(c-=.25,u+=.25)}else{c=Math.min(...o),u=Math.max(...o);const v=(u-c)*.1||.001;c-=v,u+=v}const w=a-r.l-r.r,G=s-r.t-r.b,V=v=>r.l+(v-i)/(n-i)*w,S=v=>r.t+(1-(v-c)/(u-c))*G;let A=`<svg viewBox="0 0 ${a} ${s}" style="width:100%;max-width:${a}px;background:${e.surface};border-radius:6px;margin-bottom:4px;">`;A+=`<text x="${a/2}" y="14" text-anchor="middle" font-size="10" fill="${e.titleSvg}" font-weight="600">${x}</text>`,A+=`<line x1="${r.l}" y1="${r.t}" x2="${r.l}" y2="${s-r.b}" stroke="${e.grid}"/>`,A+=`<line x1="${r.l}" y1="${s-r.b}" x2="${a-r.r}" y2="${s-r.b}" stroke="${e.grid}"/>`,A+=`<text x="12" y="${s/2}" text-anchor="middle" font-size="7" fill="${e.dim}" transform="rotate(-90,12,${s/2})">${l}</text>`,A+=`<text x="${r.l+w/2}" y="${s-3}" text-anchor="middle" font-size="7" fill="${e.dim}">${$("gopt.xStep")}</text>`;for(let v=0;v<=4;v++){const F=c+(u-c)*v/4,C=S(F);A+=`<line x1="${r.l-3}" y1="${C}" x2="${a-r.r}" y2="${C}" stroke="${e.grid}" stroke-dasharray="2,3"/>`,A+=`<text x="${r.l-5}" y="${C+3}" text-anchor="end" font-size="6.5" fill="${e.dim}">${m?`1e${F.toFixed(1)}`:F.toPrecision(6)}</text>`}if(m){const v=S(Math.log10(_));v>=r.t&&v<=s-r.b&&(A+=`<line x1="${r.l}" y1="${v}" x2="${a-r.r}" y2="${v}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${a-r.r-2}" y="${v-3}" text-anchor="end" font-size="7" fill="#ef4444">threshold</text>`)}if(t>=1){const v=o.map((F,C)=>`${V(C+1).toFixed(1)},${S(m?Math.log10(Math.max(F,1e-15)):F).toFixed(1)}`);A+=`<polyline points="${v.join(" ")}" fill="none" stroke="${e.occupied}" stroke-width="1.5"/>`;for(let F=0;F<t;F++){const C=m?Math.log10(Math.max(o[F],1e-15)):o[F],R=F===q;A+=`<circle cx="${V(F+1).toFixed(1)}" cy="${S(C).toFixed(1)}" r="${R?5:2.5}" fill="${R?e.accent:e.occupied}" ${R?`stroke="${e.titleSvg}" stroke-width="1.5"`:""} />`}}return A+="</svg>",A}p.innerHTML=g($("gopt.graphEnergy"),$("gopt.yEnergy"),b.map(x=>x.energy),!1)+g($("gopt.graphGrad"),$("gopt.yForce"),b.map(x=>x.maxForce),!0)}function ot(){const p=k.querySelector("#mol-vis");if(!p||b.length===0)return;const a=b[q],s=tt(O.xyz).map(r=>r.atomicNumber);D?D.update(a.coords,a.gradient,_):D=Nt(p,s,a.coords,a.gradient,_)}Mt();St();j();
