const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/fitting-DMsF6gbY.js","assets/three.core-CnBBZoHq.js","assets/poses-CyrdfOm_.js","assets/fitting-dofK2FUs.css","assets/process-MWnVHBoD.js","assets/performance-2vZsnmWS.js","assets/process-Bx615-M5.css"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,At as i,B as a,Bn as o,C as s,Ct as c,D as l,Dn as u,Dt as d,E as f,Et as p,F as m,Fn as h,G as g,Gn as _,H as v,Hn as y,I as b,In as x,J as S,Jn as C,K as w,L as T,Ln as E,Lt as D,M as O,Mn as k,N as ee,Nn as A,Nt as te,O as j,On as ne,Ot as M,P as N,Pn as re,Q as ie,Qn as P,R as ae,Rn as F,Rt as oe,S as se,Sn as ce,St as le,T as I,Tt as L,U as ue,Un as de,V as fe,Vn as pe,W as me,X as he,Xn as ge,Y as _e,Yn as ve,Z as ye,Zn as R,_ as be,_n as xe,_t as Se,a as Ce,ar as we,at as Te,b as Ee,bn as De,bt as Oe,c as z,cr as ke,ct as B,d as V,dr as H,dt as U,er as Ae,et as W,f as je,fr as Me,ft as G,g as Ne,gn as Pe,gt as Fe,h as Ie,hn as Le,ht as Re,i as ze,ir as Be,it as Ve,jt as He,k as Ue,kn as We,kt as Ge,lr as Ke,lt as qe,m as Je,mr as Ye,mt as Xe,n as Ze,nr as Qe,nt as $e,o as et,or as tt,ot as K,p as nt,pr as q,q as rt,qn as it,r as at,rr as ot,rt as st,s as ct,sr as lt,st as ut,tr as dt,tt as ft,u as pt,ur as mt,ut as ht,v as gt,vn as _t,vt,w as yt,wt as bt,x as xt,xn as St,xt as Ct,y as wt,yt as Tt,zn as Et,zt as Dt}from"./three.core-CnBBZoHq.js";import{a as Ot,c as kt,d as At,i as jt,l as Mt,n as Nt,o as Pt,r as Ft,s as It,t as Lt,u as Rt}from"./performance-2vZsnmWS.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var zt=class extends Error{};async function Bt(e,t,n,r=fetch){let i=n?.[t];if(n&&!/^[0-9a-f]{64}$/.test(i))throw new zt(`Missing revision for `+t);let a=e+t+(i?`?rev=`+i:``);for(let e=0;e<2;e++){let n=await r(a,{cache:e?`reload`:i?`default`:`no-cache`});if(!n.ok)throw Error(`Could not load `+t+` (`+n.status+`)`);let o=await n.arrayBuffer();if(!i||!globalThis.crypto?.subtle)return o;let s=await crypto.subtle.digest(`SHA-256`,o);if(Array.from(new Uint8Array(s),e=>e.toString(16).padStart(2,`0`)).join(``)===i)return o}throw new zt(`Different build of `+t)}async function Vt(e,t,n,r){let i=await Bt(t,n,r),a=n.endsWith(`.png`)?`image/png`:`image/jpeg`,o=URL.createObjectURL(new Blob([i],{type:a}));try{return await e.loadAsync(o)}finally{URL.revokeObjectURL(o)}}function Ht(e,t,n,r){if(e.lipAtlas){let{layout:n,voiceRow:r}=e.lipAtlas,[i,a]=t.map(e=>e.image);if(!i||!a||i.width!==a.width||i.height!==a.height)throw new zt(`Lip colour and normal sizes disagree`);if(n){let[e,t]=n,a=i.width/e;if(!Number.isInteger(a)||a*t+(r?.tileSize||0)!==i.height||r&&(r.offsetY!==a*t||r.tileSize*r.states.length!==i.width))throw new zt(`Lip tiles disagree with the expression layout`)}}for(let[t,i]of[[e.strainAtlas,n],[e.orbitalAtlas,r]]){if(!t||!i)continue;let{width:e,height:n}=i.image;if(t.width&&e!==t.width||t.height&&n!==t.height||t.rows&&n%t.rows||t.columns&&e%t.columns)throw new zt(`Wrong tile dimensions in `+t.file)}}function Ut(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + max( fwidth( diffuseColor.a ), 0.00001 ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Gt={basic:{uniforms:H([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:H([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:H([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:H([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:H([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new V(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:H([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:H([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:H([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:H([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:H([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:H([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:H([Y.common,Y.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:H([Y.lights,Y.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Gt.physical={uniforms:H([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Kt={r:0,b:0,g:0},qt=new ut,Jt=new K;Jt.set(-1,0,0,0,1,0,0,0,1);function Yt(e,t,n,i,a,o){let s=new V(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let a=m(n);a&&(a.isCubeTexture||a.mapping===306)?(u===void 0&&(u=new B(new et(1,1,1),new r({name:`BackgroundCubeMaterial`,uniforms:Be(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qt.makeRotationFromEuler(n.backgroundRotation)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jt),u.material.toneMapped=je.getTransfer(a.colorSpace)!==ne,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new B(new L(2,2),new r({name:`BackgroundMaterial`,uniforms:Be(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=je.getTransfer(a.colorSpace)!==ne,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(Kt,Ke(e)),n.buffers.color.setClear(Kt.r,Kt.g,Kt.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Xt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Zt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Qt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(q(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $t(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bt,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var en=4,tn=[.125,.215,.35,.446,.526,.582],nn=20,rn=256,an=new le,on=new V,sn=null,cn=0,ln=0,un=!1,dn=new P,fn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dn}=i;sn=this._renderer.getRenderTarget(),cn=this._renderer.getActiveCubeFace(),ln=this._renderer.getActiveMipmapLevel(),un=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sn,cn,ln),this._renderer.xr.enabled=un,e.scissorTest=!1,hn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sn=this._renderer.getRenderTarget(),cn=this._renderer.getActiveCubeFace(),ln=this._renderer.getActiveMipmapLevel(),un=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:he,minFilter:he,generateMipmaps:!1,type:ee,format:oe,colorSpace:e,depthBuffer:!1},i=mn(t,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mn(t,n,r);let{_lodMax:e}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pn(e)),this._blurMaterial=_n(e,t,n),this._ggxMaterial=gn(e,t,n)}return i}_compileMaterial(e){let t=new B(new z,e);this._renderer.compile(t,an)}_sceneToCubeUV(e,t,n,r,i){let a=new c(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(on),l.toneMapping=0,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new B(new et,new qe({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,p=f.material,m=!1,h=e.background;h?h.isColor&&(p.color.copy(h),e.background=null,m=!0):(p.color.copy(on),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let c=this._cubeSize;hn(r,n*c,t>2?c:0,c,c),l.setRenderTarget(r),m&&l.render(f,a),l.render(e,a)}l.toneMapping=d,l.autoClear=u,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;hn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,an)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-en?n-d+en:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,hn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,an),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,hn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,an)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&lt(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):nn;m>nn&&q(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nn}`);let h=[],g=0;for(let e=0;e<nn;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];hn(t,3*v*(r>_-en?r-_+en:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,an)}};function pn(e){let t=[],n=[],r=[],i=e,a=e-en+1+tn.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-en?s=tn[o-e+en-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new z;h.setAttribute(`position`,new ct(f,3)),h.setAttribute(`uv`,new ct(p,2)),h.setAttribute(`faceIndex`,new ct(m,1)),r.push(new B(h,null)),i>en&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function mn(e,t,n){let r=new Qe(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function hn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function gn(e,t,n){return new r({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _n(e,t,n){let i=new Float32Array(nn),a=new P(0,1,0);return new r({name:`SphericalGaussianBlur`,defines:{n:nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vn(){return new r({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yn(){return new r({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var xn=class extends Qe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ne(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new et(5,5,5),a=new r({name:`CubemapFromEquirect`,uniforms:Be(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new B(i,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=he),new Je(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Sn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new xn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wn(e,t,n,r){let i={},a=new WeakMap;function s(e){let o=e.target;o.index!==null&&t.remove(o.index);for(let e in o.attributes)t.remove(o.attributes[e]);o.removeEventListener(`dispose`,s),delete i[o.id];let c=a.get(o);c&&(t.remove(c),a.delete(o)),r.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,n.memory.geometries--}function c(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,s),i[t.id]=!0,n.memory.geometries++),t}function l(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function u(e){let n=[],r=e.index,i=e.attributes.position,s=0;if(i===void 0)return;if(r!==null){let e=r.array;s=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;s=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let c=new(i.count>=65535?pe:o)(n,1);c.version=s;let l=a.get(e);l&&t.remove(l),a.set(e,c)}function d(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return a.get(e)}return{get:c,update:l,getWireframeAttribute:d}}function Tn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function En(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:lt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dn(e,n,r){let i=new WeakMap,a=new t;function o(t,o,s){let c=t.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=i.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,t=o.morphAttributes.normal!==void 0,r=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),t===!0&&(f=2),r===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>n.maxTextureSize&&(m=Math.ceil(p/n.maxTextureSize),p=n.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gt(h,p,m,u);g.type=Ue,g.needsUpdate=!0;let _=f*4;for(let n=0;n<u;n++){let i=s[n],o=c[n],u=l[n],d=p*m*4*n;for(let n=0;n<i.count;n++){let s=n*_;e===!0&&(a.fromBufferAttribute(i,n),h[d+s+0]=a.x,h[d+s+1]=a.y,h[d+s+2]=a.z,h[d+s+3]=0),t===!0&&(a.fromBufferAttribute(o,n),h[d+s+4]=a.x,h[d+s+5]=a.y,h[d+s+6]=a.z,h[d+s+7]=0),r===!0&&(a.fromBufferAttribute(u,n),h[d+s+8]=a.x,h[d+s+9]=a.y,h[d+s+10]=a.z,h[d+s+11]=u.itemSize===4?a.w:1)}}d={count:u,texture:g,size:new R(p,m)},i.set(o,d);function v(){g.dispose(),i.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(t.isInstancedMesh===!0&&t.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,t.morphTexture,r);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,r),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:o}}function On(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var kn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function An(e,t,n,r,i){let a=new Qe(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new se(t,n):void 0}),o=new Qe(t,n,{type:ee,depthBuffer:!1,stencilBuffer:!1}),s=new z;s.setAttribute(`position`,new j([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new j([0,2,0,0,2,0],2));let c=new xe({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new B(s,c),u=new le(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},je.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=kn[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var jn=new F,Mn=new se(1,1),Nn=new gt,Pn=new be,Fn=new Ne,In=[],Ln=[],Rn=new Float32Array(16),zn=new Float32Array(9),Bn=new Float32Array(4);function Vn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=In[i];if(a===void 0&&(a=new Float32Array(i),In[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Un(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wn(e,t){let n=Ln[t];n===void 0&&(n=new Int32Array(t),Ln[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2fv(this.addr,t),Un(n,t)}}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hn(n,t))return;e.uniform3fv(this.addr,t),Un(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4fv(this.addr,t),Un(n,t)}}function Yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Bn.set(r),e.uniformMatrix2fv(this.addr,!1,Bn),Un(n,r)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;zn.set(r),e.uniformMatrix3fv(this.addr,!1,zn),Un(n,r)}}function Zn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Rn.set(r),e.uniformMatrix4fv(this.addr,!1,Rn),Un(n,r)}}function Qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2iv(this.addr,t),Un(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3iv(this.addr,t),Un(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4iv(this.addr,t),Un(n,t)}}function nr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2uiv(this.addr,t),Un(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3uiv(this.addr,t),Un(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4uiv(this.addr,t),Un(n,t)}}function or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Mn.compareFunction=n.isReversedDepthBuffer()?518:515,a=Mn):a=jn,n.setTexture2D(t||a,i)}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pn,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fn,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nn,i)}function ur(e){switch(e){case 5126:return Gn;case 35664:return Kn;case 35665:return qn;case 35666:return Jn;case 35674:return Yn;case 35675:return Xn;case 35676:return Zn;case 5124:case 35670:return Qn;case 35667:case 35671:return $n;case 35668:case 35672:return er;case 35669:case 35673:return tr;case 5125:return nr;case 36294:return rr;case 36295:return ir;case 36296:return ar;case 35678:case 36198:case 36298:case 36306:case 35682:return or;case 35679:case 36299:case 36307:return sr;case 35680:case 36300:case 36308:case 36293:return cr;case 36289:case 36303:case 36311:case 36292:return lr}}function dr(e,t){e.uniform1fv(this.addr,t)}function fr(e,t){let n=Vn(t,this.size,2);e.uniform2fv(this.addr,n)}function pr(e,t){let n=Vn(t,this.size,3);e.uniform3fv(this.addr,n)}function mr(e,t){let n=Vn(t,this.size,4);e.uniform4fv(this.addr,n)}function hr(e,t){let n=Vn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gr(e,t){let n=Vn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _r(e,t){let n=Vn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vr(e,t){e.uniform1iv(this.addr,t)}function yr(e,t){e.uniform2iv(this.addr,t)}function br(e,t){e.uniform3iv(this.addr,t)}function xr(e,t){e.uniform4iv(this.addr,t)}function Sr(e,t){e.uniform1uiv(this.addr,t)}function Cr(e,t){e.uniform2uiv(this.addr,t)}function wr(e,t){e.uniform3uiv(this.addr,t)}function Tr(e,t){e.uniform4uiv(this.addr,t)}function Er(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Mn:jn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pn,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fn,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nn,a[e])}function Ar(e){switch(e){case 5126:return dr;case 35664:return fr;case 35665:return pr;case 35666:return mr;case 35674:return hr;case 35675:return gr;case 35676:return _r;case 5124:case 35670:return vr;case 35667:case 35671:return yr;case 35668:case 35672:return br;case 35669:case 35673:return xr;case 5125:return Sr;case 36294:return Cr;case 36295:return wr;case 36296:return Tr;case 35678:case 36198:case 36298:case 36306:case 35682:return Er;case 35679:case 36299:case 36307:return Dr;case 35680:case 36300:case 36308:case 36293:return Or;case 36289:case 36303:case 36311:case 36292:return kr}}var jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ur(t.type)}},Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ar(t.type)}},Nr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pr=/(\w+)(\])?(\[|\.)?/g;function Fr(e,t){e.seq.push(t),e.map[t.id]=t}function Ir(e,t,n){let r=e.name,i=r.length;for(Pr.lastIndex=0;;){let a=Pr.exec(r),o=Pr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fr(n,l===void 0?new jr(s,e,t):new Mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nr(s),Fr(n,e)),n=e}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ir(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zr=37297,Br=0;function Vr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hr=new K;function Ur(e){je._getMatrix(Hr,je.workingColorSpace,e);let t=`mat3( ${Hr.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(e)){case W:return[t,`LinearTransferOETF`];case ne:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vr(e.getShaderSource(t),r)}return i}function Gr(e,t){let n=Ur(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Kr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qr(e,t){let n=Kr[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jr=new P;function Yr(){return je.getLuminanceCoefficients(Jr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jr.x.toFixed(4)}, ${Jr.y.toFixed(4)}, ${Jr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($r).join(`
`)}function Zr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $r(e){return e!==``}function ei(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ti(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ni=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(ni,ai)}var ii=new Map;function ai(e,t){let n=J[t];if(n===void 0){let e=ii.get(t);if(e!==void 0)n=J[e],q(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ri(n)}var oi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function si(e){return e.replace(oi,ci)}function ci(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function li(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ui={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function di(e){return ui[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fi={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function pi(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:fi[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var mi={302:`ENVMAP_MODE_REFRACTION`};function hi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:mi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _i(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gi[e.combine]||`ENVMAP_BLENDING_NONE`}function vi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=di(n),l=pi(n),u=hi(n),d=_i(n),f=vi(n),p=Xr(n),m=Zr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($r).join(`
`),_.length>0&&(_+=`
`)):(g=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($r).join(`
`),_=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:qr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Gr(`linearToOutputTexel`,n.outputColorSpace),Yr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($r).join(`
`)),o=ri(o),o=ei(o,n),o=ti(o,n),s=ri(s),s=ei(s,n),s=ti(s,n),o=si(o),s=si(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Rr(i,i.VERTEX_SHADER,y),S=Rr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wr(i,x,`vertex`),n=Wr(i,S,`fragment`);lt(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Lr(i,h),T=Qr(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,zr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Br++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bi=0,xi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Si(e),t.set(e,n)),n}},Si=class{constructor(e){this.id=bi++,this.code=e,this.usedTimes=0}};function Ci(e){return e===1030||e===37490||e===36285}function wi(e,t,n,r,i,a){let o=new g,s=new xi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(C){let e=Gt[C];D=e.vertexShader,O=e.fragmentShader}else D=i.vertexShader,O=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),ee=s.getFragmentShaderID(i);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,re=!!x,ie=!!i.aoMap,P=!!i.lightMap,ae=!!i.bumpMap,F=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,I=i.anisotropy>0,L=i.clearcoat>0,ue=i.dispersion>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=I&&!!i.anisotropyMap,he=L&&!!i.clearcoatMap,ge=L&&!!i.clearcoatNormalMap,_e=L&&!!i.clearcoatRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,R=fe&&!!i.sheenColorMap,be=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=pe&&!!i.transmissionMap,Te=pe&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,z=!!i.alphaHash,ke=!!i.extensions,B=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(B=e.toneMapping);let V={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:P,bumpMap:ae,normalMap:F,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&Ci(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:I,anisotropyMap:me,clearcoat:L,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:R,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:pe,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:z,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:P&&m(i.lightMap.channel),bumpMapUv:ae&&m(i.bumpMap.channel),normalMapUv:F&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:me&&m(i.anisotropyMap.channel),clearcoatMapUv:he&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:R&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(i.sheenRoughnessMap.channel),specularMapUv:xe&&m(i.specularMap.channel),specularColorMapUv:Se&&m(i.specularColorMap.channel),specularIntensityMapUv:Ce&&m(i.specularIntensityMap.channel),transmissionMapUv:we&&m(i.transmissionMap.channel),thicknessMapUv:Te&&m(i.thicknessMap.channel),alphaMapUv:De&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||De),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&je.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&je.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),b(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function b(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function x(e){let t=p[e.type],n;if(t){let e=Gt[t];n=y.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r=u.get(n);return r===void 0?(r=new yi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function C(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function w(e){s.remove(e)}function T(){s.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:l,dispose:T}}function Ti(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ei(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Di(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Oi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ei),r.length>1&&r.sort(t||Di),i.length>1&&i.sort(t||Di)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ki(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Oi,e.set(t,[i])):n>=r.length?(i=new Oi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ai(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new P,color:new V};break;case`SpotLight`:n={position:new P,direction:new P,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Mi=0;function Ni(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pi(e){let t=new Ai,n=ji(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new ut,o=new ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ni);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Mi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Fi(e){let t=new Pi(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Ii(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fi(e),t.set(n,[a])):r>=i.length?(a=new Fi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Li=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ri=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zi=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Bi=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Vi=new ut,Hi=new P,Ui=new P;function Wi(e,i,a){let o=new n,s=new R,c=new R,l=new t,u=new ht,d=new U,f={},p=a.maxTextureSize,m={0:1,1:0,2:2},h=new r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:Li,fragmentShader:Ri}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new z;_.setAttribute(`position`,new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new B(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,r){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let i=e.getRenderTarget(),a=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.state;d.setBlending(0),d.buffers.depth.getReversed()===!0?d.buffers.color.setClear(0,0,0,0):d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);let f=b!==this.type;f&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let i=0,a=t.length;i<a;i++){let a=t[i],u=a.shadow;if(u===void 0){q(`WebGLShadowMap:`,a,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;s.copy(u.mapSize);let m=u.getFrameExtents();s.multiply(m),c.copy(u.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(c.x=Math.floor(p/m.x),s.x=c.x*m.x,u.mapSize.x=c.x),s.y>p&&(c.y=Math.floor(p/m.y),s.y=c.y*m.y,u.mapSize.y=c.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||f===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(a.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new Qe(s.x,s.y,{format:Le,type:ee,minFilter:he,magFilter:he,generateMipmaps:!1}),u.map.texture.name=a.name+`.shadowMap`,u.map.depthTexture=new se(s.x,s.y,Ue),u.map.depthTexture.name=a.name+`.shadowMapDepth`,u.map.depthTexture.format=Ee,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Se,u.map.depthTexture.magFilter=Se}else a.isPointLight?(u.map=new xn(s.x),u.map.depthTexture=new Ie(s.x,it)):(u.map=new Qe(s.x,s.y),u.map.depthTexture=new se(s.x,s.y,it)),u.map.depthTexture.name=a.name+`.shadowMap`,u.map.depthTexture.format=Ee,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=he,u.map.depthTexture.magFilter=he):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Se,u.map.depthTexture.magFilter=Se);u.camera.updateProjectionMatrix()}let g=u.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),d.viewport(l)}if(a.isPointLight){let e=u.camera,n=u.matrix,r=a.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hi.setFromMatrixPosition(a.matrixWorld),e.position.copy(Hi),Ui.copy(e.position),Ui.add(zi[t]),e.up.copy(Bi[t]),e.lookAt(Ui),e.updateMatrixWorld(),n.makeTranslation(-Hi.x,-Hi.y,-Hi.z),Vi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Vi,e.coordinateSystem,e.reversedDepth)}else u.updateMatrices(a);o=u.getFrustum(),C(n,r,u.camera,a,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,r),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(i,a,u)};function x(t,n){let r=i.update(v);h.defines.VSM_SAMPLES!==t.blurSamples&&(h.defines.VSM_SAMPLES=t.blurSamples,g.defines.VSM_SAMPLES=t.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),t.mapPass===null&&(t.mapPass=new Qe(s.x,s.y,{format:Le,type:ee})),h.uniforms.shadow_pass.value=t.map.depthTexture,h.uniforms.resolution.value=t.mapSize,h.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(n,null,r,h,v,null),g.uniforms.shadow_pass.value=t.mapPass.texture,g.uniforms.resolution.value=t.mapSize,g.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(n,null,r,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(t,n,r,a,s){if(t.visible===!1)return;if(t.layers.test(n.layers)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&s===3)&&(!t.frustumCulled||o.intersectsObject(t))){t.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,t.matrixWorld);let o=i.update(t),c=t.material;if(Array.isArray(c)){let i=o.groups;for(let l=0,u=i.length;l<u;l++){let u=i[l],d=c[u.materialIndex];if(d&&d.visible){let i=S(t,d,a,s);t.onBeforeShadow(e,t,n,r,o,i,u),e.renderBufferDirect(r,null,o,i,t,u),t.onAfterShadow(e,t,n,r,o,i,u)}}}else if(c.visible){let i=S(t,c,a,s);t.onBeforeShadow(e,t,n,r,o,i,null),e.renderBufferDirect(r,null,o,i,t,null),t.onAfterShadow(e,t,n,r,o,i,null)}}let c=t.children;for(let e=0,t=c.length;e<t;e++)C(c[e],n,r,a,s)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gi(e,n){function r(){let n=!1,r=new t,i=null,a=new t(0,0,0,0);return{setMask:function(t){i!==t&&!n&&(e.colorMask(t,t,t,t),i=t)},setLocked:function(e){n=e},setClear:function(t,n,i,o,s){s===!0&&(t*=o,n*=o,i*=o),r.set(t,n,i,o),a.equals(r)===!1&&(e.clearColor(t,n,i,o),a.copy(r))},reset:function(){n=!1,i=null,a.set(-1,0,0,0)}}}function i(){let t=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(n){i!==n&&!t&&(e.depthMask(n),i=n)},setFunc:function(t){if(r&&(t=ce[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){t=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){t=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new r,s=new i,c=new a,l=new WeakMap,u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,O=null,k=null,ee=null,A=null,te=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),ne=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),ne=M>=1);let re=null,ie={},P=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),F=new t().fromArray(P),oe=new t().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),I(e.DEPTH_TEST),s.setFunc(3),_e(!1),ve(1),I(e.CULL_FACE),he(0);function I(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function L(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function ue(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(L(e.BLEND),_=!1);else if(_===!1&&(I(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:lt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:lt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:lt(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(pe[n],pe[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function ge(t,n){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ve(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ye(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)}function R(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||te!==r)&&(A=n,te=r,s.getReversed()&&(n=-n),e.polygonOffset(n,r))):L(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+j-1),re!==t&&(e.activeTexture(t),re=t)}function Se(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+j-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ce(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function B(){try{e.texStorage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function H(){try{e.texImage2D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function U(){try{e.texImage3D(...arguments)}catch(e){lt(`WebGLState:`,e)}}function Ae(t){return f[t]===void 0?e.getParameter(t):f[t]}function W(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function je(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function G(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ne(t,n){let r=u.get(n).get(t);l.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),l.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},re=null,ie={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,O=null,k=null,ee=null,A=null,te=null,F.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:I,disable:L,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:R,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:H,texImage3D:U,pixelStorei:W,getParameter:Ae,updateUBOMapping:G,uniformBlockBinding:Ne,texStorage2D:ke,texStorage3D:B,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:z,scissor:je,viewport:Me,reset:Pe}}function Ki(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):tt(`canvas`)}function g(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?W:je.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&de(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{P(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[St]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[Fe]:e.MIRRORED_REPEAT},te={[Se]:e.NEAREST,[Tt]:e.NEAREST_MIPMAP_NEAREST,[vt]:e.NEAREST_MIPMAP_LINEAR,[he]:e.LINEAR,[ie]:e.LINEAR_MIPMAP_NEAREST,[ye]:e.LINEAR_MIPMAP_LINEAR},j={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&q(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,j[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=k(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function P(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=je.getPrimaries(je.workingColorSpace),r=o.colorSpace===``?null:je.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=fe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===xt,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&re(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=ke(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=ke(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=pe(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=pe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=je.getPrimaries(je.workingColorSpace),r=o.colorSpace===``?null:je.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);ne(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,L(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ee(i.depthTexture,0);let u=l.__webglTexture,d=L(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[],I=[];function L(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(je.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):lt(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=O;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(e){O=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,I.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(le.push(l),I.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,I)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ue,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function qi(e,t){function n(n,r=``){let i,a=je.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ji=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new f(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r({vertexShader:Ji,fragmentShader:Yi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new L(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zi=class extends I{constructor(e,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,l=1,u=null,d=null,p=null,m=null,h=null,g=null,v=typeof XRWebGLBinding<`u`,y=new Xi,b={},x=n.getContextAttributes(),S=null,C=null,w=[],T=[],E=new R,D=null,O=new c;O.viewport=new t;let k=new c;k.viewport=new t;let ee=[O,k],A=new at,j=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new ot,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new ot,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new ot,w[e]=t),t.getHandSpace()};function M(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){i.removeEventListener(`select`,M),i.removeEventListener(`selectstart`,M),i.removeEventListener(`selectend`,M),i.removeEventListener(`squeeze`,M),i.removeEventListener(`squeezestart`,M),i.removeEventListener(`squeezeend`,M),i.removeEventListener(`end`,N),i.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}j=null,ne=null,y.reset();for(let e in b)delete b[e];e.setRenderTarget(S),h=null,m=null,p=null,i=null,C=null,ue.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,n)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(t){if(i=t,i!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,M),i.addEventListener(`selectstart`,M),i.addEventListener(`selectend`,M),i.addEventListener(`squeeze`,M),i.addEventListener(`squeezestart`,M),i.addEventListener(`squeezeend`,M),i.addEventListener(`end`,N),i.addEventListener(`inputsourceschange`,re),x.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,o=null;x.depth&&(o=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=x.stencil?xt:Ee,r=x.stencil?_:it);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(s),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new Qe(m.textureWidth,m.textureHeight,{format:oe,type:de,depthTexture:new se(m.textureWidth,m.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,n,t),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new Qe(h.framebufferWidth,h.framebufferHeight,{format:oe,type:de,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await i.requestReferenceSpace(s),ue.setContext(i),ue.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let ie=new P,ae=new P;function F(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),A.near=k.near=O.near=t,A.far=k.far=O.far=n,(j!==A.near||ne!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,O.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;ce(A,r);for(let e=0;e<a.length;e++)ce(a[e],r);a.length===2?F(A,O,k):A.projectionMatrix.copy(O.projectionMatrix),le(e,A,r)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=te*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(m!==null||h!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(A)},this.getCameraTexture=function(e){return b[e]};let I=null;function L(n,a){if(d=a.getViewerPose(u||o),g=a,d!==null){let n=d.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let a=!1;n.length!==A.cameras.length&&(A.cameras.length=0,a=!0);for(let r=0;r<n.length;r++){let i=n[r],o=null;if(h!==null)o=h.getViewport(i);else{let t=p.getViewSubImage(m,i);o=t.viewport,r===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let s=ee[r];s===void 0&&(s=new c,s.layers.enable(r),s.viewport=new t,ee[r]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),r===0&&(A.matrix.copy(s.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),a===!0&&A.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&v){p=r.getBinding();let e=p.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&y.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&v){e.state.unbindTexture(),p=r.getBinding();for(let e=0;e<n.length;e++){let t=n[e].camera;if(t){let e=b[t];e||(e=new f,b[t]=e);let n=p.getCameraImage(t);e.sourceTexture=n}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,a,u||o)}I&&I(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),g=null}let ue=new Ut;ue.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Qi=new ut,$i=new K;$i.set(-1,0,0,0,1,0,0,0,1);function ea(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ke(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Qi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($i),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ta(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return lt(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var na=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ra=null;function ia(){return ra===null&&(ra=new wt(na,16,16,Le,ee),ra.name=`DFG_LUT`,ra.minFilter=he,ra.magFilter=he,ra.wrapS=pt,ra.wrapT=pt,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}var aa=class{constructor(e={}){let{canvas:r=we(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=de}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=i.getContextAttributes().alpha}else g=s;let v=h,y=new Set([Dt,Pe,De]),b=new Set([de,it,ge,_,C,ve]),x=new Uint32Array(4),S=new Int32Array(4),w=new P,T=null,E=null,D=[],O=[],k=null;this.domElement=r,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,te=!1,j=null;this._outputColorSpace=u;let ne=0,M=0,N=null,re=-1,ie=null,ae=new t,F=new t,oe=null,se=new V(0),ce=0,le=r.width,I=r.height,L=1,ue=null,fe=null,pe=new t(0,0,le,I),me=new t(0,0,le,I),he=!1,_e=new n,R=!1,be=!1,xe=new ut,Se=new P,Ce=new t,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Oe(){return N===null?L:1}let z=i;function ke(e,t){return r.getContext(e,t)}try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r184`),r.addEventListener(`webglcontextlost`,et,!1),r.addEventListener(`webglcontextrestored`,tt,!1),r.addEventListener(`webglcontextcreationerror`,K,!1),z===null){let t=`webgl2`;if(z=ke(t,e),z===null)throw ke(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw lt(`WebGLRenderer: `+e.message),e}let B,H,U,Ae,W,G,Ne,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe;function Ze(){B=new Cn(z),B.init(),Je=new qi(z,B),H=new Qt(z,B,e,Je),U=new Gi(z,B),H.reversedDepthBuffer&&m&&U.buffers.depth.setReversed(!0),Ae=new En(z),W=new Ti,G=new Ki(z,B,U,W,H,Je,Ae),Ne=new Sn(A),Fe=new Wt(z),Ye=new Xt(z,Fe),Ie=new wn(z,Fe,Ae,Ye),Le=new On(z,Ie,Fe,Ye,Ae),Ge=new Dn(z,H,G),He=new $t(W),Re=new wi(A,Ne,B,H,Ye,He),ze=new ea(A,W),Be=new ki,Ve=new Ii(B),We=new Yt(A,Ne,U,Le,g,l),Ue=new Wi(A,Le,H),Xe=new ta(z,Ae,H,U),Ke=new Zt(z,B,Ae),qe=new Tn(z,B,Ae),Ae.programs=Re.programs,A.capabilities=H,A.extensions=B,A.properties=W,A.renderLists=Be,A.shadowMap=Ue,A.state=U,A.info=Ae}Ze(),v!==1009&&(k=new An(v,r.width,r.height,a,o));let $e=new Zi(A,z);this.xr=$e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(le,I,!1))},this.getSize=function(e){return e.set(le,I)},this.setSize=function(e,t,n=!0){$e.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,I=t,r.width=Math.floor(e*L),r.height=Math.floor(t*L),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),k!==null&&k.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(le*L,I*L).floor()},this.setDrawingBufferSize=function(e,t,n){le=e,I=t,L=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(v===1009)lt(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),U.viewport(ae.copy(pe).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),U.scissor(F.copy(me).multiplyScalar(L).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){U.setScissorTest(he=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=y.has(t)}if(e){let e=N.texture.type,t=b.has(e),n=We.getClearColor(),r=We.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,z.clearBufferiv(z.COLOR,0,S))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,et,!1),r.removeEventListener(`webglcontextrestored`,tt,!1),r.removeEventListener(`webglcontextcreationerror`,K,!1),We.dispose(),Be.dispose(),Ve.dispose(),W.dispose(),Ne.dispose(),Le.dispose(),Ye.dispose(),Xe.dispose(),Re.dispose(),$e.dispose(),$e.removeEventListener(`sessionstart`,ft),$e.removeEventListener(`sessionend`,pt),ht.stop()};function et(e){e.preventDefault(),mt(`WebGLRenderer: Context Lost.`),te=!0}function tt(){mt(`WebGLRenderer: Context Restored.`),te=!1;let e=Ae.autoReset,t=Ue.enabled,n=Ue.autoUpdate,r=Ue.needsUpdate,i=Ue.type;Ze(),Ae.autoReset=e,Ue.enabled=t,Ue.autoUpdate=n,Ue.needsUpdate=r,Ue.type=i}function K(e){lt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),rt(t)}function rt(e){at(e),W.remove(e)}function at(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Tt(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=Ke;if(c!==null&&(h=Fe.get(c),g=qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ot(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,n),e.side=0,e.needsUpdate=!0,xt(e,t,n),e.side=2):xt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),E=Ve.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ot(a,n,e),r.add(a)}else ot(t,n,e),r.add(t)}}),E=O.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){W.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let st=null;function ct(e){st&&st(e)}function ft(){ht.stop()}function pt(){ht.start()}let ht=new Ut;ht.setAnimationLoop(ct),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){st=e,$e.setAnimationLoop(e),e===null?ht.stop():ht.start()},$e.addEventListener(`sessionstart`,ft),$e.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){lt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;j!==null&&j.renderStart(e,t);let n=$e.enabled===!0&&$e.isPresenting===!0,r=k!==null&&(N===null||n)&&k.begin(A,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(t),t=$e.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,N),E=Ve.get(e,O.length),E.init(t),E.state.textureUnits=G.getTextureUnits(),O.push(E),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_e.setFromProjectionMatrix(xe,dt,t.reversedDepth),be=this.localClippingEnabled,R=He.init(this.clippingPlanes,be),T=Be.get(e,D.length),T.init(),D.push(T),$e.enabled===!0&&$e.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,A.sortObjects)}gt(e,t,0,A.sortObjects),T.finish(),A.sortObjects===!0&&T.sort(ue,fe),Ee=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Ee&&We.addToRenderList(T,e),this.info.render.frame++,R===!0&&He.beginShadows();let i=E.state.shadowsArray;if(Ue.render(i,e,t),R===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Ee&&We.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(T,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Ee&&We.render(e),_t(T,e,t)}N!==null&&M===0&&(G.updateMultisampleRenderTarget(N),G.updateRenderTargetMipmap(N)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),Ye.resetDefaultState(),re=-1,ie=null,O.pop(),O.length>0?(E=O[O.length-1],G.setTextureUnits(E.state.textureUnits),R===!0&&He.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,j!==null&&j.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)E.pushLightProbeGrid(e);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||_e.intersectsSprite(e)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let t=Le.update(e),i=e.material;i.visible&&T.push(e,t,i,n,Ce.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||_e.intersectsObject(e))){let t=Le.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Ce.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&T.push(e,t,s,n,Ce.z,o)}}else i.visible&&T.push(e,t,i,n,Ce.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),R===!0&&He.setGlobalState(A.clippingPlanes,n),r&&U.viewport(ae.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new Qe(1,1,{generateMipmaps:!0,type:e?ee:de,minFilter:ye,samples:Math.max(4,H.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],a=r.viewport||ae;i.setSize(a.z*A.transmissionResolutionScale,a.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(se),ce=A.getClearAlpha(),ce<1&&A.setClearColor(0xffffff,.5),A.clear(),Ee&&We.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),R===!0&&He.setGlobalState(A.clippingPlanes,r),yt(e,n,r),G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(se,ce),d!==void 0&&(r.viewport=d),A.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function xt(e,t,n){t.isScene!==!0&&(t=Te);let r=W.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ne.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=Re.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=He.uniform),Ct(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=E.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];w.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(w))return n}return null}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Te),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:je.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ne.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=E.state.lights;if(R===!0&&(be===!0||e!==ie)){let t=e===ie&&r.id===re;He.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==He.numPlanes||v.numIntersection!==He.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=E.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=xt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),D=v.uniforms;if(U.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==re&&(re=r.id,C=!0),v.needsLights){let e=wt(E.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ie!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(z,`projectionMatrix`,e.projectionMatrix),T.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(z,Se.setFromMatrixPosition(e.matrixWorld)),H.logarithmicDepthBuffer&&T.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&T.setValue(z,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&T.setValue(z,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){T.setOptional(z,i,`bindMatrix`),T.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(z,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(T.setOptional(z,i,`batchingTexture`),T.setValue(z,`batchingTexture`,i._matricesTexture,G),T.setOptional(z,i,`batchingIdTexture`),T.setValue(z,`batchingIdTexture`,i._indirectTexture,G),T.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(z,`batchingColorTexture`,i._colorsTexture,G));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ge.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ia()),C){if(T.setValue(z,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Et(D,w),a&&r.fog===!0&&ze.refreshFogUniforms(D,a),ze.refreshMaterialUniforms(D,r,L,I,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}Lr.upload(z,St(v),D,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lr.upload(z,St(v),D,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(z,`center`,i.center),T.setValue(z,`modelViewMatrix`,i.modelViewMatrix),T.setValue(z,`normalMatrix`,i.normalMatrix),T.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,x),Xe.bind(n,x)}}return x}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let kt=z.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){N=e,ne=t,M=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),F.copy(e.scissor),oe=e.scissorTest,U.viewport(ae),U.scissor(F),U.setScissorTest(oe),re=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),F.copy(e.scissor),oe=e.scissorTest}else ae.copy(pe).multiplyScalar(L).floor(),F.copy(me).multiplyScalar(L).floor(),oe=he;if(n!==0&&(r=kt),U.bindFramebuffer(z.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ae),U.scissor(F),U.setScissorTest(oe),i){let r=W.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){U.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!H.textureFormatReadable(c)){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!H.textureTypeReadable(l)){lt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Je.convert(c),Je.convert(l),a)}finally{let e=N===null?null:W.get(N).__webglFramebuffer;U.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!H.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!H.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Je.convert(l),Je.convert(u),0);let f=N===null?null:W.get(N).__webglFramebuffer;U.bindFramebuffer(z.FRAMEBUFFER,f);let p=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Me(z,p,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.deleteBuffer(d),z.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()};let At=z.createFramebuffer(),jt=z.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Je.convert(t.format),_=Je.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=z.TEXTURE_2D),U.activeTexture(z.TEXTURE0),U.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(z.UNPACK_ROW_LENGTH),b=U.getParameter(z.UNPACK_IMAGE_HEIGHT),x=U.getParameter(z.UNPACK_SKIP_PIXELS),S=U.getParameter(z.UNPACK_SKIP_ROWS),C=U.getParameter(z.UNPACK_SKIP_IMAGES);U.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(z.UNPACK_SKIP_PIXELS,l),U.pixelStorei(z.UNPACK_SKIP_ROWS,u),U.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);U.bindFramebuffer(z.READ_FRAMEBUFFER,null),U.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(z.READ_FRAMEBUFFER,At),U.bindFramebuffer(z.DRAW_FRAMEBUFFER,jt);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);U.bindFramebuffer(z.READ_FRAMEBUFFER,null),U.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(z.UNPACK_ROW_LENGTH,y),U.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(z.UNPACK_SKIP_PIXELS,x),U.pixelStorei(z.UNPACK_SKIP_ROWS,S),U.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){ne=0,M=0,N=null,U.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};function oa(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function sa(e){let t=new Map,n=new Map,r=e.clone();return ca(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ca(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ca(e.children[r],t.children[r],n)}var la=class extends ft{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ha(e)}),this.register(function(e){return new ga(e)}),this.register(function(e){return new Ta(e)}),this.register(function(e){return new Ea(e)}),this.register(function(e){return new Da(e)}),this.register(function(e){return new va(e)}),this.register(function(e){return new ya(e)}),this.register(function(e){return new ba(e)}),this.register(function(e){return new xa(e)}),this.register(function(e){return new ma(e)}),this.register(function(e){return new Sa(e)}),this.register(function(e){return new _a(e)}),this.register(function(e){return new wa(e)}),this.register(function(e){return new Ca(e)}),this.register(function(e){return new fa(e)}),this.register(function(e){return new Oa(e,X.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Oa(e,X.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ka(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=$e.extractUrlBase(e);a=$e.resolveURL(t,this.path)}else a=$e.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new l(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Aa){try{a[X.KHR_BINARY_GLTF]=new Na(e)}catch(e){r&&r(e);return}i=JSON.parse(a[X.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ao(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case X.KHR_MATERIALS_UNLIT:a[t]=new pa;break;case X.KHR_DRACO_MESH_COMPRESSION:a[t]=new Pa(i,this.dracoLoader);break;case X.KHR_TEXTURE_TRANSFORM:a[t]=new Fa;break;case X.KHR_MESH_QUANTIZATION:a[t]=new Ia;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ua(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function da(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var X={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},fa=class{constructor(e){this.parser=e,this.name=X.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let n=this.parser,r=`light:`+t,i=n.cache.get(r);if(i)return i;let a=n.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],c,l=new V(0xffffff);o.color!==void 0&&l.setRGB(o.color[0],o.color[1],o.color[2],e);let u=o.range===void 0?0:o.range;switch(o.type){case`directional`:c=new s(l),c.target.position.set(0,0,-1),c.add(c.target);break;case`point`:c=new p(l),c.distance=u;break;case`spot`:c=new x(l),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return c.position.set(0,0,0),Za(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=n.createUniqueName(o.name||`light_`+t),i=Promise.resolve(c),n.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},pa=class{constructor(){this.name=X.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(t,n,r){let i=[];t.color=new V(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let n=a.baseColorFactor;t.color.setRGB(n[0],n[1],n[2],e),t.opacity=n[3]}a.baseColorTexture!==void 0&&i.push(r.assignTexture(t,`map`,a.baseColorTexture,u))}return Promise.all(i)}},ma=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ha=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},ga=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_DISPERSION}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},_a=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},va=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_SHEEN}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(t,n){let r=da(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];if(n.sheenColor=new V(0,0,0),n.sheenRoughness=0,n.sheen=1,r.sheenColorFactor!==void 0){let t=r.sheenColorFactor;n.sheenColor.setRGB(t[0],t[1],t[2],e)}return r.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(n,`sheenColorMap`,r.sheenColorTexture,u)),r.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(n,`sheenRoughnessMap`,r.sheenRoughnessTexture)),Promise.all(i)}},ya=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ba=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_VOLUME}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(t,n){let r=da(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];n.thickness=r.thicknessFactor===void 0?0:r.thicknessFactor,r.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(n,`thicknessMap`,r.thicknessTexture)),n.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return n.attenuationColor=new V().setRGB(a[0],a[1],a[2],e),Promise.all(i)}},xa=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_IOR}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sa=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_SPECULAR}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(t,n){let r=da(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];n.specularIntensity=r.specularFactor===void 0?1:r.specularFactor,r.specularTexture!==void 0&&i.push(this.parser.assignTexture(n,`specularIntensityMap`,r.specularTexture));let a=r.specularColorFactor||[1,1,1];return n.specularColor=new V().setRGB(a[0],a[1],a[2],e),r.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(n,`specularColorMap`,r.specularColorTexture,u)),Promise.all(i)}},Ca=class{constructor(e){this.parser=e,this.name=X.EXT_MATERIALS_BUMP}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},wa=class{constructor(e){this.parser=e,this.name=X.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return da(this.parser,e,this.name)===null?null:Xe}extendMaterialParams(e,t){let n=da(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ta=class{constructor(e){this.parser=e,this.name=X.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Ea=class{constructor(e){this.parser=e,this.name=X.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Da=class{constructor(e){this.parser=e,this.name=X.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Oa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ka=class{constructor(e){this.name=X.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Ba.TRIANGLES&&e.mode!==Ba.TRIANGLE_STRIP&&e.mode!==Ba.TRIANGLE_FAN&&e.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],s={};for(let e in a)o.push(this.parser.getDependency(`accessor`,a[e]).then(t=>(s[e]=t,s[e])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,a=[];for(let e of n){let t=new ut,n=new P,o=new i,c=new P(1,1,1),l=new ae(e.geometry,e.material,r);for(let e=0;e<r;e++)s.TRANSLATION&&n.fromBufferAttribute(s.TRANSLATION,e),s.ROTATION&&o.fromBufferAttribute(s.ROTATION,e),s.SCALE&&c.fromBufferAttribute(s.SCALE,e),l.setMatrixAt(e,t.compose(n,o,c));for(let t in s)if(t===`_COLOR_0`){let e=s[t];l.instanceColor=new b(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,s[t]);Ct.prototype.copy.call(l,e),this.parser.assignFinalMaterial(l),a.push(l)}return t.isGroup?(t.clear(),t.add(...a),t):a[0]}))}},Aa=`glTF`,ja=12,Ma={JSON:0x4e4f534a,BIN:5130562},Na=class{constructor(e){this.name=X.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Aa)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-ja,i=new DataView(e,ja),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Ma.JSON){let r=new Uint8Array(e,ja+a,t);this.content=n.decode(r)}else if(r===Ma.BIN){let n=ja+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Pa=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=X.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(t,n){let r=this.json,i=this.dracoLoader,a=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,s={},c={},l={};for(let e in o){let t=Ga[e]||e.toLowerCase();s[t]=o[e]}for(let e in t.attributes){let n=Ga[e]||e.toLowerCase();if(o[e]!==void 0){let i=r.accessors[t.attributes[e]];l[n]=Va[i.componentType].name,c[n]=i.normalized===!0}}return n.getDependency(`bufferView`,a).then(function(t){return new Promise(function(n,r){i.decodeDracoFile(t,function(e){for(let t in e.attributes){let n=e.attributes[t],r=c[t];r!==void 0&&(n.normalized=r)}n(e)},s,l,e,r)})})}},Fa=class{constructor(){this.name=X.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ia=class{constructor(){this.name=X.KHR_MESH_QUANTIZATION}},La=class extends v{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Ra=new i,za=class extends La{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Ra.fromArray(i).normalize().toArray(i),i}},Ba={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ha={9728:Se,9729:he,9984:Tt,9985:ie,9986:vt,9987:ye},Ua={33071:pt,33648:Fe,10497:St},Wa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ga={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Ka={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},qa={CUBICSPLINE:void 0,LINEAR:me,STEP:ue},Ja={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Ya(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Re({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Xa(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Za(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Qa(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function $a(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function eo(e){let t,n=e.extensions&&e.extensions[X.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+to(n.attributes):e.indices+`:`+to(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+to(e.targets[n]);return t}function to(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function no(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function ro(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var io=new ut,ao=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ua,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Et(this.options.manager):new m(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new l(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Xa(i,a,r),Za(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[X.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load($e.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Wa[r.type],t=Va[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ct(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],o=Wa[r.type],s=Va[r.componentType],c=s.BYTES_PER_ELEMENT,l=c*o,u=r.byteOffset||0,d=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,f=r.normalized===!0,p,m;if(d&&d!==l){let e=Math.floor(u/d),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,l=t.cache.get(n);l||(p=new s(i,e*d,r.count*d/c),l=new a(p,d/c),t.cache.add(n,l)),m=new fe(l,o,u%d/c,f)}else p=i===null?new s(r.count*o):new s(i,u,r.count*o),m=new ct(p,o,f);if(r.sparse!==void 0){let t=Wa.SCALAR,n=Va[r.sparse.indices.componentType],a=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],a,r.sparse.count*t),u=new s(e[2],c,r.sparse.count*o);i!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(m.setX(t,u[e*o]),o>=2&&m.setY(t,u[e*o+1]),o>=3&&m.setZ(t,u[e*o+2]),o>=4&&m.setW(t,u[e*o+3]),o>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Ha[n.magFilter]||1006,t.minFilter=Ha[n.minFilter]||1008,t.wrapS=Ua[n.wrapS]||1e3,t.wrapT=Ua[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new F(e);t.needsUpdate=!0,n(t)}),t.load($e.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Za(e,a),e.userData.mimeType=a.mimeType||ro(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[X.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[X.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[X.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new M,Ve.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rt,Ve.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Re}loadMaterial(t){let n=this,r=this.json,i=this.extensions,a=r.materials[t],o,s={},c=a.extensions||{},l=[];if(c[X.KHR_MATERIALS_UNLIT]){let e=i[X.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),l.push(e.extendParams(s,a,n))}else{let r=a.pbrMetallicRoughness||{};if(s.color=new V(1,1,1),s.opacity=1,Array.isArray(r.baseColorFactor)){let t=r.baseColorFactor;s.color.setRGB(t[0],t[1],t[2],e),s.opacity=t[3]}r.baseColorTexture!==void 0&&l.push(n.assignTexture(s,`map`,r.baseColorTexture,u)),s.metalness=r.metallicFactor===void 0?1:r.metallicFactor,s.roughness=r.roughnessFactor===void 0?1:r.roughnessFactor,r.metallicRoughnessTexture!==void 0&&(l.push(n.assignTexture(s,`metalnessMap`,r.metallicRoughnessTexture)),l.push(n.assignTexture(s,`roughnessMap`,r.metallicRoughnessTexture))),o=this._invokeOne(function(e){return e.getMaterialType&&e.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(e){return e.extendMaterialParams&&e.extendMaterialParams(t,s)})))}a.doubleSided===!0&&(s.side=2);let d=a.alphaMode||Ja.OPAQUE;if(d===Ja.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,d===Ja.MASK&&(s.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==qe&&(l.push(n.assignTexture(s,`normalMap`,a.normalTexture)),s.normalScale=new R(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;s.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==qe&&(l.push(n.assignTexture(s,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==qe){let t=a.emissiveFactor;s.emissive=new V().setRGB(t[0],t[1],t[2],e)}return a.emissiveTexture!==void 0&&o!==qe&&l.push(n.assignTexture(s,`emissiveMap`,a.emissiveTexture,u)),Promise.all(l).then(function(){let e=new o(s);return a.name&&(e.name=a.name),Za(e,a),n.associations.set(e,{materials:t}),a.extensions&&Xa(i,e,a),e})}createUniqueName(e){let t=Ge.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[X.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return so(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=eo(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[X.KHR_DRACO_MESH_COMPRESSION]?i(o):so(new z,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Ya(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],f,p=o[n];if(u.mode===Ba.TRIANGLES||u.mode===Ba.TRIANGLE_STRIP||u.mode===Ba.TRIANGLE_FAN||u.mode===void 0)f=i.isSkinnedMesh===!0?new A(l,p):new B(l,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),u.mode===Ba.TRIANGLE_STRIP?f.geometry=oa(f.geometry,1):u.mode===Ba.TRIANGLE_FAN&&(f.geometry=oa(f.geometry,2));else if(u.mode===Ba.LINES)f=new _e(l,p);else if(u.mode===Ba.LINE_STRIP)f=new w(l,p);else if(u.mode===Ba.LINE_LOOP)f=new S(l,p);else if(u.mode===Ba.POINTS)f=new d(l,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(f.geometry.morphAttributes).length>0&&$a(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),Za(f,i),u.extensions&&Xa(r,f,u),t.assignFinalMaterial(f),c.push(f)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Xa(r,c[0],i),c[0];let l=new O;i.extensions&&Xa(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new c(Te.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new le(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Za(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new ut;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new k(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ze(i,void 0,l);return Za(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,io)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new P().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new ze:t.length>1?new O:t.length===1?t[0]:new Ct,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Za(o,i),i.extensions&&Xa(n,o,i),i.matrix!==void 0){let e=new ut;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new O;n.name&&(i.name=r.createUniqueName(n.name)),Za(i,n),n.extensions&&Xa(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(sa(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ve||e instanceof F)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Ka[i.path]===Ka.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Ka[i.path]){case Ka.weights:l=Oe;break;case Ka.rotation:l=He;break;case Ka.translation:case Ka.scale:l=Ae;break;default:l=n.itemSize===1?Oe:Ae}let u=r.interpolation===void 0?me:qa[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Ka[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=no(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof He?za:La)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oo(e,t,n){let r=t.attributes,i=new Ce;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new P(t[0],t[1],t[2]),new P(a[0],a[1],a[2])),e.normalized){let t=no(Va[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new P,t=new P;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=no(Va[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new re;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function so(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Ga[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return je.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Za(e,t),oo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Qa(e,t.targets,n)})}var co=2048;function lo(e,t=!0){let n=Math.ceil(e.length/(4*co)),r=new e.constructor(n*co*4);r.set(e);let i=new wt(r,co,n,t?Dt:oe,t?ge:Ue);return i.needsUpdate=!0,i}function uo(e,t,n,r){let{guides:i,strands:a}=n.anchors,o=e.geometry,s=o.index.array;if(!Number.isInteger(i)||!Number.isInteger(a)||i<1||a<1||r.byteLength!==8*(i+a))throw new zt(`Incorrect root count`);let c=new Uint16Array(r),l=e.skeleton.boneInverses[e.skeleton.bones.indexOf(t)].clone().multiply(e.bindMatrix),u=new Float32Array(o.attributes.position.count*3),d=new P;for(let e=0;e<o.attributes.position.count;e++)d.fromBufferAttribute(o.attributes.position,e).applyMatrix4(l).toArray(u,e*3);let f=new Float32Array((i+a)*3);function p(e,t,n=0){for(let r=0,i=n*4;r<e.length;r+=3,i+=4){let n=c[i]*3,a=c[i+1],o=c[i+2],l=c[i+3],u=a+o+l;if(n+2>=s.length||u<65534||u>65536)throw new zt(`Invalid strand attachment`);let d=3*s[n],f=3*s[n+1],p=3*s[n+2];for(let n=0;n<3;n++)e[r+n]=(t[d+n]*a+t[f+n]*o+t[p+n]*l)/u}}return p(f,u),{pins:c,base:f,apply:p,guides:i,strands:a}}function fo(e,t,n,r){let i=t===`guides`?0:e.guides,a=e.base.subarray(i*3,i*3+r.array.length);e.apply(r.array,n,i);for(let e=0;e<a.length;e++)r.array[e]+=a[e];r.needsUpdate=!0}function po(e,t,n,r){let{points:i,format:a,links:o}=n,s=t.strands,c=s*(a===2?20:16);if(a!==1&&a!==2||!Number.isInteger(i)||i<2||i>128||!Number.isInteger(o)||o<0||o>i*s||e.byteLength!==c+8*(i*s+o))throw new zt(`Invalid fibre data`);let l=new Float32Array(e,0,s*4),u=a===2?new Float32Array(e,s*16,s).slice():new Float32Array(s);if(a===2&&u.some(e=>!Number.isFinite(e)||!e||Math.abs(e)>1))throw new zt(`Invalid strand pigment`);let d=new Uint16Array(e,c,s*i*4),f=new Uint16Array(e,c+s*i*8,o*4),p=new Uint16Array(s*i*4),m=0;for(let e=0;e<d.length;e+=4)if(!(d[e+3]<32768)){if(3*f[m]+2>=r.length||m>=f.length)throw new zt(`Invalid fibre triangle`);p[e]=f[m++],p[e+1]=f[m++],p[e+2]=f[m++],p[e+3]=f[m++]}if(m!==f.length)throw new zt(`Unexpected fibre links`);return{tone:u,traits:l.slice(),controls:lo(d),skin:lo(p)}}function mo(e,t,n,i,a,o){let s=a.strands,c=e.geometry.index.array,{controls:l,skin:u,traits:d,tone:f}=po(i,n,s,c),p=lo(new Float32Array(c.length*4),!1),m=new T,h=s.points,g=[];for(let e=0;e<h-1;e++){let t=e*2;g.push(t,t+1,t+3,t,t+3,t+2)}m.setIndex(g),m.setAttribute(`position`,new ct(new Float32Array(h*6),3)),m.setAttribute(`anchor`,new b(n.base.slice(n.guides*3),3)),m.setAttribute(`tone`,new b(f,1)),m.setAttribute(`traits`,new b(d,4)),m.instanceCount=n.strands;let _=e=>new P().fromArray(e),v={...y.clone(Y.lights),fibreData:{value:l},skinData:{value:u},poseData:{value:p},lower:{value:_(s.origin)},stepSize:{value:_(s.step)},wind:{value:_(s.wind)},drive:{value:new P},pixels:{value:1},cut:o,traced:{value:!1},fibreRoughness:{value:a.roughness??.32},hairColor:{value:new V(a.color)},silver:{value:a.silver||0}},x=new r({lights:!0,transparent:!0,side:2,uniforms:v,defines:{NODES:h},vertexShader:ho,fragmentShader:go});x.forceSinglePass=!0;let S=new B(m,x);S.name=`Render Strands`;let C=0;for(let e=3;e<d.length;e+=4)d[e]>1.5&&C++;S.userData.traceCount=C,S.frustumCulled=!1,S.renderOrder=2;let w=new R;return S.onBeforeRender=e=>{v.pixels.value=.5*e.getDrawingBufferSize(w).y,v.drive.value.fromArray(t.morphTargetInfluences)},S.userData.deform=e=>{let t=p.image.data;for(let n=0;n<c.length;n++){let r=c[n]*3;t[4*n]=e[r],t[4*n+1]=e[r+1],t[4*n+2]=e[r+2]}p.needsUpdate=!0},x.addEventListener(`dispose`,()=>{l.dispose(),u.dispose(),p.dispose()}),t.add(S),S}var ho=`
  uniform highp usampler2D fibreData;
  uniform highp usampler2D skinData;
  uniform highp sampler2D poseData;
  uniform vec3 lower,stepSize,wind,drive;
  uniform float pixels;
  uniform bool traced;
  attribute vec4 traits;
  attribute float tone;
  attribute vec3 anchor;
  varying vec3 fibreAxis;
  varying vec3 radial;
  varying vec3 viewDir;
  varying vec4 attributes;
  varying vec2 stroke;
  varying float loose;
  ivec2 at(int k){return ivec2(k & 2047, k >> 11);}
  vec3 skinAt(int i){
    uvec4 pin=texelFetch(skinData,at(i),0);
    int base=int(pin.x)*3;
    vec3 w=vec3(pin.yzw);
    float sum=w.x+w.y+w.z;
    w/=sum>=65534.?sum:65535.;
    return texelFetch(poseData,at(base),0).xyz*w.x+
           texelFetch(poseData,at(base+1),0).xyz*w.y+
           texelFetch(poseData,at(base+2),0).xyz*w.z;
  }
  vec3 center(int idx,int j,out float ao){
    uvec4 record=texelFetch(fibreData,at(idx+j),0);
    vec3 p=j==0?anchor:lower+vec3(record.xyz)*stepSize;
    if(record.w>=32768u)p+=skinAt(idx+j);
    ao=float((record.w>>10u)&31u)/31.;
    float phase=traits.x*.21-float(j)*(.92/float(NODES-1));
    float load=dot(drive,vec3(1.,cos(phase),sin(phase)));
    return p+wind*(load*float(record.w&1023u)/768.);
  }
  float noise1(uint q){
    q=(q^(q>>16u))*0x7feb352du;
    q=(q^(q>>15u))*0x846ca68bu;
    return float((q^(q>>16u))>>8u)*(1./16777216.);
  }
  void main(){
    int j=gl_VertexID/2;
    int idx=gl_InstanceID*NODES;
    float t=float(j)/float(NODES-1),ao,unused;
    vec3 p=center(idx,j,ao);
    vec3 nextPoint=center(idx,min(j+1,NODES-1),unused);
    vec3 backPoint=center(idx,max(j-1,0),unused);
    vec3 d=nextPoint-backPoint;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    fibreAxis=normalize(normalMatrix*d);
    viewDir=normalize(-mv.xyz);
    float rand=tone==0.?noise1(uint(gl_InstanceID)):abs(tone);
    float taper=traits.w>1.5?.89:.72;
    float radius=mix(traits.z,traits.y,smoothstep(.0,.08,t))*(1.-.14*t-.81*smoothstep(taper,1.,t));
    float nativeRadius=pixels*projectionMatrix[1][1]*radius/max(-mv.z,.0001);
    // Cover a subpixel strand continuously and conserve area with opacity.
    float halfWidth=max(nativeRadius+.5,1.14);
    loose=step(1.5,traits.w);
    if(traced&&loose>.5)halfWidth=max(halfWidth,1.5);
    float side=float(gl_VertexID&1)*2.-1.;
    vec2 axis=fibreAxis.xy-viewDir.xy*fibreAxis.z/max(viewDir.z,.0001);
    vec2 normal=vec2(-axis.y,axis.x)/max(.00001,length(axis));
    gl_Position=projectionMatrix*mv;
    gl_Position.xy+=normal*side*halfWidth*gl_Position.w/pixels*
      vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
    vec3 outward=normalize(p-(lower+stepSize*32767.5));
    vec3 bend=(p-backPoint)/max(1e-6,length(p-backPoint))-(nextPoint-p)/max(1e-6,length(nextPoint-p));
    bend*=smoothstep(.0,.11,t)*(1.-smoothstep(.92,1.,t));
    radial=normalize(normalMatrix*(outward+bend*(.44/max(.166,length(bend)))));
    // Followers share a guide and a correlated base pigment.
    float family=.5+.5*sin(traits.x);
    attributes=vec4(ao,mix(rand,family,.246),t,clamp(nativeRadius/halfWidth,.01,1.));
    stroke=vec2(side,tone==0.?noise1(uint(gl_InstanceID)+200071u):(tone<0.?1.:-1.));
  }
`,go=`
  #include <common>
  #include <lights_pars_begin>
  uniform vec3 hairColor;
  uniform float silver,cut,fibreRoughness;
  uniform bool traced;
  varying float loose;
  varying vec3 fibreAxis;
  varying vec3 radial;
  varying vec3 viewDir;
  varying vec4 attributes;
  varying vec2 stroke;
  void main(){
    if(attributes.z>cut)discard;
    // At a dense crossing the depth buffer keeps the frontmost fibre.
    // Include the local opacity of the fibres just underneath it. Preserve
    // analytic subpixel coverage for isolated strands and wispy ends.
    float coverage=smoothstep(.0,.09,1.-attributes.x);
    float taper=loose*smoothstep(.56,.96,attributes.z);
    coverage*=1.-.88*taper;
    float alpha=min(1.,attributes.w*mix(2.94-1.82*taper,12.,coverage))*(1.-smoothstep(.19,1.03,abs(stroke.x)));
    if(traced&&loose>.5)alpha=1.-smoothstep(.34,1.,abs(stroke.x));
    if(alpha<.265*coverage)discard;
    alpha=max(alpha,.67*coverage);
    alpha*=1.-smoothstep(cut-.026,cut,attributes.z);
    if(alpha<.025)discard;
    vec3 axis=normalize(fibreAxis);
    vec3 eye=normalize(viewDir);
    vec3 outward=normalize(radial);
    float hue=attributes.y;
    float ao=attributes.x;
    float root=mix(.39,1.,smoothstep(.0,.22,attributes.z))*(1.+.09*smoothstep(.43,1.,attributes.z));
    vec3 pigment=mix(hairColor,vec3(.54,.51,.47),step(1.-silver,stroke.y));
    vec3 color=pigment*(.234+2.22*hue*hue)*root*mix(.45,.94,smoothstep(.03,.095,hairColor.r));
    // Width follows the authored roughness. Compensate the peak as
    // the lobe broadens, and scatter more transmitted light at free ends.
    float spread=clamp(fibreRoughness,.18,.60)/.32;
    float density=1.-smoothstep(.50,1.,ao);
    // A broad white reflection can wash out dark, nearly neutral locks.
    // Preserve more of the warm scattered light in saturated dark fibres.
    // Use the unlit pigment so turning the head cannot change hair type.
    float highest=max(.001,max(hairColor.r,max(hairColor.g,hairColor.b)));
    float lowChroma=smoothstep(.35,.8,min(hairColor.r,min(hairColor.g,hairColor.b))/highest);
    float dark=lowChroma*(1.-smoothstep(.021,.068,highest));
    float soft=(1.-smoothstep(.009,.034,highest))*(1.-lowChroma);
    float warm=smoothstep(.04,.12,highest)*(1.-lowChroma);
    vec3 result=color*.237;
    #if NUM_DIR_LIGHTS > 0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){
      vec3 l=directionalLights[i].direction;
      vec3 h=normalize(eye+l);
      float transmission=sqrt(max(.0,1.-dot(l,axis)*dot(l,axis)));
      float dotNL=.137+.735*max(.0,dot(l,outward));
      float a=dot(axis,h)+.09*(hue-.5);
      float primary=exp(-pow(abs(a+.066)/spread,2.)*146.);
      float secondary=exp(-pow(abs(a-.109)/spread,2.)*58.);
      // Separate the neutral surface glint from light that has travelled
      // through pigment twice. Preserve highlights on the illuminated
      // side without a veil of grey on the shadowed side of a lock.
      vec3 spec=(vec3(.037,.036,.0345)*primary+sqrt(pigment)*vec3(.127,.119,.086)*secondary)*(.19+1.48*hue)*(1.-.43*dark+.17*soft);
      float rim=max(0.,-dot(l,eye))*(1.-density);
      vec3 scatter=color*pow(transmission,4.35)*(.44*dotNL+.126*rim+.097*warm*smoothstep(.081,.48,attributes.z)*pow(1.-clamp(dot(l,outward),0.,1.),2.));
      result+=directionalLights[i].color*(scatter+dotNL*spec*ao*inversesqrt(spread)*mix(1.,.51+.49*root,warm));
    }
    #endif
    float bounce=.41+.59*max(0.,-outward.y+.1);
    vec3 fill=vec3(1.,.91,.73)*(.212+1.84*hue*hue)*hairColor*bounce*root;
    gl_FragColor=vec4(((result*1.21+fill*.214)*(1.-.096*dark+.185*soft+.073*warm))*pow(ao,1.72-.11*warm)*1.053,alpha);
    if(traced&&loose>.5)gl_FragColor.rgb=vec3(.055,.90,.72);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,_o=J.lights_physical_pars_fragment.replace(`reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );`,`vec3 strand = normalize(hairFlow);
   vec3 halfWay = normalize(geometryViewDir + directLight.direction);
   float variation = clamp(sqrt(material.diffuseContribution.r)*5.,.04,1.);
   float longitudinal = dot(strand,halfWay)+.107*(variation-.43);
   float rough = clamp(material.roughness,.35,.86);
   float primary = exp(-pow(abs(longitudinal + .072)/rough,2.)*12.);
   float secondary = exp(-pow(abs(longitudinal - .12)/rough,2.)*5.);
   vec3 glint = vec3(.017)*primary + sqrt(material.diffuseContribution)*.038*secondary;
   glint *= mix(.43,1.53,variation);
   glint *= mix(.27,1.,smoothstep(.08,.72,hairVisibility));
   reflectedLight.directSpecular += directLight.color*(.12+.88*dotNL)*glint;`);function vo(e,t){let n=e.getObjectByName(`Undercoat`);if(n){let e=n.material;n.receiveShadow=!0,n.material=new G({map:e.map,color:e.color,side:e.side,transparent:!0,vertexColors:!0,depthWrite:e.depthWrite,opacity:e.opacity}),e.dispose()}let r=e.material;r.userData.baseOpacity=r.opacity,r.map.anisotropy=8,r.alphaToCoverage=!1,r.alphaTest=.13,r.transparent=!0,r.forceSinglePass=!0,r.depthWrite=!1,e.renderOrder=1,r.customProgramCacheKey=()=>`thrum-cortex`;let i=e=>{e.uniforms.hairLength=t,e.fragmentShader=`uniform float hairLength;
`+e.fragmentShader.replace(`#include <alphatest_fragment>`,`
        diffuseColor.a*=1.-smoothstep(hairLength-.028,hairLength,vMapUv.y);
        #ifdef ALPHA_TO_COVERAGE
          diffuseColor.a = smoothstep(.08,.98,diffuseColor.a);
          if(diffuseColor.a<.02)discard;
        #else
          #include <alphatest_fragment>
        #endif`)};r.onBeforeCompile=e=>{i(e),e.vertexShader=`attribute vec3 _flow; varying vec3 hairFlow; varying float hairVisibility;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        hairVisibility=color.r;
        hairFlow=normalMatrix*_flow;`),e.fragmentShader=`varying vec3 hairFlow; varying float hairVisibility;
`+e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,_o).replace(`#include <normal_fragment_begin>`,J.normal_fragment_begin.replace(`normal *= faceDirection;`,``))};let a=e.customDepthMaterial=new ht({depthPacking:D,map:r.map,alphaTest:.32,side:2});a.onBeforeCompile=i,e.castShadow=e.receiveShadow=!0}function yo(e,t){let n=new T;n.setIndex(e.index);for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);n.morphAttributes=e.morphAttributes,n.morphTargetsRelative=e.morphTargetsRelative,n.instanceCount=t;let r=e.attributes.position,i=e.attributes.uv,a=new Float32Array(r.count*4),o=new P,s=new P,c=0;for(let e=0;e<r.count;e+=2){i.getY(e)===0&&c++,o.fromBufferAttribute(r,e+1).sub(s.fromBufferAttribute(r,e)).multiplyScalar(.5);for(let t of[e,e+1])o.toArray(a,t*4),a[t*4+3]=c}n.setAttribute(`bundle`,new ct(a,4));let l=n.attributes._groom;if(l?.itemSize!==3){let e=new Float32Array(r.count*3).fill(1);if(l)for(let t=0;t<r.count;t++)e[t*3]=l.getX(t),e[t*3+1]=l.getY(t);n.setAttribute(`_groom`,new ct(e,3))}return n}function bo(e){return e.style===`swept`?12:10}function xo(e,t,n=!1){if(!t.geometry.attributes._scalp)return null;let r=e.geometry,i=r.morphAttributes.position,a=r.index.array;if(!i?.length||!r.morphTargetsRelative)throw new zt(`Missing facial shape deltas`);let o=r.attributes.position.count,s=new Float32Array(o*3),c=new Uint8Array(o),l=new Uint8Array(o),u=[];for(let e of i)for(let t=0;t<o;t++)(e.getX(t)||e.getY(t)||e.getZ(t))&&(c[t]=1);for(let e of[t,t.getObjectByName(`Undercoat`)]){if(!e)continue;let{_scalp:n,position:r}=e.geometry.attributes;if(n?.itemSize!==4||n.count!==r.count||n.normalized||r.isInterleavedBufferAttribute)throw new zt(`Missing scalp correspondence`);let i=[],o=[],s=[],d=e===t?2:1;for(let e=0;e<r.count;e+=d){let t=n.getX(e)*3,r=a[t],u=a[t+1],d=a[t+2],f=n.getY(e),p=n.getZ(e),m=n.getW(e),h=f+p+m;if(d===void 0||h>65536)throw new zt(`Invalid scalp triangle or weights`);if(!h||!(c[r]||c[u]||c[d]))continue;let g=1/(h>=65534?h:65535);l[r]=l[u]=l[d]=1,i.push(e*3),o.push(r*3,u*3,d*3),s.push(f*g,p*g,m*g)}u.push({p:r,base:r.array.slice(),stride:d,ids:Uint32Array.from(i),indices:Uint32Array.from(o),weights:Float32Array.from(s)}),r.setUsage(yt)}let d=i.map(e=>{let t=[],r=[];for(let i=0;i<o;i++){if(!n&&!l[i])continue;let a=e.getX(i),o=e.getY(i),s=e.getZ(i);(a||o||s)&&(t.push(i*3),r.push(a,o,s))}return{id:Uint32Array.from(t),d:Float32Array.from(r)}}),f=new Float64Array(i.length),p=()=>{let t=e.morphTargetInfluences;if(!t.some((e,t)=>e!==f[t]))return!1;f.set(t),s.fill(0);for(let e=0;e<d.length;e++){if(!t[e])continue;let{id:n,d:r}=d[e];for(let i=0;i<n.length;i++){let a=n[i];s[a]+=t[e]*r[i*3],s[a+1]+=t[e]*r[i*3+1],s[a+2]+=t[e]*r[i*3+2]}}for(let{p:e,base:t,stride:n,ids:r,indices:i,weights:a}of u){let o=e.array;for(let e=0;e<r.length;e++){let c=r[e],l=3*e,u=i[l],d=i[l+1],f=i[l+2];for(let e=0;e<3;e++){let r=a[l]*s[u+e]+a[l+1]*s[d+e]+a[l+2]*s[f+e];o[c+e]=t[c+e]+r,n===2&&(o[c+e+3]=t[c+e+3]+r)}}e.needsUpdate=!0}return!0};return p.delta=s,p}function So(e,t){let{position:n,normal:r,uv:i}=e.attributes,a=new P,o=new P,s=0;for(let e=0;e<n.count;e+=2)i.getY(e)===0&&(a.fromBufferAttribute(n,e).add(o.fromBufferAttribute(n,e+1)).multiplyScalar(.5),r&&a.addScaledVector(o.fromBufferAttribute(r,e),46e-5),t.setXYZ(s++,a.x,a.y,a.z));t.needsUpdate=!0}function Co(e,t=null,n=`cards`){let{uv:r}=e.attributes,i=0;if(t&&n!==`cards`)i=t[n];else for(let e=0;e<r.count;e+=2)r.getY(e)===0&&i++;let a=new z;a.setAttribute(`position`,new j(i*3,3)),n===`cards`&&So(e,a.attributes.position);let o=n===`strands`,s=new d(a,new M({color:n===`guides`?0xffc475:n===`cards`?0x9ecfff:8715239,size:o?42e-5:.00155,transparent:!0,opacity:.94,depthWrite:!1,toneMapped:!1}));return s.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <logdepthbuf_vertex>`,`
      gl_PointSize=clamp(gl_PointSize*projectionMatrix[1][1],${o?`1.`:`2.`},10.);
      gl_Position.z-=.00003*gl_Position.w;
      #include <logdepthbuf_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      if(length(gl_PointCoord-.5)>.49)discard;
      #include <opaque_fragment>`)},s.name=n===`cards`?`Card roots`:n===`guides`?`Guide roots`:`Strand roots`,s.frustumCulled=!1,s.renderOrder=3,s}function wo(e,t,n){let r=bo(n),i=yo(e.geometry,r),a=new Re({roughness:.43,vertexColors:!0,side:2,transparent:!0,depthWrite:!0});a.forceSinglePass=!0;let o=new V(n.color||`#30231c`);a.customProgramCacheKey=()=>`thrum-strands`,a.onBeforeCompile=e=>{e.uniforms.hairLength=t,e.uniforms.hairColor={value:o},e.uniforms.greyRatio={value:n.silver||0},e.vertexShader=`
      attribute vec4 bundle;
      attribute vec3 _groom;
      attribute vec3 _flow;
      uniform vec3 hairColor;
      uniform float greyRatio;
      varying vec3 hairFlow; varying float hairVisibility;
      varying vec3 arc;
      float randomHair(uint key) {
        key=(key^(key>>16u))*0x7feb352du;
        key=(key^(key>>15u))*0x846ca68bu;
        key=key^(key>>16u);
        return float(key>>8u)*(1./16777216.);
      }
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
        uint seed=(uint(bundle.w)*13u+uint(gl_InstanceID))*8u;
        float hue=randomHair(seed+3u);
        float lane=randomHair(seed)*2.-1.;
        float phase=randomHair(seed+1u)*6.283;
        float elevation=randomHair(seed+2u);
        float edge=2.*float(gl_VertexID%2)-1.;
        float fine=step(.625,uv.x);
        float taper=1.-.78*smoothstep(.72,1.,uv.y);
        float amplitude=mix(1.,.51,fine);
        float spread=mix(.78,1.33-.58*uv.y,_groom.x);
        vec3 axis=normalize(_flow);
        vec3 radial=cross(bundle.xyz,axis);
        radial/=max(1e-8,length(radial));
        vec3 transformed=position-bundle.xyz*edge;
        float frizz=sin(uv.y*13.+phase)*.0011+sin(uv.y*23.+6.*phase)*.00044;
        float lift=(elevation*elevation*.0037+frizz)*amplitude;
        transformed+=bundle.xyz*(_groom.z*(lane*spread+sin(phase+uv.y*8.)*mix(.08,.26,_groom.x)))
                    +radial*lift*smoothstep(.0,.13,uv.y)*_groom.x;
        hairVisibility=color.r;
        hairFlow=normalMatrix*(axis+radial*.07*cos(uv.y*16.+phase));
        vec3 dye=mix(hairColor,vec3(.46,.43,.39),1.-step(greyRatio,hue));
        vColor.rgb*=dye*(.51+1.41*randomHair(seed+4u))*(.39+.65*smoothstep(0.,.35,uv.y));
        arc=vec3(uv.y,1.-.14*pow(elevation,3.),_groom.y);
      `).replace(`#include <project_vertex>`,`
        vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
        vec2 lateral=normalize(vec2(-hairFlow.y,hairFlow.x)+vec2(1e-6));
        mvPosition.xy+=edge*lateral*.000083*taper*amplitude*(.74+.54*hue)*mix(.68,1.,_groom.y);
        gl_Position=projectionMatrix*mvPosition;
      `),e.fragmentShader=`varying vec3 hairFlow; varying float hairVisibility; varying vec3 arc; uniform float hairLength;
`+e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,_o).replace(`#include <normal_fragment_begin>`,J.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`#include <alphatest_fragment>`,`
        if(arc.x>hairLength*arc.y)discard;
        diffuseColor.a=.71*arc.z*smoothstep(0.,.093,arc.x)*(1.-smoothstep(.77,1.,arc.x/(hairLength*arc.y)));
        if(diffuseColor.a<.02)discard;
      `)};let s=new B(i,a);return s.name=`Interpolated fibres`,s.renderOrder=2,s.morphTargetInfluences=e.morphTargetInfluences,s.receiveShadow=!0,s.frustumCulled=!1,e.add(s),s}function To(e,t,n,r,i,a){t=Number.isFinite(t)?Te.clamp(t,0,.1):0;let o=n-.68*r,s=t>0&&e.previous!=null?Te.clamp((o-e.previous)/t,-1.7,1.7):0;e.previous=o,e.time+=t;let c=Math.ceil(t*120);for(let n=0;n<c;n++){let n=t/c;e.velocity+=(-77*e.lag-11*e.velocity-42*s)*n,e.lag+=e.velocity*n}let l=a?Te.clamp(e.lag,-.62,.62):0;return[.56*i+l,.44*i*Math.sin(Math.PI*e.time),.44*i*Math.cos(Math.PI*e.time)]}function Eo(e,t,n){if(!n.strands)return null;let{origin:r,step:i}=n.strands,a=new P(...r),o=new P(...i).multiplyScalar(65535).add(a),s=e.skeleton.boneInverses[e.skeleton.bones.indexOf(t)];return new Ce(a,o).applyMatrix4(s.clone().multiply(e.bindMatrix).invert()).union(new Ce().setFromBufferAttribute(e.geometry.attributes.position))}function Do(e,t){if(e.hair||!t)return;let n=t,r=e.obj.getObjectByName(`Head`),i={value:1},a,o,s,c,l,u=!1,d=!1,f=0,p=0,m=!0,h=null,g=`strands`,_=!1,v=null,y={time:0,velocity:0,lag:0},b=e.appearance,x=e.dispose,S=e=>e.traverse(e=>{(e.isMesh||e.isPoints)&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose())});function C(){++p,++f,o&&(o.removeFromParent(),S(o)),o=s=c=l=a=h=v=null}function w(){let e=c.geometry.attributes.position;!h||g===`cards`?So(o.geometry,e):fo(h,g,l.delta,e)}function T(){if(!o)return;u&&!c&&(c=Co(o.geometry,h,h?g:`cards`),o.add(c)),u&&w(),c&&(c.visible=u),o.castShadow=!u,o.material.visible=!u;let e=m&&!!s?.userData.deform;o.material.depthWrite=!1,o.material.opacity=o.material.userData.baseOpacity*(e?.82:1),s&&(s.visible=m&&!u),s?.userData.traceCount&&(s.material.uniforms.traced.value=_)}e.dispose=()=>{d=!0,C(),x()};async function E(){let a=++p;if(t.head&&t.head!==e.info.resources?.[`lod0.glb`])throw new zt(`The groom belongs to a different head`);if(t.heads&&t.heads[e.level]!==e.info.resources?.[`lod`+e.level+`.glb`])throw new zt(`The groom belongs to a different level of the head`);let c=`/thrum-characters/characters/`+e.id+(t===n?`/hair/`:`/hair-styles/`+t.style+`/`),[u,f,g]=await Promise.all([Bt(c,`lod`+e.level+`.glb`,t.resources),!e.level&&t.anchors?Bt(c,`roots.bin`,t.resources):null,!e.level&&t.strands?Bt(c,`strands.bin`,t.resources):null]);if(d||a!==p)return;let _=(await new la().parseAsync(u,c)).scene.getObjectByName(`Hair`);if(!_?.geometry?.attributes._flow||_.morphTargetInfluences?.length!==3||t.attachment===`triangle`&&!_.geometry.attributes._scalp)throw new zt(`Missing hair flow or motion data`);if(d||a!==p){S(_);return}let y=e.obj.getObjectByName(`Face`);try{v=Eo(y,r,t),l=xo(y,_,!!f),f&&(h=uo(y,r,t,f)),g&&(s=mo(y,_,h,g,t,i))}catch(e){throw S(_),e}vo(_,i),!e.level&&m&&!s&&(s=wo(_,i,t)),_.visible=!1,r.add(_),o=_,T()}e.appearance=async(e,t=!1,n)=>{let r=++f;if(o&&(o.visible=!1),await b(e,!1,n),!t||r!==f||d)return;let i=a??=E();try{await i}catch(e){if(a===i&&(a=null),r===f&&!d)throw e;return}r===f&&!d&&o&&(o.visible=!0)},e.hair={savePreview(){let e=t.style,n=m,r=u,a=i.value,s=g,c=_,l={...y},f=o?.morphTargetInfluences.slice();return()=>{d||(this.style=e,this.fibres=n,this.rootKind=s,this.roots=r,this.traces=c,i.value=a,Object.assign(y,l),o&&f&&f.forEach((e,t)=>o.morphTargetInfluences[t]=e))}},get profile(){return t},get bounds(){return v},get primary(){return n.style},set style(e){let r=Object.hasOwn(n.variants||{},e)&&n.variants[e],i=r&&/^(swept|knot|curls|crop)$/.test(e)&&r.style===e?r:n;i!==t&&(C(),t=i,Object.assign(y,{time:0,velocity:0,lag:0,previous:null}))},get visible(){return!!o?.visible},get traceCount(){return s?.userData.traceCount||0},get traces(){return _&&!!this.traceCount&&m&&!u},set traces(e){_=!!e,T()},get rootCount(){return c?.geometry.attributes.position.count||0},get rootKind(){return h?g:`cards`},set rootKind(e){g!==e&&[`cards`,`strands`,`guides`].includes(e)&&(g=e,c&&=(c.removeFromParent(),S(c),null),T())},get roots(){return u},set roots(e){u=e,T()},get triangles(){return u?o?.getObjectByName(`Undercoat`)?.geometry.index.count/3||0:t.levels[e.level]+(s?.visible?s.geometry.index.count/3*s.geometry.instanceCount:0)},set fibres(n){m=n,m&&o&&!e.level&&!s&&(s=wo(o,i,t)),T()},conform(){o?.visible&&l?.()&&(s?.userData.deform?.(l.delta),u&&w())},update(e,t,n,a){if(!o?.visible)return;i.value=n;let{y:s,z:c}=r.rotation;To(y,e,s,c,t,a).forEach((e,t)=>{o.morphTargetInfluences[t]=e*n*n})}}}var Oo={type:`change`},ko={type:`start`},Ao={type:`end`},jo=new _t,Mo=new bt,No=Math.cos(70*Te.DEG2RAD),Po=new P,Fo=2*Math.PI,Io={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lo=1e-6,Ro=class extends nt{constructor(e,t=null){super(e,t),this.state=Io.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:st.ROTATE,MIDDLE:st.DOLLY,RIGHT:st.PAN},this.touches={ONE:E.ROTATE,TWO:E.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new i,this._lastTargetPosition=new P,this._quat=new i().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new h,this._sphericalDelta=new h,this._scale=1,this._panOffset=new P,this._rotateStart=new R,this._rotateEnd=new R,this._rotateDelta=new R,this._panStart=new R,this._panEnd=new R,this._panDelta=new R,this._dollyStart=new R,this._dollyEnd=new R,this._dollyDelta=new R,this._dollyDirection=new P,this._mouse=new R,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bo.bind(this),this._onPointerDown=zo.bind(this),this._onPointerUp=Vo.bind(this),this._onContextMenu=Jo.bind(this),this._onMouseWheel=Wo.bind(this),this._onKeyDown=Go.bind(this),this._onTouchStart=Ko.bind(this),this._onTouchMove=qo.bind(this),this._onMouseDown=Ho.bind(this),this._onMouseMove=Uo.bind(this),this._interceptControlDown=Yo.bind(this),this._interceptControlUp=Xo.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=``}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Oo),this.update(),this.state=Io.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Po.copy(t).sub(this.target),Po.applyQuaternion(this._quat),this._spherical.setFromVector3(Po),this.autoRotate&&this.state===Io.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Fo:n>Math.PI&&(n-=Fo),r<-Math.PI?r+=Fo:r>Math.PI&&(r-=Fo),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Po.setFromSpherical(this._spherical),Po.applyQuaternion(this._quatInverse),t.copy(this.target).add(Po),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Po.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new P(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new P(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Po.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(jo.origin.copy(this.object.position),jo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jo.direction))<No?this.object.lookAt(this.target):(Mo.setFromNormalAndCoplanarPoint(this.object.up,this.target),jo.intersectPlane(Mo,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Lo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lo||this._lastTargetPosition.distanceToSquared(this.target)>Lo?(this.dispatchEvent(Oo),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Fo/60/60*this.autoRotateSpeed:Fo/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Po.setFromMatrixColumn(t,0),Po.multiplyScalar(-e),this._panOffset.add(Po)}_panUp(e,t){this.screenSpacePanning===!0?Po.setFromMatrixColumn(t,1):(Po.setFromMatrixColumn(t,0),Po.crossVectors(this.object.up,Po)),Po.multiplyScalar(e),this._panOffset.add(Po)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Po.copy(r).sub(this.target);let i=Po.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fo*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Fo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Fo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Fo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Fo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fo*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new R,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function zo(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Bo(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Vo(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ao),this.state=Io.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Ho(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Io.DOLLY;break;case st.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Io.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Io.ROTATE}break;case st.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Io.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Io.PAN}break;default:this.state=Io.NONE}this.state!==Io.NONE&&this.dispatchEvent(ko)}function Uo(e){switch(this.state){case Io.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Io.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Io.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Wo(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Io.NONE&&(e.preventDefault(),this.dispatchEvent(ko),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ao))}function Go(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ko(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case E.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Io.TOUCH_ROTATE;break;case E.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Io.TOUCH_PAN;break;default:this.state=Io.NONE}break;case 2:switch(this.touches.TWO){case E.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Io.TOUCH_DOLLY_PAN;break;case E.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Io.TOUCH_DOLLY_ROTATE;break;default:this.state=Io.NONE}break;default:this.state=Io.NONE}this.state!==Io.NONE&&this.dispatchEvent(ko)}function qo(e){switch(this._trackPointer(e),this.state){case Io.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Io.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Io.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Io.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Io.NONE}}function Jo(e){this.enabled!==!1&&e.preventDefault()}function Yo(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Xo(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Zo(e){if(!e)return null;let n=Float32Array.from(e.rest),r=n.slice(),i=new Float32Array(132),a=new t(...e.originMeters,e.unit),o={value:i},s={value:a},c={value:new P(...e.contactContrast||[1,1,1])},l={value:new Float32Array(30)},u=Object.entries(e.deltas);function d(e,t,n,i){let a=0,o=e,s=0;for(let c=0;c<2;c++){let u=c===0?4.5:12;for(;a<u&&o!==t;)s=a,a+=Math.hypot(r[o+n]-r[o],r[o+n+1]-r[o+1],r[o+n+2]-r[o+2]),o+=n;let d=Te.clamp((u-s)/Math.max(1e-4,a-s),0,1),f=o===e?o:o-n;for(let e=0;e<3;e++)l.value[i++]=Te.lerp(r[f+e],r[o+e],d)}}function f(e,t,n,i){let a=t;for(;a+3<n&&r[a+3]<e;)a+=3;if(a+3>=n)return r[a+i];let o=Te.clamp((e-r[a])/Math.max(.001,r[a+3]-r[a]),0,1);return r[a+i]+o*(r[a+3+i]-r[a+i])}let p={value:0},m={value:0};function h(t){let a=(t.__liningLead_A||0)+(t.__liningTurn_A||0);m.value=Math.min(1,(t.__lining_A||0)+(t.__lining_E||0)+a),p.value=Math.min(1,(t.__lining_laugh||0)+(t.__lining_stretch||0)),r.set(n);for(let[e,n]of u){let i=t[e]||0;if(i)for(let e=0;e<r.length;e++)r[e]+=i*n[e]}let o=e.split*3;for(let e=0;e<2;e++){let t=e?o-3:0,n=e?r.length-3:o,i=15*e;for(let e=0;e<3;e++)l.value[i+e]=r[t+e];d(t,e?0:o-3,e?-3:3,i+3),d(n,e?o:r.length-3,e?-3:3,i+9)}let s=0;for(let t=0;t<33;t++){let n=(t-16)*2.5,a=f(n,0,o,1),c=f(n,o,r.length,1);i[4*t]=a,i[4*t+1]=c,i[4*t+2]=.5*(f(n,0,o,2)+f(n,o,r.length,2)),i[4*t+3]=e.incisors[t],t>2&&t<30&&(s+=Math.max(0,a-c)*2.5)}let c=Math.max(0,i[64]-i[65]),h=1-Te.smoothstep(s,115,498),g=Te.smoothstep(i[66],1.6,6),_=Te.smoothstep(s,15,80);return(.69+.33*Te.smoothstep(c,.37,6.45))*(1-.34*h*g)*(.21+.79*_)}return h({}),{update:h,wide:p,articulated:m,samples:o,turns:l,origin:s,seal:c,shade:{value:new t(...e.lowerLight||[.605,.81],e.coveredLight??.81,e.lowerOpen??.872)},roll:{value:new t(...e.tongueShade||[1,1,1,1])},blade:{value:new R(...e.tongueLight||[.39,.45])},cleft:{value:new P(...e.cleft||[0,1.24,.15])},paired:{value:+!!e.singleRowLight},key:{value:new P(0,0,1)}}}var Qo=`
  varying vec3 vMouth;
  uniform vec4 rim[33];
  uniform vec3 lipTurn[10];
  uniform float wideLining,activeLining;
  uniform vec3 sealContrast;
  float arcDistance(vec3 a,vec3 b,vec3 p){
    vec3 e=b-a,v=p-a;
    return length(v-e*clamp(dot(e,v)/max(dot(e,e),.001),0.,1.));
  }
  vec3 rollDistance(vec3 p){
    int i=p.x<0.?0:5;
    vec3 c=lipTurn[i];
    float u=min(arcDistance(c,lipTurn[i+1],p),arcDistance(lipTurn[i+1],lipTurn[i+2],p));
    float l=min(arcDistance(c,lipTurn[i+3],p),arcDistance(lipTurn[i+3],lipTurn[i+4],p));
    return vec3(u,l,length(p-c));
  }
  uniform vec4 enamelLight;
  uniform float pairedLight;
  uniform vec2 tongueLight;
  uniform vec4 tongueShade;
  uniform vec3 dorsalLine;
  vec4 crossSection(float x){
    float f=clamp(x*.4+16.,0.,31.9999);
    int i=int(f);
    return mix(rim[i],rim[i+1],fract(f));
  }
  vec4 margins(){return crossSection(vMouth.x);}
`;function $o(e,t,n){if(!t)return;e.uniforms.enamelLight=t.shade,e.uniforms.pairedLight=t.paired,e.uniforms.tongueLight=t.blade,e.uniforms.tongueShade=t.roll,e.uniforms.dorsalLine=t.cleft,e.uniforms.rim=t.samples,e.uniforms.lipTurn=t.turns,e.uniforms.wideLining=t.wide,e.uniforms.activeLining=t.articulated,e.uniforms.sealContrast=t.seal,e.uniforms.mouthFrame=t.origin,e.vertexShader=`varying vec3 vMouth; uniform vec4 mouthFrame;
`+e.vertexShader.replace(`#include <morphtarget_vertex>`,`#include <morphtarget_vertex>
 vMouth=(transformed-mouthFrame.xyz)*mouthFrame.w;`);let r=n===`Teeth`,i=n===`Gingiva`,a=`varying vec3 mouthKey;
`;n!==`Skin`&&(e.vertexShader=a+e.vertexShader.replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
 mouthKey=transpose(normalMatrix*mat3(skinMatrix))*mouthKeyView;`),e.vertexShader=`uniform vec3 mouthKeyView;
`+e.vertexShader,e.uniforms.mouthKeyView=t.key,e.fragmentShader=a+e.fragmentShader);let o=n===`Skin`?`
      if(abs(vMouth.x)<38.&&abs(vMouth.y)<36.&&vMouth.z>-34.){
        vec4 m=margins();
        float proximity=min(abs(m.x-vMouth.y),abs(m.y-vMouth.y));
        float lateral=smoothstep(15.,29.,abs(vMouth.x));
        float interior=1.-smoothstep(-2.2,2.4,vMouth.z-m.z);
        float limits=1.-smoothstep(25.,37.,abs(vMouth.x));
        limits*=smoothstep(-34.,-23.,vMouth.z)*(1.-smoothstep(29.,36.,abs(vMouth.y)));
        float occlusion=(1.-smoothstep(.0,3.8,proximity))*interior*limits;
        vec3 lip=rollDistance(vMouth);
        float turn=1.-smoothstep(5.,12.,lip.z);
        float wet=1.-smoothstep(.24,2.77,min(lip.x,lip.y));
        occlusion=mix(occlusion,wet*.88,turn);
        outgoingLight*=mix(vec3(1.),vec3(.48,.27,.25),occlusion*(.51+.36*lateral));
        // A narrow aperture blocks a wide solid angle of the key on
        // both sides of the roll. Use continuous, moving wet margins.
        float extension=smoothstep(.35,4.,m.z);
        float crowded=1.-smoothstep(.0,9.,max(.0,m.x-m.y));
        float lowRoll=1.-smoothstep(-.28,.32,vMouth.y-.5*(m.x+m.y));
        float nearRoll=1.-smoothstep(.0,mix(2.48,4.52,lowRoll),proximity);
        float contact=limits*crowded*nearRoll*(.14+.86*extension)*
          (1.-smoothstep(1.78,4.8,vMouth.z-m.z));
        // The compressed flanks of a rounded vowel have near-contact
        // skin, which returns some light even with the key behind the lip.
        vec4 front=crossSection(0.);
        float rounded=smoothstep(.72,2.4,front.x-front.y)*smoothstep(3.,7.,front.z);
        float pressed=rounded*(1.-smoothstep(.2,1.3,m.x-m.y))*smoothstep(4.,12.,abs(vMouth.x));
        outgoingLight*=mix(vec3(1.),vec3(.35,.19,.174),contact*(1.-.49*pressed));
        // The narrow contact lies between two pigmented wet surfaces.
        // Return light across this gap before it opens to the dental arch.
        vec3 softContact=diffuseColor.rgb*vec3(.178,.113,.124);
        outgoingLight+=max(vec3(0.),softContact-.59*outgoingLight)*nearRoll*crowded*limits;
        // The inside of the upper roll receives light back from exposed
        // enamel. Screen the effect at the two sealed corners and in
        // vowels where the upper lip hides the incisal line.
        float exposedRim=smoothstep(1.7,7.1,m.x-m.w)*smoothstep(1.,8.,m.x-m.y);
        float cushion=(1.-smoothstep(.2,3.8,proximity))*limits*(1.-lowRoll);
        vec3 returnEnamel=vec3(.115,.052,.044)*(.74+.26*pairedLight);
        outgoingLight+=max(vec3(0.),returnEnamel-outgoingLight*.36)*cushion*exposedRim*.34;
        vec3 lipReturn=diffuseColor.rgb*vec3(.138,.07,.084);
        outgoingLight+=max(vec3(.0),lipReturn-outgoingLight*.34)*nearRoll*pressed*limits;
        // Light returned from the chin into the downward-facing lip roll.
        // Tied to the live lower margin so it follows mandibular travel.
        float below=m.y-vMouth.y;
        float roll=smoothstep(5.2,10.,below)*(1.-smoothstep(13.,20.,below));
        float skin=(1.-smoothstep(6.,21.,abs(vMouth.x)))*smoothstep(-14.,-4.,vMouth.z-m.z);
        vec3 returnLight=vec3(.256,.226,.216)*diffuseColor.rgb;
        outgoingLight+=max(vec3(0.),returnLight-outgoingLight*.63)*roll*skin*limits;
        // Wrap the moist seam into one recess. Let the shadow follow
        // the base of the lower lip even when it turns behind the cheek.
        float narrowRoll=(1.-smoothstep(.1,2.34,lip.y))*turn;
        float tissue=turn*wet*(.68+.32*lowRoll);
        outgoingLight*=vec3(1.)-vec3(.11,.29,.26)*tissue;
        outgoingLight+=vec3(.054,.012,.012)*narrowRoll*(1.-smoothstep(.08,.38,outgoingLight.r));
        // The narrow contact already contains shadow in the surface map.
        // Restore scattered light according to the observed contrast between
        // closed lips. Lose it as soon as the corresponding section opens.
        float u=abs(vMouth.x)/max(.1,sealContrast.z);
        float flank=smoothstep(.22,.62,u);
        float transmission=1.-mix(sealContrast.x,sealContrast.y,flank);
        // Convert the measured display ratio to a linear contribution,
        // accounting for the dark diffuse return already present.
        float gain=clamp((transmission*transmission-mix(.042,.073,flank))/.15,0.,1.56);
        float sealed=(1.-smoothstep(.21,1.81,m.x-m.y))*(1.-smoothstep(.38,2.24,proximity));
        float path=smoothstep(-6.,-2.,vMouth.z-m.z)*(1.-smoothstep(2.1,5.3,vMouth.z-m.z));
        float facing=clamp(dot(tissueNormal,directionalLights[0].direction),-.65,1.);
        float scatter=gain*sealed*path*limits*(.88+.34*facing)*(1.-smoothstep(.67,1.,u)*.63);
        outgoingLight+=max(vec3(0.),vec3(.07,.022,.024)-.35*outgoingLight)*scatter;
      }
  `:`
      vec4 m=margins();
      float width=max(.0,m.x-m.y);
      float depth=max(.0,m.z-vMouth.z);
      float d=min(m.x-vMouth.y,vMouth.y-m.y);
      float contact=smoothstep(-1.3,1.82+depth*.069,d);
      float opening=smoothstep(.35,6.8,width);
      float side=smoothstep(12.,31.,abs(vMouth.x));
      float throat=smoothstep(32.,74.,-vMouth.z);
      // Trace a soft key ray towards the moving lip section. The further
      // back a crown sits, the less of the panel can illuminate it. Use
      // before-skinning coordinates so the effect survives head turns.
      vec3 lamp=normalize(mouthKey);
      float travel=depth/max(.32,lamp.z);
      float xHit=vMouth.x+lamp.x*travel;
      vec4 gate=crossSection(xHit);
      float yHit=vMouth.y+lamp.y*travel;
      float clearance=min(gate.x-yHit,yHit-gate.y);
      float radius=1.3+.315*travel;
      float direct=smoothstep(-radius*1.6,radius*.81,clearance);
      direct*=smoothstep(-.13,.37,lamp.z)*(1.-smoothstep(27.,35.,abs(xHit)));
      float illum=(.44+.56*contact)*(.38+.62*opening);
      // A low-frequency interreflection path between the cheek, wet
      // occlusal tables and lip. Scale by key and opening, then lose the
      // return towards the pharynx and with large jaw separation.
      vec4 vent=crossSection(0.);
      float biteLight=1.-smoothstep(4.6,13.,vent.w-vent.y);
      float support=biteLight*smoothstep(3.,10.,vent.x-vent.y);
      float flux0=dot(directionalLights[0].color,vec3(.11,.12,.028));
      float sideLight=(.57+.43*smoothstep(-.4,.91,lamp.z))*min(1.2,flux0);
      float adjacent=smoothstep(9.,19.,abs(vMouth.x))*(1.-smoothstep(46.,89.,-vMouth.z));
      vec3 indirect=vec3(.047,.014,.011)*adjacent*support*sideLight;
      `+(r||i?`
      // The exporter flips V. Both enamel and gingiva use the first
      // half of the exported texture for the immobile upper arch. Jaw
      // motion and overbite make the world-space height ambiguous.
      float upper=1.-step(.5,vMapUv.y);
      float toothShade=.65+.35*smoothstep(-.4,2.9,m.x-vMouth.y);
      float lowerOcclusion=smoothstep(.02,1.82,m.w-vMouth.y);
      float prox=mix(.59+.41*lowerOcclusion,toothShade,upper);
      float falloff=mix(1.,.51,side*side);
      outgoingLight*=vec3(1.05,1.,1.)*(.115+.885*illum*prox)*falloff;
      outgoingLight*=mix(.58+.42*direct,.46+.54*direct,side);
      outgoingLight+=diffuseColor.rgb*vec3(.102,.039,.023)*(.95-contact*.8);
      float openBite=smoothstep(2.9,10.5,m.w-m.y);
      float attenuation=mix(enamelLight.x,mix(enamelLight.y,enamelLight.w,.7),openBite);
      float shadow=clamp(pow(attenuation/.87,2.18),.232,1.22);
      float molarFalloff=1.-.62*smoothstep(9.,21.,abs(vMouth.x))*(1.-.53*openBite);
      vec3 lowerTint=mix(vec3(1.09,.93,.96),vec3(1.015,.989,.98),openBite);
      // When the upper lip hangs low it screens even the central enamel.
      // Compare exposed cutting edge height with the open-jaw photograph.
      vec4 front=crossSection(0.);
      float exposed=smoothstep(4.,8.,front.x-front.w);
      float revealed=max(0.,front.x-front.w);
      float hold=1.-smoothstep(2.45,7.,revealed);
      float tight=1.-smoothstep(1.05,4.,revealed);
      float film=mix(pow(enamelLight.z,2.38),1.,exposed);
      vec3 tint=mix(lowerTint*shadow*molarFalloff*mix(.58,1.08,openBite),vec3(1.,.992,.985)*film,upper);
      outgoingLight*=tint;
      // Preserve the softness of the lip shadow over the incisors.
      float squeezed=1.-smoothstep(3.,7.,front.w-front.y);
      float bounceLower=mix(.19,.56,1.-smoothstep(.59,.78,enamelLight.x));
      outgoingLight*=mix(1.+bounceLower*(1.-smoothstep(5.,9.,front.w-front.y)),1.-.34*tight,upper);
      outgoingLight*=1.+upper*hold*squeezed*.63;
      outgoingLight*=1.-upper*hold*(1.-squeezed)*.22;
      float behind=smoothstep(2.4,4.7,revealed)*(1.-smoothstep(5.4,7.8,revealed));
      float openShadow=smoothstep(6.5,12.,front.w-front.y);
      outgoingLight*=1.-.142*upper*behind*openShadow;
      outgoingLight*=mix(1.-hold*.78*smoothstep(7.,18.,abs(vMouth.x)),1.,upper);
      ${r?`
      // A thin layer of enamel transmits diffuse light around the incisal
      // bevel and returns warm light at proximal contacts. Keep this term
      // independent of the specular lobe and fade it under the lips.
      float angle=1.-clamp(normal.z,0.,1.);
      float join=1.-smoothstep(.15,.83,vColor.g);
      float transmission=(.018+.12*join+.115*angle)*(.7+.30*direct);
      float anterior=1.-smoothstep(12.,27.,abs(vMouth.x));
      vec3 warmth=mix(vec3(1.,.64,.52),vec3(1.,.89,.81),upper);
      outgoingLight+=warmth*transmission*illum*anterior*aperture*tint;
      // In an open jaw the biting table sees less of the key than
      // the exposed enamel. Keep a warm return from adjacent tissue and
      // lose intensity towards the back of the dental arcade.
      float posterior=smoothstep(12.,21.,abs(vMouth.x))*smoothstep(-2.,27.,depth);
      float seated=(1.-upper)*openBite*posterior;
      vec3 tissueBounce=vec3(.029,.008,.004)*diffuseColor.rgb;
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.47,.42)+tissueBounce,seated);
      // Enamel is cooler at a thin incisal edge than on the body.
      // Increased light path through dentin warms the lateral crowns.
      float dentin=smoothstep(8.,20.,abs(vMouth.x));
      float shadeEdge=smoothstep(.7,3.8,vMouth.y-m.w);
      float shoulder=dentin*upper*(.55+.45*shadeEdge);
      outgoingLight*=mix(vec3(1.),vec3(.95,.854,.79),shoulder);
      float deepShade=1.-smoothstep(.012,.096,outgoingLight.r);
      outgoingLight+=indirect*deepShade*(.54+.46*smoothstep(-.34,.74,normal.z));
      // Optical path is shortest near the cutting edge. Retain the
      // artist's captured ridges, but let the film pick up a fine, cool
      // reflection before the exposed dentin rolls into the gingiva.
      float level=fract(vMapUv.y*4.);
      float cervical=1.-smoothstep(.046,.65,level);
      float worn=smoothstep(.74,.984,level);
      float rolloff=smoothstep(.78,.952,level)*(1.-smoothstep(.952,.993,level));
      float atlas=fract(vMapUv.x*8.);
      float proximal=smoothstep(.24,.49,abs(atlas-.5));
      float mouthShade=1.-smoothstep(.0,4.2,m.x-vMouth.y);
      float spread=smoothstep(8.,18.,abs(vMouth.x))*(1.-smoothstep(21.,26.,abs(vMouth.x)));
      float volume=.67+.33*upper;
      outgoingLight*=vec3(1.)-volume*(vec3(.081,.154,.211)*cervical+vec3(.209,.169,.103)*worn);
      outgoingLight*=1.-volume*(.071*proximal+.136*spread*(.26+.74*biteLight));
      outgoingLight*=1.-.185*upper*mouthShade;
      float paired=smoothstep(4.5,8.,vent.x-vent.w)*biteLight;
      outgoingLight*=1.-paired*mix(.204,.074,upper);
      // Diffused light reaches the near cusp in an open smile. Limit
      // the return to actual enamel and keep its last contact in shadow.
      float rearRim=smoothstep(18.,24.,abs(vMouth.x))*(1.-smoothstep(24.,32.,-vMouth.z));
      float cusp=smoothstep(.04,.19,vColor.g)*(1.-smoothstep(.26,.64,vColor.g));
      float litCusp=cusp*rearRim*upper*(.24+.76*aperture)*sideLight;
      outgoingLight+=vec3(.049,.031,.023)*litCusp;
      outgoingLight+=vec3(.069,.08,.094)*rolloff*prox*aperture*direct*upper*(1.-.86*side);
      // In an open jaw the lower occlusal planes reflect the upper lip
      // and the sky above the teeth. A transverse fissure separates the
      // two rounded cusps. Use each tooth's own UV island for the contact
      // and the live surface normal for the light on the biting plane.
      float rearTooth=smoothstep(2.16,4.35,vMapUv.x*8.);
      float exposedRow=(1.-upper)*rearTooth*smoothstep(4.,12.,vent.w-vent.y);
      vec3 localN=cross(dFdx(vMouth),dFdy(vMouth));
      localN*=inversesqrt(max(1.e-16,dot(localN,localN)));
      float facet=smoothstep(.04,.95,localN.y);
      float furrow=exp(-pow(abs(atlas-.5)*17.,2.))*smoothstep(4.,5.3,vMapUv.x*8.);
      float tooth=smoothstep(.48,.86,level)*(1.-.84*proximal)*(1.-.47*furrow);
      float relief=(.36+.64*facet)*tooth;
      float cover=smoothstep(-48.,-15.,vMouth.z);
      float returnKey=sideLight*(.73+.27*direct)*(.61+.39*cover);
      float ridge=exposedRow*returnKey*(.23+.77*illum)*aperture;
      // The gingival reflection warms the turning cusp. Keep the rear
      // occlusal planes in progressively deeper shadow instead of lighting
      // successive molars equally.
      float pathLight=.24+.76*smoothstep(-46.,-22.,vMouth.z);
      float rimLight=smoothstep(.43,.88,localN.y)*smoothstep(-.15,.88,localN.z);
      vec3 enamelHaze=vec3(.246,.161,.122)*pathLight*(.096+relief*relief+.438*rimLight);
      outgoingLight*=1.-exposedRow*(.087+.28*proximal+.23*furrow+.19*(1.-pathLight));
      outgoingLight+=ridge*enamelHaze;
      // The bright edge of the softbox stays narrow on wet enamel. A
      // secondary reflection follows the sky on the posterior ridges.
      vec3 highWindow=normalize(directionalLights[0].direction+vec3(-.06,.87,-.59));
      float flash=pow(max(0.,dot(R,highWindow)),67.);
      vec3 windowDelta=R-normalize(directionalLights[0].direction+vec3(.0,-.28,.236));
      float wetRim=exp(-dot(windowDelta*vec3(597.,29.,84.),windowDelta));
      float glaze=wetRim*illum*sideLight*aperture*(.33+.67*direct);
      outgoingLight+=vec3(.86,.91,1.)*(glaze*.69+1.86*flash*ridge*pathLight)*(.97-.52*proximal);
      // The medial face of a molar looks into the tongue and receives
      // almost no skylight. Retain the rounded enamel on the cheek side.
      float distal=smoothstep(4.35,6.58,vMapUv.x*8.);
      float buccal=smoothstep(-.57,.58,localN.x*sign(vMouth.x));
      float towardRoof=smoothstep(.04,.79,localN.y);
      float tipFace=smoothstep(.755,.968,level);
      float nearCusp=tipFace*(.43+.57*buccal)*(.33+.67*towardRoof);
      float pocketShade=distal*(1.-.49*nearCusp)*smoothstep(21.,41.,depth);
      outgoingLight*=vec3(1.)-vec3(.864,.918,.923)*exposedRow*pocketShade;
      float enamelArc=exposedRow*nearCusp*(1.-.9*distal);
      outgoingLight+=vec3(.164,.118,.089)*enamelArc*sideLight*illum*aperture;
      float faint=1.-smoothstep(2.,6.,m.x-m.w);
      outgoingLight*=1.-upper*faint*.49*smoothstep(6.5,17.,abs(vMouth.x));
      // The outside face of the lower incisors sits close to the moving
      // inner lip. Its return is redder than the upper frontal reflection.
      // Fitted captures already sample the cheek return at several gaps.
      // A single open-mouth observation needs the extra attenuation.
      float lowShade=pairedLight*(1.-upper)*openBite*(1.-smoothstep(8.,20.,abs(vMouth.x)));
      outgoingLight*=vec3(1.)-vec3(.087,.174,.091)*lowShade;
      // Return some transmitted light at the proximal shoulder, where
      // adjacent crowns screen the panel. Keep cutting edges translucent.
      float wall=upper*proximal*(1.-.67*worn)*illum*sideLight;
      outgoingLight+=vec3(.115,.073,.052)*wall*(1.-smoothstep(.15,.55,outgoingLight.r));
      // The cervical shoulder sits under soft tissue. Match the return
      // of the lip with a gradual transition into the cooler enamel.
      float margin=upper*(1.-smoothstep(.085,.43,level-.136*proximal))*aperture;
      float folded=1.-smoothstep(.25,3.8,m.x-vMouth.y);
      float returnStrength=margin*(.53+.47*folded);
      outgoingLight*=vec3(1.)-vec3(.19,.42,.49)*returnStrength;
      outgoingLight+=vec3(.076,.031,.023)*margin*prox*(1.-.78*side);
      // A soft cheek shadow follows the turning arch. Retain the local
      // normal response so adjoining posterior crowns remain distinct.
      float cheekWall=upper*smoothstep(15.,26.,abs(vMouth.x))*(1.-smoothstep(28.,49.,depth));
      float reflected=.46+.54*max(0.,dot(normal,normalize(vViewPosition)));
      outgoingLight*=mix(1.,reflected*(.86+.14*contact),cheekWall);
      outgoingLight+=vec3(.054,.039,.028)*cheekWall*illum*glaze;
      // Scattered light within the cap softens the transition into the
      // root. It is strongest behind the rim of a visibly open smile.
      float softBody=pairedLight*upper*exposed*aperture*(1.-smoothstep(18.,27.,abs(vMouth.x)));
      float softer=(1.-.56*worn)*(.54+.46*cervical)*(.52+.48*illum);
      outgoingLight+=diffuseColor.rgb*vec3(.24,.238,.214)*softBody*softer;
      float lateral=1.-upper;
      float lid=lateral*smoothstep(5.,14.,abs(vMouth.x))*openBite;
      outgoingLight*=vec3(1.)-vec3(.152,.224,.162)*lid;
      // Use the rounded buccal shoulder to catch a broad reflection.
      // Lose the narrow, hot crest farther down the arcade.
      float cheekTip=exposedRow*smoothstep(13.,20.,abs(vMouth.x));
      float smoothCusp=(.51+.49*reflected)*(1.-.54*distal);
      float hot=smoothstep(.04,.32,outgoingLight.r);
      outgoingLight*=1.-.29*cheekTip*hot;
      outgoingLight+=vec3(.067,.041,.039)*smoothCusp*cheekTip*sideLight*(1.-hot);
      `:``}
      ${i?`
      float curve=1.-smoothstep(12.,23.,abs(vMouth.x));
      // A tooth root screens the attached gum, but the buccal surface
      // facing the cheek receives diffuse return through the commissure.
      float back=mix(.76,1.,curve)*smoothstep(-3.3,1.22,m.x-vMouth.y);
      float gumLight=mix(.25,1.19,back)*mix(.62,.67,openBite);
      // Attenuate exposed gingiva at the central cervical line. At the
      // cheek the softer bounce still comes from the adjacent enamel.
      outgoingLight*=vec3(2.28,3.36,3.39)*gumLight*(1.-.312*curve);
      float cheek=(1.-curve)*smoothstep(-49.,-24.,vMouth.z);
      float warm=cheek*(.48+.52*opening)*(.42+.58*contact)*(.88+.12*direct);
      outgoingLight+=diffuseColor.rgb*vec3(.58,.42,.4)*warm*(1.-smoothstep(.02,.16,outgoingLight.r));
      float ridge=1.-smoothstep(.082,.21,1.-fract(vMapUv.y*2.));
      float capLight=upper*ridge*illum*prox*aperture;
      outgoingLight+=diffuseColor.rgb*vec3(.223,.144,.139)*capLight;`:``}
      `:n===`Tongue`?`
      float cover=smoothstep(-1.2,1.8+depth*.126,m.w-vMouth.y);
      float center=1.-smoothstep(5.,17.,abs(vMouth.x));
      float roll=smoothstep(-54.,-24.,vMouth.z);
      float wrap=1.-smoothstep(11.5,19.,abs(vMouth.x));
      float shoulder=mix(wrap,.94,smoothstep(.52,.79,vMapUv.y));
      float shadow=(.24+.76*cover)*(.94+.06*center)*(.35+.65*roll)*(.51+.49*shoulder);
      float floorShade=smoothstep(-1.3,9.,vMouth.y-m.y);
      float tip=1.-smoothstep(20.,36.,-vMouth.z);
      float glint=1.-smoothstep(.15,2.1,d);
      float lift=1.-.39*floorShade-.112*tip*floorShade;
      outgoingLight*=mix(vec3(.082,.036,.034),vec3(1.08,1.11,1.19),shadow*illum*lift);
      float reveal=smoothstep(2.8,8.2,crossSection(0.).x-crossSection(0.).w);
      float local=mix(tongueLight.y,tongueLight.x,reveal);
      float shade=clamp(pow(local/.438,2.15),.30,1.24);
      outgoingLight*=mix(.67,1.,1.-center)*shade*(.58+.59*direct);
      // The dorsum rolls away before reaching the soft palate. Relate
      // the loss of light to the forward edge, including the lateral roll.
      float rear=1.-smoothstep(.43,.664,vMapUv.y);
      float sidewall=smoothstep(8.,18.5,abs(vMouth.x));
      float plane=smoothstep(.08,.47,normal.z);
      float body=(1.-.79*rear)*(1.-.47*sidewall)*(.51+.49*plane);
      outgoingLight*=vec3(.99,1.,1.)*body;
      // Soft interreflection from the floor and inner lip over the wet
      // blade. Recover a red bounce in the key shadow while retaining
      // occlusion at the tongue root and motion in the specular return.
      vec4 front=crossSection(0.);
      float openness=smoothstep(1.0,9.,front.w-front.y);
      float diffused=(.35+.65*illum)*(.55+.45*openness);
      float tissue=(.58+.42*body)*(.64+.36*shoulder)*(.51+.49*roll);
      float flux=dot(directionalLights[0].color,vec3(.11,.12,.028));
      float backLight=mix(.59,1.,smoothstep(-.4,.91,lamp.z));
      float energy=max(.28,flux)*backLight*(.52+.48*aperture);
      float softGain=clamp(mix(tongueLight.y,tongueLight.x,reveal)/.39,.68,1.24);
      softGain*=mix(.94,1.49,smoothstep(.35,.425,tongueLight.x));
      float litTip=smoothstep(.04,.65,vMapUv.y);
      float screened=smoothstep(.9,4.35,front.x-front.w);
      softGain*=mix(.53,1.22,screened);
      // Measure from the dorsal midline in local millimetres. Occlusion
      // follows the blade as it rolls forward, with the tip unshaded.
      float lx=vMouth.x-dorsalLine.x+.35*sin(vMapUv.y*11.);
      float radial=lx/max(.65,dorsalLine.y);
      float sulcus=exp(-radial*radial);
      float slope=1.-smoothstep(.59,.87,vMapUv.y);
      float raphe=1.-.18*sulcus;
      float height=clamp((vMouth.y-front.y)/max(1.,front.w-front.y),0.,1.);
      float gradient=(1.-.89*smoothstep(.44,1.,height))*(.59+.41*wrap);
      float layerLight=(.31+.84*litTip)*gradient*(.48+.52*cover);
      outgoingLight*=mix(.53,1.,gradient)*mix(.33,1.,screened);
      vec3 subsurface=vec3(.175,.051,.046)*diffused*tissue*energy*softGain*layerLight*raphe;
      float shadeMix=1.-.98*smoothstep(.018,.19,outgoingLight.r);
      outgoingLight+=subsurface*shadeMix*clamp(1.+.95*deltaPigment,.69,1.28);
      vec3 lens=normalize(lamp+vec3(0.,.21,.36));
      float sideCentre=vMouth.x-lens.x*11.;
      float flash=exp(-sideCentre*sideCentre*.038)*smoothstep(.38,.82,vMapUv.y);
      float halo=exp(-sideCentre*sideCentre*.009);
      float shine=(.13+1.74*flash+.12*halo)*smoothstep(.44,.8,vMapUv.y);
      outgoingLight+=vec3(1.,.893,.86)*drop*shine*energy*layerLight*raphe*illum*mix(.51,1.43,flash)*mix(.29,1.,screened);
      outgoingLight+=vec3(.009,.0026,.0023)*illum*(1.-glint);
      float line=sulcus*mix(.08,1.,smoothstep(.4,.83,height))*mix(.27,1.,slope);
      float arch=(abs(lx)-4.5)/3.35;
      float crest=exp(-arch*arch);
      float channel=clamp(.17+1.73*dorsalLine.z,.23,.71);
      outgoingLight*=vec3(.95+.036*crest)*(1.-.58*channel*line);
      outgoingLight+=vec3(.013,.0057,.0062)*crest*energy*diffused*smoothstep(.22,.58,height);
      // A low wet shelf of tissue follows the side of the tongue. The
      // brighter band is limited to the lateral roll in a wide-open mouth.
      float breadth=smoothstep(9.,17.,abs(vMouth.x))*(1.-smoothstep(20.,27.,abs(vMouth.x)));
      float lateralLight=breadth*smoothstep(3.,11.,front.w-front.y)*sideLight*aperture;
      float nearBlade=smoothstep(-50.,-22.,vMouth.z);
      vec3 sideTissue=mix(vec3(.073,.017,.016),vec3(.214,.073,.064),nearBlade);
      float curl=(.52+.48*gradient)*(.67+.33*plane);
      float textureGain=clamp(1.+1.73*deltaPigment,.42,1.65);
      outgoingLight+=sideTissue*lateralLight*(.48+.52*illum)*curl*textureGain;
      outgoingLight+=vec3(.162,.091,.094)*drop*lateralLight*curl;
      // Wet film on the lateral roll responds to the current source
      // and the small features of the tongue's own normal map.
      float rimFilm=pow(max(0.,dot(R,lens)),30.);
      float beads=clamp(.19+drop*2.35,.17,1.85);
      outgoingLight+=vec3(.4,.26,.23)*rimFilm*beads*curl*lateralLight;
      // The turned side of the blade returns into the recess under the
      // occlusal plane. The front rim remains illuminated.
      float rolloff=smoothstep(10.2,16.3,abs(vMouth.x))*(.47+.53*smoothstep(.03,.38,height));
      rolloff*=smoothstep(2.,11.,front.w-front.y)*(1.-smoothstep(-15.,-4.,vMouth.z));
      // Only a pair of luminance ratios comes from the photo. The
      // raised upper lip selects the open smile response. Follow the
      // key as it moves from one side of the blade to the other.
      vec2 falloff=mix(tongueShade.zw,tongueShade.xy,smoothstep(5.1,8.27,front.x-front.w));
      float hand=smoothstep(-.63,.63,sign(vMouth.x)*lamp.x);
      float slopeGain=mix(falloff.x,falloff.y,hand);
      float bodyLight=exp(-pow(abs(abs(vMouth.x)-8.8)*.21,2.));
      float relief=smoothstep(.15,.43,local)*bodyLight*hand;
      outgoingLight*=1.+.35*relief;
      float medium=smoothstep(.31,.41,local);
      float coreGain=mix(.872,1.,medium);
      outgoingLight*=mix(1.,coreGain,center*openness*screened);
      outgoingLight+=vec3(.033,.014,.013)*energy*gradient*(1.-sidewall)*screened*openness*layerLight*medium;
      float curve=mix(1.,slopeGain,rolloff);
      outgoingLight*=mix(1.,curve*curve,.878)+.027*rolloff;
      // The upper arch limits how much of the panel a raised tongue can
      // see. Use the same light radius as the soft lip shadow. A deep
      // point just behind the incisors gets less sky than the free tip.
      float reach=max(1.,-vMouth.z);
      float skyWindow=smoothstep(-1.3,1.3+.315*reach,min(m.w,m.x)-vMouth.y);
      float liftedFold=activeLining*openness;
      float within=1.-.42*sidewall;
      vec3 exposedBlade=mix(vec3(.115,.073,.067),vec3(1.),skyWindow*within);
      outgoingLight*=mix(vec3(1.),exposedBlade,liftedFold);
      outgoingLight+=vec3(.008,.002,.0016)*energy*(1.-skyWindow)*liftedFold;
      `:`
      float scattering=(.26+.74*contact)*(.22+.78*opening)*(.98-.41*throat);
      // The buccal lining and floor return a small amount of red light
      // between the teeth. Fall off close to the posterior wall.
      float floorShade=smoothstep(-38.,-17.,vMouth.z);
      float pocket=1.-smoothstep(16.,29.,abs(vMouth.x));
      vec3 bounce=vec3(.066,.015,.013)*(.35+.65*floorShade)*(.35+.65*pocket);
      outgoingLight=(outgoingLight*vec3(1.04,.91,.94)+bounce)*scattering;
      float reflected=opening*smoothstep(-1.6,6.,d)*pocket;
      outgoingLight+=vec3(.025,.0031,.0032)*reflected;
      // Light reflected by the lip is rapidly lost behind the tongue.
      // Depth is measured from the moving lip section in model mm.
      float rear=smoothstep(36.,84.,depth);
      outgoingLight*=mix(1.,.179,rear);
      outgoingLight+=indirect*(.65+.35*pocket);
      float canal=smoothstep(11.,18.,abs(vMouth.x))*(1.-smoothstep(20.,29.,abs(vMouth.x)));
      float flank=canal*smoothstep(4.,12.,vent.w-vent.y)*opening*sideLight;
      float vertical=smoothstep(-1.,8.,vent.w-vMouth.y);
      float angle=smoothstep(11.,23.,abs(vMouth.x));
      outgoingLight+=vec3(.034,.009,.008)*flank*aperture*(.39+.61*contact)*(.19+.81*vertical);
      outgoingLight+=vec3(.055,.014,.013)*sideLight*angle*contact*opening*aperture*(1.-.78*rear);
      // Reflect the key in the damp inner lining in front of the molars.
      float film=pow(max(0.,dot(normal,normalize(lamp+normalize(vViewPosition)))),8.);
      outgoingLight+=vec3(.041,.032,.029)*film*angle*opening*sideLight*(1.-rear)*aperture;
      `);n===`Skin`&&(e.fragmentShader=e.fragmentShader.replace(`vec3 outgoingLight = totalDiffuse`,`
      if(abs(vMouth.x)<38.&&abs(vMouth.y)<36.&&vMouth.z>-34.){
        vec4 wet=margins();
        float edge=min(abs(wet.x-vMouth.y),abs(wet.y-vMouth.y));
        float corner=smoothstep(8.,18.,abs(vMouth.x))*(1.-smoothstep(27.,38.,abs(vMouth.x)));
        float inner=1.-smoothstep(.15,4.8,edge);
        float contact=1.-smoothstep(.3,4.,wet.x-wet.y);
        float wetShadow=(.11+.89*corner)*inner*(.69+.31*contact);
        vec3 arc=rollDistance(vMouth);
        float proximity=1.-smoothstep(.2,3.5,min(arc.x,arc.y));
        wetShadow=mix(wetShadow,.60*proximity,1.-smoothstep(4.,13.,arc.z));
        foldAO*=1.-.79*wetShadow;
      }
      vec3 outgoingLight = totalDiffuse`));let s=n===`Skin`?``:`
      // The commissure screens the posterior teeth and attached gum.
      // Measure the angular width of the moving lip section from each
      // surface. A residual warm bounce remains at the corner of the mouth.
      float path=max(.0,-vMouth.z-vent.z*.22);
      float sideDepth=smoothstep(14.,25.,abs(vMouth.x));
      float rearArc=smoothstep(12.,32.,path);
      float narrow=1.-smoothstep(.068,.58,width/max(1.,path));
      float cheekCover=sideDepth*rearArc*(.29+.71*narrow);
      // Occluded enamel still receives shallow internal scatter from
      // the adjacent crown. The wet lining is much more absorptive.
      float absorb=${r?`mix(.19,.727,max(smoothstep(.16,.56,vColor.g),smoothstep(23.9,31.8,path)))*(.66+.34*biteLight)`:i?`.721`:`.528`};
      float transmitted=1.-absorb*cheekCover;
      outgoingLight*=mix(vec3(1.),vec3(1.,.92,.887),cheekCover)*transmitted;
      // Warm diffuse interreflection between cheek and teeth at the sides.
      // Scale with the projected aperture, dropping to zero in a seal.
      float windowArea=smoothstep(.22,8.,vent.x-vent.y)*smoothstep(.12,3.8,width);
      float bouncePath=windowArea*sideLight*sideDepth*(1.-.89*smoothstep(34.,68.,depth));
      float liftRim=1.-smoothstep(.033,.23,outgoingLight.r);
      outgoingLight+=vec3(.058,.017,.013)*bouncePath*liftRim;
      vec3 arc=rollDistance(vMouth);
      float proximity=1.-smoothstep(.75,7.,min(arc.x,arc.y));
      vec3 anchor=lipTurn[vMouth.x<0.?0:5];
      float behindLip=smoothstep(-5.,7.,anchor.z-vMouth.z);
      float returnWall=1.-smoothstep(5.,16.,arc.z);
      float recess=returnWall*(.32+.51*proximity+.17*behindLip);
      ${r||i?`
        // The narrow rear opening admits less sky than the front
        // despite a nearby point at the same transverse coordinate.
        float inset=behindLip*smoothstep(14.,21.,abs(vMouth.x))*(1.-smoothstep(8.,22.,arc.z));
        float block=max(recess,.54*inset);
        float wallDistance=1.-smoothstep(.9,4.7,min(arc.x,arc.y));
        float keyReturn=block*(.13+.41*wallDistance);
        outgoingLight*=vec3(1.)-vec3(.48,.69,.74)*keyReturn;
        outgoingLight+=vec3(.043,.021,.014)*block*windowArea*(1.-smoothstep(.035,.18,outgoingLight.r));
        float frontShadow=1.-smoothstep(.24,2.38,m.x-vMouth.y);
        float lit=smoothstep(.64,.8,enamelLight.z);
        ${r?`
          // A warm shoulder and a soft, rounded highlight on the
          // biting edge keep the last lit crown legible in the return.
          float distalLight=1.-smoothstep(24.,38.,-vMouth.z);
          float glintStrength=upper*sideLight*illum*aperture*distalLight;
          float catchLight=smoothstep(.23,.82,dot(normal,normalize(vViewPosition)));
          float crest=pow(catchLight,4.)*smoothstep(.10,.51,level);
          outgoingLight+=vec3(.06,.046,.039)*glintStrength*crest*side;
          // A wet gum line shadows the narrow upper shoulder and
          // scatters the key onto the exposed body of the crown.
          float neck=upper*cervical*frontShadow;
          outgoingLight*=vec3(1.)-vec3(.08,.15,.16)*neck;
          outgoingLight+=diffuseColor.rgb*vec3(.089,.078,.073)*glintStrength*lit;
          outgoingLight*=vec3(1.)-vec3(.12,.19,.16)*lowShade*smoothstep(4.,8.,abs(vMouth.x));
        `:`
          float edgeWarmth=side*upper*illum*aperture*(1.-smoothstep(19.,34.,-vMouth.z));
          outgoingLight+=diffuseColor.rgb*vec3(.154,.116,.111)*edgeWarmth;
          outgoingLight*=vec3(1.)-vec3(.08,.18,.16)*frontShadow;
          float canine=smoothstep(5.,12.,abs(vMouth.x))*(1.-smoothstep(15.,26.,abs(vMouth.x)));
          float key=clamp(1.64*sideLight,.2,1.3);
          float cervicalLight=pow(max(.0,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),26.)*key;
          outgoingLight*=vec3(1.)-vec3(.258,.372,.345)*canine*upper;
          // Keep the soft contact and interreflection sensitive to the
          // measured gum pigmentation, including in the shade of the lip.
          float dyed=1.-smoothstep(.049,.178,diffuseColor.g/max(.006,vColor.g));
          float upperBand=(1.-smoothstep(12.,23.,abs(vMouth.x)))*upper;
          outgoingLight*=vec3(1.)-vec3(.414,.449,.467)*dyed*upperBand;
          outgoingLight+=vec3(.175,.137,.13)*cervicalLight*capLight*sideLight;
        `}
      `:`
        outgoingLight+=vec3(.053,.014,.015)*recess*opening*sideLight;
      `}
      // Crowns at the same transverse position can be on opposite
      // sides of the lip return. Trace the wet corner in head space.
      float beyond=vMouth.z-anchor.z;
      float distalEdge=smoothstep(12.,20.,abs(vMouth.x))*(1.-smoothstep(8.,18.,arc.z));
      float deepTurn=distalEdge*(1.-smoothstep(-1.1,3.5,beyond))*(1.-.24*support);
      float incident=dot(outgoingLight,vec3(.23,.66,.11));
      outgoingLight*=vec3(1.)-vec3(.58,.68,.69)*deepTurn*smoothstep(.014,.054,incident);
      vec3 farBounce=vec3(.031,.012,.009)*min(aperture,1.)*sideLight;
      outgoingLight+=max(vec3(0.),farBounce-.43*outgoingLight)*deepTurn;
      ${r?`
        float streak=smoothstep(.12,.72,level)*pow(max(0.,dot(normal,normalize(lamp+normalize(vViewPosition)))),18.);
        float window=exposedRow*smoothstep(17.,30.,depth)*(1.-smoothstep(28.,49.,depth));
        float cap=smoothstep(.49,.85,level)*(.39+.61*reflected);
        outgoingLight*=1.-window*(.42+.4*proximal-.44*cap);
        outgoingLight+=vec3(.25,.22,.21)*window*streak*sideLight*illum*aperture;
        float rimLit=distalEdge*smoothstep(.25,4.5,beyond)*(1.-smoothstep(6.,10.,beyond));
        outgoingLight+=vec3(.102,.079,.063)*rimLit*sideLight*(.3+.7*illum)*upper*(.3+.7*biteLight);
      `:``}
      ${n===`Mouth`?`
      // The soft tissue under the lip faces into the oral cavity. Most
      // direct light is intercepted by the wet margin or the teeth.
      float wallGap=min(arc.x,arc.y);
      float sideWall=smoothstep(6.,14.,abs(vMouth.x))*(1.-smoothstep(19.,33.,arc.z));
      float grazing=smoothstep(.15,.83,abs(lamp.x));
      float along=smoothstep(.0,7.,wallGap);
      // The short wall behind a stretched corner sits in the light
      // scattered from the cheek. Wide soft illumination here, little
      // specular return, and deeper shade below the upper roll.
      float rise=anchor.y-vMouth.y;
      float through=smoothstep(-5.,5.,rise);
      float angular=smoothstep(.15,.83,sign(vMouth.x)*lamp.x);
      float scatter=(.044+.65*angular+.58*grazing)*(.74+.26*through);
      scatter*=.33+.36*along+.46*smoothstep(-2.,8.,beyond);
      float energy=min(1.6,.72+.45*flux0);
      vec3 bounced=diffuseColor.rgb*vec3(1.,1.02,1.05)*scatter*energy;
      bounced+=min(vec3(.16,.064,.053),outgoingLight)*(.043+.094*angular);
      float fade=1.-smoothstep(8.,15.,-beyond);
      outgoingLight=mix(outgoingLight,bounced,sideWall*smoothstep(6.,16.,vent.x-vent.y)*fade);
      float root=sideDepth*smoothstep(20.,51.,depth)*smoothstep(6.,12.,vent.w-vent.y);
      vec3 ambient=vec3(.023,.007,.006)*root*sideLight*(.32+.68*through)*(.43+.57*abs(normal.x));
      outgoingLight+=ambient;
      // In an open smile the molars shelter the fold under the corner.
      // Let the lower lip return light into the exposed part of the fold.
      float crest=clamp(m.w,vent.w,vent.w+3.9);
      float plane=smoothstep(-1.9,5.3,crest-vMouth.y);
      float escape=smoothstep(1.7,13.,beyond+.55*rise);
      float innerTone=.106+.44*plane*escape+.17*plane+.16*escape;
      float diffuseFace=clamp(dot(normal,directionalLights[0].direction),-.36,1.);
      float exposed=.71+.40*diffuseFace;
      float farEnd=1.-smoothstep(8.,20.,arc.z);
      float fold=wideLining*sideWall*farEnd;
      float softness=1.-smoothstep(.15,3.8,arc.y);
      vec3 wallLight=outgoingLight*vec3(1.,.96,.97)*innerTone*exposed;
      wallLight+=vec3(.056,.013,.012)*softness*(.17+.83*plane)*sideLight;
      outgoingLight=mix(outgoingLight,wallLight,fold);
      // In an open vowel the buccal wall is shaded by both dental
      // arches. Light reaches the roll by scattering from the lower lip.
      float mouthSide=activeLining*sideWall*(1.-smoothstep(10.,21.,arc.z));
      float liningScale=.105+.125*smoothstep(-3.,9.,beyond)+.11*angular;
      float liningLevel=.18+.82*smoothstep(-4.,5.,rise);
      vec3 liningGlow=vec3(.012,.0027,.0019)*(.28+.72*liningLevel)*(.31+.69*softness)*(.54+sideLight)*(.6+.8*angular);
      outgoingLight=mix(outgoingLight,outgoingLight*liningScale+liningGlow,mouthSide);
      // The lower roll reflects a little of the same panel onto the
      // lining. Keep the narrow wet crease in contact shadow.
      float belowEdge=smoothstep(-1.6,6.,crest-vMouth.y);
      float scatterInside=(.003+.023*belowEdge)*sideLight*smoothstep(.35,2.1,wallGap);
      outgoingLight+=vec3(1.,.254,.216)*scatterInside*mouthSide*(.64+.36*angular);
      // The opposite cheek can be seen behind the teeth in a turn.
      // It receives very little light, even when its normal faces the key.
      float backWall=smoothstep(29.,55.,-vMouth.z);
      float nearBite=smoothstep(-3.5,5.,vent.w-vMouth.y);
      float spill=.215+.36*nearBite+.062*direct;
      outgoingLight*=mix(1.,spill,backWall);
      outgoingLight+=vec3(.009,.0015,.0011)*backWall*sideLight*opening;
      `:``}
      `;e.fragmentShader=Qo+e.fragmentShader.replace(`#include <opaque_fragment>`,o+s+`
#include <opaque_fragment>`)}function es(e){let t={value:new Float32Array(52)},n={value:!!(e?.Left?.neutral&&e?.Right?.neutral)};function r(r){if(n.value)for(let[n,i]of[[`Left`,0],[`Right`,2]]){let a=e[n],o=e=>r[`__lid_`+e+n]??r[`__lid_`+e]??0,s=Object.entries(a).filter(([e])=>o(e)>0),c=Math.max(0,1-s.reduce((e,[t])=>e+o(t),0)),l=((r[`eyeSquint`+n]||0)-.89*(r[`eyeWide`+n]||0))*c;for(let e=0;e<2;e++)for(let n=0;n<13;n++){let r=a.neutral[e][n],c=r+(e===0?-1.35:1.04)*l;for(let[t,i]of s)c+=(i[e][n]-r)*o(t);t.value[n*4+i+e]=c}}}return r({}),{curves:t,measured:n,update:r}}var ts=`
  varying mat3 globeBasis;
  varying float eyeSide;
`,ns=`
  vec2 units=vec2(33.57143,-31.42857);
  vec2 irisPos=(vMapUv-.5)*units;
  float limbus=length(irisPos);
  vec3 ray=transpose(globeBasis)*(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition));
  vec2 xy=irisPos/8.2;
  vec3 domeN=normalize(vec3(xy,sqrt(max(.002,1.-dot(xy,xy)))));
  vec3 inside=refract(-ray,domeN,.744);
  float mask=1.-smoothstep(irisRadius-.48,irisRadius+.82,limbus);
  // A shallow lens and recessed iris reveal the stroma as the camera orbits.
  float depth=2.74*(1.-smoothstep(1.7,7.85,limbus));
  vec2 pupil=irisPos+depth*inside.xy/max(.43,-inside.z);
  // A finite limbal transition avoids the knife-edge cut of a flat disc
  // at profile. Taper refraction smoothly into the curved sclera.
  float viewSlant=1.-smoothstep(.056,.87,ray.z);
  vec2 bent=irisPos+mix(.69,.46,viewSlant)*(pupil-irisPos);
  vec2 aim=normalize(ray.xy+vec2(.0001));
  float arcView=1.-smoothstep(.025,.69,abs(ray.z));
  float lateral=max(0.,dot(aim,irisPos));
  float rimBend=arcView*.76*smoothstep(1.59,6.41,lateral);
  bent-=(viewSlant*.53*smoothstep(3.,6.5,limbus)+rimBend)*aim;
  float spread=max(mask,viewSlant*(1.-smoothstep(irisRadius+.33+arcView*.72,irisRadius+2.15+arcView*.71,limbus)));
  vec2 sampleUv=mix(vMapUv,.5+bent/units,spread);
  mask=1.-smoothstep(irisRadius-.48,irisRadius+1.,length((sampleUv-.5)*units));
  if(displayMode==1)sampleUv=vMapUv;
  vec4 pigment=texture2D(map,sampleUv);
  diffuseColor*=pigment;
`,rs=`
  uniform vec4 tearCentre;
  vec3 tearReflection(vec2 st,vec3 key,vec3 view,float signX){
    // Registered tear lake in each moving socket. Reflect a broad panel
    // off a curved film with two small changes of slope at the duct.
    vec2 center=mix(tearCentre.xy,tearCentre.zw,step(0.,signX));
    vec3 H=normalize(key+view);
    vec2 loc=st-center;
    loc.x-=.62*H.x*signX;
    loc.y-=.53*(H.y-.2);
    loc.y+=.16*loc.x;
    float w=.142+.38*min(1.,fwidth(loc.y));
    float crest=loc.y+.097*sin(loc.x*5.61+signX*.64)-.139*loc.x*loc.x;
    float arc=exp(-pow(abs(crest/w),2.)-loc.x*loc.x*1.22)*(.22/w);
    vec2 a=loc+vec2(.31,.072),b=loc-vec2(.34,.134);
    a.y+=.64*a.x;
    b.y-=.81*b.x;
    float lobes=exp(-dot(a*a,vec2(34.,89.)))+.86*exp(-dot(b*b,vec2(38.,65.)));
    float facing=smoothstep(.22,.94,H.z);
    return vec3(1.,.945,1.065)*facing*(.84*arc+1.36*lobes);
  }
`,is=`
    vec3 surface=normal;
    vec3 N=normalize(mix(surface,globeBasis*domeN,mask*.73));
    vec3 V=(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition));
    vec3 reflection=reflect(-V,N);
    vec3 L=normalize(directionalLights[0].direction+vec3(.058,.093,.37));
    vec3 secondary=normalize(directionalLights[1].direction);
    vec3 upper=vec3(0.,1.,0.);
    vec3 along=normalize(cross(upper,L));
    vec3 across=cross(L,along);
    vec2 windowPos=vec2(dot(reflection,along),dot(reflection,across));
    // The full extent estimator includes eyelid scatter. Keep the bright
    // emitting area inside it, with a softer skirt at portrait distance.
    float sideLight=dot(globeBasis[0],L);
    float handed=smoothstep(-.19,.19,sideLight)*2.-1.;
    vec2 calibrated=windowPos-panelProfile.xy*vec2(handed,1.)*.212;
    vec2 disc=(calibrated+vec2(.012,.015))*vec2(4.98,5.75)/panelProfile.zw;
    // The soft box has rounded, foreshortened corners in the tear film.
    disc.x+=.24*handed*disc.y+.127*disc.x*disc.y;
    disc.y+=.084*disc.x*disc.x;
    vec2 square=disc*disc;
    float radius=sqrt(length(square))+.024*sin(2.1*disc.y-3.*disc.x)+.012*sin(6.*disc.x);
    float aa=.081+clamp(.66*fwidth(radius),.025,.61);
    float key=(1.-smoothstep(1.-aa,1.+aa,radius))*smoothstep(.62,.95,dot(reflection,L));
    float spark=pow(max(0.,dot(reflection,L)),54.);
    vec3 fill=normalize(secondary+vec3(.10,.14,.67));
    vec2 panel=vec2(dot(reflection,normalize(cross(upper,fill)))*4.38,(reflection.y-fill.y)*5.04);
    panel.y+=.24*panel.x;
    float secondaryRadius=mix(length(panel),max(abs(panel.x),abs(panel.y)),.57);
    float bounce=(1.-smoothstep(.64-aa*.63,1.21+aa*.82,secondaryRadius))*smoothstep(.84,.99,dot(reflection,fill));
    bounce*=.026+.81*smoothstep(.01,.35,irisFill);
    vec3 sky=vec3(.29,.41,.53)*smoothstep(.0,.8,reflection.y);
    // Lid contact shadows stay put when the cornea follows a moving target.
    vec2 offset=eyeSide>0.?eyePose.xy:eyePose.zw;
    vec2 socket=irisPos+offset*sqrt(max(0.,.1796e3-limbus*limbus));
    socket.x*=eyeSide;
    float shut=eyeSide>0.?lids.x:lids.y;
    float squeeze=eyeSide>0.?narrow.x:narrow.y;
    float top=mix(3.54-.038*pow(abs(socket.x+.9),2.),-3.1,shut)-squeeze*1.21;
    float bottom=mix(-4.22+.018*pow(abs(socket.x),2.),-3.1,shut)+squeeze*1.09;
    if(measured){
      float a=clamp(socket.x*.5+6.,.001,11.999);
      vec4 pair=mix(curves[int(a)],curves[int(a)+1],fract(a));
      vec2 m=eyeSide>0.?pair.xy:pair.zw;
      float seam=-3.2+.008*socket.x*socket.x;
      top=mix(m.x,seam,shut);
      bottom=mix(m.y,seam,shut);
    }
    float above=top-socket.y;
    float below=socket.y-bottom;
    float cover=smoothstep(-.14,4.82,above)*smoothstep(-1.35,.96,below);
    float sides=1.-smoothstep(7.5,14.4,abs(socket.x));
    float temporal=smoothstep(4.2,10.36,socket.x);
    float medial=1.-smoothstep(-8.87,-5.7,socket.x);
    float occlusion=(.185+.815*cover)*(.58+.42*sides)*(1.-.29*temporal);
    float inner=1.-smoothstep(-12.15,-7.12,socket.x);
    float lining=(1.-smoothstep(.23,1.99,below))*(1.-mask);
    // Upper lashes interrupt part of the reflected source. The shadow
    // remains tied to the lid and vanishes on the inferior hemisphere.
    float spacing=socket.x*14.+.9*sin(socket.x*6.7);
    float stripes=sin(spacing+above*.8)+.39*sin(13.*socket.x);
    float strokes=smoothstep(-.3,.44,stripes)*(1.-smoothstep(.73,1.68,fwidth(socket.x)*11.));
    float fiber=(1.-smoothstep(1.11,3.35+.51*sin(7.*socket.x),above))*(.13+.84*strokes);
    float sourceGate=1.-.86*fiber*smoothstep(-.32,.42,disc.y);
    float edge=pow(1.-clamp(dot(N,V),0.,1.),4.);
    float irisLight=dot(normalize(irisPos+.01),normalize((transpose(globeBasis)*L).xy+vec2(.001)));
    vec3 innerGlow=vec3(1.-.24*irisLight*mask);
    float wet=clamp(.52+.54*cover+.22*edge,0.,1.);
    totalDiffuse*=vec3(.77,.803,.851)*innerGlow*occlusion*mix(1.191,.659,mask);
    totalDiffuse*=1.-vec3(.012,.28,.24)*max(inner,.53*lining);
    totalDiffuse+=vec3(.029,.014,.013)*inner*(1.-mask);
    // Warm vessels beneath the thin conjunctiva meet a thicker wedge
    // of tissue in the inner corner. The falloff follows the socket in
    // millimetres rather than rotating with the pupil.
    float nasal=(1.-smoothstep(-11.97,-7.41,socket.x+.126*socket.y))*(1.-mask);
    float softened=(.88+.12*sides)*mix(.83,1.,smoothstep(.18,2.4,above));
    totalDiffuse*=mix(softened,.97,mask);
    vec3 caruncle=vec3(.124,.044,.036)*(.51+.63*cover);
    totalDiffuse+=vec3(.119,.112,.104)*medial*(1.-mask)*smoothstep(.0,2.4,above);
    #ifdef LACRIMAL
      vec2 uv=vec2(.25+.5*step(.0,eyeSide)+socket.x/72.,.5-socket.y/18.);
      vec3 margin=texture2D(liningMap,uv).rgb;
      caruncle=mix(caruncle,margin*(.57+.38*cover),.96);
    #endif
    totalDiffuse=mix(totalDiffuse,caruncle,nasal);
    // The thin conjunctiva transmits part of the panel through the
    // exposed sclera. Pool brightness and redness across both eyes,
    // keeping directionality a function of the moving light.
    float lit=smoothstep(-.54,.56,sideLight*eyeSide*clamp(socket.x*.126,-1.,1.));
    float exposure=smoothstep(.03,2.4,above)*smoothstep(-.84,.99,below);
    float direction=mix(.34,1.17,scleraProfile.z);
    float quadrant=mix(.74,1.09,scleraProfile.x)+direction*(lit-.46);
    quadrant+=(.51+.27*lit)*medial-(.14+.15*scleraProfile.y)*temporal;
    vec3 tint=mix(vec3(.86,1.07,1.14),vec3(1.13,.91,.89),scleraProfile.y);
    tint*=mix(vec3(1.114,.932,.908),vec3(.864,1.032,1.044),lit);
    float gate=(1.-mask)*(1.-nasal)*exposure;
    vec3 scatter=vec3(.028,.023,.021)*gate*(.67+.78*lit);
    totalDiffuse*=mix(vec3(1.),tint*quadrant*scleraProfile.x,gate);
    // Faint red branches cross the translucent conjunctiva. Restore
    // local colour variation that would otherwise be lost in the bounce.
    float vein=max(0.,pigment.r-pigment.g-.064);
    totalDiffuse*=1.-vec3(.15,1.04,.98)*gate*min(.32,vein);
    totalDiffuse+=scatter+vec3(.019,.016,.014)*pow(1.-cover,2.)*(1.-mask)*sides;
    // The conjunctiva reflects a muted red at the temporal junction.
    float fold=smoothstep(8.6,12.7,socket.x+.26*socket.y);
    totalDiffuse+=vec3(.073,.033,.031)*fold*(.5+.62*cover);
    float limbalBand=1.-smoothstep(.02,1.17,abs(limbus-irisRadius));
    totalDiffuse+=vec3(.027,.016,.013)*limbalBand*occlusion*(1.-.75*arcView);
    float skyPanel=pow(max(0.,dot(reflection,normalize(secondary+vec3(.11,.23,.15)))),39.);
    float keyFlux=clamp(sqrt(directionalLights[0].color.r*.22),.28,1.18);
    float fillFlux=clamp(sqrt(directionalLights[1].color.b*3.1),.26,1.);
    float frame=(1.-smoothstep(.25,1.4,fwidth(disc.x)))*smoothstep(.12,1.,key);
    // Reflected lashes interrupt just the upper edge of the source.
    // Fan their directions and fade them below a pixel of coverage.
    float angle=disc.x*(1.-.5*disc.y)+(.4*handed-.132*eyeSide)*disc.y;
    float stroke=8.1*angle+.54*sin(4.05*angle)+.91*sin(1.15*socket.x);
    float streak=sin(stroke)+.34*sin(2.2*stroke+.5);
    float lengthMask=smoothstep(-.07,.42,disc.y+.24*sin(9.7*disc.x+.66*eyeSide));
    float split=1.-frame*lengthMask*(1.-smoothstep(.107,.84,abs(streak)))*.97;
    // Resolve the edge of a reflected window only when it spans multiple
    // display pixels, so a moving eye never carries a fixed white disk.
    float frameAA=.045+.54*fwidth(disc.x);
    float upright=abs(disc.x+.26*handed-.096*disc.y);
    float divider=1.-.84*frame*(1.-smoothstep(.068-frameAA,.068+frameAA,upright));
    float power=.39+1.23*smoothstep(-.81,.27,disc.y+.17*handed*disc.x);
    vec3 coating=(key*power*split*divider+spark*.056)*vec3(.88,.961,1.14)*keyFlux;
    float bevel=smoothstep(-.32,.54,panel.y);
    coating+=(bounce*vec3(.211,.23,.26)*(1.-bevel*.65)+skyPanel*vec3(.052,.055,.073))*fillFlux;
    // At grazing angles the edge panel reflects across the iris.
    // Its half vector belongs to the lighting rig and both eyes share
    // the same source. The iris rotates independently behind the film.
    #if NUM_DIR_LIGHTS > 2
      vec3 spill=normalize(secondary+.70*directionalLights[2].direction-.125*upper);
    #else
      vec3 spill=secondary;
    #endif
    vec3 acrossFill=normalize(cross(upper,spill));
    vec2 sideDisc=vec2(dot(reflection,acrossFill),dot(reflection,cross(spill,acrossFill)))*vec2(3.57,5.24)/panelProfile.zw;
    sideDisc.x-=.19*sideDisc.y-.124*sideDisc.x*sideDisc.y;
    sideDisc.y+=.13*sideDisc.x*sideDisc.x;
    float sideRadius=mix(length(sideDisc),max(abs(sideDisc.x),abs(sideDisc.y)),.23);
    float border=.175+clamp(.65*fwidth(sideRadius),0.,.78);
    float rimPanel=(1.-smoothstep(.88-border,.88+border,sideRadius))*smoothstep(.80,.98,dot(reflection,spill));
    float offAxis=smoothstep(.15,.55,abs(ray.x))*(1.-smoothstep(.86,.99,abs(ray.x)));
    float lashGate=1.-.86*fiber*smoothstep(-.4,.33,sideDisc.y);
    float curve=sideDisc.x*(1.-.38*sideDisc.y)+(.37*handed-.115*eyeSide)*sideDisc.y;
    float comb=8.6*curve+.56*sin(3.77*curve)+.67*sin(.95*socket.x);
    float cutoff=smoothstep(-.23,.1,sideDisc.y+.21*cos(10.3*sideDisc.x+eyeSide));
    float bars=1.-smoothstep(.067,.81,abs(sin(comb)+.31*sin(1.7*comb+.4)));
    float gap=1.-cutoff*bars*(1.-smoothstep(.21,1.05,fwidth(sideDisc.x)))*.90;
    coating+=gap*rimPanel*vec3(.258,.311,.405)*offAxis*lashGate*fillFlux;
    vec3 floorLight=vec3(.011,.013,.015)*mix(.64,1.07,max(0.,reflection.y))*mask;
    totalSpecular=(totalSpecular*.041+coating*sourceGate+(.035+.23*edge)*sky+floorLight)*wet;
    totalSpecular+=vec3(.78,.89,1.)*pow(max(0.,dot(reflection,normalize(L+vec3(.18,.05,.22)))),33.)*nasal;
    // The thin film rises at the moving lower margin. Use a filtered
    // lobe near grazing incidence to avoid a hard white line.
    float width=.148+.57*fwidth(below);
    float wave=.033*sin(socket.x*1.83)+.013*sin(socket.x*4.33);
    float line=(below-.281-wave)/width;
    float meniscus=exp(-line*line)*.135/width*smoothstep(.7,2.1,above);
    float reflector=dot(normalize(globeBasis*vec3(irisPos.x*.048,.245,1.)),normalize(L+V));
    float patches=.58+.24*cos(socket.x*2.7)+.18*sin(socket.x*5.34);
    totalSpecular+=vec3(.91,.967,1.)*meniscus*(.009+.49*pow(max(0.,reflector),123.))*(1.-.8*mask)*keyFlux*patches;
    totalSpecular+=smoothstep(8.56,10.05,-socket.x)*tearReflection(socket,L,V,eyeSide)*keyFlux;
    float under=1.-smoothstep(-.16,2.13,above);
    float edgeLight=1.-smoothstep(.52,3.54,below);
    totalDiffuse*=1.-(1.-mask)*edgeLight*vec3(.102,.176,.153);
    totalDiffuse*=1.-under*(.49+.26*fiber);
    totalSpecular*=1.-under*.41;
    float arc=clamp(.65+.45*cos(socket.x*.28+.73*dot(V,along)),.0,1.);
    totalSpecular+=vec3(.134,.122,.125)*meniscus*(.067+.92*patches*patches)*keyFlux*arc;
    // Increase film reflectance toward grazing incidence along the
    // exposed corneal edge. Keep the angular tint of the nearby tissue.
    float grazes=1.-smoothstep(.0,.63,dot(surface,V));
    float haze=mix(.004,.031,grazes)*smoothstep(.04,.86,viewSlant);
    haze*=1.-.72*mask;
    // A broad fill through the iris comes from the stroma, not a grey film.
    totalDiffuse+=mask*arcView*pigment.rgb*(.052+.231*cover);
    float ambient=smoothstep(-.43,2.4,above)*smoothstep(-1.11,1.5,below);
    totalSpecular+=haze*vec3(.967,1.,1.012)*(.31+.69*ambient)*(.82+.18*keyFlux);
    totalDiffuse+=vec3(.036,.024,.021)*cover*temporal*(1.-mask);
    // At a shallow angle the caruncle shades the sclera close to
    // the iris. The exposed vertical sliver sees little direct light.
    float foldShadow=smoothstep(.23,.605,ray.x*eyeSide)*(1.-smoothstep(-7.3,-4.15,socket.x));
    float innerShade=foldShadow*(1.-mask);
    float tissueLight=smoothstep(-.32,4.14,above);
    vec3 foldBounce=vec3(.125,.082,.068)*(.38+.55*tissueLight)*(.78+.36*keyFlux);
    totalDiffuse=mix(totalDiffuse,foldBounce,innerShade);
    totalSpecular*=1.-.96*innerShade;
    // With foreshortening the exposed conjunctiva lies in the shadow
    // of the receding upper lid. The outer corner is warmer and darker
    // as the aperture narrows. Preserve a clear limbus.
    float turn=ray.x*eyeSide;
    float turned=smoothstep(.22,.69,turn)*(1.-smoothstep(.88,.996,turn));
    float closing=1.-smoothstep(3.5,8.5,top-bottom);
    float tucked=turned*smoothstep(4.33,8.01,socket.x)*(1.-mask)*(.49+.45*closing);
    vec3 reflectedSkin=vec3(.062,.031,.029)*(.48+.62*cover)*(.78+.36*keyFlux);
    totalDiffuse=mix(totalDiffuse,reflectedSkin,tucked);
    totalSpecular*=1.-.69*tucked;
    float deep=smoothstep(.21,.69,-turn)*(1.-mask)*smoothstep(3.5,9.,-socket.x);
    totalDiffuse*=1.-deep*vec3(.44,.54,.56);
    totalSpecular*=1.-deep*.47;
    totalDiffuse+=offAxis*mask*pigment.rgb*(.121+.54*cover);
    // The compressed visible sliver along the tangent is shaded by
    // both the front of the lid and the peripheral seal of the globe.
    float tangentSide=smoothstep(.35,.68,-turn)*smoothstep(3.71,7.58,socket.x);
    float tangentShade=tangentSide*smoothstep(.0,.68,grazes)*(1.-.52*mask);
    totalDiffuse*=1.-vec3(.709,.758,.772)*tangentShade;
    totalSpecular*=1.-.68*tangentShade;
    totalSpecular*=1.-.95*smoothstep(.55,.95,shut);
    totalDiffuse*=1.-.67*smoothstep(.66,.95,shut);
`;function as(e,t){Object.assign(e.uniforms,t),e.vertexShader=ts+e.vertexShader.replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
      globeBasis=normalMatrix*mat3(skinMatrix);
      eyeSide=sign(position.x);`),e.fragmentShader=(t.liningMap?.value?`#define LACRIMAL
 uniform sampler2D liningMap;
`:``)+ts+rs+`uniform float irisRadius; uniform float irisFill; uniform vec4 panelProfile; uniform vec3 scleraProfile; uniform vec4 eyePose; uniform vec2 lids; uniform vec2 narrow; uniform bool measured; uniform vec4 curves[13];
`+e.fragmentShader.replace(`#include <map_fragment>`,ns).replace(`#include <transmission_fragment>`,is)}var os=`
  vec3 orbital=vec3(0.);
  #ifdef ORBITAL_DETAIL
    vec2 arcUV=(vMapUv-vec2(.305,.359))/vec2(.39,.642);
    vec2 arcDx=dFdx(arcUV),arcDy=dFdy(arcUV);
    vec2 extent=abs(arcUV*vec2(2.,6.)-1.);
    float inEye=1.-smoothstep(.936,.992,max(extent.x,extent.y));
    if(inEye>0. && enabled>.5){
      vec2 nextRow=vec2(0.,1./3.);
      vec3 rest=textureGrad(orbitalMap,arcUV,arcDx,arcDy).rgb;
      vec3 raise=textureGrad(orbitalMap,arcUV+nextRow,arcDx,arcDy).rgb;
      vec3 closed=textureGrad(orbitalMap,arcUV+nextRow*2.,arcDx,arcDy).rgb;
      float leftEye=step(.5,vMapUv.x);
      float contract=mix(ocularFlex.y,ocularFlex.x,leftEye);
      // The closed plate follows the moving tissue, including the
      // lower lid. A blink must never change pigment at the eyebrows.
      float shutBlend=smoothstep(.1,.94,blink)*smoothstep(.0,.37,closure);
      vec3 micro=mix(mix(rest,raise,smoothstep(.04,.79,contract)),closed,shutBlend);
      orbital=(micro-vec3(128./255.))*inEye;
      // The residual is measured in camera RGB codes. A small additive
      // adjustment to decoded intensity retains the underlying hue.
      vec3 apparent=sqrt(max(diffuseColor.rgb,vec3(.0005)));
      apparent=clamp(apparent+.316*orbital.r,vec3(.01),vec3(.998));
      diffuseColor.rgb=apparent*apparent;
    }
  #endif
`;function ss(e,n){let r=e.geometry.attributes.position,i=e.geometry.index;if(!r||r.count%2||!i)return;let a=e.geometry.morphAttributes.position,o=e.morphTargetDictionary,s=a?.[o?.eyeBlinkLeft],c=a?.[o?.eyeBlinkRight];if(!s||!c||!e.geometry.morphTargetsRelative)return;let l=new Uint8Array(r.count/2);for(let e=0;e<i.count;e+=3){let t=i.getX(e)>>1,n=i.getX(e+1)>>1,r=i.getX(e+2)>>1,a=Math.min(t,n,r);if(Math.max(t,n,r)!==a+1)return;l[a]=1}let u=new Float32Array(r.count*3),d=new Float32Array(r.count*4),f=(e,t)=>new P().fromBufferAttribute(e,t),p=new Float32Array(r.count*4);for(let e=0;e<r.count;e+=2){let t=new P().fromBufferAttribute(r,e+1).sub(new P().fromBufferAttribute(r,e)).multiplyScalar(.5);if(t.length()>4e-4)return;let n=l[e/2-1]?e-2:e,i=l[e/2]?e+2:e;if(n===i)return;let a=f(r,i).add(f(r,i+1)).sub(f(r,n)).sub(f(r,n+1)).multiplyScalar(.5),o=f(s,i).sub(f(s,n)),m=f(c,i).sub(f(c,n)),h=+(o.lengthSq()>m.lengthSq()),g=h?o:m;for(let n=0;n<2;n++){a.toArray(u,(e+n)*3),d.set([g.x,g.y,g.z,h],(e+n)*4);let r=2*n-1;p.set([t.x*r,t.y*r,t.z*r,r],(e+n)*4)}}e.geometry.setAttribute(`lashHalf`,new ct(p,4)),e.geometry.setAttribute(`lashAxis`,new ct(u,3)),e.geometry.setAttribute(`lashCurl`,new ct(d,4));let m={value:new R},h=new t;e.onBeforeRender=e=>{e.getCurrentViewport(h),m.value.set(h.z,h.w)};let g=e.material;g.transparent=!0,g.depthWrite=!1,g.forceSinglePass=!0,g.onBeforeCompile=e=>{e.uniforms.lashResolution=m,e.uniforms.lashBlink=n,e.vertexShader=`attribute vec4 lashHalf;
      attribute vec3 lashAxis;
      attribute vec4 lashCurl;
      uniform vec2 lashResolution,lashBlink;
      varying vec2 filament;
    `+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      mat3 frame=mat3(modelViewMatrix)*mat3(skinMatrix);
      vec3 sideOffset=frame*lashHalf.xyz;
      vec4 centre=mvPosition-vec4(sideOffset,0.);
      float closed=mix(lashBlink.y,lashBlink.x,lashCurl.w);
      vec3 shaft=frame*(lashAxis+closed*lashCurl.xyz);
      vec3 sight=isOrthographic?vec3(0.,0.,1.):normalize(-centre.xyz);
      vec3 across=cross(sight,shaft);
      float radius=length(sideOffset)*.94;
      // Preserve round coverage in profile when the flat strip would
      // turn edge-on. Its axis, root position and physical taper stay put.
      vec3 normalView=across/max(1.e-7,length(across));
      vec4 midpoint=projectionMatrix*centre;
      gl_Position=projectionMatrix*(centre+vec4(normalView*radius*lashHalf.w,0.));
      vec2 span=(gl_Position.xy/gl_Position.w-midpoint.xy/midpoint.w)*lashResolution*.5;
      float width=length(span);
      float bound=width+.79;
      gl_Position.xy+=span/max(width,.013)*1.58*gl_Position.w/lashResolution;
      filament=vec2(lashHalf.w*bound,width);
    `),e.fragmentShader=`varying vec2 filament;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float start=filament.x-filament.y;
        float end=filament.x+filament.y;
        float coverage=smoothstep(-.79,.79,end)-smoothstep(-.79,.79,start);
        diffuseColor.a*=min(1.,coverage);
        #include <opaque_fragment>
      `)}}var cs=`
  #ifdef TONE_MAPPING
    vec3 incoming=max(gl_FragColor.rgb,vec3(0.));
    vec3 graded=mix(AgXToneMapping(incoming),ACESFilmicToneMapping(incoming*.655),.37);
    gl_FragColor.rgb=graded;
  #endif
`,ls=`reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );`,us=`
   vec3 micro=BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
   vec3 halfVector=normalize(geometryViewDir+directLight.direction);
   vec3 panelNormal=normalize(mix(geometryNormal,tissueNormal,.36));
   float reflectCos=max(.001,dot(panelNormal,halfVector));
   float rough2=material.roughness*material.roughness;
   float width2=.042+.73*rough2*rough2;
   float cosine2=reflectCos*reflectCos;
   float distribution=exp2(1.442695*(cosine2-1.)/max(width2*cosine2,.001))/
       max(.003,PI*width2*cosine2*cosine2);
   float viewN=clamp(dot(panelNormal,geometryViewDir),0.,1.);
   float incidentN=clamp(dot(panelNormal,directLight.direction),0.,1.);
   float visible=distribution/(4.*mix(.34,1.,viewN)*mix(.34,1.,incidentN));
   vec3 wide=material.specularColorBlended*visible;
   float panel=step(.9999,dot(directLight.direction,directionalLights[0].direction));
   reflectedLight.directSpecular+=irradiance*(mix(.16,.42,panel)*micro+.97*panel*wide);
`,ds=e=>`
// Estimate how much skin a screen pixel covers in model millimetres.
// Use two filtered samples to soften resolved pigment up close
// and recover contrast lost to minification at a distance.
// Leave tangent relief, reflected light and the raw map intact.
vec3 mmX=1000.*dFdx(vViewPosition), mmY=1000.*dFdy(vViewPosition);
float pitch=sqrt(max(1.e-6,min(dot(mmX,mmX),dot(mmY,mmY))));
float nearSkin=1.-smoothstep(.143,.235,pitch);
float farSkin=smoothstep(.256,.496,pitch)*(1.-smoothstep(.73,1.34,pitch));
if(displayMode==0 && nearSkin+farSkin>.001) {
  float blurScale=clamp(.346/pitch,1.82,7.);
  vec2 dx=uvDx*blurScale, dy=uvDy*blurScale;
  vec3 under=textureGrad(map,vMapUv,dx,dy).rgb;
  ${e?`if(divider>=0.0 && gl_FragCoord.x>=divider)
      under=textureGrad(comparison,vMapUv,dx,dy).rgb;`:``}
  vec3 band=clamp(under-diffuseColor.rgb,-.34*diffuseColor.rgb,.37*diffuseColor.rgb);
  diffuseColor.rgb+=band*(vec3(.333,.239,.174)*nearSkin*skinScatter-.29*farSkin);
}
`,fs=`
vec3 tissueNormal;
#ifdef TISSUE_TRANSPORT
varying vec4 tissueTransport;
uniform float tissueMix;
#endif
vec3 skinPanel(vec3 energy,float wetness){
  return skinReflection*(.876-wetness*.316)*energy/(1.+energy*.561);
}
`+J.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );`,`float nl=dot(geometryNormal,directLight.direction);
   float broad=dot(tissueNormal,directLight.direction);
   vec3 surf=mix(vec3(nl),vec3(broad),vec3(.55,.28,.14));
   vec3 wrap=vec3(.32,.147,.097);
   vec3 diffusion=pow(clamp((surf+wrap)/(1.0+wrap),0.,1.),vec3(1.11));
   #ifdef TISSUE_TRANSPORT
     float curve=tissueTransport.y*tissueMix;
     float convex=smoothstep(.018,.19,curve);
     float recessed=smoothstep(.02,.18,-curve);
     // A wider cone of incident directions illuminates the rounded edge.
     vec3 blur=vec3(.078,.039,.022)*convex;
     diffusion+=blur*clamp(1.-broad*broad*1.35,0.,1.);
     // The far side of the tissue contributes mostly longer wavelengths.
     float behind=max(0.,-.012-broad);
     float thin=tissueTransport.x*tissueMix;
     float edge=pow(clamp(dot(-directLight.direction,geometryViewDir)*.78+.22,0.,1.),2.);
     diffusion+=vec3(.94,.174,.061)*thin*behind*(.6+.95*edge);
     diffusion+=vec3(.058,.024,.013)*recessed*(1.-max(0.,broad));
   #endif
   reflectedLight.directDiffuse += mix(irradiance, directLight.color*diffusion, skinScatter) * BRDF_Lambert( material.diffuseContribution );`).replace(ls,us),ps=J.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[\s\S]*?\) \* 0\.2;/,`vec2 pixel=1./shadowMapSize;
   vec2 st=shadowCoord.xy;
   float z=shadowCoord.z;
   float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
   // Jitter the depth transitions independently of the angular samples.
   // Shared strata preserve full shadow when the whole disk is blocked.
   float phase=interleavedGradientNoise(gl_FragCoord.yx+vec2(2.31,7.27));
   float nearBlock=0.;
   for(int i=0;i<6;i++) {
      float t=fract(float(i)/6.+phase);
      float medium=z-mix(.00063,.00327,t);
      vec2 uv=st+pixel*vogelDiskSample(i,6,phi)*shadowRadius;
      nearBlock+=texture(shadowMap,vec3(uv,medium))-texture(shadowMap,vec3(uv,z));
   }
   float midBlock=0.;
   for(int i=0;i<12;i++){
      float t=fract(float(i)/6.+phase);
      float u=fract(float(i)*.8333333-phase);
      float medium=z-mix(.00063,.00327,t);
      float distant=z-mix(.00375,.0100,u);
      vec2 uv=st+pixel*vogelDiskSample(i,12,phi+.19)*shadowRadius*4.8;
      midBlock+=texture(shadowMap,vec3(uv,distant))-texture(shadowMap,vec3(uv,medium));
   }
   float farShadow=0.;
   for(int i=0;i<18;i++){
      float u=fract(float(i)*.8333333-phase);
      float distant=z-mix(.00375,.0100,u);
      vec2 uv=st+pixel*vogelDiskSample(i,18,phi+.62)*shadowRadius*13.8;
      farShadow+=texture(shadowMap,vec3(uv,distant));
   }
   shadow=clamp(farShadow/18.-midBlock/12.-nearBlock/6.,0.,1.);`);if(ps===J.shadowmap_pars_fragment||!fs.includes(`float broad=`)||!fs.includes(us))throw Error(`Review the pinned Three.js skin and PCF shader hooks`);var ms=`
  vec2 stepUV=vec2(1./2048.,0.);
  vec4 a=texture2D(wrinkleMap,vNormalMapUv-stepUV.xy);
  vec4 b=texture2D(wrinkleMap,vNormalMapUv+stepUV.xy);
  vec4 c=texture2D(wrinkleMap,vNormalMapUv-stepUV.yx);
  vec4 d=texture2D(wrinkleMap,vNormalMapUv+stepUV.yx);
  vec4 zoneWeights=expression;
  float pressure=0.;
  float upperPressure=0.;
  float browTint=0.;
  vec2 profileSlope=vec2(0.);
  #ifdef STRAIN_ATLAS
    // Measurements are in the UV chart of the moving mesh. A stretch
    // and a laugh can have the same gape with quite different creases.
    vec2 sq=(vNormalMapUv-vec2(.26,.345))/.48;
    vec2 sx=dFdx(sq),sy=dFdy(sq);
    float sideSmile=mix(labialWeights.y,labialWeights.x,smoothstep(.43,.57,vMapUv.x));
    float otherSmile=mix(labialWeights.x,labialWeights.y,smoothstep(.43,.57,vMapUv.x));
    vec4 activeFold=poseRelief;
    activeFold.y+=max(0.,sideSmile-otherSmile-.032)*reliefGain;
    #ifdef LOWER_RELIEF
      vec4 activeHold=mix(holdRight,holdLeft,smoothstep(.454,.546,vMapUv.x));
      activeFold.x=max(0.,activeFold.x-.41*activeHold.y);
    #endif
    float totalFold=dot(activeFold,vec4(1.));
    #ifdef LOWER_RELIEF
      // The reference contour is already registered separately for each
      // pose. Keep only the broad component of the shared smile field.
      zoneWeights.a=min(expression.a,1.26*totalFold)*.19;
    #else
      zoneWeights.a=min(expression.a,1.26*totalFold)*.49;
    #endif
    #ifdef UPPER_RELIEF
      vec4 activeUpper=mix(upperRight,upperLeft,smoothstep(.454,.546,vMapUv.x));
      vec2 uq=(vNormalMapUv-vec2(.26,.295))/vec2(.48,.30);
      float reliefSize=float(textureSize(foldAtlas,0).y);
      vec2 uvScale=vec2(1.,1536./reliefSize);
      sx*=uvScale; sy*=uvScale;
      float press=dot(activeUpper,vec4(1.));
      zoneWeights.rgb*=max(vec3(.12),vec3(1.)-.79*press);
      if(press>.0001 && max(abs(uq.x-.5),abs(uq.y-.5))<.5){
        vec2 st=vec2(uq.x,(1536.+960.*uq.y)/reliefSize);
        vec2 tap=1./vec2(1536.,reliefSize);
        vec4 u0=textureGrad(foldAtlas,st-vec2(tap.x,0.),sx,sy);
        vec4 u1=textureGrad(foldAtlas,st+vec2(tap.x,0.),sx,sy);
        vec4 u2=textureGrad(foldAtlas,st-vec2(0.,tap.y),sx,sy);
        vec4 u3=textureGrad(foldAtlas,st+vec2(0.,tap.y),sx,sy);
        profileSlope=vec2(dot(u0-u1,activeUpper),dot(u2-u3,activeUpper))*1.13*foldResponse.x;
        upperPressure=dot((u0+u1+u2+u3)*.25-vec4(128./255.),activeUpper)*(255./216.)*foldResponse.y;
        pressure=upperPressure;
        #ifdef BROW_TINT
          if(uq.y<528./960.){
            vec2 toneUv=vec2(uq.x,(3568.+960.*uq.y)/reliefSize);
            vec4 hue=textureGrad(foldAtlas,toneUv,sx,sy)-vec4(128./255.);
            browTint=dot(hue,activeUpper)*(255./370.)*foldResponse.y;
          }
        #endif
      }
    #endif
    #ifdef LOWER_RELIEF
      // Neutral, closed smile, compression and frown occupy a cropped
      // continuation of the lower chart with unchanged texel pitch.
      float reserved=dot(activeHold,vec4(1.));
      vec2 contactUv=(vNormalMapUv-vec2(.26,.49))/vec2(.48,.335);
      if(reserved>.0001 && totalFold<.99999 && max(abs(contactUv.x-.5),abs(contactUv.y-.5))<.5){
        activeHold*=min(1.,max(0.,reliefGain-totalFold)/reserved);
        vec2 st=vec2(contactUv.x,(2496.+1072.*contactUv.y)/reliefSize);
        vec2 tap=1./vec2(1536.,reliefSize);
        vec4 u0=textureGrad(foldAtlas,st-vec2(tap.x,0.),sx,sy);
        vec4 u1=textureGrad(foldAtlas,st+vec2(tap.x,0.),sx,sy);
        vec4 u2=textureGrad(foldAtlas,st-vec2(0.,tap.y),sx,sy);
        vec4 u3=textureGrad(foldAtlas,st+vec2(0.,tap.y),sx,sy);
        profileSlope+=vec2(dot(u0-u1,activeHold),dot(u2-u3,activeHold))*1.28*foldResponse.x;
        pressure+=dot((u0+u1+u2+u3)*.25-vec4(128./255.),activeHold)*(255./216.)*foldResponse.y;
      }
    #endif
    // Reserve the coefficient chart above the first active skin texel.
    #ifdef CHEEK_TURN
      bool onCheek=sq.y>.154;
    #else
      bool onCheek=true;
    #endif
    if(totalFold>0.0001 && onCheek && max(abs(sq.x-.5),abs(sq.y-.5))<.5){
      #ifdef UPPER_RELIEF
        sq*=uvScale;
      #endif
      vec2 texel=vec2(1./1536.,0.);
      vec2 vertical=texel.yx;
      #ifdef UPPER_RELIEF
        vertical*=uvScale;
      #endif
      vec4 f0=textureGrad(foldAtlas,sq-texel.xy,sx,sy);
      vec4 f1=textureGrad(foldAtlas,sq+texel.xy,sx,sy);
      vec4 f2=textureGrad(foldAtlas,sq-vertical,sx,sy);
      vec4 f3=textureGrad(foldAtlas,sq+vertical,sx,sy);
      float rolled=0.;
      #ifdef CHEEK_TURN
        // Optical pressure varies with visibility of the near fold. The
        // head axis is skinned, so a nod and a camera orbit agree.
        float sideCamera=dot(normalize(lateralHead),isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition));
        float grazingView=smoothstep(.03,.72,sideCamera*sign(vMapUv.x-.5));
        vec2 along=(vNormalMapUv-vec2(.34,.565))/vec2(.32,.20);
        if(min(along.x,along.y)>0. && max(along.x,along.y)<1.){
          vec2 st=along*vec2(384.,224.)/vec2(1536.,4096.);
          vec4 factors=(textureLod(foldAtlas,st,0.)-vec4(128./255.))*(255./127.);
          rolled=clamp(dot(factors,activeFold)/max(.001,totalFold),0.,1.)*grazingView;
        }
      #elif defined(LOWER_RELIEF)
        // A frontal pressure measurement does not describe the far
        // shoulder of the crease. Blend toward relief alone as the
        // cheek turns, retaining the pressure of the visible valley.
        float sideCamera=dot(normalize(lateralHead),isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition));
        float roll=smoothstep(.08,.98,sideCamera*sign(vMapUv.x-.5));
        float cheek=smoothstep(.011,.058,abs(vMapUv.x-.5));
        rolled=roll*cheek*.61;
      #endif
      float shade=dot((f0+f1+f2+f3)*.25-vec4(128./255.),activeFold)*(255./216.);
      profileSlope+=vec2(dot(f0-f1,activeFold),dot(f2-f3,activeFold))*1.31*foldResponse.x*(1.-.49*rolled);
      pressure+=shade*foldResponse.y*(1.-rolled);
    }
  #endif
  #ifdef UPPER_RELIEF
    if(vNormalMapUv.y>=.58){
      // Interpolated pale filaments are anchored to the rest UV. Glancing
      // light resolves more of the bristle than a front-lit side surface.
      zoneWeights.r=0.;
      float grazing=1.-clamp(dot(normal,(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition))),0.,1.);
      float visible=smoothstep(.063,.524,grazing);
      float fibre=dot(vec4(a.r,b.r,c.r,d.r),vec4(.25))-128./255.;
      float response=visible*min(1.,dot(activeFold,vec4(.37,1.,1.,.86)));
      if(displayMode!=1)
        diffuseColor.rgb*=exp(vec3(1.84,2.29,2.45)*fibre*response);
      profileSlope+=vec2(a.r-b.r,c.r-d.r)*response*.18;
    }
  #endif
  vec2 detail=vec2(dot(a-b,zoneWeights),dot(c-d,zoneWeights));
  vec4 relief=(a+b+c+d)*.25-vec4(.502);
  vec2 slope=detail*.74+vec2(a.a-b.a,c.a-d.a)*zoneWeights.a*.39+profileSlope;
  normal=normalize(normal+tbn*vec3(slope,0.));
  float height=dot(relief,zoneWeights);
  float creaseContact=smoothstep(.074,.485,-relief.a*zoneWeights.a);
  // The deep contact along a smile groove tapers out before the much
  // shallower folds along the lower lid. Both still perturb the normal.
  creaseContact*=mix(.24,1.,smoothstep(.549,.645,vMapUv.y));
  // A lifted crease shades short wavelengths more strongly. A single
  // grey multiplier leaves the old warm edge in the resting texture.
  vec3 opticalDepth=2.18*(vec3(pressure)+vec3(.76,-.24,-.56)*browTint);
  if(displayMode!=1) diffuseColor.rgb*=clamp(1.0+height*.48,.6,1.18)*exp(opticalDepth);
  creaseContact=max(creaseContact,.41*smoothstep(.107,.525,-pressure));
`,hs=`
  float cover=0.;
  vec4 labN=vec4(.5,.5,1.,0.);
  bool rightHand=divider>=0.0 && gl_FragCoord.x>=divider;
  vec2 lipUV=(vMapUv-vec2(.385,.555))/.23;
  float enabled=rightHand?labialEnabled.y:labialEnabled.x;
  // Adjacent fragments outside a tile do not execute the pose blend.
  // Compute derivatives before branching to avoid sampling distant mip
  // levels at the edges of a partially covered 2 x 2 fragment group.
  #ifdef LABIAL_VOICE
    vec2 grid=vec2(.25,.4);
  #elif defined(LABIAL_EIGHT)
    vec2 grid=vec2(.25,.5);
  #elif defined(LABIAL_GRID)
    vec2 grid=vec2(1./3.,.5);
  #else
    vec2 grid=vec2(1.,1./3.);
  #endif
  vec2 lipDx=dFdx(lipUV)*grid, lipDy=dFdy(lipUV)*grid;
  float tile=1.-smoothstep(.458,.493,max(abs(lipUV.x-.5),abs(lipUV.y-.5)));
  if(enabled>.5 && tile>0.){
    float smile=mix(labialWeights.y,labialWeights.x,smoothstep(.35,.65,lipUV.x));
    float pull=smoothstep(.14,.81,smile)*(1.-.52*labialWeights.w);
    #ifdef LABIAL_GRID
    float narrow=smoothstep(.15,.83,labialWeights.w)*(1.-pull);
    float open=(1.-narrow)*labialWeights.z*(1.-smoothstep(.15,.64,smile));
    float onset=smoothstep(.07,.53,smile);
    float full=onset*smoothstep(.53,.89,smile);
    vec3 primary=vec3(1.-onset,full*(1.-labialWeights.z),full*labialWeights.z)*(1.-narrow-open);
    vec3 extra=vec3(narrow,(onset-full)*(1.-narrow-open),open);
    vec2 st=lipUV*grid;
    vec2 stepX=vec2(grid.x,0.),stepY=vec2(0.,grid.y);
    // The tongue and upper/lower crowns are separate surfaces. Coverage is
    // stored per pose to let the wet margin disappear naturally in a press.
    vec4 c0=textureGrad(labialColor,st,lipDx,lipDy);
    vec4 c1=textureGrad(labialColor,st+stepX,lipDx,lipDy);
    vec4 c2=textureGrad(labialColor,st+2.*stepX,lipDx,lipDy);
    vec4 c3=textureGrad(labialColor,st+stepY,lipDx,lipDy);
    vec4 c4=textureGrad(labialColor,st+stepY+stepX,lipDx,lipDy);
    vec4 c5=textureGrad(labialColor,st+stepY+2.*stepX,lipDx,lipDy);
    #ifdef LABIAL_EIGHT
      // The observed mouth actions use the same path interpolation as
      // their correctives. Unregistered combinations use the ARKit mix.
      vec2 endRow=3.*stepX;
      float specified=dot(namedSmile,vec4(1.))+closedSmile;
      float residual=1.-clamp(specified,0.,1.);
      primary=residual*primary+vec3(0.,namedSmile.y,namedSmile.w);
      extra=residual*extra+vec3(0.,namedSmile.x,0.);
      vec4 laughColor=textureGrad(labialColor,st+endRow,lipDx,lipDy);
      vec4 closedColor=textureGrad(labialColor,st+endRow+stepY,lipDx,lipDy);
      vec2 corners=vec2(laughColor.a*namedSmile.z,closedColor.a*closedSmile);
    #endif
    primary*=vec3(c0.a,c1.a,c2.a);
    extra*=vec3(c3.a,c4.a,c5.a);
    cover=dot(primary+extra,vec3(1.));
    #ifdef LABIAL_EIGHT
      cover+=corners.x+corners.y;
      corners/=max(.0001,cover);
    #endif
    primary/=max(.0001,cover);
    extra/=max(.0001,cover);
    vec3 pigment=mat3(c0.rgb,c1.rgb,c2.rgb)*primary+mat3(c3.rgb,c4.rgb,c5.rgb)*extra;
    labN=textureGrad(labialTangent,st,lipDx,lipDy)*primary.x
         +textureGrad(labialTangent,st+stepX,lipDx,lipDy)*primary.y
         +textureGrad(labialTangent,st+2.*stepX,lipDx,lipDy)*primary.z
         +textureGrad(labialTangent,st+stepY,lipDx,lipDy)*extra.x
         +textureGrad(labialTangent,st+stepY+stepX,lipDx,lipDy)*extra.y
         +textureGrad(labialTangent,st+stepY+2.*stepX,lipDx,lipDy)*extra.z;
    #ifdef LABIAL_EIGHT
      pigment+=laughColor.rgb*corners.x+closedColor.rgb*corners.y;
      labN+=textureGrad(labialTangent,st+endRow,lipDx,lipDy)*corners.x
          +textureGrad(labialTangent,st+endRow+stepY,lipDx,lipDy)*corners.y;
    #endif
    #else
    vec3 gain=vec3(1.-pull,pull*(1.-labialWeights.z),pull*labialWeights.z);
    vec2 shift=vec2(0.,1./3.);
    vec2 st=lipUV*grid;
    vec4 c0=textureGrad(labialColor,st,lipDx,lipDy);
    vec4 c1=textureGrad(labialColor,st+shift,lipDx,lipDy);
    vec4 c2=textureGrad(labialColor,st+2.*shift,lipDx,lipDy);
    vec3 contribution=gain*vec3(c0.a,c1.a,c2.a);
    cover=dot(contribution,vec3(1.));
    contribution/=max(cover,.0001);
    vec3 pigment=mat3(c0.rgb,c1.rgb,c2.rgb)*contribution;
    labN=textureGrad(labialTangent,st,lipDx,lipDy)*contribution.x
         +textureGrad(labialTangent,st+shift,lipDx,lipDy)*contribution.y
         +textureGrad(labialTangent,st+2.*shift,lipDx,lipDy)*contribution.z;
    #endif
    #ifdef LABIAL_VOICE
      // Only the moving vermilion uses the compact speech row. Keep the
      // matched full-resolution skin visible beside it and outside the
      // masks. Premultiply before combining two partially exposed poses.
      vec4 spoken=vec4(0.),spokenNormal=vec4(0.);
      vec2 inset=lipUV-vec2(.25,.3125);
      float band=1.-smoothstep(.228,.246,max(abs(inset.x-.25),abs(inset.y-.25)));
      for(int i=0;i<8;i++){
        float w=speechLips[i]*band;
        if(w<=.00001)continue;
        vec2 uvSpoken=inset*grid+vec2(float(i)*.125,.8);
        vec4 colour=textureGrad(labialColor,uvSpoken,lipDx,lipDy);
        float visibility=w*colour.a;
        spoken+=vec4(colour.rgb,1.)*visibility;
        spokenNormal+=textureGrad(labialTangent,uvSpoken,lipDx,lipDy)*visibility;
      }
      if(spoken.a>.00001){
        float baseCover=cover*(1.-min(spoken.a,1.));
        float inv=1./max(.0001,baseCover+spoken.a);
        pigment=(baseCover*pigment+spoken.rgb)*inv;
        labN=(baseCover*labN+spokenNormal)*inv;
        cover=min(baseCover+spoken.a,1.);
      }
    #endif
    cover*=tile;
    diffuseColor.rgb=mix(diffuseColor.rgb,pigment,cover);
  }
  float wetLip=labN.a*cover;
`;function gs(e,n,r,i=[],a=null,o=null,s=null,c=null,l=null,hasMSAA=false){let u={value:1},d=n=>{let r={value:new t(0,0,0,0)},i=e.getObjectByName(`Face`)?.skeleton;if(!i)return r;let a=i.bones.findIndex(e=>e.name===`Eye`+n);if(a<0)return r;let o=new P().setFromMatrixPosition(i.boneInverses[a].clone().invert()),s=[];e.traverse(e=>{if(!e.isMesh||e.material?.name!==`Iris`)return;let t=e.geometry.getAttribute(`position`),n=new P;for(let e=0;e<t.count;e++)n.fromBufferAttribute(t,e),n.x*o.x>0&&s.push(n.distanceTo(o))}),s.sort((e,t)=>e-t);let c=s[Math.floor(s.length*.5)];return c>0?{value:new t(o.x,o.y,o.z,c)}:r},f=d(`Left`),p=d(`Right`),m=es(o),h={value:new R},g={value:new t(0,0,0,0)},_={value:new t(0,0,0,0)},v={value:new t(1,0,0,0)},y={value:new t(1,0,0,0)},b=l&&l.image.height>l.image.width,x=l&&l.image.height>=3568,S=l&&l.image.height===4096,C=S&&l.userData?.turn?.width===384&&l.userData.turn.height===224,w={value:new t(0,0,0,0)},T={value:1},E={value:new t(...s?.tear??[-11,-2.36,-11,-2.36])},D={value:e.getObjectByName(`Lid_margin`)?.material?.map||null},O=Zo(a),k=i.length>0&&i[0].image.width>i[0].image.height,ee=k&&i[0].image.width*5==i[0].image.height*8,A=k&&(ee||i[0].image.width===2*i[0].image.height),te={value:new Float32Array(8)},j={value:new t(0,0,0,0)},ne={value:0},M={value:new t(0,0,0,0)},N={value:.88},re={value:1},ie={value:new R(1,1)},ae={value:new R},F={value:new t},oe={value:new R},se=[],ce={value:0},le={value:1},I={value:null},L={value:-1},ue={value:0},de={value:new R},fe={value:new t};e.traverse(e=>{if(!e.isMesh)return;let a=e.material,o=a.name===`Skin`,d=a.name===`Neck`,pe=a.name===`Iris`;if(e.frustumCulled=!1,se.push([e,a]),a.name===`Lashes`&&ss(e,ae),a.name===`Lid margin`&&!e.geometry.getAttribute(`_wetline`)){let t=e.geometry.attributes.position.count,n=t/8,r=Float32Array.from({length:t},(e,t)=>n===28||n===56?Math.floor(t/n)%4:0);e.geometry.setAttribute(`_wetline`,new ct(r,1))}a.name===`Fibres`&&(a.alphaToCoverage=hasMSAA,a.alphaTest=.29,a.map.anisotropy=8,a.customProgramCacheKey=()=>`hair`,a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,J.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`vec3 outgoingLight = totalDiffuse + totalSpecular`,`vec3 outgoingLight = totalDiffuse + totalSpecular*.42`)}),(o||d)&&(a.normalScale.set(.84,.84),a.map.anisotropy=8,a.normalMap&&(a.normalMap.anisotropy=8)),d&&(a.onBeforeCompile=e=>{e.uniforms.skinScatter=N,e.uniforms.skinReflection=re,e.fragmentShader=`uniform float skinScatter,skinReflection;
`+e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,fs).replace(`#include <map_fragment>`,`#include <map_fragment>
            vec2 uvDx=dFdx(vMapUv),uvDy=dFdy(vMapUv);
            ${ds(!1)}`).replace(`vec3 outgoingLight = totalDiffuse + totalSpecular`,`vec3 outgoingLight = totalDiffuse + skinPanel(totalSpecular,0.)`)}),(o||pe)&&(a.onBeforeCompile=e=>{o?(l&&(Object.assign(e.uniforms,{foldAtlas:{value:l},poseRelief:w,upperLeft:g,upperRight:_,holdLeft:v,holdRight:y,foldResponse:ie,reliefGain:T}),e.fragmentShader=`uniform sampler2D foldAtlas; uniform vec2 foldResponse; uniform vec4 poseRelief,upperLeft,upperRight,holdLeft,holdRight; uniform float reliefGain;
`+e.fragmentShader),c&&(Object.assign(e.uniforms,{ocularFlex:h,orbitalMap:{value:c}}),e.fragmentShader=`uniform vec2 ocularFlex; uniform sampler2D orbitalMap;
`+e.fragmentShader),Object.assign(e.uniforms,{namedSmile:j,closedSmile:ne,speechLips:te,labialEnabled:de,labialWeights:fe,labialColor:{value:i[0]||r},labialTangent:{value:i[1]||n}}),Object.assign(e.uniforms,{wrinkleMap:{value:n},blinkMap:{value:r},lids:ae,expression:M,skinScatter:N,skinReflection:re,comparison:I,divider:L}),e.fragmentShader=`uniform sampler2D comparison; uniform float divider; uniform sampler2D wrinkleMap; uniform sampler2D blinkMap; uniform vec2 lids; uniform vec4 expression; uniform float skinScatter,skinReflection;
`+e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,fs).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+ms).replace(`#include <map_fragment>`,`#include <map_fragment>
            vec2 uvDx=dFdx(vMapUv), uvDy=dFdy(vMapUv);
            if(divider>=0.0 && gl_FragCoord.x>=divider) diffuseColor.rgb=textureGrad(comparison,vMapUv,uvDx,uvDy).rgb;
            ${ds(!0)}
            ${hs}
            vec4 shut=texture2D(blinkMap,vMapUv);
            float blink=mix(lids.y,lids.x,step(.5,vMapUv.x));
            float closure=min(1.,shut.a*${s?.contact?`1.666667`:`1.`})*blink;
            float contactMask=${s?.contact?`smoothstep(.605,.96,shut.a)`:`0.`};
            float lidShadow=contactMask*mix(.13,1.,smoothstep(.48,.965,blink));
            diffuseColor.rgb=mix(diffuseColor.rgb,shut.rgb,closure);
            ${os}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.39,wetLip);`).replace(`#include <normal_fragment_maps>`,J.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`mapN=mix(mapN,labN.rgb*2.-1.,cover); mapN.xy *= normalScale * (1.-.86*closure); mapN.xy+=orbital.gb*.316;`)).replace(`vec3 outgoingLight = totalDiffuse + totalSpecular`,`
              vec2 mouthCorner=vec2(abs(vMapUv.x-.5)-.044,vMapUv.y-.687)/vec2(.014,.019);
              float foldAO=1.-.97*exp(-dot(mouthCorner,mouthCorner))*
                (1.-smoothstep(.059,.25,diffuseColor.r));
              // Narrow valleys occlude direct as well as bounced light.
              // The signed pose field is exactly neutral at rest.
              #ifdef STRAIN_ATLAS
                // The broad normal and cast shadow already account for
                // part of the valley. Avoid doubling its extinction on
                // the unlit shoulder as the key travels across the face.
                float ambient=dot(totalDiffuse,vec3(.2126,.7152,.0722))/
                  max(.022,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
                float unlit=1.-smoothstep(.31,1.08,ambient);
                // Occlusion follows the actual posed fold. The older
                // smile-only groove can sit on the opposite shoulder.
                #ifdef LOWER_RELIEF
                  float pinched=smoothstep(.096,.31,-pressure)*unlit*.55;
                #else
                  float pinched=smoothstep(.096,.31,-pressure)*unlit*
                    mix(.12,1.,smoothstep(.056,.198,-relief.a));
                #endif
                creaseContact*=1.-.79*pinched;
                totalDiffuse*=exp(-.85*pinched*pressure);
              #endif
              #ifdef TISSUE_TRANSPORT
                float sheltered=max(0.,tissueTransport.z-.52*tissueTransport.w);
                float softOcclusion=min(.49,sheltered*1.1)*tissueMix*skinScatter;
                totalDiffuse*=1.-softOcclusion*vec3(.69,.86,.92);
                totalSpecular*=1.-softOcclusion;
              #endif
              totalDiffuse*=(1.-.63*creaseContact)*(1.-.52*lidShadow);
              // The orbit and lash roots obstruct the reflected panel. Use
              // the same anatomical support that follows the lids on closure.
              // The eyeball blocks the sky under the moving lid. Use
              // the projected area of its disc and the geometric normal.
              float distanceToEye=max(length(orbitOffset.xyz),.9);
              vec3 radial=orbitOffset.xyz/distanceToEye;
              float surfaceAngle=dot(tissueNormal,radial);
              float closeEye=1.-smoothstep(.939,1.246,distanceToEye);
              float underLid=1.-smoothstep(-1.07,.62,surfaceAngle);
              float socketAO=closeEye*underLid*(.41+.59*smoothstep(-.68,.22,orbitOffset.w));
              totalDiffuse*=1.-socketAO*vec3(.598,.645,.678);
              totalSpecular*=1.-socketAO*.93;
              // The orbital rim returns diffuse light from the cheek under
              // the key. Its opposite side is more sheltered from the sky.
              // Resolve this in the posed head frame, including a mirrored
              // key and a turning head. Keep the lid margin and lashes dark.
              float suborbital=smoothstep(.285,.52,-orbitLocal.y)*
                (1.-smoothstep(.88,1.56,-orbitLocal.y))*
                (1.-smoothstep(.62,1.79,abs(orbitLocal.x)))*
                smoothstep(-.4,.62,orbitLocal.z);
              vec3 panelAxis=directionalLights[0].direction;
              float panelSide=dot(normalize(lateralHead),panelAxis)*orbitLocal.w;
              float exposure=smoothstep(-.56,.63,panelSide);
              float panelPower=min(1.,directionalLights[0].color.r*.25);
              float arc=suborbital*panelPower*skinScatter*(1.-lidShadow);
              totalDiffuse*=1.-.091*(1.-exposure)*arc;
              vec3 returnLight=vec3(.193,.204,.221)*diffuseColor.rgb;
              totalDiffuse+=returnLight*arc*exposure*(.46+.54*smoothstep(-.43,.57,dot(panelAxis,tissueNormal)));
              float hood=smoothstep(.22,.551,shut.a);
              float side=1.-clamp(dot(tissueNormal,isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition)),0.,1.);
              float umbra=max(1.-smoothstep(.028,.28,diffuseColor.r),smoothstep(.0,.48,side));
              totalSpecular*=1.-hood*(.79+.196*umbra);
              totalSpecular*=(1.-.91*creaseContact)*(1.-.997*max(lidShadow,.52*closure));
              // A thin moist layer gives the highest local ridges a
              // narrower reflection than the rough tissue below them.
              if(wetLip>.002){
                vec3 lipEye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
                vec3 lipR=reflect(-lipEye,normal);
                vec3 panel=normalize(directionalLights[0].direction+vec3(.0,.24,.195));
                float crest=pow(max(0.,dot(panel,lipR)),91.);
                float glimmer=smoothstep(.62,.96,labN.a)*smoothstep(.41,.9,normal.z);
                float softKey=dot(directionalLights[0].color,vec3(.22,.31,.06));
                totalSpecular+=directionalLights[0].color*(.33*glimmer*crest*wetLip);
                vec3 low=diffuseColor.rgb*min(.89,.37+.19*softKey);
                totalDiffuse+=max(vec3(0.),low-totalDiffuse)*.415*wetLip;
              }
              // A thick bed of fibres scatters the skin highlight.
              // Alpha in the packed data texture is exposed skin. RGB
              // maps (legacy or clean-shaven) have full skin response.
              #ifdef USE_ROUGHNESSMAP
                totalSpecular*=mix(.18,1.,texelRoughness.a);
              #endif
              vec3 outgoingLight = totalDiffuse*(1.-.045*wetLip) + foldAO*skinPanel(totalSpecular,wetLip)`),e.fragmentShader=`uniform vec4 namedSmile; uniform float closedSmile; uniform float speechLips[8]; uniform sampler2D labialColor; uniform sampler2D labialTangent; uniform vec2 labialEnabled; uniform vec4 labialWeights;
`+e.fragmentShader):as(e,{eyePose:F,lids:ae,narrow:oe,liningMap:D,tearCentre:E,measured:m.measured,curves:m.curves,irisRadius:{value:s?.radius??5.93},irisFill:{value:s?.fill??.16},panelProfile:{value:new t(...s?.panel??[0,0,1,1])},scleraProfile:{value:new P(...s?.sclera??[1,.5,.5])}})});let me=a.onBeforeCompile,he=[`Teeth`,`Tongue`,`Mouth`,`Gingiva`].includes(a.name),ge=o&&e.geometry.hasAttribute(`_tissue`);ge&&(a.defines={...a.defines,TISSUE_TRANSPORT:1}),o&&l&&(a.defines={...a.defines,STRAIN_ATLAS:1}),o&&x&&(a.defines={...a.defines,LOWER_RELIEF:1}),o&&C&&(a.defines={...a.defines,CHEEK_TURN:1}),o&&S&&(a.defines={...a.defines,BROW_TINT:1}),o&&b&&(a.defines={...a.defines,UPPER_RELIEF:1}),o&&c&&(a.defines={...a.defines,ORBITAL_DETAIL:1}),o&&ee&&(a.defines={...a.defines,LABIAL_VOICE:1}),o&&A&&(a.defines={...a.defines,LABIAL_EIGHT:1}),o&&k&&(a.defines={...a.defines,LABIAL_GRID:1}),o&&s?.contact&&(a.defines={...a.defines,LID_CONTACT:1}),a.customProgramCacheKey=()=>a.name+`-v7`+(o&&C?`-roll`:``)+(ee?`-voice`:A?`-eight`:k?`-six`:``)+(o&&c?`-orbital`:``)+(o&&l?`-strain`:``)+(o&&b?`-upper`:``)+(o&&x?`-lower`:``)+(o&&S?`-tint`:``),a.onBeforeCompile=(e,t)=>{if(me.call(a,e,t),ge&&(e.uniforms.tissueMix=u,e.vertexShader=`attribute vec4 _tissue; varying vec4 tissueTransport;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 tissueTransport=_tissue;`)),o&&(Object.assign(e.uniforms,{socketL:f,socketR:p}),e.vertexShader=`uniform vec4 socketL,socketR; varying vec4 orbitOffset,orbitLocal; varying vec3 lateralHead;
`+e.vertexShader.replace(`#include <morphtarget_vertex>`,`#include <morphtarget_vertex>
            vec4 globe=position.x>0.?socketL:socketR;
            vec3 relative=(transformed-globe.xyz)/max(globe.w,1e-7);
            orbitLocal=globe.w>0.?vec4(relative,sign(position.x)):vec4(0.);
            #ifdef USE_SKINNING
              relative=mat3(skinMatrix)*relative;
              lateralHead=normalMatrix*mat3(skinMatrix)*vec3(1.,0.,0.);
            #else
              lateralHead=normalMatrix*vec3(1.,0.,0.);
            #endif
            orbitOffset=globe.w>0.?vec4(normalMatrix*relative,(transformed.x-globe.x)*sign(position.x)/globe.w):vec4(0.,0.,2.,0.);`),e.fragmentShader=`varying vec4 orbitOffset,orbitLocal; varying vec3 lateralHead;
`+e.fragmentShader),e.uniforms.displayMode=ce,e.uniforms.depthCenter=ue,e.fragmentShader=e.fragmentShader.replace(`#include <tonemapping_fragment>`,o||d?cs.replace(`gl_FragColor.rgb=graded;`,`
        vec3 luma=vec3(.2126,.7152,.0722);
        float grey=dot(graded,luma);
        float shoulder=smoothstep(.15,.698,grey);
        // Keep part of the pre-film chromaticity as short wavelengths
        // brighten. Limit the correction in deep shadow and at wet glints.
        vec3 dye=incoming*(grey/max(.003,dot(incoming,luma)));
        vec3 hue=mix(grey+(graded-grey)*1.063,dye,.47*shoulder);
        gl_FragColor.rgb=clamp(hue,vec3(.0),vec3(1.));`):cs),(o||d)&&(e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,ps).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
 tissueNormal=nonPerturbedNormal;`)),a.name===`Lashes`&&(e.fragmentShader=e.fragmentShader.replace(`#include <transmission_fragment>`,`
          totalSpecular=.173*totalSpecular/(1.+totalSpecular*3.);
          totalDiffuse=totalDiffuse*.63+diffuseColor.rgb*.24;`)),a.name===`Lid margin`&&(e.uniforms.lids=ae,e.uniforms.tearCentre=E,e.vertexShader=`attribute float _wetline; varying float wetRing; varying mat3 rimBasis;
`+e.vertexShader.replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
 wetRing=_wetline; rimBasis=normalMatrix*mat3(skinMatrix);`),e.fragmentShader=rs+`uniform vec2 lids; varying float wetRing; varying mat3 rimBasis;
`+e.fragmentShader.replace(`#include <transmission_fragment>`,`
          vec3 V=(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition));
          vec3 L=normalize(directionalLights[0].direction+vec3(.05,.15,.46));
          vec3 R=reflect(-V,normal);
          float broad=pow(max(0.,dot(R,L)),13.);
          float rim=pow(max(0.,dot(R,L)),73.);
          float glaze=pow(max(0.,dot(R,directionalLights[1].direction)),23.);
          float edge=smoothstep(.22,.74,vColor.r);
          totalSpecular=.41*totalSpecular/(1.+totalSpecular*1.24);
          totalSpecular+=vec3(.92,.9,1.)*(broad*.086+rim*1.08+glaze*.211)*edge;
          totalDiffuse=totalDiffuse*.53+diffuseColor.rgb*vec3(.206,.153,.151);
          #ifdef USE_MAP
            vec2 socket=vec2(36.,-18.)*(vec2(fract(2.*vMapUv.x),vMapUv.y)-.5);
            float nasal=1.-smoothstep(-11.82,-8.35,socket.x+.139*socket.y);
            float blink=mix(lids.y,lids.x,step(.5,vMapUv.x));
            float light=smoothstep(-4.3,-1.05,socket.y);
            float lower=1.-smoothstep(-2.28,.71,socket.y);
            float outer=smoothstep(7.5,12.25,socket.x);
            float film=lower*(1.-nasal)*(.58+.42*edge)*(1.-outer);
            vec3 lining=texture2D(map,vMapUv).rgb;
            totalDiffuse=mix(totalDiffuse*.84,diffuseColor.rgb*(.721-.13*light),nasal);
            totalDiffuse=mix(totalDiffuse,lining*vec3(.894,.91,.915)+.016,film);
            totalDiffuse=mix(totalDiffuse,lining*vec3(.69,.49,.5),outer*.38);
            // Blend the inner return toward the colour of the conjunctiva.
            // At a shallow viewing angle more of this return is exposed.
            vec3 localView=normalize(transpose(rimBasis)*V);
            float across=localView.x*mix(-1.,1.,step(.5,vMapUv.x));
            float folded=smoothstep(2.,2.74,wetRing)*smoothstep(.11,.77,across);
            float orbital=1.-smoothstep(-11.25,-6.9,socket.x);
            float junction=(.29+.71*folded)*smoothstep(1.71,2.43,wetRing);
            float lineShadow=smoothstep(-.56,2.48,2.4-.026*socket.x*socket.x-socket.y);
            vec3 shell=vec3(.412,.314,.286)*(.52+.56*lineShadow);
            float tissue=smoothstep(-13.1,-8.7,socket.x+.31*socket.y);
            vec3 tear=mix(lining*(.76+.18*lineShadow),shell,.77*tissue+.20);
            totalDiffuse=mix(totalDiffuse,tear,orbital*junction);
            // At a turn the red tissue under the lid is exposed. Use
            // the measured lining as the local chromatic bounce.
            float exposed=smoothstep(.22,.80,abs(across));
            float depthFold=smoothstep(.09,1.98,wetRing);
            float corner=max(orbital,outer);
            vec3 junctionTint=lining*vec3(.72,.58,.52)+vec3(.025,.008,.006);
            totalDiffuse=mix(totalDiffuse,junctionTint,
                             exposed*depthFold*(.42+.43*corner)*(1.-.44*film));
            totalSpecular*=.26*(1.-outer);
            // A rounded tear meniscus moves with the two skin boundaries.
            // Integrate the narrow reflection across a display pixel.
            vec3 H=normalize(transpose(rimBasis)*(L+V));
            float ripple=.5*sin(socket.x*2.39+1.79*H.z)+.5*sin(socket.x*4.51-.72*H.x);
            float distanceToCrest=wetRing-1.42-.26*H.y-.083*ripple;
            float ww=.396+.57*fwidth(distanceToCrest);
            float ridge=exp(-pow(abs(distanceToCrest/ww),2.))*(.37/ww);
            float flux=clamp(directionalLights[0].color.r*.30,.065,1.);
            float lateral=H.x*mix(-1.,1.,step(.5,vMapUv.x));
            float window=socket.x+5.25-lateral*7.5;
            float arc=exp(-window*window*.052)+.085*exp(-socket.x*socket.x*.006);
            float facing=smoothstep(.15,.83,H.z);
            totalSpecular+=vec3(1.78,1.56,1.47)*ridge*flux*arc*film*facing*(.72+.54*ripple);
            float wound=smoothstep(1.45,2.77,wetRing)*film;
            totalDiffuse+=vec3(.068,.055,.055)*wound;
            totalSpecular+=film*(.031+.026*sin(5.3*socket.x))*(rim+glaze);
            totalSpecular+=tearReflection(socket,L,V,mix(-1.,1.,step(.5,vMapUv.x)))*nasal*flux;
            // Continuous meniscus from facing dermis to the scleral return.
            float lacrimal=1.-smoothstep(-9.,-5.8,socket.x);
            float medialGate=lacrimal*smoothstep(.06,.53,across);
            // The tear lake is cupped. At a turn, the narrow line at
            // the sclera widens toward the lower corner and tapers
            // beneath the upper margin. Move the crest with the lid.
            float exposedHeight=socket.y+.25*blink+.07*(socket.x+9.);
            float tearOpen=1.-smoothstep(-2.39,1.08,exposedHeight);
            float bridge=smoothstep(.05,.81,across)*tearOpen;
            float arcDepth=.32*smoothstep(.44,2.,wetRing)+.68*smoothstep(2.16-.17*bridge,2.69-.39*bridge,wetRing);
            float crestArea=smoothstep(-.18,3.98,2.9-.011*socket.x*socket.x-socket.y);
            vec3 liningRoot=lining*vec3(.225,.148,.142)+vec3(.014,.004,.004);
            vec3 scleraGlow=vec3(.168,.127,.104)*(.181+.72*crestArea)*(.79+.37*flux);
            scleraGlow+=vec3(.118,.101,.092)*bridge*bridge;
            liningRoot*=mix(.68,1.12,tearOpen);
            vec3 gradient=mix(liningRoot,scleraGlow,smoothstep(.10,.99,arcDepth));
            totalDiffuse=mix(totalDiffuse,gradient,medialGate);
            totalSpecular*=1.-.98*medialGate;
            float bead=exp(-pow(abs((wetRing-2.21+.047*ripple)/.126),2.));
            totalSpecular+=vec3(.122,.108,.094)*medialGate*bead*bridge*flux*(.54+.46*ripple);
            // The lower wet return loses the panel as it turns into
            // shadow under the globe. Keep the rounded specular crest.
            float returnAngle=smoothstep(.36,.925,across);
            float lidShadow=lower*returnAngle*(1.-medialGate);
            float endWall=smoothstep(1.05,2.38,wetRing);
            float diffuseArc=.68-.22*endWall+.13*ridge;
            vec3 liningBounce=lining*vec3(.69,.49,.468)*diffuseArc;
            totalDiffuse=mix(totalDiffuse,liningBounce,.72*lidShadow);
            totalSpecular*=1.-.73*lidShadow;
            totalSpecular*=(1.-.995*smoothstep(.13,.74,blink));
            totalDiffuse*=(1.-.68*smoothstep(.45,.945,blink));
          #else
            totalDiffuse*=vec3(1.,.86,.846);
          #endif`)),he){let t=a.name===`Teeth`,n=a.name===`Tongue`,r=a.vertexColors?a.name===`Mouth`?`.16*vColor.r`:t?`vColor.g`:n?`vColor.r`:`.92*vColor.r`:`0.0`,i=t?`0.53`:n?`0.39`:a.name===`Mouth`?`0.16`:`0.47`,o=n?`.32`:t?`1.`:`.7`,s=n?`
              vec3 stain=texture2D(map,vMapUv).rgb;
              // Sample the raised papillae relative to nearby mucosa. Absolute
              // pigment is different for each subject and is a poor wetness cue.
              float meanR=texture2D(map,vMapUv,3.8).r;
              float deltaPigment=(stain.r-meanR)/(.18+meanR);
              float drop=smoothstep(.044,.183,deltaPigment);
              float films=smoothstep(.06,.232,vMapUv.x)*(1.-smoothstep(.78,.93,vMapUv.x));
              float forward=smoothstep(.225,.766,vMapUv.y);
              float groove=(vMapUv.x-.5-.006*sin(vMapUv.y*22.))/.021;
              float cleft=exp(-groove*groove)*(1.-smoothstep(.57,.846,vMapUv.y));
              vec3 high=normalize(directionalLights[0].direction+vec3(-.086,.81,-.44));
              float lobe=pow(max(0.,dot(R,high)),24.);
              float gloss=pow(max(0.,dot(R,high)),119.);
              float layer=smoothstep(.51,.88,normal.z)*smoothstep(.1,.49,normal.y);
              float surface=smoothstep(.19,.62,vMapUv.y)*(1.-smoothstep(.81,.928,vMapUv.y));
              float islands=smoothstep(.35,.68,vMapUv.y)*smoothstep(.043,.13,abs(vMapUv.x-.5));
              float wetness=surface*films*(.019+drop*drop*(.34+2.42*islands)+gloss*.198);
              vec3 reflected=directionalLights[0].color*wetness*(lobe+.042*layer)*aperture;
              totalSpecular=totalSpecular/(1.+totalSpecular*2.1)*(.73+drop*7.1)+reflected;
              totalDiffuse*=vec3(.956,1.157,1.223)*(.165+1.313*forward)*(1.-.67*cleft);`:``,c=t?`1.0`:n?`.38`:`.85`,l=a.name===`Mouth`?`vec3(.39,.22,.21)`:n?`vec3(.225,.151,.166)`:t?`vec3(.124,.087,.063)`:`vec3(.24,.09,.089)`;e.uniforms.aperture=le,e.fragmentShader=`uniform float aperture;
`+e.fragmentShader.replace(`#include <transmission_fragment>`,`
             vec3 R=reflect(-(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition)),normal);
             vec3 source=normalize(directionalLights[0].direction+vec3(0.,-.004,.71));
             vec3 delta=R-source;
             float beam=exp(-dot(delta*vec3(78.,169.,56.),delta));
             float soft=pow(max(0.,dot(R,source)),24.);
             float secondary=pow(max(0.,dot(R,directionalLights[1].direction)),75.);
             vec3 wet=directionalLights[0].color*(beam*.473+soft*.081)*${c}
                       +directionalLights[1].color*secondary*.093;
             vec3 delta2=R-normalize(source+vec3(-.25,.148,.04));
             float edge=exp(-dot(delta2*vec3(270.,38.,53.),delta2));
             vec3 sheen=directionalLights[0].color*edge*.29*${o};
             vec3 spec=totalSpecular*${i};
             totalSpecular=(spec/(1.+spec*2.75)+wet+sheen)*${r}*aperture;
             ${s}
             totalDiffuse=(totalDiffuse+diffuseColor.rgb*${l})*aperture;`)}(o||he)&&$o(e,O,a.name);let n=o?`
        if(displayMode==3) gl_FragColor.rgb=normalize(transpose(tbn)*normal)*.5+.5;
        if(displayMode==4){
          vec4 region=abs((a+b+c+d)*.25-vec4(.502))*4.3;
          #ifdef UPPER_RELIEF
            if(vNormalMapUv.y>=.58) region.r=0.;
            float eyeRegion=smoothstep(.046,.089,abs(vMapUv.x-.5))*smoothstep(.405,.466,vMapUv.y);
            float browRegion=1.-smoothstep(.371,.447,vMapUv.y);
            vec3 tint=vec3((1.-eyeRegion)*(1.-browRegion),eyeRegion,browRegion);
            region.rgb=max(region.rgb,tint*abs(upperPressure)*3.2);
          #endif
          region.a=max(region.a,abs(pressure-upperPressure)*3.2);
          gl_FragColor.rgb=vec3(.08,.1,.11)+vec3(1.,.34,.16)*region.r+
            vec3(.19,.9,.72)*region.g+vec3(.18,.51,1.)*region.b+vec3(.89,.46,1.)*region.a;
        }`:`if(displayMode==3)gl_FragColor.rgb=vec3(.5,.5,1.);if(displayMode==4)gl_FragColor.rgb=vec3(.065,.08,.09);`;e.fragmentShader=`uniform int displayMode; uniform float depthCenter;
`+e.fragmentShader.replace(`#include <colorspace_fragment>`,`
          if(displayMode==1) gl_FragColor.rgb=diffuseColor.rgb;
          #include <colorspace_fragment>
          if(displayMode==2) gl_FragColor.rgb=normal*.5+.5;
          if(displayMode==5) gl_FragColor.rgb=vec3(.65,.87,.82);
          if(displayMode==6) gl_FragColor.rgb=vec3(.09+.9*(1.-smoothstep(-.055,.111,vViewPosition.z-depthCenter)));
          if(displayMode==7){
            vec3 clayN=normalize(nonPerturbedNormal);
            // Use the live rig directions while keeping the diagnostic
            // material independent of pigment and tangent-map detail.
            float key=max(0.,dot(clayN,directionalLights[0].direction));
            float fill=max(0.,dot(clayN,directionalLights[1].direction));
            float rim=pow(1.-clamp(clayN.z,0.,1.),3.);
            gl_FragColor.rgb=vec3(.97,.91,.84)*(.25+.68*key+.13*fill)+vec3(.18,.22,.26)*rim;
          }
          ${n}
        `)}});function pe(e){ce.value=e;for(let[,t]of se)t.wireframe=e===5}return{trace:O,orbit:m,cache:se,tissueMix:u,ocularFlex:h,namedSmile:j,closedSmile:ne,speechLips:te,strainWeights:w,strainDetail:T,upperLeft:g,upperRight:_,holdLeft:v,holdRight:y,expression:M,scatter:N,reflection:re,foldResponse:ie,lids:ae,view:pe,debug:ce,aperture:le,eyePose:F,narrow:oe,comparison:I,divider:L,depthCenter:ue,labialEnabled:de,labialWeights:fe}}function _s(e){let n=new Re({vertexColors:!0,roughness:.88,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0}),r={value:new t};return n.onBeforeRender=e=>e.getCurrentViewport(r.value),n.customProgramCacheKey=()=>e?`filament-curved`:`filament`,n.onBeforeCompile=t=>{t.uniforms.viewRect=r,t.vertexShader=`attribute vec4 spread; varying vec2 band; uniform vec4 viewRect;
`+t.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 centre=projectionMatrix*modelViewMatrix*vec4(position-spread.xyz,1.);
        vec2 radius=(gl_Position.xy/gl_Position.w-centre.xy/centre.w)*viewRect.zw*.5;
        float width=length(radius);
        band=vec2(spread.w*(width+1.),width);
        gl_Position.xy+=2.*radius/max(width,.0001)*gl_Position.w/viewRect.zw;`),t.fragmentShader=`varying vec2 band;
`+t.fragmentShader.replace(`#include <normal_fragment_begin>`,J.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`vec3 outgoingLight = totalDiffuse + totalSpecular`,`vec3 outgoingLight = totalDiffuse + totalSpecular*.18`).replace(`#include <opaque_fragment>`,`
        diffuseColor.a*=smoothstep(-1.,1.,band.x+band.y)-smoothstep(-1.,1.,band.x-band.y);
        #include <opaque_fragment>`),e&&(t.vertexShader=`attribute vec4 fibre; varying vec4 shaft;
`+t.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          vec3 across=normalize(spread.xyz)*spread.w;
          vec3 axis=fibre.x*cross(across,normal)+fibre.y*across+fibre.z*normal;
          shaft=vec4(normalMatrix*axis,fibre.w);`),t.fragmentShader=`varying vec4 shaft;
`+t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          vec3 along=shaft.xyz*inversesqrt(max(1.e-8,dot(shaft.xyz,shaft.xyz)));
          vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
          vec3 tube=eye-along*dot(along,eye);
          float facing=smoothstep(.04,.4,length(tube));
          normal=normalize(normal+2.25*shaft.w*facing*tube);`))},n}function vs(e,t,n,r){let{beard:i,resources:a}=n,o=e.geometry.index.array,s=i.count,c=i.format===3,l=c?16:12,u=e.skeleton.boneInverses[e.skeleton.bones.indexOf(t)];if(!u||!Number.isInteger(s)||s<1||![1,2,3].includes(i.format)||r.byteLength!==s*l*4||i.mesh!==a[`lod0.glb`]||i.sha256!==a[i.file])throw new zt(`Beard belongs to a different face`);let d=u.clone().multiply(e.bindMatrix),f=new Float32Array(r),p=n.ipd/n.pupilSpanMm,m=new Map,h=[],g=[],_=i.format>=2?new Float64Array(2*s):null,v=new P,y=v.clone(),b=v.clone(),x=v.clone(),S=v.clone(),C=v.clone(),w=v.clone(),T=new z,E=new ct(new Float32Array(24*s),3),D=new ct(new Float32Array(24*s),3),O=new ct(new Float32Array(32*s),4),k=new ct(new Float32Array(24*s),3),ee=c?new ct(new Int8Array(32*s),4,!0):null,A=new V;if(f.some(e=>!Number.isFinite(e))||!(p>0))throw new zt(`Invalid beard`);for(let t=0;t<s;t++){let r=l*t,i=f[r];if(!Number.isInteger(i)||i<0||i*3+2>=o.length||f[r+1]<-1e-5||f[r+2]<-1e-5||f[r+1]+f[r+2]>1.00001||Math.abs(Math.hypot(f[r+3],f[r+4])-1)>.001||f[r+5]<=0||f[r+5]>5||Math.abs(f[r+6])>.3||f[r+7]<0||f[r+7]>.6||f[r+8]<=0||f[r+8]>.15||Math.min(f[r+9],f[r+10],f[r+11])<0||Math.max(f[r+9],f[r+10],f[r+11])>255)throw new zt(`Invalid beard root`);if(c){let e=Math.hypot(f[r+12],f[r+13],f[r+14]);if(e>.25*n.pupilSpanMm+1e-4||f[r+14]<0||Math.abs(f[r+15])>.19*e+1e-4)throw new zt(`Invalid free beard end`);for(let n=0;n<=3;n++){let i=n/3,a=f[r+5],o=.68+.64*i;w.set(a+o*f[r+12],2*i*a*f[r+6]+o*f[r+13]+4*(1-2*i)*f[r+15],a*(1.4-i)*f[r+7]+o*f[r+14]).normalize();let s=Math.min(1,e/a)*(.44+.56*i);for(let e=0;e<=1;e++)ee.setXYZW(8*t+2*n+e,w.x,w.y,w.z,s)}}for(let t=0;t<3;t++){let n=o[i*3+t];m.has(n)||m.set(n,new P().fromBufferAttribute(e.geometry.attributes.position,n).applyMatrix4(d)),h.push(m.get(n))}if(_){let e=h[3*t];v.subVectors(h[3*t+1],e),y.subVectors(h[3*t+2],e);let n=b.crossVectors(v,y).length();if(!(n>0))throw new zt(`Degenerate facial hair anchor`);_[t*2]=n/v.lengthSq(),_[t*2+1]=v.dot(y)/v.lengthSq()}A.fromArray(f,r+9).multiplyScalar(1/255).convertSRGBToLinear();for(let e=0;e<8;e++)k.setXYZ(8*t+e,A.r,A.g,A.b);for(let e=8*t;e<8*t+6;e+=2)g.push(e,e+1,e+2,e+2,e+1,e+3)}T.setIndex(g),T.setAttribute(`position`,E),T.setAttribute(`normal`,D),T.setAttribute(`spread`,O),T.setAttribute(`color`,k),ee&&T.setAttribute(`fibre`,ee);let te=_s(c),j=new B(T,te);j.name=`Beard`,j.frustumCulled=!1,t.add(j);let ne=new Float64Array(e.morphTargetInfluences.length).fill(NaN),M=!0;function N(){if(!j.visible)return;let t=e.morphTargetInfluences;if(M||t.some((e,t)=>e!==ne[t])){M=!1,ne.set(t);for(let[t,n]of m)B.prototype.getVertexPosition.call(e,t,n).applyMatrix4(d);for(let e=0;e<s;e++){let t=h[3*e],n=h[3*e+1],r=h[3*e+2],i=l*e;v.subVectors(n,t),y.subVectors(r,t),x.copy(t).addScaledVector(v,f[i+1]).addScaledVector(y,f[i+2]),b.crossVectors(v,y).normalize(),_&&(y.addScaledVector(v,-_[e*2+1]).cross(b),v.multiplyScalar(_[e*2]).add(y)),v.normalize(),y.crossVectors(b,v),S.copy(v).multiplyScalar(f[i+3]).addScaledVector(y,f[i+4]),C.crossVectors(b,S);for(let t=0;t<=3;t++){let n=t/3,r=p*f[i+5]*n;if(w.copy(x).addScaledVector(S,r).addScaledVector(C,r*n*f[i+6]).addScaledVector(b,r*(1.4-.5*n)*f[i+7]),c){let e=p*n*(.68+.32*n);w.addScaledVector(S,e*f[i+12]).addScaledVector(C,e*f[i+13]+p*4*n*(1-n)*f[i+15]).addScaledVector(b,e*f[i+14])}for(let r=0;r<=1;r++){let a=8*e+2*t+r,o=(.5-r)*p*f[i+8]*(1-.9*n);E.setXYZ(a,w.x+o*C.x,w.y+o*C.y,w.z+o*C.z),O.setXYZW(a,o*C.x,o*C.y,o*C.z,1-2*r),D.setXYZ(a,b.x,b.y,b.z)}}}E.needsUpdate=D.needsUpdate=O.needsUpdate=!0}}return N(),{mesh:j,update:N,dispose(){j.removeFromParent(),T.dispose(),te.dispose()}}}var ys=[`Beauty`,`Albedo`,`Normals`,`Tangent`,`Creases`,`Wire`,`Depth`,`Clay`],bs={Study:[2.24,1.137,.617,.529,1.752,1.072],Studio:[4.339,.792,.423,.424,.87,1.072],Raking:[3.9,.18,1.3,.28,.4,1.2],Soft:[1.65,1.05,.82,.95,1.42,1.1]},xs=Math.PI/180;new P;async function Ss(e,t=0,hasMSAA=false){let n=`/thrum-characters/characters/`+e+`/`,r=new Et,i=await fetch(n+`asset.json`,{cache:`no-cache`}).then(e=>e.json());i.levels[t]||(t=Number(Object.keys(i.levels)[0]??0));let a=e=>Vt(r,n,e,i.resources),[o,s,c,l,d,f]=await Promise.all([Bt(n,`lod`+t+`.glb`,i.resources).then(e=>new la().parseAsync(e,n)),a(`wrinkles.png`),a(`blink.png`),i.lipAtlas?Promise.all([i.lipAtlas.albedo,i.lipAtlas.normal].map(a)):[],t===0&&i.orbitalAtlas?a(i.orbitalAtlas.file):null,i.strainAtlas?a(i.strainAtlas.file):null]);Ht(i,l,f,d);let p=o.scene;s.flipY=c.flipY=!1,c.colorSpace=u;let m=[`Mouth`,`Tongue`,`Gingiva`,`Teeth`];p.traverse(e=>{if(!e.isMesh)return;let t=m.indexOf(e.material.name);t>=0&&(e.renderOrder=t-m.length),e.castShadow=![`Iris`,`Teeth`,`Gingiva`,`Tongue`,`Mouth`,`Lashes`].includes(e.material.name),e.receiveShadow=![`Teeth`,`Tongue`,`Gingiva`,`Mouth`].includes(e.material.name)});for(let[e,t]of[[`Left`,1],[`Right`,-1]]){let n=p.getObjectByName(e+`Arm`),r=p.getObjectByName(e+`ForeArm`);n&&(n.rotation.z=-t*.51),r&&(r.rotation.x=.47)}let h=p.getObjectByName(`Face`),g=p.getObjectByName(`Groom`),_=h.material.map,v=new Map;l.forEach((e,t)=>{e.flipY=!1,e.colorSpace=t===0?u:``,e.anisotropy=4}),d&&(d.flipY=!1,d.colorSpace=``,d.anisotropy=4),f&&(f.flipY=!1,f.colorSpace=``,f.userData.turn=i.strainAtlas.turn,f.anisotropy=4);let y=gs(p,s,c,l,i.oralLight,i.orbital,i.ocular,d,f,hasMSAA),b=t===0&&i.beard?vs(h,p.getObjectByName(`Head`),i,await Bt(n,i.beard.file,i.resources)):null,x=0;function S(e){if(!e)return Promise.resolve(_);if(!v.has(e)){let o=e===`combined`&&t>0&&i.sizes?.[t]?`-lod`+t:``,s=(e.startsWith(`coverage-`)?`process/`:`surfaces/`)+e+o+`.jpg`,c=(e===`combined`?a(s):r.loadAsync(n+s)).then(n=>{let r=e===`combined`&&i.sizes?.[t];if(r&&(n.image.width!==r||n.image.height!==r))throw new zt(`Wrong skin resolution in `+s);return n.flipY=!1,n.colorSpace=u,n.anisotropy=8,n}).catch(t=>{throw v.get(e)===c&&v.delete(e),t});v.set(e,c)}return v.get(e)}async function C(e=`combined`,t=!1,n=`combined`){let r=++x,a=i.surfaces||[],o=[`coverage-front`,`coverage-angle`,`coverage-side`,`coverage-rear`].includes(e)||a.includes(e)?e:a[0],s=a.includes(n)?n:a[0],[c,u]=await Promise.all([S(t&&o===`combined`?null:o),S(s)]);if(r===x){h.material.map=c,b&&(b.combined=o===`combined`),y.comparison.value=u,y.labialEnabled.value.set(+(o===`combined`&&l.length>0),+(s===`combined`&&l.length>0)),g&&(g.visible=t||!o);for(let[e,t]of v)e!==o&&e!==s&&(v.delete(e),t.then(e=>e.dispose(),()=>{}))}}await C();function w(){b?.dispose(),++x;let e=new Set([s,c,_,...l]);d&&e.add(d),f&&e.add(f);for(let[t,n]of y.cache){for(let t of Object.values(n))t?.isTexture&&e.add(t);n.dispose(),t.geometry.dispose(),t.skeleton?.dispose()}for(let t of e)t.dispose();for(let e of v.values())e.then(e=>e.dispose(),()=>{});v.clear()}return{id:e,level:t,info:i,obj:p,gltf:o,face:Lt(p),surface:y,appearance:C,dispose:w,beard:b,eyes:new P(...i.eye),expressive:i.subject.performance!==`quiet`}}var Cs=class{constructor(e,t=!1,n=null){this.canvas=e,this.test=t,this.active=null,this.resources=new Map;let r=this.gl=new aa({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:t,powerPreference:`high-performance`});r.toneMapping=6,r.shadowMap.enabled=!0,r.shadowMap.type=1,this.stage=new We,this.autoLens=!n&&!t;let i=n?Te.clamp(+n||110,35,180):t?12/Math.tan(13*xs):110;this.camera=new c(2*Math.atan(12/i)/xs,1,.005,45);let a=this.controls=new Ro(this.camera,e);a.minDistance=.088,a.maxDistance=32,a.zoomSpeed=.84,a.rotateSpeed=.55,a.addEventListener(`start`,()=>{this.flight=null,this.aligned=null,this.onPreset=!1}),this.rig=new O,this.stage.add(this.rig),this.lamps=[[2.86,2.64,4.4,0xffefe3],[-3,1,2,0xe3eeff],[-3,2,-3,0xfff1de],[2,.4,-1.7,0xa7c8ff]].map(([e,t,n,r],i)=>{let a=new s(r);return a.position.set(e,t,n),this.rig.add(a,a.target),i||(a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-.29,right:.29,top:.27,bottom:-.31,near:3.85,far:7.8}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-17e-5,a.shadow.normalBias=67e-5,a.shadow.radius=3.1,a.shadow.intensity=.79),a}),this.bounce=new N(0xfffaf7,0xf7f5fa),this.stage.add(this.bounce),this.light(`Studio`,0),this.resize()}light(e,t){let n=e===`Capture`,r=e===`Study`,i=n&&this.active?.info.captureLight,a=i?.side===-1?-1:1,o=Object.values(i?.rightMinusLeft||{}).filter(Number.isFinite).map(Math.abs).sort((e,t)=>e-t),s=o.length>=2?o[Math.floor(o.length/2)]:0,c=i?Te.smoothstep(s,13,57)*(i.confidence||0):0,l=n?bs.Studio.map((e,t)=>Te.lerp(e,[3.98,.22,.43,.45,1.235,1.072][t],c)):bs[e];this.lamps.forEach((e,t)=>{e.intensity=l[t]});let u=this.lamps[0],d=n||e===`Studio`;this.lamps[1].position.x=-3*a,this.lamps[2].position.x=-3*a,this.lamps[3].position.x=2*a,r?(u.position.set(.533,.41,1).setLength(Math.hypot(2.86,2.64,4.4)),u.color.setRGB(1,.74,.66)):d?(u.position.set(a*(.857+.138*c),.67-.16*c,1).setLength(Math.hypot(2.86,2.64,4.4)),u.color.setRGB(1,.861+.002*c,.758+.056*c)):(u.position.set(2.86,2.64,4.4),u.color.setHex(0xffefe3)),u.shadow.intensity=r?.647:d?.878-.247*c:.79,this.panelEnergy=r?.54:d?1.358:1,this.active&&(this.active.surface.reflection.value=this.panelEnergy),this.bounce.intensity=l[4],this.gl.toneMappingExposure=l[5],this.rig.rotation.y=t*xs}resize(e=0,t=0,n=innerWidth,r=innerHeight,i=0,a=null){this.portraitRoom=a,this.gl.setPixelRatio(this.test?1:Math.min(devicePixelRatio,1.65,Math.sqrt(235e4/((n+i)*r)))),this.gl.setSize(n+i,r),this.camera.setViewOffset(n,r,Math.round(e),Math.round(t),n,r),this.camera.updateProjectionMatrix()}async acquire(e,t){let n=e+`:`+t;this.resources.has(n)||this.resources.set(n,Ss(e,t,this.gl.capabilities.samples>1));let r=this.resources.get(n);try{let e=await r;return this.resources.get(n)===r&&(this.resources.delete(n),this.resources.set(n,r)),e}catch(e){throw this.resources.get(n)===r&&this.resources.delete(n),e}}trim(){for(let[e,t]of this.resources){if(this.resources.size<=2)break;e!==this.current&&(this.resources.delete(e),t.then(e=>{e!==this.active&&e.dispose()},()=>{}))}}async partner(e){if(e===this.active.id)throw Error(`Choose a different comparison subject`);let t=await this.acquire(e,0);return this.trim(),await t.appearance(`combined`,!1),t.surface.divider.value=-1,t}async load(e,t=0){let n=e+`:`+t,r=this.request=Symbol(n),i;try{i=await this.acquire(e,t)}catch(e){if(this.request===r)throw e;return}if(this.request===r){if(this.active&&this.stage.remove(this.active.obj),this.active=i,this.current=n,this.autoLens){let e=i.info.subject.faceOnly?160:110;this.camera.fov=2*Math.atan(12/e)/xs,this.camera.updateProjectionMatrix()}return i.surface.reflection.value=this.panelEnergy,this.trim(),this.rig.position.copy(i.eyes),this.stage.add(i.obj),this.home=i.eyes.clone().add(new P(0,-.013,0)),this.preset(this.shot||`Face`,!1),i}}preset(e,t=!0){this.shot=e;let n=this.active;if(!n)return;let r=n.info.subject.height,i=Math.max(1,this.canvas.clientWidth-2*(this.camera.view?.offsetX||0)),a=this.canvas.clientHeight/i,o=Te.smoothstep(a,1.26,1.94),s=e===`Portrait`?n.info.subject.faceOnly?.736:.603:.79,c=Math.max(1,s*a),l=n.info.framing||{},u=l.faceDistance||.601,d=l.centerY??-.012,[f,p,m]=l.mouth||[0,-.062,.018],h=e===`LeftEar`?1:-1,g=n.hair?.profile.ears?.[+(h>0)]||[h*.073,-.02,-.082],_=n.hair?.profile.gather,v={Portrait:n.info.subject.faceOnly?[0,d+.007,0,u*.916,0]:[0,-.023,0,.92,0],Face:[0,d,0,u*(n.info.subject.faceOnly?.845:1),-.075],Eyes:[0,-.001,.01,l.eyeDistance||.245,0],Mouth:[f,p,m,l.mouthDistance||.23,0],Brow:[0,.017,.007,.28,.17],Profile:[0,d,l.pivotZ??-.056,u,Math.PI/2],Rear:[0,d,l.pivotZ??-.056,u,Math.PI],Turn:[0,d,l.pivotZ??-.063,.963*u,this.controls.getAzimuthalAngle()],Hairline:[0,.05,.005,.331,-.36],LeftEar:[g[0],g[1]+.014,g[2]+.01,.318,1.52],RightEar:[g[0],g[1]+.014,g[2]+.01,.318,-1.52],Crown:[0,.081,g[2]-.007,.51,Math.PI,.97],Temple:[Math.abs(g[0]),g[1]-.02,g[2]+.021,.39,.04],Nape:[0,g[1]-.037,g[2]-.072,.51,2.1],Gather:_?[..._.center,Te.clamp(_.radius*9.5,.31,.67),_.yaw]:[0,g[1]-.037,g[2]-.072,.51,Math.PI],Full:[0,r*.497-n.eyes.y,-n.eyes.z,2.49*r,.19]}[e];if(n.hair?.visible){if([`Rear`,`Profile`,`Turn`].includes(e)){let e=n.hair.bounds;if(e){let t=e.getCenter(new P).sub(n.eyes),r=e.getSize(new P);v[1]=t.y,v[2]=t.z;let i=Math.max(r.y,r.z,r.x);v[3]=Math.max(v[3],1.16*i/(2*Math.tan(13*xs)))}else v[1]+=.008,v[3]*=1.16}e===`Portrait`&&n.info.subject.faceOnly&&(v[1]+=.012,v[3]*=1.17)}let[y,b,x,S,C,w=0]=v,T=e===`Portrait`||e===`Face`?-Math.tan(C)*(l.pivotZ??-.056)*o:0,E=n.eyes.clone().add(new P(y+T,b,x)),D=Math.tan(13*xs)/Math.tan(this.camera.fov*xs*.5),O=new P(Math.sin(C)*Math.cos(w),Math.sin(w),Math.cos(C)*Math.cos(w)).multiplyScalar(S*D*c);if(e===`Portrait`&&n.info.subject.faceOnly&&this.portraitRoom){let{top:e,bottom:t}=this.portraitRoom,r=2*Math.tan(this.camera.fov*xs*.5),i=r*(.5-e),a=r*(.5-t),o=n.obj.getObjectByName(`Face`).geometry.attributes.position,s=O.clone().normalize(),c=-1/0,l=1/0;for(let e=0;e<o.count;e++){let t=o.getY(e),n=(o.getX(e)-E.x)*s.x+(o.getZ(e)-E.z)*s.z;c=Math.max(c,t+i*n),l=Math.min(l,t-a*n)}n.hair?.visible&&(c=Math.max(c,n.hair.bounds?.max.y??c+.031));let u=Math.max(O.length(),(c-l)/(i+a));O.setLength(u),E.y=.5*(c+l+u*(a-i))}this.fly(E,O,t),this.onPreset=!0}skinView(e){let t=this.active.eyes.clone().add(new P(...e.offset)),n=e.angle*xs,r=e.height*Math.max(1,.86/this.camera.aspect)/(2*Math.tan(this.camera.fov*xs*.5));this.fly(t,new P(Math.sin(n),0,Math.cos(n)).multiplyScalar(r),!1),this.onPreset=!1}saveCamera(){return{target:this.controls.target.clone().sub(this.active.eyes),offset:this.camera.position.clone().sub(this.controls.target),shot:this.shot,onPreset:this.onPreset}}restoreCamera(e){this.shot=e.shot,this.fly(e.target.clone().add(this.active.eyes),e.offset,!1),this.onPreset=e.onPreset}registerView(e,t,n,r=!0){let i=this.camera;if(i.fov=Math.atan(n/8)*360/Math.PI,i.updateProjectionMatrix(),this.fly(e,new P(Math.sin(t),0,Math.cos(t)).multiplyScalar(4),!1),!r)return;let a=n*i.aspect*.5,o=n*.5,s=this.aligned=new le(-a,a,o,-o,.05,9);s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.updateMatrixWorld()}fly(e,t,n){this.onPreset=!1,this.aligned=null;let r=this.controls,i=this.camera;if(this.flight=null,n){let n=new h().setFromVector3(i.position.clone().sub(r.target)),a=new h().setFromVector3(t);a.theta=n.theta+Math.atan2(Math.sin(a.theta-n.theta),Math.cos(a.theta-n.theta)),this.flight={start:performance.now(),from:n,focus:r.target.clone(),to:a,target:e}}else r.target.copy(e),i.position.copy(e).add(t),r.update()}turn(e=0,t=.61,n=0){this.fly(this.home,new P(t*Math.sin(e),n,t*Math.cos(e)),!1)}orbitAt(e){let t=this.camera.position,n=this.controls.target,r=Math.hypot(t.x-n.x,t.z-n.z);t.set(n.x+Math.sin(e)*r,t.y,n.z+Math.cos(e)*r),this.controls.update()}pose(e,t){this.fly(new P(0,e,0),new P(0,0,t),!1)}debug(e){this.active.surface.view(ys.indexOf(e)),this.active.beard&&(this.active.beard.beauty=e===`Beauty`)}apply(e,t,n=1,r=1){let{face:i,surface:a,obj:o}=this.active;e=Mt(e),i.apply(e);let s=this.active.beard;s&&(s.mesh.visible=s.combined&&s.beauty!==!1,s.update());let c=a.trace?.update(e);a.orbit.update(e),a.lids.value.set(e.eyeBlinkLeft||0,e.eyeBlinkRight||0);let l=((e.mouthSmileLeft||0)+(e.mouthSmileRight||0))*.5,u=e.jawOpen||0,d=Math.max(e.mouthFunnel||0,e.mouthPucker||0);a.labialWeights.value.set(e.mouthSmileLeft||0,e.mouthSmileRight||0,Te.smoothstep(u,.22,.53),d),a.aperture.value=c??(.19+.837*Te.smoothstep(u+.398*l,.015,.529))*(1-.73*d),Pt(o,e,t,r,this.active.info.ocular?.gaze,this.active.info.ocular?.pitchByPose);let f=o.getObjectByName(`EyeLeft`).rotation,p=o.getObjectByName(`EyeRight`).rotation;a.eyePose.value.set(f.y,-f.x,p.y,-p.x);let m=t=>(e[`eyeSquint`+t]||0)+.46*(e[`cheekSquint`+t]||0)-.81*(e[`eyeWide`+t]||0);a.narrow.value.set(m(`Left`),m(`Right`));let h=t=>.74*(e[`mouthSmile`+t]||0)+.29*m(t);a.ocularFlex.value.set(h(`Left`),h(`Right`)),a.closedSmile.value=e.__closedSmile||0;let g=this.active.info.lipAtlas?.voiceRow?.states;if(g)for(let t=0;t<g.length;t++)a.speechLips.value[t]=e[`__`+g[t]]||0;return a.namedSmile.value.set(e.__gentle||0,e.__full||0,e.__laugh||0,e.__stretch||0),a.strainWeights.value.fromArray(Rt(e)).multiplyScalar(n),a.upperLeft.value.fromArray(At(e,`Left`)).multiplyScalar(n),a.upperRight.value.fromArray(At(e,`Right`)).multiplyScalar(n),a.holdLeft.value.fromArray(It(e,`Left`)).multiplyScalar(n),a.holdRight.value.fromArray(It(e,`Right`)).multiplyScalar(n),a.strainDetail.value=n,a.expression.value.fromArray(Nt(e)).multiplyScalar(n*1.38),a.expression.value.w*=this.active.info.lipAtlas?.foldGain??1,e}drive(e,t,n=1,r=0,i=1){let a=jt(e,Ft[e]*(t??Ot[e]??0),i,this.active.expressive);return this.apply(a.weights,a.motion,n,r)}renderPair(e,t,n,r,i,a,o){let s=this.active,c=this.gl,l=this.comparisonGroup??=new O;l.position.copy(s.eyes).addScaledVector(e.eyes,-t),l.scale.setScalar(t),this.stage.remove(s.obj),l.add(e.obj),this.stage.add(l),this.active=e;try{e.surface.reflection.value=this.panelEnergy,this.debug(r),this.apply(n,null,1,0),c.clear(),c.setScissorTest(!0),c.setScissor(0,0,i,a),c.setViewport(0,0,i,a),this.render()}finally{this.active=s,this.stage.remove(l),l.remove(e.obj),this.stage.add(s.obj),c.setScissorTest(!1)}try{c.setScissorTest(!0),c.setScissor(i+o,0,i,a),c.setViewport(i+o,0,i,a),this.render()}finally{c.setScissorTest(!1),c.setViewport(0,0,2*i+o,a)}}render(){let e=this.flight;if(e){let t=Math.min(1,(performance.now()-e.start)/440),n=t*t*(3-2*t);this.controls.target.lerpVectors(e.focus,e.target,n);let r=t=>Te.lerp(e.from[t],e.to[t],n);this.camera.position.setFromSphericalCoords(r(`radius`),r(`phi`),r(`theta`)).add(this.controls.target),this.controls.update(),t===1&&(this.flight=null)}this.active?.surface.debug.value===6&&(this.active.surface.depthCenter.value=this.controls.getDistance());let t=this.aligned||this.camera,n=this.active?.surface.trace?.key;n&&(t.updateMatrixWorld(),this.lamps[0].getWorldPosition(n.value),n.value.transformDirection(t.matrixWorldInverse)),this.active?.hair?.conform(),this.gl.render(this.stage,t)}},ws=`modulepreload`,Ts=function(e){return`/thrum-characters/`+e},Es={},Ds={},Os=function(e){return e.pathname.endsWith(`.css`)},ks=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},As=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ts(t,n);let r=s(t),i=Os(r);return ks(Es,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ds[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ws,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ds[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ds[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},js=new URLSearchParams(location.search),Ms=js.has(`test`),Ns=e=>document.querySelector(e),Ps=e=>[...document.querySelectorAll(e)],Z=e=>document.getElementById(e),Fs=(await fetch(`/thrum-characters/characters/catalog.json`,{cache:`no-cache`}).then(e=>e.json()).catch(()=>[])).filter(e=>/^[a-z][a-z0-9_-]{0,62}$/.test(e.id)),Is=Fs.find(e=>e.id===js.get(`c`))?.id||Fs[0]?.id,Ls=()=>({mode:`Reel`,running:!0,t:0,rate:1,amount:1,move:!0,detail:!0,style:`Capture`,angle:0,spin:!1,view:`Beauty`,manual:!1,weights:{},shot:`Face`}),Q=Ls(),Rs=[`Portrait`,`Face`,`Eyes`,`Brow`,`Mouth`,`Profile`,`Rear`,`Hairline`,`Full`],zs=[`LeftEar`,`RightEar`,`Crown`,`Temple`,`Nape`,`Gather`],Bs=js.get(`hair`)===`0`?!1:js.get(`hair`)===`1`||null,Vs=!!Fs.find(e=>e.id===Is)?.hair&&Bs!==!1;Q.shot=[...Rs,...zs].find(e=>e.toLowerCase()===js.get(`shot`)?.toLowerCase())||(Vs?`Portrait`:Q.shot);var Hs=`original`,Us=0,Ws=[`1`,`2`].includes(js.get(`lod`))?Number(js.get(`lod`)):0,Gs=js.get(`split`)===`1`,Ks=js.get(`turn`)===`1`,qs=.5,$=new Cs(Ns(`canvas`),Ms,js.get(`lens`)),Js,Ys,Xs=!1,Zs=0,Qs=0,$s=0;function ec(){Zs=Qs=$s=0,Z(`fps`).value=`—`}document.addEventListener(`visibilitychange`,ec);async function tc(e){if(!Xs&&window.ready&&$.active.info.fitting){Xs=!0;try{let{makeFitting:t}=await As(async()=>{let{makeFitting:e}=await import(`./fitting-DMsF6gbY.js`);return{makeFitting:e}},__vite__mapDeps([0,1,2,3]));Ys??=t({studio:$,cast:Fs,async select(e,t){(Ws!==t||e!==$.active.id)&&(Ws=t,await wc(e))},restore(){oc(),$.debug(Q.view),bc(),vc(),ec()}}),await Ys.show(e,Ws)}finally{Xs=!1}}}async function nc(e){if(!Xs&&window.ready){Xs=!0;try{let{makeWalkthrough:t}=await As(async()=>{let{makeWalkthrough:e}=await import(`./process-MWnVHBoD.js`);return{makeWalkthrough:e}},__vite__mapDeps([4,5,2,6]));Js??=t({studio:$,cast:Fs,changeSubject:wc,restore(){oc(),$.debug(Q.view),bc(),vc(),ec()}}),await Js.show(e)}finally{Xs=!1}}}if(window.ready=!1,!Is)Ns(`#loading span`).textContent=`No portraits yet. Build a character to begin.`,Ns(`#loading progress`).hidden=!0;else if(Ms){if(await $.load(Is,Ws),js.get(`hair`)===`1`){if(Do($.active,Fs.find(e=>e.id===Is)?.hair),!$.active.hair)throw Error(`Missing groom for `+Is);$.active.hair.style=js.get(`style`),$.active.hair.fibres=js.get(`fibres`)!==`0`,await $.active.appearance(`combined`,!0),$.active.hair.rootKind=js.get(`rootKind`)||`strands`,$.active.hair.roots=js.get(`roots`)===`1`}window.studio=$,window.obj=$.active.obj;for(let e of[`drive`,`turn`,`pose`,`light`,`debug`])window[e]=(...t)=>{let n=$[e](...t);return $.render(),n};window.setShape=e=>{$.apply(e,null),$.render()},$.turn(),$.render(),window.ready=!0}else Tc(),await wc(Is),requestAnimationFrame(Dc),js.has(`fit`)?tc(js.get(`fit`)):js.has(`process`)&&nc(js.get(`process`));function rc(e,t,n=`key`){Ps(`#`+e+` button[data-`+n+`]`).forEach(e=>{let r=e.dataset[n]===t;e.classList.toggle(`selected`,r),e.setAttribute(`aria-pressed`,String(r))})}function ic(e,t,n){for(let r of t){let t=document.createElement(`button`);t.textContent=r===`Reel`?`Full reel`:r,t.dataset.key=r,t.onclick=()=>n(r),Z(e).appendChild(t)}}function ac(e,t){t!=null&&(e.value=t),e.style.setProperty(`--fill`,(e.value-e.min)*100/(e.max-e.min)+`%`)}function oc(){if(Ys?.open())return Ys.resize();if(Js?.open())return Js.resize();let e=innerWidth>850&&!document.body.classList.contains(`solo`),t=innerHeight,n=Z(`shots`).getBoundingClientRect(),r=!Ms&&n.height?{top:Math.min(.24,(Ns(`header`).getBoundingClientRect().bottom+13)/t),bottom:Math.min(.26,(t-n.top+25)/t)}:null;$.resize(e?(innerWidth-Z(`panel`).getBoundingClientRect().left)/2:0,0,innerWidth,t,0,r),$.onPreset&&$.active&&$.preset(Ks?`Turn`:Q.shot,!1),cc()}function sc(){return innerWidth>850&&!document.body.classList.contains(`solo`)?Z(`panel`).getBoundingClientRect().left:innerWidth}function cc(){if(!$.active)return;let e=sc(),t=qs*e,n=Gs&&[`Beauty`,`Albedo`].includes(Q.view);Z(`wipe`).hidden=!n,Z(`wipe`).style.width=e+`px`,Z(`wipeTrack`).style.left=t+`px`,Z(`wipeTrack`).setAttribute(`aria-valuenow`,Math.round(100*qs)),$.active.surface.divider.value=n?t*$.canvas.width/innerWidth:-1}function lc(e){qs=Math.max(.012,Math.min(.988,e)),cc()}function uc(){let e=Z(`surface`);e.selectedOptions.length&&e.value!==`combined`||(Gs=!1),Z(`splitToggle`).setAttribute(`aria-pressed`,String(Gs)),Z(`studyName`).textContent=e.selectedOptions[0]?.textContent||`Original`;let t=Z(`rightSide`);t.value!==e.value&&t.selectedOptions.length||(t.value=`combined`);for(let n of t.options)n.disabled=n.value===e.value||!$.active.info.surfaces?.includes(n.value);let n=Z(`groom`);n.disabled=!$.active.hair&&$.active.info.subject.faceOnly||Gs||![`combined`,`original`].includes(e.value),Z(`hairTools`).hidden=!$.active.hair||!n.checked||n.disabled,cc()}function dc(){Gs=!Gs,Gs&&(Z(`surface`).value===`combined`&&(Z(`surface`).value=Hs),[`Beauty`,`Albedo`].includes(Q.view)||Ns(`#views button`).click(),qs=.5),vc()}function fc(){Ns(`#reference img`).src=`/thrum-characters/characters/`+$.active.id+`/`+Z(`sheet`).value+`.jpg`,Z(`compare`).setAttribute(`aria-pressed`,String(!Z(`reference`).hidden))}function pc(e){Q.running=e,Ns(`#run use`).setAttribute(`href`,e?`#pause`:`#play`),Z(`run`).setAttribute(`aria-label`,e?`Pause`:`Play`)}function mc(e,t=!0){Ks=e,Z(`turntable`).setAttribute(`aria-pressed`,String(e));let n=new URL(location.href);e?(n.searchParams.set(`turn`,`1`),rc(`shots`,`Turn`),rc(`ears`,`Turn`),rc(`hairClose`,`Turn`),$.preset(`Turn`,t)):n.searchParams.delete(`turn`),history.replaceState(null,``,n)}function hc(e,t=!0){t&&Ks&&mc(!1),Q.shot=e,rc(`shots`,e),rc(`ears`,e),rc(`hairClose`,e),$.preset(e,t);let n=new URL(location.href);e===`Face`&&!$.active.hair?n.searchParams.delete(`shot`):n.searchParams.set(`shot`,e),history.replaceState(null,``,n),[`Profile`,`Rear`,...zs].includes(e)?(Z(`sheet`).value=[`Rear`,`Crown`,`Nape`,`Gather`].includes(e)?`back`:e===`RightEar`?`east`:e===`Temple`?`front`:`west`,fc()):[`west`,`east`,`back`].includes(Z(`sheet`).value)&&(Z(`sheet`).value=`front`,fc())}function gc(e){let t=new URL(location.href);if(e){t.searchParams.set(`hair`,`1`);let e=$.active.hair;e&&e.profile.style!==e.primary?t.searchParams.set(`style`,e.profile.style):t.searchParams.delete(`style`),t.searchParams.set(`wind`,Z(`hairWind`).value),t.searchParams.set(`cut`,Z(`hairCut`).value),Ws||(Z(`hairFibres`).checked?t.searchParams.delete(`fibres`):t.searchParams.set(`fibres`,`0`)),Z(`hairFollow`).checked?t.searchParams.delete(`inertia`):t.searchParams.set(`inertia`,`0`),Z(`hairRoots`).checked?t.searchParams.set(`roots`,`1`):t.searchParams.delete(`roots`),e?.traces?t.searchParams.set(`traces`,`1`):t.searchParams.delete(`traces`),e?.roots&&e.profile.anchors&&!Ws&&e.rootKind!==`strands`?t.searchParams.set(`rootKind`,e.rootKind):t.searchParams.delete(`rootKind`)}else{for(let e of[`hair`,`wind`,`cut`,`fibres`,`inertia`,`style`,`roots`,`rootKind`,`traces`])t.searchParams.delete(e);($.active.hair||Bs===!1)&&t.searchParams.set(`hair`,`0`)}history.replaceState(null,``,t)}function _c(e,t){ac(Z(`hairWind`),e),ac(Z(`hairCut`),t);for(let e of[`hairWind`,`hairCut`])Ns(`[for="`+e+`"]`).value=Math.round(Z(e).value*100)+`%`;let n=$.active.hair;if(!n)return;n.fibres=Z(`hairFibres`).checked,n.rootKind=Z(`hairRootKind`).value,n.roots=Z(`hairRoots`).checked;let r=!Ws&&n.traceCount>0&&!n.roots&&Z(`hairFibres`).checked;Ns(`#hairClose [data-key=Gather]`).hidden=!n.profile.gather,Z(`hairTraces`).closest(`label`).hidden=!r,n.traces=r&&Z(`hairTraces`).checked,Z(`rootOptions`).hidden=!n.roots||!!Ws||!n.profile.anchors;let i=n.triangles,a={strands:`roots`,guides:`guides`,cards:`pins`}[n.rootKind];Z(`hairCost`).textContent=n.traces?n.traceCount.toLocaleString(`en`)+` traced`:n.roots?n.rootCount.toLocaleString(`en`)+` `+a:(i>=1e6?(i/1e6).toFixed(2)+`M`:Math.round(i/1e3)+`k`)+` tris`}async function vc(){let e=++Us,t=$.active,n=Z(`surface`),r=Z(`sampleStatus`),i=n.value;i!==`combined`&&(Hs=i);let a=Z(`groom`);uc(),r.textContent=`Loading albedo…`,r.hidden=!1;try{let n=t.hair?.visible,o=Gs?Z(`rightSide`).value:`combined`;if(await t.appearance(i,a.checked&&!a.disabled,o),e!==Us||t!==$.active)return;t.hair&&(_c(),$.onPreset&&t.hair.visible!==n&&$.preset(Ks?`Turn`:Q.shot)),gc(a.checked),r.textContent=Gs?`Drag the divider to compare head color`:`Head color study · T to compare`,r.hidden=i===`combined`;let s=new URL(location.href);i===`combined`?s.searchParams.delete(`surface`):s.searchParams.set(`surface`,i),Gs?s.searchParams.set(`split`,`1`):s.searchParams.delete(`split`),Gs&&o!==`combined`?s.searchParams.set(`right`,o):s.searchParams.delete(`right`),history.replaceState(null,``,s)}catch(i){if(e!==Us)return;r.textContent=`Surface or hair unavailable. Using combined skin.`,a.checked=!1,gc(!1),n.value=`combined`,uc(),await t.appearance(`combined`,a.checked),console.error(i)}}function yc(e){Q.t=Q.running?0:(Ot[e]??0)*Ft[e],Q.mode=e,rc(`clips`,e),[`front`,`closed`,`compress`,`stretch`].includes(Z(`sheet`).value)&&(Z(`sheet`).value={Compress:`compress`,Stretch:`stretch`,Blink:`closed`}[e]||`front`,fc())}function bc(){Z(`lights`).value=Q.style,Z(`rotate`).setAttribute(`aria-pressed`,String(Q.spin)),ac(Z(`azimuth`),Q.angle),Z(`degrees`).value=Math.round(Q.angle)+`°`,$.light(Q.style,Q.angle)}function xc(e){Q.manual=e,Z(`shapes`).hidden=!e,Z(`motion`).hidden=e,rc(`tools`,e?`shapes`:`motion`,`tool`)}function Sc(){Q.weights={},Ps(`#mix input`).forEach(e=>{ac(e,0),e.parentNode.querySelector(`output`).value=`0%`})}function Cc(){let e=$.active.face.names;Z(`mix`).replaceChildren(),Ns(`#tools small`).textContent=e.length;for(let t of e){let e=document.createElement(`label`);e.textContent=t;let n=document.createElement(`input`);Object.assign(n,{type:`range`,min:0,max:1,value:0,step:.01}),n.setAttribute(`aria-label`,t);let r=document.createElement(`output`);n.oninput=()=>{Q.weights[t]=+n.value,r.value=Math.round(n.value*100)+`%`,ac(n)},e.prepend(r),e.append(n),e.dataset.name=t.toLowerCase(),Z(`mix`).append(e),ac(n,Q.weights[t]||0),r.value=Math.round(n.value*100)+`%`}Z(`search`).oninput()}async function wc(e){window.ready=!1,Z(`loading`).hidden=!1;try{let t=await $.load(e,Ws);if(!t)return;Ws=t.level;let n=t.info.subject;Z(`fitButton`).hidden=!t.info.fitting;let r=Fs.find(t=>t.id===e)?.hair;if(Do(t,r),Z(`groom`).checked=Bs??!!r,Z(`groom`).closest(`label`).hidden=!!n.faceOnly&&!r,r){let n=new URL(location.href),i={reference:`From reference`,knot:`Low knot`,swept:`Swept back`,curls:`Curly bob`,crop:`Crop`},a=Z(`hairStyle`);a.replaceChildren();for(let e of[r.style,...Object.keys(r.variants||{})])Object.hasOwn(i,e)&&a.add(new Option(i[e]+(e===r.style?` · Original`:``),e));a.disabled=a.length<2,t.hair.style=n.searchParams.get(`c`)===e?n.searchParams.get(`style`):null,a.value=t.hair.profile.style,Z(`hairFibres`).disabled=!!Ws,Z(`hairFibres`).closest(`label`).hidden=!!Ws,Z(`hairDetail`).hidden=!Ws||!t.info.levels[0],Z(`hairFibres`).checked=!Ws&&n.searchParams.get(`fibres`)!==`0`,Z(`hairFollow`).checked=n.searchParams.get(`inertia`)!==`0`,Z(`hairRoots`).checked=n.searchParams.get(`roots`)===`1`,Z(`hairTraces`).checked=n.searchParams.get(`traces`)===`1`,Z(`hairRootKind`).value=[`guides`,`cards`].includes(n.searchParams.get(`rootKind`))?n.searchParams.get(`rootKind`):`strands`,_c(n.searchParams.get(`wind`)??r.wind,n.searchParams.get(`cut`)??1)}for(let e of[`Full`,`Hairline`])document.querySelector(`#shots button[data-key=`+e+`]`).hidden=!!n.faceOnly&&(e===`Full`||!r);n.faceOnly&&(Q.shot===`Full`||Q.shot===`Hairline`&&!r)&&(Q.shot=`Face`);let i=new URL(location.href);i.searchParams.set(`c`,e),Ws?i.searchParams.set(`lod`,Ws):i.searchParams.delete(`lod`),history.replaceState(null,``,i),Z(`subjectNo`).textContent=`SUBJECT  /  `+String(Fs.findIndex(t=>t.id===e)+1).padStart(2,`0`),Z(`subject`).textContent=n.name;let a=Fs.find(t=>t.id===e)?.role||n.role;Z(`subtitle`).textContent=a+`  ·  `+n.ageYears;let o=t.info.surfaces||[],s=Fs.find(t=>t.id===e)?.pipeline?.registeredUV;for(let e of[`surface`,`rightSide`]){let t=Z(e).querySelector(`option[value="direct"]`);t&&(t.textContent=s?`Local · UV`:`Nano · UV`)}let c=Z(`level`);c.replaceChildren();for(let[e,n]of Object.entries(t.info.levels)){let t=document.createElement(`option`);t.value=e,t.textContent=`LOD `+e+` · `+Math.round(n.triangles/1e3)+`k tris`,c.add(t)}c.value=String(Ws),c.hidden=c.length<2,Z(`resolution`).hidden=c.length<2&&o.length<2,Z(`splitToggle`).hidden=o.length<2,Ns(`.study`).hidden=!o.length;for(let e of Z(`surface`).options)e.disabled=!o.includes(e.value);for(let e of Z(`sheet`).options)e.disabled=!!t.info.references&&!t.info.references.includes(e.value);if(Z(`sheet`).selectedOptions[0]?.disabled&&(Z(`sheet`).value=`front`),o.includes(Z(`rightSide`).value)||(Z(`rightSide`).value=`combined`),o.includes(Z(`surface`).value)||(Z(`surface`).value=`combined`),o.includes(Hs)||(Hs=o.find(e=>e!==`combined`)||`combined`),Gs&&Z(`surface`).value===`combined`&&(Z(`surface`).value=Hs),await vc(),t!==$.active)return;Cc(),rc(`cast`,e,`id`),Ns(`#cast select`)&&(Ns(`#cast select`).value=e),rc(`views`,Q.view),$.debug(Q.view),fc(),oc(),hc(Q.shot,!1),Ks&&mc(!0,!1),Ec(0),$.render(),ec(),Z(`loading`).hidden=!0,window.ready=!0}catch(e){Ns(`#loading span`).textContent=e instanceof zt?`Character files are from different builds. Refresh after publishing. `+e.message:`Unable to load character. Check the local asset files.`,Ns(`#loading progress`).hidden=!0,console.error(e)}}function Tc(){let e=Fs.length>4?document.createElement(`select`):null;for(let t of Fs){if(e){e.add(new Option(t.name,t.id));continue}let n=document.createElement(`button`),r=new Image;n.dataset.id=t.id,n.title=t.name,n.setAttribute(`aria-label`,t.name),r.src=`/thrum-characters/characters/`+t.id+`/thumb.jpg`,r.alt=``;let i=document.createElement(`span`);i.textContent=t.name,n.append(r,i),n.onclick=()=>wc(t.id),Z(`cast`).append(n)}e&&(e.setAttribute(`aria-label`,`Subject`),e.onchange=()=>wc(e.value),Z(`cast`).append(e)),ic(`clips`,[`Reel`,`Idle`,`Blink`,`Soft`,`Smile`,`Laugh`,`Frown`,`Surprise`,`Speech`,`Pucker`,`Compress`,`Stretch`],yc),ic(`shots`,Rs,hc);for(let e of Ps(`#ears button,#hairClose button`))e.onclick=()=>hc(e.dataset.key);Z(`turntable`).onclick=()=>mc(!Ks),$.controls.addEventListener(`start`,()=>{Ks&&!Js?.open()&&!Ys?.open()&&mc(!1)});for(let e of Z(`surface`).options)Z(`rightSide`).add(e.cloneNode(!0));js.has(`surface`)&&(Z(`surface`).value=js.get(`surface`)),js.has(`right`)&&(Z(`rightSide`).value=js.get(`right`)),Z(`rightSide`).onchange=vc,Z(`surface`).onchange=vc,Z(`groom`).onchange=async()=>{Bs=Z(`groom`).checked,await vc(),Z(`hairTools`).hidden||Z(`hairTools`).scrollIntoView({block:`nearest`})},Z(`hairStyle`).onchange=()=>{$.active.hair.style=Z(`hairStyle`).value,_c(null,1),vc()},Z(`hairWind`).oninput=Z(`hairCut`).oninput=()=>{_c(),gc(!0)},Z(`hairTraces`).onchange=Z(`hairRootKind`).onchange=Z(`hairFibres`).onchange=Z(`hairFollow`).onchange=Z(`hairRoots`).onchange=()=>{_c(),gc(!0)},Z(`hairDetail`).onclick=()=>{let e=new URL(location.href);e.searchParams.delete(`fibres`),history.replaceState(null,``,e),Z(`level`).value=`0`,Z(`level`).onchange()},Z(`level`).onchange=()=>{Ws=Number(Z(`level`).value),wc($.active.id)},Z(`splitToggle`).onclick=dc;let t=Z(`wipeTrack`);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),lc(e.clientX/sc())},t.onpointermove=e=>{t.hasPointerCapture(e.pointerId)&&lc(e.clientX/sc())},t.onkeydown=e=>{let t={ArrowLeft:qs-.025,ArrowRight:qs+.025,Home:0,End:1};e.key in t&&(e.preventDefault(),lc(t[e.key]))},t.ondblclick=()=>lc(.5),ic(`views`,[`Beauty`,`Albedo`,`Normals`,`Tangent`,`Creases`,`Wire`,`Clay`,`Depth`],e=>{Q.view=e,rc(`views`,e),ec(),$.debug(e),Gs&&![`Beauty`,`Albedo`].includes(e)&&(Gs=!1,vc())}),Z(`search`).oninput=()=>{let e=Z(`search`).value.toLowerCase().replace(/\s/g,``);Ps(`#mix label`).forEach(t=>{t.hidden=!t.dataset.name.includes(e)})},Ps(`#tools button`).forEach(e=>e.onclick=()=>xc(e.dataset.tool===`shapes`)),Z(`neutral`).onclick=Sc,Z(`time`).oninput=e=>{pc(!1),Q.t=+e.target.value*Ft[Q.mode],ac(e.target)},Z(`run`).onclick=()=>pc(!Q.running),Z(`rate`).onchange=e=>Q.rate=+e.target.value,Z(`amount`).oninput=e=>{Q.amount=+e.target.value,Ns(`[for="amount"]`).value=Math.round(Q.amount*100)+`%`,ac(e.target)},Z(`move`).onchange=e=>Q.move=e.target.checked,Z(`creases`).onchange=e=>Q.detail=e.target.checked,Z(`azimuth`).oninput=e=>{Q.spin=!1,Q.angle=+e.target.value,bc()},Z(`rotate`).onclick=()=>{Q.spin=!Q.spin,bc()},Z(`lights`).onchange=e=>{Q.style=e.target.value,bc()},Z(`compare`).onclick=()=>{Z(`reference`).hidden=!Z(`reference`).hidden,document.body.classList.remove(`drawer`),fc()},Z(`dismiss`).onclick=Z(`compare`).onclick,Z(`sheet`).onchange=fc;let n=!1,r=js.has(`embed`)&&window.parent!==window;r&&window.addEventListener(`message`,e=>{e.origin===location.origin&&e.data?.type===`thrum-characters:collapse`&&(n=!1)}),Z(`fullscreen`).onclick=()=>{r?(n=!n,window.parent.postMessage({type:`thrum-characters:expanded`,expanded:n},location.origin)):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()},Z(`mobile`).onclick=()=>{document.body.classList.toggle(`drawer`),Z(`reference`).hidden=!0,fc()},Z(`show`).onclick=()=>{document.body.classList.toggle(`solo`),oc()},Z(`reset`).onclick=()=>{Object.assign(Q,Ls()),Sc(),xc(!1),Z(`search`).value=``,Z(`search`).oninput(),Z(`rate`).value=1,Z(`amount`).value=1,Z(`amount`).oninput({target:Z(`amount`)}),Z(`creases`).checked=Z(`move`).checked=!0,Z(`surface`).value=Z(`rightSide`).value=`combined`,Gs=!1,Bs=null,Z(`groom`).checked=!!$.active.hair,$.active.hair&&($.active.hair.style=null,Z(`hairStyle`).value=$.active.hair.primary),Z(`hairFollow`).checked=!0,Z(`hairRoots`).checked=!1,Z(`hairTraces`).checked=!1,Z(`hairRootKind`).value=`strands`,Z(`hairFibres`).checked=!Ws,_c($.active.hair?.profile.wind??0,1),vc(),pc(!0),yc(Q.mode),bc(),hc($.active.hair?`Portrait`:`Face`),Ns(`#views button`).click()},rc(`clips`,`Reel`),rc(`tools`,`motion`,`tool`),ac(Z(`amount`)),bc(),Z(`makingOf`).onclick=()=>nc(),Z(`fitButton`).onclick=()=>tc();let i=Ns(`.brand img`);i.draggable=!1,i.ondblclick=()=>nc();let a;i.onpointerdown=e=>{e.button===0&&(a=setTimeout(()=>nc(),680))},i.onpointerup=i.onpointercancel=i.onpointerleave=()=>clearTimeout(a),addEventListener(`keydown`,e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(Ys?.open())return Ys.keydown(e);if(Js?.open())return Js.keydown(e);if(e.target.matches(`input[type=search]`))return;let t=e.key.toLowerCase();t===`f`&&!e.repeat&&$.active?.info.fitting?(e.preventDefault(),tc()):t===`p`&&!e.repeat?(e.preventDefault(),nc()):e.target.matches(`select`)||(t===` `&&!Q.manual&&!e.target.matches(`button:focus-visible`)&&(e.preventDefault(),pc(!Q.running)),t===`h`&&Z(`show`).click(),t===`o`&&window.ready&&Z(`turntable`).click(),t===`r`&&Z(`compare`).click(),t===`l`&&Z(`rotate`).click(),t===`w`&&Z(`creases`).click(),t===`s`&&!Z(`splitToggle`).hidden&&window.ready&&dc(),t===`t`&&!Ns(`.study`).hidden&&window.ready&&(Z(`surface`).value=Z(`surface`).value===`combined`?Hs:`combined`,vc()),t===`escape`&&(Z(`reference`).hidden=!0,document.body.classList.remove(`drawer`,`solo`),oc(),fc()))}),addEventListener(`resize`,oc)}function Ec(e){let t=Q,n=Ft[t.mode];if(Ks&&!$.flight){let t=$.controls.getAzimuthalAngle()+e*2*Math.PI/19.2;if($.orbitAt(t),!Z(`reference`).hidden){let e=[`front`,`obliqueLeft`,`west`,`back`,`back`,`back`,`east`,`obliqueRight`][(Math.round(t*4/Math.PI)+8)%8],n=Z(`sheet`);e!==n.value&&n.querySelector(`option[value="`+e+`"]:enabled`)&&(n.value=e,fc())}}t.running&&!t.manual&&(t.t=(t.t+e*t.rate)%n),t.spin&&(t.angle=(t.angle+180+e*22)%360-180,bc());let r;if(t.manual)r=$.apply(t.weights,null,+t.detail,0);else{r=$.drive(t.mode,Math.min(.99999,t.t/n),+t.detail,+t.move,t.amount),ac(Z(`time`),t.t/n);let e=t.mode===`Reel`?kt.findLast(([e])=>e<=t.t)[1]:t.mode;Z(`action`).textContent!==e&&(Z(`action`).textContent=e);let i=t.t.toFixed(1)+` / `+n.toFixed(1)+`s`;Z(`seconds`).value!==i&&(Z(`seconds`).value=i)}$.active.hair?.update(t.running?e*t.rate:0,+Z(`hairWind`).value,+Z(`hairCut`).value,Z(`hairFollow`).checked);let i=Nt(r);Ps(`.regions meter`).forEach((e,n)=>{e.value=t.detail?i[n]:0})}function Dc(e){let t=Zs?Math.min(.09,(e-Zs)/1e3):0;if(Zs=e,window.ready){if(Ys?.open()){Ys.draw(t),requestAnimationFrame(Dc);return}if(Js?.open()){Js.draw(t),requestAnimationFrame(Dc);return}Ec(t),$.render(),Qs?$s++:Qs=e,e-Qs>=800&&(Z(`fps`).value=Math.round(1e3*$s/(e-Qs)),Qs=e,$s=0)}requestAnimationFrame(Dc)}