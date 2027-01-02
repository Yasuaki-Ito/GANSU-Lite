import"./escapeHtml-BriGDL7_.js";import{i as ct}from"./pageStyles-f51D9732.js";import{p as J}from"./parseXYZ-BkGWEbVf.js";import{g as dt,B as Z}from"./hessian-DcDS26yy.js";import{a as pt,H as gt,w as mt,P as ft,C as yt,b as xt}from"./pageCalculator-D9ijnolj.js";import{d as ht,i as ut,r as bt,t as u,f as rt,b as vt,c as $t,g as wt,a as Q}from"./nav-C484Wxoo.js";import{c as Ft}from"./moleculeViewer3D-Cl5b7uqZ.js";function C(g){return`${g.length}
geomopt
${g.map(([r,a,o,t])=>`${r}  ${a.toFixed(6)}  ${o.toFixed(6)}  ${t.toFixed(6)}`).join(`
`)}`}const nt=[{id:"h2",labelKey:"gopt.scenH2",descKey:"gopt.descH2",charge:0,mult:1,basisName:"sto-3g",xyz:C([["H",0,0,0],["H",0,0,2]])},{id:"hf",labelKey:"gopt.scenHF",descKey:"gopt.descHF",charge:0,mult:1,basisName:"sto-3g",xyz:C([["H",0,0,0],["F",0,0,2.2]])},{id:"lih",labelKey:"gopt.scenLiH",descKey:"gopt.descLiH",charge:0,mult:1,basisName:"sto-3g",xyz:C([["Li",0,0,0],["H",0,0,2]])},{id:"h2o",labelKey:"gopt.scenH2O",descKey:"gopt.descH2O",charge:0,mult:1,basisName:"sto-3g",xyz:C([["O",0,0,0],["H",1.1,0,0],["H",0,1.1,0]])},{id:"nh3",labelKey:"gopt.scenNH3",descKey:"gopt.descNH3",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=95*Math.PI/180,a=1.05*Math.cos(r),o=1.05*Math.sin(r);return C([["N",0,0,0],["H",o,0,a],["H",-o*.5,o*Math.sqrt(3)/2,a],["H",-o*.5,-o*Math.sqrt(3)/2,a]])})()},{id:"beh2",labelKey:"gopt.scenBeH2",descKey:"gopt.descBeH2",charge:0,mult:1,basisName:"sto-3g",xyz:C([["Be",0,0,0],["H",1.4,0,1],["H",-1.4,0,1]])},{id:"hcn",labelKey:"gopt.scenHCN",descKey:"gopt.descHCN",charge:0,mult:1,basisName:"sto-3g",xyz:C([["H",0,0,0],["C",0,0,1.2],["N",0,0,1.2+1.3]])},{id:"ch4",labelKey:"gopt.scenCH4",descKey:"gopt.descCH4",charge:0,mult:1,basisName:"sto-3g",xyz:(()=>{const r=100*Math.PI/180,a=Math.sin(r),o=Math.cos(r);return C([["C",0,0,0],["H",1.15*a,0,1.15*o],["H",-1.15*a*.5,1.15*a*Math.sqrt(3)/2,1.15*o],["H",-1.15*a*.5,-1.15*a*Math.sqrt(3)/2,1.15*o],["H",0,0,-1.15]])})()},{id:"bh3",labelKey:"gopt.scenBH3",descKey:"gopt.descBH3",charge:0,mult:1,basisName:"sto-3g",xyz:C([["B",0,0,0],["H",1.25,0,.5],["H",-1.25*.5,1.25*Math.sqrt(3)/2,.5],["H",-1.25*.5,-1.25*Math.sqrt(3)/2,.5]])}],it=[{label:"gopt.groupSD",items:[{id:"sd",name:"SD"}]},{label:"gopt.groupCG",items:[{id:"cg-fr",name:"CG-FR"},{id:"cg-pr",name:"CG-PR"},{id:"cg-hs",name:"CG-HS"},{id:"cg-dy",name:"CG-DY"}]},{label:"gopt.groupQN",items:[{id:"bfgs",name:"BFGS"},{id:"dfp",name:"DFP"},{id:"sr1",name:"SR1"}]},{label:"GDIIS",items:[{id:"gdiis",name:"GDIIS"}]}];let j=nt[0],A="bfgs",$=[],N=!1,U=!1,R=!1,P=!1,st=0,V=50,q=0,Y="HF";const B=45e-5;let K=null;const W=new ft;function at(g,r,a){const o=3*a,t=[];for(let e=0;e<3;e++){const i=new Float64Array(o);for(let s=0;s<a;s++)i[3*s+e]=1;t.push(i)}let p=0,x=0,w=0;for(let e=0;e<a;e++)p+=r[3*e],x+=r[3*e+1],w+=r[3*e+2];p/=a,x/=a,w/=a;const n=[];for(let e=0;e<3;e++){const i=new Float64Array(o);for(let s=0;s<a;s++){const d=r[3*s]-p,b=r[3*s+1]-x,f=r[3*s+2]-w;e===0?(i[3*s+1]=-f,i[3*s+2]=b):e===1?(i[3*s]=f,i[3*s+2]=-d):(i[3*s]=-b,i[3*s+1]=d)}n.push(i)}const c=[];for(const e of[...t,...n]){const i=new Float64Array(e);for(const d of c){let b=0;for(let f=0;f<o;f++)b+=i[f]*d[f];for(let f=0;f<o;f++)i[f]-=b*d[f]}let s=0;for(let d=0;d<o;d++)s+=i[d]*i[d];if(s=Math.sqrt(s),s>1e-10){for(let d=0;d<o;d++)i[d]/=s;c.push(i)}}for(const e of c){let i=0;for(let s=0;s<o;s++)i+=g[s]*e[s];for(let s=0;s<o;s++)g[s]-=i*e[s]}}function Mt(g,r,a,o){const t=r.length;let p=0,x=0,w=0,n=0,c=0;for(let e=0;e<t;e++){const i=r[e]-a[e];p+=r[e]*r[e],x+=a[e]*a[e],w+=r[e]*i,n+=i*o[e],c+=r[e]*o[e]}if(x<1e-30)return 0;switch(g){case"cg-fr":return p/x;case"cg-pr":return Math.max(0,w/x);case"cg-hs":return n>1e-30?w/n:0;case"cg-dy":return n>1e-30?p/n:0;default:return 0}}function Ht(g,r,a,o,t){let p=0;for(let e=0;e<t;e++)p+=a[e]*o[e];if(g==="sr1"){const e=new Float64Array(t);for(let d=0;d<t;d++){let b=a[d];for(let f=0;f<t;f++)b-=r[d*t+f]*o[f];e[d]=b}let i=0;for(let d=0;d<t;d++)i+=e[d]*o[d];if(Math.abs(i)<1e-12*Math.sqrt(p>0?p:1))return r;const s=new Float64Array(r);for(let d=0;d<t;d++)for(let b=0;b<t;b++)s[d*t+b]+=e[d]*e[b]/i;return s}if(p<1e-14)return r;const x=1/p,w=new Float64Array(t);for(let e=0;e<t;e++){let i=0;for(let s=0;s<t;s++)i+=r[e*t+s]*o[s];w[e]=i}let n=0;for(let e=0;e<t;e++)n+=o[e]*w[e];const c=new Float64Array(t*t);if(g==="bfgs")for(let e=0;e<t;e++)for(let i=0;i<t;i++)c[e*t+i]=r[e*t+i]-x*(a[e]*w[i]+w[e]*a[i])+x*(x*n+1)*a[e]*a[i];else for(let e=0;e<t;e++)for(let i=0;i<t;i++)c[e*t+i]=r[e*t+i]-w[e]*w[i]/(n||1)+x*a[e]*a[i];return c}const G=[],St=6;function zt(g){const r=G.length;if(r<2)return null;const a=new Float64Array((r+1)*(r+1));for(let n=0;n<r;n++)for(let c=0;c<r;c++){let e=0;for(let i=0;i<g;i++)e+=G[n].grad[i]*G[c].grad[i];a[n*(r+1)+c]=e}for(let n=0;n<r;n++)a[r*(r+1)+n]=-1,a[n*(r+1)+r]=-1;a[r*(r+1)+r]=0;const o=new Float64Array(r+1);o[r]=-1;const t=r+1,p=new Float64Array(t*(t+1));for(let n=0;n<t;n++){for(let c=0;c<t;c++)p[n*(t+1)+c]=a[n*t+c];p[n*(t+1)+t]=o[n]}for(let n=0;n<t;n++){let c=n,e=Math.abs(p[n*(t+1)+n]);for(let s=n+1;s<t;s++){const d=Math.abs(p[s*(t+1)+n]);d>e&&(e=d,c=s)}if(e<1e-14)return null;if(c!==n)for(let s=0;s<=t;s++){const d=p[n*(t+1)+s];p[n*(t+1)+s]=p[c*(t+1)+s],p[c*(t+1)+s]=d}const i=p[n*(t+1)+n];for(let s=n;s<=t;s++)p[n*(t+1)+s]/=i;for(let s=0;s<t;s++){if(s===n)continue;const d=p[s*(t+1)+n];for(let b=n;b<=t;b++)p[s*(t+1)+b]-=d*p[n*(t+1)+b]}}const x=new Float64Array(r);for(let n=0;n<r;n++)x[n]=p[n*(t+1)+t];const w=new Float64Array(g);for(let n=0;n<r;n++)for(let c=0;c<g;c++)w[c]+=x[n]*G[n].coords[c];return w}function O(){$=[],R=!1,P=!1,q=0}async function Et(){O(),N=!0,U=!1,W.begin(),G.length=0,T();const g=j,r=performance.now(),a=J(g.xyz),o=a.length,t=3*o;let p=new Float64Array(t);for(let f=0;f<o;f++)p[3*f]=a[f].coordinate.x,p[3*f+1]=a[f].coordinate.y,p[3*f+2]=a[f].coordinate.z;const x=a.map(f=>f.atomicNumber);let w=.3,n=null,c=null,e=null,i=!1;const s=A.startsWith("cg-"),d=A==="bfgs"||A==="dfp"||A==="sr1",b=A==="gdiis";for(let f=0;f<V&&!U;f++){const X=x.map((y,l)=>({atomicNumber:y,coordinate:{x:p[3*l],y:p[3*l+1],z:p[3*l+2]},atomIndex:l}));let L,F;try{const y=await W.scf({basis:g.basisName,atoms:X,charge:g.charge,multiplicity:1,theory:Y,gradient:!0});L=y.energy,F=y.gradient}catch(y){y instanceof yt||console.error("Geometry optimization error:",y);break}at(F,p,o);let S=0,M=0;for(let y=0;y<t;y++)S=Math.max(S,Math.abs(F[y])),M+=F[y]*F[y];if($.push({energy:L,maxForce:S,rmsForce:Math.sqrt(M/t),coords:Array.from(p),gradient:Array.from(F)}),q=$.length-1,kt(f+1,S),tt(),lt(),et(),S<B){P=!0;break}if($.length>=2&&L>$[$.length-2].energy&&(!d||!i)){const y=$[$.length-2];for(let l=0;l<t;l++)p[l]=y.coords[l];w*=.5,c=null,await new Promise(l=>setTimeout(l,0));continue}let h=new Float64Array(t);if(A==="sd")for(let y=0;y<t;y++)h[y]=-F[y];else if(s){let y=0;n&&c&&(y=Mt(A,F,n,c));for(let m=0;m<t;m++)h[m]=-F[m]+y*(c?c[m]:0);let l=0;for(let m=0;m<t;m++)l+=h[m]*F[m];if(l>0)for(let m=0;m<t;m++)h[m]=-F[m]}else if(d){if(!e){e=new Float64Array(t*t);for(let l=0;l<t;l++)e[l*t+l]=1}if(n&&$.length>=2){const l=$[$.length-2].coords,m=new Float64Array(t),v=new Float64Array(t);for(let H=0;H<t;H++)m[H]=p[H]-l[H],v[H]=F[H]-n[H];at(m,p,o);let E=0,_=0,ot=0;for(let H=0;H<t;H++)E+=m[H]*v[H],_+=v[H]*v[H],ot+=m[H]*m[H];if(E>1e-14&&ot>1e-20){if(!i&&_>1e-14){const H=E/_;for(let D=0;D<t;D++)e[D*t+D]=H;i=!0}e=Ht(A,e,m,v,t)}}for(let l=0;l<t;l++){let m=0;for(let v=0;v<t;v++)m+=e[l*t+v]*-F[v];h[l]=m}let y=0;for(let l=0;l<t;l++)y+=h[l]*F[l];if(y>0){e=new Float64Array(t*t);for(let l=0;l<t;l++)e[l*t+l]=1;i=!1;for(let l=0;l<t;l++)h[l]=-F[l]}}else if(b){G.push({coords:Float64Array.from(p),grad:Float64Array.from(F)}),G.length>St&&G.shift();const y=zt(t);if(y){for(let v=0;v<t;v++)h[v]=y[v]-p[v];const l=Math.sqrt(h.reduce((v,E)=>v+E*E,0));let m=0;for(let v=0;v<t;v++)m+=h[v]*F[v];if(l<1e-12||m>0)for(let v=0;v<t;v++)h[v]=-F[v];else{const v=new Float64Array(t);for(let E=0;E<t;E++)v[E]=p[E]+h[E];p=v,n=Float64Array.from(F),c=h,await new Promise(E=>setTimeout(E,0));continue}}else for(let l=0;l<t;l++)h[l]=-F[l]}const k=.5,I=Math.sqrt(h.reduce((y,l)=>y+l*l,0));if(d&&i){const y=I>k?k/I:1,l=new Float64Array(t);for(let m=0;m<t;m++)l[m]=p[m]+y*h[m];p=l}else{const y=Math.min(w,k)/(I||1),l=new Float64Array(t);for(let m=0;m<t;m++)l[m]=p[m]+y*h[m];p=l}(!d||!i)&&(w=Math.min(w*1.2,k)),n=Float64Array.from(F),c=h,await new Promise(y=>setTimeout(y,0))}st=performance.now()-r,N=!1,R=!0,T()}function At(){ct("compact",`
    .opt-controls {
      flex: 0 0 280px;
    }
    .gopt-algo-group {
      margin-bottom: 4px;
    }
    .gopt-algo-label {
      font-size: 0.65rem;
      color: var(--color-text-dim);
      margin-bottom: 2px;
    }
    .gopt-algo-row {
      display: flex;
      gap: 3px;
      margin-bottom: 3px;
    }
    .gopt-algo-btn {
      flex: 1;
      padding: 4px 2px;
      border: 1px solid var(--color-border);
      border-radius: 5px;
      background: none;
      color: var(--color-text);
      font-size: 0.7rem;
      cursor: pointer;
      transition: all 0.12s;
      text-align: center;
    }
    .gopt-algo-btn:hover {
      background: var(--color-surface-alt);
    }
    .gopt-algo-btn.active {
      border-color: var(--color-accent);
      background: var(--color-surface-alt);
      font-weight: 600;
      box-shadow: 0 0 0 1px var(--color-accent);
    }
    .opt-run-btn {
      width: 100%;
      margin-top: 10px;
      padding: 10px;
      border: none;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      background: var(--color-accent);
      color: var(--color-accent-on);
      transition: background 0.15s;
    }
    .opt-summary {
      margin-top: 10px;
      padding: 10px;
      background: var(--color-surface-alt);
      border-radius: 8px;
      border: 1px solid var(--color-border);
    }
    .opt-summary h3 {
      font-size: 0.8rem;
      margin-bottom: 6px;
    }
    .opt-summary table {
      width: 100%;
      font-size: 0.72rem;
      border-collapse: collapse;
    }
    .opt-summary td {
      padding: 2px 4px;
    }
    #mol-vis {
      width: 100%;
      max-width: 400px;
      margin: 6px auto 0;
    }
    .gopt-slider {
      width: 100%;
      max-width: 500px;
      margin: 6px auto 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .gopt-slider input[type=range] {
      flex: 1;
      cursor: pointer;
    }
    .gopt-slider-label {
      font-size: 0.78rem;
      font-weight: 600;
      min-width: 90px;
      text-align: center;
    }
    .gopt-step-info {
      font-size: 0.72rem;
      color: var(--color-text-dim);
      text-align: center;
      margin-top: 2px;
    }
    .gopt-xyz-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 10px;
    }
    .gopt-xyz-block {
      background: var(--color-surface-alt);
      border: 1px solid var(--color-border);
      border-radius: 6px;
      padding: 6px 8px;
      overflow: hidden;
    }
    .gopt-xyz-label {
      font-size: 0.65rem;
      color: var(--color-text-dim);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 3px;
      font-weight: 600;
    }
    .gopt-xyz-pre {
      font-family: ui-monospace, 'SF Mono', Consolas, monospace;
      font-size: 0.65rem;
      line-height: 1.35;
      color: var(--color-text);
      white-space: pre;
      overflow-x: auto;
      margin: 0;
    }
    @media (max-width: 700px) {
      .gopt-xyz-grid {
        grid-template-columns: 1fr;
      }
    }
  `)}const z=document.getElementById("app");function T(){K=null,z.innerHTML=`
    <div class="opt-page">
      ${bt("geomopt")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${u("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>

          <h2>${u("gopt.algorithm")}</h2>
          <div id="algo-area"></div>

          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${u("common.theory")}:</label>${pt("theory-sel",Y,"",gt)}
          </div>

          <div style="margin:6px 0 0;">
            <label style="font-size:0.72rem;">${u("gopt.maxIter")}
              <input type="number" id="max-iter" min="5" max="200" value="${V}" style="width:50px;margin-left:4px;">
            </label>
          </div>

          <button id="run-btn" class="opt-run-btn" ${N?"disabled":""}>
            ${N?u("gopt.running"):u("gopt.run")}
          </button>
          ${N?`<button id="stop-btn" class="opt-stop-btn">${u("gopt.stop")}</button>`:""}
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-graph-panel">
          <div id="graph-container">
            ${!R&&!N&&$.length===0?`<p class="opt-hint">${u("gopt.waiting")}</p>`:""}
          </div>
          <div id="slider-area"></div>
          <div id="mol-vis"></div>
          <div id="summary-area"></div>
        </div>
      </div>
    </div>`,At();const g=z.querySelector("#scen-grid");for(const a of nt){const o=document.createElement("div");o.className="opt-scenario-card"+(a.id===j.id?" selected":""),o.innerHTML=`<strong>${u(a.labelKey)}</strong><span class="conv-desc">${u(a.descKey)}</span>`,o.addEventListener("click",()=>{N||(j=a,O(),K=null,T())}),g.appendChild(o)}rt(g,{label:u("gopt.molecule")});const r=z.querySelector("#algo-area");for(const a of it){const o=document.createElement("div");o.className="gopt-algo-group",o.innerHTML=`<div class="gopt-algo-label">${u(a.label)}</div><div class="gopt-algo-row">${a.items.map(t=>`<button class="gopt-algo-btn${t.id===A?" active":""}" data-algo="${t.id}">${t.name}</button>`).join("")}</div>`,r.appendChild(o)}rt(r,{label:u("gopt.algorithm"),itemSelector:".gopt-algo-btn",selectedClass:"active"});for(const a of z.querySelectorAll(".gopt-algo-btn"))a.addEventListener("click",()=>{N||(A=a.dataset.algo,O(),T(),z.querySelector(`[data-algo="${A}"]`)?.focus())});z.querySelector("#nav-theme").addEventListener("click",()=>{vt(),T()}),z.querySelector("#nav-lang").addEventListener("click",()=>{$t(),T()}),mt(z,"theory-sel",N,a=>{Y=a,O(),T()}),z.querySelector("#run-btn").addEventListener("click",()=>{N||(V=+(z.querySelector("#max-iter")?.value??50),Et())}),z.querySelector("#stop-btn")?.addEventListener("click",()=>{U=!0,W.stop()}),$.length>0&&(tt(),Nt(),lt(),et())}function kt(g,r,a){const o=z.querySelector("#progress-area");if(!o)return;const t=Q("gopt.stepForce",{n:g,f:r.toExponential(2)});o.innerHTML=`
    <div class="opt-progress"><div class="opt-progress-bar" style="width:${Math.min(100,g/V*100).toFixed(0)}%"></div></div>
    <div class="opt-progress-text">${t}</div>`}function Nt(){const g=z.querySelector("#summary-area");if(!g||$.length===0)return;const r=$[0],a=$[$.length-1],o=P?"var(--color-accent)":"var(--color-error)",t=P?`✅ ${u("gopt.converged")}`:R?`⚠️ ${u("gopt.notConverged")}`:u("gopt.running"),p=it.flatMap(c=>c.items).find(c=>c.id===A),x=(c,e)=>`<tr><td style="color:var(--color-text-dim)">${c}</td><td>${e}</td></tr>`,w=J(j.xyz).map(c=>c.atomicNumber),n=c=>{const e=[];for(let i=0;i<w.length;i++){const s=dt(w[i]),d=(c[3*i]*Z).toFixed(6).padStart(11),b=(c[3*i+1]*Z).toFixed(6).padStart(11),f=(c[3*i+2]*Z).toFixed(6).padStart(11);e.push(`${s.padEnd(2)}${d}${b}${f}`)}return e.join(`
`)};g.innerHTML=`<div class="opt-summary"><h3 style="color:${o}">${t}</h3><table>
    ${x(u("common.theory"),xt(Y))}
    ${x(u("gopt.algorithm"),p?.name??A)}
    ${x(u("gopt.steps"),String($.length))}
    ${x(u("gopt.initEnergy"),r.energy.toFixed(8)+" Eh")}
    ${x(u("gopt.finalEnergy"),a.energy.toFixed(8)+" Eh")}
    ${x(u("gopt.energyChange"),(a.energy-r.energy).toFixed(8)+" Eh")}
    ${x(u("gopt.maxForce"),a.maxForce.toExponential(4)+" Eh/bohr")}
    ${x(u("gopt.threshold"),B.toExponential(1)+" Eh/bohr")}
    ${R?x(u("gopt.time"),(st/1e3).toFixed(1)+" s"):""}
  </table>
  <div class="gopt-xyz-grid">
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">${u("gopt.initialXYZ")}</div>
      <pre class="gopt-xyz-pre">${n(Array.from(r.coords))}</pre>
    </div>
    <div class="gopt-xyz-block">
      <div class="gopt-xyz-label">${u("gopt.finalXYZ")}</div>
      <pre class="gopt-xyz-pre">${n(Array.from(a.coords))}</pre>
    </div>
  </div>
  </div>`}function lt(){const g=z.querySelector("#slider-area");if(!g||$.length<2)return;const r=$[q];g.innerHTML=`
    <div class="gopt-slider">
      <span class="gopt-slider-label">${Q("gopt.stepOf",{n:q+1,m:$.length})}</span>
      <input type="range" id="step-slider" aria-label="${u("gopt.xStep")}" min="0" max="${$.length-1}" value="${q}" step="1">
    </div>
    <div class="gopt-step-info">E = ${r.energy.toFixed(8)} Eh &nbsp; Max|F| = ${r.maxForce.toExponential(3)}</div>`,z.querySelector("#step-slider").addEventListener("input",a=>{q=+a.target.value,tt(),et();const o=$[q];g.querySelector(".gopt-slider-label").textContent=Q("gopt.stepOf",{n:q+1,m:$.length}),g.querySelector(".gopt-step-info").innerHTML=`E = ${o.energy.toFixed(8)} Eh &nbsp; Max|F| = ${o.maxForce.toExponential(3)}`})}function tt(){const g=z.querySelector("#graph-container");if(!g||$.length<1)return;const r=500,a=155,o={l:70,r:20,t:24,b:28},t=wt();function p(x,w,n,c){const e=n.length,i=1,s=Math.max(e,2);let d,b;if(c){const M=n.map(h=>Math.log10(Math.max(h,1e-15)));d=Math.min(...M),b=Math.max(...M),b-d<.5&&(d-=.25,b+=.25)}else{d=Math.min(...n),b=Math.max(...n);const M=(b-d)*.1||.001;d-=M,b+=M}const f=r-o.l-o.r,X=a-o.t-o.b,L=M=>o.l+(M-i)/(s-i)*f,F=M=>o.t+(1-(M-d)/(b-d))*X;let S=`<svg viewBox="0 0 ${r} ${a}" style="width:100%;max-width:${r}px;background:${t.surface};border-radius:6px;margin-bottom:4px;">`;S+=`<text x="${r/2}" y="14" text-anchor="middle" font-size="10" fill="${t.titleSvg}" font-weight="600">${x}</text>`,S+=`<line x1="${o.l}" y1="${o.t}" x2="${o.l}" y2="${a-o.b}" stroke="${t.grid}"/>`,S+=`<line x1="${o.l}" y1="${a-o.b}" x2="${r-o.r}" y2="${a-o.b}" stroke="${t.grid}"/>`,S+=`<text x="12" y="${a/2}" text-anchor="middle" font-size="7" fill="${t.dim}" transform="rotate(-90,12,${a/2})">${w}</text>`,S+=`<text x="${o.l+f/2}" y="${a-3}" text-anchor="middle" font-size="7" fill="${t.dim}">${u("gopt.xStep")}</text>`;for(let M=0;M<=4;M++){const h=d+(b-d)*M/4,k=F(h);S+=`<line x1="${o.l-3}" y1="${k}" x2="${r-o.r}" y2="${k}" stroke="${t.grid}" stroke-dasharray="2,3"/>`,S+=`<text x="${o.l-5}" y="${k+3}" text-anchor="end" font-size="6.5" fill="${t.dim}">${c?`1e${h.toFixed(1)}`:h.toPrecision(6)}</text>`}if(c){const M=F(Math.log10(B));M>=o.t&&M<=a-o.b&&(S+=`<line x1="${o.l}" y1="${M}" x2="${r-o.r}" y2="${M}" stroke="#ef4444" stroke-dasharray="4,3"/><text x="${r-o.r-2}" y="${M-3}" text-anchor="end" font-size="7" fill="#ef4444">${u("gopt.thresholdLine")}</text>`)}if(e>=1){const M=n.map((h,k)=>`${L(k+1).toFixed(1)},${F(c?Math.log10(Math.max(h,1e-15)):h).toFixed(1)}`);S+=`<polyline points="${M.join(" ")}" fill="none" stroke="${t.occupied}" stroke-width="1.5"/>`;for(let h=0;h<e;h++){const k=c?Math.log10(Math.max(n[h],1e-15)):n[h],I=h===q;S+=`<circle cx="${L(h+1).toFixed(1)}" cy="${F(k).toFixed(1)}" r="${I?5:2.5}" fill="${I?t.accent:t.occupied}" ${I?`stroke="${t.titleSvg}" stroke-width="1.5"`:""} />`}}return S+="</svg>",S}g.innerHTML=p(u("gopt.graphEnergy"),u("gopt.yEnergy"),$.map(x=>x.energy),!1)+p(u("gopt.graphGrad"),u("gopt.yForce"),$.map(x=>x.maxForce),!0)}function et(){const g=z.querySelector("#mol-vis");if(!g||$.length===0)return;const r=$[q],a=J(j.xyz).map(o=>o.atomicNumber);K?K.update(r.coords,r.gradient,B):K=Ft(g,a,r.coords,r.gradient,B)}ht();ut();T();
