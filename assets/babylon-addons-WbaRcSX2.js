const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./babylon-accessibility-CXfkd7Z-.js","./rolldown-runtime-tkvu1Uhr.js","./babylon-VTrKAY5N.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-tkvu1Uhr.js";import{$c as t,$d as a,A as n,Al as i,An as r,Bd as o,Bl as s,Cf as c,D as l,Du as u,Ef as d,Eu as f,Fc as p,Fl as m,Fs as h,G as g,Ga as _,Gd as v,Hn as y,Ic as ee,Id as b,Ja as x,Jc as te,Jd as ne,Ka as re,Kc as ie,Lc as ae,Ld as oe,Ls as se,Mi as ce,Ms as le,Ni as ue,O as de,Of as fe,Pd as S,Pl as pe,Pu as me,Qc as C,Qd as he,Rc as ge,Rd as w,Su as _e,Ta as et,Tf as tt,Ti as T,Ua as nt,Ud as E,Un as D,Us as O,Ut as rt,Vd as it,W,Wa as at,Wd as ot,Ws as st,Wt as ct,Xd as lt,Xr as ut,Yd as dt,Yr as ft,Yu as pt,Zc as mt,Zd as ht,_c,_f as A,af,ba as en,bc as hr,bf as j,bn as ir,br as M,cf,cu,ed,ef,el,fn,gu,hu,il,in as or,jn as mn,k as hn,kd as gn,lf,mc,nd,nf,nl,nn,oc,pn,qc as sr,qs as cr,rd,rl,rn,sf,td,tf as N,tl,tn,uf,v as _r,va as P,vf as F,vn as ei,wa as ti,wf as I,wi as L,xa as ni,xn as ri,xr as R,xu as ii,ya as z,yc as ai,yf as B,yn as oi,zc as si,zd as ci,zl as li}from"./babylon-accessibility-CXfkd7Z-.js";fe(),tt(),c(),j(),F(),uf(),cf(),af(),ef(),gn(),rd(),td(),u(),gu(),s(),m(),rl(),nl(),tl(),t(),te(),ie(),si(),ee(),hr(),st(),oe(),b(),v(),o();var ui=e({atmosphereFragmentDeclaration:()=>V}),di=`atmosphereFragmentDeclaration`,fi=`uniform vec3 peakRayleighScattering;uniform float planetRadius;uniform vec3 peakMieScattering;uniform float atmosphereThickness;uniform vec3 peakMieAbsorption;uniform float planetRadiusSquared;uniform vec3 peakMieExtinction;uniform float atmosphereRadius;uniform vec3 peakOzoneAbsorption;uniform float atmosphereRadiusSquared;uniform float horizonDistanceToAtmosphereEdge;uniform float horizonDistanceToAtmosphereEdgeSquared;uniform float planetRadiusWithOffset;uniform float planetRadiusOffset;uniform float atmosphereExposure;uniform float aerialPerspectiveRadianceBias;uniform float inverseAtmosphereThickness;uniform float aerialPerspectiveTransmittanceScale;uniform mat4 inverseViewProjectionWithoutTranslation;uniform vec3 directionToLight;uniform float multiScatteringIntensity;uniform vec3 directionToLightRelativeToCameraGeocentricNormal;uniform float cameraRadius;uniform vec3 lightRadianceAtCamera;uniform float diffuseSkyIrradianceDesaturationFactor;uniform vec3 groundAlbedo;uniform float aerialPerspectiveSaturation;uniform vec3 minMultiScattering;uniform float diffuseSkyIrradianceIntensity;uniform vec3 cameraPositionGlobal;uniform float lightIntensity;uniform vec3 clampedCameraPositionGlobal;uniform float aerialPerspectiveIntensity;uniform vec3 cameraGeocentricNormal;uniform float clampedCameraRadius;uniform vec3 cameraForward;uniform float clampedCameraHeight;uniform vec3 cameraPosition;uniform float cosCameraHorizonAngleFromZenith;uniform vec4 viewport;uniform vec3 additionalDiffuseSkyIrradiance;uniform float cameraHeight;uniform float cameraNearPlane;uniform float originHeight;uniform float sinCameraAtmosphereHorizonAngleFromNadir;uniform float transmittanceSampleCount;uniform float skyViewLutSampleCount;uniform float multiScatteringLutSampleCount;uniform float multiScatteringAzimuthSampleCount;uniform float multiScatteringInclinationSampleCount;uniform float diffuseSkyIrradianceLutSampleCount;
`;A.IncludesShadersStore[di]||(A.IncludesShadersStore[di]=fi);var V={name:di,shader:fi};T();var pi=e({atmosphereFunctions:()=>H});F(),y();var mi=`atmosphereFunctions`,hi=`#include<intersectionFunctions>
const vec2 MultiScatteringLutSize=vec2(32.0,32.0);const vec2 MultiScatteringLutDomainInUVSpace=(MultiScatteringLutSize-vec2(1.0))/MultiScatteringLutSize;const vec2 MultiScatteringLutHalfTexelSize=vec2(0.5)/MultiScatteringLutSize;const float NumAerialPerspectiveLutLayers=32.0;const vec3 AerialPerspectiveLutSize=vec3(16.0,64.0,NumAerialPerspectiveLutLayers);const vec2 DiffuseSkyIrradianceLutSize=vec2(64.0,16.0);const vec2 DiffuseSkyIrradianceLutDomainInUVSpace=(DiffuseSkyIrradianceLutSize-vec2(1.0))/DiffuseSkyIrradianceLutSize;const vec2 DiffuseSkyIrradianceLutHalfTexelSize=vec2(0.5)/DiffuseSkyIrradianceLutSize;const vec2 SkyViewLutSize=vec2(128.0,128.0);const vec2 SkyViewLutDomainInUVSpace=(SkyViewLutSize-vec2(1.0))/SkyViewLutSize;const vec2 SkyViewLutHalfTexelSize=vec2(0.5)/SkyViewLutSize;const float AerialPerspectiveLutKMPerSlice=4.0;const float AerialPerspectiveLutRangeKM=AerialPerspectiveLutKMPerSlice*NumAerialPerspectiveLutLayers;const vec2 TransmittanceLutSize=vec2(256.,64.);const vec2 TransmittanceLutDomainInUVSpace=(TransmittanceLutSize-vec2(1.))/TransmittanceLutSize;const vec2 TransmittanceLutHalfTexelSize=vec2(0.5)/TransmittanceLutSize;const float TransmittanceHorizonRange=2.*TransmittanceLutHalfTexelSize.x;const float TransmittanceMaxUnoccludedU=1.-0.5*TransmittanceHorizonRange;const float TransmittanceMinOccludedU=1.+0.5*TransmittanceHorizonRange;vec2 uvToUnit(vec2 uv,vec2 domainInUVSpace,vec2 halfTexelSize) {return (uv-halfTexelSize)/domainInUVSpace;}
vec2 unitToUV(vec2 unit,vec2 domainInUVSpace,vec2 halfTexelSize) {return unit*domainInUVSpace+halfTexelSize;}
float sphereIntersectNearest(vec3 rayOrigin,vec3 rayDirection,float sphereRadius) {vec2 result=sphereIntersectFromOrigin(rayOrigin,rayDirection,sphereRadius);float c=dot(rayOrigin,rayOrigin)-sphereRadius*sphereRadius;return c>=0.0 ?
result.y :
result.x;}
void moveToTopAtmosphere(
vec3 cameraPosition,
float positionRadius,
vec3 positionGeocentricNormal,
vec3 rayDirection,
out bool intersectsAtmosphere,
out vec3 cameraPositionClampedToTopOfAtmosphere) {intersectsAtmosphere=true;cameraPositionClampedToTopOfAtmosphere=cameraPosition;if (positionRadius>atmosphereRadius) {float tTop=sphereIntersectNearest(cameraPosition,rayDirection,atmosphereRadius);if (tTop>=0.0) {vec3 upOffset=-planetRadiusOffset*positionGeocentricNormal;cameraPositionClampedToTopOfAtmosphere=cameraPosition+rayDirection*tTop+upOffset;} else {intersectsAtmosphere=false;}}}
void getSkyViewUVFromParameters(
bool intersectsGround,
float cosHorizonAngleFromZenith,
float cosAngleBetweenViewAndZenith,
float cosAngleBetweenViewAndLightOnPlane,
out vec2 uv)
{vec2 unit=vec2(0.);if (intersectsGround) {float coord=(cosAngleBetweenViewAndZenith+1.)/(cosHorizonAngleFromZenith+1.);coord=sqrtClamped(coord); 
unit.y=0.5*coord; } else {float coord=(cosAngleBetweenViewAndZenith-cosHorizonAngleFromZenith)/(1.-cosHorizonAngleFromZenith);coord=sqrtClamped(coord); 
unit.y=0.5*coord+0.5; }
{float coord=0.5-0.5*cosAngleBetweenViewAndLightOnPlane;unit.x=coord;}
uv=unitToUV(unit,SkyViewLutDomainInUVSpace,SkyViewLutHalfTexelSize);}
#if USE_SKY_VIEW_LUT && SAMPLE_SKY_VIEW_LUT
vec4 sampleSkyViewLut(
sampler2D skyViewLut,
float positionRadius,
vec3 geocentricNormal,
vec3 rayDirection,
vec3 directionToLight,
float cosHorizonAngleFromZenith,
out float cosAngleBetweenViewAndZenith,
out bool isRayIntersectingGround) {cosAngleBetweenViewAndZenith=dot(rayDirection,geocentricNormal);if (positionRadius>atmosphereRadius) {float sinAngleBetweenViewAndNadir=sqrtClamped(1.-cosAngleBetweenViewAndZenith*cosAngleBetweenViewAndZenith);if (sinAngleBetweenViewAndNadir>sinCameraAtmosphereHorizonAngleFromNadir) {isRayIntersectingGround=false;return vec4(0.);}}
vec3 sideVector=normalize(cross(geocentricNormal,rayDirection));vec3 forwardVector=normalize(cross(sideVector,geocentricNormal));vec2 lightOnPlane=normalize(vec2(dot(directionToLight,forwardVector),dot(directionToLight,sideVector)));float cosAngleBetweenViewAndLightOnPlane=lightOnPlane.x;float rayIntersectionScale=mix(0.95,1.,saturate((positionRadius-planetRadius)/atmosphereThickness));isRayIntersectingGround =
positionRadius>planetRadius &&
(rayIntersectionScale*cosAngleBetweenViewAndZenith)<=cosHorizonAngleFromZenith;vec2 uv;getSkyViewUVFromParameters(
isRayIntersectingGround,
cosHorizonAngleFromZenith,
cosAngleBetweenViewAndZenith,
cosAngleBetweenViewAndLightOnPlane,
uv);return textureLod(skyViewLut,uv,0.);}
#endif
float computeRayleighPhase(float onePlusCosThetaSq) {return 0.0596831037*onePlusCosThetaSq;}
float computeMiePhaseCornetteShanks(float cosTheta,float onePlusCosThetaSq) {const float g=0.8;const float gSquared=g*g;const float oneMinusGSquared=1.-gSquared;const float onePlusGSquared=1.+gSquared;const float twoPlusGSquared=2.+gSquared;const float twoG=2.*g;const float threeOverEightPi=3./(8.*PI);return threeOverEightPi*oneMinusGSquared*onePlusCosThetaSq/(twoPlusGSquared*pow(onePlusGSquared-twoG*cosTheta,1.5));}
float computeOzoneDensity(float normalizedViewHeight) {const float MinOzoneDensity=0.135;const float OneMinusMinOzoneDensity=1.-MinOzoneDensity;const float OzoneStartHeight=.15; 
const float PeakOzoneHeight=.25;const float MaxOzoneHeight=0.6;const float InverseRampupDistance=1./(PeakOzoneHeight-OzoneStartHeight);const float InverseRampdownDistance=1./(MaxOzoneHeight-PeakOzoneHeight);float lowerAtmosphereDensity=MinOzoneDensity+OneMinusMinOzoneDensity*max(0.,normalizedViewHeight-OzoneStartHeight)*InverseRampupDistance;float sqrtUpperAtmosphereDensity=max(0.,1.-(normalizedViewHeight-PeakOzoneHeight)*InverseRampdownDistance);float upperAtmosphereDensity=sqrtUpperAtmosphereDensity*sqrtUpperAtmosphereDensity;float densityOzone=normalizedViewHeight<PeakOzoneHeight ? lowerAtmosphereDensity : upperAtmosphereDensity;return densityOzone;}
void sampleMediumRGB(
float viewHeight,
out vec3 scatteringRayleigh,
out vec3 scatteringMie,
out vec3 extinction,
out vec3 scattering) {float normalizedViewHeight=saturate(viewHeight*inverseAtmosphereThickness);float densityMie=exp(-83.333*normalizedViewHeight);float densityRayleigh=exp(-12.5*normalizedViewHeight);float densityOzone=computeOzoneDensity(normalizedViewHeight);scatteringRayleigh=densityRayleigh*peakRayleighScattering;scatteringMie=densityMie*peakMieScattering;scattering=scatteringMie+scatteringRayleigh;vec3 extinctionRayleigh=scatteringRayleigh;vec3 extinctionMie=densityMie*peakMieExtinction;vec3 extinctionOzone=densityOzone*peakOzoneAbsorption;extinction=extinctionRayleigh+extinctionMie+extinctionOzone;}
vec3 computeTransmittance(vec3 rayOriginGlobal,vec3 rayDirection,float tMax,float sampleCount) {vec3 opticalDepth=vec3(0.);float t=0.;float sampleSegmentWeight=tMax/sampleCount;const float sampleSegmentT=0.3;for (float s=0.; s<sampleCount; s+=1.) {float newT=sampleSegmentWeight*(s+sampleSegmentT);float dt=newT-t;t=newT;vec3 scatteringRayleigh,scatteringMie,extinction,scattering;vec3 samplePositionGlobal=rayOriginGlobal+t*rayDirection;sampleMediumRGB(length(samplePositionGlobal)-planetRadius,scatteringRayleigh,scatteringMie,extinction,scattering);opticalDepth+=extinction*dt;}
return exp(-opticalDepth);}
#if defined(SAMPLE_TRANSMITTANCE_LUT) || !defined(EXCLUDE_RAY_MARCHING_FUNCTIONS)
vec2 getTransmittanceUV(float radius,float cosAngleLightToZenith,out float distanceToHorizon) {float radiusSquared=radius*radius;distanceToHorizon=sqrtClamped(radiusSquared-planetRadiusSquared);float cosAngleLightToZenithSquared=cosAngleLightToZenith*cosAngleLightToZenith;float discriminant=radiusSquared*(cosAngleLightToZenithSquared-1.)+atmosphereRadiusSquared;float distanceToAtmosphereEdge=max(0.,-radius*cosAngleLightToZenith+sqrtClamped(discriminant));float minDistanceToAtmosphereEdge=max(0.,atmosphereRadius-radius);float maxDistanceToAtmosphereEdge=distanceToHorizon+horizonDistanceToAtmosphereEdge;float cosAngleLightToZenithCoordinate=(distanceToAtmosphereEdge-minDistanceToAtmosphereEdge)/max(0.000001,maxDistanceToAtmosphereEdge-minDistanceToAtmosphereEdge);float distanceToHorizonCoordinate=distanceToHorizon/max(0.000001,horizonDistanceToAtmosphereEdge);vec2 unit=vec2(cosAngleLightToZenithCoordinate,distanceToHorizonCoordinate);return unit*TransmittanceLutDomainInUVSpace+TransmittanceLutHalfTexelSize; }
vec4 sampleTransmittanceLut(sampler2D transmittanceLut,float positionRadius,float cosAngleLightToZenith) {float distanceToHorizon;vec2 uv=getTransmittanceUV(positionRadius,cosAngleLightToZenith,distanceToHorizon);float weight=smoothstep(TransmittanceMinOccludedU,TransmittanceMaxUnoccludedU,uv.x);return weight*textureLod(transmittanceLut,uv,0.);}
#endif
#ifndef EXCLUDE_RAY_MARCHING_FUNCTIONS
#ifndef COMPUTE_MULTI_SCATTERING
vec3 sampleMultiScatteringLut(sampler2D multiScatteringLut,float radius,float cosAngleLightToZenith) {vec2 unit=vec2(0.5+0.5*cosAngleLightToZenith,(radius-planetRadius)/atmosphereThickness);vec2 uv=unitToUV(unit,MultiScatteringLutDomainInUVSpace,MultiScatteringLutHalfTexelSize);vec3 multiScattering=textureLod(multiScatteringLut,uv,0.).rgb;return max(minMultiScattering,multiScattering);}
#endif
const float uniformPhase=RECIPROCAL_PI4;vec3 integrateScatteredRadiance(
bool isAerialPerspectiveLut,
float lightIntensity,
sampler2D transmittanceLut,
#ifndef COMPUTE_MULTI_SCATTERING
sampler2D multiScatteringLut,
float multiScatteringIntensity,
#endif
vec3 rayOriginGlobal,
vec3 rayDirection,
vec3 directionToLight,
float tMaxMax,
float sampleCount,
float distanceToSurface,
out vec3 transmittance
#if COMPUTE_MULTI_SCATTERING
,out vec3 multiScattering
#endif
) {vec3 radiance=vec3(0.);transmittance=vec3(1.);
#if COMPUTE_MULTI_SCATTERING
multiScattering=vec3(0.);
#endif
float tBottom=sphereIntersectNearest(rayOriginGlobal,rayDirection,planetRadius);float tTop=sphereIntersectNearest(rayOriginGlobal,rayDirection,atmosphereRadius);float tMax=0.;if (tBottom<0.) {if (tTop<0.) {return radiance;} else {tMax=tTop;}} else {if (tTop>0.) {if (isAerialPerspectiveLut) {tMax=tTop;} else {tMax=min(tBottom,tTop);}}}
if (distanceToSurface>0. && distanceToSurface<tMax) {tMax=distanceToSurface;}
tMax=min(tMax,tMaxMax);
#ifndef COMPUTE_MULTI_SCATTERING
float cosTheta=dot(rayDirection,directionToLight);float onePlusCosThetaSq=1.+cosTheta*cosTheta;float rayleighPhase=computeRayleighPhase(onePlusCosThetaSq);float miePhase=computeMiePhaseCornetteShanks(cosTheta,onePlusCosThetaSq);
#endif
float transmittanceScale=isAerialPerspectiveLut ? aerialPerspectiveTransmittanceScale : 1.;float t=0.;float sampleSegmentWeight=tMax/sampleCount;const float sampleSegmentT=0.3;for (float s=0.; s<sampleCount; s+=1.) {float newT=sampleSegmentWeight*(s+sampleSegmentT);float dt=newT-t;t=newT;vec3 samplePositionGlobal=rayOriginGlobal+t*rayDirection;float sampleRadiusGlobal=length(samplePositionGlobal);vec3 sampleGeocentricNormal=samplePositionGlobal/sampleRadiusGlobal;float sampleCosAngleLightToZenith=dot(directionToLight,sampleGeocentricNormal);vec3 scatteringRayleigh,scatteringMie,extinction,scattering;sampleMediumRGB(sampleRadiusGlobal-planetRadius,scatteringRayleigh,scatteringMie,extinction,scattering);vec3 transmittanceToLight=sampleTransmittanceLut(transmittanceLut,sampleRadiusGlobal,sampleCosAngleLightToZenith).rgb;
#if COMPUTE_MULTI_SCATTERING
vec3 phaseTimesScattering=uniformPhase*scattering;vec3 S=transmittanceToLight*phaseTimesScattering;
#else
vec3 phaseTimesScattering=scatteringMie*miePhase+scatteringRayleigh*rayleighPhase;vec3 multiScatteredRadiance=sampleMultiScatteringLut(multiScatteringLut,sampleRadiusGlobal,sampleCosAngleLightToZenith);vec3 S=transmittanceScale*transmittanceToLight*phaseTimesScattering+multiScatteringIntensity*multiScatteredRadiance*scattering;
#endif
vec3 sampleOpticalDepth=extinction*dt;vec3 sampleTransmittance=exp(-sampleOpticalDepth);vec3 clampedExtinction=max(vec3(0.0000001),extinction);vec3 SInt=(S-S*sampleTransmittance)/clampedExtinction;radiance+=transmittance*SInt;
#if COMPUTE_MULTI_SCATTERING
vec3 MSInt=(scattering-scattering*sampleTransmittance)/clampedExtinction;multiScattering+=transmittance*MSInt;
#endif
transmittance*=sampleTransmittance;}
#if USE_GROUND_ALBEDO
if (tMax==tBottom && tBottom>0.) {vec3 planetPos=rayOriginGlobal+tBottom*rayDirection;float planetPosRadius=length(planetPos);vec3 planetPosGeocentricNormal=planetPos/planetPosRadius;float nDotL=dot(directionToLight,planetPosGeocentricNormal);vec3 lightTransmittance=sampleTransmittanceLut(transmittanceLut,planetPosRadius,nDotL).rgb;const float diffuseBrdf=RECIPROCAL_PI;radiance+=lightTransmittance*transmittance*groundAlbedo*(nDotL*diffuseBrdf);}
#endif
radiance*=lightIntensity;return radiance;}
#endif
float layerIdxToAerialPerspectiveLayer(float layerIdx) {float layer=(layerIdx+1.)/NumAerialPerspectiveLutLayers;layer*=layer; 
layer*=NumAerialPerspectiveLutLayers;return layer;}
float toAerialPerspectiveDepth(float layer) {return layer*AerialPerspectiveLutKMPerSlice;}
float toAerialPerspectiveLayer(float distance,float aerialPerspectiveLutDistancePerSlice) {return distance/aerialPerspectiveLutDistancePerSlice;}
vec4 applyAerialPerspectiveSaturation(vec4 aerialPerspective) {float previousRadiance=getLuminanceUnclamped(aerialPerspective.rgb);aerialPerspective.rgb=mix(vec3(previousRadiance),aerialPerspective.rgb,aerialPerspectiveSaturation);return aerialPerspective;}
vec4 applyAerialPerspectiveIntensity(vec4 aerialPerspective) {
#if APPLY_AERIAL_PERSPECTIVE_INTENSITY
if (aerialPerspectiveIntensity==0.) {aerialPerspective=vec4(0.);} else {float previousAlpha=aerialPerspective.a;aerialPerspective/=max(0.00001,previousAlpha);aerialPerspective*=pow(previousAlpha,1./aerialPerspectiveIntensity);}
#endif
return aerialPerspective;}
vec4 applyAerialPerspectiveRadianceBias(vec4 aerialPerspective) {
#if APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS
float originalRadiance=dot(aerialPerspective.rgb,LuminanceEncodeApprox);float targetRadiance=originalRadiance+aerialPerspectiveRadianceBias;if (originalRadiance>0.) {aerialPerspective*=max(0.,targetRadiance/originalRadiance);} else {aerialPerspective=max(vec4(0.),vec4(aerialPerspectiveRadianceBias));}
aerialPerspective.a=min(aerialPerspective.a,1.);
#endif
return aerialPerspective;}
bool sampleAerialPerspectiveLut(
vec2 screenUV,
bool clampToLutRange,
float distanceFromCamera,
float numAerialPerspectiveLutLayers,
float aerialPerspectiveLutKMPerSlice,
float aerialPerspectiveLutRangeKM,
out vec4 aerialPerspective) {aerialPerspective=vec4(0.);
#if USE_AERIAL_PERSPECTIVE_LUT
if (distanceFromCamera>0. &&
(clampToLutRange || distanceFromCamera<aerialPerspectiveLutRangeKM) &&
clampedCameraRadius<=atmosphereRadius) {float layer=toAerialPerspectiveLayer(distanceFromCamera,aerialPerspectiveLutKMPerSlice);float normalizedLayer=sqrt(layer/numAerialPerspectiveLutLayers); 
layer=min(normalizedLayer*numAerialPerspectiveLutLayers,numAerialPerspectiveLutLayers);float weight=min(layer,1.);float layerIdx=max(0.,layer-1.);float floorLayerIdx=floor(layerIdx);vec4 aerialPerspectiveLayer0=textureLod(aerialPerspectiveLut,vec3(screenUV,floorLayerIdx),0.);vec4 aerialPerspectiveLayer1=textureLod(aerialPerspectiveLut,vec3(screenUV,floorLayerIdx+1.),0.);aerialPerspective=mix(aerialPerspectiveLayer0,aerialPerspectiveLayer1,layerIdx-floorLayerIdx);aerialPerspective.rgb*=atmosphereExposure;aerialPerspective=applyAerialPerspectiveSaturation(aerialPerspective);aerialPerspective=weight*applyAerialPerspectiveIntensity(aerialPerspective);aerialPerspective=applyAerialPerspectiveRadianceBias(aerialPerspective);return true;}
#endif
return false;}
#if RENDER_TRANSMITTANCE
void getTransmittanceParameters(vec2 uv,out float radius,out float cosAngleLightToZenith,out float distanceToAtmosphereEdge) {vec2 unit=uvToUnit(uv,TransmittanceLutDomainInUVSpace,TransmittanceLutHalfTexelSize);float distanceToHorizon=unit.y*horizonDistanceToAtmosphereEdge;float distanceToHorizonSquared=distanceToHorizon*distanceToHorizon;radius=sqrtClamped(distanceToHorizonSquared+planetRadiusSquared);float minDistanceToAtmosphereEdge=atmosphereRadius-radius;float maxDistanceToAtmosphereEdge=distanceToHorizon+horizonDistanceToAtmosphereEdge;distanceToAtmosphereEdge=minDistanceToAtmosphereEdge+unit.x*(maxDistanceToAtmosphereEdge-minDistanceToAtmosphereEdge);float distanceToAtmosphereEdgeSquared=distanceToAtmosphereEdge*distanceToAtmosphereEdge;cosAngleLightToZenith =
distanceToAtmosphereEdge<=0. ?
1. :
(horizonDistanceToAtmosphereEdgeSquared-distanceToAtmosphereEdgeSquared-distanceToHorizonSquared)/(2.*radius*distanceToAtmosphereEdge);cosAngleLightToZenith=clamp(cosAngleLightToZenith,-1.,1.);}
vec4 renderTransmittance(vec2 uv) {float radius,cosAngleLightToZenith,distanceToAtmosphereEdgeAlongAngle;getTransmittanceParameters(uv,radius,cosAngleLightToZenith,distanceToAtmosphereEdgeAlongAngle);float sinAngleLightToZenith=sqrtClamped(1.-cosAngleLightToZenith*cosAngleLightToZenith);vec3 directionToLight=normalize(vec3(0.,cosAngleLightToZenith,sinAngleLightToZenith));vec3 transmittance=computeTransmittance(vec3(0.,radius,0.),directionToLight,distanceToAtmosphereEdgeAlongAngle,transmittanceSampleCount);return vec4(transmittance,avg(transmittance));}
#endif
#if RENDER_MULTI_SCATTERING
vec3 getSphereSample(float azimuth,float inclination,out float sinInclination) {sinInclination=sin(inclination);return vec3(sinInclination*sin(azimuth),cos(inclination),sinInclination*cos(azimuth));}
vec4 renderMultiScattering(vec2 uv,sampler2D transmittanceLut) {float MultiScatteringAzimuthIterationAngle=TWO_PI/multiScatteringAzimuthSampleCount;float MultiScatteringInclinationIterationAngle=PI/multiScatteringInclinationSampleCount;float MultiScatteringAngleStepProduct=MultiScatteringAzimuthIterationAngle*MultiScatteringInclinationIterationAngle;vec2 unit=uvToUnit(uv,MultiScatteringLutDomainInUVSpace,MultiScatteringLutHalfTexelSize);float cosAngleLightToZenith=2.*unit.x-1.;float sinAngleLightToZenith=sqrtClamped(1.-cosAngleLightToZenith*cosAngleLightToZenith);vec3 directionToLight=normalize(vec3(0.,cosAngleLightToZenith,sinAngleLightToZenith));float rayOriginRadius=planetRadius+max(unit.y,0.001)*atmosphereThickness;vec3 rayOrigin=vec3(0.,rayOriginRadius,0.);vec3 inscattered=vec3(0.);vec3 multiScatteringTotal=vec3(0.);for (float i=0.5; i<multiScatteringAzimuthSampleCount; i+=1.) {float azimuth=MultiScatteringAzimuthIterationAngle*i;for (float j=0.5; j<multiScatteringInclinationSampleCount; j+=1.) {float inclination=MultiScatteringInclinationIterationAngle*j;float sinInclination;vec3 rayDirection=getSphereSample(azimuth,inclination,sinInclination);vec3 transmittance;vec3 multiScattering;vec3 radiance=integrateScatteredRadiance(
false,
1.,
transmittanceLut,
rayOrigin,
rayDirection,
directionToLight,
100000000.,
multiScatteringLutSampleCount,
-1.,
transmittance,
multiScattering);float weight=RECIPROCAL_PI4*abs(sinInclination)*MultiScatteringAngleStepProduct;multiScatteringTotal+=multiScattering*weight;inscattered+=radiance*weight;}}
vec3 multiScattering=inscattered/max(vec3(0.000001),vec3(1.)-multiScatteringTotal);return vec4(multiScattering,1.);}
#endif
float computeCosHorizonAngleFromZenith(float radius) {float sinAngleBetweenHorizonAndNadir=min(1.,planetRadius/radius);float cosHorizonAngleFromNadir=sqrt(1.-sinAngleBetweenHorizonAndNadir*sinAngleBetweenHorizonAndNadir);float cosHorizonAngleFromZenith=-cosHorizonAngleFromNadir;return cosHorizonAngleFromZenith;}
#if RENDER_SKY_VIEW
void getSkyViewParametersFromUV(
float radius,
vec2 uv,
out float cosAngleBetweenViewAndZenith,
out float cosAngleBetweenViewAndLightOnPlane) {vec2 unit=uvToUnit(uv,SkyViewLutDomainInUVSpace,SkyViewLutHalfTexelSize);float cosHorizonAngleFromZenith=computeCosHorizonAngleFromZenith(radius);if (unit.y<0.5) {float coord=2.*unit.y; 
coord*=coord; 
cosAngleBetweenViewAndZenith=mix(-1.,cosHorizonAngleFromZenith,coord); } else {float coord=2.*unit.y-1.; 
coord*=coord; 
cosAngleBetweenViewAndZenith=mix(cosHorizonAngleFromZenith,1.,coord); }
{float coord=unit.x;cosAngleBetweenViewAndLightOnPlane=1.-2.*coord;}}
vec4 renderSkyView(vec2 uv,sampler2D transmittanceLut,sampler2D multiScatteringLut) {float cosAngleBetweenViewAndZenith;float cosAngleBetweenViewAndLightOnPlane;getSkyViewParametersFromUV(clampedCameraRadius,uv,cosAngleBetweenViewAndZenith,cosAngleBetweenViewAndLightOnPlane);float sinAngleBetweenViewAndZenith=sqrtClamped(1.-cosAngleBetweenViewAndZenith*cosAngleBetweenViewAndZenith);float sinAngleBetweenViewAndLightOnPlane=sqrtClamped(1.-cosAngleBetweenViewAndLightOnPlane*cosAngleBetweenViewAndLightOnPlane);vec3 rayDirection =
vec3(
sinAngleBetweenViewAndZenith*cosAngleBetweenViewAndLightOnPlane,
cosAngleBetweenViewAndZenith,
sinAngleBetweenViewAndZenith*sinAngleBetweenViewAndLightOnPlane);bool intersectsAtmosphere=false;vec3 cameraPositionGlobalClampedToTopOfAtmosphere=vec3(0.);moveToTopAtmosphere(
vec3(0.,clampedCameraRadius,0.),
clampedCameraRadius,
vec3(0.,1.,0.),
rayDirection,
intersectsAtmosphere,
cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return vec4(0.);}
vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
false,
atmosphereExposure*lightIntensity,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
directionToLightRelativeToCameraGeocentricNormal,
100000000.,
skyViewLutSampleCount,
-1.,
transmittance);float transparency=1.-avg(transmittance);return vec4(radiance,transparency);}
#endif
#if RENDER_CAMERA_VOLUME
vec4 renderCameraVolume(
vec3 positionOnNearPlane,
float layerIdx,
sampler2D transmittanceLut,
sampler2D multiScatteringLut) {vec4 result=vec4(0.);vec3 rayDirection=normalize(positionOnNearPlane);float layer=layerIdxToAerialPerspectiveLayer(layerIdx);float tMax=toAerialPerspectiveDepth(layer);float tMaxMax=tMax;vec3 cameraPositionGlobalClampedToTopOfAtmosphere=clampedCameraPositionGlobal;if (clampedCameraRadius>=atmosphereRadius) {bool intersectsAtmosphere=false;moveToTopAtmosphere(
clampedCameraPositionGlobal,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
intersectsAtmosphere,
cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return result;}
float distanceToAtmosphere=distance(clampedCameraPositionGlobal,cameraPositionGlobalClampedToTopOfAtmosphere);if (tMaxMax<distanceToAtmosphere) {return result;}
tMaxMax=max(0.,tMaxMax-distanceToAtmosphere);}
float sampleCount=min(skyViewLutSampleCount,2.*layer+2.);vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
true,
lightIntensity,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
directionToLight,
tMaxMax,
sampleCount,
-1.,
transmittance);float transparency=1.-avg(transmittance);result=vec4(radiance,transparency);return result;}
#endif
`;A.IncludesShadersStore[mi]||(A.IncludesShadersStore[mi]=hi);var H={name:mi,shader:hi},gi=e({atmosphereUboDeclaration:()=>U});F();var _i=`atmosphereUboDeclaration`,ea=`layout(std140,column_major) uniform;uniform Atmosphere {vec3 peakRayleighScattering;float planetRadius;vec3 peakMieScattering;float atmosphereThickness;vec3 peakMieAbsorption;float planetRadiusSquared;vec3 peakMieExtinction;float atmosphereRadius;vec3 peakOzoneAbsorption;float atmosphereRadiusSquared;float horizonDistanceToAtmosphereEdge;float horizonDistanceToAtmosphereEdgeSquared;float planetRadiusWithOffset;float planetRadiusOffset;float atmosphereExposure;float aerialPerspectiveRadianceBias;float inverseAtmosphereThickness;float aerialPerspectiveTransmittanceScale;mat4 inverseViewProjectionWithoutTranslation;vec3 directionToLight;float multiScatteringIntensity;vec3 directionToLightRelativeToCameraGeocentricNormal;float cameraRadius;vec3 lightRadianceAtCamera;float diffuseSkyIrradianceDesaturationFactor;vec3 groundAlbedo;float aerialPerspectiveSaturation;vec3 minMultiScattering;float diffuseSkyIrradianceIntensity;vec3 cameraPositionGlobal;float lightIntensity;vec3 clampedCameraPositionGlobal;float aerialPerspectiveIntensity;vec3 cameraGeocentricNormal;float clampedCameraRadius;vec3 cameraForward;float clampedCameraHeight;vec3 cameraPosition;float cosCameraHorizonAngleFromZenith;vec4 viewport;vec3 additionalDiffuseSkyIrradiance;float cameraHeight;float cameraNearPlane;float originHeight;float sinCameraAtmosphereHorizonAngleFromNadir;float transmittanceSampleCount;float skyViewLutSampleCount;float multiScatteringLutSampleCount;float multiScatteringAzimuthSampleCount;float multiScatteringInclinationSampleCount;float diffuseSkyIrradianceLutSampleCount;};
`;A.IncludesShadersStore[_i]||(A.IncludesShadersStore[_i]=ea);var U={name:_i,shader:ea},ta=e({aerialPerspectivePixelShader:()=>aa});F(),y();var na=`aerialPerspectivePixelShader`,ra=`#define RENDER_CAMERA_VOLUME
precision highp float;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec3 positionOnNearPlane;uniform float layerIdx;void main() {gl_FragColor=renderCameraVolume(
positionOnNearPlane,
layerIdx,
transmittanceLut,
multiScatteringLut
);}`;A.ShadersStore[na]||(A.ShadersStore[na]=ra);var ia=[V,U,L,D,H];for(let e of ia)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var aa={name:na,shader:ra};F();var oa=`depthFunctions`,sa=`bool isAtOrBeyondFarPlane(float depth) {
#if USE_REVERSE_DEPTHBUFFER
return depth<=0.;
#else
return depth>=1.;
#endif
}
float reconstructDistanceFromCameraPlane(float depth,float cameraNearPlane) {
#if USE_REVERSE_DEPTHBUFFER
return cameraNearPlane/depth;
#else
return cameraNearPlane/(1.-depth);
#endif
}
float sampleDistanceFromCameraPlane(sampler2D depthTexture,vec2 uv,float cameraNearPlane) {float depth=textureLod(depthTexture,uv,0.).r;return isAtOrBeyondFarPlane(depth) ? 0. : reconstructDistanceFromCameraPlane(depth,cameraNearPlane);}
float reconstructDistanceFromCamera(float depth,vec3 cameraRayDirection,vec3 cameraForward,float cameraNearPlane) {float distanceFromCameraPlane=reconstructDistanceFromCameraPlane(depth,cameraNearPlane);return distanceFromCameraPlane/max(0.00001,dot(cameraForward,cameraRayDirection));}
float reconstructDistanceFromCamera(
sampler2D depthTexture,
vec2 uv,
vec3 cameraRayDirection,
vec3 cameraForward,
float cameraNearPlane) {float depth=textureLod(depthTexture,uv,0.).r;return isAtOrBeyondFarPlane(depth) ? 0. : reconstructDistanceFromCamera(depth,cameraRayDirection,cameraForward,cameraNearPlane);}`;A.IncludesShadersStore[oa]||(A.IncludesShadersStore[oa]=sa);var ca={name:oa,shader:sa},la=e({compositeAerialPerspectivePixelShader:()=>pa});F(),T(),y();var ua=`compositeAerialPerspectivePixelShader`,da=`precision highp float;precision highp sampler2D;precision highp sampler2DArray;
#include<__decl__atmosphereFragment>
#if USE_AERIAL_PERSPECTIVE_LUT
uniform sampler2DArray aerialPerspectiveLut;
#endif
uniform sampler2D depthTexture;uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<depthFunctions>
#include<atmosphereFunctions>
varying vec2 uv;varying vec3 positionOnNearPlane;void main() {gl_FragColor=vec4(0.);float depth=textureLod(depthTexture,uv,0.).r;if (isAtOrBeyondFarPlane(depth)) {discard;}
vec3 rayDirection=normalize(positionOnNearPlane);float distanceFromCamera =
reconstructDistanceFromCamera(
depth,
rayDirection,
cameraForward,
cameraNearPlane);float distanceToSurface=distanceFromCamera/1000.;vec4 aerialPerspective=vec4(0.);if (sampleAerialPerspectiveLut(
uv,
false,
distanceToSurface,
NumAerialPerspectiveLutLayers,
AerialPerspectiveLutKMPerSlice,
AerialPerspectiveLutRangeKM,
aerialPerspective)) {
#ifndef APPLY_TRANSMITTANCE_BLENDING
aerialPerspective.a=0.;
#endif
gl_FragColor=aerialPerspective;} else {bool intersectsAtmosphere=false;vec3 cameraPositionGlobalClampedToTopOfAtmosphere=vec3(0.);moveToTopAtmosphere(
clampedCameraPositionGlobal,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
intersectsAtmosphere,
cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {gl_FragColor=vec4(0.);return;}
bool isAerialPerspectiveLut=clampedCameraRadius<atmosphereRadius;vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
isAerialPerspectiveLut,
atmosphereExposure*lightIntensity,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
directionToLight,
100000000.,
skyViewLutSampleCount,
distanceToSurface,
transmittance);float transparency=1.-avg(transmittance);gl_FragColor =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(vec4(radiance,transparency))));
#ifndef APPLY_TRANSMITTANCE_BLENDING
gl_FragColor.a=0.;
#endif
}
#if OUTPUT_TO_SRGB
gl_FragColor=toGammaSpace(gl_FragColor);
#endif
}`;A.ShadersStore[ua]||(A.ShadersStore[ua]=da);var fa=[V,U,L,ca,D,H];for(let e of fa)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var pa={name:ua,shader:da},ma=e({compositeGlobeAtmospherePixelShader:()=>eo});F(),T(),y();var ha=`compositeGlobeAtmospherePixelShader`,ga=`#define SAMPLE_SKY_VIEW_LUT
#if USE_SKY_VIEW_LUT
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#endif
precision highp float;precision highp sampler2D;
#include<__decl__atmosphereFragment>
#if HAS_DEPTH_TEXTURE
uniform sampler2D depthTexture;
#endif
#if USE_SKY_VIEW_LUT
uniform sampler2D skyViewLut;
#else
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#endif
#include<helperFunctions>
#include<depthFunctions>
#include<atmosphereFunctions>
varying vec2 uv;varying vec3 positionOnNearPlane;void main() {gl_FragColor=vec4(0.);
#if HAS_DEPTH_TEXTURE
float depth=textureLod(depthTexture,uv,0.).r;
#endif
vec3 rayDirection=normalize(positionOnNearPlane);
#if USE_SKY_VIEW_LUT
float cosAngleBetweenViewAndZenith;bool isRayIntersectingGround;vec4 skyColor=sampleSkyViewLut(
skyViewLut,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
directionToLight,
cosCameraHorizonAngleFromZenith,
cosAngleBetweenViewAndZenith,
isRayIntersectingGround);gl_FragColor=skyColor;if (isRayIntersectingGround) {gl_FragColor =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(gl_FragColor)));
#if HAS_DEPTH_TEXTURE
gl_FragColor.a=isAtOrBeyondFarPlane(depth) ? 1. : gl_FragColor.a;
#endif
}
#else
bool intersectsAtmosphere=false;vec3 cameraPositionGlobalClampedToTopOfAtmosphere=vec3(0.);moveToTopAtmosphere(
clampedCameraPositionGlobal,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
intersectsAtmosphere,
cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return;}
#if HAS_DEPTH_TEXTURE
bool isBackground=isAtOrBeyondFarPlane(depth);float distanceToSurface=0.;if (!isBackground) {distanceToSurface =
reconstructDistanceFromCamera(
depth,
rayDirection,
cameraForward,
cameraNearPlane)/1000.;}
#else
bool isBackground=false;float distanceToSurface=0.;
#endif
vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
false,
atmosphereExposure*lightIntensity,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
directionToLight,
100000000.,
skyViewLutSampleCount,
distanceToSurface,
transmittance);float transparency=1.-avg(transmittance);gl_FragColor=vec4(radiance,transparency);if (isBackground || distanceToSurface>0.) {gl_FragColor =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(gl_FragColor)));
#if HAS_DEPTH_TEXTURE
gl_FragColor.a=isAtOrBeyondFarPlane(depth) ? 1. : gl_FragColor.a;
#endif
}
#endif
#if OUTPUT_TO_SRGB
gl_FragColor=toGammaSpace(gl_FragColor);
#endif
}`;A.ShadersStore[ha]||(A.ShadersStore[ha]=ga);var _a=[V,U,L,ca,D,H];for(let e of _a)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var eo={name:ha,shader:ga},to=e({compositeSkyPixelShader:()=>ao});F(),T(),y();var no=`compositeSkyPixelShader`,ro=`#define SAMPLE_SKY_VIEW_LUT
#if USE_SKY_VIEW_LUT
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#endif
precision highp float;precision highp sampler2D;
#include<__decl__atmosphereFragment>
#if USE_SKY_VIEW_LUT
uniform sampler2D skyViewLut;
#else
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#endif
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec2 uv;varying vec3 positionOnNearPlane;void main() {gl_FragColor=vec4(0.);vec3 rayDirection=normalize(positionOnNearPlane);
#if USE_SKY_VIEW_LUT
float cosAngleBetweenViewAndZenith;bool isRayIntersectingGround;vec4 skyColor=sampleSkyViewLut(
skyViewLut,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
directionToLight,
cosCameraHorizonAngleFromZenith,
cosAngleBetweenViewAndZenith,
isRayIntersectingGround);
#ifndef APPLY_TRANSMITTANCE_BLENDING
skyColor.a=0.;
#endif
gl_FragColor=skyColor;gl_FragColor.a=isRayIntersectingGround ? 1. : gl_FragColor.a;
#else
bool intersectsAtmosphere=false;vec3 cameraPositionGlobalClampedToTopOfAtmosphere=vec3(0.);moveToTopAtmosphere(
clampedCameraPositionGlobal,
clampedCameraRadius,
cameraGeocentricNormal,
rayDirection,
intersectsAtmosphere,
cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return;}
vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
false,
atmosphereExposure*lightIntensity,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
directionToLight,
100000000.,
skyViewLutSampleCount,
-1.,
transmittance);
#if APPLY_TRANSMITTANCE_BLENDING
float transparency=1.-avg(transmittance);
#else
float transparency=0.;
#endif
gl_FragColor=vec4(radiance,transparency);
#endif
#if OUTPUT_TO_SRGB
gl_FragColor=toGammaSpace(gl_FragColor);
#endif
}`;A.ShadersStore[no]||(A.ShadersStore[no]=ro);var io=[V,U,L,D,H];for(let e of io)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var ao={name:no,shader:ro},oo=e({diffuseSkyIrradiancePixelShader:()=>uo});F(),T(),y(),or(),fn(),nn();var so=`diffuseSkyIrradiancePixelShader`,co=`precision highp float;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<atmosphereFunctions>
vec3 integrateForIrradiance(vec3 directionToLight,vec3 rayDirection,vec3 rayOrigin) {vec3 transmittance;vec3 radiance=integrateScatteredRadiance(
false,
1.,
transmittanceLut,
multiScatteringLut,
multiScatteringIntensity,
rayOrigin,
rayDirection.xzy,
directionToLight.xzy,
100000000.,
diffuseSkyIrradianceLutSampleCount,
-1.,
transmittance);return radiance;}
#include<importanceSampling>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
varying vec2 uv;void main() {vec2 unit=uvToUnit(uv,DiffuseSkyIrradianceLutDomainInUVSpace,DiffuseSkyIrradianceLutHalfTexelSize);float cosLightInclination=2.*unit.x-1.;float sinLightInclination=sqrtClamped(1.-cosLightInclination*cosLightInclination);vec3 directionToLight=normalize(vec3(0.,cosLightInclination,sinLightInclination));float radius=max(planetRadiusWithOffset,unit.y*atmosphereThickness+planetRadius);vec3 swappedDirectionToLight=vec3(directionToLight.x,directionToLight.z,directionToLight.y); 
vec3 irradiance=PI*irradiance(
swappedDirectionToLight,
vec2(radius,0.),
1.,
vec3(1.),
vec3(1.));float averageIrradiance=getLuminanceUnclamped(irradiance);vec3 newIrradiance=mix(irradiance,vec3(averageIrradiance),diffuseSkyIrradianceDesaturationFactor);float newIrradianceScale=getLuminanceUnclamped(newIrradiance);float rescaling=averageIrradiance/max(0.000001,newIrradianceScale);irradiance=newIrradiance*rescaling;gl_FragColor=vec4(irradiance,1.);}`;A.ShadersStore[so]||(A.ShadersStore[so]=co);var lo=[V,U,L,D,H,rn,pn,tn];for(let e of lo)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var uo={name:so,shader:co},k=e({fullscreenTriangleVertexShader:()=>ho});F();var fo=`fullscreenTriangleVertexShader`,po=`precision highp float;
#include<__decl__atmosphereFragment>
#if POSITION_VEC2
attribute vec2 position;
#else
attribute vec3 position;
#endif
uniform float depth;varying vec2 uv;
#if COMPUTE_WORLD_RAY
varying vec3 positionOnNearPlane;
#endif
#if COMPUTE_WORLD_RAY
#if USE_REVERSE_DEPTHBUFFER
const float nearPlaneNDC=1.;
#elif IS_NDC_HALF_ZRANGE
const float nearPlaneNDC=0.;
#else
const float nearPlaneNDC=-1.;
#endif
#endif
void main() {gl_Position=vec4(position.xy,depth,1.);uv=0.5*position.xy+vec2(0.5);
#if COMPUTE_WORLD_RAY
positionOnNearPlane=(inverseViewProjectionWithoutTranslation*vec4(position.xy,nearPlaneNDC,1.)).xyz;
#endif
}`;A.ShadersStore[fo]||(A.ShadersStore[fo]=po);var mo=[V,U];for(let e of mo)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var ho={name:fo,shader:po},go=e({multiScatteringPixelShader:()=>ns});F(),T(),y();var _o=`multiScatteringPixelShader`,es=`#define RENDER_MULTI_SCATTERING
#define COMPUTE_MULTI_SCATTERING
precision highp float;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec2 uv;void main() {gl_FragColor=renderMultiScattering(uv,transmittanceLut);}`;A.ShadersStore[_o]||(A.ShadersStore[_o]=es);var ts=[V,U,L,D,H];for(let e of ts)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var ns={name:_o,shader:es},rs=e({skyViewPixelShader:()=>ss});F(),T(),y();var is=`skyViewPixelShader`,as=`#define RENDER_SKY_VIEW
precision highp float;precision highp sampler2D;
#include<__decl__atmosphereFragment>
uniform sampler2D transmittanceLut;uniform sampler2D multiScatteringLut;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec2 uv;void main() {gl_FragColor=renderSkyView(uv,transmittanceLut,multiScatteringLut);}`;A.ShadersStore[is]||(A.ShadersStore[is]=as);var os=[V,U,L,D,H];for(let e of os)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var ss={name:is,shader:as},cs=e({transmittancePixelShader:()=>fs});F(),T(),y();var ls=`transmittancePixelShader`,us=`#define RENDER_TRANSMITTANCE
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
precision highp float;
#include<__decl__atmosphereFragment>
#include<helperFunctions>
#include<atmosphereFunctions>
varying vec2 uv;void main() {gl_FragColor=renderTransmittance(uv);}`;A.ShadersStore[ls]||(A.ShadersStore[ls]=us);var ds=[V,U,L,D,H];for(let e of ds)A.IncludesShadersStore[e.name]||(A.IncludesShadersStore[e.name]=e.shader);var fs={name:ls,shader:us};z();var ps=e({atmosphereFunctionsWGSL:()=>G});F(),M();var ms=`atmosphereFunctions`,hs=`#include<intersectionFunctions>
const MultiScatteringLutSize=vec2f(32.,32.);const MultiScatteringLutDomainInUVSpace=(MultiScatteringLutSize-vec2f(1.))/MultiScatteringLutSize;const MultiScatteringLutHalfTexelSize=vec2f(.5)/MultiScatteringLutSize;const NumAerialPerspectiveLutLayers=32.;const AerialPerspectiveLutSize=vec3f(16.,64.,NumAerialPerspectiveLutLayers);const DiffuseSkyIrradianceLutSize=vec2f(64.,16.);const DiffuseSkyIrradianceLutDomainInUVSpace=(DiffuseSkyIrradianceLutSize-vec2f(1.))/DiffuseSkyIrradianceLutSize;const DiffuseSkyIrradianceLutHalfTexelSize=vec2f(.5)/DiffuseSkyIrradianceLutSize;const SkyViewLutSize=vec2f(128.,128.);const SkyViewLutDomainInUVSpace=(SkyViewLutSize-vec2f(1.))/SkyViewLutSize;const SkyViewLutHalfTexelSize=vec2f(.5)/SkyViewLutSize;const AerialPerspectiveLutKMPerSlice=4.;const AerialPerspectiveLutRangeKM=AerialPerspectiveLutKMPerSlice*NumAerialPerspectiveLutLayers;const TransmittanceLutSize=vec2f(256.,64.);const TransmittanceLutDomainInUVSpace=(TransmittanceLutSize-vec2f(1.))/TransmittanceLutSize;const TransmittanceLutHalfTexelSize=vec2f(.5)/TransmittanceLutSize;const TransmittanceHorizonRange=2.*TransmittanceLutHalfTexelSize.x;const TransmittanceMaxUnoccludedU=1.-.5*TransmittanceHorizonRange;const TransmittanceMinOccludedU=1.+.5*TransmittanceHorizonRange;fn uvToUnit(uv: vec2f,domainInUVSpace: vec2f,halfTexelSize: vec2f)->vec2f {return (uv-halfTexelSize)/domainInUVSpace;}
fn unitToUV(unit: vec2f,domainInUVSpace: vec2f,halfTexelSize: vec2f)->vec2f {return unit*domainInUVSpace+halfTexelSize;}
fn sphereIntersectNearest(rayOrigin: vec3f,rayDirection: vec3f,sphereRadius: f32)->f32 {let result=sphereIntersectFromOrigin(rayOrigin,rayDirection,sphereRadius);let c=dot(rayOrigin,rayOrigin)-sphereRadius*sphereRadius;return select(result.x,result.y,c>=0.);}
fn moveToTopAtmosphere(
cameraPosition: vec3f,
positionRadius: f32,
positionGeocentricNormal: vec3f,
rayDirection: vec3f,
intersectsAtmosphere: ptr<function,bool>,
cameraPositionClampedToTopOfAtmosphere: ptr<function,vec3f>
) {*intersectsAtmosphere=true;*cameraPositionClampedToTopOfAtmosphere=cameraPosition;if (positionRadius>atmosphere.atmosphereRadius) {let tTop=sphereIntersectNearest(cameraPosition,rayDirection,atmosphere.atmosphereRadius);if (tTop>=0.) {let upOffset=-atmosphere.planetRadiusOffset*positionGeocentricNormal;*cameraPositionClampedToTopOfAtmosphere=cameraPosition+rayDirection*tTop+upOffset;} else {*intersectsAtmosphere=false;}}}
fn getSkyViewUVFromParameters(
intersectsGround: bool,
cosHorizonAngleFromZenith: f32,
cosAngleBetweenViewAndZenith: f32,
cosAngleBetweenViewAndLightOnPlane: f32,
uv: ptr<function,vec2f>
) {var unit=vec2f(0.);if (intersectsGround) {var coord=(cosAngleBetweenViewAndZenith+1.)/(cosHorizonAngleFromZenith+1.);coord=sqrtClamped(coord); 
unit.y=.5*coord; } else {var coord=(cosAngleBetweenViewAndZenith-cosHorizonAngleFromZenith)/(1.-cosHorizonAngleFromZenith);coord=sqrtClamped(coord); 
unit.y=.5*coord+.5; }
unit.x=.5-.5*cosAngleBetweenViewAndLightOnPlane;*uv=unitToUV(unit,SkyViewLutDomainInUVSpace,SkyViewLutHalfTexelSize);}
#if USE_SKY_VIEW_LUT && SAMPLE_SKY_VIEW_LUT
fn sampleSkyViewLut(
skyViewLut: texture_2d<f32>,
positionRadius: f32,
geocentricNormal: vec3f,
rayDirection: vec3f,
directionToLight: vec3f,
cosHorizonAngleFromZenith: f32,
cosAngleBetweenViewAndZenith: ptr<function,f32>,
isRayIntersectingGround: ptr<function,bool>
)->vec4f {*cosAngleBetweenViewAndZenith=dot(rayDirection,geocentricNormal);if (positionRadius>atmosphere.atmosphereRadius) {let sinAngleBetweenViewAndNadir=sqrtClamped(1.-*cosAngleBetweenViewAndZenith**cosAngleBetweenViewAndZenith);if (sinAngleBetweenViewAndNadir>atmosphere.sinCameraAtmosphereHorizonAngleFromNadir) {*isRayIntersectingGround=false;return vec4f(0.);}}
let sideVector=normalize(cross(geocentricNormal,rayDirection));let forwardVector=normalize(cross(sideVector,geocentricNormal));let lightOnPlane=normalize(vec2f(dot(directionToLight,forwardVector),dot(directionToLight,sideVector)));let cosAngleBetweenViewAndLightOnPlane=lightOnPlane.x;let rayIntersectionScale=mix(.95,1.,saturate((positionRadius-atmosphere.planetRadius)/atmosphere.atmosphereThickness));*isRayIntersectingGround =
positionRadius>atmosphere.planetRadius &&
(rayIntersectionScale**cosAngleBetweenViewAndZenith)<=cosHorizonAngleFromZenith;var uv: vec2f;getSkyViewUVFromParameters(
*isRayIntersectingGround,
cosHorizonAngleFromZenith,
*cosAngleBetweenViewAndZenith,
cosAngleBetweenViewAndLightOnPlane,
&uv);return textureSampleLevel(skyViewLut,skyViewLutSampler,uv,0.);}
#endif
fn computeRayleighPhase(onePlusCosThetaSq: f32)->f32 {return 0.0596831037*onePlusCosThetaSq;}
fn computeMiePhaseCornetteShanks(cosTheta: f32,onePlusCosThetaSq: f32)->f32 {const g=.8;const gSquared=g*g;const oneMinusGSquared=1.-gSquared;const onePlusGSquared=1.+gSquared;const twoPlusGSquared=2.+gSquared;const twoG=2.*g;const threeOverEightPi=3./(8.*PI);return threeOverEightPi*oneMinusGSquared*onePlusCosThetaSq/(twoPlusGSquared*pow(onePlusGSquared-twoG*cosTheta,1.5));}
fn computeOzoneDensity(normalizedViewHeight: f32)->f32 {const MinOzoneDensity=.135;const OneMinusMinOzoneDensity=1.-MinOzoneDensity;const OzoneStartHeight=.15; 
const PeakOzoneHeight=.25;const MaxOzoneHeight=.6;const InverseRampupDistance=1./(PeakOzoneHeight-OzoneStartHeight);const InverseRampdownDistance=1./(MaxOzoneHeight-PeakOzoneHeight);let lowerAtmosphereDensity=MinOzoneDensity+OneMinusMinOzoneDensity*max(0.,normalizedViewHeight-OzoneStartHeight)*InverseRampupDistance;let sqrtUpperAtmosphereDensity=max(0.,1.-(normalizedViewHeight-PeakOzoneHeight)*InverseRampdownDistance);let upperAtmosphereDensity=sqrtUpperAtmosphereDensity*sqrtUpperAtmosphereDensity;let densityOzone=select(upperAtmosphereDensity,lowerAtmosphereDensity,normalizedViewHeight<PeakOzoneHeight);return densityOzone;}
fn sampleMediumRGB(
viewHeight: f32,
scatteringRayleigh: ptr<function,vec3f>,
scatteringMie: ptr<function,vec3f>,
extinction: ptr<function,vec3f>,
scattering: ptr<function,vec3f>
) {let normalizedViewHeight=saturate(viewHeight*atmosphere.inverseAtmosphereThickness);let densityMie=exp(-83.333*normalizedViewHeight);let densityRayleigh=exp(-12.5*normalizedViewHeight);let densityOzone=computeOzoneDensity(normalizedViewHeight);*scatteringRayleigh=densityRayleigh*atmosphere.peakRayleighScattering;*scatteringMie=densityMie*atmosphere.peakMieScattering;*scattering=*scatteringMie+*scatteringRayleigh;let extinctionRayleigh=*scatteringRayleigh;let extinctionMie=densityMie*atmosphere.peakMieExtinction;let extinctionOzone=densityOzone*atmosphere.peakOzoneAbsorption;*extinction=extinctionRayleigh+extinctionMie+extinctionOzone;}
fn computeTransmittance(rayOriginGlobal: vec3f,rayDirection: vec3f,tMax: f32,sampleCount: f32)->vec3f {var opticalDepth=vec3f(0.);var t=0.;let sampleSegmentWeight=tMax/sampleCount;const sampleSegmentT=.3;for (var s=0.; s<sampleCount; s+=1.) {let newT=sampleSegmentWeight*(s+sampleSegmentT);let dt=newT-t;t=newT;var scatteringRayleigh: vec3f;var scatteringMie: vec3f;var extinction: vec3f;var scattering: vec3f;let samplePositionGlobal=rayOriginGlobal+t*rayDirection;sampleMediumRGB(length(samplePositionGlobal)-atmosphere.planetRadius,&scatteringRayleigh,&scatteringMie,&extinction,&scattering);opticalDepth+=extinction*dt;}
return exp(-opticalDepth);}
#if defined(SAMPLE_TRANSMITTANCE_LUT) || !defined(EXCLUDE_RAY_MARCHING_FUNCTIONS)
fn getTransmittanceUV(radius: f32,cosAngleLightToZenith: f32,distanceToHorizon: ptr<function,f32>)->vec2f {let radiusSquared=radius*radius;let horizonDistance=sqrtClamped(radiusSquared-atmosphere.planetRadiusSquared);*distanceToHorizon=horizonDistance;let cosAngleLightToZenithSquared=cosAngleLightToZenith*cosAngleLightToZenith;let discriminant=radiusSquared*(cosAngleLightToZenithSquared-1.)+atmosphere.atmosphereRadiusSquared;let distanceToAtmosphereEdge=max(0.,-radius*cosAngleLightToZenith+sqrtClamped(discriminant));let minDistanceToAtmosphereEdge=max(0.,atmosphere.atmosphereRadius-radius);let maxDistanceToAtmosphereEdge=horizonDistance+atmosphere.horizonDistanceToAtmosphereEdge;let cosAngleLightToZenithCoordinate=(distanceToAtmosphereEdge-minDistanceToAtmosphereEdge)/max(.000001,maxDistanceToAtmosphereEdge-minDistanceToAtmosphereEdge);let distanceToHorizonCoordinate=horizonDistance/max(.000001,atmosphere.horizonDistanceToAtmosphereEdge);let unit=vec2f(cosAngleLightToZenithCoordinate,distanceToHorizonCoordinate);return unit*TransmittanceLutDomainInUVSpace+TransmittanceLutHalfTexelSize; }
fn sampleTransmittanceLut(transmittanceLut: texture_2d<f32>,positionRadius: f32,cosAngleLightToZenith: f32)->vec4f {var distanceToHorizon=0.;let uv=getTransmittanceUV(positionRadius,cosAngleLightToZenith,&distanceToHorizon);let weight=smoothstep(TransmittanceMinOccludedU,TransmittanceMaxUnoccludedU,uv.x);return weight*textureSampleLevel(transmittanceLut,transmittanceLutSampler,uv,0.);}
#endif
#ifndef EXCLUDE_RAY_MARCHING_FUNCTIONS
#ifndef COMPUTE_MULTI_SCATTERING
fn sampleMultiScatteringLut(multiScatteringLut: texture_2d<f32>,radius: f32,cosAngleLightToZenith: f32)->vec3f {let unit=vec2f(.5+.5*cosAngleLightToZenith,(radius-atmosphere.planetRadius)/atmosphere.atmosphereThickness);let uv=unitToUV(unit,MultiScatteringLutDomainInUVSpace,MultiScatteringLutHalfTexelSize);let multiScattering=textureSampleLevel(multiScatteringLut,multiScatteringLutSampler,uv,0.).rgb;return max(atmosphere.minMultiScattering,multiScattering);}
#endif
const uniformPhase=RECIPROCAL_PI4;fn integrateScatteredRadiance(
isAerialPerspectiveLut: bool,
lightIntensityParam: f32,
transmittanceLut: texture_2d<f32>,
#ifndef COMPUTE_MULTI_SCATTERING
multiScatteringLut: texture_2d<f32>,
multiScatteringIntensityParam: f32,
#endif
rayOriginGlobal: vec3f,
rayDirection: vec3f,
directionToLightParam: vec3f,
tMaxMax: f32,
sampleCount: f32,
distanceToSurface: f32,
transmittance: ptr<function,vec3f>
#if COMPUTE_MULTI_SCATTERING
,multiScattering: ptr<function,vec3f>
#endif
)->vec3f {var radiance=vec3f(0.);*transmittance=vec3f(1.);
#if COMPUTE_MULTI_SCATTERING
*multiScattering=vec3f(0.);
#endif
let tBottom=sphereIntersectNearest(rayOriginGlobal,rayDirection,atmosphere.planetRadius);let tTop=sphereIntersectNearest(rayOriginGlobal,rayDirection,atmosphere.atmosphereRadius);var tMax=0.;if (tBottom<0.) {if (tTop<0.) {return radiance;} else {tMax=tTop;}} else {if (tTop>0.) {if (isAerialPerspectiveLut) {tMax=tTop;} else {tMax=min(tBottom,tTop);}}}
if (distanceToSurface>0. && distanceToSurface<tMax) {tMax=distanceToSurface;}
tMax=min(tMax,tMaxMax);
#ifndef COMPUTE_MULTI_SCATTERING
let cosTheta=dot(rayDirection,directionToLightParam);let onePlusCosThetaSq=1.+cosTheta*cosTheta;let rayleighPhase=computeRayleighPhase(onePlusCosThetaSq);let miePhase=computeMiePhaseCornetteShanks(cosTheta,onePlusCosThetaSq);
#endif
let transmittanceScale=select(1.,atmosphere.aerialPerspectiveTransmittanceScale,isAerialPerspectiveLut);var t=0.;let sampleSegmentWeight=tMax/sampleCount;const sampleSegmentT=.3;for (var s=0.; s<sampleCount; s+=1.) {let newT=sampleSegmentWeight*(s+sampleSegmentT);let dt=newT-t;t=newT;let samplePositionGlobal=rayOriginGlobal+t*rayDirection;let sampleRadiusGlobal=length(samplePositionGlobal);let sampleGeocentricNormal=samplePositionGlobal/sampleRadiusGlobal;let sampleCosAngleLightToZenith=dot(directionToLightParam,sampleGeocentricNormal);var scatteringRayleigh: vec3f;var scatteringMie: vec3f;var extinction: vec3f;var scattering: vec3f;sampleMediumRGB(sampleRadiusGlobal-atmosphere.planetRadius,&scatteringRayleigh,&scatteringMie,&extinction,&scattering);let transmittanceToLight=sampleTransmittanceLut(transmittanceLut,sampleRadiusGlobal,sampleCosAngleLightToZenith).rgb;
#if COMPUTE_MULTI_SCATTERING
let phaseTimesScattering=uniformPhase*scattering;let S=transmittanceToLight*phaseTimesScattering;
#else
let phaseTimesScattering=scatteringMie*miePhase+scatteringRayleigh*rayleighPhase;let multiScatteredRadiance=sampleMultiScatteringLut(multiScatteringLut,sampleRadiusGlobal,sampleCosAngleLightToZenith);let S=transmittanceScale*transmittanceToLight*phaseTimesScattering+multiScatteringIntensityParam*multiScatteredRadiance*scattering;
#endif
let sampleOpticalDepth=extinction*dt;let sampleTransmittanceVal=exp(-sampleOpticalDepth);let clampedExtinction=max(vec3f(.0000001),extinction);let SInt=(S-S*sampleTransmittanceVal)/clampedExtinction;radiance+=*transmittance*SInt;
#if COMPUTE_MULTI_SCATTERING
let MSInt=(scattering-scattering*sampleTransmittanceVal)/clampedExtinction;*multiScattering+=*transmittance*MSInt;
#endif
*transmittance*=sampleTransmittanceVal;}
#if USE_GROUND_ALBEDO
if (tMax==tBottom && tBottom>0.) {let planetPos=rayOriginGlobal+tBottom*rayDirection;let planetPosRadius=length(planetPos);let planetPosGeocentricNormal=planetPos/planetPosRadius;let nDotL=dot(directionToLightParam,planetPosGeocentricNormal);let lightTransmittance=sampleTransmittanceLut(transmittanceLut,planetPosRadius,nDotL).rgb;const diffuseBrdf=RECIPROCAL_PI;radiance+=lightTransmittance**transmittance*atmosphere.groundAlbedo*(nDotL*diffuseBrdf);}
#endif
radiance*=lightIntensityParam;return radiance;}
#endif
fn layerIdxToAerialPerspectiveLayer(layerIdx: f32)->f32 {var layer=(layerIdx+1.)/NumAerialPerspectiveLutLayers;layer*=layer; 
layer*=NumAerialPerspectiveLutLayers;return layer;}
fn toAerialPerspectiveDepth(layer: f32)->f32 {return layer*AerialPerspectiveLutKMPerSlice;}
fn toAerialPerspectiveLayer(distance: f32,aerialPerspectiveLutDistancePerSlice: f32)->f32 {return distance/aerialPerspectiveLutDistancePerSlice;}
fn applyAerialPerspectiveSaturation(aerialPerspective: vec4f)->vec4f {let previousRadiance=getLuminanceUnclamped(aerialPerspective.rgb);let mixed=mix(vec3f(previousRadiance),aerialPerspective.rgb,atmosphere.aerialPerspectiveSaturation);return vec4f(mixed,aerialPerspective.a);}
fn applyAerialPerspectiveIntensity(aerialPerspective: vec4f)->vec4f {var result=aerialPerspective;
#if APPLY_AERIAL_PERSPECTIVE_INTENSITY
if (atmosphere.aerialPerspectiveIntensity==0.) {result=vec4f(0.);} else {let previousAlpha=result.a;result=result/max(.00001,previousAlpha);result=result*pow(previousAlpha,1./atmosphere.aerialPerspectiveIntensity);}
#endif
return result;}
fn applyAerialPerspectiveRadianceBias(aerialPerspective: vec4f)->vec4f {var result=aerialPerspective;
#if APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS
let originalRadiance=dot(result.rgb,LuminanceEncodeApprox);let targetRadiance=originalRadiance+atmosphere.aerialPerspectiveRadianceBias;if (originalRadiance>0.) {result=result*max(0.,targetRadiance/originalRadiance);} else {result=max(vec4f(0.),vec4f(atmosphere.aerialPerspectiveRadianceBias));}
result.a=min(result.a,1.);
#endif
return result;}
fn sampleAerialPerspectiveLut(
screenUV: vec2f,
clampToLutRange: bool,
distanceFromCamera: f32,
numAerialPerspectiveLutLayers: f32,
aerialPerspectiveLutKMPerSlice: f32,
aerialPerspectiveLutRangeKM: f32,
aerialPerspective: ptr<function,vec4f>
)->bool {*aerialPerspective=vec4f(0.);
#if USE_AERIAL_PERSPECTIVE_LUT
if (distanceFromCamera>0. &&
(clampToLutRange || distanceFromCamera<aerialPerspectiveLutRangeKM) &&
atmosphere.clampedCameraRadius<=atmosphere.atmosphereRadius) {var layer=toAerialPerspectiveLayer(distanceFromCamera,aerialPerspectiveLutKMPerSlice);let normalizedLayer=sqrt(layer/numAerialPerspectiveLutLayers); 
layer=min(normalizedLayer*numAerialPerspectiveLutLayers,numAerialPerspectiveLutLayers);let weight=min(layer,1.);let layerIdx=max(0.,layer-1.);let floorLayerIdx=floor(layerIdx);let aerialPerspectiveLayer0=textureSampleLevel(aerialPerspectiveLut,aerialPerspectiveLutSampler,screenUV,i32(floorLayerIdx),0.);let aerialPerspectiveLayer1=textureSampleLevel(aerialPerspectiveLut,aerialPerspectiveLutSampler,screenUV,i32(floorLayerIdx+1.),0.);var interpolated=mix(aerialPerspectiveLayer0,aerialPerspectiveLayer1,layerIdx-floorLayerIdx);interpolated=vec4f(interpolated.rgb*atmosphere.atmosphereExposure,interpolated.a);interpolated=applyAerialPerspectiveSaturation(interpolated);interpolated=weight*applyAerialPerspectiveIntensity(interpolated);interpolated=applyAerialPerspectiveRadianceBias(interpolated);*aerialPerspective=interpolated;return true;}
#endif
return false;}
#if RENDER_TRANSMITTANCE
fn getTransmittanceParameters(uv: vec2f,radius: ptr<function,f32>,cosAngleLightToZenith: ptr<function,f32>,distanceToAtmosphereEdge: ptr<function,f32>) {let unit=uvToUnit(uv,TransmittanceLutDomainInUVSpace,TransmittanceLutHalfTexelSize);let distanceToHorizon=unit.y*atmosphere.horizonDistanceToAtmosphereEdge;let distanceToHorizonSquared=distanceToHorizon*distanceToHorizon;*radius=sqrtClamped(distanceToHorizonSquared+atmosphere.planetRadiusSquared);let minDistanceToAtmosphereEdge=atmosphere.atmosphereRadius-*radius;let maxDistanceToAtmosphereEdge=distanceToHorizon+atmosphere.horizonDistanceToAtmosphereEdge;*distanceToAtmosphereEdge=minDistanceToAtmosphereEdge+unit.x*(maxDistanceToAtmosphereEdge-minDistanceToAtmosphereEdge);let distanceToAtmosphereEdgeSquared=*distanceToAtmosphereEdge**distanceToAtmosphereEdge;*cosAngleLightToZenith=select(
(atmosphere.horizonDistanceToAtmosphereEdgeSquared-distanceToAtmosphereEdgeSquared-distanceToHorizonSquared)/(2.**radius**distanceToAtmosphereEdge),
1.,
*distanceToAtmosphereEdge<=0.
);*cosAngleLightToZenith=clamp(*cosAngleLightToZenith,-1.,1.);}
fn renderTransmittance(uv: vec2f)->vec4f {var radius: f32;var cosAngleLightToZenith: f32;var distanceToAtmosphereEdgeAlongAngle: f32;getTransmittanceParameters(uv,&radius,&cosAngleLightToZenith,&distanceToAtmosphereEdgeAlongAngle);let sinAngleLightToZenith=sqrtClamped(1.-cosAngleLightToZenith*cosAngleLightToZenith);let directionToLight=normalize(vec3f(0.,cosAngleLightToZenith,sinAngleLightToZenith));let transmittance=computeTransmittance(vec3f(0.,radius,0.),directionToLight,distanceToAtmosphereEdgeAlongAngle,atmosphere.transmittanceSampleCount);return vec4f(transmittance,avg(transmittance));}
#endif
#if RENDER_MULTI_SCATTERING
fn getSphereSample(azimuth: f32,inclination: f32,sinInclination: ptr<function,f32>)->vec3f {*sinInclination=sin(inclination);return vec3f(*sinInclination*sin(azimuth),cos(inclination),*sinInclination*cos(azimuth));}
fn renderMultiScattering(uv: vec2f,transmittanceLut: texture_2d<f32>)->vec4f {let MultiScatteringAzimuthIterationAngle=TWO_PI/atmosphere.multiScatteringAzimuthSampleCount;let MultiScatteringInclinationIterationAngle=PI/atmosphere.multiScatteringInclinationSampleCount;let MultiScatteringAngleStepProduct=MultiScatteringAzimuthIterationAngle*MultiScatteringInclinationIterationAngle;let unit=uvToUnit(uv,MultiScatteringLutDomainInUVSpace,MultiScatteringLutHalfTexelSize);let cosAngleLightToZenith=2.*unit.x-1.;let sinAngleLightToZenith=sqrtClamped(1.-cosAngleLightToZenith*cosAngleLightToZenith);let directionToLightLocal=normalize(vec3f(0.,cosAngleLightToZenith,sinAngleLightToZenith));let rayOriginRadius=atmosphere.planetRadius+max(unit.y,.001)*atmosphere.atmosphereThickness;let rayOrigin=vec3f(0.,rayOriginRadius,0.);var inscattered=vec3f(0.);var multiScatteringTotal=vec3f(0.);for (var i=.5; i<atmosphere.multiScatteringAzimuthSampleCount; i+=1.) {let azimuth=MultiScatteringAzimuthIterationAngle*i;for (var j=.5; j<atmosphere.multiScatteringInclinationSampleCount; j+=1.) {let inclination=MultiScatteringInclinationIterationAngle*j;var sinInclination: f32;let rayDirection=getSphereSample(azimuth,inclination,&sinInclination);var transmittanceVal: vec3f;var multiScatteringVal: vec3f;let radianceVal=integrateScatteredRadiance(
false,
1.,
transmittanceLut,
rayOrigin,
rayDirection,
directionToLightLocal,
100000000.,
atmosphere.multiScatteringLutSampleCount,
-1.,
&transmittanceVal,
&multiScatteringVal);let weight=RECIPROCAL_PI4*abs(sinInclination)*MultiScatteringAngleStepProduct;multiScatteringTotal+=multiScatteringVal*weight;inscattered+=radianceVal*weight;}}
let multiScatteringResult=inscattered/max(vec3f(.000001),vec3f(1.)-multiScatteringTotal);return vec4f(multiScatteringResult,1.);}
#endif
fn computeCosHorizonAngleFromZenith(radius: f32)->f32 {let sinAngleBetweenHorizonAndNadir=min(1.,atmosphere.planetRadius/radius);let cosHorizonAngleFromNadir=sqrt(1.-sinAngleBetweenHorizonAndNadir*sinAngleBetweenHorizonAndNadir);let cosHorizonAngleFromZenith=-cosHorizonAngleFromNadir;return cosHorizonAngleFromZenith;}
#if RENDER_SKY_VIEW
fn getSkyViewParametersFromUV(
radius: f32,
uv: vec2f,
cosAngleBetweenViewAndZenith: ptr<function,f32>,
cosAngleBetweenViewAndLightOnPlane: ptr<function,f32>
) {let unit=uvToUnit(uv,SkyViewLutDomainInUVSpace,SkyViewLutHalfTexelSize);let cosHorizonAngleFromZenith=computeCosHorizonAngleFromZenith(radius);if (unit.y<.5) {var coord=2.*unit.y; 
coord*=coord; 
*cosAngleBetweenViewAndZenith=mix(-1.,cosHorizonAngleFromZenith,coord); } else {var coord=2.*unit.y-1.; 
coord*=coord; 
*cosAngleBetweenViewAndZenith=mix(cosHorizonAngleFromZenith,1.,coord); }
*cosAngleBetweenViewAndLightOnPlane=1.-2.*unit.x;}
fn renderSkyView(uv: vec2f,transmittanceLut: texture_2d<f32>,multiScatteringLut: texture_2d<f32>)->vec4f {var cosAngleBetweenViewAndZenith: f32;var cosAngleBetweenViewAndLightOnPlane: f32;getSkyViewParametersFromUV(atmosphere.clampedCameraRadius,uv,&cosAngleBetweenViewAndZenith,&cosAngleBetweenViewAndLightOnPlane);let sinAngleBetweenViewAndZenith=sqrtClamped(1.-cosAngleBetweenViewAndZenith*cosAngleBetweenViewAndZenith);let sinAngleBetweenViewAndLightOnPlane=sqrtClamped(1.-cosAngleBetweenViewAndLightOnPlane*cosAngleBetweenViewAndLightOnPlane);let rayDirection =
vec3f(
sinAngleBetweenViewAndZenith*cosAngleBetweenViewAndLightOnPlane,
cosAngleBetweenViewAndZenith,
sinAngleBetweenViewAndZenith*sinAngleBetweenViewAndLightOnPlane);var intersectsAtmosphere=false;var cameraPositionGlobalClampedToTopOfAtmosphere=vec3f(0.);moveToTopAtmosphere(
vec3f(0.,atmosphere.clampedCameraRadius,0.),
atmosphere.clampedCameraRadius,
vec3f(0.,1.,0.),
rayDirection,
&intersectsAtmosphere,
&cameraPositionGlobalClampedToTopOfAtmosphere
);if (!intersectsAtmosphere) {return vec4f(0.);}
var transmittanceVal: vec3f;let radiance=integrateScatteredRadiance(
false,
atmosphere.atmosphereExposure*atmosphere.lightIntensity,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
atmosphere.directionToLightRelativeToCameraGeocentricNormal,
100000000.,
atmosphere.skyViewLutSampleCount,
-1.,
&transmittanceVal
);let transparency=1.-avg(transmittanceVal);return vec4f(radiance,transparency);}
#endif
#if RENDER_CAMERA_VOLUME
fn renderCameraVolume(
positionOnNearPlane: vec3f,
layerIdx: f32,
transmittanceLut: texture_2d<f32>,
multiScatteringLut: texture_2d<f32>
)->vec4f {var result=vec4f(0.);let rayDirection=normalize(positionOnNearPlane);let layer=layerIdxToAerialPerspectiveLayer(layerIdx);let tMax=toAerialPerspectiveDepth(layer);var tMaxMax=tMax;var cameraPositionGlobalClampedToTopOfAtmosphere=atmosphere.clampedCameraPositionGlobal;if (atmosphere.clampedCameraRadius>=atmosphere.atmosphereRadius) {var intersectsAtmosphere=false;moveToTopAtmosphere(
atmosphere.clampedCameraPositionGlobal,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
&intersectsAtmosphere,
&cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return result;}
let distanceToAtmosphere=distance(atmosphere.clampedCameraPositionGlobal,cameraPositionGlobalClampedToTopOfAtmosphere);if (tMaxMax<distanceToAtmosphere) {return result;}
tMaxMax=max(0.,tMaxMax-distanceToAtmosphere);}
let sampleCount=min(atmosphere.skyViewLutSampleCount,2.*layer+2.);var transmittance: vec3f;let radiance=integrateScatteredRadiance(
true,
atmosphere.lightIntensity,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
atmosphere.directionToLight,
tMaxMax,
sampleCount,
-1.,
&transmittance);let transparency=1.-avg(transmittance);result=vec4f(radiance,transparency);return result;}
#endif
`;A.IncludesShadersStoreWGSL[ms]||(A.IncludesShadersStoreWGSL[ms]=hs);var G={name:ms,shader:hs},gs=e({atmosphereUboDeclarationWGSL:()=>K});F();var _s=`atmosphereUboDeclaration`,ec=`struct Atmosphere {peakRayleighScattering: vec3<f32>,
planetRadius: f32,
peakMieScattering: vec3<f32>,
atmosphereThickness: f32,
peakMieAbsorption: vec3<f32>,
planetRadiusSquared: f32,
peakMieExtinction: vec3<f32>,
atmosphereRadius: f32,
peakOzoneAbsorption: vec3<f32>,
atmosphereRadiusSquared: f32,
horizonDistanceToAtmosphereEdge: f32,
horizonDistanceToAtmosphereEdgeSquared: f32,
planetRadiusWithOffset: f32,
planetRadiusOffset: f32,
atmosphereExposure: f32,
aerialPerspectiveRadianceBias: f32,
inverseAtmosphereThickness: f32,
aerialPerspectiveTransmittanceScale: f32,
inverseViewProjectionWithoutTranslation: mat4x4<f32>,
directionToLight: vec3<f32>,
multiScatteringIntensity: f32,
directionToLightRelativeToCameraGeocentricNormal: vec3<f32>,
cameraRadius: f32,
lightRadianceAtCamera: vec3<f32>,
diffuseSkyIrradianceDesaturationFactor: f32,
groundAlbedo: vec3<f32>,
aerialPerspectiveSaturation: f32,
minMultiScattering: vec3<f32>,
diffuseSkyIrradianceIntensity: f32,
cameraPositionGlobal: vec3<f32>,
lightIntensity: f32,
clampedCameraPositionGlobal: vec3<f32>,
aerialPerspectiveIntensity: f32,
cameraGeocentricNormal: vec3<f32>,
clampedCameraRadius: f32,
cameraForward: vec3<f32>,
clampedCameraHeight: f32,
cameraPosition: vec3<f32>,
cosCameraHorizonAngleFromZenith: f32,
viewport: vec4<f32>,
additionalDiffuseSkyIrradiance: vec3<f32>,
cameraHeight: f32,
cameraNearPlane: f32,
originHeight: f32,
sinCameraAtmosphereHorizonAngleFromNadir: f32,
transmittanceSampleCount: f32,
skyViewLutSampleCount: f32,
multiScatteringLutSampleCount: f32,
multiScatteringAzimuthSampleCount: f32,
multiScatteringInclinationSampleCount: f32,
diffuseSkyIrradianceLutSampleCount: f32};var<uniform> atmosphere : Atmosphere;
`;A.IncludesShadersStoreWGSL[_s]||(A.IncludesShadersStoreWGSL[_s]=ec);var K={name:_s,shader:ec},tc=e({aerialPerspectivePixelShaderWGSL:()=>ac});F(),M();var nc=`aerialPerspectivePixelShader`,rc=`#define RENDER_CAMERA_VOLUME
#include<atmosphereUboDeclaration>
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#include<helperFunctions>
#include<atmosphereFunctions>
varying positionOnNearPlane: vec3f;uniform layerIdx: f32;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderCameraVolume(
input.positionOnNearPlane,
uniforms.layerIdx,
transmittanceLut,
multiScatteringLut
);}
`;A.ShadersStoreWGSL[nc]||(A.ShadersStoreWGSL[nc]=rc);var ic=[K,P,R,G];for(let e of ic)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var ac={name:nc,shader:rc};F();var ar=`depthFunctions`,sc=`fn isAtOrBeyondFarPlane(depth: f32)->bool {
#if USE_REVERSE_DEPTHBUFFER
return depth<=0.;
#else
return depth>=1.;
#endif
}
fn reconstructDistanceFromCameraPlane(depth: f32,cameraNearPlane: f32)->f32 {
#if USE_REVERSE_DEPTHBUFFER
return cameraNearPlane/depth;
#else
return cameraNearPlane/(1.-depth);
#endif
}
fn sampleDistanceFromCameraPlane(depthTex: texture_2d<f32>,depthSampler: sampler,uv: vec2f,cameraNearPlane: f32)->f32 {let depth=textureSampleLevel(depthTex,depthSampler,uv,0.).r;if (isAtOrBeyondFarPlane(depth)) {return 0.;}
return reconstructDistanceFromCameraPlane(depth,cameraNearPlane);}
fn reconstructDistanceFromCamera(depth: f32,cameraRayDirection: vec3f,cameraForward: vec3f,cameraNearPlane: f32)->f32 {let distanceFromCameraPlane=reconstructDistanceFromCameraPlane(depth,cameraNearPlane);return distanceFromCameraPlane/max(.00001,dot(cameraForward,cameraRayDirection));}
fn reconstructDistanceFromCameraWithTexture(
depthTex: texture_2d<f32>,
depthSampler: sampler,
uv: vec2f,
cameraRayDirection: vec3f,
cameraForward: vec3f,
cameraNearPlane: f32)->f32 {let depth=textureSampleLevel(depthTex,depthSampler,uv,0.).r;if (isAtOrBeyondFarPlane(depth)) {return 0.;}
return reconstructDistanceFromCamera(depth,cameraRayDirection,cameraForward,cameraNearPlane);}
`;A.IncludesShadersStoreWGSL[ar]||(A.IncludesShadersStoreWGSL[ar]=sc);var cc={name:ar,shader:sc},lc=e({compositeAerialPerspectivePixelShaderWGSL:()=>pc});F(),z(),M();var uc=`compositeAerialPerspectivePixelShader`,dc=`#include<atmosphereUboDeclaration>
#if USE_AERIAL_PERSPECTIVE_LUT
var aerialPerspectiveLutSampler: sampler;var aerialPerspectiveLut: texture_2d_array<f32>;
#endif
var depthTextureSampler: sampler;var depthTexture: texture_2d<f32>;var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#include<helperFunctions>
#include<depthFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;varying positionOnNearPlane: vec3f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(0.);let depth=textureSampleLevel(depthTexture,depthTextureSampler,input.vUV,0.).r;if (isAtOrBeyondFarPlane(depth)) {discard;}
let rayDirection=normalize(input.positionOnNearPlane);let distanceFromCamera =
reconstructDistanceFromCamera(
depth,
rayDirection,
atmosphere.cameraForward,
atmosphere.cameraNearPlane);let distanceToSurface=distanceFromCamera/1000.;var aerialPerspective=vec4f(0.);if (sampleAerialPerspectiveLut(
input.vUV,
false,
distanceToSurface,
NumAerialPerspectiveLutLayers,
AerialPerspectiveLutKMPerSlice,
AerialPerspectiveLutRangeKM,
&aerialPerspective)) {
#ifndef APPLY_TRANSMITTANCE_BLENDING
aerialPerspective=vec4f(aerialPerspective.rgb,0.);
#endif
fragmentOutputs.color=aerialPerspective;} else {var intersectsAtmosphere=false;var cameraPositionGlobalClampedToTopOfAtmosphere=vec3f(0.);moveToTopAtmosphere(
atmosphere.clampedCameraPositionGlobal,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
&intersectsAtmosphere,
&cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {fragmentOutputs.color=vec4f(0.);return fragmentOutputs;}
let isAerialPerspectiveLut=atmosphere.clampedCameraRadius<atmosphere.atmosphereRadius;var transmittance: vec3f;let radiance=integrateScatteredRadiance(
isAerialPerspectiveLut,
atmosphere.atmosphereExposure*atmosphere.lightIntensity,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
atmosphere.directionToLight,
100000000.,
atmosphere.skyViewLutSampleCount,
distanceToSurface,
&transmittance);let transparency=1.-avg(transmittance);fragmentOutputs.color =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(vec4f(radiance,transparency))));
#ifndef APPLY_TRANSMITTANCE_BLENDING
fragmentOutputs.color=vec4f(fragmentOutputs.color.rgb,0.);
#endif
}
#if OUTPUT_TO_SRGB
fragmentOutputs.color=toGammaSpace(fragmentOutputs.color);
#endif
}
`;A.ShadersStoreWGSL[uc]||(A.ShadersStoreWGSL[uc]=dc);var fc=[K,P,cc,R,G];for(let e of fc)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var pc={name:uc,shader:dc},er=e({compositeGlobeAtmospherePixelShaderWGSL:()=>cn});F(),z(),M();var hc=`compositeGlobeAtmospherePixelShader`,gc=`#define SAMPLE_SKY_VIEW_LUT
#if USE_SKY_VIEW_LUT
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#endif
#include<atmosphereUboDeclaration>
#if HAS_DEPTH_TEXTURE
var depthTextureSampler: sampler;var depthTexture: texture_2d<f32>;
#endif
#if USE_SKY_VIEW_LUT
var skyViewLutSampler: sampler;var skyViewLut: texture_2d<f32>;
#else
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#endif
#include<helperFunctions>
#include<depthFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;varying positionOnNearPlane: vec3f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(0.);
#if HAS_DEPTH_TEXTURE
let depth=textureSampleLevel(depthTexture,depthTextureSampler,input.vUV,0.).r;
#endif
let rayDirection=normalize(input.positionOnNearPlane);
#if USE_SKY_VIEW_LUT
var cosAngleBetweenViewAndZenith: f32;var isRayIntersectingGround: bool;var skyColor=sampleSkyViewLut(
skyViewLut,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
atmosphere.directionToLight,
atmosphere.cosCameraHorizonAngleFromZenith,
&cosAngleBetweenViewAndZenith,
&isRayIntersectingGround);fragmentOutputs.color=skyColor;if (isRayIntersectingGround) {fragmentOutputs.color =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(fragmentOutputs.color)));
#if HAS_DEPTH_TEXTURE
fragmentOutputs.color=vec4f(fragmentOutputs.color.rgb,select(fragmentOutputs.color.a,1.,isAtOrBeyondFarPlane(depth)));
#endif
}
#else
var intersectsAtmosphere=false;var cameraPositionGlobalClampedToTopOfAtmosphere=vec3f(0.);moveToTopAtmosphere(
atmosphere.clampedCameraPositionGlobal,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
&intersectsAtmosphere,
&cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return fragmentOutputs;}
#if HAS_DEPTH_TEXTURE
let isBackground=isAtOrBeyondFarPlane(depth);var distanceToSurface=0.;if (!isBackground) {distanceToSurface =
reconstructDistanceFromCamera(
depth,
rayDirection,
atmosphere.cameraForward,
atmosphere.cameraNearPlane)/1000.;}
#else
let isBackground=false;let distanceToSurface=0.;
#endif
var transmittance: vec3f;let radiance=integrateScatteredRadiance(
false,
atmosphere.atmosphereExposure*atmosphere.lightIntensity,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
atmosphere.directionToLight,
100000000.,
atmosphere.skyViewLutSampleCount,
distanceToSurface,
&transmittance);let transparency=1.-avg(transmittance);fragmentOutputs.color=vec4f(radiance,transparency);if (isBackground || distanceToSurface>0.) {fragmentOutputs.color =
applyAerialPerspectiveRadianceBias(
applyAerialPerspectiveIntensity(
applyAerialPerspectiveSaturation(fragmentOutputs.color)));
#if HAS_DEPTH_TEXTURE
fragmentOutputs.color=vec4f(fragmentOutputs.color.rgb,select(fragmentOutputs.color.a,1.,isAtOrBeyondFarPlane(depth)));
#endif
}
#endif
#if OUTPUT_TO_SRGB
fragmentOutputs.color=toGammaSpace(fragmentOutputs.color);
#endif
}
`;A.ShadersStoreWGSL[hc]||(A.ShadersStoreWGSL[hc]=gc);var gt=[K,P,cc,R,G];for(let e of gt)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var cn={name:hc,shader:gc},mr=e({compositeSkyPixelShaderWGSL:()=>al});F(),z(),M();var rr=`compositeSkyPixelShader`,ur=`#define SAMPLE_SKY_VIEW_LUT
#if USE_SKY_VIEW_LUT
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#endif
#include<atmosphereUboDeclaration>
#if USE_SKY_VIEW_LUT
var skyViewLutSampler: sampler;var skyViewLut: texture_2d<f32>;
#else
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#endif
#include<helperFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;varying positionOnNearPlane: vec3f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(0.);let rayDirection=normalize(input.positionOnNearPlane);
#if USE_SKY_VIEW_LUT
var cosAngleBetweenViewAndZenith: f32;var isRayIntersectingGround: bool;var skyColor=sampleSkyViewLut(
skyViewLut,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
atmosphere.directionToLight,
atmosphere.cosCameraHorizonAngleFromZenith,
&cosAngleBetweenViewAndZenith,
&isRayIntersectingGround);
#ifndef APPLY_TRANSMITTANCE_BLENDING
skyColor=vec4f(skyColor.rgb,0.);
#endif
fragmentOutputs.color=skyColor;fragmentOutputs.color=vec4f(fragmentOutputs.color.rgb,select(fragmentOutputs.color.a,1.,isRayIntersectingGround));
#else
var intersectsAtmosphere=false;var cameraPositionGlobalClampedToTopOfAtmosphere=vec3f(0.);moveToTopAtmosphere(
atmosphere.clampedCameraPositionGlobal,
atmosphere.clampedCameraRadius,
atmosphere.cameraGeocentricNormal,
rayDirection,
&intersectsAtmosphere,
&cameraPositionGlobalClampedToTopOfAtmosphere);if (!intersectsAtmosphere) {return fragmentOutputs;}
var transmittance: vec3f;let radiance=integrateScatteredRadiance(
false,
atmosphere.atmosphereExposure*atmosphere.lightIntensity,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
cameraPositionGlobalClampedToTopOfAtmosphere,
rayDirection,
atmosphere.directionToLight,
100000000.,
atmosphere.skyViewLutSampleCount,
-1.,
&transmittance);
#if APPLY_TRANSMITTANCE_BLENDING
let transparency=1.-avg(transmittance);
#else
let transparency=0.;
#endif
fragmentOutputs.color=vec4f(radiance,transparency);
#endif
#if OUTPUT_TO_SRGB
fragmentOutputs.color=toGammaSpace(fragmentOutputs.color);
#endif
}
`;A.ShadersStoreWGSL[rr]||(A.ShadersStoreWGSL[rr]=ur);var ln=[K,P,R,G];for(let e of ln)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var al={name:rr,shader:ur},ol=e({diffuseSkyIrradiancePixelShaderWGSL:()=>ul});F(),z(),M(),ri(),r(),oi();var sl=`diffuseSkyIrradiancePixelShader`,cl=`#include<atmosphereUboDeclaration>
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#include<helperFunctions>
#include<atmosphereFunctions>
fn integrateForIrradiance(directionToLightParam: vec3f,rayDirection: vec3f,rayOrigin: vec3f)->vec3f {var transmittance: vec3f;let radiance=integrateScatteredRadiance(
false,
1.,
transmittanceLut,
multiScatteringLut,
atmosphere.multiScatteringIntensity,
rayOrigin,
rayDirection.xzy,
directionToLightParam.xzy,
100000000.,
atmosphere.diffuseSkyIrradianceLutSampleCount,
-1.,
&transmittance);return radiance;}
#include<importanceSampling>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
varying vUV: vec2f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {let unit=uvToUnit(input.vUV,DiffuseSkyIrradianceLutDomainInUVSpace,DiffuseSkyIrradianceLutHalfTexelSize);let cosLightInclination=2.*unit.x-1.;let sinLightInclination=sqrtClamped(1.-cosLightInclination*cosLightInclination);let directionToLight=normalize(vec3f(0.,cosLightInclination,sinLightInclination));let radius=max(atmosphere.planetRadiusWithOffset,unit.y*atmosphere.atmosphereThickness+atmosphere.planetRadius);let swappedDirectionToLight=vec3f(directionToLight.x,directionToLight.z,directionToLight.y); 
var irradianceResult=PI*irradiance(
swappedDirectionToLight,
vec2f(radius,0.),
1.,
vec3f(1.),
vec3f(1.));let averageIrradiance=getLuminanceUnclamped(irradianceResult);let newIrradiance=mix(irradianceResult,vec3f(averageIrradiance),atmosphere.diffuseSkyIrradianceDesaturationFactor);let newIrradianceScale=getLuminanceUnclamped(newIrradiance);let rescaling=averageIrradiance/max(0.000001,newIrradianceScale);irradianceResult=newIrradiance*rescaling;fragmentOutputs.color=vec4f(irradianceResult,1.);}
`;A.ShadersStoreWGSL[sl]||(A.ShadersStoreWGSL[sl]=cl);var ll=[K,P,R,G,ir,mn,ei];for(let e of ll)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var ul={name:sl,shader:cl},q=e({fullscreenTriangleVertexShaderWGSL:()=>ml});F();var dl=`fullscreenTriangleVertexShader`,fl=`#include<atmosphereUboDeclaration>
#if POSITION_VEC2
attribute position: vec2f;
#else
attribute position: vec3f;
#endif
uniform depth: f32;varying vUV: vec2f;
#if COMPUTE_WORLD_RAY
varying positionOnNearPlane: vec3f;
#endif
#if COMPUTE_WORLD_RAY
#if USE_REVERSE_DEPTHBUFFER
const nearPlaneNDC: f32=1.0;
#elif IS_NDC_HALF_ZRANGE
const nearPlaneNDC: f32=0.0;
#else
const nearPlaneNDC: f32=-1.0;
#endif
#endif
@vertex
fn main(input: VertexInputs)->FragmentInputs {vertexOutputs.position=vec4f(input.position.xy,uniforms.depth,1.0);vertexOutputs.vUV=input.position.xy*vec2f(0.5,0.5)+vec2f(0.5,0.5);
#if COMPUTE_WORLD_RAY
vertexOutputs.positionOnNearPlane=(atmosphere.inverseViewProjectionWithoutTranslation*vec4f(input.position.xy,nearPlaneNDC,1.0)).xyz;
#endif
}
`;A.ShadersStoreWGSL[dl]||(A.ShadersStoreWGSL[dl]=fl);var pl=[K];for(let e of pl)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var ml={name:dl,shader:fl},hl=e({multiScatteringPixelShaderWGSL:()=>tu});F(),z(),M();var gl=`multiScatteringPixelShader`,_l=`#define RENDER_MULTI_SCATTERING
#define COMPUTE_MULTI_SCATTERING
#include<atmosphereUboDeclaration>
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderMultiScattering(input.vUV,transmittanceLut);}
`;A.ShadersStoreWGSL[gl]||(A.ShadersStoreWGSL[gl]=_l);var eu=[K,P,R,G];for(let e of eu)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var tu={name:gl,shader:_l},nu=e({skyViewPixelShaderWGSL:()=>ou});F(),z(),M();var ru=`skyViewPixelShader`,iu=`#define RENDER_SKY_VIEW
#include<atmosphereUboDeclaration>
var transmittanceLutSampler: sampler;var transmittanceLut: texture_2d<f32>;var multiScatteringLutSampler: sampler;var multiScatteringLut: texture_2d<f32>;
#include<helperFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderSkyView(input.vUV,transmittanceLut,multiScatteringLut);}
`;A.ShadersStoreWGSL[ru]||(A.ShadersStoreWGSL[ru]=iu);var au=[K,P,R,G];for(let e of au)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var ou={name:ru,shader:iu},su=e({transmittancePixelShaderWGSL:()=>du});F(),z(),M();var an=`transmittancePixelShader`,lu=`#define RENDER_TRANSMITTANCE
#define EXCLUDE_RAY_MARCHING_FUNCTIONS
#include<atmosphereUboDeclaration>
#include<helperFunctions>
#include<atmosphereFunctions>
varying vUV: vec2f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=renderTransmittance(input.vUV);}
`;A.ShadersStoreWGSL[an]||(A.ShadersStoreWGSL[an]=lu);var uu=[K,P,R,G];for(let e of uu)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);var du={name:an,shader:lu};F();var fu=`originOffsetKm`,pu=`inverseViewportSize`,mu=[{name:fu,size:3,type:`vec3`},{name:`_atmoPbrPadding1`,size:1,type:`float`},{name:pu,size:2,type:`vec2`}],dn=`AtmospherePBRMaterialPlugin`,un=600,_u={x:0,y:0,z:0},on=5e3,pr=[`atmosphereFunctions`,`atmosphereUboDeclaration`,`atmosphereFragmentDeclaration`],tr=[`atmosphereFunctions`,`atmosphereUboDeclaration`],lr={loaded:!1,loadPromise:null,nextRetryTime:0},id={loaded:!1,loadPromise:null,nextRetryTime:0};function ad(e){return e===1?id:lr}function od(e){let t=A.GetIncludesShadersStore(e),n=e===1?tr:pr;for(let e of n)if(t[e]===void 0)return!1;return!0}async function sd(e){e===1?await Promise.all([d(()=>Promise.resolve().then(()=>ps),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>gs),void 0,import.meta.url)]):await Promise.all([d(()=>Promise.resolve().then(()=>pi),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>gi),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ui),void 0,import.meta.url)])}async function cd(e){let t=ad(e);if(t.loaded||od(e))t.loaded=!0;else{t.loadPromise||=sd(e);try{await t.loadPromise,t.loaded=!0}catch(e){throw t.loadPromise=null,e}}}var ld=class extends p{constructor(e,t,n=!1){super(e,dn,un,{USE_CUSTOM_REFLECTION:!1,CUSTOM_FRAGMENT_BEFORE_FOG:n,USE_AERIAL_PERSPECTIVE_LUT:n&&t.isAerialPerspectiveLutEnabled,APPLY_AERIAL_PERSPECTIVE_INTENSITY:n&&t.aerialPerspectiveIntensity!==1,APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS:n&&t.aerialPerspectiveRadianceBias!==0,SAMPLE_TRANSMITTANCE_LUT:!0,EXCLUDE_RAY_MARCHING_FUNCTIONS:!0},!1,!0,!0),this._atmosphere=t,this._isAerialPerspectiveEnabled=n,this.doNotSerialize=!0,this._pluginManager._addPlugin(this),this._ensureShaderIncludesLoaded()}isCompatible(){return!0}getUniformBuffersNames(e){let t=this._atmosphere.uniformBuffer;if(t.useUbo){let n=this._material.shaderLanguage===1?`atmosphere`:t.name;e.push(n)}}getUniforms(){return(e=>({ubo:mu,fragment:`uniform vec2 ${pu};
uniform vec3 ${fu};
`,externalUniforms:e.uniformBuffer.getUniformNames()}))(this._atmosphere)}isReadyForSubMesh(){if(!this._ensureShaderIncludesLoaded())return!1;let e=this._atmosphere;return!(!e.transmittanceLut?.hasLutData||e.diffuseSkyIrradianceLut&&!e.diffuseSkyIrradianceLut.hasLutData||this._isAerialPerspectiveEnabled&&e.isAerialPerspectiveLutEnabled&&!e.aerialPerspectiveLutRenderTarget?.isReady())}_ensureShaderIncludesLoaded(){let e=this._material.shaderLanguage,t=ad(e);return t.loaded||od(e)?(t.loaded=!0,!0):(!t.loadPromise&&Date.now()>=t.nextRetryTime&&this._tryLoadShaderIncludesAsync(e,t),!1)}async _tryLoadShaderIncludesAsync(e,t){try{await cd(e)}catch(e){B.Error(`AtmospherePBRMaterialPlugin: Failed to load atmosphere shader includes; the atmosphere material will not render until they load. Retrying in ${on/1e3}s. ${e}`),t.nextRetryTime=Date.now()+on}}static async PreloadShaderIncludesAsync(e=0){await cd(e)}getActiveTextures(e){let t=this._atmosphere;if(this._isAerialPerspectiveEnabled&&t.isAerialPerspectiveLutEnabled){let n=t.aerialPerspectiveLutRenderTarget;n&&e.push(n)}let n=t.transmittanceLut?.renderTarget??null;n&&e.push(n)}bindForSubMesh(e){let t=this._atmosphere,n=t.scene,r=n.getEngine(),i=e.currentEffect;i&&this._atmosphere.bindUniformBufferToEffect(i),e.updateVector3(fu,n.floatingOriginMode?re(n.floatingOriginOffset,.001,_u):_(0,t.physicalProperties.planetRadius,0,_u));let a=r.getRenderWidth(),o=r.getRenderHeight();if(e.updateFloat2(pu,1/a,1/o),this._isAerialPerspectiveEnabled&&t.isAerialPerspectiveLutEnabled){let n=t.aerialPerspectiveLutRenderTarget;e.setTexture(`aerialPerspectiveLut`,n)}let s=t.transmittanceLut?.renderTarget??null;e.setTexture(`transmittanceLut`,s)}prepareDefines(e){let t=e.USE_CUSTOM_REFLECTION,n=e.USE_AERIAL_PERSPECTIVE_LUT,r=e.APPLY_AERIAL_PERSPECTIVE_INTENSITY,i=e.APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS;e.USE_CUSTOM_REFLECTION=this._atmosphere.diffuseSkyIrradianceLut!==null&&!!e.USEIRRADIANCEMAP,e.USE_AERIAL_PERSPECTIVE_LUT=this._isAerialPerspectiveEnabled&&this._atmosphere.isAerialPerspectiveLutEnabled,e.APPLY_AERIAL_PERSPECTIVE_INTENSITY=this._isAerialPerspectiveEnabled&&this._atmosphere.aerialPerspectiveIntensity!==1,e.APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS=this._isAerialPerspectiveEnabled&&this._atmosphere.aerialPerspectiveRadianceBias!==0,(t!==e.USE_CUSTOM_REFLECTION||n!==e.USE_AERIAL_PERSPECTIVE_LUT||r!==e.APPLY_AERIAL_PERSPECTIVE_INTENSITY||i!==e.APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS)&&e.markAllAsDirty()}getSamplers(e){e.push(`transmittanceLut`),this._isAerialPerspectiveEnabled&&this._atmosphere.isAerialPerspectiveLutEnabled&&e.push(`aerialPerspectiveLut`)}getCustomCode(e,t){if(e!==`fragment`)return null;let n=this._atmosphere.scene.getEngine().supportsUniformBuffers?`-light0.vLightData.xyz`:`-vLightData0.xyz`,r=t===1||this._atmosphere.uniformBuffer.useUbo?`#include<atmosphereUboDeclaration>`:`#include<atmosphereFragmentDeclaration>`;return t===0?{CUSTOM_FRAGMENT_DEFINITIONS:this._isAerialPerspectiveEnabled&&this._atmosphere.isAerialPerspectiveLutEnabled?`uniform sampler2D transmittanceLut;\r
precision highp sampler2DArray;\r
uniform sampler2DArray aerialPerspectiveLut;\r
${r}\r
#include<atmosphereFunctions>`:`uniform sampler2D transmittanceLut;\r
${r}\r
#include<atmosphereFunctions>`,CUSTOM_LIGHT0_COLOR:`
            {
                vec3 positionGlobal = 0.001 * vPositionW + ${fu};
                float positionRadius = length(positionGlobal);
                vec3 geocentricNormal = positionGlobal / positionRadius;
                vec3 directionToLight = ${n};
                float cosAngleLightToZenith = dot(directionToLight, geocentricNormal);
                diffuse0 = lightIntensity * sampleTransmittanceLut(transmittanceLut, positionRadius, cosAngleLightToZenith);
            }
