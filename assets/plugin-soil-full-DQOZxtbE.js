const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.module-nc45x2Gj.js","./three.core-CkdinVwq.js","./three.module-DnqDtC6D.js"])))=>i.map(i=>d[i]);
import{a as e,o as t,t as n}from"./item58-terrain-deform-vXIg-KZI.js";import{Bc as r,Gc as i,Hc as p,Kc as o,Rc as s,Uc as c,Vc as l,Wc as u,qc as d,zc as f}from"./src-leBZ6W9T.js";import{a}from"./plugin-terrain-assets-Do5k1Eik.js";import{Jft as m,Xft as h}from"./babylon-accessibility--7K2Pnc5.js";h();function g(e,t,n){let r=a[e],i=f[n].resolution;if(t===`ao`||t===`displacement`){let e=t===`ao`?`ao`:`disp`;return`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/${i}/${r.slug}/${r.slug}_${e}_${i}.jpg`}return r[t].replace(`/1k/`,`/${i}/`).replace(`_1k.jpg`,`_${i}.jpg`)}var _=`
uniform sampler2D uTerrainData;
uniform sampler2D uDisp;
uniform float uDispScale;
uniform float uTiling;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec4 vData;
void main(){
  vUv = uv;
  vec4 data = texture2D(uTerrainData, uv);
  vData = data;
  vec3 pos = position;
  // Deformation heightfield (R: [-1,1] m) + soil
  // displacement detail, both in metres before the panel
  // rotates the plane flat (plane local +z = world up).
  float height = data.r * 2.0 - 1.0;
  float disp = texture2D(uDisp, uv * uTiling).r;
  pos.z += height + (disp - 0.5) * uDispScale;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,v=`
