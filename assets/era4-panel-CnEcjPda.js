const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RectAreaLightUniformsLib-wzkg6sxN.js","./index-Bta_kys-.js","./rolldown-runtime-9C0vUP4u.js","./index-DfEtcPeQ.css","./babylon-preview-dVYl-Hy5.js","./vsm-rt-hair-sss-diag-CV7tGo3K.js"])))=>i.map(i=>d[i]);
import{$ as la,$t as nu,Ar as n,B as r,Bt as i,C as a,D as o,E as s,Gl as c,Gn as l,Hl as u,Jl as d,Jt as f,K as p,Kl as m,Nt as h,Pr as g,Pt as _,Qt as v,S as y,St as b,Tr as x,Tt as S,Vt as C,Wl as w,Xd as T,Xn as ee,Xt as te,Yl as ne,Yt as E,Zd as D,_d as O,ac as re,ad as k,ar as ie,cc as ae,cd as oe,ct as se,d as A,dc as ce,dd as le,f as ue,fc as de,fd as et,gd as tt,hd as j,ic as nt,id as M,k as rt,kr as it,lc as N,ld as P,m as at,mc as F,md as I,mr as L,oc as ot,od as R,or as z,pc as st,pd as ct,pr as lt,q as ut,ql as dt,rc as en,rr as tn,sc as nn,sd as rn,tt as an,u as on,uc as sn,ud as cn,un as ln,vd as un,w as dn,x as er,xr as tr,yd as nr}from"./index-Bta_kys-.js";import{n as rr,t as ir}from"./sim-panel-Dp8c-L9Z.js";var ar=`strands: opaque depth-write + shadow-map cast (no alpha-sort pop); low-tier cards: alpha-tested (alphaTest=0.45) depth-write + shadow-map cast (order-independent)`,or={enabled:!1,transmission:{dispersion:.45,thicknessScale:1.2,methodLabel:`three-physical-transmission-dispersion-pass`},caustics:{enabled:!0,intensity:1.35,sharpness:3.4,chromaticSpread:.5,methodLabel:`projected-analytic-caustic-map-approx`},hair:{enabled:!0,baseColorHex:`#3a2216`,tipColorHex:`#8c5634`,primaryShift:-.1,secondaryShift:.18,roughness:.28,authoredStrandCount:1200,segmentsPerStrand:6,guideCurveCount:24,shadingMethodLabel:`kajiya-kay-dual-lobe-anisotropic-approx`,shadowAndSortingDoc:ar}};function B(e,t,n){return Number.isFinite(e)?Math.max(t,Math.min(n,e)):t}function sr(e,t){return/^#[0-9a-fA-F]{6}$/.test(e)?e:t}function cr(e){return{enabled:!!e.enabled,transmission:{dispersion:B(e.transmission.dispersion,0,2),thicknessScale:B(e.transmission.thicknessScale,.1,4),methodLabel:`three-physical-transmission-dispersion-pass`},caustics:{enabled:!!e.caustics.enabled,intensity:B(e.caustics.intensity,0,3),sharpness:B(e.caustics.sharpness,1,8),chromaticSpread:B(e.caustics.chromaticSpread,0,1),methodLabel:`projected-analytic-caustic-map-approx`},hair:{enabled:!!e.hair.enabled,baseColorHex:sr(e.hair.baseColorHex,or.hair.baseColorHex),tipColorHex:sr(e.hair.tipColorHex,or.hair.tipColorHex),primaryShift:B(e.hair.primaryShift,-.5,.5),secondaryShift:B(e.hair.secondaryShift,-.5,.5),roughness:B(e.hair.roughness,.05,.9),authoredStrandCount:Math.round(B(e.hair.authoredStrandCount,64,4096)),segmentsPerStrand:Math.round(B(e.hair.segmentsPerStrand,4,12)),guideCurveCount:Math.round(B(e.hair.guideCurveCount,8,64)),shadingMethodLabel:`kajiya-kay-dual-lobe-anisotropic-approx`,shadowAndSortingDoc:ar}}}function lr(e,t,n,r){let i=cr(r),a=B(t,0,1);if(!(i.enabled&&i.hair.enabled))return{tier:e,active:!1,mode:n,strandRatio:a,authoredStrands:i.hair.authoredStrandCount,renderedStrands:0,renderedCards:0,segmentsPerStrand:i.hair.segmentsPerStrand,guideCurves:i.hair.guideCurveCount,totalHairVertices:0,shadingMethodLabel:i.hair.shadingMethodLabel,shadowAndSortingDoc:i.hair.shadowAndSortingDoc,diagnostic:`Hair off (tier ${e}: ${n}, ${Math.round(a*100)}%)`};let o=n===`cards`||a<=0,s=o?0:Math.max(16,Math.round(i.hair.authoredStrandCount*a)),c=o?36:0,l=(i.hair.segmentsPerStrand+1)*2,u=(s+c)*l;return{tier:e,active:!0,mode:o?`cards`:`strands`,strandRatio:a,authoredStrands:i.hair.authoredStrandCount,renderedStrands:s,renderedCards:c,segmentsPerStrand:i.hair.segmentsPerStrand,guideCurves:i.hair.guideCurveCount,totalHairVertices:u,shadingMethodLabel:i.hair.shadingMethodLabel,shadowAndSortingDoc:i.hair.shadowAndSortingDoc,diagnostic:o?`Hair (${e}): ${c} alpha-tested cards (0 strands, ${u} verts) · ${i.hair.shadingMethodLabel}`:`Hair (${e}): ${s}/${i.hair.authoredStrandCount} strands (${Math.round(a*100)}%, ${u} verts) · ${i.hair.shadingMethodLabel}`}}function ur(e,t=.76){let n=Math.max(8,Math.min(64,Math.round(e))),r=Math.PI*(3-Math.sqrt(5)),i=[];for(let e=0;e<n;e++){let a=.25+.73*(1-(e+.5)/n),o=Math.sqrt(Math.max(0,1-a*a)),s=r*e,c=Math.cos(s)*o,l=Math.sin(s)*o;i.push({root:[c*t,a*t,l*t],normal:[c,a,l],length:.42+.26*(1-a),curlPhase:e*1.6180339%(Math.PI*2)})}return i}var dr={none:`none`,fxaa:`fxaa-luma-edge`,smaa:`smaa-edge-blend-approx`,taa:`taa-ema-clamped-approx`},ei={enabled:!1,bloom:{enabled:!0,threshold:.72,intensity:.65,radius:1.8,methodLabel:`dual-filter-kawase-bloom`},dof:{enabled:!0,focusDistance:7.4,focusRange:2.2,maxBlur:5,methodLabel:`depth-coc-vogel-bokeh-approx`},motionBlur:{enabled:!0,intensity:.85,samples:8,methodLabel:`camera-reprojection-velocity-blur-fallback`},grade:{exposure:1.08,contrast:1.08,saturation:1.12,tonemapLabel:`aces-filmic-narkowicz`},lens:{vignetteEnabled:!0,vignetteIntensity:.38,grainEnabled:!0,grainIntensity:.045,chromaticAberrationEnabled:!0,chromaticAberrationIntensity:.0035},aaMode:`fxaa`};function V(e,t,n){return Number.isFinite(e)?Math.max(t,Math.min(n,e)):t}function ti(e){return{enabled:!!e.enabled,bloom:{enabled:!!e.bloom.enabled,threshold:V(e.bloom.threshold,0,3),intensity:V(e.bloom.intensity,0,2.5),radius:V(e.bloom.radius,.5,4),methodLabel:`dual-filter-kawase-bloom`},dof:{enabled:!!e.dof.enabled,focusDistance:V(e.dof.focusDistance,.5,40),focusRange:V(e.dof.focusRange,.2,20),maxBlur:V(e.dof.maxBlur,0,12),methodLabel:`depth-coc-vogel-bokeh-approx`},motionBlur:{enabled:!!e.motionBlur.enabled,intensity:V(e.motionBlur.intensity,0,2),samples:Math.round(V(e.motionBlur.samples,4,16)),methodLabel:`camera-reprojection-velocity-blur-fallback`},grade:{exposure:V(e.grade.exposure,.2,3),contrast:V(e.grade.contrast,.5,2),saturation:V(e.grade.saturation,0,2),tonemapLabel:`aces-filmic-narkowicz`},lens:{vignetteEnabled:!!e.lens.vignetteEnabled,vignetteIntensity:V(e.lens.vignetteIntensity,0,1),grainEnabled:!!e.lens.grainEnabled,grainIntensity:V(e.lens.grainIntensity,0,.25),chromaticAberrationEnabled:!!e.lens.chromaticAberrationEnabled,chromaticAberrationIntensity:V(e.lens.chromaticAberrationIntensity,0,.02)},aaMode:e.aaMode}}function ni(e,t,n){let r=ti(n);if(!r.enabled)return{tier:e,postChain:t,active:!1,bloomActive:!1,dofActive:!1,motionBlurActive:!1,vignetteActive:!1,grainActive:!1,chromaticAberrationActive:!1,effectiveAaMode:`none`,downgradedByTier:!1,diagnostic:`Post chain off (tier ${e}: ${t})`};let i=t===`tonemap-only`,a=r.bloom.enabled&&!i,o=r.dof.enabled&&t===`full`,s=r.motionBlur.enabled&&t===`full`,c=r.lens.vignetteEnabled&&!i,l=r.lens.grainEnabled&&t===`full`,u=r.lens.chromaticAberrationEnabled&&t===`full`,d=i&&(r.aaMode===`taa`||r.aaMode===`smaa`)?`fxaa`:r.aaMode,f=[];r.bloom.enabled&&!a&&f.push(`bloom`),r.dof.enabled&&!o&&f.push(`dof`),r.motionBlur.enabled&&!s&&f.push(`motionBlur`),r.lens.grainEnabled&&!l&&f.push(`grain`),r.lens.chromaticAberrationEnabled&&!u&&f.push(`CA`),r.aaMode!==d&&f.push(`AA(${r.aaMode}->${d})`);let p=f.length>0;return{tier:e,postChain:t,active:!0,bloomActive:a,dofActive:o,motionBlurActive:s,vignetteActive:c,grainActive:l,chromaticAberrationActive:u,effectiveAaMode:d,downgradedByTier:p,diagnostic:p?`TIER DIAGNOSTIC (${e}, ${t}): gated [${f.join(`, `)}] · active ACES + ${a?`Kawase bloom + `:``}AA=${dr[d]}`:`Active (${e}, ${t}): ACES + ${a?`Kawase bloom + `:``}${o?`DOF + `:``}${s?`cam-vel blur + `:``}AA=${dr[d]}`}}var ri=[`beauty`,`diffuse`,`specular`,`normal`,`depth`,`ao`,`emission`,`objectId`],ii={beauty:`Beauty (Direct)`,diffuse:`Diffuse (Albedo × Lambert)`,specular:`Specular (Highlight)`,normal:`Normal (World-Space)`,depth:`Depth (Linearized)`,ao:`AO (Screen-Space Hemisphere Approx)`,emission:`Emission (Self-Lit)`,objectId:`Object / Material ID`,composited:`Composited (Diffuse×AO + Spec + Emiss)`},ai={enabled:!1,activePass:`beauty`,aoRadius:.45,aoStrength:.85,depthNear:.5,depthFar:18,compositorAoWeight:.85,compositorSpecularWeight:1,compositorEmissionWeight:1},oi=`CPU Monte Carlo Path Tracer (analytic primitives + joint bilateral denoise; NOT Cycles)`,si={enabled:!1,width:320,height:180,maxBounces:4,denoise:!0,denoiseStrength:.75,samplesOverride:null},ci={ultra:5,high:4,medium:3,low:2};function li(e,t){let n=e.resolvedTier,r=e.render.pathTraceSamples,i=t.samplesOverride===null?r:Math.min(t.samplesOverride,r),a=Math.min(t.maxBounces,ci[n]),o=t.samplesOverride!==null&&t.samplesOverride>r,s=`TIER DIAGNOSTIC (${n}, ${i} spp, ${a} bounces): ${oi}`+(o?` · requested ${t.samplesOverride} spp capped to tier limit ${r}`:``);return{tier:n,targetSamples:i,maxBounces:a,denoiseAllowed:t.denoise,backend:`cpu-montecarlo-pathtracer`,diagnostic:s}}var ui=class{pixelCount;mean;m2;prevMean;count=0;constructor(e){this.pixelCount=e,this.mean=new Float64Array(e),this.m2=new Float64Array(e),this.prevMean=new Float64Array(e)}addFrameLuminance(e){this.count+=1;let t=this.count,n=0,r=0;for(let i=0;i<this.pixelCount;i++){let a=e[i]??0,o=this.mean[i]??0,s=a-o,c=o+s/t,l=a-c,u=(this.m2[i]??0)+s*l;if(this.mean[i]=c,this.m2[i]=u,t>1){let e=u/(t-1);n+=e/t;let a=c-(this.prevMean[i]??0);r+=a*a}this.prevMean[i]=c}return{meanVariance:t>1?n/this.pixelCount:1,rmsDelta:t>1?Math.sqrt(r/this.pixelCount):1}}};async function di(e){let t=Math.max(0,Math.floor(e.warmupFrames)),n=Math.max(1,Math.floor(e.timedFrames)),r=e.now(),i=[],a=!1;for(let o of e.tiers){await e.yieldControl();let s=e.now(),c=e.setupTier(o),l=e.now()-s,u=e.now(),d=0,f=0,p=0,m=!1,h=()=>e.now()-u>=e.perTierBudgetMs||e.now()-r>=e.totalBudgetMs;e.now()-r>=e.totalBudgetMs&&(m=!0);for(let n=0;n<t&&!m;n++){if(n>0&&h()){m=!0;break}e.renderFrame(),d++,e.onProgress?.({tier:o,phase:`warmup`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r}),await e.yieldControl()}if(!m)for(let t=0;t<n;t++){if(t>0&&h()||t===0&&d>0&&h()){m=!0;break}let n=e.now();e.renderFrame(),p+=e.now()-n,f++,e.onProgress?.({tier:o,phase:`timed`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r}),await e.yieldControl()}m&&(a=!0);let g=f===0?`no-timed-frames`:m?`budget-exceeded`:`complete`;i.push({tier:o,status:g,msPerFrame:f>0?Number((p/f).toFixed(3)):null,warmupFramesCompleted:d,timedFramesCompleted:f,setupMs:Number(l.toFixed(3)),effectivePixelRatio:c.effectivePixelRatio,shadowMapSize:c.shadowMapSize,backingWidth:c.backingWidth,backingHeight:c.backingHeight}),e.onProgress?.({tier:o,phase:`tier-done`,framesCompletedInTier:d+f,rowsCompleted:i.length,elapsedMs:e.now()-r})}return{rows:i,totalMs:e.now()-r,budgetExceeded:a,warmupFrames:t,timedFrames:n,perTierBudgetMs:e.perTierBudgetMs,totalBudgetMs:e.totalBudgetMs}}var ea=`han-quality-tier-change`;function ta(e){let t=ne(e);try{localStorage.setItem(ir,t)}catch{}typeof window<`u`&&window.dispatchEvent(new CustomEvent(ea,{detail:e}))}function na(e,t={}){let n={...rr(t.measuredMsPerStep)};if(typeof window<`u`&&Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio>0&&(n.devicePixelRatio=Math.min(8,window.devicePixelRatio)),e){let t=typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext;n.webgl2Available=t;try{let r=e.getParameter(e.MAX_TEXTURE_SIZE);Number.isInteger(r)&&r>=64&&(n.maxTextureSize=r);let i=e.getParameter(e.MAX_RENDERBUFFER_SIZE);if(Number.isInteger(i)&&i>=64&&(n.maxRenderbufferSize=i),t){let t=e.getParameter(e.MAX_COLOR_ATTACHMENTS);Number.isInteger(t)&&t>=1&&(n.maxColorAttachments=t)}let a=e.getExtension(`WEBGL_debug_renderer_info`),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);typeof o==`string`&&o.length>0&&(n.gpuRenderer=o)}catch{}}return t.webgpuAvailable!==void 0&&(n.webgpuAvailable=t.webgpuAvailable),t.measuredFrameMs&&(n.measuredFrameMs=t.measuredFrameMs),n}async function ra(){if(typeof navigator>`u`)return!1;let e=navigator.gpu,t=await on(e);return!!(t.adapter&&t.device)}var ia=!1,aa=null,oa=`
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
`;function sa(e,t){e.customProgramCacheKey=()=>`han-pcss-shadow-v2`,e.onBeforeCompile=e=>{e.uniforms.uHanPcssLightSize=t.uHanPcssLightSize,e.uniforms.uHanPcssEnabled=t.uHanPcssEnabled;let n=ue.shadowmap_pars_fragment.replace(`float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;`,`if ( uHanPcssEnabled > 0.5 ) {
        shadow = hanPcssShadow( shadowMap, shadowMapSize, shadowCoord.xyz );
      } else {
        float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;`).replace(`shadow = step( shadowCoord.z, depth );
				#endif`,`shadow = step( shadowCoord.z, depth );
				#endif
      }`);e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,`${oa}
${n}`)},e.needsUpdate=!0}var ca=class{scene;renderer;primarySun;cascadeLights=[];pointLight;spotLight;spotTarget;rectAreaLight=null;iesTexture=null;iesProfileId=null;envHandle=null;pcssUniforms={uHanPcssLightSize:{value:.35},uHanPcssEnabled:{value:0}};lastDiag;constructor(e,t,n){this.scene=e,this.renderer=t,this.primarySun=n,this.pointLight=new nu(0xffb978,14,14,2),this.pointLight.visible=!1,this.scene.add(this.pointLight),this.spotTarget=new f,this.scene.add(this.spotTarget),this.spotLight=new L(9226495,28,18,Math.PI/5,.45,2),this.spotLight.target=this.spotTarget,this.spotLight.visible=!1,this.scene.add(this.spotLight),this.lastDiag={shadowMode:`pcf`,activeCascades:1,cascadeSlices:[{near:.1,far:32}],shadowMapSize:n.shadow.mapSize.x,iblPreset:`none`,iblPrecision:null,iblResolution:0,localLights:{point:!1,spot:!1,spotIes:`uniform`,rectArea:!1,rectAreaLabel:`LTC-rect-area-no-shadow`}}}get diagnostics(){return this.lastDiag}clearCascades(){for(let e of this.cascadeLights)e.shadow.map?.dispose(),this.scene.remove(e.target),this.scene.remove(e);this.cascadeLights.length=0}apply(e,t){let n=F(e.shadows),i=Math.min(n.mapSize,t.maxTextureSize),a=t.shadowsEnabled&&n.mode!==`off`&&i>0;this.pcssUniforms.uHanPcssLightSize.value=n.pcssLightSize,this.pcssUniforms.uHanPcssEnabled.value=a&&n.mode===`csm-pcss`?1:0,this.renderer.shadowMap.enabled=a;let o=a&&n.mode===`csm-pcss`?0:1;this.renderer.shadowMap.type!==o&&(this.renderer.shadowMap.type=o,this.renderer.shadowMap.needsUpdate=!0);let s=a&&(n.mode===`csm-pcf`||n.mode===`csm-pcss`),c=s?sn(Math.max(.1,t.camera.near),Math.min(t.camera.far,n.maxDistance),n.cascades,n.splitLambda):[{index:0,near:t.camera.near,far:n.maxDistance}],u=t.sunDirection;if(this.primarySun.shadow.bias=n.bias,this.primarySun.shadow.normalBias=n.normalBias,!s||c.length<=1)this.clearCascades(),this.primarySun.intensity=t.sunIntensity,this.primarySun.castShadow=a,i>0&&this.primarySun.shadow.mapSize.x!==i&&(this.primarySun.shadow.mapSize.set(i,i),this.primarySun.shadow.map?.dispose(),this.primarySun.shadow.map=null,this.primarySun.shadow.needsUpdate=!0),this.primarySun.shadow.camera.left=-6,this.primarySun.shadow.camera.right=6,this.primarySun.shadow.camera.top=6,this.primarySun.shadow.camera.bottom=-6,this.primarySun.shadow.camera.updateProjectionMatrix();else{let e=c[0],r=Math.max(3.2,Math.min(8,e.far*.95));this.primarySun.intensity=t.sunIntensity,this.primarySun.castShadow=!0,this.primarySun.shadow.mapSize.x!==i&&(this.primarySun.shadow.mapSize.set(i,i),this.primarySun.shadow.map?.dispose(),this.primarySun.shadow.map=null);let a=this.primarySun.shadow.camera;a.left=-r,a.right=r,a.top=r,a.bottom=-r,a.near=.5,a.far=36,a.updateProjectionMatrix(),this.primarySun.shadow.needsUpdate=!0;let o=c.length-1;if(this.cascadeLights.length!==o){this.clearCascades();for(let e=1;e<c.length;e++){let e=new ut(0xffffff,1e-4);e.castShadow=!0,this.scene.add(e),this.scene.add(e.target),this.cascadeLights.push(e)}}for(let e=1;e<c.length;e++){let t=c[e],a=this.cascadeLights[e-1],o=Math.max(r*1.4,Math.min(24,t.far*.85)),s=Math.max(256,Math.min(i,e>=2?Math.floor(i/2):i));a.position.set(-u[0]*12,-u[1]*12,-u[2]*12),a.shadow.bias=n.bias*(1+e*.5),a.shadow.normalBias=n.normalBias*(1+e*.35),a.shadow.mapSize.x!==s&&(a.shadow.mapSize.set(s,s),a.shadow.map?.dispose(),a.shadow.map=null),a.shadow.camera.left=-o,a.shadow.camera.right=o,a.shadow.camera.top=o,a.shadow.camera.bottom=-o,a.shadow.camera.near=.5,a.shadow.camera.far=50,a.shadow.camera.updateProjectionMatrix(),a.shadow.needsUpdate=!0}}if(e.iblPreset===`none`)this.envHandle&&=(this.scene.environment=null,this.envHandle.dispose(),null);else{if(!this.envHandle||this.envHandle.preset!==e.iblPreset||this.envHandle.resolution!==t.envIblResolution){this.envHandle?.dispose();let n=function(e,t,n){let i=N[t],a=function(e){let t=e.getContext(),n=typeof WebGL2RenderingContext<`u`&&t instanceof WebGL2RenderingContext,r=!!t.getExtension(`EXT_color_buffer_float`),i=!!(t.getExtension(`EXT_color_buffer_half_float`)||r),a=!!t.getExtension(`OES_texture_float_linear`),o=n||!!t.getExtension(`OES_texture_half_float_linear`);return st({textureFloat:n,textureFloatLinearFiltering:a,textureFloatRender:r,textureHalfFloat:n,textureHalfFloatLinearFiltering:o,textureHalfFloatRender:i})}(e),o=Math.max(32,Math.min(256,Math.round(n/4))),s=o*2,c=a.precision===`float`||a.precision===`half-float`,l=c?new Float32Array(s*o*4):new Uint8Array(s*o*4);for(let e=0;e<o;e++){let t=(1-(e+.5)/o)*Math.PI,n=Math.sin(t),r=Math.cos(t);for(let t=0;t<s;t++){let a=((t+.5)/s-.5)*Math.PI*2,o=n*Math.sin(a),u=-n*Math.cos(a),[d,f,p]=ce(i,o,r,u),m=(e*s+t)*4;if(c)l[m]=d,l[m+1]=f,l[m+2]=p,l[m+3]=1;else{let e=e=>Math.min(255,Math.max(0,Math.round(e/(1+e)*255)));l[m]=e(d),l[m+1]=e(f),l[m+2]=e(p),l[m+3]=255}}}let u=new r(l,s,o,ln,c?la:tr);u.mapping=303,u.colorSpace=S,u.magFilter=b,u.minFilter=b,u.needsUpdate=!0;let d=new A(e);d.compileEquirectangularShader();let f=d.fromEquirectangular(u);return u.dispose(),d.dispose(),{texture:f.texture,precision:a,width:s,height:o,dispose(){f.dispose()}}}(this.renderer,e.iblPreset,t.envIblResolution);this.envHandle={preset:e.iblPreset,resolution:t.envIblResolution,texture:n.texture,precision:n.precision,dispose:n.dispose}}this.scene.environment=this.envHandle.texture,this.scene.environmentIntensity=e.envIntensity}return this.pointLight.visible=e.point.enabled,this.pointLight.color.set(e.point.colorHex),this.pointLight.intensity=e.point.intensity,this.pointLight.position.set(e.point.position[0],e.point.position[1],e.point.position[2]),this.pointLight.distance=e.point.distance,this.pointLight.decay=e.point.decay,this.pointLight.castShadow=a&&e.point.enabled&&e.point.castShadow,this.spotLight.visible=e.spot.enabled,this.spotLight.color.set(e.spot.colorHex),this.spotLight.intensity=e.spot.intensity,this.spotLight.position.set(e.spot.position[0],e.spot.position[1],e.spot.position[2]),this.spotTarget.position.set(e.spot.target[0],e.spot.target[1],e.spot.target[2]),this.spotLight.angle=e.spot.angleRad,this.spotLight.penumbra=e.spot.penumbra,this.spotLight.distance=e.spot.distance,this.spotLight.decay=e.spot.decay,this.spotLight.castShadow=a&&e.spot.enabled&&e.spot.castShadow,e.spot.enabled&&(e.spot.iesProfile===`uniform`?this.spotLight.map=null:(this.iesProfileId===e.spot.iesProfile||(this.iesTexture?.dispose(),this.iesTexture=function(e){let t=new Uint8Array(16384),n=31.5;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=(i-n)/n,o=(r-n)/n,s=Math.hypot(a,o),c=Math.PI/2*Math.min(1,s),l=s>1?0:de(e,c),u=Math.min(255,Math.max(0,Math.round(l*255))),d=(r*64+i)*4;t[d]=u,t[d+1]=u,t[d+2]=u,t[d+3]=255}let i=new r(t,64,64,ln);return i.colorSpace=S,i.magFilter=b,i.minFilter=b,i.needsUpdate=!0,i}(e.spot.iesProfile),this.iesProfileId=e.spot.iesProfile),this.spotLight.map=this.iesTexture)),e.rectArea.enabled?(function(e){ia||(aa||=D(()=>import(`./RectAreaLightUniformsLib-wzkg6sxN.js`).then(e=>()=>{e.RectAreaLightUniformsLib.init(),ia=!0}),__vite__mapDeps([0,1,2,3]),import.meta.url).catch(()=>{aa=null}),e&&aa&&aa.then(()=>{ia&&e()}))}(t.onAsyncReady),this.rectAreaLight||(this.rectAreaLight=new l(e.rectArea.colorHex,e.rectArea.intensity,e.rectArea.width,e.rectArea.height),this.scene.add(this.rectAreaLight)),this.rectAreaLight.visible=!0,this.rectAreaLight.color.set(e.rectArea.colorHex),this.rectAreaLight.intensity=e.rectArea.intensity,this.rectAreaLight.width=e.rectArea.width,this.rectAreaLight.height=e.rectArea.height,this.rectAreaLight.position.set(e.rectArea.position[0],e.rectArea.position[1],e.rectArea.position[2]),this.rectAreaLight.lookAt(e.rectArea.target[0],e.rectArea.target[1],e.rectArea.target[2])):this.rectAreaLight&&(this.rectAreaLight.visible=!1),this.lastDiag={shadowMode:n.mode,activeCascades:c.length,cascadeSlices:c.map(e=>({near:Number(e.near.toFixed(3)),far:Number(e.far.toFixed(3))})),shadowMapSize:i,iblPreset:e.iblPreset,iblPrecision:this.envHandle?.precision??null,iblResolution:this.envHandle?t.envIblResolution:0,localLights:{point:e.point.enabled,spot:e.spot.enabled,spotIes:e.spot.iesProfile,rectArea:e.rectArea.enabled,rectAreaLabel:e.rectArea.approximationLabel}},this.lastDiag}dispose(){this.clearCascades(),this.pointLight.shadow.map?.dispose(),this.scene.remove(this.pointLight),this.spotLight.shadow.map?.dispose(),this.scene.remove(this.spotLight),this.scene.remove(this.spotTarget),this.rectAreaLight&&=(this.scene.remove(this.rectAreaLight),this.rectAreaLight.dispose(),null),this.iesTexture&&(this.iesTexture.dispose(),this.iesTexture=null,this.iesProfileId=null),this.envHandle&&=(this.scene.environment=null,this.envHandle.dispose(),null)}},e=`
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
`,ua=`
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,da=`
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
${e}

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
`,eo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,to=`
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
${e}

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
`,no=`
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
`,ro=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uVolumetric;
void main() {
  vec4 v = texture2D(uVolumetric, vUv);
  gl_FragColor = vec4(v.rgb, clamp(v.a * 0.55, 0.0, 0.78));
}
`,io=class{scene;renderer;cloudMesh;cloudMat;cloudUniforms={uTime:{value:0},uCoverage:{value:.52},uDensity:{value:.85},uNoiseScale:{value:.18},uWindSpeed:{value:.35},uSunDir:{value:new n(-.6,-.7,-.4)},uFogColor:{value:new rt(`#1c2738`)}};volScene;volCam;volQuad;volMat;volUniforms={uInvViewProj:{value:new h},uCamPos:{value:new n},uSunDir:{value:new n(-.6,-.7,-.4)},uFogColor:{value:new rt(`#1c2738`)},uFogDensity:{value:.045},uFogHeightFalloff:{value:.38},uFogBaseHeight:{value:0},uFogMode:{value:0},uGodRaysEnabled:{value:0},uGodRaysIntensity:{value:.95},uAnisotropyG:{value:.72},uNoiseScale:{value:.65},uNoiseStrength:{value:.55},uSteps:{value:0},uTime:{value:0},uFrameIndex:{value:0},uSpotEnabled:{value:0},uSpotPos:{value:new n(2.8,4.4,2.2)},uSpotDir:{value:new n(-.5,-.8,-.3).normalize()},uSpotColor:{value:new rt(`#8ec8ff`)},uSpotCosAngle:{value:Math.cos(Math.PI/6)},uSpotRange:{value:9.5},uSpotIntensity:{value:1.35},uSpotDensity:{value:.65},uSpotNoiseStrength:{value:.45}};blendScene;blendMat;blendQuad;blendUniforms={uCurrent:{value:null},uHistory:{value:null},uAlpha:{value:1}};compScene;compMat;compQuad;compUniforms={uVolumetric:{value:null}};currentRT=null;historyRT=null;swapRT=null;rtWidth=0;rtHeight=0;lastVpElements=null;lastConfigSig=``;frameIndex=0;timeSec=0;historyResetCount=0;activeConfig=null;activeBudget=null;invViewProj=new h;vpMat=new h;constructor(e,t){this.scene=e,this.renderer=t;let n=new v(44,44,1,1);n.rotateX(Math.PI/2),this.cloudMat=new z({vertexShader:ua,fragmentShader:da,transparent:!0,depthWrite:!1,side:2,uniforms:this.cloudUniforms}),this.cloudMesh=new _(n,this.cloudMat),this.cloudMesh.position.y=9.5,this.cloudMesh.visible=!1,this.cloudMesh.renderOrder=2,this.scene.add(this.cloudMesh);let r=new v(2,2);this.volCam=new E(-1,1,1,-1,0,1),this.volScene=new ie,this.volMat=new z({vertexShader:eo,fragmentShader:to,depthTest:!1,depthWrite:!1,uniforms:this.volUniforms}),this.volQuad=new _(r,this.volMat),this.volScene.add(this.volQuad),this.blendScene=new ie,this.blendMat=new z({vertexShader:eo,fragmentShader:no,depthTest:!1,depthWrite:!1,uniforms:this.blendUniforms}),this.blendQuad=new _(r,this.blendMat),this.blendScene.add(this.blendQuad),this.compScene=new ie,this.compMat=new z({vertexShader:eo,fragmentShader:ro,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,uniforms:this.compUniforms}),this.compQuad=new _(r,this.compMat),this.compScene.add(this.compQuad)}ensureTargets(e,t){let n=Math.max(64,Math.round(e*.5)),r=Math.max(64,Math.round(t*.5));if(this.currentRT&&this.rtWidth===n&&this.rtHeight===r)return;this.currentRT?.dispose(),this.historyRT?.dispose(),this.swapRT?.dispose();let i={minFilter:b,magFilter:b,format:ln,depthBuffer:!1,stencilBuffer:!1};this.currentRT=new g(n,r,i),this.historyRT=new g(n,r,i),this.swapRT=new g(n,r,i),this.rtWidth=n,this.rtHeight=r,this.lastVpElements=null,this.historyResetCount+=1}setTime(e){this.timeSec=Number.isFinite(e)?e:0}applyConfig(e,t){let n=ot(e),r=re(t.tier,t.tierVolumetricSteps,n);this.activeConfig=n,this.activeBudget=r;let i=JSON.stringify([n,r.effectiveSteps,t.sunDirection]);i!==this.lastConfigSig&&(this.lastConfigSig=i,this.lastVpElements=null,this.historyResetCount+=1),r.fogActive?this.scene.fog=new an(n.fog.colorHex,n.fog.density):this.scene.fog=null,this.cloudMesh.visible=r.cloudsActive,r.cloudsActive&&(this.cloudMesh.position.y=n.clouds.altitude,this.cloudUniforms.uTime.value=this.timeSec,this.cloudUniforms.uCoverage.value=n.clouds.coverage,this.cloudUniforms.uDensity.value=n.clouds.density,this.cloudUniforms.uNoiseScale.value=n.clouds.noiseScale,this.cloudUniforms.uWindSpeed.value=n.clouds.windSpeed,this.cloudUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),this.cloudUniforms.uFogColor.value.set(n.fog.colorHex));let a=this.volUniforms;return a.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),a.uFogColor.value.set(n.fog.colorHex),a.uFogDensity.value=n.fog.density,a.uFogHeightFalloff.value=n.fog.heightFalloff,a.uFogBaseHeight.value=n.fog.baseHeight,a.uFogMode.value=r.fogActive?n.fog.mode===`exponential`?1:2:0,a.uGodRaysEnabled.value=+!!r.godRaysActive,a.uGodRaysIntensity.value=n.godRays.intensity,a.uAnisotropyG.value=n.godRays.anisotropyG,a.uNoiseScale.value=n.godRays.noiseScale,a.uNoiseStrength.value=n.godRays.noiseStrength,a.uSteps.value=r.effectiveSteps,a.uSpotEnabled.value=+!!r.spotConeActive,a.uSpotPos.value.set(n.spotCone.position[0],n.spotCone.position[1],n.spotCone.position[2]),a.uSpotDir.value.set(n.spotCone.target[0]-n.spotCone.position[0],n.spotCone.target[1]-n.spotCone.position[1],n.spotCone.target[2]-n.spotCone.position[2]).normalize(),a.uSpotColor.value.set(n.spotCone.colorHex),a.uSpotCosAngle.value=Math.cos(n.spotCone.angleRad),a.uSpotRange.value=n.spotCone.range,a.uSpotIntensity.value=n.spotCone.intensity,a.uSpotDensity.value=n.spotCone.density,a.uSpotNoiseStrength.value=n.spotCone.noiseStrength,this.diagnostics}renderOverlay(e){let t=this.activeConfig,n=this.activeBudget;if(!t||!n||!t.enabled||!n.fogActive&&!n.godRaysActive&&!n.spotConeActive)return;let r=new it;if(this.renderer.getDrawingBufferSize(r),this.ensureTargets(r.x,r.y),!this.currentRT||!this.historyRT||!this.swapRT)return;e.updateMatrixWorld(),this.vpMat.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.invViewProj.copy(this.vpMat).invert();let i=this.lastVpElements===null;if(this.lastVpElements){for(let e=0;e<16;e++)if(Math.abs((this.vpMat.elements[e]??0)-(this.lastVpElements[e]??0))>1e-4){i=!0;break}}this.lastVpElements=Array.from(this.vpMat.elements),i&&(this.historyResetCount+=1),this.frameIndex=(this.frameIndex+1)%64,this.cloudUniforms.uTime.value=this.timeSec,this.volUniforms.uInvViewProj.value.copy(this.invViewProj),this.volUniforms.uCamPos.value.copy(e.position),this.volUniforms.uTime.value=this.timeSec,this.volUniforms.uFrameIndex.value=this.frameIndex;let a=this.renderer.getRenderTarget(),o=this.renderer.autoClear;this.renderer.setRenderTarget(this.currentRT),this.renderer.autoClear=!0,this.renderer.clear(),this.renderer.render(this.volScene,this.volCam);let s=this.currentRT.texture;if(n.temporalActive){this.blendUniforms.uCurrent.value=this.currentRT.texture,this.blendUniforms.uHistory.value=this.historyRT.texture,this.blendUniforms.uAlpha.value=i?1:t.temporal.blendAlpha,this.renderer.setRenderTarget(this.swapRT),this.renderer.render(this.blendScene,this.volCam);let e=this.historyRT;this.historyRT=this.swapRT,this.swapRT=e,s=this.historyRT.texture}this.renderer.setRenderTarget(a),this.renderer.autoClear=!1,this.compUniforms.uVolumetric.value=s,this.renderer.render(this.compScene,this.volCam),this.renderer.autoClear=o}get diagnostics(){let e=this.activeConfig,t=this.activeBudget??re(`high`,64,{enabled:!1,preset:`off`,fog:{mode:`off`,colorHex:`#1c2738`,density:0,heightFalloff:.38,baseHeight:0},godRays:{enabled:!1,intensity:0,anisotropyG:.7,noiseScale:.65,noiseStrength:.5,approximationLabel:`raymarched-analytic-sun-shafts`},clouds:{enabled:!1,altitude:9.5,coverage:.5,density:.8,noiseScale:.18,windSpeed:.35,approximationLabel:`procedural-fbm-cloud-layer`},spotCone:{enabled:!1,colorHex:`#8ec8ff`,intensity:0,density:0,position:[0,4,0],target:[0,0,0],angleRad:.5,range:9,noiseStrength:.4,approximationLabel:`raymarched-cone-volume-hg`},temporal:{enabled:!1,blendAlpha:.2,jitterMode:`ign-temporal`,approximationLabel:`ign-jitter-ema-temporal-reprojection`},lowTierDisableRaymarch:!0});return{enabled:!!e?.enabled,budget:t,timeSec:Number(this.timeSec.toFixed(4)),frameIndex:this.frameIndex,temporalHistoryResetCount:this.historyResetCount,bufferResolution:{width:this.rtWidth,height:this.rtHeight},labels:{godRays:e?.godRays.approximationLabel??`raymarched-analytic-sun-shafts`,clouds:e?.clouds.approximationLabel??`procedural-fbm-cloud-layer`,spotCone:e?.spotCone.approximationLabel??`raymarched-cone-volume-hg`,temporal:e?.temporal.approximationLabel??`ign-jitter-ema-temporal-reprojection`}}}dispose(){this.scene.fog=null,this.scene.remove(this.cloudMesh),this.cloudMesh.geometry.dispose(),this.cloudMat.dispose(),this.volQuad.geometry.dispose(),this.volMat.dispose(),this.blendMat.dispose(),this.compMat.dispose(),this.currentRT?.dispose(),this.historyRT?.dispose(),this.swapRT?.dispose(),this.currentRT=null,this.historyRT=null,this.swapRT=null}},ao=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,oo=`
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
`,so=`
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
`,co=`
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
`,lo=class{scene;causticMesh;causticMat;causticUniforms={uIntensity:{value:1.35},uSharpness:{value:3.4},uChromaticSpread:{value:.5},uIor:{value:1.5},uTransmission:{value:0},uAttenuationColor:{value:new rt(`#b8e8ff`)},uSunDir:{value:new n(-.6,-.7,-.4)}};hairMat;hairUniforms={uBaseColor:{value:new rt(`#3a2216`)},uTipColor:{value:new rt(`#8c5634`)},uSunDir:{value:new n(-.6,-.7,-.4)},uSunIntensity:{value:2.4},uPrimaryShift:{value:-.1},uSecondaryShift:{value:.18},uRoughness:{value:.28},uIsCardsMode:{value:0}};hairMesh=null;hairGeomKey=``;lastDiag;constructor(e){this.scene=e;let t=new v(3.1,3.1,1,1);t.rotateX(-Math.PI/2),this.causticMat=new z({vertexShader:ao,fragmentShader:oo,transparent:!0,depthWrite:!1,blending:2,uniforms:this.causticUniforms}),this.causticMesh=new _(t,this.causticMat),this.causticMesh.position.set(0,-.992,0),this.causticMesh.visible=!1,this.causticMesh.renderOrder=1,this.scene.add(this.causticMesh),this.hairMat=new z({vertexShader:so,fragmentShader:co,side:2,transparent:!1,depthWrite:!0,uniforms:this.hairUniforms}),this.lastDiag={enabled:!1,transmissionMethod:`three-physical-transmission-dispersion-pass`,dispersionApplied:0,transmissiveObjectCount:0,causticsActive:!1,causticsMethod:`projected-analytic-caustic-map-approx`,hair:lr(`high`,.6,`strands`,{enabled:!1,transmission:{dispersion:.45,thicknessScale:1.2,methodLabel:`three-physical-transmission-dispersion-pass`},caustics:{enabled:!1,intensity:1.35,sharpness:3.4,chromaticSpread:.5,methodLabel:`projected-analytic-caustic-map-approx`},hair:{enabled:!1,baseColorHex:`#3a2216`,tipColorHex:`#8c5634`,primaryShift:-.1,secondaryShift:.18,roughness:.28,authoredStrandCount:1200,segmentsPerStrand:6,guideCurveCount:24,shadingMethodLabel:`kajiya-kay-dual-lobe-anisotropic-approx`,shadowAndSortingDoc:``}})}}apply(e,t){let r=cr(e),i=lr(t.tier,t.hairStrandRatio,t.hairMode,r),o=0,s=null;for(let e of t.objects){let t=e.material;r.enabled&&t.transmission>.05?(o+=1,t.dispersion=r.transmission.dispersion,t.thickness<=0&&(t.thickness=.65*r.transmission.thicknessScale),s||={x:e.mesh.position.x,z:e.mesh.position.z,ior:t.ior,transmission:t.transmission,attenuationColor:t.attenuationColor}):t.dispersion=0}let c=r.enabled&&r.caustics.enabled&&s!==null;if(this.causticMesh.visible=c,c&&s){let e=-t.sunDirection[0],n=-t.sunDirection[2],i=Math.max(.35,-t.sunDirection[1]);this.causticMesh.position.set(s.x-e/i*.45,-.992,s.z-n/i*.45),this.causticUniforms.uIntensity.value=r.caustics.intensity,this.causticUniforms.uSharpness.value=r.caustics.sharpness,this.causticUniforms.uChromaticSpread.value=r.caustics.chromaticSpread,this.causticUniforms.uIor.value=s.ior,this.causticUniforms.uTransmission.value=s.transmission,this.causticUniforms.uAttenuationColor.value.copy(s.attenuationColor),this.causticUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2])}if(!i.active)this.hairMesh&&(this.hairMesh.visible=!1);else{let e=i.mode===`cards`,o=e?i.renderedCards:i.renderedStrands,s=`${i.mode}:${o}:${i.segmentsPerStrand}:${i.guideCurves}`;if(!this.hairMesh||this.hairGeomKey!==s){this.hairMesh&&(this.scene.remove(this.hairMesh),this.hairMesh.geometry.dispose());let t=function(e,t,r,i){let o=ur(r,.855),s=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(i?4041:4049),c=(t+1)*2,l=t*2,u=new Float32Array(e*c*3),d=new Float32Array(e*c*3),f=new Float32Array(e*c*3),p=new Float32Array(e*c*2),m=new Uint32Array(e*l*3),h=new n,g=new n,_=new n,v=new n,y=new n(0,1,0),b=new n(0,-1,0),x=0,S=0;for(let r=0;r<e;r++){let e=o[r%o.length],a=s()*Math.PI*2,c=i?.04+s()*.08:s()*.16,l=new n(e.normal[0],e.normal[1],e.normal[2]),C=Math.abs(l.y)>.9?new n(1,0,0):y,w=new n().crossVectors(l,C).normalize(),T=new n().crossVectors(l,w).normalize(),ee=l.clone().addScaledVector(w,Math.cos(a)*c).addScaledVector(T,Math.sin(a)*c).normalize(),te=ee.clone().multiplyScalar(.855),ne=(e.length+.22)*(.85+s()*.35),E=i?.21:.026,D=i?.025:.032,O=e.curlPhase+s()*1.4,re=s(),k=[];for(let e=0;e<=t;e++){let n=e/t,r=te.clone().addScaledVector(ee,n*ne*.55).addScaledVector(b,n*n*ne*.85);r.length()<.865&&r.setLength(.865);let i=Math.sin(n*7+O)*D*n;r.addScaledVector(w,i),k.push(r)}let ie=x;for(let e=0;e<=t;e++){let n=e/t;h.copy(k[e]),e<t?(g.copy(k[e+1]),_.subVectors(g,h).normalize()):_.subVectors(h,k[e-1]).normalize(),v.crossVectors(_,ee),v.lengthSq()<1e-5&&v.set(1,0,0),v.normalize();let r=E*(1-n*.72),a=h.clone().normalize();for(let e=0;e<2;e++){let t=e===0?-1:1,o=x*3,s=x*2;u[o]=h.x+v.x*r*t,u[o+1]=h.y+v.y*r*t,u[o+2]=h.z+v.z*r*t,d[o]=a.x,d[o+1]=a.y,d[o+2]=a.z,f[o]=_.x,f[o+1]=_.y,f[o+2]=_.z,p[s]=i?e:re,p[s+1]=n,x+=1}}for(let e=0;e<t;e++){let t=ie+e*2,n=t+2;m[S++]=t,m[S++]=n,m[S++]=t+1,m[S++]=t+1,m[S++]=n,m[S++]=n+1}}let C=new dn;return C.setAttribute(`position`,new a(u,3)),C.setAttribute(`normal`,new a(d,3)),C.setAttribute(`aHairTangent`,new a(f,3)),C.setAttribute(`aHairUv`,new a(p,2)),C.setIndex(new a(m,1)),C.computeBoundingSphere(),C}(o,i.segmentsPerStrand,i.guideCurves,e);this.hairMesh=new _(t,this.hairMat),this.hairMesh.castShadow=!0,this.hairMesh.receiveShadow=!0,this.scene.add(this.hairMesh),this.hairGeomKey=s}this.hairMesh.visible=!0,this.hairMesh.position.set(t.hairAnchorPosition[0],t.hairAnchorPosition[1],t.hairAnchorPosition[2]),this.hairUniforms.uBaseColor.value.set(r.hair.baseColorHex),this.hairUniforms.uTipColor.value.set(r.hair.tipColorHex),this.hairUniforms.uSunDir.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),this.hairUniforms.uSunIntensity.value=t.sunIntensity,this.hairUniforms.uPrimaryShift.value=r.hair.primaryShift,this.hairUniforms.uSecondaryShift.value=r.hair.secondaryShift,this.hairUniforms.uRoughness.value=r.hair.roughness,this.hairUniforms.uIsCardsMode.value=+!!e}return this.lastDiag={enabled:r.enabled,transmissionMethod:r.transmission.methodLabel,dispersionApplied:r.enabled&&o>0?r.transmission.dispersion:0,transmissiveObjectCount:o,causticsActive:c,causticsMethod:r.caustics.methodLabel,hair:i},this.lastDiag}get diagnostics(){return this.lastDiag}dispose(){this.scene.remove(this.causticMesh),this.causticMesh.geometry.dispose(),this.causticMat.dispose(),this.hairMesh&&=(this.scene.remove(this.hairMesh),this.hairMesh.geometry.dispose(),null),this.hairMat.dispose()}},uo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,es=`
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
`,ts=`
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
`,ns=`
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
`,rs=`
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
`,is=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
void main() {
  gl_FragColor = texture2D(uTex, vUv);
}
`,as=class{renderer;orthoCam=new E(-1,1,1,-1,0,1);quadGeo=new v(2,2);bloomDownScene=new ie;bloomDownUniforms={uTex:{value:null},uTexelSize:{value:new it(1/320,1/160)},uThreshold:{value:.72},uRadius:{value:1.8},uPrefilter:{value:1}};bloomDownMat;bloomUpScene=new ie;bloomUpUniforms={uTex:{value:null},uTexelSize:{value:new it(1/160,1/80)},uRadius:{value:1.8}};bloomUpMat;dofScene=new ie;dofUniforms={uColor:{value:null},uDepth:{value:null},uTexelSize:{value:new it(1/640,1/320)},uNear:{value:.1},uFar:{value:100},uDofEnabled:{value:0},uFocusDistance:{value:7.4},uFocusRange:{value:2.2},uMaxBlur:{value:5},uMotionBlurEnabled:{value:0},uMotionBlurIntensity:{value:.85},uMotionBlurSamples:{value:8},uInvViewProj:{value:new h},uPrevViewProj:{value:new h}};dofMat;finalScene=new ie;finalUniforms={uColor:{value:null},uBloom:{value:null},uTaaHistory:{value:null},uTexelSize:{value:new it(1/640,1/320)},uBloomEnabled:{value:0},uBloomIntensity:{value:.65},uExposure:{value:1.08},uContrast:{value:1.08},uSaturation:{value:1.12},uVignetteEnabled:{value:0},uVignetteIntensity:{value:.38},uGrainEnabled:{value:0},uGrainIntensity:{value:.045},uCaEnabled:{value:0},uCaIntensity:{value:.0035},uAaMode:{value:0},uTime:{value:0},uTaaValid:{value:0}};finalMat;copyScene=new ie;copyUniforms={uTex:{value:null}};copyMat;sceneRT=null;dofRT=null;bloomHalfRT=null;bloomQuarterRT=null;taaHistoryRT=null;taaSwapRT=null;rtW=0;rtH=0;taaValid=!1;hasPrevVp=!1;prevVp=new h;curVp=new h;invVp=new h;timeSec=0;activeCfg=ei;activeBudget=ni(`high`,`full`,ei);constructor(e){this.renderer=e,this.bloomDownMat=new z({vertexShader:uo,fragmentShader:es,depthTest:!1,depthWrite:!1,uniforms:this.bloomDownUniforms}),this.bloomDownScene.add(new _(this.quadGeo,this.bloomDownMat)),this.bloomUpMat=new z({vertexShader:uo,fragmentShader:ts,depthTest:!1,depthWrite:!1,uniforms:this.bloomUpUniforms}),this.bloomUpScene.add(new _(this.quadGeo,this.bloomUpMat)),this.dofMat=new z({vertexShader:uo,fragmentShader:ns,depthTest:!1,depthWrite:!1,uniforms:this.dofUniforms}),this.dofScene.add(new _(this.quadGeo,this.dofMat)),this.finalMat=new z({vertexShader:uo,fragmentShader:rs,depthTest:!1,depthWrite:!1,uniforms:this.finalUniforms}),this.finalScene.add(new _(this.quadGeo,this.finalMat)),this.copyMat=new z({vertexShader:uo,fragmentShader:is,depthTest:!1,depthWrite:!1,uniforms:this.copyUniforms}),this.copyScene.add(new _(this.quadGeo,this.copyMat))}ensureTargets(e,t){let n=Math.max(64,Math.round(e)),r=Math.max(64,Math.round(t));if(this.sceneRT&&this.rtW===n&&this.rtH===r)return;this.sceneRT?.depthTexture?.dispose(),this.sceneRT?.dispose(),this.dofRT?.dispose(),this.bloomHalfRT?.dispose(),this.bloomQuarterRT?.dispose(),this.taaHistoryRT?.dispose(),this.taaSwapRT?.dispose();let i={minFilter:b,magFilter:b,format:ln,depthBuffer:!1,stencilBuffer:!1},a=new p(n,r);a.type=x,this.sceneRT=new g(n,r,{...i,depthBuffer:!0,depthTexture:a}),this.dofRT=new g(n,r,i),this.bloomHalfRT=new g(Math.max(32,Math.floor(n/2)),Math.max(32,Math.floor(r/2)),i),this.bloomQuarterRT=new g(Math.max(16,Math.floor(n/4)),Math.max(16,Math.floor(r/4)),i),this.taaHistoryRT=new g(n,r,i),this.taaSwapRT=new g(n,r,i),this.rtW=n,this.rtH=r,this.taaValid=!1}setTime(e){this.timeSec=Number.isFinite(e)?e:0}applyConfig(e,t){return this.activeCfg=ti(e),this.activeBudget=ni(t.tier,t.postChain,this.activeCfg),this.diagnostics}render(e,t,n){if(!this.activeCfg.enabled||!this.activeBudget.active){this.renderer.render(e,t),n?.(),this.hasPrevVp=!1,this.taaValid=!1;return}let r=new it;if(this.renderer.getDrawingBufferSize(r),this.ensureTargets(r.x,r.y),!this.sceneRT||!this.dofRT||!this.bloomHalfRT||!this.bloomQuarterRT||!this.taaHistoryRT||!this.taaSwapRT){this.renderer.render(e,t),n?.();return}let i=this.activeCfg,a=this.activeBudget,o=this.renderer.getRenderTarget(),s=this.renderer.autoClear,c=this.renderer.toneMapping;t.updateMatrixWorld(),this.curVp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.invVp.copy(this.curVp).invert(),this.hasPrevVp||=(this.prevVp.copy(this.curVp),!0),this.renderer.toneMapping=0,this.renderer.setRenderTarget(this.sceneRT),this.renderer.autoClear=!0,this.renderer.clear(),this.renderer.render(e,t),n?.();let l=this.sceneRT.texture;(a.dofActive||a.motionBlurActive)&&(this.dofUniforms.uColor.value=this.sceneRT.texture,this.dofUniforms.uDepth.value=this.sceneRT.depthTexture,this.dofUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.dofUniforms.uNear.value=t.near,this.dofUniforms.uFar.value=t.far,this.dofUniforms.uDofEnabled.value=+!!a.dofActive,this.dofUniforms.uFocusDistance.value=i.dof.focusDistance,this.dofUniforms.uFocusRange.value=i.dof.focusRange,this.dofUniforms.uMaxBlur.value=i.dof.maxBlur,this.dofUniforms.uMotionBlurEnabled.value=+!!a.motionBlurActive,this.dofUniforms.uMotionBlurIntensity.value=i.motionBlur.intensity,this.dofUniforms.uMotionBlurSamples.value=i.motionBlur.samples,this.dofUniforms.uInvViewProj.value.copy(this.invVp),this.dofUniforms.uPrevViewProj.value.copy(this.prevVp),this.renderer.setRenderTarget(this.dofRT),this.renderer.render(this.dofScene,this.orthoCam),l=this.dofRT.texture),a.bloomActive&&(this.bloomDownUniforms.uTex.value=l,this.bloomDownUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.bloomDownUniforms.uThreshold.value=i.bloom.threshold,this.bloomDownUniforms.uRadius.value=i.bloom.radius,this.bloomDownUniforms.uPrefilter.value=1,this.renderer.setRenderTarget(this.bloomHalfRT),this.renderer.render(this.bloomDownScene,this.orthoCam),this.bloomDownUniforms.uTex.value=this.bloomHalfRT.texture,this.bloomDownUniforms.uTexelSize.value.set(1/this.bloomHalfRT.width,1/this.bloomHalfRT.height),this.bloomDownUniforms.uPrefilter.value=0,this.renderer.setRenderTarget(this.bloomQuarterRT),this.renderer.render(this.bloomDownScene,this.orthoCam),this.bloomUpUniforms.uTex.value=this.bloomQuarterRT.texture,this.bloomUpUniforms.uTexelSize.value.set(1/this.bloomQuarterRT.width,1/this.bloomQuarterRT.height),this.bloomUpUniforms.uRadius.value=i.bloom.radius,this.renderer.setRenderTarget(this.bloomHalfRT),this.renderer.render(this.bloomUpScene,this.orthoCam));let u=a.effectiveAaMode===`fxaa`?1:a.effectiveAaMode===`smaa`?2:a.effectiveAaMode===`taa`?3:0;if(this.finalUniforms.uColor.value=l,this.finalUniforms.uBloom.value=this.bloomHalfRT.texture,this.finalUniforms.uTaaHistory.value=this.taaHistoryRT.texture,this.finalUniforms.uTexelSize.value.set(1/this.rtW,1/this.rtH),this.finalUniforms.uBloomEnabled.value=+!!a.bloomActive,this.finalUniforms.uBloomIntensity.value=i.bloom.intensity,this.finalUniforms.uExposure.value=i.grade.exposure,this.finalUniforms.uContrast.value=i.grade.contrast,this.finalUniforms.uSaturation.value=i.grade.saturation,this.finalUniforms.uVignetteEnabled.value=+!!a.vignetteActive,this.finalUniforms.uVignetteIntensity.value=i.lens.vignetteIntensity,this.finalUniforms.uGrainEnabled.value=+!!a.grainActive,this.finalUniforms.uGrainIntensity.value=i.lens.grainIntensity,this.finalUniforms.uCaEnabled.value=+!!a.chromaticAberrationActive,this.finalUniforms.uCaIntensity.value=i.lens.chromaticAberrationIntensity,this.finalUniforms.uAaMode.value=u,this.finalUniforms.uTime.value=this.timeSec,this.finalUniforms.uTaaValid.value=+!!this.taaValid,u===3){this.renderer.setRenderTarget(this.taaSwapRT),this.renderer.render(this.finalScene,this.orthoCam);let e=this.taaHistoryRT;this.taaHistoryRT=this.taaSwapRT,this.taaSwapRT=e,this.taaValid=!0,this.copyUniforms.uTex.value=this.taaHistoryRT.texture,this.renderer.setRenderTarget(o),this.renderer.render(this.copyScene,this.orthoCam)}else this.renderer.setRenderTarget(o),this.renderer.render(this.finalScene,this.orthoCam),this.taaValid=!1;this.prevVp.copy(this.curVp),this.renderer.toneMapping=c,this.renderer.autoClear=s}get diagnostics(){return{enabled:this.activeCfg.enabled,budget:this.activeBudget,aaLabel:dr[this.activeBudget.effectiveAaMode],labels:{bloom:this.activeCfg.bloom.methodLabel,dof:this.activeCfg.dof.methodLabel,motionBlur:this.activeCfg.motionBlur.methodLabel,tonemap:this.activeCfg.grade.tonemapLabel},bufferSize:{width:this.rtW,height:this.rtH}}}dispose(){this.sceneRT?.depthTexture?.dispose(),this.sceneRT?.dispose(),this.dofRT?.dispose(),this.bloomHalfRT?.dispose(),this.bloomQuarterRT?.dispose(),this.taaHistoryRT?.dispose(),this.taaSwapRT?.dispose(),this.quadGeo.dispose(),this.bloomDownMat.dispose(),this.bloomUpMat.dispose(),this.dofMat.dispose(),this.finalMat.dispose(),this.copyMat.dispose()}},os=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ss=`
varying vec3 vWorldNormal;
void main() {
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,cs=`
varying vec3 vWorldNormal;
void main() {
  vec3 n = normalize(vWorldNormal) * 0.5 + 0.5;
  gl_FragColor = vec4(n, 1.0);
}
`,ls=`
varying float vViewZ;
void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewZ = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,us=`
uniform float uNear;
uniform float uFar;
varying float vViewZ;
void main() {
  float d = clamp((vViewZ - uNear) / max(0.001, uFar - uNear), 0.0, 1.0);
  gl_FragColor = vec4(vec3(d), 1.0);
}
`,ds=`
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ec=`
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
`,tc=`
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
`,nc=`
uniform vec3 uEmissive;
void main() {
  gl_FragColor = vec4(uEmissive, 1.0);
}
`,rc=`
uniform vec3 uIdColor;
void main() {
  gl_FragColor = vec4(uIdColor, 1.0);
}
`,ic=`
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
`,ac=`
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
`,H=`
uniform sampler2D uTex;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(uTex, vUv);
}
`,oc=class{renderer;config={...ai};targets=new Map;width=1;height=1;quadScene=new ie;quadCam=new E(-1,1,1,-1,0,1);quadMesh;normalMat;depthMat;depthUniforms;aoMat;aoUniforms;compMat;compUniforms;blitMat;blitUniforms;constructor(e){this.renderer=e,this.quadMesh=new _(new v(2,2)),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh),this.normalMat=new z({vertexShader:ss,fragmentShader:cs}),this.depthUniforms={uNear:{value:this.config.depthNear},uFar:{value:this.config.depthFar}},this.depthMat=new z({uniforms:this.depthUniforms,vertexShader:ls,fragmentShader:us}),this.aoUniforms={uDepthTex:{value:null},uNormalTex:{value:null},uTexel:{value:new it(1/512,1/256)},uRadius:{value:this.config.aoRadius},uStrength:{value:this.config.aoStrength}},this.aoMat=new z({uniforms:this.aoUniforms,vertexShader:os,fragmentShader:ic,depthTest:!1,depthWrite:!1}),this.compUniforms={uDiffuseTex:{value:null},uSpecularTex:{value:null},uAoTex:{value:null},uEmissionTex:{value:null},uAoWeight:{value:this.config.compositorAoWeight},uSpecWeight:{value:this.config.compositorSpecularWeight},uEmissWeight:{value:this.config.compositorEmissionWeight}},this.compMat=new z({uniforms:this.compUniforms,vertexShader:os,fragmentShader:ac,depthTest:!1,depthWrite:!1}),this.blitUniforms={uTex:{value:null}},this.blitMat=new z({uniforms:this.blitUniforms,vertexShader:os,fragmentShader:H,depthTest:!1,depthWrite:!1})}getConfig(){return{...this.config}}applyConfig(e){return this.config=function(e){let t=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,n=t(e.depthNear,.05,50,ai.depthNear),r=Math.max(n+.5,t(e.depthFar,.5,500,ai.depthFar));return{enabled:typeof e.enabled==`boolean`?e.enabled:ai.enabled,activePass:(e=>e===`composited`||typeof e==`string`&&ri.includes(e))(e.activePass)?e.activePass:ai.activePass,aoRadius:t(e.aoRadius,.05,4,ai.aoRadius),aoStrength:t(e.aoStrength,0,2,ai.aoStrength),depthNear:n,depthFar:r,compositorAoWeight:t(e.compositorAoWeight,0,1.5,ai.compositorAoWeight),compositorSpecularWeight:t(e.compositorSpecularWeight,0,2,ai.compositorSpecularWeight),compositorEmissionWeight:t(e.compositorEmissionWeight,0,3,ai.compositorEmissionWeight)}}({...this.config,...e}),this.depthUniforms.uNear.value=this.config.depthNear,this.depthUniforms.uFar.value=this.config.depthFar,this.aoUniforms.uRadius.value=this.config.aoRadius,this.aoUniforms.uStrength.value=this.config.aoStrength,this.compUniforms.uAoWeight.value=this.config.compositorAoWeight,this.compUniforms.uSpecWeight.value=this.config.compositorSpecularWeight,this.compUniforms.uEmissWeight.value=this.config.compositorEmissionWeight,this.getConfig()}ensureTargets(e,t){let n=Math.max(1,Math.floor(e)),r=Math.max(1,Math.floor(t));if(n===this.width&&r===this.height&&this.targets.size===ri.length+1)return;this.width=n,this.height=r;for(let e of this.targets.values())e.dispose();this.targets.clear();let i=[...ri,`composited`];for(let e of i){let t=new g(n,r,{minFilter:b,magFilter:b,format:ln,type:tr,depthBuffer:!0});this.targets.set(e,t)}this.aoUniforms.uTexel.value.set(1/n,1/r)}findKeyLightDirection(e){let t=new n(3,5,4);return e.traverse(e=>{e instanceof ut&&e.visible&&t.copy(e.position)}),t.lengthSq()>1e-6?t.normalize():new n(.5,.8,.4).normalize()}extractMaterialParams(e){let t=Array.isArray(e)?e[0]:e,n=new rt(.65,.72,.82),r=new rt(0,0,0),i=0,a=.5;if(t&&`color`in t&&t.color instanceof rt&&n.copy(t.color),t&&`emissive`in t&&t.emissive instanceof rt){r.copy(t.emissive);let e=t.emissiveIntensity;typeof e==`number`&&r.multiplyScalar(e)}return t&&`metalness`in t&&typeof t.metalness==`number`&&(i=t.metalness),t&&`roughness`in t&&typeof t.roughness==`number`&&(a=t.roughness),{color:n,emissive:r,metalness:i,roughness:a}}captureAllPasses(e,t){let r=new it;this.renderer.getDrawingBufferSize(r);let i=Math.max(64,Math.floor(r.x)),a=Math.max(64,Math.floor(r.y));this.ensureTargets(i,a);let o=this.renderer.getRenderTarget(),s=e.overrideMaterial,c=new rt;this.renderer.getClearColor(c);let l=this.renderer.getClearAlpha(),u=this.findKeyLightDirection(e),d=new n;t.getWorldPosition(d);let f=this.targets.get(`beauty`);this.renderer.setRenderTarget(f),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);let p=this.targets.get(`normal`);e.overrideMaterial=this.normalMat,this.renderer.setRenderTarget(p),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);let m=this.targets.get(`depth`);e.overrideMaterial=this.depthMat,this.renderer.setRenderTarget(m),this.renderer.setClearColor(0xffffff,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t),e.overrideMaterial=null;let h=[],g=1;e.traverse(e=>{e instanceof _&&e.visible&&h.push({mesh:e,origMat:e.material,id:g++})});let v=[],y=(n,r,i)=>{for(let e of h){let t=i(this.extractMaterialParams(e.origMat),e.id);v.push(t),e.mesh.material=t}let a=this.targets.get(n);this.renderer.setRenderTarget(a),this.renderer.setClearColor(r,1),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t);for(let e of h)e.mesh.material=e.origMat};y(`diffuse`,724500,e=>new z({uniforms:{uColor:{value:e.color},uMetalness:{value:e.metalness},uKeyDir:{value:u}},vertexShader:ds,fragmentShader:ec})),y(`specular`,0,e=>new z({uniforms:{uColor:{value:e.color},uMetalness:{value:e.metalness},uRoughness:{value:e.roughness},uKeyDir:{value:u},uCamPos:{value:d}},vertexShader:ds,fragmentShader:tc})),y(`emission`,0,e=>new z({uniforms:{uEmissive:{value:e.emissive}},vertexShader:ss,fragmentShader:nc})),y(`objectId`,987672,(e,t)=>{let[n,r,i]=function(e){if(e<=0||!Number.isFinite(e))return[.06,.07,.09];let t=Math.floor(e)*.618033988749895%1,n=Math.floor(t*6),r=t*6-n,i=.2024,a=.92*(1-r*.78),o=.92*(1-(1-r)*.78);switch(n%6){case 0:return[.92,o,i];case 1:return[a,.92,i];case 2:return[i,.92,o];case 3:return[i,a,.92];case 4:return[o,i,.92];default:return[.92,i,a]}}(t);return new z({uniforms:{uIdColor:{value:new rt(n,r,i)}},vertexShader:ss,fragmentShader:rc})});for(let e of v)e.dispose();let b=this.targets.get(`ao`);this.aoUniforms.uDepthTex.value=m.texture,this.aoUniforms.uNormalTex.value=p.texture,this.quadMesh.material=this.aoMat,this.renderer.setRenderTarget(b),this.renderer.clear(!0,!0,!0),this.renderer.render(this.quadScene,this.quadCam);let x=this.targets.get(`composited`);this.compUniforms.uDiffuseTex.value=this.targets.get(`diffuse`).texture,this.compUniforms.uSpecularTex.value=this.targets.get(`specular`).texture,this.compUniforms.uAoTex.value=b.texture,this.compUniforms.uEmissionTex.value=this.targets.get(`emission`).texture,this.quadMesh.material=this.compMat,this.renderer.setRenderTarget(x),this.renderer.clear(!0,!0,!0),this.renderer.render(this.quadScene,this.quadCam),e.overrideMaterial=s,this.renderer.setClearColor(c,l),this.renderer.setRenderTarget(o);let S={},C=this.readPassRGBA(`beauty`),w=this.readPassRGBA(`composited`),T=0,ee=C.length/4;for(let e=0;e<C.length;e+=4)T+=(Math.abs((C[e]??0)-(w[e]??0))+Math.abs((C[e+1]??0)-(w[e+1]??0))+Math.abs((C[e+2]??0)-(w[e+2]??0)))/3;let te=[...ri,`composited`];for(let e of te){let t=e===`beauty`?C:e===`composited`?w:this.readPassRGBA(e),n=0;for(let e=0;e<t.length;e+=4)n+=.2126*(t[e]??0)+.7152*(t[e+1]??0)+.0722*(t[e+2]??0);S[e]=Number((n/Math.max(1,ee)).toFixed(2))}return{width:i,height:a,passesCaptured:[...ri],compositorVsBeautyMeanAbs:Number((T/Math.max(1,ee)).toFixed(2)),passMeanLuma:S}}displayActivePassToScreen(){let e=this.targets.get(this.config.activePass);e&&(this.blitUniforms.uTex.value=e.texture,this.quadMesh.material=this.blitMat,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCam))}readPassRGBA(e){let t=this.targets.get(e);if(!t)return new Uint8Array;let n=new Uint8Array(this.width*this.height*4);return this.renderer.readRenderTargetPixels(t,0,0,this.width,this.height,n),n}rgbaToCanvas(e,t,n){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createImageData(t,n);for(let r=0;r<n;r++){let i=(n-1-r)*t*4,o=r*t*4;a.data.set(e.subarray(i,i+t*4),o)}return i.putImageData(a,0,0),r}exportPassPNG(e){let t=this.readPassRGBA(e);return t.length===0?``:this.rgbaToCanvas(t,this.width,this.height).toDataURL(`image/png`)}renderContactSheetPNG(){let e=Math.max(120,Math.round(this.height/Math.max(1,this.width)*280)),t=e+22+24,n=document.createElement(`canvas`);n.width=1180,n.height=38+2*(e+22+12)+t;let r=n.getContext(`2d`);r.fillStyle=`#0d1117`,r.fillRect(0,0,n.width,n.height),r.fillStyle=`#e6edf3`,r.font=`bold 15px system-ui, -apple-system, sans-serif`,r.fillText(`Han Engine Phase R6 — AOV Contact Sheet (${ri.length} Passes + Compositor Reconstruction)`,12,25),ri.forEach((t,n)=>{let i=n%4,a=Math.floor(n/4),o=12+i*292,s=38+a*(e+22+12),c=this.readPassRGBA(t),l=this.rgbaToCanvas(c,this.width,this.height);r.drawImage(l,o,s,280,e),r.strokeStyle=`#30363d`,r.strokeRect(o,s,280,e),r.fillStyle=`#c9d1d9`,r.font=`12px monospace`,r.fillText(ii[t],o+4,s+e+15)});let i=38+2*(e+22+12)+12,a=this.readPassRGBA(`composited`),o=this.readPassRGBA(`beauty`),s=this.rgbaToCanvas(a,this.width,this.height),c=this.rgbaToCanvas(o,this.width,this.height);return r.drawImage(c,12,i,280,e),r.strokeStyle=`#58a6ff`,r.strokeRect(12,i,280,e),r.fillStyle=`#79c0ff`,r.font=`12px monospace`,r.fillText(`Reference: Beauty (Direct)`,16,i+e+15),r.drawImage(s,304,i,280,e),r.strokeStyle=`#3fb950`,r.strokeRect(304,i,280,e),r.fillStyle=`#56d364`,r.fillText(ii.composited,308,i+e+15),n.toDataURL(`image/png`)}dispose(){for(let e of this.targets.values())e.dispose();this.targets.clear(),this.quadMesh.geometry.dispose(),this.normalMat.dispose(),this.depthMat.dispose(),this.aoMat.dispose(),this.compMat.dispose(),this.blitMat.dispose()}};function U(e,t,n){return{x:e,y:t,z:n}}function W(e,t){return{x:e.x+t.x,y:e.y+t.y,z:e.z+t.z}}function sc(e,t){return{x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}}function G(e,t){return{x:e.x*t,y:e.y*t,z:e.z*t}}function cc(e,t){return{x:e.x*t.x,y:e.y*t.y,z:e.z*t.z}}function K(e,t){return e.x*t.x+e.y*t.y+e.z*t.z}function lc(e,t){return{x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x}}function uc(e){let t=Math.sqrt(K(e,e))||1;return{x:e.x/t,y:e.y/t,z:e.z/t}}function dc(e){return Math.min(1,Math.max(0,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)))}function el(e,t,n={}){let r=function(e){let t=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,Math.round(e))):r,n=typeof e.samplesOverride==`number`&&Number.isFinite(e.samplesOverride)&&e.samplesOverride>0?Math.min(2048,Math.max(1,Math.round(e.samplesOverride))):null;return{enabled:typeof e.enabled==`boolean`?e.enabled:si.enabled,width:t(e.width,64,1024,si.width),height:t(e.height,64,1024,si.height),maxBounces:t(e.maxBounces,1,8,si.maxBounces),denoise:typeof e.denoise==`boolean`?e.denoise:si.denoise,denoiseStrength:((e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r)(e.denoiseStrength,0,1.5,si.denoiseStrength),samplesOverride:n}}({...si,...n,enabled:!0}),i=li({resolvedTier:e,render:{pathTraceSamples:t}},r),a=r.width,o=r.height,s=a*o,c=performance.now(),l=[{center:U(.4,3.6,.5),radius:.85,albedo:U(1,1,1),emissive:U(11.5,10.6,9.2),roughness:1,ior:1,kind:`emissive`},{center:U(-3.2,2.2,1.5),radius:.55,albedo:U(1,1,1),emissive:U(4.5,6.2,9),roughness:1,ior:1,kind:`emissive`},{center:U(0,.85,0),radius:.85,albedo:U(.95,.99,1),emissive:U(0,0,0),roughness:.03,ior:1.52,kind:`glass`},{center:U(-1.55,.62,-.35),radius:.62,albedo:U(.92,.66,.36),emissive:U(0,0,0),roughness:.18,ior:1.5,kind:`metal`},{center:U(1.5,.58,-.2),radius:.58,albedo:U(.84,.28,.22),emissive:U(0,0,0),roughness:.85,ior:1.5,kind:`diffuse`}],u=U(0,1.55,4.15),d=uc(sc(U(0,.72,0),u)),f=uc(lc(d,U(0,1,0))),p=lc(f,d),m=Math.tan(40*Math.PI/180*.5),h=a/o*m,g=new Float64Array(s),_=new Float64Array(s),v=new Float64Array(s),y=new Float32Array(s*3),b=new Float32Array(s*3),x=new Float32Array(s),S=new ui(s),C=[],w=new Set([1,2,4,8,16,32,64,128,256,512,1024,i.targetSamples]),T=0x9e3779b9,ee=()=>(T^=T<<13,T^=T>>>17,((T^=T<<5)>>>0&0x7fffffff)/0x80000000),te=()=>{let e=ee()*2-1,t=ee()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return U(n*Math.cos(t),n*Math.sin(t),e)},ne=(e,t)=>{let n=1e9,r=null,i=!1;if(t.y<-1e-5){let r=-e.y/t.y;r>1e-4&&r<n&&(n=r,i=!0)}for(let a=0;a<l.length;a++){let o=l[a],s=sc(e,o.center),c=K(s,t),u=K(s,s)-o.radius*o.radius,d=c*c-u;if(d>0){let e=Math.sqrt(d),t=-c-e;t<=1e-4&&(t=-c+e),t>1e-4&&t<n&&(n=t,r=o,i=!1)}}if(i){let r=W(e,G(t,n)),i=Math.floor(r.x*1.25)+Math.floor(r.z*1.25)&1?U(.24,.27,.32):U(.72,.74,.77);return{t:n,p:r,n:U(0,1,0),frontFace:!0,albedo:i,emissive:U(0,0,0),roughness:.72,ior:1.5,kind:`diffuse`}}if(r){let i=W(e,G(t,n)),a=G(sc(i,r.center),1/r.radius),o=K(t,a)<0,s=o?a:G(a,-1);return{t:n,p:i,n:s,frontFace:o,albedo:r.albedo,emissive:r.emissive,roughness:r.roughness,ior:r.ior,kind:r.kind}}return null};for(let e=1;e<=i.targetSamples;e++){for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=t*a+n,s=(n+ee())/a*2-1,c=1-(t+ee())/o*2,l=u,S=uc(W(W(d,G(f,s*h)),G(p,c*m))),C=U(1,1,1),w=U(0,0,0);for(let t=0;t<i.maxBounces;t++){let n=ne(l,S);if(!n){let e=Math.max(0,Math.min(1,S.y*.5+.5)),t=W(G(U(.14,.17,.23),1-e),G(U(.32,.44,.62),e));w=W(w,cc(C,t));break}if(t===0&&e===1&&(y[r*3]=n.n.x,y[r*3+1]=n.n.y,y[r*3+2]=n.n.z,b[r*3]=n.albedo.x,b[r*3+1]=n.albedo.y,b[r*3+2]=n.albedo.z),n.kind===`emissive`){w=W(w,cc(C,n.emissive));break}if(n.kind===`diffuse`){C=cc(C,n.albedo);let e=W(n.n,te());S=K(e,e)>1e-6?uc(e):n.n,l=W(n.p,G(n.n,.001))}else if(n.kind===`metal`){if(S=uc(W(sc(S,G(n.n,2*K(S,n.n))),G(te(),n.roughness))),K(S,n.n)<=0)break;C=cc(C,n.albedo),l=W(n.p,G(n.n,.001))}else{let e=n.frontFace?1/n.ior:n.ior,t=Math.min(1,K(G(S,-1),n.n)),r=Math.sqrt(Math.max(0,1-t*t)),i=((1-e)/(1+e))**2,a=i+(1-i)*(1-t)**5;if(e*r>1||a>ee())S=uc(sc(S,G(n.n,2*K(S,n.n)))),l=W(n.p,G(n.n,.001));else{let r=G(W(S,G(n.n,t)),e);S=uc(W(r,G(n.n,-Math.sqrt(Math.abs(1-K(r,r)))))),l=W(n.p,G(n.n,-.001))}C=cc(C,n.albedo)}}let T=Math.min(12,w.x),E=Math.min(12,w.y),D=Math.min(12,w.z);g[r]=(g[r]??0)+T,_[r]=(_[r]??0)+E,v[r]=(v[r]??0)+D,x[r]=.2126*T+.7152*E+.0722*D}let t=S.addFrameLuminance(x);w.has(e)&&C.push({samples:e,meanVariance:Number(t.meanVariance.toFixed(6)),rmsDelta:Number(t.rmsDelta.toFixed(6)),elapsedMs:Number((performance.now()-c).toFixed(1))})}let E=new Float32Array(s*3),D=1/i.targetSamples;for(let e=0;e<s;e++)E[e*3]=(g[e]??0)*D,E[e*3+1]=(_[e]??0)*D,E[e*3+2]=(v[e]??0)*D;let O=new Float32Array(E);if(i.denoiseAllowed&&r.denoiseStrength>.01){let e=.35*r.denoiseStrength+.08;for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=t*a+n,i=E[r*3]??0,s=E[r*3+1]??0,c=E[r*3+2]??0,l=y[r*3]??0,u=y[r*3+1]??0,d=y[r*3+2]??0,f=b[r*3]??0,p=b[r*3+1]??0,m=b[r*3+2]??0,h=0,g=0,_=0,v=0;for(let r=-2;r<=2;r++){let x=Math.min(o-1,Math.max(0,t+r));for(let t=-2;t<=2;t++){let o=Math.min(a-1,Math.max(0,n+t)),S=x*a+o,C=E[S*3]??0,w=E[S*3+1]??0,T=E[S*3+2]??0,ee=(i-C)**2+(s-w)**2+(c-T)**2,te=(l-(y[S*3]??0))**2+(u-(y[S*3+1]??0))**2+(d-(y[S*3+2]??0))**2,ne=(f-(b[S*3]??0))**2+(p-(b[S*3+1]??0))**2+(m-(b[S*3+2]??0))**2,D=t*t+r*r,O=Math.exp(-D/(3.2*1.6)-ee/(2*e*e)-te/(.7*.35)-ne/.125);h+=C*O,g+=w*O,_+=T*O,v+=O}}let x=1/Math.max(1e-6,v);O[r*3]=h*x,O[r*3+1]=g*x,O[r*3+2]=_*x}}let re=Number((performance.now()-c).toFixed(1)),k=C[C.length-1],ie=e=>{let t=document.createElement(`canvas`);t.width=a,t.height=o;let n=t.getContext(`2d`),r=n.createImageData(a,o);for(let t=0;t<s;t++){let n=dc(e[t*3]??0)**(1/2.2),i=dc(e[t*3+1]??0)**(1/2.2),a=dc(e[t*3+2]??0)**(1/2.2);r.data[t*4]=Math.round(n*255),r.data[t*4+1]=Math.round(i*255),r.data[t*4+2]=Math.round(a*255),r.data[t*4+3]=255}return n.putImageData(r,0,0),t},ae=ie(E),oe=ie(O),se=document.createElement(`canvas`);se.width=a*2+36,se.height=44+o+28;let A=se.getContext(`2d`);return A.fillStyle=`#0d1117`,A.fillRect(0,0,se.width,se.height),A.fillStyle=`#e6edf3`,A.font=`bold 13px system-ui, -apple-system, sans-serif`,A.fillText(`Phase R6 Path-Traced Still — ${e.toUpperCase()} (${i.targetSamples} spp, ${i.maxBounces} bounces, ${re} ms)`,12,18),A.fillStyle=`#8b949e`,A.font=`10px monospace`,A.fillText(`CPU Monte Carlo (NOT Cycles) · meanVar=${k?.meanVariance??0} · bilateral denoise`,12,34),A.drawImage(ae,12,44),A.drawImage(oe,24+a,44),A.strokeStyle=`#30363d`,A.strokeRect(12,44,a,o),A.strokeRect(24+a,44,a,o),A.fillStyle=`#c9d1d9`,A.font=`11px monospace`,A.fillText(`Raw Monte Carlo (${i.targetSamples} spp)`,16,44+o+17),A.fillText(i.denoiseAllowed?`Joint Bilateral Denoised (Normal+Albedo)`:`Denoise Off`,24+a+4,44+o+17),{summary:{backend:i.backend,backendLabel:oi,tier:e,width:a,height:o,samplesCompleted:i.targetSamples,maxBounces:i.maxBounces,denoised:i.denoiseAllowed,elapsedMs:re,finalMeanVariance:k?.meanVariance??0,convergenceCurve:C,diagnostic:i.diagnostic},rawDataUrl:ae.toDataURL(`image/png`),denoisedDataUrl:oe.toDataURL(`image/png`),comparisonDataUrl:se.toDataURL(`image/png`)}}var tl=[`sphere`,`box`,`capsule`];function q(e){return{ok:!0,value:e}}function nl(e){return{ok:!1,errors:e}}function rl(e){return e.map(e=>`[${e.code}] ${e.path}: ${e.message}`).join(`; `)}function J(e,t){if(!e.ok)throw Error(`${t}: ${rl(e.errors)}`);return e.value}function il(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return nl([{code:`INVALID_HEX`,path:`color`,message:`expected #rrggbb, got "${e}"`}]);let n=parseInt(t[1],16);return q(tt([(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]))}function al(e){let t=le(e),n=e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,`0`);return`#${n(t[0])}${n(t[1])}${n(t[2])}`}var ol={checker:`era4-texture-checker`,gradient:`era4-texture-gradient`},sl=1e4;function cl(e,t,n,r,i,a,o,s=!1){let c=J(il(n),`preset ${t} colour`);return J(O({schemaVersion:1,id:e,name:t,baseColor:[c[0],c[1],c[2],o],metallic:r,roughness:i,normalScale:1,...s?{transmission:rn.transmission,ior:rn.ior,thickness:rn.thickness,attenuationColor:[...rn.attenuationColor],attenuationDistance:rn.attenuationDistance}:{},emissive:[c[0]*a,c[1]*a,c[2]*a],occlusion:1,alphaMode:o<1?`blend`:`opaque`,alphaCutoff:.5,doubleSided:!1,textures:{baseColor:null,metallicRoughness:null,normal:null,emissive:null,occlusion:null}}),`preset ${t}`)}var ll={metal:{name:`metal`,hex:`#b8c0cc`,metallic:1,roughness:.25,emissiveIntensity:0,alpha:1},plastic:{name:`plastic`,hex:`#e0483e`,metallic:0,roughness:.45,emissiveIntensity:0,alpha:1},rubber:{name:`rubber`,hex:`#23262b`,metallic:0,roughness:.95,emissiveIntensity:0,alpha:1},glass:{name:`glass (transmission)`,hex:`#ffffff`,metallic:0,roughness:.05,emissiveIntensity:0,alpha:1}},ul=class e{materials;graph;rig;textures=new oe;ledger=new k(`era4-panel-three`);switchMachine;selected=`sphere`;activeTexturePattern=`checker`;nodeCounter=0;disposedFlag=!1;constructor(){let t=(e,t)=>{let n=ll[t];return cl(`era4-${e}-material`,n.name,n.hex,n.metallic,n.roughness,n.emissiveIntensity,n.alpha,t===`glass`)},n=J(il(`#3e7de0`),`capsule colour`);this.materials={sphere:t(`sphere`,`plastic`),box:t(`box`,`metal`),capsule:J(P(`era4-capsule-material`,{name:`custom`,baseColor:[n[0],n[1],n[2],1],metallic:.1,roughness:.5}),`capsule material`)},this.graph=J(un({schemaVersion:1,nodes:[{kind:`constantColor`,id:`n1`,value:[...J(il(`#ff8800`),`n1`),1]},{kind:`constantColor`,id:`n2`,value:[1,1,1,1]},{kind:`multiply`,id:`n3`,inputs:{a:{nodeId:`n1`},b:{nodeId:`n2`}}},{kind:`constantScalar`,id:`n4`,value:.35},{kind:`outputPbr`,id:`n5`,inputs:{baseColor:{nodeId:`n3`},roughness:{nodeId:`n4`}}}]}),`initial graph`),this.nodeCounter=5,this.rig=J(nr({schemaVersion:1,camera:{kind:`perspective`,id:`era4-camera`,fovYDegrees:45,aspect:16/9,near:.1,far:100},lights:[{kind:`directional`,id:`era4-sun`,color:[1,1,1],intensity:2.4*sl,intensityUnit:`lux`,direction:e.sunDirection(40),castShadow:!0},{kind:`ambient`,id:`era4-ambient`,color:J(il(`#dfe8ff`),`ambient colour`),intensity:.9,intensityUnit:`unitless`}],shadow:{enabled:!0,mapSize:1024,bias:-5e-4,normalBias:.02,radius:2,cascadeCount:1,cascadeSplitLambda:.5}}),`initial rig`),J(this.ensureTexture(`checker`),`checker texture`),this.switchMachine=new M(this.canonicalHash())}static sunDirection(e){let t=e*Math.PI/180;return[-Math.sin(t),-.875,-Math.cos(t)]}get isDisposed(){return this.disposedFlag}get texturePattern(){return this.activeTexturePattern}get activeTextureId(){return ol[this.activeTexturePattern]}material(e){return this.materials[e]}guardDisposed(){return this.disposedFlag?nl([{code:`PANEL_DISPOSED`,path:`panel`,message:`panel core is disposed`}]):null}canonicalHash(){let e=tl.map(e=>J(ct(this.materials[e]),`serialize material`));e.push(J(I(this.graph),`serialize graph`)),e.push(J(j(this.rig),`serialize rig`)),e.push(JSON.stringify(this.textures.list().map(e=>[e.descriptor.id,e.state,e.refCount])));let t=e.join(`
`),n=5381;for(let e=0;e<t.length;e++)n=(n<<5)+n+t.charCodeAt(e)>>>0;return n.toString(16).padStart(8,`0`)}serializedMaterial(e){return J(ct(this.materials[e]),`serialize material`)}serializedGraph(){return J(I(this.graph),`serialize graph`)}editMaterial(e,t){let n=this.guardDisposed();if(n)return n;let r={...this.materials[e],...t,textures:{...this.materials[e].textures,...t.textures??{}}},i=O(r,`material.${e}`);return i.ok?(this.materials[e]=i.value,q(i.value)):i}assignPreset(e,t){let n=ll[t],r=cl(this.materials[e].id,n.name,n.hex,n.metallic,n.roughness,n.emissiveIntensity,n.alpha,t===`glass`);return t===`glass`?this.editMaterial(e,{...r,textures:this.materials[e].textures}):this.editMaterial(e,{...r,transmission:void 0,ior:void 0,thickness:void 0,attenuationColor:void 0,attenuationDistance:void 0,textures:this.materials[e].textures})}setBaseColorHex(e,t){let n=il(t);if(!n.ok)return n;let r=this.materials[e].baseColor[3];return this.editMaterial(e,{baseColor:[n.value[0],n.value[1],n.value[2],r],name:`custom`})}emissiveIntensity(e){let t=this.materials[e].emissive;return Math.max(t[0],t[1],t[2])}emissiveHex(e){let t=this.materials[e].emissive,n=this.emissiveIntensity(e);return n<=0?`#000000`:al([t[0]/n,t[1]/n,t[2]/n])}setEmissiveHex(e,t){let n=il(t);if(!n.ok)return n;let r=this.emissiveIntensity(e)||1;return this.editMaterial(e,{emissive:[n.value[0]*r,n.value[1]*r,n.value[2]*r]})}setEmissiveIntensity(e,t){let n=this.emissiveIntensity(e),r;if(n>0){let t=this.materials[e].emissive;r=[t[0]/n,t[1]/n,t[2]/n]}else{let t=this.materials[e].baseColor,n=Math.max(t[0],t[1],t[2]);r=n>0?[t[0]/n,t[1]/n,t[2]/n]:[1,1,1]}return this.editMaterial(e,{emissive:[r[0]*t,r[1]*t,r[2]*t]})}ensureTexture(e){let t=ol[e];if(this.textures.get(t).ok)return q(t);let n=this.textures.register({id:t,width:128,height:128,format:`rgba8`,colorSpace:`srgb`,wrapS:`repeat`,wrapT:`repeat`,minFilter:`linear-mipmap-linear`,magFilter:`linear`,generateMipmaps:!0});if(!n.ok)return n;let r=this.textures.upload(t);if(!r.ok)return r;let i=this.textures.markReady(t);return i.ok?q(t):i}setTextureEnabled(e,t){let n=this.guardDisposed();if(n)return n;let r=this.materials[e].textures.baseColor;if(t){if(r===this.activeTextureId)return q(this.materials[e]);let t=this.ensureTexture(this.activeTexturePattern);if(!t.ok)return t;let n=this.textures.acquire(this.activeTextureId);if(!n.ok)return n;let i=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:this.activeTextureId}});return i.ok?r&&this.textures.release(r):this.textures.release(this.activeTextureId),i}if(r===null)return q(this.materials[e]);let i=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:null}});if(!i.ok)return i;let a=this.textures.release(r);return a.ok?i:a}setTexturePattern(e){let t=this.guardDisposed();if(t)return t;if(e===this.activeTexturePattern)return q(e);let n=this.ensureTexture(e);if(!n.ok)return n;let r=this.activeTextureId,i=ol[e];this.activeTexturePattern=e;for(let e of tl){if(this.materials[e].textures.baseColor!==r)continue;let t=this.textures.acquire(i);if(!t.ok)return t;let n=this.editMaterial(e,{textures:{...this.materials[e].textures,baseColor:i}});if(!n.ok)return this.textures.release(i),n;let a=this.textures.release(r);if(!a.ok)return a}return q(e)}commitGraph(e){let t=this.guardDisposed();if(t)return t;let n=un(e);return n.ok?(this.graph=n.value,q(n.value)):n}graphWith(e){return this.commitGraph({schemaVersion:1,nodes:e})}addNode(e){let t=[...this.graph.nodes],n=()=>`n${++this.nodeCounter}`;if(e===`multiply`){let r=t.find(e=>e.kind===`constantColor`||e.kind===`multiply`)?.id;if(!r){r=n();let e=J(il(`#ff8800`),`seed colour`);t.push({kind:`constantColor`,id:r,value:[...e,1]})}let i={kind:e,id:n(),inputs:{a:{nodeId:r},b:{nodeId:r}}};t.push(i);let a=this.graphWith(t);return a.ok?q(i):a}let r=e===`constantColor`?{kind:e,id:n(),value:[...J(il(`#ff8800`),`node colour`),1]}:{kind:e,id:n(),value:.35};t.push(r);let i=this.graphWith(t);return i.ok?q(r):i}removeNode(e){return this.graphWith(this.graph.nodes.filter(t=>t.id!==e))}connect(e,t,n){let r=n===null?null:n.split(`.`)[0],i=this.graph.nodes.map(n=>{if(n.id!==e)return n;if(n.kind===`multiply`||n.kind===`add`||n.kind===`outputPbr`){let e={...n.inputs};return r===null?delete e[t]:e[t]={nodeId:r},{...n,inputs:e}}return n});return this.graph.nodes.some(t=>t.id===e)?this.graphWith(i):nl([{code:`UNKNOWN_NODE_REF`,path:`graph.nodes.${e}`,message:`unknown node "${e}"`}])}setNodeColorHex(e,t){let n=il(t);return n.ok?this.graphWith(this.graph.nodes.map(t=>t.id===e&&t.kind===`constantColor`?{...t,value:[n.value[0],n.value[1],n.value[2],t.value[3]]}:t)):n}setNodeScalar(e,t){return this.graphWith(this.graph.nodes.map(n=>n.id===e&&n.kind===`constantScalar`?{...n,value:t}:n))}evaluateGraphToSelected(){let e=this.guardDisposed();if(e)return e;let t=cn(this.graph);if(!t.ok)return t;let n=this.materials[this.selected],r=t.value.material,i=this.editMaterial(this.selected,{baseColor:[r.baseColor[0],r.baseColor[1],r.baseColor[2],n.baseColor[3]],roughness:r.roughness,name:`node-graph`});return i.ok?q({material:i.value,order:t.value.order,baseColorHex:al([r.baseColor[0],r.baseColor[1],r.baseColor[2]]),roughness:r.roughness}):i}commitRig(e){let t=this.guardDisposed();if(t)return t;let n=nr(e);return n.ok?(this.rig=n.value,q(n.value)):n}sunLight(){return this.rig.lights.find(e=>e.kind===`directional`)}ambientLight(){return this.rig.lights.find(e=>e.kind===`ambient`)}get sunIntensity(){return this.sunLight().intensity/sl}get sunAngleDegrees(){let e=this.sunLight().direction;return Math.atan2(-e[0],-e[2])*180/Math.PI}get sunDirection(){return this.sunLight().direction}get hemiIntensity(){return this.ambientLight().intensity}get shadowsOn(){return this.rig.shadow.enabled}setSunIntensity(e){return this.commitRig({...this.rig,lights:this.rig.lights.map(t=>t.kind===`directional`?{...t,intensity:e*sl}:t)})}setSunAngleDegrees(t){return this.commitRig({...this.rig,lights:this.rig.lights.map(n=>n.kind===`directional`?{...n,direction:e.sunDirection(t)}:n)})}setHemiIntensity(e){return this.commitRig({...this.rig,lights:this.rig.lights.map(t=>t.kind===`ambient`?{...t,intensity:e}:t)})}setShadowsOn(e){return this.commitRig({...this.rig,shadow:{...this.rig.shadow,enabled:e}})}capabilityNegotiation(e){return R(e,[{feature:`pbr`,required:!0},{feature:`shadows`,required:!0},{feature:`textures`,required:!0},{feature:`transparency`},{feature:`transmission`},{feature:`webgpu`}])}switchRenderer(e,t){let n=this.canonicalHash();return{result:this.switchMachine.switchTo(e,{projectHash:n,...e===`babylon`&&!t?{activate:()=>!1}:t?{activate:t}:{},hashAfter:()=>this.canonicalHash()}),hashBefore:n,hashAfter:this.canonicalHash(),negotiation:this.capabilityNegotiation(e)}}get lastSwitchAttempt(){let e=this.switchMachine.history,t=e[e.length-1];return t?{target:t.target,outcome:t.outcome}:null}dispose(){if(!this.disposedFlag){this.disposedFlag=!0;for(let e of tl){let t=this.materials[e].textures.baseColor;t&&this.textures.release(t)}for(let e of this.textures.list())e.state!==`disposed`&&this.textures.dispose(e.descriptor.id)}return this.ledger.teardown()}};function Y(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function X(e,t){return e.setAttribute(`data-testid`,t),e}var dl={constantColor:`ConstantColor`,constantScalar:`ConstantScalar`,multiply:`Multiply`,outputPbr:`Output`},eu={multiply:{a:`color`,b:`color`},outputPbr:{baseColor:`color`,roughness:`scalar`}};function tu(e){return e===`constantColor`||e===`multiply`?`color`:e===`constantScalar`?`scalar`:null}function t(e){let t=new ul,n=!1,r=`#14181f`,a=``,l=X(Y(`button`,`era4-toggle`,`Era IV Materials`),`era4-toggle`);l.type=`button`,l.setAttribute(`aria-expanded`,`false`);let f=X(Y(`section`,`era1-panel era4-panel`),`era4-panel`);f.hidden=!0,f.setAttribute(`aria-label`,`Era IV materials and renderer panel`);let p=Y(`div`,`era1-head`);p.append(Y(`b`,void 0,`Era IV Materials / Renderer (P716–P733)`));let h=Y(`button`,void 0,`Close`);h.type=`button`,p.append(h);let g=X(Y(`div`,`era1-canvas-wrap`),`era4-canvas-wrap`),b=X(Y(`div`,`era1-status`,`ready`),`era4-status`);b.setAttribute(`role`,`status`);let x=X(Y(`div`,`era1-error`),`era4-error`);x.setAttribute(`role`,`alert`);let ne=Y(`div`,`era1-footer`,`Canonical core state (era4-material / era4-renderer): materials, node graph, texture registry, lighting rig, adapter switch machine, disposal ledger. Three.js preview mirrors canonical values. Glass preset = canonical transmission/ior/thickness/attenuation via Three MeshPhysicalMaterial transmission (screen-space refraction approximation, not ray-traced; Babylon adapter does not apply transmission — glass is opaque PBR there). Node editor is list-based (typed sockets), not drag-canvas. Babylon renders for real in this panel (diagnostic WebGL2 adapter, lazy-loaded; procedural texture not mirrored); Three is production/default and the rollback target. Parity capture diffs Three vs Babylon pixels on this device (budget diffFraction ≤ 0.02, tolerance 16); headless SwiftShader numbers are NOT device GPU evidence. Hemisphere preview mirrors canonical ambient light; background/orbit are preview-only.`);e.append(l,f);let E=new at({antialias:!0});E.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),E.shadowMap.enabled=!0,E.shadowMap.type=2,E.domElement.className=`era1-canvas`,X(E.domElement,`era4-canvas`),g.append(E.domElement),t.ledger.register({id:`era4-renderer`,kind:`render-target`,owner:`era4-panel`,onDispose:()=>E.dispose()});let D=new ie;D.background=new rt(r);let O=new te(45,16/9,.1,100),re=new se(0xdfe8ff,2764602,t.hemiIntensity);D.add(re);let k=new ut(0xffffff,t.sunIntensity);k.castShadow=!0,k.shadow.mapSize.set(t.rig.shadow.mapSize,t.rig.shadow.mapSize),k.shadow.camera.left=-6,k.shadow.camera.right=6,k.shadow.camera.top=6,k.shadow.camera.bottom=-6,D.add(k);let oe=new C({color:`#232a35`,roughness:1}),A=new v(24,24),ce=new _(A,oe);ce.rotation.x=-Math.PI/2,ce.position.y=-1.05,ce.receiveShadow=!0,D.add(ce),t.ledger.register({id:`era4-ground-geometry`,kind:`geometry`,owner:`era4-panel`,onDispose:()=>A.dispose()}),t.ledger.register({id:`era4-ground-material`,kind:`material`,owner:`era4-panel`,onDispose:()=>oe.dispose()});let le={},ue={},de=[{id:`sphere`,geo:new lt(.85,40,28),x:-2.1},{id:`box`,geo:new er(1.4,1.4,1.4),x:0},{id:`capsule`,geo:new o(.55,.9,8,24),x:2.1}];for(let e of de){let n=new i;ue[e.id]=n;let r=new _(e.geo,n);r.position.set(e.x,0,0),r.castShadow=!0,r.receiveShadow=!0,le[e.id]=r,D.add(r),t.ledger.register({id:`era4-${e.id}-geometry`,kind:`geometry`,owner:`era4-panel`,onDispose:()=>e.geo.dispose()}),t.ledger.register({id:`era4-${e.id}-material`,kind:`material`,owner:`era4-panel`,onDispose:()=>n.dispose()})}let tt=new ca(D,E,k),j=new io(D,E),M=en,it=new lo(D),N=or,P=new as(E),F=ei,I=new oc(E),L={...ai},ot={...si};sa(oe,tt.pcssUniforms);for(let e of tl)sa(ue[e],tt.pcssUniforms);let R=nn,z=null,st=0,ct=null,rn=X(Y(`canvas`,`era4-thumb`),`era4-texture-thumb`);rn.width=128,rn.height=128,rn.setAttribute(`aria-label`,`Procedural texture preview`);let an=new s(rn);function on(){let e=rn.getContext(`2d`);if(e){if(t.texturePattern===`gradient`){let t=e.createLinearGradient(0,0,128,128);t.addColorStop(0,`#f7768e`),t.addColorStop(.5,`#e0af68`),t.addColorStop(1,`#7aa2f7`),e.fillStyle=t,e.fillRect(0,0,128,128)}else{let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`#ffffff`),t.addColorStop(1,`#9ece6a`),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle=`rgba(20,24,31,0.85)`;for(let t=0;t<8;t++)for(let n=0;n<8;n++)(n+t)%2==0&&e.fillRect(n*16,t*16,16,16)}an.needsUpdate=!0}}an.colorSpace=tn,an.wrapS=an.wrapT=ee,an.repeat.set(2,2),t.ledger.register({id:`era4-canvas-texture`,kind:`texture`,owner:`era4-panel`,onDispose:()=>an.dispose()}),on();function sn(e){let n=t.material(e),r=ue[e];r.color.setRGB(n.baseColor[0],n.baseColor[1],n.baseColor[2],S),r.metalness=n.metallic,r.roughness=n.roughness,r.emissive.setRGB(n.emissive[0],n.emissive[1],n.emissive[2],S),r.emissiveIntensity=1;let i=et(n);r.transmission=i.transmission,r.ior=i.ior,r.thickness=i.thickness,r.attenuationColor.setRGB(i.attenuationColor[0],i.attenuationColor[1],i.attenuationColor[2],S),r.attenuationDistance=i.attenuationDistance,r.transparent=n.alphaMode===`blend`&&i.transmission===0,r.opacity=n.baseColor[3],r.alphaTest=n.alphaMode===`mask`?n.alphaCutoff:0,r.side=n.doubleSided?2:0,r.map=n.textures.baseColor===null?null:an,r.needsUpdate=!0}let cn=.45,ln=1.1,un=!1,dn=0,tr=0,nr=E.domElement;function rr(e){e.addEventListener(`pointerdown`,t=>{un=!0,dn=t.clientX,tr=t.clientY,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{un&&(cn-=(e.clientX-dn)*.008,ln=Math.min(1.5,Math.max(.2,ln-(e.clientY-tr)*.008)),dn=e.clientX,tr=e.clientY,oa())});let t=()=>{un=!1};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}rr(nr);function ar(){return{x:7.5*Math.sin(ln)*Math.sin(cn),y:7.5*Math.cos(ln),z:7.5*Math.sin(ln)*Math.cos(cn)}}let B=null,sr=null,cr=null,lr=0,ur=0,dr=0,V=!1,ti=null,ni=()=>B!==null&&t.switchMachine.activeAdapter===`babylon`,oi=X(Y(`div`,`era4-diagnostic`),`era4-babylon-depth-status`);oi.setAttribute(`role`,`status`),oi.textContent=`Babylon R3-R6 depth: not active (Three production; switch to Babylon to apply R3-R6 in Babylon)`;function ci(){let e=ni()&&B?B.depthStatus():[];if(window.__era4BabylonDepth={active:ni(),statuses:e,captureAovStats:()=>B?.captureAovStats()??Promise.resolve([])},!ni()){oi.textContent=`Babylon R3-R6 depth: not active (Three production; switch to Babylon to apply R3-R6 in Babylon)`;return}let t=e.filter(e=>e.state!==`OFF`).map(e=>`${e.stage} ${e.feature}: ${e.state}`);oi.textContent=`Babylon R3-R6 depth: `+(t.length?t.join(` · `):`all stages OFF in config`)+` (NOT WIRED = not implemented in Babylon adapter, no Three fallback)`}function ui(){window.__era4Babylon={active:ni(),activeAdapter:t.switchMachine.activeAdapter,switchState:t.switchMachine.state,activations:ur,disposeTotal:dr,canonicalHash:t.canonicalHash()}}function ia(){return{objects:de.map(e=>{let n=t.material(e.id),r=et(n);return{id:e.id,x:e.x,baseColorHex:al([n.baseColor[0],n.baseColor[1],n.baseColor[2]]),roughness:n.roughness,metallic:n.metallic,emissiveHex:t.emissiveHex(e.id),emissiveIntensity:t.emissiveIntensity(e.id),opacity:n.baseColor[3],doubleSided:n.doubleSided,transmission:r.transmission,ior:r.ior,attenuationHex:al(r.attenuationColor),attenuationDistance:r.attenuationDistance}}),backgroundHex:r,sunIntensity:t.sunIntensity,sunDirection:t.sunDirection,hemiIntensity:t.hemiIntensity,shadowsOn:t.shadowsOn}}function aa(){if(cr){let e=cr;cr=null,t.ledger.dispose(e)}else B&&(B.dispose(),dr+=B.disposeCount,B=null,sr?.remove(),sr=null,nr.style.display=`block`);ui(),ci()}function oa(){if(ni()&&B){try{let e=g.clientWidth||640;B.setDepth({volumetrics:M,materials:N,post:F,aov:L,sunDirection:t.sunDirection,hairAnchor:{position:[le.sphere.position.x,le.sphere.position.y,le.sphere.position.z],radius:.85}}),B.render(ia(),ar(),e,320),ci()}catch(e){let n=e instanceof Error?e.message:String(e);aa(),ol(t.switchRenderer(`babylon`,()=>{throw Error(n)}),n),x.textContent=`Babylon render failed, rolled back to Three: ${n}`,a=`babylon render failed (rolled back to three)`,$()}return}z&&ct&&(D.remove(z),t.ledger.dispose(ct),z=null,ct=null),z=new y(le[t.selected],0xe0af68);let e=z.geometry;ct=`era4-helper-${++st}`,t.ledger.register({id:ct,kind:`geometry`,owner:`era4-panel`,onDispose:()=>e.dispose()}),D.add(z),O.position.set(7.5*Math.sin(ln)*Math.sin(cn),7.5*Math.cos(ln),7.5*Math.sin(ln)*Math.cos(cn)),O.lookAt(0,0,0);let n=g.clientWidth||640;E.setSize(n,320,!1),O.aspect=n/320,O.updateProjectionMatrix(),L.enabled?(I.captureAllPasses(D,O),I.displayActivePassToScreen()):P.render(D,O,()=>{j.renderOverlay(O)})}let la=[];function ua(e){let t=Y(`div`,`era4-section`);return t.append(Y(`b`,`era4-section-title`,e)),la.push(t),t}function da(e){return e.ok?(x.textContent=``,!0):(x.textContent=rl(e.errors),!1)}function eo(e,t,n,r,i,a,o,s){let c=Y(`label`,`era4-field`),l=Y(`span`,`era4-val`,o().toFixed(2));c.append(Y(`span`,void 0,t),l);let u=X(Y(`input`),n);return u.type=`range`,u.min=String(r),u.max=String(i),u.step=String(a),u.value=String(o()),u.setAttribute(`aria-label`,t),u.addEventListener(`input`,()=>{da(s(Number(u.value)))||ls(),l.textContent=o().toFixed(2),$()}),c.append(u),e.append(c),u}function to(e,t,n,r,i){let a=Y(`label`,`era4-field`);a.append(Y(`span`,void 0,t));let o=X(Y(`input`),n);return o.type=`color`,o.value=r(),o.setAttribute(`aria-label`,t),o.addEventListener(`input`,()=>{da(i(o.value))||ls(),$()}),a.append(o),e.append(a),o}function no(e,t,n,r){let i=X(Y(`button`,void 0,t),n);return i.type=`button`,i.addEventListener(`click`,()=>{try{x.textContent=``,r(),$()}catch(e){x.textContent=e instanceof Error?e.message:String(e),$(!1)}}),e.append(i),i}let ro=ua(`Material inspector + assignment (P717, canonical core)`),ao=Y(`div`,`era1-row`),oo={};for(let e of tl)oo[e]=no(ao,e,`era4-object-${e}`,()=>{t.selected=e,a=`selected ${e}`,ls()});ro.append(ao);let so=()=>t.material(t.selected),co=to(ro,`Base color`,`era4-color`,()=>al([so().baseColor[0],so().baseColor[1],so().baseColor[2]]),e=>t.setBaseColorHex(t.selected,e)),uo=eo(ro,`Metallic`,`era4-metallic`,0,1,.01,()=>so().metallic,e=>t.editMaterial(t.selected,{metallic:e,name:`custom`})),es=eo(ro,`Roughness`,`era4-roughness`,0,1,.01,()=>so().roughness,e=>t.editMaterial(t.selected,{roughness:e,name:`custom`})),ts=eo(ro,`Transmission`,`era4-transmission`,0,1,.01,()=>et(so()).transmission,e=>t.editMaterial(t.selected,{transmission:e,name:`custom`})),ns=eo(ro,`IOR`,`era4-ior`,1,3,.01,()=>et(so()).ior,e=>t.editMaterial(t.selected,{ior:e,name:`custom`})),rs=eo(ro,`Thickness (m)`,`era4-thickness`,0,2,.01,()=>et(so()).thickness,e=>t.editMaterial(t.selected,{thickness:e,name:`custom`})),is=X(Y(`div`,`era4-diagnostic`),`era4-transmission-state`);ro.append(is);let os=to(ro,`Emissive color`,`era4-emissive-color`,()=>t.emissiveHex(t.selected),e=>t.setEmissiveHex(t.selected,e)),ss=eo(ro,`Emissive intensity`,`era4-emissive-intensity`,0,2,.01,()=>t.emissiveIntensity(t.selected),e=>t.setEmissiveIntensity(t.selected,e)),cs=Y(`div`,`era1-row`);for(let e of[`metal`,`plastic`,`rubber`,`glass`])no(cs,e===`glass`?`Preset: glass (transmission)`:`Preset: ${e}`,`era4-preset-${e}`,()=>{let n=t.assignPreset(t.selected,e);da(n)&&(a=`assigned ${n.ok?n.value.name:e} to ${t.selected} (canonical)`),ls()});ro.append(cs);function ls(){let e=so();co.value=al([e.baseColor[0],e.baseColor[1],e.baseColor[2]]),uo.value=String(e.metallic),es.value=String(e.roughness),os.value=t.emissiveHex(t.selected),ss.value=String(t.emissiveIntensity(t.selected));let n=et(e);ts.value=String(n.transmission),ns.value=String(n.ior),rs.value=String(Math.min(2,n.thickness));for(let e of[uo,es,ss,ts,ns,rs]){let t=e.parentElement?.querySelector(`.era4-val`);t&&(t.textContent=Number(e.value).toFixed(2))}nc.checked=e.textures.baseColor!==null,ec.value=t.texturePattern}let us=ua(`Procedural texture (P723, sRGB, core registry)`),ds=Y(`div`,`era1-row`);ds.append(rn);let ec=X(Y(`select`),`era4-texture-pattern`);for(let e of[`checker`,`gradient`]){let t=Y(`option`,void 0,e);t.value=e,ec.append(t)}ec.value=t.texturePattern,ec.setAttribute(`aria-label`,`Texture pattern`),ec.addEventListener(`change`,()=>{da(t.setTexturePattern(ec.value))?(on(),a=`texture pattern ${t.texturePattern}`):ec.value=t.texturePattern,$()});let tc=Y(`label`,`era1-inline`,`Pattern `);tc.append(ec);let nc=X(Y(`input`),`era4-texture-toggle`);nc.type=`checkbox`,nc.setAttribute(`aria-label`,`Apply texture to selected object`),nc.addEventListener(`change`,()=>{da(t.setTextureEnabled(t.selected,nc.checked))?a=`texture ${nc.checked?`on`:`off`} for ${t.selected}`:ls(),$()});let rc=Y(`label`,`era1-inline`,`Apply to selected `);rc.append(nc),ds.append(tc,rc),us.append(ds);let ic=ua(`Node editor (P720) — list-based core graph, not drag-canvas`),ac=X(Y(`div`,`era4-nodes`),`era4-node-list`),H=X(Y(`div`,`era1-error`),`era4-node-error`);H.setAttribute(`role`,`alert`);let U=X(Y(`div`,`era4-node-result`),`era4-node-result`),W=Y(`div`,`era1-row`),sc=X(Y(`select`),`era4-node-type`);for(let e of[`ConstantColor`,`ConstantScalar`,`Multiply`]){let t=Y(`option`,void 0,e);t.value=e,sc.append(t)}sc.setAttribute(`aria-label`,`Node type to add`),W.append(sc);let G={ConstantColor:`constantColor`,ConstantScalar:`constantScalar`,Multiply:`multiply`};function cc(){ac.replaceChildren(...t.graph.nodes.map(e=>{let n=Y(`div`,`era4-node`);n.setAttribute(`data-node-id`,e.id),n.append(Y(`b`,void 0,`${e.id} ${dl[e.kind]??e.kind}`));let r=tu(e.kind);if(r){let e=r===`color`?`color`:`value`;n.append(Y(`span`,`era4-sock`,`out ${e}:${r}`))}if(e.kind===`constantColor`){let r=X(Y(`input`),`era4-node-color-${e.id}`);r.type=`color`,r.value=al([e.value[0],e.value[1],e.value[2]]),r.setAttribute(`aria-label`,`${e.id} color`),r.addEventListener(`input`,()=>{let n=t.setNodeColorHex(e.id,r.value);n.ok?H.textContent=``:H.textContent=rl(n.errors),$()}),n.append(r)}if(e.kind===`constantScalar`){let r=X(Y(`input`),`era4-node-scalar-${e.id}`);r.type=`number`,r.step=`0.01`,r.value=String(e.value),r.setAttribute(`aria-label`,`${e.id} scalar value`),r.addEventListener(`change`,()=>{let n=t.setNodeScalar(e.id,Number(r.value));n.ok?H.textContent=``:(H.textContent=rl(n.errors),cc()),$()}),n.append(r)}let i=eu[e.kind]??{},o=e.kind===`multiply`||e.kind===`outputPbr`?e.inputs:{};for(let[r,s]of Object.entries(i)){let i=Y(`label`,`era1-inline`,`${r}:${s} ← `),c=X(Y(`select`),`era4-connect-${e.id}-${r}`);c.setAttribute(`aria-label`,`Connect ${e.id}.${r} (${s})`);let l=Y(`option`,void 0,`(none)`);l.value=``,c.append(l);for(let e of t.graph.nodes){let t=tu(e.kind);if(!t)continue;let n=t===`color`?`color`:`value`,r=Y(`option`,void 0,`${e.id} ${dl[e.kind]}.${n} (${t})`+(t===s?``:` — type mismatch`));r.value=`${e.id}.${n}`,c.append(r)}let u=o[r];if(c.value=u?`${u.nodeId}.${s===`color`?`color`:`value`}`:``,u){let e=t.graph.nodes.find(e=>e.id===u.nodeId),n=e?tu(e.kind):null;n&&(c.value=`${u.nodeId}.${n===`color`?`color`:`value`}`)}c.addEventListener(`change`,()=>{let n=t.connect(e.id,r,c.value||null);n.ok?(H.textContent=``,a=c.value?`connected ${c.value} → ${e.id}.${r}`:`disconnected ${e.id}.${r}`):(H.textContent=`Rejected by core: ${rl(n.errors)}`,cc()),$()}),i.append(c),n.append(i)}return e.kind!==`outputPbr`&&no(n,`Remove`,`era4-node-remove-${e.id}`,()=>{let n=t.removeNode(e.id);n.ok?(H.textContent=``,a=`removed node ${e.id}`):H.textContent=`Rejected by core: ${rl(n.errors)}`,cc()}),n}))}no(W,`Add node`,`era4-node-add`,()=>{let e=t.addNode(G[sc.value]??`constantColor`);da(e)&&e.ok?(H.textContent=``,a=`added node ${e.value.id} ${dl[e.value.kind]}`+(e.value.kind===`multiply`?` (auto-connected, core requires inputs)`:``)):e.ok||(H.textContent=rl(e.errors)),cc()}),no(W,`Evaluate → selected`,`era4-node-evaluate`,()=>{let e=t.evaluateGraphToSelected();e.ok?(H.textContent=``,U.textContent=`evaluated (core): baseColor ${e.value.baseColorHex} · roughness ${e.value.roughness.toFixed(2)} · order ${e.value.order.join(`>`)} → applied to ${t.selected}`,a=`node graph applied to ${t.selected}`,ls()):(H.textContent=rl(e.errors),x.textContent=rl(e.errors))}),ic.append(W,ac,H,U),cc();let K=ua(`Lighting / environment (P726, canonical rig)`);eo(K,`Sun intensity`,`era4-sun-intensity`,0,5,.05,()=>t.sunIntensity,e=>t.setSunIntensity(e)),eo(K,`Sun angle °`,`era4-sun-angle`,-180,180,1,()=>t.sunAngleDegrees,e=>t.setSunAngleDegrees(e)),eo(K,`Hemisphere intensity`,`era4-hemi-intensity`,0,3,.05,()=>t.hemiIntensity,e=>t.setHemiIntensity(e));let lc=X(Y(`input`),`era4-shadow-toggle`);lc.type=`checkbox`,lc.checked=t.shadowsOn,lc.setAttribute(`aria-label`,`Shadows on/off`),lc.addEventListener(`change`,()=>{da(t.setShadowsOn(lc.checked))?a=`shadows ${t.shadowsOn?`on`:`off`}`:lc.checked=t.shadowsOn,$()});let uc=Y(`label`,`era1-inline`,`Shadows `);uc.append(lc),K.append(uc),to(K,`Background`,`era4-background`,()=>r,e=>(r=e,q(e)));let dc=ua(`Renderer switch (P729, core switch machine)`),nl=Y(`div`,`era1-row`),J=X(Y(`div`,`era4-diagnostic`),`era4-renderer-diagnostic`);J.setAttribute(`role`,`status`);let il=X(Y(`div`,`era4-diagnostic`),`era4-capability-diagnostic`);function ol(e,n){let r=t.canonicalHash(),i=!e||e.hashBefore===e.hashAfter;n===void 0?ni()?J.textContent=`Babylon: real render in panel (diagnostic WebGL2 adapter, sphere/box/capsule + canonical materials; transmission via subSurface refraction, R3-R6 depth status below, procedural texture not mirrored) · Three remains production · device GPU NOT VERIFIED · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`:J.textContent=`Three: production renderer active (real rendering) · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`:J.textContent=`Babylon: activation failed — ${n} · auto-rolled back to Three (production) · device GPU NOT VERIFIED · switch state ${t.switchMachine.state} · canonical hash ${r} (unchanged: ${i})`;let a=ni()||e?.negotiation.adapter===`babylon`&&n!==void 0?`babylon`:`three`,o=e?.negotiation??t.capabilityNegotiation(a);il.textContent=`capabilities ${o.adapter}: supported [${o.supported.join(`, `)}]`+(o.diagnostics.length?` · diagnostics: ${o.diagnostics.map(e=>`[${e.code}] ${e.feature}`).join(`; `)}`:` · diagnostics: none`)+` · required satisfied: ${o.requiredSatisfied}`,ui()}async function sl(){if(V||ni()){$();return}V=!0,cl.disabled=!0,ll.disabled=!0,J.textContent=`Babylon: loading adapter (diagnostic)…`;let e=null,n=null;try{let t=await T(()=>import(`./babylon-preview-dVYl-Hy5.js`).then(e=>e.t),__vite__mapDeps([4,2,1,3,5]),import.meta.url);n=X(Y(`canvas`,`era1-canvas`),`era4-babylon-canvas`),n.style.display=`none`,n.setAttribute(`aria-label`,`Babylon diagnostic render of Era IV panel scene`),g.append(n),rr(n),e=await t.createBabylonPreview(n);let r=g.clientWidth||640;e.render(ia(),ar(),r,320)}catch(r){let i=r instanceof Error?r.message:String(r);e?.dispose(),e&&(dr+=e.disposeCount),n?.remove(),nr.style.display=`block`,ol(t.switchRenderer(`babylon`,()=>{throw Error(i)}),i),x.textContent=`Babylon activation failed, rolled back to Three: ${i}`,a=`babylon activation failed (rolled back to three)`,V=!1,cl.disabled=!1,ll.disabled=!1,$();return}B=e,sr=n,ur++;let r=`era4-babylon-${++lr}`;cr=r;let i=e,o=n;t.ledger.register({id:r,kind:`render-target`,owner:`era4-panel`,onDispose:()=>{i.dispose(),dr+=i.disposeCount,o.remove(),B===i&&(B=null),sr===o&&(sr=null),nr.style.display=`block`}});let s=t.switchRenderer(`babylon`,()=>{nr.style.display=`none`,o.style.display=`block`});s.result.ok?(ol(s),a=`renderer babylon (real diagnostic render, Three production)`):(aa(),ol(s,s.result.diagnostic?.message??`switch rolled back`),a=`babylon switch rolled back to three`),V=!1,cl.disabled=!1,ll.disabled=!1,$()}let cl=no(nl,`Three (production)`,`era4-renderer-three`,()=>{(function(){if(V)return;if(!B&&t.switchMachine.activeAdapter===`three`&&t.switchMachine.state!==`failed-recovered-to-three`){ol(t.switchRenderer(`three`)),a=`renderer three (production)`,$();return}let e=t.switchRenderer(`three`,()=>{aa()});e.result.ok||aa(),ol(e),a=`renderer three (production, Babylon disposed)`,$()})()}),ll=no(nl,`Babylon (diagnostic)`,`era4-renderer-babylon`,()=>{sl()});dc.append(nl,J,il,oi),ol();let nu=Y(`div`,`era1-row`),ru=X(Y(`div`,`era4-diagnostic`),`era4-parity-result`);ru.setAttribute(`role`,`status`),ru.textContent=`parity: not captured yet · budget diffFraction ≤ 0.02 (channel tolerance 16, 640×400, same canonical scene/camera)`;let iu=no(nu,`Capture Three/Babylon parity`,`era4-parity-capture`,()=>{au()});async function au(){let e=(async()=>{let e=Date.now()+3e4;for(;V&&Date.now()<e;)await new Promise(e=>setTimeout(e,250));V?(window.__parityResult={error:`parity capture busy timeout (30 s)`},ru.textContent=`parity: capture failed — busy timeout (30 s)`):await ou()})();return window.__parityCapturePromise=e,e}async function ou(){V=!0,iu.disabled=!0,ru.textContent=`parity: capturing (Three + Babylon)…`;try{let e=await(await T(()=>import(`./babylon-preview-dVYl-Hy5.js`).then(e=>e.t),__vite__mapDeps([4,2,1,3,5]),import.meta.url)).captureEra4Parity(ia(),ar(),640,400);ti=e,window.__parityResult=e,ru.textContent=`parity diffFraction ${e.diffFraction.toFixed(5)} · meanAbs ${e.meanAbs.toFixed(3)} · budget ${e.budget} (tolerance ${e.channelTolerance}) · withinBudget: ${e.withinBudget} · ${e.width}×${e.height} (${e.comparedPixels} px) · GL ${e.glRenderer} · diag three meanRGB ${e.diagnostics.three.meanR.toFixed(1)},${e.diagnostics.three.meanG.toFixed(1)},${e.diagnostics.three.meanB.toFixed(1)} nonBlack ${e.diagnostics.three.nonBlackFraction.toFixed(3)} settle ${e.diagnostics.three.settleFrames}f/${e.diagnostics.three.attempts}att · babylon meanRGB ${e.diagnostics.babylon.meanR.toFixed(1)},${e.diagnostics.babylon.meanG.toFixed(1)},${e.diagnostics.babylon.meanB.toFixed(1)} nonBlack ${e.diagnostics.babylon.nonBlackFraction.toFixed(3)} settle ${e.diagnostics.babylon.settleFrames}f/${e.diagnostics.babylon.attempts}att stdDev three ${e.diagnostics.three.stdDev.toFixed(1)}/babylon ${e.diagnostics.babylon.stdDev.toFixed(1)} readyWait ${e.diagnostics.babylon.readyWaitMs}ms pipeline three[${e.diagnostics.colorPipeline.three}] babylon[${e.diagnostics.colorPipeline.babylon}] · DPR ${e.diagnostics.devicePixelRatio} · captured ${e.capturedAt} · canonical hash ${t.canonicalHash()}`,a=`parity diffFraction ${e.diffFraction.toFixed(5)} (budget ${e.budget}, within: ${e.withinBudget})`}catch(e){let t=e instanceof Error?e.message:String(e);ti=null,window.__parityResult={error:t},ru.textContent=`parity: capture failed — ${t} · budget diffFraction ≤ 0.02`,x.textContent=`parity capture failed: ${t}`}finally{V=!1,iu.disabled=!1,$(!1)}}no(nu,`Copy parity result`,`era4-parity-copy`,()=>{let e=ti?`era4 parity ${JSON.stringify(ti)}`:ru.textContent??``;navigator.clipboard?.writeText(e).then(()=>{a=`parity result copied`,$(!1)},()=>{x.textContent=`clipboard copy failed; parity readout above is the copy text`})}),dc.append(nu,ru);let su={ultra:`Ultra`,high:`High`,medium:`Medium`,low:`Low`,auto:`Auto`},Z=function(){let e=null;try{e=localStorage.getItem(ir)}catch{e=null}return dt(e)}(),cu,lu;t.rig.shadow.mapSize;let uu=ua(`Quality tier (shared sim + render)`);uu.setAttribute(`data-testid`,`era4-quality-section`);let du=Y(`div`,`era1-row`),ed=Y(`label`,`era1-inline`,`Tier `),td=X(Y(`select`),`era4-tier-select`);for(let e of w){let t=Y(`option`,void 0,su[e]);t.value=e,td.append(t)}td.value=Z.mode,ed.append(td);let nd=Y(`label`,`era1-inline`,`Target FPS `),rd=X(Y(`select`),`era4-fps-select`);for(let e of[60,30]){let t=Y(`option`,void 0,String(e));t.value=String(e),rd.append(t)}rd.value=String(Z.targetFps),nd.append(rd);let id=X(Y(`div`,`era4-diagnostic`),`era4-quality-status`);id.setAttribute(`role`,`status`);let ad=X(Y(`div`),`era4-render-knobs`),od=X(Y(`pre`,`era4-canonical-json`),`era4-tier-benchmark-out`);od.textContent=`render tier benchmark: not run yet (bounded async; measures real WebGL2 frames + gl.finish() per tier)`;function sd(e){let t=na(E.getContext(),{webgpuAvailable:cu,measuredFrameMs:lu}),n=t.maxTextureSize,r=n!==void 0&&n<4096?{render:{shadowMapSize:n}}:void 0;return d({mode:e??Z.mode,targetFps:Z.targetFps,adaptive:Z.adaptive,deviceSignals:t,...r?{runtimeLimits:r}:{}})}function cd(e){let n=e.config.render,r=m(window.devicePixelRatio||1,n);E.setPixelRatio(r),E.toneMapping=4;let i=E.getContext(),a=Number(i.getParameter(i.MAX_TEXTURE_SIZE))||4096,o=Math.max(0,Math.min(n.shadowMapSize,a)),s=tt.apply({...R,shadows:{...R.shadows,mapSize:o,cascades:n.shadowCascades}},{camera:O,sunDirection:t.sunDirection,sunIntensity:t.sunIntensity,shadowsEnabled:t.shadowsOn,envIblResolution:n.envIblResolution,maxTextureSize:a,onAsyncReady:()=>{oa()}});window.__era4R2Lighting={config:R,diagnostics:s,iblUnits:ae};let c=j.applyConfig(M,{tier:e.resolvedTier,tierVolumetricSteps:n.volumetricSteps,sunDirection:t.sunDirection});window.__era4R3Volumetrics={config:M,diagnostics:c,setTime:e=>{j.setTime(e)},renderFrame:e=>(j.setTime(e),oa(),j.diagnostics)};let l=it.apply(N,{tier:e.resolvedTier,hairStrandRatio:n.hairStrandRatio,hairMode:n.hairMode,sunDirection:t.sunDirection,sunIntensity:t.sunIntensity,objects:tl.map(e=>({id:e,mesh:le[e],material:ue[e]})),hairAnchorPosition:[le.sphere.position.x,le.sphere.position.y,le.sphere.position.z]});window.__era4R4Materials={config:N,diagnostics:l};let u=P.applyConfig(F,{tier:e.resolvedTier,postChain:n.postChain});window.__era4R5Post={config:F,diagnostics:u,setConfig:e=>(F={...F,...e},ld(!0),P.diagnostics),renderOrbitFrame:(e,t)=>(cn=t,P.setTime(e),j.setTime(e),oa(),P.diagnostics),measureSinglePassMs:(e=2,t=8)=>{let n=E.getContext();for(let t=0;t<e;t++)P.render(D,O,()=>{j.renderOverlay(O)}),n.finish();let r=performance.now();for(let e=0;e<t;e++)P.render(D,O,()=>{j.renderOverlay(O)}),n.finish();return Number(((performance.now()-r)/t).toFixed(3))}},I.applyConfig(L);let d=li({resolvedTier:e.resolvedTier,render:{pathTraceSamples:n.pathTraceSamples}},ot);return window.__era4R6AovPt={aovConfig:L,ptConfig:ot,ptBudget:d,setAovConfig:e=>(L=I.applyConfig({...L,...e}),oa(),L),captureAllPasses:()=>I.captureAllPasses(D,O),exportPassPNG:e=>I.exportPassPNG(e),renderContactSheetPNG:()=>I.renderContactSheetPNG(),renderPathTracedStill:e=>{let t=sd();return el(t.resolvedTier,t.config.render.pathTraceSamples,{...ot,...e})}},window.__era4R7Demo={enableCombinedShowcase:()=>{R={...R,iblPreset:`studio`,envIntensity:1.2,shadows:{...R.shadows,mode:`csm-pcss`},point:{...R.point,enabled:!0},spot:{...R.spot,enabled:!0}},M={...M,enabled:!0,preset:`atmospheric-studio`,fog:{...M.fog,mode:`height-exponential`,density:.045},godRays:{...M.godRays,enabled:!0,intensity:.72},clouds:{...M.clouds,enabled:!0,coverage:.48},spotCone:{...M.spotCone,enabled:!0,intensity:.95}},N={...N,enabled:!0,transmission:{...N.transmission,dispersion:.35,thicknessScale:1.2},caustics:{...N.caustics,enabled:!0,intensity:1.15},hair:{...N.hair,enabled:!0}},F={...F,enabled:!0,bloom:{...F.bloom,enabled:!0,intensity:.55,threshold:.76},dof:{...F.dof,enabled:!0,maxBlur:3.2},motionBlur:{...F.motionBlur,enabled:!1},grade:{...F.grade,exposure:1.06,contrast:1.08,saturation:1.08},lens:{...F.lens,vignetteEnabled:!0,vignetteIntensity:.25,grainEnabled:!0,grainIntensity:.03,chromaticAberrationEnabled:!0,chromaticAberrationIntensity:.0025},aaMode:`fxaa`},L=I.applyConfig({...L,enabled:!1}),ld(!0)},setTier:e=>{Z={...Z,mode:e},ld(!0);let t=sd();return{tier:t.resolvedTier,render:t.config.render,r3:j.diagnostics,r4:it.diagnostics,r5:P.diagnostics}},measureFrameMs:(e=2,t=8)=>{let n=E.getContext();for(let t=0;t<e;t++)P.render(D,O,()=>{j.renderOverlay(O)}),n.finish();let r=performance.now();for(let e=0;e<t;e++)P.render(D,O,()=>{j.renderOverlay(O)}),n.finish();return Number(((performance.now()-r)/t).toFixed(3))},renderOrbitFrame:(e,t)=>{cn=t,j.setTime(e),P.setTime(e),oa()}},{effectivePixelRatio:r,shadowMapSize:s.shadowMapSize}}function ld(e=!0){td.value=Z.mode,rd.value=String(Z.targetFps);let r=sd(),i=cd(r),a=r.config.render,o=r.auto?` · auto basis ${r.auto.basis} (${r.auto.reasons.join(`; `)})`:``;id.textContent=`mode ${su[r.requestedMode]} -> resolved ${su[r.resolvedTier]} · scale ${a.renderScale}× (eff DPR ${i.effectivePixelRatio.toFixed(2)}) · shadow ${i.shadowMapSize}/${a.shadowCascades}c · vol ${a.volumetricSteps} · post ${a.postChain} · hair ${Math.round(a.hairStrandRatio*100)}% (${a.hairMode}) · PT ${a.pathTraceSamples}spp · IBL ${a.envIblResolution} · config hash ${r.configHash}${o}`;let s=Y(`table`);s.style.cssText=`border-collapse:collapse;width:100%;font-size:11px;margin-top:4px`;let c=Y(`tr`);for(let e of[`Render knob`,`Effective`,`Requested`,`Source`]){let t=Y(`th`,void 0,e);t.style.cssText=`text-align:left;border-bottom:1px solid #39424f;padding:2px 5px`,c.append(t)}s.append(c);for(let e of u){let t=r.provenance[e.path],n=Y(`tr`);for(let r of[e.path,String(t.effective),String(t.requested),t.reason?`${t.source} (${t.reason})`:t.source]){let e=Y(`td`,void 0,r);e.style.cssText=`border-bottom:1px solid #232a35;padding:2px 5px`,n.append(e)}s.append(n)}ad.replaceChildren(s),window.__era4RenderQuality={requestedMode:r.requestedMode,resolvedTier:r.resolvedTier,targetFps:r.config.quality.targetFps,configHash:r.configHash,effectivePixelRatio:i.effectivePixelRatio,shadowMapSize:i.shadowMapSize,render:a,auto:r.auto,measuredFrameMs:lu??null,canonicalHash:t.canonicalHash()},n&&e&&oa()}let ud=!1,dd=0,ef=null;td.addEventListener(`change`,()=>{Z={...Z,mode:td.value},ta(Z),a=`quality tier ${su[Z.mode]}`,ld(!0),ch.textContent=j.diagnostics.budget.diagnostic;{let e=it.diagnostics;sg.textContent=`transmission: ${e.transmissionMethod} (dispersion ${e.dispersionApplied.toFixed(2)}, glass objs ${e.transmissiveObjectCount}) · caustics: ${e.causticsActive?`on (${e.causticsMethod})`:`off`} · ${e.hair.diagnostic}`}n1.textContent=P.diagnostics.budget.diagnostic,$(!1)}),rd.addEventListener(`change`,()=>{Z={...Z,targetFps:Number(rd.value)===30?30:60},ta(Z),a=`target FPS ${Z.targetFps}`,ld(!0),$(!1)});let tf=X(Y(`button`,void 0,`Benchmark render tiers (ms/frame)`),`era4-tier-benchmark`);tf.type=`button`,tf.addEventListener(`click`,()=>{(function(){let e=performance.now();if(ud){dd++;let e=window.__era4RenderBenchmark;e&&(e.ignoredClicks=dd);return}ud=!0,dd=0,ef&&(ef.disabled=!0),od.textContent=`render tier benchmark: running (bounded async, per-tier budget 12000 ms, total budget 45000 ms)…`;let t=performance.now()-e;window.__era4RenderBenchmark={status:`running`,ackMs:t,ignoredClicks:0,glRenderer:``,warmupFrames:2,timedFrames:8,rows:[]},setTimeout(()=>{{let e=t,n=E.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`),i=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),a=g.clientWidth||640;window.__era4RenderBenchmark={status:`running`,ackMs:e,ignoredClicks:0,glRenderer:i,warmupFrames:2,timedFrames:8,rows:[]},(async()=>{try{let t=await di({tiers:c,warmupFrames:2,timedFrames:8,perTierBudgetMs:12e3,totalBudgetMs:45e3,setupTier:e=>{let t=cd(sd(e));return E.setSize(a,320,!1),O.aspect=a/320,O.updateProjectionMatrix(),{effectivePixelRatio:t.effectivePixelRatio,shadowMapSize:t.shadowMapSize,backingWidth:E.domElement.width,backingHeight:E.domElement.height}},renderFrame:()=>{P.render(D,O,()=>{j.renderOverlay(O)}),n.finish()},yieldControl:()=>new Promise(e=>{setTimeout(e,0)}),now:()=>performance.now(),onProgress:e=>{od.textContent=`render tier benchmark: running ${e.tier} ${e.phase} (${e.rowsCompleted}/${c.length} tiers done, ${Math.round(e.elapsedMs)} ms elapsed, bounded)…`}}),r={};for(let e of t.rows)e.msPerFrame!==null&&(r[e.tier]=e.msPerFrame);lu=r,od.textContent=[`measured render ms/frame (up to 8 timed + 2 warmup, gl.finish(), bounded async) · GL: ${i}:`,...t.rows.map(e=>`${su[e.tier]}: `+(e.msPerFrame===null?`no timed frame completed (${e.status})`:`${e.msPerFrame.toFixed(3)} ms/frame over ${e.timedFramesCompleted} timed frame(s)`)+` [${e.status}] (canvas ${e.backingWidth}×${e.backingHeight}, effDPR ${e.effectivePixelRatio.toFixed(2)}, shadow ${e.shadowMapSize})`),`total ${Math.round(t.totalMs)} ms · ack ${e.toFixed(2)} ms · ignored repeat clicks ${dd}`,`Note: headless SwiftShader numbers are software rasterizer timings, NOT device GPU evidence.`].join(`
`),window.__era4RenderBenchmark={status:t.budgetExceeded?`budget-exceeded`:`done`,ackMs:e,ignoredClicks:dd,glRenderer:i,warmupFrames:2,timedFrames:8,rows:t.rows,totalMs:t.totalMs,perTierBudgetMs:t.perTierBudgetMs,totalBudgetMs:t.totalBudgetMs}}catch(t){let n=t instanceof Error?t.message:String(t);od.textContent=`render tier benchmark: failed — ${n}`,window.__era4RenderBenchmark={status:`failed`,ackMs:e,ignoredClicks:dd,glRenderer:i,warmupFrames:2,timedFrames:8,rows:[],error:n}}finally{ud=!1,ef&&(ef.disabled=!1),await new Promise(e=>{setTimeout(e,0)}),ld(!0)}})()}},0)})()}),du.append(tf),ef=tf,du.prepend(ed,nd),uu.append(du,id,ad,od);let nf=function(e){if(typeof window>`u`)return()=>{};let t=t=>{let n=t.detail;n&&e(n)},n=t=>{if(t.key===`han-sim-quality-v1`)try{e(dt(t.newValue))}catch{}};return window.addEventListener(ea,t),window.addEventListener(`storage`,n),()=>{window.removeEventListener(ea,t),window.removeEventListener(`storage`,n)}}(e=>{Z=e,ld(!0)});ra().then(e=>{cu=e,ld(!1)});let rf=ua(`Lighting / IBL / Shadows (Phase R2)`);rf.setAttribute(`data-testid`,`era4-r2-lighting-section`);let af=Y(`div`,`era1-row`),of=Y(`label`,`era1-inline`,`Shadow mode `),sf=X(Y(`select`),`era4-r2-shadow-mode`);for(let[e,t]of[[`pcf`,`PCF (baseline)`],[`csm-pcf`,`CSM + PCF`],[`csm-pcss`,`CSM + PCSS (contact hardening approx)`],[`off`,`Off`]]){let n=Y(`option`,void 0,t);n.value=e,sf.append(n)}sf.value=R.shadows.mode,of.append(sf);let cf=Y(`label`,`era1-inline`,`HDRI/IBL `),lf=X(Y(`select`),`era4-r2-ibl-preset`);for(let[e,t]of[[`none`,`None (baseline)`],[`studio`,`Studio Softbox HDR`],[`outdoor-sky`,`Outdoor Sky HDR`],[`sunset-warm`,`Sunset Warm HDR`],[`night-rim`,`Night Rim HDR`]]){let n=Y(`option`,void 0,t);n.value=e,lf.append(n)}lf.value=R.iblPreset,cf.append(lf),af.append(of,cf);let uf=Y(`div`,`era1-row`),df=Y(`label`,`era1-inline`,`PCSS light size `),ep=X(Y(`input`),`era4-r2-pcss-size`);ep.type=`range`,ep.min=`0.05`,ep.max=`1.5`,ep.step=`0.05`,ep.value=String(R.shadows.pcssLightSize),df.append(ep);let tp=Y(`label`,`era1-inline`,`Shadow bias `),np=X(Y(`input`),`era4-r2-shadow-bias`);np.type=`range`,np.min=`-0.004`,np.max=`0.001`,np.step=`0.0001`,np.value=String(R.shadows.bias),tp.append(np);let rp=Y(`label`,`era1-inline`,`Env intensity `),ip=X(Y(`input`),`era4-r2-env-intensity`);ip.type=`range`,ip.min=`0`,ip.max=`3`,ip.step=`0.1`,ip.value=String(R.envIntensity),rp.append(ip),uf.append(df,tp,rp);let ap=Y(`div`,`era1-row`),Q=(e,t,n)=>{let r=Y(`label`,`era1-inline`,`${e} `),i=X(Y(`input`),t);return i.type=`checkbox`,i.checked=n,r.append(i),{lb:r,inp:i}},op=Q(`Point light`,`era4-r2-point-toggle`,R.point.enabled),sp=Q(`Spot light`,`era4-r2-spot-toggle`,R.spot.enabled),cp=Y(`label`,`era1-inline`,`IES `),lp=X(Y(`select`),`era4-r2-spot-ies`);for(let[e,t]of[[`narrow-downlight`,`Narrow Downlight`],[`wall-washer`,`Wall Washer`],[`uniform`,`Uniform`]]){let n=Y(`option`,void 0,t);n.value=e,lp.append(n)}lp.value=R.spot.iesProfile,cp.append(lp);let up=Q(`Rect Area (LTC approx, no shadow)`,`era4-r2-rect-toggle`,R.rectArea.enabled);ap.append(op.lb,sp.lb,cp,up.lb);let dp=X(Y(`div`,`era4-diagnostic`),`era4-r2-lighting-status`);function em(e=!0){ld(e);let t=tt.diagnostics,n=t.iblPrecision?`${t.iblPrecision.precision} (${t.iblPrecision.bitsPerChannel}-bit${t.iblPrecision.hdrCapable?` HDR`:` LDR`})@${t.iblResolution}`:`none`;dp.textContent=`shadows ${t.shadowMode} (${t.activeCascades}c @ ${t.shadowMapSize}px, bias ${R.shadows.bias}, pcssSize ${R.shadows.pcssLightSize}) · IBL ${t.iblPreset} [${n}, envInt ${R.envIntensity.toFixed(1)}] · local [point:${t.localLights.point?`on`:`off`}, spot:${t.localLights.spot?`on(${t.localLights.spotIes})`:`off`}, rectArea:${t.localLights.rectArea?`on(${t.localLights.rectAreaLabel})`:`off`}]`}dp.setAttribute(`role`,`status`),sf.addEventListener(`change`,()=>{R={...R,shadows:{...R.shadows,mode:sf.value}},em(!0)}),lf.addEventListener(`change`,()=>{R={...R,iblPreset:lf.value},em(!0)}),ep.addEventListener(`input`,()=>{R={...R,shadows:{...R.shadows,pcssLightSize:Number(ep.value)}},em(!0)}),np.addEventListener(`input`,()=>{R={...R,shadows:{...R.shadows,bias:Number(np.value)}},em(!0)}),ip.addEventListener(`input`,()=>{R={...R,envIntensity:Number(ip.value)},em(!0)}),op.inp.addEventListener(`change`,()=>{R={...R,point:{...R.point,enabled:op.inp.checked}},em(!0)}),sp.inp.addEventListener(`change`,()=>{R={...R,spot:{...R.spot,enabled:sp.inp.checked}},em(!0)}),lp.addEventListener(`change`,()=>{R={...R,spot:{...R.spot,iesProfile:lp.value}},em(!0)}),up.inp.addEventListener(`change`,()=>{R={...R,rectArea:{...R.rectArea,enabled:up.inp.checked}},em(!0)}),rf.append(af,uf,ap,dp);let tm=ua(`Volumetrics (Phase R3)`);tm.setAttribute(`data-testid`,`era4-r3-volumetrics-section`);let nm=Y(`div`,`era1-row`),rm=Q(`Enable volumetrics`,`era4-r3-enabled`,M.enabled),im=Y(`label`,`era1-inline`,`Preset `),am=X(Y(`select`),`era4-r3-preset`);for(let[e,t]of[[`off`,`Off (baseline)`],[`atmospheric-studio`,`Atmospheric Studio`],[`dramatic-godrays`,`Dramatic God Rays`],[`night-spot-fog`,`Night Spot + Fog`]]){let n=Y(`option`,void 0,t);n.value=e,am.append(n)}am.value=M.preset,im.append(am);let om=Y(`label`,`era1-inline`,`Fog `),sm=X(Y(`select`),`era4-r3-fog-mode`);for(let[e,t]of[[`off`,`Off`],[`exponential`,`Exponential`],[`height-exponential`,`Height-Exponential`]]){let n=Y(`option`,void 0,t);n.value=e,sm.append(n)}sm.value=M.fog.mode,om.append(sm),nm.append(rm.lb,im,om);let cm=Y(`div`,`era1-row`),lm=Q(`God rays (analytic ray-march approx)`,`era4-r3-godrays-toggle`,M.godRays.enabled),um=Q(`Clouds (procedural fBm)`,`era4-r3-clouds-toggle`,M.clouds.enabled),dm=Q(`Spot cone (ray-march HG)`,`era4-r3-spotcone-toggle`,M.spotCone.enabled),eh=Q(`Temporal EMA approx`,`era4-r3-temporal-toggle`,M.temporal.enabled),th=Q(`Low-tier disable ray-march`,`era4-r3-low-disable`,M.lowTierDisableRaymarch);cm.append(lm.lb,um.lb,dm.lb,eh.lb,th.lb);let nh=Y(`div`,`era1-row`);function rh(e,t,n,r,i,a){let o=Y(`label`,`era1-inline`,`${e} `),s=X(Y(`input`),t);return s.type=`range`,s.min=String(n),s.max=String(r),s.step=String(i),s.value=String(a),o.append(s),{lb:o,inp:s}}let ih=rh(`Fog density`,`era4-r3-fog-density`,0,.2,.005,M.fog.density),ah=rh(`Noise`,`era4-r3-noise-strength`,0,1,.05,M.godRays.noiseStrength),oh=rh(`Shaft intensity`,`era4-r3-godrays-intensity`,0,2.5,.05,M.godRays.intensity),sh=rh(`Cloud coverage`,`era4-r3-clouds-coverage`,0,1,.05,M.clouds.coverage);nh.append(ih.lb,ah.lb,oh.lb,sh.lb);let ch=X(Y(`div`,`era4-diagnostic`),`era4-r3-volumetrics-status`);function lh(e=!0){ld(e);let t=j.diagnostics;ch.textContent=t.budget.diagnostic}ch.setAttribute(`role`,`status`),rm.inp.addEventListener(`change`,()=>{M={...M,enabled:rm.inp.checked},lh(!0)}),am.addEventListener(`change`,()=>{let e=am.value;M={...nt[e],lowTierDisableRaymarch:M.lowTierDisableRaymarch},rm.inp.checked=M.enabled,am.value=M.preset,sm.value=M.fog.mode,lm.inp.checked=M.godRays.enabled,um.inp.checked=M.clouds.enabled,dm.inp.checked=M.spotCone.enabled,eh.inp.checked=M.temporal.enabled,th.inp.checked=M.lowTierDisableRaymarch,ih.inp.value=String(M.fog.density),ah.inp.value=String(M.godRays.noiseStrength),oh.inp.value=String(M.godRays.intensity),sh.inp.value=String(M.clouds.coverage),lh(!0)}),sm.addEventListener(`change`,()=>{M={...M,fog:{...M.fog,mode:sm.value}},lh(!0)}),lm.inp.addEventListener(`change`,()=>{M={...M,godRays:{...M.godRays,enabled:lm.inp.checked}},lh(!0)}),um.inp.addEventListener(`change`,()=>{M={...M,clouds:{...M.clouds,enabled:um.inp.checked}},lh(!0)}),dm.inp.addEventListener(`change`,()=>{M={...M,spotCone:{...M.spotCone,enabled:dm.inp.checked}},lh(!0)}),eh.inp.addEventListener(`change`,()=>{M={...M,temporal:{...M.temporal,enabled:eh.inp.checked}},lh(!0)}),th.inp.addEventListener(`change`,()=>{M={...M,lowTierDisableRaymarch:th.inp.checked},lh(!0)}),ih.inp.addEventListener(`input`,()=>{M={...M,fog:{...M.fog,density:Number(ih.inp.value)}},lh(!0)}),ah.inp.addEventListener(`input`,()=>{M={...M,godRays:{...M.godRays,noiseStrength:Number(ah.inp.value)}},lh(!0)}),oh.inp.addEventListener(`input`,()=>{M={...M,godRays:{...M.godRays,intensity:Number(oh.inp.value)}},lh(!0)}),sh.inp.addEventListener(`input`,()=>{M={...M,clouds:{...M.clouds,coverage:Number(sh.inp.value)}},lh(!0)}),tm.append(nm,cm,nh,ch);let uh=ua(`Materials Depth: Transmission / Caustics / Hair (Phase R4)`);uh.setAttribute(`data-testid`,`era4-r4-materials-section`);let dh=Y(`div`,`era1-row`),eg=Q(`Enable Phase R4 materials`,`era4-r4-enabled`,N.enabled),tg=Q(`Caustics (projected analytic approx)`,`era4-r4-caustics-toggle`,N.caustics.enabled),ng=Q(`Hair groom (Kajiya-Kay approx)`,`era4-r4-hair-toggle`,N.hair.enabled);dh.append(eg.lb,tg.lb,ng.lb);let rg=Y(`div`,`era1-row`),ig=rh(`Dispersion`,`era4-r4-dispersion`,0,2,.05,N.transmission.dispersion),ag=rh(`Caustics intensity`,`era4-r4-caustics-intensity`,0,3,.05,N.caustics.intensity),og=rh(`Hair roughness`,`era4-r4-hair-roughness`,.05,.9,.05,N.hair.roughness);rg.append(ig.lb,ag.lb,og.lb);let sg=X(Y(`div`,`era4-diagnostic`),`era4-r4-materials-status`);function cg(e=!0){ld(e);let t=it.diagnostics;sg.textContent=`transmission: ${t.transmissionMethod} (dispersion ${t.dispersionApplied.toFixed(2)}, glass objs ${t.transmissiveObjectCount}) · caustics: ${t.causticsActive?`on (${t.causticsMethod})`:`off`} · ${t.hair.diagnostic}`}sg.setAttribute(`role`,`status`),eg.inp.addEventListener(`change`,()=>{N={...N,enabled:eg.inp.checked},cg(!0)}),tg.inp.addEventListener(`change`,()=>{N={...N,caustics:{...N.caustics,enabled:tg.inp.checked}},cg(!0)}),ng.inp.addEventListener(`change`,()=>{N={...N,hair:{...N.hair,enabled:ng.inp.checked}},cg(!0)}),ig.inp.addEventListener(`input`,()=>{N={...N,transmission:{...N.transmission,dispersion:Number(ig.inp.value)}},cg(!0)}),ag.inp.addEventListener(`input`,()=>{N={...N,caustics:{...N.caustics,intensity:Number(ag.inp.value)}},cg(!0)}),og.inp.addEventListener(`input`,()=>{N={...N,hair:{...N.hair,roughness:Number(og.inp.value)}},cg(!0)}),uh.append(dh,rg,sg);let lg=ua(`Post-Processing Chain (Phase R5)`);lg.setAttribute(`data-testid`,`era4-r5-post-section`);let ug=Y(`div`,`era1-row`),dg=Q(`Enable post chain`,`era4-r5-enabled`,F.enabled),e_=Q(`Kawase Bloom`,`era4-r5-bloom-toggle`,F.bloom.enabled),t_=Q(`DOF (Vogel bokeh approx)`,`era4-r5-dof-toggle`,F.dof.enabled),n_=Q(`Motion Blur (cam-vel fallback)`,`era4-r5-mblur-toggle`,F.motionBlur.enabled);ug.append(dg.lb,e_.lb,t_.lb,n_.lb);let r_=Y(`div`,`era1-row`),i_=Q(`Vignette`,`era4-r5-vignette-toggle`,F.lens.vignetteEnabled),a_=Q(`Film Grain`,`era4-r5-grain-toggle`,F.lens.grainEnabled),o_=Q(`Chromatic Aberration`,`era4-r5-ca-toggle`,F.lens.chromaticAberrationEnabled),s_=Y(`label`,`era1-inline`,`AA `),c_=X(Y(`select`),`era4-r5-aa-mode`);for(let[e,t]of[[`none`,`None`],[`fxaa`,`FXAA`],[`smaa`,`SMAA (edge-blend approx)`],[`taa`,`TAA (EMA clamped approx)`]]){let n=Y(`option`,void 0,t);n.value=e,c_.append(n)}c_.value=F.aaMode,s_.append(c_),r_.append(i_.lb,a_.lb,o_.lb,s_);let l_=Y(`div`,`era1-row`),u_=rh(`Exposure`,`era4-r5-exposure`,.3,2.5,.05,F.grade.exposure),d_=rh(`Contrast`,`era4-r5-contrast`,.5,1.8,.05,F.grade.contrast),e1=rh(`Saturation`,`era4-r5-saturation`,0,2,.05,F.grade.saturation),t1=rh(`Bloom`,`era4-r5-bloom-intensity`,0,2,.05,F.bloom.intensity);l_.append(u_.lb,d_.lb,e1.lb,t1.lb);let n1=X(Y(`div`,`era4-diagnostic`),`era4-r5-post-status`);function r1(e=!0){ld(e),n1.textContent=P.diagnostics.budget.diagnostic}n1.setAttribute(`role`,`status`),dg.inp.addEventListener(`change`,()=>{F={...F,enabled:dg.inp.checked},r1(!0)}),e_.inp.addEventListener(`change`,()=>{F={...F,bloom:{...F.bloom,enabled:e_.inp.checked}},r1(!0)}),t_.inp.addEventListener(`change`,()=>{F={...F,dof:{...F.dof,enabled:t_.inp.checked}},r1(!0)}),n_.inp.addEventListener(`change`,()=>{F={...F,motionBlur:{...F.motionBlur,enabled:n_.inp.checked}},r1(!0)}),i_.inp.addEventListener(`change`,()=>{F={...F,lens:{...F.lens,vignetteEnabled:i_.inp.checked}},r1(!0)}),a_.inp.addEventListener(`change`,()=>{F={...F,lens:{...F.lens,grainEnabled:a_.inp.checked}},r1(!0)}),o_.inp.addEventListener(`change`,()=>{F={...F,lens:{...F.lens,chromaticAberrationEnabled:o_.inp.checked}},r1(!0)}),c_.addEventListener(`change`,()=>{F={...F,aaMode:c_.value},r1(!0)}),u_.inp.addEventListener(`input`,()=>{F={...F,grade:{...F.grade,exposure:Number(u_.inp.value)}},r1(!0)}),d_.inp.addEventListener(`input`,()=>{F={...F,grade:{...F.grade,contrast:Number(d_.inp.value)}},r1(!0)}),e1.inp.addEventListener(`input`,()=>{F={...F,grade:{...F.grade,saturation:Number(e1.inp.value)}},r1(!0)}),t1.inp.addEventListener(`input`,()=>{F={...F,bloom:{...F.bloom,intensity:Number(t1.inp.value)}},r1(!0)}),lg.append(ug,r_,l_,n1);let i1=ua(`Render Passes / AOV & Path-Traced Still (Phase R6)`),a1=Y(`div`,`era4-row`),o1=(()=>{let e=Y(`label`,`era4-check`),t=X(Y(`input`),`era4-r6-aov-enable`);return t.type=`checkbox`,t.checked=L.enabled,e.append(t,document.createTextNode(` AOV Inspector`)),{lbl:e,inp:t}})(),s1=X(Y(`select`,`era4-select`),`era4-r6-pass-select`);for(let e of[...ri,`composited`]){let t=Y(`option`,void 0,ii[e]);t.value=e,s1.append(t)}s1.value=L.activePass;let c1=X(Y(`button`,`era4-btn`,`Export AOV PNG`),`era4-r6-export-png`),l1=X(Y(`button`,`era4-btn`,`AOV Contact Sheet`),`era4-r6-contact-sheet`);a1.append(o1.lbl,s1,c1,l1);let u1=Y(`div`,`era4-row`),d1=(()=>{let e=Y(`label`,`era4-check`),t=X(Y(`input`),`era4-r6-pt-denoise`);return t.type=`checkbox`,t.checked=ot.denoise,e.append(t,document.createTextNode(` Denoise Still`)),{lbl:e,inp:t}})(),e0=X(Y(`button`,`era4-btn`,`Render Path-Traced Still (CPU)`),`era4-r6-pt-render`);u1.append(d1.lbl,e0);let t0=X(Y(`div`,`era4-diagnostic`),`era4-r6-status`),n0=X(Y(`img`),`era4-r6-preview`);function r0(e=!0){L=I.applyConfig(L);let t=sd(),n=li({resolvedTier:t.resolvedTier,render:{pathTraceSamples:t.config.render.pathTraceSamples}},ot);t0.textContent=`${n.diagnostic} · AOV=${L.enabled?L.activePass:`off`}`,e&&oa()}n0.style.maxWidth=`100%`,n0.style.display=`none`,n0.style.marginTop=`6px`,n0.style.borderRadius=`4px`,n0.alt=`Phase R6 AOV or Path-Traced Still preview`,o1.inp.addEventListener(`change`,()=>{L={...L,enabled:o1.inp.checked},r0(!0)}),s1.addEventListener(`change`,()=>{L={...L,activePass:s1.value,enabled:!0},o1.inp.checked=!0,r0(!0)}),c1.addEventListener(`click`,()=>{I.captureAllPasses(D,O);let e=I.exportPassPNG(L.activePass);n0.src=e,n0.style.display=`block`,t0.textContent=`Exported AOV PNG (${L.activePass}) · ${Math.round(e.length/1024)} KB data URL`}),l1.addEventListener(`click`,()=>{let e=I.captureAllPasses(D,O),t=I.renderContactSheetPNG();n0.src=t,n0.style.display=`block`,t0.textContent=`Captured ${e.passesCaptured.length} AOV passes + compositor (vs beauty meanAbs=${e.compositorVsBeautyMeanAbs})`}),d1.inp.addEventListener(`change`,()=>{ot={...ot,denoise:d1.inp.checked},r0(!1)}),e0.addEventListener(`click`,()=>{let e=sd(),t=el(e.resolvedTier,e.config.render.pathTraceSamples,ot);n0.src=t.comparisonDataUrl,n0.style.display=`block`,t0.textContent=`Path-Traced Still (${t.summary.tier}, ${t.summary.samplesCompleted} spp, ${t.summary.elapsedMs} ms, meanVar=${t.summary.finalMeanVariance}, denoised=${t.summary.denoised}) · ${t.summary.backendLabel}`}),i1.append(a1,u1,t0,n0);let i0=ua(`Canonical core state`),a0=X(Y(`div`,`era4-diagnostic`),`era4-canonical-hash`),o0=X(Y(`div`,`era4-diagnostic`),`era4-core-diagnostic`),s0=X(Y(`pre`,`era4-canonical-json`),`era4-canonical-json`);i0.append(a0,o0,s0),f.append(p,g,...la,b,x,ne);function $(e=!0){for(let e of tl)sn(e),oo[e].classList.toggle(`sel`,e===t.selected);(function(){k.intensity=t.sunIntensity;let e=t.sunDirection;k.position.set(-e[0]*8,-e[1]*8,-e[2]*8),re.intensity=t.hemiIntensity,E.shadowMap.enabled=t.shadowsOn,k.castShadow=t.shadowsOn,D.background=new rt(r);for(let e of tl)ue[e].needsUpdate=!0;oe.needsUpdate=!0})(),N.enabled&&ld(!1),cl.classList.toggle(`sel`,!ni()),ll.classList.toggle(`sel`,ni());let i=so(),o=t.canonicalHash();a0.textContent=`canonical hash ${o}`;let s=t.textures.list().map(e=>`${e.descriptor.id}:${e.state}/refs${e.refCount}/${e.estimatedBytes}B`).join(`, `),c=t.ledger.leakReport();o0.textContent=`textures [${s}] · ledger live ${c.liveCount} disposed ${c.disposedCount} · switch ${t.switchMachine.state} (active ${t.switchMachine.activeAdapter}, history ${t.switchMachine.history.length}, state losses ${t.switchMachine.projectStateLosses})`;let l=et(i);is.textContent=`transmission ${l.transmission.toFixed(2)} · ior ${l.ior.toFixed(2)} · thickness ${l.thickness.toFixed(2)}m · attenuation ${al(l.attenuationColor)}@${l.attenuationDistance}m · Three MeshPhysicalMaterial transmission path · Babylon subSurface refraction path`,s0.textContent=`material ${t.selected}: ${t.serializedMaterial(t.selected)}
graph: ${t.serializedGraph()}`;let u=ni();b.textContent=`selected ${t.selected} · preset ${i.name??`custom`} · color ${al([i.baseColor[0],i.baseColor[1],i.baseColor[2]])} · metallic ${i.metallic.toFixed(2)} · roughness ${i.roughness.toFixed(2)} · emissive ${t.emissiveHex(t.selected)}×${t.emissiveIntensity(t.selected).toFixed(2)} · opacity ${i.baseColor[3].toFixed(2)} · transmission ${l.transmission.toFixed(2)}/ior ${l.ior.toFixed(2)} · texture ${i.textures.baseColor===null?`off`:t.texturePattern} · sun ${t.sunIntensity.toFixed(2)}@${t.sunAngleDegrees.toFixed(0)}° · hemi ${t.hemiIntensity.toFixed(2)} · shadows ${t.shadowsOn?`on`:`off`} · bg ${r} · renderer `+(u?`babylon (diagnostic real render, Three production)`:`three (production)`)+` · nodes ${t.graph.nodes.length} · canonical hash ${o}`+(a?` · ${a}`:``),ui(),n&&e&&oa()}let c0=e=>{n=e,f.hidden=!e,l.setAttribute(`aria-expanded`,String(e)),e&&$()};return l.addEventListener(`click`,()=>c0(!n)),h.addEventListener(`click`,()=>c0(!1)),ls(),em(!1),lh(!1),cg(!1),r1(!1),r0(!1),$(),{dispose(){nf(),tt.dispose(),j.dispose(),it.dispose(),P.dispose(),I.dispose(),l.remove(),f.remove(),t.dispose()}}}export{t as mountEra4Panel};