`,CUSTOM_REFLECTION:`
            {
                vec3 positionGlobal =  0.001 * vPositionW + ${fu};
                float positionRadius = length(positionGlobal);
                vec3 geocentricNormal = positionGlobal / positionRadius;

                vec3 directionToLight = ${n};
                float cosAngleLightToZenith = dot(directionToLight, geocentricNormal);

                vec2 uv = vec2(0.5 + 0.5 * cosAngleLightToZenith, (positionRadius - planetRadius) / atmosphereThickness);
                float irradianceScaleT = 0.5 * dot(normalW, geocentricNormal) + 0.5;
                float irradianceScale = ((-0.6652 * irradianceScaleT) + 1.5927) * irradianceScaleT + 0.1023;
                vec3 environmentIrradiance = lightIntensity * sampleReflection(irradianceSampler, uv).rgb;

                // Add a contribution here to estimate indirect lighting.
                const float r = 0.2;
                float indirect = getLuminanceUnclamped(environmentIrradiance) / max(0.00001, 1. - r);
                environmentIrradiance *= irradianceScale;
                environmentIrradiance += indirect;

                environmentIrradiance += additionalDiffuseSkyIrradiance;

                const float diffuseBrdf = 1. / PI;
                environmentIrradiance *= diffuseBrdf * diffuseSkyIrradianceIntensity;

                reflectionOut.environmentIrradiance = environmentIrradiance;
                reflectionOut.environmentRadiance.rgb = reflectionOut.environmentIrradiance;
            }