precision highp float;
uniform sampler2D uDiff0, uNor0, uRough0, uAo0;
uniform sampler2D uDiff1, uNor1, uRough1, uAo1;
uniform sampler2D uDiff2, uNor2, uRough2, uAo2;
uniform sampler2D uDiff3, uNor3, uRough3, uAo3;
uniform sampler2D uSplat;
uniform float uTiling, uNormalStrength, uRoughScale;
uniform float uAoStrength, uWetness, uLightAngle;
uniform vec3 uCamPos;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec4 vData;
void main(){
  vec2 tUv = vUv * uTiling;
  vec4 w = texture2D(uSplat, vUv);
  float wSum = max(w.r + w.g + w.b + w.a, 1e-4);
  w /= wSum;
  vec3 albedo = texture2D(uDiff0, tUv).rgb * w.r
    + texture2D(uDiff1, tUv).rgb * w.g
    + texture2D(uDiff2, tUv).rgb * w.b
    + texture2D(uDiff3, tUv).rgb * w.a;
  vec3 nrm = texture2D(uNor0, tUv).rgb * w.r
    + texture2D(uNor1, tUv).rgb * w.g
    + texture2D(uNor2, tUv).rgb * w.b
    + texture2D(uNor3, tUv).rgb * w.a;
  float rough = texture2D(uRough0, tUv).r * w.r
    + texture2D(uRough1, tUv).r * w.g
    + texture2D(uRough2, tUv).r * w.b
    + texture2D(uRough3, tUv).r * w.a;
  float ao = texture2D(uAo0, tUv).r * w.r
    + texture2D(uAo1, tUv).r * w.g
    + texture2D(uAo2, tUv).r * w.b
    + texture2D(uAo3, tUv).r * w.a;
  // Wetness: moisture (G) + rut depth (B) darken albedo,
  // drop roughness, and ponded ruts get puddle specular.
  float moisture = clamp(vData.g * uWetness, 0.0, 1.0);
  float rut = vData.b;
  float wet = clamp(moisture * 0.8 + rut * 0.7, 0.0, 1.0);
  albedo *= mix(1.0, 0.55, wet);
  rough = clamp(rough * uRoughScale *
    mix(1.0, 0.35, wet), 0.04, 1.0);
  float puddle = smoothstep(0.75, 1.0, moisture) *
    smoothstep(0.15, 0.6, rut);
  ao = mix(1.0, ao, uAoStrength) *
    mix(1.0, 0.72, rut);

  vec3 tn = nrm * 2.0 - 1.0;
  tn.xy *= uNormalStrength * mix(1.0, 0.45, puddle);
  vec3 N = normalize(vec3(tn.x, tn.z, tn.y));
  vec3 L = normalize(vec3(cos(uLightAngle), 0.75,
    sin(uLightAngle)));
  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 H = normalize(L + V);
  float ndl = max(dot(N, L), 0.0);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float a = rough * rough;
  float a2 = a * a;
  float d = ndh * ndh * (a2 - 1.0) + 1.0;
  float D = a2 / max(3.14159 * d * d, 1e-5);
  vec3 F0 = mix(vec3(0.04), vec3(0.09), puddle);
  vec3 F = F0 + (1.0 - F0) *
    pow(1.0 - max(dot(H, V), 0.0), 5.0);
  float k = a * 0.5;
  float G = (ndl / (ndl * (1.0 - k) + k)) *
            (ndv / (ndv * (1.0 - k) + k));
  vec3 spec = D * G * F / max(4.0 * ndl * ndv, 1e-4);
  vec3 col = ((1.0 - F) * albedo / 3.14159 + spec) *
    ndl * 2.6 * ao + albedo * 0.16 * ao;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function y(a){let h=p(),y=document.createElement(`div`),b=document.createElement(`h4`);b.textContent=s.title;let x=document.createElement(`p`);x.textContent=`Soil + mud + grass + rock GPU splat, each diffuse+normal+roughness+AO, deformation height displacement, wetness/puddle shading, vehicle ruts, footprints, rain erosion. Textures lazy-fetch from Poly Haven CC0 on Load. `+s.limits;let S=document.createElement(`canvas`);S.width=640,S.height=400,S.style.width=`100%`,S.style.display=`block`,S.style.background=`#14181f`,S.setAttribute(`data-testid`,`soil-full-canvas`);let C=document.createElement(`p`);C.setAttribute(`data-testid`,`soil-full-status`),C.textContent=`Not loaded yet (lazy).`;let w=document.createElement(`div`);w.style.display=`flex`,w.style.flexWrap=`wrap`,w.style.gap=`8px`;let T=h.settings.quality,E=!1,D=null,O=null,k=.8,A=(e=``)=>{let n=t(h.field);C.textContent=`Moisture ${(n.meanMoisture*100).toFixed(0)}% | max rut ${(n.maxRutDepthM*100).toFixed(1)} cm | rut volume ${n.rutVolumeM3.toFixed(2)} m3 | footprints ${h.footprintCount} | eroded ${h.field.erodedVolumeM3.toFixed(3)} m3`+(e?` | ${e}`:``)},j=document.createElement(`select`);j.setAttribute(`data-testid`,`soil-full-quality`),j.setAttribute(`aria-label`,`Quality tier`),j.style.minHeight=`56px`;for(let[e,t]of Object.entries(f)){let n=document.createElement(`option`);n.value=e,n.textContent=t.label,j.append(n)}j.addEventListener(`change`,()=>{T=j.value,h.settings.quality=T,C.textContent=`Quality ${f[T].label} — press Load GPU Soil to fetch.`});let M=document.createElement(`button`);M.type=`button`,M.textContent=`Load GPU Soil`,M.style.minHeight=`56px`,M.setAttribute(`data-testid`,`soil-full-load`),w.append(j,M);let N=(e,t,n,r,i,p,o)=>{let s=document.createElement(`label`);s.textContent=`${e} `,s.style.minHeight=`56px`;let c=document.createElement(`input`);c.type=`range`,c.min=String(n),c.max=String(r),c.step=String(i),c.value=String(p()),c.setAttribute(`data-testid`,t),c.setAttribute(`aria-label`,e);let l=document.createElement(`span`);l.textContent=p().toFixed(2),c.addEventListener(`input`,()=>{o(Number(c.value)),l.textContent=Number(c.value).toFixed(2),O?.()}),s.append(c,l),w.append(s)};N(`Moisture`,`soil-full-moisture`,0,1,.01,()=>.85,e=>{l(h,e),A()}),N(`Wetness`,`soil-full-wetness`,0,1.5,.01,()=>h.settings.wetness,e=>{h.settings.wetness=e}),N(`Displacement`,`soil-full-disp`,0,1,.01,()=>h.settings.displacementScale,e=>{h.settings.displacementScale=e}),N(`Normal strength`,`soil-full-normal`,0,2,.01,()=>h.settings.normalStrength,e=>{h.settings.normalStrength=e}),N(`Roughness scale`,`soil-full-rough`,.2,1.5,.01,()=>h.settings.roughnessScale,e=>{h.settings.roughnessScale=e}),N(`AO strength`,`soil-full-ao`,0,1,.01,()=>h.settings.aoStrength,e=>{h.settings.aoStrength=e}),N(`Erosion rate`,`soil-full-erosion`,0,.01,1e-4,()=>h.settings.erosionRate,e=>{h.settings.erosionRate=e}),N(`Light angle`,`soil-full-light`,0,6.28,.01,()=>k,e=>{k=e});let P=(e,t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.textContent=e,r.style.minHeight=`56px`,r.setAttribute(`data-testid`,t),r.addEventListener(`click`,()=>{let e=n();O?.(),A(e)}),w.append(r)};return P(`Drive Mud Pass`,`soil-full-drive`,()=>{let t=e(24,3),r=0,i=0;for(let e=0;e<160;e++){let e=d(h,n,t,{throttle:.75,steer:0,winch:!1},.05,r);if(r=e.accelMPerS2,i=Math.max(i,e.maxSinkageM),t.z>29)break}return`drove ${t.distanceM.toFixed(1)} m, sinkage ${(i*100).toFixed(1)} cm`+(t.stuck?`, stuck`:``)}),P(`Footprints`,`soil-full-footprints`,()=>{let e=0;for(let t=0;t<12;t++){let n=o(h,22+t%2*.45,4+t*.75,0,800);e=Math.max(e,n.depthM)}return`footprint depth ${(e*100).toFixed(1)} cm`}),P(`Rain + Erosion`,`soil-full-rain`,()=>{let e=i(h,20);return`channel cells ${e.channelCells}, standing water ${e.standingWaterVolumeM3.toFixed(2)} m3`}),P(`Reset Soil`,`soil-full-reset`,()=>{let e=p({settings:h.settings});return h.field=e.field,h.footprintCount=0,h.vehiclePasses=0,`reset`}),M.addEventListener(`click`,()=>{C.textContent=`Loading Three.js + soil maps...`,(async()=>{try{let e=await m(()=>import(`./three.module-nc45x2Gj.js`),__vite__mapDeps([0,1,2]),import.meta.url);if(E)return;D?.();let t=new e.WebGLRenderer({canvas:S,antialias:!0});t.setSize(640,400,!1),t.toneMapping=e.ACESFilmicToneMapping;let n=new e.Scene;n.background=new e.Color(1316895);let i=new e.PerspectiveCamera(45,1.6,.1,100);i.position.set(0,7.5,10.5),i.lookAt(0,0,0);let p=new e.TextureLoader;p.setCrossOrigin(`anonymous`);let o=(t,n)=>new Promise((r,i)=>{p.load(g(t,n,T),t=>{t.wrapS=e.RepeatWrapping,t.wrapT=e.RepeatWrapping,t.anisotropy=4,t.colorSpace=n===`diffuse`?e.SRGBColorSpace:e.NoColorSpace,r(t)},void 0,i)}),s=[`diffuse`,`normal`,`roughness`,`ao`],l=await Promise.all(r.map(e=>Promise.all(s.map(t=>o(e,t))))),d=await o(`soil`,`displacement`);if(E){t.dispose();return}let a=h.field,y=new e.DataTexture(c(h),a.nx,a.nz,e.RGBAFormat);y.minFilter=e.LinearFilter,y.magFilter=e.LinearFilter,y.needsUpdate=!0;let b=new e.DataTexture(u(h),a.nx,a.nz,e.RGBAFormat);b.minFilter=e.LinearFilter,b.magFilter=e.LinearFilter,b.needsUpdate=!0;let x={uTerrainData:{value:y},uSplat:{value:b},uDisp:{value:d},uDispScale:{value:h.settings.displacementScale},uTiling:{value:f[T].tiling},uNormalStrength:{value:h.settings.normalStrength},uRoughScale:{value:h.settings.roughnessScale},uAoStrength:{value:h.settings.aoStrength},uWetness:{value:h.settings.wetness},uLightAngle:{value:k},uCamPos:{value:i.position}};l.forEach((e,t)=>{x[`uDiff${t}`]={value:e[0]},x[`uNor${t}`]={value:e[1]},x[`uRough${t}`]={value:e[2]},x[`uAo${t}`]={value:e[3]}});let C=new e.ShaderMaterial({vertexShader:_,fragmentShader:v,uniforms:x}),w=f[T],j=new e.PlaneGeometry(24,16,w.segmentsX,w.segmentsZ),M=new e.Mesh(j,C);M.rotation.x=-Math.PI/2,n.add(M);let N=()=>{y.image.data.set(c(h)),y.needsUpdate=!0,b.image.data.set(u(h)),b.needsUpdate=!0,x.uDispScale.value=h.settings.displacementScale,x.uNormalStrength.value=h.settings.normalStrength,x.uRoughScale.value=h.settings.roughnessScale,x.uAoStrength.value=h.settings.aoStrength,x.uWetness.value=h.settings.wetness,x.uLightAngle.value=k,t.render(n,i)};O=N,N(),A(`GPU soil loaded (${w.resolution}, Poly Haven CC0 soil/mud/grass/rock)`),D=()=>{O=null,j.dispose(),C.dispose();for(let e of l)for(let t of e)t.dispose();d.dispose(),y.dispose(),b.dispose(),t.dispose()}}catch(e){C.textContent=`GPU soil load failed: `+String(e)}})()}),y.append(b,x,w,S,C),a.append(y),A(),()=>{E=!0,D?.(),y.remove()}}export{y as mountSoilFullSection};