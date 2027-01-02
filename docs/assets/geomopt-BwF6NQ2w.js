import"./escapeHtml-CiLk01gp.js";import{p as ot}from"./parseXYZ-VAAom939.js";import{m as ut,l as ht,h as yt,d as bt,B as tt,n as vt}from"./ri-ChJ5EYmn.js";import{a as $t,H as wt,w as Ft,b as Mt,c as St}from"./theoryControls-DsKcrfpx.js";import{c as zt}from"./gradient-DfKNQ_JP.js";import{c as Ht,i as kt,r as At,t as $,a as Et,b as Nt,g as Ct}from"./nav-Bui8dndb.js";import{e as qt}from"./radioGroup-C7LT8iiA.js";import{c as Tt}from"./moleculeViewer3D-cpxN9qsw.js";function G(g){return`${g.length}
geomopt
${g.map(([r,n,a,o])=>`${r}  ${n.toFixed(6)}  ${a.toFixed(6)}  ${o.toFixed(6)}`).join(`
`)}`}const pt=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:G([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:G([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:G([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:G([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=95*Math.PI/180,n=1.05*Math.cos(r),a=1.05*Math.sin(r);return G([["N",0,0,0],["H",a,0,n],["H",-a*.5,a*Math.sqrt(3)/2,n],["H",-a*.5,-a*Math.sqrt(3)/2,n]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:G([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:G([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=100*Math.PI/180,n=Math.sin(r),a=Math.cos(r);return G([["C",0,0,0],["H",1.15*n,0,1.15*a],["H",-1.15*n*.5,1.15*n*Math.sqrt(3)/2,1.15*a],["H",-1.15*n*.5,-1.15*n*Math.sqrt(3)/2,1.15*a],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:G([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],gt=[{label:"Steepest Descent",items:[{id:"sd",name:"SD"}]},{label:"Conjugate Gradient",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"Quasi-Newton",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let D=pt[0],N="bfgs",b=[],q=!1,et=!1,O=!1,X=!1,mt=0,W=50,T=0,Q="HF";const P=45e-5;let K=null,st="auto";const lt=new Map;async function Gt(g){const r=lt.get(g);if(r)return r;const n=`/GANSU-Lite/basis/${g.toLowerCase()}.gbs`,a=yt.fromGBS(await(await fetch(n)).text());return lt.set(g,a),a}function ct(g,r,n){const a=3*n,o=[];for(let e=0;e<3;e++){const s=new Float64Array(a);for(let i=0;i<n;i++)s[3*i+e]=1;o.push(s)}let f=0,x=0,l=0;for(let e=0;e<n;e++)f+=r[3*e],x+=r[3*e+1],l+=r[3*e+2];f/=n,x/=n,l/=n;const t=[];for(let e=0;e<3;e++){const s=new Float64Array(a);for(let i=0;i<n;i++){const c=r[3*i]-f,u=r[3*i+1]-x,w=r[3*i+2]-l;e===0?(s[3*i+1]=-w,s[3*i+2]=u):e===1?(s[3*i]=w,s[3*i+2]=-c):(s[3*i]=-u,s[3*i+1]=c)}t.push(s)}const p=[];for(const e of[...o,...t]){const s=new Float64Array(e);for(const c of p){let u=0;for(let w=0;w<a;w++)u+=s[w]*c[w];for(let w=0;w<a;w++)s[w]-=u*c[w]}let i=0;for(let c=0;c<a;c++)i+=s[c]*s[c];if(i=Math.sqrt(i),i>1e-10){for(let c=0;c<a;c++)s[c]/=i;p.push(s)}}for(const e of p){let s=0;for(let i=0;i<a;i++)s+=g[i]*e[i];for(let i=0;i<a;i++)g[i]-=s*e[i]}}function It(g,r,n,a){const o=r.length;let f=0,x=0,l=0,t=0,p=0;for(let e=0;e<o;e++){const s=r[e]-n[e];f+=r[e]*r[e],x+=n[e]*n[e],l+=r[e]*s,t+=s*a[e],p+=r[e]*a[e]}if(x<1e-30)return 0;switch(g){case"cg-fr":return f/x;case"cg-pr":return Math.max(0,l/x);case"cg-hs":return t>1e-30?l/t:0;case"cg-dy":return t>1e-30?f/t:0;default:return 0}}function Lt(g,r,n,a,o){let f=0;for(let e=0;e<o;e++)f+=n[e]*a[e];if(g==="sr1"){const e=new Float64Array(o);for(let c=0;c<o;c++){let u=n[c];for(let w=0;w<o;w++)u-=r[c*o+w]*a[w];e[c]=u}let s=0;for(let c=0;c<o;c++)s+=e[c]*a[c];if(Math.abs(s)<1e-12*Math.sqrt(f>0?f:1))return r;const i=new Float64Array(r);for(let c=0;c<o;c++)for(let u=0;u<o;u++)i[c*o+u]+=e[c]*e[u]/s;return i}if(f<1e-14)return r;const x=1/f,l=new Float64Array(o);for(let e=0;e<o;e++){let s=0;for(let i=0;i<o;i++)s+=r[e*o+i]*a[i];l[e]=s}let t=0;for(let e=0;e<o;e++)t+=a[e]*l[e];const p=new Float64Array(o*o);if(g==="bfgs")for(let e=0;e<o;e++)for(let s=0;s<o;s++)p[e*o+s]=r[e*o+s]-x*(n[e]*l[s]+l[e]*n[s])+x*(x*t+1)*n[e]*n[s];else for(let e=0;e<o;e++)for(let s=0;s<o;s++)p[e*o+s]=r[e*o+s]-l[e]*l[s]/(t||1)+x*n[e]*n[s];return p}const L=[],Rt=6;function jt(g){const r=L.length;if(r<2)return null;const n=new Float64Array((r+1)*(r+1));for(let t=0;t<r;t++)for(let p=0;p<r;p++){let e=0;for(let s=0;s<g;s++)e+=L[t].grad[s]*L[p].grad[s];n[t*(r+1)+p]=e}for(let t=0;t<r;t++)n[r*(r+1)+t]=-1,n[t*(r+1)+r]=-1;n[r*(r+1)+r]=0;const a=new Float64Array(r+1);a[r]=-1;const o=r+1,f=new Float64Array(o*(o+1));for(let t=0;t<o;t++){for(let p=0;p<o;p++)f[t*(o+1)+p]=n[t*o+p];f[t*(o+1)+o]=a[t]}for(let t=0;t<o;t++){let p=t,e=Math.abs(f[t*(o+1)+t]);for(let i=t+1;i<o;i++){const c=Math.abs(f[i*(o+1)+t]);c>e&&(e=c,p=i)}if(e<1e-14)return null;if(p!==t)for(let i=0;i<=o;i++){const c=f[t*(o+1)+i];f[t*(o+1)+i]=f[p*(o+1)+i],f[p*(o+1)+i]=c}const s=f[t*(o+1)+t];for(let i=t;i<=o;i++)f[t*(o+1)+i]/=s;for(let i=0;i<o;i++){if(i===t)continue;const c=f[i*(o+1)+t];for(let u=t;u<=o;u++)f[i*(o+1)+u]-=c*f[t*(o+1)+u]}}const x=new Float64Array(r);for(let t=0;t<r;t++)x[t]=f[t*(o+1)+o];const l=new Float64Array(g);for(let t=0;t<r;t++)for(let p=0;p<g;p++)l[p]+=x[t]*L[t].coords[p];return l}function Y(){b=[],O=!1,X=!1,T=0}async function Bt(){Y(),q=!0,et=!1,L.length=0,I();const g=D,r=performance.now();await ut("/GANSU-Lite/"),st=vt()!=="js"?"wasm":"auto";const o=await Gt(g.basisName),f=ot(g.xyz),x=f.length,l=3*x;let t=new Float64Array(l);for(let S=0;S<x;S++)t[3*S]=f[S].coordinate.x,t[3*S+1]=f[S].coordinate.y,t[3*S+2]=f[S].coordinate.z;const p=f.map(S=>S.atomicNumber);let e=.3,s=null,i=null,c=null,u=!1;const w=N.startsWith("cg-"),R=N==="bfgs"||N==="dfp"||N==="sr1",_=N==="gdiis";for(let S=0;S<W&&!et;S++){const A=p.map((h,d)=>({atomicNumber:h,coordinate:{x:t[3*d],y:t[3*d+1],z:t[3*d+2]},atomIndex:d})),v=new ht(A,o,g.charge),F=await Mt(v,o,Q,"RHF"),C=await F.solve({eriBackend:st}),j=v.numAlphaSpins,xt=F.xcFunctional&&F.grid?{functional:F.xcFunctional,grid:F.grid}:void 0,M=zt(v.primitiveShells,v.atoms,v.cgtoNormalizationFactors,v.numBasis,j,F.density,F.coefficients,F.orbitalEnergies,void 0,xt).total;ct(M,t,x);let B=0,nt=0;for(let h=0;h<l;h++)B=Math.max(B,Math.abs(M[h])),nt+=M[h]*M[h];if(b.push({energy:C,maxForce:B,rmsForce:Math.sqrt(nt/l),coords:Array.from(t),gradient:Array.from(M)}),T=b.length-1,Dt(S+1,B),rt(),ft(),at(),B<P){X=!0;break}if(b.length>=2&&C>b[b.length-2].energy&&(!R||!u)){const h=b[b.length-2];for(let d=0;d<l;d++)t[d]=h.coords[d];e*=.5,i=null,await new Promise(d=>setTimeout(d,0));continue}let H=new Float64Array(l);if(N==="sd")for(let h=0;h<l;h++)H[h]=-M[h];else if(w){let h=0;s&&i&&(h=It(N,M,s,i));for(let m=0;m<l;m++)H[m]=-M[m]+h*(i?i[m]:0);let d=0;for(let m=0;m<l;m++)d+=H[m]*M[m];if(d>0)for(let m=0;m<l;m++)H[m]=-M[m]}else if(R){if(!c){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1}if(s&&b.length>=2){const d=b[b.length-2].coords,m=new Float64Array(l),y=new Float64Array(l);for(let z=0;z<l;z++)m[z]=t[z]-d[z],y[z]=M[z]-s[z];ct(m,t,x);let E=0,J=0,it=0;for(let z=0;z<l;z++)E+=m[z]*y[z],J+=y[z]*y[z],it+=m[z]*m[z];if(E>1e-14&&it>1e-20){if(!u&&J>1e-14){const z=E/J;for(let U=0;U<l;U++)c[U*l+U]=z;u=!0}c=Lt(N,c,m,y,l)}}for(let d=0;d<l;d++){let m=0;for(let y=0;y<l;y++)m+=c[d*l+y]*-M[y];H[d]=m}let h=0;for(let d=0;d<l;d++)h+=H[d]*M[d];if(h>0){c=new Float64Array(l*l);for(let d=0;d<l;d++)c[d*l+d]=1;u=!1;for(let d=0;d<l;d++)H[d]=-M[d]}}else if(_){L.push({coords:Float64Array.from(t),grad:Float64Array.from(M)}),L.length>Rt&&L.shift();const h=jt(l);if(h){for(let y=0;y<l;y++)H[y]=h[y]-t[y];const d=Math.sqrt(H.reduce((y,E)=>y+E*E,0));let m=0;for(let y=0;y<l;y++)m+=H[y]*M[y];if(d<1e-12||m>0)for(let y=0;y<l;y++)H[y]=-M[y];else{const y=new Float64Array(l);for(let E=0;E<l;E++)y[E]=t[E]+H[E];t=y,s=Float64Array.from(M),i=H,await new Promise(E=>setTimeout(E,0));continue}}else for(let d=0;d<l;d++)H[d]=-M[d]}const V=.5,Z=Math.sqrt(H.reduce((h,d)=>h+d*d,0));if(R&&u){const h=Z>V?V/Z:1,d=new Float64Array(l);for(let m=0;m<l;m++)d[m]=t[m]+h*H[m];t=d}else{const h=Math.min(e,V)/(Z||1),d=new Float64Array(l);for(let m=0;m<l;m++)d[m]=t[m]+h*H[m];t=d}(!R||!u)&&(e=Math.min(e*1.2,V)),s=Float64Array.from(M),i=H,await new Promise(h=>setTimeout(h,0))}mt=performance.now()-r,q=!1,O=!0,I()}let dt=!1;function Kt(){if(dt)return;dt=!0;const g=document.createElement("style");g.textContent=`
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
  `,document.head.appendChild(g)}const k=document.getElementById("app");function I(){K=null,k.innerHTML=`
    <div class="opt-page">
      ${At("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${$("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${$("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${$t("theory-sel",Q,"",wt)}
          </div>

          <div style="margin:6px 0 0;">
            <label style="font-size:0.72rem;">${$("gopt.maxIter")}
              <input type="number" id="max-iter" min="5" max="200" value="${W}" style="width:50px;margin-left:4px;">
            </label>
          </div>

          <button id="run-btn" class="opt-run-btn" ${q?"disabled":""}>
            ${q?$("gopt.running"):$("gopt.run")}
          </button>
          ${q?`<button id="stop-btn" class="opt-stop-btn">${$("gopt.stop")}</button>`:""}
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!O&&!q&&b.length===0?`<p class="opt-hint">${$("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,Kt();const g=k.querySelector("#scen-grid");for(const n of pt){const a=document.createElement("div");a.className="opt-scenario-card"+(n.id===D.id?" selected":""),a.innerHTML=`<strong>${$(n.labelKey)}</strong><span class="conv-desc">${$(n.descKey)}</span>`,a.addEventListener("click",()=>{q||(D=n,Y(),K=null,I())}),g.appendChild(a)}qt(g,{label:$("gopt.molecule")});const r=k.querySelector("#algo-area");for(const n of gt){const a=document.createElement("div");a.className="gopt-algo-group",a.innerHTML=`<div class="gopt-algo-label">${n.label}</div><div class="gopt-algo-row">${n.items.map(o=>`<button class="gopt-algo-btn${o.id===N?" active":""}" data-algo="${o.id}">${o.name}</button>`).join("")}</div>`,r.appendChild(a)}for(const n of k.querySelectorAll(".gopt-algo-btn"))n.addEventListener("click",()=>{q||(N=n.dataset.algo,Y(),I(),k.querySelector(`[data-algo="${N}"]`)?.focus())});k.querySelector("#nav-theme").addEventListener("click",()=>{Et(),I()}),k.querySelector("#nav-lang").addEventListener("click",()=>{Nt(),I()}),Ft(k,"theory-sel",q,n=>{Q=n,Y(),I()}),k.querySelector("#run-btn").addEventListener("click",()=>{q||(W=+(k.querySelector("#max-iter")?.value??50),Bt())}),k.querySelector("#stop-btn")?.addEventListener("click",()=>{et=!0}),b.length>0&&(rt(),Ot(),ft(),at())}function Dt(g,r,n){const a=k.querySelector("#progress-area");if(!a)return;const o=`Step ${g} | Max|F| = ${r.toExponential(2)}`;a.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,g/W*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${o}</div>`}function Ot(){const g=k.querySelector("#summary-area");if(!g||b.length===0)return;const r=b[0],n=b[b.length-1],a=X?"var(--color-accent)":"var(--color-error)",o=X?`✅ ${$("gopt.converged")}`:O?`⚠️ ${$("gopt.notConverged")}`:$("gopt.running"),f=gt.flatMap(p=>p.items).find(p=>p.id===N),x=(p,e)=>`<tr><td style="color:var(--color-text-dim)">${p}</td><td>${e}</td></tr>`,l=ot(D.xyz).map(p=>p.atomicNumber),t=p=>{const e=[];for(let s=0;s<l.length;s++){const i=bt(l[s]),c=(p[3*s]*tt).toFixed(6).padStart(11),u=(p[3*s+1]*tt).toFixed(6).padStart(11),w=(p[3*s+2]*tt).toFixed(6).padStart(11);e.push(`${i.padEnd(2)}${c}${u}${w}`)}return e.join(`
`)};g.innerHTML=`<div class="opt-summary"><h3 style="color:${a}">${o}</h3><table>
    ${x("Theory",St(Q))}
    ${x($("gopt.algorithm"),f?.name??N)}
    ${x($("gopt.steps"),String(b.length))}
    ${x($("gopt.initEnergy"),r.energy.toFixed(8)+" Eh")}
    ${x($("gopt.finalEnergy"),n.energy.toFixed(8)+" Eh")}
    ${x($("gopt.energyChange"),(n.energy-r.energy).toFixed(8)+" Eh")}
    ${x($("gopt.maxForce"),n.maxForce.toExponential(4)+" Eh/bohr")}
    ${x($("gopt.threshold"),P.toExponential(1)+" Eh/bohr")}
    ${O?x($("gopt.time"),(mt/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Initial (Å)</div>
      <pre class="gopt-xyz-pre">${t(Array.from(r.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Final (Å)</div>
      <pre class="gopt-xyz-pre">${t(Array.from(n.coords))}</pre>
    </div>
  </div>
  </div>`}function ft(){const g=k.querySelector("#slider-area");if(!g||b.length<2)return;const r=b[T];g.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">Step ${T+1}/${b.length}</span>
      <input type="range" id="step-slider" min="0" max="${b.length-1}" value="${T}" step="1">
    </div>
    <div class="gopt-step-info">E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}</div>`,k.querySelector("#step-slider").addEventListener("input",n=>{T=+n.target.value,rt(),at();const a=b[T];g.querySelector(".gopt-slider-label").textContent=`Step ${T+1}/${b.length}`,g.querySelector(".gopt-step-info").innerHTML=`E = ${a.energy.toFixed(8)} Eh &nbsp; Max|F| = ${a.maxForce.toExponential(3)}`})}function rt(){const g=k.querySelector("#graph-container");if(!g||b.length<1)return;const r=500,n=155,a={l:70,r:20,t:24,b:28},o=Ct();function f(x,l,t,p){const e=t.length,s=1,i=Math.max(e,2);let c,u;if(p){const v=t.map(F=>Math.log10(Math.max(F,1e-15)));c=Math.min(...v),u=Math.max(...v),u-c<.5&&(c-=.25,u+=.25)}else{c=Math.min(...t),u=Math.max(...t);const v=(u-c)*.1||.001;c-=v,u+=v}const w=r-a.l-a.r,R=n-a.t-a.b,_=v=>a.l+(v-s)/(i-s)*w,S=v=>a.t+(1-(v-c)/(u-c))*R;let A=`<svg viewBox="0 0 ${r} ${n}" style="width:100%;max-width:${r}px;background:${o.surface};border-radius:6px;margin-bottom:4px;">`;A+=`<text x="${r/2}" y="14" text-anchor="middle" font-size="10" fill="${o.titleSvg}" font-weight="600">${x}</text>`,A+=`<line x1="${a.l}" y1="${a.t}" x2="${a.l}" y2="${n-a.b}" stroke="${o.grid}"/>`,A+=`<line x1="${a.l}" y1="${n-a.b}" x2="${r-a.r}" y2="${n-a.b}" stroke="${o.grid}"/>`,A+=`<text x="12" y="${n/2}" text-anchor="middle" font-size="7" fill="${o.dim}" transform="rotate(-90,12,${n/2})">${l}</text>`,A+=`<text x="${a.l+w/2}" y="${n-3}" text-anchor="middle" font-size="7" fill="${o.dim}">${$("gopt.xStep")}</text>`;for(let v=0;v<=4;v++){const F=c+(u-c)*v/4,C=S(F);A+=`<line x1="${a.l-3}" y1="${C}" x2="${r-a.r}" y2="${C}" stroke="${o.grid}" stroke-dasharray="2,3"/>`,A+=`<text x="${a.l-5}" y="${C+3}" text-anchor="end" font-size="6.5" fill="${o.dim}">${p?`1e${F.toFixed(1)}`:F.toPrecision(6)}</text>`}if(p){const v=S(Math.log10(P));v>=a.t&&v<=n-a.b&&(A+=`<line x1="${a.l}" y1="${v}" x2="${r-a.r}" y2="${v}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${r-a.r-2}" y="${v-3}" text-anchor="end" font-size="7" fill="#ef4444">threshold</text>`)}if(e>=1){const v=t.map((F,C)=>`${_(C+1).toFixed(1)},${S(p?Math.log10(Math.max(F,1e-15)):F).toFixed(1)}`);A+=`<polyline points="${v.join(" ")}" fill="none" stroke="${o.occupied}" stroke-width="1.5"/>`;for(let F=0;F<e;F++){const C=p?Math.log10(Math.max(t[F],1e-15)):t[F],j=F===T;A+=`<circle cx="${_(F+1).toFixed(1)}" cy="${S(C).toFixed(1)}" r="${j?5:2.5}" fill="${j?o.accent:o.occupied}" ${j?`stroke="${o.titleSvg}" stroke-width="1.5"`:""} />`}}return A+="</svg>",A}g.innerHTML=f($("gopt.graphEnergy"),$("gopt.yEnergy"),b.map(x=>x.energy),!1)+f($("gopt.graphGrad"),$("gopt.yForce"),b.map(x=>x.maxForce),!0)}function at(){const g=k.querySelector("#mol-vis");if(!g||b.length===0)return;const r=b[T],n=ot(D.xyz).map(a=>a.atomicNumber);K?K.update(r.coords,r.gradient,P):K=Tt(g,n,r.coords,r.gradient,P)}Ht();kt();I();
