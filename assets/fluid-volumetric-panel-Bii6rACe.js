const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./hybrid-nanovdb-DhlmB_am.js","./babylon-accessibility--7K2Pnc5.js","./rolldown-runtime-DJdMvP4l.js","./babylon-Co_3E7BI.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,i as n,n as c,o,r,t as l}from"./fluid-volumetric-VlhMwaKx.js";import{t as s}from"./volume-grid-registry-D-SHOZ_D.js";import{a,i}from"./volume-viewport-D2FGuume.js";import{Jft as u,Xft as d}from"./babylon-accessibility--7K2Pnc5.js";d();function f(e,t){let n=document.createElement(e);return t!==void 0&&(n.textContent=t),n}var p=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 vNdc;
out vec4 fragColor;
uniform sampler3D uField;
uniform vec3 uEye; uniform vec3 uForward;
uniform vec3 uRight; uniform vec3 uUp;
uniform vec3 uHalf; uniform float uSigma;
uniform float uAspect; uniform float uMode;
vec3 fireRamp(float t){
  float c = clamp(t, 0.0, 1.0);
  return vec3(min(1.0,1.9*c), clamp(1.7*c-0.45,0.0,1.0),
    clamp(1.6*c-1.05,0.0,1.0));
}
void main(){
  float tanHalf = tan(radians(20.0));
  vec3 dir = normalize(uForward + uRight*vNdc.x*tanHalf*uAspect
    + uUp*vNdc.y*tanHalf);
  vec3 inv = 1.0/dir;
  vec3 ta = (-uHalf-uEye)*inv;
  vec3 tb = (uHalf-uEye)*inv;
  vec3 tmin = min(ta,tb); vec3 tmax = max(ta,tb);
  float t0 = max(max(tmin.x,tmin.y),tmin.z);
  float t1 = min(min(tmax.x,tmax.y),tmax.z);
  float bt = clamp(0.5-0.5*vNdc.y,0.0,1.0);
  vec3 bg = (uMode>1.5)
    ? mix(vec3(0.45,0.62,0.82), vec3(0.78,0.84,0.90), bt)
    : mix(vec3(0.05,0.06,0.09), vec3(0.10,0.09,0.10), bt);
  float alpha = 0.0; vec3 acc = vec3(0.0);
  if (t1 > max(t0,0.0)) {
    float start = max(t0,0.0);
    float chord = t1-start;
    int steps = 96;
    float stepVox = chord*48.0/float(steps);
    for (int s=0;s<96;s++){
      if (alpha>0.995) break;
      float t = start + (float(s)+0.5)/float(steps)*chord;
      vec3 p = uEye + dir*t;
      vec3 uvw = p/(2.0*uHalf)+0.5;
      vec4 f = texture(uField, uvw);
      float d = f.r;
      if (d<=0.004) continue;
      float temp = f.g*2.0;
      float a = 1.0-exp(-d*uSigma*stepVox);
      float shade = 0.45+0.55*uvw.y;
      vec3 rgb;
      if (uMode<0.5 || temp>0.25) {
        float smoke = 0.16+0.30*shade;
        float m = clamp(temp/0.9,0.0,1.0);
        rgb = mix(vec3(smoke), fireRamp(temp/1.6)*1.6, m);
      } else if (uMode>2.5) {
        float v = 0.72+0.20*shade; rgb = vec3(v*0.96,v,v*1.04);
      } else if (uMode>1.5) {
        float v = 0.62+0.38*shade; rgb = vec3(v,v*0.99,v*1.02);
      } else {
        float v = 0.16+0.30*shade; rgb = vec3(v,v,v*1.03);
      }
      float wgt = (1.0-alpha)*a;
      acc += wgt*rgb; alpha += wgt;
    }
  }
  fragColor = vec4(acc+(1.0-alpha)*bg, 1.0);
}`,m=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vNdc;
void main(){ vNdc=aPos; gl_Position=vec4(aPos,0.0,1.0); }`,h=[{key:`emissionRate`,label:`Emission rate`,min:0,max:8,step:.1},{key:`heatRate`,label:`Heat rate (fire)`,min:0,max:8,step:.1},{key:`emitterRadius`,label:`Emitter radius (cells)`,min:.5,max:12,step:.5},{key:`riseSpeed`,label:`Rise speed`,min:0,max:20,step:.5},{key:`buoyancy`,label:`Buoyancy`,min:0,max:8,step:.1},{key:`vorticity`,label:`Vorticity confinement`,min:0,max:6,step:.1},{key:`dissipation`,label:`Density dissipation`,min:0,max:1.5,step:.01},{key:`cooling`,label:`Cooling`,min:0,max:3,step:.05},{key:`windX`,label:`Wind X`,min:-8,max:8,step:.2},{key:`windZ`,label:`Wind Z`,min:-8,max:8,step:.2},{key:`coverage`,label:`Cloud/fog coverage`,min:0,max:1,step:.05},{key:`sigma`,label:`Extinction sigma`,min:.05,max:2.5,step:.05},{key:`projectionIterations`,label:`Projection iterations`,min:0,max:80,step:1}];function g(d){let g=f(`div`);g.setAttribute(`data-testid`,`fluid-volumetric-panel`),g.style.cssText=`position:fixed;right:12px;top:56px;z-index:62;width:min(560px,94vw);max-height:88vh;overflow:auto;background:#14181f;color:#e8ecf1;border:1px solid #39424f;border-radius:10px;padding:12px;font:13px/1.5 system-ui,sans-serif`,g.append(f(`h3`,`Fluid Volumetric — Smoke / Fire / Cloud / Fog`)),g.append(f(`p`,`Dynamic density + temperature field solved on a coarse grid (semi-Lagrangian advection, buoyancy, vorticity confinement, Jacobi pressure projection) and raymarched in WebGL2 (labelled CPU fallback). `+l+`.`));let _=f(`canvas`);_.width=480,_.height=360,_.style.cssText=`width:100%;border-radius:6px;background:#0b0e13`,_.setAttribute(`data-testid`,`fluid-volumetric-canvas`),g.append(_);let v=f(`div`,`Ready.`);v.setAttribute(`data-testid`,`fluid-volumetric-status`),g.append(v);let y=n(`fire`),b=new c(y),x=!1,S=0,C=!1,w=`cpu-fallback (labelled)`,T=_.getContext(`webgl2`),E=null,D=null;if(T){let e=(e,t)=>{let n=T.createShader(e);return n?(T.shaderSource(n,t),T.compileShader(n),T.getShaderParameter(n,T.COMPILE_STATUS)?n:null):null},t=e(T.VERTEX_SHADER,m),n=e(T.FRAGMENT_SHADER,p);if(t&&n&&(E=T.createProgram())&&(T.attachShader(E,t),T.attachShader(E,n),T.linkProgram(E),T.getProgramParameter(E,T.LINK_STATUS)||(E=null)),E){let e=T.createBuffer();T.bindBuffer(T.ARRAY_BUFFER,e),T.bufferData(T.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),T.STATIC_DRAW),T.enableVertexAttribArray(0),T.vertexAttribPointer(0,2,T.FLOAT,!1,0,0),D=T.createTexture(),w=`webgl2-raymarch (densified field)`}}function O(){let e=b.settings;if(T&&E&&D){T.viewport(0,0,_.width,_.height),T.useProgram(E),T.activeTexture(T.TEXTURE0),T.bindTexture(T.TEXTURE_3D,D),T.texParameteri(T.TEXTURE_3D,T.TEXTURE_MIN_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_3D,T.TEXTURE_MAG_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_3D,T.TEXTURE_WRAP_S,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_3D,T.TEXTURE_WRAP_T,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_3D,T.TEXTURE_WRAP_R,T.CLAMP_TO_EDGE),T.texImage3D(T.TEXTURE_3D,0,T.RGBA8,e.nx,e.ny,e.nz,0,T.RGBA,T.UNSIGNED_BYTE,b.rgbaField());let t=a({yawDeg:28,pitchDeg:14,distance:1.9}),n=i([e.nx,e.ny,e.nz]),c=e=>T.getUniformLocation(E,e);T.uniform1i(c(`uField`),0),T.uniform3f(c(`uEye`),...t.eye),T.uniform3f(c(`uForward`),...t.forward),T.uniform3f(c(`uRight`),...t.right),T.uniform3f(c(`uUp`),...t.up),T.uniform3f(c(`uHalf`),...n),T.uniform1f(c(`uSigma`),e.sigma),T.uniform1f(c(`uAspect`),_.width/_.height),T.uniform1f(c(`uMode`),(e=>e===`fire`?0:e===`smoke`?1:e===`cloud`?2:3)(e.mode)),T.drawArrays(T.TRIANGLES,0,3)}else{let e=t(b,{width:240,height:180,steps:64}),n=_.getContext(`2d`);if(n){let t=f(`canvas`);t.width=e.width,t.height=e.height,t.getContext(`2d`)?.putImageData(new ImageData(new Uint8ClampedArray(e.rgba),e.width,e.height),0,0),n.imageSmoothingEnabled=!0,n.drawImage(t,0,0,_.width,_.height)}}let n=b.stats();v.textContent=`${e.mode} ${e.nx}x${e.ny}x${e.nz} step ${n.step} t=${n.time.toFixed(2)}s mass=${n.mass.toFixed(1)} maxDensity=${n.maxDensity.toFixed(2)} maxTemp=${n.maxTemperature.toFixed(2)} active=${n.activeVoxels} |div| ${n.divergenceBeforeProjection.toFixed(4)} -> ${n.divergenceAfterProjection.toFixed(4)} backend=${w}; device NOT VERIFIED`}function k(e){y=e,b=new c(y),O()}let A=f(`div`);A.style.cssText=`display:flex;flex-wrap:wrap;gap:6px;margin:8px 0`;let j=f(`select`);j.setAttribute(`data-testid`,`fluid-volumetric-mode`);for(let e of[`fire`,`smoke`,`cloud`,`fog`]){let t=f(`option`,e[0].toUpperCase()+e.slice(1));t.value=e,j.append(t)}j.addEventListener(`change`,()=>{k(n(j.value)),H()});let M=f(`button`,`Play`);M.setAttribute(`data-testid`,`fluid-volumetric-play`);let N=f(`button`,`Step`),P=f(`button`,`Reset`),F=f(`button`,`Publish to main viewport`),I=f(`button`,`Verify NanoVDB WASM catalog`),L=f(`button`,`Save .hm (FLUD)`),R=f(`label`,`Open .hm `),z=f(`input`);z.type=`file`,z.accept=`.hm`,R.append(z),A.append(j,M,N,P,F,I,L,R),g.append(A);let B=new Map,V=f(`div`);V.style.cssText=`display:grid;grid-template-columns:1fr 1fr;gap:4px 14px`;for(let e of h){let t=f(`label`);t.style.cssText=`display:flex;flex-direction:column;font-size:12px`;let n=f(`input`);n.type=`range`,n.min=String(e.min),n.max=String(e.max),n.step=String(e.step),n.setAttribute(`data-testid`,`fluid-slider-${e.key}`),n.addEventListener(`input`,()=>{let t=Number(n.value);y={...y,[e.key]:t},b.updateSettings(y),O()}),B.set(e.key,n),t.append(f(`span`,e.label),n),V.append(t)}function H(){for(let e of h){let t=B.get(e.key);t&&(t.value=String(y[e.key]))}}g.append(V),H();let U=()=>{!C&&x&&(b.step(1/30),O(),S=requestAnimationFrame(U))};M.addEventListener(`click`,()=>{x=!x,M.textContent=x?`Pause`:`Play`,x?S=requestAnimationFrame(U):cancelAnimationFrame(S)}),N.addEventListener(`click`,()=>{b.step(1/30),O()}),P.addEventListener(`click`,()=>k(y)),F.addEventListener(`click`,()=>{try{let e=s.register({settings:o(b),sample:(e,t,n)=>b.sampleDensity(e,t,n),sourceLabel:`fluid volumetric ${y.mode} field (step ${b.stepCount}, densified sampler)`});s.requestSceneNode(e.gridId),v.textContent=`Published ${e.gridId} to main viewport registry (revision ${e.revision}); canonical volume node requested. Densified sampler, not native NanoVDB tree.`}catch(e){v.textContent=`Publish failed: ${e instanceof Error?e.message:String(e)}`}}),I.addEventListener(`click`,()=>{v.textContent=`Loading NanoVDB WASM catalog...`,(async()=>{try{let e=await u(()=>import(`./hybrid-nanovdb-DhlmB_am.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),t=(await e.NanoVdbSession.open()).createPrimitive(`fog-box`,{a:y.nx,b:y.ny,c:y.nz,voxelSize:1});v.textContent=`NanoVDB ${e.NANOVDB_STATUS.version} WASM verified: fog-box active=${t.activeVoxels} buffer=${t.bufferBytes}B checksum=${t.checksumMode}. Shim exposes primitives only — dynamic field stays densified-sampler (labelled gap, no native tree write).`}catch(e){v.textContent=`NanoVDB catalog check failed: ${e instanceof Error?e.message:String(e)}`}})()}),L.addEventListener(`click`,()=>{let t=e(b),n=new Blob([t.buffer],{type:`application/octet-stream`}),c=f(`a`);c.href=URL.createObjectURL(n),c.download=`fluid-${y.mode}.hm`,c.click(),URL.revokeObjectURL(c.href),v.textContent=`Saved .hm FLUD snapshot (${t.length} bytes).`}),z.addEventListener(`change`,()=>{let e=z.files?.[0];e&&e.arrayBuffer().then(e=>{try{let t=r(new Uint8Array(e));b=t.sim,y=t.snapshot.settings,j.value=y.mode,H(),O(),v.textContent=`Opened .hm FLUD snapshot step ${t.snapshot.step}.`}catch(e){v.textContent=`Open failed: ${e instanceof Error?e.message:String(e)}`}})}),d.append(g);for(let e=0;e<45;e++)b.step(1/30);return O(),{dispose(){C=!0,x=!1,cancelAnimationFrame(S),T&&D&&T.deleteTexture(D),T&&E&&T.deleteProgram(E),g.remove()}}}export{g as mountFluidVolumetricPanel};