`,CUSTOM_FRAGMENT_BEFORE_FOG:`
            #if USE_AERIAL_PERSPECTIVE_LUT
            {
                float distanceFromCameraKm = 0.001 * distance(vEyePosition.xyz, vPositionW);
                vec4 aerialPerspective = vec4(0.);
                if (sampleAerialPerspectiveLut(
                        gl_FragCoord.xy * ${pu},
                        true,
                        distanceFromCameraKm,
                        NumAerialPerspectiveLutLayers,
                        AerialPerspectiveLutKMPerSlice,
                        AerialPerspectiveLutRangeKM,
                        aerialPerspective)) {
                    finalColor = aerialPerspective + (1. - aerialPerspective.a) * finalColor;
                }
            }
            #endif
`}:{CUSTOM_FRAGMENT_DEFINITIONS:this._isAerialPerspectiveEnabled&&this._atmosphere.isAerialPerspectiveLutEnabled?`var transmittanceLutSampler: sampler;\r
var transmittanceLut: texture_2d<f32>;\r
var aerialPerspectiveLutSampler: sampler;\r
var aerialPerspectiveLut: texture_2d_array<f32>;\r
${r}\r
#include<atmosphereFunctions>`:`var transmittanceLutSampler: sampler;\r
var transmittanceLut: texture_2d<f32>;\r
${r}\r
#include<atmosphereFunctions>`,CUSTOM_LIGHT0_COLOR:`
            {
                var positionGlobal = 0.001 * fragmentInputs.vPositionW + uniforms.${fu};
                var positionRadius = length(positionGlobal);
                var geocentricNormal = positionGlobal / positionRadius;
                var directionToLight = ${n};
                var cosAngleLightToZenith = dot(directionToLight, geocentricNormal);
                diffuse0 = atmosphere.lightIntensity * sampleTransmittanceLut(transmittanceLut, positionRadius, cosAngleLightToZenith);
            }
