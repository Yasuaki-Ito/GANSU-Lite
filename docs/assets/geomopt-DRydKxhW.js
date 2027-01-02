import"./escapeHtml-CiLk01gp.js";import{p as Z}from"./parseXYZ-BdNzjV6k.js";import{g as le,B as U}from"./hessian-ePy5z12N.js";import{a as ce,H as de,w as pe,P as ge,C as me,b as fe}from"./pageCalculator-U2Cm-FMh.js";import{c as xe,i as he,r as ue,t as F,a as ye,b as be,g as ve}from"./nav-Bui8dndb.js";import{e as $e}from"./radioGroup-C7LT8iiA.js";import{c as we}from"./moleculeViewer3D-BLenp8F-.js";function q(g){return`${g.length}
geomopt
${g.map(([r,a,o,e])=>`${r}  ${a.toFixed(6)}  ${o.toFixed(6)}  ${e.toFixed(6)}`).join(`
`)}`}const ae=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:q([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:q([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=95*Math.PI/180,a=1.05*Math.cos(r),o=1.05*Math.sin(r);return q([["N",0,0,0],["H",o,0,a],["H",-o*.5,o*Math.sqrt(3)/2,a],["H",-o*.5,-o*Math.sqrt(3)/2,a]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:q([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:q([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=100*Math.PI/180,a=Math.sin(r),o=Math.cos(r);return q([["C",0,0,0],["H",1.15*a,0,1.15*o],["H",-1.15*a*.5,1.15*a*Math.sqrt(3)/2,1.15*o],["H",-1.15*a*.5,-1.15*a*Math.sqrt(3)/2,1.15*o],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:q([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],ne=[{label:"Steepest Descent",items:[{id:"sd",name:"SD"}]},{label:"Conjugate Gradient",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"Quasi-Newton",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let j=ae[0],E="bfgs",v=[],N=!1,Q=!1,R=!1,P=!1,ie=0,V=50,C=0,_="HF";const B=45e-5;let L=null;const W=new ge;function oe(g,r,a){const o=3*a,e=[];for(let t=0;t<3;t++){const i=new Float64Array(o);for(let s=0;s<a;s++)i[3*s+t]=1;e.push(i)}let p=0,h=0,$=0;for(let t=0;t<a;t++)p+=r[3*t],h+=r[3*t+1],$+=r[3*t+2];p/=a,h/=a,$/=a;const n=[];for(let t=0;t<3;t++){const i=new Float64Array(o);for(let s=0;s<a;s++){const d=r[3*s]-p,y=r[3*s+1]-h,f=r[3*s+2]-$;t===0?(i[3*s+1]=-f,i[3*s+2]=y):t===1?(i[3*s]=f,i[3*s+2]=-d):(i[3*s]=-y,i[3*s+1]=d)}n.push(i)}const c=[];for(const t of[...e,...n]){const i=new Float64Array(t);for(const d of c){let y=0;for(let f=0;f<o;f++)y+=i[f]*d[f];for(let f=0;f<o;f++)i[f]-=y*d[f]}let s=0;for(let d=0;d<o;d++)s+=i[d]*i[d];if(s=Math.sqrt(s),s>1e-10){for(let d=0;d<o;d++)i[d]/=s;c.push(i)}}for(const t of c){let i=0;for(let s=0;s<o;s++)i+=g[s]*t[s];for(let s=0;s<o;s++)g[s]-=i*t[s]}}function Fe(g,r,a,o){const e=r.length;let p=0,h=0,$=0,n=0,c=0;for(let t=0;t<e;t++){const i=r[t]-a[t];p+=r[t]*r[t],h+=a[t]*a[t],$+=r[t]*i,n+=i*o[t],c+=r[t]*o[t]}if(h<1e-30)return 0;switch(g){case"cg-fr":return p/h;case"cg-pr":return Math.max(0,$/h);case"cg-hs":return n>1e-30?$/n:0;case"cg-dy":return n>1e-30?p/n:0;default:return 0}}function Me(g,r,a,o,e){let p=0;for(let t=0;t<e;t++)p+=a[t]*o[t];if(g==="sr1"){const t=new Float64Array(e);for(let d=0;d<e;d++){let y=a[d];for(let f=0;f<e;f++)y-=r[d*e+f]*o[f];t[d]=y}let i=0;for(let d=0;d<e;d++)i+=t[d]*o[d];if(Math.abs(i)<1e-12*Math.sqrt(p>0?p:1))return r;const s=new Float64Array(r);for(let d=0;d<e;d++)for(let y=0;y<e;y++)s[d*e+y]+=t[d]*t[y]/i;return s}if(p<1e-14)return r;const h=1/p,$=new Float64Array(e);for(let t=0;t<e;t++){let i=0;for(let s=0;s<e;s++)i+=r[t*e+s]*o[s];$[t]=i}let n=0;for(let t=0;t<e;t++)n+=o[t]*$[t];const c=new Float64Array(e*e);if(g==="bfgs")for(let t=0;t<e;t++)for(let i=0;i<e;i++)c[t*e+i]=r[t*e+i]-h*(a[t]*$[i]+$[t]*a[i])+h*(h*n+1)*a[t]*a[i];else for(let t=0;t<e;t++)for(let i=0;i<e;i++)c[t*e+i]=r[t*e+i]-$[t]*$[i]/(n||1)+h*a[t]*a[i];return c}const I=[],ze=6;function He(g){const r=I.length;if(r<2)return null;const a=new Float64Array((r+1)*(r+1));for(let n=0;n<r;n++)for(let c=0;c<r;c++){let t=0;for(let i=0;i<g;i++)t+=I[n].grad[i]*I[c].grad[i];a[n*(r+1)+c]=t}for(let n=0;n<r;n++)a[r*(r+1)+n]=-1,a[n*(r+1)+r]=-1;a[r*(r+1)+r]=0;const o=new Float64Array(r+1);o[r]=-1;const e=r+1,p=new Float64Array(e*(e+1));for(let n=0;n<e;n++){for(let c=0;c<e;c++)p[n*(e+1)+c]=a[n*e+c];p[n*(e+1)+e]=o[n]}for(let n=0;n<e;n++){let c=n,t=Math.abs(p[n*(e+1)+n]);for(let s=n+1;s<e;s++){const d=Math.abs(p[s*(e+1)+n]);d>t&&(t=d,c=s)}if(t<1e-14)return null;if(c!==n)for(let s=0;s<=e;s++){const d=p[n*(e+1)+s];p[n*(e+1)+s]=p[c*(e+1)+s],p[c*(e+1)+s]=d}const i=p[n*(e+1)+n];for(let s=n;s<=e;s++)p[n*(e+1)+s]/=i;for(let s=0;s<e;s++){if(s===n)continue;const d=p[s*(e+1)+n];for(let y=n;y<=e;y++)p[s*(e+1)+y]-=d*p[n*(e+1)+y]}}const h=new Float64Array(r);for(let n=0;n<r;n++)h[n]=p[n*(e+1)+e];const $=new Float64Array(g);for(let n=0;n<r;n++)for(let c=0;c<g;c++)$[c]+=h[n]*I[n].coords[c];return $}function O(){v=[],R=!1,P=!1,C=0}async function Se(){O(),N=!0,Q=!1,W.begin(),I.length=0,T();const g=j,r=performance.now(),a=Z(g.xyz),o=a.length,e=3*o;let p=new Float64Array(e);for(let f=0;f<o;f++)p[3*f]=a[f].coordinate.x,p[3*f+1]=a[f].coordinate.y,p[3*f+2]=a[f].coordinate.z;const h=a.map(f=>f.atomicNumber);let $=.3,n=null,c=null,t=null,i=!1;const s=E.startsWith("cg-"),d=E==="bfgs"||E==="dfp"||E==="sr1",y=E==="gdiis";for(let f=0;f<V&&!Q;f++){const Y=h.map((x,l)=>({atomicNumber:x,coordinate:{x:p[3*l],y:p[3*l+1],z:p[3*l+2]},atomIndex:l}));let K,w;try{const x=await W.scf({basis:g.basisName,atoms:Y,charge:g.charge,multiplicity:1,theory:_,gradient:!0});K=x.energy,w=x.gradient}catch(x){x instanceof me||console.error("Geometry optimization error:",x);break}oe(w,p,o);let H=0,M=0;for(let x=0;x<e;x++)H=Math.max(H,Math.abs(w[x])),M+=w[x]*w[x];if(v.push({energy:K,maxForce:H,rmsForce:Math.sqrt(M/e),coords:Array.from(p),gradient:Array.from(w)}),C=v.length-1,Ee(f+1,H),J(),se(),ee(),H<B){P=!0;break}if(v.length>=2&&K>v[v.length-2].energy&&(!d||!i)){const x=v[v.length-2];for(let l=0;l<e;l++)p[l]=x.coords[l];$*=.5,c=null,await new Promise(l=>setTimeout(l,0));continue}let u=new Float64Array(e);if(E==="sd")for(let x=0;x<e;x++)u[x]=-w[x];else if(s){let x=0;n&&c&&(x=Fe(E,w,n,c));for(let m=0;m<e;m++)u[m]=-w[m]+x*(c?c[m]:0);let l=0;for(let m=0;m<e;m++)l+=u[m]*w[m];if(l>0)for(let m=0;m<e;m++)u[m]=-w[m]}else if(d){if(!t){t=new Float64Array(e*e);for(let l=0;l<e;l++)t[l*e+l]=1}if(n&&v.length>=2){const l=v[v.length-2].coords,m=new Float64Array(e),b=new Float64Array(e);for(let z=0;z<e;z++)m[z]=p[z]-l[z],b[z]=w[z]-n[z];oe(m,p,o);let k=0,X=0,te=0;for(let z=0;z<e;z++)k+=m[z]*b[z],X+=b[z]*b[z],te+=m[z]*m[z];if(k>1e-14&&te>1e-20){if(!i&&X>1e-14){const z=k/X;for(let D=0;D<e;D++)t[D*e+D]=z;i=!0}t=Me(E,t,m,b,e)}}for(let l=0;l<e;l++){let m=0;for(let b=0;b<e;b++)m+=t[l*e+b]*-w[b];u[l]=m}let x=0;for(let l=0;l<e;l++)x+=u[l]*w[l];if(x>0){t=new Float64Array(e*e);for(let l=0;l<e;l++)t[l*e+l]=1;i=!1;for(let l=0;l<e;l++)u[l]=-w[l]}}else if(y){I.push({coords:Float64Array.from(p),grad:Float64Array.from(w)}),I.length>ze&&I.shift();const x=He(e);if(x){for(let b=0;b<e;b++)u[b]=x[b]-p[b];const l=Math.sqrt(u.reduce((b,k)=>b+k*k,0));let m=0;for(let b=0;b<e;b++)m+=u[b]*w[b];if(l<1e-12||m>0)for(let b=0;b<e;b++)u[b]=-w[b];else{const b=new Float64Array(e);for(let k=0;k<e;k++)b[k]=p[k]+u[k];p=b,n=Float64Array.from(w),c=u,await new Promise(k=>setTimeout(k,0));continue}}else for(let l=0;l<e;l++)u[l]=-w[l]}const A=.5,G=Math.sqrt(u.reduce((x,l)=>x+l*l,0));if(d&&i){const x=G>A?A/G:1,l=new Float64Array(e);for(let m=0;m<e;m++)l[m]=p[m]+x*u[m];p=l}else{const x=Math.min($,A)/(G||1),l=new Float64Array(e);for(let m=0;m<e;m++)l[m]=p[m]+x*u[m];p=l}(!d||!i)&&($=Math.min($*1.2,A)),n=Float64Array.from(w),c=u,await new Promise(x=>setTimeout(x,0))}ie=performance.now()-r,N=!1,R=!0,T()}let re=!1;function ke(){if(re)return;re=!0;const g=document.createElement("style");g.textContent=`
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
  `,document.head.appendChild(g)}const S=document.getElementById("app");function T(){L=null,S.innerHTML=`
    <div class="opt-page">
      ${ue("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${F("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${F("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <span>Theory:</span>${ce("theory-sel",_,"",de)}
          </div>

          <div style="margin:6px 0 0;">
            <label style="font-size:0.72rem;">${F("gopt.maxIter")}
              <input type="number" id="max-iter" min="5" max="200" value="${V}" style="width:50px;margin-left:4px;">
            </label>
          </div>

          <button id="run-btn" class="opt-run-btn" ${N?"disabled":""}>
            ${N?F("gopt.running"):F("gopt.run")}
          </button>
          ${N?`<button id="stop-btn" class="opt-stop-btn">${F("gopt.stop")}</button>`:""}
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!R&&!N&&v.length===0?`<p class="opt-hint">${F("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,ke();const g=S.querySelector("#scen-grid");for(const a of ae){const o=document.createElement("div");o.className="opt-scenario-card"+(a.id===j.id?" selected":""),o.innerHTML=`<strong>${F(a.labelKey)}</strong><span class="conv-desc">${F(a.descKey)}</span>`,o.addEventListener("click",()=>{N||(j=a,O(),L=null,T())}),g.appendChild(o)}$e(g,{label:F("gopt.molecule")});const r=S.querySelector("#algo-area");for(const a of ne){const o=document.createElement("div");o.className="gopt-algo-group",o.innerHTML=`<div class="gopt-algo-label">${a.label}</div><div class="gopt-algo-row">${a.items.map(e=>`<button class="gopt-algo-btn${e.id===E?" active":""}" data-algo="${e.id}">${e.name}</button>`).join("")}</div>`,r.appendChild(o)}for(const a of S.querySelectorAll(".gopt-algo-btn"))a.addEventListener("click",()=>{N||(E=a.dataset.algo,O(),T(),S.querySelector(`[data-algo="${E}"]`)?.focus())});S.querySelector("#nav-theme").addEventListener("click",()=>{ye(),T()}),S.querySelector("#nav-lang").addEventListener("click",()=>{be(),T()}),pe(S,"theory-sel",N,a=>{_=a,O(),T()}),S.querySelector("#run-btn").addEventListener("click",()=>{N||(V=+(S.querySelector("#max-iter")?.value??50),Se())}),S.querySelector("#stop-btn")?.addEventListener("click",()=>{Q=!0,W.stop()}),v.length>0&&(J(),Ae(),se(),ee())}function Ee(g,r,a){const o=S.querySelector("#progress-area");if(!o)return;const e=`Step ${g} | Max|F| = ${r.toExponential(2)}`;o.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,g/V*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${e}</div>`}function Ae(){const g=S.querySelector("#summary-area");if(!g||v.length===0)return;const r=v[0],a=v[v.length-1],o=P?"var(--color-accent)":"var(--color-error)",e=P?`✅ ${F("gopt.converged")}`:R?`⚠️ ${F("gopt.notConverged")}`:F("gopt.running"),p=ne.flatMap(c=>c.items).find(c=>c.id===E),h=(c,t)=>`<tr><td style="color:var(--color-text-dim)">${c}</td><td>${t}</td></tr>`,$=Z(j.xyz).map(c=>c.atomicNumber),n=c=>{const t=[];for(let i=0;i<$.length;i++){const s=le($[i]),d=(c[3*i]*U).toFixed(6).padStart(11),y=(c[3*i+1]*U).toFixed(6).padStart(11),f=(c[3*i+2]*U).toFixed(6).padStart(11);t.push(`${s.padEnd(2)}${d}${y}${f}`)}return t.join(`
`)};g.innerHTML=`<div class="opt-summary"><h3 style="color:${o}">${e}</h3><table>
    ${h("Theory",fe(_))}
    ${h(F("gopt.algorithm"),p?.name??E)}
    ${h(F("gopt.steps"),String(v.length))}
    ${h(F("gopt.initEnergy"),r.energy.toFixed(8)+" Eh")}
    ${h(F("gopt.finalEnergy"),a.energy.toFixed(8)+" Eh")}
    ${h(F("gopt.energyChange"),(a.energy-r.energy).toFixed(8)+" Eh")}
    ${h(F("gopt.maxForce"),a.maxForce.toExponential(4)+" Eh/bohr")}
    ${h(F("gopt.threshold"),B.toExponential(1)+" Eh/bohr")}
    ${R?h(F("gopt.time"),(ie/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Initial (Å)</div>
      <pre class="gopt-xyz-pre">${n(Array.from(r.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">Final (Å)</div>
      <pre class="gopt-xyz-pre">${n(Array.from(a.coords))}</pre>
    </div>
  </div>
  </div>`}function se(){const g=S.querySelector("#slider-area");if(!g||v.length<2)return;const r=v[C];g.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">Step ${C+1}/${v.length}</span>
      <input type="range" id="step-slider" min="0" max="${v.length-1}" value="${C}" step="1">
    </div>
    <div class="gopt-step-info">E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}</div>`,S.querySelector("#step-slider").addEventListener("input",a=>{C=+a.target.value,J(),ee();const o=v[C];g.querySelector(".gopt-slider-label").textContent=`Step ${C+1}/${v.length}`,g.querySelector(".gopt-step-info").innerHTML=`E = ${o.energy.toFixed(8)} Eh &nbsp; Max|F| = ${o.maxForce.toExponential(3)}`})}function J(){const g=S.querySelector("#graph-container");if(!g||v.length<1)return;const r=500,a=155,o={l:70,r:20,t:24,b:28},e=ve();function p(h,$,n,c){const t=n.length,i=1,s=Math.max(t,2);let d,y;if(c){const M=n.map(u=>Math.log10(Math.max(u,1e-15)));d=Math.min(...M),y=Math.max(...M),y-d<.5&&(d-=.25,y+=.25)}else{d=Math.min(...n),y=Math.max(...n);const M=(y-d)*.1||.001;d-=M,y+=M}const f=r-o.l-o.r,Y=a-o.t-o.b,K=M=>o.l+(M-i)/(s-i)*f,w=M=>o.t+(1-(M-d)/(y-d))*Y;let H=`<svg viewBox="0 0 ${r} ${a}" style="width:100%;max-width:${r}px;background:${e.surface};border-radius:6px;margin-bottom:4px;">`;H+=`<text x="${r/2}" y="14" text-anchor="middle" font-size="10" fill="${e.titleSvg}" font-weight="600">${h}</text>`,H+=`<line x1="${o.l}" y1="${o.t}" x2="${o.l}" y2="${a-o.b}" stroke="${e.grid}"/>`,H+=`<line x1="${o.l}" y1="${a-o.b}" x2="${r-o.r}" y2="${a-o.b}" stroke="${e.grid}"/>`,H+=`<text x="12" y="${a/2}" text-anchor="middle" font-size="7" fill="${e.dim}" transform="rotate(-90,12,${a/2})">${$}</text>`,H+=`<text x="${o.l+f/2}" y="${a-3}" text-anchor="middle" font-size="7" fill="${e.dim}">${F("gopt.xStep")}</text>`;for(let M=0;M<=4;M++){const u=d+(y-d)*M/4,A=w(u);H+=`<line x1="${o.l-3}" y1="${A}" x2="${r-o.r}" y2="${A}" stroke="${e.grid}" stroke-dasharray="2,3"/>`,H+=`<text x="${o.l-5}" y="${A+3}" text-anchor="end" font-size="6.5" fill="${e.dim}">${c?`1e${u.toFixed(1)}`:u.toPrecision(6)}</text>`}if(c){const M=w(Math.log10(B));M>=o.t&&M<=a-o.b&&(H+=`<line x1="${o.l}" y1="${M}" x2="${r-o.r}" y2="${M}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${r-o.r-2}" y="${M-3}" text-anchor="end" font-size="7" fill="#ef4444">threshold</text>`)}if(t>=1){const M=n.map((u,A)=>`${K(A+1).toFixed(1)},${w(c?Math.log10(Math.max(u,1e-15)):u).toFixed(1)}`);H+=`<polyline points="${M.join(" ")}" fill="none" stroke="${e.occupied}" stroke-width="1.5"/>`;for(let u=0;u<t;u++){const A=c?Math.log10(Math.max(n[u],1e-15)):n[u],G=u===C;H+=`<circle cx="${K(u+1).toFixed(1)}" cy="${w(A).toFixed(1)}" r="${G?5:2.5}" fill="${G?e.accent:e.occupied}" ${G?`stroke="${e.titleSvg}" stroke-width="1.5"`:""} />`}}return H+="</svg>",H}g.innerHTML=p(F("gopt.graphEnergy"),F("gopt.yEnergy"),v.map(h=>h.energy),!1)+p(F("gopt.graphGrad"),F("gopt.yForce"),v.map(h=>h.maxForce),!0)}function ee(){const g=S.querySelector("#mol-vis");if(!g||v.length===0)return;const r=v[C],a=Z(j.xyz).map(o=>o.atomicNumber);L?L.update(r.coords,r.gradient,B):L=we(g,a,r.coords,r.gradient,B)}xe();he();T();
