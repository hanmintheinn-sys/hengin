import{$ as e,B as t,F as n,H,I,L,P,R,U,V,et as u,nt as d,tt as f,z}from"./index-DpEcz-_r.js";function m(m){let h=document.getElementById(`hanItems1925Panel`);if(h)return h.style.display=h.style.display===`none`?`flex`:`none`,h;let g=document.createElement(`aside`);g.id=`hanItems1925Panel`,g.style.cssText=`position:fixed;right:12px;bottom:52px;width:380px;max-height:82vh;background:#0f141e;color:#e6edf7;border:1px solid #2b3a55;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.55);font:12px/1.4 system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden;z-index:9999`,g.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#161e2e;border-bottom:1px solid #25334a;">
      <strong>Path Tracer (19) &amp; GeoNodes (25)</strong>
      <div>
        <button id="ptgTabPt" style="margin-right:4px;padding:3px 8px;background:#264b8c;color:#fff;border:0;border-radius:4px;cursor:pointer;">Path Tracer</button>
        <button id="ptgTabGn" style="margin-right:6px;padding:3px 8px;background:#1f2a3d;color:#cfe0ff;border:0;border-radius:4px;cursor:pointer;">GeoNodes (${e})</button>
        <button id="ptgClose" style="padding:2px 7px;background:#2c3547;color:#fff;border:0;border-radius:4px;cursor:pointer;">Close</button>
      </div>
    </div>
    <div id="ptgBodyPt" style="padding:10px;overflow:auto;display:flex;flex-direction:column;gap:8px;">
      <div style="font-size:11px;color:#9eb5d9;background:#141d2c;padding:6px;border-radius:6px;border:1px solid #24324a;">
        ${V}
      </div>
      <div id="ptTierDiag" style="display:none;font-size:11px;color:#ffd27d;background:#35250c;padding:6px;border-radius:6px;border:1px solid #7d5616;"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <label>Quality Tier
          <select id="ptTier" style="width:100%;background:#182234;color:#e6edf7;border:1px solid #304261;border-radius:4px;padding:3px;">
            <option value="ultra">Ultra</option>
            <option value="high" selected>High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>
        <label>AOV / Pass
          <select id="ptAov" style="width:100%;background:#182234;color:#e6edf7;border:1px solid #304261;border-radius:4px;padding:3px;">
            <option value="denoised" selected>Beauty (Denoised)</option>
            <option value="beauty">Beauty (Raw Noisy)</option>
            <option value="diffuse">Diffuse AOV</option>
            <option value="specular">Specular AOV</option>
            <option value="albedo">Albedo Guide</option>
            <option value="normal">Normal Guide</option>
            <option value="depth">Depth Guide</option>
            <option value="variance">Welford Variance</option>
          </select>
        </label>
        <label>Target SPP
          <input id="ptSpp" type="number" min="1" max="4096" value="16" style="width:100%;background:#182234;color:#e6edf7;border:1px solid #304261;border-radius:4px;padding:3px;" />
        </label>
        <label style="display:flex;align-items:center;gap:6px;padding-top:16px;">
          <input id="ptMis" type="checkbox" checked /> MIS Power Heuristic
        </label>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button id="ptRenderBtn" style="padding:5px 10px;background:#2a6fdb;color:#fff;border:0;border-radius:5px;cursor:pointer;">Render Still</button>
        <button id="ptCancelBtn" style="padding:5px 10px;background:#6e2b2b;color:#fff;border:0;border-radius:5px;cursor:pointer;">Cancel</button>
        <button id="ptResumeBtn" style="padding:5px 10px;background:#22664a;color:#fff;border:0;border-radius:5px;cursor:pointer;">Resume</button>
        <button id="ptExportPng" style="padding:5px 8px;background:#26344d;color:#dce8ff;border:0;border-radius:5px;cursor:pointer;">PNG</button>
        <button id="ptExportHdr" style="padding:5px 8px;background:#26344d;color:#dce8ff;border:0;border-radius:5px;cursor:pointer;">HDR (RGBE)</button>
      </div>
      <canvas id="ptCanvas" width="160" height="160" style="width:100%;aspect-ratio:1/1;background:#070a10;border-radius:6px;border:1px solid #26344d;image-rendering:pixelated;"></canvas>
      <div id="ptStats" style="font-size:11px;color:#9bb0ce;">Idle — click Render Still to trace Cornell Box triangle mesh.</div>
      <div style="font-size:10px;color:#7f95b5;">Denoiser: ${I} | ML: ${L}</div>
    </div>
    <div id="ptgBodyGn" style="padding:10px;overflow:auto;display:none;flex-direction:column;gap:8px;">
      <div style="font-size:11px;color:#9eb5d9;background:#141d2c;padding:6px;border-radius:6px;border:1px solid #24324a;">
        ${f}
      </div>
      <div style="font-size:10px;color:#8fa6c9;">${P}</div>
      <div id="gnTierDiag" style="display:none;font-size:11px;color:#ffd27d;background:#35250c;padding:6px;border-radius:6px;border:1px solid #7d5616;"></div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
        <button id="gnPlayBtn" style="padding:4px 9px;background:#2a6fdb;color:#fff;border:0;border-radius:4px;cursor:pointer;">Play 1..120</button>
        <button id="gnPauseBtn" style="padding:4px 9px;background:#33415a;color:#fff;border:0;border-radius:4px;cursor:pointer;">Pause</button>
        <button id="gnResetBtn" style="padding:4px 9px;background:#5e2d2d;color:#fff;border:0;border-radius:4px;cursor:pointer;">Reset</button>
        <button id="gnBakeBtn" style="padding:4px 9px;background:#22664a;color:#fff;border:0;border-radius:4px;cursor:pointer;">Bake HSZ1</button>
        <span id="gnFrameLabel" style="margin-left:auto;font-size:11px;color:#b9cde8;">Frame 0 / 120</span>
      </div>
      <input id="gnScrub" type="range" min="0" max="120" value="0" style="width:100%;" />
      <canvas id="gnCanvas" width="320" height="180" style="width:100%;height:180px;background:#080c14;border-radius:6px;border:1px solid #26344d;"></canvas>
      <div id="gnSimStats" style="font-size:11px;color:#9bb0ce;">Simulation Zone ready (frame 0).</div>
      <input id="gnSearch" type="text" placeholder="Filter ${e} Geometry Nodes..." style="width:100%;box-sizing:border-box;background:#182234;color:#e6edf7;border:1px solid #304261;border-radius:4px;padding:4px 6px;" />
      <div id="gnCatalog" style="max-height:110px;overflow:auto;font-size:11px;background:#0b1019;padding:6px;border-radius:6px;border:1px solid #223047;"></div>
      <details style="font-size:10px;color:#8fa6c9;">
        <summary style="cursor:pointer;">Honest NOT IMPLEMENTED Gaps (${d.length})</summary>
        <ul style="margin:4px 0 0 16px;padding:0;">
          ${d.map(e=>`<li><strong>${e.feature}</strong>: ${e.reason}</li>`).join(``)}
        </ul>
      </details>
    </div>
  `,m.appendChild(g);let _=g.querySelector(`#ptgTabPt`),v=g.querySelector(`#ptgTabGn`),y=g.querySelector(`#ptgBodyPt`),b=g.querySelector(`#ptgBodyGn`),x=g.querySelector(`#ptgClose`);_.onclick=()=>{y.style.display=`flex`,b.style.display=`none`,_.style.background=`#264b8c`,v.style.background=`#1f2a3d`},v.onclick=()=>{y.style.display=`none`,b.style.display=`flex`,v.style.background=`#264b8c`,_.style.background=`#1f2a3d`,q(G.scrubToFrame(Number(p.value)))},x.onclick=()=>{g.style.display=`none`};let S=g.querySelector(`#ptCanvas`),C=S.getContext(`2d`),w=g.querySelector(`#ptStats`),T=g.querySelector(`#ptTierDiag`),E=g.querySelector(`#ptTier`),D=g.querySelector(`#ptAov`),O=g.querySelector(`#ptSpp`),k=g.querySelector(`#ptMis`),A=U(),j=null,M=null,N=null,o=0;function F(e){let n=D.value,{width:H,height:I}=e;S.width=H,S.height=I;let L=C.createImageData(H,I);if(n===`denoised`||n===`beauty`||n===`diffuse`||n===`specular`||n===`albedo`){let P=n===`denoised`?N??e.beauty:n===`beauty`?e.beauty:n===`diffuse`?e.diffuse:n===`specular`?e.specular:e.albedo,R=t(P,H,I,1);L.data.set(R)}else if(n===`normal`)for(let t=0;t<H*I;t++)L.data[t*4]=Math.round((e.normal[t*3]*.5+.5)*255),L.data[t*4+1]=Math.round((e.normal[t*3+1]*.5+.5)*255),L.data[t*4+2]=Math.round((e.normal[t*3+2]*.5+.5)*255),L.data[t*4+3]=255;else if(n===`depth`)for(let t=0;t<H*I;t++){let n=Math.max(0,Math.min(255,Math.round((1-e.depth[t]/6)*255)));L.data[t*4]=n,L.data[t*4+1]=n,L.data[t*4+2]=n,L.data[t*4+3]=255}else for(let t=0;t<H*I;t++){let n=Math.max(0,Math.min(255,Math.round(Math.sqrt(e.variance[t])*200)));L.data[t*4]=n,L.data[t*4+1]=Math.round(n*.45),L.data[t*4+2]=40,L.data[t*4+3]=255}C.putImageData(L,0,0)}function i(){if(!j||j.isCancelled||j.currentSpp>=j.targetSpp){o=0;return}j.renderSamples(2);let e=j.getBuffers();M=e;let t=R(e,{tier:e.tierUsed});N=t.denoised,F(e);let n=e.elapsedMs>0?(e.spp/(e.elapsedMs/1e3)).toFixed(1):`0`;w.textContent=`SPP ${e.spp}/${j.targetSpp} | ${n} spp/s | var=${e.meanVariance.toFixed(4)} | hash=${e.hash} | denoise=${t.iterationsApplied}p`,o=j.currentSpp<j.targetSpp&&!j.isCancelled?requestAnimationFrame(i):0}g.querySelector(`#ptRenderBtn`).onclick=()=>{o&&cancelAnimationFrame(o);let e=E.value,t=Math.max(1,Number(O.value)||16);j=new H(A,{width:96,height:96,targetSpp:t,tier:e,enableMis:k.checked,seed:2026}),j.tierDiagnostic?(T.textContent=`TIER DIAGNOSTIC: ${j.tierDiagnostic}`,T.style.display=`block`):T.style.display=`none`,i()},g.querySelector(`#ptCancelBtn`).onclick=()=>{j?.cancel(),o&&=(cancelAnimationFrame(o),0),M&&(w.textContent+=` [CANCELLED]`)},g.querySelector(`#ptResumeBtn`).onclick=()=>{j&&(j.resume(),i())},D.onchange=()=>{M&&F(M)},g.querySelector(`#ptExportPng`).onclick=()=>{let e=document.createElement(`a`);e.href=S.toDataURL(`image/png`),e.download=`han-pathtrace-${M?.spp??0}spp.png`,e.click()},g.querySelector(`#ptExportHdr`).onclick=()=>{if(!M)return;let e=z(N??M.beauty,M.width,M.height),t=new Uint8Array(e.byteLength);t.set(e);let n=new Blob([t],{type:`application/octet-stream`}),H=document.createElement(`a`);H.href=URL.createObjectURL(n),H.download=`han-pathtrace-${M.spp}spp.hdr`,H.click()};let a=g.querySelector(`#gnCanvas`),s=a.getContext(`2d`),p=g.querySelector(`#gnScrub`),B=g.querySelector(`#gnFrameLabel`),l=g.querySelector(`#gnSimStats`),r=g.querySelector(`#gnTierDiag`),c=g.querySelector(`#gnSearch`),W=g.querySelector(`#gnCatalog`),G=new n({seed:2026,spawnPerFrame:4,substeps:2},{tier:`high`,fps:60}),K=0;function q(e){s.fillStyle=`#080c14`,s.fillRect(0,0,a.width,a.height);let t=a.width*.5,n=a.height*.78;for(let H=0;H<e.pointCount;H++){let I=e.positions[H*3],L=e.positions[H*3+1],P=e.positions[H*3+2],R=e.ages[H],U=t+(I+P*.35)*34,V=n-(L*1.1-P*.18)*34,u=(195+R*85)%360;s.fillStyle=`hsl(${u}, 85%, 64%)`,s.beginPath(),s.arc(U,V,2.3,0,Math.PI*2),s.fill()}B.textContent=`Frame ${e.frame} / 120`,l.textContent=`Points: ${e.pointCount} | Cached: ${G.cachedFrameCount} | Hash: ${e.hash}`,G.tierDiagnostic?(r.textContent=`TIER DIAGNOSTIC: ${G.tierDiagnostic}`,r.style.display=`block`):r.style.display=`none`}p.oninput=()=>{q(G.scrubToFrame(Number(p.value)))},g.querySelector(`#gnPlayBtn`).onclick=()=>{K&&cancelAnimationFrame(K);let e=Number(p.value),t=()=>{e=e>=120?0:e+1,p.value=String(e),q(G.scrubToFrame(e)),K=e<120?requestAnimationFrame(t):0};K=requestAnimationFrame(t)},g.querySelector(`#gnPauseBtn`).onclick=()=>{K&&=(cancelAnimationFrame(K),0)},g.querySelector(`#gnResetBtn`).onclick=()=>{K&&=(cancelAnimationFrame(K),0),p.value=`0`,q(G.reset())},g.querySelector(`#gnBakeBtn`).onclick=()=>{let e=G.bakeRange(120);l.textContent=`Baked HSZ1: ${e.frameCount} frames, ${(e.bytes.length/1024).toFixed(1)} KB, CRC32=${e.crc32.toString(16)}`};let J=t=>{let n=t.trim().toLowerCase(),H=u.map(e=>e).filter(e=>!n||e.type.toLowerCase().includes(n)||(e.label??``).toLowerCase().includes(n)||(e.category??``).toLowerCase().includes(n));W.innerHTML=`<div style="color:#7f95b5;margin-bottom:4px;">Showing ${H.length} of ${e} functional nodes</div>`+H.slice(0,60).map(e=>`<div><code>${e.type}</code> <span style="color:#7f95b5;">[${e.category??`node`}]</span></div>`).join(``)};return J(``),c.oninput=()=>J(c.value),window.__hanItems1925={nodeCount:e,renderPathTrace:(e,n,I=128,L=!0)=>{let P=new H(A,{width:I,height:I,targetSpp:n,tier:e,enableMis:L,seed:2026});P.renderSamples(n);let U=P.getBuffers(),V=R(U,{tier:e});return M=U,N=V.denoised,F(U),{spp:U.spp,hash:U.hash,meanVariance:U.meanVariance,elapsedMs:U.elapsedMs,denoisedIterations:V.iterationsApplied,tierDiagnostic:U.tierDiagnostic,rgbaRaw:Array.from(t(U.beauty,I,I)),rgbaDenoised:Array.from(t(V.denoised,I,I))}},scrubSimZone:e=>{p.value=String(e);let t=G.scrubToFrame(e);return q(t),{frame:t.frame,pointCount:t.pointCount,hash:t.hash}}},g}export{m as openPathTraceGeoNodesPanel};