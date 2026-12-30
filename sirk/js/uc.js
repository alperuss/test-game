(()=>{var f0=Object.defineProperty;var V1=(e,t,r)=>t in e?f0(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var H1=(e,t)=>{for(var r in t)f0(e,r,{get:t[r],enumerable:!0})};var p0=(e,t,r)=>V1(e,typeof t!="symbol"?t+"":t,r);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var W1=0,m0=1,X1=2,Zn=1,j1=2,Xs=3,vn=0,Fr=1,Kr=2,Jn=0,qs=1,as=2,g0=3,v0=4,Wh=5,Pi=100,q1=101,Y1=102,Z1=103,J1=104,K1=200,Xh=201,$1=202,Q1=203,Dd=204,Ll=205,em=206,tm=207,rm=208,am=209,im=210,nm=211,sm=212,om=213,lm=214,ah=0,ih=1,nh=2,$s=3,sh=4,oh=5,lh=6,ch=7,jh=0,cm=1,hm=2,li=0,Ud=1,Fd=2,Od=3,Pl=4,zd=5,Bd=6,kd=7,_0="attached",um="detached",Gd=300,Ii=301,_n=302,fl=303,pl=304,yn=1e3,_a=1001,hh=1002,tr=1003,Sc=1004,y0=1005,hr=1006,dm=1007,Di=1008,ia=1009,Vd=1010,Hd=1011,Qs=1012,qh=1013,qa=1014,na=1015,oa=1016,Yh=1017,Zh=1018,is=1020,Wd=35902,Xd=35899,jd=1021,qd=1022,sa=1023,hi=1026,si=1027,Jh=1028,Kh=1029,Mn=1030,$h=1031,Qh=1033,ml=33776,gl=33777,vl=33778,_l=33779,uh=35840,dh=35841,fh=35842,ph=35843,mh=36196,gh=37492,vh=37496,_h=37488,yh=37489,xl=37490,Mh=37491,xh=37808,bh=37809,wh=37810,Sh=37811,Eh=37812,Th=37813,Ah=37814,Rh=37815,Ch=37816,Nh=37817,Lh=37818,Ph=37819,Ih=37820,Dh=37821,Uh=36492,Fh=36494,Oh=36495,zh=36283,Bh=36284,bl=36285,kh=36286,wl=2300,Gh=2301,Ec=2302,M0=2303,x0=2400,b0=2401,w0=2402,fm=3200,Sl=0,pm=1,ja="",Ur="srgb",El="srgb-linear",Tl="linear",Bt="srgb",Tc=7680,mm=519,gm=512,vm=513,_m=514,Yd=515,ym=516,Mm=517,Zd=518,Jd=519,xm=35044,Ar=35048,S0="300 es",Fa=2e3,eo=2001;function bm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Sm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Al(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Em(){let e=Al("canvas");return e.style.display="block",e}var E0={},ns=null;function T0(...e){let t="THREE."+e.shift();ns?ns("log",t,...e):console.log(t,...e)}function Kd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function mt(...e){e=Kd(e);let t="THREE."+e.shift();if(ns)ns("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function _t(...e){e=Kd(e);let t="THREE."+e.shift();if(ns)ns("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function oi(...e){let t=e.join(" ");t in E0||(E0[t]=!0,mt(...e))}function Tm(e,t,r){return new Promise(function(a,i){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:a()}}setTimeout(n,r)})}var Am={[ah]:ah,[nh]:lh,[sh]:sh,[$s]:oh,[ih]:ih,[lh]:nh,[ch]:ch,[oh]:$s},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let a=r[e];if(a!==void 0){let i=a.indexOf(t);i!==-1&&a.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let a=r.slice(0);for(let i=0,n=a.length;i<n;i++)a[i].call(this,e);e.target=null}}},Ir=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],A0=1234567,Ys=Math.PI/180,ss=180/Math.PI;function bn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Ir[e&255]+Ir[e>>8&255]+Ir[e>>16&255]+Ir[e>>24&255]+"-"+Ir[t&255]+Ir[t>>8&255]+"-"+Ir[t>>16&15|64]+Ir[t>>24&255]+"-"+Ir[r&63|128]+Ir[r>>8&255]+"-"+Ir[r>>16&255]+Ir[r>>24&255]+Ir[a&255]+Ir[a>>8&255]+Ir[a>>16&255]+Ir[a>>24&255]).toLowerCase()}function Tt(e,t,r){return Math.max(t,Math.min(r,e))}function eu(e,t){return(e%t+t)%t}function Rm(e,t,r,a,i){return a+(e-t)*(i-a)/(r-t)}function Cm(e,t,r){return e!==t?(r-e)/(t-e):0}function Zs(e,t,r){return(1-r)*e+r*t}function Nm(e,t,r,a){return Zs(e,t,1-Math.exp(-r*a))}function Lm(e,t=1){return t-Math.abs(eu(e,t*2)-t)}function Pm(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*(3-2*e))}function Im(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*e*(e*(e*6-15)+10))}function Dm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Um(e,t){return e+Math.random()*(t-e)}function Fm(e){return e*(.5-Math.random())}function Om(e){e!==void 0&&(A0=e);let t=A0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zm(e){return e*Ys}function Bm(e){return e*ss}function km(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Gm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Rl(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vm(e,t,r,a,i){let n=Math.cos,s=Math.sin,o=n(r/2),c=s(r/2),l=n((t+a)/2),h=s((t+a)/2),d=n((t-a)/2),u=s((t-a)/2),p=n((a-t)/2),v=s((a-t)/2);switch(i){case"XYX":e.set(o*h,c*d,c*u,o*l);break;case"YZY":e.set(c*u,o*h,c*d,o*l);break;case"ZXZ":e.set(c*d,c*u,o*h,o*l);break;case"XZX":e.set(o*h,c*v,c*p,o*l);break;case"YXY":e.set(c*p,o*h,c*v,o*l);break;case"ZYZ":e.set(c*v,c*p,o*h,o*l);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=tu(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function Qd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=tu(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var Fi={DEG2RAD:Ys,RAD2DEG:ss,generateUUID:bn,clamp:Tt,euclideanModulo:eu,mapLinear:Rm,inverseLerp:Cm,lerp:Zs,damp:Nm,pingpong:Lm,smoothstep:Pm,smootherstep:Im,randInt:Dm,randFloat:Um,randFloatSpread:Fm,seededRandom:Om,degToRad:zm,radToDeg:Bm,isPowerOfTwo:km,ceilPowerOfTwo:Gm,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:Vm,normalize:Qd,denormalize:$d},$n,tt=($n=class{constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,a=this.y,i=t.elements;return this.x=i[0]*r+i[3]*a+i[6],this.y=i[1]*r+i[4]*a+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Tt(this.x,t.x,r.x),this.y=Tt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=Tt(this.x,t,r),this.y=Tt(this.y,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Tt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(Tt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y;return r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let a=Math.cos(r),i=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*a-s*i+t.x,this.y=n*i+s*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n.prototype.isVector2=!0,$n),pr=class{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,i,n,s){let o=r[a+0],c=r[a+1],l=r[a+2],h=r[a+3],d=i[n+0],u=i[n+1],p=i[n+2],v=i[n+3];if(h!==v||o!==d||c!==u||l!==p){let _=o*d+c*u+l*p+h*v;_<0&&(d=-d,u=-u,p=-p,v=-v,_=-_);let g=1-s;if(_<.9995){let m=Math.acos(_),y=Math.sin(m);g=Math.sin(g*m)/y,s=Math.sin(s*m)/y,o=o*g+d*s,c=c*g+u*s,l=l*g+p*s,h=h*g+v*s}else{o=o*g+d*s,c=c*g+u*s,l=l*g+p*s,h=h*g+v*s;let m=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=m,c*=m,l*=m,h*=m}}e[t]=o,e[t+1]=c,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,a,i,n){let s=r[a],o=r[a+1],c=r[a+2],l=r[a+3],h=i[n],d=i[n+1],u=i[n+2],p=i[n+3];return e[t]=s*p+l*h+o*u-c*d,e[t+1]=o*p+l*d+c*h-s*u,e[t+2]=c*p+l*u+s*d-o*h,e[t+3]=l*p-s*h-o*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,a=e._y,i=e._z,n=e._order,s=Math.cos,o=Math.sin,c=s(r/2),l=s(a/2),h=s(i/2),d=o(r/2),u=o(a/2),p=o(i/2);switch(n){case"XYZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"YXZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"ZXY":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"ZYX":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"YZX":this._x=d*l*h+c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h-d*u*p;break;case"XZY":this._x=d*l*h-c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h+d*u*p;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],a=t[4],i=t[8],n=t[1],s=t[5],o=t[9],c=t[2],l=t[6],h=t[10],d=r+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-o)*u,this._y=(i-c)*u,this._z=(n-a)*u}else if(r>s&&r>h){let u=2*Math.sqrt(1+r-s-h);this._w=(l-o)/u,this._x=.25*u,this._y=(a+n)/u,this._z=(i+c)/u}else if(s>h){let u=2*Math.sqrt(1+s-r-h);this._w=(i-c)/u,this._x=(a+n)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-r-s);this._w=(n-a)/u,this._x=(i+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,a=e._y,i=e._z,n=e._w,s=t._x,o=t._y,c=t._z,l=t._w;return this._x=r*l+n*s+a*c-i*o,this._y=a*l+n*o+i*s-r*c,this._z=i*l+n*c+r*o-a*s,this._w=n*l-r*s-a*o-i*c,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,i=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,a=-a,i=-i,n=-n,s=-s);let o=1-t;if(s<.9995){let c=Math.acos(s),l=Math.sin(c);o=Math.sin(o*c)/l,t=Math.sin(t*c)/l,this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+a*t,this._z=this._z*o+i*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qn,ne=(Qn=class{constructor(t=0,r=0,a=0){this.x=t,this.y=r,this.z=a}set(t,r,a){return a===void 0&&(a=this.z),this.x=t,this.y=r,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(R0.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(R0.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,a=this.y,i=this.z,n=t.elements;return this.x=n[0]*r+n[3]*a+n[6]*i,this.y=n[1]*r+n[4]*a+n[7]*i,this.z=n[2]*r+n[5]*a+n[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,n=t.elements,s=1/(n[3]*r+n[7]*a+n[11]*i+n[15]);return this.x=(n[0]*r+n[4]*a+n[8]*i+n[12])*s,this.y=(n[1]*r+n[5]*a+n[9]*i+n[13])*s,this.z=(n[2]*r+n[6]*a+n[10]*i+n[14])*s,this}applyQuaternion(t){let r=this.x,a=this.y,i=this.z,n=t.x,s=t.y,o=t.z,c=t.w,l=2*(s*i-o*a),h=2*(o*r-n*i),d=2*(n*a-s*r);return this.x=r+c*l+s*d-o*h,this.y=a+c*h+o*l-n*d,this.z=i+c*d+n*h-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,a=this.y,i=this.z,n=t.elements;return this.x=n[0]*r+n[4]*a+n[8]*i,this.y=n[1]*r+n[5]*a+n[9]*i,this.z=n[2]*r+n[6]*a+n[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Tt(this.x,t.x,r.x),this.y=Tt(this.y,t.y,r.y),this.z=Tt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=Tt(this.x,t,r),this.y=Tt(this.y,t,r),this.z=Tt(this.z,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Tt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let a=t.x,i=t.y,n=t.z,s=r.x,o=r.y,c=r.z;return this.x=i*c-n*o,this.y=n*s-a*c,this.z=a*o-i*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let a=t.dot(this)/r;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(t)/r;return Math.acos(Tt(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,a=this.y-t.y,i=this.z-t.z;return r*r+a*a+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,a){let i=Math.sin(r)*t;return this.x=i*Math.sin(a),this.y=Math.cos(r)*t,this.z=i*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,a){return this.x=t*Math.sin(r),this.y=a,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=a,this.z=i,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,a=Math.sqrt(1-r*r);return this.x=a*Math.cos(t),this.y=r,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qn.prototype.isVector3=!0,Qn),Ac=new ne,R0=new pr,es,bt=(es=class{constructor(t,r,a,i,n,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,a,i,n,s,o,c,l)}set(t,r,a,i,n,s,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=r,h[4]=n,h[5]=c,h[6]=a,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],this}extractBasis(t,r,a){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,n=this.elements,s=a[0],o=a[3],c=a[6],l=a[1],h=a[4],d=a[7],u=a[2],p=a[5],v=a[8],_=i[0],g=i[3],m=i[6],y=i[1],b=i[4],x=i[7],L=i[2],S=i[5],f=i[8];return n[0]=s*_+o*y+c*L,n[3]=s*g+o*b+c*S,n[6]=s*m+o*x+c*f,n[1]=l*_+h*y+d*L,n[4]=l*g+h*b+d*S,n[7]=l*m+h*x+d*f,n[2]=u*_+p*y+v*L,n[5]=u*g+p*b+v*S,n[8]=u*m+p*x+v*f,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[1],i=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return r*s*h-r*o*l-a*n*h+a*o*c+i*n*l-i*s*c}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*s-o*l,u=o*c-h*n,p=l*n-s*c,v=r*d+a*u+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(i*l-h*a)*_,t[2]=(o*a-i*s)*_,t[3]=u*_,t[4]=(h*r-i*c)*_,t[5]=(i*n-o*r)*_,t[6]=p*_,t[7]=(a*c-l*r)*_,t[8]=(s*r-a*n)*_,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,a,i,n,s,o){let c=Math.cos(n),l=Math.sin(n);return this.set(a*c,a*l,-a*(c*s+l*o)+s+t,-i*l,i*c,-i*(-l*s+c*o)+o+r,0,0,1),this}scale(t,r){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(t,r)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-t)),this}translate(t,r){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,a,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<9;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<9;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},es.prototype.isMatrix3=!0,es),Rc=new bt,C0=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let e={enabled:!0,workingColorSpace:El,spaces:{},convert:function(i,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Bt&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Bt&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ja?Tl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[El]:{primaries:t,whitePoint:a,transfer:Tl,toXYZ:C0,fromXYZ:N0,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:Ur},outputColorSpaceConfig:{drawingBufferColorSpace:Ur}},[Ur]:{primaries:t,whitePoint:a,transfer:Bt,toXYZ:C0,fromXYZ:N0,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:Ur}}}),e}var Ct=Hm();function ci(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Kn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var In,Wm=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{In===void 0&&(In=Al("canvas")),In.width=e.width,In.height=e.height;let a=In.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=In}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Al("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let a=r.getImageData(0,0,e.width,e.height),i=a.data;for(let n=0;n<i.length;n++)i[n]=ci(i[n]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ci(t[r]/255)*255):t[r]=ci(t[r]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,ru=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let n=0,s=a.length;n<s;n++)a[n].isDataTexture?i.push(Cc(a[n].image)):i.push(Cc(a[n]))}else i=Cc(a);r.url=i}return t||(e.images[this.uuid]=r),r}};function Cc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wm.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var jm=0,Nc=new ne,Ma=class yl extends xn{constructor(t=yl.DEFAULT_IMAGE,r=yl.DEFAULT_MAPPING,a=_a,i=_a,n=hr,s=Di,o=sa,c=ia,l=yl.DEFAULT_ANISOTROPY,h=ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=bn(),this.name="",this.source=new ru(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=n,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let a=t[r];if(a===void 0){mt(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let i=this[r];if(i===void 0){mt(`Texture.setValues(): property '${r}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[r]=a}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),r||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case _a:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case _a:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ma.DEFAULT_IMAGE=null;Ma.DEFAULT_MAPPING=Gd;Ma.DEFAULT_ANISOTROPY=1;var ts,Lt=(ts=class{constructor(t=0,r=0,a=0,i=1){this.x=t,this.y=r,this.z=a,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,a,i){return this.x=t,this.y=r,this.z=a,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,a=this.y,i=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*a+s[8]*i+s[12]*n,this.y=s[1]*r+s[5]*a+s[9]*i+s[13]*n,this.z=s[2]*r+s[6]*a+s[10]*i+s[14]*n,this.w=s[3]*r+s[7]*a+s[11]*i+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let r=Tt(t.w,-1,1);this.w=2*Math.acos(r);let a=Math.sqrt(1-r*r);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let r,a,i,n,s=t.elements,o=s[0],c=s[4],l=s[8],h=s[1],d=s[5],u=s[9],p=s[2],v=s[6],_=s[10];if(Math.abs(c-h)<.01&&Math.abs(l-p)<.01&&Math.abs(u-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(l+p)<.1&&Math.abs(u+v)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let m=(o+1)/2,y=(d+1)/2,b=(_+1)/2,x=(c+h)/4,L=(l+p)/4,S=(u+v)/4;return m>y&&m>b?m<.01?(a=0,i=.707106781,n=.707106781):(a=Math.sqrt(m),i=x/a,n=L/a):y>b?y<.01?(a=.707106781,i=0,n=.707106781):(i=Math.sqrt(y),a=x/i,n=S/i):b<.01?(a=.707106781,i=.707106781,n=0):(n=Math.sqrt(b),a=L/n,i=S/n),this.set(a,i,n,r),this}let g=Math.sqrt((v-u)*(v-u)+(l-p)*(l-p)+(h-c)*(h-c));return Math.abs(g)<.001&&(g=1),this.x=(v-u)/g,this.y=(l-p)/g,this.z=(h-c)/g,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Tt(this.x,t.x,r.x),this.y=Tt(this.y,t.y,r.y),this.z=Tt(this.z,t.z,r.z),this.w=Tt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=Tt(this.x,t,r),this.y=Tt(this.y,t,r),this.z=Tt(this.z,t,r),this.w=Tt(this.w,t,r),this}clampLength(t,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Tt(a,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,a){return this.x=t.x+(r.x-t.x)*a,this.y=t.y+(r.y-t.y)*a,this.z=t.z+(r.z-t.z)*a,this.w=t.w+(r.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ts.prototype.isVector4=!0,ts),qm=class extends xn{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let a=r.count;for(let i=0;i<a;i++)this.textures[i]=new Ma({width:e,height:t,depth:r.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++){let s=this.textures[i],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new ru(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class extends qm{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},ef=class extends Ma{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=tr,this.minFilter=tr,this.wrapR=_a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ym=class extends Ma{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=tr,this.minFilter=tr,this.wrapR=_a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gn,dt=(gn=class{constructor(t,r,a,i,n,s,o,c,l,h,d,u,p,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,a,i,n,s,o,c,l,h,d,u,p,v,_,g)}set(t,r,a,i,n,s,o,c,l,h,d,u,p,v,_,g){let m=this.elements;return m[0]=t,m[4]=r,m[8]=a,m[12]=i,m[1]=n,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=v,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gn().fromArray(this.elements)}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(t){let r=this.elements,a=t.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,a){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,r,a){return this.set(t.x,r.x,a.x,0,t.y,r.y,a.y,0,t.z,r.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,a=t.elements,i=1/Dn.setFromMatrixColumn(t,0).length(),n=1/Dn.setFromMatrixColumn(t,1).length(),s=1/Dn.setFromMatrixColumn(t,2).length();return r[0]=a[0]*i,r[1]=a[1]*i,r[2]=a[2]*i,r[3]=0,r[4]=a[4]*n,r[5]=a[5]*n,r[6]=a[6]*n,r[7]=0,r[8]=a[8]*s,r[9]=a[9]*s,r[10]=a[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,a=t.x,i=t.y,n=t.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(i),l=Math.sin(i),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,p=s*d,v=o*h,_=o*d;r[0]=c*h,r[4]=-c*d,r[8]=l,r[1]=p+v*l,r[5]=u-_*l,r[9]=-o*c,r[2]=_-u*l,r[6]=v+p*l,r[10]=s*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,v=l*h,_=l*d;r[0]=u+_*o,r[4]=v*o-p,r[8]=s*l,r[1]=s*d,r[5]=s*h,r[9]=-o,r[2]=p*o-v,r[6]=_+u*o,r[10]=s*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,v=l*h,_=l*d;r[0]=u-_*o,r[4]=-s*d,r[8]=v+p*o,r[1]=p+v*o,r[5]=s*h,r[9]=_-u*o,r[2]=-s*l,r[6]=o,r[10]=s*c}else if(t.order==="ZYX"){let u=s*h,p=s*d,v=o*h,_=o*d;r[0]=c*h,r[4]=v*l-p,r[8]=u*l+_,r[1]=c*d,r[5]=_*l+u,r[9]=p*l-v,r[2]=-l,r[6]=o*c,r[10]=s*c}else if(t.order==="YZX"){let u=s*c,p=s*l,v=o*c,_=o*l;r[0]=c*h,r[4]=_-u*d,r[8]=v*d+p,r[1]=d,r[5]=s*h,r[9]=-o*h,r[2]=-l*h,r[6]=p*d+v,r[10]=u-_*d}else if(t.order==="XZY"){let u=s*c,p=s*l,v=o*c,_=o*l;r[0]=c*h,r[4]=-d,r[8]=l*h,r[1]=u*d+_,r[5]=s*h,r[9]=p*d-v,r[2]=v*d-p,r[6]=o*h,r[10]=_*d+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Jm)}lookAt(t,r,a){let i=this.elements;return ra.subVectors(t,r),ra.lengthSq()===0&&(ra.z=1),ra.normalize(),Ai.crossVectors(a,ra),Ai.lengthSq()===0&&(Math.abs(a.z)===1?ra.x+=1e-4:ra.z+=1e-4,ra.normalize(),Ai.crossVectors(a,ra)),Ai.normalize(),Fo.crossVectors(ra,Ai),i[0]=Ai.x,i[4]=Fo.x,i[8]=ra.x,i[1]=Ai.y,i[5]=Fo.y,i[9]=ra.y,i[2]=Ai.z,i[6]=Fo.z,i[10]=ra.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,n=this.elements,s=a[0],o=a[4],c=a[8],l=a[12],h=a[1],d=a[5],u=a[9],p=a[13],v=a[2],_=a[6],g=a[10],m=a[14],y=a[3],b=a[7],x=a[11],L=a[15],S=i[0],f=i[4],M=i[8],E=i[12],A=i[1],C=i[5],z=i[9],F=i[13],O=i[2],B=i[6],W=i[10],k=i[14],Z=i[3],te=i[7],ae=i[11],ye=i[15];return n[0]=s*S+o*A+c*O+l*Z,n[4]=s*f+o*C+c*B+l*te,n[8]=s*M+o*z+c*W+l*ae,n[12]=s*E+o*F+c*k+l*ye,n[1]=h*S+d*A+u*O+p*Z,n[5]=h*f+d*C+u*B+p*te,n[9]=h*M+d*z+u*W+p*ae,n[13]=h*E+d*F+u*k+p*ye,n[2]=v*S+_*A+g*O+m*Z,n[6]=v*f+_*C+g*B+m*te,n[10]=v*M+_*z+g*W+m*ae,n[14]=v*E+_*F+g*k+m*ye,n[3]=y*S+b*A+x*O+L*Z,n[7]=y*f+b*C+x*B+L*te,n[11]=y*M+b*z+x*W+L*ae,n[15]=y*E+b*F+x*k+L*ye,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[4],i=t[8],n=t[12],s=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],v=t[3],_=t[7],g=t[11],m=t[15],y=c*p-l*u,b=o*p-l*d,x=o*u-c*d,L=s*p-l*h,S=s*u-c*h,f=s*d-o*h;return r*(_*y-g*b+m*x)-a*(v*y-g*L+m*S)+i*(v*b-_*L+m*f)-n*(v*x-_*S+g*f)}determinantAffine(){let t=this.elements,r=t[0],a=t[4],i=t[8],n=t[1],s=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return r*(s*h-o*l)-a*(n*h-o*c)+i*(n*l-s*c)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,a){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=r,i[14]=a),this}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],n=t[3],s=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],v=t[12],_=t[13],g=t[14],m=t[15],y=r*o-a*s,b=r*c-i*s,x=r*l-n*s,L=a*c-i*o,S=a*l-n*o,f=i*l-n*c,M=h*_-d*v,E=h*g-u*v,A=h*m-p*v,C=d*g-u*_,z=d*m-p*_,F=u*m-p*g,O=y*F-b*z+x*C+L*A-S*E+f*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*F-c*z+l*C)*B,t[1]=(i*z-a*F-n*C)*B,t[2]=(_*f-g*S+m*L)*B,t[3]=(u*S-d*f-p*L)*B,t[4]=(c*A-s*F-l*E)*B,t[5]=(r*F-i*A+n*E)*B,t[6]=(g*x-v*f-m*b)*B,t[7]=(h*f-u*x+p*b)*B,t[8]=(s*z-o*A+l*M)*B,t[9]=(a*A-r*z-n*M)*B,t[10]=(v*S-_*x+m*y)*B,t[11]=(d*x-h*S-p*y)*B,t[12]=(o*E-s*C-c*M)*B,t[13]=(r*C-a*E+i*M)*B,t[14]=(_*b-v*L-g*y)*B,t[15]=(h*L-d*b+u*y)*B,this}scale(t){let r=this.elements,a=t.x,i=t.y,n=t.z;return r[0]*=a,r[4]*=i,r[8]*=n,r[1]*=a,r[5]*=i,r[9]*=n,r[2]*=a,r[6]*=i,r[10]*=n,r[3]*=a,r[7]*=i,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,a,i))}makeTranslation(t,r,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,a,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let a=Math.cos(r),i=Math.sin(r),n=1-a,s=t.x,o=t.y,c=t.z,l=n*s,h=n*o;return this.set(l*s+a,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+a,h*c-i*s,0,l*c-i*o,h*c+i*s,n*c*c+a,0,0,0,0,1),this}makeScale(t,r,a){return this.set(t,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,r,a,i,n,s){return this.set(1,a,n,0,t,1,s,0,r,i,1,0,0,0,0,1),this}compose(t,r,a){let i=this.elements,n=r._x,s=r._y,o=r._z,c=r._w,l=n+n,h=s+s,d=o+o,u=n*l,p=n*h,v=n*d,_=s*h,g=s*d,m=o*d,y=c*l,b=c*h,x=c*d,L=a.x,S=a.y,f=a.z;return i[0]=(1-(_+m))*L,i[1]=(p+x)*L,i[2]=(v-b)*L,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(u+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(v+b)*f,i[9]=(g-y)*f,i[10]=(1-(u+_))*f,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,r,a){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let n=this.determinantAffine();if(n===0)return a.set(1,1,1),r.identity(),this;let s=Dn.set(i[0],i[1],i[2]).length(),o=Dn.set(i[4],i[5],i[6]).length(),c=Dn.set(i[8],i[9],i[10]).length();n<0&&(s=-s),Pa.copy(this);let l=1/s,h=1/o,d=1/c;return Pa.elements[0]*=l,Pa.elements[1]*=l,Pa.elements[2]*=l,Pa.elements[4]*=h,Pa.elements[5]*=h,Pa.elements[6]*=h,Pa.elements[8]*=d,Pa.elements[9]*=d,Pa.elements[10]*=d,r.setFromRotationMatrix(Pa),a.x=s,a.y=o,a.z=c,this}makePerspective(t,r,a,i,n,s,o=Fa,c=!1){let l=this.elements,h=2*n/(r-t),d=2*n/(a-i),u=(r+t)/(r-t),p=(a+i)/(a-i),v,_;if(c)v=n/(s-n),_=s*n/(s-n);else if(o===Fa)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===eo)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,a,i,n,s,o=Fa,c=!1){let l=this.elements,h=2/(r-t),d=2/(a-i),u=-(r+t)/(r-t),p=-(a+i)/(a-i),v,_;if(c)v=1/(s-n),_=s/(s-n);else if(o===Fa)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===eo)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<16;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<16;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t[r+9]=a[9],t[r+10]=a[10],t[r+11]=a[11],t[r+12]=a[12],t[r+13]=a[13],t[r+14]=a[14],t[r+15]=a[15],t}},gn.prototype.isMatrix4=!0,gn),Dn=new ne,Pa=new dt,Zm=new ne(0,0,0),Jm=new ne(1,1,1),Ai=new ne,Fo=new ne,ra=new ne,L0=new dt,P0=new pr,ya=class tf{constructor(t=0,r=0,a=0,i=tf.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=a,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,a,i=this._order){return this._x=t,this._y=r,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,a=!0){let i=t.elements,n=i[0],s=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(r){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,a){return L0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(L0,r,a)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ya.DEFAULT_ORDER="XYZ";var rf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Km=0,I0=new ne,Un=new pr,ti=new dt,Oo=new ne,Fs=new ne,$m=new ne,Qm=new pr,D0=new ne(1,0,0),U0=new ne(0,1,0),F0=new ne(0,0,1),O0={type:"added"},eg={type:"removed"},Fn={type:"childadded",child:null},Lc={type:"childremoved",child:null},Pc=!0,Ic=!0,Wr=class af extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=af.DEFAULT_UP.clone();let t=new ne,r=new ya,a=new pr,i=new ne(1,1,1);function n(){a.setFromEuler(r,!1)}function s(){r.setFromQuaternion(a,void 0,!1)}r._onChange(n),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new bt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Un.setFromAxisAngle(t,r),this.quaternion.multiply(Un),this}rotateOnWorldAxis(t,r){return Un.setFromAxisAngle(t,r),this.quaternion.premultiply(Un),this}rotateX(t){return this.rotateOnAxis(D0,t)}rotateY(t){return this.rotateOnAxis(U0,t)}rotateZ(t){return this.rotateOnAxis(F0,t)}translateOnAxis(t,r){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(D0,t)}translateY(t){return this.translateOnAxis(U0,t)}translateZ(t){return this.translateOnAxis(F0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,r,a){t.isVector3?Oo.copy(t):Oo.set(t,r,a);let i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Fs,Oo,this.up):ti.lookAt(Oo,Fs,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),Un.setFromRotationMatrix(ti),this.quaternion.premultiply(Un.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(_t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O0),Fn.child=t,this.dispatchEvent(Fn),Fn.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(eg),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O0),Fn.child=t,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let a=0,i=this.children.length;a<i;a++){let n=this.children[a].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,a=[]){this[t]===r&&a.push(this);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].getObjectsByProperty(t,r,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,$m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,a=t.y,i=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*a-n[8]*i,n[13]+=a-n[1]*r-n[5]*a-n[9]*i,n[14]+=i-n[2]*r-n[6]*a-n[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateMatrixWorld(t)}updateWorldMatrix(t,r,a=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let r=t===void 0||typeof t=="string",a={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];n(t.shapes,d)}else n(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(n(t.materials,this.material[c]));i.material=o}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(n(t.animations,c))}}if(r){let o=s(t.geometries),c=s(t.materials),l=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),l.length>0&&(a.textures=l),h.length>0&&(a.images=h),d.length>0&&(a.shapes=d),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),v.length>0&&(a.nodes=v)}return a.object=i,a;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let a=0;a<t.children.length;a++){let i=t.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}};Wr.DEFAULT_UP=new ne(0,1,0);var nr=class extends Wr{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},Dc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,i=null,n=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,r),g=this._getHandJoint(c,v);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=l.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&i!==null&&(a=i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return s!==null&&(s.visible=a!==null),o!==null&&(o.visible=i!==null),c!==null&&(c.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new nr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ia={h:0,s:0,l:0},un={h:0,s:0,l:0};function Uc(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var Ze=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ur){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Ct.workingColorSpace){if(e=eu(e,1),t=Tt(t,0,1),r=Tt(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,n=2*r-i;this.r=Uc(n,i,e+1/3),this.g=Uc(n,i,e),this.b=Uc(n,i,e-1/3)}return Ct.colorSpaceToWorking(this,a),this}setStyle(e,t=Ur){function r(i){i!==void 0&&parseFloat(i)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,n=a[1],s=a[2];switch(n){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=a[1],n=i.length;if(n===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(i,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ur){let r=nf[e.toLowerCase()];return r!==void 0?this.setHex(r,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ur){return Ct.workingToColorSpace(Dr.copy(this),e),Math.round(Tt(Dr.r*255,0,255))*65536+Math.round(Tt(Dr.g*255,0,255))*256+Math.round(Tt(Dr.b*255,0,255))}getHexString(e=Ur){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Dr.copy(this),t);let r=Dr.r,a=Dr.g,i=Dr.b,n=Math.max(r,a,i),s=Math.min(r,a,i),o,c,l=(s+n)/2;if(s===n)o=0,c=0;else{let h=n-s;switch(c=l<=.5?h/(n+s):h/(2-n-s),n){case r:o=(a-i)/h+(a<i?6:0);break;case a:o=(i-r)/h+2;break;case i:o=(r-a)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=l,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Dr.copy(this),t),e.r=Dr.r,e.g=Dr.g,e.b=Dr.b,e}getStyle(e=Ur){Ct.workingToColorSpace(Dr.copy(this),e);let t=Dr.r,r=Dr.g,a=Dr.b;return e!==Ur?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Ia),this.setHSL(Ia.h+e,Ia.s+t,Ia.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ia),e.getHSL(un),Ia.s===0&&(Ia.h=un.h),un.s===0&&(un.h=Ia.h);let r=Zs(Ia.h,un.h,t),a=Zs(Ia.s,un.s,t),i=Zs(Ia.l,un.l,t);return this.setHSL(r,a,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,a=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*a,this.g=i[1]*t+i[4]*r+i[7]*a,this.b=i[2]*t+i[5]*r+i[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dr=new Ze;Ze.NAMES=nf;var Il=class extends Wr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ya,this.environmentIntensity=1,this.environmentRotation=new ya,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Da=new ne,ri=new ne,Fc=new ne,ai=new ne,On=new ne,zn=new ne,z0=new ne,Oc=new ne,zc=new ne,Bc=new ne,kc=new Lt,Gc=new Lt,Vc=new Lt,B0=class qn{constructor(t=new ne,r=new ne,a=new ne){this.a=t,this.b=r,this.c=a}static getNormal(t,r,a,i){i.subVectors(a,r),Da.subVectors(t,r),i.cross(Da);let n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,r,a,i,n){Da.subVectors(i,r),ri.subVectors(a,r),Fc.subVectors(t,r);let s=Da.dot(Da),o=Da.dot(ri),c=Da.dot(Fc),l=ri.dot(ri),h=ri.dot(Fc),d=s*l-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,v=(s*h-o*c)*u;return n.set(1-p-v,v,p)}static containsPoint(t,r,a,i){return this.getBarycoord(t,r,a,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,r,a,i,n,s,o,c){return this.getBarycoord(t,r,a,i,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,ai.x),c.addScaledVector(s,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(t,r,a,i,n,s){return kc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,r),Gc.fromBufferAttribute(t,a),Vc.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(kc,n.x),s.addScaledVector(Gc,n.y),s.addScaledVector(Vc,n.z),s}static isFrontFacing(t,r,a,i){return Da.subVectors(a,r),ri.subVectors(t,r),Da.cross(ri).dot(i)<0}set(t,r,a){return this.a.copy(t),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(t,r,a,i){return this.a.copy(t[r]),this.b.copy(t[a]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,r,a,i){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Da.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Da.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return qn.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,a,i,n){return qn.getInterpolation(t,this.a,this.b,this.c,r,a,i,n)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let a=this.a,i=this.b,n=this.c,s,o;On.subVectors(i,a),zn.subVectors(n,a),Oc.subVectors(t,a);let c=On.dot(Oc),l=zn.dot(Oc);if(c<=0&&l<=0)return r.copy(a);zc.subVectors(t,i);let h=On.dot(zc),d=zn.dot(zc);if(h>=0&&d<=h)return r.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return s=c/(c-h),r.copy(a).addScaledVector(On,s);Bc.subVectors(t,n);let p=On.dot(Bc),v=zn.dot(Bc);if(v>=0&&p<=v)return r.copy(n);let _=p*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),r.copy(a).addScaledVector(zn,o);let g=h*v-p*d;if(g<=0&&d-h>=0&&p-v>=0)return z0.subVectors(n,i),o=(d-h)/(d-h+(p-v)),r.copy(i).addScaledVector(z0,o);let m=1/(g+_+u);return s=_*m,o=u*m,r.copy(a).addScaledVector(On,s).addScaledVector(zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=i.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ua):Ua.fromBufferAttribute(i,n),Ua.applyMatrix4(e.matrixWorld),this.expandByPoint(Ua);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),zo.copy(r.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let a=e.children;for(let i=0,n=a.length;i<n;i++)this.expandByObject(a[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ua),Ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Os),Bo.subVectors(this.max,Os),Bn.subVectors(e.a,Os),kn.subVectors(e.b,Os),Gn.subVectors(e.c,Os),!Hc(rg,Bn,kn,Gn,Bo)))return!1;Ri.subVectors(kn,Bn),Ci.subVectors(Gn,kn),dn.subVectors(Bn,Gn);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-dn.z,dn.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,dn.z,0,-dn.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-dn.y,dn.x,0];return Hc(t,Bn,kn,Gn,Bo)?(ko.crossVectors(Ri,Ci),t=[ko.x,ko.y,ko.z],Hc(t,Bn,kn,Gn,Bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Ua=new ne,zo=new Oi,Bn=new ne,kn=new ne,Gn=new ne,Ri=new ne,Ci=new ne,dn=new ne,Os=new ne,Bo=new ne,ko=new ne,fn=new ne,rg=[1,0,0,0,1,0,0,0,1];function Hc(e,t,r,a,i){for(let n=0,s=e.length-3;n<=s;n+=3){fn.fromArray(e,n);let o=i.x*Math.abs(fn.x)+i.y*Math.abs(fn.y)+i.z*Math.abs(fn.z),c=t.dot(fn),l=r.dot(fn),h=a.dot(fn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var lr=new ne,Go=new tt,ag=0,Or=class extends xn{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=xm,this.updateRanges=[],this.gpuType=na,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix4(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)lr.fromBufferAttribute(this,t),lr.applyNormalMatrix(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)lr.fromBufferAttribute(this,t),lr.transformDirection(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}},sf=class extends Or{constructor(e,t,r){super(new Uint16Array(e),t,r)}},of=class extends Or{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Nt=class extends Or{constructor(e,t,r){super(new Float32Array(e),t,r)}},ig=new Oi,zs=new ne,Wc=new ne,zi=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):ig.setFromPoints(e).getCenter(r);let a=0;for(let i=0,n=e.length;i<n;i++)a=Math.max(a,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(zs,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Wc)),this.expandByPoint(zs.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,va=new dt,Xc=new Wr,Vn=new ne,aa=new Oi,Bs=new Oi,Va=new ne,Vo=new ne,Ho=new ne,Kt=class lf extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?of:sf)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,a=0){this.groups.push({start:t,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let n=new bt().getNormalMatrix(t);a.applyNormalMatrix(n),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return va.makeRotationFromQuaternion(t),this.applyMatrix4(va),this}rotateX(t){return va.makeRotationX(t),this.applyMatrix4(va),this}rotateY(t){return va.makeRotationY(t),this.applyMatrix4(va),this}rotateZ(t){return va.makeRotationZ(t),this.applyMatrix4(va),this}translate(t,r,a){return va.makeTranslation(t,r,a),this.applyMatrix4(va),this}scale(t,r,a){return va.makeScale(t,r,a),this.applyMatrix4(va),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Nt(a,3))}else{let a=Math.min(t.length,r.count);for(let i=0;i<a;i++){let n=t[i];r.setXYZ(i,n.x,n.y,n.z||0)}t.length>r.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let a=0,i=r.length;a<i;a++){let n=r[a];aa.setFromBufferAttribute(n),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,aa.min),Ho.addVectors(this.boundingBox.max,aa.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(aa.min),this.boundingBox.expandByPoint(aa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(t){let a=this.boundingSphere.center;if(aa.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vo.addVectors(aa.min,Bs.min),Ho.addVectors(aa.max,Bs.max),aa.expandByPoint(Vo),aa.expandByPoint(Ho)):(aa.expandByPoint(Bs.min),aa.expandByPoint(Bs.max))}aa.getCenter(a);let i=0;for(let n=0,s=t.count;n<s;n++)Va.fromBufferAttribute(t,n),i=Math.max(i,a.distanceToSquared(Va));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Va.fromBufferAttribute(o,l),c&&(Vn.fromBufferAttribute(t,l),Va.add(Vn)),i=Math.max(i,a.distanceToSquared(Va))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=r.position,i=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new Or(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(a.count);for(let E=0;E<a.count;E++)o[E]=new ne,c[E]=new ne;let h=new ne,d=new ne,u=new ne,p=new tt,v=new tt,_=new tt,g=new ne,m=new ne;function y(E,A,C){l[E]=l[A]=l[C]=1,h.fromBufferAttribute(a,E),d.fromBufferAttribute(a,A),u.fromBufferAttribute(a,C),p.fromBufferAttribute(n,E),v.fromBufferAttribute(n,A),_.fromBufferAttribute(n,C),d.sub(h),u.sub(h),v.sub(p),_.sub(p);let z=1/(v.x*_.y-_.x*v.y);isFinite(z)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(z),m.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(z),o[E].add(g),o[A].add(g),o[C].add(g),c[E].add(m),c[A].add(m),c[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,A=b.length;E<A;++E){let C=b[E],z=C.start,F=C.count;for(let O=z,B=Math.min(t.count,z+F);O<B;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new ne,L=new ne,S=new ne,f=new ne;function M(E){S.fromBufferAttribute(i,E),f.copy(S);let A=o[E];x.copy(A),x.sub(S.multiplyScalar(S.dot(A))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),L.crossVectors(f,A);let C=L.dot(c[E])<0?-1:1;s.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,A=a.count;E<A;++E)l[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new Or(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let i=new ne,n=new ne,s=new ne,o=new ne,c=new ne,l=new ne,h=new ne,d=new ne;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(r,v),n.fromBufferAttribute(r,_),s.fromBufferAttribute(r,g),h.subVectors(s,n),d.subVectors(i,n),h.cross(d),o.fromBufferAttribute(a,v),c.fromBufferAttribute(a,_),l.fromBufferAttribute(a,g),o.add(h),c.add(h),l.add(h),a.setXYZ(v,o.x,o.y,o.z),a.setXYZ(_,c.x,c.y,c.z),a.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=r.count;u<p;u+=3)i.fromBufferAttribute(r,u+0),n.fromBufferAttribute(r,u+1),s.fromBufferAttribute(r,u+2),h.subVectors(s,n),d.subVectors(i,n),h.cross(d),a.setXYZ(u+0,h.x,h.y,h.z),a.setXYZ(u+1,h.x,h.y,h.z),a.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,a=t.count;r<a;r++)Va.fromBufferAttribute(t,r),Va.normalize(),t.setXYZ(r,Va.x,Va.y,Va.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let m=0;m<h;m++)u[v++]=l[p++]}return new Or(u,h,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new lf,a=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,a);r.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let c=[],l=n[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,a);c.push(p)}r.morphAttributes[o]=c}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];r.addGroup(l.start,l.count,l.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let a=this.attributes;for(let c in a){let l=a[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},n=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(r))}let n=t.morphAttributes;for(let l in n){let h=[],d=n[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(r));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new ne,sg=new ne,og=new bt,Li=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let a=jc.subVectors(r,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let a=e.delta(jc),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(a,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||og.getNormalMatrix(e),a=this.coplanarPoint(jc).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lg=0,wn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=qs,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Ll,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tc,this.stencilZFail=Tc,this.stencilZPass=Tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(i){let n=[];for(let s in i){let o=i[s];delete o.metadata,n.push(o)}return n}if(t){let i=a(e.textures),n=a(e.images);i.length>0&&(r.textures=i),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Li().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new tt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let a=t.length;r=new Array(a);for(let i=0;i!==a;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ni=new ne,qc=new ne,Wo=new ne,Xo=new ne,au=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){qc.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(qc);let i=e.distanceTo(t)*.5,n=-this.direction.dot(Wo),s=Xo.dot(this.direction),o=-Xo.dot(Wo),c=Xo.lengthSq(),l=Math.abs(1-n*n),h,d,u,p;if(l>0)if(h=n*o-s,d=n*s-o,p=i*l,h>=0)if(d>=-p)if(d<=p){let v=1/l;h*=v,d*=v,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+c}else d=i,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;else d=-i,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-n*i+s)),d=h>0?-i:Math.min(Math.max(-i,-o),i),u=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-i,-o),i),u=d*(d+2*o)+c):(h=Math.max(0,-(n*i+s)),d=h>0?i:Math.min(Math.max(-i,-o),i),u=-h*h+d*(d+2*o)+c);else d=n>0?-i:i,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(qc).addScaledVector(Wo,d),u}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let r=ni.dot(this.direction),a=ni.dot(ni)-r*r,i=e.radius*e.radius;if(a>i)return null;let n=Math.sqrt(i-a),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,i,n,s,o,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(r=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(r=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,n=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,n=(e.min.y-d.y)*l),r>n||i>a||((i>r||isNaN(r))&&(r=i),(n<a||isNaN(a))&&(a=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),r>o||s>a)||((s>r||r!==r)&&(r=s),(o<a||a!==a)&&(a=o),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,r,a,i){let n=this.origin,s=this.direction,o=s.x,c=s.y,l=s.z,h=e.x-n.x,d=e.y-n.y,u=e.z-n.z,p=t.x-n.x,v=t.y-n.y,_=t.z-n.z,g=r.x-n.x,m=r.y-n.y,y=r.z-n.z,b=Math.abs(o),x=Math.abs(c),L=Math.abs(l),S,f,M,E,A,C,z,F,O,B,W,k;if(b>=x&&b>=L?(M=o,C=h,O=p,k=g,o>=0?(S=c,f=l,E=d,A=u,z=v,F=_,B=m,W=y):(S=l,f=c,E=u,A=d,z=_,F=v,B=y,W=m)):x>=L?(M=c,C=d,O=v,k=m,c>=0?(S=l,f=o,E=u,A=h,z=_,F=p,B=y,W=g):(S=o,f=l,E=h,A=u,z=p,F=_,B=g,W=y)):(M=l,C=u,O=_,k=y,l>=0?(S=o,f=c,E=h,A=d,z=p,F=v,B=g,W=m):(S=c,f=o,E=d,A=h,z=v,F=p,B=m,W=g)),M===0)return null;let Z=S/M,te=f/M,ae=1/M,ye=E-Z*C,Ue=A-te*C,me=z-Z*O,ge=F-te*O,Ee=B-Z*k,we=W-te*k,ke=Ee*ge-we*me,De=ye*we-Ue*Ee,Ye=me*Ue-ge*ye;if(a){if(ke<0||De<0||Ye<0)return null}else if((ke<0||De<0||Ye<0)&&(ke>0||De>0||Ye>0))return null;let ue=ke+De+Ye;if(ue===0)return null;let oe=ae*(ke*C+De*O+Ye*k);return(ue>0?oe<0:oe>0)?null:this.at(oe/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},iu=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ya,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},k0=new dt,pn=new au,jo=new zi,G0=new ne,qo=new ne,Yo=new ne,Zo=new ne,V0=new ne,H0=new ne,W0=new ne,Jo=new tt,Ko=new tt,$o=new tt,Yc=new Lt,Qo=new Lt,X0=new ne,el=new ne,zt=class extends Wr{constructor(e=new Kt,t=new iu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let n=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let a=this.geometry,i=a.attributes[e],n=a.morphAttributes[e],s=a.morphTargetsRelative;r.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(n&&o){Qo.setScalar(0);for(let c=0,l=n.length;c<l;c++){let h=o[c];h!==0&&(Yc.fromBufferAttribute(n[c],t),s?Qo.addScaledVector(Yc,h):Qo.addScaledVector(Yc.sub(r),h))}r.add(Qo)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),jo.copy(r.boundingSphere),jo.applyMatrix4(i),pn.copy(e.ray).recast(e.near),!(jo.containsPoint(pn.origin)===!1&&(pn.intersectSphere(jo,G0)===null||pn.origin.distanceToSquared(G0)>(e.far-e.near)**2))&&(k0.copy(i).invert(),pn.copy(e.ray).applyMatrix4(k0),!(r.boundingBox!==null&&pn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,pn)))}_computeIntersections(e,t,r){let a,i=this.geometry,n=this.material,s=i.index,o=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,h=i.attributes.normal,d=i.groups,u=i.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=n[_.materialIndex],m=Math.max(_.start,u.start),y=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let b=m,x=y;b<x;b+=3){let L=s.getX(b),S=s.getX(b+1),f=s.getX(b+2);a=tl(this,g,e,r,c,l,h,L,S,f),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=_.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=p,g=v;_<g;_+=3){let m=s.getX(_),y=s.getX(_+1),b=s.getX(_+2);a=tl(this,n,e,r,c,l,h,m,y,b),a&&(a.faceIndex=Math.floor(_/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=n[_.materialIndex],m=Math.max(_.start,u.start),y=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=m,x=y;b<x;b+=3){let L=b,S=b+1,f=b+2;a=tl(this,g,e,r,c,l,h,L,S,f),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=_.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=p,g=v;_<g;_+=3){let m=_,y=_+1,b=_+2;a=tl(this,n,e,r,c,l,h,m,y,b),a&&(a.faceIndex=Math.floor(_/3),t.push(a))}}}};function cg(e,t,r,a,i,n,s,o){let c;if(t.side===Fr?c=a.intersectTriangle(s,n,i,!0,o):c=a.intersectTriangle(i,n,s,t.side===vn,o),c===null)return null;el.copy(o),el.applyMatrix4(e.matrixWorld);let l=r.ray.origin.distanceTo(el);return l<r.near||l>r.far?null:{distance:l,point:el.clone(),object:e}}function tl(e,t,r,a,i,n,s,o,c,l){e.getVertexAttribute("position",o,qo),e.getVertexAttribute("position",c,Yo),e.getVertexAttribute("position",l,Zo);let h=cg(e,t,r,a,qo,Yo,Zo,X0);if(h){let d=new ne;B0.getBarycoord(X0,qo,Yo,Zo,d),i&&(e.getVertexAttribute("uv",o,Jo),e.getVertexAttribute("uv",c,Ko),e.getVertexAttribute("uv",l,$o),h.uv=new tt().addScaledVector(Jo,d.x).addScaledVector(Ko,d.y).addScaledVector($o,d.z)),n&&(e.getVertexAttribute("uv1",o,Jo),e.getVertexAttribute("uv1",c,Ko),e.getVertexAttribute("uv1",l,$o),h.uv1=new tt().addScaledVector(Jo,d.x).addScaledVector(Ko,d.y).addScaledVector($o,d.z)),s&&(e.getVertexAttribute("normal",o,V0),e.getVertexAttribute("normal",c,H0),e.getVertexAttribute("normal",l,W0),h.normal=new ne().addScaledVector(V0,d.x).addScaledVector(H0,d.y).addScaledVector(W0,d.z),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ne,materialIndex:0};B0.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=d}return h}var ks=new Lt,j0=new Lt,q0=new Lt,Y0=new Lt,Gs=new Lt,rl=new ne,Zc=new zi,Z0=new dt,Jc=new au,zr=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_0,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let r=this.material,a=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(a),e.ray.intersectsSphere(Zc)!==!1&&(Z0.copy(a).invert(),Jc.copy(e.ray).applyMatrix4(Z0),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexAttribute(e,t,r){return super.getVertexAttribute(e,t,r),e==="position"?this.applyBoneTransform(t,r):(e==="normal"||e==="tangent")&&(Gs.set(r.x,r.y,r.z,0),this.applyBoneTransform(t,Gs),r.x=Gs.x,r.y=Gs.y,r.z=Gs.z),r}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let r=0,a=t.count;r<a;r++){e.fromBufferAttribute(t,r);let i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():mt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let r=this.skeleton,a=this.geometry;j0.fromBufferAttribute(a.attributes.skinIndex,e),q0.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(ks.copy(t),t.set(0,0,0,0)):(ks.set(t.x,t.y,t.z,1),t.set(0,0,0)),ks.applyMatrix4(this.bindMatrix);for(let i=0;i<4;i++){let n=q0.getComponent(i);if(n!==0){let s=j0.getComponent(i);Y0.copy(ks).applyMatrix4(r.boneInverses[s]).applyMatrix4(r.bones[s].matrixWorld),t.addScaledVector(Y0,n)}}return t.isVector4&&(t.w=ks.w),t.applyMatrix4(this.bindMatrixInverse)}},nu=class extends Wr{constructor(){super(),this.isBone=!0,this.type="Bone"}},ro=class extends Ma{constructor(e=null,t=1,r=1,a,i,n,s,o,c=tr,l=tr,h,d){super(null,n,s,o,c,l,a,i,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},J0=new dt,hg=new dt,Dl=class cf{constructor(t=[],r=[]){this.uuid=bn(),this.bones=t.slice(0),this.boneInverses=r,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,r=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),r.length===0)this.calculateInverses();else if(t.length!==r.length){mt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,i=this.bones.length;a<i;a++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,r=this.bones.length;t<r;t++){let a=new dt;this.bones[t]&&a.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let t=0,r=this.bones.length;t<r;t++){let a=this.bones[t];a&&a.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,r=this.bones.length;t<r;t++){let a=this.bones[t];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){let t=this.bones,r=this.boneInverses,a=this.boneMatrices,i=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:hg;J0.multiplyMatrices(o,r[n]),J0.toArray(a,n*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new cf(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let r=new Float32Array(t*t*4);r.set(this.boneMatrices);let a=new ro(r,t,t,sa,na);return a.needsUpdate=!0,this.boneMatrices=r,this.boneTexture=a,this}getBoneByName(t){for(let r=0,a=this.bones.length;r<a;r++){let i=this.bones[r];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,r){this.uuid=t.uuid;for(let a=0,i=t.bones.length;a<i;a++){let n=t.bones[a],s=r[n];s===void 0&&(mt("Skeleton: No bone found with UUID:",n),s=new nu),this.bones.push(s),this.boneInverses.push(new dt().fromArray(t.boneInverses[a]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let r=this.bones,a=this.boneInverses;for(let i=0,n=r.length;i<n;i++){let s=r[i];t.bones.push(s.uuid);let o=a[i];t.boneInverses.push(o.toArray())}return t}},Ui=class extends Or{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hn=new dt,K0=new dt,al=[],$0=new Oi,ug=new dt,Vs=new zt,Hs=new zi,Ya=class extends zt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Hn),$0.copy(e.boundingBox).applyMatrix4(Hn),this.boundingBox.union($0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Hn),Hs.copy(e.boundingSphere).applyMatrix4(Hn),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,i=r.length+1,n=e*i+1;for(let s=0;s<r.length;s++)r[s]=a[n+s]}raycast(e,t){let r=this.matrixWorld,a=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(r),e.ray.intersectsSphere(Hs)!==!1))for(let i=0;i<a;i++){this.getMatrixAt(i,Hn),K0.multiplyMatrices(r,Hn),Vs.matrixWorld=K0,Vs.raycast(e,al);for(let n=0,s=al.length;n<s;n++){let o=al[n];o.instanceId=i,o.object=this,t.push(o)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(a*this.count),a,this.count,Jh,na));let i=this.morphTexture.source.data.data,n=0;for(let c=0;c<r.length;c++)n+=r[c];let s=this.geometry.morphTargetsRelative?1:1-n,o=a*e;return i[o]=s,i.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mn=new zi,dg=new tt(.5,.5),il=new ne,to=class{constructor(e=new Li,t=new Li,r=new Li,a=new Li,i=new Li,n=new Li){this.planes=[e,t,r,a,i,n]}set(e,t,r,a,i,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(a),s[4].copy(i),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Fa,r=!1){let a=this.planes,i=e.elements,n=i[0],s=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],p=i[8],v=i[9],_=i[10],g=i[11],m=i[12],y=i[13],b=i[14],x=i[15];if(a[0].setComponents(c-n,u-l,g-p,x-m).normalize(),a[1].setComponents(c+n,u+l,g+p,x+m).normalize(),a[2].setComponents(c+s,u+h,g+v,x+y).normalize(),a[3].setComponents(c-s,u-h,g-v,x-y).normalize(),r)a[4].setComponents(o,d,_,b).normalize(),a[5].setComponents(c-o,u-d,g-_,x-b).normalize();else if(a[4].setComponents(c-o,u-d,g-_,x-b).normalize(),t===Fa)a[5].setComponents(c+o,u+d,g+_,x+b).normalize();else if(t===eo)a[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mn)}intersectsSprite(e){mn.center.set(0,0,0);let t=dg.distanceTo(e.center);return mn.radius=.7071067811865476+t,mn.applyMatrix4(e.matrixWorld),this.intersectsSphere(mn)}intersectsSphere(e){let t=this.planes,r=e.center,a=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let a=t[r];if(il.x=a.normal.x>0?e.max.x:e.min.x,il.y=a.normal.y>0?e.max.y:e.min.y,il.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Q0=new dt,fg=class hf{constructor(){this.coordinateSystem=Fa,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,a=this._frustums;for(let i=0;i<r.length;i++){let n=r[i];Q0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),a[i]===void 0&&(a[i]=new to),a[i].setFromProjectionMatrix(Q0,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,a=t._frustums;for(let i=0;i<t._count;i++)r[i]===void 0&&(r[i]=new to),r[i].copy(a[i]);return this._count=t._count,this}clone(){return new hf().copy(this)}},pg=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new dt,Vh=new au,nl=new zi,sl=new ne,uf=class extends Wr{constructor(e=new Kt,t=new pg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.matrixWorld,i=e.params.Points.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),nl.copy(r.boundingSphere),nl.applyMatrix4(a),nl.radius+=i,e.ray.intersectsSphere(nl)===!1)return;ed.copy(a).invert(),Vh.copy(e.ray).applyMatrix4(ed);let s=i/a.getMaxScaleOnAxis(),o=s*s,c=r.index,l=r.attributes.position;if(c!==null){let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let v=c.getX(u);sl.fromBufferAttribute(l,v),td(sl,v,o,a,e,t,this)}}else{let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++)sl.fromBufferAttribute(l,u),td(sl,u,o,a,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let n=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}};function td(e,t,r,a,i,n,s){let o=Vh.distanceSqToPoint(e);if(o<r){let c=new ne;Vh.closestPointToPoint(e,c),c.applyMatrix4(a);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;n.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var df=class extends Ma{constructor(e=[],t=Ii,r,a,i,n,s,o,c,l){super(e,t,r,a,i,n,s,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ff=class extends Ma{constructor(e,t,r,a,i,n,s,o,c){super(e,t,r,a,i,n,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends Ma{constructor(e,t,r=qa,a,i,n,s=tr,o=tr,c,l=hi,h=1){if(l!==hi&&l!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,a,i,n,s,o,l,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ru(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pf=class extends os{constructor(e,t=qa,r=Ii,a,i,n=tr,s=tr,o,c=hi){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,r,a,i,n,s,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mf=class extends Ma{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ut=class gf extends Kt{constructor(t=1,r=1,a=1,i=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:a,widthSegments:i,heightSegments:n,depthSegments:s};let o=this;i=Math.floor(i),n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,a,r,t,s,n,0),v("z","y","x",1,-1,a,r,-t,s,n,1),v("x","z","y",1,1,t,a,r,i,s,2),v("x","z","y",1,-1,t,a,-r,i,s,3),v("x","y","z",1,-1,t,r,a,i,n,4),v("x","y","z",-1,-1,t,r,-a,i,n,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function v(_,g,m,y,b,x,L,S,f,M,E){let A=x/f,C=L/M,z=x/2,F=L/2,O=S/2,B=f+1,W=M+1,k=0,Z=0,te=new ne;for(let ae=0;ae<W;ae++){let ye=ae*C-F;for(let Ue=0;Ue<B;Ue++){let me=Ue*A-z;te[_]=me*y,te[g]=ye*b,te[m]=O,l.push(te.x,te.y,te.z),te[_]=0,te[g]=0,te[m]=S>0?1:-1,h.push(te.x,te.y,te.z),d.push(Ue/f),d.push(1-ae/M),k+=1}}for(let ae=0;ae<M;ae++)for(let ye=0;ye<f;ye++){let Ue=u+ye+B*ae,me=u+ye+B*(ae+1),ge=u+(ye+1)+B*(ae+1),Ee=u+(ye+1)+B*ae;c.push(Ue,me,Ee),c.push(me,ge,Ee),Z+=6}o.addGroup(p,Z,E),p+=Z,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gf(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ge=class vf extends Kt{constructor(t=1,r=1,a=1,i=32,n=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:a,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),n=Math.floor(n);let h=[],d=[],u=[],p=[],v=0,_=[],g=a/2,m=0;y(),s===!1&&(t>0&&b(!0),r>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function y(){let x=new ne,L=new ne,S=0,f=(r-t)/a;for(let M=0;M<=n;M++){let E=[],A=M/n,C=A*(r-t)+t;for(let z=0;z<=i;z++){let F=z/i,O=F*c+o,B=Math.sin(O),W=Math.cos(O);L.x=C*B,L.y=-A*a+g,L.z=C*W,d.push(L.x,L.y,L.z),x.set(B,f,W).normalize(),u.push(x.x,x.y,x.z),p.push(F,1-A),E.push(v++)}_.push(E)}for(let M=0;M<i;M++)for(let E=0;E<n;E++){let A=_[E][M],C=_[E+1][M],z=_[E+1][M+1],F=_[E][M+1];(t>0||E!==0)&&(h.push(A,C,F),S+=3),(r>0||E!==n-1)&&(h.push(C,z,F),S+=3)}l.addGroup(m,S,0),m+=S}function b(x){let L=v,S=new tt,f=new ne,M=0,E=x===!0?t:r,A=x===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,g*A,0),u.push(0,A,0),p.push(.5,.5),v++;let C=v;for(let z=0;z<=i;z++){let F=z/i*c+o,O=Math.cos(F),B=Math.sin(F);f.x=E*B,f.y=g*A,f.z=E*O,d.push(f.x,f.y,f.z),u.push(0,A,0),S.x=O*.5+.5,S.y=B*.5*A+.5,p.push(S.x,S.y),v++}for(let z=0;z<i;z++){let F=L+z,O=C+z;x===!0?h.push(O,O+1,F):h.push(O+1,O,F),M+=3}l.addGroup(m,M,x===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,a=this.getPoint(0),i=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),i+=r.distanceTo(a),t.push(i),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),a=0,i=r.length,n;t?n=t:n=e*r[i-1];let s=0,o=i-1,c;for(;s<=o;)if(a=Math.floor(s+(o-s)/2),c=r[a]-n,c<0)s=a+1;else if(c>0)o=a-1;else{o=a;break}if(a=o,r[a]===n)return a/(i-1);let l=r[a],h=r[a+1]-l,d=(n-l)/h;return(a+d)/(i-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let i=this.getPoint(r),n=this.getPoint(a),s=t||(i.isVector2?new tt:new ne);return s.copy(n).sub(i).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new ne,a=[],i=[],n=[],s=new ne,o=new dt;for(let u=0;u<=e;u++){let p=u/e;a[u]=this.getTangentAt(p,new ne)}i[0]=new ne,n[0]=new ne;let c=Number.MAX_VALUE,l=Math.abs(a[0].x),h=Math.abs(a[0].y),d=Math.abs(a[0].z);l<=c&&(c=l,r.set(1,0,0)),h<=c&&(c=h,r.set(0,1,0)),d<=c&&r.set(0,0,1),s.crossVectors(a[0],r).normalize(),i[0].crossVectors(a[0],s),n[0].crossVectors(a[0],i[0]);for(let u=1;u<=e;u++){if(i[u]=i[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(a[u-1],a[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Tt(a[u-1].dot(a[u]),-1,1));i[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(a[u],i[u])}if(t===!0){let u=Math.acos(Tt(i[0].dot(i[e]),-1,1));u/=e,a[0].dot(s.crossVectors(i[0],i[e]))>0&&(u=-u);for(let p=1;p<=e;p++)i[p].applyMatrix4(o.makeRotationAxis(a[p],u*p)),n[p].crossVectors(a[p],i[p])}return{tangents:a,normals:i,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_f=class extends ui{constructor(e=0,t=0,r=1,a=1,i=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=i,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new tt){let r=t,a=Math.PI*2,i=this.aEndAngle-this.aStartAngle,n=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=a;for(;i>a;)i-=a;i<Number.EPSILON&&(n?i=0:i=a),this.aClockwise===!0&&!n&&(i===a?i=-a:i=i-a);let s=this.aStartAngle+e*i,o=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=c-this.aY;o=d*l-u*h+this.aX,c=d*h+u*l+this.aY}return r.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mg=class extends _f{constructor(e,t,r,a,i,n){super(e,t,r,r,a,i,n),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let e=0,t=0,r=0,a=0;function i(n,s,o,c){e=n,t=o,r=-3*n+3*s-2*o-c,a=2*n-2*s+o+c}return{initCatmullRom:function(n,s,o,c,l){i(s,o,l*(o-n),l*(c-s))},initNonuniformCatmullRom:function(n,s,o,c,l,h,d){let u=(s-n)/l-(o-n)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+d)+(c-o)/d;u*=h,p*=h,i(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+a*o}}}var rd=new ne,ad=new ne,Kc=new su,$c=new su,Qc=new su,sr=class extends ui{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new ne){let r=t,a=this.points,i=a.length,n=(i-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/i)+1)*i:o===0&&s===i-1&&(s=i-2,o=1);let c,l;this.closed||s>0?c=a[(s-1)%i]:(ad.subVectors(a[0],a[1]).add(a[0]),c=ad);let h=a[s%i],d=a[(s+1)%i];if(this.closed||s+2<i?l=a[(s+2)%i]:(rd.subVectors(a[i-1],a[i-2]).add(a[i-1]),l=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(l),u);v<1e-4&&(v=1),p<1e-4&&(p=v),_<1e-4&&(_=v),Kc.initNonuniformCatmullRom(c.x,h.x,d.x,l.x,p,v,_),$c.initNonuniformCatmullRom(c.y,h.y,d.y,l.y,p,v,_),Qc.initNonuniformCatmullRom(c.z,h.z,d.z,l.z,p,v,_)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,h.x,d.x,l.x,this.tension),$c.initCatmullRom(c.y,h.y,d.y,l.y,this.tension),Qc.initCatmullRom(c.z,h.z,d.z,l.z,this.tension));return r.set(Kc.calc(o),$c.calc(o),Qc.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new ne().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(e,t,r,a,i){let n=(a-t)*.5,s=(i-r)*.5,o=e*e,c=e*o;return(2*r-2*a+n+s)*c+(-3*r+3*a-2*n-s)*o+n*e+r}function gg(e,t){let r=1-e;return r*r*t}function vg(e,t){return 2*(1-e)*e*t}function _g(e,t){return e*e*t}function Js(e,t,r,a){return gg(e,t)+vg(e,r)+_g(e,a)}function yg(e,t){let r=1-e;return r*r*r*t}function Mg(e,t){let r=1-e;return 3*r*r*e*t}function xg(e,t){return 3*(1-e)*e*e*t}function bg(e,t){return e*e*e*t}function Ks(e,t,r,a,i){return yg(e,t)+Mg(e,r)+xg(e,a)+bg(e,i)}var wg=class extends ui{constructor(e=new tt,t=new tt,r=new tt,a=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new tt){let r=t,a=this.v0,i=this.v1,n=this.v2,s=this.v3;return r.set(Ks(e,a.x,i.x,n.x,s.x),Ks(e,a.y,i.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sg=class extends ui{constructor(e=new ne,t=new ne,r=new ne,a=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new ne){let r=t,a=this.v0,i=this.v1,n=this.v2,s=this.v3;return r.set(Ks(e,a.x,i.x,n.x,s.x),Ks(e,a.y,i.y,n.y,s.y),Ks(e,a.z,i.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eg=class extends ui{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tg=class extends ui{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ag=class extends ui{constructor(e=new tt,t=new tt,r=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new tt){let r=t,a=this.v0,i=this.v1,n=this.v2;return r.set(Js(e,a.x,i.x,n.x),Js(e,a.y,i.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yf=class extends ui{constructor(e=new ne,t=new ne,r=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ne){let r=t,a=this.v0,i=this.v1,n=this.v2;return r.set(Js(e,a.x,i.x,n.x),Js(e,a.y,i.y,n.y),Js(e,a.z,i.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rg=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let r=t,a=this.points,i=(a.length-1)*e,n=Math.floor(i),s=i-n,o=a[n===0?n:n-1],c=a[n],l=a[n>a.length-2?a.length-1:n+1],h=a[n>a.length-3?a.length-1:n+2];return r.set(id(s,o.x,c.x,l.x,h.x),id(s,o.y,c.y,l.y,h.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let a=e.points[t];this.points.push(new tt().fromArray(a))}return this}},Cg=Object.freeze({__proto__:null,ArcCurve:mg,CatmullRomCurve3:sr,CubicBezierCurve:wg,CubicBezierCurve3:Sg,EllipseCurve:_f,LineCurve:Eg,LineCurve3:Tg,QuadraticBezierCurve:Ag,QuadraticBezierCurve3:yf,SplineCurve:Rg});var At=class Mf extends Kt{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],r=12,a=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:a,phiLength:i},r=Math.floor(r),i=Tt(i,0,Math.PI*2);let n=[],s=[],o=[],c=[],l=[],h=1/r,d=new ne,u=new tt,p=new ne,v=new ne,_=new ne,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(v)}for(let y=0;y<=r;y++){let b=a+y*h*i,x=Math.sin(b),L=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*L,s.push(d.x,d.y,d.z),u.x=y/r,u.y=S/(t.length-1),o.push(u.x,u.y);let f=c[3*S+0]*x,M=c[3*S+1],E=c[3*S+0]*L;l.push(f,M,E)}}for(let y=0;y<r;y++)for(let b=0;b<t.length-1;b++){let x=b+y*t.length,L=x,S=x+t.length,f=x+t.length+1,M=x+1;n.push(L,S,M),n.push(f,M,S)}this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mf(t.points,t.segments,t.phiStart,t.phiLength)}},Bi=class xf extends Kt{constructor(t=1,r=1,a=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:a,heightSegments:i};let n=t/2,s=r/2,o=Math.floor(a),c=Math.floor(i),l=o+1,h=c+1,d=t/o,u=r/c,p=[],v=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*u-s;for(let b=0;b<l;b++){let x=b*d-n;v.push(x,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let b=y+l*m,x=y+l*(m+1),L=y+1+l*(m+1),S=y+1+l*m;p.push(b,x,S),p.push(x,L,S)}this.setIndex(p),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xf(t.width,t.height,t.widthSegments,t.heightSegments)}},Ve=class bf extends Kt{constructor(t=1,r=32,a=16,i=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:a,phiStart:i,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),l=0,h=[],d=new ne,u=new ne,p=[],v=[],_=[],g=[];for(let m=0;m<=a;m++){let y=[],b=m/a,x=s+b*o,L=t*Math.cos(x),S=Math.sqrt(t*t-L*L),f=0;m===0&&s===0?f=.5/r:m===a&&c===Math.PI&&(f=-.5/r);for(let M=0;M<=r;M++){let E=M/r,A=i+E*n;d.x=-S*Math.cos(A),d.y=L,d.z=S*Math.sin(A),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(E+f,1-b),y.push(l++)}h.push(y)}for(let m=0;m<a;m++)for(let y=0;y<r;y++){let b=h[m][y+1],x=h[m][y],L=h[m+1][y],S=h[m+1][y+1];(m!==0||s>0)&&p.push(b,x,S),(m!==a-1||c<Math.PI)&&p.push(x,L,S)}this.setIndex(p),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},st=class wf extends Kt{constructor(t=1,r=.4,a=12,i=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:a,tubularSegments:i,arc:n,thetaStart:s,thetaLength:o},a=Math.floor(a),i=Math.floor(i);let c=[],l=[],h=[],d=[],u=new ne,p=new ne,v=new ne;for(let _=0;_<=a;_++){let g=s+_/a*o;for(let m=0;m<=i;m++){let y=m/i*n;p.x=(t+r*Math.cos(g))*Math.cos(y),p.y=(t+r*Math.cos(g))*Math.sin(y),p.z=r*Math.sin(g),l.push(p.x,p.y,p.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),v.subVectors(p,u).normalize(),h.push(v.x,v.y,v.z),d.push(m/i),d.push(_/a)}}for(let _=1;_<=a;_++)for(let g=1;g<=i;g++){let m=(i+1)*_+g-1,y=(i+1)*(_-1)+g-1,b=(i+1)*(_-1)+g,x=(i+1)*_+g;c.push(m,y,x),c.push(y,b,x)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Mr=class Sf extends Kt{constructor(t=new yf(new ne(-1,-1,0),new ne(-1,1,0),new ne(1,1,0)),r=64,a=1,i=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:a,radialSegments:i,closed:n};let s=t.computeFrenetFrames(r,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new ne,c=new ne,l=new tt,h=new ne,d=[],u=[],p=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function _(){for(let b=0;b<r;b++)g(b);g(n===!1?r:0),y(),m()}function g(b){h=t.getPointAt(b/r,h);let x=s.normals[b],L=s.binormals[b];for(let S=0;S<=i;S++){let f=S/i*Math.PI*2,M=Math.sin(f),E=-Math.cos(f);c.x=E*x.x+M*L.x,c.y=E*x.y+M*L.y,c.z=E*x.z+M*L.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+a*c.x,o.y=h.y+a*c.y,o.z=h.z+a*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=r;b++)for(let x=1;x<=i;x++){let L=(i+1)*(b-1)+(x-1),S=(i+1)*b+(x-1),f=(i+1)*b+x,M=(i+1)*(b-1)+x;v.push(L,S,M),v.push(S,f,M)}}function y(){for(let b=0;b<=r;b++)for(let x=0;x<=i;x++)l.x=b/r,l.y=x/i,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sf(new Cg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ls(e){let t={};for(let r in e){t[r]={};for(let a in e[r]){let i=e[r][a];if(nd(i))i.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][a]=null):t[r][a]=i.clone();else if(Array.isArray(i))if(nd(i[0])){let n=[];for(let s=0,o=i.length;s<o;s++)n[s]=i[s].clone();t[r][a]=n}else t[r][a]=i.slice();else t[r][a]=i}}return t}function Hr(e){let t={};for(let r=0;r<e.length;r++){let a=ls(e[r]);for(let i in a)t[i]=a[i]}return t}function nd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ng(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Ef(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}var Lg={clone:ls,merge:Hr},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?t.uniforms[a]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[a]={type:"m4",value:i.toArray()}:t.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new Ze().setHex(a.value);break;case"v2":this.uniforms[r].value=new tt().fromArray(a.value);break;case"v3":this.uniforms[r].value=new ne().fromArray(a.value);break;case"v4":this.uniforms[r].value=new Lt().fromArray(a.value);break;case"m3":this.uniforms[r].value=new bt().fromArray(a.value);break;case"m4":this.uniforms[r].value=new dt().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dg=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ul=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ya,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fl=class extends wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ya,this.combine=jh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ou=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ug=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ol(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ao=class{constructor(e,t,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,a=t[r],i=t[r-1];r:{e:{let n;t:{a:if(!(e<a)){for(let s=r+2;;){if(a===void 0){if(e<i)break a;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(i=a,a=t[++r],e<a)break e}n=t.length;break t}if(!(e>=i)){let s=t[1];e<s&&(r=2,i=s);for(let o=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(a=i,i=t[--r-1],e>=i)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(a=t[r],i=t[r-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,a)}return this.interpolate_(r,i,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,i=e*a;for(let n=0;n!==a;++n)t[n]=r[i+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fg=class extends ao{constructor(e,t,r,a){super(e,t,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:x0,endingEnd:x0}}intervalChanged_(e,t,r){let a=this.parameterPositions,i=e-2,n=e+1,s=a[i],o=a[n];if(s===void 0)switch(this.getSettings_().endingStart){case b0:i=e,s=2*t-r;break;case w0:i=a.length-2,s=t+a[i]-a[i+1];break;default:i=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case b0:n=e,o=2*r-t;break;case w0:n=1,o=r+a[1]-a[0];break;default:n=e-1,o=t}let c=(r-t)*.5,l=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-r),this._offsetPrev=i*l,this._offsetNext=n*l}interpolate_(e,t,r,a){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(r-t)/(a-t),v=p*p,_=v*p,g=-d*_+2*d*v-d*p,m=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-u)*_+(1.5+u)*v+.5*p,b=u*_-u*v;for(let x=0;x!==s;++x)i[x]=g*n[l+x]+m*n[c+x]+y*n[o+x]+b*n[h+x];return i}},Og=class extends ao{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=(r-t)/(a-t),h=1-l;for(let d=0;d!==s;++d)i[d]=n[c+d]*h+n[o+d]*l;return i}},zg=class extends ao{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Bg=class extends ao{interpolate_(e,t,r,a){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,l=this.inTangents,h=this.outTangents;if(!l||!h){let p=(r-t)/(a-t),v=1-p;for(let _=0;_!==s;++_)i[_]=n[c+_]*v+n[o+_]*p;return i}let d=s*2,u=e-1;for(let p=0;p!==s;++p){let v=n[c+p],_=n[o+p],g=u*d+p*2,m=h[g],y=h[g+1],b=e*d+p*2,x=l[b],L=l[b+1],S=Gg(r,t,m,x,a);i[p]=Tf(S,v,y,L,_)}return i}};function Tf(e,t,r,a,i){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*a+e*e*e*i}function kg(e,t,r,a,i){let n=1-e;return 3*n*n*(r-t)+6*n*e*(a-r)+3*e*e*(i-a)}function Gg(e,t,r,a,i){let n=(e-t)/(i-t);for(let s=0;s<8;s++){let o=Tf(n,t,r,a,i)-e;if(Math.abs(o)<1e-10)break;let c=kg(n,t,r,a,i);if(Math.abs(c)<1e-10)break;n=Math.max(0,Math.min(1,n-o/c))}return n}var Za=class{constructor(e,t,r,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wn(t,this.TimeBufferType),this.values=Wn(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Wn(e.times,Array),values:Wn(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a),ol(e.settings)&&(r.settings={inTangents:Wn(e.settings.inTangents,Array),outTangents:Wn(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new zg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Og(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wl:t=this.InterpolantFactoryMethodDiscrete;break;case Gh:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break;case M0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return mt("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wl;case this.InterpolantFactoryMethodLinear:return Gh;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return M0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]+=e;ol(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]*=e;ol(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,a=r.length,i=0,n=a-1;for(;i!==a&&r[i]<e;)++i;for(;n!==-1&&r[n]>t;)--n;if(++n,i!==0||n!==a){i>=n&&(n=Math.max(n,1),i=n-1);let s=this.getValueSize();this.times=r.slice(i,n),this.values=this.values.slice(i*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,a=this.values,i=r.length;i===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==i;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){_t("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){_t("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(a!==void 0&&Sm(a))for(let s=0,o=a.length;s!==o;++s){let c=a[s];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===Ec,i=e.length-1,n=1;for(let s=1;s<i;++s){let o=!1,c=e[s],l=e[s+1];if(c!==l&&(s!==1||c!==e[0]))if(a)o=!0;else{let h=s*r,d=h-r,u=h+r;for(let p=0;p!==r;++p){let v=t[h+p];if(v!==t[d+p]||v!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*r,d=n*r;for(let u=0;u!==r;++u)t[d+u]=t[h+u]}++n}}if(i>0){e[n]=e[i];for(let s=i*r,o=n*r,c=0;c!==r;++c)t[o+c]=t[s+c];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,a=new r(this.name,e,t);return a.createInterpolant=this.createInterpolant,ol(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function sd(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]+=t}function od(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]*=t}Za.prototype.ValueTypeName="";Za.prototype.TimeBufferType=Float32Array;Za.prototype.ValueBufferType=Float32Array;Za.prototype.DefaultInterpolation=Gh;var io=class extends Za{constructor(e,t,r){super(e,t,r)}};io.prototype.ValueTypeName="bool";io.prototype.ValueBufferType=Array;io.prototype.DefaultInterpolation=wl;io.prototype.InterpolantFactoryMethodLinear=void 0;io.prototype.InterpolantFactoryMethodSmooth=void 0;var Vg=class extends Za{constructor(e,t,r,a){super(e,t,r,a)}};Vg.prototype.ValueTypeName="color";var Hg=class extends Za{constructor(e,t,r,a){super(e,t,r,a)}};Hg.prototype.ValueTypeName="number";var Wg=class extends ao{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(a-t),c=e*s;for(let l=c+s;c!==l;c+=4)pr.slerpFlat(i,0,n,c-s,n,c,o);return i}},Af=class extends Za{constructor(e,t,r,a){super(e,t,r,a)}InterpolantFactoryMethodLinear(e){return new Wg(this.times,this.values,this.getValueSize(),e)}};Af.prototype.ValueTypeName="quaternion";Af.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Za{constructor(e,t,r){super(e,t,r)}};no.prototype.ValueTypeName="string";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=wl;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var Xg=class extends Za{constructor(e,t,r,a){super(e,t,r,a)}};Xg.prototype.ValueTypeName="vector";var jg=class{constructor(e,t,r){let a=this,i=!1,n=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(l){s++,i===!1&&a.onStart!==void 0&&a.onStart(l,n,s),i=!0},this.itemEnd=function(l){n++,a.onProgress!==void 0&&a.onProgress(l,n,s),n===s&&(i=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(l){a.onError!==void 0&&a.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qg=new jg,Yg=class{constructor(e){this.manager=e!==void 0?e:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(a,i){r.load(e,a,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yg.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=class extends Wr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rf=class extends Ol{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new dt,ld=new ne,cd=new ne,lu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ia,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,a){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,n=a?a.z/i.x:1,s=a?a.w/i.y:1,o=a?a.x/i.x:0,c=a?a.y/i.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new ne,cl=new pr,Ha=new ne,Cf=class extends Wr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,Ha),Ha.x===1&&Ha.y===1&&Ha.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ha.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let a=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(ll,cl,Ha),Ha.x===1&&Ha.y===1&&Ha.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Ha.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Ni=new ne,hd=new tt,ud=new tt,Jr=class extends Cf{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,r,a,i,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,i=-.5*a,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,c=n.fullHeight;i+=n.offsetX*a/o,t-=n.offsetY*r/c,a*=n.width/o,r*=n.height/c}let s=this.filmOffset;s!==0&&(i+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zg=class extends lu{constructor(){super(new Jr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,r=ss*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(r!==t.fov||a!==t.aspect||i!==t.far)&&(t.fov=r,t.aspect=a,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Nf=class extends Ol{constructor(e,t,r=0,a=Math.PI/3,i=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wr.DEFAULT_UP),this.updateMatrix(),this.target=new Wr,this.distance=r,this.angle=a,this.penumbra=i,this.decay=n,this.map=null,this.shadow=new Zg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jg=class extends lu{constructor(){super(new Jr(90,1,.5,500)),this.isPointLightShadow=!0}},cu=class extends Ol{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new Jg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},di=class extends Cf{constructor(e=-1,t=1,r=1,a=-1,i=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=i,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,i,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=r-e,n=r+e,s=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,n=i+c*this.view.width,s-=l*this.view.offsetY,o=s-l*this.view.height}this.projectionMatrix.makeOrthographic(i,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kg=class extends lu{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lf=class extends Ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wr.DEFAULT_UP),this.updateMatrix(),this.target=new Wr,this.shadow=new Kg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},la=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Xn=-90,jn=1,hu=class extends Wr{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Jr(Xn,jn,e,t);a.layers=this.layers,this.add(a);let i=new Jr(Xn,jn,e,t);i.layers=this.layers,this.add(i);let n=new Jr(Xn,jn,e,t);n.layers=this.layers,this.add(n);let s=new Jr(Xn,jn,e,t);s.layers=this.layers,this.add(s);let o=new Jr(Xn,jn,e,t);o.layers=this.layers,this.add(o);let c=new Jr(Xn,jn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,a,i,n,s,o]=t;for(let c of t)this.remove(c);if(e===Fa)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===eo)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,n,s,o,c,l]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(r,1,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),r.texture.mipmapsAutoUpdate=v,e.setRenderTarget(r,5,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,d,u),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},$g=class extends Jr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uu="\\[\\]\\.:\\/",Qg=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",e2="[^"+uu.replace("\\.","")+"]",t2=/((?:WC+[\/:])*)/.source.replace("WC",du),r2=/(WCOD+)?/.source.replace("WCOD",e2),a2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),i2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),n2=new RegExp("^"+t2+r2+a2+i2+"$"),s2=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],o2=class{constructor(e,t,r){let a=r||er.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=r.length;a!==i;++a)r[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},er=class Yn{constructor(t,r,a){this.path=r,this.parsedPath=a||Yn.parseTrackName(r),this.node=Yn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,a){return t&&t.isAnimationObjectGroup?new Yn.Composite(t,r,a):new Yn(t,r,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let r=n2.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let n=a.nodeName.substring(i+1);s2.indexOf(n)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=n)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(r);if(a!==void 0)return a}if(t.children){let a=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let c=a(o.children);if(c)return c}return null},i=a(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)t[r++]=a[i]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,n=a.length;i!==n;++i)a[i]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,a=r.objectName,i=r.propertyName,n=r.propertyIndex;if(t||(t=Yn.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(a)||hl.includes(r.objectIndex)||hl.includes(i)||hl.includes(n)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let l=r.objectIndex;switch(a){case"materials":if(!t.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(l!==void 0){if(t[l]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[i];if(s===void 0){let l=r.nodeName;_t("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(n!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};er.Composite=o2;er.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};er.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};er.prototype.GetterByBindingType=[er.prototype._getValue_direct,er.prototype._getValue_array,er.prototype._getValue_arrayElement,er.prototype._getValue_toArray];er.prototype.SetterByBindingTypeAndVersioning=[[er.prototype._setValue_direct,er.prototype._setValue_direct_setNeedsUpdate,er.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[er.prototype._setValue_array,er.prototype._setValue_array_setNeedsUpdate,er.prototype._setValue_array_setMatrixWorldNeedsUpdate],[er.prototype._setValue_arrayElement,er.prototype._setValue_arrayElement_setNeedsUpdate,er.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[er.prototype._setValue_fromArray,er.prototype._setValue_fromArray_setNeedsUpdate,er.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1),rs,Bx=(rs=class{constructor(t,r,a,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let a=0;a<4;a++)this.elements[a]=t[a+r];return this}set(t,r,a,i){let n=this.elements;return n[0]=t,n[2]=r,n[1]=a,n[3]=i,this}},rs.prototype.isMatrix2=!0,rs);function dd(e,t,r,a){let i=l2(a);switch(r){case jd:return e*t;case Jh:return e*t/i.components*i.byteLength;case Kh:return e*t/i.components*i.byteLength;case Mn:return e*t*2/i.components*i.byteLength;case $h:return e*t*2/i.components*i.byteLength;case qd:return e*t*3/i.components*i.byteLength;case sa:return e*t*4/i.components*i.byteLength;case Qh:return e*t*4/i.components*i.byteLength;case ml:case gl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vl:case _l:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dh:case ph:return Math.max(e,16)*Math.max(t,8)/4;case uh:case fh:return Math.max(e,8)*Math.max(t,8)/2;case mh:case gh:case _h:case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vh:case xl:case Mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Fh:case Oh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case zh:case Bh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bl:case kh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function l2(e){switch(e){case ia:case Vd:return{byteLength:1,components:1};case Qs:case Hd:case oa:return{byteLength:2,components:1};case Yh:case Zh:return{byteLength:2,components:4};case qa:case qh:case na:return{byteLength:4,components:1};case Wd:case Xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/function Pf(){let e=null,t=!1,r=null,a=null;function i(n,s){a=e.requestAnimationFrame(i),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(a=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function c2(e){let t=new WeakMap;function r(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,h,d),c.onUploadCallback();let v;if(h instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=e.HALF_FLOAT;else if(h instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=e.SHORT;else if(h instanceof Uint32Array)v=e.UNSIGNED_INT;else if(h instanceof Int32Array)v=e.INT;else if(h instanceof Int8Array)v=e.BYTE;else if(h instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function a(c,l,h){let d=l.array,u=l.updateRanges;if(e.bindBuffer(h,c),u.length===0)e.bufferSubData(h,0,d);else{u.sort(i);let p=0;for(let v=1;v<u.length;v++){let _=u[p],g=u[v];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,_=u.length;v<_;v++){let g=u[v];e.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function n(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(e.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,r(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,c,l),h.version=c.version}}return{get:n,remove:s,update:o}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,v2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w2=`#ifdef USE_IRIDESCENCE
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
#endif`,S2=`#ifdef USE_BUMPMAP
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
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I2=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,D2=`vec3 transformedNormal = objectNormal;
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
#endif`,U2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B2="gl_FragColor = linearToOutputTexel( gl_FragColor );",k2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,j2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,ov=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Yv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
void main() {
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,z_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:h2,alphahash_pars_fragment:u2,alphamap_fragment:d2,alphamap_pars_fragment:f2,alphatest_fragment:p2,alphatest_pars_fragment:m2,aomap_fragment:g2,aomap_pars_fragment:v2,batching_pars_vertex:_2,batching_vertex:y2,begin_vertex:M2,beginnormal_vertex:x2,bsdfs:b2,iridescence_fragment:w2,bumpmap_pars_fragment:S2,clipping_planes_fragment:E2,clipping_planes_pars_fragment:T2,clipping_planes_pars_vertex:A2,clipping_planes_vertex:R2,color_fragment:C2,color_pars_fragment:N2,color_pars_vertex:L2,color_vertex:P2,common:I2,defaultnormal_vertex:D2,displacementmap_pars_vertex:U2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:z2,colorspace_fragment:B2,colorspace_pars_fragment:k2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:H2,envmap_pars_vertex:W2,envmap_physical_pars_fragment:tv,envmap_vertex:X2,fog_vertex:j2,fog_pars_vertex:q2,fog_fragment:Y2,fog_pars_fragment:Z2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:K2,lights_lambert_fragment:$2,lights_lambert_pars_fragment:Q2,lights_pars_begin:ev,lights_toon_fragment:rv,lights_toon_pars_fragment:av,lights_phong_fragment:iv,lights_phong_pars_fragment:nv,lights_physical_fragment:sv,lights_physical_pars_fragment:ov,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:vv,map_particle_fragment:_v,map_particle_pars_fragment:yv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:xv,morphinstance_vertex:bv,morphcolor_vertex:wv,morphnormal_vertex:Sv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Nv,normal_vertex:Lv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:zv,premultiplied_alpha_fragment:Bv,project_vertex:kv,dithering_fragment:Gv,dithering_pars_fragment:Vv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:jv,shadowmap_vertex:qv,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:Kv,skinnormal_vertex:$v,specularmap_fragment:Qv,specularmap_pars_fragment:e_,tonemapping_fragment:t_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:i_,uv_pars_fragment:n_,uv_pars_vertex:s_,uv_vertex:o_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:v_,distance_frag:__,equirect_vert:y_,equirect_frag:M_,linedashed_vert:x_,linedashed_frag:b_,meshbasic_vert:w_,meshbasic_frag:S_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:R_,meshnormal_vert:C_,meshnormal_frag:N_,meshphong_vert:L_,meshphong_frag:P_,meshphysical_vert:I_,meshphysical_frag:D_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:z_,shadow_vert:B_,shadow_frag:k_,sprite_vert:G_,sprite_frag:V_},fu=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new df(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ut(5,5,5),i=new Zt({name:"CubemapFromEquirect",uniforms:ls(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Fr,blending:Jn});i.uniforms.tEquirect.value=t;let n=new zt(a,i),s=t.minFilter;return t.minFilter===Di&&(t.minFilter=hr),new hu(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){let i=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,a);e.setRenderTarget(i)}},If=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hu(1,10,null),this._boxMesh=new zt(new ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Ii||e.mapping===_n?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let a=this._boxMesh,i=this._cubeCamera;a.material=r,i.renderTarget=e,i.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),i.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(e,t,r){return new fu(e,{minFilter:Di,generateMipmaps:t,type:oa,colorSpace:El,depthBuffer:r})}function cs(e,t,r){return new Zt({name:e,uniforms:t,vertexShader:Et.cube_vert,fragmentShader:r,side:Fr,blending:Jn,depthTest:!1,depthWrite:!1})}function fd(e){return cs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pd(e){return cs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H_=256,md=256,W_=512,X_=class{constructor(e){this._cubeMapGenerator=new If(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let a=t*9-1,i=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,n=Math.min(Math.max(Rl(6/i),16),H_),s=Math.min(2*n,md),o=2/s,c=2/n,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-o*o/6,0)),.25*c);r!==null&&r.width!==n&&(r.dispose(),r=null),r===null&&(r=Cl(n,!1,!1),r.texture.minFilter=hr);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=j_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(h.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*l/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ii||e.mapping===_n?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Rl(r),md),W_);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function j_(){return cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var rt={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Xa={basic:{uniforms:Hr([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Hr([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Hr([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Hr([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Hr([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Hr([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Hr([rt.points,rt.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Hr([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Hr([rt.common,rt.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Hr([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Hr([rt.sprite,rt.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Hr([rt.common,rt.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Hr([rt.lights,rt.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Xa.physical={uniforms:Hr([Xa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var ul={r:0,b:0,g:0},q_=new dt,Df=new bt;Df.set(-1,0,0,0,1,0,0,0,1);function Y_(e,t,r,a,i,n){let s=new Ze(0),o=i===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,v=null;function _(L){let S=L.isScene===!0?L.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Ii||f===_n||f===fl||f===pl)&&L.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(L):S=t.get(S)}return S}function g(L){let S=L.background,f=p.get(L);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(L,f));let M=L.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==M){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;v===null&&(v=new X_(e)),f.renderTarget=v.fromTexture(S,M,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function m(L){let S=!1,f=_(L);f===null?b(s,o):f&&f.isColor&&(b(f,1),S=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?r.buffers.color.setClear(0,0,0,1,n):M==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(L,S){let f=_(S);f&&f.isCubeTexture?(l===void 0&&(l=new zt(new ut(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ls(Xa.backgroundCube.uniforms),vertexShader:Xa.backgroundCube.vertexShader,fragmentShader:Xa.backgroundCube.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Df),l.material.toneMapped=Ct.getTransfer(f.colorSpace)!==Bt,(h!==f||d!==f.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=e.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new zt(new Bi(2,2),new Zt({name:"BackgroundMaterial",uniforms:ls(Xa.background.uniforms),vertexShader:Xa.background.vertexShader,fragmentShader:Xa.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(f.colorSpace)!==Bt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=e.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null))}function b(L,S){L.getRGB(ul,Ef(e)),r.buffers.color.setClear(ul.r,ul.g,ul.b,S,n)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(L,S=1){s.set(L),o=S,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,b(s,o)},render:m,addToRenderList:y,dispose:x}}function Z_(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},i=u(null),n=i,s=!1;function o(C,z,F,O,B){let W=!1,k=d(C,O,F,z);n!==k&&(n=k,l(n.object)),W=p(C,O,F,B),W&&v(C,O,F,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,x(C,z,F,O),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return e.createVertexArray()}function l(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function d(C,z,F,O){let B=O.wireframe===!0,W=a[z.id];W===void 0&&(W={},a[z.id]=W);let k=C.isInstancedMesh===!0?C.id:0,Z=W[k];Z===void 0&&(Z={},W[k]=Z);let te=Z[F.id];te===void 0&&(te={},Z[F.id]=te);let ae=te[B];return ae===void 0&&(ae=u(c()),te[B]=ae),ae}function u(C){let z=[],F=[],O=[];for(let B=0;B<r;B++)z[B]=0,F[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,z,F,O){let B=n.attributes,W=z.attributes,k=0,Z=F.getAttributes();for(let te in Z)if(Z[te].location>=0){let ae=B[te],ye=W[te];if(ye===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor)),ae===void 0||ae.attribute!==ye||ye&&ae.data!==ye.data)return!0;k++}return n.attributesNum!==k||n.index!==O}function v(C,z,F,O){let B={},W=z.attributes,k=0,Z=F.getAttributes();for(let te in Z)if(Z[te].location>=0){let ae=W[te];ae===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let ye={};ye.attribute=ae,ae&&ae.data&&(ye.data=ae.data),B[te]=ye,k++}n.attributes=B,n.attributesNum=k,n.index=O}function _(){let C=n.newAttributes;for(let z=0,F=C.length;z<F;z++)C[z]=0}function g(C){m(C,0)}function m(C,z){let F=n.newAttributes,O=n.enabledAttributes,B=n.attributeDivisors;F[C]=1,O[C]===0&&(e.enableVertexAttribArray(C),O[C]=1),B[C]!==z&&(e.vertexAttribDivisor(C,z),B[C]=z)}function y(){let C=n.newAttributes,z=n.enabledAttributes;for(let F=0,O=z.length;F<O;F++)z[F]!==C[F]&&(e.disableVertexAttribArray(F),z[F]=0)}function b(C,z,F,O,B,W,k){k===!0?e.vertexAttribIPointer(C,z,F,B,W):e.vertexAttribPointer(C,z,F,O,B,W)}function x(C,z,F,O){_();let B=O.attributes,W=F.getAttributes(),k=z.defaultAttributeValues;for(let Z in W){let te=W[Z];if(te.location>=0){let ae=B[Z];if(ae===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),ae!==void 0){let ye=ae.normalized,Ue=ae.itemSize,me=t.get(ae);if(me===void 0)continue;let ge=me.buffer,Ee=me.type,we=me.bytesPerElement,ke=Ee===e.INT||Ee===e.UNSIGNED_INT||ae.gpuType===qh;if(ae.isInterleavedBufferAttribute){let De=ae.data,Ye=De.isInterleavedBuffer===!0?De.stride:De.itemSize,ue=ae.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let oe=0;oe<te.locationSize;oe++)m(te.location+oe,De.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let oe=0;oe<te.locationSize;oe++)g(te.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ge);for(let oe=0;oe<te.locationSize;oe++)b(te.location+oe,Ue/te.locationSize,Ee,ye,Ye*we,(ue+Ue/te.locationSize*oe)*we,ke)}else{if(ae.isInstancedBufferAttribute){for(let De=0;De<te.locationSize;De++)m(te.location+De,ae.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<te.locationSize;De++)g(te.location+De);e.bindBuffer(e.ARRAY_BUFFER,ge);for(let De=0;De<te.locationSize;De++)b(te.location+De,Ue/te.locationSize,Ee,ye,Ue*we,Ue/te.locationSize*De*we,ke)}}else if(k!==void 0){let ye=k[Z];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(te.location,ye);break;case 3:e.vertexAttrib3fv(te.location,ye);break;case 4:e.vertexAttrib4fv(te.location,ye);break;default:e.vertexAttrib1fv(te.location,ye)}}}}y()}function L(){E();for(let C in a){let z=a[C];for(let F in z){let O=z[F];for(let B in O){let W=O[B];for(let k in W)h(W[k].object),delete W[k];delete O[B]}}delete a[C]}}function S(C){if(a[C.id]===void 0)return;let z=a[C.id];for(let F in z){let O=z[F];for(let B in O){let W=O[B];for(let k in W)h(W[k].object),delete W[k];delete O[B]}}delete a[C.id]}function f(C){for(let z in a){let F=a[z];for(let O in F){let B=F[O];if(B[C.id]===void 0)continue;let W=B[C.id];for(let k in W)h(W[k].object),delete W[k];delete B[C.id]}}}function M(C){for(let z in a){let F=a[z],O=C.isInstancedMesh===!0?C.id:0,B=F[O];if(B!==void 0){for(let W in B){let k=B[W];for(let Z in k)h(k[Z].object),delete k[Z];delete B[W]}delete F[O],Object.keys(F).length===0&&delete a[z]}}}function E(){A(),s=!0,n!==i&&(n=i,l(n.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function J_(e,t,r){let a;function i(c){a=c}function n(c,l){e.drawArrays(a,c,l),r.update(l,a,1)}function s(c,l,h){h!==0&&(e.drawArraysInstanced(a,c,l,h),r.update(l,a,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];r.update(d,a,1)}this.setMode=i,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function K_(e,t,r,a){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(f){return!(f!==sa&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let M=f===oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ia&&f!==na&&!M&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=r.precision!==void 0?r.precision:"highp",h=c(l);h!==l&&(mt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.logarithmicDepthBuffer===!0&&d===!1;r.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:L,samples:S}}function $_(e){let t=this,r=null,a=0,i=!1,n=!1,s=new Li,o=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||a!==0||i;return i=u,a=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){r=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=e.get(d);if(!i||v===null||v.length===0||n&&!g)n?h(null):l();else{let y=n?0:a,b=y*4,x=m.clippingState||null;c.value=x,x=h(v,u,b,p);for(let L=0;L!==b;++L)x[L]=r[L];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==r&&(c.value=r,c.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function h(d,u,p,v){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let m=p+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,x=p;b!==_;++b,x+=4)s.copy(d[b]).applyMatrix4(y,o),s.normal.toArray(g,x),g[x+3]=s.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var gd=256,Q_=3,ey=20,Uf=256,Ff=16,ty=3,ry=new ne,ay=new Ze,Nl=class Of{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new If(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,a=.1,i=100,n={}){let{size:s=256,position:o=ry}=n,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),h=this._getSourceTarget(!0);r>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(ay));let g=new hu(a,i,h);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,t.background=_,r>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,r)),this._applyPMREM(l),l}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(gd,Rl(t))}_fromTexture(t,r){t.mapping===Ii||t.mapping===_n?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,r=Cl(t,!1,!1),a=Math.log2(t)-Q_;for(let i=0;i<=a;i++)r.texture.mipmaps.push({width:t>>i,height:t>>i});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==r||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Cl(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iy(),this._integrationMaterial=ny());let r=this._cubeSize,a=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/Ff);for(let s=0;s<=a;s++){let o=Of.lodToRoughness(s,a);if(s>a-ty)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let c=o>0?Math.log2(r)+.5*Math.log2(6/(Uf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=sy());let a=this._blurMaterial,i=a.uniforms,n=this._sourceTarget;i.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,i.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,a),i.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,a)}};function iy(){return cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ny(){return cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sy(){return cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ey}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oy(e){let t=new WeakMap,r=new WeakMap,a=null;function i(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===fl||p===pl)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new fu(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===fl||p===pl,_=p===Ii||p===_n;if(v||_){let g=r.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return a===null&&(a=new Nl(e)),g=v?a.fromEquirectangular(u,g):a.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return v&&y&&y.height>0||_&&y&&c(y)?(a===null&&(a=new Nl(e)),g=v?a.fromEquirectangular(u):a.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===fl?u.mapping=Ii:p===pl&&(u.mapping=_n),u}function c(u){let p=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&p++;return p===v}function l(u){let p=u.target;p.removeEventListener("dispose",l);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=r.get(p);v!==void 0&&(r.delete(p),v.dispose())}function d(){t=new WeakMap,r=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:i,dispose:d}}function ly(e){let t={};function r(a){if(t[a]!==void 0)return t[a];let i=e.getExtension(a);return t[a]=i,i}return{has:function(a){return r(a)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(a){let i=r(a);return i===null&&oi("WebGLRenderer: "+a+" extension not supported."),i}}}function cy(e,t,r,a){let i={},n=new WeakMap,s=new FinalizationRegistry(v=>delete i[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete i[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,r.memory.geometries--}function l(v,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),s.register(_,_.id,_),r.memory.geometries++),_}function h(v){let _=v.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(v){let _=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,b=g.count>=65535?of:sf,x=new b(Math.ceil(y/3)*6,1),L=x.array;if(_!==null){let f=_.array;m=_.version;for(let M=0,E=0;M<y;M+=3){let A=f[M+0],C=f[M+1],z=f[M+2];L[E++]=A,L[E++]=C,L[E++]=C,L[E++]=z,L[E++]=z,L[E++]=A}}else{m=g.version;for(let f=0,M=0;f<y;f+=3){let E=f+0,A=f+1,C=f+2;L[M++]=E,L[M++]=A,L[M++]=A,L[M++]=C,L[M++]=C,L[M++]=E}}x.version=m;let S=n.get(v);S&&t.remove(S),n.set(v,x)}function u(v){let _=n.get(v);if(_){let g=v.index;g!==null&&_.version<g.version&&d(v)}else d(v);return n.get(v)}function p(){for(let v in i){let _=i[v].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function hy(e,t,r){let a;function i(d){a=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function c(d,u){e.drawElements(a,u,n,d*s),r.update(u,a,1)}function l(d,u,p){p!==0&&(e.drawElementsInstanced(a,u,n,d*s,p),r.update(u,a,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,n,d,0,p);let v=0;for(let _=0;_<p;_++)v+=u[_];r.update(v,a,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function uy(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function a(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:_t("WebGLInfo: Unknown draw mode:",s);break}}function i(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:i,update:a}}function dy(e,t,r){let a=new WeakMap,i=new Lt;function n(s,o,c){let l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=a.get(o);if(u===void 0||u.count!==d){let p=function(){M.dispose(),a.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;v===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let L=o.attributes.position.count*x,S=1;L>t.maxTextureSize&&(S=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let f=new Float32Array(L*S*4*d),M=new ef(f,L,S,d);M.type=na,M.needsUpdate=!0;let E=x*4;for(let A=0;A<d;A++){let C=m[A],z=y[A],F=b[A],O=L*S*4*A;for(let B=0;B<C.count;B++){let W=B*E;v===!0&&(i.fromBufferAttribute(C,B),f[O+W+0]=i.x,f[O+W+1]=i.y,f[O+W+2]=i.z,f[O+W+3]=0),_===!0&&(i.fromBufferAttribute(z,B),f[O+W+4]=i.x,f[O+W+5]=i.y,f[O+W+6]=i.z,f[O+W+7]=0),g===!0&&(i.fromBufferAttribute(F,B),f[O+W+8]=i.x,f[O+W+9]=i.y,f[O+W+10]=i.z,f[O+W+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:M,size:new tt(L,S)},a.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",v),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,r),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function fy(e,t,r,a,i){let n=new WeakMap;function s(l){let h=i.render.frame,d=l.geometry,u=t.get(l,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),n.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),a.releaseStatesOfObject(h),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:s,dispose:o}}var py={[Ud]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Bd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[zd]:"CUSTOM_TONE_MAPPING"};function my(e,t,r,a,i,n){let s=new ur(t,r,{type:e,depthBuffer:i,stencilBuffer:n,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Kt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new Dg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,d),p=new di(-1,1,1,-1,0,1),v=null,_=null,g=!1,m,y=null,b=[],x=!1,L=performance.now();this.setSize=function(S,f){s.setSize(S,f),o!==null&&o.setSize(S,f),c!==null&&c.setSize(S,f);for(let M=0;M<b.length;M++){let E=b[M];E.setSize&&E.setSize(S,f)}},this.setEffects=function(S){b=S,x=b.length>0&&b[0].isRenderPass===!0;let f=s.width,M=s.height;b.length>0&&o===null&&(o=new ur(f,M,{type:oa,depthBuffer:!1,stencilBuffer:!1}),c=new ur(f,M,{type:oa,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&b.some(A=>A.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&l===null&&(l=new os(f,M),n===!0&&(l.format=si,l.type=is)),s.dispose(),s.depthTexture=E?l:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let A=0;A<b.length;A++){let C=b[A];C.setSize&&C.setSize(f,M),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,f){if(g||S.toneMapping===li&&b.length===0)return!1;if(y=f,f!==null){let M=f.width,E=f.height;(s.width!==M||s.height!==E)&&this.setSize(M,E)}return x===!1&&S.setRenderTarget(s),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=m,g=!0;let f=performance.now(),M=(f-L)/1e3;L=f;let E=s,A=o;for(let C=0;C<b.length;C++){let z=b[C];z.enabled!==!1&&(z.render(S,A,E,M),z.needsSwap!==!1&&(E=A,A=A===o?c:o))}if(v!==S.outputColorSpace||_!==S.toneMapping){v=S.outputColorSpace,_=S.toneMapping,d.defines={},Ct.getTransfer(v)===Bt&&(d.defines.SRGB_TRANSFER="");let C=py[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(y),S.render(u,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var zf=new Ma,Bf=new os(1,1),kf=new pf(1),Gf=new ef,Vf=new Ym,Hf=new df,vd=[],_d=[],yd=new Float32Array(16),Md=new Float32Array(9),xd=new Float32Array(4);function hs(e,t,r){let a=e[0];if(a<=0||a>0)return e;let i=t*r,n=vd[i];if(n===void 0&&(n=new Float32Array(i),vd[i]=n),t!==0){a.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function dr(e,t){if(e.length!==t.length)return!1;for(let r=0,a=e.length;r<a;r++)if(e[r]!==t[r])return!1;return!0}function fr(e,t){for(let r=0,a=t.length;r<a;r++)e[r]=t[r]}function zl(e,t){let r=_d[t];r===void 0&&(r=new Int32Array(t),_d[t]=r);for(let a=0;a!==t;++a)r[a]=e.allocateTextureUnit();return r}function gy(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function vy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2fv(this.addr,t),fr(r,t)}}function _y(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(dr(r,t))return;e.uniform3fv(this.addr,t),fr(r,t)}}function yy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4fv(this.addr,t),fr(r,t)}}function My(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(dr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,a))return;xd.set(a),e.uniformMatrix2fv(this.addr,!1,xd),fr(r,a)}}function xy(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(dr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,a))return;Md.set(a),e.uniformMatrix3fv(this.addr,!1,Md),fr(r,a)}}function by(e,t){let r=this.cache,a=t.elements;if(a===void 0){if(dr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,a))return;yd.set(a),e.uniformMatrix4fv(this.addr,!1,yd),fr(r,a)}}function wy(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Sy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2iv(this.addr,t),fr(r,t)}}function Ey(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dr(r,t))return;e.uniform3iv(this.addr,t),fr(r,t)}}function Ty(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4iv(this.addr,t),fr(r,t)}}function Ay(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Ry(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2uiv(this.addr,t),fr(r,t)}}function Cy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dr(r,t))return;e.uniform3uiv(this.addr,t),fr(r,t)}}function Ny(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4uiv(this.addr,t),fr(r,t)}}function Bl(e){return e.version===0&&(e.compareFunction=Jd,e.needsUpdate=!0),e}function Ly(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let n;this.type===e.SAMPLER_2D_SHADOW?n=Bl(Bf):n=zf,r.setTexture2D(t||n,i)}function Py(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture3D(t||Vf,i)}function Iy(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Bl(kf):n=Hf,r.setTextureCube(t||n,i)}function Dy(e,t,r){let a=this.cache,i=r.allocateTextureUnit();a[0]!==i&&(e.uniform1i(this.addr,i),a[0]=i),r.setTexture2DArray(t||Gf,i)}function Uy(e){switch(e){case 5126:return gy;case 35664:return vy;case 35665:return _y;case 35666:return yy;case 35674:return My;case 35675:return xy;case 35676:return by;case 5124:case 35670:return wy;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Dy}}function Fy(e,t){e.uniform1fv(this.addr,t)}function Oy(e,t){let r=hs(t,this.size,2);e.uniform2fv(this.addr,r)}function zy(e,t){let r=hs(t,this.size,3);e.uniform3fv(this.addr,r)}function By(e,t){let r=hs(t,this.size,4);e.uniform4fv(this.addr,r)}function ky(e,t){let r=hs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Gy(e,t){let r=hs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Vy(e,t){let r=hs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function Hy(e,t){e.uniform1iv(this.addr,t)}function Wy(e,t){e.uniform2iv(this.addr,t)}function Xy(e,t){e.uniform3iv(this.addr,t)}function jy(e,t){e.uniform4iv(this.addr,t)}function qy(e,t){e.uniform1uiv(this.addr,t)}function Yy(e,t){e.uniform2uiv(this.addr,t)}function Zy(e,t){e.uniform3uiv(this.addr,t)}function Jy(e,t){e.uniform4uiv(this.addr,t)}function Ky(e,t,r){let a=this.cache,i=t.length,n=zl(r,i);dr(a,n)||(e.uniform1iv(this.addr,n),fr(a,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Bl(Bf):s=zf;for(let o=0;o!==i;++o)r.setTexture2D(t[o]||s,n[o])}function $y(e,t,r){let a=this.cache,i=t.length,n=zl(r,i);dr(a,n)||(e.uniform1iv(this.addr,n),fr(a,n));for(let s=0;s!==i;++s)r.setTexture3D(t[s]||Vf,n[s])}function Qy(e,t,r){let a=this.cache,i=t.length,n=zl(r,i);dr(a,n)||(e.uniform1iv(this.addr,n),fr(a,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Bl(kf):s=Hf;for(let o=0;o!==i;++o)r.setTextureCube(t[o]||s,n[o])}function e3(e,t,r){let a=this.cache,i=t.length,n=zl(r,i);dr(a,n)||(e.uniform1iv(this.addr,n),fr(a,n));for(let s=0;s!==i;++s)r.setTexture2DArray(t[s]||Gf,n[s])}function t3(e){switch(e){case 5126:return Fy;case 35664:return Oy;case 35665:return zy;case 35666:return By;case 35674:return ky;case 35675:return Gy;case 35676:return Vy;case 5124:case 35670:return Hy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return jy;case 5125:return qy;case 36294:return Yy;case 36295:return Zy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return e3}}var r3=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}},a3=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t3(t.type)}},i3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let a=this.seq;for(let i=0,n=a.length;i!==n;++i){let s=a[i];s.setValue(e,t[s.id],r)}}},th=/(\w+)(\])?(\[|\.)?/g;function bd(e,t){e.seq.push(t),e.map[t.id]=t}function n3(e,t,r){let a=e.name,i=a.length;for(th.lastIndex=0;;){let n=th.exec(a),s=th.lastIndex,o=n[1],c=n[2]==="]",l=n[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===i){bd(r,l===void 0?new r3(o,e,t):new a3(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new i3(o),bd(r,h)),r=h}}}var Ml=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);n3(s,o,this)}let a=[],i=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(n):i.push(n);a.length>0&&(this.seq=a.concat(i))}setValue(e,t,r,a){let i=this.map[t];i!==void 0&&i.setValue(e,r,a)}setOptional(e,t,r){let a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let i=0,n=t.length;i!==n;++i){let s=t[i],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,a)}}static seqWithValue(e,t){let r=[];for(let a=0,i=e.length;a!==i;++a){let n=e[a];n.id in t&&r.push(n)}return r}};function wd(e,t,r){let a=e.createShader(t);return e.shaderSource(a,r),e.compileShader(a),a}var s3=37297,o3=0;function l3(e,t){let r=e.split(`
`),a=[],i=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=i;s<n;s++){let o=s+1;a.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return a.join(`
`)}var Sd=new bt;function c3(e){Ct._getMatrix(Sd,Ct.workingColorSpace,e);let t=`mat3( ${Sd.elements.map(r=>r.toFixed(4))} )`;switch(Ct.getTransfer(e)){case Tl:return[t,"LinearTransferOETF"];case Bt:return[t,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ed(e,t,r){let a=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let n=/ERROR: 0:(\d+)/.exec(i);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+i+`

`+l3(e.getShaderSource(t),s)}else return i}function h3(e,t){let r=c3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u3={[Ud]:"Linear",[Fd]:"Reinhard",[Od]:"Cineon",[Pl]:"ACESFilmic",[Bd]:"AgX",[kd]:"Neutral",[zd]:"Custom"};function d3(e,t){let r=u3[t];return r===void 0?(mt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var dl=new ne;function f3(){Ct.getLuminanceCoefficients(dl);let e=dl.x.toFixed(4),t=dl.y.toFixed(4),r=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function m3(e){let t=[];for(let r in e){let a=e[r];a!==!1&&t.push("#define "+r+" "+a)}return t.join(`
`)}function g3(e,t){let r={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<a;i++){let n=e.getActiveAttrib(t,i),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function js(e){return e!==""}function Td(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ad(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(e){return e.replace(v3,_3)}function _3(e,t){let r=Et[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(r)}var y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(e){return e.replace(y3,M3)}function M3(e,t,r,a){let i="";for(let n=parseInt(t);n<parseInt(r);n++)i+=a.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return i}function Cd(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x3={[Zn]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function b3(e){return x3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w3={[_n]:"ENVMAP_MODE_REFRACTION"};function S3(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":w3[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E3={[jh]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function T3(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":E3[e.combine]||"ENVMAP_BLENDING_NONE"}function A3(e,t,r,a){let i=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,c=b3(r),l=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S3(r),d=T3(r),u=p3(r),p=m3(n),v=i.createProgram(),_,g,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(_=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(js).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(js).join(`
`),g.length>0&&(g+=`
`)):(_=[Cd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+c:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[Cd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+l:"",r.envMap?"#define "+h:"",r.envMap?"#define "+d:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+c:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==li?"#define TONE_MAPPING":"",r.toneMapping!==li?Et.tonemapping_pars_fragment:"",r.toneMapping!==li?d3("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,h3("linearToOutputTexel",r.outputColorSpace),f3(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(js).join(`
`)),s=Hh(s),s=Td(s,r),s=Ad(s,r),o=Hh(o),o=Td(o,r),o=Ad(o,r),s=Rd(s),o=Rd(o),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",r.glslVersion===S0?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===S0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+s,b=m+g+o,x=wd(i,i.VERTEX_SHADER,y),L=wd(i,i.FRAGMENT_SHADER,b);i.attachShader(v,x),i.attachShader(v,L),r.index0AttributeName!==void 0?i.bindAttribLocation(v,0,r.index0AttributeName):r.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(A){if(e.debug.checkShaderErrors){let C=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(x)||"",F=i.getShaderInfoLog(L)||"",O=C.trim(),B=z.trim(),W=F.trim(),k=!0,Z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,v,x,L);else{let te=Ed(i,x,"vertex"),ae=Ed(i,L,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+te+`
`+ae)}else O!==""?mt("WebGLProgram: Program Info Log:",O):(B===""||W==="")&&(Z=!1);Z&&(A.diagnostics={runnable:k,programLog:O,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:g}})}i.deleteShader(x),i.deleteShader(L),f=new Ml(i,v),M=g3(i,v)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let E=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(v,s3)),E},this.destroy=function(){a.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=o3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=L,this}var R3=0,C3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new N3(e),t.set(e,r)),r}},N3=class{constructor(e){this.id=R3++,this.code=e,this.usedTimes=0}};function L3(e){return e===Mn||e===xl||e===bl}function P3(e,t,r,a,i,n){let s=new rf,o=new C3,c=new Set,l=[],h=new Map,d=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,M,E,A,C,z){let F=A.fog,O=C.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||B,W),Z=u[f.type],te=a.precision;f.precision!==null&&(te=a.getMaxPrecision(f.precision),te!==f.precision&&mt("WebGLProgram.getParameters:",f.precision,"not supported, using",te,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=ae!==void 0?ae.length:0,Ue=0;O.morphAttributes.position!==void 0&&(Ue=1),O.morphAttributes.normal!==void 0&&(Ue=2),O.morphAttributes.color!==void 0&&(Ue=3);let me,ge,Ee,we;if(Z){let ce=Xa[Z];me=ce.vertexShader,ge=ce.fragmentShader}else{me=f.vertexShader,ge=f.fragmentShader;let ce=o.getVertexShaderStage(f),be=o.getFragmentShaderStage(f);o.update(f,ce,be),Ee=ce.id,we=be.id}let ke=e.getRenderTarget(),De=e.state.buffers.depth.getReversed(),Ye=C.isInstancedMesh===!0,ue=C.isBatchedMesh===!0,oe=!!f.map,ve=!!f.matcap,Ce=!!k,Me=Ce&&k.isPMREMTexture===!0,Ne=!!f.aoMap,G=!!f.lightMap,Y=!!f.bumpMap&&f.wireframe===!1,he=!!f.normalMap,j=!!f.displacementMap,X=!!f.emissiveMap,V=!!f.metalnessMap,D=!!f.roughnessMap,w=f.anisotropy>0,re=f.clearcoat>0,I=f.diffuseRoughness>0,q=f.dispersion>0,Q=f.retroreflectivity>0,_e=f.iridescence>0,le=f.sheen>0,J=f.transmission>0,pe=w&&!!f.anisotropyMap,R=re&&!!f.clearcoatMap,T=re&&!!f.clearcoatNormalMap,ie=re&&!!f.clearcoatRoughnessMap,xe=I&&!!f.diffuseRoughnessMap,se=_e&&!!f.iridescenceMap,U=_e&&!!f.iridescenceThicknessMap,$=le&&!!f.sheenColorMap,N=le&&!!f.sheenRoughnessMap,K=!!f.specularMap,fe=!!f.specularColorMap,Ie=!!f.specularIntensityMap,H=J&&!!f.transmissionMap,Le=J&&!!f.thicknessMap,Re=!!f.gradientMap,ze=!!f.alphaMap,He=f.alphaTest>0,We=!!f.alphaHash,Be=!!f.extensions,lt=li;f.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(lt=e.toneMapping);let yt=Me?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ee={shaderID:Z,shaderType:f.type,shaderName:f.name,vertexShader:me,fragmentShader:ge,defines:f.defines,customVertexShaderID:Ee,customFragmentShaderID:we,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:te,batching:ue,batchingColor:ue&&C._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&C.instanceColor!==null,instancingMorph:Ye&&C.morphTexture!==null,outputColorSpace:ke===null?e.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:oe,matcap:ve,envMap:Ce,envMapMode:Ce&&k.mapping,envMapPMREM:Me,envMapMaxLod:Me?yt.length-1:null,envMapSize:Me?yt[0].width:null,aoMap:Ne,lightMap:G,bumpMap:Y,normalMap:he,displacementMap:j,emissiveMap:X,normalMapObjectSpace:he&&f.normalMapType===pm,normalMapTangentSpace:he&&f.normalMapType===Sl,packedNormalMap:he&&f.normalMapType===Sl&&L3(f.normalMap.format),metalnessMap:V,roughnessMap:D,anisotropy:w,anisotropyMap:pe,clearcoat:re,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:ie,diffuseRoughness:I,diffuseRoughnessMap:xe,dispersion:q,retroreflection:Q,iridescence:_e,iridescenceMap:se,iridescenceThicknessMap:U,sheen:le,sheenColorMap:$,sheenRoughnessMap:N,specularMap:K,specularColorMap:fe,specularIntensityMap:Ie,transmission:J,transmissionMap:H,thicknessMap:Le,gradientMap:Re,opaque:f.transparent===!1&&f.blending===qs&&f.alphaToCoverage===!1,alphaMap:ze,alphaTest:He,alphaHash:We,combine:f.combine,mapUv:oe&&p(f.map.channel),aoMapUv:Ne&&p(f.aoMap.channel),lightMapUv:G&&p(f.lightMap.channel),bumpMapUv:Y&&p(f.bumpMap.channel),normalMapUv:he&&p(f.normalMap.channel),displacementMapUv:j&&p(f.displacementMap.channel),emissiveMapUv:X&&p(f.emissiveMap.channel),metalnessMapUv:V&&p(f.metalnessMap.channel),roughnessMapUv:D&&p(f.roughnessMap.channel),anisotropyMapUv:pe&&p(f.anisotropyMap.channel),clearcoatMapUv:R&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:$&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:N&&p(f.sheenRoughnessMap.channel),specularMapUv:K&&p(f.specularMap.channel),specularColorMapUv:fe&&p(f.specularColorMap.channel),specularIntensityMapUv:Ie&&p(f.specularIntensityMap.channel),transmissionMapUv:H&&p(f.transmissionMap.channel),thicknessMapUv:Le&&p(f.thicknessMap.channel),alphaMapUv:ze&&p(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(he||w),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(oe||ze),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&he===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:oe&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===Bt,decodeVideoTextureEmissive:X&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===Bt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Kr,flipSided:f.side===Fr,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Be&&f.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&f.extensions.multiDraw===!0||ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function _(f){let M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)M.push(E),M.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(g(M,f),m(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function m(f,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function y(f){let M=u[f.type],E;if(M){let A=Xa[M];E=Lg.clone(A.uniforms)}else E=f.uniforms;return E}function b(f,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new A3(e,M,f,i),l.push(E),h.set(M,E)),E}function x(f){if(--f.usedTimes===0){let M=l.indexOf(f);l[M]=l[l.length-1],l.pop(),h.delete(f.cacheKey),f.destroy()}}function L(f){o.remove(f)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:L,programs:l,dispose:S}}function I3(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function a(s){e.delete(s)}function i(s,o,c){e.get(s)[o]=c}function n(){e=new WeakMap}return{has:t,get:r,remove:a,update:i,dispose:n}}function D3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Nd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ld(){let e=[],t=0,r=[],a=[],i=[];function n(){t=0,r.length=0,a.length=0,i.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,_,g,m){let y=e[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:v,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},e[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=v,y.materialVariant=s(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function c(u,p,v,_,g,m,y){y.reversedDepth===!0&&(g=-g);let b=o(u,p,v,_,g,m);v.transmission>0?a.push(b):v.transparent===!0?i.push(b):r.push(b)}function l(u,p,v,_,g,m){let y=o(u,p,v,_,g,m);v.transmission>0?a.unshift(y):v.transparent===!0?i.unshift(y):r.unshift(y)}function h(u,p){r.length>1&&r.sort(u||D3),a.length>1&&a.sort(p||Nd),i.length>1&&i.sort(p||Nd)}function d(){for(let u=t,p=e.length;u<p;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:r,transmissive:a,transparent:i,init:n,push:c,unshift:l,finish:d,sort:h}}function U3(){let e=new WeakMap;function t(a,i){let n=e.get(a),s;return n===void 0?(s=new Ld,e.set(a,[s])):i>=n.length?(s=new Ld,n.push(s)):s=n[i],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function F3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new ne,color:new Ze};break;case"SpotLight":r={position:new ne,direction:new ne,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new ne,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":r={direction:new ne,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":r={color:new Ze,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return e[t.id]=r,r}}}function O3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var z3=0;function B3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function k3(e){let t=new F3,r=O3(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new ne,n=new dt,s=new dt;function o(l){let h=0,d=0,u=0,p=0,v=0,_=0,g=0,m=0,y=0,b=0,x=0,L=0,S=0,f=0,M=0,E=0;l.sort(B3);for(let C=0,z=l.length;C<z;C++){let F=l[C],O=F.color,B=F.intensity,W=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Mn?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=O.r*B,d+=O.g*B,u+=O.b*B;else if(F.isSunLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,ae=r.get(F);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),a.sunShadow[v]=ae,a.sunShadowMap[v]=k;let ye=te.getViewportCount();for(let Ue=0;Ue<ye;Ue++)a.sunShadowMatrix[_+Ue]=te.getMatrix(Ue),a.sunShadowCascade[_+Ue]=te._cascadeData[Ue];_+=ye,v++}a.sun[p]=Z,p++}else if(F.isDirectionalLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,ae=r.get(F);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,a.directionalShadow[g]=ae,a.directionalShadowMap[g]=k,a.directionalShadowMatrix[g]=F.shadow.matrix,L++}a.directional[g]=Z,g++}else if(F.isSpotLight){let Z=t.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(O).multiplyScalar(B),Z.distance=W,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,a.spot[y]=Z;let te=F.shadow;if(F.map&&(a.spotLightMap[M]=F.map,M++,te.updateMatrices(F),F.castShadow&&E++),a.spotLightMatrix[y]=te.matrix,F.castShadow){let ae=r.get(F);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,a.spotShadow[y]=ae,a.spotShadowMap[y]=k,f++}y++}else if(F.isRectAreaLight){let Z=t.get(F);Z.color.copy(O).multiplyScalar(B),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),a.rectArea[b]=Z,b++}else if(F.isPointLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){let te=F.shadow,ae=r.get(F);ae.shadowIntensity=te.intensity,ae.shadowBias=te.bias,ae.shadowNormalBias=te.normalBias,ae.shadowRadius=te.radius,ae.shadowMapSize=te.mapSize,ae.shadowCameraNear=te.camera.near,ae.shadowCameraFar=te.camera.far,a.pointShadow[m]=ae,a.pointShadowMap[m]=k,a.pointShadowMatrix[m]=F.shadow.matrix,S++}a.point[m]=Z,m++}else if(F.isHemisphereLight){let Z=t.get(F);Z.skyColor.copy(F.color).multiplyScalar(B),Z.groundColor.copy(F.groundColor).multiplyScalar(B),a.hemi[x]=Z,x++}}b>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=rt.LTC_FLOAT_1,a.rectAreaLTC2=rt.LTC_FLOAT_2):(a.rectAreaLTC1=rt.LTC_HALF_1,a.rectAreaLTC2=rt.LTC_HALF_2)),a.ambient[0]=h,a.ambient[1]=d,a.ambient[2]=u;let A=a.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==x||A.numSunShadows!==v||A.numDirectionalShadows!==L||A.numPointShadows!==S||A.numSpotShadows!==f||A.numSpotMaps!==M)&&(a.sun.length=p,a.directional.length=g,a.spot.length=y,a.rectArea.length=b,a.point.length=m,a.hemi.length=x,a.sunShadow.length=v,a.sunShadowMap.length=v,a.sunShadowMatrix.length=_,a.sunShadowCascade.length=_,a.directionalShadow.length=L,a.directionalShadowMap.length=L,a.directionalShadowMatrix.length=L,a.pointShadow.length=S,a.pointShadowMap.length=S,a.pointShadowMatrix.length=S,a.spotShadow.length=f,a.spotShadowMap.length=f,a.spotLightMatrix.length=f+M-E,a.spotLightMap.length=M,a.numSpotLightShadowsWithMaps=E,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=x,A.numSunShadows=v,A.numDirectionalShadows=L,A.numPointShadows=S,A.numSpotShadows=f,A.numSpotMaps=M,a.version=z3++)}function c(l,h){let d=0,u=0,p=0,v=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let x=l[y];if(x.isSunLight){let L=a.sun[d];L.direction.setFromMatrixPosition(x.matrixWorld),L.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let L=a.directional[u];L.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(m),u++}else if(x.isSpotLight){let L=a.spot[v];L.position.setFromMatrixPosition(x.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(m),v++}else if(x.isRectAreaLight){let L=a.rectArea[_];L.position.setFromMatrixPosition(x.matrixWorld),L.position.applyMatrix4(m),s.identity(),n.copy(x.matrixWorld),n.premultiply(m),s.extractRotation(n),L.halfWidth.set(x.width*.5,0,0),L.halfHeight.set(0,x.height*.5,0),L.halfWidth.applyMatrix4(s),L.halfHeight.applyMatrix4(s),_++}else if(x.isPointLight){let L=a.point[p];L.position.setFromMatrixPosition(x.matrixWorld),L.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let L=a.hemi[g];L.direction.setFromMatrixPosition(x.matrixWorld),L.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:a}}function Pd(e){let t=new k3(e),r=[],a=[],i=[];function n(d){h.camera=d,r.length=0,a.length=0,i.length=0}function s(d){d.isLightProbeGrid?i.push(d):r.push(d)}function o(d){a.push(d)}function c(){t.setup(r),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(r,d)}let h={lightsArray:r,shadowsArray:a,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function G3(e){let t=new WeakMap;function r(i,n=0){let s=t.get(i),o;return s===void 0?(o=new Pd(e),t.set(i,[o])):n>=s.length?(o=new Pd(e),s.push(o)):o=s[n],o}function a(){t=new WeakMap}return{get:r,dispose:a}}var V3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W3=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],X3=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],Id=new dt,Ws=new ne,rh=new ne;function j3(e,t,r){let a=new to,i=new tt,n=new tt,s=new Lt,o=new ou,c=new Ug,l={},h=r.maxTextureSize,d={[vn]:Fr,[Fr]:vn,[Kr]:Kr},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:V3,fragmentShader:H3}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Kt;v.setAttribute("position",new Or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zn;let m=this.type;this.render=function(S,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===j1&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zn);let E=e.getRenderTarget(),A=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),z=e.state;z.setBlending(Jn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=m!==this.type;F&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=S.length;O<B;O++){let W=S[O],k=W.shadow;if(k===void 0){mt("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let Z=k.getFrameExtents();i.multiply(Z),n.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(n.x=Math.floor(h/Z.x),i.x=n.x*Z.x,k.mapSize.x=n.x),i.y>h&&(n.y=Math.floor(h/Z.y),i.y=n.y*Z.y,k.mapSize.y=n.y));let te=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=te,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xs){if(W.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ur(i.x,i.y,{format:Mn,type:oa,minFilter:hr,magFilter:hr,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new os(i.x,i.y,na),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=tr,k.map.depthTexture.magFilter=tr}else W.isPointLight?(k.map=new fu(i.x),k.map.depthTexture=new pf(i.x,qa)):(k.map=new ur(i.x,i.y),k.map.depthTexture=new os(i.x,i.y,qa)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=hi,this.type===Zn?(k.map.depthTexture.compareFunction=te?Zd:Yd,k.map.depthTexture.minFilter=hr,k.map.depthTexture.magFilter=hr):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=tr,k.map.depthTexture.magFilter=tr);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let ae=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let ye=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Ue=0;Ue<ae;Ue++){let me=k.getCamera(Ue);if(W.isPointLight){let ge=k.camera,Ee=k.matrix,we=W.distance||ge.far;we!==ge.far&&(ge.far=we,ge.updateProjectionMatrix()),Ws.setFromMatrixPosition(W.matrixWorld),ge.position.copy(Ws),rh.copy(ge.position),rh.add(W3[Ue]),ge.up.copy(X3[Ue]),ge.lookAt(rh),ge.updateMatrixWorld(),Ee.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Id.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Id,ge.coordinateSystem,ge.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,Ue),e.clear();else{Ue===0&&(e.setRenderTarget(k.map),e.clear());let ge=k.getViewport(Ue);s.set(n.x*ge.x,n.y*ge.y,n.x*ge.z,n.y*ge.w),z.viewport(s)}a=k.getFrustum(Ue),x(f,M,me,W,ye,this.type)}k.isPointLightShadow!==!0&&this.type===Xs&&y(k,M),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(E,A,C)};function y(S,f){let M=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ur(i.x,i.y,{format:Mn,type:oa}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(f,null,M,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(f,null,M,p,_,null)}function b(S,f,M,E){let A=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?c:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let z=A.uuid,F=f.uuid,O=l[z];O===void 0&&(O={},l[z]=O);let B=O[F];B===void 0&&(B=A.clone(),O[F]=B,f.addEventListener("dispose",L)),A=B}if(A.visible=f.visible,A.wireframe=f.wireframe,E===Xs?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:d[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=e.properties.get(A);z.light=M}return A}function x(S,f,M,E,A,C){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Xs)&&(!S.frustumCulled||S.intersectsFrustum(a))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),O=S.material;if(Array.isArray(O)){let B=F.groups;for(let W=0,k=B.length;W<k;W++){let Z=B[W],te=O[Z.materialIndex];if(te&&te.visible){let ae=b(S,te,E,C);S.onBeforeShadow(e,S,f,M,F,ae,Z),e.renderBufferDirect(M,null,F,ae,S,Z),S.onAfterShadow(e,S,f,M,F,ae,Z)}}}else if(O.visible){let B=b(S,O,E,C);S.onBeforeShadow(e,S,f,M,F,B,null),e.renderBufferDirect(M,null,F,B,S,null),S.onAfterShadow(e,S,f,M,F,B,null)}}let z=S.children;for(let F=0,O=z.length;F<O;F++)x(z[F],f,M,E,A,C)}function L(S){S.target.removeEventListener("dispose",L);for(let f in l){let M=l[f],E=S.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function q3(e,t){function r(){let H=!1,Le=new Lt,Re=null,ze=new Lt(0,0,0,0);return{setMask:function(He){Re!==He&&!H&&(e.colorMask(He,He,He,He),Re=He)},setLocked:function(He){H=He},setClear:function(He,We,Be,lt,yt){yt===!0&&(He*=lt,We*=lt,Be*=lt),Le.set(He,We,Be,lt),ze.equals(Le)===!1&&(e.clearColor(He,We,Be,lt),ze.copy(Le))},reset:function(){H=!1,Re=null,ze.set(-1,0,0,0)}}}function a(){let H=!1,Le=!1,Re=null,ze=null,He=null;return{setReversed:function(We){if(Le!==We){let Be=t.get("EXT_clip_control");We?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Le=We;let lt=He;He=null,this.setClear(lt)}},getReversed:function(){return Le},setTest:function(We){We?De(e.DEPTH_TEST):Ye(e.DEPTH_TEST)},setMask:function(We){Re!==We&&!H&&(e.depthMask(We),Re=We)},setFunc:function(We){if(Le&&(We=Am[We]),ze!==We){switch(We){case ah:e.depthFunc(e.NEVER);break;case ih:e.depthFunc(e.ALWAYS);break;case nh:e.depthFunc(e.LESS);break;case $s:e.depthFunc(e.LEQUAL);break;case sh:e.depthFunc(e.EQUAL);break;case oh:e.depthFunc(e.GEQUAL);break;case lh:e.depthFunc(e.GREATER);break;case ch:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ze=We}},setLocked:function(We){H=We},setClear:function(We){He!==We&&(He=We,Le&&(We=1-We),e.clearDepth(We))},reset:function(){H=!1,Re=null,ze=null,He=null,Le=!1}}}function i(){let H=!1,Le=null,Re=null,ze=null,He=null,We=null,Be=null,lt=null,yt=null;return{setTest:function(ee){H||(ee?De(e.STENCIL_TEST):Ye(e.STENCIL_TEST))},setMask:function(ee){Le!==ee&&!H&&(e.stencilMask(ee),Le=ee)},setFunc:function(ee,ce,be){(Re!==ee||ze!==ce||He!==be)&&(e.stencilFunc(ee,ce,be),Re=ee,ze=ce,He=be)},setOp:function(ee,ce,be){(We!==ee||Be!==ce||lt!==be)&&(e.stencilOp(ee,ce,be),We=ee,Be=ce,lt=be)},setLocked:function(ee){H=ee},setClear:function(ee){yt!==ee&&(e.clearStencil(ee),yt=ee)},reset:function(){H=!1,Le=null,Re=null,ze=null,He=null,We=null,Be=null,lt=null,yt=null}}}let n=new r,s=new a,o=new i,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],_=null,g=!1,m=null,y=null,b=null,x=null,L=null,S=null,f=null,M=new Ze(0,0,0),E=0,A=!1,C=null,z=null,F=null,O=null,B=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,te=e.getParameter(e.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=Z>=2);let ae=null,ye={},Ue=e.getParameter(e.SCISSOR_BOX),me=e.getParameter(e.VIEWPORT),ge=new Lt().fromArray(Ue),Ee=new Lt().fromArray(me);function we(H,Le,Re,ze){let He=new Uint8Array(4),We=e.createTexture();e.bindTexture(H,We),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Be=0;Be<Re;Be++)H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY?e.texImage3D(Le,0,e.RGBA,1,1,ze,0,e.RGBA,e.UNSIGNED_BYTE,He):e.texImage2D(Le+Be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,He);return We}let ke={};ke[e.TEXTURE_2D]=we(e.TEXTURE_2D,e.TEXTURE_2D,1),ke[e.TEXTURE_CUBE_MAP]=we(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[e.TEXTURE_2D_ARRAY]=we(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ke[e.TEXTURE_3D]=we(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),De(e.DEPTH_TEST),s.setFunc($s),he(!1),j(m0),De(e.CULL_FACE),G(Jn);function De(H){h[H]!==!0&&(e.enable(H),h[H]=!0)}function Ye(H){h[H]!==!1&&(e.disable(H),h[H]=!1)}function ue(H,Le){return H===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===Le&&u[e.READ_FRAMEBUFFER]===Le?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Le),u[e.DRAW_FRAMEBUFFER]=Le,u[e.READ_FRAMEBUFFER]=Le,!0):u[H]===Le?!1:(e.bindFramebuffer(H,Le),u[H]=Le,!0)}function oe(H){return H===e.FRAMEBUFFER&&(H=e.DRAW_FRAMEBUFFER),u[H]||null}function ve(H,Le){let Re=v,ze=!1;if(H){Re=p.get(Le),Re===void 0&&(Re=[],p.set(Le,Re));let He=H.textures;if(Re.length!==He.length||Re[0]!==e.COLOR_ATTACHMENT0){for(let We=0,Be=He.length;We<Be;We++)Re[We]=e.COLOR_ATTACHMENT0+We;Re.length=He.length,ze=!0}}else Re[0]!==e.BACK&&(Re[0]=e.BACK,ze=!0);ze&&e.drawBuffers(Re)}function Ce(H){return _!==H?(e.useProgram(H),_=H,!0):!1}let Me={[Pi]:e.FUNC_ADD,[q1]:e.FUNC_SUBTRACT,[Y1]:e.FUNC_REVERSE_SUBTRACT};Me[Z1]=e.MIN,Me[J1]=e.MAX;let Ne={[K1]:e.ZERO,[Xh]:e.ONE,[$1]:e.SRC_COLOR,[Dd]:e.SRC_ALPHA,[im]:e.SRC_ALPHA_SATURATE,[rm]:e.DST_COLOR,[em]:e.DST_ALPHA,[Q1]:e.ONE_MINUS_SRC_COLOR,[Ll]:e.ONE_MINUS_SRC_ALPHA,[am]:e.ONE_MINUS_DST_COLOR,[tm]:e.ONE_MINUS_DST_ALPHA,[nm]:e.CONSTANT_COLOR,[sm]:e.ONE_MINUS_CONSTANT_COLOR,[om]:e.CONSTANT_ALPHA,[lm]:e.ONE_MINUS_CONSTANT_ALPHA};function G(H,Le,Re,ze,He,We,Be,lt,yt,ee){if(H===Jn){g===!0&&(Ye(e.BLEND),g=!1);return}if(g===!1&&(De(e.BLEND),g=!0),H!==Wh){if(H!==m||ee!==A){if((y!==Pi||L!==Pi)&&(e.blendEquation(e.FUNC_ADD),y=Pi,L=Pi),ee)switch(H){case qs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFunc(e.ONE,e.ONE);break;case g0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case v0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t("WebGLState: Invalid blending: ",H);break}else switch(H){case qs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case g0:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v0:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",H);break}b=null,x=null,S=null,f=null,M.set(0,0,0),E=0,m=H,A=ee}return}He=He||Le,We=We||Re,Be=Be||ze,(Le!==y||He!==L)&&(e.blendEquationSeparate(Me[Le],Me[He]),y=Le,L=He),(Re!==b||ze!==x||We!==S||Be!==f)&&(e.blendFuncSeparate(Ne[Re],Ne[ze],Ne[We],Ne[Be]),b=Re,x=ze,S=We,f=Be),(lt.equals(M)===!1||yt!==E)&&(e.blendColor(lt.r,lt.g,lt.b,yt),M.copy(lt),E=yt),m=H,A=!1}function Y(H,Le){H.side===Kr?Ye(e.CULL_FACE):De(e.CULL_FACE);let Re=H.side===Fr;Le&&(Re=!Re),he(Re),H.blending===qs&&H.transparent===!1?G(Jn):G(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),n.setMask(H.colorWrite);let ze=H.stencilWrite;o.setTest(ze),ze&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),V(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?De(e.SAMPLE_ALPHA_TO_COVERAGE):Ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(H){C!==H&&(H?e.frontFace(e.CW):e.frontFace(e.CCW),C=H)}function j(H){H!==W1?(De(e.CULL_FACE),H!==z&&(H===m0?e.cullFace(e.BACK):H===X1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ye(e.CULL_FACE),z=H}function X(H){H!==F&&(k&&e.lineWidth(H),F=H)}function V(H,Le,Re){H?(De(e.POLYGON_OFFSET_FILL),(O!==Le||B!==Re)&&(O=Le,B=Re,s.getReversed()&&(Le=-Le,Re=-Re),e.polygonOffset(Le,Re))):Ye(e.POLYGON_OFFSET_FILL)}function D(H){H?De(e.SCISSOR_TEST):Ye(e.SCISSOR_TEST)}function w(H){H===void 0&&(H=e.TEXTURE0+W-1),ae!==H&&(e.activeTexture(H),ae=H)}function re(H,Le,Re){Re===void 0&&(ae===null?Re=e.TEXTURE0+W-1:Re=ae);let ze=ye[Re];ze===void 0&&(ze={type:void 0,texture:void 0},ye[Re]=ze),(ze.type!==H||ze.texture!==Le)&&(ae!==Re&&(e.activeTexture(Re),ae=Re),e.bindTexture(H,Le||ke[H]),ze.type=H,ze.texture=Le)}function I(){let H=ye[ae];H!==void 0&&H.type!==void 0&&(e.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function q(){try{e.compressedTexImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function Q(){try{e.compressedTexImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function _e(){try{e.texSubImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function le(){try{e.texSubImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function pe(){try{e.compressedTexSubImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function R(){try{e.texStorage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function T(){try{e.texStorage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function ie(){try{e.texImage2D(...arguments)}catch(H){_t("WebGLState:",H)}}function xe(){try{e.texImage3D(...arguments)}catch(H){_t("WebGLState:",H)}}function se(H){return d[H]!==void 0?d[H]:e.getParameter(H)}function U(H,Le){d[H]!==Le&&(e.pixelStorei(H,Le),d[H]=Le)}function $(H){ge.equals(H)===!1&&(e.scissor(H.x,H.y,H.z,H.w),ge.copy(H))}function N(H){Ee.equals(H)===!1&&(e.viewport(H.x,H.y,H.z,H.w),Ee.copy(H))}function K(H,Le){let Re=l.get(Le);Re===void 0&&(Re=new WeakMap,l.set(Le,Re));let ze=Re.get(H);ze===void 0&&(ze=e.getUniformBlockIndex(Le,H.name),e.uniformBlockBinding(Le,ze,ze),Re.set(H,ze))}function fe(H,Le,Re){let ze=l.get(Le).get(H);c[ze]!==Re&&(e.bindBufferBase(e.UNIFORM_BUFFER,ze,Re),c[ze]=Re)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,ye={},u={},c={},p=new WeakMap,v=[],_=null,g=!1,m=null,y=null,b=null,x=null,L=null,S=null,f=null,M=new Ze(0,0,0),E=0,A=!1,C=null,z=null,F=null,O=null,B=null,ge.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:De,disable:Ye,bindFramebuffer:ue,getBoundFramebuffer:oe,drawBuffers:ve,useProgram:Ce,setBlending:G,setMaterial:Y,setFlipSided:he,setCullFace:j,setLineWidth:X,setPolygonOffset:V,setScissorTest:D,activeTexture:w,bindTexture:re,unbindTexture:I,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:ie,texImage3D:xe,pixelStorei:U,getParameter:se,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:T,texSubImage2D:_e,texSubImage3D:le,compressedTexSubImage2D:J,compressedTexSubImage3D:pe,scissor:$,viewport:N,reset:Ie}}function Y3(e,t,r,a,i,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,_=new FinalizationRegistry(R=>v.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return g?new OffscreenCanvas(R,T):Al("canvas")}function y(R,T,ie){let xe=1,se=pe(R);if((se.width>ie||se.height>ie)&&(xe=ie/Math.max(se.width,se.height)),xe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let U=Math.floor(xe*se.width),$=Math.floor(xe*se.height);u===void 0&&(u=m(U,$));let N=T?m(U,$):u;return N.width=U,N.height=$,N.getContext("2d").drawImage(R,0,0,U,$),mt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+U+"x"+$+")."),N}else return"data"in R&&mt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function b(R){return R.type===na&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){e.generateMipmap(R)}function L(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(R,T,ie,xe,se,U=!1){if(R!==null){if(e[R]!==void 0)return e[R];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $;xe&&($=t.get("EXT_texture_norm16"),$||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=T;if(T===e.RED&&(ie===e.FLOAT&&(N=e.R32F),ie===e.HALF_FLOAT&&(N=e.R16F),ie===e.UNSIGNED_BYTE&&(N=e.R8),ie===e.UNSIGNED_SHORT&&$&&(N=$.R16_EXT),ie===e.SHORT&&$&&(N=$.R16_SNORM_EXT)),T===e.RED_INTEGER&&(ie===e.UNSIGNED_BYTE&&(N=e.R8UI),ie===e.UNSIGNED_SHORT&&(N=e.R16UI),ie===e.UNSIGNED_INT&&(N=e.R32UI),ie===e.BYTE&&(N=e.R8I),ie===e.SHORT&&(N=e.R16I),ie===e.INT&&(N=e.R32I)),T===e.RG&&(ie===e.FLOAT&&(N=e.RG32F),ie===e.HALF_FLOAT&&(N=e.RG16F),ie===e.UNSIGNED_BYTE&&(N=e.RG8),ie===e.UNSIGNED_SHORT&&$&&(N=$.RG16_EXT),ie===e.SHORT&&$&&(N=$.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(ie===e.UNSIGNED_BYTE&&(N=e.RG8UI),ie===e.UNSIGNED_SHORT&&(N=e.RG16UI),ie===e.UNSIGNED_INT&&(N=e.RG32UI),ie===e.BYTE&&(N=e.RG8I),ie===e.SHORT&&(N=e.RG16I),ie===e.INT&&(N=e.RG32I)),T===e.RGB_INTEGER&&(ie===e.UNSIGNED_BYTE&&(N=e.RGB8UI),ie===e.UNSIGNED_SHORT&&(N=e.RGB16UI),ie===e.UNSIGNED_INT&&(N=e.RGB32UI),ie===e.BYTE&&(N=e.RGB8I),ie===e.SHORT&&(N=e.RGB16I),ie===e.INT&&(N=e.RGB32I)),T===e.RGBA_INTEGER&&(ie===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),ie===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),ie===e.UNSIGNED_INT&&(N=e.RGBA32UI),ie===e.BYTE&&(N=e.RGBA8I),ie===e.SHORT&&(N=e.RGBA16I),ie===e.INT&&(N=e.RGBA32I)),T===e.RGB&&(ie===e.UNSIGNED_SHORT&&$&&(N=$.RGB16_EXT),ie===e.SHORT&&$&&(N=$.RGB16_SNORM_EXT),ie===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),ie===e.UNSIGNED_INT_10F_11F_11F_REV&&(N=e.R11F_G11F_B10F)),T===e.RGBA){let K=U?Tl:Ct.getTransfer(se);ie===e.FLOAT&&(N=e.RGBA32F),ie===e.HALF_FLOAT&&(N=e.RGBA16F),ie===e.UNSIGNED_BYTE&&(N=K===Bt?e.SRGB8_ALPHA8:e.RGBA8),ie===e.UNSIGNED_SHORT&&$&&(N=$.RGBA16_EXT),ie===e.SHORT&&$&&(N=$.RGBA16_SNORM_EXT),ie===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),ie===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return(N===e.R16F||N===e.R32F||N===e.RG16F||N===e.RG32F||N===e.RGBA16F||N===e.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function f(R,T){let ie;return R?T===null||T===qa||T===is?ie=e.DEPTH24_STENCIL8:T===na?ie=e.DEPTH32F_STENCIL8:T===Qs&&(ie=e.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qa||T===is?ie=e.DEPTH_COMPONENT24:T===na?ie=e.DEPTH_COMPONENT32F:T===Qs&&(ie=e.DEPTH_COMPONENT16),ie}function M(R,T){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==tr&&R.minFilter!==hr?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=new WeakRef(R);a.get(R).__ref=T,v.add(T),_.register(R,T,T)}function A(R){let T=a.get(R).__ref;T!==void 0&&(v.delete(T),_.unregister(T))}function C(R){F(R.target)}function z(R){O(R.target)}function F(R){R.removeEventListener("dispose",C),A(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",z),A(R),Z(R)}function B(){for(let R of v){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):F(T))}v.clear(),d.clear()}function W(R){let T=a.get(R);if(T.__webglInit===void 0)return;let ie=R.source,xe=p.get(ie);if(xe){let se=xe[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(R),Object.keys(xe).length===0&&p.delete(ie)}a.remove(R)}function k(R){let T=a.get(R);e.deleteTexture(T.__webglTexture);let ie=R.source,xe=p.get(ie);delete xe[T.__cacheKey],s.memory.textures--}function Z(R){let T=a.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ie=R.depthTexture;if(ie&&ie.renderTarget===R&&F(ie),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let U=0;U<T.__webglFramebuffer[se].length;U++)e.deleteFramebuffer(T.__webglFramebuffer[se][U]);else e.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)e.deleteFramebuffer(T.__webglFramebuffer[se]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=R.textures;for(let se=0,U=xe.length;se<U;se++){let $=a.get(xe[se]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),s.memory.textures--),a.remove(xe[se])}a.remove(R)}let te=0;function ae(){te=0}function ye(){return te}function Ue(R){te=R}function me(){let R=te;return R>=i.maxTextures&&mt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),te+=1,R}function ge(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Ee(R,T){let ie=a.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ie.__version!==R.version){let xe=R.image;if(xe===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{G(ie,R,T);return}}else R.isExternalTexture&&(ie.__webglTexture=R.sourceTexture?R.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,ie.__webglTexture,e.TEXTURE0+T)}function we(R,T){let ie=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ie.__version!==R.version){G(ie,R,T);return}else R.isExternalTexture&&(ie.__webglTexture=R.sourceTexture?R.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,ie.__webglTexture,e.TEXTURE0+T)}function ke(R,T){let ie=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ie.__version!==R.version){G(ie,R,T);return}r.bindTexture(e.TEXTURE_3D,ie.__webglTexture,e.TEXTURE0+T)}function De(R,T){let ie=a.get(R);if(R.version>0&&ie.__version!==R.version){Y(ie,R,T);return}r.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture,e.TEXTURE0+T)}let Ye={[yn]:e.REPEAT,[_a]:e.CLAMP_TO_EDGE,[hh]:e.MIRRORED_REPEAT},ue={[tr]:e.NEAREST,[Sc]:e.NEAREST_MIPMAP_NEAREST,[y0]:e.NEAREST_MIPMAP_LINEAR,[hr]:e.LINEAR,[dm]:e.LINEAR_MIPMAP_NEAREST,[Di]:e.LINEAR_MIPMAP_LINEAR},oe={[gm]:e.NEVER,[Jd]:e.ALWAYS,[vm]:e.LESS,[Yd]:e.LEQUAL,[_m]:e.EQUAL,[Zd]:e.GEQUAL,[ym]:e.GREATER,[Mm]:e.NOTEQUAL};function ve(R,T){let ie=T.magFilter,xe=T.minFilter;if(T.type===na&&T.format!==hi&&T.format!==si&&t.has("OES_texture_float_linear")===!1&&((ie!==tr||xe!==tr&&xe!==Sc)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=tr,xe=xe!==tr&&xe!==hr&&T.mipmaps.length>0?Sc:tr),e.texParameteri(R,e.TEXTURE_WRAP_S,Ye[T.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Ye[T.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Ye[T.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ue[ie]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ue[xe]),T.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tr||T.minFilter!==y0&&T.minFilter!==Di||T.type===na&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(R,T){let ie=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C),E(T));let xe=T.source,se=p.get(xe);se===void 0&&(se={},p.set(xe,se));let U=ge(T);if(U!==R.__cacheKey){se[U]===void 0&&(se[U]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,ie=!0),se[U].usedTimes++;let $=se[R.__cacheKey];$!==void 0&&(se[R.__cacheKey].usedTimes--,$.usedTimes===0&&k(T)),R.__cacheKey=U,R.__webglTexture=se[U].texture}return ie}function Me(R,T,ie){return Math.floor(Math.floor(R/ie)/T)}function Ne(R,T,ie,xe){let se=R.updateRanges;if(se.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,ie,xe,T.data);else{se.sort((fe,Ie)=>fe.start-Ie.start);let U=0;for(let fe=1;fe<se.length;fe++){let Ie=se[U],H=se[fe],Le=Ie.start+Ie.count,Re=Me(H.start,T.width,4),ze=Me(Ie.start,T.width,4);H.start<=Le+1&&Re===ze&&Me(H.start+H.count-1,T.width,4)===Re?Ie.count=Math.max(Ie.count,H.start+H.count-Ie.start):(++U,se[U]=H)}se.length=U+1;let $=r.getParameter(e.UNPACK_ROW_LENGTH),N=r.getParameter(e.UNPACK_SKIP_PIXELS),K=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let fe=0,Ie=se.length;fe<Ie;fe++){let H=se[fe],Le=Math.floor(H.start/4),Re=Math.ceil(H.count/4),ze=Le%T.width,He=Math.floor(Le/T.width),We=Re;r.pixelStorei(e.UNPACK_SKIP_PIXELS,ze),r.pixelStorei(e.UNPACK_SKIP_ROWS,He),r.texSubImage2D(e.TEXTURE_2D,0,ze,He,We,1,ie,xe,T.data)}R.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,$),r.pixelStorei(e.UNPACK_SKIP_PIXELS,N),r.pixelStorei(e.UNPACK_SKIP_ROWS,K)}}function G(R,T,ie){let xe=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=e.TEXTURE_3D);let se=Ce(R,T),U=T.source;r.bindTexture(xe,R.__webglTexture,e.TEXTURE0+ie);let $=a.get(U);if(U.version!==$.__version||se===!0){if(r.activeTexture(e.TEXTURE0+ie),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let Be=Ct.getPrimaries(Ct.workingColorSpace),lt=T.colorSpace===ja?null:Ct.getPrimaries(T.colorSpace),yt=T.colorSpace===ja||Be===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}r.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let N=y(T.image,!1,i.maxTextureSize);N=J(T,N);let K=n.convert(T.format,T.colorSpace),fe=n.convert(T.type),Ie=S(T.internalFormat,K,fe,T.normalized,T.colorSpace,T.isVideoTexture);ve(xe,T);let H,Le=T.mipmaps,Re=T.isVideoTexture!==!0,ze=$.__version===void 0||se===!0,He=U.dataReady,We=M(T,N);if(T.isDepthTexture)Ie=f(T.format===si,T.type),ze&&(Re?r.texStorage2D(e.TEXTURE_2D,1,Ie,N.width,N.height):r.texImage2D(e.TEXTURE_2D,0,Ie,N.width,N.height,0,K,fe,null));else if(T.isDataTexture)if(Le.length>0){Re&&ze&&r.texStorage2D(e.TEXTURE_2D,We,Ie,Le[0].width,Le[0].height);for(let Be=0,lt=Le.length;Be<lt;Be++)H=Le[Be],Re?He&&r.texSubImage2D(e.TEXTURE_2D,Be,0,0,H.width,H.height,K,fe,H.data):r.texImage2D(e.TEXTURE_2D,Be,Ie,H.width,H.height,0,K,fe,H.data);T.generateMipmaps=!1}else Re?(ze&&r.texStorage2D(e.TEXTURE_2D,We,Ie,N.width,N.height),He&&Ne(T,N,K,fe)):r.texImage2D(e.TEXTURE_2D,0,Ie,N.width,N.height,0,K,fe,N.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&ze&&r.texStorage3D(e.TEXTURE_2D_ARRAY,We,Ie,Le[0].width,Le[0].height,N.depth);for(let Be=0,lt=Le.length;Be<lt;Be++)if(H=Le[Be],T.format!==sa)if(K!==null)if(Re){if(He)if(T.layerUpdates.size>0){let yt=dd(H.width,H.height,T.format,T.type);for(let ee of T.layerUpdates){let ce=H.data.subarray(ee*yt/H.data.BYTES_PER_ELEMENT,(ee+1)*yt/H.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Be,0,0,ee,H.width,H.height,1,K,ce)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Be,0,0,0,H.width,H.height,N.depth,K,H.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Be,Ie,H.width,H.height,N.depth,0,H.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?He&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Be,0,0,0,H.width,H.height,N.depth,K,fe,H.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Be,Ie,H.width,H.height,N.depth,0,K,fe,H.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&ze&&r.texStorage2D(e.TEXTURE_2D,We,Ie,Le[0].width,Le[0].height);for(let Be=0,lt=Le.length;Be<lt;Be++)H=Le[Be],T.format!==sa?K!==null?Re?He&&r.compressedTexSubImage2D(e.TEXTURE_2D,Be,0,0,H.width,H.height,K,H.data):r.compressedTexImage2D(e.TEXTURE_2D,Be,Ie,H.width,H.height,0,H.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?He&&r.texSubImage2D(e.TEXTURE_2D,Be,0,0,H.width,H.height,K,fe,H.data):r.texImage2D(e.TEXTURE_2D,Be,Ie,H.width,H.height,0,K,fe,H.data)}else if(T.isDataArrayTexture)if(Re){if(ze&&r.texStorage3D(e.TEXTURE_2D_ARRAY,We,Ie,N.width,N.height,N.depth),He)if(T.layerUpdates.size>0){let Be=dd(N.width,N.height,T.format,T.type);for(let lt of T.layerUpdates){let yt=N.data.subarray(lt*Be/N.data.BYTES_PER_ELEMENT,(lt+1)*Be/N.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,N.width,N.height,1,K,fe,yt)}T.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,K,fe,N.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,N.width,N.height,N.depth,0,K,fe,N.data);else if(T.isData3DTexture)Re?(ze&&r.texStorage3D(e.TEXTURE_3D,We,Ie,N.width,N.height,N.depth),He&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,K,fe,N.data)):r.texImage3D(e.TEXTURE_3D,0,Ie,N.width,N.height,N.depth,0,K,fe,N.data);else if(T.isFramebufferTexture){if(ze)if(Re)r.texStorage2D(e.TEXTURE_2D,We,Ie,N.width,N.height);else{let Be=N.width,lt=N.height;for(let yt=0;yt<We;yt++)r.texImage2D(e.TEXTURE_2D,yt,Ie,Be,lt,0,K,fe,null),Be>>=1,lt>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Be=e.canvas;if(Be.getAttribute("content")!=="drawable"&&Be.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==Be){Be.appendChild(N),d.add(T),Be.onpaint=ce=>{let be=ce.changedElements;for(let Oe of d)be.includes(Oe.image)&&(Oe.needsUpdate=!0)},Be.requestPaint();return}let lt;try{lt=Be.getElementImageDefaultSize(N)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;Be.requestPaint();return}let yt=Math.ceil(lt.width),ee=Math.ceil(lt.height);if(yt===0||ee===0)return;(ze||R.__width!==yt||R.__height!==ee)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,yt,ee,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=yt,R.__height=ee),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,N,{width:yt,height:ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Re&&ze){let Be=pe(Le[0]);r.texStorage2D(e.TEXTURE_2D,We,Ie,Be.width,Be.height)}for(let Be=0,lt=Le.length;Be<lt;Be++)H=Le[Be],Re?He&&r.texSubImage2D(e.TEXTURE_2D,Be,0,0,K,fe,H):r.texImage2D(e.TEXTURE_2D,Be,Ie,K,fe,H);T.generateMipmaps=!1}else if(Re){if(ze){let Be=pe(N);r.texStorage2D(e.TEXTURE_2D,We,Ie,Be.width,Be.height)}He&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,K,fe,N)}else r.texImage2D(e.TEXTURE_2D,0,Ie,K,fe,N);b(T)&&T.mipmapsAutoUpdate===!0&&x(xe),$.__version=U.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Y(R,T,ie){if(T.image.length!==6)return;let xe=Ce(R,T),se=T.source;r.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+ie);let U=a.get(se);if(se.version!==U.__version||xe===!0){r.activeTexture(e.TEXTURE0+ie);let $=Ct.getPrimaries(Ct.workingColorSpace),N=T.colorSpace===ja?null:Ct.getPrimaries(T.colorSpace),K=T.colorSpace===ja||$===N?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,Ie=T.image[0]&&T.image[0].isDataTexture,H=[];for(let ce=0;ce<6;ce++)!fe&&!Ie?H[ce]=y(T.image[ce],!0,i.maxCubemapSize):H[ce]=Ie?T.image[ce].image:T.image[ce],H[ce]=J(T,H[ce]);let Le=H[0],Re=n.convert(T.format,T.colorSpace),ze=n.convert(T.type),He=S(T.internalFormat,Re,ze,T.normalized,T.colorSpace),We=T.isVideoTexture!==!0,Be=U.__version===void 0||xe===!0,lt=se.dataReady,yt=M(T,Le);ve(e.TEXTURE_CUBE_MAP,T);let ee;if(T.isDepthTexture){if(He=f(T.format===si,T.type),Be)if(We)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,He,Le.width,Le.height);else for(let ce=0;ce<6;ce++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,He,Le.width,Le.height,0,Re,ze,null)}else if(fe){We&&Be&&r.texStorage2D(e.TEXTURE_CUBE_MAP,yt,He,Le.width,Le.height);for(let ce=0;ce<6;ce++){ee=H[ce].mipmaps;for(let be=0;be<ee.length;be++){let Oe=ee[be];T.format!==sa?Re!==null?We?lt&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be,0,0,Oe.width,Oe.height,Re,Oe.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be,He,Oe.width,Oe.height,0,Oe.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?lt&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be,0,0,Oe.width,Oe.height,Re,ze,Oe.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be,He,Oe.width,Oe.height,0,Re,ze,Oe.data)}}}else{if(ee=T.mipmaps,We&&Be){ee.length>0&&yt++;let ce=pe(H[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,yt,He,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Ie){We?lt&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,H[ce].width,H[ce].height,Re,ze,H[ce].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,He,H[ce].width,H[ce].height,0,Re,ze,H[ce].data);for(let be=0;be<ee.length;be++){let Oe=ee[be].image[ce].image;We?lt&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be+1,0,0,Oe.width,Oe.height,Re,ze,Oe.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be+1,He,Oe.width,Oe.height,0,Re,ze,Oe.data)}}else{We?lt&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Re,ze,H[ce]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,He,Re,ze,H[ce]);for(let be=0;be<ee.length;be++){let Oe=ee[be];We?lt&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be+1,0,0,Re,ze,Oe.image[ce]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be+1,He,Re,ze,Oe.image[ce])}}}b(T)&&T.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),U.__version=se.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,ie,xe,se,U){let $=n.convert(ie.format,ie.colorSpace),N=n.convert(ie.type),K=S(ie.internalFormat,$,N,ie.normalized,ie.colorSpace),fe=a.get(T),Ie=a.get(ie);if(Ie.__renderTarget=T,!fe.__hasExternalTextures){let H=Math.max(1,T.width>>U),Le=Math.max(1,T.height>>U);se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY?r.texImage3D(se,U,K,H,Le,T.depth,0,$,N,null):r.texImage2D(se,U,K,H,Le,0,$,N,null)}r.bindFramebuffer(e.FRAMEBUFFER,R),_e(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,se,Ie.__webglTexture,0,Q(T)):(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,xe,se,Ie.__webglTexture,U),r.bindFramebuffer(e.FRAMEBUFFER,null)}function j(R,T,ie){if(e.bindRenderbuffer(e.RENDERBUFFER,R),T.depthBuffer){let xe=T.depthTexture,se=xe&&xe.isDepthTexture?xe.type:null,U=f(T.stencilBuffer,se),$=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q(T),U,T.width,T.height):ie?e.renderbufferStorageMultisample(e.RENDERBUFFER,Q(T),U,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,U,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,R)}else{let xe=T.textures;for(let se=0;se<xe.length;se++){let U=xe[se],$=n.convert(U.format,U.colorSpace),N=n.convert(U.type),K=S(U.internalFormat,$,N,U.normalized,U.colorSpace);_e(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q(T),K,T.width,T.height):ie?e.renderbufferStorageMultisample(e.RENDERBUFFER,Q(T),K,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,K,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function X(R,T,ie){let xe=T.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=a.get(T.depthTexture);se.__renderTarget=T;let U=xe?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||U.width!==T.width||U.height!==T.height)&&(U.width=T.width,U.height=T.height,T.depthTexture.needsUpdate=!0),xe?De(T.depthTexture,0):Ee(T.depthTexture,0);let $=se.__webglTexture,N=Q(T),K=xe?e.TEXTURE_CUBE_MAP_POSITIVE_X+ie:e.TEXTURE_2D,fe=T.depthTexture.format===si?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===hi)_e(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,K,$,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,fe,K,$,0);else if(T.depthTexture.format===si)_e(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,K,$,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,fe,K,$,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(R){let T=a.get(R),ie=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let xe=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",se)};xe.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=xe}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let xe=0;xe<6;xe++)X(T.__webglFramebuffer[xe],R,xe);else R.texture.mipmaps.length>0?X(T.__webglFramebuffer[0],R,0):X(T.__webglFramebuffer,R,0);else if(ie){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(r.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=e.createRenderbuffer(),j(T.__webglDepthbuffer[xe],R,!1);else{let se=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[xe];e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,U)}}else if(R.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),j(T.__webglDepthbuffer,R,!1);else{let xe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,se)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function D(R,T,ie){let xe=a.get(R);T!==void 0&&he(xe.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),ie!==void 0&&V(R)}function w(R){let T=R.texture,ie=a.get(R),xe=a.get(T);R.addEventListener("dispose",z),E(R);let se=R.textures,U=R.isWebGLCubeRenderTarget===!0,$=se.length>1;if($||(xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture()),xe.__version=T.version,s.memory.textures++),U){ie.__webglFramebuffer=[];for(let N=0;N<6;N++)if(T.mipmaps.length>0){ie.__webglFramebuffer[N]=[];for(let K=0;K<T.mipmaps.length;K++)ie.__webglFramebuffer[N][K]=e.createFramebuffer()}else ie.__webglFramebuffer[N]=e.createFramebuffer()}else{if(T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let N=0;N<T.mipmaps.length;N++)ie.__webglFramebuffer[N]=e.createFramebuffer()}else ie.__webglFramebuffer=e.createFramebuffer();if($)for(let N=0,K=se.length;N<K;N++){let fe=a.get(se[N]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&_e(R)===!1){ie.__webglMultisampledFramebuffer=e.createFramebuffer(),ie.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let N=0;N<se.length;N++){let K=se[N];ie.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,ie.__webglColorRenderbuffer[N]);let fe=n.convert(K.format,K.colorSpace),Ie=n.convert(K.type),H=S(K.internalFormat,fe,Ie,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Le=Q(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,H,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,ie.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(ie.__webglDepthRenderbuffer=e.createRenderbuffer(),j(ie.__webglDepthRenderbuffer,R,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(U){r.bindTexture(e.TEXTURE_CUBE_MAP,xe.__webglTexture),ve(e.TEXTURE_CUBE_MAP,T);for(let N=0;N<6;N++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)he(ie.__webglFramebuffer[N][K],R,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,K);else he(ie.__webglFramebuffer[N],R,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);b(T)?x(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),r.unbindTexture()}else if($){for(let N=0,K=se.length;N<K;N++){let fe=se[N],Ie=a.get(fe),H=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(H,Ie.__webglTexture),ve(H,fe),he(ie.__webglFramebuffer,R,fe,e.COLOR_ATTACHMENT0+N,H,0),b(fe)&&x(H)}r.unbindTexture()}else{let N=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(N,xe.__webglTexture),ve(N,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)he(ie.__webglFramebuffer[K],R,T,e.COLOR_ATTACHMENT0,N,K);else he(ie.__webglFramebuffer,R,T,e.COLOR_ATTACHMENT0,N,0);b(T)?x(N):T.mipmaps.length>0&&e.texParameteri(N,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),r.unbindTexture()}R.depthBuffer&&V(R)}function re(R){let T=R.textures;for(let ie=0,xe=T.length;ie<xe;ie++){let se=T[ie];if(b(se)&&se.mipmapsAutoUpdate===!0){let U=L(R),$=a.get(se).__webglTexture;r.bindTexture(U,$),x(U),r.unbindTexture()}}}let I=[];function q(R){if(R.samples>0){if(_e(R)===!1){let T=R.textures,ie=R.width,xe=R.height,se=e.COLOR_BUFFER_BIT,U=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=a.get(R),N=T.length>1;if(N)for(let K=0;K<T.length;K++)r.bindFramebuffer(e.FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,$.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let K=0;K<T.length;K++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,$.__webglColorRenderbuffer[K]);let fe=a.get(T[K]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe,0)}e.blitFramebuffer(0,0,ie,xe,0,0,ie,xe,se,e.NEAREST),c===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+K),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&I.push(U),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let K=0;K<T.length;K++){r.bindFramebuffer(e.FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,$.__webglColorRenderbuffer[K]);let fe=a.get(T[K]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,$.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,fe,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let T=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function Q(R){return Math.min(i.maxSamples,R.samples)}function _e(R){let T=a.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(R){let T=s.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function J(R,T){let ie=R.colorSpace,xe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ie!==El&&ie!==ja&&(Ct.getTransfer(ie)===Bt?(xe!==sa||se!==ia)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",ie)),T}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=me,this.resetTextureUnits=ae,this.getTextureUnits=ye,this.setTextureUnits=Ue,this.setTexture2D=Ee,this.setTexture2DArray=we,this.setTexture3D=ke,this.setTextureCube=De,this.rebindTextures=D,this.setupRenderTarget=w,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=he,this.useMultisampledRTT=_e,this.dispose=B}function Z3(e,t){function r(a,i=ja){let n,s=Ct.getTransfer(i);if(a===ia)return e.UNSIGNED_BYTE;if(a===Yh)return e.UNSIGNED_SHORT_4_4_4_4;if(a===Zh)return e.UNSIGNED_SHORT_5_5_5_1;if(a===Wd)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===Xd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===Vd)return e.BYTE;if(a===Hd)return e.SHORT;if(a===Qs)return e.UNSIGNED_SHORT;if(a===qh)return e.INT;if(a===qa)return e.UNSIGNED_INT;if(a===na)return e.FLOAT;if(a===oa)return e.HALF_FLOAT;if(a===jd)return e.ALPHA;if(a===qd)return e.RGB;if(a===sa)return e.RGBA;if(a===hi)return e.DEPTH_COMPONENT;if(a===si)return e.DEPTH_STENCIL;if(a===Jh)return e.RED;if(a===Kh)return e.RED_INTEGER;if(a===Mn)return e.RG;if(a===$h)return e.RG_INTEGER;if(a===Qh)return e.RGBA_INTEGER;if(a===ml||a===gl||a===vl||a===_l)if(s===Bt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(a===ml)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===gl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===vl)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===_l)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(a===ml)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===gl)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===vl)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===_l)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===uh||a===dh||a===fh||a===ph)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(a===uh)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===dh)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===fh)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===ph)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===mh||a===gh||a===vh||a===_h||a===yh||a===xl||a===Mh)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(a===mh||a===gh)return s===Bt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(a===vh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(a===_h)return n.COMPRESSED_R11_EAC;if(a===yh)return n.COMPRESSED_SIGNED_R11_EAC;if(a===xl)return n.COMPRESSED_RG11_EAC;if(a===Mh)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===xh||a===bh||a===wh||a===Sh||a===Eh||a===Th||a===Ah||a===Rh||a===Ch||a===Nh||a===Lh||a===Ph||a===Ih||a===Dh)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(a===xh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===bh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===wh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Sh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Eh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Th)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Ah)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Rh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Ch)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Nh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Lh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ph)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Ih)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Dh)return s===Bt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Uh||a===Fh||a===Oh)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(a===Uh)return s===Bt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Fh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Oh)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===zh||a===Bh||a===bl||a===kh)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(a===zh)return n.COMPRESSED_RED_RGTC1_EXT;if(a===Bh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===bl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===kh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===is?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:r}}var J3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K3=`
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

}`,$3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Zt({vertexShader:J3,fragmentShader:K3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Bi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Q3=class extends xn{constructor(e,t){super();let r=this,a=null,i=1,n=null,s="local-floor",o=1,c=null,l=null,h=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",_=new $3,g={},m=t.getContextAttributes(),y=null,b=null,x=[],L=[],S=new tt,f=null,M=null,E=new Jr;E.viewport=new Lt;let A=new Jr;A.viewport=new Lt;let C=[E,A],z=new $g,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let ge=x[me];return ge===void 0&&(ge=new Dc,x[me]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(me){let ge=x[me];return ge===void 0&&(ge=new Dc,x[me]=ge),ge.getGripSpace()},this.getHand=function(me){let ge=x[me];return ge===void 0&&(ge=new Dc,x[me]=ge),ge.getHandSpace()};function B(me){let ge=L.indexOf(me.inputSource);if(ge===-1)return;let Ee=x[ge];Ee!==void 0&&(Ee.update(me.inputSource,me.frame,c||n),Ee.dispatchEvent({type:me.type,data:me.inputSource}))}function W(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",W),a.removeEventListener("inputsourceschange",k);for(let me=0;me<x.length;me++){let ge=L[me];ge!==null&&(L[me]=null,x[me].disconnect(ge))}F=null,O=null,_.reset();for(let me in g)delete g[me];if(e.setRenderTarget(y),u=null,d=null,h=null,a=null,b=null,Ue.stop(),r.isPresenting=!1,e.setPixelRatio(f),e.setSize(S.width,S.height,!1),M!==null){let me=M.camera;me.fov=M.fov,me.zoom=M.zoom,me.updateProjectionMatrix(),M=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(me){i=me,r.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){s=me,r.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||n},this.setReferenceSpace=function(me){c=me},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(me){if(a=me,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",W),a.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?si:hi,Ee=m.stencil?is:qa);let ke={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:i};h=this.getBinding(),d=h.createProjectionLayer(ke),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ur(d.textureWidth,d.textureHeight,{format:sa,type:ia,depthTexture:new os(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};u=new XRWebGLLayer(a,t,ge),a.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ur(u.framebufferWidth,u.framebufferHeight,{format:sa,type:ia,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,n=await a.requestReferenceSpace(s),Ue.setContext(a),Ue.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(me){for(let ge=0;ge<me.removed.length;ge++){let Ee=me.removed[ge],we=L.indexOf(Ee);we>=0&&(L[we]=null,x[we].disconnect(Ee))}for(let ge=0;ge<me.added.length;ge++){let Ee=me.added[ge],we=L.indexOf(Ee);if(we===-1){for(let De=0;De<x.length;De++)if(De>=L.length){L.push(Ee),we=De;break}else if(L[De]===null){L[De]=Ee,we=De;break}if(we===-1)break}let ke=x[we];ke&&ke.connect(Ee)}}function Z(me,ge){ge===null?me.matrixWorld.copy(me.matrix):me.matrixWorld.multiplyMatrices(ge.matrixWorld,me.matrix),me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(a===null)return;let ge=me.near,Ee=me.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Ee=_.depthFar)),z.near=A.near=E.near=ge,z.far=A.far=E.far=Ee,(F!==z.near||O!==z.far)&&(a.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,O=z.far),z.layers.mask=me.layers.mask|6,E.layers.mask=z.layers.mask&-5,A.layers.mask=z.layers.mask&-3;let we=me.parent,ke=z.cameras;Z(z,we);for(let De=0;De<ke.length;De++)Z(ke[De],we);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),M===null&&me.isPerspectiveCamera&&(M={camera:me,fov:me.fov,zoom:me.zoom}),te(me,z,we)};function te(me,ge,Ee){Ee===null?me.matrix.copy(ge.matrixWorld):(me.matrix.copy(Ee.matrixWorld),me.matrix.invert(),me.matrix.multiply(ge.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(ge.projectionMatrix),me.projectionMatrixInverse.copy(ge.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=ss*2*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(me){o=me,d!==null&&(d.fixedFoveation=me),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=me)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(me){return g[me]};let ae=null;function ye(me,ge){if(l=ge.getViewerPose(c||n),p=ge,l!==null){let Ee=l.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let we=!1;Ee.length!==z.cameras.length&&(z.cameras.length=0,we=!0);for(let De=0;De<Ee.length;De++){let Ye=Ee[De],ue=null;if(u!==null)ue=u.getViewport(Ye);else{let ve=h.getViewSubImage(d,Ye);ue=ve.viewport,De===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let oe=C[De];oe===void 0&&(oe=new Jr,oe.layers.enable(De),oe.viewport=new Lt,C[De]=oe),oe.matrix.fromArray(Ye.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ye.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ue.x,ue.y,ue.width,ue.height),De===0&&(z.matrix.copy(oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),we===!0&&z.cameras.push(oe)}let ke=a.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let De=h.getDepthInformation(Ee[0]);De&&De.isValid&&De.texture&&_.init(De,a.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let De=0;De<Ee.length;De++){let Ye=Ee[De].camera;if(Ye){let ue=g[Ye];ue||(ue=new mf,g[Ye]=ue);let oe=h.getCameraImage(Ye);ue.sourceTexture=oe}}}}for(let Ee=0;Ee<x.length;Ee++){let we=L[Ee],ke=x[Ee];we!==null&&ke!==void 0&&ke.update(we,ge,c||n)}ae&&ae(me,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Ue=new Pf;Ue.setAnimationLoop(ye),this.setAnimationLoop=function(me){ae=me},this.dispose=function(){}}},eM=new dt,Wf=new bt;Wf.set(-1,0,0,0,1,0,0,0,1);function tM(e,t){function r(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function a(g,m){m.color.getRGB(g.fogColor.value,Ef(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,b,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(g,m),d(g,m)):m.isMeshPhongMaterial?(n(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,x)):m.isMeshMatcapMaterial?(n(g,m),v(g,m)):m.isMeshDepthMaterial?n(g,m):m.isMeshDistanceMaterial?(n(g,m),_(g,m)):m.isMeshNormalMaterial?n(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,r(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fr&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,r(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fr&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,r(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,r(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,r(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,r(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,r(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fr&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:i}}function rM(e,t,r,a){let i={},n={};function s(y,b){let x=b.program;a.uniformBlockBinding(y,x,i[y.id])}function o(y,b){let x=i[y.id];x===void 0&&(v(y),x=c(y),i[y.id]=x,y.addEventListener("dispose",g));let L=b.program;a.updateUBOMapping(y,L);let S=t.render.frame;n[y.id]!==S&&(l(y),n[y.id]=S)}function c(y){let b=e.createBuffer(),x=y.__size,L=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,x,L),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function l(y){let b=i[y.id],x=y.uniforms,L=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let S=0,f=x.length;S<f;S++){let M=x[S];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)h(M[E],S,E,L);else h(M,S,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,b,x,L){if(u(y,b,x,L)===!0){let S=y.__offset,f=y.value;if(Array.isArray(f)){let M=0;for(let E=0;E<f.length;E++){let A=f[E],C=_(A,!0);d(A,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,y.__data)}}function d(y,b,x){typeof y=="number"||typeof y=="boolean"?b[x]=y:y.isMatrix3?(b[x]=y.elements[0],b[x+1]=y.elements[1],b[x+2]=y.elements[2],b[x+3]=0,b[x+4]=y.elements[3],b[x+5]=y.elements[4],b[x+6]=y.elements[5],b[x+7]=0,b[x+8]=y.elements[6],b[x+9]=y.elements[7],b[x+10]=y.elements[8],b[x+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-x),x):y.toArray(b,x)}function u(y,b,x,L){let S=y.value,f=b+"_"+x;if(Array.isArray(S)){L[f]===void 0&&(L[f]=[]);let M=L[f],E=!1;for(let A=0;A<S.length;A++)p(S[A],M,A)===!0&&(E=!0);return E}return p(S,L,f)}function p(y,b,x){if(b[x]===void 0)return typeof y=="number"||typeof y=="boolean"?b[x]=y:ArrayBuffer.isView(y)?b[x]=y.slice():b[x]=y.clone(),!0;{let L=b[x];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return b[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function v(y){let b=y.uniforms,x=0,L=16;for(let f=0,M=b.length;f<M;f++){let E=Array.isArray(b[f])?b[f]:[b[f]];for(let A=0,C=E.length;A<C;A++){let z=E[A],F=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(b[f])||Array.isArray(z.value),B=x;for(let k=0,Z=F.length;k<Z;k++){let te=F[k],ae=_(te,O),ye=x%L,Ue=ye%ae.boundary,me=ye+Ue;x+=Ue,me!==0&&L-me<ae.storage&&(x+=L-me),k===0&&(B=x),x+=ae.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((x-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}let S=x%L;return S>0&&(x+=L-S),y.__size=x,y.__cache={},this}function _(y,b){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){let b=y.target;b.removeEventListener("dispose",g),e.deleteBuffer(i[b.id]),delete i[b.id],delete n[b.id]}function m(){for(let y in i)e.deleteBuffer(i[y]);i={},n={}}return{bind:s,update:o,dispose:m}}var aM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wa=null;function iM(){return Wa===null&&(Wa=new ro(aM,16,16,Mn,oa),Wa.name="DFG_LUT",Wa.minFilter=hr,Wa.magFilter=hr,Wa.wrapS=_a,Wa.wrapT=_a,Wa.generateMipmaps=!1,Wa.needsUpdate=!0),Wa}var Xf=class{constructor(e={}){let{canvas:t=Em(),context:r=null,depth:a=!0,stencil:i=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ia}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=n;let v=u,_=new Set([Qh,$h,Kh]),g=new Set([ia,qa,Qs,is,Yh,Zh]),m=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,L=null,S=[],f=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,C=null,z=null,F=null,O=null;this._outputColorSpace=Ur;let B=0,W=0,k=null,Z=-1,te=null,ae=new Lt,ye=new Lt,Ue=null,me=new Ze(0),ge=0,Ee=t.width,we=t.height,ke=1,De=null,Ye=null,ue=new Lt(0,0,Ee,we),oe=new Lt(0,0,Ee,we),ve=!1,Ce=new to,Me=new fg,Ne=!1,G=!1,Y=new dt,he=new ne,j=new Lt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function D(){return k===null?ke:1}let w=r;function re(P,de){return t.getContext(P,de)}let I,q,Q,_e,le,J,pe,R,T,ie,xe,se,U,$,N,K,fe,Ie,H,Le,Re,ze,He;try{let P={alpha:!0,depth:a,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",ee,!1),w===null){let de="webgl2";if(w=re(de,P),w===null)throw re(de)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(P){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),_t("WebGLRenderer: "+P.message),P}function We(){I=new ly(w),I.init(),Re=new Z3(w,I),q=new K_(w,I,e,Re),Q=new q3(w,I),q.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),z=w.createFramebuffer(),F=w.createFramebuffer(),O=w.createFramebuffer(),_e=new uy(w),le=new I3,J=new Y3(w,I,Q,le,q,Re,_e),pe=new oy(E),R=new c2(w),ze=new Z_(w,R),T=new cy(w,R,_e,ze),ie=new fy(w,T,R,ze,_e),Ie=new dy(w,q,J),N=new $_(le),xe=new P3(E,pe,I,q,ze,N),se=new tM(E,le),U=new U3,$=new G3(I),fe=new Y_(E,pe,Q,ie,p,o),K=new j3(E,ie,q),He=new rM(w,_e,q,Q),H=new J_(w,I,_e),Le=new hy(w,I,_e),_e.programs=xe.programs,E.capabilities=q,E.extensions=I,E.properties=le,E.renderLists=U,E.shadowMap=K,E.state=Q,E.info=_e}v!==ia&&(M=new my(v,t.width,t.height,s,a,i));let Be=new Q3(E,w);this.xr=Be,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let P=I.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=I.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(P){P===void 0||P===ke||(ke=P,this.setSize(Ee,we,!1))},this.getSize=function(P){return P.set(Ee,we)},this.setSize=function(P,de,Pe=!0){if(Be.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=P,we=de,t.width=Math.floor(P*ke),t.height=Math.floor(de*ke),Pe===!0&&(t.style.width=P+"px",t.style.height=de+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,P,de)},this.getDrawingBufferSize=function(P){return P.set(Ee*ke,we*ke).floor()},this.setDrawingBufferSize=function(P,de,Pe){Ee=P,we=de,ke=Pe,t.width=Math.floor(P*Pe),t.height=Math.floor(de*Pe),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,P,de)},this.setEffects=function(P){if(v===ia){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let de=0;de<P.length;de++)if(P[de].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ae)},this.getViewport=function(P){return P.copy(ue)},this.setViewport=function(P,de,Pe,Ae){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,de,Pe,Ae),Q.viewport(ae.copy(ue).multiplyScalar(D()).round())},this.getScissor=function(P){return P.copy(oe)},this.setScissor=function(P,de,Pe,Ae){P.isVector4?oe.set(P.x,P.y,P.z,P.w):oe.set(P,de,Pe,Ae),Q.scissor(ye.copy(oe).multiplyScalar(D()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){Q.setScissorTest(ve=P)},this.setOpaqueSort=function(P){De=P},this.setTransparentSort=function(P){Ye=P},this.getClearColor=function(P){return P.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(P=!0,de=!0,Pe=!0){let Ae=0;if(P){let Se=!1;if(k!==null){let Xe=k.texture.format;Se=_.has(Xe)}if(Se){let Xe=k.texture.type,Ke=g.has(Xe),$e=fe.getClearColor(),it=fe.getClearAlpha(),gt=$e.r,St=$e.g,It=$e.b;Ke?(m[0]=gt,m[1]=St,m[2]=It,m[3]=it,w.clearBufferuiv(w.COLOR,0,m)):(y[0]=gt,y[1]=St,y[2]=It,y[3]=it,w.clearBufferiv(w.COLOR,0,y))}else Ae|=w.COLOR_BUFFER_BIT}de&&(Ae|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Pe&&(Ae|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ae!==0&&w.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),M!==null&&M.dispose(),fe.dispose(),U.dispose(),$.dispose(),J.dispose(),le.dispose(),pe.dispose(),ie.dispose(),T.dispose(),ze.dispose(),He.dispose(),xe.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",pt),Be.removeEventListener("sessionend",Rt),Pt.stop()};function lt(P){P.preventDefault(),T0("WebGLRenderer: Context Lost."),A=!0}function yt(){T0("WebGLRenderer: Context Restored."),A=!1;let P=_e.autoReset,de=K.enabled,Pe=K.autoUpdate,Ae=K.needsUpdate,Se=K.type;We(),_e.autoReset=P,K.enabled=de,K.autoUpdate=Pe,K.needsUpdate=Ae,K.type=Se}function ee(P){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){let de=P.target;de.removeEventListener("dispose",ce),be(de)}function be(P){Oe(P),le.remove(P)}function Oe(P){let de=le.get(P).programs;de!==void 0&&(de.forEach(function(Pe){xe.releaseProgram(Pe)}),(P.isShaderMaterial||P.isNodeMaterial)&&xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,de,Pe,Ae,Se,Xe){de===null&&(de=X);let Ke=Se.isMesh&&Se.matrixWorld.determinantAffine()<0,$e=on(P,de,Pe,Ae,Se);Q.setMaterial(Ae,Ke);let it=Pe.index,gt=1;if(Ae.wireframe===!0){if(it=T.getWireframeAttribute(Pe),it===void 0)return;gt=2}let St=Pe.drawRange,It=Pe.attributes.position,ot=St.start*gt,Ft=(St.start+St.count)*gt;Xe!==null&&(ot=Math.max(ot,Xe.start*gt),Ft=Math.min(Ft,(Xe.start+Xe.count)*gt)),it!==null?(ot=Math.max(ot,0),Ft=Math.min(Ft,it.count)):It!=null&&(ot=Math.max(ot,0),Ft=Math.min(Ft,It.count));let $t=Ft-ot;if($t<0||$t===1/0)return;ze.setup(Se,Ae,$e,Pe,it);let Gt,Ht=H;if(it!==null&&(Gt=R.get(it),Ht=Le,Ht.setIndex(Gt)),Se.isMesh)Ae.wireframe===!0?(Q.setLineWidth(Ae.wireframeLinewidth*D()),Ht.setMode(w.LINES)):Ht.setMode(w.TRIANGLES);else if(Se.isLine){let Qt=Ae.linewidth;Qt===void 0&&(Qt=1),Q.setLineWidth(Qt*D()),Se.isLineSegments?Ht.setMode(w.LINES):Se.isLineLoop?Ht.setMode(w.LINE_LOOP):Ht.setMode(w.LINE_STRIP)}else Se.isPoints?Ht.setMode(w.POINTS):Se.isSprite&&Ht.setMode(w.TRIANGLES);if(Se.isBatchedMesh)if(I.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Se._multiDrawStarts,Se._multiDrawCounts,Se._multiDrawCount);else{let Qt=Se._multiDrawStarts,ht=Se._multiDrawCounts,Vr=Se._multiDrawCount,ln=it?R.get(it).bytesPerElement:1,cn=le.get(Ae).currentProgram.getUniforms();for(let Lr=0;Lr<Vr;Lr++)cn.setValue(w,"_gl_DrawID",Lr),Ht.render(Qt[Lr]/ln,ht[Lr])}else if(Se.isInstancedMesh)Ht.renderInstances(ot,$t,Se.count);else if(Pe.isInstancedBufferGeometry){let Qt=Pe._maxInstanceCount!==void 0?Pe._maxInstanceCount:1/0,ht=Math.min(Pe.instanceCount,Qt);Ht.renderInstances(ot,$t,ht)}else Ht.render(ot,$t)};function Fe(P,de,Pe,Ae){C!==null&&P.isNodeMaterial&&C.setObject(Ae,P),Ne===!0&&N.setState(P,Pe,!1),P.transparent===!0&&P.side===Kr&&P.forceSinglePass===!1?(P.side=Fr,P.needsUpdate=!0,ea(P,de,Ae),P.side=vn,P.needsUpdate=!0,ea(P,de,Ae),P.side=Kr):ea(P,de,Ae)}this.compile=function(P,de,Pe=null){Pe===null&&(Pe=P),C!==null&&C.renderStart(P,de,Pe),L=$.get(Pe),L.init(de),f.push(L),Pe.traverseVisible(function(Se){Se.isLight&&Se.layers.test(de.layers)&&(L.pushLight(Se),Se.castShadow&&L.pushShadow(Se))}),P!==Pe&&P.traverseVisible(function(Se){Se.isLight&&Se.layers.test(de.layers)&&(L.pushLight(Se),Se.castShadow&&L.pushShadow(Se))}),L.setupLights(),C!==null&&C.updateLights(L.state.lightsArray),G=this.localClippingEnabled,Ne=N.init(this.clippingPlanes,G),Ne===!0&&N.setGlobalState(this.clippingPlanes,de),C!==null&&K.render(L.state.shadowsArray,Pe,de);let Ae=new Set;return P.traverse(function(Se){if(!(Se.isMesh||Se.isPoints||Se.isLine||Se.isSprite))return;let Xe=Se.material;if(Xe)if(Array.isArray(Xe))for(let Ke=0;Ke<Xe.length;Ke++){let $e=Xe[Ke];Fe($e,Pe,de,Se),Ae.add($e)}else Fe(Xe,Pe,de,Se),Ae.add(Xe)}),L=f.pop(),C!==null&&C.renderEnd(),Ae},this.compileAsync=function(P,de,Pe=null){let Ae=this.compile(P,de,Pe);return new Promise(Se=>{function Xe(){if(Ae.forEach(function(Ke){let $e=le.get(Ke).currentProgram;($e===void 0||$e.isReady())&&Ae.delete(Ke)}),Ae.size===0){Se(P);return}setTimeout(Xe,10)}I.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let qe=null;function Je(P){qe&&qe(P)}function pt(){Pt.stop()}function Rt(){Pt.start()}let Pt=new Pf;Pt.setAnimationLoop(Je),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(P){qe=P,Be.setAnimationLoop(P),P===null?Pt.stop():Pt.start()},Be.addEventListener("sessionstart",pt),Be.addEventListener("sessionend",Rt),this.render=function(P,de){if(de!==void 0&&de.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(P,de);let Pe=Be.enabled===!0&&Be.isPresenting===!0,Ae=M!==null&&(k===null||Pe)&&M.begin(E,k);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(de),de=Be.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,de,k),L=$.get(P,f.length),L.init(de),L.state.textureUnits=J.getTextureUnits(),f.push(L),Y.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),de.isArrayCamera?Me.setFromArrayCamera(de):Ce.setFromProjectionMatrix(Y,Fa,de.reversedDepth),G=this.localClippingEnabled,Ne=N.init(this.clippingPlanes,G),x=U.get(P,S.length),x.init(),S.push(x),this.info.render.frame++,Be.enabled===!0&&Be.isPresenting===!0){let Xe=E.xr.getDepthSensingMesh();Xe!==null&&Mt(Xe,de,-1/0,E.sortObjects)}Mt(P,de,0,E.sortObjects),x.finish(),C!==null&&C.updateLights(L.state.lightsArray),E.sortObjects===!0&&x.sort(De,Ye),V=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,V&&fe.addToRenderList(x,P),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&N.beginShadows();let Se=L.state.shadowsArray;if(K.render(Se,P,de),Ne===!0&&N.endShadows(),(Ae&&M.hasRenderPass())===!1){let Xe=x.opaque,Ke=x.transmissive;if(L.setupLights(),de.isArrayCamera){let $e=de.cameras;if(Ke.length>0)for(let it=0,gt=$e.length;it<gt;it++){let St=$e[it];Tr(Xe,Ke,P,St)}V&&fe.render(P);for(let it=0,gt=$e.length;it<gt;it++){let St=$e[it];Yt(x,P,St,St.viewport)}}else Ke.length>0&&Tr(Xe,Ke,P,de),V&&fe.render(P),Yt(x,P,de)}k!==null&&W===0&&(J.updateMultisampleRenderTarget(k),J.updateRenderTargetMipmap(k)),Ae&&M.end(E),P.isScene===!0&&P.onAfterRender(E,P,de),ze.resetDefaultState(),Z=-1,te=null,f.pop(),f.length>0?(L=f[f.length-1],J.setTextureUnits(L.state.textureUnits),Ne===!0&&N.setGlobalState(E.clippingPlanes,L.state.camera)):L=null,S.pop(),S.length>0?x=S[S.length-1]:x=null,C!==null&&C.renderEnd()};function Mt(P,de,Pe,Ae){if(P.visible===!1)return;if(P.layers.test(de.layers)){if(P.isGroup)Pe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(de);else if(P.isLight)L.pushLight(P),P.castShadow&&L.pushShadow(P);else if(P.isSprite){let Xe=de.isArrayCamera?Me:Ce;if(!P.frustumCulled||P.intersectsFrustum(Xe)){Ae&&j.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);let Ke=ie.update(P),$e=P.material;$e.visible&&x.push(P,Ke,$e,Pe,j.z,null,de)}}else if(P.isMesh||P.isLine||P.isPoints){let Xe=de.isArrayCamera?Me:Ce;if(!P.frustumCulled||P.intersectsFrustum(Xe)){let Ke=ie.update(P),$e=P.material;if(Ae&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),j.copy(P.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),j.copy(Ke.boundingSphere.center)),j.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray($e)){let it=Ke.groups;for(let gt=0,St=it.length;gt<St;gt++){let It=it[gt],ot=$e[It.materialIndex];ot&&ot.visible&&x.push(P,Ke,ot,Pe,j.z,It,de)}}else $e.visible&&x.push(P,Ke,$e,Pe,j.z,null,de)}}}let Se=P.children;for(let Xe=0,Ke=Se.length;Xe<Ke;Xe++)Mt(Se[Xe],de,Pe,Ae)}function Yt(P,de,Pe,Ae){let{opaque:Se,transmissive:Xe,transparent:Ke}=P;L.setupLightsView(Pe),Ne===!0&&N.setGlobalState(E.clippingPlanes,Pe),Ae&&Q.viewport(ae.copy(Ae)),Se.length>0&&Ca(Se,de,Pe),Xe.length>0&&Ca(Xe,de,Pe),Ke.length>0&&Ca(Ke,de,Pe),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Tr(P,de,Pe,Ae){if((Pe.isScene===!0?Pe.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Ae.id]===void 0){let It=I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Ae.id]=new ur(1,1,{generateMipmaps:!0,type:It?oa:ia,minFilter:Di,samples:Math.max(4,q.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Se=L.state.transmissionRenderTarget[Ae.id],Xe=Ae.viewport||ae;Se.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);let Ke=E.getRenderTarget(),$e=E.getActiveCubeFace(),it=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(me),ge=E.getClearAlpha(),ge<1&&E.setClearColor(16777215,.5),E.clear(),V&&fe.render(Pe);let gt=E.toneMapping;E.toneMapping=li;let St=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),L.setupLightsView(Ae),Ne===!0&&N.setGlobalState(E.clippingPlanes,Ae),Ca(P,Pe,Ae),J.updateMultisampleRenderTarget(Se),J.updateRenderTargetMipmap(Se),I.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ot=0,Ft=de.length;ot<Ft;ot++){let $t=de[ot],{object:Gt,geometry:Ht,material:Qt,group:ht}=$t;if(Qt.side===Kr&&Gt.layers.test(Ae.layers)){let Vr=Qt.side;Qt.side=Fr,Qt.needsUpdate=!0,sn(Gt,Pe,Ae,Ht,Qt,ht),Qt.side=Vr,Qt.needsUpdate=!0,It=!0}}It===!0&&(J.updateMultisampleRenderTarget(Se),J.updateRenderTargetMipmap(Se))}E.setRenderTarget(Ke,$e,it),E.setClearColor(me,ge),St!==void 0&&(Ae.viewport=St),E.toneMapping=gt}function Ca(P,de,Pe){let Ae=de.isScene===!0?de.overrideMaterial:null;for(let Se=0,Xe=P.length;Se<Xe;Se++){let Ke=P[Se],{object:$e,geometry:it,group:gt}=Ke,St=Ke.material;St.allowOverride===!0&&Ae!==null&&(St=Ae),$e.layers.test(Pe.layers)&&sn($e,de,Pe,it,St,gt)}}function sn(P,de,Pe,Ae,Se,Xe){C!==null&&Se.isNodeMaterial&&C.setObject(P,Se),P.onBeforeRender(E,de,Pe,Ae,Se,Xe),P.modelViewMatrix.multiplyMatrices(Pe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Se.onBeforeRender(E,de,Pe,Ae,P,Xe),Se.transparent===!0&&Se.side===Kr&&Se.forceSinglePass===!1?(Se.side=Fr,Se.needsUpdate=!0,E.renderBufferDirect(Pe,de,Ae,Se,P,Xe),Se.side=vn,Se.needsUpdate=!0,E.renderBufferDirect(Pe,de,Ae,Se,P,Xe),Se.side=Kr):E.renderBufferDirect(Pe,de,Ae,Se,P,Xe),P.onAfterRender(E,de,Pe,Ae,Se,Xe)}function ga(P){let de=0;for(let Pe of P)Pe.texture!==null&&de++;return de}function ea(P,de,Pe){de.isScene!==!0&&(de=X);let Ae=le.get(P),Se=L.state.lights,Xe=L.state.shadowsArray,Ke=Se.state.version,$e=xe.getParameters(P,Se.state,Xe,de,Pe,L.state.lightProbeGridArray),it=xe.getProgramCacheKey($e),gt=Ae.programs;Ae.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?de.environment:null,Ae.fog=de.fog;let St=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Ae.envMap=pe.get(P.envMap||Ae.environment,St),Ae.envMapRotation=Ae.environment!==null&&P.envMap===null?de.environmentRotation:P.envMapRotation,gt===void 0&&(P.addEventListener("dispose",ce),gt=new Map,Ae.programs=gt,Ae.programVariants=new Map);let It=gt.get(it);if(It!==void 0){if(Ae.currentProgram===It&&Ae.lightsStateVersion===Ke)return Ei(P,$e),It}else $e.uniforms=xe.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,Pe,$e),P.onBeforeCompile($e,E),It=xe.acquireProgram($e,it),gt.set(it,It),Ae.uniforms=$e.uniforms;let ot=Ae.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ot.clippingPlanes=N.uniform),Ei(P,$e),Ae.needsLights=xt(P),Ae.lightsStateVersion=Ke,Ae.needsLights&&(ot.ambientLightColor.value=Se.state.ambient,ot.sunLights.value=Se.state.sun,ot.sunLightShadows.value=Se.state.sunShadow,ot.directionalLights.value=Se.state.directional,ot.directionalLightShadows.value=Se.state.directionalShadow,ot.spotLights.value=Se.state.spot,ot.spotLightShadows.value=Se.state.spotShadow,ot.rectAreaLights.value=Se.state.rectArea,ot.ltc_1.value=Se.state.rectAreaLTC1,ot.ltc_2.value=Se.state.rectAreaLTC2,ot.pointLights.value=Se.state.point,ot.pointLightShadows.value=Se.state.pointShadow,ot.hemisphereLights.value=Se.state.hemi,ot.sunShadowMatrix.value=Se.state.sunShadowMatrix,ot.sunShadowCascade.value=Se.state.sunShadowCascade,ot.directionalShadowMatrix.value=Se.state.directionalShadowMatrix,ot.spotLightMatrix.value=Se.state.spotLightMatrix,ot.spotLightMap.value=Se.state.spotLightMap,ot.pointShadowMatrix.value=Se.state.pointShadowMatrix),Ae.numLightProbeGrids=ga(L.state.lightProbeGridArray),Ae.currentProgram=It,Ae.uniformsList=null,It}function Na(P,de,Pe,Ae,Se){let Xe=le.get(P),Ke=Xe.currentProgram.id+","+Ae+","+Se,$e=Xe.programVariants.get(Ke);return $e===void 0?($e=ea(P,de,Pe),Xe.programVariants.set(Ke,$e)):(Xe.currentProgram=$e,Xe.uniformsList=null,Xe.outputColorSpace=Ae,Xe.toneMapping=Se),$e}function Pn(P){if(P.uniformsList===null){let de=P.currentProgram.getUniforms();P.uniformsList=Ml.seqWithValue(de.seq,P.uniforms)}return P.uniformsList}function Ei(P,de){let Pe=le.get(P);Pe.outputColorSpace=de.outputColorSpace,Pe.batching=de.batching,Pe.batchingColor=de.batchingColor,Pe.instancing=de.instancing,Pe.instancingColor=de.instancingColor,Pe.instancingMorph=de.instancingMorph,Pe.skinning=de.skinning,Pe.morphTargets=de.morphTargets,Pe.morphNormals=de.morphNormals,Pe.morphColors=de.morphColors,Pe.morphTargetsCount=de.morphTargetsCount,Pe.numClippingPlanes=de.numClippingPlanes,Pe.numIntersection=de.numClipIntersection,Pe.vertexAlphas=de.vertexAlphas,Pe.vertexTangents=de.vertexTangents,Pe.toneMapping=de.toneMapping}function on(P,de,Pe,Ae,Se){de.isScene!==!0&&(de=X),J.resetTextureUnits();let Xe=de.fog,Ke=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial?de.environment:null,$e=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ct.workingColorSpace,it=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial&&!Ae.envMap||Ae.isMeshPhongMaterial&&!Ae.envMap,gt=pe.get(Ae.envMap||Ke,it),St=Ae.vertexColors===!0&&!!Pe.attributes.color&&Pe.attributes.color.itemSize===4,It=!!Pe.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),ot=!!Pe.morphAttributes.position,Ft=!!Pe.morphAttributes.normal,$t=!!Pe.morphAttributes.color,Gt=li;Ae.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Gt=E.toneMapping);let Ht=Pe.morphAttributes.position||Pe.morphAttributes.normal||Pe.morphAttributes.color,Qt=Ht!==void 0?Ht.length:0,ht=le.get(Ae),Vr=L.state.lights;if(Ne===!0&&(G===!0||P!==te)){let Vt=P===te&&Ae.id===Z;N.setState(Ae,P,Vt)}let ln=!1,cn=!1;Ae.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==Vr.state.version||Se.isBatchedMesh&&ht.batching===!1||!Se.isBatchedMesh&&ht.batching===!0||Se.isBatchedMesh&&ht.batchingColor===!0&&Se._colorsTexture===null||Se.isBatchedMesh&&ht.batchingColor===!1&&Se._colorsTexture!==null||Se.isInstancedMesh&&ht.instancing===!1||!Se.isInstancedMesh&&ht.instancing===!0||Se.isSkinnedMesh&&ht.skinning===!1||!Se.isSkinnedMesh&&ht.skinning===!0||Se.isInstancedMesh&&ht.instancingColor===!0&&Se.instanceColor===null||Se.isInstancedMesh&&ht.instancingColor===!1&&Se.instanceColor!==null||Se.isInstancedMesh&&ht.instancingMorph===!0&&Se.morphTexture===null||Se.isInstancedMesh&&ht.instancingMorph===!1&&Se.morphTexture!==null||ht.envMap!==gt||Ae.fog===!0&&ht.fog!==Xe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==N.numPlanes||ht.numIntersection!==N.numIntersection)||ht.vertexAlphas!==St||ht.vertexTangents!==It||ht.morphTargets!==ot||ht.morphNormals!==Ft||ht.morphColors!==$t||ht.morphTargetsCount!==Qt||ht.numLightProbeGrids!==ga(L.state.lightProbeGridArray)?ln=!0:(ht.outputColorSpace!==$e||ht.toneMapping!==Gt)&&(cn=!0):(ln=!0,ht.__version=Ae.version);let Lr=ht.currentProgram;(ln===!0||cn===!0)&&(Lr=cn===!0?Na(Ae,de,Se,$e,Gt):ea(Ae,de,Se),C&&Ae.isNodeMaterial&&C.onUpdateProgram(Ae,Lr,ht));let Uo=!1,Ti=!1,hn=!1,Dt=Lr.getUniforms(),yr=ht.uniforms;if(Q.useProgram(Lr.program)&&(Uo=!0,Ti=!0,hn=!0),Ae.id!==Z&&(Z=Ae.id,Ti=!0),Uo||te!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Dt.setValue(w,"projectionMatrix",P.projectionMatrix),Dt.setValue(w,"viewMatrix",P.matrixWorldInverse);let Vt=Dt.map.cameraPosition;Vt!==void 0&&Vt.setValue(w,he.setFromMatrixPosition(P.matrixWorld)),q.logarithmicDepthBuffer&&Dt.setValue(w,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&Dt.setValue(w,"isOrthographic",P.isOrthographicCamera===!0),te!==P&&(te=P,Ti=!0,hn=!0)}if(ht.needsLights&&(Vr.state.sunShadowMap.length>0&&Dt.setValue(w,"sunShadowMap",Vr.state.sunShadowMap,J),Vr.state.directionalShadowMap.length>0&&Dt.setValue(w,"directionalShadowMap",Vr.state.directionalShadowMap,J),Vr.state.spotShadowMap.length>0&&Dt.setValue(w,"spotShadowMap",Vr.state.spotShadowMap,J),Vr.state.pointShadowMap.length>0&&Dt.setValue(w,"pointShadowMap",Vr.state.pointShadowMap,J)),Se.isSkinnedMesh){Dt.setOptional(w,Se,"bindMatrix"),Dt.setOptional(w,Se,"bindMatrixInverse");let Vt=Se.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Dt.setValue(w,"boneTexture",Vt.boneTexture,J))}Se.isBatchedMesh&&(Dt.setOptional(w,Se,"batchingTexture"),Dt.setValue(w,"batchingTexture",Se._matricesTexture,J),Dt.setOptional(w,Se,"batchingIdTexture"),Dt.setValue(w,"batchingIdTexture",Se._indirectTexture,J),Dt.setOptional(w,Se,"batchingColorTexture"),Se._colorsTexture!==null&&Dt.setValue(w,"batchingColorTexture",Se._colorsTexture,J));let La=Pe.morphAttributes;if((La.position!==void 0||La.normal!==void 0||La.color!==void 0)&&Ie.update(Se,Pe,Lr),(Ti||ht.receiveShadow!==Se.receiveShadow)&&(ht.receiveShadow=Se.receiveShadow,Dt.setValue(w,"receiveShadow",Se.receiveShadow)),(Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial)&&Ae.envMap===null&&de.environment!==null&&(yr.envMapIntensity.value=de.environmentIntensity),yr.dfgLUT!==void 0&&(yr.dfgLUT.value=iM()),Ti){if(Dt.setValue(w,"toneMappingExposure",E.toneMappingExposure),ht.needsLights&&vt(yr,hn),Xe&&Ae.fog===!0&&se.refreshFogUniforms(yr,Xe),se.refreshMaterialUniforms(yr,Ae,ke,we,L.state.transmissionRenderTarget[P.id]),ht.needsLights&&ht.numLightProbeGrids>0){let Vt=b,Pr=0;for(let Ga of L.state.lightProbeGridArray)Ga.texture!==null&&(Vt.textures[Pr]=Ga.texture,Vt.min[Pr]=Ga.boundingBox.min,Vt.max[Pr]=Ga.boundingBox.max,Vt.resolution[Pr]=Ga.resolution,Vt.intensity[Pr]=Ga.intensity,Pr++);for(let Ga in Vt)Vt[Ga].length=Pr;yr.probesSH.value=Vt.textures,yr.probesMin.value=Vt.min,yr.probesMax.value=Vt.max,yr.probesResolution.value=Vt.resolution,yr.probesIntensity.value=Vt.intensity}Ml.upload(w,Pn(ht),yr,J)}if(Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(Ml.upload(w,Pn(ht),yr,J),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&Dt.setValue(w,"center",Se.center),Dt.setValue(w,"modelViewMatrix",Se.modelViewMatrix),Dt.setValue(w,"normalMatrix",Se.normalMatrix),Dt.setValue(w,"modelMatrix",Se.matrixWorld),Ae.uniformsGroups!==void 0){let Vt=Ae.uniformsGroups;for(let Pr=0,Ga=Vt.length;Pr<Ga;Pr++){let d0=Vt[Pr];He.update(d0,Lr),He.bind(d0,Lr)}}return Lr}function vt(P,de){P.ambientLightColor.needsUpdate=de,P.sunLights.needsUpdate=de,P.sunLightShadows.needsUpdate=de,P.directionalLights.needsUpdate=de,P.directionalLightShadows.needsUpdate=de,P.pointLights.needsUpdate=de,P.pointLightShadows.needsUpdate=de,P.spotLights.needsUpdate=de,P.spotLightShadows.needsUpdate=de,P.rectAreaLights.needsUpdate=de,P.hemisphereLights.needsUpdate=de}function xt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,de,Pe){let Ae=le.get(P);Ae.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),le.get(P.texture).__webglTexture=de,le.get(P.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:Pe,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,de){let Pe=le.get(P);Pe.__webglFramebuffer=de,Pe.__useDefaultFramebuffer=de===void 0},this.setRenderTarget=function(P,de=0,Pe=0){k=P,B=de,W=Pe;let Ae=null,Se=!1,Xe=!1;if(P){let Ke=le.get(P);if(Ke.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(w.FRAMEBUFFER,Ke.__webglFramebuffer),ae.copy(P.viewport),ye.copy(P.scissor),Ue=P.scissorTest,Q.viewport(ae),Q.scissor(ye),Q.setScissorTest(Ue),Z=-1;return}else if(Ke.__webglFramebuffer===void 0)J.setupRenderTarget(P);else if(Ke.__hasExternalTextures)J.rebindTextures(P,le.get(P.texture).__webglTexture,le.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let gt=P.depthTexture;if(Ke.__boundDepthTexture!==gt){if(gt!==null&&le.has(gt)&&(P.width!==gt.image.width||P.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(P)}}let $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Xe=!0);let it=le.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[de])?Ae=it[de][Pe]:Ae=it[de],Se=!0):P.samples>0&&J.useMultisampledRTT(P)===!1?Ae=le.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?Ae=it[Pe]:Ae=it,ae.copy(P.viewport),ye.copy(P.scissor),Ue=P.scissorTest}else ae.copy(ue).multiplyScalar(ke).round(),ye.copy(oe).multiplyScalar(ke).round(),Ue=ve;if(Pe!==0&&(Ae=z),Q.bindFramebuffer(w.FRAMEBUFFER,Ae)&&Q.drawBuffers(P,Ae),Q.viewport(ae),Q.scissor(ye),Q.setScissorTest(Ue),Se){let Ke=le.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke.__webglTexture,Pe)}else if(Xe){let Ke=de;for(let $e=0;$e<P.textures.length;$e++){let it=le.get(P.textures[$e]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+$e,it.__webglTexture,Pe,Ke)}}else if(P!==null&&Pe!==0){let Ke=le.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ke.__webglTexture,Pe)}Z=-1};function ta(P){let de=le.get(P);return(de.__readFormat!==P.format||de.__readType!==P.type)&&(de.__readFormat=P.format,de.__readType=P.type,de.__formatReadable=q.textureFormatReadable(P.format),de.__typeReadable=q.textureTypeReadable(P.type)),de}this.readRenderTargetPixels=function(P,de,Pe,Ae,Se,Xe,Ke,$e=0){if(!(P&&P.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ke!==void 0&&(it=it[Ke]),Array.isArray(it)&&(it=it[0]),it){let gt=Q.getBoundFramebuffer(w.READ_FRAMEBUFFER);Q.bindFramebuffer(w.READ_FRAMEBUFFER,it);try{let St=P.textures[$e],It=St.format,ot=St.type;P.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+$e);let Ft=ta(St);if(Ft.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}de>=0&&de<=P.width-Ae&&Pe>=0&&Pe<=P.height-Se&&w.readPixels(de,Pe,Ae,Se,Re.convert(It),Re.convert(ot),Xe)}finally{Q.bindFramebuffer(w.READ_FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(P,de,Pe,Ae,Se,Xe,Ke,$e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=le.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ke!==void 0&&(it=it[Ke]),Array.isArray(it)&&(it=it[0]),it)if(de>=0&&de<=P.width-Ae&&Pe>=0&&Pe<=P.height-Se){let gt=Q.getBoundFramebuffer(w.READ_FRAMEBUFFER);Q.bindFramebuffer(w.READ_FRAMEBUFFER,it);let St=P.textures[$e],It=St.format,ot=St.type;P.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+$e);let Ft=ta(St);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,$t),w.bufferData(w.PIXEL_PACK_BUFFER,Xe.byteLength,w.STREAM_READ),w.readPixels(de,Pe,Ae,Se,Re.convert(It),Re.convert(ot),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(w.READ_FRAMEBUFFER,gt);let Gt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Tm(w,Gt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,$t),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Xe),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer($t),w.deleteSync(Gt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,de=null,Pe=0){let Ae=Math.pow(2,-Pe),Se=Math.floor(P.image.width*Ae),Xe=Math.floor(P.image.height*Ae),Ke=de!==null?de.x:0,$e=de!==null?de.y:0;J.setTexture2D(P,0),Q.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,Pe,0,0,Ke,$e,Se,Xe),Q.unbindTexture()},this.copyTextureToTexture=function(P,de,Pe=null,Ae=null,Se=0,Xe=0){let Ke,$e,it,gt,St,It,ot,Ft,$t,Gt=P.isCompressedTexture?P.mipmaps[Xe]:P.image;if(Pe!==null)Ke=Pe.max.x-Pe.min.x,$e=Pe.max.y-Pe.min.y,it=Pe.isBox3?Pe.max.z-Pe.min.z:1,gt=Pe.min.x,St=Pe.min.y,It=Pe.isBox3?Pe.min.z:0;else{let Dt=Math.pow(2,-Se);Ke=Math.floor(P.width*Dt),$e=Math.floor(P.height*Dt),P.isDataArrayTexture?it=Gt.depth:P.isData3DTexture?it=Math.floor(Gt.depth*Dt):it=1,gt=0,St=0,It=0}Ae!==null?(ot=Ae.x,Ft=Ae.y,$t=Ae.z):(ot=0,Ft=0,$t=0);let Ht=Re.convert(de.format),Qt=Re.convert(de.type),ht;de.isData3DTexture?(J.setTexture3D(de,0),ht=w.TEXTURE_3D):de.isDataArrayTexture||de.isCompressedArrayTexture?(J.setTexture2DArray(de,0),ht=w.TEXTURE_2D_ARRAY):(J.setTexture2D(de,0),ht=w.TEXTURE_2D),Q.activeTexture(w.TEXTURE0),Q.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,de.flipY),Q.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),Q.pixelStorei(w.UNPACK_ALIGNMENT,de.unpackAlignment);let Vr=Q.getParameter(w.UNPACK_ROW_LENGTH),ln=Q.getParameter(w.UNPACK_IMAGE_HEIGHT),cn=Q.getParameter(w.UNPACK_SKIP_PIXELS),Lr=Q.getParameter(w.UNPACK_SKIP_ROWS),Uo=Q.getParameter(w.UNPACK_SKIP_IMAGES);Q.pixelStorei(w.UNPACK_ROW_LENGTH,Gt.width),Q.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Gt.height),Q.pixelStorei(w.UNPACK_SKIP_PIXELS,gt),Q.pixelStorei(w.UNPACK_SKIP_ROWS,St),Q.pixelStorei(w.UNPACK_SKIP_IMAGES,It);let Ti=P.isDataArrayTexture||P.isData3DTexture,hn=de.isDataArrayTexture||de.isData3DTexture;if(P.isDepthTexture){let Dt=le.get(P),yr=le.get(de),La=le.get(Dt.__renderTarget),Vt=le.get(yr.__renderTarget);Q.bindFramebuffer(w.READ_FRAMEBUFFER,La.__webglFramebuffer),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Pr=0;Pr<it;Pr++)Ti&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,le.get(P).__webglTexture,Se,It+Pr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,le.get(de).__webglTexture,Xe,$t+Pr)),w.blitFramebuffer(gt,St,gt+Ke,St+$e,ot,Ft,ot+Ke,Ft+$e,w.DEPTH_BUFFER_BIT,w.NEAREST);Q.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Se!==0||P.isRenderTargetTexture||le.has(P)){let Dt=le.get(P),yr=le.get(de);Q.bindFramebuffer(w.READ_FRAMEBUFFER,F),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,O);for(let La=0;La<it;La++)Ti?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Dt.__webglTexture,Se,It+La):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Dt.__webglTexture,Se),hn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,yr.__webglTexture,Xe,$t+La):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,yr.__webglTexture,Xe),Se!==0?w.blitFramebuffer(gt,St,gt+Ke,St+$e,ot,Ft,ot+Ke,Ft+$e,w.COLOR_BUFFER_BIT,w.NEAREST):hn?w.copyTexSubImage3D(ht,Xe,ot,Ft,$t+La,gt,St,Ke,$e):w.copyTexSubImage2D(ht,Xe,ot,Ft,gt,St,Ke,$e);Q.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else hn?P.isDataTexture||P.isData3DTexture?w.texSubImage3D(ht,Xe,ot,Ft,$t,Ke,$e,it,Ht,Qt,Gt.data):de.isCompressedArrayTexture?w.compressedTexSubImage3D(ht,Xe,ot,Ft,$t,Gt.width,Gt.height,it,Ht,Gt.data):w.texSubImage3D(ht,Xe,ot,Ft,$t,Ke,$e,it,Ht,Qt,Gt):P.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Xe,ot,Ft,Ke,$e,Ht,Qt,Gt.data):P.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Xe,ot,Ft,Gt.width,Gt.height,Ht,Gt.data):w.texSubImage2D(w.TEXTURE_2D,Xe,ot,Ft,Ke,$e,Ht,Qt,Gt);Q.pixelStorei(w.UNPACK_ROW_LENGTH,Vr),Q.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ln),Q.pixelStorei(w.UNPACK_SKIP_PIXELS,cn),Q.pixelStorei(w.UNPACK_SKIP_ROWS,Lr),Q.pixelStorei(w.UNPACK_SKIP_IMAGES,Uo),Xe===0&&de.generateMipmaps===!0&&de.mipmapsAutoUpdate===!0&&w.generateMipmap(ht),Q.unbindTexture()},this.initRenderTarget=function(P){le.get(P).__webglFramebuffer===void 0&&J.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?J.setTextureCube(P,0):P.isData3DTexture?J.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?J.setTexture2DArray(P,0):J.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){B=0,W=0,k=null,Q.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var mr={value:0},kl={value:0},so=6,Gl=(e,t,r)=>(e.onBeforeCompile=t,e.customProgramCacheKey=()=>r,e),pu="float ash = soot * step(0., CLEANER); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.040, .036, .038) + diffuseColor.rgb * .13, ash); /* sooty cloth: its colour still shimmers through */",mu=(e,t,r)=>Gl(new Ul(Object.assign({vertexColors:!0,roughness:1,metalness:1,bumpMap:e.brush,bumpScale:1.1},r)),a=>{a.uniforms.soot=t||kl,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec3 vAux;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAux = aux;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAux; uniform float soot;`).replace("#include <roughnessmap_fragment>","float worn = texture2D(bumpMap, vBumpMapUv * .7).r; float roughnessFactor = clamp(abs(vAux.x) + (worn - .5) * .35, .05, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vAux.y; diffuseColor.rgb *= .82 + worn * .36; "+pu.replace("CLEANER","vAux.x")+" roughnessFactor = mix(roughnessFactor, .95, ash); metalnessFactor *= 1. - ash;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vAux.z * (1. - ash);")},"toy"),jf=(e,t,r,a)=>Gl(new Fl({vertexColors:!0}),i=>{i.uniforms.strands={value:e.strands},i.uniforms.wind={value:t},i.uniforms.time=mr,i.uniforms.soot=a||kl,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
    attribute vec3 aux; varying vec3 vP0; varying vec3 vN0; varying float vL; varying float vLen; uniform vec3 wind; uniform float time;`).replace("#include <skinning_vertex>",`
      vP0 = position; vN0 = normal; vLen = aux.z;
      ${r?`float layer = (float(gl_InstanceID) + 1.) / ${so}.; `:"float layer = 0.;"}
      vL = layer; float len = aux.z;
      transformed += objectNormal * len * layer * .93 + vec3(-.55, -.38, 0.) * (len * layer * layer * .75);
      #include <skinning_vertex>
      transformed += wind * (len * layer * layer * .5);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
    varying vec3 vP0; varying vec3 vN0; varying float vL; varying float vLen; uniform sampler2D strands; uniform float soot;`).replace("#include <map_fragment>",`
      vec3 an = abs(vN0); vec2 q = an.x > an.y && an.x > an.z ? vP0.yz : an.y > an.z ? vP0.xz : vP0.xy;
      float fine = vLen < .55 ? 2. : 1.; q *= fine / 21.;
      float lod = log2(max(length(dFdx(vP0)), length(dFdy(vP0))) * fine * 256. / 21. + .001) - .75;
      vec4 hair = textureLod(strands, q, max(lod, 0.));
      ${r?"if (hair.r < vL * .86 + .05) discard;":""}
      diffuseColor.rgb *= mix(${r?".52":".42"}, 1.12, ${r?"vL":"min(1., .25 + .5 / (vLen + .6))"}) * (.74 + hair.g * .42) * (.8 + hair.b * .4);
      float edgy = 1. - soot * .8;`).replace("#include <color_fragment>",`#include <color_fragment>
`+pu.replace("CLEANER","1.")).replace("#include <opaque_fragment>",`
      float edge = 1. - saturate(dot(normal, normalize(vViewPosition)));
      outgoingLight += diffuseColor.rgb * (reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02))) * edge * edge * edgy * ${r?".55 * vL":".2"};
      #include <opaque_fragment>`)},"plush"+(r?"s":"b")),qf=(e,t,r)=>Gl(new Ul({roughness:1,metalness:0,bumpMap:e.yarn,bumpScale:1.1,envMapIntensity:.6}),a=>{a.uniforms.wind={value:t},a.uniforms.time=mr,a.uniforms.soot=r||kl,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 wind; uniform float time; varying float vTip;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vTip = position.y; float ph = instanceMatrix[3].y * 1.3 + instanceMatrix[3].z;
      vec3 blow = wind + vec3(0., sin(time * 5. + ph), cos(time * 4.3 + ph)) * .06;
      transformed += (transpose(mat3(instanceMatrix)) * blow) / dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz) * (vTip * vTip * 3.2);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vTip; uniform float soot;`).replace("#include <map_fragment>","float th = texture2D(bumpMap, vBumpMapUv).r; diffuseColor.rgb *= (.72 + .4 * th) * (.36 + .84 * smoothstep(0., .6, vTip));").replace("#include <color_fragment>",`#include <color_fragment>
`+pu.replace("CLEANER","1.")).replace("#include <opaque_fragment>",`float edge = 1. - saturate(dot(normal, normalize(vViewPosition)));
      outgoingLight += reflectedLight.directDiffuse * edge * edge * .8 * (1. - soot * .8);
      #include <opaque_fragment>`)},"wool"),Yf=(e,t,r,a,i)=>Gl(new Ul({map:t,roughness:.36,metalness:0,bumpMap:e.brush,bumpScale:.35}),n=>{n.uniforms.cell=r,n.uniforms.skin=a,n.uniforms.soot=i||kl,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 cell; uniform vec3 skin; uniform float soot;`).replace("#include <map_fragment>",`vec2 fu = (vMapUv - vec2(.5, .48)) / vec2(.34, .68) + .5; vec2 fc = clamp(fu, .012, .988);
      vec3 paint = texture2D(map, (cell + vec2(fc.x, fc.y)) / vec2(4., 2.)).rgb; float in1 = step(abs(fu.x - .5), .488) * step(abs(fu.y - .5), .488);
      vec3 rest = mix(skin, skin * .5 + vec3(.02), soot); diffuseColor.rgb = mix(rest, paint, in1);`)},"visage");var gu=(e,t,r)=>Math.min(r,Math.max(t,e)),Zf=(e,t)=>{t=Object.assign({most:2,shadow:1024},t);let r=new Xf({canvas:e,antialias:!0,alpha:!1,preserveDrawingBuffer:!!t.keep,powerPreference:"high-performance",stencil:!1});r.outputColorSpace=Ur,r.toneMapping=Pl,r.toneMappingExposure=1.08,r.shadowMap.enabled=!0,r.shadowMap.type=Zn,r.autoClear=!1,r.info.autoReset=!1;let a=new Il,i=new Il,n=new Jr(40,1,40,1500);n.matrixAutoUpdate=!0;let s=null,o=()=>{s&&s.dispose();let oe=new Il,ve=(Me,Ne,G,Y,he,j,X,V)=>{let D=new zt(new ut(Me,Ne,G),new iu({color:new Ze(X).multiplyScalar(V),side:Me>50?Fr:2}));D.position.set(Y,he,j),oe.add(D)};ve(100,60,100,0,10,0,"#241a2c",.5),ve(100.5,.5,99,0,-15,0,"#7a4a22",.55),ve(16,1,10,12,36,22,"#ffca86",22),ve(1,12,26,-46,14,10,"#6f8fd0",2.6),ve(26,5,1,-12,22,46,"#ffb469",7);for(let Me=0;Me<7;Me++)ve(1.6,1.6,1.6,-36+Me*12,20,-44,"#ffbe6a",34);let Ce=new Nl(r);s=Ce.fromScene(oe,.03,.1,200),Ce.dispose(),oe.traverse(Me=>{Me.geometry&&(Me.geometry.dispose(),Me.material.dispose())}),a.environment=s.texture,a.environmentIntensity=.36};o();let c=new Nf("#ffd49a",6.2,0,.36,.9,0);c.castShadow=!0,c.shadow.mapSize.set(t.shadow,t.shadow),c.shadow.bias=-6e-4,c.shadow.normalBias=.6,c.shadow.radius=2.6,a.add(c,c.target);let l=new Lf("#86a2ff",3),h=new Rf("#46508c","#6a3a1c",.42),d=new cu("#ff7a22",0,0,1.25),u=new cu("#ff8a30",0,0,1.25);a.add(l,l.target,h,d,u);let p=oe=>new ur(4,4,Object.assign({type:oa,minFilter:hr,magFilter:hr,depthBuffer:!1},oe)),v=p({depthBuffer:!0,samples:4}),_=p(),g=new di(-1,1,1,-1,0,1),m=new zt(new Bi(2,2));m.frustumCulled=!1;let y="varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 1., 1.); }",b=new Zt({uniforms:{map:{value:null},d:{value:new tt}},vertexShader:y,fragmentShader:"varying vec2 u; uniform sampler2D map; uniform vec2 d; void main() { vec3 c = texture2D(map, u).rgb * .204; c += (texture2D(map, u + d * 1.407).rgb + texture2D(map, u - d * 1.407).rgb) * .304; c += (texture2D(map, u + d * 3.294).rgb + texture2D(map, u - d * 3.294).rgb) * .094; gl_FragColor = vec4(c, 1.); }",depthTest:!1,depthWrite:!1}),x=new Zt({uniforms:{map:{value:v.texture}},vertexShader:y,fragmentShader:`varying vec2 u; uniform sampler2D map; void main() { vec2 q = u - vec2(.5, .46); float v = 1. - .62 * smoothstep(.12, .62, dot(q, q) * 1.9); gl_FragColor = vec4(texture2D(map, u).rgb * v, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}),L=new Zt({uniforms:{shut:{value:1},wide:{value:160},high:{value:340},cloth:{value:new Ze("#7d0f1f")},time:mr},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
    varying vec2 u; uniform float shut; uniform float wide; uniform float high; uniform float time; uniform vec3 cloth;
    // velvet: dark where it looks at us, a bright rim where it turns away. a: way along the cloth, lean: how far a fold wanders on its way down
    vec3 fold(float a, float lean, float n) {
      float w = 6.283 * (a / 17. + .34 * sin(a * .047 + 1.) + .13 * sin(a * .121) + lean), deep = .78 + .22 * sin(a * .083 + 2.), f = sin(w) + .16 * sin(w * 2. + a * .09), s = cos(w) * 1.5 * deep, l = inversesqrt(1. + s * s);
      float key = max(0., (.5 * s + .8) * l * .95), pit = smoothstep(-1.15, .75, f), rim = 1. - l; rim *= rim;
      return cloth * (.06 + pit * (.16 + .66 * key * key) + .05 * n) + mix(cloth, vec3(1., .62, .42), .3) * pit * rim * (s > 0. ? 1.25 : .5);
    }
    void main() {
      float x = u.x * wide, y = u.y * high, side = abs(u.x - .5) * 2., edge = 1. - shut, n = fract(sin(dot(floor(gl_FragCoord.xy * .5), vec2(12.99, 78.23))) * 437.5) - .5, k = side - edge - .012 * sin(u.y * 5. + time * .8) * (1. - shut);          // 0 at the inner edge
      float fall = y - high + 13. + 5. * abs(sin(x * .1257)) - (1. - shut) * 44.; vec3 c;                                                     // the valance above goes up while the halves go aside
      if (fall > 0.) { float a = abs(fract(x * .04) - .5); c = fold(x * 1.3 + sin(y * .1) * 1.5, .02 * fall, n) * (.9 + .5 * smoothstep(12., 0., fall)); if (fall < 2.8) c = vec3(.95, .55, .13) * (.3 + .6 * smoothstep(0., 1.6, fall) * (.62 + .38 * sin(x * 4.4))); else if (fall < 3.5) c = vec3(.5, .24, .05); c *= .8 + .2 * a; }
      else {
        if (k < 0.) discard; float pull = max(.06, shut), a = k / pull * .5 * wide, edgeK = k * .5 * wide; c = fold(a + (u.x < .5 ? 0. : 41.), (.05 + .1 * (1. - shut)) * sin(u.y * 2.7 + a * .02) + .012 * sin(u.y * 9. + a * .3), n);
        c *= .5 + .9 * smoothstep(-.05, .8, 1. - abs(u.y - .62) * 1.25) - .2 * side; c *= .45 + .55 * smoothstep(0., 16., -fall);              // a lamp on the name, the shade of the valance
        float hem = y - 3. - 1.2 * sin(a * .37); if (hem < 6.) c = vec3(.95, .55, .13) * (hem > 4.4 ? .55 : .16 + .3 * smoothstep(-3., 4., hem) * (.6 + .4 * sin(a * 4.)));
        if (edgeK < 2.6) c = vec3(.95, .55, .13) * (.28 + .55 * smoothstep(2.6, .9, edgeK) * (.6 + .4 * sin(y * 5.))) * (.45 + .55 * smoothstep(0., .7, u.y)); if (edgeK < .55) c *= .5; }
      gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),S=new zt(m.geometry,L);S.frustumCulled=!1;let f=1,M=1,E=Math.min(self.devicePixelRatio||1,t.most),A="",C={S:1,D:330,floor:0,left:0,right:100,top:100,bottom:0,x:0,W:100,H:100,upright:!0,px:2},z=(oe,ve)=>{let Ce=oe+"x"+ve+"x"+E;if(Ce===A)return!1;A=Ce,f=oe,M=ve,r.setPixelRatio(E),r.setSize(oe,ve,!1);let Me=Math.min(1,560/Math.max(oe,ve));return v.setSize(Math.round(oe*Me),Math.round(ve*Me)),_.setSize(v.width,v.height),!0},F=0,O=0,B=0,W=0,k=!1,Z=0,te=0,ae=!1,ye=oe=>{if(oe<=0||oe>1||ae)return;if(Z>0){Z--;return}if(F+=oe,O++,oe>B&&(B=oe),F<.7||O<5)return;let ve=(F-B)/(O-1);if(F=O=B=0,ve<=.0215){W=te=0;return}if(E<=1){ve<=.045?te=0:++te>1&&(ae=!0);return}if(ve>.04){E=1,W=0,Z=3;return}if(!k){if(W&&ve>W*.94){k=!0;return}W=ve,E=Math.max(1,E-.25),Z=3}},Ue=()=>{F=O=B=te=0,Z=12},me=oe=>{let ve=f/oe.unit,Ce=M/oe.unit,Me=C.S=oe.upright?gu(Math.min(ve/150,Ce/290),.9,1.5):gu(Ce/142,.9,1.5),Ne=C.D=330*Me;C.W=ve,C.H=Ce,C.upright=oe.upright,C.floor=oe.ground-oe.sky,C.px=r.getPixelRatio()*oe.unit,C.x=oe.x,C.hero=oe.x+(oe.lean||0),C.left=oe.x-oe.hero-.5-(oe.shake||0),C.right=C.left+ve,C.top=oe.ground+1,C.bottom=C.top-Ce;let G=oe.x+24*Me,Y=C.eye=C.floor+(oe.upright?74:62)*Me,he=n.near=60,j=n.far=960*Me+100,X=he/Ne;C.eyeX=G,n.position.set(G,Y,Ne),n.rotation.set(0,0,0),n.updateMatrixWorld(),n.projectionMatrix.makePerspective((C.left-G)*X,(C.right-G)*X,(C.top-Y)*X,(C.bottom-Y)*X,he,j),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),L.uniforms.wide.value=ve;let V=C.hero,D=C.floor+(oe.lamp||0);c.position.set(V+62*Me,D+235*Me,168*Me),c.target.position.set(V+16*Me,D+12,0),c.target.updateMatrixWorld(),c.shadow.camera.near=120*Me,c.shadow.camera.far=460*Me,l.position.set(V-70,D+62,-120),l.target.position.set(V,D+20,0),l.target.updateMatrixWorld()},ge=(oe,ve)=>Math.abs(oe[0]-C.hero)-Math.abs(ve[0]-C.hero),Ee=(oe,ve)=>{if(d.intensity=u.intensity=0,!oe.length)return null;oe.length>1&&oe.sort(ge);let Ce=oe[0],Me=Math.abs(Ce[0]-C.hero),Ne=gu((230-Me)/130,0,1),G=Ne*Ne*(3-2*Ne)*(1+.1*Math.sin(ve*23)+.07*Math.sin(ve*37+1))*Ce[3];return Ce[2]?(d.position.set(Ce[0]+6,Ce[1]+Ce[2]*.95,34),u.position.set(Ce[0]-3,Math.max(11,Ce[1]-Ce[2]*.5),25),d.intensity=170*G,u.intensity=130*G):(d.position.set(Ce[0],Ce[1]+4,9),u.position.set(Ce[0],Ce[1]+14,-10),d.intensity=130*G,u.intensity=50*G),Ce},we=oe=>{if(r.info.reset(),r.setRenderTarget(v),r.setClearColor("#0b0713",1),r.clear(),r.render(i,n),m.material=b,!(oe&&oe.clear))for(let ve=0;ve<2;ve++){let Ce=ve?.75:1.2;b.uniforms.map.value=v.texture,b.uniforms.d.value.set(Ce/v.width,0),r.setRenderTarget(_),r.render(m,g),b.uniforms.map.value=_.texture,b.uniforms.d.value.set(0,Ce/v.height),r.setRenderTarget(v),r.render(m,g)}r.setRenderTarget(null),r.clear(),m.material=x,r.render(m,g),r.render(a,n),oe&&oe.curtain>0&&(L.uniforms.shut.value=oe.curtain,L.uniforms.high.value=L.uniforms.wide.value*M/f,r.render(S,g))},ke=null,De=null,Ye=null;return{shoot:(oe,ve,Ce,Me)=>{ke||(ke=new ur(ve,Ce,{type:oa,samples:4}),De=new ur(ve,Ce),Ye=new Zt({uniforms:{map:{value:null},power:{value:1}},vertexShader:y,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 u; uniform sampler2D map; uniform float power;
      vec3 fit(vec3 v) { vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; return a / b; }
      void main() { vec4 c = texture2D(map, u); if (c.a < .004) { gl_FragColor = vec4(0.); return; } vec3 v = c.rgb / c.a * power * 1.08 / .6; v = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * v; v = fit(v); v = clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * v, 0., 1.); gl_FragColor = vec4(mix(v * 12.92, 1.055 * pow(v, vec3(.41666)) - .055, step(.0031308, v)), c.a); }`})),ke.setSize(ve,Ce),De.setSize(ve,Ce),r.setRenderTarget(ke),r.setClearColor("#000",0),r.clear(),r.render(a,oe),Ye.uniforms.map.value=ke.texture,Ye.uniforms.power.value=Me||1,m.material=Ye,r.setRenderTarget(De),r.clear(),r.render(m,g);let Ne=new Uint8Array(ve*Ce*4);r.readRenderTargetPixels(De,0,0,ve,Ce,Ne),r.setRenderTarget(null),r.setClearColor("#0b0713",1),ke.dispose(),De.dispose();let G=document.createElement("canvas");G.width=ve,G.height=Ce;let Y=G.getContext("2d"),he=Y.createImageData(ve,Ce);for(let j=0;j<Ce;j++)he.data.set(Ne.subarray((Ce-1-j)*ve*4,(Ce-j)*ve*4),j*ve*4);return Y.putImageData(he,0,0),G},R:r,scene:a,behind:i,cam:n,key:c,rim:l,sky:h,f1:d,f2:u,M:C,drape:L,cloth:S,flat:g,size:z,aim:me,fires:Ee,render:we,ease:ye,again:Ue,get slow(){return ae},set slow(oe){ae=oe,te=0},mirror:o,get sharp(){return E},set sharp(oe){E=oe},get size2(){return[f,M]}}};var Vl=(e,t,r)=>{if(r<=0)return e<t?e:t;let a=Math.max(r-Math.abs(e-t),0)/r;return(e<t?e:t)-a*a*r*.25},Sn=e=>{let t=new Ze(e);return[t.r,t.g,t.b]},nM=e=>{let t={...e,k:e.k===void 0?2.5:e.k,col:Sn(e.col||"#fff"),fur:e.fur===void 0?1:e.fur};if(e.e){let[r,a,i,n,s,o]=e.e,c=new dt;e.turn&&c.makeRotationFromEuler(new ya(...e.turn)).transpose();let l=e.turn?c.elements:null;t.d=(d,u,p)=>{let v=d-r,_=u-a,g=p-i;if(l){let S=l[0]*v+l[4]*_+l[8]*g,f=l[1]*v+l[5]*_+l[9]*g,M=l[2]*v+l[6]*_+l[10]*g;v=S,_=f,g=M}let m=v/n,y=_/s,b=g/o,x=Math.sqrt(m*m+y*y+b*b),L=Math.sqrt(m*m/n/n+y*y/s/s+b*b/o/o);return x<1e-4?-Math.min(n,s,o):x*(x-1)/L};let h=Math.max(n,s,o);t.box=e.turn?[r-h,a-h,i-h,r+h,a+h,i+h]:[r-n,a-s,i-o,r+n,a+s,i+o]}else{let[r,a,i,n,s,o,c,l]=e.c,h=s-r,d=o-a,u=c-i,p=h*h+d*d+u*u||1e-6;t.d=(v,_,g)=>{let m=v-r,y=_-a,b=g-i,x=Math.min(1,Math.max(0,(m*h+y*d+b*u)/p)),L=m-h*x,S=y-d*x,f=b-u*x;return Math.sqrt(L*L+S*S+f*f)-(n+(l-n)*x)},t.box=[Math.min(r-n,s-l),Math.min(a-n,o-l),Math.min(i-n,c-l),Math.max(r+n,s+l),Math.max(a+n,o+l),Math.max(i+n,c+l)]}return t},Jf=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],sM=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],wt=(e,t)=>{let r=Object.assign({cell:1.2,soft:2.2,ao:4,rough:1,blend:.8},t),a=e.map(nM),i=r.cell,n=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let W of a)if(!W.cut)for(let k=0;k<3;k++)n[k]=Math.min(n[k],W.box[k]-i*1.6),n[k+3]=Math.max(n[k+3],W.box[k+3]+i*1.6);let s=(W,k,Z,te)=>{let ae=1e9;for(let ye=0;ye<W.length;ye++){let Ue=W[ye];Ue.cut||(ae=Vl(ae,Ue.d(k,Z,te),ae>1e8?0:Ue.k))}for(let ye=0;ye<W.length;ye++){let Ue=W[ye];Ue.cut&&(ae=-Vl(-ae,Ue.d(k,Z,te),Ue.k))}return ae},o=(W,k,Z)=>s(a,W,k,Z),c=[0,1,2].map(W=>Math.ceil((n[W+3]-n[W])/i)+1),[l,h,d]=c,u=l*h*d,p=new Float32Array(u).fill(1e9),v=(W,k,Z)=>W+l*(k+h*Z);for(let W of[!1,!0])for(let k of a){if(!!k.cut!==W)continue;let Z=k.k+i*2.2,te=[0,1,2].map(ye=>Math.max(0,Math.floor((k.box[ye]-Z-n[ye])/i))),ae=[0,1,2].map(ye=>Math.min(c[ye]-1,Math.ceil((k.box[ye+3]+Z-n[ye])/i)));for(let ye=te[2];ye<=ae[2];ye++)for(let Ue=te[1];Ue<=ae[1];Ue++)for(let me=te[0];me<=ae[0];me++){let ge=v(me,Ue,ye),Ee=k.d(n[0]+me*i,n[1]+Ue*i,n[2]+ye*i),we=p[ge];p[ge]=W?-Vl(-we,Ee,k.k):Vl(we,Ee,we>1e8?0:k.k)}}let _=new Int32Array(u).fill(-1),g=[],m=[];for(let W=0;W<d-1;W++)for(let k=0;k<h-1;k++)for(let Z=0;Z<l-1;Z++){let te=p[v(Z,k,W)]<0;if(p[v(Z+1,k,W)]<0===te&&p[v(Z,k+1,W)]<0===te&&p[v(Z+1,k+1,W)]<0===te&&p[v(Z,k,W+1)]<0===te&&p[v(Z+1,k,W+1)]<0===te&&p[v(Z,k+1,W+1)]<0===te&&p[v(Z+1,k+1,W+1)]<0===te)continue;let ae=0,ye=0,Ue=0,me=0;for(let ge of sM){let Ee=Jf[ge[0]],we=Jf[ge[1]],ke=p[v(Z+Ee[0],k+Ee[1],W+Ee[2])],De=p[v(Z+we[0],k+we[1],W+we[2])];if(ke<0==De<0)continue;let Ye=ke/(ke-De);ae+=Ee[0]+(we[0]-Ee[0])*Ye,ye+=Ee[1]+(we[1]-Ee[1])*Ye,Ue+=Ee[2]+(we[2]-Ee[2])*Ye,me++}_[v(Z,k,W)]=g.length/3,g.push(n[0]+(Z+ae/me)*i,n[1]+(k+ye/me)*i,n[2]+(W+Ue/me)*i)}let y=(W,k,Z,te,ae)=>{ae?m.push(W,Z,k,W,te,Z):m.push(W,k,Z,W,Z,te)};for(let W=1;W<d-1;W++)for(let k=1;k<h-1;k++)for(let Z=1;Z<l-1;Z++){let te=p[v(Z,k,W)]<0;te!==p[v(Z+1,k,W)]<0&&y(_[v(Z,k-1,W-1)],_[v(Z,k,W-1)],_[v(Z,k,W)],_[v(Z,k-1,W)],!te),te!==p[v(Z,k+1,W)]<0&&y(_[v(Z-1,k,W-1)],_[v(Z-1,k,W)],_[v(Z,k,W)],_[v(Z,k,W-1)],!te),te!==p[v(Z,k,W+1)]<0&&y(_[v(Z-1,k-1,W)],_[v(Z,k-1,W)],_[v(Z,k,W)],_[v(Z-1,k,W)],!te)}let b=(W,k,Z,te)=>{let ae=new Map;for(let me of W){if(me.cut)continue;let ge=Math.exp(-Math.max(0,me.d(k,Z,te))/r.soft*1.8)+1e-6;ae.set(me.b||0,Math.max(ae.get(me.b||0)||0,ge))}let ye=[...ae].sort((me,ge)=>ge[1]-me[1]).slice(0,4),Ue=0;for(let me of ye)Ue+=me[1];for(;ye.length<4;)ye.push([0,0]);return ye.map(me=>[me[0],me[1]/Ue])},x=g.length/3,L=[],S=[],f=[],M=[],E=[],A=.06,C=[0,.42,.26,.2],z,F,O,B;for(let W=0;W<x;W++){let k=g[W*3],Z=g[W*3+1],te=g[W*3+2],ae=r.ao+1.5,ye=a.filter(oe=>{let ve=oe.box,Ce=ae+oe.k;return k>ve[0]-Ce&&k<ve[3]+Ce&&Z>ve[1]-Ce&&Z<ve[4]+Ce&&te>ve[2]-Ce&&te<ve[5]+Ce}),Ue=()=>{z=s(ye,k+A,Z,te)-s(ye,k-A,Z,te),F=s(ye,k,Z+A,te)-s(ye,k,Z-A,te),O=s(ye,k,Z,te+A)-s(ye,k,Z,te-A),B=Math.hypot(z,F,O)||1,z/=B,F/=B,O/=B};Ue();{let oe=Math.max(-i,Math.min(i,s(ye,k,Z,te)/Math.max(.6,B/A/2)))*.9;k-=z*oe,Z-=F*oe,te-=O*oe}Ue(),g[W*3]=k,g[W*3+1]=Z,g[W*3+2]=te,L.push(z,F,O);let me=0,ge=0,Ee=0,we=0,ke=0;for(let oe of ye){if(oe.cut)continue;let ve=Math.exp(-Math.max(0,oe.d(k,Z,te))/r.blend*1.8)+1e-7;me+=ve,ge+=oe.col[0]*ve,Ee+=oe.col[1]*ve,we+=oe.col[2]*ve,ke+=oe.fur*ve}for(let oe of b(ye,k,Z,te))f.push(oe[0]),M.push(oe[1]);let De=[ge/me,Ee/me,we/me],Ye=ke/me,ue=1;for(let oe=1;oe<=3;oe++){let ve=r.ao*oe/3;ue-=Math.max(0,ve-s(ye,k+z*ve,Z+F*ve,te+O*ve))/ve*C[oe]}if(r.paint){let oe=r.paint(k,Z,te,[z,F,O],De,Ye);oe!==void 0&&(Ye=oe)}ue=Math.max(.25,ue),S.push(De[0]*ue,De[1]*ue,De[2]*ue),E.push(r.rough,0,Ye)}return{pos:g,nor:L,col:S,si:f,sw:M,aux:E,idx:m,uv:null,field:o,share:(W,k,Z)=>b(a,W,k,Z)}},Jt=(e,t,r,a)=>{let i={pos:[],nor:[],col:[],si:[],sw:[],aux:[],idx:[],uv:[]},n=new ne,s=new ne,o=new ne,c=.004;for(let l=0;l<=t;l++)for(let h=0;h<=e;h++){let d=h/e,u=l/t,p=r(d,u);n.set(...p),s.set(...r(Math.min(1,d+c),u)).sub(o.set(...r(Math.max(0,d-c),u))),o.set(...r(d,Math.min(1,u+c))),o.sub(new ne(...r(d,Math.max(0,u-c)))),s.cross(o).normalize(),a.flip&&s.negate(),i.pos.push(...p),i.nor.push(s.x,s.y,s.z);let v=Sn(a.colour?a.colour(d,u):a.col),_=a.shade?a.shade(d,u):1;i.col.push(v[0]*_,v[1]*_,v[2]*_);let g=a.share?a.share(...p):[[a.b||0,1],[0,0],[0,0],[0,0]];for(let m of g)i.si.push(m[0]),i.sw.push(m[1]);i.aux.push(a.rough===void 0?1:a.rough,a.metal||0,typeof a.fur=="function"?a.fur(d,u):a.fur||0),i.uv.push(d,u)}for(let l=0;l<t;l++)for(let h=0;h<e;h++){let d=l*(e+1)+h,u=d+e+1;a.flip?i.idx.push(d,u,d+1,d+1,u,u+1):i.idx.push(d,d+1,u,d+1,u+1,u)}return i},Te=(e,t)=>{let r=new dt().compose(new ne(...t.at||[0,0,0]),new pr().setFromEuler(new ya(...t.turn||[0,0,0])),new ne(...t.size||[1,1,1])),a=t.each&&e.index?e.toNonIndexed():e,i=a.attributes.position,n=a.attributes.normal,s=a.attributes.uv,o=i.count,c=new ne,l=r.clone().invert().transpose(),h=Sn(t.col||"#fff"),d={pos:[],nor:[],col:[],si:[],sw:[],aux:[],idx:[],uv:[]};l.setPosition(0,0,0);let u=l.elements;u[3]=u[7]=u[11]=0;for(let p=0;p<o;p++){let v=[i.getX(p),i.getY(p),i.getZ(p)];c.set(...v).applyMatrix4(r),d.pos.push(c.x,c.y,c.z),c.fromBufferAttribute(n,p).applyMatrix4(l).normalize(),d.nor.push(c.x,c.y,c.z);let _=h.slice();if(t.paint){let g=s?[s.getX(p),s.getY(p)]:[0,0];if(t.each){let m=p-p%3;g=[(s.getX(m)+s.getX(m+1)+s.getX(m+2))/3,(s.getY(m)+s.getY(m+1)+s.getY(m+2))/3]}t.paint(v,g,_,c)}d.col.push(..._),d.si.push(t.b||0,0,0,0),d.sw.push(1,0,0,0),d.aux.push(t.rough===void 0?.5:t.rough,t.metal||0,t.glow||0),d.uv.push(s?s.getX(p)*(t.rep||1):0,s?s.getY(p)*(t.rep||1):0)}if(a.index)d.idx=Array.from(a.index.array);else for(let p=0;p<o;p++)d.idx.push(p);if(r.determinant()<0)for(let p=0;p<d.idx.length;p+=3){let v=d.idx[p];d.idx[p]=d.idx[p+1],d.idx[p+1]=v}return e.dispose(),d},Wt=(e,t)=>{let r=0,a=0;for(let l of e)r+=l.pos.length/3,a+=l.idx.length;let i=new Kt,n=(l,h)=>{let d=new Float32Array(r*h),u=0;for(let p of e)p[l]&&d.set(p[l],u),u+=p.pos.length/3*h;return new Or(d,h)};if(i.setAttribute("position",n("pos",3)),i.setAttribute("normal",n("nor",3)),i.setAttribute("color",n("col",3)),i.setAttribute("aux",n("aux",3)),i.setAttribute("uv",n("uv",2)),t){let l=new Uint16Array(r*4),h=0;for(let d of e)l.set(d.si,h),h+=d.si.length;i.setAttribute("skinIndex",new Or(l,4)),i.setAttribute("skinWeight",n("sw",4))}let s=new(r>65535?Uint32Array:Uint16Array)(a),o=0,c=0;for(let l of e){for(let h of l.idx)s[c++]=h+o;o+=l.pos.length/3}return i.setIndex(new Or(s,1)),i},us=(e,t)=>{let r=e.attributes.aux,a=e.index.array,i=[];for(let n=0;n<a.length;n+=3)r.getZ(a[n])>t&&i.push(a[n],a[n+1],a[n+2]);return new Or(new a.constructor(i),1)},Qf=(e,t)=>{let r=new ne,a=new dt().extractRotation(t);for(let i=0;i<e.pos.length;i+=3)r.set(e.pos[i],e.pos[i+1],e.pos[i+2]).applyMatrix4(t),e.pos[i]=r.x,e.pos[i+1]=r.y,e.pos[i+2]=r.z,r.set(e.nor[i],e.nor[i+1],e.nor[i+2]).applyMatrix4(a),e.nor[i]=r.x,e.nor[i+1]=r.y,e.nor[i+2]=r.z;return e},oM=new ne(1,0,0),Oa=new ne,Kf=new ne,$f=new pr,vu=new pr,Hl=class Hl{constructor(t){Hl.all.push(this),this.group=new nr,this.at={},this.bones=[];for(let r in t){let a=new nu,i=t[r];if(a.position.set(i[0],i[1],i[2]),i[3]){let n=t[i[3]];a.position.set(i[0]-n[0],i[1]-n[1],i[2]-n[2]),this[i[3]].add(a)}else this.group.add(a);i.length>4&&(Oa.set(i[4]-i[0],i[5]-i[1],i[6]-i[2]),a.long=Oa.length(),a.way=Oa.clone().normalize(),a.lay=new pr().setFromUnitVectors(oM,a.way),a.quaternion.copy(a.lay)),a.rest=a.position.clone(),this.at[r]=this.bones.length,this.bones.push(a),this[r]=a}this.group.updateMatrixWorld(!0),this.skeleton=new Dl(this.bones)}n(t){return this.at[t]}span(t,r,a,i,n,s,o,c){let l=this[t];Oa.set(n-r,s-a,o-i);let h=Math.max(.6,Oa.length()),d=h/l.long;Oa.divideScalar(h),l.position.set(r,a,i),l.quaternion.copy(l.lay).premultiply($f.setFromUnitVectors(l.way,Oa));let u=c||1;return l.scale.set(d,u,u),l}chain(t,r,a,i,n,s,o,c,l){let h=this[t],d=this[r];Oa.set(s-a,o-i,c-n);let u=Math.max(.6,Oa.length()),p=u/h.long;Oa.divideScalar(u),h.position.set(a,i,n),vu.copy(d.lay).invert().premultiply(d.quaternion),Kf.copy(h.way).applyQuaternion(vu),h.quaternion.copy(h.lay).premultiply(vu).premultiply($f.setFromUnitVectors(Kf,Oa));let v=l||1;return h.scale.set(p,v,v),h}};p0(Hl,"all",[]);var ca=Hl;var Xt=240,Xr=-52,ds=158,En=-214,Tn=5,xa=Math.PI,ki=(e,t)=>typeof t=="string"?e.set(t):e.setRGB(t[0],t[1],t[2]),ep=e=>e.map(t=>new tt(...t));function*tp(e,t){let r=new nr,a=new nr,i=new nr;r.add(i);let n=[],s=U=>({value:ki(new Ze,U)}),o={time:mr,fire:{value:new Lt(0,40,0,0)},fire2:{value:new Lt(0,40,0,0)},mood:{value:new Lt(0,0,0,-99)},flash:{value:0},at:{value:new ne(0,0,1)},beat:{value:0},roofA:s([.25,.008,.024]),roofB:s([.46,.31,.19]),wall:s("#a3142a"),low:s([.03,.022,.055]),high:s([.03,.05,.105]),bulb:s([1,.476,.171]),bulbs:s([1,.348,.063]),bounce:s([.32,.184,.096]),haze:s([.04,.032,.07]),beam:s([1,.72,.42])},c=U=>new Zt({vertexColors:!0,side:Kr,defines:U?{PEOPLE:1}:{},uniforms:o,vertexShader:`
      // centroid: at the edge of a form the four samples of a point lie partly outside it, without this a colour runs away there and becomes one glaring white point
      attribute vec3 aux; centroid varying vec3 vC; centroid varying vec3 vN; centroid varying vec3 vW; centroid varying vec2 vU; centroid varying vec3 vA; uniform float time; uniform vec4 mood; uniform vec3 at; uniform float beat;
      void main() {
        vC = color; vA = aux; vU = uv; mat4 M = modelMatrix * instanceMatrix; vec3 p = position;
        #ifdef PEOPLE
          float s = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.98, 78.2, 37.7))) * 43758.5), k = aux.y;
          if (k < .5 || k > 3.5) vC *= instanceColor; else if (k > 1.5 && k < 2.5) vC = s < .3 ? vec3(.02, .012, .01) : s < .55 ? vec3(.11, .045, .015) : s < .7 ? vec3(.42, .36, .3) : s < .85 ? vec3(.5, .03, .03) : vec3(.04, .09, .2); else vC *= 1.5 + .8 * fract(s * 7.);
          float wave = mood.w - instanceMatrix[3].x, w = smoothstep(26., 0., abs(wave)), up = clamp(max(mood.x, w), 0., 1.), shy = clamp(mood.y * step(.35, s), 0., 1.);
          if (k > 2.5) { // arms: lie on the knees, go up when they cheer, before the eyes when they cannot look. aux.x: which side
            float a = -2.2 + up * (2.5 + .35 * sin(time * 14. + s * 40.)) + shy * 1.3, c = cos(a), d = sin(a); vec2 q = vec2(p.y, p.z); p.y = q.x * c - q.y * d; p.z = q.x * d + q.y * c; p.z = -p.z; p.x *= 1. - .55 * shy; p += vec3(aux.x * (2.9 - 1.7 * shy), 6.1 + shy * .5, .6);
          }
          p.x += p.y * .05 * sin(time * 1.4 + s * 40.) + mood.z * .5 * sin(time * 17. + s * 30.) * p.y * .12; p.y += abs(sin(time * (7. + 3. * s) + s * 30.)) * up * 4.5 + sin(time * 2.2 + s * 60.) * .18; p.z += shy * p.y * .12;
        #else
          p.y += aux.x > 1.5 ? abs(sin(beat * 3.1416 + aux.x * 1.9)) * 1.6 : 0.;                       // the band moves to the tune
        #endif
        vec4 w4 = M * vec4(p, 1.); vW = (w4.xyz - vec3(at.xy, 0.)) / at.z; vN = normalize(mat3(M) * normal); gl_Position = projectionMatrix * viewMatrix * w4;
      }`,fragmentShader:`
      centroid varying vec3 vC; centroid varying vec3 vN; centroid varying vec3 vW; centroid varying vec2 vU; centroid varying vec3 vA; uniform vec4 fire; uniform vec4 fire2; uniform vec3 roofA; uniform vec3 roofB; uniform vec3 wall; uniform vec3 low; uniform vec3 high; uniform vec3 bulb; uniform vec3 bounce; uniform vec3 haze;
      vec3 lamp(vec4 f, vec3 N) { vec3 d = f.xyz - vW; float r = dot(d, d); return vec3(1., .40, .12) * f.w * (.35 + .65 * max(0., dot(N, d / sqrt(r)))) / (1. + r * .00011); }
      void main() {
        vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 a = vC;
        #ifndef PEOPLE
          if (vA.y > 1.5) a = wall * vC; else if (vA.y > .5) { float k = abs(fract(vU.x * 6.) - .5) * 4. - 1.; a = mix(roofA, roofB, smoothstep(-.06, .06, k)); a *= .8 + .2 * cos((fract(vU.x * 12.) - .5) * 3.14); }
        #endif
        vec3 L = mix(low, high, N.y * .5 + .5);
        float up = vW.y - ${ds}.;
        L += bulb * 1.05 * exp(-abs(up) * (up > 0. ? .034 : .030)) * (.35 + .65 * max(0., dot(N, vec3(.05, up > 0. ? -.6 : .6, .75)))); // the strings of bulbs
        float dx = vW.x * .0065; L += bounce * max(0., dot(N, vec3(0., .12, .99))) * exp(-dx * dx) * exp((vW.z + 50.) * .011); // what the lit floor gives back
        L *= mix(vec3(1.), vec3(.62, .66, .95), clamp(up / 150., 0., 1.)); L += lamp(fire, N) + lamp(fire2, N);
        vec3 c = a * L + vC * vA.z;
        float far = clamp((-60. - vW.z) / 420., 0., 1.); c = mix(c, haze, far * .6 * step(vA.z, .5));
        gl_FragColor = vec4(min(c, vec3(4.)), 1.);
      }`}),l=c(!1),h=c(!0);n.push(l,h);let d=[],u=(U,$,N,K)=>{let fe=Wt(U),Ie=new Ya(fe,N||l,$),H=new dt;for(let Le=0;Le<$;Le++)K(Le,H),Ie.setMatrixAt(Le,H);return Ie.frustumCulled=!1,n.push(fe,Ie),d.push([Ie,$/Tn]),Ie},p=(U,$)=>$.makeTranslation(U*Xt,0,0),v=Tn,_={map:{value:e.view},off:{value:0},time:mr,fly:{value:[0,1,2].map(()=>new Lt(0,0,0,0))},cell:{value:[0,1,2].map(()=>new tt(0,0))},rain:{value:0}},g=new zt(new Bi(1400,260),new Zt({uniforms:_,vertexShader:"varying vec2 u; uniform float off; void main() { u = vec2(uv.x * 1.55 + off, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
    varying vec2 u; uniform sampler2D map; uniform vec4 fly[3]; uniform vec2 cell[3]; uniform float rain; uniform float time;
    void main() {
      vec3 c = texture2D(map, vec2(u.x, .2 + u.y * .8)).rgb;
      for (int i = 0; i < 3; i++) { vec2 q = vec2(fract(u.x - fly[i].x + .5) - .5, u.y - fly[i].y) / (vec2(.125, .25) * fly[i].z) + .5; if (fly[i].z > 0. && q.x > .02 && q.x < .98 && q.y > .02 && q.y < .98) { if (fly[i].w < 0.) q.x = 1. - q.x; vec4 t = textureLod(map, vec2((cell[i].x + q.x) / 8., q.y * .195), 0.); float a = clamp(t.a * 1.05, 0., 1.); c = mix(c, t.rgb, a); } }
      if (rain > 0.) { float r = fract(sin(floor(u.x * 380. + u.y * 26.) * 91.7) * 437.5); c = mix(c, vec3(.42, .5, .58), rain * .5 * step(.72, r) * smoothstep(.72, .95, fract(u.y * 3. + time * 1.9 + r * 9.))); }
      gl_FragColor = vec4(c * c * .95 + c * .16, 1.); }`}));g.position.set(0,172,-560),g.frustumCulled=!1,r.add(g),n.push(g.geometry,g.material);let m=[],y=(U,$,N,K,fe,Ie,H,Le)=>m.push(Te(new ut(U,$,N),Object.assign({at:[K,fe,Ie],col:H,rough:0},Le))),b=(U,$)=>m.push(Te(U,Object.assign({rough:0},$)));y(Xt,9,5,0,4.5,Xr-2.5,"#fff",{metal:2}),y(Xt,1.5,7,0,9.7,Xr-2.5,"#e8a63a"),y(Xt,1.2,1,0,1.2,Xr+.3,"#c98a2c");for(let U=0;U<6;U++)b(new Ge(2.6,2.6,.6,5),{at:[-100+U*40,5,Xr+.3],turn:[xa/2,0,0],col:"#ffcf62"});for(let U=0;U<7;U++){let $=12+U*11,N=Xr-16-U*19;y(Xt,2,13,0,$,N,"#6e3f22"),y(Xt,11,1.4,0,$-6,N+6.4,"#352035"),y(Xt,.9,1.2,0,$+.8,N+6.9,"#a8692f")}y(Xt,90,3,0,45,En+14,"#2a1a33"),y(Xt,3,5,0,91,En+16,"#c98a2c"),y(Xt,4,6,0,ds+2,En+6,"#d99a34");for(let U=0;U<4;U++)y(3.4,74,3.4,-90+U*60,126,En+6,"#8a5a34");yield;let x=84,L=(U,$,N)=>{((U[1]/26+$[0])%1+1)%1<.5?(N[0]=.55,N[1]=.02,N[2]=.05):(N[0]=.9,N[1]=.72,N[2]=.45)};b(new Ge(3,3.6,340,10,40),{at:[x,170,Xr-9],col:"#fff",paint:L});for(let U of[14,60,110,ds+14])b(new Ge(4.6,4.6,3,14),{at:[x,U,Xr-9],col:"#f0b340"});b(new Ge(6,7,8,14),{at:[x,4,Xr-9],col:"#fff",metal:2});let S=-22,f=26,M=Xr-48;y(82,20,26,S,f-8,M,"#fff",{metal:2}),y(84,1.8,28,S,f+2.4,M,"#e8a63a");for(let U=0;U<7;U++)b(new Ve(5,8,5),{at:[S-36+U*12,f-1,M+13],size:[1,.8,.3],col:"#e8a63a"});[-29,-10,10,29].forEach((U,$)=>{let N=2+$,K=S+U,fe=(Ie,H,Le,Re)=>b(Ie,Object.assign({at:[K+H[0],f+H[1],M+H[2]],col:Le,rough:N},Re));fe(new At(ep([[4.6,2],[4.8,7],[3.2,13],[1.6,14.5]]),8),[0,0,0],"#b01226"),fe(new Ve(3.4,8,6),[0,17.4,0],"#d39a6b",{glow:.05}),fe(new Ge(3.3,3,3,8),[0,20.6,0],"#7d0f1f"),fe(new Ge(3.6,3.6,.7,8),[0,19.3,.5],"#ffcf62"),$===0&&(fe(new Ge(9,9,5,16),[0,8,9],"#f3e0bb",{turn:[xa/2,0,0]}),fe(new Ge(9.5,9.5,1.2,16),[0,8,11.6],"#e8262f",{turn:[xa/2,0,0]}),fe(new Ge(7.8,7.8,.4,16),[0,8,12.4],"#fff4d8",{turn:[xa/2,0,0]})),$===1&&(fe(new Ge(6.6,1.4,6,12,1,!0),[5,19,4],"#ffc23d",{turn:[.7,0,-.5],glow:.2}),fe(new Ge(1.6,1.6,12,7),[2.6,11,5],"#ffc23d",{glow:.15})),$===2&&(fe(new Ge(3.4,.6,5,10,1,!0),[9,16,5],"#ffc23d",{turn:[.2,0,-1.35],glow:.2}),fe(new Ge(.6,.6,7,6),[4,15.4,4],"#ffc23d",{turn:[0,0,-1.35],glow:.15})),$===3&&(fe(new Ge(.7,1.3,12,6),[0,11,6],"#22161c",{turn:[-.6,0,0]}),fe(new Ge(2.1,1.2,2,8),[0,6,9.4],"#ffcf62",{turn:[-.6,0,0]}))}),yield;let E=(U,$)=>{let N=(U-.5)*Xt,K=Math.abs(Math.sin(U*xa*12)),fe=ds+262*Math.pow($,.92)-34*Math.sin($*xa)+(1-K)*3-K*5*Math.sin($*xa);return[N,fe,En+8+$*250]},A=(U,$)=>{let N=(U-.5)*Xt,K=Math.abs(Math.sin(U*xa*12));return[N,ds+3-$*(7+10*Math.pow(K,.6)),En+10+Math.sin(U*xa*24)*.8*$]};m.push(Jt(48,7,E,{col:"#fff",metal:1,rough:0,flip:!0}),Jt(72,1,A,{col:"#fff",metal:1,rough:0})),yield;let C=5,z=()=>(C=C*16807%2147483647,C/2147483647),F=U=>Te(new Ge(.9,1.05,6.4,4,1,!0),{at:[0,3.2,0],col:"#fff",metal:4,rough:U}),O=[Te(new At(ep([[2.9,0],[3.1,3],[1,7.4]]),5),{col:"#fff",rough:0}),Te(new Ve(2.5,6,3),{at:[0,9,0],col:"#d39a6b",metal:1,rough:0}),Te(new Ve(2.6,5,2,0,xa*2,0,xa*.5),{at:[0,9.5,-.25],col:"#fff",metal:2,rough:0}),F(1),F(-1)],B=[],W=["#b8392f","#2f6f86","#d8a13a","#6b3f86","#3d7d54","#c86a2c","#e6d3b0","#3b4a8c","#a53a63"];for(let U=0;U<7;U++)for(let $=0;$<21;$++){let N=-114+$*11.4+U%2*5.7+(z()-.5)*3;z()<.1||U<4&&U>0&&Math.abs(N-S)<45||B.push([N,13+U*11,Xr-15-U*19+z()*2,.92+z()*.32,W[Math.floor(z()*W.length)],z()])}let k=u(O,B.length*Tn,h,(U,$)=>{let N=B[U%B.length],K=Math.floor(U/B.length);$.makeRotationY((N[5]-.5)*.6).scale(new ne(N[3],N[3]*(.9+N[5]*.25),N[3])),$.setPosition(N[0]+K*Xt,N[1],N[2])}),Z=new Ze;for(let U=0;U<B.length*Tn;U++)k.setColorAt(U,Z.set(B[U%B.length][4]).multiplyScalar(.8+B[U%B.length][5]*.5));i.add(k),yield;let te=[],ae=(U,$,N,K,fe,Ie)=>{let H=Re=>new ne(...U).lerp(new ne(...$),Re).add(new ne(0,-N*4*Re*(1-Re),0)),Le=[];for(let Re=0;Re<=12;Re++)Le.push(H(Re/12));b(new Mr(new sr(Le),24,.35,4),{col:"#20131d"});for(let Re=0;Re<K;Re++){let ze=H((Re+.5)/K);if(Ie){let He=Xt/K*.42,We=new Ze(["#d3182a","#ffc23d","#2f6fe0","#fff1d6"][Re%4]);m.push({pos:[ze.x-He,ze.y,ze.z,ze.x+He,ze.y,ze.z,ze.x+.8,ze.y-He*2.3,ze.z+1.5],nor:[0,0,1,0,0,1,0,0,1],col:[0,1,2].flatMap(()=>[We.r,We.g,We.b]),aux:[0,0,.03,0,0,.03,0,0,.03],idx:[0,2,1]})}else te.push([ze.x,ze.y-2.4,ze.z,fe])}};ae([x-Xt,176,Xr-8],[x,176,Xr-8],30,13,5.2),ae([x-Xt,236,Xr-6],[x,236,Xr-6],26,17,0,!0);for(let U=0;U<20;U++)te.push([(U+.5)/20*Xt-Xt/2,ds+4,En+12,4.4]);for(let U=0;U<5;U++)te.push([x,30+U*30,Xr-5,2.6]);for(let U=0;U<9;U++){let $=B[Math.floor(z()*B.length)];te.push([$[0]+2,$[1]+7,$[2]+4,-3.6])}i.add(u(m,Tn,l,p)),yield;let ye=new la,Ue=te.length*Tn,me=new Float32Array(Ue*4);ye.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),ye.setIndex([0,1,2,0,2,3]);for(let U=0;U<Ue;U++){let $=te[U%te.length];me.set([$[0]+Math.floor(U/te.length)*Xt,$[1],$[2],$[3]],U*4)}ye.setAttribute("place",new Ui(me,4)),ye.instanceCount=Ue;let ge=new Zt({uniforms:o,transparent:!0,depthWrite:!1,blending:as,vertexShader:"attribute vec4 place; varying vec2 q; varying float f; varying float w; uniform float time; uniform float flash; uniform vec3 at; void main() { q = position.xy; w = step(place.w, 0.); f = .82 + .18 * sin(time * 2.3 + place.x * 1.7); if (w > .5) { float a = fract(time * .8 + fract(place.x * .137 + place.y * .311)); f = smoothstep(.0, .02, a) * smoothstep(.12, .05, a) * step(.02, flash) * 1.7; } vec4 c = modelViewMatrix * vec4(place.xyz, 1.); c.xy += q * abs(place.w) * 1.5 * at.z * step(.01, f); c.z += 2.; gl_Position = projectionMatrix * c; }",fragmentShader:"varying vec2 q; varying float f; varying float w; uniform vec3 bulbs; void main() { float r = length(q); float a = smoothstep(.46, .36, r) * (1. + .5 * smoothstep(.2, .4, r)) + .26 * pow(max(0., 1. - r), 2.); if (w > .5) { a = max(0., 1. - r * r); a *= a; } gl_FragColor = vec4(mix(bulbs * 1.35, vec3(1.3, 1.22, 1.36), w) * a * f, 1.); }"}),Ee=new zt(ye,ge);Ee.frustumCulled=!1,Ee.renderOrder=3,i.add(Ee),n.push(ye,ge);let we=[[-70,330,-70,.3,.1],[95,330,-90,-.26,.06],[215,340,-80,-.42,.1]].map(U=>Te(new Ge(3,30,330,20,1,!0).translate(0,-165,0),{at:[U[0],U[1],U[2]],turn:[U[4],0,U[3]]})),ke=Wt(we),De=new Zt({uniforms:{time:mr,noise:{value:e.noise},beam:o.beam},transparent:!0,depthWrite:!1,blending:as,side:Kr,vertexShader:"varying vec2 u; varying vec3 n; varying vec3 p; void main() { u = uv; n = normalize(normalMatrix * normal); vec4 c = modelViewMatrix * vec4(position, 1.); p = c.xyz; gl_Position = projectionMatrix * c; }",fragmentShader:"varying vec2 u; varying vec3 n; varying vec3 p; uniform float time; uniform vec3 beam; uniform sampler2D noise; void main() { float e = abs(dot(normalize(n), normalize(p))); float s = texture2D(noise, vec2(u.x * 2. + time * .01, u.y * .8 - time * .02)).r; gl_FragColor = vec4(beam * pow(e, 2.6) * u.y * u.y * smoothstep(1., .72, u.y) * 1.25 * (.40 + .9 * s) * .30, 1.); }"}),Ye=new zt(ke,De);Ye.frustumCulled=!1,Ye.renderOrder=4,r.add(Ye),n.push(ke,De),yield;let ue=new Bi(1500,330);ue.rotateX(-xa/2);let oe=96,ve=ue.attributes.uv,Ce=ue.attributes.position;for(let U=0;U<ve.count;U++)ve.setXY(U,Ce.getX(U)/oe,Ce.getZ(U)/oe);let Me=new Fl({map:e.sawdust,bumpMap:e.sawdust,bumpScale:5}),Ne={shade:{value:new Ze(.7,.68,.7)},soft:{value:0}};Me.onBeforeCompile=U=>{U.uniforms.noise={value:e.noise},U.uniforms.at=o.at,U.uniforms.shade=Ne.shade,U.uniforms.soft=Ne.soft,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG = (modelMatrix * vec4(position, 1.)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG; uniform sampler2D noise; uniform vec3 at; uniform vec3 shade; uniform float soft;`).replace("#include <map_fragment>",`float gz = vG.z / at.z, blur = clamp(abs(gz - 4.) / 34. - .5 + soft, 0., 4.5 + soft); vec3 chips = texture2D(map, vMapUv, blur).rgb; // far and near lose their sharpness
        vec4 big = texture2D(noise, vG.xz * vec2(.0042, .0105)); float track = smoothstep(30., 6., abs(gz + 2.)); diffuseColor.rgb *= chips * (.80 + .30 * big.r) * (1. - .15 * track) * shade * mix(vec3(1.), vec3(.80, .62, .52), smoothstep(-34., -52., gz));`).replace("#include <normal_fragment_maps>",`#ifdef USE_BUMPMAP
 normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd() * smoothstep(1.4, 0., blur), faceDirection );
#endif`)};let G=new zt(ue,Me);G.receiveShadow=!0,G.frustumCulled=!1,a.add(G),n.push(ue,Me);let Y=new la;Y.setAttribute("position",new Nt([-1,0,1,1,0,1,1,0,-1,-1,0,-1],3)),Y.setIndex([0,1,2,0,2,3]);let he=40,j=new Ui(new Float32Array(he*3),3),X=new Ui(new Float32Array(he*3),3);j.setUsage(Ar),X.setUsage(Ar),Y.setAttribute("place",j),Y.setAttribute("size",X);let V=new Zt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec3 place; attribute vec3 size; varying vec2 q; varying float a; void main() { q = position.xz; a = size.z; gl_Position = projectionMatrix * viewMatrix * vec4(place.x + q.x * size.x, place.y + .12, place.z + q.y * size.y, 1.); }",fragmentShader:"varying vec2 q; varying float a; void main() { float r = 1. - min(1., length(q)); gl_FragColor = vec4(.03, .012, .02, a * r * r * (3. - 2. * r)); }"}),D=new zt(Y,V);D.frustumCulled=!1,D.renderOrder=1,a.add(D),n.push(Y,V);let w=0,re=130,I=150,q=new Float32Array(I*3);for(let U=0;U<I*3;U++)q[U]=z();let Q=new Kt;Q.setAttribute("position",new Nt(q,3));let _e=new Zt({uniforms:{time:mr,at:o.at,px:{value:2},tone:o.beam},transparent:!0,depthWrite:!1,blending:as,vertexShader:`uniform float time; uniform vec3 at; uniform float px; varying float a; void main() { vec3 s = position; vec3 p; float h = at.x / at.z; p.x = -90. + mod(s.x * 300. - h * (.9 + .1 * s.z) + time * 3., 300.); p.y = 4. + mod(s.y * 170. + time * (1.5 + 3. * s.x), 170.); p.z = -45. + s.z * 150. + sin(time * .5 + s.x * 40.) * 6.;
      vec4 c = viewMatrix * vec4(p * at.z + vec3(at.xy, 0.), 1.); gl_Position = projectionMatrix * c; float d = length((p.xz - vec2(12., 0.)) / 95.); a = (.25 + .75 * sin(time * .9 + s.y * 50.) * sin(time * .9 + s.y * 50.)) * smoothstep(1.25, .2, d) * smoothstep(175., 90., p.y); gl_PointSize = px * (s.y > .9 ? 5. : 1.6 + 1.6 * s.x) * 330. * at.z / -c.z; }`,fragmentShader:"varying float a; uniform vec3 tone; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(tone * a * smoothstep(1., .1, r) * .42, 1.); }"}),le=new uf(Q,_e);le.frustumCulled=!1,le.renderOrder=9,a.add(le),n.push(Q,_e);let J=new zt(new Bi(720,90),new Zt({uniforms:{map:{value:e.front},off:{value:0},warm:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 u; uniform float off; void main() { u = vec2(uv.x * 2. + off, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform sampler2D map; uniform float warm; void main() { vec4 c = texture2D(map, u); gl_FragColor = vec4(c.rgb * (.55 + warm), min(1., c.a * 1.02));
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}));J.frustumCulled=!1,J.renderOrder=12,a.add(J),n.push(J.geometry,J.material);let pe={cheer:-9,big:0,fear:-9,gasp:-9,laugh:-9,wave:-9},R=U=>mr.value-pe[U],T=(U,$,N,K)=>U<0||U>K?0:U<$?U/$:U>N?1-(U-N)/(K-N):1,ie=(U,$)=>{let N=mr.value;switch(U){case"act":pe.cheer=pe.fear=pe.gasp=pe.laugh=pe.wave=-9;break;case"jump":case"land":case"catch":R("fear")>.25&&(pe.fear=-9);break;case"danger":R("cheer")>.5&&(pe.fear=N);break;case"perfect":pe.cheer=N,pe.big=.8,($.chain===3||$.chain>3&&$.chain%4===0)&&(pe.wave=N);break;case"bag":case"near":case"trick":pe.cheer=N,pe.big=.65;break;case"record":case"life":pe.cheer=N,pe.big=1.5;break;case"finish":pe.cheer=N,pe.big=9;break;case"fall":pe.cheer=pe.fear=pe.wave=-9,pe.gasp=N,pe.laugh=N+.32;break}},xe=!1;return{back:r,front:a,U:o,far:_,ground:Ne,loop:i,beams:Ye,dust:le,crowd:k,frontRow:J,E:pe,event:ie,set(U){J.userData.off=U&&U.front===!1,Ye.visible=!(U&&U.beams===!1),le.visible=!(U&&U.dust===!1),Ne.soft.value=U&&U.soft||0},begin(){w=0},spot(U,$,N,K,fe,Ie){w<he&&fe>.01&&(j.setXYZ(w,U,Ie===void 0?t.floor:Ie,$),X.setXYZ(w++,N,K,fe))},end(){Y.instanceCount=w,D.visible=w>0,j.needsUpdate=X.needsUpdate=!0},glow(U,$){let N=U?o.fire2.value:o.fire.value;$?N.set(($[0]-t.hero)/t.S,($[1]+10-t.floor)/t.S,0,U?.24*$[3]:.3*$[3]):N.w=0},follow(U){let $=t.S,N=t.floor,K=t.eyeX,fe=(t.D+214*$)/t.D/$,Ie=(K-t.left)*fe+12,H=(t.right-K)*fe+12;xe=U.calm,o.at.value.set(t.hero,N,$),r.scale.setScalar($),r.position.set(K,N,0);let Le=K/$,Re=Math.floor((Le-Ie+Xt/2)/Xt);v=Math.min(Tn,Math.floor((Le+H+Xt/2)/Xt)-Re+1);for(let[lt,yt]of d)lt.count=yt*v;ye.instanceCount=te.length*v,i.position.x=Re*Xt-Le,_.off.value=Le*12e-5+.02,G.position.set(Math.floor(t.hero/oe)*oe,N,65*$),G.scale.set(1,1,1),Ye.position.x=t.hero/$-Le,_e.uniforms.px.value=t.px*.36*$*1.6;let ze=Math.max(T(R("cheer"),.12,pe.big*.8,pe.big*1.25),0),He=Math.max(T(R("fear"),.1,.55,.9),T(R("gasp"),.05,.25,.45)),We=T(R("laugh"),.1,.9,1.3),Be=R("wave");o.mood.value.set(xe?ze*.4:ze,He,We,Be>0&&Be<2.4&&!xe?Be*260-60-i.position.x+(t.left-K)/$*1.3:-999),o.flash.value=xe?0:ze},heads(U){let $=175*t.S,N=$/t.D,K=(t.top-t.bottom)*N,fe=(t.bottom-t.eye)*N,Ie=t.eye+(t.floor-t.eye)*t.D/(t.D-26*t.S),H=lM((Ie-t.bottom)/(t.top-t.bottom)*(t.upright?.7:.66),.02,.3),Le=(t.upright?.8:.72)*t.S;J.visible=!J.userData.off&&H*t.H>13,J.scale.set(Le,Le,1),J.position.set(t.eyeX+((t.left+t.right)/2-t.eyeX)*N,t.eye+fe+H*K-29*Le,t.D-$),J.material.uniforms.off.value=t.x/360/t.S,J.material.uniforms.warm.value=U||0},free(){for(let U of n)U.dispose()}}}var lM=(e,t,r)=>Math.min(r,Math.max(t,e));var Mu={};H1(Mu,{FACES:()=>jl,brush:()=>uM,canvas:()=>za,digits:()=>pM,drop:()=>_u,faces:()=>ql,fromCanvas:()=>fi,frontRow:()=>yu,made:()=>fs,noise:()=>cM,rnd:()=>nt,sawdust:()=>fM,sow:()=>Xl,strands:()=>hM,yarn:()=>dM});var Wl=7,Xl=e=>{Wl=e},nt=()=>(Wl=Wl*16807%2147483647,Wl/2147483647),fs=[],rp=e=>(fs.push(e),e),_u=e=>{if(!e)return;let t=fs.indexOf(e);t>=0&&fs.splice(t,1),e.dispose()},za=(e,t)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,[r,r.getContext("2d")]},fi=(e,t,r,a,i)=>{let n=new ff(e);return n.wrapS=r===!1?_a:yn,n.wrapT=a===!1?_a:yn,n.colorSpace=t?Ur:ja,n.anisotropy=i||1,rp(n)},ap=(e,t)=>{let r=new ro(e,t,t,sa);return r.wrapS=r.wrapT=yn,r.magFilter=hr,r.minFilter=Di,r.generateMipmaps=!0,r.needsUpdate=!0,rp(r)},ip=(e,t)=>{let r=Array.from({length:t*t},nt),a=i=>i*i*(3-2*i);return(i,n)=>{let s=i/e*t,o=n/e*t,c=Math.floor(s),l=Math.floor(o),h=a(s-c),d=a(o-l),u=(p,v)=>r[p%t+t*(v%t)];return(u(c,l)*(1-h)+u(c+1,l)*h)*(1-d)+(u(c,l+1)*(1-h)+u(c+1,l+1)*h)*d}},oo=(e,t,r)=>{let a=[];for(let i=0;i<r;i++)a.push(ip(e,t<<i));return(i,n)=>{let s=0,o=1,c=0;for(let l of a)s+=l(i,n)*o,c+=o,o*=.55;return s/c}},cM=()=>{let t=new Uint8Array(65536),r=oo(128,4,4),a=oo(128,8,3),i=ip(128,64),n=oo(128,4,3),s=o=>Math.max(0,Math.min(255,((o-.5)*1.7+.5)*255));for(let o=0;o<128;o++)for(let c=0;c<128;c++){let l=(o*128+c)*4;t[l]=s(r(c,o)),t[l+1]=s(a(c,o)),t[l+2]=i(c,o)*255,t[l+3]=s(n(c,o))}return ap(t,128)},hM=()=>{let t=new Uint8Array(262144),r=oo(256,8,3),a=4;for(let i=0;i<t.length;i+=4)t[i+3]=255;for(let i=0;i<256/a;i++)for(let n=0;n<256/a;n++){let s=(n+nt())*a,o=(i+nt())*a,c=.35+.65*nt(),l=nt(),h=1.5+nt()*1.5;for(let d=-4;d<=4;d++)for(let u=-4;u<=4;u++){let p=(Math.floor(s)+u+256)%256,v=(Math.floor(o)+d+256)%256,_=Math.floor(s)+u-s,g=Math.floor(o)+d-o,m=1-Math.sqrt(_*_+g*g)/h;if(m<=0)continue;let y=(v*256+p)*4,b=c*Math.min(1,m*1.7)*255;b>t[y]&&(t[y]=b,t[y+1]=l*255)}}for(let i=0;i<256;i++)for(let n=0;n<256;n++){let s=(i*256+n)*4,o=r(n,i);t[s+2]=Math.max(0,Math.min(255,((o-.5)*2+.5)*255)),t[s]*=.72+.4*Math.min(1,o*1.1)}return ap(t,256)},uM=()=>{let[t,r]=za(256,256);r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<900;a++){let i=nt()*256,n=nt()*256,s=30+nt()*120,o=nt()<.5?60:200;r.strokeStyle=`rgba(${o},${o},${o},${.05+nt()*.12})`,r.lineWidth=.6+nt()*1.8;for(let c of[0,-256,256])r.beginPath(),r.moveTo(n+c,i),r.quadraticCurveTo(n+c+s/2,i+nt()*5-2.5,n+c+s,i+nt()*3-1.5),r.stroke()}for(let a=0;a<160;a++){let i=nt()<.6?40:220;r.fillStyle=`rgba(${i},${i},${i},${.1+nt()*.3})`,r.beginPath(),r.ellipse(nt()*256,nt()*256,.5+nt()*2,.5+nt(),nt()*3,0,7),r.fill()}return fi(t,!1,!0,!0,2)},dM=()=>{let[t,r]=za(64,64);r.fillStyle="#404040",r.fillRect(0,0,64,64);for(let a=-2;a<5;a++)for(let i=0;i<9;i++){let n=a*32+i*3,s=Math.round(70+185*Math.sin(Math.PI*(i+.5)/9)*(.75+.25*nt()));r.strokeStyle=`rgb(${s},${s},${s})`,r.lineWidth=3,r.beginPath(),r.moveTo(-4,n-36),r.lineTo(68,n+36-4),r.stroke()}return fi(t,!1,!0,!0,2)},fM=()=>{let[t,r]=za(512,512),a=oo(512,4,5),i=r.createImageData(512,512);for(let s=0;s<512;s++)for(let o=0;o<512;o++){let c=a(o,s),l=(s*512+o)*4,h=.8+c*.4+(nt()-.5)*.1;i.data[l]=200*h,i.data[l+1]=146*h,i.data[l+2]=84*h,i.data[l+3]=255}r.putImageData(i,0,0);let n=["#f0cf95","#e8bd7c","#fbe3b4","#a56f38","#8a5a2c","#c98f50","#70451f"];for(let s=0;s<5200;s++){let o=nt()*512,c=nt()*512,l=1.2+nt()*nt()*6,h=.7+nt()*1.3,d=nt()*6.3;r.fillStyle=n[Math.floor(nt()*n.length)],r.globalAlpha=.35+nt()*.5;for(let u of[0,o>504?-512:512])r.save(),r.translate(o+u,c),r.rotate(d),r.fillRect(-l/2,-h/2,l,h),r.restore()}return r.globalAlpha=1,fi(t,!0,!0,!0,4)},jl=["calm","glad","afraid","dizzy","shut","sad","proud","soot"],ql=(e,t)=>{let[a,i]=t?[t,t.getContext("2d")]:za(1024,512);return Xl(77),jl.forEach((n,s)=>{i.save(),i.translate(s%4*256,Math.floor(s/4)*256),i.beginPath(),i.rect(0,0,256,256),i.clip();let o=n==="soot",c=e.skin;i.fillStyle=c,i.fillRect(0,0,256,256),i.translate(128,132),i.scale(1.5,1.5);let l=(p,v,_,g,m,y)=>{i.fillStyle=m,i.beginPath(),i.ellipse(p,v,_,g,y||0,0,7),i.fill()},h=(p,v,..._)=>{if(i.strokeStyle=p,i.lineWidth=v,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(_[0],_[1]),_.length===6)i.quadraticCurveTo(_[2],_[3],_[4],_[5]);else for(let g=2;g<_.length;g+=2)i.lineTo(_[g],_[g+1]);i.stroke()},d=n==="afraid"||o,u="#1c1216";if(!e.bird){l(0,29,40,21,"#fffaf0"),l(-30,-14,18,28,"#fffaf0"),l(30,-14,18,28,"#fffaf0");for(let p of[-1,1]){let v=i.createRadialGradient(p*58,14,2,p*58,14,21);v.addColorStop(0,"rgba(240,86,70,.95)"),v.addColorStop(.6,"rgba(240,96,80,.75)"),v.addColorStop(1,"rgba(240,110,90,0)"),i.fillStyle=v,i.fillRect(p*58-24,-10,48,48)}for(let p of[-1,1])i.fillStyle="#2b62c9",i.beginPath(),i.moveTo(p*30-7,-33),i.quadraticCurveTo(p*30,-60,p*30+7,-33),i.closePath(),i.fill(),i.beginPath(),i.moveTo(p*30-5,4),i.quadraticCurveTo(p*30,23,p*30+5,4),i.closePath(),i.fill()}if(e.bird)for(let p of[-1,1]){let v=i.createRadialGradient(p*50,10,2,p*50,10,18);v.addColorStop(0,"rgba(250,140,90,.6)"),v.addColorStop(1,"rgba(250,140,90,0)"),i.fillStyle=v,i.fillRect(p*50-24,-14,48,48)}if(o){i.fillStyle="rgba(96,88,86,.42)",i.fillRect(-90,-100,180,200);for(let[p,v,_,g]of[[-44,12,26,.8],[38,24,24,.75],[8,-56,34,.8],[-30,-52,24,.7],[54,-30,22,.7],[-62,-20,20,.75],[4,58,26,.7],[-14,24,13,.55]]){let m=i.createRadialGradient(p,v,_*.15,p,v,_);m.addColorStop(0,`rgba(82,78,80,${g})`),m.addColorStop(.6,`rgba(92,87,88,${g*.7})`),m.addColorStop(1,"rgba(100,95,95,0)"),i.fillStyle=m,i.fillRect(p-_,v-_,_*2,_*2)}i.globalAlpha=.4;for(let p=0;p<26;p++){let v=Math.sin(p*12.9)*.5*140,_=Math.sin(p*7.7+1)*.5*130;h("#5a5557",2+p%3,v,_,v+9+p%5*2,_-5-p%4)}i.globalAlpha=1}for(let p of[-1,1]){let v=p*30;if(n==="dizzy"){h(u,5,v-9,-23,v+9,-5),h(u,5,v+9,-23,v-9,-5);continue}if(n==="shut"){h(u,5,v-11,-12,v,p*0-22+18,v+11,-12);continue}if(n==="glad"){h(u,6,v-11,-9,v,-28,v+11,-9);continue}if(n==="proud"){l(v,-11,10.5,13,u),l(v+3,-15,3.4,4,"#fff"),i.fillStyle="#fffaf0",i.fillRect(v-13,-28,26,13),h(u,4.5,v-12,-15,v,-17,v+12,-14);continue}if(d){l(v,-13,15,20,u),l(v,-13,13,18,"#fffdf6"),l(v+1,-10,5.5,7,u),l(v+3,-13,1.8,2.4,"#fff");continue}l(v,-13,10.5,17,u),l(v+3,-20,3.6,5,"#fff"),l(v-3.5,-6,1.8,2.4,"rgba(255,255,255,.7)"),n==="sad"&&(i.fillStyle="#fffaf0",i.beginPath(),i.moveTo(v-14,-32),i.lineTo(v+14,-32),i.lineTo(v+14,p>0?-16:-26),i.lineTo(v-14,p>0?-26:-16),i.fill())}if(!e.bird)for(let p of[-1,1]){let v={afraid:-8,soot:-8,sad:-2,proud:-3,glad:-4}[n]||0,_={afraid:-5,soot:-5,sad:-7,proud:2,dizzy:-3}[n]||0;h("#4a2730",4,p*20,-46+v+_,p*31,-52+v,p*42,-45+v-_)}if(!e.bird){if(n==="glad"||n==="calm"||n==="proud"){let p=n==="glad"?34:29,v=n==="glad"?58:47;i.fillStyle="#b3141f",i.beginPath(),i.moveTo(-p,22),i.quadraticCurveTo(0,34,p,22),i.quadraticCurveTo(p*.72,v,0,v),i.quadraticCurveTo(-p*.72,v,-p,22),i.fill(),i.save(),i.clip(),i.fillStyle="#fff6ea",i.fillRect(-p,21,p*2,12),l(0,v+1,15,10,"#ef7a76"),i.restore(),h("#7c0f18",2.5,-p-3,19,-p,23,-p+4,24),h("#7c0f18",2.5,p+3,19,p,23,p-4,24)}d&&(l(0,37,15,17,"#b3141f"),l(0,39,11,13,"#5c0a12"),l(0,47,8,5,"#ef7a76")),n==="dizzy"&&(i.strokeStyle="#b3141f",i.lineWidth=7,i.beginPath(),i.moveTo(-28,34),i.bezierCurveTo(-16,22,-10,46,0,34),i.bezierCurveTo(10,22,16,46,28,34),i.stroke()),n==="shut"&&h("#b3141f",7,-24,32,0,42,24,32),n==="sad"&&h("#b3141f",7,-26,42,0,26,26,42)}i.restore()}),t?null:fi(a,!0,!1,!1,4)},pM=()=>{let[e,t]=za(512,64);t.fillStyle="#000",t.fillRect(0,0,512,64),t.fillStyle="#fff",t.font='900 58px "Trebuchet MS", "Arial Rounded MT Bold", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle";for(let r=0;r<10;r++)t.fillText(r,25.6+r*51.2,35);return fi(e,!1,!1,!1,4)},yu=()=>{let[r,a]=za(1024,256),[i,n]=za(1024,256),s=(d,u,p,v,_)=>{for(let g of[-1024,0,1024]){let m=d+g;if(m<-200||m>1224)continue;((b,x,L)=>{a.fillStyle=L,a.beginPath(),a.ellipse(m+b,u+x,p*.82,p,0,0,7),a.fill(),a.beginPath(),a.ellipse(m+b,u+p*2.25+x,p*1.75,p*1.45,0,0,7),a.fill(),v===1&&(a.beginPath(),a.arc(m+b-p*1.02,u-p*.2+x,p*.36,0,7),a.arc(m+b+p*1.02,u-p*.2+x,p*.36,0,7),a.fill()),v===2&&(a.beginPath(),a.ellipse(m+b,u-p*.7+x,p*1.35,p*.24,0,0,7),a.fill(),a.fillRect(m+b-p*.68,u-p*1.5+x,p*1.36,p*.85)),v===3&&(a.beginPath(),a.arc(m+b,u-p*1.15+x,p*.42,0,7),a.fill()),v===4&&(a.beginPath(),a.moveTo(m+b-p*.62,u-p*.62+x),a.lineTo(m+b+p*.1,u-p*2+x),a.lineTo(m+b+p*.66,u-p*.62+x),a.fill())})(0,1,"#150a13")}},o=[[50,8,25,0],[128,30,19,3],[196,10,24,2],[276,34,18,1],[340,6,25,0],[420,24,21,4],[500,8,25,1],[574,32,19,3],[646,10,24,0],[724,28,20,4],[800,6,26,2],[880,30,19,1],[956,12,24,3]];for(let d of o)s(d[0],88+d[1],d[2],d[3],["#ff9a4a","#e07a3c","#ffae5c","#c8603c"][d[0]%4]);let c=(d,u,p,v)=>{u.globalCompositeOperation="lighter",u.globalAlpha=1/p;for(let _=0;_<p;_++){let g=v*Math.sqrt((_+.5)/p),m=_*2.39996;for(let y of[-1024,0,1024])u.drawImage(d,y+Math.cos(m)*g,Math.sin(m)*g)}},[l,h]=za(1024,256);return c(r,h,16,8),c(l,n,16,7),fi(i,!0,!0,!1,1)};var or=1024,Vi=256,je=null,pi=[250,770],Gi=(...e)=>{let t=je.createLinearGradient(0,80,0,200);e.forEach((r,a)=>t.addColorStop(a/(e.length-1),r)),je.fillStyle=t,je.fillRect(0,0,or,Vi)},Ot=(e,...t)=>{je.fillStyle=e,je.beginPath();for(let r=0;r<t.length;r+=2)je[r?"lineTo":"moveTo"](t[r],t[r+1]);je.closePath(),je.fill()},et=(e,t,r,a,i)=>{je.fillStyle=e,je.fillRect(t,r,a,i)},rr=(e,t,r,a,i)=>{je.fillStyle=e,je.beginPath(),je.ellipse(t,r,a,i===void 0?a:i,0,0,7),je.fill()},mi=(e,t,r,a)=>{let i=je.createRadialGradient(t,r,0,t,r,a);i.addColorStop(0,e),i.addColorStop(1,e.replace(/[\d.]+\)$/,"0)")),je.fillStyle=i,je.fillRect(t-a,r-a,2*a,2*a)},$r=(e,t,r,a,i)=>{je.fillStyle=a,je.beginPath(),je.moveTo(0,Vi);for(let n=0;n<=or;n+=8){let s=n/or*Math.PI*2;je.lineTo(n,e-t*(.5+.28*Math.sin(s*r+i)+.22*Math.sin(s*(r*2+1)+i*2.3)))}je.lineTo(or,Vi),je.fill()},np=(e,t,r,a)=>{for(let[i,n,s]of t)for(let o of[-or,0,or])Ot(r,i+o-s,e,i+o-s*.3,e-n*.62,i+o,e-n,i+o+s*.35,e-n*.55,i+o+s,e),a&&Ot(a,i+o-s*.2,e-n*.74,i+o,e-n,i+o+s*.2,e-n*.76,i+o+s*.08,e-n*.7,i+o-s*.02,e-n*.8,i+o-s*.1,e-n*.68)},lo=(e,t,r,a,i)=>{let n=je.createLinearGradient(0,e,0,Vi);n.addColorStop(0,t),n.addColorStop(1,r),je.fillStyle=n,je.fillRect(0,e,or,Vi-e);for(let s=0;s<i;s++)je.fillStyle=a,je.globalAlpha=.2+nt()*.6,je.fillRect(nt()*or,e+1+nt()*nt()*50,6+nt()*36,1.5);je.globalAlpha=1},An=(e,t,r,a)=>{je.fillStyle=e;for(let i=0;i<t;i++){let n=nt()*or,s=r+nt()*(a-r),o=14+nt()*16;for(let c=0;c<7;c++)for(let l of[-or,0,or])je.beginPath(),je.ellipse(n+l+(c-3)*o,s+nt()*4,o*1.3-Math.abs(c-3)*3,2.5+nt()*3,0,0,7),je.fill()}},sp=e=>{for(let t=0;t<e;t++)et(`rgba(255,244,214,${.3+nt()*.7})`,nt()*or,60+nt()*100,1.6,1.6)},mM=(e,t,r,a,i,n)=>{for(let s=5;s+5<a;s+=9)for(let o=4;o+4<r;o+=8)nt()<n&&et(nt()<.8?i:"#fff1c8",e+o,t+s,3.4,4.6)},Rn=(e,t,r,a,i,n,s,o)=>{et(i,e,t-a,r,a+3),et("rgba(20,10,40,.22)",e+r*.68,t-a,r*.32,a+3),n&&Ot(n,e-3,t-a,e+r/2,t-a-9,e+r+3,t-a),mM(e,t-a,r,a,s,o===void 0?.45:o)},gM=(e,t,r,a,i,n,s)=>{for(let o=0;o<or;){let c=22+nt()*30;Rn(o,e,c,i+nt()*(n-i),t[Math.floor(nt()*t.length)],nt()<.7?r[Math.floor(nt()*r.length)]:null,a,s),o+=c+(nt()<.25?12:0)}},xu=(e,t,r,a)=>{je.strokeStyle=a,je.lineWidth=4,je.beginPath(),je.moveTo(e,t),je.quadraticCurveTo(e+4,t-r/2,e+1,t-r),je.stroke(),je.lineWidth=3.4;for(let i=0;i<9;i++){let n=i/9*6.28;je.beginPath(),je.moveTo(e+1,t-r),je.quadraticCurveTo(e+Math.cos(n)*13,t-r+Math.sin(n)*7-7,e+Math.cos(n)*22,t-r+Math.sin(n)*8+6),je.stroke()}},gi=(e,t,r,a,i)=>{Ot(a,e-16*r,t-5*r,e+17*r,t-6*r,e+11*r,t,e-12*r,t),i?(et("#6b5548",e-.8,t-40*r,1.8,35*r),Ot(i,e+2*r,t-39*r,e+16*r,t-8*r,e+2*r,t-8*r),Ot("#ffe9c9",e-2*r,t-34*r,e-12*r,t-8*r,e-2*r,t-8*r)):(et("#fff3dc",e-8*r,t-14*r,13*r,9*r),et("#4a3a44",e-5*r,t-12*r,3*r,4*r),et("#7a5a44",e+7*r,t-22*r,1.6,17*r))},op=(e,t,r,a,i,n)=>{et(i,e-r/2,t-a,r,a);for(let s=0;s<r/8;s++)et(i,e-r/2+s*8,t-a-5,5,6);for(let s of[-.5,-.12,.26,.5]){let o=e+s*r-7;et(i,o,t-a*1.45,15,a*1.45),et(n,o+9,t-a*1.45,6,a*1.45);for(let c=0;c<3;c++)et(i,o+c*5.5,t-a*1.45-5,4,6);et("#3a2430",o+5,t-a*1.2,3,7)}},bu=e=>{for(let t=0;t<e;t++){je.strokeStyle="#fff6e6",je.lineWidth=5,je.lineCap="round";let r=t?-9:8;je.beginPath(),je.moveTo(34+t*128,32+r),je.quadraticCurveTo(50+t*128,24-r*.3,64+t*128,36),je.quadraticCurveTo(78+t*128,24-r*.3,94+t*128,32+r),je.stroke()}},ps=(e,t,r)=>{let a=e*128+64;Ot(t,a,4,a+17,22,a,46,a-17,22),Ot(r,a,4,a+17,22,a,22),Ot(r,a,46,a-17,22,a,22),je.strokeStyle=r,je.lineWidth=2.5,je.beginPath(),je.moveTo(a,46),je.quadraticCurveTo(a+9,52,a-2,60),je.stroke()},wu=(e,t,r)=>{let a=e*128+64;rr(t,a,24,22,21),je.save(),je.beginPath(),je.ellipse(a,24,22,21,0,0,7),je.clip();for(let i of[-1,0,1])rr(r,a+i*15,24,3.6,22);rr("rgba(255,240,210,.35)",a-9,14,8,7),je.restore(),Ot(t,a-15,38,a+15,38,a+5,50,a-5,50),et("#6a4028",a-5,53,10,8),et("#e8c090",a-5,49,1,5),et("#e8c090",a+4,49,1,5),rr("#ffcf6a",a,50,2.4)},Yl=[{id:"izmir",roof:["#89192a","#b59778"],wall:"#a3142a",drape:"#7d0f1f",fly:[[0,1,.1,.5,.5,.012,.01],[0,1,.45,.44,.4,.015,.012],[0,1,.8,.52,.45,.01,.01]],paint(){Gi("#123a6b","#1f6b93","#3f9aa6","#d9a98a","#ffcb8c"),An("rgba(255,170,130,.35)",12,108,160),mi("rgba(255,214,150,.75)",520,184,90),$r(188,34,2,"#7f6684",1),$r(190,16,3,"#5f5478",3),lo(186,"#f0b87e","#1b4a66","#ffe0a8",90),et("#3a2f49",0,194,or,70),gM(196,["#40375a","#4c3e60","#343858","#5a4562"],["#84444c","#6e3a48"],"#ffd782",12,34);for(let e of pi){et("#2c2440",e-60,190,120,12),mi("rgba(255,205,130,.5)",e,150,60);let t="#e2c7a6",r="#a98a7e";et(t,e-21,168,42,28),et(r,e+11,168,10,28),et("#5a3a48",e-6,176,12,20),et(t,e-13,138,26,32),et(r,e+6,138,7,32),et(t,e-16,134,32,5),et(t,e-9,118,18,18),et(r,e+4,118,5,18),rr("#fff6cf",e-1,127,6.4),et("#5a3a44",e-1.6,122,1.8,6),et("#5a3a44",e-1.6,126,5,1.8),je.fillStyle=t,je.beginPath(),je.moveTo(e-11,118),je.quadraticCurveTo(e,100,e+11,118),je.fill(),et(t,e-1,102,2.4,9);for(let a of[-22,17])et(t,e+a,158,5,12),Ot(t,e+a-1,158,e+a+2.5,152,e+a+6,158);for(let a of[-92,-48,44,88,130])xu(e+a,200,44+a*7%13,"#16343a")}for(let e=18;e<or;e+=64)et("#2a2036",e,176,2.6,24),mi("rgba(255,214,140,.7)",e+1,175,11),rr("#fff0c4",e+1,175,3)},cells(){bu(2)}},{id:"antalya",roof:["#1d4f9e","#d8c7a0"],wall:"#1f5a9c",drape:"#123c80",low:[.045,.05,.085],high:[.09,.13,.2],bounce:[.36,.24,.14],haze:[.075,.09,.13],rim:"#a9c8ff",sky:["#6f86c8","#7a4a24",.62],beam:[1,.8,.52],key:"#ffdcaa",fly:[[2,-1,.05,.3,.55,.006,.002],[3,-1,.5,.285,.7,-.004,.002],[0,1,.8,.5,.4,.014,.012]],paint(){Gi("#2f7fd0","#57aee6","#a8dcef","#e8f4e6"),An("rgba(255,255,255,.75)",9,108,140),np(186,[[60,74,120],[190,58,90],[330,84,130],[520,66,120],[690,88,130],[850,62,110],[960,78,90]],"#7f8fc4","rgba(255,255,255,.75)"),$r(188,26,3,"#56809a",2),lo(180,"#8fe0dc","#1c8aa8","#ffffff",130);for(let e of pi){Ot("#caa474",e-130,210,e-122,170,e-60,164,e+6,168,e+24,184,e+34,210),Ot("#e6c694",e-130,210,e-122,170,e-104,168,e-112,210);for(let[t,r,a]of[[-118,26,22],[-88,24,30],[-60,28,20],[-28,22,26]])Rn(e+t,170,r,a,"#fbeed2","#d5603a","#4f7ea0",.8);et("#f4e6c8",e+52,156,15,44),et("#d9523c",e+52,166,15,8),et("#d9523c",e+52,182,15,7),et("#cbb48c",e+62,156,5,44),et("#fff6d0",e+54,144,11,12),Ot("#c8452f",e+49,145,e+59.5,132,e+70,145),et("#b99c70",e+34,194,60,10),gi(e+116,204,.9,"#8a4a34","#ffffff"),gi(e+180,199,.65,"#355a7a","#ffd9a0"),xu(e-140,206,46,"#2f6a4a"),xu(e-8,172,34,"#2f6a4a")}},cells(){bu(2),je.translate(320,0),gi(0,60,1.3,"#7a3f34","#fff"),je.translate(128,0),gi(0,60,1.4,"#2f5a80")}},{id:"kapadokya",roof:["#5b2a72","#d6b48c"],wall:"#6b2f86",drape:"#4c1c63",low:[.05,.03,.07],high:[.12,.07,.12],bounce:[.34,.2,.13],haze:[.1,.06,.1],rim:"#ffb0a0",sky:["#a06a9c","#7a4028",.55],beam:[1,.74,.5],key:"#ffd0a0",fly:[[0,-1,.17,.5,.95,.0016,.02],[1,-1,.4,.42,.7,.0012,.016],[2,-1,.72,.52,.85,.0014,.02]],paint(){Gi("#5a5aa0","#a874b0","#f0a0a0","#ffcfa0","#ffe8b8"),mi("rgba(255,238,190,.95)",505,178,110),rr("#fff6da",505,180,12),An("rgba(255,214,190,.5)",9,108,150),$r(184,40,2,"#b98aa8",1),$r(190,26,3,"#a8788c",4);for(let t of[30,420,640,960])for(let r=0;r<3;r++)vM(t+r*34,118+r*13+t%17,["#d8504a","#e8b04a","#4a7ac0"][(r+(t>>5))%3]);$r(204,18,4,"#c98f72",2);let e=(t,r)=>{Ot("#e6b58c",t-17*r,208,t-6*r,208-50*r,t+7*r,208-50*r,t+20*r,208),Ot("#b97f68",t+3*r,208,t+2*r,208-50*r,t+7*r,208-50*r,t+20*r,208),Ot("#7c4a44",t-13*r,208-47*r,t-3*r,208-66*r,t+5*r,208-66*r,t+15*r,208-47*r),Ot("#5e3438",t+3*r,208-47*r,t+5*r,208-66*r,t+15*r,208-47*r);for(let[i,n]of[[-3,26],[5,14],[-8,12]])rr("#4a2a34",t+i*r,208-n*r,3*r,4*r),nt()<.6&&rr("#ffd27a",t+i*r,208-n*r+1,1.8*r,2.4*r)};for(let t of pi)for(let[r,a]of[[-150,.9],[-104,1.15],[-60,1.3],[-18,1.5],[34,1.25],[78,1.4],[126,1],[170,1.2]])e(t+r,a)},cells(){wu(0,"#e0453a","#fff0d0"),wu(1,"#f0b23a","#d8553a"),wu(2,"#3f78c8","#fff0d0")}},{id:"mardin",roof:["#1f6b4e","#cfa56a"],wall:"#1d6a52",drape:"#0f4a38",low:[.05,.025,.04],high:[.11,.06,.06],bounce:[.4,.21,.09],haze:[.1,.05,.05],rim:"#ff9a6a",sky:["#a8604c","#7a3a18",.5],beam:[1,.68,.34],key:"#ffc888",fly:[[0,-1,.14,.47,.6,0,.02],[1,-1,.42,.5,.5,0,.026],[2,-1,.68,.46,.6,0,.022]],paint(){Gi("#3a2a66","#8a3f78","#e0604a","#ff9a3f","#ffd27a"),mi("rgba(255,220,130,.9)",510,186,120),rr("#fff0b8",510,190,15),An("rgba(255,150,90,.45)",10,106,150),$r(192,14,3,"#a85a4a",1),et("#7a3f3c",0,194,or,70);for(let e of pi){Ot("#a8653f",e-170,220,e-112,176,e-60,150,e-22,138,e+40,138,e+84,156,e+136,180,e+180,220),et("#8a5238",e-34,124,80,16);for(let t=0;t<9;t++)et("#8a5238",e-34+t*9.4,119,5.4,6);for(let t=0;t<4;t++){let r=158+t*15,a=46+t*34;for(let i=e-a;i<e+a-14;){let n=17+nt()*13;Rn(i,r,n,13+nt()*6,t%2?"#f0c58c":"#e2ad70",null,"#ffe9a0",.75),et("#fbe0ae",i,r-15,n,2),i+=n+1}}for(let[t,r]of[[-70,56],[58,48]])et("#f6d29c",e+t,178-r,9,r),et("#c08a5c",e+t+6,178-r,3,r),et("#fbe0ae",e+t-2,178-r*.62,13,3),rr("#f6d29c",e+t+4.5,178-r,5.6,6.6),et("#f6d29c",e+t+3.6,178-r-13,2,9)}},cells(){ps(0,"#e8303a","#ffd24a"),ps(1,"#2f7fd0","#ffffff"),ps(2,"#ffc22e","#d8304a")}},{id:"van",roof:["#16265e","#8fb0d8"],wall:"#1f3f8c",drape:"#142a66",low:[.02,.028,.075],high:[.025,.06,.15],bounce:[.27,.2,.15],haze:[.025,.04,.1],rim:"#86c0ff",sky:["#3f64b8","#4a3424",.5],beam:[.72,.82,1],key:"#ffe0b4",bulbs:[.9,.5,.2],fly:[[0,1,.3,.33,1.15,0,0],[2,-1,.6,.27,.6,.004,.002],[2,-1,.95,.265,.45,.003,.002]],paint(){Gi("#0b1a4a","#1c3f8c","#3f78c8","#9ac0e0","#f0c8a8"),sp(110),np(186,[[70,40,120],[470,82,190],[980,36,100]],"#5a78b8","#eef6ff"),$r(188,12,3,"#3f5a96",2),lo(180,"#7fa8d8","#12306c","#d8ecff",150);for(let e of pi){Ot("#4a4468",e-130,206,e-112,176,e-62,160,e+20,156,e+66,176,e+92,206),Ot("#6e6488",e-120,206,e-108,178,e-62,161,e-10,158,e-60,180),op(e-28,162,84,17,"#a898a8","#7a6c88"),et("#ffd88a",e-40,152,4,5),et("#ffd88a",e+2,150,4,5),mi("rgba(255,210,130,.5)",e-20,150,36);for(let t=0;t<6;t++)Rn(e+92+t*24,200,19,11+t*5%8,"#4a5688","#38406c","#ffd98a",.8)}},cells(){for(let e=0;e<2;e++){let t=e*128+64;rr("#f4f0ec",t+6,48,25,17),rr("#fffdf8",t-8,27,19,17),Ot("#fffdf8",t-26,20,t-23,0,t-8,13),Ot("#fffdf8",t+10,20,t+7,0,t-8,13),Ot("#f0a8a8",t-22,14,t-21,5,t-14,12),Ot("#f0a8a8",t+6,14,t+5,5,t-2,12),rr("#4aa8ff",t-15,26,5,5.6),rr("#ffb02e",t-1,26,5,5.6),et("#1a1420",t-16,21,2,10),et("#1a1420",t-2,21,2,10),rr("#f08a8a",t-8,34,2.4,1.8),je.strokeStyle="#f4f0ec",je.lineWidth=9,je.lineCap="round",je.beginPath(),je.moveTo(t+28,52),je.quadraticCurveTo(t+48,44,t+(e?36:48),20),je.stroke()}je.translate(320,0),gi(0,60,1.2,"#26305c","#e8f0ff")}},{id:"trabzon",roof:["#0f6a68","#d8cba4"],wall:"#11706a",drape:"#0a4c4a",low:[.04,.05,.055],high:[.075,.1,.11],bounce:[.33,.22,.13],haze:[.07,.085,.09],rim:"#bcd8e0",sky:["#7a98a4","#5a4426",.58],beam:[.95,.84,.6],key:"#ffd9a6",rain:1,fly:[[2,-1,.2,.27,.6,.003,.004],[3,-1,.55,.255,.7,-.003,.004],[0,1,.8,.5,.36,.012,.014]],paint(){Gi("#5f7888","#8aa4ae","#b4c8c8","#d8e0cc"),An("rgba(235,242,240,.55)",16,106,150),$r(180,74,2,"#5a8878",1),An("rgba(230,240,236,.5)",8,138,158),$r(190,62,3,"#3f7a54",3),je.fillStyle="#6fae5a";for(let e=0;e<260;e++){let t=nt()*or;je.globalAlpha=.5,je.fillRect(t,160+nt()*30,14+nt()*16,2.2)}je.globalAlpha=1,$r(200,26,2,"#2f6a44",5);for(let e of pi)for(let[t,r,a,i,n,s]of[[-140,176,24,20,"#f4e4c4","#c04a34"],[-100,186,26,26,"#e0b48a","#a03a30"],[-66,178,24,22,"#fff0d8","#c8553a"],[-34,190,28,36,"#f0d8b0","#b8402f"],[0,190,24,28,"#d8a884","#8c3230"],[30,188,28,40,"#fff0d8","#c04a34"],[66,180,24,22,"#e8c8a0","#a03a30"],[100,188,26,28,"#f4e4c4","#c8553a"],[140,172,24,20,"#fff0d8","#b8402f"]])Rn(e+t,r,a,i,n,s,"#ffd070",.75);lo(192,"#7fa8a4","#2a6468","#e8fff8",120);for(let e of pi)et("#7a6a5c",e-90,192,170,6),gi(e-70,208,.9,"#c83a34"),gi(e+60,210,1,"#2f6aa8")},cells(){bu(2),je.translate(320,0),gi(0,60,1.5,"#d8703a"),je.translate(128,0),gi(0,60,1.4,"#2f7a88")}},{id:"ankara",roof:["#8c1f2c","#5a8a68"],wall:"#8c2036",drape:"#6d1220",low:[.04,.026,.07],high:[.07,.055,.125],bounce:[.34,.19,.11],haze:[.065,.045,.095],rim:"#b89aff",sky:["#6a5aa8","#6a3a20",.48],beam:[1,.74,.5],key:"#ffd2a0",fly:[[0,-1,.12,.49,.6,0,.024],[1,-1,.38,.5,.5,0,.02],[2,-1,.9,.48,.55,0,.026]],paint(){Gi("#2a2460","#5f4a98","#b878a8","#f0a890","#ffd6a0"),An("rgba(255,190,190,.4)",12,108,156),$r(186,26,2,"#7a5f98",2),$r(196,20,3,"#5c4678",1);for(let e=0;e<130;e++)et("#ffd88a",nt()*or,180+nt()*20,2.4,2.4);for(let e of pi){Ot("#7a5458",e-150,220,e-92,172,e-46,154,e+56,154,e+100,176,e+156,220),op(e+4,158,98,17,"#d8b08c","#a87c70"),et("#e8d8c0",e+3,108,2.4,28),Ot("#e8303a",e+5,108,e+25,112,e+5,122),mi("rgba(255,190,120,.45)",e,148,60);for(let t=0;t<3;t++)for(let r=0;r<6+t*2;r++)Rn(e-74-t*26+r*25,176+t*14+r%2*2,21,14,r%3?"#fbe6c8":"#e0b894",r%2?"#b84a3a":"#8c3238","#ffd98a",.75)}},cells(){ps(0,"#3fa0a0","#fff0c0"),ps(1,"#e8303a","#fff0c0"),ps(2,"#8a5ad0","#ffd24a")}},{id:"istanbul",roof:["#7c1020","#c8963f"],wall:"#8c1226",drape:"#6a0a1a",low:[.022,.02,.06],high:[.02,.035,.09],bounce:[.3,.17,.09],haze:[.02,.022,.06],rim:"#7a9aff",sky:["#30408c","#5a2e18",.4],beam:[1,.76,.46],key:"#ffcf94",fly:[[0,-1,.1,.265,.95,.007,.002],[0,-1,.62,.255,.7,-.005,.002],[0,1,.8,.5,0,.014,.012]],paint(){Gi("#060a2a","#101c54","#22387e","#4a4a92","#a8687c"),sp(170),mi("rgba(255,240,190,.5)",512,122,40),rr("#fff4cf",512,122,12),rr("#e8d6a8",508,119,2.6),rr("#e8d6a8",516,126,3.2),$r(188,26,2,"#1c2250",2);for(let e=0;e<260;e++)et(nt()<.7?"#ffcf72":"#fff0c4",nt()*or,172+nt()*18,2.4,2.4);lo(188,"#3a4286","#0c1240","#ffd88a",200);for(let e of pi){let t=e+120,r=e+226;je.strokeStyle="#8a8ab8",je.lineWidth=5;for(let a of[t,r])et("#a8a4c8",a-5,132,4,62),et("#a8a4c8",a+3,132,4,62),et("#a8a4c8",a-5,142,12,3),et("#a8a4c8",a-5,160,12,3),rr("#ff5a4a",a+1,130,2.6);et("#8a88b0",t-60,179,r-t+120,4.5);for(let a=t-60;a<=r+60;a+=5){let i=a<t?(a-t+60)/60:a>r?1-(a-r)/60:Math.pow(Math.abs((a-(t+r)/2)/((r-t)/2)),2),n=176-i*40;et(a%2?"#ffd27a":"#ff9ad0",a,n,2.6,2.6),a%3===0&&et("rgba(168,164,200,.6)",a,n,1,179-n)}et("#1c1838",e-100,196,150,20);for(let[a,i,n]of[[-92,24,26],[-66,22,36],[-42,20,24],[18,24,34],[42,20,24]])Rn(e+a,200,i,n,"#4a3c60","#2e2444","#ffd07a",.85);mi("rgba(255,190,110,.65)",e,150,60),et("#d8b08a",e-14,138,28,62),et("#f0cfa4",e-14,138,8,62),et("#a87c70",e+6,138,8,62);for(let[a,i]of[[-6,152],[4,164],[-6,176]])et("#ffe49a",e+a,i,4,7);et("#f0cfa4",e-17,134,34,5),et("#d8b08a",e-13,122,26,13);for(let a=0;a<4;a++)et("#ffe49a",e-11+a*6,124,4,9);Ot("#4a78b8",e-16,123,e,98,e+16,123),Ot("#33568c",e+3,123,e,98,e+16,123),et("#ffd27a",e-1,92,2.4,8)}},cells(){Ot("#1c1430",14,44,116,44,104,60,22,60),et("#e8303a",14,43,102,3),et("#fff6e2",22,30,84,13),et("#fff6e2",36,18,56,12);for(let t=0;t<9;t++)et("#ffd06a",25+t*9,33,5,6);for(let t=0;t<6;t++)et("#ffd06a",39+t*9,21,5,6);et("#e8303a",66,4,11,15),et("#ffd24a",66,9,11,4),rr("rgba(220,220,240,.5)",62,4,9,4)}}],vM=(e,t,r)=>{rr(r,e,t,7,7.4),Ot(r,e-5,t+5,e+5,t+5,e+1.6,t+10,e-1.6,t+10),et("#5a3428",e-1.6,t+11,3.2,2.6)},_M={low:[.03,.022,.055],high:[.03,.05,.105],bulb:[1,.476,.171],bulbs:[1,.348,.063],bounce:[.32,.184,.096],haze:[.04,.032,.07],beam:[1,.72,.42],rim:"#86a2ff",sky:["#46508c","#6a3a1c",.42],key:"#ffd49a",shade:[.7,.68,.7]},Su=null,lp=null,cp=()=>{let e=za(or,Vi+64);return lp=e[0],je=e[1],Su=fi(lp,!0,!0,!1,1),Su},hp=(e,t)=>{let r=-1;return{set:n=>{if(n=((n|0)%8+8)%8,n===r)return;r=n;let s=Object.assign({},_M,Yl[n]),o=e.U;Xl(41+n*13),je.setTransform(1,0,0,1,0,0),s.paint(),je.clearRect(0,Vi,or,64),je.save(),je.translate(0,Vi),s.cells(),je.restore(),Su.needsUpdate=!0,ki(o.roofA.value,s.roof[0]),ki(o.roofB.value,s.roof[1]),ki(o.wall.value,s.wall);for(let c of["low","high","bulb","bulbs","bounce","haze","beam"])ki(o[c].value,s[c]);ki(e.ground.shade.value,s.shade),ki(t.drape.uniforms.cloth.value,s.drape),t.rim.color.set(s.rim),t.key.color.set(s.key),t.sky.color.set(s.sky[0]),t.sky.groundColor.set(s.sky[1]),t.sky.intensity=s.sky[2],e.far.rain.value=s.rain||0},step:(n,s)=>{let o=Yl[r<0?0:r].fly,c=e.far.fly.value,l=e.far.cell.value;for(let h=0;h<3;h++){let d=o[h],u=s?0:n;c[h].set(((d[2]+u*d[5])%1+1)%1,d[3]+Math.sin(u*.5+h*2)*d[6],d[4],d[5]<0?-1:1),l[h].x=d[1]>=0&&Math.floor(u*3+h)%2?d[1]:d[0]}},get town(){return r}}};var co=[16,380,34,140,110,16,16],yM=co.reduce((e,t)=>e+t,0),Eu=12,Yb=new Ze,up=e=>{let t=new la;t.setAttribute("position",new Nt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let r=["place","shape","tint"].map(g=>{let m=new Ui(new Float32Array(yM*4),4);return m.setUsage(Ar),t.setAttribute(g,m),m});t.instanceCount=0;let a=new Zt({transparent:!0,depthWrite:!1,blending:Wh,blendEquation:Pi,blendSrc:Xh,blendDst:Ll,side:Kr,premultipliedAlpha:!0,uniforms:{noise:{value:e},time:mr,dust:{value:new Ze(.4,.26,.14)}},vertexShader:`
    attribute vec4 place; attribute vec4 shape; attribute vec4 tint; varying vec2 q; varying vec4 k; varying vec4 s; varying vec3 col; uniform float time;
    void main() {
      float kind = tint.w; vec4 c = viewMatrix * vec4(place.xyz, 1.); s = shape; k = vec4(place.w, shape.w, kind, 1.); col = tint.rgb; q = vec2(position.x, position.y * 2. - 1.);
      if (kind > .5 && kind < 1.5) { // flame: stands on its place, bends and breathes
        q = position.xy; vec3 up = normalize((viewMatrix * vec4(shape.z, 1., 0., 0.)).xyz), side = normalize(cross(up, vec3(0., 0., 1.)));
        float puff = .86 + .24 * sin(time * 9. + place.w * 40.) * sin(time * 5.3 + place.w * 17.);
        c.xyz += side * position.x * shape.x + up * (position.y - .1) * shape.y * puff; c.z += 1.5;
      } else if (kind > 2.5 && kind < 3.5) { // spark: its way follows from its number and the time alone
        float a = fract(time * shape.z + place.w), o = place.w * 91.7; k.w = (1. - a) * smoothstep(0., .08, a) * shape.w; vec3 p = place.xyz + vec3(sin(o) * 7. * a + sin(time * 3. + o) * 3. * a + a * 5., a * (26. + 34. * fract(o)), cos(o * 1.7) * 9. * a);
        c = viewMatrix * vec4(p, 1.); c.xy += q * shape.x * (1. - a * .55);
      } else if (kind > 3.5) { float a = shape.z, x = cos(a), y = sin(a); vec2 r = vec2(q.x * shape.x, q.y * shape.y); c.xy += vec2(r.x * x - r.y * y, r.x * y + r.y * x); }
      else c.xy += q * shape.xy;
      gl_Position = projectionMatrix * c;
    }`,fragmentShader:`
    varying vec2 q; varying vec4 k; varying vec4 s; varying vec3 col; uniform sampler2D noise; uniform float time; uniform vec3 dust;
    void main() {
      float kind = k.z; vec4 o = vec4(0.);
      if (kind < .5) { float r = length(q), a; if (s.z > 0.) { vec2 e = vec2(q.x * s.x / (s.z * .36 + 6.), q.y * s.y / s.z); float d = length(e) - 1.; a = exp(-d * d * 7.) * .8 + exp(-d * d * 1.7) * .3; a *= smoothstep(1., .35, r); } else a = pow(max(0., 1. - r), 2.4); o = vec4(col * a * k.y, 0.); }
      else if (kind < 1.5) {
        float y = q.y, h = k.x; vec4 a = textureLod(noise, vec2(q.x * .16 + h * 3.7, y * .30 - time * .62 + h * 1.9), 0.), b = textureLod(noise, vec2(q.x * .34 + h * 7.1, y * .62 - time * 1.25 + h * 5.3), 0.);
        float n = a.r * .62 + b.g * .38 - .5, x = q.x + n * 1.5 * y + (a.a - .5) * .9 * y * y, wide = .82 * sqrt(max(0., 1. - y)) * (.40 + .60 * smoothstep(0., .25, y)) + .02, body = 1. - abs(x) / wide, cut = body - y * .26 - (b.r - .32) * 1.05 * y, d = smoothstep(.0, .62, cut) * smoothstep(0., .12, y);
        if (d < .004) discard; float heat = clamp(cut * 1.15 + .34 - y * .62 + n * .7, 0., 1.3); // light only, nearly no cover: fire is seen through
        vec3 f = mix(vec3(.30, .018, .002), vec3(.78, .125, .008), smoothstep(.0, .42, heat)); f = mix(f, vec3(.96, .33, .028), smoothstep(.36, .74, heat)); f = mix(f, vec3(1.02, .56, .13), smoothstep(.74, 1.1, heat));
        o = vec4(f * d * k.y, d * .34 * min(1., k.y));
      } else if (kind < 2.5) { float t = textureLod(noise, q * .22 + k.x * 7., 0.).r, a = smoothstep(1., .1, length(q) + (t - .5) * .7) * k.y; o = vec4(col * dust * 2.5 * (.55 + .5 * t + q.y * .15) * a, a); }
      else if (kind < 3.5) { float a = smoothstep(1., .2, length(q)) * k.w; o = vec4(vec3(4., 1.5, .35) * a, 0.); }
      else if (kind < 4.5) o = vec4(col * (.55 + .5 * abs(s.w)) , 1.);
      else if (kind < 5.5) { float a = atan(q.y, q.x), r = length(q), e = .58 + .30 * cos(a * 5. - 1.57); float d = smoothstep(e, e - .16, r); if (d < .01) discard; o = vec4(col * (.75 + .5 * smoothstep(.6, 0., r)) * d * k.y, d * k.y); }
      else { float r = length(q); if (r > 1.) discard; float ring = smoothstep(.72, .78, r), l = .55 + .45 * q.y * .7 + .3 * smoothstep(.3, .0, abs(q.x + q.y * .5 - .2)); o = vec4(vec3(1., .60, .10) * (l + ring * .25), 1.); }
      gl_FragColor = o;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),i=new zt(t,a);i.frustumCulled=!1,i.renderOrder=6;let n=co.map(g=>new Float32Array(g*Eu)),s=co.map(()=>0),o=[],c=0,l=(g,m,y,b,x,L,S,f,M,E,A,C)=>{let z=s[g];if(z>=co[g])return;s[g]++;let F=n[g],O=z*Eu;F[O]=m,F[O+1]=y,F[O+2]=b,F[O+3]=x,F[O+4]=L,F[O+5]=S,F[O+6]=f,F[O+7]=M,F[O+8]=E,F[O+9]=A,F[O+10]=C,F[O+11]=g},h=Array.from({length:110},()=>({t:1,life:0})),d=0,u=["#e8262f","#ffc22e","#2f74ff","#ff6fae","#2fb36a","#fff3da"].map(g=>new Ze(g)),p=g=>{let m=Math.sin(g*127.1)*43758.5453;return m-Math.floor(m)},v={mesh:i,fires:o,begin(){s.fill(0),c=0;for(let g of _)g[3]=0},glow(g,m,y,b,x,L,S,f,M,E){l(0,g,m,y,0,b,x,L,S,f===void 0?1:f,M===void 0?.34:M,E===void 0?.07:E)},flame(g,m,y,b,x,L,S,f){l(1,g,m,y,b,x,L,S,f,1,1,1)},puff(g,m,y,b,x,L,S,f,M){L>.01&&l(2,g,m,y,b,x,x*.8,0,L,S===void 0?1:S,f===void 0?1:f,M===void 0?1:M)},spark(g,m,y,b,x,L,S){l(3,g,m,y,b,x,0,L,S,1,1,1)},star(g,m,y,b,x,L,S,f,M){l(5,g,m,y,0,b,b,x,L,S===void 0?1:S,f===void 0?.62:f,M===void 0?.12:M)},coin(g,m,y,b,x){l(6,g,m,y,0,b*Math.max(.12,Math.abs(Math.cos(x))),b,0,1,1,1,1)},fire(g,m,y,b){let x=_[c]||(_[c]=[0,0,0,0]);x[0]=g,x[1]=m,x[2]=y,x[3]=b,o[c++]=x},end(){o.length=c;let g=0,m=r[0].array,y=r[1].array,b=r[2].array;for(let x=0;x<co.length;x++){let L=n[x];for(let S=0,f=0;S<s[x];S++,g++,f+=Eu){let M=g*4;for(let E=0;E<4;E++)m[M+E]=L[f+E],y[M+E]=L[f+4+E],b[M+E]=L[f+8+E]}}t.instanceCount=g,i.visible=g>0;for(let x of r)x.clearUpdateRanges(),x.addUpdateRange(0,g*4),x.needsUpdate=!0},hoop(g,m,y,b,x,L,S,f){let M=Math.round(y*1.15),E=.6+y/100,A=-Math.sin(S||0),C=Math.cos(S||0),z=-1+(f||0);for(let F=0;F<M;F++){let O=F/M*Math.PI*2+b,B=Math.sin(O),W=Math.cos(O),k=((F*7.13+b*31)%1+1)%1,Z=Math.max(0,B),te=Math.max(0,-B);if(B<z)continue;let ae=f?Math.min(1,(B-z)*3+.12):1;v.flame(g+(k-.5)*2+A*W*(y+.6),m+B*(y+.6)-1,C*W*(y+.6),k+F*.137,(4.9+k*2.4+Z*1.8)*E,(13.5+k*6)*(1+Z*.62-te*.3)*ae*E,.1+L,x*(.58+.42*Math.abs(B)))}v.glow(g,m+3,0,y*1.6,y*1.8,y,.1*x),v.glow(g,m+y+4,0,40,34,0,.16*x);for(let F=0;F<22;F++){let O=F*2.39996+b,B=(F*.618+b)%1;v.spark(g+A*Math.cos(O)*y,m+Math.sin(O)*y,C*Math.cos(O)*y,B,.42+B*.45,.55+.4*B,x)}v.fire(g,m,y,x)},bowl(g,m,y,b,x,L){let S=x||4.6,f=L||17;for(let M=0;M<9;M++){let E=M*2.39996,A=M?S*Math.sqrt(M/9):0,C=(M*.618+y)%1;v.flame(g+Math.cos(E)*A,m-.5,Math.sin(E)*A+3,C+M*.31,S*.9+C*1.2,f*(.9-.26*A/S+C*.18),.05,b)}v.glow(g,m+6,3,32,30,0,.22*b);for(let M=0;M<7;M++){let E=(M*.618+y)%1;v.spark(g+(E-.5)*7,m+2,(E-.5)*6+3,E,.4+E*.3,.6+.3*E,b)}v.fire(g,m+8,0,.55*b)},throw(g,m,y,b,x,L,S){for(let f=0;f<m;f++){let M=h[d++%h.length],E=d*1.37;M.kind=g,M.t=0,M.life=g==="coin"?.8:2.6,M.x=y+(p(E)-.5)*x,M.y=b+p(E+1)*(g==="coin"?4:40),M.z=(p(E+2)-.4)*34,M.vx=(S||0)+(p(E+3)-.5)*(g==="coin"?70:40),M.vy=L*(.6+p(E+4)*.6),M.s=E,M.c=u[d%u.length]}},burst(g,m,y,b,x,L,S,f,M){for(let E=0;E<m;E++){let A=h[d++%h.length],C=d*1.37,z=E/m*6.283+p(C);A.kind=g,A.t=-p(C+5)*.03,A.s=C,A.k=M||null,A.x=y+(p(C)-.5)*L,A.z=x+(p(C+2)-.5)*16,A.y=b,g==="dust"?(A.life=.42+p(C+3)*.25,A.vx=(f||0)+(p(C+1)-.6)*S,A.vy=7+p(C+4)*12):(A.life=.5+p(C+3)*.2,A.vx=(f||0)+Math.cos(z)*S*(.6+p(C+1)*.7),A.vy=Math.sin(z)*S*(.6+p(C+1)*.7))}},live(g,m){for(let y of h){if(y.t>=y.life)continue;y.t+=g;let b=y.kind==="paper";if(y.kind==="dust"){let x=Math.max(0,y.t/y.life);y.x+=y.vx*g,y.vx*=1-3*g,y.y+=y.vy*g,v.puff(y.x,y.y+2,y.z,y.s%1,4+7*x,.3*(1-x)*Math.min(1,x*8),y.k?y.k[0]:.52,y.k?y.k[1]:.5,y.k?y.k[2]:.46);continue}if(y.kind==="star"){let x=Math.max(0,y.t/y.life);y.x+=y.vx*g,y.vx*=1-2.4*g,y.vy-=90*g,y.y+=y.vy*g,v.star(y.x,y.y,y.z+12,2.6*(1-x*.6),y.s+x*3,1-x*x,y.k?y.k[0]:void 0,y.k?y.k[1]:void 0,y.k?y.k[2]:void 0);continue}if(y.vy-=(b?34:300)*g,b&&(y.vy=Math.max(y.vy,-26-y.s%1*14),y.vx*=1-.8*g),y.x+=y.vx*g,y.y+=y.vy*g,y.y<m+.6&&(y.y=m+.6,y.vy=b?0:-y.vy*.4,y.vx*=.8),b){let x=y.t*7+y.s,L=Math.cos(x),S=Math.min(1,(y.life-y.t)*3);l(4,y.x+Math.sin(y.t*3+y.s)*3,y.y,y.z,0,1.15*S,Math.max(.15,Math.abs(L))*.85*S,Math.sin(y.t*2+y.s)*1.2,L,y.c.r,y.c.g,y.c.b)}else v.coin(y.x,y.y,y.z,2.2,y.t*11+y.s)}},clear(){for(let g of h)g.t=g.life=0},free(){t.dispose(),a.dispose()}},_=[];return v};var ba=Math.PI,ms="#b3122a",MM="#ffbf45",xM="#8a5230",Tu="#f3dcb0",qr=e=>e.map(t=>new tt(...t)),jr=(e,t)=>new sr(e.map(r=>new ne(r[0],r[1],0)),!1,"centripetal").getPoints(t||24).map(r=>new tt(Math.max(.01,r.x),r.y)),Qe=(e,t)=>Te(e,Object.assign({col:MM,rough:.28,metal:1},t)),Zl=(e,t)=>Te(e,Object.assign({col:xM,rough:.6},t)),fp=e=>{let t=new nr,r={},a=new dt,i=new pr,n=new ne,s=new ne,o=new ya,c=new Ze("#fff"),l=new Ze,h={group:t,many:r,owner:"kit",mat:e,add(p,v,_,g){if(r[p])return r[p];let m=new Ya(Array.isArray(v)?Wt(v):v,g&&g.mat||e,_||1);m.instanceMatrix.setUsage(Ar);for(let y=0;y<(_||1);y++)m.setColorAt(y,c);return m.instanceColor.setUsage(Ar),m.frustumCulled=!1,m.receiveShadow=!0,m.castShadow=!(g&&g.shadow===!1),m.count=0,m.visible=!1,m.userData.owner=h.owner,r[p]=m,t.add(m),m},put(p,v,_,g,m,y,b,x,L,S){let f=r[p];return!f||f.count>=f.instanceMatrix.count?-1:(a.compose(n.set(v,_,g),i.setFromEuler(o.set(m||0,y||0,b||0)),s.set(x||1,L||x||1,S||x||1)),f.setMatrixAt(f.count,a),f.userData.tinted&&f.setColorAt(f.count,c),f.count++)},tint(p,v,_,g,m,y,b,x,L,S,f){let M=h.put(p,_,g,m,y,b,x,L,S,f);if(M<0)return M;let E=r[p];return E.userData.tinted=!0,E.setColorAt(M,typeof v=="string"?u(v):v),M},begin(){for(let p in r)r[p].count=0},end(){for(let p in r){let v=r[p];v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.userData.tinted&&(v.instanceColor.needsUpdate=!0))}},sleep(p){for(let v in r){let _=r[v];_.userData.owner===p&&(_.count=0,_.visible=!1,_.geometry.dispose(),_.dispose())}},free(){for(let p in r)r[p].geometry.dispose(),r[p].dispose()}},d={},u=p=>d[p]||(d[p]=new Ze(p));return h},Jl=()=>{let e=qr([[39.2,-2],[39.5,-2.35],[41.6,-2.35],[42,-2],[42,2],[41.6,2.35],[39.5,2.35],[39.2,2],[39.2,-2]]),t=[Te(new At(e,56),{turn:[0,0,ba/2],col:"#fff",rough:.55,glow:.12,paint:(r,a,i)=>{let n=(a[0]*18%1+1)%1,s=.75+.25*Math.sin(a[0]*91)*Math.sin(a[0]*37);n<.62?(i[0]=.34*s,i[1]=.008,i[2]=.014):(i[0]=.62*s,i[1]=.36*s,i[2]=.09*s)}})];for(let r=0;r<18;r++)for(let a of[2.4,-2.4]){let i=(r/18+.034444444444444444)*ba*2;t.push(Qe(new Ve(.85,5,2),{at:[a,Math.cos(i)*40.6,Math.sin(i)*40.6]}))}return t},bM={0:[[-.3,.3],[-.3,-.3],[-.12,-.5],[.12,-.5],[.3,-.3],[.3,.3],[.12,.5],[-.12,.5],[-.3,.3]],1:[[-.18,.3],[.06,.5],[.06,-.5]],2:[[-.3,.28],[-.12,.5],[.14,.5],[.3,.28],[.24,.04],[-.3,-.5],[.32,-.5]],3:[[-.28,.4],[-.08,.5],[.16,.48],[.28,.26],[.16,.06],[-.05,.02],[.16,-.02],[.3,-.24],[.16,-.48],[-.08,-.5],[-.3,-.36]],4:[[.14,-.5],[.14,.5],[-.32,-.18],[.34,-.18]],5:[[.26,.5],[-.24,.5],[-.27,.06],[.1,.12],[.3,-.12],[.2,-.42],[-.06,-.5],[-.3,-.38]],6:[[.2,.46],[-.1,.4],[-.3,.02],[-.3,-.26],[-.12,-.5],[.14,-.5],[.3,-.24],[.14,.02],[-.1,.02],[-.28,-.16]],7:[[-.3,.5],[.3,.5],[-.06,-.5]],8:[[0,.04],[-.24,.22],[-.14,.48],[.14,.48],[.24,.22],[0,.04],[-.3,-.2],[-.16,-.5],[.16,-.5],[.3,-.2],[0,.04]],9:[[.28,.16],[.1,-.02],[-.14,-.02],[-.3,.24],[-.14,.5],[.12,.5],[.3,.26],[.3,-.02],[.1,-.4],[-.2,-.46]]},Au=(e,t,r,a,i,n,s)=>{let o=String(e),c={pos:[],nor:[],col:[],si:[],sw:[],aux:[],idx:[],uv:[]},l=new Ze(n),h=i*.085;return[...o].forEach((d,u)=>{let p=t+(u-(o.length-1)/2)*i*.82,v=bM[d];for(let _=1;_<v.length;_++){let g=p+v[_-1][0]*i,m=r+v[_-1][1]*i,y=p+v[_][0]*i,b=r+v[_][1]*i,x=Math.hypot(y-g,b-m),L=(y-g)/x*h,S=(b-m)/x*h,f=c.pos.length/3;c.pos.push(g-L-S,m-S+L,a,g-L+S,m-S-L,a,y+L+S,b+S-L,a+.01,y+L-S,b+S+L,a+.01);for(let M=0;M<4;M++)c.nor.push(0,0,1),c.col.push(l.r,l.g,l.b),c.si.push(s||0,0,0,0),c.sw.push(1,0,0,0),c.aux.push(.7,0,.1),c.uv.push(0,0);c.idx.push(f,f+1,f+2,f,f+2,f+3)}}),c};function*pp(e){let t={col:"#f0a02c",rough:.42,metal:.8},r=[Te(new Ge(32,33,10.4,48,1,!0),{at:[0,5.2,0],each:!0,rough:.6,paint:(s,o,c)=>{let l=Math.floor(o[0]*24+1e-6)%2;c[0]=l?.86:.4,c[1]=l?.62:.01,c[2]=l?.33:.022}}),Te(new Ge(33.4,33.4,1.6,44),{at:[0,11,0],...t}),Te(new Ge(32,32,.5,44),{at:[0,11.75,0],col:"#7c0f1f",rough:.95}),Te(new Ge(34,34,1.4,44),{at:[0,.8,0],...t}),Te(new st(22,.5,4,44),{at:[0,12,0],turn:[ba/2,0,0],col:"#ffb63c",rough:.6}),Te(new st(9,.5,4,30),{at:[0,12,0],turn:[ba/2,0,0],col:"#ffb63c",rough:.6})];for(let s=0;s<12;s++){let o=s/12*ba*2;r.push(Te(new Ve(1.5,9,6),{at:[Math.cos(o)*33,5.6,Math.sin(o)*33],col:"#ffc76a",rough:.4,glow:1.6}))}e.add("podium",r,2),yield,e.add("pole",[Te(new Ge(.8,.95,34,8),{at:[0,17,0],col:Tu,rough:.5}),Qe(new Ve(1.9,10,8),{at:[0,35,0]}),Qe(new Ge(2.6,3.2,1.4,12),{at:[0,.7,0]})],3),e.add("cloth",[Te(new ut(3.7,2,.35,1,1,1),{at:[1.8,0,0],col:"#fff",rough:.95})],12),yield,e.add("balloon",[Te(new At(jr([[.02,-7.6],[.9,-7.4],[2.6,-5.6],[4.7,-2.6],[5.8,.6],[5.5,3.6],[4,6],[1.9,7.3],[.02,7.6]],18),24),{col:"#fff",rough:.13,rep:.001}),Te(new Ge(.3,1.1,1.3,8),{at:[0,-8,0],col:"#ddd",rough:.3})],10);let a=new At(jr([[.02,-8.1],[4,-7.9],[7,-5],[7.5,-1.6],[6.4,1.6],[3.1,3.9],[2.7,4.7],[4.9,9.1],[3.9,8.8],[.02,6.8]],22),40),i=a.attributes.position,n=(s,o,c)=>{let l=Math.atan2(s,c),h=Math.min(1,Math.max(0,(o+4)/7));return Math.sin(l*9+Math.sin(o*.6)*.5)*h};for(let s=0;s<i.count;s++){let o=i.getX(s),c=i.getY(s),l=i.getZ(s),h=1+.085*n(o,c,l)+.03*Math.sin(Math.atan2(o,l)*2+c*.4);i.setXYZ(s,o*h,c,l*h)}a.computeVertexNormals(),e.add("purse",[Te(a,{turn:[0,ba,0],col:"#f2a127",rough:.86,rep:.35,glow:.1,paint:(s,o,c)=>{let l=.86+.2*n(...s)-(s[1]<-5?.12:0);c[0]*=l,c[1]*=l*l,c[2]*=l*l}}),Te(new st(2.95,.6,7,20),{at:[0,4.3,0],turn:[ba/2,0,0],col:"#c4142c",rough:.6}),Te(new st(2.6,.5,6,20),{at:[0,3.4,.3],turn:[ba/2+.2,0,0],col:"#a01024",rough:.6}),Qe(new Ge(2.7,2.7,.7,20),{at:[0,-2.4,7.3],turn:[ba/2-.12,0,0],col:"#ffc238"}),Qe(new st(2.7,.38,6,22),{at:[0,-2.4,7.6],turn:[-.12,0,0]}),Qe(new Ve(1,4,2),{at:[0,-2.4,7.7],size:[1.35,1.35,.5]})],5),e.add("cord",[Te(new Ge(.22,.22,1,5),{at:[0,.5,0],col:"#f3dcb0",rough:.8})],16,{shadow:!1}),yield,e.add("heap",[Te(new At(qr([[.02,.6],[2.5,1.4],[4.6,3.4],[6.4,3.2],[8.6,1.4],[10.6,.1]].reverse()),26),{col:"#c99655",rough:.95,rep:3,paint:(s,o,c)=>{let l=.82+.22*Math.sin(s[0]*2.1+s[2]*1.3)*Math.sin(s[2]*2.7-s[1]);c[0]*=l,c[1]*=l,c[2]*=l}})],1),e.add("slipper",[Te(new Ve(1,12,8),{size:[5.4,.9,2.4],col:"#c98a3a",rough:.8}),Te(new Ve(1,12,8,0,ba*2,0,ba/2),{at:[2,.2,0],size:[2.6,2.6,2.5],col:"#c4142c",rough:.6})],3),e.add("rose",[Te(new Ge(.32,.32,7,5),{at:[0,-3.5,0],col:"#2f7a3a",rough:.8}),Te(new Ve(1,5,4),{at:[1.3,-3.4,0],size:[1.6,.4,.9],turn:[0,0,.5],col:"#2f8a3a",rough:.8}),...[0,1,2,3].map(s=>Te(new st(1.7-s*.42,.85-s*.1,5,9),{at:[0,s*.55,0],turn:[ba/2+.2*s,.3*s,0],col:s%2?"#d3182a":"#a80f22",rough:.7}))],9),yield}var dp=40,mp=e=>{let t=[],r=[],a=0,i=(o,c)=>{t.push(o),a+=o.idx.length};for(let o=1;o<=dp;o++)r.push(a),i(Te(new ut(2.4,15,1.6),{at:[0,7.5,0],col:"#8a5a34",rough:.7})),i(Te(new ut(9,1.6,4),{at:[0,.8,0],col:"#6a4024",rough:.7})),i(Te(new ut(24,14,1.4),{at:[0,20,.6],col:"#7a4a28",rough:.6})),i(Te(new ut(21.4,11.4,.8),{at:[0,20,1.4],col:o===1?"#dba23e":"#b58f5e",rough:.85,paint:(c,l,h)=>{let d=.93+.1*Math.sin(c[1]*2.6+Math.sin(c[0]*.4+o)*1.5)-(Math.abs(c[0])>10||Math.abs(c[1])>5?.12:0);h[0]*=d,h[1]*=d,h[2]*=d}})),i(Au(o*10,0,20,2,7.8,o===1?"#7d0a1c":"#4d0a16"));r.push(a);let n=Wt(t),s=["signA","signB"].map(o=>{let c=n.clone();for(let l in n.attributes)c.setAttribute(l,n.attributes[l]);return c.setIndex(n.index),e.add(o,c,1,{shadow:!1})});return(o,c,l,h,d)=>{let u=c/10-1;u<0||u>=dp||(s[o].geometry.setDrawRange(r[u],r[u+1]-r[u]),e.put(o?"signB":"signA",l,h,d,0,0,0,.88,.88,.88))}};var wM=Math.PI,Hi="#f2b48e",gp=6,Kl=[-17,-4,38,46],cr=(e,t,r,a,i,n,s,o)=>Object.assign({e:[e,t,r,a,i,n],b:0,col:s,k:1.6},o),ha=(e,t,r)=>Object.assign({c:e,b:0,col:t,k:1},r),wa=e=>[1,-1].flatMap(e),ua=(e,t,r)=>Te(new Ve(e,16,12),Object.assign({at:t},r)),vp=(e,t,r)=>wa(a=>[ua(1.55,[r*a,e,t],{col:"#fffaf0",rough:.2}),ua(.85,[r*a+.25,e-.05,t+.95],{col:"#170f14",rough:.12}),ua(.28,[r*a+.55,e+.4,t+1.62],{col:"#ffffff",rough:.1,glow:1})]),_p={cell:.95,ao:3},Ru={mudur(e){let t="#c4142c",r=e?.7:0,a=[wt([cr(0,3,0,10.5,9,6.5,t,{k:4}),...wa(i=>[cr(7.6,9.6,0,4.4,4,5,t,{k:3})].map(n=>(n.e[0]*=i,n))),cr(0,5,4.3,3.6,8.6,3.3,"#fff6e6",{k:.5}),...e?[ha([8,8,2,3,11,4,9,2.6],t,{k:2}),ha([11,4,9,2.6,7.6,11.5,12.5,2.2],t),cr(7.4,13,13,2.1,1.9,2,"#fffaf0",{k:.5})]:[]],_p),wt([cr(0,20.4,0,7,6.7,6.6,Hi),...wa(i=>[cr(3.4*i,18.4,4.6,2.7,2.4,2.2,"#ee9a7c"),cr(7.1*i,20,-.4,1.3,2,1.1,Hi)]),cr(0,14.6,4,2.6,1.6,2.2,Hi)],{cell:.9,ao:2}),ua(1.75,[0,19.9,7.2],{col:"#e87a5c",rough:.45,size:[1,.9,1]}),wt(wa(i=>[ha([.6*i,17.7,7.4,1.35,4*i,16.7,6.9,1.35],"#2a1614"),ha([4*i,16.7,6.9,1.3,7.2*i,17.4,5.3,.95],"#2a1614"),ha([7.2*i,17.4,5.3,.9,8.8*i,19.4,4.3,.5],"#2a1614")]),{cell:.6,ao:.6}),ua(1.2,[0,15.7,6.3],{col:"#7a1622",size:[1.4,e?.9:.4,.7],rough:.5}),...vp(22.1,5.3,2.8),wt(wa(i=>[ha([1.4*i,24.4+r,6,.55,4.4*i,24.7+r*1.4,5.2,.7],"#2a1614")]),{cell:.5,ao:.4}),wt(wa(i=>[cr(6.3*i,22.6,-.6,1.6,3,3,"#2a1614")]),{cell:.8}),Te(new At(qr([[.02,25.2],[9.4,25.5],[9.9,26.1],[9.3,26.7],[6.2,26.6],[5.6,28],[6.1,36],[5.6,36.6],[.02,36.7]]),36),{col:"#191624",rough:.3}),Te(new Ge(5.95,5.85,2.1,36,1,!0),{at:[0,27.9,0],col:"#d3182a",rough:.6}),...wa(i=>[ua(1,[8.6*i,13,.4],{size:[3.7,1.1,3.9],col:"#ffbf45",metal:1,rough:.3}),...[-2.6,-1.3,0,1.3,2.6].map(n=>Qe(new Ge(.42,.5,1.9,7),{at:[8.6*i+n*i*.9,11.8,2.9+(2-Math.abs(n))*.35]})),ua(1,[1.9*i,12.6,6.6],{size:[1.9,1.35,.8],turn:[0,0,.2*i],col:"#15121c",rough:.4})]),ua(.8,[0,12.6,7.1],{col:"#d3182a"}),...[8.6,4.8,1].map(i=>Qe(new Ve(.75,10,8),{at:[0,i,7.5]}))];if(e){let i=new At(qr([[1.1,0],[1.5,.3],[2,4],[3.4,8.4],[5.8,11.6],[6.3,11.9],[6,12.2],[5.4,11.7],[3,8.4],[1.6,4],[.9,.4]]),28);a.push(Te(i,{at:[2.4,15.9,8.4],turn:[.55,0,-1.22],col:"#ffbf45",metal:.75,rough:.34,glow:.1}))}return a},kasketli(e){let t="#5f9a34",r=(n,s,o,c,l,h)=>{if(l[1]>l[0]*1.6){let d=(Math.abs((n+40)%3.4-1.7)<.42?1:0)+(Math.abs((s+40)%3.4-1.7)<.42?1:0);for(let u=0;u<3;u++)l[u]*=d===2?.35:d?.6:1}return h},a=(n,s,o)=>{if(Math.abs((n[0]+40)%2.6-1.3)<.35||Math.abs((n[2]+40)%2.6-1.3)<.35)for(let l=0;l<3;l++)o[l]*=.55};return[wt([cr(0,2,0,10,8.4,6.2,t,{k:4}),...wa(n=>[cr(7.2*n,7.4,0,3.9,3.7,4.6,t,{k:3})]),cr(0,4,4.2,2.9,7.6,2.9,"#fff1d6",{k:.5}),...e?[ha([8.4,5.6,2,3,11.4,4.4,7,2.6],t,{k:2}),ha([11.4,4.4,7,2.5,11.6,11,9,2.1],t)]:[ha([8.4,5.4,2,3,6.4,.4,7.6,2.5],t,{k:2}),ha([6.4,.4,7.6,2.4,-3,1.6,8.6,2.2],t),ha([-8.4,5.4,2,3,-6.6,-.6,7,2.5],t,{k:2})]],{..._p,cell:.7,paint:r}),wt([cr(0,16.8,0,6.7,6.6,6.3,Hi),...wa(n=>[cr(3.2*n,14.9,4.4,2.6,2.3,2.1,"#ea9c7e"),cr(6.8*n,16.6,-.4,1.3,1.9,1.1,Hi)]),...e?[cr(11.7,13.2,9.6,2.3,2.1,1.9,Hi,{k:.8}),ha([11.2,14,9.8,.85,11,18.6,9.9,.75],Hi,{k:.6})]:[cr(-4.4,2,9.4,2,1.9,1.8,Hi,{k:.6})]],{cell:.75,ao:2}),ua(2.05,[.2,16.3,6.8],{col:"#e07a5a",rough:.5,size:[1,.95,1]}),wt(wa(n=>[cr(1.9*n,13.6,6.6,2.4,1.35,1.3,"#5a3522",{k:.8}),cr(4*n,12.8,5.6,1.4,1.2,1,"#5a3522",{k:.8})]),{cell:.55,ao:.6}),ua(1.1,[0,11.9,5.7],{col:"#7a1622",size:[1.3,e?.8:.35,.7]}),...vp(18.9,5,2.7),wt(wa(n=>[ha([1.3*n,20.8+(n<0&&e?.7:0),5.7,.55,4.2*n,20.9,4.9,.65],"#5a3522")]),{cell:.5,ao:.4}),wt(wa(n=>[cr(6*n,18.6,-1,1.4,2.6,2.6,"#8b7a70")]),{cell:.8}),Te(new Ve(1,34,16),{at:[-.4,23.6,-.6],size:[8.6,3.5,8.6],turn:[.16,0,0],col:"#9a6236",rough:.95,paint:a}),Te(new Ge(6.7,6.9,1.7,30),{at:[0,21.6,0],col:"#7a4a28",rough:.95}),ua(1,[.3,21.6,6.6],{size:[6,.7,4],turn:[.28,0,0],col:"#8a5630",rough:.9}),ua(.9,[-.4,27,-.6],{size:[1,.6,1],col:"#7a4a28",rough:.95}),Te(new st(3.2,.9,8,20),{at:[0,10.4,1.6],turn:[wM/2+.2,0,0],col:"#fff1d6",rough:.9}),...[6.6,3].map(n=>ua(.6,[0,n,7.1],{col:"#8b8999",rough:.4}))]}};function*yp(e){let t={},r=[],a=new di,i=null,n=(l,h)=>{let d=e.scene.children.filter(u=>u!==l&&!u.isLight&&u.visible);for(let u of d)u.visible=!1;try{return h()}finally{for(let u of d)u.visible=!0}},s=l=>{a.left=l[0],a.right=l[0]+l[2],a.bottom=l[1],a.top=l[1]+l[3],a.near=1,a.far=900,a.position.set(0,0,400),a.updateProjectionMatrix(),a.updateMatrixWorld()},o=(l,h)=>{let d=new Ya(Wt(Ru[l](h)),e.mats.thing,1),u=e.Color;d.setMatrixAt(0,new dt().makeRotationY(.42)),d.setColorAt(0,new u("#fff")),d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,e.scene.add(d),e.engine.aim({x:0,hero:40,ground:260,sky:260,unit:2,upright:!0}),s(Kl);let p=n(d,()=>e.engine.shoot(a,Kl[2]*gp,Kl[3]*gp,.62));return e.scene.remove(d),d.geometry.dispose(),d.dispose(),p},c={BOX:Kl,use(l){i=l},*paint(){for(let l in Ru)for(let h of[0,1])t[l+h]=o(l,h),yield},portrait(l){if(Ru[l.who]){let _=l.who+(l.frame?1:0);return t[_]||(t[_]=o(l.who,l.frame?1:0))}if(!i)return null;let h=l.box||(l.who==="minnos"?[-32,-3,60,44]:[-13,-3,26,42]),d=l.scale||4,u=l.costume||"klasik",p=[l.who,l.pose,l.frame||0,u,h,d].join();if(t[p])return t[p];let v=i(l.who+"."+(l.pose||(l.who==="minnos"?"stand":"cheer")),l.frame||0,{costume:u,x0:h[0],y0:h[1],w:h[2],h:h[3],s:d,real:!0,more:l.more});return v?(t[p]=v,r.push(p),r.length>40&&delete t[r.shift()],v):null}};return yield,c}var gr=Math.PI,ho="#d3182a",Ja="#ffc23d",$l="#f4b48e",uo={klasik:{coat:"#ff8a12",sleeves:"#ff8a12",legs:"#1f58c4",shoes:ho,hands:"#fffaf0",hair:"#8d35b5"},kaptan:{coat:"#1d3f94",sleeves:"#1d3f94",legs:"#fff6e6",shoes:"#2a2026",hands:"#fffaf0",hair:"#e0651a"},asci:{coat:"#fff6e8",sleeves:"#fff6e8",legs:"#c4202c",shoes:"#6b6472",hands:$l,hair:"#5a3222"},kovboy:{coat:"#c0282e",sleeves:"#c0282e",legs:"#4f8fd8",shoes:"#6a3a20",hands:$l,hair:"#f2b32e"},tavuk:{coat:{col:"#fff8ea",fur:.9},sleeves:{col:"#fff8ea",fur:.8},legs:{col:"#fff4e0",fur:.7},shoes:"#ff8a1e",hands:{col:"#fff8ea",fur:.7},hair:"#fff8ea",skin:"#fffaf0",bird:1,keep:1},sihirbaz:{coat:"#8c2a78",sleeves:"#8c2a78",legs:"#6b6478",shoes:"#ffc23d",hands:"#fffaf0",hair:"#b9b4c4"},astronot:{coat:"#f2f0f4",sleeves:"#f2f0f4",legs:"#f2f0f4",shoes:"#f0701e",hands:"#f0701e",hair:"#e0651a",keep:1},yildiz:{coat:"#ffc22e",sleeves:"#ffc22e",legs:"#8c2f8a",shoes:"#fff6e6",hands:$l,hair:"#5a3020",keep:1}},SM=e=>e.map(t=>new tt(...t)),Cu=e=>{let t=new zt(new Ve(e,30,20),new Zt({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; varying vec3 p; void main() { n = normalize(normalMatrix * normal); vec4 c = modelViewMatrix * vec4(position, 1.); p = normalize(-c.xyz); gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec3 n; varying vec3 p; void main() { vec3 N = normalize(n); float e = 1. - max(0., dot(N, p)), a = .05 + .75 * pow(e, 3.2); vec3 c = mix(vec3(.45, .62, .9), vec3(.95, .98, 1.), e); float w = smoothstep(.93, .97, dot(N, normalize(vec3(-.48, .56, .62)))) + .6 * smoothstep(.985, .992, dot(N, normalize(vec3(-.16, .74, .6)))); gl_FragColor = vec4(c + w, min(1., a + w * .8));
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}));return t.renderOrder=5,t},Mp=(e,t)=>{let{n:r,melt:a,hard:i,sheet:n,F:s,HC:o,N:c,H:l,AN:h,both:d}=t,u=[],p=[],v=(f,M,E)=>[o[0]-1.1+f,o[1]+3.9+M,E||0],_=(f,M,E)=>p.push(i(M,Object.assign({b:r(f)},E))),g=f=>(M,E,A)=>{let C=f(M,E);C&&(A[0]=C[0],A[1]=C[1],A[2]=C[2])},m=uo[e],y=(f,M)=>_("hat",new At(SM(f[0][1]>f[f.length-1][1]?f.slice().reverse():f),24),Object.assign({at:v(0,0),turn:[0,0,.02],rough:.7},M));m.bird?(_("head",new Ge(.25,2,3.6,12),{at:[o[0]+5.6,o[1]-.5,0],turn:[0,0,-gr/2-.1],size:[.75,1,1],col:"#ffb21e",rough:.35}),_("head",new Ge(.2,1.4,2.4,10),{at:[o[0]+5,o[1]-1.6,0],turn:[0,0,-gr/2-.25],size:[.6,1,1],col:"#f08a14",rough:.4}),_("head",new Ve(1,10,8),{at:[o[0]+4.6,o[1]-3.3,0],size:[.9,1.5,.9],col:ho,rough:.6})):_("head",new Ve(1.55,18,14),{at:[o[0]+5.7,o[1]-.35,0],col:"#e5101c",rough:.16,rep:.001}),m.keep||_("curl",new Mr(new sr([[0,-.6,0],[.1,1,0],[-.7,2.1,.2],[-1.9,2.2,.3],[-2.2,1.3,.2]].map(f=>new ne(...f))),12,.42,6),{at:[o[0]-.6,o[1]+4.6,0],col:typeof m.hair=="string"?m.hair:"#fff",rough:.8});let b=(f,M)=>{for(let E of[14.2,11.4])_("body",new Ve(.85,12,8),Object.assign({at:[3.75+(14.2-E)*.12,E,0],size:[.7,1,1],col:f,rough:.35},M))},x=(f,M)=>_("neck",new st(3.1,M||.95,8,22),{at:[.3,c[1]+.2,0],turn:[gr/2,0,0],col:f,rough:.9}),L=(f,M,E,A,C)=>_("hat",new Ge(M,M,E,24),Object.assign({at:v(0,f),col:A,rough:.75},C));switch(e){case"klasik":{{let M=[{e:[c[0]+.4,c[1]+.2,0,4,.9,4],b:r("neck"),col:"#fff8ea",fur:.15}];for(let E=0;E<12;E++){let A=E/12*gr*2+.13,C=E%2?.5:-.45;M.push({e:[c[0]+.4+Math.cos(A)*4.5,c[1]+.25+C,Math.sin(A)*4.5,1.45,1,1.45],b:r("neck"),col:E%2?"#fffaf0":"#ffd9c4",fur:.2,k:.35})}u.push(a(M,{cell:.85,ao:1.6}))}for(let M of[13.9,11])u.push(a([s(3.9,M,0,.95,.95,.95,"body",{fur:.7,col:ho})],{cell:.8}));let f=Array.from({length:25},(M,E)=>{let A=E/24;return[3.6*Math.pow(1-A,.94)+.02,A*7]});y(f,{rough:.62,rep:1,paint:(M,E,A)=>{Math.floor(M[1]/1.17+.02)%2===0?(A[0]=.66,A[1]=.008,A[2]=.022):(A[0]=.95,A[1]=.86,A[2]=.72)}}),u.push(a([s(o[0]-1.35,o[1]+10.9,0,1.3,1.3,1.3,"pom",{fur:1.2,col:"#fffdf5"})],{cell:1.05,ao:.6})),_("hat",new st(3.5,.68,8,22),{at:v(0,0),turn:[gr/2,0,0],col:"#fff6e2",rough:.95});for(let[M,E]of d)_("fo"+M,new Ve(.85,12,9),{at:[h[0]+5,h[1]-.15,h[2]*E],col:Ja,rough:.2,metal:1});break}case"kaptan":b(Ja,{metal:1,rough:.25}),x("#fff8ea",.8),L(.4,3.9,1.7,"#1d3f94"),y([[.02,4.2],[3.4,4.1],[5.1,3.2],[5.2,2.5],[4,1.2],[3.8,1]],{col:"#fffaf0",at:v(.2,0)}),_("hat",new Ge(3,3.4,.5,20,1,!1,0,gr),{at:v(2.6,-.5),turn:[0,0,-.22],col:"#1c1418",rough:.2}),_("hat",new Ve(.95,12,9),{at:v(3.75,1.4),size:[.5,1,1],col:Ja,metal:1,rough:.25});for(let[f,M]of d)_("al"+f,new st(1.95,.35,6,16),{at:[0,7.4,4.6*M],turn:[gr/2,0,0],col:Ja,metal:1,rough:.3});for(let f of[1,-1])_("neck",new ut(2.6,.7,2.2),{at:[0,c[1]-1,4*f],turn:[.35*f,0,0],col:Ja,metal:1,rough:.35});break;case"asci":b("#8b8999"),x(ho,1);{let f=[];for(let M=0;M<7;M++){let E=M/7*gr*2;f.push(s(o[0]-1+Math.cos(E)*2.5,o[1]+7.2,Math.sin(E)*2.5,2,1.9,2,"hat",{col:"#fffaf0",fur:.1,k:.9}))}f.push(s(o[0]-1,o[1]+7.6,0,3,2,3,"hat",{col:"#fffaf0",k:1.5})),u.push(a(f,{cell:1.15,ao:2}))}L(1.1,3.75,3,"#fff4e2"),u.push(n(8,10,(f,M)=>{let E=(f-.5)*2.5,A=4.5+M*.5-(1-M)*.2;return[.2+Math.cos(E)*A,12.6-M*7,Math.sin(E)*A*1.02]},{b:r("pel"),share:(f,M)=>{let E=Math.min(1,Math.max(0,(M-7.5)/3));return[[r("body"),E],[r("pel"),1-E],[0,0],[0,0]]},fur:.1,col:"#fffaf0",colour:(f,M)=>M>.86&&M<.94?"#d3182a":"#fffaf0"}));break;case"kovboy":_("neck",new st(3,1.05,8,20),{at:[.4,c[1]-.1,0],turn:[gr/2,0,0],col:"#5f9a34",rough:.9}),_("neck",new Ge(2.4,.1,3,4),{at:[3.1,c[1]-1.8,0],size:[.5,1,1],turn:[0,gr/4,.1],col:"#5f9a34",rough:.9}),u.push(n(24,6,(f,M)=>{let E=.42+f*(gr*2-.84),A=4.45-Math.abs(M-.5)*.5;return[.15+Math.cos(E)*A,15.6-M*5.6,Math.sin(E)*A*1.04]},{b:r("body"),fur:.12,col:"#8a5226",colour:(f,M)=>f<.05||f>.95||M>.93?"#d8a860":"#8a5226"})),_("pel",new st(4,.6,6,24),{at:[.1,l[1]+.8,0],turn:[gr/2,0,0],col:"#4a2a16",rough:.5}),_("pel",new ut(.7,1.7,2.2),{at:[4.4,l[1]+.8,0],col:Ja,metal:1,rough:.3}),y([[.02,4.9],[1.4,4.4],[2.6,5.2],[3.1,4.4],[3.6,.6],[4.2,.1],[6.2,.5],[6.6,1],[6.3,.1],[4,-.5],[.02,-.4]],{col:"#a56a34",rough:.85,at:v(.3,-.1)}),_("hat",new st(3.55,.42,6,24),{at:v(.3,.8),turn:[gr/2,0,0],col:"#7a1c24",rough:.7});break;case"tavuk":for(let[f,M,E]of[[-1.6,.9,1.3],[.2,1.5,1.6],[2,1.1,1.3]])_("hat",new Ve(E,12,9),{at:v(f,M),size:[.95,1.25,.55],col:"#e01a2a",rough:.6});{let f=[];for(let[M,E,A]of[[-4.6,1.2,.8],[-5.4,3,1.05],[-4.4,4.2,1.35]])f.push({e:[l[0]+M,l[1]+E,0,3.1,1.25,1.6],turn:[0,0,gr-A],b:r("tail"),col:"#fffaf0",fur:.9,k:1.4});u.push(a(f,{cell:1.2,ao:1.5}))}u.push(a([s(0,c[1]+.2,0,3.7,1.7,3.7,"neck",{fur:1.1,col:"#fff4e0"})],{cell:1.2,ao:1}));break;case"sihirbaz":x("#fffaf0",.7),_("body",new Ve(1,12,10),{at:[3.1,13.6,0],size:[1,2.6,1.9],col:"#fffaf0",rough:.9});for(let f of[1,-1])_("neck",new Ve(1,10,8),{at:[3.8,c[1]-1,1.1*f],size:[.7,.9,1.2],col:ho,rough:.7});u.push(n(16,12,(f,M)=>{let E=gr-1.35+f*2.7,A=4.4+M*1.1+Math.sin(f*gr*5)*.45*M;return[c[0]+Math.cos(E)*A-M*1.6,c[1]-.4-M*11,Math.sin(E)*(A+M*.6)]},{b:r("c0"),fur:.1,share:(f,M)=>{let E=Math.min(1,Math.max(0,(c[1]-M-2)/7));return[[r("c0"),1-E],[r("c1"),E],[0,0],[0,0]]},colour:(f,M)=>M>.94||f<.04||f>.96?Ja:"#c4142c",shade:(f,M)=>.75+.25*Math.cos(f*gr*10)})),y([[.02,5.2],[3.4,5.2],[3.5,4.9],[3.2,2],[3.5,.6],[5.4,.5],[5.6,.1],[5.2,-.2],[.02,-.2]],{col:"#8c2a78",rough:.45,at:v(.3,0)}),L(1.2,3.55,1,Ja,{at:v(.3,1.2)});break;case"astronot":_("neck",new st(4.2,.95,8,26),{at:[.8,c[1]+.1,0],turn:[gr/2,0,0],col:"#c9c6d2",metal:.7,rough:.35}),_("body",new ut(3,6.4,6,2,2,2),{at:[-4.1,13,0],col:"#b9b5c4",rough:.5});for(let f of[1,-1])_("body",new Ge(1.25,1.25,5.4,12),{at:[-5.4,13.2,1.6*f],col:"#f0701e",rough:.4});_("body",new ut(.8,2.6,3.4),{at:[3.9,13.2,0],col:"#8b8999",rough:.5}),_("body",new Ve(.55,8,6),{at:[4.4,13.8,.9],col:"#ff3a2a",rough:.4,glow:.8}),_("body",new Ve(.55,8,6),{at:[4.4,13.8,-.9],col:"#5ad06a",rough:.4,glow:.8}),_("head",new Ge(.3,.3,4,6),{at:[o[0]-3.4,o[1]+7.4,0],col:"#c9c6d2",metal:.8,rough:.4}),_("head",new Ve(1,10,8),{at:[o[0]-3.4,o[1]+9.8,0],col:"#ff3a2a",rough:.3,glow:.7});break;case"yildiz":{let f=[];for(let[M,E,A,C]of[[-2.4,2.2,0,4.4],[-3.2,-1.4,0,3.6],[.4,4.2,0,3.4],[-2,1,3.6,3],[-2,1,-3.6,3],[-.2,3.4,3,2.6],[-.2,3.4,-3,2.6]])f.push(s(o[0]+M,o[1]+E,A,C,C,C,"head",{col:"#5a3020",fur:1.4,k:1.5}));u.push(a(f,{cell:1.5,ao:2}))}for(let f of[1,-1])_("head",new Ve(1,14,10),{at:[o[0]+4.1,o[1]+.9,2.1*f],size:[1.1,1.45,1.75],turn:[0,-.42*f,0],col:"#160e14",rough:.08});_("head",new ut(.5,.5,2.2),{at:[o[0]+5,o[1]+1.5,0],col:"#160e14",rough:.15});for(let f of[1,-1])_("head",new ut(4.6,.5,.4),{at:[o[0]+1.6,o[1]+1.4,4.75*f],turn:[0,.28*f,0],col:"#160e14",rough:.15});_("body",new Ve(1,12,10),{at:[3.1,13.8,0],size:[1,2.2,1.6],col:$l,rough:.7}),_("neck",new st(2.3,.3,6,18),{at:[1.8,c[1]-1.6,0],turn:[gr/2,.6,0],col:Ja,metal:1,rough:.2}),_("body",new Ve(.9,10,8),{at:[4.3,12.2,0],size:[.4,1,1],col:Ja,metal:1,rough:.2});for(let f of[1,-1])_("neck",new Ge(1.6,.4,3.4,5),{at:[2.4,c[1]-1,2.2*f],turn:[.5*f,0,-.5],size:[1,1,.5],col:"#ffc22e",rough:.45});for(let[f,M]of d)u.push(a([{c:[h[0],h[1]+3,h[2]*M,1.9,h[0]+.3,h[1]+.3,h[2]*M,2.75],b:r("ll"+f),col:"#8c2f8a",fur:.3}],{cell:1,ao:1})),_("fo"+f,new Ve(1,16,8),{at:[h[0]+1.35,h[1]-1.55,h[2]*M],size:[3.7,.8,2.3],col:"#c98f5a",rough:.6});for(let f=0;f<42;f++){let M=f*2.39996,E=10.2+f%14*.42;_("body",new Ve(.3,5,3),{at:[.2+Math.cos(M)*4.05,E,Math.sin(M)*4.3],col:"#fff0b0",metal:1,rough:.12})}break}return{soft:u,hard:p,glass:e==="astronot"?()=>{let f=Cu(6.7);return f.position.set(-.5,.1,0),f}:null}};var xp={ride:[{h:[-1,4],n:[0,11],aN:[2,-4,6,-4],aF:[2,-3,5,-3],lN:[3,-2,3,-7,3],lF:[3,-1,4,-5,3]},{h:[-1,5],n:[1,12],aN:[2,-4,6,-5],aF:[2,-3,5,-4],lN:[3,-2,2,-7,3],lF:[3,-1,4,-5,3],hat:-1}],duck:[{h:[-5,4],n:[1,5],d:[3,-4],aN:[2,-3,6,-4],aF:[4,-2,7,-3],lN:[4,-3,4,-7,3],lF:[4,-2,5,-6,3],face:"shut",low:1},{h:[-5,4],n:[1,5],d:[3,-5],aN:[2,-3,6,-4],aF:[4,-2,7,-3],lN:[4,-3,4,-7,3],lF:[4,-2,5,-6,3],face:"shut",low:1}],leap:[{h:[0,7],n:[1,14],aN:[-3,4,-6,7],aF:[3,4,5,8],lN:[-3,-3,-6,-4,2],lF:[4,-2,7,-3,1],face:"afraid",hat:-2,wind:2}],stand:[{h:[0,9],n:[0,16],aN:[-2,-3,-3,-7],aF:[3,-3,4,-6],lN:[-1,-4,-2,-7],lF:[1,-4,2,-7]},{h:[0,8],n:[0,15],aN:[-3,-3,-3,-7],aF:[3,-3,4,-6],lN:[-1,-3,-2,-6],lF:[2,-3,2,-6]}],walk:[{h:[0,8],n:[0,15],aN:[3,-3,6,-2],aF:[-3,-3,-5,-4],lN:[-2,-3,-5,-6,2],lF:[3,-3,5,-6,1]},{h:[0,9],n:[0,16],aN:[2,-4,4,-4],aF:[-2,-3,-3,-5],lN:[2,-3,-1,-5,2],lF:[1,-4,1,-7],hat:-1},{h:[0,8],n:[0,15],aN:[-3,-3,-5,-4],aF:[3,-3,6,-2],lN:[3,-3,5,-6,1],lF:[-2,-3,-5,-6,2]},{h:[0,9],n:[0,16],aN:[-2,-3,-3,-5],aF:[2,-4,4,-4],lN:[1,-4,1,-7],lF:[2,-3,-1,-5,2],hat:-1}],run:[{h:[0,9],n:[3,15],aN:[4,-2,6,1],aF:[-4,-1,-6,2],lN:[-4,-3,-7,-3,3],lF:[4,-2,7,-5,1],hat:-2,wind:1},{h:[0,7],n:[2,14],aN:[3,-3,5,-3],aF:[-3,-2,-4,-2],lN:[1,-4,-3,-3,3],lF:[2,-3,1,-5],hat:-1,wind:1},{h:[0,10],n:[3,16],aN:[-2,-3,-4,-1],aF:[2,-3,4,-2],lN:[4,-2,4,-5,1],lF:[-1,-4,-4,-7,2],hat:-2,wind:2},{h:[0,9],n:[3,15],aN:[-4,-1,-6,2],aF:[4,-2,6,1],lN:[4,-2,7,-5,1],lF:[-4,-3,-7,-3,3],hat:-2,wind:1},{h:[0,7],n:[2,14],aN:[-3,-2,-4,-2],aF:[3,-3,5,-3],lN:[2,-3,1,-5],lF:[1,-4,-3,-3,3],hat:-1,wind:1},{h:[0,10],n:[3,16],aN:[2,-3,4,-2],aF:[-2,-3,-4,-1],lN:[-1,-4,-4,-7,2],lF:[4,-2,4,-5,1],hat:-2,wind:2}],ip:[{h:[0,8],n:[0,15],aN:[-5,0,-9,1],aF:[6,1,10,3],lN:[-1,-3,-3,-6,2],lF:[2,-3,3,-6,0]},{h:[0,9],n:[-1,16],d:[1,0],aN:[-5,1,-9,3],aF:[6,0,10,0],lN:[3,-2,2,-5,2],lF:[0,-4,0,-7,0]},{h:[0,8],n:[0,15],aN:[-5,1,-9,3],aF:[6,0,10,1],lN:[2,-3,3,-6,0],lF:[-1,-3,-3,-6,2]},{h:[0,9],n:[1,16],d:[-1,0],aN:[-5,0,-9,0],aF:[6,1,10,4],lN:[0,-4,0,-7,0],lF:[3,-2,2,-5,2]}],wobble:[{h:[1,9],n:[-4,14],aN:[-4,4,-8,5],aF:[3,5,5,9],lN:[-1,-4,-1,-7,0],lF:[3,-1.3,5.3,-3.9,1],face:"afraid",hat:-2},{h:[-1,9],n:[5,14],aN:[-2,5,-5,8],aF:[4,-2,8,1],lN:[-4,-1,-7,-2,2],lF:[1,-4,1,-7,0],face:"afraid",hat:2}],crouch:[{h:[-1,6],n:[1,11],aN:[-4,-1,-8,-1],aF:[-3,-2,-6,-1],lN:[3,-1,-1,-4],lF:[4,0,2,-4],face:"shut"}],up:[{h:[0,8],n:[0,16.7],aN:[-3,4,-3,10],aF:[2,5,3,10],lN:[-1,-4,-2,-6.6,3],lF:[2,-3,0,-5.7,3],face:"glad",hat:-2.4,wind:-1}],mid:[{h:[0,9],n:[0,16],aN:[-5,1,-9,4],aF:[5,1,9,4],lN:[-5,0,-8,-2,2],lF:[5,0,8,-2,1],face:"glad",wind:1}],down:[{h:[0,9],n:[0,16],aN:[-4,4,-7,8],aF:[4,4,6,9],lN:[-2,-3,-3,-6,0],lF:[3,-3,4,-6,0],face:"afraid",hat:1,wind:3}],flip:[{h:[-2,9],n:[0,14],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut"},{h:[-2.64,7.87],n:[-.64,12.87],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.125},{h:[-2.6,7.5],n:[-.6,12.5],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.25},{h:[-1.89,6.98],n:[.11,11.98],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.375},{h:[-.9,7.5],n:[1.1,12.5],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.5},{h:[-.83,8.05],n:[1.17,13.05],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.625},{h:[-.75,8.15],n:[1.25,13.15],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.75},{h:[-.83,8.19],n:[1.17,13.19],d:[0,-1],aN:[3,-5,5,-8],aF:[4,-3,5,-6],lN:[5,1,2,-4],lF:[5,2,3,-3],face:"shut",turn:.875}],tumble:[{h:[0,10],n:[0,17],aN:[-4,2,-8,5],aF:[4,3,7,6],lN:[-3,-3,-6,-3,2],lF:[4,-2,7,-5,1],face:"afraid",bare:1},{h:[0,10],n:[0,17],aN:[-4,2,-8,-1],aF:[4,3,7,6],lN:[-3,-3,-6,-6,2],lF:[4,-2,7,-5,1],face:"dizzy",bare:1,turn:.25},{h:[0,10],n:[0,17],aN:[-4,2,-8,5],aF:[4,3,7,6],lN:[-3,-3,-6,-3,2],lF:[4,-2,7,-5,1],face:"afraid",bare:1,turn:.5},{h:[0,10],n:[0,17],aN:[-4,2,-8,-1],aF:[4,3,7,6],lN:[-3,-3,-6,-6,2],lF:[4,-2,7,-5,1],face:"dizzy",bare:1,turn:.75}],sit:[{h:[-3,3],n:[-3,10],d:[-1,0],aN:[-3,-3,-4,-7],aF:[3,-3,4,-7],lN:[4,0,9,-1,1],lF:[4,1,8,0,1],face:"dizzy",bare:1},{h:[-3,3],n:[-3,10],d:[1,-1],aN:[-3,-3,-4,-7],aF:[3,-3,4,-7],lN:[4,0,9,-1,1],lF:[4,1,8,0,1],face:"dizzy",bare:1}],cheer:[{h:[0,9],n:[0,16],aN:[-4,3,-6,8],aF:[4,3,6,8],lN:[-1,-4,-3,-7],lF:[1,-4,3,-7],face:"glad"},{h:[0,11],n:[0,18],aN:[-4,4,-5,9],aF:[4,4,5,9],lN:[-4.2,-2.3,-4,-5.9,3],lF:[3.6,-2.3,3.2,-5.9,3],face:"glad",wind:1}],hang:[{h:[0,6],n:[0,12],aN:[-6,4,-4,14],aF:[6,4,4,14],lN:[-1,-4,-1,-8,3],lF:[2,-3,1,-7,3],face:"afraid"},{h:[-2,6],n:[0,12],aN:[-6,4,-4,14],aF:[6,4,4,14],lN:[2,-3,5,-6,1],lF:[-2,-3,-6,-5,2],face:"afraid",hat:1},{h:[2,6],n:[0,12],aN:[-6,4,-4,14],aF:[6,4,4,14],lN:[-2,-3,-4,-6,2],lF:[2,-3,6,-4,1],face:"afraid",hat:-1}],air:[{h:[0,10],n:[0,16],aN:[-4,-1,-6,2],aF:[4,-1,6,2],lN:[-4,-2,-7,0,3],lF:[5,0,7,-4,1]},{h:[0,10],n:[0,16],aN:[-3,-3,-6,-3],aF:[3,-3,6,-3],lN:[2,1,5,-2,1],lF:[2,-4,0,-7,2]},{h:[0,10],n:[0,16],aN:[-4,-1,-6,2],aF:[4,-1,6,2],lN:[5,0,7,-4,1],lF:[-4,-2,-7,0,3]},{h:[0,10],n:[0,16],aN:[-3,-3,-6,-3],aF:[3,-3,6,-3],lN:[2,-4,0,-7,2],lF:[2,1,5,-2,1]}],wave:[{h:[0,9],n:[0,16],aN:[-2,-3,-3,-7],aF:[6,1,8,7],lN:[-1,-4,-2,-7,3],lF:[1,-4,1,-7,3],face:"sad"},{h:[0,9],n:[0,16],aN:[-2,-3,-3,-7],aF:[6,0,11,4],lN:[-1,-4,-2,-7,3],lF:[1,-4,1,-7,3],face:"sad",hat:1}],net:[{h:[-2,2],n:[-5,7],aN:[-4,0,-7,3],aF:[4,3,7,6],lN:[4,2,9,4,1],lF:[4,4,8,7,1],face:"dizzy",bare:1},{h:[-2,1],n:[-6,5],aN:[-4,-1,-8,0],aF:[4,2,8,3],lN:[5,2,9,6,1],lF:[4,4,7,9,1],face:"dizzy",bare:1}],bow:[{h:[-1,9],n:[4,13],d:[2,-3],aN:[-4,1,-8,3],aF:[3,-4,2,-7],lN:[-1,-4,-2,-7],lF:[1,-4,2,-7],face:"shut"},{h:[-1,9],n:[2,15],d:[1,-1],aN:[-4,-1,-8,0],aF:[3,-3,6,-5],lN:[-1,-4,-2,-7],lF:[1,-4,2,-7],face:"glad"}],sulk:[{h:[0,9],n:[0,16],d:[0,-1],aN:[1,-4,5,-3],aF:[3,-3,-1,-4],lN:[-1,-4,-2,-7],lF:[1,-4,2,-7],face:"sad"},{h:[0,8],n:[0,15],d:[0,-1],aN:[1,-4,5,-3],aF:[3,-3,-1,-4],lN:[-1,-3,-2,-6],lF:[1,-3,3,-6,1],face:"sad",hat:1}],slide:[{h:[-5,3],n:[2,3],d:[4,-2],aN:[4,-1,8,-2],aF:[4,2,9,-1],lN:[-5,0,-10,-1,3],lF:[-5,1,-9,4,3],face:"dizzy",bare:1},{h:[-5,3],n:[2,3],d:[4,-2],aN:[4,-1,8,-2],aF:[4,2,9,-1],lN:[-5,1,-9,3,3],lF:[-5,2,-8,6,3],face:"dizzy",bare:1}],at:[{h:[-1,7],n:[2,13],aN:[3,-4,8,-4],aF:[3,-3,7,-3],lN:[3,-2,-1,-5],lF:[4,-1,3,-5],hat:-2,wind:2},{h:[-1,8],n:[2,14],aN:[3,-4,8,-5],aF:[3,-3,7,-4],lN:[2,-3,-1,-6],lF:[4,-2,3,-6],hat:-2,wind:3},{h:[-2,6],n:[2,12],aN:[4,-3,9,-3],aF:[4,-2,8,-2],lN:[4,-1,0,-4],lF:[5,0,4,-4],hat:-1,wind:2}],trapez:[{h:[1.2,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[.8,-4,3.8,-7.2,3],lF:[2.8,-4,6.8,-6.2,3],face:"glad",hat:-1.5,wind:1.5,swing:-60},{h:[.8,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[.2,-4,2.2,-7.8,3],lF:[2.2,-4,5.2,-6.8,3],face:"glad",hat:-1,wind:1,swing:-45},{h:[.4,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-.4,-4,.6,-8.4,3],lF:[1.6,-4,3.6,-7.4,3],hat:-.5,wind:.5,swing:-30},{h:[0,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-1,-4,-1,-9,3],lF:[1,-4,2,-8,3],swing:-15},{h:[0,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-1,-4,-1,-9,3],lF:[1,-4,2,-8,3],swing:0},{h:[0,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-1,-4,-1,-9,3],lF:[1,-4,2,-8,3],swing:15},{h:[-.4,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-1.6,-4,-2.6,-8.4,3],lF:[.4,-4,.4,-7.4,3],hat:.5,wind:.5,swing:30},{h:[-.8,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-2.2,-4,-4.2,-7.8,3],lF:[-.2,-4,-1.2,-6.8,3],face:"glad",hat:1,wind:1,swing:45},{h:[-1.2,-23],n:[0,-16],aN:[-6,6,-4,17],aF:[6,6,4,17],lN:[-2.8,-4,-5.8,-7.2,3],lF:[-.8,-4,-2.8,-6.2,3],face:"glad",hat:1.5,wind:1.5,swing:60}],uc:[{h:[-4,-1],n:[2,2],d:[1,0],aN:[5,-1,10,0],aF:[5,1,10,2],lN:[-5,-2,-9,-4,3],lF:[-5,-1,-10,-1,3],face:"glad",hat:-2,wind:3},{h:[-2,-4],n:[1,3],aN:[0,6,2,11],aF:[3,5,5,10],lN:[2,-3,-1,-7,3],lF:[-2,-4,-6,-6,3],face:"afraid",hat:-1,wind:2}],stuck:[{h:[0,22],n:[0,29],aN:[0,-2,0,-4],aF:[0,-2,0,-4],lN:[3,-5,2,-10,3],lF:[-3,-5,-3,-10,3],za:[2,2],turn:.5,sunk:1,bare:1,face:"dizzy"},{h:[0,22],n:[0,29],aN:[0,-2,0,-4],aF:[0,-2,0,-4],lN:[3,-5,4,-10,3],lF:[-3,-5,-5,-10,3],za:[2,2],turn:.5,sunk:1,bare:1,face:"dizzy"},{h:[0,22],n:[0,29],aN:[0,-2,0,-4],aF:[0,-2,0,-4],lN:[3,-5,2,-10,3],lF:[-3,-5,-3,-10,3],za:[2,2],turn:.5,sunk:1,bare:1,face:"dizzy"},{h:[0,22],n:[0,29],aN:[0,-2,0,-4],aF:[0,-2,0,-4],lN:[3,-5,0,-10,3],lF:[-3,-5,-1,-10,3],za:[2,2],turn:.5,sunk:1,bare:1,face:"dizzy"}]};var bp={ride:[{h:[-1,4],n:[0,11],aN:[2,-4,6,-4],aF:[2,-3,5,-3],lN:[3,-2,3,-7,3],lF:[3,-1,4,-5,3],zl:[8.4,11.6]},{h:[-1,5],n:[1,12],aN:[2,-4,6,-5],aF:[2,-3,5,-4],lN:[3,-2,2,-7,3],lF:[3,-1,4,-5,3],hat:-1,zl:[8.4,11.6]}],duck:[{h:[-5,4],n:[1,5],d:[3,-4],aN:[2,-3,6,-4],aF:[4,-2,7,-3],lN:[4,-3,4,-7,3],lF:[4,-2,5,-6,3],face:"shut",low:1,zl:[8.6,11.6],za:[6,7]},{h:[-5,4],n:[1,5],d:[3,-5],aN:[2,-3,6,-4],aF:[4,-2,7,-3],lN:[4,-3,4,-7,3],lF:[4,-2,5,-6,3],face:"shut",low:1,zl:[8.6,11.6],za:[6,7]}]};var wp={flat:[{h:[-6,4],n:[2,4],d:[4.5,-3],aN:[2,0,5,-1],aF:[2,0,6,-1],lN:[-4,0,-9,-1,3],lF:[-4,0,-9,0,3],zl:[4.5,7],za:[7,9.5],face:"dizzy",bare:1,yaw:1.2},{h:[-6,4],n:[2,4],d:[4.5,-2.6],aN:[2,0,5,0],aF:[2,0,6,0],lN:[-4,0,-9,0,3],lF:[-4,0,-9,1,3],zl:[4.5,6.4],za:[7,9],face:"dizzy",bare:1,yaw:1.2}],dive:[[4,-5,7,-10.5,-3,-5,-5,-11],[3,-5.5,3,-12,-4,-4,-2,-9],[4,-5,5,-11,-4,-5,-8,-10],[4,-4,2,-9,-3,-5.5,-3.4,-12]].map(e=>({h:[0,24],n:[0,30],aN:[0,-2,0,-4],aF:[0,-2,0,-4],lN:[...e.slice(0,4),3],lF:[...e.slice(4),3],za:[2,2],zl:[3.4,4.6],turn:.5,sunk:1,bare:1,face:"dizzy"}))};var Sp={};var Ep={semsiye:[{h:[0,8],n:[0,14],aN:[5,2,7,8],aF:[-4,-2,-6,-5],lN:[2,-4,3,-6,3],lF:[-1,-4,-2,-7,3],face:"glad",wind:3,hat:-1,za:[3.6,1.2]},{h:[0,8],n:[0,14],aN:[5,2,7,8],aF:[-4,-2,-6,-5],lN:[3,-4,5,-6,3],lF:[-2,-4,-3,-7,3],face:"glad",wind:3,hat:-1,za:[3.6,1.2]}],havlu:[{h:[-3,.5],n:[3.6,-.5],d:[2.6,-10.2],aN:[2,-7,1.5,-12],aF:[3,-7,3.5,-12],lN:[-2.5,-5.5,-3.5,-10.5,1],lF:[-.5,-5.5,-1.5,-11,1],zl:[5.2,5.6],za:[5,5.2],face:"dizzy",bare:1,yaw:.6},{h:[-3,.5],n:[3.6,-.5],d:[2.6,-10],aN:[2,-7,.5,-12],aF:[3,-7,2.5,-12],lN:[-2.5,-5.5,-4.5,-10.5,1],lF:[-.5,-5.5,-2.5,-11,1],zl:[5.2,5.6],za:[5,5.2],face:"dizzy",bare:1,yaw:.6}],kuyruk:[{h:[-19,1],n:[-12,0],d:[1,1],aN:[5,1,11,2],aF:[5,0,12,1],lN:[-5,1,-10,-1,3],lF:[-5,-2,-10,-3,3],za:[2.4,1.2],face:"afraid",hat:-2,wind:3},{h:[-19,-1],n:[-12,0],d:[1,1],aN:[5,1,11,2],aF:[5,0,12,1],lN:[-5,-1,-10,3,3],lF:[-5,0,-10,1,3],za:[2.4,1.2],face:"afraid",hat:-2,wind:3}]};var xr=(e,t,r,a)=>[e,t,r,a,3],EM=[[-60,1.2,xr(.8,-4,3.8,-7.2),xr(2.8,-4,6.8,-6.2),"glad",1.5],[-45,.8,xr(.2,-4,2.2,-7.8),xr(2.2,-4,5.2,-6.8),"glad",1],[-30,.4,xr(-.4,-4,.6,-8.4),xr(1.6,-4,3.6,-7.4),"calm",.5],[-15,0,xr(-1,-4,-1,-9),xr(1,-4,2,-8),"calm",0],[0,0,xr(-1,-4,-1,-9),xr(1,-4,2,-8),"calm",0],[15,0,xr(-1,-4,-1,-9),xr(1,-4,2,-8),"calm",0],[30,-.4,xr(-1.6,-4,-2.6,-8.4),xr(.4,-4,.4,-7.4),"calm",.5],[45,-.8,xr(-2.2,-4,-4.2,-7.8),xr(-.2,-4,-1.2,-6.8),"glad",1],[60,-1.2,xr(-2.8,-4,-5.8,-7.2),xr(-.8,-4,-2.8,-6.2),"glad",1.5]],Nu=[0,-16],Tp=(e,t)=>{let r=4.4-.9*Math.abs(t),a=.52*t,i=e*r*Math.cos(a),n=e*r*Math.sin(a)+.6,s=Math.cos(t),o=Math.sin(t),c=i*s+n*o,l=-i*o+n*s,h=Nu[0]+e,d=Nu[1]-1.5,u=c-h,p=l-d,v=Math.hypot(u,p),_=Math.max(1.4,4.4-.55*Math.max(0,v-17.2)+1.6*Math.max(0,e*t));return[u*.42+e*_*p/v,p*.42-e*_*u/v,u,p]},Ap={trapez:EM.map(([e,t,r,a,i,n])=>({h:[t,-23],n:Nu,aN:Tp(-1,e*Math.PI/180),aF:Tp(1,e*Math.PI/180),lN:r,lF:a,face:i,wind:n,swing:e,hat:0,low:.45,za:[6,1.8]})),uc:[{h:[-4,-1],n:[2,2],d:[1,0],aN:[5,-1,10,0],aF:[5,1,10,2],lN:[-5,-2,-9,-4,3],lF:[-5,-1,-10,-1,3],face:"glad",hat:-2,wind:3,za:[6.4,8.6],zl:[2.8,4.2]},{h:[-2,-4],n:[1,3],aN:[0,6,2,11],aF:[3,5,5,10],lN:[2,-3,-1,-7,3],lF:[-2,-4,-6,-6,3],face:"afraid",hat:-1,wind:2,za:[6.6,3.4]}]};var{lerp:Rp,clamp:mo,damp:TM}=Fi,fo=Math.PI,Lu=Object.assign({},xp,bp,wp,Sp,Ep,Ap),AM=.065,Wi=[0,9.5],Ka=[0,16.5],da=[1.5,21.15],gs=[0,14.5,3.3],Xi=[0,10.3,4.6],vr=[0,6.3,4.6],po=[0,9.5,2.1],ji=[0,5.9,2.4],Rr=[0,2.6,2.4],vs=[1.3,-.75],Cp=[[0,1.3,-.75],[.5,1.1,.35],[-.62,1.6,-.55],[-1.2,.35,-1.15]],ct={hx:0,hy:1,nx:2,ny:3,dx:4,dy:5,aN:6,aF:10,lN:14,lF:18,tN:22,tF:25,hat:28,wind:29,turn:30,swing:31,zaN:32,zaF:34,zlN:36,zlF:38,bare:40,ox:41,oy:42,low:43,yaw:44},_s=45,Np=new Map,Lp=(e,t)=>{let r=Lu[e];if(!r)return null;let a=(t%r.length+r.length)%r.length,i=e+a,n=Np.get(i);if(n)return n;let s=r[a],o=new Float32Array(_s),c=s.d||[0,0],l=s.h||[0,9],h=s.n||[l[0],l[1]+7];o.set([l[0],l[1]+.5,h[0],h[1]+.5,c[0],c[1]]),o.set(s.aN,ct.aN),o.set(s.aF,ct.aF),o.set(s.lN.slice(0,4),ct.lN),o.set(s.lF.slice(0,4),ct.lF),o.set(Cp[s.lN[4]||0],ct.tN),o.set(Cp[s.lF[4]||0],ct.tF),o[ct.hat]=s.hat||0,o[ct.wind]=s.wind||0,o[ct.turn]=s.turn||0,o[ct.swing]=s.swing||0,o[ct.bare]=s.bare?1:0,o[ct.low]=+s.low||0;let d=h[0]+c[0]+1.5,u=h[1]+.5+c[1]+4.65,p=(l[0]+h[0])/2,v=(l[1]+h[1])/2,_=(g,m,y,b,x,L)=>1-mo((Math.hypot(g-y,m-b)-x)/(L-x),0,1);for(let[g,m,y]of[["aN","zaN",-1],["aF","zaF",1]]){let b=s[g],x=h[0]+y,L=h[1]-1.5;for(let S of[0,1]){let f=x+b[S*2],M=L+b[S*2+1];o[ct[m]+S]=s.za?s.za[S]:Math.max(3.4,Rp(3.4,7.1,_(f,M,d,u,5,8.6)),Rp(3.4,S?5.4:5.2,_(f,M,p,v,4.5,8)))}}for(let[g,m]of[["lN","zlN"],["lF","zlF"]])for(let y of[0,1])o[ct[m]+y]=s.zl?s.zl[y]:y?2.6:2.5;return o[ct.yaw]=s.yaw===void 0?.82:s.yaw,n={id:i,v:o,face:s.face||"calm",bare:!!s.bare,sunk:!!s.sunk},Np.set(i,n),n};function*Pp(e){let t=e.T,r=new ne,a={value:0},i={value:new tt(0,1)},n={value:new Ze("#ffe0c0")},s=new nr,o=new nr;s.add(o),s.visible=!1;let c={pel:[Wi[0],Wi[1],0],body:[Wi[0],Wi[1],0,0,Ka[0],Ka[1],0],neck:[Ka[0],Ka[1],0],head:[da[0],da[1],0],hat:[da[0]-1.1,da[1]+3.9,0,"head"],pom:[da[0]-1.6,da[1]+10.3,0,"hat"],curl:[da[0]-.6,da[1]+4.6,0,"head"],c0:[Ka[0]-2,Ka[1]-1,0],c1:[Ka[0]-3.5,Ka[1]-6,0],tail:[Wi[0]-3.5,Wi[1]+1,0,"pel"]};for(let[j,X]of[["N",1],["F",-1]])c["au"+j]=[gs[0],gs[1],gs[2]*X,0,Xi[0],Xi[1],Xi[2]*X],c["al"+j]=[Xi[0],Xi[1],Xi[2]*X,0,vr[0],vr[1],vr[2]*X],c["ha"+j]=[vr[0],vr[1],vr[2]*X],c["lu"+j]=[po[0],po[1],po[2]*X,0,ji[0],ji[1],ji[2]*X],c["ll"+j]=[ji[0],ji[1],ji[2]*X,0,Rr[0],Rr[1],Rr[2]*X],c["fo"+j]=[Rr[0],Rr[1],Rr[2]*X];let l=new ca(c),h=j=>l.n(j);o.add(l.group);let d=(j,X)=>Object.assign(X,{slot:j}),u={cell:1.02,soft:1.3,ao:2.4},p=(j,X,V,D,w,re,I,q)=>Object.assign({e:[j,X,V,D,w,re],b:h(I),fur:.1,k:1.4},q),v=(j,X,V,D,w,re)=>Object.assign({c:[j[0],j[1],j[2],X,V[0],V[1],V[2],D],b:h(w),fur:.1,k:1.4},re),_=[],g=[["N",1],["F",-1]],m=(j,X)=>[j[0],j[1],j[2]*X],y=[],b=[],x=[],L=[];for(let[j,X]of g)y.push([p(0,Wi[1]+.2,1.75*X,3.7,2.9,2.25,"pel"),v(m(po,X),2.75,m(ji,X),2.4,"lu"+j),v(m(ji,X),2.4,m(Rr,X),2.15,"ll"+j)]),b.push(v(m(gs,X),2.15,m(Xi,X),1.95,"au"+j),v(m(Xi,X),1.95,[vr[0],vr[1]+1.2,vr[2]*X],1.9,"al"+j)),x.push(p(vr[0],vr[1]-.5,vr[2]*X,1.75,2.1,1.75,"ha"+j,{k:.6}),p(vr[0]+1.35,vr[1]+.1,vr[2]*X,.8,1.35,.85,"ha"+j,{k:.6}),p(vr[0],vr[1]+1.35,vr[2]*X,1.95,.75,1.95,"ha"+j,{k:.25})),L.push([p(Rr[0]+vs[0]+1,Rr[1]+vs[1]-.05,Rr[2]*X,3.1,1.85,2.2,"fo"+j,{k:.8}),p(Rr[0]-.35,Rr[1]-.2,Rr[2]*X,2.1,2.2,2,"fo"+j,{k:.8}),p(Rr[0]-.1,Rr[1]+1.35,Rr[2]*X,2.4,.7,2.35,"fo"+j,{k:.3})]);for(let j of y)_.push(d("legs",wt(j,u))),yield;_.push(d("sleeves",wt(b,u))),yield,_.push(d("hands",wt(x,u))),yield;for(let j of L)_.push(d("shoes",wt(j,u))),yield;_.push(d("coat",wt([p(.1,13.6,0,3.7,4.2,4.1,"body"),p(.3,10.6,0,4.1,2.9,4.2,"body",{k:2}),p(.2,15.4,0,3.2,2.2,3.9,"neck",{k:2})],Object.assign({},u,{paint:(j,X,V,D,w)=>{Math.abs(V)<.42&&D[0]>0&&(w[0]*=.6,w[1]*=.55,w[2]*=.55)}})))),yield;let S=(j,X,V,D,w)=>p(da[0]+j,da[1]+X,V,D,D*1.05,D*.95,"head",{fur:w,k:1}),f=wt([...g.flatMap(([,j])=>[S(-2.6,.6,4*j,2.3,1.7),S(-3.1,-1.8,3.5*j,2,1.6),S(-2.2,2.7,3.3*j,1.7,1.5)]),S(-4,.6,1.6,2,1.5),S(-4,-.6,-1.6,2,1.5),S(-4.1,-1.8,0,1.9,1.4)],{cell:1.1,ao:1});_.push(d("hair",f)),yield;let M=e.mats,E=new zr(void 0,M.plush(t,r,!1,a)),A=new zr(void 0,M.plush(t,r,!0,a)),C=new zr(void 0,M.toy(t,a)),z=ql({skin:"#ffe0c0"}),F=new Ve(5,34,24),O=new zt(F,M.visage(t,z,i,n,a));O.castShadow=O.receiveShadow=!0,l.head.add(O),yield;let B={},W=null,k=null,Z=(j,X)=>{let V=X[j.slot];if(!V||V.none)return null;let D=new Ze(V.col||V),w=Object.assign({},j,{col:new Array(j.col.length),aux:j.aux.slice()}),re=V.map;for(let I=0;I<j.col.length;I+=3){let q=[D.r,D.g,D.b];re&&(q=re(j.pos[I],j.pos[I+1],j.pos[I+2],q)||q),w.col[I]=j.col[I]*q[0],w.col[I+1]=j.col[I+1]*q[1],w.col[I+2]=j.col[I+2]*q[2],V.fur&&(w.aux[I+2]=j.aux[I+2]*V.fur/.1)}return w};function*te(j){if(B[j])return B[j];let X=uo[j],V=Mp(j,{n:h,part:d,melt:wt,hard:Te,sheet:Jt,F:p,C:v,HC:da,N:Ka,H:Wi,SH:gs,HA:vr,AN:Rr,both:g,both2:g}),D=[..._.map(q=>Z(q,X)).filter(Boolean),...V.soft];yield;let w=Wt(D,!0),re=new la;re.setIndex(us(w,uo[j].bird?.75:.25));for(let q in w.attributes)re.setAttribute(q,w.attributes[q]);re.instanceCount=so,yield;let I=Wt(V.hard,!0);return yield,B[j]={base:w,hair:re,gloss:I,W:X,glass:V.glass}}let ae=j=>{for(;;){let X=j.next();if(X.done)return X.value}},ye=j=>{if(uo[j]||(j="klasik"),j===W)return;let X=ae(te(j)),V=W&&B[W];W=j,E.geometry=X.base,A.geometry=X.hair,C.geometry=X.gloss,n.value.set(X.W.skin||"#ffe0c0"),ql({skin:X.W.skin||"#ffe0c0",bird:X.W.bird},z.image),z.needsUpdate=!0,V&&(V.base.dispose(),V.hair.dispose(),V.gloss.dispose()),k&&(l.head.remove(k),k.geometry.dispose(),k.material.dispose(),k=null),X.glass&&(k=X.glass(e),l.head.add(k)),he.costume=j,he.keeps=!!X.W.keep};yield*te("klasik");let Ue=[E,A,C];for(let j of Ue)j.frustumCulled=!1,j.receiveShadow=!0,j.castShadow=j!==A,o.add(j);let me=new Float32Array(_s),ge=new Float32Array(_s),Ee=me,we={id:null,k:1,faceNow:"calm",hat:0,hatv:0,bent:0,px:0,py:0,mood:null,moodT:0,seen:!1,last:-1,cape:0},ke=fo*2,De=(j,X,V,D)=>{for(let w=0;w<2;w++){let re=w?"F":"N",I=w?-1:1,q=w?ct.aF:ct.aN,Q=w?ct.zaF:ct.zaN,_e=j+(w?1:-1)*.8,le=X-2,J=j+(w?1:-1)+Ee[q],pe=X-2+Ee[q+1],R=j+(w?1:-1)+Ee[q+2],T=X-2+Ee[q+3],ie=Ee[Q]*I,xe=Ee[Q+1]*I,se=Math.hypot(J-_e,pe-le),U=mo(1.08-(se-4.2)*.02,.9,1.08);l.span("au"+re,_e,le,gs[2]*I,J,pe,ie,U),l.chain("al"+re,"au"+re,J,pe,ie,R,T,xe,U);let $=l["ha"+re];$.position.set(R,T,xe),$.quaternion.copy(l["al"+re].quaternion).multiply(Ye);let N=w?ct.lF:ct.lN,K=w?ct.zlF:ct.zlN,fe=w?ct.tF:ct.tN,Ie=V+(w?.8:-.8),H=V+Ee[N],Le=D+Ee[N+1],Re=V+Ee[N+2],ze=D+Ee[N+3],He=Ee[K]*I,We=Ee[K+1]*I;l.span("lu"+re,Ie,D,po[2]*I,H,Le,He,1),l.chain("ll"+re,"lu"+re,H,Le,He,Re,ze+.4,We,1);let Be=Ee[fe],lt=Math.cos(Be),yt=Math.sin(Be),ee=l["fo"+re];ee.position.set(Re+Ee[fe+1]-(vs[0]*lt-vs[1]*yt),ze+Ee[fe+2]-(vs[0]*yt+vs[1]*lt),We),ee.rotation.set(0,-.1*I,Be)}},Ye=l.alN.lay.clone().invert(),ue=(j,X)=>{let V=Ee[ct.nx],D=Ee[ct.ny],w=Ee[ct.hx],re=Ee[ct.hy],I=Math.atan2(D-re,V-w)-fo/2;l.pel.position.set(w,re,0),l.pel.rotation.z=I*.6,l.span("body",w,re,0,V,D,0,1),l.neck.position.set(V,D,0),l.neck.rotation.z=I*.85;let q=V+Ee[ct.dx]+da[0],Q=D+Ee[ct.dy]+da[1]-Ka[1],_e=e.time.value,le=e.calm;l.head.position.set(q,Q,0),l.head.rotation.set(0,-(j.yaw===void 0?Ee[ct.yaw]:j.yaw)-(le?0:.05*Math.sin(_e*1.7)),I*.12+(j.nod||0),"YZX"),De(V,D,w,re);let J=X>0?(j.dy||0)+(j.y||0)-we.py:0;we.py=(j.dy||0)+(j.y||0);let pe=-Ee[ct.hat]*.15+mo(J*.05,-.25,.25);X>0&&!le&&!j.snap&&!e.cut?(we.hatv+=((pe-we.hat)*260-we.hatv*15)*X,we.hat=mo(we.hat+we.hatv*X,-.6,.6)):(we.hat=pe,we.hatv=0);let R=Ee[ct.bare]>.5&&!he.keeps;if(l.hat.rotation.set(0,0,.1+we.hat),l.hat.position.copy(l.hat.rest),l.hat.position.y-=.9*Ee[ct.low],(j.bend||we.bent)&&(we.bent=j.bend||0,l.hat.scale.y=1-.72*we.bent,l.hat.rotation.z+=.3*we.bent),l.pom.rotation.z=we.hat*.8,l.pom.position.copy(l.pom.rest),l.pom.position.x-=we.hat*1.2,l.curl.scale.setScalar(R?1:.001),R)if(j.hat){let N=Ee[ct.swing]*fo/180,K=(Ee[ct.turn]+(j.turn||0))*ke-N,fe=N?0:15,Ie=Math.cos(K),H=Math.sin(K),Le=j.hat[1]-fe;l.hat.position.set(j.hat[0]*Ie-Le*H,j.hat[0]*H+Le*Ie+fe,j.hat[2]||0),l.hat.rotation.z=(j.hat[3]||0)+K,Ce()}else l.hat.scale.setScalar(.001);else l.hat.scale.set(1,1-.45*Ee[ct.low],1);if(l.c0.scale.x<.5)for(let N of["c0","c1","tail"])l[N]&&l[N].scale.setScalar(1);let T=Ee[ct.wind],ie=le?0:Math.sin(_e*9)*.1*T;we.cape=TM(we.cape,.12+T*.3,14,X||1),l.c0.position.set(V-2*Math.cos(I),D-1,0),l.c0.rotation.z=I-we.cape*.8-ie;let xe=Math.cos(l.c0.rotation.z),se=Math.sin(l.c0.rotation.z),U=l.c1.rest.x-l.c0.rest.x,$=l.c1.rest.y-l.c0.rest.y;l.c1.position.set(l.c0.position.x+U*xe-$*se,l.c0.position.y+U*se+$*xe,0),l.c1.rotation.z=I-we.cape*1.7-ie*2,l.tail.rotation.z=le?0:.12*Math.sin(_e*8)*(1+T),r.set(-.1-T*.28,.02+mo(-J*.12,-.3,.3),0)},oe=e.scene.matrixWorld.clone(),ve=new ne,Ce=()=>{l.head.updateMatrix(),oe.copy(l.head.matrix).invert(),ve.copy(l.hat.position).applyMatrix4(oe);let j=l.hat.rotation.z;l.hat.position.copy(ve),l.hat.quaternion.copy(l.head.quaternion).invert(),Y.setFromAxisAngle(G,j),l.hat.quaternion.multiply(Y)},Me={id:"",v:new Float32Array(_s),face:"",bare:!1,sunk:!1},Ne=(j,X,V)=>{let D=Lp(j,Math.ceil(X)),w=X-Math.floor(X);for(let I=0;I<_s;I++)Me.v[I]=V.v[I]+(D.v[I]-V.v[I])*w;let re=w<.5?V:D;return Me.id=j,Me.face=re.face,Me.bare=re.bare,Me.sunk=re.sunk,Me},G=new ne(0,0,1),Y=l.head.quaternion.clone(),he={group:s,rig:l,now:me,soot:a,costume:null,keeps:!1,POSES:Lu,wear:ye,sew:te,meshes:[E,A,C,O],K:ct,has:j=>!!Lu[j.replace("zipir.","")],pose(j,X,V){let D=Lp(j.replace("zipir.",""),Math.floor(X));if(!D)return!1;V.flow&&(D=Ne(j.replace("zipir.",""),X,D));let w=e.dt;we.seen=!0;let re=V.dx||0,I=V.dy||0;if(V.snap||e.snap||e.cut||!we.id||!we.last)me.set(D.v),me[ct.ox]=re,me[ct.oy]=I,we.k=1,we.id=D.id;else{D.id!==we.id&&(ge.set(me),we.k=0,we.id=D.id),we.k=Math.min(1,we.k+w/AM);let se=we.k;if(se>=1)me.set(D.v),me[ct.ox]=re,me[ct.oy]=I;else{for(let $=0;$<_s;$++)me[$]=ge[$]+(D.v[$]-ge[$])*se;let U=D.v[ct.turn]-ge[ct.turn];U-=Math.round(U),me[ct.turn]=ge[ct.turn]+U*se,me[ct.ox]=ge[ct.ox]+(re-ge[ct.ox])*se,me[ct.oy]=ge[ct.oy]+(I-ge[ct.oy])*se}}ue(V,w);let q=(me[ct.turn]+(V.turn||0))*-ke,Q=me[ct.swing]*fo/180,_e=q+Q,le=0,J=Q?0:15,pe=Math.cos(_e),R=Math.sin(_e);s.position.set(V.x+me[ct.ox],V.y+me[ct.oy],V.z||0),s.rotation.y=V.way||0,o.position.set(le-(le*pe-J*R),J-(le*R+J*pe),0),o.rotation.z=_e,a.value=V.soot||0,we.mood&&(we.moodT-=w)<=0&&(we.mood=null);let T=V.face||D.face;we.mood&&(T==="calm"||T==="glad")&&(T=we.mood),T==="calm"&&(e.time.value*.31+.2)%1<.028&&(T="shut"),V.soot>.5&&(T="soot"),T!==we.faceNow&&(we.faceNow=T);let ie=jl.indexOf(T);i.value.set(ie%4,1-(ie>>2)),(T==="dizzy"||V.soot>.5&&D.face==="dizzy")&&!D.sunk&&this.stars(V);let xe=D.sunk?.001:1;return l.head.scale.setScalar(xe),l.haN.scale.setScalar(xe),l.haF.scale.setScalar(xe),V.size?s.scale.set(V.size[0],V.size[1],V.size[2]):s.scale.setScalar(1),s.visible=!V.hide,!0},strip(){for(let j of["hat","pom","c0","c1","tail"])l[j]&&l[j].scale.setScalar(.001)},stars(j){let X=e.time.value*(e.calm?0:4.6),V=o.rotation.z,D=Math.cos(V),w=Math.sin(V),re=l.head.position.x-.3,I=l.head.position.y+6.2,q=s.position.x+o.position.x+re*D-I*w,Q=s.position.y+o.position.y+re*w+I*D;for(let _e=0;_e<4;_e++){let le=X+_e*fo/2;e.fx.star(q+Math.cos(le)*6.5,Q+Math.sin(le)*1.3,(j.z||0)+Math.sin(le)*6.5,1.5+.5*Math.sin(le),le,1)}},feel(j,X){we.mood=j,we.moodT=X},begin(){we.seen=!1},end(){we.seen?we.last=1:(s.visible=!1,we.last=0,we.id=null)},free(){_u(z);for(let j in B)B[j].base.dispose(),B[j].hair.dispose(),B[j].gloss.dispose()}};ye("klasik");for(let j of Ue)j.bind(l.skeleton,j.matrixWorld);return l.group.updateMatrixWorld(!0),he}var Pu=(e,t,r,a)=>{let i=null,n=null,s=new Ze,o={x:0,hero:40,ground:260,sky:260,unit:2,upright:!0},c=(_,g,m)=>{e.engine.aim(o);let{R:y,scene:b}=e.engine,x=m.w*m.s,L=m.h*m.s;(!i||i.width!==x||i.height!==L)&&(i&&i.dispose(),i=new ur(x,L)),n||(n=new di),n.left=m.x0-.5,n.right=m.x0-.5+m.w,n.bottom=m.y0,n.top=m.y0+m.h,n.near=1,n.far=900,n.position.set(0,0,400),n.updateProjectionMatrix(),n.updateMatrixWorld(),e.zipir.costume!==(m.costume||"klasik")&&e.zipir.wear(m.costume||"klasik"),r();for(let B in t)t[B].warm&&t[B].api.hush&&t[B].api.hush();let S=!1,f=Object.values(t).map(B=>B.group).filter(B=>B&&B.visible);for(let B of f)B.visible=!_.startsWith("zipir.");let M=()=>{for(let B of f)B.visible=!0};if(_.startsWith("zipir.")){S=e.zipir.pose(_,g,Object.assign({x:0,y:0,snap:!0},m.more));for(let B in t)t[B].api.with&&t[B].warm&&t[B].api.with(_,g,m)}else for(let B of e.first?[e.first,...Object.keys(t)]:Object.keys(t)){let W=t[B];if(W&&W.api.figure&&W.warm&&(S=W.api.figure(_,g,m.look,m))){W.group.parent!==b&&(b.add(W.group),W.probed=!0),m.strip&&W.api.strip&&W.api.strip();break}}if(a(),m.strip&&e.zipir.strip(),!S)return M(),null;let E=e.hall.front.visible,A=e.fx.mesh.visible&&!m.fire,C=y.getClearColor(s).clone(),z=y.getClearAlpha();if(e.hall.front.visible=!1,A&&(e.fx.mesh.visible=!1),m.real){let B=e.engine.shoot(n,x,L);e.hall.front.visible=E,A&&(e.fx.mesh.visible=!0);for(let W in t)t[W].probed&&(b.remove(t[W].group),t[W].probed=!1);return M(),B}y.setRenderTarget(i),y.setClearColor("#000",0),y.clear(),y.render(b,n);let F=new Uint8Array(x*L*4);y.readRenderTargetPixels(i,0,0,x,L,F),y.setRenderTarget(null),y.setClearColor(C,z),e.hall.front.visible=E,A&&(e.fx.mesh.visible=!0);for(let B in t)t[B].probed&&(b.remove(t[B].group),t[B].probed=!1);M();let O=new Uint8Array(x*L);for(let B=0;B<x*L;B++)O[B]=F[B*4+3]>127?1:0;return{W:x,H:L,s:m.s,x0:m.x0,y0:m.y0,on:O,rgb:F}},l=_=>{let{R:g,scene:m}=e.engine,y=_.w*_.s,b=_.h*_.s,x=[e.hall.front,e.things.many.signA,e.things.many.signB].concat(_.fire?[]:[e.fx.mesh]).filter(E=>E&&E.visible);(!i||i.width!==y||i.height!==b)&&(i&&i.dispose(),i=new ur(y,b)),n||(n=new di),n.left=_.x0-.5,n.right=_.x0-.5+_.w,n.bottom=_.y0,n.top=_.y0+_.h,n.near=1,n.far=900,n.position.set(0,0,400),n.updateProjectionMatrix(),n.updateMatrixWorld();for(let E of x)E.visible=!1;let L=g.getClearColor(s).clone(),S=g.getClearAlpha();g.setRenderTarget(i),g.setClearColor("#000",0),g.clear(),g.render(m,n);let f=new Uint8Array(y*b*4);g.readRenderTargetPixels(i,0,0,y,b,f),g.setRenderTarget(null),g.setClearColor(L,S);for(let E of x)E.visible=!0;let M=new Uint8Array(y*b);for(let E=0;E<y*b;E++)M[E]=f[E*4+3]>127?1:0;return{W:y,H:b,s:_.s,x0:_.x0,y0:_.y0,on:M,rgb:f}},h=(_,g,m)=>{let y=new Uint8Array(_.W*_.H),b=(x,L)=>{for(let S=0;S<x.lo.length;S++)if(!(x.hi[S]<x.lo[S]))for(let f=(x.x+S-_.x0)*_.s;f<(x.x+S-_.x0+1)*_.s;f++)for(let M=(x.lo[S]-_.y0)*_.s;M<(x.hi[S]+1-_.y0)*_.s;M++)f>=0&&f<_.W&&M>=0&&M<_.H&&(y[M*_.W+f]=L)};return m!=="body"&&g.tip&&b(g.tip,1),m==="tip"||b(g,1),y},d=_=>{let g=new Uint8Array(_.W*_.H);for(let m=0;m<_.W;m++){let y=-1,b=-1;for(let x=0;x<_.H;x++)_.on[x*_.W+m]&&(y<0&&(y=x),b=x);if(y>=0)for(let x=y;x<=b;x++)g[x*_.W+m]=1}return g},u=(_,g,m)=>{let y=[];for(let b=0;b<m;b++)for(let x=0;x<g;x++)_[b*g+x]&&(!x||!b||x===g-1||b===m-1||!_[b*g+x-1]||!_[b*g+x+1]||!_[(b-1)*g+x]||!_[(b+1)*g+x])&&y.push(x,b);return y};return{probe:c,compare:(_,g)=>{let m=h(_,g,"body"),y=_.on.slice(),b=g.tip?h(_,g,"tip"):null,x=_.W,L=_.H,S=3*_.s;if(b){let F=new Uint8Array(x*L),O=new Uint8Array(x*L);for(let B=0;B<L;B++)for(let W=0;W<x;W++)if(b[B*x+W])for(let k=-S;k<=S;k+=2)for(let Z=-S;Z<=S;Z+=2){let te=W+Z,ae=B+k;te>=0&&ae>=0&&te<x&&ae<L&&(F[ae*x+te]=1)}for(let B=0;B<x*L;B++)F[B]&&!m[B]&&(y[B]=0)}let f=d({..._,on:y}),M=u(m,x,L),E=u(f,x,L),A=(F,O)=>{let B=0,W=0,k="";for(let Z=0;Z<F.length;Z+=2){let te=1e9;for(let ae=0;ae<O.length;ae+=2){let ye=F[Z]-O[ae],Ue=F[Z+1]-O[ae+1],me=ye*ye+Ue*Ue;me<te&&(te=me)}te=Math.sqrt(te)/_.s,B+=te,te>W&&(W=te,k=(F[Z]/_.s+_.x0).toFixed(0)+","+(F[Z+1]/_.s+_.y0).toFixed(0))}return{mean:B/(F.length/2||1),worst:W,at:k}},C=A(M,E),z=A(E,M);return{mean:Math.max(C.mean,z.mean),worst:Math.max(C.worst,z.worst),at:C.worst>z.worst?C.at+" (missing)":z.at+" (too much)"}},sketch:(_,g,m,y,b,x)=>{let L=h(g,m,"body"),S=m.tip?h(g,m,"tip"):null,f=document.createElement("canvas");f.width=g.W,f.height=g.H;let M=f.getContext("2d"),E=M.createImageData(g.W,g.H),A=new Set,C=u(L,g.W,g.H);for(let O=0;O<C.length;O+=2)A.add(C[O+1]*g.W+C[O]);let z=S?u(S,g.W,g.H):[],F=new Set;for(let O=0;O<z.length;O+=2)F.add(z[O+1]*g.W+z[O]);for(let O=0;O<g.H;O++)for(let B=0;B<g.W;B++){let W=O*g.W+B,k=((g.H-1-O)*g.W+B)*4,Z=A.has(W)?[255,0,60]:F.has(W)?[0,150,255]:g.on[W]?[Math.min(255,g.rgb[W*4]*1.5+30),Math.min(255,g.rgb[W*4+1]*1.5+30),Math.min(255,g.rgb[W*4+2]*1.5+30)]:[223,230,234];E.data[k]=Z[0],E.data[k+1]=Z[1],E.data[k+2]=Z[2],E.data[k+3]=255}M.putImageData(E,0,0),_.imageSmoothingEnabled=!1,_.drawImage(f,y,b,g.W/g.s*x,g.H/g.s*x)},scene:l}};var{lerp:Ql,clamp:vi}=Fi,ar=Math.PI,RM=.065,_i=(...e)=>new ne(...e),CM=[[-4,2],[-7,7],[-6,13]],Up={run:[{dy:0,wob:-1,head:[0,1],legs:[[3.2,-4,6,0],[-3.8,-4,-7,0],[-.4,-4,-6,0],[2.4,-4,7,0]],tail:[[-4,2],[-7,7],[-6,13]]},{dy:2,wob:1,head:[0,-1],legs:[[.8,-4,0,0],[-1,-2.8,0,3],[2,-2.8,0,3],[-.4,-4,0,0]],tail:[[-4,1],[-6,7],[-8,13]]},{dy:0,wob:-1,head:[0,1],legs:[[-.4,-4,-6,0],[2.4,-4,7,0],[3.2,-4,6,0],[-3.8,-4,-7,0]],tail:[[-4,2],[-7,7],[-6,13]]},{dy:2,wob:1,head:[0,-1],legs:[[2,-2.8,0,3],[-.4,-4,0,0],[.8,-4,0,0],[-1,-2.8,0,3]],tail:[[-4,1],[-6,7],[-4,13]]}],awake:[{dy:0,wob:-1,head:[0,1],legs:[[3.2,-4,6,0],[-3.8,-4,-7,0],[-.4,-4,-6,0],[2.4,-4,7,0]],tail:[[-4,2],[-7,7],[-6,13]],eyes:"open"},{dy:1,wob:1,legs:[[2,-4,3,0],[-2.4,-3.15,-3.5,2.12],[.8,-3.15,-3,2.12],[1,-4,3.5,0]],tail:[[-4,1.29],[-6.29,7],[-7,13]],eyes:"open"},{dy:2,wob:1,head:[0,-1],legs:[[.8,-4,0,0],[-1,-2.8,0,3],[2,-2.8,0,3],[-.4,-4,0,0]],tail:[[-4,1],[-6,7],[-8,13]],eyes:"open"},{dy:1,wob:-1,legs:[[-.4,-4,-3,0],[.4,-3.15,3.5,2.12],[3.2,-3.15,3,2.12],[-1.8,-4,-3.5,0]],tail:[[-4,1.29],[-6.29,7],[-7,13]],eyes:"open"},{dy:0,wob:-1,head:[0,1],legs:[[-.4,-4,-6,0],[2.4,-4,7,0],[3.2,-4,6,0],[-3.8,-4,-7,0]],tail:[[-4,2],[-7,7],[-6,13]],eyes:"open"},{dy:1,wob:1,legs:[[.8,-3.15,-3,2.12],[1,-4,3.5,0],[2,-4,3,0],[-2.4,-3.15,-3.5,2.12]],tail:[[-4,1.29],[-6.29,7],[-5,13]],eyes:"open"},{dy:2,wob:1,head:[0,-1],legs:[[2,-2.8,0,3],[-.4,-4,0,0],[.8,-4,0,0],[-1,-2.8,0,3]],tail:[[-4,1],[-6,7],[-4,13]],eyes:"open"},{dy:1,wob:-1,legs:[[3.2,-3.15,3,2.12],[-1.8,-4,-3.5,0],[-.4,-4,-3,0],[.4,-3.15,3.5,2.12]],tail:[[-4,1.29],[-6.29,7],[-5,13]],eyes:"open"}],trot:[{dy:0,wob:-1,head:[0,1],legs:[[3.2,-4,6,0],[-3.8,-4,-7,0],[-.4,-4,-6,0],[2.4,-4,7,0]],tail:[[-4,2],[-7,7],[-6,13]]},{dy:1,wob:1,legs:[[2,-4,3,0],[-2.4,-3.15,-3.5,2.12],[.8,-3.15,-3,2.12],[1,-4,3.5,0]],tail:[[-4,1.29],[-6.29,7],[-7,13]]},{dy:2,wob:1,head:[0,-1],legs:[[.8,-4,0,0],[-1,-2.8,0,3],[2,-2.8,0,3],[-.4,-4,0,0]],tail:[[-4,1],[-6,7],[-8,13]]},{dy:1,wob:-1,legs:[[-.4,-4,-3,0],[.4,-3.15,3.5,2.12],[3.2,-3.15,3,2.12],[-1.8,-4,-3.5,0]],tail:[[-4,1.29],[-6.29,7],[-7,13]]},{dy:0,wob:-1,head:[0,1],legs:[[-.4,-4,-6,0],[2.4,-4,7,0],[3.2,-4,6,0],[-3.8,-4,-7,0]],tail:[[-4,2],[-7,7],[-6,13]]},{dy:1,wob:1,legs:[[.8,-3.15,-3,2.12],[1,-4,3.5,0],[2,-4,3,0],[-2.4,-3.15,-3.5,2.12]],tail:[[-4,1.29],[-6.29,7],[-5,13]]},{dy:2,wob:1,head:[0,-1],legs:[[2,-2.8,0,3],[-.4,-4,0,0],[.8,-4,0,0],[-1,-2.8,0,3]],tail:[[-4,1],[-6,7],[-4,13]]},{dy:1,wob:-1,legs:[[3.2,-3.15,3,2.12],[-1.8,-4,-3.5,0],[-.4,-4,-3,0],[.4,-3.15,3.5,2.12]],tail:[[-4,1.29],[-6.29,7],[-5,13]]}],crouch:[{dy:-1,sq:2,head:[0,3],legs:[[4,-3,0,0],[3,-.6,5,6.5,1],[4,-3,-1,0],[3,.4,5.8,8.3,1]],tail:[[-6,-1],[-11,0],[-14,4]],eyes:"open"}],up:[{dy:2,len:1,head:[1,3],legs:[[-1,-5,-5,-1,1],[4,1,7,8.6,1],[-1,-5,-7,0,1],[4,2,8,10.6,1]],tail:[[-4,-2],[-8,-3],[-12,-1]],eyes:"open"}],leap:[{dy:2,len:1,wob:-1,wind:2,head:[2,1],legs:[[-3,-2,-7,6,1],[5,1,12,8.4,1],[-6,-1,-11,8,1],[5,2,13,10.4,1]],tail:[[-5,1],[-10,3],[-15,2]],eyes:"open",mouth:"open"}],down:[{dy:2,len:.6,wob:-2,wind:3,head:[1,-1],legs:[[-3,0,-5.6,8.6,1],[2,-5,4.2,0],[-3,1,-6.4,10.4,1],[2,-5,5.2,1]],tail:[[-3,4],[-5,10],[-3,16]],eyes:"wide"}],land:[{dy:-3,sq:4,wob:1,head:[0,3],legs:[[2,-3,-2,0],[-1,-3,3,0],[2,-3,-2,0],[-1,-3,3,0]],tail:[[-4,4],[-6,9],[-3,14]],eyes:"shut"},{dy:-1,wob:2,head:[0,-1],legs:[[1,-4,0,0],[-1,-4,1,0],[1,-4,0,0],[-1,-4,1,0]],tail:[[-4,1],[-8,6],[-8,12]]}],stand:[{dy:0,legs:[[1,-4,0,0],[-1,-4,0,0],[1,-4,0,0],[-1,-4,0,0]],tail:[[-4,1],[-6,-4],[-3,-9]]},{dy:0,wob:1,head:[0,-1],legs:[[1,-4,0,0],[-1,-4,0,0],[1,-4,0,0],[-1,-4,0,0]],tail:[[-4,0],[-8,-4],[-9,-8]],eyes:"shut"}],yawn:[{dy:0,head:[0,1],legs:[[1,-4,0,0],[-1,-4,0,0],[1,-4,0,0],[-1,-4,0,0]],tail:[[-4,1],[-6,-4],[-3,-9]],eyes:"shut",mouth:"open"},{dy:0,head:[-1,3],legs:[[1,-4,0,0],[-1,-4,0,0],[1,-4,0,0],[-1,-4,0,0]],tail:[[-5,1],[-8,4],[-9,9]],eyes:"shut",mouth:"yawn"}],shock:[{dy:-1,sq:1,wob:-1,wind:4,head:[-2,1],legs:[[3,-3,4,0],[3,-3,6,0],[3,-3,4,0],[3,-3,6,0]],tail:[[-3,5],[-3,11],[-3,17]],eyes:"wide",mouth:"yawn"},{dy:-2,sq:2,wob:1,wind:4,head:[-2,0],legs:[[3,-3,5,0],[3,-3,7,0],[3,-3,5,0],[3,-3,7,0]],tail:[[-4,5],[-5,11],[-4,17]],eyes:"wide",mouth:"yawn"}],sit:[{sit:1,legs:[[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14],[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14]],tail:[[-5,-1.4],[-8,1],[-8.4,3.4]],eyes:"wide"},{sit:1,legs:[[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14],[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14]],tail:[[-5,-1.4],[-8,2],[-8.4,5.4]],eyes:"shut"}],eat:[{sit:1,legs:[[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14],[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14]],tail:[[-5,-1.4],[-8,1],[-8.4,3.4]],eyes:"love",mouth:"open"},{sit:1,head:[0,-1],legs:[[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14],[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14]],tail:[[-5,-1.4],[-8,2],[-8.4,5.4]],eyes:"shut",mouth:"full"},{sit:1,legs:[[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14],[6,0,9,0,0,-8,5.5],[2,-6,2,0,0,5,14]],tail:[[-5,-1.4],[-8,1],[-8.4,3.4]],eyes:"shut"}]},go="#eb9f2e",Ip="#f9d389",Iu="#fbe9c4",NM="#f3bd62",LM="#6e2f10",_o=[-14,13],ic=[9,13],Fu=[-3,12.5],$a=[16,19.3,0],ec={h:{t:[-14,10],k:[-13,6],f:[-14,2.2],z:5.8},f:{t:[9,10],k:[8,6],f:[9,2.2],z:5.9}},Sa=[-20.5,14.5],ys=5,vo=[["hN","h",1,0],["fN","f",1,0],["hF","h",-1,4],["fF","f",-1,4]],Du={klasik:{cloth:["#c4142c","#ffc24a","star"]},kaptan:{cloth:["#1d3f94","#ffc24a","line"]},asci:{cloth:["#fff4e2","#d3182a","check"]},kovboy:{cloth:["#8a5226","#e0b060","zig"]},tavuk:{cloth:["#ffd24a","#fff8ea","dot"]},sihirbaz:{cloth:["#2450b8","#ffd24a","star"]},astronot:{cloth:["#d9d6e2","#f0701e","line"]},yildiz:{cloth:["#8c2f8a","#ffd24a","dot"],mane:["#8c2f6a","#a83f86","#c45aa0","#d878b4","#7a2560","#e89ac8"],tuft:"#a83f86"}},ac=64,Dp=new Map,PM={half:-.05,open:-.6,shut:1,wide:-1.05,love:-1.05},IM={open:.5,yawn:.95,full:.12},DM=(e,t)=>{let r=Up[e];if(!r)return null;let a=(t%r.length+r.length)%r.length,i=e+a,n=Dp.get(i);if(n)return n;let s=r[a],o=new Float32Array(ac),c=0,l=(...y)=>{for(let b of y)o[c++]=b},h=s.dy||0,d=s.len||0,u=s.sq||0,p=s.wob||0,v=s.head||[0,0];s.sit?l(-6.5,9.2,.35,1.14,1.02,-2.4,14.6,1.02,.68,.98,2,18,1.2,1,.98,6+v[0]+2,29+v[1]+.8,.02):l(_o[0]-d,13+h-u*.5,0,1+u*.05,1-u*.055,Fu[0],12.5+h-u*.62-p*.35,0,1+d*.07+u*.02,1-u*.075+p*.02,ic[0]+d,13+h-u*.5,0,1,1-u*.055,$a[0]+d+v[0],$a[1]+.4+h+v[1],s.nod||0),l(IM[s.mouth]||0,PM[s.eyes||"half"],s.eyes==="wide"?1.14:1),s.legs.forEach((y,b)=>{let x=b%2===0,L=vo[b][3],S=s.sit?y[5]:(x?_o[0]-d:ic[0]+d)+L,f=s.sit?y[6]:10+h;l(S-L*.4,f,S+y[0],f+y[1]+.2,S+y[2],y[3]+2.1,y[4]?x?-1.15:-.3:0)});let _=s.tail||CM,g=s.sit?-13:_o[0]-d-5.5,m=s.sit?4.4:14.4+h;l(g,m);for(let y of _)l(g+y[0],m+y[1]);return l(s.wind||0,s.eyes==="love"?1:0,s.sit?1:0,0,0),n={id:i,v:o},Dp.set(i,n),n},UM=21,tc=49,Uu=57,FM=58,rc=59,Ms=60,xs=61;function*Fp(e){let t=e.T,r=e.mats,a=new ne,i={value:0},n=new nr;n.visible=!1;let s={hips:[_o[0],_o[1],0],belly:[Fu[0],Fu[1],0],chest:[ic[0],ic[1],0],head:$a},o=(D,w,re,I,q)=>{s[D]=[$a[0]+w,$a[1]+re,$a[2]+I,q||"head"]};o("jaw",2,-3.6,0),o("love",5.6,1.9,0);for(let D of[1,-1]){let w=D>0?"N":"F";o("eye"+w,5.35,1.75,3.15*D),o("lid"+w,5.35,1.75,3.15*D),o("ear"+w,-1.6,6.2,5*D)}for(let[D,w,re]of vo){let I=ec[w],q=I.z*re;s[D+"u"]=[I.t[0],I.t[1],q,0,I.k[0],I.k[1],q],s[D+"l"]=[I.k[0],I.k[1],q,0,I.f[0],I.f[1],q],s[D+"p"]=[I.f[0],I.f[1],q]}for(let D=0;D<3;D++)s["t"+D]=[Sa[0]-D*ys,Sa[1],0,0,Sa[0]-(D+1)*ys,Sa[1],0];s.tuft=[Sa[0]-3*ys,Sa[1],0];let c=new ca(s),l=D=>c.n(D);n.add(c.group);let h=(D,w,re,I,q,Q,_e,le)=>Object.assign({e:[D,w,re,I,q,Q],b:l(_e),col:go,k:5},le),d=[h(-14.1,13.2,0,8.5,8.4,8.4,"hips"),h(-3,13.4,0,13.4,8.1,9.2,"belly",{k:6}),h(-3,11,0,11.6,6,8.6,"belly",{col:Ip}),h(9,13.4,0,8,8.2,8.2,"chest",{k:6}),h(12,15,0,6.2,7,7,"chest",{k:4}),h(-14,10.6,5.4,5.4,6,3.7,"hips",{k:3}),h(-14,10.6,-5.4,5.4,6,3.7,"hips",{k:3}),h(9.2,11,5.4,4.6,5.4,3.6,"chest",{k:3}),h(9.2,11,-5.4,4.6,5.4,3.6,"chest",{k:3})],u=[];for(let[D,w,re]of vo){let I=ec[w],q=I.z*re,Q=w==="h";u.push({c:[I.t[0],I.t[1],q*.95,Q?3.9:3.6,I.k[0],I.k[1],q,2.9],b:l(D+"u"),col:go,k:3},{c:[I.k[0],I.k[1],q,2.9,I.f[0],I.f[1],q,2.5],b:l(D+"l"),col:go,k:2.5},h(I.f[0]+.9,I.f[1]-.5,q,4.1,2,3.1,D+"p",{col:NM,k:2,fur:.6}));for(let _e of[-1.8,0,1.8])u.push(h(I.f[0]+3-Math.abs(_e)*.35,I.f[1]-.9,q+_e,1.6,1.6,1.15,D+"p",{col:Ip,k:.7,fur:.4}))}let p=wt([...d,...u],{cell:1.9,soft:3.6,blend:1.3,ao:6,paint:(D,w,re,I,q,Q)=>{let _e=vi(-I[1]*1.5-.1,0,1)*vi((11-w)/5,0,1)*(w>4.5?1:0),le=[.93,.76,.5];for(let pe=0;pe<3;pe++)q[pe]=Ql(q[pe],le[pe],_e*.85);let J=vi(I[1]*1.4-.6,0,1);return q[0]*=1-.1*J,q[1]*=1-.2*J,q[2]*=1-.3*J,Q*(w<6?.7:1.05)}});yield;let v=(D,w)=>{let re=Ql(-11,4,D),I=Ql(-1.45,1.45,w),q=Math.cos(I),Q=Math.sin(I),_e=4;for(let J=0;J<24;J++){let pe=p.field(re,12.4+q*_e,Q*_e);if(pe>1.1)break;_e+=Math.max(.15,1.15-pe)*.8}let le=Math.sin(D*22)*.28*Math.pow(Math.abs(w-.5)*2,3);return[re,12.4+q*(_e+le),Q*(_e+le)]},_=(D,w)=>{for(let re of[.2,.8]){let I=Math.abs(D-.5)*15,q=Math.abs(w-re)*26;if(Math.sqrt(I)+Math.sqrt(q)<2)return!0}return!1},g={star:_,line:(D,w)=>Math.abs(Math.abs(w-.5)-.22)<.018,check:(D,w)=>(Math.floor(D*8)+Math.floor(w*14))%2===0,zig:(D,w)=>Math.abs((w*26+Math.abs(D*5%1-.5)*3)%8-4)<.8,dot:(D,w)=>Math.hypot(D*4%1-.5,w*7%1-.5)<.24},m=Jt(26,44,v,{fur:.1,share:p.share,flip:!0,col:"#fff",shade:(D,w)=>1-.3*Math.pow(Math.abs(w-.5)*2,4)}),y=[];for(let D=0;D<=44;D++)for(let w=0;w<=26;w++)y.push([w/26,D/44]);yield;let b=[];for(let D=0;D<3;D++)b.push({c:[Sa[0]-D*ys+(D?0:2),Sa[1],0,1.75-D*.15,Sa[0]-(D+1)*ys,Sa[1],0,1.6-D*.15],b:l("t"+D),col:go,k:1,fur:.7});let x=[Sa[0]-3*ys,Sa[1]],L=wt(b,{cell:1.1,soft:1.8,ao:2}),S=wt([h(x[0]-.6,x[1],0,3.1,2.2,2.2,"tuft",{col:"#ffffff",fur:2.4})],{cell:1.2,ao:1});yield;let f=l("head"),M=(D,w,re)=>[$a[0]+D,$a[1]+w,re],E=(D,w,re,I,q,Q,_e)=>Object.assign({e:[...M(D,w,re),I,q,Q],b:f,col:go,fur:.7,k:2},_e),A=[E(0,.3,0,6.3,6.6,7.1),E(5.9,-2,0,3.6,3,3.8,{col:Iu,fur:.4}),{c:[...M(3.6,2.6,0),2.4,...M(8,.2,0),1.75],b:f,col:"#f2b04a",fur:.35,k:1.6}];for(let D of[1,-1])A.push(E(2.6,-3,4.2*D,3.6,3.3,3.2,{col:"#f6c063"}),E(4.4,4.15,3.1*D,2.3,1.35,2.7,{k:1.4,col:"#d98722"}),E(7.4,-2.75,1.95*D,2.5,2.2,2.4,{col:Iu,fur:.4,k:.8}),Object.assign(E(5.9,1.7,3.2*D,2.1,1.9,2.1),{cut:!0,k:.6}));let C=wt(A,{cell:1.15,soft:1,blend:.55,ao:2.4,paint:(D,w,re,I,q,Q)=>{let _e=D-$a[0],le=w-$a[1];if(_e>6.3&&le<-1)for(let J of[1,-1])for(let pe of[[8.3,-2.2,3.4],[7.6,-3.2,4],[9,-3.2,2.9]])Math.hypot(_e-pe[0],le-pe[1],re-pe[2]*J)<.55&&(q[0]*=.35,q[1]*=.25,q[2]*=.2);return Q}});yield;let z=wt([E(-3.6,0,0,4.6,7.4,7.8,{col:"#ffffff",fur:2.2})],{cell:2.4}),F=wt([E(4.9,-5.4,0,3.3,1.7,3.1,{col:Iu,fur:.5,b:l("jaw")}),E(2.4,-4.9,0,2.6,2,3.5,{col:"#f2c676",fur:.6,b:l("jaw")})],{cell:1.15,ao:1}),O=[];yield;for(let D of[1,-1]){let w=D>0?"N":"F";O.push(wt([E(-1.6,7.7,5.5*D,1.7,3,2.9,{b:l("ear"+w),fur:.8}),E(-.4,7.9,5.6*D,1.5,2.1,2,{b:l("ear"+w),col:"#e98a7a",fur:.5,k:.4})],{cell:1.15,ao:1})),O.push(Te(new Ve(2.42,14,6,0,ar*2,0,ar*.5),{at:M(5.35,1.75,3.15*D),col:"#dc8d26",b:l("lid"+w),glow:.3,rough:1}),Te(new st(2.38,.24,5,14),{at:M(5.35,1.75,3.15*D),turn:[ar/2,0,0],col:"#5b2813",b:l("lid"+w),glow:.12,rough:1}))}yield;let B=[];B.push(Te(new Ve(1,18,12),{at:M(9.4,.15,0),size:[1.25,1.25,2],col:"#3a1a1c",b:f,rough:.22,rep:.2,paint:(D,w,re)=>{D[1]>.2&&(re[0]*=1.5,re[1]*=1.3,re[2]*=1.3)}}));for(let D of[1,-1]){let w=D>0?"N":"F",re=M(5.35,1.75,3.15*D),I=[0,.2,.44,.45,.6,.78,.79,.88,.89,1.2,1.6,2.1,2.7,ar],q=new At(I.map(Q=>new tt(Math.max(.001,Math.sin(Q)*2.12),Math.cos(Q)*2.12)).reverse(),18);B.push(Te(q,{at:re,turn:[0,-.16*D,-ar/2-.08],col:"#fff3dc",b:l("eye"+w),rough:-.07,rep:.001,paint:(Q,_e,le)=>{let J=Math.acos(vi(Q[1]/2.12,-1,1));if(J<.445)le[0]=le[1]=le[2]=.006;else if(J<.785){let pe=(J-.44)/.34;le[0]=.85-.5*pe,le[1]=.36-.25*pe,le[2]=.03}else J<.885&&(le[0]=.07,le[1]=.025,le[2]=.01)}}),Te(new Ve(.34,8,6),{at:M(5.35+1.66,1.75+.68,3.15*D+.74),col:"#ffffff",b:l("eye"+w),rough:-.3,glow:1.1})),B.push(Te(new Ge(.02,.42,1.3,7),{at:M(7.8,-4.75,1.5*D),turn:[ar,0,0],col:"#fffaf0",b:f,rough:.35}));for(let Q=0;Q<3;Q++)B.push(Te(new Ge(.035,.07,7,4),{at:M(7.9,-2.1-Q*.5,6.4*D),turn:[D*(ar/2+(1-Q)*.16),.35*D,0],col:"#fff1d0",b:f,rough:.6}));for(let[Q,_e,le]of[[.55,-.72,1],[.55,.72,1]])B.push(Te(new Ve(le,12,9),{at:M(7.7,2.1+Q,3.15*D+_e),size:[.7,1,1],col:"#f0304a",b:l("love"),rough:.25,glow:.35}));B.push(Te(new Ge(1.45,.05,2.3,14),{at:M(7.7,1.2,3.15*D),size:[.5,1,1],col:"#f0304a",b:l("love"),rough:.25,glow:.35}))}let W=(D,w,re,I,q)=>Te(new Mr(new sr(D.map(Q=>_i(...M(...Q)))),14,w,6),{col:re,b:I,rough:q});B.push(W([[10.1,-.9,0],[10.25,-1.8,0],[9.9,-2.9,0]],.22,"#4a1f18",f,.7),W([[6.9,-3.9,4.3],[8.6,-4.6,3.1],[9.6,-4.2,1.3],[9.9,-2.9,0],[9.6,-4.2,-1.3],[8.6,-4.6,-3.1],[6.9,-3.9,-4.3]],.24,"#4a1f18",f,.7),Te(new Ve(1,16,10),{at:M(5.4,-4.2,0),size:[3.4,1.5,3],col:"#6d1019",b:f,rough:.5}),Te(new Ve(1,14,8),{at:M(5.7,-4.35,0),size:[2.8,.75,1.9],col:"#f0677a",b:l("jaw"),rough:.35})),yield;let k=()=>{let D=new sr([[0,0,0],[.05,.3,.02],[.02,.58,.12],[-.06,.82,.3],[-.05,.95,.52]].map(le=>_i(...le))),w=new Mr(D,4,1,5),re=w.attributes.position,I=w.attributes.normal,q=w.attributes.uv,Q=_i(),_e=_i();for(let le=0;le<re.count;le++){let J=q.getX(le);D.getPointAt(J,_e);let pe=.1*Math.pow(Math.sin(ar*vi(.24+J*.76,0,1)),.55)+.004;Q.fromBufferAttribute(I,le),re.setXYZ(le,_e.x+Q.x*pe,_e.y+Q.y*pe,_e.z+Q.z*pe),q.setXY(le,q.getY(le),J*3.2)}return w},Z=[],te=[[3.3,6,44,2.5,.75],[2.9,6.2,48,3.2,.42],[2,6.4,50,3.9,.2],[.9,6.6,50,4.4,0],[-.4,6.7,48,4.8,-.2],[-1.9,6.7,44,5,-.42],[-3.4,6.6,40,5.1,-.66],[-4.9,6.3,34,5.1,-.92],[-6.3,5.8,28,5,-1.2],[-7.6,4.9,22,4.8,-1.6]],ae=["#6b2c0e","#833812","#9a4615","#b05519","#5a240c","#c26a26"];{let D=new pr,w=_i(),re=_i(0,1,0),I=new pr,q=_i(),Q=_i(),_e=11,le=()=>(_e=_e*16807%2147483647,_e/2147483647);te.forEach((J,pe)=>{for(let R=0;R<J[2];R++){let T=(R+pe%2*.5+(le()-.5)*.5)/J[2]*ar*2,ie=Math.sin(T),xe=Math.cos(T),se=vi(-ie,0,1);if(pe>6&&ie<.3)continue;w.set(J[4]+(le()-.5)*.25,ie,xe).normalize(),D.setFromUnitVectors(re,w),Q.set(-.75,-.8,xe*.25).applyQuaternion(I.copy(D).invert()),I.setFromAxisAngle(re,Math.atan2(Q.x,Q.z)+(le()-.5)*1.3),D.multiply(I);let U=J[3]*(.85+le()*.4)*(1+se*.12)*(ie>.45&&Math.abs(xe)>.3&&pe<3?.72:1)*(pe>5&&ie<.35?.7:1);q.set(U*(1.05+le()*.3),U,U*(1.05+le()*.3)),Z.push([new dt().compose(_i(J[0]+(le()-.5)*.7,ie*J[1]*.98-.2,xe*J[1]),D,q),Math.min(5,Math.floor(le()*4+(pe<2?1.5:pe>5?-.3:.2))+(le()<.06?1:0))])}})}let ye=new Ya(k(),r.wool(t,a,i),Z.length),Ue=new Ze;Z.forEach((D,w)=>{ye.setMatrixAt(w,D[0]),ye.setColorAt(w,Ue.set(ae[Math.max(0,D[1])]))}),ye.frustumCulled=!1,ye.receiveShadow=!0,c.head.add(ye),yield;let me=new zr(void 0,r.plush(t,a,!1,i)),ge=new zr(void 0,r.plush(t,a,!0,i)),Ee=new zr(void 0,r.toy(t,i)),we={},ke=null,De=null,Ye=(D,w)=>{let re=Object.assign({},D,{col:D.col.slice()}),I=new Ze;for(let q=0;q<D.col.length/3;q++)I.set(w(q)),re.col[q*3]*=I.r,re.col[q*3+1]*=I.g,re.col[q*3+2]*=I.b;return re},ue=D=>{let w=[],re=[],I=J=>J.map(pe=>new tt(...pe)),q=(J,pe)=>w.push(Te(J,Object.assign({b:f},pe))),Q=(J,pe,R)=>M(-.8+J,7.4+pe,R||0),_e=(J,pe)=>q(new At(I(J),24),Object.assign({at:Q(0,0),turn:[0,0,.06],rough:.75},pe)),le=(J,pe,R)=>M(-2+J,-8.6+pe,R||0);if(D==="kaptan"){_e([[3.6,0],[3.7,1.5]],{col:"#1d3f94"}),_e([[3.7,1.4],[5,2.6],[4.9,3.3],[3.2,4.1],[.02,4.2]],{col:"#fffaf0"}),q(new Ge(3,3.4,.5,18,1,!1,0,ar),{at:Q(2.4,.1),turn:[0,0,-.2],col:"#1c1418",rough:.2}),q(new Ve(.9,12,8),{at:Q(3.6,1.4),size:[.5,1,1],col:"#ffc23d",metal:1,rough:.25});for(let J of[1,-1])q(new Ve(1,12,9),{at:M(4.2,-8.8,2.2*J),size:[1,1.7,2.1],turn:[.35*J,0,0],col:"#1f4fb0",rough:.8});q(new Ve(.95,10,8),{at:M(4.8,-8.8,0),col:"#ffc23d",metal:1,rough:.3})}if(D==="asci"){_e([[3.2,0],[3.3,2.2]],{col:"#fff4e2"});let J=[];for(let pe=0;pe<6;pe++){let R=pe/6*ar*2;J.push(E(-.8+Math.cos(R)*2.1,10.4,Math.sin(R)*2.1,1.9,1.7,1.9,{col:"#fffaf0",fur:.1,k:.9}))}J.push(E(-.8,10.8,0,2.6,1.7,2.6,{col:"#fffaf0",fur:.1})),re.push(wt(J,{cell:1.15,ao:2})),q(new Ge(3.4,.6,5,4,5),{at:M(3.6,-10,0),size:[.28,1,1],turn:[0,0,.12],col:"#fff",rough:.9,each:!0,paint:(pe,R,T)=>{(Math.floor(pe[1]*.9+9)+Math.floor(pe[2]*.9+9))%2&&(T[0]=.62,T[1]=.01,T[2]=.02)}})}if(D==="kovboy"){_e([[.02,-.3],[4,-.4],[6.6,.3],[7,.9],[6.6,.6],[4,.2],[3.5,.7],[3,3.8],[2.4,4.4],[1.3,3.7],[.02,4]],{col:"#a56a34",rough:.85}),q(new st(3.4,.4,6,22),{at:Q(0,.9),turn:[ar/2,0,0],col:"#7a1c24",rough:.7}),q(new Ge(4.6,.3,4.6,3,1),{at:M(2.6,-9.6,0),size:[.4,1,1.1],turn:[0,ar/2,0],col:"#cf2030",rough:.9});for(let J=0;J<7;J++)q(new Ve(.42,7,5),{at:M(4.4,-8.4-J%3*1.1,(J-3)*.9),size:[.3,1,1],col:"#fff3dc",rough:.9})}if(D==="tavuk"){q(new Ve(4.3,18,8,0,ar*2,0,ar*.5),{at:Q(0,-.6),size:[1,.9,1],col:"#fff6e6",rough:.35});for(let J=0;J<9;J++){let pe=J/9*ar*2;q(new Ge(.02,1.35,2.2,3),{at:Q(Math.cos(pe)*3.9,-1.2,Math.sin(pe)*3.9),turn:[ar,-pe,0],size:[.4,1,1],col:"#fff6e6",rough:.35})}q(new Ve(2,14,10),{at:Q(.2,3.6),col:"#ffd22e",rough:.8}),q(new Ge(.05,.75,1.5,7),{at:Q(2.4,3.5),turn:[0,0,-ar/2],col:"#f08a14",rough:.4});for(let J of[1,-1])q(new Ve(.36,8,6),{at:Q(1.7,4.3,.9*J),col:"#140c10",rough:.15})}if(D==="sihirbaz"&&(_e([[.02,-.2],[4.6,-.1],[5.1,.2],[4.7,.6],[3.2,.8],[3,2],[3.3,4.6],[.02,4.8]],{col:"#8c2a78",rough:.45}),q(new Ge(3.25,3.35,.9,22),{at:Q(0,1.3),col:"#ffc23d",rough:.6})),D==="astronot"){q(new st(8.2,1,8,30),{at:M(-1.6,-9.4,0),turn:[ar/2,.05,0],col:"#c9c6d2",metal:.7,rough:.35});for(let J of[-1.8,0,1.8])w.push(Te(new Ge(1.35,1.35,7,12),{at:[-14.4+J*1.5,21.2-Math.abs(J)*.3,0],turn:[ar/2,0,0],b:l("hips"),col:J?"#f2f0f4":"#f0701e",rough:.4}));for(let J of[1,-1])w.push(Te(new Ve(.8,9,7),{at:[-14.4,22.9,2*J],b:l("hips"),col:J>0?"#ff3a2a":"#3a8aff",rough:.4,glow:.7}))}if(D==="yildiz"){for(let J of[1,-1])q(new Ve(1,14,10),{at:M(7.4,1.9,3.1*J),size:[.9,2,2.6],turn:[0,-.3*J,0],col:"#160e14",rough:.08}),q(new ut(6,.6,.5),{at:M(4,2.8,6*J),turn:[0,.16*J,0],col:"#160e14",rough:.15});q(new ut(.6,.6,2.4),{at:M(8.4,2.4,0),col:"#160e14",rough:.15});for(let J=0;J<7;J++){let pe=(.12+J*.13)*ar,R=-1.4-J%2*2.6;q(new Ge(1.15,1.15,4,10),{at:M(R,Math.sin(pe)*9.4,Math.cos(pe)*9.4),turn:[0,0,ar/2],col:J%2?"#8bbdee":"#6aa4e8",rough:.4})}}return{soft:re,out:w}};function*oe(D){if(we[D])return we[D];let w=Du[D],re=w.cloth,I=g[re[2]],q=ue(D);yield;let Q=Ye(m,R=>{let[T,ie]=y[R],xe=Math.min(T*15,(1-T)*15,ie*26,(1-ie)*26);return xe<1.1||xe>1.9&&xe<2.4||xe>1.2&&I(T,ie)?re[1]:re[0]}),_e=w.tuft||LM,le=Wt([p,Q,L,Ye(S,()=>_e),C,Ye(z,()=>_e),F,...O,...q.soft],!0);yield;let J=new la;J.setIndex(us(le,.25));for(let R in le.attributes)J.setAttribute(R,le.attributes[R]);J.instanceCount=so,yield;let pe=Wt([...B,...q.out],!0);return we[D]={base:le,hair:J,gloss:pe}}let ve=D=>{for(;;){let w=D.next();if(w.done)return w.value}},Ce=D=>{if(Du[D]||(D="klasik"),D===ke)return;let w=ve(oe(D)),re=ke&&we[ke],I=Du[D].mane||ae;if(ke=D,me.geometry=w.base,ge.geometry=w.hair,Ee.geometry=w.gloss,Z.forEach((q,Q)=>ye.setColorAt(Q,Ue.set(I[Math.max(0,q[1])]))),ye.instanceColor.needsUpdate=!0,re)for(let q in re)re[q].dispose();De&&(c.head.remove(De),De.geometry.dispose(),De.material.dispose(),De=null),D==="astronot"&&(De=Cu(13.2),De.position.set(-1.2,.2,0),c.head.add(De)),V.costume=D},Me=new Float32Array(ac),Ne=new Float32Array(ac),G=Me,Y={id:null,k:1,last:0,seen:!1,flap:0,flapv:0,py:0,sway:0,blink:0},he=(D,w)=>{D.position.set(G[w],G[w+1],0),D.rotation.z=G[w+2],D.scale.set(G[w+3],G[w+4],1+(1-G[w+4])*.7)},j=(D,w)=>{let re=e.time.value,I=e.calm,q=D.snap||I;he(c.hips,0),he(c.belly,5),he(c.chest,10);let Q=(D.y||0)+(D.dy||0),_e=w>0&&Y.last?(Q-Y.py)/w:0;Y.py=Q,w>0&&!q&&!e.cut?(Y.flapv+=((vi(-_e*.0035,-.6,.6)-Y.flap)*190-Y.flapv*13)*w,Y.flap=vi(Y.flap+Y.flapv*w,-.8,.8)):Y.flap=Y.flapv=0;let le=q?0:.025*Math.sin(re*1.3)+Y.flap*.06;c.head.position.set(G[15],G[16],0),c.head.rotation.set(q?0:.03*Math.sin(re*1.3),-(D.yaw===void 0?Ql(.7,.95,G[rc]):D.yaw),G[17]+le+.03,"YZX"),c.jaw.rotation.z=-G[18];let J=G[19];J<.5&&J>-.8&&(re*.37+.62)%1<.035&&(J=1),c.lidN.rotation.z=c.lidF.rotation.z=-J;let pe=G[20];for(let xe of[c.eyeN,c.eyeF,c.lidN,c.lidF])xe.scale.setScalar(pe);c.eyeN.rotation.y=c.eyeF.rotation.y=G[rc]*-.1,c.love.scale.setScalar(Math.max(.001,G[FM])),c.earN.rotation.set(-Y.flap*.5,0,G[Uu]*.12),c.earF.rotation.set(Y.flap*.5,0,G[Uu]*.12);for(let xe=0;xe<4;xe++){let se=vo[xe][0],U=vo[xe][2],$=(xe%2?ec.f.z:ec.h.z)*U,N=UM+xe*7,K=$*(1+G[rc]*(xe%2?-.35:.25));c.span(se+"u",G[N],G[N+1],K*.96,G[N+2],G[N+3],K,1),c.chain(se+"l",se+"u",G[N+2],G[N+3],K,G[N+4],G[N+5],K,1);let fe=c[se+"p"];fe.position.set(G[N+4],G[N+5],K),fe.rotation.set(0,0,G[N+6])}let R=G[tc],T=G[tc+1],ie=0;for(let xe=0;xe<3;xe++){let se=q?0:(xe+1)*(Y.flap*2.2+.5*Math.sin(re*3.1-xe*.9)),U=G[tc+2+xe*2]+se*.4,$=G[tc+3+xe*2]+se*.5,N=q?0:(xe+1)*.8*Math.sin(re*2.2-xe*.8);xe?c.chain("t"+xe,"t"+(xe-1),R,T,ie,U,$,N,1):c.span("t0",R,T,ie,U,$,N,1),R=U,T=$,ie=N}c.tuft.scale.setScalar(1),c.tuft.position.set(R,T,ie),c.tuft.quaternion.copy(c.t2.quaternion).multiply(X),a.set(-.3-G[Uu]*.16,vi(-_e*.0022,-.4,.5)-Y.flap*.2,0).multiplyScalar(G[rc]>.5?.3:1)},X=c.t2.lay.clone().invert(),V={group:n,rig:c,soot:i,costume:null,wear:Ce,sew:oe,meshes:[me,ge,Ee,ye],POSES:Up,pose(D,w,re){let I=DM(D.replace("minnos.",""),Math.floor(w));if(!I)return!1;let q=e.dt,Q=re.dx||0,_e=re.dy||0;if(Y.seen=!0,re.snap||e.snap||e.cut||!Y.id||!Y.last)Me.set(I.v),Me[Ms]=Q,Me[xs]=_e,Y.k=1,Y.id=I.id;else{I.id!==Y.id&&(Ne.set(Me),Y.k=0,Y.id=I.id),Y.k=Math.min(1,Y.k+q/RM);let le=Y.k;if(le>=1)Me.set(I.v),Me[Ms]=Q,Me[xs]=_e;else{for(let J=0;J<ac;J++)Me[J]=Ne[J]+(I.v[J]-Ne[J])*le;Me[Ms]=Ne[Ms]+(Q-Ne[Ms])*le,Me[xs]=Ne[xs]+(_e-Ne[xs])*le}}return j(re,q),Y.last=1,n.position.set(re.x+Me[Ms],re.y+Me[xs],re.z||0),n.rotation.y=re.way||0,i.value=re.soot||0,n.visible=!re.hide,!0},coat(D){ge.geometry.instanceCount=D},strip(){for(let D of["t0","t1","t2","tuft"])c[D].scale.setScalar(.001)},begin(){Y.seen=!1},end(){Y.seen||(n.visible=!1,Y.last=0,Y.id=null)},sleep(){for(let D in we)for(let w in we[D])we[D][w].dispose();ye.geometry.dispose(),ye.dispose()}};yield*oe("klasik"),Ce("klasik");for(let D of[me,ge,Ee])D.frustumCulled=!1,D.receiveShadow=!0,D.castShadow=D===me,n.add(D),D.bind(c.skeleton,D.matrixWorld);return c.group.updateMatrixWorld(!0),V}var yo=Math.PI,nc=.4;var OM=.03,Ou=(e,t)=>e.cy+Math.sin(t*2+e.seed),Op=e=>{let t=y=>{for(let b=y.next;b<y.things.length;b++){let x=y.things[b];if(!x.gone&&!x.passed)return window.Acts.lion.where(x,y.x)-y.x<36}return!1},r=null,a=0,i=0,n={x:0,y:0,way:0,yaw:void 0,dx:0,dy:0,snap:!1,soot:0,hide:!1,hat:null},s={x:0,speed:1},o=[0,0,0,0];function*c(){let y=e.things,b={col:"#5a4a48",rough:.35,metal:1};y.add("hoop",Jl(),7,{shadow:!1}),yield;let x=[Te(new ut(11.6,1.5,26),{at:[0,3,0],col:ms,rough:.5}),Qe(new ut(12.1,.5,26.6),{at:[0,3.9,0]}),Te(new ut(11,.5,25.4),{at:[0,4.15,0],col:"#4a2612",rough:.9}),Qe(new ut(12.1,.45,26.6),{at:[0,2.2,0]})];for(let C of[-3.7,3.7])x.push(Te(new Ge(.4,.4,29,6),{at:[C,1.9,0],turn:[yo/2,0,0],...b}));for(let C of[-3.2,0,3.2])x.push(Qe(new Ve(.75,8,6),{at:[C,3.05,13.1],size:[1,1,.5]}));for(let C of[-9,9])x.push(Qe(new ut(5.2,1.3,2.6),{at:[0,4.9,C*Math.cos(nc)]}));y.add("cart",x,7);let L=[Te(new st(1.95,.5,5,13),{col:"#3a2320",rough:.6}),Qe(new Ge(.75,.75,1.3,7),{turn:[yo/2,0,0]})];for(let C=0;C<3;C++)L.push(Te(new ut(3.6,.5,.5),{turn:[0,0,C*yo/3],col:"#f1c35c",rough:.5}));y.add("wheel",L,28,{shadow:!1}),yield;let S=[];for(let C of[-7,7])S.push(Te(new Ge(.8,1.05,1,9),{at:[0,.5,C],col:"#fff",rough:.55,paint:(z,F,O)=>{let B=Math.floor(z[1]*5+F[0]*2)%2;O[0]=B?.7:.42,O[1]=B?.47:.012,O[2]=B?.2:.02}}));y.add("post",S,5),y.add("fork",[-7,7].map(C=>Qe(new At(qr([[.6,-1.4],[1.5,-1],[1.2,-.3],[2.1,.8],[2.2,1.5],[.02,1.5]]),12),{at:[0,0,C]})),5,{shadow:!1});let f=[];for(let C=0;C<10;C++)f.push(Qe(new st(1.15,.32,4,8),{at:[0,C*3+1.5,0],size:[.72,1.5,.72],turn:[0,C%2?yo/2:0,0]}));y.add("chain",f,22,{shadow:!1}),y.add("eyelet",[Qe(new st(1.7,.45,6,14),{at:[0,1.6,0]}),Qe(new ut(2.6,1.4,5.6),{})],4,{shadow:!1}),yield;let M=[Te(new At(qr([[.02,1.6],[2.2,1.7],[4.2,2.6],[5.6,4.4],[6,5.4],[6.45,5.55],[6.4,6],[5.5,5.9],[4.9,5.1],[2,4.9],[.02,4.9]]),20),{col:"#ffb050",rough:.36,metal:.72,glow:.12})];for(let C=0;C<3;C++){let z=C/3*yo*2+.5;M.push(Te(new Ge(.7,.45,3.2,7),{at:[Math.cos(z)*3.5,1.2,Math.sin(z)*3.5],turn:[Math.sin(z)*.35,0,Math.cos(z)*.35],col:"#8f5a2a",rough:.35,metal:1}),Qe(new Ve(.85,8,6),{at:[Math.cos(z)*4,.1,Math.sin(z)*4]}))}let E=3,A=()=>(E=E*16807%2147483647,E/2147483647);for(let C=0;C<15;C++){let z=C*2.4,F=4.3*Math.sqrt(C/15),O=A();M.push(Te(new Ve(1.35,5,3),{at:[Math.cos(z)*F,5.5+A()*.5,Math.sin(z)*F],turn:[A()*3,A()*3,0],size:[1,.75,.85],col:O>.4?"#ff5a10":"#2a1512",rough:.9,glow:O>.4?1.7:0}))}y.add("bowl",M,6),y.add("meatball",[Te(new Ve(4,14,10),{col:"#8a4a22",rough:.5,paint:(C,z,F)=>{let O=.8+.25*Math.sin(C[0]*2.3+C[1]*3.1)*Math.sin(C[2]*2.7);F[0]*=O,F[1]*=O,F[2]*=O}})],1),yield}let l=y=>e.snap?0:Math.max(0,Math.atan((y-e.M.eyeX)/e.M.D)),h=(y,b,x,L,S)=>{e.things.tint("balloon",L,y,b,x,0,0,e.calm?0:.05*Math.sin(e.time.value*1.7+y)),e.things.put("cord",y,S,x,0,0,0,1,b-8.4-S,1)},d=(y,b,x,L,S,f)=>{let M=e.things,E=y.ry+.7,A=E/39.2;x+=1.3;let C=x-42*A,z=y.type!=="bag"&&y.type!=="swing"&&y.type!=="hoop",F=l(b),O=nc+F;if(M.put("hoop",b,x,0,0,-O,0,A),e.fx.hoop(b,x,E*1.03,y.seed*.37,S>0?1.25+.5*S:1,f?0:-.1-y.k*.35,O,OM),z&&v(b,0,C,F),y.type==="swing"){M.put("eyelet",b,x+E+1.2,0,0,-O,0);for(let B=x+E+3.6;B<e.M.top+4;B+=30)M.put("chain",b,B,0);e.hall.spot(b,0,20,12,.3,0)}if(y.type==="bag"){let B=y.cy-Ou(y,L),W=x+E;if(h(b-7,W+25-B,-3,"#e8203c",W+.4),h(b+6,W+29+B,3,"#3a7cf0",W+.4),!y.got){let k=Ou(y,L);M.put("purse",b,k,0,0,.35+.3*Math.sin(L*1.6+y.seed)),M.put("cord",b,k+7,0,0,0,0,1,W-2-k-7,1)}e.hall.spot(b,0,16,10,.3,0)}},u=[-3.7,3.7],p=[-13.4,13.4],v=(y,b,x,L)=>{let S=e.things,f=-y/2.4,M=Math.cos(L||0),E=-Math.sin(L||0);S.put("cart",y,b,0,0,-(L||0),0);for(let A of u)for(let C of p)S.put("wheel",y+A*M+C*E,b+2.2,C*M-A*E,0,-(L||0),f);x>5&&(S.put("post",y,b+4.4,0,0,-nc-(L||0),0,1,x-4.4+.6,1),S.put("fork",y,b+x+.4,0,0,-nc-(L||0),0)),e.hall.spot(y,0,11,20,.6,0)},_=(y,b,x)=>{if(y.got)return;let L=Ou(y,x);h(b,L+28,0,"#3a7cf0",L+7),e.things.put("purse",b,L,0,0,.35+.3*Math.sin(x*1.6+y.seed)),e.hall.spot(b,0,9,7,.3,0)},g=(y,b,x)=>{x=x||0,e.things.put("bowl",b,x,0,0,y.seed),e.fx.bowl(b,x+5.4,y.seed*.37,1,5.3,13.4),e.hall.spot(b,0,10,9,.7,0)},m=y=>{let b=e.things.many;b.balloon.castShadow=b.purse.castShadow=b.post.castShadow=y,r.coat(y?6:5)};return{*warm(){yield*c(),r=yield*Fp(e),e.group.add(r.group)},enter(y,b){r.wear(b.costume),a=i=0},draw(y,b,x){m(e.M.W<=230);let L=window.Acts.lion,{fx:S,hall:f,M}=e,E=y.dead,A=y.h,C=y.t,z=y.done&&y.x>=y.done.x,F=b.x,O=E?Math.round(A.y):A.y;r.begin(),s.x=F,s.speed=y.speed;for(let ae of y.things){if(ae.gone)continue;let ye=E?F+Math.floor(L.where(ae,y.x))-Math.floor(y.x):L.where(ae,F);if(ye>M.right+34){if(ae.at-F>M.W*2)break;continue}ye<M.left-34||(ae.type==="bowl"?g(ae,ye):ae.type==="gift"?_(ae,ye,C):d(ae,ye,E?Math.round(L.middle(ae,y)):L.middle(ae,s),C,ae.fine&&C-ae.fine<.35?1-(C-ae.fine)/.35:0,E))}y.goal<M.right+10&&e.podium(y.goal+38);let B=y.singed&&C-y.singed<.8&&!E&&!t(y),W=b.blink&&!E,k=L.pose(y),Z=Math.round(A.y),te=null;for(let ae of k)ae.name==="hat"&&(te=ae);for(let ae of k){if(ae.name==="hat")continue;let ye=ae.name.charCodeAt(0)===122,Ue=ae.frame;if(n.x=F,n.y=O,n.dx=ae.x,n.dy=ae.y-Z,n.snap=!!E&&!E.t,n.soot=ae.soot||(B&&ye?.55:0),n.hide=W,n.hat=null,n.z=0,ye)if(te&&(o[0]=te.x-ae.x+1,o[1]=Math.max(1,te.y-ae.y),o[2]=0,o[3]=E.t*7,n.hat=o),z){let me=y.done.t<1.2?-1:(y.done.t-1.2)*.42%1,ge=Math.max(0,Math.min(1,(y.done.t-.9)*3));n.way=-1.25*ge*ge*(3-2*ge),n.yaw=.82-.7*ge,n.dx-=3*ge,me>.1&&me<.42?e.zipir.pose("zipir.bow",me<.16||me>.36?1:0,n):e.zipir.pose(me>.5?"zipir.wave":ae.name,me>.5?y.done.t*5:Ue,n)}else n.way=0,n.yaw=void 0,e.zipir.pose(ae.name,Ue,n);else r.pose(ae.name,Ue,n);if((ae.soot&&E.t<2.4||B&&ye)&&!W)for(let me=0;me<4;me++){let ge=(C*.9+me*.25)%1;S.puff(F+ae.x+(ye?1:4)+Math.sin(me*2.1+ge*4)*3-ge*5,O+ae.y-Z+(ye?27:ae.name==="minnos.sit"?34:26)+ge*22,3,me*.31,3+ge*7,.55*(1-ge)*Math.min(1,ge*6),.16,.15,.17)}}if(W||(z||e.shade(F-1+(E?k[0].x:0),O,27,0),E&&!(k[1].y>40)&&e.shade(F+k[1].x,k[1].y,9,2)),z){let ae=C*5%3;ae<1&&e.things.put("meatball",F+21.5-2*ae,zM+25.5,5,0,0,ae,1-.55*ae)}if(!E&&!A.air&&!z&&x>0){let ae=Math.floor(F/14);ae!==a&&(a=ae,e.calm||S.burst("dust",2,F+(ae%2?12:-13),0,4,6,26,-8))}r.end()},get cat(){return r},leave(){r.sleep(),m(!0)},strip(){r.strip()},figure(y,b,x,L){let S=e.things;if(x=x||{},y.startsWith("minnos.")){r.begin(),r.costume!==(L.costume||"klasik")&&r.wear(L.costume||"klasik");let f=r.pose(y,b,Object.assign({x:0,y:0,snap:!0},L.more));return r.end(),f}return r.begin(),r.end(),y==="mangal"?(g({seed:b},0,2),!0):y==="kese"?(S.put("purse",0,0,0),!0):y==="balon"?(S.tint("balloon",x.hue==="r"?"#e8203c":"#3a7cf0",0,21,0),!0):y==="cember"?(d({type:"hoop",seed:0,ry:(x.ry||30)-2,cy:0,k:0},0,0,0,0,null),!0):y==="araba"?(v(0,2,(x.h||9)-3.4),!0):!1}}},zM=12;var br=14,Mo=26,bs=Math.PI,yi=bs/3,BM=.3,bo=.2,zp=1.98,kM=new dt().makeRotationY(.8).multiply(new dt().makeRotationX(-BM)).multiply(new dt().makeRotationY(-.8)),GM=e=>.62*(1-Math.sin(Math.min(e,bs/2))),ws=(e,t,r)=>{let a=e+GM(t),i=Math.sin(t)*r;return[Math.cos(a)*i,Math.sin(a)*i,Math.cos(t)*r]},VM=(e,t,r)=>Math.sin(e*.61+1.3*Math.sin(r*.5+t*.3))*Math.sin(t*.57+1.1*Math.sin(e*.43))*.5+.5*Math.sin(e*1.9+r*1.3)*Math.sin(t*2.1-r*.7),xo=e=>e.map(t=>Qf(t,kM)),zu=(e,t,r,a,i)=>{let n=c=>bo+(zp-bo)*c,s=(c,l)=>Math.min(c,1-c)*yi*Math.sin(n(l))*br,o=(c,l)=>{let h=n(l),d=s(c,l),u=(e+c)*yi,p=br+.05-.62*Math.exp(-d*d/1.1)-.3*Math.exp(-Math.pow((h-bo)*br,2)/1.2);return a&&(p-=a*(.5+Math.sin(u*5+Math.sin(h*6)*1.4)*Math.sin(h*7+u*2))),ws(u,h,p)};return Jt(t,r,o,{flip:!0,col:i||"#fff",rough:a?.62:.4,fur:.07,shade:(c,l)=>{let h=s(c,l),[d,u,p]=o(c,l),v=VM(d,u,p),_=Math.max(0,Math.sin(d*1.7+v*4)*Math.sin(u*1.3-p)-.72)*.9;return(1-.5*Math.exp(-h*h/.7))*(.93+.09*v)*(1-.12*Math.max(0,n(l)-1.3))+_}})},HM=(e,t,r,a,i)=>{let n=[],s=new ne(...ws(e,t,1)),o=new ne(0,1,0).cross(s).normalize(),c=s.clone().cross(o),l=(d,u,p)=>{let v=s.clone().addScaledVector(o,Math.cos(u)*d/br).addScaledVector(c,Math.sin(u)*d/br).normalize().multiplyScalar(br+p);return[v.x,v.y,v.z]};for(let d=0;d<10;d++){let u=p=>l(p%2?r*.44:r,a+p*bs/5,.12);n.push(...l(0,0,i),...u(d),...u(d+1))}let h=new Kt;return h.setAttribute("position",new Nt(n,3)),h.setAttribute("uv",new Nt(new Array(n.length/3*2).fill(0),2)),h.computeVertexNormals(),h},WM=()=>[Qe(new At(qr([[.02,1.15],[1.7,1.05],[2.1,.7],[2.5,.75],[2.95,.55],[3.25,.1],[3.2,-.5]].reverse()),26),{at:[0,0,br-.25],turn:[bs/2,0,0],rough:.3}),Te(new Ge(1.75,1.75,.3,20),{at:[0,0,br+.78],turn:[bs/2,0,0],col:"#8c0f20",rough:.4}),Qe(new Ve(.8,10,6),{at:[0,0,br+.9],size:[1,1,.6]})],XM=e=>{let t=[];for(let r=0;r<=9;r++)t.push(new ne(...ws(e*yi,bo+(zp-bo)*r/9,br-.3)));return Te(new Mr(new sr(t),22,.4,5),{col:"#e8a53a",rough:.45,metal:.65,rep:.2,paint:(r,a,i)=>{let n=Math.sin(a[0]*190)>0?1.1:.72;i[0]*=n,i[1]*=n,i[2]*=n}})},Bu=(e,t,r,a,i,n,s)=>{let o=new ut(r,a,n,8,3,1),c=o.attributes.position,l=new ne(...ws(e,t,1)),h=new ne(0,1,0).cross(l).normalize(),d=l.clone().cross(h),u=Math.cos(i),p=Math.sin(i),v=new ne;for(let _=0;_<c.count;_++){let g=c.getX(_),m=Math.max(0,Math.abs(g)-r/2+a*.5)/(a*.5),y=c.getY(_)*(1-.4*m*m);v.copy(l).addScaledVector(h,(g*u-y*p)/br).addScaledVector(d,(g*p+y*u)/br).normalize().multiplyScalar(br+n/2+c.getZ(_)),c.setXYZ(_,v.x,v.y,v.z)}return o.computeVertexNormals(),Te(o,{col:s,rough:.85})},jM=()=>{let e=ws(yi*3.5,.92,br-.2),t=new ne(...e).normalize(),r=Math.acos(t.y),a=Math.atan2(t.x,t.z);return[Bu(yi*1.5,.82,7.4,2.4,.6,.5,"#ff9f86"),Bu(yi*1.5,.82,7.4,2.4,-.8,.95,"#ffb49a"),Bu(yi*5.5,.95,6.4,2.4,1.2,.5,"#ff9f86"),Qe(new Ge(1.15,1.5,1.5,12),{at:e,turn:[r,a,0]}),Qe(new st(1.5,.35,6,14),{at:e,turn:[r+bs/2,a,0]}),Te(new Ge(.75,.95,1.5,10),{at:ws(yi*3.5,.92,br+.9),turn:[r,a+.2,0],col:"#b98a55",rough:.9})]};function*Bp(e){let t=[0,2,4],r=[1,3,5];e.add("goreA",xo(t.map(i=>zu(i,12,18))),Mo,{shadow:!1}),yield,e.add("goreB",xo(r.map(i=>zu(i,12,18))),Mo,{shadow:!1}),yield,e.add("trim",xo([...[0,1,2,3,4,5].map(XM),...WM(),...t.map(i=>Qe(HM((i+.5)*yi,.98,3.5,.5+i,.75),{rough:.34,col:"#ffc04a"}))]),Mo,{shadow:!1}),yield,e.add("patch",xo(jM()),3,{shadow:!1}),yield;for(let[i,n]of[["limp1",.55],["limp2",1.15]])e.add(i,xo([0,1,2,3,4,5].map(s=>zu(s,14,22,n,s%2?"#fff0da":"#e2590c"))),2,{shadow:!1}),yield;let a=Te(new At(qr([[4.2,-.4],[5.4,.7],[6.4,.95],[7.6,.6],[9.6,.05],[10,-.3]].reverse()),30),{col:"#94602f",rough:1,rep:3,paint:(i,n,s)=>{let o=.8+.3*Math.sin(i[0]*2.1+i[2]*1.3)*Math.sin(i[2]*2.7-i[0]);s[0]*=o,s[1]*=o,s[2]*=o}});for(let i=0;i<a.nor.length;i+=3){let n=a.nor[i+1]*.6,s=a.nor[i+2]*.6+.8,o=a.nor[i]*.6,c=Math.hypot(o,n,s);a.nor[i]=o/c,a.nor[i+1]=n/c,a.nor[i+2]=s/c}e.add("ridge",[a],Mo,{shadow:!1}),e.add("bang",[Te(new At(jr([[.02,0],[1.1,.2],[2.1,6.4],[1.9,8.4],[.02,9]],14),16),{at:[0,4.6,0],col:"#ffc62e",rough:.35,glow:.75}),Te(new Ve(1.75,14,10),{at:[0,1.75,0],col:"#ffc62e",rough:.35,glow:.75}),...[[0,8.8,.9]].map(i=>Te(new Ve(1,10,6),{at:[i[0]-.7,i[1]+2.4,1.4],size:[.5,1.2,.4],col:"#fff",rough:.2,glow:.9}))],1,{shadow:!1}),yield,e.add("core",[Te(new Ve(br-1.05,22,14),{col:"#3a1a10",rough:.9})],Mo),yield}var kp=Math.PI,Vp=e=>e.map(t=>new Ze(t)),{min:Yr,max:pa,abs:Ss,exp:qi,cos:sc,sin:Ea,floor:oc,round:cc}=Math,qM=Vp(["#c4101f","#1c57d8","#12805a","#7427b4","#ee6a12"]),YM=Vp(["#ffe3b4","#ffc02e","#ffe3b4","#ff93c4","#fff4e2"]),ZM=new Ze(.5,.42,.34),wo=[.4,.44,.48],JM=12,KM=47,lc=-9,ku=e=>pa(4,cc(e.r)),Gp=(e,t)=>2*Math.sqrt((e.r+1)*(t.r+1)),Gu=26,fa=new Float64Array(Gu),Yi=new Int32Array(Gu),Hp=e=>{let t=new dt,r=new dt,a=new ne,i=new pr,n=new ne(0,0,1),s=new ne(1,1,1),o={x:0,y:0,z:0,way:0,yaw:void 0,nod:0,dx:0,dy:0,snap:!1,hide:!1,hat:null,face:void 0,size:null},c=[0,0,0,0],l=[1,1,1],h=0,d=0,u=!1,p=null,v=!1,_=[lc,-1],g=[lc,-1,-1],m=(S,f)=>{let M=e.things.many[S];!M||M.count>=M.instanceMatrix.count||(M.setMatrixAt(M.count,t),f&&(M.userData.tinted=!0,M.setColorAt(M.count,f)),M.count++)},y=(S,f,M,E,A,C,z,F,O)=>{O=O||0;let B=(M+1)/br,W=e.things;S-=.5,r.makeScale(B*(M+1+C+(z||0))/(M+1),B*(M+1-C)/(M+1),B),t.compose(a.set(0,0,0),i.setFromAxisAngle(n,A),s).premultiply(r).setPosition(S,f-C,O),m("trim"),F>1.18?(m(F>1.75?"limp2":"limp1"),r.makeScale(.86,.86,.86),t.multiply(r)):(m("goreA",qM[E]),m("goreB",YM[E])),F&&m("patch"),m("core"),W.put("ridge",S,0,O,0,0,0,B,.8+.35*pa(0,C),B),e.hall.spot(S,O,M*.95+C,8*B+2,.8,0)},b=(S,f,M,E)=>{let A=Ea(M*2.2+S.seed)*1.5,C=S.y-(E?cc(A):A),z=e.things;z.tint("balloon","#3a7cf0",f,C+28,0,0,0,e.calm?0:.05*Ea(e.time.value*1.7+f)),z.put("cord",f,C+7,0,0,0,0,1,12.6,1),z.put("purse",f,C,0,0,.35+.3*Ea(M*1.6+S.seed)),e.hall.spot(f,0,9,7,.22,0)},x=(S,f,M,E)=>{let A=S.things,C=S.on>=0?A[S.on]:null;if(S.spring&&C&&(f===C||f===A[C.twin]))return-1;let z=Yr(f.sq*2,ku(f)/5);if(f===C&&(z=2*qi(-8*S.landed)*sc(11*S.landed)*Yr(1,f.r/10)),_[1]===M&&E-_[0]<.6){let F=E-_[0];z+=1.1*qi(-9*F)*sc(15*F)}return e.calm?pa(0,z):z},L=(S,f,M)=>{let E=e.zipir,A=f.t,C=oc(A*11),z=Math.sqrt(2*f.y/760),F=pa(0,A-z);if(o.x=M,o.y=-.6,o.dx=o.dy=0,c[2]=0,o.hat=c,f.joke===0){let O=.3-.16*qi(-9*F)*sc(26*F),B=pa(0,Yr(1,(A-1.7)*7));if(c[0]=6+9*Yr(1,F*3),c[1]=.6+Ss(Ea(A*8))*8*pa(.12,qi(-F*1.2)),c[3]=.25*Ea(A*8),B<1){l[0]=1.22-.2*B,l[1]=O+(1-O)*B,l[2]=1.5-.5*B,c[1]=pa(c[1],2.6)/l[1],o.size=l,E.pose("zipir.flat",C>>2,o),o.size=null,E.keeps||E.rig.hat.scale.set(1/l[0],1/l[1],1/l[2]);return}c[0]=15,c[1]=.6,c[3]=-.2,E.pose("zipir.sit",C>>2,o),E.keeps||E.rig.hat.scale.setScalar(1);return}if(f.joke===1){let O=pa(0,.4-A)*60;c[0]=-3.2+(O?0:.5*Ea(A*5)),c[1]=18.4+O,c[3]=.12+(O?O*.05:.1*Ea(A*5)),E.pose("zipir.sit",C>>1,o),E.keeps||E.rig.hat.scale.setScalar(1);return}o.hat=null,o.y=-.5*qi(-5*F)-.6,e.things.tint("heap",ZM,M,0,0),E.pose("zipir.dive",C>>1,o)};return{*warm(){yield*Bp(e.things)},enter(S){p=S,h=0,u=!1,_[0]=g[0]=lc,_[1]=g[1]=g[2]=-1},draw(S,f,M){let E=window.Acts.balls,{M:A,fx:C}=e,z=S.dead,F=z&&!z.t,O=S.h,B=S.t,W=f.x,k=W-S.x,Z=S.speed?k/S.speed:0,te=S.done&&S.x>=S.done.x;p=S;let ae=0,ye=0;for(let ge=0;ge<S.things.length;ge++){let Ee=S.things[ge];if(Ee.gone)continue;if(Ee.at-S.x>A.W*1.6)break;let we=Ee.type==="bag"?Ee.at:Ee.mode==="come"?E.where(Ee,W):Ee.x+(Ee.mode==="ride"?k:Ee.v*Z);if(S.done&&ge===S.last&&we>S.goal-12&&(we-=Yr(we-S.goal+12,14)*(1-qi(-3.5*S.done.t))),F&&(we=W+oc(we)-oc(S.x)),!(we<A.left-34||we>A.right+34)){if(Ee.type==="bag"){Ee.got||b(Ee,we,B,F);continue}if(ye<Gu){let ke=ye++;for(;ke&&fa[ke-1]>we;)fa[ke]=fa[ke-1],Yi[ke]=Yi[ke-1],ke--;fa[ke]=we,Yi[ke]=ge}}}if(z&&!F){for(let ge=1,Ee=!1;ge<ye;ge++){let we=S.things[Yi[ge-1]],ke=S.things[Yi[ge]],De=Gp(we,ke);Ee=Ee||we.to>0,Ee&&fa[ge]<fa[ge-1]+De?fa[ge]=fa[ge-1]+De:Ee=!1}for(let ge=ye-1,Ee=!1;ge>0;ge--){let we=S.things[Yi[ge-1]],ke=S.things[Yi[ge]],De=Gp(we,ke);Ee=Ee||ke.to<0,Ee&&fa[ge-1]>fa[ge]-De?fa[ge-1]=fa[ge]-De:Ee=!1}}for(let ge=0;ge<ye;ge++){let Ee=Yi[ge],we=fa[ge],ke=S.things[Ee],De=Ee===S.on,Ye=F?ku(ke):ke.r,ue=F?Yr(cc(ke.sq*2),ku(ke)/5|0):x(S,ke,Ee,B),oe=.3*pa(0,ue),ve=0,Ce=-we/(ke.r0+1),Me=ke.mode==="come"?z?0:-ke.k*S.speed:ke.v;De&&(ae=2*ue+oe);let Ne=B-g[0];if(!F&&Ne>=0&&Ne<.4&&(Ee===g[1]||Ee===g[2])&&(ve=-1.5*qi(-12*Ne)*sc(20*Ne)),ke.leak>1&&!e.calm&&!F&&!z){let he=(ke.leak-1)*.5;ve+=he*Ea(B*47),Ce+=.03*Ea(B*61)}let G=we-W-2,Y=z&&!F?Math.sqrt(pa(0,(Ye+8)*(Ye+8)-G*G))*Yr(1,z.t*9):0;if(y(we,Ye-oe,Ye,ke.hue,Ce,ue,ve,ke.leak,Y),Ss(Me)>12&&!F&&e.hall.spot(we-.5-(Me>0?17:-17),.5,33,5,.3*Yr(1,Ss(Me)/60)*Yr(1,Ye/11),0),ke.leak>1&&De&&!z)for(let he=0;he<7;he++){let j=(B*2.6+he/7)%1;C.puff(we-Ye*.8-j*17,Ye*.8+j*5+Ea(he*2.4)*2.5*j,6,he*.37,1.4+j*5.5,.55*(1-j)*Yr(1,j*9),.42,.62,1.05)}if(Ss(Me)>34&&!F&&ge<8)for(let he=0;he<2;he++){let j=(B*2+he/2+Ee*.31)%1,X=Me>0?-1:1;C.puff(we+X*(4+j*9),1+j*4,5-he*7,he*.4+Ee*.13,2.5+j*4.5,.24*(1-j)*Yr(1,j*6)*Yr(1,Ss(Me)/80),wo[0],wo[1],wo[2])}}if(S.goal<A.right+10&&e.podium(S.goal+KM),o.y=0,o.dx=o.dy=o.z=o.nod=o.way=0,o.yaw=o.face=void 0,o.hat=o.size=null,o.snap=!!F||v,v=!1,o.hide=f.blink&&!z,S.on>=0?(u&&Ss(O.y-d)<=4&&(h=pa(-3,Yr(3,h+d-O.y))),u=!0):u=!1,d=O.y,h*=qi(-22*M),z){if(h=0,F){o.x=W,o.y=cc(z.pose.y),e.zipir.pose(z.pose.name,z.pose.frame,o),e.shade(W,o.y,9,0);return}e.shade(W,O.y,11,2),O.y>1?(o.x=W,o.y=O.y,c[0]=-2-z.t*20,c[1]=26+z.y-O.y+z.t*60-z.t*z.t*330,c[2]=0,c[3]=z.t*7,o.hat=c,e.zipir.pose("zipir.tumble",oc(z.t*11),o),e.zipir.keeps||e.zipir.rig.hat.scale.setScalar(1)):L(S,z,W);return}let Ue=E.pose(S)[0],me=S.on>=0?S.things[S.on]:null;if(o.x=W,o.y=me?O.y+h-ae:Ue.y,o.hide=f.blink,te){let ge=S.done.t<1.2?-1:(S.done.t-1.2)*.42%1,Ee=pa(0,Yr(1,(S.done.t-.9)*3));o.way=-1.25*Ee*Ee*(3-2*Ee),o.yaw=.82-.7*Ee,ge>.1&&ge<.42?e.zipir.pose("zipir.bow",ge<.16||ge>.36?1:0,o):e.zipir.pose(ge>.5?"zipir.wave":Ue.name,ge>.5?S.done.t*5:Ue.frame,o)}else me&&me.leak>1.5&&(o.face="afraid"),e.zipir.pose(Ue.name,Ue.frame,o),!o.hide&&!(S.done&&O.y<=JM)&&e.shade(W,O.y,11,0);if(S.save&&!S.save.ok&&S.save.t<=.18){let ge=Yr(1,S.save.t*14+.3),Ee=e.calm?1:1+.35*Ea(ge*kp);e.things.put("bang",W,O.y+34,2,0,0,e.calm?0:.12*Ea(B*40),ge*Ee)}},event(S,f){let M=p,E=e.fx;if(!M)return!1;switch(S){case"land":case"jump":case"bounce":return M.done||f.y<6?!1:(S!=="land"&&(_[0]=M.t,_[1]=M.last),E.burst("dust",S==="land"?5:3,f.x-8,0,6,10,70,-26,wo),E.burst("dust",S==="land"?5:3,f.x+8,0,6,10,70,60,wo),!0);case"danger":if(f.what==="tok"&&M.save){g[0]=M.t,g[1]=M.last,g[2]=M.save.i;let A=M.things[M.last],C=M.things[M.save.i];A&&C&&E.burst("star",7,(A.x+C.x)/2,pa(A.r,C.r)*1.1,6,3,62,M.speed,[1,.7,.2])}return!1;case"tok":return E.burst("star",4,f.x,f.y,6,2,40,0,[1,.7,.2]),!1;case"again":return h=0,u=!1,v=!0,_[0]=g[0]=lc,!1}return!1},leave(){p=null},strip(){},figure(S,f,M){let E=e.things;if(M=M||{},S.startsWith("top")){let A=M.r||+S.slice(4)||12;return y(0,A+1,A,M.hue||0,-f/12*kp*2,M.sq||0,0,M.leak||0),!0}return S==="bang"?(E.put("bang",0,0,0),!0):!1}}};var Mi=Math.PI,Wp=(e,t,r)=>Math.min(r,Math.max(t,e)),Es=(e,t,r)=>e+(t-e)*r,Jp=e=>e*e*(3-2*e),$M=.07,Zi=14,Xp=5,Ts=1.02,jt=[-1.75,7.35,.7],Wu={hip:[3.2,5.1,0],chest:[-1.3,5.2,0],head:jt,earN:[-1.5,9.6,3.5,"head"],earF:[-1.5,9.6,-2.1,"head"],eyes:[-5.2,7.6,.7,"head"],mouth:[-5.6,5.4,.7,"head"],cap:[-1.75,9.4,.7,"head"],fuN:[-2,4.4,1.6,,-2,2.5,1.6],flN:[-2,2.5,1.6,,-2,.7,1.6],huN:[4,4.4,1.7,,4,2.5,1.7],hlN:[4,2.5,1.7,,4,.7,1.7],fuF:[-2,4.4,-1.6,,-2,2.5,-1.6],flF:[-2,2.5,-1.6,,-2,.7,-1.6],huF:[4,4.4,-1.7,,4,2.5,-1.7],hlF:[4,2.5,-1.7,,4,.7,-1.7],t0:[5,6.2,0,,8.4,6.2,0],t1:[8.4,6.2,0,,11.8,6.2,0],t2:[11.8,6.2,0,,15.2,6.2,0],s0:[1.5,4.6,2.6],s1:[4.4,4.6,2.6]},QM=Object.keys(Wu),ex=QM.length,jp=[["fuN","flN",1.6],["huN","hlN",1.7],["fuF","flF",-1.6],["huF","hlF",-1.7]],Ba=e=>{let t=new Ze(e);return[t.r,t.g,t.b]},uc=Ba("#fff6e6").map(e=>e*1.2),ju=Ba("#f08c84"),qp=(e,t,r,a)=>{for(let i of a){let n=(e-i[0])/i[3],s=(t-i[1])/i[4],o=(r-i[2])/i[5];if(n*n+s*s+o*o<1)return!0}return!1},Yp=(e,t,r,a)=>(i,n,s,o,c)=>{let l=n-jt[0],h=s-jt[1],d=o-jt[2];return i==="e"?c[0]<-.35&&s>9.5?ju:s>11.6?t:e:i==="h"?l<-2.3&&h<-.5+.35*Math.abs(d)||h<-2.2?r:h>1.5&&l<1.5&&Math.abs(Math.abs(d)-1.15)<.48||h>1.9&&Math.abs(d)<.4||l>-2&&Math.abs(d)>2.6&&Math.abs(h+.1)<.5||l>1.2&&h>0&&Math.sin(l*2.2+1)>.2?t:e:i==="t"?n>13.4?a?r:t:Math.sin(n*2.05+.6)>.25?t:e:s<1.5||s<4.6&&n<-2&&Math.abs(o)<1.9||c[1]<-.55&&s<4?r:s>5&&Math.sin(n*2.2+.4)>.35||s>2&&s<3.6&&Math.sin(s*3.4)>.55?t:e},tx=(e,t,r,a,i)=>{let n=t-jt[0],s=r-jt[1],o=a-jt[2],c=Ba("#e0842a"),l=Ba("#5a4f60");return e==="e"?i[0]<-.35&&r>9.5?ju:o>0?c:l:e==="h"?o>.5&&s>.35&&n>-3.4?c:o<-.6&&s>.9?l:uc:e==="t"?t>9&&t<12.4?c:t>=12.4?l:uc:qp(t,r,a,[[.4,7.4,1.6,2.2,2.1,2.6]])?c:qp(t,r,a,[[4.6,6.6,1,2.3,2.5,3.2],[-2.4,7.4,-1,1.6,1.8,2]])?l:uc},Xu={sarman:{fur:Yp(Ba("#ef942c"),Ba("#b9560f"),Ba("#ffe9c4")),eyes:["#7fb52a","#7fb52a"],collar:"#c4142c"},gri:{fur:Yp(Ba("#a3aabd"),Ba("#5d647c"),Ba("#f6f4f2"),!0),eyes:["#e8b62a","#e8b62a"],collar:"#c4142c"},alaca:{fur:tx,eyes:["#d98a1e","#d98a1e"],collar:"#1f7f8c"},beyaz:{fur:(e,t,r,a,i)=>e==="e"&&i[0]<-.35&&r>9.5?ju:uc,eyes:["#3f8fe0","#eca51e"],collar:"#c4142c"}},Vu=Object.keys(Xu),hc=47,Kp=12,ir=36,So=44,Eo=45,To=46,Zp=[[[-2,0],[1,0],[1,0],[-1,0]],[[-1,1],[1,1],[0,0],[0,0]],[[1,0],[-1,0],[-2,0],[1,0]],[[0,0],[0,0],[-1,1],[1,1]]],Hu=[[3,2,4,6,3,9],[3,2,3,6,5,9],[3,2,3,5,6,8],[3,1,5,5,5,9],[2.4,-1.4,3.4,-4.4,6,-6]],ma=(e,t,r,a,i,n,s,o)=>{let c=Kp+t*6;e[c]=r,e[c+1]=a,e[c+2]=i,e[c+3]=n,e[c+4]=s,e[c+5]=o},wr=(e,t,r,a,i,n)=>{e[t]=r,e[t+1]=a,e[t+2]=i,e[t+3]=n},rx={kedi(e,t,r){let a=r?Math.floor(t):t-.5,i=Math.floor(a),n=r?0:Jp(a-i),s=Zp[i&3],o=Zp[i+1&3],c=(i&3)===2?1-n:(i+1&3)===2?n:0;wr(e,0,3.2,5.35,0,1),wr(e,4,-1.3,5.5,0,1.03),wr(e,8,jt[0],jt[1]+.6-c,Ts,0);for(let l=0;l<4;l++){let h=l&1?4:-2,d=Es(s[l][0],o[l][0],n),u=Es(s[l][1],o[l][1],n);ma(e,l,h,4.4,h+d*.4+(l&1?-.5:.35)*(.4+u),2.5+u*.7,h+d,.7+u)}e[ir]=5,e[ir+1]=6.2,e[So]=0,e[Eo]=1,e[To]=0},"kedi.jump"(e){wr(e,0,3.6,5.9,.05,1),wr(e,4,-1.4,6.3,.05,1),wr(e,8,jt[0],jt[1]+1,Ts,-.1),ma(e,0,-2.8,5,-4,2.8,-5.2,.9),ma(e,1,4.4,5,5.9,2.6,7,-.3),ma(e,2,-2.8,5,-4.8,4,-6,2.9),ma(e,3,4.4,5,6.2,3.4,7,1.7),wr(e,ir,5.2,7.4,7.9,8.6),wr(e,ir+4,8.3,12.4,7.7,16.2),e[So]=1,e[Eo]=1,e[To]=.5},"kedi.sit"(e,t,r,a){let i=r?Math.floor(t)&1:.5-.5*Math.cos(t*Mi);wr(e,0,1.85,2.55,-.95,1.2),wr(e,4,.1,6.2,-.95,1.06),wr(e,8,jt[0],jt[1]+3.6-i,Ts,.04+.05*i),ma(e,0,-1.4,4.6,-2.2,2.5,-2.5,.45),ma(e,1,1.7,2.4,.4,1.8,0,.2),ma(e,2,-.9,4.6,-1,2.5,-1,.45),ma(e,3,1.9,2.4,1.7,1.7,1.6,.2);let n=r?2*i:1+a;wr(e,ir,4,1.4,7.2,.9),wr(e,ir+4,9.9,2.4,10.6+n*.3,5.4+n),e[So]=0,e[Eo]=0,e[To]=0},"kedi.teker"(e,t,r,a){let i=t*Mi/2,n=Math.cos(i)*1.8,s=Math.sin(i)*1.8,o=r?Math.floor(t)&1:.5-.5*Math.cos(t*Mi);wr(e,0,4,11.4,-1.1,1.02),wr(e,4,2,14.6,-1.1,.98),wr(e,8,-.8,17.4-o,Ts,0),ma(e,0,1.6,14.2,-2,12.4,-5.2,12.5),ma(e,1,3.4,10,.7+n*.3,7.9+s*.35,n-.55,5+s),ma(e,2,1.6,14.2,-1.6,12.9,-5,12.7),ma(e,3,3.6,10,.7-n*.3,7.7-s*.35,-n-.55,5-s),wr(e,ir,6,11.4,8.8,11.9),wr(e,ir+4,10.6,13.8,11.4,16.6+(r?o:a)),e[So]=.8,e[Eo]=1,e[To]=.7}},ax={"kedi.jump":.5,"kedi.teker":.4},ix={kedi:0,"kedi.sit":0,"kedi.jump":3,"kedi.teker":2},nx={"kedi.kasket":"kedi"};function*$p(e){let{T:t}=e,r=e.mats,a=new ca(Wu),i=I=>a.n(I),n=new ne(.12,.02,0),s=(I,q,Q,_e,le,J,pe,R)=>Object.assign({e:[I,q,Q,_e,le,J],b:i(pe),fur:.5,k:1.3},R),o=(I,q,Q,_e,le,J)=>Object.assign({c:[I[0],I[1],I[2],q,Q[0],Q[1],Q[2],_e],b:i(le),fur:.42,k:1.2},J),c=(I,q,Q,_e,le,J,pe)=>s(jt[0]+I,jt[1]+q,jt[2]+Q,_e,le,J,"head",pe),l=[s(-1.5,5.1,0,2.6,2.6,2.6,"chest"),s(.6,5.05,0,2.5,2.5,2.55,"chest"),s(2,5.05,0,2.5,2.5,2.6,"hip"),s(3.35,5.15,0,2.65,2.7,2.8,"hip")];for(let[I,q,Q]of jp){let _e=I[0]==="h",le=_e?4:-2;l.push(o([le,4.3,Q],_e?1.75:1.35,[le,2.5,Q],1.2,I),o([le,2.5,Q],1.2,[le,.9,Q],1.1,q),s(le-.45,.35,Q,1.45,1.05,1.2,q,{k:.8,fur:.25}))}let h=wt(l,{cell:1.26,soft:1,ao:2.4});yield;let d=[c(0,.05,0,4.35,3.4,4.3),c(-1.3,-.95,1.7,2.3,1.75,1.9),c(-1.3,-.95,-1.7,2.3,1.75,1.9),c(-3.55,-1.15,.72,1.15,.95,1.05,{k:.8,fur:.2}),c(-3.55,-1.15,-.72,1.15,.95,1.05,{k:.8,fur:.2})],u=wt(d,{cell:1.16,ao:1.6});yield;let p=wt([1,-1].map(I=>o([jt[0]+.2,jt[1]+2.2,jt[2]+2.75*I],1.55,[jt[0]+.35,jt[1]+4.75,jt[2]+3.4*I],.45,I>0?"earN":"earF",{fur:.22})),{cell:.85,ao:1}),v=wt([o([4.6,6.2,0],1.05,[8.4,6.2,0],.95,"t0"),o([8.4,6.2,0],.95,[11.8,6.2,0],.9,"t1"),o([11.8,6.2,0],.9,[14.6,6.2,0],.95,"t2")],{cell:1.12,soft:1.4,ao:1});yield;let _=[[h,"b"],[u,"h"],[p,"e"],[v,"t"]],g=_.flatMap(I=>I[0].col),m=Wt(_.map(I=>I[0]),!0),y=m.attributes.position.count,b=Vu.map(I=>{let q=new Float32Array(y*3),Q=Xu[I].fur,_e=0;for(let[le,J]of _)for(let pe=0;pe<le.pos.length;pe+=3,_e+=3){let R=Q(J,le.pos[pe],le.pos[pe+1],le.pos[pe+2],[le.nor[pe],le.nor[pe+1],le.nor[pe+2]]),T=g[_e];q[_e]=R[0]*T,q[_e+1]=R[1]*T,q[_e+2]=R[2]*T}return q});yield;let x={iris:[8,5],pupil:[7,4]},L=(I,q,Q)=>[jt[0]+I,jt[1]+q,jt[2]+Q],S=(I,q,Q,_e)=>Te(new Ve(1,_e&&_e.w||8,_e&&_e.h||5),Object.assign({at:L(...I),size:q,col:Q,rough:.25,b:i("head")},_e)),f=[],M=[];for(let I of[1,-1]){let q=.5*I,Q=-Math.cos(q),_e=Math.sin(q),le=[0,q,0],J=(pe,R,T,ie,xe)=>S([Q*pe,R,_e*pe],T,ie,Object.assign({turn:le,b:i("eyes"),rough:.12},xe));M.push(f.length),f.push(J(3.8,.3,[.66,1.34,1.2],"#fff",{w:x.iris[0],h:x.iris[1],glow:.25}),J(4.16,.3,[.42,1.08,.74],"#120a10",{w:x.pupil[0],h:x.pupil[1]}),Te(new Ve(.33,4,3),{at:L(Q*4.5,.82,_e*4.5-.15),col:"#fff",glow:1.4,b:i("eyes")}));for(let pe=-1;pe<2;pe++)f.push(Te(new Ge(.05,.11,3.6,3,1,!0),{at:L(-3.4,-1.1+pe*.35,3*I),turn:[I*(Mi/2+pe*.16),0,0],col:"#fff4e0",rough:.4,b:i("head")}))}f.push(S([-4.55,-.62,0],[.5,.42,.62],"#e8607a",{w:6,h:4}),S([-4.1,-2.05,0],[.75,.95,.95],"#7a1526",{b:i("mouth"),w:7,h:5}),Te(new st(2.55,.5,4,11),{at:L(.3,-3,0),turn:[Mi/2,.16,0],col:"#fff",rough:.55,b:i("head")}),S([-2.55,-3.35,0],[.8,.85,.8],"#ffcb48",{metal:.9,rough:.25,w:7,h:4}));let E=f.length-2,A=f.length,C=(I,q)=>f.push(Te(I,Object.assign({b:i("cap"),rough:.75,rep:2},q)));C(new Ve(4.35,12,5,0,Mi*2,0,Mi/2),{at:L(.1,1.35,0),size:[1,1.24,1.02],col:"#ffc529",paint:(I,q,Q)=>{q[0]*6%1<.08&&(Q[0]*=.72,Q[1]*=.6)}}),C(new st(4.35,.42,4,12),{at:L(.1,1.5,0),turn:[Mi/2,0,0],col:"#e8930f"}),C(new Ve(1,10,5),{at:L(-4,1.5,0),size:[2.5,.4,3],turn:[0,0,.18],col:"#e8930f",rough:.5}),C(new Ve(.75,6,4),{at:L(.1,6.75,0),col:"#d3182a"});let z="#2f9a56",F=(I,q,Q,_e)=>Jt(3,5,(le,J)=>[q+le*3.1,4.6+(J-.5)*Es(Q,_e,le),2.6+Math.sin(le*4+q)*.35],{colour:(le,J)=>J>.35&&J<.65?"#8fd07a":z,b:i(I),rough:.9}),O=f.length;f.push(Te(new st(2.5,.85,5,11),{at:L(.4,-3.1,0),turn:[Mi/2,.12,0],col:z,rough:.9,b:i("s0")}),F("s0",1.5,2,2.4),F("s1",4.4,2.4,3)),yield;let B=Wt(f,!0),W=B.attributes.position.count,k=[];{let I=0;for(let q of f)k.push([I,q.pos.length]),I+=q.pos.length}let Z=Vu.map(I=>{let q=B.attributes.color.array.slice(),Q=Xu[I],_e=(le,J)=>{let pe=Ba(J),[R,T]=k[le];for(let ie=R;ie<R+T;ie+=3)q[ie]=pe[0],q[ie+1]=pe[1],q[ie+2]=pe[2]};return _e(M[0],Q.eyes[0]),_e(M[1],Q.eyes[1]),_e(E,Q.collar),q}),te=(()=>{let I=Math.cos(Ts),q=Math.sin(Ts),Q=m.attributes,_e=m.index.array,le=[],J=h.pos.length/3,pe=J+(u.pos.length+p.pos.length)/3;for(let R=0;R<_e.length;R+=3){let T=0;for(let ie=0;ie<3;ie++){let xe=_e[R+ie],se=Q.normal.getX(xe),U=Q.normal.getZ(xe);T+=xe>=J&&xe<pe?-se*q+U*I:U}T/3>-.32&&le.push(_e[R],_e[R+1],_e[R+2])}return le})(),ae=(I,q)=>{let Q=I.attributes.position.count,_e={};for(let J in I.attributes){let pe=I.attributes[J],R=new pe.array.constructor(pe.array.length*Zi);for(let T=0;T<Zi;T++)if(R.set(pe.array,T*pe.array.length),J==="skinIndex")for(let ie=T*pe.array.length;ie<(T+1)*pe.array.length;ie++)R[ie]+=T*ex;_e[J]=new Or(R,pe.itemSize)}_e.color.setUsage(Ar);let le=J=>{let pe=new(Q*Zi>65535?Uint32Array:Uint16Array)(J.length*Zi);for(let R=0;R<Zi;R++)for(let T=0;T<J.length;T++)pe[R*J.length+T]=J[T]+R*Q;return new Or(pe,1)};return{o:_e,index:le(I.index.array),hair:q&&le(q),per:I.index.count,perHair:q&&q.length}},ye=ae(m,te),Ue=ae(B);yield;let me=(I,q,Q)=>{for(let _e in I)Q.setAttribute(_e,I[_e]);return Q.setIndex(q),Q},ge=me(ye.o,ye.index,new Kt),Ee=me(ye.o,ye.hair,new la),we=me(Ue.o,Ue.index,new Kt);Ee.instanceCount=Xp;let ke=[],De=[];for(let I=0;I<Zi;I++){let q=I?new ca(Wu):a;ke.push(q),De.push(...q.bones)}let Ye=new Dl(De),ue=new zr(ge,r.plush(t,n,!1)),oe=new zr(Ee,r.plush(t,n,!0)),ve=new zr(we,r.toy(t)),Ce=[ue,oe,ve];for(let I of[ue,oe])I.material.emissive.set("#54443a");for(let I of Ce)I.frustumCulled=!1,I.receiveShadow=!0,I.castShadow=I===ue,e.group.add(I),I.bind(Ye,I.matrixWorld);for(let I of ke)e.group.add(I.group);m.dispose(),B.dispose(),yield;let Me=[[],[],[]];{let I=B.index.array,q=k[A][0]/3,Q=k[O][0]/3;for(let _e=0;_e<I.length;_e+=3)Me[I[_e]<q?0:I[_e]<Q?1:2].push(I[_e],I[_e+1],I[_e+2])}let Ne=new Int8Array(Zi).fill(-1),G=0,Y=()=>{let I=!0;for(let Q of he){let _e=Q.seen?1+(Q.cap?1:0)+(Q.scarf?2:0):0;_e!==Ne[Q.i]&&(Ne[Q.i]=_e,I=!1)}if(I)return;let q=Ue.index.array;G=0;for(let Q of he)if(Q.seen)for(let _e=0;_e<3;_e++){if(_e===1&&!Q.cap||_e===2&&!Q.scarf)continue;let le=Me[_e],J=Q.i*W;for(let pe=0;pe<le.length;pe++)q[G++]=le[pe]+J}Ue.index.clearUpdateRanges(),Ue.index.addUpdateRange(0,G),Ue.index.needsUpdate=!0},he=ke.map((I,q)=>({i:q,rig:I,owner:null,storey:0,seen:!1,coat:-1,light:0,id:"",k:1,now:new Float32Array(hc),from:new Float32Array(hc),tail:0,cap:!1,scarf:!1,down:0})),j=new Float32Array(hc),X=0,V=(I,q,Q,_e)=>{for(let le=0;le<Q.length;le++)I[q+le]=Q[le]*_e},D=(I,q,Q)=>{if(I.coat===q&&I.light===Q)return;I.coat=q,I.light=Q;let _e=ye.o.color,le=Ue.o.color,J=1+Q/8;V(_e.array,I.i*y*3,b[q],J),_e.addUpdateRange(I.i*y*3,y*3),_e.needsUpdate=!0,V(le.array,I.i*W*3,Z[q],J),le.addUpdateRange(I.i*W*3,W*3),le.needsUpdate=!0},w=(I,q,Q,_e)=>{let le=I.rig,J=I.now,pe=e.time.value+I.i*1.7,R=e.calm;le.hip.position.set(J[0],J[1],0),le.hip.rotation.z=J[2],le.hip.scale.setScalar(J[3]),le.chest.position.set(J[4],J[5],0),le.chest.rotation.z=J[6],le.chest.scale.setScalar(J[7]),le.head.position.set(J[8],J[9]-I.down*.8,jt[2]),le.head.rotation.set(0,J[10]-I.down*.25,J[11]+I.down*.45,"YZX");for(let N=0;N<4;N++){let K=jp[N],fe=Kp+N*6,Ie=K[2];le.span(K[0],J[fe],J[fe+1],Ie,J[fe+2],J[fe+3],Ie,1),le.chain(K[1],K[0],J[fe+2],J[fe+3],Ie,J[fe+4],J[fe+5],Ie,1)}le.span("t0",J[ir],J[ir+1],0,J[ir+2],J[ir+3],-.4,1),le.chain("t1","t0",J[ir+2],J[ir+3],-.4,J[ir+4],J[ir+5],-.2,1),le.chain("t2","t1",J[ir+4],J[ir+5],-.2,J[ir+6],J[ir+7],.3,1);let T=q.oh?1:J[So];le.mouth.scale.setScalar(Math.max(.001,T));let ie=J[Eo];q.oh?ie=1.22:ie>.9&&!R&&!q.snap&&pe*.29%1<.03&&(ie=.12),le.eyes.scale.set(1,Math.max(.12,ie),ie>1?1.12:1);let xe=J[To]+(q.cap?1.15:0),se=!R&&pe*.23%1<.05?.25:0;le.earN.rotation.set(xe*.75,0,-xe*.3+se),le.earF.rotation.set(-xe*.75,0,-xe*.3);let U=q.cap?.62:1;le.earN.scale.setScalar(U),le.earF.scale.setScalar(U),le.cap.scale.setScalar(q.cap?1:.001);let $=q.scarf;if(le.s0.scale.setScalar($?1:.001),le.s1.scale.setScalar($?1:.001),$){let N=J[8]+1.9,K=J[9]-3.1,fe=R?.1:.12+.16*Math.sin(pe*9),Ie=R?.05:.05+.3*Math.sin(pe*9-1.1);le.s0.position.set(N,K,2.6),le.s0.rotation.z=fe,le.s1.position.set(N+2.9*Math.cos(fe),K+2.9*Math.sin(fe),2.6),le.s1.rotation.z=Ie}le.group.position.set(Q,_e,0),le.group.scale.setScalar(1)};return{MOST:Zi,meshes:Ce,slots:he,coat:I=>Vu.indexOf(I),begin(){for(let I of he)I.seen=!1},put(I,q,Q,_e,le,J,pe){let R=null,T=null;for(let N of he){if(N.owner===I&&N.storey===q){R=N;break}!T&&!N.owner&&(T=N)}let ie=!R;if(ie){if(!T)return!1;R=T,R.owner=I,R.storey=q,R.k=1,R.id="",R.tail=pe.tail||0,R.down=0}let xe=nx[Q]||Q,se=rx[xe];if(!se)return!1;let U=e.dt,$=e.calm?0:Math.sin(e.time.value*3.1+R.i*2.3);if(R.seen=!0,R.cap=!!pe.cap,R.scarf=!!pe.scarf,D(R,pe.coat||0,pe.light||0),j.fill(0),se(j,_e,!!pe.snap,$),xe==="kedi"){let N=pe.tail||0;R.tail=ie||pe.snap||e.cut?N:R.tail+Wp(N-R.tail,-U*8,U*8);let K=1.5-1.5*Math.cos((e.calm?0:e.time.value*3.14)+R.i*1.9),fe=Math.min(2,Math.floor(K)),Ie=K-fe,H=Hu[fe],Le=Hu[fe+1],Re=Hu[4],ze=Jp(R.tail);for(let He=0;He<6;He++)j[ir+2+He]=j[ir+(He&1)]+Es(Es(H[He],Le[He],Ie),Re[He],ze)}if(pe.snap||!R.id||e.snap||e.cut)R.now.set(j),R.k=1;else if(xe!==R.id&&(R.from.set(R.now),R.k=0),R.k=Math.min(1,R.k+U/$M),R.k>=1)R.now.set(j);else for(let N=0;N<hc;N++)R.now[N]=Es(R.from[N],j[N],R.k);return R.id=xe,R.down+=Wp((pe.down||0)-R.down,-U*4,U*4),w(R,pe,le,J+(ax[xe]||0)),!0},strip(){for(let I of he)if(I.seen)for(let q=ix[I.id];q<3;q++)I.rig["t"+q].scale.setScalar(.001)},end(){X=0;for(let q of he)q.seen?X=q.i+1:(q.owner=null,q.rig.group.scale.setScalar(0));let I=X>0;for(let q of Ce)q.visible=I;ge.setDrawRange(0,X*ye.per),Ee.setDrawRange(0,X*ye.perHair),Y(),we.setDrawRange(0,G),Ee.instanceCount=e.M.upright?Xp-(X>9?1:0):X>11?2:3,ue.castShadow=e.M.upright,ue.material.emissiveIntensity=oe.material.emissiveIntensity=e.M.upright?.2:.4},sleep(){for(let I of he)I.owner=null,I.seen=!1;ge.dispose(),Ee.dispose(),we.dispose()},cost:globalThis.__cost=[ye.per/3,ye.perHair/3,Ue.per/3]}}var Ut=Math.PI,ka=(e,t,r)=>Math.min(r,Math.max(t,e)),dc=e=>e*e*(3-2*e),Qr=8,fc=1.3,sx=.8,As=.2,Qp=70,Cr=28,Rs=10,e1=3.2,qu=25,r1=e=>{let t=null,r=null,a=!1,i=new Float32Array(48),n={coat:0,cap:!1,scarf:!1,oh:!1,snap:!1,tail:0,down:0,light:0},s={x:0,y:0,z:0,dx:0,dy:0,snap:!1,hide:!1,way:0,yaw:void 0,bend:0},o=!1,c=0,l=1e9,h=-9,d=0,u=0,p=new Ze,v=new Ze(2.6,1.75,.5),_=new Ze(1,1,1);function*g(){let ue=e.things,oe=(()=>{let X=new Ge(1,1,Qr,6,8,!0,-1.92,3.84),V=X.attributes.position,D=X.attributes.normal;X.rotateZ(Ut/2);for(let w=0;w<V.count;w++){let re=V.getX(w),I=V.getY(w),q=V.getZ(w),Q=Math.atan2(q,I),_e=1.5*(Q-re/Qr*2*Ut),le=Math.abs(Math.cos(_e)),J=fc*(.78+.28*Math.pow(le,.7)),pe=Math.hypot(I,q)||1;V.setXYZ(w,re+Qr/2,I/pe*J,q/pe*J);let R=Math.sin(2*_e)*.35;D.setXYZ(w,.25*R,Math.cos(Q)+Math.sin(Q)*R,Math.sin(Q)-Math.cos(Q)*R)}return X})();ue.add("halat",[Te(oe,{col:"#d8ad68",rough:.95,rep:1.6,paint:(X,V,D)=>{let w=Math.atan2(X[2],X[1]),re=Math.abs(Math.cos(1.5*(w-(X[0]-Qr/2)/Qr*2*Ut))),I=.34+.72*Math.pow(re,.8);D[0]*=I,D[1]*=I*I**.2,D[2]*=I*I**.35}})],64),yield;let ve=36,Ce=34,Me=[];for(let X=0;X<6;X++)Me.push(Zl(new ut(ve/6-.25,1.6,Ce),{at:[-ve/2+(X+.5)*ve/6,-.8-As,0],col:X%2?"#9a6236":"#8a542c",rep:1.5}));Me.push(Qe(new ut(ve+.8,1.1,1.2),{at:[0,-.9-As,Ce/2+.4]}),Qe(new ut(ve+.8,1.1,1.2),{at:[0,-.9-As,-Ce/2-.4]}));for(let X of[1,-1])Me.push(Jt(36,3,(V,D)=>{let w=(V-.5)*(ve+.4),re=Math.abs(Math.sin(V*Ut*6));return[w,-1.6-As-D*(2.6+3*Math.pow(re,.7)),X*(Ce/2+.55+Math.sin(V*Ut*12)*.35*D)]},{colour:V=>Math.floor(V*6-1e-6)%2?"#f7e6c4":"#c4142c",shade:(V,D)=>(.72+.28*Math.abs(Math.sin(V*Ut*6)))*(1-.15*D),rough:.95,flip:X>0}));for(let X=0;X<6;X++)Me.push(Te(new Ve(.95,8,6),{at:[-ve/2+(X+.5)*ve/6,-.9-As,Ce/2+1.3],col:"#ffae3c",rough:.4,glow:1.15}));ue.add("taht",Me,3),yield;let Ne=[];for(let X of[-11,11])for(let V of[-13,13])Ne.push(Te(new Ge(1.15,1.35,1,9,14,!0),{at:[X,.5,V],each:!0,rough:.55,paint:(D,w,re)=>{let I=Math.floor(w[1]*14+1e-6)%2;re[0]=I?.62:.86,re[1]=I?.012:.68,re[2]=I?.03:.42}}));for(let X=0;X<8;X++)for(let V of[-13,13])Ne.push(Zl(new ut(22,.017,1.3),{at:[0,.08+X*.112,V],col:"#c08a4c"}));ue.add("iskele",Ne,3,{shadow:!1}),yield,ue.add("direk",[Te(new Ge(.75,1,44,7,1,!0),{at:[0,-22,0],col:"#b98a4e",rough:.6}),Qe(new Ve(1.5,9,7),{at:[0,.4,0]})],24,{shadow:!1}),yield;let G=[Te(new ut(41,12,2.6),{at:[0,15.4,-.4],col:"#c4142c",rough:.55,rep:2}),Te(new ut(39.4,6.2,.5),{at:[0,6.5,-1.9],col:"#e8a948",rough:.35,metal:.4,glow:.22})];for(let X of[1,-1])G.push(Qe(new ut(42.4,1.2,3.6),{at:[0,15.4+6*X,-.2]}),Qe(new ut(1.2,12.6,3.6),{at:[20.6*X,15.4,-.2]}),Qe(new st(.95,.35,6,12),{at:[17*X,21.9,-.2]}));G.push(...y("ALÇAK",0,15.9,1.15,6.7,"#fff1cc"));for(let X=0;X<5;X++)G.push(Te(new Ge(1.5,1.8,2.2,10),{at:[-16+X*8,8.2,-.2],col:"#4a3a3a",rough:.4,metal:.9}));ue.add("tabela",G,3,{shadow:!1}),ue.add("ampul",[Te(new At(jr([[.02,.25],[1.8,.5],[3.4,1.9],[3.7,3.7],[2.7,5.6],[1.6,6.9],[1.4,7.6]],12),14),{col:"#ffb84a",rough:.2,glow:1})],15,{shadow:!1}),yield;let Y=(X,V,D,w)=>{let re=V[0]-X[0],I=V[1]-X[1],q=X[2]||0;return Te(new Ge(D,D,Math.hypot(re,I),7),{at:[(X[0]+V[0])/2,(X[1]+V[1])/2,q],turn:[0,0,Math.atan2(I,re)-Ut/2],col:w||"#d3182a",rough:.3})},he=[Y([-6,8.4],[.2,4.2],.6),Y([.2,4.2],[4,9.2],.6),Y([-5.6,9.2],[3.6,8.7],.5),Y([-5.4,9],[-5,12.4],.5,"#c9c2ba")];for(let X of[1,-1])he.push(Y([-7,3.1,X],[-5.4,9.6,X*.6],.42),Y([7,3.1,X],[.2,4.2,X*.8],.36),Y([7,3.1,X],[3.9,9,X*.8],.36),Qe(new Ge(.8,.8,.7,8),{at:[-7,3.1,X*1.3],turn:[Ut/2,0,0]}),Qe(new Ge(.8,.8,.7,8),{at:[7,3.1,X*1.3],turn:[Ut/2,0,0]}));he.push(Te(new Ge(.4,.4,6.4,7),{at:[-5.2,12.5,0],turn:[Ut/2,0,0],col:"#c9c2ba",rough:.25,metal:.9}),...[1,-1].map(X=>Te(new Ge(.62,.62,1.7,8),{at:[-5.2,12.5,3*X],turn:[Ut/2,0,0],col:"#2f1a16",rough:.8})),Qe(new Ve(.85,9,6,0,Ut*2,0,Ut/2),{at:[-5.6,12.9,1.3]}),Te(new Ve(1,10,7),{at:[4.3,9.2,0],size:[2.6,.95,1.9],col:"#5a2f16",rough:.5}),Qe(new Ge(1.7,1.7,.4,12),{at:[.2,4.2,.9],turn:[Ut/2,0,0]}),Qe(new Ve(.95,9,7),{at:[-6.7,10.4,0]}),Te(new Ve(.75,8,5),{at:[-7.2,10.4,0],size:[.6,1,1],col:"#ffe2a0",glow:2.4}));for(let[X,V,D]of[[-7,-.45,2.45],[7,.75,1.6]])he.push(Te(new st(4.15,.3,4,10,D),{at:[X,3.2,0],turn:[0,0,V],size:[1,1,2.6],col:"#d3182a",rough:.3}));ue.add("velo",he,4,{shadow:!1});let j=[Te(new st(3.25,.6,6,20),{col:"#f3dcb0",rough:.7}),Qe(new st(2.72,.22,4,18),{}),Qe(new Ge(.65,.65,1.8,8),{turn:[Ut/2,0,0]})];for(let X=0;X<4;X++)j.push(Te(new Ge(.11,.11,5.6,4),{turn:[0,0,X*Ut/4],col:"#e6d9c4",rough:.3,metal:.8}));ue.add("teker",j,8,{shadow:!1}),ue.add("pedal",[Te(new ut(.5,1.8,.4),{at:[0,.9,0],col:"#c9c2ba",rough:.3,metal:.9}),Te(new ut(1.7,.5,1.3),{at:[0,1.8,.7],col:"#2f1a16",rough:.8})],8,{shadow:!1}),yield,ue.add("minder",[Te(new At(jr([[.02,-2.4],[2.3,-2.35],[3.1,-1.6],[3.2,0],[3.1,1.6],[2.3,2.35],[.02,2.4]],7),24),{col:"#fff",rough:.95,rep:2,paint:(X,V,D)=>{let w=Math.floor(V[0]*12+1e-6)%2;D[0]=w?.84:.05,D[1]=w?.6:.12,D[2]=w?.26:.5}}),Qe(new st(2.75,.4,4,12),{at:[0,2,0],turn:[Ut/2,0,0]}),Qe(new st(2.75,.4,4,12),{at:[0,-2,0],turn:[Ut/2,0,0]})],12,{shadow:!1}),yield,S(),yield,M(),yield}let m={A:[[[-.32,-.5],[0,.5],[.32,-.5]],[[-.2,-.14],[.2,-.14]]],L:[[[-.24,.5],[-.24,-.5],[.28,-.5]]],K:[[[-.26,.5],[-.26,-.5]],[[.28,.5],[-.24,-.02],[.3,-.5]]],Ç:[[[.28,.32],[.08,.5],[-.12,.5],[-.3,.26],[-.3,-.26],[-.12,-.5],[.08,-.5],[.28,-.32]],[[0,-.52],[.06,-.66],[-.08,-.74]]]};function y(ue,oe,ve,Ce,Me,Ne){let G=[];return[...ue].forEach((Y,he)=>{let j=oe+(he-(ue.length-1)/2)*Me*1.02;for(let X of m[Y])for(let V=1;V<X.length;V++){let D=X[V-1],w=X[V],re=(w[0]-D[0])*Me,I=(w[1]-D[1])*Me,q=Math.hypot(re,I);G.push(Te(new ut(q+Me*.17,Me*.19,.8),{at:[j+(D[0]+w[0])/2*Me,ve+(D[1]+w[1])/2*Me,Ce],turn:[0,0,Math.atan2(I,re)],col:Ne,rough:.5,glow:.35}))}}),G}let b=[],x=["levhaA","levhaB","levhaC"],L=null;function S(){let ue=[],oe=0,ve=Me=>{ue.push(Me),oe+=Me.idx.length};for(let Me=1;Me<=40;Me++){b.push(oe);let Ne=Me===1,G=String(Me*10).length*6.2+6.5;for(let Y of[1,-1])ve(Te(new Ge(.22,.22,4.6,5),{at:[5*Y,-2.2,0],col:Tu,rough:.9})),ve(Qe(new st(1.55,.36,5,10),{at:[5*Y,.2,0],turn:[0,Ut/2,0]}));ve(Zl(new ut(G+1.6,11.6,1.5),{at:[0,-10,0],col:"#7a4a28"})),ve(Te(new ut(G-.6,9.4,.8),{at:[0,-10,.7],col:Ne?"#b01228":"#cfae78",rough:.8})),ve(Au(Me*10,0,-10,1.3,6.8,Ne?"#ffe9b8":"#4d0a16"))}b.push(oe);let Ce=Wt(ue);L=x.map(Me=>{let Ne=Ce.clone();for(let G in Ce.attributes)Ne.setAttribute(G,Ce.attributes[G]);return Ne.setIndex(Ce.index),e.things.add(Me,Ne,1,{shadow:!1})})}let f=44;function M(){let ue=[],oe=[],ve=[],Ce=[],Me=[],Ne=[],Y=new Ze("#cdb48a"),he=new Ze("#b3122a"),j=8,X=(re,I,q,Q,_e,le,J)=>{let pe=q-re,R=Q-I,T=Math.hypot(pe,R),ie=-R/T,xe=pe/T;for(let se=0;se<=J;se++){let U=se/J,$=re+pe*U,N=I+R*U,K=ue.length/3;for(let fe=0;fe<3;fe++){let Ie=fe/3*2*Ut+Ut/2,H=Math.sin(Ie),Le=Math.cos(Ie);ue.push($+ie*Le*_e,H*_e,N+xe*Le*_e),oe.push(ie*Le,H,xe*Le);let Re=le===he&&Math.floor(se/1)%2?1:0;ve.push(Re?.9:le.r,Re?.72:le.g,Re?.45:le.b),Ce.push(.9,0,.03),Me.push(U*T/6,fe/3)}if(se)for(let fe=0;fe<3;fe++){let Ie=K-3+fe,H=K-3+(fe+1)%3,Le=K+fe,Re=K+(fe+1)%3;Ne.push(Ie,H,Le,H,Re,Le)}}},V=Cr*2/Rs;for(let re=-Math.ceil(V);re<=f;re++){let I=(re-f/2)*Rs;X(I,-Cr,I+Cr*2,Cr,.34,Y,j),X(I,Cr,I+Cr*2,-Cr,.34,Y,j)}let D=f/2*Rs+Cr;X(-D,Cr,D,Cr,1,he,Math.round(D/4)),X(-D,-Cr,D,-Cr,.9,he,Math.round(D/4));let w=Wt([{pos:ue,nor:oe,col:ve,aux:Ce,uv:Me,idx:Ne}]);r=e.things.add("ag",w,1,{shadow:!1}),r.userData.rest=w.attributes.position.array.slice(),w.attributes.position.setUsage(Ar)}let E=(ue,oe,ve,Ce)=>{let Me=r.geometry.attributes.position,Ne=Me.array,G=r.userData.rest;for(let Y=0;Y<Ne.length;Y+=3){let he=ka(G[Y],ve,Ce);Ne[Y]=he;let j=G[Y+2],X=1-j/Cr*(j/Cr),V=(he-ue)/34,D=oe?oe*Math.max(0,1-V*V):0;Ne[Y+1]=G[Y+1]-Math.max(0,X)*(e1+D*Math.max(0,1-V*V*.5))}Me.needsUpdate=!0},A=ue=>ue>6?0:2*dc(ka((6-ue)/4,0,1)),C=(ue,oe,ve,Ce)=>{let Me=0;for(let Ne=0;Ne<c;Ne+=2){let G=Math.abs(Ce-i[Ne]);if(G<22){let Y=Math.cos(G/22*Ut/2);Me=Math.max(Me,i[Ne+1]*Y*Y)}}return oe.line(ue,Ce-ve,Ce)+sx-Me},z=ue=>1+1.5*dc(ka((Math.abs(ue-e.M.x)-72)/64,0,1)),F=new Ze("#e8203c"),O=new Ze("#3a7cf0"),B=(ue,oe,ve,Ce)=>{e.things.tint("balloon",p.copy(ve).multiplyScalar(z(ue)),ue,oe,0,0,0,e.calm?0:.05*Math.sin(e.time.value*1.7+ue)),e.things.put("cord",ue,Ce,0,0,0,0,1,oe-8.4-Ce,1)},W=(ue,oe,ve)=>{let Ce=ue.y+(e.calm?0:.5*Math.sin(ve*2.2+ue.seed));B(oe,Ce+28,ue.y>70?F:O,Ce+7),e.things.tint("purse",p.copy(_).multiplyScalar(z(oe)),oe,Ce,0,0,.35+(e.calm?0:.3*Math.sin(ve*1.6+ue.seed)))},k=new Ze(1.9,1.75,1.45),Z=new Ze(.8,.62,.42),te=(ue,oe,ve,Ce,Me)=>{let Ne=e.things,G=e.calm?0:Ce*2+ue.seed;Me?Ne.tint("tabela",p.copy(_).multiplyScalar(z(oe)),oe,ve,0):Ne.put("tabela",oe,ve,0);for(let Y=0;Y<5;Y++){let he=.5+.5*Math.sin((G+Y)*Ut),j=dc(ka(he*1.6-.3,0,1));p.copy(Z).lerp(k,e.calm?.7:j),Ne.tint("ampul",p,oe-16+Y*8,ve,0),Me&&e.fx.glow(oe-16+Y*8,ve+3.4,2,9,9,0,.12+.2*j,1,.62,.2)}if(Me){let Y=e.M.top+4;for(let he of ae)Ne.put("cord",oe+17*he,ve+22.4,-.2,0,0,0,1.7,Y-ve-22.4,1.7)}},ae=[-1,1],ye=(ue,oe,ve,Ce)=>{let Me=e.things;oe+=.4,Me.put("velo",ue,oe,0),Me.put("teker",ue-7,oe+3.2,0,0,0,ve),Me.put("teker",ue+7,oe+3.2,0,0,0,ve),Me.put("pedal",ue+.2,oe+4.2,1.4,0,0,Ce-Ut/2),Me.put("pedal",ue+.2,oe+4.2,-1.4,0,Ut,-Ce-Ut/2+Ut)},Ue=(ue,oe,ve,Ce,Me,Ne,G,Y)=>{let he=oe.lift(ue,ve,Ne),j=!!G&&!G.t,X=oe.line(ue,Me-Ne,Me)+he-A(he),V=-Me/(ve.k>.4?3:2.2)+ve.seed,D=ve.trod&&ue.t-ve.trod<.5?ue.t-ve.trod:0,w=D&&Ce<Ne-23?5*Math.abs(Math.sin(D/.2*Ut)):0,re=(j?Math.round(oe.line(ue,Math.floor(Me)-Math.floor(Ne),Me)+he)-(he<4?2:0):X)+w,I=Ce<Ne+14&&Ce>Ne-32?1:0;if(n.snap=j,n.oh=!!D||!!G&&G.hit===ve.at,n.tail=I,n.cap=n.scarf=!1,n.light=Math.round((z(Ce)-1)*8),n.down=G&&G.t>.35&&!n.oh?1:0,e.M.upright||e.hall.spot(Ce,0,9,4,.34,e.M.floor),ve.type==="bike"){n.scarf=!0,n.coat=ge(ve.seed);let q=-Me/5;t.put(ve,0,"kedi.teker",j?Math.floor(q):q,Ce,re,n),ye(Ce,re,-Me/3.85,(j?Math.floor(q):q)*Ut/2);return}if(ve.type==="frog"){n.cap=!0,n.coat=ge(ve.seed),n.tail=he>6?0:I,t.put(ve,0,he>6?"kedi.jump":"kedi",V,Ce,re,n);return}n.coat=ge(ve.seed),t.put(ve,0,"kedi",V,Ce,re,n),ve.n>1&&e.things.put("minder",Ce+2.6,re+10.7,0,0,ve.seed,0,1,1.2,1);for(let q=1;q<ve.n;q++)n.coat=ge(ve.seed+q),t.put(ve,q,"kedi.sit",ue.t+ve.seed/7+q*.4,Ce+(q%2?1:0),re+q*16-2,n),q>1&&e.things.put("minder",Ce+(q%2?-1:0),re+q*16-3,0,0,ve.seed+q,0,.78,.3,.78)},me=!1,ge=ue=>me?3:ue%4,Ee=(ue,oe,ve,Ce,Me)=>{let Ne=e.zipir,G=Ce.t,Y=G*13,he=Ce.dir,j=ve-5,X=-ve+4;s.snap=!1;let V,D=Y,w=0,re=0;if(Ce.joke===1&&Ce.y<24)if(G<.1){let I=G/.1;V="tumble",w=he*9*I,re=oe+(-qu-oe)*I*I}else if(G<.3)V="hang",D=1+(Math.floor(Y)&1),w=he*9,re=-qu-1.5*Math.sin((G-.1)/.2*Ut);else{let I=G-.3;w=he*9,re=-qu-I*I*380,V=I*I*380<X-26?"tumble":"net"}else if(Ce.joke===0)if(G<.17)V="air",w=he*G*60,re=oe+7*Math.sin(G/.17*Ut);else if(G<.32)V="wave",D=Math.floor(Y)>>1,w=he*10,re=oe;else{let I=G-.32;w=he*10,re=oe-I*I*1500,V=re>ve?"down":"net",D=Math.floor(Y)>>1}else{let I=Math.sqrt((X+Math.max(0,Ce.y))/420);w=he*Math.min(G*40,22),re=G<I?oe-G*G*420:ve-4+Math.max(0,(G-I)*230-(G-I)*(G-I)*520),V=re<ve?"net":"tumble"}if(re<=ve+2&&h<0&&(h=G,u=ue+w),re<=ve+.5){u!==ue+w&&Ce.joke===2&&(u=ue+w);let I=G-h;d=5+(e.calm?.35:1)*9*Math.exp(-I*5)*Math.cos(I*15),re=Math.max(j,re)-(d-5)*.9}else d*=Math.exp(-Me*7);return s.dx=s.dy=0,s.snap=!1,s.x=ue+w,s.y=re,V==="net"&&h>=0&&G-h>(Ce.joke===2?1.3:.8)&&(V="sulk",D=G*1.5,s.y=ve-e1-d*.9+1.5),Ne.pose("zipir."+V,D,s),w},we=(ue,oe)=>{let ve=e.things.many;ve.purse.castShadow=ve.balloon.castShadow=ue,ve.rose.castShadow=ve.slipper.castShadow=ve.taht.castShadow=oe};return{lamp:ue=>ue.sky-ue.ground,*warm(){yield*g(),t=yield*$p(e)},enter(ue,oe){me=oe.town===4,e.hall.set({soft:2.4}),h=-9,d=0,l=1e9},draw(ue,oe,ve){let Ce=window.Acts.rope,{things:Me,fx:Ne,hall:G,M:Y}=e,he=ue.dead,j=ue.h,X=ue.t,V=oe.x,D=Y.floor,w=-(oe.net-oe.ground),re=ue.done&&ue.x>=ue.done.x;t.begin(),c=0,s.bend=0,we(!1,Y.upright),he||(h=-9);let I=ue.x;for(let $ of ue.things){if($.gone||$.got)continue;let N=Ce.where($,he?ue.x:V),K=he?V+Math.floor(N)-Math.floor(ue.x):N;if(K>Y.right+34){if($.at-V>Y.W*2)break;continue}if(K<Y.left-34)continue;if($.type==="bag"){W($,K,X);continue}if($.type==="lamp"){te($,K,Qp,oe.t,!0),s.bend=Math.max(s.bend,ka((26-Math.abs(K-V))/5,0,1)*ka((j.y+28-Qp)/5,0,1));continue}if(he&&$.type==="frog"){I=ue.x;for(let Re=0;Re<90&&I<ue.x+ue.speed*he.t&&Ce.lift(ue,$,I)>1.5;Re++)I++;let Ie=Ce.where($,I),H=Ce.lift(ue,$,I),Le=V+Math.floor(Ie)-Math.floor(ue.x);H<6&&c<46&&(i[c++]=Le,i[c++]=A(H)*1.65),ke(ue,Ce,$,Le,Ie,H,he);continue}let fe=Ce.lift(ue,$,V);fe<6&&c<46&&(i[c++]=K,i[c++]=A(fe)*($.type==="bike"?1.75:1.65)),Ue(ue,Ce,$,K,N,he?ue.x:V,he,ve)}let q=Math.max(Y.left-10,-34),Q=Math.min(Y.right+10,ue.goal+22),_e=!he&&!ue.done&&!j.air?ka((Ce.depth(ue)-.7)/.2,0,1):0,le=Math.floor(q/Qr),J=C(ue,Ce,V,le*Qr)-fc;for(let $=le;$*Qr<Q;$++){let N=C(ue,Ce,V,($+1)*Qr)-fc,K=Math.atan2(N-J,Qr),fe=Math.hypot(Qr,N-J)/Qr,Ie=_e*ka(1.5-Math.abs(($+.5)*Qr-V)/18,0,1);Me.tint("halat",p.copy(_).lerp(v,Ie),$*Qr,J,0,0,0,K,fe*1.004,1,1),J=N}_e>0&&Ne.glow(V,-8,3,34,9,0,.28*_e,1,.6,.14);let pe=0;for(let $=0;$<Math.round(ue.goal/Ce.metre/10)&&pe<3;$++){let N=$*10*Ce.metre;if(N<Y.left-16||N>Y.right+16)continue;let K=Math.round(ue.goal/Ce.metre/10)-$-1;if(K<0||K>39)continue;L[pe].geometry.setDrawRange(b[K],b[K+1]-b[K]),Me.put(x[pe],N,C(ue,Ce,V,N)-fc,0,0,0,e.calm?0:.035*Math.sin(oe.t*1.9+$)+ka(j.vy||0,-60,60)*4e-4*Math.max(0,1-Math.abs(N-V)/70)),pe++}-2>Y.left&&Ye(-26,D),ue.goal<Y.right+10&&(Ye(ue.goal+26,D),Ye(ue.goal+62.2,D),e.flag(ue.goal+60,-As,-11));let R=Math.round((Y.left+Y.right)/2/Rs)*Rs,T=-7.5,ie=ue.goal+7.5,xe=f/2*Rs+Cr,se=(R-xe<T||R+xe>ie)&&(Y.left<T+60||Y.right>ie-60);(h>=0||a||l>1e8||(se?R!==l:o))&&(E(u-R,h>=0?d:0,se?T-R:-1e9,se?ie-R:1e9),a=h>=0,l=R,o=se),Me.put("ag",R,w,0);for(let $=Math.floor((Y.left-12)/56);$*56<Y.right+12;$++)$*56>T+9&&$*56<ie-9&&De($*56,w,D);T>Y.left-12&&De(T,w,D),ie<Y.right+12&&De(ie,w,D);let U=he?Math.round(j.y):j.y;if(s.z=0,s.way=0,s.yaw=void 0,s.dx=s.dy=0,s.hide=!1,s.x=V,s.y=U,s.snap=!!he&&!he.t,he&&he.t)Ee(V,U,w,he,ve);else if(he)e.zipir.pose(he.pose.name,he.pose.frame,s);else if(ue.done&&!j.air)if(!re)s.y=Ce.line(ue,0,V)+.7*ka((ue.goal+6-V)/20,0,1),e.zipir.pose("zipir.ip",ue.x/5,s);else{let $=ue.done.t,N=$<1.2?-1:($-1.2)*.42%1,K=ka(($-.9)*3,0,1);s.y=0,s.way=-1.25*dc(K),s.yaw=.82-.7*K,N>.1&&N<.42?e.zipir.pose("zipir.bow",N<.16||N>.36?1:0,s):e.zipir.pose(N>.5?"zipir.wave":"zipir.cheer",N>.5?$*5:oe.t*6,s)}else{let $=Ce.pose(ue);s.hide=oe.blink,e.zipir.pose($.name,$.frame,s)}t.end()},leave(){t.sleep(),we(!0,!0)},strip(){t.strip()},hush(){t.begin(),t.end()},event(ue,oe){return ue==="jump"||ue==="land"?(e.calm||e.fx.burst("dust",ue==="jump"?3:4,oe.x,-1,1,9,34,30,ox),!0):(ue==="finish"&&e.fx.throw("paper",50,oe.x+30,74,150,-16,0),!1)},figure(ue,oe,ve){if(ve=ve||{},ue==="lamba")return te({seed:oe},0,0,0,!1),!0;if(!ue.startsWith("kedi"))return!1;let Ce=Math.max(0,["sarman","gri","alaca","beyaz"].indexOf(ve.fur));t.begin(),t1.n=ue,n.coat=Ce,n.snap=!0,n.cap=!!ve.cap||ue==="kedi.kasket"||ue==="kedi.jump"&&!ve.fur,n.scarf=ue==="kedi.teker",n.oh=!!ve.oh,n.tail=ve.tail===4?1:0,n.down=n.light=0;let Me=t.put(t1,0,ue,oe,0,0,n);return ue==="kedi.teker"&&ye(0,0,oe*Ut/2*1.5,oe*Ut/2),t.end(),Me}};function ke(ue,oe,ve,Ce,Me,Ne,G){n.snap=!G.t,n.coat=ge(ve.seed),n.cap=!0,n.scarf=!1,n.oh=G.hit===ve.at,n.tail=0,n.down=0,n.light=0;let Y=oe.line(ue,Ce-e.M.x,Me);t.put(ve,0,Ne>6?"kedi.jump":"kedi",-Me/(ve.k>.4?3:2.2)+ve.seed,Ce,G.t?Y+Ne-A(Ne):Math.round(Y+Ne)-(Ne<4?2:0),n)}function De(ue,oe,ve){for(let Ce of ae)e.things.put("direk",ue,oe,Ce*(Cr+.4));e.hall.spot(ue,Cr,5,4,.4,ve)}function Ye(ue,oe){e.things.put("taht",ue,0,0),e.things.put("iskele",ue,oe,0,0,0,0,1,-oe-2.4,1),e.hall.spot(ue,0,26,24,.5,oe)}},t1={n:""},ox=[.95,.95,1.05];var{lerp:Zr,clamp:kt}=Fi,Nr=Math.PI,lx=.065,qt=(...e)=>new ne(...e),Ns=e=>e*e*(3-2*e),pc=[[0,8,0,0],[0,8,0,0],[0,8,0,0],[0,8,1,0]],l1={run:[{l:[[4,5,9,-6],[6,5,12,-5],[5,6,0,-7],[8.4,3.2,.9,-9.4]],dy:-3,hip:1,r:.4,f:0,in:-.5,n:[0,0],tail:[[-5,0],[-9,2],[-11,7]],wind:1},{l:[[4,7,9,-2],[2,8,5,0],[8,3,7.9,-9.8],[8,2,8,-12.4]],dy:-1,hip:1.2,r:.5,f:-.6,n:[-1,0],tail:[[-4,2],[-8,6],[-10,11]],wind:.6},{l:[[0,9,2,0],[-1,9,-2,0],[9,3,13,-8.6],[8,3,11,-6.8]],dy:0,hip:.9,r:.2,f:-.5,n:[0,1],tail:[[-5,2],[-8,7],[-11,11]],wind:1},{l:[[-5,6,-6.6,-3.6],[-5,7,-8,0],[8,6,13,-1],[7,5,12,-5]],dy:0,r:0,f:0,n:[1,2],tail:[[-5,-1],[-9,1],[-12,0]],wind:2},{l:[[-5,4,-6,-10.2],[-5,5,-7.6,-7.2],[2,9,3,0],[5,8,8,0]],dy:1,r:-.6,f:.3,n:[2,3],tail:[[-5,-3],[-9,-3],[-12,1]],wind:2},{l:[[-3,5,-5,-10.4],[-1,5,-3.4,-9.4],[-3.4,8,-7,-2],[-1.5,8.6,-3,0]],in:1.7,dy:0,r:-.4,f:.3,n:[1,1],tail:[[-5,-2],[-9,-1],[-12,4]],wind:2}],jump:[{l:[[-1,6,-4,0],[1,6,-2,0],[8,1,5.4,-17.4],[8,0,7,-18.4]],dy:-1,hip:1,r:3,f:-3,n:[-3,-6],tail:[[-5,2],[-8,6],[-11,8]],wind:0,eyes:"wide",nod:.12},{l:[[-4,4,-7,-7],[-3,4,-8,-9],[9,0,5.2,-17.4],[9,-1,6.6,-18.6]],dy:-1,r:2,f:-2,n:[-1,-4],tail:[[-5,0],[-9,1],[-12,4]],wind:1,eyes:"wide",nod:.06},{l:[[3,3,-3,-14],[4,3,-2,-15],[9,1,5,-14],[9,0,7,-15]],dy:-1,hip:.9,r:0,f:0,n:[1,0],tail:[[-5,-2],[-9,-1],[-12,2]],wind:2,eyes:"wide"},{l:[[0,2,-6,-15],[1,2,-5,-16],[9,3,13,-10],[8,3,12,-12]],dy:-1,r:-2,f:2,n:[2,3],tail:[[-4,-4],[-8,-7],[-12,-7]],wind:3,eyes:"wide",nod:-.05},{l:[[-2,1,-7,-16],[-1,1,-7,-17],[7,5.6,8.6,-2.8],[7.2,5,8,-5.8]],dy:0,r:-3,f:2,n:[2,4],tail:[[-4,-5],[-8,-9],[-12,-11]],wind:3,eyes:"wide",nod:-.08}],land:[{l:[[0,.4,-6,-15.4],[1,.4,-5,-16.4],[2,8,3,0],[4,8,7,0]],dy:1,r:-2,f:1,n:[2,4],tail:[[-4,-4],[-8,-7],[-12,-7]],wind:3,eyes:"shut",nod:-.08},{l:[[4,2,0,-13],[5,2,2,-14],[-3.4,8,-7,-2],[-1.5,8.6,-3,0]],in:1.7,dy:0,r:-1,f:1,n:[1,2],tail:[[-5,-3],[-9,-3],[-12,1]],wind:2}],stand:[{l:pc,n:[0,0],tail:[[-3,4],[-4,9],[-3,15]]},{l:pc,n:[0,1],tail:[[-4,4],[-6,9],[-7,14]]}],brake:[{l:[[6,7,12,0],[7,7,15,0],[6,7,12,0],[7,7,15,0]],dy:2,n:[-4,-2],tail:[[-4,-4],[-5,-9],[-2,-13]],wind:-1,jaw:.5,eyes:"wide",nod:.1}],look:[{l:pc,n:[-1,0],tail:[[-3,4],[-4,9],[-3,15]],yaw:2.25,ear:.4},{l:pc,n:[-1,1],tail:[[-4,3],[-7,7],[-9,12]],yaw:2.4,ear:-.3,nod:-.06}],bow:[{l:[[-1,8,-2,0],[-1,8,-2,0],[8,4,15,0],[2,9,-5,-1]],dy:1.5,r:-1,f:6.5,n:[3,9.5],tail:[[-4,0],[-7,4],[-8,10]],eyes:"shut",nod:-.45,yaw:.5}]},Ao="#b9712f";var Yu="#f7e8c8",mc="#eecfa6",Zu=["#f3dfb0","#e6c98c","#fbeecb","#d8b673","#fff6dd","#efd59b"],Ju=[-13,19.5],Nn=[10,19.5],c1=[-2,18],Ku=[-2.5,26.2],Ro=[9,21],No=[19.5,35],gc=1,xi=[.4,2.7],bi=[-.4,2.1],Ji=[["hN",-13,4.4,0],["hF",-13,-4.4,3],["fN",10,4.2,0],["fF",10,-4.2,3]],$u=17.5,Cs=8.5,Qu=[-20.5,23],a1={klasik:["#c4142c","#ffc24a","star","#d8162c","#b3122a"],kaptan:["#1d3f94","#ffc24a","line","#f6f0e2","#1d3f94"],asci:["#fff4e2","#d3182a","check","#fffaf0","#d3182a"],kovboy:["#8a5226","#e0b060","zig","#c4452a","#7a3f1c"],tavuk:["#ffd24a","#fff8ea","dot","#ffd22e","#e0761a"],sihirbaz:["#2450b8","#ffd24a","star","#8c2a78","#5a2f9a"],astronot:["#d9d6e2","#f0701e","line","#f0701e","#8a8794"],yildiz:["#8c2f8a","#ffd24a","dot","#e86ab0","#8c2f8a"]},Cn=66,h1=20,Ki=48,Co=56,u1=57,d1=58,i1=60,n1=61,s1=new Map,cx={open:-.55,shut:1,wide:-1.1},o1=(e,t)=>{let r=l1[e];if(!r)return null;let a=(t%r.length+r.length)%r.length,i=e+a,n=s1.get(i);if(n)return n;let s=r[a],o=new Float32Array(Cn),c=-(s.dy||0),l=-(s.r||0),h=-(s.f||0),d=s.n||[0,0],u=b=>l+(h-l)*(b+13)/23,p=Math.atan2(h-l,23);o[0]=Ju[0],o[1]=Ju[1]+c+l+(s.hip||0),o[2]=p*.8,o[3]=Nn[0]-(s.in||0),o[4]=Nn[1]+c+h,o[5]=p*.8;let v=u(-2.5),_=11+c+v*.6,g=Ku[1]+kt(c,-.2,3)*.3+(e==="bow"?c+v:0),m=g-2.7;o[6]=c1[0],o[7]=(_+m)/2,o[8]=p,o[9]=(m-_)/14,o[10]=g,o[11]=No[0]+d[0],o[12]=No[1]+c-d[1],o[13]=s.nod||0,o[14]=s.jaw||0,o[15]=cx[s.eyes||"open"],o[16]=s.eyes==="wide"?1.1:1,s.l.forEach((b,x)=>{let L=Ji[x][1]+Ji[x][3],S=u(Ji[x][1]),f=h1+x*7,M=L+b[0],E=16.5+c-b[1]+S,A=kt(-b[3]/6,0,1),C=L+b[2]+xi[0],z=-b[3]+xi[1]-(b[2]<b[0]&&b[3]<-13&&x>1?1:0),F=A*kt(Math.atan2(C-M,E-z),-2,.9)*.85,O=Math.sin(F),B=Math.cos(F),W=C+bi[0]*B-bi[1]*O-M,k=z+bi[0]*O+bi[1]*B-E,Z=Math.hypot(W,k),te=Math.hypot(C-M,z-E),ae=Math.max(0,3.6-Z)/te*Ns(kt(-b[3]/9,0,1));o[f]=L-Ji[x][3]*.6-(x>1&&s.in||0);let ye=x>1?kt((-b[3]-5)/6,0,1):0;o[f+1]=$u+c+S+1.3*ye,o[f+2]=M,o[f+3]=E+.7*ye,o[f+4]=C+(C-M)*ae,o[f+5]=z+(z-E)*ae,o[f+6]=F});let y=s.tail;o[Ki]=Qu[0],o[Ki+1]=Qu[1]+c+l;for(let b=0;b<3;b++)o[Ki+2+b*2]=y[b][0],o[Ki+3+b*2]=-y[b][1];return o[Co]=s.wind||0,o[u1]=s.yaw===void 0?.3:s.yaw,o[d1]=s.ear||0,n={id:i,v:o},s1.set(i,n),n};function*f1(e){let t=e.T,r=e.mats,a=qt(),i=new nr;i.visible=!1;let n={hips:[...Ju,0],belly:[...c1,0],chest:[...Nn,0],seat:[...Ku,0],neck:[...Ro,0,0,No[0]-.5,No[1]-.5,0],head:[...No,0],jaw:[22.6,31.4,0,"head"],plume:[18.6,41.2,0,"head"]};for(let ee of[1,-1]){let ce=ee>0?"N":"F";n["eye"+ce]=[22.7,35.9,2.75*ee,"head"],n["lid"+ce]=[22.7,35.9,2.75*ee,"head"],n["ear"+ce]=[19.2,39.6,2.6*ee,"head"]}for(let[ee,ce,be]of Ji)n[ee+"u"]=[ce,$u,be,0,ce,Cs,be],n[ee+"l"]=[ce,Cs,be,0,ce,xi[1]+bi[1],be],n[ee+"p"]=[ce+xi[0],xi[1],be];n.dock=[...Qu,0];let s=new ca(n),o=ee=>s.n(ee);i.add(s.group);let c=(ee,ce,be,Oe,Fe,qe,Je,pt)=>Object.assign({e:[ee,ce,be,Oe,Fe,qe],b:o(Je),col:Ao,k:4,fur:.5},pt),l=(ee,ce,be,Oe,Fe,qe)=>Object.assign({c:[...ee,ce,...be,Oe],b:o(Fe),col:Ao,k:3,fur:.5},qe),h=[c(-13.2,19.8,0,8.6,8.9,7.4,"hips"),c(-17.2,19.6,0,4.9,6.4,6,"hips"),c(-2,18,0,13.6,7,7.3,"belly",{k:5}),c(10,19.3,0,8.2,8.4,7,"chest",{k:5}),c(13.2,18,0,5,6.2,5.6,"chest"),c(4.6,22.6,0,5,4,3.6,"chest"),l([8.6,20.6,0],6.9,[18.6,34,0],4.5,"neck",{k:4})];Ji.forEach(([ee,ce,be],Oe)=>{let Fe=Oe<2;h.push(Fe?c(ce+.4,17,be,6.2,7.6,3.7,"hips",{k:3}):c(ce-.4,17,be,5,6.8,3.2,"chest",{k:3}),l([ce,$u,be],Fe?4.5:4,[ce,Cs,be],2.75,ee+"u"),l([ce,Cs,be],2.75,[ce,4.9,be],2,ee+"l",{k:2}),Fe?c(ce-1.5,Cs+.6,be,1.7,2.2,1.7,ee+"u",{k:2}):c(ce+.8,Cs,be,2.1,2.3,2.3,ee+"u",{k:1.5}),c(ce,5.3,be,2.35,2.2,2.35,ee+"l",{col:Yu,k:1,fur:.7}),c(ce+.2,4.1,be,2.75,1.5,2.75,ee+"p",{col:Yu,k:1,fur:1}))});let d=(ee,ce,be)=>Math.sin(ee*1.1+2*Math.sin(ce*.55))*Math.sin(ce*1.2+1.7*Math.sin(be*.6+ee*.3))*Math.sin(be*.9+ee*.4),u=Sn("#e2ae6c"),p=Sn("#7d4319"),v=wt(h,{cell:1.5,soft:3.4,blend:.9,ao:6,paint:(ee,ce,be,Oe,Fe,qe)=>{if(!(ce<9.5)){let pt=kt(-Oe[1]*1.4-.15,0,1)*.7,Rt=kt(Oe[1]*1.5-.5,0,1)*.45,Pt=kt((d(ee,ce,be)-.12)*5,0,1)*kt(1-Math.hypot(ee+14,ce-21)/9,0,.55);for(let Mt=0;Mt<3;Mt++)Fe[Mt]=Zr(Fe[Mt],u[Mt],pt),Fe[Mt]=Zr(Fe[Mt],p[Mt],Rt*.6),Fe[Mt]=Zr(Fe[Mt],u[Mt],Pt)}return qe}});yield;let _=o("head"),g=(ee,ce,be,Oe,Fe,qe,Je)=>c(ee,ce,be,Oe,Fe,qe,"head",Object.assign({fur:.35,k:2.2},Je)),m=[g(20.4,36.6,0,4.7,4.7,4),{c:[21.6,35.4,0,3.7,26.6,30.4,0,2.9],b:_,col:Ao,k:2.4,fur:.35},g(27.3,29.9,0,3.3,3.5,3.25,{col:mc,fur:.25,k:1.6}),g(26,28.6,0,3,2,2.8,{col:mc,fur:.25})];for(let ee of[1,-1])m.push(g(20.2,33.6,1.7*ee,4,4.4,2.6),g(29,30.9,1.75*ee,1.35,1.3,1.1,{col:mc,fur:.2,k:.9}),g(22.6,38,2.5*ee,2.2,1.1,1.5,{k:1.2}),Object.assign(g(23.3,35.9,3.6*ee,2,1.9,1.7),{cut:!0,k:.8}));let y=wt(m,{cell:1.05,soft:1,blend:.6,ao:2.6,paint:(ee,ce,be,Oe,Fe,qe)=>{let Je=(ee-21)*.69-(ce-38)*.72,pt=Oe[0]*.72+Oe[1]*.69;if(pt>.35&&Je>-1&&Je<9&&Math.abs(be)<1.5-Math.abs(Je-2.5)*.09){let Rt=Sn(Yu),Pt=kt((pt-.35)*5,0,1);for(let Mt=0;Mt<3;Mt++)Fe[Mt]=Zr(Fe[Mt],Rt[Mt],Pt)}return Math.hypot((ee-29.9)*1.1,ce-31,(Math.abs(be)-2.1)*1.1)<.95&&(Fe[0]*=.22,Fe[1]*=.13,Fe[2]*=.12),qe}});yield;let b=wt([g(25.6,27.7,0,2.7,1.35,2.3,{col:mc,fur:.25,b:o("jaw")}),g(23.2,29.6,0,2.4,1.5,2,{b:o("jaw")})],{cell:1.05,ao:1}),x=[];for(let ee of[1,-1]){let ce=o("ear"+(ee>0?"N":"F"));x.push(wt([{c:[19.2,39.4,2.6*ee,1.5,19.4,41.6,3*ee,1.35],b:ce,col:Ao,k:1,fur:.35},{c:[19.4,41.6,3*ee,1.35,20,44.6,3*ee,.35],b:ce,col:Ao,k:1,fur:.35},{e:[20.2,41.4,3.6*ee,.75,2,.8],b:ce,col:"#e8a88a",k:.3,fur:.3}],{cell:.95,ao:1}))}yield;let L=wt([l([-19,23,0],2.4,[-22.6,22.6,0],1.9,"dock",{fur:.4})],{cell:1.3,ao:1}),S=wt([l([18.2,41.6,0],1.35,[17.8,44.6,0],1.8,"plume",{col:"#ffffff",fur:1.1,k:1}),l([17.9,44.6,0],1.7,[16.1,48,0],2.1,"plume",{col:"#ffffff",fur:1.3,k:1}),c(15.4,48.4,0,1.9,1.5,1.7,"plume",{col:"#ffffff",fur:1.4,k:1}),l([18.4,42,.8],.9,[17.8,46,2],1.3,"plume",{col:"#ffffff",fur:1.2,k:.8}),l([18.4,42,-.8],.9,[17.8,46,-2],1.3,"plume",{col:"#ffffff",fur:1.2,k:.8})],{cell:1,ao:1.4});yield;let f=(ee,ce,be,Oe,Fe,qe)=>{let Je=Math.cos(ce),pt=Math.sin(ce),Rt=qe||4;for(let Pt=0;Pt<26;Pt++){let Mt=Oe(ee,be+Je*Rt,pt*Rt);if(Mt>Fe)break;Rt+=Math.max(.12,Fe+.05-Mt)*.8}return Rt},M=[-10.6,4.8,1.62],E=(ee,ce)=>{let be=Zr(M[0],M[1],ee),Oe=Zr(-M[2],M[2],ce),Fe=f(be,Oe,17.6,v.field,.55)+Math.sin(ee*21)*.22*Math.pow(Math.abs(ce-.5)*2,3);return[be,17.6+Math.cos(Oe)*Fe,Math.sin(Oe)*Fe]},A=26,C=44,z=Jt(A,C,E,{fur:.12,share:(ee,ce,be)=>{let Oe=kt((ce-19.5)/3.5,0,1)*Ns(kt((ee+9.6)/3.6,0,1)),Fe=v.share(ee,ce,be).slice(0,3),qe=0;for(let Je of Fe)qe+=Je[1];return[...Fe.map(Je=>[Je[0],Je[1]/qe*(1-Oe)]),[o("seat"),Oe]]},flip:!0,col:"#fff",shade:(ee,ce)=>1-.28*Math.pow(Math.abs(ce-.5)*2,4)});yield;let F={b:o("seat"),col:"#7a3a18",fur:0},O=wt([c(-2.7,24.5,0,7.6,1.95,5.6,"seat",{...F,k:1.6}),{c:[-9.4,26.2,-3.2,1.75,-9.4,26.2,3.2,1.75],...F,k:2.4},{c:[4.4,26.3,-2.8,1.6,4.4,26.3,2.8,1.6],...F,k:2}],{cell:1.05,ao:2.5,rough:.42,paint:(ee,ce,be,Oe,Fe)=>{let qe=.92+.16*Math.sin(ee*1.9)*Math.sin(be*2.1);return Fe[0]*=qe,Fe[1]*=qe,Fe[2]*=qe,0}});for(let ee=0;ee<O.pos.length/3;ee++){let ce=O.pos[ee*3],be=1-Ns(kt((ce+9)/3.4,0,1));if(be>0){let Oe=v.share(ce-2,26.5,O.pos[ee*3+2]).filter(qe=>qe[0]!==o("belly")).slice(0,3),Fe=0;for(let qe of Oe)Fe+=qe[1];for(let qe=0;qe<Oe.length;qe++)O.si[ee*4+qe]=Oe[qe][0],O.sw[ee*4+qe]=Oe[qe][1]/Fe*be;O.si[ee*4+3]=o("seat"),O.sw[ee*4+3]=1-be}}yield;let B=[],W=(ee,ce,be)=>B.push(Te(ee,Object.assign({b:o(ce)},be))),k=(ee,ce)=>{for(let be=0;be<ee.pos.length/3;be++)for(let Oe=0;Oe<4;Oe++)ee.si[be*4+Oe]=ce[Oe][0],ee.sw[be*4+Oe]=ce[Oe][1];return ee},Z={col:"#ffbf45",rough:.28,metal:1};for(let[ee,ce,be]of Ji)W(new At([[.02,0],[2.9,.05],[2.75,1.3],[2.3,2.7],[.02,2.8]].map(Oe=>new tt(...Oe)),18),ee+"p",{at:[ce+xi[0]+.1,gc,be],size:[1.06,1,.98],col:"#4b2c22",rough:.3,paint:(Oe,Fe,qe)=>{let Je=.85+.2*Math.sin(Oe[1]*9);qe[0]*=Je,qe[1]*=Je,qe[2]*=Je}}),W(new st(2.7,.3,5,18),ee+"p",{at:[ce+xi[0]+.1,gc+.3,be],turn:[Nr/2,0,0],size:[1.06,1,1],...Z});for(let ee of[1,-1]){let ce=ee>0?"N":"F",be=[22.7,35.9,2.75*ee],Oe=[0,.3,.62,.63,.8,1.02,1.03,1.2,1.6,2.1,2.7,Nr];W(new At(Oe.map(Fe=>new tt(Math.max(.001,Math.sin(Fe)*2.05),Math.cos(Fe)*2.05)).reverse(),18),"eye"+ce,{at:be,turn:[0,0,-Nr/2],col:"#fff3dc",rough:-.06,rep:.001,paint:(Fe,qe,Je)=>{let pt=Math.acos(kt(Fe[1]/2.05,-1,1));if(pt<.625)Je[0]=Je[1]=Je[2]=.006;else if(pt<1.025){let Rt=(pt-.62)/.4;Je[0]=.32-.2*Rt,Je[1]=.11-.07*Rt,Je[2]=.03}else pt<1.21&&(Je[0]=.03,Je[1]=.012,Je[2]=.008)}}),W(new Ve(.46,8,6),"eye"+ce,{at:[22.7+1.62,35.9+.95,2.75*ee+.5],col:"#ffffff",rough:-.3,glow:1.2}),W(new Ve(.22,6,4),"eye"+ce,{at:[22.7+1.85,35.9-.65,2.75*ee-.5],col:"#ffffff",rough:-.3,glow:.7}),W(new Ve(2.32,14,6,0,Nr*2,0,Nr*.5),"lid"+ce,{at:be,col:"#a35f26",rough:1,glow:.12}),W(new st(2.28,.26,5,16),"lid"+ce,{at:be,turn:[Nr/2,0,0],col:"#3a1b10",rough:.9});for(let Fe of[-.75,-.25,.25])W(new Ge(.03,.17,1.5,4),"lid"+ce,{at:[22.7+Math.cos(Fe)*2.8,36.2,2.75*ee+Math.sin(Fe)*2.8*ee],turn:[0,-Fe*ee,-Nr/2+.5],col:"#2a130c",rough:.9})}yield,((ee,ce,be,Oe,Fe)=>B.push(Te(new Mr(new sr(ee.map(qe=>qt(...qe))),16,ce,6),Object.assign({col:be,b:o(Oe),rough:.55},Fe))))([[24.6,28.9,2.75],[26.8,28.35,2.75],[28.9,28.5,1.9],[30,28.7,0],[28.9,28.5,-1.9],[26.8,28.35,-2.75],[24.6,28.9,-2.75]],.2,"#6a3422","head"),W(new Ve(1,14,8),"head",{at:[26,28.5,0],size:[3,1,2.2],col:"#6d1019",rough:.5}),W(new Ve(1,12,7),"jaw",{at:[26,28.3,0],size:[2.4,.6,1.6],col:"#f0677a",rough:.35});let ae=[],ye=(ee,ce,be,Oe,Fe,qe,Je,pt,Rt)=>Jt(26,2,(Pt,Mt)=>{let Yt=Zr(qe,Je,Pt),Tr=Math.cos(Yt),Ca=Math.sin(Yt),sn=(Mt-.5)*Oe,ga=1.4,ea=Na=>[ee[0]+ce[0]*Tr*Na+be[0]*sn,ee[1]+ce[1]*Tr*Na+be[1]*sn,Ca*Na];for(let Na=0;Na<26;Na++){let Pn=ea(ga),Ei=Fe(...Pn);if(Ei>Rt)break;ga+=Math.max(.08,Rt+.05-Ei)*.8}return ea(ga)},{b:o(pt),col:"#ffffff",rough:.45,flip:!1,fur:0}),Ue=[.72,-.69],me=[.69,.72];ae.push(ye([24.3,32.6],me,Ue,1.1,y.field,0,Nr*2,"head",.42),ye([21.8,35.2],[.5,.86],[.86,-.5],1,y.field,-1.25,1.25,"head",.5),ye([20.6,35.4],[-.45,.9],[.9,.45],1,y.field,-Nr,Nr,"head",.45)),yield;for(let ee of[1,-1])W(new st(1.05,.28,6,16),"head",{at:[24.7,29.9,3.35*ee],turn:[0,.15*ee,0],...Z}),W(new Ve(.75,10,8),"head",{at:[21.3,37.7,4.15*ee],size:[1,1,.5],...Z});W(new Ge(1.3,.9,1.6,14),"head",{at:[18.6,41.3,0],turn:[0,0,.15],...Z}),W(new Ve(1.05,12,8),"plume",{at:[18.55,42.2,0],...Z}),((ee,ce,be)=>B.push(Te(new Mr(new sr(ee.map(Oe=>qt(...Oe)),!0),44,ce,5),Object.assign({b:o("seat"),...Z},be))))([[-10.6,25.4,4.2],[-6,23.9,5.9],[-1,23.7,6.1],[3.8,24.2,4.3],[5.6,24.8,1.8],[5.6,24.8,-1.8],[3.8,24.2,-4.3],[-1,23.7,-6.1],[-6,23.9,-5.9],[-10.6,25.4,-4.2],[-11.3,26,0]],.36);for(let ee of[-3.2,0,3.2])B.push(k(Te(new Ve(.62,8,6),{at:[-11,26.8,ee],...Z}),v.share(-13,26.5,ee)));for(let ee of[1,-1])W(new st(.95,.26,6,14),"seat",{at:[2.6,23,6.3*ee],...Z});for(let ee of[1,-1]){let ce=ee>0?.835:.165,be=E(.5,ce),Oe=qt(...E(.7,ce)).sub(qt(...E(.3,ce))).normalize(),Fe=qt(...E(.5,ce-.06*ee)).sub(qt(...E(.5,ce+.06*ee))).normalize(),qe=qt().crossVectors(Oe,Fe).multiplyScalar(ee),Je=[],pt=(Pt,Mt,Yt)=>{let Tr=qt(...be).addScaledVector(Oe,Pt).addScaledVector(Fe,Mt).addScaledVector(qe,Yt);Je.push(Tr.x,Tr.y,Tr.z)};for(let Pt=0;Pt<10;Pt++){let Mt=[Pt,Pt+1].map(Yt=>{let Tr=Nr/2-Yt*Nr/5*ee,Ca=Yt%2?1.45:3.3;return[Math.cos(Tr)*Ca,Math.sin(Tr)*Ca]});pt(0,0,.95),ee>0?(pt(...Mt[1],.15),pt(...Mt[0],.15)):(pt(...Mt[1],.15),pt(...Mt[0],.15))}let Rt=new Kt;Rt.setAttribute("position",new Nt(Je,3)),Rt.computeVertexNormals(),B.push(k(Te(Rt,{col:"#ffc24a",rough:.36,metal:.75,glow:.22}),v.share(...be)))}for(let ee of[.004,.996])for(let ce=0;ce<13;ce++){let be=E((ce+.5)/13,ee),Oe=ee<.5?-1:1;B.push(k(Te(new Ge(.28,.62,1.7,6),{at:[be[0],be[1]-.75,be[2]+.12*Oe],col:"#ffbf45",rough:.55,metal:.5}),v.share(...be)),k(Te(new Ve(.5,6,4),{at:[be[0],be[1]+.1,be[2]+.15*Oe],...Z}),v.share(...be)))}yield;let Ee=(ee,ce,be,Oe)=>{let Fe=Oe||2;for(let qe=0;qe<40&&v.field(ee,ce,Fe)<be;qe++)Fe+=.3;return Fe};for(let ee of[1,-1]){let ce=Fe=>{let qe=Ns(kt(Fe*1.15-.05,0,1));return[[o("head"),1-qe],[o("chest"),qe],[0,0],[0,0]]},be=Te(new Mr(new sr([[24.4,29.2,3.6],[19.5,26.8,Math.max(4.6,Ee(19.5,26.8,.8))],[14,24.8,Ee(14,24.8,.9)],[8,23.8,Ee(8,23.8,.8)],[2.8,23,6.5]].map(Fe=>qt(Fe[0],Fe[1],Fe[2]*ee))),24,.32,5),{col:"#ffffff",rough:.5}),Oe=6;for(let Fe=0;Fe<be.pos.length/3;Fe++){let qe=ce(Math.floor(Fe/Oe)/24);for(let Je=0;Je<4;Je++)be.si[Fe*4+Je]=qe[Je][0],be.sw[Fe*4+Je]=qe[Je][1]}ae.push(be)}yield;let we=(ee,ce)=>{let be=Math.cos(ee),Oe=Math.sin(ee),Fe=21.6-5.2*Math.pow(Math.max(0,be),1.5)+ce,qe=5;for(let Je=0;Je<40;Je++){let pt=v.field(5+be*qe,Fe,Oe*qe);if(pt>.5)break;qe+=Math.max(.1,.55-pt)*.8}return[5+be*qe,Fe,Oe*qe]};ae.push(Jt(36,2,(ee,ce)=>we(Zr(-1.75,1.75,ee),(ce-.5)*1.7),{share:v.share,col:"#ffffff",rough:.45,flip:!0,fur:0}));for(let ee=0;ee<9;ee++){if(ee===4)continue;let ce=we(Zr(-1.4,1.4,ee/8),-.6),be=we(Zr(-1.4,1.4,ee/8),0);B.push(k(Te(new Ve(.95,10,8),{at:[ce[0]*1.012,ce[1]-.5,ce[2]*1.04],...Z,paint:(Oe,Fe,qe)=>{Math.abs(Oe[1]+.25)<.16&&(qe[0]*=.3,qe[1]*=.22,qe[2]*=.2)}}),v.share(...be)))}yield;let ke=()=>{let ee=new sr([[0,0,0],[0,.26,.1],[0,.55,.09],[0,.8,-.02],[0,1,.05]].map(pt=>qt(...pt))),ce=new Mr(ee,6,1,5),be=ce.attributes.position,Oe=ce.attributes.normal,Fe=ce.attributes.uv,qe=qt(),Je=qt();for(let pt=0;pt<be.count;pt++){let Rt=Fe.getX(pt);ee.getPointAt(Rt,Je);let Pt=.115*Math.pow(Math.sin(Nr*kt(.2+Rt*.8,0,1)),.6)+.004;qe.fromBufferAttribute(Oe,pt),be.setXYZ(pt,Je.x+qe.x*Pt,Je.y+qe.y*Pt,Je.z+qe.z*Pt),Fe.setXY(pt,Fe.getY(pt),Rt*3.2)}return ce},De=[],Ye=7,ue=()=>(Ye=Ye*16807%2147483647,Ye/2147483647),oe=o("neck"),ve=_,Ce=qt(-.801,.598,0),Me=qt(),Ne=qt();for(let ee=0;ee<19;ee++)for(let ce=0;ce<(ee<2?3:5);ce++){let be=(ee+ce%2*.5+(ue()-.5)*.4)/17,Oe=[-.55,-.05,.3,.62,.95][ce]+(ue()-.5)*.12,Fe=Zr(6.9,4.5,be)+.1;Me.copy(Ce).multiplyScalar(Math.cos(Oe)),Me.z=Math.sin(Oe);let qe=qt(8.6+10*be,20.6+13.4*be,0).addScaledVector(Me,Fe);Ne.set(-.42-ue()*.25,-.85,(Oe>-.2?.55:-.7)+(ue()-.5)*.2);let Je=Ne.dot(Me);Ne.addScaledVector(Me,.2-Je).normalize(),De.push({b:oe,at:qe,hang:Ne.clone(),blow:qt(-1,-.13+.36*be+.38*Math.max(0,be-.78)/.22+(ue()-.5)*.24-Math.max(0,Oe)*.2,Oe*.45+(ue()-.5)*.2).normalize(),l:(6.4+ue()*2+(ce>2?.8:0))*Zr(.55,1.12,Math.min(1,be*1.15))*(1-.14*Ns(kt((be-.5)*4,0,1))),w:1.35+ue()*.45,ph:be*5+ce,col:Zu[Math.floor(ue()*6)]})}for(let ee=0;ee<13;ee++){let ce=(ee-6)/6,be=ue(),Oe=ee%3,Fe=qt(20+Oe*.9,38,ce*2.4),qe=(pt,Rt,Pt)=>y.field(pt,Rt,Pt);for(let pt=0;pt<40&&qe(Fe.x,Fe.y,Fe.z)<.1;pt++)Fe.y+=.15;let Je=.1;Me.set(qe(Fe.x+Je,Fe.y,Fe.z)-qe(Fe.x-Je,Fe.y,Fe.z),qe(Fe.x,Fe.y+Je,Fe.z)-qe(Fe.x,Fe.y-Je,Fe.z),qe(Fe.x,Fe.y,Fe.z+Je)-qe(Fe.x,Fe.y,Fe.z-Je)).normalize(),Ne.set(.9-be*.4,-.5-be*.4,ce*.9+(ue()-.5)*.3),Ne.addScaledVector(Me,-.3-Ne.dot(Me)).normalize(),De.push({b:ve,at:Fe,hang:Ne.clone(),blow:qt(.6,.45,ce*.5).normalize(),l:4.2+ue()*2,w:1.8,ph:ee,stiff:.35,col:Zu[Math.floor(ue()*6)]})}let G=34;for(let ee=0;ee<G;ee++){let ce=ee/G*.6,be=ee*2.39996;De.push({tail:!0,u:ce,a:be,r:1.1+1.2*Math.sin(Math.min(1,ce*2)*Nr/2),l:Math.min(6.6,(.82-ce)*13)+ue()*1.1,w:1.5+ue()*.5,ph:be,col:Zu[Math.floor(ue()*6)]})}let Y=new Ya(ke(),r.wool(t,a),De.length),he=new Ze;Y.instanceMatrix.setUsage(Ar),De.forEach((ee,ce)=>Y.setColorAt(ce,he.set(ee.col))),Y.frustumCulled=!1,Y.receiveShadow=!0,i.add(Y),yield;let j=[v,y,b,...x,L,S,z],X=Wt(j,!0);yield;let V=new la;V.setIndex(us(X,.2));for(let ee in X.attributes)V.setAttribute(ee,X.attributes[ee]);V.instanceCount=4,yield;let D=[...B,O,...ae],w=Wt(D,!0),re=(ee,ce)=>{let be=0;for(let Oe of ee){if(Oe===ce)return be;be+=Oe.pos.length/3}return-1},I={star:()=>!1,line:(ee,ce)=>Math.abs(Math.abs(ce-.5)-.27)<.018,check:(ee,ce)=>(Math.floor(ee*8)+Math.floor(ce*14))%2===0,zig:(ee,ce)=>Math.abs((ce*26+Math.abs(ee*5%1-.5)*3)%8-4)<.8,dot:(ee,ce)=>Math.hypot(ee*4%1-.5,ce*7%1-.5)<.24},q=new zr(X,r.plush(t,a,!1)),Q=new zr(V,r.plush(t,a,!0)),_e=new zr(w,r.toy(t)),le=null,J=new Ze,pe=(ee,ce,be,Oe)=>{let Fe=ee.attributes.color,qe=re(ce,be);for(let Je=0;Je<be.pos.length/3;Je++)J.set(Oe(Je)),Fe.setXYZ(qe+Je,be.col[Je*3]*J.r,be.col[Je*3+1]*J.g,be.col[Je*3+2]*J.b);Fe.needsUpdate=!0},R=ee=>{if(a1[ee]||(ee="klasik"),ee===le)return;le=ee;let ce=a1[ee],be=I[ce[2]];pe(X,j,z,Oe=>{let Fe=Oe%(A+1)/A,qe=Math.floor(Oe/(A+1))/C,Je=Math.min(Fe*15,(1-Fe)*15,qe*28,(1-qe)*28);return Je<1.1||Je>1.9&&Je<2.4||Je>1.2&&be(Fe,qe)?ce[1]:ce[0]}),pe(X,j,S,Oe=>S.pos[Oe*3+1]>47.6?ce[1]:ce[3]);for(let Oe of ae)pe(w,D,Oe,()=>ce[4]);yt.costume=ee},T=new Float32Array(Cn),ie=new Float32Array(Cn),xe=new Float32Array(Cn),se=T,U={id:null,next:null,k:1,last:0,seen:!1,flap:0,flapv:0,py:0,toss:0,tx:[0,0,0],ty:[0,0,0],vx:[0,0,0],vy:[0,0,0]},$=qt(),N=qt(),K=qt(),fe=new dt,Ie={};for(let ee of["neck","head"])Ie[o(ee)]={m:new dt,q:s[ee].quaternion.clone(),bone:s[ee],inv:s.skeleton.boneInverses[o(ee)],lay:s[ee].lay?s[ee].lay.clone().invert():null};let H=qt(-.35,-1,0).normalize(),Le=(ee,ce,be,Oe,Fe,qe)=>{let Je=$.copy(be).normalize();K.crossVectors(Je,qe),K.lengthSq()<1e-4&&K.set(0,0,1),K.normalize(),N.crossVectors(K,Je),fe.makeBasis(K.multiplyScalar(Oe*Fe),Je.multiplyScalar(Oe),N.multiplyScalar(Oe*Fe)),fe.setPosition(ce),Y.setMatrixAt(ee,fe)},Re=qt(),ze=qt(),He=[0,0,0,0],We=[0,0,0,0],Be=[0,0,0,0],lt=(ee,ce)=>{let be=e.time.value,Oe=e.calm,Fe=ee.snap||Oe||e.snap,qe=(ee.y||0)+(ee.dy||0),Je=ce>0&&U.last?kt((qe-U.py)/ce,-260,260):0;U.py=qe,ce>0&&!Fe&&!e.cut?(U.flapv+=((kt(-Je*.0042,-.7,.7)-U.flap)*150-U.flapv*11)*ce,U.flap=kt(U.flap+U.flapv*ce,-.9,.9)):U.flap=U.flapv=0;let pt=U.flap,Rt=(vt,xt)=>{vt.position.set(se[xt],se[xt+1],0),vt.rotation.z=se[xt+2]};Rt(s.hips,0),Rt(s.chest,3),Rt(s.belly,6),s.belly.scale.set(1,se[9],1+(1-se[9])*.3),s.seat.position.set(Ku[0],se[10],0),s.seat.rotation.z=se[8];let Pt=se[u1],Mt=se[11],Yt=se[12],Tr=se[5],Ca=se[3]+(Ro[0]-Nn[0])*Math.cos(Tr)-(Ro[1]-Nn[1])*Math.sin(Tr),sn=se[4]+(Ro[0]-Nn[0])*Math.sin(Tr)+(Ro[1]-Nn[1])*Math.cos(Tr);s.span("neck",Ca,sn,0,Mt-.5,Yt-.5,0,1),s.head.position.set(Mt,Yt,0),s.head.rotation.set(0,-Pt,se[13]+(Fe?0:pt*.05+.012*Math.sin(be*1.7)+.2*Math.sin(U.toss*Nr*2)*U.toss),"YZX"),U.toss=Math.max(0,U.toss-ce*2),s.jaw.rotation.z=-se[14];let ga=se[15];ga<.5&&ga>-.8&&(be*.33+.4)%1<.035&&(ga=1);let ea=se[16];s.eyeN.rotation.y=-.86,s.eyeF.rotation.y=.86,s.lidN.rotation.set(0,-.86,-ga,"YZX"),s.lidF.rotation.set(0,.86,-ga,"YZX"),s.eyeN.scale.setScalar(ea),s.eyeF.scale.setScalar(ea),s.lidN.scale.setScalar(ea),s.lidF.scale.setScalar(ea);let Na=kt(se[Co],-1,3)*.14+se[d1]*.3,Pn=Fe?0:.12*Math.max(0,Math.sin(be*2.3)-.86)*7*Math.sin(be*40)*.3;s.earN.rotation.set(.12,-.5,Na+pt*.3+Pn),s.earF.rotation.set(-.12,.3,Na+pt*.3);let Ei=kt(se[Co],0,3);s.plume.rotation.z=Ei*.13+(Fe?0:kt(pt*.12+.03*Math.sin(be*11)*(1+Ei),-.12,.12));for(let vt=0;vt<4;vt++){let[xt,,ta]=Ji[vt],P=h1+vt*7,de=se[P+6],Pe=Math.cos(de),Ae=Math.sin(de),Se=se[P+4]+bi[0]*Pe-bi[1]*Ae,Xe=se[P+5]+bi[0]*Ae+bi[1]*Pe,Ke=Ns(kt((se[P+5]-6.5)/6,0,1))*Math.sign(ta),$e=ta+Ke*(vt<2?2.4:2.2),it=ta+Ke*(vt<2?4:3.6);s.span(xt+"u",se[P],se[P+1],ta,se[P+2],se[P+3],$e,1),s.chain(xt+"l",xt+"u",se[P+2],se[P+3],$e,Se,Xe,it,1);let gt=s[xt+"p"];gt.position.set(se[P+4],se[P+5],it),gt.rotation.z=de,yt.sx[vt]=se[P+4]+Ae*(xi[1]-gc),yt.sy[vt]=se[P+5]-Pe*(xi[1]-gc)}He[0]=se[Ki],We[0]=se[Ki+1];for(let vt=0;vt<3;vt++){let xt=se[Ki+2+vt*2],ta=se[Ki+3+vt*2]+pt*(5+vt*4);if(Fe||e.cut||!(ce>0)||!U.last)U.tx[vt]=xt,U.ty[vt]=ta,U.vx[vt]=U.vy[vt]=0;else{let P=260-vt*70,de=17-vt*3;U.vx[vt]+=((xt-U.tx[vt])*P-U.vx[vt]*de)*ce,U.vy[vt]+=((ta-U.ty[vt])*P-U.vy[vt]*de)*ce,U.tx[vt]+=U.vx[vt]*ce,U.ty[vt]+=U.vy[vt]*ce}He[vt+1]=He[0]+U.tx[vt],We[vt+1]=We[0]+U.ty[vt],Be[vt+1]=Fe?0:(vt+1)*.9*Math.sin(be*5.1-vt*.9)}s.dock.position.set(He[0],We[0],0),s.dock.rotation.z=Math.atan2(We[1]-We[0],He[1]-He[0])-Nr>-Nr?kt(Math.atan2(We[0]-We[1],He[0]-He[1]),-1.2,1.2):0;for(let vt in Ie){let xt=Ie[vt];xt.bone.updateMatrix(),xt.m.multiplyMatrices(xt.bone.matrix,xt.inv),xt.q.copy(xt.bone.quaternion),xt.lay&&xt.q.multiply(xt.lay)}let on=1-Math.pow(1-kt(se[Co]/3,0,1),2.2);for(let vt=0;vt<De.length;vt++){let xt=De[vt];if(xt.tail){let de=xt.u*3,Pe=Math.min(2,Math.floor(de)),Ae=de-Pe;ze.set(Zr(He[Pe],He[Pe+1],Ae),Zr(We[Pe],We[Pe+1],Ae),Zr(Be[Pe],Be[Pe+1],Ae));let Se=Math.min(2,Math.floor(de+.9));Re.set(He[Se+1]-He[Se],We[Se+1]-We[Se],Be[Se+1]-Be[Se]).normalize();let Xe=Math.cos(xt.a),Ke=Math.sin(xt.a);ze.y+=Xe*xt.r*Math.abs(Re.x)*.9,ze.x+=Xe*xt.r*Math.abs(Re.y)*.9,ze.z+=Ke*xt.r,Re.y+=Xe*.16*Math.abs(Re.x),Re.x+=Xe*.16*Math.abs(Re.y),Re.z+=Ke*.22,Fe||(Re.y+=.07*Math.sin(be*7+xt.ph)),Le(vt,ze,Re,xt.l*(.86+.14*on),xt.w,H);continue}let ta=Ie[xt.b];ze.copy(xt.at).applyMatrix4(ta.m);let P=kt((xt.stiff||1)*(on+(Fe?0:pt*.5+.1*Math.sin(be*8.5-xt.ph)*(.35+on))),-.15,1);Re.copy(xt.hang).lerp(xt.blow,P),xt.stiff&&Re.applyQuaternion(ta.q),Le(vt,ze,Re,xt.l*(1+.32*on*(xt.stiff?0:1)),xt.w*(1-.18*on),H)}Y.instanceMatrix.needsUpdate=!0,a.set(-.12-se[Co]*.1,kt(-Je*.0015,-.25,.3),0)},yt={group:i,rig:s,costume:null,wear:R,sx:[0,0,0,0],sy:[0,0,0,0],toss(ee){U.toss=ee},coat(ee){V.instanceCount=ee},meshes:[q,Q,_e,Y],POSES:l1,seat:()=>se[10],pose(ee,ce,be){let Oe=o1(ee.replace("karamel.",""),Math.floor(ce));if(!Oe)return!1;let Fe=e.dt,qe=be.dx||0,Je=be.dy||0,pt=be.snap||e.snap||e.cut;U.seen=!0;let Rt=!pt&&be.mix>0&&be.near?o1(be.near.replace("karamel.",""),Math.floor(be.nearFrame)):null,Pt=Rt?be.mix:0;for(let Mt=0;Mt<Cn;Mt++)ie[Mt]=Rt?Oe.v[Mt]+(Rt.v[Mt]-Oe.v[Mt])*Pt:Oe.v[Mt];if(ie[i1]=qe,ie[n1]=Je,pt||!U.id||!U.last)U.k=1,T.set(ie);else{if(Oe.id!==U.id&&U.next!==Oe.id){for(let Yt=0;Yt<Cn;Yt++)xe[Yt]=T[Yt]-ie[Yt];U.k=0}U.k=Math.min(1,U.k+Fe/lx);let Mt=1-U.k;for(let Yt=0;Yt<Cn;Yt++)T[Yt]=ie[Yt]+xe[Yt]*Mt}return U.id=Oe.id,U.next=Rt&&be.ahead?Rt.id:null,lt(be,Fe),U.last=1,i.position.set(be.x+T[i1],be.y+T[n1],be.z||0),i.visible=!be.hide,!0},strip(){for(let ee=0;ee<De.length;ee++)De[ee].tail&&(fe.makeScale(1e-4,1e-4,1e-4),Y.setMatrixAt(ee,fe));s.dock.scale.setScalar(.001)},begin(){U.seen=!1,s.dock.scale.setScalar(1)},end(){U.seen||(i.visible=!1,U.last=0,U.id=null)},sleep(){for(let ee of[X,V,w,Y.geometry])ee.dispose();Y.dispose()}};for(let ee of[q,Q,_e])ee.frustumCulled=!1,ee.receiveShadow=!0,ee.castShadow=ee===q,i.add(ee),ee.bind(s.skeleton,ee.matrixWorld);return R("klasik"),s.group.updateMatrixWorld(!0),yt}var{clamp:Ta,lerp:vc}=Fi,_r=Math.PI,e0=.4,t0=25,r0=13,p1=7,a0=6.2,hx=90,_c=e=>e*e*(3-2*e),$i={engel:[4.2,9.2],yuksek:[5,10.6,16.2]},ux={engel:10.8,yuksek:17.8,saman:9.4},m1="#1f5fd0",g1=["#d8162c","#2f6fe0","#ffb829","#8a3fb0"],_1=e=>{let t=null,r=null,a=0,i=0,n=null,s=null,o=()=>e.fx,c=(G,Y,he,j,X)=>e.hall.spot(G,Y,he,j,X,0),l={x:0,y:0,dx:0,dy:0,z:0,snap:!1,soot:0,hide:!1,hat:null,way:0,yaw:void 0,nod:0,face:void 0},h={x:0,y:0,dx:0,dy:0,z:0,snap:!1,hide:!1,near:"",nearFrame:0,mix:0,ahead:!1},d={kind:0,q:0,k:0},u={thing:null,d:0,v:0,at:0,on:!1},p=new ne,v=[0,0,0,0],_={x:null,n:null},g=(G,Y,he)=>[Te(new Ge(1.4,1.4,21.4,10,7),{at:[0,G,0],turn:[_r/2,0,0],each:!0,col:"#fff",rough:.5,glow:.4,paint:(j,X,V)=>{let D=.9+.12*Math.sin(j[1]*5+j[0]*3);if(Math.floor(X[1]*7)%2===0){let w=Y===ms?[.52,.012,.03]:[.02,.1,.52];V[0]=w[0]*D,V[1]=w[1]*D,V[2]=w[2]*D}else V[0]=1*D,V[1]=.92*D,V[2]=.78*D}}),...[-10.9,10.9].map(j=>Qe(new Ve(1.5,10,6),{at:[0,G,j],size:[1,1,.55]}))],m=(G,Y)=>{let he=[],j=G;for(let X of[-9.9,9.9]){G=j-(X>0?1.9:1),he.push(Te(new At(jr([[.02,0],[2.3,.05],[2.2,1],[1.25,1.9],[1.05,3],[1.15,G*.5],[.95,G-2.6],[1.25,G-2],[.02,G-1.7]],15),11),{at:[0,0,X*1.02],col:"#fff6e2",rough:.45,glow:.42,paint:(V,D,w)=>{let re=.86+.14*Math.sin(V[1]*2.3+V[0])-(V[1]<2?.14:0);w[0]*=re,w[1]*=re*.98,w[2]*=re*.94}}),Qe(new Ve(1.35,10,7),{at:[0,G-.8,X*1.02]}),Qe(new st(1.2,.3,4,11),{at:[0,G-2.2,X*1.02],turn:[_r/2,0,0]}));for(let V of Y)he.push(Qe(new st(1.55,.34,4,11),{at:[0,V,X]}))}return he};function*y(){s.add("low",[...m(13,$i.engel),...$i.engel.flatMap(N=>g(N,ms))],7),s.add("high",[...m(20,$i.yuksek),...$i.yuksek.flatMap(N=>g(N,m1))],5),yield,s.add("lowposts",m(13,$i.engel),1,{shadow:!1}),s.add("highposts",m(20,$i.yuksek),1,{shadow:!1}),s.add("railR",g(0,ms),2,{shadow:!1}),s.add("railB",g(0,m1),3,{shadow:!1}),yield;let G=5,Y=()=>(G=G*16807%2147483647,G/2147483647),he=13.4,j=9.3,X=21,V=new ut(2,2,2,10,8,14),D=V.attributes.position,w=["#ffd95a","#ffe68a","#f6c544","#dba034","#fff0b4"],re=.44,I=1.05;for(let N=0;N<D.count;N++){let K=D.getX(N),fe=D.getY(N),Ie=D.getZ(N),H=Math.pow(Math.abs(K)**5+Math.abs(fe)**5+Math.abs(Ie)**5,1/5);K/=H,fe/=H,Ie/=H;let Le=Math.exp(-(((Math.abs(K)-re)/.15)**2))*.04,Re=1+.025*Math.sin(K*9+Ie*7)*Math.sin(fe*8+Ie*5)-Le;D.setXYZ(N,K*he/2*Re,fe*j/2*Re,Ie*X/2*Re)}V.computeVertexNormals();let q=[Te(V,{col:"#ffdd6e",rough:.95,rep:2,glow:.42,paint:(N,K,fe)=>{let Ie=.78+.16*Math.sin(N[1]*6.3+Math.sin(N[0]*1.7+N[2])*1.4)+.12*Math.sin(N[2]*9+N[0]*5)-(N[1]<-3.4?.12:0);fe[0]*=Ie,fe[1]*=Ie*.98,fe[2]*=Ie*.88}})];for(let N of[-1,1])q.push(Jt(40,3,(K,fe)=>{let Ie=K*_r*2,H=Math.cos(Ie),Le=Math.sin(Ie),Re=N*re+(fe-.5)*2*I/(he/2),ze=Math.pow(Math.abs(H)**5+Math.abs(Le)**5+Math.abs(Re)**5,1/5),He=1.012-Math.pow(Math.abs(fe-.5)*2,4)*.04;return[Re*he/2,H/ze*j/2*He,Le/ze*X/2*(He+.012)]},{flip:!1,col:"#d01230",rough:.55,fur:.16,shade:(K,fe)=>.7+.4*Math.sin(fe*_r)-.1*(Math.floor(fe*3.99)%2)}));for(let N=0;N<210;N++){let K=[0,1,2,1,2,3,4][Math.floor(Y()*7)],fe=Y()*2-1,Ie=Y()*2-1,H=K===0?[fe*he/2*.86,j/2*.98,Ie*X/2*.9]:K<3?[fe*he/2*.76,Ie*j/2*.8,X/2*1.022/Math.pow(1+Math.abs(fe*.76)**5+Math.abs(Ie*.8)**5,.2)]:[(K===3?1:-1)*he/2*.94,fe*j/2*.8,Ie*X/2*.9],Le=K===1||K===2,Re=Le?2+Y()*2:1.4+Y()*1.7;K<3&&Math.abs(Math.abs(H[0])-re*he/2)<I+(Le?.7:.2)||q.push(Te(new Ge(.05,Le?.2:.13,Re,3,1,!0),{at:H,turn:Le?[.1*Y(),0,_r/2+(Y()-.5)*1.5]:[Y()*_r,Y()*_r,Y()*_r],col:w[Math.floor(Y()*5)],rough:.85,glow:.3}))}s.add("bale",q,5),yield;let Q=(N,K,fe,Ie,H)=>Te(new st(K,fe,9,56),{at:[0,N,0],turn:[_r/2,0,0],col:"#fff",rough:.22,paint:(Le,Re,ze)=>{let He=Re[0]*22,Be=Math.abs(He%1-.5)<.5&&Math.hypot((He%1-.5)*2.1,((Re[1]+.02)%1-.02-0)*6)<.62?H:Ie;ze[0]=Be[0],ze[1]=Be[1],ze[2]=Be[2]}});s.add("pool",[Q(1.6,20.2,1.75,[.03,.22,.75],[1,.72,.1]),Q(4.3,17.2,1.65,[.16,.52,.95],[.95,.95,.9]),Te(new Ge(16.6,16.6,.3,40,1),{at:[0,4.4,0],col:"#1d8fd8",rough:.08,rep:.4,glow:.1}),...[4,8,12,15.2].map((N,K)=>Te(new st(N,.16,4,40),{at:[0,4.56,0],turn:[_r/2,0,0],size:[1,1,.5],col:K%2?"#9fdcff":"#5cb8f0",rough:.1,glow:.12})),Qe(new Ge(.7,.9,1.3,9),{at:[-21.3,3.2,5.5],turn:[0,0,.9],col:"#ffd24a"})],3,{shadow:!1}),s.add("ripple",[Te(new st(1,.05,4,36),{turn:[_r/2,0,0],col:"#e6f8ff",rough:.15,glow:.35})],9,{shadow:!1}),yield;let _e=(N,K,fe,Ie,H,Le,Re,ze)=>({e:[N,K,fe,Ie,H,Le],col:Re,k:ze||1,fur:0}),le=wt([_e(-.3,1.3,0,3.2,2,2.4,"#ffc81e",1.2),{c:[-2.4,1.9,0,1.2,-4,3.2,0,.35],col:"#ffc81e",k:1.2,fur:0},_e(1.5,3.9,0,1.7,1.7,1.6,"#ffc81e",.9),_e(-.6,1.7,2,1.7,1.1,.7,"#ffb70f",.4),_e(-.6,1.7,-2,1.7,1.1,.7,"#ffb70f",.4),_e(3.5,3.55,0,1.2,.5,.95,"#ff7a14",.25)],{cell:.6,soft:.5,blend:.25,ao:1,rough:.28});s.add("duck",[le,...[1,-1].flatMap(N=>[Te(new Ve(.42,8,6),{at:[2.45,4.4,1.2*N],col:"#120c10",rough:.1}),Te(new Ve(.14,5,4),{at:[2.75,4.6,1.42*N],col:"#fff",glow:1})])],3,{shadow:!1}),s.add("drop",[Te(new Ve(1,7,5),{col:"#4fb2f2",rough:.08,glow:.25})],34,{shadow:!1}),yield;let J={col:"#9a96b4",rough:.3,metal:.9},pe=(N,K,fe)=>Te(new Mr(new sr(N.map(Ie=>new ne(...Ie)),!!(fe&&fe.closed)),fe&&fe.n||20,K,7),{...J,...fe}),R=[pe([[-16.6,5.3,11.6],[0,5.3,12],[16.6,5.3,11.6],[17.6,5.3,0],[16.6,5.3,-11.6],[0,5.3,-12],[-16.6,5.3,-11.6],[-17.6,5.3,0]],.75,{closed:!0,n:60})];for(let N of[-12.8,-4.6,4.6,12.8])for(let K of[-11.2,11.2])R.push(pe([[N,5.2,K],[N*.95,2.6,K*1.02],[N*.92,.4,K*1.03]],.62,{n:6}),Te(new Ge(1,1.2,.9,9),{at:[N*.92,.45,K*1.03],col:"#3a2a38",rough:.7}),Te(new Ge(.9,.9,1.4,6),{at:[N*.92,-.7,K*1.03],col:"#3a2a38",rough:.7}));for(let N of[-16.8,16.8])R.push(Te(v1(4.6,4.2,24,1.5),{at:[N,4.55,0],col:"#d2182e",rough:.55,rep:2,paint:(K,fe,Ie)=>{Math.abs(Math.abs(K[2])-6)<.35&&(Ie[0]=.9,Ie[1]=.62,Ie[2]=.12)}}));for(let N=0;N<9;N++)for(let K of[1,-1])R.push(Qe(new Ge(.28,.28,1.6,5),{at:[-12.8+N*3.2,5.9,11.1*K],turn:[_r/2,0,0],col:"#e8dcc8"}));s.add("tramp",R,3);let T=()=>Jt(28,12,(N,K)=>[vc(-14.6,14.6,N),0,vc(10.4,-10.4,K)],{flip:!1,rough:.6,col:"#fff",colour:(N,K)=>{let fe=Math.abs(N-.5)*29.2,Ie=Math.abs(K-.5)*20.8;return Math.min(14.6-fe,10.4-Ie)<.9?"#ffd24a":Math.hypot(fe,Ie*1.15)<5.4?Math.hypot(fe,Ie*1.15)<2.4?"#d8162c":"#ffc72e":Math.round(N*28)%4===0||Math.round(K*12)%4===0?"#5f9af5":"#2060d2"}});r=s.add("live",[T()],3,{shadow:!1}),_.x=r.geometry.attributes.position,_.n=r.geometry.attributes.normal,_.o=_.x.array.slice();let ie=N=>Te(v1(5.2,1.7,1.9,.7),{at:[N*1.62,-1.7,0],turn:[0,0,-N*.8],col:"#ffc21e",rough:.3,glow:.55});s.add("arrow",[ie(1),ie(-1)],6,{shadow:!1}),yield;let xe=[Te(new Ge(.85,1.15,95,10,40),{at:[0,47.5,0],each:!0,col:"#fff",rough:.5,paint:(N,K,fe)=>{let Ie=((K[1]*13+K[0])%1+1)%1<.42;fe[0]=Ie?.6:.86,fe[1]=Ie?.02:.76,fe[2]=Ie?.035:.58}}),Qe(new Ve(2.1,14,10),{at:[0,96.6,0]}),Qe(new Ge(1.7,1.7,1,12),{at:[0,94.6,0]}),Te(new At(qr([[.02,3],[1.5,2.9],[2,1.4],[4,.9],[4.2,0],[.02,0]]),16),{col:"#6a3a1c",rough:.6}),Qe(new Mr(new sr([[0,90,.4],[0,95.6,3],[0,96.6,9],[0,95.7,14.8]].map(N=>new ne(...N))),14,.5,6),{}),Qe(new st(.8,.25,5,10),{at:[0,94.9,15]})];s.add("mast",xe,6),s.add("flag",[Jt(5,6,(N,K)=>{let fe=(1-K)*3.35;return[(N-.5)*2*fe,-6.6*K,.35*Math.sin(N*_r+K*2)]},{col:"#fff",rough:.85,glow:.22,shade:(N,K)=>K<.12?1.25:.9+.15*Math.sin(N*6)}),Jt(5,6,(N,K)=>{let fe=(1-K)*3.35;return[(N-.5)*2*fe,-6.6*K,.35*Math.sin(N*_r+K*2)-.12]},{flip:!0,col:"#fff",rough:.85,glow:.22})],13,{shadow:!1}),yield;let se=11.3,U=(N,K)=>{let fe=N*_r*2,Ie=K*se,H=Math.abs(N*8%1-.5)*2,Le=25.4-6.6*Math.pow(K,2.1)+(1-H*H)*.5*K+(K>.94?H*-.35:0);return[Math.cos(fe)*Ie,Le,Math.sin(fe)*Ie]},$=[Jt(48,9,U,{col:"#fff",flip:!1,rough:.7,colour:N=>Math.floor(N*8)%2?"#fff1d6":"#d8162c"}),Jt(48,5,(N,K)=>{let fe=U(N,K);return[fe[0],fe[1]-.3,fe[2]]},{flip:!0,col:"#fff",rough:.8,colour:N=>Math.floor(N*8)%2?"#d9b894":"#8e1020"})];for(let N=0;N<8;N++){let K=N/8*_r*2;$.push(Qe(new Ve(.42,6,5),{at:[Math.cos(K)*se,18.75,Math.sin(K)*se]}))}$.push(Qe(new Ge(.1,.5,1.8,7),{at:[0,26,0]})),$.push(Te(new Ge(.42,.42,25,8),{at:[0,12.6,0],col:"#7a4a28",rough:.45}),Te(new Mr(new sr([[0,.6,0],[0,-2.6,0],[1,-3.9,0],[2.2,-3.1,0],[2.3,-2.2,0]].map(N=>new ne(...N))),12,.55,7),{col:"#c4142c",rough:.35})),s.add("brolly",$,1),s.add("chip",[Te(new ut(2.6,.7,.9),{col:"#fff",rough:.7})],16,{shadow:!1}),yield}let b=(G,Y)=>G.y-Math.sin(Y*2.2+G.seed),x=(G,Y,he,j)=>{s.tint("balloon","#3a7cf0",G,Y+28,0,0,0,e.calm?0:.05*Math.sin(he*1.7+G)),s.put("cord",G,Y+7,0,0,0,0,1,12.6,1),L(G,Y,.35+.3*Math.sin(he*1.6+j))},L=(G,Y,he)=>s.put("purse",G,Y,0,0,he,0,.9,.93,.9),S=G=>e.snap?-e0:-e0-Math.atan((G-e.M.eyeX)/e.M.D),f=(G,Y,he,j)=>{s.put(G==="yuksek"?"high":"low",Y-.5,he,0,0,j,0)},M=(G,Y,he,j)=>{let X=e.calm,V=j||0;if(s.put("pool",G-.4,Y,0,0,0,0,.98,1.1,.8),!X&&V>.02)for(let D=0;D<3;D++){let w=(he*(.35+V*.5)+D/3)%1;s.put("ripple",G+4.6,Y+5.1,3,0,0,0,3+w*8.5,1.5*(1-w)+.2,2.4+w*6)}},E=(G,Y,he,j,X)=>{let V=e.calm?0:1;s.put("duck",G+4.6,Y+4.3+(j||0)+V*.35*Math.sin(he*3.1),3,.05*V*Math.sin(he*2.1),.15+V*.25*Math.sin(he*.9),(X||0)+V*.09*Math.sin(he*2.6),1.08,1.08,1.08)},A=(G,Y,he)=>{s.put("tramp",G,Y,0),s.put("live",G,Y+a0,0,0,0,0,1,he?1:.001,1)},C=(G,Y)=>{let he=_.x.array,j=_.n.array,X=_.o;Y=Ta(Y,-11.5,11.5);for(let V=0;V<X.length;V+=3){let D=X[V],w=X[V+2],re=D<Y,I=re?Y+14.6:14.6-Y,q=(re?Y-D:D-Y)/I,Q=1-Math.pow(q,1.7),_e=1-Math.pow(Math.abs(w)/10.4,2.6);he[V+1]=X[V+1]-G*Q*_e;let J=G*_e*1.7*Math.pow(Math.max(.001,q),.7)/I*(re?1:-1),pe=-G*Q*2.6*Math.pow(Math.abs(w)/10.4,1.6)/10.4*Math.sign(w),R=1/Math.sqrt(1+J*J+pe*pe);j[V]=J*R,j[V+1]=R,j[V+2]=pe*R}_.x.needsUpdate=_.n.needsUpdate=!0},z=(G,Y,he,j,X)=>{if(!X)for(let w of F)s.put("mast",G+15.5*w,Y,-15);let V=Y+94.9,D=j===void 0?V-1.1:j;for(let w of F){let re=-15.5*w,I=D-V,q=Math.hypot(re,I);s.put("cord",G+15.5*w,V,0,0,0,Math.atan2(-re,I),1.5,q,1.5)}for(let w=0;w<4;w++){let re=-10+7*w,I=1-Math.abs(re)/15.5,q=e.calm?0:Math.sin(he*5+w*1.3+G)*.14;s.tint("flag",g1[w],G+re,vc(V,D,I)+.2,0,q,0,Math.atan2(D-V,15.5)*-Math.sign(re))}},F=[-1,1],O=(G,Y,he,j,X)=>{if(!e.calm)for(let V=0;V<G;V++){let D=(V*29%11-3)*11,w=60+V*37%70,re=he+w*j-230*j*j,I=(V*17%9-4)*9*j;re>.4?s.tint("chip",X[V%X.length],Y+D*j,re,I+4,j*(5+V),j*(3+V%4),j*(7-V),.55+V%3*.2):j<2.2&&s.tint("chip",X[V%X.length],Y+D*Math.min(j,(w+Math.sqrt(w*w+920*he))/460),.4,I*.8+4,0,V,0,.55+V%3*.2)}},B=["#f3dcb0","#c4142c","#ffd98a"],W=["#f3dcb0","#1f5fd0","#ffd98a"],k=["#ffd766","#e0a838","#fff0b0"],Z=G=>2*(1-Math.exp(-G*30))+2.4*Math.exp(-G*9)*Math.sin(G*28),te=(G,Y,he,j)=>{if(G.type==="saman"){if(O(12,Y,6,he,k),!j){s.put("bale",Y-.5+Z(he),4.65,0);return}let I=he*3.4,q=(I<1?I*I:1-.09*Math.sin((I-1)*7)*Math.exp(-(I-1)*2.2))*_r/2,Q=Math.cos(q),_e=Math.sin(q);s.put("bale",Y-.5+6.7-6.7*Q+4.65*_e,6.7*_e+4.65*Q,0,0,0,-q);return}let X=G.type==="yuksek",V=X?$i.yuksek:$i.engel;O(12,Y,X?12:8,he,X?W:B);let D=S(Y);if(!j){f(G.type,Y+Z(he),0,D);return}let w=he*(X?3:3.8),re=(w<1?w*w:1-.1*Math.abs(Math.sin((w-1)*6))*Math.exp(-(w-1)*2.4))*1.5;s.put(X?"highposts":"lowposts",Y+.5,.2+1.7*Math.sin(re),0,0,D,-re);for(let I=0;I<V.length;I++){let q=26+I*16,Q=20+I*9,_e=(q+Math.sqrt(q*q+460*(V[I]-1.4)))/230,le=Math.min(he,_e),J=Math.max(0,he-_e),pe=Q*le+Q*.5*(1-Math.exp(-3*J))/3;c(Y+pe,0,3.4,11,.55*Math.min(1,he/_e)),s.put(X?"railB":"railR",Y+pe,Math.max(1.4,V[I]+q*le-115*le*le),0,0,D-.5*(I-.4)*Math.min(1,he*1.6),-pe/1.4)}},ae=(G,Y,he,j,X)=>{G.near=Y,G.nearFrame=he,G.mix=j,G.ahead=X},ye=G=>.5*_c(Ta(1-G,0,1)),Ue=(G,Y)=>{h.mix=0,h.ahead=!1;let he=window.Acts.horse.flow(G,d);if(!he.kind)return;if(he.kind===1){let V=Math.floor(he.q),D=he.q-V,w=Y.name==="karamel.run";if(Y.name!=="karamel.run"&&Y.name!=="karamel.land")return;let re=.1*Math.abs(2*D-1);D>.5?ae(h,w||Y.frame===1?"karamel.run":"karamel.land",w?Y.frame+1:Y.frame===1?0:1,ye((1-D)/.28)*.8+re,!0):w?V===2?ae(h,"karamel.land",1,ye(D/.28)*.8+re,!1):ae(h,"karamel.run",Y.frame+5,ye(D/.28)*.8+re,!1):Y.frame===1&&ae(h,"karamel.land",0,ye(D/.28)*.8+re,!1);return}if(Y.name!=="karamel.jump")return;let j=window.Acts.horse.LEAN,X=Y.frame;X<4&&he.k-j[X]<.09?ae(h,"karamel.jump",X+1,ye((he.k-j[X])/.09),!0):X>0&&j[X-1]-he.k<.09&&ae(h,"karamel.jump",X-1,ye((j[X-1]-he.k)/.09),!1)},me=(G,Y,he,j)=>{if(he<.02)return;let X=_c(Ta(he,0,1));s.put("brolly",G,Y+1.4,4.2,0,0,j,.12+.88*X,.45+.55*X,.12+.88*X)},ge=()=>e.zipir.rig.haN.getWorldPosition(p),Ee=(G,Y,he)=>{let j=e.M,X=G.dead;n=null;for(let V=0;V<G.things.length;V++){let D=G.things[V],w=D.at;if(D.gone)continue;if(w>j.right+34){if(w-G.x>j.W*2)break;continue}if(w<j.left-34)continue;let re=X&&X.thing===V&&X.t>0?X.t:0;switch(D.type){case"bag":D.got||(x(w,X?D.y-Math.round(Math.sin(G.t*2.2+D.seed)):b(D,he),he,D.seed),c(w,0,9,7,.25));break;case"engel":case"yuksek":re?te(D,w,re,window.Acts.horse.broken(G,"engel")):f(D.type,w,0,S(w)),c(w,0,6,14,.6);break;case"saman":re?te(D,w,re,window.Acts.horse.broken(G,"saman")):s.put("bale",w-.5,4.65,0),c(w,0,12,15,.9),c(w-1,9,9,5,.6);break;case"su":{let I=re?Math.exp(-re*1.6):0;M(w,0,he,I),E(w+(re?5*Math.min(1,re*1.4):0),0,he,re?26*Math.max(0,Math.sin(Math.min(1,re/.75)*_r)):0,re&&re<.75?-re/.75*_r*2:0),c(w,0,25,21,.6);break}case"flama":z(w,0,he,re>.06?93.2-5*Math.exp(-re*3)*Math.cos(re*14):void 0);for(let I of F)c(w+15.5*I,-15,6,5,.5);break;case"tramp":if(D===u.thing?(n=D,s.put("tramp",w,0,0)):A(w,0,!1),!D.used){let I=e.calm?1:1+Math.sin(he*5.2);s.put("arrow",w,23+I,0),s.put("arrow",w,17.6+I,0)}c(w,0,22,15,.55);break}}},we=(G,Y,he)=>{let j=u.thing;return j?1.9*(1-Ta((Math.abs(Y-j.at)-30)/10,0,1))*_c(Ta(1-(he-p1)/4,0,1)):0},ke=(G,Y,he)=>{let j=u.thing;if(!j)return;let X=0,V=u.at,D=9;for(let w=0;w<4;w++){let re=G+t.sx[w]-j.at,I=Y+t.sy[w];if(Math.abs(re)>14)continue;let q=a0-I;D=Math.min(D,Math.max(0,-q)),q>X&&(X=q,V=re)}if(he>0&&(X>.05?u.on=!0:u.on&&(u.on=!1,e.calm||(u.v=-100)),X>u.d-.01&&X>0?(u.v=Math.max(u.v,(X-u.d)/he*.25),u.d=X,u.at=vc(u.at,V,X>.5?.6:.2)):(u.v+=(-u.d*800-u.v*7)*he,u.d=Math.max(X||-D,Ta(u.d+u.v*he,-3.4,4)),Math.abs(u.d)<.01&&Math.abs(u.v)<.5&&(u.d=u.v=0))),e.snap){let w=window.Acts.horse.mat(oe);u.d=w===1?4:w===2?-3.4:0}e.calm&&u.d<0&&(u.d*=.5),C(u.d,u.d<0?0:u.at),n&&s.put("live",j.at,a0,0)},De=(G,Y)=>{u.thing=G.things[Y],u.d=0,u.v=e.calm?0:90,u.at=-8,u.on=!1},Ye=(G,Y,he)=>{let j=window.Acts.horse,X=Y.x+(Y.lean||0),V=G.t,D=j.horseAt(G),w=j.hoof(G),[re,I]=j.pose(G),q=Math.round(w),Q=G.fly,_e=G.done&&G.x>=G.done.x,le=we(G,X+D,w),J=X+D;h.x=J,h.y=w-1-le,h.dx=h.dy=h.z=0,h.snap=!1,h.hide=Y.blink,Ue(G,re);let pe=re.name,R=re.frame;if(_e){let U=G.done.t;pe=U>1.1&&U<2.7?"karamel.bow":"karamel.stand",R=Math.floor(U*1.3)}t.pose(pe,R,h),ke(J,h.y,he),l.x=X,l.dx=0,l.snap=!1,l.hide=Y.blink,l.hat=null,l.nod=0,l.face=void 0,l.z=0,l.way=0,l.yaw=void 0;let T=I.name,ie=I.frame;if(Q)l.y=t0+Q.y,l.dy=0;else if(l.y=t0+w-le,l.dy=I.y-t0-q,G.landed<.12&&G.drop){let U=G.drop*(1-G.landed/.12);l.dy+=U-Math.round(U)}if(_e){let U=G.done.t,$=_c(Ta((U-.8)*3,0,1));l.way=-1.2*$,l.yaw=.82-.7*$,l.y=t.group.position.y+t.seat()-.4,l.dy=0,l.dx=-2.6,i+=he,U>1.2&&U<2.6?(T="zipir.bow",ie=U<1.35||U>2.4?1:0):U>=2.7&&Math.floor(U*.5)%2&&(T="zipir.wave",ie=U*5)}e.zipir.pose(T,ie,l);let xe=Q&&Q.open;if(ue=e.calm||e.snap||e.cut?xe?1:0:Ta(ue+(xe?13:-17)*he,0,1),ue>0&&!Y.blink&&(ge(),me(p.x+(xe?.6:0),p.y,ue,-.07+(e.calm?0:.05*Math.sin(V*3.4)))),!Y.blink){let U=Math.max(0,w-(u.thing&&Math.abs(J-u.thing.at)<32?6:0));e.shade(J-2,U,24,0),Q&&e.shade(X,Math.min(70,l.y*.6),9,0)}if(_e||Y.blink||e.calm||!(he>0))return;let se=Math.floor((G.x+D)/r0);if(se!==a&&(a=se,w<1&&!G.h.air&&!G.leap&&(re.name==="karamel.run"&&(re.frame===1||re.frame===2||re.frame===4)||re.name==="karamel.land")&&o().burst("dust",2,J+(re.frame===4||re.name==="karamel.land"?11:-13),0,3,7,34,14)),G.speed>50&&!G.done)for(let U=0;U<4;U++){let $=e.M,N=$.W+70,K=(U*53+V*G.speed*1.75)%N,fe=Math.min(1,K/30,(N-K)/30);o().glow($.right+34-K,9+U*13.5+3*Math.sin(U*5),11,11+U*2.5,.5,0,.32*fe,1,.86,.66)}},ue=0,oe=null,ve=G=>{s.many.balloon.castShadow=s.many.purse.castShadow=G},Ce=(G,Y,he,j,X,V,D,w)=>{let re=Math.min(1,X/he);return re>=1?!0:(l.x=V+(G-V)*re,l.y=D+(Y-D)*re+j*4*re*(1-re),e.zipir.pose("zipir.tumble",w,l),l.hide||e.shade(l.x,l.y,9,l.z),!1)},Me=(G,Y,he)=>{let j=window.Acts.horse,X=G.dead,V=X.t,D=Math.floor(V*12),w=X.thing>=0?G.things[X.thing]:null,[re,I]=X.pose,q=I.x,Q=I.y,_e=w?X.how==="late"&&X.by!=="flama":X.d<-20;ue=0;let le=!1;for(let se=0;se<G.things.length;se++){let U=G.things[se];U.type==="tramp"&&!U.gone&&Math.abs(U.at-re.x)<36&&(le=!0,u.thing!==U&&De(G,se))}let J=Math.max(G.h.y,le?p1:0);if(l.dx=l.dy=0,l.z=0,l.hide=!1,l.hat=null,l.nod=0,l.way=0,l.yaw=void 0,l.face=void 0,l.snap=!V,h.dx=h.dy=h.z=0,h.hide=!1,h.mix=0,h.snap=!V,h.ahead=!1,!V){h.x=re.x,h.y=re.y,t.pose(re.name,re.frame,h),ke(h.x,h.y,0),l.x=q,l.y=Q,e.zipir.pose(I.name,I.frame,l),I.name==="zipir.semsiye"&&(ge(),me(p.x+.6,p.y,1,-.07)),e.shade(re.x-2,re.y+1,24,0);return}I.name==="zipir.semsiye"&&me(q+8.2+26*V,Q+21.5+34*V+(e.calm?0:1.5*Math.sin(V*9)),1,-.07-.7*Math.min(1.4,V));let pe=re.x,R="karamel.look",T=Math.floor(V*1.4),ie=X.joke===1&&!_e&&w&&X.by==="engel";if(ie)pe=re.x+60*V+150*V*V,R="karamel.run",T=Math.floor((re.x+90*V+150*V*V)/r0);else if(_e)pe=X.halt+(re.x-X.halt)*.4*Math.max(0,1-V/.06),V<.42&&(R="karamel.brake"),V<.2&&he>0&&!e.calm&&o().burst("dust",1,pe+6+16*(D&1),0,5,8,50,40);else{let se=Math.min(58,60*V+420*V*V);pe=re.x+se,V<=.3&&(R="karamel.run",T=Math.floor(pe/r0))}if(h.x=pe,h.y=J-1-we(G,pe,J),t.pose(R,T,h),ke(pe,h.y,he),e.shade(pe-2,J,24,0),ie){let se=Math.min(1,V/.12),U=e.calm?0:Math.sin(V*17);l.x=q+(pe-27-q)*se,l.y=Q+(17+J-Q)*se+U,e.zipir.pose("zipir.kuyruk",D>>1,l),e.shade(l.x-12,l.y,12,0);return}if(X.by==="su"){let se=w.at-3;if(l.z=2*Math.min(1,V*4),Ce(se,6,.24,14,V,q,Q,D)&&(l.x=se,l.y=3.6+(e.calm?0:.35*Math.sin(V*4)+5*Math.exp(-(V-.24)*9)*.3),l.way=0,e.zipir.pose("zipir.sit",Math.floor(V*3),l)),V>.18){let U=V-.18;for(let $=0;$<30;$++){let N=70+$*37%46,K=5+N*U-130*U*U,fe=($-15)*4.4,Ie=3+($*23%11-5)*6*U;K>3&&s.put("drop",se+fe*U,K,Ie,0,0,Math.atan2(fe,N-260*U)*-1,.5+$%4*.17,.85+$%3*.35)}if(U<.7&&!e.calm)for(let $=0;$<5;$++)o().puff(se+($-2)*(4+6*U),7+16*U-18*U*U+$%2*3,6,$*.3,4+6*U,.26*(1-U/.7),.7,1.5,2.6);for(let $=0;$<3;$++){let N=Ta(U*1.3-$*.22,0,1);N>0&&N<1&&s.put("ripple",se,5.15,2,0,0,0,4+N*14,3*(1-N),3+N*10)}}return}if(X.by==="flama"){if(!Ce(w.at,hx-20,.07,0,V,q,Q,D))return;let se=e.calm?0:Math.sin(V*5)*Math.exp(-V*.7);l.x=w.at+se*1.4,l.y=93.2-5*Math.exp(-V*3)*Math.cos(V*14)-25,e.zipir.pose("zipir.hang",1+(Math.floor(V*4)&1),l),s.tint("flag",g1[2],l.x+1.6,l.y+27.6,5.4,-.25,.3,.2+se*.1,.9);return}if(w){let se=w.at,U=ux[w.type]||11.6;if(X.joke===0){l.z=8.4*Math.min(1,V/.12);let K=w.type==="saman"?0:-3.3;if(Ce(se+K,U+2,.2,10,V,q,Q,D)){let fe=e.calm?0:Math.sin((V-.2)*4.4)*Math.exp(-(V-.2)*.5);l.x=se+K+Z(V),l.y=U+1.4-1.5*Math.exp(-(V-.2)*9)*Math.cos((V-.2)*24),l.nod=-2.5+.12*fe,v[0]=13+4*Math.min(1,(V-.2)*3),v[1]=Math.max(3.4-l.y,8-260*(V-.2)**2),v[2]=0,v[3]=-1.5*Math.min(1,(V-.2)*4),l.hat=v,e.zipir.pose("zipir.havlu",Math.floor(V*2.6),l),e.shade(l.x,4,9,l.z)}return}let $=se+(X.joke===1?26:30),N=.26;l.z=13*Math.min(1,V*5),Ce($,0,N,16,V,q,Q,D)&&Ne(X.joke===1,$,V-N,D,12);return}let xe=Math.sqrt(Math.max(0,X.y)/420);l.z=13*Math.min(1,V*5),V<xe?(l.x=q,l.y=Math.max(0,X.y-420*V*V),e.zipir.pose("zipir.tumble",D,l),e.shade(q,l.y,9,l.z)):Ne(X.joke!==0,q,V-xe,D,14)},Ne=(G,Y,he,j,X)=>{l.y=0,G?(l.x=Y+X*(1-Math.exp(-he*60/X)),e.zipir.pose("zipir.slide",j>>1,l),he<.35&&!e.calm&&e.dt>0&&o().burst("dust",1,l.x+8,0,l.z,5,30,40)):(l.x=Y,e.zipir.pose("zipir.stuck",e.calm?0:Math.floor(he*6),l),s.put("heap",Y,0,l.z)),e.hall.spot(l.x,l.z,12,8,.55,0)};return{*warm(){s=e.things,yield*y(),t=yield*f1(e),e.group.add(t.group)},enter(G,Y){t.wear(Y.costume),ve(!1),a=0,i=ue=0,u.thing=null,u.d=u.v=0},draw(G,Y,he){oe=G;let j=e.M.W>230;s.many.mast.castShadow=!j,t.coat(j?3:4),G.fly&&!G.dead&&u.thing!==G.things[G.fly.from]&&De(G,G.fly.from),t.begin(),u.thing&&!G.things.includes(u.thing)&&(u.thing=null),Ee(G,Y,G.t),G.goal<e.M.right+10&&e.podium(G.goal+38),G.dead?Me(G,Y,he):Ye(G,Y,he),t.end()},leave(){t.sleep(),ve(!0)},strip(){t.strip()},event(G,Y){return(G==="perfect"||G==="record")&&t.toss(1),G==="land"&&Y&&Y.y>5?(o().burst("star",5,Y.x,Y.y+2,4,14,40,90,[1,.86,.6]),!0):G==="bounce"?(t.toss(.6),e.calm||o().burst("star",6,Y.x,Y.y+1,6,24,60,60,[.8,.9,1]),!0):G==="float"},with(G){G==="zipir.semsiye"&&(ge(),me(p.x+.6,p.y,1,-.07))},figure(G,Y,he,j){if(t.begin(),he=he||{},G.startsWith("karamel.")){t.wear(j.costume||"klasik");let V=t.pose(G,Y,Object.assign({x:0,y:0,snap:!0},j.more));return t.end(),V}if(t.end(),G==="kese")return L(0,0,.35),!0;let X=3;return G==="engel"||G==="engel.high"?(f(G==="engel.high"||he.h>17?"yuksek":"engel",0,X,-e0),!0):G==="saman"?(s.put("bale",-.5,4.65+X,0),!0):G==="havuz"?(M(0,X,0),E(0,X,0,Y?-.5:.3),!0):G==="flama"?(z(0,2,0,void 0,j.strip),!0):G==="trambolin.low"||G==="trambolin"&&he.low?(C(Y===1?4:Y===2?-3.4:0,he.at||0),A(0,X,!0),!0):!1}}},v1=(e,t,r,a)=>{let i=new ut(e,t,r,4,4,6),n=i.attributes.position,s=i.attributes.normal,o=new ne,c=new ne,l=e/2-a,h=t/2-a,d=r/2-a;for(let u=0;u<n.count;u++){o.fromBufferAttribute(n,u);let p=(v,_,g)=>{let m=v/_;return Math.sign(m)*(Math.abs(m)>=.99?g+a:Math.min(g,Math.abs(m)*g*1.99))};o.set(p(o.x,e/2,l),p(o.y,t/2,h),p(o.z,r/2,d)),c.set(Ta(o.x,-l,l),Ta(o.y,-h,h),Ta(o.z,-d,d)),o.sub(c).normalize(),s.setXYZ(u,o.x,o.y,o.z),c.addScaledVector(o,a),n.setXYZ(u,c.x,c.y,c.z)}return i};var Br=Math.PI,Si=[0,0,-Br/2],Sr=64,Ps=20,Er=32,Aa=16,Qa=9,Mc=11,n0=15.4,Qi=(e,t,r,a,i)=>{let n=yc(a),s={pos:[],nor:[],col:[],si:[],sw:[],aux:[],idx:[],uv:[]},o=e.length;i=i||{};for(let c=0;c<o;c++){let l=e[Math.max(0,c-1)],h=e[Math.min(o-1,c+1)],d=h[0]-l[0],u=h[1]-l[1],p=h[2]-l[2],v=Math.hypot(d,u,p)||1;d/=v,u/=v,p/=v;let _=Math.abs(u)>.9?1:0,g=_?0:1,m=0,y=_*d+g*u;_-=y*d,g-=y*u,m-=y*p;let b=Math.hypot(_,g,m);_/=b,g/=b,m/=b;let x=u*m-p*g,L=p*_-d*m,S=d*g-u*_,f=t.length?t[c]:t;for(let M=0;M<r;M++){let E=M/r*Br*2+(i.turn||0),A=Math.cos(E),C=Math.sin(E),z=_*A+x*C,F=g*A+L*C,O=m*A+S*C,B=i.shade?i.shade(c,M):1;s.pos.push(e[c][0]+z*f,e[c][1]+F*f,e[c][2]+O*f),s.nor.push(z,F,O),s.col.push(n[0]*B,n[1]*B,n[2]*B),s.si.push(0,0,0,0),s.sw.push(1,0,0,0),s.aux.push(i.rough===void 0?.85:i.rough,0,i.glow||0),s.uv.push(M/r,c*.4)}}for(let c=0;c+1<o;c++)for(let l=0;l<r;l++){let h=c*r+l,d=c*r+(l+1)%r;s.idx.push(h,d,h+r,d,d+r,h+r)}return s},yc=e=>Te(new ut(1,1,1),{col:e}).col.slice(0,3),y1=e=>Math.floor(e)%4<2?1:0,dx=(e,t)=>(e+t)%3?1:.42,Ls=e=>Ps+3.6*(e/Er)*(e/Er),s0=e=>{let t=[];for(let r=-Er;r<=Er;r+=8)t.push([e,Ls(r),r]);return t};function*M1(e){let t=e.things,r=(c,l,h,d)=>t.add(c,l,h,d),a={col:"#5a4a48",rough:.35,metal:1};t.many.hoop||r("hoop",Jl(),7,{shadow:!1}),yield;let i=[Te(new At(qr([[2.1,-9.6],[2.25,-5.5],[2.3,-1.95],[2.36,-1.85],[2.36,-1.2],[2.3,-1.1],[2.3,1.1],[2.36,1.2],[2.36,1.85],[2.3,1.95],[2.25,5.5],[2.1,9.6]]),12),{turn:Si,col:"#f2c078",rough:.5,glow:.3,paint:(c,l,h)=>{let d=Math.abs(c[1]),u=.8+.16*Math.sin(c[1]*.9+Math.sin(l[0]*Br*4)*1.4)+.1*Math.sin(l[0]*Br*2*5+c[1]*.4);d>1.2&&d<1.9?(h[0]=.62,h[1]=.03,h[2]=.03):(h[0]=.86*u,h[1]=.44*u*u,h[2]=.12*u*u)}})];for(let c of[-1,1])i.push(Te(new At(jr([[2.35,0],[2.62,.4],[2.5,1.2],[2.62,2],[2.5,2.8],[2.6,3.6],[2.3,4]],9),13),{at:[c*8.4+(c<0?-4:0),0,0],turn:Si,col:"#d8182f",rough:.55,glow:.35,paint:(l,h,d)=>{let u=.8+.3*Math.sin(l[1]*7.8);d[0]*=u,d[1]*=u,d[2]*=u}}),Qe(new At(jr(c>0?[[2.3,0],[2.75,.25],[2.6,.8],[1.7,1.25],[.02,1.4]]:[[.02,-1.4],[1.7,-1.25],[2.6,-.8],[2.75,-.25],[2.3,0]],6),13),{at:[c*12.2,0,0],turn:Si}),Qe(new st(2.55,.42,5,13),{at:[c*7,0,0],turn:[0,Br/2,0]}),Qe(new st(.95,.3,4,9),{at:[c*7,3.1,0]}));r("tz.sopa3",i,9),yield;let n=[Te(new At(jr([[.02,-9.4],[1.3,-9.2],[1.9,-8],[1.5,-6.2],[1.7,-3],[2.1,0],[1.7,3],[1.5,6.2],[1.9,8],[1.3,9.2],[.02,9.4]],18),10),{turn:Si,col:"#c0182e",rough:.5,glow:.2,paint:(c,l,h)=>{let d=Math.abs(c[1]);(d<1.1||d>4.2&&d<5)&&(h[0]=.8,h[1]=.55,h[2]=.22)}})];for(let c of[-1,1])n.push(Qe(new Ve(1.7,9,6),{at:[c*9.8,0,0],size:[.8,1,1]}),Qe(new Ge(2.4,2.4,1.1,14),{at:[c*7,0,0],turn:[Br/2,0,0],size:[1,3.4,1]}),Te(new Ge(.8,.8,4.6,8),{at:[c*7,0,0],turn:[Br/2,0,0],...a}));r("tz.yoke",n,9,{shadow:!1}),yield;let s=[];for(let c=0;c<=8;c++)s.push([0,c*1.25,0]);r("tz.halat",[Qi(s,.62,6,"#f0d09a",{shade:dx,rough:.9,glow:.16})],190,{shadow:!1}),r("tz.ag3",x1(0),34,{shadow:!1});let o=[];for(let c of[-1,1]){let l=c*(Er+2.4);o.push(Te(new Ge(.95,1.2,25.5,8,9),{at:[0,12.7,l],each:!0,col:"#fff",rough:.55,paint:(h,d,u)=>{let p=y1(d[0]*8+(1-d[1])*9);u[0]=p?.78:.5,u[1]=p?.56:.014,u[2]=p?.3:.024}}),Qe(new Ve(1.75,10,8),{at:[0,26.4,l]}),Qe(new Ge(2.6,3,.9,12),{at:[0,.45,l]}),Qi([[0,25,l],[0,.4,l+c*15]],.32,4,"#e8cf9c",{}),Qe(new Ge(.5,.35,3.2,6),{at:[0,.8,l+c*15.4],turn:[c*.5,0,0]}))}r("tz.direk3",o,14,{shadow:!1}),r("tz.enine",[Qi(s0(0),.7,5,"#d8b070",{rough:.9})],10,{shadow:!1}),yield,yield*fx(r),yield*mx(r),r("tz.ok3",[Te(new Ge(.02,4.4,6.4,22),{at:[2.6,0,0],turn:Si,size:[1,1,.62],col:"#ffc53a",rough:.3,metal:.5,glow:.55}),Te(new Ge(4.5,4.3,.8,22),{at:[-.8,0,0],turn:Si,size:[1,1,.62],col:"#c8142c",rough:.4,glow:.3}),Te(new Ge(1.7,1.7,5,14),{at:[-3.4,0,0],turn:Si,size:[1,1,.62],col:"#ffc53a",rough:.3,metal:.5,glow:.5}),Te(new Ve(1.75,12,8),{at:[-5.9,0,0],size:[.7,1,.62],col:"#c8142c",rough:.4,glow:.3})],1,{shadow:!1}),r("tz.inci",[Te(new Ve(1.5,12,9),{col:"#fff",rough:.2,glow:1.25})],14,{shadow:!1}),yield}var x1=(e,t)=>{let r=[],i="#efe2c8";for(let n=0;n<2;n++)for(let s=0;s<8;s++){let o=(n+s)%2,c=-Er+s*8,l=[e+n*8,Ls(c+(o?8:0)),c+(o?8:0)],h=[e+(n+1)*8,Ls(c+(o?0:8)),c+(o?0:8)];r.push(Qi(t?[l,[(l[0]+h[0])/2,Ls((l[2]+h[2])/2),(l[2]+h[2])/2],h]:[l,h],.34,4,i,{rough:.95,glow:.05}))}for(let n=0;n<2;n++)for(let s=1;s<8;s++)(n+s)%2===0&&r.push(Te(new Ve(.66,4,2),{at:[e+n*8,Ls(-Er+s*8),-Er+s*8],col:i,rough:.95}));for(let n of[-1,1]){let s=[];for(let c=0;c<=8;c++)s.push([e+c*2,Ls(Er),n*Er]);let o=Qi(s,1.05,5,"#fff",{rough:.85,glow:.06});for(let c=0;c<=8;c++)for(let l=0;l<5;l++){let h=(c*5+l)*3,d=(c+l+9)%4<2;o.col[h]=d?.68:.88,o.col[h+1]=d?.012:.76,o.col[h+2]=d?.03:.55}r.push(o)}return r};function*fx(e){let t=Te(new st(17.5,1.75,9,40),{at:[0,9.9,0],turn:[Br/2,0,0],size:[1,1,1.05],col:"#fff",rough:.5,glow:.05,paint:(a,i,n)=>{Math.floor(i[0]*12+.5)%2?(n[0]=.8,n[1]=.66,n[2]=.42):(n[0]=.62,n[1]=.012,n[2]=.03)}}),r=[t];r.push(Qe(new st(15.9,.42,5,40),{at:[0,10.4,0],turn:[Br/2,0,0]}));for(let a=0;a<28;a++){let i=a/28*Br*2;r.push(Te(new ut(1.7,.34,.5),{at:[Math.cos(i)*15.4,10.7,Math.sin(i)*15.4],turn:[0,-i,0],col:"#ffe2a0",rough:.3,metal:1}))}for(let[a,i,n]of[[14.6,11.4,8.5],[5.6,5,15.5]])for(let s of[-1,1])for(let o of[-1,1])r.push(Qi([[s*a,9.6,o*n],[s*(a*.55+i*.45),5,o*n*1.02],[s*i,.7,o*n]],.95,7,"#2f6ad0",{rough:.35,glow:.05}),Te(new Ve(1.5,9,6),{at:[s*i,.8,o*n],size:[1.15,.8,1.15],col:"#241c26",rough:.8}));e("tz.sicra",r,4),yield,e("tz.bez",[b1()],4,{shadow:!1}),yield}var i0=9,wi=28,b1=()=>{let e={pos:[],nor:[],col:[],si:[],sw:[],aux:[],idx:[],uv:[]},t=yc("#2a6cf0"),r=yc("#ffc233"),a=yc("#fff2d8");for(let i=0;i<=i0;i++)for(let n=0;n<wi;n++){let s=n0*i/i0,o=n/wi*Br*2,c=i<3?r:i===3||i===7?a:t,l=.9+.12*Math.sin(o*7+i);e.pos.push(Math.cos(o)*s,Mc,Math.sin(o)*s),e.nor.push(0,1,0),e.col.push(c[0]*l,c[1]*l,c[2]*l),e.si.push(0,0,0,0),e.sw.push(1,0,0,0),e.aux.push(.7,0,.1),e.uv.push(Math.cos(o)*s*.06,Math.sin(o)*s*.06)}for(let i=0;i<i0;i++)for(let n=0;n<wi;n++){let s=i*wi+n,o=i*wi+(n+1)%wi;e.idx.push(s,o,s+wi,o,o+wi,s+wi)}return e},w1=e=>{let t=Wt([b1()]),r=t.attributes.position,a=new Float32Array(r.count),i=new zt(t,e.mats.thing);r.setUsage(Ar),i.frustumCulled=!1,i.receiveShadow=!0,i.visible=!1;let n=null;return i.userData.bend=(s,o)=>{if(o!==n){n=o;for(let c=0;c<r.count;c++){let l=r.getX(c)-o,h=r.getZ(c),d=Math.hypot(l,h);if(d<.01){a[c]=1;continue}let u=l/d,p=h/d,v=o*u,_=-v+Math.sqrt(Math.max(0,v*v-o*o+n0*n0)),g=Math.min(1,d/_);a[c]=1-g*g}}for(let c=0;c<r.count;c++)r.setY(c,Mc-s*a[c]);r.needsUpdate=!0},i},S1=e=>{let t=[],r=0,a=[],i=(l,h,d)=>{let u=0;for(let p of l)u+=p.pos.length/3,a.push(p);t.push([r,r+u,h,d]),r+=u};for(let l=0;l<Qa;l++)i(x1(l*Aa,!0),l,0),i([Qi(s0(l*Aa),.7,5,"#d8b070",{rough:.9})],l,1);i([Qi(s0(Qa*Aa),.7,5,"#d8b070",{rough:.9})],Qa,1);let n=Wt(a),s=n.attributes.position,o=s.array.slice(),c=new zt(n,e.mats.thing);return s.setUsage(Ar),c.frustumCulled=!1,c.receiveShadow=!0,c.visible=!1,c.userData.bend=(l,h,d)=>{let u=s.array;for(let p=0;p<t.length;p++){let v=t[p],_=v[2],g=v[3]?(_>0&&d[_-1])!==(_<Qa&&d[_])&&_>0&&_<Qa:d[_];for(let m=v[0];m<v[1];m++){let y=m*3;if(!g){u[y]=0,u[y+1]=-60,u[y+2]=0;continue}u[y]=o[y],u[y+2]=o[y+2],u[y+1]=o[y+1]-l*px(o[y]-h,o[y+2])}}s.needsUpdate=!0},c},px=(e,t)=>{let r=(Math.abs(e)-8)/48,a=(Math.abs(t)-5)/(Er-5);r=r<0?0:r>1?1:r,a=a<0?0:a>1?1:a;let i=1-r,n=1-a;return i*i*(1+r)*n*(1+.6*a)};function*mx(e){let t=(a,i)=>[Te(new Ge(1.35,1.6,Sr-3,8,18),{at:[a,(Sr-3)/2,i],each:!0,col:"#fff",rough:.5,paint:(n,s,o)=>{y1(s[0]*8+(1-s[1])*18)?(o[0]=.8,o[1]=.6,o[2]=.34):(o[0]=.5,o[1]=.012,o[2]=.028)}}),Qe(new Ge(2,2.6,1.6,12),{at:[a,.8,i]}),Qe(new st(1.7,.45,5,12),{at:[a,Sr-7,i],turn:[Br/2,0,0]})],r=(a,i,n)=>{let s=i-a,o=(a+i)/2,c=Er+6,l=[],h=Math.round(s/6.4),d=5,u=()=>(d=d*16807%2147483647,d/2147483647);for(let v=0;v<h;v++){let _=.82+u()*.3;l.push(Te(new ut(s/h-.35,1.7,c*2-1),{at:[a+(v+.5)*s/h,Sr-.9,0],col:"#b9783e",rough:.72,paint:(g,m,y)=>{let b=_*(.9+.12*Math.sin(g[2]*.8+v*2));y[0]*=b,y[1]*=b*b,y[2]*=b*b}}))}l.push(Te(new ut(s-1,3,c*2-2),{at:[o,Sr-3.2,0],col:"#4a2612",rough:.9}));for(let v of[-1,1])l.push(Qe(new Ge(.75,.75,s+.6,10),{at:[o,Sr-.4,v*c],turn:Si}),Qe(new Ge(.75,.75,c*2,8),{at:[v>0?i:a,Sr-.4,0],turn:[Br/2,0,0]})),[a,i].forEach(_=>l.push(Qe(new Ve(1.35,9,7),{at:[_,Sr-.4,v*c]})));let p=(v,_)=>{let g=Math.round(v/6.3),m=v/g;l.push(Te(new ut(v,3.4,.5),{..._(0,Sr-2.8),col:"#c4162c",rough:.85}));for(let y=0;y<g;y++){let b=-v/2+(y+.5)*m,x=_(b,Sr-6.2),L=new Ge(m*.577,.05,3.9,3,1).toNonIndexed();L.computeVertexNormals(),l.push(Te(L,{at:x.at,turn:[0,x.turn[1]+Br,0],size:[1,1,.22],col:y%2?"#f7dfb2":"#d0182e",rough:.85,glow:.12}),Qe(new Ve(.62,7,5),{at:_(b,Sr-8.4).at}),Qe(new Ve(.75,6,4),{at:_(b,Sr-2.8).at}))}};p(s,(v,_)=>({at:[o+v,_,c+.2],turn:[0,0,0]})),p(c*2,(v,_)=>({at:[a-.2,_,v],turn:[0,-Br/2,0]})),p(c*2,(v,_)=>({at:[i+.2,_,v],turn:[0,Br/2,0]}));for(let v of n)for(let _ of[-1,1]){let g=_*(c-2.2);l.push(...t(v-10,g),...t(v+10,g));for(let m=7;m<Sr-9;m+=8)l.push(Te(new Ge(.72,.72,20,7),{at:[v,m,g],turn:Si,col:"#e8b878",rough:.55}))}return l};e("tz.kule3",r(-18.5,18.5,[0]),1),yield,e("tz.varis3",r(-31.5,31.5,[-12.5,13.5]),1),yield}var gx=e=>{let t=Math.round(e),r=e-t;return t+r*(.6+1.6*r*r)},vx=Math.PI,E1=4.2,_x=.4,yx=.03,Mx=35,T1={"zipir.flip":-25,"zipir.uc":-13,"zipir.up":-28,"zipir.trapez":0},xx=-30,bx=[.46,.64,1.02],Lo=(e,t,r)=>Math.min(r,Math.max(t,e)),A1="#e8203c",wx="#9a93a8",R1=e=>{let t={x:0,y:0,dx:0,dy:0,z:0,way:0,yaw:void 0,nod:0,snap:!1,soot:0,hide:!1,hat:null,flow:!1,face:void 0},r={fly:null},a={},i=[0,0,0,0],n={on:!1,x:0,y:0,vx:0,vy:0,a:0},s={d:0,v:0,x:0,first:0,here:new Array(Qa).fill(!1),on:!1,hit:!1},o=null,c=null,l=!1,h=0,d=0,u=(A,C)=>{for(let z=0;z<A.tramps.length;z++)if(Math.abs(A.tramps[z].x-C*Aa-Aa/2)<Mx)return!0;return!1},p=A=>Math.floor(A),v=(A,C,z,F,O,B,W)=>{let k=e.things,Z=Math.max(1,Math.ceil(F/O)),te=F/Z,ae=Math.cos(z)*te,ye=-Math.sin(z)*te;for(let Ue=0;Ue<Z;Ue++)B?k.tint("tz.halat",B,A+ye*Ue,C+ae*Ue,0,0,0,z,1,te/10,1):k.put("tz.halat",A+ye*Ue,C+ae*Ue,W*(1-Ue/Z),0,0,z,1,te/10,1)},_=(A,C,z,F,O)=>{let B=e.things,W=A.px,k=A.py+.5,Z=Math.hypot(C-W,z+.5-k);B.put("tz.sopa3",C,z+.5,O),B.put("tz.yoke",W,k,0);for(let te=-7;te<=7;te+=14)v(C+te,z+.5,F,Z,11,null,O),v(W+te,k,0,e.M.top+8-k,26,null,0)},g=(A,C,z,F,O)=>{let B=z.ry-1.3,W=B/39.2,k=C+1.3,Z=_x+(O===void 0?0:Math.atan((A-e.M.eyeX)/e.M.D));e.things.put("hoop",A,k,0,0,-Z,0,W),e.fx.hoop(A,k,B*1.03,z.seed*.37,1+.6*F,O?0:-.06,Z,yx),O!==void 0&&v(A,k+42*W,0,e.M.top+8-k-42*W,20,wx)},m=(A,C,z,F)=>{let O=e.things,B=e.calm?0:1;O.put("purse",A,C,0,0,.35+.3*B*Math.sin(F*1.6+z)),O.tint("balloon",A1,A,C+28,0,0,0,.05*B*Math.sin(F*1.7+z)),O.put("cord",A,C+7,0,0,0,0,1,12.8,1)},y=(A,C,z)=>{e.things.put("tz.sicra",A,C,0),z||e.things.put("tz.bez",A,C,0)},b=(A,C,z,F,O,B)=>{e.calm||e.fx.burst("dust",A,C,z,0,F,O,B,bx)},x=(A,C)=>{let z=e.things,F=Math.floor((C.left-22)/Aa),O=Math.ceil((C.right+22)/Aa),B=s.on?s.first:1e9,W=!u(A,F-1);for(let k=F;k<=O;k++){let Z=!u(A,k),te=k*Aa,ae=k>=B&&k<B+Qa;Z&&!ae&&z.put("tz.ag3",te,0,0);let ye=Math.abs(te+74)<26||te>A.plat-16&&te<A.plat+60;Z!==W?(k>B&&k<B+Qa||z.put("tz.enine",te,0,0),ye||z.put("tz.direk3",te,0,0)):Z&&!ye&&(k%4+4)%4===2&&z.put("tz.direk3",te,0,0),W=Z}},L=(A,C,z)=>{let F=A.dead,O=F&&C[0],B=O?O.y+(O.name==="zipir.net"?-1:-2):99,W=F&&B<Ps?Math.min(11,Ps-B):-99;if(W>0&&(!s.on||Math.abs(O.x-s.x)>30)){s.on=!0,s.x=O.x,s.first=Math.floor(O.x/Aa)-4,s.d=0,s.v=0,s.hit=!1;for(let k=0;k<Qa;k++)s.here[k]=!u(A,s.first+k)}if(!s.on){c.visible=!1;return}if(W>0&&!s.hit&&(s.hit=!0,b(5,O.x,Ps+2,26,46,0)),e.calm?s.d=Math.max(0,W):(s.v+=(-620*s.d-8.5*s.v)*z,s.d+=s.v*z,s.d<W&&(s.d=W,s.v=Math.max(s.v,40))),W<0&&Math.abs(s.d)<.08&&Math.abs(s.v)<2){s.on=!1,c.visible=!1;return}c.visible=!0,c.position.x=s.first*Aa,c.userData.bend(s.d,s.x-s.first*Aa,s.here)};return{lamp:()=>74,*warm(){yield*M1(e),o=w1(e),c=S1(e),e.group.add(o,c),yield},enter(){s.on=!1,s.d=s.v=0,n.on=!1,l=!1,h=d=0,c&&(c.visible=o.visible=!1)},leave(){e.engine.key.angle=.36,c&&(c.visible=o.visible=!1)},draw(A,C,z){e.engine.key.angle=C.upright?.54:.62;let F=window.Acts.trapeze,{M:O,fx:B,hall:W}=e,k=e.things,Z=A.dead,te=!!Z&&!Z.t,ae=Z||A.done?0:C.ahead||0,ye=A.c+ae,Ue=te||e.snap,me=C.t,ge=A.fly;ae&&ge&&(Object.assign(a,ge),a.x+=ge.vx*ae,a.y+=ge.vy*ae,ge=a),Object.assign(r,A),r.c=ye,r.fly=ge;let Ee=F.pose(r),we=Ee[0];L(A,Ee,z),x(A,O),W.spot((O.left+O.right)/2,0,O.W,Er+20,.34,0);let ke=!1;for(let Me=0;Me<A.tramps.length;Me++){let Ne=A.tramps[Me];if(Ne.x<O.left-34||Ne.x>O.right+34)continue;let G=Ne.hit===void 0?9:A.t-Ne.hit,Y=G>=0&&G<.7&&!ke;y(Ne.x,-1,Y),W.spot(Ne.x,0,24,22,.75,0),Y&&(ke=!0,o.position.set(Ne.x,-1,0),o.userData.bend(e.calm?G<.05?3:0:4.6*Math.cos(G*33)*Math.exp(-G*7.5),Lo(Ne.sag||0,-11,11)))}o.visible=ke,O.left<-40&&(k.put("tz.kule3",-74,0,0),W.spot(-74,0,26,Er+14,.5,0)),O.right>A.plat-24&&(k.put("tz.varis3",A.plat+22.5,0,0),W.spot(A.plat+22.5,0,42,Er+14,.55,0),e.flag(A.plat+46,Sr,-24));let De=Math.round(A.goal/A.metre);for(let Me=0,Ne=0;Me<De/10&&Ne<2;Me++){let G=Me*10*A.metre;if(G<O.left-20||G>O.right+20)continue;let Y=!0;for(let he=0;he<A.tramps.length;he++)Math.abs(A.tramps[he].x-G)<42&&(Y=!1);Y&&De-Me*10>0&&(e.signs(Ne++,De-Me*10,G,0,Er+22),W.spot(G,Er+22,13,6,.6,0))}let Ye=Ue||A.done?0:Z?Z.fly?1:0:ge?1:Lo((Math.abs(A.snap[0])+Math.abs(A.snap[1])-1)/14,0,1);d=Ue||e.cut?0:d+(Ye-d)*Math.min(1,z*30);for(let Me=0;Me<A.rings.length;Me++){let Ne=A.rings[Me];if(Ne.x<O.left-34||Ne.x>O.right+34)continue;let G=Ne.lit&&A.t-Ne.lit<.35?1-(A.t-Ne.lit)/.35:0;g(Ue?p(Ne.x):Ne.x,Ue?Math.round(Ne.y):Ne.y,Ne,G,!!Z)}for(let Me=0;Me<A.bags.length;Me++){let Ne=A.bags[Me];Ne.got||Ne.x<O.left-24||Ne.x>O.right+24||m(Ne.x,Ne.y+(e.calm?0:1.2*Math.sin(me*2.2+Ne.seed)),Ne.seed,me)}for(let Me=0;Me<A.bars.length;Me++){let Ne=A.bars[Me];if(Ne.px<O.left-72||Ne.px>O.right+72)continue;let G=F.barX(Ne,ye),Y=F.barY(Ne,ye),he=Me===A.on?1:Lo((74-Math.hypot(G-we.x,Y-we.y-13))/26,0,1);_(Ne,Ue?p(G):G,Ue?Math.round(Y):Y,F.angle(Ne,ye),-E1*d*he)}if(A.on>=0&&A.bars[A.on+1]){let Me=A.bars[A.on+1],Ne=F.barX(Me,ye),G=Ne-O.right+4;if(G>0){let Y=.92+.04*Math.min(8,2+G/8),he=e.calm?0:Math.sin(me*7)*.9;k.put("tz.ok3",O.right-6.6*Y+he-.6,F.barY(Me,ye)+.5,14,0,0,0,Y)}A.dots&&C.phase==="play"&&F.turnRate(A.bars[A.on],ye)>=.35&&S(F,r,ye)}let ue=we.name,oe=ue==="zipir.trapez",ve=Z&&!Z.fly&&Z.t?-25:T1[ue]===void 0?xx:T1[ue];t.x=we.x,t.y=we.y-ve,t.dy=ve,t.dx=0,t.snap=te||l&&!Z,l=!!Z,t.soot=we.soot?1:0,t.hide=C.blink&&!Z,t.flow=!1,t.hat=null,t.way=0,t.yaw=void 0,t.nod=0,t.face=void 0,t.z=E1*d;let Ce=we.frame;if(te)t.x=p(we.x),t.y=Math.round(we.y)-ve,t.soot=Z.pose[0].soot?1:0;else if(oe&&!Ue){let Me=A.bars[A.on];t.flow=!0,Ce=gx(Lo((F.angle(Me,ye)-F.turnRate(Me,ye)*.1)*12/vx,-4,4)+4),t.nod=.1*Math.sin(F.angle(Me,ye))}if(Z?f(Z,we,z):n.on=!1,A.done?M(A,we,z,Ce):(h=0,e.zipir.pose(ue,Ce,t)),t.soot&&Z.t&&Z.t<2.6)for(let Me=0;Me<5;Me++){let Ne=(A.t*.9+Me*.2)%1;B.puff(we.x+Math.sin(Me*2.1+Ne*4)*4-Ne*3,we.y+12+Ne*24,3,Me*.31,3+Ne*7,.6*(1-Ne)*Math.min(1,Ne*6),.16,.15,.17)}},event(A,C){return A==="catch"?(b(5,C.x,C.y+2,12,22,20),!0):A==="bounce"||A==="toss"?(b(6,C.x,Mc+1,22,40,10),!0):A==="land"?(b(7,C.x,Sr+1,16,44,30),!0):A==="release"?(b(2,C.x,C.y,8,12,10),!0):!1},figure(A,C,z){let F=e.things;switch(z=z||{},o.visible=c.visible=!1,A){case"sopa":return F.put("tz.sopa3",0,.5,0),!0;case"kese":return F.put("purse",0,0,0),!0;case"balon":return F.tint("balloon",A1,0,21,0),!0;case"cember":return g(0,0,{ry:z.ry||36,seed:0},0,void 0),!0;case"kule":return F.put("tz.kule3",0,-Sr,0),!0;case"trambolin":return z.low?!1:(y(0,0,C%3!==0),C%3&&(o.visible=!0,o.position.set(0,0,0),o.userData.bend(C%3===1?5:-3,z.at||0)),!0);default:return!1}}};function S(A,C,z){let F=C.bars[C.on],O=A.outcome(C,C.on,z),B=A.letGo(F,z),W=O?O.t:.6,k=0;for(let Z=.09;Z<W;Z+=.085){let te=B.x+B.vx*Z,ae=B.y-10+B.vy*Z-215*Z*Z;O?e.things.tint("tz.inci","#ffc04a",te,ae,-7,0,0,0,1.22+(e.calm?0:.12*Math.sin(e.time.value*9-k))):e.things.tint("tz.inci","#7d6f9c",te,ae,-7,0,0,0,.72),k++}}function f(A,C,z){if(!e.zipir.POSES[C.name.slice(6)][0].bare){n.on=!1;return}n.on||(n.on=!0,n.x=C.x-2,n.y=C.y+26,n.vx=38,n.vy=46,n.a=.1);let O=Ps+1.5-(s.on?s.d*.6:0);n.vy=Math.max(-150,n.vy-420*z),n.y+=n.vy*z,n.x+=n.vx*z,n.y<=O?(n.y=O,n.vy=n.vy<-40?-n.vy*.35:0,n.vx*=.86,n.a+=(1.25-n.a)*Math.min(1,9*z)):n.a+=(e.calm?0:3.4)*z,i[0]=n.x-C.x,i[1]=n.y-C.y,i[2]=5,i[3]=n.a,t.hat=i}function M(A,C,z,F){let O=A.done,B=O.x>=A.plat+25.5;h=B?h+z:0;let W=Lo((h-.1)*3.2,0,1),k=W*W*(3-2*W);if(t.way=-1.25*k,B&&(t.yaw=.82-.7*k),t.dx=-3*k,B&&O.t>1.2){let Z=(O.t-1.2)*.42%1;Z>.1&&Z<.42?e.zipir.pose("zipir.bow",Z<.16||Z>.36?1:0,t):Z>.5?e.zipir.pose("zipir.wave",O.t*5,E(t)):e.zipir.pose("zipir.cheer",O.t*5,t)}else e.zipir.pose(C.name,F,t);e.hall.spot(C.x,0,10,8,.5,Sr+.2)}function E(A){return A.face="glad",A}};var ei=Math.PI,Po=(e,t,r)=>Math.min(r,Math.max(t,e));var Sx=17,C1=e=>({*warm(){yield*e.warmPart("lion")},get cat(){return e.part("lion").api.cat},back(){let t=e.part("lion"),r=t.api.cat;r.group.parent!==t.group&&t.group.add(r.group),r.sleep()}}),N1=e=>{let t=C1(e),r={x:0,y:0,z:0,way:0,yaw:void 0,dx:0,dy:0,turn:0,face:void 0},a={x:0,y:0,dx:0,dy:0,way:0,yaw:void 0},i=0,n=0,s=(o,c,l,h,d)=>{r.pose="zipir."+o,r.f=c,r.x=l,r.y=h,r.back=d,r.turn=0};return{*warm(){yield*t.warm();let o=Math.floor,c=[.62,.016,.03],l=[.93,.8,.58],h=[.02,.09,.42];e.things.add("playball",[Te(new Ve(10,60,20),{col:"#fff",rough:.34,turn:[ei/2,0,0],paint:(d,u,p)=>{let v=Math.atan2(d[2],d[0])/ei*3+6,_=Math.hypot(d[0],d[2]),g=_<3.1?h:o(v)%2?c:l,m=.86+.14*Math.min(1,Math.abs(v-Math.round(v))*_*1.6);p[0]=g[0]*m,p[1]=g[1]*m,p[2]=g[2]*m}}),Qe(new st(3.1,.32,6,26),{at:[0,0,9.5]}),Qe(new st(3.1,.32,6,26),{at:[0,0,-9.5]}),Qe(new Ve(.95,10,8),{at:[0,0,9.95],size:[1,1,.5]})],2),yield},enter(o,c){t.cat.wear(c.costume||"klasik"),e.group.add(t.cat.group),i=0,n=0},draw(o,c,l){let h=t.cat;if(h.begin(),c.empty){h.end();return}let d=e.calm?8.5:c.t0||0,u=d%Sx,p=Math.min(e.M.W/2,c.hero)-14,v=Math.min(p,66)*.62,_=-c.hero-26,g=e.things,m=(E,A,C,z)=>E+(A-E)*z+4*C*z*(1-z),y="stand",b=Math.floor(d*1.2)%5===4?1:0,x=0,L=null,S=0;u>2.5&&u<3.3?y="shock":u>7.6&&u<7.9?y="land":u>9.7&&u<11.1?y="yawn":u>=11.1&&u<15.4&&(y="sit",b=Math.floor(d*.8)%3===0?1:0);let f=-v,M=0;if(u<2.3){let E=_+(f-_)*u/2.3;L=E,s("walk",Math.floor(u*9),E,20.4)}else if(u<3.4){let E=Po((u-2.45)/.85,0,1);L=f-Math.max(0,u-2.45)*40,E<=0?s("crouch",0,f,20):(s(E<.12?"up":E<.8?"flip":"down",Math.floor((E-.12)*11),f+(v+8-f)*E,m(20,0,52,E)),S=1)}else if(u<5.4)L=f-(u-2.45)*40,M=1,s(u<3.55?"crouch":u<4.6?"bow":"cheer",Math.floor(u*5),v+8,0);else if(u<6.6)s("run",Math.floor(u*10),v+8+(u-5.4)*8,0);else if(u<7.6){let E=v+8+9.6+5,A=Po((u-6.9)/.7,0,1);x=1,s(A<=0?"run":A<.5?"up":"down",Math.floor(u*11),E-5-(u<6.9?(u-6.6)*16:4.8)-(E-6.8)*A,m(0,25,30,A))}else if(u<9.7)M=.5,s("cheer",Math.floor(u*5),-3,25);else if(u<11.1)s("ride",0,-4,18);else if(u<11.5){let E=(u-11.1)/.4;s("tumble",Math.floor(E*4),-4-23*E,m(18,0,6,E))}else u<13.3?(M=.4,s("sit",Math.floor(u*3),-27,0)):u<14.4?s("sulk",Math.floor(u*3),-27,0):(x=1,s("run",Math.floor(u*11),-27-(u-14.4)*Math.max(52,(-27-_)/2.5),0));i+=Po((x?-ei:M===1?-.9:0)-i,-11*l,11*l),l||(i=x?-ei:0),n+=(M-n)*Math.min(1,l*7),r.way=i,r.yaw=i<-1.7?-.45:M||n>.05?.62+.35*n:void 0,r.z=u<6.6?15:u<7.6?15*(1-Po((u-6.9)/.7,0,1)):u<11.1?0:15*Po((u-11.1)/.4,0,1),r.hide=!1,e.zipir.pose(r.pose,r.f,r),L!==null&&L>e.M.left-12&&(g.put("playball",L,10,15,0,0,-L/10),e.hall.spot(L,15,10,8,.65,0)),a.x=4,a.yaw=y==="sit"||y==="yawn"?void 0:.72+(e.calm?0:.12*Math.sin(d*.7)),h.pose("minnos."+y,b,a),e.shade(3,0,27,0),r.z>8&&e.shade(r.x,r.y,9,r.z),h.end()},leave(){t.back()}}},Ra=17,Io=9,xc=-21,L1=e=>{let t=C1(e),r={x:0,y:0,z:0,way:0,dx:0,dy:0,yaw:.1},a={x:0,y:0,z:0,dx:0,dy:0,way:0,yaw:.35},i=null,n=0,s=null,o=[],c=0,l=9;return{*warm(){yield*t.warm();let h=new At(jr([[.02,0],[Ra+1.5,0],[Ra+1.5,1.2],[Ra,2],[Ra-.6,7],[Ra+.6,8.2],[Ra+.2,Io],[Ra-2,Io],[.02,Io]],40),64),d=[Te(h,{col:"#fff",rough:.5,paint:(u,p,v)=>{let _=Math.hypot(u[0],u[2]),g=Math.atan2(u[2],u[0])/ei*8,m=null;if(u[1]>Io-.2&&_<Ra-1.6){let y=.78+.22*Math.sin(_*2.1+Math.sin(g)*.6),b=_<5?0:Math.floor(g/2+14)%2;v[0]=(b?.62:.86)*y,v[1]=(b?.05:.56)*y,v[2]=(b?.05:.2)*y;return}m=Math.floor(g+28)%2?[.6,.014,.03]:[.92,.76,.5],v[0]=m[0],v[1]=m[1],v[2]=m[2]}}),Qe(new st(Ra+.7,.75,8,64),{at:[0,8.4,0],turn:[ei/2,0,0]}),Qe(new st(Ra+1.3,.8,8,64),{at:[0,.9,0],turn:[ei/2,0,0]})];for(let u=0;u<8;u++){let p=(u+.5)/8*2*ei;d.push(Te(new Ve(1.05,10,8),{at:[Math.cos(p)*(Ra+.2),4.9,Math.sin(p)*(Ra+.2)],col:"#ffd890",glow:2.6}))}e.things.add("turntable",d,1),yield},enter(h,d){i=d.costume||"klasik",t.cat.wear(i),e.group.add(t.cat.group),n=-.9,s=null,o=(d.all||[]).slice(),c=0,l=9},draw(h,d,u){let p=t.cat,v=d.costume||"klasik";if(v!==i&&(i=v,e.zipir.wear(v),p.wear(v),l=0,c=0,e.calm||e.fx.burst("star",16,xc,30,10,12,64,0,[1,.72,.2])),c+=u,c>.7&&(s||o.length)){if(!s){let g=o.shift();s=(function*(){yield*e.zipir.sew(g),yield*p.sew(g)})()}s.next().done&&(s=null)}l+=u,p.begin(),e.calm||(n-=u*.55);let _=l<.5&&!e.calm?13*Math.sin(l/.5*ei):0;e.things.put("turntable",xc,0,4,0,n,0),e.hall.spot(xc,4,23,21,.62,0),r.x=xc,r.y=Io+_,r.z=4,r.way=n,e.zipir.pose(d.closed?"zipir.sulk":_?"zipir.up":l<1.7?"zipir.cheer":d.t%9>7?"zipir.wave":"zipir.stand",Math.floor(d.t*4),r),a.x=21,a.way=-ei+.5,a.yaw=-.75+(e.calm?0:.1*Math.sin(d.t*.9)),p.pose(d.closed?"minnos.stand":"minnos.sit",d.t%5>4.6?1:0,a),e.shade(21,0,21,0),p.end()},leave(){s=null,t.back()}}};var o0={lion:Op,balls:Hp,rope:r1,horse:_1,trapeze:R1,baslik:N1,kostum:L1},O1=(e,t,r)=>Math.min(r,Math.max(t,e)),at=null,ft=null,tn=!1,rn=!1,en=[],Is=null,Gr=null,an=null,Ds=0,h0=0,P1=!1,I1=0,nn=[],z1=null,l0=0,kr={};function*Ex(){let e=at.T;for(let a of["noise","strands","brush","yarn","sawdust"])e[a]=Mu[a](),yield;e.front=yu(),yield,e.view=cp(),yield;let t=at.mats;t.thing=mu(e),t.toy=mu,t.plush=jf,t.wool=qf,t.visage=Yf;let r=at.hall=yield*tp(e,ft.M);ft.behind.add(r.back),ft.scene.add(r.front),at.towns=hp(r,ft),at.towns.set(h0),yield,at.fx=up(e.noise),ft.scene.add(at.fx.mesh),at.things=fp(t.thing),ft.scene.add(at.things.group),yield*pp(at.things),z1=at.signs=mp(at.things),yield,at.zipir=yield*Pp(at),ft.scene.add(at.zipir.group),yield,at.folk=yield*yp(at),yield,yield*Tx(),at.folk.use((...a)=>(Us||(Us=Pu(at,kr,k1,G1)),Us.probe(...a))),tn=!0}function*Tx(){if(Do.blind===2)return;let e=ft.R;Ax(0),l0=0;let t=()=>{l0++};if(e.setRenderTarget(null),e.extensions.has("KHR_parallel_shader_compile")){e.compileAsync(ft.scene,ft.cam).then(t,t),e.compileAsync(ft.behind,ft.cam).then(t,t);let r=performance.now()+6e3;for(;l0<2&&performance.now()<r;)yield"wait"}u0()}var D1=null,bc=[],Ax=e=>{ft.drape.uniforms.shut.value=e},U1={},Rx=e=>{let t=e.material;if(!e.isMesh||e.customDepthMaterial||Array.isArray(t)||t.alphaTest||t.alphaMap)return;let r=(e.isInstancedMesh?e.instanceColor?"colours":"many":"one")+(e.isSkinnedMesh?"bones":"");e.customDepthMaterial=U1[r]||(U1[r]=new ou)},u0=()=>{if(Do.blind===2)return;D1||(D1=new ur(8,8)),bc.length=0;let e=a=>{Rx(a),a.visible||(bc.push(a),a.visible=!0),a.isInstancedMesh&&!a.count&&(a.count=1,a.userData.one=!0)},t=an||{x:0,hero:34,ground:270,sky:270,unit:2,upright:!0,t:0,state:null};ft.size(...ft.size2[0]>1?ft.size2:[390,844]),ft.aim(t),at.hall.follow(t),ft.scene.traverse(e),ft.behind.traverse(e),ft.render({curtain:1});for(let a of bc)a.visible=!1;let r=a=>{a.userData.one&&(a.count=0,a.userData.one=!1)};ft.scene.traverse(r),bc.length=0};function*c0(e){let t=kr[e];if(!t||t.warm)return;at.things.owner=e,t.group=t.group||new nr,at.group=t.group;let r=t.api.warm&&t.api.warm();if(r)for(;;){at.things.owner=e,at.group=t.group;let a=r.next();if(at.things.owner="kit",a.done)break;yield}at.things.owner="kit",t.warm=!0}var F1=(e,t,r,a)=>{let i=at.things;i.put("pole",e,t,r);let n=[6.6,6.2,5.4,4.4,3],s=mr.value,o=e+.6,c=t+29.6,l=0;for(let h=0;h<5;h++){l=at.calm?-.05:.16*Math.sin(s*5.2-h*.9)*(.4+h*.2)-.05;let d=at.calm?.1:.3*Math.sin(s*4.1-h*1.1);i.tint("cloth",h%2?"#fff1d6":"#d8162c",o,c,r,0,d,l,1,n[h],1),o+=Math.cos(l)*3.6*Math.cos(d),c+=Math.sin(l)*3.6}},Cx={flag:F1,podium(e,t,r){at.things.put("podium",e,t||0,0),at.hall.spot(e,0,42,38,.6,t||0),(!r||r.flag!==!1)&&F1(e+25,(t||0)+11.6,-13)},shade(e,t,r,a){let i=O1(1-t/90,0,1);at.hall.spot(e,a||0,r*(.75+.25*i),10,.62*i*i,0)}},wc=(e,t,r)=>{let a=ft.M;for(let i=0;i<t&&nn.length<12;i++){let n=Math.sin((mr.value+i)*91.7)*.5+.5,s=Math.sin((mr.value*3+i)*57.3)*.5+.5;nn.push({name:e,x:a.left+(r===void 0?n*a.W:r+n*60),y:a.floor+62+s*30,z:-40,vx:(an&&an.state&&an.state.speed||60)*.6+(s-.5)*60,vy:40+n*50,vz:62+s*26,t:-i*.07-s*.1,s:n})}},Nx=e=>{for(let t=nn.length;t--;){let r=nn[t];if(r.t+=e,r.t<0)continue;if(r.t>3){nn.splice(t,1);continue}let a=ft.M.floor+(r.name==="rose"?2:1.1),i=r.y<=a+.01&&r.vy<=0;i||(r.vy-=230*e,r.x+=r.vx*e,r.y=Math.max(a,r.y+r.vy*e),r.z=Math.min(44,r.z+r.vz*e));let n=i?0:r.t*9;at.things.put(r.name,r.x,r.y,r.z,0,r.s*6+n*.3,r.name==="rose"&&i?1.62:n,Math.min(1,(3-r.t)*3))}},Lx={perfect:"proud",near:"afraid",bag:"glad",trick:"glad",record:"proud",life:"glad"},Px=(e,t)=>{if(!at||!at.hall||!at.fx)return;t=t||{},at.hall.event(e,t);let r=at.fx,a=an&&an.state&&an.state.speed||90,i=Gr&&Gr.api;if(i&&i.event&&i.event(e,t))return;let n=Lx[e];switch(n&&at.zipir.feel(n,e==="near"?.7:1.1),e){case"act":r.clear(),nn.length=0,at.zipir.feel(null,0);break;case"jump":case"bounce":r.burst("dust",5,t.x-8,t.y,4,26,60,a*.2);break;case"land":r.burst("dust",8,t.x,t.y,4,40,80,a*.3);break;case"perfect":r.burst("star",12,t.x,t.y,0,6,74,a,[1,.66,.16]),(t.chain===3||t.chain>3&&t.chain%4===0)&&wc("rose",3);break;case"near":r.burst("star",6,t.x,t.y+14,0,6,52,a,[1,.36,.5]);break;case"trick":r.burst("star",8,t.x,t.y+10,0,6,60,a,[.36,.95,.7]);break;case"bag":r.throw("coin",11,t.x,t.y,6,95,a);break;case"record":case"life":wc("rose",5);break;case"finish":wc("rose",7),r.throw("paper",90,t.x+26,ft.M.floor+120,170,-16,0);break;case"fall":r.burst("dust",9,t.x+8,Math.max(0,t.y-12),6,30,70,20),wc("slipper",t.lives===0?3:1,ft.M.W*.4);break;case"again":r.clear(),nn.length=0;break}},Ix=(e,t,r)=>{let a=kr[e];return!tn||rn||!a||!a.warm?!1:(Gr&&Gr!==a&&B1(e),r.town!==void 0&&(h0=r.town),at.towns.set(h0),Gr!==a&&(Gr=a,ft.scene.add(a.group),at.group=a.group),at.hall.set(null),a.api.enter&&a.api.enter(t,r),at.zipir.wear(r.costume||"klasik"),nn.length=0,at.fx.clear(),Ds=-1,ft.again(),a.primed||(a.primed=!0,u0()),!0)},B1=e=>{if(!Gr)return;let t=Gr;Gr=null,t.api.leave&&t.api.leave(),ft.scene.remove(t.group);let r=Object.keys(kr).find(a=>kr[a]===t);r!==e&&(at.things.sleep(r),t.group.traverse(a=>{a.geometry&&a.geometry.dispose(),a.skeleton&&a.skeleton.boneTexture&&(a.skeleton.boneTexture.dispose(),a.skeleton.boneTexture=null)}),t.primed=!1)},Dx=(e,t)=>{if(!tn||rn||!Gr)return!1;an=t,at.cut=Ds<0||P1&&!e.dead||e.x<I1-40,P1=!!e.dead,I1=e.x;let r=Ds<0||t.t<Ds?0:Math.min(.05,t.t-Ds);Ds=t.t,mr.value=t.t;let{hall:a,fx:i,things:n}=at;at.dt=r,at.calm=!!t.calm,at.view=t,t.lamp=Gr.api.lamp?Gr.api.lamp(t):0,ft.size(t.wide,t.high),ft.aim(t),a.begin(),n.begin(),i.begin(),a.follow(t),at.towns.step(t.t,t.calm),at.zipir.begin(),a.U.beat.value=t.beat===void 0?t.t*2.2:t.beat,Gr.api.draw(e,t,r);let s=window.Acts[t.act];if(s&&s.signs!==!1){let c=0,l=ft.M;for(let h=0;h<=Math.round(e.goal/e.metre/10)&&c<2;h++){let d=h*10*e.metre+(s.signAt||0);if(d<l.left-26||d>l.right+26)continue;let u=Math.round(e.goal/e.metre)-h*10;u>0&&(z1(c++,u,d,0,-23),a.spot(d,-23,11,5,.4,0))}}Nx(r),i.live(r,ft.M.floor),at.zipir.end(),i.end(),n.end(),a.end();let o=ft.fires(i.fires,t.t);return a.glow(0,o),a.glow(1,i.fires[1]),a.heads(o?.35*o[3]*O1(1-Math.abs(o[0]-ft.M.hero)/160,0,1):0),Do.blind||(ft.render(t),t.phase==="play"&&ft.ease(t.real||0)),!0},Do={set snap(e){at.snap=e},VERSION:1,blind:!1,TOWNS:Yl.map(e=>e.id),get ready(){return tn&&!rn},get lost(){return rn},get slow(){return!!ft&&ft.slow},set slow(e){ft&&(ft.slow=e)},get now(){return Gr?Object.keys(kr).find(e=>kr[e]===Gr):null},get kit(){return at},get engine(){return ft},start(e,t){if(ft)return!0;try{ft=Zf(e,t)}catch{return ft=null,!1}at={T:{},mats:{},engine:ft,scene:ft.scene,M:ft.M,time:mr,dt:0,calm:!1,BAY:Xt,Color:Ze,...Cx},at.part=r=>kr[r],at.warmPart=c0;for(let r in o0)o0[r]&&(kr[r]={api:o0[r](at),warm:!1,primed:!1,group:null});e.addEventListener("webglcontextlost",r=>{r.preventDefault(),rn=!0}),e.addEventListener("webglcontextrestored",()=>{en.unshift(Ux())}),en=[Ex()];for(let r in kr)en.push(c0(r));return!0},work(e){let t=performance.now()+e;for(;Is||en.length;){Is||(Is=en.shift());let r=Is.next();if(r.done)Is=null;else if(r.value==="wait")return!1;if(performance.now()>=t)break}return!Is&&!en.length},want(e){if(!kr[e]||kr[e].warm)return;let t=c0(e);tn?en.unshift(t):en.splice(1,0,t)},has:e=>!!kr[e],can:e=>tn&&!rn&&!!kr[e]&&kr[e].warm,enter:Ix,draw:Dx,leave:()=>B1(null),event:Px,portrait:e=>tn&&!rn?at.folk.portrait(e):null,info(){let e=ft.R.info;return{calls:e.render.calls,triangles:e.render.triangles,points:e.render.points,programs:e.programs.length,geometries:e.memory.geometries,textures:e.memory.textures,sharp:ft.sharp,texels:Fx()}},gap(e,t,r,a,i,n,s,o,c,l){if(!tn||!Gr)return NaN;let h=0,d=(v,_)=>{h<Ln.length&&(Ln[h][0]=v,Ln[h++][1]=_)};if(d(s,o),c)for(let v=0;v+1<c.length;v+=2)d(c[v],c[v+1]);if(!l){for(let v in at.things.many){let _=at.things.many[v];if(!_.count||!_.visible)continue;let g=_.geometry;g.boundingBox||g.computeBoundingBox();let m=g.boundingBox,y=(m.min.x+m.max.x)/2,b=(m.min.y+m.max.y)/2,x=(m.min.z+m.max.z)/2,L=m.max.x-y,S=m.max.y-b,f=m.max.z-x,M=_.instanceMatrix.array;for(let E=0;E<_.count;E++){let A=E*16,C=Math.abs(M[A])*L+Math.abs(M[A+4])*S+Math.abs(M[A+8])*f,z=M[A]*y+M[A+4]*b+M[A+8]*x+M[A+12];if(C<2.4||z+C<e||z-C>t)continue;let F=M[A+1]*y+M[A+5]*b+M[A+9]*x+M[A+13],O=Math.abs(M[A+1])*L+Math.abs(M[A+5])*S+Math.abs(M[A+9])*f;d(F-O,F+O)}}for(let v of at.fx.fires){let _=v[2]?v[2]*.42+8:7;v[0]+_<e||v[0]-_>t||(v[2]?d(v[1]-v[2]-6,v[1]+v[2]+19):d(v[1]-4,v[1]+17))}for(let v of ca.all){let _=v.group,g=1e9,m=-1e9,y=1e9,b=-1e9;if(_.scale.x>.01){for(;_.parent;)_=_.parent;if(_===ft.scene){v.group.updateWorldMatrix(!0,!0);for(let x of v.bones){let L=x.matrixWorld.elements;L[12]<g&&(g=L[12]),L[12]>m&&(m=L[12]),L[13]<y&&(y=L[13]),L[13]>b&&(b=L[13])}m+4<e||g-4>t||d(y-2,b+4)}}}}let u=NaN,p=v=>{if(v<i||v+a>n)return;for(let g=0;g<h;g++)if(v<Ln[g][1]&&v+a>Ln[g][0])return;(v>=r?v-r:(r-v)*1.6)>=Math.abs(u===u?u>=r?u-r:(r-u)*1.6:1e9)||(u=v)};if(p(Math.min(n-a,Math.max(i,r))),u===u)return u;for(let v=0;v<h;v++)p(Ln[v][1]+1),p(Ln[v][0]-a-1);return u},programs:()=>ft.R.info.programs.map(e=>e.name+" "+e.cacheKey.slice(0,60)+" x"+e.usedTimes)},Ln=Array.from({length:90},()=>[0,0]),k1=()=>{at.hall.begin(),at.things.begin(),at.fx.begin(),at.zipir.begin(),at.dt=0},G1=()=>{at.zipir.end(),at.fx.end(),at.things.end(),at.hall.end()},Us=null;for(let e of["probe","compare","sketch","scene"])Do[e]=(...t)=>(Us||(Us=Pu(at,kr,k1,G1)),Us[e](...t));function*Ux(){ft.mirror(),yield,u0(),rn=!1}var Fx=()=>{let e=new Set,t=0,r=a=>{if(!a||!a.isTexture||e.has(a)||!a.image)return;e.add(a);let i=a.image.width||0,n=a.image.height||0,s=a.type===1016?8:4;t+=i*n*s*(a.generateMipmaps?1.33:1)};for(let a of fs)r(a);return r(ft.scene.environment),ft.key.shadow.map&&r(ft.key.shadow.map.texture),Math.round(t/1024)};window.Uc=Do;})();
