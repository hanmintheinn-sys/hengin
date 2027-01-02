import{An as e,Co as t,Io as n,Jr as r,Ls as i,Nn as a,R as o,Ut as s,V as c,Yi as l,Zi as u,Zr as d,et as f,fn as p,oi as m,wo as h}from"./three.core-CkdinVwq.js";import{a as g}from"./three.module-D55WU4g7.js";var _=(e,t,n)=>Number.isFinite(e)?Math.max(t,Math.min(n,e)):t,v=(e,t)=>/^#[0-9a-fA-F]{6}$/.test(e)?e:t,y=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],x=e=>Math.hypot(e[0],e[1],e[2]);function S(e,t){let n=x(e);return!Number.isFinite(n)||n<1e-9?t:[e[0]/n,e[1]/n,e[2]/n]}var C=(e,t)=>[Number.isFinite(e[0])?e[0]:t[0],Number.isFinite(e[1])?e[1]:t[1],Number.isFinite(e[2])?e[2]:t[2]],w=[`ring`,`cross`,`stripes`,`checker`,`splat`,`radial-fade`],T=`projected-geometry-box-clipped-decal`,E={id:`decal-1`,targetNodeId:null,position:[0,0,0],normal:[0,0,1],size:[1.2,1.2,.6],rotationDeg:0,colorHex:`#ff5533`,opacity:.9,pattern:`ring`,blendMode:`alpha`,normalAngleLimitDeg:65,normalFadeBandDeg:20,edgeFadeUv:.06,sortOrder:0,roughness:.85,metalness:0,emissiveIntensity:0,approximationLabel:T};function D(e){let t=w.includes(e.pattern)?e.pattern:E.pattern,n=e.blendMode===`multiply`||e.blendMode===`additive`?e.blendMode:`alpha`;return{id:typeof e.id==`string`&&e.id.length>0?e.id:E.id,targetNodeId:typeof e.targetNodeId==`string`?e.targetNodeId:null,position:C(e.position,E.position),normal:S(C(e.normal,E.normal),[0,0,1]),size:[_(e.size[0],.01,50),_(e.size[1],.01,50),_(e.size[2],.01,50)],rotationDeg:_(e.rotationDeg,-3600,3600),colorHex:v(e.colorHex,E.colorHex),opacity:_(e.opacity,0,1),pattern:t,blendMode:n,normalAngleLimitDeg:_(e.normalAngleLimitDeg,10,90),normalFadeBandDeg:_(e.normalFadeBandDeg,0,60),edgeFadeUv:_(e.edgeFadeUv,0,.5),sortOrder:Math.round(_(e.sortOrder,-1e3,1e3)),roughness:_(e.roughness,0,1),metalness:_(e.metalness,0,1),emissiveIntensity:_(e.emissiveIntensity,0,4),approximationLabel:T}}function O(e,t){let n=D(t),r=_(y(S(C(e,[0,0,1]),[0,0,1]),n.normal),-1,1),i=Math.acos(r)*180/Math.PI,a=n.normalAngleLimitDeg,o=Math.min(n.normalFadeBandDeg,a);if(i>=a-1e-9)return 0;if(o<=0||i<=a-o)return 1;let s=(a-i)/o;return s*s*(3-2*s)}function k(e,t,n){let r=D(n),i=function(e,t){let n=S(C(e,[0,0,1]),[0,0,1]),r=S(b(Math.abs(n[1])<.9?[0,1,0]:[0,0,-1],n),[1,0,0]),i=b(n,r),a=_(t,-3600,3600)*Math.PI/180;if(a!==0){let e=Math.cos(a),t=Math.sin(a),n=[r[0]*e+i[0]*t,r[1]*e+i[1]*t,r[2]*e+i[2]*t],o=[-r[0]*t+i[0]*e,-r[1]*t+i[1]*e,-r[2]*t+i[2]*e];r=n,i=o}return{tangent:r,bitangent:i,normal:n}}(r.normal,r.rotationDeg),a=[r.size[0]/2,r.size[1]/2,r.size[2]/2],o=Math.floor(e.length/9),s=[],c=[],l=0,u=0,d=0,f=0,p=e=>{let t=[e[0]-r.position[0],e[1]-r.position[1],e[2]-r.position[2]];return[y(t,i.tangent),y(t,i.bitangent),y(t,i.normal)]},m=e=>[r.position[0]+i.tangent[0]*e[0]+i.bitangent[0]*e[1]+i.normal[0]*e[2],r.position[1]+i.tangent[1]*e[0]+i.bitangent[1]*e[1]+i.normal[1]*e[2],r.position[2]+i.tangent[2]*e[0]+i.bitangent[2]*e[1]+i.normal[2]*e[2]];for(let n=0;n<o;n++){let i=n*9,o=[0,1,2].map(t=>[e[i+t*3]??0,e[i+t*3+1]??0,e[i+t*3+2]??0]),h=S(b([o[1][0]-o[0][0],o[1][1]-o[0][1],o[1][2]-o[0][2]],[o[2][0]-o[0][0],o[2][1]-o[0][1],o[2][2]-o[0][2]]),[0,0,0]);if(x(h)<.5||O(h,r)<=0){x(h)>=.5?u++:l++;continue}let g=o.map((e,n)=>{let a=t&&t.length>=i+9?[t[i+n*3]??0,t[i+n*3+1]??0,t[i+n*3+2]??0]:h;return{local:p(e),fade:O(a,r)}}),_=g.length;for(let e=0;e<3&&g.length>0;e++)for(let t of[1,-1]){if(g.length===0)break;let n=[],r=n=>a[e]-t*n.local[e];for(let e=0;e<g.length;e++){let t=g[e],i=g[(e+g.length-1)%g.length],a=r(t),o=r(i),s=(e,t,n)=>({local:[e.local[0]+(t.local[0]-e.local[0])*n,e.local[1]+(t.local[1]-e.local[1])*n,e.local[2]+(t.local[2]-e.local[2])*n],fade:e.fade+(t.fade-e.fade)*n});a>=0?(o<0&&n.push(s(i,t,o/(o-a))),n.push(t)):o>=0&&n.push(s(i,t,o/(o-a)))}g=n}if(g.length<3){l++;continue}g.length!==_&&d++;let v=s.length;for(let e of g)s.push({position:m(e.local),u:e.local[0]/r.size[0]+.5,v:e.local[1]/r.size[1]+.5,fade:e.fade});for(let e=1;e+1<g.length;e++){c.push(v,v+e,v+e+1);let t=s[v],n=s[v+e],r=s[v+e+1];f+=Math.abs((n.u-t.u)*(r.v-t.v)-(r.u-t.u)*(n.v-t.v))/2}}return{vertices:s,indices:c,stats:{inputTriangles:o,outputTriangles:c.length/3,outputVertices:s.length,rejectedOutside:l,rejectedAngle:u,clippedTriangles:d,coveredAreaM2:f*r.size[0]*r.size[1]}}}function A(e){let t=D(e);return{blendMode:t.blendMode,transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2-Math.max(0,t.sortOrder),polygonOffsetUnits:-2-Math.max(0,t.sortOrder),alphaTest:.01,colorHex:t.colorHex,opacity:t.opacity,roughness:t.roughness,metalness:t.metalness,emissiveIntensity:t.emissiveIntensity,renderOrder:100+t.sortOrder}}var j=`single-scatter-rayleigh-mie-approx`,M={enabled:!0,preset:`noon`,sunAzimuthDeg:135,sunElevationDeg:52,turbidity:2.2,rayleighScale:1,mieScale:1,mieG:.76,groundAlbedo:.35,exposure:1,sunAngularRadiusDeg:.53,sunIntensity:12,approximationLabel:j},N={noon:{...M},"golden-hour":{...M,preset:`golden-hour`,sunAzimuthDeg:255,sunElevationDeg:7,turbidity:3.2,mieScale:1.4},dusk:{...M,preset:`dusk`,sunAzimuthDeg:272,sunElevationDeg:-3.5,turbidity:2.6,exposure:1.15},overcast:{...M,preset:`overcast`,sunElevationDeg:38,turbidity:6.5,rayleighScale:.55,mieScale:2.2,mieG:.45,sunIntensity:3}};function P(e){let t=e.preset===`golden-hour`||e.preset===`dusk`||e.preset===`overcast`?e.preset:`noon`;return{enabled:!!e.enabled,preset:t,sunAzimuthDeg:(_(e.sunAzimuthDeg,-3600,3600)%360+360)%360,sunElevationDeg:_(e.sunElevationDeg,-18,90),turbidity:_(e.turbidity,.5,8),rayleighScale:_(e.rayleighScale,0,3),mieScale:_(e.mieScale,0,3),mieG:_(e.mieG,0,.95),groundAlbedo:_(e.groundAlbedo,0,1),exposure:_(e.exposure,.1,4),sunAngularRadiusDeg:_(e.sunAngularRadiusDeg,.1,3),sunIntensity:_(e.sunIntensity,0,30),approximationLabel:j}}function F(e){let t=P(e),n=t.sunAzimuthDeg*Math.PI/180,r=t.sunElevationDeg*Math.PI/180;return[Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)]}var I={low:{maxDecals:16,patternTextureSize:128,skyMode:`gradient-sun-disc`,skyDomeSegments:24},medium:{maxDecals:64,patternTextureSize:256,skyMode:`single-scatter`,skyDomeSegments:32},high:{maxDecals:256,patternTextureSize:512,skyMode:`single-scatter`,skyDomeSegments:48},ultra:{maxDecals:512,patternTextureSize:1024,skyMode:`single-scatter`,skyDomeSegments:64}};function L(e,t,n){let r=I[e],i=Math.max(0,Math.round(t)),a=Math.min(i,r.maxDecals),o=i-a,s=n.enabled&&r.skyMode===`gradient-sun-disc`,c=o>0||s,l=[];return o>0&&l.push(`dropped ${o}/${i} decals (tier cap ${r.maxDecals})`),s&&l.push(`sky downgraded to gradient-sun-disc (Mie/aureole off)`),{tier:e,maxDecals:r.maxDecals,requestedDecals:i,acceptedDecals:a,droppedDecals:o,patternTextureSize:r.patternTextureSize,skyMode:r.skyMode,skyDomeSegments:r.skyDomeSegments,downgradedByTier:c,diagnostic:c?`TIER DIAGNOSTIC (${e}): ${l.join(`; `)}`:`Active (${e}): ${a} decals (cap ${r.maxDecals}), sky=${n.enabled?r.skyMode:`off`}, pattern ${r.patternTextureSize}px`}}function R(e){e.updateWorldMatrix(!0,!1);let t=e.geometry,n=t.getAttribute(`position`),a=t.getAttribute(`normal`),o=t.getIndex(),s=o?o.count/3:n.count/3,c=new Float32Array(s*9),l=new Float32Array(s*9),u=new r().getNormalMatrix(e.matrixWorld),d=new i,f=new i;for(let t=0;t<s;t++)for(let r=0;r<3;r++){let i=o?o.getX(t*3+r):t*3+r;d.fromBufferAttribute(n,i).applyMatrix4(e.matrixWorld),c.set([d.x,d.y,d.z],t*9+r*3),a?f.fromBufferAttribute(a,i).applyMatrix3(u).normalize():f.set(0,0,1),l.set([f.x,f.y,f.z],t*9+r*3)}return{positions:c,normals:l}}var z=`
attribute float aFade;
varying vec2 vUv;
varying float vFade;
void main() {
  vUv = uv;
  vFade = aFade;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,B=`
precision highp float;
varying vec2 vUv;
varying float vFade;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uEdgeFadeUv;
uniform float uEmissive;
uniform int uPattern;
// CPU reference: core decalPatternAlpha (same shapes).
float patternAlpha(int p, vec2 uv) {
  vec2 c = uv - 0.5;
  float r = length(c) * 2.0;
  if (p == 0) return clamp(1.0 - abs(r - 0.72) / 0.16, 0.0, 1.0); // ring
  if (p == 1) return (abs(c.x) < 0.09 || abs(c.y) < 0.09) && r < 0.96
    ? 1.0 : 0.0; // cross
  if (p == 2) return sin((uv.x + uv.y) * 3.14159265 * 6.0) > 0.0
    ? 1.0 : 0.15; // stripes
  if (p == 3) { // checker
    float cx = floor(uv.x * 6.0); float cy = floor(uv.y * 6.0);
    return mod(cx + cy, 2.0) < 1.0 ? 1.0 : 0.12;
  }
  if (p == 4) { // splat
    float a = atan(c.y, c.x);
    float wobble = 0.16 * sin(a * 5.0 + 1.7) + 0.08 * sin(a * 9.0);
    return clamp((0.78 + wobble - r) / 0.18, 0.0, 1.0);
  }
  return pow(clamp(1.0 - r, 0.0, 1.0), 1.5); // radial-fade
}
void main() {
  float a = patternAlpha(uPattern, vUv);
  vec2 edge = min(vUv, 1.0 - vUv);
  float edgeFade = uEdgeFadeUv > 0.001
    ? clamp(min(edge.x, edge.y) / uEdgeFadeUv, 0.0, 1.0) : 1.0;
  float alpha = a * edgeFade * vFade * uOpacity;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uColor * (1.0 + uEmissive), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,V=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w; // pin to far plane
}
`,H=`
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir;
uniform float uTurbidity;
uniform float uRayleigh;
uniform float uMie;
uniform float uMieG;
uniform float uGroundAlbedo;
uniform float uExposure;
uniform float uSunRadiusDeg;
uniform float uSunIntensity;
uniform float uGradientOnly;
float airmass(float dirY) {
  float zenDeg = degrees(acos(clamp(dirY, -1.0, 1.0)));
  if (zenDeg >= 96.0) return 40.0;
  float m = 1.0 / (cos(radians(zenDeg))
    + 0.50572 * pow(max(0.1, 96.07995 - zenDeg), -1.6364));
  return clamp(m, 1.0, 40.0);
}
void main() {
  vec3 dir = normalize(vDir);
  vec3 sun = normalize(uSunDir);
  float cosTheta = clamp(dot(dir, sun), -1.0, 1.0);
  float betaM = uGradientOnly > 0.5 ? 0.0 : 0.04 * uTurbidity * uMie;
  vec3 betaR = vec3(0.10, 0.24, 0.58) * uRayleigh;
  vec3 beta = betaR + betaM;
  float mView = min(airmass(dir.y), 3.5);
  float mSun = airmass(sun.y);
  float sunElDeg = degrees(asin(clamp(sun.y, -1.0, 1.0)));
  float dayT = clamp((sunElDeg + 8.0) / 8.0, 0.0, 1.0);
  float dayFactor = dayT * dayT * (3.0 - 2.0 * dayT);
  float phaseR = (3.0 / (16.0 * 3.14159265)) * (1.0 + cosTheta * cosTheta);
  float g = uMieG;
  float denom = max(1e-5, 1.0 + g * g - 2.0 * g * cosTheta);
  float phaseM = uGradientOnly > 0.5 ? 0.0
    : min((1.0 - g * g) / (4.0 * 3.14159265 * pow(denom, 1.5)), 0.35);
  vec3 sunT = exp(-beta * 0.35 * mSun);
  vec3 viewT = exp(-beta * 0.35 * mView);
  vec3 scatterRatio = (betaR * phaseR + betaM * phaseM) / max(beta, vec3(1e-5));
  vec3 rgb = 30.0 * uExposure * dayFactor * sunT * (1.0 - viewT)
    * scatterRatio;
  float whiten = clamp((mView - 1.0) / 2.5, 0.0, 1.0)
    * clamp(uTurbidity / 6.0, 0.15, 0.6);
  float lum = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
  rgb = mix(rgb, vec3(lum), whiten);
  float angDeg = degrees(acos(cosTheta));
  float discT = clamp((uSunRadiusDeg * 1.25 - angDeg)
    / max(0.05, uSunRadiusDeg * 0.5), 0.0, 1.0);
  float disc = discT * discT * (3.0 - 2.0 * discT);
  float glow = uGradientOnly > 0.5 ? 0.0
    : pow(max(cosTheta, 0.0), 600.0) * 0.6
      + pow(max(cosTheta, 0.0), 24.0) * 0.08;
  rgb += uExposure * dayFactor * sunT * (disc * uSunIntensity + glow);
  float night = 1.0 - dayFactor;
  rgb += vec3(0.004, 0.012, 0.06) * night;
  if (dir.y < 0.0) {
    float t = clamp(-dir.y / 0.12, 0.0, 1.0);
    float s = t * t * (3.0 - 2.0 * t);
    vec3 ground = rgb * uGroundAlbedo * 0.9 + 0.01;
    rgb = mix(rgb, ground, s);
  }
  gl_FragColor = vec4(rgb, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,U=class{scene;decalGroup=new e;skyMesh=null;liveResources=0;totalCreated=0;totalDisposed=0;reloads=0;disposed=!1;constructor(e){this.scene=e,this.decalGroup.name=`minor24-decals`,e.add(this.decalGroup)}track(e){return this.liveResources++,this.totalCreated++,e}release(e){e.dispose(),this.liveResources--,this.totalDisposed++}applyDecals(e,t,n,r){if(this.disposed)throw Error(`ThreeDecalSkyRig disposed`);let{decals:i}=function(e){let t=new Set,n=[],r=0;for(let i of e){let e=D(i);t.has(e.id)?r++:(t.add(e.id),n.push(e))}return n.sort((e,t)=>e.sortOrder-t.sortOrder),{decals:n,droppedDuplicates:r}}(e),a=L(n,i.length,r);for(let e of[...this.decalGroup.children]){let t=e;this.decalGroup.remove(t),this.release(t.geometry),this.release(t.material)}this.reloads++;let o=0,s=0,l=0,u=0,m=0;for(let e of i.slice(0,a.acceptedDecals)){let n=[],r=[],i=[],a=[],g=.002+Math.max(0,e.sortOrder)*5e-4;for(let c of t){let t=k(c.positions,c.normals,e);o+=t.stats.outputTriangles,s+=t.stats.coveredAreaM2,l+=t.stats.rejectedAngle,u+=t.stats.rejectedOutside;let d=n.length/3;for(let a of t.vertices)n.push(a.position[0]+e.normal[0]*g,a.position[1]+e.normal[1]*g,a.position[2]+e.normal[2]*g),r.push(a.u,a.v),i.push(a.fade);for(let e of t.indices)a.push(d+e)}if(a.length===0)continue;let _=this.track(new c);_.setAttribute(`position`,new p(n,3)),_.setAttribute(`uv`,new p(r,2)),_.setAttribute(`aFade`,new p(i,1)),_.setIndex(a);let v=A(e),y=this.track(new h({vertexShader:z,fragmentShader:B,uniforms:{uColor:{value:new f(v.colorHex)},uOpacity:{value:v.opacity},uEdgeFadeUv:{value:e.edgeFadeUv},uEmissive:{value:v.emissiveIntensity},uPattern:{value:w.indexOf(e.pattern)}},transparent:!0,depthWrite:!1,depthTest:!0,side:2,polygonOffset:!0,polygonOffsetFactor:v.polygonOffsetFactor,polygonOffsetUnits:v.polygonOffsetUnits,blending:v.blendMode===`additive`?2:v.blendMode===`multiply`?4:1})),b=new d(_,y);b.name=`decal:${e.id}`,b.renderOrder=v.renderOrder,b.frustumCulled=!1,this.decalGroup.add(b),m++}return{budget:a,decalMeshes:m,outputTriangles:o,coveredAreaM2:s,rejectedAngle:l,rejectedOutside:u}}applySky(e,t,r=0){if(this.disposed)throw Error(`ThreeDecalSkyRig disposed`);let a=P(e),o=L(t,r,a);if(this.skyMesh&&=(this.scene.remove(this.skyMesh),this.release(this.skyMesh.geometry),this.release(this.skyMesh.material),null),!a.enabled)return o;let s=o.skyDomeSegments,c=this.track(new n(400,s,Math.max(12,s/2))),l=F(a),u=this.track(new h({vertexShader:V,fragmentShader:H,uniforms:{uSunDir:{value:new i(l[0],l[1],l[2])},uTurbidity:{value:a.turbidity},uRayleigh:{value:a.rayleighScale},uMie:{value:a.mieScale},uMieG:{value:a.mieG},uGroundAlbedo:{value:a.groundAlbedo},uExposure:{value:a.exposure},uSunRadiusDeg:{value:a.sunAngularRadiusDeg},uSunIntensity:{value:a.sunIntensity},uGradientOnly:{value:+(o.skyMode===`gradient-sun-disc`)}},side:1,depthWrite:!1,depthTest:!0,fog:!1}));return this.skyMesh=new d(c,u),this.skyMesh.name=`minor24-sky-dome`,this.skyMesh.renderOrder=-100,this.skyMesh.frustumCulled=!1,this.scene.add(this.skyMesh),o}stats(){return{liveDecalMeshes:this.decalGroup.children.length,skyLive:this.skyMesh!==null,liveResources:this.liveResources,totalCreated:this.totalCreated,totalDisposed:this.totalDisposed,reloads:this.reloads}}dispose(){if(!this.disposed){for(let e of[...this.decalGroup.children]){let t=e;this.decalGroup.remove(t),this.release(t.geometry),this.release(t.material)}this.skyMesh&&=(this.scene.remove(this.skyMesh),this.release(this.skyMesh.geometry),this.release(this.skyMesh.material),null),this.scene.remove(this.decalGroup),this.disposed=!0}}};function W(e,t){let n=document.createElement(e);return t!==void 0&&(n.textContent=t),n}var G=e=>({...E,...e});function K(e){let r=W(`button`,`Decals + Sky Atmosphere`);r.setAttribute(`data-testid`,`minor24-toggle`),r.style.cssText=`position:fixed;left:12px;bottom:120px;z-index:60;min-height:44px;padding:6px 12px`;let c=W(`div`);c.setAttribute(`data-testid`,`minor24-panel`),c.style.cssText=`position:fixed;left:12px;top:12px;z-index:61;width:min(820px,96vw);max-height:94vh;overflow:auto;background:#14181f;color:#e8ecf1;border:1px solid #39424f;border-radius:10px;padding:12px;display:none;font:13px/1.5 system-ui,sans-serif`;let f=W(`h3`,`Decals + Sky Atmosphere (Item 24)`);f.style.margin=`0 0 6px`;let p=W(`p`,`Decals: CPU box-clipped projected geometry with normal-angle fade (not deferred/DBuffer decals). Sky: single-scattering Rayleigh+Mie approximation + analytic sun disc (not Preetham/Hosek-Wilkie, no multiple scattering). Low tier downgrades sky to gradient+sun-disc and caps decals at 16 — always reported below, never silent. Drag canvas to orbit.`);p.style.margin=`0 0 8px`;let h=W(`div`);h.style.cssText=`display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px`;let _=W(`select`);_.setAttribute(`data-testid`,`minor24-preset`);for(let e of[`noon`,`golden-hour`,`dusk`,`overcast`]){let t=W(`option`,e);t.value=e,_.append(t)}_.value=`noon`;let v=W(`select`);v.setAttribute(`data-testid`,`minor24-tier`);for(let e of[`low`,`medium`,`high`,`ultra`]){let t=W(`option`,e);t.value=e,v.append(t)}v.value=`high`;let y=W(`select`);y.setAttribute(`data-testid`,`minor24-decal-set`);for(let[e,t]of[[`demo`,`6 demo decals`],[`grid40`,`40 grid decals (tier cap)`]]){let n=W(`option`,t);n.value=e,y.append(n)}let b=W(`input`);b.type=`range`,b.min=`-5`,b.max=`70`,b.step=`1`,b.setAttribute(`data-testid`,`minor24-sun-elevation`);let x=W(`span`,`Sun elevation`),S=W(`button`,`Reload x25 (leak check)`);S.setAttribute(`data-testid`,`minor24-reload`);for(let e of[_,v,y])e.style.width=`auto`;h.append(W(`span`,`Sky preset`),_,W(`span`,`Tier`),v,W(`span`,`Decals`),y,x,b,S);let C=W(`pre`);C.setAttribute(`data-testid`,`minor24-status`),C.style.cssText=`white-space:pre-wrap;margin:8px 0 0`,c.append(f,p,h);let w=new g({antialias:!0});w.setSize(780,380,!1),w.domElement.style.cssText=`width:100%;height:auto;display:block`,w.domElement.setAttribute(`data-testid`,`minor24-canvas`),w.toneMapping=4,w.toneMappingExposure=1.15,w.shadowMap.enabled=!0,w.shadowMap.type=2,c.append(w.domElement,C),e.append(r,c);let T=new t,E=new l(46,780/380,.1,900),D=.72,O=.25,k=new i(-.2,1,0),A=()=>{E.position.set(k.x+10.5*Math.cos(O)*Math.sin(D),k.y+10.5*Math.sin(O),k.z+10.5*Math.cos(O)*Math.cos(D)),E.lookAt(k)},j=new a(0xdfe8ff,3814186,.65);T.add(j);let M=new s(0xffffff,2.4);M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.camera.left=-8,M.shadow.camera.right=8,M.shadow.camera.top=8,M.shadow.camera.bottom=-8,T.add(M);let P=new d(new u(300,300),new m({color:`#454d59`,roughness:1}));P.rotation.x=-Math.PI/2,P.receiveShadow=!0,T.add(P);let I=new d(new o(2.3,2.3,2.3),new m({color:`#8a93a3`,roughness:.8}));I.position.set(-1.7,1.15,0),I.castShadow=!0,I.receiveShadow=!0,T.add(I);let L=new d(new n(1.15,48,32),new m({color:`#a8b2c0`,roughness:.55}));L.position.set(1.1,1.15,.35),L.castShadow=!0,L.receiveShadow=!0,T.add(L);let z=new d(new o(3.8,2.9,.25),new m({color:`#6e7684`,roughness:.9}));z.position.set(2,1.45,-1.6),z.castShadow=!0,z.receiveShadow=!0,T.add(z),T.updateMatrixWorld(!0);let B=[P,I,L,z].map(R),V=new U(T),H=N.noon;b.value=String(H.sunElevationDeg);let K=()=>{A(),w.render(T,E)},q=()=>{let e=v.value,t=y.value===`grid40`?function(){let e=[];for(let t=0;t<40;t++)e.push(G({id:`grid-${t}`,pattern:`ring`,colorHex:t%2?`#ff5533`:`#4da3ff`,position:[-4.2+t%8*1.2,.02,-1.5+Math.floor(t/8)*1.1],normal:[0,1,0],size:[1,1,.5],sortOrder:t}));return e}():[G({id:`ground-ring`,pattern:`ring`,colorHex:`#ff5533`,position:[-1.7,.02,2],normal:[0,1,0],size:[2.4,2.4,.5],sortOrder:1}),G({id:`box-cross`,pattern:`cross`,colorHex:`#ffd23f`,position:[-1.7,1.15,1.12],normal:[0,0,1],size:[1.5,1.5,.5],sortOrder:2}),G({id:`sphere-splat`,pattern:`splat`,colorHex:`#22cc88`,position:[1.55,1.35,1.05],normal:[.42,.22,.88],size:[1.5,1.5,.9],sortOrder:3,normalAngleLimitDeg:70,normalFadeBandDeg:30}),G({id:`wall-checker`,pattern:`checker`,colorHex:`#4da3ff`,position:[2,1.45,-1.45],normal:[0,0,1],size:[2,1.6,.5],rotationDeg:18,sortOrder:2}),G({id:`ground-glow`,pattern:`radial-fade`,colorHex:`#ff9a3d`,blendMode:`additive`,position:[1.9,.02,1.9],normal:[0,1,0],size:[2.6,2.6,.5],opacity:.75,emissiveIntensity:.6,sortOrder:4}),G({id:`box-top-stripes`,pattern:`stripes`,colorHex:`#e8ecf1`,position:[-1.7,2.32,0],normal:[0,1,0],size:[1.8,1.8,.5],rotationDeg:30,sortOrder:2})],n=V.applySky(H,e,t.length),r=V.applyDecals(t,B,e,H),i=F(H);M.position.set(i[0]*30,Math.max(1.5,i[1]*30),i[2]*30);let a=Math.max(0,Math.min(1,(H.sunElevationDeg+6)/18));M.intensity=2.6*a,j.intensity=.25+.5*a;let o=V.stats();C.textContent=`preset=${H.preset} sunAz=${H.sunAzimuthDeg} sunEl=${H.sunElevationDeg} tier=${e}
decals requested=${r.budget.requestedDecals} accepted=${r.budget.acceptedDecals} dropped=${r.budget.droppedDecals} meshes=${r.decalMeshes} outputTriangles=${r.outputTriangles} coveredAreaM2=${r.coveredAreaM2.toFixed(3)} rejectedAngle=${r.rejectedAngle} rejectedOutside=${r.rejectedOutside}
skyMode=${n.skyMode} patternTexture=${r.budget.patternTextureSize}px
resources live=${o.liveResources} created=${o.totalCreated} disposed=${o.totalDisposed} reloads=${o.reloads}
`+r.budget.diagnostic,K()};_.onchange=()=>{H=N[_.value],b.value=String(H.sunElevationDeg),q()},v.onchange=q,y.onchange=q,b.oninput=()=>{H={...H,sunElevationDeg:Number(b.value)},q()},S.onclick=()=>{for(let e=0;e<25;e++)q()};let J=!1,Y=0,X=0;return w.domElement.addEventListener(`pointerdown`,e=>{J=!0,Y=e.clientX,X=e.clientY}),window.addEventListener(`pointermove`,e=>{J&&(D-=(e.clientX-Y)*.005,O=Math.max(.05,Math.min(1.2,O+(e.clientY-X)*.005)),Y=e.clientX,X=e.clientY,K())}),window.addEventListener(`pointerup`,()=>{J=!1}),r.onclick=()=>{let e=c.style.display===`none`;c.style.display=e?`block`:`none`,e&&q()},q(),{dispose(){V.dispose(),w.dispose(),r.remove(),c.remove()}}}export{K as mountDecalsSkyPanel};