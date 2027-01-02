const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RectAreaLightUniformsLib-W9-9mQdt.js","./three.module-D55WU4g7.js","./rolldown-runtime-tkvu1Uhr.js","./three.core-CkdinVwq.js","./babylon-preview-DklHf-hi.js","./src-DlenjMw0.js","./part6-python-Ct4eMND0.js","./part6-agent-api-BrYV4hFm.js","./hm-project-CvJ46jb1.js","./sim-quality-DeEYcKxP.js","./depth-ozz-acl-V7LprRRD.js","./p136-cloth-xpbd-DRjH8QmN.js","./p138-soft-body-DhfftsfH.js","./sim-cache-codec-CtsjLtGE.js","./sim-hair-I-sc2pkx.js","./part6-asset-library-D-hwJ6Oy.js","./p226-vehicle-dynamics-BaItfjl2.js","./minor31-retopo-curves-text-DJIch5tf.js","./part2-sculpt-7o1UP31N.js","./sim-muscle-skin-BRhEjVsM.js","./p274-visibility-system-Dpt6Vt_n.js","./vfx-sound-depth-CuwPsC8c.js","./sim-vfx-graph-DbLSGHup.js","./explosion-weather-depth-BFJuJcti.js","./blocker-project-C5xA000-.js","./era5-animation-CuVFwql0.js","./era5-rig-BgbWkkVx.js","./era7-reliability-BNeOco5s.js","./era7-audit-OH1Xg7SI.js","./hybrid-physics-DXmo4Cm1.js","./depth-endurance-E-v24v6p.js","./item30-sculpt-paint-Cn-y5EV-.js","./depth-anim-sculpt-CaWNz1G_.js","./depth-anim-retarget-CPN-NIAO.js","./depth-formats-ir-Cb-shHFX.js","./depth-anim-mocap-v9rvly-v.js","./part6-fbx-679bu0hV.js","./part6-usd-CNiXufdo.js","./part6-alembic-CY_SnBSA.js","./full-libs-occt-Dv5Bsgcj.js","./item28-live-mocap-CRNHhRsy.js","./item33-samples-tutorials-KLj0kvZO.js","./cad-cam-cae-C7XQ_oJk.js","./pathtrace-denoiser-m4K-YvxS.js","./sss-profile-Bj-RQy0d.js","./editor-depth-wave-Dq9zlrZd.js","./depth-ets2-engineering-6O2VMF6s.js","./rage-game-framework-DkXyYTAT.js","./weapon-depth-wave-VEizEoQh.js","./frostbite-depth-B-V4jmWw.js","./item58-terrain-deform-69yJv9JU.js","./depth-ngspice-BOEd5NgM.js","./gi-solver-CywZUdMk.js","./lowpoly-fix-LvZv3p8G.js","./sculta-canonical-BeujPkgP.js","./babylon-accessibility-CXfkd7Z-.js","./babylon-VTrKAY5N.js","./babylon-addons-WbaRcSX2.js","./index-BnuL_951.js","./console-panel-DUkcEQbb.js","./volume-viewport-lIoalqtV.js","./src-D4svQAz6.js","./asset-library-Bqv053oJ.js","./index-Bad2Tdsp.css","./vsm-rt-hair-sss-diag-CV7tGo3K.js"])))=>i.map(i=>d[i]);
import{f as oa}from"./index-BnuL_951.js";import{A as so,C as Z,D as r,F as i,I as a,M as o,N as s,O as c,P as l,T as u,j as d,k as f,w as p}from"./blocker-project-C5xA000-.js";import{$s as m,Bc as h,Bs as g,Gs as _,Hs as v,Js as y,Ks as b,Qs as x,Us as S,Vc as C,Vs as w,Ws as ee,Xs as te,Ys as ne,Zs as T,_c as re,ac as E,bc as ie,cc as ae,dc as oe,ec as D,fc as O,gc as se,hc as ce,ic as le,lc as k,mc as A,nc as j,oc as M,pc as N,qs as ue,rc,sc as et,tc as P,uc as tt,vc as nt,xc as rt,yc as it,zc as at,zs as ot}from"./src-DlenjMw0.js";import{S as st,T as ct,_ as lt,d as ut,h as dt,i as en,u as tn}from"./sim-quality-DeEYcKxP.js";import{n as nn,t as rn}from"./sim-panel-P7U08cqW.js";import{$i as an,An as on,B as sn,Bo as cn,Co as ln,Dr as F,Ds as un,Gi as dn,Gs as er,Io as tr,Is as nr,J as rr,Ls as I,Nn as ir,Nr as ar,Nt as or,Pi as sr,Qr as cr,R as lr,Ut as ur,V as dr,Vt as ei,Yi as ti,Yr as L,Zi as ni,Zr as R,ai,ao as ii,ba as z,et as B,fo as ri,hn as oi,js as si,oi as ci,pn as li,q as ui,wo as V,xo as di,z as ea}from"./three.core-CkdinVwq.js";import{a as ta,n as na,t as ra}from"./three.module-D55WU4g7.js";import{Df as ia,Ef as aa,Of as e}from"./babylon-accessibility-CXfkd7Z-.js";async function sa(e){let t=Math.max(0,Math.floor(e.warmupFrames)),n=Math.max(1,Math.floor(e.timedFrames)),r=e.now(),i=[],a=!1;for(let o of e.tiers){await e.yieldControl();let s=e.now(),c=e.setupTier(o),l=e.now()-s,u=e.now(),d=0,f=0,p=0,m=!1,h=()=>e.now()-u>=e.perTierBudgetMs||e.now()-r>=e.totalBudgetMs;e.now()-r>=e.totalBudgetMs&&(m=!0);for(let n=0;n<t&&!m;n++){if(n>0&&h()){m=!0;break}e.renderFrame(),d++,e.onProgress?.({tier:o,phase:`warmup`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r}),await e.yieldControl()}if(!m)for(let t=0;t<n;t++){if(t>0&&h()||t===0&&d>0&&h()){m=!0;break}let n=e.now();e.renderFrame(),p+=e.now()-n,f++,e.onProgress?.({tier:o,phase:`timed`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r}),await e.yieldControl()}m&&(a=!0);let g=f===0?`no-timed-frames`:m?`budget-exceeded`:`complete`;i.push({tier:o,status:g,msPerFrame:f>0?Number((p/f).toFixed(3)):null,warmupFramesCompleted:d,timedFramesCompleted:f,setupMs:Number(l.toFixed(3)),effectivePixelRatio:c.effectivePixelRatio,shadowMapSize:c.shadowMapSize,backingWidth:c.backingWidth,backingHeight:c.backingHeight}),e.onProgress?.({tier:o,phase:`tier-done`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r})}return{rows:i,totalMs:e.now()-r,budgetExceeded:a,warmupFrames:t,timedFrames:n,perTierBudgetMs:e.perTierBudgetMs,totalBudgetMs:e.totalBudgetMs}}var ca=`han-quality-tier-change`;function la(e){let t=ct(e);try{localStorage.setItem(rn,t)}catch{}typeof window<`u`&&window.dispatchEvent(new CustomEvent(ca,{detail:e}))}function ua(e,t={}){let n={...nn(t.measuredMsPerStep)};if(typeof window<`u`&&Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio>0&&(n.devicePixelRatio=Math.min(8,window.devicePixelRatio)),e){let t=typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext;n.webgl2Available=t;try{let r=e.getParameter(e.MAX_TEXTURE_SIZE);Number.isInteger(r)&&r>=64&&(n.maxTextureSize=r);let i=e.getParameter(e.MAX_RENDERBUFFER_SIZE);if(Number.isInteger(i)&&i>=64&&(n.maxRenderbufferSize=i),t){let t=e.getParameter(e.MAX_COLOR_ATTACHMENTS);Number.isInteger(t)&&t>=1&&(n.maxColorAttachments=t)}let a=e.getExtension(`WEBGL_debug_renderer_info`),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);typeof o==`string`&&o.length>0&&(n.gpuRenderer=o)}catch{}}return t.webgpuAvailable!==void 0&&(n.webgpuAvailable=t.webgpuAvailable),t.measuredFrameMs&&(n.measuredFrameMs=t.measuredFrameMs),n}async function da(){if(typeof navigator>`u`)return!1;let e=navigator.gpu,t=await oa(e);return!!(t.adapter&&t.device)}function eo(e,t,n,r,i){let a=nt(n,r,i,e.shadow.mapSize.x);return e.shadow.bias=a.bias,e.shadow.normalBias=a.normalBias,e.shadow.radius=re(t),{bias:a.bias,normalBias:a.normalBias,radius:e.shadow.radius,clamped:a.clamped}}var to=class{groundY;group=new on;tex;geo=new ni(1,1);planes=[];constructor(e,t){this.groundY=t,this.tex=function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);return n.addColorStop(0,`rgba(0,0,0,1)`),n.addColorStop(.55,`rgba(0,0,0,0.55)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new ui(e)}(),this.group.renderOrder=1,e.add(this.group)}update(e,t,n){for(;this.planes.length<e.length;){let e=new cr({map:this.tex,transparent:!0,depthWrite:!1,opacity:0}),t=new R(this.geo,e);t.rotation.x=-Math.PI/2,t.renderOrder=1,this.group.add(t),this.planes.push(t)}let r=0,i=t[0],a=t[2],o=Math.hypot(i,a)||1;e.forEach((e,t)=>{let s=this.planes[t],c=se(0,e.heightAboveGround,n);if(s.visible=c>.003,!s.visible)return;r++;let l=e.footprintRadius*n.contactRadius*(1+e.heightAboveGround*.35),u=e.heightAboveGround*.45;s.position.set(e.x-i/o*u,this.groundY+.01+t*5e-4,e.z-a/o*u),s.scale.set(l*2,l*2,1),s.material.opacity=c});for(let t=e.length;t<this.planes.length;t++)this.planes[t].visible=!1;return r}dispose(e){for(let e of this.planes)e.material.dispose();this.geo.dispose(),this.tex.dispose(),e.remove(this.group),this.planes=[]}};e();var no=!1,ro=null,io=`
uniform float uHanPcssLightSize;
uniform float uHanPcssEnabled;

const vec2 HAN_POISSON_16[16] = vec2[16](
  vec2(-0.94201624, -0.39906216), vec2(0.94558609, -0.76890725),
  vec2(-0.09418410, -0.92938870), vec2(0.34495938, 0.29387760),
  vec2(-0.91588581, 0.45771432), vec2(-0.81544232, -0.87912464),
  vec2(-0.38277543, 0.27676845), vec2(0.97484398, 0.75648379),
  vec2(0.44323325, -0.97511554), vec2(0.53742981, -0.47373420),
  vec2(-0.26496911, -0.41893023), vec2(0.79197514, 0.19090188),
  vec2(-0.24188840, 0.99706507), vec2(-0.81409955, 0.91437590),
  vec2(0.19984126, 0.78641367), vec2(0.14383161, -0.14100790)
);

float hanInterleavedGradientNoise(vec2 p) {
  vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(p, magic.xy)));
}

// Three.js 0.188+ stores raw depth in .r of the WebGL2 BasicShadowMap texture.
float hanPcssShadow(sampler2D shadowMap, vec2 shadowMapSize, vec3 sc) {
  float zReceiver = sc.z;
  vec2 texel = 1.0 / shadowMapSize;
  float angle = hanInterleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float s = sin(angle);
  float c = cos(angle);
  mat2 rot = mat2(c, -s, s, c);

  // 1. Blocker search (12 taps)
  float searchRadius = max(1.0, uHanPcssLightSize * 16.0);
  float blockerSum = 0.0;
  float blockerCount = 0.0;
  for (int i = 0; i < 12; i++) {
    vec2 offset = (rot * HAN_POISSON_16[i]) * texel * searchRadius;
    float sampleDepth = textureLod(shadowMap, sc.xy + offset, 0.0).r;
    if (sampleDepth < zReceiver) {
      blockerSum += sampleDepth;
      blockerCount += 1.0;
    }
  }
  if (blockerCount < 0.5) return 1.0; // fully lit, no blockers
  float avgBlocker = blockerSum / blockerCount;

  // 2. Contact-hardening penumbra estimate (tight near contact, softer far from occluder)
  float penumbra = clamp((zReceiver - avgBlocker) / max(0.001, avgBlocker) * uHanPcssLightSize * 56.0, 0.75, 22.0);

  // 3. Variable-radius PCF (16 taps)
  float shadowSum = 0.0;
  for (int i = 0; i < 16; i++) {
    vec2 offset = (rot * HAN_POISSON_16[i]) * texel * penumbra;
    float sampleDepth = textureLod(shadowMap, sc.xy + offset, 0.0).r;
    shadowSum += (zReceiver <= sampleDepth) ? 1.0 : 0.0;
  }
  return shadowSum / 16.0;
}
`;function ao(e,t){e.customProgramCacheKey=()=>`han-pcss-shadow-v2`,e.onBeforeCompile=e=>{e.uniforms.uHanPcssLightSize=t.uHanPcssLightSize,e.uniforms.uHanPcssEnabled=t.uHanPcssEnabled;let n=na.shadowmap_pars_fragment.replace(`float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;`,`if ( uHanPcssEnabled > 0.5 ) {
        shadow = hanPcssShadow( shadowMap, shadowMapSize, shadowCoord.xyz );
      } else {
        float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;`).replace(`shadow = step( shadowCoord.z, depth );
				#endif`,`shadow = step( shadowCoord.z, depth );
				#endif
      }`);e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,`${io}
${n}`)},e.needsUpdate=!0}var oo=class{scene;renderer;primarySun;cascadeLights=[];pointLight;spotLight;spotTarget;rectAreaLight=null;iesTexture=null;iesProfileId=null;envHandle=null;pcssUniforms={uHanPcssLightSize:{value:.35},uHanPcssEnabled:{value:0}};lastDiag;constructor(e,t,n){this.scene=e,this.renderer=t,this.primarySun=n,this.pointLight=new an(0xffb978,14,14,2),this.pointLight.visible=!1,this.scene.add(this.pointLight),this.spotTarget=new sr,this.scene.add(this.spotTarget),this.spotLight=new cn(9226495,28,18,Math.PI/5,.45,2),this.spotLight.target=this.spotTarget,this.spotLight.visible=!1,this.scene.add(this.spotLight),this.lastDiag={shadowMode:`pcf`,activeCascades:1,cascadeSlices:[{near:.1,far:32}],shadowMapSize:n.shadow.mapSize.x,softRadius:0,contactEnabled:!0,cascadeBlend:.15,texelSnap:!0,biasClamped:!1,iblPreset:`none`,iblPrecision:null,iblResolution:0,localLights:{point:!1,spot:!1,spotIes:`uniform`,rectArea:!1,rectAreaLabel:`LTC-rect-area-no-shadow`}}}get diagnostics(){return this.lastDiag}clearCascades(){for(let e of this.cascadeLights)e.shadow.map?.dispose(),this.scene.remove(e.target),this.scene.remove(e);this.cascadeLights.length=0}apply(e,t){let n=A(e.shadows),r=Math.min(n.mapSize,t.maxTextureSize),i=t.shadowsEnabled&&n.mode!==`off`&&r>0;this.pcssUniforms.uHanPcssLightSize.value=n.pcssLightSize,this.pcssUniforms.uHanPcssEnabled.value=i&&n.mode===`csm-pcss`?1:0,this.renderer.shadowMap.enabled=i;let a=i&&n.mode===`csm-pcss`?0:1;this.renderer.shadowMap.type!==a&&(this.renderer.shadowMap.type=a,this.renderer.shadowMap.needsUpdate=!0);let o=i&&(n.mode===`csm-pcf`||n.mode===`csm-pcss`),s=o?tt(Math.max(.1,t.camera.near),Math.min(t.camera.far,n.maxDistance),n.cascades,n.splitLambda):[{index:0,near:t.camera.near,far:n.maxDistance}],c=t.sunDirection,l=rt(n.soft),u=eo(this.primarySun,l,n.bias,n.normalBias,6);if(l.stableTexelSnap&&i){let e=ie([0,0,0],[c[0],c[1],c[2]],6,Math.max(1,r));this.primarySun.target.position.set(e[0],e[1],e[2]),this.primarySun.target.updateMatrixWorld()}if(!o||s.length<=1)this.clearCascades(),this.primarySun.intensity=t.sunIntensity,this.primarySun.castShadow=i,r>0&&this.primarySun.shadow.mapSize.x!==r&&(this.primarySun.shadow.mapSize.set(r,r),this.primarySun.shadow.map?.dispose(),this.primarySun.shadow.map=null,this.primarySun.shadow.needsUpdate=!0),this.primarySun.shadow.camera.left=-6,this.primarySun.shadow.camera.right=6,this.primarySun.shadow.camera.top=6,this.primarySun.shadow.camera.bottom=-6,this.primarySun.shadow.camera.updateProjectionMatrix();else{let e=s[0],i=Math.max(3.2,Math.min(8,e.far*.95));this.primarySun.intensity=t.sunIntensity,this.primarySun.castShadow=!0,this.primarySun.shadow.mapSize.x!==r&&(this.primarySun.shadow.mapSize.set(r,r),this.primarySun.shadow.map?.dispose(),this.primarySun.shadow.map=null);let a=this.primarySun.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=.5,a.far=36,a.updateProjectionMatrix(),this.primarySun.shadow.needsUpdate=!0;let o=s.length-1;if(this.cascadeLights.length!==o){this.clearCascades();for(let e=1;e<s.length;e++){let e=new ur(0xffffff,1e-4);e.castShadow=!0,this.scene.add(e),this.scene.add(e.target),this.cascadeLights.push(e)}}for(let e=1;e<s.length;e++){let t=s[e],a=this.cascadeLights[e-1],o=Math.max(i*1.4,Math.min(24,t.far*.85)),u=Math.max(256,Math.min(r,e>=2?Math.floor(r/2):r));a.position.set(-c[0]*12,-c[1]*12,-c[2]*12),eo(a,l,n.bias*(1+e*.5),n.normalBias*(1+e*.35),o),a.shadow.mapSize.x!==u&&(a.shadow.mapSize.set(u,u),a.shadow.map?.dispose(),a.shadow.map=null),a.shadow.camera.left=-o,a.shadow.camera.right=o,a.shadow.camera.top=o,a.shadow.camera.bottom=-o,a.shadow.camera.near=.5,a.shadow.camera.far=50,a.shadow.camera.updateProjectionMatrix(),a.shadow.needsUpdate=!0}}if(e.iblPreset===`none`)this.envHandle&&=(this.scene.environment=null,this.envHandle.dispose(),null);else{if(!this.envHandle||this.envHandle.preset!==e.iblPreset||this.envHandle.resolution!==t.envIblResolution){this.envHandle?.dispose();let n=function(e,t,n){let r=k[t],i=function(e){let t=e.getContext(),n=typeof WebGL2RenderingContext<`u`&&t instanceof WebGL2RenderingContext,r=!!t.getExtension(`EXT_color_buffer_float`),i=!!(t.getExtension(`EXT_color_buffer_half_float`)||r),a=!!t.getExtension(`OES_texture_float_linear`),o=n||!!t.getExtension(`OES_texture_half_float_linear`);return N({textureFloat:n,textureFloatLinearFiltering:a,textureFloatRender:r,textureHalfFloat:n,textureHalfFloatLinearFiltering:o,textureHalfFloatRender:i})}(e),a=Math.max(32,Math.min(256,Math.round(n/4))),o=a*2,s=i.precision===`float`||i.precision===`half-float`,c=s?new Float32Array(o*a*4):new Uint8Array(o*a*4);for(let e=0;e<a;e++){let t=(1-(e+.5)/a)*Math.PI,n=Math.sin(t),i=Math.cos(t);for(let t=0;t<o;t++){let a=((t+.5)/o-.5)*Math.PI*2,l=n*Math.sin(a),u=-n*Math.cos(a),[d,f,p]=oe(r,l,i,u),m=(e*o+t)*4;if(s)c[m]=d,c[m+1]=f,c[m+2]=p,c[m+3]=1;else{let e=e=>Math.min(255,Math.max(0,Math.round(e/(1+e)*255)));c[m]=e(d),c[m+1]=e(f),c[m+2]=e(p),c[m+3]=255}}}let l=new or(c,o,a,z,s?li:un);l.mapping=303,l.colorSpace=ar,l.magFilter=F,l.minFilter=F,l.needsUpdate=!0;let u=new ra(e);u.compileEquirectangularShader();let d=u.fromEquirectangular(l);return l.dispose(),u.dispose(),{texture:d.texture,precision:i,width:o,height:a,dispose(){d.dispose()}}}(this.renderer,e.iblPreset,t.envIblResolution);this.envHandle={preset:e.iblPreset,resolution:t.envIblResolution,texture:n.texture,precision:n.precision,dispose:n.dispose}}this.scene.environment=this.envHandle.texture,this.scene.environmentIntensity=e.envIntensity}return this.pointLight.visible=e.point.enabled,this.pointLight.color.set(e.point.colorHex),this.pointLight.intensity=e.point.intensity,this.pointLight.position.set(e.point.position[0],e.point.position[1],e.point.position[2]),this.pointLight.distance=e.point.distance,this.pointLight.decay=e.point.decay,this.pointLight.castShadow=i&&e.point.enabled&&e.point.castShadow,this.spotLight.visible=e.spot.enabled,this.spotLight.color.set(e.spot.colorHex),this.spotLight.intensity=e.spot.intensity,this.spotLight.position.set(e.spot.position[0],e.spot.position[1],e.spot.position[2]),this.spotTarget.position.set(e.spot.target[0],e.spot.target[1],e.spot.target[2]),this.spotLight.angle=e.spot.angleRad,this.spotLight.penumbra=e.spot.penumbra,this.spotLight.distance=e.spot.distance,this.spotLight.decay=e.spot.decay,this.spotLight.castShadow=i&&e.spot.enabled&&e.spot.castShadow,e.spot.enabled&&(e.spot.iesProfile===`uniform`?this.spotLight.map=null:(this.iesProfileId===e.spot.iesProfile||(this.iesTexture?.dispose(),this.iesTexture=function(e){let t=new Uint8Array(16384),n=31.5;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=(i-n)/n,o=(r-n)/n,s=Math.hypot(a,o),c=Math.PI/2*Math.min(1,s),l=s>1?0:O(e,c),u=Math.min(255,Math.max(0,Math.round(l*255))),d=(r*64+i)*4;t[d]=u,t[d+1]=u,t[d+2]=u,t[d+3]=255}let r=new or(t,64,64,z);return r.colorSpace=ar,r.magFilter=F,r.minFilter=F,r.needsUpdate=!0,r}(e.spot.iesProfile),this.iesProfileId=e.spot.iesProfile),this.spotLight.map=this.iesTexture)),e.rectArea.enabled?(function(e){no||(ro||=ia(()=>import(`./RectAreaLightUniformsLib-W9-9mQdt.js`).then(e=>()=>{e.RectAreaLightUniformsLib.init(),no=!0}),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(()=>{ro=null}),e&&ro&&ro.then(()=>{no&&e()}))}(t.onAsyncReady),this.rectAreaLight||(this.rectAreaLight=new ii(e.rectArea.colorHex,e.rectArea.intensity,e.rectArea.width,e.rectArea.height),this.scene.add(this.rectAreaLight)),this.rectAreaLight.visible=!0,this.rectAreaLight.color.set(e.rectArea.colorHex),this.rectAreaLight.intensity=e.rectArea.intensity,this.rectAreaLight.width=e.rectArea.width,this.rectAreaLight.height=e.rectArea.height,this.rectAreaLight.position.set(e.rectArea.position[0],e.rectArea.position[1],e.rectArea.position[2]),this.rectAreaLight.lookAt(e.rectArea.target[0],e.rectArea.target[1],e.rectArea.target[2])):this.rectAreaLight&&(this.rectAreaLight.visible=!1),this.lastDiag={shadowMode:n.mode,activeCascades:s.length,cascadeSlices:s.map(e=>({near:Number(e.near.toFixed(3)),far:Number(e.far.toFixed(3))})),shadowMapSize:r,softRadius:u.radius,contactEnabled:l.contactEnabled,cascadeBlend:l.cascadeBlend,texelSnap:l.stableTexelSnap,biasClamped:u.clamped,iblPreset:e.iblPreset,iblPrecision:this.envHandle?.precision??null,iblResolution:this.envHandle?t.envIblResolution:0,localLights:{point:e.point.enabled,spot:e.spot.enabled,spotIes:e.spot.iesProfile,rectArea:e.rectArea.enabled,rectAreaLabel:e.rectArea.approximationLabel}},this.lastDiag}dispose(){this.clearCascades(),this.pointLight.shadow.map?.dispose(),this.scene.remove(this.pointLight),this.spotLight.shadow.map?.dispose(),this.scene.remove(this.spotLight),this.scene.remove(this.spotTarget),this.rectAreaLight&&=(this.scene.remove(this.rectAreaLight),this.rectAreaLight.dispose(),null),this.iesTexture&&(this.iesTexture.dispose(),this.iesTexture=null,this.iesProfileId=null),this.envHandle&&=(this.scene.environment=null,this.envHandle.dispose(),null)}},t=`
float hanHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float hanNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hanHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = hanHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hanHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hanHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hanHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hanHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hanHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hanHash31(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float hanFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * hanNoise3(p);
    p = p * 2.03 + vec3(17.1, 31.7, 11.3);
    a *= 0.5;
  }
  return v;
}