`,CUSTOM_REFLECTION:`
            {
                var positionGlobal =  0.001 * fragmentInputs.vPositionW + uniforms.${fu};
                var positionRadius = length(positionGlobal);
                var geocentricNormal = positionGlobal / positionRadius;

                var directionToLight = ${n};
                var cosAngleLightToZenith = dot(directionToLight, geocentricNormal);

                var uv = vec2f(0.5 + 0.5 * cosAngleLightToZenith, (positionRadius - atmosphere.planetRadius) / atmosphere.atmosphereThickness);
                var irradianceScaleT = 0.5 * dot(normalW, geocentricNormal) + 0.5;
                var irradianceScale = ((-0.6652 * irradianceScaleT) + 1.5927) * irradianceScaleT + 0.1023;
                var environmentIrradiance = atmosphere.lightIntensity * textureSample(irradianceSampler, irradianceSamplerSampler, uv).rgb;

                // Add a contribution here to estimate indirect lighting.
                const r = 0.2;
                var indirect = getLuminanceUnclamped(environmentIrradiance) / max(0.00001, 1.0 - r);
                environmentIrradiance *= irradianceScale;
                environmentIrradiance += indirect;

                environmentIrradiance += atmosphere.additionalDiffuseSkyIrradiance;

                const diffuseBrdf = 1.0 / PI;
                environmentIrradiance *= diffuseBrdf * atmosphere.diffuseSkyIrradianceIntensity;

                reflectionOut.environmentIrradiance = environmentIrradiance;
                reflectionOut.environmentRadiance = vec4f(reflectionOut.environmentIrradiance, reflectionOut.environmentRadiance.a);
            }
`,CUSTOM_FRAGMENT_BEFORE_FOG:`
            #if USE_AERIAL_PERSPECTIVE_LUT
            {
                var distanceFromCameraKm = 0.001 * distance(scene.vEyePosition.xyz, fragmentInputs.vPositionW);
                var aerialPerspective = vec4f(0.);
                if (sampleAerialPerspectiveLut(
                        fragmentInputs.position.xy * uniforms.${pu},
                        true,
                        distanceFromCameraKm,
                        NumAerialPerspectiveLutLayers,
                        AerialPerspectiveLutKMPerSlice,
                        AerialPerspectiveLutRangeKM,
                        &aerialPerspective)) {
                    finalColor = aerialPerspective + (1. - aerialPerspective.a) * finalColor;
                }
            }
            #endif
