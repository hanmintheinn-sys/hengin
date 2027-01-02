import{Ai as c,Di as N,Gn as ct,Kn as un,Mi as i,Ni as a,Oi as o,On as s,Sr as e,Xr as l,ea as u,oa as d,pa as f,pt as p,wn as m,xn as h,yi as g}from"./three.webgpu-CSDQcVvM.js";import{Ds as _,Is as v,Mn as y,Nt as b,Vt as x,Yr as S,ba as C,oo as w,pi as T,pn as E,uo as ee}from"./three.core-CkdinVwq.js";function D(e){let t=[];return e.forEach((n,r)=>{if(n===`argmin`||n===`argmax`)t.push({key:r,kind:n,payload:[]});else if(n===`payload`){let n=t[t.length-1],i=n===void 0?-1:n.payload.length>0?n.payload[n.payload.length-1]:n.key;if(n===void 0||i!==r-1)throw Error(`downsampler: a 'payload' channel (${r}) must follow an 'argmin' or 'argmax' key, or another payload of it; got ${JSON.stringify(e)}.`);n.payload.push(r)}}),t}var te=[`x`,`y`,`z`,`w`],ne=`struct DsWide {
	lo: vec4f,
	hi: vec4f,
}
`;function re(e,{type:t,channel:n,build:r},i){let a=D(e);if(a.length===0)return null;let o=``,s=new Map;a.forEach((e,r)=>{let i=(e,t)=>`	if (${n(`a`,e)} != ${n(`b`,e)}) { return ${n(`a`,e)} ${t?`<`:`>`} ${n(`b`,e)}; }
`;o+=`// ${e.kind} of channel ${e.key}, carrying channel${e.payload.length===1?``:`s`} ${e.payload.join(`, `)||`(none)`}: ties go to the smaller payload, in channel order.
fn ds_wins${r}(a: ${t}, b: ${t}) -> bool {
${i(e.key,e.kind===`argmin`)}${e.payload.map(e=>i(e,!0)).join(``)}	return true;
}
`;for(let t of[e.key,...e.payload])s.set(t,`w${r}`)});let c=e.map((e,t)=>s.has(t)?`select(${n(`b`,t)}, ${n(`a`,t)}, ${s.get(t)})`:i(t));return`${o}fn ds_combine(a: ${t}, b: ${t}) -> ${t} {
${a.map((e,t)=>`	let w${t} = ds_wins${t}(a, b);
`).join(``)}	return ${r(c)};
}
`}var ie={load:`fn load( texel: vec2i, layer: u32 ) -> vec4f`,store:`fn store( level: u32, texel: vec2i, layer: u32, value: vec4f )`,size:`fn size() -> vec2u`,finish:`fn finish( value: vec4f, weight: f32 )`};function ae(e,t,n=ie[e]){if(t!==void 0&&(typeof t!=`string`||!RegExp(`\\bfn\\s+${e}\\s*\\(`).test(t)))throw Error(`downsampler: the ${e} hook must be WGSL defining \`${n}\`.`)}function oe(e,t={}){for(let[n,r]of Object.entries(e))ae(n,r,t[n])}var se=[`sum`,`average`,`min`,`max`,`weight`,`weighted`,`argmin`,`argmax`,`payload`],ce=new Set([`min`,`max`,`argmin`,`argmax`,`payload`]);function le(e=`average`,t){if(t!==void 0&&t!==4&&t!==8)throw Error(`downsampler: channels must be 4 or 8, got ${JSON.stringify(t)}.`);let n=e===`minmax`?Array.from({length:t??4},(e,t)=>t%2==0?`min`:`max`):typeof e==`string`?Array(t??4).fill(e):Array.from(e);if(n.length!==4&&n.length!==8)throw Error(`downsampler: a scalar reduction takes one op or four (one per channel; eight for 8-channel accumulators).`);if(t!==void 0&&n.length!==t)throw Error(`downsampler: ${n.length} scalar ops, but channels is ${t}.`);for(let e of n)if(!se.includes(e))throw Error(`downsampler: unknown scalar op ${JSON.stringify(e)}.`);let r=n.filter(e=>e===`weight`).length;if(r>1)throw Error(`downsampler: at most one channel can be the weight.`);if(r===0&&n.includes(`weighted`))throw Error(`downsampler: "weighted" channels need a "weight" channel.`);return D(n),n}function ue({load:e,finish:t,dimension:n=`2d`,combineOnly:r=!1}){let i=GPUShaderStage.COMPUTE,a=[{binding:0,visibility:i,buffer:{type:`uniform`}},{binding:1,visibility:i,buffer:{type:`storage`}}];return e===void 0&&!r&&a.push({binding:2,visibility:i,texture:{sampleType:`unfilterable-float`,viewDimension:n}}),t===void 0&&a.push({binding:3,visibility:i,buffer:{type:`storage`}}),a}function de(e={}){var t;let{load:n,finish:r,bindings:i,dimension:a=`2d`,splat:o=!1,block:s=4}=e,c=le(e.reduction,e.channels);if(![1,2,4,8].includes(s))throw Error(`downsampler: block must be 1, 2, 4 or 8.`);oe({load:n,finish:r}),function(e){if(e===void 0)return;let{wgsl:t,entries:n}=e??{};if(typeof t!=`string`)throw Error(`downsampler: bindings must be WGSL declarations for @group(1).`);if(!Array.isArray(n))throw Error(`downsampler: bindings need the layout entries of their @group(1) declarations.`)}(i);let l=c.indexOf(`weight`),u=16*s,d=a===`2d-array`,f=(t=c.length)===4?{channels:t,type:`vec4f`,declarations:``,channel:(e,t)=>`${e}.${te[t]}`,build:e=>`vec4f(${e.join(`, `)})`,halves:e=>[e],join:e=>e[0]}:{channels:t,type:`DsWide`,declarations:ne,channel:(e,t)=>`${e}.${t<4?`lo`:`hi`}.${te[t%4]}`,build:e=>`DsWide(vec4f(${e.slice(0,4).join(`, `)}), vec4f(${e.slice(4).join(`, `)}))`,halves:e=>[`${e}.lo`,`${e}.hi`],join:e=>`DsWide(${e.join(`, `)})`},{type:p,channel:m,build:h,halves:g,join:_,declarations:v}=f,y=c.length===8&&n===void 0,b=e=>`vec4<bool>(${c.slice(e,e+4).map(e=>function(e){return!ce.has(e)}(e)).join(`, `)})`,x=`${v}struct DsParams {
	size: vec2u,
	firstLayer: u32,
	groupsX: u32,
	partialCount: u32,
	count: u32,
}
struct DsResult {
	value: ${p},
	weight: f32,
}
@group(0) @binding(0) var<uniform> ds_params: DsParams;
@group(0) @binding(1) var<storage, read_write> ds_partials: array<${p}>;
var<workgroup> ds_slots: array<${p}, 256>;
`;n===void 0&&!y&&(x+=`@group(0) @binding(2) var ds_source: texture_2d${d?`_array`:``}<f32>;
fn load(texel: vec2i, layer: u32) -> vec4f {
	return textureLoad(ds_source, texel${d?`, i32(layer)`:``}, 0)${o?`.xxxx`:``};
}
`),r===void 0&&(x+=`@group(0) @binding(3) var<storage, read_write> ds_output: array<DsResult>;
`),i!==void 0&&(x+=`
${i.wgsl}
`),n!==void 0&&(x+=`
${n}
`),r!==void 0&&(x+=`
${r}
`);let S=c.map((e,t)=>e===`min`?`min(${m(`a`,t)}, ${m(`b`,t)})`:e===`max`?`max(${m(`a`,t)}, ${m(`b`,t)})`:`${m(`a`,t)} + ${m(`b`,t)}`),C=b(0),w=c.map((e,t)=>e===`weighted`?`${m(`v`,t)} * ${m(`v`,l)}`:m(`v`,t)),T=(e,t)=>_(e.map((e,n)=>`select(${e}, vec4f(0), ${b(4*n)} & vec4<bool>(${t}))`));x+=`
${re(c,f,e=>S[e])??`fn ds_combine(a: ${p}, b: ${p}) -> ${p} {
	return ${h(S)};
}
`}`,y||(x+=c.length===4?`
// Sum-like channels of off-image texels contribute 0; min and max see the
// clamped (in-image) texel, a harmless duplicate.
fn ds_term(texel: vec2u, layer: u32) -> vec4f {
	let inside = all(texel < ds_params.size);
	let v = load(vec2i(min(texel, ds_params.size - vec2u(1))), layer);
	return select(vec4f(${w.join(`, `)}), vec4f(0), ${C} & vec4<bool>(!inside));
}
`:`
// Sum-like channels of off-image texels contribute 0; min and max see the
// clamped (in-image) texel, a harmless duplicate.
fn ds_term(texel: vec2u, layer: u32) -> DsWide {
	let inside = all(texel < ds_params.size);
	let v = load(vec2i(min(texel, ds_params.size - vec2u(1))), layer);
	return ${T([`vec4f(${w.slice(0,4).join(`, `)})`,`vec4f(${w.slice(4).join(`, `)})`],`!inside`)};
}
`),x+=`
// Stride-halving tree over the workgroup's 256 slots; the total ends in slot 0.
fn ds_tree(index: u32) {
	for (var stride = 128u; stride > 0u; stride >>= 1u) {
		workgroupBarrier();
		if (index < stride) { ds_slots[index] = ds_combine(ds_slots[index], ds_slots[index + stride]); }
	}
	workgroupBarrier();
}
`,y||(x+=`
@compute @workgroup_size(16, 16)
fn partials(@builtin(local_invocation_id) local: vec3u, @builtin(local_invocation_index) index: u32, @builtin(workgroup_id) group: vec3u) {
	let origin = group.xy * ${u}u + local.xy;
	let layer = ds_params.firstLayer + group.z;
`);let E=[];if(!y)for(let e=0;e<s;e++)for(let t=0;t<s;t++){let n=`v${e*s+t}`;x+=`	let ${n} = ds_term(origin + vec2u(${t*16}u, ${e*16}u), layer);
`,E.push(n)}for(let e=0;!y&&E.length>1;e++){let t=E.length/2,n=E.slice(0,t).map((t,n)=>`t${e}_${n}`);for(let e=0;e<t;e++)x+=`	let ${n[e]} = ds_combine(${E[e]}, ${E[e+t]});
`;E=n}let ee=r!==void 0&&function(e,t){return(RegExp(`\\bfn\\s+${t}\\s*\\(([^)]*)\\)`).exec(e)?.[1]??``).split(`,`).filter(e=>e.trim()!==``).length}(r,`finish`)>=3?`, ds_params.firstLayer + group.z`:``,D=c.map((e,t)=>e===`average`?`${m(`total`,t)} / f32(ds_params.count)`:e===`weighted`?`select(${m(`total`,t)} / weight, 0.0, weight == 0.0)`:m(`total`,t));return y||(x+=`	ds_slots[index] = ${E[0]};
	ds_tree(index);
	if (index == 0u) { ds_partials[group.z * ds_params.partialCount + group.y * ds_params.groupsX + group.x] = ds_slots[0]; }
}
`),x+=`
@compute @workgroup_size(256)
fn combine(@builtin(local_invocation_index) index: u32, @builtin(workgroup_id) group: vec3u) {
	let n = ds_params.partialCount;
	let base = group.z * n;
${c.length===4?`	var value = select(ds_partials[base + min(index, n - 1u)], vec4f(0), ${C} & vec4<bool>(index >= n));`:`	let first = ds_partials[base + min(index, n - 1u)];
	var value = ${T(g(`first`),`index >= n`)};`}
	for (var i = index + 256u; i < n; i += 256u) { value = ds_combine(value, ds_partials[base + i]); }
	ds_slots[index] = value;
	ds_tree(index);
	if (index == 0u) {
		let total = ds_slots[0];
		let weight = ${l>=0?m(`total`,l):`f32(ds_params.count)`};
		let result = ${h(D)};
		${r===void 0?`ds_output[group.z] = DsResult(result, weight);`:`finish(result, weight${ee});`}
	}
}
`}var et=Object.defineProperty,O=(e,t,n)=>((e,t,n)=>t in e?et(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n)(e,typeof t==`symbol`?t:t+``,n),tt=class extends Error{constructor(e=`Upscaler`,t=`preparing`){super(t===`device-lost`?`@pmndrs/upscaler: GPU device lost; recreate the renderer and `+e+` before dispatch.`:`@pmndrs/upscaler: `+(e===`MomentsPass`?`await MomentsPass.init() after configure() before dispatch().`:`await init() (or prepare()) after configure() before dispatch.`)+` Initialization is asynchronous; migrate the old immediate-dispatch pattern.`),O(this,`code`,`UPSCALER_NOT_READY`),this.surface=e,this.reason=t,this.name=`UpscalerNotReadyError`}},nt=new WeakSet;function k(e,t,n=`preparing`){let r=new tt(t,n);return nt.has(e)||(nt.add(e),console.warn(r.message)),r}function A(e,t){let n=0,r=1/t,i=e;for(;i>0;)n+=i%t*r,i=Math.floor(i/t),r/=t;return n}function j(e){let t=[];for(let n=1;n<=e;n++)t.push([A(n,2)-.5,A(n,3)-.5]);return t}function M(e){return Math.max(1,Math.round(8*e*e))}var rt=class{constructor(e){O(this,`_sequence`),O(this,`_index`,0),this._sequence=j(M(e))}get phaseCount(){return this._sequence.length}get phaseIndex(){return this._index}get current(){return this._sequence[this._index%this._sequence.length]}get previous(){let e=(this._index+this._sequence.length-1)%this._sequence.length;return this._sequence[e]}advance(){this._index=(this._index+1)%this._sequence.length}retreat(){this._index=(this._index+this._sequence.length-1)%this._sequence.length}reset(){this._index=0}setRatio(e){this._sequence=j(M(e)),this._index=0}},it=new WeakMap,at=4;function ot(e,t,n,r){let i=function(e){let t=it.get(e);if(t)return t;t={modules:new Map,pipelines:new Map,queue:[],active:0,lost:!1},it.set(e,t);let n=t;return e.lost.then(()=>{n.lost=!0,n.modules.clear(),n.pipelines.clear();for(let e of n.queue.splice(0))e()}),t}(e);if(i.lost)return Promise.reject(Error(`@pmndrs/upscaler: GPU device lost.`));let a=r.entryPoint??`main`,o=r.layout??`auto`,s=Object.fromEntries(Object.entries(r.constants??{}).sort(([e],[t])=>e.localeCompare(t))),c=JSON.stringify([n,a,r.layoutKey??`auto`,Object.entries(s).map(([e,t])=>[e,typeof t,Object.is(t,-0)?`-0`:String(t)])]),l=i.pipelines.get(c);if(l)return l;let u=new Promise((r,c)=>{let l=()=>{i.lost?c(Error(`@pmndrs/upscaler: GPU device lost.`)):(i.active++,(async()=>{var l;try{let c=i.modules.get(n);c||(c=e.createShaderModule({label:`upscale-${t}`,code:n}),i.modules.set(n,c));let l=await e.createComputePipelineAsync({label:`upscale-${t}`,layout:o,compute:{module:c,entryPoint:a,constants:s}});if(i.lost)throw Error(`@pmndrs/upscaler: GPU device lost.`);r(l)}catch(e){c(e)}finally{i.active--,i.lost||(l=i.queue.shift())==null||l()}})())};i.active<at?l():i.queue.push(l)});return i.pipelines.set(c,u),u.catch(()=>{i.pipelines.get(c)===u&&i.pipelines.delete(c),i.modules.delete(n)}),u}var t=class e{constructor(e,t,n,r={}){O(this,`label`),O(this,`pipeline`),O(this,`metadata`),O(this,`_device`),this._device=e,this.label=t,this.metadata=Object.freeze({shaderKey:r.shaderKey??`baseline:${t}`,constants:Object.freeze({...r.constants}),assembledChunks:Object.freeze([...r.assembledChunks??[]])}),this.pipeline=n}static async create(t,n,r,i={}){let a={...i,constants:{...i.constants},assembledChunks:[...i.assembledChunks??[]]};return new e(t,n,await ot(t,n,r,a),a)}createBindGroup(e){return this._device.createBindGroup({label:`upscale-${this.label}`,layout:this.pipeline.getBindGroupLayout(0),entries:e.map((e,t)=>({binding:t,resource:e}))})}dispatch(t,n,r,i){let a=e.WORKGROUP_SIZE;t.setPipeline(this.pipeline),t.setBindGroup(0,n),t.dispatchWorkgroups(Math.ceil(r/a),Math.ceil(i/a))}};O(t,`WORKGROUP_SIZE`,8);var st=t,n=class e{constructor(t,n=`upscale-constants`){O(this,`buffer`),O(this,`_data`,new ArrayBuffer(e.SIZE)),O(this,`_f32`,new Float32Array(this._data)),O(this,`_u32`,new Uint32Array(this._data)),O(this,`_device`),this._device=t,this._u32[23]=32,this.buffer=t.createBuffer({label:n,size:e.SIZE,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}setRenderSize(e,t){this._f32[0]=e,this._f32[1]=t,this._f32[4]=1/e,this._f32[5]=1/t}setDisplaySize(e,t){this._f32[2]=e,this._f32[3]=t,this._f32[6]=1/e,this._f32[7]=1/t}setJitter(e,t,n,r){this._f32[8]=e,this._f32[9]=t,this._f32[10]=n,this._f32[11]=r}setMotionScale(e,t){this._f32[12]=e,this._f32[13]=t}setDepthNearFar(e,t){this._f32[14]=e,this._f32[15]=t}setSharpness(e){this._f32[16]=e}setMaxAccumulation(e){this._f32[17]=e}setExposure(e){this._f32[18]=e}setDeltaTime(e){this._f32[19]=e}setFlags(e){this._u32[20]=e}setFrameIndex(e){this._u32[21]=e}setDebugMode(e){this._u32[22]=e}upload(){this._device.queue.writeBuffer(this.buffer,0,this._data)}dispose(){this.buffer.destroy()}};O(n,`SIZE`,256);var P=n,lt=1,ut=2,dt=4,en=8,tn=32,nn=64,rn=128,an=256,on=512,sn=1024,cn=2048,ln=4096,F=`
struct FsrConstants {
    renderSize      : vec2f,  // offset  0 — jittered render resolution (px)
    displaySize     : vec2f,  // offset  8 — output resolution (px)
    renderSizeInv   : vec2f,  // offset 16
    displaySizeInv  : vec2f,  // offset 24
    jitter          : vec2f,  // offset 32 — current sub-pixel offset (render px, top-left origin)
    jitterPrev      : vec2f,  // offset 40
    motionScale     : vec2f,  // offset 48 — NDC velocity delta -> UV delta (0.5, -0.5)
    depthNearFar    : vec2f,  // offset 56 — camera near/far for linearization
    sharpness       : f32,    // offset 64 — RCAS attenuation 0..1 (1 = sharpest)
    maxAccumulation : f32,    // offset 68 — max history sample count
    exposure        : f32,    // offset 72 — pre-exposure before invertible tonemap
    deltaTime       : f32,    // offset 76 — seconds
    flags           : u32,    // offset 80 — FLAG_* bits
    frameIndex      : u32,    // offset 84
    debugMode       : u32,    // offset 88 — DebugView
    _pad            : u32,    // offset 92
}
@group(0) @binding(0) var<uniform> C : FsrConstants;

const FLAG_RESET : u32 = 1u;
const FLAG_REVERSED_DEPTH : u32 = 2u;
const FLAG_PERSPECTIVE : u32 = 4u;
const FLAG_INPUT_REINHARD : u32 = 8u;
const FLAG_INPUT_DISPLAY : u32 = 16u;
const FLAG_LOCKS : u32 = 32u;
const FLAG_AUTO_EXPOSURE : u32 = 64u;
const FLAG_SHADING_CHANGE : u32 = 128u;
const FLAG_REACTIVE : u32 = 256u;
const FLAG_RCAS_DENOISE : u32 = 512u;
const FLAG_EXTERNAL_EXPOSURE : u32 = 1024u;

fn hasFlag(bit : u32) -> bool { return (C.flags & bit) != 0u; }
`,r=`
fn luma(c : vec3f) -> f32 {
    return dot(c, vec3f(0.2126, 0.7152, 0.0722));
}

fn rgbToYCoCg(c : vec3f) -> vec3f {
    return vec3f(
         0.25 * c.r + 0.5 * c.g + 0.25 * c.b,
         0.5  * c.r             - 0.5  * c.b,
        -0.25 * c.r + 0.5 * c.g - 0.25 * c.b,
    );
}

fn yCoCgToRgb(c : vec3f) -> vec3f {
    return vec3f(
        c.x + c.y - c.z,
        c.x       + c.z,
        c.x - c.y - c.z,
    );
}
`,I=`
fn tonemapInvertible(c : vec3f) -> vec3f {
    return c / (1.0 + max(max(c.r, c.g), max(c.b, 0.0)));
}

fn tonemapInvert(c : vec3f) -> vec3f {
    let m = min(max(max(c.r, c.g), max(c.b, 0.0)), 0.999);
    return c / (1.0 - m);
}
`;function L(...e){let t=new Set,n=[];for(let r of e){let e=r.trim();e.length===0||t.has(e)||(t.add(e),n.push(e))}return n.join(`

`)+`
`}var R=F.replace(`_pad            : u32,    // offset 92`,`exposureTaps    : u32,    // offset 92 — fixed metering grid, uniform loop bound`),z=`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var linearSampler : sampler;
@group(0) @binding(3) var prevExposure : texture_2d<f32>;
@group(0) @binding(4) var exposureOut : texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var externalExposure : texture_2d<f32>;
@group(0) @binding(6) var hostPreExposure : texture_2d<f32>;
@group(0) @binding(7) var resetSignal : texture_2d<f32>;

// 32×32 = 1024 bilinear taps across the whole frame — a coarse but stable
// average for exposure (each tap already averages 4 texels).
const EXPOSURE_TAPS : u32 = 32u;
// Middle-grey target: the exposure maps average scene luma to this.
const EXPOSURE_KEY : f32 = 0.18;
// Clamp so a pitch-black or fully blown-out frame can't drive exposure to
// infinity/zero and destabilize the accumulation it is meant to steady.
const EXPOSURE_MIN : f32 = 0.02;
// The brightening cap is also the dark-scene highlight ceiling. History is
// stored in f16 as x/(1+x), x the pre-exposed color, and tonemapInvert clamps
// at 0.999: nothing resolves above 999 / exposure, and below that a stored
// value moves in relative steps of ~(1 + x)/2048. A mostly-black frame drives the
// log-average to its floor, so the old cap (80) put every highlight above
// ~12.5 linear on the ceiling and averaged sub-pixel ones to the same value
// whatever their brightness (issue #49). 8 (three stops) lifts the ceiling to
// ~125 and stays above every bench scene's metered target (2.4–6.8), so
// ordinary scenes are unchanged. Highlights can't key the exposure instead:
// the 32×32 taps miss small and sub-pixel lights. See bench/docs/NEXT-STEPS.md.
const EXPOSURE_MAX : f32 = 8.0;
// Eye-adaptation rate (per second) toward the target exposure.
const ADAPT_SPEED : f32 = 2.5;
// Adaptation dead-band, in stops. The metering taps read the JITTERED input, so
// on a still scene the log-average wobbles with the jitter phase (edges and
// sub-pixel detail land on different texels each phase). Easing toward that
// moving target re-conditions the stored history every frame (plus f16 storage
// rounding of the exposure itself), which reads as low-level contour shimmer
// across smooth gradients. Holding the stored exposure exactly while the target
// stays within 1/16 stop (~4.4%) freezes a still scene's conditioning
// bit-for-bit; genuine lighting changes are far larger and adapt as before.
// Exposure is divided back out before display, so resting up to 1/16 stop off
// target changes nothing visible.
const ADAPT_DEADBAND_STOPS : f32 = 0.0625;
`,B=`    // Meter host-invariantly (FSR2 divides pre-exposure out of every input
    // load): the app already metered what it baked in, so a host pre-exposure
    // step must not send auto-exposure re-adapting — that multi-frame
    // conditioning drift would desynchronize history from the current frame
    // and read as a full-screen shading change.
    let hostRaw = textureLoad(hostPreExposure, vec2i(0), 0).r;
    let host = select(1.0, hostRaw, hostRaw > 0.0);
    let avgLum = exp2(logSum / f32(EXPOSURE_TAPS * EXPOSURE_TAPS)) / host;

    let targetExposure = clamp(EXPOSURE_KEY / max(avgLum, 1.0e-4), EXPOSURE_MIN, EXPOSURE_MAX);

    // This frame's resolved reset: the CPU flag or the app's GPU signal.
    let reset = hasFlag(FLAG_RESET) || textureLoad(resetSignal, vec2i(0), 0).r > 0.5;

    // Ease toward the target for eye-adaptation; snap on reset so a stale value
    // doesn't slowly fade in after a camera cut / resize.
    let prev = textureLoad(prevExposure, vec2i(0), 0).r;
    var exposure = targetExposure;
    if (!reset && prev > 0.0) {
        exposure = prev;
        if (abs(log2(targetExposure / prev)) > ADAPT_DEADBAND_STOPS) {
            let rate = clamp(1.0 - exp2(-C.deltaTime * ADAPT_SPEED), 0.0, 1.0);
            exposure = prev + (targetExposure - prev) * rate;
        }
    }

    // Manual override: when auto-exposure is off, publish the fixed setting so
    // downstream passes read exposure from one place regardless of mode.
    exposure = select(C.exposure, exposure, hasFlag(FLAG_AUTO_EXPOSURE));

    // App-supplied exposure wins over both: a pipeline that already computes
    // exposure (its own metering pass) feeds it here, and every downstream
    // pass keeps reading this one 1×1 value. That includes the shading-change
    // detector, which scales both frames by this conditioning exposure (.r).
    // avgLum (.g) stays our own measurement, but no shader reads it.
    let ext = textureLoad(externalExposure, vec2i(0), 0).r;
    exposure = select(exposure, ext, hasFlag(FLAG_EXTERNAL_EXPOSURE));

    // Host pre-exposure rides along in .b: 0 (the dummy) means "not supplied"
    // and publishes as 1.0 so the accumulate-side ratio correction is inert.
    // .a is the resolved reset, read by shading change and accumulate.
    textureStore(exposureOut, vec2i(0), vec4f(exposure, avgLum, host, select(0.0, 1.0, reset)));
}
`,dn=L(R,r,z+`
// Lanes per axis of the 8×8 workgroup that shares the metering grid.
const EXPOSURE_LANES : u32 = 8u;
// One partial log-sum per lane; the tree below folds them into slot 0.
var<workgroup> laneLogSums : array<f32, 64>;

// Provided exposure (issue #98): with auto-exposure off or an app-supplied
// exposure, the epilogue would override the metered value, so nothing is
// metered. Publishes the epilogue's .r, .b and .a exactly; .g, the metered
// average luma that no shader reads, is 0 for "not metered".
fn publishProvidedExposure() {
    let hostRaw = textureLoad(hostPreExposure, vec2i(0), 0).r;
    let host = select(1.0, hostRaw, hostRaw > 0.0);
    let reset = hasFlag(FLAG_RESET) || textureLoad(resetSignal, vec2i(0), 0).r > 0.5;
    let ext = textureLoad(externalExposure, vec2i(0), 0).r;
    let exposure = select(C.exposure, ext, hasFlag(FLAG_EXTERNAL_EXPOSURE));
    textureStore(exposureOut, vec2i(0), vec4f(exposure, 0.0, host, select(0.0, 1.0, reset)));
}

@compute @workgroup_size(8, 8)
fn main(
    @builtin(global_invocation_id) gid : vec3u,
    @builtin(local_invocation_index) lane : u32,
) {
    // The flags are uniform, so this return leaves the barriers below in
    // uniform control flow. UpscalerCore dispatches this form, not the
    // every-texel reduction, whenever the metering is unused.
    if (!hasFlag(FLAG_AUTO_EXPOSURE) || hasFlag(FLAG_EXTERNAL_EXPOSURE)) {
        if (lane == 0u) { publishProvidedExposure(); }
        return;
    }

    // Geometric mean of luminance (average in log space) resists a few bright
    // pixels dragging the whole exposure, matching FSR2's log-average.
    // The 64 lanes split the 32×32 grid: lane (x, y) takes rows y, y + 8, …
    // and in each row columns x, x + 8, x + 16, x + 24, so 16 taps a lane with
    // the serial form's UVs and per-tap math. Only the summation order differs
    // (16-tap lane sums, then a 64-way tree). The row loop keeps the uniform
    // bound that holds DXC's compile time down (docs/windows-followups.md); the
    // column loop is 4 constant steps. gid is the local id: one workgroup runs.
    var logSum = 0.0;
    for (var y = gid.y; y < C.exposureTaps; y = y + EXPOSURE_LANES) {
        for (var i = 0u; i < EXPOSURE_TAPS / EXPOSURE_LANES; i = i + 1u) {
            let x = gid.x + i * EXPOSURE_LANES;
            let uv = (vec2f(f32(x), f32(y)) + 0.5) / f32(EXPOSURE_TAPS);
            let c = textureSampleLevel(inputColor, linearSampler, uv, 0.0).rgb;
            logSum = logSum + log2(max(luma(c), 1.0e-4));
        }
    }
    laneLogSums[lane] = logSum;
    workgroupBarrier();
    for (var stride = 32u; stride > 0u; stride = stride >> 1u) {
        if (lane < stride) {
            laneLogSums[lane] = laneLogSums[lane] + laneLogSums[lane + stride];
        }
        workgroupBarrier();
    }

    // Both returns come after the last barrier, which every lane must reach.
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }
    if (lane != 0u) { return; }
    logSum = laneLogSums[0];

`+B);L(R,r,z+`
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }
    // Single-thread reduction — the other 63 lanes of the lone workgroup idle.
    if (any(gid.xy != vec2u(0u))) { return; }

    // Geometric mean of luminance (average in log space) resists a few bright
    // pixels dragging the whole exposure, matching FSR2's log-average.
    var logSum = 0.0;
    for (var y = 0u; y < C.exposureTaps; y = y + 1u) {
        for (var x = 0u; x < EXPOSURE_TAPS; x = x + 1u) {
            let uv = (vec2f(f32(x), f32(y)) + 0.5) / f32(EXPOSURE_TAPS);
            let c = textureSampleLevel(inputColor, linearSampler, uv, 0.0).rgb;
            logSum = logSum + log2(max(luma(c), 1.0e-4));
        }
    }
`+B);var er=z.replace(`@group(0) @binding(2) var linearSampler : sampler;
`,``),tr=`exp2(logSum / f32(EXPOSURE_TAPS * EXPOSURE_TAPS))`;if(er===z||!B.includes(tr))throw Error(`luminancePyramid.ts: every-texel metering no longer matches the production head or epilogue.`);var nr=L(R,r,er).replaceAll(`@group(0)`,`@group(1)`),rr=`
fn load(texel : vec2i, layer : u32) -> vec4f {
    let c = textureLoad(inputColor, texel, 0).rgb;
    return vec4f(log2(max(luma(c), 1.0e-4)), 0.0, 0.0, 0.0);
}
`,ir=L(R,r,z).replaceAll(`@group(0)`,`@group(1)`),ar=`
fn load(texel : vec2i, layer : u32) -> vec4f {
    let uv = (vec2f(texel) * 2.0 + 1.0) / vec2f(textureDimensions(inputColor));
    let c = textureSampleLevel(inputColor, linearSampler, uv, 0.0).rgb;
    return vec4f(log2(max(luma(c), 1.0e-4)), 0.0, 0.0, 0.0);
}
`;function or(e=!0){let t=B.replace(tr,`exp2(logAverage)`);return e||(t=t.replace(`> ADAPT_DEADBAND_STOPS`,`> 0.0`)),`
fn finish(value : vec4f, weight : f32) {
    let logAverage = value.x;
`+t}var sr=[{binding:0,visibility:4,buffer:{type:`uniform`}},{binding:3,visibility:4,texture:{sampleType:`unfilterable-float`}},{binding:4,visibility:4,storageTexture:{access:`write-only`,format:`rgba16float`}},{binding:5,visibility:4,texture:{sampleType:`unfilterable-float`}},{binding:6,visibility:4,texture:{sampleType:`unfilterable-float`}},{binding:7,visibility:4,texture:{sampleType:`unfilterable-float`}}],cr=[...sr,{binding:1,visibility:4,texture:{sampleType:`unfilterable-float`}}],lr=[...sr,{binding:1,visibility:4,texture:{sampleType:`float`}},{binding:2,visibility:4,sampler:{type:`filtering`}}],ur=4,dr=64,ei=32,ti=16,ni=[`validation`,`internal`,`out-of-memory`];function ri(e){return e===`quad`?lr:cr}function ii(e,t=!0){let n=e===`quad`;return{reduction:[`average`,`sum`,`sum`,`sum`],block:ur,bindings:{wgsl:n?ir:nr,entries:ri(e)},load:n?ar:rr,finish:or(t)}}async function ai(e,t){for(let t of ni)e.pushErrorScope(t);let n,r=null;try{n=t()}catch(e){r=e}let i=[];for(let t=0;t<ni.length;t++)i.push(await e.popErrorScope());if(r)throw r;let a=i.find(Boolean);if(a)throw Error(`@pmndrs/upscaler: every-texel exposure: ${a.message}`);return n}var oi=new WeakMap,si=class e{constructor(e,t,n,r,i){O(this,`_size`,null),O(this,`_sizing`,null),this._device=e,this._form=t,this._layouts=n,this._partials=r,this._combine=i}static async create(t,n,r=!0){let i=ii(n,r),a=de(i),o=oi.get(t);o||oi.set(t,o=new Map);let s=o.get(n);s||(s=await ai(t,()=>{let e=t.createBindGroupLayout({label:`upscale-exposure-every-texel-0`,entries:ue(i)}),r=t.createBindGroupLayout({label:`upscale-exposure-every-texel-1`,entries:ri(n)});return{group0:e,group1:r,pipeline:t.createPipelineLayout({label:`upscale-exposure-every-texel`,bindGroupLayouts:[e,r]})}}),o.set(n,s));let c=s.pipeline,l=e=>function(e,t,n,r){return ot(e,t,n,r)}(t,`exposure-every-texel-${e}`,a,{entryPoint:e,layout:c,layoutKey:`exposure-every-texel-${n}`}),[u,d]=await Promise.all([l(`partials`),l(`combine`)]);return new e(t,n,s,u,d)}get ready(){return this._size?.ready===!0}resize(e,t){let n=this._form===`quad`,r=n?Math.ceil(e/2):e,i=n?Math.ceil(t/2):t,a=`${r}x${i}`;if(this._size?.key===a&&this._sizing)return this._sizing;this._releaseSize();let{groups:o,params:s}=function(e,t){let n=Math.ceil(e/dr),r=Math.ceil(t/dr);return{groups:[n,r],params:[e,t,0,n,n*r,e*t]}}(r,i),c={key:a,ready:!1,groups:o,params:null,partials:null,group0:null};this._size=c;let l=this._device;return this._sizing=ai(l,()=>{c.params=l.createBuffer({label:`upscale-exposure-every-texel-params`,size:ei,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l.queue.writeBuffer(c.params,0,new Uint32Array([...s,0,0])),c.partials=l.createBuffer({label:`upscale-exposure-every-texel-partials`,size:o[0]*o[1]*ti,usage:GPUBufferUsage.STORAGE}),c.group0=l.createBindGroup({label:`upscale-exposure-every-texel-0`,layout:this._layouts.group0,entries:[{binding:0,resource:{buffer:c.params}},{binding:1,resource:{buffer:c.partials}}]})}).then(()=>{c.ready=!0}),this._sizing}encodePass(e,t){let n=this._size,r=[{binding:0,resource:{buffer:t.constants}},{binding:1,resource:t.color},{binding:3,resource:t.previous},{binding:4,resource:t.next},{binding:5,resource:t.external},{binding:6,resource:t.host},{binding:7,resource:t.reset}];this._form===`quad`&&r.push({binding:2,resource:t.sampler});let i=this._device.createBindGroup({label:`upscale-exposure-every-texel-1`,layout:this._layouts.group1,entries:r});e.setBindGroup(0,n.group0),e.setBindGroup(1,i),e.setPipeline(this._partials),e.dispatchWorkgroups(n.groups[0],n.groups[1],1),e.setPipeline(this._combine),e.dispatchWorkgroups(1,1,1)}dispose(){this._releaseSize()}_releaseSize(){var e,t;(e=this._size?.params)==null||e.destroy(),(t=this._size?.partials)==null||t.destroy(),this._size=null,this._sizing=null}},V=class e{constructor(t){if(O(this,`ready`),O(this,`_device`),O(this,`_slots`,[]),O(this,`_status`),O(this,`_active`,null),O(this,`_results`,new Map),O(this,`_building`,null),O(this,`_samples`,[]),O(this,`_nextFrameTag`,null),O(this,`_sequence`,0),O(this,`_latestCompletedSequence`,-1),O(this,`_epoch`,0),O(this,`_authoritative`,!1),O(this,`_authoritativeError`,null),O(this,`_disposed`,!1),this._device=t,!t.features.has(`timestamp-query`)){this._status=`unsupported`,this.ready=Promise.resolve();return}this._status=`pending`,t.pushErrorScope(`out-of-memory`),t.pushErrorScope(`validation`);let n=null;try{let n=e.MAX_PASSES*2;for(let r=0;r<e.SLOT_COUNT;r++)this._slots.push({querySet:t.createQuerySet({label:`upscale-timer-${r}`,type:`timestamp`,count:n}),resolveBuffer:t.createBuffer({label:`upscale-timer-resolve-${r}`,size:n*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),readBuffer:t.createBuffer({label:`upscale-timer-read-${r}`,size:n*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),labels:[],frameTag:-1,frame:-1,sequence:-1,epoch:0,state:`idle`,pending:null})}catch(e){n=e}let r=t.popErrorScope(),i=t.popErrorScope();this.ready=Promise.all([r,i]).then(([e,t])=>{let r=n??e??t;r?this._fail(`allocation failed`,r):this._status===`pending`&&(this._status=`ready`)},e=>this._fail(`allocation error scope rejected`,e))}get enabled(){return this._status===`pending`||this._status===`ready`}setNextFrameTag(e){this._nextFrameTag=e}setAuthoritative(e){if(this._authoritative=e,e&&!this.enabled)throw this._unavailableError()}beginFrame(e){if(this._active=null,this._throwAuthoritativeError(),!this.enabled){if(this._authoritative)throw this._unavailableError();return}if(this._status!==`ready`)return;let t=this._slots.find(e=>e.state===`idle`);if(t)t.labels=[],t.frameTag=this._nextFrameTag??this._sequence,t.frame=e??this._sequence,t.sequence=this._sequence++,t.epoch=this._epoch,t.state=`encoding`,this._nextFrameTag=null,this._active=t;else if(this._authoritative)throw Error(`No fresh GPU timestamp readback slot is available.`)}passDescriptor(t){let n=this._active;if(!n)return;if(n.labels.length>=e.MAX_PASSES){if(this._authoritative)throw Error(`GPU timer pass capacity exceeded.`);return}let r=n.labels.length;return n.labels.push(t),{querySet:n.querySet,beginningOfPassWriteIndex:r*2,endOfPassWriteIndex:r*2+1}}resolve(e){let t=this._active;if(!t||t.labels.length===0||this._status!==`ready`)return;let n=t.labels.length*2;e.resolveQuerySet(t.querySet,0,n,t.resolveBuffer,0),e.copyBufferToBuffer(t.resolveBuffer,0,t.readBuffer,0,n*8)}readback(e=!0){let t=this._active;if(this._active=null,!t)return;if(t.labels.length===0){if(t.state=`idle`,this._authoritative)throw Error(`Authoritative GPU frame contained no timed passes.`);return}let n=[...t.labels],r=t.frameTag,i=t.frame,a=t.sequence,o=t.epoch,s=this._authoritative,c=n.length*2*8;t.state=`pending`,t.pending=t.readBuffer.mapAsync(GPUMapMode.READ,0,c).then(()=>{let s=new BigUint64Array(t.readBuffer.getMappedRange(0,c)),l=n.map((e,t)=>({label:e,milliseconds:Number(s[t*2+1]-s[t*2])/1e6}));t.readBuffer.unmap(),!(o!==this._epoch||this._disposed)&&(this._samples.push({frameTag:r,sequence:a,passes:l}),!(a<=this._latestCompletedSequence)&&(this._latestCompletedSequence=a,this._collect(i,l,e)))}).catch(e=>{this._disposed||(s&&o===this._epoch&&(this._authoritativeError=e instanceof Error?e:Error(`Authoritative GPU timestamp readback failed: ${String(e)}`)),this._fail(`readback failed`,e))}).finally(()=>{t.pending=null,t.state=`idle`})}async waitForAvailableSlot(){if(await this.ready,this._throwAuthoritativeError(),!this.enabled){if(this._authoritative)throw this._unavailableError()}else for(;!this._slots.some(e=>e.state===`idle`);){let e=this._slots.flatMap(e=>e.pending?[e.pending]:[]);if(e.length===0)throw Error(`GPU timer slots are unavailable without readbacks.`);await Promise.race(e),this._throwAuthoritativeError()}}async drain(){if(await this.ready,!this.enabled)this._throwAuthoritativeError();else{for(await this._device.queue.onSubmittedWorkDone();this._slots.some(e=>e.pending);){let e=this._slots.flatMap(e=>e.pending?[e.pending]:[]);await Promise.all(e)}this._throwAuthoritativeError()}}takeSamples(){let e=this._samples.sort((e,t)=>e.sequence-t.sequence);return this._samples=[],e}reset(){this._epoch++,this._active=null,this._results=new Map,this._building=null,this._samples=[],this._nextFrameTag=null,this._latestCompletedSequence=-1,this._authoritativeError=null;for(let e of this._slots)e.state===`encoding`&&(e.state=`idle`),e.labels=[]}get timings(){return this._results}_collect(e,t,n){this._building&&this._building.frame===e||(this._building={frame:e,passes:new Map});for(let e of t)this._building.passes.set(e.label,e.milliseconds);n&&(this._results=new Map(this._building.passes))}_throwAuthoritativeError(){if(!this._authoritative||!this._authoritativeError)return;let e=this._authoritativeError;throw this._authoritativeError=null,Error(`Authoritative GPU timestamp readback failed.`,{cause:e})}_unavailableError(){return Error(this._status===`failed`?`Authoritative benchmark timing is unavailable: GPU timer resources failed.`:`Authoritative benchmark timing requires timestamp-query support.`)}_fail(e,t){if(this._status===`failed`||this._disposed)return;this._status=`failed`,this._active=null;let n=t&&typeof t.message==`string`?t.message.trim():String(t);console.warn(`@pmndrs/upscaler: GPU timing disabled — timestamp ${e} (${n}). Rendering is unaffected; gpuTimings will no longer update.`),this._authoritative&&!this._authoritativeError&&(this._authoritativeError=Error(`GPU timer ${e}: ${n}`)),this._destroySlots()}_destroySlots(){for(let e of this._slots)e.querySet.destroy(),e.resolveBuffer.destroy(),e.readBuffer.destroy();this._slots.length=0}dispose(){this._disposed=!0,this._epoch++,this._active=null,this._destroySlots()}};O(V,`MAX_PASSES`,16),O(V,`SLOT_COUNT`,8);var ci=V,H=(e=>(e.NativeAA=`native-aa`,e.Quality=`quality`,e.Balanced=`balanced`,e.Performance=`performance`,e.UltraPerformance=`ultra-performance`,e))(H||{}),U=(e=>(e[e.None=0]=`None`,e[e.MotionVectors=1]=`MotionVectors`,e[e.Disocclusion=2]=`Disocclusion`,e[e.Depth=3]=`Depth`,e[e.AccumulationAge=4]=`AccumulationAge`,e[e.Locks=5]=`Locks`,e[e.Exposure=6]=`Exposure`,e[e.ShadingChange=7]=`ShadingChange`,e[e.Reactivity=8]=`Reactivity`,e))(U||{}),li={[H.NativeAA]:1,[H.Quality]:1.5,[H.Balanced]:1.7,[H.Performance]:2,[H.UltraPerformance]:3};function ui(e,t,n){return{width:Math.max(1,Math.floor(e/n)),height:Math.max(1,Math.floor(t/n))}}function di(e,t,n){let r=1/n;return{width:Math.max(1,Math.floor(e*r)),height:Math.max(1,Math.floor(t*r))}}function W(e){return li[e]}var ea=L(F,r,I,`
fn rn16(v : vec4f) -> vec4f {
    let c = clamp(v, vec4f(-65504.0), vec4f(65504.0));
    let u = bitcast<vec4u>(c);
    let a = u & vec4u(0x7fffffffu);
    let normal = bitcast<vec4f>((u & vec4u(0x80000000u)) | ((a + vec4u(0xfffu) + ((a >> vec4u(13u)) & vec4u(1u))) & vec4u(0xffffe000u)));
    let tiny = round(c * 16777216.0) * (1.0 / 16777216.0);
    return select(select(normal, tiny, a < vec4u(0x38800000u)), c, a >= vec4u(0x7f800000u));
}
`,`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var dilatedMotion : texture_2d<f32>;
@group(0) @binding(3) var masks : texture_2d<f32>;
@group(0) @binding(4) var historyIn : texture_2d<f32>;
@group(0) @binding(5) var linearSampler : sampler;
@group(0) @binding(6) var historyOut : texture_storage_2d<rgba16float, write>;
@group(0) @binding(7) var locksIn : texture_2d<f32>;
@group(0) @binding(8) var locksOut : texture_storage_2d<rgba16float, write>;
@group(0) @binding(9) var exposureTex : texture_2d<f32>;
@group(0) @binding(10) var reactiveMask : texture_2d<f32>;
@group(0) @binding(11) var exposurePrevTex : texture_2d<f32>;
@group(0) @binding(12) var shadingChangeTex : texture_2d<f32>;

const PI : f32 = 3.14159265358979;
// How hard a fully-reactive pixel snaps to the current frame in the blend.
const REACTIVE_STRENGTH : f32 = 0.9;
// Variance-clip gamma: how many standard deviations of the current
// neighborhood the history may stray before being clipped.
const CLIP_GAMMA : f32 = 1.0;

//* Luminance-stability lock tuning (FSR2/3's thin-feature protection).
// A "lock" marks a stable sub-pixel luminance outlier (a wire, a fence
// picket) and shields it from the variance clip that would otherwise drag its
// bright/dark history toward the darker/brighter neighborhood — the exact
// cause of thin features dimming and shimmering under motion.
const LOCK_DECAY : f32 = 0.08;         // lifetime lost per frame when no feature present
const LOCK_GROW : f32 = 0.5;           // lifetime gained per frame while a feature is present
const LOCK_CONTRAST_LO : f32 = 0.02;   // YCoCg-Y contrast to start treating a pixel as a thin feature
const LOCK_CONTRAST_HI : f32 = 0.12;
const LOCK_PEAK_LO : f32 = 0.6;        // how many neighborhood std-devs marks an outlier
const LOCK_PEAK_HI : f32 = 2.0;
const LOCK_CLAMP_RELAX : f32 = 12.0;   // how much a full lock widens the variance AABB
const LOCK_HISTORY_BOOST : f32 = 0.7;  // how much a full lock favors history in the blend

//* Still-scene convergence relax.
// The variance AABB is built from ONE jitter phase's 3×3 taps, so on
// high-frequency content (sub-texel grid lines, moiré regions) the CONVERGED
// supersampled mean falls outside some phases' boxes — and because the blend
// stores the clipped history back, the buffer is re-snapped to each phase's
// box forever: the still image never stops churning no matter how small alpha
// gets (measured on Q1: disabling the clip drops the same-phase frame diff
// from 0.18 to 0.005). Where rectification has nothing legitimate to catch —
// no motion, converged history, no disocclusion/shading-change/reactivity —
// widen the box so the converged mean survives; any of those signals returns
// the pixel to full rectification. This is the locks mechanism generalized
// (softly, ×9 vs the locks' ×13) from thin features to everywhere.
// Q1-measured (consecutive / same-phase diff): no relax 0.116/0.038 at ×4,
// 0.112/0.018 at ×8, rectification fully off 0.109/0.005.
const STILL_CLAMP_RELAX : f32 = 8.0;   // box widening at full stillness + convergence
const STILL_MOTION_LO : f32 = 0.05;    // render-texel motion where the relax starts fading
const STILL_MOTION_HI : f32 = 0.5;     // ...and where it is fully off

//* Shading-change aging (FSR2/3's "luminance instability").
// The detection itself lives in the dedicated signed-difference pyramid pass
// (shadingChange.ts) — a coarse-mip signal that fires on coherent regional luma
// changes and cancels alias flicker. Where it fires, history is aged so the
// surface re-converges to its new shading instead of ghosting the old.
const SHADING_AGE : f32 = 0.75;        // max fraction of accumulation dropped on a full change

// Lanczos2 kernel (the same window FSR2 uses for its upsample taps).
fn lanczos2(x : f32) -> f32 {
    let ax = abs(x);
    if (ax < 1.0e-4) { return 1.0; }
    if (ax >= 2.0) { return 0.0; }
    let px = PI * ax;
    return 2.0 * sin(px) * sin(px * 0.5) / (px * px);
}

// Catmull-Rom history sampling via 5 bilinear fetches (Jimenez SIGGRAPH'16).
// Bicubic keeps reprojected history crisp where bilinear would smear it.
fn sampleHistoryCatmullRom(uv : vec2f) -> vec4f {
    let samplePos = uv * C.displaySize;
    let texPos1 = floor(samplePos - 0.5) + 0.5;
    let f = samplePos - texPos1;

    let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
    let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
    let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
    let w3 = f * f * (-0.5 + 0.5 * f);
    let w12 = w1 + w2;
    let offset12 = w2 / w12;

    let texPos0 = (texPos1 - 1.0) * C.displaySizeInv;
    let texPos3 = (texPos1 + 2.0) * C.displaySizeInv;
    let texPos12 = (texPos1 + offset12) * C.displaySizeInv;

    var result =
        textureSampleLevel(historyIn, linearSampler, vec2f(texPos0.x, texPos12.y), 0.0) * (w0.x * w12.y) +
        textureSampleLevel(historyIn, linearSampler, vec2f(texPos12.x, texPos0.y), 0.0) * (w12.x * w0.y) +
        textureSampleLevel(historyIn, linearSampler, texPos12, 0.0) * (w12.x * w12.y) +
        textureSampleLevel(historyIn, linearSampler, vec2f(texPos3.x, texPos12.y), 0.0) * (w3.x * w12.y) +
        textureSampleLevel(historyIn, linearSampler, vec2f(texPos12.x, texPos3.y), 0.0) * (w12.x * w3.y);
    // Corner taps are dropped, so renormalize by the weight actually used.
    let wSum = w0.x * w12.y + w12.x * w0.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
    result = result / wSum;

    //* De-ring (issue #118)
    // The negative lobes overshoot next to a bright texel. Near 1 in tonemap
    // space (an HDR highlight lifted by pre-exposure) a few percent over hits
    // tonemapInvert's 0.999 cap and decodes to ~1000 / exposure. The variance
    // clip does not catch it: on a skewed 3x3 (a few bright taps) mean + sigma
    // lies above the brightest tap, so the box itself reaches past 1. Bound the
    // colour by the 2x2 texels the sample sits between (the Catmull-Rom
    // interpolation interval). The five bilinear taps would bound it for free,
    // but they are blurrier than the texels and cost 0.1–0.3 dB in motion plus
    // +1.3 % warp error (bench/docs/NEXT-STEPS.md §21); these four loads hit
    // the cache lines the taps just read. The age (.a) keeps its unclamped
    // resample: it is never tonemapped, and its exact reprojection is measured.
    let texel = vec2i(texPos1 - 0.5);
    let texelMax = vec2i(C.displaySize) - 1;
    let t00 = textureLoad(historyIn, clamp(texel, vec2i(0), texelMax), 0).rgb;
    let t10 = textureLoad(historyIn, clamp(texel + vec2i(1, 0), vec2i(0), texelMax), 0).rgb;
    let t01 = textureLoad(historyIn, clamp(texel + vec2i(0, 1), vec2i(0), texelMax), 0).rgb;
    let t11 = textureLoad(historyIn, clamp(texel + vec2i(1, 1), vec2i(0), texelMax), 0).rgb;
    let texelLo = min(min(t00, t10), min(t01, t11));
    let texelHi = max(max(t00, t10), max(t01, t11));
    return vec4f(clamp(result.rgb, texelLo, texelHi), max(result.a, 0.0));
}

// Clips a color toward the AABB center (Playdead's variance clipping) —
// gentler than a hard clamp, no hue snapping at box corners.
// The epsilon sits on the extents too (Playdead's form): an axis with zero
// extent AND zero offset must not constrain the clip. Without it a perfectly
// achromatic 3×3 (Co/Cg variance exactly 0 — black backgrounds, empty canvas,
// greyscale content) gave t = 0/1e-6 = 0 on the chroma axes, snapping history
// to the box mean every frame however wide the luma box was: no accumulation
// at all there, just the current frame's 3×3 average (issue #51).
fn clipToAABB(center : vec3f, extents : vec3f, color : vec3f) -> vec3f {
    let dir = color - center;
    let scale = (extents + 1.0e-6) / max(abs(dir), vec3f(1.0e-6));
    let t = min(1.0, min(scale.x, min(scale.y, scale.z)));
    return center + dir * t;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }

    let uv = (vec2f(gid.xy) + 0.5) * C.displaySizeInv;
    let renderCoord = clamp(vec2i(uv * C.renderSize), vec2i(0), vec2i(C.renderSize) - 1);
    let motion = textureLoad(dilatedMotion, renderCoord, 0).xy;
    let disocclusion = textureLoad(masks, renderCoord, 0).r;
    // Pre-exposure for this frame (auto or manual) — divided back out at output.
    // .b carries the app's host pre-exposure (1.0 when none is supplied).
    let frameInfo = textureLoad(exposureTex, vec2i(0), 0);
    let exposure = max(frameInfo.r, 1.0e-4);
    // Reactive mask: pixels the caller flags (particles, transparents) should
    // lean on the current frame instead of ghosting through history.
    var reactivity = 0.0;
    if (hasFlag(FLAG_REACTIVE)) {
        let rdim = vec2i(textureDimensions(reactiveMask));
        reactivity = clamp(textureLoad(reactiveMask, clamp(renderCoord, vec2i(0), rdim - 1), 0).r, 0.0, 1.0);
    }

    //* Current Frame Upsample (jitter-aware Lanczos2)
    // srcPos is the display pixel in render texel-index space, shifted by
    // the jitter so distances are measured to where samples actually landed.
    let srcPos = uv * C.renderSize - 0.5 - C.jitter;
    let baseTexel = vec2i(round(srcPos));
    let maxCoord = vec2i(C.renderSize) - 1;

    var colorSum = vec3f(0.0);
    var alphaSum = 0.0;
    var weightSum = 0.0;
    var m1 = vec3f(0.0); // YCoCg first moment
    var m2 = vec3f(0.0); // YCoCg second moment
    var boxMin = vec3f(1.0e5);
    var boxMax = vec3f(-1.0e5);
    var alphaMin = 1.0e5;
    var alphaMax = -1.0e5;

    for (var y = -1; y <= 1; y++) {
        for (var x = -1; x <= 1; x++) {
            let coord = clamp(baseTexel + vec2i(x, y), vec2i(0), maxCoord);
            let d = srcPos - vec2f(coord);
            let w = lanczos2(d.x) * lanczos2(d.y);
            let src = textureLoad(inputColor, coord, 0);
            let c = tonemapInvertible(src.rgb * exposure);
            colorSum += c * w;
            // Alpha takes the same weights but none of the conditioning — it is
            // already bounded, and tonemapping a coverage value is meaningless.
            alphaSum += src.a * w;
            weightSum += w;

            let ycc = rgbToYCoCg(c);
            m1 += ycc;
            m2 += ycc * ycc;
            boxMin = min(boxMin, ycc);
            boxMax = max(boxMax, ycc);
            alphaMin = min(alphaMin, src.a);
            alphaMax = max(alphaMax, src.a);
        }
    }

    // Lanczos lobes go negative — dering by clamping into the local box.
    var current = yCoCgToRgb(clamp(
        rgbToYCoCg(colorSum / max(weightSum, 1.0e-4)),
        boxMin, boxMax,
    ));
    let currentAlpha = clamp(alphaSum / max(weightSum, 1.0e-4), alphaMin, alphaMax);

    // Confidence in the current sample: 1 when a jittered sample landed on
    // this display pixel, lower when we're interpolating between samples.
    let sampleDist = length(srcPos - vec2f(baseTexel));
    let confidence = clamp(1.0 - sampleDist, 0.25, 1.0);

    //* History Reprojection
    let prevUV = uv - motion;
    let offscreen = any(prevUV < vec2f(0.0)) || any(prevUV > vec2f(1.0));

    // Reset: the CPU flag, or the exposure pass's resolved reset (.a), which
    // folds in the app's GPU reset signal (a cut detector) without a readback.
    if (hasFlag(FLAG_RESET) || frameInfo.a > 0.5 || offscreen) {
        textureStore(historyOut, gid.xy, rn16(vec4f(current, 1.0 / C.maxAccumulation)));
        textureStore(locksOut, gid.xy, rn16(vec4f(0.0, 0.0, 0.0, currentAlpha)));
        return;
    }

    var history = sampleHistoryCatmullRom(prevUV);

    //* History Exposure Delta (FSR3's DeltaPreExposure)
    // If the app changed the pre-exposure baked into its render since last
    // frame, the reprojected history is in the old brightness domain and would
    // read as a full-screen shading change — ratio-correct it in linear space.
    // Without a preExposureTexture input both texels publish 1.0 and this is
    // skipped, leaving the pass bit-identical.
    // A fixed or app-supplied CONDITIONING exposure is corrected the same way
    // (issue #99): history was encoded under last frame's value (.r), and an
    // app can step it in one frame, which decoded as a 15–160 % brightness pop
    // that took 50+ frames to fade. Auto-exposure is deliberately left
    // uncorrected: it tracks the scene's own brightness, so decoding old
    // history at the new exposure moves it toward the new lighting, and
    // correcting it measured 55 % more drift lag (bench/docs/NEXT-STEPS.md §23).
    let framePrev = textureLoad(exposurePrevTex, vec2i(0), 0);
    var historyRatio = 1.0;
    if (framePrev.b > 1.0e-4 && frameInfo.b > 1.0e-4) { historyRatio = frameInfo.b / framePrev.b; }
    if ((!hasFlag(FLAG_AUTO_EXPOSURE) || hasFlag(FLAG_EXTERNAL_EXPOSURE)) && framePrev.r > 1.0e-4) {
        historyRatio = historyRatio * (exposure / framePrev.r);
    }
    if (abs(historyRatio - 1.0) > 1.0e-3) {
        history = vec4f(tonemapInvertible(tonemapInvert(history.rgb) * historyRatio), history.a);
    }

    var sampleCount = history.a * C.maxAccumulation;

    //* Neighborhood Statistics (YCoCg)
    let mean = m1 / 9.0;
    let variance = max(m2 / 9.0 - mean * mean, vec3f(0.0));
    let curY = rgbToYCoCg(current).x;
    let contrast = boxMax.x - boxMin.x;

    //* Shading Change (from the signed-difference pyramid pass)
    // Half-render-resolution response in [0,1]; a zero dummy is bound when the
    // detector is disabled.
    var shadingChange = 0.0;
    if (hasFlag(FLAG_SHADING_CHANGE)) {
        let scDim = vec2i(textureDimensions(shadingChangeTex));
        let scCoord = clamp(renderCoord / 2, vec2i(0), scDim - 1);
        shadingChange = clamp(textureLoad(shadingChangeTex, scCoord, 0).r, 0.0, 1.0);
    }

    //* Luminance-Stability Lock
    // Detect a thin feature (a luminance outlier vs the neighborhood) that is
    // temporally stable, and grow a lock on it; the lock then shields the
    // feature from rectification below. Locks reproject through motion just
    // like the color history.
    //
    // The fetch is hoisted out of the branch because the alpha history shares
    // it (locks .a); with locks on — the default — that costs nothing new.
    let lockPrev = textureSampleLevel(locksIn, linearSampler, prevUV, 0.0);
    var lockLife = 0.0;
    var lockedLuma = curY;
    if (hasFlag(FLAG_LOCKS)) {
        // Thin feature = a luminance outlier vs its neighborhood with real
        // local contrast. Creation does NOT require frame-to-frame stability
        // (thin features alias under motion); instability is what breaks it.
        let peakiness = abs(curY - mean.x) / max(sqrt(variance.x), 1.0e-3);
        let featureStrength =
            smoothstep(LOCK_PEAK_LO, LOCK_PEAK_HI, peakiness) *
            smoothstep(LOCK_CONTRAST_LO, LOCK_CONTRAST_HI, contrast);

        lockedLuma = select(lockPrev.g, curY, lockPrev.r < 0.05);
        // Grow the lock while a feature is present, decay it otherwise.
        lockLife = lockPrev.r + select(-LOCK_DECAY, LOCK_GROW * featureStrength, featureStrength > 0.1);
        // Break on disocclusion or a shading change measured against the lock's
        // OWN tracked luma — not the neighborhood-mean detector, which on a thin
        // bright feature always disagrees with the (background-dominated) mean
        // and would break every lock. The mean-based detector only ages
        // non-locked history below.
        let lockShading = smoothstep(max(contrast, 1.0e-3), max(contrast, 1.0e-3) * 2.0, abs(curY - lockedLuma));
        lockLife = clamp(lockLife * (1.0 - disocclusion) * (1.0 - lockShading), 0.0, 1.0);
        // Reactive pixels (particles/transparents) are not stable thin features
        // to protect — don't let them form locks.
        lockLife = lockLife * (1.0 - reactivity);
    }

    //* History Rectification
    // Variance AABB of the current neighborhood in YCoCg; clip history into
    // it so shading changes cannot ghost. A lock widens the box so a protected
    // thin feature keeps its accumulated value instead of being pulled toward
    // the (darker/brighter) neighborhood mean.
    let motionTexels = length(motion * C.renderSize);
    let stillRelax = STILL_CLAMP_RELAX *
        (1.0 - smoothstep(STILL_MOTION_LO, STILL_MOTION_HI, motionTexels)) *
        clamp(sampleCount / C.maxAccumulation, 0.0, 1.0) *
        (1.0 - disocclusion) * (1.0 - shadingChange) * (1.0 - reactivity);
    let extents = sqrt(variance) * CLIP_GAMMA *
        (1.0 + lockLife * LOCK_CLAMP_RELAX + stillRelax);
    let historyYcc = rgbToYCoCg(history.rgb);
    let clippedYcc = clipToAABB(mean, extents, historyYcc);
    let rectifiedHistory = yCoCgToRgb(clippedYcc);

    // Disocclusion discards history outright. Deliberately NO aging by clip
    // magnitude (an earlier form aged by clipAmount): the neighborhood box is
    // built from the current jitter phase's taps, so at any contrasty edge the
    // CONVERGED history sits outside some phases' boxes and a clip-driven age
    // makes convergence unreachable — sample count saturates at a low
    // equilibrium and the still-scene output shimmers forever (consumer
    // report 3's rolling accumulation age). Stale shading is already handled
    // by the clip itself plus the shading-change detector's SHADING_AGE path;
    // this matches FSR2, which never ages history on rectification strength.
    sampleCount *= (1.0 - disocclusion);
    // A detected shading change ages history so the new shading converges fast;
    // a lock protects its thin feature from this (aliasing there is not a change).
    sampleCount *= (1.0 - SHADING_AGE * shadingChange * (1.0 - lockLife));
    // Reactive pixels keep almost no history so fast transparent motion doesn't
    // smear a trail behind it.
    sampleCount *= (1.0 - REACTIVE_STRENGTH * reactivity);

    //* Blend — locked features lean on the accumulated history so sub-pixel
    //* detail persists under motion instead of dimming.
    let newCount = min(sampleCount + 1.0, C.maxAccumulation);
    let baseAlpha = clamp(confidence / newCount, 1.0 / C.maxAccumulation, 1.0);
    var alpha = max(baseAlpha * (1.0 - LOCK_HISTORY_BOOST * lockLife), 1.0 / (C.maxAccumulation * 2.0));
    // Snap reactive pixels toward the current frame regardless of accumulation.
    alpha = mix(alpha, 1.0, REACTIVE_STRENGTH * reactivity);
    let result = mix(rectifiedHistory, current, alpha);

    //* Alpha Resolve
    // Alpha gets the color blend weight, so a coverage edge converges on the
    // same schedule as the color it belongs to. Its rectification is the local
    // 3x3 alpha range rather than a variance AABB: at a coverage edge the
    // jittered taps span the whole 0..1 range, so history passes untouched and
    // accumulates; on a flat region the range collapses and stale alpha cannot
    // ghost.
    // Still-scene relax, as for color: a feature thinner than a render texel
    // leaves some jitter phases with an all-0 (or all-1) 3x3, which would
    // re-snap the converged coverage every cycle. Where the color box is
    // widened because rectification has nothing legitimate to catch (still,
    // converged, no disocclusion / shading change / reactivity), the alpha
    // history passes unclamped; any of those signals restores the clamp.
    // The max() keeps this defined when the relax is tuned to 0 (stillRelax
    // is then 0 too, so the clamp stays hard); for any positive constant it
    // folds to the constant itself.
    let alphaRelax = stillRelax / max(STILL_CLAMP_RELAX, 1.0e-6);
    let rectifiedAlpha = mix(clamp(lockPrev.a, alphaMin, alphaMax), lockPrev.a, alphaRelax);
    let resultAlpha = clamp(mix(rectifiedAlpha, currentAlpha, alpha), 0.0, 1.0);

    textureStore(historyOut, gid.xy, rn16(vec4f(result, newCount / C.maxAccumulation)));
    // b = shading-change factor (for the debug view); a = resolved alpha.
    textureStore(locksOut, gid.xy, rn16(vec4f(lockLife, lockedLuma, shadingChange, resultAlpha)));
}
`),ta=L(F,I,`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var linearSampler : sampler;
@group(0) @binding(3) var exposureTex : texture_2d<f32>;
@group(0) @binding(4) var outputColor : texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var alphaSource : texture_2d<f32>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }

    let uv = (vec2f(gid.xy) + 0.5) * C.displaySizeInv;
    var c = textureSampleLevel(inputColor, linearSampler, uv, 0.0).rgb;

    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the pre-exposure the accumulate pass baked in before tonemapping.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        c = tonemapInvert(c) / exposure;
    }

    let a = textureSampleLevel(alphaSource, linearSampler, uv, 0.0).a;
    textureStore(outputColor, gid.xy, vec4f(c, a));
}
`),na=L(F,r,`
@group(0) @binding(1) var dilatedMotion : texture_2d<f32>;
@group(0) @binding(2) var masks : texture_2d<f32>;
@group(0) @binding(3) var dilatedDepth : texture_2d<f32>;
@group(0) @binding(4) var historyIn : texture_2d<f32>;
@group(0) @binding(5) var locksIn : texture_2d<f32>;
@group(0) @binding(6) var exposureTex : texture_2d<f32>;
@group(0) @binding(7) var inputColor : texture_2d<f32>;
@group(0) @binding(8) var reactiveMask : texture_2d<f32>;
@group(0) @binding(9) var outputColor : texture_storage_2d<rgba16float, write>;

// Simple HSV-ish direction coloring for motion vectors.
fn motionToColor(m : vec2f) -> vec3f {
    // sqrt response so slow sub-pixel motion is still visible without the
    // fast-motion end saturating instantly (linear scaling reads as "black").
    let mag = clamp(sqrt(length(m) * 8.0), 0.0, 1.0);
    let dir = normalize(select(m, vec2f(1.0, 0.0), length(m) < 1.0e-6));
    return vec3f(0.5 + 0.5 * dir.x * mag, 0.5 + 0.5 * dir.y * mag, mag);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }

    let uv = (vec2f(gid.xy) + 0.5) * C.displaySizeInv;
    let renderCoord = clamp(vec2i(uv * C.renderSize), vec2i(0), vec2i(C.renderSize) - 1);

    var c = vec3f(0.0);
    switch (C.debugMode) {
        case 1u: { // Motion vectors
            c = motionToColor(textureLoad(dilatedMotion, renderCoord, 0).xy);
        }
        case 2u: { // Disocclusion mask
            c = vec3f(textureLoad(masks, renderCoord, 0).r);
        }
        case 3u: { // Linear depth, log-scaled into visible range
            let d = textureLoad(dilatedDepth, renderCoord, 0).r;
            c = vec3f(clamp(log2(1.0 + d) / 8.0, 0.0, 1.0));
        }
        case 4u: { // Accumulation age
            c = vec3f(textureLoad(historyIn, vec2i(gid.xy), 0).a);
        }
        case 5u: { // Luminance-stability locks (r = lifetime)
            c = vec3f(textureLoad(locksIn, vec2i(gid.xy), 0).r);
        }
        case 6u: { // Auto-exposed scene luminance — should read near mid-grey
            let exposure = textureLoad(exposureTex, vec2i(0), 0).r;
            let l = luma(textureLoad(inputColor, renderCoord, 0).rgb) * exposure;
            c = vec3f(clamp(l, 0.0, 1.0));
        }
        case 7u: { // Shading-change factor (packed into locks.b by accumulate)
            c = vec3f(textureLoad(locksIn, vec2i(gid.xy), 0).b);
        }
        case 8u: { // Reactive mask
            let rdim = vec2i(textureDimensions(reactiveMask));
            c = vec3f(textureLoad(reactiveMask, clamp(renderCoord, vec2i(0), rdim - 1), 0).r);
        }
        default: {}
    }

    textureStore(outputColor, gid.xy, vec4f(c, 1.0));
}
`),ra=L(F,`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var outputColor : texture_storage_2d<rgba16float, write>;

// Loads a render-resolution texel in the caller's color domain, alpha included.
fn easuLoad(p : vec2i) -> vec4f {
    let clamped = clamp(p, vec2i(0), vec2i(C.renderSize) - 1);
    return textureLoad(inputColor, clamped, 0);
}

// EASU operates on a green-weighted luma: L = 0.5*R + G + 0.5*B.
fn easuLuma(c : vec4f) -> f32 {
    return 0.5 * c.r + c.g + 0.5 * c.b;
}

// Gradient analysis for one of the 4 nearest texels ('c' center of a +
// pattern: a above, b left, d right, e below). Accumulates the bilinearly
// weighted edge direction and edge strength (FsrEasuSetF).
fn easuSet(
    dir : ptr<function, vec2f>, len : ptr<function, f32>,
    w : f32,
    lA : f32, lB : f32, lC : f32, lD : f32, lE : f32,
) {
    //* Horizontal Gradient
    let dc = lD - lC;
    let cb = lC - lB;
    var lenX = max(abs(dc), abs(cb));
    lenX = 1.0 / max(lenX, 1.0e-5);
    let dirX = lD - lB;
    (*dir).x += dirX * w;
    lenX = clamp(abs(dirX) * lenX, 0.0, 1.0);
    lenX *= lenX;
    *len += lenX * w;

    //* Vertical Gradient
    let ec = lE - lC;
    let ca = lC - lA;
    var lenY = max(abs(ec), abs(ca));
    lenY = 1.0 / max(lenY, 1.0e-5);
    let dirY = lE - lA;
    (*dir).y += dirY * w;
    lenY = clamp(abs(dirY) * lenY, 0.0, 1.0);
    lenY *= lenY;
    *len += lenY * w;
}

// One kernel tap: rotate the offset into edge space, apply anisotropy, then
// evaluate the polynomial Lanczos2 approximation (FsrEasuTapF).
fn easuTap(
    aC : ptr<function, vec4f>, aW : ptr<function, f32>,
    off : vec2f, dir : vec2f, len : vec2f, lob : f32, clp : f32, c : vec4f,
) {
    var v = vec2f(
        off.x * dir.x + off.y * dir.y,
        off.x * (-dir.y) + off.y * dir.x,
    );
    v *= len;
    var d2 = dot(v, v);
    d2 = min(d2, clp);
    // (25/16 * (2/5 x² - 1)² - 9/16) * (lob x² - 1)²  — base * window
    var wB = (2.0 / 5.0) * d2 - 1.0;
    var wA = lob * d2 - 1.0;
    wB *= wB;
    wA *= wA;
    wB = (25.0 / 16.0) * wB - (25.0 / 16.0 - 1.0);
    let w = wB * wA;
    *aC += c * w;
    *aW += w;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }

    //* Source Position
    // Map the output pixel into render-texture space and split into the
    // integer base + sub-texel offset used for kernel/gradient weights.
    var pp = (vec2f(gid.xy) + 0.5) * C.renderSize * C.displaySizeInv - 0.5;
    let fp = floor(pp);
    pp -= fp;
    let ip = vec2i(fp);

    //* 12-Tap Footprint
    //    b c
    //  e f g h
    //  i j k l
    //    n o
    let cB = easuLoad(ip + vec2i(0, -1));
    let cC = easuLoad(ip + vec2i(1, -1));
    let cE = easuLoad(ip + vec2i(-1, 0));
    let cF = easuLoad(ip + vec2i(0, 0));
    let cG = easuLoad(ip + vec2i(1, 0));
    let cH = easuLoad(ip + vec2i(2, 0));
    let cI = easuLoad(ip + vec2i(-1, 1));
    let cJ = easuLoad(ip + vec2i(0, 1));
    let cK = easuLoad(ip + vec2i(1, 1));
    let cL = easuLoad(ip + vec2i(2, 1));
    let cN = easuLoad(ip + vec2i(0, 2));
    let cO = easuLoad(ip + vec2i(1, 2));

    let lB = easuLuma(cB); let lC = easuLuma(cC);
    let lE = easuLuma(cE); let lF = easuLuma(cF);
    let lG = easuLuma(cG); let lH = easuLuma(cH);
    let lI = easuLuma(cI); let lJ = easuLuma(cJ);
    let lK = easuLuma(cK); let lL = easuLuma(cL);
    let lN = easuLuma(cN); let lO = easuLuma(cO);

    //* Edge Analysis
    // Bilinear blend of the gradient analysis at the 4 nearest texels
    // (f, g, j, k), weighted by the sub-texel position.
    var dir = vec2f(0.0);
    var len = 0.0;
    easuSet(&dir, &len, (1.0 - pp.x) * (1.0 - pp.y), lB, lE, lF, lG, lJ);
    easuSet(&dir, &len, pp.x * (1.0 - pp.y), lC, lF, lG, lH, lK);
    easuSet(&dir, &len, (1.0 - pp.x) * pp.y, lF, lI, lJ, lK, lN);
    easuSet(&dir, &len, pp.x * pp.y, lG, lJ, lK, lL, lO);

    //* Kernel Shaping
    // Normalize the direction; degenerate (flat) regions fall back to axis
    // aligned with zero edge strength.
    let dir2 = dir * dir;
    var dirR = dir2.x + dir2.y;
    let zro = dirR < (1.0 / 32768.0);
    dirR = inverseSqrt(max(dirR, 1.0e-12));
    dirR = select(dirR, 1.0, zro);
    dir.x = select(dir.x, 1.0, zro);
    dir *= dirR;
    // Edge strength from {0..2} to {0..1}, shaped with a square.
    len = len * 0.5;
    len *= len;
    // Stretch the kernel along the edge: 1.0 axis-aligned up to sqrt(2)
    // on diagonals, and contract it across the edge.
    let stretch = (dir.x * dir.x + dir.y * dir.y) / max(abs(dir.x), abs(dir.y));
    let len2 = vec2f(1.0 + (stretch - 1.0) * len, 1.0 - 0.5 * len);
    // Negative lobe strength and window clipping point.
    let lob = 0.5 + ((1.0 / 4.0 - 0.04) - 0.5) * len;
    let clp = 1.0 / lob;

    //* Accumulation
    // Dering clamp uses the 4 nearest texels only.
    let min4 = min(min(cF, cG), min(cJ, cK));
    let max4 = max(max(cF, cG), max(cJ, cK));
    var aC = vec4f(0.0);
    var aW = 0.0;
    easuTap(&aC, &aW, vec2f(0.0, -1.0) - pp, dir, len2, lob, clp, cB);
    easuTap(&aC, &aW, vec2f(1.0, -1.0) - pp, dir, len2, lob, clp, cC);
    easuTap(&aC, &aW, vec2f(-1.0, 0.0) - pp, dir, len2, lob, clp, cE);
    easuTap(&aC, &aW, vec2f(0.0, 0.0) - pp, dir, len2, lob, clp, cF);
    easuTap(&aC, &aW, vec2f(1.0, 0.0) - pp, dir, len2, lob, clp, cG);
    easuTap(&aC, &aW, vec2f(2.0, 0.0) - pp, dir, len2, lob, clp, cH);
    easuTap(&aC, &aW, vec2f(-1.0, 1.0) - pp, dir, len2, lob, clp, cI);
    easuTap(&aC, &aW, vec2f(0.0, 1.0) - pp, dir, len2, lob, clp, cJ);
    easuTap(&aC, &aW, vec2f(1.0, 1.0) - pp, dir, len2, lob, clp, cK);
    easuTap(&aC, &aW, vec2f(2.0, 1.0) - pp, dir, len2, lob, clp, cL);
    easuTap(&aC, &aW, vec2f(0.0, 2.0) - pp, dir, len2, lob, clp, cN);
    easuTap(&aC, &aW, vec2f(1.0, 2.0) - pp, dir, len2, lob, clp, cO);

    let pix = min(max4, max(min4, aC / aW));
    textureStore(outputColor, gid.xy, pix);
}
`),ia=L(F,`
@group(0) @binding(1) var opaqueColor : texture_2d<f32>;
@group(0) @binding(2) var finalColor : texture_2d<f32>;
@group(0) @binding(3) var reactiveOut : texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(4) var incomingReactive : texture_2d<f32>;

// Below this per-channel difference the pixel is treated as unchanged (opaque);
// above it, scaled up to a cap so a faint transparent still reacts meaningfully.
const REACTIVE_THRESHOLD : f32 = 0.04;
const REACTIVE_SCALE : f32 = 2.0;
const REACTIVE_MAX : f32 = 0.9;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.renderSize)) { return; }
    let p = vec2i(gid.xy);
    let o = textureLoad(opaqueColor, p, 0).rgb;
    let f = textureLoad(finalColor, p, 0).rgb;
    let d = abs(f - o);
    let diff = max(d.r, max(d.g, d.b));
    let generated = clamp((diff - REACTIVE_THRESHOLD) * REACTIVE_SCALE, 0.0, REACTIVE_MAX);
    // Merge, don't overwrite: the strongest reactivity claim wins. The dummy
    // is 1×1 — clamp the load so any render-res incoming mask reads per-texel
    // while the dummy reads its lone zero everywhere.
    let incomingSize = vec2i(textureDimensions(incomingReactive));
    let incoming = textureLoad(incomingReactive, min(p, incomingSize - 1), 0).r;
    let reactive = max(generated, clamp(incoming, 0.0, 1.0));
    textureStore(reactiveOut, p, vec4f(reactive, 0.0, 0.0, 1.0));
}
`);function G(e,t=!1){return L(F,I,`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var exposureTex : texture_2d<f32>;
@group(0) @binding(3) var outputColor : texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var alphaSource : texture_2d<f32>;

// Maximum sharpening lobe magnitude — set so a single tap cannot exceed the
// local contrast ring (0.25 - 1/16 in the reference).
const RCAS_LIMIT : f32 = 0.25 - (1.0 / 16.0);
${t?`
// Loads a display-resolution texel as-is: conditioned tonemap-space history on
// the temporal path, the caller's linear domain on the spatial path (main
// conditions those taps itself).
fn rcasLoad(p : vec2i) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    return textureLoad(inputColor, clamped, 0).rgb;
}`:`
// Loads a display-resolution texel in the caller's linear/HDR domain.
fn rcasLoad(p : vec2i) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    let c = textureLoad(inputColor, clamped, 0).rgb;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the pre-exposure the accumulate pass baked in before tonemapping.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        return tonemapInvert(c) / exposure;
    }
    return c;
}`}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.displaySize)) { return; }
    let sp = vec2i(gid.xy);

    //* Cross Neighborhood
    //   b
    // d e f
    //   h
${t?`    let bIn = rcasLoad(sp + vec2i(0, -1));
    let dIn = rcasLoad(sp + vec2i(-1, 0));
    let eIn = rcasLoad(sp);
    let fIn = rcasLoad(sp + vec2i(1, 0));
    let hIn = rcasLoad(sp + vec2i(0, 1));
    // The limiter below assumes [0,1]. Accumulate history already arrives
    // conditioned; the spatial path's linear/HDR taps get the same invertible
    // tonemap here, so both paths sharpen in one bounded space. A uniform
    // branch, not select(), so the temporal path pays nothing for it.
    var b = bIn;
    var d = dIn;
    var e = eIn;
    var f = fIn;
    var h = hIn;
    if (!hasFlag(FLAG_INPUT_REINHARD)) {
        b = tonemapInvertible(bIn);
        d = tonemapInvertible(dIn);
        e = tonemapInvertible(eIn);
        f = tonemapInvertible(fIn);
        h = tonemapInvertible(hIn);
    }`:`    let b = rcasLoad(sp + vec2i(0, -1));
    let d = rcasLoad(sp + vec2i(-1, 0));
    let e = rcasLoad(sp);
    let f = rcasLoad(sp + vec2i(1, 0));
    let h = rcasLoad(sp + vec2i(0, 1));`}
${e?`
    // FSR's inexpensive luma is scaled by two; the scale cancels in ratios.
    let bL = 0.5 * b.r + b.g + 0.5 * b.b;
    let dL = 0.5 * d.r + d.g + 0.5 * d.b;
    let eL = 0.5 * e.r + e.g + 0.5 * e.b;
    let fL = 0.5 * f.r + f.g + 0.5 * f.b;
    let hL = 0.5 * h.r + h.g + 0.5 * h.b;
`:``}

    //* Sharpening Lobe
    // Min/max ring per channel bounds how strong the negative lobe may be
    // before the output would exceed local contrast.
    let mn4 = min(min(b, d), min(f, h));
    let mx4 = max(max(b, d), max(f, h));
${e?`
    let lowerLimiterMultiplier = clamp(
        eL / min(min(bL, dL), min(fL, hL)),
        0.0,
        1.0
    );
`:``}
    let hitMin = mn4 / (4.0 * mx4)${e?` * lowerLimiterMultiplier`:``};
    let hitMax = (vec3f(1.0) - mx4) / (4.0 * mn4 - 4.0);
    let lobeRGB = max(-hitMin, hitMax);
    // C.sharpness 1 -> 0 attenuation stops (sharpest), 0 -> 2 stops.
    let peak = exp2(-2.0 * (1.0 - C.sharpness));
    var lobe = max(-RCAS_LIMIT, min(max(lobeRGB.r, max(lobeRGB.g, lobeRGB.b)), 0.0)) * peak;

    //* Denoise (FSR1's FSR_RCAS_DENOISE)
    // A lone luma outlier vs its cross-neighborhood, normalized by the local
    // range, reads as noise; attenuate the lobe there (up to 50%) so RCAS
    // doesn't amplify grain from noisy inputs (e.g. reduced-res SSR/GI).
    if (hasFlag(FLAG_RCAS_DENOISE)) {
${e?`
        let mn = min(min(min(bL, dL), eL), min(fL, hL));
        let mx = max(max(max(bL, dL), eL), max(fL, hL));
        var nz = 0.25 * (bL + dL + fL + hL) - eL;
        nz = clamp(abs(nz) / max(mx - mn, 1.0e-4), 0.0, 1.0);
        lobe *= 1.0 - 0.5 * nz;
`:`
        let mn = min(min(b.g, d.g), min(f.g, h.g));
        let mx = max(max(b.g, d.g), max(f.g, h.g));
        var nz = 0.25 * (b.g + d.g + f.g + h.g) - e.g;
        nz = clamp(abs(nz) / max(mx - mn, 1.0e-4), 0.0, 1.0);
        lobe *= 1.0 - 0.5 * nz;
`}
    }

    //* Resolve
    let rcpL = 1.0 / (4.0 * lobe + 1.0);
${t?`
    var pix = (lobe * b + lobe * d + lobe * h + lobe * f + e) * rcpL;
    // Both paths cap the inverted result at the same lobe applied in linear
    // space against the darkest ring tap:
    //   center + 4 * |lobe| * rcpL * (center - ring min).
    // The limiter keeps the result inside the conditioned range, but that
    // range ends at linear infinity: near 1 a conditioned step of 0.008
    // doubles the value. Uncapped, an isolated peak became a ~1000x firefly
    // (issue #32) and a converged 64 plateau corner read 127 at sharpness 1,
    // against 64-67 for linear RCAS (issue #50). With a non-negative ring min
    // the cap is at most center / (1 - 4 * RCAS_LIMIT * peak), linear RCAS's
    // own maximum gain, so it is never looser than the #32 gain cap it
    // replaces. A uniform ring makes it exactly linear RCAS's result for the
    // same lobe, and any brighter ring tap loosens it, so it binds on HDR
    // edges and isolated peaks and leaves ordinary edges bit-exact.
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the accumulate conditioning once on the sharpened result: invert
        // the tonemap, then divide out the baked-in pre-exposure. The ring
        // minimum is inverted once: the inversion is monotone, so the
        // per-channel min of the conditioned taps is at or below every
        // inverted ring tap.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        let eLin = tonemapInvert(e);
        let mnLin = tonemapInvert(max(mn4, vec3f(0.0)));
        let ceiling = eLin - 4.0 * lobe * rcpL * max(eLin - mnLin, vec3f(0.0));
        pix = min(tonemapInvert(max(pix, vec3f(0.0))) / exposure, ceiling / exposure);
    } else {
        // Spatial: invert the tap conditioning once, anchored on the exact
        // linear center: an unsharpened pixel passes through bit-exact, and
        // values beyond tonemapInvert's clamp (linear ~1000) are not flattened
        // to it. This input has no pre-exposure bounding it, so isolated peaks
        // overshoot the conditioned range easily (a lone 0.5 on near-black
        // became 1303 at sharpness 1 in GPU probes). The linear taps are at
        // hand, so the cap needs no inversion.
        let mnIn = max(min(min(bIn, dIn), min(fIn, hIn)), vec3f(0.0));
        let ceiling = max(eIn, vec3f(0.0)) - 4.0 * lobe * rcpL * max(eIn - mnIn, vec3f(0.0));
        pix = clamp(
            eIn + tonemapInvert(max(pix, vec3f(0.0))) - tonemapInvert(e),
            vec3f(0.0),
            ceiling
        );
    }`:`
    let pix = (lobe * b + lobe * d + lobe * h + lobe * f + e) * rcpL;`}

    textureStore(outputColor, gid.xy, vec4f(pix, textureLoad(alphaSource, sp, 0).a));
}
`)}function aa(e){let t=G(!0);return e===`hoisted`?t.replace(`fn rcasLoad(p : vec2i) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    let c = textureLoad(inputColor, clamped, 0).rgb;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the pre-exposure the accumulate pass baked in before tonemapping.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        return tonemapInvert(c) / exposure;
    }
    return c;
}`,`fn rcasLoad(p : vec2i, rcpExposure : f32) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    let c = textureLoad(inputColor, clamped, 0).rgb;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        return tonemapInvert(c) * rcpExposure;
    }
    return c;
}`).replace(`    let sp = vec2i(gid.xy);`,`    let sp = vec2i(gid.xy);
    // Undo the pre-exposure the accumulate pass baked in — once, not per tap.
    var rcpExposure = 1.0;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        rcpExposure = 1.0 / max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
    }`).replace(/rcasLoad\(sp( \+ vec2i\(-?\d, -?\d\))?\)/g,e=>e.replace(/\)$/,`, rcpExposure)`)):t.replace(`fn rcasLoad(p : vec2i) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    let c = textureLoad(inputColor, clamped, 0).rgb;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the pre-exposure the accumulate pass baked in before tonemapping.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        return tonemapInvert(c) / exposure;
    }
    return c;
}`,`fn rcasLoad(p : vec2i) -> vec3f {
    let clamped = clamp(p, vec2i(0), vec2i(C.displaySize) - 1);
    return textureLoad(inputColor, clamped, 0).rgb;
}`).replace(`    let pix = (lobe * b + lobe * d + lobe * h + lobe * f + e) * rcpL;

    textureStore(outputColor, gid.xy, vec4f(pix, textureLoad(alphaSource, sp, 0).a));`,`    var pix = (lobe * b + lobe * d + lobe * h + lobe * f + e) * rcpL;
    if (hasFlag(FLAG_INPUT_REINHARD)) {
        // Undo the conditioning once on the sharpened result instead of per tap.
        let exposure = max(textureLoad(exposureTex, vec2i(0), 0).r, 1.0e-4);
        pix = tonemapInvert(max(pix, vec3f(0.0))) / exposure;
    }

    textureStore(outputColor, gid.xy, vec4f(pix, textureLoad(alphaSource, sp, 0).a));`)}G(!1),G(!0);var oa=G(!0,!0);aa(`hoisted`),aa(`tonemap-space`);var sa=`
@group(0) @binding(1) var sceneDepth : texture_depth_2d;
@group(0) @binding(2) var sceneVelocity : texture_2d<f32>;
@group(0) @binding(3) var dilatedDepth : texture_storage_2d<r32float, write>;
@group(0) @binding(4) var dilatedMotion : texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var<storage, read_write> reconstructedDepth : array<atomic<u32>>;

// Bilinear taps lighter than this neither scatter nor vote (matches the
// reference; the depth clip uses the same floor so the footprints agree).
const DEPTH_TAP_WEIGHT_FLOOR : f32 = 6.1e-4;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.renderSize)) { return; }
    let center = vec2i(gid.xy);
    let maxCoord = vec2i(C.renderSize) - 1;

    //* Nearest Depth Search (dilate)
    // With a reversed depth buffer larger values are nearer; otherwise smaller.
    let reversed = hasFlag(FLAG_REVERSED_DEPTH);
    var bestDepth = textureLoad(sceneDepth, center, 0);
    var farthestDepth = bestDepth;
    var bestCoord = center;
    for (var y = -1; y <= 1; y++) {
        for (var x = -1; x <= 1; x++) {
            if (x == 0 && y == 0) { continue; }
            let p = clamp(center + vec2i(x, y), vec2i(0), maxCoord);
            let d = textureLoad(sceneDepth, p, 0);
            // Parenthesize the comparisons: WGSL otherwise parses the
            // '<' ... '>' as a template argument list and fails to compile.
            let nearer = select((d < bestDepth), (d > bestDepth), reversed);
            if (nearer) {
                bestDepth = d;
                bestCoord = p;
            }
            let farther = select((d > farthestDepth), (d < farthestDepth), reversed);
            if (farther) { farthestDepth = d; }
        }
    }

    let curDepth = linearizeDepth(bestDepth);
    // The neighborhood's own depth relief in view units — how much the local
    // surface slopes across one texel ring. Neighbors on a slope scatter into
    // overlapping footprints, so a tap can legitimately read a depth up to
    // this much nearer without being a different surface.
    let localRelief = max(linearizeDepth(farthestDepth) - curDepth, 0.0);
    let uvDelta = textureLoad(sceneVelocity, bestCoord, 0).xy * C.motionScale;
    textureStore(dilatedDepth, gid.xy, vec4f(curDepth, 0.0, 0.0, 0.0));
    textureStore(dilatedMotion, gid.xy, vec4f(uvDelta, localRelief, 0.0));

    //* Scatter — reconstructed previous depth
    // Motion-only previous position: the depth clip gathers the same
    // footprint, so any common offset (the jitter delta) cancels.
    let prevUV = (vec2f(gid.xy) + 0.5) * C.renderSizeInv - uvDelta;
    let samplePosition = prevUV * C.renderSize - 0.5;
    let base = vec2i(floor(samplePosition));
    let fraction = fract(samplePosition);
    let weights = vec4f(
        (1.0 - fraction.x) * (1.0 - fraction.y),
        fraction.x * (1.0 - fraction.y),
        (1.0 - fraction.x) * fraction.y,
        fraction.x * fraction.y
    );
    let offsets = array<vec2i, 4>(vec2i(0, 0), vec2i(1, 0), vec2i(0, 1), vec2i(1, 1));
    let encoded = bitcast<u32>(max(curDepth, 0.0));
    let width = i32(C.renderSize.x);
    for (var index = 0; index < 4; index++) {
        if (weights[index] <= DEPTH_TAP_WEIGHT_FLOOR) { continue; }
        let p = base + offsets[index];
        if (any(p < vec2i(0)) || any(p > maxCoord)) { continue; }
        atomicMin(&reconstructedDepth[u32(p.y * width + p.x)], encoded);
    }
}
`,ca=L(F,`
fn linearizeDepth(d : f32) -> f32 {
    let near = C.depthNearFar.x;
    let far = C.depthNearFar.y;
    if (!hasFlag(FLAG_PERSPECTIVE)) {
        let t = select(d, 1.0 - d, hasFlag(FLAG_REVERSED_DEPTH));
        return near + t * (far - near);
    }
    if (hasFlag(FLAG_REVERSED_DEPTH)) {
        return (far * near) / (near + d * (far - near));
    }
    return (far * near) / (far - d * (far - near));
}
`,sa);function K(e,t,n,r=1){let i=e.split(t).length-1;if(i!==r)throw Error(`@pmndrs/upscaler: linear-depth reconstruct expected ${r} × ${JSON.stringify(t)}, found ${i}.`);return e.split(t).join(n)}var la=L(F,`
fn loadViewDepth(p : vec2i) -> f32 {
    let bits = bitcast<u32>(textureLoad(sceneDepth, p, 0).r) & 0x7fffffffu;
    return select(C.depthNearFar.y, bitcast<f32>(bits), (bits != 0u) && (bits < 0x7f800000u));
}
`,function(){let e=K(sa,`@group(0) @binding(1) var sceneDepth : texture_depth_2d;`,`@group(0) @binding(1) var sceneDepth : texture_2d<f32>;`);return e=K(e,`textureLoad(sceneDepth, center, 0)`,`loadViewDepth(center)`),e=K(e,`textureLoad(sceneDepth, p, 0)`,`loadViewDepth(p)`),e=K(e,`    // With a reversed depth buffer larger values are nearer; otherwise smaller.
    let reversed = hasFlag(FLAG_REVERSED_DEPTH);`,`    // Linear view distance: smaller is always nearer (FLAG_REVERSED_DEPTH
    // describes hardware depth and is ignored here).
    let reversed = false;`),e=K(e,`linearizeDepth(bestDepth)`,`bestDepth`),e=K(e,`linearizeDepth(farthestDepth)`,`farthestDepth`)}()),ua=L(F,`
@group(0) @binding(1) var dilatedDepth : texture_2d<f32>;
@group(0) @binding(2) var dilatedMotion : texture_2d<f32>;
@group(0) @binding(3) var<storage, read> reconstructedDepth : array<u32>;
@group(0) @binding(4) var maskOutput : texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(5) var<storage, read_write> nextReconstructedDepth : array<u32>;
@group(0) @binding(6) var resetSignal : texture_2d<f32>;

// AMD's separation tolerance (ffx_fsr2_depth_clip.h): the minimum view-depth
// gap that reads as a different surface scales with viewport resolution and
// scene depth, absorbing depth-buffer quantization without a scene-tuned guess.
const DEPTH_SEPARATION_CONSTANT : f32 = 1.37e-5;
const DEPTH_TAP_WEIGHT_FLOOR : f32 = 6.1e-4;
// +inf bits: an empty slot reads as farther than any surface.
const EMPTY_DEPTH : u32 = 0x7f800000u;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid : vec3u) {
    if (any(vec2f(gid.xy) >= C.renderSize)) { return; }
    let center = vec2i(gid.xy);
    let maxCoord = vec2i(C.renderSize) - 1;
    let width = i32(C.renderSize.x);
    // Ping-pong clear: one texel per slot, so every slot of the buffer the
    // next frame scatters into is emptied without a clear dispatch.
    nextReconstructedDepth[u32(center.y * width + center.x)] = EMPTY_DEPTH;
    // Reset: no history survives this frame, so none of it is the same surface.
    // Applied at the store rather than as an early return, so the signal's
    // fetch overlaps the pass's own loads instead of gating them.
    let reset = hasFlag(FLAG_RESET) || textureLoad(resetSignal, vec2i(0), 0).r > 0.5;

    let curDepth = textureLoad(dilatedDepth, center, 0).r;
    let motion = textureLoad(dilatedMotion, center, 0);
    let uvDelta = motion.xy;
    let localRelief = motion.z;

    let uv = (vec2f(gid.xy) + 0.5) * C.renderSizeInv;
    let prevUV = uv - uvDelta;
    if (any(prevUV < vec2f(0.0)) || any(prevUV > vec2f(1.0))) {
        textureStore(maskOutput, gid.xy, vec4f(1.0, 0.0, 0.0, 1.0));
        return;
    }
    let samplePosition = prevUV * C.renderSize - 0.5;
    let base = vec2i(floor(samplePosition));
    let fraction = fract(samplePosition);
    let offsets = array<vec2i, 4>(vec2i(0, 0), vec2i(1, 0), vec2i(0, 1), vec2i(1, 1));
    let weights = vec4f(
        (1.0 - fraction.x) * (1.0 - fraction.y),
        fraction.x * (1.0 - fraction.y),
        (1.0 - fraction.x) * fraction.y,
        fraction.x * fraction.y
    );
    let halfViewportWidth = length(C.renderSize * 0.5);
    var surfaceConfidence = 0.0;
    var sawValidTap = false;
    for (var index = 0; index < 4; index++) {
        let weight = weights[index];
        if (weight <= DEPTH_TAP_WEIGHT_FLOOR) { continue; }
        let p = clamp(base + offsets[index], vec2i(0), maxCoord);
        // This pixel scattered into its own footprint, so a tap reads its own
        // depth unless something nearer reprojects there too (empty slots
        // only occur at the clamped border and read as +inf).
        let tapDepth = bitcast<f32>(reconstructedDepth[u32(p.y * width + p.x)]);
        let difference = curDepth - tapDepth;
        // A tap at or behind the current surface: nothing in front — full
        // confidence. Taps in front witness an occluder that moved off this
        // point, with confidence falling as the separation exceeds tolerance.
        var tapConfidence = 1.0;
        if (difference > 0.0) {
            // Tolerance: the viewport/depth-scaled quantization term
            // (reference formulation), widened by the neighborhood's own
            // relief so a slope's per-texel depth change is not separation.
            let required = max(
                DEPTH_SEPARATION_CONSTANT * halfViewportWidth * max(curDepth, tapDepth),
                localRelief,
            );
            tapConfidence = clamp(required / max(difference, 1.0e-7), 0.0, 1.0);
        }
        // MAX vote, not a weighted mean: if ANY footprint tap recognizes the
        // current surface it is the same surface; a genuine disocclusion has
        // every tap covered by the occluder that moved away.
        surfaceConfidence = max(surfaceConfidence, tapConfidence);
        sawValidTap = true;
    }
    let disocclusion = select(0.0, clamp(1.0 - surfaceConfidence, 0.0, 1.0), sawValidTap);
    textureStore(maskOutput, gid.xy, vec4f(select(disocclusion, 1.0, reset), 0.0, 0.0, 1.0));
}
`),da=L(F,r,`
@group(0) @binding(1) var inputColor : texture_2d<f32>;
@group(0) @binding(2) var lumaHistoryIn : texture_2d<f32>;
@group(0) @binding(3) var dilatedMotion : texture_2d<f32>;
@group(0) @binding(4) var exposureTex : texture_2d<f32>;
@group(0) @binding(5) var exposurePrevTex : texture_2d<f32>;
@group(0) @binding(6) var lumaHistoryOut : texture_storage_2d<r32float, write>;
@group(0) @binding(7) var shadingChangeOut : texture_storage_2d<r32float, write>;
@group(0) @binding(8) var masks : texture_2d<f32>;
@group(0) @binding(9) var blockMemoryIn : texture_2d<u32>;
@group(0) @binding(10) var blockMemoryOut : texture_storage_2d<rgba32uint, write>;

// Per-thread block state: x = current-luma sum, y = reprojected previous-luma
// sum, z = current-luma² sum, w = previous-luma² sum (each frame's own
// within-block spread, for the block's coefficient of variation).
// Luma is averaged BEFORE taking any ratio: per-texel relative differences are
// asymmetric (the darker side of any jitter/alias residue always yields the
// larger ratio), so their signed mean carries a coherent bias on
// high-frequency content — measured as a 0.07–0.10 still-scene floor.
var<workgroup> tileSums : array<vec4f, 64>;
// 1 where any texel of the thread's 2×2 moved, was disoccluded or reset: the
// block's memory describes other content and restarts.
var<workgroup> tileMoving : array<f32, 64>;
// This frame's reset: the CPU flag or the exposure pass's resolved reset (.a,
// which folds in the app's GPU reset signal), or this pass's own priming.
// Set once at the top of main.
var<private> frameReset : bool;

// The detector's first frame after turning on mid-history (a late compile or
// a runtime toggle — UpscalerCore never restarts history for either): its
// luma history and block memory are stale, so it runs as on a reset — every
// texel compares neutrally (response 0) and every block restarts its memory
// from the current mean — while the rest of the frame keeps its history.
// Local to this pass (like moments.ts's bit): WGSL_CONSTANTS stays unchanged.
const FLAG_SHADING_PRIME : u32 = 4096u;

// Per-scale base noise floors for the relative difference of block means.
// Only the 4×4 and 8×8 scales contribute to the response — this is the
// "coarse mip" of the roadmap item: 2×2 means of a thin feature still swing
// under sub-pixel jitter no matter the floor (measured as per-block speckle on
// grid intersections and silhouettes), while a genuinely changing small
// feature still moves its containing 4×4 mean.
const SHADING_FLOOR_MID : f32 = 0.08;    // 4×4 render-texel means
const SHADING_FLOOR_COARSE : f32 = 0.04; // 8×8
// Adaptive part: jitter/alias flicker of a block mean scales with the block's
// own luma contrast, so the floor grows with its coefficient of variation.
// Flat regions (cv ≈ 0) stay maximally sensitive; a checkerboard block
// (cv ≈ 1) is inherently ambiguous and defers to the variance-clip path. A
// block whose luma sits in a few texels over black (sub-texel wires, issue
// #22) reads cv ≈ √(N/m − 1) for m lit texels of N — its whole mean can come
// and go with the jitter phase, and this term keeps it from firing.
const SHADING_FLOOR_CV : f32 = 0.35;

//* Block memory (NEXT-STEPS §14, measured on Q18).
// 8 means: 4 left a quarter of the Q18 false positives (0.52 % of the frame vs
// 0.12 %), because 4 consecutive jitter phases rarely span a block's full
// alias swing.
const SHADING_MEMORY_SLOTS : u32 = 8u;
// The range is trusted only when this frame's jump from the previous mean is
// at most this × the largest jump between stored means. Alias flicker repeats
// jumps of its own size; a ramp's are small, so a step right after one (Q9
// f180) is not hidden inside the ramp's range (without the gate it lost two
// thirds of its response). At 1.0 a sixth of the false positives come back on
// Q18 (0.75 % vs 0.12 %) — the newest of 8 jumps is the largest one time in 8.
const SHADING_MEMORY_JUMP_GAIN : f32 = 1.5;
// Render-px motion above which a block's stored means describe other content.
const SHADING_MEMORY_STILL_PX : f32 = 0.05;

// Sums this texel's current luma, the previous frame's luma reprojected to the
// same world position (jitter-delta compensated; the compared value is clamped
// into the bilinear footprint's tap range — see below), and both squared.
// Reset/offscreen texels contribute neutrally
// (prev = cur), and disoccluded texels are neutralized toward it — their
// previous luma belongs to another surface, and disocclusion already discards
// that history downstream.
fn lumaPair(
    coord : vec2i,
    currentLuma : f32,
    hostRatio : f32,
    conditioning : f32,
    motion : vec2f,
    disocclusion : f32,
) -> vec4f {
    let currentSq = currentLuma * currentLuma;
    let neutral = vec4f(currentLuma, currentLuma, currentSq, currentSq);
    if (frameReset) { return neutral; }
    let uv = (vec2f(coord) + 0.5) * C.renderSizeInv;
    // Off-screen tested on the motion-only reprojection, as in reconstruct.ts:
    // the jitter shift alone must not push border texels out of detection.
    let motionUv = uv - motion;
    if (any(motionUv < vec2f(0.0)) || any(motionUv > vec2f(1.0))) {
        return neutral;
    }
    // Texel i samples the scene at i + jitter, so the previous frame's
    // equivalent position shifts by the jitter delta.
    let previousUv = motionUv + (C.jitter - C.jitterPrev) * C.renderSizeInv;
    let pos = previousUv * C.renderSize - 0.5;
    let base = floor(pos);
    let maxCoord = vec2i(C.renderSize) - 1;
    let p00 = clamp(vec2i(base), vec2i(0), maxCoord);
    let p11 = clamp(vec2i(base) + 1, vec2i(0), maxCoord);
    let l00 = textureLoad(lumaHistoryIn, p00, 0).r;
    let l10 = textureLoad(lumaHistoryIn, vec2i(p11.x, p00.y), 0).r;
    let l01 = textureLoad(lumaHistoryIn, vec2i(p00.x, p11.y), 0).r;
    let l11 = textureLoad(lumaHistoryIn, p11, 0).r;
    // Last frame never sampled this exact position — only the four texels
    // around it, under a different jitter. An aliased edge between them can
    // land on either side, so no interpolation recovers the true value; the
    // honest prior is the whole tap range. Comparing against the closest value
    // in it reads 0 wherever jitter alone explains the difference, while a
    // genuine change (current outside its neighbours' range) still registers.
    // Interpolating instead left a measured ~0.7% still-scene firing floor on
    // edges and ~2% under SSGI's rotating pattern (example 09); this reads 0%
    // and 0.06%, with light-step detection unchanged.
    let scale = hostRatio * conditioning;
    let tapMin = min(min(l00, l10), min(l01, l11)) * scale;
    let tapMax = max(max(l00, l10), max(l01, l11)) * scale;
    let previousLuma = mix(clamp(currentLuma, tapMin, tapMax), currentLuma, disocclusion);
    // The spread term keeps the interpolated value: it measures last frame's
    // own within-block contrast (issue #22's two-sided floor), which the
    // closest-value prior would collapse toward the current frame.
    let fraction = pos - base;
    let reprojected = mix(mix(l00, l10, fraction.x), mix(l01, l11, fraction.x), fraction.y) * scale;
    let previousSq = mix(reprojected * reprojected, currentSq, disocclusion);
    return vec4f(currentLuma, previousLuma, currentSq, previousSq);
}

// Relative distance of two non-negative values (1 − min/max); 0 for two blacks.
fn relativeDistance(a : f32, b : f32) -> f32 {
    let maximum = max(a, b);
    if (maximum <= 1.0e-8) { return 0.0; }
    return 1.0 - min(a, b) / maximum;
}

// Slot i of a block's memory: 8 f16 means, two per word, slot 0 the newest.
fn memorySlot(words : vec4u, index : u32) -> f32 {
    let pair = unpack2x16float(words[index / 2u]);
    return select(pair.x, pair.y, (index & 1u) == 1u);
}

// How far the block's current mean is from what its memory explains: the
// distance to the stored means' [min, max], or 1 (memory does not apply, the
// previous-frame comparison alone decides) when this frame's jump exceeds
// SHADING_MEMORY_JUMP_GAIN × the largest jump the memory holds. An all-zero
// memory (allocation, or the detector re-enabled) suppresses nothing on its
// first frame, since every jump from 0 is 1 and it holds none; memoryUpdate
// then restarts it rather than keeping its zeros.
fn memoryDistance(words : vec4u, current : f32) -> f32 {
    var lo = 3.0e38;
    var hi = -3.0e38;
    var flicker = 0.0;
    var newer = memorySlot(words, 0u);
    for (var i = 0u; i < SHADING_MEMORY_SLOTS; i++) {
        let value = memorySlot(words, i);
        lo = min(lo, value);
        hi = max(hi, value);
        flicker = max(flicker, relativeDistance(newer, value));
        newer = value;
    }
    if (relativeDistance(current, memorySlot(words, 0u)) > SHADING_MEMORY_JUMP_GAIN * flicker) {
        return 1.0;
    }
    return relativeDistance(current, clamp(current, lo, hi));
}

fn halfBits(value : f32) -> u32 {
    return pack2x16float(vec2f(min(value, 65000.0), 0.0)) & 0xffffu;
}

// Pushes the current mean into slot 0 — a 16-bit funnel shift across the four
// words drops the oldest — or restarts the memory from it. An all-zero memory
// is empty and restarts too: pushed instead, its zeros would stay in the range
// for 8 frames with a stored jump of 1 (m vs 0), so the jump gate never trips
// and any darkening inside [0, m] reads as no change (measured: Q18's light
// step fully hidden 2–4 frames after re-enabling the detector, NEXT-STEPS §14).
// For a genuinely black block a restart to zeros is the same memory.
fn memoryUpdate(words : vec4u, current : f32, restart : bool) -> vec4u {
    let bits = halfBits(current);
    if (restart || all(words == vec4u(0u))) {
        let both = bits | (bits << 16u);
        return vec4u(both, both, both, both);
    }
    return vec4u(
        (words.x << 16u) | bits,
        (words.y << 16u) | (words.x >> 16u),
        (words.z << 16u) | (words.y >> 16u),
        (words.w << 16u) | (words.z >> 16u),
    );
}

// Relative difference of two block means, gated by the scale's base floor
// plus the block's own contrast-scaled flicker allowance. The contrast is the
// within-frame spread of BOTH frames over their joint mean. Measuring it on
// the current frame alone made the gate one-sided: a thin bright feature that
// this jitter phase missed leaves a block with no spread (cv = 0, base floor
// only) against a previous frame that hit it, so the block fired at full
// strength exactly when its content vanished (issue #22, NEXT-STEPS §9 — the
// same artefact was most of the still-scene block speckle on Q1/Q12 and the
// motion false positives on Q4). The between-frame shift is deliberately left
// out of the spread, so a genuine change on a flat surface does not raise its
// own floor. The memory distance can only lower the difference.
fn scaleResponse(sums : vec4f, count : f32, floorBase : f32, memory : f32) -> f32 {
    let maximum = max(sums.x, sums.y);
    if (maximum <= 1.0e-5) { return 0.0; }
    let means = sums.xy / count;
    let variances = max(sums.zw / count - means * means, vec2f(0.0));
    let cv = sqrt(0.5 * (variances.x + variances.y)) / max(0.5 * (means.x + means.y), 1.0e-4);
    let floorValue = floorBase + SHADING_FLOOR_CV * cv;
    let relative = min(1.0 - min(sums.x, sums.y) / maximum, memory);
    return smoothstep(floorValue, floorValue * 3.0, relative);
}

@compute @workgroup_size(8, 8)
fn main(
    @builtin(global_invocation_id) gid : vec3u,
    @builtin(local_invocation_id) lid : vec3u,
    @builtin(local_invocation_index) lidx : u32,
) {
    // Hoisted once per invocation — the source-style candidate reloaded these
    // 1×1 texels inside every reduction tap, which dominated its cost.
    let frameInfo = textureLoad(exposureTex, vec2i(0), 0);
    frameReset = hasFlag(FLAG_RESET) || hasFlag(FLAG_SHADING_PRIME) || frameInfo.a > 0.5;
    let hostPrev = textureLoad(exposurePrevTex, vec2i(0), 0).b;
    let hostRatio = select(1.0, frameInfo.b / hostPrev, hostPrev > 1.0e-4 && frameInfo.b > 1.0e-4);
    let conditioning = max(frameInfo.r, 1.0e-4);
    // Block memory is kept free of both exposures, so it survives their changes.
    let memoryScale = 1.0 / (conditioning * select(1.0, frameInfo.b, frameInfo.b > 1.0e-4));

    //* Fine Sums + Luma History (2×2 render block per thread)
    let origin = vec2i(gid.xy) * 2;
    let maxCoord = vec2i(C.renderSize) - 1;
    var sums0 = vec4f(0.0);
    var moving = select(0.0, 1.0, frameReset);
    for (var y = 0; y < 2; y++) {
        for (var x = 0; x < 2; x++) {
            let coord = clamp(origin + vec2i(x, y), vec2i(0), maxCoord);
            // History stays in the caller's host domain; host + conditioning
            // are applied to both sides of the comparison only.
            let hostLuma = luma(textureLoad(inputColor, coord, 0).rgb);
            textureStore(lumaHistoryOut, origin + vec2i(x, y), vec4f(hostLuma, 0.0, 0.0, 0.0));
            let motion = textureLoad(dilatedMotion, coord, 0).xy;
            let disocclusion = clamp(textureLoad(masks, coord, 0).r, 0.0, 1.0);
            let still = length(motion * C.renderSize) < SHADING_MEMORY_STILL_PX && disocclusion < 0.5;
            moving = max(moving, select(1.0, 0.0, still));
            sums0 += lumaPair(coord, hostLuma * conditioning, hostRatio, conditioning, motion, disocclusion);
        }
    }
    tileSums[lidx] = sums0;
    tileMoving[lidx] = moving;
    workgroupBarrier();

    // Grid guards sit AFTER the barrier: every invocation must reach it
    // (uniform control flow), and out-of-range texture writes above are no-ops.
    if (any(vec2f(gid.xy) >= C.renderSize)) { return; }
    let outputSize = vec2u(textureDimensions(shadingChangeOut));
    if (any(gid.xy >= outputSize)) { return; }

    //* Coarse Sums (workgroup-local: 4×4 render per mid, 8×8 per coarse)
    let base1 = (lid.xy / 2u) * 2u;
    var sums1 = vec4f(0.0);
    var moving1 = 0.0;
    for (var y = 0u; y < 2u; y++) {
        for (var x = 0u; x < 2u; x++) {
            let index = (base1.y + y) * 8u + base1.x + x;
            sums1 += tileSums[index];
            moving1 = max(moving1, tileMoving[index]);
        }
    }

    let base2 = (lid.xy / 4u) * 4u;
    var sums2 = vec4f(0.0);
    var moving2 = 0.0;
    for (var y = 0u; y < 4u; y++) {
        for (var x = 0u; x < 4u; x++) {
            let index = (base2.y + y) * 8u + base2.x + x;
            sums2 += tileSums[index];
            moving2 = max(moving2, tileMoving[index]);
        }
    }

    //* Block Memory — every thread reads its blocks; one thread per block
    //* (the block's top-left) advances them. Ping-ponged, so no read races a write.
    let midRows = i32(ceil(C.renderSize.y / 4.0));
    let midCoord = vec2i(gid.xy / 2u);
    let coarseCoord = vec2i(gid.xy / 4u) + vec2i(0, midRows);
    let midWords = textureLoad(blockMemoryIn, midCoord, 0);
    let coarseWords = textureLoad(blockMemoryIn, coarseCoord, 0);
    let midMean = sums1.x / 16.0 * memoryScale;
    let coarseMean = sums2.x / 64.0 * memoryScale;
    let midMemory = select(memoryDistance(midWords, midMean), 1.0, moving1 > 0.5);
    let coarseMemory = select(memoryDistance(coarseWords, coarseMean), 1.0, moving2 > 0.5);
    if (all((lid.xy & vec2u(1u)) == vec2u(0u))) {
        textureStore(blockMemoryOut, midCoord, memoryUpdate(midWords, midMean, moving1 > 0.5));
    }
    if (all((lid.xy & vec2u(3u)) == vec2u(0u))) {
        textureStore(blockMemoryOut, coarseCoord, memoryUpdate(coarseWords, coarseMean, moving2 > 0.5));
    }

    //* Resolve — strongest floor-gated mean-ratio across the coarse scales.
    let response = max(
        scaleResponse(sums1, 16.0, SHADING_FLOOR_MID, midMemory),
        scaleResponse(sums2, 64.0, SHADING_FLOOR_COARSE, coarseMemory),
    );
    textureStore(shadingChangeOut, vec2i(gid.xy), vec4f(response, 0.0, 0.0, 1.0));
}
`);function eo(e){return t=>{let n=e.createTexture({label:t.label,size:{width:t.width,height:t.height},format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC});return{gpu:n,handle:n,destroy:()=>n.destroy()}}}var to=new Map,no=new Set([`r16float`,`r32float`,`rg16float`,`rg32float`,`rgba16float`,`rgba32float`]),ro=1<<19;function io(e){let t=e.limits;return t.maxComputeInvocationsPerWorkgroup>=256&&t.maxComputeWorkgroupSizeX>=256&&t.maxBindGroups>=2}var ao=class{constructor(e){O(this,`settings`),O(this,`_device`),O(this,`_allocate`),O(this,`_motionScale`),O(this,`_rcasShader`),O(this,`_spatialRcasShader`),O(this,`_shadingChangeShader`),O(this,`_depthClipShader`),O(this,`_exposureShader`),O(this,`_exposureMetering`),O(this,`_accumulateShader`),O(this,`_crossFrameReconstruct`),O(this,`_constantsEarly`),O(this,`_constantsLate`),O(this,`_timer`,null),O(this,`_gpuTiming`),O(this,`_linearSampler`),O(this,`_blitPass`),O(this,`_easuPass`),O(this,`_rcasPass`),O(this,`_spatialRcasPass`),O(this,`_reconstructPass`),O(this,`_reconstructLinearPass`),O(this,`_depthClipPass`),O(this,`_reprojectBuffer`,null),O(this,`_reprojectData`),O(this,`_accumulatePass`),O(this,`_exposurePass`),O(this,`_everyTexelExposure`,null),O(this,`_everyTexelRequest`,null),O(this,`_everyTexelPreparation`,null),O(this,`_everyTexelFailed`,!1),O(this,`_everyTexelActive`,!1),O(this,`_generateReactivePass`),O(this,`_shadingChangePass`),O(this,`_debugPass`),O(this,`_path`,`temporal`),O(this,`_depthMode`,`hardware`),O(this,`_displayWidth`,0),O(this,`_displayHeight`,0),O(this,`_renderWidth`,0),O(this,`_renderHeight`,0),O(this,`_ratio`,1),O(this,`_jitter`),O(this,`_jitterEnabled`,!0),O(this,`_jitterOut`,{x:0,y:0}),O(this,`_jitterPreviousOut`,{x:0,y:0}),O(this,`_frameUndispatched`,!1),O(this,`_frameIndex`,0),O(this,`_pendingReset`,!0),O(this,`_warnedMsaa`,!1),O(this,`_historyIndex`,0),O(this,`_depthIndex`,0),O(this,`_initialized`,!1),O(this,`_generation`,0),O(this,`_deviceLost`,!1),O(this,`_passes`,new Map),O(this,`_requests`,new Map),O(this,`_failures`,new Map),O(this,`_effectiveSettings`),O(this,`_shadingEncoded`,!1),O(this,`_debugActive`,!1),O(this,`_output`,null),O(this,`_outputGPU`,null),O(this,`_history`,null),O(this,`_locks`,null),O(this,`_dilatedDepth`,null),O(this,`_reconstructedDepth`,null),O(this,`_scatterIndex`,0),O(this,`_frameResetSignal`,null),O(this,`_dilatedMotion`,null),O(this,`_masks`,null),O(this,`_easuOutput`,null),O(this,`_exposure`,null),O(this,`_reactiveDummy`,null),O(this,`_reactiveGenerated`,null),O(this,`_shadingLumaHistory`,null),O(this,`_shadingSignal`,null),O(this,`_shadingBlockMemory`,null),O(this,`_shadingMemoryStale`,!1),O(this,`_shadingPrime`,!1),O(this,`_holdOptionalPass`),O(this,`_guideTex`,{dilatedMotion:null,dilatedDepth:null,masks:null,reactiveGenerated:null,shadingSignal:null,exposure:null,locks:null,history:null}),O(this,`_guides`,null),O(this,`_latestDepthWrite`,0),O(this,`_latestHistoryWrite`,0),O(this,`_guidesPending`,!1),this._device=e.device,this._allocate=e.allocateTexture??eo(e.device),this._motionScale=e.motionScale??[.5,-.5],this.settings=e.settings??{sharpness:.8,rcasDenoise:!1,maxAccumulation:24,exposure:1,autoExposure:!0,lockThinFeatures:!0,detectShadingChanges:!0,debugView:U.None},this._effectiveSettings={...this.settings},this._gpuTiming=e.gpuTiming??!1,this._rcasShader=e._rcasShader??oa,this._spatialRcasShader=e._spatialRcasShader??null,this._shadingChangeShader=e._shadingChangeShader??null,this._depthClipShader=e._depthClipShader??null,this._exposureShader=e._exposureShader??null,this._exposureMetering=e._exposureMetering??null,this._accumulateShader=e._accumulateShader??null,this._crossFrameReconstruct=e._crossFrameReconstruct??null,this._reprojectData=e._reprojectData??null,this._holdOptionalPass=e._holdOptionalPass??null}static isSupported(e){let t=e.limits;return t.maxBindGroups>=1&&t.maxBindingsPerBindGroup>=13&&t.maxSampledTexturesPerShaderStage>=9&&t.maxStorageTexturesPerShaderStage>=3&&t.maxStorageBuffersPerShaderStage>=2&&t.maxUniformBuffersPerShaderStage>=1&&t.maxSamplersPerShaderStage>=1&&t.maxUniformBufferBindingSize>=P.SIZE&&t.maxComputeWorkgroupSizeX>=8&&t.maxComputeWorkgroupSizeY>=8&&t.maxComputeInvocationsPerWorkgroup>=64&&t.maxComputeWorkgroupStorageSize>=1280}prepare(){this._ensureResources();let e=this._deviceLost?Promise.reject(Error(`@pmndrs/upscaler: GPU device lost.`)):this._queuePreparation(!0);return e.catch(()=>{}),e}get isReady(){return this._initialized&&!this._deviceLost&&this._mandatoryPasses().every(e=>this._passes.has(e))}get activeDebugView(){return this._effectiveSettings.debugView}_ensureResources(){var e;if(this._initialized)return;let t=this._device;this._deviceLost=!1;let n=this._generation;t.lost.then(()=>{n===this._generation&&(this._deviceLost=!0)}),this._constantsEarly=new P(t,`upscale-constants-early`),this._constantsLate=new P(t,`upscale-constants-late`),this._gpuTiming&&(this._timer=new ci(t)),this._linearSampler=t.createSampler({label:`upscale-linear-clamp`,magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),(e=this._crossFrameReconstruct)!=null&&e.cameraCompensated&&(this._reprojectBuffer=t.createBuffer({label:`upscale-reproject`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})),this._jitter=new rt(this._ratio),this._initialized=!0}_mandatoryPasses(){if(this._path===`bilinear`)return[`blit`];if(this._path===`spatial`)return[`easu`,`spatialRcas`,`blit`];let e=this._depthMode===`linear`?`reconstructLinear`:`reconstruct`,t=this._crossFrameReconstruct?[e]:[e,`depthClip`];return this._path===`guides`?t:[...t,`accumulate`,`exposure`,`generateReactive`,`rcas`,`blit`]}_everyTexelWanted(){return this._path!==`temporal`||this._everyTexelFailed||this._exposureMetering===`taps`||!io(this._device)?!1:this._exposureMetering!==null||function(e,t){return e*t<=ro}(this._renderWidth,this._renderHeight)}_prepareEveryTexel(){if(this._exposureMetering!==null&&this._exposureMetering!==`taps`&&!io(this._device)&&this._everyTexelFail(Error(`the device lacks 256-invocation workgroups`)),!this._everyTexelWanted())return Promise.resolve();let e=this._generation;if(!this._everyTexelRequest){let t=this._exposureMetering??`every-texel`;this._everyTexelRequest=si.create(this._device,t.startsWith(`every-quad`)?`quad`:`texel`,!t.endsWith(`-no-deadband`)).then(t=>e===this._generation?this._everyTexelExposure=t:null)}let t=this._renderWidth,n=this._renderHeight,r=`${t}x${n}`;if(this._everyTexelPreparation?.key===r)return this._everyTexelPreparation.promise;let i=this._everyTexelRequest.then(e=>e?.resize(t,n)).catch(t=>{e===this._generation&&this._everyTexelFail(t)});return this._everyTexelPreparation={key:r,promise:i},i}_everyTexelFail(e){var t;this._everyTexelFailed||(this._everyTexelFailed=!0,(t=this._everyTexelExposure)==null||t.dispose(),this._everyTexelExposure=null,console.warn(`@pmndrs/upscaler: every-texel exposure metering is unavailable; metering with the 1024 taps for this instance.`,e))}_requestPass(e,t){if(this._passes.has(e))return Promise.resolve();if(this._failures.has(e)){if(!t)return Promise.reject(this._failures.get(e));this._failures.delete(e),this._requests.delete(e)}let n=this._requests.get(e);if(n)return n;let[r,i]={blit:[`blit`,ta],easu:[`easu`,ra],rcas:[`rcas`,this._rcasShader],spatialRcas:[`rcas`,this._spatialRcasShader??this._rcasShader],reconstruct:[`reconstruct`,this._crossFrameReconstruct?.shader??ca],reconstructLinear:[`reconstruct-linear`,la],depthClip:[`depth-clip`,this._depthClipShader??ua],accumulate:[`accumulate`,this._accumulateShader??ea],exposure:[`exposure`,this._exposureShader??dn],generateReactive:[`gen-reactive`,ia],shadingChange:[`shading-change`,this._shadingChangeShader??da],debug:[`debug`,na]}[e],a=this._generation,o=st.create(this._device,r,i).then(t=>{if(a!==this._generation||this._deviceLost)throw Error(`@pmndrs/upscaler: preparation cancelled by disposal or device loss.`);switch(this._passes.set(e,t),e){case`blit`:this._blitPass=t;break;case`easu`:this._easuPass=t;break;case`rcas`:this._rcasPass=t;break;case`spatialRcas`:this._spatialRcasPass=t;break;case`reconstruct`:this._reconstructPass=t;break;case`reconstructLinear`:this._reconstructLinearPass=t;break;case`depthClip`:this._depthClipPass=t;break;case`accumulate`:this._accumulatePass=t;break;case`exposure`:this._exposurePass=t;break;case`generateReactive`:this._generateReactivePass=t;break;case`shadingChange`:this._shadingChangePass=t;break;case`debug`:this._debugPass=t}}).catch(t=>{throw a===this._generation&&!this._failures.has(e)&&(this._failures.set(e,t),console.error(`@pmndrs/upscaler: failed to prepare `+r,t)),t});return this._requests.set(e,o),o}_queuePreparation(e){let t=this._mandatoryPasses();return this._path===`temporal`&&(this.settings.detectShadingChanges&&t.push(`shadingChange`),this.settings.debugView!==U.None&&t.push(`debug`)),Promise.all([...t.filter(e=>!this._passes.has(e)).map(t=>this._requestPass(t,e)),this._prepareEveryTexel()]).then(()=>{})}_startDispatch(){if(!this.isReady)throw k(this,`Upscaler`,this._deviceLost?`device-lost`:`preparing`);this._queuePreparation(!1).catch(()=>{});let e=e=>this._holdOptionalPass?.call(this,e)===!0,t=this._path===`temporal`&&this.settings.detectShadingChanges&&this._passes.has(`shadingChange`)&&!e(`shadingChange`),n=this._path===`temporal`&&this.settings.debugView!==U.None&&this._passes.has(`debug`)&&!e(`debug`),r=this._everyTexelWanted()&&this._everyTexelExposure?.ready===!0&&!e(`everyTexel`),i=function(e,t){return{primeShading:t.shading&&!e.shading}}({shading:this._shadingEncoded,debug:this._debugActive,everyTexel:this._everyTexelActive},{shading:t});this._shadingPrime=i.primeShading,this._debugActive=n,this._everyTexelActive=r,this._effectiveSettings={...this.settings,detectShadingChanges:t,debugView:n?this.settings.debugView:U.None}}configure(e){var t;this._ensureResources(),(t=this._timer)==null||t.reset(),this._path=e.path??`temporal`;let n=e.depthMode??`hardware`;if(n!==`hardware`&&n!==`linear`)throw Error(`@pmndrs/upscaler: unknown depthMode '${String(n)}' (expected 'hardware' or 'linear').`);if(n===`linear`&&this._crossFrameReconstruct)throw Error(`@pmndrs/upscaler: the bench cross-frame reconstruct identities read hardware depth only.`);if(this._depthMode=n,this._jitterEnabled=e.jitter??!0,this._displayWidth=Math.max(1,Math.floor(e.displayWidth)),this._displayHeight=Math.max(1,Math.floor(e.displayHeight)),e.renderWidth&&e.renderHeight)this._renderWidth=Math.max(1,Math.floor(e.renderWidth)),this._renderHeight=Math.max(1,Math.floor(e.renderHeight)),this._ratio=this._displayWidth/this._renderWidth;else{this._ratio=e.customUpscaleRatio??W(e.qualityMode??H.Quality);let t=ui(this._displayWidth,this._displayHeight,this._ratio);this._renderWidth=t.width,this._renderHeight=t.height}this._jitter.setRatio(this._ratio),this._allocateTextures(),this.resetHistory(),this._queuePreparation(!1).catch(()=>{})}get renderWidth(){return this._renderWidth}get renderHeight(){return this._renderHeight}get displayWidth(){return this._displayWidth}get displayHeight(){return this._displayHeight}get upscaleRatio(){return this._ratio}get jitterPhaseCount(){return this._jitter.phaseCount}get jitter(){return this._readJitter(this._jitterOut,!1)}get jitterPrevious(){return this._readJitter(this._jitterPreviousOut,!0)}get jitterPhase(){return this._jittering?this._jitter.phaseIndex:0}get _jittering(){return this._initialized&&this._path===`temporal`&&this._jitterEnabled}_readJitter(e,t){if(!this._jittering)return e.x=0,e.y=0,e;let[n,r]=t?this._jitter.previous:this._jitter.current;return e.x=n,e.y=r,e}get output(){if(!this._output)throw this._path===`guides`?Error(`@pmndrs/upscaler: the 'guides' path produces no upscaled output — consume the guides bundle instead (upscaler.guides).`):Error(`@pmndrs/upscaler: configure() must run before outputTexture is used.`);return this._output.handle}get guides(){if(!this._guides)throw Error(`@pmndrs/upscaler: guides are only available on the temporal or guides paths, after configure().`);return this._guides}get guidesPending(){return this._guidesPending}get gpuTimings(){return this._timer?.timings??to}get gpuTiming(){return this._gpuTiming}set gpuTiming(e){var t;e!==this._gpuTiming&&(this._gpuTiming=e,this._initialized&&(e?this._timer=new ci(this._device):((t=this._timer)==null||t.dispose(),this._timer=null)))}resetHistory(){this._pendingReset=!0,this._jitter.reset(),this._frameUndispatched=!1}beginFrame(){return this._jittering?(this._frameUndispatched&&this._jitter.retreat(),this._jitter.advance(),this._frameUndispatched=!0,this.jitter):null}dispatch(e,t){var n,r,i;this._stageFrame(e,t);let a=this._device.createCommandEncoder({label:`upscale`});(n=this._timer)==null||n.beginFrame(this._frameIndex),this._encodeFrame(a,e),(r=this._timer)==null||r.resolve(a),this._device.queue.submit([a.finish()]),(i=this._timer)==null||i.readback(),this._endFrame()}encode(e,t,n){this._stageFrame(t,n),this._encodeFrame(e,t),this._endFrame()}_stageFrame(e,t){if(this._startDispatch(),this._path===`guides`)throw Error(`@pmndrs/upscaler: the 'guides' path has no upscale — drive it with dispatchGuides().`);if(this._guidesPending)throw Error(`@pmndrs/upscaler: a split frame is in flight — finish it with dispatchUpscale() instead of dispatch().`);if(!this._output||!this._outputGPU)throw Error(`@pmndrs/upscaler: configure() must run before dispatch().`);this._frameUndispatched=!1,this._path===`temporal`&&this._writeConstants(this._constantsEarly,e,t),this._writeConstants(this._constantsLate,e,t)}_encodeFrame(e,t){let n=t.color;switch(this._checkMsaa(n,`color`),this._path){case`bilinear`:this._encodeBlit(e,n.createView(),this._exposure[0].createView(),n.createView());break;case`spatial`:this._encodeSpatial(e,n);break;case`temporal`:this._encodeTemporal(e,n,t)}}_endFrame(){this._frameIndex++,this._pendingReset=!1,this._frameResetSignal=null,this._path===`temporal`&&(this._historyIndex=1-this._historyIndex,this._depthIndex=1-this._depthIndex)}dispatchGuides(e,t){var n,r,i;this._stageGuides(e,t);let a=this._device.createCommandEncoder({label:`upscale-guides`});(n=this._timer)==null||n.beginFrame(this._frameIndex),this._encodeGuides(a,e),(r=this._timer)==null||r.resolve(a),this._device.queue.submit([a.finish()]),(i=this._timer)==null||i.readback(this._path===`guides`),this._endGuides()}encodeGuides(e,t,n){this._stageGuides(t,n),this._encodeGuides(e,t),this._endGuides()}_stageGuides(e,t){if(this._startDispatch(),this._path!==`temporal`&&this._path!==`guides`)throw Error(`@pmndrs/upscaler: dispatchGuides() requires the temporal or guides path (got '${this._path}').`);if(!this._dilatedMotion)throw Error(`@pmndrs/upscaler: configure() must run before dispatchGuides().`);if(this._guidesPending)throw Error(`@pmndrs/upscaler: dispatchGuides() already ran this frame — finish with dispatchUpscale().`);this._frameUndispatched=!1,this._writeConstants(this._constantsEarly,e,t)}_endGuides(){this._path===`guides`?(this._frameIndex++,this._pendingReset=!1,this._frameResetSignal=null,this._depthIndex=1-this._depthIndex):this._guidesPending=!0}dispatchUpscale(e,t){var n,r,i;this._stageUpscale(e,t);let a=this._device.createCommandEncoder({label:`upscale-late`});(n=this._timer)==null||n.beginFrame(this._frameIndex),this._checkMsaa(e.color,`color`),this._encodeLate(a,e.color,e),(r=this._timer)==null||r.resolve(a),this._device.queue.submit([a.finish()]),(i=this._timer)==null||i.readback(),this._endUpscale()}encodeUpscale(e,t,n){this._stageUpscale(t,n),this._checkMsaa(t.color,`color`),this._encodeLate(e,t.color,t),this._endUpscale()}_stageUpscale(e,t){if(!this.isReady)throw Error(`@pmndrs/upscaler: await init() (or prepare()) before dispatchUpscale().`);if(this._path!==`temporal`)throw Error(`@pmndrs/upscaler: dispatchUpscale() requires the temporal path (got '${this._path}').`);if(!this._guidesPending)throw Error(`@pmndrs/upscaler: call dispatchGuides() first (or use the all-in-one dispatch()).`);if(!this._output||!this._outputGPU)throw Error(`@pmndrs/upscaler: configure() must run before dispatchUpscale().`);this._writeConstants(this._constantsLate,e,t)}_endUpscale(){this._guidesPending=!1,this._frameIndex++,this._pendingReset=!1,this._frameResetSignal=null,this._historyIndex=1-this._historyIndex,this._depthIndex=1-this._depthIndex}dispose(){var e,t,n,r,i;this._generation++,this._passes.clear(),this._requests.clear(),this._failures.clear(),this._shadingEncoded=!1,this._debugActive=!1,this._destroyTextures(),(e=this._constantsEarly)==null||e.dispose(),(t=this._constantsLate)==null||t.dispose(),(n=this._reprojectBuffer)==null||n.destroy(),(r=this._everyTexelExposure)==null||r.dispose(),this._everyTexelExposure=null,this._everyTexelRequest=null,this._everyTexelPreparation=null,this._everyTexelActive=!1,(i=this._timer)==null||i.dispose(),this._timer=null,this._initialized=!1}_encodeBlit(e,t,n,r){let i=this._blitPass.createBindGroup([{buffer:this._constantsLate.buffer},t,this._linearSampler,n,this._outputView(),r]),a=e.beginComputePass({label:`upscale-blit`,timestampWrites:this._timer?.passDescriptor(`blit`)});this._blitPass.dispatch(a,i,this._displayWidth,this._displayHeight),a.end()}_encodeSpatial(e,t){let n=this._easuPass.createBindGroup([{buffer:this._constantsLate.buffer},t.createView(),this._easuOutput.createView()]),r=e.beginComputePass({label:`upscale-easu`,timestampWrites:this._timer?.passDescriptor(`easu`)});this._easuPass.dispatch(r,n,this._displayWidth,this._displayHeight),r.end();let i=this._exposure[0].createView();this._effectiveSettings.sharpness>0?this._encodeRcas(e,this._easuOutput.createView(),i,this._easuOutput.createView()):this._encodeBlit(e,this._easuOutput.createView(),i,this._easuOutput.createView())}_encodeTemporal(e,t,n){if(!n.depth||!n.velocity)throw Error(`@pmndrs/upscaler: the temporal path requires depth and velocity inputs.`);this._encodeGuides(e,{depth:n.depth,velocity:n.velocity,resetTexture:n.resetTexture}),this._encodeLate(e,t,n)}_encodeGuides(e,t){let n=t.depth,r=t.velocity;this._checkMsaa(n,`depth`),this._checkMsaa(r,`velocity`);let i=function(e,t){let n=e.startsWith(`depth`);return t===`linear`?no.has(e)?null:`@pmndrs/upscaler: depthMode 'linear' expects a float color texture holding view distance in .r (r32float recommended), got '${e}'`+(n?` — a hardware depth texture needs depthMode 'hardware'.`:`.`):e!==`r32float`&&e!==`r16float`?null:`@pmndrs/upscaler: the depth input is '${e}', not a depth texture — linear view depth needs depthMode: 'linear' (device depth in a float texture is not supported).`}(n.format,this._depthMode);if(i)throw Error(i);let a=n.createView(n.format.includes(`stencil`)?{aspect:`depth-only`}:void 0),o=this._dilatedDepth[this._depthIndex],s=this._dilatedDepth[1-this._depthIndex];this._latestDepthWrite=this._depthIndex,this._frameResetSignal=t.resetTexture??null;let c=this._renderWidth,l=this._renderHeight;if(this._crossFrameReconstruct){this._encodeCrossFrameReconstruct(e,a,r,s,o);return}this._scatterIndex=1-this._scatterIndex;let u=this._reconstructedDepth[this._scatterIndex],d=this._reconstructedDepth[1-this._scatterIndex],f=this._depthMode===`linear`?this._reconstructLinearPass:this._reconstructPass,p=f.createBindGroup([{buffer:this._constantsEarly.buffer},a,r.createView(),o.createView(),this._dilatedMotion.createView(),{buffer:u}]),m=e.beginComputePass({label:`upscale-reconstruct`,timestampWrites:this._timer?.passDescriptor(`reconstruct`)});f.dispatch(m,p,c,l),m.end();let h=this._depthClipPass.createBindGroup([{buffer:this._constantsEarly.buffer},o.createView(),this._dilatedMotion.createView(),{buffer:u},this._masks.createView(),{buffer:d},(this._frameResetSignal??this._reactiveDummy).createView()]),g=e.beginComputePass({label:`upscale-depth-clip`,timestampWrites:this._timer?.passDescriptor(`depthClip`)});this._depthClipPass.dispatch(g,h,c,l),g.end()}_encodeCrossFrameReconstruct(e,t,n,r,i){let a=[{buffer:this._constantsEarly.buffer},t,n.createView(),r.createView(),i.createView(),this._dilatedMotion.createView(),this._masks.createView()];this._reprojectBuffer&&(this._writeReproject(),a.push({buffer:this._reprojectBuffer}));let o=this._reconstructPass.createBindGroup(a),s=e.beginComputePass({label:`upscale-reconstruct`,timestampWrites:this._timer?.passDescriptor(`reconstruct`)});this._reconstructPass.dispatch(s,o,this._renderWidth,this._renderHeight),s.end()}_writeReproject(){this._device.queue.writeBuffer(this._reprojectBuffer,0,this._reprojectData())}_encodeLate(e,t,n){var r;let i=this._dilatedDepth[this._depthIndex],a=this._history[this._historyIndex];this._latestHistoryWrite=1-this._historyIndex;let o=this._history[1-this._historyIndex],s=this._locks[this._historyIndex],c=this._locks[1-this._historyIndex],l=this._exposure[this._historyIndex],u=this._exposure[1-this._historyIndex],d;if(n.reactiveOpaqueColor){let r=this._reactiveDummy.createView();if(n.reactive){let e=n.reactive;if(e===this._reactiveGenerated)throw Error("@pmndrs/upscaler: `reactive` must not be the generated mask itself (guides.reactive) while `reactiveOpaqueColor` is set — the generator writes that texture. Pass one of the two, not both.");r=e.createView()}let i=n.reactiveOpaqueColor,a=this._generateReactivePass.createBindGroup([{buffer:this._constantsLate.buffer},i.createView(),t.createView(),this._reactiveGenerated.createView(),r]),o=e.beginComputePass({label:`upscale-gen-reactive`,timestampWrites:this._timer?.passDescriptor(`genReactive`)});this._generateReactivePass.dispatch(o,a,this._renderWidth,this._renderHeight),o.end(),d=this._reactiveGenerated.createView()}else d=n.reactive?n.reactive.createView():this._reactiveDummy.createView();let f=n.exposureTexture?n.exposureTexture.createView():this._reactiveDummy.createView(),p=n.preExposureTexture?n.preExposureTexture.createView():this._reactiveDummy.createView(),m=(n.resetTexture??this._frameResetSignal??this._reactiveDummy).createView(),h=e.beginComputePass({label:`upscale-exposure`,timestampWrites:this._timer?.passDescriptor(`exposure`)});if(this._effectiveSettings.autoExposure&&!n.exposureTexture&&this._everyTexelActive&&(r=this._everyTexelExposure)!=null&&r.ready)this._everyTexelExposure.encodePass(h,{constants:this._constantsLate.buffer,color:t.createView(),sampler:this._linearSampler,previous:l.createView(),next:u.createView(),external:f,host:p,reset:m});else{let e=this._exposurePass.createBindGroup([{buffer:this._constantsLate.buffer},t.createView(),this._linearSampler,l.createView(),u.createView(),f,p,m]);this._exposurePass.dispatch(h,e,8,8)}h.end();let g=this._reactiveDummy.createView();if(!this._effectiveSettings.detectShadingChanges)this._shadingMemoryStale=!0,this._shadingEncoded=!1;else{let n=this._shadingBlockMemory[this._historyIndex];this._shadingMemoryStale&&(this._shadingMemoryStale=!1,this._device.queue.writeTexture({texture:n},new Uint8Array(n.width*n.height*16),{bytesPerRow:n.width*16},{width:n.width,height:n.height}));let r=this._shadingLumaHistory[this._historyIndex],i=this._shadingLumaHistory[1-this._historyIndex],a=this._shadingChangePass.createBindGroup([{buffer:this._constantsLate.buffer},t.createView(),r.createView(),this._dilatedMotion.createView(),u.createView(),l.createView(),i.createView(),this._shadingSignal.createView(),this._masks.createView(),n.createView(),this._shadingBlockMemory[1-this._historyIndex].createView()]),o=e.beginComputePass({label:`upscale-shading-change`,timestampWrites:this._timer?.passDescriptor(`shadingChange`)});this._shadingChangePass.dispatch(o,a,Math.max(1,Math.ceil(this._renderWidth/2)),Math.max(1,Math.ceil(this._renderHeight/2))),o.end(),g=this._shadingSignal.createView(),this._shadingEncoded=!0}let _=this._accumulatePass.createBindGroup([{buffer:this._constantsLate.buffer},t.createView(),this._dilatedMotion.createView(),this._masks.createView(),a.createView(),this._linearSampler,o.createView(),s.createView(),c.createView(),u.createView(),d,l.createView(),g]),v=e.beginComputePass({label:`upscale-accumulate`,timestampWrites:this._timer?.passDescriptor(`accumulate`)});if(this._accumulatePass.dispatch(v,_,this._displayWidth,this._displayHeight),v.end(),this._effectiveSettings.debugView!==U.None){let n=this._debugPass.createBindGroup([{buffer:this._constantsLate.buffer},this._dilatedMotion.createView(),this._masks.createView(),i.createView(),o.createView(),c.createView(),u.createView(),t.createView(),d,this._outputView()]),r=e.beginComputePass({label:`upscale-debug`,timestampWrites:this._timer?.passDescriptor(`output`)});this._debugPass.dispatch(r,n,this._displayWidth,this._displayHeight),r.end()}else this._effectiveSettings.sharpness>0?this._encodeRcas(e,o.createView(),u.createView(),c.createView()):this._encodeBlit(e,o.createView(),u.createView(),c.createView())}_encodeRcas(e,t,n,r){let i=this._path===`spatial`?this._spatialRcasPass:this._rcasPass,a=i.createBindGroup([{buffer:this._constantsLate.buffer},t,n,this._outputView(),r]),o=e.beginComputePass({label:`upscale-rcas`,timestampWrites:this._timer?.passDescriptor(`rcas`)});i.dispatch(o,a,this._displayWidth,this._displayHeight),o.end()}_checkMsaa(e,t){this._warnedMsaa||e.sampleCount<=1||(this._warnedMsaa=!0,console.warn(`@pmndrs/upscaler: the ${t} input is multisampled (sampleCount=${e.sampleCount}). FSR does its own anti-aliasing — feed it an aliased, single-sample, jittered render with MSAA disabled. Multisampled inputs are not supported.`))}_outputView(){return this._outputGPU.createView({baseMipLevel:0,mipLevelCount:1})}_baseFlags(e){let t=0;return this._pendingReset&&(t|=lt),e.reversedDepth&&(t|=ut),t}_writeConstants(e,t,n){e.setRenderSize(this._renderWidth,this._renderHeight),e.setDisplaySize(this._displayWidth,this._displayHeight);let r=this.jitter,i=this.jitterPrevious;e.setJitter(r.x,r.y,i.x,i.y),e.setMotionScale(this._motionScale[0],this._motionScale[1]),e.setDepthNearFar(n.near,n.far),e.setSharpness(Math.min(1,Math.max(0,this._effectiveSettings.sharpness))),e.setMaxAccumulation(Math.max(1,this._effectiveSettings.maxAccumulation)),e.setExposure(this._effectiveSettings.exposure),e.setDeltaTime(t.deltaTime??1/60),e.setFrameIndex(this._frameIndex),e.setDebugMode(this._effectiveSettings.debugView);let a=this._baseFlags(n);t.reset&&(this._pendingReset=!0,a|=lt),function(e){if(e.perspective!==void 0)return e.perspective;if(e.projection)return e.projection[15]===0;throw Error("@pmndrs/upscaler: FrameCamera needs `perspective` or a `projection` matrix.")}(n)&&(a|=dt),this._path===`temporal`&&(a|=en),this._effectiveSettings.lockThinFeatures&&(a|=tn),this._effectiveSettings.autoExposure&&(a|=nn),this._shadingPrime?a|=ln:this._effectiveSettings.detectShadingChanges&&(a|=rn),(t.reactive||t.reactiveOpaqueColor)&&(a|=an),t.exposureTexture&&(a|=sn),this._effectiveSettings.rcasDenoise&&(a|=on),e.setFlags(a),e.upload()}_createTexture(e,t,n,r,i=0){return this._device.createTexture({label:`upscale-${e}`,size:{width:t,height:n},format:r,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|i})}_createSharedTexture(e,t,n,r){return this._allocate({label:`upscale-${e}`,width:t,height:n,format:r})}_allocateTextures(){this._destroyTextures();let e=this._renderWidth,t=this._renderHeight,n=this._displayWidth,r=this._displayHeight,i=this._path===`guides`;if(!i){this._output=this._createSharedTexture(`output`,n,r,`rgba16float`),this._outputGPU=this._output.gpu;let e=this._createSharedTexture(`exposure-0`,1,1,`rgba16float`),t=this._createSharedTexture(`exposure-1`,1,1,`rgba16float`);this._guideTex.exposure=[e,t],this._exposure=[e.gpu,t.gpu]}if(this._reactiveDummy=this._device.createTexture({label:`upscale-reactive-dummy`,size:{width:1,height:1},format:`r8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING}),this._path===`spatial`&&(this._easuOutput=this._createTexture(`easu-output`,n,r,`rgba16float`)),this._path===`temporal`||i){let n=this._createSharedTexture(`dilated-depth-0`,e,t,`r32float`),r=this._createSharedTexture(`dilated-depth-1`,e,t,`r32float`);this._guideTex.dilatedDepth=[n,r],this._dilatedDepth=[n.gpu,r.gpu];let i=this._createSharedTexture(`dilated-motion`,e,t,`rgba16float`);this._guideTex.dilatedMotion=i,this._dilatedMotion=i.gpu;let a=this._createSharedTexture(`masks`,e,t,`rgba8unorm`);if(this._guideTex.masks=a,this._masks=a.gpu,!this._crossFrameReconstruct){let n=n=>{let r=this._device.createBuffer({label:`upscale-reconstructed-depth-${n}`,size:e*t*4,usage:GPUBufferUsage.STORAGE,mappedAtCreation:!0});return new Uint32Array(r.getMappedRange()).fill(0x7f800000),r.unmap(),r};this._reconstructedDepth=[n(0),n(1)]}this._latestDepthWrite=this._depthIndex}if(this._path===`temporal`){let i=this._createSharedTexture(`history-0`,n,r,`rgba16float`),a=this._createSharedTexture(`history-1`,n,r,`rgba16float`);this._guideTex.history=[i,a],this._history=[i.gpu,a.gpu];let o=this._createSharedTexture(`locks-0`,n,r,`rgba16float`),s=this._createSharedTexture(`locks-1`,n,r,`rgba16float`);this._guideTex.locks=[o,s],this._locks=[o.gpu,s.gpu];let c=this._createSharedTexture(`reactive-gen`,e,t,`rgba8unorm`);this._guideTex.reactiveGenerated=c,this._reactiveGenerated=c.gpu,this._latestHistoryWrite=this._historyIndex,this._shadingLumaHistory=[this._createTexture(`shading-luma-0`,e,t,`r32float`),this._createTexture(`shading-luma-1`,e,t,`r32float`)];let l=this._createSharedTexture(`shading-signal`,Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2)),`r32float`);this._guideTex.shadingSignal=l,this._shadingSignal=l.gpu;let u=Math.max(1,Math.ceil(e/4)),d=Math.max(1,Math.ceil(t/4)+Math.ceil(t/8));this._shadingBlockMemory=[this._createTexture(`shading-memory-0`,u,d,`rgba32uint`,GPUTextureUsage.COPY_DST),this._createTexture(`shading-memory-1`,u,d,`rgba32uint`,GPUTextureUsage.COPY_DST)],this._shadingMemoryStale=!1}this._guides=this._path===`temporal`||i?this._buildGuides():null}_buildGuides(){let e=this;return{get dilatedMotion(){return e._guideTex.dilatedMotion.handle},get dilatedDepth(){return e._guideTex.dilatedDepth[e._latestDepthWrite].handle},get previousDepth(){return e._guideTex.dilatedDepth[1-e._latestDepthWrite].handle},get disocclusion(){return e._guideTex.masks.handle},get reactive(){return e._guideTex.reactiveGenerated?.handle??null},get shadingChange(){return e._guideTex.shadingSignal?.handle??null},get exposure(){return e._guideTex.exposure?.[e._latestHistoryWrite].handle??null},get lockStatus(){return e._guideTex.locks?.[e._latestHistoryWrite].handle??null},get history(){return e._guideTex.history?.[e._latestHistoryWrite].handle??null}}}_destroyTextures(){var e,t,n,r,i,a,o,s,c,l,u,d;(e=this._output)==null||e.destroy(),this._output=null,this._outputGPU=null,(t=this._easuOutput)==null||t.destroy(),this._easuOutput=null;let f=this._guideTex;(n=f.dilatedMotion)==null||n.destroy(),(r=f.masks)==null||r.destroy(),(i=f.reactiveGenerated)==null||i.destroy(),(a=f.shadingSignal)==null||a.destroy(),(o=f.dilatedDepth)==null||o.forEach(e=>e.destroy()),(s=f.exposure)==null||s.forEach(e=>e.destroy()),(c=f.locks)==null||c.forEach(e=>e.destroy()),(l=f.history)==null||l.forEach(e=>e.destroy()),this._guideTex={dilatedMotion:null,dilatedDepth:null,masks:null,reactiveGenerated:null,shadingSignal:null,exposure:null,locks:null,history:null},this._guides=null,this._guidesPending=!1,this._history=null,this._locks=null,this._dilatedDepth=null,(u=this._reconstructedDepth)==null||u.forEach(e=>e.destroy()),this._reconstructedDepth=null,this._dilatedMotion=null,this._masks=null,this._exposure=null,this._reactiveGenerated=null,this._shadingSignal=null,(d=this._reactiveDummy)==null||d.destroy(),this._reactiveDummy=null,this._shadingLumaHistory&&=(this._shadingLumaHistory.forEach(e=>e.destroy()),null),this._shadingBlockMemory&&=(this._shadingBlockMemory.forEach(e=>e.destroy()),null)}},oo=Object.defineProperty,q=(e,t,n)=>((e,t,n)=>t in e?oo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n)(e,typeof t==`symbol`?t:t+``,n),so=L(F,r,`
@group(0) @binding(1) var sourceTexture : texture_2d<f32>;
@group(0) @binding(2) var momentsOut : texture_storage_2d<rgba16float, write>;
@group(0) @binding(3) var coarseOut : texture_storage_2d<rgba16float, write>;

// Declared here, not in the shared constants chunk: only this standalone pass
// reads it, and touching WGSL_CONSTANTS re-fingerprints every shader.
const FLAG_MOMENTS_YCOCG : u32 = 2048u;

// Per-thread (scalar, scalar²), shared for the workgroup-local reduction.
var<workgroup> tileMoments : array<vec2f, 64>;

fn scalarOf(c : vec3f) -> f32 {
    return select(luma(c), (c.r + 2.0 * c.g + c.b) * 0.25, hasFlag(FLAG_MOMENTS_YCOCG));
}

@compute @workgroup_size(8, 8)
fn main(
    @builtin(global_invocation_id) gid : vec3u,
    @builtin(local_invocation_id) lid : vec3u,
    @builtin(local_invocation_index) lidx : u32,
) {
    let maxCoord = vec2i(C.renderSize) - 1;
    let coord = clamp(vec2i(gid.xy), vec2i(0), maxCoord);
    let s = scalarOf(textureLoad(sourceTexture, coord, 0).rgb);
    let m = vec2f(s, s * s);
    // Out-of-range stores are no-ops, so writing before the guard is safe.
    textureStore(momentsOut, vec2i(gid.xy), vec4f(m, 0.0, 0.0));
    tileMoments[lidx] = m;
    workgroupBarrier();

    // Grid guards sit AFTER the barrier: every invocation must reach it
    // (uniform control flow).
    if (any(vec2f(gid.xy) >= C.renderSize)) { return; }

    //* Coarse Level — 4×4 block means, one writer thread per block.
    if ((lid.x % 4u) != 0u || (lid.y % 4u) != 0u) { return; }
    var sum = vec2f(0.0);
    for (var y = 0u; y < 4u; y++) {
        for (var x = 0u; x < 4u; x++) {
            sum += tileMoments[(lid.y + y) * 8u + lid.x + x];
        }
    }
    let coarseCoord = vec2i(gid.xy) / 4;
    if (any(coarseCoord >= vec2i(textureDimensions(coarseOut)))) { return; }
    textureStore(coarseOut, coarseCoord, vec4f(sum / 16.0, 0.0, 0.0));
}
`),co=class{constructor(e){q(this,`_device`),q(this,`_allocate`),q(this,`_constants`,null),q(this,`_pass`,null),q(this,`_preparing`,null),q(this,`_generation`,0),q(this,`_lost`,!1),q(this,`_space`,`linear`),q(this,`_width`,0),q(this,`_height`,0),q(this,`_moments`,null),q(this,`_coarse`,null),this._device=e.device,this._allocate=e.allocateTexture??eo(e.device)}prepare(){if(this._lost){let e=Promise.reject(Error(`@pmndrs/upscaler: MomentsPass GPU device lost.`));return e.catch(()=>{}),e}if(this._pass&&!this._lost)return Promise.resolve();if(this._preparing)return this._preparing;this._ensureConstants();let e=this._device,t=this._generation;return this._preparing=st.create(e,`moments`,so).then(e=>{if(t!==this._generation||this._lost)throw Error(`MomentsPass preparation cancelled.`);this._pass=e}).catch(e=>{throw t===this._generation&&(this._preparing=null,console.error(`@pmndrs/upscaler: MomentsPass shader preparation failed.`,e)),e}),e.lost.then(()=>{t===this._generation&&(this._lost=!0)}),this._preparing.catch(()=>{}),this._preparing}get isReady(){return this._pass!==null&&!this._lost}_ensureConstants(){return this._constants??=new P(this._device),this._constants}configure(e){let t=this._ensureConstants();this._space=e.space??`linear`,this._width=Math.max(1,Math.floor(e.width)),this._height=Math.max(1,Math.floor(e.height)),t.setRenderSize(this._width,this._height),t.setFlags(this._space===`ycocg`?cn:0),t.upload(),this._destroyOutputs();let n=(e,t,n)=>this._allocate({label:`upscale-${e}`,width:t,height:n,format:`rgba16float`});this._moments=n(`moments`,this._width,this._height),this._coarse=n(`moments-coarse`,Math.max(1,Math.ceil(this._width/4)),Math.max(1,Math.ceil(this._height/4)))}get moments(){if(!this._moments)throw Error(`@pmndrs/upscaler: MomentsPass.configure() first.`);return this._moments.handle}get coarseMoments(){if(!this._coarse)throw Error(`@pmndrs/upscaler: MomentsPass.configure() first.`);return this._coarse.handle}dispatch(e){if(!this.isReady)throw k(this,`MomentsPass`,this._lost?`device-lost`:`preparing`);if(!this._pass||!this._moments||!this._coarse)throw Error(`@pmndrs/upscaler: MomentsPass.configure() must run before dispatch().`);let t=this._pass.createBindGroup([{buffer:this._constants.buffer},e.source.createView(),this._moments.gpu.createView({baseMipLevel:0,mipLevelCount:1}),this._coarse.gpu.createView({baseMipLevel:0,mipLevelCount:1})]),n=this._device.createCommandEncoder({label:`upscale-moments`}),r=n.beginComputePass({label:`upscale-moments`});this._pass.dispatch(r,t,this._width,this._height),r.end(),this._device.queue.submit([n.finish()])}_destroyOutputs(){var e,t;(e=this._moments)==null||e.destroy(),this._moments=null,(t=this._coarse)==null||t.destroy(),this._coarse=null}dispose(){var e;this._generation++,this._preparing=null,this._lost=!1,this._destroyOutputs(),(e=this._constants)==null||e.dispose(),this._constants=null,this._pass=null}},lo=Object.defineProperty,J=(e,t,n)=>((e,t,n)=>t in e?lo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n)(e,typeof t==`symbol`?t:t+``,n);function uo(e){let t=e.backend?.device;if(!t)throw Error(`@pmndrs/upscaler: renderer has no GPUDevice. Await renderer.init() and ensure the WebGPU backend is active (not the WebGL fallback).`);return t}function Y(e,t){let n=e.backend.get(t)?.texture;if(!n)throw Error(`@pmndrs/upscaler: no GPUTexture behind "${t.name||t.uuid}". Render to it once or call renderer.initTexture(texture) before dispatching.`);return n}function es(e){return t=>{let n=new p(t.width,t.height);switch(n.name=t.label,n.colorSpace=``,n.generateMipmaps=!1,t.format){case`r32float`:n.format=w,n.type=E,n.minFilter=T,n.magFilter=T;break;case`rgba8unorm`:n.format=C,n.type=_;break;case`rgba16float`:n.format=C,n.type=y}return e.initTexture(n),{gpu:Y(e,n),handle:n,destroy:()=>n.dispose()}}}var ts=new Map,ns=Object.freeze({x:0,y:0}),X=class{constructor(e){J(this,`settings`,{sharpness:.8,rcasDenoise:!1,maxAccumulation:24,exposure:1,autoExposure:!0,lockThinFeatures:!0,detectShadingChanges:!0,debugView:U.None}),J(this,`unjitteredProjectionMatrix`,new S),J(this,`_renderer`),J(this,`_internal`),J(this,`_core`,null),J(this,`_gpuTiming`),J(this,`_viewSnapshot`,null),J(this,`_frame`,{near:.1,far:1e3,perspective:!0,reversedDepth:!1}),J(this,`_reprojectData`,new Float32Array(8)),J(this,`_prevViewMatrix`,new S),J(this,`_relativeView`,new S),J(this,`_hasPrevView`,!1),J(this,`_frameCamera`,null);let{renderer:t,gpuTiming:n,...r}=e;this._renderer=t,this._gpuTiming=n??!1,this._internal=r}static isSupported(e){return ao.isSupported(e)}init(){return this.prepare()}prepare(){return this._ensureCore().prepare()}get isReady(){return this._core?.isReady??!1}get activeDebugView(){return this._core?.activeDebugView??U.None}_ensureCore(){var e;if(this._core)return this._core;let t=this._renderer,n={...this._internal,device:uo(t),allocateTexture:es(t),gpuTiming:this._gpuTiming,settings:this.settings,_reprojectData:(e=this._internal._crossFrameReconstruct)!=null&&e.cameraCompensated?()=>this._writeReproject():void 0};return this._core=new ao(n),this._core}configure(e){this._ensureCore().configure(e)}get renderWidth(){return this._core?.renderWidth??0}get renderHeight(){return this._core?.renderHeight??0}get displayWidth(){return this._core?.displayWidth??0}get displayHeight(){return this._core?.displayHeight??0}get upscaleRatio(){return this._core?.upscaleRatio??1}get jitterPhaseCount(){return this._core?.jitterPhaseCount??M(1)}get jitter(){return this._core?.jitter??ns}get jitterPrevious(){return this._core?.jitterPrevious??ns}get jitterPhase(){return this._core?.jitterPhase??0}get outputTexture(){if(!this._core)throw Error(`@pmndrs/upscaler: configure() must run before outputTexture is used.`);return this._core.output}get guides(){if(!this._core)throw Error(`@pmndrs/upscaler: guides are only available on the temporal or guides paths, after configure().`);return this._core.guides}get guidesPending(){return this._core?.guidesPending??!1}get gpuTimings(){return this._core?.gpuTimings??ts}get gpuTiming(){return this._gpuTiming}set gpuTiming(e){this._gpuTiming=e,this._core&&(this._core.gpuTiming=e)}get _timer(){return this._core?this._core._timer:null}resetHistory(){var e;(e=this._core)==null||e.resetHistory()}beginFrame(e){this._restoreView(),e.updateProjectionMatrix(),this.unjitteredProjectionMatrix.copy(e.projectionMatrix);let t=this._core,n=t?.beginFrame();!t||!n||(this._viewSnapshot=function(e,t,n,r,i){let a=e.view,o={camera:e,view:a?{...a}:null};if(a!=null&&a.enabled)a.offsetX+=t*a.width/r,a.offsetY+=n*a.height/i;else{let o=a??{enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};o.enabled=!0,o.fullWidth=r,o.fullHeight=i,o.offsetX=t,o.offsetY=n,o.width=r,o.height=i,e.view=o}return e.updateProjectionMatrix(),o}(e,n.x,n.y,t.renderWidth,t.renderHeight))}endFrame(e){this._restoreView()}_restoreView(){this._viewSnapshot&&=(function(e){let{camera:t,view:n}=e;n===null?t.view=null:t.view?Object.assign(t.view,n):t.view={...n},t.updateProjectionMatrix()}(this._viewSnapshot),null)}dispatch(e,t){this._readyCore().dispatch(this._resolveInputs(e),this._frameInfo(t))}dispatchGuides(e,t){let n=this._readyCore(),r={depth:Y(this._renderer,e.depth),velocity:Y(this._renderer,e.velocity),reset:e.reset,resetTexture:e.resetTexture&&Y(this._renderer,e.resetTexture),deltaTime:e.deltaTime};n.dispatchGuides(r,this._frameInfo(t))}dispatchUpscale(e,t){if(!this._core)throw Error(`@pmndrs/upscaler: await init() before dispatchUpscale().`);this._core.dispatchUpscale(this._resolveInputs(e),this._frameInfo(t))}dispose(){var e;(e=this._core)==null||e.dispose(),this._core=null}_readyCore(){if(!this._core)throw k(this,`Upscaler`,`preparing`);return this._core}_resolveInputs(e){let t=this._renderer;return{color:Y(t,e.color),depth:e.depth&&Y(t,e.depth),velocity:e.velocity&&Y(t,e.velocity),reactive:e.reactive&&Y(t,e.reactive),reactiveOpaqueColor:e.reactiveOpaqueColor&&Y(t,e.reactiveOpaqueColor),exposureTexture:e.exposureTexture&&Y(t,e.exposureTexture),preExposureTexture:e.preExposureTexture&&Y(t,e.preExposureTexture),reset:e.reset,resetTexture:e.resetTexture&&Y(t,e.resetTexture),deltaTime:e.deltaTime}}_frameInfo(e){this._frameCamera=e;let t=this._frame;return t.near=e.near,t.far=e.far,t.perspective=e.isPerspectiveCamera===!0,t.reversedDepth=this._renderer.reversedDepthBuffer===!0,t}_writeReproject(){let e=this._frameCamera;e.updateMatrixWorld();let t=e.matrixWorldInverse;this._hasPrevView||this._prevViewMatrix.copy(t);let n=this._relativeView.multiplyMatrices(this._prevViewMatrix,e.matrixWorld).elements,r=this.unjitteredProjectionMatrix.elements,i=e.isPerspectiveCamera===!0,a=this._reprojectData;return a[0]=-n[2],a[1]=-n[6],a[2]=-n[10],a[3]=-n[14],a[4]=1/r[0],a[5]=1/r[5],a[6]=i?r[8]:-r[12],a[7]=i?r[9]:-r[13],this._prevViewMatrix.copy(t),this._hasPrevView=!0,a}},rs=class{constructor(e){J(this,`_renderer`),J(this,`_core`,null),this._renderer=e.renderer}_ensureCore(){return this._core??=new co({device:uo(this._renderer),allocateTexture:es(this._renderer)}),this._core}init(){return this._ensureCore().prepare()}get isReady(){return this._core?.isReady??!1}configure(e){this._ensureCore().configure(e)}get moments(){if(!this._core)throw Error(`@pmndrs/upscaler: MomentsPass.configure() first.`);return this._core.moments}get coarseMoments(){if(!this._core)throw Error(`@pmndrs/upscaler: MomentsPass.configure() first.`);return this._core.coarseMoments}dispatch(e){if(!this._core)throw k(this,`MomentsPass`,`preparing`);this._core.dispatch({source:Y(this._renderer,e.source)})}dispose(){var e;(e=this._core)==null||e.dispose(),this._core=null}};function Z(e){let t=e??f;if(t.isNode===!0){let e=t;return{node:e,setProjection:t=>{typeof e.setProjectionMatrix==`function`&&e.setProjectionMatrix(t)},beginFrame:()=>{}}}let n=t;if(n.velocity?.isNode!==!0)throw TypeError("@pmndrs/upscaler: velocityNode must be a three node or an object with a `velocity` node (e.g. MotionVectors.for(renderer) from @pmndrs/motion-vectors/three).");return{node:n.velocity,setProjection:e=>{n.projectionMatrix=e},beginFrame:()=>n.beginFrame?.call(n)}}var is=class{constructor(e,t={}){J(this,`upscaler`),J(this,`_renderer`),J(this,`_velocity`),J(this,`_mrtFull`),J(this,`_mrtColorOnly`,N({output:c})),J(this,`_quad`),J(this,`_quadMaterial`),J(this,`_rt`,null),J(this,`_readyUniform`,d(0)),J(this,`_path`,`temporal`),J(this,`_reactive`,null),J(this,`_reactiveOpaque`,null),J(this,`_resetSignal`,null),this._renderer=e,this._velocity=Z(t.velocityNode),this._mrtFull=N({output:c,velocity:this._velocity.node}),this.upscaler=new X({renderer:e,gpuTiming:t.gpuTiming}),t.shareVelocityMatrix!==!1&&this._velocity.setProjection(this.upscaler.unjitteredProjectionMatrix),this._quadMaterial=new m,this._quadMaterial.depthTest=!1,this._quadMaterial.depthWrite=!1,this._quadMaterial.fog=!1,this._quadMaterial.transparent=!0,this._quadMaterial.blending=0,this._quad=new ct(this._quadMaterial)}init(){return this.upscaler.init()}get renderTarget(){return this._rt}get outputTexture(){return this.upscaler.outputTexture}configure(e){var t;if(e.path===`guides`)throw Error(`@pmndrs/upscaler: UpscalePass presents an upscaled image — the 'guides' path produces none. Drive Upscaler directly (configure + dispatchGuides).`);this._path=e.path??`temporal`;let n=e.ratio??W(e.quality??H.Quality);this.upscaler.configure({displayWidth:e.displayWidth,displayHeight:e.displayHeight,customUpscaleRatio:n,path:this._path});let r=this.upscaler.renderWidth,i=this.upscaler.renderHeight,a=this._path===`temporal`;(t=this._rt)==null||t.dispose();let o=new x(r,i);o.type=E,this._rt=new ee(r,i,{count:a?2:1,type:y,depthTexture:o}),this._rt.textures[0].name=`output`,a&&(this._rt.textures[1].name=`velocity`),this._quadMaterial.colorNode=g(u(this._rt.textures[0]),u(this.upscaler.outputTexture),this._readyUniform),this._quadMaterial.needsUpdate=!0}draw(e,t,n){var r;let i=this._rt;if(!i)return;let a=this._path===`temporal`;this._readyUniform.value=+!!this.upscaler.isReady,this.upscaler.isReady&&this.upscaler.beginFrame(t),a&&this._velocity.beginFrame(),this._renderer.setMRT(a?this._mrtFull:this._mrtColorOnly),this._renderer.setRenderTarget(i),this._renderer.render(e,t),this._renderer.setRenderTarget(null),this._renderer.setMRT(null),this.upscaler.isReady&&a&&((r=this._resetSignal)==null||r.update(i,t)),this.upscaler.isReady&&this.upscaler.endFrame(t),this.upscaler.isReady&&this.upscaler.dispatch({color:i.textures[0],depth:i.depthTexture??void 0,velocity:a?i.textures[1]:void 0,reactive:this._reactive??void 0,reactiveOpaqueColor:this._reactiveOpaque??void 0,resetTexture:a?this._resetSignal?.texture:void 0,deltaTime:n},t)}present(){if(this._path!==`temporal`||this.upscaler.activeDebugView===U.None){this._quad.render(this._renderer);return}let e=this._renderer.toneMapping;this._renderer.toneMapping=0;try{this._quad.render(this._renderer)}finally{this._renderer.toneMapping=e}}renderScene(e,t,n){this.draw(e,t,n),this.present()}applySettings(e){Object.assign(this.upscaler.settings,e)}setReactiveMask(e){this._reactive=e}setReactiveOpaqueColor(e){this._reactiveOpaque=e}setResetSignal(e){this._resetSignal=e}dispose(){var e;(e=this._rt)==null||e.dispose(),this._rt=null,this._quadMaterial.dispose(),this.upscaler.dispose()}};function as(e){let t=e?.passNode;if(t&&typeof t.getResolutionScale==`function`)return{kind:`pass`,scale:t.getResolutionScale()};let n=(e?.value??e?.renderTarget?.texture)?.image;return n&&n.width>0&&n.height>0?{kind:`texture`,width:n.width,height:n.height}:null}function os(e,t,n){return t?.kind===`texture`?{width:t.width,height:t.height}:t?.kind===`pass`?{width:Math.max(1,Math.floor(e.width*t.scale)),height:Math.max(1,Math.floor(e.height*t.scale))}:di(e.width,e.height,n)}var ss=new v,cs=class extends un{constructor(e,t,n){let r=os({width:1,height:1},as(t),n);super(e,r.width,r.height,{type:y,depthBuffer:!1}),J(this,`isRenderResolutionInputNode`,!0),J(this,`_reference`),J(this,`_ratio`),this._reference=t,this._ratio=n}syncType(e){let t=e.getOutputBufferType()===1015?E:y;return this.renderTarget.texture.type=t,t}setup(e){return this.syncType(e.renderer),super.setup(e)}syncSize(e){let t=e.getOutputRenderTarget?.call(e),n=os(t?.isXRRenderTarget===!0?{width:t.width,height:t.height}:e.getDrawingBufferSize(ss),as(this._reference),this._ratio);return(n.width!==this.width||n.height!==this.height)&&(this.width=n.width,this.height=n.height,this.renderTarget.setSize(n.width,n.height)),n}updateBefore(e){return this.syncSize(e.renderer),super.updateBefore(e)}};function ls(e,t,n){return e.isSampleNode||e.isTextureNode||e.isPassNode?l(e):new cs(o(e),t,n)}var us=function(e){let t=e.OnBeforeRenderPipeline,n=e.OnAfterRenderPipeline;return typeof t!=`function`||typeof n!=`function`?null:{onBefore:t,onAfter:n}}(e),ds=!1,ec=!1,tc=!1,Q=e=>e.ratio??W(e.quality??H.Quality),$=class extends h{constructor(e,t,n,r,i={}){super(`vec4`),J(this,`isFSR3Node`,!0),J(this,`_color`),J(this,`_depth`),J(this,`_velocity`),J(this,`_velocitySource`),J(this,`_reactive`),J(this,`_reactiveOpaqueColor`),J(this,`_exposureTexture`),J(this,`_resetTexture`),J(this,`_guidesNode`),J(this,`_camera`),J(this,`_options`),J(this,`_jitter`),J(this,`_jitterActive`),J(this,`_warnedMissingInputs`,!1),J(this,`_frameOpen`,!1),J(this,`_output`,new v),J(this,`_input`,new v),J(this,`_jitterUniform`,d(new v)),J(this,`_upscaler`,null),J(this,`_configured`,!1),J(this,`_textureNode`,null),J(this,`_lastTime`,0),J(this,`_readyUniform`,d(0)),J(this,`_pipelineHooks`,{before:()=>{var e;if(this._frameOpen||!this._configured||!((e=this._upscaler)!=null&&e.isReady)){this._jitterUniform.value.set(0,0);return}this._frameOpen=!0,this._upscaler.beginFrame(this._camera),this._velocitySource.beginFrame();let t=this._upscaler.jitter;this._jitterUniform.value.set(t.x,t.y)},after:()=>{this._frameOpen&&(this._frameOpen=!1,this._upscaler.endFrame(this._camera))}}),this.updateBeforeType=s.FRAME,this._color=e,this._depth=t,this._velocity=n,this._velocitySource=Z(i.velocityNode),this._reactive=i.reactive??null,this._reactiveOpaqueColor=i.reactiveOpaqueColor??null,this._exposureTexture=i.exposureTexture??null,this._resetTexture=i.resetTexture??null,this._guidesNode=i.guides??null,this._camera=r,this._options=i,this._jitter=i.jitter??!0,this._jitterActive=this._jitter}get upscaler(){return this._upscaler}get jitterNode(){return this._jitterUniform}setup(e){let t=e.renderer;this._upscaler||(this._guidesNode?(this._upscaler=this._guidesNode._acquireUpscaler(t),this._options.gpuTiming!==void 0&&(this._upscaler.gpuTiming=this._options.gpuTiming)):this._upscaler=new X({renderer:t,gpuTiming:this._options.gpuTiming}),this._jitter&&this._velocitySource.setProjection(this._upscaler.unjitteredProjectionMatrix));let n=e.getNodeProperties(this);if(this._guidesNode&&(n.guidesNode=this._guidesNode),n.colorNode=this._color,this._depth&&(n.depthNode=this._depth),this._velocity&&(n.velocityNode=this._velocity),this._reactive&&(n.reactiveNode=this._reactive),this._reactiveOpaqueColor&&(n.reactiveOpaqueColorNode=this._reactiveOpaqueColor),this._exposureTexture&&(n.exposureNode=this._exposureTexture),this._resetTexture&&(n.resetNode=this._resetTexture),this._jitter&&this._installJitterHooks(e.context),!this._configured){t.getDrawingBufferSize(this._output);let e=Q(this._options),n=di(this._output.x,this._output.y,e);this._input.set(n.width,n.height),this._configureUpscaler()}return this._textureNode||=a(this,this._upscaler.outputTexture),g(this._color,this._textureNode,this._readyUniform)}_installJitterHooks(e){let t=function(e,t,n,r){let i=e?.renderPipeline;if(!i)return`none`;if(r){let i=e.renderPipelineState;if(i){if(i.viewOffsetOwner===t)return`installed`;if(i.viewOffsetOwner)return`conflict`;i.viewOffsetOwner=t}return r.onBefore(n.before),r.onAfter(n.after),`events`}let a=i.context;return a?a.onBeforeRenderPipeline===n.before?`installed`:a.onBeforeRenderPipeline||a.onAfterRenderPipeline?`conflict`:(a.onBeforeRenderPipeline=n.before,a.onAfterRenderPipeline=n.after,`legacy`):`none`}(e,this,this._pipelineHooks,us);this._setJitterActive(t!==`conflict`&&t!==`none`),!us&&!ds&&(ds=!0,console.warn(`@pmndrs/upscaler: this three.js version predates the r186 render-pipeline events (OnBeforeRenderPipeline/OnAfterRenderPipeline). Support for three r184/r185 is deprecated and will be removed — please upgrade to three r186+.`)),t===`none`&&!tc?(tc=!0,console.warn(`@pmndrs/upscaler: upscale() was built outside a RenderPipeline output graph (or inside another node's private material), so it cannot jitter the camera — running without jitter (no reconstruction beyond render resolution). Make it part of RenderPipeline.outputNode, or pass { jitter: false } to silence this.`)):t===`conflict`&&!ec&&(ec=!0,console.warn(`@pmndrs/upscaler: another node in this RenderPipeline (e.g. traa()/taau()) already jitters the camera, so upscale() will NOT apply its own jitter (no reconstruction beyond render resolution). Stacking a temporal AA with the upscaler is unsupported — double jitter/double history smears — and the upscaler already anti-aliases: remove the other temporal AA node.`))}_setJitterActive(e){e!==this._jitterActive&&(this._jitterActive=e,this._velocitySource.setProjection(e?this._upscaler.unjitteredProjectionMatrix:null),e||this._jitterUniform.value.set(0,0),this._configured&&this._configureUpscaler())}_configureUpscaler(){this._upscaler.configure({displayWidth:Math.max(1,Math.round(this._output.x)),displayHeight:Math.max(1,Math.round(this._output.y)),renderWidth:Math.max(1,Math.floor(this._input.x)),renderHeight:Math.max(1,Math.floor(this._input.y)),path:this._options.path,jitter:this._jitterActive,depthMode:this._options.depthMode}),this._configured=!0,this._textureNode&&(this._textureNode.value=this._upscaler.outputTexture)}_texture(e){return e?.value??e?.renderTarget?.texture??e?.passNode?.renderTarget?.texture??null}updateBefore(e){var t,n;let r=e.renderer;if(this._readyUniform.value=(t=this._upscaler)!=null&&t.isReady?1:0,!((n=this._upscaler)!=null&&n.isReady))return;let i=this._texture(this._color);if(!i)return;let a=(this._options.path??`temporal`)===`temporal`,o=this._depth?this._texture(this._depth):null,s=this._velocity?this._texture(this._velocity):null,c;if(a&&(!o||!s)){this._warnedMissingInputs||(this._warnedMissingInputs=!0,console.warn(`@pmndrs/upscaler: upscale() temporal path needs depth + velocity texture nodes; none resolved, so the node emits nothing. Pass them, or use upscaleSpatial(color) for a color-only spatial upscale.`));return}try{c=Y(r,i)}catch{return}r.getDrawingBufferSize(this._output);let l=Math.round(this._output.x)!==this._upscaler.displayWidth||Math.round(this._output.y)!==this._upscaler.displayHeight,u=c.width!==this._upscaler.renderWidth||c.height!==this._upscaler.renderHeight;(l||u)&&(this._input.set(c.width,c.height),this._configureUpscaler());let d=typeof performance<`u`?performance.now():0,f=this._lastTime?Math.min((d-this._lastTime)/1e3,.1):1/60;this._lastTime=d;let p=this._reactive?this._texture(this._reactive):null,m=this._reactiveOpaqueColor?this._texture(this._reactiveOpaqueColor):null,h=this._exposureTexture?this._texture(this._exposureTexture):null,g=this._resetTexture?this._texture(this._resetTexture):null,_={color:i,depth:o??void 0,velocity:s??void 0,reactive:p??void 0,reactiveOpaqueColor:m??void 0,exposureTexture:h??void 0,resetTexture:g??void 0,deltaTime:f};this._guidesNode&&this._upscaler.guidesPending?this._upscaler.dispatchUpscale(_,this._camera):this._upscaler.dispatch(_,this._camera)}dispose(){var e;(e=this._upscaler)==null||e.dispose();for(let e of[this._color,this._reactive,this._reactiveOpaqueColor])e instanceof cs&&e.dispose();super.dispose()}},nc=(e,t,n,r,i={})=>{let a=t??n,s=Q(i),c=e=>e?ls(e,a,s):void 0;return o(new $(c(e),t,n,r,{...i,reactive:c(i.reactive),reactiveOpaqueColor:c(i.reactiveOpaqueColor)}))},rc={isCamera:!0,near:.1,far:2e3,isPerspectiveCamera:!1},ic=(e,t={})=>o(new $(ls(e,null,Q(t)),null,null,rc,{...t,path:`spatial`,jitter:!1})),ac=(e,t,n={})=>{let r=Q(n),a=i(e,t);return a.setMRT(N({output:c,velocity:Z(n.velocityNode).node})),a.setResolutionScale(1/r),nc(a.getTextureNode(`output`),a.getTextureNode(`depth`),a.getTextureNode(`velocity`),t,{jitter:!0,...n})},oc=class extends h{constructor(e,t,n,r={}){super(`vec4`),J(this,`isTemporalGuidesNode`,!0),J(this,`_depth`),J(this,`_velocity`),J(this,`_camera`),J(this,`_gpuTiming`),J(this,`_resetTexture`),J(this,`_depthMode`),J(this,`_upscaler`,null),J(this,`_linked`,!1),J(this,`_guideNodes`,new Map),J(this,`_warnedNull`,new Set),J(this,`_placeholder`,null),J(this,`_size`,new v),J(this,`_lastTime`,0),this.updateBeforeType=s.FRAME,this._depth=e,this._velocity=t,this._camera=n,this._gpuTiming=r.gpuTiming,this._resetTexture=r.resetTexture??null,this._depthMode=r.depthMode}get upscaler(){return this._upscaler}getTextureNode(e){let t=this._guideNodes.get(e);return t===void 0&&(t=a(this,this._guideTexture(e)??this._placeholderTexture()),this._guideNodes.set(e,t)),t}_acquireUpscaler(e){return this._upscaler||=new X({renderer:e,gpuTiming:this._gpuTiming}),this._linked=!0,this._upscaler}setup(e){let t=e.renderer;this._upscaler||(this._upscaler=new X({renderer:t,gpuTiming:this._gpuTiming}),t.getDrawingBufferSize(this._size),this._configureStandalone(this._size.x,this._size.y));let n=e.getNodeProperties(this);return n.depthNode=this._depth,n.velocityNode=this._velocity,this._resetTexture&&(n.resetNode=this._resetTexture),this._refreshGuideNodes(),this.getTextureNode(`disocclusion`)}updateBefore(e){let t=e.renderer,n=this._upscaler;if(!(n!=null&&n.isReady))return;let r=this._texture(this._depth),i=this._texture(this._velocity),a;if(!r||!i)return;try{a=Y(t,r)}catch{return}if(this._linked){try{n.guides}catch{return}if(n.guidesPending)return}else(a.width!==n.renderWidth||a.height!==n.renderHeight)&&this._configureStandalone(a.width,a.height);let o=typeof performance<`u`?performance.now():0,s=this._lastTime?Math.min((o-this._lastTime)/1e3,.1):1/60;this._lastTime=o;let c=this._resetTexture?this._texture(this._resetTexture):null;n.dispatchGuides({depth:r,velocity:i,resetTexture:c??void 0,deltaTime:s},this._camera),this._refreshGuideNodes()}dispose(){var e,t;this._linked||(e=this._upscaler)==null||e.dispose(),(t=this._placeholder)==null||t.dispose(),super.dispose()}_configureStandalone(e,t){this._upscaler.configure({displayWidth:Math.max(1,Math.round(e)),displayHeight:Math.max(1,Math.round(t)),renderWidth:Math.max(1,Math.round(e)),renderHeight:Math.max(1,Math.round(t)),path:`guides`,depthMode:this._depthMode})}_texture(e){return e?.value??e?.renderTarget?.texture??e?.passNode?.renderTarget?.texture??null}_guideTexture(e){if(!this._upscaler)return null;try{return this._upscaler.guides[e]}catch{return null}}_placeholderTexture(){return this._placeholder||(this._placeholder=new b(new Float32Array([0]),1,1,1028,1015),this._placeholder.minFilter=1003,this._placeholder.magFilter=1003,this._placeholder.needsUpdate=!0),this._placeholder}_refreshGuideNodes(){for(let[e,t]of this._guideNodes){let n=this._guideTexture(e);n?t.value=n:!this._linked&&!this._warnedNull.has(e)&&this._guideTexture(`dilatedMotion`)&&(this._warnedNull.add(e),console.warn(`@pmndrs/upscaler: guide product '${e}' is null on the guides-only path — late products need the full temporal pipeline. Link the node via upscale(color, depth, velocity, camera, { guides }).`))}}},sc=(e,t,n,r={})=>o(new oc(e,t,n,r));export{U as DebugView,rt as JitterSequence,rs as MomentsPass,li as QUALITY_MODE_RATIOS,H as QualityMode,oc as TemporalGuidesNode,is as UpscalePass,X as Upscaler,$ as UpscalerNode,tt as UpscalerNotReadyError,j as generateJitterSequence,M as getJitterPhaseCount,W as getQualityModeRatio,ui as getRenderResolution,A as halton,sc as temporalGuides,nc as upscale,ac as upscaleScene,ic as upscaleSpatial};