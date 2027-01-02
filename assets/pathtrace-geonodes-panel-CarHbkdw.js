import{Sp as e,_p as t,of as n,sf as r,vp as i,xp as a}from"./src-leBZ6W9T.js";import{f,h,p}from"./render-scale-virtual-geo-DUwkNJTM.js";import{d,n as c,p as l,t as o,u}from"./pathtrace-denoiser-CDq3RP6d.js";function m(m){let s=document.getElementById(`hanItems1925Panel`);if(s)return s.style.display=s.style.display===`none`?`flex`:`none`,s;let g=document.createElement(`aside`);g.id=`hanItems1925Panel`,g.style.cssText=`position:fixed;right:12px;bottom:52px;width:380px;max-height:82vh;background:#0f141e;color:#e6edf7;border:1px solid #2b3a55;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.55);font:12px/1.4 system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden;z-index:9999`,g.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#161e2e;border-bottom:1px solid #25334a;">
      <strong>Path Tracer (19) &amp; GeoNodes (25)</strong>
      <div>
        <button id="ptgTabPt" style="margin-right:4px;padding:3px 8px;background:#264b8c;color:#fff;border:0;border-radius:4px;cursor:pointer;">Path Tracer</button>
        <button id="ptgTabGn" style="margin-right:6px;padding:3px 8px;background:#1f2a3d;color:#cfe0ff;border:0;border-radius:4px;cursor:pointer;">GeoNodes (${t})</button>
        <button id="ptgClose" style="padding:2px 7px;background:#2c3547;color:#fff;border:0;border-radius:4px;cursor:pointer;">Close</button>
      </div>
    </div>
    <div id="ptgBodyPt" style="padding:10px;overflow:auto;display:flex;flex-direction:column;gap:8px;">
      <div style="font-size:11px;color:#9eb5d9;background:#141d2c;padding:6px;border-radius:6px;border:1px solid #24324a;">
        ${f}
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
      <div style="font-size:10px;color:#7f95b5;">Denoiser: ${o} | ML: ${c}</div>
    </div>
    <div id="ptgBodyGn" style="padding:10px;overflow:auto;display:none;flex-direction:column;gap:8px;">
      <div style="font-size:11px;color:#9eb5d9;background:#141d2c;padding:6px;border-radius:6px;border:1px solid #24324a;">
        ${a}
      </div>
      <div style="font-size:10px;color:#8fa6c9;">${n}</div>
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
      <input id="gnSearch" type="text" placeholder="Filter ${t} Geometry Nodes..." style="width:100%;box-sizing:border-box;background:#182234;color:#e6edf7;border:1px solid #304261;border-radius:4px;padding:4px 6px;" />
      <div id="gnCatalog" style="max-height:110px;overflow:auto;font-size:11px;background:#0b1019;padding:6px;border-radius:6px;border:1px solid #223047;"></div>
      <details style="font-size:10px;color:#8fa6c9;">
        <summary style="cursor:pointer;">Honest NOT IMPLEMENTED Gaps (${e.length})</summary>
        <ul style="margin:4px 0 0 16px;padding:0;">
          ${e.map(e=>`<li><strong>${e.feature}</strong>: ${e.reason}</li>`).join(``)}
        </ul>
      </details>
    </div>
  `,m.appendChild(g);let _=g.querySelector(`#ptgTabPt`),v=g.querySelector(`#ptgTabGn`),y=g.querySelector(`#ptgBodyPt`),b=g.querySelector(`#ptgBodyGn`),x=g.querySelector(`#ptgClose`);_.onclick=()=>{y.style.display=`flex`,b.style.display=`none`,_.style.background=`#264b8c`,v.style.background=`#1f2a3d`},v.onclick=()=>{y.style.display=`none`,b.style.display=`flex`,v.style.background=`#264b8c`,_.style.background=`#1f2a3d`,q(G.scrubToFrame(Number(z.value)))},x.onclick=()=>{g.style.display=`none`};let S=g.querySelector(`#ptCanvas`),C=S.getContext(`2d`),w=g.querySelector(`#ptStats`),T=g.querySelector(`#ptTierDiag`),E=g.querySelector(`#ptTier`),D=g.querySelector(`#ptAov`),O=g.querySelector(`#ptSpp`),k=g.querySelector(`#ptMis`),A=h(),j=null,M=null,N=null,P=0;function F(e){let t=D.value,{width:n,height:r}=e;S.width=n,S.height=r;let i=C.createImageData(n,r);if(t===`denoised`||t===`beauty`||t===`diffuse`||t===`specular`||t===`albedo`){let a=t===`denoised`?N??e.beauty:t===`beauty`?e.beauty:t===`diffuse`?e.diffuse:t===`specular`?e.specular:e.albedo,f=l(a,n,r,1);i.data.set(f)}else if(t===`normal`)for(let t=0;t<n*r;t++)i.data[t*4]=Math.round((e.normal[t*3]*.5+.5)*255),i.data[t*4+1]=Math.round((e.normal[t*3+1]*.5+.5)*255),i.data[t*4+2]=Math.round((e.normal[t*3+2]*.5+.5)*255),i.data[t*4+3]=255;else if(t===`depth`)for(let t=0;t<n*r;t++){let n=Math.max(0,Math.min(255,Math.round((1-e.depth[t]/6)*255)));i.data[t*4]=n,i.data[t*4+1]=n,i.data[t*4+2]=n,i.data[t*4+3]=255}else for(let t=0;t<n*r;t++){let n=Math.max(0,Math.min(255,Math.round(Math.sqrt(e.variance[t])*200)));i.data[t*4]=n,i.data[t*4+1]=Math.round(n*.45),i.data[t*4+2]=40,i.data[t*4+3]=255}C.putImageData(i,0,0)}function I(){if(!j||j.isCancelled||j.currentSpp>=j.targetSpp){P=0;return}j.renderSamples(2);let e=j.getBuffers();M=e;let t=u(e,{tier:e.tierUsed});N=t.denoised,F(e);let n=e.elapsedMs>0?(e.spp/(e.elapsedMs/1e3)).toFixed(1):`0`;w.textContent=`SPP ${e.spp}/${j.targetSpp} | ${n} spp/s | var=${e.meanVariance.toFixed(4)} | hash=${e.hash} | denoise=${t.iterationsApplied}p`,P=j.currentSpp<j.targetSpp&&!j.isCancelled?requestAnimationFrame(I):0}g.querySelector(`#ptRenderBtn`).onclick=()=>{P&&cancelAnimationFrame(P);let e=E.value,t=Math.max(1,Number(O.value)||16);j=new p(A,{width:96,height:96,targetSpp:t,tier:e,enableMis:k.checked,seed:2026}),j.tierDiagnostic?(T.textContent=`TIER DIAGNOSTIC: ${j.tierDiagnostic}`,T.style.display=`block`):T.style.display=`none`,I()},g.querySelector(`#ptCancelBtn`).onclick=()=>{j?.cancel(),P&&=(cancelAnimationFrame(P),0),M&&(w.textContent+=` [CANCELLED]`)},g.querySelector(`#ptResumeBtn`).onclick=()=>{j&&(j.resume(),I())},D.onchange=()=>{M&&F(M)},g.querySelector(`#ptExportPng`).onclick=()=>{let e=document.createElement(`a`);e.href=S.toDataURL(`image/png`),e.download=`han-pathtrace-${M?.spp??0}spp.png`,e.click()},g.querySelector(`#ptExportHdr`).onclick=()=>{if(!M)return;let e=d(N??M.beauty,M.width,M.height),t=new Uint8Array(e.byteLength);t.set(e);let n=new Blob([t],{type:`application/octet-stream`}),r=document.createElement(`a`);r.href=URL.createObjectURL(n),r.download=`han-pathtrace-${M.spp}spp.hdr`,r.click()};let L=g.querySelector(`#gnCanvas`),R=L.getContext(`2d`),z=g.querySelector(`#gnScrub`),B=g.querySelector(`#gnFrameLabel`),V=g.querySelector(`#gnSimStats`),H=g.querySelector(`#gnTierDiag`),U=g.querySelector(`#gnSearch`),W=g.querySelector(`#gnCatalog`),G=new r({seed:2026,spawnPerFrame:4,substeps:2},{tier:`high`,fps:60}),K=0;function q(e){R.fillStyle=`#080c14`,R.fillRect(0,0,L.width,L.height);let t=L.width*.5,n=L.height*.78;for(let r=0;r<e.pointCount;r++){let i=e.positions[r*3],a=e.positions[r*3+1],f=e.positions[r*3+2],h=e.ages[r],p=t+(i+f*.35)*34,d=n-(a*1.1-f*.18)*34,c=(195+h*85)%360;R.fillStyle=`hsl(${c}, 85%, 64%)`,R.beginPath(),R.arc(p,d,2.3,0,Math.PI*2),R.fill()}B.textContent=`Frame ${e.frame} / 120`,V.textContent=`Points: ${e.pointCount} | Cached: ${G.cachedFrameCount} | Hash: ${e.hash}`,G.tierDiagnostic?(H.textContent=`TIER DIAGNOSTIC: ${G.tierDiagnostic}`,H.style.display=`block`):H.style.display=`none`}z.oninput=()=>{q(G.scrubToFrame(Number(z.value)))},g.querySelector(`#gnPlayBtn`).onclick=()=>{K&&cancelAnimationFrame(K);let e=Number(z.value),t=()=>{e=e>=120?0:e+1,z.value=String(e),q(G.scrubToFrame(e)),K=e<120?requestAnimationFrame(t):0};K=requestAnimationFrame(t)},g.querySelector(`#gnPauseBtn`).onclick=()=>{K&&=(cancelAnimationFrame(K),0)},g.querySelector(`#gnResetBtn`).onclick=()=>{K&&=(cancelAnimationFrame(K),0),z.value=`0`,q(G.reset())},g.querySelector(`#gnBakeBtn`).onclick=()=>{let e=G.bakeRange(120);V.textContent=`Baked HSZ1: ${e.frameCount} frames, ${(e.bytes.length/1024).toFixed(1)} KB, CRC32=${e.crc32.toString(16)}`};let J=e=>{let n=e.trim().toLowerCase(),r=i.map(e=>e).filter(e=>!n||e.type.toLowerCase().includes(n)||(e.label??``).toLowerCase().includes(n)||(e.category??``).toLowerCase().includes(n));W.innerHTML=`<div style="color:#7f95b5;margin-bottom:4px;">Showing ${r.length} of ${t} functional nodes</div>`+r.slice(0,60).map(e=>`<div><code>${e.type}</code> <span style="color:#7f95b5;">[${e.category??`node`}]</span></div>`).join(``)};return J(``),U.oninput=()=>J(U.value),window.__hanItems1925={nodeCount:t,renderPathTrace:(e,t,n=128,r=!0)=>{let i=new p(A,{width:n,height:n,targetSpp:t,tier:e,enableMis:r,seed:2026});i.renderSamples(t);let a=i.getBuffers(),f=u(a,{tier:e});return M=a,N=f.denoised,F(a),{spp:a.spp,hash:a.hash,meanVariance:a.meanVariance,elapsedMs:a.elapsedMs,denoisedIterations:f.iterationsApplied,tierDiagnostic:a.tierDiagnostic,rgbaRaw:Array.from(l(a.beauty,n,n)),rgbaDenoised:Array.from(l(f.denoised,n,n))}},scrubSimZone:e=>{z.value=String(e);let t=G.scrubToFrame(e);return q(t),{frame:t.frame,pointCount:t.pointCount,hash:t.hash}}},g}export{m as openPathTraceGeoNodesPanel};