`}}};v();var ud=new ai(E.Zero(),E.Zero()),dd=class{constructor(){this._inverseViewProjectionMatrixWithoutTranslation=w.Identity(),this._directionToLightRelativeToCameraGeocentricNormal=E.Up(),this._cosAngleLightToZenith=0,this._cameraRadius=0,this._clampedCameraRadius=0,this._cameraHeight=0,this._clampedCameraHeight=0,this._cameraPositionGlobal=new E,this._clampedCameraPositionGlobal=new E,this._cosCameraHorizonAngleFromZenith=0,this._sinCameraAtmosphereHorizonAngleFromNadir=0,this._cameraGeocentricNormal=E.Up(),this._cameraForward=E.Down(),this._cameraNearPlane=0,this._cameraPosition=new E,this._viewport=new ot,this._lastViewMatrix=w.Identity(),this._lastProjectionMatrix=w.Identity(),this._inverseViewMatrixWithoutTranslation=w.Identity(),this._inverseProjectionMatrix=w.Identity()}get inverseViewProjectionMatrixWithoutTranslation(){return this._inverseViewProjectionMatrixWithoutTranslation}get directionToLightRelativeToCameraGeocentricNormal(){return this._directionToLightRelativeToCameraGeocentricNormal}get cosAngleLightToZenith(){return this._cosAngleLightToZenith}get cameraRadius(){return this._cameraRadius}get clampedCameraRadius(){return this._clampedCameraRadius}get cameraHeight(){return this._cameraHeight}get clampedCameraHeight(){return this._clampedCameraHeight}get cameraPositionGlobal(){return this._cameraPositionGlobal}get clampedCameraPositionGlobal(){return this._clampedCameraPositionGlobal}get cosCameraHorizonAngleFromZenith(){return this._cosCameraHorizonAngleFromZenith}get sinCameraAtmosphereHorizonAngleFromNadir(){return this._sinCameraAtmosphereHorizonAngleFromNadir}get cameraGeocentricNormal(){return this._cameraGeocentricNormal}get cameraForward(){return this._cameraForward}get cameraNearPlane(){return this._cameraNearPlane}get cameraPosition(){return this._cameraPosition}get viewport(){return this._viewport}update(e,t,n,r,i,a){this._cameraNearPlane=e.minZ,this._cameraForward.copyFrom(e.getForwardRayToRef(ud,1).direction);let o=e.getScene(),s=o.getEngine();this._viewport.copyFromFloats(0,0,s.getRenderWidth(),s.getRenderHeight());let c=e.getViewMatrix(),l=e.getProjectionMatrix(),u=this._lastViewMatrix,d=this._lastProjectionMatrix;u.equals(c)&&d.equals(l)||(u.copyFrom(c),u.setTranslation(E.ZeroReadOnly),u.invertToRef(this._inverseViewMatrixWithoutTranslation),d.copyFrom(l),d.invertToRef(this._inverseProjectionMatrix),this._inverseProjectionMatrix.multiplyToRef(this._inverseViewMatrixWithoutTranslation,this._inverseViewProjectionMatrixWithoutTranslation));let f=this._cameraPosition.copyFrom(e.globalPosition).scaleToRef(.001,this._cameraPositionGlobal);o.floatingOriginMode?(f.normalizeToRef(this._cameraGeocentricNormal),this._cameraGeocentricNormal.scaleAndAddToRef(a,f)):(f.y+=t+a,f.normalizeToRef(this._cameraGeocentricNormal)),this._cameraRadius=f.length(),this._cameraHeight=this._cameraRadius-t,this._clampedCameraRadius=this._cameraRadius,this._clampedCameraRadius<n?(this._clampedCameraRadius=n,this._cameraGeocentricNormal.scaleToRef(n,this._clampedCameraPositionGlobal)):this._clampedCameraPositionGlobal.copyFrom(f),this._cosCameraHorizonAngleFromZenith=fd(t,this._clampedCameraRadius),this._sinCameraAtmosphereHorizonAngleFromNadir=Math.min(1,r/this._clampedCameraRadius),this._clampedCameraHeight=this._clampedCameraRadius-t;{this._cosAngleLightToZenith=at(i,this._cameraGeocentricNormal);let e=Math.sqrt(Math.max(0,1-this._cosAngleLightToZenith*this._cosAngleLightToZenith));this._directionToLightRelativeToCameraGeocentricNormal.copyFromFloats(e,this._cosAngleLightToZenith,0),this._directionToLightRelativeToCameraGeocentricNormal.normalize()}}},fd=(e,t)=>{let n=Math.min(1,e/t);return-Math.sqrt(1-n*n)};v();var pd=6360,md=.01,hd=100,gd=new E(.005802,.013558,.0331),_d=new E(.003996,.003996,.003996),sn=new E(444e-6,444e-6,444e-6),tf=new E(65e-5,.001881,85e-6),nr=class{get planetRadius(){return this._planetRadius}set planetRadius(e){this._planetRadius!==e&&(this._planetRadius=e,this._recomputeDimensionalParameters(),this.onChangedObservable.notifyObservers(this))}get planetRadiusSquared(){return this._planetRadiusSquared}get planetRadiusOffset(){return this._planetRadiusOffset}set planetRadiusOffset(e){this._planetRadiusOffset!==e&&(this._planetRadiusOffset=e,this._recomputeDimensionalParameters(),this.onChangedObservable.notifyObservers(this))}get planetRadiusWithOffset(){return this._planetRadiusWithOffset}get atmosphereThickness(){return this._atmosphereThickness}set atmosphereThickness(e){this._atmosphereThickness!==e&&(this._atmosphereThickness=e,this._recomputeDimensionalParameters(),this.onChangedObservable.notifyObservers(this))}get atmosphereRadius(){return this._atmosphereRadius}get atmosphereRadiusSquared(){return this._atmosphereRadiusSquared}get horizonDistanceToAtmosphereEdge(){return this._horizonDistanceToAtmosphereEdge}get horizonDistanceToAtmosphereEdgeSquared(){return this._horizonDistanceToAtmosphereEdgeSquared}get rayleighScatteringScale(){return this._rayleighScatteringScale}set rayleighScatteringScale(e){this._rayleighScatteringScale!==e&&(this._rayleighScatteringScale=e,this._recomputeRayleighScattering(),this.onChangedObservable.notifyObservers(this))}get peakRayleighScattering(){return this._peakRayleighScattering}set peakRayleighScattering(e){this._peakRayleighScattering.equals(e)||(this._peakRayleighScattering.copyFrom(e),this._recomputeRayleighScattering(),this.onChangedObservable.notifyObservers(this))}get rayleighScattering(){return this._rayleighScattering}get mieScatteringScale(){return this._mieScatteringScale}set mieScatteringScale(e){this._mieScatteringScale!==e&&(this._mieScatteringScale=e,this._recomputeMieScattering(),this.onChangedObservable.notifyObservers(this))}get peakMieScattering(){return this._peakMieScattering}set peakMieScattering(e){this._peakMieScattering.equals(e)||(this._peakMieScattering.copyFrom(e),this._recomputeMieScattering(),this.onChangedObservable.notifyObservers(this))}get mieScattering(){return this._mieScattering}get mieAbsorptionScale(){return this._mieAbsorptionScale}set mieAbsorptionScale(e){this._mieAbsorptionScale!==e&&(this._mieAbsorptionScale=e,this._recomputeMieAbsorption(),this.onChangedObservable.notifyObservers(this))}get peakMieAbsorption(){return this._peakMieAbsorption}set peakMieAbsorption(e){this._peakMieAbsorption.equals(e)||(this._peakMieAbsorption.copyFrom(e),this._recomputeMieAbsorption(),this.onChangedObservable.notifyObservers(this))}get mieAbsorption(){return this._mieAbsorption}get mieExtinction(){return this._mieExtinction}get ozoneAbsorptionScale(){return this._ozoneAbsorptionScale}set ozoneAbsorptionScale(e){this._ozoneAbsorptionScale!==e&&(this._ozoneAbsorptionScale=e,this._recomputeOzoneAbsorption(),this.onChangedObservable.notifyObservers(this))}get peakOzoneAbsorption(){return this._peakOzoneAbsorption}set peakOzoneAbsorption(e){this._peakOzoneAbsorption.equals(e)||(this._peakOzoneAbsorption.copyFrom(e),this._recomputeOzoneAbsorption(),this.onChangedObservable.notifyObservers(this))}get ozoneAbsorption(){return this._ozoneAbsorption}constructor(e){this.onChangedObservable=new I,this._peakRayleighScattering=new E,this._peakMieScattering=new E,this._peakMieAbsorption=new E,this._peakOzoneAbsorption=new E,this._planetRadiusWithOffset=0,this._planetRadiusSquared=0,this._atmosphereRadius=0,this._atmosphereRadiusSquared=0,this._horizonDistanceToAtmosphereEdge=0,this._horizonDistanceToAtmosphereEdgeSquared=0,this._rayleighScattering=new E,this._mieScattering=new E,this._mieAbsorption=new E,this._mieExtinction=new E,this._ozoneAbsorption=new E,this._planetRadius=e?.planetRadius??pd,this._planetRadiusOffset=e?.planetRadiusOffset??md,this._atmosphereThickness=e?.atmosphereThickness??hd,this._rayleighScatteringScale=e?.rayleighScatteringScale??1,this._peakRayleighScattering.copyFrom(e?.peakRayleighScattering??gd),this._mieScatteringScale=e?.mieScatteringScale??1,this._peakMieScattering.copyFrom(e?.peakMieScattering??_d),this._mieAbsorptionScale=e?.mieAbsorptionScale??1,this._peakMieAbsorption.copyFrom(e?.peakMieAbsorption??sn),this._ozoneAbsorptionScale=e?.ozoneAbsorptionScale??1,this._peakOzoneAbsorption.copyFrom(e?.peakOzoneAbsorption??tf),this._recomputeDimensionalParameters(),this._recomputeRayleighScattering(),this._recomputeMieScattering(),this._recomputeMieAbsorption(),this._recomputeOzoneAbsorption()}_recomputeDimensionalParameters(){this._planetRadiusWithOffset=this._planetRadius+this._planetRadiusOffset,this._planetRadiusSquared=this._planetRadius*this._planetRadius,this._atmosphereRadius=this._planetRadius+this._atmosphereThickness,this._atmosphereRadiusSquared=this._atmosphereRadius*this._atmosphereRadius,this._horizonDistanceToAtmosphereEdgeSquared=this._atmosphereRadiusSquared-this._planetRadiusSquared,this._horizonDistanceToAtmosphereEdge=Math.sqrt(this._horizonDistanceToAtmosphereEdgeSquared)}_recomputeRayleighScattering(){this._peakRayleighScattering.scaleToRef(this._rayleighScatteringScale,this._rayleighScattering)}_recomputeMieScattering(){this._peakMieScattering.scaleToRef(this._mieScatteringScale,this._mieScattering),this._recomputeMieExtinction()}_recomputeMieAbsorption(){this._peakMieAbsorption.scaleToRef(this._mieAbsorptionScale,this._mieAbsorption),this._recomputeMieExtinction()}_recomputeMieExtinction(){this._mieAbsorption.addToRef(this._mieScattering,this._mieExtinction)}_recomputeOzoneAbsorption(){this._peakOzoneAbsorption.scaleToRef(this._ozoneAbsorptionScale,this._ozoneAbsorption)}},rf=()=>({r:NaN,g:NaN,b:NaN,a:NaN}),_t=rf(),of=rf(),fr=rf(),dr=rf(),_n=e=>e/255;function gr(e,t,n,r,i,a,o=_n){if(n<=0||r<=0)throw Error(`Sample2DRgbaToRef: widthPx and heightPx must be positive.`);let s=n*r*4;if(i.length<s)throw Error(`Sample2DRgbaToRef: data length (${i.length}) is less than required (${s}).`);e=N(e),t=N(t);let c=Math.max(e*n-.5,0),l=Math.max(t*r-.5,0),u=Math.floor(c),d=Math.min(u+1,n-1),f=Math.floor(l),p=Math.min(f+1,r-1),m=df(u,f,n,r,i,_t,o),h=df(u,p,n,r,i,of,o),g=df(d,f,n,r,i,fr,o),_=df(d,p,n,r,i,dr,o),v=c-u,y=l-f,ee=1-v,b=1-y,x=ee*b,te=v*b,ne=ee*y,re=v*y;return a.r=m.r*x+g.r*te+h.r*ne+_.r*re,a.g=m.g*x+g.g*te+h.g*ne+_.g*re,a.b=m.b*x+g.b*te+h.b*ne+_.b*re,a.a=m.a*x+g.a*te+h.a*ne+_.a*re,a}var df=(e,t,n,r,i,a,o=_n)=>{let s=N(e,0,n-1),c=4*(N(t,0,r-1)*n+s);return o?(a.r=o(i[c]),a.g=o(i[c+1]),a.b=o(i[c+2]),a.a=o(i[c+3])):(a.r=i[c],a.g=i[c+1],a.b=i[c+2],a.a=i[c+3]),a};F(),fe();var ff=128,pf=64,mf=16,hf={x:.5/pf,y:.5/mf},gf={x:63/pf,y:15/mf},_f={x:NaN,y:NaN},ep={r:NaN,g:NaN,b:NaN,a:NaN},tp=(e,t,n,r)=>{let i=N(.5+.5*n),a=N((t-e.planetRadius)/e.atmosphereThickness);r.x=i*gf.x+hf.x,r.y=a*gf.y+hf.y},np=class{get isDirty(){return this._isDirty}get isDisposed(){return this._isDisposed}get renderTarget(){if(this._isDisposed||this._renderTarget===null)throw Error();return this._renderTarget}get hasLutData(){return this._lutData[0]!==void 0}constructor(e){this._renderTarget=null,this._effectWrapper=null,this._effectRenderer=null,this._isDirty=!0,this._isDisposed=!1,this._needsReadPixels=!1,this._lutData=new Float32Array,sf(),lf(),this._atmosphere=e;let t=e.scene,n=t.getEngine(),r=`atmo-diffuseSkyIrradiance`,i=n.getCaps().textureHalfFloatRender?O.TEXTURETYPE_HALF_FLOAT:O.TEXTURETYPE_UNSIGNED_BYTE,a=this._renderTarget=new sr(r,{width:pf,height:mf},t,{generateMipMaps:!1,type:i,samplingMode:O.TEXTURE_BILINEAR_SAMPLINGMODE,generateDepthBuffer:!1,gammaSpace:!1});a.wrapU=O.TEXTURE_CLAMP_ADDRESSMODE,a.wrapV=O.TEXTURE_CLAMP_ADDRESSMODE,a.anisotropicFilteringLevel=1,a.skipInitialClear=!0;let o=e.uniformBuffer,s=o.useUbo,c=n.isWebGPU&&!C.ForceGLSL,l=c?`atmosphere`:o.name;this._effectWrapper=new C({engine:n,name:r,vertexShader:`fullscreenTriangle`,fragmentShader:`diffuseSkyIrradiance`,attributeNames:[`position`],uniformNames:[`depth`,...s?[]:o.getUniformNames()],uniformBuffers:s?[l]:[],defines:[`#define POSITION_VEC2`,`#define NUM_SAMPLES ${ff}u`,`#define CUSTOM_IRRADIANCE_FILTERING_INPUT`,`#define CUSTOM_IRRADIANCE_FILTERING_FUNCTION`],samplers:[`transmittanceLut`,`multiScatteringLut`],useShaderStore:!0,shaderLanguage:+!!c,extraInitializationsAsync:async()=>{await Promise.all(c?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ol),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>oo),void 0,import.meta.url)]);let e=(c?A.IncludesShadersStoreWGSL:A.IncludesShadersStore).hdrFilteringFunctions;e=e.replace(/^CUSTOM_IRRADIANCE_FILTERING_INPUT\s*$/gm,``),e=e.replace(/^CUSTOM_IRRADIANCE_FILTERING_FUNCTION\s*$/gm,c?`var c = integrateForIrradiance(n, Ls, vec3f(0., filteringInfo.x, 0.));`:`vec3 c = integrateForIrradiance(n, Ls, vec3(0., filteringInfo.x, 0.));`);let t=c?A.ShadersStoreWGSL:A.ShadersStore,n=t.diffuseSkyIrradiancePixelShader;n=n.replace(`#include<hdrFilteringFunctions>`,e),t.diffuseSkyIrradiancePixelShader=n}}),this._effectRenderer=new mt(n,{indices:[0,2,1],positions:[-1,-1,-1,3,3,-1]}),t.environmentTexture=a,t.environmentTexture.irradianceTexture=a,t.environmentIntensity=1,t.environmentTexture.isRenderTarget=!1}getDiffuseSkyIrradianceToRef(e,t,n,r,i){let a=this._atmosphere,o=a.additionalDiffuseSkyIrradiance,s=a.physicalProperties;if(this._lutData[0]===void 0||t>s.atmosphereRadius)return i.r=o.r,i.g=o.g,i.b=o.b,i;tp(s,t,at(e,n),_f),gr(_f.x,_f.y,pf,mf,this._lutData,ep,null);let c=a.diffuseSkyIrradianceIntensity;return i.r=c*(r*ep.r+o.r),i.g=c*(r*ep.g+o.g),i.b=c*(r*ep.b+o.b),i}render(){let e=this._effectWrapper;if(!this._isDirty||!e?.isReady()||!this._renderTarget?.isReady())return!1;let t=this._effectRenderer;t.saveStates();let n=this._atmosphere.scene.getEngine();n.bindFramebuffer(this.renderTarget.renderTarget,void 0,void 0,void 0,!0),t.setViewport(),t.applyEffectWrapper(e);let r=e.effect;return t.bindBuffers(r),r.setTexture(`transmittanceLut`,this._atmosphere.transmittanceLut.renderTarget),r.setTexture(`multiScatteringLut`,this._atmosphere.multiScatteringLutRenderTarget),this._atmosphere.bindUniformBufferToEffect(r),r.setFloat(`depth`,0),t.draw(),t.restoreStates(),n.restoreDefaultFramebuffer(),this._isDirty=!1,this._needsReadPixels=!0,this._atmosphere.scene.onAfterRenderObservable.addOnce(async()=>{await this.readPixelsAsync()}),!0}async readPixelsAsync(){if(!this._needsReadPixels||this._isDisposed)return;this._needsReadPixels=!1;let e=await this.renderTarget.readPixels(0,0,void 0,!0,!0);if(e&&!this._isDisposed){let t=this._lutData=new Float32Array(e.length);if(e instanceof Uint16Array)for(let n=0;n<e.length;n++)t[n]=pt(e[n]);else for(let n=0;n<e.length;n++)t[n]=e[n]/255}}markDirty(){this._isDirty=!0}dispose(){this._renderTarget&&(this._renderTarget.irradianceTexture=null,this._renderTarget.dispose()),this._renderTarget=null,this._effectWrapper?.dispose(),this._effectWrapper=null,this._effectRenderer?.dispose(),this._effectRenderer=null,this._isDisposed=!0}};st(),t(),uf(),cf(),ie(),tt(),te(),fe();var rp=256,ip=64,ap={x:255/rp,y:63/ip},op={x:.5/rp,y:.5/ip},sp=2*op.x,cp=1-.5*sp,lp={x:NaN,y:NaN},up={r:NaN,g:NaN,b:NaN},dp={x:NaN,y:NaN,z:NaN},fp={r:NaN,g:NaN,b:NaN,a:NaN},pp=(e,t,n,r)=>{let i=t*t,a=Math.sqrt(Math.max(0,i-e.planetRadiusSquared)),o=i*(n*n-1)+e.atmosphereRadiusSquared,s=Math.max(0,-t*n+Math.sqrt(Math.max(0,o))),c=Math.max(0,e.atmosphereRadius-t),l=a+e.horizonDistanceToAtmosphereEdge,u=(s-c)/Math.max(1e-6,l-c),d=a/Math.max(1e-6,e.horizonDistanceToAtmosphereEdge);r.x=ap.x*u+op.x,r.y=ap.y*d+op.y},mp=(e,t,n,r,i)=>{if(n>e.atmosphereRadius){i.r=i.g=i.b=i.a=1;return}pp(e,n,r,lp),gr(lp.x,lp.y,rp,ip,t,i,null);let a=N(nf(1,0,N((lp.x-cp)/sp)));i.r*=a,i.g*=a,i.b*=a,i.a*=a},hp=class{get isDirty(){return this._isDirty}get renderTarget(){if(this._isDisposed||this._renderTarget===null)throw Error();return this._renderTarget}get hasLutData(){return this._lutData[0]!==void 0}constructor(e){this.onUpdatedObservable=new I,this._lutData=new Float32Array,this._isDirty=!0,this._isDisposed=!1,this._needsReadPixels=!1,sf(),lf(),this._atmosphere=e;let t=this._atmosphere.scene,n=t.getEngine(),r=`atmo-transmittance`,i=this._renderTarget=new sr(r,{width:rp,height:ip},t,{type:O.TEXTURETYPE_UNSIGNED_BYTE,samplingMode:O.TEXTURE_BILINEAR_SAMPLINGMODE,generateDepthBuffer:!1,gammaSpace:!1});i.wrapU=O.TEXTURE_CLAMP_ADDRESSMODE,i.wrapV=O.TEXTURE_CLAMP_ADDRESSMODE,i.anisotropicFilteringLevel=1,i.skipInitialClear=!0;let a=e.uniformBuffer,o=a.useUbo,s=n.isWebGPU&&!C.ForceGLSL,c=s?`atmosphere`:a.name;this._effectWrapper=new C({engine:n,name:r,vertexShader:`fullscreenTriangle`,fragmentShader:`transmittance`,attributeNames:[`position`],uniformNames:[`depth`,...o?[]:a.getUniformNames()],uniformBuffers:o?[c]:[],defines:[`#define POSITION_VEC2`],useShaderStore:!0,shaderLanguage:+!!s,extraInitializations:(e,t)=>{t.push(...s?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>su),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>cs),void 0,import.meta.url)])}}),this._effectRenderer=new mt(n,{indices:[0,2,1],positions:[-1,-1,-1,3,3,-1]})}getTransmittedColorToRef(e,t,n,r){if(this._lutData[0]!==void 0){let i=at(e,n);mp(this._atmosphere.physicalProperties,this._lutData,t,i,fp),r.r=fp.r,r.g=fp.g,r.b=fp.b}else r.r=r.g=r.b=1;return r}updateLightParameters(e,t,n){let r=e.direction;dp.x=-r.x,dp.y=-r.y,dp.z=-r.z,this.getTransmittedColorToRef(dp,t,n,up),e.diffuse.copyFromFloats(up.r,up.g,up.b),e.specular.copyFromFloats(up.r,up.g,up.b)}render(){let e=this._effectWrapper;if(!this._isDirty||!e?.isReady()||!this._renderTarget?.isReady())return!1;let t=this._effectRenderer;t.saveStates();let n=this._atmosphere.scene.getEngine();n.bindFramebuffer(this.renderTarget.renderTarget,void 0,void 0,void 0,!0),t.setViewport(),t.applyEffectWrapper(e);let r=e.effect;return t.bindBuffers(r),this._atmosphere.bindUniformBufferToEffect(r),r.setFloat(`depth`,0),t.draw(),t.restoreStates(),n.restoreDefaultFramebuffer(),this._isDirty=!1,this._needsReadPixels=!0,this._atmosphere.scene.onAfterRenderObservable.addOnce(async()=>{await this.readPixelsAsync()}),!0}async readPixelsAsync(){if(!this._needsReadPixels||this._isDisposed)return;this._needsReadPixels=!1;let e=await this.renderTarget.readPixels(0,0,void 0,void 0,!0);if(e&&!this._isDisposed){let t=this._lutData=new Float32Array(e.length);if(e instanceof Uint16Array)for(let n=0;n<e.length;n++)t[n]=pt(e[n]);else for(let n=0;n<e.length;n++)t[n]=e[n]/255;this.onUpdatedObservable.notifyObservers()}}markDirty(){this._isDirty=!0}dispose(){this._renderTarget?.dispose(),this._renderTarget=null,this._effectWrapper?.dispose(),this._effectWrapper=null,this._effectRenderer?.dispose(),this._effectRenderer=null,this._isDisposed=!0}};oe(),st(),t(),tt(),cf(),te(),v(),fe();var gp=`atmo-pbr`,_p=32,em=128,tm=30,nm=64,rm=16,im=8,am=32,om=0,sm=class{static IsSupported(e){return!e._badOS&&(e.isWebGPU||e.version>=2)}get exposure(){return this._exposure}set exposure(e){this._exposure=Math.max(0,e)}get multiScatteringIntensity(){return this._multiScatteringIntensity}set multiScatteringIntensity(e){Math.max(0,e)!==this._multiScatteringIntensity&&(this._multiScatteringIntensity=e,this._diffuseSkyIrradianceLut?.markDirty())}get groundAlbedo(){return this._groundAlbedo}set groundAlbedo(e){this._groundAlbedo.equals(e)||(this._groundAlbedo.copyFrom(e),this._multiScatteringEffectWrapper?.dispose(),this._multiScatteringEffectWrapper=null,this._hasRenderedMultiScatteringLut=!1)}get minimumMultiScatteringColor(){return this._minimumMultiScatteringColor}set minimumMultiScatteringColor(e){if(!this._minimumMultiScatteringColor.equals(e)){let t=this._minimumMultiScatteringColor.copyFrom(e);this._minimumMultiScattering.x=t.r*this._minimumMultiScatteringIntensity,this._minimumMultiScattering.y=t.g*this._minimumMultiScatteringIntensity,this._minimumMultiScattering.z=t.b*this._minimumMultiScatteringIntensity,this._diffuseSkyIrradianceLut?.markDirty()}}get minimumMultiScatteringIntensity(){return this._minimumMultiScatteringIntensity}set minimumMultiScatteringIntensity(e){Math.max(0,e)!==this._minimumMultiScatteringIntensity&&(this._minimumMultiScatteringIntensity=e,this._minimumMultiScattering.x=this._minimumMultiScatteringColor.r*e,this._minimumMultiScattering.y=this._minimumMultiScatteringColor.g*e,this._minimumMultiScattering.z=this._minimumMultiScatteringColor.b*e,this._diffuseSkyIrradianceLut?.markDirty())}get diffuseSkyIrradianceDesaturationFactor(){return this._diffuseSkyIrradianceDesaturationFactor}set diffuseSkyIrradianceDesaturationFactor(e){let t=Math.max(e,0);t!==this._diffuseSkyIrradianceDesaturationFactor&&(this._diffuseSkyIrradianceDesaturationFactor=t,this._diffuseSkyIrradianceLut?.markDirty())}get additionalDiffuseSkyIrradianceIntensity(){return this._additionalDiffuseSkyIrradianceIntensity}set additionalDiffuseSkyIrradianceIntensity(e){(e=Math.max(0,e))!==this._additionalDiffuseSkyIrradianceIntensity&&(this._additionalDiffuseSkyIrradianceIntensity=e,this._additionalDiffuseSkyIrradianceColor.scaleToRef(e,this._additionalDiffuseSkyIrradiance))}get additionalDiffuseSkyIrradianceColor(){return this._additionalDiffuseSkyIrradianceColor}set additionalDiffuseSkyIrradianceColor(e){this._additionalDiffuseSkyIrradianceColor.equals(e)||this._additionalDiffuseSkyIrradianceColor.copyFrom(e).scaleToRef(this._additionalDiffuseSkyIrradianceIntensity,this._additionalDiffuseSkyIrradiance)}get additionalDiffuseSkyIrradiance(){return this._additionalDiffuseSkyIrradiance}get diffuseSkyIrradianceIntensity(){return this._diffuseSkyIrradianceIntensity}set diffuseSkyIrradianceIntensity(e){this._diffuseSkyIrradianceIntensity=Math.max(e,0)}get isSkyViewLutEnabled(){return this._isSkyViewLutEnabled}set isSkyViewLutEnabled(e){this._isSkyViewLutEnabled=e,this._disposeSkyCompositor(),this._disposeGlobeAtmosphereCompositor()}get skyViewLutRenderTarget(){if(!this._isSkyViewLutEnabled)return null;if(this._skyViewLutRenderTarget!==null)return this._skyViewLutRenderTarget;let e=this._skyViewLutRenderTarget=um(`atmo-skyView`,{width:128,height:128},this.scene);return e.coordinatesMode=O.TEXTURE_EQUIRECTANGULAR_MODE,this._skyViewLutEffectWrapper=gm(this._engine,this.uniformBuffer),e}get isAerialPerspectiveLutEnabled(){return this._isAerialPerspectiveLutEnabled}set isAerialPerspectiveLutEnabled(e){this._isAerialPerspectiveLutEnabled=e,this._disposeAerialPerspectiveCompositor()}get aerialPerspectiveLutRenderTarget(){if(!this._isAerialPerspectiveLutEnabled)return null;if(this._aerialPerspectiveLutRenderTarget!==null)return this._aerialPerspectiveLutRenderTarget;let e=this.scene,t=this._aerialPerspectiveLutRenderTarget=um(`atmo-aerialPerspective`,{width:16,height:64,layers:_p},e,{});return this._aerialPerspectiveLutEffectWrapper=pm(this._engine,this.uniformBuffer),t}get aerialPerspectiveIntensity(){return this._aerialPerspectiveIntensity}set aerialPerspectiveIntensity(e){if((e=Math.max(.001,e))!==this._aerialPerspectiveIntensity){let t=e===1!=(this._aerialPerspectiveIntensity===1);this._aerialPerspectiveIntensity=e,t&&(this._disposeAerialPerspectiveCompositor(),this._disposeGlobeAtmosphereCompositor())}}get aerialPerspectiveTransmittanceScale(){return this._aerialPerspectiveTransmittanceScale}set aerialPerspectiveTransmittanceScale(e){(e=Math.max(0,e))!==this._aerialPerspectiveTransmittanceScale&&(this._aerialPerspectiveTransmittanceScale=e)}get aerialPerspectiveSaturation(){return this._aerialPerspectiveSaturation}set aerialPerspectiveSaturation(e){(e=Math.max(0,e))!==this._aerialPerspectiveSaturation&&(this._aerialPerspectiveSaturation=e)}get aerialPerspectiveRadianceBias(){return this._aerialPerspectiveRadianceBias}set aerialPerspectiveRadianceBias(e){if(e!==this._aerialPerspectiveRadianceBias){let t=e===0!=(this._aerialPerspectiveRadianceBias===0);this._aerialPerspectiveRadianceBias=e,t&&(this._disposeAerialPerspectiveCompositor(),this._disposeGlobeAtmosphereCompositor())}}get isLinearSpaceComposition(){return this._isLinearSpaceComposition}set isLinearSpaceComposition(e){e!==this._isLinearSpaceComposition&&(this._isLinearSpaceComposition=e,this._disposeSkyCompositor(),this._disposeAerialPerspectiveCompositor(),this._disposeGlobeAtmosphereCompositor())}get isLinearSpaceLight(){return this._isLinearSpaceLight}set isLinearSpaceLight(e){this._isLinearSpaceLight=e}get transmittanceLut(){return this._transmittanceLut}get multiScatteringLutRenderTarget(){return this._multiScatteringLutRenderTarget}get diffuseSkyIrradianceLut(){return this._diffuseSkyIrradianceLut}get physicalProperties(){return this._physicalProperties}get originHeight(){return this._originHeight}set originHeight(e){this._originHeight=e}get applyApproximateTransmittance(){return this._applyApproximateTransmittance}set applyApproximateTransmittance(e){this._applyApproximateTransmittance!==e&&(this._applyApproximateTransmittance=e,this._disposeSkyCompositor(),this._disposeAerialPerspectiveCompositor(),this._disposeGlobeAtmosphereCompositor())}get lights(){return this._lights}get skyRenderingGroup(){return this._skyRenderingGroup}set skyRenderingGroup(e){this._skyRenderingGroup=e,this.scene.renderingManager.getRenderingGroup(e)}get aerialPerspectiveRenderingGroup(){return this._aerialPerspectiveRenderingGroup}set aerialPerspectiveRenderingGroup(e){this._aerialPerspectiveRenderingGroup=e,this.scene.renderingManager.getRenderingGroup(e)}get globeAtmosphereRenderingGroup(){return this._globeAtmosphereRenderingGroup}set globeAtmosphereRenderingGroup(e){this._globeAtmosphereRenderingGroup=e,this.scene.renderingManager.getRenderingGroup(e)}get uniformBuffer(){if(this._atmosphereUbo===null){let e=this._atmosphereUbo=new f(this._engine,void 0,!0,`Atmosphere`);e.addUniform(`peakRayleighScattering`,3),e.addUniform(`planetRadius`,1),e.addUniform(`peakMieScattering`,3),e.addUniform(`atmosphereThickness`,1),e.addUniform(`peakMieAbsorption`,3),e.addUniform(`planetRadiusSquared`,1),e.addUniform(`peakMieExtinction`,3),e.addUniform(`atmosphereRadius`,1),e.addUniform(`peakOzoneAbsorption`,3),e.addUniform(`atmosphereRadiusSquared`,1),e.addUniform(`horizonDistanceToAtmosphereEdge`,1),e.addUniform(`horizonDistanceToAtmosphereEdgeSquared`,1),e.addUniform(`planetRadiusWithOffset`,1),e.addUniform(`planetRadiusOffset`,1),e.addUniform(`atmosphereExposure`,1),e.addUniform(`aerialPerspectiveRadianceBias`,1),e.addUniform(`inverseAtmosphereThickness`,1),e.addUniform(`aerialPerspectiveTransmittanceScale`,1),e.addUniform(`inverseViewProjectionWithoutTranslation`,16),e.addUniform(`directionToLight`,3),e.addUniform(`multiScatteringIntensity`,1),e.addUniform(`directionToLightRelativeToCameraGeocentricNormal`,3),e.addUniform(`cameraRadius`,1),e.addUniform(`lightRadianceAtCamera`,3),e.addUniform(`diffuseSkyIrradianceDesaturationFactor`,1),e.addUniform(`groundAlbedo`,3),e.addUniform(`aerialPerspectiveSaturation`,1),e.addUniform(`minMultiScattering`,3),e.addUniform(`diffuseSkyIrradianceIntensity`,1),e.addUniform(`cameraPositionGlobal`,3),e.addUniform(`lightIntensity`,1),e.addUniform(`clampedCameraPositionGlobal`,3),e.addUniform(`aerialPerspectiveIntensity`,1),e.addUniform(`cameraGeocentricNormal`,3),e.addUniform(`clampedCameraRadius`,1),e.addUniform(`cameraForward`,3),e.addUniform(`clampedCameraHeight`,1),e.addUniform(`cameraPosition`,3),e.addUniform(`cosCameraHorizonAngleFromZenith`,1),e.addUniform(`viewport`,4),e.addUniform(`additionalDiffuseSkyIrradiance`,3),e.addUniform(`cameraHeight`,1),e.addUniform(`cameraNearPlane`,1),e.addUniform(`originHeight`,1),e.addUniform(`sinCameraAtmosphereHorizonAngleFromNadir`,1),e.addUniform(`transmittanceSampleCount`,1),e.addUniform(`skyViewLutSampleCount`,1),e.addUniform(`multiScatteringLutSampleCount`,1),e.addUniform(`multiScatteringAzimuthSampleCount`,1),e.addUniform(`multiScatteringInclinationSampleCount`,1),e.addUniform(`diffuseSkyIrradianceLutSampleCount`,1),e.create()}return this._atmosphereUbo}get cameraAtmosphereVariables(){return this._cameraAtmosphereVariables}constructor(e,t,n,r){this.name=e,this.scene=t,this._directionToLight=E.Zero(),this._tempSceneAmbient=new S,this._additionalDiffuseSkyIrradiance=new S,this._atmosphereUbo=null,this._minimumMultiScattering=new E,this._cameraAtmosphereVariables=new dd,this._lightRadianceAtCamera=new E,this._linearLightColor=new S,this._atmosphereUniformBufferAsArray=[],this._effectRenderer=null,this._isEnabled=!0,this._aerialPerspectiveLutHasBeenRendered=!1,this._hasRenderedMultiScatteringLut=!1,this._hasEverRenderedMultiScatteringLut=!1,this._multiScatteringEffectWrapper=null,this._multiScatteringLutRenderTarget=null,this._aerialPerspectiveLutEffectWrapper=null,this._aerialPerspectiveLutEffectRenderer=null,this._aerialPerspectiveLutRenderTarget=null,this._skyViewLutEffectWrapper=null,this._skyViewLutEffectRenderer=null,this._skyViewLutRenderTarget=null,this._aerialPerspectiveCompositorEffectWrapper=null,this._skyCompositorEffectWrapper=null,this._globeAtmosphereCompositorEffectWrapper=null,this._onBeforeCameraRenderObserver=null,this._onBeforeRenderObserver=null,this._onBeforeDrawPhaseObserver=null,this._onAfterRenderingGroupObserver=null,this.uniqueId=om++,this._materialPluginName=`${gp}-${this.uniqueId}`,this.onAfterUpdateVariablesForCameraObservable=new I,this.onBeforeLightVariablesUpdateObservable=new I,this.onBeforeRenderLutsForCameraObservable=new I,this.onAfterRenderLutsForCameraObservable=new I,this.depthTexture=null,this.getTransmittedColorToRef=(e,t,n,r)=>this._transmittanceLut.getTransmittedColorToRef(e,t,n,r),this.getDiffuseSkyIrradianceToRef=(e,t,n,r,i)=>this._diffuseSkyIrradianceLut?.getDiffuseSkyIrradianceToRef(e,t,n,r,i)??(i.r=0,i.g=0,i.b=0,i),ed(),sf();let i=this._engine=t.getEngine();if(!i.isWebGPU&&i.version<2)throw Error(`Atmosphere is not supported on WebGL ${i.version}.`);if(this._physicalProperties=r?.physicalProperties??new nr,this._physicalProperties.onChangedObservable.add(()=>{this._transmittanceLut?.markDirty()}),n.length!==1)throw Error(`Atmosphere only supports one light source currently.`);this._lights=n,this.depthTexture=r?.depthTexture??null,this._exposure=r?.exposure??1,this._isLinearSpaceLight=r?.isLinearSpaceLight??!1,this._isLinearSpaceComposition=r?.isLinearSpaceComposition??!1,this._applyApproximateTransmittance=r?.applyApproximateTransmittance??!0,this._aerialPerspectiveRadianceBias=r?.aerialPerspectiveRadianceBias??0,this._aerialPerspectiveTransmittanceScale=r?.aerialPerspectiveTransmittanceScale??1,this._aerialPerspectiveSaturation=r?.aerialPerspectiveSaturation??1,this._aerialPerspectiveIntensity=r?.aerialPerspectiveIntensity??1,this._diffuseSkyIrradianceDesaturationFactor=r?.diffuseSkyIrradianceDesaturationFactor??.5,this._diffuseSkyIrradianceIntensity=r?.diffuseSkyIrradianceIntensity??1,this._additionalDiffuseSkyIrradianceIntensity=r?.additionalDiffuseSkyIrradianceIntensity??.01,this._multiScatteringIntensity=r?.multiScatteringIntensity??1,this._minimumMultiScatteringIntensity=r?.minimumMultiScatteringIntensity??618e-6,this._isSkyViewLutEnabled=r?.isSkyViewLutEnabled??!0,this._isAerialPerspectiveLutEnabled=r?.isAerialPerspectiveLutEnabled??!0,this._originHeight=r?.originHeight??0,this._additionalDiffuseSkyIrradianceColor=r?.additionalDiffuseSkyIrradianceColor?new S().copyFrom(r.additionalDiffuseSkyIrradianceColor):new S(163/255,199/255,1),this._groundAlbedo=r?.groundAlbedo?new S().copyFrom(r.groundAlbedo):new S().set(124/255,165/255,1);let a=this._minimumMultiScatteringColor=r?.minimumMultiScatteringColor?new S().copyFrom(r.minimumMultiScatteringColor):new S(30/255,40/255,77/255);this._skyRenderingGroup=r?.skyRenderingGroup??0,this._aerialPerspectiveRenderingGroup=r?.aerialPerspectiveRenderingGroup??0,this._globeAtmosphereRenderingGroup=r?.globeAtmosphereRenderingGroup??0,this._additionalDiffuseSkyIrradianceColor.scaleToRef(this._additionalDiffuseSkyIrradianceIntensity,this._additionalDiffuseSkyIrradiance),this._minimumMultiScattering.x=a.r*this._minimumMultiScatteringIntensity,this._minimumMultiScattering.y=a.g*this._minimumMultiScatteringIntensity,this._minimumMultiScattering.z=a.b*this._minimumMultiScatteringIntensity;{let e=n[0];this._directionToLight.copyFrom(e.direction).scaleInPlace(-1);let t=this._linearLightColor.copyFrom(e.diffuse);this._isLinearSpaceLight||t.toLinearSpaceToRef(t);let r=e.intensity;this._lightRadianceAtCamera.set(r*t.r,r*t.g,r*t.b)}this._effectRenderer=new mt(i,{indices:[0,2,1],positions:[-1,-1,-1,3,3,-1]}),this._transmittanceLut=new hp(this),this._multiScatteringLutRenderTarget=um(`atmo-multiScattering`,{width:32,height:32},t),this._multiScatteringEffectWrapper=lm(i,this.uniformBuffer,this._groundAlbedo),this._isDiffuseSkyIrradianceLutEnabled=r?.isDiffuseSkyIrradianceLutEnabled??!0,this._isDiffuseSkyIrradianceLutEnabled&&(this._diffuseSkyIrradianceLut=new np(this)),this._isSkyViewLutEnabled&&this.skyViewLutRenderTarget,this._isAerialPerspectiveLutEnabled&&this.aerialPerspectiveLutRenderTarget,this._onBeforeRenderObserver=t.onBeforeRenderObservable.add(()=>{this.renderGlobalLuts()}),this._onBeforeCameraRenderObserver=t.onBeforeCameraRenderObservable.add(e=>{this._updatePerCameraVariables(e),this._renderLutsForCamera(e)});{let e=t.renderingManager;this._skyRenderingGroup>=0&&e.getRenderingGroup(this._skyRenderingGroup),this._aerialPerspectiveRenderingGroup>=0&&e.getRenderingGroup(this._aerialPerspectiveRenderingGroup),this._globeAtmosphereRenderingGroup>=0&&e.getRenderingGroup(this._globeAtmosphereRenderingGroup),this._onBeforeDrawPhaseObserver=t.onBeforeDrawPhaseObservable.add(()=>{this._skyRenderingGroup>=0&&(e.getRenderingGroup(this._skyRenderingGroup)._empty=!1),this._aerialPerspectiveRenderingGroup>=0&&(e.getRenderingGroup(this._aerialPerspectiveRenderingGroup)._empty=!1),this._globeAtmosphereRenderingGroup>=0&&(e.getRenderingGroup(this._globeAtmosphereRenderingGroup)._empty=!1)}),this._onAfterRenderingGroupObserver=t.onAfterRenderingGroupObservable.add(e=>{if(e.renderingManager!==t.renderingManager)return;let n=e.renderingGroupId;this._skyRenderingGroup===n&&this.drawSkyCompositor(),this._aerialPerspectiveRenderingGroup===n&&this.drawAerialPerspectiveCompositor(),this._globeAtmosphereRenderingGroup===n&&this.drawGlobeAtmosphereCompositor()})}t.onDisposeObservable.addOnce(()=>{t.removeExternalData(`atmosphere`),this.dispose()}),t.addExternalData(`atmosphere`,this),ae(this._materialPluginName,e=>e.getClassName()===`PBRMaterial`&&e.getScene()===this.scene&&!e.pluginManager?.getPlugin(`AtmospherePBRMaterialPlugin`)?new ld(e,this,this.depthTexture===null):null),this._eagerlyPreloadMaterialPluginShaderIncludesAsync(),t.addIsReadyCheck(this)}async _eagerlyPreloadMaterialPluginShaderIncludesAsync(){try{await this.preloadMaterialPluginShaderIncludesAsync()}catch{}}async preloadMaterialPluginShaderIncludesAsync(){let e=this.scene.getEngine().isWebGPU&&!C.ForceGLSL?1:0;await ld.PreloadShaderIncludesAsync(e)}dispose(){this.scene.removeIsReadyCheck(this),this._onBeforeCameraRenderObserver?.remove(),this._onBeforeCameraRenderObserver=null,this._onBeforeDrawPhaseObserver?.remove(),this._onBeforeDrawPhaseObserver=null,this._onAfterRenderingGroupObserver?.remove(),this._onAfterRenderingGroupObserver=null,this._onBeforeRenderObserver?.remove(),this._onBeforeRenderObserver=null,this._globeAtmosphereCompositorEffectWrapper?.dispose(),this._globeAtmosphereCompositorEffectWrapper=null,this._skyCompositorEffectWrapper?.dispose(),this._skyCompositorEffectWrapper=null,this._aerialPerspectiveCompositorEffectWrapper?.dispose(),this._aerialPerspectiveCompositorEffectWrapper=null,this._skyViewLutRenderTarget?.dispose(),this._skyViewLutRenderTarget=null,this._skyViewLutEffectWrapper?.dispose(),this._skyViewLutEffectWrapper=null,this._skyViewLutEffectRenderer?.dispose(),this._skyViewLutEffectRenderer=null,this._aerialPerspectiveLutRenderTarget?.dispose(),this._aerialPerspectiveLutRenderTarget=null,this._aerialPerspectiveLutEffectWrapper?.dispose(),this._aerialPerspectiveLutEffectWrapper=null,this._aerialPerspectiveLutEffectRenderer?.dispose(),this._aerialPerspectiveLutEffectRenderer=null,this._multiScatteringEffectWrapper?.dispose(),this._multiScatteringEffectWrapper=null,this._multiScatteringLutRenderTarget?.dispose(),this._multiScatteringLutRenderTarget=null,this._transmittanceLut?.dispose(),this._transmittanceLut=null,this._diffuseSkyIrradianceLut?.dispose(),this._diffuseSkyIrradianceLut=null,this._atmosphereUbo?.dispose(),this._atmosphereUbo=null,this._effectRenderer?.dispose(),this._effectRenderer=null,this._atmosphereUniformBufferAsArray.length=0,ge(this._materialPluginName)}isEnabled(){return this._isEnabled}setEnabled(e){this._isEnabled=e}isReady(){if(!this._isEnabled)return!0;let e=this._engine,t=this.uniformBuffer,n=this._isSkyViewLutEnabled,r=this._isLinearSpaceComposition,i=this._applyApproximateTransmittance,a=this.depthTexture;return this._skyCompositorEffectWrapper??=fm(e,t,n,r,i),this._globeAtmosphereCompositorEffectWrapper??=hm(e,t,n,r,i,this._aerialPerspectiveIntensity,this._aerialPerspectiveRadianceBias,a!==null),a!==null&&(this._aerialPerspectiveCompositorEffectWrapper??=mm(e,t,this._isAerialPerspectiveLutEnabled,n,r,i,this._aerialPerspectiveIntensity,this._aerialPerspectiveRadianceBias)),this._transmittanceLut?.readPixelsAsync(),this._diffuseSkyIrradianceLut?.readPixelsAsync(),this.renderGlobalLuts(),!(!this._transmittanceLut?.hasLutData||this._isDiffuseSkyIrradianceLutEnabled&&!this._diffuseSkyIrradianceLut?.hasLutData||!this._hasRenderedMultiScatteringLut||this._multiScatteringLutRenderTarget?.isReady()===!1||this._multiScatteringEffectWrapper?.isReady()===!1||this._isSkyViewLutEnabled&&(this._skyViewLutRenderTarget?.isReady()===!1||this._skyViewLutEffectWrapper?.isReady()===!1)||this._isAerialPerspectiveLutEnabled&&(this._aerialPerspectiveLutRenderTarget?.isReady()===!1||this._aerialPerspectiveLutEffectWrapper?.isReady()===!1)||this._skyCompositorEffectWrapper?.isReady()===!1||this._aerialPerspectiveCompositorEffectWrapper?.isReady()===!1||this._globeAtmosphereCompositorEffectWrapper?.isReady()===!1)}getClassName(){return`Atmosphere`}_drawMultiScatteringLut(){let e=this._transmittanceLut.renderTarget;dm(this._engine,this._effectRenderer,this._multiScatteringEffectWrapper,this._multiScatteringLutRenderTarget,(t,n,r,i)=>{this.bindUniformBufferToEffect(r),i.bindFramebuffer(n,void 0,void 0,void 0,!0),t.bindBuffers(r),r.setTexture(`transmittanceLut`,e),t.draw()})}drawAerialPerspectiveCompositor(){if(this.depthTexture===null||!this.isEnabled())return;let e=this._engine,t=this._aerialPerspectiveCompositorEffectWrapper??=mm(e,this.uniformBuffer,this._isAerialPerspectiveLutEnabled,this._isSkyViewLutEnabled,this._isLinearSpaceComposition,this._applyApproximateTransmittance,this._aerialPerspectiveIntensity,this._aerialPerspectiveRadianceBias);if(!this._isGlobalLutsReady||this._cameraAtmosphereVariables.clampedCameraRadius>this._physicalProperties.atmosphereRadius)return;let n=this._isSkyViewLutEnabled?this.skyViewLutRenderTarget:null,r=this._multiScatteringLutRenderTarget,i=this._transmittanceLut.renderTarget,a=this._isAerialPerspectiveLutEnabled?this.aerialPerspectiveLutRenderTarget:null;t.isReady()&&(n?.isReady()??!0)&&r.isReady()&&i.isReady()&&(a?.isReady()??!0)&&this.depthTexture.isReady()&&dm(e,this._effectRenderer,t,null,(e,t,o)=>{if(this.depthTexture===null)throw Error(`Depth texture is required for aerial perspective compositor.`);this.bindUniformBufferToEffect(o),e.bindBuffers(o),o.setTexture(`transmittanceLut`,i),o.setTexture(`multiScatteringLut`,r),this._isSkyViewLutEnabled&&o.setTexture(`skyViewLut`,n),this._isAerialPerspectiveLutEnabled&&o.setTexture(`aerialPerspectiveLut`,a),o.setTexture(`depthTexture`,this.depthTexture),e.draw()},1,this.applyApproximateTransmittance?O.ALPHA_PREMULTIPLIED_PORTERDUFF:O.ALPHA_ONEONE,!1,!1,O.ALWAYS,!1)}drawSkyCompositor(){if(!this.isEnabled())return;let e=this._engine,t=this._skyCompositorEffectWrapper??=fm(e,this.uniformBuffer,this._isSkyViewLutEnabled,this._isLinearSpaceComposition,this._applyApproximateTransmittance);if(!this._isGlobalLutsReady||this._cameraAtmosphereVariables.clampedCameraRadius>this._physicalProperties.atmosphereRadius||this.depthTexture!==null&&!this.depthTexture.isReady())return;let n=this._isSkyViewLutEnabled?this.skyViewLutRenderTarget:null,r=this._multiScatteringLutRenderTarget,i=this._transmittanceLut.renderTarget;t.isReady()&&(n?.isReady()??!0)&&r.isReady()&&i.isReady()&&dm(e,this._effectRenderer,t,null,(e,t,a)=>{this.bindUniformBufferToEffect(a),e.bindBuffers(a),a.setTexture(`multiScatteringLut`,r),a.setTexture(`transmittanceLut`,i),this._isSkyViewLutEnabled&&a.setTexture(`skyViewLut`,n),e.draw()},e.useReverseDepthBuffer?e.isNDCHalfZRange?0:-1:1,this._applyApproximateTransmittance?O.ALPHA_PREMULTIPLIED_PORTERDUFF:O.ALPHA_ONEONE,!0,!1,O.EQUAL,!1)}drawGlobeAtmosphereCompositor(){if(!this.isEnabled())return;let e=this._engine,t=this._globeAtmosphereCompositorEffectWrapper??=hm(e,this.uniformBuffer,this._isSkyViewLutEnabled,this._isLinearSpaceComposition,this._applyApproximateTransmittance,this._aerialPerspectiveIntensity,this._aerialPerspectiveRadianceBias,this.depthTexture!==null);if(!this._isGlobalLutsReady||!(this._cameraAtmosphereVariables.clampedCameraRadius>this._physicalProperties.atmosphereRadius))return;let n=this._isSkyViewLutEnabled?this.skyViewLutRenderTarget:null,r=this._multiScatteringLutRenderTarget,i=this._transmittanceLut.renderTarget;t.isReady()&&(n?.isReady()??!0)&&r.isReady()&&i.isReady()&&(this.depthTexture===null||this.depthTexture.isReady())&&dm(e,this._effectRenderer,t,null,(e,t,a)=>{this.bindUniformBufferToEffect(a),e.bindBuffers(a),a.setTexture(`transmittanceLut`,i),a.setTexture(`multiScatteringLut`,r),this._isSkyViewLutEnabled&&a.setTexture(`skyViewLut`,n),this.depthTexture!==null&&a.setTexture(`depthTexture`,this.depthTexture),e.draw()},1,this._applyApproximateTransmittance?O.ALPHA_PREMULTIPLIED_PORTERDUFF:O.ALPHA_ONEONE,!1,!1,O.ALWAYS,!1)}_disposeSkyCompositor(){this._skyCompositorEffectWrapper?.dispose(),this._skyCompositorEffectWrapper=null}_disposeAerialPerspectiveCompositor(){this._aerialPerspectiveCompositorEffectWrapper?.dispose(),this._aerialPerspectiveCompositorEffectWrapper=null}_disposeGlobeAtmosphereCompositor(){this._globeAtmosphereCompositorEffectWrapper?.dispose(),this._globeAtmosphereCompositorEffectWrapper=null}get _isGlobalLutsReady(){return this._hasEverRenderedMultiScatteringLut&&!!this._transmittanceLut?.hasLutData&&(!this._isDiffuseSkyIrradianceLutEnabled||this._diffuseSkyIrradianceLut.hasLutData)}_updatePerCameraVariables(e){let t=this._lights[0],n=this._directionToLight.copyFrom(t.direction).scaleInPlace(-1),r=this._physicalProperties,i=this._cameraAtmosphereVariables;i.update(e,r.planetRadius,r.planetRadiusWithOffset,r.atmosphereRadius,n,this.originHeight),this._transmittanceLut.updateLightParameters(t,i.clampedCameraRadius,i.cameraGeocentricNormal),this._linearLightColor.copyFrom(t.diffuse),this.getDiffuseSkyIrradianceToRef(n,0,i.cameraGeocentricNormal,t.intensity,this._tempSceneAmbient),this.isLinearSpaceLight||this._tempSceneAmbient.toGammaSpaceToRef(this._tempSceneAmbient),this.scene.ambientColor=this._tempSceneAmbient,this.onAfterUpdateVariablesForCameraObservable.notifyObservers(e)}_renderLutsForCamera(e){{this.onBeforeLightVariablesUpdateObservable.notifyObservers();let e=this.lights[0];this.isLinearSpaceLight||(e.diffuse=e.diffuse.toGammaSpaceToRef(e.diffuse),e.specular=e.specular.toGammaSpaceToRef(e.specular));let t=e.intensity;this._lightRadianceAtCamera.set(t*this._linearLightColor.r,t*this._linearLightColor.g,t*this._linearLightColor.b)}this.uniformBuffer.useUbo&&this.updateUniformBuffer();let t=this.isEnabled();this.onBeforeRenderLutsForCameraObservable.notifyObservers(e),t&&!this._transmittanceLut.isDirty&&this._hasRenderedMultiScatteringLut&&(this._isSkyViewLutEnabled&&this._drawSkyViewLut(),this._isAerialPerspectiveLutEnabled&&(this._cameraAtmosphereVariables.clampedCameraRadius<=this._physicalProperties.atmosphereRadius?this._drawAerialPerspectiveLut():this._aerialPerspectiveLutHasBeenRendered||this._clearAerialPerspectiveLut(),this._aerialPerspectiveLutHasBeenRendered=!0)),this.onAfterRenderLutsForCameraObservable.notifyObservers(e)}renderGlobalLuts(){this.uniformBuffer.useUbo&&this.updateUniformBuffer(),this._transmittanceLut.render()&&(this._hasRenderedMultiScatteringLut=!1,this._diffuseSkyIrradianceLut?.markDirty()),!this._transmittanceLut.isDirty&&!this._hasRenderedMultiScatteringLut&&(this._multiScatteringEffectWrapper??=lm(this._engine,this.uniformBuffer,this._groundAlbedo),this._multiScatteringEffectWrapper?.isReady()&&this._multiScatteringLutRenderTarget?.isReady()&&(this._drawMultiScatteringLut(),this._hasRenderedMultiScatteringLut=!0,this._hasEverRenderedMultiScatteringLut=!0)),!this._transmittanceLut.isDirty&&this._hasRenderedMultiScatteringLut&&this._diffuseSkyIrradianceLut?.render()}bindUniformBufferToEffect(e){let t=this.uniformBuffer,n=e.shaderLanguage===1?`atmosphere`:t.name;t.bindToEffect(e,n),t.useUbo?t.update():this.updateUniformBuffer()}updateUniformBuffer(){let e=this._physicalProperties,t=this._cameraAtmosphereVariables,n=this.uniformBuffer;n.updateVector3(`peakRayleighScattering`,e.rayleighScattering),n.updateFloat(`planetRadius`,e.planetRadius),n.updateVector3(`peakMieScattering`,e.mieScattering),n.updateFloat(`atmosphereThickness`,e.atmosphereThickness),n.updateVector3(`peakMieAbsorption`,e.mieAbsorption),n.updateFloat(`planetRadiusSquared`,e.planetRadiusSquared),n.updateVector3(`peakMieExtinction`,e.mieExtinction),n.updateFloat(`atmosphereRadius`,e.atmosphereRadius),n.updateVector3(`peakOzoneAbsorption`,e.ozoneAbsorption),n.updateFloat(`atmosphereRadiusSquared`,e.atmosphereRadiusSquared),n.updateFloat(`horizonDistanceToAtmosphereEdge`,e.horizonDistanceToAtmosphereEdge),n.updateFloat(`horizonDistanceToAtmosphereEdgeSquared`,e.horizonDistanceToAtmosphereEdgeSquared),n.updateFloat(`planetRadiusWithOffset`,e.planetRadiusWithOffset),n.updateFloat(`planetRadiusOffset`,e.planetRadiusOffset),n.updateFloat(`aerialPerspectiveRadianceBias`,this._aerialPerspectiveRadianceBias),n.updateFloat(`inverseAtmosphereThickness`,1/e.atmosphereThickness),n.updateFloat(`aerialPerspectiveTransmittanceScale`,this._aerialPerspectiveTransmittanceScale),n.updateMatrix(`inverseViewProjectionWithoutTranslation`,t.inverseViewProjectionMatrixWithoutTranslation),n.updateVector3(`directionToLight`,this._directionToLight),n.updateFloat(`multiScatteringIntensity`,this.multiScatteringIntensity),n.updateVector3(`directionToLightRelativeToCameraGeocentricNormal`,t.directionToLightRelativeToCameraGeocentricNormal),n.updateFloat(`cameraRadius`,t.cameraRadius),n.updateVector3(`lightRadianceAtCamera`,this._lightRadianceAtCamera),n.updateFloat(`diffuseSkyIrradianceDesaturationFactor`,this._diffuseSkyIrradianceDesaturationFactor),n.updateColor3(`groundAlbedo`,this._groundAlbedo),n.updateFloat(`aerialPerspectiveSaturation`,this._aerialPerspectiveSaturation),n.updateVector3(`minMultiScattering`,this._minimumMultiScattering),n.updateFloat(`diffuseSkyIrradianceIntensity`,this._diffuseSkyIrradianceIntensity),n.updateVector3(`cameraPositionGlobal`,t.cameraPositionGlobal),n.updateFloat(`lightIntensity`,this.lights[0].getScaledIntensity()),n.updateVector3(`clampedCameraPositionGlobal`,t.clampedCameraPositionGlobal),n.updateFloat(`aerialPerspectiveIntensity`,this._aerialPerspectiveIntensity),n.updateVector3(`cameraGeocentricNormal`,t.cameraGeocentricNormal),n.updateFloat(`clampedCameraRadius`,t.clampedCameraRadius),n.updateVector3(`cameraForward`,t.cameraForward),n.updateFloat(`clampedCameraHeight`,t.clampedCameraHeight),n.updateVector3(`cameraPosition`,t.cameraPosition),n.updateFloat(`cosCameraHorizonAngleFromZenith`,t.cosCameraHorizonAngleFromZenith),n.updateVector4(`viewport`,t.viewport),n.updateColor3(`additionalDiffuseSkyIrradiance`,this._additionalDiffuseSkyIrradiance),n.updateFloat(`cameraHeight`,t.cameraHeight),n.updateFloat(`cameraNearPlane`,t.cameraNearPlane),n.updateFloat(`originHeight`,this._originHeight),n.updateFloat(`sinCameraAtmosphereHorizonAngleFromNadir`,t.sinCameraAtmosphereHorizonAngleFromNadir),n.updateFloat(`transmittanceSampleCount`,em),n.updateFloat(`skyViewLutSampleCount`,tm),n.updateFloat(`multiScatteringLutSampleCount`,nm),n.updateFloat(`multiScatteringAzimuthSampleCount`,rm),n.updateFloat(`multiScatteringInclinationSampleCount`,im),n.updateFloat(`diffuseSkyIrradianceLutSampleCount`,am),n.updateFloat(`atmosphereExposure`,this._exposure)}_drawAerialPerspectiveLut(){let e=this._transmittanceLut.renderTarget,t=this._multiScatteringLutRenderTarget;dm(this._engine,this._effectRenderer,this._aerialPerspectiveLutEffectWrapper,this._aerialPerspectiveLutRenderTarget,(n,r,i,a)=>{this.bindUniformBufferToEffect(i),i.setTexture(`transmittanceLut`,e),i.setTexture(`multiScatteringLut`,t);for(let e=0;e<_p;e++)a.bindFramebuffer(r,void 0,void 0,void 0,!0,void 0,e),n.bindBuffers(i),i.setFloat(`layerIdx`,e),n.draw()})}_clearAerialPerspectiveLut(){let e=this._aerialPerspectiveLutRenderTarget?.renderTarget;if(e){let t=this._engine,n={r:0,g:0,b:0,a:0};for(let r=0;r<_p;r++)t.bindFramebuffer(e,void 0,void 0,void 0,!0,void 0,r),t.clear(n,!0,!1,!1)}}_drawSkyViewLut(){let e=this._transmittanceLut.renderTarget,t=this._multiScatteringLutRenderTarget;dm(this._engine,this._effectRenderer,this._skyViewLutEffectWrapper,this._skyViewLutRenderTarget,(n,r,i,a)=>{this.bindUniformBufferToEffect(i),a.bindFramebuffer(r,void 0,void 0,void 0,!0),n.bindBuffers(i),i.setTexture(`transmittanceLut`,e),i.setTexture(`multiScatteringLut`,t),n.draw()})}},cm=(e,t,n,r,i,a,o,s=!1,c)=>{let l=o?.map(e=>`#define ${e}`)??[];return new C({engine:e,name:t,vertexShader:`fullscreenTriangle`,fragmentShader:n,attributeNames:[`position`],uniformNames:r,uniformBuffers:a,samplerNames:i,defines:l,useShaderStore:!0,shaderLanguage:+!!s,extraInitializations:c})},lm=(e,t,n)=>{let r=t.useUbo,i=e.isWebGPU&&!C.ForceGLSL,a=i?`atmosphere`:t.name,o=[`#define POSITION_VEC2`];return n.equals(S.BlackReadOnly)||o.push(`#define USE_GROUND_ALBEDO`),new C({engine:e,name:`atmo-multiScattering`,vertexShader:`fullscreenTriangle`,fragmentShader:`multiScattering`,attributeNames:[`position`],uniformNames:[`depth`,...r?[]:t.getUniformNames()],uniformBuffers:r?[a]:[],samplerNames:[`transmittanceLut`],defines:o,useShaderStore:!0,shaderLanguage:+!!i,extraInitializations:(e,t)=>{t.push(...i?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>hl),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>go),void 0,import.meta.url)])}})},um=(e,t,n,r)=>{let i=n.getEngine().getCaps(),a=i.textureHalfFloatRender?O.TEXTURETYPE_HALF_FLOAT:i.textureFloatRender?O.TEXTURETYPE_FLOAT:O.TEXTURETYPE_UNSIGNED_BYTE,o={generateMipMaps:!1,generateDepthBuffer:!1,generateStencilBuffer:!1,gammaSpace:!1,samplingMode:O.TEXTURE_BILINEAR_SAMPLINGMODE,type:a,format:O.TEXTUREFORMAT_RGBA,...r},s=new sr(e,t,n,o);return s.wrapU=O.TEXTURE_CLAMP_ADDRESSMODE,s.wrapV=O.TEXTURE_CLAMP_ADDRESSMODE,s.anisotropicFilteringLevel=1,s.skipInitialClear=!0,s},dm=(e,t,n,r,i,a=0,o=O.ALPHA_DISABLE,s=!1,c,l=O.LEQUAL,u=!0)=>{if(r!==null&&!r.isReady()||!n?.isReady())return;t.saveStates();let d=e.getDepthWrite();c!==void 0&&e.setDepthWrite(c);let f=e.getDepthFunction();e.setDepthFunction(l);let p=e.getAlphaMode();e.setAlphaMode(o,!0);let m=e.depthCullingState.cull;t.setViewport(),t.applyEffectWrapper(n,s),e.depthCullingState.cull=!1;let h=n.effect;h.setFloat(`depth`,a),i(t,r?.renderTarget,h,e),e.depthCullingState.cull=m,e.setAlphaMode(p,!0),d!==void 0&&e.setDepthWrite(d),f&&e.setDepthFunction(f),t.restoreStates(),u&&e.restoreDefaultFramebuffer()},fm=(e,t,n,r,i)=>{let a=t.useUbo,o=e.isWebGPU&&!C.ForceGLSL,s=o?`atmosphere`:t.name,c=[`POSITION_VEC2`,`COMPUTE_WORLD_RAY`];n&&c.push(`USE_SKY_VIEW_LUT`),r||c.push(`OUTPUT_TO_SRGB`),i&&c.push(`APPLY_TRANSMITTANCE_BLENDING`);let l=n?[`skyViewLut`]:[`transmittanceLut`,`multiScatteringLut`];return cm(e,`atmo-skyCompositor`,`compositeSky`,[`depth`,...a?[]:t.getUniformNames()],l,a?[s]:[],c,o,(e,t)=>{t.push(...o?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>mr),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>to),void 0,import.meta.url)])})},pm=(e,t)=>{let n=e.isWebGPU&&!C.ForceGLSL,r=n?`atmosphere`:t.name;return cm(e,`atmo-aerialPerspective`,`aerialPerspective`,[`layerIdx`,...t.useUbo?[]:t.getUniformNames()],[`transmittanceLut`,`multiScatteringLut`],t.useUbo?[r]:[],[`POSITION_VEC2`,`COMPUTE_WORLD_RAY`],n,(e,t)=>{t.push(...n?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>tc),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ta),void 0,import.meta.url)])})},mm=(e,t,n,r,i,a,o,s)=>{let c=t.useUbo,l=e.isWebGPU&&!C.ForceGLSL,u=l?`atmosphere`:t.name,f=[`POSITION_VEC2`,`COMPUTE_WORLD_RAY`];n&&f.push(`USE_AERIAL_PERSPECTIVE_LUT`),r&&f.push(`USE_SKY_VIEW_LUT`),o!==1&&f.push(`APPLY_AERIAL_PERSPECTIVE_INTENSITY`),i||f.push(`OUTPUT_TO_SRGB`),a&&f.push(`APPLY_TRANSMITTANCE_BLENDING`),s!==0&&f.push(`APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS`);let p=[`transmittanceLut`,`multiScatteringLut`,`depthTexture`];return r&&p.push(`skyViewLut`),n&&p.push(`aerialPerspectiveLut`),cm(e,`atmo-aerialPerspectiveCompositor`,`compositeAerialPerspective`,[`depth`,...c?[]:t.getUniformNames()],p,c?[u]:[],f,l,(e,t)=>{t.push(...l?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>lc),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>la),void 0,import.meta.url)])})},hm=(e,t,n,r,i,a,o,s)=>{let c=t.useUbo,l=e.isWebGPU&&!C.ForceGLSL,u=l?`atmosphere`:t.name,f=[`POSITION_VEC2`,`COMPUTE_WORLD_RAY`];n&&f.push(`USE_SKY_VIEW_LUT`),a!==1&&f.push(`APPLY_AERIAL_PERSPECTIVE_INTENSITY`),r||f.push(`OUTPUT_TO_SRGB`),s&&f.push(`HAS_DEPTH_TEXTURE`),i&&f.push(`APPLY_TRANSMITTANCE_BLENDING`),o!==0&&f.push(`APPLY_AERIAL_PERSPECTIVE_RADIANCE_BIAS`);let p=[`transmittanceLut`,`multiScatteringLut`];return n&&p.push(`skyViewLut`),s&&p.push(`depthTexture`),cm(e,`atmo-globeAtmosphereCompositor`,`compositeGlobeAtmosphere`,[`depth`,...c?[]:t.getUniformNames()],p,c?[u]:[],f,l,(e,t)=>{t.push(...l?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>er),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ma),void 0,import.meta.url)])})},gm=(e,t)=>{let n=e.isWebGPU&&!C.ForceGLSL,r=n?`atmosphere`:t.name;return cm(e,`atmo-skyView`,`skyView`,[`depth`,...t.useUbo?[]:t.getUniformNames()],[`transmittanceLut`,`multiScatteringLut`],t.useUbo?[r]:[],[`POSITION_VEC2`],n,(e,t)=>{t.push(...n?[d(()=>Promise.resolve().then(()=>q),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>nu),void 0,import.meta.url)]:[d(()=>Promise.resolve().then(()=>k),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>rs),void 0,import.meta.url)])})};nt(),j();var _m=`Failed to update html mesh renderer position due to failure to get canvas rect.  HtmlMesh instances may not render correctly`,J=100,eh=e=>(t,n)=>{let r=t.getMesh(),i=n.getMesh(),a=r.isHtmlMesh,o=i.isHtmlMesh;return a?o&&r.absolutePosition.z<=i.absolutePosition.z?1:-1:o?1:e(t,n)},th=class e{constructor(e,{parentContainerId:t=null,_containerId:n=`css-container`,enableOverlayRender:r=!0,defaultOpaqueRenderOrder:i=hu.PainterSortCompare,defaultAlphaTestRenderOrder:a=hu.PainterSortCompare,defaultTransparentRenderOrder:o=hu.defaultTransparentSortCompare}={}){this._cache={cameraData:{fov:0,position:new E,style:``},htmlMeshData:new WeakMap},this._width=0,this._height=0,this._heightHalf=0,this._temp={scaleTransform:new E,rotationTransform:new ci,positionTransform:new E,objectMatrix:w.Identity(),cameraWorldMatrix:w.Identity(),cameraRotationMatrix:w.Identity(),cameraWorldMatrixAsArray:Array(16)},this._lastDevicePixelRatio=window.devicePixelRatio,this._cameraMatrixUpdated=!0,this._previousCanvasDocumentPosition={top:0,left:0},this._renderObserver=null,this._onCameraMatrixChanged=e=>{this._cameraWorldMatrix=e.getWorldMatrix(),this._cameraMatrixUpdated=!0},typeof document<`u`&&(this._containerId=n,this._init(e,t,r,i,a,o))}dispose(){this._renderObserver&&=(this._renderObserver.remove(),null),this._overlayElements?.container.remove(),this._overlayElements=null,this._inSceneElements?.container.remove(),this._inSceneElements=null}_init(e,t,n,r,i,a){if(typeof document>`u`)return;let o=t?document.getElementById(t):document.body;o||=document.body;let s=`${this._containerId}_in_scene`;if(this._inSceneElements=this._createRenderLayerElements(s),o.insertBefore(this._inSceneElements.container,o.firstChild),n){let t=`${this._containerId}_overlay`;this._overlayElements=this._createRenderLayerElements(t);let n=+(e.getEngine().getRenderingCanvas().style.zIndex??`0`)+1;this._overlayElements.container.style.zIndex=`${n}`,this._overlayElements.container.style.pointerEvents=`none`,o.insertBefore(this._overlayElements.container,o.firstChild)}this._engine=e.getEngine();let c=this._engine.getRenderingCanvasClientRect();if(!c)throw Error(`Failed to get client rect for rendering canvas`);this._setSize(c.width,c.height),this._engine.onResizeObservable.add(()=>{let e=this._engine.getRenderingCanvasClientRect();e&&this._setSize(e.width,e.height)});let l,u,d=()=>{let t=e.activeCamera;t&&(l=t.onProjectionMatrixChangedObservable.add(()=>{this._onCameraMatrixChanged(t)}),u=t.onViewMatrixChangedObservable.add(()=>{this._onCameraMatrixChanged(t)}))};d(),e.onActiveCameraChanged.add(()=>{l&&e.activeCamera?.onProjectionMatrixChangedObservable.remove(l),u&&e.activeCamera?.onViewMatrixChangedObservable.remove(u),d()});let f=eh(r),p=eh(i),m=eh(a);e.setRenderingOrder(0,f,p,m),this._renderObserver=e.onBeforeRenderObservable.add(()=>{this._render(e,e.activeCamera)})}_createRenderLayerElements(e){let t=document.getElementById(e);t&&t.remove();let n=document.createElement(`div`);n.id=e,n.style.position=`absolute`,n.style.width=`100%`,n.style.height=`100%`,n.style.zIndex=`-1`;let r=document.createElement(`div`);r.style.overflow=`hidden`;let i=document.createElement(`div`);return i.style.webkitTransformStyle=`preserve-3d`,i.style.transformStyle=`preserve-3d`,i.style.pointerEvents=`none`,r.appendChild(i),n.appendChild(r),{container:n,domElement:r,cameraElement:i}}_getSize(){return{width:this._width,height:this._height}}_setSize(e,t){if(this._width=e,this._height=t,this._heightHalf=this._height/2,!this._inSceneElements||!this._overlayElements)return;let n=[this._inSceneElements.domElement,this._overlayElements.domElement,this._inSceneElements.cameraElement,this._overlayElements.cameraElement];for(let r of n)r&&(r.style.width=`${e}px`,r.style.height=`${t}px`)}_getCameraCssMatrix(e){let t=e.m;return`matrix3d(${this._epsilon(t[0])},${this._epsilon(-t[1])},${this._epsilon(t[2])},${this._epsilon(t[3])},${this._epsilon(t[4])},${this._epsilon(-t[5])},${this._epsilon(t[6])},${this._epsilon(t[7])},${this._epsilon(t[8])},${this._epsilon(-t[9])},${this._epsilon(t[10])},${this._epsilon(t[11])},${this._epsilon(t[12])},${this._epsilon(-t[13])},${this._epsilon(t[14])},${this._epsilon(t[15])})`}_getHtmlContentCssMatrix(e,t){let n=e.m,r=t?-1:1;return`matrix3d(${this._epsilon(n[0])},${this._epsilon(n[1])},${this._epsilon(n[2]*-r)},${this._epsilon(n[3])},${this._epsilon(-n[4])},${this._epsilon(-n[5])},${this._epsilon(n[6]*r)},${this._epsilon(-n[7])},${this._epsilon(n[8]*-r)},${this._epsilon(n[9]*-r)},${this._epsilon(n[10])},${this._epsilon(n[11]*r)},${this._epsilon(n[12]*r)},${this._epsilon(n[13]*r)},${this._epsilon(n[14]*r)},${this._epsilon(n[15])})`}_getTransformationMatrix(t,n){if(this._cameraWorldMatrix||=t.getScene().activeCamera?.getWorldMatrix(),!this._cameraWorldMatrix)return w.Identity();let r=t.getWorldMatrix(),i=1,a=1;t.sourceWidth&&t.sourceHeight&&(i=t.width/(t.sourceWidth/J),a=t.height/(t.sourceHeight/J));let o=this._temp.scaleTransform,s=this._temp.rotationTransform,c=this._temp.positionTransform,l=this._temp.objectMatrix;r.decompose(o,s,c),o.x*=i,o.y*=a,w.ComposeToRef(o,s,c,l);let u=n?-1:1,d=t.getAbsolutePosition();return l.setRowFromFloats(3,(-this._cameraWorldMatrix.m[12]+d.x)*J*u,(-this._cameraWorldMatrix.m[13]+d.y)*J*u,(this._cameraWorldMatrix.m[14]-d.z)*J,this._cameraWorldMatrix.m[15]*e.PROJECTION_SCALE_FACTOR*J),l.multiplyAtIndex(3,J),l.multiplyAtIndex(7,J),l.multiplyAtIndex(11,J),l}_renderHtmlMesh(e,t){if(!e.element||!e.element.firstElementChild)return;let n=this._cache.htmlMeshData.get(e);n||(n={style:``},this._cache.htmlMeshData.set(e,n));let r=e._isCanvasOverlay?this._overlayElements?.cameraElement:this._inSceneElements?.cameraElement;e.element.parentNode!==r&&r.appendChild(e.element),e.requiresUpdate&&this._updateBaseScaleFactor(e);let a=this._getTransformationMatrix(e,t),o=`translate(-50%, -50%) ${this._getHtmlContentCssMatrix(a,t)}`;o+=`${t?`matrix3d(${e.billboardMode===i.BILLBOARDMODE_NONE?-1:1}, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1)`:``}`,n.style!==o&&(e.element.style.webkitTransform=o,e.element.style.transform=o),e._markAsUpdated()}_render(e,t){let n=!1,r=e.useRightHandedSystem;this._updateContainerPositionIfNeeded(),this._cameraMatrixUpdated&&(this._cameraMatrixUpdated=!1,n=!0),(t.position.x!==this._cache.cameraData.position.x||t.position.y!==this._cache.cameraData.position.y||t.position.z!==this._cache.cameraData.position.z)&&(this._cache.cameraData.position.copyFrom(t.position),n=!0),window.devicePixelRatio!==this._lastDevicePixelRatio&&(this._lastDevicePixelRatio=window.devicePixelRatio,B.Log(`In render - dpr changed: `,this._lastDevicePixelRatio),n=!0);let i=e.meshes.filter(e=>e.isHtmlMesh&&(n||e.requiresUpdate));if(!(n||=i.length>0))return;let a=t.getProjectionMatrix().m[5]*this._heightHalf;if(this._cache.cameraData.fov!==a){let e=[this._overlayElements?.domElement,this._inSceneElements?.domElement];if(t.mode==cu.PERSPECTIVE_CAMERA)for(let t of e)t&&(t.style.webkitPerspective=a+`px`,t.style.perspective=a+`px`);else for(let t of e)t&&(t.style.webkitPerspective=``,t.style.perspective=``);this._cache.cameraData.fov=a}t.parent===null&&t.computeWorldMatrix();let o=this._temp.cameraWorldMatrix;o.copyFrom(t.getWorldMatrix());let s=this._temp.cameraRotationMatrix;o.getRotationMatrix().transposeToRef(s);let c=this._temp.cameraWorldMatrixAsArray;o.copyToArray(c);let l=r?1:-1;c[1]=s.m[1],c[2]=s.m[2]*l,c[4]=s.m[4]*l,c[6]=s.m[6]*l,c[8]=s.m[8]*l,c[9]=s.m[9]*l,w.FromArrayToRef(c,0,o);let u=this._getCameraCssMatrix(o);if(this._cache.cameraData.style!==u){let e=[this._inSceneElements?.cameraElement,this._overlayElements?.cameraElement];for(let t of e)t&&(t.style.webkitTransform=u,t.style.transform=u);this._cache.cameraData.style=u}for(let e of i)this._renderHtmlMesh(e,r)}_updateBaseScaleFactor(e){let t=this._width,n=this._height,r=(e.width||1)/(e.height||1);r>t/n?t=n*r:n=t/r,e.setContentSizePx(t,n)}_updateContainerPositionIfNeeded(){let e=this._engine.getRenderingCanvasClientRect();if(!e){B.Warn(_m);return}let t=window.scrollY,n=window.scrollX,r=e.top+t,i=e.left+n;if(this._previousCanvasDocumentPosition.top!==r||this._previousCanvasDocumentPosition.left!==i){this._previousCanvasDocumentPosition.top=r,this._previousCanvasDocumentPosition.left=i;let e=[this._inSceneElements?.container,this._overlayElements?.container];for(let a of e){if(!a)continue;let e=a.offsetParent,o=e.getBoundingClientRect(),s=o.top+t,c=o.left+n,l=this._getAncestorMarginsAndPadding(e),u=window.getComputedStyle(document.body),d=parseInt(u.marginTop,10),f=parseInt(u.marginLeft,10);a.style.top=`${r-s-l.marginTop+l.paddingTop+d}px`,a.style.left=`${i-c-l.marginLeft+l.paddingLeft+f}px`}}}_epsilon(e){return Math.abs(e)<1e-10?0:e}_getAncestorMarginsAndPadding(e){let t=0,n=0,r=0,i=0;for(;e&&e!==document.body&&e!==document.documentElement;){let a=window.getComputedStyle(e);t+=parseInt(a.marginTop,10),n+=parseInt(a.marginLeft,10),r+=parseInt(a.paddingTop,10),i+=parseInt(a.paddingLeft,10),e=e.offsetParent}return{marginTop:t,marginLeft:n,paddingTop:r,paddingLeft:i}}};th.PROJECTION_SCALE_FACTOR=1e-5,h(),le(),_r();var nh=[],rh=new Map,ih=[],Y=null,ah=(e,t,n)=>{X(`In pointerEventsCapture.requestCapture - Pointer events capture requested for ${e}`),uh(e)?X(`In pointerEventsCapture.requestCapture - Capture request matched previous release request ${e}.  Cancelling capture request`):(e!==Y&&ch(e,t,n),Y||dh())},oh=e=>{X(`In pointerEventsCapture.requestRelease - Pointer events release requested for ${e}`),!e||e===Y?dh():lh(e)?rh.delete(e):(X(`In pointerEventsCapture.requestRelease - Received release request ${e} but no matching capture request was received`),ih.includes(e)||ih.push(e))},sh=()=>{oh(Y)},ch=(e,t,n)=>{X(`In pointerEventsCapture.enqueueCaptureRequest - Enqueueing capture request for  ${e}`),nh.includes(e)||(nh.push(e),rh.set(e,{capture:t,release:n}))},lh=e=>{let t=!1;return nh=nh.filter(n=>n!==e||(t=!0,X(`In pointerEventsCapture.cancelRequest - Canceling pointer events capture request ${e}`),!1)),t},uh=e=>{let t=!1;return ih=ih.filter(n=>n!==e||(t=!0,!1)),t},dh=()=>{let e=mh();X(`In pointerEventsCapture.transferPointerEventsOwnership - Transferrring pointer events from ${Y} to ${e}`),fh(),e&&ph(e)},fh=()=>{X(`In pointerEventsCapture.doRelease - Releasing pointer events from ${Y}`),Y&&=(rh.get(Y)?.release(),rh.delete(Y),null)},ph=e=>{e&&rh.get(e)?.capture(),Y=e,X(`In pointerEventsCapture.doCapture - Pointer events now captured by ${e}`)},mh=()=>nh.length>0?nh.shift():null,X=e=>{(typeof window>`u`||window[`pointer-events-capture-debug`])&&me.Log(`${performance.now()} - game.scene.pointerEvents - ${e}
currentOwner: ${Y}
queue: ${nh}
unmatched: ${ih}`)};j();var hh=null,gh=0,_h=new WeakMap,eg=e=>{typeof document<`u`&&(gh===0&&(document.addEventListener(`pointermove`,rg),document.addEventListener(`touchstart`,rg),hh??=e,B.Log(`PointerEventsCaptureBehavior: Starting observation of pointer move events.`),hh.onDisposeObservable.add(tg)),gh++)},tg=()=>{document.removeEventListener(`pointermove`,rg),document.removeEventListener(`touchstart`,rg),hh=null,B.Log(`PointerEventsCaptureBehavior: Stopping observation of pointer move events.`),gh=0},ng=()=>{typeof document<`u`&&hh&&--gh<=0&&tg()},rg=e=>{if(!hh)return;let t=hh.getEngine().getRenderingCanvasClientRect();if(!t)return;let{clientX:n,clientY:r}=`touches`in e?e.touches[0]:e,i=n-t.left,a=r-t.top,o=hh.pick(i,a,e=>{let t=_h.get(e);return e.isEnabled()&&t!==void 0&&t._captureOnPointerEnter}),s;s=o.hit?o.pickedMesh:null;let c=parseInt(Y||``);s&&s.uniqueId===c||(c&&(!s||s.uniqueId!==c)&&sh(),s&&_h.get(s).capturePointerEvents())},ig=class{get attachedMesh(){return this._attachedMesh}set attachedMesh(e){this._attachedMesh=e}get attachedNode(){return this._attachedMesh}constructor(e,t,{captureOnPointerEnter:n=!0}={}){this._captureCallback=e,this._releaseCallback=t,this.name=`PointerEventsCaptureBehavior`,this._attachedMesh=null,this._captureOnPointerEnter=n,typeof document>`u`&&B.Warn(`Creating an instance of PointerEventsCaptureBehavior outside of a browser.  The behavior will not work.`)}set captureOnPointerEnter(e){this._captureOnPointerEnter!==e&&(this._captureOnPointerEnter=e,this._attachedMesh&&(this._captureOnPointerEnter?eg(this._attachedMesh.getScene()):ng()))}init(){}attach(e){this.attachedMesh=e,_h.set(e,this),this._captureOnPointerEnter&&eg(e.getScene())}detach(){this.attachedMesh&&=(_h.delete(this.attachedMesh),this._captureOnPointerEnter&&ng(),null)}dispose(){this.detach()}releasePointerEvents(){this.attachedMesh&&oh(this.attachedMesh.uniqueId.toString())}capturePointerEvents(){this.attachedMesh&&ah(this.attachedMesh.uniqueId.toString(),this._captureCallback,this._releaseCallback)}},ag={CONTAIN:{wrapElement(e){let t=document.createElement(`div`);t.style.display=`flex`,t.style.justifyContent=`center`,t.style.alignItems=`center`;let n=document.createElement(`div`);return n.style.visibility=`hidden`,n.appendChild(e),t.appendChild(n),t},updateSize(e,t,n){let r=e.firstElementChild;e.style.width=`${t}px`,e.style.height=`${n}px`;let[i,a]=[r.offsetWidth,r.offsetHeight],o=Math.min(t/i,n/a);r.style.transform=`scale(${o})`,r.style.visibility=`visible`}},COVER:{wrapElement(e){let t=document.createElement(`div`);t.style.display=`flex`,t.style.justifyContent=`center`,t.style.alignItems=`center`,t.style.overflow=`hidden`;let n=document.createElement(`div`);return n.style.visibility=`hidden`,n.appendChild(e),t.appendChild(n),t},updateSize(e,t,n){let r=e.firstElementChild;e.style.width=`${t}px`,e.style.height=`${n}px`;let[i,a]=[r.offsetWidth,r.offsetHeight],o=Math.max(t/i,n/a);r.style.transform=`scale(${o})`,r.style.visibility=`visible`}},STRETCH:{wrapElement(e){let t=document.createElement(`div`);t.style.display=`flex`,t.style.justifyContent=`center`,t.style.alignItems=`center`;let n=document.createElement(`div`);return n.style.visibility=`hidden`,n.appendChild(e),t.appendChild(n),t},updateSize(e,t,n){let r=e.firstElementChild;e.style.width=`${t}px`,e.style.height=`${n}px`;let[i,a]=[r.offsetWidth,r.offsetHeight];r.style.transform=`scale(${t/i}, ${n/a})`,r.style.visibility=`visible`}},NONE:{wrapElement(e){return e},updateSize(e,t,n){e&&(e.style.width=`${t}px`,e.style.height=`${n}px`)}}};gn(),j();var og=class extends il{get isHtmlMesh(){return!0}get sourceWidth(){return this._sourceWidth}get sourceHeight(){return this._sourceHeight}constructor(e,t,{captureOnPointerEnter:n=!0,isCanvasOverlay:r=!1,fitStrategy:i=ag.NONE}={}){super(t,e),this._enabled=!1,this._ready=!1,this._isCanvasOverlay=!1,this._requiresUpdate=!0,this._inverseScaleMatrix=null,this._captureOnPointerEnter=!0,this._pointerEventCaptureBehavior=null,this._sourceWidth=null,this._sourceHeight=null,this._fitStrategy=ag.NONE,typeof document>`u`?B.Warn(`Creating an instance of an HtmlMesh with id ${t} outside of a browser.  The mesh will not be visible.`):(this._fitStrategy=i,this._isCanvasOverlay=r,this._createMask(),this._element=this._createElement(),this.setEnabled(!0),this._captureOnPointerEnter=n,this._pointerEventCaptureBehavior=new ig(this.capturePointerEvents.bind(this),this.releasePointerEvents.bind(this),{captureOnPointerEnter:this._captureOnPointerEnter}),this.addBehavior(this._pointerEventCaptureBehavior))}get width(){return this._width}get height(){return this._height}get element(){return this._element}get requiresUpdate(){return this._requiresUpdate}set captureOnPointerEnter(e){this._captureOnPointerEnter=e,this._pointerEventCaptureBehavior&&(this._pointerEventCaptureBehavior.captureOnPointerEnter=e)}dispose(){super.dispose(),this._element?.remove(),this._element=void 0,this._pointerEventCaptureBehavior&&=(this._pointerEventCaptureBehavior.dispose(),null)}_markAsUpdated(){this._requiresUpdate=!1}setContent(e,t,n){this._setAsReady(!1),this._sourceWidth=null,this._sourceHeight=null,this._element&&(this._width=t,this._height=n,this._requiresUpdate=!0,this.scaling.setAll(1),e&&(this._element.appendChild(this._fitStrategy.wrapElement(e)),this._updateScaleIfNecessary()),this.sourceWidth&&this.sourceHeight&&this._setAsReady(!0))}setEnabled(e){this._enabled=e,(!e||this._ready)&&this._doSetEnabled(e)}setContentSizePx(e,t){this._sourceWidth=e,this._sourceHeight=t,this._element&&this._element.firstElementChild&&(this._fitStrategy.updateSize(this._element.firstElementChild,e,t),this._updateScaleIfNecessary(),this.width&&this.height&&this._setAsReady(!0))}_setAsReady(e){this._ready=e,e?this._doSetEnabled(this._enabled):this._doSetEnabled(!1)}_doSetEnabled(e){this._element&&(e&&!this._worldMatrixUpdateObserver?this._worldMatrixUpdateObserver=this.onAfterWorldMatrixUpdateObservable.add(()=>{this._requiresUpdate=!0}):e||(this._worldMatrixUpdateObserver?.remove(),this._worldMatrixUpdateObserver=null),this._element.style.display=e?``:`none`,this._setElementzIndex(this.position.z*-1e4),super.setEnabled(e))}_updateScaleIfNecessary(){this.scaling.setAll(1),this._inverseScaleMatrix&&=(this.bakeTransformIntoVertices(this._inverseScaleMatrix),null);let e=this._width||1,t=this._height||1,n=w.Scaling(e,t,1);this.bakeTransformIntoVertices(n),this._inverseScaleMatrix=new w,n.invertToRef(this._inverseScaleMatrix)}_createMask(){_c({width:1,height:1}).applyToMesh(this);let e=this.getScene();this.checkCollisions=!0;let t=new mc(`${this.id}-mat`,e);this._isCanvasOverlay||(t.backFaceCulling=!1,t.disableColorWrite=!0,t.disableLighting=!0),this.material=t,this.material.freeze()}_setElementzIndex(e){this._element&&(this._element.style.zIndex=`${e}`)}capturePointerEvents(){this._element&&(this._element.style.pointerEvents=`auto`,document.getElementsByTagName(`body`)[0].style.pointerEvents=`none`)}releasePointerEvents(){this._element&&(document.getElementsByTagName(`body`)[0].style.pointerEvents=`auto`,this._element.style.pointerEvents=`none`)}_createElement(){if(typeof document>`u`)return;let e=document.createElement(`div`);return e.id=this.id,e.style.backgroundColor=this._isCanvasOverlay?`transparent`:`#000`,e.style.zIndex=`1`,e.style.position=`absolute`,e.style.pointerEvents=`none`,e.style.backfaceVisibility=`hidden`,e}};se(),x(),et(),ni(),ue(),ut(),ct(),n(),de(),cr();var Z;{let e=Z||={};e[e.SPACE=32]=`SPACE`,e[e.TOFU=65532]=`TOFU`}var sg=class{constructor(e,t,n){this._chars=new Map,this._kernings=new Map,this._font=JSON.parse(e),this._font.pages=[t],this._font.chars.forEach(e=>this._chars.set(e.id,e)),this._font.kernings.forEach(e=>{let t=this._kernings.get(e.first);t||(t=new Map,this._kernings.set(e.first,t)),t.set(e.second,e.amount)}),this._charsRegex=RegExp(`[${this._font.chars.map(e=>e.char.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,`\\$&`)).join(``)}]`,`g`),this._updateFallbacks(),this.scale=1/this._font.info.size,this.textures=this._font.pages.map(e=>{let t=new el(e,n,{noMipmap:!1,invertY:!1});return t.anisotropicFilteringLevel=16,t})}dispose(){for(let e of this.textures)e.dispose();this.textures.length=0}_updateFallbacks(){this._chars.has(Z.SPACE)||this._chars.set(Z.SPACE,{id:Z.SPACE,x:0,y:0,width:0,height:0,xoffset:0,yoffset:0,xadvance:this._font.info.size*.5,page:-1,chnl:-1,index:-1,char:` `}),this._chars.has(Z.TOFU)||this._chars.set(Z.TOFU,{id:Z.TOFU,x:0,y:0,width:this._font.info.size,height:this._font.info.size,xoffset:0,yoffset:0,xadvance:this._font.info.size*.5,page:-1,chnl:-1,index:-1,char:`￿`})}_getChar(e){return this._chars.get(e)||this._chars.get(Z.TOFU)}_getKerning(e,t){return this._kernings.get(e)?.get(t)||0}_unsupportedChars(e){return e.replace(this._charsRegex,``)}},cg={maxWidth:1/0,lineHeight:1,letterSpacing:1,tabSize:4,whiteSpace:`pre-line`,textAlign:`center`,translate:{x:-.5,y:-.5}},lg=class{get lineHeight(){return this.fontAsset._font.common.lineHeight*this.options.lineHeight}constructor(e,t,n){this.text=e,this.fontAsset=t,this.options={...cg,...n};let{paragraph:r,lines:i,glyphs:a,width:o,height:s}=this.options.customLayoutEngine?this.options.customLayoutEngine(e,this.options):this._computeMetrics(e);this.paragraph=r,this.lines=i,this.glyphs=a,this.width=o,this.height=s}_computeMetrics(e){let t=this._collapse(e),n=this._breakLines(t).map(e=>e.trim()),r=[];for(let e of n)r.push(...this._wrap(e,r.length));let i=Math.max(...r.map(e=>e.width)),a=this.lineHeight*r.length;(this.options.textAlign!==`left`||this.options.translate)&&r.forEach(e=>{let t=(()=>{switch(this.options.textAlign){case`right`:return i-e.width;case`center`:return(i-e.width)/2;default:return 0}})(),n=this.options.translate?this.options.translate.x*i:0,r=this.options.translate?this.options.translate.y*a:0;for(let i of e.glyphs)i.x+=t,i.x+=n,i.y+=r});let o=r.flatMap(e=>e.glyphs);return{paragraph:n.join(`
`),lines:r,glyphs:o,width:i,height:a}}_breakLines(e){return e.split(`
`)}_collapse(e){return e.replace(/\t/g,` `.repeat(this.options.tabSize)).replace(/ +/g,` `)}_wrap(e,t=0){let n=[],r=t,i=[],a=0,o=0,s,c=0,l=c,u=()=>{n.push({text:e.slice(c,l),glyphs:i,start:c,end:l,width:o})};for(;l<e.length;){let t=l,n=e.charCodeAt(t),d=this.fontAsset._getChar(n),f=d.width,p=s?this.fontAsset._getKerning(s.id,d.id):0;a+=p;let m=a+f,h=d.xadvance+this.options.letterSpacing,g=a+h,_=g>this.options.maxWidth||m>this.options.maxWidth;_&&(u(),r++,s=void 0,o=a=0,c=l,l=c+1,i=[]);let v=a,y=r*this.lineHeight;i.push({char:d,line:r,position:i.length,x:v,y}),_?a=h:(s=d,a=g,o=m,l++)}return i.length>0&&u(),n}};st(),g(),fe();var ug=class e{get parent(){return this._parent}set parent(e){this._parent=e}get transformMatrix(){return this._transformMatrix}set transformMatrix(e){this._transformMatrix=e}get characterCount(){return this._charMatrices.length/16}constructor(e,t=0,n){this._useVAO=!1,this._vertexBuffers={},this._charMatrices=[],this._charUvs=[],this._isDirty=!0,this._baseLine=0,this._scalingMatrix=new W,this._fontScaleMatrix=new W,this._offsetMatrix=new W,this._translationMatrix=new W,this._baseMatrix=new W,this._scaledMatrix=new W,this._localMatrix=new W,this._finalMatrix=new W,this._lineMatrix=new W,this._parentWorldMatrix=new W,this.color={r:1,g:1,b:1,a:1},this.strokeColor={r:1,g:1,b:1,a:1},this.strokeInsetWidth=0,this.strokeOutsetWidth=0,this.thicknessControl=0,this._parent=null,this._transformMatrix=new W,this.isBillboard=!1,this.isBillboardScreenProjected=!1,this.ignoreDepthBuffer=!1,this.writeToDepthBuffer=!1,this._engine=e,this._shaderLanguage=t,this._font=n,this._baseLine=n._font.common.lineHeight*n.scale,this._useVAO=e.getCaps().vertexArrayObject&&!e.disableVertexArrayObjects;let r=new Float32Array([0,0,1,0,0,1,1,1]);this._spriteBuffer=new ii(e,r,!1,2),this._vertexBuffers.offsets=this._spriteBuffer.createVertexBuffer(`offsets`,0,2),this._resizeBuffers(128)}_resizeBuffers(e){this._vertexArrayObject&&=(this._engine.releaseVertexArrayObject(this._vertexArrayObject),null),this._worldBuffer&&=(this._worldBuffer.dispose(),null),this._uvBuffer&&=(this._uvBuffer.dispose(),null),this._worldBuffer=new ii(this._engine,new Float32Array(e*16),!0,16),this._vertexBuffers.world0=this._worldBuffer.createVertexBuffer(`world0`,0,4,16,!0),this._vertexBuffers.world1=this._worldBuffer.createVertexBuffer(`world1`,4,4,16,!0),this._vertexBuffers.world2=this._worldBuffer.createVertexBuffer(`world2`,8,4,16,!0),this._vertexBuffers.world3=this._worldBuffer.createVertexBuffer(`world3`,12,4,16,!0),this._uvBuffer=new ii(this._engine,new Float32Array(e*4),!0,4),this._vertexBuffers.uvs=this._uvBuffer.createVertexBuffer(`uvs`,0,4,4,!0)}_setShaders(e,t){this._drawWrapperBase?.dispose(),this._drawWrapperBase=new li(this._engine),this._drawWrapperBase.drawContext&&(this._drawWrapperBase.drawContext.useInstancing=!0),this._drawWrapperBase.effect=this._engine.createEffect({vertexSource:e,fragmentSource:t},[`offsets`,`world0`,`world1`,`world2`,`world3`,`uvs`],[`parentWorld`,`view`,`projection`,`uColor`,`thickness`,`uStrokeColor`,`uStrokeInsetWidth`,`uStrokeOutsetWidth`,`mode`,`transform`,`uDepthWrite`],[`fontAtlas`],``,void 0,void 0,void 0,void 0,this._shaderLanguage),this._drawWrapperBase.effect._refCount++}addParagraph(e,t,n){let r=new lg(e,this._font,t),i=this._font.scale,o=this._font._font.common.scaleW,s=this._font._font.common.scaleH,c=r.glyphs.filter(e=>e.char.page>=0),l=n;if(!l){let e=r.lineHeight*i,t=r.lines.length*e/2;a(0,this._baseLine-t,0,this._lineMatrix),l=this._lineMatrix}he(i,i,1,this._fontScaleMatrix),a(.5,-.5,0,this._offsetMatrix);let u=this._charUvs.length,d=this._charMatrices.length;c.forEach((e,t)=>{this._charUvs[u+t*4+0]=e.char.x/o,this._charUvs[u+t*4+1]=e.char.y/s,this._charUvs[u+t*4+2]=e.char.width/o,this._charUvs[u+t*4+3]=e.char.height/s;let n=e.x+e.char.xoffset,r=1-(e.y+e.char.yoffset);he(e.char.width,e.char.height,1,this._scalingMatrix),ht(this._offsetMatrix,this._scalingMatrix,this._baseMatrix),a(n*i,r*i,0,this._translationMatrix),ht(this._baseMatrix,this._fontScaleMatrix,this._scaledMatrix),ht(this._scaledMatrix,this._translationMatrix,this._localMatrix),ht(this._localMatrix,l,this._finalMatrix),ne(this._finalMatrix,this._charMatrices,d+t*16)}),this._isDirty=!0,this._baseLine-=r.lineHeight*i*r.lines.length}clearParagraphs(){this._charMatrices.length=0,this._charUvs.length=0,this._baseLine=0,this._isDirty=!0}render(e,t){let n=this._drawWrapperBase,r=n.effect;if(!r.isReady())return;let i=this._engine;i.setState(!1),i.enableEffect(n),this.ignoreDepthBuffer&&i.setDepthBuffer(!1),this._parent?dt(this._parent.getWorldMatrix(),this._parentWorldMatrix):lt(this._parentWorldMatrix),r.setInt(`mode`,this.isBillboard?this.isBillboardScreenProjected?2:1:0),r.setMatrix(`parentWorld`,this._parentWorldMatrix),r.setMatrix(`view`,e),r.setMatrix(`projection`,t),r.setMatrix(`transform`,this.transformMatrix),r.setTexture(`fontAtlas`,this._font.textures[0]),r.setDirectColor4(`uColor`,this.color),r.setDirectColor4(`uStrokeColor`,this.strokeColor),r.setFloat(`thickness`,this.thicknessControl*.9),r.setFloat(`uStrokeInsetWidth`,this.strokeInsetWidth),r.setFloat(`uStrokeOutsetWidth`,this.strokeOutsetWidth);let a=this.writeToDepthBuffer&&!this.ignoreDepthBuffer;r.setFloat(`uDepthWrite`,+!!a);let o=this._charMatrices.length/16;this._isDirty&&(this._isDirty=!1,this._worldBuffer.getBuffer().capacity/4<o*16&&this._resizeBuffers(o),this._worldBuffer.update(this._charMatrices),this._uvBuffer.update(this._charUvs)),this._useVAO?(this._vertexArrayObject||=i.recordVertexArrayObject(this._vertexBuffers,null,r),i.bindVertexArrayObject(this._vertexArrayObject,null)):i.bindBuffers(this._vertexBuffers,null,r);let s=a&&i.currentSampleCount>1,c=i.getAlphaToCoverage();s&&i.setAlphaToCoverage(!0),i.setAlphaMode(s?O.ALPHA_REPLACE_COLOR:O.ALPHA_COMBINE,a),a&&i.setDepthWrite(!0),i.drawArraysType(O.MATERIAL_TriangleStripDrawMode,0,4,o),s&&i.setAlphaToCoverage(c),i.unbindInstanceAttributes(),i.setAlphaMode(O.ALPHA_DISABLE),this.ignoreDepthBuffer&&i.setDepthBuffer(!0)}dispose(){this._worldBuffer&&=(this._worldBuffer.dispose(),null),this._uvBuffer&&=(this._uvBuffer.dispose(),null),this._spriteBuffer&&=(this._spriteBuffer.dispose(),null),this._vertexArrayObject&&=(this._engine.releaseVertexArrayObject(this._vertexArrayObject),null)}static async CreateTextRendererAsync(t,n){if(n.isWebGPU){let{RegisterEnginesWebGPUExtensionsEngineAlphaToCoverage:e}=await d(async()=>{let{RegisterEnginesWebGPUExtensionsEngineAlphaToCoverage:e}=await import(`./babylon-accessibility-CXfkd7Z-.js`).then(e=>(e.Ca(),e.Sa));return{RegisterEnginesWebGPUExtensionsEngineAlphaToCoverage:e}},__vite__mapDeps([0,1,2]),import.meta.url);e()}else{let{RegisterEnginesExtensionsEngineAlphaToCoverage:e}=await d(async()=>{let{RegisterEnginesExtensionsEngineAlphaToCoverage:e}=await import(`./babylon-accessibility-CXfkd7Z-.js`).then(e=>(e.ff(),e.df));return{RegisterEnginesExtensionsEngineAlphaToCoverage:e}},__vite__mapDeps([0,1,2]),import.meta.url);e()}if(!n.getCaps().instancedArrays||!n._features.supportSpriteInstancing)throw Error(`Instanced arrays are required for MSDF text rendering.`);let r=0,i,a;n.isWebGPU?(r=1,i=(await d(async()=>{let{msdfVertexShaderWGSL:e}=await Promise.resolve().then(()=>t_);return{msdfVertexShaderWGSL:e}},void 0,import.meta.url)).msdfVertexShaderWGSL.shader,a=(await d(async()=>{let{msdfPixelShaderWGSL:e}=await Promise.resolve().then(()=>a_);return{msdfPixelShaderWGSL:e}},void 0,import.meta.url)).msdfPixelShaderWGSL.shader):(i=(await d(async()=>{let{msdfVertexShader:e}=await Promise.resolve().then(()=>dg);return{msdfVertexShader:e}},void 0,import.meta.url)).msdfVertexShader.shader,a=(await d(async()=>{let{msdfPixelShader:e}=await Promise.resolve().then(()=>hg);return{msdfPixelShader:e}},void 0,import.meta.url)).msdfPixelShader.shader);let o=new e(n,r,t);return o._setShaders(i,a),o}},dg=e({msdfVertexShader:()=>mg});F();var fg=`msdfVertexShader`,pg=`#define BILLBOARD 1
#define BILLBOARDSCREENPROJECTED 2
attribute vec2 offsets;attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;attribute vec4 uvs;uniform mat4 transform;uniform mat4 parentWorld;uniform mat4 view;uniform mat4 projection;uniform vec3 center;uniform int mode;varying vec2 atlasUV;void main(void) {mat4 world=mat4(world0,world1,world2,world3);vec4 worldPos=transform*(world*vec4(offsets.xy-vec2(0.5,0.5),0.,1.0));if (mode>=BILLBOARD) {vec3 viewPos=(view*parentWorld*vec4(0.,0.,0.,1.0)).xyz; 
if (mode==BILLBOARDSCREENPROJECTED) {viewPos.x/=viewPos.z;viewPos.y/=viewPos.z;viewPos.z=1.0;}
gl_Position=projection*vec4(viewPos+worldPos.xyz,1.0); } else {vec3 viewPos=(view*parentWorld*worldPos).xyz; 
gl_Position=projection*vec4(viewPos,1.0); }
atlasUV=vec2(uvs.x+offsets.x*uvs.z,uvs.y+(1.0-offsets.y)*uvs.w);}`;A.ShadersStore[fg]||(A.ShadersStore[fg]=pg);var mg={name:fg,shader:pg},hg=e({msdfPixelShader:()=>e_});F();var gg=`msdfPixelShader`,_g=`#extension GL_OES_standard_derivatives : enable
precision highp float;uniform sampler2D fontAtlas;uniform vec4 uColor;uniform vec4 uStrokeColor;uniform float uStrokeInsetWidth;uniform float uStrokeOutsetWidth;uniform float thickness;uniform float uDepthWrite;varying vec2 atlasUV;float median(vec3 msdf) {return max(min(msdf.r,msdf.g),min(max(msdf.r,msdf.g),msdf.b));}
void main(void)
{vec3 s=texture2D(fontAtlas,atlasUV).rgb;float sigDist=median(s)-0.5+thickness;float alpha=clamp(sigDist/max(fwidth(sigDist),1e-5)+0.5,0.0,1.0);float sigDistOutset=sigDist+uStrokeOutsetWidth*0.5;float sigDistInset=sigDist-uStrokeInsetWidth*0.5;float outset=clamp(sigDistOutset/max(fwidth(sigDistOutset),1e-5)+0.5,0.0,1.0);float inset=1.0-clamp(sigDistInset/max(fwidth(sigDistInset),1e-5)+0.5,0.0,1.0);float border=outset*inset;if (uDepthWrite>0.5 && max(alpha,border)<=0.0) {discard;}
vec4 filledFragColor=vec4(uColor.rgb,alpha*uColor.a);vec4 strokedFragColor=vec4(uStrokeColor.rgb,border*uStrokeColor.a);gl_FragColor=mix(filledFragColor,strokedFragColor,border);}`;A.ShadersStore[gg]||(A.ShadersStore[gg]=_g);var e_={name:gg,shader:_g},t_=e({msdfVertexShaderWGSL:()=>i_});F();var n_=`msdfVertexShader`,r_=`#define BILLBOARD 1
#define BILLBOARDSCREENPROJECTED 2
attribute offsets: vec2f;attribute world0: vec4f;attribute world1: vec4f;attribute world2: vec4f;attribute world3: vec4f;attribute uvs: vec4f;uniform transform: mat4x4f;uniform parentWorld: mat4x4f;uniform view: mat4x4f;uniform projection: mat4x4f;uniform mode: u32;varying atlasUV: vec2f;@vertex
fn main(input: VertexInputs)->FragmentInputs {let world=mat4x4<f32>(input.world0,input.world1,input.world2,input.world3);let localOffset=vec4<f32>(input.offsets-vec2<f32>(0.5,0.5),0.0,1.0);let worldPos=uniforms.transform*world*localOffset;if (uniforms.mode>=BILLBOARD) { 
var viewPos=(uniforms.view*uniforms.parentWorld*vec4f(0.,0.,0.,1.0)).xyz;if (uniforms.mode==BILLBOARDSCREENPROJECTED) {viewPos=vec3f(viewPos.x/viewPos.z,viewPos.y/viewPos.z,1.0);} 
vertexOutputs.position=uniforms.projection*vec4<f32>(viewPos+worldPos.xyz,1.0);} else { 
let viewPos=(uniforms.view*uniforms.parentWorld*worldPos).xyz;vertexOutputs.position=uniforms.projection*vec4<f32>(viewPos,1.0);}
vertexOutputs.atlasUV=vec2<f32>(
input.uvs.x+input.offsets.x*input.uvs.z,
input.uvs.y+(1.0-input.offsets.y)*input.uvs.w
);}`;A.ShadersStoreWGSL[n_]||(A.ShadersStoreWGSL[n_]=r_);var i_={name:n_,shader:r_},a_=e({msdfPixelShaderWGSL:()=>c_});F();var o_=`msdfPixelShader`,s_=`var fontAtlas: texture_2d<f32>;var fontAtlasSampler: sampler;uniform uColor: vec4f;uniform thickness: f32;uniform uStrokeColor: vec4f;uniform uStrokeInsetWidth: f32;uniform uStrokeOutsetWidth: f32;uniform uDepthWrite: f32;varying atlasUV: vec2f;fn median(msdf: vec3<f32>)->f32 {let a=min(msdf.r,msdf.g);let b=max(msdf.r,msdf.g);return max(a,min(b,msdf.b));}
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {let s=textureSample(fontAtlas,fontAtlasSampler,input.atlasUV).rgb;let sigDist=median(s)-0.5+uniforms.thickness;let afwidth=max(length(vec2<f32>(dpdx(sigDist),dpdy(sigDist))),1e-5);let alpha=clamp(sigDist/afwidth+0.5,0.0,1.0);let sigDistOutset=sigDist+uniforms.uStrokeOutsetWidth*0.5;let sigDistInset=sigDist-uniforms.uStrokeInsetWidth*0.5;let afwidthOutset=max(length(vec2<f32>(dpdx(sigDistOutset),dpdy(sigDistOutset))),1e-5);let afwidthInset=max(length(vec2<f32>(dpdx(sigDistInset),dpdy(sigDistInset))),1e-5);let outset=clamp(sigDistOutset/afwidthOutset+0.5,0.0,1.0);let inset=1.0-clamp(sigDistInset/afwidthInset+0.5,0.0,1.0);let border=outset*inset;if (uniforms.uDepthWrite>0.5 && max(alpha,border)<=0.0) {discard;}
let filledFragColor=vec4<f32>(uniforms.uColor.rgb,alpha*uniforms.uColor.a);let strokedFragColor=vec4<f32>(uniforms.uStrokeColor.rgb,border*uniforms.uStrokeColor.a);fragmentOutputs.color=mix(filledFragColor,strokedFragColor,border);}`;A.ShadersStoreWGSL[o_]||(A.ShadersStoreWGSL[o_]=s_);var c_={name:o_,shader:s_};st(),j(),fe();var l_=[`multiTextureCompositeAlphaBlend`,`multiTextureCompositeAlphaMax`,`multiTextureCompositeAdd`,`multiTextureCompositeMultiply`,`multiTextureCompositeSubtract`,`multiTextureCompositeScreen`],u_=[`ALPHA_BLEND`,`ALPHA_MAX`,`ADD`,`MULTIPLY`,`SUBTRACT`,`SCREEN`],d_=4,f_=2e3,p_=!1;function m_(){p_||(p_=!0,ti(),en())}var h_=class e extends nd{get composite(){return this._compositeInternal}get layerCount(){return this._layerCount}get arrayTexture(){return this._arrayTexture}getInternalTexture(){return this.composite.getInternalTexture()}isReady(){return this.composite.isReady()}_renderComposite(){this.composite.isReady(),this.composite.executeWhenReady(()=>{this._disposed||this.composite.render()})}getSize(){return this.composite.getSize()}getBaseSize(){return this.composite.getBaseSize()}get samplingMode(){return this.composite.samplingMode}updateSamplingMode(e,t=!1){this.composite.updateSamplingMode(e,t)}readPixels(e,t,n,r,i,a,o,s,c){return this.composite.readPixels(e,t,n,r,i,a,o,s,c)}_readPixelsSync(e,t,n,r,i){return this.composite._readPixelsSync(e,t,n,r,i)}get textureFormat(){return this.composite.textureFormat}get textureType(){return this.composite.textureType}constructor(e,t,n,r){super(n),this.onLoadObservable=new I,this._pollTimer=null,this._pollInFlight=!1,this._disposed=!1,this._mipSuppressCount=0,m_();let i=!1,a=!1;try{let o=n.getEngine();if(!o||!o.isWebGPU&&o.webGLVersion<2)throw Error(`MultiTexture requires WebGL2 (TEXTURE_2D_ARRAY + sampler2DArray) or WebGPU. This context is WebGL1 or unavailable. Create the engine with WebGL2 enabled, e.g. new Engine(canvas, { webglVersion: 2 }).`);if(!Number.isInteger(r.width)||r.width<=0||!Number.isInteger(r.height)||r.height<=0)throw Error(`MultiTexture: width and height must be positive integers.`);let s=o.getCaps().texture2DArrayMaxLayerCount;if(r.maxLayers!==void 0&&(!Number.isInteger(r.maxLayers)||r.maxLayers<1))throw Error(`MultiTexture: maxLayers must be a positive integer (got ${r.maxLayers}).`);if(r.maxLayers===void 0&&t.length===0)throw Error(`MultiTexture: urls is empty; pass options.maxLayers (positive integer, <= device limit ${s}) to define the array depth.`);if(r.maxLayers!==void 0&&r.maxLayers<t.length)throw Error(`MultiTexture: maxLayers (${r.maxLayers}) must be >= urls.length (${t.length}).`);let c=r.blendMode??g_.ALPHA_BLEND,l=r.maxLayers??t.length;if(l>s)throw Error(`MultiTexture: array depth ${l} exceeds the device limit texture2DArrayMaxLayerCount (${s}). Pass a smaller maxLayers (or fewer urls) or use a device with a higher limit.`);let u=Math.max(1,Math.round(r.width*(r.rttScale??1))),f=Math.max(1,Math.round(r.height*(r.rttScale??1))),p=r.generateMipMaps??!1,m=+!!o.isWebGPU,h={shaderLanguage:m,extraInitializationsAsync:async()=>{m===1?await Promise.all([d(()=>Promise.resolve().then(()=>cy),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>fy),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>iy),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>gy),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>o2),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>n2),void 0,import.meta.url)]):await Promise.all([d(()=>Promise.resolve().then(()=>nv),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ov),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>g0),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>uv),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>ey),void 0,import.meta.url),d(()=>Promise.resolve().then(()=>mv),void 0,import.meta.url)])}};this._compositeInternal=new ce(e,{width:u,height:f},l_[c],n,{...h,skipSceneRegistration:!0},!1,!1,O.TEXTURETYPE_UNSIGNED_BYTE),i=!0,this.name=e,this.isRenderTarget=!0,this._mtOptions={...r,maxLayers:l,blendMode:c,generateMipMaps:p,samplingMode:r.samplingMode??el.TRILINEAR_SAMPLINGMODE,premultiplyAlpha:r.premultiplyAlpha??!1,fit:r.fit??`resize`,rttScale:r.rttScale??1,watch:r.watch??!1,pollInterval:r.pollInterval??f_},this._maxLayers=l,this._deviceMaxLayerCap=s,this._blendMode=c,this._arrayTexture=new ft(null,r.width,r.height,l,O.TEXTUREFORMAT_RGBA,n,p,!1,r.samplingMode??el.TRILINEAR_SAMPLINGMODE,O.TEXTURETYPE_UNSIGNED_BYTE),this._arrayTexture.name=`${this.name}_2DArray`,a=!0,this._layers=t.map(e=>this._createLayerEntry(e)),this._layerCount=this._layers.length,this.urls=t.slice(),this.pixels=Array(this._layerCount).fill(null),this.composite.defines=this._buildDefines(u_[c]),this.composite.setTexture(`uLayers`,this._arrayTexture),this.composite.setInt(`uLayerCount`,this._layerCount);let g=null;if(typeof OffscreenCanvas<`u`?g=new OffscreenCanvas(r.width,r.height):typeof document<`u`&&(g=document.createElement(`canvas`),g.width=r.width,g.height=r.height),!g)throw Error(`MultiTexture: no 2D canvas surface available (requires DOM or OffscreenCanvas).`);this._canvas=g,this._ctx=g.getContext(`2d`,{willReadFrequently:!0})??null,this._initialize()}catch(e){if(i)try{this._compositeInternal.dispose()}catch{}if(a)try{this._arrayTexture.dispose()}catch{}if(n.textures){let e=n.textures.indexOf(this);e>=0&&(n.textures.splice(e,1),n.onTextureRemovedObservable.notifyObservers(this))}throw e}}get blendMode(){return this._blendMode}set blendMode(e){e!==this._blendMode&&(this._blendMode=e,this.composite.setFragment(l_[e]),this.composite.defines=this._buildDefines(u_[e]),this._renderComposite())}async updateLayerAsync(e,t){if(!Number.isInteger(e)||e<0||e>=this._layerCount)throw RangeError(`MultiTexture: layer index ${e} out of range [0, ${this._layerCount}).`);let n=this._layers[e];n.url=t,n.etag=null,n.lastModified=null,n.warnedLoadFailure=!1,this.urls[e]=t,await this._loadEntryOrThrow(n)}async addLayerAsync(e){let t=this._layerCount,n;this._suppressArrayMips();try{t>=this._maxLayers&&this._growArray(),n=this._pushLayerEntry(e),this.composite.setInt(`uLayerCount`,this._layerCount)}catch(e){throw this._generateArrayMips(),this._reportError(e),e}try{await this._loadEntryOrThrow(n)}finally{this._generateArrayMips()}return t}async insertLayerAsync(e,t){if(!Number.isInteger(e)||e<0||e>this._layerCount)throw RangeError(`MultiTexture: layer index ${e} out of range [0, ${this._layerCount}].`);let n;this._suppressArrayMips();try{this._layerCount+1>this._maxLayers&&this._growArray(),n=this._createLayerEntry(t),this._layers.splice(e,0,n),this.pixels.splice(e,0,null),this.urls.splice(e,0,t),this._layerCount++;for(let t=this._layerCount-1;t>e;t--)this._reuploadSlot(t);this.composite.setInt(`uLayerCount`,this._layerCount),this._renderComposite()}catch(e){throw this._generateArrayMips(),this._reportError(e),e}try{await this._loadEntryOrThrow(n)}finally{this._generateArrayMips()}return e}async removeLayerAsync(e){if(!Number.isInteger(e)||e<0||e>=this._layerCount)throw RangeError(`MultiTexture: layer index ${e} out of range [0, ${this._layerCount}).`);let t=this._layers.splice(e,1)[0];this.pixels.splice(e,1),this.urls.splice(e,1),t.bitmap&&t.bitmap.close(),this._layerCount--,this._suppressArrayMips();try{for(let t=e;t<this._layerCount;t++)this._reuploadSlot(t);this._clearLayerSlot(this._arrayTexture,this._layerCount),this.composite.setInt(`uLayerCount`,this._layerCount),this._renderComposite()}finally{this._generateArrayMips()}}dispose(){if(!this._disposed){this._disposed=!0,this._pollTimer!==null&&(clearInterval(this._pollTimer),this._pollTimer=null);for(let e=0;e<this._layers.length;e++){let t=this._layers[e];t.bitmap&&=(t.bitmap.close(),null)}for(let e=0;e<this.pixels.length;e++)this.pixels[e]=null;this._layers.length=0,this._canvas=null,this._ctx=null,this._arrayTexture.dispose(),this.composite.dispose(),super.dispose()}}clone(){let t=new e(this.name,this.urls.slice(),this.getScene(),{width:this._mtOptions.width,height:this._mtOptions.height,maxLayers:this._maxLayers,blendMode:this._blendMode,generateMipMaps:this._mtOptions.generateMipMaps,samplingMode:this._mtOptions.samplingMode,premultiplyAlpha:this._mtOptions.premultiplyAlpha,fit:this._mtOptions.fit,rttScale:this._mtOptions.rttScale,watch:this._mtOptions.watch,pollInterval:this._mtOptions.pollInterval});return t.hasAlpha=this.hasAlpha,t.level=this.level,t.coordinatesMode=this.coordinatesMode,t}serialize(e=!1){throw Error(`MultiTexture: serialize() is not supported. The scene loader has no MultiTexture parser (urls, capacity, blend mode and watch options cannot round-trip). Use clone() for an in-memory copy, or persist your urls/options to rebuild it.`)}_buildDefines(e){return`#define MULTITEXTURE_MAXLAYERS `+this._deviceMaxLayerCap+`
#define MULTITEXTURE_WIDTH `+this._mtOptions.width+`
#define MULTITEXTURE_HEIGHT `+this._mtOptions.height+`
#define MULTITEXTURE_BLEND_`+e+(this._mtOptions.premultiplyAlpha?`
#define MULTITEXTURE_PREMULTIPLY`:``)}_bitmapOptions(){let e={premultiplyAlpha:this._mtOptions.premultiplyAlpha?`premultiply`:`none`};return this._mtOptions.fit===`resize`&&this._mtOptions.premultiplyAlpha&&(e.resizeWidth=this._mtOptions.width,e.resizeHeight=this._mtOptions.height,e.resizeQuality=`high`),e}_reportError(e){let t=String(e?.message??e);B.Error(t),this._mtOptions.onError?.(t,e)}_createLayerEntry(e){return{url:e,etag:null,lastModified:null,bitmap:null,loaded:!1,generation:0,warnedLoadFailure:!1}}async _loadEntryOrThrow(e){try{await this._loadEntry(e)}catch(e){throw this._reportError(e),e}}async _loadEntryAndReport(e){try{await this._loadEntry(e)}catch(e){this._reportError(e)}}_warnWatchFailure(e,t){if(e.warnedLoadFailure)return;let n=this._layers.indexOf(e);if(n===-1)return;e.warnedLoadFailure=!0;let r=`MultiTexture: watched layer ${n} (${e.url}) ${t}`;B.Error(r),this._mtOptions.onError?.(r)}_uploadToLayer(e,t,n){if(this._mtOptions.premultiplyAlpha){rt(e,n,t,{premultiplyAlpha:!0});return}let r=this._canvas,i=this._ctx;r&&i&&(n.width!==this._mtOptions.width||n.height!==this._mtOptions.height)?(i.clearRect(0,0,this._mtOptions.width,this._mtOptions.height),i.drawImage(n,0,0,this._mtOptions.width,this._mtOptions.height),rt(e,r,t,{premultiplyAlpha:!1})):rt(e,n,t,{premultiplyAlpha:!1})}_reuploadSlot(e,t=this._arrayTexture){let n=this._layers[e].bitmap;n===null?this._clearLayerSlot(t,e):this._uploadToLayer(t,e,n)}_clearLayerSlot(e,t){this._canvas&&this._ctx&&(this._ctx.clearRect(0,0,this._mtOptions.width,this._mtOptions.height),rt(e,this._canvas,t,{premultiplyAlpha:!1}))}async _loadEntry(e){if(this._disposed)return;let t=++e.generation,n=e.url,r=await fetch(n);if(!r.ok)throw Error(`MultiTexture: failed to fetch ${n}: ${r.status} ${r.statusText}`);let i=r.headers.get(`etag`),a=r.headers.get(`last-modified`),o=await r.blob(),s=await createImageBitmap(o,this._bitmapOptions());if(this._mtOptions.fit===`strict`){let t=s.width,r=s.height;if(t!==this._mtOptions.width||r!==this._mtOptions.height){s.close();let i=this._layers.indexOf(e);throw Error(`MultiTexture: layer ${i} (${n}) is ${t}x${r}, expected ${this._mtOptions.width}x${this._mtOptions.height}. Use fit: "resize" to auto-scale.`)}}this._uploadBitmap(e,s,{etag:i,lastModified:a,generation:t})}_uploadBitmap(e,t,n){if(this._disposed){t.close();return}let r=this._layers.indexOf(e);r===-1||e.generation!==n.generation?t.close():(this._uploadToLayer(this._arrayTexture,r,t),this._canvas&&this._ctx?(this._ctx.clearRect(0,0,this._mtOptions.width,this._mtOptions.height),this._ctx.drawImage(t,0,0,this._mtOptions.width,this._mtOptions.height),this.pixels[r]=this._ctx.getImageData(0,0,this._mtOptions.width,this._mtOptions.height).data.slice()):this.pixels[r]=null,e.bitmap!==null&&e.bitmap.close(),e.bitmap=t,e.loaded=!0,e.etag=n.etag,e.lastModified=n.lastModified,e.warnedLoadFailure=!1,this._renderComposite())}async _initialize(){try{if(this._disposed)return;this._suppressArrayMips();let e=this._layers.slice(),t=0,n=e.length,r=async()=>{let r;for(;(r=t++)<n;)await this._loadEntryAndReport(e[r])},i=[];for(let e=0;e<d_;e++)i.push(r());await Promise.all(i),this._disposed||(this.onLoadObservable.notifyObservers(this),this._mtOptions.onLoad?.(),this._renderComposite()),this._mtOptions.watch&&this._startPolling()}catch(e){this._reportError(e)}finally{this._generateArrayMips()}}_pushLayerEntry(e){let t=this._createLayerEntry(e);return this._layers.push(t),this.pixels.push(null),this.urls.push(e),this._layerCount++,t}_growArray(){let e=this.getScene(),t=this._maxLayers*2;if(t>this._deviceMaxLayerCap)throw RangeError(`MultiTexture: cannot grow the array from depth ${this._maxLayers} to ${t}: the device limit texture2DArrayMaxLayerCount is ${this._deviceMaxLayerCap}. Remove a layer, or recreate the MultiTexture with a larger options.maxLayers (<= ${this._deviceMaxLayerCap}) to allow more growth headroom.`);let n=new ft(null,this._mtOptions.width,this._mtOptions.height,t,O.TEXTUREFORMAT_RGBA,e,this._mtOptions.generateMipMaps??!1,!1,this._mtOptions.samplingMode??el.TRILINEAR_SAMPLINGMODE,O.TEXTURETYPE_UNSIGNED_BYTE),r=n.getInternalTexture();(this._mtOptions.generateMipMaps??!1)&&r&&(r.generateMipMaps=!1);for(let e=0;e<this._layerCount;e++)this._reuploadSlot(e,n);this._arrayTexture.dispose(),this._arrayTexture=n,this.composite.setTexture(`uLayers`,n),this._maxLayers=t,this._renderComposite()}_suppressArrayMips(){if(!(this._mtOptions.generateMipMaps??!1)||this._disposed)return;let e=this._arrayTexture.getInternalTexture();e&&(e.generateMipMaps=!1),this._mipSuppressCount++}_generateArrayMips(){if(this._mipSuppressCount>0&&this._mipSuppressCount--,this._mipSuppressCount>0||!(this._mtOptions.generateMipMaps??!1)||this._disposed)return;let e=this._arrayTexture.getInternalTexture();e&&(e.generateMipMaps=!0,this.getScene().getEngine().generateMipmaps(e))}_startPolling(){this._pollTimer!==null||this._disposed||(this._pollTimer=setInterval(()=>{this._poll()},this._mtOptions.pollInterval))}async _poll(){if(this._pollInFlight)return;if(this._pollInFlight=!0,this._disposed||typeof document<`u`&&document.visibilityState===`hidden`){this._pollInFlight=!1;return}let e=this._layers.slice(),t=0,n=e.length,r=async()=>{let r;for(;(r=t++)<n;){let t=e[r];try{if(t.etag===null&&t.lastModified===null){try{await this._loadEntry(t)}catch(e){this._warnWatchFailure(t,`failed to load: ${String(e?.message??e)}`)}continue}let e=await fetch(t.url,{method:`HEAD`});if(e.status===404){this._warnWatchFailure(t,`returned 404.`);continue}if(!e.ok)continue;let n=e.headers.get(`etag`),r=e.headers.get(`last-modified`);if(n===null&&r===null)continue;(n!==null&&n!==t.etag||r!==null&&r!==t.lastModified)&&await this._loadEntryAndReport(t)}catch{}}},i=[];for(let e=0;e<d_;e++)i.push(r());await Promise.all(i),this._pollInFlight=!1}},g_;{let e=g_||={};e[e.ALPHA_BLEND=0]=`ALPHA_BLEND`,e[e.ALPHA_MAX=1]=`ALPHA_MAX`,e[e.ADD=2]=`ADD`,e[e.MULTIPLY=3]=`MULTIPLY`,e[e.SUBTRACT=4]=`SUBTRACT`,e[e.SCREEN=5]=`SCREEN`}function Q(){if(!__)throw Error(`Recast is not initialized. Please call InitRecast first.`);return __}var __,e1=null;async function t1(e){let t={url:`https://unpkg.com/@recast-navigation`,version:e?.version??`0.43.0`,...e};if(!__){if(e1)await e1;else if(t.instance)__=t.instance;else{e1=n1(t.url,t.version);let e=await e1;await(__={...e.core,...e.generators}).init()}}}async function n1(e,t){let n={imports:{"@recast-navigation/core":`${e}/core@${t}/dist/index.mjs`,"@recast-navigation/wasm":`${e}/wasm@${t}/dist/recast-navigation.wasm-compat.js`,"@recast-navigation/generators":`${e}/generators@${t}/dist/index.mjs`}},r=document.createElement(`script`);return r.type=`importmap`,r.textContent=JSON.stringify(n),document.body.appendChild(r),await l(`
                import * as CoreModule from '${e}/core@${t}/dist/index.mjs';
                import * as GeneratorsModule from '${e}/generators@${t}/dist/index.mjs';
                const returnedValue =  {core: CoreModule, generators: GeneratorsModule};
            `)}function r1(e=[],t=0,n=1){return new(Q()).TileCacheMeshProcess((r,i,a)=>{for(let e=0;e<r.polyCount();++e)i.set(e,t),a.set(e,n);e.length>0&&r.setOffMeshConnections(e)})}function i1(e,t){let n=!1;for(;!n;)n=t.update(e).upToDate}function a1(e){return c1(e)}function o1(e){return{...a1(e),tileSize:e.tileSize??32}}function s1(e){let t={...o1(e),expectedLayersPerTile:e.expectedLayersPerTile??1,maxObstacles:e.maxObstacles??128};return e.tileCacheMeshProcess?t.tileCacheMeshProcess=e.tileCacheMeshProcess:e.offMeshConnections&&(B.Warn(`offMeshConnections are required but no tileCacheMeshProcess is set. Using fallback DefaultTileCacheMeshProcess.`),t.tileCacheMeshProcess=r1(e.offMeshConnections)),t}function c1(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>t!==void 0))}function l1(e){return Object.fromEntries(Object.entries(e).filter(([e,t])=>t!==void 0))}j(),c();var u1=class{get navigationPlugin(){return this._navigationPlugin}get recastCrowd(){return this._recastCrowd}get transforms(){return this._transforms}get agents(){return Object.freeze(this._agents)}get reachRadii(){return Object.freeze(this._reachRadii)}constructor(e,t,n,r){if(this._transforms=[],this._agents=[],this._reachRadii=[],this._agentDestinationArmed=[],this._agentDestination=[],this._onBeforeAnimationsObserver=null,this.onReachTargetObservable=new I,this._navigationPlugin=e,!e.navMesh)throw Error(`There is no NavMesh generated.`);this._recastCrowd=new(Q()).Crowd(e.navMesh,{maxAgents:t,maxAgentRadius:n}),this._scene=r,this._engine=r.getEngine(),this._onBeforeAnimationsObserver=r.onBeforeAnimationsObservable.add(()=>{this.update(this._engine.getDeltaTime()*.001*e.timeFactor)})}addAgent(e,t,n){let r=l1(t),i=this._recastCrowd.addAgent({x:e.x,y:e.y,z:e.z},r);return this._transforms.push(n),this._agents.push(i.agentIndex),this._reachRadii.push(t.reachRadius?t.reachRadius:t.radius),this._agentDestinationArmed.push(!1),this._agentDestination.push(new E(0,0,0)),i.agentIndex}getAgentPosition(e){let t=this._recastCrowd.getAgent(e)?.position()??E.ZeroReadOnly;return new E(t.x,t.y,t.z)}getAgentPositionToRef(e,t){let n=this._recastCrowd.getAgent(e)?.position()??E.ZeroReadOnly;t.set(n.x,n.y,n.z)}getAgentVelocity(e){let t=this._recastCrowd.getAgent(e)?.velocity()??E.ZeroReadOnly;return new E(t.x,t.y,t.z)}getAgentVelocityToRef(e,t){let n=this._recastCrowd.getAgent(e)?.velocity()??E.ZeroReadOnly;t.set(n.x,n.y,n.z)}getAgentNextTargetPath(e){let t=this._recastCrowd.getAgent(e)?.nextTargetInPath()??E.ZeroReadOnly;return new E(t.x,t.y,t.z)}getAgentNextTargetPathToRef(e,t){let n=this._recastCrowd.getAgent(e)?.nextTargetInPath()??E.ZeroReadOnly;t.set(n.x,n.y,n.z)}getAgentState(e){return this._recastCrowd.getAgent(e)?.state()??0}overOffmeshConnection(e){return this._recastCrowd.getAgent(e)?.overOffMeshConnection()??!1}agentGoto(e,t){this._recastCrowd.getAgent(e)?.requestMoveTarget(t);let n=this._agents.indexOf(e);n>-1&&(this._agentDestinationArmed[n]=!0,this._agentDestination[n].set(t.x,t.y,t.z))}agentTeleport(e,t){this._recastCrowd.getAgent(e)?.teleport(t)}updateAgentParameters(e,t){let n=this._recastCrowd.getAgent(e);if(!n)return;let r=n.parameters();r&&(t.radius!==void 0&&(r.radius=t.radius),t.height!==void 0&&(r.height=t.height),t.maxAcceleration!==void 0&&(r.maxAcceleration=t.maxAcceleration),t.maxSpeed!==void 0&&(r.maxSpeed=t.maxSpeed),t.collisionQueryRange!==void 0&&(r.collisionQueryRange=t.collisionQueryRange),t.pathOptimizationRange!==void 0&&(r.pathOptimizationRange=t.pathOptimizationRange),t.separationWeight!==void 0&&(r.separationWeight=t.separationWeight),n.updateParameters(r))}removeAgent(e){this._recastCrowd.removeAgent(e);let t=this._agents.indexOf(e);t>-1&&(this._agents.splice(t,1),this._transforms.splice(t,1),this._reachRadii.splice(t,1),this._agentDestinationArmed.splice(t,1),this._agentDestination.splice(t,1))}getAgents(){return this._agents}update(e){if(e<=.001)return;let t=this._navigationPlugin.getTimeStep(),n=this._navigationPlugin.getMaximumSubStepCount();if(t<=.001)this._recastCrowd.update(e);else{let r=Math.floor(e/t);n&&r>n&&(r=n),r<1&&(r=1);let i=e/r;for(let e=0;e<r;e++)this._recastCrowd.update(i)}for(let e=0;e<this._agents.length;e++){let t=this._agents[e],n=this.getAgentPosition(t);if(this._transforms[e].position=n,this._agentDestinationArmed[e]){let r=n.x-this._agentDestination[e].x,i=n.z-this._agentDestination[e].z,a=this._reachRadii[e],o=this._agentDestination[e].y-this._reachRadii[e],s=this._agentDestination[e].y+this._reachRadii[e],c=r*r+i*i;n.y>o&&n.y<s&&c<a*a&&(this._agentDestinationArmed[e]=!1,this.onReachTargetObservable.notifyObservers({agentIndex:t,destination:this._agentDestination[e]}))}}}setDefaultQueryExtent(e){this._navigationPlugin.setDefaultQueryExtent(e)}getDefaultQueryExtent(){let e=this._navigationPlugin.getDefaultQueryExtent();return new E(e.x,e.y,e.z)}getDefaultQueryExtentToRef(e){let t=this._navigationPlugin.getDefaultQueryExtent();e.set(t.x,t.y,t.z)}getCorners(e){let t=this._recastCrowd.getAgent(e)?.corners();if(!t)return[];let n=[];for(let e=0;e<t.length;e++)n.push(new E(t[e].x,t[e].y,t[e].z));return n}dispose(){this._recastCrowd.destroy(),this._onBeforeAnimationsObserver&&=(this._scene.onBeforeAnimationsObservable.remove(this._onBeforeAnimationsObserver),null),this.onReachTargetObservable.clear()}};j();function d1(e){let t=[];if(e.success){let n=e.path.length;for(let r=0;r<n;r++){let n=e.path[r];t.push(new E(n.x,n.y,n.z))}}else B.Warn(`Unable to convert navigation path point, because navPath generation has failed.`);return t}var f1={START_NEAREST_POLY_FAILED:`START_NEAREST_POLY_FAILED`,END_NEAREST_POLY_FAILED:`END_NEAREST_POLY_FAILED`,FIND_PATH_FAILED:`FIND_PATH_FAILED`,NO_POLYGON_PATH_FOUND:`NO_POLYGON_PATH_FOUND`,NO_CLOSEST_POINT_ON_LAST_POLYGON_FOUND:`NO_CLOSEST_POINT_ON_LAST_POLYGON_FOUND`},p1=new E,m1=new E;function h1(e,t,n,r,i){return d1(function(e,t,n,r,i){let a=Q(),o=i?.filter??t.defaultFilter,s=i?.halfExtents??t.defaultQueryHalfExtents,c=i?.maxSmoothPathPoints??2048,l=i?.maxPathPolys??256,u=i?.stepSize??.5,d=i?.slop??.01,f=t.findNearestPoly(n,{filter:o,halfExtents:s});if(!f.success)return{success:!1,error:{type:f1.START_NEAREST_POLY_FAILED,status:f.status},path:[]};let p=t.findNearestPoly(r,{filter:o,halfExtents:s});if(!p.success)return{success:!1,error:{type:f1.END_NEAREST_POLY_FAILED,status:p.status},path:[]};let m=f.nearestRef,h=p.nearestRef,g=t.findPath(m,h,n,r,{filter:o,maxPathPolys:l});if(!g.success)return{success:!1,error:{type:f1.FIND_PATH_FAILED,status:g.status},path:[]};if(g.polys.size<=0)return{success:!1,error:{type:f1.NO_POLYGON_PATH_FOUND},path:[]};let _=g.polys.get(g.polys.size-1),v=r;if(_!==h){let e=t.closestPointOnPoly(_,r);if(!e.success)return{success:!1,error:{type:f1.NO_CLOSEST_POINT_ON_LAST_POLYGON_FOUND,status:e.status},path:[]};v=e.closestPoint}let y=new E(n.x,n.y,n.z),ee=new E(v.x,v.y,v.z),b=Array.from(g.polys.getHeapView()),x=[];for(x.push(y.clone());b.length>0&&x.length<c;){let n=g1(t,y,ee,d,b,a);if(!n.success)break;let r=n.steerPosFlag&a.Detour.DT_STRAIGHTPATH_END,i=n.steerPosFlag&a.Detour.DT_STRAIGHTPATH_OFFMESH_CONNECTION,s=n.steerPos,f=p1.copyFrom(s).subtract(y),p=Math.sqrt(f.dot(f));p=(r||i)&&p<u?1:u/p;let m=m1.copyFrom(y).addInPlace(f.scale(p)),h=t.moveAlongSurface(b[0],y,m,{filter:o,maxVisitedSize:16});if(!h.success)break;let g=h.resultPosition;e0(b,l,h.visited),t0(b,e,a);let _=t.getPolyHeight(b[0],g);if(_.success&&(g.y=_.height),y.copyFromFloats(g.x,g.y,g.z),r&&_1(y,n.steerPos,d,1)){y.copyFrom(ee),x.length<c&&x.push(new E(y.x,y.y,y.z));break}if(i&&_1(y,n.steerPos,d,1)){let r=n.steerPosRef,i=0,a=b[0],o=0;for(;o<b.length&&a!==r;)i=a,a=b[o],o++;for(let e=o;e<b.length;e++)b[e-o]=b[e];b.splice(o,b.length-o);let s=e.getOffMeshConnectionPolyEndPoints(i,a);if(s.success&&x.length<c){x.push(new E(y.x,y.y,y.z)),x.length&1&&x.push(new E(y.x,y.y,y.z)),y.copyFromFloats(s.end.x,s.end.y,s.end.z);let e=t.getPolyHeight(b[0],y);e.success&&(y.y=e.height)}}x.length<c&&x.push(new E(y.x,y.y,y.z))}return{success:!0,path:x}}(e,t,n,r,i))}function g1(e,t,n,r,i,a){let o=e.findStraightPath(t,n,i,{maxStraightPathPoints:3});if(!o.success)return{success:!1};let s=[];for(let e=0;e<o.straightPathCount;e++){let t=new E(o.straightPath.get(e*3),o.straightPath.get(e*3+1),o.straightPath.get(e*3+2));s.push(t)}let c=0;for(;c<s.length&&!(o.straightPathFlags.get(c)&a.Detour.DT_STRAIGHTPATH_OFFMESH_CONNECTION||!_1(s[c],t,r,1e3));)c++;return c>=o.straightPathCount?{success:!1}:{success:!0,steerPos:s[c],steerPosFlag:o.straightPathFlags.get(c),steerPosRef:o.straightPathRefs.get(c),points:s}}function _1(e,t,n,r){let i=t.x-e.x,a=t.y-e.y,o=t.z-e.z;return i*i+o*o<n*n&&Math.abs(a)<r}function e0(e,t,n){let r=-1,i=-1;for(let t=e.length-1;t>=0;t--){let a=!1;for(let o=n.length-1;o>=0;o--)e[t]===n[o]&&(r=t,i=o,a=!0);if(a)break}if(r===-1||i===-1)return e;let a=n.length-i,o=Math.min(r+1,e.length),s=Math.max(0,e.length-o);a+s>t&&(s=t-a),s&&e.splice(a,s,...e.slice(o,o+s));for(let t=0;t<a;t++)e[t]=n[n.length-(1+t)];return e}function t0(e,t,n){if(e.length<3)return;let r=0,i=[],a=t.getTileAndPolyByRef(e[0]);if(!a.success)return;let o=a.poly,s=a.tile;for(let e=o.firstLink();e!==n.Detour.DT_NULL_LINK;e=s.links(e).next()){let t=s.links(e);t.ref()!==0&&r<16&&(i.push(t.ref()),r++)}let c=0;for(let t=Math.min(6,e.length)-1;t>1&&c===0;t--)for(let n=0;n<r;n++)if(e[t]===i[n]){c=t;break}c>1&&e.splice(1,c-1)}function n0(e,t){let n=0,r,i,a,o=[],s=[];for(r=0;r<e.length;r++)if(e[r]){let c=e[r],l=t?.doNotReverseIndices?c.getIndices(!1,!0):r0(c);if(!l)continue;let u=c.getVerticesData(_e.PositionKind,!1,!1);if(!u)continue;let d=[],f=c.computeWorldMatrix(!0);if(c.hasThinInstances){let e=c.thinInstanceGetWorldMatrices();for(let t=0;t<e.length;t++){let n=new w;e[t].multiplyToRef(f,n),d.push(n)}}else d.push(f);let p=E.Zero(),m=E.Zero();for(let e=0;e<d.length;e++){let t=d[e];for(i=0;i<l.length;i++)s.push(l[i]+n);for(a=0;a<u.length;a+=3)E.FromArrayToRef(u,a,m),E.TransformCoordinatesToRef(m,t,p),o.push(p.x,p.y,p.z);n+=u.length/3}}return[Float32Array.from(o),Uint32Array.from(s)]}function r0(e){let t=e instanceof il?e.getIndices(!1,!0):e;if(t)for(let e=0;e<t.length;e+=3)[t[e+1],t[e+2]]=[t[e+2],t[e+1]];return t}function i0(e,t,n,r){let[i,a]=Q().getNavMeshPositionsAndIndices(e,r),o=new il(`NavMeshDebug`,t),s=new pe;return s.indices=r0(a),s.positions=i,s.applyToMesh(o,!1),n&&(o.parent=n),o}function a0(e,t){let n=Q();if(e.length===0)throw Error(`At least one mesh is needed to create the nav mesh.`);let[r,i]=n0(e,{doNotReverseIndices:t.doNotReverseIndices});if(!r||!i)throw Error(`Unable to get nav mesh. No vertices or indices.`);let a=t.tileSize??0,o=(t.maxObstacles??0)>0,s=a>0;o&&(a<32||a>64)&&B.Warn(`NavigationPlugin: Tile cache is enabled. Recommended tileSize is 32 to 64. Other values may lead to unexpected behavior.`);let c=o?s1(t):s?o1(t):a1(t),l=o?n.generateTileCache(r,i,c,t.keepIntermediates):s?n.generateTiledNavMesh(r,i,c,t.keepIntermediates):n.generateSoloNavMesh(r,i,c,t.keepIntermediates);if(!l.success)throw Error(`Unable to generateSoloNavMesh: ${l.error}`);return{navMesh:l.navMesh,intermediates:l.intermediates,navMeshQuery:new n.NavMeshQuery(l.navMesh),tileCache:`tileCache`in l?l.tileCache:void 0}}function o0(e){e.createNavMeshImpl=(e,t)=>a0(e,t),e.createNavMeshAsyncImpl=async(e,t)=>await new Promise(n=>{n(a0(e,t))})}x(),rl(),rl(),j(),j(),gn();var s0=class{get navMeshQuery(){return this._navMeshQuery}get intermediates(){return this._intermediates}get tileCache(){return this._tileCache}constructor(e){this.name=`RecastNavigationJSPlugin`,this._maximumSubStepCount=10,this._timeStep=1/60,this._timeFactor=1,e||(e=Q(),o0(this)),this.bjsRECAST=e,this.isSupported()?this.setTimeStep():B.Error(`RecastJS is not available. Please make sure you included the js file.`)}setTimeStep(e=1/60){this._timeStep=e}getTimeStep(){return this._timeStep}setMaximumSubStepCount(e=10){this._maximumSubStepCount=e}getMaximumSubStepCount(){return this._maximumSubStepCount}set timeFactor(e){this._timeFactor=Math.max(e,0)}get timeFactor(){return this._timeFactor}createNavMesh(e,t){if(!this.createNavMeshImpl)throw Error(`Function not injected yet. Use the factory to create the plugin.`);this._preprocessParameters(t);let n=this.createNavMeshImpl(e,t);return this._processNavMeshResult(n)}async createNavMeshAsync(e,t){if(!this.createNavMeshAsyncImpl)throw Error(`Function not injected yet. Use the factory to create the plugin.`);this._preprocessParameters(t);let n=await this.createNavMeshAsyncImpl(e,t);return this._processNavMeshResult(n)}createDebugNavMesh(e){if(!this.navMesh)throw Error(`There is no navMesh generated.`);return this.navMesh&&this._tileCache&&i1(this.navMesh,this._tileCache),i0(this.navMesh,e)}getClosestPoint(e,t){let n=this._navMeshQuery.findClosestPoint(e,t);return new E(n.point.x,n.point.y,n.point.z)}getClosestPointToRef(e,t,n){let r=this._navMeshQuery.findClosestPoint(e,n);t.set(r.point.x,r.point.y,r.point.z)}getRandomPointAround(e,t,n){let r=this._navMeshQuery.findRandomPointAroundCircle(e,t,n);return new E(r.randomPoint.x,r.randomPoint.y,r.randomPoint.z)}getRandomPointAroundToRef(e,t,n,r){let i=this._navMeshQuery.findRandomPointAroundCircle(e,t,r);n.set(i.randomPoint.x,i.randomPoint.y,i.randomPoint.z)}moveAlong(e,t,n=0,r){let i=this._navMeshQuery.moveAlongSurface(n,e,t,r);return new E(i.resultPosition.x,i.resultPosition.y,i.resultPosition.z)}moveAlongToRef(e,t,n,r=0,i){let a=this._navMeshQuery.moveAlongSurface(r,e,t,i);n.set(a.resultPosition.x,a.resultPosition.y,a.resultPosition.z)}computePath(e,t,n){return d1(this._navMeshQuery.computePath(e,t,n))}computePathSmooth(e,t,n){return this.navMesh?h1(this.navMesh,this._navMeshQuery,e,t,n):(B.Error(`No navmesh available. Cannot compute smooth path.`),[])}createCrowd(e,t,n){let r=new u1(this,e,t,n);return this._crowd=r,r}setDefaultQueryExtent(e){this._navMeshQuery.defaultQueryHalfExtents=e}getDefaultQueryExtent(){return new E(this._navMeshQuery.defaultQueryHalfExtents.x,this._navMeshQuery.defaultQueryHalfExtents.y,this._navMeshQuery.defaultQueryHalfExtents.z)}getDefaultQueryExtentToRef(e){e.set(this._navMeshQuery.defaultQueryHalfExtents.x,this._navMeshQuery.defaultQueryHalfExtents.y,this._navMeshQuery.defaultQueryHalfExtents.z)}buildFromNavmeshData(e){let t=this.bjsRECAST.importNavMesh(e);this.navMesh=t.navMesh,this._navMeshQuery=new this.bjsRECAST.NavMeshQuery(this.navMesh)}getNavmeshData(){if(!this.navMesh)throw Error(`There is no NavMesh generated.`);return this.bjsRECAST.exportNavMesh(this.navMesh)}buildFromTileCacheData(e,t){let n=this.bjsRECAST.importTileCache(e,t??r1([]));this.navMesh=n.navMesh,this._tileCache=n.tileCache,this._navMeshQuery=new this.bjsRECAST.NavMeshQuery(this.navMesh)}getTileCacheData(){if(!this.navMesh||!this._tileCache)throw Error(`There is no TileCache generated.`);return this.bjsRECAST.exportTileCache(this.navMesh,this._tileCache)}dispose(){this._crowd?.dispose(),this.navMesh?.destroy(),this._navMeshQuery?.destroy(),this._tileCache?.destroy()}addCylinderObstacle(e,t,n,r=!1){let i=this._tileCache?.addCylinderObstacle(e,t,n);return i?.success?(!r&&this.navMesh&&this._tileCache&&i1(this.navMesh,this._tileCache),i.obstacle??null):null}addBoxObstacle(e,t,n,r=!1){let i=this._tileCache?.addBoxObstacle(e,t,n);return i?.success?(!r&&this.navMesh&&this._tileCache&&i1(this.navMesh,this._tileCache),i.obstacle??null):null}removeObstacle(e,t=!1){this._tileCache?.removeObstacle(e),!t&&this.navMesh&&this._tileCache&&i1(this.navMesh,this._tileCache)}isSupported(){return!!this.bjsRECAST}getRandomSeed(){return this.bjsRECAST.getRandomSeed()}setRandomSeed(e){this.bjsRECAST.setRandomSeed(e)}raycast(e,t){let n=this._navMeshQuery.findNearestPoly(e),r=this._navMeshQuery.raycast(n.nearestRef,e,t);if(0<r.t&&r.t<1){it.Vector3[0].set(e.x,e.y,e.z),it.Vector3[1].set(t.x,t.y,t.z);let n=E.Distance(it.Vector3[0],it.Vector3[1])*(r?.t??0),i=it.Vector3[1].subtract(it.Vector3[0]).normalize();return{hit:!0,hitPoint:it.Vector3[0].add(i.multiplyByFloats(n,n,n))}}return{hit:!1}}moveAlongWithVelocity(e,t,n){let{point:r,polyRef:i}=this._navMeshQuery.findClosestPoint({x:e.x,y:e.y,z:e.z},n),{resultPosition:a}=this._navMeshQuery.moveAlongSurface(i,r,{x:r.x+t.x,y:r.y+t.y,z:r.z+t.z},n),o=this._navMeshQuery.getPolyHeight(i,a);return{position:{x:a.x,y:o.success?o.height:a.y,z:a.z},polyRef:i,height:o.height}}_processNavMeshResult(e){if(!e?.navMesh||!e?.navMeshQuery)throw Error(`Unable to create navmesh. No navMesh or navMeshQuery returned.`);return this.navMesh=e.navMesh,this._navMeshQuery=e.navMeshQuery,this._intermediates=e.intermediates,this._tileCache=e.tileCache,{navMesh:e.navMesh,navMeshQuery:e.navMeshQuery,intermediates:e.intermediates,tileCache:e.tileCache}}_preprocessParameters(e){e.maxObstacles===void 0&&(e.tileSize=e.tileSize??32,e.maxObstacles=128),e.walkableSlopeAngle=Math.max(.1,e.walkableSlopeAngle??60)}};async function c0(e){await t1(e);let t=new s0(Q());return o0(t),t}function l0(e,t=1){for(let n=0;n<t;n++){let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];t.push({x:.75*r.x+.25*i.x,y:.75*r.y+.25*i.y,z:.75*r.z+.25*i.z}),t.push({x:.25*r.x+.75*i.x,y:.25*r.y+.75*i.y,z:.25*r.z+.75*i.z})}e[0].x===e[e.length-1].x&&e[0].y===e[e.length-1].y&&e[0].z===e[e.length-1].z&&t.push(t[0]),e=t}return e}function u0(e){let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=d0(r,i);t.push(r,new E(a.x,i.y,a.z),i)}return t}function d0(e,t){let{x:n,z:r}=e,{x:i,z:a}=t;return Math.abs(i-n)>=Math.abs(a-r)?{x:i,z:r}:{x:n,z:a}}function f0(e){let t=Q(),n=t.importNavMesh(e);if(!n.navMesh)throw Error(`Unable to deserialize NavMesh.`);return{navMesh:n.navMesh,navMeshQuery:new t.NavMeshQuery(n.navMesh),tileCache:void 0}}function p0(e,t){let n=Q(),r=n.importTileCache(e,t);if(!r.tileCache)throw Error(`Unable to deserialize TileCache.`);return{navMesh:r.navMesh,navMeshQuery:new n.NavMeshQuery(r.navMesh),tileCache:r.tileCache}}le(),rl(),m(),nl(),j();var $={HEIGHTFIELD_SOLID:`heightfield solid`,HEIGHTFIELD_WALKABLE:`heightfield walkable`,COMPACT_HEIGHTFIELD_SOLID:`compact heightfield solid`,COMPACT_HEIGHTFIELD_REGIONS:`compact heightfield regions`,COMPACT_HEIGHTFIELD_DISTANCE:`compact heightfield distance`,RAW_CONTOURS:`raw contours`,CONTOURS:`contours`,POLY_MESH:`poly mesh`,POLY_MESH_DETAIL:`poly mesh detail`,NAVMESH:`navmesh`,NAVMESH_BV_TREE:`navmesh bv tree`},m0=class e{get primitiveTypes(){return this._primitiveTypes}set primitiveTypes(e){this._primitiveTypes=e}constructor(t,n){this._scene=t,this.lineMaterials=[],this.getIntermediates=e=>{let t=[],n=[],r=[],i=[],a=[];if(e){if(e.type===`solo`)e.heightfield&&t.push(e.heightfield),e.compactHeightfield&&n.push(e.compactHeightfield),e.contourSet&&r.push(e.contourSet),e.polyMesh&&i.push(e.polyMesh),e.polyMeshDetail&&a.push(e.polyMeshDetail);else if(e.type===`tiled`)for(let o of e.tileIntermediates)o.heightfield&&t.push(o.heightfield),o.compactHeightfield&&n.push(o.compactHeightfield),o.contourSet&&r.push(o.contourSet),o.polyMesh&&i.push(o.polyMesh),o.polyMeshDetail&&a.push(o.polyMeshDetail);else if(e.type===`tilecache`)for(let r of e.tileIntermediates)r.heightfield&&t.push(r.heightfield),r.compactHeightfield&&n.push(r.compactHeightfield)}return{heightfieldList:t,compactHeightfieldList:n,contourSetList:r,polyMeshList:i,polyMeshDetailList:a}},this._debugDrawerUtils=new(Q()).DebugDrawerUtils,this._primitiveTypes=n?.primitiveTypes??[`points`,`lines`,`tris`,`quads`],this.debugDrawerParentNode=n?.parent?.node instanceof i?n.parent.node:new i(n?.parent?.node??`nav-mesh-debug-parent`,this._scene);let r=n?.materials;r?.triMaterial?this.triMaterial=r.triMaterial:(this.triMaterial=new mc(`nav-debug-tris-material`),this.triMaterial.backFaceCulling=!1,this.triMaterial.specularColor=S.Black(),this.triMaterial.alpha=.5),r?.pointMaterial?this.pointMaterial=r.pointMaterial:(this.pointMaterial=new mc(`nav-debug-points-material`),this.pointMaterial.backFaceCulling=!1,this.pointMaterial.specularColor=S.Black()),this._lineMaterialOptions=r?.lineMaterialOptions?r.lineMaterialOptions:{greasedLineMaterialOptions:{width:2,sizeAttenuation:!0},greasedLineMeshOptions:{}},this._pointMesh=oc(e.NAV_MESH_DEBUG_NAME_POINTS,{size:.02})}clear(){for(let e of this.debugDrawerParentNode.getChildMeshes())e.dispose()}dispose(){this.clear(),this._debugDrawerUtils.dispose(),this._pointMesh.dispose(),this.triMaterial.dispose(),this.pointMaterial.dispose()}drawPrimitives(e,t){let n=null;for(let t of e)if(this._primitiveTypes.includes(t.type))switch(t.type){case`points`:this._drawPoints(t);break;case`lines`:{let e=this._drawLines(t,n);n||=e;break}case`tris`:this._drawTris(t);break;case`quads`:this._drawQuads(t)}n?.updateLazy(),(t?.joinMeshes??!0)&&this._joinDebugMeshes()}drawHeightfieldSolid(e){let t=this._debugDrawerUtils.drawHeightfieldSolid(e);this.drawPrimitives(t)}drawHeightfieldWalkable(e){let t=this._debugDrawerUtils.drawHeightfieldWalkable(e);this.drawPrimitives(t)}drawCompactHeightfieldSolid(e){let t=this._debugDrawerUtils.drawCompactHeightfieldSolid(e);this.drawPrimitives(t)}drawCompactHeightfieldRegions(e){let t=this._debugDrawerUtils.drawCompactHeightfieldRegions(e);this.drawPrimitives(t)}drawCompactHeightfieldDistance(e){let t=this._debugDrawerUtils.drawCompactHeightfieldDistance(e);this.drawPrimitives(t)}drawHeightfieldLayer(e,t){let n=this._debugDrawerUtils.drawHeightfieldLayer(e,t);this.drawPrimitives(n)}drawHeightfieldLayers(e){let t=this._debugDrawerUtils.drawHeightfieldLayers(e);this.drawPrimitives(t)}drawRegionConnections(e,t=1){let n=this._debugDrawerUtils.drawRegionConnections(e,t);this.drawPrimitives(n)}drawRawContours(e,t=1){let n=this._debugDrawerUtils.drawRawContours(e,t);this.drawPrimitives(n)}drawContours(e,t=1){let n=this._debugDrawerUtils.drawContours(e,t);this.drawPrimitives(n)}drawPolyMesh(e){let t=this._debugDrawerUtils.drawPolyMesh(e);this.drawPrimitives(t)}drawPolyMeshDetail(e){let t=this._debugDrawerUtils.drawPolyMeshDetail(e);this.drawPrimitives(t)}drawNavMesh(e,t=0){let n=this._debugDrawerUtils.drawNavMesh(e,t);this.drawPrimitives(n)}drawNavMeshWithClosedList(e,t,n=0){let r=this._debugDrawerUtils.drawNavMeshWithClosedList(e,t,n);this.drawPrimitives(r)}drawNavMeshNodes(e){let t=this._debugDrawerUtils.drawNavMeshNodes(e);this.drawPrimitives(t)}drawNavMeshBVTree(e){let t=this._debugDrawerUtils.drawNavMeshBVTree(e);this.drawPrimitives(t)}drawNavMeshPortals(e){let t=this._debugDrawerUtils.drawNavMeshPortals(e);this.drawPrimitives(t)}drawNavMeshPolysWithFlags(e,t,n){let r=this._debugDrawerUtils.drawNavMeshPolysWithFlags(e,t,n);this.drawPrimitives(r)}drawNavMeshPoly(e,t,n){let r=this._debugDrawerUtils.drawNavMeshPoly(e,t,n);this.drawPrimitives(r)}draw(e,t,n,r){this.clear();let{heightfieldList:i,compactHeightfieldList:a,contourSetList:o,polyMeshList:s,polyMeshDetailList:c}=this.getIntermediates(t);if(r===$.HEIGHTFIELD_SOLID)for(let e of i)this.drawHeightfieldSolid(e);else if(r===$.HEIGHTFIELD_WALKABLE)for(let e of i)this.drawHeightfieldWalkable(e);else if(r===$.COMPACT_HEIGHTFIELD_SOLID)for(let e of a)this.drawCompactHeightfieldSolid(e);else if(r===$.COMPACT_HEIGHTFIELD_REGIONS)for(let e of a)this.drawCompactHeightfieldRegions(e);else if(r===$.COMPACT_HEIGHTFIELD_DISTANCE)for(let e of a)this.drawCompactHeightfieldDistance(e);else if(r===$.RAW_CONTOURS)for(let e of o)this.drawRawContours(e);else if(r===$.CONTOURS)for(let e of o)this.drawContours(e);else if(r===$.POLY_MESH)for(let e of s)this.drawPolyMesh(e);else if(r===$.POLY_MESH_DETAIL)for(let e of c)this.drawPolyMeshDetail(e);else r===$.NAVMESH?this.drawNavMesh(e):r===$.NAVMESH_BV_TREE&&this.drawNavMeshBVTree(e)}_drawPoints(e){if(e.vertices.length===0)return;let t=new Float32Array(16*e.vertices.length),n=new Float32Array(4*e.vertices.length);for(let r=0;r<e.vertices.length;r++){let[i,a,o,s,c,l,u]=e.vertices[r];n[r*4]=s,n[r*4+1]=c,n[r*4+2]=l,n[r*4+3]=u,w.Translation(i,a,o).copyToArray(t,r*16)}this._pointMesh.thinInstanceSetBuffer(`matrix`,t,16),this._pointMesh.thinInstanceSetBuffer(`color`,n,4),this._pointMesh.parent=this.debugDrawerParentNode}_drawLines(t,n){if(t.vertices.length===0)return null;let r=[],i=[];for(let e=0;e<t.vertices.length;e+=2){let[n,a,o,s,c,l]=t.vertices[e],[u,d,f,p,m,h]=t.vertices[e+1];r.push([n,a,o,u,d,f]),i.push(new S(s,c,l)),i.push(new S(p,m,h))}let a={...this._lineMaterialOptions.greasedLineMeshOptions,points:r,instance:n??void 0},o={...this._lineMaterialOptions.greasedLineMaterialOptions,colors:i},s=hn(e.NAV_MESH_DEBUG_NAME_LINES,a,o);return s.parent=this.debugDrawerParentNode,this.lineMaterials.push(s.material),s}_drawTris(t){if(t.vertices.length===0)return;let n=new Float32Array(t.vertices.length*3),r=new Float32Array(t.vertices.length*4);for(let e=0;e<t.vertices.length;e++){let[i,a,o,s,c,l]=t.vertices[e];n[e*3+0]=i,n[e*3+1]=a,n[e*3+2]=o,r[e*4+0]=s,r[e*4+1]=c,r[e*4+2]=l,r[e*4+3]=1}let i=new pe;i.positions=n,i.colors=r;let a=new il(e.NAV_MESH_DEBUG_NAME_TRIS);a.isUnIndexed=!0,i.applyToMesh(a),a.material=this.triMaterial,a.parent=this.debugDrawerParentNode}_drawQuads(t){if(t.vertices.length===0)return;let n=[],r=[];for(let e=0;e<t.vertices.length;e+=4){let i=[t.vertices[e],t.vertices[e+1],t.vertices[e+2],t.vertices[e],t.vertices[e+2],t.vertices[e+3]];for(let[e,t,a,o,s,c]of i)n.push(e,t,a),r.push(o,s,c,1)}let i=new pe;i.positions=n,i.colors=r;let a=new il(e.NAV_MESH_DEBUG_NAME_QUADS);a.isUnIndexed=!0,i.applyToMesh(a),a.material=this.triMaterial,a.parent=this.debugDrawerParentNode}_joinDebugMeshes(){let t=this._scene.meshes.filter(t=>t.name===e.NAV_MESH_DEBUG_NAME);t.forEach(e=>{this._convertUnindexedToIndexed(e)});let n=il.MergeMeshes(t,!0);n&&(n.name=e.NAV_MESH_DEBUG_NAME,n.parent=this.debugDrawerParentNode)}_convertUnindexedToIndexed(e){let t=pe.ExtractFromMesh(e).positions;if(!t||t.length%9!=0){B.Warn(`Mesh must be fully unindexed with triangles.`);return}let n=t.length/3,r=Array.from({length:n},(e,t)=>t),i=new pe;i.positions=t,i.indices=r,i.applyToMesh(e,!0)}};m0.NAV_MESH_DEBUG_NAME=`nav-mesh-debug`,m0.NAV_MESH_DEBUG_NAME_POINTS=`nav-mesh-debug-points`,m0.NAV_MESH_DEBUG_NAME_TRIS=`nav-mesh-debug-tris`,m0.NAV_MESH_DEBUG_NAME_QUADS=`nav-mesh-debug-quads`,m0.NAV_MESH_DEBUG_NAME_LINES=`nav-mesh-debug-lines`;var h0=e({Atmosphere:()=>sm,AtmospherePhysicalProperties:()=>nr,BuildFromNavmeshData:()=>f0,BuildFromTileCacheData:()=>p0,ComputeSmoothPath:()=>h1,ConvertNavPathPoints:()=>d1,CreateDebugNavMesh:()=>i0,CreateDefaultTileCacheMeshProcess:()=>r1,CreateNavigationPluginAsync:()=>c0,CreateSoloNavMeshConfig:()=>a1,CreateTileCacheNavMeshConfig:()=>s1,CreateTiledNavMeshConfig:()=>o1,DebugLayerOption:()=>$,DefaultMaxObstacles:()=>128,DefaultParagraphOptions:()=>cg,DiffuseSkyIrradianceLut:()=>np,FitStrategy:()=>ag,FontAsset:()=>sg,GenerateNavMesh:()=>a0,GetChaikinSmoothPath:()=>l0,GetLShapedPath:()=>u0,GetPositionsAndIndices:()=>n0,GetReversedIndices:()=>r0,HtmlMesh:()=>og,HtmlMeshRenderer:()=>th,InjectGenerators:()=>o0,MultiBlendMode:()=>g_,MultiTexture:()=>h_,NavigationDebugger:()=>m0,PointerEventsCaptureBehavior:()=>ig,RecastNavigationJSPluginV2:()=>s0,RegisterMultiTexture:()=>m_,SdfTextParagraph:()=>lg,TextRenderer:()=>ug,ToCrowdAgentParams:()=>l1,ToSoloNavMeshGeneratorConfig:()=>c1,TransmittanceLut:()=>hp,WaitForFullTileCacheUpdate:()=>i1,msdfPixelShader:()=>e_,msdfPixelShaderWGSL:()=>c_,msdfVertexShader:()=>mg,msdfVertexShaderWGSL:()=>i_}),g0=e({multiTextureCompositeAddPixelShader:()=>tv});F();var _0=`multiTextureCompositeAddPixelShader`,ev=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=vec4(0.0);for (int i=0; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));result=min(result+s,vec4(1.0));}
gl_FragColor=result;}
`;A.ShadersStore[_0]||(A.ShadersStore[_0]=ev);var tv={name:_0,shader:ev},nv=e({multiTextureCompositeAlphaBlendPixelShader:()=>av});F();var rv=`multiTextureCompositeAlphaBlendPixelShader`,iv=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=vec4(0.0);for (int i=0; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));
#ifdef MULTITEXTURE_PREMULTIPLY
result=s+result*(1.0-s.a);
#else
result=vec4(s.rgb*s.a,s.a)+result*(1.0-s.a);
#endif
}
gl_FragColor=vec4((result.a>0.0) ? result.rgb/result.a : vec3(0.0),result.a);}
`;A.ShadersStore[rv]||(A.ShadersStore[rv]=iv);var av={name:rv,shader:iv},ov=e({multiTextureCompositeAlphaMaxPixelShader:()=>lv});F();var sv=`multiTextureCompositeAlphaMaxPixelShader`,cv=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=vec4(0.0);for (int i=0; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));if (s.a>=result.a) {result=s;}}
gl_FragColor=result;}
`;A.ShadersStore[sv]||(A.ShadersStore[sv]=cv);var lv={name:sv,shader:cv},uv=e({multiTextureCompositeMultiplyPixelShader:()=>pv});F();var dv=`multiTextureCompositeMultiplyPixelShader`,fv=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=vec4(1.0);for (int i=0; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));result=result*s;if (dot(result,vec4(1.0))==0.0) break;}
gl_FragColor=result;}
`;A.ShadersStore[dv]||(A.ShadersStore[dv]=fv);var pv={name:dv,shader:fv},mv=e({multiTextureCompositeScreenPixelShader:()=>_v});F();var hv=`multiTextureCompositeScreenPixelShader`,gv=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=vec4(0.0);for (int i=0; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));result=1.0-(1.0-result)*(1.0-s);if (all(equal(result,vec4(1.0)))) break;}
gl_FragColor=result;}
`;A.ShadersStore[hv]||(A.ShadersStore[hv]=gv);var _v={name:hv,shader:gv},ey=e({multiTextureCompositeSubtractPixelShader:()=>ry});F();var ty=`multiTextureCompositeSubtractPixelShader`,ny=`uniform highp sampler2DArray uLayers;uniform int uLayerCount;varying vec2 vUV;void main() {vec4 result=texture(uLayers,vec3(vUV,0.0));for (int i=1; i<MULTITEXTURE_MAXLAYERS; ++i) {if (i>=uLayerCount) break;vec4 s=texture(uLayers,vec3(vUV,float(i)));result=max(result-s,vec4(0.0));if (dot(result,vec4(1.0))==0.0) break;}
gl_FragColor=result;}
`;A.ShadersStore[ty]||(A.ShadersStore[ty]=ny);var ry={name:ty,shader:ny},iy=e({multiTextureCompositeAddPixelShaderWGSL:()=>sy});F();var ay=`multiTextureCompositeAddPixelShader`,oy=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=vec4f(0.0);for (var i: i32=0; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);result=min(result+s,vec4f(1.0));}
fragmentOutputs.color=result;}
`;A.ShadersStoreWGSL[ay]||(A.ShadersStoreWGSL[ay]=oy);var sy={name:ay,shader:oy},cy=e({multiTextureCompositeAlphaBlendPixelShaderWGSL:()=>dy});F();var ly=`multiTextureCompositeAlphaBlendPixelShader`,uy=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=vec4f(0.0);for (var i: i32=0; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);
#ifdef MULTITEXTURE_PREMULTIPLY
result=s+result*(1.0-s.a);
#else
let pm: vec4f=vec4f(s.rgb*s.a,s.a);result=pm+result*(1.0-s.a);
#endif
}
let outA: f32=result.a;fragmentOutputs.color=vec4f(select(vec3f(0.0),result.rgb/outA,outA>0.0),outA);}
`;A.ShadersStoreWGSL[ly]||(A.ShadersStoreWGSL[ly]=uy);var dy={name:ly,shader:uy},fy=e({multiTextureCompositeAlphaMaxPixelShaderWGSL:()=>hy});F();var py=`multiTextureCompositeAlphaMaxPixelShader`,my=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=vec4f(0.0);for (var i: i32=0; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);if (s.a>=result.a) {result=s;}}
fragmentOutputs.color=result;}
`;A.ShadersStoreWGSL[py]||(A.ShadersStoreWGSL[py]=my);var hy={name:py,shader:my},gy=e({multiTextureCompositeMultiplyPixelShaderWGSL:()=>t2});F();var _y=`multiTextureCompositeMultiplyPixelShader`,e2=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=vec4f(1.0);for (var i: i32=0; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);result=result*s;if (dot(result,vec4f(1.0))==0.0) { break; }}
fragmentOutputs.color=result;} `;A.ShadersStoreWGSL[_y]||(A.ShadersStoreWGSL[_y]=e2);var t2={name:_y,shader:e2},n2=e({multiTextureCompositeScreenPixelShaderWGSL:()=>a2});F();var r2=`multiTextureCompositeScreenPixelShader`,i2=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=vec4f(0.0);for (var i: i32=0; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);result=vec4f(1.0)-(vec4f(1.0)-result)*(vec4f(1.0)-s);if (all(result==vec4f(1.0))) { break; }}
fragmentOutputs.color=result;}
`;A.ShadersStoreWGSL[r2]||(A.ShadersStoreWGSL[r2]=i2);var a2={name:r2,shader:i2},o2=e({multiTextureCompositeSubtractPixelShaderWGSL:()=>l2});F();var s2=`multiTextureCompositeSubtractPixelShader`,c2=`var uLayers: texture_2d_array<f32>;var uLayersSampler: sampler;uniform uLayerCount: i32;varying vUV: vec2f;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {var result: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,0,0.0);for (var i: i32=1; i<MULTITEXTURE_MAXLAYERS; i++) {if (i>=uniforms.uLayerCount) { break; }
let s: vec4f=textureSampleLevel(uLayers,uLayersSampler,input.vUV,i,0.0);result=max(result-s,vec4f(0.0));if (dot(result,vec4f(1.0))==0.0) { break; }}
fragmentOutputs.color=result;}
`;A.ShadersStoreWGSL[s2]||(A.ShadersStoreWGSL[s2]=c2);var l2={name:s2,shader:c2};export{h0 as t};