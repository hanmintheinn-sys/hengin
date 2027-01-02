const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.module-D55WU4g7.js","./rolldown-runtime-tkvu1Uhr.js","./three.core-CkdinVwq.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,f as r,i,l as a,o,r as s,t as c,u}from"./item58-terrain-deform-69yJv9JU.js";import"./hm-project-CvJ46jb1.js";import"./src-DlenjMw0.js";import{t as l}from"./plugin-terrain-assets-DvDhh8QQ.js";import{Ef as d,Of as f}from"./babylon-accessibility-CXfkd7Z-.js";var p=Object.freeze({title:`Soil — GPU Splat, Deformation, Ruts & Erosion`,model:`Labelled model: Bekker pressure-sinkage + Janosi-Hanamoto shear heightfield (Item 58) with moisture softening, rut/footprint stamping with berms, diffusive water routing and erosion/deposition.`,mlsMpm:`MLS-MPM granular soil/sand exists separately (sim-granular.ts, Drucker-Prager); it is audited here, not cell-coupled to this heightfield.`,limits:`NOT photoreal; NOT MudRunner/Blender/Unreal parity; parameters textbook-order, not measured; device/Adreno NOT VERIFIED.`}),m=Object.freeze({low:Object.freeze({label:`Low (1k textures)`,resolution:`1k`,segmentsX:96,segmentsZ:64,tiling:8}),medium:Object.freeze({label:`Medium (2k textures)`,resolution:`2k`,segmentsX:160,segmentsZ:112,tiling:8}),high:Object.freeze({label:`High (4k textures)`,resolution:`4k`,segmentsX:256,segmentsZ:176,tiling:10})}),h=[`soil`,`mud`,`grass`,`rock`],g={quality:`low`,wetness:1,displacementScale:.35,normalStrength:1,roughnessScale:1,aoStrength:1,erosionRate:.0015},_=(e,t,n)=>e<t?t:e>n?n:e,v=(e,t,n)=>{let r=_((n-e)/(t-e),0,1);return r*r*(3-2*r)};function y(e={}){let t=e.soilKey??`wetMud`;return{field:i({...e.nx===void 0?{}:{nx:e.nx},...e.nz===void 0?{}:{nz:e.nz},...e.cellM===void 0?{}:{cellM:e.cellM},...e.moisture===void 0?{}:{moisture:e.moisture},soil:s[t]}),soilKey:t,settings:{...g,...e.settings},footprintCount:0,vehiclePasses:0}}function b(e){let t=e.field,n=new Uint8Array(t.nx*t.nz*4);for(let e=0;e<t.nz;e++)for(let r=0;r<t.nx;r++){let i=e*t.nx+r,a=Math.max(0,t.originalHeight[i]-t.height[i]);n[i*4]=Math.round(_((t.height[i]+1)/2,0,1)*255),n[i*4+1]=Math.round(_(t.moisture[i],0,1)*255),n[i*4+2]=Math.round(_(a/.35,0,1)*255),n[i*4+3]=Math.round(_(t.compaction[i],0,1)*255)}return n}function x(e){let n=function(e){let n=e.field,r=new Float32Array(n.nx*n.nz*4),i=_(e.settings.wetness,0,1.5);for(let e=0;e<n.nz;e++)for(let a=0;a<n.nx;a++){let o=e*n.nx+a,s=a*n.cellM,c=e*n.cellM,l=(t(n,s+n.cellM,c)-t(n,s-n.cellM,c))/(2*n.cellM),d=(t(n,s,c+n.cellM)-t(n,s,c-n.cellM))/(2*n.cellM),f=Math.hypot(l,d),p=_(n.moisture[o]*i,0,1),m=_(u(n,s,c)/.25,0,1),h=_(n.water[o]/.03,0,1),g=_(v(.55,.95,p)*.75+m*.65+h*.8,0,1),y=v(.35,.9,f),b=(1-g)*(1-y)*v(.75,.35,p)*.8,x=Math.max(.02,1-g-y-b),S=x+g+b+y;r[o*4]=x/S,r[o*4+1]=g/S,r[o*4+2]=b/S,r[o*4+3]=y/S}return r}(e),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=Math.round(_(n[e],0,1)*255);return r}function S(e,t,n,r=0,i=800){let o=e.field,s=a(o,t,n),c=9e4*Math.exp(-1.8*Math.max(0,s-.25)),u=_(.06*Math.sqrt(i/(.28*.1)/c),.004,.09),l=Math.cos(r),d=Math.sin(r),f=Math.ceil(.3/o.cellM)+1,p=Math.round(t/o.cellM),m=Math.round(n/o.cellM),h=0,g=0,v=[];for(let e=m-f;e<=m+f;e++)if(!(e<0||e>=o.nz))for(let r=p-f;r<=p+f;r++){if(r<0||r>=o.nx)continue;let i=r*o.cellM-t,a=e*o.cellM-n,s=i*d+a*l,c=i*l-a*d,f=(s/.14)**2+(c/.055)**2,p=e*o.nx+r;if(f<=1){let e=.5*(1+Math.cos(Math.PI*Math.sqrt(f))),t=o.originalHeight[p]-u*(.35+.65*e);if(o.height[p]>t){let e=(o.height[p]-t)*.8;o.height[p]=o.height[p]-e,h+=e*o.cellM*o.cellM,g++}o.compaction[p]=_(o.compaction[p]+.25*e,0,1)}else f<=2.4&&v.push(p)}if(h>0&&v.length>0){let e=h*.6/(v.length*o.cellM*o.cellM);for(let t of v)o.height[t]=o.height[t]+e}return e.footprintCount++,{depthM:u,displacedVolumeM3:h,cellsTouched:g}}function C(e,t,n=.004){let i=e.field,a=i.erodedVolumeM3,s=i.depositedVolumeM3,c=Math.max(1,Math.round(t/.5));r(i,.5,{rainRateMPerS:n,erosionK:e.settings.erosionRate});for(let t=1;t<c;t++)r(i,.5,{rainRateMPerS:t<c/2?n:0,erosionK:e.settings.erosionRate});let u=o(i),l=0,d=0;for(let e=0;e<i.height.length;e++){let t=Math.max(0,i.originalHeight[e]-i.height[e]);(i.sediment[e]>2e-4||i.water[e]>.004||t>.03)&&(l++,t>d&&(d=t))}return{erodedVolumeM3:i.erodedVolumeM3-a,depositedVolumeM3:i.depositedVolumeM3-s,channelCells:l,maxChannelDepthM:d,standingWaterVolumeM3:u.standingWaterVolumeM3,meanMoisture:u.meanMoisture}}function w(e,t,r,i,a,o=0){let s=n(e.field,t,r,i,a,o);return s.rut.cellsTouched>0&&e.vehiclePasses++,s}f();function T(e,t,n){let r=l[e],i=m[n].resolution;if(t===`ao`||t===`displacement`){let e=t===`ao`?`ao`:`disp`;return`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/${i}/${r.slug}/${r.slug}_${e}_${i}.jpg`}return r[t].replace(`/1k/`,`/${i}/`).replace(`_1k.jpg`,`_${i}.jpg`)}var E=`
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
}`,D=`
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
}`;function O(t){let n=y(),r=document.createElement(`div`),i=document.createElement(`h4`);i.textContent=p.title;let a=document.createElement(`p`);a.textContent=`Soil + mud + grass + rock GPU splat, each diffuse+normal+roughness+AO, deformation height displacement, wetness/puddle shading, vehicle ruts, footprints, rain erosion. Textures lazy-fetch from Poly Haven CC0 on Load. `+p.limits;let s=document.createElement(`canvas`);s.width=640,s.height=400,s.style.width=`100%`,s.style.display=`block`,s.style.background=`#14181f`,s.setAttribute(`data-testid`,`soil-full-canvas`);let u=document.createElement(`p`);u.setAttribute(`data-testid`,`soil-full-status`),u.textContent=`Not loaded yet (lazy).`;let l=document.createElement(`div`);l.style.display=`flex`,l.style.flexWrap=`wrap`,l.style.gap=`8px`;let f=n.settings.quality,g=!1,v=null,O=null,k=.8,A=(e=``)=>{let t=o(n.field);u.textContent=`Moisture ${(t.meanMoisture*100).toFixed(0)}% | max rut ${(t.maxRutDepthM*100).toFixed(1)} cm | rut volume ${t.rutVolumeM3.toFixed(2)} m3 | footprints ${n.footprintCount} | eroded ${n.field.erodedVolumeM3.toFixed(3)} m3`+(e?` | ${e}`:``)},j=document.createElement(`select`);j.setAttribute(`data-testid`,`soil-full-quality`),j.setAttribute(`aria-label`,`Quality tier`),j.style.minHeight=`56px`;for(let[e,t]of Object.entries(m)){let n=document.createElement(`option`);n.value=e,n.textContent=t.label,j.append(n)}j.addEventListener(`change`,()=>{f=j.value,n.settings.quality=f,u.textContent=`Quality ${m[f].label} — press Load GPU Soil to fetch.`});let M=document.createElement(`button`);M.type=`button`,M.textContent=`Load GPU Soil`,M.style.minHeight=`56px`,M.setAttribute(`data-testid`,`soil-full-load`),l.append(j,M);let N=(e,t,n,r,i,a,o)=>{let s=document.createElement(`label`);s.textContent=`${e} `,s.style.minHeight=`56px`;let c=document.createElement(`input`);c.type=`range`,c.min=String(n),c.max=String(r),c.step=String(i),c.value=String(a()),c.setAttribute(`data-testid`,t),c.setAttribute(`aria-label`,e);let u=document.createElement(`span`);u.textContent=a().toFixed(2),c.addEventListener(`input`,()=>{o(Number(c.value)),u.textContent=Number(c.value).toFixed(2),O?.()}),s.append(c,u),l.append(s)};N(`Moisture`,`soil-full-moisture`,0,1,.01,()=>.85,e=>{(function(e,t){let n=e.field,r=_(t,0,1),i=0;for(let e=0;e<n.moisture.length;e++)n.moisture[e]=_(n.moisture[e]+(r-n.moisture[e])*.85,0,1),i+=n.moisture[e];return i/n.moisture.length})(n,e),A()}),N(`Wetness`,`soil-full-wetness`,0,1.5,.01,()=>n.settings.wetness,e=>{n.settings.wetness=e}),N(`Displacement`,`soil-full-disp`,0,1,.01,()=>n.settings.displacementScale,e=>{n.settings.displacementScale=e}),N(`Normal strength`,`soil-full-normal`,0,2,.01,()=>n.settings.normalStrength,e=>{n.settings.normalStrength=e}),N(`Roughness scale`,`soil-full-rough`,.2,1.5,.01,()=>n.settings.roughnessScale,e=>{n.settings.roughnessScale=e}),N(`AO strength`,`soil-full-ao`,0,1,.01,()=>n.settings.aoStrength,e=>{n.settings.aoStrength=e}),N(`Erosion rate`,`soil-full-erosion`,0,.01,1e-4,()=>n.settings.erosionRate,e=>{n.settings.erosionRate=e}),N(`Light angle`,`soil-full-light`,0,6.28,.01,()=>k,e=>{k=e});let P=(e,t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.textContent=e,r.style.minHeight=`56px`,r.setAttribute(`data-testid`,t),r.addEventListener(`click`,()=>{let e=n();O?.(),A(e)}),l.append(r)};return P(`Drive Mud Pass`,`soil-full-drive`,()=>{let t=e(24,3),r=0,i=0;for(let e=0;e<160;e++){let e=w(n,c,t,{throttle:.75,steer:0,winch:!1},.05,r);if(r=e.accelMPerS2,i=Math.max(i,e.maxSinkageM),t.z>29)break}return`drove ${t.distanceM.toFixed(1)} m, sinkage ${(i*100).toFixed(1)} cm`+(t.stuck?`, stuck`:``)}),P(`Footprints`,`soil-full-footprints`,()=>{let e=0;for(let t=0;t<12;t++){let r=S(n,22+t%2*.45,4+t*.75,0,800);e=Math.max(e,r.depthM)}return`footprint depth ${(e*100).toFixed(1)} cm`}),P(`Rain + Erosion`,`soil-full-rain`,()=>{let e=C(n,20);return`channel cells ${e.channelCells}, standing water ${e.standingWaterVolumeM3.toFixed(2)} m3`}),P(`Reset Soil`,`soil-full-reset`,()=>{let e=y({settings:n.settings});return n.field=e.field,n.footprintCount=0,n.vehiclePasses=0,`reset`}),M.addEventListener(`click`,()=>{u.textContent=`Loading Three.js + soil maps...`,(async()=>{try{let e=await d(()=>import(`./three.module-D55WU4g7.js`).then(e=>e.o),__vite__mapDeps([0,1,2]),import.meta.url);if(g)return;v?.();let t=new e.WebGLRenderer({canvas:s,antialias:!0});t.setSize(640,400,!1),t.toneMapping=e.ACESFilmicToneMapping;let r=new e.Scene;r.background=new e.Color(1316895);let i=new e.PerspectiveCamera(45,1.6,.1,100);i.position.set(0,7.5,10.5),i.lookAt(0,0,0);let a=new e.TextureLoader;a.setCrossOrigin(`anonymous`);let o=(t,n)=>new Promise((r,i)=>{a.load(T(t,n,f),t=>{t.wrapS=e.RepeatWrapping,t.wrapT=e.RepeatWrapping,t.anisotropy=4,t.colorSpace=n===`diffuse`?e.SRGBColorSpace:e.NoColorSpace,r(t)},void 0,i)}),c=[`diffuse`,`normal`,`roughness`,`ao`],u=await Promise.all(h.map(e=>Promise.all(c.map(t=>o(e,t))))),l=await o(`soil`,`displacement`);if(g){t.dispose();return}let p=n.field,_=new e.DataTexture(b(n),p.nx,p.nz,e.RGBAFormat);_.minFilter=e.LinearFilter,_.magFilter=e.LinearFilter,_.needsUpdate=!0;let y=new e.DataTexture(x(n),p.nx,p.nz,e.RGBAFormat);y.minFilter=e.LinearFilter,y.magFilter=e.LinearFilter,y.needsUpdate=!0;let S={uTerrainData:{value:_},uSplat:{value:y},uDisp:{value:l},uDispScale:{value:n.settings.displacementScale},uTiling:{value:m[f].tiling},uNormalStrength:{value:n.settings.normalStrength},uRoughScale:{value:n.settings.roughnessScale},uAoStrength:{value:n.settings.aoStrength},uWetness:{value:n.settings.wetness},uLightAngle:{value:k},uCamPos:{value:i.position}};u.forEach((e,t)=>{S[`uDiff${t}`]={value:e[0]},S[`uNor${t}`]={value:e[1]},S[`uRough${t}`]={value:e[2]},S[`uAo${t}`]={value:e[3]}});let C=new e.ShaderMaterial({vertexShader:E,fragmentShader:D,uniforms:S}),w=m[f],j=new e.PlaneGeometry(24,16,w.segmentsX,w.segmentsZ),M=new e.Mesh(j,C);M.rotation.x=-Math.PI/2,r.add(M);let N=()=>{_.image.data.set(b(n)),_.needsUpdate=!0,y.image.data.set(x(n)),y.needsUpdate=!0,S.uDispScale.value=n.settings.displacementScale,S.uNormalStrength.value=n.settings.normalStrength,S.uRoughScale.value=n.settings.roughnessScale,S.uAoStrength.value=n.settings.aoStrength,S.uWetness.value=n.settings.wetness,S.uLightAngle.value=k,t.render(r,i)};O=N,N(),A(`GPU soil loaded (${w.resolution}, Poly Haven CC0 soil/mud/grass/rock)`),v=()=>{O=null,j.dispose(),C.dispose();for(let e of u)for(let t of e)t.dispose();l.dispose(),_.dispose(),y.dispose(),t.dispose()}}catch(e){u.textContent=`GPU soil load failed: `+String(e)}})()}),r.append(i,a,l,s,u),t.append(r),A(),()=>{g=!0,v?.(),r.remove()}}export{O as mountSoilFullSection};