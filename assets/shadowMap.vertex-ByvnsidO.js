import{A,C,D,O,Q as i,S,T,b,j,k,w,x}from"./babylon-preview-DvhlG4t6.js";import{t}from"./helperFunctions-Bo_sip-J.js";import{t as p}from"./sceneUboDeclaration-CMWFpt8R.js";import{t as m}from"./meshUboDeclaration-D1KuDl9f.js";var h=`sceneVertexDeclaration`,g=`uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
uniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;
`;i.IncludesShadersStore[h]||(i.IncludesShadersStore[h]=g);var _={name:h,shader:g},v=`meshVertexDeclaration`,y=`uniform mat4 world;uniform float visibility;
`;i.IncludesShadersStore[v]||(i.IncludesShadersStore[v]=y);var s={name:v,shader:y},d=`shadowMapVertexDeclaration`,a=`#include<sceneVertexDeclaration>
#include<meshVertexDeclaration>
`;i.IncludesShadersStore[d]||(i.IncludesShadersStore[d]=a);var f={name:d,shader:a},u=`shadowMapUboDeclaration`,o=`layout(std140,column_major) uniform;
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`;i.IncludesShadersStore[u]||(i.IncludesShadersStore[u]=o);var E={name:u,shader:o},n=`shadowMapVertexExtraDeclaration`,r=`#if SM_NORMALBIAS==1
uniform vec3 lightDataSM;
#endif
uniform vec3 biasAndScaleSM;uniform vec2 depthValuesSM;varying float vDepthMetricSM;
#if SM_USEDISTANCE==1
varying vec3 vPositionWSM;
#endif
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
varying float zSM;
#endif
`;i.IncludesShadersStore[n]||(i.IncludesShadersStore[n]=r);var l={name:n,shader:r},e=`shadowMapVertexNormalBias`,c=`#if SM_NORMALBIAS==1
#if SM_DIRECTIONINLIGHTDATA==1
vec3 worldLightDirSM=normalize(-lightDataSM.xyz);
#else
vec3 directionToLightSM=lightDataSM.xyz-worldPos.xyz;vec3 worldLightDirSM=normalize(directionToLightSM);
#endif
float ndlSM=dot(vNormalW,worldLightDirSM);float sinNLSM=sqrt(1.0-ndlSM*ndlSM);float normalBiasSM=biasAndScaleSM.y*sinNLSM;
#ifdef SM_NORMALBIAS_TWOSIDED
normalBiasSM*=sign(ndlSM);
#endif
worldPos.xyz-=vNormalW*normalBiasSM;
#endif
`;i.IncludesShadersStore[e]||(i.IncludesShadersStore[e]=c);var M={name:e,shader:c},N=`shadowMapVertexMetric`,P=`#if SM_USEDISTANCE==1
vPositionWSM=worldPos.xyz;
#endif
#if SM_DEPTHTEXTURE==1
#ifdef IS_NDC_HALF_ZRANGE
#define BIASFACTOR 0.5
#else
#define BIASFACTOR 1.0
#endif
#ifdef USE_REVERSE_DEPTHBUFFER
gl_Position.z-=biasAndScaleSM.x*gl_Position.w*BIASFACTOR;
#else
gl_Position.z+=biasAndScaleSM.x*gl_Position.w*BIASFACTOR;
#endif
#endif
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
zSM=gl_Position.z;gl_Position.z=0.0;
#elif SM_USEDISTANCE==0
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetricSM=(-gl_Position.z+depthValuesSM.x)/depthValuesSM.y+biasAndScaleSM.x;
#else
vDepthMetricSM=(gl_Position.z+depthValuesSM.x)/depthValuesSM.y+biasAndScaleSM.x;
#endif
#endif
`;i.IncludesShadersStore[N]||(i.IncludesShadersStore[N]=P);var F={name:N,shader:P},I=`shadowMapVertexShader`,L=`attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#ifdef INSTANCES
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#endif
#include<helperFunctions>
#include<__decl__shadowMapVertex>
#ifdef ALPHATEXTURE
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#include<shadowMapVertexExtraDeclaration>
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#ifdef NORMAL
vec3 normalUpdated=normal;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);
#ifdef NORMAL
mat3 normWorldSM=mat3(finalWorld);
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vec3 vNormalW=normalUpdated/vec3(dot(normWorldSM[0],normWorldSM[0]),dot(normWorldSM[1],normWorldSM[1]),dot(normWorldSM[2],normWorldSM[2]));vNormalW=normalize(normWorldSM*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normWorldSM=transposeMat3(inverseMat3(normWorldSM));
#endif
vec3 vNormalW=normalize(normWorldSM*normalUpdated);
#endif
#endif
#include<shadowMapVertexNormalBias>
gl_Position=viewProjection*worldPos;
#include<shadowMapVertexMetric>
#ifdef ALPHATEXTURE
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<clipPlaneVertex>
}`;i.ShadersStore[I]||(i.ShadersStore[I]=L);var R=[j,A,k,O,t,_,s,f,p,m,E,l,D,T,w,C,S,x,M,F,b];for(let A of R)i.IncludesShadersStore[A.name]||(i.IncludesShadersStore[A.name]=A.shader);var z={name:I,shader:L};export{z as shadowMapVertexShader};