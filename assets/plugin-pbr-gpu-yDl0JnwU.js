const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.module-D55WU4g7.js","./rolldown-runtime-tkvu1Uhr.js","./three.core-CkdinVwq.js"])))=>i.map(i=>d[i]);
import{t as e}from"./plugin-terrain-assets-DvDhh8QQ.js";import{Ef as t,Of as n}from"./babylon-accessibility-CXfkd7Z-.js";n();var r={low:{label:`Low (1k textures)`,resolution:`1k`,tiling:6},medium:{label:`Medium (2k textures)`,resolution:`2k`,tiling:6},high:{label:`High (4k textures)`,resolution:`4k`,tiling:8}},i=[`soil`,`rock`,`grass`];function a(t,n,i){let a=e[t],o=r[i].resolution;if(n===`ao`||n===`displacement`){let e=n===`ao`?`ao`:`disp`;return`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/${o}/${a.slug}/${a.slug}_${e}_${o}.jpg`}return a[n].replace(`/1k/`,`/${o}/`).replace(`_1k.jpg`,`_${o}.jpg`)}var o=`
uniform sampler2D uDisp;
uniform float uDispScale;
uniform float uTiling;
varying vec2 vUv;
varying vec3 vWorldPos;
float hash(vec2 p){ return fract(sin(dot(p,
  vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)),
                 hash(i + vec2(1,1)), f.x), f.y);
}
void main(){
  vUv = uv;
  vec3 pos = position;
  float h = noise(uv * 6.0) * 0.55 + noise(uv * 18.0) * 0.2;
  float disp = texture2D(uDisp, uv * uTiling).r;
  pos.z += h + (disp - 0.5) * uDispScale;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,s=`
