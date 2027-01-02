import"./escapeHtml-BriGDL7_.js";import{i as B}from"./pageStyles-f51D9732.js";import{a as j,H as D,w as W,P as V,C as Z,b as K}from"./pageCalculator-D9ijnolj.js";import{Y,A as U}from"./hessian-DcDS26yy.js";import{d as X,i as J,r as Q,t,f as ee,b as te,c as re,a as I,g as oe}from"./nav-C484Wxoo.js";import{P as se}from"./progressTracker-B-hnyoY9.js";import"./modalDialog-6iQZeHaI.js";const l=U,O=[{id:"h2",label:"H₂",desc:"freq.descH2",charge:0,atomicNumbers:[1,1],estTime:"<1s",coords:[0,0,0,0,0,.7122*l]},{id:"lih",label:"LiH",desc:"Rₑ=1.596Å",charge:0,atomicNumbers:[3,1],estTime:"~1s",coords:[0,0,0,0,0,1.596*l]},{id:"hf",label:"HF",desc:"Rₑ=0.956Å",charge:0,atomicNumbers:[1,9],estTime:"~2s",coords:[0,0,0,0,0,.9555*l]},{id:"n2",label:"N₂",desc:"freq.descN2",charge:0,atomicNumbers:[7,7],estTime:"~6s",coords:[0,0,0,0,0,1.098*l]},{id:"co",label:"CO",desc:"Rₑ=1.128Å",charge:0,atomicNumbers:[6,8],estTime:"~6s",coords:[0,0,0,0,0,1.128*l]},{id:"h2o",label:"H₂O",desc:"freq.descH2O",charge:0,atomicNumbers:[8,1,1],estTime:"~6s",coords:[0,0,.127*l,0,.758*l,-.509*l,0,-.758*l,-.509*l]},{id:"hcn",label:"HCN",desc:"freq.descHCN",charge:0,atomicNumbers:[1,6,7],estTime:"~12s",coords:[0,0,0,0,0,1.066*l,0,0,(1.066+1.156)*l]},{id:"co2",label:"CO₂",desc:"freq.descCO2",charge:0,atomicNumbers:[8,6,8],estTime:"~12s",coords:[0,0,-1.162*l,0,0,0,0,0,1.162*l]},{id:"bh3",label:"BH₃",desc:"freq.descBH3",charge:0,atomicNumbers:[5,1,1,1],estTime:"~8s",coords:(()=>{const i=1.19*l;return[0,0,0,i,0,0,-i*.5,i*Math.sqrt(3)/2,0,-i*.5,-i*Math.sqrt(3)/2,0]})()},{id:"c2h2",label:"C₂H₂",desc:"freq.descC2H2",charge:0,atomicNumbers:[1,6,6,1],estTime:"~16s",coords:[0,0,0,0,0,1.06*l,0,0,(1.06+1.2)*l,0,0,(1.06+1.2+1.06)*l]},{id:"nh3",label:"NH₃",desc:"freq.descNH3",charge:0,atomicNumbers:[7,1,1,1],estTime:"~15s",coords:(()=>{const i=1.012*l,r=107*Math.PI/180,e=i*Math.cos(r),d=i*Math.sin(r);return[0,0,0,d,0,e,-d*.5,d*Math.sqrt(3)/2,e,-d*.5,-d*Math.sqrt(3)/2,e]})()},{id:"ch4",label:"CH₄",desc:"freq.descCH4",charge:0,atomicNumbers:[6,1,1,1,1],estTime:"~25s",coords:(()=>{const i=1.089*l/Math.sqrt(3);return[0,0,0,i,i,i,i,-i,-i,-i,i,-i,-i,-i,i]})()}];let M=O[0],G=!0,S=!1;const z=new V;let R="HF",F=null,_="";function ie(){B("compact",`
    .opt-controls {
      flex: 0 0 260px;
    }
    .opt-results-panel {
      flex: 1;
      min-width: 0;
    }
    .opt-scenario-card.disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .opt-scenario-card.disabled:hover {
      background: transparent;
      border-color: var(--color-border);
    }
    .est-time {
      font-size: 0.65rem;
      color: var(--color-text-dim);
      margin-left: auto;
    }
    .opt-run-btn {
      width: 100%;
      margin-top: 12px;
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
    .opt-hint {
      color: var(--color-text-dim);
      font-size: 0.85rem;
      padding: 40px 20px;
      text-align: center;
    }
    .freq-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.78rem;
      margin-bottom: 10px;
    }
    .freq-table th,
    .freq-table td {
      padding: 3px 6px;
      text-align: left;
      border-bottom: 1px solid var(--color-border);
    }
    .freq-table th {
      font-size: 0.7rem;
      color: var(--color-text-dim);
      font-weight: 500;
    }
    .thermo-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.78rem;
    }
    .thermo-table td {
      padding: 2px 6px;
    }
    .thermo-table td:first-child {
      color: var(--color-text-dim);
    }
    .section-title {
      font-size: 0.82rem;
      font-weight: 600;
      margin: 12px 0 6px;
      color: var(--color-text);
    }
    .section-title:first-child {
      margin-top: 0;
    }
  `)}const q=document.getElementById("app");function T(){q.innerHTML=`
    <div class="opt-page">
      ${Q("freqanalysis")}
      <div class="opt-content">
        <div class="opt-panel opt-controls">
          <h2>${t("gopt.molecule")}</h2>
          <div class="opt-scenario-grid" id="scen-grid"></div>
          <div style="margin-top:8px;font-size:0.72rem;color:var(--color-text-dim);">${t("common.basisSTO3G")}</div>
          <label style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:0.78rem;cursor:pointer;">
            <input type="checkbox" id="opt-geom-check" ${G?"checked":""} ${S?"disabled":""}>
            ${t("freq.optimizeFirst")}
          </label>
          <div class="theory-row" style="margin:8px 0;display:flex;align-items:center;gap:8px;font-size:0.9rem;">
            <label for="theory-sel">${t("common.theory")}:</label>${j("theory-sel",R,"",D)}
          </div>
          <button id="run-btn" class="opt-run-btn" ${S?"disabled":""}>
            ${S?t("freq.running"):t("freq.run")}
          </button>
          <div id="progress-area"></div>
        </div>
        <div class="opt-panel opt-results-panel">
          <div id="results-area">
            ${!F&&!S?`<p class="opt-hint">${t("freq.waiting")}</p>`:""}
          </div>
        </div>
      </div>
    </div>`,ie();const i=e=>R!=="HF"&&e>=4,r=q.querySelector("#scen-grid");for(const e of O){const d=document.createElement("div"),p=i(e.atomicNumbers.length);d.className="opt-scenario-card"+(e.id===M.id?" selected":"")+(p?" disabled":""),d.innerHTML=`<strong>${e.label}</strong><span class="conv-desc">${t(e.desc)}</span><span class="est-time">${e.estTime}</span>`,p&&(d.title=I("freq.tooSlow",{n:e.atomicNumbers.length})),d.addEventListener("click",()=>{S||p||(M=e,F=null,T())}),r.appendChild(d)}ee(r,{label:t("gopt.molecule")}),q.querySelector("#nav-theme").addEventListener("click",()=>{te(),T()}),q.querySelector("#nav-lang").addEventListener("click",()=>{re(),T()}),W(q,"theory-sel",S,e=>{if(R=e,F=null,R!=="HF"&&M.atomicNumbers.length>=4){const d=O.find(p=>p.atomicNumbers.length<4);d&&(M=d)}T()}),q.querySelector("#run-btn").addEventListener("click",()=>{S||ae()}),q.querySelector("#opt-geom-check").addEventListener("change",e=>{G=e.target.checked,F=null,T(),q.querySelector("#opt-geom-check")?.focus()}),F&&ne()}async function ae(){S=!0,z.begin(),F=null,T();const i=[{id:"setup",label:t("progress.setup")},...G?[{id:"geomopt",label:t("freq.stepGeomopt")}]:[],{id:"scf",label:t("progress.scf")},{id:"hessian",label:t("progress.hessian")},{id:"freq",label:t("freq.stepFreq")},{id:"thermo",label:t("freq.stepThermo")}],r=new se(i,()=>z.stop());try{const e=M,d=performance.now();r.startStep("setup");const p=n=>e.atomicNumbers.map((w,m)=>({atomicNumber:w,coordinate:{x:n[3*m],y:n[3*m+1],z:n[3*m+2]},atomIndex:m})),o=n=>({basis:"STO-3G",atoms:p(n),charge:e.charge,multiplicity:1,theory:R}),A=n=>{n.type==="backend"&&r.setBackend(n.backend==="wasm-simd"||n.backend==="wasm"?n.backend:"js")};let h=new Float64Array(e.coords);if(r.completeStep("setup"),G){r.startStep("geomopt");const n=.001,w=30;let m=NaN,g=NaN;for(let E=0;E<w;E++){const N=await z.scf({...o(h),gradient:!0},A);g=N.energy;const k=N.gradient;let C=0;for(let x=0;x<k.length;x++)C=Math.max(C,Math.abs(k[x]));if(r.updateStep("geomopt",`iter ${E+1}  E=${g.toFixed(6)}  |F|=${C.toExponential(2)}`),C<n)break;let v=.5;const L=-k.reduce((x,s)=>x+s*s,0);let b=!1;for(let x=0;x<5;x++){const s=new Float64Array(h.length);for(let u=0;u<h.length;u++)s[u]=h[u]-v*k[u];const{energy:$}=await z.scf(o(s));if($<=g+1e-4*v*L){h=s,b=!0;break}v*=.5}if(!b||!isNaN(m)&&Math.abs(g-m)<1e-8)break;m=g}r.completeStep("geomopt",`E=${g.toFixed(6)} Eh`)}r.startStep("scf");const{energy:H}=await z.scf(o(h),n=>{A(n),n.type==="iteration"&&r.updateStep("scf",`dE = ${n.deltaE.toExponential(2)}`)});r.completeStep("scf",`E = ${H.toFixed(8)} Eh`),r.startStep("hessian");const f=h,c=await z.hessian(o(f),n=>{n.type==="progress"&&r.updateStep("hessian",n.message)});r.completeStep("hessian"),r.startStep("freq");const y=c.frequencies.filter(n=>n!==0).length;r.completeStep("freq",I("freq.modes",{n:y})),r.startStep("thermo");const a=Y(c.frequencies,c.masses,f,e.atomicNumbers.length,H,298.15,1);r.completeStep("thermo",`ZPE = ${a.ZPE.toFixed(2)} kcal/mol`),_=((performance.now()-d)/1e3).toFixed(1),F={hess:c,thermo:a,energy:H},setTimeout(()=>r.close(),800)}catch(e){e instanceof Z?r.cancel():(r.failRemaining(),console.error(e),setTimeout(()=>r.close(),2e3))}S=!1,T()}function ne(){if(!F)return;const i=q.querySelector("#results-area");if(!i)return;const{hess:r,thermo:e,energy:d}=F,p=oe();let o="";o+=`<div class="section-title">${M.label} / ${K(R)} / STO-3G &nbsp; <span style="font-weight:400;font-size:0.72rem;color:var(--color-text-dim);">(${_}s)</span></div>`,o+=`<div style="font-size:0.78rem;margin-bottom:10px;">E<sub>elec</sub> = ${d.toFixed(8)} Eh</div>`,o+=`<div class="section-title">${t("freq.frequencies")}</div>`,o+=`<table class="freq-table"><tr><th>#</th><th>${t("res.colFreq")}</th><th>${t("res.colIR")}</th><th>${t("res.colType")}</th></tr>`;let A=1;for(let c=0;c<r.frequencies.length;c++){const y=r.frequencies[c];if(y===0)continue;const a=r.intensities[c],n=y<0?t("res.imaginary"):t("res.real");o+=`<tr${y<0?' style="color:var(--color-error)"':""}>`,o+=`<td>${A++}</td><td>${Math.abs(y).toFixed(1)}</td><td>${a.toFixed(1)}</td><td>${n}</td></tr>`}o+="</table>";const h=[],H=[];for(let c=0;c<r.frequencies.length;c++)r.frequencies[c]>0&&r.intensities[c]>.01&&(h.push(r.frequencies[c]),H.push(r.intensities[c]));if(h.length>0){const a={l:45,r:15,t:24,b:36},n=520-a.l-a.r,w=180-a.t-a.b,m=400,g=Math.max(5e3,...h)+200,E=30,N=300,k=new Float64Array(N);for(let s=0;s<N;s++){const $=m+(g-m)*s/(N-1);for(let u=0;u<h.length;u++){const P=$-h[u];k[s]+=H[u]*E*E/(P*P+E*E)}}const C=Math.max(...k)||1,v=s=>a.l+(s-m)/(g-m)*n,L=s=>a.t+s/C*w;let b=`<svg viewBox="0 0 520 180" style="width:100%;max-width:520px;background:${p.surface};border:1px solid var(--color-border);border-radius:6px;margin:8px 0;">`;b+=`<text x="${520/2}" y="15" text-anchor="middle" font-size="11" fill="${p.titleSvg}" font-weight="600">${t("res.irSpectrum")}</text>`,b+=`<line x1="${a.l}" y1="${a.t}" x2="${a.l}" y2="${180-a.b}" stroke="var(--color-border)"/>`,b+=`<line x1="${a.l}" y1="${180-a.b}" x2="${520-a.r}" y2="${180-a.b}" stroke="var(--color-border)"/>`,b+=`<text x="${a.l+n/2}" y="175" text-anchor="middle" font-size="9" fill="${p.dim}">${t("res.wavenumber")}</text>`,b+=`<text x="8" y="${a.t+w/2}" text-anchor="middle" font-size="8" fill="${p.dim}" transform="rotate(-90,8,${a.t+w/2})">${t("res.absorbance")}</text>`;for(let s=500;s<=g;s+=500){if(s<m)continue;const $=v(s);b+=`<line x1="${$}" y1="${180-a.b}" x2="${$}" y2="${180-a.b+3}" stroke="var(--color-border)"/>`,b+=`<text x="${$}" y="${180-a.b+13}" text-anchor="middle" font-size="7" fill="${p.dim}">${s}</text>`}const x=Array.from(k).map((s,$)=>{const u=m+(g-m)*$/(N-1);return`${v(u).toFixed(1)},${L(s).toFixed(1)}`});b+=`<polygon points="${v(m).toFixed(1)},${a.t} ${x.join(" ")} ${v(g).toFixed(1)},${a.t}" fill="${p.accent}" opacity="0.15"/>`,b+=`<polyline points="${x.join(" ")}" fill="none" stroke="${p.accent}" stroke-width="1.5"/>`;for(let s=0;s<h.length;s++){if(H[s]<C*.05)continue;const $=v(h[s]),u=L(H[s]);b+=`<text x="${$}" y="${Math.max(u-4,a.t+10)}" text-anchor="middle" font-size="7.5" fill="${p.titleSvg}">${h[s].toFixed(0)}</text>`}b+="</svg>",o+=b}else o+=`<div style="font-size:0.78rem;color:var(--color-text-dim);margin:8px 0;padding:10px;background:var(--color-surface-alt);border-radius:6px;">${t("freq.noIR")}</div>`;o+=`<div class="section-title">${t("res.thermo")} (${e.temperature.toFixed(1)} K, ${e.pressure.toFixed(0)} atm)</div>`,o+='<table class="thermo-table">';const f=(c,y)=>`<tr><td>${c}</td><td>${y}</td></tr>`;o+=f(t("res.thermoZPE"),`${e.ZPE.toFixed(2)} kcal/mol`),o+=f(t("freq.thermalEnergy"),`${e.thermalCorr.toFixed(6)} Eh`),o+=f(t("freq.thermalEnthalpy"),`${e.enthalpyCorr.toFixed(6)} Eh`),o+=f(t("freq.thermalGibbs"),`${e.gibbsCorr.toFixed(6)} Eh`),o+='<tr><td colspan="2" style="border-top:1px solid var(--color-border);height:6px;"></td></tr>',o+=f(t("freq.eThermal"),`${e.E_tot.toFixed(6)} Eh`),o+=f(`H (${t("res.thermoH")})`,`${e.H.toFixed(6)} Eh`),o+=f(`G (${t("res.thermoG")})`,`${e.G.toFixed(6)} Eh`),o+='<tr><td colspan="2" style="border-top:1px solid var(--color-border);height:6px;"></td></tr>',o+=f(t("freq.sTotal"),`${e.S_tot.toFixed(2)} cal/(mol·K)`),o+=f(`&nbsp;&nbsp;${t("res.thermoSTrans")}`,`${e.S_trans.toFixed(2)}`),o+=f(`&nbsp;&nbsp;${t("res.thermoSRot")} (σ = ${e.symmetryNumber})`,`${e.S_rot.toFixed(2)}`),o+=f(`&nbsp;&nbsp;${t("res.thermoSVib")}`,`${e.S_vib.toFixed(2)}`),o+=f(`Cᵥ (${t("res.thermoCv")})`,`${e.Cv_tot.toFixed(2)} cal/(mol·K)`),o+="</table>",i.innerHTML=o}X();J();T();
