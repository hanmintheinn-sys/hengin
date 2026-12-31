import{et as e}from"./babylon-preview-B4lZftiM.js";import{n,t}from"./clipPlaneFragment-Cl5R8Dnu.js";import{n as r,t as i}from"./fogFragment-DDORvLzh.js";var a=`colorPixelShader`,o=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
#define VERTEXCOLOR
varying vec4 vColor;
#else
uniform vec4 color;
#endif
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
gl_FragColor=vColor;
#else
gl_FragColor=color;
#endif
#include<fogFragment>(color,gl_FragColor)
#define CUSTOM_FRAGMENT_MAIN_END
}`;e.ShadersStore[a]||(e.ShadersStore[a]=o);var s=[n,r,t,i];for(let n of s)e.IncludesShadersStore[n.name]||(e.IncludesShadersStore[n.name]=n.shader);var c={name:a,shader:o};export{c as colorPixelShader};