float hanIgn(vec2 p, float frameIdx) {
  vec2 q = p + vec2(frameIdx * 5.588238, frameIdx * 3.141592);
  return fract(52.9829189 * fract(dot(q, vec2(0.06711056, 0.00583715))));
}

float hanHgPhase(float cosTheta, float g) {
  float g2 = g * g;
  float denom = max(0.001, 1.0 + g2 - 2.0 * g * cosTheta);
  return (1.0 - g2) / (12.5663706 * pow(denom, 1.5));
}
`,co=`
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,lo=`
precision highp float;
varying vec3 vWorldPos;
varying vec2 vUv;
uniform float uTime;
uniform float uCoverage;
uniform float uDensity;
uniform float uNoiseScale;
uniform float uWindSpeed;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
${t}

void main() {
  vec2 p = vWorldPos.xz * uNoiseScale + vec2(uTime * uWindSpeed, uTime * uWindSpeed * 0.42);
  float n = hanFbm3(vec3(p, uTime * 0.08));
  float threshold = 1.0 - clamp(uCoverage, 0.0, 0.98);
  float cloud = smoothstep(threshold, threshold + 0.35, n);
  float edgeDist = length(vUv - 0.5) * 2.0;
  float horizonFade = 1.0 - smoothstep(0.55, 1.0, edgeDist);
  float alpha = clamp(cloud * uDensity * horizonFade * 0.78, 0.0, 0.85);
  if (alpha < 0.004) discard;

  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  float sunCos = dot(viewDir, normalize(-uSunDir));
  float silver = hanHgPhase(sunCos, 0.65) * 2.2;
  vec3 baseCol = mix(uFogColor * 1.15, vec3(0.95, 0.92, 0.88), 0.55);
  vec3 litCol = baseCol + vec3(1.0, 0.9, 0.75) * silver * (1.0 - cloud * 0.45);
  gl_FragColor = vec4(litCol, alpha);
}
`,uo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,es=`
precision highp float;
varying vec2 vUv;
uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uFogHeightFalloff;
uniform float uFogBaseHeight;
uniform int uFogMode; // 0=off, 1=exp, 2=height-exp
uniform int uGodRaysEnabled;
uniform float uGodRaysIntensity;
uniform float uAnisotropyG;
uniform float uNoiseScale;
uniform float uNoiseStrength;
uniform int uSteps;
uniform float uTime;
uniform float uFrameIndex;
// Optional volumetric spot cone evaluated in the same ray-march pass
uniform int uSpotEnabled;
uniform vec3 uSpotPos;
uniform vec3 uSpotDir;
uniform vec3 uSpotColor;
uniform float uSpotCosAngle;
uniform float uSpotRange;
uniform float uSpotIntensity;
uniform float uSpotDensity;
uniform float uSpotNoiseStrength;
${t}

void main() {
  vec4 ndc = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec4 worldFar = uInvViewProj * ndc;
  vec3 rayDir = normalize(worldFar.xyz / worldFar.w - uCamPos);

  float maxDist = 26.0;
  // Intersect ground plane y = -1.0 to avoid marching far below the floor
  if (rayDir.y < -0.001) {
    float tFloor = (-1.0 - uCamPos.y) / rayDir.y;
    if (tFloor > 0.1) maxDist = min(maxDist, tFloor);
  }

  int steps = clamp(uSteps, 0, 128);
  vec3 accumScatter = vec3(0.0);
  float transmittance = 1.0;

  // Height/exponential ambient atmospheric fog (works even if steps == 0 on Low tier)
  if (uFogMode > 0 && uFogDensity > 0.0) {
    float endY = uCamPos.y + rayDir.y * maxDist;
    float h0 = max(0.0, uCamPos.y - uFogBaseHeight);
    float h1 = max(0.0, endY - uFogBaseHeight);
    float od = uFogDensity * maxDist;
    if (uFogMode == 2) {
      float k = max(0.05, uFogHeightFalloff);
      float dh = h1 - h0;
      float hInt = abs(dh) < 0.001
        ? exp(-k * h0)
        : (exp(-k * h0) - exp(-k * h1)) / (k * dh);
      od = uFogDensity * max(0.0, hInt) * maxDist;
    }
    float fogFactor = clamp(1.0 - exp(-od), 0.0, 0.72);
    accumScatter += uFogColor * fogFactor * 0.65;
    transmittance *= (1.0 - fogFactor * 0.55);
  }

  if (steps > 0 && (uGodRaysEnabled == 1 || uSpotEnabled == 1)) {
    float fSteps = float(steps);
    float dt = maxDist / fSteps;
    float jitter = hanIgn(gl_FragCoord.xy, uFrameIndex);
    vec3 toSun = normalize(-uSunDir);
    float sunPhase = hanHgPhase(dot(rayDir, toSun), uAnisotropyG);

    for (int i = 0; i < 128; i++) {
      if (i >= steps) break;
      float t = (float(i) + jitter) * dt;
      vec3 p = uCamPos + rayDir * t;

      // Height-modulated medium density + 3D drifting fBm noise
      float hFactor = exp(-max(0.05, uFogHeightFalloff) * max(0.0, p.y - uFogBaseHeight));
      float n = hanFbm3(p * uNoiseScale + vec3(uTime * 0.28, uTime * 0.07, -uTime * 0.19));
      float medium = mix(1.0, 0.35 + 1.35 * n, uNoiseStrength);

      if (uGodRaysEnabled == 1) {
        // Procedural volumetric shafts aligned along sun direction
        vec3 sunProj = p - toSun * dot(p, toSun);
        float beamNoise = hanFbm3(sunProj * (uNoiseScale * 1.35) + vec3(uTime * 0.14, 0.0, uTime * 0.09));
        float shaft = smoothstep(0.32, 0.74, beamNoise);
        float distFade = exp(-t * 0.045);
        float density = max(0.015, uFogDensity * 1.8) * hFactor * medium;
        vec3 sunTint = vec3(1.0, 0.9, 0.76);
        accumScatter += transmittance * sunTint * shaft * density * (0.25 + sunPhase * 3.2) * uGodRaysIntensity * distFade * dt;
      }

      if (uSpotEnabled == 1) {
        vec3 fromSpot = p - uSpotPos;
        float distSpot = length(fromSpot);
        if (distSpot > 0.05 && distSpot < uSpotRange) {
          vec3 dirSpot = fromSpot / distSpot;
          float cosA = dot(dirSpot, uSpotDir);
          if (cosA > uSpotCosAngle) {
            float radial = smoothstep(uSpotCosAngle, mix(uSpotCosAngle, 1.0, 0.55), cosA);
            float axial = 1.0 - smoothstep(0.15, 1.0, distSpot / uSpotRange);
            float atten = axial / (1.0 + 0.18 * distSpot * distSpot);
            float spotNoise = mix(1.0, 0.45 + 1.2 * n, uSpotNoiseStrength);
            float phaseSpot = hanHgPhase(dot(rayDir, -dirSpot), 0.62);
            accumScatter += transmittance * uSpotColor * radial * atten * spotNoise * uSpotDensity * uSpotIntensity * (0.35 + phaseSpot * 2.4) * dt;
          }
        }
      }

      transmittance *= exp(-max(0.005, uFogDensity) * hFactor * 0.12 * dt);
      if (transmittance < 0.05) break;
    }
  }

  float alpha = clamp(1.0 - transmittance + length(accumScatter) * 0.45, 0.0, 0.92);
  gl_FragColor = vec4(accumScatter, alpha);
}
`,ts=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uCurrent;
uniform sampler2D uHistory;
uniform float uAlpha;
void main() {
  vec4 cur = texture2D(uCurrent, vUv);
  vec4 hist = texture2D(uHistory, vUv);
  gl_FragColor = mix(hist, cur, clamp(uAlpha, 0.0, 1.0));
}
`,ns=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uVolumetric;
void main() {
  vec4 v = texture2D(uVolumetric, vUv);
  gl_FragColor = vec4(v.rgb, clamp(v.a * 0.55, 0.0, 0.78));
}
`,rs=class{scene;renderer;cloudMesh;cloudMat;cloudUniforms={uTime:{value:0},uCoverage:{value:.52},uDensity:{value:.85},uNoiseScale:{value:.18},uWindSpeed:{value:.35},uSunDir:{value:new I(-.6,-.7,-.4)},uFogColor:{value:new B(`#1c2738`)}};volScene;volCam;volQuad;volMat;volUniforms={uInvViewProj:{value:new L},uCamPos:{value:new I},uSunDir:{value:new I(-.6,-.7,-.4)},uFogColor:{value:new B(`#1c2738`)},uFogDensity:{value:.045},uFogHeightFalloff:{value:.38},uFogBaseHeight:{value:0},uFogMode:{value:0},uGodRaysEnabled:{value:0},uGodRaysIntensity:{value:.95},uAnisotropyG:{value:.72},uNoiseScale:{value:.65},uNoiseStrength:{value:.55},uSteps:{value:0},uTime:{value:0},uFrameIndex:{value:0},uSpotEnabled:{value:0},uSpotPos:{value:new I(2.8,4.4,2.2)},uSpotDir:{value:new I(-.5,-.8,-.3).normalize()},uSpotColor:{value:new B(`#8ec8ff`)},uSpotCosAngle:{value:Math.cos(Math.PI/6)},uSpotRange:{value:9.5},uSpotIntensity:{value:1.35},uSpotDensity:{value:.65},uSpotNoiseStrength:{value:.45}};blendScene;blendMat;blendQuad;blendUniforms={uCurrent:{value:null},uHistory:{value:null},uAlpha:{value:1}};compScene;compMat;compQuad;compUniforms={uVolumetric:{value:null}};currentRT=null;historyRT=null;swapRT=null;rtWidth=0;rtHeight=0;lastVpElements=null;lastConfigSig=``;frameIndex=0;timeSec=0;historyResetCount=0;activeConfig=null;activeBudget=null;invViewProj=new L;vpMat=new L;constructor(e,t){this.scene=e,this.renderer=t;let n=new ni(44,44,1,1);n.rotateX(Math.PI/2),this.cloudMat=new V({vertexShader:co,fragmentShader:lo,transparent:!0,depthWrite:!1,side:2,uniforms:this.cloudUniforms}),this.cloudMesh=new R(n,this.cloudMat),this.cloudMesh.position.y=9.5,this.cloudMesh.visible=!1,this.cloudMesh.renderOrder=2,this.scene.add(this.cloudMesh);let r=new ni(2,2);this.volCam=new dn(-1,1,1,-1,0,1),this.volScene=new ln,this.volMat=new V({vertexShader:uo,fragmentShader:es,depthTest:!1,depthWrite:!1,uniforms:this.volUniforms}),this.volQuad=new R(r,this.volMat),this.volScene.add(this.volQuad),this.blendScene=new ln,this.blendMat=new V({vertexShader:uo,fragmentShader:ts,depthTest:!1,depthWrite:!1,uniforms:this.blendUniforms}),this.blendQuad=new R(r,this.blendMat),this.blendScene.add(this.blendQuad),this.compScene=new ln,this.compMat=new V({vertexShader:uo,fragmentShader:ns,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,uniforms:this.compUniforms}),this.compQuad=new R(r,this.compMat),this.compScene.add(this.compQuad)}ensureTargets(e,t){let n=Math.max(64,Math.round(e*.5)),r=Math.max(64,Math.round(t*.5));if(this.currentRT&&this.rtWidth===n&&this.rtHeight===r)return;this.currentRT?.dispose(),this.historyRT?.dispose(),this.swapRT?.dispose();let i={minFilter:F,magFilter:F,format:z,depthBuffer:!1,stencilBuffer:!1};this.currentRT=new er(n,r,i),this.historyRT=new er(n,r,i),this.swapRT=new er(n,r,i),this.rtWidth=n,this.rtHeight=r,this.lastVpElements=null,this.historyResetCount+=1}setTime(e){this.timeSec=Number.isFinite(e)?e:0}applyConfig(e,t){let n=M(e),r=E(t.tier,t.tierVolumetricSteps,n);this.activeConfig=n,this.activeBudget=r;let i=JSON.stringify([n,r.effectiveSteps,t.sunDirection]);i!==this.lastConfigSig&&(this.lastConfigSig=i,this.lastVpElements=null,this.historyResetCount+=1),r.fogActive?this.scene.fog=new oi(n.fog.colorHex,n.fog.density):this.scene.fog=null,this.cloudMesh.visible=r.cloudsActive,r.cloudsActive&&(this.cloudMesh.position.y=n.clouds.altitude,this.cloudUniforms.uTime.value=this.timeSec,this.cloudUniforms.uCoverage.value=n.clouds.coverage,this.cloudUniforms.uDensity.value=n.clouds.density,this.cloudUniforms.uNoiseScale.value=n.clouds.noiseScale,this.cloudUniforms.uWindSpeed.value=n.clouds.windSpeed,this.cloudUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),this.cloudUniforms.uFogColor.value.set(n.fog.colorHex));let a=this.volUniforms;return a.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),a.uFogColor.value.set(n.fog.colorHex),a.uFogDensity.value=n.fog.density,a.uFogHeightFalloff.value=n.fog.heightFalloff,a.uFogBaseHeight.value=n.fog.baseHeight,a.uFogMode.value=r.fogActive?n.fog.mode===`exponential`?1:2:0,a.uGodRaysEnabled.value=+!!r.godRaysActive,a.uGodRaysIntensity.value=n.godRays.intensity,a.uAnisotropyG.value=n.godRays.anisotropyG,a.uNoiseScale.value=n.godRays.noiseScale,a.uNoiseStrength.value=n.godRays.noiseStrength,a.uSteps.value=r.effectiveSteps,a.uSpotEnabled.value=+!!r.spotConeActive,a.uSpotPos.value.set(n.spotCone.position[0],n.spotCone.position[1],n.spotCone.position[2]),a.uSpotDir.value.set(n.spotCone.target[0]-n.spotCone.position[0],n.spotCone.target[1]-n.spotCone.position[1],n.spotCone.target[2]-n.spotCone.position[2]).normalize(),a.uSpotColor.value.set(n.spotCone.colorHex),a.uSpotCosAngle.value=Math.cos(n.spotCone.angleRad),a.uSpotRange.value=n.spotCone.range,a.uSpotIntensity.value=n.spotCone.intensity,a.uSpotDensity.value=n.spotCone.density,a.uSpotNoiseStrength.value=n.spotCone.noiseStrength,this.diagnostics}renderOverlay(e){let t=this.activeConfig,n=this.activeBudget;if(!t||!n||!t.enabled||!n.fogActive&&!n.godRaysActive&&!n.spotConeActive)return;let r=new nr;if(this.renderer.getDrawingBufferSize(r),this.ensureTargets(r.x,r.y),!this.currentRT||!this.historyRT||!this.swapRT)return;e.updateMatrixWorld(),this.vpMat.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.invViewProj.copy(this.vpMat).invert();let i=this.lastVpElements===null;if(this.lastVpElements){for(let e=0;e<16;e++)if(Math.abs((this.vpMat.elements[e]??0)-(this.lastVpElements[e]??0))>1e-4){i=!0;break}}this.lastVpElements=Array.from(this.vpMat.elements),i&&(this.historyResetCount+=1),this.frameIndex=(this.frameIndex+1)%64,this.cloudUniforms.uTime.value=this.timeSec,this.volUniforms.uInvViewProj.value.copy(this.invViewProj),this.volUniforms.uCamPos.value.copy(e.position),this.volUniforms.uTime.value=this.timeSec,this.volUniforms.uFrameIndex.value=this.frameIndex;let a=this.renderer.getRenderTarget(),o=this.renderer.autoClear;this.renderer.setRenderTarget(this.currentRT),this.renderer.autoClear=!0,this.renderer.clear(),this.renderer.render(this.volScene,this.volCam);let s=this.currentRT.texture;if(n.temporalActive){this.blendUniforms.uCurrent.value=this.currentRT.texture,this.blendUniforms.uHistory.value=this.historyRT.texture,this.blendUniforms.uAlpha.value=i?1:t.temporal.blendAlpha,this.renderer.setRenderTarget(this.swapRT),this.renderer.render(this.blendScene,this.volCam);let e=this.historyRT;this.historyRT=this.swapRT,this.swapRT=e,s=this.historyRT.texture}this.renderer.setRenderTarget(a),this.renderer.autoClear=!1,this.compUniforms.uVolumetric.value=s,this.renderer.render(this.compScene,this.volCam),this.renderer.autoClear=o}get diagnostics(){let e=this.activeConfig,t=this.activeBudget??E(`high`,64,{enabled:!1,preset:`off`,fog:{mode:`off`,colorHex:`#1c2738`,density:0,heightFalloff:.38,baseHeight:0},godRays:{enabled:!1,intensity:0,anisotropyG:.7,noiseScale:.65,noiseStrength:.5,approximationLabel:`raymarched-analytic-sun-shafts`},clouds:{enabled:!1,altitude:9.5,coverage:.5,density:.8,noiseScale:.18,windSpeed:.35,approximationLabel:`procedural-fbm-cloud-layer`},spotCone:{enabled:!1,colorHex:`#8ec8ff`,intensity:0,density:0,position:[0,4,0],target:[0,0,0],angleRad:.5,range:9,noiseStrength:.4,approximationLabel:`raymarched-cone-volume-hg`},temporal:{enabled:!1,blendAlpha:.2,jitterMode:`ign-temporal`,approximationLabel:`ign-jitter-ema-temporal-reprojection`},lowTierDisableRaymarch:!0});return{enabled:!!e?.enabled,budget:t,timeSec:Number(this.timeSec.toFixed(4)),frameIndex:this.frameIndex,temporalHistoryResetCount:this.historyResetCount,bufferResolution:{width:this.rtWidth,height:this.rtHeight},labels:{godRays:e?.godRays.approximationLabel??`raymarched-analytic-sun-shafts`,clouds:e?.clouds.approximationLabel??`procedural-fbm-cloud-layer`,spotCone:e?.spotCone.approximationLabel??`raymarched-cone-volume-hg`,temporal:e?.temporal.approximationLabel??`ign-jitter-ema-temporal-reprojection`}}}dispose(){this.scene.fog=null,this.scene.remove(this.cloudMesh),this.cloudMesh.geometry.dispose(),this.cloudMat.dispose(),this.volQuad.geometry.dispose(),this.volMat.dispose(),this.blendMat.dispose(),this.compMat.dispose(),this.currentRT?.dispose(),this.historyRT?.dispose(),this.swapRT?.dispose(),this.currentRT=null,this.historyRT=null,this.swapRT=null}},is=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,as=`
precision highp float;
varying vec2 vUv;
varying vec3 vWorldPos;
uniform float uIntensity;
uniform float uSharpness;
uniform float uChromaticSpread;
uniform float uIor;
uniform float uTransmission;
uniform vec3 uAttenuationColor;
uniform vec3 uSunDir;

// Analytic refractive caustic pattern via wave-interference convergence
float causticPattern(vec2 p, float sharp) {
  float a = sin(p.x * 5.2 + sin(p.y * 4.1) * 1.4) * cos(p.y * 5.6 + cos(p.x * 3.7) * 1.3);
  float b = sin((p.x - p.y) * 4.5 + cos((p.x + p.y) * 3.3) * 1.2);
  float ridge = 1.0 - abs(a * 0.65 + b * 0.35);
  return pow(clamp(ridge, 0.0, 1.0), sharp);
}

void main() {
  vec2 centered = (vUv - 0.5) * 2.0;
  float r = length(centered);
  if (r > 1.0) discard;

  // Radial lens-focusing ring + core bright spot for glass objects
  float focusRing = exp(-pow((r - 0.42) * 3.1, 2.0)) * 0.85 + exp(-r * r * 5.5) * 0.75;
  float edgeFade = 1.0 - smoothstep(0.68, 1.0, r);

  // Chromatic dispersion shift along sun projection
  vec2 sunShift = normalize(uSunDir.xz + vec2(0.0001)) * uChromaticSpread * 0.09 * (uIor - 1.0);
  float cR = causticPattern(centered * 1.9 + sunShift, uSharpness);
  float cG = causticPattern(centered * 1.9, uSharpness);
  float cB = causticPattern(centered * 1.9 - sunShift, uSharpness);

  vec3 rgb = vec3(cR, cG, cB) * uAttenuationColor;
  // Bright refractive core tint
  rgb = mix(rgb, vec3(cR * 1.15, cG * 1.05, cB * 1.25), 0.38);
  vec3 finalCol = rgb * focusRing * edgeFade * uIntensity * uTransmission;
  float alpha = clamp(max(finalCol.r, max(finalCol.g, finalCol.b)), 0.0, 0.95);
  if (alpha < 0.005) discard;
  gl_FragColor = vec4(finalCol, alpha);
}
`,os=`
attribute vec3 aHairTangent;
attribute vec2 aHairUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vWorldTangent;
varying vec2 vHairUv;

void main() {
  vHairUv = aHairUv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vWorldTangent = normalize(mat3(modelMatrix) * aHairTangent);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ss=`
precision highp float;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vWorldTangent;
varying vec2 vHairUv;

uniform vec3 uBaseColor;
uniform vec3 uTipColor;
uniform vec3 uSunDir;
uniform float uSunIntensity;
uniform float uPrimaryShift;
uniform float uSecondaryShift;
uniform float uRoughness;
uniform int uIsCardsMode;

float kajiyaSpec(vec3 T, vec3 V, vec3 L, float expPow) {
  vec3 H = normalize(L + V);
  float dotTH = clamp(dot(T, H), -1.0, 1.0);
  float sinTH = sqrt(max(0.0, 1.0 - dotTH * dotTH));
  float dirAtten = smoothstep(-1.0, 0.0, dotTH);
  return dirAtten * pow(sinTH, expPow);
}

