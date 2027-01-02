import{r as e}from"./rolldown-runtime-DJdMvP4l.js";import{a as t,c as n}from"./hm-g2zqOt-f.js";var r=e({CLOTH_HAIR_SC_HM_FORMAT:()=>N,CLOTH_HAIR_SC_HM_VERSION:()=>1,CLOTH_HAIR_SC_LABEL:()=>i,CLOTH_HAIR_SC_SLIDERS:()=>f,CLOTH_HAIR_SC_TIERS:()=>l,CLOTH_HAIR_SELF_COLLISION_WGSL:()=>T,ClothHairScError:()=>a,DEFAULT_CLOTH_HAIR_SC_SETTINGS:()=>u,GPU_DELTA_SCALE:()=>w,GPU_HASH_MAX_PER_CELL:()=>32,PARTICLE_CLOTH:()=>0,PARTICLE_HAIR:()=>1,applyRadii:()=>g,buildSpatialHash:()=>v,clothHairScFromHmBytes:()=>B,clothHairScFromJson:()=>R,clothHairScToHmBytes:()=>z,clothHairScToJson:()=>F,colliderSignedDistance:()=>m,createClothHairScene:()=>h,findSelfContacts:()=>x,gpuDispatchPlan:()=>D,hashCell:()=>_,normalizeClothHairScSettings:()=>d,packGpuColliders:()=>j,packGpuConstraints:()=>A,packGpuMeta:()=>k,packGpuParams:()=>M,packGpuParticles:()=>O,pairExcluded:()=>y,resolveSelfCollisionBackend:()=>E,stepClothHairSelfCollision:()=>C,validateClothHairCollider:()=>p}),i=`Cloth + hair-guide self-collision: one spatial hash over cloth particles and hair guides (cloth-cloth, hair-hair, cloth-hair), point-thickness XPBD separation with friction, sphere/capsule/plane colliders, WGSL compute source + CPU Jacobi reference (GPU execution NOT VERIFIED, CPU reference measured); discrete contacts only, no continuous VF/EE, NOT Blender/Chaos parity; device NOT VERIFIED`,a=class extends Error{code;constructor(e,t){super(t),this.name=`ClothHairScError`,this.code=e}},o=(e,t)=>{throw new a(e,t)},s=(e,t,n)=>Math.min(n,Math.max(t,e)),c=(e,t)=>(Number.isFinite(e)||o(`INVALID_INPUT`,`${t} must be finite, got ${e}`),e),l=Object.freeze({ultra:Object.freeze({maxParticles:8192,clothCols:40,clothRows:30,hairGuides:96,hairSegments:20,substeps:4,iterations:6,hashTableSize:16384}),high:Object.freeze({maxParticles:4096,clothCols:28,clothRows:22,hairGuides:64,hairSegments:16,substeps:3,iterations:5,hashTableSize:8192}),medium:Object.freeze({maxParticles:2048,clothCols:20,clothRows:16,hairGuides:40,hairSegments:12,substeps:2,iterations:4,hashTableSize:4096}),low:Object.freeze({maxParticles:1024,clothCols:14,clothRows:11,hairGuides:24,hairSegments:8,substeps:2,iterations:3,hashTableSize:2048})}),u=Object.freeze({tier:`high`,clothThickness:.012,hairRadius:.008,friction:.35,contactStiffness:.85,constraintStiffness:.9,substeps:3,iterations:5,gravityY:-9.81,windX:.6,dampingPerSecond:.25,selfCollision:!0,excludeClothRing:1,excludeHairSegments:2});function d(e={}){e.tier!==void 0&&!(e.tier in l)&&o(`INVALID_CONFIG`,`tier ${String(e.tier)} unknown`);let t=l[e.tier??u.tier],n={...u,substeps:t.substeps,iterations:t.iterations,...e},r=(e,t,n)=>(c(e,t),(e<=0||e>n)&&o(`INVALID_CONFIG`,`${t} must be in (0, ${n}], got ${e}`),e),i=(e,t)=>(c(e,t),s(e,0,1)),a=(e,t,n,r)=>((!Number.isInteger(e)||e<n||e>r)&&o(`INVALID_CONFIG`,`${t} must be an integer in [${n}, ${r}], got ${e}`),e);return c(n.gravityY,`gravityY`),c(n.windX,`windX`),c(n.dampingPerSecond,`dampingPerSecond`),Object.freeze({tier:n.tier,clothThickness:r(n.clothThickness,`clothThickness`,.25),hairRadius:r(n.hairRadius,`hairRadius`,.25),friction:i(n.friction,`friction`),contactStiffness:i(n.contactStiffness,`contactStiffness`),constraintStiffness:i(n.constraintStiffness,`constraintStiffness`),substeps:a(n.substeps,`substeps`,1,16),iterations:a(n.iterations,`iterations`,1,32),gravityY:s(n.gravityY,-40,0),windX:s(n.windX,-30,30),dampingPerSecond:s(n.dampingPerSecond,0,5),selfCollision:n.selfCollision===!0,excludeClothRing:a(n.excludeClothRing,`excludeClothRing`,0,4),excludeHairSegments:a(n.excludeHairSegments,`excludeHairSegments`,0,8)})}var f=Object.freeze([{key:`clothThickness`,label:`Cloth Thickness (m)`,min:.002,max:.06,step:.001},{key:`hairRadius`,label:`Hair Guide Radius (m)`,min:.002,max:.04,step:.001},{key:`friction`,label:`Contact Friction`,min:0,max:1,step:.01},{key:`contactStiffness`,label:`Contact Stiffness`,min:.05,max:1,step:.01},{key:`constraintStiffness`,label:`Constraint Stiffness`,min:.05,max:1,step:.01},{key:`windX`,label:`Wind (m/s²)`,min:-6,max:6,step:.1},{key:`dampingPerSecond`,label:`Damping (/s)`,min:0,max:2,step:.01},{key:`iterations`,label:`Solver Iterations`,min:1,max:16,step:1},{key:`substeps`,label:`Substeps`,min:1,max:8,step:1}]);function p(e){if(e.kind===`plane`){for(let t of e.normal)c(t,`plane normal`);c(e.offset,`plane offset`);let t=Math.hypot(e.normal[0],e.normal[1],e.normal[2]);return t<1e-9&&o(`INVALID_INPUT`,`plane normal must be non-zero`),{kind:`plane`,offset:e.offset/t,normal:[e.normal[0]/t,e.normal[1]/t,e.normal[2]/t]}}e.radius>0&&Number.isFinite(e.radius)||o(`INVALID_INPUT`,`collider radius must be > 0`);let t=e.kind===`sphere`?[e.center]:[e.a,e.b];for(let e of t)for(let t of e)c(t,`collider coordinate`);return e}function m(e,t){if(t.kind===`plane`){let n=Math.hypot(t.normal[0],t.normal[1],t.normal[2]);return n<1e-9&&o(`INVALID_INPUT`,`plane normal must be non-zero`),(e[0]*t.normal[0]+e[1]*t.normal[1]+e[2]*t.normal[2]-t.offset)/n}let n,r,i;if(t.kind===`sphere`)n=t.center[0],r=t.center[1],i=t.center[2];else{let a=t.b[0]-t.a[0],o=t.b[1]-t.a[1],c=t.b[2]-t.a[2],l=a*a+o*o+c*c,u=l>0?s(((e[0]-t.a[0])*a+(e[1]-t.a[1])*o+(e[2]-t.a[2])*c)/l,0,1):0;n=t.a[0]+a*u,r=t.a[1]+o*u,i=t.a[2]+c*u}return Math.hypot(e[0]-n,e[1]-r,e[2]-i)-t.radius}function h(e={}){let t=e.tier??`high`;t in l||o(`INVALID_CONFIG`,`tier ${String(t)} unknown`);let n=l[t],r=e.clothCols??n.clothCols,i=e.clothRows??n.clothRows,a=e.hairGuides??n.hairGuides,c=e.hairSegments??n.hairSegments,d=e.clothSpacing??.045,f=e.hairSegmentLength??.035,p=e.scalpCenter??[0,1.62,.06],m=e.scalpRadius??.11,h=e.clothOrigin??[-(r-1)*d/2,1.55,0],g=e.clothThickness??u.clothThickness,_=e.hairRadius??u.hairRadius;for(let[e,t]of[[r,`clothCols`],[i,`clothRows`],[a,`hairGuides`],[c,`hairSegments`]])(!Number.isInteger(e)||e<2)&&o(`INVALID_CONFIG`,`${t} must be an integer >= 2, got ${e}`);d>0&&f>0&&m>0||o(`INVALID_CONFIG`,`spacing/segmentLength/scalpRadius must be > 0`),g>0&&_>0||o(`INVALID_CONFIG`,`clothThickness/hairRadius must be > 0`);let v=r*i,y=a*(c+1),b=v+y;b>n.maxParticles&&o(`LIMIT_EXCEEDED`,`${b} particles exceeds ${t} cap ${n.maxParticles}`);let x=new Float64Array(b*3),S=new Float64Array(b).fill(1),C=new Float64Array(b),w=new Uint8Array(b),T=new Int32Array(b),E=new Int32Array(b),D=new Int32Array(b),O=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(e.seed??1337),k=e.pinTopRow??!0,A=Math.min(.022,g*1.8),j=Math.max(1,Math.floor(i/2));for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e<=j,a=i?e:2*j-e,o=s(Math.abs(e-j)/2,0,1);x[n*3]=h[0]+t*d,x[n*3+1]=h[1]-a*d*.92,x[n*3+2]=h[2]+A/2*(i?1:-1)*o+Math.sin(t/Math.max(1,r-1)*Math.PI)*.01+(O()-.5)*.002,C[n]=g,w[n]=0,T[n]=0,E[n]=t,D[n]=e,e===0&&(k||t===0||t===r-1)&&(S[n]=0)}let M=Math.PI*(3-Math.sqrt(5));for(let e=0;e<a;e++){let t=1-(a===1?0:e/(a-1))*1.15,n=Math.sqrt(Math.max(0,1-t*t)),r=M*e,i=[Math.cos(r)*n,t,Math.sin(r)*n],o=O()*Math.PI*2;for(let t=0;t<=c;t++){let n=v+e*(c+1)+t,r=m+t*f*.22,a=t*f*.97,s=Math.sin(o+t*.55)*.006*(t/c);x[n*3]=p[0]+i[0]*r+s,x[n*3+1]=p[1]+i[1]*m-a+(t===0?0:i[1]*t*f*.1),x[n*3+2]=p[2]+i[2]*r+s*.6,C[n]=_,w[n]=1,T[n]=e,E[n]=t,D[n]=0,t===0&&(S[n]=0)}}let N=[],P=(e,t,n)=>{let r=x[t*3]-x[e*3],i=x[t*3+1]-x[e*3+1],a=x[t*3+2]-x[e*3+2];N.push({i:e,j:t,restLength:Math.hypot(r,i,a),kind:n})};for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*r+t;t+1<r&&P(n,n+1,0),e+1<i&&P(n,n+r,0),t+1<r&&e+1<i&&(P(n,n+r+1,1),P(n+1,n+r,1)),t+2<r&&P(n,n+2,2),e+2<i&&P(n,n+2*r,2)}for(let e=0;e<a;e++){let t=v+e*(c+1);for(let e=0;e<c;e++)P(t+e,t+e+1,3);for(let e=0;e+2<=c;e++)P(t+e,t+e+2,4)}let F=[];for(let e=0;e+1<i;e++)for(let t=0;t+1<r;t++){let n=e*r+t;F.push(n,n+r,n+1,n+1,n+r,n+r+1)}return{particleCount:b,clothCount:v,hairCount:y,clothCols:r,clothRows:i,hairGuides:a,hairSegments:c,positions:x,prevPositions:new Float64Array(x),velocities:new Float64Array(b*3),invMass:S,radius:C,kind:w,group:T,coordA:E,coordB:D,constraints:N,clothTriangles:Int32Array.from(F),stepCount:0,simTime:0}}function g(e,t){for(let n=0;n<e.particleCount;n++)e.radius[n]=e.kind[n]===0?t.clothThickness:t.hairRadius}function _(e,t,n,r){let i=Math.imul(e,0x8da6b343)^Math.imul(t,0xd8163841)^Math.imul(n,0xcb1ab31f);return i^=i>>>13,i=Math.imul(i,374761393),(i^=i>>>16)>>>0&r-1}function v(e,t,n,r,i){n>0&&Number.isFinite(n)||o(`INVALID_CONFIG`,`cellSize must be > 0, got ${n}`),(!Number.isInteger(r)||r<16||r&r-1)&&o(`INVALID_CONFIG`,`tableSize must be a power of two >= 16, got ${r}`);let a=i?.cellCoords??new Int32Array(t*3),s=i?.counts??new Int32Array(r);s.fill(0);let c=i?.buckets??new Int32Array(t);for(let i=0;i<t;i++){let t=Math.floor(e[i*3]/n),o=Math.floor(e[i*3+1]/n),l=Math.floor(e[i*3+2]/n);a[i*3]=t,a[i*3+1]=o,a[i*3+2]=l;let u=_(t,o,l,r);c[i]=u,s[u]=s[u]+1}let l=i?.bucketStart??new Int32Array(r+1);l[0]=0;let u=0,d=0;for(let e=0;e<r;e++)l[e+1]=l[e]+s[e],s[e]>0&&u++,s[e]>d&&(d=s[e]);let f=i?.entries??new Int32Array(t),p=i?.cursor??new Int32Array(r);p.set(l.subarray(0,r));for(let e=0;e<t;e++){let t=c[e];f[p[t]]=e,p[t]=p[t]+1}return{cellSize:n,tableSize:r,cellCoords:a,bucketStart:l,entries:f,occupiedBuckets:u,maxBucketLoad:d}}function y(e,t,n,r){let i=e.kind[t];return i!==e.kind[n]||e.group[t]!==e.group[n]?!1:i===0?Math.abs(e.coordA[t]-e.coordA[n])<=r.excludeClothRing&&Math.abs(e.coordB[t]-e.coordB[n])<=r.excludeClothRing:Math.abs(e.coordA[t]-e.coordA[n])<=r.excludeHairSegments}function b(e,t,n,r,i){let a=e.particleCount,o=0;for(let t=0;t<a;t++)o=Math.max(o,e.radius[t]);let s=2*o,c=Math.max(s,n??s),u=v(e.positions,a,c,l[t.tier].hashTableSize,i),d=0,f=0,p=0,m=0,h=0,g=0,b=e.positions,x=u.cellCoords,S=u.bucketStart,C=u.entries;for(let n=0;n<a;n++){let i=x[n*3],a=x[n*3+1],o=x[n*3+2];for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let v=_(i+l,a+c,o+s,u.tableSize);for(let u=S[v];u<S[v+1];u++){let _=C[u];if(_<=n||x[_*3]!==i+l||x[_*3+1]!==a+c||x[_*3+2]!==o+s||y(e,n,_,t))continue;d++;let v=b[_*3]-b[n*3],S=b[_*3+1]-b[n*3+1],w=b[_*3+2]-b[n*3+2],T=e.radius[n]+e.radius[_],E=v*v+S*S+w*w;if(E>=T*T)continue;let D=Math.sqrt(E),O=T-D;f++;let k=e.kind[n],A=e.kind[_];k===0&&A===0?m++:k===1&&A===1?h++:g++,O>p&&(p=O),r&&r(n,_,D,O)}}}return{candidatePairs:d,contactCount:f,maxPenetration:p,hash:u,counts:{clothCloth:m,hairHair:h,clothHair:g}}}function x(e,t,n){let r=[],i=b(e,t,n,(t,n,i,a)=>{r.push({i:t,j:n,distance:i,penetration:a,pairKind:function(e,t,n){let r=e.kind[t],i=e.kind[n];return r===0&&i===0?`cloth-cloth`:r===1&&i===1?`hair-hair`:`cloth-hair`}(e,t,n)})});return r.sort((e,t)=>e.i-t.i||e.j-t.j),{contacts:r,candidatePairs:i.candidatePairs,hash:i.hash,maxPenetration:i.maxPenetration,counts:i.counts}}function S(e,t){let n=e.positions,r=0;for(let i=0;i<e.particleCount;i++){if(e.invMass[i]<=0)continue;let a=e.radius[i];for(let e of t){let t=[n[i*3],n[i*3+1],n[i*3+2]],o=m(t,e);if(!(o>=a)){if(r++,e.kind===`plane`){let r=a-o;n[i*3]=t[0]+e.normal[0]*r,n[i*3+1]=t[1]+e.normal[1]*r,n[i*3+2]=t[2]+e.normal[2]*r}else{let r,o,c;if(e.kind===`sphere`)r=e.center[0],o=e.center[1],c=e.center[2];else{let n=e.b[0]-e.a[0],i=e.b[1]-e.a[1],a=e.b[2]-e.a[2],l=n*n+i*i+a*a,u=l>0?s(((t[0]-e.a[0])*n+(t[1]-e.a[1])*i+(t[2]-e.a[2])*a)/l,0,1):0;r=e.a[0]+n*u,o=e.a[1]+i*u,c=e.a[2]+a*u}let l=t[0]-r,u=t[1]-o,d=t[2]-c,f=Math.hypot(l,u,d),p=e.radius+a;if(f>1e-12){let e=p/f;n[i*3]=r+l*e,n[i*3+1]=o+u*e,n[i*3+2]=c+d*e}else n[i*3]=r,n[i*3+1]=o+p,n[i*3+2]=c}}}}return r}function C(e,t,n={},r=[]){(!(t>0)||t>.1||!Number.isFinite(t))&&o(`INVALID_INPUT`,`dt must be in (0, 0.1], got ${t}`);let i=d(n),a=r.map(p);g(e,i);let s=e.particleCount,c=e.positions,u=e.prevPositions,f=t/i.substeps,h=Math.exp(-i.dampingPerSecond*f),_=new Float64Array(s*3),v=new Int32Array(s),y=function(e,t){return{cellCoords:new Int32Array(e*3),counts:new Int32Array(t),buckets:new Int32Array(e),bucketStart:new Int32Array(t+1),entries:new Int32Array(e),cursor:new Int32Array(t)}}(s,l[i.tier].hashTableSize),x=null,C=0;for(let t=0;t<i.substeps;t++){for(let t=0;t<s;t++){let n=t*3;if(e.invMass[t]<=0){u[n]=c[n],u[n+1]=c[n+1],u[n+2]=c[n+2];continue}let r=(c[n]-u[n])*h,a=(c[n+1]-u[n+1])*h,o=(c[n+2]-u[n+2])*h;u[n]=c[n],u[n+1]=c[n+1],u[n+2]=c[n+2],c[n]=c[n]+r+i.windX*f*f,c[n+1]=c[n+1]+a+i.gravityY*f*f,c[n+2]=c[n+2]+o}for(let n=0;n<i.iterations;n++){_.fill(0),v.fill(0);for(let t of e.constraints){let n=e.invMass[t.i],r=e.invMass[t.j],a=n+r;if(a<=0)continue;let o=t.i*3,s=t.j*3,l=c[s]-c[o],u=c[s+1]-c[o+1],d=c[s+2]-c[o+2],f=Math.hypot(l,u,d);if(f<1e-12)continue;let p=(f-t.restLength)/f*i.constraintStiffness/a;n>0&&(_[o]=_[o]+l*p*n,_[o+1]=_[o+1]+u*p*n,_[o+2]=_[o+2]+d*p*n,v[t.i]=v[t.i]+1),r>0&&(_[s]=_[s]-l*p*r,_[s+1]=_[s+1]-u*p*r,_[s+2]=_[s+2]-d*p*r,v[t.j]=v[t.j]+1)}if(i.selfCollision){let r=b(e,i,void 0,(t,n,r,a)=>{let o=e.invMass[t],s=e.invMass[n],l=o+s;if(l<=0)return;let d=t*3,f=n*3,p,m,h;if(r>1e-12)p=(c[f]-c[d])/r,m=(c[f+1]-c[d+1])/r,h=(c[f+2]-c[d+2])/r;else{let e=(t*0x9e3779b1+n*40503>>>0)%3;p=+(e===0),m=+(e===1),h=+(e===2)}let g=a*i.contactStiffness/l,y=c[f]-u[f]-(c[d]-u[d]),b=c[f+1]-u[f+1]-(c[d+1]-u[d+1]),x=c[f+2]-u[f+2]-(c[d+2]-u[d+2]),S=y*p+b*m+x*h,C=i.friction/l,w=(y-S*p)*C,T=(b-S*m)*C,E=(x-S*h)*C;o>0&&(_[d]=_[d]+(-p*g+w)*o,_[d+1]=_[d+1]+(-m*g+T)*o,_[d+2]=_[d+2]+(-h*g+E)*o,v[t]=v[t]+1),s>0&&(_[f]=_[f]+(p*g-w)*s,_[f+1]=_[f+1]+(m*g-T)*s,_[f+2]=_[f+2]+(h*g-E)*s,v[n]=v[n]+1)},y);x=r,t===0&&n===0&&(C=r.maxPenetration)}for(let t=0;t<s;t++){if(e.invMass[t]<=0||v[t]===0)continue;let n=1/v[t],r=t*3;c[r]=c[r]+_[r]*n,c[r+1]=c[r+1]+_[r+1]*n,c[r+2]=c[r+2]+_[r+2]*n}a.length>0&&S(e,a)}}let w=!0;for(let t=0;t<s;t++){let n=t*3;for(let r=0;r<3;r++){let i=e.invMass[t]<=0?0:(c[n+r]-u[n+r])/f;e.velocities[n+r]=i,Number.isFinite(c[n+r])&&Number.isFinite(i)||(w=!1)}}e.stepCount++,e.simTime+=t;let T=i.selfCollision?b(e,i,void 0,null,y):null,E=0,D=0,O=0;for(let t of e.constraints){if(t.kind===2||t.kind===4)continue;let e=t.i*3,n=t.j*3,r=Math.hypot(c[n]-c[e],c[n+1]-c[e+1],c[n+2]-c[e+2]),i=Math.abs(r-t.restLength)/t.restLength;E+=i,O++,i>D&&(D=i)}let k=T??x;return{backend:`cpu-xpbd-reference`,particleCount:s,clothCount:e.clothCount,hairCount:e.hairCount,candidatePairs:k?.candidatePairs??0,contactCount:T?.contactCount??0,clothClothContacts:T?.counts.clothCloth??0,hairHairContacts:T?.counts.hairHair??0,clothHairContacts:T?.counts.clothHair??0,maxPenetrationBefore:C,maxPenetrationAfter:T?.maxPenetration??0,maxColliderPenetrationAfter:a.length>0?function(e,t){let n=0;for(let r=0;r<e.particleCount;r++){if(e.invMass[r]<=0)continue;let i=[e.positions[r*3],e.positions[r*3+1],e.positions[r*3+2]];for(let a of t)n=Math.max(n,e.radius[r]-m(i,a))}return Math.max(0,n)}(e,a):0,meanStretchError:O>0?E/O:0,maxStretchError:D,occupiedHashBuckets:k?.hash.occupiedBuckets??0,maxHashBucketLoad:k?.hash.maxBucketLoad??0,finite:w}}var w=65536,T=`
// Cloth + hair-guide self-collision compute (Hengin, clean-room).
// One spatial hash over cloth particles and hair guide points.
// Kernels per iteration: clearHash, clearDeltas, buildHash,
// separateContacts, solveDistanceJacobi, applyDeltas,
// projectColliders. Deltas accumulate in fixed-point atomics
// (scale in params.deltaScale); hash entry order is atomic, so
// GPU results are not bit-identical between runs.
struct Params {
  particleCount: u32,
  constraintCount: u32,
  colliderCount: u32,
  tableSize: u32,
  cellSize: f32,
  friction: f32,
  contactStiffness: f32,
  constraintStiffness: f32,
  excludeClothRing: i32,
  excludeHairSegments: i32,
  deltaScale: f32,
  maxPerCell: u32,
};
struct Particle {
  pos: vec3<f32>, invMass: f32,
  prev: vec3<f32>, radius: f32,
};
struct Constraint { i: u32, j: u32, restLength: f32, kind: u32 };
// kind: 0 sphere (a=center), 1 capsule (a..b), 2 plane (a=normal,
// radius=offset). radius includes the particle radius at test time.
struct Collider {
  kind: u32, radius: f32, _p0: f32, _p1: f32,
  a: vec3<f32>, _p2: f32,
  b: vec3<f32>, _p3: f32,
};
struct Delta { x: atomic<i32>, y: atomic<i32>, z: atomic<i32>, count: atomic<u32> };

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(2) var<storage, read> meta: array<vec4<i32>>;
@group(0) @binding(3) var<storage, read_write> cellCoords: array<vec4<i32>>;
@group(0) @binding(4) var<storage, read_write> hashCounts: array<atomic<u32>>;
@group(0) @binding(5) var<storage, read_write> hashEntries: array<u32>;
@group(0) @binding(6) var<storage, read_write> deltas: array<Delta>;
@group(0) @binding(7) var<storage, read> constraints: array<Constraint>;
@group(0) @binding(8) var<storage, read> colliders: array<Collider>;
// stats: [0]=contacts [1]=hash overflow drops [2]=candidate pairs
@group(0) @binding(9) var<storage, read_write> stats: array<atomic<u32>>;

fn hashCell(c: vec3<i32>) -> u32 {
  var h = bitcast<u32>(c.x) * 0x8da6b343u
        ^ bitcast<u32>(c.y) * 0xd8163841u
        ^ bitcast<u32>(c.z) * 0xcb1ab31fu;
  h = h ^ (h >> 13u);
  h = h * 0x165667b1u;
  h = h ^ (h >> 16u);
  return h & (params.tableSize - 1u);
}

fn pairExcluded(i: u32, j: u32) -> bool {
  let a = meta[i];
  let b = meta[j];
  if (a.x != b.x) { return false; }        // cloth-hair always tested
  if (a.y != b.y) { return false; }        // different mesh/strand
  if (a.x == 0) {                          // cloth grid ring
    return abs(a.z - b.z) <= params.excludeClothRing
        && abs(a.w - b.w) <= params.excludeClothRing;
  }
  return abs(a.z - b.z) <= params.excludeHairSegments; // same strand
}

fn addDelta(idx: u32, d: vec3<f32>) {
  let s = params.deltaScale;
  atomicAdd(&deltas[idx].x, i32(round(d.x * s)));
  atomicAdd(&deltas[idx].y, i32(round(d.y * s)));
  atomicAdd(&deltas[idx].z, i32(round(d.z * s)));
  atomicAdd(&deltas[idx].count, 1u);
}

@compute @workgroup_size(64)
fn clearHash(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.tableSize) { return; }
  atomicStore(&hashCounts[gid.x], 0u);
  if (gid.x == 0u) {
    atomicStore(&stats[0], 0u);
    atomicStore(&stats[1], 0u);
    atomicStore(&stats[2], 0u);
  }
}

@compute @workgroup_size(64)
fn clearDeltas(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.particleCount) { return; }
  atomicStore(&deltas[gid.x].x, 0);
  atomicStore(&deltas[gid.x].y, 0);
  atomicStore(&deltas[gid.x].z, 0);
  atomicStore(&deltas[gid.x].count, 0u);
}

@compute @workgroup_size(64)
fn buildHash(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.particleCount) { return; }
  let cell = vec3<i32>(floor(particles[i].pos / params.cellSize));
  cellCoords[i] = vec4<i32>(cell, 0);
  let bucket = hashCell(cell);
  let slot = atomicAdd(&hashCounts[bucket], 1u);
  if (slot >= params.maxPerCell) {
    atomicAdd(&stats[1], 1u); // overflow drop, counted not silent
    return;
  }
  hashEntries[bucket * params.maxPerCell + slot] = i;
}

@compute @workgroup_size(64)
fn separateContacts(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.particleCount) { return; }
  let pi = particles[i];
  let ci = cellCoords[i].xyz;
  for (var dz = -1; dz <= 1; dz++) {
  for (var dy = -1; dy <= 1; dy++) {
  for (var dx = -1; dx <= 1; dx++) {
    let cell = ci + vec3<i32>(dx, dy, dz);
    let bucket = hashCell(cell);
    let count = min(atomicLoad(&hashCounts[bucket]), params.maxPerCell);
    for (var e = 0u; e < count; e++) {
      let j = hashEntries[bucket * params.maxPerCell + e];
      if (j <= i) { continue; }
      if (any(cellCoords[j].xyz != cell)) { continue; }
      if (pairExcluded(i, j)) { continue; }
      atomicAdd(&stats[2], 1u);
      let pj = particles[j];
      let wSum = pi.invMass + pj.invMass;
      if (wSum <= 0.0) { continue; }
      let d = pj.pos - pi.pos;
      let contactDist = pi.radius + pj.radius;
      let distSq = dot(d, d);
      if (distSq >= contactDist * contactDist) { continue; }
      atomicAdd(&stats[0], 1u);
      let dist = sqrt(distSq);
      var n = vec3<f32>(0.0, 1.0, 0.0);
      if (dist > 1e-6) { n = d / dist; }
      let push = (contactDist - dist) * params.contactStiffness / wSum;
      let rel = (pj.pos - pj.prev) - (pi.pos - pi.prev);
      let relT = rel - dot(rel, n) * n;
      let fr = relT * (params.friction / wSum);
      if (pi.invMass > 0.0) { addDelta(i, (-n * push + fr) * pi.invMass); }
      if (pj.invMass > 0.0) { addDelta(j, (n * push - fr) * pj.invMass); }
    }
  }}}
}

@compute @workgroup_size(64)
fn solveDistanceJacobi(@builtin(global_invocation_id) gid: vec3<u32>) {
  let cIdx = gid.x;
  if (cIdx >= params.constraintCount) { return; }
  let c = constraints[cIdx];
  let a = particles[c.i];
  let b = particles[c.j];
  let wSum = a.invMass + b.invMass;
  if (wSum <= 0.0) { return; }
  let d = b.pos - a.pos;
  let dist = length(d);
  if (dist < 1e-9) { return; }
  let s = ((dist - c.restLength) / dist)
        * params.constraintStiffness / wSum;
  if (a.invMass > 0.0) { addDelta(c.i, d * s * a.invMass); }
  if (b.invMass > 0.0) { addDelta(c.j, -d * s * b.invMass); }
}

@compute @workgroup_size(64)
fn applyDeltas(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.particleCount) { return; }
  if (particles[i].invMass <= 0.0) { return; }
  let count = atomicLoad(&deltas[i].count);
  if (count == 0u) { return; }
  let inv = 1.0 / (params.deltaScale * f32(count));
  let d = vec3<f32>(
    f32(atomicLoad(&deltas[i].x)),
    f32(atomicLoad(&deltas[i].y)),
    f32(atomicLoad(&deltas[i].z))) * inv;
  particles[i].pos = particles[i].pos + d;
}

@compute @workgroup_size(64)
fn projectColliders(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.particleCount) { return; }
  if (particles[i].invMass <= 0.0) { return; }
  var p = particles[i].pos;
  let r = particles[i].radius;
  for (var k = 0u; k < params.colliderCount; k++) {
    let c = colliders[k];
    if (c.kind == 2u) {
      let sd = dot(p, c.a) - c.radius;
      if (sd < r) { p = p + c.a * (r - sd); }
    } else {
      var anchor = c.a;
      if (c.kind == 1u) {
        let ab = c.b - c.a;
        let lenSq = dot(ab, ab);
        var t = 0.0;
        if (lenSq > 0.0) { t = clamp(dot(p - c.a, ab) / lenSq, 0.0, 1.0); }
        anchor = c.a + ab * t;
      }
      let d = p - anchor;
      let dist = length(d);
      let target = c.radius + r;
      if (dist < target) {
        if (dist > 1e-6) { p = anchor + d * (target / dist); }
        else { p = anchor + vec3<f32>(0.0, target, 0.0); }
      }
    }
  }
  particles[i].pos = p;
}
`;function E(e){let t=l[e.settings.tier].maxParticles;return e.settings.selfCollision?e.particleCount>t?{backend:`cpu-xpbd-reference`,label:`Particle count ${e.particleCount} exceeds ${e.settings.tier} cap ${t}; CPU XPBD reference.`}:e.webgpuAdapterAvailable?{backend:`webgpu-compute`,label:`WebGPU compute dispatch (WGSL spatial hash); execution on this device is only proven by a completed readback.`}:{backend:`cpu-xpbd-reference`,label:`No WebGPU adapter available; CPU XPBD Jacobi reference (same algorithm as the WGSL kernels), labelled fallback.`}:{backend:`cpu-xpbd-reference`,label:`Self-collision disabled by settings; CPU XPBD reference.`}}function D(e,t,n){let r=e.particleCount,i=l[t.tier].hashTableSize,a=0;for(let t=0;t<r;t++)a=Math.max(a,e.radius[t]);let o=e=>Math.max(1,Math.ceil(e/64)),s={params:48,particles:r*32,meta:r*16,cellCoords:r*16,hashCounts:i*4,hashEntries:i*32*4,deltas:r*16,constraints:Math.max(1,e.constraints.length)*16,colliders:Math.max(1,n)*48,stats:12};return{workgroupSize:64,kernelsPerIteration:[{name:`clearHash`,workgroups:o(i)},{name:`clearDeltas`,workgroups:o(r)},{name:`buildHash`,workgroups:o(r)},{name:`separateContacts`,workgroups:o(r)},{name:`solveDistanceJacobi`,workgroups:o(e.constraints.length)},{name:`applyDeltas`,workgroups:o(r)},{name:`projectColliders`,workgroups:o(r)}],bufferBytes:s,totalBufferBytes:Object.values(s).reduce((e,t)=>e+t,0),cellSize:2*a,tableSize:i}}function O(e){let t=new Float32Array(e.particleCount*8);for(let n=0;n<e.particleCount;n++){let r=n*8,i=n*3;t[r]=e.positions[i],t[r+1]=e.positions[i+1],t[r+2]=e.positions[i+2],t[r+3]=e.invMass[n],t[r+4]=e.prevPositions[i],t[r+5]=e.prevPositions[i+1],t[r+6]=e.prevPositions[i+2],t[r+7]=e.radius[n]}return t}function k(e){let t=new Int32Array(e.particleCount*4);for(let n=0;n<e.particleCount;n++)t[n*4]=e.kind[n],t[n*4+1]=e.group[n],t[n*4+2]=e.coordA[n],t[n*4+3]=e.coordB[n];return t}function A(e){let t=new ArrayBuffer(Math.max(1,e.constraints.length)*16),n=new Uint32Array(t),r=new Float32Array(t);return e.constraints.forEach((e,t)=>{n[t*4]=e.i,n[t*4+1]=e.j,r[t*4+2]=e.restLength,n[t*4+3]=e.kind}),t}function j(e){let t=new ArrayBuffer(Math.max(1,e.length)*48),n=new Uint32Array(t),r=new Float32Array(t);return e.forEach((e,t)=>{let i=p(e),a=t*12;n[a]=i.kind===`sphere`?0:i.kind===`capsule`?1:2,r[a+1]=i.kind===`plane`?i.offset:i.radius;let o=i.kind===`sphere`?i.center:i.kind===`capsule`?i.a:i.normal;r[a+4]=o[0],r[a+5]=o[1],r[a+6]=o[2],i.kind===`capsule`&&(r[a+8]=i.b[0],r[a+9]=i.b[1],r[a+10]=i.b[2])}),t}function M(e,t,n){let r=D(e,t,n),i=new ArrayBuffer(48),a=new Uint32Array(i),o=new Float32Array(i),s=new Int32Array(i);return a[0]=e.particleCount,a[1]=e.constraints.length,a[2]=n,a[3]=r.tableSize,o[4]=r.cellSize,o[5]=t.friction,o[6]=t.contactStiffness,o[7]=t.constraintStiffness,s[8]=t.excludeClothRing,s[9]=t.excludeHairSegments,o[10]=w,a[11]=32,i}var N=`han-cloth-hair-selfcollision`,P=e=>[...e].map(e=>e===0?0:e);function F(e){let t=e.state;return{format:N,version:1,settings:{...e.settings},colliders:e.colliders.map(e=>({...e})),clothCols:t.clothCols,clothRows:t.clothRows,hairGuides:t.hairGuides,hairSegments:t.hairSegments,positions:P(t.positions),prevPositions:P(t.prevPositions),velocities:P(t.velocities),invMass:P(t.invMass),radius:P(t.radius),kind:P(t.kind),group:P(t.group),coordA:P(t.coordA),coordB:P(t.coordB),constraints:t.constraints.map(e=>[e.i,e.j,e.restLength,e.kind]),clothTriangles:P(t.clothTriangles),stepCount:t.stepCount,simTime:t.simTime}}function I(e,t,n){return Array.isArray(e)&&e.length===n&&e.every(e=>typeof e==`number`&&Number.isFinite(e))||o(`INVALID_INPUT`,`.hm field ${t} must be ${n} finite numbers`),Float64Array.from(e)}function L(e,t,n){return Array.isArray(e)&&e.length===n&&e.every(e=>Number.isInteger(e))||o(`INVALID_INPUT`,`.hm field ${t} must be ${n} integers`),Int32Array.from(e)}function R(e){e.format!==`han-cloth-hair-selfcollision`&&o(`INVALID_INPUT`,`.hm format ${String(e.format)}, expected ${N}`),e.version!==1&&o(`INVALID_INPUT`,`.hm version ${String(e.version)}, expected 1`);let t=d(e.settings);Array.isArray(e.colliders)||o(`INVALID_INPUT`,`.hm colliders must be an array`);let n=e.colliders.map(p),r=e.clothCols,i=e.clothRows,a=e.hairGuides,s=e.hairSegments;for(let[e,t]of[[r,`clothCols`],[i,`clothRows`],[a,`hairGuides`],[s,`hairSegments`]])(!Number.isInteger(e)||e<2)&&o(`INVALID_INPUT`,`.hm ${t} invalid`);let u=r*i,f=a*(s+1),m=u+f;m>l[t.tier].maxParticles&&o(`LIMIT_EXCEEDED`,`.hm particle count ${m} exceeds tier cap`);let h=L(e.kind,`kind`,m),g=new Uint8Array(m);for(let e=0;e<m;e++)h[e]!==0&&h[e]!==1&&o(`INVALID_INPUT`,`.hm kind[${e}] invalid`),g[e]=h[e];Array.isArray(e.constraints)||o(`INVALID_INPUT`,`.hm constraints must be an array`);let _=e.constraints.map((e,t)=>{Array.isArray(e)&&e.length===4||o(`INVALID_INPUT`,`.hm constraint ${t} must be [i,j,rest,kind]`);let[n,r,i,a]=e;return(!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||n>=m||r>=m||!Number.isFinite(i)||i<=0||!Number.isInteger(a)||a<0||a>4)&&o(`INVALID_INPUT`,`.hm constraint ${t} invalid`),{i:n,j:r,restLength:i,kind:a}}),v=L(e.clothTriangles,`clothTriangles`,(r-1)*(i-1)*6);for(let e of v)(e<0||e>=u)&&o(`INVALID_INPUT`,`.hm clothTriangles index out of range`);return(!Number.isInteger(e.stepCount)||e.stepCount<0)&&o(`INVALID_INPUT`,`.hm stepCount invalid`),{settings:t,colliders:n,state:{particleCount:m,clothCount:u,hairCount:f,clothCols:r,clothRows:i,hairGuides:a,hairSegments:s,positions:I(e.positions,`positions`,m*3),prevPositions:I(e.prevPositions,`prevPositions`,m*3),velocities:I(e.velocities,`velocities`,m*3),invMass:I(e.invMass,`invMass`,m),radius:I(e.radius,`radius`,m),kind:g,group:L(e.group,`group`,m),coordA:L(e.coordA,`coordA`,m),coordB:L(e.coordB,`coordB`,m),constraints:_,clothTriangles:v,stepCount:e.stepCount,simTime:c(e.simTime,`simTime`)}}}function z(e){return n({manifest:{format:N,version:1,authority:`cloth-hair-selfcollision-lane`},scene:F(e),config:{}})}function B(e){let n=t(e);return n.manifest.format!==`han-cloth-hair-selfcollision`&&o(`INVALID_INPUT`,`hm manifest format ${String(n.manifest.format)}`),n.manifest.version!==1&&o(`INVALID_INPUT`,`hm manifest version ${String(n.manifest.version)}`),R(n.scene)}export{C as _,z as a,x as c,j as d,A as f,E as g,O as h,B as i,D as l,M as m,f as n,r as o,k as p,T as r,h as s,i as t,d as u};