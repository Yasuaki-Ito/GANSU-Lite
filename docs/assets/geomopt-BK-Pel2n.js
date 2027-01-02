import"./escapeHtml-C3X9h4FT.js";import{p as J}from"./parseXYZ-DPWAdxKf.js";import{g as de,B as Z}from"./hessian-BHlibVLg.js";import{a as pe,H as ge,w as me,P as fe,C as xe,b as he}from"./pageCalculator-BJFXHSDI.js";import{d as ue,i as ye,r as be,t as y,f as re,a as ve,b as $e,g as we,c as U}from"./nav-s-bM2BaM.js";import{c as Fe}from"./moleculeViewer3D-QzuAab1k.js";function q(g){return`${g.length}
geomopt
${g.map(([r,a,o,e])=>`${r}  ${a.toFixed(6)}  ${o.toFixed(6)}  ${e.toFixed(6)}`).join(`
`)}`}const ie=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:q([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:q([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=95*Math.PI/180,a=1.05*Math.cos(r),o=1.05*Math.sin(r);return q([["N",0,0,0],["H",o,0,a],["H",-o*.5,o*Math.sqrt(3)/2,a],["H",-o*.5,-o*Math.sqrt(3)/2,a]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:q([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=100*Math.PI/180,a=Math.sin(r),o=Math.cos(r);return q([["C",0,0,0],["H",1.15*a,0,1.15*o],["H",-1.15*a*.5,1.15*a*Math.sqrt(3)/2,1.15*o],["H",-1.15*a*.5,-1.15*a*Math.sqrt(3)/2,1.15*o],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:q([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],le=[{label:"gopt.groupSD",items:[{id:"sd",name:"SD"}]},{label:"gopt.groupCG",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"gopt.groupQN",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let j=ie[0],E="bfgs",$=[],N=!1,Q=!1,R=!1,P=!1,se=0,V=50,C=0,Y="HF";const B=45e-5;let K=null;const W=new fe;function ae(g,r,a){const o=3*a,e=[];for(let t=0;t<3;t++){const i=new Float64Array(o);for(let l=0;l<a;l++)i[3*l+t]=1;e.push(i)}let p=0,h=0,w=0;for(let t=0;t<a;t++)p+=r[3*t],h+=r[3*t+1],w+=r[3*t+2];p/=a,h/=a,w/=a;const n=[];for(let t=0;t<3;t++){const i=new Float64Array(o);for(let l=0;l<a;l++){const d=r[3*l]-p,b=r[3*l+1]-h,f=r[3*l+2]-w;t===0?(i[3*l+1]=-f,i[3*l+2]=b):t===1?(i[3*l]=f,i[3*l+2]=-d):(i[3*l]=-b,i[3*l+1]=d)}n.push(i)}const c=[];for(const t of[...e,...n]){const i=new Float64Array(t);for(const d of c){let b=0;for(let f=0;f<o;f++)b+=i[f]*d[f];for(let f=0;f<o;f++)i[f]-=b*d[f]}let l=0;for(let d=0;d<o;d++)l+=i[d]*i[d];if(l=Math.sqrt(l),l>1e-10){for(let d=0;d<o;d++)i[d]/=l;c.push(i)}}for(const t of c){let i=0;for(let l=0;l<o;l++)i+=g[l]*t[l];for(let l=0;l<o;l++)g[l]-=i*t[l]}}function Me(g,r,a,o){const e=r.length;let p=0,h=0,w=0,n=0,c=0;for(let t=0;t<e;t++){const i=r[t]-a[t];p+=r[t]*r[t],h+=a[t]*a[t],w+=r[t]*i,n+=i*o[t],c+=r[t]*o[t]}if(h<1e-30)return 0;switch(g){case"cg-fr":return p/h;case"cg-pr":return Math.max(0,w/h);case"cg-hs":return n>1e-30?w/n:0;case"cg-dy":return n>1e-30?p/n:0;default:return 0}}function ze(g,r,a,o,e){let p=0;for(let t=0;t<e;t++)p+=a[t]*o[t];if(g==="sr1"){const t=new Float64Array(e);for(let d=0;d<e;d++){let b=a[d];for(let f=0;f<e;f++)b-=r[d*e+f]*o[f];t[d]=b}let i=0;for(let d=0;d<e;d++)i+=t[d]*o[d];if(Math.abs(i)<1e-12*Math.sqrt(p>0?p:1))return r;const l=new Float64Array(r);for(let d=0;d<e;d++)for(let b=0;b<e;b++)l[d*e+b]+=t[d]*t[b]/i;return l}if(p<1e-14)return r;const h=1/p,w=new Float64Array(e);for(let t=0;t<e;t++){let i=0;for(let l=0;l<e;l++)i+=r[t*e+l]*o[l];w[t]=i}let n=0;for(let t=0;t<e;t++)n+=o[t]*w[t];const c=new Float64Array(e*e);if(g==="bfgs")for(let t=0;t<e;t++)for(let i=0;i<e;i++)c[t*e+i]=r[t*e+i]-h*(a[t]*w[i]+w[t]*a[i])+h*(h*n+1)*a[t]*a[i];else for(let t=0;t<e;t++)for(let i=0;i<e;i++)c[t*e+i]=r[t*e+i]-w[t]*w[i]/(n||1)+h*a[t]*a[i];return c}const I=[],He=6;function Se(g){const r=I.length;if(r<2)return null;const a=new Float64Array((r+1)*(r+1));for(let n=0;n<r;n++)for(let c=0;c<r;c++){let t=0;for(let i=0;i<g;i++)t+=I[n].grad[i]*I[c].grad[i];a[n*(r+1)+c]=t}for(let n=0;n<r;n++)a[r*(r+1)+n]=-1,a[n*(r+1)+r]=-1;a[r*(r+1)+r]=0;const o=new Float64Array(r+1);o[r]=-1;const e=r+1,p=new Float64Array(e*(e+1));for(let n=0;n<e;n++){for(let c=0;c<e;c++)p[n*(e+1)+c]=a[n*e+c];p[n*(e+1)+e]=o[n]}for(let n=0;n<e;n++){let c=n,t=Math.abs(p[n*(e+1)+n]);for(let l=n+1;l<e;l++){const d=Math.abs(p[l*(e+1)+n]);d>t&&(t=d,c=l)}if(t<1e-14)return null;if(c!==n)for(let l=0;l<=e;l++){const d=p[n*(e+1)+l];p[n*(e+1)+l]=p[c*(e+1)+l],p[c*(e+1)+l]=d}const i=p[n*(e+1)+n];for(let l=n;l<=e;l++)p[n*(e+1)+l]/=i;for(let l=0;l<e;l++){if(l===n)continue;const d=p[l*(e+1)+n];for(let b=n;b<=e;b++)p[l*(e+1)+b]-=d*p[n*(e+1)+b]}}const h=new Float64Array(r);for(let n=0;n<r;n++)h[n]=p[n*(e+1)+e];const w=new Float64Array(g);for(let n=0;n<r;n++)for(let c=0;c<g;c++)w[c]+=h[n]*I[n].coords[c];return w}function O(){$=[],R=!1,P=!1,C=0}async function ke(){O(),N=!0,Q=!1,W.begin(),I.length=0,T();const g=j,r=performance.now(),a=J(g.xyz),o=a.length,e=3*o;let p=new Float64Array(e);for(let f=0;f<o;f++)p[3*f]=a[f].coordinate.x,p[3*f+1]=a[f].coordinate.y,p[3*f+2]=a[f].coordinate.z;const h=a.map(f=>f.atomicNumber);let w=.3,n=null,c=null,t=null,i=!1;const l=E.startsWith("cg-"),d=E==="bfgs"||E==="dfp"||E==="sr1",b=E==="gdiis";for(let f=0;f<V&&!Q;f++){const X=h.map((x,s)=>({atomicNumber:x,coordinate:{x:p[3*s],y:p[3*s+1],z:p[3*s+2]},atomIndex:s}));let L,F;try{const x=await W.scf({basis:g.basisName,atoms:X,charge:g.charge,multiplicity:1,theory:Y,gradient:!0});L=x.energy,F=x.gradient}catch(x){x instanceof xe||console.error("Geometry optimization error:",x);break}ae(F,p,o);let H=0,M=0;for(let x=0;x<e;x++)H=Math.max(H,Math.abs(F[x])),M+=F[x]*F[x];if($.push({energy:L,maxForce:H,rmsForce:Math.sqrt(M/e),coords:Array.from(p),gradient:Array.from(F)}),C=$.length-1,Ae(f+1,H),ee(),ce(),te(),H<B){P=!0;break}if($.length>=2&&L>$[$.length-2].energy&&(!d||!i)){const x=$[$.length-2];for(let s=0;s<e;s++)p[s]=x.coords[s];w*=.5,c=null,await new Promise(s=>setTimeout(s,0));continue}let u=new Float64Array(e);if(E==="sd")for(let x=0;x<e;x++)u[x]=-F[x];else if(l){let x=0;n&&c&&(x=Me(E,F,n,c));for(let m=0;m<e;m++)u[m]=-F[m]+x*(c?c[m]:0);let s=0;for(let m=0;m<e;m++)s+=u[m]*F[m];if(s>0)for(let m=0;m<e;m++)u[m]=-F[m]}else if(d){if(!t){t=new Float64Array(e*e);for(let s=0;s<e;s++)t[s*e+s]=1}if(n&&$.length>=2){const s=$[$.length-2].coords,m=new Float64Array(e),v=new Float64Array(e);for(let z=0;z<e;z++)m[z]=p[z]-s[z],v[z]=F[z]-n[z];ae(m,p,o);let k=0,_=0,oe=0;for(let z=0;z<e;z++)k+=m[z]*v[z],_+=v[z]*v[z],oe+=m[z]*m[z];if(k>1e-14&&oe>1e-20){if(!i&&_>1e-14){const z=k/_;for(let D=0;D<e;D++)t[D*e+D]=z;i=!0}t=ze(E,t,m,v,e)}}for(let s=0;s<e;s++){let m=0;for(let v=0;v<e;v++)m+=t[s*e+v]*-F[v];u[s]=m}let x=0;for(let s=0;s<e;s++)x+=u[s]*F[s];if(x>0){t=new Float64Array(e*e);for(let s=0;s<e;s++)t[s*e+s]=1;i=!1;for(let s=0;s<e;s++)u[s]=-F[s]}}else if(b){I.push({coords:Float64Array.from(p),grad:Float64Array.from(F)}),I.length>He&&I.shift();const x=Se(e);if(x){for(let v=0;v<e;v++)u[v]=x[v]-p[v];const s=Math.sqrt(u.reduce((v,k)=>v+k*k,0));let m=0;for(let v=0;v<e;v++)m+=u[v]*F[v];if(s<1e-12||m>0)for(let v=0;v<e;v++)u[v]=-F[v];else{const v=new Float64Array(e);for(let k=0;k<e;k++)v[k]=p[k]+u[k];p=v,n=Float64Array.from(F),c=u,await new Promise(k=>setTimeout(k,0));continue}}else for(let s=0;s<e;s++)u[s]=-F[s]}const A=.5,G=Math.sqrt(u.reduce((x,s)=>x+s*s,0));if(d&&i){const x=G>A?A/G:1,s=new Float64Array(e);for(let m=0;m<e;m++)s[m]=p[m]+x*u[m];p=s}else{const x=Math.min(w,A)/(G||1),s=new Float64Array(e);for(let m=0;m<e;m++)s[m]=p[m]+x*u[m];p=s}(!d||!i)&&(w=Math.min(w*1.2,A)),n=Float64Array.from(F),c=u,await new Promise(x=>setTimeout(x,0))}se=performance.now()-r,N=!1,R=!0,T()}let ne=!1;function Ee(){if(ne)return;ne=!0;const g=document.createElement("style");g.textContent=`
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
  `,document.head.appendChild(g)}const S=document.getElementById("app");function T(){K=null,S.innerHTML=`
    <div class="opt-page">
      ${be("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${y("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${y("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${y("common.theory")}:</label>${pe("theory-sel",Y,"",ge)}
          </div>

          <div style="margin:6px 0 0;">
            <label style="font-size:0.72rem;">${y("gopt.maxIter")}
              <input type="number" id="max-iter" min="5" max="200" value="${V}" style="width:50px;margin-left:4px;">
            </label>
          </div>

          <button id="run-btn" class="opt-run-btn" ${N?"disabled":""}>
            ${N?y("gopt.running"):y("gopt.run")}
          </button>
          ${N?`<button id="stop-btn" class="opt-stop-btn">${y("gopt.stop")}</button>`:""}
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!R&&!N&&$.length===0?`<p class="opt-hint">${y("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,Ee();const g=S.querySelector("#scen-grid");for(const a of ie){const o=document.createElement("div");o.className="opt-scenario-card"+(a.id===j.id?" selected":""),o.innerHTML=`<strong>${y(a.labelKey)}</strong><span class="conv-desc">${y(a.descKey)}</span>`,o.addEventListener("click",()=>{N||(j=a,O(),K=null,T())}),g.appendChild(o)}re(g,{label:y("gopt.molecule")});const r=S.querySelector("#algo-area");for(const a of le){const o=document.createElement("div");o.className="gopt-algo-group",o.innerHTML=`<div class="gopt-algo-label">${y(a.label)}</div><div class="gopt-algo-row">${a.items.map(e=>`<button class="gopt-algo-btn${e.id===E?" active":""}" data-algo="${e.id}">${e.name}</button>`).join("")}</div>`,r.appendChild(o)}re(r,{label:y("gopt.algorithm"),itemSelector:".gopt-algo-btn",selectedClass:"active"});for(const a of S.querySelectorAll(".gopt-algo-btn"))a.addEventListener("click",()=>{N||(E=a.dataset.algo,O(),T(),S.querySelector(`[data-algo="${E}"]`)?.focus())});S.querySelector("#nav-theme").addEventListener("click",()=>{ve(),T()}),S.querySelector("#nav-lang").addEventListener("click",()=>{$e(),T()}),me(S,"theory-sel",N,a=>{Y=a,O(),T()}),S.querySelector("#run-btn").addEventListener("click",()=>{N||(V=+(S.querySelector("#max-iter")?.value??50),ke())}),S.querySelector("#stop-btn")?.addEventListener("click",()=>{Q=!0,W.stop()}),$.length>0&&(ee(),Ne(),ce(),te())}function Ae(g,r,a){const o=S.querySelector("#progress-area");if(!o)return;const e=U("gopt.stepForce",{n:g,f:r.toExponential(2)});o.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,g/V*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${e}</div>`}function Ne(){const g=S.querySelector("#summary-area");if(!g||$.length===0)return;const r=$[0],a=$[$.length-1],o=P?"var(--color-accent)":"var(--color-error)",e=P?`✅ ${y("gopt.converged")}`:R?`⚠️ ${y("gopt.notConverged")}`:y("gopt.running"),p=le.flatMap(c=>c.items).find(c=>c.id===E),h=(c,t)=>`<tr><td style="color:var(--color-text-dim)">${c}</td><td>${t}</td></tr>`,w=J(j.xyz).map(c=>c.atomicNumber),n=c=>{const t=[];for(let i=0;i<w.length;i++){const l=de(w[i]),d=(c[3*i]*Z).toFixed(6).padStart(11),b=(c[3*i+1]*Z).toFixed(6).padStart(11),f=(c[3*i+2]*Z).toFixed(6).padStart(11);t.push(`${l.padEnd(2)}${d}${b}${f}`)}return t.join(`
`)};g.innerHTML=`<div class="opt-summary"><h3 style="color:${o}">${e}</h3><table>
    ${h(y("common.theory"),he(Y))}
    ${h(y("gopt.algorithm"),p?.name??E)}
    ${h(y("gopt.steps"),String($.length))}
    ${h(y("gopt.initEnergy"),r.energy.toFixed(8)+" Eh")}
    ${h(y("gopt.finalEnergy"),a.energy.toFixed(8)+" Eh")}
    ${h(y("gopt.energyChange"),(a.energy-r.energy).toFixed(8)+" Eh")}
    ${h(y("gopt.maxForce"),a.maxForce.toExponential(4)+" Eh/bohr")}
    ${h(y("gopt.threshold"),B.toExponential(1)+" Eh/bohr")}
    ${R?h(y("gopt.time"),(se/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">${y("gopt.initialXYZ")}</div>
      <pre class="gopt-xyz-pre">${n(Array.from(r.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">${y("gopt.finalXYZ")}</div>
      <pre class="gopt-xyz-pre">${n(Array.from(a.coords))}</pre>
    </div>
  </div>
  </div>`}function ce(){const g=S.querySelector("#slider-area");if(!g||$.length<2)return;const r=$[C];g.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">${U("gopt.stepOf",{n:C+1,m:$.length})}</span>
      <input type="range" id="step-slider" aria-label="${y("gopt.xStep")}" min="0" max="${$.length-1}" value="${C}" step="1">
    </div>
    <div class="gopt-step-info">E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}</div>`,S.querySelector("#step-slider").addEventListener("input",a=>{C=+a.target.value,ee(),te();const o=$[C];g.querySelector(".gopt-slider-label").textContent=U("gopt.stepOf",{n:C+1,m:$.length}),g.querySelector(".gopt-step-info").innerHTML=`E = ${o.energy.toFixed(8)} Eh &nbsp; Max|F| = ${o.maxForce.toExponential(3)}`})}function ee(){const g=S.querySelector("#graph-container");if(!g||$.length<1)return;const r=500,a=155,o={l:70,r:20,t:24,b:28},e=we();function p(h,w,n,c){const t=n.length,i=1,l=Math.max(t,2);let d,b;if(c){const M=n.map(u=>Math.log10(Math.max(u,1e-15)));d=Math.min(...M),b=Math.max(...M),b-d<.5&&(d-=.25,b+=.25)}else{d=Math.min(...n),b=Math.max(...n);const M=(b-d)*.1||.001;d-=M,b+=M}const f=r-o.l-o.r,X=a-o.t-o.b,L=M=>o.l+(M-i)/(l-i)*f,F=M=>o.t+(1-(M-d)/(b-d))*X;let H=`<svg viewBox="0 0 ${r} ${a}" style="width:100%;max-width:${r}px;background:${e.surface};border-radius:6px;margin-bottom:4px;">`;H+=`<text x="${r/2}" y="14" text-anchor="middle" font-size="10" fill="${e.titleSvg}" font-weight="600">${h}</text>`,H+=`<line x1="${o.l}" y1="${o.t}" x2="${o.l}" y2="${a-o.b}" stroke="${e.grid}"/>`,H+=`<line x1="${o.l}" y1="${a-o.b}" x2="${r-o.r}" y2="${a-o.b}" stroke="${e.grid}"/>`,H+=`<text x="12" y="${a/2}" text-anchor="middle" font-size="7" fill="${e.dim}" transform="rotate(-90,12,${a/2})">${w}</text>`,H+=`<text x="${o.l+f/2}" y="${a-3}" text-anchor="middle" font-size="7" fill="${e.dim}">${y("gopt.xStep")}</text>`;for(let M=0;M<=4;M++){const u=d+(b-d)*M/4,A=F(u);H+=`<line x1="${o.l-3}" y1="${A}" x2="${r-o.r}" y2="${A}" stroke="${e.grid}" stroke-dasharray="2,3"/>`,H+=`<text x="${o.l-5}" y="${A+3}" text-anchor="end" font-size="6.5" fill="${e.dim}">${c?`1e${u.toFixed(1)}`:u.toPrecision(6)}</text>`}if(c){const M=F(Math.log10(B));M>=o.t&&M<=a-o.b&&(H+=`<line x1="${o.l}" y1="${M}" x2="${r-o.r}" y2="${M}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${r-o.r-2}" y="${M-3}" text-anchor="end" font-size="7" fill="#ef4444">${y("gopt.thresholdLine")}</text>`)}if(t>=1){const M=n.map((u,A)=>`${L(A+1).toFixed(1)},${F(c?Math.log10(Math.max(u,1e-15)):u).toFixed(1)}`);H+=`<polyline points="${M.join(" ")}" fill="none" stroke="${e.occupied}" stroke-width="1.5"/>`;for(let u=0;u<t;u++){const A=c?Math.log10(Math.max(n[u],1e-15)):n[u],G=u===C;H+=`<circle cx="${L(u+1).toFixed(1)}" cy="${F(A).toFixed(1)}" r="${G?5:2.5}" fill="${G?e.accent:e.occupied}" ${G?`stroke="${e.titleSvg}" stroke-width="1.5"`:""} />`}}return H+="</svg>",H}g.innerHTML=p(y("gopt.graphEnergy"),y("gopt.yEnergy"),$.map(h=>h.energy),!1)+p(y("gopt.graphGrad"),y("gopt.yForce"),$.map(h=>h.maxForce),!0)}function te(){const g=S.querySelector("#mol-vis");if(!g||$.length===0)return;const r=$[C],a=J(j.xyz).map(o=>o.atomicNumber);K?K.update(r.coords,r.gradient,B):K=Fe(g,a,r.coords,r.gradient,B)}ue();ye();T();
