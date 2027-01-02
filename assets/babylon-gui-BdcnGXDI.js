import{n,r}from"./rolldown-runtime-tkvu1Uhr.js";import{_f as t,vf as s}from"./babylon-accessibility-CXfkd7Z-.js";var ee=r({fluentPixelShaderWGSL:()=>o}),i,a,o,e=n((()=>{s(),i=`fluentPixelShader`,a=`varying vUV: vec2f;uniform albedoColor: vec4f;
#ifdef INNERGLOW
uniform innerGlowColor: vec4f;
#endif
#ifdef BORDER
varying scaleInfo: vec2f;uniform edgeSmoothingValue: f32;uniform borderMinValue: f32;
#endif
#ifdef HOVERLIGHT
varying worldPosition: vec3f;uniform hoverPosition: vec3f;uniform hoverColor: vec4f;uniform hoverRadius: f32;
#endif
#ifdef TEXTURE
uniform textureMatrix: mat4x4f;var albedoSamplerSampler: sampler;var albedoSampler: texture_2d<f32>;
#endif
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var albedo: vec3f=uniforms.albedoColor.rgb;var alpha: f32=uniforms.albedoColor.a;
#ifdef TEXTURE
let finalUV: vec2f=(uniforms.textureMatrix*vec4f(input.vUV,1.0,0.0)).xy;albedo=textureSample(albedoSampler,albedoSamplerSampler,finalUV).rgb;
#endif
#ifdef HOVERLIGHT
let pointToHover: f32=(1.0-clamp(length(uniforms.hoverPosition-input.worldPosition)/uniforms.hoverRadius,0.0,1.0))*uniforms.hoverColor.a;albedo=clamp(albedo+uniforms.hoverColor.rgb*pointToHover,vec3f(0.0),vec3f(1.0));
#else
let pointToHover: f32=1.0;
#endif
#ifdef BORDER
let borderPower: f32=10.0;let inverseBorderPower: f32=1.0/borderPower;var borderColor: vec3f=albedo*borderPower;let distanceToEdge: vec2f=abs(input.vUV-vec2f(0.5))*2.0;let borderValue: f32=max(
smoothstep(input.scaleInfo.x-uniforms.edgeSmoothingValue,input.scaleInfo.x+uniforms.edgeSmoothingValue,distanceToEdge.x),
smoothstep(input.scaleInfo.y-uniforms.edgeSmoothingValue,input.scaleInfo.y+uniforms.edgeSmoothingValue,distanceToEdge.y)
);borderColor=borderColor*borderValue*max(uniforms.borderMinValue*inverseBorderPower,pointToHover);albedo+=borderColor;alpha=max(alpha,borderValue);
#endif
#ifdef INNERGLOW
var uvGlow: vec2f=(input.vUV-vec2f(0.5))*(uniforms.innerGlowColor.a*2.0);uvGlow=uvGlow*uvGlow;uvGlow=uvGlow*uvGlow;albedo+=mix(vec3f(0.0),uniforms.innerGlowColor.rgb,uvGlow.x+uvGlow.y);
#endif
fragmentOutputs.color=vec4f(albedo,alpha);}
`,t.ShadersStoreWGSL[i]||(t.ShadersStoreWGSL[i]=a),o={name:i,shader:a}})),te=r({fluentVertexShaderWGSL:()=>u}),c,l,u,ne=n((()=>{s(),c=`fluentVertexShader`,l=`attribute position: vec3f;attribute normal: vec3f;attribute uv: vec2f;uniform world: mat4x4f;uniform viewProjection: mat4x4f;varying vUV: vec2f;
#ifdef BORDER
varying scaleInfo: vec2f;uniform borderWidth: f32;uniform scaleFactor: vec3f;
#endif
#ifdef HOVERLIGHT
varying worldPosition: vec3f;
#endif
@vertex
fn main(input: VertexInputs)->FragmentInputs {vertexOutputs.vUV=vertexInputs.uv;
#ifdef BORDER
var scale: vec3f=uniforms.scaleFactor;let minScale: f32=min(min(scale.x,scale.y),scale.z);let maxScale: f32=max(max(scale.x,scale.y),scale.z);let minOverMiddleScale: f32=minScale/(scale.x+scale.y+scale.z-minScale-maxScale);let areaYZ: f32=scale.y*scale.z;let areaXZ: f32=scale.x*scale.z;let areaXY: f32=scale.x*scale.y;var scaledBorderWidth: f32=uniforms.borderWidth;if (abs(vertexInputs.normal.x)==1.0) {scale.x=scale.y;scale.y=scale.z;if (areaYZ>areaXZ && areaYZ>areaXY) {scaledBorderWidth*=minOverMiddleScale;}} else if (abs(vertexInputs.normal.y)==1.0) {scale.x=scale.z;if (areaXZ>areaXY && areaXZ>areaYZ) {scaledBorderWidth*=minOverMiddleScale;}} else {if (areaXY>areaYZ && areaXY>areaXZ) {scaledBorderWidth*=minOverMiddleScale;}}
let scaleRatio: f32=min(scale.x,scale.y)/max(scale.x,scale.y);if (scale.x>scale.y) {vertexOutputs.scaleInfo=vec2f(1.0-scaledBorderWidth*scaleRatio,1.0-scaledBorderWidth);} else {vertexOutputs.scaleInfo=vec2f(1.0-scaledBorderWidth,1.0-scaledBorderWidth*scaleRatio);}
#endif
let worldPos: vec4f=uniforms.world*vec4f(vertexInputs.position,1.0);
#ifdef HOVERLIGHT
vertexOutputs.worldPosition=worldPos.xyz;
#endif
vertexOutputs.position=uniforms.viewProjection*worldPos;}
`,t.ShadersStoreWGSL[c]||(t.ShadersStoreWGSL[c]=l),u={name:c,shader:l}})),d=r({fluentBackplatePixelShaderWGSL:()=>m}),f,p,m,re=n((()=>{s(),f=`fluentBackplatePixelShader`,p=`uniform cameraPosition: vec3f;varying vPosition: vec3f;varying vNormal: vec3f;varying vUV: vec2f;varying vTangent: vec3f;varying vBinormal: vec3f;varying vColor: vec4f;varying vExtra1: vec4f;varying vExtra2: vec4f;varying vExtra3: vec4f;uniform _Filter_Width_: f32;uniform _Base_Color_: vec4f;uniform _Line_Color_: vec4f;uniform _Rate_: f32;uniform _Highlight_Color_: vec4f;uniform _Highlight_Width_: f32;uniform _Highlight_: f32;uniform _Iridescence_Intensity_: f32;uniform _Iridescence_Edge_Intensity_: f32;uniform _Fade_Out_: f32;uniform _Reflected_: f32;uniform _Frequency_: f32;uniform _Vertical_Offset_: f32;var _Blob_Texture_Sampler: sampler;var _Blob_Texture_: texture_2d<f32>;var _Iridescent_Map_Sampler: sampler;var _Iridescent_Map_: texture_2d<f32>;fn roundRectFragment(radius: f32,lineWidth: f32,lineColor: vec4f,filterWidth: f32,uv: vec2f,rectParms: vec4f,fillColor: vec4f)->vec4f {let d: f32=length(max(abs(uv)-rectParms.xy,vec2f(0.0)));let dx: f32=max(fwidth(d)*filterWidth,0.00001);let g: f32=min(rectParms.z,rectParms.w);let dgrad: f32=max(fwidth(g)*filterWidth,0.00001);let insideRect: f32=clamp(g/dgrad,0.0,1.0);let inner: f32=clamp((d+dx*0.5-max(radius-lineWidth,d-dx*0.5))/dx,0.0,1.0);return clamp(mix(fillColor,lineColor,inner),vec4f(0.0),vec4f(1.0))*insideRect;}
fn blobFragment(blobInfo1: vec4f,blobInfo2: vec4f)->vec4f {let k1: f32=dot(blobInfo1.xy,blobInfo1.xy);let k2: f32=dot(blobInfo2.xy,blobInfo2.xy);var closer: vec3f;if (k1<k2) {closer=vec3f(k1,blobInfo1.z,blobInfo1.w);} else {closer=vec3f(k2,blobInfo2.z,blobInfo2.w);}
let blobUV: vec2f=vec2f(sqrt(closer.x),1.0-closer.y);return closer.z*textureSample(_Blob_Texture_,_Blob_Texture_Sampler,blobUV)*clamp(1.0-closer.x,0.0,1.0);}
fn lineFragment(baseColor: vec4f,highlightColor: vec4f,highlightWidth: f32,lineVertex: vec3f,highlight: f32)->vec4f {let k2: f32=1.0-clamp(abs(lineVertex.y/highlightWidth),0.0,1.0);return mix(baseColor,highlightColor,highlight*k2);}
fn scaleRGB(color: vec4f,scalar: f32)->vec4f {return vec4f(scalar,scalar,scalar,1.0)*color;}
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#ifdef BLOB_ENABLE
let blobColor: vec4f=blobFragment(input.vExtra2,input.vExtra3);
#else
let blobColor: vec4f=vec4f(0.0);
#endif
let lineColor: vec4f=lineFragment(uniforms._Line_Color_,uniforms._Highlight_Color_,uniforms._Highlight_Width_,input.vTangent,uniforms._Highlight_);let incident: vec3f=normalize(input.vPosition-uniforms.cameraPosition);let reflected: vec3f=reflect(incident,input.vBinormal);var reflectedResult: f32=dot(input.vNormal,incident);if (uniforms._Reflected_>0.5) {reflectedResult=dot(incident,reflected);}
let iridescentU: f32=fract((reflectedResult*uniforms._Frequency_+1.0)*0.5+input.vUV.y*uniforms._Vertical_Offset_);let iridescentUV: vec2f=vec2f(iridescentU,0.5);
#ifdef IRIDESCENT_MAP_ENABLE
let iridescentColor: vec4f=textureSample(_Iridescent_Map_,_Iridescent_Map_Sampler,iridescentUV);
#else
let iridescentColor: vec4f=vec4f(0.0);
#endif
let lineAndIridescent: vec4f=lineColor+vec4f(scaleRGB(iridescentColor,uniforms._Iridescence_Edge_Intensity_).rgb,0.0);let fillAndIridescent: vec4f=uniforms._Base_Color_+vec4f(scaleRGB(iridescentColor,uniforms._Iridescence_Intensity_).rgb,0.0);var lineOpaque: vec4f=lineAndIridescent;lineOpaque.a=1.0;let fillWithBlob: vec4f=blobColor+(1.0-blobColor.a)*fillAndIridescent;let color: vec4f=uniforms._Fade_Out_*roundRectFragment(input.vColor.r,input.vColor.g,lineOpaque,uniforms._Filter_Width_,input.vUV,input.vExtra1,fillWithBlob);if (color.a<0.001) {discard;}
fragmentOutputs.color=color;}
`,t.ShadersStoreWGSL[f]||(t.ShadersStoreWGSL[f]=p),m={name:f,shader:p}})),ie=r({fluentBackplateVertexShaderWGSL:()=>_}),h,g,_,ae=n((()=>{s(),h=`fluentBackplateVertexShader`,g=`uniform world: mat4x4f;uniform viewProjection: mat4x4f;uniform cameraPosition: vec3f;attribute position: vec3f;attribute normal: vec3f;
#ifdef TANGENT
attribute tangent: vec3f;
#endif
uniform _Radius_: f32;uniform _Line_Width_: f32;uniform _Absolute_Sizes_: f32;uniform _Filter_Width_: f32;uniform _Radius_Top_Left_: f32;uniform _Radius_Top_Right_: f32;uniform _Radius_Bottom_Left_: f32;uniform _Radius_Bottom_Right_: f32;uniform _Blob_Position_: vec3f;uniform _Blob_Intensity_: f32;uniform _Blob_Near_Size_: f32;uniform _Blob_Far_Size_: f32;uniform _Blob_Near_Distance_: f32;uniform _Blob_Far_Distance_: f32;uniform _Blob_Fade_Length_: f32;uniform _Blob_Pulse_: f32;uniform _Blob_Fade_: f32;uniform _Blob_Position_2_: vec3f;uniform _Blob_Near_Size_2_: f32;uniform _Blob_Pulse_2_: f32;uniform _Blob_Fade_2_: f32;uniform _Rate_: f32;uniform _Highlight_Transform_: vec4f;uniform _Angle_: f32;uniform _Use_Global_Left_Index_: f32;uniform _Use_Global_Right_Index_: f32;uniform Global_Left_Index_Tip_Position: vec4f;uniform Global_Right_Index_Tip_Position: vec4f;varying vPosition: vec3f;varying vNormal: vec3f;varying vUV: vec2f;varying vTangent: vec3f;varying vBinormal: vec3f;varying vColor: vec4f;varying vExtra1: vec4f;varying vExtra2: vec4f;varying vExtra3: vec4f;fn pickDir(degrees: f32,dirX: vec3f,dirY: vec3f)->vec3f {let angle: f32=degrees*3.14159/180.0;return cos(angle)*dirX+sin(angle)*dirY;}
fn moveVerts(anisotropy: f32,p: vec3f,radius: f32)->array<vec4f,2> {let uv: vec2f=p.xy*2.0+vec2f(0.5);let center: vec2f=clamp(uv,vec2f(0.0),vec2f(1.0));let delta: vec2f=uv-center;let r2: vec2f=2.0*vec2f(radius/anisotropy,radius);let newUV: vec2f=center+r2*(uv-2.0*center+vec2f(0.5));let newP: vec3f=vec3f(newUV-vec2f(0.5),p.z);let radialGradient: f32=1.0-length(delta)*2.0;let radialDir: vec3f=vec3f(delta*r2,0.0);return array<vec4f,2>(vec4f(newP,radialGradient),vec4f(newUV,radialDir.xy));}
fn relativeOrAbsoluteDetail(nominalRadius: f32,nominalLineWidth: f32,absoluteMeasurements: f32,height: f32)->vec2f {var scale: f32=1.0;if (absoluteMeasurements>0.5) {scale=1.0/height;}
return vec2f(nominalRadius*scale,nominalLineWidth*scale);}
fn edgeAAVertex(
positionWorld: vec3f,
positionObject: vec3f,
normalObject: vec3f,
eye: vec3f,
radialGradient: f32,
tangentObject: vec3f
)->vec2f {let incident: vec3f=eye-positionWorld;let tangentWorld: vec3f=(uniforms.world*vec4f(tangentObject,0.0)).xyz;var g: f32=1.0;if (dot(tangentWorld,incident)<0.0) {g=0.0;}
if (normalObject.z==0.0) {if (positionObject.z>0.0) {return vec2f(g,1.0);}
return vec2f(1.0,g);}
return vec2f(g+(1.0-g)*radialGradient,1.0);}
fn pickRadius(radius: f32,topLeft: f32,topRight: f32,bottomLeft: f32,bottomRight: f32,positionObject: vec3f)->f32 {var result: f32;if (positionObject.x<0.0) {if (positionObject.y>0.0) {result=topLeft;} else {result=bottomLeft;}} else {if (positionObject.y>0.0) {result=topRight;} else {result=bottomRight;}}
return result*radius;}
fn blobVertex(
positionWorld: vec3f,
normalWorld: vec3f,
tangentWorld: vec3f,
binormalWorld: vec3f,
blobPosition: vec3f,
intensity: f32,
blobNearSize: f32,
blobFarSize: f32,
blobNearDistance: f32,
blobFarDistance: f32,
blobFadeLength: f32,
blobPulse: f32,
blobFade: f32
)->vec4f {let delta: vec3f=blobPosition-positionWorld;let dist: f32=dot(normalWorld,delta);let lerpValue: f32=clamp((abs(dist)-blobNearDistance)/(blobFarDistance-blobNearDistance),0.0,1.0);let fadeValue: f32=1.0-clamp((abs(dist)-blobFarDistance)/blobFadeLength,0.0,1.0);let size: f32=blobNearSize+(blobFarSize-blobNearSize)*lerpValue;let blobXY: vec2f=vec2f(dot(delta,tangentWorld),dot(delta,binormalWorld))/(0.0001+size);let fade: f32=fadeValue*intensity*blobFade;let distance: f32=(lerpValue*0.5+0.5)*(1.0-blobPulse);return vec4f(blobXY.x,blobXY.y,distance,fade);}
fn roundRectVertex(uv: vec2f,radius: f32,margin: f32,anisotropy: f32,gradient1: f32,gradient2: f32)->array<vec4f,2> {let scaleXY: vec2f=vec2f(anisotropy,1.0);let lineUV: vec2f=uv-vec2f(0.5);let rectUV: vec2f=lineUV*scaleXY;let rectParms: vec4f=vec4f(scaleXY*0.5-vec2f(radius)-vec2f(margin),gradient1,gradient2);return array<vec4f,2>(vec4f(rectUV,lineUV),rectParms);}
fn lineVertex(uv: vec2f,time: f32,rate: f32,highlightTransform: vec4f)->vec3f {let angle2: f32=(rate*time)*2.0*3.1416;let sinAngle2: f32=sin(angle2);let cosAngle2: f32=cos(angle2);let xformUV: vec2f=uv*highlightTransform.xy+highlightTransform.zw;return vec3f(0.0,cosAngle2*xformUV.x-sinAngle2*xformUV.y,0.0);}
@vertex
fn main(input: VertexInputs)->FragmentInputs {let normalWorld: vec3f=normalize((uniforms.world*vec4f(vertexInputs.normal,0.0)).xyz);let tangentWorld: vec3f=(uniforms.world*vec4f(vec3f(1.0,0.0,0.0),0.0)).xyz;let tangentLength: f32=length(tangentWorld);let tangentWorldN: vec3f=tangentWorld/tangentLength;let binormalWorld: vec3f=(uniforms.world*vec4f(vec3f(0.0,1.0,0.0),0.0)).xyz;let binormalLength: f32=length(binormalWorld);let binormalWorldN: vec3f=binormalWorld/binormalLength;let anisotropy: f32=tangentLength/binormalLength;let blobPositionLeft: vec3f=mix(uniforms._Blob_Position_,uniforms.Global_Left_Index_Tip_Position.xyz,step(0.5,uniforms._Use_Global_Left_Index_));let blobPositionRight: vec3f=mix(uniforms._Blob_Position_2_,uniforms.Global_Right_Index_Tip_Position.xyz,step(0.5,uniforms._Use_Global_Right_Index_));let radiusMultiplier: f32=pickRadius(uniforms._Radius_,uniforms._Radius_Top_Left_,uniforms._Radius_Top_Right_,uniforms._Radius_Bottom_Left_,uniforms._Radius_Bottom_Right_,vertexInputs.position);let normalDir: vec3f=pickDir(uniforms._Angle_,tangentWorldN,binormalWorldN);let detail: vec2f=relativeOrAbsoluteDetail(radiusMultiplier,uniforms._Line_Width_,uniforms._Absolute_Sizes_,binormalLength);let radius: f32=detail.x;let lineWidth: f32=detail.y;let moved: array<vec4f,2>=moveVerts(anisotropy,vertexInputs.position,radius);let newP: vec3f=moved[0].xyz;let radialGradient: f32=moved[0].w;let newUV: vec2f=moved[1].xy;let positionWorld: vec3f=(uniforms.world*vec4f(newP,1.0)).xyz;
#ifdef BLOB_ENABLE
let blobInfoLeft: vec4f=blobVertex(positionWorld,normalWorld,tangentWorldN,binormalWorldN,blobPositionLeft,uniforms._Blob_Intensity_,uniforms._Blob_Near_Size_,uniforms._Blob_Far_Size_,uniforms._Blob_Near_Distance_,uniforms._Blob_Far_Distance_,uniforms._Blob_Fade_Length_,uniforms._Blob_Pulse_,uniforms._Blob_Fade_);
#else
let blobInfoLeft: vec4f=vec4f(0.0);
#endif
#ifdef BLOB_ENABLE_2
let blobInfoRight: vec4f=blobVertex(positionWorld,normalWorld,tangentWorldN,binormalWorldN,blobPositionRight,uniforms._Blob_Intensity_,uniforms._Blob_Near_Size_2_,uniforms._Blob_Far_Size_,uniforms._Blob_Near_Distance_,uniforms._Blob_Far_Distance_,uniforms._Blob_Fade_Length_,uniforms._Blob_Pulse_2_,uniforms._Blob_Fade_2_);
#else
let blobInfoRight: vec4f=vec4f(0.0);
#endif
#ifdef TANGENT
let tangentObject: vec3f=vertexInputs.tangent;
#else
let tangentObject: vec3f=vec3f(0.0);
#endif
#ifdef SMOOTH_EDGES
let edgeGradient: vec2f=edgeAAVertex(positionWorld,vertexInputs.position,vertexInputs.normal,uniforms.cameraPosition,radialGradient,tangentObject);
#else
let edgeGradient: vec2f=vec2f(1.0);
#endif
let rectData: array<vec4f,2>=roundRectVertex(newUV,radius,0.0,anisotropy,edgeGradient.x,edgeGradient.y);let lineVx: vec3f=lineVertex(rectData[0].zw,0.0,uniforms._Rate_,uniforms._Highlight_Transform_);vertexOutputs.position=uniforms.viewProjection*vec4f(positionWorld,1.0);vertexOutputs.vPosition=positionWorld;vertexOutputs.vNormal=normalDir;vertexOutputs.vUV=rectData[0].xy;vertexOutputs.vTangent=lineVx;vertexOutputs.vBinormal=normalWorld;vertexOutputs.vColor=vec4f(radius,lineWidth,0.0,1.0);vertexOutputs.vExtra1=rectData[1];vertexOutputs.vExtra2=blobInfoLeft;vertexOutputs.vExtra3=blobInfoRight;}
`,t.ShadersStoreWGSL[h]||(t.ShadersStoreWGSL[h]=g),_={name:h,shader:g}})),oe=r({fluentButtonPixelShaderWGSL:()=>b}),v,y,b,se=n((()=>{s(),v=`fluentButtonPixelShader`,y=`varying vPosition: vec3f;varying vNormal: vec3f;varying vUV: vec2f;varying vTangent: vec3f;varying vBinormal: vec3f;varying vColor: vec4f;varying vExtra1: vec4f;uniform _Edge_Color_: vec4f;uniform _Proximity_Max_Intensity_: f32;uniform _Proximity_Near_Radius_: f32;uniform _Fade_Width_: f32;uniform _Blob_Position_: vec3f;uniform _Blob_Position_2_: vec3f;uniform _Use_Blob_Texture_: f32;uniform _Show_Frame_: f32;uniform Use_Global_Left_Index: f32;uniform Use_Global_Right_Index: f32;uniform Global_Left_Index_Tip_Position: vec4f;uniform Global_Right_Index_Tip_Position: vec4f;var _Blob_Texture_Sampler: sampler;var _Blob_Texture_: texture_2d<f32>;fn filterStep(edge: vec2f,x: vec2f)->vec2f {let dX: vec2f=max(fwidth(x),vec2f(0.00001));return clamp((x+dX-max(edge,x-dX))/(dX*2.0),vec2f(0.0),vec2f(1.0));}
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#ifdef ENABLE_FADE
let edgeC: vec2f=vec2f(min(input.vColor.r,input.vColor.g),min(input.vColor.b,input.vColor.a));let edgeDf: vec2f=fwidth(edgeC)*uniforms._Fade_Width_;let edgeG: vec2f=clamp(edgeC/edgeDf,vec2f(0.0),vec2f(1.0));let notEdge: f32=edgeG.x*edgeG.y;
#else
let notEdge: f32=1.0;
#endif
let k: f32=dot(input.vUV,input.vUV);let blobTextureCoord: vec2f=vec2f(sqrt(k),1.0-input.vTangent.x);let proceduralBlob: vec4f=vec4f(1.0)*step(1.0-input.vTangent.x,clamp(sqrt(k)+0.1,0.0,1.0));let sampledBlob: vec4f=textureSample(_Blob_Texture_,_Blob_Texture_Sampler,blobTextureCoord);let blobColor: vec4f=mix(proceduralBlob,sampledBlob,step(0.5,uniforms._Use_Blob_Texture_));let blob: vec4f=input.vTangent.y*blobColor*(1.0-clamp(k,0.0,1.0));let blobPositionLeft: vec3f=mix(uniforms._Blob_Position_,uniforms.Global_Left_Index_Tip_Position.xyz,step(0.5,uniforms.Use_Global_Left_Index));let blobPositionRight: vec3f=mix(uniforms._Blob_Position_2_,uniforms.Global_Right_Index_Tip_Position.xyz,step(0.5,uniforms.Use_Global_Right_Index));let distanceXY: f32=sqrt(min(dot(input.vExtra1.xy,input.vExtra1.xy),dot(input.vExtra1.zw,input.vExtra1.zw))+input.vBinormal.y*input.vBinormal.y);let proximity: f32=input.vBinormal.z*uniforms._Proximity_Max_Intensity_*(1.0-clamp(distanceXY/uniforms._Proximity_Near_Radius_,0.0,1.0))*(1.0-input.vBinormal.x)+input.vBinormal.x;let edgeUV: vec2f=min(input.vUV,vec2f(1.0)-input.vUV);let wireFilter: vec2f=filterStep(input.vNormal.xy*0.5,edgeUV);let wireframe: vec4f=(1.0-min(wireFilter.x,wireFilter.y))*proximity*uniforms._Edge_Color_;let wireOrBlob: vec4f=mix(wireframe,blob,input.vNormal.z);let color: vec4f=mix(wireOrBlob,vec4f(0.3,0.3,0.3,0.3),step(0.5,uniforms._Show_Frame_));fragmentOutputs.color=notEdge*color;}
`,t.ShadersStoreWGSL[v]||(t.ShadersStoreWGSL[v]=y),b={name:v,shader:y}})),ce=r({fluentButtonVertexShaderWGSL:()=>C}),x,S,C,w=n((()=>{s(),x=`fluentButtonVertexShader`,S=`uniform world: mat4x4f;uniform viewProjection: mat4x4f;uniform cameraPosition: vec3f;attribute position: vec3f;attribute normal: vec3f;attribute uv: vec2f;attribute tangent: vec3f;attribute color: vec4f;uniform _Edge_Width_: f32;uniform _Proximity_Far_Distance_: f32;uniform _Proximity_Near_Radius_: f32;uniform _Proximity_Anisotropy_: f32;uniform _Selection_Fuzz_: f32;uniform _Selected_: f32;uniform _Selection_Fade_: f32;uniform _Selection_Fade_Size_: f32;uniform _Selected_Distance_: f32;uniform _Selected_Fade_Length_: f32;uniform _Blob_Enable_: f32;uniform _Blob_Position_: vec3f;uniform _Blob_Intensity_: f32;uniform _Blob_Near_Size_: f32;uniform _Blob_Far_Size_: f32;uniform _Blob_Near_Distance_: f32;uniform _Blob_Far_Distance_: f32;uniform _Blob_Fade_Length_: f32;uniform _Blob_Inner_Fade_: f32;uniform _Blob_Pulse_: f32;uniform _Blob_Fade_: f32;uniform _Blob_Enable_2_: f32;uniform _Blob_Position_2_: vec3f;uniform _Blob_Near_Size_2_: f32;uniform _Blob_Inner_Fade_2_: f32;uniform _Blob_Pulse_2_: f32;uniform _Blob_Fade_2_: f32;uniform _Active_Face_Dir_: vec3f;uniform _Active_Face_Up_: vec3f;uniform _Smooth_Active_Face_: f32;uniform Use_Global_Left_Index: f32;uniform Use_Global_Right_Index: f32;uniform Global_Left_Index_Tip_Position: vec4f;uniform Global_Right_Index_Tip_Position: vec4f;varying vPosition: vec3f;varying vNormal: vec3f;varying vUV: vec2f;varying vTangent: vec3f;varying vBinormal: vec3f;varying vColor: vec4f;varying vExtra1: vec4f;fn ramp2(start: vec2f,end: vec2f,x: vec2f)->vec2f {return clamp((x-start)/(end-start),vec2f(0.0),vec2f(1.0));}
fn computeSelection(
blobPosition: vec3f,
normal: vec3f,
tangentDir: vec3f,
bitangent: vec3f,
faceCenter: vec3f,
faceSize: vec2f,
selectionFuzz: f32,
farDistance: f32,
fadeLength: f32
)->f32 {let delta: vec3f=blobPosition-faceCenter;let absD: f32=abs(dot(delta,normal));let fadeIn: f32=1.0-clamp((absD-farDistance)/fadeLength,0.0,1.0);let blobCenterXY: vec2f=vec2f(dot(delta,tangentDir),dot(delta,bitangent));let innerFace: vec2f=faceSize*(1.0-selectionFuzz)*0.5;let selectPulse: vec2f=ramp2(-faceSize*0.5,-innerFace,blobCenterXY)-ramp2(innerFace,faceSize*0.5,blobCenterXY);return selectPulse.x*selectPulse.y*fadeIn;}
@vertex
fn main(input: VertexInputs)->FragmentInputs {let blobPositionLeft: vec3f=mix(uniforms._Blob_Position_,uniforms.Global_Left_Index_Tip_Position.xyz,step(0.5,uniforms.Use_Global_Left_Index));let blobPositionRight: vec3f=mix(uniforms._Blob_Position_2_,uniforms.Global_Right_Index_Tip_Position.xyz,step(0.5,uniforms.Use_Global_Right_Index));let activeFaceCenter: vec3f=(uniforms.world*vec4f(uniforms._Active_Face_Dir_*0.5,1.0)).xyz;let activeFaceDir: vec3f=normalize((uniforms.world*vec4f(uniforms._Active_Face_Dir_,0.0)).xyz);
#ifdef RELATIVE_WIDTH
let relativeScale: f32=length((uniforms.world*vec4f(vec3f(0.0,1.0,0.0),0.0)).xyz);
#else
let relativeScale: f32=1.0;
#endif
let tangentWorld: vec3f=(uniforms.world*vec4f(vertexInputs.tangent,0.0)).xyz;let binormalObject: vec3f=cross(vertexInputs.normal,vertexInputs.tangent);let binormalWorld: vec3f=(uniforms.world*vec4f(binormalObject,0.0)).xyz;let normalWorld: vec3f=(uniforms.world*vec4f(vertexInputs.normal,0.0)).xyz;let normalWorldN: vec3f=normalize(normalWorld);let tangentWorldN: vec3f=normalize(tangentWorld);let binormalWorldN: vec3f=normalize(binormalWorld);let faceCenter: vec3f=(uniforms.world*vec4f(0.5*vertexInputs.normal,1.0)).xyz;let faceSize: vec2f=vec2f(length(tangentWorld),length(binormalWorld));let chosenBlobPosition: vec3f=mix(blobPositionLeft,blobPositionRight,vertexInputs.color.g);let chosenBlobEnable: f32=mix(uniforms._Blob_Enable_,uniforms._Blob_Enable_2_,vertexInputs.color.g);let chosenBlobPulse: f32=mix(uniforms._Blob_Pulse_,uniforms._Blob_Pulse_2_,vertexInputs.color.g);let chosenBlobFade: f32=mix(uniforms._Blob_Fade_,uniforms._Blob_Fade_2_,vertexInputs.color.g);let chosenBlobNearSize: f32=mix(uniforms._Blob_Near_Size_,uniforms._Blob_Near_Size_2_,vertexInputs.color.g);let chosenBlobInnerFade: f32=mix(uniforms._Blob_Inner_Fade_,uniforms._Blob_Inner_Fade_2_,vertexInputs.color.g);let selectLeft: f32=computeSelection(blobPositionLeft,normalWorldN,tangentWorldN,binormalWorldN,faceCenter,faceSize,uniforms._Selection_Fuzz_,uniforms._Selected_Distance_,uniforms._Selected_Fade_Length_);let selectRight: f32=computeSelection(blobPositionRight,normalWorldN,tangentWorldN,binormalWorldN,faceCenter,faceSize,uniforms._Selection_Fuzz_,uniforms._Selected_Distance_,uniforms._Selected_Fade_Length_);let activeFaceAmount: f32=max(0.0,dot(activeFaceDir,normalWorldN));let showSelection: f32=mix(max(selectLeft,selectRight),1.0,uniforms._Selected_)*activeFaceAmount;let upWorld: vec3f=normalize((uniforms.world*vec4f(uniforms._Active_Face_Up_,0.0)).xyz);let edgeWidth: f32=uniforms._Edge_Width_*relativeScale;let boxEdges: vec3f=(uniforms.world*vec4f(vec3f(0.5),0.0)).xyz;let boxMaxSize: f32=length(boxEdges);let d1: f32=dot(blobPositionLeft-activeFaceCenter,activeFaceDir);let d2: f32=dot(blobPositionRight-activeFaceCenter,activeFaceDir);let projectedBlobLeft: vec3f=blobPositionLeft-d1*activeFaceDir;let projectedBlobRight: vec3f=blobPositionRight-d2*activeFaceDir;let nearestProxDist: f32=sqrt(min(dot(projectedBlobLeft-activeFaceCenter,projectedBlobLeft-activeFaceCenter),dot(projectedBlobRight-activeFaceCenter,projectedBlobRight-activeFaceCenter)));let visibleWidth: f32=edgeWidth*(1.0-step(boxMaxSize+uniforms._Proximity_Near_Radius_,nearestProxDist))*(1.0-step(uniforms._Proximity_Far_Distance_,min(d1,d2))*(1.0-step(0.0001,showSelection)));let widths: vec2f=visibleWidth/faceSize;let px: f32=dot(vertexInputs.position,vertexInputs.tangent);let py: f32=dot(vertexInputs.position,binormalObject);let dx: f32=0.5-abs(px);let dy: f32=0.5-abs(py);let newX: f32=(0.5-dx*widths.x*2.0)*sign(px);let newY: f32=(0.5-dy*widths.y*2.0)*sign(py);let wirePosObject: vec3f=vertexInputs.normal*0.5+newX*vertexInputs.tangent+newY*binormalObject;let wireUV: vec2f=vec2f(dot(wirePosObject,vertexInputs.tangent)+0.5,dot(wirePosObject,binormalObject)+0.5);let wireWorldPos: vec3f=(uniforms.world*vec4f(wirePosObject,1.0)).xyz;let hitDistance: f32=dot(chosenBlobPosition-faceCenter,normalWorldN);let hitPosition: vec3f=chosenBlobPosition-hitDistance*normalWorldN;let absHitDistance: f32=abs(hitDistance);let blobLerp: f32=clamp((absHitDistance-uniforms._Blob_Near_Distance_)/(uniforms._Blob_Far_Distance_-uniforms._Blob_Near_Distance_),0.0,1.0);let fadeIn: f32=1.0-clamp((absHitDistance-uniforms._Blob_Far_Distance_)/uniforms._Blob_Fade_Length_,0.0,1.0);let innerFade: f32=1.0-clamp(-hitDistance/chosenBlobInnerFade,0.0,1.0);let farClip: f32=clamp(1.0-step(uniforms._Blob_Far_Distance_+uniforms._Blob_Fade_Length_,absHitDistance),0.0,1.0);let blobSize: f32=mix(mix(chosenBlobNearSize,uniforms._Blob_Far_Size_,blobLerp)*farClip,uniforms._Selection_Fade_Size_,uniforms._Selection_Fade_)*innerFade*chosenBlobEnable;var blobInfo: vec3f=vec3f(blobLerp*0.5+0.5,fadeIn*uniforms._Blob_Intensity_*(1.0-uniforms._Selection_Fade_)*chosenBlobFade,0.0);blobInfo.x*=1.0-chosenBlobPulse;let blobDelta: vec3f=hitPosition-faceCenter;let blobCenterXY: vec2f=vec2f(dot(blobDelta,tangentWorldN),dot(blobDelta,binormalWorldN));let quadUV: vec2f=2.0*vertexInputs.uv-vec2f(1.0);let blobXY: vec2f=blobCenterXY+quadUV*blobSize;let blobClipped: vec2f=clamp(blobXY,-faceSize*0.5,faceSize*0.5);let blobUV: vec2f=(blobClipped-blobCenterXY)/max(blobSize,0.0001)*2.0;let blobWorldPos: vec3f=faceCenter+blobClipped.x*tangentWorldN+blobClipped.y*binormalWorldN;let outWorldPos: vec3f=mix(wireWorldPos,blobWorldPos,vertexInputs.color.r);let outUV: vec2f=mix(wireUV,blobUV,vertexInputs.color.r);let incident: vec3f=normalize(wireWorldPos-uniforms.cameraPosition);let ndotI: f32=dot(incident,normalWorldN);let uvFlip: vec2f=vertexInputs.uv-vec2f(0.5);let uDot: f32=dot(incident,tangentWorld)*uvFlip.x*ndotI;let vDot: f32=-dot(incident,binormalWorld)*uvFlip.y*ndotI;let smoothAndActive: f32=step(1.0,step(0.5,uniforms._Smooth_Active_Face_)*step(0.0001,activeFaceAmount));let uVal: f32=mix(1.0-step(0.0,uDot),max(1.0,1.0-step(0.0,uDot)),smoothAndActive);let vVal: f32=mix(1.0-step(0.0,vDot),max(1.0,1.0-step(0.0,vDot)),smoothAndActive);let holoEdges: vec4f=vec4f(1.0)-vec4f(uVal*vertexInputs.uv.x,uVal*(1.0-vertexInputs.uv.x),vVal*vertexInputs.uv.y,vVal*(1.0-vertexInputs.uv.y));let xDir: vec3f=normalize(cross(activeFaceDir,upWorld))*uniforms._Proximity_Anisotropy_;let yDir: vec3f=cross(activeFaceDir,normalize(cross(activeFaceDir,upWorld)));let deltaLeft: vec3f=blobPositionLeft-wireWorldPos;let deltaRight: vec3f=blobPositionRight-wireWorldPos;let distLeft: f32=abs(dot(deltaLeft,activeFaceDir));let distRight: f32=abs(dot(deltaRight,activeFaceDir));let extra1: vec4f=vec4f(dot(deltaLeft,xDir),dot(deltaLeft,yDir),dot(deltaRight,xDir),dot(deltaRight,yDir))/relativeScale;let distanceToFace: f32=dot(activeFaceDir,wireWorldPos-activeFaceCenter);let intensity: f32=1.0-clamp(min(distLeft,distRight)/uniforms._Proximity_Far_Distance_,0.0,1.0);vertexOutputs.position=uniforms.viewProjection*vec4f(outWorldPos,1.0);vertexOutputs.vPosition=outWorldPos;vertexOutputs.vNormal=vec3f(widths.x,widths.y,vertexInputs.color.r);vertexOutputs.vUV=outUV;vertexOutputs.vTangent=blobInfo;vertexOutputs.vBinormal=vec3f(showSelection,distanceToFace,intensity);vertexOutputs.vColor=holoEdges;vertexOutputs.vExtra1=extra1;}
`,t.ShadersStoreWGSL[x]||(t.ShadersStoreWGSL[x]=S),C={name:x,shader:S}})),T=r({handlePixelShaderWGSL:()=>O}),E,D,O,le=n((()=>{s(),E=`handlePixelShader`,D=`uniform color: vec3f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(uniforms.color,1.0);}
`,t.ShadersStoreWGSL[E]||(t.ShadersStoreWGSL[E]=D),O={name:E,shader:D}})),ue=r({handleVertexShaderWGSL:()=>j}),k,A,j,M=n((()=>{s(),k=`handleVertexShader`,A=`attribute position: vec3f;uniform positionOffset: vec3f;uniform worldViewProjection: mat4x4f;uniform scale: f32;@vertex
fn main(input: VertexInputs)->FragmentInputs {let vPos: vec4f=vec4f((vertexInputs.position+uniforms.positionOffset)*uniforms.scale,1.0);vertexOutputs.position=uniforms.worldViewProjection*vPos;}
`,t.ShadersStoreWGSL[k]||(t.ShadersStoreWGSL[k]=A),j={name:k,shader:A}})),de=r({mrdlBackglowPixelShader:()=>F}),N,P,F,I=n((()=>{s(),N=`mrdlBackglowPixelShader`,P=`uniform vec3 cameraPosition;varying vec3 vNormal;varying vec2 vUV;uniform float _Bevel_Radius_;uniform float _Line_Width_;uniform bool _Absolute_Sizes_;uniform float _Tuning_Motion_;uniform float _Motion_;uniform float _Max_Intensity_;uniform float _Intensity_Fade_In_Exponent_;uniform float _Outer_Fuzz_Start_;uniform float _Outer_Fuzz_End_;uniform vec4 _Color_;uniform vec4 _Inner_Color_;uniform float _Blend_Exponent_;uniform float _Falloff_;uniform float _Bias_;float BiasFunc(float b,float v) {return pow(v,log(clamp(b,0.001,0.999))/log(0.5));}
void Fuzzy_Round_Rect_B33(
float Size_X,
float Size_Y,
float Radius_X,
float Radius_Y,
float Line_Width,
vec2 UV,
float Outer_Fuzz,
float Max_Outer_Fuzz,
out float Rect_Distance,
out float Inner_Distance)
{vec2 halfSize=vec2(Size_X,Size_Y)*0.5;vec2 r=max(min(vec2(Radius_X,Radius_Y),halfSize),vec2(0.001,0.001));float radius=min(r.x,r.y)-Max_Outer_Fuzz;vec2 v=abs(UV);vec2 nearestp=min(v,halfSize-r);float d=distance(nearestp,v);Inner_Distance=clamp(1.0-(radius-d)/Line_Width,0.0,1.0);Rect_Distance=clamp(1.0-(d-radius)/Outer_Fuzz,0.0,1.0)*Inner_Distance;}
void main()
{float X_Q42;float Y_Q42;X_Q42=vNormal.x;Y_Q42=vNormal.y;float MaxAB_Q24=max(_Tuning_Motion_,_Motion_);float Sqrt_F_Q27=sqrt(MaxAB_Q24);float Power_Q43=pow(MaxAB_Q24,_Intensity_Fade_In_Exponent_);float Value_At_T_Q26=mix(_Outer_Fuzz_Start_,_Outer_Fuzz_End_,Sqrt_F_Q27);float Product_Q23=_Max_Intensity_*Power_Q43;float Rect_Distance_Q33;float Inner_Distance_Q33;Fuzzy_Round_Rect_B33(X_Q42,Y_Q42,_Bevel_Radius_,_Bevel_Radius_,_Line_Width_,vUV,Value_At_T_Q26,_Outer_Fuzz_Start_,Rect_Distance_Q33,Inner_Distance_Q33);float Power_Q44=pow(Inner_Distance_Q33,_Blend_Exponent_);float Result_Q45=pow(BiasFunc(_Bias_,Rect_Distance_Q33),_Falloff_);vec4 Color_At_T_Q25=mix(_Inner_Color_,_Color_,Power_Q44);float Product_Q22=Result_Q45*Product_Q23;vec4 Result_Q28=Product_Q22*Color_At_T_Q25;vec4 Out_Color=Result_Q28;float Clip_Threshold=0.0;gl_FragColor=Out_Color;}`,t.ShadersStore[N]||(t.ShadersStore[N]=P),F={name:N,shader:P}})),L=r({mrdlBackglowVertexShader:()=>B}),R,z,B,V=n((()=>{s(),R=`mrdlBackglowVertexShader`,z=`uniform mat4 world;uniform mat4 viewProjection;uniform vec3 cameraPosition;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;attribute vec3 tangent;uniform float _Bevel_Radius_;uniform float _Line_Width_;uniform bool _Absolute_Sizes_;uniform float _Tuning_Motion_;uniform float _Motion_;uniform float _Max_Intensity_;uniform float _Intensity_Fade_In_Exponent_;uniform float _Outer_Fuzz_Start_;uniform float _Outer_Fuzz_End_;uniform vec4 _Color_;uniform vec4 _Inner_Color_;uniform float _Blend_Exponent_;uniform float _Falloff_;uniform float _Bias_;varying vec3 vNormal;varying vec2 vUV;void main()
{vec3 Dir_World_Q41=(world*vec4(tangent,0.0)).xyz;vec3 Dir_World_Q40=(world*vec4((cross(normal,tangent)),0.0)).xyz;float MaxAB_Q24=max(_Tuning_Motion_,_Motion_);float Length_Q16=length(Dir_World_Q41);float Length_Q17=length(Dir_World_Q40);bool Greater_Than_Q37=MaxAB_Q24>0.0;vec3 Sizes_Q35;vec2 XY_Q35;Sizes_Q35=(_Absolute_Sizes_ ? vec3(Length_Q16,Length_Q17,0) : vec3(Length_Q16/Length_Q17,1,0));XY_Q35=(uv-vec2(0.5,0.5))*Sizes_Q35.xy;vec3 Result_Q38=Greater_Than_Q37 ? position : vec3(0,0,0);vec3 Pos_World_Q39=(world*vec4(Result_Q38,1.0)).xyz;vec3 Position=Pos_World_Q39;vec3 Normal=Sizes_Q35;vec2 UV=XY_Q35;vec3 Tangent=vec3(0,0,0);vec3 Binormal=vec3(0,0,0);vec4 Color=vec4(1,1,1,1);gl_Position=viewProjection*vec4(Position,1);vNormal=Normal;vUV=UV;}`,t.ShadersStore[R]||(t.ShadersStore[R]=z),B={name:R,shader:z}})),et=r({mrdlFrontplatePixelShader:()=>W}),H,U,W,tt=n((()=>{s(),H=`mrdlFrontplatePixelShader`,U=`uniform vec3 cameraPosition;varying vec3 vNormal;varying vec2 vUV;varying vec3 vTangent;varying vec4 vExtra1;varying vec4 vExtra2;varying vec4 vExtra3;uniform float _Radius_;uniform float _Line_Width_;uniform bool _Relative_To_Height_;uniform float _Filter_Width_;uniform vec4 _Edge_Color_;uniform float _Fade_Out_;uniform bool _Smooth_Edges_;uniform bool _Blob_Enable_;uniform vec3 _Blob_Position_;uniform float _Blob_Intensity_;uniform float _Blob_Near_Size_;uniform float _Blob_Far_Size_;uniform float _Blob_Near_Distance_;uniform float _Blob_Far_Distance_;uniform float _Blob_Fade_Length_;uniform float _Blob_Inner_Fade_;uniform float _Blob_Pulse_;uniform float _Blob_Fade_;uniform float _Blob_Pulse_Max_Size_;uniform bool _Blob_Enable_2_;uniform vec3 _Blob_Position_2_;uniform float _Blob_Near_Size_2_;uniform float _Blob_Inner_Fade_2_;uniform float _Blob_Pulse_2_;uniform float _Blob_Fade_2_;uniform float _Gaze_Intensity_;uniform float _Gaze_Focus_;uniform sampler2D _Blob_Texture_;uniform float _Selection_Fuzz_;uniform float _Selected_;uniform float _Selection_Fade_;uniform float _Selection_Fade_Size_;uniform float _Selected_Distance_;uniform float _Selected_Fade_Length_;uniform float _Proximity_Max_Intensity_;uniform float _Proximity_Far_Distance_;uniform float _Proximity_Near_Radius_;uniform float _Proximity_Anisotropy_;uniform bool _Use_Global_Left_Index_;uniform bool _Use_Global_Right_Index_;uniform vec4 Global_Left_Index_Tip_Position;uniform vec4 Global_Right_Index_Tip_Position;void Scale_Color_B54(
vec4 Color,
float Scalar,
out vec4 Result)
{Result=Scalar*Color;}
void Scale_RGB_B50(
vec4 Color,
float Scalar,
out vec4 Result)
{Result=vec4(Scalar,Scalar,Scalar,1)*Color;}
void Proximity_Fragment_B51(
float Proximity_Max_Intensity,
float Proximity_Near_Radius,
vec4 Deltas,
float Show_Selection,
float Distance_Fade1,
float Distance_Fade2,
float Strength,
out float Proximity)
{float proximity1=(1.0-clamp(length(Deltas.xy)/Proximity_Near_Radius,0.0,1.0))*Distance_Fade1;float proximity2=(1.0-clamp(length(Deltas.zw)/Proximity_Near_Radius,0.0,1.0))*Distance_Fade2;Proximity=Strength*(Proximity_Max_Intensity*max(proximity1,proximity2) *(1.0-Show_Selection)+Show_Selection);}
void Blob_Fragment_B56(
vec2 UV,
vec3 Blob_Info,
sampler2D Blob_Texture,
out vec4 Blob_Color)
{float k=dot(UV,UV);Blob_Color=Blob_Info.y*texture(Blob_Texture,vec2(vec2(sqrt(k),Blob_Info.x).x,1.0-vec2(sqrt(k),Blob_Info.x).y))*(1.0-clamp(k,0.0,1.0));}
void Round_Rect_Fragment_B61(
float Radius,
vec4 Line_Color,
float Filter_Width,
float Line_Visibility,
vec4 Fill_Color,
bool Smooth_Edges,
vec4 Rect_Parms,
out float Inside_Rect)
{float d=length(max(abs(Rect_Parms.zw)-Rect_Parms.xy,0.0));float dx=max(fwidth(d)*Filter_Width,0.00001);Inside_Rect=Smooth_Edges ? clamp((Radius-d)/dx,0.0,1.0) : 1.0-step(Radius,d);}
void main()
{float Is_Quad_Q53;Is_Quad_Q53=vNormal.z;vec4 Blob_Color_Q56;Blob_Fragment_B56(vUV,vTangent,_Blob_Texture_,Blob_Color_Q56);float X_Q52;float Y_Q52;float Z_Q52;float W_Q52;X_Q52=vExtra3.x;Y_Q52=vExtra3.y;Z_Q52=vExtra3.z;W_Q52=vExtra3.w;float Proximity_Q51;Proximity_Fragment_B51(_Proximity_Max_Intensity_,_Proximity_Near_Radius_,vExtra2,X_Q52,Y_Q52,Z_Q52,1.0,Proximity_Q51);float Inside_Rect_Q61;Round_Rect_Fragment_B61(W_Q52,vec4(1,1,1,1),_Filter_Width_,1.0,vec4(0,0,0,0),_Smooth_Edges_,vExtra1,Inside_Rect_Q61);vec4 Result_Q50;Scale_RGB_B50(_Edge_Color_,Proximity_Q51,Result_Q50);vec4 Result_Q47=Inside_Rect_Q61*Blob_Color_Q56;vec4 Color_At_T_Q48=mix(Result_Q50,Result_Q47,Is_Quad_Q53);vec4 Result_Q54;Scale_Color_B54(Color_At_T_Q48,_Fade_Out_,Result_Q54);vec4 Out_Color=Result_Q54;float Clip_Threshold=0.001;bool To_sRGB=false;gl_FragColor=Out_Color;}`,t.ShadersStore[H]||(t.ShadersStore[H]=U),W={name:H,shader:U}})),nt=r({mrdlFrontplateVertexShader:()=>q}),G,K,q,rt=n((()=>{s(),G=`mrdlFrontplateVertexShader`,K=`uniform mat4 world;uniform mat4 viewProjection;uniform vec3 cameraPosition;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;attribute vec3 tangent;attribute vec4 color;uniform float _Radius_;uniform float _Line_Width_;uniform bool _Relative_To_Height_;uniform float _Filter_Width_;uniform vec4 _Edge_Color_;uniform float _Fade_Out_;uniform bool _Smooth_Edges_;uniform bool _Blob_Enable_;uniform vec3 _Blob_Position_;uniform float _Blob_Intensity_;uniform float _Blob_Near_Size_;uniform float _Blob_Far_Size_;uniform float _Blob_Near_Distance_;uniform float _Blob_Far_Distance_;uniform float _Blob_Fade_Length_;uniform float _Blob_Inner_Fade_;uniform float _Blob_Pulse_;uniform float _Blob_Fade_;uniform float _Blob_Pulse_Max_Size_;uniform bool _Blob_Enable_2_;uniform vec3 _Blob_Position_2_;uniform float _Blob_Near_Size_2_;uniform float _Blob_Inner_Fade_2_;uniform float _Blob_Pulse_2_;uniform float _Blob_Fade_2_;uniform float _Gaze_Intensity_;uniform float _Gaze_Focus_;uniform sampler2D _Blob_Texture_;uniform float _Selection_Fuzz_;uniform float _Selected_;uniform float _Selection_Fade_;uniform float _Selection_Fade_Size_;uniform float _Selected_Distance_;uniform float _Selected_Fade_Length_;uniform float _Proximity_Max_Intensity_;uniform float _Proximity_Far_Distance_;uniform float _Proximity_Near_Radius_;uniform float _Proximity_Anisotropy_;uniform bool _Use_Global_Left_Index_;uniform bool _Use_Global_Right_Index_;uniform vec4 Global_Left_Index_Tip_Position;uniform vec4 Global_Right_Index_Tip_Position;varying vec3 vNormal;varying vec2 vUV;varying vec3 vTangent;varying vec4 vExtra1;varying vec4 vExtra2;varying vec4 vExtra3;void Blob_Vertex_B40(
vec3 Position,
vec3 Normal,
vec3 Tangent,
vec3 Bitangent,
vec3 Blob_Position,
float Intensity,
float Blob_Near_Size,
float Blob_Far_Size,
float Blob_Near_Distance,
float Blob_Far_Distance,
vec4 Vx_Color,
vec2 UV,
vec3 Face_Center,
vec2 Face_Size,
vec2 In_UV,
float Blob_Fade_Length,
float Selection_Fade,
float Selection_Fade_Size,
float Inner_Fade,
float Blob_Pulse,
float Blob_Fade,
float Blob_Enabled,
float DistanceOffset,
out vec3 Out_Position,
out vec2 Out_UV,
out vec3 Blob_Info,
out vec2 Blob_Relative_UV)
{float blobSize,fadeIn;vec3 Hit_Position;Blob_Info=vec3(0.0,0.0,0.0);float Hit_Distance=dot(Blob_Position-Face_Center,Normal)+DistanceOffset*Blob_Far_Distance;Hit_Position=Blob_Position-Hit_Distance*Normal;float absD=abs(Hit_Distance);float lerpVal=clamp((absD-Blob_Near_Distance)/(Blob_Far_Distance-Blob_Near_Distance),0.0,1.0);fadeIn=1.0-clamp((absD-Blob_Far_Distance)/Blob_Fade_Length,0.0,1.0);float innerFade=1.0-clamp(-Hit_Distance/Inner_Fade,0.0,1.0);float farClip=clamp(1.0-step(Blob_Far_Distance+Blob_Fade_Length,absD),0.0,1.0);float size=mix(Blob_Near_Size,Blob_Far_Size,lerpVal)*farClip;blobSize=mix(size,Selection_Fade_Size,Selection_Fade)*innerFade*Blob_Enabled;Blob_Info.x=lerpVal*0.5+0.5;Blob_Info.y=fadeIn*Intensity*(1.0-Selection_Fade)*Blob_Fade;Blob_Info.x*=(1.0-Blob_Pulse);vec3 delta=Hit_Position-Face_Center;vec2 blobCenterXY=vec2(dot(delta,Tangent),dot(delta,Bitangent));vec2 quadUVin=2.0*UV-1.0; 
vec2 blobXY=blobCenterXY+quadUVin*blobSize;vec2 blobClipped=clamp(blobXY,-Face_Size*0.5,Face_Size*0.5);vec2 blobUV=(blobClipped-blobCenterXY)/max(blobSize,0.0001)*2.0;vec3 blobCorner=Face_Center+blobClipped.x*Tangent+blobClipped.y*Bitangent;Out_Position=mix(Position,blobCorner,Vx_Color.rrr);Out_UV=mix(In_UV,blobUV,Vx_Color.rr);Blob_Relative_UV=blobClipped/Face_Size.y;}
void Round_Rect_Vertex_B36(
vec2 UV,
vec3 Tangent,
vec3 Binormal,
float Radius,
float Anisotropy,
vec2 Blob_Center_UV,
out vec2 Rect_UV,
out vec2 Scale_XY,
out vec4 Rect_Parms)
{Scale_XY=vec2(Anisotropy,1.0);Rect_UV=(UV-vec2(0.5,0.5))*Scale_XY;Rect_Parms.xy=Scale_XY*0.5-vec2(Radius,Radius);Rect_Parms.zw=Blob_Center_UV;}
vec2 ProjectProximity(
vec3 blobPosition,
vec3 position,
vec3 center,
vec3 dir,
vec3 xdir,
vec3 ydir,
out float vdistance
)
{vec3 delta=blobPosition-position;vec2 xy=vec2(dot(delta,xdir),dot(delta,ydir));vdistance=abs(dot(delta,dir));return xy;}
void Proximity_Vertex_B33(
vec3 Blob_Position,
vec3 Blob_Position_2,
vec3 Face_Center,
vec3 Position,
float Proximity_Far_Distance,
float Relative_Scale,
float Proximity_Anisotropy,
vec3 Normal,
vec3 Tangent,
vec3 Binormal,
out vec4 Extra,
out float Distance_To_Face,
out float Distance_Fade1,
out float Distance_Fade2)
{float distz1,distz2;Extra.xy=ProjectProximity(Blob_Position,Position,Face_Center,Normal,Tangent*Proximity_Anisotropy,Binormal,distz1)/Relative_Scale;Extra.zw=ProjectProximity(Blob_Position_2,Position,Face_Center,Normal,Tangent*Proximity_Anisotropy,Binormal,distz2)/Relative_Scale;Distance_To_Face=dot(Normal,Position-Face_Center);Distance_Fade1=1.0-clamp(distz1/Proximity_Far_Distance,0.0,1.0);Distance_Fade2=1.0-clamp(distz2/Proximity_Far_Distance,0.0,1.0);}
void Object_To_World_Pos_B12(
vec3 Pos_Object,
out vec3 Pos_World)
{Pos_World=(world*vec4(Pos_Object,1.0)).xyz;}
void Choose_Blob_B27(
vec4 Vx_Color,
vec3 Position1,
vec3 Position2,
bool Blob_Enable_1,
bool Blob_Enable_2,
float Near_Size_1,
float Near_Size_2,
float Blob_Inner_Fade_1,
float Blob_Inner_Fade_2,
float Blob_Pulse_1,
float Blob_Pulse_2,
float Blob_Fade_1,
float Blob_Fade_2,
out vec3 Position,
out float Near_Size,
out float Inner_Fade,
out float Blob_Enable,
out float Fade,
out float Pulse)
{Position=Position1*(1.0-Vx_Color.g)+Vx_Color.g*Position2;float b1=Blob_Enable_1 ? 1.0 : 0.0;float b2=Blob_Enable_2 ? 1.0 : 0.0;Blob_Enable=b1+(b2-b1)*Vx_Color.g;Pulse=Blob_Pulse_1*(1.0-Vx_Color.g)+Vx_Color.g*Blob_Pulse_2;Fade=Blob_Fade_1*(1.0-Vx_Color.g)+Vx_Color.g*Blob_Fade_2;Near_Size=Near_Size_1*(1.0-Vx_Color.g)+Vx_Color.g*Near_Size_2;Inner_Fade=Blob_Inner_Fade_1*(1.0-Vx_Color.g)+Vx_Color.g*Blob_Inner_Fade_2;}
void Move_Verts_B32(
vec2 UV,
float Radius,
float Anisotropy,
float Line_Width,
float Visible,
out vec3 New_P,
out vec2 New_UV)
{vec2 xy=2.0*UV-vec2(0.5,0.5);vec2 center=clamp(xy,0.0,1.0);vec2 delta=2.0*(xy-center);float deltaLength=length(delta);vec2 aniso=vec2(1.0/Anisotropy,1.0);center=(center-vec2(0.5,0.5))*(1.0-2.0*Radius*aniso);New_UV=vec2((2.0-2.0*deltaLength)*Visible,0.0);float deltaRadius= (Radius-Line_Width*New_UV.x);New_P.xy=(center+deltaRadius/deltaLength *aniso*delta);New_P.z=0.0;}
void Object_To_World_Dir_B14(
vec3 Dir_Object,
out vec3 Binormal_World)
{Binormal_World=(world*vec4(Dir_Object,0.0)).xyz;}
void Proximity_Visibility_B55(
float Selection,
vec3 Proximity_Center,
vec3 Proximity_Center_2,
float Proximity_Far_Distance,
float Proximity_Radius,
vec3 Face_Center,
vec3 Normal,
vec2 Face_Size,
float Gaze,
out float Width)
{float boxMaxSize=length(Face_Size)*0.5;float d1=dot(Proximity_Center-Face_Center,Normal);vec3 blob1=Proximity_Center-d1*Normal;float d2=dot(Proximity_Center_2-Face_Center,Normal);vec3 blob2=Proximity_Center_2-d2*Normal;vec3 delta1=blob1-Face_Center;vec3 delta2=blob2-Face_Center;float dist1=dot(delta1,delta1);float dist2=dot(delta2,delta2);float nearestProxDist=sqrt(min(dist1,dist2));Width=(1.0-step(boxMaxSize+Proximity_Radius,nearestProxDist))*(1.0-step(Proximity_Far_Distance,min(d1,d2))*(1.0-step(0.0001,Selection)));Width=max(Gaze,Width);}
vec2 ramp2(vec2 start,vec2 end,vec2 x)
{return clamp((x-start)/(end-start),vec2(0.0,0.0),vec2(1.0,1.0));}
float computeSelection(
vec3 blobPosition,
vec3 normal,
vec3 tangent,
vec3 bitangent,
vec3 faceCenter,
vec2 faceSize,
float selectionFuzz,
float farDistance,
float fadeLength
)
{vec3 delta=blobPosition-faceCenter;float absD=abs(dot(delta,normal));float fadeIn=1.0-clamp((absD-farDistance)/fadeLength,0.0,1.0);vec2 blobCenterXY=vec2(dot(delta,tangent),dot(delta,bitangent));vec2 innerFace=faceSize*(1.0-selectionFuzz)*0.5;vec2 selectPulse=ramp2(-faceSize*0.5,-innerFace,blobCenterXY)-ramp2(innerFace,faceSize*0.5,blobCenterXY);return selectPulse.x*selectPulse.y*fadeIn;}
void Selection_Vertex_B31(
vec3 Blob_Position,
vec3 Blob_Position_2,
vec3 Face_Center,
vec2 Face_Size,
vec3 Normal,
vec3 Tangent,
vec3 Bitangent,
float Selection_Fuzz,
float Selected,
float Far_Distance,
float Fade_Length,
vec3 Active_Face_Dir,
out float Show_Selection)
{float select1=computeSelection(Blob_Position,Normal,Tangent,Bitangent,Face_Center,Face_Size,Selection_Fuzz,Far_Distance,Fade_Length);float select2=computeSelection(Blob_Position_2,Normal,Tangent,Bitangent,Face_Center,Face_Size,Selection_Fuzz,Far_Distance,Fade_Length);Show_Selection=mix(max(select1,select2),1.0,Selected);}
void main()
{vec3 Vec3_Q29=vec3(vec2(0,0).x,vec2(0,0).y,color.r);vec3 Nrm_World_Q24;Nrm_World_Q24=normalize((world*vec4(normal,0.0)).xyz);vec3 Face_Center_Q30;Face_Center_Q30=(world*vec4(vec3(0,0,0),1.0)).xyz;vec3 Tangent_World_Q13;Tangent_World_Q13=(world*vec4(tangent,0.0)).xyz;vec3 Result_Q42;Result_Q42=_Use_Global_Left_Index_ ? Global_Left_Index_Tip_Position.xyz : _Blob_Position_;vec3 Result_Q43;Result_Q43=_Use_Global_Right_Index_ ? Global_Right_Index_Tip_Position.xyz : _Blob_Position_2_;float Value_At_T_Q58=mix(_Blob_Near_Size_,_Blob_Pulse_Max_Size_,_Blob_Pulse_);float Value_At_T_Q59=mix(_Blob_Near_Size_2_,_Blob_Pulse_Max_Size_,_Blob_Pulse_2_);vec3 Cross_Q70=cross(normal,tangent);float Product_Q45=_Gaze_Intensity_*_Gaze_Focus_;float Step_Q46=step(0.0001,Product_Q45);vec3 Tangent_World_N_Q15=normalize(Tangent_World_Q13);vec3 Position_Q27;float Near_Size_Q27;float Inner_Fade_Q27;float Blob_Enable_Q27;float Fade_Q27;float Pulse_Q27;Choose_Blob_B27(color,Result_Q42,Result_Q43,_Blob_Enable_,_Blob_Enable_2_,Value_At_T_Q58,Value_At_T_Q59,_Blob_Inner_Fade_,_Blob_Inner_Fade_2_,_Blob_Pulse_,_Blob_Pulse_2_,_Blob_Fade_,_Blob_Fade_2_,Position_Q27,Near_Size_Q27,Inner_Fade_Q27,Blob_Enable_Q27,Fade_Q27,Pulse_Q27);vec3 Binormal_World_Q14;Object_To_World_Dir_B14(Cross_Q70,Binormal_World_Q14);float Anisotropy_Q21=length(Tangent_World_Q13)/length(Binormal_World_Q14);vec3 Binormal_World_N_Q16=normalize(Binormal_World_Q14);vec2 Face_Size_Q35;float ScaleY_Q35;Face_Size_Q35=vec2(length(Tangent_World_Q13),length(Binormal_World_Q14));ScaleY_Q35=Face_Size_Q35.y;float Out_Radius_Q38;float Out_Line_Width_Q38;Out_Radius_Q38=_Relative_To_Height_ ? _Radius_ : _Radius_/ScaleY_Q35;Out_Line_Width_Q38=_Relative_To_Height_ ? _Line_Width_ : _Line_Width_/ScaleY_Q35;float Show_Selection_Q31;Selection_Vertex_B31(Result_Q42,Result_Q43,Face_Center_Q30,Face_Size_Q35,Nrm_World_Q24,Tangent_World_N_Q15,Binormal_World_N_Q16,_Selection_Fuzz_,_Selected_,_Selected_Distance_,_Selected_Fade_Length_,vec3(0,0,-1),Show_Selection_Q31);float MaxAB_Q41=max(Show_Selection_Q31,Product_Q45);float Width_Q55;Proximity_Visibility_B55(Show_Selection_Q31,Result_Q42,Result_Q43,_Proximity_Far_Distance_,_Proximity_Near_Radius_,Face_Center_Q30,Nrm_World_Q24,Face_Size_Q35,Step_Q46,Width_Q55);vec3 New_P_Q32;vec2 New_UV_Q32;Move_Verts_B32(uv,Out_Radius_Q38,Anisotropy_Q21,Out_Line_Width_Q38,Width_Q55,New_P_Q32,New_UV_Q32);vec3 Pos_World_Q12;Object_To_World_Pos_B12(New_P_Q32,Pos_World_Q12);vec3 Out_Position_Q40;vec2 Out_UV_Q40;vec3 Blob_Info_Q40;vec2 Blob_Relative_UV_Q40;Blob_Vertex_B40(Pos_World_Q12,Nrm_World_Q24,Tangent_World_N_Q15,Binormal_World_N_Q16,Position_Q27,_Blob_Intensity_,Near_Size_Q27,_Blob_Far_Size_,_Blob_Near_Distance_,_Blob_Far_Distance_,color,uv,Face_Center_Q30,Face_Size_Q35,New_UV_Q32,_Blob_Fade_Length_,_Selection_Fade_,_Selection_Fade_Size_,Inner_Fade_Q27,Pulse_Q27,Fade_Q27,Blob_Enable_Q27,0.0,Out_Position_Q40,Out_UV_Q40,Blob_Info_Q40,Blob_Relative_UV_Q40);vec2 Rect_UV_Q36;vec2 Scale_XY_Q36;vec4 Rect_Parms_Q36;Round_Rect_Vertex_B36(New_UV_Q32,Tangent_World_Q13,Binormal_World_Q14,Out_Radius_Q38,Anisotropy_Q21,Blob_Relative_UV_Q40,Rect_UV_Q36,Scale_XY_Q36,Rect_Parms_Q36);vec4 Extra_Q33;float Distance_To_Face_Q33;float Distance_Fade1_Q33;float Distance_Fade2_Q33;Proximity_Vertex_B33(Result_Q42,Result_Q43,Face_Center_Q30,Pos_World_Q12,_Proximity_Far_Distance_,1.0,_Proximity_Anisotropy_,Nrm_World_Q24,Tangent_World_N_Q15,Binormal_World_N_Q16,Extra_Q33,Distance_To_Face_Q33,Distance_Fade1_Q33,Distance_Fade2_Q33);vec4 Vec4_Q37=vec4(MaxAB_Q41,Distance_Fade1_Q33,Distance_Fade2_Q33,Out_Radius_Q38);vec3 Position=Out_Position_Q40;vec3 Normal=Vec3_Q29;vec2 UV=Out_UV_Q40;vec3 Tangent=Blob_Info_Q40;vec3 Binormal=vec3(0,0,0);vec4 Color=vec4(1,1,1,1);vec4 Extra1=Rect_Parms_Q36;vec4 Extra2=Extra_Q33;vec4 Extra3=Vec4_Q37;gl_Position=viewProjection*vec4(Position,1);vNormal=Normal;vUV=UV;vTangent=Tangent;vExtra1=Extra1;vExtra2=Extra2;vExtra3=Extra3;}`,t.ShadersStore[G]||(t.ShadersStore[G]=K),q={name:G,shader:K}})),it=r({mrdlInnerquadPixelShader:()=>X}),J,Y,X,at=n((()=>{s(),J=`mrdlInnerquadPixelShader`,Y=`uniform vec3 cameraPosition;varying vec2 vUV;varying vec3 vTangent;uniform vec4 _Color_;uniform float _Radius_;uniform bool _Fixed_Radius_;uniform float _Filter_Width_;uniform float _Glow_Fraction_;uniform float _Glow_Max_;uniform float _Glow_Falloff_;float FilterStep_Bid194(float edge,float x,float filterWidth)
{float dx=max(1.0E-5,fwidth(x)*filterWidth);return max((x+dx*0.5-max(edge,x-dx*0.5))/dx,0.0);}
void Round_Rect_B194(
float Size_X,
float Size_Y,
float Radius,
vec4 Rect_Color,
float Filter_Width,
vec2 UV,
float Glow_Fraction,
float Glow_Max,
float Glow_Falloff,
out vec4 Color)
{vec2 halfSize=vec2(Size_X,Size_Y)*0.5;vec2 r=max(min(vec2(Radius,Radius),halfSize),vec2(0.01,0.01));vec2 v=abs(UV);vec2 nearestp=min(v,halfSize-r);vec2 delta=(v-nearestp)/max(vec2(0.01,0.01),r);float Distance=length(delta);float insideRect=1.0-FilterStep_Bid194(1.0-Glow_Fraction,Distance,Filter_Width);float glow=clamp((1.0-Distance)/Glow_Fraction,0.0,1.0);glow=pow(glow,Glow_Falloff);Color=Rect_Color*max(insideRect,glow*Glow_Max);}
void main()
{float X_Q192;float Y_Q192;float Z_Q192;X_Q192=vTangent.x;Y_Q192=vTangent.y;Z_Q192=vTangent.z;vec4 Color_Q194;Round_Rect_B194(X_Q192,1.0,Y_Q192,_Color_,_Filter_Width_,vUV,_Glow_Fraction_,_Glow_Max_,_Glow_Falloff_,Color_Q194);vec4 Out_Color=Color_Q194;float Clip_Threshold=0.0;gl_FragColor=Out_Color;}
`,t.ShadersStore[J]||(t.ShadersStore[J]=Y),X={name:J,shader:Y}})),ot=r({mrdlInnerquadVertexShader:()=>$}),Z,Q,$,st=n((()=>{s(),Z=`mrdlInnerquadVertexShader`,Q=`uniform mat4 world;uniform mat4 viewProjection;uniform vec3 cameraPosition;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;attribute vec3 tangent;attribute vec4 color;uniform vec4 _Color_;uniform float _Radius_;uniform bool _Fixed_Radius_;uniform float _Filter_Width_;uniform float _Glow_Fraction_;uniform float _Glow_Max_;uniform float _Glow_Falloff_;varying vec2 vUV;varying vec3 vTangent;void main()
{vec3 Pos_World_Q189;Pos_World_Q189=(world*vec4(position,1.0)).xyz;vec3 Dir_World_Q190;Dir_World_Q190=(world*vec4(tangent,0.0)).xyz;vec3 Dir_World_Q191;Dir_World_Q191=(world*vec4((cross(normal,tangent)),0.0)).xyz;float Length_Q180=length(Dir_World_Q190);float Length_Q181=length(Dir_World_Q191);float Quotient_Q184=Length_Q180/Length_Q181;float Quotient_Q195=_Radius_/Length_Q181;vec2 Result_Q193;Result_Q193=vec2((uv.x-0.5)*Length_Q180/Length_Q181,(uv.y-0.5));float Result_Q198=_Fixed_Radius_ ? Quotient_Q195 : _Radius_;vec3 Vec3_Q183=vec3(Quotient_Q184,Result_Q198,0);vec3 Position=Pos_World_Q189;vec3 Normal=vec3(0,0,0);vec2 UV=Result_Q193;vec3 Tangent=Vec3_Q183;vec3 Binormal=vec3(0,0,0);vec4 Color=color;gl_Position=viewProjection*vec4(Position,1);vUV=UV;vTangent=Tangent;}
`,t.ShadersStore[Z]||(t.ShadersStore[Z]=Q),$={name:Z,shader:Q}}));export{d as C,ee as D,ne as E,e as O,ae as S,te as T,ce as _,rt as a,se as b,et as c,I as d,de as f,le as g,T as h,it as i,V as l,M as m,ot as n,nt as o,ue as p,at as r,tt as s,st as t,L as u,w as v,re as w,ie as x,oe as y};