void main() {
  // Low-tier cards mode uses deterministic procedural strand alphaTest (order-independent depth-write)
  if (uIsCardsMode == 1) {
    float strands = 0.5 + 0.5 * sin(vHairUv.x * 38.0 + sin(vHairUv.y * 8.0) * 1.4);
    float tipTaper = 1.0 - smoothstep(0.65, 1.0, vHairUv.y);
    float alpha = strands * (0.35 + 0.65 * tipTaper);
    if (alpha < 0.45) discard;
  }

  vec3 N = normalize(vWorldNormal);
  vec3 T = normalize(vWorldTangent);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(-uSunDir);

  // Micro-variation along width for strand separation
  float strandShift = (fract(sin(vHairUv.x * 127.1) * 43758.5453) - 0.5) * 0.14;
  vec3 T1 = normalize(T + N * (uPrimaryShift + strandShift));
  vec3 T2 = normalize(T + N * (uSecondaryShift + strandShift * 1.4));

  float exp1 = mix(140.0, 18.0, uRoughness);
  float exp2 = mix(56.0, 10.0, uRoughness);

  // Dual-lobe Kajiya-Kay specular (R primary white-tinted + TRT secondary colored)
  float spec1 = kajiyaSpec(T1, V, L, exp1);
  float spec2 = kajiyaSpec(T2, V, L, exp2);

  // Kajiya-Kay diffuse: sin(T, L) with soft wrap + root AO
  float sinTL = sqrt(max(0.0, 1.0 - pow(clamp(dot(T, L), -1.0, 1.0), 2.0)));
  float rootAo = mix(0.45, 1.0, smoothstep(0.0, 0.35, vHairUv.y));
  vec3 albedo = mix(uBaseColor, uTipColor, smoothstep(0.15, 0.95, vHairUv.y));

  // Ambient + diffuse + dual specular + subtle back-scatter rim
  float rim = pow(1.0 - max(0.0, dot(N, V)), 3.0) * max(0.0, dot(-V, L)) * 0.35;
  vec3 diffuse = albedo * (0.28 + 0.72 * sinTL) * rootAo;
  vec3 specCol = vec3(1.0, 0.96, 0.92) * spec1 * 0.65 + uTipColor * spec2 * 0.55;
  vec3 lit = (diffuse + specCol + uTipColor * rim) * max(0.4, uSunIntensity * 0.55);

  gl_FragColor = vec4(lit, 1.0);
}
`,cs=class{scene;causticMesh;causticMat;causticUniforms={uIntensity:{value:1.35},uSharpness:{value:3.4},uChromaticSpread:{value:.5},uIor:{value:1.5},uTransmission:{value:0},uAttenuationColor:{value:new B(`#b8e8ff`)},uSunDir:{value:new I(-.6,-.7,-.4)}};hairMat;hairUniforms={uBaseColor:{value:new B(`#3a2216`)},uTipColor:{value:new B(`#8c5634`)},uSunDir:{value:new I(-.6,-.7,-.4)},uSunIntensity:{value:2.4},uPrimaryShift:{value:-.1},uSecondaryShift:{value:.18},uRoughness:{value:.28},uIsCardsMode:{value:0}};hairMesh=null;hairGeomKey=``;lastDiag;constructor(e){this.scene=e;let t=new ni(3.1,3.1,1,1);t.rotateX(-Math.PI/2),this.causticMat=new V({vertexShader:is,fragmentShader:as,transparent:!0,depthWrite:!1,blending:2,uniforms:this.causticUniforms}),this.causticMesh=new R(t,this.causticMat),this.causticMesh.position.set(0,-.992,0),this.causticMesh.visible=!1,this.causticMesh.renderOrder=1,this.scene.add(this.causticMesh),this.hairMat=new V({vertexShader:os,fragmentShader:ss,side:2,transparent:!1,depthWrite:!0,uniforms:this.hairUniforms}),this.lastDiag={enabled:!1,transmissionMethod:`three-physical-transmission-dispersion-pass`,dispersionApplied:0,transmissiveObjectCount:0,causticsActive:!1,causticsMethod:`projected-analytic-caustic-map-approx`,hair:P(`high`,.6,`strands`,{enabled:!1,transmission:{dispersion:.45,thicknessScale:1.2,methodLabel:`three-physical-transmission-dispersion-pass`},caustics:{enabled:!1,intensity:1.35,sharpness:3.4,chromaticSpread:.5,methodLabel:`projected-analytic-caustic-map-approx`},hair:{enabled:!1,baseColorHex:`#3a2216`,tipColorHex:`#8c5634`,primaryShift:-.1,secondaryShift:.18,roughness:.28,authoredStrandCount:1200,segmentsPerStrand:6,guideCurveCount:24,shadingMethodLabel:`kajiya-kay-dual-lobe-anisotropic-approx`,shadowAndSortingDoc:``}})}}apply(e,t){let n=j(e),r=P(t.tier,t.hairStrandRatio,t.hairMode,n),i=0,a=null;for(let e of t.objects){let t=e.material;n.enabled&&t.transmission>.05?(i+=1,t.dispersion=n.transmission.dispersion,t.thickness<=0&&(t.thickness=.65*n.transmission.thicknessScale),a||={x:e.mesh.position.x,z:e.mesh.position.z,ior:t.ior,transmission:t.transmission,attenuationColor:t.attenuationColor}):t.dispersion=0}let o=n.enabled&&n.caustics.enabled&&a!==null;if(this.causticMesh.visible=o,o&&a){let e=-t.sunDirection[0],r=-t.sunDirection[2],i=Math.max(.35,-t.sunDirection[1]);this.causticMesh.position.set(a.x-e/i*.45,-.992,a.z-r/i*.45),this.causticUniforms.uIntensity.value=n.caustics.intensity,this.causticUniforms.uSharpness.value=n.caustics.sharpness,this.causticUniforms.uChromaticSpread.value=n.caustics.chromaticSpread,this.causticUniforms.uIor.value=a.ior,this.causticUniforms.uTransmission.value=a.transmission,this.causticUniforms.uAttenuationColor.value.copy(a.attenuationColor),this.causticUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2])}if(!r.active)this.hairMesh&&(this.hairMesh.visible=!1);else{let e=r.mode===`cards`,i=e?r.renderedCards:r.renderedStrands,a=`${r.mode}:${i}:${r.segmentsPerStrand}:${r.guideCurves}`;if(!this.hairMesh||this.hairGeomKey!==a){this.hairMesh&&(this.scene.remove(this.hairMesh),this.hairMesh.geometry.dispose());let t=function(e,t,n,r){let i=D(n,.855),a=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(r?4041:4049),o=(t+1)*2,s=t*2,c=new Float32Array(e*o*3),l=new Float32Array(e*o*3),u=new Float32Array(e*o*3),d=new Float32Array(e*o*2),f=new Uint32Array(e*s*3),p=new I,m=new I,h=new I,g=new I,_=new I(0,1,0),v=new I(0,-1,0),y=0,b=0;for(let n=0;n<e;n++){let e=i[n%i.length],o=a()*Math.PI*2,s=r?.04+a()*.08:a()*.16,x=new I(e.normal[0],e.normal[1],e.normal[2]),S=Math.abs(x.y)>.9?new I(1,0,0):_,C=new I().crossVectors(x,S).normalize(),w=new I().crossVectors(x,C).normalize(),ee=x.clone().addScaledVector(C,Math.cos(o)*s).addScaledVector(w,Math.sin(o)*s).normalize(),te=ee.clone().multiplyScalar(.855),ne=(e.length+.22)*(.85+a()*.35),T=r?.21:.026,re=r?.025:.032,E=e.curlPhase+a()*1.4,ie=a(),ae=[];for(let e=0;e<=t;e++){let n=e/t,r=te.clone().addScaledVector(ee,n*ne*.55).addScaledVector(v,n*n*ne*.85);r.length()<.865&&r.setLength(.865);let i=Math.sin(n*7+E)*re*n;r.addScaledVector(C,i),ae.push(r)}let oe=y;for(let e=0;e<=t;e++){let n=e/t;p.copy(ae[e]),e<t?(m.copy(ae[e+1]),h.subVectors(m,p).normalize()):h.subVectors(p,ae[e-1]).normalize(),g.crossVectors(h,ee),g.lengthSq()<1e-5&&g.set(1,0,0),g.normalize();let i=T*(1-n*.72),a=p.clone().normalize();for(let e=0;e<2;e++){let t=e===0?-1:1,o=y*3,s=y*2;c[o]=p.x+g.x*i*t,c[o+1]=p.y+g.y*i*t,c[o+2]=p.z+g.z*i*t,l[o]=a.x,l[o+1]=a.y,l[o+2]=a.z,u[o]=h.x,u[o+1]=h.y,u[o+2]=h.z,d[s]=r?e:ie,d[s+1]=n,y+=1}}for(let e=0;e<t;e++){let t=oe+e*2,n=t+2;f[b++]=t,f[b++]=n,f[b++]=t+1,f[b++]=t+1,f[b++]=n,f[b++]=n+1}}let x=new dr;return x.setAttribute(`position`,new sn(c,3)),x.setAttribute(`normal`,new sn(l,3)),x.setAttribute(`aHairTangent`,new sn(u,3)),x.setAttribute(`aHairUv`,new sn(d,2)),x.setIndex(new sn(f,1)),x.computeBoundingSphere(),x}(i,r.segmentsPerStrand,r.guideCurves,e);this.hairMesh=new R(t,this.hairMat),this.hairMesh.castShadow=!0,this.hairMesh.receiveShadow=!0,this.scene.add(this.hairMesh),this.hairGeomKey=a}this.hairMesh.visible=!0,this.hairMesh.position.set(t.hairAnchorPosition[0],t.hairAnchorPosition[1],t.hairAnchorPosition[2]),this.hairUniforms.uBaseColor.value.set(n.hair.baseColorHex),this.hairUniforms.uTipColor.value.set(n.hair.tipColorHex),this.hairUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),this.hairUniforms.uSunIntensity.value=t.sunIntensity,this.hairUniforms.uPrimaryShift.value=n.hair.primaryShift,this.hairUniforms.uSecondaryShift.value=n.hair.secondaryShift,this.hairUniforms.uRoughness.value=n.hair.roughness,this.hairUniforms.uIsCardsMode.value=+!!e}return this.lastDiag={enabled:n.enabled,transmissionMethod:n.transmission.methodLabel,dispersionApplied:n.enabled&&i>0?n.transmission.dispersion:0,transmissiveObjectCount:i,causticsActive:o,causticsMethod:n.caustics.methodLabel,hair:r},this.lastDiag}get diagnostics(){return this.lastDiag}dispose(){this.scene.remove(this.causticMesh),this.causticMesh.geometry.dispose(),this.causticMat.dispose(),this.hairMesh&&=(this.scene.remove(this.hairMesh),this.hairMesh.geometry.dispose(),null),this.hairMat.dispose()}},ls=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,us=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexelSize;
uniform float uThreshold;
uniform float uRadius;
uniform int uPrefilter;

vec3 prefilter(vec3 c) {
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float soft = clamp((luma - uThreshold) / max(0.05, luma + 0.0001), 0.0, 1.0);
  return c * soft;
}

void main() {
  vec2 d = uTexelSize * uRadius;
  vec3 c0 = texture2D(uTex, vUv).rgb;
  vec3 c1 = texture2D(uTex, vUv + vec2(-d.x, -d.y)).rgb;
  vec3 c2 = texture2D(uTex, vUv + vec2( d.x, -d.y)).rgb;
  vec3 c3 = texture2D(uTex, vUv + vec2(-d.x,  d.y)).rgb;
  vec3 c4 = texture2D(uTex, vUv + vec2( d.x,  d.y)).rgb;
  if (uPrefilter == 1) {
    c0 = prefilter(c0); c1 = prefilter(c1); c2 = prefilter(c2); c3 = prefilter(c3); c4 = prefilter(c4);
  }
  vec3 sum = c0 * 0.5 + (c1 + c2 + c3 + c4) * 0.125;
  gl_FragColor = vec4(sum, 1.0);
}
`,ds=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexelSize;
uniform float uRadius;

void main() {
  vec2 d = uTexelSize * uRadius;
  vec3 sum = vec3(0.0);
  sum += texture2D(uTex, vUv + vec2(-d.x * 2.0, 0.0)).rgb;
  sum += texture2D(uTex, vUv + vec2(-d.x,  d.y)).rgb * 2.0;
  sum += texture2D(uTex, vUv + vec2(0.0,   d.y * 2.0)).rgb;
  sum += texture2D(uTex, vUv + vec2( d.x,  d.y)).rgb * 2.0;
  sum += texture2D(uTex, vUv + vec2( d.x * 2.0, 0.0)).rgb;
  sum += texture2D(uTex, vUv + vec2( d.x, -d.y)).rgb * 2.0;
  sum += texture2D(uTex, vUv + vec2(0.0,  -d.y * 2.0)).rgb;
  sum += texture2D(uTex, vUv + vec2(-d.x, -d.y)).rgb * 2.0;
  gl_FragColor = vec4(sum / 12.0, 1.0);
}
`,ec=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uColor;
uniform sampler2D uDepth;
uniform vec2 uTexelSize;
uniform float uNear;
uniform float uFar;
uniform int uDofEnabled;
uniform float uFocusDistance;
uniform float uFocusRange;
uniform float uMaxBlur;
uniform int uMotionBlurEnabled;
uniform float uMotionBlurIntensity;
uniform int uMotionBlurSamples;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;

float linearizeDepth(float d) {
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / max(0.0001, uFar + uNear - z * (uFar - uNear));
}

