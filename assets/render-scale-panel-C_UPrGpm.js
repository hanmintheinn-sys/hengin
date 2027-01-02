import{a,o as t,s}from"./index-BnuL_951.js";var r={"250k":`low`,"1M":`medium`,"4M":`high`,"16M":`ultra`};function i(i){if(document.getElementById(`han-render-scale-panel`)&&window.__hanRenderScale)return window.__hanRenderScale;let e=new s,o=`1M`,n=`medium`,c=`split`,l=0,u=0,d=document.createElement(`aside`);d.id=`han-render-scale-panel`,Object.assign(d.style,{position:`fixed`,top:`14px`,right:`14px`,width:`660px`,maxWidth:`calc(100vw - 28px)`,maxHeight:`calc(100vh - 74px)`,overflowY:`auto`,zIndex:`9250`,background:`#0d1526`,color:`#e2eeff`,border:`1px solid #2b4c7e`,borderRadius:`10px`,padding:`12px 14px`,fontFamily:`system-ui, -apple-system, Segoe UI, sans-serif`,fontSize:`12px`,boxShadow:`0 14px 36px rgba(0,0,0,0.55)`,display:`none`}),d.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
      <strong style="font-size:13.5px;color:#93c5fd;">Render Scale (RS1–RS4) — Millions-Scale Geometry, GI &amp; PT</strong>
      <div style="display:flex;gap:6px;align-items:center;">
        <button id="rs-toggle-enable" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 9px;cursor:pointer;font-weight:600;">Status: OFF</button>
        <button id="rs-close" type="button" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:4px 8px;cursor:pointer;">Close</button>
      </div>
    </div>
    <div id="rs-honest-banner" style="background:#172554;border:1px solid #3b82f6;border-radius:6px;padding:6px 8px;font-size:11px;color:#bfdbfe;margin-bottom:8px;">
      ${t}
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
  `,i.appendChild(d);let f=d.querySelector(`#rs-toggle-enable`),p=d.querySelector(`#rs-close`),m=d.querySelector(`#rs-scale-select`),h=d.querySelector(`#rs-tier-select`),g=d.querySelector(`#rs-view-select`),_=d.querySelector(`#rs-chk-hiz`),v=d.querySelector(`#rs-chk-gi`),y=d.querySelector(`#rs-chk-pt`),b=d.querySelector(`#rs-preview-canvas`),x=d.querySelector(`#rs-counters`),S=d.querySelector(`#rs-diagnostics`),C=t=>{f.textContent=t.enabled?`Status: ON`:`Status: OFF`,f.style.background=t.enabled?`#0f5132`:`#1e293b`,f.style.borderColor=t.enabled?`#198754`:`#475569`;let s=[[`Source / Drawn Tris`,t.enabled?`${t.sourceTriangles.toLocaleString()} -> ${t.drawnTriangles.toLocaleString()}`:`0 -> 0 (OFF)`],[`Clusters / Draw Calls`,t.enabled?`${t.drawnClusters.toLocaleString()} / ${t.drawCalls}`:`0 / 0`],[`Residency / Budget`,`${t.residencyMB.toFixed(2)} / ${t.budgetMB} MB (viol: ${t.budgetViolations})`],[`Cull Time / Hi-Z FN`,`${t.cullMs.toFixed(3)} ms | FN: ${t.hiZFalseNegatives}`],[`GI Probes / Luma / SDF`,t.enabled?`${t.giProbeCount} | +${t.giLumaDelta} | ${t.sdfMeanErrorM}m`:`OFF`],[`PT TLAS / Denoiser PSNR`,t.enabled?`${(t.ptInstancedTris/1e6).toFixed(2)}M | ${t.ptNoisyPsnrDb}->${t.ptTemporalPsnrDb} dB`:`OFF`]];x.innerHTML=s.map(([a,t])=>`<div style="background:#0f1b30;border:1px solid #1e3357;border-radius:6px;padding:5px 7px;"><div style="color:#7dd3fc;font-size:10px;">${a}</div><div style="color:#f1f5f9;font-weight:600;">${t}</div></div>`).join(``),S.innerHTML=[`<div><strong>WebGPU Indirect Probe:</strong> ${t.gpuCapability.diagnosticCode} / ${t.gpuCapability.backend} (${t.gpuCapability.adapterLabel}) — ${t.gpuCapability.diagnostic}</div>`,`<div><strong>Indirect Args Buffer:</strong> ${t.indirectArgsBytes} bytes (20B/draw DrawIndexedIndirectArgs) | Missing-Page Draws: ${t.missingPageDraws} | Max Err: ${t.maxScreenErrorPx} px</div>`,`<div><strong>Babylon Adapter:</strong> ${a}</div>`,`<div><strong>Device Calibration:</strong> ${t.hardwareTierStatus}</div>`].join(``)},w=a=>{e.renderComparisonCanvas(b,e.isEnabled()?c:`before`,a)},T=()=>{d.style.display===`none`?l=0:(u+=1/60,w(u),l=requestAnimationFrame(T))},E=()=>{!l&&d.style.display!==`none`&&(l=requestAnimationFrame(T))},D=async()=>{e.setToggles({hiZ:_.checked,gi:v.checked,pt:y.checked});let a=await e.configureAndEvaluate(o,n,u*.4);return C(a),w(u),a};f.addEventListener(`click`,()=>{e.isEnabled()?(e.setEnabled(!1),C(e.getStats()),w(u)):D()}),p.addEventListener(`click`,()=>{d.style.display=`none`,l&&=(cancelAnimationFrame(l),0)}),m.addEventListener(`change`,()=>{o=m.value,n=r[o],h.value=n,e.isEnabled()&&D()}),h.addEventListener(`change`,()=>{n=h.value,e.isEnabled()&&D()}),g.addEventListener(`change`,()=>{c=g.value,w(u)});for(let a of[_,v,y])a.addEventListener(`change`,()=>{e.isEnabled()&&D()});e.probeGpu().then(()=>{C(e.getStats()),w(u)});let O={openPanel:()=>{d.style.display=`block`,C(e.getStats()),w(u),E()},closePanel:()=>{d.style.display=`none`,l&&=(cancelAnimationFrame(l),0)},isEnabled:()=>e.isEnabled(),setEnabled:async a=>a?D():(e.setEnabled(!1),C(e.getStats()),w(u),e.getStats()),selectScale:async(a,t)=>(o=a,n=t,m.value=a,h.value=t,D()),setViewMode:a=>{c=a,g.value=a,w(u)},renderFrameAt:a=>{u=a,w(u)},getStats:()=>e.getStats(),getPanelElement:()=>d};return window.__hanRenderScale=O,O}export{i as mountRenderScalePanel};