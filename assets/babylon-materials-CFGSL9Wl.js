import{$ut as i,A8 as e,AM as t,AN as n,Ast as r,BA as a,BN as o,BS as s,But as c,C5 as l,CI as u,CM as d,CN as f,Cj as p,Cut as m,D8 as h,DM as g,DS as _,Dlt as ee,Dst as te,E8 as v,EM as y,ES as b,Eit as x,Elt as S,Est as ne,Eut as C,F8 as w,FM as T,FN as E,Fet as re,Fft as D,GM as O,GS as ie,Gst as ae,H8 as k,HM as A,HQ as oe,I8 as j,IM as se,IN as M,Ilt as N,Int as ce,Iut as le,JM as P,Jft as F,Jit as ue,KM as I,Knt as de,Kst as fe,LM as pe,LN as L,Llt as R,Lnt as me,Lst as z,Lut as he,M1 as ge,M2 as _e,MM as B,MN as et,Met as tt,Mit as nt,NM as V,NN as rt,Nut as it,O7 as at,O8 as ot,OM as st,OS as ct,Olt as lt,PM as H,PN as ut,Pft as U,Put as dt,Qit as ft,RN as pt,Rut as mt,S5 as ht,SI as gt,SN as _t,T8 as en,TI as tn,TM as nn,TN as rn,Tft as an,Tit as on,Tlt as W,Trt as sn,Tut as G,U8 as cn,UM as ln,UO as un,UQ as dn,Uit as fn,Uj as pn,Uot as mn,Uut as hn,V8 as gn,VN as _n,VS as er,Vit as tr,Vlt as nr,Vot as rr,W8 as ir,WM as ar,Wit as or,Wj as sr,Wrt as cr,Wst as lr,Wut as ur,XA as dr,XX as fr,Xft as pr,Xlt as mr,YA as hr,YM as K,Ylt as q,ZX as gr,Zlt as _r,_M as ei,_N as ti,_at as ni,a5 as ri,aF as ii,aM as ai,aN as oi,aut as si,bI as ci,bM as li,bat as ui,c5 as di,cI as fi,cN as pi,cct as mi,crt as hi,dat as gi,drt as _i,eF as ea,eN as ta,eit as na,fI as ra,fN as ia,g5 as aa,gM as oa,gN as sa,gat as ca,h5 as la,h9 as ua,hI as da,hM as fa,hN as pa,hat as ma,i5 as ha,iF as ga,iM as _a,iN as eo,int as to,iut as J,jN as no,jet as ro,jit as io,jst as ao,k8 as oo,kA as so,kM as co,kS as lo,kut as uo,lI as fo,lN as po,lrt as mo,m5 as ho,mI as go,mN as _o,mat as Y,n5 as es,nZ as ts,ndt as ns,nut as X,o5 as rs,oI as is,oN as as,oct as os,p5 as ss,p9 as cs,pI as ls,pN as us,pat as ds,pc,pj as ps,qA as ms,qM as hs,qS as gs,qnt as _s,r5 as ec,rZ as tc,rat as nc,rut as Z,s5 as rc,sI as ic,sN as ac,t5 as oc,tF as sc,tN as cc,tat as lc,tut as Q,urt as uc,vM as dc,vN as fc,w5 as fs,wI as mc,wM as hc,wN as gc,wj as _c,wrt as el,wut as tl,x5 as nl,xI as rl,xtt as il,yM as al,yN as ol,zA as sl,zN as cl,zlt as $,zut as ll}from"./babylon-accessibility--7K2Pnc5.js";import"./babylon-addons-CkkH_6ct.js";D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var ul=`cellPixelShader`,dl=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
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
}`;U.ShadersStore[ul]||(U.ShadersStore[ul]=dl);var fl=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of fl)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var pl={name:ul,shader:dl};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),hs(),ar(),_a(),A();var ml=`cellVertexShader`,hl=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[ml]||(U.ShadersStore[ml]=hl);var gl=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,I,O,ai,ln];for(let e of gl)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var _l={name:ml,shader:hl};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var eu=`cellPixelShader`,tu=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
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
`;U.ShadersStoreWGSL[eu]||(U.ShadersStoreWGSL[eu]=tu);var nu=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of nu)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var ru={name:eu,shader:tu};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),E(),et(),pn(),n();var iu=`cellVertexShader`,au=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[iu]||(U.ShadersStoreWGSL[iu]=au);var ou=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,ut,rt,sr,no];for(let e of ou)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var su={name:iu,shader:au};D(),u(),P(),hc(),rl(),dr(),ei(),oa(),lo();var cu=`firePixelShader`,lu=`precision highp float;uniform vec4 vEyePosition;varying vec3 vPositionW;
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
}`;U.ShadersStore[cu]||(U.ShadersStore[cu]=lu);var uu=[gt,K,d,ci,hr,dc,fa,ct];for(let e of uu)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var du={name:cu,shader:lu};D(),fs(),ht(),ss(),aa(),P(),cc(),rc(),rs(),ha(),es(),A(),hs(),_a();var fu=`fireVertexShader`,pu=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[fu]||(U.ShadersStore[fu]=pu);var mu=[l,nl,ho,la,K,ta,di,ri,ec,oc,ln,I,ai];for(let e of mu)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var hu={name:fu,shader:pu};D(),da(),M(),us(),ls(),_c(),as(),oi(),_();var gu=`firePixelShader`,_u=`uniform vEyePosition: vec4f;varying vPositionW: vec3f;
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
`;U.ShadersStoreWGSL[gu]||(U.ShadersStoreWGSL[gu]=_u);var ed=[go,L,ia,ra,p,ac,eo,b];for(let e of ed)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var td={name:gu,shader:_u};D(),ir(),k(),w(),fo(),M(),_n(),oo(),ot(),v(),ic(),n(),E(),pn();var nd=`fireVertexShader`,rd=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[nd]||(U.ShadersStoreWGSL[nd]=rd);var id=[cn,gn,j,fi,L,o,e,h,en,is,no,ut,sr];for(let e of id)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var ad={name:nd,shader:rd};D(),tn(),H(),B(),P(),co(),g(),hc(),u(),rl(),dr(),al(),ei(),oa(),lo();var od=`furPixelShader`,sd=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 furColor;uniform float furLength;varying vec3 vPositionW;varying float vfur_length;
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
}`;U.ShadersStore[od]||(U.ShadersStore[od]=sd);var cd=[mc,T,V,K,t,st,d,gt,ci,hr,li,dc,fa,ct];for(let e of cd)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var ld={name:od,shader:sd};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar(),_a();var ud=`furVertexShader`,dd=`precision highp float;attribute vec3 position;attribute vec3 normal;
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
`;U.ShadersStore[ud]||(U.ShadersStore[ud]=dd);var fd=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,ln,I,O,ai];for(let e of fd)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var pd={name:ud,shader:dd};D(),tc(),_t(),M(),fc(),sa(),us(),da(),ls(),_c(),pi(),as(),oi(),_();var md=`furPixelShader`,hd=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;uniform furColor: vec4f;uniform furLength: f32;varying vPositionW: vec3f;varying vfur_length: f32;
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
`;U.ShadersStoreWGSL[md]||(U.ShadersStoreWGSL[md]=hd);var gd=[ts,f,L,ol,ti,ia,go,ra,p,po,ac,eo,b];for(let e of gd)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var _d={name:md,shader:hd};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et(),pn();var ef=`furVertexShader`,tf=`attribute position: vec3f;attribute normal: vec3f;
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
`;U.ShadersStoreWGSL[ef]||(U.ShadersStoreWGSL[ef]=tf);var nf=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,no,ut,rt,sr];for(let e of nf)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var rf={name:ef,shader:tf};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var af=`gradientPixelShader`,of=`precision highp float;uniform vec4 vEyePosition;uniform vec4 topColor;uniform vec4 bottomColor;uniform float offset;uniform float scale;uniform float smoothness;varying vec3 vPositionW;varying vec3 vPosition;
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
`;U.ShadersStore[af]||(U.ShadersStore[af]=of);var sf=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of sf)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var cf={name:af,shader:of};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar(),_a();var lf=`gradientVertexShader`,uf=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[lf]||(U.ShadersStore[lf]=uf);var df=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,ln,I,O,ai];for(let e of df)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var ff={name:lf,shader:uf};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var pf=`gradientPixelShader`,mf=`uniform vEyePosition: vec4f;uniform topColor: vec4f;uniform bottomColor: vec4f;uniform offset: f32;uniform scale: f32;uniform smoothness: f32;varying vPositionW: vec3f;varying vPosition: vec3f;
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
`;U.ShadersStoreWGSL[pf]||(U.ShadersStoreWGSL[pf]=mf);var hf=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of hf)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var gf={name:pf,shader:mf};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et(),pn();var _f=`gradientVertexShader`,ep=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[_f]||(U.ShadersStoreWGSL[_f]=ep);var tp=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,no,ut,rt,sr];for(let e of tp)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var np={name:_f,shader:ep};D(),u(),P(),hc(),rl(),oa(),ei(),lo();var rp=`gridPixelShader`,ip=`#extension GL_OES_standard_derivatives : enable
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
`;U.ShadersStore[rp]||(U.ShadersStore[rp]=ip);var ap=[gt,K,d,ci,fa,dc,ct];for(let e of ap)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var op={name:rp,shader:ip};D(),ss(),ga(),ea(),P(),cc(),aa(),rc(),hs(),es(),A();var sp=`gridVertexShader`,cp=`precision highp float;attribute vec3 position;attribute vec3 normal;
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
}`;U.ShadersStore[sp]||(U.ShadersStore[sp]=cp);var lp=[ho,ii,sc,K,ta,la,di,I,oc,ln];for(let e of lp)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var up={name:sp,shader:cp};D(),da(),M(),us(),ls(),oi(),as(),_();var dp=`gridPixelShader`,fp=`#define SQRT2 1.41421356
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
`;U.ShadersStoreWGSL[dp]||(U.ShadersStoreWGSL[dp]=fp);var pp=[go,L,ia,ra,eo,ac,b];for(let e of pp)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var mp={name:dp,shader:fp};D(),w(),fr(),M(),_n(),fo(),oo(),E(),ic(),n();var hp=`gridVertexShader`,gp=`attribute position: vec3f;attribute normal: vec3f;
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
`;U.ShadersStoreWGSL[hp]||(U.ShadersStoreWGSL[hp]=gp);var _p=[j,gr,L,o,fi,e,ut,is,no];for(let e of _p)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var em={name:hp,shader:gp};si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var tm=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.NDOTL=!0,this.CUSTOMUSERLIGHTING=!0,this.CELLBASIC=!0,this.DEPTHPREPASS=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},nm=(()=>{var e,t,n,r,i;let a=uc,o,s=[],c=[],l,u=[],d=[],f,p=[],m=[],h,g=[],_=[],ee,te=[],v=[],y,b=[],S=[],ne,C=[],w=[],T,E=[],re=[],D,O=[],ie=[];return e=class extends a{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get computeHighLevel(){return Q(this,n,`f`)}set computeHighLevel(e){X(this,n,e,`f`)}get disableLighting(){return Q(this,r,`f`)}set disableLighting(e){X(this,r,e,`f`)}get maxSimultaneousLights(){return Q(this,i,`f`)}set maxSimultaneousLights(e){X(this,i,e,`f`)}constructor(e,a,o=!1){super(e,a,void 0,o),this._diffuseTexture=J(this,s,void 0),t.set(this,(J(this,c),J(this,u,void 0))),this.diffuseColor=(J(this,d),J(this,p,new G(1,1,1))),this._computeHighLevel=(J(this,m),J(this,g,!1)),n.set(this,(J(this,_),J(this,te,void 0))),this._disableLighting=(J(this,v),J(this,b,!1)),r.set(this,(J(this,S),J(this,C,void 0))),this._maxSimultaneousLights=(J(this,w),J(this,E,4)),i.set(this,(J(this,re),J(this,O,void 0))),J(this,ie)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new tm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._diffuseTexture&&Y.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(a.CELLBASIC=!this.computeHighLevel,nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],u=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`cell`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights-1},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),ni(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this._maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return super.hasTexture(e)?!0:this._diffuseTexture===e}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),super.dispose(e)}getClassName(){return`CellMaterial`}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.CellMaterial`,e}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;o=[q(`diffuseTexture`)],l=[N(`_markAllSubMeshesAsTexturesDirty`)],f=[nr(`diffuse`)],h=[$(`computeHighLevel`)],ee=[N(`_markAllSubMeshesAsTexturesDirty`)],y=[$(`disableLighting`)],ne=[N(`_markAllSubMeshesAsLightsDirty`)],T=[$(`maxSimultaneousLights`)],D=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,l,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},u,d),Z(e,null,ee,{kind:`accessor`,name:`computeHighLevel`,static:!1,private:!1,access:{has:e=>`computeHighLevel`in e,get:e=>e.computeHighLevel,set:(e,t)=>{e.computeHighLevel=t}},metadata:t},te,v),Z(e,null,ne,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},C,w),Z(e,null,D,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},O,ie),Z(null,null,o,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},s,c),Z(null,null,f,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},p,m),Z(null,null,h,{kind:`field`,name:`_computeHighLevel`,static:!1,private:!1,access:{has:e=>`_computeHighLevel`in e,get:e=>e._computeHighLevel,set:(e,t)=>{e._computeHighLevel=t}},metadata:t},g,_),Z(null,null,y,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},b,S),Z(null,null,T,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},E,re),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./cell.vertex-CjdL2D2Q.js`),[],import.meta.url),F(()=>import(`./cell.fragment-zYlfZ7kA.js`),[],import.meta.url)],()=>[F(()=>import(`./cell.vertex-DK-9Pe06.js`),[],import.meta.url),F(()=>import(`./cell.fragment-CklhBj3N.js`),[],import.meta.url)]),e})();hn(`BABYLON.CellMaterial`,nm),ns(),lt(),mi(),ae(),r(),ao(),cs(),ur(),uo(),ie(),gs();var rm=class{constructor(){}},im=class e extends to{AttachAfterBind(e,t){if(this._newUniformInstances)for(let e in this._newUniformInstances){let n=e.toString().split(`-`);n[0]==`vec2`?t.setVector2(n[1],this._newUniformInstances[e]):n[0]==`vec3`?this._newUniformInstances[e]instanceof G?t.setColor3(n[1],this._newUniformInstances[e]):t.setVector3(n[1],this._newUniformInstances[e]):n[0]==`vec4`?(this._newUniformInstances[e]instanceof C?t.setDirectColor4(n[1],this._newUniformInstances[e]):t.setVector4(n[1],this._newUniformInstances[e]),t.setVector4(n[1],this._newUniformInstances[e])):n[0]==`mat4`?t.setMatrix(n[1],this._newUniformInstances[e]):n[0]==`float`&&t.setFloat(n[1],this._newUniformInstances[e])}if(this._newSamplerInstances)for(let e in this._newSamplerInstances){let n=e.toString().split(`-`);n[0]==`sampler2D`&&this._newSamplerInstances[e].isReady&&this._newSamplerInstances[e].isReady()&&t.setTexture(n[1],this._newSamplerInstances[e])}}ReviewUniform(e,t){if(e==`uniform`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)==-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));if(e==`sampler`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)!=-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));return t}Builder(e,t,n,r,i,a){a&&this._customAttributes&&this._customAttributes.length>0&&a.push(...this._customAttributes),this.ReviewUniform(`uniform`,t),this.ReviewUniform(`sampler`,r);let o=this._createdShaderName;return an.ShadersStore[o+`VertexShader`]&&an.ShadersStore[o+`PixelShader`]||(an.ShadersStore[o+`VertexShader`]=this._injectCustomCode(this.VertexShader,`vertex`),an.ShadersStore[o+`PixelShader`]=this._injectCustomCode(this.FragmentShader,`fragment`)),o}_injectCustomCode(e,t){let n=this._getCustomCode(t);for(let t in n){let r=n[t];if(r&&r.length>0){let n=`#define `+t;e=e.replace(n,`
`+r+`
`+n)}}return e}_getCustomCode(e){return e===`vertex`?{CUSTOM_VERTEX_BEGIN:this.CustomParts.Vertex_Begin,CUSTOM_VERTEX_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Vertex_Definitions||``),CUSTOM_VERTEX_MAIN_BEGIN:this.CustomParts.Vertex_MainBegin,CUSTOM_VERTEX_UPDATE_POSITION:this.CustomParts.Vertex_Before_PositionUpdated,CUSTOM_VERTEX_UPDATE_NORMAL:this.CustomParts.Vertex_Before_NormalUpdated,CUSTOM_VERTEX_MAIN_END:this.CustomParts.Vertex_MainEnd,CUSTOM_VERTEX_UPDATE_WORLDPOS:this.CustomParts.Vertex_After_WorldPosComputed}:{CUSTOM_FRAGMENT_BEGIN:this.CustomParts.Fragment_Begin,CUSTOM_FRAGMENT_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Fragment_Definitions||``),CUSTOM_FRAGMENT_MAIN_BEGIN:this.CustomParts.Fragment_MainBegin,CUSTOM_FRAGMENT_UPDATE_DIFFUSE:this.CustomParts.Fragment_Custom_Diffuse,CUSTOM_FRAGMENT_UPDATE_ALPHA:this.CustomParts.Fragment_Custom_Alpha,CUSTOM_FRAGMENT_BEFORE_LIGHTS:this.CustomParts.Fragment_Before_Lights,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:this.CustomParts.Fragment_Before_FragColor,CUSTOM_FRAGMENT_MAIN_END:this.CustomParts.Fragment_MainEnd,CUSTOM_FRAGMENT_BEFORE_FOG:this.CustomParts.Fragment_Before_Fog}}constructor(t,n){super(t,n,!0),this.CustomParts=new rm,this.customShaderNameResolve=this.Builder,this.FragmentShader=an.ShadersStore.defaultPixelShader,this.VertexShader=an.ShadersStore.defaultVertexShader,e.ShaderIndexer++,this._createdShaderName=`custom_`+e.ShaderIndexer}_afterBind(e,t=null,n){if(t){this.AttachAfterBind(e,t);try{super._afterBind(e,t,n)}catch{}}}AddUniform(e,t,n){return this._customUniform||(this._customUniform=[],this._newUniforms=[],this._newSamplerInstances={},this._newUniformInstances={}),n&&(t.indexOf(`sampler`)==-1?this._newUniformInstances[t+`-`+e]=n:this._newSamplerInstances[t+`-`+e]=n),this._customUniform.push(`uniform `+t+` `+e+`;`),this._newUniforms.push(e),this}AddAttribute(e){return this._customAttributes||=[],this._customAttributes.push(e),this}Fragment_Begin(e){return this.CustomParts.Fragment_Begin=e,this}Fragment_Definitions(e){return this.CustomParts.Fragment_Definitions=e,this}Fragment_MainBegin(e){return this.CustomParts.Fragment_MainBegin=e,this}Fragment_MainEnd(e){return this.CustomParts.Fragment_MainEnd=e,this}Fragment_Custom_Diffuse(e){return this.CustomParts.Fragment_Custom_Diffuse=e.replace(`result`,`diffuseColor`),this}Fragment_Custom_Alpha(e){return this.CustomParts.Fragment_Custom_Alpha=e.replace(`result`,`alpha`),this}Fragment_Before_Lights(e){return this.CustomParts.Fragment_Before_Lights=e,this}Fragment_Before_Fog(e){return this.CustomParts.Fragment_Before_Fog=e,this}Fragment_Before_FragColor(e){return this.CustomParts.Fragment_Before_FragColor=e.replace(`result`,`color`),this}Vertex_Begin(e){return this.CustomParts.Vertex_Begin=e,this}Vertex_Definitions(e){return this.CustomParts.Vertex_Definitions=e,this}Vertex_MainBegin(e){return this.CustomParts.Vertex_MainBegin=e,this}Vertex_Before_PositionUpdated(e){return this.CustomParts.Vertex_Before_PositionUpdated=e.replace(`result`,`positionUpdated`),this}Vertex_Before_NormalUpdated(e){return this.CustomParts.Vertex_Before_NormalUpdated=e.replace(`result`,`normalUpdated`),this}Vertex_After_WorldPosComputed(e){return this.CustomParts.Vertex_After_WorldPosComputed=e,this}Vertex_MainEnd(e){return this.CustomParts.Vertex_MainEnd=e,this}};im.ShaderIndexer=1,hn(`BABYLON.CustomMaterial`,im),pe(),y(),ao(),ce(),ur(),dn(),uo(),ps(),ms();var am=class{constructor(){}},om=class e extends me{AttachAfterBind(e,t){if(this._newUniformInstances)for(let e in this._newUniformInstances){let n=e.toString().split(`-`);n[0]==`vec2`?t.setVector2(n[1],this._newUniformInstances[e]):n[0]==`vec3`?this._newUniformInstances[e]instanceof G?t.setColor3(n[1],this._newUniformInstances[e]):t.setVector3(n[1],this._newUniformInstances[e]):n[0]==`vec4`?(this._newUniformInstances[e]instanceof C?t.setDirectColor4(n[1],this._newUniformInstances[e]):t.setVector4(n[1],this._newUniformInstances[e]),t.setVector4(n[1],this._newUniformInstances[e])):n[0]==`mat4`?t.setMatrix(n[1],this._newUniformInstances[e]):n[0]==`float`&&t.setFloat(n[1],this._newUniformInstances[e])}if(this._newSamplerInstances)for(let e in this._newSamplerInstances){let n=e.toString().split(`-`);n[0]==`sampler2D`&&this._newSamplerInstances[e].isReady&&this._newSamplerInstances[e].isReady()&&t.setTexture(n[1],this._newSamplerInstances[e])}}ReviewUniform(e,t){if(e==`uniform`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)==-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));if(e==`sampler`&&this._newUniforms)for(let e=0;e<this._newUniforms.length;e++)this._customUniform[e].indexOf(`sampler`)!=-1&&t.push(this._newUniforms[e].replace(/\[\d*\]/g,``));return t}Builder(e,t,n,r,i,a,o){if(o){let e=o.processFinalCode;o.processFinalCode=(t,n)=>{if(t===`vertex`)return e?e(t,n):n;let r=new oe(n);return r.inlineToken=`#define pbr_inline`,r.processCode(),e?e(t,r.code):r.code}}a&&this._customAttributes&&this._customAttributes.length>0&&a.push(...this._customAttributes),this.ReviewUniform(`uniform`,t),this.ReviewUniform(`sampler`,r);let s=this._createdShaderName;return an.ShadersStore[s+`VertexShader`]&&an.ShadersStore[s+`PixelShader`]||(an.ShadersStore[s+`VertexShader`]=this._injectCustomCode(this.VertexShader,`vertex`),an.ShadersStore[s+`PixelShader`]=this._injectCustomCode(this.FragmentShader,`fragment`)),s}_injectCustomCode(e,t){let n=this._getCustomCode(t);for(let t in n){let r=n[t];if(r&&r.length>0){let n=`#define `+t;e=e.replace(n,`
`+r+`
`+n)}}return e}_getCustomCode(e){return e===`vertex`?{CUSTOM_VERTEX_BEGIN:this.CustomParts.Vertex_Begin,CUSTOM_VERTEX_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Vertex_Definitions||``),CUSTOM_VERTEX_MAIN_BEGIN:this.CustomParts.Vertex_MainBegin,CUSTOM_VERTEX_UPDATE_POSITION:this.CustomParts.Vertex_Before_PositionUpdated,CUSTOM_VERTEX_UPDATE_NORMAL:this.CustomParts.Vertex_Before_NormalUpdated,CUSTOM_VERTEX_MAIN_END:this.CustomParts.Vertex_MainEnd,CUSTOM_VERTEX_UPDATE_WORLDPOS:this.CustomParts.Vertex_After_WorldPosComputed}:{CUSTOM_FRAGMENT_BEGIN:this.CustomParts.Fragment_Begin,CUSTOM_FRAGMENT_MAIN_BEGIN:this.CustomParts.Fragment_MainBegin,CUSTOM_FRAGMENT_DEFINITIONS:(this._customUniform?.join(`
`)||``)+(this.CustomParts.Fragment_Definitions||``),CUSTOM_FRAGMENT_UPDATE_ALBEDO:this.CustomParts.Fragment_Custom_Albedo,CUSTOM_FRAGMENT_UPDATE_ALPHA:this.CustomParts.Fragment_Custom_Alpha,CUSTOM_FRAGMENT_BEFORE_LIGHTS:this.CustomParts.Fragment_Before_Lights,CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS:this.CustomParts.Fragment_Custom_MetallicRoughness,CUSTOM_FRAGMENT_UPDATE_MICROSURFACE:this.CustomParts.Fragment_Custom_MicroSurface,CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION:this.CustomParts.Fragment_Before_FinalColorComposition,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:this.CustomParts.Fragment_Before_FragColor,CUSTOM_FRAGMENT_MAIN_END:this.CustomParts.Fragment_MainEnd,CUSTOM_FRAGMENT_BEFORE_FOG:this.CustomParts.Fragment_Before_Fog}}constructor(t,n){super(t,n,!0),this._customEffects=new Set,this.CustomParts=new am,this.customShaderNameResolve=this.Builder,this.FragmentShader=an.ShadersStore.pbrPixelShader,this.VertexShader=an.ShadersStore.pbrVertexShader,this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockAlbedoOpacity>/g,an.IncludesShadersStore.pbrBlockAlbedoOpacity),this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockReflectivity>/g,an.IncludesShadersStore.pbrBlockReflectivity),this.FragmentShader=this.FragmentShader.replace(/#include<pbrBlockFinalColorComposition>/g,an.IncludesShadersStore.pbrBlockFinalColorComposition),e.ShaderIndexer++,this._createdShaderName=`custompbr_`+e.ShaderIndexer,this.onEffectCreatedObservable.add(({effect:e,subMesh:t})=>{let n=t?.effect;this._isCreatedShaderEffect(e)&&this._customEffects.add(e),(!this.allowShaderHotSwapping||e.isReady())&&n&&n!==e&&this._isCreatedShaderEffect(n)&&(n.dispose(),n.isDisposed&&this._customEffects.delete(n))})}_isCreatedShaderEffect(e){return e._key.startsWith(this._createdShaderName+`+`)}dispose(e,t){delete an.ShadersStore[this._createdShaderName+`VertexShader`],delete an.ShadersStore[this._createdShaderName+`PixelShader`],super.dispose(e,t),this._customEffects.forEach(e=>{e.dispose(!0)}),this._customEffects.clear()}_afterBind(e,t=null,n){if(t){this.AttachAfterBind(e,t);try{super._afterBind(e,t,n)}catch{}}}AddUniform(e,t,n){return this._customUniform||(this._customUniform=[],this._newUniforms=[],this._newSamplerInstances={},this._newUniformInstances={}),n&&(t.indexOf(`sampler`)==-1?this._newUniformInstances[t+`-`+e]=n:this._newSamplerInstances[t+`-`+e]=n),this._customUniform.push(`uniform `+t+` `+e+`;`),this._newUniforms.push(e),this}AddAttribute(e){return this._customAttributes||=[],this._customAttributes.push(e),this}Fragment_Begin(e){return this.CustomParts.Fragment_Begin=e,this}Fragment_Definitions(e){return this.CustomParts.Fragment_Definitions=e,this}Fragment_MainBegin(e){return this.CustomParts.Fragment_MainBegin=e,this}Fragment_Custom_Albedo(e){return this.CustomParts.Fragment_Custom_Albedo=e.replace(`result`,`surfaceAlbedo`),this}Fragment_Custom_Alpha(e){return this.CustomParts.Fragment_Custom_Alpha=e.replace(`result`,`alpha`),this}Fragment_Before_Lights(e){return this.CustomParts.Fragment_Before_Lights=e,this}Fragment_Custom_MetallicRoughness(e){return this.CustomParts.Fragment_Custom_MetallicRoughness=e,this}Fragment_Custom_MicroSurface(e){return this.CustomParts.Fragment_Custom_MicroSurface=e,this}Fragment_Before_Fog(e){return this.CustomParts.Fragment_Before_Fog=e,this}Fragment_Before_FinalColorComposition(e){return this.CustomParts.Fragment_Before_FinalColorComposition=e,this}Fragment_Before_FragColor(e){return this.CustomParts.Fragment_Before_FragColor=e.replace(`result`,`color`),this}Fragment_MainEnd(e){return this.CustomParts.Fragment_MainEnd=e,this}Vertex_Begin(e){return this.CustomParts.Vertex_Begin=e,this}Vertex_Definitions(e){return this.CustomParts.Vertex_Definitions=e,this}Vertex_MainBegin(e){return this.CustomParts.Vertex_MainBegin=e,this}Vertex_Before_PositionUpdated(e){return this.CustomParts.Vertex_Before_PositionUpdated=e.replace(`result`,`positionUpdated`),this}Vertex_Before_NormalUpdated(e){return this.CustomParts.Vertex_Before_NormalUpdated=e.replace(`result`,`normalUpdated`),this}Vertex_After_WorldPosComputed(e){return this.CustomParts.Vertex_After_WorldPosComputed=e,this}Vertex_MainEnd(e){return this.CustomParts.Vertex_MainEnd=e,this}};om.ShaderIndexer=1,hn(`BABYLON.PBRCustomMaterial`,om),si(),R(),S(),uo(),re(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var sm=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.UV1=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.BonesPerMesh=0,this.NUM_BONE_INFLUENCERS=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},cm=(()=>{var e,t,n,r;let i=uc,a,o=[],s=[],c,l=[],u=[],d,f=[],p=[],m,h=[],g=[],_,te=[],v=[],y,b=[],S=[],ne,C=[],w=[],T,E=[],re=[];return e=class extends i{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get distortionTexture(){return Q(this,n,`f`)}set distortionTexture(e){X(this,n,e,`f`)}get opacityTexture(){return Q(this,r,`f`)}set opacityTexture(e){X(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=J(this,o,void 0),t.set(this,(J(this,s),J(this,l,void 0))),this._distortionTexture=(J(this,u),J(this,f,void 0)),n.set(this,(J(this,p),J(this,h,void 0))),this._opacityTexture=(J(this,g),J(this,te,void 0)),r.set(this,(J(this,v),J(this,b,void 0))),this.diffuseColor=(J(this,S),J(this,C,new G(1,1,1))),this.speed=(J(this,w),J(this,E,1)),this._scaledDiffuse=(J(this,re),new G),this._lastTime=0}needAlphaBlending(){return!1}needAlphaTesting(){return!0}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new sm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,this._diffuseTexture&&Y.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(a.ALPHATEST=!!this._opacityTexture,a._areMiscDirty&&(a.POINTSIZE=this.pointsCloud||o.forcePointsCloud,a.FOG=o.fogEnabled&&t.applyFog&&o.fogMode!==mn.FOGMODE_NONE&&this.fogEnabled,a.LOGARITHMICDEPTH=this._useLogarithmicDepth),ft(o,s,this,a,!!r),ue(t,a,!1,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.UV1&&i.push(z.UVKind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=[`world`,`view`,`viewProjection`,`vEyePosition`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`time`,`speed`];ca(c);let l=a.toString();n.setEffect(o.getEngine().createEffect(`fire`,{attributes:i,uniformsNames:c,uniformBuffersNames:[],samplers:[`diffuseSampler`,`distortionSampler`,`opacitySampler`],defines:l,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:null,maxSimultaneousLights:4,transformFeedbackVaryings:null,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix()),this._activeEffect.setTexture(`distortionSampler`,this._distortionTexture),this._activeEffect.setTexture(`opacitySampler`,this._opacityTexture)),ni(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this._scaledDiffuse,this.alpha*t.visibility),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._lastTime+=r.getEngine().getDeltaTime(),this._activeEffect.setFloat(`time`,this._lastTime),this._activeEffect.setFloat(`speed`,this.speed),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),this._distortionTexture&&this._distortionTexture.animations&&this._distortionTexture.animations.length>0&&e.push(this._distortionTexture),this._opacityTexture&&this._opacityTexture.animations&&this._opacityTexture.animations.length>0&&e.push(this._opacityTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),this._distortionTexture&&e.push(this._distortionTexture),this._opacityTexture&&e.push(this._opacityTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this._diffuseTexture===e||this._distortionTexture===e||this._opacityTexture===e)}getClassName(){return`FireMaterial`}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),this._distortionTexture&&this._distortionTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.FireMaterial`,e.diffuseColor=this.diffuseColor.asArray(),e.speed=this.speed,this._diffuseTexture&&(e._diffuseTexture=this._diffuseTexture.serialize()),this._distortionTexture&&(e._distortionTexture=this._distortionTexture.serialize()),this._opacityTexture&&(e._opacityTexture=this._opacityTexture.serialize()),e}static Parse(t,n,r){let i=new e(t.name,n);return i.diffuseColor=G.FromArray(t.diffuseColor),i.speed=t.speed,i.alpha=t.alpha,i.id=t.id,ee.AddTagsTo(i,t.tags),i.backFaceCulling=t.backFaceCulling,i.wireframe=t.wireframe,t._diffuseTexture&&(i._diffuseTexture=na.Parse(t._diffuseTexture,n,r)),t._distortionTexture&&(i._distortionTexture=na.Parse(t._distortionTexture,n,r)),t._opacityTexture&&(i._opacityTexture=na.Parse(t._opacityTexture,n,r)),i}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[q(`diffuseTexture`)],c=[N(`_markAllSubMeshesAsTexturesDirty`)],d=[q(`distortionTexture`)],m=[N(`_markAllSubMeshesAsTexturesDirty`)],_=[q(`opacityTexture`)],y=[N(`_markAllSubMeshesAsTexturesDirty`)],ne=[nr(`diffuse`)],T=[$()],Z(e,null,c,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},l,u),Z(e,null,m,{kind:`accessor`,name:`distortionTexture`,static:!1,private:!1,access:{has:e=>`distortionTexture`in e,get:e=>e.distortionTexture,set:(e,t)=>{e.distortionTexture=t}},metadata:t},h,g),Z(e,null,y,{kind:`accessor`,name:`opacityTexture`,static:!1,private:!1,access:{has:e=>`opacityTexture`in e,get:e=>e.opacityTexture,set:(e,t)=>{e.opacityTexture=t}},metadata:t},b,S),Z(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},o,s),Z(null,null,d,{kind:`field`,name:`_distortionTexture`,static:!1,private:!1,access:{has:e=>`_distortionTexture`in e,get:e=>e._distortionTexture,set:(e,t)=>{e._distortionTexture=t}},metadata:t},f,p),Z(null,null,_,{kind:`field`,name:`_opacityTexture`,static:!1,private:!1,access:{has:e=>`_opacityTexture`in e,get:e=>e._opacityTexture,set:(e,t)=>{e._opacityTexture=t}},metadata:t},te,v),Z(null,null,ne,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},C,w),Z(null,null,T,{kind:`field`,name:`speed`,static:!1,private:!1,access:{has:e=>`speed`in e,get:e=>e.speed,set:(e,t)=>{e.speed=t}},metadata:t},E,re),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./fire.vertex-C_EjYOb7.js`),[],import.meta.url),F(()=>import(`./fire.fragment-CSR3yC1X.js`),[],import.meta.url)],()=>[F(()=>import(`./fire.vertex-CuT0Iz9D.js`),[],import.meta.url),F(()=>import(`./fire.fragment-PN1EICkD.js`),[],import.meta.url)]),e})();hn(`BABYLON.FireMaterial`,cm),tl(),si(),R(),S(),c(),uo(),lt(),re(),so(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var lm=class extends el{constructor(){super(),this.DIFFUSE=!1,this.HEIGHTMAP=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.HIGHLEVEL=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},um=(()=>{var e,t,n,r,i;let a=uc,o=[],s,c=[],l=[],u,d=[],f=[],p,m=[],h=[],g,_=[],te=[],v,y=[],b=[],S,ne=[],C=[],w,T=[],E=[],re,D=[],O=[],ie,ae=[],k=[],A,oe=[],j=[],se,M=[],ce=[],le,P=[],I=[],fe,pe=[],L=[],R,me=[],he=[],_e,B=[],et=[],tt,V=[],rt=[],it,at=[],ot=[],st,ct=[],lt=[],H,ut=[],U=[],dt;return e=class extends a{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get heightTexture(){return Q(this,n,`f`)}set heightTexture(e){X(this,n,e,`f`)}get disableLighting(){return Q(this,r,`f`)}set disableLighting(e){X(this,r,e,`f`)}get maxSimultaneousLights(){return Q(this,i,`f`)}set maxSimultaneousLights(e){X(this,i,e,`f`)}constructor(e,a,s=!1){super(e,a,void 0,s),this._diffuseTexture=(J(this,o),J(this,c,void 0)),t.set(this,(J(this,l),J(this,d,void 0))),this._heightTexture=(J(this,f),J(this,m,void 0)),n.set(this,(J(this,h),J(this,_,void 0))),this.diffuseColor=(J(this,te),J(this,y,new G(1,1,1))),this.furLength=(J(this,b),J(this,ne,1)),this.furAngle=(J(this,C),J(this,T,0)),this.furColor=(J(this,E),J(this,D,new G(.44,.21,.02))),this.furOffset=(J(this,O),J(this,ae,0)),this.furSpacing=(J(this,k),J(this,oe,12)),this.furGravity=(J(this,j),J(this,M,new mt(0,0,0))),this.furSpeed=(J(this,ce),J(this,P,100)),this.furDensity=(J(this,I),J(this,pe,20)),this.furOcclusion=(J(this,L),J(this,me,0)),this.furTexture=J(this,he),this._disableLighting=J(this,B,!1),r.set(this,(J(this,et),J(this,V,void 0))),this._maxSimultaneousLights=(J(this,rt),J(this,at,4)),i.set(this,(J(this,ot),J(this,ct,void 0))),this.highLevelFur=(J(this,lt),J(this,ut,!0)),this._meshes=J(this,U),this._furTime=0}get furTime(){return this._furTime}set furTime(e){this._furTime=e}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}updateFur(){for(let e=1;e<this._meshes.length;e++){let t=this._meshes[e].material;t.furLength=this.furLength,t.furAngle=this.furAngle,t.furGravity=this.furGravity,t.furSpacing=this.furSpacing,t.furSpeed=this.furSpeed,t.furColor=this.furColor,t.diffuseTexture=this.diffuseTexture,t.furTexture=this.furTexture,t.highLevelFur=this.highLevelFur,t.furTime=this.furTime,t.furDensity=this.furDensity}}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new lm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&o.texturesEnabled){if(this.diffuseTexture&&Y.DiffuseTextureEnabled){if(this.diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(this.heightTexture&&s.getCaps().maxVertexTextureImageUnits){if(this.heightTexture.isReady())a._needUVs=!0,a.HEIGHTMAP=!0;else return!1}}if(this.highLevelFur!==a.HIGHLEVEL&&(a.HIGHLEVEL=!0,a.markAsUnprocessed()),nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`furLength`,`furAngle`,`furColor`,`furOffset`,`furGravity`,`furTime`,`furSpacing`,`furDensity`,`furOcclusion`];ca(l);let u=[`diffuseSampler`,`heightTexture`,`furTexture`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`fur`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),this._heightTexture&&this._activeEffect.setTexture(`heightTexture`,this._heightTexture),ni(this._activeEffect,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._activeEffect.setFloat(`furLength`,this.furLength),this._activeEffect.setFloat(`furAngle`,this.furAngle),this._activeEffect.setColor4(`furColor`,this.furColor,1),this.highLevelFur&&(this._activeEffect.setVector3(`furGravity`,this.furGravity),this._activeEffect.setFloat(`furOffset`,this.furOffset),this._activeEffect.setFloat(`furSpacing`,this.furSpacing),this._activeEffect.setFloat(`furDensity`,this.furDensity),this._activeEffect.setFloat(`furOcclusion`,this.furOcclusion),this._furTime+=this.getScene().getEngine().getDeltaTime()/this.furSpeed,this._activeEffect.setFloat(`furTime`,this._furTime),this._activeEffect.setTexture(`furTexture`,this.furTexture)),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),this.heightTexture&&this.heightTexture.animations&&this.heightTexture.animations.length>0&&e.push(this.heightTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),this._heightTexture&&e.push(this._heightTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e||this._heightTexture===e)}dispose(e){if(this.diffuseTexture&&this.diffuseTexture.dispose(),this._meshes)for(let t=1;t<this._meshes.length;t++){let n=this._meshes[t].material;n&&n.dispose(e),this._meshes[t].dispose()}super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.FurMaterial`,this._meshes&&(e.sourceMeshName=this._meshes[0].name,e.quality=this._meshes.length),e}getClassName(){return`FurMaterial`}static Parse(t,n,r){let i=W.Parse(()=>new e(t.name,n),t,n,r);return t.sourceMeshName&&i.highLevelFur&&n.executeWhenReady(()=>{let r=n.getMeshByName(t.sourceMeshName);if(r){let a=e.GenerateTexture(`Fur Texture`,n);i.furTexture=a,e.FurifyMesh(r,t.quality)}}),i}static GenerateTexture(e,t){let n=new ge(`FurTexture `+e,256,t,!0),r=n.getContext();for(let e=0;e<2e4;++e)r.fillStyle=`rgba(255, `+Math.floor(Math.random()*255)+`, `+Math.floor(Math.random()*255)+`, 1)`,r.fillRect(Math.random()*n.getSize().width,Math.random()*n.getSize().height,2,2);return n.update(!1),n.wrapU=na.WRAP_ADDRESSMODE,n.wrapV=na.WRAP_ADDRESSMODE,n}static FurifyMesh(t,n){let r=[t],i=t.material,a;if(!(i instanceof e))throw`The material of the source mesh must be a Fur Material`;for(a=1;a<n;a++){let o=new e(i.name+a,t.getScene());t.getScene().materials.pop(),ee.EnableFor(o),ee.AddTagsTo(o,`furShellMaterial`),o.furLength=i.furLength,o.furAngle=i.furAngle,o.furGravity=i.furGravity,o.furSpacing=i.furSpacing,o.furSpeed=i.furSpeed,o.furColor=i.furColor,o.diffuseTexture=i.diffuseTexture,o.furOffset=a/n,o.furTexture=i.furTexture,o.highLevelFur=i.highLevelFur,o.furTime=i.furTime,o.furDensity=i.furDensity;let s=t.clone(t.name+a);s.material=o,s.skeleton=t.skeleton,s.position=mt.Zero(),r.push(s)}for(a=1;a<r.length;a++)r[a].parent=t;return t.material._meshes=r,r}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;s=[q(`diffuseTexture`)],u=[N(`_markAllSubMeshesAsTexturesDirty`)],p=[q(`heightTexture`)],g=[N(`_markAllSubMeshesAsTexturesDirty`)],v=[nr()],S=[$()],w=[$()],re=[nr()],ie=[$()],A=[$()],se=[_r()],le=[$()],fe=[$()],R=[$()],_e=[$(`disableLighting`)],tt=[N(`_markAllSubMeshesAsLightsDirty`)],it=[$(`maxSimultaneousLights`)],st=[N(`_markAllSubMeshesAsLightsDirty`)],H=[$()],dt=[$()],Z(e,null,u,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},d,f),Z(e,null,g,{kind:`accessor`,name:`heightTexture`,static:!1,private:!1,access:{has:e=>`heightTexture`in e,get:e=>e.heightTexture,set:(e,t)=>{e.heightTexture=t}},metadata:t},_,te),Z(e,null,tt,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},V,rt),Z(e,null,st,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ct,lt),Z(e,null,dt,{kind:`getter`,name:`furTime`,static:!1,private:!1,access:{has:e=>`furTime`in e,get:e=>e.furTime},metadata:t},null,o),Z(null,null,s,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},c,l),Z(null,null,p,{kind:`field`,name:`_heightTexture`,static:!1,private:!1,access:{has:e=>`_heightTexture`in e,get:e=>e._heightTexture,set:(e,t)=>{e._heightTexture=t}},metadata:t},m,h),Z(null,null,v,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},y,b),Z(null,null,S,{kind:`field`,name:`furLength`,static:!1,private:!1,access:{has:e=>`furLength`in e,get:e=>e.furLength,set:(e,t)=>{e.furLength=t}},metadata:t},ne,C),Z(null,null,w,{kind:`field`,name:`furAngle`,static:!1,private:!1,access:{has:e=>`furAngle`in e,get:e=>e.furAngle,set:(e,t)=>{e.furAngle=t}},metadata:t},T,E),Z(null,null,re,{kind:`field`,name:`furColor`,static:!1,private:!1,access:{has:e=>`furColor`in e,get:e=>e.furColor,set:(e,t)=>{e.furColor=t}},metadata:t},D,O),Z(null,null,ie,{kind:`field`,name:`furOffset`,static:!1,private:!1,access:{has:e=>`furOffset`in e,get:e=>e.furOffset,set:(e,t)=>{e.furOffset=t}},metadata:t},ae,k),Z(null,null,A,{kind:`field`,name:`furSpacing`,static:!1,private:!1,access:{has:e=>`furSpacing`in e,get:e=>e.furSpacing,set:(e,t)=>{e.furSpacing=t}},metadata:t},oe,j),Z(null,null,se,{kind:`field`,name:`furGravity`,static:!1,private:!1,access:{has:e=>`furGravity`in e,get:e=>e.furGravity,set:(e,t)=>{e.furGravity=t}},metadata:t},M,ce),Z(null,null,le,{kind:`field`,name:`furSpeed`,static:!1,private:!1,access:{has:e=>`furSpeed`in e,get:e=>e.furSpeed,set:(e,t)=>{e.furSpeed=t}},metadata:t},P,I),Z(null,null,fe,{kind:`field`,name:`furDensity`,static:!1,private:!1,access:{has:e=>`furDensity`in e,get:e=>e.furDensity,set:(e,t)=>{e.furDensity=t}},metadata:t},pe,L),Z(null,null,R,{kind:`field`,name:`furOcclusion`,static:!1,private:!1,access:{has:e=>`furOcclusion`in e,get:e=>e.furOcclusion,set:(e,t)=>{e.furOcclusion=t}},metadata:t},me,he),Z(null,null,_e,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},B,et),Z(null,null,it,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},at,ot),Z(null,null,H,{kind:`field`,name:`highLevelFur`,static:!1,private:!1,access:{has:e=>`highLevelFur`in e,get:e=>e.highLevelFur,set:(e,t)=>{e.highLevelFur=t}},metadata:t},ut,U),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./fur.vertex-jiYvTuVy.js`),[],import.meta.url),F(()=>import(`./fur.fragment-j3Sw5lI4.js`),[],import.meta.url)],()=>[F(()=>import(`./fur.vertex-CtBCeT9p.js`),[],import.meta.url),F(()=>import(`./fur.fragment-DjzNA26_.js`),[],import.meta.url)]),e})();hn(`BABYLON.FurMaterial`,um),si(),R(),S(),uo(),sn(),_i(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var dm=class extends el{constructor(){super(),this.EMISSIVE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},fm=(()=>{var e,t,n;let r=uc,i,a=[],o=[],s,c=[],l=[],u,d=[],f=[],p,m=[],h=[],g,_=[],ee=[],te,v=[],y=[],b,S=[],ne=[],C,w=[],T=[],E,re=[],D=[],O,ie=[],ae=[],k,A=[],oe=[];return e=class extends r{get maxSimultaneousLights(){return Q(this,t,`f`)}set maxSimultaneousLights(e){X(this,t,e,`f`)}get disableLighting(){return Q(this,n,`f`)}set disableLighting(e){X(this,n,e,`f`)}constructor(e,r,i=!1){super(e,r,void 0,i),this._maxSimultaneousLights=J(this,a,4),t.set(this,(J(this,o),J(this,c,void 0))),this.topColor=(J(this,l),J(this,d,new G(1,0,0))),this.topColorAlpha=(J(this,f),J(this,m,1)),this.bottomColor=(J(this,h),J(this,_,new G(0,0,1))),this.bottomColorAlpha=(J(this,ee),J(this,v,1)),this.offset=(J(this,y),J(this,S,0)),this.scale=(J(this,ne),J(this,w,1)),this.smoothness=(J(this,T),J(this,re,1)),this._disableLighting=(J(this,D),J(this,ie,!1)),n.set(this,(J(this,ae),J(this,A,void 0))),J(this,oe)}needAlphaBlending(){return this.alpha<1||this.topColorAlpha<1||this.bottomColorAlpha<1}needAlphaTesting(){return!0}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new dm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(ft(o,s,this,a,!!r),nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),a.EMISSIVE=this._disableLighting,ue(t,a,!1,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`logarithmicDepthConstant`,`topColor`,`bottomColor`,`offset`,`smoothness`,`scale`];ca(l);let u=[`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:4,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`gradient`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:4},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,a),this._mustRebind(r,a,n)&&(ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._activeEffect.setColor4(`topColor`,this.topColor,this.topColorAlpha),this._activeEffect.setColor4(`bottomColor`,this.bottomColor,this.bottomColorAlpha),this._activeEffect.setFloat(`offset`,this.offset),this._activeEffect.setFloat(`scale`,this.scale),this._activeEffect.setFloat(`smoothness`,this.smoothness),this._afterBind(t,this._activeEffect,n))}getAnimatables(){return[]}dispose(e){super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.GradientMaterial`,e}getClassName(){return`GradientMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;i=[$(`maxSimultaneousLights`)],s=[N(`_markAllSubMeshesAsLightsDirty`)],u=[nr()],p=[$()],g=[nr()],te=[$()],b=[$()],C=[$()],E=[$()],O=[$(`disableLighting`)],k=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,s,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},c,l),Z(e,null,k,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},A,oe),Z(null,null,i,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},a,o),Z(null,null,u,{kind:`field`,name:`topColor`,static:!1,private:!1,access:{has:e=>`topColor`in e,get:e=>e.topColor,set:(e,t)=>{e.topColor=t}},metadata:t},d,f),Z(null,null,p,{kind:`field`,name:`topColorAlpha`,static:!1,private:!1,access:{has:e=>`topColorAlpha`in e,get:e=>e.topColorAlpha,set:(e,t)=>{e.topColorAlpha=t}},metadata:t},m,h),Z(null,null,g,{kind:`field`,name:`bottomColor`,static:!1,private:!1,access:{has:e=>`bottomColor`in e,get:e=>e.bottomColor,set:(e,t)=>{e.bottomColor=t}},metadata:t},_,ee),Z(null,null,te,{kind:`field`,name:`bottomColorAlpha`,static:!1,private:!1,access:{has:e=>`bottomColorAlpha`in e,get:e=>e.bottomColorAlpha,set:(e,t)=>{e.bottomColorAlpha=t}},metadata:t},v,y),Z(null,null,b,{kind:`field`,name:`offset`,static:!1,private:!1,access:{has:e=>`offset`in e,get:e=>e.offset,set:(e,t)=>{e.offset=t}},metadata:t},S,ne),Z(null,null,C,{kind:`field`,name:`scale`,static:!1,private:!1,access:{has:e=>`scale`in e,get:e=>e.scale,set:(e,t)=>{e.scale=t}},metadata:t},w,T),Z(null,null,E,{kind:`field`,name:`smoothness`,static:!1,private:!1,access:{has:e=>`smoothness`in e,get:e=>e.smoothness,set:(e,t)=>{e.smoothness=t}},metadata:t},re,D),Z(null,null,O,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},ie,ae),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./gradient.vertex-Bn88btDi.js`),[],import.meta.url),F(()=>import(`./gradient.fragment-pqZLproY.js`),[],import.meta.url)],()=>[F(()=>import(`./gradient.vertex-ARVBC54P.js`),[],import.meta.url),F(()=>import(`./gradient.fragment-DVnENxhO.js`),[],import.meta.url)]),e})();hn(`BABYLON.GradientMaterial`,fm),si(),R(),S(),c(),uo(),sn(),_i(),ma(),_e(),ur(),_s(),ds(),ui(),pr();var pm=class extends el{constructor(){super(),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.OPACITY=!1,this.ANTIALIAS=!1,this.LINES_ONLY=!1,this.FOG=!1,this.PREMULTIPLYALPHA=!1,this.MAX_LINE=!1,this.UV1=!1,this.UV2=!1,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.MULTI_SCALE=!1,this.HORIZON_FADE=!1,this.BELOW_LINE_COLOR=!1,this.ORIGIN_MARKER=!1,this.rebuild()}},mm=(()=>{var e,t;let n=uc,r=[],i,a=[],o=[],s,c=[],l=[],u,d=[],f=[],p,m=[],h=[],g,_=[],ee=[],te,v=[],y=[],b,S=[],ne=[],C,w=[],T=[],E,re,D=[],O=[],ie,ae=[],k=[],A,oe=[],j=[],se,M=[],ce=[],le,P=[],I=[],fe,pe,L=[],R=[],me,ge=[],_e=[],B,et=[],tt=[],V,rt=[],it=[],at,ot=[],st=[];return e=class extends n{get belowLineColor(){return this._belowLineColor}set belowLineColor(e){this._belowLineColor!==e&&(this._belowLineColor=e,this._markAllSubMeshesAsMiscDirty())}get linesOnly(){return this._linesOnly}set linesOnly(e){this._linesOnly!==e&&(this._linesOnly=e,this.needDepthPrePass=e,this._markAllSubMeshesAsMiscDirty())}get opacityTexture(){return Q(this,t,`f`)}set opacityTexture(e){X(this,t,e,`f`)}constructor(e,n,i=!1){super(e,n,void 0,i),this.mainColor=(J(this,r),J(this,a,G.Black())),this.lineColor=(J(this,o),J(this,c,G.Teal())),this.gridRatio=(J(this,l),J(this,d,1)),this.gridOffset=(J(this,f),J(this,m,mt.Zero())),this.majorUnitFrequency=(J(this,h),J(this,_,10)),this.minorUnitVisibility=(J(this,ee),J(this,v,.33)),this.opacity=(J(this,y),J(this,S,1)),this.antialias=(J(this,ne),J(this,w,!0)),this._belowLineColor=(J(this,T),null),this.useMultiScale=J(this,D,!1),this.minGridSpacing=(J(this,O),J(this,ae,.001)),this.gridOctaves=(J(this,k),J(this,oe,4)),this.useHorizonFade=(J(this,j),J(this,M,!1)),this.useOriginMarker=(J(this,ce),J(this,P,!1)),this._linesOnly=(J(this,I),!1),this.gridThicknessModifier=J(this,L,1),this.preMultiplyAlpha=(J(this,R),J(this,ge,!1)),this.useMaxLine=(J(this,_e),J(this,et,!1)),this._opacityTexture=(J(this,tt),J(this,rt,void 0)),t.set(this,(J(this,it),J(this,ot,void 0))),this._gridControl=(J(this,st),new ll(this.gridRatio,this.majorUnitFrequency,this.minorUnitVisibility,this.opacity)),this._viewportSize=new he}needAlphaBlending(){return this.linesOnly||this.opacity<1||this._opacityTexture&&this._opacityTexture.isReady()}needAlphaBlendingForMesh(e){return e.visibility<1||this.needAlphaBlending()}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new pm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;a.LINES_ONLY!==this.linesOnly&&(a.LINES_ONLY=this.linesOnly,a.markAsUnprocessed()),a.PREMULTIPLYALPHA!=this.preMultiplyAlpha&&(a.PREMULTIPLYALPHA=!a.PREMULTIPLYALPHA,a.markAsUnprocessed()),a.MAX_LINE!==this.useMaxLine&&(a.MAX_LINE=!a.MAX_LINE,a.markAsUnprocessed()),a.ANTIALIAS!==this.antialias&&(a.ANTIALIAS=this.antialias,a.markAsUnprocessed()),a.MULTI_SCALE!==this.useMultiScale&&(a.MULTI_SCALE=this.useMultiScale,a.markAsUnprocessed()),a.HORIZON_FADE!==this.useHorizonFade&&(a.HORIZON_FADE=this.useHorizonFade,a.markAsUnprocessed());let s=this._belowLineColor!==null;if(a.BELOW_LINE_COLOR!==s&&(a.BELOW_LINE_COLOR=s,a.markAsUnprocessed()),a.ORIGIN_MARKER!==this.useOriginMarker&&(a.ORIGIN_MARKER=this.useOriginMarker,a.markAsUnprocessed()),a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._opacityTexture&&Y.OpacityTextureEnabled)){if(this._opacityTexture.isReady())a._needUVs=!0,a.OPACITY=!0;else return!1}if(nc(t,o,this._useLogarithmicDepth,!1,this.fogEnabled,!1,a,void 0,void 0,void 0,this._isVertexOutputInvariant),ft(o,o.getEngine(),this,a,!!r),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial(),ue(t,a,!1,!1);let r=[z.PositionKind,z.NormalKind];a.UV1&&r.push(z.UVKind),a.UV2&&r.push(z.UV2Kind),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess,or(r,a);let i=[`projection`,`mainColor`,`lineColor`,`gridControl`,`gridOffset`,`vFogInfos`,`vFogColor`,`world`,`view`,`opacityMatrix`,`vOpacityInfos`,`visibility`,`logarithmicDepthConstant`,`gridThicknessModifier`];a.MULTI_SCALE&&i.push(`minGridSpacing`,`gridOctaves`),(a.HORIZON_FADE||a.BELOW_LINE_COLOR||a.ORIGIN_MARKER)&&i.push(`cameraPosition`,`viewportSize`),a.BELOW_LINE_COLOR&&i.push(`belowLineColor`);let s=a.toString();ca(i),n.setEffect(o.getEngine().createEffect(`grid`,{attributes:r,uniformsNames:i,uniformBuffersNames:[`Scene`],samplers:[`opacitySampler`],defines:s,fallbacks:null,onCompiled:this.onCompiled,onError:this.onError,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},o.getEngine()),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(a){if(this._activeEffect=a,this._activeEffect.setFloat(`visibility`,t.visibility),(!i.INSTANCES||i.THIN_INSTANCE)&&this.bindOnlyWorldMatrix(e),this.bindView(a),this.bindViewProjection(a),this._mustRebind(r,a,n)&&(this._activeEffect.setColor3(`mainColor`,this.mainColor),this._activeEffect.setColor3(`lineColor`,this.lineColor),this._activeEffect.setVector3(`gridOffset`,this.gridOffset),this._gridControl.x=this.gridRatio,this._gridControl.y=Math.round(this.majorUnitFrequency),this._gridControl.z=this.minorUnitVisibility,this._gridControl.w=this.opacity,this._activeEffect.setVector4(`gridControl`,this._gridControl),this._activeEffect.setFloat(`gridThicknessModifier`,this.gridThicknessModifier),i.BELOW_LINE_COLOR&&this._belowLineColor&&this._activeEffect.setColor3(`belowLineColor`,this._belowLineColor),i.MULTI_SCALE&&(this._activeEffect.setFloat(`minGridSpacing`,this.minGridSpacing),this._activeEffect.setFloat(`gridOctaves`,Math.max(1,Math.min(8,Math.round(this.gridOctaves))))),this._opacityTexture&&Y.OpacityTextureEnabled&&(this._activeEffect.setTexture(`opacitySampler`,this._opacityTexture),this._activeEffect.setFloat2(`vOpacityInfos`,this._opacityTexture.coordinatesIndex,this._opacityTexture.level),this._activeEffect.setMatrix(`opacityMatrix`,this._opacityTexture.getTextureMatrix())),ni(a,this,r),this._useLogarithmicDepth&&nt(i,a,r)),x(r,t,this._activeEffect),i.HORIZON_FADE||i.BELOW_LINE_COLOR||i.ORIGIN_MARKER){let e=r.activeCamera;if(e){this._activeEffect.setVector3(`cameraPosition`,e.globalPosition);let t=r.getEngine();this._viewportSize.x=t.getRenderWidth(),this._viewportSize.y=t.getRenderHeight(),this._activeEffect.setVector2(`viewportSize`,this._viewportSize)}}this._afterBind(t,this._activeEffect,n)}}dispose(e){super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.GridMaterial`,e}getClassName(){return`GridMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(n[Symbol.metadata]??null):void 0;i=[nr()],s=[nr()],u=[$()],p=[_r()],g=[$()],te=[$()],b=[$()],C=[$()],E=[nr()],re=[$()],ie=[$()],A=[$()],se=[$()],le=[$()],fe=[$()],pe=[$()],me=[$()],B=[$()],V=[q(`opacityTexture`)],at=[N(`_markAllSubMeshesAsTexturesDirty`)],Z(e,null,E,{kind:`getter`,name:`belowLineColor`,static:!1,private:!1,access:{has:e=>`belowLineColor`in e,get:e=>e.belowLineColor},metadata:t},null,r),Z(e,null,fe,{kind:`getter`,name:`linesOnly`,static:!1,private:!1,access:{has:e=>`linesOnly`in e,get:e=>e.linesOnly},metadata:t},null,r),Z(e,null,at,{kind:`accessor`,name:`opacityTexture`,static:!1,private:!1,access:{has:e=>`opacityTexture`in e,get:e=>e.opacityTexture,set:(e,t)=>{e.opacityTexture=t}},metadata:t},ot,st),Z(null,null,i,{kind:`field`,name:`mainColor`,static:!1,private:!1,access:{has:e=>`mainColor`in e,get:e=>e.mainColor,set:(e,t)=>{e.mainColor=t}},metadata:t},a,o),Z(null,null,s,{kind:`field`,name:`lineColor`,static:!1,private:!1,access:{has:e=>`lineColor`in e,get:e=>e.lineColor,set:(e,t)=>{e.lineColor=t}},metadata:t},c,l),Z(null,null,u,{kind:`field`,name:`gridRatio`,static:!1,private:!1,access:{has:e=>`gridRatio`in e,get:e=>e.gridRatio,set:(e,t)=>{e.gridRatio=t}},metadata:t},d,f),Z(null,null,p,{kind:`field`,name:`gridOffset`,static:!1,private:!1,access:{has:e=>`gridOffset`in e,get:e=>e.gridOffset,set:(e,t)=>{e.gridOffset=t}},metadata:t},m,h),Z(null,null,g,{kind:`field`,name:`majorUnitFrequency`,static:!1,private:!1,access:{has:e=>`majorUnitFrequency`in e,get:e=>e.majorUnitFrequency,set:(e,t)=>{e.majorUnitFrequency=t}},metadata:t},_,ee),Z(null,null,te,{kind:`field`,name:`minorUnitVisibility`,static:!1,private:!1,access:{has:e=>`minorUnitVisibility`in e,get:e=>e.minorUnitVisibility,set:(e,t)=>{e.minorUnitVisibility=t}},metadata:t},v,y),Z(null,null,b,{kind:`field`,name:`opacity`,static:!1,private:!1,access:{has:e=>`opacity`in e,get:e=>e.opacity,set:(e,t)=>{e.opacity=t}},metadata:t},S,ne),Z(null,null,C,{kind:`field`,name:`antialias`,static:!1,private:!1,access:{has:e=>`antialias`in e,get:e=>e.antialias,set:(e,t)=>{e.antialias=t}},metadata:t},w,T),Z(null,null,re,{kind:`field`,name:`useMultiScale`,static:!1,private:!1,access:{has:e=>`useMultiScale`in e,get:e=>e.useMultiScale,set:(e,t)=>{e.useMultiScale=t}},metadata:t},D,O),Z(null,null,ie,{kind:`field`,name:`minGridSpacing`,static:!1,private:!1,access:{has:e=>`minGridSpacing`in e,get:e=>e.minGridSpacing,set:(e,t)=>{e.minGridSpacing=t}},metadata:t},ae,k),Z(null,null,A,{kind:`field`,name:`gridOctaves`,static:!1,private:!1,access:{has:e=>`gridOctaves`in e,get:e=>e.gridOctaves,set:(e,t)=>{e.gridOctaves=t}},metadata:t},oe,j),Z(null,null,se,{kind:`field`,name:`useHorizonFade`,static:!1,private:!1,access:{has:e=>`useHorizonFade`in e,get:e=>e.useHorizonFade,set:(e,t)=>{e.useHorizonFade=t}},metadata:t},M,ce),Z(null,null,le,{kind:`field`,name:`useOriginMarker`,static:!1,private:!1,access:{has:e=>`useOriginMarker`in e,get:e=>e.useOriginMarker,set:(e,t)=>{e.useOriginMarker=t}},metadata:t},P,I),Z(null,null,pe,{kind:`field`,name:`gridThicknessModifier`,static:!1,private:!1,access:{has:e=>`gridThicknessModifier`in e,get:e=>e.gridThicknessModifier,set:(e,t)=>{e.gridThicknessModifier=t}},metadata:t},L,R),Z(null,null,me,{kind:`field`,name:`preMultiplyAlpha`,static:!1,private:!1,access:{has:e=>`preMultiplyAlpha`in e,get:e=>e.preMultiplyAlpha,set:(e,t)=>{e.preMultiplyAlpha=t}},metadata:t},ge,_e),Z(null,null,B,{kind:`field`,name:`useMaxLine`,static:!1,private:!1,access:{has:e=>`useMaxLine`in e,get:e=>e.useMaxLine,set:(e,t)=>{e.useMaxLine=t}},metadata:t},et,tt),Z(null,null,V,{kind:`field`,name:`_opacityTexture`,static:!1,private:!1,access:{has:e=>`_opacityTexture`in e,get:e=>e._opacityTexture,set:(e,t)=>{e._opacityTexture=t}},metadata:t},rt,it),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./grid.vertex-D6ZuBQ21.js`),[],import.meta.url),F(()=>import(`./grid.fragment-DaBxKWsP.js`),[],import.meta.url)],()=>[F(()=>import(`./grid.vertex-S7A-s0_O.js`),[],import.meta.url),F(()=>import(`./grid.fragment--8rhw5C9.js`),[],import.meta.url)]),e})();hn(`BABYLON.GridMaterial`,mm),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var hm=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.LIGHT0=!1,this.LIGHT1=!1,this.LIGHT2=!1,this.LIGHT3=!1,this.SPOTLIGHT0=!1,this.SPOTLIGHT1=!1,this.SPOTLIGHT2=!1,this.SPOTLIGHT3=!1,this.HEMILIGHT0=!1,this.HEMILIGHT1=!1,this.HEMILIGHT2=!1,this.HEMILIGHT3=!1,this.DIRLIGHT0=!1,this.DIRLIGHT1=!1,this.DIRLIGHT2=!1,this.DIRLIGHT3=!1,this.POINTLIGHT0=!1,this.POINTLIGHT1=!1,this.POINTLIGHT2=!1,this.POINTLIGHT3=!1,this.SHADOW0=!1,this.SHADOW1=!1,this.SHADOW2=!1,this.SHADOW3=!1,this.SHADOWS=!1,this.SHADOWESM0=!1,this.SHADOWESM1=!1,this.SHADOWESM2=!1,this.SHADOWESM3=!1,this.SHADOWPOISSON0=!1,this.SHADOWPOISSON1=!1,this.SHADOWPOISSON2=!1,this.SHADOWPOISSON3=!1,this.SHADOWPCF0=!1,this.SHADOWPCF1=!1,this.SHADOWPCF2=!1,this.SHADOWPCF3=!1,this.SHADOWPCSS0=!1,this.SHADOWPCSS1=!1,this.SHADOWPCSS2=!1,this.SHADOWPCSS3=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.UNLIT=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},gm=(()=>{var e,t,n,r,i;let a=uc,o,s=[],c=[],l,u=[],d=[],f,p=[],m=[],h,g=[],_=[],ee,te=[],v=[],y,b=[],S=[],ne,C=[],w=[],T,E=[],re=[],D,O=[],ie=[],ae,k=[],A=[],oe,j=[],se=[],M,ce=[],le=[],P,I=[],fe=[],pe,L=[],R=[],me,he=[],ge=[];return e=class extends a{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get disableLighting(){return Q(this,n,`f`)}set disableLighting(e){X(this,n,e,`f`)}get unlit(){return Q(this,r,`f`)}set unlit(e){X(this,r,e,`f`)}get maxSimultaneousLights(){return Q(this,i,`f`)}set maxSimultaneousLights(e){X(this,i,e,`f`)}constructor(e,a,o=!1){super(e,a,void 0,o),this._diffuseTexture=J(this,s,void 0),t.set(this,(J(this,c),J(this,u,void 0))),this.noiseTexture=(J(this,d),J(this,p,void 0)),this.fogColor=(J(this,m),J(this,g,void 0)),this.speed=(J(this,_),J(this,te,1)),this.movingSpeed=(J(this,v),J(this,b,1)),this.lowFrequencySpeed=(J(this,S),J(this,C,1)),this.fogDensity=(J(this,w),J(this,E,.15)),this._lastTime=(J(this,re),0),this.diffuseColor=J(this,O,new G(1,1,1)),this._disableLighting=(J(this,ie),J(this,k,!1)),n.set(this,(J(this,A),J(this,j,void 0))),this._unlit=(J(this,se),J(this,ce,!1)),r.set(this,(J(this,le),J(this,I,void 0))),this._maxSimultaneousLights=(J(this,fe),J(this,L,4)),i.set(this,(J(this,R),J(this,he,void 0))),this._scaledDiffuse=(J(this,ge),new G)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new hm;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._diffuseTexture&&Y.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=!0,lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`,`time`,`speed`,`movingSpeed`,`fogColor`,`fogDensity`,`lowFrequencySpeed`];ca(l);let u=[`diffuseSampler`,`noiseTexture`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`lava`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,i.UNLIT=this._unlit,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this.diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this.diffuseTexture.coordinatesIndex,this.diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this.diffuseTexture.getTextureMatrix())),this.noiseTexture&&this._activeEffect.setTexture(`noiseTexture`,this.noiseTexture),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this._scaledDiffuse,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._lastTime+=r.getEngine().getDeltaTime(),this._activeEffect.setFloat(`time`,this._lastTime*this.speed/1e3),this.fogColor||=G.Black(),this._activeEffect.setColor3(`fogColor`,this.fogColor),this._activeEffect.setFloat(`fogDensity`,this.fogDensity),this._activeEffect.setFloat(`lowFrequencySpeed`,this.lowFrequencySpeed),this._activeEffect.setFloat(`movingSpeed`,this.movingSpeed),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),this.noiseTexture&&this.noiseTexture.animations&&this.noiseTexture.animations.length>0&&e.push(this.noiseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this.diffuseTexture&&this.diffuseTexture.dispose(),this.noiseTexture&&this.noiseTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.LavaMaterial`,e}getClassName(){return`LavaMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(a[Symbol.metadata]??null):void 0;o=[q(`diffuseTexture`)],l=[N(`_markAllSubMeshesAsTexturesDirty`)],f=[q()],h=[nr()],ee=[$()],y=[$()],ne=[$()],T=[$()],D=[nr()],ae=[$(`disableLighting`)],oe=[N(`_markAllSubMeshesAsLightsDirty`)],M=[$(`unlit`)],P=[N(`_markAllSubMeshesAsLightsDirty`)],pe=[$(`maxSimultaneousLights`)],me=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,l,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},u,d),Z(e,null,oe,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},j,se),Z(e,null,P,{kind:`accessor`,name:`unlit`,static:!1,private:!1,access:{has:e=>`unlit`in e,get:e=>e.unlit,set:(e,t)=>{e.unlit=t}},metadata:t},I,fe),Z(e,null,me,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},he,ge),Z(null,null,o,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},s,c),Z(null,null,f,{kind:`field`,name:`noiseTexture`,static:!1,private:!1,access:{has:e=>`noiseTexture`in e,get:e=>e.noiseTexture,set:(e,t)=>{e.noiseTexture=t}},metadata:t},p,m),Z(null,null,h,{kind:`field`,name:`fogColor`,static:!1,private:!1,access:{has:e=>`fogColor`in e,get:e=>e.fogColor,set:(e,t)=>{e.fogColor=t}},metadata:t},g,_),Z(null,null,ee,{kind:`field`,name:`speed`,static:!1,private:!1,access:{has:e=>`speed`in e,get:e=>e.speed,set:(e,t)=>{e.speed=t}},metadata:t},te,v),Z(null,null,y,{kind:`field`,name:`movingSpeed`,static:!1,private:!1,access:{has:e=>`movingSpeed`in e,get:e=>e.movingSpeed,set:(e,t)=>{e.movingSpeed=t}},metadata:t},b,S),Z(null,null,ne,{kind:`field`,name:`lowFrequencySpeed`,static:!1,private:!1,access:{has:e=>`lowFrequencySpeed`in e,get:e=>e.lowFrequencySpeed,set:(e,t)=>{e.lowFrequencySpeed=t}},metadata:t},C,w),Z(null,null,T,{kind:`field`,name:`fogDensity`,static:!1,private:!1,access:{has:e=>`fogDensity`in e,get:e=>e.fogDensity,set:(e,t)=>{e.fogDensity=t}},metadata:t},E,re),Z(null,null,D,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},O,ie),Z(null,null,ae,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},k,A),Z(null,null,M,{kind:`field`,name:`_unlit`,static:!1,private:!1,access:{has:e=>`_unlit`in e,get:e=>e._unlit,set:(e,t)=>{e._unlit=t}},metadata:t},ce,le),Z(null,null,pe,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},L,R),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./lava.vertex-D2z4ywux.js`),[],import.meta.url),F(()=>import(`./lava.fragment-Bo5UaTFJ.js`),[],import.meta.url)],()=>[F(()=>import(`./lava.vertex-BdyFTR-h.js`),[],import.meta.url),F(()=>import(`./lava.fragment-CbA5VO6y.js`),[],import.meta.url)]),e})();hn(`BABYLON.LavaMaterial`,gm),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var _m=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.MIXMAP2=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},eh=(()=>{var e,t,n,r,i,a,o,s,c,l,u,d,f;let p=uc,m,h=[],g=[],_,ee=[],te=[],v,y=[],b=[],S,ne=[],C=[],w,T=[],E=[],re,D=[],O=[],ie,ae=[],k=[],A,oe=[],j=[],se,M=[],ce=[],le,P=[],I=[],fe,pe=[],L=[],R,me=[],he=[],ge,_e=[],B=[],et,tt=[],V=[],rt,it=[],at=[],ot,st=[],ct=[],lt,H=[],ut=[],U,dt=[],pt=[],mt,ht=[],gt=[],_t,en=[],tn=[],nn,rn=[],an=[],sn,cn=[],ln=[],un,dn=[],pn=[],hn,gn=[],_n=[],er,rr=[],ir=[],ar,sr=[],cr=[],lr,ur=[],dr=[];return e=class extends p{get mixTexture1(){return Q(this,t,`f`)}set mixTexture1(e){X(this,t,e,`f`)}get mixTexture2(){return Q(this,n,`f`)}set mixTexture2(e){X(this,n,e,`f`)}get diffuseTexture1(){return Q(this,r,`f`)}set diffuseTexture1(e){X(this,r,e,`f`)}get diffuseTexture2(){return Q(this,i,`f`)}set diffuseTexture2(e){X(this,i,e,`f`)}get diffuseTexture3(){return Q(this,a,`f`)}set diffuseTexture3(e){X(this,a,e,`f`)}get diffuseTexture4(){return Q(this,o,`f`)}set diffuseTexture4(e){X(this,o,e,`f`)}get diffuseTexture5(){return Q(this,s,`f`)}set diffuseTexture5(e){X(this,s,e,`f`)}get diffuseTexture6(){return Q(this,c,`f`)}set diffuseTexture6(e){X(this,c,e,`f`)}get diffuseTexture7(){return Q(this,l,`f`)}set diffuseTexture7(e){X(this,l,e,`f`)}get diffuseTexture8(){return Q(this,u,`f`)}set diffuseTexture8(e){X(this,u,e,`f`)}get disableLighting(){return Q(this,d,`f`)}set disableLighting(e){X(this,d,e,`f`)}get maxSimultaneousLights(){return Q(this,f,`f`)}set maxSimultaneousLights(e){X(this,f,e,`f`)}constructor(e,p,m=!1){super(e,p,void 0,m),this._mixTexture1=J(this,h,void 0),t.set(this,(J(this,g),J(this,ee,void 0))),this._mixTexture2=(J(this,te),J(this,y,void 0)),n.set(this,(J(this,b),J(this,ne,void 0))),this._diffuseTexture1=(J(this,C),J(this,T,void 0)),r.set(this,(J(this,E),J(this,D,void 0))),this._diffuseTexture2=(J(this,O),J(this,ae,void 0)),i.set(this,(J(this,k),J(this,oe,void 0))),this._diffuseTexture3=(J(this,j),J(this,M,void 0)),a.set(this,(J(this,ce),J(this,P,void 0))),this._diffuseTexture4=(J(this,I),J(this,pe,void 0)),o.set(this,(J(this,L),J(this,me,void 0))),this._diffuseTexture5=(J(this,he),J(this,_e,void 0)),s.set(this,(J(this,B),J(this,tt,void 0))),this._diffuseTexture6=(J(this,V),J(this,it,void 0)),c.set(this,(J(this,at),J(this,st,void 0))),this._diffuseTexture7=(J(this,ct),J(this,H,void 0)),l.set(this,(J(this,ut),J(this,dt,void 0))),this._diffuseTexture8=(J(this,pt),J(this,ht,void 0)),u.set(this,(J(this,gt),J(this,en,void 0))),this.diffuseColor=(J(this,tn),J(this,rn,new G(1,1,1))),this.specularColor=(J(this,an),J(this,cn,new G(0,0,0))),this.specularPower=(J(this,ln),J(this,dn,64)),this._disableLighting=(J(this,pn),J(this,gn,!1)),d.set(this,(J(this,_n),J(this,rr,void 0))),this._maxSimultaneousLights=(J(this,ir),J(this,sr,4)),f.set(this,(J(this,cr),J(this,ur,void 0))),J(this,dr)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new _m;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(o.texturesEnabled&&(!this._mixTexture1||!this._mixTexture1.isReady()||(a._needUVs=!0,Y.DiffuseTextureEnabled&&(!this._diffuseTexture1||!this._diffuseTexture1.isReady()||(a.DIFFUSE=!0,!this._diffuseTexture2||!this._diffuseTexture2.isReady())||!this._diffuseTexture3||!this._diffuseTexture3.isReady()||!this._diffuseTexture4||!this._diffuseTexture4.isReady()||this._mixTexture2&&(!this._mixTexture2.isReady()||(a.MIXMAP2=!0,!this._diffuseTexture5||!this._diffuseTexture5.isReady())||!this._diffuseTexture6||!this._diffuseTexture6.isReady()||!this._diffuseTexture7||!this._diffuseTexture7.isReady()||!this._diffuseTexture8||!this._diffuseTexture8.isReady())))))return!1;if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vTextureInfos`,`mBones`,`textureMatrix`,`logarithmicDepthConstant`,`diffuse1Infos`,`diffuse2Infos`,`diffuse3Infos`,`diffuse4Infos`,`diffuse5Infos`,`diffuse6Infos`,`diffuse7Infos`,`diffuse8Infos`],u=[`mixMap1Sampler`,`mixMap2Sampler`,`diffuse1Sampler`,`diffuse2Sampler`,`diffuse3Sampler`,`diffuse4Sampler`,`diffuse5Sampler`,`diffuse6Sampler`,`diffuse7Sampler`,`diffuse8Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`mix`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._mixTexture1&&(this._activeEffect.setTexture(`mixMap1Sampler`,this._mixTexture1),this._activeEffect.setFloat2(`vTextureInfos`,this._mixTexture1.coordinatesIndex,this._mixTexture1.level),this._activeEffect.setMatrix(`textureMatrix`,this._mixTexture1.getTextureMatrix()),Y.DiffuseTextureEnabled&&(this._diffuseTexture1&&(this._activeEffect.setTexture(`diffuse1Sampler`,this._diffuseTexture1),this._activeEffect.setFloat2(`diffuse1Infos`,this._diffuseTexture1.uScale,this._diffuseTexture1.vScale)),this._diffuseTexture2&&(this._activeEffect.setTexture(`diffuse2Sampler`,this._diffuseTexture2),this._activeEffect.setFloat2(`diffuse2Infos`,this._diffuseTexture2.uScale,this._diffuseTexture2.vScale)),this._diffuseTexture3&&(this._activeEffect.setTexture(`diffuse3Sampler`,this._diffuseTexture3),this._activeEffect.setFloat2(`diffuse3Infos`,this._diffuseTexture3.uScale,this._diffuseTexture3.vScale)),this._diffuseTexture4&&(this._activeEffect.setTexture(`diffuse4Sampler`,this._diffuseTexture4),this._activeEffect.setFloat2(`diffuse4Infos`,this._diffuseTexture4.uScale,this._diffuseTexture4.vScale)))),this._mixTexture2&&(this._activeEffect.setTexture(`mixMap2Sampler`,this._mixTexture2),Y.DiffuseTextureEnabled&&(this._diffuseTexture5&&(this._activeEffect.setTexture(`diffuse5Sampler`,this._diffuseTexture5),this._activeEffect.setFloat2(`diffuse5Infos`,this._diffuseTexture5.uScale,this._diffuseTexture5.vScale)),this._diffuseTexture6&&(this._activeEffect.setTexture(`diffuse6Sampler`,this._diffuseTexture6),this._activeEffect.setFloat2(`diffuse6Infos`,this._diffuseTexture6.uScale,this._diffuseTexture6.vScale)),this._diffuseTexture7&&(this._activeEffect.setTexture(`diffuse7Sampler`,this._diffuseTexture7),this._activeEffect.setFloat2(`diffuse7Infos`,this._diffuseTexture7.uScale,this._diffuseTexture7.vScale)),this._diffuseTexture8&&(this._activeEffect.setTexture(`diffuse8Sampler`,this._diffuseTexture8),this._activeEffect.setFloat2(`diffuse8Infos`,this._diffuseTexture8.uScale,this._diffuseTexture8.vScale)))),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._mixTexture1&&this._mixTexture1.animations&&this._mixTexture1.animations.length>0&&e.push(this._mixTexture1),this._mixTexture2&&this._mixTexture2.animations&&this._mixTexture2.animations.length>0&&e.push(this._mixTexture2),e}getActiveTextures(){let e=super.getActiveTextures();return this._mixTexture1&&e.push(this._mixTexture1),this._diffuseTexture1&&e.push(this._diffuseTexture1),this._diffuseTexture2&&e.push(this._diffuseTexture2),this._diffuseTexture3&&e.push(this._diffuseTexture3),this._diffuseTexture4&&e.push(this._diffuseTexture4),this._mixTexture2&&e.push(this._mixTexture2),this._diffuseTexture5&&e.push(this._diffuseTexture5),this._diffuseTexture6&&e.push(this._diffuseTexture6),this._diffuseTexture7&&e.push(this._diffuseTexture7),this._diffuseTexture8&&e.push(this._diffuseTexture8),e}hasTexture(e){return!!(super.hasTexture(e)||this._mixTexture1===e||this._diffuseTexture1===e||this._diffuseTexture2===e||this._diffuseTexture3===e||this._diffuseTexture4===e||this._mixTexture2===e||this._diffuseTexture5===e||this._diffuseTexture6===e||this._diffuseTexture7===e||this._diffuseTexture8===e)}dispose(e){this._mixTexture1&&this._mixTexture1.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.MixMaterial`,e}getClassName(){return`MixMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakMap,u=new WeakMap,d=new WeakMap,f=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(p[Symbol.metadata]??null):void 0;m=[q(`mixTexture1`)],_=[N(`_markAllSubMeshesAsTexturesDirty`)],v=[q(`mixTexture2`)],S=[N(`_markAllSubMeshesAsTexturesDirty`)],w=[q(`diffuseTexture1`)],re=[N(`_markAllSubMeshesAsTexturesDirty`)],ie=[q(`diffuseTexture2`)],A=[N(`_markAllSubMeshesAsTexturesDirty`)],se=[q(`diffuseTexture3`)],le=[N(`_markAllSubMeshesAsTexturesDirty`)],fe=[q(`diffuseTexture4`)],R=[N(`_markAllSubMeshesAsTexturesDirty`)],ge=[q(`diffuseTexture1`)],et=[N(`_markAllSubMeshesAsTexturesDirty`)],rt=[q(`diffuseTexture2`)],ot=[N(`_markAllSubMeshesAsTexturesDirty`)],lt=[q(`diffuseTexture3`)],U=[N(`_markAllSubMeshesAsTexturesDirty`)],mt=[q(`diffuseTexture4`)],_t=[N(`_markAllSubMeshesAsTexturesDirty`)],nn=[nr()],sn=[nr()],un=[$()],hn=[$(`disableLighting`)],er=[N(`_markAllSubMeshesAsLightsDirty`)],ar=[$(`maxSimultaneousLights`)],lr=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,_,{kind:`accessor`,name:`mixTexture1`,static:!1,private:!1,access:{has:e=>`mixTexture1`in e,get:e=>e.mixTexture1,set:(e,t)=>{e.mixTexture1=t}},metadata:t},ee,te),Z(e,null,S,{kind:`accessor`,name:`mixTexture2`,static:!1,private:!1,access:{has:e=>`mixTexture2`in e,get:e=>e.mixTexture2,set:(e,t)=>{e.mixTexture2=t}},metadata:t},ne,C),Z(e,null,re,{kind:`accessor`,name:`diffuseTexture1`,static:!1,private:!1,access:{has:e=>`diffuseTexture1`in e,get:e=>e.diffuseTexture1,set:(e,t)=>{e.diffuseTexture1=t}},metadata:t},D,O),Z(e,null,A,{kind:`accessor`,name:`diffuseTexture2`,static:!1,private:!1,access:{has:e=>`diffuseTexture2`in e,get:e=>e.diffuseTexture2,set:(e,t)=>{e.diffuseTexture2=t}},metadata:t},oe,j),Z(e,null,le,{kind:`accessor`,name:`diffuseTexture3`,static:!1,private:!1,access:{has:e=>`diffuseTexture3`in e,get:e=>e.diffuseTexture3,set:(e,t)=>{e.diffuseTexture3=t}},metadata:t},P,I),Z(e,null,R,{kind:`accessor`,name:`diffuseTexture4`,static:!1,private:!1,access:{has:e=>`diffuseTexture4`in e,get:e=>e.diffuseTexture4,set:(e,t)=>{e.diffuseTexture4=t}},metadata:t},me,he),Z(e,null,et,{kind:`accessor`,name:`diffuseTexture5`,static:!1,private:!1,access:{has:e=>`diffuseTexture5`in e,get:e=>e.diffuseTexture5,set:(e,t)=>{e.diffuseTexture5=t}},metadata:t},tt,V),Z(e,null,ot,{kind:`accessor`,name:`diffuseTexture6`,static:!1,private:!1,access:{has:e=>`diffuseTexture6`in e,get:e=>e.diffuseTexture6,set:(e,t)=>{e.diffuseTexture6=t}},metadata:t},st,ct),Z(e,null,U,{kind:`accessor`,name:`diffuseTexture7`,static:!1,private:!1,access:{has:e=>`diffuseTexture7`in e,get:e=>e.diffuseTexture7,set:(e,t)=>{e.diffuseTexture7=t}},metadata:t},dt,pt),Z(e,null,_t,{kind:`accessor`,name:`diffuseTexture8`,static:!1,private:!1,access:{has:e=>`diffuseTexture8`in e,get:e=>e.diffuseTexture8,set:(e,t)=>{e.diffuseTexture8=t}},metadata:t},en,tn),Z(e,null,er,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},rr,ir),Z(e,null,lr,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ur,dr),Z(null,null,m,{kind:`field`,name:`_mixTexture1`,static:!1,private:!1,access:{has:e=>`_mixTexture1`in e,get:e=>e._mixTexture1,set:(e,t)=>{e._mixTexture1=t}},metadata:t},h,g),Z(null,null,v,{kind:`field`,name:`_mixTexture2`,static:!1,private:!1,access:{has:e=>`_mixTexture2`in e,get:e=>e._mixTexture2,set:(e,t)=>{e._mixTexture2=t}},metadata:t},y,b),Z(null,null,w,{kind:`field`,name:`_diffuseTexture1`,static:!1,private:!1,access:{has:e=>`_diffuseTexture1`in e,get:e=>e._diffuseTexture1,set:(e,t)=>{e._diffuseTexture1=t}},metadata:t},T,E),Z(null,null,ie,{kind:`field`,name:`_diffuseTexture2`,static:!1,private:!1,access:{has:e=>`_diffuseTexture2`in e,get:e=>e._diffuseTexture2,set:(e,t)=>{e._diffuseTexture2=t}},metadata:t},ae,k),Z(null,null,se,{kind:`field`,name:`_diffuseTexture3`,static:!1,private:!1,access:{has:e=>`_diffuseTexture3`in e,get:e=>e._diffuseTexture3,set:(e,t)=>{e._diffuseTexture3=t}},metadata:t},M,ce),Z(null,null,fe,{kind:`field`,name:`_diffuseTexture4`,static:!1,private:!1,access:{has:e=>`_diffuseTexture4`in e,get:e=>e._diffuseTexture4,set:(e,t)=>{e._diffuseTexture4=t}},metadata:t},pe,L),Z(null,null,ge,{kind:`field`,name:`_diffuseTexture5`,static:!1,private:!1,access:{has:e=>`_diffuseTexture5`in e,get:e=>e._diffuseTexture5,set:(e,t)=>{e._diffuseTexture5=t}},metadata:t},_e,B),Z(null,null,rt,{kind:`field`,name:`_diffuseTexture6`,static:!1,private:!1,access:{has:e=>`_diffuseTexture6`in e,get:e=>e._diffuseTexture6,set:(e,t)=>{e._diffuseTexture6=t}},metadata:t},it,at),Z(null,null,lt,{kind:`field`,name:`_diffuseTexture7`,static:!1,private:!1,access:{has:e=>`_diffuseTexture7`in e,get:e=>e._diffuseTexture7,set:(e,t)=>{e._diffuseTexture7=t}},metadata:t},H,ut),Z(null,null,mt,{kind:`field`,name:`_diffuseTexture8`,static:!1,private:!1,access:{has:e=>`_diffuseTexture8`in e,get:e=>e._diffuseTexture8,set:(e,t)=>{e._diffuseTexture8=t}},metadata:t},ht,gt),Z(null,null,nn,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},rn,an),Z(null,null,sn,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},cn,ln),Z(null,null,un,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},dn,pn),Z(null,null,hn,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},gn,_n),Z(null,null,ar,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},sr,cr),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./mix.vertex-CIE0gVin.js`),[],import.meta.url),F(()=>import(`./mix.fragment-CD7eguwl.js`),[],import.meta.url)],()=>[F(()=>import(`./mix.vertex-DIWl0bPj.js`),[],import.meta.url),F(()=>import(`./mix.fragment-BtBlLOfl.js`),[],import.meta.url)]),e})();hn(`BABYLON.MixMaterial`,eh),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var th=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.LIGHT0=!1,this.LIGHT1=!1,this.LIGHT2=!1,this.LIGHT3=!1,this.SPOTLIGHT0=!1,this.SPOTLIGHT1=!1,this.SPOTLIGHT2=!1,this.SPOTLIGHT3=!1,this.HEMILIGHT0=!1,this.HEMILIGHT1=!1,this.HEMILIGHT2=!1,this.HEMILIGHT3=!1,this.DIRLIGHT0=!1,this.DIRLIGHT1=!1,this.DIRLIGHT2=!1,this.DIRLIGHT3=!1,this.POINTLIGHT0=!1,this.POINTLIGHT1=!1,this.POINTLIGHT2=!1,this.POINTLIGHT3=!1,this.SHADOW0=!1,this.SHADOW1=!1,this.SHADOW2=!1,this.SHADOW3=!1,this.SHADOWS=!1,this.SHADOWESM0=!1,this.SHADOWESM1=!1,this.SHADOWESM2=!1,this.SHADOWESM3=!1,this.SHADOWPOISSON0=!1,this.SHADOWPOISSON1=!1,this.SHADOWPOISSON2=!1,this.SHADOWPOISSON3=!1,this.SHADOWPCF0=!1,this.SHADOWPCF1=!1,this.SHADOWPCF2=!1,this.SHADOWPCF3=!1,this.SHADOWPCSS0=!1,this.SHADOWPCSS1=!1,this.SHADOWPCSS2=!1,this.SHADOWPCSS3=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.LIGHTING=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},nh=(()=>{var e,t,n,r;let i=uc,a,o=[],s=[],c,l=[],u=[],d,f=[],p=[],m,h=[],g=[],_,ee=[],te=[],v,y=[],b=[],S,ne=[],C=[];return e=class extends i{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get disableLighting(){return Q(this,n,`f`)}set disableLighting(e){X(this,n,e,`f`)}get maxSimultaneousLights(){return Q(this,r,`f`)}set maxSimultaneousLights(e){X(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=J(this,o,void 0),t.set(this,(J(this,s),J(this,l,void 0))),this.diffuseColor=(J(this,u),J(this,f,new G(1,1,1))),this._disableLighting=(J(this,p),J(this,h,!1)),n.set(this,(J(this,g),J(this,ee,void 0))),this._maxSimultaneousLights=(J(this,te),J(this,y,4)),r.set(this,(J(this,b),J(this,ne,void 0))),J(this,C)}needAlphaBlending(){return this.alpha<1}needAlphaBlendingForMesh(e){return this.needAlphaBlending()||e.visibility<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new th;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._diffuseTexture&&Y.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=!0,lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r,null,n.getRenderingMesh().hasThinInstances),a.LIGHTING=!this._disableLighting,ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],u=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:4,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`normal`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:4},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this.diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this.diffuseTexture.coordinatesIndex,this.diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this.diffuseTexture.getTextureMatrix())),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.diffuseTexture&&this.diffuseTexture.animations&&this.diffuseTexture.animations.length>0&&e.push(this.diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this.diffuseTexture&&this.diffuseTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.NormalMaterial`,e}getClassName(){return`NormalMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[q(`diffuseTexture`)],c=[N(`_markAllSubMeshesAsTexturesDirty`)],d=[nr()],m=[$(`disableLighting`)],_=[N(`_markAllSubMeshesAsLightsDirty`)],v=[$(`maxSimultaneousLights`)],S=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,c,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},l,u),Z(e,null,_,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},ee,te),Z(e,null,S,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ne,C),Z(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},o,s),Z(null,null,d,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},f,p),Z(null,null,m,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},h,g),Z(null,null,v,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},y,b),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./normal.vertex-BwY-nn6b.js`),[],import.meta.url),F(()=>import(`./normal.fragment-DL4GZP4J.js`),[],import.meta.url)],()=>[F(()=>import(`./normal.vertex-DDLR1QAf.js`),[],import.meta.url),F(()=>import(`./normal.fragment-DnsMgXCO.js`),[],import.meta.url)]),e})();hn(`BABYLON.NormalMaterial`,nh),S(),uo(),sn(),_i(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var rh=class extends el{constructor(e){super(e),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.rebuild()}},ih=class e extends uc{constructor(e,t,n=!1){super(e,t,void 0,n),this._needAlphaBlending=!0,this.shadowColor=G.Black()}_createUniformBuffer(){super._createUniformBuffer(),this._uniformBuffer.useUbo&&(this._uniformBuffer.dispose(),this._uniformBuffer=new lr(this.getScene().getEngine(),void 0,void 0,this.name,!0),this._uniformBufferLayoutBuilt=!1)}needAlphaBlending(){return this._needAlphaBlending}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}get activeLight(){return this._activeLight}set activeLight(e){this._activeLight=e}_getFirstShadowLightForMesh(e){for(let t of e.lightSources)if(t.shadowEnabled)return t;return null}isReadyForSubMesh(t,n,r){this._uniformBufferLayoutBuilt||this.buildUniformLayout();let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=(this._callbackPluginEventGeneric(4,this._eventInfo),new rh(this._eventInfo.defineNames));let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(this._activeLight){for(let e of t.lightSources)if(e.shadowEnabled){if(this._activeLight===e)break;let n=t.lightSources.indexOf(this._activeLight);n!==-1&&(t.lightSources.splice(n,1),t.lightSources.splice(0,0,this._activeLight));break}}ft(o,s,this,a,!!r),nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,1);let c=this._getFirstShadowLightForMesh(t)?.getShadowGenerator();if(this._needAlphaBlending=!0,c&&c.getClassName&&c.getClassName()===`CascadedShadowGenerator`&&(this._needAlphaBlending=!c.autoCalcDepthBounds),this._eventInfo.defines=a,this._eventInfo.mesh=t,this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo),ue(t,a,!1,!0),this._callbackPluginEventPrepareDefines(this._eventInfo),this._eventInfo.isReadyForSubMesh=!0,this._eventInfo.defines=a,this._eventInfo.subMesh=n,this._callbackPluginEventIsReadyForSubMesh(this._eventInfo),!this._eventInfo.isReadyForSubMesh)return!1;if(a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,1),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),fn(i,t,a,r),or(i,a);let c=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vFogInfos`,`vFogColor`,`pointSize`,`alpha`,`shadowColor`,`mBones`,`logarithmicDepthConstant`],l=[],u=[`Scene`,`Material`],d={maxSimultaneousLights:1};ca(c),gi({uniformsNames:c,uniformBuffersNames:u,samplers:l,defines:a,maxSimultaneousLights:1,shaderLanguage:this._shaderLanguage}),this._eventInfo.fallbacks=r,this._eventInfo.fallbackRank=0,this._eventInfo.defines=a,this._eventInfo.uniforms=c,this._eventInfo.attributes=i,this._eventInfo.samplers=l,this._eventInfo.uniformBuffersNames=u,this._eventInfo.customCode=void 0,this._eventInfo.mesh=t,this._eventInfo.indexParameters=d,this._callbackPluginEventGeneric(128,this._eventInfo);let f=a.toString();n.setEffect(o.getEngine().createEffect(`shadowOnly`,{attributes:i,uniformsNames:c,uniformBuffersNames:u,samplers:l,defines:f,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:d,processCodeAfterIncludes:this._eventInfo.customCode,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(a){if(this._activeEffect=a,this._uniformBuffer.bindToEffect(a,`Material`),this.bindOnlyWorldMatrix(e),this.bindViewProjection(a),this._eventInfo.subMesh=n,this._callbackPluginEventHardBindForSubMesh(this._eventInfo),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._activeEffect.setFloat(`alpha`,this.alpha),this._activeEffect.setColor3(`shadowColor`,this.shadowColor),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a),this._eventInfo.subMesh=n,this._callbackPluginEventBindForSubMesh(this._eventInfo)),r.lightsEnabled){io(r,t,this._activeEffect,i,1);let e=this._getFirstShadowLightForMesh(t);e&&(e._renderId=-1)}(r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE||i.SHADOWCSM0)&&this.bindView(a),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n),this._uniformBuffer.update()}}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.ShadowOnlyMaterial`,e}getClassName(){return`ShadowOnlyMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}};ih._ShaderLoader=new de(()=>[F(()=>import(`./shadowOnly.vertex-D2U0vKxI.js`),[],import.meta.url),F(()=>import(`./shadowOnly.fragment-Bksnr4hG.js`),[],import.meta.url)],()=>[F(()=>import(`./shadowOnly.vertex-D0ZvprWC.js`),[],import.meta.url),F(()=>import(`./shadowOnly.fragment-D7UFP5_q.js`),[],import.meta.url)]),hn(`BABYLON.ShadowOnlyMaterial`,ih),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var ah=class extends el{constructor(){super(),this.DIFFUSE=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},oh=(()=>{var e,t,n,r;let i=uc,a,o=[],s=[],c,l=[],u=[],d,f=[],p=[],m,h=[],g=[],_,ee=[],te=[],v,y=[],b=[],S,ne=[],C=[];return e=class extends i{get diffuseTexture(){return Q(this,t,`f`)}set diffuseTexture(e){X(this,t,e,`f`)}get disableLighting(){return Q(this,n,`f`)}set disableLighting(e){X(this,n,e,`f`)}get maxSimultaneousLights(){return Q(this,r,`f`)}set maxSimultaneousLights(e){X(this,r,e,`f`)}constructor(e,i,a=!1){super(e,i,void 0,a),this._diffuseTexture=J(this,o,void 0),t.set(this,(J(this,s),J(this,l,void 0))),this.diffuseColor=(J(this,u),J(this,f,new G(1,1,1))),this._disableLighting=(J(this,p),J(this,h,!1)),n.set(this,(J(this,g),J(this,ee,void 0))),this._maxSimultaneousLights=(J(this,te),J(this,y,4)),r.set(this,(J(this,b),J(this,ne,void 0))),J(this,C)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new ah;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled&&this._diffuseTexture&&Y.DiffuseTextureEnabled)){if(this._diffuseTexture.isReady())a._needUVs=!0,a.DIFFUSE=!0;else return!1}if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vDiffuseInfos`,`mBones`,`diffuseMatrix`,`logarithmicDepthConstant`],u=[`diffuseSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`simple`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this._maxSimultaneousLights-1},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this._diffuseTexture&&Y.DiffuseTextureEnabled&&(this._activeEffect.setTexture(`diffuseSampler`,this._diffuseTexture),this._activeEffect.setFloat2(`vDiffuseInfos`,this._diffuseTexture.coordinatesIndex,this._diffuseTexture.level),this._activeEffect.setMatrix(`diffuseMatrix`,this._diffuseTexture.getTextureMatrix())),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this._diffuseTexture&&this._diffuseTexture.animations&&this._diffuseTexture.animations.length>0&&e.push(this._diffuseTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTexture&&e.push(this._diffuseTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this.diffuseTexture===e)}dispose(e){this._diffuseTexture&&this._diffuseTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.SimpleMaterial`,e}getClassName(){return`SimpleMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(i[Symbol.metadata]??null):void 0;a=[q(`diffuseTexture`)],c=[N(`_markAllSubMeshesAsTexturesDirty`)],d=[nr(`diffuse`)],m=[$(`disableLighting`)],_=[N(`_markAllSubMeshesAsLightsDirty`)],v=[$(`maxSimultaneousLights`)],S=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,c,{kind:`accessor`,name:`diffuseTexture`,static:!1,private:!1,access:{has:e=>`diffuseTexture`in e,get:e=>e.diffuseTexture,set:(e,t)=>{e.diffuseTexture=t}},metadata:t},l,u),Z(e,null,_,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},ee,te),Z(e,null,S,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ne,C),Z(null,null,a,{kind:`field`,name:`_diffuseTexture`,static:!1,private:!1,access:{has:e=>`_diffuseTexture`in e,get:e=>e._diffuseTexture,set:(e,t)=>{e._diffuseTexture=t}},metadata:t},o,s),Z(null,null,d,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},f,p),Z(null,null,m,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},h,g),Z(null,null,v,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},y,b),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./simple.vertex-Daxg5OtE.js`),[],import.meta.url),F(()=>import(`./simple.fragment-CjllLiO9.js`),[],import.meta.url)],()=>[F(()=>import(`./simple.vertex-CR7SlaM8.js`),[],import.meta.url),F(()=>import(`./simple.fragment-UOS8Jfoj.js`),[],import.meta.url)]),e})();hn(`BABYLON.SimpleMaterial`,oh),si(),R(),S(),c(),sn(),_i(),tt(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var sh=class extends el{constructor(){super(),this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.DITHER=!1,this.LOGARITHMICDEPTH=!1,this.SKY_RAW_HDR_OUTPUT=!1,this.rebuild()}};function ch(e){switch(e){case ro.TEXTURETYPE_HALF_FLOAT:return 65504;case ro.TEXTURETYPE_FLOAT:return 3e38;default:return 1}}var lh=(()=>{var e;let t=uc,n,r=[],i=[],a,o=[],s=[],c,l=[],u=[],d,f=[],p=[],m,h=[],g=[],_,ee=[],te=[],v,y=[],b=[],S,ne=[],C=[],w,T=[],E=[],re,D=[],O=[],ie,ae=[],k=[],A,oe=[],j=[],se,M=[],N=[],ce,P=[],I=[],fe,pe=[],L=[];return e=class extends t{constructor(e,t,n=!1){super(e,t,void 0,n),this.luminance=J(this,r,1),this.turbidity=(J(this,i),J(this,o,10)),this.rayleigh=(J(this,s),J(this,l,2)),this.mieCoefficient=(J(this,u),J(this,f,.005)),this.mieDirectionalG=(J(this,p),J(this,h,.8)),this.distance=(J(this,g),J(this,ee,500)),this.inclination=(J(this,te),J(this,y,.49)),this.azimuth=(J(this,b),J(this,ne,.25)),this.sunPosition=(J(this,C),J(this,T,new mt(0,100,0))),this.useSunPosition=(J(this,E),J(this,D,!1)),this.cameraOffset=(J(this,O),J(this,ae,mt.Zero())),this.up=(J(this,k),J(this,oe,mt.Up())),this.dithering=(J(this,j),J(this,M,!1)),this.rawHdrOutput=(J(this,N),J(this,P,!1)),this.cloudiness=(J(this,I),J(this,pe,0)),this._cameraPosition=(J(this,L),mt.Zero()),this._skyOrientation=new dt}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n){let r=n._drawWrapper;if(this.isFrozen&&r.effect&&r._wasPreviouslyReady)return!0;n.materialDefines||=new sh;let i=n.materialDefines,a=this.getScene();if(this._isReadyForSubMesh(n))return!0;if(nc(t,a,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,!1,i,void 0,void 0,void 0,this._isVertexOutputInvariant),ue(t,i,!0,!1),i.IMAGEPROCESSINGPOSTPROCESS!==a.imageProcessingConfiguration.applyByPostProcess&&i.markAsMiscDirty(),i.DITHER!==this.dithering&&i.markAsMiscDirty(),i.SKY_RAW_HDR_OUTPUT!==this.rawHdrOutput&&i.markAsMiscDirty(),i.isDirty){i.markAsProcessed(),a.resetCachedMaterial();let t=new hi;i.FOG&&t.addFallback(1,`FOG`),i.IMAGEPROCESSINGPOSTPROCESS=a.imageProcessingConfiguration.applyByPostProcess,i.DITHER=this.dithering,i.SKY_RAW_HDR_OUTPUT=this.rawHdrOutput;let r=[z.PositionKind];i.VERTEXCOLOR&&r.push(z.ColorKind);let o=[`world`,`viewProjection`,`view`,`vFogInfos`,`vFogColor`,`logarithmicDepthConstant`,`pointSize`,`luminance`,`turbidity`,`rayleigh`,`mieCoefficient`,`mieDirectionalG`,`sunPosition`,`cameraPosition`,`cameraOffset`,`up`,`cloudiness`,`maxColorValue`];ca(o);let s=i.toString();n.setEffect(a.getEngine().createEffect(`sky`,{attributes:r,uniformsNames:o,uniformBuffersNames:[],samplers:[],defines:s,fallbacks:t,onCompiled:this.onCompiled,onError:this.onError,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},a.getEngine()),i,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(i._renderId=a.getRenderId(),r._wasPreviouslyReady=!0,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;if(!a)return;this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),this._mustRebind(r,a,n)&&(ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r)),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect,this.rawHdrOutput);let o=r.activeCamera;if(o){let e=o.getWorldMatrix();this._cameraPosition.x=e.m[12],this._cameraPosition.y=e.m[13],this._cameraPosition.z=e.m[14],this._activeEffect.setVector3(`cameraPosition`,le.Vector3[0].copyFrom(this._cameraPosition).subtractInPlace(r.floatingOriginOffset))}if(this._activeEffect.setVector3(`cameraOffset`,this.cameraOffset),this._activeEffect.setVector3(`up`,this.up),(this.rawHdrOutput||this.luminance>0)&&this._activeEffect.setFloat(`luminance`,this.luminance),this._activeEffect.setFloat(`turbidity`,this.turbidity),this._activeEffect.setFloat(`rayleigh`,this.rayleigh),this._activeEffect.setFloat(`mieCoefficient`,this.mieCoefficient),this._activeEffect.setFloat(`mieDirectionalG`,this.mieDirectionalG),this._activeEffect.setFloat(`cloudiness`,this.cloudiness),this.rawHdrOutput){let e=r.getEngine()._currentRenderTarget;this._activeEffect.setFloat(`maxColorValue`,ch(e?.texture?.type))}if(!this.useSunPosition){let e=Math.PI*(this.inclination-.5),t=2*Math.PI*(this.azimuth-.5);this.sunPosition.x=this.distance*Math.cos(t)*Math.cos(e),this.sunPosition.y=this.distance*Math.sin(-e),this.sunPosition.z=this.distance*Math.sin(t)*Math.cos(e),dt.FromUnitVectorsToRef(mt.UpReadOnly,this.up,this._skyOrientation),this.sunPosition.rotateByQuaternionToRef(this._skyOrientation,this.sunPosition)}this._activeEffect.setVector3(`sunPosition`,this.sunPosition),this._afterBind(t,this._activeEffect,n)}getAnimatables(){return[]}dispose(e){super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.SkyMaterial`,e}getClassName(){return`SkyMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},(()=>{let x=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;n=[$()],a=[$()],c=[$()],d=[$()],m=[$()],_=[$()],v=[$()],S=[$()],w=[_r()],re=[$()],ie=[_r()],A=[_r()],se=[$()],ce=[$()],fe=[$()],Z(null,null,n,{kind:`field`,name:`luminance`,static:!1,private:!1,access:{has:e=>`luminance`in e,get:e=>e.luminance,set:(e,t)=>{e.luminance=t}},metadata:x},r,i),Z(null,null,a,{kind:`field`,name:`turbidity`,static:!1,private:!1,access:{has:e=>`turbidity`in e,get:e=>e.turbidity,set:(e,t)=>{e.turbidity=t}},metadata:x},o,s),Z(null,null,c,{kind:`field`,name:`rayleigh`,static:!1,private:!1,access:{has:e=>`rayleigh`in e,get:e=>e.rayleigh,set:(e,t)=>{e.rayleigh=t}},metadata:x},l,u),Z(null,null,d,{kind:`field`,name:`mieCoefficient`,static:!1,private:!1,access:{has:e=>`mieCoefficient`in e,get:e=>e.mieCoefficient,set:(e,t)=>{e.mieCoefficient=t}},metadata:x},f,p),Z(null,null,m,{kind:`field`,name:`mieDirectionalG`,static:!1,private:!1,access:{has:e=>`mieDirectionalG`in e,get:e=>e.mieDirectionalG,set:(e,t)=>{e.mieDirectionalG=t}},metadata:x},h,g),Z(null,null,_,{kind:`field`,name:`distance`,static:!1,private:!1,access:{has:e=>`distance`in e,get:e=>e.distance,set:(e,t)=>{e.distance=t}},metadata:x},ee,te),Z(null,null,v,{kind:`field`,name:`inclination`,static:!1,private:!1,access:{has:e=>`inclination`in e,get:e=>e.inclination,set:(e,t)=>{e.inclination=t}},metadata:x},y,b),Z(null,null,S,{kind:`field`,name:`azimuth`,static:!1,private:!1,access:{has:e=>`azimuth`in e,get:e=>e.azimuth,set:(e,t)=>{e.azimuth=t}},metadata:x},ne,C),Z(null,null,w,{kind:`field`,name:`sunPosition`,static:!1,private:!1,access:{has:e=>`sunPosition`in e,get:e=>e.sunPosition,set:(e,t)=>{e.sunPosition=t}},metadata:x},T,E),Z(null,null,re,{kind:`field`,name:`useSunPosition`,static:!1,private:!1,access:{has:e=>`useSunPosition`in e,get:e=>e.useSunPosition,set:(e,t)=>{e.useSunPosition=t}},metadata:x},D,O),Z(null,null,ie,{kind:`field`,name:`cameraOffset`,static:!1,private:!1,access:{has:e=>`cameraOffset`in e,get:e=>e.cameraOffset,set:(e,t)=>{e.cameraOffset=t}},metadata:x},ae,k),Z(null,null,A,{kind:`field`,name:`up`,static:!1,private:!1,access:{has:e=>`up`in e,get:e=>e.up,set:(e,t)=>{e.up=t}},metadata:x},oe,j),Z(null,null,se,{kind:`field`,name:`dithering`,static:!1,private:!1,access:{has:e=>`dithering`in e,get:e=>e.dithering,set:(e,t)=>{e.dithering=t}},metadata:x},M,N),Z(null,null,ce,{kind:`field`,name:`rawHdrOutput`,static:!1,private:!1,access:{has:e=>`rawHdrOutput`in e,get:e=>e.rawHdrOutput,set:(e,t)=>{e.rawHdrOutput=t}},metadata:x},P,I),Z(null,null,fe,{kind:`field`,name:`cloudiness`,static:!1,private:!1,access:{has:e=>`cloudiness`in e,get:e=>e.cloudiness,set:(e,t)=>{e.cloudiness=t}},metadata:x},pe,L),x&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:x})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./sky.vertex-1f5KznsM.js`),[],import.meta.url),F(()=>import(`./sky.fragment-IY6ngDn2.js`),[],import.meta.url)],()=>[F(()=>import(`./sky.vertex-B_y2Bte9.js`),[],import.meta.url),F(()=>import(`./sky.fragment-WZHpSYtC.js`),[],import.meta.url)]),e})();hn(`BABYLON.SkyMaterial`,lh),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var uh=class extends el{constructor(){super(),this.DIFFUSE=!1,this.BUMP=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},dh=(()=>{var e,t,n,r,i,a,o,s,c,l;let u=uc,d,f=[],p=[],m,h=[],g=[],_,ee=[],te=[],v,y=[],b=[],S,ne=[],C=[],w,T=[],E=[],re,D=[],O=[],ie,ae=[],k=[],A,oe=[],j=[],se,M=[],ce=[],le,P=[],I=[],fe,pe=[],L=[],R,me=[],he=[],ge,_e=[],B=[],et,tt=[],V=[],rt,it=[],at=[],ot,st=[],ct=[],lt,H=[],ut=[],U,dt=[],pt=[],mt,ht=[],gt=[],_t,en=[],tn=[];return e=class extends u{get mixTexture(){return Q(this,t,`f`)}set mixTexture(e){X(this,t,e,`f`)}get diffuseTexture1(){return Q(this,n,`f`)}set diffuseTexture1(e){X(this,n,e,`f`)}get diffuseTexture2(){return Q(this,r,`f`)}set diffuseTexture2(e){X(this,r,e,`f`)}get diffuseTexture3(){return Q(this,i,`f`)}set diffuseTexture3(e){X(this,i,e,`f`)}get bumpTexture1(){return Q(this,a,`f`)}set bumpTexture1(e){X(this,a,e,`f`)}get bumpTexture2(){return Q(this,o,`f`)}set bumpTexture2(e){X(this,o,e,`f`)}get bumpTexture3(){return Q(this,s,`f`)}set bumpTexture3(e){X(this,s,e,`f`)}get disableLighting(){return Q(this,c,`f`)}set disableLighting(e){X(this,c,e,`f`)}get maxSimultaneousLights(){return Q(this,l,`f`)}set maxSimultaneousLights(e){X(this,l,e,`f`)}constructor(e,u,d=!1){super(e,u,void 0,d),this._mixTexture=J(this,f,void 0),t.set(this,(J(this,p),J(this,h,void 0))),this._diffuseTexture1=(J(this,g),J(this,ee,void 0)),n.set(this,(J(this,te),J(this,y,void 0))),this._diffuseTexture2=(J(this,b),J(this,ne,void 0)),r.set(this,(J(this,C),J(this,T,void 0))),this._diffuseTexture3=(J(this,E),J(this,D,void 0)),i.set(this,(J(this,O),J(this,ae,void 0))),this._bumpTexture1=(J(this,k),J(this,oe,void 0)),a.set(this,(J(this,j),J(this,M,void 0))),this._bumpTexture2=(J(this,ce),J(this,P,void 0)),o.set(this,(J(this,I),J(this,pe,void 0))),this._bumpTexture3=(J(this,L),J(this,me,void 0)),s.set(this,(J(this,he),J(this,_e,void 0))),this.diffuseColor=(J(this,B),J(this,tt,new G(1,1,1))),this.specularColor=(J(this,V),J(this,it,new G(0,0,0))),this.specularPower=(J(this,at),J(this,st,64)),this._disableLighting=(J(this,ct),J(this,H,!1)),c.set(this,(J(this,ut),J(this,dt,void 0))),this._maxSimultaneousLights=(J(this,pt),J(this,ht,4)),l.set(this,(J(this,gt),J(this,en,void 0))),J(this,tn)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new uh;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(o.texturesEnabled){if(!this.mixTexture||!this.mixTexture.isReady())return!1;if(a._needUVs=!0,Y.DiffuseTextureEnabled){if(!this.diffuseTexture1||!this.diffuseTexture1.isReady()||!this.diffuseTexture2||!this.diffuseTexture2.isReady()||!this.diffuseTexture3||!this.diffuseTexture3.isReady())return!1;a.DIFFUSE=!0}if(this.bumpTexture1&&this.bumpTexture2&&this.bumpTexture3&&Y.BumpTextureEnabled){if(!this.bumpTexture1.isReady()||!this.bumpTexture2.isReady()||!this.bumpTexture3.isReady())return!1;a._needNormals=!0,a.BUMP=!0}}if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`vTextureInfos`,`mBones`,`textureMatrix`,`diffuse1Infos`,`diffuse2Infos`,`diffuse3Infos`],u=[`textureSampler`,`diffuse1Sampler`,`diffuse2Sampler`,`diffuse3Sampler`,`bump1Sampler`,`bump2Sampler`,`bump3Sampler`,`logarithmicDepthConstant`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`terrain`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`view`,r.getViewMatrix()),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,a,n)&&(this.mixTexture&&(this._activeEffect.setTexture(`textureSampler`,this._mixTexture),this._activeEffect.setFloat2(`vTextureInfos`,this._mixTexture.coordinatesIndex,this._mixTexture.level),this._activeEffect.setMatrix(`textureMatrix`,this._mixTexture.getTextureMatrix()),Y.DiffuseTextureEnabled&&(this._diffuseTexture1&&(this._activeEffect.setTexture(`diffuse1Sampler`,this._diffuseTexture1),this._activeEffect.setFloat2(`diffuse1Infos`,this._diffuseTexture1.uScale,this._diffuseTexture1.vScale)),this._diffuseTexture2&&(this._activeEffect.setTexture(`diffuse2Sampler`,this._diffuseTexture2),this._activeEffect.setFloat2(`diffuse2Infos`,this._diffuseTexture2.uScale,this._diffuseTexture2.vScale)),this._diffuseTexture3&&(this._activeEffect.setTexture(`diffuse3Sampler`,this._diffuseTexture3),this._activeEffect.setFloat2(`diffuse3Infos`,this._diffuseTexture3.uScale,this._diffuseTexture3.vScale))),Y.BumpTextureEnabled&&r.getEngine().getCaps().standardDerivatives&&(this._bumpTexture1&&this._activeEffect.setTexture(`bump1Sampler`,this._bumpTexture1),this._bumpTexture2&&this._activeEffect.setTexture(`bump2Sampler`,this._bumpTexture2),this._bumpTexture3&&this._activeEffect.setTexture(`bump3Sampler`,this._bumpTexture3))),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.mixTexture&&this.mixTexture.animations&&this.mixTexture.animations.length>0&&e.push(this.mixTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._mixTexture&&e.push(this._mixTexture),this._diffuseTexture1&&e.push(this._diffuseTexture1),this._diffuseTexture2&&e.push(this._diffuseTexture2),this._diffuseTexture3&&e.push(this._diffuseTexture3),this._bumpTexture1&&e.push(this._bumpTexture1),this._bumpTexture2&&e.push(this._bumpTexture2),this._bumpTexture3&&e.push(this._bumpTexture3),e}hasTexture(e){return!!(super.hasTexture(e)||this._mixTexture===e||this._diffuseTexture1===e||this._diffuseTexture2===e||this._diffuseTexture3===e||this._bumpTexture1===e||this._bumpTexture2===e||this._bumpTexture3===e)}dispose(e){this.mixTexture&&this.mixTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.TerrainMaterial`,e}getClassName(){return`TerrainMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(u[Symbol.metadata]??null):void 0;d=[q(`mixTexture`)],m=[N(`_markAllSubMeshesAsTexturesDirty`)],_=[q(`diffuseTexture1`)],v=[N(`_markAllSubMeshesAsTexturesDirty`)],S=[q(`diffuseTexture2`)],w=[N(`_markAllSubMeshesAsTexturesDirty`)],re=[q(`diffuseTexture3`)],ie=[N(`_markAllSubMeshesAsTexturesDirty`)],A=[q(`bumpTexture1`)],se=[N(`_markAllSubMeshesAsTexturesDirty`)],le=[q(`bumpTexture2`)],fe=[N(`_markAllSubMeshesAsTexturesDirty`)],R=[q(`bumpTexture3`)],ge=[N(`_markAllSubMeshesAsTexturesDirty`)],et=[nr()],rt=[nr()],ot=[$()],lt=[$(`disableLighting`)],U=[N(`_markAllSubMeshesAsLightsDirty`)],mt=[$(`maxSimultaneousLights`)],_t=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,m,{kind:`accessor`,name:`mixTexture`,static:!1,private:!1,access:{has:e=>`mixTexture`in e,get:e=>e.mixTexture,set:(e,t)=>{e.mixTexture=t}},metadata:t},h,g),Z(e,null,v,{kind:`accessor`,name:`diffuseTexture1`,static:!1,private:!1,access:{has:e=>`diffuseTexture1`in e,get:e=>e.diffuseTexture1,set:(e,t)=>{e.diffuseTexture1=t}},metadata:t},y,b),Z(e,null,w,{kind:`accessor`,name:`diffuseTexture2`,static:!1,private:!1,access:{has:e=>`diffuseTexture2`in e,get:e=>e.diffuseTexture2,set:(e,t)=>{e.diffuseTexture2=t}},metadata:t},T,E),Z(e,null,ie,{kind:`accessor`,name:`diffuseTexture3`,static:!1,private:!1,access:{has:e=>`diffuseTexture3`in e,get:e=>e.diffuseTexture3,set:(e,t)=>{e.diffuseTexture3=t}},metadata:t},ae,k),Z(e,null,se,{kind:`accessor`,name:`bumpTexture1`,static:!1,private:!1,access:{has:e=>`bumpTexture1`in e,get:e=>e.bumpTexture1,set:(e,t)=>{e.bumpTexture1=t}},metadata:t},M,ce),Z(e,null,fe,{kind:`accessor`,name:`bumpTexture2`,static:!1,private:!1,access:{has:e=>`bumpTexture2`in e,get:e=>e.bumpTexture2,set:(e,t)=>{e.bumpTexture2=t}},metadata:t},pe,L),Z(e,null,ge,{kind:`accessor`,name:`bumpTexture3`,static:!1,private:!1,access:{has:e=>`bumpTexture3`in e,get:e=>e.bumpTexture3,set:(e,t)=>{e.bumpTexture3=t}},metadata:t},_e,B),Z(e,null,U,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},dt,pt),Z(e,null,_t,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},en,tn),Z(null,null,d,{kind:`field`,name:`_mixTexture`,static:!1,private:!1,access:{has:e=>`_mixTexture`in e,get:e=>e._mixTexture,set:(e,t)=>{e._mixTexture=t}},metadata:t},f,p),Z(null,null,_,{kind:`field`,name:`_diffuseTexture1`,static:!1,private:!1,access:{has:e=>`_diffuseTexture1`in e,get:e=>e._diffuseTexture1,set:(e,t)=>{e._diffuseTexture1=t}},metadata:t},ee,te),Z(null,null,S,{kind:`field`,name:`_diffuseTexture2`,static:!1,private:!1,access:{has:e=>`_diffuseTexture2`in e,get:e=>e._diffuseTexture2,set:(e,t)=>{e._diffuseTexture2=t}},metadata:t},ne,C),Z(null,null,re,{kind:`field`,name:`_diffuseTexture3`,static:!1,private:!1,access:{has:e=>`_diffuseTexture3`in e,get:e=>e._diffuseTexture3,set:(e,t)=>{e._diffuseTexture3=t}},metadata:t},D,O),Z(null,null,A,{kind:`field`,name:`_bumpTexture1`,static:!1,private:!1,access:{has:e=>`_bumpTexture1`in e,get:e=>e._bumpTexture1,set:(e,t)=>{e._bumpTexture1=t}},metadata:t},oe,j),Z(null,null,le,{kind:`field`,name:`_bumpTexture2`,static:!1,private:!1,access:{has:e=>`_bumpTexture2`in e,get:e=>e._bumpTexture2,set:(e,t)=>{e._bumpTexture2=t}},metadata:t},P,I),Z(null,null,R,{kind:`field`,name:`_bumpTexture3`,static:!1,private:!1,access:{has:e=>`_bumpTexture3`in e,get:e=>e._bumpTexture3,set:(e,t)=>{e._bumpTexture3=t}},metadata:t},me,he),Z(null,null,et,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},tt,V),Z(null,null,rt,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},it,at),Z(null,null,ot,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},st,ct),Z(null,null,lt,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},H,ut),Z(null,null,mt,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},ht,gt),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./terrain.vertex-B27Us6BT.js`),[],import.meta.url),F(()=>import(`./terrain.fragment-DRw5bwXM.js`),[],import.meta.url)],()=>[F(()=>import(`./terrain.vertex-DXW8kmpl.js`),[],import.meta.url),F(()=>import(`./terrain.fragment-P_II8TDP.js`),[],import.meta.url)]),e})();hn(`BABYLON.TerrainMaterial`,dh),si(),R(),S(),uo(),sn(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ui(),ds(),pr();var fh=class extends el{constructor(){super(),this.DIFFUSEX=!1,this.DIFFUSEY=!1,this.DIFFUSEZ=!1,this.BUMPX=!1,this.BUMPY=!1,this.BUMPZ=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.SPECULARTERM=!1,this.NORMAL=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.NONUNIFORMSCALING=!1,this.LOGARITHMICDEPTH=!1,this.AREALIGHTSUPPORTED=!0,this.AREALIGHTNOROUGHTNESS=!0,this.rebuild()}},ph=(()=>{var e,t,n,r,i,a,o,s,c;let l=uc,u,d=[],f=[],p,m=[],h=[],g,_=[],ee=[],te,v=[],y=[],b,S=[],ne=[],C,w=[],T=[],E,re=[],D=[],O,ie=[],ae=[],k,A=[],oe=[],j,se=[],M=[],ce,le=[],P=[],I,fe=[],pe=[],L,R=[],me=[],he,ge=[],_e=[],B,et=[],tt=[],V,rt=[],it=[],at,ot=[],st=[],ct,lt=[],H=[],ut,U=[],dt=[],pt,mt=[],ht=[],gt,_t=[],en=[];return e=class extends l{get diffuseTextureX(){return Q(this,t,`f`)}set diffuseTextureX(e){X(this,t,e,`f`)}get diffuseTextureY(){return Q(this,n,`f`)}set diffuseTextureY(e){X(this,n,e,`f`)}get diffuseTextureZ(){return Q(this,r,`f`)}set diffuseTextureZ(e){X(this,r,e,`f`)}get normalTextureX(){return Q(this,i,`f`)}set normalTextureX(e){X(this,i,e,`f`)}get normalTextureY(){return Q(this,a,`f`)}set normalTextureY(e){X(this,a,e,`f`)}get normalTextureZ(){return Q(this,o,`f`)}set normalTextureZ(e){X(this,o,e,`f`)}get disableLighting(){return Q(this,s,`f`)}set disableLighting(e){X(this,s,e,`f`)}get maxSimultaneousLights(){return Q(this,c,`f`)}set maxSimultaneousLights(e){X(this,c,e,`f`)}constructor(e,l,u=!1){super(e,l,void 0,u),this.mixTexture=J(this,d,void 0),this._diffuseTextureX=(J(this,f),J(this,m,void 0)),t.set(this,(J(this,h),J(this,_,void 0))),this._diffuseTextureY=(J(this,ee),J(this,v,void 0)),n.set(this,(J(this,y),J(this,S,void 0))),this._diffuseTextureZ=(J(this,ne),J(this,w,void 0)),r.set(this,(J(this,T),J(this,re,void 0))),this._normalTextureX=(J(this,D),J(this,ie,void 0)),i.set(this,(J(this,ae),J(this,A,void 0))),this._normalTextureY=(J(this,oe),J(this,se,void 0)),a.set(this,(J(this,M),J(this,le,void 0))),this._normalTextureZ=(J(this,P),J(this,fe,void 0)),o.set(this,(J(this,pe),J(this,R,void 0))),this.tileSize=(J(this,me),J(this,ge,1)),this.diffuseColor=(J(this,_e),J(this,et,new G(1,1,1))),this.specularColor=(J(this,tt),J(this,rt,new G(.2,.2,.2))),this.specularPower=(J(this,it),J(this,ot,64)),this._disableLighting=(J(this,st),J(this,lt,!1)),s.set(this,(J(this,H),J(this,U,void 0))),this._maxSimultaneousLights=(J(this,dt),J(this,mt,4)),c.set(this,(J(this,ht),J(this,_t,void 0))),J(this,en)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new fh;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&o.texturesEnabled){if(Y.DiffuseTextureEnabled){let e=[this.diffuseTextureX,this.diffuseTextureY,this.diffuseTextureZ],t=[`DIFFUSEX`,`DIFFUSEY`,`DIFFUSEZ`];for(let n=0;n<e.length;n++)if(e[n]){if(e[n].isReady())a[t[n]]=!0;else return!1}}if(Y.BumpTextureEnabled){let e=[this.normalTextureX,this.normalTextureY,this.normalTextureZ],t=[`BUMPX`,`BUMPY`,`BUMPZ`];for(let n=0;n<e.length;n++)if(e[n]){if(e[n].isReady())a[t[n]]=!0;else return!1}}}if(nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._needNormals=lc(o,t,a,!1,this._maxSimultaneousLights,this._disableLighting),ft(o,s,this,a,!!r),ue(t,a,!0,!0),a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t),a.IMAGEPROCESSINGPOSTPROCESS=o.imageProcessingConfiguration.applyByPostProcess;let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=[`world`,`view`,`viewProjection`,`vEyePosition`,`vLightsType`,`vDiffuseColor`,`vSpecularColor`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`tileSize`],u=[`diffuseSamplerX`,`diffuseSamplerY`,`diffuseSamplerZ`,`normalSamplerX`,`normalSamplerY`,`normalSamplerZ`,`logarithmicDepthConstant`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`],d=[];ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`triplanar`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this.maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),i=n.materialDefines;if(!i)return;let a=n.effect;a&&(this._activeEffect=a,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._activeEffect.setFloat(`tileSize`,this.tileSize),this._mustRebind(r,a,n)&&(this.diffuseTextureX&&this._activeEffect.setTexture(`diffuseSamplerX`,this.diffuseTextureX),this.diffuseTextureY&&this._activeEffect.setTexture(`diffuseSamplerY`,this.diffuseTextureY),this.diffuseTextureZ&&this._activeEffect.setTexture(`diffuseSamplerZ`,this.diffuseTextureZ),this.normalTextureX&&this._activeEffect.setTexture(`normalSamplerX`,this.normalTextureX),this.normalTextureY&&this._activeEffect.setTexture(`normalSamplerY`,this.normalTextureY),this.normalTextureZ&&this._activeEffect.setTexture(`normalSamplerZ`,this.normalTextureZ),ni(a,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(i,a,r),r.bindEyePosition(a)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),i.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,i,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),this._afterBind(t,this._activeEffect,n))}getAnimatables(){let e=[];return this.mixTexture&&this.mixTexture.animations&&this.mixTexture.animations.length>0&&e.push(this.mixTexture),e}getActiveTextures(){let e=super.getActiveTextures();return this._diffuseTextureX&&e.push(this._diffuseTextureX),this._diffuseTextureY&&e.push(this._diffuseTextureY),this._diffuseTextureZ&&e.push(this._diffuseTextureZ),this._normalTextureX&&e.push(this._normalTextureX),this._normalTextureY&&e.push(this._normalTextureY),this._normalTextureZ&&e.push(this._normalTextureZ),e}hasTexture(e){return!!(super.hasTexture(e)||this._diffuseTextureX===e||this._diffuseTextureY===e||this._diffuseTextureZ===e||this._normalTextureX===e||this._normalTextureY===e||this._normalTextureZ===e)}dispose(e){this.mixTexture&&this.mixTexture.dispose(),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();return e.customType=`BABYLON.TriPlanarMaterial`,e}getClassName(){return`TriPlanarMaterial`}static Parse(t,n,r){return W.Parse(()=>new e(t.name,n),t,n,r)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakMap,c=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;u=[q()],p=[q(`diffuseTextureX`)],g=[N(`_markAllSubMeshesAsTexturesDirty`)],te=[q(`diffuseTexturY`)],b=[N(`_markAllSubMeshesAsTexturesDirty`)],C=[q(`diffuseTextureZ`)],E=[N(`_markAllSubMeshesAsTexturesDirty`)],O=[q(`normalTextureX`)],k=[N(`_markAllSubMeshesAsTexturesDirty`)],j=[q(`normalTextureY`)],ce=[N(`_markAllSubMeshesAsTexturesDirty`)],I=[q(`normalTextureZ`)],L=[N(`_markAllSubMeshesAsTexturesDirty`)],he=[$()],B=[nr()],V=[nr()],at=[$()],ct=[$(`disableLighting`)],ut=[N(`_markAllSubMeshesAsLightsDirty`)],pt=[$(`maxSimultaneousLights`)],gt=[N(`_markAllSubMeshesAsLightsDirty`)],Z(e,null,g,{kind:`accessor`,name:`diffuseTextureX`,static:!1,private:!1,access:{has:e=>`diffuseTextureX`in e,get:e=>e.diffuseTextureX,set:(e,t)=>{e.diffuseTextureX=t}},metadata:t},_,ee),Z(e,null,b,{kind:`accessor`,name:`diffuseTextureY`,static:!1,private:!1,access:{has:e=>`diffuseTextureY`in e,get:e=>e.diffuseTextureY,set:(e,t)=>{e.diffuseTextureY=t}},metadata:t},S,ne),Z(e,null,E,{kind:`accessor`,name:`diffuseTextureZ`,static:!1,private:!1,access:{has:e=>`diffuseTextureZ`in e,get:e=>e.diffuseTextureZ,set:(e,t)=>{e.diffuseTextureZ=t}},metadata:t},re,D),Z(e,null,k,{kind:`accessor`,name:`normalTextureX`,static:!1,private:!1,access:{has:e=>`normalTextureX`in e,get:e=>e.normalTextureX,set:(e,t)=>{e.normalTextureX=t}},metadata:t},A,oe),Z(e,null,ce,{kind:`accessor`,name:`normalTextureY`,static:!1,private:!1,access:{has:e=>`normalTextureY`in e,get:e=>e.normalTextureY,set:(e,t)=>{e.normalTextureY=t}},metadata:t},le,P),Z(e,null,L,{kind:`accessor`,name:`normalTextureZ`,static:!1,private:!1,access:{has:e=>`normalTextureZ`in e,get:e=>e.normalTextureZ,set:(e,t)=>{e.normalTextureZ=t}},metadata:t},R,me),Z(e,null,ut,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},U,dt),Z(e,null,gt,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},_t,en),Z(null,null,u,{kind:`field`,name:`mixTexture`,static:!1,private:!1,access:{has:e=>`mixTexture`in e,get:e=>e.mixTexture,set:(e,t)=>{e.mixTexture=t}},metadata:t},d,f),Z(null,null,p,{kind:`field`,name:`_diffuseTextureX`,static:!1,private:!1,access:{has:e=>`_diffuseTextureX`in e,get:e=>e._diffuseTextureX,set:(e,t)=>{e._diffuseTextureX=t}},metadata:t},m,h),Z(null,null,te,{kind:`field`,name:`_diffuseTextureY`,static:!1,private:!1,access:{has:e=>`_diffuseTextureY`in e,get:e=>e._diffuseTextureY,set:(e,t)=>{e._diffuseTextureY=t}},metadata:t},v,y),Z(null,null,C,{kind:`field`,name:`_diffuseTextureZ`,static:!1,private:!1,access:{has:e=>`_diffuseTextureZ`in e,get:e=>e._diffuseTextureZ,set:(e,t)=>{e._diffuseTextureZ=t}},metadata:t},w,T),Z(null,null,O,{kind:`field`,name:`_normalTextureX`,static:!1,private:!1,access:{has:e=>`_normalTextureX`in e,get:e=>e._normalTextureX,set:(e,t)=>{e._normalTextureX=t}},metadata:t},ie,ae),Z(null,null,j,{kind:`field`,name:`_normalTextureY`,static:!1,private:!1,access:{has:e=>`_normalTextureY`in e,get:e=>e._normalTextureY,set:(e,t)=>{e._normalTextureY=t}},metadata:t},se,M),Z(null,null,I,{kind:`field`,name:`_normalTextureZ`,static:!1,private:!1,access:{has:e=>`_normalTextureZ`in e,get:e=>e._normalTextureZ,set:(e,t)=>{e._normalTextureZ=t}},metadata:t},fe,pe),Z(null,null,he,{kind:`field`,name:`tileSize`,static:!1,private:!1,access:{has:e=>`tileSize`in e,get:e=>e.tileSize,set:(e,t)=>{e.tileSize=t}},metadata:t},ge,_e),Z(null,null,B,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},et,tt),Z(null,null,V,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},rt,it),Z(null,null,at,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},ot,st),Z(null,null,ct,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},lt,H),Z(null,null,pt,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},mt,ht),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./triplanar.vertex-BYY9Kt5C.js`),[],import.meta.url),F(()=>import(`./triplanar.fragment-D8O9utPq.js`),[],import.meta.url)],()=>[F(()=>import(`./triplanar.vertex-D4J9Kmr6.js`),[],import.meta.url),F(()=>import(`./triplanar.fragment-Cxfgtszd.js`),[],import.meta.url)]),e})();hn(`BABYLON.TriPlanarMaterial`,ph),si(),R(),S(),c(),uo(),tt(),un(),sn(),at(),_i(),ma(),_e(),rr(),ur(),_s(),mo(),ua(),ui(),ds(),pc(),pr();var mh=class extends el{constructor(){super(),this.BUMP=!1,this.REFLECTION=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.POINTSIZE=!1,this.FOG=!1,this.NORMAL=!1,this.UV1=!1,this.UV2=!1,this.VERTEXCOLOR=!1,this.VERTEXALPHA=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.INSTANCES=!1,this.INSTANCESCOLOR=!1,this.SPECULARTERM=!1,this.LOGARITHMICDEPTH=!1,this.USE_REVERSE_DEPTHBUFFER=!1,this.FRESNELSEPARATE=!1,this.BUMPSUPERIMPOSE=!1,this.BUMPAFFECTSREFLECTION=!1,this.USE_WORLD_COORDINATES=!1,this.IMAGEPROCESSING=!1,this.WHITEBALANCE=!1,this.VIGNETTE=!1,this.VIGNETTEBLENDMODEMULTIPLY=!1,this.VIGNETTEBLENDMODEOPAQUE=!1,this.TONEMAPPING=0,this.CONTRAST=!1,this.EXPOSURE=!1,this.COLORCURVES=!1,this.COLORGRADING=!1,this.COLORGRADING3D=!1,this.SAMPLER3DGREENDEPTH=!1,this.SAMPLER3DBGRMAP=!1,this.DITHER=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.rebuild()}},hh=(()=>{var e,t,n,r,a,o,s,c;let l=uc,u,d=[],f=[],p,h=[],g=[],_,ee=[],v=[],y,b=[],S=[],C,w=[],T=[],E,re=[],D=[],O,ie=[],ae=[],k,A=[],oe=[],j,se=[],M=[],ce,P=[],I=[],pe,L=[],R=[],me,ge=[],_e=[],B,et=[],tt=[],V,rt=[],at=[],ot,st=[],ct=[],lt,H=[],ut=[],U,dt=[],pt=[],ht,gt=[],_t=[],en,tn=[],nn=[],rn,an=[],sn=[],cn,ln=[],un=[],dn,pn=[],hn=[],gn,_n=[],er=[],rr,ir=[],ar=[],sr,lr=[],ur=[],dr,fr=[],pr=[],hr,K=[],gr=[],_r,ei=[],ti=[],ri,ii=[],ai=[];return e=class extends l{get bumpTexture(){return Q(this,t,`f`)}set bumpTexture(e){X(this,t,e,`f`)}get disableLighting(){return Q(this,n,`f`)}set disableLighting(e){X(this,n,e,`f`)}get maxSimultaneousLights(){return Q(this,r,`f`)}set maxSimultaneousLights(e){X(this,r,e,`f`)}get bumpSuperimpose(){return Q(this,a,`f`)}set bumpSuperimpose(e){X(this,a,e,`f`)}get fresnelSeparate(){return Q(this,o,`f`)}set fresnelSeparate(e){X(this,o,e,`f`)}get bumpAffectsReflection(){return Q(this,s,`f`)}set bumpAffectsReflection(e){X(this,s,e,`f`)}get useWorldCoordinatesForWaveDeformation(){return Q(this,c,`f`)}set useWorldCoordinatesForWaveDeformation(e){X(this,c,e,`f`)}get hasRenderTargetTextures(){return!0}constructor(e,i,l=new he(512,512),u=!1){super(e,i,void 0,u),this.renderTargetSize=l,this._bumpTexture=J(this,d,void 0),t.set(this,(J(this,f),J(this,h,void 0))),this.diffuseColor=(J(this,g),J(this,ee,new G(1,1,1))),this.specularColor=(J(this,v),J(this,b,new G(0,0,0))),this.specularPower=(J(this,S),J(this,w,64)),this._disableLighting=(J(this,T),J(this,re,!1)),n.set(this,(J(this,D),J(this,ie,void 0))),this._maxSimultaneousLights=(J(this,ae),J(this,A,4)),r.set(this,(J(this,oe),J(this,se,void 0))),this.windForce=(J(this,M),J(this,P,6)),this.windDirection=(J(this,I),J(this,L,new he(0,1))),this.waveHeight=(J(this,R),J(this,ge,.4)),this.bumpHeight=(J(this,_e),J(this,et,.4)),this._bumpSuperimpose=(J(this,tt),J(this,rt,!1)),a.set(this,(J(this,at),J(this,st,void 0))),this._fresnelSeparate=(J(this,ct),J(this,H,!1)),o.set(this,(J(this,ut),J(this,dt,void 0))),this._bumpAffectsReflection=(J(this,pt),J(this,gt,!1)),s.set(this,(J(this,_t),J(this,tn,void 0))),this.waterColor=(J(this,nn),J(this,an,new G(.1,.1,.6))),this.colorBlendFactor=(J(this,sn),J(this,ln,.2)),this.waterColor2=(J(this,un),J(this,pn,new G(.1,.1,.6))),this.colorBlendFactor2=(J(this,hn),J(this,_n,.2)),this.waveLength=(J(this,er),J(this,ir,.1)),this.waveSpeed=(J(this,ar),J(this,lr,1)),this.waveCount=(J(this,ur),J(this,fr,20)),this.disableClipPlane=(J(this,pr),J(this,K,!1)),this._useWorldCoordinatesForWaveDeformation=(J(this,gr),J(this,ei,!1)),c.set(this,(J(this,ti),J(this,ii,void 0))),this._renderTargets=(J(this,ai),new os(16)),this._mesh=null,this._reflectionTransform=it.Zero(),this._offsetMirror=it.Zero(),this._tempPlane=new m(0,0,0,0),this._lastTime=0,this._lastDeltaTime=0,this._createRenderTargets(this.getScene(),l),this.getRenderTargetTextures=()=>(this._renderTargets.reset(),this._renderTargets.push(this._reflectionRTT),this._renderTargets.push(this._refractionRTT),this._renderTargets),this._imageProcessingConfiguration=this.getScene().imageProcessingConfiguration,this._imageProcessingConfiguration&&(this._imageProcessingObserver=this._imageProcessingConfiguration.onUpdateParameters.add(()=>{this._markAllSubMeshesAsImageProcessingDirty()}))}get refractionTexture(){return this._refractionRTT}get reflectionTexture(){return this._reflectionRTT}addToRenderList(e){this._refractionRTT&&this._refractionRTT.renderList&&this._refractionRTT.renderList.push(e),this._reflectionRTT&&this._reflectionRTT.renderList&&this._reflectionRTT.renderList.push(e)}removeFromRenderList(e){if(this._refractionRTT&&this._refractionRTT.renderList){let t=this._refractionRTT.renderList.indexOf(e);t!==-1&&this._refractionRTT.renderList.splice(t,1)}if(this._reflectionRTT&&this._reflectionRTT.renderList){let t=this._reflectionRTT.renderList.indexOf(e);t!==-1&&this._reflectionRTT.renderList.splice(t,1)}}enableRenderTargets(e){let t=+!!e;this._refractionRTT&&(this._refractionRTT.refreshRate=t),this._reflectionRTT&&(this._reflectionRTT.refreshRate=t)}getRenderList(){return this._refractionRTT?this._refractionRTT.renderList:[]}get renderTargetsEnabled(){return!(this._refractionRTT&&this._refractionRTT.refreshRate===0)}needAlphaBlending(){return this.alpha<1}needAlphaTesting(){return!1}getAlphaTestTexture(){return null}isReadyForSubMesh(t,n,r){let i=n._drawWrapper;if(this.isFrozen&&i.effect&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=new mh;let a=n.materialDefines,o=this.getScene();if(this._isReadyForSubMesh(n))return!0;let s=o.getEngine();if(a._areTexturesDirty&&(a._needUVs=!1,o.texturesEnabled)){if(this.bumpTexture&&Y.BumpTextureEnabled){if(this.bumpTexture.isReady())a._needUVs=!0,a.BUMP=!0;else return!1}Y.ReflectionTextureEnabled&&(a.REFLECTION=!0)}if(ft(o,s,this,a,!!r),nc(t,o,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),a,void 0,void 0,void 0,this._isVertexOutputInvariant),a._areMiscDirty&&(a.FRESNELSEPARATE=this._fresnelSeparate,a.BUMPSUPERIMPOSE=this._bumpSuperimpose,a.BUMPAFFECTSREFLECTION=this._bumpAffectsReflection,a.USE_WORLD_COORDINATES=this._useWorldCoordinatesForWaveDeformation),a._needNormals=lc(o,t,a,!0,this._maxSimultaneousLights,this._disableLighting),a._areImageProcessingDirty&&this._imageProcessingConfiguration){if(!this._imageProcessingConfiguration.isReady())return!1;this._imageProcessingConfiguration.prepareDefines(a),a.IS_REFLECTION_LINEAR=this.reflectionTexture!=null&&!this.reflectionTexture.gammaSpace,a.IS_REFRACTION_LINEAR=this.refractionTexture!=null&&!this.refractionTexture.gammaSpace}if(ue(t,a,!0,!0),this._mesh=t,this._waitingRenderList){for(let e=0;e<this._waitingRenderList.length;e++)this.addToRenderList(o.getNodeById(this._waitingRenderList[e]));this._waitingRenderList=null}if(a.isDirty){a.markAsProcessed(),o.resetCachedMaterial();let r=new hi;a.FOG&&r.addFallback(1,`FOG`),a.LOGARITHMICDEPTH&&r.addFallback(0,`LOGARITHMICDEPTH`),tr(a,r,this.maxSimultaneousLights),a.NUM_BONE_INFLUENCERS>0&&r.addCPUSkinningFallback(0,t);let i=[z.PositionKind];a.NORMAL&&i.push(z.NormalKind),a.UV1&&i.push(z.UVKind),a.UV2&&i.push(z.UV2Kind),a.VERTEXCOLOR&&i.push(z.ColorKind),fn(i,t,a,r),or(i,a);let c=a.toString(),l=`world.view.viewProjection.vEyePosition.vLightsType.vDiffuseColor.vSpecularColor.vFogInfos.vFogColor.pointSize.vNormalInfos.mBones.normalMatrix.logarithmicDepthConstant.reflectionViewProjection.windDirection.waveLength.time.windForce.cameraPosition.bumpHeight.waveHeight.waterColor.waterColor2.colorBlendFactor.colorBlendFactor2.waveSpeed.waveCount`.split(`.`),u=[`normalSampler`,`refractionSampler`,`reflectionSampler`],d=[];fe&&(fe.PrepareUniforms(l,a),fe.PrepareSamplers(u,a)),ca(l),gi({uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:a,maxSimultaneousLights:this.maxSimultaneousLights,shaderLanguage:this._shaderLanguage}),n.setEffect(o.getEngine().createEffect(`water`,{attributes:i,uniformsNames:l,uniformBuffersNames:d,samplers:u,defines:c,fallbacks:r,onCompiled:this.onCompiled,onError:this.onError,indexParameters:{maxSimultaneousLights:this._maxSimultaneousLights},shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},s),a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!0,i._wasPreviouslyUsingInstances=!!r,!0)}bindForSubMesh(e,t,n){let r=this.getScene(),a=n.materialDefines;if(!a)return;let o=n.effect;if(!o||!this._mesh)return;this._activeEffect=o,this.bindOnlyWorldMatrix(e),this._activeEffect.setMatrix(`viewProjection`,r.getTransformMatrix()),on(t,this._activeEffect),this._mustRebind(r,o,n)&&(this.bumpTexture&&Y.BumpTextureEnabled&&(this._activeEffect.setTexture(`normalSampler`,this.bumpTexture),this._activeEffect.setFloat2(`vNormalInfos`,this.bumpTexture.coordinatesIndex,this.bumpTexture.level),this._activeEffect.setMatrix(`normalMatrix`,this.bumpTexture.getTextureMatrix())),ni(o,this,r),this.pointsCloud&&this._activeEffect.setFloat(`pointSize`,this.pointSize),this._useLogarithmicDepth&&nt(a,o,r),r.bindEyePosition(o)),this._activeEffect.setColor4(`vDiffuseColor`,this.diffuseColor,this.alpha*t.visibility),a.SPECULARTERM&&this._activeEffect.setColor4(`vSpecularColor`,this.specularColor,this.specularPower),r.lightsEnabled&&!this.disableLighting&&io(r,t,this._activeEffect,a,this.maxSimultaneousLights),r.fogEnabled&&t.applyFog&&r.fogMode!==mn.FOGMODE_NONE&&this._activeEffect.setMatrix(`view`,r.getViewMatrix()),x(r,t,this._activeEffect),nt(a,this._activeEffect,r),Y.ReflectionTextureEnabled&&(this._activeEffect.setTexture(`refractionSampler`,this._refractionRTT),this._activeEffect.setTexture(`reflectionSampler`,this._reflectionRTT));let s=le.Matrix[3].copyFrom(this._reflectionTransform);if(r.floatingOriginMode){let e=te(r.floatingOriginOffset,r.getViewMatrix(),le.Matrix[1]);i(this._offsetMirror,e,s)}s.multiplyToRef(r.getProjectionMatrix(),s);let c=r.getEngine().getDeltaTime();c!==this._lastDeltaTime&&(this._lastDeltaTime=c,this._lastTime+=this._lastDeltaTime),this._activeEffect.setMatrix(`reflectionViewProjection`,s),this._activeEffect.setVector2(`windDirection`,this.windDirection),this._activeEffect.setFloat(`waveLength`,this.waveLength),this._activeEffect.setFloat(`time`,this._lastTime/1e5),this._activeEffect.setFloat(`windForce`,this.windForce),this._activeEffect.setFloat(`waveHeight`,this.waveHeight),this._activeEffect.setFloat(`bumpHeight`,this.bumpHeight),this._activeEffect.setColor4(`waterColor`,this.waterColor,1),this._activeEffect.setFloat(`colorBlendFactor`,this.colorBlendFactor),this._activeEffect.setColor4(`waterColor2`,this.waterColor2,1),this._activeEffect.setFloat(`colorBlendFactor2`,this.colorBlendFactor2),this._activeEffect.setFloat(`waveSpeed`,this.waveSpeed),this._activeEffect.setFloat(`waveCount`,this.waveCount),this._imageProcessingConfiguration&&!this._imageProcessingConfiguration.applyByPostProcess&&this._imageProcessingConfiguration.bind(this._activeEffect),this._afterBind(t,this._activeEffect,n)}_createRenderTargets(e,t){this._refractionRTT=new cr(name+`_refraction`,{width:t.x,height:t.y},e,!1,!0),this._refractionRTT.wrapU=ro.TEXTURE_MIRROR_ADDRESSMODE,this._refractionRTT.wrapV=ro.TEXTURE_MIRROR_ADDRESSMODE,this._refractionRTT.ignoreCameraViewport=!0;let n=!1;this._refractionRTT.onBeforeRenderObservable.add(()=>{n=e.getBoundingBoxRenderer().enabled,e.getBoundingBoxRenderer().enabled=!1}),this._refractionRTT.onAfterRenderObservable.add(()=>{e.getBoundingBoxRenderer().enabled=n}),this._reflectionRTT=new cr(name+`_reflection`,{width:t.x,height:t.y},e,!1,!0),this._reflectionRTT.wrapU=ro.TEXTURE_MIRROR_ADDRESSMODE,this._reflectionRTT.wrapV=ro.TEXTURE_MIRROR_ADDRESSMODE,this._reflectionRTT.ignoreCameraViewport=!0;let r,i=null,a,o=it.Zero();this._refractionRTT.onBeforeRender=()=>{if(this._mesh&&(r=this._mesh.isVisible,this._mesh.isVisible=!1),!this.disableClipPlane){i=e.clipPlane;let t=this._mesh?this._mesh.absolutePosition.y:0;e.clipPlane=m.FromPositionAndNormal(new mt(0,t+.05,0),new mt(0,1,0))}},this._refractionRTT.onAfterRender=()=>{this._mesh&&(this._mesh.isVisible=r),this.disableClipPlane||(e.clipPlane=i)},this._reflectionRTT.onBeforeRender=()=>{if(this._mesh&&(r=this._mesh.isVisible,this._mesh.isVisible=!1),!this.disableClipPlane){i=e.clipPlane;let t=this._mesh?this._mesh.absolutePosition.y:0;e.clipPlane=m.FromPositionAndNormal(new mt(0,t-.05,0),new mt(0,-1,0)),it.ReflectionToRef(e.clipPlane,o),this._offsetMirror.copyFrom(o),e.floatingOriginMode&&(ne(e.floatingOriginOffset,e.clipPlane,this._tempPlane),it.ReflectionToRef(this._tempPlane,this._offsetMirror))}a=e.getViewMatrix(),o.multiplyToRef(a,this._reflectionTransform),e.setTransformMatrix(this._reflectionTransform,e.getProjectionMatrix());let t=mt.TransformCoordinates(e.activeCamera.position,o);e._mirroredCameraPosition=t,e._forcedViewPosition=t},this._reflectionRTT.onAfterRender=()=>{this._mesh&&(this._mesh.isVisible=r),e.clipPlane=i,e.setTransformMatrix(a,e.getProjectionMatrix()),e._mirroredCameraPosition=null,e._forcedViewPosition=null}}getAnimatables(){let e=[];return this.bumpTexture&&this.bumpTexture.animations&&this.bumpTexture.animations.length>0&&e.push(this.bumpTexture),this._reflectionRTT&&this._reflectionRTT.animations&&this._reflectionRTT.animations.length>0&&e.push(this._reflectionRTT),this._refractionRTT&&this._refractionRTT.animations&&this._refractionRTT.animations.length>0&&e.push(this._refractionRTT),e}getActiveTextures(){let e=super.getActiveTextures();return this._bumpTexture&&e.push(this._bumpTexture),e}hasTexture(e){return!!(super.hasTexture(e)||this._bumpTexture===e)}dispose(e){this.bumpTexture&&this.bumpTexture.dispose();let t=this.getScene().customRenderTargets.indexOf(this._refractionRTT);t!=-1&&this.getScene().customRenderTargets.splice(t,1),(t=this.getScene().customRenderTargets.indexOf(this._reflectionRTT))!=-1&&this.getScene().customRenderTargets.splice(t,1),this._reflectionRTT&&this._reflectionRTT.dispose(),this._refractionRTT&&this._refractionRTT.dispose(),this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),super.dispose(e)}clone(t){return W.Clone(()=>new e(t,this.getScene()),this)}serialize(){let e=super.serialize();if(e.customType=`BABYLON.WaterMaterial`,e.renderList=[],this._refractionRTT&&this._refractionRTT.renderList)for(let t=0;t<this._refractionRTT.renderList.length;t++)e.renderList.push(this._refractionRTT.renderList[t].id);return e}getClassName(){return`WaterMaterial`}static Parse(t,n,r){let i=W.Parse(()=>new e(t.name,n),t,n,r);return i._waitingRenderList=t.renderList,i}static CreateDefaultMesh(e,t){return il(e,{width:512,height:512,subdivisions:32,updatable:!1},t)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakMap,c=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;u=[q(`bumpTexture`)],p=[N(`_markAllSubMeshesAsTexturesDirty`)],_=[nr()],y=[nr()],C=[$()],E=[$(`disableLighting`)],O=[N(`_markAllSubMeshesAsLightsDirty`)],k=[$(`maxSimultaneousLights`)],j=[N(`_markAllSubMeshesAsLightsDirty`)],ce=[$()],pe=[mr()],me=[$()],B=[$()],V=[$(`bumpSuperimpose`)],ot=[N(`_markAllSubMeshesAsMiscDirty`)],lt=[$(`fresnelSeparate`)],U=[N(`_markAllSubMeshesAsMiscDirty`)],ht=[$(`bumpAffectsReflection`)],en=[N(`_markAllSubMeshesAsMiscDirty`)],rn=[nr()],cn=[$()],dn=[nr()],gn=[$()],rr=[$()],sr=[$()],dr=[$()],hr=[$()],_r=[$(`useWorldCoordinatesForWaveDeformation`)],ri=[N(`_markAllSubMeshesAsMiscDirty`)],Z(e,null,p,{kind:`accessor`,name:`bumpTexture`,static:!1,private:!1,access:{has:e=>`bumpTexture`in e,get:e=>e.bumpTexture,set:(e,t)=>{e.bumpTexture=t}},metadata:t},h,g),Z(e,null,O,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},ie,ae),Z(e,null,j,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},se,M),Z(e,null,ot,{kind:`accessor`,name:`bumpSuperimpose`,static:!1,private:!1,access:{has:e=>`bumpSuperimpose`in e,get:e=>e.bumpSuperimpose,set:(e,t)=>{e.bumpSuperimpose=t}},metadata:t},st,ct),Z(e,null,U,{kind:`accessor`,name:`fresnelSeparate`,static:!1,private:!1,access:{has:e=>`fresnelSeparate`in e,get:e=>e.fresnelSeparate,set:(e,t)=>{e.fresnelSeparate=t}},metadata:t},dt,pt),Z(e,null,en,{kind:`accessor`,name:`bumpAffectsReflection`,static:!1,private:!1,access:{has:e=>`bumpAffectsReflection`in e,get:e=>e.bumpAffectsReflection,set:(e,t)=>{e.bumpAffectsReflection=t}},metadata:t},tn,nn),Z(e,null,ri,{kind:`accessor`,name:`useWorldCoordinatesForWaveDeformation`,static:!1,private:!1,access:{has:e=>`useWorldCoordinatesForWaveDeformation`in e,get:e=>e.useWorldCoordinatesForWaveDeformation,set:(e,t)=>{e.useWorldCoordinatesForWaveDeformation=t}},metadata:t},ii,ai),Z(null,null,u,{kind:`field`,name:`_bumpTexture`,static:!1,private:!1,access:{has:e=>`_bumpTexture`in e,get:e=>e._bumpTexture,set:(e,t)=>{e._bumpTexture=t}},metadata:t},d,f),Z(null,null,_,{kind:`field`,name:`diffuseColor`,static:!1,private:!1,access:{has:e=>`diffuseColor`in e,get:e=>e.diffuseColor,set:(e,t)=>{e.diffuseColor=t}},metadata:t},ee,v),Z(null,null,y,{kind:`field`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},b,S),Z(null,null,C,{kind:`field`,name:`specularPower`,static:!1,private:!1,access:{has:e=>`specularPower`in e,get:e=>e.specularPower,set:(e,t)=>{e.specularPower=t}},metadata:t},w,T),Z(null,null,E,{kind:`field`,name:`_disableLighting`,static:!1,private:!1,access:{has:e=>`_disableLighting`in e,get:e=>e._disableLighting,set:(e,t)=>{e._disableLighting=t}},metadata:t},re,D),Z(null,null,k,{kind:`field`,name:`_maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`_maxSimultaneousLights`in e,get:e=>e._maxSimultaneousLights,set:(e,t)=>{e._maxSimultaneousLights=t}},metadata:t},A,oe),Z(null,null,ce,{kind:`field`,name:`windForce`,static:!1,private:!1,access:{has:e=>`windForce`in e,get:e=>e.windForce,set:(e,t)=>{e.windForce=t}},metadata:t},P,I),Z(null,null,pe,{kind:`field`,name:`windDirection`,static:!1,private:!1,access:{has:e=>`windDirection`in e,get:e=>e.windDirection,set:(e,t)=>{e.windDirection=t}},metadata:t},L,R),Z(null,null,me,{kind:`field`,name:`waveHeight`,static:!1,private:!1,access:{has:e=>`waveHeight`in e,get:e=>e.waveHeight,set:(e,t)=>{e.waveHeight=t}},metadata:t},ge,_e),Z(null,null,B,{kind:`field`,name:`bumpHeight`,static:!1,private:!1,access:{has:e=>`bumpHeight`in e,get:e=>e.bumpHeight,set:(e,t)=>{e.bumpHeight=t}},metadata:t},et,tt),Z(null,null,V,{kind:`field`,name:`_bumpSuperimpose`,static:!1,private:!1,access:{has:e=>`_bumpSuperimpose`in e,get:e=>e._bumpSuperimpose,set:(e,t)=>{e._bumpSuperimpose=t}},metadata:t},rt,at),Z(null,null,lt,{kind:`field`,name:`_fresnelSeparate`,static:!1,private:!1,access:{has:e=>`_fresnelSeparate`in e,get:e=>e._fresnelSeparate,set:(e,t)=>{e._fresnelSeparate=t}},metadata:t},H,ut),Z(null,null,ht,{kind:`field`,name:`_bumpAffectsReflection`,static:!1,private:!1,access:{has:e=>`_bumpAffectsReflection`in e,get:e=>e._bumpAffectsReflection,set:(e,t)=>{e._bumpAffectsReflection=t}},metadata:t},gt,_t),Z(null,null,rn,{kind:`field`,name:`waterColor`,static:!1,private:!1,access:{has:e=>`waterColor`in e,get:e=>e.waterColor,set:(e,t)=>{e.waterColor=t}},metadata:t},an,sn),Z(null,null,cn,{kind:`field`,name:`colorBlendFactor`,static:!1,private:!1,access:{has:e=>`colorBlendFactor`in e,get:e=>e.colorBlendFactor,set:(e,t)=>{e.colorBlendFactor=t}},metadata:t},ln,un),Z(null,null,dn,{kind:`field`,name:`waterColor2`,static:!1,private:!1,access:{has:e=>`waterColor2`in e,get:e=>e.waterColor2,set:(e,t)=>{e.waterColor2=t}},metadata:t},pn,hn),Z(null,null,gn,{kind:`field`,name:`colorBlendFactor2`,static:!1,private:!1,access:{has:e=>`colorBlendFactor2`in e,get:e=>e.colorBlendFactor2,set:(e,t)=>{e.colorBlendFactor2=t}},metadata:t},_n,er),Z(null,null,rr,{kind:`field`,name:`waveLength`,static:!1,private:!1,access:{has:e=>`waveLength`in e,get:e=>e.waveLength,set:(e,t)=>{e.waveLength=t}},metadata:t},ir,ar),Z(null,null,sr,{kind:`field`,name:`waveSpeed`,static:!1,private:!1,access:{has:e=>`waveSpeed`in e,get:e=>e.waveSpeed,set:(e,t)=>{e.waveSpeed=t}},metadata:t},lr,ur),Z(null,null,dr,{kind:`field`,name:`waveCount`,static:!1,private:!1,access:{has:e=>`waveCount`in e,get:e=>e.waveCount,set:(e,t)=>{e.waveCount=t}},metadata:t},fr,pr),Z(null,null,hr,{kind:`field`,name:`disableClipPlane`,static:!1,private:!1,access:{has:e=>`disableClipPlane`in e,get:e=>e.disableClipPlane,set:(e,t)=>{e.disableClipPlane=t}},metadata:t},K,gr),Z(null,null,_r,{kind:`field`,name:`_useWorldCoordinatesForWaveDeformation`,static:!1,private:!1,access:{has:e=>`_useWorldCoordinatesForWaveDeformation`in e,get:e=>e._useWorldCoordinatesForWaveDeformation,set:(e,t)=>{e._useWorldCoordinatesForWaveDeformation=t}},metadata:t},ei,ti),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e._ShaderLoader=new de(()=>[F(()=>import(`./water.vertex-DUIazw02.js`),[],import.meta.url),F(()=>import(`./water.fragment--FnOV-5g.js`),[],import.meta.url)],()=>[F(()=>import(`./water.vertex-C9hB1rPx.js`),[],import.meta.url),F(()=>import(`./water.fragment-B07ZIctr.js`),[],import.meta.url)]),e})();hn(`BABYLON.WaterMaterial`,hh),D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var gh=`lavaPixelShader`,_h=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;uniform float time;uniform float speed;uniform float movingSpeed;uniform vec3 fogColor;uniform sampler2D noiseTexture;uniform float fogDensity;varying float noise;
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
}`;U.ShadersStore[gh]||(U.ShadersStore[gh]=_h);var eg=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of eg)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var tg={name:gh,shader:_h};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),hs(),ar(),_a(),A();var ng=`lavaVertexShader`,rg=`precision highp float;uniform float time;uniform float lowFrequencySpeed;varying float noise;attribute vec3 position;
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
}`;U.ShadersStore[ng]||(U.ShadersStore[ng]=rg);var ig=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,I,O,ai,ln];for(let e of ig)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var ag={name:ng,shader:rg};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var og=`lavaPixelShader`,sg=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;uniform time: f32;uniform speed: f32;uniform movingSpeed: f32;uniform fogColor: vec3f;var noiseTextureSampler: sampler;var noiseTexture: texture_2d<f32>;uniform fogDensity: f32;varying noise: f32;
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
`;U.ShadersStoreWGSL[og]||(U.ShadersStoreWGSL[og]=sg);var cg=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of cg)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var lg={name:og,shader:sg};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),E(),et(),pn(),n();var ug=`lavaVertexShader`,dg=`uniform time: f32;uniform lowFrequencySpeed: f32;varying noise: f32;attribute position: vec3f;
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
`;U.ShadersStoreWGSL[ug]||(U.ShadersStoreWGSL[ug]=dg);var fg=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,ut,rt,sr,no];for(let e of fg)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var pg={name:ug,shader:dg};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var mg=`mixPixelShader`,hg=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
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
`;U.ShadersStore[mg]||(U.ShadersStore[mg]=hg);var gg=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of gg)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var _g={name:mg,shader:hg};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),hs(),ar(),_a(),A();var e_=`mixVertexShader`,t_=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[e_]||(U.ShadersStore[e_]=t_);var n_=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,I,O,ai,ln];for(let e of n_)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var r_={name:e_,shader:t_};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var i_=`mixPixelShader`,a_=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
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
`;U.ShadersStoreWGSL[i_]||(U.ShadersStoreWGSL[i_]=a_);var o_=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of o_)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var s_={name:i_,shader:a_};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),E(),et(),pn(),n();var c_=`mixVertexShader`,l_=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[c_]||(U.ShadersStoreWGSL[c_]=l_);var u_=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,ut,rt,sr,no];for(let e of u_)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var d_={name:c_,shader:l_};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var f_=`normalPixelShader`,p_=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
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
}`;U.ShadersStore[f_]||(U.ShadersStore[f_]=p_);var m_=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of m_)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var h_={name:f_,shader:p_};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar();var g_=`normalVertexShader`,__=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[g_]||(U.ShadersStore[g_]=__);var e1=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,ln,I,O];for(let e of e1)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var t1={name:g_,shader:__};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var n1=`normalPixelShader`,r1=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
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
`;U.ShadersStoreWGSL[n1]||(U.ShadersStoreWGSL[n1]=r1);var i1=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of i1)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var a1={name:n1,shader:r1};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et();var o1=`normalVertexShader`,s1=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[o1]||(U.ShadersStoreWGSL[o1]=s1);var c1=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,no,ut,rt];for(let e of c1)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var l1={name:o1,shader:s1};D(),sl(),ea(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),al(),ei(),oa(),lo();var u1=`shadowOnlyPixelShader`,d1=`precision highp float;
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
}`;U.ShadersStore[u1]||(U.ShadersStore[u1]=d1);var f1=[a,sc,mc,T,V,t,st,gt,K,d,ci,li,dc,fa,ct];for(let e of f1)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var p1={name:u1,shader:d1};D(),fs(),ht(),ss(),ga(),ea(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar();var m1=`shadowOnlyVertexShader`,h1=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[m1]||(U.ShadersStore[m1]=h1);var g1=[l,nl,ho,ii,sc,la,K,ta,T,V,di,ri,ec,oc,ln,I,O];for(let e of g1)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var _1={name:m1,shader:h1};D(),fr(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),pi(),as(),oi();var e0=`shadowOnlyPixelShader`,t0=`#include<sceneUboDeclaration>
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
`;U.ShadersStoreWGSL[e0]||(U.ShadersStoreWGSL[e0]=t0);var n0=[gr,ts,f,ol,ti,go,L,ia,ra,po,ac,eo];for(let e of n0)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var r0={name:e0,shader:t0};D(),ir(),k(),w(),fr(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et();var i0=`shadowOnlyVertexShader`,a0=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[i0]||(U.ShadersStoreWGSL[i0]=a0);var o0=[cn,gn,j,gr,fi,L,o,er,cl,e,h,en,is,no,ut,rt];for(let e of o0)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var s0={name:i0,shader:a0};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var c0=`simplePixelShader`,l0=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;varying vec3 vPositionW;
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
}`;U.ShadersStore[c0]||(U.ShadersStore[c0]=l0);var u0=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of u0)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var d0={name:c0,shader:l0};D(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar(),_a();var f0=`simpleVertexShader`,p0=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[f0]||(U.ShadersStore[f0]=p0);var m0=[l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,ln,I,O,ai];for(let e of m0)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var h0={name:f0,shader:p0};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var g0=`simplePixelShader`,_0=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;varying vPositionW: vec3f;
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
`;U.ShadersStoreWGSL[g0]||(U.ShadersStoreWGSL[g0]=_0);var ev=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of ev)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var tv={name:g0,shader:_0};D(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et(),pn();var nv=`simpleVertexShader`,rv=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[nv]||(U.ShadersStoreWGSL[nv]=rv);var iv=[cn,gn,j,fi,L,o,er,cl,e,h,en,is,no,ut,rt,sr];for(let e of iv)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var av={name:nv,shader:rv};D(),u(),P(),hc(),tn(),rl(),ei(),oa(),lo();var ov=`skyPixelShader`,sv=`precision highp float;varying vec3 vPositionW;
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
`;U.ShadersStore[ov]||(U.ShadersStore[ov]=sv);var cv=[gt,K,d,mc,ci,dc,fa,ct];for(let e of cv)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var lv={name:ov,shader:sv};D(),P(),aa(),cc(),es(),A(),hs();var uv=`skyVertexShader`,dv=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[uv]||(U.ShadersStore[uv]=dv);var fv=[K,la,ta,oc,ln,I];for(let e of fv)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var pv={name:uv,shader:dv};D(),da(),M(),us(),tc(),ls(),as(),oi(),_();var mv=`skyPixelShader`,hv=`varying vPositionW: vec3f;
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
`;U.ShadersStoreWGSL[mv]||(U.ShadersStoreWGSL[mv]=hv);var gv=[go,L,ia,ts,ra,ac,eo,b];for(let e of gv)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var _v={name:mv,shader:hv};D(),M(),fo(),_n(),ic(),n(),E();var ey=`skyVertexShader`,ty=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[ey]||(U.ShadersStoreWGSL[ey]=ty);var ny=[L,fi,o,is,no,ut];for(let e of ny)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var ry={name:ey,shader:ty};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),dr(),al(),ei(),oa(),lo();var iy=`terrainPixelShader`,ay=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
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
`;U.ShadersStore[iy]||(U.ShadersStore[iy]=ay);var oy=[mc,T,V,t,st,gt,K,d,ci,hr,li,dc,fa,ct];for(let e of oy)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var sy={name:iy,shader:ay};D(),fs(),ht(),ss(),P(),aa(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar(),_a();var cy=`terrainVertexShader`,ly=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[cy]||(U.ShadersStore[cy]=ly);var uy=[l,nl,ho,K,la,ta,T,V,di,ri,ec,oc,ln,I,O,ai];for(let e of uy)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var dy={name:cy,shader:ly};D(),tc(),_t(),fc(),sa(),da(),M(),us(),ls(),_c(),pi(),as(),oi(),_();var fy=`terrainPixelShader`,py=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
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
`;U.ShadersStoreWGSL[fy]||(U.ShadersStoreWGSL[fy]=py);var my=[ts,f,ol,ti,go,L,ia,ra,p,po,ac,eo,b];for(let e of my)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var hy={name:fy,shader:py};D(),ir(),k(),w(),M(),fo(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et(),pn();var gy=`terrainVertexShader`,_y=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[gy]||(U.ShadersStoreWGSL[gy]=_y);var e2=[cn,gn,j,L,fi,o,er,cl,e,h,en,is,no,ut,rt,sr];for(let e of e2)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var t2={name:gy,shader:_y};D(),tn(),H(),B(),P(),co(),g(),u(),hc(),rl(),dr(),al(),ei(),oa(),lo();var n2=`triplanarPixelShader`,r2=`precision highp float;uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;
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
`;U.ShadersStore[n2]||(U.ShadersStore[n2]=r2);var i2=[mc,T,V,K,t,st,gt,d,ci,hr,li,dc,fa,ct];for(let e of i2)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var a2={name:n2,shader:r2};D(),tn(),fs(),ht(),ss(),aa(),P(),cc(),H(),B(),rc(),rs(),ha(),es(),A(),hs(),ar(),_a();var o2=`triplanarVertexShader`,s2=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[o2]||(U.ShadersStore[o2]=s2);var c2=[mc,l,nl,ho,la,K,ta,T,V,di,ri,ec,oc,ln,I,O,ai];for(let e of c2)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var l2={name:o2,shader:s2};D(),tc(),_t(),M(),fc(),sa(),da(),us(),ls(),_c(),pi(),as(),oi(),_();var u2=`triplanarPixelShader`,d2=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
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
`;U.ShadersStoreWGSL[u2]||(U.ShadersStoreWGSL[u2]=d2);var f2=[ts,f,L,ol,ti,go,ia,ra,p,po,ac,eo,b];for(let e of f2)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var p2={name:u2,shader:d2};D(),tc(),ir(),k(),w(),fo(),M(),_n(),s(),pt(),oo(),ot(),v(),ic(),n(),E(),et(),pn();var m2=`triplanarVertexShader`,h2=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[m2]||(U.ShadersStoreWGSL[m2]=h2);var g2=[ts,cn,gn,j,fi,L,o,er,cl,e,h,en,is,no,ut,rt,sr];for(let e of g2)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var _2={name:m2,shader:h2};D(),tn(),H(),B(),co(),g(),u(),P(),hc(),rl(),al(),ei(),oa();var e4=`waterPixelShader`,t4=`#ifdef LOGARITHMICDEPTH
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
`;U.ShadersStore[e4]||(U.ShadersStore[e4]=t4);var n4=[mc,se,nn,T,V,t,st,gt,K,d,ci,li,dc,fa];for(let e of n4)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var r4={name:e4,shader:t4};D(),fs(),ht(),ss(),aa(),cc(),H(),B(),P(),rc(),rs(),ha(),es(),hs(),ar(),_a(),A();var i4=`waterVertexShader`,a4=`precision highp float;attribute vec3 position;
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
`;U.ShadersStore[i4]||(U.ShadersStore[i4]=a4);var o4=[l,nl,ho,la,ta,T,V,K,di,ri,ec,oc,I,O,ai,ln];for(let e of o4)U.IncludesShadersStore[e.name]||(U.IncludesShadersStore[e.name]=e.shader);var s4={name:i4,shader:a4};D(),tc(),rn(),pa(),_t(),fc(),sa(),da(),M(),us(),ls(),pi(),as(),oi();var c4=`waterPixelShader`,l4=`uniform vEyePosition: vec4f;uniform vDiffuseColor: vec4f;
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
`;U.ShadersStoreWGSL[c4]||(U.ShadersStoreWGSL[c4]=l4);var u4=[ts,gc,_o,f,ol,ti,go,L,ia,ra,po,ac,eo];for(let e of u4)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var d4={name:c4,shader:l4};D(),ir(),k(),w(),fo(),_n(),s(),pt(),M(),oo(),ot(),v(),ic(),E(),et(),pn(),n();var f4=`waterVertexShader`,p4=`attribute position: vec3f;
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
`;U.ShadersStoreWGSL[f4]||(U.ShadersStoreWGSL[f4]=p4);var m4=[cn,gn,j,fi,o,er,cl,L,e,h,en,is,ut,rt,sr,no];for(let e of m4)U.IncludesShadersStoreWGSL[e.name]||(U.IncludesShadersStoreWGSL[e.name]=e.shader);var h4={name:f4,shader:p4};export{im as $,s_ as A,lh as B,_1 as C,t1 as D,a1 as E,ag as F,eh as G,oh as H,tg as I,fm as J,gm as K,hh as L,_g as M,pg as N,h_ as O,lg as P,am as Q,ph as R,r0 as S,l1 as T,ih as U,ch as V,nh as W,cm as X,um as Y,om as Z,av as _,du as _t,_2 as a,op as at,d0 as b,_l as bt,a2 as c,ff as ct,dy as d,_d as dt,rm as et,sy as f,pd as ft,lv as g,hu as gt,pv as h,td as ht,r4 as i,up as it,r_ as j,d_ as k,t2 as l,cf as lt,_v as m,ad as mt,d4 as n,em as nt,p2 as o,np as ot,ry as p,ld as pt,mm as q,s4 as r,mp as rt,l2 as s,gf as st,h4 as t,nm as tt,hy as u,rf as ut,tv as v,su as vt,p1 as w,s0 as x,pl as xt,h0 as y,ru as yt,dh as z};