import{r as e}from"./rolldown-runtime-tkvu1Uhr.js";import{$ as t,$n as n,$o as r,$t as i,Aa as a,Ac as o,Ao as s,Ar as c,Bc as l,Bn as u,Br as d,Cd as f,Ci as p,Cl as m,Cr as h,Dl as g,Do as _,Dr as v,Du as ee,Ef as y,El as te,Eo as b,Er as x,Eu as ne,Fd as re,Fn as S,Fr as C,Gd as w,Gn as T,Go as E,Gr as D,Hd as ie,Ho as O,Hr as k,Ht as ae,In as A,Io as j,Ir as M,J as N,Ja as P,Jn as oe,Jo as F,Kd as I,Kn as se,Ko as L,Kt as ce,Ld as R,Ln as z,Lo as B,Lr as le,Mc as ue,Md as de,Mr as fe,Ms as pe,Mu as me,Nc as V,Nd as he,Nr as ge,Nu as _e,Oc as ta,Of as tt,On as nt,Oo as rt,Or as it,Ou as at,Pd as H,Pn as ot,Pr as st,Ps as ct,Q as lt,Qn as U,Qo as ut,Qt as dt,Ra as ft,Rd as pt,Rn as mt,Rr as ht,Sc as gt,Sd as W,Si as _t,Sl as en,Sr as tn,Su as G,Td as nn,Ti as rn,Tl as an,Tr as on,Ud as sn,Uo as cn,Ur as ln,Us as un,Vc as dn,Vd as fn,Vn as pn,Vr as K,Wd as mn,Wn as hn,Wo as gn,Wr as _n,Ws as er,X as tr,Xn as nr,Xo as rr,Xt as ir,Y as ar,Yn as or,Yo as sr,Z as cr,Zd as uo,Zn as ur,Zo as dr,Zt as fr,_d,_f as q,_i as mr,_l,_n as gr,_r,_u,ad,ar as ni,as,bi as ii,bl as ai,bu as ns,c as _s,cc,cr as li,di,dl,dn as na,dr as to,du,ef,el,en as _i,er as ea,et,fd as J,fi,fl,fr as ia,fs,gd as Y,gi,gl,gn as ca,gr as la,ha,hd,hf,hi,hl,hr,hs,id,ir as eo,is,ja as no,jc as ro,jo as io,jr as ao,kc as oo,kn as so,ko as co,kr as lo,lr,ma,mc,md as X,mi,ml,mr as go,ms,nr as es,od,oi,or as rs,os,pd,pi,pl,pr,ps,qc as us,qd as ds,qn as aa,qo as ls,qs as _o,rr as ga,sd,si,sr as ec,ss,tr as nc,tt as rc,ui,ul,ur as oc,uu,va as ci,vd as lc,vf as Z,vi as uc,vl as dc,vr as fc,vu as pc,wd as Q,wi as po,wl as hc,wr as gc,xc as _c,xd as $,xi as oa,xl as tl,xs as nl,ya as rl,yi as il,yl as al,yr as ol,yu as sl,zd as cl,zn as ll,zr as ac}from"./babylon-accessibility-CXfkd7Z-.js";import"./babylon-addons-WbaRcSX2.js";var ic=e({cellPixelShader:()=>fo});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var ra=`cellPixelShader`,tc=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
vec3 computeCustomDiffuseLighting(lightingInfo info,vec3 diffuseBase,float shadow)
{diffuseBase=info.diffuse*shadow;
#ifdef CELLBASIC
float level=1.0;if (info.ndl<0.5)
level=0.5;diffuseBase.rgb*vec3(level,level,level);
#else
float ToonThresholds[4];ToonThresholds[0]=0.95;ToonThresholds[1]=0.5;ToonThresholds[2]=0.2;ToonThresholds[3]=0.03;float ToonBrightnessLevels[5];ToonBrightnessLevels[0]=1.0;ToonBrightnessLevels[1]=0.8;ToonBrightnessLevels[2]=0.6;ToonBrightnessLevels[3]=0.35;ToonBrightnessLevels[4]=0.2;if (info.ndl>ToonThresholds[0])
{diffuseBase.rgb*=ToonBrightnessLevels[0];}
else if (info.ndl>ToonThresholds[1])
{diffuseBase.rgb*=ToonBrightnessLevels[1];}
else if (info.ndl>ToonThresholds[2])
{diffuseBase.rgb*=ToonBrightnessLevels[2];}
else if (info.ndl>ToonThresholds[3])
{diffuseBase.rgb*=ToonBrightnessLevels[3];}
else
{diffuseBase.rgb*=ToonBrightnessLevels[4];}
#endif
return max(diffuseBase,vec3(0.2));}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void)
{
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=texture2D(diffuseSampler,vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vDiffuseInfos.y;
#endif
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
lightingInfo info;vec3 diffuseBase=vec3(0.,0.,0.);float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif 
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[ra]||(q.ShadersStore[ra]=tc);var ho=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of ho)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var fo={name:ra,shader:tc},sa=e({cellVertexShader:()=>nu});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),lr(),rs(),ot(),eo();var ua=`cellVertexShader`,eu=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[ua]||(q.ShadersStore[ua]=eu);var tu=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,li,ec,S,ni];for(let e of tu)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var nu={name:ua,shader:eu},ru=e({cellPixelShaderWGSL:()=>su});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var iu=`cellPixelShader`,au=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
fn computeCustomDiffuseLighting(info: lightingInfo,diffuseBaseIn: vec3f,shadow: f32)->vec3f
{var diffuseBase: vec3f=info.diffuse*shadow;
#ifdef CELLBASIC
var level: f32=1.0;if (info.ndl<0.5) {level=0.5;}
diffuseBase=diffuseBase.rgb* vec3f(level,level,level);
#else
var ToonThresholds: array<f32,4>;ToonThresholds[0]=0.95;ToonThresholds[1]=0.5;ToonThresholds[2]=0.2;ToonThresholds[3]=0.03;var ToonBrightnessLevels: array<f32,5>;ToonBrightnessLevels[0]=1.0;ToonBrightnessLevels[1]=0.8;ToonBrightnessLevels[2]=0.6;ToonBrightnessLevels[3]=0.35;ToonBrightnessLevels[4]=0.2;if (info.ndl>ToonThresholds[0])
{diffuseBase=diffuseBase.rgb*ToonBrightnessLevels[0];}
else if (info.ndl>ToonThresholds[1])
{diffuseBase=diffuseBase.rgb*ToonBrightnessLevels[1];}
else if (info.ndl>ToonThresholds[2])
{diffuseBase=diffuseBase.rgb*ToonBrightnessLevels[2];}
else if (info.ndl>ToonThresholds[3])
{diffuseBase=diffuseBase.rgb*ToonBrightnessLevels[3];}
else
{diffuseBase=diffuseBase.rgb*ToonBrightnessLevels[4];}
#endif
return max(diffuseBase, vec3f(0.2));}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=textureSample(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var info: lightingInfo;var diffuseBase: vec3f= vec3f(0.,0.,0.);var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var specularBase: vec3f= vec3f(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;var color: vec4f= vec4f(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[iu]||(q.ShadersStoreWGSL[iu]=au);var ou=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of ou)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var su={name:iu,shader:au},cu=e({cellVertexShaderWGSL:()=>fu});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),ac(),M(),nt(),st();var lu=`cellVertexShader`,sc=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;uniform diffuseMatrix: mat4x4f;uniform vDiffuseInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vDiffuseInfos.x==0.)
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[lu]||(q.ShadersStoreWGSL[lu]=sc);var mo=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,ht,le,so,C];for(let e of mo)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var fu={name:lu,shader:sc},pu=e({firePixelShader:()=>ei});Z(),p(),oc(),T(),oa(),_i(),mt(),z(),cr();var mu=`firePixelShader`,hu=`precision highp float;uniform vec4 vEyePosition;varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
uniform sampler2D distortionSampler;uniform sampler2D opacitySampler;
#ifdef DIFFUSE
varying vec2 vDistortionCoords1;varying vec2 vDistortionCoords2;varying vec2 vDistortionCoords3;
#endif
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
vec4 bx2(vec4 x)
{return vec4(2.0)*x-vec4(1.0);}
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);float alpha=1.0;
#ifdef DIFFUSE
const float distortionAmount0 =0.092;const float distortionAmount1 =0.092;const float distortionAmount2 =0.092;vec2 heightAttenuation=vec2(0.3,0.39);vec4 noise0=texture2D(distortionSampler,vDistortionCoords1);vec4 noise1=texture2D(distortionSampler,vDistortionCoords2);vec4 noise2=texture2D(distortionSampler,vDistortionCoords3);vec4 noiseSum=bx2(noise0)*distortionAmount0+bx2(noise1)*distortionAmount1+bx2(noise2)*distortionAmount2;vec4 perturbedBaseCoords=vec4(vDiffuseUV,0.0,1.0)+noiseSum*(vDiffuseUV.y*heightAttenuation.x+heightAttenuation.y);vec4 opacityColor=texture2D(opacitySampler,perturbedBaseCoords.xy);
#ifdef ALPHATEST
if (opacityColor.r<0.1)
discard;
#endif
#include<depthPrePass>
baseColor=texture2D(diffuseSampler,perturbedBaseCoords.xy)*2.0;baseColor*=opacityColor;baseColor.rgb*=vDiffuseInfos.y;
#endif
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
vec3 diffuseBase=vec3(1.0,1.0,1.0);
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec4 color=vec4(baseColor.rgb,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[mu]||(q.ShadersStore[mu]=hu);var gu=[_t,to,hn,ii,i,ll,A,tr];for(let e of gu)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var ei={name:mu,shader:hu},ed=e({fireVertexShader:()=>_a});Z(),hs(),ps(),is(),ss(),oc(),pr(),ut(),dr(),sr(),ls(),eo(),lr(),ot();var td=`fireVertexShader`,nd=`precision highp float;attribute vec3 position;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
uniform float time;uniform float speed;
#ifdef DIFFUSE
varying vec2 vDistortionCoords1;varying vec2 vDistortionCoords2;varying vec2 vDistortionCoords3;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef DIFFUSE
vDiffuseUV=uv;vDiffuseUV.y-=0.2;
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#ifdef DIFFUSE
vec3 layerSpeed=vec3(-0.2,-0.52,-0.1)*speed;vDistortionCoords1.x=uv.x;vDistortionCoords1.y=uv.y+layerSpeed.x*time/1000.0;vDistortionCoords2.x=uv.x;vDistortionCoords2.y=uv.y+layerSpeed.y*time/1000.0;vDistortionCoords3.x=uv.x;vDistortionCoords3.y=uv.y+layerSpeed.z*time/1000.0;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[td]||(q.ShadersStore[td]=nd);var rd=[ms,fs,as,os,to,ia,r,rr,F,L,ni,li,S];for(let e of rd)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var _a={name:td,shader:nd},ti=e({firePixelShaderWGSL:()=>ld});Z(),il(),d(),h(),mr(),gr(),la(),hr(),ar();var ts=`firePixelShader`,gs=`uniform vEyePosition: vec4f;varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
var distortionSamplerSampler: sampler;var distortionSampler: texture_2d<f32>;var opacitySamplerSampler: sampler;var opacitySampler: texture_2d<f32>;
#ifdef DIFFUSE
varying vDistortionCoords1: vec2f;varying vDistortionCoords2: vec2f;varying vDistortionCoords3: vec2f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
fn bx2(x: vec4f)->vec4f
{return vec4f(2.0)*x- vec4f(1.0);}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var alpha: f32=1.0;
#ifdef DIFFUSE
let distortionAmount0: f32=0.092;let distortionAmount1: f32=0.092;let distortionAmount2: f32=0.092;var heightAttenuation: vec2f= vec2f(0.3,0.39);var noise0: vec4f=textureSample(distortionSampler,distortionSamplerSampler,fragmentInputs.vDistortionCoords1);var noise1: vec4f=textureSample(distortionSampler,distortionSamplerSampler,fragmentInputs.vDistortionCoords2);var noise2: vec4f=textureSample(distortionSampler,distortionSamplerSampler,fragmentInputs.vDistortionCoords3);var noiseSum: vec4f=bx2(noise0)*distortionAmount0+bx2(noise1)*distortionAmount1+bx2(noise2)*distortionAmount2;var perturbedBaseCoords: vec4f= vec4f(fragmentInputs.vDiffuseUV,0.0,1.0)+noiseSum*(fragmentInputs.vDiffuseUV.y*heightAttenuation.x+heightAttenuation.y);var opacityColor: vec4f=textureSample(opacitySampler,opacitySamplerSampler,perturbedBaseCoords.xy);
#ifdef ALPHATEST
if (opacityColor.r<0.1) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=textureSample(diffuseSampler,diffuseSamplerSampler,perturbedBaseCoords.xy)*2.0;baseColor=baseColor*opacityColor;baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
var diffuseBase: vec3f= vec3f(1.0,1.0,1.0);
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var color: vec4f= vec4f(baseColor.rgb,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[ts]||(q.ShadersStoreWGSL[ts]=gs);var cd=[uc,K,tn,gi,ca,_r,go,N];for(let e of cd)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var ld={name:ts,shader:gs},ud=e({fireVertexShaderWGSL:()=>md});Z(),E(),cn(),j(),hi(),d(),D(),s(),co(),_(),pi(),st(),ac(),nt();var dd=`fireVertexShader`,fd=`attribute position: vec3f;
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
uniform time: f32;uniform speed: f32;
#ifdef DIFFUSE
varying vDistortionCoords1: vec2f;varying vDistortionCoords2: vec2f;varying vDistortionCoords3: vec2f;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef DIFFUSE
vertexOutputs.vDiffuseUV=vec2f(vertexInputs.uv.x,vertexInputs.uv.y-0.2);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<vertexColorMixing>
#ifdef DIFFUSE
var layerSpeed: vec3f= vec3f(-0.2,-0.52,-0.1)*uniforms.speed;vertexOutputs.vDistortionCoords1=vec2f(vertexInputs.uv.x,vertexInputs.uv.y+layerSpeed.x*uniforms.time/1000.0);vertexOutputs.vDistortionCoords2=vec2f(vertexInputs.uv.x,vertexInputs.uv.y+layerSpeed.y*uniforms.time/1000.0);vertexOutputs.vDistortionCoords3=vec2f(vertexInputs.uv.x,vertexInputs.uv.y+layerSpeed.z*uniforms.time/1000.0);
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[dd]||(q.ShadersStoreWGSL[dd]=fd);var ri=[gn,O,B,mi,K,_n,io,rt,b,fi,C,ht,so];for(let e of ri)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var md={name:dd,shader:fd},da=e({furPixelShader:()=>tf});Z(),rn(),ea(),U(),oc(),nr(),oe(),T(),p(),oa(),_i(),u(),mt(),z(),cr();var gd=`furPixelShader`,cs=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 furColor;uniform float furLength;varying vec3 vPositionW;varying float vfur_length;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
#ifdef HIGHLEVEL
uniform float furOffset;uniform float furOcclusion;uniform sampler2D furTexture;varying vec2 vFurUV;
#endif
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<fogFragmentDeclaration>
#include<clipPlaneFragmentDeclaration>
float Rand(vec3 rv) {float x=dot(rv,vec3(12.9898,78.233,24.65487));return fract(sin(x)*43758.5453);}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=furColor;vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef DIFFUSE
baseColor*=texture2D(diffuseSampler,vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vDiffuseInfos.y;
#endif
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef HIGHLEVEL
vec4 furTextureColor=texture2D(furTexture,vec2(vFurUV.x,vFurUV.y));if (furTextureColor.a<=0.0 || furTextureColor.g<furOffset) {discard;}
float occlusion=mix(0.0,furTextureColor.b*1.2,furOffset);baseColor=vec4(baseColor.xyz*max(occlusion,furOcclusion),1.1-furOffset);
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase.rgb*baseColor.rgb,0.0,1.0);
#ifdef HIGHLEVEL
vec4 color=vec4(finalDiffuse,alpha);
#else
float r=vfur_length/furLength*0.5;vec4 color=vec4(finalDiffuse*(0.5+r),alpha);
#endif
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[gd]||(q.ShadersStore[gd]=cs);var pa=[po,nc,n,to,ur,or,hn,_t,ii,i,pn,ll,A,tr];for(let e of pa)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var tf={name:gd,shader:cs},nf=e({furVertexShader:()=>sf});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs(),ot();var rf=`furVertexShader`,af=`precision highp float;attribute vec3 position;attribute vec3 normal;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
uniform float furLength;uniform float furAngle;
#ifdef HIGHLEVEL
uniform float furOffset;uniform vec3 furGravity;uniform float furTime;uniform float furSpacing;uniform float furDensity;
#endif
#ifdef HEIGHTMAP
uniform sampler2D heightTexture;
#endif
#ifdef HIGHLEVEL
varying vec2 vFurUV;
#endif
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
varying float vfur_length;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
float Rand(vec3 rv) {float x=dot(rv,vec3(12.9898,78.233,24.65487));return fract(sin(x)*43758.5453);}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
float r=Rand(position);
#ifdef HEIGHTMAP
#if __VERSION__>100
vfur_length=furLength*texture(heightTexture,uv).x;
#else
vfur_length=furLength*texture2D(heightTexture,uv).r;
#endif
#else 
vfur_length=(furLength*r);
#endif
vec3 tangent1=vec3(normal.y,-normal.x,0);vec3 tangent2=vec3(-normal.z,0,normal.x);r=Rand(tangent1*r);float J=(2.0+4.0*r);r=Rand(tangent2*r);float K=(2.0+2.0*r);tangent1=tangent1*J+tangent2*K;tangent1=normalize(tangent1);vec3 newPosition=position+normal*vfur_length*cos(furAngle)+tangent1*vfur_length*sin(furAngle);
#ifdef HIGHLEVEL
vec3 forceDirection=vec3(0.0,0.0,0.0);forceDirection.x=sin(furTime+position.x*0.05)*0.2;forceDirection.y=cos(furTime*0.7+position.y*0.04)*0.2;forceDirection.z=sin(furTime*0.7+position.z*0.04)*0.2;vec3 displacement=vec3(0.0,0.0,0.0);displacement=furGravity+forceDirection;float displacementFactor=pow(furOffset,3.0);vec3 aNormal=normal;aNormal.xyz+=displacement*displacementFactor;newPosition=vec3(newPosition.x,newPosition.y,newPosition.z)+(normalize(aNormal)*furOffset*furSpacing);
#endif
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
gl_Position=viewProjection*finalWorld*vec4(newPosition,1.0);vec4 worldPos=finalWorld*vec4(newPosition,1.0);vPositionW=vec3(worldPos);
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#ifdef HIGHLEVEL
vFurUV=vDiffuseUV*furDensity;
#endif
#else
#ifdef HIGHLEVEL
vFurUV=uv*furDensity;
#endif
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[rf]||(q.ShadersStore[rf]=af);var of=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,ni,li,ec,S];for(let e of of)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var sf={name:rf,shader:af},cf=e({furPixelShaderWGSL:()=>ff});Z(),rl(),c(),d(),it(),x(),h(),il(),mr(),gr(),fc(),la(),hr(),ar();var lf=`furPixelShader`,uf=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;uniform furColor: vec4f;uniform furLength: f32;varying vPositionW: vec3f;varying vfur_length: f32;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
#ifdef HIGHLEVEL
uniform furOffset: f32;uniform furOcclusion: f32;var furTextureSampler: sampler;var furTexture: texture_2d<f32>;varying vFurUV: vec2f;
#endif
#include<logDepthDeclaration>
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<fogFragmentDeclaration>
#include<clipPlaneFragmentDeclaration>
fn Rand(rv: vec3f)->f32 {var x: f32=dot(rv, vec3f(12.9898,78.233,24.65487));return fract(sin(x)*43758.5453);}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f=uniforms.furColor;var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=baseColor*textureSample(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef HIGHLEVEL
var furTextureColor: vec4f=textureSample(furTexture,furTextureSampler, vec2f(fragmentInputs.vFurUV.x,fragmentInputs.vFurUV.y));if (furTextureColor.a<=0.0 || furTextureColor.g<uniforms.furOffset) {discard;}
var occlusion: f32=mix(0.0,furTextureColor.b*1.2,uniforms.furOffset);baseColor= vec4f(baseColor.xyz*max(occlusion,uniforms.furOcclusion),1.1-uniforms.furOffset);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var specularBase: vec3f= vec3f(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var finalDiffuse: vec3f=clamp(diffuseBase.rgb*baseColor.rgb,vec3f(0.0),vec3f(1.0));
#ifdef HIGHLEVEL
var color: vec4f= vec4f(finalDiffuse,alpha);
#else
var rr: f32=fragmentInputs.vfur_length/uniforms.furLength*0.5;var color: vec4f= vec4f(finalDiffuse*(0.5+rr),alpha);
#endif
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[lf]||(q.ShadersStoreWGSL[lf]=uf);var df=[ci,ao,K,lo,v,tn,uc,gi,ca,ol,_r,go,N];for(let e of df)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var ff={name:lf,shader:uf},pf=e({furVertexShaderWGSL:()=>_f});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M(),nt();var mf=`furVertexShader`,fa=`attribute position: vec3f;attribute normal: vec3f;
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
uniform furLength: f32;uniform furAngle: f32;
#ifdef HIGHLEVEL
uniform furOffset: f32;uniform furGravity: vec3f;uniform furTime: f32;uniform furSpacing: f32;uniform furDensity: f32;
#endif
#ifdef HEIGHTMAP
var heightTextureSampler: sampler;var heightTexture: texture_2d<f32>;
#endif
#ifdef HIGHLEVEL
varying vFurUV: vec2f;
#endif
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;uniform diffuseMatrix: mat4x4f;uniform vDiffuseInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
varying vfur_length: f32;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
fn Rand(rv: vec3f)->f32 {var x: f32=dot(rv, vec3f(12.9898,78.233,24.65487));return fract(sin(x)*43758.5453);}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var r: f32=Rand(vertexInputs.position);
#ifdef HEIGHTMAP
vertexOutputs.vfur_length=uniforms.furLength*textureSampleLevel(heightTexture,heightTextureSampler,vertexInputs.uv,0.).x;
#else
vertexOutputs.vfur_length=(uniforms.furLength*r);
#endif
var tangent1: vec3f= vec3f(vertexInputs.normal.y,-vertexInputs.normal.x,0);var tangent2: vec3f= vec3f(-vertexInputs.normal.z,0,vertexInputs.normal.x);r=Rand(tangent1*r);var J: f32=(2.0+4.0*r);r=Rand(tangent2*r);var K: f32=(2.0+2.0*r);tangent1=tangent1*J+tangent2*K;tangent1=normalize(tangent1);var newPosition: vec3f=vertexInputs.position+vertexInputs.normal*vertexOutputs.vfur_length*cos(uniforms.furAngle)+tangent1*vertexOutputs.vfur_length*sin(uniforms.furAngle);
#ifdef HIGHLEVEL
var forceDirection: vec3f= vec3f(0.0,0.0,0.0);forceDirection.x=sin(uniforms.furTime+vertexInputs.position.x*0.05)*0.2;forceDirection.y=cos(uniforms.furTime*0.7+vertexInputs.position.y*0.04)*0.2;forceDirection.z=sin(uniforms.furTime*0.7+vertexInputs.position.z*0.04)*0.2;var displacement: vec3f= vec3f(0.0,0.0,0.0);displacement=uniforms.furGravity+forceDirection;var displacementFactor: f32=pow(uniforms.furOffset,3.0);var aNormal: vec3f=vertexInputs.normal;aNormal=vec3f(aNormal.xyz+displacement*displacementFactor);newPosition= vec3f(newPosition.x,newPosition.y,newPosition.z)+(normalize(aNormal)*uniforms.furOffset*uniforms.furSpacing);
#endif
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
vertexOutputs.position=uniforms.viewProjection*finalWorld* vec4f(newPosition,1.0);var worldPos: vec4f=finalWorld* vec4f(newPosition,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vDiffuseInfos.x==0.)
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv2,1.0,0.0)).xy;}
#ifdef HIGHLEVEL
vertexOutputs.vFurUV=vertexOutputs.vDiffuseUV*uniforms.furDensity;
#endif
#else
#ifdef HIGHLEVEL
vertexOutputs.vFurUV=uv*uniforms.furDensity;
#endif
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[mf]||(q.ShadersStoreWGSL[mf]=fa);var gf=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le,so];for(let e of gf)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var _f={name:mf,shader:fa},ep=e({gradientPixelShader:()=>ip});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var tp=`gradientPixelShader`,np=`precision highp float;uniform vec4 vEyePosition;uniform vec4 topColor;uniform vec4 bottomColor;uniform float offset;uniform float scale;uniform float smoothness;varying vec3 vPositionW;varying vec3 vPosition;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0]
#include<__decl__lightFragment>[1]
#include<__decl__lightFragment>[2]
#include<__decl__lightFragment>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);float h=vPosition.y*scale+offset;float mysmoothness=clamp(smoothness,0.01,max(smoothness,10.));vec4 baseColor=mix(bottomColor,topColor,max(pow(max(h,0.0),mysmoothness),0.0));vec3 diffuseColor=baseColor.rgb;float alpha=baseColor.a;
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef EMISSIVE
vec3 diffuseBase=baseColor.rgb;
#else
vec3 diffuseBase=vec3(0.,0.,0.);
#endif
lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[tp]||(q.ShadersStore[tp]=np);var rp=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of rp)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var ip={name:tp,shader:np},ap=e({gradientVertexShader:()=>lp});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs(),ot();var op=`gradientVertexShader`,sp=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;varying vec3 vPosition;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);vPosition=position;
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[op]||(q.ShadersStore[op]=sp);var cp=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,ni,li,ec,S];for(let e of cp)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var lp={name:op,shader:sp},up=e({gradientPixelShaderWGSL:()=>mp});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var dp=`gradientPixelShader`,fp=`uniform vEyePosition: vec4f;uniform topColor: vec4f;uniform bottomColor: vec4f;uniform offset: f32;uniform scale: f32;uniform smoothness: f32;varying vPositionW: vec3f;varying vPosition: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0]
#include<lightUboDeclaration>[1]
#include<lightUboDeclaration>[2]
#include<lightUboDeclaration>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var h: f32=fragmentInputs.vPosition.y*uniforms.scale+uniforms.offset;var mysmoothness: f32=clamp(uniforms.smoothness,0.01,max(uniforms.smoothness,10.));var baseColor: vec4f=mix(uniforms.bottomColor,uniforms.topColor,vec4f(max(pow(max(h,0.0),mysmoothness),0.0)));var diffuseColor: vec3f=baseColor.rgb;var alpha: f32=baseColor.a;
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef EMISSIVE
var diffuseBase: vec3f=baseColor.rgb;
#else
var diffuseBase: vec3f= vec3f(0.,0.,0.);
#endif
var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;var color: vec4f= vec4f(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[dp]||(q.ShadersStoreWGSL[dp]=fp);var pp=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of pp)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var mp={name:dp,shader:fp},hp=e({gradientVertexShaderWGSL:()=>tm});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M(),nt();var gp=`gradientVertexShader`,_p=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;varying vPosition: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;vertexOutputs.vPosition=vertexInputs.position;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[gp]||(q.ShadersStoreWGSL[gp]=_p);var em=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le,so];for(let e of em)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var tm={name:gp,shader:_p},nm=e({gridPixelShader:()=>om});Z(),p(),oc(),T(),oa(),z(),mt(),cr();var rm=`gridPixelShader`,im=`#extension GL_OES_standard_derivatives : enable
#define SQRT2 1.41421356
#define PI 3.14159
#define MAX_OCTAVES 8
#define LINE_WIDTH_SCREEN_FRACTION 0.004
#define HORIZON_FADE_EXPONENT 400.0
#define ORIGIN_MARKER_SPAN 10000000.0
#define ORIGIN_MARKER_WIDTH_SCALE 0.00000015
#define ORIGIN_MARKER_THRESHOLD 0.0001
#define TRANSPARENT_MIN_OPACITY 0.08
precision highp float;uniform float visibility;uniform vec3 mainColor;uniform vec3 lineColor;uniform vec4 gridControl;uniform vec3 gridOffset;uniform float gridThicknessModifier;
#ifdef MULTI_SCALE
uniform float minGridSpacing;uniform float gridOctaves;
#endif
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
uniform vec3 cameraPosition;uniform vec2 viewportSize;
#endif
#ifdef BELOW_LINE_COLOR
uniform vec3 belowLineColor;
#endif
varying vec3 vPosition;varying vec3 vNormal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vec3 vWorldPos;
#endif
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#ifdef OPACITY
varying vec2 vOpacityUV;uniform sampler2D opacitySampler;uniform vec2 vOpacityInfos;
#endif
float getDynamicVisibility(float position) {float majorGridFrequency=gridControl.y;if (floor(position+0.5)==floor(position/majorGridFrequency+0.5)*majorGridFrequency)
{return 1.0;}
return gridControl.z;}
float getAnisotropicAttenuation(float differentialLength) {const float maxNumberOfLines=10.0;return clamp(1.0/(differentialLength+1.0)-1.0/maxNumberOfLines,0.0,1.0);}
float isPointOnLine(float position,float differentialLength) {float fractionPartOfPosition=position-floor(position+0.5); 
fractionPartOfPosition/=differentialLength; 
#ifdef ANTIALIAS
fractionPartOfPosition=clamp(fractionPartOfPosition,-1.,1.);float result=0.5+0.5*cos(fractionPartOfPosition*PI); 
return result;
#else
return abs(fractionPartOfPosition)<SQRT2/4. ? 1. : 0.;
#endif
}
float contributionOnAxis(float position,float tcLineWidthCap,float thicknessModifier) {float dPosDx=dFdx(position);float dPosDy=dFdy(position);float differentialLength=length(vec2(dPosDx,dPosDy))*SQRT2;if (tcLineWidthCap>0.0) {differentialLength=max(differentialLength,tcLineWidthCap);}
float lineWidth=differentialLength*thicknessModifier;float result=isPointOnLine(position,lineWidth);result*=getDynamicVisibility(position);result*=getAnisotropicAttenuation(differentialLength);return result;}
float normalImpactOnAxis(float x) {float normalImpact=clamp(1.0-3.0*abs(x*x*x),0.0,1.0);return normalImpact;}
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 normal=normalize(vNormal);float horizonFade=1.0;float tcLineWidthCap=0.0;
#if defined(HORIZON_FADE) || defined(ORIGIN_MARKER)
float tc=length(vWorldPos-cameraPosition);
#endif
#ifdef HORIZON_FADE
tcLineWidthCap=LINE_WIDTH_SCREEN_FRACTION*tc/viewportSize.y;vec3 rd=normalize(vWorldPos-cameraPosition);if (abs(rd.y)>0.99) {horizonFade=1.0;} else {vec3 flatRayDir=normalize(vec3(rd.x,0.0,rd.z));horizonFade=-pow(abs(dot(rd,flatRayDir)),HORIZON_FADE_EXPONENT)+1.0;}
#endif
float grid=0.0;
#ifdef MULTI_SCALE
for (int i=0; i<MAX_OCTAVES; i++) {if (i>=int(gridOctaves)) break;float scale=minGridSpacing*pow(10.0,float(i));vec3 gridPos=(vPosition+gridOffset.xyz)/scale;float gx=contributionOnAxis(gridPos.x,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.x);float gy=contributionOnAxis(gridPos.y,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.y);float gz=contributionOnAxis(gridPos.z,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.z);
#ifdef MAX_LINE
grid=max(grid,clamp(max(max(gx,gy),gz),0.,1.));
#else
grid=max(grid,clamp(gx+gy+gz,0.,1.));
#endif
}
#else
float gridRatio=gridControl.x;vec3 gridPos=(vPosition+gridOffset.xyz)/gridRatio;float x=contributionOnAxis(gridPos.x,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.x);float y=contributionOnAxis(gridPos.y,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.y);float z=contributionOnAxis(gridPos.z,tcLineWidthCap,gridThicknessModifier)*normalImpactOnAxis(normal.z);
#ifdef MAX_LINE
grid=clamp(max(max(x,y),z),0.,1.);
#else
grid=clamp(x+y+z,0.,1.);
#endif
#endif
grid*=horizonFade;
#ifdef ORIGIN_MARKER
float tcOrigin=ORIGIN_MARKER_WIDTH_SCALE*tc/viewportSize.y;float ox=contributionOnAxis(vWorldPos.x/ORIGIN_MARKER_SPAN,tcOrigin,gridThicknessModifier);float oz=contributionOnAxis(vWorldPos.z/ORIGIN_MARKER_SPAN,tcOrigin,gridThicknessModifier);float originMask=clamp(ox+oz,0.0,1.0)*horizonFade;if (originMask>ORIGIN_MARKER_THRESHOLD) grid=originMask;
#endif
#ifdef BELOW_LINE_COLOR
bool belowSurface=cameraPosition.y<vWorldPos.y;vec3 effectiveLineColor=belowSurface ? belowLineColor : lineColor;
#else
vec3 effectiveLineColor=lineColor;
#endif
vec3 color=mix(mainColor,effectiveLineColor,grid);
#ifdef FOG
#include<fogFragment>
#endif
float opacity=gridControl.w;
#ifdef LINES_ONLY
if (grid<0.01) discard;opacity=clamp(grid,TRANSPARENT_MIN_OPACITY,gridControl.w*grid);
#endif
#ifdef OPACITY
opacity*=texture2D(opacitySampler,vOpacityUV).a;
#endif
gl_FragColor=vec4(color.rgb,opacity*visibility);
#ifdef PREMULTIPLYALPHA
gl_FragColor.rgb*=opacity;
#endif
#include<logDepthFragment>
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[rm]||(q.ShadersStore[rm]=im);var am=[_t,to,hn,ii,A,ll,tr];for(let e of am)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var om={name:rm,shader:im},sm=e({gridVertexShader:()=>dm});Z(),is(),ui(),oi(),oc(),pr(),ss(),ut(),lr(),ls(),eo();var cm=`gridVertexShader`,lm=`precision highp float;attribute vec3 position;attribute vec3 normal;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#include<instancesDeclaration>
#include<__decl__sceneVertex>
varying vec3 vPosition;varying vec3 vNormal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vec3 vWorldPos;
#endif
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#ifdef OPACITY
varying vec2 vOpacityUV;uniform mat4 opacityMatrix;uniform vec2 vOpacityInfos;
#endif
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
vec4 worldPos=finalWorld*vec4(position,1.0);
#include<fogVertex>
vec4 cameraSpacePosition=view*worldPos;gl_Position=projection*cameraSpacePosition;
#ifdef OPACITY
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
if (vOpacityInfos.x==0.)
{vOpacityUV=vec2(opacityMatrix*vec4(uv,1.0,0.0));}
else
{vOpacityUV=vec2(opacityMatrix*vec4(uv2,1.0,0.0));}
#endif 
#include<clipPlaneVertex>
#include<logDepthVertex>
vPosition=position;vNormal=normal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
vWorldPos=worldPos.xyz;
#endif
#define CUSTOM_VERTEX_MAIN_END
}`;q.ShadersStore[cm]||(q.ShadersStore[cm]=lm);var um=[as,di,si,to,ia,os,r,li,L,ni];for(let e of um)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var dm={name:cm,shader:lm},fm=e({gridPixelShaderWGSL:()=>gm});Z(),il(),d(),h(),mr(),hr(),la(),ar();var pm=`gridPixelShader`,mm=`#define SQRT2 1.41421356
#define PI 3.14159
#define MAX_OCTAVES 8
#define LINE_WIDTH_SCREEN_FRACTION 0.004
#define HORIZON_FADE_EXPONENT 400.0
#define ORIGIN_MARKER_SPAN 10000000.0
#define ORIGIN_MARKER_WIDTH_SCALE 0.00000015
#define ORIGIN_MARKER_THRESHOLD 0.0001
#define TRANSPARENT_MIN_OPACITY 0.08
uniform visibility: f32;uniform mainColor: vec3f;uniform lineColor: vec3f;uniform gridControl: vec4f;uniform gridOffset: vec3f;uniform gridThicknessModifier: f32;
#ifdef MULTI_SCALE
uniform minGridSpacing: f32;uniform gridOctaves: f32;
#endif
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
uniform cameraPosition: vec3f;uniform viewportSize: vec2f;
#endif
#ifdef BELOW_LINE_COLOR
uniform belowLineColor: vec3f;
#endif
varying vPosition: vec3f;varying vNormal: vec3f;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vWorldPos: vec3f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#ifdef OPACITY
varying vOpacityUV: vec2f;var opacitySamplerSampler: sampler;var opacitySampler: texture_2d<f32>;uniform vOpacityInfos: vec2f;
#endif
fn getDynamicVisibility(position: f32)->f32 {var majorGridFrequency: f32=uniforms.gridControl.y;if (floor(position+0.5)==floor(position/majorGridFrequency+0.5)*majorGridFrequency)
{return 1.0;}
return uniforms.gridControl.z;}
fn getAnisotropicAttenuation(differentialLength: f32)->f32 {let maxNumberOfLines: f32=10.0;return clamp(1.0/(differentialLength+1.0)-1.0/maxNumberOfLines,0.0,1.0);}
fn isPointOnLine(position: f32,differentialLength: f32)->f32 {var fractionPartOfPosition: f32=position-floor(position+0.5);fractionPartOfPosition=fractionPartOfPosition/differentialLength;
#ifdef ANTIALIAS
fractionPartOfPosition=clamp(fractionPartOfPosition,-1.,1.);var result: f32=0.5+0.5*cos(fractionPartOfPosition*PI);return result;
#else
if (abs(fractionPartOfPosition)<SQRT2/4.) {return 1.;}
return 0.;
#endif
}
fn contributionOnAxis(position: f32,tcLineWidthCap: f32,thicknessModifier: f32)->f32 {let dPosDx: f32=dpdx(position);let dPosDy: f32=dpdy(position);var differentialLength: f32=length(vec2f(dPosDx,dPosDy))*SQRT2;if (tcLineWidthCap>0.0) {differentialLength=max(differentialLength,tcLineWidthCap);}
let lineWidth: f32=differentialLength*thicknessModifier;var result: f32=isPointOnLine(position,lineWidth);result=result*getDynamicVisibility(position);result=result*getAnisotropicAttenuation(differentialLength);return result;}
fn normalImpactOnAxis(x: f32)->f32 {var normalImpact: f32=clamp(1.0-3.0*abs(x*x*x),0.0,1.0);return normalImpact;}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var normal: vec3f=normalize(fragmentInputs.vNormal);var horizonFade: f32=1.0;var tcLineWidthCap: f32=0.0;
#if defined(HORIZON_FADE) || defined(ORIGIN_MARKER)
var tc: f32=length(fragmentInputs.vWorldPos-uniforms.cameraPosition);
#ifdef HORIZON_FADE
tcLineWidthCap=LINE_WIDTH_SCREEN_FRACTION*tc/uniforms.viewportSize.y;let rd: vec3f=normalize(fragmentInputs.vWorldPos-uniforms.cameraPosition);if (abs(rd.y)>0.99) {horizonFade=1.0;} else {let flatRayDir: vec3f=normalize(vec3f(rd.x,0.0,rd.z));horizonFade=-pow(abs(dot(rd,flatRayDir)),HORIZON_FADE_EXPONENT)+1.0;}
#endif
#endif
var grid: f32=0.0;
#ifdef MULTI_SCALE
for (var i: i32=0; i<MAX_OCTAVES; i++) {if (i>=i32(uniforms.gridOctaves)) { break; }
let scale: f32=uniforms.minGridSpacing*pow(10.0,f32(i));let gridPos: vec3f=(fragmentInputs.vPosition+uniforms.gridOffset.xyz)/scale;let gx: f32=contributionOnAxis(gridPos.x,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.x);let gy: f32=contributionOnAxis(gridPos.y,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.y);let gz: f32=contributionOnAxis(gridPos.z,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.z);
#ifdef MAX_LINE
grid=max(grid,clamp(max(max(gx,gy),gz),0.,1.));
#else
grid=max(grid,clamp(gx+gy+gz,0.,1.));
#endif
}
#else
let gridRatio: f32=uniforms.gridControl.x;let gridPos: vec3f=(fragmentInputs.vPosition+uniforms.gridOffset.xyz)/gridRatio;let x: f32=contributionOnAxis(gridPos.x,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.x);let y: f32=contributionOnAxis(gridPos.y,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.y);let z: f32=contributionOnAxis(gridPos.z,tcLineWidthCap,uniforms.gridThicknessModifier)*normalImpactOnAxis(normal.z);
#ifdef MAX_LINE
grid=clamp(max(max(x,y),z),0.,1.);
#else
grid=clamp(x+y+z,0.,1.);
#endif
#endif
grid=grid*horizonFade;
#ifdef ORIGIN_MARKER
let tcOrigin: f32=ORIGIN_MARKER_WIDTH_SCALE*tc/uniforms.viewportSize.y;let ox: f32=contributionOnAxis(fragmentInputs.vWorldPos.x/ORIGIN_MARKER_SPAN,tcOrigin,uniforms.gridThicknessModifier);let oz: f32=contributionOnAxis(fragmentInputs.vWorldPos.z/ORIGIN_MARKER_SPAN,tcOrigin,uniforms.gridThicknessModifier);let originMask: f32=clamp(ox+oz,0.0,1.0)*horizonFade;if (originMask>ORIGIN_MARKER_THRESHOLD) { grid=originMask; }
#endif
#ifdef BELOW_LINE_COLOR
let belowSurface: bool=uniforms.cameraPosition.y<fragmentInputs.vWorldPos.y;let effectiveLineColor: vec3f=select(uniforms.lineColor,uniforms.belowLineColor,belowSurface);
#else
let effectiveLineColor: vec3f=uniforms.lineColor;
#endif
var color: vec4f=vec4f(mix(uniforms.mainColor,effectiveLineColor,vec3f(grid)),1.0);
#ifdef FOG
#include<fogFragment>
#endif
var opacity: f32=uniforms.gridControl.w;
#ifdef LINES_ONLY
if (grid<0.01) { discard; }
opacity=clamp(grid,TRANSPARENT_MIN_OPACITY,uniforms.gridControl.w*grid);
#endif
#ifdef OPACITY
opacity=opacity*textureSample(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV).a;
#endif
fragmentOutputs.color=vec4f(color.rgb,opacity*uniforms.visibility);
#ifdef PREMULTIPLYALPHA
fragmentOutputs.color=vec4f(fragmentOutputs.color.rgb*opacity,fragmentOutputs.color.a);
#endif
#include<logDepthFragment>
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStoreWGSL[pm]||(q.ShadersStoreWGSL[pm]=mm);var hm=[uc,K,tn,gi,go,_r,N];for(let e of hm)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var gm={name:pm,shader:mm},_m=e({gridVertexShaderWGSL:()=>rh});Z(),j(),ma(),d(),D(),hi(),s(),ac(),pi(),st();var eh=`gridVertexShader`,th=`attribute position: vec3f;attribute normal: vec3f;
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#include<instancesDeclaration>
#include<sceneUboDeclaration>
varying vPosition: vec3f;varying vNormal: vec3f;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vWorldPos: vec3f;
#endif
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#ifdef OPACITY
varying vOpacityUV: vec2f;uniform opacityMatrix: mat4x4f;uniform vOpacityInfos: vec2f;
#endif
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);
#include<fogVertex>
var cameraSpacePosition: vec4f=scene.view*worldPos;vertexOutputs.position=scene.projection*cameraSpacePosition;
#ifdef OPACITY
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
if (uniforms.vOpacityInfos.x==0.)
{vertexOutputs.vOpacityUV=(uniforms.opacityMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vOpacityUV=(uniforms.opacityMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
vertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vNormal=vertexInputs.normal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
vertexOutputs.vWorldPos=worldPos.xyz;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[eh]||(q.ShadersStoreWGSL[eh]=th);var nh=[B,ha,K,_n,mi,io,ht,fi,C];for(let e of nh)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var rh={name:eh,shader:th};nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var ih=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.NDOTL=!0,this.CUSTOMUSERLIGHTING=!0,this.CELLBASIC=!0,this.DEPTHPREPASS=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},ah=(()=>{var e,t,n,r,i;let a=ue,s,c=[],l=[],u,d=[],p=[],h,g=[],_=[],v,ee=[],b=[],x,ne=[],re=[],S,C=[],w=[],T,E=[],D=[],ie,O=[],k=[],ae,A=[],j=[];return e=class extends a{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get computeHighLevel(){return $(this,n,`f`)}set computeHighLevel(e){W(this,n,e,`f`)}get disableLighting(){return $(this,r,`f`)}set disableLighting(e){W(this,r,e,`f`)}get maxSimultaneousLights(){return $(this,i,`f`)}set maxSimultaneousLights(e){W(this,i,e,`f`)}constructor(e,a,o=!1){super(e,a,void 0,o),this._diffuseTexture=Q(this,c,void 0),t.set(this,(Q(this,l),Q(this,d,void 0))),this.diffuseColor=(Q(this,p),Q(this,g,new H(1,1,1))),this._computeHighLevel=(Q(this,_),Q(this,ee,!1)),n.set(this,(Q(this,b),Q(this,ne,void 0))),this._disableLighting=(Q(this,re),Q(this,C,!1)),r.set(this,(Q(this,w),Q(this,E,void 0))),this._maxSimultaneousLights=(Q(this,D),Q(this,O,4)),i.set(this,(Q(this,k),Q(this,A,void 0))),Q(this,j)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new ih;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,s.texturesEnabled&&this._diffuseTexture&&m.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(a.CELLBASIC=!this.computeHighLevel,ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],d=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`cell`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights-1},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),te(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this._maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return super.hasTexture(e)?!0:this._diffuseTexture===e}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),super.dispose(e)}getClassName(){return`CellMaterial`}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.CellMaterial`,e}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;s=[Y(`diffuseTexture`)],u=[J(`_markAllSubMeshesAsTexturesDirty`)],h=[hd(`diffuse`)],v=[X(`computeHighLevel`)],x=[J(`_markAllSubMeshesAsTexturesDirty`)],S=[X(`disableLighting`)],T=[J(`_markAllSubMeshesAsLightsDirty`)],ie=[X(`maxSimultaneousLights`)],ae=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,u,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},d,p),f(e,null,x,{kind:`accessor`,name:`computeHighLevel`,static:!1,private:!1,access:{has:e=>`computeHighLevel`in e,get:e=>e.computeHighLevel,set:(e,t)=>{e.computeHighLevel=t}},metadata:t},ne,re),f(e,null,T,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},E,D),f(e,null,ae,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},A,j),f(null,null,s,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},c,l),f(null,null,h,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},g,_),f(null,null,v,{kind:`field`,name:`_computeHighLevel`,static:!1,private:!1,access:{has:e=>`_computeHighLevel`in e,get:e=>e._computeHighLevel,set:(e,t)=>{e._computeHighLevel=t}},metadata:t},ee,b),f(null,null,S,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},C,w),f(null,null,ie,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},O,k),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>sa),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>ic),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>cu),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>ru),void 0,import.meta.url)]),e})();I(`BABYLON.CellMaterial`,ah),ef(),sd(),_e(),ee(),sl(),ns(),pe(),ds(),R(),et(),rc();var oh=class{constructor(){}},sh=class e extends mc{AttachAfterBind(e,t){if(this._newUniformInstances)for(let e in this._newUniformInstances){let n=e.toString().split(`-`);n[0]==`vec2`?t.setVector2(n[1],this._newUniformInstances[e]):n[0]==`vec3`?this._newUniformInstances[e]instanceof H?t.setColor3(n[1],this._newUniformInstances[e]):t.setVector3(n[1],this._newUniformInstances[e]):n[0]==`vec4`?(this._newUniformInstances[e]instanceof re?t.setDirectColor4(n[1],this._newUniformInstances[e]):t.setVector4(n[1],this._newUniformInstances[e]),t.setVector4(n[1],this._newUniformInstances[e])):n[0]==`mat4`?t.setMatrix(n[1],this._newUniformInstances[e]):n[0]==`float`&&t.setFloat(n[1],this._newUniformInstances[e])}if(this._newSamplerInstances)for(let e in this._newSamplerInstances){let n=e.toString().split(`-`);n[0]==`sampler2D`&&this._newSamplerInstances[e].isReady&&this._newSamplerInstances[e].isReady()&&t.setTexture(n[1],this._newSamplerInstances[e])}}ReviewUniform(e,t){if(e==`uniform`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)==-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));if(e==`sampler`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)!=-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));return t}Builder(e,t,n,r,i,a){a&&this._customAttributes&&this._customAttributes.length>0&&a.push(...this._customAttributes),this.ReviewUniform(`uniform`,t),this.ReviewUniform(`sampler`,r);let o=this._createdShaderName;return hf.ShadersStore[o+`VertexShader`]&&hf.ShadersStore[o+`PixelShader`]||(hf.ShadersStore[o+`VertexShader`]=this._injectCustomCode(this.VertexShader,`vertex`),hf.ShadersStore[o+`PixelShader`]=this._injectCustomCode(this.FragmentShader,`fragment`)),o}_injectCustomCode(e,t){let n=this._getCustomCode(t);for(let t in n){let r=n[t];if(r&&r.length>0){let n=`#define `+t;e=e.replace(n,`
`+r+`
`+n)}}return e}_getCustomCode(e){return e===`vertex`?{CUSTOM_VERTEX_BEGIN:this.CustomParts.Vertex_Begin,CUSTOM_VERTEX_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Vertex_Definitions||``),CUSTOM_VERTEX_MAIN_BEGIN:this.CustomParts.Vertex_MainBegin,CUSTOM_VERTEX_UPDATE_POSITION:this.CustomParts.Vertex_Before_PositionUpdated,CUSTOM_VERTEX_UPDATE_NORMAL:this.CustomParts.Vertex_Before_NormalUpdated,CUSTOM_VERTEX_MAIN_END:this.CustomParts.Vertex_MainEnd,CUSTOM_VERTEX_UPDATE_WORLDPOS:this.CustomParts.Vertex_After_WorldPosComputed}:{CUSTOM_FRAGMENT_BEGIN:this.CustomParts.Fragment_Begin,CUSTOM_FRAGMENT_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Fragment_Definitions||``),CUSTOM_FRAGMENT_MAIN_BEGIN:this.CustomParts.Fragment_MainBegin,CUSTOM_FRAGMENT_UPDATE_DIFFUSE:this.CustomParts.Fragment_Custom_Diffuse,CUSTOM_FRAGMENT_UPDATE_ALPHA:this.CustomParts.Fragment_Custom_Alpha,CUSTOM_FRAGMENT_BEFORE_LIGHTS:this.CustomParts.Fragment_Before_Lights,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:this.CustomParts.Fragment_Before_FragColor,CUSTOM_FRAGMENT_MAIN_END:this.CustomParts.Fragment_MainEnd,CUSTOM_FRAGMENT_BEFORE_FOG:this.CustomParts.Fragment_Before_Fog}}constructor(t,n){super(t,n,!0),this.CustomParts=new oh,this.customShaderNameResolve=this.Builder,this.FragmentShader=hf.ShadersStore.defaultPixelShader,this.VertexShader=hf.ShadersStore.defaultVertexShader,e.ShaderIndexer++,this._createdShaderName=`custom_`+e.ShaderIndexer}_afterBind(e,t=null,n){if(t){this.AttachAfterBind(e,t);try{super._afterBind(e,t,n)}catch{}}}AddUniform(e,t,n){return this._customUniform||(this._customUniform=[],this._newUniforms=[],this._newSamplerInstances={},this._newUniformInstances={}),n&&(t.indexOf(`sampler`)==-1?this._newUniformInstances[t+`-`+e]=n:this._newSamplerInstances[t+`-`+e]=n),this._customUniform.push(`uniform `+t+` `+e+`;`),this._newUniforms.push(e),this}AddAttribute(e){return this._customAttributes||=[],this._customAttributes.push(e),this}Fragment_Begin(e){return this.CustomParts.Fragment_Begin=e,this}Fragment_Definitions(e){return this.CustomParts.Fragment_Definitions=e,this}Fragment_MainBegin(e){return this.CustomParts.Fragment_MainBegin=e,this}Fragment_MainEnd(e){return this.CustomParts.Fragment_MainEnd=e,this}Fragment_Custom_Diffuse(e){return this.CustomParts.Fragment_Custom_Diffuse=e.replace(`result`,`diffuseColor`),this}Fragment_Custom_Alpha(e){return this.CustomParts.Fragment_Custom_Alpha=e.replace(`result`,`alpha`),this}Fragment_Before_Lights(e){return this.CustomParts.Fragment_Before_Lights=e,this}Fragment_Before_Fog(e){return this.CustomParts.Fragment_Before_Fog=e,this}Fragment_Before_FragColor(e){return this.CustomParts.Fragment_Before_FragColor=e.replace(`result`,`color`),this}Vertex_Begin(e){return this.CustomParts.Vertex_Begin=e,this}Vertex_Definitions(e){return this.CustomParts.Vertex_Definitions=e,this}Vertex_MainBegin(e){return this.CustomParts.Vertex_MainBegin=e,this}Vertex_Before_PositionUpdated(e){return this.CustomParts.Vertex_Before_PositionUpdated=e.replace(`result`,`positionUpdated`),this}Vertex_Before_NormalUpdated(e){return this.CustomParts.Vertex_Before_NormalUpdated=e.replace(`result`,`normalUpdated`),this}Vertex_After_WorldPosComputed(e){return this.CustomParts.Vertex_After_WorldPosComputed=e,this}Vertex_MainEnd(e){return this.CustomParts.Vertex_MainEnd=e,this}};sh.ShaderIndexer=1,I(`BABYLON.CustomMaterial`,sh),ga(),aa(),ns(),_c(),ds(),no(),R(),na(),dt();var ch=class{constructor(){}},lh=class e extends gt{AttachAfterBind(e,t){if(this._newUniformInstances)for(let e in this._newUniformInstances){let n=e.toString().split(`-`);n[0]==`vec2`?t.setVector2(n[1],this._newUniformInstances[e]):n[0]==`vec3`?this._newUniformInstances[e]instanceof H?t.setColor3(n[1],this._newUniformInstances[e]):t.setVector3(n[1],this._newUniformInstances[e]):n[0]==`vec4`?(this._newUniformInstances[e]instanceof re?t.setDirectColor4(n[1],this._newUniformInstances[e]):t.setVector4(n[1],this._newUniformInstances[e]),t.setVector4(n[1],this._newUniformInstances[e])):n[0]==`mat4`?t.setMatrix(n[1],this._newUniformInstances[e]):n[0]==`float`&&t.setFloat(n[1],this._newUniformInstances[e])}if(this._newSamplerInstances)for(let e in this._newSamplerInstances){let n=e.toString().split(`-`);n[0]==`sampler2D`&&this._newSamplerInstances[e].isReady&&this._newSamplerInstances[e].isReady()&&t.setTexture(n[1],this._newSamplerInstances[e])}}ReviewUniform(e,t){if(e==`uniform`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)==-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));if(e==`sampler`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)!=-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));return t}Builder(e,t,n,r,i,o,s){if(s){let e=s.processFinalCode;s.processFinalCode=(t,n)=>{if(t===`vertex`)return e?e(t,n):n;let r=new a(n);return r.inlineToken=`#define pbr_inline`,r.processCode(),e?e(t,r.code):r.code}}o&&this._customAttributes&&this._customAttributes.length>0&&o.push(...this._customAttributes),this.ReviewUniform(`uniform`,t),this.ReviewUniform(`sampler`,r);let c=this._createdShaderName;return hf.ShadersStore[c+`VertexShader`]&&hf.ShadersStore[c+`PixelShader`]||(hf.ShadersStore[c+`VertexShader`]=this._injectCustomCode(this.VertexShader,`vertex`),hf.ShadersStore[c+`PixelShader`]=this._injectCustomCode(this.FragmentShader,`fragment`)),c}_injectCustomCode(e,t){let n=this._getCustomCode(t);for(let t in n){let r=n[t];if(r&&r.length>0){let n=`#define `+t;e=e.replace(n,`
`+r+`
`+n)}}return e}_getCustomCode(e){return e===`vertex`?{CUSTOM_VERTEX_BEGIN:this.CustomParts.Vertex_Begin,CUSTOM_VERTEX_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Vertex_Definitions||``),CUSTOM_VERTEX_MAIN_BEGIN:this.CustomParts.Vertex_MainBegin,CUSTOM_VERTEX_UPDATE_POSITION:this.CustomParts.Vertex_Before_PositionUpdated,CUSTOM_VERTEX_UPDATE_NORMAL:this.CustomParts.Vertex_Before_NormalUpdated,CUSTOM_VERTEX_MAIN_END:this.CustomParts.Vertex_MainEnd,CUSTOM_VERTEX_UPDATE_WORLDPOS:this.CustomParts.Vertex_After_WorldPosComputed}:{CUSTOM_FRAGMENT_BEGIN:this.CustomParts.Fragment_Begin,CUSTOM_FRAGMENT_MAIN_BEGIN:this.CustomParts.Fragment_MainBegin,CUSTOM_FRAGMENT_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Fragment_Definitions||``),CUSTOM_FRAGMENT_UPDATE_ALBEDO:this.CustomParts.Fragment_Custom_Albedo,CUSTOM_FRAGMENT_UPDATE_ALPHA:this.CustomParts.Fragment_Custom_Alpha,CUSTOM_FRAGMENT_BEFORE_LIGHTS:this.CustomParts.Fragment_Before_Lights,CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:this.CustomParts.Fragment_Custom_MetallicRoughness,CUSTOM_FRAGMENT_UPDATE_MICROSURFACE:this.CustomParts.Fragment_Custom_MicroSurface,CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION:this.CustomParts.Fragment_Before_FinalColorComposition,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:this.CustomParts.Fragment_Before_FragColor,CUSTOM_FRAGMENT_MAIN_END:this.CustomParts.Fragment_MainEnd,CUSTOM_FRAGMENT_BEFORE_FOG:this.CustomParts.Fragment_Before_Fog}}constructor(t,n){super(t,n,!0),this._customEffects=new Set,this.CustomParts=new ch,this.customShaderNameResolve=this.Builder,this.FragmentShader=hf.ShadersStore.pbrPixelShader,this.VertexShader=hf.ShadersStore.pbrVertexShader,this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockAlbedoOpacity>/g,hf.IncludesShadersStore.pbrBlockAlbedoOpacity),this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockReflectivity>/g,hf.IncludesShadersStore.pbrBlockReflectivity),this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockFinalColorComposition>/g,hf.IncludesShadersStore.pbrBlockFinalColorComposition),e.ShaderIndexer++,this._createdShaderName=`custompbr_`+e.ShaderIndexer,this.onEffectCreatedObservable.add(({effect:e,subMesh:t})=>{let n=t?.effect;this._isCreatedShaderEffect(e)&&this._customEffects.add(e),(!this.allowShaderHotSwapping||e.isReady())&&n&&n!==e&&this._isCreatedShaderEffect(n)&&(n.dispose(),n.isDisposed&&this._customEffects.delete(n))})}_isCreatedShaderEffect(e){return e._key.startsWith(this._createdShaderName+`+`)}dispose(e,t){delete hf.ShadersStore[this._createdShaderName+`VertexShader`],delete hf.ShadersStore[this._createdShaderName+`PixelShader`],super.dispose(e,t),this._customEffects.forEach(e=>{e.dispose(!0)}),this._customEffects.clear()}_afterBind(e,t=null,n){if(t){this.AttachAfterBind(e,t);try{super._afterBind(e,t,n)}catch{}}}AddUniform(e,t,n){return this._customUniform||(this._customUniform=[],this._newUniforms=[],this._newSamplerInstances={},this._newUniformInstances={}),n&&(t.indexOf(`sampler`)==-1?this._newUniformInstances[t+`-`+e]=n:this._newSamplerInstances[t+`-`+e]=n),this._customUniform.push(`uniform `+t+` `+e+`;`),this._newUniforms.push(e),this}AddAttribute(e){return this._customAttributes||=[],this._customAttributes.push(e),this}Fragment_Begin(e){return this.CustomParts.Fragment_Begin=e,this}Fragment_Definitions(e){return this.CustomParts.Fragment_Definitions=e,this}Fragment_MainBegin(e){return this.CustomParts.Fragment_MainBegin=e,this}Fragment_Custom_Albedo(e){return this.CustomParts.Fragment_Custom_Albedo=e.replace(`result`,`surfaceAlbedo`),this}Fragment_Custom_Alpha(e){return this.CustomParts.Fragment_Custom_Alpha=e.replace(`result`,`alpha`),this}Fragment_Before_Lights(e){return this.CustomParts.Fragment_Before_Lights=e,this}Fragment_Custom_MetallicRoughness(e){return this.CustomParts.Fragment_Custom_MetallicRoughness=e,this}Fragment_Custom_MicroSurface(e){return this.CustomParts.Fragment_Custom_MicroSurface=e,this}Fragment_Before_Fog(e){return this.CustomParts.Fragment_Before_Fog=e,this}Fragment_Before_FinalColorComposition(e){return this.CustomParts.Fragment_Before_FinalColorComposition=e,this}Fragment_Before_FragColor(e){return this.CustomParts.Fragment_Before_FragColor=e.replace(`result`,`color`),this}Fragment_MainEnd(e){return this.CustomParts.Fragment_MainEnd=e,this}Vertex_Begin(e){return this.CustomParts.Vertex_Begin=e,this}Vertex_Definitions(e){return this.CustomParts.Vertex_Definitions=e,this}Vertex_MainBegin(e){return this.CustomParts.Vertex_MainBegin=e,this}Vertex_Before_PositionUpdated(e){return this.CustomParts.Vertex_Before_PositionUpdated=e.replace(`result`,`positionUpdated`),this}Vertex_Before_NormalUpdated(e){return this.CustomParts.Vertex_Before_NormalUpdated=e.replace(`result`,`normalUpdated`),this}Vertex_After_WorldPosComputed(e){return this.CustomParts.Vertex_After_WorldPosComputed=e,this}Vertex_MainEnd(e){return this.CustomParts.Vertex_MainEnd=e,this}};lh.ShaderIndexer=1,I(`BABYLON.PBRCustomMaterial`,lh),nn(),pd(),ad(),R(),_o(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var uh=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.UV1=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.BonesPerMesh=0,this.NUM_BONE_INFLUENCERS=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},dh=(()=>{var e,t,n,r;let i=ue,a,s=[],c=[],l,u=[],d=[],p,h=[],g=[],_,v=[],ee=[],b,x=[],ne=[],re,S=[],C=[],w,T=[],E=[],D,ie=[],O=[];return e=class extends i{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get distortionTexture(){return $(this,n,`f`)}set distortionTexture(e){W(this,n,e,`f`)}get opacityTexture(){return $(this,r,`f`)}set opacityTexture(e){W(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=Q(this,s,void 0),t.set(this,(Q(this,c),Q(this,u,void 0))),this._distortionTexture=(Q(this,d),Q(this,h,void 0)),n.set(this,(Q(this,g),Q(this,v,void 0))),this._opacityTexture=(Q(this,ee),Q(this,x,void 0)),r.set(this,(Q(this,ne),Q(this,S,void 0))),this.diffuseColor=(Q(this,C),Q(this,T,new H(1,1,1))),this.speed=(Q(this,E),Q(this,ie,1)),this._scaledDiffuse=(Q(this,O),new H),this._lastTime=0}needAlphaBlending(){return!1}needAlphaTesting(){return!0}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new uh;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,this._diffuseTexture&&m.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(a.ALPHATEST=!!this._opacityTexture,a._areMiscDirty&&(a.POINTSIZE=this.pointsCloud||s.forcePointsCloud,a.FOG=s.fogEnabled&&t.applyFog&&s.fogMode!==du.FOGMODE_NONE&&this.fogEnabled,a.LOGARITHMICDEPTH=this._useLogarithmicDepth),dc(s,c,this,a,!!r),_l(t,a,!1,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.UV1&&i.push(G.UVKind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`time`,`speed`];an(l);let u=a.toString();n.setEffect(s.getEngine().createEffect(`fire`,{attributes:i,uniformsNames:l,uniformBuffersNames:[],samplers:[`diffuseSampler`,`distortionSampler`,`opacitySampler`],defines:u,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:null,maxSimultaneousLights:4,transformFeedbackVaryings:null,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix()),this._activeEffect.setTexture(`distortionSampler`,this._distortionTexture),this._activeEffect.setTexture(`opacitySampler`,this._opacityTexture)),te(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this._scaledDiffuse,this.alpha*t.visibility),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._lastTime+=r.getEngine().getDeltaTime(),this._activeEffect.setFloat(`time`,this._lastTime),this._activeEffect.setFloat(`speed`,this.speed),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),this._distortionTexture&&this._distortionTexture.animations&&this._distortionTexture.animations.length>0&&e.push(this._distortionTexture),this._opacityTexture&&this._opacityTexture.animations&&this._opacityTexture.animations.length>0&&e.push(this._opacityTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),this._distortionTexture&&e.push(this._distortionTexture),this._opacityTexture&&e.push(this._opacityTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this._diffuseTexture===e||this._distortionTexture===e||this._opacityTexture===e)}getClassName(){return`FireMaterial`}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),this._distortionTexture&&this._distortionTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.FireMaterial`,e.diffuseColor=this.diffuseColor.asArray(),e.speed=this.speed,this._diffuseTexture&&(e._diffuseTexture=this._diffuseTexture.serialize()),this._distortionTexture&&(e._distortionTexture=this._distortionTexture.serialize()),this._opacityTexture&&(e._opacityTexture=this._opacityTexture.serialize()),e}static Parse(t,n,r){let i=new e(t.name,n);return i.diffuseColor=H.FromArray(t.diffuseColor),i.speed=t.speed,i.alpha=t.alpha,i.id=t.id,od.AddTagsTo(i,t.tags),i.backFaceCulling=t.backFaceCulling,i.wireframe=t.wireframe,t._diffuseTexture&&(i._diffuseTexture=el.Parse(t._diffuseTexture,n,r)),t._distortionTexture&&(i._distortionTexture=el.Parse(t._distortionTexture,n,r)),t._opacityTexture&&(i._opacityTexture=el.Parse(t._opacityTexture,n,r)),i}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[Y(`diffuseTexture`)],l=[J(`_markAllSubMeshesAsTexturesDirty`)],p=[Y(`distortionTexture`)],_=[J(`_markAllSubMeshesAsTexturesDirty`)],b=[Y(`opacityTexture`)],re=[J(`_markAllSubMeshesAsTexturesDirty`)],w=[hd(`diffuse`)],D=[X()],f(e,null,l,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},u,d),f(e,null,_,{kind:`accessor`,name:`distortionTexture`,static:!1,private:!1,access:{has:e=>`distortionTexture`in e,get:e=>e.distortionTexture,set:(e,t)=>{e.distortionTexture=t}},metadata:t},v,ee),f(e,null,re,{kind:`accessor`,name:`opacityTexture`,static:!1,private:!1,access:{has:e=>`opacityTexture`in e,get:e=>e.opacityTexture,set:(e,t)=>{e.opacityTexture=t}},metadata:t},S,C),f(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},s,c),f(null,null,p,{kind:`field`,name:`_distortionTexture`,static:!1,private:!1,access:{has:e=>`_distortionTexture`in e,get:e=>e._distortionTexture,set:(e,t)=>{e._distortionTexture=t}},metadata:t},h,g),f(null,null,b,{kind:`field`,name:`_opacityTexture`,static:!1,private:!1,access:{has:e=>`_opacityTexture`in e,get:e=>e._opacityTexture,set:(e,t)=>{e._opacityTexture=t}},metadata:t},x,ne),f(null,null,w,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},T,E),f(null,null,D,{kind:`field`,name:`speed`,static:!1,private:!1,access:{has:e=>`speed`in e,get:e=>e.speed,set:(e,t)=>{e.speed=t}},metadata:t},ie,O),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>ed),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>pu),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>ud),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>ti),void 0,import.meta.url)]),e})();I(`BABYLON.FireMaterial`,dh),he(),nn(),pd(),ad(),w(),R(),sd(),_o(),ce(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var fh=class extends l{constructor(){super(),this.DIFFUSE=!1,this.HEIGHTMAP=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.HIGHLEVEL=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},ph=(()=>{var e,t,n,r,i;let a=ue,s=[],c,l=[],u=[],d,p=[],h=[],g,_=[],v=[],ee,b=[],x=[],ne,re=[],S=[],C,w=[],T=[],E,D=[],ie=[],O,k=[],ae=[],A,j=[],M=[],N,P=[],oe=[],F,I=[],se=[],L,ce=[],R=[],z,B=[],le=[],de,fe=[],pe=[],me,V=[],he=[],ge,_e=[],tt=[],nt,rt=[],it=[],at,ot=[],st=[],ct,lt=[],U=[],ut;return e=class extends a{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get heightTexture(){return $(this,n,`f`)}set heightTexture(e){W(this,n,e,`f`)}get disableLighting(){return $(this,r,`f`)}set disableLighting(e){W(this,r,e,`f`)}get maxSimultaneousLights(){return $(this,i,`f`)}set maxSimultaneousLights(e){W(this,i,e,`f`)}constructor(e,a,o=!1){super(e,a,void 0,o),this._diffuseTexture=(Q(this,s),Q(this,l,void 0)),t.set(this,(Q(this,u),Q(this,p,void 0))),this._heightTexture=(Q(this,h),Q(this,_,void 0)),n.set(this,(Q(this,v),Q(this,b,void 0))),this.diffuseColor=(Q(this,x),Q(this,re,new H(1,1,1))),this.furLength=(Q(this,S),Q(this,w,1)),this.furAngle=(Q(this,T),Q(this,D,0)),this.furColor=(Q(this,ie),Q(this,k,new H(.44,.21,.02))),this.furOffset=(Q(this,ae),Q(this,j,0)),this.furSpacing=(Q(this,M),Q(this,P,12)),this.furGravity=(Q(this,oe),Q(this,I,new sn(0,0,0))),this.furSpeed=(Q(this,se),Q(this,ce,100)),this.furDensity=(Q(this,R),Q(this,B,20)),this.furOcclusion=(Q(this,le),Q(this,fe,0)),this.furTexture=Q(this,pe),this._disableLighting=Q(this,V,!1),r.set(this,(Q(this,he),Q(this,_e,void 0))),this._maxSimultaneousLights=(Q(this,tt),Q(this,rt,4)),i.set(this,(Q(this,it),Q(this,ot,void 0))),this.highLevelFur=(Q(this,st),Q(this,lt,!0)),this._meshes=Q(this,U),this._furTime=0}get furTime(){return this._furTime}set furTime(e){this._furTime=e}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}updateFur(){for(let e=1;e<this._meshes.length;e++){let t=this._meshes[e].material;t.furLength=this.furLength,t.furAngle=this.furAngle,t.furGravity=this.furGravity,t.furSpacing=this.furSpacing,t.furSpeed=this.furSpeed,t.furColor=this.furColor,t.diffuseTexture=this.diffuseTexture,t.furTexture=this.furTexture,t.highLevelFur=this.highLevelFur,t.furTime=this.furTime,t.furDensity=this.furDensity}}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new fh;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&s.texturesEnabled){if(this.diffuseTexture&&m.DiffuseTextureEnabled){if(this.diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(this.heightTexture&&c.getCaps().maxVertexTextureImageUnits){if(this.heightTexture.isReady())a._needUVs=!0,a.HEIGHTMAP=!0;else return!1}}if(this.highLevelFur!==a.HIGHLEVEL&&(a.HIGHLEVEL=!0,a.markAsUnprocessed()),ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`furLength`,`furAngle`,`furColor`,`furOffset`,`furGravity`,`furTime`,`furSpacing`,`furDensity`,`furOcclusion`];an(u);let d=[`diffuseSampler`,`heightTexture`,`furTexture`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`fur`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),this._heightTexture&&this._activeEffect.setTexture(`heightTexture`,this._heightTexture),te(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._activeEffect.setFloat(`furLength`,this.furLength),this._activeEffect.setFloat(`furAngle`,this.furAngle),this._activeEffect.setColor4(`furColor`,this.furColor,1),this.highLevelFur&&(this._activeEffect.setVector3(`furGravity`,this.furGravity),this._activeEffect.setFloat(`furOffset`,this.furOffset),this._activeEffect.setFloat(`furSpacing`,this.furSpacing),this._activeEffect.setFloat(`furDensity`,this.furDensity),this._activeEffect.setFloat(`furOcclusion`,this.furOcclusion),this._furTime+=this.getScene().getEngine().getDeltaTime()/this.furSpeed,this._activeEffect.setFloat(`furTime`,this._furTime),this._activeEffect.setTexture(`furTexture`,this.furTexture)),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),this.heightTexture&&this.heightTexture.animations&&this.heightTexture.animations.length>0&&e.push(this.heightTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),this._heightTexture&&e.push(this._heightTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e||this._heightTexture===e)}dispose(e){if(this.diffuseTexture&&this.diffuseTexture.dispose(),this._meshes)for(let t=1;t<this._meshes.length;t++){let n=this._meshes[t].material;n&&n.dispose(e),this._meshes[t].dispose()}super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.FurMaterial`,this._meshes&&(e.sourceMeshName=this._meshes[0].name,e.quality=this._meshes.length),e}getClassName(){return`FurMaterial`}static Parse(t,n,r){let i=id.Parse(()=>new e(t.name,n),t,n,r);return t.sourceMeshName&&i.highLevelFur&&n.executeWhenReady(()=>{let r=n.getMeshByName(t.sourceMeshName);if(r){let a=e.GenerateTexture(`Fur Texture`,n);i.furTexture=a,e.FurifyMesh(r,t.quality)}}),i}static GenerateTexture(e,t){let n=new ft(`FurTexture `+e,256,t,!0),r=n.getContext();for(let e=0;e<2e4;++e)r.fillStyle=`rgba(255, `+Math.floor(Math.random()*255)+`, `+Math.floor(Math.random()*255)+`, 1)`,r.fillRect(Math.random()*n.getSize().width,Math.random()*n.getSize().height,2,2);return n.update(!1),n.wrapU=el.WRAP_ADDRESSMODE,n.wrapV=el.WRAP_ADDRESSMODE,n}static FurifyMesh(t,n){let r=[t],i=t.material,a;if(!(i instanceof e))throw`The material of the source mesh must be a Fur Material`;for(a=1;a<n;a++){let o=new e(i.name+a,t.getScene());t.getScene().materials.pop(),od.EnableFor(o),od.AddTagsTo(o,`furShellMaterial`),o.furLength=i.furLength,o.furAngle=i.furAngle,o.furGravity=i.furGravity,o.furSpacing=i.furSpacing,o.furSpeed=i.furSpeed,o.furColor=i.furColor,o.diffuseTexture=i.diffuseTexture,o.furOffset=a/n,o.furTexture=i.furTexture,o.highLevelFur=i.highLevelFur,o.furTime=i.furTime,o.furDensity=i.furDensity;let s=t.clone(t.name+a);s.material=o,s.skeleton=t.skeleton,s.position=sn.Zero(),r.push(s)}for(a=1;a<r.length;a++)r[a].parent=t;return t.material._meshes=r,r}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;c=[Y(`diffuseTexture`)],d=[J(`_markAllSubMeshesAsTexturesDirty`)],g=[Y(`heightTexture`)],ee=[J(`_markAllSubMeshesAsTexturesDirty`)],ne=[hd()],C=[X()],E=[X()],O=[hd()],A=[X()],N=[X()],F=[lc()],L=[X()],z=[X()],de=[X()],me=[X(`disableLighting`)],ge=[J(`_markAllSubMeshesAsLightsDirty`)],nt=[X(`maxSimultaneousLights`)],at=[J(`_markAllSubMeshesAsLightsDirty`)],ct=[X()],ut=[X()],f(e,null,d,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},p,h),f(e,null,ee,{kind:`accessor`,name:`heightTexture`,static:!1,private:!1,access:{has:e=>`heightTexture`in e,get:e=>e.heightTexture,set:(e,t)=>{e.heightTexture=t}},metadata:t},b,x),f(e,null,ge,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},_e,tt),f(e,null,at,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ot,st),f(e,null,ut,{kind:`getter`,name:`furTime`,static:!1,private:!1,access:{has:e=>`furTime`in e,get:e=>e.furTime},metadata:t},null,s),f(null,null,c,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},l,u),f(null,null,g,{kind:`field`,name:`_heightTexture`,static:!1,private:!1,access:{has:e=>`_heightTexture`in e,get:e=>e._heightTexture,set:(e,t)=>{e._heightTexture=t}},metadata:t},_,v),f(null,null,ne,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},re,S),f(null,null,C,{kind:`field`,name:`furLength`,static:!1,private:!1,access:{has:e=>`furLength`in e,get:e=>e.furLength,set:(e,t)=>{e.furLength=t}},metadata:t},w,T),f(null,null,E,{kind:`field`,name:`furAngle`,static:!1,private:!1,access:{has:e=>`furAngle`in e,get:e=>e.furAngle,set:(e,t)=>{e.furAngle=t}},metadata:t},D,ie),f(null,null,O,{kind:`field`,name:`furColor`,static:!1,private:!1,access:{has:e=>`furColor`in e,get:e=>e.furColor,set:(e,t)=>{e.furColor=t}},metadata:t},k,ae),f(null,null,A,{kind:`field`,name:`furOffset`,static:!1,private:!1,access:{has:e=>`furOffset`in e,get:e=>e.furOffset,set:(e,t)=>{e.furOffset=t}},metadata:t},j,M),f(null,null,N,{kind:`field`,name:`furSpacing`,static:!1,private:!1,access:{has:e=>`furSpacing`in e,get:e=>e.furSpacing,set:(e,t)=>{e.furSpacing=t}},metadata:t},P,oe),f(null,null,F,{kind:`field`,name:`furGravity`,static:!1,private:!1,access:{has:e=>`furGravity`in e,get:e=>e.furGravity,set:(e,t)=>{e.furGravity=t}},metadata:t},I,se),f(null,null,L,{kind:`field`,name:`furSpeed`,static:!1,private:!1,access:{has:e=>`furSpeed`in e,get:e=>e.furSpeed,set:(e,t)=>{e.furSpeed=t}},metadata:t},ce,R),f(null,null,z,{kind:`field`,name:`furDensity`,static:!1,private:!1,access:{has:e=>`furDensity`in e,get:e=>e.furDensity,set:(e,t)=>{e.furDensity=t}},metadata:t},B,le),f(null,null,de,{kind:`field`,name:`furOcclusion`,static:!1,private:!1,access:{has:e=>`furOcclusion`in e,get:e=>e.furOcclusion,set:(e,t)=>{e.furOcclusion=t}},metadata:t},fe,pe),f(null,null,me,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},V,he),f(null,null,nt,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},rt,it),f(null,null,ct,{kind:`field`,name:`highLevelFur`,static:!1,private:!1,access:{has:e=>`highLevelFur`in e,get:e=>e.highLevelFur,set:(e,t)=>{e.highLevelFur=t}},metadata:t},lt,U),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>nf),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>da),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>pf),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>cf),void 0,import.meta.url)]),e})();I(`BABYLON.FurMaterial`,ph),nn(),pd(),ad(),R(),dn(),V(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var mh=class extends l{constructor(){super(),this.EMISSIVE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},hh=(()=>{var e,t,n;let r=ue,i,a=[],s=[],c,l=[],u=[],d,p=[],m=[],h,g=[],_=[],v,ee=[],b=[],x,ne=[],re=[],S,C=[],w=[],T,E=[],D=[],ie,O=[],k=[],ae,A=[],j=[],M,N=[],P=[];return e=class extends r{get maxSimultaneousLights(){return $(this,t,`f`)}set maxSimultaneousLights(e){W(this,t,e,`f`)}get disableLighting(){return $(this,n,`f`)}set disableLighting(e){W(this,n,e,`f`)}constructor(e,r,i=!1){super(e,r,void 0,i),this._maxSimultaneousLights=Q(this,a,4),t.set(this,(Q(this,s),Q(this,l,void 0))),this.topColor=(Q(this,u),Q(this,p,new H(1,0,0))),this.topColorAlpha=(Q(this,m),Q(this,g,1)),this.bottomColor=(Q(this,_),Q(this,ee,new H(0,0,1))),this.bottomColorAlpha=(Q(this,b),Q(this,ne,1)),this.offset=(Q(this,re),Q(this,C,0)),this.scale=(Q(this,w),Q(this,E,1)),this.smoothness=(Q(this,D),Q(this,O,1)),this._disableLighting=(Q(this,k),Q(this,A,!1)),n.set(this,(Q(this,j),Q(this,N,void 0))),Q(this,P)}needAlphaBlending(){return this.alpha<1||this.topColorAlpha<1||this.bottomColorAlpha<1}needAlphaTesting(){return!0}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new mh;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(dc(s,c,this,a,!!r),ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),a.EMISSIVE=this._disableLighting,_l(t,a,!1,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`logarithmicDepthConstant`,`topColor`,`bottomColor`,`offset`,`smoothness`,`scale`];an(u);let d=[`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:4,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`gradient`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:4},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,a),this._mustRebind(r,a,n)&&(te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._activeEffect.setColor4(`topColor`,this.topColor,this.topColorAlpha),this._activeEffect.setColor4(`bottomColor`,this.bottomColor,this.bottomColorAlpha),this._activeEffect.setFloat(`offset`,this.offset),this._activeEffect.setFloat(`scale`,this.scale),this._activeEffect.setFloat(`smoothness`,this.smoothness),this._afterBind(t,this._activeEffect,n))}getAnimatables(){return[]}dispose(e){super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.GradientMaterial`,e}getClassName(){return`GradientMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;i=[X(`maxSimultaneousLights`)],c=[J(`_markAllSubMeshesAsLightsDirty`)],d=[hd()],h=[X()],v=[hd()],x=[X()],S=[X()],T=[X()],ie=[X()],ae=[X(`disableLighting`)],M=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,c,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},l,u),f(e,null,M,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},N,P),f(null,null,i,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},a,s),f(null,null,d,{kind:`field`,name:`topColor`,static:!1,private:!1,access:{has:e=>`topColor`in e,get:e=>e.topColor,set:(e,t)=>{e.topColor=t}},metadata:t},p,m),f(null,null,h,{kind:`field`,name:`topColorAlpha`,static:!1,private:!1,access:{has:e=>`topColorAlpha`in e,get:e=>e.topColorAlpha,set:(e,t)=>{e.topColorAlpha=t}},metadata:t},g,_),f(null,null,v,{kind:`field`,name:`bottomColor`,static:!1,private:!1,access:{has:e=>`bottomColor`in e,get:e=>e.bottomColor,set:(e,t)=>{e.bottomColor=t}},metadata:t},ee,b),f(null,null,x,{kind:`field`,name:`bottomColorAlpha`,static:!1,private:!1,access:{has:e=>`bottomColorAlpha`in e,get:e=>e.bottomColorAlpha,set:(e,t)=>{e.bottomColorAlpha=t}},metadata:t},ne,re),f(null,null,S,{kind:`field`,name:`offset`,static:!1,private:!1,access:{has:e=>`offset`in e,get:e=>e.offset,set:(e,t)=>{e.offset=t}},metadata:t},C,w),f(null,null,T,{kind:`field`,name:`scale`,static:!1,private:!1,access:{has:e=>`scale`in e,get:e=>e.scale,set:(e,t)=>{e.scale=t}},metadata:t},E,D),f(null,null,ie,{kind:`field`,name:`smoothness`,static:!1,private:!1,access:{has:e=>`smoothness`in e,get:e=>e.smoothness,set:(e,t)=>{e.smoothness=t}},metadata:t},O,k),f(null,null,ae,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},A,j),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>ap),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>ep),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>hp),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>up),void 0,import.meta.url)]),e})();I(`BABYLON.GradientMaterial`,hh),nn(),pd(),ad(),w(),R(),dn(),V(),hc(),P(),ds(),oo(),en(),g(),tt();var gh=class extends l{constructor(){super(),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.OPACITY=!1,this.ANTIALIAS=!1,this.LINES_ONLY=!1,this.FOG=!1,this.PREMULTIPLYALPHA=!1,this.MAX_LINE=!1,this.UV1=!1,this.UV2=!1,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.MULTI_SCALE=!1,this.HORIZON_FADE=!1,this.BELOW_LINE_COLOR=!1,this.ORIGIN_MARKER=!1,this.rebuild()}},_h=(()=>{var e,t;let n=ue,r=[],i,a=[],o=[],s,c=[],l=[],u,d=[],p=[],h,g=[],_=[],v,ee=[],b=[],x,ne=[],re=[],S,C=[],w=[],T,E=[],D=[],O,k,ae=[],A=[],j,M=[],N=[],P,oe=[],F=[],I,se=[],L=[],ce,R=[],z=[],B,le,de=[],fe=[],pe,me=[],V=[],he,ge=[],_e=[],tt,nt=[],rt=[],it,at=[],ot=[];return e=class extends n{get belowLineColor(){return this._belowLineColor}set belowLineColor(e){this._belowLineColor!==e&&(this._belowLineColor=e,this._markAllSubMeshesAsMiscDirty())}get linesOnly(){return this._linesOnly}set linesOnly(e){this._linesOnly!==e&&(this._linesOnly=e,this.needDepthPrePass=e,this._markAllSubMeshesAsMiscDirty())}get opacityTexture(){return $(this,t,`f`)}set opacityTexture(e){W(this,t,e,`f`)}constructor(e,n,i=!1){super(e,n,void 0,i),this.mainColor=(Q(this,r),Q(this,a,H.Black())),this.lineColor=(Q(this,o),Q(this,c,H.Teal())),this.gridRatio=(Q(this,l),Q(this,d,1)),this.gridOffset=(Q(this,p),Q(this,g,sn.Zero())),this.majorUnitFrequency=(Q(this,_),Q(this,ee,10)),this.minorUnitVisibility=(Q(this,b),Q(this,ne,.33)),this.opacity=(Q(this,re),Q(this,C,1)),this.antialias=(Q(this,w),Q(this,E,!0)),this._belowLineColor=(Q(this,D),null),this.useMultiScale=Q(this,ae,!1),this.minGridSpacing=(Q(this,A),Q(this,M,.001)),this.gridOctaves=(Q(this,N),Q(this,oe,4)),this.useHorizonFade=(Q(this,F),Q(this,se,!1)),this.useOriginMarker=(Q(this,L),Q(this,R,!1)),this._linesOnly=(Q(this,z),!1),this.gridThicknessModifier=Q(this,de,1),this.preMultiplyAlpha=(Q(this,fe),Q(this,me,!1)),this.useMaxLine=(Q(this,V),Q(this,ge,!1)),this._opacityTexture=(Q(this,_e),Q(this,nt,void 0)),t.set(this,(Q(this,rt),Q(this,at,void 0))),this._gridControl=(Q(this,ot),new mn(this.gridRatio,this.majorUnitFrequency,this.minorUnitVisibility,this.opacity)),this._viewportSize=new ie}needAlphaBlending(){return this.linesOnly||this.opacity<1||this._opacityTexture&&this._opacityTexture.isReady()}needAlphaBlendingForMesh(e){return e.visibility<1||this.needAlphaBlending()}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new gh;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;a.LINES_ONLY!==this.linesOnly&&(a.LINES_ONLY=this.linesOnly,a.markAsUnprocessed()),a.PREMULTIPLYALPHA!=this.preMultiplyAlpha&&(a.PREMULTIPLYALPHA=!a.PREMULTIPLYALPHA,a.markAsUnprocessed()),a.MAX_LINE!==this.useMaxLine&&(a.MAX_LINE=!a.MAX_LINE,a.markAsUnprocessed()),a.ANTIALIAS!==this.antialias&&(a.ANTIALIAS=this.antialias,a.markAsUnprocessed()),a.MULTI_SCALE!==this.useMultiScale&&(a.MULTI_SCALE=this.useMultiScale,a.markAsUnprocessed()),a.HORIZON_FADE!==this.useHorizonFade&&(a.HORIZON_FADE=this.useHorizonFade,a.markAsUnprocessed());let s=this._belowLineColor!==null;if(a.BELOW_LINE_COLOR!==s&&(a.BELOW_LINE_COLOR=s,a.markAsUnprocessed()),a.ORIGIN_MARKER!==this.useOriginMarker&&(a.ORIGIN_MARKER=this.useOriginMarker,a.markAsUnprocessed()),a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._opacityTexture&&m.OpacityTextureEnabled)){if(this._opacityTexture.isReady())a._needUVs=!0,a.OPACITY=!0;else return!1}if(ai(t,o,this._useLogarithmicDepth,!1,this.fogEnabled,!1,a,void 0,void 0,void 0,this._isVertexOutputInvariant),dc(o,o.getEngine(),this,a,!!r),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial(),_l(t,a,!1,!1);let r=[G.PositionKind,G.NormalKind];a.UV1&&r.push(G.UVKind),a.UV2&&r.push(G.UV2Kind),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess,gl(r,a);let i=[`projection`,`mainColor`,`lineColor`,`gridControl`,`gridOffset`,`vFogInfos`,`vFogColor`,`world`,`view`,`opacityMatrix`,`vOpacityInfos`,`visibility`,`logarithmicDepthConstant`,`gridThicknessModifier`];a.MULTI_SCALE&&i.push(`minGridSpacing`,`gridOctaves`),(a.HORIZON_FADE||a.BELOW_LINE_COLOR||a.ORIGIN_MARKER)&&i.push(`cameraPosition`,`viewportSize`),a.BELOW_LINE_COLOR&&i.push(`belowLineColor`);let s=a.toString();an(i),n.setEffect(o.getEngine().createEffect(`grid`,{attributes:r,uniformsNames:i,uniformBuffersNames:[`Scene`],samplers:[`opacitySampler`],defines:s,fallbacks:null,onCompiled:this.onCompiled,onError:this.onError,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},o.getEngine()),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(a){if(this._activeEffect=a,this._activeEffect.setFloat(`visibility`,t.visibility),(!i.INSTANCES||i.THIN_INSTANCE)&&this.bindOnlyWorldMatrix(e),this.bindView(a),this.bindViewProjection(a),this._mustRebind(r,a,n)&&(this._activeEffect.setColor3(`mainColor`,this.mainColor),this._activeEffect.setColor3(`lineColor`,this.lineColor),this._activeEffect.setVector3(`gridOffset`,this.gridOffset),this._gridControl.x=this.gridRatio,this._gridControl.y=Math.round(this.majorUnitFrequency),this._gridControl.z=this.minorUnitVisibility,this._gridControl.w=this.opacity,this._activeEffect.setVector4(`gridControl`,this._gridControl),this._activeEffect.setFloat(`gridThicknessModifier`,this.gridThicknessModifier),i.BELOW_LINE_COLOR&&this._belowLineColor&&this._activeEffect.setColor3(`belowLineColor`,this._belowLineColor),i.MULTI_SCALE&&(this._activeEffect.setFloat(`minGridSpacing`,this.minGridSpacing),this._activeEffect.setFloat(`gridOctaves`,Math.max(1,Math.min(8,Math.round(this.gridOctaves))))),this._opacityTexture&&m.OpacityTextureEnabled&&(this._activeEffect.setTexture(`opacitySampler`,this._opacityTexture),this._activeEffect.setFloat2(`vOpacityInfos`,this._opacityTexture.coordinatesIndex,this._opacityTexture.level),this._activeEffect.setMatrix(`opacityMatrix`,this._opacityTexture.getTextureMatrix())),te(a,this,r),this._useLogarithmicDepth&&pl(i,a,r)),dl(r,t,this._activeEffect),i.HORIZON_FADE||i.BELOW_LINE_COLOR||i.ORIGIN_MARKER){let e=r.activeCamera;if(e){this._activeEffect.setVector3(`cameraPosition`,e.globalPosition);let t=r.getEngine();this._viewportSize.x=t.getRenderWidth(),this._viewportSize.y=t.getRenderHeight(),this._activeEffect.setVector2(`viewportSize`,this._viewportSize)}}this._afterBind(t,this._activeEffect,n)}}dispose(e){super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.GridMaterial`,e}getClassName(){return`GridMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(n[Symbol.metadata]??null):void 0;i=[hd()],s=[hd()],u=[X()],h=[lc()],v=[X()],x=[X()],S=[X()],T=[X()],O=[hd()],k=[X()],j=[X()],P=[X()],I=[X()],ce=[X()],B=[X()],le=[X()],pe=[X()],he=[X()],tt=[Y(`opacityTexture`)],it=[J(`_markAllSubMeshesAsTexturesDirty`)],f(e,null,O,{kind:`getter`,name:`belowLineColor`,static:!1,private:!1,access:{has:e=>`belowLineColor`in e,get:e=>e.belowLineColor},metadata:t},null,r),f(e,null,B,{kind:`getter`,name:`linesOnly`,static:!1,private:!1,access:{has:e=>`linesOnly`in e,get:e=>e.linesOnly},metadata:t},null,r),f(e,null,it,{kind:`accessor`,name:`opacityTexture`,static:!1,private:!1,access:{has:e=>`opacityTexture`in e,get:e=>e.opacityTexture,set:(e,t)=>{e.opacityTexture=t}},metadata:t},at,ot),f(null,null,i,{kind:`field`,name:`mainColor`,static:!1,private:!1,access:{has:e=>`mainColor`in e,get:e=>e.mainColor,set:(e,t)=>{e.mainColor=t}},metadata:t},a,o),f(null,null,s,{kind:`field`,name:`lineColor`,static:!1,private:!1,access:{has:e=>`lineColor`in e,get:e=>e.lineColor,set:(e,t)=>{e.lineColor=t}},metadata:t},c,l),f(null,null,u,{kind:`field`,name:`gridRatio`,static:!1,private:!1,access:{has:e=>`gridRatio`in e,get:e=>e.gridRatio,set:(e,t)=>{e.gridRatio=t}},metadata:t},d,p),f(null,null,h,{kind:`field`,name:`gridOffset`,static:!1,private:!1,access:{has:e=>`gridOffset`in e,get:e=>e.gridOffset,set:(e,t)=>{e.gridOffset=t}},metadata:t},g,_),f(null,null,v,{kind:`field`,name:`majorUnitFrequency`,static:!1,private:!1,access:{has:e=>`majorUnitFrequency`in e,get:e=>e.majorUnitFrequency,set:(e,t)=>{e.majorUnitFrequency=t}},metadata:t},ee,b),f(null,null,x,{kind:`field`,name:`minorUnitVisibility`,static:!1,private:!1,access:{has:e=>`minorUnitVisibility`in e,get:e=>e.minorUnitVisibility,set:(e,t)=>{e.minorUnitVisibility=t}},metadata:t},ne,re),f(null,null,S,{kind:`field`,name:`opacity`,static:!1,private:!1,access:{has:e=>`opacity`in e,get:e=>e.opacity,set:(e,t)=>{e.opacity=t}},metadata:t},C,w),f(null,null,T,{kind:`field`,name:`antialias`,static:!1,private:!1,access:{has:e=>`antialias`in e,get:e=>e.antialias,set:(e,t)=>{e.antialias=t}},metadata:t},E,D),f(null,null,k,{kind:`field`,name:`useMultiScale`,static:!1,private:!1,access:{has:e=>`useMultiScale`in e,get:e=>e.useMultiScale,set:(e,t)=>{e.useMultiScale=t}},metadata:t},ae,A),f(null,null,j,{kind:`field`,name:`minGridSpacing`,static:!1,private:!1,access:{has:e=>`minGridSpacing`in e,get:e=>e.minGridSpacing,set:(e,t)=>{e.minGridSpacing=t}},metadata:t},M,N),f(null,null,P,{kind:`field`,name:`gridOctaves`,static:!1,private:!1,access:{has:e=>`gridOctaves`in e,get:e=>e.gridOctaves,set:(e,t)=>{e.gridOctaves=t}},metadata:t},oe,F),f(null,null,I,{kind:`field`,name:`useHorizonFade`,static:!1,private:!1,access:{has:e=>`useHorizonFade`in e,get:e=>e.useHorizonFade,set:(e,t)=>{e.useHorizonFade=t}},metadata:t},se,L),f(null,null,ce,{kind:`field`,name:`useOriginMarker`,static:!1,private:!1,access:{has:e=>`useOriginMarker`in e,get:e=>e.useOriginMarker,set:(e,t)=>{e.useOriginMarker=t}},metadata:t},R,z),f(null,null,le,{kind:`field`,name:`gridThicknessModifier`,static:!1,private:!1,access:{has:e=>`gridThicknessModifier`in e,get:e=>e.gridThicknessModifier,set:(e,t)=>{e.gridThicknessModifier=t}},metadata:t},de,fe),f(null,null,pe,{kind:`field`,name:`preMultiplyAlpha`,static:!1,private:!1,access:{has:e=>`preMultiplyAlpha`in e,get:e=>e.preMultiplyAlpha,set:(e,t)=>{e.preMultiplyAlpha=t}},metadata:t},me,V),f(null,null,he,{kind:`field`,name:`useMaxLine`,static:!1,private:!1,access:{has:e=>`useMaxLine`in e,get:e=>e.useMaxLine,set:(e,t)=>{e.useMaxLine=t}},metadata:t},ge,_e),f(null,null,tt,{kind:`field`,name:`_opacityTexture`,static:!1,private:!1,access:{has:e=>`_opacityTexture`in e,get:e=>e._opacityTexture,set:(e,t)=>{e._opacityTexture=t}},metadata:t},nt,rt),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>sm),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>nm),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>_m),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>fm),void 0,import.meta.url)]),e})();I(`BABYLON.GridMaterial`,_h),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var eg=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.LIGHT0=!1,this.LIGHT1=!1,this.LIGHT2=!1,this.LIGHT3=!1,this.SPOTLIGHT0=!1,this.SPOTLIGHT1=!1,this.SPOTLIGHT2=!1,this.SPOTLIGHT3=!1,this.HEMILIGHT0=!1,this.HEMILIGHT1=!1,this.HEMILIGHT2=!1,this.HEMILIGHT3=!1,this.DIRLIGHT0=!1,this.DIRLIGHT1=!1,this.DIRLIGHT2=!1,this.DIRLIGHT3=!1,this.POINTLIGHT0=!1,this.POINTLIGHT1=!1,this.POINTLIGHT2=!1,this.POINTLIGHT3=!1,this.SHADOW0=!1,this.SHADOW1=!1,this.SHADOW2=!1,this.SHADOW3=!1,this.SHADOWS=!1,this.SHADOWESM0=!1,this.SHADOWESM1=!1,this.SHADOWESM2=!1,this.SHADOWESM3=!1,this.SHADOWPOISSON0=!1,this.SHADOWPOISSON1=!1,this.SHADOWPOISSON2=!1,this.SHADOWPOISSON3=!1,this.SHADOWPCF0=!1,this.SHADOWPCF1=!1,this.SHADOWPCF2=!1,this.SHADOWPCF3=!1,this.SHADOWPCSS0=!1,this.SHADOWPCSS1=!1,this.SHADOWPCSS2=!1,this.SHADOWPCSS3=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.UNLIT=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},tg=(()=>{var e,t,n,r,i;let a=ue,s,c=[],l=[],u,d=[],p=[],h,g=[],_=[],v,ee=[],b=[],x,ne=[],re=[],S,C=[],w=[],T,E=[],D=[],ie,O=[],k=[],ae,A=[],j=[],M,N=[],P=[],oe,F=[],I=[],se,L=[],ce=[],R,z=[],B=[],le,de=[],fe=[],pe,me=[],V=[];return e=class extends a{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get disableLighting(){return $(this,n,`f`)}set disableLighting(e){W(this,n,e,`f`)}get unlit(){return $(this,r,`f`)}set unlit(e){W(this,r,e,`f`)}get maxSimultaneousLights(){return $(this,i,`f`)}set maxSimultaneousLights(e){W(this,i,e,`f`)}constructor(e,a,o=!1){super(e,a,void 0,o),this._diffuseTexture=Q(this,c,void 0),t.set(this,(Q(this,l),Q(this,d,void 0))),this.noiseTexture=(Q(this,p),Q(this,g,void 0)),this.fogColor=(Q(this,_),Q(this,ee,void 0)),this.speed=(Q(this,b),Q(this,ne,1)),this.movingSpeed=(Q(this,re),Q(this,C,1)),this.lowFrequencySpeed=(Q(this,w),Q(this,E,1)),this.fogDensity=(Q(this,D),Q(this,O,.15)),this._lastTime=(Q(this,k),0),this.diffuseColor=Q(this,A,new H(1,1,1)),this._disableLighting=(Q(this,j),Q(this,N,!1)),n.set(this,(Q(this,P),Q(this,F,void 0))),this._unlit=(Q(this,I),Q(this,L,!1)),r.set(this,(Q(this,ce),Q(this,z,void 0))),this._maxSimultaneousLights=(Q(this,B),Q(this,de,4)),i.set(this,(Q(this,fe),Q(this,me,void 0))),this._scaledDiffuse=(Q(this,V),new H)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new eg;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,s.texturesEnabled&&this._diffuseTexture&&m.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=!0,al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`time`,`speed`,`movingSpeed`,`fogColor`,`fogDensity`,`lowFrequencySpeed`];an(u);let d=[`diffuseSampler`,`noiseTexture`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`lava`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,i.UNLIT=this._unlit,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this.diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this.diffuseTexture.coordinatesIndex,this.diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this.diffuseTexture.getTextureMatrix())),this.noiseTexture&&this._activeEffect.setTexture(`noiseTexture`,this.noiseTexture),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this._scaledDiffuse,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._lastTime+=r.getEngine().getDeltaTime(),this._activeEffect.setFloat(`time`,this._lastTime*this.speed/1e3),this.fogColor||=H.Black(),this._activeEffect.setColor3(`fogColor`,this.fogColor),this._activeEffect.setFloat(`fogDensity`,this.fogDensity),this._activeEffect.setFloat(`lowFrequencySpeed`,this.lowFrequencySpeed),this._activeEffect.setFloat(`movingSpeed`,this.movingSpeed),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),this.noiseTexture&&this.noiseTexture.animations&&this.noiseTexture.animations.length>0&&e.push(this.noiseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this.diffuseTexture&&this.diffuseTexture.dispose(),this.noiseTexture&&this.noiseTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.LavaMaterial`,e}getClassName(){return`LavaMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;s=[Y(`diffuseTexture`)],u=[J(`_markAllSubMeshesAsTexturesDirty`)],h=[Y()],v=[hd()],x=[X()],S=[X()],T=[X()],ie=[X()],ae=[hd()],M=[X(`disableLighting`)],oe=[J(`_markAllSubMeshesAsLightsDirty`)],se=[X(`unlit`)],R=[J(`_markAllSubMeshesAsLightsDirty`)],le=[X(`maxSimultaneousLights`)],pe=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,u,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},d,p),f(e,null,oe,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},F,I),f(e,null,R,{kind:`accessor`,name:`unlit`,static:!1,private:!1,access:{has:e=>`unlit`in e,get:e=>e.unlit,set:(e,t)=>{e.unlit=t}},metadata:t},z,B),f(e,null,pe,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},me,V),f(null,null,s,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},c,l),f(null,null,h,{kind:`field`,name:`noiseTexture`,static:!1,private:!1,access:{has:e=>`noiseTexture`in e,get:e=>e.noiseTexture,set:(e,t)=>{e.noiseTexture=t}},metadata:t},g,_),f(null,null,v,{kind:`field`,name:`fogColor`,static:!1,private:!1,access:{has:e=>`fogColor`in e,get:e=>e.fogColor,set:(e,t)=>{e.fogColor=t}},metadata:t},ee,b),f(null,null,x,{kind:`field`,name:`speed`,static:!1,private:!1,access:{has:e=>`speed`in e,get:e=>e.speed,set:(e,t)=>{e.speed=t}},metadata:t},ne,re),f(null,null,S,{kind:`field`,name:`movingSpeed`,static:!1,private:!1,access:{has:e=>`movingSpeed`in e,get:e=>e.movingSpeed,set:(e,t)=>{e.movingSpeed=t}},metadata:t},C,w),f(null,null,T,{kind:`field`,name:`lowFrequencySpeed`,static:!1,private:!1,access:{has:e=>`lowFrequencySpeed`in e,get:e=>e.lowFrequencySpeed,set:(e,t)=>{e.lowFrequencySpeed=t}},metadata:t},E,D),f(null,null,ie,{kind:`field`,name:`fogDensity`,static:!1,private:!1,access:{has:e=>`fogDensity`in e,get:e=>e.fogDensity,set:(e,t)=>{e.fogDensity=t}},metadata:t},O,k),f(null,null,ae,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},A,j),f(null,null,M,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},N,P),f(null,null,se,{kind:`field`,name:`_unlit`,static:!1,private:!1,access:{has:e=>`_unlit`in e,get:e=>e._unlit,set:(e,t)=>{e._unlit=t}},metadata:t},L,ce),f(null,null,le,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},de,fe),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>o_),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>t_),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>g_),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>d_),void 0,import.meta.url)]),e})();I(`BABYLON.LavaMaterial`,tg),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var ng=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.MIXMAP2=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},rg=(()=>{var e,t,n,r,i,a,s,c,l,u,d,p,h;let g=ue,_,v=[],ee=[],b,x=[],ne=[],re,S=[],C=[],w,T=[],E=[],D,ie=[],O=[],k,ae=[],A=[],j,M=[],N=[],P,oe=[],F=[],I,se=[],L=[],ce,R=[],z=[],B,le=[],de=[],fe,pe=[],me=[],V,he=[],ge=[],_e,tt=[],nt=[],rt,it=[],at=[],ot,st=[],ct=[],lt,U=[],ut=[],dt,ft=[],pt=[],mt,ht=[],gt=[],_t,en=[],tn=[],nn,rn=[],on=[],sn,cn=[],ln=[],un,dn=[],fn=[],pn,K=[],mn=[],hn,gn=[],_n=[],er,tr=[],nr=[],rr,ir=[],ar=[];return e=class extends g{get mixTexture1(){return $(this,t,`f`)}set mixTexture1(e){W(this,t,e,`f`)}get mixTexture2(){return $(this,n,`f`)}set mixTexture2(e){W(this,n,e,`f`)}get diffuseTexture1(){return $(this,r,`f`)}set diffuseTexture1(e){W(this,r,e,`f`)}get diffuseTexture2(){return $(this,i,`f`)}set diffuseTexture2(e){W(this,i,e,`f`)}get diffuseTexture3(){return $(this,a,`f`)}set diffuseTexture3(e){W(this,a,e,`f`)}get diffuseTexture4(){return $(this,s,`f`)}set diffuseTexture4(e){W(this,s,e,`f`)}get diffuseTexture5(){return $(this,c,`f`)}set diffuseTexture5(e){W(this,c,e,`f`)}get diffuseTexture6(){return $(this,l,`f`)}set diffuseTexture6(e){W(this,l,e,`f`)}get diffuseTexture7(){return $(this,u,`f`)}set diffuseTexture7(e){W(this,u,e,`f`)}get diffuseTexture8(){return $(this,d,`f`)}set diffuseTexture8(e){W(this,d,e,`f`)}get disableLighting(){return $(this,p,`f`)}set disableLighting(e){W(this,p,e,`f`)}get maxSimultaneousLights(){return $(this,h,`f`)}set maxSimultaneousLights(e){W(this,h,e,`f`)}constructor(e,o,f=!1){super(e,o,void 0,f),this._mixTexture1=Q(this,v,void 0),t.set(this,(Q(this,ee),Q(this,x,void 0))),this._mixTexture2=(Q(this,ne),Q(this,S,void 0)),n.set(this,(Q(this,C),Q(this,T,void 0))),this._diffuseTexture1=(Q(this,E),Q(this,ie,void 0)),r.set(this,(Q(this,O),Q(this,ae,void 0))),this._diffuseTexture2=(Q(this,A),Q(this,M,void 0)),i.set(this,(Q(this,N),Q(this,oe,void 0))),this._diffuseTexture3=(Q(this,F),Q(this,se,void 0)),a.set(this,(Q(this,L),Q(this,R,void 0))),this._diffuseTexture4=(Q(this,z),Q(this,le,void 0)),s.set(this,(Q(this,de),Q(this,pe,void 0))),this._diffuseTexture5=(Q(this,me),Q(this,he,void 0)),c.set(this,(Q(this,ge),Q(this,tt,void 0))),this._diffuseTexture6=(Q(this,nt),Q(this,it,void 0)),l.set(this,(Q(this,at),Q(this,st,void 0))),this._diffuseTexture7=(Q(this,ct),Q(this,U,void 0)),u.set(this,(Q(this,ut),Q(this,ft,void 0))),this._diffuseTexture8=(Q(this,pt),Q(this,ht,void 0)),d.set(this,(Q(this,gt),Q(this,en,void 0))),this.diffuseColor=(Q(this,tn),Q(this,rn,new H(1,1,1))),this.specularColor=(Q(this,on),Q(this,cn,new H(0,0,0))),this.specularPower=(Q(this,ln),Q(this,dn,64)),this._disableLighting=(Q(this,fn),Q(this,K,!1)),p.set(this,(Q(this,mn),Q(this,gn,void 0))),this._maxSimultaneousLights=(Q(this,_n),Q(this,tr,4)),h.set(this,(Q(this,nr),Q(this,ir,void 0))),Q(this,ar)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new ng;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(s.texturesEnabled&&(!this._mixTexture1||!this._mixTexture1.isReady()||(a._needUVs=!0,m.DiffuseTextureEnabled&&(!this._diffuseTexture1||!this._diffuseTexture1.isReady()||(a.DIFFUSE=!0,!this._diffuseTexture2||!this._diffuseTexture2.isReady())||!this._diffuseTexture3||!this._diffuseTexture3.isReady()||!this._diffuseTexture4||!this._diffuseTexture4.isReady()||this._mixTexture2&&(!this._mixTexture2.isReady()||(a.MIXMAP2=!0,!this._diffuseTexture5||!this._diffuseTexture5.isReady())||!this._diffuseTexture6||!this._diffuseTexture6.isReady()||!this._diffuseTexture7||!this._diffuseTexture7.isReady()||!this._diffuseTexture8||!this._diffuseTexture8.isReady())))))return!1;if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vTextureInfos`,`mBones`,`textureMatrix`,`logarithmicDepthConstant`,`diffuse1Infos`,`diffuse2Infos`,`diffuse3Infos`,`diffuse4Infos`,`diffuse5Infos`,`diffuse6Infos`,`diffuse7Infos`,`diffuse8Infos`],d=[`mixMap1Sampler`,`mixMap2Sampler`,`diffuse1Sampler`,`diffuse2Sampler`,`diffuse3Sampler`,`diffuse4Sampler`,`diffuse5Sampler`,`diffuse6Sampler`,`diffuse7Sampler`,`diffuse8Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`mix`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._mixTexture1&&(this._activeEffect.setTexture(`mixMap1Sampler`,this._mixTexture1),this._activeEffect.setFloat2(`vTextureInfos`,this._mixTexture1.coordinatesIndex,this._mixTexture1.level),this._activeEffect.setMatrix(`textureMatrix`,this._mixTexture1.getTextureMatrix()),m.DiffuseTextureEnabled&&(this._diffuseTexture1&&(this._activeEffect.setTexture(`diffuse1Sampler`,this._diffuseTexture1),this._activeEffect.setFloat2(`diffuse1Infos`,this._diffuseTexture1.uScale,this._diffuseTexture1.vScale)),this._diffuseTexture2&&(this._activeEffect.setTexture(`diffuse2Sampler`,this._diffuseTexture2),this._activeEffect.setFloat2(`diffuse2Infos`,this._diffuseTexture2.uScale,this._diffuseTexture2.vScale)),this._diffuseTexture3&&(this._activeEffect.setTexture(`diffuse3Sampler`,this._diffuseTexture3),this._activeEffect.setFloat2(`diffuse3Infos`,this._diffuseTexture3.uScale,this._diffuseTexture3.vScale)),this._diffuseTexture4&&(this._activeEffect.setTexture(`diffuse4Sampler`,this._diffuseTexture4),this._activeEffect.setFloat2(`diffuse4Infos`,this._diffuseTexture4.uScale,this._diffuseTexture4.vScale)))),this._mixTexture2&&(this._activeEffect.setTexture(`mixMap2Sampler`,this._mixTexture2),m.DiffuseTextureEnabled&&(this._diffuseTexture5&&(this._activeEffect.setTexture(`diffuse5Sampler`,this._diffuseTexture5),this._activeEffect.setFloat2(`diffuse5Infos`,this._diffuseTexture5.uScale,this._diffuseTexture5.vScale)),this._diffuseTexture6&&(this._activeEffect.setTexture(`diffuse6Sampler`,this._diffuseTexture6),this._activeEffect.setFloat2(`diffuse6Infos`,this._diffuseTexture6.uScale,this._diffuseTexture6.vScale)),this._diffuseTexture7&&(this._activeEffect.setTexture(`diffuse7Sampler`,this._diffuseTexture7),this._activeEffect.setFloat2(`diffuse7Infos`,this._diffuseTexture7.uScale,this._diffuseTexture7.vScale)),this._diffuseTexture8&&(this._activeEffect.setTexture(`diffuse8Sampler`,this._diffuseTexture8),this._activeEffect.setFloat2(`diffuse8Infos`,this._diffuseTexture8.uScale,this._diffuseTexture8.vScale)))),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._mixTexture1&&this._mixTexture1.animations&&this._mixTexture1.animations.length>0&&e.push(this._mixTexture1),this._mixTexture2&&this._mixTexture2.animations&&this._mixTexture2.animations.length>0&&e.push(this._mixTexture2),e}getActiveTextures(){let e=super.getActiveTextures();return this._mixTexture1&&e.push(this._mixTexture1),this._diffuseTexture1&&e.push(this._diffuseTexture1),this._diffuseTexture2&&e.push(this._diffuseTexture2),this._diffuseTexture3&&e.push(this._diffuseTexture3),this._diffuseTexture4&&e.push(this._diffuseTexture4),this._mixTexture2&&e.push(this._mixTexture2),this._diffuseTexture5&&e.push(this._diffuseTexture5),this._diffuseTexture6&&e.push(this._diffuseTexture6),this._diffuseTexture7&&e.push(this._diffuseTexture7),this._diffuseTexture8&&e.push(this._diffuseTexture8),e}hasTexture(e){return!!(super.hasTexture(e)||this._mixTexture1===e||this._diffuseTexture1===e||this._diffuseTexture2===e||this._diffuseTexture3===e||this._diffuseTexture4===e||this._mixTexture2===e||this._diffuseTexture5===e||this._diffuseTexture6===e||this._diffuseTexture7===e||this._diffuseTexture8===e)}dispose(e){this._mixTexture1&&this._mixTexture1.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.MixMaterial`,e}getClassName(){return`MixMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakMap,u=new WeakMap,d=new WeakMap,p=new WeakMap,h=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(g[Symbol.metadata]??null):void 0;_=[Y(`mixTexture1`)],b=[J(`_markAllSubMeshesAsTexturesDirty`)],re=[Y(`mixTexture2`)],w=[J(`_markAllSubMeshesAsTexturesDirty`)],D=[Y(`diffuseTexture1`)],k=[J(`_markAllSubMeshesAsTexturesDirty`)],j=[Y(`diffuseTexture2`)],P=[J(`_markAllSubMeshesAsTexturesDirty`)],I=[Y(`diffuseTexture3`)],ce=[J(`_markAllSubMeshesAsTexturesDirty`)],B=[Y(`diffuseTexture4`)],fe=[J(`_markAllSubMeshesAsTexturesDirty`)],V=[Y(`diffuseTexture1`)],_e=[J(`_markAllSubMeshesAsTexturesDirty`)],rt=[Y(`diffuseTexture2`)],ot=[J(`_markAllSubMeshesAsTexturesDirty`)],lt=[Y(`diffuseTexture3`)],dt=[J(`_markAllSubMeshesAsTexturesDirty`)],mt=[Y(`diffuseTexture4`)],_t=[J(`_markAllSubMeshesAsTexturesDirty`)],nn=[hd()],sn=[hd()],un=[X()],pn=[X(`disableLighting`)],hn=[J(`_markAllSubMeshesAsLightsDirty`)],er=[X(`maxSimultaneousLights`)],rr=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,b,{kind:`accessor`,name:`mixTexture1`,static:!1,private:!1,access:{has:e=>`mixTexture1`in e,get:e=>e.mixTexture1,set:(e,t)=>{e.mixTexture1=t}},metadata:t},x,ne),f(e,null,w,{kind:`accessor`,name:`mixTexture2`,static:!1,private:!1,access:{has:e=>`mixTexture2`in e,get:e=>e.mixTexture2,set:(e,t)=>{e.mixTexture2=t}},metadata:t},T,E),f(e,null,k,{kind:`accessor`,name:`diffuseTexture1`,static:!1,private:!1,access:{has:e=>`diffuseTexture1`in e,get:e=>e.diffuseTexture1,set:(e,t)=>{e.diffuseTexture1=t}},metadata:t},ae,A),f(e,null,P,{kind:`accessor`,name:`diffuseTexture2`,static:!1,private:!1,access:{has:e=>`diffuseTexture2`in e,get:e=>e.diffuseTexture2,set:(e,t)=>{e.diffuseTexture2=t}},metadata:t},oe,F),f(e,null,ce,{kind:`accessor`,name:`diffuseTexture3`,static:!1,private:!1,access:{has:e=>`diffuseTexture3`in e,get:e=>e.diffuseTexture3,set:(e,t)=>{e.diffuseTexture3=t}},metadata:t},R,z),f(e,null,fe,{kind:`accessor`,name:`diffuseTexture4`,static:!1,private:!1,access:{has:e=>`diffuseTexture4`in e,get:e=>e.diffuseTexture4,set:(e,t)=>{e.diffuseTexture4=t}},metadata:t},pe,me),f(e,null,_e,{kind:`accessor`,name:`diffuseTexture5`,static:!1,private:!1,access:{has:e=>`diffuseTexture5`in e,get:e=>e.diffuseTexture5,set:(e,t)=>{e.diffuseTexture5=t}},metadata:t},tt,nt),f(e,null,ot,{kind:`accessor`,name:`diffuseTexture6`,static:!1,private:!1,access:{has:e=>`diffuseTexture6`in e,get:e=>e.diffuseTexture6,set:(e,t)=>{e.diffuseTexture6=t}},metadata:t},st,ct),f(e,null,dt,{kind:`accessor`,name:`diffuseTexture7`,static:!1,private:!1,access:{has:e=>`diffuseTexture7`in e,get:e=>e.diffuseTexture7,set:(e,t)=>{e.diffuseTexture7=t}},metadata:t},ft,pt),f(e,null,_t,{kind:`accessor`,name:`diffuseTexture8`,static:!1,private:!1,access:{has:e=>`diffuseTexture8`in e,get:e=>e.diffuseTexture8,set:(e,t)=>{e.diffuseTexture8=t}},metadata:t},en,tn),f(e,null,hn,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},gn,_n),f(e,null,rr,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ir,ar),f(null,null,_,{kind:`field`,name:`_mixTexture1`,static:!1,private:!1,access:{has:e=>`_mixTexture1`in e,get:e=>e._mixTexture1,set:(e,t)=>{e._mixTexture1=t}},metadata:t},v,ee),f(null,null,re,{kind:`field`,name:`_mixTexture2`,static:!1,private:!1,access:{has:e=>`_mixTexture2`in e,get:e=>e._mixTexture2,set:(e,t)=>{e._mixTexture2=t}},metadata:t},S,C),f(null,null,D,{kind:`field`,name:`_diffuseTexture1`,static:!1,private:!1,access:{has:e=>`_diffuseTexture1`in e,get:e=>e._diffuseTexture1,set:(e,t)=>{e._diffuseTexture1=t}},metadata:t},ie,O),f(null,null,j,{kind:`field`,name:`_diffuseTexture2`,static:!1,private:!1,access:{has:e=>`_diffuseTexture2`in e,get:e=>e._diffuseTexture2,set:(e,t)=>{e._diffuseTexture2=t}},metadata:t},M,N),f(null,null,I,{kind:`field`,name:`_diffuseTexture3`,static:!1,private:!1,access:{has:e=>`_diffuseTexture3`in e,get:e=>e._diffuseTexture3,set:(e,t)=>{e._diffuseTexture3=t}},metadata:t},se,L),f(null,null,B,{kind:`field`,name:`_diffuseTexture4`,static:!1,private:!1,access:{has:e=>`_diffuseTexture4`in e,get:e=>e._diffuseTexture4,set:(e,t)=>{e._diffuseTexture4=t}},metadata:t},le,de),f(null,null,V,{kind:`field`,name:`_diffuseTexture5`,static:!1,private:!1,access:{has:e=>`_diffuseTexture5`in e,get:e=>e._diffuseTexture5,set:(e,t)=>{e._diffuseTexture5=t}},metadata:t},he,ge),f(null,null,rt,{kind:`field`,name:`_diffuseTexture6`,static:!1,private:!1,access:{has:e=>`_diffuseTexture6`in e,get:e=>e._diffuseTexture6,set:(e,t)=>{e._diffuseTexture6=t}},metadata:t},it,at),f(null,null,lt,{kind:`field`,name:`_diffuseTexture7`,static:!1,private:!1,access:{has:e=>`_diffuseTexture7`in e,get:e=>e._diffuseTexture7,set:(e,t)=>{e._diffuseTexture7=t}},metadata:t},U,ut),f(null,null,mt,{kind:`field`,name:`_diffuseTexture8`,static:!1,private:!1,access:{has:e=>`_diffuseTexture8`in e,get:e=>e._diffuseTexture8,set:(e,t)=>{e._diffuseTexture8=t}},metadata:t},ht,gt),f(null,null,nn,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},rn,on),f(null,null,sn,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},cn,ln),f(null,null,un,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},dn,fn),f(null,null,pn,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},K,mn),f(null,null,er,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},tr,nr),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>c1),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>r1),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>e0),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>p1),void 0,import.meta.url)]),e})();I(`BABYLON.MixMaterial`,rg),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var ig=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.LIGHT0=!1,this.LIGHT1=!1,this.LIGHT2=!1,this.LIGHT3=!1,this.SPOTLIGHT0=!1,this.SPOTLIGHT1=!1,this.SPOTLIGHT2=!1,this.SPOTLIGHT3=!1,this.HEMILIGHT0=!1,this.HEMILIGHT1=!1,this.HEMILIGHT2=!1,this.HEMILIGHT3=!1,this.DIRLIGHT0=!1,this.DIRLIGHT1=!1,this.DIRLIGHT2=!1,this.DIRLIGHT3=!1,this.POINTLIGHT0=!1,this.POINTLIGHT1=!1,this.POINTLIGHT2=!1,this.POINTLIGHT3=!1,this.SHADOW0=!1,this.SHADOW1=!1,this.SHADOW2=!1,this.SHADOW3=!1,this.SHADOWS=!1,this.SHADOWESM0=!1,this.SHADOWESM1=!1,this.SHADOWESM2=!1,this.SHADOWESM3=!1,this.SHADOWPOISSON0=!1,this.SHADOWPOISSON1=!1,this.SHADOWPOISSON2=!1,this.SHADOWPOISSON3=!1,this.SHADOWPCF0=!1,this.SHADOWPCF1=!1,this.SHADOWPCF2=!1,this.SHADOWPCF3=!1,this.SHADOWPCSS0=!1,this.SHADOWPCSS1=!1,this.SHADOWPCSS2=!1,this.SHADOWPCSS3=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.LIGHTING=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},ag=(()=>{var e,t,n,r;let i=ue,a,s=[],c=[],l,u=[],d=[],p,h=[],g=[],_,v=[],ee=[],b,x=[],ne=[],re,S=[],C=[],w,T=[],E=[];return e=class extends i{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get disableLighting(){return $(this,n,`f`)}set disableLighting(e){W(this,n,e,`f`)}get maxSimultaneousLights(){return $(this,r,`f`)}set maxSimultaneousLights(e){W(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=Q(this,s,void 0),t.set(this,(Q(this,c),Q(this,u,void 0))),this.diffuseColor=(Q(this,d),Q(this,h,new H(1,1,1))),this._disableLighting=(Q(this,g),Q(this,v,!1)),n.set(this,(Q(this,ee),Q(this,x,void 0))),this._maxSimultaneousLights=(Q(this,ne),Q(this,S,4)),r.set(this,(Q(this,C),Q(this,T,void 0))),Q(this,E)}needAlphaBlending(){return this.alpha<1}needAlphaBlendingForMesh(e){return this.needAlphaBlending()||e.visibility<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new ig;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,s.texturesEnabled&&this._diffuseTexture&&m.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=!0,al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r,null,n.getRenderingMesh().hasThinInstances),a.LIGHTING=!this._disableLighting,_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],d=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:4,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`normal`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:4},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this.diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this.diffuseTexture.coordinatesIndex,this.diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this.diffuseTexture.getTextureMatrix())),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this.diffuseTexture&&this.diffuseTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.NormalMaterial`,e}getClassName(){return`NormalMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[Y(`diffuseTexture`)],l=[J(`_markAllSubMeshesAsTexturesDirty`)],p=[hd()],_=[X(`disableLighting`)],b=[J(`_markAllSubMeshesAsLightsDirty`)],re=[X(`maxSimultaneousLights`)],w=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,l,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},u,d),f(e,null,b,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},x,ne),f(e,null,w,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},T,E),f(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},s,c),f(null,null,p,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},h,g),f(null,null,_,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},v,ee),f(null,null,re,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},S,C),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>u0),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>a0),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>nv),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>h0),void 0,import.meta.url)]),e})();I(`BABYLON.NormalMaterial`,ag),ad(),R(),dn(),V(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var og=class extends l{constructor(e){super(e),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},sg=class e extends ue{constructor(e,t,n=!1){super(e,t,void 0,n),this._needAlphaBlending=!0,this.shadowColor=H.Black()}_createUniformBuffer(){super._createUniformBuffer(),this._uniformBuffer.useUbo&&(this._uniformBuffer.dispose(),this._uniformBuffer=new ne(this.getScene().getEngine(),void 0,void 0,this.name,!0),this._uniformBufferLayoutBuilt=!1)}needAlphaBlending(){return this._needAlphaBlending}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}get activeLight(){return this._activeLight}set activeLight(e){this._activeLight=e}_getFirstShadowLightForMesh(e){for(let t of e.lightSources)if(t.shadowEnabled)return t;return null}isReadyForSubMesh(t,n,r){this._uniformBufferLayoutBuilt||this.buildUniformLayout();let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=(this._callbackPluginEventGeneric(4,this._eventInfo),new og(this._eventInfo.defineNames));let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(this._activeLight){for(let e of t.lightSources)if(e.shadowEnabled){if(this._activeLight===e)break;let n=t.lightSources.indexOf(this._activeLight);n!==-1&&(t.lightSources.splice(n,1),t.lightSources.splice(0,0,this._activeLight));break}}dc(s,c,this,a,!!r),ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,1);let l=this._getFirstShadowLightForMesh(t)?.getShadowGenerator();if(this._needAlphaBlending=!0,l&&l.getClassName&&l.getClassName()===`CascadedShadowGenerator`&&(this._needAlphaBlending=!l.autoCalcDepthBounds),this._eventInfo.defines=a,this._eventInfo.mesh=t,this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo),_l(t,a,!1,!0),this._callbackPluginEventPrepareDefines(this._eventInfo),this._eventInfo.isReadyForSubMesh=!0,this._eventInfo.defines=a,this._eventInfo.subMesh=n,this._callbackPluginEventIsReadyForSubMesh(this._eventInfo),!this._eventInfo.isReadyForSubMesh)return!1;if(a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,1),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),hl(i,t,a,r),gl(i,a);let l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vFogInfos`,`vFogColor`,`pointSize`,`alpha`,`shadowColor`,`mBones`,`logarithmicDepthConstant`],u=[],d=[`Scene`,`Material`],f={maxSimultaneousLights:1};an(l),tl({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:1,shaderLanguage:this._shaderLanguage}),this._eventInfo.fallbacks=r,this._eventInfo.fallbackRank=0,this._eventInfo.defines=a,this._eventInfo.uniforms=l,this._eventInfo.attributes=i,this._eventInfo.samplers=u,this._eventInfo.uniformBuffersNames=d,this._eventInfo.customCode=void 0,this._eventInfo.mesh=t,this._eventInfo.indexParameters=f,this._callbackPluginEventGeneric(128,this._eventInfo);let p=a.toString();n.setEffect(s.getEngine().createEffect(`shadowOnly`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:p,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:f,processCodeAfterIncludes:this._eventInfo.customCode,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(a){if(this._activeEffect=a,this._uniformBuffer.bindToEffect(a,`Material`),this.bindOnlyWorldMatrix(e),this.bindViewProjection(a),this._eventInfo.subMesh=n,this._callbackPluginEventHardBindForSubMesh(this._eventInfo),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._activeEffect.setFloat(`alpha`,this.alpha),this._activeEffect.setColor3(`shadowColor`,this.shadowColor),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a),this._eventInfo.subMesh=n,this._callbackPluginEventBindForSubMesh(this._eventInfo)),r.lightsEnabled){fl(r,t,this._activeEffect,i,1);let e=this._getFirstShadowLightForMesh(t);e&&(e._renderId=-1)}(r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE||i.SHADOWCSM0)&&this.bindView(a),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n),this._uniformBuffer.update()}}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.ShadowOnlyMaterial`,e}getClassName(){return`ShadowOnlyMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}};sg._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>fv),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>sv),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>iy),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>_v),void 0,import.meta.url)]),I(`BABYLON.ShadowOnlyMaterial`,sg),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var cg=class extends l{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},lg=(()=>{var e,t,n,r;let i=ue,a,s=[],c=[],l,u=[],d=[],p,h=[],g=[],_,v=[],ee=[],b,x=[],ne=[],re,S=[],C=[],w,T=[],E=[];return e=class extends i{get diffuseTexture(){return $(this,t,`f`)}set diffuseTexture(e){W(this,t,e,`f`)}get disableLighting(){return $(this,n,`f`)}set disableLighting(e){W(this,n,e,`f`)}get maxSimultaneousLights(){return $(this,r,`f`)}set maxSimultaneousLights(e){W(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=Q(this,s,void 0),t.set(this,(Q(this,c),Q(this,u,void 0))),this.diffuseColor=(Q(this,d),Q(this,h,new H(1,1,1))),this._disableLighting=(Q(this,g),Q(this,v,!1)),n.set(this,(Q(this,ee),Q(this,x,void 0))),this._maxSimultaneousLights=(Q(this,ne),Q(this,S,4)),r.set(this,(Q(this,C),Q(this,T,void 0))),Q(this,E)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new cg;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,s.texturesEnabled&&this._diffuseTexture&&m.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],d=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`simple`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this._maxSimultaneousLights-1},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&m.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.SimpleMaterial`,e}getClassName(){return`SimpleMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[Y(`diffuseTexture`)],l=[J(`_markAllSubMeshesAsTexturesDirty`)],p=[hd(`diffuse`)],_=[X(`disableLighting`)],b=[J(`_markAllSubMeshesAsLightsDirty`)],re=[X(`maxSimultaneousLights`)],w=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,l,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},u,d),f(e,null,b,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},x,ne),f(e,null,w,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},T,E),f(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},s,c),f(null,null,p,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},h,g),f(null,null,_,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},v,ee),f(null,null,re,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},S,C),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>my),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>ly),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>o2),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>t2),void 0,import.meta.url)]),e})();I(`BABYLON.SimpleMaterial`,lg),nn(),pd(),ad(),w(),dn(),V(),er(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var ug=class extends l{constructor(){super(),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.DITHER=!1,this.LOGARITHMICDEPTH=!1,this.SKY_RAW_HDR_OUTPUT=!1,this.rebuild()}},dg=(()=>{var e;let t=ue,n,r=[],i=[],a,s=[],c=[],l,u=[],d=[],p,m=[],h=[],g,_=[],v=[],ee,b=[],x=[],ne,re=[],S=[],C,w=[],T=[],E,D=[],ie=[],O,k=[],ae=[],A,j=[],M=[],N,P=[],oe=[],F,I=[],se=[],L,ce=[],R=[],z,B=[],le=[];return e=class extends t{constructor(e,t,n=!1){super(e,t,void 0,n),this.luminance=Q(this,r,1),this.turbidity=(Q(this,i),Q(this,s,10)),this.rayleigh=(Q(this,c),Q(this,u,2)),this.mieCoefficient=(Q(this,d),Q(this,m,.005)),this.mieDirectionalG=(Q(this,h),Q(this,_,.8)),this.distance=(Q(this,v),Q(this,b,500)),this.inclination=(Q(this,x),Q(this,re,.49)),this.azimuth=(Q(this,S),Q(this,w,.25)),this.sunPosition=(Q(this,T),Q(this,D,new sn(0,100,0))),this.useSunPosition=(Q(this,ie),Q(this,k,!1)),this.cameraOffset=(Q(this,ae),Q(this,j,sn.Zero())),this.up=(Q(this,M),Q(this,P,sn.Up())),this.dithering=(Q(this,oe),Q(this,I,!1)),this.rawHdrOutput=(Q(this,se),Q(this,ce,!1)),this.cloudiness=(Q(this,R),Q(this,B,0)),this._cameraPosition=(Q(this,le),sn.Zero()),this._skyOrientation=new cl}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n){let r=n._drawWrapper;if(this.isFrozen&&r.effect&&r._wasPreviouslyReady)return!0;n.materialDefines||=new ug;let i=n.materialDefines,a=this.getScene();if(this._isReadyForSubMesh(n))return!0;if(ai(t,a,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,!1,i,void 0,void 0,void 0,this._isVertexOutputInvariant),_l(t,i,!0,!1),i.IMAGEPROCESSINGPOSTPROCESS!==a.imageProcessingConfiguration.applyByPostProcess&&i.markAsMiscDirty(),i.DITHER!==this.dithering&&i.markAsMiscDirty(),i.SKY_RAW_HDR_OUTPUT!==this.rawHdrOutput&&i.markAsMiscDirty(),i.isDirty){i.markAsProcessed(),a.resetCachedMaterial();let t=new o;i.FOG&&t.addFallback(1,`FOG`),i.IMAGEPROCESSINGPOSTPROCESS=a.imageProcessingConfiguration.applyByPostProcess,i.DITHER=this.dithering,i.SKY_RAW_HDR_OUTPUT=this.rawHdrOutput;let r=[G.PositionKind];i.VERTEXCOLOR&&r.push(G.ColorKind);let s=[`world`,`viewProjection`,`view`,`vFogInfos`,`vFogColor`,`logarithmicDepthConstant`,`pointSize`,`luminance`,`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`sunPosition`,`cameraPosition`,`cameraOffset`,`up`,`cloudiness`,`maxColorValue`];an(s);let c=i.toString();n.setEffect(a.getEngine().createEffect(`sky`,{attributes:r,uniformsNames:s,uniformBuffersNames:[],samplers:[],defines:c,fallbacks:t,onCompiled:this.onCompiled,onError:this.onError,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},a.getEngine()),i,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(i._renderId=a.getRenderId(),r._wasPreviouslyReady=!0,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(!a)return;this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),this._mustRebind(r,a,n)&&(te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r)),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect,this.rawHdrOutput);let o=r.activeCamera;if(o){let e=o.getWorldMatrix();this._cameraPosition.x=e.m[12],this._cameraPosition.y=e.m[13],this._cameraPosition.z=e.m[14],this._activeEffect.setVector3(`cameraPosition`,fn.Vector3[0].copyFrom(this._cameraPosition).subtractInPlace(r.floatingOriginOffset))}if(this._activeEffect.setVector3(`cameraOffset`,this.cameraOffset),this._activeEffect.setVector3(`up`,this.up),(this.rawHdrOutput||this.luminance>0)&&this._activeEffect.setFloat(`luminance`,this.luminance),this._activeEffect.setFloat(`turbidity`,this.turbidity),this._activeEffect.setFloat(`rayleigh`,this.rayleigh),this._activeEffect.setFloat(`mieCoefficient`,this.mieCoefficient),this._activeEffect.setFloat(`mieDirectionalG`,this.mieDirectionalG),this._activeEffect.setFloat(`cloudiness`,this.cloudiness),this.rawHdrOutput){let e=r.getEngine()._currentRenderTarget;this._activeEffect.setFloat(`maxColorValue`,function(e){switch(e){case un.TEXTURETYPE_HALF_FLOAT:return 65504;case un.TEXTURETYPE_FLOAT:return 3e38;default:return 1}}(e?.texture?.type))}if(!this.useSunPosition){let e=Math.PI*(this.inclination-.5),t=2*Math.PI*(this.azimuth-.5);this.sunPosition.x=this.distance*Math.cos(t)*Math.cos(e),this.sunPosition.y=this.distance*Math.sin(-e),this.sunPosition.z=this.distance*Math.sin(t)*Math.cos(e),cl.FromUnitVectorsToRef(sn.UpReadOnly,this.up,this._skyOrientation),this.sunPosition.rotateByQuaternionToRef(this._skyOrientation,this.sunPosition)}this._activeEffect.setVector3(`sunPosition`,this.sunPosition),this._afterBind(t,this._activeEffect,n)}getAnimatables(){return[]}dispose(e){super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.SkyMaterial`,e}getClassName(){return`SkyMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},(()=>{let o=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;n=[X()],a=[X()],l=[X()],p=[X()],g=[X()],ee=[X()],ne=[X()],C=[X()],E=[lc()],O=[X()],A=[lc()],N=[lc()],F=[X()],L=[X()],z=[X()],f(null,null,n,{kind:`field`,name:`luminance`,static:!1,private:!1,access:{has:e=>`luminance`in e,get:e=>e.luminance,set:(e,t)=>{e.luminance=t}},metadata:o},r,i),f(null,null,a,{kind:`field`,name:`turbidity`,static:!1,private:!1,access:{has:e=>`turbidity`in e,get:e=>e.turbidity,set:(e,t)=>{e.turbidity=t}},metadata:o},s,c),f(null,null,l,{kind:`field`,name:`rayleigh`,static:!1,private:!1,access:{has:e=>`rayleigh`in e,get:e=>e.rayleigh,set:(e,t)=>{e.rayleigh=t}},metadata:o},u,d),f(null,null,p,{kind:`field`,name:`mieCoefficient`,static:!1,private:!1,access:{has:e=>`mieCoefficient`in e,get:e=>e.mieCoefficient,set:(e,t)=>{e.mieCoefficient=t}},metadata:o},m,h),f(null,null,g,{kind:`field`,name:`mieDirectionalG`,static:!1,private:!1,access:{has:e=>`mieDirectionalG`in e,get:e=>e.mieDirectionalG,set:(e,t)=>{e.mieDirectionalG=t}},metadata:o},_,v),f(null,null,ee,{kind:`field`,name:`distance`,static:!1,private:!1,access:{has:e=>`distance`in e,get:e=>e.distance,set:(e,t)=>{e.distance=t}},metadata:o},b,x),f(null,null,ne,{kind:`field`,name:`inclination`,static:!1,private:!1,access:{has:e=>`inclination`in e,get:e=>e.inclination,set:(e,t)=>{e.inclination=t}},metadata:o},re,S),f(null,null,C,{kind:`field`,name:`azimuth`,static:!1,private:!1,access:{has:e=>`azimuth`in e,get:e=>e.azimuth,set:(e,t)=>{e.azimuth=t}},metadata:o},w,T),f(null,null,E,{kind:`field`,name:`sunPosition`,static:!1,private:!1,access:{has:e=>`sunPosition`in e,get:e=>e.sunPosition,set:(e,t)=>{e.sunPosition=t}},metadata:o},D,ie),f(null,null,O,{kind:`field`,name:`useSunPosition`,static:!1,private:!1,access:{has:e=>`useSunPosition`in e,get:e=>e.useSunPosition,set:(e,t)=>{e.useSunPosition=t}},metadata:o},k,ae),f(null,null,A,{kind:`field`,name:`cameraOffset`,static:!1,private:!1,access:{has:e=>`cameraOffset`in e,get:e=>e.cameraOffset,set:(e,t)=>{e.cameraOffset=t}},metadata:o},j,M),f(null,null,N,{kind:`field`,name:`up`,static:!1,private:!1,access:{has:e=>`up`in e,get:e=>e.up,set:(e,t)=>{e.up=t}},metadata:o},P,oe),f(null,null,F,{kind:`field`,name:`dithering`,static:!1,private:!1,access:{has:e=>`dithering`in e,get:e=>e.dithering,set:(e,t)=>{e.dithering=t}},metadata:o},I,se),f(null,null,L,{kind:`field`,name:`rawHdrOutput`,static:!1,private:!1,access:{has:e=>`rawHdrOutput`in e,get:e=>e.rawHdrOutput,set:(e,t)=>{e.rawHdrOutput=t}},metadata:o},ce,R),f(null,null,z,{kind:`field`,name:`cloudiness`,static:!1,private:!1,access:{has:e=>`cloudiness`in e,get:e=>e.cloudiness,set:(e,t)=>{e.cloudiness=t}},metadata:o},B,le),o&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>g2),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>d2),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>c4),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>r4),void 0,import.meta.url)]),e})();I(`BABYLON.SkyMaterial`,dg),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var fg=class extends l{constructor(){super(),this.DIFFUSE=!1,this.BUMP=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},pg=(()=>{var e,t,n,r,i,a,s,c,l,u;let d=ue,p,h=[],g=[],_,v=[],ee=[],b,x=[],ne=[],re,S=[],C=[],w,T=[],E=[],D,ie=[],O=[],k,ae=[],A=[],j,M=[],N=[],P,oe=[],F=[],I,se=[],L=[],ce,R=[],z=[],B,le=[],de=[],fe,pe=[],me=[],V,he=[],ge=[],_e,tt=[],nt=[],rt,it=[],at=[],ot,st=[],ct=[],lt,U=[],ut=[],dt,ft=[],pt=[],mt,ht=[],gt=[],_t,en=[],tn=[];return e=class extends d{get mixTexture(){return $(this,t,`f`)}set mixTexture(e){W(this,t,e,`f`)}get diffuseTexture1(){return $(this,n,`f`)}set diffuseTexture1(e){W(this,n,e,`f`)}get diffuseTexture2(){return $(this,r,`f`)}set diffuseTexture2(e){W(this,r,e,`f`)}get diffuseTexture3(){return $(this,i,`f`)}set diffuseTexture3(e){W(this,i,e,`f`)}get bumpTexture1(){return $(this,a,`f`)}set bumpTexture1(e){W(this,a,e,`f`)}get bumpTexture2(){return $(this,s,`f`)}set bumpTexture2(e){W(this,s,e,`f`)}get bumpTexture3(){return $(this,c,`f`)}set bumpTexture3(e){W(this,c,e,`f`)}get disableLighting(){return $(this,l,`f`)}set disableLighting(e){W(this,l,e,`f`)}get maxSimultaneousLights(){return $(this,u,`f`)}set maxSimultaneousLights(e){W(this,u,e,`f`)}constructor(e,o,d=!1){super(e,o,void 0,d),this._mixTexture=Q(this,h,void 0),t.set(this,(Q(this,g),Q(this,v,void 0))),this._diffuseTexture1=(Q(this,ee),Q(this,x,void 0)),n.set(this,(Q(this,ne),Q(this,S,void 0))),this._diffuseTexture2=(Q(this,C),Q(this,T,void 0)),r.set(this,(Q(this,E),Q(this,ie,void 0))),this._diffuseTexture3=(Q(this,O),Q(this,ae,void 0)),i.set(this,(Q(this,A),Q(this,M,void 0))),this._bumpTexture1=(Q(this,N),Q(this,oe,void 0)),a.set(this,(Q(this,F),Q(this,se,void 0))),this._bumpTexture2=(Q(this,L),Q(this,R,void 0)),s.set(this,(Q(this,z),Q(this,le,void 0))),this._bumpTexture3=(Q(this,de),Q(this,pe,void 0)),c.set(this,(Q(this,me),Q(this,he,void 0))),this.diffuseColor=(Q(this,ge),Q(this,tt,new H(1,1,1))),this.specularColor=(Q(this,nt),Q(this,it,new H(0,0,0))),this.specularPower=(Q(this,at),Q(this,st,64)),this._disableLighting=(Q(this,ct),Q(this,U,!1)),l.set(this,(Q(this,ut),Q(this,ft,void 0))),this._maxSimultaneousLights=(Q(this,pt),Q(this,ht,4)),u.set(this,(Q(this,gt),Q(this,en,void 0))),Q(this,tn)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new fg;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(s.texturesEnabled){if(!this.mixTexture||!this.mixTexture.isReady())return!1;if(a._needUVs=!0,m.DiffuseTextureEnabled){if(!this.diffuseTexture1||!this.diffuseTexture1.isReady()||!this.diffuseTexture2||!this.diffuseTexture2.isReady()||!this.diffuseTexture3||!this.diffuseTexture3.isReady())return!1;a.DIFFUSE=!0}if(this.bumpTexture1&&this.bumpTexture2&&this.bumpTexture3&&m.BumpTextureEnabled){if(!this.bumpTexture1.isReady()||!this.bumpTexture2.isReady()||!this.bumpTexture3.isReady())return!1;a._needNormals=!0,a.BUMP=!0}}if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vTextureInfos`,`mBones`,`textureMatrix`,`diffuse1Infos`,`diffuse2Infos`,`diffuse3Infos`],d=[`textureSampler`,`diffuse1Sampler`,`diffuse2Sampler`,`diffuse3Sampler`,`bump1Sampler`,`bump2Sampler`,`bump3Sampler`,`logarithmicDepthConstant`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`terrain`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`view`,r.getViewMatrix()),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.mixTexture&&(this._activeEffect.setTexture(`textureSampler`,this._mixTexture),this._activeEffect.setFloat2(`vTextureInfos`,this._mixTexture.coordinatesIndex,this._mixTexture.level),this._activeEffect.setMatrix(`textureMatrix`,this._mixTexture.getTextureMatrix()),m.DiffuseTextureEnabled&&(this._diffuseTexture1&&(this._activeEffect.setTexture(`diffuse1Sampler`,this._diffuseTexture1),this._activeEffect.setFloat2(`diffuse1Infos`,this._diffuseTexture1.uScale,this._diffuseTexture1.vScale)),this._diffuseTexture2&&(this._activeEffect.setTexture(`diffuse2Sampler`,this._diffuseTexture2),this._activeEffect.setFloat2(`diffuse2Infos`,this._diffuseTexture2.uScale,this._diffuseTexture2.vScale)),this._diffuseTexture3&&(this._activeEffect.setTexture(`diffuse3Sampler`,this._diffuseTexture3),this._activeEffect.setFloat2(`diffuse3Infos`,this._diffuseTexture3.uScale,this._diffuseTexture3.vScale))),m.BumpTextureEnabled&&r.getEngine().getCaps().standardDerivatives&&(this._bumpTexture1&&this._activeEffect.setTexture(`bump1Sampler`,this._bumpTexture1),this._bumpTexture2&&this._activeEffect.setTexture(`bump2Sampler`,this._bumpTexture2),this._bumpTexture3&&this._activeEffect.setTexture(`bump3Sampler`,this._bumpTexture3))),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.mixTexture&&this.mixTexture.animations&&this.mixTexture.animations.length>0&&e.push(this.mixTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._mixTexture&&e.push(this._mixTexture),this._diffuseTexture1&&e.push(this._diffuseTexture1),this._diffuseTexture2&&e.push(this._diffuseTexture2),this._diffuseTexture3&&e.push(this._diffuseTexture3),this._bumpTexture1&&e.push(this._bumpTexture1),this._bumpTexture2&&e.push(this._bumpTexture2),this._bumpTexture3&&e.push(this._bumpTexture3),e}hasTexture(e){return!!(super.hasTexture(e)||this._mixTexture===e||this._diffuseTexture1===e||this._diffuseTexture2===e||this._diffuseTexture3===e||this._bumpTexture1===e||this._bumpTexture2===e||this._bumpTexture3===e)}dispose(e){this.mixTexture&&this.mixTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.TerrainMaterial`,e}getClassName(){return`TerrainMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakMap,u=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(d[Symbol.metadata]??null):void 0;p=[Y(`mixTexture`)],_=[J(`_markAllSubMeshesAsTexturesDirty`)],b=[Y(`diffuseTexture1`)],re=[J(`_markAllSubMeshesAsTexturesDirty`)],w=[Y(`diffuseTexture2`)],D=[J(`_markAllSubMeshesAsTexturesDirty`)],k=[Y(`diffuseTexture3`)],j=[J(`_markAllSubMeshesAsTexturesDirty`)],P=[Y(`bumpTexture1`)],I=[J(`_markAllSubMeshesAsTexturesDirty`)],ce=[Y(`bumpTexture2`)],B=[J(`_markAllSubMeshesAsTexturesDirty`)],fe=[Y(`bumpTexture3`)],V=[J(`_markAllSubMeshesAsTexturesDirty`)],_e=[hd()],rt=[hd()],ot=[X()],lt=[X(`disableLighting`)],dt=[J(`_markAllSubMeshesAsLightsDirty`)],mt=[X(`maxSimultaneousLights`)],_t=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,_,{kind:`accessor`,name:`mixTexture`,static:!1,private:!1,access:{has:e=>`mixTexture`in e,get:e=>e.mixTexture,set:(e,t)=>{e.mixTexture=t}},metadata:t},v,ee),f(e,null,re,{kind:`accessor`,name:`diffuseTexture1`,static:!1,private:!1,access:{has:e=>`diffuseTexture1`in e,get:e=>e.diffuseTexture1,set:(e,t)=>{e.diffuseTexture1=t}},metadata:t},S,C),f(e,null,D,{kind:`accessor`,name:`diffuseTexture2`,static:!1,private:!1,access:{has:e=>`diffuseTexture2`in e,get:e=>e.diffuseTexture2,set:(e,t)=>{e.diffuseTexture2=t}},metadata:t},ie,O),f(e,null,j,{kind:`accessor`,name:`diffuseTexture3`,static:!1,private:!1,access:{has:e=>`diffuseTexture3`in e,get:e=>e.diffuseTexture3,set:(e,t)=>{e.diffuseTexture3=t}},metadata:t},M,N),f(e,null,I,{kind:`accessor`,name:`bumpTexture1`,static:!1,private:!1,access:{has:e=>`bumpTexture1`in e,get:e=>e.bumpTexture1,set:(e,t)=>{e.bumpTexture1=t}},metadata:t},se,L),f(e,null,B,{kind:`accessor`,name:`bumpTexture2`,static:!1,private:!1,access:{has:e=>`bumpTexture2`in e,get:e=>e.bumpTexture2,set:(e,t)=>{e.bumpTexture2=t}},metadata:t},le,de),f(e,null,V,{kind:`accessor`,name:`bumpTexture3`,static:!1,private:!1,access:{has:e=>`bumpTexture3`in e,get:e=>e.bumpTexture3,set:(e,t)=>{e.bumpTexture3=t}},metadata:t},he,ge),f(e,null,dt,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},ft,pt),f(e,null,_t,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},en,tn),f(null,null,p,{kind:`field`,name:`_mixTexture`,static:!1,private:!1,access:{has:e=>`_mixTexture`in e,get:e=>e._mixTexture,set:(e,t)=>{e._mixTexture=t}},metadata:t},h,g),f(null,null,b,{kind:`field`,name:`_diffuseTexture1`,static:!1,private:!1,access:{has:e=>`_diffuseTexture1`in e,get:e=>e._diffuseTexture1,set:(e,t)=>{e._diffuseTexture1=t}},metadata:t},x,ne),f(null,null,w,{kind:`field`,name:`_diffuseTexture2`,static:!1,private:!1,access:{has:e=>`_diffuseTexture2`in e,get:e=>e._diffuseTexture2,set:(e,t)=>{e._diffuseTexture2=t}},metadata:t},T,E),f(null,null,k,{kind:`field`,name:`_diffuseTexture3`,static:!1,private:!1,access:{has:e=>`_diffuseTexture3`in e,get:e=>e._diffuseTexture3,set:(e,t)=>{e._diffuseTexture3=t}},metadata:t},ae,A),f(null,null,P,{kind:`field`,name:`_bumpTexture1`,static:!1,private:!1,access:{has:e=>`_bumpTexture1`in e,get:e=>e._bumpTexture1,set:(e,t)=>{e._bumpTexture1=t}},metadata:t},oe,F),f(null,null,ce,{kind:`field`,name:`_bumpTexture2`,static:!1,private:!1,access:{has:e=>`_bumpTexture2`in e,get:e=>e._bumpTexture2,set:(e,t)=>{e._bumpTexture2=t}},metadata:t},R,z),f(null,null,fe,{kind:`field`,name:`_bumpTexture3`,static:!1,private:!1,access:{has:e=>`_bumpTexture3`in e,get:e=>e._bumpTexture3,set:(e,t)=>{e._bumpTexture3=t}},metadata:t},pe,me),f(null,null,_e,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},tt,nt),f(null,null,rt,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},it,at),f(null,null,ot,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},st,ct),f(null,null,lt,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},U,ut),f(null,null,mt,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},ht,gt),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>e3),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>p4),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>u3),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>a3),void 0,import.meta.url)]),e})();I(`BABYLON.TerrainMaterial`,pg),nn(),pd(),ad(),R(),dn(),V(),hc(),P(),uu(),ds(),oo(),ro(),g(),en(),tt();var mg=class extends l{constructor(){super(),this.DIFFUSEX=!1,this.DIFFUSEY=!1,this.DIFFUSEZ=!1,this.BUMPX=!1,this.BUMPY=!1,this.BUMPZ=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.NONUNIFORMSCALING=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},hg=(()=>{var e,t,n,r,i,a,s,c,l;let u=ue,d,p=[],h=[],g,_=[],v=[],ee,b=[],x=[],ne,re=[],S=[],C,w=[],T=[],E,D=[],ie=[],O,k=[],ae=[],A,j=[],M=[],N,P=[],oe=[],F,I=[],se=[],L,ce=[],R=[],z,B=[],le=[],de,fe=[],pe=[],me,V=[],he=[],ge,_e=[],tt=[],nt,rt=[],it=[],at,ot=[],st=[],ct,lt=[],U=[],ut,dt=[],ft=[],pt,mt=[],ht=[],gt,_t=[],en=[];return e=class extends u{get diffuseTextureX(){return $(this,t,`f`)}set diffuseTextureX(e){W(this,t,e,`f`)}get diffuseTextureY(){return $(this,n,`f`)}set diffuseTextureY(e){W(this,n,e,`f`)}get diffuseTextureZ(){return $(this,r,`f`)}set diffuseTextureZ(e){W(this,r,e,`f`)}get normalTextureX(){return $(this,i,`f`)}set normalTextureX(e){W(this,i,e,`f`)}get normalTextureY(){return $(this,a,`f`)}set normalTextureY(e){W(this,a,e,`f`)}get normalTextureZ(){return $(this,s,`f`)}set normalTextureZ(e){W(this,s,e,`f`)}get disableLighting(){return $(this,c,`f`)}set disableLighting(e){W(this,c,e,`f`)}get maxSimultaneousLights(){return $(this,l,`f`)}set maxSimultaneousLights(e){W(this,l,e,`f`)}constructor(e,o,u=!1){super(e,o,void 0,u),this.mixTexture=Q(this,p,void 0),this._diffuseTextureX=(Q(this,h),Q(this,_,void 0)),t.set(this,(Q(this,v),Q(this,b,void 0))),this._diffuseTextureY=(Q(this,x),Q(this,re,void 0)),n.set(this,(Q(this,S),Q(this,w,void 0))),this._diffuseTextureZ=(Q(this,T),Q(this,D,void 0)),r.set(this,(Q(this,ie),Q(this,k,void 0))),this._normalTextureX=(Q(this,ae),Q(this,j,void 0)),i.set(this,(Q(this,M),Q(this,P,void 0))),this._normalTextureY=(Q(this,oe),Q(this,I,void 0)),a.set(this,(Q(this,se),Q(this,ce,void 0))),this._normalTextureZ=(Q(this,R),Q(this,B,void 0)),s.set(this,(Q(this,le),Q(this,fe,void 0))),this.tileSize=(Q(this,pe),Q(this,V,1)),this.diffuseColor=(Q(this,he),Q(this,_e,new H(1,1,1))),this.specularColor=(Q(this,tt),Q(this,rt,new H(.2,.2,.2))),this.specularPower=(Q(this,it),Q(this,ot,64)),this._disableLighting=(Q(this,st),Q(this,lt,!1)),c.set(this,(Q(this,U),Q(this,dt,void 0))),this._maxSimultaneousLights=(Q(this,ft),Q(this,mt,4)),l.set(this,(Q(this,ht),Q(this,_t,void 0))),Q(this,en)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new mg;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&s.texturesEnabled){if(m.DiffuseTextureEnabled){let e=[this.diffuseTextureX,this.diffuseTextureY,this.diffuseTextureZ],t=[`DIFFUSEX`,`DIFFUSEY`,`DIFFUSEZ`];for(let n=0;n<e.length;n++)if(e[n]){if(e[n].isReady())a[t[n]]=!0;else return!1}}if(m.BumpTextureEnabled){let e=[this.normalTextureX,this.normalTextureY,this.normalTextureZ],t=[`BUMPX`,`BUMPY`,`BUMPZ`];for(let n=0;n<e.length;n++)if(e[n]){if(e[n].isReady())a[t[n]]=!0;else return!1}}}if(ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=al(s,t,a,!1,this._maxSimultaneousLights,this._disableLighting),dc(s,c,this,a,!!r),_l(t,a,!0,!0),a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=s.imageProcessingConfiguration.applyByPostProcess;let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`tileSize`],d=[`diffuseSamplerX`,`diffuseSamplerY`,`diffuseSamplerZ`,`normalSamplerX`,`normalSamplerY`,`normalSamplerZ`,`logarithmicDepthConstant`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],f=[];an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`triplanar`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._activeEffect.setFloat(`tileSize`,this.tileSize),this._mustRebind(r,a,n)&&(this.diffuseTextureX&&this._activeEffect.setTexture(`diffuseSamplerX`,this.diffuseTextureX),this.diffuseTextureY&&this._activeEffect.setTexture(`diffuseSamplerY`,this.diffuseTextureY),this.diffuseTextureZ&&this._activeEffect.setTexture(`diffuseSamplerZ`,this.diffuseTextureZ),this.normalTextureX&&this._activeEffect.setTexture(`normalSamplerX`,this.normalTextureX),this.normalTextureY&&this._activeEffect.setTexture(`normalSamplerY`,this.normalTextureY),this.normalTextureZ&&this._activeEffect.setTexture(`normalSamplerZ`,this.normalTextureZ),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.mixTexture&&this.mixTexture.animations&&this.mixTexture.animations.length>0&&e.push(this.mixTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTextureX&&e.push(this._diffuseTextureX),this._diffuseTextureY&&e.push(this._diffuseTextureY),this._diffuseTextureZ&&e.push(this._diffuseTextureZ),this._normalTextureX&&e.push(this._normalTextureX),this._normalTextureY&&e.push(this._normalTextureY),this._normalTextureZ&&e.push(this._normalTextureZ),e}hasTexture(e){return!!(super.hasTexture(e)||this._diffuseTextureX===e||this._diffuseTextureY===e||this._diffuseTextureZ===e||this._normalTextureX===e||this._normalTextureY===e||this._normalTextureZ===e)}dispose(e){this.mixTexture&&this.mixTexture.dispose(),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.TriPlanarMaterial`,e}getClassName(){return`TriPlanarMaterial`}static Parse(t,n,r){return id.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(u[Symbol.metadata]??null):void 0;d=[Y()],g=[Y(`diffuseTextureX`)],ee=[J(`_markAllSubMeshesAsTexturesDirty`)],ne=[Y(`diffuseTexturY`)],C=[J(`_markAllSubMeshesAsTexturesDirty`)],E=[Y(`diffuseTextureZ`)],O=[J(`_markAllSubMeshesAsTexturesDirty`)],A=[Y(`normalTextureX`)],N=[J(`_markAllSubMeshesAsTexturesDirty`)],F=[Y(`normalTextureY`)],L=[J(`_markAllSubMeshesAsTexturesDirty`)],z=[Y(`normalTextureZ`)],de=[J(`_markAllSubMeshesAsTexturesDirty`)],me=[X()],ge=[hd()],nt=[hd()],at=[X()],ct=[X(`disableLighting`)],ut=[J(`_markAllSubMeshesAsLightsDirty`)],pt=[X(`maxSimultaneousLights`)],gt=[J(`_markAllSubMeshesAsLightsDirty`)],f(e,null,ee,{kind:`accessor`,name:`diffuseTextureX`,static:!1,private:!1,access:{has:e=>`diffuseTextureX`in e,get:e=>e.diffuseTextureX,set:(e,t)=>{e.diffuseTextureX=t}},metadata:t},b,x),f(e,null,C,{kind:`accessor`,name:`diffuseTextureY`,static:!1,private:!1,access:{has:e=>`diffuseTextureY`in e,get:e=>e.diffuseTextureY,set:(e,t)=>{e.diffuseTextureY=t}},metadata:t},w,T),f(e,null,O,{kind:`accessor`,name:`diffuseTextureZ`,static:!1,private:!1,access:{has:e=>`diffuseTextureZ`in e,get:e=>e.diffuseTextureZ,set:(e,t)=>{e.diffuseTextureZ=t}},metadata:t},k,ae),f(e,null,N,{kind:`accessor`,name:`normalTextureX`,static:!1,private:!1,access:{has:e=>`normalTextureX`in e,get:e=>e.normalTextureX,set:(e,t)=>{e.normalTextureX=t}},metadata:t},P,oe),f(e,null,L,{kind:`accessor`,name:`normalTextureY`,static:!1,private:!1,access:{has:e=>`normalTextureY`in e,get:e=>e.normalTextureY,set:(e,t)=>{e.normalTextureY=t}},metadata:t},ce,R),f(e,null,de,{kind:`accessor`,name:`normalTextureZ`,static:!1,private:!1,access:{has:e=>`normalTextureZ`in e,get:e=>e.normalTextureZ,set:(e,t)=>{e.normalTextureZ=t}},metadata:t},fe,pe),f(e,null,ut,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},dt,ft),f(e,null,gt,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},_t,en),f(null,null,d,{kind:`field`,name:`mixTexture`,static:!1,private:!1,access:{has:e=>`mixTexture`in e,get:e=>e.mixTexture,set:(e,t)=>{e.mixTexture=t}},metadata:t},p,h),f(null,null,g,{kind:`field`,name:`_diffuseTextureX`,static:!1,private:!1,access:{has:e=>`_diffuseTextureX`in e,get:e=>e._diffuseTextureX,set:(e,t)=>{e._diffuseTextureX=t}},metadata:t},_,v),f(null,null,ne,{kind:`field`,name:`_diffuseTextureY`,static:!1,private:!1,access:{has:e=>`_diffuseTextureY`in e,get:e=>e._diffuseTextureY,set:(e,t)=>{e._diffuseTextureY=t}},metadata:t},re,S),f(null,null,E,{kind:`field`,name:`_diffuseTextureZ`,static:!1,private:!1,access:{has:e=>`_diffuseTextureZ`in e,get:e=>e._diffuseTextureZ,set:(e,t)=>{e._diffuseTextureZ=t}},metadata:t},D,ie),f(null,null,A,{kind:`field`,name:`_normalTextureX`,static:!1,private:!1,access:{has:e=>`_normalTextureX`in e,get:e=>e._normalTextureX,set:(e,t)=>{e._normalTextureX=t}},metadata:t},j,M),f(null,null,F,{kind:`field`,name:`_normalTextureY`,static:!1,private:!1,access:{has:e=>`_normalTextureY`in e,get:e=>e._normalTextureY,set:(e,t)=>{e._normalTextureY=t}},metadata:t},I,se),f(null,null,z,{kind:`field`,name:`_normalTextureZ`,static:!1,private:!1,access:{has:e=>`_normalTextureZ`in e,get:e=>e._normalTextureZ,set:(e,t)=>{e._normalTextureZ=t}},metadata:t},B,le),f(null,null,me,{kind:`field`,name:`tileSize`,static:!1,private:!1,access:{has:e=>`tileSize`in e,get:e=>e.tileSize,set:(e,t)=>{e.tileSize=t}},metadata:t},V,he),f(null,null,ge,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},_e,tt),f(null,null,nt,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},rt,it),f(null,null,at,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},ot,st),f(null,null,ct,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},lt,U),f(null,null,pt,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},mt,ht),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>n6),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>h3),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>f6),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>s6),void 0,import.meta.url)]),e})();I(`BABYLON.TriPlanarMaterial`,hg),nn(),pd(),ad(),w(),R(),er(),ae(),dn(),nl(),V(),hc(),P(),uu(),ds(),oo(),ro(),ct(),g(),en(),_s(),tt();var gg=class extends l{constructor(){super(),this.BUMP=!1,this.REFLECTION=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.SPECULARTERM=!1,this.LOGARITHMICDEPTH=!1,this.USE_REVERSE_DEPTHBUFFER=!1,this.FRESNELSEPARATE=!1,this.BUMPSUPERIMPOSE=!1,this.BUMPAFFECTSREFLECTION=!1,this.USE_WORLD_COORDINATES=!1,this.IMAGEPROCESSING=!1,this.WHITEBALANCE=!1,this.VIGNETTE=!1,this.VIGNETTEBLENDMODEMULTIPLY=!1,this.VIGNETTEBLENDMODEOPAQUE=!1,this.TONEMAPPING=0,this.CONTRAST=!1,this.EXPOSURE=!1,this.COLORCURVES=!1,this.COLORGRADING=!1,this.COLORGRADING3D=!1,this.SAMPLER3DGREENDEPTH=!1,this.SAMPLER3DBGRMAP=!1,this.DITHER=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.rebuild()}},_g=(()=>{var e,t,n,r,i,a,s,c;let l=ue,u,d=[],p=[],h,g=[],_=[],v,ee=[],b=[],x,ne=[],re=[],S,C=[],w=[],T,E=[],D=[],O,k=[],ae=[],A,j=[],M=[],N,P=[],oe=[],F,I=[],se=[],L,ce=[],R=[],z,B=[],le=[],fe,pe=[],V=[],he,ge=[],_e=[],tt,nt=[],rt=[],it,ot=[],st=[],ct,lt=[],U=[],ut,dt=[],ft=[],mt,ht=[],gt=[],_t,en=[],tn=[],nn,rn=[],on=[],cn,ln=[],dn=[],pn,K=[],mn=[],hn,gn=[],_n=[],er,tr=[],nr=[],rr,ir=[],ar=[],or,sr=[],cr=[],ur,dr=[],fr=[],q,mr=[],gr=[];return e=class extends l{get bumpTexture(){return $(this,t,`f`)}set bumpTexture(e){W(this,t,e,`f`)}get disableLighting(){return $(this,n,`f`)}set disableLighting(e){W(this,n,e,`f`)}get maxSimultaneousLights(){return $(this,r,`f`)}set maxSimultaneousLights(e){W(this,r,e,`f`)}get bumpSuperimpose(){return $(this,i,`f`)}set bumpSuperimpose(e){W(this,i,e,`f`)}get fresnelSeparate(){return $(this,a,`f`)}set fresnelSeparate(e){W(this,a,e,`f`)}get bumpAffectsReflection(){return $(this,s,`f`)}set bumpAffectsReflection(e){W(this,s,e,`f`)}get useWorldCoordinatesForWaveDeformation(){return $(this,c,`f`)}set useWorldCoordinatesForWaveDeformation(e){W(this,c,e,`f`)}get hasRenderTargetTextures(){return!0}constructor(e,o,l=new ie(512,512),u=!1){super(e,o,void 0,u),this.renderTargetSize=l,this._bumpTexture=Q(this,d,void 0),t.set(this,(Q(this,p),Q(this,g,void 0))),this.diffuseColor=(Q(this,_),Q(this,ee,new H(1,1,1))),this.specularColor=(Q(this,b),Q(this,ne,new H(0,0,0))),this.specularPower=(Q(this,re),Q(this,C,64)),this._disableLighting=(Q(this,w),Q(this,E,!1)),n.set(this,(Q(this,D),Q(this,k,void 0))),this._maxSimultaneousLights=(Q(this,ae),Q(this,j,4)),r.set(this,(Q(this,M),Q(this,P,void 0))),this.windForce=(Q(this,oe),Q(this,I,6)),this.windDirection=(Q(this,se),Q(this,ce,new ie(0,1))),this.waveHeight=(Q(this,R),Q(this,B,.4)),this.bumpHeight=(Q(this,le),Q(this,pe,.4)),this._bumpSuperimpose=(Q(this,V),Q(this,ge,!1)),i.set(this,(Q(this,_e),Q(this,nt,void 0))),this._fresnelSeparate=(Q(this,rt),Q(this,ot,!1)),a.set(this,(Q(this,st),Q(this,lt,void 0))),this._bumpAffectsReflection=(Q(this,U),Q(this,dt,!1)),s.set(this,(Q(this,ft),Q(this,ht,void 0))),this.waterColor=(Q(this,gt),Q(this,en,new H(.1,.1,.6))),this.colorBlendFactor=(Q(this,tn),Q(this,rn,.2)),this.waterColor2=(Q(this,on),Q(this,ln,new H(.1,.1,.6))),this.colorBlendFactor2=(Q(this,dn),Q(this,K,.2)),this.waveLength=(Q(this,mn),Q(this,gn,.1)),this.waveSpeed=(Q(this,_n),Q(this,tr,1)),this.waveCount=(Q(this,nr),Q(this,ir,20)),this.disableClipPlane=(Q(this,ar),Q(this,sr,!1)),this._useWorldCoordinatesForWaveDeformation=(Q(this,cr),Q(this,dr,!1)),c.set(this,(Q(this,fr),Q(this,mr,void 0))),this._renderTargets=(Q(this,gr),new me(16)),this._mesh=null,this._reflectionTransform=pt.Zero(),this._offsetMirror=pt.Zero(),this._tempPlane=new de(0,0,0,0),this._lastTime=0,this._lastDeltaTime=0,this._createRenderTargets(this.getScene(),l),this.getRenderTargetTextures=()=>(this._renderTargets.reset(),this._renderTargets.push(this._reflectionRTT),this._renderTargets.push(this._refractionRTT),this._renderTargets),this._imageProcessingConfiguration=this.getScene().imageProcessingConfiguration,this._imageProcessingConfiguration&&(this._imageProcessingObserver=this._imageProcessingConfiguration.onUpdateParameters.add(()=>{this._markAllSubMeshesAsImageProcessingDirty()}))}get refractionTexture(){return this._refractionRTT}get reflectionTexture(){return this._reflectionRTT}addToRenderList(e){this._refractionRTT&&this._refractionRTT.renderList&&this._refractionRTT.renderList.push(e),this._reflectionRTT&&this._reflectionRTT.renderList&&this._reflectionRTT.renderList.push(e)}removeFromRenderList(e){if(this._refractionRTT&&this._refractionRTT.renderList){let t=this._refractionRTT.renderList.indexOf(e);t!==-1&&this._refractionRTT.renderList.splice(t,1)}if(this._reflectionRTT&&this._reflectionRTT.renderList){let t=this._reflectionRTT.renderList.indexOf(e);t!==-1&&this._reflectionRTT.renderList.splice(t,1)}}enableRenderTargets(e){let t=+!!e;this._refractionRTT&&(this._refractionRTT.refreshRate=t),this._reflectionRTT&&(this._reflectionRTT.refreshRate=t)}getRenderList(){return this._refractionRTT?this._refractionRTT.renderList:[]}get renderTargetsEnabled(){return!(this._refractionRTT&&this._refractionRTT.refreshRate===0)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new gg;let a=n.materialDefines,s=this.getScene();if(this._isReadyForSubMesh(n))return!0;let c=s.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,s.texturesEnabled)){if(this.bumpTexture&&m.BumpTextureEnabled){if(this.bumpTexture.isReady())a._needUVs=!0,a.BUMP=!0;else return!1}m.ReflectionTextureEnabled&&(a.REFLECTION=!0)}if(dc(s,c,this,a,!!r),ai(t,s,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._areMiscDirty&&(a.FRESNELSEPARATE=this._fresnelSeparate,a.BUMPSUPERIMPOSE=this._bumpSuperimpose,a.BUMPAFFECTSREFLECTION=this._bumpAffectsReflection,a.USE_WORLD_COORDINATES=this._useWorldCoordinatesForWaveDeformation),a._needNormals=al(s,t,a,!0,this._maxSimultaneousLights,this._disableLighting),a._areImageProcessingDirty&&this._imageProcessingConfiguration){if(!this._imageProcessingConfiguration.isReady())return!1;this._imageProcessingConfiguration.prepareDefines(a),a.IS_REFLECTION_LINEAR=this.reflectionTexture!=null&&!this.reflectionTexture.gammaSpace,a.IS_REFRACTION_LINEAR=this.refractionTexture!=null&&!this.refractionTexture.gammaSpace}if(_l(t,a,!0,!0),this._mesh=t,this._waitingRenderList){for(let e=0;e<this._waitingRenderList.length;e++)this.addToRenderList(s.getNodeById(this._waitingRenderList[e]));this._waitingRenderList=null}if(a.isDirty){a.markAsProcessed(),s.resetCachedMaterial();let r=new o;a.FOG&&r.addFallback(1,`FOG`),a.LOGARITHMICDEPTH&&r.addFallback(0,`LOGARITHMICDEPTH`),ml(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t);let i=[G.PositionKind];a.NORMAL&&i.push(G.NormalKind),a.UV1&&i.push(G.UVKind),a.UV2&&i.push(G.UV2Kind),a.VERTEXCOLOR&&i.push(G.ColorKind),hl(i,t,a,r),gl(i,a);let l=a.toString(),u=`world.view.viewProjection.vEyePosition.vLightsType.vDiffuseColor.vSpecularColor.vFogInfos.vFogColor.pointSize.vNormalInfos.mBones.normalMatrix.logarithmicDepthConstant.reflectionViewProjection.windDirection.waveLength.time.windForce.cameraPosition.bumpHeight.waveHeight.waterColor.waterColor2.colorBlendFactor.colorBlendFactor2.waveSpeed.waveCount`.split(`.`),d=[`normalSampler`,`refractionSampler`,`reflectionSampler`],f=[];at&&(at.PrepareUniforms(u,a),at.PrepareSamplers(d,a)),an(u),tl({uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(s.getEngine().createEffect(`water`,{attributes:i,uniformsNames:u,uniformBuffersNames:f,samplers:d,defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this._maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},c),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=s.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(!a||!this._mesh)return;this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),ul(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.bumpTexture&&m.BumpTextureEnabled&&(this._activeEffect.setTexture(`normalSampler`,this.bumpTexture),this._activeEffect.setFloat2(`vNormalInfos`,this.bumpTexture.coordinatesIndex,this.bumpTexture.level),this._activeEffect.setMatrix(`normalMatrix`,this.bumpTexture.getTextureMatrix())),te(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&pl(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&fl(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==du.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),dl(r,t,this._activeEffect),pl(i,this._activeEffect,r),m.ReflectionTextureEnabled&&(this._activeEffect.setTexture(`refractionSampler`,this._refractionRTT),this._activeEffect.setTexture(`reflectionSampler`,this._reflectionRTT));let o=fn.Matrix[3].copyFrom(this._reflectionTransform);if(r.floatingOriginMode){let e=pc(r.floatingOriginOffset,r.getViewMatrix(),fn.Matrix[1]);uo(this._offsetMirror,e,o)}o.multiplyToRef(r.getProjectionMatrix(),o);let s=r.getEngine().getDeltaTime();s!==this._lastDeltaTime&&(this._lastDeltaTime=s,this._lastTime+=this._lastDeltaTime),this._activeEffect.setMatrix(`reflectionViewProjection`,o),this._activeEffect.setVector2(`windDirection`,this.windDirection),this._activeEffect.setFloat(`waveLength`,this.waveLength),this._activeEffect.setFloat(`time`,this._lastTime/1e5),this._activeEffect.setFloat(`windForce`,this.windForce),this._activeEffect.setFloat(`waveHeight`,this.waveHeight),this._activeEffect.setFloat(`bumpHeight`,this.bumpHeight),this._activeEffect.setColor4(`waterColor`,this.waterColor,1),this._activeEffect.setFloat(`colorBlendFactor`,this.colorBlendFactor),this._activeEffect.setColor4(`waterColor2`,this.waterColor2,1),this._activeEffect.setFloat(`colorBlendFactor2`,this.colorBlendFactor2),this._activeEffect.setFloat(`waveSpeed`,this.waveSpeed),this._activeEffect.setFloat(`waveCount`,this.waveCount),this._imageProcessingConfiguration&&!this._imageProcessingConfiguration.applyByPostProcess&&this._imageProcessingConfiguration.bind(this._activeEffect),this._afterBind(t,this._activeEffect,n)}_createRenderTargets(e,t){this._refractionRTT=new us(name+`_refraction`,{width:t.x,height:t.y},e,!1,!0),this._refractionRTT.wrapU=un.TEXTURE_MIRROR_ADDRESSMODE,this._refractionRTT.wrapV=un.TEXTURE_MIRROR_ADDRESSMODE,this._refractionRTT.ignoreCameraViewport=!0;let n=!1;this._refractionRTT.onBeforeRenderObservable.add(()=>{n=e.getBoundingBoxRenderer().enabled,e.getBoundingBoxRenderer().enabled=!1}),this._refractionRTT.onAfterRenderObservable.add(()=>{e.getBoundingBoxRenderer().enabled=n}),this._reflectionRTT=new us(name+`_reflection`,{width:t.x,height:t.y},e,!1,!0),this._reflectionRTT.wrapU=un.TEXTURE_MIRROR_ADDRESSMODE,this._reflectionRTT.wrapV=un.TEXTURE_MIRROR_ADDRESSMODE,this._reflectionRTT.ignoreCameraViewport=!0;let r,i=null,a,o=pt.Zero();this._refractionRTT.onBeforeRender=()=>{if(this._mesh&&(r=this._mesh.isVisible,this._mesh.isVisible=!1),!this.disableClipPlane){i=e.clipPlane;let t=this._mesh?this._mesh.absolutePosition.y:0;e.clipPlane=de.FromPositionAndNormal(new sn(0,t+.05,0),new sn(0,1,0))}},this._refractionRTT.onAfterRender=()=>{this._mesh&&(this._mesh.isVisible=r),this.disableClipPlane||(e.clipPlane=i)},this._reflectionRTT.onBeforeRender=()=>{if(this._mesh&&(r=this._mesh.isVisible,this._mesh.isVisible=!1),!this.disableClipPlane){i=e.clipPlane;let t=this._mesh?this._mesh.absolutePosition.y:0;e.clipPlane=de.FromPositionAndNormal(new sn(0,t-.05,0),new sn(0,-1,0)),pt.ReflectionToRef(e.clipPlane,o),this._offsetMirror.copyFrom(o),e.floatingOriginMode&&(_u(e.floatingOriginOffset,e.clipPlane,this._tempPlane),pt.ReflectionToRef(this._tempPlane,this._offsetMirror))}a=e.getViewMatrix(),o.multiplyToRef(a,this._reflectionTransform),e.setTransformMatrix(this._reflectionTransform,e.getProjectionMatrix());let t=sn.TransformCoordinates(e.activeCamera.position,o);e._mirroredCameraPosition=t,e._forcedViewPosition=t},this._reflectionRTT.onAfterRender=()=>{this._mesh&&(this._mesh.isVisible=r),e.clipPlane=i,e.setTransformMatrix(a,e.getProjectionMatrix()),e._mirroredCameraPosition=null,e._forcedViewPosition=null}}getAnimatables(){let e=[];return this.bumpTexture&&this.bumpTexture.animations&&this.bumpTexture.animations.length>0&&e.push(this.bumpTexture),this._reflectionRTT&&this._reflectionRTT.animations&&this._reflectionRTT.animations.length>0&&e.push(this._reflectionRTT),this._refractionRTT&&this._refractionRTT.animations&&this._refractionRTT.animations.length>0&&e.push(this._refractionRTT),e}getActiveTextures(){let e=super.getActiveTextures();return this._bumpTexture&&e.push(this._bumpTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this._bumpTexture===e)}dispose(e){this.bumpTexture&&this.bumpTexture.dispose();let t=this.getScene().customRenderTargets.indexOf(this._refractionRTT);t!=-1&&this.getScene().customRenderTargets.splice(t,1),(t=this.getScene().customRenderTargets.indexOf(this._reflectionRTT))!=-1&&this.getScene().customRenderTargets.splice(t,1),this._reflectionRTT&&this._reflectionRTT.dispose(),this._refractionRTT&&this._refractionRTT.dispose(),this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),super.dispose(e)}clone(t){return id.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();if(e.customType=`BABYLON.WaterMaterial`,e.renderList=[],this._refractionRTT&&this._refractionRTT.renderList)for(let t=0;t<this._refractionRTT.renderList.length;t++)e.renderList.push(this._refractionRTT.renderList[t].id);return e}getClassName(){return`WaterMaterial`}static Parse(t,n,r){let i=id.Parse(()=>new e(t.name,n),t,n,r);return i._waitingRenderList=t.renderList,i}static CreateDefaultMesh(e,t){return cc(e,{width:512,height:512,subdivisions:32,updatable:!1},t)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,s=new WeakMap,c=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;u=[Y(`bumpTexture`)],h=[J(`_markAllSubMeshesAsTexturesDirty`)],v=[hd()],x=[hd()],S=[X()],T=[X(`disableLighting`)],O=[J(`_markAllSubMeshesAsLightsDirty`)],A=[X(`maxSimultaneousLights`)],N=[J(`_markAllSubMeshesAsLightsDirty`)],F=[X()],L=[_d()],z=[X()],fe=[X()],he=[X(`bumpSuperimpose`)],tt=[J(`_markAllSubMeshesAsMiscDirty`)],it=[X(`fresnelSeparate`)],ct=[J(`_markAllSubMeshesAsMiscDirty`)],ut=[X(`bumpAffectsReflection`)],mt=[J(`_markAllSubMeshesAsMiscDirty`)],_t=[hd()],nn=[X()],cn=[hd()],pn=[X()],hn=[X()],er=[X()],rr=[X()],or=[X()],ur=[X(`useWorldCoordinatesForWaveDeformation`)],q=[J(`_markAllSubMeshesAsMiscDirty`)],f(e,null,h,{kind:`accessor`,name:`bumpTexture`,static:!1,private:!1,access:{has:e=>`bumpTexture`in e,get:e=>e.bumpTexture,set:(e,t)=>{e.bumpTexture=t}},metadata:t},g,_),f(e,null,O,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},k,ae),f(e,null,N,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},P,oe),f(e,null,tt,{kind:`accessor`,name:`bumpSuperimpose`,static:!1,private:!1,access:{has:e=>`bumpSuperimpose`in e,get:e=>e.bumpSuperimpose,set:(e,t)=>{e.bumpSuperimpose=t}},metadata:t},nt,rt),f(e,null,ct,{kind:`accessor`,name:`fresnelSeparate`,static:!1,private:!1,access:{has:e=>`fresnelSeparate`in e,get:e=>e.fresnelSeparate,set:(e,t)=>{e.fresnelSeparate=t}},metadata:t},lt,U),f(e,null,mt,{kind:`accessor`,name:`bumpAffectsReflection`,static:!1,private:!1,access:{has:e=>`bumpAffectsReflection`in e,get:e=>e.bumpAffectsReflection,set:(e,t)=>{e.bumpAffectsReflection=t}},metadata:t},ht,gt),f(e,null,q,{kind:`accessor`,name:`useWorldCoordinatesForWaveDeformation`,static:!1,private:!1,access:{has:e=>`useWorldCoordinatesForWaveDeformation`in e,get:e=>e.useWorldCoordinatesForWaveDeformation,set:(e,t)=>{e.useWorldCoordinatesForWaveDeformation=t}},metadata:t},mr,gr),f(null,null,u,{kind:`field`,name:`_bumpTexture`,static:!1,private:!1,access:{has:e=>`_bumpTexture`in e,get:e=>e._bumpTexture,set:(e,t)=>{e._bumpTexture=t}},metadata:t},d,p),f(null,null,v,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},ee,b),f(null,null,x,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},ne,re),f(null,null,S,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},C,w),f(null,null,T,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},E,D),f(null,null,A,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},j,M),f(null,null,F,{kind:`field`,name:`windForce`,static:!1,private:!1,access:{has:e=>`windForce`in e,get:e=>e.windForce,set:(e,t)=>{e.windForce=t}},metadata:t},I,se),f(null,null,L,{kind:`field`,name:`windDirection`,static:!1,private:!1,access:{has:e=>`windDirection`in e,get:e=>e.windDirection,set:(e,t)=>{e.windDirection=t}},metadata:t},ce,R),f(null,null,z,{kind:`field`,name:`waveHeight`,static:!1,private:!1,access:{has:e=>`waveHeight`in e,get:e=>e.waveHeight,set:(e,t)=>{e.waveHeight=t}},metadata:t},B,le),f(null,null,fe,{kind:`field`,name:`bumpHeight`,static:!1,private:!1,access:{has:e=>`bumpHeight`in e,get:e=>e.bumpHeight,set:(e,t)=>{e.bumpHeight=t}},metadata:t},pe,V),f(null,null,he,{kind:`field`,name:`_bumpSuperimpose`,static:!1,private:!1,access:{has:e=>`_bumpSuperimpose`in e,get:e=>e._bumpSuperimpose,set:(e,t)=>{e._bumpSuperimpose=t}},metadata:t},ge,_e),f(null,null,it,{kind:`field`,name:`_fresnelSeparate`,static:!1,private:!1,access:{has:e=>`_fresnelSeparate`in e,get:e=>e._fresnelSeparate,set:(e,t)=>{e._fresnelSeparate=t}},metadata:t},ot,st),f(null,null,ut,{kind:`field`,name:`_bumpAffectsReflection`,static:!1,private:!1,access:{has:e=>`_bumpAffectsReflection`in e,get:e=>e._bumpAffectsReflection,set:(e,t)=>{e._bumpAffectsReflection=t}},metadata:t},dt,ft),f(null,null,_t,{kind:`field`,name:`waterColor`,static:!1,private:!1,access:{has:e=>`waterColor`in e,get:e=>e.waterColor,set:(e,t)=>{e.waterColor=t}},metadata:t},en,tn),f(null,null,nn,{kind:`field`,name:`colorBlendFactor`,static:!1,private:!1,access:{has:e=>`colorBlendFactor`in e,get:e=>e.colorBlendFactor,set:(e,t)=>{e.colorBlendFactor=t}},metadata:t},rn,on),f(null,null,cn,{kind:`field`,name:`waterColor2`,static:!1,private:!1,access:{has:e=>`waterColor2`in e,get:e=>e.waterColor2,set:(e,t)=>{e.waterColor2=t}},metadata:t},ln,dn),f(null,null,pn,{kind:`field`,name:`colorBlendFactor2`,static:!1,private:!1,access:{has:e=>`colorBlendFactor2`in e,get:e=>e.colorBlendFactor2,set:(e,t)=>{e.colorBlendFactor2=t}},metadata:t},K,mn),f(null,null,hn,{kind:`field`,name:`waveLength`,static:!1,private:!1,access:{has:e=>`waveLength`in e,get:e=>e.waveLength,set:(e,t)=>{e.waveLength=t}},metadata:t},gn,_n),f(null,null,er,{kind:`field`,name:`waveSpeed`,static:!1,private:!1,access:{has:e=>`waveSpeed`in e,get:e=>e.waveSpeed,set:(e,t)=>{e.waveSpeed=t}},metadata:t},tr,nr),f(null,null,rr,{kind:`field`,name:`waveCount`,static:!1,private:!1,access:{has:e=>`waveCount`in e,get:e=>e.waveCount,set:(e,t)=>{e.waveCount=t}},metadata:t},ir,ar),f(null,null,or,{kind:`field`,name:`disableClipPlane`,static:!1,private:!1,access:{has:e=>`disableClipPlane`in e,get:e=>e.disableClipPlane,set:(e,t)=>{e.disableClipPlane=t}},metadata:t},sr,cr),f(null,null,ur,{kind:`field`,name:`_useWorldCoordinatesForWaveDeformation`,static:!1,private:!1,access:{has:e=>`_useWorldCoordinatesForWaveDeformation`in e,get:e=>e._useWorldCoordinatesForWaveDeformation,set:(e,t)=>{e._useWorldCoordinatesForWaveDeformation=t}},metadata:t},dr,fr),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new ta(()=>[y(()=>Promise.resolve().then(()=>ib),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>_6),void 0,import.meta.url)],()=>[y(()=>Promise.resolve().then(()=>mb),void 0,import.meta.url),y(()=>Promise.resolve().then(()=>lb),void 0,import.meta.url)]),e})();I(`BABYLON.WaterMaterial`,_g);var e_=e({GridMaterial:()=>_h,SkyMaterial:()=>dg}),t_=e({lavaPixelShader:()=>a_});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var n_=`lavaPixelShader`,r_=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;uniform float time;uniform float speed;uniform float movingSpeed;uniform vec3 fogColor;uniform sampler2D noiseTexture;uniform float fogDensity;varying float noise;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0]
#include<__decl__lightFragment>[1]
#include<__decl__lightFragment>[2]
#include<__decl__lightFragment>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
float random( vec3 scale,float seed ){return fract( sin( dot( gl_FragCoord.xyz+seed,scale ) )*43758.5453+seed ) ;}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef DIFFUSE
vec4 noiseTex=texture2D( noiseTexture,vDiffuseUV );vec2 T1=vDiffuseUV+vec2( 1.5,-1.5 )*time *0.02;vec2 T2=vDiffuseUV+vec2( -0.5,2.0 )*time*0.01*speed;T1.x+=noiseTex.x*2.0;T1.y+=noiseTex.y*2.0;T2.x-=noiseTex.y*0.2+time*0.001*movingSpeed;T2.y+=noiseTex.z*0.2+time*0.002*movingSpeed;float p=texture2D( noiseTexture,T1*3.0 ).a;vec4 lavaColor=texture2D( diffuseSampler,T2*4.0);vec4 temp=lavaColor*( vec4( p,p,p,p )*2. )+( lavaColor*lavaColor-0.1 );baseColor=temp;float depth=gl_FragCoord.z*4.0;const float LOG2=1.442695;float fogFactor=exp2(-fogDensity*fogDensity*depth*depth*LOG2 );fogFactor=1.0-clamp( fogFactor,0.0,1.0 );baseColor=mix( baseColor,vec4( fogColor,baseColor.w ),fogFactor );diffuseColor=baseColor.rgb;
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vDiffuseInfos.y;
#endif
#ifdef VERTEXCOLOR
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef UNLIT
vec3 diffuseBase=vec3(1.,1.,1.);
#else
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0]
#include<lightFragment>[1]
#include<lightFragment>[2]
#include<lightFragment>[3]
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[n_]||(q.ShadersStore[n_]=r_);var i_=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of i_)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var a_={name:n_,shader:r_},o_=e({lavaVertexShader:()=>u_});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),lr(),rs(),ot(),eo();var s_=`lavaVertexShader`,c_=`precision highp float;uniform float time;uniform float lowFrequencySpeed;varying float noise;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
/* NOISE FUNCTIONS */
vec3 mod289(vec3 x)
{return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x)
{return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x)
{return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r)
{return 1.79284291400159-0.85373472095314*r;}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
float pnoise(vec3 P,vec3 rep)
{vec3 Pi0=mod(floor(P),rep); 
vec3 Pi1=mod(Pi0+vec3(1.0),rep); 
Pi0=mod289(Pi0);Pi1=mod289(Pi1);vec3 Pf0=fract(P); 
vec3 Pf1=Pf0-vec3(1.0); 
vec4 ix=vec4(Pi0.x,Pi1.x,Pi0.x,Pi1.x);vec4 iy=vec4(Pi0.yy,Pi1.yy);vec4 iz0=Pi0.zzzz;vec4 iz1=Pi1.zzzz;vec4 ixy=permute(permute(ix)+iy);vec4 ixy0=permute(ixy+iz0);vec4 ixy1=permute(ixy+iz1);vec4 gx0=ixy0*(1.0/7.0);vec4 gy0=fract(floor(gx0)*(1.0/7.0))-0.5;gx0=fract(gx0);vec4 gz0=vec4(0.5)-abs(gx0)-abs(gy0);vec4 sz0=step(gz0,vec4(0.0));gx0-=sz0*(step(0.0,gx0)-0.5);gy0-=sz0*(step(0.0,gy0)-0.5);vec4 gx1=ixy1*(1.0/7.0);vec4 gy1=fract(floor(gx1)*(1.0/7.0))-0.5;gx1=fract(gx1);vec4 gz1=vec4(0.5)-abs(gx1)-abs(gy1);vec4 sz1=step(gz1,vec4(0.0));gx1-=sz1*(step(0.0,gx1)-0.5);gy1-=sz1*(step(0.0,gy1)-0.5);vec3 g000=vec3(gx0.x,gy0.x,gz0.x);vec3 g100=vec3(gx0.y,gy0.y,gz0.y);vec3 g010=vec3(gx0.z,gy0.z,gz0.z);vec3 g110=vec3(gx0.w,gy0.w,gz0.w);vec3 g001=vec3(gx1.x,gy1.x,gz1.x);vec3 g101=vec3(gx1.y,gy1.y,gz1.y);vec3 g011=vec3(gx1.z,gy1.z,gz1.z);vec3 g111=vec3(gx1.w,gy1.w,gz1.w);vec4 norm0=taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));g000*=norm0.x;g010*=norm0.y;g100*=norm0.z;g110*=norm0.w;vec4 norm1=taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));g001*=norm1.x;g011*=norm1.y;g101*=norm1.z;g111*=norm1.w;float n000=dot(g000,Pf0);float n100=dot(g100,vec3(Pf1.x,Pf0.yz));float n010=dot(g010,vec3(Pf0.x,Pf1.y,Pf0.z));float n110=dot(g110,vec3(Pf1.xy,Pf0.z));float n001=dot(g001,vec3(Pf0.xy,Pf1.z));float n101=dot(g101,vec3(Pf1.x,Pf0.y,Pf1.z));float n011=dot(g011,vec3(Pf0.x,Pf1.yz));float n111=dot(g111,Pf1);vec3 fade_xyz=fade(Pf0);vec4 n_z=mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fade_xyz.z);vec2 n_yz=mix(n_z.xy,n_z.zw,fade_xyz.y);float n_xyz=mix(n_yz.x,n_yz.y,fade_xyz.x);return 2.2*n_xyz;}
/* END FUNCTION */
float turbulence( vec3 p ) {float w=100.0;float t=-.5;for (float f=1.0 ; f<=10.0 ; f++ ){float power=pow( 2.0,f );t+=abs( pnoise( vec3( power*p ),vec3( 10.0,10.0,10.0 ) )/power );}
return t;}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
#ifdef NORMAL
noise=10.0* -.10*turbulence( .5*normal+time*1.15 );float b=lowFrequencySpeed*5.0*pnoise( 0.05*position +vec3(time*1.025),vec3( 100.0 ) );float displacement=- 1.5*noise+b;vec3 newPosition=position+normal*displacement;gl_Position=viewProjection*finalWorld*vec4( newPosition,1.0 );vec4 worldPos=finalWorld*vec4(newPosition,1.0);vPositionW=vec3(worldPos);vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#include<logDepthVertex>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}`;q.ShadersStore[s_]||(q.ShadersStore[s_]=c_);var l_=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,li,ec,S,ni];for(let e of l_)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var u_={name:s_,shader:c_},d_=e({lavaPixelShaderWGSL:()=>h_});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var f_=`lavaPixelShader`,p_=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;uniform time: f32;uniform speed: f32;uniform movingSpeed: f32;uniform fogColor: vec3f;var noiseTextureSampler: sampler;var noiseTexture: texture_2d<f32>;uniform fogDensity: f32;varying noise: f32;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0]
#include<lightUboDeclaration>[1]
#include<lightUboDeclaration>[2]
#include<lightUboDeclaration>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
fn random(scale: vec3f,seed: f32)->f32 {return fract(sin(dot(fragmentInputs.position.xyz+seed,scale))*43758.5453+seed);}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef DIFFUSE
var noiseTex: vec4f=textureSample(noiseTexture,noiseTextureSampler,fragmentInputs.vDiffuseUV);var T1: vec2f=fragmentInputs.vDiffuseUV+ vec2f(1.5,-1.5)*uniforms.time*0.02;var T2: vec2f=fragmentInputs.vDiffuseUV+ vec2f(-0.5,2.0)*uniforms.time*0.01*uniforms.speed;T1=vec2f(T1.x+noiseTex.x*2.0,T1.y+noiseTex.y*2.0);T2=vec2f(T2.x-noiseTex.y*0.2-uniforms.time*0.001*uniforms.movingSpeed,T2.y+noiseTex.z*0.2+uniforms.time*0.002*uniforms.movingSpeed);var p: f32=textureSample(noiseTexture,noiseTextureSampler,T1*3.0).a;var lavaColor: vec4f=textureSample(diffuseSampler,diffuseSamplerSampler,T2*4.0);var temp: vec4f=lavaColor*( vec4f(p,p,p,p)*2.)+(lavaColor*lavaColor-0.1);baseColor=temp;var depth: f32=fragmentInputs.position.z*4.0;let LOG2: f32=1.442695;var fogFactor: f32=exp2(-uniforms.fogDensity*uniforms.fogDensity*depth*depth*LOG2);fogFactor=1.0-clamp(fogFactor,0.0,1.0);baseColor=mix(baseColor, vec4f(uniforms.fogColor,baseColor.w), vec4f(fogFactor));diffuseColor=baseColor.rgb;
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef UNLIT
var diffuseBase: vec3f= vec3f(1.,1.,1.);
#else
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0]
#include<lightFragment>[1]
#include<lightFragment>[2]
#include<lightFragment>[3]
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;var color: vec4f= vec4f(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[f_]||(q.ShadersStoreWGSL[f_]=p_);var m_=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of m_)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var h_={name:f_,shader:p_},g_=e({lavaVertexShaderWGSL:()=>n1});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),ac(),M(),nt(),st();var __=`lavaVertexShader`,e1=`uniform time: f32;uniform lowFrequencySpeed: f32;varying noise: f32;attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;uniform diffuseMatrix: mat4x4f;uniform vDiffuseInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
/* NOISE FUNCTIONS */
fn mod289v3(x: vec3f)->vec3f
{return x-floor(x*(1.0/289.0))*289.0;}
fn mod289v4(x: vec4f)->vec4f
{return x-floor(x*(1.0/289.0))*289.0;}
fn permute(x: vec4f)->vec4f
{return mod289v4(((x*34.0)+1.0)*x);}
fn taylorInvSqrt(r: vec4f)->vec4f
{return vec4f(1.79284291400159)-0.85373472095314*r;}
fn fade(t: vec3f)->vec3f {return t*t*t*(t*(t*6.0-15.0)+10.0);}
fn pnoise(P: vec3f,rep: vec3f)->f32
{var Pi0: vec3f=(P-rep*floor(P/rep)); 
Pi0=floor(Pi0);var Pi1: vec3f=Pi0+ vec3f(1.0);Pi1=Pi1-rep*floor(Pi1/rep);Pi0=mod289v3(Pi0);Pi1=mod289v3(Pi1);var Pf0: vec3f=fract(P);var Pf1: vec3f=Pf0- vec3f(1.0);var ix: vec4f= vec4f(Pi0.x,Pi1.x,Pi0.x,Pi1.x);var iy: vec4f= vec4f(Pi0.y,Pi0.y,Pi1.y,Pi1.y);var iz0: vec4f= vec4f(Pi0.z);var iz1: vec4f= vec4f(Pi1.z);var ixy: vec4f=permute(permute(ix)+iy);var ixy0: vec4f=permute(ixy+iz0);var ixy1: vec4f=permute(ixy+iz1);var gx0: vec4f=ixy0*(1.0/7.0);var gy0: vec4f=fract(floor(gx0)*(1.0/7.0))-0.5;gx0=fract(gx0);var gz0: vec4f= vec4f(0.5)-abs(gx0)-abs(gy0);var sz0: vec4f=step(gz0, vec4f(0.0));gx0=gx0-sz0*(step( vec4f(0.0),gx0)-0.5);gy0=gy0-sz0*(step( vec4f(0.0),gy0)-0.5);var gx1: vec4f=ixy1*(1.0/7.0);var gy1: vec4f=fract(floor(gx1)*(1.0/7.0))-0.5;gx1=fract(gx1);var gz1: vec4f= vec4f(0.5)-abs(gx1)-abs(gy1);var sz1: vec4f=step(gz1, vec4f(0.0));gx1=gx1-sz1*(step( vec4f(0.0),gx1)-0.5);gy1=gy1-sz1*(step( vec4f(0.0),gy1)-0.5);var g000: vec3f= vec3f(gx0.x,gy0.x,gz0.x);var g100: vec3f= vec3f(gx0.y,gy0.y,gz0.y);var g010: vec3f= vec3f(gx0.z,gy0.z,gz0.z);var g110: vec3f= vec3f(gx0.w,gy0.w,gz0.w);var g001: vec3f= vec3f(gx1.x,gy1.x,gz1.x);var g101: vec3f= vec3f(gx1.y,gy1.y,gz1.y);var g011: vec3f= vec3f(gx1.z,gy1.z,gz1.z);var g111: vec3f= vec3f(gx1.w,gy1.w,gz1.w);var norm0: vec4f=taylorInvSqrt( vec4f(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));g000=g000*norm0.x;g010=g010*norm0.y;g100=g100*norm0.z;g110=g110*norm0.w;var norm1: vec4f=taylorInvSqrt( vec4f(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));g001=g001*norm1.x;g011=g011*norm1.y;g101=g101*norm1.z;g111=g111*norm1.w;var n000: f32=dot(g000,Pf0);var n100: f32=dot(g100, vec3f(Pf1.x,Pf0.yz));var n010: f32=dot(g010, vec3f(Pf0.x,Pf1.y,Pf0.z));var n110: f32=dot(g110, vec3f(Pf1.xy,Pf0.z));var n001: f32=dot(g001, vec3f(Pf0.xy,Pf1.z));var n101: f32=dot(g101, vec3f(Pf1.x,Pf0.y,Pf1.z));var n011: f32=dot(g011, vec3f(Pf0.x,Pf1.yz));var n111: f32=dot(g111,Pf1);var fade_xyz: vec3f=fade(Pf0);var n_z: vec4f=mix( vec4f(n000,n100,n010,n110), vec4f(n001,n101,n011,n111), vec4f(fade_xyz.z));var n_yz: vec2f=mix(n_z.xy,n_z.zw, vec2f(fade_xyz.y));var n_xyz: f32=mix(n_yz.x,n_yz.y,fade_xyz.x);return 2.2*n_xyz;}
/* END FUNCTION */
fn turbulence(p: vec3f)->f32 {var w: f32=100.0;var t: f32=-.5;for (var f: f32=1.0; f<=10.0; f=f+1.0){var power: f32=pow(2.0,f);t=t+abs(pnoise( vec3f(power*p), vec3f(10.0,10.0,10.0))/power);}
return t;}
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
#ifdef NORMAL
vertexOutputs.noise=10.0*-.10*turbulence(.5*vertexInputs.normal+uniforms.time*1.15);var b: f32=uniforms.lowFrequencySpeed*5.0*pnoise(0.05*vertexInputs.position+ vec3f(uniforms.time*1.025), vec3f(100.0));var displacement: f32=-1.5*vertexOutputs.noise+b;var newPosition: vec3f=vertexInputs.position+vertexInputs.normal*displacement;vertexOutputs.position=uniforms.viewProjection*finalWorld* vec4f(newPosition,1.0);var worldPos: vec4f=finalWorld* vec4f(newPosition,1.0);vertexOutputs.vPositionW= worldPos.xyz;vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vDiffuseInfos.x==0.)
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[__]||(q.ShadersStoreWGSL[__]=e1);var t1=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,ht,le,so,C];for(let e of t1)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var n1={name:__,shader:e1},r1=e({mixPixelShader:()=>s1});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var i1=`mixPixelShader`,a1=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
#ifdef SPECULARTERM
uniform vec4 vSpecularColor;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vec2 vTextureUV;uniform sampler2D mixMap1Sampler;uniform vec2 vTextureInfos;
#ifdef MIXMAP2
uniform sampler2D mixMap2Sampler;
#endif
uniform sampler2D diffuse1Sampler;uniform sampler2D diffuse2Sampler;uniform sampler2D diffuse3Sampler;uniform sampler2D diffuse4Sampler;uniform vec2 diffuse1Infos;uniform vec2 diffuse2Infos;uniform vec2 diffuse3Infos;uniform vec2 diffuse4Infos;
#ifdef MIXMAP2
uniform sampler2D diffuse5Sampler;uniform sampler2D diffuse6Sampler;uniform sampler2D diffuse7Sampler;uniform sampler2D diffuse8Sampler;uniform vec2 diffuse5Infos;uniform vec2 diffuse6Infos;uniform vec2 diffuse7Infos;uniform vec2 diffuse8Infos;
#endif
#endif
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 finalMixColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;
#ifdef MIXMAP2
vec4 mixColor2=vec4(1.,1.,1.,1.);
#endif
#ifdef SPECULARTERM
float glossiness=vSpecularColor.a;vec3 specularColor=vSpecularColor.rgb;
#else
float glossiness=0.;
#endif
float alpha=vDiffuseColor.a;
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef DIFFUSE
vec4 mixColor=texture2D(mixMap1Sampler,vTextureUV);
#include<depthPrePass>
mixColor.rgb*=vTextureInfos.y;vec4 diffuse1Color=texture2D(diffuse1Sampler,vTextureUV*diffuse1Infos);vec4 diffuse2Color=texture2D(diffuse2Sampler,vTextureUV*diffuse2Infos);vec4 diffuse3Color=texture2D(diffuse3Sampler,vTextureUV*diffuse3Infos);vec4 diffuse4Color=texture2D(diffuse4Sampler,vTextureUV*diffuse4Infos);diffuse1Color.rgb*=mixColor.r;diffuse2Color.rgb=mix(diffuse1Color.rgb,diffuse2Color.rgb,mixColor.g);diffuse3Color.rgb=mix(diffuse2Color.rgb,diffuse3Color.rgb,mixColor.b);finalMixColor.rgb=mix(diffuse3Color.rgb,diffuse4Color.rgb,1.0-mixColor.a);
#ifdef MIXMAP2
mixColor=texture2D(mixMap2Sampler,vTextureUV);mixColor.rgb*=vTextureInfos.y;vec4 diffuse5Color=texture2D(diffuse5Sampler,vTextureUV*diffuse5Infos);vec4 diffuse6Color=texture2D(diffuse6Sampler,vTextureUV*diffuse6Infos);vec4 diffuse7Color=texture2D(diffuse7Sampler,vTextureUV*diffuse7Infos);vec4 diffuse8Color=texture2D(diffuse8Sampler,vTextureUV*diffuse8Infos);diffuse5Color.rgb=mix(finalMixColor.rgb,diffuse5Color.rgb,mixColor.r);diffuse6Color.rgb=mix(diffuse5Color.rgb,diffuse6Color.rgb,mixColor.g);diffuse7Color.rgb=mix(diffuse6Color.rgb,diffuse7Color.rgb,mixColor.b);finalMixColor.rgb=mix(diffuse7Color.rgb,diffuse8Color.rgb,1.0-mixColor.a);
#endif
#endif
#ifdef VERTEXCOLOR
finalMixColor.rgb*=vColor.rgb;
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase*specularColor;
#else
vec3 finalSpecular=vec3(0.0);
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor*finalMixColor.rgb,0.0,1.0);vec4 color=vec4(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[i1]||(q.ShadersStore[i1]=a1);var o1=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of o1)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var s1={name:i1,shader:a1},c1=e({mixVertexShader:()=>f1});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),lr(),rs(),ot(),eo();var l1=`mixVertexShader`,u1=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vTextureUV;uniform mat4 textureMatrix;uniform vec2 vTextureInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vTextureInfos.x==0.)
{vTextureUV=vec2(textureMatrix*vec4(uv,1.0,0.0));}
else
{vTextureUV=vec2(textureMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[l1]||(q.ShadersStore[l1]=u1);var d1=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,li,ec,S,ni];for(let e of d1)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var f1={name:l1,shader:u1},p1=e({mixPixelShaderWGSL:()=>_1});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var m1=`mixPixelShader`,h1=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
#ifdef SPECULARTERM
uniform vSpecularColor: vec4f;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vTextureUV: vec2f;var mixMap1SamplerSampler: sampler;var mixMap1Sampler: texture_2d<f32>;uniform vTextureInfos: vec2f;
#ifdef MIXMAP2
var mixMap2SamplerSampler: sampler;var mixMap2Sampler: texture_2d<f32>;
#endif
var diffuse1SamplerSampler: sampler;var diffuse1Sampler: texture_2d<f32>;var diffuse2SamplerSampler: sampler;var diffuse2Sampler: texture_2d<f32>;var diffuse3SamplerSampler: sampler;var diffuse3Sampler: texture_2d<f32>;var diffuse4SamplerSampler: sampler;var diffuse4Sampler: texture_2d<f32>;uniform diffuse1Infos: vec2f;uniform diffuse2Infos: vec2f;uniform diffuse3Infos: vec2f;uniform diffuse4Infos: vec2f;
#ifdef MIXMAP2
var diffuse5SamplerSampler: sampler;var diffuse5Sampler: texture_2d<f32>;var diffuse6SamplerSampler: sampler;var diffuse6Sampler: texture_2d<f32>;var diffuse7SamplerSampler: sampler;var diffuse7Sampler: texture_2d<f32>;var diffuse8SamplerSampler: sampler;var diffuse8Sampler: texture_2d<f32>;uniform diffuse5Infos: vec2f;uniform diffuse6Infos: vec2f;uniform diffuse7Infos: vec2f;uniform diffuse8Infos: vec2f;
#endif
#endif
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var finalMixColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;
#ifdef MIXMAP2
var mixColor2: vec4f= vec4f(1.,1.,1.,1.);
#endif
#ifdef SPECULARTERM
var glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;
#else
var glossiness: f32=0.;
#endif
var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef DIFFUSE
var mixColor: vec4f=textureSample(mixMap1Sampler,mixMap1SamplerSampler,fragmentInputs.vTextureUV);
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
mixColor=vec4f(mixColor.rgb*uniforms.vTextureInfos.y,mixColor.a);var diffuse1Color: vec4f=textureSample(diffuse1Sampler,diffuse1SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse1Infos);var diffuse2Color: vec4f=textureSample(diffuse2Sampler,diffuse2SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse2Infos);var diffuse3Color: vec4f=textureSample(diffuse3Sampler,diffuse3SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse3Infos);var diffuse4Color: vec4f=textureSample(diffuse4Sampler,diffuse4SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse4Infos);diffuse1Color=vec4f(diffuse1Color.rgb*mixColor.r,diffuse1Color.a);diffuse2Color=vec4f(mix(diffuse1Color.rgb,diffuse2Color.rgb,vec3f(mixColor.g)),diffuse2Color.a);diffuse3Color=vec4f(mix(diffuse2Color.rgb,diffuse3Color.rgb,vec3f(mixColor.b)),diffuse3Color.a);finalMixColor=vec4f(mix(diffuse3Color.rgb,diffuse4Color.rgb,vec3f(1.0-mixColor.a)),finalMixColor.a);
#ifdef MIXMAP2
mixColor=textureSample(mixMap2Sampler,mixMap2SamplerSampler,fragmentInputs.vTextureUV);mixColor=vec4f(mixColor.rgb*uniforms.vTextureInfos.y,mixColor.a);var diffuse5Color: vec4f=textureSample(diffuse5Sampler,diffuse5SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse5Infos);var diffuse6Color: vec4f=textureSample(diffuse6Sampler,diffuse6SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse6Infos);var diffuse7Color: vec4f=textureSample(diffuse7Sampler,diffuse7SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse7Infos);var diffuse8Color: vec4f=textureSample(diffuse8Sampler,diffuse8SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse8Infos);diffuse5Color=vec4f(mix(finalMixColor.rgb,diffuse5Color.rgb,vec3f(mixColor.r)),diffuse5Color.a);diffuse6Color=vec4f(mix(diffuse5Color.rgb,diffuse6Color.rgb,vec3f(mixColor.g)),diffuse6Color.a);diffuse7Color=vec4f(mix(diffuse6Color.rgb,diffuse7Color.rgb,vec3f(mixColor.b)),diffuse7Color.a);finalMixColor=vec4f(mix(diffuse7Color.rgb,diffuse8Color.rgb,vec3f(1.0-mixColor.a)),finalMixColor.a);
#endif
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef VERTEXCOLOR
finalMixColor=vec4f(finalMixColor.rgb*fragmentInputs.vColor.rgb,finalMixColor.a);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var specularBase: vec3f= vec3f(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#ifdef SPECULARTERM
var finalSpecular: vec3f=specularBase*specularColor;
#else
var finalSpecular: vec3f= vec3f(0.0);
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor*finalMixColor.rgb,vec3f(0.0),vec3f(1.0));var color: vec4f= vec4f(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[m1]||(q.ShadersStoreWGSL[m1]=h1);var g1=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of g1)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var _1={name:m1,shader:h1},e0=e({mixVertexShaderWGSL:()=>i0});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),ac(),M(),nt(),st();var t0=`mixVertexShader`,n0=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vTextureUV: vec2f;uniform textureMatrix: mat4x4f;uniform vTextureInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vTextureInfos.x==0.)
{vertexOutputs.vTextureUV=(uniforms.textureMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vTextureUV=(uniforms.textureMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[t0]||(q.ShadersStoreWGSL[t0]=n0);var r0=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,ht,le,so,C];for(let e of r0)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var i0={name:t0,shader:n0},a0=e({normalPixelShader:()=>l0});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var o0=`normalPixelShader`,s0=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef LIGHTING
#include<helperFunctions>
#include<__decl__lightFragment>[0]
#include<__decl__lightFragment>[1]
#include<__decl__lightFragment>[2]
#include<__decl__lightFragment>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#endif
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=texture2D(diffuseSampler,vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vDiffuseInfos.y;
#endif
#ifdef NORMAL
baseColor=mix(baseColor,vec4(vNormalW,1.0),0.5);
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef LIGHTING
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0]
#include<lightFragment>[1]
#include<lightFragment>[2]
#include<lightFragment>[3]
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;
#else
vec3 finalDiffuse= baseColor.rgb;
#endif
vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[o0]||(q.ShadersStore[o0]=s0);var c0=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of c0)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var l0={name:o0,shader:s0},u0=e({normalVertexShader:()=>m0});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs();var d0=`normalVertexShader`,f0=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[d0]||(q.ShadersStore[d0]=f0);var p0=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,ni,li,ec];for(let e of p0)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var m0={name:d0,shader:f0},h0=e({normalPixelShaderWGSL:()=>tv});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var g0=`normalPixelShader`,_0=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef LIGHTING
#include<helperFunctions>
#include<lightUboDeclaration>[0]
#include<lightUboDeclaration>[1]
#include<lightUboDeclaration>[2]
#include<lightUboDeclaration>[3]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#endif
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=textureSample(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#ifdef NORMAL
baseColor=mix(baseColor, vec4f(fragmentInputs.vNormalW,1.0),0.5);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef LIGHTING
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0]
#include<lightFragment>[1]
#include<lightFragment>[2]
#include<lightFragment>[3]
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;
#else
var finalDiffuse: vec3f= baseColor.rgb;
#endif
var color: vec4f= vec4f(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[g0]||(q.ShadersStoreWGSL[g0]=_0);var ev=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of ev)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var tv={name:g0,shader:_0},nv=e({normalVertexShaderWGSL:()=>ov});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M();var rv=`normalVertexShader`,iv=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;uniform diffuseMatrix: mat4x4f;uniform vDiffuseInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vDiffuseInfos.x==0.)
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[rv]||(q.ShadersStoreWGSL[rv]=iv);var av=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le];for(let e of av)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var ov={name:rv,shader:iv},sv=e({shadowOnlyPixelShader:()=>dv});Z(),ir(),oi(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),u(),mt(),z(),cr();var cv=`shadowOnlyPixelShader`,lv=`precision highp float;
#include<__decl__sceneFragment>
uniform float alpha;uniform vec3 shadowColor;
#define ADDITIONAL_FRAGMENT_DECLARATION
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
vec4 color=vec4(shadowColor,(1.0-clamp(shadow,0.,1.))*alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[cv]||(q.ShadersStore[cv]=lv);var uv=[fr,si,po,nc,n,ur,or,_t,to,hn,ii,pn,ll,A,tr];for(let e of uv)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var dv={name:cv,shader:lv},fv=e({shadowOnlyVertexShader:()=>gv});Z(),hs(),ps(),is(),ui(),oi(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs();var pv=`shadowOnlyVertexShader`,mv=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<__decl__sceneVertex>
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[pv]||(q.ShadersStore[pv]=mv);var hv=[ms,fs,as,di,si,os,to,ia,nc,n,r,rr,F,L,ni,li,ec];for(let e of hv)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var gv={name:pv,shader:mv},_v=e({shadowOnlyPixelShaderWGSL:()=>ry});Z(),ma(),rl(),c(),it(),x(),il(),d(),h(),mr(),fc(),la(),hr();var ey=`shadowOnlyPixelShader`,ty=`#include<sceneUboDeclaration>
uniform alpha: f32;uniform shadowColor: vec3f;
#define ADDITIONAL_UBO_DECLARATION
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
var color: vec4f= vec4f(uniforms.shadowColor,(1.0-clamp(shadow,0.,1.))*uniforms.alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStoreWGSL[ey]||(q.ShadersStoreWGSL[ey]=ty);var ny=[ha,ci,ao,lo,v,uc,K,tn,gi,ol,_r,go];for(let e of ny)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var ry={name:ey,shader:ty},iy=e({shadowOnlyVertexShaderWGSL:()=>cy});Z(),E(),cn(),j(),ma(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M();var ay=`shadowOnlyVertexShader`,oy=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<sceneUboDeclaration>
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=scene.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[ay]||(q.ShadersStoreWGSL[ay]=oy);var sy=[gn,O,B,ha,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le];for(let e of sy)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var cy={name:ay,shader:oy},ly=e({simplePixelShader:()=>py});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var uy=`simplePixelShader`,dy=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform sampler2D diffuseSampler;uniform vec2 vDiffuseInfos;
#endif
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=texture2D(diffuseSampler,vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vDiffuseInfos.y;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif 
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`;q.ShadersStore[uy]||(q.ShadersStore[uy]=dy);var fy=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of fy)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var py={name:uy,shader:dy},my=e({simpleVertexShader:()=>e2});Z(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs(),ot();var hy=`simpleVertexShader`,gy=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[hy]||(q.ShadersStore[hy]=gy);var _y=[ms,fs,as,os,to,ia,nc,n,r,rr,F,L,ni,li,ec,S];for(let e of _y)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var e2={name:hy,shader:gy},t2=e({simplePixelShaderWGSL:()=>a2});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var n2=`simplePixelShader`,r2=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;uniform vDiffuseInfos: vec2f;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef DIFFUSE
baseColor=textureSample(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV);
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var specularBase: vec3f= vec3f(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;var color: vec4f= vec4f(finalDiffuse,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[n2]||(q.ShadersStoreWGSL[n2]=r2);var i2=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of i2)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var a2={name:n2,shader:r2},o2=e({simpleVertexShaderWGSL:()=>u2});Z(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M(),nt();var s2=`simpleVertexShader`,c2=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vDiffuseUV: vec2f;uniform diffuseMatrix: mat4x4f;uniform vDiffuseInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vDiffuseInfos.x==0.)
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vDiffuseUV=(uniforms.diffuseMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[s2]||(q.ShadersStoreWGSL[s2]=c2);var l2=[gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le,so];for(let e of l2)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var u2={name:s2,shader:c2},d2=e({skyPixelShader:()=>h2});Z(),p(),oc(),T(),rn(),oa(),mt(),z(),cr();var f2=`skyPixelShader`,p2=`precision highp float;varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneFragmentDeclaration>
uniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform float rayleigh;uniform float mieCoefficient;uniform float mieDirectionalG;uniform vec3 sunPosition;uniform float cloudiness;
#ifdef SKY_RAW_HDR_OUTPUT
uniform float maxColorValue;
#endif
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
const float e=2.71828182845904523536028747135266249775724709369995957;const float pi=3.141592653589793238462643383279502884197169;const float n=1.0003;const float N=2.545E25;const float pn=0.035;const vec3 lambda=vec3(680E-9,550E-9,450E-9);const vec3 K=vec3(0.686,0.678,0.666);const float v=4.0;const float rayleighZenithLength=8.4E3;const float mieZenithLength=1.25E3;const float EE=1000.0;const float sunAngularDiameterCos=0.999956676946448443553574619906976478926848692873900859324;const float cutoffAngle=pi/1.95;const float steepness=1.5;const float CLOUD_TAU_MAX=15.0;const float CLOUD_G=0.5;const float CLOUD_G_BACK=-0.5;const float CLOUD_BACK_WEIGHT=0.2;vec3 totalRayleigh(vec3 lambda)
{return (8.0*pow(pi,3.0)*pow(pow(n,2.0)-1.0,2.0)*(6.0+3.0*pn))/(3.0*N*pow(lambda,vec3(4.0))*(6.0-7.0*pn));}
vec3 simplifiedRayleigh()
{return 0.0005/vec3(94,40,18);}
float rayleighPhase(float cosTheta)
{ 
return (3.0/(16.0*pi))*(1.0+pow(cosTheta,2.0));}
vec3 totalMie(vec3 lambda,vec3 K,float T)
{float c=(0.2*T )*10E-18;return 0.434*c*pi*pow((2.0*pi)/lambda,vec3(v-2.0))*K;}
float hgPhase(float cosTheta,float g)
{return (1.0/(4.0*pi))*((1.0-pow(g,2.0))/pow(1.0-2.0*g*cosTheta+pow(g,2.0),1.5));}
float cloudPhase(float cosTheta,float gForward)
{return mix(hgPhase(cosTheta,gForward),hgPhase(cosTheta,CLOUD_G_BACK),CLOUD_BACK_WEIGHT);}
float sunIntensity(float zenithAngleCos)
{return EE*max(0.0,1.0-exp((-(cutoffAngle-acos(zenithAngleCos))/steepness)));}
float A=0.15;float B=0.50;float C=0.10;float D=0.20;float EEE=0.02;float F=0.30;float W=1000.0;vec3 Uncharted2Tonemap(vec3 x)
{return ((x*(A*x+C*B)+D*EEE)/(x*(A*x+B)+D*F))-EEE/F;}
#if DITHER
#include<helperFunctions>
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
/**
*--------------------------------------------------------------------------------------------------
* Sky Color
*--------------------------------------------------------------------------------------------------
*/
float sunfade=1.0-clamp(1.0-exp((sunPosition.y/450000.0)),0.0,1.0);float rayleighCoefficient=rayleigh-(1.0*(1.0-sunfade));vec3 sunDirection=normalize(sunPosition);float sunE=sunIntensity(dot(sunDirection,up));vec3 betaR=simplifiedRayleigh()*rayleighCoefficient;vec3 betaM=totalMie(lambda,K,turbidity)*mieCoefficient;float zenithAngle=acos(max(0.0,dot(up,normalize(vPositionW-cameraPosition+cameraOffset))));float sR=rayleighZenithLength/(cos(zenithAngle)+0.15*pow(93.885-((zenithAngle*180.0)/pi),-1.253));float sM=mieZenithLength/(cos(zenithAngle)+0.15*pow(93.885-((zenithAngle*180.0)/pi),-1.253));vec3 Fex=exp(-(betaR*sR+betaM*sM));float cosTheta=dot(normalize(vPositionW-cameraPosition),sunDirection);float rPhase=rayleighPhase(cosTheta*0.5+0.5);vec3 betaRTheta=betaR*rPhase;float mPhase=hgPhase(cosTheta,mieDirectionalG);vec3 betaMTheta=betaM*mPhase;vec3 Lin=pow(sunE*((betaRTheta+betaMTheta)/(betaR+betaM))*(1.0-Fex),vec3(1.5));Lin*=mix(vec3(1.0),pow(sunE*((betaRTheta+betaMTheta)/(betaR+betaM))*Fex,vec3(1.0/2.0)),clamp(pow(1.0-dot(up,sunDirection),5.0),0.0,1.0));vec3 direction=normalize(vPositionW-cameraPosition);float theta=acos(direction.y);float phi=atan(direction.z,direction.x);vec2 uv=vec2(phi,theta)/vec2(2.0*pi,pi)+vec2(0.5,0.0);vec3 L0=vec3(0.1)*Fex;float sundiskTerm;if (cloudiness>0.0) {float cloudTau=cloudiness*CLOUD_TAU_MAX;float cloudT=exp(-cloudTau);float cloudG=CLOUD_G*cloudT;float omegaSun=2.0*pi*(1.0-sunAngularDiameterCos);float sharpDisk=smoothstep(sunAngularDiameterCos,sunAngularDiameterCos+0.00002,cosTheta);sundiskTerm=cloudT*sharpDisk+(1.0-cloudT)*omegaSun*cloudPhase(cosTheta,cloudG);} else {sundiskTerm=smoothstep(sunAngularDiameterCos,sunAngularDiameterCos+0.00002,cosTheta);}
L0+=(sunE*19000.0*Fex)*sundiskTerm;vec3 texColor=(Lin+L0);texColor*=0.04 ;texColor+=vec3(0.0,0.001,0.0025)*0.3;
#ifdef SKY_RAW_HDR_OUTPUT
vec3 retColor=texColor*luminance;
#else
vec3 whiteScale=1.0/Uncharted2Tonemap(vec3(W));float g_fMaxLuminance=1.0;float fLumScaled=0.1/luminance;float fLumCompressed=(fLumScaled*(1.0+(fLumScaled/(g_fMaxLuminance*g_fMaxLuminance))))/(1.0+fLumScaled);float ExposureBias=fLumCompressed;vec3 curr=Uncharted2Tonemap((log2(2.0/pow(luminance,4.0)))*texColor);vec3 retColor=curr*whiteScale;
#endif
/**
*--------------------------------------------------------------------------------------------------
* Sky Color
*--------------------------------------------------------------------------------------------------
*/
float alpha=1.0;
#ifdef VERTEXCOLOR
retColor.rgb*=vColor.rgb;
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#if DITHER
retColor.rgb+=dither(gl_FragCoord.xy,0.5);
#endif
#ifdef SKY_RAW_HDR_OUTPUT
vec4 color=vec4(clamp(retColor.rgb,0.0,maxColorValue),alpha);
#else
vec4 color=clamp(vec4(retColor.rgb,alpha),0.0,1.0);
#endif
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#ifndef SKY_RAW_HDR_OUTPUT
#include<imageProcessingCompatibility>
#endif
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[f2]||(q.ShadersStore[f2]=p2);var m2=[_t,to,hn,po,ii,ll,A,tr];for(let e of m2)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var h2={name:f2,shader:p2},g2=e({skyVertexShader:()=>n4});Z(),oc(),ss(),pr(),ls(),eo(),lr();var _2=`skyVertexShader`,e4=`precision highp float;attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
uniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
gl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vColor=color;
#endif
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[_2]||(q.ShadersStore[_2]=e4);var t4=[to,os,ia,L,ni,li];for(let e of t4)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var n4={name:_2,shader:e4},r4=e({skyPixelShaderWGSL:()=>s4});Z(),il(),d(),h(),rl(),mr(),la(),hr(),ar();var i4=`skyPixelShader`,a4=`varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneFragmentDeclaration>
uniform cameraPosition: vec3f;uniform cameraOffset: vec3f;uniform up: vec3f;uniform luminance: f32;uniform turbidity: f32;uniform rayleigh: f32;uniform mieCoefficient: f32;uniform mieDirectionalG: f32;uniform sunPosition: vec3f;uniform cloudiness: f32;
#ifdef SKY_RAW_HDR_OUTPUT
uniform maxColorValue: f32;
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
const ce: f32=2.71828182845904523536028747135266249775724709369995957;const pi: f32=3.141592653589793238462643383279502884197169;const cn: f32=1.0003;const cN: f32=2.545E25;const pn: f32=0.035;const lambda: vec3f= vec3f(680E-9,550E-9,450E-9);const cK: vec3f= vec3f(0.686,0.678,0.666);const cv: f32=4.0;const rayleighZenithLength: f32=8.4E3;const mieZenithLength: f32=1.25E3;const EE: f32=1000.0;const sunAngularDiameterCos: f32=0.999956676946448443553574619906976478926848692873900859324;const cutoffAngle: f32=pi/1.95;const steepness: f32=1.5;const CLOUD_TAU_MAX: f32=15.0;const CLOUD_G: f32=0.5;const CLOUD_G_BACK: f32=-0.5;const CLOUD_BACK_WEIGHT: f32=0.2;fn totalRayleigh(lambdaIn: vec3f)->vec3f
{return (8.0*pow(pi,3.0)*pow(pow(cn,2.0)-1.0,2.0)*(6.0+3.0*pn))/(3.0*cN*pow(lambdaIn, vec3f(4.0))*(6.0-7.0*pn));}
fn simplifiedRayleigh()->vec3f
{return vec3f(0.0005)/ vec3f(94,40,18);}
fn rayleighPhase(cosTheta: f32)->f32
{return (3.0/(16.0*pi))*(1.0+pow(cosTheta,2.0));}
fn totalMie(lambdaIn: vec3f,KIn: vec3f,T: f32)->vec3f
{var c: f32=(0.2*T)*10E-18;return 0.434*c*pi*pow((2.0*pi)/lambdaIn, vec3f(cv-2.0))*KIn;}
fn hgPhase(cosTheta: f32,g: f32)->f32
{return (1.0/(4.0*pi))*((1.0-pow(g,2.0))/pow(1.0-2.0*g*cosTheta+pow(g,2.0),1.5));}
fn cloudPhase(cosTheta: f32,gForward: f32)->f32
{return mix(hgPhase(cosTheta,gForward),hgPhase(cosTheta,CLOUD_G_BACK),CLOUD_BACK_WEIGHT);}
fn sunIntensity(zenithAngleCos: f32)->f32
{return EE*max(0.0,1.0-exp((-(cutoffAngle-acos(zenithAngleCos))/steepness)));}
const A: f32=0.15;const B: f32=0.50;const C: f32=0.10;const D: f32=0.20;const EEE: f32=0.02;const F: f32=0.30;const W: f32=1000.0;fn Uncharted2Tonemap(x: vec3f)->vec3f
{return ((x*(A*x+C*B)+D*EEE)/(x*(A*x+B)+D*F))-EEE/F;}
#if DITHER
#include<helperFunctions>
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
/**
* Sky Color
*/
var sunfade: f32=1.0-clamp(1.0-exp((uniforms.sunPosition.y/450000.0)),0.0,1.0);var rayleighCoefficient: f32=uniforms.rayleigh-(1.0*(1.0-sunfade));var sunDirection: vec3f=normalize(uniforms.sunPosition);var sunE: f32=sunIntensity(dot(sunDirection,uniforms.up));var betaR: vec3f=simplifiedRayleigh()*rayleighCoefficient;var betaM: vec3f=totalMie(lambda,cK,uniforms.turbidity)*uniforms.mieCoefficient;var zenithAngle: f32=acos(max(0.0,dot(uniforms.up,normalize(fragmentInputs.vPositionW-uniforms.cameraPosition+uniforms.cameraOffset))));var sR: f32=rayleighZenithLength/(cos(zenithAngle)+0.15*pow(93.885-((zenithAngle*180.0)/pi),-1.253));var sM: f32=mieZenithLength/(cos(zenithAngle)+0.15*pow(93.885-((zenithAngle*180.0)/pi),-1.253));var Fex: vec3f=exp(-(betaR*sR+betaM*sM));var cosTheta: f32=dot(normalize(fragmentInputs.vPositionW-uniforms.cameraPosition),sunDirection);var rPhase: f32=rayleighPhase(cosTheta*0.5+0.5);var betaRTheta: vec3f=betaR*rPhase;var mPhase: f32=hgPhase(cosTheta,uniforms.mieDirectionalG);var betaMTheta: vec3f=betaM*mPhase;var Lin: vec3f=pow(sunE*((betaRTheta+betaMTheta)/(betaR+betaM))*(1.0-Fex), vec3f(1.5));Lin=Lin*mix( vec3f(1.0),pow(sunE*((betaRTheta+betaMTheta)/(betaR+betaM))*Fex, vec3f(1.0/2.0)), vec3f(clamp(pow(1.0-dot(uniforms.up,sunDirection),5.0),0.0,1.0)));var direction: vec3f=normalize(fragmentInputs.vPositionW-uniforms.cameraPosition);var theta: f32=acos(direction.y);var phi: f32=atan2(direction.z,direction.x);var uv: vec2f= vec2f(phi,theta)/ vec2f(2.0*pi,pi)+ vec2f(0.5,0.0);var L0: vec3f= vec3f(0.1)*Fex;var sundiskTerm: f32=0.0;if (uniforms.cloudiness>0.0) {var cloudTau: f32=uniforms.cloudiness*CLOUD_TAU_MAX;var cloudT: f32=exp(-cloudTau);var cloudG: f32=CLOUD_G*cloudT;var omegaSun: f32=2.0*pi*(1.0-sunAngularDiameterCos);var sharpDisk: f32=smoothstep(sunAngularDiameterCos,sunAngularDiameterCos+0.00002,cosTheta);sundiskTerm=cloudT*sharpDisk+(1.0-cloudT)*omegaSun*cloudPhase(cosTheta,cloudG);} else {sundiskTerm=smoothstep(sunAngularDiameterCos,sunAngularDiameterCos+0.00002,cosTheta);}
L0=L0+(sunE*19000.0*Fex)*sundiskTerm;var texColor: vec3f=(Lin+L0);texColor=texColor*0.04;texColor=texColor+ vec3f(0.0,0.001,0.0025)*0.3;
#ifdef SKY_RAW_HDR_OUTPUT
var retColor: vec3f=texColor*uniforms.luminance;
#else
var whiteScale: vec3f=1.0/Uncharted2Tonemap( vec3f(W));var g_fMaxLuminance: f32=1.0;var fLumScaled: f32=0.1/uniforms.luminance;var fLumCompressed: f32=(fLumScaled*(1.0+(fLumScaled/(g_fMaxLuminance*g_fMaxLuminance))))/(1.0+fLumScaled);var ExposureBias: f32=fLumCompressed;var curr: vec3f=Uncharted2Tonemap((log2(2.0/pow(uniforms.luminance,4.0)))*texColor);var retColor: vec3f=curr*whiteScale;
#endif
var alpha: f32=1.0;
#ifdef VERTEXCOLOR
retColor=retColor.rgb*fragmentInputs.vColor.rgb;
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#if DITHER
retColor=retColor.rgb+dither(fragmentInputs.position.xy,0.5);
#endif
#ifdef SKY_RAW_HDR_OUTPUT
var color: vec4f= vec4f(clamp(retColor.rgb, vec3f(0.0), vec3f(uniforms.maxColorValue)),alpha);
#else
var color: vec4f=clamp( vec4f(retColor.rgb,alpha), vec4f(0.0), vec4f(1.0));
#endif
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#ifndef SKY_RAW_HDR_OUTPUT
#include<imageProcessingCompatibility>
#endif
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStoreWGSL[i4]||(q.ShadersStoreWGSL[i4]=a4);var o4=[uc,K,tn,ci,gi,_r,go,N];for(let e of o4)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var s4={name:i4,shader:a4},c4=e({skyVertexShaderWGSL:()=>f4});Z(),d(),hi(),D(),pi(),st(),ac();var l4=`skyVertexShader`,u4=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
uniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vertexOutputs.vColor=vertexInputs.color;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[l4]||(q.ShadersStoreWGSL[l4]=u4);var d4=[K,mi,_n,fi,C,ht];for(let e of d4)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var f4={name:l4,shader:u4},p4=e({terrainPixelShader:()=>_4});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),_i(),u(),mt(),z(),cr();var m4=`terrainPixelShader`,h4=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
#ifdef SPECULARTERM
uniform vec4 vSpecularColor;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vec2 vTextureUV;uniform sampler2D textureSampler;uniform vec2 vTextureInfos;uniform sampler2D diffuse1Sampler;uniform sampler2D diffuse2Sampler;uniform sampler2D diffuse3Sampler;uniform vec2 diffuse1Infos;uniform vec2 diffuse2Infos;uniform vec2 diffuse3Infos;
#endif
#ifdef BUMP
uniform sampler2D bump1Sampler;uniform sampler2D bump2Sampler;uniform sampler2D bump3Sampler;
#endif
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#ifdef BUMP
#extension GL_OES_standard_derivatives : enable
mat3 cotangent_frame(vec3 normal,vec3 p,vec2 uv)
{vec3 dp1=dFdx(p);vec3 dp2=dFdy(p);vec2 duv1=dFdx(uv);vec2 duv2=dFdy(uv);vec3 dp2perp=cross(dp2,normal);vec3 dp1perp=cross(normal,dp1);vec3 tangent=dp2perp*duv1.x+dp1perp*duv2.x;vec3 binormal=dp2perp*duv1.y+dp1perp*duv2.y;float invmax=inversesqrt(max(dot(tangent,tangent),dot(binormal,binormal)));return mat3(tangent*invmax,binormal*invmax,normal);}
vec3 perturbNormal(vec3 viewDir,vec3 mixColor)
{vec3 bump1Color=texture2D(bump1Sampler,vTextureUV*diffuse1Infos).xyz;vec3 bump2Color=texture2D(bump2Sampler,vTextureUV*diffuse2Infos).xyz;vec3 bump3Color=texture2D(bump3Sampler,vTextureUV*diffuse3Infos).xyz;bump1Color.rgb*=mixColor.r;bump2Color.rgb=mix(bump1Color.rgb,bump2Color.rgb,mixColor.g);vec3 map=mix(bump2Color.rgb,bump3Color.rgb,mixColor.b);map=map*255./127.-128./127.;mat3 TBN=cotangent_frame(vNormalW*vTextureInfos.y,-viewDir,vTextureUV);return normalize(TBN*map);}
#endif
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;
#ifdef SPECULARTERM
float glossiness=vSpecularColor.a;vec3 specularColor=vSpecularColor.rgb;
#else
float glossiness=0.;
#endif
float alpha=vDiffuseColor.a;
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
#ifdef DIFFUSE
baseColor=texture2D(textureSampler,vTextureUV);
#if defined(BUMP) && defined(DIFFUSE)
normalW=perturbNormal(viewDirectionW,baseColor.rgb);
#endif
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
baseColor.rgb*=vTextureInfos.y;vec4 diffuse1Color=texture2D(diffuse1Sampler,vTextureUV*diffuse1Infos);vec4 diffuse2Color=texture2D(diffuse2Sampler,vTextureUV*diffuse2Infos);vec4 diffuse3Color=texture2D(diffuse3Sampler,vTextureUV*diffuse3Infos);diffuse1Color.rgb*=baseColor.r;diffuse2Color.rgb=mix(diffuse1Color.rgb,diffuse2Color.rgb,baseColor.g);baseColor.rgb=mix(diffuse2Color.rgb,diffuse3Color.rgb,baseColor.b);
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor.rgb*=vColor.rgb;
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase*specularColor;
#else
vec3 finalSpecular=vec3(0.0);
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor*baseColor.rgb,0.0,1.0);vec4 color=vec4(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[m4]||(q.ShadersStore[m4]=h4);var g4=[po,nc,n,ur,or,_t,to,hn,ii,i,pn,ll,A,tr];for(let e of g4)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var _4={name:m4,shader:h4},e3=e({terrainVertexShader:()=>i3});Z(),hs(),ps(),is(),oc(),ss(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs(),ot();var t3=`terrainVertexShader`,n3=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vTextureUV;uniform mat4 textureMatrix;uniform vec2 vTextureInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vTextureInfos.x==0.)
{vTextureUV=vec2(textureMatrix*vec4(uv,1.0,0.0));}
else
{vTextureUV=vec2(textureMatrix*vec4(uv2,1.0,0.0));}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[t3]||(q.ShadersStore[t3]=n3);var r3=[ms,fs,as,to,os,ia,nc,n,r,rr,F,L,ni,li,ec,S];for(let e of r3)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var i3={name:t3,shader:n3},a3=e({terrainPixelShaderWGSL:()=>l3});Z(),rl(),c(),it(),x(),il(),d(),h(),mr(),gr(),fc(),la(),hr(),ar();var o3=`terrainPixelShader`,s3=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
#ifdef SPECULARTERM
uniform vSpecularColor: vec4f;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#ifdef DIFFUSE
varying vTextureUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform vTextureInfos: vec2f;var diffuse1SamplerSampler: sampler;var diffuse1Sampler: texture_2d<f32>;var diffuse2SamplerSampler: sampler;var diffuse2Sampler: texture_2d<f32>;var diffuse3SamplerSampler: sampler;var diffuse3Sampler: texture_2d<f32>;uniform diffuse1Infos: vec2f;uniform diffuse2Infos: vec2f;uniform diffuse3Infos: vec2f;
#endif
#ifdef BUMP
var bump1SamplerSampler: sampler;var bump1Sampler: texture_2d<f32>;var bump2SamplerSampler: sampler;var bump2Sampler: texture_2d<f32>;var bump3SamplerSampler: sampler;var bump3Sampler: texture_2d<f32>;
#endif
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#ifdef BUMP
fn cotangent_frame(normal: vec3f,p: vec3f,uv: vec2f)->mat3x3f
{var dp1: vec3f=dpdx(p);var dp2: vec3f=dpdy(p);var duv1: vec2f=dpdx(uv);var duv2: vec2f=dpdy(uv);var dp2perp: vec3f=cross(dp2,normal);var dp1perp: vec3f=cross(normal,dp1);var tangent: vec3f=dp2perp*duv1.x+dp1perp*duv2.x;var binormal: vec3f=dp2perp*duv1.y+dp1perp*duv2.y;var invmax: f32=inverseSqrt(max(dot(tangent,tangent),dot(binormal,binormal)));return mat3x3f(tangent*invmax,binormal*invmax,normal);}
fn perturbNormal(viewDir: vec3f,mixColor: vec3f)->vec3f
{var bump1Color: vec3f=textureSample(bump1Sampler,bump1SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse1Infos).xyz;var bump2Color: vec3f=textureSample(bump2Sampler,bump2SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse2Infos).xyz;var bump3Color: vec3f=textureSample(bump3Sampler,bump3SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse3Infos).xyz;bump1Color=bump1Color.rgb*mixColor.r;bump2Color=mix(bump1Color.rgb,bump2Color.rgb,vec3f(mixColor.g));var map: vec3f=mix(bump2Color.rgb,bump3Color.rgb,vec3f(mixColor.b));map=map*255./127.-128./127.;var TBN: mat3x3f=cotangent_frame(fragmentInputs.vNormalW*uniforms.vTextureInfos.y,-viewDir,fragmentInputs.vTextureUV);return normalize(TBN*map);}
#endif
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;
#ifdef SPECULARTERM
var glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;
#else
var glossiness: f32=0.;
#endif
var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
#ifdef DIFFUSE
baseColor=textureSample(textureSampler,textureSamplerSampler,fragmentInputs.vTextureUV);
#if defined(BUMP) && defined(DIFFUSE)
normalW=perturbNormal(viewDirectionW,baseColor.rgb);
#endif
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
baseColor=vec4f(baseColor.rgb*uniforms.vTextureInfos.y,baseColor.a);var diffuse1Color: vec4f=textureSample(diffuse1Sampler,diffuse1SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse1Infos);var diffuse2Color: vec4f=textureSample(diffuse2Sampler,diffuse2SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse2Infos);var diffuse3Color: vec4f=textureSample(diffuse3Sampler,diffuse3SamplerSampler,fragmentInputs.vTextureUV*uniforms.diffuse3Infos);diffuse1Color=vec4f(diffuse1Color.rgb*baseColor.r,diffuse1Color.a);diffuse2Color=vec4f(mix(diffuse1Color.rgb,diffuse2Color.rgb,vec3f(baseColor.g)),diffuse2Color.a);baseColor=vec4f(mix(diffuse2Color.rgb,diffuse3Color.rgb,vec3f(baseColor.b)),baseColor.a);
#endif
#endif
#ifndef DEPTHPREPASS
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var specularBase: vec3f= vec3f(0.,0.,0.);
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#ifdef SPECULARTERM
var finalSpecular: vec3f=specularBase*specularColor;
#else
var finalSpecular: vec3f= vec3f(0.0);
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor*baseColor.rgb,vec3f(0.0),vec3f(1.0));var color: vec4f= vec4f(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[o3]||(q.ShadersStoreWGSL[o3]=s3);var c3=[ci,ao,lo,v,uc,K,tn,gi,ca,ol,_r,go,N];for(let e of c3)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var l3={name:o3,shader:s3},u3=e({terrainVertexShaderWGSL:()=>m3});Z(),E(),cn(),j(),d(),hi(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M(),nt();var d3=`terrainVertexShader`,f3=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSE
varying vTextureUV: vec2f;uniform textureMatrix: mat4x4f;uniform vTextureInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef DIFFUSE
if (uniforms.vTextureInfos.x==0.)
{vertexOutputs.vTextureUV=(uniforms.textureMatrix* vec4f(uv,1.0,0.0)).xy;}
else
{vertexOutputs.vTextureUV=(uniforms.textureMatrix* vec4f(uv2,1.0,0.0)).xy;}
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[d3]||(q.ShadersStoreWGSL[d3]=f3);var p3=[gn,O,B,K,mi,_n,t,ln,io,rt,b,fi,C,ht,le,so];for(let e of p3)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var m3={name:d3,shader:f3},h3=e({triplanarPixelShader:()=>t6});Z(),rn(),ea(),U(),oc(),nr(),oe(),p(),T(),oa(),_i(),u(),mt(),z(),cr();var g3=`triplanarPixelShader`,_3=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
#ifdef SPECULARTERM
uniform vec4 vSpecularColor;
#endif
varying vec3 vPositionW;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#ifdef DIFFUSEX
varying vec2 vTextureUVX;uniform sampler2D diffuseSamplerX;
#ifdef BUMPX
uniform sampler2D normalSamplerX;
#endif
#endif
#ifdef DIFFUSEY
varying vec2 vTextureUVY;uniform sampler2D diffuseSamplerY;
#ifdef BUMPY
uniform sampler2D normalSamplerY;
#endif
#endif
#ifdef DIFFUSEZ
varying vec2 vTextureUVZ;uniform sampler2D diffuseSamplerZ;
#ifdef BUMPZ
uniform sampler2D normalSamplerZ;
#endif
#endif
#ifdef NORMAL
varying mat3 tangentSpace;
#endif
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(0.,0.,0.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef NORMAL
vec3 normalW=tangentSpace[2];
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
vec4 baseNormal=vec4(0.0,0.0,0.0,1.0);normalW*=normalW;
#ifdef DIFFUSEX
baseColor+=texture2D(diffuseSamplerX,vTextureUVX)*normalW.x;
#ifdef BUMPX
baseNormal+=texture2D(normalSamplerX,vTextureUVX)*normalW.x;
#endif
#endif
#ifdef DIFFUSEY
baseColor+=texture2D(diffuseSamplerY,vTextureUVY)*normalW.y;
#ifdef BUMPY
baseNormal+=texture2D(normalSamplerY,vTextureUVY)*normalW.y;
#endif
#endif
#ifdef DIFFUSEZ
baseColor+=texture2D(diffuseSamplerZ,vTextureUVZ)*normalW.z;
#ifdef BUMPZ
baseNormal+=texture2D(normalSamplerZ,vTextureUVZ)*normalW.z;
#endif
#endif
#ifdef NORMAL
normalW=normalize((2.0*baseNormal.xyz-1.0)*tangentSpace);
#endif
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
#include<depthPrePass>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor.rgb*=vColor.rgb;
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
float glossiness=vSpecularColor.a;vec3 specularBase=vec3(0.,0.,0.);vec3 specularColor=vSpecularColor.rgb;
#else
float glossiness=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase*specularColor;
#else
vec3 finalSpecular=vec3(0.0);
#endif
vec3 finalDiffuse=clamp(diffuseBase*diffuseColor,0.0,1.0)*baseColor.rgb;vec4 color=vec4(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[g3]||(q.ShadersStore[g3]=_3);var e6=[po,nc,n,to,ur,or,_t,hn,ii,i,pn,ll,A,tr];for(let e of e6)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var t6={name:g3,shader:_3},n6=e({triplanarVertexShader:()=>o6});Z(),rn(),hs(),ps(),is(),ss(),oc(),pr(),ea(),U(),ut(),dr(),sr(),ls(),eo(),lr(),rs(),ot();var r6=`triplanarVertexShader`,i6=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<helperFunctions>
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSEX
varying vec2 vTextureUVX;
#endif
#ifdef DIFFUSEY
varying vec2 vTextureUVY;
#endif
#ifdef DIFFUSEZ
varying vec2 vTextureUVZ;
#endif
uniform float tileSize;
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying mat3 tangentSpace;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef DIFFUSEX
vTextureUVX=worldPos.zy/tileSize;
#endif
#ifdef DIFFUSEY
vTextureUVY=worldPos.xz/tileSize;
#endif
#ifdef DIFFUSEZ
vTextureUVZ=worldPos.xy/tileSize;
#endif
#ifdef NORMAL
vec3 xtan=vec3(0,0,1);vec3 xbin=vec3(0,1,0);vec3 ytan=vec3(1,0,0);vec3 ybin=vec3(0,0,1);vec3 ztan=vec3(1,0,0);vec3 zbin=vec3(0,1,0);vec3 normalizedNormal=normalize(normal);normalizedNormal*=normalizedNormal;vec3 worldBinormal=normalize(xbin*normalizedNormal.x+ybin*normalizedNormal.y+zbin*normalizedNormal.z);vec3 worldTangent=normalize(xtan*normalizedNormal.x+ytan*normalizedNormal.y+ztan*normalizedNormal.z);mat3 normalWorld=mat3(finalWorld);
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
worldTangent=normalize((normalWorld*worldTangent).xyz);worldBinormal=normalize((normalWorld*worldBinormal).xyz);vec3 worldNormal=normalize((normalWorld*normalize(normal)).xyz);tangentSpace[0]=worldTangent;tangentSpace[1]=worldBinormal;tangentSpace[2]=worldNormal;
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[r6]||(q.ShadersStore[r6]=i6);var a6=[po,ms,fs,as,os,to,ia,nc,n,r,rr,F,L,ni,li,ec,S];for(let e of a6)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var o6={name:r6,shader:i6},s6=e({triplanarPixelShaderWGSL:()=>d6});Z(),rl(),c(),d(),it(),x(),il(),h(),mr(),gr(),fc(),la(),hr(),ar();var c6=`triplanarPixelShader`,l6=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
#ifdef SPECULARTERM
uniform vSpecularColor: vec4f;
#endif
varying vPositionW: vec3f;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#ifdef DIFFUSEX
varying vTextureUVX: vec2f;var diffuseSamplerXSampler: sampler;var diffuseSamplerX: texture_2d<f32>;
#ifdef BUMPX
var normalSamplerXSampler: sampler;var normalSamplerX: texture_2d<f32>;
#endif
#endif
#ifdef DIFFUSEY
varying vTextureUVY: vec2f;var diffuseSamplerYSampler: sampler;var diffuseSamplerY: texture_2d<f32>;
#ifdef BUMPY
var normalSamplerYSampler: sampler;var normalSamplerY: texture_2d<f32>;
#endif
#endif
#ifdef DIFFUSEZ
varying vTextureUVZ: vec2f;var diffuseSamplerZSampler: sampler;var diffuseSamplerZ: texture_2d<f32>;
#ifdef BUMPZ
var normalSamplerZSampler: sampler;var normalSamplerZ: texture_2d<f32>;
#endif
#endif
#ifdef NORMAL
varying tangentSpace0: vec3f;varying tangentSpace1: vec3f;varying tangentSpace2: vec3f;
#endif
#include<logDepthDeclaration>
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(0.,0.,0.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef NORMAL
var normalW: vec3f=fragmentInputs.tangentSpace2;
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var baseNormal: vec4f= vec4f(0.0,0.0,0.0,1.0);normalW=normalW*normalW;
#ifdef DIFFUSEX
baseColor=baseColor+textureSample(diffuseSamplerX,diffuseSamplerXSampler,fragmentInputs.vTextureUVX)*normalW.x;
#ifdef BUMPX
baseNormal=baseNormal+textureSample(normalSamplerX,normalSamplerXSampler,fragmentInputs.vTextureUVX)*normalW.x;
#endif
#endif
#ifdef DIFFUSEY
baseColor=baseColor+textureSample(diffuseSamplerY,diffuseSamplerYSampler,fragmentInputs.vTextureUVY)*normalW.y;
#ifdef BUMPY
baseNormal=baseNormal+textureSample(normalSamplerY,normalSamplerYSampler,fragmentInputs.vTextureUVY)*normalW.y;
#endif
#endif
#ifdef DIFFUSEZ
baseColor=baseColor+textureSample(diffuseSamplerZ,diffuseSamplerZSampler,fragmentInputs.vTextureUVZ)*normalW.z;
#ifdef BUMPZ
baseNormal=baseNormal+textureSample(normalSamplerZ,normalSamplerZSampler,fragmentInputs.vTextureUVZ)*normalW.z;
#endif
#endif
#ifdef NORMAL
var tangentSpace: mat3x3f=mat3x3f(fragmentInputs.tangentSpace0,fragmentInputs.tangentSpace1,fragmentInputs.tangentSpace2);normalW=normalize((2.0*baseNormal.xyz-1.0)*tangentSpace);
#endif
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
#define DEPTHPREPASS_SKIP_EARLY_RETURN
#include<depthPrePass>
#ifndef DEPTHPREPASS
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var glossiness: f32=uniforms.vSpecularColor.a;var specularBase: vec3f= vec3f(0.,0.,0.);var specularColor: vec3f=uniforms.vSpecularColor.rgb;
#else
var glossiness: f32=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#ifdef SPECULARTERM
var finalSpecular: vec3f=specularBase*specularColor;
#else
var finalSpecular: vec3f= vec3f(0.0);
#endif
var finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;var color: vec4f= vec4f(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
#endif
}
`;q.ShadersStoreWGSL[c6]||(q.ShadersStoreWGSL[c6]=l6);var u6=[ci,ao,K,lo,v,uc,tn,gi,ca,ol,_r,go,N];for(let e of u6)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var d6={name:c6,shader:l6},f6=e({triplanarVertexShaderWGSL:()=>g6});Z(),rl(),E(),cn(),j(),hi(),d(),D(),lt(),k(),s(),co(),_(),pi(),st(),ac(),M(),nt();var p6=`triplanarVertexShader`,m6=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<helperFunctions>
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef DIFFUSEX
varying vTextureUVX: vec2f;
#endif
#ifdef DIFFUSEY
varying vTextureUVY: vec2f;
#endif
#ifdef DIFFUSEZ
varying vTextureUVZ: vec2f;
#endif
uniform tileSize: f32;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying tangentSpace0: vec3f;varying tangentSpace1: vec3f;varying tangentSpace2: vec3f;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs
{
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef DIFFUSEX
vertexOutputs.vTextureUVX=worldPos.zy/uniforms.tileSize;
#endif
#ifdef DIFFUSEY
vertexOutputs.vTextureUVY=worldPos.xz/uniforms.tileSize;
#endif
#ifdef DIFFUSEZ
vertexOutputs.vTextureUVZ=worldPos.xy/uniforms.tileSize;
#endif
#ifdef NORMAL
var xtan: vec3f= vec3f(0,0,1);var xbin: vec3f= vec3f(0,1,0);var ytan: vec3f= vec3f(1,0,0);var ybin: vec3f= vec3f(0,0,1);var ztan: vec3f= vec3f(1,0,0);var zbin: vec3f= vec3f(0,1,0);var normalizedNormal: vec3f=normalize(vertexInputs.normal);normalizedNormal=normalizedNormal*normalizedNormal;var worldBinormal: vec3f=normalize(xbin*normalizedNormal.x+ybin*normalizedNormal.y+zbin*normalizedNormal.z);var worldTangent: vec3f=normalize(xtan*normalizedNormal.x+ytan*normalizedNormal.y+ztan*normalizedNormal.z);var normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
worldTangent=normalize((normalWorld*worldTangent).xyz);worldBinormal=normalize((normalWorld*worldBinormal).xyz);var worldNormal: vec3f=normalize((normalWorld*normalize(vertexInputs.normal)).xyz);vertexOutputs.tangentSpace0=worldTangent;vertexOutputs.tangentSpace1=worldBinormal;vertexOutputs.tangentSpace2=worldNormal;
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[p6]||(q.ShadersStoreWGSL[p6]=m6);var h6=[ci,gn,O,B,mi,K,_n,t,ln,io,rt,b,fi,C,ht,le,so];for(let e of h6)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var g6={name:p6,shader:m6},_6=e({waterPixelShader:()=>rb});Z(),rn(),ea(),U(),nr(),oe(),p(),oc(),T(),oa(),u(),mt(),z();var eb=`waterPixelShader`,tb=`#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
#ifdef SPECULARTERM
uniform vec4 vSpecularColor;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<helperFunctions>
#include<imageProcessingDeclaration>
#include<imageProcessingFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef BUMP
varying vec2 vNormalUV;
#ifdef BUMPSUPERIMPOSE
varying vec2 vNormalUV2;
#endif
uniform sampler2D normalSampler;uniform vec2 vNormalInfos;
#endif
uniform sampler2D refractionSampler;uniform sampler2D reflectionSampler;const float LOG2=1.442695;uniform vec3 cameraPosition;uniform vec4 waterColor;uniform float colorBlendFactor;uniform vec4 waterColor2;uniform float colorBlendFactor2;uniform float bumpHeight;uniform float time;varying vec3 vRefractionMapTexCoord;varying vec3 vReflectionMapTexCoord;
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);vec4 baseColor=vec4(1.,1.,1.,1.);vec3 diffuseColor=vDiffuseColor.rgb;float alpha=vDiffuseColor.a;
#ifdef BUMP
#ifdef BUMPSUPERIMPOSE
baseColor=0.6*texture2D(normalSampler,vNormalUV)+0.4*texture2D(normalSampler,vec2(vNormalUV2.x,vNormalUV2.y));
#else
baseColor=texture2D(normalSampler,vNormalUV);
#endif
vec3 bumpColor=baseColor.rgb;
#ifdef ALPHATEST
if (baseColor.a<0.4)
discard;
#endif
baseColor.rgb*=vNormalInfos.y;
#else
vec3 bumpColor=vec3(1.0);
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor.rgb*=vColor.rgb;
#endif
#ifdef NORMAL
vec2 perturbation=bumpHeight*(baseColor.rg-0.5);
#ifdef BUMPAFFECTSREFLECTION
vec3 normalW=normalize(vNormalW+vec3(perturbation.x*8.0,0.0,perturbation.y*8.0));if (normalW.y<0.0) {normalW.y=-normalW.y;}
#else
vec3 normalW=normalize(vNormalW);
#endif
#else
vec3 normalW=vec3(1.0,1.0,1.0);vec2 perturbation=bumpHeight*(vec2(1.0,1.0)-0.5);
#endif
#ifdef FRESNELSEPARATE
#ifdef REFLECTION
vec2 projectedRefractionTexCoords=clamp(vRefractionMapTexCoord.xy/vRefractionMapTexCoord.z+perturbation*0.5,0.0,1.0);vec4 refractiveColor=texture2D(refractionSampler,projectedRefractionTexCoords);
#ifdef IS_REFRACTION_LINEAR
refractiveColor.rgb=toGammaSpace(refractiveColor.rgb);
#endif
vec2 projectedReflectionTexCoords=vec2(
vReflectionMapTexCoord.x/vReflectionMapTexCoord.z+perturbation.x*0.3,
vReflectionMapTexCoord.y/vReflectionMapTexCoord.z+perturbation.y
);vec4 reflectiveColor=texture2D(reflectionSampler,projectedReflectionTexCoords);
#ifdef IS_REFLECTION_LINEAR
reflectiveColor.rgb=toGammaSpace(reflectiveColor.rgb);
#endif
vec3 upVector=vec3(0.0,1.0,0.0);float fresnelTerm=clamp(abs(pow(dot(viewDirectionW,upVector),3.0)),0.05,0.65);float IfresnelTerm=1.0-fresnelTerm;refractiveColor=colorBlendFactor*waterColor+(1.0-colorBlendFactor)*refractiveColor;reflectiveColor=IfresnelTerm*colorBlendFactor2*waterColor+(1.0-colorBlendFactor2*IfresnelTerm)*reflectiveColor;vec4 combinedColor=refractiveColor*fresnelTerm+reflectiveColor*IfresnelTerm;baseColor=combinedColor;
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
float glossiness=vSpecularColor.a;vec3 specularBase=vec3(0.,0.,0.);vec3 specularColor=vSpecularColor.rgb;
#else
float glossiness=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
vec3 finalDiffuse=clamp(baseColor.rgb,0.0,1.0);
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase*specularColor;
#else
vec3 finalSpecular=vec3(0.0);
#endif
#else 
#ifdef REFLECTION
vec2 projectedRefractionTexCoords=clamp(vRefractionMapTexCoord.xy/vRefractionMapTexCoord.z+perturbation,0.0,1.0);vec4 refractiveColor=texture2D(refractionSampler,projectedRefractionTexCoords);
#ifdef IS_REFRACTION_LINEAR
refractiveColor.rgb=toGammaSpace(refractiveColor.rgb);
#endif
vec2 projectedReflectionTexCoords=vReflectionMapTexCoord.xy/vReflectionMapTexCoord.z+perturbation;vec4 reflectiveColor=texture2D(reflectionSampler,projectedReflectionTexCoords);
#ifdef IS_REFLECTION_LINEAR
reflectiveColor.rgb=toGammaSpace(reflectiveColor.rgb);
#endif
vec3 upVector=vec3(0.0,1.0,0.0);float fresnelTerm=max(dot(viewDirectionW,upVector),0.0);vec4 combinedColor=refractiveColor*fresnelTerm+reflectiveColor*(1.0-fresnelTerm);baseColor=colorBlendFactor*waterColor+(1.0-colorBlendFactor)*combinedColor;
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float aggShadow=0.;float numLights=0.;
#ifdef SPECULARTERM
float glossiness=vSpecularColor.a;vec3 specularBase=vec3(0.,0.,0.);vec3 specularColor=vSpecularColor.rgb;
#else
float glossiness=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
vec3 finalDiffuse=clamp(baseColor.rgb,0.0,1.0);
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase*specularColor;
#else
vec3 finalSpecular=vec3(0.0);
#endif
#endif
vec4 color=vec4(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
#ifdef IMAGEPROCESSINGPOSTPROCESS
color.rgb=toLinearSpace(color.rgb);
#elif defined(IMAGEPROCESSING)
color.rgb=toLinearSpace(color.rgb);color=applyImageProcessing(color);
#endif
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStore[eb]||(q.ShadersStore[eb]=tb);var nb=[po,es,se,nc,n,ur,or,_t,to,hn,ii,pn,ll,A];for(let e of nb)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var rb={name:eb,shader:tb},ib=e({waterVertexShader:()=>cb});Z(),hs(),ps(),is(),ss(),pr(),ea(),U(),oc(),ut(),dr(),sr(),ls(),lr(),rs(),ot(),eo();var ab=`waterVertexShader`,ob=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef BUMP
varying vec2 vNormalUV;
#ifdef BUMPSUPERIMPOSE
varying vec2 vNormalUV2;
#endif
uniform mat4 normalMatrix;uniform vec2 vNormalInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<logDepthDeclaration>
uniform mat4 reflectionViewProjection;uniform vec2 windDirection;uniform float waveLength;uniform float time;uniform float windForce;uniform float waveHeight;uniform float waveSpeed;uniform float waveCount;varying vec3 vRefractionMapTexCoord;varying vec3 vReflectionMapTexCoord;
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef BUMP
if (vNormalInfos.x==0.)
{vNormalUV=vec2(normalMatrix*vec4((uv*1.0)/waveLength+time*windForce*windDirection,1.0,0.0));
#ifdef BUMPSUPERIMPOSE
vNormalUV2=vec2(normalMatrix*vec4((uv*0.721)/waveLength+time*1.2*windForce*windDirection,1.0,0.0));
#endif
}
else
{vNormalUV=vec2(normalMatrix*vec4((uv2*1.0)/waveLength+time*windForce*windDirection ,1.0,0.0));
#ifdef BUMPSUPERIMPOSE
vNormalUV2=vec2(normalMatrix*vec4((uv2*0.721)/waveLength+time*1.2*windForce*windDirection ,1.0,0.0));
#endif
}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
float finalWaveCount=1.0/(waveCount*0.5);
#ifdef USE_WORLD_COORDINATES
vec3 p=worldPos.xyz;
#else
vec3 p=position;
#endif
float newY=(sin(((p.x/finalWaveCount)+time*waveSpeed))*waveHeight*windDirection.x*5.0)
+ (cos(((p.z/finalWaveCount)+ time*waveSpeed))*waveHeight*windDirection.y*5.0);p.y+=abs(newY);
#ifdef USE_WORLD_COORDINATES
gl_Position=viewProjection*vec4(p,1.0);
#else
gl_Position=viewProjection*finalWorld*vec4(p,1.0);
#endif
#ifdef REFLECTION
vRefractionMapTexCoord.x=0.5*(gl_Position.w+gl_Position.x);vRefractionMapTexCoord.y=0.5*(gl_Position.w+gl_Position.y);vRefractionMapTexCoord.z=gl_Position.w;worldPos=reflectionViewProjection*finalWorld*vec4(position,1.0);vReflectionMapTexCoord.x=0.5*(worldPos.w+worldPos.x);vReflectionMapTexCoord.y=0.5*(worldPos.w+worldPos.y);vReflectionMapTexCoord.z=worldPos.w;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStore[ab]||(q.ShadersStore[ab]=ob);var sb=[ms,fs,as,os,ia,nc,n,to,r,rr,F,L,li,ec,S,ni];for(let e of sb)q.IncludesShadersStore[e.name]||(q.IncludesShadersStore[e.name]=e.shader);var cb={name:ab,shader:ob},lb=e({waterPixelShaderWGSL:()=>pb});Z(),rl(),ge(),on(),c(),it(),x(),il(),d(),h(),mr(),fc(),la(),hr();var ub=`waterPixelShader`,db=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
#ifdef SPECULARTERM
uniform vSpecularColor: vec4f;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<helperFunctions>
#include<imageProcessingDeclaration>
#include<imageProcessingFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#ifdef BUMP
varying vNormalUV: vec2f;
#ifdef BUMPSUPERIMPOSE
varying vNormalUV2: vec2f;
#endif
var normalSamplerSampler: sampler;var normalSampler: texture_2d<f32>;uniform vNormalInfos: vec2f;
#endif
var refractionSamplerSampler: sampler;var refractionSampler: texture_2d<f32>;var reflectionSamplerSampler: sampler;var reflectionSampler: texture_2d<f32>;const LOG2: f32=1.442695;uniform cameraPosition: vec3f;uniform waterColor: vec4f;uniform colorBlendFactor: f32;uniform waterColor2: vec4f;uniform colorBlendFactor2: f32;uniform bumpHeight: f32;uniform time: f32;varying vRefractionMapTexCoord: vec3f;varying vReflectionMapTexCoord: vec3f;
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(uniforms.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;
#ifdef BUMP
#ifdef BUMPSUPERIMPOSE
baseColor=0.6*textureSample(normalSampler,normalSamplerSampler,fragmentInputs.vNormalUV)+0.4*textureSample(normalSampler,normalSamplerSampler, vec2f(fragmentInputs.vNormalUV2.x,fragmentInputs.vNormalUV2.y));
#else
baseColor=textureSample(normalSampler,normalSamplerSampler,fragmentInputs.vNormalUV);
#endif
var bumpColor: vec3f=baseColor.rgb;
#ifdef ALPHATEST
if (baseColor.a<0.4) {discard;}
#endif
baseColor=vec4f(baseColor.rgb*uniforms.vNormalInfos.y,baseColor.a);
#else
var bumpColor: vec3f= vec3f(1.0);
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
baseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);
#endif
#ifdef NORMAL
var perturbation: vec2f=uniforms.bumpHeight*(baseColor.rg-0.5);
#ifdef BUMPAFFECTSREFLECTION
var normalW: vec3f=normalize(fragmentInputs.vNormalW+ vec3f(perturbation.x*8.0,0.0,perturbation.y*8.0));if (normalW.y<0.0) {normalW.y=-normalW.y;}
#else
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#endif
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);var perturbation: vec2f=uniforms.bumpHeight*( vec2f(1.0,1.0)-0.5);
#endif
#ifdef FRESNELSEPARATE
#ifdef REFLECTION
var projectedRefractionTexCoords: vec2f=clamp(fragmentInputs.vRefractionMapTexCoord.xy/fragmentInputs.vRefractionMapTexCoord.z+perturbation*0.5, vec2f(0.0), vec2f(1.0));var refractiveColor: vec4f=textureSample(refractionSampler,refractionSamplerSampler,projectedRefractionTexCoords);
#ifdef IS_REFRACTION_LINEAR
refractiveColor=vec4f(toGammaSpace(refractiveColor.rgb),refractiveColor.a);
#endif
var projectedReflectionTexCoords: vec2f= vec2f(
fragmentInputs.vReflectionMapTexCoord.x/fragmentInputs.vReflectionMapTexCoord.z+perturbation.x*0.3,
fragmentInputs.vReflectionMapTexCoord.y/fragmentInputs.vReflectionMapTexCoord.z+perturbation.y
);var reflectiveColor: vec4f=textureSample(reflectionSampler,reflectionSamplerSampler,projectedReflectionTexCoords);
#ifdef IS_REFLECTION_LINEAR
reflectiveColor=vec4f(toGammaSpace(reflectiveColor.rgb),reflectiveColor.a);
#endif
var upVector: vec3f= vec3f(0.0,1.0,0.0);var fresnelTerm: f32=clamp(abs(pow(dot(viewDirectionW,upVector),3.0)),0.05,0.65);var IfresnelTerm: f32=1.0-fresnelTerm;refractiveColor=uniforms.colorBlendFactor*uniforms.waterColor+(1.0-uniforms.colorBlendFactor)*refractiveColor;reflectiveColor=IfresnelTerm*uniforms.colorBlendFactor2*uniforms.waterColor+(1.0-uniforms.colorBlendFactor2*IfresnelTerm)*reflectiveColor;var combinedColor: vec4f=refractiveColor*fresnelTerm+reflectiveColor*IfresnelTerm;baseColor=combinedColor;
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var glossiness: f32=uniforms.vSpecularColor.a;var specularBase: vec3f= vec3f(0.,0.,0.);var specularColor: vec3f=uniforms.vSpecularColor.rgb;
#else
var glossiness: f32=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
var finalDiffuse: vec3f=clamp(baseColor.rgb,vec3f(0.0),vec3f(1.0));
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#ifdef SPECULARTERM
var finalSpecular: vec3f=specularBase*specularColor;
#else
var finalSpecular: vec3f= vec3f(0.0);
#endif
#else 
#ifdef REFLECTION
var projectedRefractionTexCoords: vec2f=clamp(fragmentInputs.vRefractionMapTexCoord.xy/fragmentInputs.vRefractionMapTexCoord.z+perturbation, vec2f(0.0), vec2f(1.0));var refractiveColor: vec4f=textureSample(refractionSampler,refractionSamplerSampler,projectedRefractionTexCoords);
#ifdef IS_REFRACTION_LINEAR
refractiveColor=vec4f(toGammaSpace(refractiveColor.rgb),refractiveColor.a);
#endif
var projectedReflectionTexCoords: vec2f=fragmentInputs.vReflectionMapTexCoord.xy/fragmentInputs.vReflectionMapTexCoord.z+perturbation;var reflectiveColor: vec4f=textureSample(reflectionSampler,reflectionSamplerSampler,projectedReflectionTexCoords);
#ifdef IS_REFLECTION_LINEAR
reflectiveColor=vec4f(toGammaSpace(reflectiveColor.rgb),reflectiveColor.a);
#endif
var upVector: vec3f= vec3f(0.0,1.0,0.0);var fresnelTerm: f32=max(dot(viewDirectionW,upVector),0.0);var combinedColor: vec4f=refractiveColor*fresnelTerm+reflectiveColor*(1.0-fresnelTerm);baseColor=uniforms.colorBlendFactor*uniforms.waterColor+(1.0-uniforms.colorBlendFactor)*combinedColor;
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;
#ifdef SPECULARTERM
var glossiness: f32=uniforms.vSpecularColor.a;var specularBase: vec3f= vec3f(0.,0.,0.);var specularColor: vec3f=uniforms.vSpecularColor.rgb;
#else
var glossiness: f32=0.;
#endif
#include<lightFragment>[0..maxSimultaneousLights]
var finalDiffuse: vec3f=clamp(baseColor.rgb,vec3f(0.0),vec3f(1.0));
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=fragmentInputs.vColor.a;
#endif
#ifdef SPECULARTERM
var finalSpecular: vec3f=specularBase*specularColor;
#else
var finalSpecular: vec3f= vec3f(0.0);
#endif
#endif
var color: vec4f= vec4f(finalDiffuse+finalSpecular,alpha);
#include<logDepthFragment>
#include<fogFragment>
#ifdef IMAGEPROCESSINGPOSTPROCESS
color=vec4f(toLinearSpaceVec3(color.rgb),color.a);
#elif defined(IMAGEPROCESSING)
color=vec4f(toLinearSpaceVec3(color.rgb),color.a);color=applyImageProcessing(color);
#endif
fragmentOutputs.color=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;q.ShadersStoreWGSL[ub]||(q.ShadersStoreWGSL[ub]=db);var fb=[ci,fe,gc,ao,lo,v,uc,K,tn,gi,ol,_r,go];for(let e of fb)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var pb={name:ub,shader:db},mb=e({waterVertexShaderWGSL:()=>e8});Z(),E(),cn(),j(),hi(),D(),lt(),k(),d(),s(),co(),_(),pi(),ac(),M(),nt(),st();var hb=`waterVertexShader`,gb=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#ifdef UV1
attribute uv: vec2f;
#endif
#ifdef UV2
attribute uv2: vec2f;
#endif
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef BUMP
varying vNormalUV: vec2f;
#ifdef BUMPSUPERIMPOSE
varying vNormalUV2: vec2f;
#endif
uniform normalMatrix: mat4x4f;uniform vNormalInfos: vec2f;
#endif
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#include<logDepthDeclaration>
uniform reflectionViewProjection: mat4x4f;uniform windDirection: vec2f;uniform waveLength: f32;uniform time: f32;uniform windForce: f32;uniform waveHeight: f32;uniform waveSpeed: f32;uniform waveCount: f32;varying vRefractionMapTexCoord: vec3f;varying vReflectionMapTexCoord: vec3f;
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#ifndef UV1
var uv: vec2f= vec2f(0.,0.);
#else
var uv: vec2f=vertexInputs.uv;
#endif
#ifndef UV2
var uv2: vec2f= vec2f(0.,0.);
#else
var uv2: vec2f=vertexInputs.uv2;
#endif
#ifdef BUMP
if (uniforms.vNormalInfos.x==0.)
{vertexOutputs.vNormalUV=(uniforms.normalMatrix* vec4f((uv*1.0)/uniforms.waveLength+uniforms.time*uniforms.windForce*uniforms.windDirection,1.0,0.0)).xy;
#ifdef BUMPSUPERIMPOSE
vertexOutputs.vNormalUV2=(uniforms.normalMatrix* vec4f((uv*0.721)/uniforms.waveLength+uniforms.time*1.2*uniforms.windForce*uniforms.windDirection,1.0,0.0)).xy;
#endif
}
else
{vertexOutputs.vNormalUV=(uniforms.normalMatrix* vec4f((uv2*1.0)/uniforms.waveLength+uniforms.time*uniforms.windForce*uniforms.windDirection,1.0,0.0)).xy;
#ifdef BUMPSUPERIMPOSE
vertexOutputs.vNormalUV2=(uniforms.normalMatrix* vec4f((uv2*0.721)/uniforms.waveLength+uniforms.time*1.2*uniforms.windForce*uniforms.windDirection,1.0,0.0)).xy;
#endif
}
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
var finalWaveCount: f32=1.0/(uniforms.waveCount*0.5);
#ifdef USE_WORLD_COORDINATES
var p: vec3f=worldPos.xyz;
#else
var p: vec3f=vertexInputs.position;
#endif
var newY: f32=(sin(((p.x/finalWaveCount)+uniforms.time*uniforms.waveSpeed))*uniforms.waveHeight*uniforms.windDirection.x*5.0)
+ (cos(((p.z/finalWaveCount)+uniforms.time*uniforms.waveSpeed))*uniforms.waveHeight*uniforms.windDirection.y*5.0);p.y=p.y+abs(newY);
#ifdef USE_WORLD_COORDINATES
vertexOutputs.position=uniforms.viewProjection* vec4f(p,1.0);
#else
vertexOutputs.position=uniforms.viewProjection*finalWorld* vec4f(p,1.0);
#endif
#ifdef REFLECTION
vertexOutputs.vRefractionMapTexCoord=vec3f(
0.5*(vertexOutputs.position.w+vertexOutputs.position.x),
0.5*(vertexOutputs.position.w+vertexOutputs.position.y),
vertexOutputs.position.w
);worldPos=uniforms.reflectionViewProjection*finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.vReflectionMapTexCoord=vec3f(
0.5*(worldPos.w+worldPos.x),
0.5*(worldPos.w+worldPos.y),
worldPos.w
);
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;q.ShadersStoreWGSL[hb]||(q.ShadersStoreWGSL[hb]=gb);var _b=[gn,O,B,mi,_n,t,ln,K,io,rt,b,fi,ht,le,so,C];for(let e of _b)q.IncludesShadersStoreWGSL[e.name]||(q.IncludesShadersStoreWGSL[e.name]=e.shader);var e8={name:hb,shader:gb};export{e_ as t};