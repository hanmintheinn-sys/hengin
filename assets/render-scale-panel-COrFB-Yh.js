import{i as e,n,r}from"./index-DpEcz-_r.js";var t={"250k":`low`,"1M":`medium`,"4M":`high`,"16M":`ultra`};function i(i){if(document.getElementById(`han-render-scale-panel`)&&window.__hanRenderScale)return window.__hanRenderScale;let a=new e,o=`1M`,s=`medium`,c=`split`,l=0,u=0,d=document.createElement(`aside`);d.id=`han-render-scale-panel`,Object.assign(d.style,{position:`fixed`,top:`14px`,right:`14px`,width:`660px`,maxWidth:`calc(100vw - 28px)`,maxHeight:`calc(100vh - 74px)`,overflowY:`auto`,zIndex:`9250`,background:`#0d1526`,color:`#e2eeff`,border:`1px solid #2b4c7e`,borderRadius:`10px`,padding:`12px 14px`,fontFamily:`system-ui, -apple-system, Segoe UI, sans-serif`,fontSize:`12px`,boxShadow:`0 14px 36px rgba(0,0,0,0.55)`,display:`none`}),d.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
      <strong style="font-size:13.5px;color:#93c5fd;">Render Scale (RS1–RS4) — Millions-Scale Geometry, GI &amp; PT</strong>
      <div style="display:flex;gap:6px;align-items:center;">
        <button id="rs-toggle-enable" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 9px;cursor:pointer;font-weight:600;">Status: OFF</button>
        <button id="rs-close" type="button" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:4px 8px;cursor:pointer;">Close</button>
      </div>
    </div>
    <div id="rs-honest-banner" style="background:#172554;border:1px solid #3b82f6;border-radius:6px;padding:6px 8px;font-size:11px;color:#bfdbfe;margin-bottom:8px;">
      ${r}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:8px;">
      <label style="display:flex;flex-direction:column;gap:3px;">
        <span style="color:#94a3b8;font-size:11px;">Scale Demo Scene</span>
        <select id="rs-scale-select" style="background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 6px;">
          <option value="250k">250k tris (Low target)</option>
          <option value="1M" selected>1M tris (Medium target)</option>
          <option value="4M">4M tris (High target)</option>
          <option value="16M">16M tris (Ultra target)</option>
        </select>
      </label>
      <label style="display:flex;flex-direction:column;gap:3px;">
        <span style="color:#94a3b8;font-size:11px;">Quality Tier (v8 Preset)</span>
        <select id="rs-tier-select" style="background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 6px;">
          <option value="low">Low (4px, 64MB, 6x3x6, 16 spp)</option>
          <option value="medium" selected>Medium (2px, 128MB, 8x4x8, 64 spp)</option>
          <option value="high">High (1px, 256MB, 12x6x12, 256 spp)</option>
          <option value="ultra">Ultra (0.5px, 512MB, 16x8x16, 1024 spp)</option>
        </select>
      </label>
      <label style="display:flex;flex-direction:column;gap:3px;">
        <span style="color:#94a3b8;font-size:11px;">Inspection View</span>
        <select id="rs-view-select" style="background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 6px;">
          <option value="before">Before (Legacy OFF)</option>
          <option value="split" selected>Split (Before / After)</option>
          <option value="after">After (Render Scale ON)</option>
        </select>
      </label>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:8px;font-size:11px;color:#cbd5e1;">
      <label><input id="rs-chk-hiz" type="checkbox" checked /> Hi-Z Occlusion + Frustum Cull</label>
      <label><input id="rs-chk-gi" type="checkbox" checked /> Mesh-SDF GI + 2-Bounce Probes</label>
      <label><input id="rs-chk-pt" type="checkbox" checked /> 1M TLAS + Temporal Variance PT</label>
    </div>
    <canvas id="rs-preview-canvas" width="628" height="270" style="width:100%;height:auto;border:1px solid #26416d;border-radius:8px;background:#0b111e;display:block;margin-bottom:8px;"></canvas>
    <div id="rs-counters" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:11px;"></div>
    <div id="rs-diagnostics" style="background:#09101d;border:1px solid #1e3357;border-radius:6px;padding:6px 8px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:10.5px;color:#94a3b8;line-height:1.45;"></div>
  `,i.appendChild(d);let f=d.querySelector(`#rs-toggle-enable`),p=d.querySelector(`#rs-close`),m=d.querySelector(`#rs-scale-select`),h=d.querySelector(`#rs-tier-select`),g=d.querySelector(`#rs-view-select`),_=d.querySelector(`#rs-chk-hiz`),v=d.querySelector(`#rs-chk-gi`),y=d.querySelector(`#rs-chk-pt`),b=d.querySelector(`#rs-preview-canvas`),x=d.querySelector(`#rs-counters`),S=d.querySelector(`#rs-diagnostics`),C=e=>{f.textContent=e.enabled?`Status: ON`:`Status: OFF`,f.style.background=e.enabled?`#0f5132`:`#1e293b`,f.style.borderColor=e.enabled?`#198754`:`#475569`;let r=[[`Source / Drawn Tris`,e.enabled?`${e.sourceTriangles.toLocaleString()} -> ${e.drawnTriangles.toLocaleString()}`:`0 -> 0 (OFF)`],[`Clusters / Draw Calls`,e.enabled?`${e.drawnClusters.toLocaleString()} / ${e.drawCalls}`:`0 / 0`],[`Residency / Budget`,`${e.residencyMB.toFixed(2)} / ${e.budgetMB} MB (viol: ${e.budgetViolations})`],[`Cull Time / Hi-Z FN`,`${e.cullMs.toFixed(3)} ms | FN: ${e.hiZFalseNegatives}`],[`GI Probes / Luma / SDF`,e.enabled?`${e.giProbeCount} | +${e.giLumaDelta} | ${e.sdfMeanErrorM}m`:`OFF`],[`PT TLAS / Denoiser PSNR`,e.enabled?`${(e.ptInstancedTris/1e6).toFixed(2)}M | ${e.ptNoisyPsnrDb}->${e.ptTemporalPsnrDb} dB`:`OFF`]];x.innerHTML=r.map(([e,n])=>`<div style="background:#0f1b30;border:1px solid #1e3357;border-radius:6px;padding:5px 7px;"><div style="color:#7dd3fc;font-size:10px;">${e}</div><div style="color:#f1f5f9;font-weight:600;">${n}</div></div>`).join(``),S.innerHTML=[`<div><strong>WebGPU Indirect Probe:</strong> ${e.gpuCapability.diagnosticCode} / ${e.gpuCapability.backend} (${e.gpuCapability.adapterLabel}) — ${e.gpuCapability.diagnostic}</div>`,`<div><strong>Indirect Args Buffer:</strong> ${e.indirectArgsBytes} bytes (20B/draw DrawIndexedIndirectArgs) | Missing-Page Draws: ${e.missingPageDraws} | Max Err: ${e.maxScreenErrorPx} px</div>`,`<div><strong>Babylon Adapter:</strong> ${n}</div>`,`<div><strong>Device Calibration:</strong> ${e.hardwareTierStatus}</div>`].join(``)},w=e=>{a.renderComparisonCanvas(b,a.isEnabled()?c:`before`,e)},T=()=>{d.style.display===`none`?l=0:(u+=1/60,w(u),l=requestAnimationFrame(T))},E=()=>{!l&&d.style.display!==`none`&&(l=requestAnimationFrame(T))},D=async()=>{a.setToggles({hiZ:_.checked,gi:v.checked,pt:y.checked});let e=await a.configureAndEvaluate(o,s,u*.4);return C(e),w(u),e};f.addEventListener(`click`,()=>{a.isEnabled()?(a.setEnabled(!1),C(a.getStats()),w(u)):D()}),p.addEventListener(`click`,()=>{d.style.display=`none`,l&&=(cancelAnimationFrame(l),0)}),m.addEventListener(`change`,()=>{o=m.value,s=t[o],h.value=s,a.isEnabled()&&D()}),h.addEventListener(`change`,()=>{s=h.value,a.isEnabled()&&D()}),g.addEventListener(`change`,()=>{c=g.value,w(u)});for(let e of[_,v,y])e.addEventListener(`change`,()=>{a.isEnabled()&&D()});a.probeGpu().then(()=>{C(a.getStats()),w(u)});let O={openPanel:()=>{d.style.display=`block`,C(a.getStats()),w(u),E()},closePanel:()=>{d.style.display=`none`,l&&=(cancelAnimationFrame(l),0)},isEnabled:()=>a.isEnabled(),setEnabled:async e=>e?D():(a.setEnabled(!1),C(a.getStats()),w(u),a.getStats()),selectScale:async(e,n)=>(o=e,s=n,m.value=e,h.value=n,D()),setViewMode:e=>{c=e,g.value=e,w(u)},renderFrameAt:e=>{u=e,w(u)},getStats:()=>a.getStats(),getPanelElement:()=>d};return window.__hanRenderScale=O,O}export{i as mountRenderScalePanel};