precision highp float;
uniform sampler2D uDiff0, uNor0, uRough0, uAo0;
uniform sampler2D uDiff1, uNor1, uRough1, uAo1;
uniform sampler2D uDiff2, uNor2, uRough2, uAo2;
uniform float uTiling, uNormalStrength, uRoughScale;
uniform float uAoStrength, uMetalness, uLightAngle;
uniform vec3 uCamPos;
varying vec2 vUv;
varying vec3 vWorldPos;
float hash(vec2 p){ return fract(sin(dot(p,
  vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)),
                 hash(i + vec2(1,1)), f.x), f.y);
}
void main(){
  vec2 tUv = vUv * uTiling;
  // Splat weights: soil base, rock on noise ridges, grass
  // patches; normalized so weights sum to 1.
  float n = noise(vUv * 5.0) * 0.65 + noise(vUv * 14.0) * 0.35;
  float wRock = smoothstep(0.58, 0.78, n);
  float wGrass = smoothstep(0.42, 0.2, n) *
    smoothstep(0.1, 0.45, noise(vUv * 9.0 + 7.0));
  float wSoil = max(0.0, 1.0 - wRock - wGrass);
  float wSum = wSoil + wRock + wGrass;
  wSoil /= wSum; wRock /= wSum; wGrass /= wSum;

  vec3 albedo = texture2D(uDiff0, tUv).rgb * wSoil
    + texture2D(uDiff1, tUv).rgb * wRock
    + texture2D(uDiff2, tUv).rgb * wGrass;
  vec3 nrm = texture2D(uNor0, tUv).rgb * wSoil
    + texture2D(uNor1, tUv).rgb * wRock
    + texture2D(uNor2, tUv).rgb * wGrass;
  float rough = clamp((texture2D(uRough0, tUv).r * wSoil
    + texture2D(uRough1, tUv).r * wRock
    + texture2D(uRough2, tUv).r * wGrass)
    * uRoughScale, 0.04, 1.0);
  float ao = mix(1.0, texture2D(uAo0, tUv).r * wSoil
    + texture2D(uAo1, tUv).r * wRock
    + texture2D(uAo2, tUv).r * wGrass, uAoStrength);

  // Tangent-space normal (plane tangent = world X, bitangent
  // = world Y before the panel rotates the plane flat).
  vec3 tn = nrm * 2.0 - 1.0;
  tn.xy *= uNormalStrength;
  vec3 N = normalize(vec3(tn.x, tn.z, tn.y));

  vec3 L = normalize(vec3(cos(uLightAngle), 0.75,
    sin(uLightAngle)));
  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 H = normalize(L + V);
  float ndl = max(dot(N, L), 0.0);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  // GGX distribution + Schlick Fresnel (metalness-aware F0).
  float a = rough * rough;
  float a2 = a * a;
  float d = ndh * ndh * (a2 - 1.0) + 1.0;
  float D = a2 / max(3.14159 * d * d, 1e-5);
  vec3 F0 = mix(vec3(0.04), albedo, uMetalness);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  float k = a * 0.5;
  float G = (ndl / (ndl * (1.0 - k) + k)) *
            (ndv / (ndv * (1.0 - k) + k));
  vec3 spec = D * G * F / max(4.0 * ndl * ndv, 1e-4);
  vec3 kd = (1.0 - F) * (1.0 - uMetalness);
  vec3 col = (kd * albedo / 3.14159 + spec) * ndl * 2.6 * ao
    + albedo * 0.16 * ao;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,c={normalStrength:1,roughScale:1,aoStrength:1,displacement:.35,metalness:0,lightAngle:.8};function l(e){let n=document.createElement(`div`),l=document.createElement(`h4`);l.textContent=`Full PBR GPU Splat — Diffuse / Normal / Roughness / AO`;let u=document.createElement(`p`);u.textContent=`Soil + rock + grass layers, each diffuse+normal+roughness+AO, soil displacement, GGX specular. Textures lazy-fetch from Poly Haven CC0 on Load. GPU preview, NOT photoreal; device NOT VERIFIED.`;let d=document.createElement(`canvas`);d.width=640,d.height=400,d.style.width=`100%`,d.style.display=`block`,d.style.background=`#14181f`,d.setAttribute(`data-testid`,`pbr-gpu-canvas`);let f=document.createElement(`p`);f.setAttribute(`data-testid`,`pbr-gpu-status`),f.textContent=`Not loaded yet (lazy).`;let p={...c},m=`low`,h=!1,g=null,_=null,v=document.createElement(`div`);v.style.display=`flex`,v.style.flexWrap=`wrap`,v.style.gap=`8px`;let y=document.createElement(`select`);y.setAttribute(`data-testid`,`pbr-gpu-quality`),y.setAttribute(`aria-label`,`Quality tier`),y.style.minHeight=`56px`;for(let[e,t]of Object.entries(r)){let n=document.createElement(`option`);n.value=e,n.textContent=t.label,y.append(n)}y.addEventListener(`change`,()=>{m=y.value,f.textContent=`Quality ${r[m].label} — press Load GPU PBR to fetch.`});let b=document.createElement(`button`);b.type=`button`,b.textContent=`Load GPU PBR`,b.style.minHeight=`56px`,b.setAttribute(`data-testid`,`pbr-gpu-load`),v.append(y,b);let x=(e,t,n,r,i,a)=>{let o=document.createElement(`label`);o.textContent=`${e} `,o.style.minHeight=`56px`;let s=document.createElement(`input`);s.type=`range`,s.min=String(n),s.max=String(r),s.step=String(i),s.value=String(p[a]),s.setAttribute(`data-testid`,t),s.setAttribute(`aria-label`,e);let c=document.createElement(`span`);c.textContent=p[a].toFixed(2),s.addEventListener(`input`,()=>{p[a]=Number(s.value),c.textContent=p[a].toFixed(2),_?.()}),o.append(s,c),v.append(o)};return x(`Normal strength`,`pbr-gpu-normal`,0,2,.01,`normalStrength`),x(`Roughness scale`,`pbr-gpu-rough`,.2,1.5,.01,`roughScale`),x(`AO strength`,`pbr-gpu-ao`,0,1,.01,`aoStrength`),x(`Displacement`,`pbr-gpu-disp`,0,1,.01,`displacement`),x(`Metalness`,`pbr-gpu-metal`,0,1,.01,`metalness`),x(`Light angle`,`pbr-gpu-light`,0,6.28,.01,`lightAngle`),b.addEventListener(`click`,()=>{f.textContent=`Loading Three.js + PBR maps...`,(async()=>{try{let e=await t(()=>import(`./three.module-D55WU4g7.js`).then(e=>e.o),__vite__mapDeps([0,1,2]),import.meta.url);if(h)return;g?.();let n=new e.WebGLRenderer({canvas:d,antialias:!0});n.setSize(640,400,!1),n.toneMapping=e.ACESFilmicToneMapping;let c=new e.Scene;c.background=new e.Color(1316895);let l=new e.PerspectiveCamera(45,1.6,.1,100);l.position.set(0,4.2,6.5),l.lookAt(0,0,0);let u=new e.TextureLoader;u.setCrossOrigin(`anonymous`);let v=(t,n)=>new Promise((r,i)=>{u.load(a(t,n,m),t=>{t.wrapS=e.RepeatWrapping,t.wrapT=e.RepeatWrapping,t.anisotropy=4,t.colorSpace=n===`diffuse`?e.SRGBColorSpace:e.NoColorSpace,r(t)},void 0,i)}),y=[`diffuse`,`normal`,`roughness`,`ao`],b=await Promise.all(i.map(e=>Promise.all(y.map(t=>v(e,t))))),x=await v(`soil`,`displacement`);if(h){n.dispose();return}let S={uDisp:{value:x},uDispScale:{value:p.displacement},uTiling:{value:r[m].tiling},uNormalStrength:{value:p.normalStrength},uRoughScale:{value:p.roughScale},uAoStrength:{value:p.aoStrength},uMetalness:{value:p.metalness},uLightAngle:{value:p.lightAngle},uCamPos:{value:l.position}};b.forEach((e,t)=>{S[`uDiff${t}`]={value:e[0]},S[`uNor${t}`]={value:e[1]},S[`uRough${t}`]={value:e[2]},S[`uAo${t}`]={value:e[3]}});let C=new e.ShaderMaterial({vertexShader:o,fragmentShader:s,uniforms:S}),w=new e.PlaneGeometry(10,10,160,160),T=new e.Mesh(w,C);T.rotation.x=-Math.PI/2,c.add(T);let E=()=>{S.uDispScale.value=p.displacement,S.uNormalStrength.value=p.normalStrength,S.uRoughScale.value=p.roughScale,S.uAoStrength.value=p.aoStrength,S.uMetalness.value=p.metalness,S.uLightAngle.value=p.lightAngle,n.render(c,l)};_=E,E(),f.textContent=`GPU PBR loaded: soil/rock/grass diffuse+normal+roughness+AO (${r[m].resolution}, Poly Haven CC0) + displacement + GGX. Move Light angle to see normal/roughness respond.`,g=()=>{_=null,w.dispose(),C.dispose();for(let e of b)for(let t of e)t.dispose();x.dispose(),n.dispose()}}catch(e){f.textContent=`GPU PBR load failed: `+String(e)}})()}),n.append(l,u,v,d,f),e.append(n),()=>{h=!0,g?.(),n.remove()}}export{l as mountPbrGpuSection};