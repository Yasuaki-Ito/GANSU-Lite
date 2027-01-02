import{e as I}from"./escapeHtml-jWC1LhoW.js";import{p as A}from"./parseXYZ-CkFtQOke.js";import{l as D,o as q,m as Ie,u as Ae,h as je,n as Ne,K as Oe,L as Te,M as He}from"./ri-CZ3NpbW2.js";import{c as ze}from"./gradient-CI1Hal0A.js";import{c as Pe}from"./hessian-APD-bpXK.js";import"./properties-Bnk0cHon.js";const Ge="modulepreload",Ue=function(e){return"/GANSU-Lite/"+e},ie={},We=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){let u=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),i=r?.nonce||r?.getAttribute("nonce");o=u(n.map(l=>{if(l=Ue(l),l in ie)return;ie[l]=!0;const c=l.endsWith(".css"),m=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${m}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":Ge,c||(d.as="script"),d.crossOrigin="",d.href=l,i&&d.setAttribute("nonce",i),document.head.appendChild(d),c)return new Promise((p,f)=>{d.addEventListener("load",p),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return o.then(r=>{for(const i of r||[])i.status==="rejected"&&a(i.reason);return t().catch(a)})};function te(){const e=navigator;return{ua:e.userAgent,platform:e.platform??"unknown",deviceMemoryGB:e.deviceMemory??null,hardwareConcurrency:e.hardwareConcurrency??0,screen:`${screen.width}×${screen.height}`,language:e.language||"unknown",timestamp:new Date().toISOString()}}function he(){try{const e=performance.getEntriesByType("navigation")[0];return e?Math.round(e.loadEventEnd-e.fetchStart):null}catch{return null}}const O=.9572,T=104.52*Math.PI/180,H=3,Je=[["O",0,0,0],["H",O*Math.sin(T/2),0,O*Math.cos(T/2)],["H",-O*Math.sin(T/2),0,O*Math.cos(T/2)]];function De(e){const t=Math.ceil(Math.cbrt(e))+1,n=[];for(let s=-t;s<=t;s++)for(let o=-t;o<=t;o++)for(let a=-t;a<=t;a++)n.push([s,o,a]);return n.sort((s,o)=>{const a=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],r=o[0]*o[0]+o[1]*o[1]+o[2]*o[2];return a!==r?a-r:s[2]!==o[2]?s[2]-o[2]:s[1]!==o[1]?s[1]-o[1]:s[0]-o[0]}),n.slice(0,e)}function qe(e){const t=Math.PI*(3-Math.sqrt(5));return[e*t,e*1.2345678,e*.7654321]}function Ye(e,[t,n,s]){const o=(r,i)=>[r[0]*Math.cos(i)-r[1]*Math.sin(i),r[0]*Math.sin(i)+r[1]*Math.cos(i),r[2]];return o(((r,i)=>[r[0]*Math.cos(i)+r[2]*Math.sin(i),r[1],-r[0]*Math.sin(i)+r[2]*Math.cos(i)])(o([e[0],e[1],e[2]],s),n),t)}function Ve(e){const t=De(e),n=[];for(let s=0;s<e;s++){const[o,a,r]=t[s],i=qe(s),u=o*H,l=a*H,c=r*H;for(const[m,d,p,f]of Je){const[g,w,y]=Ye([d,p,f],i);n.push(`${m.padEnd(2)} ${(u+g).toFixed(6).padStart(12)} ${(l+w).toFixed(6).padStart(12)} ${(c+y).toFixed(6).padStart(12)}`)}}return`${e*3}
(H2O)${e} — cubic lattice a=${H} A, golden-angle orientations
${n.join(`
`)}`}const ce=1.526,k=1.09,Xe=109.47*Math.PI/180;function Ze(e){const t=Xe/2,n=ce*Math.sin(t),s=ce*Math.cos(t),o=[];for(let c=0;c<e;c++)o.push([c*n,0,c%2===0?0:s]);const a=[];for(const c of o)a.push(_("C",c));for(let c=0;c<e;c++){const[m,d,p]=o[c],f=c%2===0?1:-1,g=p+f*k*Math.cos(t),w=k*Math.sin(t);a.push(_("H",[m,d+w,g])),a.push(_("H",[m,d-w,g]))}const r=o[0],i=o[e-1],u=[-Math.sin(t),0,e>1&&o[1][2]>r[2]?-Math.cos(t):Math.cos(t)],l=[Math.sin(t),0,e>1&&o[e-2][2]>i[2]?-Math.cos(t):Math.cos(t)];return a.push(_("H",[r[0]+k*u[0],r[1],r[2]+k*u[2]])),a.push(_("H",[i[0]+k*l[0],i[1],i[2]+k*l[2]])),`${e+2*e+2}
C${e}H${2*e+2} all-anti
${a.join(`
`)}`}function _(e,[t,n,s]){return`${e.padEnd(2)} ${t.toFixed(6).padStart(12)} ${n.toFixed(6).padStart(12)} ${s.toFixed(6).padStart(12)}`}const B=[{id:"water",label:"Water cluster (H₂O)ₙ",name:e=>`(H2O)${e}`,natoms:e=>3*e,xyz:Ve,ladder:[1,2,3,4,5,6,7,8,9,10,12,14,16,18,20,24,28,32]},{id:"alkane",label:"n-Alkane CₙH₂ₙ₊₂",name:e=>`C${e}H${2*e+2}`,natoms:e=>3*e+2,xyz:Ze,ladder:[1,2,3,4,5,6,7,8,9,10,12,14,16,18,20]}],se="gansu-stress-v1",ne="gansu-stress-probe-v1",ye=180,K="6-31g(d,p)",le=3e3;function Ke(){try{const e=localStorage.getItem(se);return e?JSON.parse(e):null}catch{return null}}function P(e){try{localStorage.setItem(se,JSON.stringify(e))}catch{}}function Qe(){try{localStorage.removeItem(se)}catch{}}function ge(e){const t=e*(e+1)/2;return t*(t+1)/2*8}function $(e){return e==null?"—":e<1024**2?`${(e/1024).toFixed(0)} KB`:e<1024**3?`${(e/1024**2).toFixed(0)} MB`:`${(e/1024**3).toFixed(2)} GB`}function we(e){return e==null?"—":(e/1e3).toFixed(2)}const oe={ok:"ok",timeout:"timeout (exceeded budget)",error:"error / OOM","worker-died":"worker killed (OOM)","tab-crash":"tab crash"};function de(e,t,n,s,o,a){return new Promise(r=>{const i=new Worker(new URL("/GANSU-Lite/assets/stressWorker-ChjJ8L6w.js",import.meta.url),{type:"module"});let u=!1;const l=performance.now();let c=l,m="no progress reported",d=null;const p=y=>{u||(u=!0,clearTimeout(g),i.terminate(),a(null),r(y))};a(()=>p("stopped"));const f=()=>({nbasis:d,totalMs:null,scfMs:null,iterations:null,converged:null,energy:null,eriBytes:d==null?null:ge(d),heapUsedBytes:null,heapLimitBytes:null}),g=setTimeout(()=>{const y=(performance.now()-c)/1e3;p({...f(),status:"timeout",totalMs:performance.now()-l,detail:`exceeded ${(n/1e3).toFixed(0)} s budget; silent for ${y.toFixed(0)} s after "${m}"`+(y>30?" — the worker had gone quiet, so it may have been killed rather than merely slow":" — the worker was still reporting progress, so this is genuine slowness, not a crash")})},n);i.onmessage=y=>{const h=y.data;if(c=performance.now(),h.type==="progress"){const M=/(\d+) basis functions/.exec(h.message);M&&(d=Number(M[1])),m=h.message,o(h.message,h.elapsedMs);return}if(h.type==="done"){p({status:"ok",nbasis:h.nbasis,totalMs:h.totalMs,scfMs:h.scfMs,iterations:h.iterations,converged:h.converged,energy:h.energy,eriBytes:h.eriBytes,heapUsedBytes:h.heapUsedBytes,heapLimitBytes:h.heapLimitBytes,...h.converged?{}:{detail:"SCF did not converge"}});return}h.type==="error"&&p({...f(),status:"error",nbasis:h.nbasis??d,totalMs:h.elapsedMs,detail:`${h.name}: ${h.message} (phase: ${h.phase})`})},i.onerror=y=>{p({...f(),status:"worker-died",totalMs:performance.now()-l,detail:y.message||"worker terminated by the browser"})};const w={type:"stress-run",xyzText:e,basisGBS:t,charge:0,eriBackend:"auto",baseUrl:"/GANSU-Lite/",...s?{dftConfig:{functional:"B3LYP",gridLevel:"medium"}}:{}};i.postMessage(w)})}function et(){const e=new Set;for(const t of B[0].ladder)e.add(t*25);return[...e].filter(t=>t<=300).sort((t,n)=>t-n)}function tt(e,t){return new Promise(n=>{const s=new Worker(new URL("/GANSU-Lite/assets/stressWorker-ChjJ8L6w.js",import.meta.url),{type:"module"});let o=0,a=!1;const r=()=>{a||(a=!0,clearTimeout(u),s.terminate(),n())},i=c=>{if(!a){if(o<e.length){const m=e[o],d=ge(m);t({nbasis:m,bytes:d,peakBytes:d*2,ok:!1,ms:0,verdict:"failed",failedStage:"js-copy",detail:`the browser killed the worker while it was holding this size — the device could not keep ${$(d*2)} resident (${c})`})}r()}},u=setTimeout(()=>i("no response"),le*e.length+12e4);s.onmessage=c=>{const m=c.data;if(m.type==="probe-result"){o++,t({nbasis:m.nbasis,bytes:m.bytes,peakBytes:m.peakBytes,ok:m.ok,ms:m.ms,verdict:m.verdict,...m.failedStage?{failedStage:m.failedStage}:{},...m.detail?{detail:m.detail}:{}});return}m.type==="probe-done"&&r()},s.onerror=c=>i(c.message||"worker error");const l={type:"memory-probe",nbasisLadder:e,baseUrl:"/GANSU-Lite/",holdMs:le};s.postMessage(l)})}function ve(e,t){const n=t.verdict==="ok",s=t.verdict==="ok"?"held: wasm array + JS copy":t.verdict==="unavailable"?"WASM unavailable":t.failedStage==="js-copy"?"FAILED on the JS copy — device memory cap":"FAILED in wasm — address space",o=document.createElement("tr");o.innerHTML=`<td class="num">${t.nbasis||"—"}</td><td class="num">${t.bytes?$(t.bytes):"—"}</td><td class="num">${t.peakBytes?$(t.peakBytes):"—"}</td><td class="num">${t.ms.toFixed(0)}</td><td${n?"":' class="cb-err"'}>${s}${t.detail?`<br><span class="cb-err">${I(t.detail)}</span>`:""}</td>`,e.appendChild(o)}let x=[];function st(e){try{localStorage.setItem(ne,JSON.stringify(e))}catch{}}function nt(){try{const e=localStorage.getItem(ne);return e?JSON.parse(e):[]}catch{return[]}}async function ot(){const e=document.getElementById("cb-stress-probe"),t=document.getElementById("cb-probe-body"),n=document.getElementById("cb-probe-section");e&&(e.disabled=!0),n&&(n.style.display=""),t&&(t.innerHTML=""),x=[],v("probing memory ceiling…");const s=et();await tt(s,i=>{x.push(i),st(x),t&&ve(t,i)});const o=x.filter(i=>i.verdict==="ok"),a=x.find(i=>i.verdict!=="ok"),r=document.getElementById("cb-probe-summary");if(r){const i=o.length?o[o.length-1]:null,u=x.find(l=>l.verdict==="unavailable");if(u)r.textContent=`No WASM on this device, so there is no wasm32 ceiling to measure — it runs the JS backend, whose limit is device RAM and shows up in the ladder above. ${u.detail??""}`;else if(!i)r.textContent="Could not allocate even the smallest probe array — something is wrong.";else{const l=a?a.failedStage==="js-copy"?`${a.nbasis} failed while taking the JS copy — this device's own memory cap, not the wasm32 address space, is what stops it (needed ${$(a.peakBytes)})`:`${a.nbasis} failed inside wasm — the module's 4 GiB address space ran out (needed ${$(a.bytes)} in one block)`:`the ladder ran out at ${i.nbasis} basis functions without the allocator refusing`;r.textContent=`Memory ceiling: ${a?"":"≥ "}${i.nbasis} basis functions — the SCF's peak of ${$(i.peakBytes)} (a ${$(i.bytes)} ERI array in wasm plus its JS copy) is held successfully; ${l}.`}}v("memory probe done"),b.output&&ae(),e&&(e.disabled=!1)}function Me(e,t){let n=null;for(const s of e)if(!(s.status!=="ok"||s.totalMs==null)){if(s.totalMs/1e3>t)break;n=s}return n}function at(e,t){if(e.length<2||t.nbasis==null)return null;const n=e[e.length-2],s=e[e.length-1];if(n.nbasis==null||s.nbasis==null||n.totalMs==null||s.totalMs==null||n.nbasis>=s.nbasis||s.nbasis>=t.nbasis||n.totalMs<=0)return null;const o=Math.log(s.totalMs/n.totalMs)/Math.log(s.nbasis/n.nbasis);return!Number.isFinite(o)||o<=0?null:{seconds:s.totalMs*Math.pow(t.nbasis/s.nbasis,o)/1e3,exponent:o}}function rt(e,t){const n=e.filter(r=>r.status==="ok"),s=n.length?n[n.length-1]:null,o=e.find(r=>r.status!=="ok")??null;let a=null;if(o&&o.status==="timeout"){const r=at(n,o);r&&(a={estimatedSeconds:r.seconds,budgetSeconds:t,exponent:r.exponent,fragile:r.seconds<1.25*t})}return{borderline:a,largestCompleted:s&&s.nbasis!=null&&s.totalMs!=null?{name:s.name,natoms:s.natoms,nbasis:s.nbasis,seconds:+(s.totalMs/1e3).toFixed(1)}:null,firstFailure:o?{name:o.name,natoms:o.natoms,nbasis:o.nbasis,mode:oe[o.status]}:null}}let b={series:B[0],points:[],running:!1,stopRequested:!1,stopActive:null,output:null};function it(){return`
    <section class="cb-panel">
      <h2>Stress test — how large a system does this device survive?</h2>
      <p class="cb-note">
        Runs a monotonically growing series at RHF/6-31G(d,p) until the device fails, and records
        the failure mode. Each point runs in a fresh Web Worker with a wall-clock budget, so an
        out-of-memory abort or a run that is simply too slow is captured instead of taking the page
        down. Progress is checkpointed to this browser's local storage after every point — if the
        tab does die, reload and the lost point is reported as a tab crash.
      </p>
      <div id="cb-stress-recovered" class="cb-note" style="display:none;color:var(--color-error,#e05050)"></div>
      <div class="cb-stress-controls">
        <label>Series
          <select id="cb-stress-series">
            ${B.map(e=>`<option value="${e.id}">${e.label}</option>`).join("")}
          </select>
        </label>
        <label>Theory
          <select id="cb-stress-theory">
            <option value="rhf">RHF/6-31G(d,p)</option>
            <option value="b3lyp">B3LYP/6-31G(d,p)</option>
          </select>
        </label>
        <label>Budget per point (s)
          <input id="cb-stress-budget" type="number" min="10" max="3600" step="10" value="${ye}">
        </label>
        <label>Ladder (n)
          <input id="cb-stress-ladder" type="text" value="${B[0].ladder.join(", ")}">
        </label>
      </div>
      <div style="margin:10px 0 8px">
        <button id="cb-stress-run">Run stress test</button>
        <button id="cb-stress-stop" disabled>Stop</button>
        <button id="cb-stress-reset">Clear saved progress</button>
        <span id="cb-stress-status" class="cb-wl-status" style="margin-left:10px"></span>
      </div>
      <div style="overflow-x:auto">
        <table class="cb-results-table" style="font-size:0.8rem">
          <thead><tr>
            <th>System</th><th class="num">Atoms</th><th class="num">Basis fns</th>
            <th class="num">ERI array</th><th class="num">Iters</th>
            <th class="num">Time (s)</th><th>Status</th>
          </tr></thead>
          <tbody id="cb-stress-body"></tbody>
        </table>
      </div>
      <h3 style="font-size:0.95rem;margin:16px 0 4px">Hard memory ceiling</h3>
      <p class="cb-note">
        The SCF's peak footprint is <em>two</em> copies of the unique-ERI array (N⁴/8 doubles each):
        one inside the WASM module's linear memory, plus the JS <code>Float64Array</code> it is
        sliced into — and wasm memory never shrinks, so both stay resident. The probe reproduces
        exactly that pair, at each size, and holds it resident for 3 s — seconds instead of the tens
        of minutes an SCF would take, but long enough that a pressure-based tab killer gets the same
        chance at it. It reports which half gave out, because the two answer different questions:
        failing <em>inside wasm</em> means the 4 GiB address space ran out (what stops a desktop),
        while failing <em>on the JS copy</em> means the device's own memory cap did (what stops a
        phone). Synthetic substitutes do not work — a lone JS array or a bare
        <code>WebAssembly.Memory</code> both claim success where the real calculation dies.
      </p>
      <button id="cb-stress-probe">Probe memory ceiling</button>
      <div id="cb-probe-section" style="display:none;margin-top:10px">
        <table class="cb-results-table" style="font-size:0.8rem;max-width:520px">
          <thead><tr><th class="num">Basis fns</th><th class="num">ERI array</th><th class="num">Peak held</th><th class="num">ms</th><th>Result</th></tr></thead>
          <tbody id="cb-probe-body"></tbody>
        </table>
        <p id="cb-probe-summary" class="cb-note"></p>
      </div>

      <div id="cb-stress-summary" style="display:none">
        <h3 style="font-size:0.95rem;margin:14px 0 6px">Row for the paper table</h3>
        <label style="font-size:0.78rem;color:var(--color-text-dim);display:block;margin-bottom:8px">
          Practical limit measured at a patience threshold of
          <input id="cb-stress-threshold" type="number" min="1" max="3600" step="10" value="180"
                 style="width:80px;background:var(--color-input);color:var(--color-text);border:1px solid var(--color-border);border-radius:5px;padding:3px 6px">
          s — applied to the recorded timings, so every device can be compared at the
          same threshold no matter what budget its ladder ran with.
        </label>
        <pre id="cb-stress-row" class="cb-stress-row"></pre>
        <button id="cb-stress-copy-row">Copy row</button>
        <button id="cb-stress-copy-json">Copy JSON</button>
        <button id="cb-stress-download-json">Download JSON</button>
        <button id="cb-stress-download-csv">Download CSV</button>
      </div>
    </section>
  `}function ct(e){const t=a=>document.getElementById(a),n=t("cb-stress-series"),s=t("cb-stress-ladder");n?.addEventListener("change",()=>{const a=B.find(r=>r.id===n.value);a&&s&&(b.series=a,s.value=a.ladder.join(", "))}),t("cb-stress-run")?.addEventListener("click",()=>{mt(e)}),t("cb-stress-stop")?.addEventListener("click",()=>{b.stopRequested=!0,v("stopping…"),b.stopActive?.()}),t("cb-stress-reset")?.addEventListener("click",()=>{Qe();try{localStorage.removeItem(ne)}catch{}x=[],b.points=[],b.output=null,W();const a=t("cb-stress-recovered");a&&(a.style.display="none");const r=t("cb-stress-summary");r&&(r.style.display="none"),v("saved progress cleared")}),t("cb-stress-probe")?.addEventListener("click",()=>{ot()}),t("cb-stress-threshold")?.addEventListener("input",ae),t("cb-stress-copy-row")?.addEventListener("click",()=>ue(Se())),t("cb-stress-copy-json")?.addEventListener("click",()=>ue(JSON.stringify(b.output,null,2))),t("cb-stress-download-json")?.addEventListener("click",()=>me("stress-test.json",JSON.stringify(b.output,null,2),"application/json")),t("cb-stress-download-csv")?.addEventListener("click",()=>me("stress-test.csv",bt(b.output),"text/csv")),lt();const o=nt();if(o.length){x=o;const a=document.getElementById("cb-probe-section"),r=document.getElementById("cb-probe-body");if(a&&r){a.style.display="";for(const i of o)ve(r,i)}}}function lt(){const e=Ke();if(!e)return;b.points=e.points??[];const t=B.find(n=>n.id===e.seriesId);if(t&&(b.series=t),e.inFlight){const n=e.inFlight;if(!b.points.some(o=>o.n===n.n)){const o=n.nbasis??null,a=o==null?null:o*(o+1)/2;b.points.push({n:n.n,name:n.name,natoms:n.natoms,nbasis:o,status:"tab-crash",totalMs:null,scfMs:null,iterations:null,converged:null,energy:null,eriBytes:a==null?null:a*(a+1)/2*8,heapUsedBytes:null,heapLimitBytes:null,detail:"tab died while this point was running"})}const s=document.getElementById("cb-stress-recovered");s&&(s.style.display="",s.textContent=`Recovered from a previous session: the tab died while running ${n.name}. Results up to that point are restored below and ${n.name} is recorded as a tab crash.`),P({...e,points:b.points,inFlight:null})}b.points.length&&W()}function v(e){const t=document.getElementById("cb-stress-status");t&&(t.textContent=e)}async function dt(){const e=await fetch(`/GANSU-Lite/basis/${K}.gbs`);if(!e.ok)throw new Error(`Cannot load basis ${K}: HTTP ${e.status}`);return e.text()}function ut(e,t){const n=e.split(/[,\s]+/).map(s=>parseInt(s,10)).filter(s=>Number.isFinite(s)&&s>0);return n.length?n:t}async function mt(e){if(b.running)return;const t=document.getElementById("cb-stress-run"),n=document.getElementById("cb-stress-stop"),s=Math.max(10,Number(document.getElementById("cb-stress-budget")?.value)||ye),o=document.getElementById("cb-stress-theory")?.value==="b3lyp",a=ut(document.getElementById("cb-stress-ladder")?.value??"",b.series.ladder);b.running=!0,b.stopRequested=!1,b.points=[],b.output=null,t&&(t.disabled=!0),n&&(n.disabled=!1),W();let r;try{v("loading basis set…"),r=await dt()}catch(c){v(`FAILED: ${c instanceof Error?c.message:String(c)}`),b.running=!1,t&&(t.disabled=!1),n&&(n.disabled=!0);return}const i=b.series,u=o?"B3LYP":"RHF",l=s*1e3;try{v("warm-up…"),await de(i.xyz(a[0]),r,l,o,()=>{},c=>{b.stopActive=c})}catch{}for(const c of a){if(b.stopRequested){v("stopped");break}const m=i.name(c),d=i.natoms(c),p={n:c,name:m,natoms:d,startedAt:Date.now(),nbasis:null},f=()=>P({seriesId:i.id,method:u,budgetSeconds:s,points:b.points,inFlight:p});f(),v(`${m} — starting…`);const g=await de(i.xyz(c),r,l,o,(y,h)=>{if(p.nbasis==null){const M=/(\d+) basis functions/.exec(y);M&&(p.nbasis=Number(M[1]),f())}v(`${m} — ${y} (${(h/1e3).toFixed(1)} s)`)},y=>{b.stopActive=y});if(g==="stopped"){P({seriesId:i.id,method:u,budgetSeconds:s,points:b.points,inFlight:null}),v("stopped");break}const w={n:c,name:m,natoms:d,...g};if(b.points.push(w),W(),P({seriesId:i.id,method:u,budgetSeconds:s,points:b.points,inFlight:null}),g.status!=="ok"){v(`${m} failed: ${oe[g.status]} — stopping ladder`);break}v(`${m} ok — ${we(g.totalMs)} s`),await new Promise(y=>setTimeout(y,200))}b.output={device:te(),backend:e(),seriesId:i.id,seriesLabel:i.label,method:u,basis:K,budgetSeconds:s,points:b.points,summary:rt(b.points,s),memoryProbe:x,toolUrl:location.href},ae(),b.running=!1,t&&(t.disabled=!1),n&&(n.disabled=!0),b.stopRequested||v("done")}function W(){const e=document.getElementById("cb-stress-body");if(e){e.innerHTML="";for(const t of b.points){const n=document.createElement("tr"),s=t.status!=="ok";n.innerHTML=`
      <td>${t.name}</td>
      <td class="num">${t.natoms}</td>
      <td class="num">${t.nbasis??"—"}</td>
      <td class="num">${$(t.eriBytes)}</td>
      <td class="num">${t.iterations??"—"}</td>
      <td class="num">${we(t.totalMs)}</td>
      <td${s?' class="cb-err"':""}>${oe[t.status]}${t.detail?`<br><span class="cb-err">${I(t.detail)}</span>`:""}</td>
    `,e.appendChild(n)}}}function xe(){const e=document.getElementById("cb-stress-threshold"),t=Number(e?.value);return Number.isFinite(t)&&t>0?t:180}function Se(){const e=b.output;if(!e)return"";const t=xe(),n=Me(e.points,t),s=e.summary.largestCompleted,o=e.summary.firstFailure,a=x.filter(l=>l.verdict==="ok"),r=a.length?a[a.length-1].nbasis:null,i=x.find(l=>l.verdict==="failed");return`| ${[pt(e.device),n?n.name:"—",n?String(n.natoms):"—",n?.nbasis!=null?String(n.nbasis):"—",n&&n.totalMs!=null?(n.totalMs/1e3).toFixed(1):"—",s&&(n?.nbasis==null||s.nbasis>n.nbasis)?`${s.name} (${s.seconds}s)`:"—",o?`${o.name}: ${o.mode}`:"(no failure in ladder)",r==null?"(probe not run)":`${i?"":"≥"}${r}`].join(" | ")} |`}function pt(e){const t=e.ua;return/iPhone/.test(t)?"iPhone":/iPad/.test(t)?"iPad":/Mac OS X|Macintosh/.test(t)?"Apple-silicon laptop":/Android/.test(t)?"Android":/Windows/.test(t)?"Windows":e.platform}function ae(){const e=document.getElementById("cb-stress-summary"),t=document.getElementById("cb-stress-row");if(!e||!t||!b.output)return;e.style.display="";const n=b.output.summary,s=xe(),o=`| Device | Largest within ${s}s | Atoms | Basis fns | Time (s) | Ran further (over threshold) | Ladder ended | WASM ceiling |`,a="|---|---|--:|--:|--:|---|---|--:|",r=[];if(Me(b.output.points,s)||r.push(`# Nothing completed within ${s} s — lower the threshold or read the timings directly.`),n.firstFailure||r.push("# The ladder finished without a failure — extend it to find where this device stops."),n.borderline){const l=n.borderline;r.push(`# ${n.firstFailure?.name} is extrapolated to need ~${l.estimatedSeconds.toFixed(0)} s (fitted N^${l.exponent.toFixed(1)}) against the ${l.budgetSeconds} s run budget.`),l.fragile&&r.push("# FRAGILE: that is within 25% of the budget, so run-to-run noise alone could flip it.",`# The "${s}s" column is unaffected — it is read off the recorded timings — but the`,`# ladder stopped early, so re-run at ${Math.ceil(l.estimatedSeconds*1.5/60)*60} s if you need rungs beyond this one.`)}const u=b.points.filter(l=>l.status==="ok"&&l.converged===!1);u.length&&r.push(`# SCF did not converge for: ${u.map(l=>l.name).join(", ")}`),x.length||r.push('# Memory ceiling not measured — press "Probe memory ceiling".'),t.textContent=[o,a,Se(),...r].join(`
`)}function ue(e){navigator.clipboard.writeText(e).then(()=>alert("Copied to clipboard")).catch(()=>alert("Copy failed — open browser console"))}function me(e,t,n){const s=new Blob([t],{type:n}),o=URL.createObjectURL(s),a=document.createElement("a");a.href=o,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function bt(e){if(!e)return"";const t=["n","system","atoms","nbasis","eri_bytes","iterations","converged","setup_plus_scf_ms","scf_ms","energy_hartree","status","detail"],n=e.points.map(o=>[o.n,o.name,o.natoms,o.nbasis??"",o.eriBytes??"",o.iterations??"",o.converged==null?"":String(o.converged),o.totalMs?.toFixed(2)??"",o.scfMs?.toFixed(2)??"",o.energy?.toFixed(8)??"",o.status,o.detail??""].map(a=>`"${String(a).replace(/"/g,'""')}"`).join(","));return[`# device.ua,"${e.device.ua.replace(/"/g,'""')}"`,`# device.platform,"${e.device.platform}"`,`# device.deviceMemoryGB,"${e.device.deviceMemoryGB??""}"`,`# device.hardwareConcurrency,"${e.device.hardwareConcurrency}"`,`# backend,"${e.backend}"`,`# series,"${e.seriesLabel}"`,`# method,"${e.method}/${e.basis}"`,`# budget_seconds,"${e.budgetSeconds}"`,`# timestamp,"${e.device.timestamp}"`].join(`
`)+`
`+t.join(",")+`
`+n.join(`
`)+`
`}const V=4,ft=1,$e=`3
H2O standard
O   0.000000   0.000000   0.117790
H   0.000000   0.755450  -0.471160
H   0.000000  -0.755450  -0.471160`,ht=`3
H2O displaced
O   0.000000   0.000000   0.000000
H   0.000000   0.850000   0.620000
H   0.000000  -0.850000   0.620000`,yt=`3
CO2 linear
C   0.000000   0.000000   0.000000
O   0.000000   0.000000   1.160000
O   0.000000   0.000000  -1.160000`,X=new Map;async function j(e){if(X.has(e))return X.get(e);const t=`/GANSU-Lite/basis/${e}.gbs`,n=await fetch(t);if(!n.ok)throw new Error(`Failed to load basis ${e}: ${n.status}`);const s=je.fromGBS(await n.text());return X.set(e,s),s}async function gt(e){const t=await j("6-31g(d,p)"),n=A($e),s=new D(n,t,0);await q(s,"RHF").solve({eriBackend:e})}async function wt(e){const t=await j("sto-3g"),n=A(ht);let s=new Float64Array(n.length*3);for(let r=0;r<n.length;r++)s[3*r]=n[r].coordinate.x,s[3*r+1]=n[r].coordinate.y,s[3*r+2]=n[r].coordinate.z;const o=.4,a=25;for(let r=0;r<a;r++){const i=n.map((d,p)=>({...d,coordinate:{x:s[3*p],y:s[3*p+1],z:s[3*p+2]}})),u=new D(i,t,0),l=q(u,"RHF");await l.solve({eriBackend:e});const c=ze(u.primitiveShells,u.atoms,u.cgtoNormalizationFactors,u.numBasis,u.numAlphaSpins,l.density,l.coefficients,l.orbitalEnergies).total;let m=0;for(let d=0;d<c.length;d++)Math.abs(c[d])>m&&(m=Math.abs(c[d]));if(m<5e-4)break;for(let d=0;d<c.length;d++)s[d]-=o*c[d]}}async function vt(e){const t=await j("sto-3g"),n=A(yt),s=new Float64Array(n.length*3);for(let o=0;o<n.length;o++)s[3*o]=n[o].coordinate.x,s[3*o+1]=n[o].coordinate.y,s[3*o+2]=n[o].coordinate.z;await Pe(n.map(o=>o.atomicNumber),s,t,0,5e-4,void 0,void 0)}async function Mt(e){const t=await j("6-31g(d,p)"),n=A($e),s=new D(n,t,0);await q(s,"RHF",{functional:"B3LYP",gridLevel:"medium"}).solve({eriBackend:e})}const ke=[{id:"h2o_hf_631gdp",label:"H2O HF/6-31G(d,p)",run:gt},{id:"h2o_geomopt_sto3g",label:"H2O geom opt HF/STO-3G",run:wt},{id:"co2_hess_sto3g",label:"CO2 Hessian HF/STO-3G",run:vt},{id:"h2o_b3lyp_631gdp",label:"H2O B3LYP/6-31G(d,p)",run:Mt}];function Q(e){const t=[...e].sort((s,o)=>s-o),n=t.length;return n===0?NaN:n%2===1?t[(n-1)/2]:(t[n/2-1]+t[n/2])/2}async function Be(e){const t=await fetch(e);if(!t.ok)throw new Error(`Cannot fetch ${e}`);const n=await t.arrayBuffer(),s=await WebAssembly.compile(n);let o;const a={"./wasm_eri_bg.js":{__wbindgen_init_externref_table:()=>{const d=o.exports.__wbindgen_externrefs,p=d.grow(4);d.set(0,void 0),d.set(p+0,void 0),d.set(p+1,null),d.set(p+2,!0),d.set(p+3,!1)}}};o=await WebAssembly.instantiate(s,a);const r=o.exports;r.__wbindgen_start&&r.__wbindgen_start();const i=r.memory,u=r.__wbindgen_malloc,l=r.__wbindgen_free,c=d=>{const p=u(d.length*8,8)>>>0;return new Float64Array(i.buffer).set(d,p/8),[p,d.length]},m=d=>{const[p,f]=d,g=new Float64Array(i.buffer).slice(p/8,p/8+f);return l(p,f*8,8),g};return{computeERIs:(d,p,f,g)=>{const[w,y]=c(d),[h,M]=c(p);return m(r.compute_eris_wasm(w,y,h,M,f,g))},computeFockRhf:(d,p,f,g)=>{const[w,y]=c(d),[h,M]=c(p),[F,N]=c(f);return m(r.compute_fock_rhf(w,y,h,M,F,N,g))}}}let C,R;async function xt(){if(C!==void 0)return C;try{C=await Be("/GANSU-Lite/wasm/wasm_eri_bg.wasm")}catch{C=null}return C}async function St(){if(R!==void 0)return R;try{R=await Be("/GANSU-Lite/wasm/wasm_eri_simd_bg.wasm")}catch{R=null}return R}async function Ee(){return await Ie("/GANSU-Lite/"),Ae()?Ne()==="wasm-simd"?{backend:"wasm",label:"WASM-SIMD"}:{backend:"wasm",label:"WASM"}:{backend:"js",label:"JS"}}function pe(e,t,n,s){let o=e,a=t;if(o<a){const c=o;o=a,a=c}let r=n,i=s;if(r<i){const c=r;r=i,i=c}let u=o*(o+1)/2+a,l=r*(r+1)/2+i;if(u<l){const c=u;u=l,l=c}return u*(u+1)/2+l}function $t(e,t,n,s){const o=new Float64Array(s*s);for(let a=0;a<s;a++)for(let r=a;r<s;r++){let i=0;for(let l=0;l<s;l++)for(let c=0;c<s;c++){const m=t[l*s+c];Math.abs(m)<1e-10||(i+=m*(e[pe(a,r,l,c)]-.5*e[pe(a,l,r,c)]))}const u=n[a*s+r]+i;o[a*s+r]=u,o[r*s+a]=u}return o}async function kt(e,t,n,s){const o=e.numBasis,a=new Te(t,o),r=q(e,"RHF");r.computeNuclearRepulsionEnergy(),r.computeCoreHamiltonianMatrix(),r.computeTransformMatrix(),r.eri=a,r.guessInitialFockMatrix();const i=r.coreHamiltonianMatrix.data;let u=0,l=0,c=0;const m=performance.now();for(let d=0;d<200;d++){r.computeCoefficientMatrix(),r.computeDensityMatrix();const p=r.densityMatrix.data,f=await s(t,p,i,o);if(r.fockMatrix=new He(o,o,f),c=r.computeEnergy(),d>0&&Math.abs(c-u)<1e-8){l=d+1;break}r.updateFockMatrix(),u=c}return{eriMs:n,scfMs:performance.now()-m,iters:l,energy:c}}const Z=[{molecule:"H2O",xyzFile:"H2O.xyz",basis:"6-31g(d,p)"},{molecule:"CO2",xyzFile:"CO2.xyz",basis:"6-31g(d,p)"},{molecule:"Benzene",xyzFile:"Benzene.xyz",basis:"6-31g(d,p)"}],be=3;async function Bt(e){const t=await j(e.basis),n=`/GANSU-Lite/xyz/${e.xyzFile}`,s=await fetch(n);if(!s.ok)throw new Error(`Cannot load ${n}`);const o=await s.text(),a=A(o);return{mol:new D(a,t,0),xyz:o}}async function Et(e,t,n,s){const{mol:o}=await Bt(e),a=o.numBasis,r=o.primitiveShells,i=o.cgtoNormalizationFactors,u=(await We(async()=>{const{packShells:f}=await import("./ri-CZ3NpbW2.js").then(g=>g.a2);return{packShells:f}},[])).packShells(r),l=new Float64Array(i);async function c(f,g,w){const y=[],h=[];let M=0,F;try{for(let S=0;S<be;S++){if(J)throw new ee;s(`  ${f} run ${S+1}/${be}…`);const _e=performance.now(),Ce=await g(),Re=performance.now()-_e,Y=await kt(o,Ce,Re,w);y.push(Y.eriMs),h.push(Y.scfMs),S===0&&(M=Y.iters),await new Promise(Le=>setTimeout(Le,30))}}catch(S){if(S instanceof ee)throw S;F=S instanceof Error?S.message:String(S)}const N=y.length?Q(y):NaN,re=h.length?Q(h):NaN;return{eriMedianMs:N,scfMedianMs:re,totalMedianMs:N+re,iters:M,eriRuns:y,scfRuns:h,...F?{error:F}:{}}}const m=await c("JS",()=>Oe(r,i,a,1e-10,void 0,"js"),(f,g,w,y)=>$t(f,g,w,y)),d=t?await c("WASM baseline",()=>t.computeERIs(u,l,a,1e-10),(f,g,w,y)=>t.computeFockRhf(f,g,w,y)):{eriMedianMs:NaN,scfMedianMs:NaN,totalMedianMs:NaN,iters:0,eriRuns:[],scfRuns:[],error:"WASM baseline not available"},p=n?await c("WASM+SIMD",()=>n.computeERIs(u,l,a,1e-10),(f,g,w,y)=>n.computeFockRhf(f,g,w,y)):{eriMedianMs:NaN,scfMedianMs:NaN,totalMedianMs:NaN,iters:0,eriRuns:[],scfRuns:[],error:"SIMD not available"};return{molecule:e.molecule,basis:e.basis,nbasis:a,js:m,wasmBase:d,wasmSimd:p}}let G=null,J=!1;class ee extends Error{}async function Ft(){const e=document.getElementById("cb-run-compare"),t=document.getElementById("cb-stop-compare");e&&(e.disabled=!0),t&&(t.disabled=!1),J=!1;const n=r=>{const i=document.getElementById("cb-compare-status");i&&(i.textContent=r)};n("Loading WASM binaries…");const s=await xt(),o=await St(),a=[];for(let r=0;r<Z.length;r++){const i=Z[r];n(`[${r+1}/${Z.length}] ${i.molecule}/${i.basis}…`);try{a.push(await Et(i,s,o,n)),_t(a)}catch(u){if(u instanceof ee)break;const l=u instanceof Error?u.message:String(u);n(`  ERROR: ${l}`)}}G=a,n(J?"Stopped.":"Done."),e&&(e.disabled=!1),t&&(t.disabled=!0)}function _t(e){const t=document.getElementById("cb-compare-section");if(!t)return;t.style.display="";const n=document.getElementById("cb-compare-body");if(!n)return;n.innerHTML="";const s=a=>isFinite(a)?a.toFixed(0):"—",o=(a,r)=>isFinite(a)&&isFinite(r)&&r>0?`${(a/r).toFixed(1)}×`:"—";for(const a of e){const r=document.createElement("tr");r.innerHTML=`
      <td>${a.molecule}</td><td>${a.basis}</td><td class="num">${a.nbasis}</td><td class="num">${a.js.iters||"—"}</td>
      <td class="num">${s(a.js.eriMedianMs)}</td>
      <td class="num">${s(a.js.scfMedianMs)}</td>
      <td class="num"><b>${s(a.js.totalMedianMs)}</b></td>
      <td class="num">${s(a.wasmBase.eriMedianMs)}</td>
      <td class="num">${s(a.wasmBase.scfMedianMs)}</td>
      <td class="num"><b>${s(a.wasmBase.totalMedianMs)}</b></td>
      <td class="num">${o(a.js.totalMedianMs,a.wasmBase.totalMedianMs)}</td>
      <td class="num">${s(a.wasmSimd.eriMedianMs)}</td>
      <td class="num">${s(a.wasmSimd.scfMedianMs)}</td>
      <td class="num"><b>${s(a.wasmSimd.totalMedianMs)}</b></td>
      <td class="num">${o(a.js.totalMedianMs,a.wasmSimd.totalMedianMs)}</td>
    `,n.appendChild(r)}}const Ct=document.getElementById("app");let E=null,fe="detecting…";function Rt(){const e=te(),t=he();Ct.innerHTML=`
    <div class="cb-page">
      <header class="cb-header">
        <h1>GANSU Lite — Cross-device Benchmark</h1>
        <p class="cb-subtitle">Reproducible end-to-end timing for the paper. Median of 3 timed runs (+ 1 warmup discarded).</p>
      </header>

      <section class="cb-panel">
        <h2>Device & Backend</h2>
        <table class="cb-info">
          <tr><th>User-Agent</th><td>${I(e.ua)}</td></tr>
          <tr><th>Platform</th><td>${I(String(e.platform))}</td></tr>
          <tr><th>Device memory</th><td>${e.deviceMemoryGB?`${e.deviceMemoryGB} GB`:"unknown"}</td></tr>
          <tr><th>Cores (navigator)</th><td>${e.hardwareConcurrency}</td></tr>
          <tr><th>Screen</th><td>${e.screen}</td></tr>
          <tr><th>Initial load</th><td>${t!=null?`${t} ms`:"unavailable"}</td></tr>
          <tr><th>Backend</th><td id="cb-backend">detecting…</td></tr>
        </table>
      </section>

      <section class="cb-panel">
        <h2>Workloads</h2>
        <p class="cb-note">All fixed: SCF tol = 1e-7, DIIS, default initial guess. Single Web Worker thread (no parallelism — single-core perf + memory bandwidth).</p>
        <ul class="cb-workloads">
          ${ke.map(n=>`<li id="cb-row-${n.id}"><span class="cb-wl-label">${n.label}</span><span class="cb-wl-status">pending</span></li>`).join("")}
        </ul>
        <button id="cb-run">Run all workloads</button>
        <button id="cb-stop" disabled>Stop</button>
      </section>

      <section class="cb-panel">
        <h2>Backend comparison (reference device)</h2>
        <p class="cb-note">
          SCF wall-clock time for H₂O, CO₂, and benzene at 6-31G(d,p), broken down by kernel
          (ERI computation + SCF iteration loop), comparing TypeScript / baseline WebAssembly /
          WebAssembly +simd128 on this device. Medians over 3 runs each.
        </p>
        <div style="margin:6px 0 8px">
          <button id="cb-run-compare">Run backend comparison</button>
          <button id="cb-stop-compare" disabled>Stop</button>
          <span id="cb-compare-status" style="margin-left:10px;font-size:0.85rem;color:var(--color-text-dim);font-family:'Cascadia Code',monospace;"></span>
        </div>
        <div id="cb-compare-section" style="display:none;overflow-x:auto;">
          <table class="cb-results-table" style="font-size:0.78rem;">
            <thead><tr>
              <th rowspan="2">Molecule</th><th rowspan="2">Basis</th>
              <th rowspan="2" class="num">N</th><th rowspan="2" class="num">Iters</th>
              <th colspan="3" style="text-align:center;border-bottom:1px solid var(--color-border)">TypeScript (JS)</th>
              <th colspan="4" style="text-align:center;border-bottom:1px solid var(--color-border)">Baseline WASM</th>
              <th colspan="4" style="text-align:center;border-bottom:1px solid var(--color-border)">WASM +simd128</th>
            </tr><tr>
              <th class="num">ERI</th><th class="num">SCF</th><th class="num">Total</th>
              <th class="num">ERI</th><th class="num">SCF</th><th class="num">Total</th><th class="num">↑vs JS</th>
              <th class="num">ERI</th><th class="num">SCF</th><th class="num">Total</th><th class="num">↑vs JS</th>
            </tr></thead>
            <tbody id="cb-compare-body"></tbody>
          </table>
          <p class="cb-note">All times in ms. ↑vs JS = TypeScript total / WASM total.</p>
          <div style="margin-top:8px">
            <button id="cb-copy-compare-json">Copy JSON</button>
            <button id="cb-download-compare-json">Download JSON</button>
            <button id="cb-download-compare-csv">Download CSV</button>
          </div>
        </div>
      </section>

      ${it()}

      <section class="cb-panel" id="cb-results" style="display:none">
        <h2>Results</h2>
        <table class="cb-results-table">
          <thead><tr>
            <th>Workload</th>
            <th class="num">Warmup (ms)</th>
            <th class="num">Run 1 (ms)</th>
            <th class="num">Run 2 (ms)</th>
            <th class="num">Run 3 (ms)</th>
            <th class="num">Median (ms)</th>
          </tr></thead>
          <tbody id="cb-results-body"></tbody>
        </table>
        <div class="cb-export">
          <button id="cb-copy-json">Copy JSON</button>
          <button id="cb-download-json">Download JSON</button>
          <button id="cb-download-csv">Download CSV</button>
        </div>
        <details class="cb-json">
          <summary>Raw JSON</summary>
          <pre id="cb-json-pre"></pre>
        </details>
      </section>
    </div>
  `,Ot(),document.getElementById("cb-run").addEventListener("click",Lt),document.getElementById("cb-stop").addEventListener("click",()=>{U=!0}),document.getElementById("cb-run-compare")?.addEventListener("click",Ft),document.getElementById("cb-stop-compare")?.addEventListener("click",()=>{J=!0}),document.getElementById("cb-copy-compare-json")?.addEventListener("click",()=>Fe(JSON.stringify(G,null,2))),document.getElementById("cb-download-compare-json")?.addEventListener("click",()=>z("backend-comparison.json",JSON.stringify(G,null,2),"application/json")),document.getElementById("cb-download-compare-csv")?.addEventListener("click",()=>z("backend-comparison.csv",jt(G),"text/csv")),document.getElementById("cb-copy-json")?.addEventListener("click",At),document.getElementById("cb-download-json")?.addEventListener("click",()=>z("benchmark.json",JSON.stringify(E,null,2),"application/json")),document.getElementById("cb-download-csv")?.addEventListener("click",()=>z("benchmark.csv",Nt(E),"text/csv")),ct(()=>fe),Ee().then(({label:n})=>{fe=n;const s=document.getElementById("cb-backend");s&&(s.textContent=n)})}let U=!1;function L(e,t){const n=document.getElementById(`cb-row-${e}`);if(n){const s=n.querySelector(".cb-wl-status");s&&(s.textContent=t)}}async function Lt(){U=!1;const e=document.getElementById("cb-run"),t=document.getElementById("cb-stop");e.disabled=!0,t.disabled=!1;const{backend:n,label:s}=await Ee(),o=te(),a=he(),r=[];for(const i of ke){if(U){L(i.id,"stopped");continue}const u=[];let l;try{for(let d=0;d<V&&!U;d++){L(i.id,`run ${d+1}/${V}…`);const p=performance.now();await i.run(n);const f=performance.now()-p;u.push(f),L(i.id,`run ${d+1}/${V}: ${f.toFixed(0)} ms`),await new Promise(g=>setTimeout(g,50))}}catch(d){l=d instanceof Error?d.message:String(d),L(i.id,`ERROR: ${l}`)}const c=u.slice(ft),m=c.length>0?Q(c):NaN;r.push({id:i.id,label:i.label,warmupMs:u[0]??NaN,runs:c,medianMs:m,...l?{error:l}:{}}),!l&&c.length>0&&L(i.id,`median ${m.toFixed(0)} ms`)}E={device:o,backend:s,initialLoadMs:a,workloads:r,toolUrl:location.href},It(E),e.disabled=!1,t.disabled=!0}function It(e){const t=document.getElementById("cb-results");t.style.display="";const n=document.getElementById("cb-results-body");n.innerHTML="";for(const s of e.workloads){const o=document.createElement("tr");o.innerHTML=`
      <td>${s.label}${s.error?` <span class="cb-err">(${I(s.error)})</span>`:""}</td>
      <td class="num">${isFinite(s.warmupMs)?s.warmupMs.toFixed(0):"—"}</td>
      <td class="num">${s.runs[0]!=null?s.runs[0].toFixed(0):"—"}</td>
      <td class="num">${s.runs[1]!=null?s.runs[1].toFixed(0):"—"}</td>
      <td class="num">${s.runs[2]!=null?s.runs[2].toFixed(0):"—"}</td>
      <td class="num"><b>${isFinite(s.medianMs)?s.medianMs.toFixed(0):"—"}</b></td>
    `,n.appendChild(o)}document.getElementById("cb-json-pre").textContent=JSON.stringify(e,null,2)}function At(){E&&Fe(JSON.stringify(E,null,2))}function Fe(e){navigator.clipboard.writeText(e).then(()=>alert("Copied to clipboard")).catch(()=>alert("Copy failed — open browser console"))}function jt(e){if(!e||e.length===0)return"";const t=["molecule","basis","nbasis","iters","js_eri_ms","js_scf_ms","js_total_ms","wasm_eri_ms","wasm_scf_ms","wasm_total_ms","speedup_wasm_vs_js","simd_eri_ms","simd_scf_ms","simd_total_ms","speedup_simd_vs_js"],n=a=>isFinite(a)?a.toFixed(2):"",s=(a,r)=>isFinite(a)&&isFinite(r)&&r>0?(a/r).toFixed(2):"",o=e.map(a=>[a.molecule,a.basis,String(a.nbasis),String(a.js.iters),n(a.js.eriMedianMs),n(a.js.scfMedianMs),n(a.js.totalMedianMs),n(a.wasmBase.eriMedianMs),n(a.wasmBase.scfMedianMs),n(a.wasmBase.totalMedianMs),s(a.js.totalMedianMs,a.wasmBase.totalMedianMs),n(a.wasmSimd.eriMedianMs),n(a.wasmSimd.scfMedianMs),n(a.wasmSimd.totalMedianMs),s(a.js.totalMedianMs,a.wasmSimd.totalMedianMs)].map(r=>`"${r}"`).join(","));return t.join(",")+`
`+o.join(`
`)+`
`}function z(e,t,n){const s=new Blob([t],{type:n}),o=URL.createObjectURL(s),a=document.createElement("a");a.href=o,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}function Nt(e){if(!e)return"";const t=["workload_id","workload_label","backend","warmup_ms","run1_ms","run2_ms","run3_ms","median_ms","error"],n=e.workloads.map(o=>[o.id,o.label,e.backend,isFinite(o.warmupMs)?o.warmupMs.toFixed(2):"",o.runs[0]?.toFixed(2)??"",o.runs[1]?.toFixed(2)??"",o.runs[2]?.toFixed(2)??"",isFinite(o.medianMs)?o.medianMs.toFixed(2):"",o.error??""].map(a=>`"${String(a).replace(/"/g,'""')}"`).join(","));return[`# device.ua,"${e.device.ua.replace(/"/g,'""')}"`,`# device.platform,"${e.device.platform}"`,`# device.deviceMemoryGB,"${e.device.deviceMemoryGB??""}"`,`# device.hardwareConcurrency,"${e.device.hardwareConcurrency}"`,`# device.screen,"${e.device.screen}"`,`# backend,"${e.backend}"`,`# initialLoadMs,"${e.initialLoadMs??""}"`,`# timestamp,"${e.device.timestamp}"`].join(`
`)+`
`+t.join(",")+`
`+n.join(`
`)+`
`}function Ot(){if(document.getElementById("cb-styles"))return;const e=document.createElement("style");e.id="cb-styles",e.textContent=`
    .cb-page { max-width: 900px; margin: 24px auto; padding: 0 16px; color: var(--color-text); }
    .cb-header h1 { margin: 0 0 4px; font-size: 1.6rem; }
    .cb-subtitle { color: var(--color-text-dim); font-size: 0.92rem; margin-bottom: 24px; }
    .cb-panel { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 8px; padding: 16px 20px; margin-bottom: 16px; }
    .cb-panel h2 { font-size: 1.1rem; margin: 0 0 12px; color: var(--color-accent); }
    .cb-note { font-size: 0.82rem; color: var(--color-text-dim); margin: 0 0 12px; }
    table.cb-info { width: 100%; font-size: 0.85rem; }
    table.cb-info th { text-align: left; padding: 4px 12px 4px 0; color: var(--color-text-dim); font-weight: 500; vertical-align: top; width: 160px; }
    table.cb-info td { padding: 4px 0; font-family: 'Cascadia Code', monospace; font-size: 0.82rem; word-break: break-all; }
    .cb-workloads { list-style: none; padding: 0; margin: 0 0 16px; }
    .cb-workloads li { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--color-border); font-size: 0.9rem; }
    .cb-wl-label { font-weight: 500; }
    .cb-wl-status { color: var(--color-text-dim); font-family: 'Cascadia Code', monospace; font-size: 0.82rem; }
    .cb-panel button { background: var(--color-accent); color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; font-size: 0.9rem; margin-right: 8px; }
    .cb-panel button:disabled { opacity: 0.4; cursor: default; }
    .cb-panel button:hover:not([disabled]) { opacity: 0.85; }
    .cb-results-table { width: 100%; font-size: 0.85rem; border-collapse: collapse; margin-bottom: 12px; }
    .cb-results-table th, .cb-results-table td { padding: 6px 10px; border-bottom: 1px solid var(--color-border); }
    .cb-results-table th { background: var(--color-input); text-align: left; }
    .cb-results-table td.num, .cb-results-table th.num { text-align: right; font-family: 'Cascadia Code', monospace; }
    .cb-export { margin-bottom: 12px; }
    .cb-json pre { background: var(--color-input); padding: 12px; border-radius: 6px; font-size: 0.78rem; overflow-x: auto; max-height: 400px; }
    .cb-err { color: var(--color-error, #e05050); font-size: 0.75rem; }
    .cb-stress-controls { display: flex; flex-wrap: wrap; gap: 12px 18px; align-items: flex-end; margin-bottom: 4px; }
    .cb-stress-controls label { display: flex; flex-direction: column; gap: 4px; font-size: 0.78rem; color: var(--color-text-dim); }
    .cb-stress-controls select, .cb-stress-controls input { background: var(--color-input); color: var(--color-text); border: 1px solid var(--color-border); border-radius: 5px; padding: 5px 8px; font-size: 0.85rem; }
    .cb-stress-controls input[type="text"] { min-width: 260px; font-family: 'Cascadia Code', monospace; font-size: 0.78rem; }
    .cb-stress-row { background: var(--color-input); padding: 10px 12px; border-radius: 6px; font-size: 0.75rem; overflow-x: auto; white-space: pre; margin: 0 0 10px; }
  `,document.head.appendChild(e)}Rt();