void main() {
  vec4 base = texture2D(uColor, vUv);
  float rawD = texture2D(uDepth, vUv).r;
  vec3 col = base.rgb;

  // 1. Camera-reprojection velocity motion blur fallback
  if (uMotionBlurEnabled == 1 && uMotionBlurIntensity > 0.001) {
    vec4 ndc = vec4(vUv * 2.0 - 1.0, rawD * 2.0 - 1.0, 1.0);
    vec4 worldPos = uInvViewProj * ndc;
    worldPos /= max(0.0001, worldPos.w);
    vec4 prevClip = uPrevViewProj * worldPos;
    vec2 prevUv = (prevClip.xy / max(0.0001, prevClip.w)) * 0.5 + 0.5;
    vec2 vel = clamp((vUv - prevUv) * uMotionBlurIntensity, vec2(-0.06), vec2(0.06));
    if (length(vel) > 0.0004) {
      int taps = clamp(uMotionBlurSamples, 4, 16);
      vec3 acc = col;
      for (int i = 1; i < 16; i++) {
        if (i >= taps) break;
        float f = float(i) / float(taps - 1) - 0.5;
        acc += texture2D(uColor, clamp(vUv + vel * f, 0.001, 0.999)).rgb;
      }
      col = acc / float(taps);
    }
  }

  // 2. Depth Circle-of-Confusion Vogel-disc bokeh approximation
  if (uDofEnabled == 1 && uMaxBlur > 0.05 && rawD < 0.9999) {
    float linD = linearizeDepth(rawD);
    float coc = clamp(abs(linD - uFocusDistance) / max(0.2, uFocusRange), 0.0, 1.0) * uMaxBlur;
    if (coc > 0.35) {
      vec3 acc = col;
      float wSum = 1.0;
      const float GOLDEN = 2.39996323;
      for (int i = 0; i < 12; i++) {
        float r = sqrt((float(i) + 0.5) / 12.0) * coc;
        float a = float(i) * GOLDEN;
        vec2 off = vec2(cos(a), sin(a)) * r * uTexelSize;
        vec3 s = texture2D(uColor, clamp(vUv + off, 0.001, 0.999)).rgb;
        float w = 1.0 + dot(s, vec3(0.2126, 0.7152, 0.0722)) * 0.45; // bright bokeh weighting
        acc += s * w;
        wSum += w;
      }
      col = acc / wSum;
    }
  }

  gl_FragColor = vec4(col, 1.0);
}
`,tc=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uColor;
uniform sampler2D uBloom;
uniform sampler2D uTaaHistory;
uniform vec2 uTexelSize;
uniform int uBloomEnabled;
uniform float uBloomIntensity;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform int uVignetteEnabled;
uniform float uVignetteIntensity;
uniform int uGrainEnabled;
uniform float uGrainIntensity;
uniform int uCaEnabled;
uniform float uCaIntensity;
uniform int uAaMode; // 0=none, 1=fxaa, 2=smaa-approx, 3=taa-approx
uniform float uTime;
uniform int uTaaValid;

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

vec3 acesFilmic(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

vec3 sampleFxaa(vec2 uv) {
  vec3 cM = texture2D(uColor, uv).rgb;
  vec3 cNW = texture2D(uColor, uv + vec2(-1.0, -1.0) * uTexelSize).rgb;
  vec3 cNE = texture2D(uColor, uv + vec2( 1.0, -1.0) * uTexelSize).rgb;
  vec3 cSW = texture2D(uColor, uv + vec2(-1.0,  1.0) * uTexelSize).rgb;
  vec3 cSE = texture2D(uColor, uv + vec2( 1.0,  1.0) * uTexelSize).rgb;
  float lM = luma(cM), lNW = luma(cNW), lNE = luma(cNE), lSW = luma(cSW), lSE = luma(cSE);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return cM;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-4.0), vec2(4.0)) * uTexelSize;
  vec3 rgbA = 0.5 * (
    texture2D(uColor, uv + dir * (1.0 / 3.0 - 0.5)).rgb +
    texture2D(uColor, uv + dir * (2.0 / 3.0 - 0.5)).rgb
  );
  vec3 rgbB = rgbA * 0.5 + 0.25 * (
    texture2D(uColor, uv + dir * -0.5).rgb +
    texture2D(uColor, uv + dir *  0.5).rgb
  );
  float lB = luma(rgbB);
  return (lB < lMin || lB > lMax) ? rgbA : rgbB;
}

vec3 sampleSmaaApprox(vec2 uv) {
  vec3 c = texture2D(uColor, uv).rgb;
  vec3 l = texture2D(uColor, uv - vec2(uTexelSize.x, 0.0)).rgb;
  vec3 r = texture2D(uColor, uv + vec2(uTexelSize.x, 0.0)).rgb;
  vec3 u = texture2D(uColor, uv + vec2(0.0, uTexelSize.y)).rgb;
  vec3 d = texture2D(uColor, uv - vec2(0.0, uTexelSize.y)).rgb;
  float edgeH = abs(luma(l) - luma(r));
  float edgeV = abs(luma(u) - luma(d));
  float blend = smoothstep(0.06, 0.28, max(edgeH, edgeV)) * 0.5;
  vec3 smoothed = edgeH > edgeV ? 0.5 * (u + d) : 0.5 * (l + r);
  return mix(c, smoothed, blend);
}

void main() {
  // 1. AA + optional radial Chromatic Aberration
  vec3 col;
  if (uAaMode == 1) col = sampleFxaa(vUv);
  else if (uAaMode == 2) col = sampleSmaaApprox(vUv);
  else col = texture2D(uColor, vUv).rgb;

  if (uCaEnabled == 1 && uCaIntensity > 0.0001) {
    vec2 dir = (vUv - 0.5) * uCaIntensity;
    float r = texture2D(uColor, clamp(vUv + dir, 0.001, 0.999)).r;
    float b = texture2D(uColor, clamp(vUv - dir, 0.001, 0.999)).b;
    col = vec3(r, col.g, b);
  }

  // 2. Dual-filter Kawase Bloom add
  if (uBloomEnabled == 1 && uBloomIntensity > 0.001) {
    col += texture2D(uBloom, vUv).rgb * uBloomIntensity;
  }

  // 3. ACES Filmic Tonemap + Exposure / Contrast / Saturation
  col = acesFilmic(col * uExposure);
  col = clamp((col - 0.5) * uContrast + 0.5, 0.0, 1.0);
  float grey = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = clamp(mix(vec3(grey), col, uSaturation), 0.0, 1.0);

  // 4. Vignette
  if (uVignetteEnabled == 1 && uVignetteIntensity > 0.001) {
    float dist = length((vUv - 0.5) * vec2(1.35, 1.0));
    float vig = 1.0 - smoothstep(0.35, 1.05, dist) * uVignetteIntensity;
    col *= clamp(vig, 0.0, 1.0);
  }

  // 5. Film Grain
  if (uGrainEnabled == 1 && uGrainIntensity > 0.001) {
    float n = fract(sin(dot(gl_FragCoord.xy + vec2(uTime * 123.4, uTime * 71.7), vec2(12.9898, 78.233))) * 43758.5453);
    col = clamp(col + (n - 0.5) * uGrainIntensity, 0.0, 1.0);
  }

  // 6. Optional TAA EMA neighborhood-clamped blend
  if (uAaMode == 3 && uTaaValid == 1) {
    vec3 cL = texture2D(uColor, vUv - vec2(uTexelSize.x, 0.0)).rgb;
    vec3 cR = texture2D(uColor, vUv + vec2(uTexelSize.x, 0.0)).rgb;
    vec3 cU = texture2D(uColor, vUv + vec2(0.0, uTexelSize.y)).rgb;
    vec3 cD = texture2D(uColor, vUv - vec2(0.0, uTexelSize.y)).rgb;
    vec3 mn = min(col, min(min(cL, cR), min(cU, cD)));
    vec3 mx = max(col, max(max(cL, cR), max(cU, cD)));
    vec3 hist = clamp(texture2D(uTaaHistory, vUv).rgb, mn, mx);
    col = mix(hist, col, 0.25);
  }

  gl_FragColor = vec4(col, 1.0);
}
`,nc=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
void main() {
  gl_FragColor = texture2D(uTex, vUv);
}
`,de=class{renderer;orthoCam=new dn(-1,1,1,-1,0,1);quadGeo=new ni(2,2);bloomDownScene=new ln;bloomDownUniforms={uTex:{value:null},uTexelSize:{value:new nr(1/320,1/160)},uThreshold:{value:.72},uRadius:{value:1.8},uPrefilter:{value:1}};bloomDownMat;bloomUpScene=new ln;bloomUpUniforms={uTex:{value:null},uTexelSize:{value:new nr(1/160,1/80)},uRadius:{value:1.8}};bloomUpMat;dofScene=new ln;dofUniforms={uColor:{value:null},uDepth:{value:null},uTexelSize:{value:new nr(1/640,1/320)},uNear:{value:.1},uFar:{value:100},uDofEnabled:{value:0},uFocusDistance:{value:7.4},uFocusRange:{value:2.2},uMaxBlur:{value:5},uMotionBlurEnabled:{value:0},uMotionBlurIntensity:{value:.85},uMotionBlurSamples:{value:8},uInvViewProj:{value:new L},uPrevViewProj:{value:new L}};dofMat;finalScene=new ln;finalUniforms={uColor:{value:null},uBloom:{value:null},uTaaHistory:{value:null},uTexelSize:{value:new nr(1/640,1/320)},uBloomEnabled:{value:0},uBloomIntensity:{value:.65},uExposure:{value:1.08},uContrast:{value:1.08},uSaturation:{value:1.12},uVignetteEnabled:{value:0},uVignetteIntensity:{value:.38},uGrainEnabled:{value:0},uGrainIntensity:{value:.045},uCaEnabled:{value:0},uCaIntensity:{value:.0035},uAaMode:{value:0},uTime:{value:0},uTaaValid:{value:0}};finalMat;copyScene=new ln;copyUniforms={uTex:{value:null}};copyMat;sceneRT=null;dofRT=null;bloomHalfRT=null;bloomQuarterRT=null;taaHistoryRT=null;taaSwapRT=null;rtW=0;rtH=0;taaValid=!1;hasPrevVp=!1;prevVp=new L;curVp=new L;invVp=new L;timeSec=0;activeCfg=ne;activeBudget=T(`high`,`full`,ne);constructor(e){this.renderer=e,this.bloomDownMat=new V({vertexShader:ls,fragmentShader:us,depthTest:!1,depthWrite:!1,uniforms:this.bloomDownUniforms}),this.bloomDownScene.add(new R(this.quadGeo,this.bloomDownMat)),this.bloomUpMat=new V({vertexShader:ls,fragmentShader:ds,depthTest:!1,depthWrite:!1,uniforms:this.bloomUpUniforms}),this.bloomUpScene.add(new R(this.quadGeo,this.bloomUpMat)),this.dofMat=new V({vertexShader:ls,fragmentShader:ec,depthTest:!1,depthWrite:!1,uniforms:this.dofUniforms}),this.dofScene.add(new R(this.quadGeo,this.dofMat)),this.finalMat=new V({vertexShader:ls,fragmentShader:tc,depthTest:!1,depthWrite:!1,uniforms:this.finalUniforms}),this.finalScene.add(new R(this.quadGeo,this.finalMat)),this.copyMat=new V({vertexShader:ls,fragmentShader:nc,depthTest:!1,depthWrite:!1,uniforms:this.copyUniforms}),this.copyScene.add(new R(this.quadGeo,this.copyMat))}ensureTargets(e,t){let n=Math.max(64,Math.round(e)),r=Math.max(64,Math.round(t));if(this.sceneRT&&this.rtW===n&&this.rtH===r)return;this.sceneRT?.depthTexture?.dispose(),this.sceneRT?.dispose(),this.dofRT?.dispose(),this.bloomHalfRT?.dispose(),this.bloomQuarterRT?.dispose(),this.taaHistoryRT?.dispose(),this.taaSwapRT?.dispose();let i={minFilter:F,magFilter:F,format:z,depthBuffer:!1,stencilBuffer:!1},a=new ei(n,r);a.type=si,this.sceneRT=new er(n,r,{...i,depthBuffer:!0,depthTexture:a}),this.dofRT=new er(n,r,i),this.bloomHalfRT=new er(Math.max(32,Math.floor(n/2)),Math.max(32,Math.floor(r/2)),i),this.bloomQuarterRT=new er(Math.max(16,Math.floor(n/4)),Math.max(16,Math.floor(r/4)),i),this.taaHistoryRT=new er(n,r,i),this.taaSwapRT=new er(n,r,i),this.rtW=n,this.rtH=r,this.taaValid=!1}setTime(e){this.timeSec=Number.isFinite(e)?e:0}applyConfig(e,t){return this.activeCfg=x(e),this.activeBudget=T(t.tier,t.postChain,this.activeCfg),this.diagnostics}render(e,t,n){if(!this.activeCfg.enabled||!this.activeBudget.active){this.renderer.render(e,t),n?.(),this.hasPrevVp=!1,this.taaValid=!1;return}let r=new nr;if(this.renderer.getDrawingBufferSize(r),this.ensureTargets(r.x,r.y),!this.sceneRT||!this.dofRT||!this.bloomHalfRT||!this.bloomQuarterRT||!this.taaHistoryRT||!this.taaSwapRT){this.renderer.render(e,t),n?.();return}let i=this.activeCfg,a=this.activeBudget,o=this.renderer.getRenderTarget(),s=this.renderer.autoClear,c=this.renderer.toneMapping;t.updateMatrixWorld(),this.curVp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.invVp.copy(this.curVp).invert(),this.hasPrevVp||=(this.prevVp.copy(this.curVp),!0),this.renderer.toneMapping=0,this.renderer.setRenderTarget(this.sceneRT),this.renderer.autoClear=!0,this.renderer.clear(),this.renderer.render(e,t),n?.();let l=this.sceneRT.texture;(a.dofActive||a.motionBlurActive)&&(this.dofUniforms.uColor.value=this.sceneRT.texture,this.dofUniforms.uDepth.value=this.sceneRT.depthTexture,this.dofUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.dofUniforms.uNear.value=t.near,this.dofUniforms.uFar.value=t.far,this.dofUniforms.uDofEnabled.value=+!!a.dofActive,this.dofUniforms.uFocusDistance.value=i.dof.focusDistance,this.dofUniforms.uFocusRange.value=i.dof.focusRange,this.dofUniforms.uMaxBlur.value=i.dof.maxBlur,this.dofUniforms.uMotionBlurEnabled.value=+!!a.motionBlurActive,this.dofUniforms.uMotionBlurIntensity.value=i.motionBlur.intensity,this.dofUniforms.uMotionBlurSamples.value=i.motionBlur.samples,this.dofUniforms.uInvViewProj.value.copy(this.invVp),this.dofUniforms.uPrevViewProj.value.copy(this.prevVp),this.renderer.setRenderTarget(this.dofRT),this.renderer.render(this.dofScene,this.orthoCam),l=this.dofRT.texture),a.bloomActive&&(this.bloomDownUniforms.uTex.value=l,this.bloomDownUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.bloomDownUniforms.uThreshold.value=i.bloom.threshold,this.bloomDownUniforms.uRadius.value=i.bloom.radius,this.bloomDownUniforms.uPrefilter.value=1,this.renderer.setRenderTarget(this.bloomHalfRT),this.renderer.render(this.bloomDownScene,this.orthoCam),this.bloomDownUniforms.uTex.value=this.bloomHalfRT.texture,this.bloomDownUniforms.uTexelSize.value.set(1/this.bloomHalfRT.width,1/this.bloomHalfRT.height),this.bloomDownUniforms.uPrefilter.value=0,this.renderer.setRenderTarget(this.bloomQuarterRT),this.renderer.render(this.bloomDownScene,this.orthoCam),this.bloomUpUniforms.uTex.value=this.bloomQuarterRT.texture,this.bloomUpUniforms.uTexelSize.value.set(1/this.bloomQuarterRT.width,1/this.bloomQuarterRT.height),this.bloomUpUniforms.uRadius.value=i.bloom.radius,this.renderer.setRenderTarget(this.bloomHalfRT),this.renderer.render(this.bloomUpScene,this.orthoCam));let u=a.effectiveAaMode===`fxaa`?1:a.effectiveAaMode===`smaa`?2:a.effectiveAaMode===`taa`?3:0;if(this.finalUniforms.uColor.value=l,this.finalUniforms.uBloom.value=this.bloomHalfRT.texture,this.finalUniforms.uTaaHistory.value=this.taaHistoryRT.texture,this.finalUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.finalUniforms.uBloomEnabled.value=+!!a.bloomActive,this.finalUniforms.uBloomIntensity.value=i.bloom.intensity,this.finalUniforms.uExposure.value=i.grade.exposure,this.finalUniforms.uContrast.value=i.grade.contrast,this.finalUniforms.uSaturation.value=i.grade.saturation,this.finalUniforms.uVignetteEnabled.value=+!!a.vignetteActive,this.finalUniforms.uVignetteIntensity.value=i.lens.vignetteIntensity,this.finalUniforms.uGrainEnabled.value=+!!a.grainActive,this.finalUniforms.uGrainIntensity.value=i.lens.grainIntensity,this.finalUniforms.uCaEnabled.value=+!!a.chromaticAberrationActive,this.finalUniforms.uCaIntensity.value=i.lens.chromaticAberrationIntensity,this.finalUniforms.uAaMode.value=u,this.finalUniforms.uTime.value=this.timeSec,this.finalUniforms.uTaaValid.value=+!!this.taaValid,u===3){this.renderer.setRenderTarget(this.taaSwapRT),this.renderer.render(this.finalScene,this.orthoCam);let e=this.taaHistoryRT;this.taaHistoryRT=this.taaSwapRT,this.taaSwapRT=e,this.taaValid=!0,this.copyUniforms.uTex.value=this.taaHistoryRT.texture,this.renderer.setRenderTarget(o),this.renderer.render(this.copyScene,this.orthoCam)}else this.renderer.setRenderTarget(o),this.renderer.render(this.finalScene,this.orthoCam),this.taaValid=!1;this.prevVp.copy(this.curVp),this.renderer.toneMapping=c,this.renderer.autoClear=s}get diagnostics(){return{enabled:this.activeCfg.enabled,budget:this.activeBudget,aaLabel:te[this.activeBudget.effectiveAaMode],labels:{bloom:this.activeCfg.bloom.methodLabel,dof:this.activeCfg.dof.methodLabel,motionBlur:this.activeCfg.motionBlur.methodLabel,tonemap:this.activeCfg.grade.tonemapLabel},bufferSize:{width:this.rtW,height:this.rtH}}}dispose(){this.sceneRT?.depthTexture?.dispose(),this.sceneRT?.dispose(),this.dofRT?.dispose(),this.bloomHalfRT?.dispose(),this.bloomQuarterRT?.dispose(),this.taaHistoryRT?.dispose(),this.taaSwapRT?.dispose(),this.quadGeo.dispose(),this.bloomDownMat.dispose(),this.bloomUpMat.dispose(),this.dofMat.dispose(),this.finalMat.dispose(),this.copyMat.dispose()}},ic=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ac=`
varying vec3 vWorldNormal;
void main() {
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,oc=`
varying vec3 vWorldNormal;
void main() {
  vec3 n = normalize(vWorldNormal) * 0.5 + 0.5;
  gl_FragColor = vec4(n, 1.0);
}
`,sc=`
varying float vViewZ;
void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewZ = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,cc=`
uniform float uNear;
uniform float uFar;
varying float vViewZ;
void main() {
  float d = clamp((vViewZ - uNear) / max(0.001, uFar - uNear), 0.0, 1.0);
  gl_FragColor = vec4(vec3(d), 1.0);
}
`,lc=`
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,H=`
uniform vec3 uColor;
uniform float uMetalness;
uniform vec3 uKeyDir;
varying vec3 vWorldNormal;
void main() {
  vec3 n = normalize(vWorldNormal);
  float ndl = max(dot(n, normalize(uKeyDir)), 0.0);
  float hemi = 0.25 + 0.20 * (n.y * 0.5 + 0.5);
  vec3 diffAlbedo = uColor * (1.0 - uMetalness);
  vec3 col = diffAlbedo * (ndl * 0.95 + hemi);
  gl_FragColor = vec4(col, 1.0);
}
`,uc=`
uniform vec3 uColor;
uniform float uMetalness;
uniform float uRoughness;
uniform vec3 uKeyDir;
uniform vec3 uCamPos;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vec3 n = normalize(vWorldNormal);
  vec3 l = normalize(uKeyDir);
  vec3 v = normalize(uCamPos - vWorldPos);
  vec3 h = normalize(l + v);
  float ndh = max(dot(n, h), 0.0);
  float ndv = max(dot(n, v), 0.0);
  float r = clamp(uRoughness, 0.06, 1.0);
  float power = mix(128.0, 8.0, r * r);
  float spec = pow(ndh, power) * mix(1.4, 0.18, r);
  vec3 f0 = mix(vec3(0.04), uColor, uMetalness);
  vec3 fresnel = f0 + (1.0 - f0) * pow(1.0 - ndv, 5.0);
  vec3 envSpec = fresnel * (0.18 + 0.22 * max(n.y, 0.0)) * (1.0 - r * 0.65);
  gl_FragColor = vec4(fresnel * spec + envSpec, 1.0);
}
`,dc=`
uniform vec3 uEmissive;
void main() {
  gl_FragColor = vec4(uEmissive, 1.0);
}
`,el=`
uniform vec3 uIdColor;
void main() {
  gl_FragColor = vec4(uIdColor, 1.0);
}
`,tl=`
uniform sampler2D uDepthTex;
uniform sampler2D uNormalTex;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uStrength;
varying vec2 vUv;

void main() {
  float centerDepth = texture2D(uDepthTex, vUv).r;
  if (centerDepth >= 0.995) {
    gl_FragColor = vec4(1.0);
    return;
  }
  vec3 centerNormal = texture2D(uNormalTex, vUv).xyz * 2.0 - 1.0;
  float occ = 0.0;
  float radiusPx = max(2.0, uRadius * 18.0);
  for (int i = 0; i < 12; i++) {
    float fi = float(i);
    float angle = fi * 2.39996323;
    float dist = sqrt((fi + 0.5) / 12.0) * radiusPx;
    vec2 offset = vec2(cos(angle), sin(angle)) * dist * uTexel;
    vec2 sampleUv = clamp(vUv + offset, vec2(0.001), vec2(0.999));
    float sampleDepth = texture2D(uDepthTex, sampleUv).r;
    vec3 sampleNormal = texture2D(uNormalTex, sampleUv).xyz * 2.0 - 1.0;
    float dz = centerDepth - sampleDepth;
    float rangeCheck = smoothstep(0.18, 0.0, abs(dz));
    float normalDiff = 1.0 - clamp(dot(normalize(centerNormal), normalize(sampleNormal)), 0.0, 1.0);
    if (dz > 0.003) {
      occ += rangeCheck * (0.65 + 0.35 * normalDiff);
    }
  }
  float ao = clamp(1.0 - (occ / 12.0) * uStrength * 2.2, 0.08, 1.0);
  gl_FragColor = vec4(vec3(ao), 1.0);
}
`,nl=`
uniform sampler2D uDiffuseTex;
uniform sampler2D uSpecularTex;
uniform sampler2D uAoTex;
uniform sampler2D uEmissionTex;
uniform float uAoWeight;
uniform float uSpecWeight;
uniform float uEmissWeight;
varying vec2 vUv;

void main() {
  vec3 diff = texture2D(uDiffuseTex, vUv).rgb;
  vec3 spec = texture2D(uSpecularTex, vUv).rgb;
  float ao = texture2D(uAoTex, vUv).r;
  vec3 emiss = texture2D(uEmissionTex, vUv).rgb;
  float aoFactor = mix(1.0, ao, clamp(uAoWeight, 0.0, 1.5));
  vec3 col = max(vec3(0.0), diff * aoFactor + spec * uSpecWeight + emiss * uEmissWeight);
  gl_FragColor = vec4(col, 1.0);
}
`,rl=`
uniform sampler2D uTex;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(uTex, vUv);
}
`,il=class{renderer;config={...w};targets=new Map;width=1;height=1;quadScene=new ln;quadCam=new dn(-1,1,1,-1,0,1);quadMesh;normalMat;depthMat;depthUniforms;aoMat;aoUniforms;compMat;compUniforms;blitMat;blitUniforms;constructor(e){this.renderer=e,this.quadMesh=new R(new ni(2,2)),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh),this.normalMat=new V({vertexShader:ac,fragmentShader:oc}),this.depthUniforms={uNear:{value:this.config.depthNear},uFar:{value:this.config.depthFar}},this.depthMat=new V({uniforms:this.depthUniforms,vertexShader:sc,fragmentShader:cc}),this.aoUniforms={uDepthTex:{value:null},uNormalTex:{value:null},uTexel:{value:new nr(1/512,1/256)},uRadius:{value:this.config.aoRadius},uStrength:{value:this.config.aoStrength}},this.aoMat=new V({uniforms:this.aoUniforms,vertexShader:ic,fragmentShader:tl,depthTest:!1,depthWrite:!1}),this.compUniforms={uDiffuseTex:{value:null},uSpecularTex:{value:null},uAoTex:{value:null},uEmissionTex:{value:null},uAoWeight:{value:this.config.compositorAoWeight},uSpecWeight:{value:this.config.compositorSpecularWeight},uEmissWeight:{value:this.config.compositorEmissionWeight}},this.compMat=new V({uniforms:this.compUniforms,vertexShader:ic,fragmentShader:nl,depthTest:!1,depthWrite:!1}),this.blitUniforms={uTex:{value:null}},this.blitMat=new V({uniforms:this.blitUniforms,vertexShader:ic,fragmentShader:rl,depthTest:!1,depthWrite:!1})}getConfig(){return{...this.config}}applyConfig(e){return this.config=ue({...this.config,...e}),this.depthUniforms.uNear.value=this.config.depthNear,this.depthUniforms.uFar.value=this.config.depthFar,this.aoUniforms.uRadius.value=this.config.aoRadius,this.aoUniforms.uStrength.value=this.config.aoStrength,this.compUniforms.uAoWeight.value=this.config.compositorAoWeight,this.compUniforms.uSpecWeight.value=this.config.compositorSpecularWeight,this.compUniforms.uEmissWeight.value=this.config.compositorEmissionWeight,this.getConfig()}ensureTargets(e,t){let n=Math.max(1,Math.floor(e)),r=Math.max(1,Math.floor(t));if(n===this.width&&r===this.height&&this.targets.size===ot.length+1)return;this.width=n,this.height=r;for(let e of this.targets.values())e.dispose();this.targets.clear();let i=[...ot,`composited`];for(let e of i){let t=new er(n,r,{minFilter:F,magFilter:F,format:z,type:un,depthBuffer:!0});this.targets.set(e,t)}this.aoUniforms.uTexel.value.set(1/n,1/r)}findKeyLightDirection(e){let t=new I(3,5,4);return e.traverse(e=>{e instanceof ur&&e.visible&&t.copy(e.position)}),t.lengthSq()>1e-6?t.normalize():new I(.5,.8,.4).normalize()}extractMaterialParams(e){let t=Array.isArray(e)?e[0]:e,n=new B(.65,.72,.82),r=new B(0,0,0),i=0,a=.5;if(t&&`color`in t&&t.color instanceof B&&n.copy(t.color),t&&`emissive`in t&&t.emissive instanceof B){r.copy(t.emissive);let e=t.emissiveIntensity;typeof e==`number`&&r.multiplyScalar(e)}return t&&`metalness`in t&&typeof t.metalness==`number`&&(i=t.metalness),t&&`roughness`in t&&typeof t.roughness==`number`&&(a=t.roughness),{color:n,emissive:r,metalness:i,roughness:a}}captureAllPasses(e,t){let n=new nr;this.renderer.getDrawingBufferSize(n);let r=Math.max(64,Math.floor(n.x)),i=Math.max(64,Math.floor(n.y));this.ensureTargets(r,i);let a=this.renderer.getRenderTarget(),o=e.overrideMaterial,s=new B;this.renderer.getClearColor(s);let c=this.renderer.getClearAlpha(),l=this.findKeyLightDirection(e),u=new I;t.getWorldPosition(u);let d=this.targets.get(`beauty`);this.renderer.setRenderTarget(d),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);let f=this.targets.get(`normal`);e.overrideMaterial=this.normalMat,this.renderer.setRenderTarget(f),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);let p=this.targets.get(`depth`);e.overrideMaterial=this.depthMat,this.renderer.setRenderTarget(p),this.renderer.setClearColor(0xffffff,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t),e.overrideMaterial=null;let m=[],h=1;e.traverse(e=>{e instanceof R&&e.visible&&m.push({mesh:e,origMat:e.material,id:h++})});let g=[],v=(n,r,i)=>{for(let e of m){let t=i(this.extractMaterialParams(e.origMat),e.id);g.push(t),e.mesh.material=t}let a=this.targets.get(n);this.renderer.setRenderTarget(a),this.renderer.setClearColor(r,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);for(let e of m)e.mesh.material=e.origMat};v(`diffuse`,724500,e=>new V({uniforms:{uColor:{value:e.color},uMetalness:{value:e.metalness},uKeyDir:{value:l}},vertexShader:lc,fragmentShader:H})),v(`specular`,0,e=>new V({uniforms:{uColor:{value:e.color},uMetalness:{value:e.metalness},uRoughness:{value:e.roughness},uKeyDir:{value:l},uCamPos:{value:u}},vertexShader:lc,fragmentShader:uc})),v(`emission`,0,e=>new V({uniforms:{uEmissive:{value:e.emissive}},vertexShader:ac,fragmentShader:dc})),v(`objectId`,987672,(e,t)=>{let[n,r,i]=_(t);return new V({uniforms:{uIdColor:{value:new B(n,r,i)}},vertexShader:ac,fragmentShader:el})});for(let e of g)e.dispose();let y=this.targets.get(`ao`);this.aoUniforms.uDepthTex.value=p.texture,this.aoUniforms.uNormalTex.value=f.texture,this.quadMesh.material=this.aoMat,this.renderer.setRenderTarget(y),this.renderer.clear(!0,!0,!0),this.renderer.render(this.quadScene,this.quadCam);let b=this.targets.get(`composited`);this.compUniforms.uDiffuseTex.value=this.targets.get(`diffuse`).texture,this.compUniforms.uSpecularTex.value=this.targets.get(`specular`).texture,this.compUniforms.uAoTex.value=y.texture,this.compUniforms.uEmissionTex.value=this.targets.get(`emission`).texture,this.quadMesh.material=this.compMat,this.renderer.setRenderTarget(b),this.renderer.clear(!0,!0,!0),this.renderer.render(this.quadScene,this.quadCam),e.overrideMaterial=o,this.renderer.setClearColor(s,c),this.renderer.setRenderTarget(a);let x={},S=this.readPassRGBA(`beauty`),C=this.readPassRGBA(`composited`),w=0,ee=S.length/4;for(let e=0;e<S.length;e+=4)w+=(Math.abs((S[e]??0)-(C[e]??0))+Math.abs((S[e+1]??0)-(C[e+1]??0))+Math.abs((S[e+2]??0)-(C[e+2]??0)))/3;let te=[...ot,`composited`];for(let e of te){let t=e===`beauty`?S:e===`composited`?C:this.readPassRGBA(e),n=0;for(let e=0;e<t.length;e+=4)n+=.2126*(t[e]??0)+.7152*(t[e+1]??0)+.0722*(t[e+2]??0);x[e]=Number((n/Math.max(1,ee)).toFixed(2))}return{width:r,height:i,passesCaptured:[...ot],compositorVsBeautyMeanAbs:Number((w/Math.max(1,ee)).toFixed(2)),passMeanLuma:x}}displayActivePassToScreen(){let e=this.targets.get(this.config.activePass);e&&(this.blitUniforms.uTex.value=e.texture,this.quadMesh.material=this.blitMat,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCam))}readPassRGBA(e){let t=this.targets.get(e);if(!t)return new Uint8Array;let n=new Uint8Array(this.width*this.height*4);return this.renderer.readRenderTargetPixels(t,0,0,this.width,this.height,n),n}rgbaToCanvas(e,t,n){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createImageData(t,n);for(let r=0;r<n;r++){let i=(n-1-r)*t*4,o=r*t*4;a.data.set(e.subarray(i,i+t*4),o)}return i.putImageData(a,0,0),r}exportPassPNG(e){let t=this.readPassRGBA(e);return t.length===0?``:this.rgbaToCanvas(t,this.width,this.height).toDataURL(`image/png`)}renderContactSheetPNG(){let e=Math.max(120,Math.round(this.height/Math.max(1,this.width)*280)),t=e+22+24,n=document.createElement(`canvas`);n.width=1180,n.height=38+2*(e+22+12)+t;let r=n.getContext(`2d`);r.fillStyle=`#0d1117`,r.fillRect(0,0,n.width,n.height),r.fillStyle=`#e6edf3`,r.font=`bold 15px system-ui, -apple-system, sans-serif`,r.fillText(`Han Engine Phase R6 — AOV Contact Sheet (${ot.length} Passes + Compositor Reconstruction)`,12,25),ot.forEach((t,n)=>{let i=n%4,a=Math.floor(n/4),o=12+i*292,s=38+a*(e+22+12),c=this.readPassRGBA(t),l=this.rgbaToCanvas(c,this.width,this.height);r.drawImage(l,o,s,280,e),r.strokeStyle=`#30363d`,r.strokeRect(o,s,280,e),r.fillStyle=`#c9d1d9`,r.font=`12px monospace`,r.fillText(g[t],o+4,s+e+15)});let i=38+2*(e+22+12)+12,a=this.readPassRGBA(`composited`),o=this.readPassRGBA(`beauty`),s=this.rgbaToCanvas(a,this.width,this.height),c=this.rgbaToCanvas(o,this.width,this.height);return r.drawImage(c,12,i,280,e),r.strokeStyle=`#58a6ff`,r.strokeRect(12,i,280,e),r.fillStyle=`#79c0ff`,r.font=`12px monospace`,r.fillText(`Reference: Beauty (Direct)`,16,i+e+15),r.drawImage(s,304,i,280,e),r.strokeStyle=`#3fb950`,r.strokeRect(304,i,280,e),r.fillStyle=`#56d364`,r.fillText(g.composited,308,i+e+15),n.toDataURL(`image/png`)}dispose(){for(let e of this.targets.values())e.dispose();this.targets.clear(),this.quadMesh.geometry.dispose(),this.normalMat.dispose(),this.depthMat.dispose(),this.aoMat.dispose(),this.compMat.dispose(),this.blitMat.dispose()}};function U(e,t,n){return{x:e,y:t,z:n}}function W(e,t){return{x:e.x+t.x,y:e.y+t.y,z:e.z+t.z}}function al(e,t){return{x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}}function G(e,t){return{x:e.x*t,y:e.y*t,z:e.z*t}}function ol(e,t){return{x:e.x*t.x,y:e.y*t.y,z:e.z*t.z}}function sl(e,t){return e.x*t.x+e.y*t.y+e.z*t.z}function cl(e,t){return{x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}}function ll(e){let t=Math.sqrt(sl(e,e))||1;return{x:e.x/t,y:e.y/t,z:e.z/t}}function ul(e){return Math.min(1,Math.max(0,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)))}function dl(e,t,n={}){let r=y({...v,...n,enabled:!0}),i=b({resolvedTier:e,render:{pathTraceSamples:t}},r),a=r.width,o=r.height,s=a*o,c=performance.now(),l=[{center:U(.4,3.6,.5),radius:.85,albedo:U(1,1,1),emissive:U(11.5,10.6,9.2),roughness:1,ior:1,kind:`emissive`},{center:U(-3.2,2.2,1.5),radius:.55,albedo:U(1,1,1),emissive:U(4.5,6.2,9),roughness:1,ior:1,kind:`emissive`},{center:U(0,.85,0),radius:.85,albedo:U(.95,.99,1),emissive:U(0,0,0),roughness:.03,ior:1.52,kind:`glass`},{center:U(-1.55,.62,-.35),radius:.62,albedo:U(.92,.66,.36),emissive:U(0,0,0),roughness:.18,ior:1.5,kind:`metal`},{center:U(1.5,.58,-.2),radius:.58,albedo:U(.84,.28,.22),emissive:U(0,0,0),roughness:.85,ior:1.5,kind:`diffuse`}],u=U(0,1.55,4.15),d=ll(al(U(0,.72,0),u)),f=ll(cl(d,U(0,1,0))),p=cl(f,d),m=Math.tan(40*Math.PI/180*.5),h=a/o*m,g=new Float64Array(s),_=new Float64Array(s),x=new Float64Array(s),C=new Float32Array(s*3),w=new Float32Array(s*3),te=new Float32Array(s),ne=new ee(s),T=[],re=new Set([1,2,4,8,16,32,64,128,256,512,1024,i.targetSamples]),E=0x9e3779b9,ie=()=>(E^=E<<13,E^=E>>>17,((E^=E<<5)>>>0&0x7fffffff)/0x80000000),ae=()=>{let e=ie()*2-1,t=ie()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return U(n*Math.cos(t),n*Math.sin(t),e)},oe=(e,t)=>{let n=1e9,r=null,i=!1;if(t.y<-1e-5){let r=-e.y/t.y;r>1e-4&&r<n&&(n=r,i=!0)}for(let a=0;a<l.length;a++){let o=l[a],s=al(e,o.center),c=sl(s,t),u=sl(s,s)-o.radius*o.radius,d=c*c-u;if(d>0){let e=Math.sqrt(d),t=-c-e;t<=1e-4&&(t=-c+e),t>1e-4&&t<n&&(n=t,r=o,i=!1)}}if(i){let r=W(e,G(t,n)),i=Math.floor(r.x*1.25)+Math.floor(r.z*1.25)&1?U(.24,.27,.32):U(.72,.74,.77);return{t:n,p:r,n:U(0,1,0),frontFace:!0,albedo:i,emissive:U(0,0,0),roughness:.72,ior:1.5,kind:`diffuse`}}if(r){let i=W(e,G(t,n)),a=G(al(i,r.center),1/r.radius),o=sl(t,a)<0,s=o?a:G(a,-1);return{t:n,p:i,n:s,frontFace:o,albedo:r.albedo,emissive:r.emissive,roughness:r.roughness,ior:r.ior,kind:r.kind}}return null};for(let e=1;e<=i.targetSamples;e++){for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=t*a+n,s=(n+ie())/a*2-1,c=1-(t+ie())/o*2,l=u,v=ll(W(W(d,G(f,s*h)),G(p,c*m))),y=U(1,1,1),b=U(0,0,0);for(let t=0;t<i.maxBounces;t++){let n=oe(l,v);if(!n){let e=Math.max(0,Math.min(1,v.y*.5+.5)),t=W(G(U(.14,.17,.23),1-e),G(U(.32,.44,.62),e));b=W(b,ol(y,t));break}if(t===0&&e===1&&(C[r*3]=n.n.x,C[r*3+1]=n.n.y,C[r*3+2]=n.n.z,w[r*3]=n.albedo.x,w[r*3+1]=n.albedo.y,w[r*3+2]=n.albedo.z),n.kind===`emissive`){b=W(b,ol(y,n.emissive));break}if(n.kind===`diffuse`){y=ol(y,n.albedo);let e=W(n.n,ae());v=sl(e,e)>1e-6?ll(e):n.n,l=W(n.p,G(n.n,.001))}else if(n.kind===`metal`){if(v=ll(W(al(v,G(n.n,2*sl(v,n.n))),G(ae(),n.roughness))),sl(v,n.n)<=0)break;y=ol(y,n.albedo),l=W(n.p,G(n.n,.001))}else{let e=n.frontFace?1/n.ior:n.ior,t=Math.min(1,sl(G(v,-1),n.n)),r=Math.sqrt(Math.max(0,1-t*t)),i=((1-e)/(1+e))**2,a=i+(1-i)*(1-t)**5;if(e*r>1||a>ie())v=ll(al(v,G(n.n,2*sl(v,n.n)))),l=W(n.p,G(n.n,.001));else{let r=G(W(v,G(n.n,t)),e);v=ll(W(r,G(n.n,-Math.sqrt(Math.abs(1-sl(r,r)))))),l=W(n.p,G(n.n,-.001))}y=ol(y,n.albedo)}}let S=Math.min(12,b.x),ee=Math.min(12,b.y),ne=Math.min(12,b.z);g[r]=(g[r]??0)+S,_[r]=(_[r]??0)+ee,x[r]=(x[r]??0)+ne,te[r]=.2126*S+.7152*ee+.0722*ne}let t=ne.addFrameLuminance(te);re.has(e)&&T.push({samples:e,meanVariance:Number(t.meanVariance.toFixed(6)),rmsDelta:Number(t.rmsDelta.toFixed(6)),elapsedMs:Number((performance.now()-c).toFixed(1))})}let D=new Float32Array(s*3),O=1/i.targetSamples;for(let e=0;e<s;e++)D[e*3]=(g[e]??0)*O,D[e*3+1]=(_[e]??0)*O,D[e*3+2]=(x[e]??0)*O;let se=new Float32Array(D);if(i.denoiseAllowed&&r.denoiseStrength>.01){let e=.35*r.denoiseStrength+.08;for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=t*a+n,i=D[r*3]??0,s=D[r*3+1]??0,c=D[r*3+2]??0,l=C[r*3]??0,u=C[r*3+1]??0,d=C[r*3+2]??0,f=w[r*3]??0,p=w[r*3+1]??0,m=w[r*3+2]??0,h=0,g=0,_=0,v=0;for(let r=-2;r<=2;r++){let y=Math.min(o-1,Math.max(0,t+r));for(let t=-2;t<=2;t++){let o=Math.min(a-1,Math.max(0,n+t)),b=y*a+o,x=D[b*3]??0,S=D[b*3+1]??0,ee=D[b*3+2]??0,te=(i-x)**2+(s-S)**2+(c-ee)**2,ne=(l-(C[b*3]??0))**2+(u-(C[b*3+1]??0))**2+(d-(C[b*3+2]??0))**2,T=(f-(w[b*3]??0))**2+(p-(w[b*3+1]??0))**2+(m-(w[b*3+2]??0))**2,re=t*t+r*r,E=Math.exp(-re/(3.2*1.6)-te/(2*e*e)-ne/(.7*.35)-T/.125);h+=x*E,g+=S*E,_+=ee*E,v+=E}}let y=1/Math.max(1e-6,v);se[r*3]=h*y,se[r*3+1]=g*y,se[r*3+2]=_*y}}let ce=Number((performance.now()-c).toFixed(1)),le=T[T.length-1],k=e=>{let t=document.createElement(`canvas`);t.width=a,t.height=o;let n=t.getContext(`2d`),r=n.createImageData(a,o);for(let t=0;t<s;t++){let n=ul(e[t*3]??0)**(1/2.2),i=ul(e[t*3+1]??0)**(1/2.2),a=ul(e[t*3+2]??0)**(1/2.2);r.data[t*4]=Math.round(n*255),r.data[t*4+1]=Math.round(i*255),r.data[t*4+2]=Math.round(a*255),r.data[t*4+3]=255}return n.putImageData(r,0,0),t},A=k(D),j=k(se),M=document.createElement(`canvas`);M.width=a*2+36,M.height=44+o+28;let N=M.getContext(`2d`);return N.fillStyle=`#0d1117`,N.fillRect(0,0,M.width,M.height),N.fillStyle=`#e6edf3`,N.font=`bold 13px system-ui, -apple-system, sans-serif`,N.fillText(`Phase R6 Path-Traced Still — ${e.toUpperCase()} (${i.targetSamples} spp, ${i.maxBounces} bounces, ${ce} ms)`,12,18),N.fillStyle=`#8b949e`,N.font=`10px monospace`,N.fillText(`CPU Monte Carlo (NOT Cycles) · meanVar=${le?.meanVariance??0} · bilateral denoise`,12,34),N.drawImage(A,12,44),N.drawImage(j,24+a,44),N.strokeStyle=`#30363d`,N.strokeRect(12,44,a,o),N.strokeRect(24+a,44,a,o),N.fillStyle=`#c9d1d9`,N.font=`11px monospace`,N.fillText(`Raw Monte Carlo (${i.targetSamples} spp)`,16,44+o+17),N.fillText(i.denoiseAllowed?`Joint Bilateral Denoised (Normal+Albedo)`:`Denoise Off`,24+a+4,44+o+17),{summary:{backend:i.backend,backendLabel:S,tier:e,width:a,height:o,samplesCompleted:i.targetSamples,maxBounces:i.maxBounces,denoised:i.denoiseAllowed,elapsedMs:ce,finalMeanVariance:le?.meanVariance??0,convergenceCurve:T,diagnostic:i.diagnostic},rawDataUrl:A.toDataURL(`image/png`),denoisedDataUrl:j.toDataURL(`image/png`),comparisonDataUrl:M.toDataURL(`image/png`)}}e();var eu=[`sphere`,`box`,`capsule`];function K(e){return{ok:!0,value:e}}function tu(e){return{ok:!1,errors:e}}function nu(e){return e.map(e=>`[${e.code}] ${e.path}: ${e.message}`).join(`; `)}function q(e,t){if(!e.ok)throw Error(`${t}: ${nu(e.errors)}`);return e.value}function J(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return tu([{code:`INVALID_HEX`,path:`color`,message:`expected #rrggbb, got "${e}"`}]);let n=parseInt(t[1],16);return K(s([(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]))}function ru(e){let t=c(e),n=e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,`0`);return`#${n(t[0])}${n(t[1])}${n(t[2])}`}var iu={checker:`era4-texture-checker`,gradient:`era4-texture-gradient`},au=1e4;function ou(e,t,n,r,i,a,o,s=!1){let c=q(J(n),`preset ${t} colour`);return q(l({schemaVersion:1,id:e,name:t,baseColor:[c[0],c[1],c[2],o],metallic:r,roughness:i,normalScale:1,...s?{transmission:Z.transmission,ior:Z.ior,thickness:Z.thickness,attenuationColor:[...Z.attenuationColor],attenuationDistance:Z.attenuationDistance}:{},emissive:[c[0]*a,c[1]*a,c[2]*a],occlusion:1,alphaMode:o<1?`blend`:`opaque`,alphaCutoff:.5,doubleSided:!1,textures:{baseColor:null,metallicRoughness:null,normal:null,emissive:null,occlusion:null}}),`preset ${t}`)}var su={metal:{name:`metal`,hex:`#b8c0cc`,metallic:1,roughness:.25,emissiveIntensity:0,alpha:1},plastic:{name:`plastic`,hex:`#e0483e`,metallic:0,roughness:.45,emissiveIntensity:0,alpha:1},rubber:{name:`rubber`,hex:`#23262b`,metallic:0,roughness:.95,emissiveIntensity:0,alpha:1},glass:{name:`glass (transmission)`,hex:`#ffffff`,metallic:0,roughness:.05,emissiveIntensity:0,alpha:1}},cu=class e{materials;graph;rig;textures=new p;ledger=new h(`era4-panel-three`);switchMachine;selected=`sphere`;activeTexturePattern=`checker`;nodeCounter=0;disposedFlag=!1;constructor(){let t=(e,t)=>{let n=su[t];return ou(`era4-${e}-material`,n.name,n.hex,n.metallic,n.roughness,n.emissiveIntensity,n.alpha,t===`glass`)},n=q(J(`#3e7de0`),`capsule colour`);this.materials={sphere:t(`sphere`,`plastic`),box:t(`box`,`metal`),capsule:q(u(`era4-capsule-material`,{name:`custom`,baseColor:[n[0],n[1],n[2],1],metallic:.1,roughness:.5}),`capsule material`)},this.graph=q(i({schemaVersion:1,nodes:[{kind:`constantColor`,id:`n1`,value:[...q(J(`#ff8800`),`n1`),1]},{kind:`constantColor`,id:`n2`,value:[1,1,1,1]},{kind:`multiply`,id:`n3`,inputs:{a:{nodeId:`n1`},b:{nodeId:`n2`}}},{kind:`constantScalar`,id:`n4`,value:.35},{kind:`outputPbr`,id:`n5`,inputs:{baseColor:{nodeId:`n3`},roughness:{nodeId:`n4`}}}]}),`initial graph`),this.nodeCounter=5,this.rig=q(a({schemaVersion:1,camera:{kind:`perspective`,id:`era4-camera`,fovYDegrees:45,aspect:16/9,near:.1,far:100},lights:[{kind:`directional`,id:`era4-sun`,color:[1,1,1],intensity:2.4*au,intensityUnit:`lux`,direction:e.sunDirection(40),castShadow:!0},{kind:`ambient`,id:`era4-ambient`,color:q(J(`#dfe8ff`),`ambient colour`),intensity:.9,intensityUnit:`unitless`}],shadow:{enabled:!0,mapSize:1024,bias:-5e-4,normalBias:.02,radius:2,cascadeCount:1,cascadeSplitLambda:.5}}),`initial rig`),q(this.ensureTexture(`checker`),`checker texture`),this.switchMachine=new at(this.canonicalHash())}static sunDirection(e){let t=e*Math.PI/180;return[-Math.sin(t),-.875,-Math.cos(t)]}get isDisposed(){return this.disposedFlag}get texturePattern(){return this.activeTexturePattern}get activeTextureId(){return iu[this.activeTexturePattern]}material(e){return this.materials[e]}guardDisposed(){return this.disposedFlag?tu([{code:`PANEL_DISPOSED`,path:`panel`,message:`panel core is disposed`}]):null}canonicalHash(){let e=eu.map(e=>q(so(this.materials[e]),`serialize material`));e.push(q(d(this.graph),`serialize graph`)),e.push(q(o(this.rig),`serialize rig`)),e.push(JSON.stringify(this.textures.list().map(e=>[e.descriptor.id,e.state,e.refCount])));let t=e.join(`
`),n=5381;for(let e=0;e<t.length;e++)n=(n<<5)+n+t.charCodeAt(e)>>>0;return n.toString(16).padStart(8,`0`)}serializedMaterial(e){return q(so(this.materials[e]),`serialize material`)}serializedGraph(){return q(d(this.graph),`serialize graph`)}editMaterial(e,t){let n=this.guardDisposed();if(n)return n;let r={...this.materials[e],...t,textures:{...this.materials[e].textures,...t.textures??{}}},i=l(r,`material.${e}`);return i.ok?(this.materials[e]=i.value,K(i.value)):i}assignPreset(e,t){let n=su[t],r=ou(this.materials[e].id,n.name,n.hex,n.metallic,n.roughness,n.emissiveIntensity,n.alpha,t===`glass`);return t===`glass`?this.editMaterial(e,{...r,textures:this.materials[e].textures}):this.editMaterial(e,{...r,transmission:void 0,ior:void 0,thickness:void 0,attenuationColor:void 0,attenuationDistance:void 0,textures:this.materials[e].textures})}setBaseColorHex(e,t){let n=J(t);if(!n.ok)return n;let r=this.materials[e].baseColor[3];return this.editMaterial(e,{baseColor:[n.value[0],n.value[1],n.value[2],r],name:`custom`})}emissiveIntensity(e){let t=this.materials[e].emissive;return Math.max(t[0],t[1],t[2])}emissiveHex(e){let t=this.materials[e].emissive,n=this.emissiveIntensity(e);return n<=0?`#000000`:ru([t[0]/n,t[1]/n,t[2]/n])}setEmissiveHex(e,t){let n=J(t);if(!n.ok)return n;let r=this.emissiveIntensity(e)||1;return this.editMaterial(e,{emissive:[n.value[0]*r,n.value[1]*r,n.value[2]*r]})}setEmissiveIntensity(e,t){let n=this.emissiveIntensity(e),r;if(n>0){let t=this.materials[e].emissive;r=[t[0]/n,t[1]/n,t[2]/n]}else{let t=this.materials[e].baseColor,n=Math.max(t[0],t[1],t[2]);r=n>0?[t[0]/n,t[1]/n,t[2]/n]:[1,1,1]}return this.editMaterial(e,{emissive:[r[0]*t,r[1]*t,r[2]*t]})}ensureTexture(e){let t=iu[e];if(this.textures.get(t).ok)return K(t);let n=this.textures.register({id:t,width:128,height:128,format:`rgba8`,colorSpace:`srgb`,wrapS:`repeat`,wrapT:`repeat`,minFilter:`linear-mipmap-linear`,magFilter:`linear`,generateMipmaps:!0});if(!n.ok)return n;let r=this.textures.upload(t);if(!r.ok)return r;let i=this.textures.markReady(t);return i.ok?K(t):i}setTextureEnabled(e,t){let n=this.guardDisposed();if(n)return n;let r=this.materials[e].textures.baseColor;if(t){if(r===this.activeTextureId)return K(this.materials[e]);let t=this.ensureTexture(this.activeTexturePattern);if(!t.ok)return t;let n=this.textures.acquire(this.activeTextureId);if(!n.ok)return n;let i=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:this.activeTextureId}});return i.ok?r&&this.textures.release(r):this.textures.release(this.activeTextureId),i}if(r===null)return K(this.materials[e]);let i=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:null}});if(!i.ok)return i;let a=this.textures.release(r);return a.ok?i:a}setTexturePattern(e){let t=this.guardDisposed();if(t)return t;if(e===this.activeTexturePattern)return K(e);let n=this.ensureTexture(e);if(!n.ok)return n;let r=this.activeTextureId,i=iu[e];this.activeTexturePattern=e;for(let e of eu){if(this.materials[e].textures.baseColor!==r)continue;let t=this.textures.acquire(i);if(!t.ok)return t;let n=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:i}});if(!n.ok)return this.textures.release(i),n;let a=this.textures.release(r);if(!a.ok)return a}return K(e)}commitGraph(e){let t=this.guardDisposed();if(t)return t;let n=i(e);return n.ok?(this.graph=n.value,K(n.value)):n}graphWith(e){return this.commitGraph({schemaVersion:1,nodes:e})}addNode(e){let t=[...this.graph.nodes],n=()=>`n${++this.nodeCounter}`;if(e===`multiply`){let r=t.find(e=>e.kind===`constantColor`||e.kind===`multiply`)?.id;if(!r){r=n();let e=q(J(`#ff8800`),`seed colour`);t.push({kind:`constantColor`,id:r,value:[...e,1]})}let i={kind:e,id:n(),inputs:{a:{nodeId:r},b:{nodeId:r}}};t.push(i);let a=this.graphWith(t);return a.ok?K(i):a}let r=e===`constantColor`?{kind:e,id:n(),value:[...q(J(`#ff8800`),`node colour`),1]}:{kind:e,id:n(),value:.35};t.push(r);let i=this.graphWith(t);return i.ok?K(r):i}removeNode(e){return this.graphWith(this.graph.nodes.filter(t=>t.id!==e))}connect(e,t,n){let r=n===null?null:n.split(`.`)[0],i=this.graph.nodes.map(n=>{if(n.id!==e)return n;if(n.kind===`multiply`||n.kind===`add`||n.kind===`outputPbr`){let e={...n.inputs};return r===null?delete e[t]:e[t]={nodeId:r},{...n,inputs:e}}return n});return this.graph.nodes.some(t=>t.id===e)?this.graphWith(i):tu([{code:`UNKNOWN_NODE_REF`,path:`graph.nodes.${e}`,message:`unknown node "${e}"`}])}setNodeColorHex(e,t){let n=J(t);return n.ok?this.graphWith(this.graph.nodes.map(t=>t.id===e&&t.kind===`constantColor`?{...t,value:[n.value[0],n.value[1],n.value[2],t.value[3]]}:t)):n}setNodeScalar(e,t){return this.graphWith(this.graph.nodes.map(n=>n.id===e&&n.kind===`constantScalar`?{...n,value:t}:n))}evaluateGraphToSelected(){let e=this.guardDisposed();if(e)return e;let t=r(this.graph);if(!t.ok)return t;let n=this.materials[this.selected],i=t.value.material,a=this.editMaterial(this.selected,{baseColor:[i.baseColor[0],i.baseColor[1],i.baseColor[2],n.baseColor[3]],roughness:i.roughness,name:`node-graph`});return a.ok?K({material:a.value,order:t.value.order,baseColorHex:ru([i.baseColor[0],i.baseColor[1],i.baseColor[2]]),roughness:i.roughness}):a}commitRig(e){let t=this.guardDisposed();if(t)return t;let n=a(e);return n.ok?(this.rig=n.value,K(n.value)):n}sunLight(){return this.rig.lights.find(e=>e.kind===`directional`)}ambientLight(){return this.rig.lights.find(e=>e.kind===`ambient`)}get sunIntensity(){return this.sunLight().intensity/au}get sunAngleDegrees(){let e=this.sunLight().direction;return Math.atan2(-e[0],-e[2])*180/Math.PI}get sunDirection(){return this.sunLight().direction}get hemiIntensity(){return this.ambientLight().intensity}get shadowsOn(){return this.rig.shadow.enabled}setSunIntensity(e){return this.commitRig({...this.rig,lights:this.rig.lights.map(t=>t.kind===`directional`?{...t,intensity:e*au}:t)})}setSunAngleDegrees(t){return this.commitRig({...this.rig,lights:this.rig.lights.map(n=>n.kind===`directional`?{...n,direction:e.sunDirection(t)}:n)})}setHemiIntensity(e){return this.commitRig({...this.rig,lights:this.rig.lights.map(t=>t.kind===`ambient`?{...t,intensity:e}:t)})}setShadowsOn(e){return this.commitRig({...this.rig,shadow:{...this.rig.shadow,enabled:e}})}capabilityNegotiation(e){return C(e,[{feature:`pbr`,required:!0},{feature:`shadows`,required:!0},{feature:`textures`,required:!0},{feature:`transparency`},{feature:`transmission`},{feature:`webgpu`}])}switchRenderer(e,t){let n=this.canonicalHash();return{result:this.switchMachine.switchTo(e,{projectHash:n,...e===`babylon`&&!t?{activate:()=>!1}:t?{activate:t}:{},hashAfter:()=>this.canonicalHash()}),hashBefore:n,hashAfter:this.canonicalHash(),negotiation:this.capabilityNegotiation(e)}}get lastSwitchAttempt(){let e=this.switchMachine.history,t=e[e.length-1];return t?{target:t.target,outcome:t.outcome}:null}dispose(){if(!this.disposedFlag){this.disposedFlag=!0;for(let e of eu){let t=this.materials[e].textures.baseColor;t&&this.textures.release(t)}for(let e of this.textures.list())e.state!==`disposed`&&this.textures.dispose(e.descriptor.id)}return this.ledger.teardown()}};function Y(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function X(e,t){return e.setAttribute(`data-testid`,t),e}var lu={constantColor:`ConstantColor`,constantScalar:`ConstantScalar`,multiply:`Multiply`,outputPbr:`Output`},uu={multiply:{a:`color`,b:`color`},outputPbr:{baseColor:`color`,roughness:`scalar`}};function du(e){return e===`constantColor`||e===`multiply`?`color`:e===`constantScalar`?`scalar`:null}function n(e){let t=new cu,n=!1,r=`#14181f`,i=``,a=X(Y(`button`,`era4-toggle`,`Era IV Materials`),`era4-toggle`);a.type=`button`,a.setAttribute(`aria-expanded`,`false`);let o=X(Y(`section`,`era1-panel era4-panel`),`era4-panel`);o.hidden=!0,o.setAttribute(`aria-label`,`Era IV materials and renderer panel`);let s=Y(`div`,`era1-head`);s.append(Y(`b`,void 0,`Era IV Materials / Renderer (P716–P733)`));let c=Y(`button`,void 0,`Close`);c.type=`button`,s.append(c);let l=X(Y(`div`,`era1-canvas-wrap`),`era4-canvas-wrap`),u=X(Y(`div`,`era1-status`,`ready`),`era4-status`);u.setAttribute(`role`,`status`);let d=X(Y(`div`,`era1-error`),`era4-error`);d.setAttribute(`role`,`alert`);let p=Y(`div`,`era1-footer`,`Canonical core state (era4-material / era4-renderer): materials, node graph, texture registry, lighting rig, adapter switch machine, disposal ledger. Three.js preview mirrors canonical values. Glass preset = canonical transmission/ior/thickness/attenuation via Three MeshPhysicalMaterial transmission (screen-space refraction approximation, not ray-traced; Babylon adapter does not apply transmission — glass is opaque PBR there). Node editor is list-based (typed sockets), not drag-canvas. Babylon renders for real in this panel (diagnostic WebGL2 adapter, lazy-loaded; procedural texture not mirrored); Three is production/default and the rollback target. Parity capture diffs Three vs Babylon pixels on this device (budget diffFraction ≤ 0.02, tolerance 16); headless SwiftShader numbers are NOT device GPU evidence. Hemisphere preview mirrors canonical ambient light; background/orbit are preview-only.`);e.append(a,o);let h=new ta({antialias:!0});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.shadowMap.enabled=!0,h.shadowMap.type=2,h.domElement.className=`era1-canvas`,X(h.domElement,`era4-canvas`),l.append(h.domElement),t.ledger.register({id:`era4-renderer`,kind:`render-target`,owner:`era4-panel`,onDispose:()=>h.dispose()});let _=new ln;_.background=new B(r);let y=new ti(45,16/9,.1,100),x=new ir(0xdfe8ff,2764602,t.hemiIntensity);_.add(x);let S=new ur(0xffffff,t.sunIntensity);S.castShadow=!0,S.shadow.mapSize.set(t.rig.shadow.mapSize,t.rig.shadow.mapSize),S.shadow.camera.left=-6,S.shadow.camera.right=6,S.shadow.camera.top=6,S.shadow.camera.bottom=-6,_.add(S);let C=new ci({color:`#232a35`,roughness:1}),ee=new ni(24,24),te=new R(ee,C);te.rotation.x=-Math.PI/2,te.position.y=-1.05,te.receiveShadow=!0,_.add(te),t.ledger.register({id:`era4-ground-geometry`,kind:`geometry`,owner:`era4-panel`,onDispose:()=>ee.dispose()}),t.ledger.register({id:`era4-ground-material`,kind:`material`,owner:`era4-panel`,onDispose:()=>C.dispose()});let T={},re={},E=[{id:`sphere`,geo:new tr(.85,40,28),x:-2.1},{id:`box`,geo:new lr(1.4,1.4,1.4),x:0},{id:`capsule`,geo:new rr(.55,.9,8,24),x:2.1}];for(let e of E){let n=new ai;re[e.id]=n;let r=new R(e.geo,n);r.position.set(e.x,0,0),r.castShadow=!0,r.receiveShadow=!0,T[e.id]=r,_.add(r),t.ledger.register({id:`era4-${e.id}-geometry`,kind:`geometry`,owner:`era4-panel`,onDispose:()=>e.geo.dispose()}),t.ledger.register({id:`era4-${e.id}-material`,kind:`material`,owner:`era4-panel`,onDispose:()=>n.dispose()})}let ie=new oo(_,h,S),oe=new to(_,-1.05),D=new rs(_,h),O=rc,se=new cs(_),k=m,A=new de(h),j=ne,M=new il(h),N={...w},ue={...v};ao(C,ie.pcssUniforms);for(let e of eu)ao(re[e],ie.pcssUniforms);let P=et,tt=null,nt=0,rt=null,at=X(Y(`canvas`,`era4-thumb`),`era4-texture-thumb`);at.width=128,at.height=128,at.setAttribute(`aria-label`,`Procedural texture preview`);let ct=new ui(at);function nn(){let e=at.getContext(`2d`);if(e){if(t.texturePattern===`gradient`){let t=e.createLinearGradient(0,0,128,128);t.addColorStop(0,`#f7768e`),t.addColorStop(.5,`#e0af68`),t.addColorStop(1,`#7aa2f7`),e.fillStyle=t,e.fillRect(0,0,128,128)}else{let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`#ffffff`),t.addColorStop(1,`#9ece6a`),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle=`rgba(20,24,31,0.85)`;for(let t=0;t<8;t++)for(let n=0;n<8;n++)(n+t)%2==0&&e.fillRect(n*16,t*16,16,16)}ct.needsUpdate=!0}}ct.colorSpace=di,ct.wrapS=ct.wrapT=ri,ct.repeat.set(2,2),t.ledger.register({id:`era4-canvas-texture`,kind:`texture`,owner:`era4-panel`,onDispose:()=>ct.dispose()}),nn();function an(e){let n=t.material(e),r=re[e];r.color.setRGB(n.baseColor[0],n.baseColor[1],n.baseColor[2],ar),r.metalness=n.metallic,r.roughness=n.roughness,r.emissive.setRGB(n.emissive[0],n.emissive[1],n.emissive[2],ar),r.emissiveIntensity=1;let i=f(n);r.transmission=i.transmission,r.ior=i.ior,r.thickness=i.thickness,r.attenuationColor.setRGB(i.attenuationColor[0],i.attenuationColor[1],i.attenuationColor[2],ar),r.attenuationDistance=i.attenuationDistance,r.transparent=n.alphaMode===`blend`&&i.transmission===0,r.opacity=n.baseColor[3],r.alphaTest=n.alphaMode===`mask`?n.alphaCutoff:0,r.side=n.doubleSided?2:0,r.map=n.textures.baseColor===null?null:ct,r.needsUpdate=!0}let on=.45,sn=1.1,cn=!1,F=0,un=0,dn=h.domElement;function er(e){e.addEventListener(`pointerdown`,t=>{cn=!0,F=t.clientX,un=t.clientY,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{cn&&(on-=(e.clientX-F)*.008,sn=Math.min(1.5,Math.max(.2,sn-(e.clientY-un)*.008)),F=e.clientX,un=e.clientY,ra())});let t=()=>{cn=!1};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}er(dn);function nr(){return{x:7.5*Math.sin(sn)*Math.sin(on),y:7.5*Math.cos(sn),z:7.5*Math.sin(sn)*Math.cos(on)}}let I=null,or=null,sr=null,cr=0,dr=0,ei=0,L=!1,ii=null,z=()=>I!==null&&t.switchMachine.activeAdapter===`babylon`,oi=X(Y(`div`,`era4-diagnostic`),`era4-babylon-depth-status`);oi.setAttribute(`role`,`status`),oi.textContent=`Babylon R3-R6 depth: not active (Three production; switch to Babylon to apply R3-R6 in Babylon)`;function si(){let e=z()&&I?I.depthStatus():[];if(window.__era4BabylonDepth={active:z(),statuses:e,captureAovStats:()=>I?.captureAovStats()??Promise.resolve([])},!z()){oi.textContent=`Babylon R3-R6 depth: not active (Three production; switch to Babylon to apply R3-R6 in Babylon)`;return}let t=e.filter(e=>e.state!==`OFF`).map(e=>`${e.stage} ${e.feature}: ${e.state}`);oi.textContent=`Babylon R3-R6 depth: `+(t.length?t.join(` · `):`all stages OFF in config`)+` (NOT WIRED = not implemented in Babylon adapter, no Three fallback)`}function li(){window.__era4Babylon={active:z(),activeAdapter:t.switchMachine.activeAdapter,switchState:t.switchMachine.state,activations:dr,disposeTotal:ei,canonicalHash:t.canonicalHash()}}function V(){return{objects:E.map(e=>{let n=t.material(e.id),r=f(n);return{id:e.id,x:e.x,baseColorHex:ru([n.baseColor[0],n.baseColor[1],n.baseColor[2]]),roughness:n.roughness,metallic:n.metallic,emissiveHex:t.emissiveHex(e.id),emissiveIntensity:t.emissiveIntensity(e.id),opacity:n.baseColor[3],doubleSided:n.doubleSided,transmission:r.transmission,ior:r.ior,attenuationHex:ru(r.attenuationColor),attenuationDistance:r.attenuationDistance}}),backgroundHex:r,sunIntensity:t.sunIntensity,sunDirection:t.sunDirection,hemiIntensity:t.hemiIntensity,shadowsOn:t.shadowsOn}}function na(){if(sr){let e=sr;sr=null,t.ledger.dispose(e)}else I&&(I.dispose(),ei+=I.disposeCount,I=null,or?.remove(),or=null,dn.style.display=`block`);li(),si()}function ra(){if(z()&&I){try{let e=l.clientWidth||640;I.setDepth({volumetrics:O,materials:k,post:j,aov:N,sunDirection:t.sunDirection,hairAnchor:{position:[T.sphere.position.x,T.sphere.position.y,T.sphere.position.z],radius:.85}}),I.render(V(),nr(),e,320),si()}catch(e){let n=e instanceof Error?e.message:String(e);na(),cl(t.switchRenderer(`babylon`,()=>{throw Error(n)}),n),d.textContent=`Babylon render failed, rolled back to Three: ${n}`,i=`babylon render failed (rolled back to three)`,$()}return}tt&&rt&&(_.remove(tt),t.ledger.dispose(rt),tt=null,rt=null),tt=new ea(T[t.selected],0xe0af68);let e=tt.geometry;rt=`era4-helper-${++nt}`,t.ledger.register({id:rt,kind:`geometry`,owner:`era4-panel`,onDispose:()=>e.dispose()}),_.add(tt),y.position.set(7.5*Math.sin(sn)*Math.sin(on),7.5*Math.cos(sn),7.5*Math.sin(sn)*Math.cos(on)),y.lookAt(0,0,0);let n=l.clientWidth||640;h.setSize(n,320,!1),y.aspect=n/320,y.updateProjectionMatrix(),N.enabled?(M.captureAllPasses(_,y),M.displayActivePassToScreen()):A.render(_,y,()=>{D.renderOverlay(y)})}let ia=[];function oa(e){let t=Y(`div`,`era4-section`);return t.append(Y(`b`,`era4-section-title`,e)),ia.push(t),t}function eo(e){return e.ok?(d.textContent=``,!0):(d.textContent=nu(e.errors),!1)}function no(e,t,n,r,i,a,o,s){let c=Y(`label`,`era4-field`),l=Y(`span`,`era4-val`,o().toFixed(2));c.append(Y(`span`,void 0,t),l);let u=X(Y(`input`),n);return u.type=`range`,u.min=String(r),u.max=String(i),u.step=String(a),u.value=String(o()),u.setAttribute(`aria-label`,t),u.addEventListener(`input`,()=>{eo(s(Number(u.value)))||ec(),l.textContent=o().toFixed(2),$()}),c.append(u),e.append(c),u}function ro(e,t,n,r,i){let a=Y(`label`,`era4-field`);a.append(Y(`span`,void 0,t));let o=X(Y(`input`),n);return o.type=`color`,o.value=r(),o.setAttribute(`aria-label`,t),o.addEventListener(`input`,()=>{eo(i(o.value))||ec(),$()}),a.append(o),e.append(a),o}function io(e,t,n,r){let i=X(Y(`button`,void 0,t),n);return i.type=`button`,i.addEventListener(`click`,()=>{try{d.textContent=``,r(),$()}catch(e){d.textContent=e instanceof Error?e.message:String(e),$(!1)}}),e.append(i),i}let so=oa(`Material inspector + assignment (P717, canonical core)`),co=Y(`div`,`era1-row`),lo={};for(let e of eu)lo[e]=io(co,e,`era4-object-${e}`,()=>{t.selected=e,i=`selected ${e}`,ec()});so.append(co);let uo=()=>t.material(t.selected),es=ro(so,`Base color`,`era4-color`,()=>ru([uo().baseColor[0],uo().baseColor[1],uo().baseColor[2]]),e=>t.setBaseColorHex(t.selected,e)),ts=no(so,`Metallic`,`era4-metallic`,0,1,.01,()=>uo().metallic,e=>t.editMaterial(t.selected,{metallic:e,name:`custom`})),ns=no(so,`Roughness`,`era4-roughness`,0,1,.01,()=>uo().roughness,e=>t.editMaterial(t.selected,{roughness:e,name:`custom`})),is=no(so,`Transmission`,`era4-transmission`,0,1,.01,()=>f(uo()).transmission,e=>t.editMaterial(t.selected,{transmission:e,name:`custom`})),as=no(so,`IOR`,`era4-ior`,1,3,.01,()=>f(uo()).ior,e=>t.editMaterial(t.selected,{ior:e,name:`custom`})),os=no(so,`Thickness (m)`,`era4-thickness`,0,2,.01,()=>f(uo()).thickness,e=>t.editMaterial(t.selected,{thickness:e,name:`custom`})),ss=X(Y(`div`,`era4-diagnostic`),`era4-transmission-state`);so.append(ss);let ls=ro(so,`Emissive color`,`era4-emissive-color`,()=>t.emissiveHex(t.selected),e=>t.setEmissiveHex(t.selected,e)),us=no(so,`Emissive intensity`,`era4-emissive-intensity`,0,2,.01,()=>t.emissiveIntensity(t.selected),e=>t.setEmissiveIntensity(t.selected,e)),ds=Y(`div`,`era1-row`);for(let e of[`metal`,`plastic`,`rubber`,`glass`])io(ds,e===`glass`?`Preset: glass (transmission)`:`Preset: ${e}`,`era4-preset-${e}`,()=>{let n=t.assignPreset(t.selected,e);eo(n)&&(i=`assigned ${n.ok?n.value.name:e} to ${t.selected} (canonical)`),ec()});so.append(ds);function ec(){let e=uo();es.value=ru([e.baseColor[0],e.baseColor[1],e.baseColor[2]]),ts.value=String(e.metallic),ns.value=String(e.roughness),ls.value=t.emissiveHex(t.selected),us.value=String(t.emissiveIntensity(t.selected));let n=f(e);is.value=String(n.transmission),as.value=String(n.ior),os.value=String(Math.min(2,n.thickness));for(let e of[ts,ns,us,is,as,os]){let t=e.parentElement?.querySelector(`.era4-val`);t&&(t.textContent=Number(e.value).toFixed(2))}oc.checked=e.textures.baseColor!==null,ic.value=t.texturePattern}let tc=oa(`Procedural texture (P723, sRGB, core registry)`),nc=Y(`div`,`era1-row`);nc.append(at);let ic=X(Y(`select`),`era4-texture-pattern`);for(let e of[`checker`,`gradient`]){let t=Y(`option`,void 0,e);t.value=e,ic.append(t)}ic.value=t.texturePattern,ic.setAttribute(`aria-label`,`Texture pattern`),ic.addEventListener(`change`,()=>{eo(t.setTexturePattern(ic.value))?(nn(),i=`texture pattern ${t.texturePattern}`):ic.value=t.texturePattern,$()});let ac=Y(`label`,`era1-inline`,`Pattern `);ac.append(ic);let oc=X(Y(`input`),`era4-texture-toggle`);oc.type=`checkbox`,oc.setAttribute(`aria-label`,`Apply texture to selected object`),oc.addEventListener(`change`,()=>{eo(t.setTextureEnabled(t.selected,oc.checked))?i=`texture ${oc.checked?`on`:`off`} for ${t.selected}`:ec(),$()});let sc=Y(`label`,`era1-inline`,`Apply to selected `);sc.append(oc),nc.append(ac,sc),tc.append(nc);let cc=oa(`Node editor (P720) — list-based core graph, not drag-canvas`),lc=X(Y(`div`,`era4-nodes`),`era4-node-list`),H=X(Y(`div`,`era1-error`),`era4-node-error`);H.setAttribute(`role`,`alert`);let uc=X(Y(`div`,`era4-node-result`),`era4-node-result`),dc=Y(`div`,`era1-row`),el=X(Y(`select`),`era4-node-type`);for(let e of[`ConstantColor`,`ConstantScalar`,`Multiply`]){let t=Y(`option`,void 0,e);t.value=e,el.append(t)}el.setAttribute(`aria-label`,`Node type to add`),dc.append(el);let tl={ConstantColor:`constantColor`,ConstantScalar:`constantScalar`,Multiply:`multiply`};function nl(){lc.replaceChildren(...t.graph.nodes.map(e=>{let n=Y(`div`,`era4-node`);n.setAttribute(`data-node-id`,e.id),n.append(Y(`b`,void 0,`${e.id} ${lu[e.kind]??e.kind}`));let r=du(e.kind);if(r){let e=r===`color`?`color`:`value`;n.append(Y(`span`,`era4-sock`,`out ${e}:${r}`))}if(e.kind===`constantColor`){let r=X(Y(`input`),`era4-node-color-${e.id}`);r.type=`color`,r.value=ru([e.value[0],e.value[1],e.value[2]]),r.setAttribute(`aria-label`,`${e.id} color`),r.addEventListener(`input`,()=>{let n=t.setNodeColorHex(e.id,r.value);n.ok?H.textContent=``:H.textContent=nu(n.errors),$()}),n.append(r)}if(e.kind===`constantScalar`){let r=X(Y(`input`),`era4-node-scalar-${e.id}`);r.type=`number`,r.step=`0.01`,r.value=String(e.value),r.setAttribute(`aria-label`,`${e.id} scalar value`),r.addEventListener(`change`,()=>{let n=t.setNodeScalar(e.id,Number(r.value));n.ok?H.textContent=``:(H.textContent=nu(n.errors),nl()),$()}),n.append(r)}let a=uu[e.kind]??{},o=e.kind===`multiply`||e.kind===`outputPbr`?e.inputs:{};for(let[r,s]of Object.entries(a)){let a=Y(`label`,`era1-inline`,`${r}:${s} ← `),c=X(Y(`select`),`era4-connect-${e.id}-${r}`);c.setAttribute(`aria-label`,`Connect ${e.id}.${r} (${s})`);let l=Y(`option`,void 0,`(none)`);l.value=``,c.append(l);for(let e of t.graph.nodes){let t=du(e.kind);if(!t)continue;let n=t===`color`?`color`:`value`,r=Y(`option`,void 0,`${e.id} ${lu[e.kind]}.${n} (${t})`+(t===s?``:` — type mismatch`));r.value=`${e.id}.${n}`,c.append(r)}let u=o[r];if(c.value=u?`${u.nodeId}.${s===`color`?`color`:`value`}`:``,u){let e=t.graph.nodes.find(e=>e.id===u.nodeId),n=e?du(e.kind):null;n&&(c.value=`${u.nodeId}.${n===`color`?`color`:`value`}`)}c.addEventListener(`change`,()=>{let n=t.connect(e.id,r,c.value||null);n.ok?(H.textContent=``,i=c.value?`connected ${c.value} → ${e.id}.${r}`:`disconnected ${e.id}.${r}`):(H.textContent=`Rejected by core: ${nu(n.errors)}`,nl()),$()}),a.append(c),n.append(a)}return e.kind!==`outputPbr`&&io(n,`Remove`,`era4-node-remove-${e.id}`,()=>{let n=t.removeNode(e.id);n.ok?(H.textContent=``,i=`removed node ${e.id}`):H.textContent=`Rejected by core: ${nu(n.errors)}`,nl()}),n}))}io(dc,`Add node`,`era4-node-add`,()=>{let e=t.addNode(tl[el.value]??`constantColor`);eo(e)&&e.ok?(H.textContent=``,i=`added node ${e.value.id} ${lu[e.value.kind]}`+(e.value.kind===`multiply`?` (auto-connected, core requires inputs)`:``)):e.ok||(H.textContent=nu(e.errors)),nl()}),io(dc,`Evaluate → selected`,`era4-node-evaluate`,()=>{let e=t.evaluateGraphToSelected();e.ok?(H.textContent=``,uc.textContent=`evaluated (core): baseColor ${e.value.baseColorHex} · roughness ${e.value.roughness.toFixed(2)} · order ${e.value.order.join(`>`)} → applied to ${t.selected}`,i=`node graph applied to ${t.selected}`,ec()):(H.textContent=nu(e.errors),d.textContent=nu(e.errors))}),cc.append(dc,lc,H,uc),nl();let rl=oa(`Lighting / environment (P726, canonical rig)`);no(rl,`Sun intensity`,`era4-sun-intensity`,0,5,.05,()=>t.sunIntensity,e=>t.setSunIntensity(e)),no(rl,`Sun angle °`,`era4-sun-angle`,-180,180,1,()=>t.sunAngleDegrees,e=>t.setSunAngleDegrees(e)),no(rl,`Hemisphere intensity`,`era4-hemi-intensity`,0,3,.05,()=>t.hemiIntensity,e=>t.setHemiIntensity(e));let U=X(Y(`input`),`era4-shadow-toggle`);U.type=`checkbox`,U.checked=t.shadowsOn,U.setAttribute(`aria-label`,`Shadows on/off`),U.addEventListener(`change`,()=>{eo(t.setShadowsOn(U.checked))?i=`shadows ${t.shadowsOn?`on`:`off`}`:U.checked=t.shadowsOn,$()});let W=Y(`label`,`era1-inline`,`Shadows `);W.append(U),rl.append(W),ro(rl,`Background`,`era4-background`,()=>r,e=>(r=e,K(e)));let al=oa(`Renderer switch (P729, core switch machine)`),G=Y(`div`,`era1-row`),ol=X(Y(`div`,`era4-diagnostic`),`era4-renderer-diagnostic`);ol.setAttribute(`role`,`status`);let sl=X(Y(`div`,`era4-diagnostic`),`era4-capability-diagnostic`);function cl(e,n){let r=t.canonicalHash(),i=!e||e.hashBefore===e.hashAfter;n===void 0?z()?ol.textContent=`Babylon: real render in panel (diagnostic WebGL2 adapter, sphere/box/capsule + canonical materials; transmission via subSurface refraction, R3-R6 depth status below, procedural texture not mirrored) · Three remains production · device GPU NOT VERIFIED · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`:ol.textContent=`Three: production renderer active (real rendering) · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`:ol.textContent=`Babylon: activation failed — ${n} · auto-rolled back to Three (production) · device GPU NOT VERIFIED · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`;let a=z()||e?.negotiation.adapter===`babylon`&&n!==void 0?`babylon`:`three`,o=e?.negotiation??t.capabilityNegotiation(a);sl.textContent=`capabilities ${o.adapter}: supported [${o.supported.join(`, `)}]`+(o.diagnostics.length?` · diagnostics: ${o.diagnostics.map(e=>`[${e.code}] ${e.feature}`).join(`; `)}`:` · diagnostics: none`)+` · required satisfied: ${o.requiredSatisfied}`,li()}async function ll(){if(L||z()){$();return}L=!0,ul.disabled=!0,tu.disabled=!0,ol.textContent=`Babylon: loading adapter (diagnostic)…`;let e=null,n=null;try{let t=await aa(()=>import(`./babylon-preview-DklHf-hi.js`),__vite__mapDeps([4,5,2,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,1,3,61,62,63,64]),import.meta.url);n=X(Y(`canvas`,`era1-canvas`),`era4-babylon-canvas`),n.style.display=`none`,n.setAttribute(`aria-label`,`Babylon diagnostic render of Era IV panel scene`),l.append(n),er(n),e=await t.createBabylonPreview(n);let r=l.clientWidth||640;e.render(V(),nr(),r,320)}catch(r){let a=r instanceof Error?r.message:String(r);e?.dispose(),e&&(ei+=e.disposeCount),n?.remove(),dn.style.display=`block`,cl(t.switchRenderer(`babylon`,()=>{throw Error(a)}),a),d.textContent=`Babylon activation failed, rolled back to Three: ${a}`,i=`babylon activation failed (rolled back to three)`,L=!1,ul.disabled=!1,tu.disabled=!1,$();return}I=e,or=n,dr++;let r=`era4-babylon-${++cr}`;sr=r;let a=e,o=n;t.ledger.register({id:r,kind:`render-target`,owner:`era4-panel`,onDispose:()=>{a.dispose(),ei+=a.disposeCount,o.remove(),I===a&&(I=null),or===o&&(or=null),dn.style.display=`block`}});let s=t.switchRenderer(`babylon`,()=>{dn.style.display=`none`,o.style.display=`block`});s.result.ok?(cl(s),i=`renderer babylon (real diagnostic render, Three production)`):(na(),cl(s,s.result.diagnostic?.message??`switch rolled back`),i=`babylon switch rolled back to three`),L=!1,ul.disabled=!1,tu.disabled=!1,$()}let ul=io(G,`Three (production)`,`era4-renderer-three`,()=>{(function(){if(L)return;if(!I&&t.switchMachine.activeAdapter===`three`&&t.switchMachine.state!==`failed-recovered-to-three`){cl(t.switchRenderer(`three`)),i=`renderer three (production)`,$();return}let e=t.switchRenderer(`three`,()=>{na()});e.result.ok||na(),cl(e),i=`renderer three (production, Babylon disposed)`,$()})()}),tu=io(G,`Babylon (diagnostic)`,`era4-renderer-babylon`,()=>{ll()});al.append(G,ol,sl,oi),cl();let q=Y(`div`,`era1-row`),J=X(Y(`div`,`era4-diagnostic`),`era4-parity-result`);J.setAttribute(`role`,`status`),J.textContent=`parity: not captured yet · budget diffFraction ≤ 0.02 (channel tolerance 16, 640×400, same canonical scene/camera)`;let iu=io(q,`Capture Three/Babylon parity`,`era4-parity-capture`,()=>{au()});async function au(){let e=(async()=>{let e=Date.now()+3e4;for(;L&&Date.now()<e;)await new Promise(e=>setTimeout(e,250));L?(window.__parityResult={error:`parity capture busy timeout (30 s)`},J.textContent=`parity: capture failed — busy timeout (30 s)`):await ou()})();return window.__parityCapturePromise=e,e}async function ou(){L=!0,iu.disabled=!0,J.textContent=`parity: capturing (Three + Babylon)…`;try{let e=await(await aa(()=>import(`./babylon-preview-DklHf-hi.js`),__vite__mapDeps([4,5,2,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,1,3,61,62,63,64]),import.meta.url)).captureEra4Parity(V(),nr(),640,400);ii=e,window.__parityResult=e,J.textContent=`parity diffFraction ${e.diffFraction.toFixed(5)} · meanAbs ${e.meanAbs.toFixed(3)} · budget ${e.budget} (tolerance ${e.channelTolerance}) · withinBudget: ${e.withinBudget} · ${e.width}×${e.height} (${e.comparedPixels} px) · GL ${e.glRenderer} · diag three meanRGB ${e.diagnostics.three.meanR.toFixed(1)},${e.diagnostics.three.meanG.toFixed(1)},${e.diagnostics.three.meanB.toFixed(1)} nonBlack ${e.diagnostics.three.nonBlackFraction.toFixed(3)} settle ${e.diagnostics.three.settleFrames}f/${e.diagnostics.three.attempts}att · babylon meanRGB ${e.diagnostics.babylon.meanR.toFixed(1)},${e.diagnostics.babylon.meanG.toFixed(1)},${e.diagnostics.babylon.meanB.toFixed(1)} nonBlack ${e.diagnostics.babylon.nonBlackFraction.toFixed(3)} settle ${e.diagnostics.babylon.settleFrames}f/${e.diagnostics.babylon.attempts}att stdDev three ${e.diagnostics.three.stdDev.toFixed(1)}/babylon ${e.diagnostics.babylon.stdDev.toFixed(1)} readyWait ${e.diagnostics.babylon.readyWaitMs}ms pipeline three[${e.diagnostics.colorPipeline.three}] babylon[${e.diagnostics.colorPipeline.babylon}] · DPR ${e.diagnostics.devicePixelRatio} · captured ${e.capturedAt} · canonical hash ${t.canonicalHash()}`,i=`parity diffFraction ${e.diffFraction.toFixed(5)} (budget ${e.budget}, within: ${e.withinBudget})`}catch(e){let t=e instanceof Error?e.message:String(e);ii=null,window.__parityResult={error:t},J.textContent=`parity: capture failed — ${t} · budget diffFraction ≤ 0.02`,d.textContent=`parity capture failed: ${t}`}finally{L=!1,iu.disabled=!1,$(!1)}}io(q,`Copy parity result`,`era4-parity-copy`,()=>{let e=ii?`era4 parity ${JSON.stringify(ii)}`:J.textContent??``;navigator.clipboard?.writeText(e).then(()=>{i=`parity result copied`,$(!1)},()=>{d.textContent=`clipboard copy failed; parity readout above is the copy text`})}),al.append(q,J);let su={ultra:`Ultra`,high:`High`,medium:`Medium`,low:`Low`,auto:`Auto`},Z=function(){let e=null;try{e=localStorage.getItem(rn)}catch{e=null}return lt(e)}(),ed,td;t.rig.shadow.mapSize;let nd=oa(`Quality tier (shared sim + render)`);nd.setAttribute(`data-testid`,`era4-quality-section`);let rd=Y(`div`,`era1-row`),id=Y(`label`,`era1-inline`,`Tier `),ad=X(Y(`select`),`era4-tier-select`);for(let e of tn){let t=Y(`option`,void 0,su[e]);t.value=e,ad.append(t)}ad.value=Z.mode,id.append(ad);let od=Y(`label`,`era1-inline`,`Target FPS `),sd=X(Y(`select`),`era4-fps-select`);for(let e of[60,30]){let t=Y(`option`,void 0,String(e));t.value=String(e),sd.append(t)}sd.value=String(Z.targetFps),od.append(sd);let cd=X(Y(`div`,`era4-diagnostic`),`era4-quality-status`);cd.setAttribute(`role`,`status`);let ld=X(Y(`div`),`era4-render-knobs`),ud=X(Y(`pre`,`era4-canonical-json`),`era4-tier-benchmark-out`);ud.textContent=`render tier benchmark: not run yet (bounded async; measures real WebGL2 frames + gl.finish() per tier)`;function dd(e){let t=ua(h.getContext(),{webgpuAvailable:ed,measuredFrameMs:td}),n=t.maxTextureSize,r=n!==void 0&&n<4096?{render:{shadowMapSize:n}}:void 0;return st({mode:e??Z.mode,targetFps:Z.targetFps,adaptive:Z.adaptive,deviceSignals:t,...r?{runtimeLimits:r}:{}})}function ef(e){let n=e.config.render,r=dt(window.devicePixelRatio||1,n);h.setPixelRatio(r),h.toneMapping=4;let i=h.getContext(),a=Number(i.getParameter(i.MAX_TEXTURE_SIZE))||4096,o=Math.max(0,Math.min(n.shadowMapSize,a)),s=ie.apply({...P,shadows:{...P.shadows,mapSize:o,cascades:n.shadowCascades}},{camera:y,sunDirection:t.sunDirection,sunIntensity:t.sunIntensity,shadowsEnabled:t.shadowsOn,envIblResolution:n.envIblResolution,maxTextureSize:a,onAsyncReady:()=>{ra()}}),c=P.shadows.soft??ce,l=t.shadowsOn?oe.update(eu.map(e=>({x:T[e].position.x,z:T[e].position.z,footprintRadius:.85,heightAboveGround:Math.max(0,T[e].position.y+.2)})),t.sunDirection,c):oe.update([],t.sunDirection,c);window.__era4R2Lighting={config:P,diagnostics:{...s,contactVisible:l},iblUnits:ae,lightShadowState:it({version:1,mode:P.shadows.mode,soft:c,bias:P.shadows.bias,normalBias:P.shadows.normalBias,pcssLightSize:P.shadows.pcssLightSize})};let u=D.applyConfig(O,{tier:e.resolvedTier,tierVolumetricSteps:n.volumetricSteps,sunDirection:t.sunDirection});window.__era4R3Volumetrics={config:O,diagnostics:u,setTime:e=>{D.setTime(e)},renderFrame:e=>(D.setTime(e),ra(),D.diagnostics)};let d=se.apply(k,{tier:e.resolvedTier,hairStrandRatio:n.hairStrandRatio,hairMode:n.hairMode,sunDirection:t.sunDirection,sunIntensity:t.sunIntensity,objects:eu.map(e=>({id:e,mesh:T[e],material:re[e]})),hairAnchorPosition:[T.sphere.position.x,T.sphere.position.y,T.sphere.position.z]});window.__era4R4Materials={config:k,diagnostics:d};let f=A.applyConfig(j,{tier:e.resolvedTier,postChain:n.postChain});window.__era4R5Post={config:j,diagnostics:f,setConfig:e=>(j={...j,...e},tf(!0),A.diagnostics),renderOrbitFrame:(e,t)=>(on=t,A.setTime(e),D.setTime(e),ra(),A.diagnostics),measureSinglePassMs:(e=2,t=8)=>{let n=h.getContext();for(let t=0;t<e;t++)A.render(_,y,()=>{D.renderOverlay(y)}),n.finish();let r=performance.now();for(let e=0;e<t;e++)A.render(_,y,()=>{D.renderOverlay(y)}),n.finish();return Number(((performance.now()-r)/t).toFixed(3))}},M.applyConfig(N);let p=b({resolvedTier:e.resolvedTier,render:{pathTraceSamples:n.pathTraceSamples}},ue);return window.__era4R6AovPt={aovConfig:N,ptConfig:ue,ptBudget:p,setAovConfig:e=>(N=M.applyConfig({...N,...e}),ra(),N),captureAllPasses:()=>M.captureAllPasses(_,y),exportPassPNG:e=>M.exportPassPNG(e),renderContactSheetPNG:()=>M.renderContactSheetPNG(),renderPathTracedStill:e=>{let t=dd();return dl(t.resolvedTier,t.config.render.pathTraceSamples,{...ue,...e})}},window.__era4R7Demo={enableCombinedShowcase:()=>{P={...P,iblPreset:`studio`,envIntensity:1.2,shadows:{...P.shadows,mode:`csm-pcss`},point:{...P.point,enabled:!0},spot:{...P.spot,enabled:!0}},O={...O,enabled:!0,preset:`atmospheric-studio`,fog:{...O.fog,mode:`height-exponential`,density:.045},godRays:{...O.godRays,enabled:!0,intensity:.72},clouds:{...O.clouds,enabled:!0,coverage:.48},spotCone:{...O.spotCone,enabled:!0,intensity:.95}},k={...k,enabled:!0,transmission:{...k.transmission,dispersion:.35,thicknessScale:1.2},caustics:{...k.caustics,enabled:!0,intensity:1.15},hair:{...k.hair,enabled:!0}},j={...j,enabled:!0,bloom:{...j.bloom,enabled:!0,intensity:.55,threshold:.76},dof:{...j.dof,enabled:!0,maxBlur:3.2},motionBlur:{...j.motionBlur,enabled:!1},grade:{...j.grade,exposure:1.06,contrast:1.08,saturation:1.08},lens:{...j.lens,vignetteEnabled:!0,vignetteIntensity:.25,grainEnabled:!0,grainIntensity:.03,chromaticAberrationEnabled:!0,chromaticAberrationIntensity:.0025},aaMode:`fxaa`},N=M.applyConfig({...N,enabled:!1}),tf(!0)},setTier:e=>{Z={...Z,mode:e},tf(!0);let t=dd();return{tier:t.resolvedTier,render:t.config.render,r3:D.diagnostics,r4:se.diagnostics,r5:A.diagnostics}},measureFrameMs:(e=2,t=8)=>{let n=h.getContext();for(let t=0;t<e;t++)A.render(_,y,()=>{D.renderOverlay(y)}),n.finish();let r=performance.now();for(let e=0;e<t;e++)A.render(_,y,()=>{D.renderOverlay(y)}),n.finish();return Number(((performance.now()-r)/t).toFixed(3))},renderOrbitFrame:(e,t)=>{on=t,D.setTime(e),A.setTime(e),ra()}},{effectivePixelRatio:r,shadowMapSize:s.shadowMapSize}}function tf(e=!0){ad.value=Z.mode,sd.value=String(Z.targetFps);let r=dd(),i=ef(r),a=r.config.render,o=r.auto?` · auto basis ${r.auto.basis} (${r.auto.reasons.join(`; `)})`:``;cd.textContent=`mode ${su[r.requestedMode]} -> resolved ${su[r.resolvedTier]} · scale ${a.renderScale}× (eff DPR ${i.effectivePixelRatio.toFixed(2)}) · shadow ${i.shadowMapSize}/${a.shadowCascades}c · vol ${a.volumetricSteps} · post ${a.postChain} · hair ${Math.round(a.hairStrandRatio*100)}% (${a.hairMode}) · PT ${a.pathTraceSamples}spp · IBL ${a.envIblResolution} · config hash ${r.configHash}${o}`;let s=Y(`table`);s.style.cssText=`border-collapse:collapse;width:100%;font-size:11px;margin-top:4px`;let c=Y(`tr`);for(let e of[`Render knob`,`Effective`,`Requested`,`Source`]){let t=Y(`th`,void 0,e);t.style.cssText=`text-align:left;border-bottom:1px solid #39424f;padding:2px 5px`,c.append(t)}s.append(c);for(let e of en){let t=r.provenance[e.path],n=Y(`tr`);for(let r of[e.path,String(t.effective),String(t.requested),t.reason?`${t.source} (${t.reason})`:t.source]){let e=Y(`td`,void 0,r);e.style.cssText=`border-bottom:1px solid #232a35;padding:2px 5px`,n.append(e)}s.append(n)}ld.replaceChildren(s),window.__era4RenderQuality={requestedMode:r.requestedMode,resolvedTier:r.resolvedTier,targetFps:r.config.quality.targetFps,configHash:r.configHash,effectivePixelRatio:i.effectivePixelRatio,shadowMapSize:i.shadowMapSize,render:a,auto:r.auto,measuredFrameMs:td??null,canonicalHash:t.canonicalHash()},n&&e&&ra()}let nf=!1,rf=0,af=null;ad.addEventListener(`change`,()=>{Z={...Z,mode:ad.value},la(Z),i=`quality tier ${su[Z.mode]}`,tf(!0),ig.textContent=D.diagnostics.budget.diagnostic;{let e=se.diagnostics;r_.textContent=`transmission: ${e.transmissionMethod} (dispersion ${e.dispersionApplied.toFixed(2)}, glass objs ${e.transmissiveObjectCount}) · caustics: ${e.causticsActive?`on (${e.causticsMethod})`:`off`} · ${e.hair.diagnostic}`}u1.textContent=A.diagnostics.budget.diagnostic,$(!1)}),sd.addEventListener(`change`,()=>{Z={...Z,targetFps:Number(sd.value)===30?30:60},la(Z),i=`target FPS ${Z.targetFps}`,tf(!0),$(!1)});let of=X(Y(`button`,void 0,`Benchmark render tiers (ms/frame)`),`era4-tier-benchmark`);of.type=`button`,of.addEventListener(`click`,()=>{(function(){let e=performance.now();if(nf){rf++;let e=window.__era4RenderBenchmark;e&&(e.ignoredClicks=rf);return}nf=!0,rf=0,af&&(af.disabled=!0),ud.textContent=`render tier benchmark: running (bounded async, per-tier budget 12000 ms, total budget 45000 ms)…`;let t=performance.now()-e;window.__era4RenderBenchmark={status:`running`,ackMs:t,ignoredClicks:0,glRenderer:``,warmupFrames:2,timedFrames:8,rows:[]},setTimeout(()=>{{let e=t,n=h.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`),i=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),a=l.clientWidth||640;window.__era4RenderBenchmark={status:`running`,ackMs:e,ignoredClicks:0,glRenderer:i,warmupFrames:2,timedFrames:8,rows:[]},(async()=>{try{let t=await sa({tiers:ut,warmupFrames:2,timedFrames:8,perTierBudgetMs:12e3,totalBudgetMs:45e3,setupTier:e=>{let t=ef(dd(e));return h.setSize(a,320,!1),y.aspect=a/320,y.updateProjectionMatrix(),{effectivePixelRatio:t.effectivePixelRatio,shadowMapSize:t.shadowMapSize,backingWidth:h.domElement.width,backingHeight:h.domElement.height}},renderFrame:()=>{A.render(_,y,()=>{D.renderOverlay(y)}),n.finish()},yieldControl:()=>new Promise(e=>{setTimeout(e,0)}),now:()=>performance.now(),onProgress:e=>{ud.textContent=`render tier benchmark: running ${e.tier} ${e.phase} (${e.rowsCompleted}/${ut.length} tiers done, ${Math.round(e.elapsedMs)} ms elapsed, bounded)…`}}),r={};for(let e of t.rows)e.msPerFrame!==null&&(r[e.tier]=e.msPerFrame);td=r,ud.textContent=[`measured render ms/frame (up to 8 timed + 2 warmup, gl.finish(), bounded async) · GL: ${i}:`,...t.rows.map(e=>`${su[e.tier]}: `+(e.msPerFrame===null?`no timed frame completed (${e.status})`:`${e.msPerFrame.toFixed(3)} ms/frame over ${e.timedFramesCompleted} timed frame(s)`)+` [${e.status}] (canvas ${e.backingWidth}×${e.backingHeight}, effDPR ${e.effectivePixelRatio.toFixed(2)}, shadow ${e.shadowMapSize})`),`total ${Math.round(t.totalMs)} ms · ack ${e.toFixed(2)} ms · ignored repeat clicks ${rf}`,`Note: headless SwiftShader numbers are software rasterizer timings, NOT device GPU evidence.`].join(`
`),window.__era4RenderBenchmark={status:t.budgetExceeded?`budget-exceeded`:`done`,ackMs:e,ignoredClicks:rf,glRenderer:i,warmupFrames:2,timedFrames:8,rows:t.rows,totalMs:t.totalMs,perTierBudgetMs:t.perTierBudgetMs,totalBudgetMs:t.totalBudgetMs}}catch(t){let n=t instanceof Error?t.message:String(t);ud.textContent=`render tier benchmark: failed — ${n}`,window.__era4RenderBenchmark={status:`failed`,ackMs:e,ignoredClicks:rf,glRenderer:i,warmupFrames:2,timedFrames:8,rows:[],error:n}}finally{nf=!1,af&&(af.disabled=!1),await new Promise(e=>{setTimeout(e,0)}),tf(!0)}})()}},0)})()}),rd.append(of),af=of,rd.prepend(id,od),nd.append(rd,cd,ld,ud);let sf=function(e){if(typeof window>`u`)return()=>{};let t=t=>{let n=t.detail;n&&e(n)},n=t=>{if(t.key===`han-sim-quality-v1`)try{e(lt(t.newValue))}catch{}};return window.addEventListener(ca,t),window.addEventListener(`storage`,n),()=>{window.removeEventListener(ca,t),window.removeEventListener(`storage`,n)}}(e=>{Z=e,tf(!0)});da().then(e=>{ed=e,tf(!1)});let cf=oa(`Lighting / IBL / Shadows (Phase R2)`);cf.setAttribute(`data-testid`,`era4-r2-lighting-section`);let lf=Y(`div`,`era1-row`),uf=Y(`label`,`era1-inline`,`Shadow mode `),df=X(Y(`select`),`era4-r2-shadow-mode`);for(let[e,t]of[[`pcf`,`PCF (baseline)`],[`csm-pcf`,`CSM + PCF`],[`csm-pcss`,`CSM + PCSS (contact hardening approx)`],[`off`,`Off`]]){let n=Y(`option`,void 0,t);n.value=e,df.append(n)}df.value=P.shadows.mode,uf.append(df);let ep=Y(`label`,`era1-inline`,`HDRI/IBL `),tp=X(Y(`select`),`era4-r2-ibl-preset`);for(let[e,t]of[[`none`,`None (baseline)`],[`studio`,`Studio Softbox HDR`],[`outdoor-sky`,`Outdoor Sky HDR`],[`sunset-warm`,`Sunset Warm HDR`],[`night-rim`,`Night Rim HDR`]]){let n=Y(`option`,void 0,t);n.value=e,tp.append(n)}tp.value=P.iblPreset,ep.append(tp),lf.append(uf,ep);let np=Y(`div`,`era1-row`),rp=Y(`label`,`era1-inline`,`PCSS light size `),ip=X(Y(`input`),`era4-r2-pcss-size`);ip.type=`range`,ip.min=`0.05`,ip.max=`1.5`,ip.step=`0.05`,ip.value=String(P.shadows.pcssLightSize),rp.append(ip);let ap=Y(`label`,`era1-inline`,`Shadow bias `),op=X(Y(`input`),`era4-r2-shadow-bias`);op.type=`range`,op.min=`-0.004`,op.max=`0.001`,op.step=`0.0001`,op.value=String(P.shadows.bias),ap.append(op);let sp=Y(`label`,`era1-inline`,`Env intensity `),cp=X(Y(`input`),`era4-r2-env-intensity`);cp.type=`range`,cp.min=`0`,cp.max=`3`,cp.step=`0.1`,cp.value=String(P.envIntensity),sp.append(cp),np.append(rp,ap,sp);let lp=P.shadows.soft??ce,up=(e,t,n,r,i,a,o)=>{let s=Y(`label`,`era1-inline`,`${e} `),c=X(Y(`input`),t);return c.type=`range`,c.min=n,c.max=r,c.step=i,c.value=String(a),c.addEventListener(`input`,()=>{o(Number(c.value)),cm(!0)}),s.append(c),s},dp=e=>{P={...P,shadows:{...P.shadows,soft:{...P.shadows.soft??ce,...e}}}},em=Y(`div`,`era1-row`);em.append(up(`Shadow radius`,`era4-r2-shadow-radius`,`0`,`16`,`0.5`,lp.radius,e=>dp({radius:e})),up(`Softness`,`era4-r2-shadow-softness`,`0`,`1`,`0.05`,lp.softness,e=>dp({softness:e})),up(`Normal bias`,`era4-r2-shadow-normal-bias`,`0`,`0.2`,`0.005`,P.shadows.normalBias,e=>{P={...P,shadows:{...P.shadows,normalBias:e}}}),up(`Contact shadow`,`era4-r2-contact-strength`,`0`,`1`,`0.05`,lp.contactStrength,e=>dp({contactStrength:e,contactEnabled:e>0})),up(`Cascade blend`,`era4-r2-cascade-blend`,`0`,`0.5`,`0.05`,lp.cascadeBlend,e=>dp({cascadeBlend:e})));let tm=Y(`div`,`era1-row`),Q=(e,t,n)=>{let r=Y(`label`,`era1-inline`,`${e} `),i=X(Y(`input`),t);return i.type=`checkbox`,i.checked=n,r.append(i),{lb:r,inp:i}},nm=Q(`Point light`,`era4-r2-point-toggle`,P.point.enabled),rm=Q(`Spot light`,`era4-r2-spot-toggle`,P.spot.enabled),im=Y(`label`,`era1-inline`,`IES `),am=X(Y(`select`),`era4-r2-spot-ies`);for(let[e,t]of[[`narrow-downlight`,`Narrow Downlight`],[`wall-washer`,`Wall Washer`],[`uniform`,`Uniform`]]){let n=Y(`option`,void 0,t);n.value=e,am.append(n)}am.value=P.spot.iesProfile,im.append(am);let om=Q(`Rect Area (LTC approx, no shadow)`,`era4-r2-rect-toggle`,P.rectArea.enabled);tm.append(nm.lb,rm.lb,im,om.lb);let sm=X(Y(`div`,`era4-diagnostic`),`era4-r2-lighting-status`);function cm(e=!0){tf(e);let t=ie.diagnostics,n=t.iblPrecision?`${t.iblPrecision.precision} (${t.iblPrecision.bitsPerChannel}-bit${t.iblPrecision.hdrCapable?` HDR`:` LDR`})@${t.iblResolution}`:`none`;sm.textContent=`shadows ${t.shadowMode} (${t.activeCascades}c @ ${t.shadowMapSize}px, bias ${P.shadows.bias}, pcssSize ${P.shadows.pcssLightSize}, radius ${t.softRadius}, contact ${t.contactEnabled?`on`:`off`}, blend ${t.cascadeBlend}, snap ${t.texelSnap?`on`:`off`}) · IBL ${t.iblPreset} [${n}, envInt ${P.envIntensity.toFixed(1)}] · local [point:${t.localLights.point?`on`:`off`}, spot:${t.localLights.spot?`on(${t.localLights.spotIes})`:`off`}, rectArea:${t.localLights.rectArea?`on(${t.localLights.rectAreaLabel})`:`off`}]`}sm.setAttribute(`role`,`status`),df.addEventListener(`change`,()=>{P={...P,shadows:{...P.shadows,mode:df.value}},cm(!0)}),tp.addEventListener(`change`,()=>{P={...P,iblPreset:tp.value},cm(!0)}),ip.addEventListener(`input`,()=>{P={...P,shadows:{...P.shadows,pcssLightSize:Number(ip.value)}},cm(!0)}),op.addEventListener(`input`,()=>{P={...P,shadows:{...P.shadows,bias:Number(op.value)}},cm(!0)}),cp.addEventListener(`input`,()=>{P={...P,envIntensity:Number(cp.value)},cm(!0)}),nm.inp.addEventListener(`change`,()=>{P={...P,point:{...P.point,enabled:nm.inp.checked}},cm(!0)}),rm.inp.addEventListener(`change`,()=>{P={...P,spot:{...P.spot,enabled:rm.inp.checked}},cm(!0)}),am.addEventListener(`change`,()=>{P={...P,spot:{...P.spot,iesProfile:am.value}},cm(!0)}),om.inp.addEventListener(`change`,()=>{P={...P,rectArea:{...P.rectArea,enabled:om.inp.checked}},cm(!0)}),cf.append(lf,np,em,tm,sm);let lm=oa(`Volumetrics (Phase R3)`);lm.setAttribute(`data-testid`,`era4-r3-volumetrics-section`);let um=Y(`div`,`era1-row`),dm=Q(`Enable volumetrics`,`era4-r3-enabled`,O.enabled),eh=Y(`label`,`era1-inline`,`Preset `),th=X(Y(`select`),`era4-r3-preset`);for(let[e,t]of[[`off`,`Off (baseline)`],[`atmospheric-studio`,`Atmospheric Studio`],[`dramatic-godrays`,`Dramatic God Rays`],[`night-spot-fog`,`Night Spot + Fog`]]){let n=Y(`option`,void 0,t);n.value=e,th.append(n)}th.value=O.preset,eh.append(th);let nh=Y(`label`,`era1-inline`,`Fog `),rh=X(Y(`select`),`era4-r3-fog-mode`);for(let[e,t]of[[`off`,`Off`],[`exponential`,`Exponential`],[`height-exponential`,`Height-Exponential`]]){let n=Y(`option`,void 0,t);n.value=e,rh.append(n)}rh.value=O.fog.mode,nh.append(rh),um.append(dm.lb,eh,nh);let ih=Y(`div`,`era1-row`),ah=Q(`God rays (analytic ray-march approx)`,`era4-r3-godrays-toggle`,O.godRays.enabled),oh=Q(`Clouds (procedural fBm)`,`era4-r3-clouds-toggle`,O.clouds.enabled),sh=Q(`Spot cone (ray-march HG)`,`era4-r3-spotcone-toggle`,O.spotCone.enabled),ch=Q(`Temporal EMA approx`,`era4-r3-temporal-toggle`,O.temporal.enabled),lh=Q(`Low-tier disable ray-march`,`era4-r3-low-disable`,O.lowTierDisableRaymarch);ih.append(ah.lb,oh.lb,sh.lb,ch.lb,lh.lb);let uh=Y(`div`,`era1-row`);function dh(e,t,n,r,i,a){let o=Y(`label`,`era1-inline`,`${e} `),s=X(Y(`input`),t);return s.type=`range`,s.min=String(n),s.max=String(r),s.step=String(i),s.value=String(a),o.append(s),{lb:o,inp:s}}let eg=dh(`Fog density`,`era4-r3-fog-density`,0,.2,.005,O.fog.density),tg=dh(`Noise`,`era4-r3-noise-strength`,0,1,.05,O.godRays.noiseStrength),ng=dh(`Shaft intensity`,`era4-r3-godrays-intensity`,0,2.5,.05,O.godRays.intensity),rg=dh(`Cloud coverage`,`era4-r3-clouds-coverage`,0,1,.05,O.clouds.coverage);uh.append(eg.lb,tg.lb,ng.lb,rg.lb);let ig=X(Y(`div`,`era4-diagnostic`),`era4-r3-volumetrics-status`);function ag(e=!0){tf(e);let t=D.diagnostics;ig.textContent=t.budget.diagnostic}ig.setAttribute(`role`,`status`),dm.inp.addEventListener(`change`,()=>{O={...O,enabled:dm.inp.checked},ag(!0)}),th.addEventListener(`change`,()=>{let e=th.value;O={...le[e],lowTierDisableRaymarch:O.lowTierDisableRaymarch},dm.inp.checked=O.enabled,th.value=O.preset,rh.value=O.fog.mode,ah.inp.checked=O.godRays.enabled,oh.inp.checked=O.clouds.enabled,sh.inp.checked=O.spotCone.enabled,ch.inp.checked=O.temporal.enabled,lh.inp.checked=O.lowTierDisableRaymarch,eg.inp.value=String(O.fog.density),tg.inp.value=String(O.godRays.noiseStrength),ng.inp.value=String(O.godRays.intensity),rg.inp.value=String(O.clouds.coverage),ag(!0)}),rh.addEventListener(`change`,()=>{O={...O,fog:{...O.fog,mode:rh.value}},ag(!0)}),ah.inp.addEventListener(`change`,()=>{O={...O,godRays:{...O.godRays,enabled:ah.inp.checked}},ag(!0)}),oh.inp.addEventListener(`change`,()=>{O={...O,clouds:{...O.clouds,enabled:oh.inp.checked}},ag(!0)}),sh.inp.addEventListener(`change`,()=>{O={...O,spotCone:{...O.spotCone,enabled:sh.inp.checked}},ag(!0)}),ch.inp.addEventListener(`change`,()=>{O={...O,temporal:{...O.temporal,enabled:ch.inp.checked}},ag(!0)}),lh.inp.addEventListener(`change`,()=>{O={...O,lowTierDisableRaymarch:lh.inp.checked},ag(!0)}),eg.inp.addEventListener(`input`,()=>{O={...O,fog:{...O.fog,density:Number(eg.inp.value)}},ag(!0)}),tg.inp.addEventListener(`input`,()=>{O={...O,godRays:{...O.godRays,noiseStrength:Number(tg.inp.value)}},ag(!0)}),ng.inp.addEventListener(`input`,()=>{O={...O,godRays:{...O.godRays,intensity:Number(ng.inp.value)}},ag(!0)}),rg.inp.addEventListener(`input`,()=>{O={...O,clouds:{...O.clouds,coverage:Number(rg.inp.value)}},ag(!0)}),lm.append(um,ih,uh,ig);let og=oa(`Materials Depth: Transmission / Caustics / Hair (Phase R4)`);og.setAttribute(`data-testid`,`era4-r4-materials-section`);let sg=Y(`div`,`era1-row`),cg=Q(`Enable Phase R4 materials`,`era4-r4-enabled`,k.enabled),lg=Q(`Caustics (projected analytic approx)`,`era4-r4-caustics-toggle`,k.caustics.enabled),ug=Q(`Hair groom (Kajiya-Kay approx)`,`era4-r4-hair-toggle`,k.hair.enabled);sg.append(cg.lb,lg.lb,ug.lb);let dg=Y(`div`,`era1-row`),e_=dh(`Dispersion`,`era4-r4-dispersion`,0,2,.05,k.transmission.dispersion),t_=dh(`Caustics intensity`,`era4-r4-caustics-intensity`,0,3,.05,k.caustics.intensity),n_=dh(`Hair roughness`,`era4-r4-hair-roughness`,.05,.9,.05,k.hair.roughness);dg.append(e_.lb,t_.lb,n_.lb);let r_=X(Y(`div`,`era4-diagnostic`),`era4-r4-materials-status`);function i_(e=!0){tf(e);let t=se.diagnostics;r_.textContent=`transmission: ${t.transmissionMethod} (dispersion ${t.dispersionApplied.toFixed(2)}, glass objs ${t.transmissiveObjectCount}) · caustics: ${t.causticsActive?`on (${t.causticsMethod})`:`off`} · ${t.hair.diagnostic}`}r_.setAttribute(`role`,`status`),cg.inp.addEventListener(`change`,()=>{k={...k,enabled:cg.inp.checked},i_(!0)}),lg.inp.addEventListener(`change`,()=>{k={...k,caustics:{...k.caustics,enabled:lg.inp.checked}},i_(!0)}),ug.inp.addEventListener(`change`,()=>{k={...k,hair:{...k.hair,enabled:ug.inp.checked}},i_(!0)}),e_.inp.addEventListener(`input`,()=>{k={...k,transmission:{...k.transmission,dispersion:Number(e_.inp.value)}},i_(!0)}),t_.inp.addEventListener(`input`,()=>{k={...k,caustics:{...k.caustics,intensity:Number(t_.inp.value)}},i_(!0)}),n_.inp.addEventListener(`input`,()=>{k={...k,hair:{...k.hair,roughness:Number(n_.inp.value)}},i_(!0)}),og.append(sg,dg,r_);let a_=oa(`Post-Processing Chain (Phase R5)`);a_.setAttribute(`data-testid`,`era4-r5-post-section`);let o_=Y(`div`,`era1-row`),s_=Q(`Enable post chain`,`era4-r5-enabled`,j.enabled),c_=Q(`Kawase Bloom`,`era4-r5-bloom-toggle`,j.bloom.enabled),l_=Q(`DOF (Vogel bokeh approx)`,`era4-r5-dof-toggle`,j.dof.enabled),u_=Q(`Motion Blur (cam-vel fallback)`,`era4-r5-mblur-toggle`,j.motionBlur.enabled);o_.append(s_.lb,c_.lb,l_.lb,u_.lb);let d_=Y(`div`,`era1-row`),e1=Q(`Vignette`,`era4-r5-vignette-toggle`,j.lens.vignetteEnabled),t1=Q(`Film Grain`,`era4-r5-grain-toggle`,j.lens.grainEnabled),n1=Q(`Chromatic Aberration`,`era4-r5-ca-toggle`,j.lens.chromaticAberrationEnabled),r1=Y(`label`,`era1-inline`,`AA `),i1=X(Y(`select`),`era4-r5-aa-mode`);for(let[e,t]of[[`none`,`None`],[`fxaa`,`FXAA`],[`smaa`,`SMAA (edge-blend approx)`],[`taa`,`TAA (EMA clamped approx)`]]){let n=Y(`option`,void 0,t);n.value=e,i1.append(n)}i1.value=j.aaMode,r1.append(i1),d_.append(e1.lb,t1.lb,n1.lb,r1);let a1=Y(`div`,`era1-row`),o1=dh(`Exposure`,`era4-r5-exposure`,.3,2.5,.05,j.grade.exposure),s1=dh(`Contrast`,`era4-r5-contrast`,.5,1.8,.05,j.grade.contrast),c1=dh(`Saturation`,`era4-r5-saturation`,0,2,.05,j.grade.saturation),l1=dh(`Bloom`,`era4-r5-bloom-intensity`,0,2,.05,j.bloom.intensity);a1.append(o1.lb,s1.lb,c1.lb,l1.lb);let u1=X(Y(`div`,`era4-diagnostic`),`era4-r5-post-status`);function d1(e=!0){tf(e),u1.textContent=A.diagnostics.budget.diagnostic}u1.setAttribute(`role`,`status`),s_.inp.addEventListener(`change`,()=>{j={...j,enabled:s_.inp.checked},d1(!0)}),c_.inp.addEventListener(`change`,()=>{j={...j,bloom:{...j.bloom,enabled:c_.inp.checked}},d1(!0)}),l_.inp.addEventListener(`change`,()=>{j={...j,dof:{...j.dof,enabled:l_.inp.checked}},d1(!0)}),u_.inp.addEventListener(`change`,()=>{j={...j,motionBlur:{...j.motionBlur,enabled:u_.inp.checked}},d1(!0)}),e1.inp.addEventListener(`change`,()=>{j={...j,lens:{...j.lens,vignetteEnabled:e1.inp.checked}},d1(!0)}),t1.inp.addEventListener(`change`,()=>{j={...j,lens:{...j.lens,grainEnabled:t1.inp.checked}},d1(!0)}),n1.inp.addEventListener(`change`,()=>{j={...j,lens:{...j.lens,chromaticAberrationEnabled:n1.inp.checked}},d1(!0)}),i1.addEventListener(`change`,()=>{j={...j,aaMode:i1.value},d1(!0)}),o1.inp.addEventListener(`input`,()=>{j={...j,grade:{...j.grade,exposure:Number(o1.inp.value)}},d1(!0)}),s1.inp.addEventListener(`input`,()=>{j={...j,grade:{...j.grade,contrast:Number(s1.inp.value)}},d1(!0)}),c1.inp.addEventListener(`input`,()=>{j={...j,grade:{...j.grade,saturation:Number(c1.inp.value)}},d1(!0)}),l1.inp.addEventListener(`input`,()=>{j={...j,bloom:{...j.bloom,intensity:Number(l1.inp.value)}},d1(!0)}),a_.append(o_,d_,a1,u1);let e0=oa(`Render Passes / AOV & Path-Traced Still (Phase R6)`),t0=Y(`div`,`era4-row`),n0=(()=>{let e=Y(`label`,`era4-check`),t=X(Y(`input`),`era4-r6-aov-enable`);return t.type=`checkbox`,t.checked=N.enabled,e.append(t,document.createTextNode(` AOV Inspector`)),{lbl:e,inp:t}})(),r0=X(Y(`select`,`era4-select`),`era4-r6-pass-select`);for(let e of[...ot,`composited`]){let t=Y(`option`,void 0,g[e]);t.value=e,r0.append(t)}r0.value=N.activePass;let i0=X(Y(`button`,`era4-btn`,`Export AOV PNG`),`era4-r6-export-png`),a0=X(Y(`button`,`era4-btn`,`AOV Contact Sheet`),`era4-r6-contact-sheet`);t0.append(n0.lbl,r0,i0,a0);let o0=Y(`div`,`era4-row`),s0=(()=>{let e=Y(`label`,`era4-check`),t=X(Y(`input`),`era4-r6-pt-denoise`);return t.type=`checkbox`,t.checked=ue.denoise,e.append(t,document.createTextNode(` Denoise Still`)),{lbl:e,inp:t}})(),c0=X(Y(`button`,`era4-btn`,`Render Path-Traced Still (CPU)`),`era4-r6-pt-render`);o0.append(s0.lbl,c0);let l0=X(Y(`div`,`era4-diagnostic`),`era4-r6-status`),u0=X(Y(`img`),`era4-r6-preview`);function d0(e=!0){N=M.applyConfig(N);let t=dd(),n=b({resolvedTier:t.resolvedTier,render:{pathTraceSamples:t.config.render.pathTraceSamples}},ue);l0.textContent=`${n.diagnostic} · AOV=${N.enabled?N.activePass:`off`}`,e&&ra()}u0.style.maxWidth=`100%`,u0.style.display=`none`,u0.style.marginTop=`6px`,u0.style.borderRadius=`4px`,u0.alt=`Phase R6 AOV or Path-Traced Still preview`,n0.inp.addEventListener(`change`,()=>{N={...N,enabled:n0.inp.checked},d0(!0)}),r0.addEventListener(`change`,()=>{N={...N,activePass:r0.value,enabled:!0},n0.inp.checked=!0,d0(!0)}),i0.addEventListener(`click`,()=>{M.captureAllPasses(_,y);let e=M.exportPassPNG(N.activePass);u0.src=e,u0.style.display=`block`,l0.textContent=`Exported AOV PNG (${N.activePass}) · ${Math.round(e.length/1024)} KB data URL`}),a0.addEventListener(`click`,()=>{let e=M.captureAllPasses(_,y),t=M.renderContactSheetPNG();u0.src=t,u0.style.display=`block`,l0.textContent=`Captured ${e.passesCaptured.length} AOV passes + compositor (vs beauty meanAbs=${e.compositorVsBeautyMeanAbs})`}),s0.inp.addEventListener(`change`,()=>{ue={...ue,denoise:s0.inp.checked},d0(!1)}),c0.addEventListener(`click`,()=>{let e=dd(),t=dl(e.resolvedTier,e.config.render.pathTraceSamples,ue);u0.src=t.comparisonDataUrl,u0.style.display=`block`,l0.textContent=`Path-Traced Still (${t.summary.tier}, ${t.summary.samplesCompleted} spp, ${t.summary.elapsedMs} ms, meanVar=${t.summary.finalMeanVariance}, denoised=${t.summary.denoised}) · ${t.summary.backendLabel}`}),e0.append(t0,o0,l0,u0);let ev=oa(`Canonical core state`),tv=X(Y(`div`,`era4-diagnostic`),`era4-canonical-hash`),nv=X(Y(`div`,`era4-diagnostic`),`era4-core-diagnostic`),rv=X(Y(`pre`,`era4-canonical-json`),`era4-canonical-json`);ev.append(tv,nv,rv),o.append(s,l,...ia,u,d,p);function $(e=!0){for(let e of eu)an(e),lo[e].classList.toggle(`sel`,e===t.selected);(function(){S.intensity=t.sunIntensity;let e=t.sunDirection;S.position.set(-e[0]*8,-e[1]*8,-e[2]*8),x.intensity=t.hemiIntensity,h.shadowMap.enabled=t.shadowsOn,S.castShadow=t.shadowsOn,_.background=new B(r);for(let e of eu)re[e].needsUpdate=!0;C.needsUpdate=!0})(),k.enabled&&tf(!1),ul.classList.toggle(`sel`,!z()),tu.classList.toggle(`sel`,z());let a=uo(),o=t.canonicalHash();tv.textContent=`canonical hash ${o}`;let s=t.textures.list().map(e=>`${e.descriptor.id}:${e.state}/refs${e.refCount}/${e.estimatedBytes}B`).join(`, `),c=t.ledger.leakReport();nv.textContent=`textures [${s}] · ledger live ${c.liveCount} disposed ${c.disposedCount} · switch ${t.switchMachine.state} (active ${t.switchMachine.activeAdapter}, history ${t.switchMachine.history.length}, state losses ${t.switchMachine.projectStateLosses})`;let l=f(a);ss.textContent=`transmission ${l.transmission.toFixed(2)} · ior ${l.ior.toFixed(2)} · thickness ${l.thickness.toFixed(2)}m · attenuation ${ru(l.attenuationColor)}@${l.attenuationDistance}m · Three MeshPhysicalMaterial transmission path · Babylon subSurface refraction path`,rv.textContent=`material ${t.selected}: ${t.serializedMaterial(t.selected)}
graph: ${t.serializedGraph()}`;let d=z();u.textContent=`selected ${t.selected} · preset ${a.name??`custom`} · color ${ru([a.baseColor[0],a.baseColor[1],a.baseColor[2]])} · metallic ${a.metallic.toFixed(2)} · roughness ${a.roughness.toFixed(2)} · emissive ${t.emissiveHex(t.selected)}×${t.emissiveIntensity(t.selected).toFixed(2)} · opacity ${a.baseColor[3].toFixed(2)} · transmission ${l.transmission.toFixed(2)}/ior ${l.ior.toFixed(2)} · texture ${a.textures.baseColor===null?`off`:t.texturePattern} · sun ${t.sunIntensity.toFixed(2)}@${t.sunAngleDegrees.toFixed(0)}° · hemi ${t.hemiIntensity.toFixed(2)} · shadows ${t.shadowsOn?`on`:`off`} · bg ${r} · renderer `+(d?`babylon (diagnostic real render, Three production)`:`three (production)`)+` · nodes ${t.graph.nodes.length} · canonical hash ${o}`+(i?` · ${i}`:``),li(),n&&e&&ra()}let iv=e=>{n=e,o.hidden=!e,a.setAttribute(`aria-expanded`,String(e)),e&&$()};return a.addEventListener(`click`,()=>iv(!n)),c.addEventListener(`click`,()=>iv(!1)),ec(),cm(!1),ag(!1),i_(!1),d1(!1),d0(!1),$(),{dispose(){sf(),ie.dispose(),D.dispose(),se.dispose(),A.dispose(),M.dispose(),a.remove(),o.remove(),t.dispose()}}}export{n as mountEra4Panel};