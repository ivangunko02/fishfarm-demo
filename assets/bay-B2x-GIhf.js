import{_ as e,c as t,d as n,f as r,g as i,h as a,i as o,m as s,n as c,o as l,p as u,r as d,s as f,u as p}from"./App-gBI0bkLo.js";import{t as m}from"./index-CHTJlwFR.js";var h=`attached`,g=1e3,_=1001,v=1002,y=1003,b=1004,x=1005,S=1006,C=1007,w=1008,T=1009,E=1010,D=1011,O=1012,k=1013,A=1014,j=1015,M=1016,N=1017,ee=1018,P=1020,te=35902,ne=35899,F=1021,re=1022,I=1023,L=1026,R=1027,ie=1028,ae=1029,oe=1030,se=1031,ce=1033,le=33776,ue=33777,z=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,ge=36196,_e=37492,ve=37496,ye=37488,be=37489,xe=37490,Se=37491,Ce=37808,we=37809,Te=37810,Ee=37811,et=37812,tt=37813,nt=37814,B=37815,rt=37816,it=37817,at=37818,V=37819,ot=37820,H=37821,st=36492,ct=36494,lt=36495,ut=36283,dt=36284,ft=36285,pt=36286,mt=2300,ht=2301,gt=2302,_t=2303,vt=2400,yt=2401,bt=2402,xt=2500,St=3200,Ct=`srgb`,wt=`srgb-linear`,Tt=`linear`,Et=`srgb`,en=7680,tn=35044,nn=35048,rn=2e3;function an(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function on(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function cn(){let e=sn(`canvas`);return e.style.display=`block`,e}var ln={};function un(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function fn(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pn(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mn(...e){let t=e.join(` `);t in ln||(ln[t]=!0,fn(...e))}function hn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yn=1234567,bn=Math.PI/180,xn=180/Math.PI;function Sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+`-`+vn[t&255]+vn[t>>8&255]+`-`+vn[t>>16&15|64]+vn[t>>24&255]+`-`+vn[n&63|128]+vn[n>>8&255]+`-`+vn[n>>16&255]+vn[n>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function Cn(e,t,n){return Math.max(t,Math.min(n,e))}function wn(e,t){return(e%t+t)%t}function Tn(e,t,n){return(1-n)*e+n*t}function En(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function er(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tr(e,t){if(t.constructor===Float32Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nr(e,t){if(t.constructor===Float32Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var rr={DEG2RAD:bn,RAD2DEG:xn,generateUUID:Sn,clamp:Cn,euclideanModulo:wn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tn,damp:function(e,t,n,r){return Tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yn=e);let t=yn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bn},radToDeg:function(e){return e*xn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:En,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:fn(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nr,denormalize:tr},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:fn(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this.z=Cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this.z=Cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new W,or=new ir,sr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cr.makeScale(e,t)),this}rotate(e){return mn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cr.makeRotation(-e)),this}translate(e,t){return mn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cr=new sr,lr=new sr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new sr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dr=function(){let e={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wt]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:r,transfer:Et,toXYZ:lr,fromXYZ:ur,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),e}();function fr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mr,hr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=sn(`canvas`)),mr.width=e.width,mr.height=e.height;let t=mr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fr(t[e]/255)*255):t[e]=fr(t[e]);return{data:t,width:e.width,height:e.height}}return fn(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gr=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vr(r[t].image)):e.push(vr(r[t]))}else e=vr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(fn(`Texture: Unable to serialize Texture.`),{})}var yr=0,br=new W,xr=class e extends _n{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_,i=_,a=S,o=w,s=I,c=T,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=Sn(),this.name=``,this.source=new _r(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){fn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?fn(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case g:e.x-=Math.floor(e.x);break;case _:e.x=e.x<0?0:1;break;case v:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case g:e.y-=Math.floor(e.y);break;case _:e.y=e.y<0?0:1;break;case v:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null,xr.DEFAULT_MAPPING=300,xr.DEFAULT_ANISOTROPY=1;var Sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this.z=Cn(this.z,e.z,t.z),this.w=Cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this.z=Cn(this.z,e,t),this.w=Cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:S,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sr(0,0,e,t),this.scissorTest=!1,this.viewport=new Sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:S,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wr=class extends Cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Er=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ei=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ti.setFromMatrixColumn(e,0).length(),i=1/ti.setFromMatrixColumn(e,1).length(),a=1/ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ri,e,ii)}lookAt(e,t,n){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ai.crossVectors(n,si),ai.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ai.crossVectors(n,si)),ai.normalize(),oi.crossVectors(si,ai),r[0]=ai.x,r[4]=oi.x,r[8]=si.x,r[1]=ai.y,r[5]=oi.y,r[9]=si.y,r[2]=ai.z,r[6]=oi.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ti.set(r[0],r[1],r[2]).length(),o=ti.set(r[4],r[5],r[6]).length(),s=ti.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ni.copy(this);let c=1/a,l=1/o,u=1/s;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=l,ni.elements[5]*=l,ni.elements[6]*=l,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ti=new W,ni=new ei,ri=new W(0,0,0),ii=new W(1,1,1),ai=new W,oi=new W,si=new W,ci=new ei,li=new ir,ui=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:fn(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ci.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ci,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return li.setFromEuler(this),this.setFromQuaternion(li,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER=`XYZ`;var di=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fi=0,pi=new W,mi=new ir,hi=new ei,gi=new W,_i=new W,vi=new W,yi=new ir,bi=new W(1,0,0),xi=new W(0,1,0),Si=new W(0,0,1),Ci={type:`added`},wi={type:`removed`},Ti={type:`childadded`,child:null},Ei={type:`childremoved`,child:null},ea=class e extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=Sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ui,r=new ir,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ei},normalMatrix:{value:new sr}}),this.matrix=new ei,this.matrixWorld=new ei,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(bi,e)}rotateY(e){return this.rotateOnAxis(xi,e)}rotateZ(e){return this.rotateOnAxis(Si,e)}translateOnAxis(e,t){return pi.copy(e).applyQuaternion(this.quaternion),this.position.add(pi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bi,e)}translateY(e){return this.translateOnAxis(xi,e)}translateZ(e){return this.translateOnAxis(Si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gi.copy(e):gi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_i,gi,this.up):hi.lookAt(gi,_i,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),mi.setFromRotationMatrix(hi),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(pn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):pn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wi),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,e,vi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,yi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ea.DEFAULT_UP=new W(0,1,0),ea.DEFAULT_MATRIX_AUTO_UPDATE=!0,ea.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ta=class extends ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},na={type:`move`},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(na)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aa={h:0,s:0,l:0},oa={h:0,s:0,l:0};function sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dr.workingColorSpace){return this.r=e,this.g=t,this.b=n,dr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dr.workingColorSpace){if(e=wn(e,1),t=Cn(t,0,1),n=Cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sa(i,r,e+1/3),this.g=sa(i,r,e),this.b=sa(i,r,e-1/3)}return dr.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(t){t!==void 0&&parseFloat(t)<1&&fn(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:fn(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);fn(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=ia[e.toLowerCase()];return n===void 0?fn(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return dr.workingToColorSpace(ca.copy(this),e),Math.round(Cn(ca.r*255,0,255))*65536+Math.round(Cn(ca.g*255,0,255))*256+Math.round(Cn(ca.b*255,0,255))}getHexString(e=Ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dr.workingColorSpace){dr.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dr.workingColorSpace){return dr.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=Ct){dr.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(oa);let n=Tn(aa.h,oa.h,t),r=Tn(aa.s,oa.s,t),i=Tn(aa.l,oa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new G;G.NAMES=ia;var la=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ua=class extends ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},da=new W,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new Sr,Sa=new Sr,Ca=new Sr,wa=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),da.subVectors(e,t),r.cross(da);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){da.subVectors(r,t),fa.subVectors(n,t),pa.subVectors(e,t);let a=da.dot(da),o=da.dot(fa),s=da.dot(pa),c=fa.dot(fa),l=fa.dot(pa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ma)!==null&&ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ma)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ma.x),s.addScaledVector(a,ma.y),s.addScaledVector(o,ma.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xa.setScalar(0),Sa.setScalar(0),Ca.setScalar(0),xa.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xa,i.x),a.addScaledVector(Sa,i.y),a.addScaledVector(Ca,i.z),a}static isFrontFacing(e,t,n,r){return da.subVectors(n,t),fa.subVectors(e,t),da.cross(fa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return da.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),da.cross(fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ha.subVectors(r,n),ga.subVectors(i,n),va.subVectors(e,n);let s=ha.dot(va),c=ga.dot(va);if(s<=0&&c<=0)return t.copy(n);ya.subVectors(e,r);let l=ha.dot(ya),u=ga.dot(ya);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ha,a);ba.subVectors(e,i);let f=ha.dot(ba),p=ga.dot(ba);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ga,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _a.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_a,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ha,a).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ta=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(eo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(eo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,eo):eo.fromBufferAttribute(r,t),eo.applyMatrix4(e.matrixWorld),this.expandByPoint(eo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,eo),eo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),lo.subVectors(this.max,co),no.subVectors(e.a,co),ro.subVectors(e.b,co),io.subVectors(e.c,co),ao.subVectors(ro,no),oo.subVectors(io,ro),so.subVectors(no,io);let t=[0,-ao.z,ao.y,0,-oo.z,oo.y,0,-so.z,so.y,ao.z,0,-ao.x,oo.z,0,-oo.x,so.z,0,-so.x,-ao.y,ao.x,0,-oo.y,oo.x,0,-so.y,so.x,0];return!po(t,no,ro,io,lo)||(t=[1,0,0,0,1,0,0,0,1],!po(t,no,ro,io,lo))?!1:(uo.crossVectors(ao,oo),t=[uo.x,uo.y,uo.z],po(t,no,ro,io,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(eo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ea=[new W,new W,new W,new W,new W,new W,new W,new W],eo=new W,to=new Ta,no=new W,ro=new W,io=new W,ao=new W,oo=new W,so=new W,co=new W,lo=new W,uo=new W,fo=new W;function po(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fo.fromArray(e,a);let o=i.x*Math.abs(fo.x)+i.y*Math.abs(fo.y)+i.z*Math.abs(fo.z),s=t.dot(fo),c=n.dot(fo),l=r.dot(fo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mo=new W,ho=new U,go=0,_o=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tn,this.updateRanges=[],this.gpuType=j,this.version=0,this._normalizationScale=e===void 0?void 0:er(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix4(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyNormalMatrix(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.transformDirection(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.array):Math.round(e*t)}},vo=class extends _o{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yo=class extends _o{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends _o{constructor(e,t,n){super(new Float32Array(e),t,n)}},bo=new Ta,xo=new W,So=new W,Co=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(So)),this.expandByPoint(xo.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wo=0,To=new ei,Eo=new ea,es=new W,ts=new Ta,ns=new Ta,rs=new W,is=class e extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=Sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(an(e)?yo:vo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return To.makeRotationFromQuaternion(e),this.applyMatrix4(To),this}rotateX(e){return To.makeRotationX(e),this.applyMatrix4(To),this}rotateY(e){return To.makeRotationY(e),this.applyMatrix4(To),this}rotateZ(e){return To.makeRotationZ(e),this.applyMatrix4(To),this}translate(e,t,n){return To.makeTranslation(e,t,n),this.applyMatrix4(To),this}scale(e,t,n){return To.makeScale(e,t,n),this.applyMatrix4(To),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&fn(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ts.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(rs),rs.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(rs)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(ts.min,ns.min),ts.expandByPoint(rs),rs.addVectors(ts.max,ns.max),ts.expandByPoint(rs)):(ts.expandByPoint(ns.min),ts.expandByPoint(ns.max))}ts.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rs.fromBufferAttribute(a,t),o&&(es.fromBufferAttribute(e,t),rs.add(es)),r=Math.max(r,n.distanceToSquared(rs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _o(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _o(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rs.fromBufferAttribute(e,t),rs.normalize(),e.setXYZ(t,rs.x,rs.y,rs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _o(a,r,i)}if(this.index===null)return fn(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},as=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tn,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=os(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=os(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function os(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ss=new W,cs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:er(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix4(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.applyNormalMatrix(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ss.fromBufferAttribute(this,t),ss.transformDirection(e),this.setXYZ(t,ss.x,ss.y,ss.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){un(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _o(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){un(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.data.array):Math.round(e*t)}},ls=new W,us=new W,ds=new sr,fs=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ls.subVectors(n,t).cross(us.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ls),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ds.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ps=0,ms=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=Sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){fn(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?fn(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hs=class extends ms{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,_s=new W,vs=new W,ys=new W,bs=new U,xs=new U,Ss=new ei,Cs=new W,ws=new W,Ts=new W,Es=new U,ec=new U,tc=new U,nc=class extends ea{constructor(e=new hs){if(super(),this.isSprite=!0,this.type=`Sprite`,gs===void 0){gs=new is;let e=new as(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute(`position`,new cs(e,3,0,!1)),gs.setAttribute(`uv`,new cs(e,2,3,!1))}this.geometry=gs,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pn(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vs.setFromMatrixScale(this.matrixWorld),Ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;rc(Cs.set(-.5,-.5,0),ys,a,vs,r,i),rc(ws.set(.5,-.5,0),ys,a,vs,r,i),rc(Ts.set(.5,.5,0),ys,a,vs,r,i),Es.set(0,0),ec.set(1,0),tc.set(1,1);let o=e.ray.intersectTriangle(Cs,ws,Ts,!1,_s);if(o===null&&(rc(ws.set(-.5,.5,0),ys,a,vs,r,i),ec.set(0,1),(o=e.ray.intersectTriangle(Cs,Ts,ws,!1,_s))===null))return;let s=e.ray.origin.distanceTo(_s);s<e.near||s>e.far||t.push({distance:s,point:_s.clone(),uv:wa.getInterpolation(_s,Cs,ws,Ts,Es,ec,tc,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rc(e,t,n,r,i,a){bs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xs.copy(bs):(xs.x=a*bs.x-i*bs.y,xs.y=i*bs.x+a*bs.y),e.copy(t),e.x+=xs.x,e.y+=xs.y,e.applyMatrix4(Ss)}var ic=new W,ac=new W,oc=new W,sc=new W,cc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ic)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ic.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ic.copy(this.origin).addScaledVector(this.direction,t),ic.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ac.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),sc.copy(this.origin).sub(ac);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=sc.dot(this.direction),s=-sc.dot(oc),c=sc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ac).addScaledVector(oc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ic.subVectors(e.center,this.origin);let n=ic.dot(this.direction),r=ic.dot(ic)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ic)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,F=E-P*D,re=O-ee*A,I=k-P*A,L=j-ee*N,R=M-P*N,ie=L*I-R*re,ae=ne*R-F*L,oe=re*F-I*ne;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=te*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lc=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uc=new ei,dc=new cc,fc=new Co,pc=new W,mc=new W,hc=new W,gc=new W,_c=new W,vc=new W,yc=new W,bc=new W,xc=class extends ea{constructor(e=new is,t=new lc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_c.fromBufferAttribute(s,e),a?vc.addScaledVector(_c,r):vc.addScaledVector(_c.sub(t),r))}t.add(vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(i),dc.copy(e.ray).recast(e.near),fc.containsPoint(dc.origin)===!1&&(dc.intersectSphere(fc,pc)===null||dc.origin.distanceToSquared(pc)>(e.far-e.near)**2)||(uc.copy(i).invert(),dc.copy(e.ray).applyMatrix4(uc),(n.boundingBox===null||dc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,dc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Sc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bc.copy(s),bc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bc);return c<n.near||c>n.far?null:{distance:c,point:bc.clone(),object:e}}function Cc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,mc),e.getVertexPosition(c,hc),e.getVertexPosition(l,gc);let u=Sc(e,t,n,r,mc,hc,gc,yc);if(u){let e=new W;wa.getBarycoord(yc,mc,hc,gc,e),i&&(u.uv=wa.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=wa.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=wa.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};wa.getNormal(mc,hc,gc,t.normal),u.face=t,u.barycoord=e}return u}var wc=new Sr,Tc=new Sr,Ec=new Sr,el=new Sr,tl=new ei,nl=new W,rl=new Co,il=new ei,al=new cc,ol=class extends xc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=h,this.bindMatrix=new ei,this.bindMatrixInverse=new ei,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ta),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Co),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(r),e.ray.intersectsSphere(rl)!==!1&&(il.copy(r).invert(),al.copy(e.ray).applyMatrix4(il),this.boundingBox===null||al.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,al))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():fn(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Tc.fromBufferAttribute(r.attributes.skinIndex,e),Ec.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(wc.copy(t),t.set(0,0,0,0)):(wc.set(t.x,t.y,t.z,1),t.set(0,0,0)),wc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ec.getComponent(e);if(r!==0){let i=Tc.getComponent(e);tl.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(el.copy(wc).applyMatrix4(tl),r)}}return t.isVector4&&(t.w=wc.w),t.applyMatrix4(this.bindMatrixInverse)}},sl=class extends ea{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cl=class extends xr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=y,l=y,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ll=new ei,ul=new ei,dl=class e{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){fn(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ei)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ei;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ul;ll.multiplyMatrices(i,t[r]),ll.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cl(t,e,e,I,j);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(fn(`Skeleton: No bone found with UUID:`,r),i=new sl),this.bones.push(i),this.boneInverses.push(new ei().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fl=class extends _o{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pl=new ei,ml=new ei,hl=[],gl=new Ta,_l=new ei,vl=new xc,yl=new Co,bl=class extends xc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_l)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pl),gl.copy(e.boundingBox).applyMatrix4(pl),this.boundingBox.union(gl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pl),yl.copy(e.boundingSphere).applyMatrix4(pl),this.boundingSphere.union(yl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vl.geometry=this.geometry,vl.material=this.material,vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(n),e.ray.intersectsSphere(yl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pl),ml.multiplyMatrices(n,pl),vl.matrixWorld=ml,vl.raycast(e,hl);for(let e=0,n=hl.length;e<n;e++){let n=hl[e];n.instanceId=i,n.object=this,t.push(n)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cl(new Float32Array(r*this.count),r,this.count,ie,j));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xl=new Co,Sl=new U(.5,.5),Cl=new W,wl=class{constructor(e=new fs,t=new fs,n=new fs,r=new fs,i=new fs,a=new fs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xl)}intersectsSprite(e){return xl.center.set(0,0,0),xl.radius=.7071067811865476+Sl.distanceTo(e.center),xl.applyMatrix4(e.matrixWorld),this.intersectsSphere(xl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cl.x=r.normal.x>0?e.max.x:e.min.x,Cl.y=r.normal.y>0?e.max.y:e.min.y,Cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tl=new ei,El=class e{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wl),n[e].setFromProjectionMatrix(Tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},eu=class extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tu=new W,nu=new W,ru=new ei,iu=new cc,au=new Co,ou=new W,su=new W,cu=class extends ea{constructor(e=new is,t=new eu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tu.fromBufferAttribute(t,e-1),nu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tu.distanceTo(nu);e.setAttribute(`lineDistance`,new K(n,1))}else fn(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(r),au.radius+=i,e.ray.intersectsSphere(au)===!1)return;ru.copy(r).invert(),iu.copy(e.ray).applyMatrix4(ru);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=lu(this,e,iu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=lu(this,e,iu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=lu(this,e,iu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=lu(this,e,iu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tu.fromBufferAttribute(s,i),nu.fromBufferAttribute(s,a),n.distanceSqToSegment(tu,nu,ou,su)>r)return;ou.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ou);if(!(c<t.near||c>t.far))return{distance:c,point:su.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var uu=new W,du=new W,fu=class extends cu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)uu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+uu.distanceTo(du);e.setAttribute(`lineDistance`,new K(n,1))}else fn(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},pu=class extends cu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},mu=class extends ms{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu=new ei,gu=new cc,_u=new Co,vu=new W,yu=class extends ea{constructor(e=new is,t=new mu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_u.copy(n.boundingSphere),_u.applyMatrix4(r),_u.radius+=i,e.ray.intersectsSphere(_u)===!1)return;hu.copy(r).invert(),gu.copy(e.ray).applyMatrix4(hu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vu.fromBufferAttribute(l,n),bu(vu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vu.fromBufferAttribute(l,a),bu(vu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bu(e,t,n,r,i,a,o){let s=gu.distanceSqToPoint(e);if(s<n){let n=new W;gu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xu=class extends xr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Su=class extends xr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cu=class extends xr{constructor(e,t,n=A,r,i,a,o=y,s=y,c,l=L,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wu=class extends Cu{constructor(e,t=A,n=301,r,i,a=y,o=y,s,c=L){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tu=class extends xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Eu=class e extends is{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ed=class e extends is{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},td=class e extends is{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class e extends td{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends is{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},id=class e extends rd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ad=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fn(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new ei;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},od=class extends ad{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sd=class extends od{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function cd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ld=new W,ud=new W,dd=new cd,fd=new cd,pd=new cd,md=class extends ad{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ud.subVectors(r[0],r[1]).add(r[0]),c=ud);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ld.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ld),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(dd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(dd.calc(s),fd.calc(s),pd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function _d(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var vd=class extends ad{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_d(e,r.x,i.x,a.x,o.x),_d(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends ad{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_d(e,r.x,i.x,a.x,o.x),_d(e,r.y,i.y,a.y,o.y),_d(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bd=class extends ad{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends ad{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends ad{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gd(e,r.x,i.x,a.x),gd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends ad{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gd(e,r.x,i.x,a.x),gd(e,r.y,i.y,a.y),gd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wd=class extends ad{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(hd(o,s.x,c.x,l.x,u.x),hd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:md,CubicBezierCurve:vd,CubicBezierCurve3:yd,EllipseCurve:od,LineCurve:bd,LineCurve3:xd,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:Cd,SplineCurve:wd}),Ed=class extends ad{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ef=class extends Ed{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bd(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sd(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vd(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new od(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tf=class extends ef{constructor(e){super(e),this.uuid=Sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ef().fromJSON(n))}return this}};function nf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=df(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return of(a,o,n,s,c,l,0),o}function rf(e,t,n,r,i){let a;if(i===cp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ap(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ap(i/r|0,e[i],e[i+1],a);return a&&wf(a,a.next)&&(op(a),a=a.next),a}function af(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wf(n,n.next)||Cf(n.prev,n,n.next)===0)){if(op(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function of(e,t,n,r,i,a,o){if(!e)return;!o&&a&&gf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cf(e,r,i,a):sf(e))t.push(c.i,e.i,l.i),op(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lf(af(e),t),of(e,t,n,r,i,a,2)):o===2&&uf(e,t,n,r,i,a):of(af(e),t,n,r,i,a,1);break}}}function sf(e){let t=e.prev,n=e,r=e.next;if(Cf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&xf(i,s,a,c,o,l,m.x,m.y)&&Cf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Cf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=vf(p,m,t,n,r),v=vf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xf(s,u,c,d,l,f,y.x,y.y)&&Cf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xf(s,u,c,d,l,f,b.x,b.y)&&Cf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xf(s,u,c,d,l,f,y.x,y.y)&&Cf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xf(s,u,c,d,l,f,b.x,b.y)&&Cf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wf(r,i)&&Tf(r,n,n.next,i)&&np(r,i)&&np(i,r)&&(t.push(r.i,n.i,i.i),op(n),op(n.next),n=e=i),n=n.next}while(n!==e);return af(n)}function uf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Sf(o,e)){let s=ip(o,e);o=af(o,o.next),s=af(s,s.next),of(o,t,n,r,i,a,0),of(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function df(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yf(o))}i.sort(ff);for(let e=0;e<i.length;e++)n=pf(i[e],n);return n}function ff(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pf(e,t){let n=mf(e,t);if(!n)return t;let r=ip(n,e);return af(r,r.next),af(n,n.next)}function mf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wf(e,n))return n;do{if(wf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);np(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function hf(e,t){return Cf(e.prev,e,t.prev)<0&&Cf(t.next,e,e.next)<0}function gf(e,t,n,r){let i=e;do i.z===0&&(i.z=vf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,_f(i)}function _f(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function vf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bf(e,t,n,r,i,a,o,s)}function Sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!tp(e,t)&&(np(e,t)&&np(t,e)&&rp(e,t)&&(Cf(e.prev,e,t.prev)||Cf(e,t.prev,t))||wf(e,t)&&Cf(e.prev,e,e.next)>0&&Cf(t.prev,t,t.next)>0)}function Cf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wf(e,t){return e.x===t.x&&e.y===t.y}function Tf(e,t,n,r){let i=ep(Cf(e,t,n)),a=ep(Cf(e,t,r)),o=ep(Cf(n,r,e)),s=ep(Cf(n,r,t));return!!(i!==a&&o!==s||i===0&&Ef(e,n,t)||a===0&&Ef(e,r,t)||o===0&&Ef(n,e,r)||s===0&&Ef(n,t,r))}function Ef(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ep(e){return e>0?1:e<0?-1:0}function tp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function np(e,t){return Cf(e.prev,e,e.next)<0?Cf(e,t,e.next)>=0&&Cf(e,e.prev,t)>=0:Cf(e,t,e.prev)<0||Cf(e,e.next,t)<0}function rp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ip(e,t){let n=sp(e.i,e.x,e.y),r=sp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ap(e,t,n,r){let i=sp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function op(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var lp=class{static triangulate(e,t,n=2){return nf(e,t,n)}},up=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dp(e),fp(n,e);let a=e.length;t.forEach(dp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fp(n,t[e]);let o=lp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pp=class e extends is{constructor(e=new tf([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!up.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];up.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||pn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=up.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=up.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];I(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);L(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){R(e),R(t),R(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function L(e,t,i,a){R(e),R(t),R(a),R(t),R(i),R(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function R(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return hp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Td[i.type]().fromJSON(i)),new e(r,t.options)}},mp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function hp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var gp=class e extends rd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_p=class e extends is{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vp=class e extends is{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=class e extends is{constructor(e=new tf([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;up.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];up.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=up.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function bp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var xp=class e extends is{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sp=class e extends is{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Cp=class e extends is{constructor(e=new Cd(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Td[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ep(i))i.isRenderTargetTexture?(fn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ep(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tp(e){let t={};for(let n=0;n<e.length;n++){let r=wp(e[n]);for(let e in r)t[e]=r[e]}return t}function Ep(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function em(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dr.workingColorSpace}var nm={clone:wp,merge:Tp},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,am=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wp(e.uniforms),this.uniformsGroups=em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ei().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},om=class extends am{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sm=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cm=class extends sm{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lm=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=St,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},um=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function pm(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function mm(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function hm(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var gm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_m=class extends gm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vt,endingEnd:vt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yt:i=e,o=2*t-n;break;case bt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yt:a=e,s=2*n-t;break;case bt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ym=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bm=class extends gm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cm(n,t,g,y,r);i[p]=xm(x,o,_,b,m)}return i}};function xm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dm(t,this.TimeBufferType),this.values=dm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dm(e.times,Array),values:dm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fm(e.settings)&&(n.settings={inTangents:dm(e.settings.inTangents,Array),outTangents:dm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mt:t=this.InterpolantFactoryMethodDiscrete;break;case ht:t=this.InterpolantFactoryMethodLinear;break;case gt:t=this.InterpolantFactoryMethodSmooth;break;case _t:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return fn(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mt;case this.InterpolantFactoryMethodLinear:return ht;case this.InterpolantFactoryMethodSmooth:return gt;case this.InterpolantFactoryMethodBezier:return _t}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fm(this.settings)&&(Tm(this.settings.inTangents,e),Tm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fm(this.settings)&&(Em(this.settings.inTangents,e),Em(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&on(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Em(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wm.prototype.ValueTypeName=``,wm.prototype.TimeBufferType=Float32Array,wm.prototype.ValueBufferType=Float32Array,wm.prototype.DefaultInterpolation=ht;var eh=class extends wm{constructor(e,t,n){super(e,t,n)}};eh.prototype.ValueTypeName=`bool`,eh.prototype.ValueBufferType=Array,eh.prototype.DefaultInterpolation=mt,eh.prototype.InterpolantFactoryMethodLinear=void 0,eh.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends wm{constructor(e,t,n,r){super(e,t,n,r)}};th.prototype.ValueTypeName=`color`;var nh=class extends wm{constructor(e,t,n,r){super(e,t,n,r)}};nh.prototype.ValueTypeName=`number`;var rh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ir.slerpFlat(i,0,a,c-o,a,c,s);return i}},ih=class extends wm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};ih.prototype.ValueTypeName=`quaternion`,ih.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends wm{constructor(e,t,n){super(e,t,n)}};ah.prototype.ValueTypeName=`string`,ah.prototype.ValueBufferType=Array,ah.prototype.DefaultInterpolation=mt,ah.prototype.InterpolantFactoryMethodLinear=void 0,ah.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends wm{constructor(e,t,n,r){super(e,t,n,r)}};oh.prototype.ValueTypeName=`vector`;var sh=class{constructor(e=``,t=-1,n=[],r=xt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(lh(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(wm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=pm(o);o=mm(o,1,c),s=mm(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new nh(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ch(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return nh;case`vector`:case`vector2`:case`vector3`:case`vector4`:return oh;case`color`:return th;case`quaternion`:return ih;case`bool`:case`boolean`:return eh;case`string`:return ah}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function lh(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ch(e.type),n;if(e.times===void 0){let t=[],n=[];hm(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),fm(e.settings)&&(n.settings={inTangents:dm(e.settings.inTangents,Float32Array),outTangents:dm(e.settings.outTangents,Float32Array)}),n}var uh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(dh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!dh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function dh(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var fh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ph=class{constructor(e){this.manager=e===void 0?fh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ph.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var mh={},hh=class extends Error{constructor(e,t){super(e),this.response=t}},gh=class extends ph{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=uh.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(mh[e]!==void 0){mh[e].push({onLoad:t,onProgress:n,onError:r});return}mh[e]=[],mh[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&fn(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=mh[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new hh(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{uh.add(`file:${e}`,t);let n=mh[e];delete mh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=mh[e];if(n===void 0)throw this.manager.itemError(e),t;delete mh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_h=new WeakMap,vh=class extends ph{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uh.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_h.get(a);e===void 0&&(e=[],_h.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=sn(`img`);function s(){l(),t&&t(this);let n=_h.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_h.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),uh.remove(`image:${e}`);let n=_h.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_h.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),uh.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},yh=class extends ph{constructor(e){super(e)}load(e,t,n,r){let i=new xr,a=new vh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},bh=class extends ea{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xh=class extends bh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new ei,Ch=new W,wh=new W,Th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=T,this.map=null,this.mapPass=null,this.matrix=new ei,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=new W,eg=new ir,tg=new W,ng=class extends ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ei,this.projectionMatrix=new ei,this.projectionMatrixInverse=new ei,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eh,eg,tg),tg.x===1&&tg.y===1&&tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,eg,tg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Eh,eg,tg),tg.x===1&&tg.y===1&&tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eh,eg,tg.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rg=new W,ig=new U,ag=new U,og=class extends ng{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(bn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rg.x,rg.y).multiplyScalar(-e/rg.z),rg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rg.x,rg.y).multiplyScalar(-e/rg.z)}getViewSize(e,t){return this.getViewBounds(e,ig,ag),t.subVectors(ag,ig)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sg=class extends Th{constructor(){super(new og(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cg=class extends bh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new sg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lg=class extends Th{constructor(){super(new og(90,1,.5,500)),this.isPointLightShadow=!0}},ug=class extends bh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dg=class extends ng{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fg=class extends Th{constructor(){super(new dg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pg=class extends bh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.shadow=new fg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mg=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hg=new WeakMap,gg=class extends ph{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&fn(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&fn(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uh.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{hg.has(a)===!0?(r&&r(hg.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return uh.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),hg.set(s,t),uh.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});uh.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_g=-90,vg=1,yg=class extends ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new og(_g,vg,e,t);r.layers=this.layers,this.add(r);let i=new og(_g,vg,e,t);i.layers=this.layers,this.add(i);let a=new og(_g,vg,e,t);a.layers=this.layers,this.add(a);let o=new og(_g,vg,e,t);o.layers=this.layers,this.add(o);let s=new og(_g,vg,e,t);s.layers=this.layers,this.add(s);let c=new og(_g,vg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bg=class extends og{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xg=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sg=`[^\\[\\]\\.:\\/]`,Cg=`((?:WC+[\\/:])*)`.replace(`WC`,Sg),wg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sg),Tg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sg),Eg=RegExp(`^`+Cg+`([^\\[\\]:\\/]+)?`+wg+Tg+`$`),e_=[`material`,`materials`,`bones`,`map`],t_=class{constructor(e,t,n){let r=n||n_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},n_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xg,``)}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);e_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fn(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};n_.Composite=t_,n_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},n_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},n_.prototype.GetterByBindingType=[n_.prototype._getValue_direct,n_.prototype._getValue_array,n_.prototype._getValue_arrayElement,n_.prototype._getValue_toArray],n_.prototype.SetterByBindingTypeAndVersioning=[[n_.prototype._setValue_direct,n_.prototype._setValue_direct_setNeedsUpdate,n_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_array,n_.prototype._setValue_array_setNeedsUpdate,n_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_arrayElement,n_.prototype._setValue_arrayElement_setNeedsUpdate,n_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[n_.prototype._setValue_fromArray,n_.prototype._setValue_fromArray_setNeedsUpdate,n_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new ei,i_=class{constructor(e,t,n=0,r=1/0){this.ray=new cc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new di,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pn(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return r_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(r_),this}intersectObject(e,t=!0,n=[]){return o_(e,this,n,t),n.sort(a_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)o_(e[r],this,n,t);return n.sort(a_),n}};function a_(e,t){return e.distance-t.distance}function o_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)o_(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function s_(e,t,n,r){let i=c_(r);switch(n){case F:return e*t;case ie:case ae:return e*t/i.components*i.byteLength;case oe:case se:return e*t*2/i.components*i.byteLength;case re:return e*t*3/i.components*i.byteLength;case I:case ce:return e*t*4/i.components*i.byteLength;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case ge:case _e:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case xe:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case B:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case V:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case H:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function c_(e){switch(e){case T:case E:return{byteLength:1,components:1};case O:case D:case M:return{byteLength:2,components:1};case N:case ee:return{byteLength:2,components:4};case A:case k:case j:return{byteLength:4,components:1};case te:case ne:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?fn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function l_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var d_={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sr},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sr}},envmap:{envMap:{value:null},envMapRotation:{value:new sr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sr},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0},uvTransform:{value:new sr}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sr},alphaMap:{value:null},alphaMapTransform:{value:new sr},alphaTest:{value:0}}},f_={basic:{uniforms:Tp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:d_.meshbasic_vert,fragmentShader:d_.meshbasic_frag},lambert:{uniforms:Tp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:d_.meshlambert_vert,fragmentShader:d_.meshlambert_frag},phong:{uniforms:Tp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d_.meshphong_vert,fragmentShader:d_.meshphong_frag},standard:{uniforms:Tp([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d_.meshphysical_vert,fragmentShader:d_.meshphysical_frag},toon:{uniforms:Tp([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:d_.meshtoon_vert,fragmentShader:d_.meshtoon_frag},matcap:{uniforms:Tp([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:d_.meshmatcap_vert,fragmentShader:d_.meshmatcap_frag},points:{uniforms:Tp([q.points,q.fog]),vertexShader:d_.points_vert,fragmentShader:d_.points_frag},dashed:{uniforms:Tp([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d_.linedashed_vert,fragmentShader:d_.linedashed_frag},depth:{uniforms:Tp([q.common,q.displacementmap]),vertexShader:d_.depth_vert,fragmentShader:d_.depth_frag},normal:{uniforms:Tp([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:d_.meshnormal_vert,fragmentShader:d_.meshnormal_frag},sprite:{uniforms:Tp([q.sprite,q.fog]),vertexShader:d_.sprite_vert,fragmentShader:d_.sprite_frag},background:{uniforms:{uvTransform:{value:new sr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d_.background_vert,fragmentShader:d_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sr}},vertexShader:d_.backgroundCube_vert,fragmentShader:d_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d_.cube_vert,fragmentShader:d_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d_.equirect_vert,fragmentShader:d_.equirect_frag},distance:{uniforms:Tp([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:d_.distance_vert,fragmentShader:d_.distance_frag},shadow:{uniforms:Tp([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:d_.shadow_vert,fragmentShader:d_.shadow_frag}};f_.physical={uniforms:Tp([f_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sr},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sr},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sr},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sr},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sr},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sr}}]),vertexShader:d_.meshphysical_vert,fragmentShader:d_.meshphysical_frag};var p_={r:0,b:0,g:0},m_=new ei,h_=new sr;h_.set(-1,0,0,0,1,0,0,0,1);function g_(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(p_,tm(e)),n.buffers.color.setClear(p_.r,p_.g,p_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new xc(new Eu(1,1,1),new am({name:`BackgroundCubeMaterial`,uniforms:wp(f_.backgroundCube.uniforms),vertexShader:f_.backgroundCube.vertexShader,fragmentShader:f_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h_),l.material.toneMapped=dr.getTransfer(i.colorSpace)!==Et,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xc(new vp(2,2),new am({name:`BackgroundMaterial`,uniforms:wp(f_.background.uniforms),vertexShader:f_.background.vertexShader,fragmentShader:f_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dr.getTransfer(i.colorSpace)!==Et,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function __(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function v_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function y_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(fn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&fn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&fn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function b_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fs,s=new sr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var x_=class extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Eu(5,5,5),i=new am({name:`CubemapFromEquirect`,uniforms:wp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=S),new yg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},S_=256,C_=3,w_=20,T_=256,E_=16,e1=3,t1=new W,n1=new G,r1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yg(1,10,null),this._boxMesh=new xc(new Eu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n1));let h=new yg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S_,En(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?S_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i1(e,!1,!1),n=Math.log2(e)-C_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=s1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/E_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e1)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(T_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function i1(e,t,n){return new x_(e,{minFilter:w,generateMipmaps:t,type:M,colorSpace:wt,depthBuffer:n})}function a1(e,t,n){return new am({name:e,uniforms:t,vertexShader:d_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o1(){return a1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T_}u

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
	`)}function s1(){return a1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E_}},`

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
	`)}function c1(){return a1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function l1(){return a1(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function u1(){return a1(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new x_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new r1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function f1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function p1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?yo:vo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function m1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function h1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pn(`WebGLInfo: Unknown draw mode:`,r)}}}}function g1(e,t,n){let r=new WeakMap,i=new Sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tr(h,p,m,u);g.type=j,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var v1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function y1(e,t,n,r,i,a){let o=new wr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new is;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new om({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xc(u,d),p=new dg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wr(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}),c=new wr(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cu(t,n),a===!0&&(l.format=R,l.type=P)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=v1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var b1=new xr,x1=new Cu(1,1),S1=new wu(1),C1=new Tr,w1=new Er,T1=new xu,E1=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),r0=new Float32Array(4);function i0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=E1[i];if(a===void 0&&(a=new Float32Array(i),E1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function a0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function o0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function s0(e,t){let n=e0[t];n===void 0&&(n=new Int32Array(t),e0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function c0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a0(n,t))return;e.uniform2fv(this.addr,t),o0(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(a0(n,t))return;e.uniform3fv(this.addr,t),o0(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a0(n,t))return;e.uniform4fv(this.addr,t),o0(n,t)}}function f0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),o0(n,t)}else{if(a0(n,r))return;r0.set(r),e.uniformMatrix2fv(this.addr,!1,r0),o0(n,r)}}function p0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),o0(n,t)}else{if(a0(n,r))return;n0.set(r),e.uniformMatrix3fv(this.addr,!1,n0),o0(n,r)}}function m0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),o0(n,t)}else{if(a0(n,r))return;t0.set(r),e.uniformMatrix4fv(this.addr,!1,t0),o0(n,r)}}function h0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a0(n,t))return;e.uniform2iv(this.addr,t),o0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a0(n,t))return;e.uniform3iv(this.addr,t),o0(n,t)}}function v0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a0(n,t))return;e.uniform4iv(this.addr,t),o0(n,t)}}function y0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function b0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a0(n,t))return;e.uniform2uiv(this.addr,t),o0(n,t)}}function x0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a0(n,t))return;e.uniform3uiv(this.addr,t),o0(n,t)}}function S0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a0(n,t))return;e.uniform4uiv(this.addr,t),o0(n,t)}}function C0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function w0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?C0(x1):b1,n.setTexture2D(t||a,i)}function T0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||w1,i)}function E0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?C0(S1):T1,n.setTextureCube(t||a,i)}function ev(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||C1,i)}function tv(e){switch(e){case 5126:return c0;case 35664:return l0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return h0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return b0;case 36295:return x0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(e,t){e.uniform1fv(this.addr,t)}function rv(e,t){let n=i0(t,this.size,2);e.uniform2fv(this.addr,n)}function iv(e,t){let n=i0(t,this.size,3);e.uniform3fv(this.addr,n)}function av(e,t){let n=i0(t,this.size,4);e.uniform4fv(this.addr,n)}function ov(e,t){let n=i0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sv(e,t){let n=i0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cv(e,t){let n=i0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lv(e,t){e.uniform1iv(this.addr,t)}function uv(e,t){e.uniform2iv(this.addr,t)}function dv(e,t){e.uniform3iv(this.addr,t)}function fv(e,t){e.uniform4iv(this.addr,t)}function pv(e,t){e.uniform1uiv(this.addr,t)}function mv(e,t){e.uniform2uiv(this.addr,t)}function hv(e,t){e.uniform3uiv(this.addr,t)}function gv(e,t){e.uniform4uiv(this.addr,t)}function _v(e,t,n){let r=this.cache,i=t.length,a=s0(n,i),o;a0(r,a)||(e.uniform1iv(this.addr,a),o0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?C0(x1):b1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vv(e,t,n){let r=this.cache,i=t.length,a=s0(n,i);a0(r,a)||(e.uniform1iv(this.addr,a),o0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||w1,a[e])}function yv(e,t,n){let r=this.cache,i=t.length,a=s0(n,i),o;a0(r,a)||(e.uniform1iv(this.addr,a),o0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?C0(S1):T1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bv(e,t,n){let r=this.cache,i=t.length,a=s0(n,i);a0(r,a)||(e.uniform1iv(this.addr,a),o0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||C1,a[e])}function xv(e){switch(e){case 5126:return nv;case 35664:return rv;case 35665:return iv;case 35666:return av;case 35674:return ov;case 35675:return sv;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return hv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return bv}}var Sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},Cv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},wv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tv=/(\w+)(\])?(\[|\.)?/g;function Ev(e,t){e.seq.push(t),e.map[t.id]=t}function ey(e,t,n){let r=e.name,i=r.length;for(Tv.lastIndex=0;;){let a=Tv.exec(r),o=Tv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ev(n,l===void 0?new Sv(s,e,t):new Cv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wv(s),Ev(n,e)),n=e}}}var ty=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ey(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ny(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ry=37297,iy=0;function ay(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var oy=new sr;function sy(e){dr._getMatrix(oy,dr.workingColorSpace,e);let t=`mat3( ${oy.elements.map(e=>e.toFixed(4))} )`;switch(dr.getTransfer(e)){case Tt:return[t,`LinearTransferOETF`];case Et:return[t,`sRGBTransferOETF`];default:return fn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ay(e.getShaderSource(t),r)}return i}var ly={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},uy=new W;function dy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function fy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function py(e){return e!==``}function my(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _y(e){return e.replace(gy,vy)}function vy(e,t){let n=d_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _y(n)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function by(e){return e.replace(yy,xy)}function xy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Sy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Cy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},wy={302:`ENVMAP_MODE_REFRACTION`},Ty={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ey(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Cy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:wy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Ty[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(py).join(`
`),p=dy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(py).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(py).join(`
`)).length>0&&(g+=`
`)):(h=[Sy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(py).join(`
`),g=[Sy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:d_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ly[t];return n===void 0?(fn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,d_.colorspace_pars_fragment,function(e,t){let n=sy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dr.getLuminanceCoefficients(uy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${uy.x.toFixed(4)}, ${uy.y.toFixed(4)}, ${uy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(py).join(`
`)),o=_y(o),o=my(o,n),o=hy(o,n),s=_y(s),s=my(s,n),s=hy(s,n),o=by(o),s=by(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ny(i,i.VERTEX_SHADER,v),x=ny(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=cy(i,b,`vertex`),n=cy(i,x,`fragment`);pn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):fn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ty(i,m),w=fy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ry)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var e2=0,t2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n2(e),t.set(e,n)),n}},n2=class{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}};function r2(e,t,n,r,i,a){let o=new di,s=new t2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&fn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=f_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,z=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=le&&!!i.clearcoatMap,_e=le&&!!i.clearcoatNormalMap,ve=le&&!!i.clearcoatRoughnessMap,ye=ue&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let ot=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ot.length-1:null,envMapSize:F?ot[0].width:null,aoMap:re,lightMap:I,bumpMap:L,normalMap:R,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:le,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:ue,diffuseRoughnessMap:ye,dispersion:z,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&dr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&dr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=f_[t];n=nm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ey(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function i2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a2),r.length>1&&r.sort(t||o2),i.length>1&&i.sort(t||o2)}}}function c2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s2,e.set(t,[i])):n>=r.length?(i=new s2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new G};break;case`SpotLight`:n={position:new W,direction:new W,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function u2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var d2=0;function f2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p2(e){let t=new l2,n=u2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new ei,o=new ei;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(f2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=d2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m2(e){let t=new p2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m2(e),t.set(n,[a])):r>=i.length?(a=new m2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_2=`uniform sampler2D shadow_pass;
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
}`,v2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],y2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],b2=new ei,x2=new W,S2=new W;function C2(e,t,n){let r=new wl,i=new U,a=new U,o=new Sr,s=new lm,c=new um,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new am({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:g2,fragmentShader:_2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new is;m.setAttribute(`position`,new _o(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new xc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(fn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){fn(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){fn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wr(i.x,i.y,{format:oe,type:M,minFilter:S,magFilter:S,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cu(i.x,i.y,j),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=L,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y}else l.isPointLight?(d.map=new x_(i.x),d.map.depthTexture=new wu(i.x,A)):(d.map=new wr(i.x,i.y),d.map.depthTexture=new Cu(i.x,i.y,A)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=L,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x2.setFromMatrixPosition(l.matrixWorld),e.position.copy(x2),S2.copy(e.position),S2.add(v2[t]),e.up.copy(y2[t]),e.lookAt(S2),e.updateMatrixWorld(),n.makeTranslation(-x2.x,-x2.y,-x2.z),b2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wr(i.x,i.y,{format:oe,type:M}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w2(e,t){let n=new function(){let t=!1,n=new Sr,r=null,i=new Sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Sr().fromArray(P),F=new Sr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),L(e.CULL_FACE),oe(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:R,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pn(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):sn(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),fn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&fn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];fn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||fn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tt:dr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,fn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function te(e){F(e.target)}function ne(e){re(e.target)}function F(e){e.removeEventListener(`dispose`,te),P(e),I(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(e){e.removeEventListener(`dispose`,ne),P(e),ie(e)}function I(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)fn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)fn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[g]:e.REPEAT,[_]:e.CLAMP_TO_EDGE,[v]:e.MIRRORED_REPEAT},ue={[y]:e.NEAREST,[b]:e.NEAREST_MIPMAP_NEAREST,[x]:e.NEAREST_MIPMAP_LINEAR,[S]:e.LINEAR,[C]:e.LINEAR_MIPMAP_NEAREST,[w]:e.LINEAR_MIPMAP_LINEAR},z={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&fn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=dr.getPrimaries(dr.workingColorSpace),r=o.colorSpace===``?null:dr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=N(o,t);if(o.isDepthTexture)m=M(o.format===R,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=s_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else fn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?fn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=s_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Te(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=dr.getPrimaries(dr.workingColorSpace),r=o.colorSpace===``?null:dr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===R,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?fn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&fn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pn(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&fn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):F(t))}m.clear(),d.clear()}}function E2(e,t){return{convert:function(n,r=``){let i,a=dr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t4=`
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

}`,n4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new am({vertexShader:e4,fragmentShader:t4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xc(new vp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r4=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new n4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,E=new og;E.viewport=new Sr;let D=new og;D.viewport=new Sr;let O=[E,D],k=new bg,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getHandSpace()};function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&fn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&fn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?R:L,a=_.stencil?P:A);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wr(d.textureWidth,d.textureHeight,{format:I,type:T,depthTexture:new Cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wr(f.framebufferWidth,f.framebufferHeight,{format:I,type:T,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(j!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),j=k.near,M=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,k,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new l_;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new og,o.layers.enable(n),o.viewport=new Sr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},i4=new ei,a4=new sr;a4.set(-1,0,0,0,1,0,0,0,1);function o4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function s4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?fn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):fn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l4=null;function u4(){return l4===null&&(l4=new cl(c4,16,16,oe,M),l4.name=`DFG_LUT`,l4.minFilter=S,l4.magFilter=S,l4.wrapS=_,l4.wrapT=_,l4.generateMipmaps=!1,l4.needsUpdate=!0),l4}var d4=class{constructor(e={}){let{canvas:t=cn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=T}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ce,se,ae]),g=new Set([T,A,O,P,N,ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,j=null,te=null,ne=null,F=null;this._outputColorSpace=Ct;let re=0,I=0,L=null,R=-1,ie=null,oe=new Sr,le=new Sr,ue=null,z=new G(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Sr(0,0,fe,pe),ve=new Sr(0,0,fe,pe),ye=!1,be=new wl,xe=new El,Se=!1,Ce=!1,we=new ei,Te=new W,Ee=new Sr,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return L===null?me:1}let B=n;function rt(e,n){return t.getContext(e,n)}let it,at,V,ot,H,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,an,!1),B===null){let t=`webgl2`;if((B=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),pn(`WebGLRenderer: `+e.message),e}function Et(){it=new f1(B),it.init(),St=new E2(B,it),at=new y_(B,it,e,St),V=new w2(B,it),at.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),F=B.createFramebuffer(),ot=new h1(B),H=new i2,st=new T2(B,it,V,H,at,St,ot),ct=new d1(D),lt=new u_(B),wt=new __(B,lt),ut=new p1(B,lt,ot,wt),dt=new _1(B,ut,lt,wt,ot),yt=new g1(B,at,st),gt=new b_(H),ft=new r2(D,ct,it,at,wt,gt),pt=new o4(D,H),mt=new c2,ht=new h2(it),vt=new g_(D,ct,V,dt,p,s),_t=new C2(D,dt,at),Tt=new s4(B,ot,at,V),bt=new v_(B,it,ot),xt=new m1(B,it,ot),ot.programs=ft.programs,D.capabilities=at,D.extensions=it,D.properties=H,D.renderLists=mt,D.shadowMap=_t,D.state=V,D.info=ot}m!==1009&&(E=new y1(m,t.width,t.height,o,r,i));let en=new r4(D,B);this.xr=en,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){en.isPresenting?fn(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)pn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){fn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(oe.copy(_e).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(le.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,an,!1),vt.dispose(),mt.dispose(),ht.dispose(),st.dispose(),H.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),wt.dispose(),Tt.dispose(),ft.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,dn),en.removeEventListener(`sessionend`,mn),gn.stop()};function tn(e){e.preventDefault(),un(`WebGLRenderer: Context Lost.`),k=!0}function nn(){un(`WebGLRenderer: Context Restored.`),k=!1;let e=ot.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Et(),ot.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function an(e){pn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=bt;if(c!==null&&(h=lt.get(c),(g=xt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sn(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),Se===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),x=ht.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),j!==null&&j.updateLights(x.state.lightsArray),Ce=this.localClippingEnabled,(Se=gt.init(this.clippingPlanes,Ce))===!0&&gt.setGlobalState(this.clippingPlanes,t),j!==null&&_t.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function dn(){gn.stop()}function mn(){gn.start()}let gn=new l_;gn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){ln=e,en.setAnimationLoop(e),e===null?gn.stop():gn.start()},en.addEventListener(`sessionstart`,dn),en.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;j!==null&&j.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=E!==null&&(L===null||n)&&E.begin(D,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,L),x=ht.get(e,C.length),x.init(t),x.state.textureUnits=st.getTextureUnits(),C.push(x),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,rn,t.reversedDepth),Ce=this.localClippingEnabled,Se=gt.init(this.clippingPlanes,Ce),b=mt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,D.sortObjects)}_n(e,t,0,D.sortObjects),b.finish(),j!==null&&j.updateLights(x.state.lightsArray),D.sortObjects===!0&&b.sort(he,ge),(tt=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&vt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&gt.beginShadows();let i=x.state.shadowsArray;if(_t.render(i,e,t),Se===!0&&gt.endShadows(),(r&&E.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);tt&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),tt&&vt.render(e),vn(b,e,t)}L!==null&&I===0&&(st.updateMultisampleRenderTarget(L),st.updateRenderTargetMipmap(L)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),wt.resetDefaultState(),R=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],st.setTextureUnits(x.state.textureUnits),Se===!0&&gt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,j!==null&&j.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=dt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Se===!0&&gt.setGlobalState(D.clippingPlanes,n),r&&V.viewport(oe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wr(1,1,{generateMipmaps:!0,type:e?M:T,minFilter:w,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(z),(de=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),tt&&vt.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Se===!0&&gt.setGlobalState(D.clippingPlanes,r),bn(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(z,de),d!==void 0&&(r.viewport=d),D.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=ft.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,D),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ty.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=et),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?D.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:dr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(Se===!0&&(Ce===!0||e!==ie)){let t=e===ie&&r.id===R;gt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wn(r,t,i,s,h):Cn(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,w,v));let T=!1,E=!1,O=!1,k=w.getUniforms(),A=v.uniforms;if(V.useProgram(w.program)&&(O=E=T=!0),r.id!==R&&(R=r.id,E=!0),T||ie!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,O=E=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,b.state.sunShadowMap,st),b.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,st),b.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,b.state.spotShadowMap,st),b.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,b.state.pointShadowMap,st)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,st),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,st),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,st));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&yt.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=u4()),E){if(k.setValue(B,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&tr(A,O),a&&r.fog===!0&&pt.refreshFogUniforms(A,a),pt.refreshMaterialUniforms(A,r,me,pe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ty.upload(B,Tn(v),A,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ty.upload(B,Tn(v),A,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,re=t,I=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,V.viewport(oe),V.scissor(le),V.setScissorTest(ue),R=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else oe.copy(_e).multiplyScalar(me).floor(),le.copy(ve).multiplyScalar(me).floor(),ue=ye;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(oe),V.scissor(le),V.setScissorTest(ue),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}R=-1};function nr(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){pn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=L===null?null:H.get(L).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=nr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=L===null?null:H.get(L).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hn(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ne),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,I=0,L=null,V.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dr._getDrawingBufferColorSpace(e),t.unpackColorSpace=dr._getUnpackColorSpace()}},f4={t:{value:0}},J=e=>new G(e),p4=(e,t,n)=>Math.sin(e*1.3+Math.sin(n*1.7))*Math.sin(t*1.9+Math.sin(e*1.1))*Math.sin(n*1.5+Math.sin(t*2.3)),m4=`uniform float uT,uwK,uwC;varying vec3 vWP;
float causF(vec2 q,float t){vec2 p=mod(q,6.28318)-250.;vec2 i=p;float c=1.,inten=.005;
 for(int n=0;n<4;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}
 c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.5);}
vec3 uwApply(vec3 c0){float y=vWP.y;float w=1.-smoothstep(-.06,.02,y);if(w<=0.)return c0;vec3 c=c0;float d=clamp(-y/2.5,0.,1.);float ca=uwC>0.?causF(vWP.xz*.75,uT*.55):0.;
 c+=c*ca*uwC*(1.-d*.5)*1.8;c*=mix(vec3(1.),vec3(.45,.9,.95),smoothstep(0.,.3,d)*uwK+.25*uwK);vec3 wc=mix(vec3(.02,.36,.42),vec3(.003,.09,.16),d);c=mix(c,wc,clamp(d*1.05,0.,1.)*uwK);
 
 return mix(c0,c,w);}
`,h4={value:1},g4={shallow:{value:new G(`#4fcdc2`)},mid:{value:new G(`#1f93a6`)},spark:{value:new G(`#fff6dc`)},sun:{value:new W(.4,.8,.4)},day:{value:1},night:{value:0}},_4=`float sparks(vec2 p,float t,float day,float sy){float mask=smoothstep(.56,.86,vn(p*.3+vec2(t*.05,t*.02)));if(mask<=0.)return 0.;
 vec2 ps=p*vec2(1.,1.5);float s=vn(ps*15.+t*vec2(.9,.3))*vn(ps*13.1-t*vec2(.4,.7)); 
 return smoothstep(.62+.04*day,.7+.04*day,s)*mask*(.6+.4*sy);}`,v4=`uniform vec3 uwSh,uwMid,uwSpark,uwSun;uniform float uwDay,uwNight;
vec3 uwFilm(vec3 c){float fw=1.-smoothstep(-.04,.02,vWP.y);if(fw<=0.)return c;
 float dep=max(-vWP.y,0.);vec3 ray=cameraPosition-vWP;vec2 p=vWP.xz+ray.xz*(dep/ray.y);float path=dep*length(ray)/ray.y;
 float L0=dot(c,vec3(.3,.59,.11));
 c*=mix(vec3(1.),exp(-path*vec3(.22,.05,.03)),fw);
 c=mix(c,mix(uwSh,uwMid,.5),(1.-exp(-path*.15))*mix(1.,.5,uwNight)*fw);
 c*=mix(1.,.92+.16*vn(mat2(.92,-.52,.3,1.34)*p+uT*vec2(.12,.2)),fw);
 float r1=sin(p.x*6.+uT*1.3+sin(p.y*4.6+uT*.9)*1.7),r2=sin(p.y*7.-uT*1.1+sin(p.x*5.2-uT*.7)*1.5);
 float ln=pow(1.-abs(r1*r2),12.)*mix(.6,.35,uwNight)*fw;
 c+=c*vec3(.9,1.,1.)*ln+vec3(.85,1.,.97)*ln*.07*smoothstep(.05,.4,L0);
 return mix(c,uwSpark,sparks(p,uT,uwDay,uwSun.y)*.7*fw);}
`;function y4(e,t,n,r=``,i=!1){e.uniforms.uT=f4.t,e.uniforms.uwK={value:t},e.uniforms.uwC={get value(){return n*h4.value}};let a=`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
vec3 wp=(modelMatrix*mvPosition).xyz;
${r}
vWP=wp;
mvPosition=viewMatrix*vec4(wp,1.);
gl_Position=projectionMatrix*mvPosition;`;e.vertexShader=`uniform float uT;varying vec3 vWP;
`+e.vertexShader.replace(`#include <project_vertex>`,a);let o=i?m4.replace(`causF(vWP.xz*.75`,`causF((vWP.xz-uwSun.xz/max(uwSun.y,.5)*min(y,0.))*.75`).replace(`varying vec3 vWP;`,`varying vec3 vWP;uniform vec3 uwSun;`):m4;i&&Object.assign(e.uniforms,{uwSh:g4.shallow,uwMid:g4.mid,uwSpark:g4.spark,uwSun:g4.sun,uwDay:g4.day,uwNight:g4.night}),e.fragmentShader=o+(i?b4+_4+v4.replace(`uwSpark,uwSun`,`uwSpark`):``)+e.fragmentShader.replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb=${i?`uwFilm(uwApply(gl_FragColor.rgb))`:`uwApply(gl_FragColor.rgb)`};
#include <tonemapping_fragment>`)}var b4=`float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}`,x4={morning:{sun:`#ffd9a8`,sunI:2.3,sunDir:[-20,12,12],sky:`#cde3f2`,ground:`#a89070`,hemiI:1.15,fog:`#cfc5b6`,exposure:1,shallow:`#5fd0c2`,mid:`#2a98a6`,deep:`#17627f`,spark:`#fff0d0`,unlit:`#f6eee2`,night:0,rays:1,haze:1,vig:`rgba(255,196,140,0.26)`},day:{sun:`#ffefd2`,sunI:2.7,sunDir:[-14,22,16],sky:`#c8e6f4`,ground:`#b39a6c`,hemiI:1.35,fog:`#8db0b8`,exposure:1,shallow:`#4fcdc2`,mid:`#1f93a6`,deep:`#155f80`,spark:`#fff6dc`,unlit:`#fffaf0`,night:0,rays:.45,haze:0,vig:`rgba(255,180,110,0.18)`},sunset:{sun:`#ffc596`,sunI:2,sunDir:[21,8,10],sky:`#f0c2b0`,ground:`#837062`,hemiI:1.08,fog:`#c99e92`,exposure:1.03,shallow:`#45c4e0`,mid:`#2585b0`,deep:`#1f5580`,spark:`#ffb070`,unlit:`#ffd8bc`,night:.35,rays:1,haze:.5,vig:`rgba(255,150,100,0.3)`},night:{sun:`#c9d6ee`,sunI:.95,sunDir:[10,20,14],sky:`#62789a`,ground:`#323c48`,hemiI:1.15,fog:`#26394d`,exposure:1.12,shallow:`#2b6e80`,mid:`#1c4f68`,deep:`#14344c`,spark:`#e4ecf7`,unlit:`#94a9c0`,night:1,rays:0,haze:0,vig:`rgba(40,60,120,0.30)`}},S4=[[0,`night`],[4.5,`night`],[6.5,`morning`],[9.5,`day`],[16.5,`day`],[19,`sunset`],[21.5,`night`],[24,`night`]],C4=e=>e>=0&&e<24?e:(e%24+24)%24,w4=e=>e*e*(3-2*e);function T4(e){let t=C4(e);for(let e=1;e<S4.length;e++){let[n,r]=S4[e],[i,a]=S4[e-1];if(t<=n)return{a,b:r,k:w4((t-i)/(n-i))}}return{a:`night`,b:`night`,k:0}}var E4=e=>e.match(/[\d.]+/g).map(Number);function e3(e){let{a:t,b:n,k:r}=T4(e),i=x4[t],a=x4[n],o=e=>new G(i[e]).lerp(new G(a[e]),r),s=e=>i[e]+(a[e]-i[e])*r,c=E4(i.vig),l=E4(a.vig),u=c.map((e,t)=>e+(l[t]-e)*r);return{sun:o(`sun`),sunI:s(`sunI`),sunDir:new W(...i.sunDir).lerp(new W(...a.sunDir),r).normalize(),sky:o(`sky`),ground:o(`ground`),hemiI:s(`hemiI`),fog:o(`fog`),exposure:s(`exposure`),shallow:o(`shallow`),mid:o(`mid`),deep:o(`deep`),spark:o(`spark`),unlit:o(`unlit`),night:s(`night`),rays:s(`rays`),haze:s(`haze`),vig:`rgba(${Math.round(u[0])},${Math.round(u[1])},${Math.round(u[2])},${u[3].toFixed(3)})`}}var t3=()=>{let e=new Date;return e.getHours()+e.getMinutes()/60+e.getSeconds()/3600},n3={morning:6.8,day:12,sunset:19,night:23.5},r3=e=>(e-480)/32,i3=e=>(e-600)/32,a3=e=>[r3(e[0]),i3(e[1])];function o3(e,t,n=12){let r=[e],i=e;for(let[e,a,o]of t){for(let t=1;t<=n;t++){let s=t/n,c=1-s,l=c*c*c,u=3*c*c*s,d=3*c*s*s,f=s*s*s;r.push([l*i[0]+u*e[0]+d*a[0]+f*o[0],l*i[1]+u*e[1]+d*a[1]+f*o[1]])}i=o}return r}var s3=o3([960,300],[[[930,300],[900,280],[870,282]],[[840,284],[820,300],[790,298]],[[760,296],[740,272],[700,270]],[[660,268],[640,282],[600,278]],[[560,274],[520,252],[480,254]],[[440,256],[410,276],[370,276]],[[330,276],[300,256],[260,258]],[[220,260],[190,280],[140,282]],[[90,284],[40,262],[0,268]]]).map(a3).sort((e,t)=>e[0]-t[0]),c3=e=>.3*Math.sin(e*.36+.6)+.09*Math.sin(e*.93+2.2),l3=e=>{let t=r3(720)+.5,n=Math.exp(-(((e-t)/2.2)**4));return(u3(e)+c3(e))*(1-n)+(u3(t)+c3(t))*n};function u3(e){let t=s3;if(e<=t[0][0])return t[0][1];if(e>=t[t.length-1][0])return t[t.length-1][1];let n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i][0]<=e?n=i:r=i}let[i,a]=t[n],[o,s]=t[r];return o===i?a:a+(e-i)/(o-i)*(s-a)}var d3=o3([30,880],[[[60,818],[164,810],[248,863]],[[306,902],[342,950],[338,1e3]],[[342,1070],[286,1108],[200,1112]],[[106,1120],[16,1112],[26,1012]],[[24,976],[20,906],[30,880]]]).map(a3),f3=(()=>{let e=d3.length,t=d3.reduce((e,t)=>e+t[0],0)/e,n=d3.reduce((e,t)=>e+t[1],0)/e;return d3.map(([r,i],a)=>{let[o,s]=d3[(a-1+e)%e],[c,l]=d3[(a+1)%e],u=-(l-s),d=c-o,f=Math.hypot(u,d)||1;u/=f,d/=f,u*(t-r)+d*(n-i)<0&&(u=-u,d=-d);let p=Math.atan2(i-n,r-t),m=.85+.15*Math.sin(p*3)+.9*Math.max(0,Math.cos(p-.1))**3;return[r+u*m,i+d*m]})})(),p3=function(e,t=.45){let n=[e[0]];for(let r=0;r<e.length-1;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)],c=Math.max(2,Math.round(Math.hypot(o[0]-a[0],o[1]-a[1])/t));for(let e=1;e<=c;e++){let t=e/c,r=t*t,l=r*t,u=(e,n,i,a)=>.5*(2*n+(-e+i)*t+(2*e-5*n+4*i-a)*r+(-e+3*n-3*i+a)*l);n.push([u(i[0],a[0],o[0],s[0]),u(i[1],a[1],o[1],s[1])])}}return n}([[7.38,-28.12],[7.15,-26.5],[5.95,-24.7],[6.15,-22.5],[8.5,-21],[9.65,-19],[9.05,-16.7],[8.1,-15.1]]),m3=p3[0],h3=(()=>{let[e,t]=p3[0],[n,r]=p3[1],i=Math.hypot(n-e,r-t);return{c:[e-(n-e)/i*1.45,t-(r-t)/i*1.45],rx:2.4,rz:1.6}})(),g3={c:[h3.c[0]+.5,h3.c[1]-h3.rz-3.4],r:2.6,h:2.6},_3=(e,t)=>b3((e-h3.c[0])/h3.rx,(t-h3.c[1])/h3.rz,v3),v3=e=>1+.18*Math.sin(2*e)+.1*Math.cos(3*e)+.05*Math.cos(5*e),y3=e=>1+.13*Math.sin(2*e+2.9)+.1*Math.sin(3*e+.4)+.05*Math.sin(5*e+1.7);function b3(e,t,n){return Math.hypot(e,t)/n(Math.atan2(t,e))}function x3(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function S3(e,t,n,r=!0){let i=1/0,a=r?e.length:e.length-1;for(let r=0;r<a;r++){let[a,o]=e[r],[s,c]=e[(r+1)%e.length],l=s-a,u=c-o,d=l*l+u*u,f=d?Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/d)):0;i=Math.min(i,Math.hypot(t-a-f*l,n-o-f*u))}return i}var C3=(e,t,n)=>(x3(e,t,n)?1:-1)*S3(e,t,n),w3=(e,t)=>C3(f3,e,t)+.42*p4(e*.55,13,t*.55)+.18*p4(e*1.9,14,t*1.9),T3=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},E3=-2.6,e6=r3(720),t6=.35,n6=2.6,r6=e6+.5,i6=[[2.6,5.8],[4.2,4.7],[5.6,3.85],[6.7,3.38],[8,3.2],[9.3,3.38],[10.4,3.85],[11.8,4.7],[13.4,5.8]];function a6(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(t-r)/(a-r)*(o-i)}return e[e.length-1][1]}var o6=e=>a6(i6,e),s6=o6(r6)+.1,c6=e=>T3(.5,3.5,e)*(1-T3(13,16.5,e)),l6=e=>T3(3.8,5.8,e)*(1-T3(10.2,12.2,e)),u6=(e,t)=>{let n=o6(e);return c6(e)*T3(n-.3,n+.1+5.5*(1-l6(e)),l3(e)-t)},d6={c:[r6-.15,l3(e6)+1],rx:1.5,rz:.8,y:-1},f6={c:[r6+.05,l3(e6)-1.75],rx:1.6,rz:1,y:2.45},p6=(e,t)=>b3((e-f6.c[0])/f6.rx,(t-f6.c[1])/f6.rz,y3),m6=[[[f6.c[0]-.2,f6.c[1]+f6.rz][0],.78],[f6.c[0]+1.45,.2]],h6=(e,t)=>Math.hypot((e-d6.c[0])/d6.rx,(t-d6.c[1])/d6.rz);{let[e,t]=p3[p3.length-1],n=l3(r6)-s6,r=Math.max(1,Math.round((n-t)/.25));for(let i=1;i<=r;i++)p3.push([e+(r6-e)*(i/r),t+(n-t)*(i/r)])}var g6={x0:16.5,x1:27},_6=[[-40,3],[-28.5,3],[-26.5,5],[-14,5],[-10.2,1.7],[-6.2,1.7],[-5.5,.6],[-4.1,.6],[-3.3,1.9],[.2,1.9],[1.8,0],[9.9,0],[11.2,4],[13.6,4],[15.2,2.6],[17.6,2.6],[26,2.6],[28,3],[40,3]];function v6(e){let t=_6;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0])return t[n-1][1]+(t[n][1]-t[n-1][1])*T3(t[n-1][0],t[n][0],e);return t[t.length-1][1]}function y6(e){return(v6(e-1)+v6(e-.5)+v6(e)+v6(e+.5)+v6(e+1))/5}var b6=e=>T3(.2,1.2,y6(e)),x6=e=>b6(e)*(1-.5*T3(-17,-11,e)*(1-T3(8,14,e))),S6=e=>(x6(e-2.4)+x6(e-1.2)+x6(e)+x6(e+1.2)+x6(e+2.4))/5,C6=e=>T3(2,4.2,y6(e)),w6=e=>T3(g6.x0,g6.x0+1.2,e)*(1-T3(g6.x1-1.2,g6.x1,e)),T6={c:[r3(240)+.4,i3(258)-2.5],r:2},E6=-4.8,eb=[E6,l3(E6)-1.2];function tb(e,t){let n=l3(e)-t,r=y6(e),i=n-r,a=C6(e),o=p4(e*.45,3.1,.7),s=p4(e*.9,7.3,1.9),c=Math.max(.06,1-.9*a*(1-T3(3,8,i))),l=.35*Math.exp(-((e-e6)**2)/4),u=c*((.6+.35*o)*T3(0,.45+.25*(s+1),i)+(.6+.35*s+l)*T3(.7,1.3+.3*(o+1),i)),d=g3.h*Math.exp(-((e-g3.c[0])**2+(t-g3.c[1])**2)/(g3.r*g3.r)),f=n>=0?.15+.14*T3(0,Math.max(r,.5),n)+u+1.1*T3(2,16,n)+2.6*T3(6,26,n)+.22*p4(e*.8,1.3,t*.8)*T3(.6,2.5,i)+d:.15+n*(1.25-1.1*S6(e)),p=e-e6,m=p<0?1-T3(2.4,4.6,-p):1-T3(2.3,3.9,p);if(m>0){let r=n6+.06*Math.sin(e*3.1+t*2.3)*T3(.85,1.5499999999999998,n);f=Math.max(f,f+(r-f)*m*T3(.04999999999999999,t6,n)*(1-T3(9.35,12.35,n)))}let h=u6(e,t);h>0&&(f=Math.max(f,f+(6+d+.25*p4(e*.5,6.1,t*.5)*T3(.5,2,n-o6(e))+function(e,t){let n=t+.7*p4(e*.35,4.4,1.3);return .55*(T3(3,3.7,n)+T3(6.6,7.3,n)+T3(10.2,10.9,n))+.35*T3(12,18,n)}(e,n-o6(e))-f)*h));let g=C3(d3,e,t),_=g>=0?.12+.3*T3(0,1.4,g)+.08*T3(0,.8,C3(f3,e,t)):.12+g*.34-Math.max(0,-g-.8)*.2;return Math.max(f,_,lb(e,t),E3)}var nb,rb,ib=4,ab=1.6,ob=()=>rb??=[h3.c[0]+Math.cos(ib)*h3.rx*v3(ib)*ab,h3.c[1]+Math.sin(ib)*h3.rz*v3(ib)*ab];function sb(e,t){let n=tb(e,t);{let[r,i]=ob(),a=Math.hypot(e-r,t-i);a<1.4&&(n+=(tb(r,i)-n)*(1-T3(.85,1.35,a)))}let[r,i]=T6.c,a=Math.hypot(e-r,t-i);if(a>T6.r+4)return n;nb??={c:tb(r,i),top:tb(eb[0],eb[1])};let o=1-T3(T6.r+.2,T6.r+1.3,a),s=nb.c,c=r-eb[0],l=i-eb[1],u=Math.max(0,Math.min(1,((e-eb[0])*c+(t-eb[1])*l)/(c*c+l*l))),d=1-T3(.5,1.2,Math.hypot(e-eb[0]-u*c,t-eb[1]-u*l)),f=Math.max(.05,1-(T6.r+.2)/Math.hypot(c,l));return d>o&&(o=d,s=nb.top+(nb.c-nb.top)*Math.min(1,u/f)),n+(s-n)*o}var cb=[];function lb(e,t){let n=E3;for(let r of cb){let i=e-r.c[0],a=t-r.c[1],o=Math.cos(r.rot),s=Math.sin(r.rot),c=i*o-a*s,l=i*s+a*o,u=Math.hypot(c/r.rx,l/r.rz);n=Math.max(n,r.top-(r.top-E3)*T3(.6,1.9,u)-.06*p4(e*2,4,t*2))}return n}var ub=(()=>{let e=1/0;for(let t=0;t<Math.PI*2;t+=.1)for(let n of[1.15,1.3,1.5])e=Math.min(e,tb(h3.c[0]+Math.cos(t)*h3.rx*n*v3(t),h3.c[1]+Math.sin(t)*h3.rz*n*v3(t)));return e-.2})();function db(e,t,n){let r={d:1/0,i:0,t:0};for(let i=0;i<e.length-1;i++){let[a,o]=e[i],[s,c]=e[i+1],l=s-a,u=c-o,d=l*l+u*u,f=d?Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/d)):0,p=Math.hypot(t-a-f*l,n-o-f*u);p<r.d&&(r={d:p,i,t:f})}return r}var fb=(()=>{let e=[];return p3.forEach(([t,n],r)=>{let i=Math.hypot(t-r6,n-(l3(r6)-s6))<.9,[a,o]=p3[Math.max(0,r-1)],[s,c]=p3[Math.min(p3.length-1,r+1)],l=Math.hypot(s-a,c-o)||1,u=-(c-o)/l*1.2,d=(s-a)/l*1.2,f=Math.min(sb(t,n),...i?[]:[sb(t+u,n+d),sb(t-u,n-d)])-.14;if(!r)return e.push(Math.min(f,ub));let[p,m]=p3[r-1],h=.012*Math.hypot(t-p,n-m);e.push(Math.min(e[r-1]-h,f))}),e})(),pb=p3[p3.length-1];function mb(e,t){let n=db(p3,e,t);return{d:n.d,y:fb[n.i]+(fb[n.i+1]-fb[n.i])*n.t}}function hb(e,t,n){let r=_3(e,t);r<1.2&&(n=Math.min(n,n+(ub-.1-.7*(1-Math.min(1,r)**2)-n)*(1-T3(.9,1.2,r))));let[i,a]=ob(),o=T3(0,.9,(h3.c[1]-t)/h3.rz/Math.max(r,.01))*T3(.9,1.4,Math.hypot(e-i,t-a));return o>0&&r>.9&&(n=Math.min(n,n+(ub+.08+(r-1)*h3.rz-n)*o)),n}var gb=(()=>{let e=[],[t,n]=[g3.c[0]-.2,g3.c[1]+.4],[r,i]=[h3.c[0]+.3,h3.c[1]-h3.rz*.55],a=(e,t)=>hb(e,t,tb(e,t));for(let o=0;o<=30;o++){let s=o/30,c=t+(r-t)*s+.12*Math.sin(s*9),l=n+(i-n)*s,u=r-t+1.08*Math.cos(s*9),d=i-n,f=Math.hypot(u,d),p=-d/f,m=u/f,h=a(c,l);for(let e of[.45,.6,.75])h=Math.min(h,a(c+p*e,l+m*e),a(c-p*e,l-m*e));e.push([c,h-.12,l])}let o=e.map(e=>e[1]);return e.forEach((e,t)=>e[1]=(o[Math.max(0,t-1)]+o[t]+o[Math.min(o.length-1,t+1)])/3),e.forEach((t,n)=>t[1]=Math.max(ub+.015,n?Math.min(e[n-1][1],t[1]):t[1])),e})(),_b=gb.map(([e,,t])=>[e,t]),vb=(()=>{let[e,t,n]=gb[0],[r,,i]=gb[3],a=Math.hypot(r-e,i-n),o=[(r-e)/a,(i-n)/a],s=[e-o[0]*.25,n-o[1]*.25];return{mouth:[e,n],gate:s,f:o,c:[e-o[0]*1.1,n-o[1]*1.1],r:2.1,w:1.6,h:.95,depth:1.5,floorY:t-.02}})();function yb(e,t){let n=e-vb.gate[0],r=t-vb.gate[1];return{a:n*vb.f[0]+r*vb.f[1],b:-n*vb.f[1]+r*vb.f[0]}}var bb=(()=>{let[e,t]=vb.f,n=gb.filter(([e,,t])=>yb(e,t).a>.5),r=vb.floorY+.01,i=ub+.015,a=e=>{for(let t=1;t<n.length;t++)if(n[t][1]<=e){let r=n[t-1],i=n[t];return r[2]+(i[2]-r[2])*Math.min(1,Math.max(0,(r[1]-e)/Math.max(1e-6,r[1]-i[1])))}return n.at(-1)[2]},o=e=>{let t=Math.max(1,gb.findIndex(t=>t[2]>=e)),n=gb[t-1],r=gb[t];return n[0]+(r[0]-n[0])*(e-n[2])/(r[2]-n[2])},s=[.13,.41,.56,.85].map(e=>r+(i-r)*e),c=[vb.gate[0]+e*.52,vb.gate[1]+t*.52],l=[c[1],...s.map(e=>a(e-.1)),a(i+.01)],u=[r,...s,i],d=[0,.07,-.15,.05,-.11,0],f=[0,.14,.27,.12,.24],p=[];p.push({x:vb.gate[0]+e*.2,y:r,z:vb.gate[1]+t*.2,w:.17,fall:0},{x:c[0],y:r-.01,z:c[1],w:.17,fall:.3});for(let e=1;e<u.length;e++){let t=e===u.length-1,n=l[e-1]+(t?.4:.13),r=t?n+.75:l[e],i=u[e];for(let a=0;a<=8;a++){let s=a/8,c=n+(r-n)*s,l=Math.sin(Math.PI*s),u=t?.24+.2*s:.17+f[e]*l**.7;p.push({x:o(c)+d[e]*l,y:i-(t?0:.02*s),z:c,w:u,fall:a===0?1:Math.max(0,.75-s*1.8)})}}return p})(),xb=bb.map(e=>yb(e.x,e.z));function Sb(e,t){let n=yb(e,t),r=bb.length-2,i=0;for(;i<r&&xb[i+1].a<n.a;)i++;let a=xb[i],o=xb[i+1],s=(n.a-a.a)/(o.a-a.a),c=Math.min(1,Math.max(0,s)),l=bb[i],u=bb[i+1],d=l.w+(u.w-l.w)*c,f=Math.abs(s-c)*(o.a-a.a);return{out:Math.hypot(n.b-(a.b+(o.b-a.b)*c),f)-d,y:l.y+(u.y-l.y)*c,w:d}}var Cb={x0:5.7,x1:9.9,z0:-36,z1:-31};function wb(e,t,n){let{out:r,y:i,w:a}=Sb(e,t);if(r>.6)return n;let o=r<0?i-.03-.13*(1-((r+a)/a)**2):(()=>{let e=i-.03+.13*T3(0,.14,r);return e+(n-e)*T3(.08,.6,r)})();return o<n?o:n+(o-n)*T3(1,1.12,Eb(e,t))*T3(.04,.14,i-ub)}var Tb=(e,t)=>Math.min(Math.max(0,Sb(e,t).out+.22),Math.max(0,Eb(e,t)-.75)*.9);function Eb(e,t){let n=yb(e,t);return Math.hypot((n.a+.6)/1.05,n.b/1.15)}function e8(e,t){let n=sb(e,t);if(n<.15){let r=t-l3(e);if(r>0){let i=Math.exp(-((e-e6)**2)/.8)*(1-T3(1,2.5,r)),a=S8(e,t)*(1-i),o=b8(r,S6(e))+.05*p4(e*1.3,4.4,t*1.3)*T3(1,3,r);o>n&&(n+=(o-n)*a)}}n=hb(e,t,n);{let r=yb(e,t);r.a>-vb.depth-.15&&r.a<.2&&Math.abs(r.b)<vb.w/2+.12&&(n=Math.min(n,vb.floorY-.04));let i=Eb(e,t);if(i<1.8){let e=vb.floorY-.2+.18*T3(.7,1,i)+.13*T3(1,1.13,i),t=e+(n-e)*T3(1.1,1.8,i);n=t<n?t:n+(t-n)*T3(-.35,0,r.a)}Math.abs(e-g3.c[0])<4&&t>g3.c[1]-3&&t<h3.c[1]+1&&(n=wb(e,t,n))}let r=l3(e)-t;Math.abs(e-e6);let i=l3(pb[0])-pb[1],a=mb(e,t),o=1+.75*(1-T3(.6,3,Math.hypot(e-pb[0],t-pb[1])));if(a.d<1.1*o+.4&&r>i-.05&&n>4){let r=.6*o,i=T3(1.3,2.6,Math.hypot(e-pb[0],t-pb[1]))*T3(.3,1.4,Math.hypot(e-m3[0],t-m3[1])),s=a.y-.12-.23*i*Math.max(0,1-(a.d/r)**2);n=Math.min(n,s+(n-s)*T3(r*(1-.2*i),1.1*o+.4,a.d))}{let r=p6(e,t);r<1.3&&(n=Math.min(n,n+(f6.y-.1-.45*(1-Math.min(1,r)**2)-n)*(1-T3(1,1.3,r))))}for(let[i,a]of m6.slice(0,1)){let o=Math.abs(e-i);if(o<a+.3&&t>f6.c[1]&&r>-1.5){let r=p6(e,t);r>1.12&&(n+=(Math.min(n,-.45)-n)*(1-T3(a*.9,a+.3,o))*T3(1.16,1.3,r))}}{let r=h6(e,t),i=(1-T3(1,1.6,r))*T3(-.15,.1,t-l3(e));i>0&&(n=Math.min(n,n+(d6.y+.75*Math.min(1,r)**2-n)*i))}if(n<-1.75){let r=x8(e,t);r>0&&(n+=(v8+.06*p4(e*1.3,4.4,t*1.3)-n)*r)}if(n>-1.75&&n<.15){let r=C8(e,t)*(1-T3(-.5,.15,n))*b6(e)*(1-T3(-3.6,-.7,C3(d3,e,t)));r>0&&(n+=(v8+.06*p4(e*1.3,4.4,t*1.3)-n)*r)}return n}var t8=(e,t,n,r)=>({x0:r3(e),z0:i3(t),x1:r3(e+n),z1:i3(t+r)}),n8=t8(160,330,140,216),r8=t8(161,338,107,110),i8=t8(300,330,348,36),a8=t8(264,546,36,336),o8=t8(264,882,36,48),s8={c:[6.7,-7.5],rx:1.6,rz:1.3},c8={x0:r3(648)-.02,z0:i3(330),x1:5.75,z1:i3(366)},l8=Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2+.3;return[s8.c[0]+Math.cos(n)*s8.rx*.8,s8.c[1]+Math.sin(n)*s8.rz*.8]}),u8=(()=>{let e=[6.42,-7.3];return{p:e,ry:Math.atan2(-(l3(e6)-e[1]),e6+.3-e[0])}})(),d8=(e,t,n=0)=>((e-s8.c[0])/(s8.rx-n))**2+((t-s8.c[1])/(s8.rz-n))**2<=1,f8={x:eb[0],w:.875,z0:n8.z0,z1:eb[1]},p8=.5,m8=p8,h8=3.375,g8=[[0,0],[1,0],[0,1],[1,1],[2,0],[2,1],[0,2],[1,2],[2,2],[0,3],[1,3],[2,3]];function _8(e){let[t,n]=g8[e-1];return[r3(312)+t*h8+1.5,i3(378)+n*h8+1.5]}var v8=-1.75,y8=null,b8=(e,t=0)=>{let n=3.4+8.6*t,r=Math.min(1,Math.max(0,e/n)),i=1-(1-r)*(1-r);return .15-1.9*(i+(.12*r+.88*r*r*(3-2*r)-i)*t)};function x8(e,t){return Math.max(C8(e,t),S8(e,t))}function S8(e,t){let n=t-l3(e);return n<-.5?0:1-T3(0,26,n-9)}function C8(e,t){if(!y8){let e=Array.from({length:12},(e,t)=>_8(t+1)),t=2.1;y8={x0:Math.min(...e.map(e=>e[0]))-t,x1:Math.max(...e.map(e=>e[0]))+t,z0:Math.min(...e.map(e=>e[1]))-t,z1:Math.max(...e.map(e=>e[1]))+t}}let n=y8;return 1-T3(0,5,Math.hypot(Math.max(n.x0-e,0,e-n.x1),Math.max(n.z0-t,0,t-n.z1))+(1.1*p4(e*.27,7.3,t*.27)+.5*p4(e*.7,2.1,t*.7)))}var w8=(e,t)=>[r3(e),i3(t)],T8=1.1,E8=1.5*T8,ex=1.3*T8,tx=[-12,-9.6,-7.2],nx=11.85,rx={warehouse:{x0:-10.525,z0:8.55,x1:-8.275,z1:10.05},niche:{x0:-11.4,z0:8.55,x1:-10.525,z1:10.05},street:{x0:-12.4,z0:10.2,x1:-6.2,z1:11},feed:[{k:`duck`,c:[tx[0],nx]},{k:`worms`,c:[tx[1],nx]}]},ix=E8,ax=ex,ox={c:[8.6,9.6],rot:28*Math.PI/180},sx=1.45,cx=[ox.c[0]-Math.cos(ox.rot)*1.9*.44999999999999996,ox.c[1]+Math.sin(ox.rot)*1.9*.44999999999999996];2.4*sx;var lx=[ox.c[0]+Math.cos(ox.rot)*1.9,ox.c[1]-Math.sin(ox.rot)*1.9],ux=[{c:[lx[0]+.45,lx[1]-.6],sx:1.5,sz:.8},{c:[lx[0]+1.6,lx[1]+.35],sx:.8,sz:.55,sy:.5},{c:[lx[0]-.7,lx[1]-1.45],sx:.6,sz:.42,sy:.4},{c:[lx[0]+1.1,lx[1]-1.75],sx:.45,sz:.32,sy:.32},{c:w8(908,888),sx:.95,sz:.5}],dx=[[lx[0]+2.4,lx[1]-.7,.5],[lx[0]-.2,lx[1]+.9,.42],[lx[0]+.3,lx[1]-2.6,.38],[lx[0]+2.1,lx[1]+1.4,.34]];cb.push({c:[ox.c[0]-.5,ox.c[1]+.3],rx:3.2,rz:1.9,rot:ox.rot,top:-.75});for(let e of ux)cb.push({c:e.c,rx:e.sx*1.5,rz:e.sz*1.6+.3,rot:0,top:-.6});for(let[e,t,n]of dx)cb.push({c:[e,t],rx:n*1.8,rz:n*1.8,rot:0,top:-.62});var fx=[],px=[[20,270,12],[52,268,9],[96,280,14],[130,286,8],[168,276,11],[290,262,10],[330,274,13],[366,280,9],[404,272,12],[446,260,10],[490,258,13],[524,266,9],[626,282,11],[662,274,9],[700,272,14],[742,282,10],[782,298,12],[820,296,9],[860,286,13],[904,296,10],[944,300,12],[560,282,9],[600,284,10]].filter((e,t)=>t%2==0).map(([e,t,n])=>[r3(e),i3(t),n/32]).filter(([e,t])=>y6(e)<.5&&h6(e,t)>1.6),mx=[[60,90,40],[140,190,34],[230,80,44],[340,190,38],[420,80,40],[500,200,30],[560,100,42],[780,200,36],[860,90,44],[920,220,30]].map(([e,t,n])=>[r3(e),i3(t),n/32]),hx=[[e6+2.7,.5,.8],[15.2,.9,1]],gx=(()=>{let e=vx(91),t=[],n=(n,r,i,a)=>{t.push([n,r,i]);for(let o=0;o<a;o++){let a=e()*6.28,o=.2+e()*.16,s=i+o+.05+e()*.25;t.push([n+Math.cos(a)*s,r+Math.sin(a)*s*.7,o])}};for(let[e,t,r,i]of[[-24,-.9,.7,2],[-19.5,.3,.6,1],[-15.5,-.5,.7,2],[-12.5,.45,.55,1],[9.5,-.2,.6,2],[18,.2,.65,1]])n(e,l3(e)+t,r,i);return t.filter(([e,t,n])=>e8(e,t)>-.3&&!(e>-12.5-n-.3&&e<-9.4+n+.3&&t>-8.5-n-.3&&t<-2+n+.3))})(),_x=[];function vx(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}var yx=ob();function bx(e,t,n,r=!1){let i=l3(e)-t;return!(i<(r?1:1.8)||!r&&i<y6(e)+.6||Math.hypot(e-T6.c[0],t-T6.c[1])<T6.r+.8+n*.4||mb(e,t).d<1.3||Math.hypot(e-pb[0],t-pb[1])<n+.8||Math.hypot(e-yx[0],t-yx[1])<1.8+n||t>yx[1]&&t<yx[1]+9&&Math.abs(e-yx[0])<1.6+n*.6||c6(e)>.3&&Math.abs(e-r6)<2.6&&i<o6(e)+1.6+n*.3||l6(e)>.2&&Math.abs(i-o6(e))<.7||l6(e)>.3&&Math.abs(e-r6)<4.5&&i<o6(e)||Math.hypot(e-T6.c[0],t-T6.c[1])<T6.r+.8||Math.abs(e-f8.x)<1&&i<2.5||S3([eb,T6.c],e,t,!1)<1+n*.3||_3(e,t)<1+(n+.4)/h3.rz||t>h3.c[1]&&t<h3.c[1]+h3.rz+4.5&&Math.abs(e-h3.c[0])<h3.rx+.8+n*.5||S3(_b,e,t,!1)<n*.6+.4||Math.hypot(e-vb.c[0],t-vb.c[1])<vb.r+.3+n*.5)}function xx(){let e=vx(7),t=[],n=(e,n,r)=>!t.some(([t,i,a])=>Math.hypot(t-e,i-n)<(a+r)*.55);for(let[e,r,i]of mx){let a=i*1.55;bx(e,r,a)&&n(e,r,a)&&t.push([e,r,a,2.4+i*1.5])}for(let r=-14;r>-45;r-=2.1)for(let i=-26;i<26;i+=2.3){let a=i+e()*1.6,o=r+e()*1.4,s=1.3+e()*.8,c=2.6+e()*2.4;bx(a,o,s)&&n(a,o,s)&&t.push([a,o,s,c])}for(let r=-12;r>f5.z0+4;r-=3.6)for(let i=f5.x0+2;i<f5.x1-2;i+=3.8){if(r>-45&&Math.abs(i)<26)continue;let a=i+e()*2,o=r+e()*2,s=1.7+e()*.9,c=3+e()*2.6;bx(a,o,s)&&n(a,o,s)&&t.push([a,o,s,c])}for(let r=f5.x0+2;r<f5.x1-2;r+=2.6){let i=r+e(),a=l3(i)-Math.max(2.4,y6(i)+1.4)-e()*1.2,o=.9+e()*.4,s=1.4+e()*1.2;C6(i)<.3&&bx(i,a,o)&&n(i,a,o)&&t.push([i,a,o,s])}return t}var Sx={"palm-a":4,"palm-b":4,"palm-c":3.1,"palm-d":1.3,"palm-e":3.6,"palm-f":4.6},Cx=[{c:[-13.6,11],h:3.7,lean:.42,dir:2.5,m:`palm-b`},{c:[-5,12.4],h:2.8,lean:.67,dir:Math.PI/4,m:`palm-c`},{c:[-11.9,9],h:4.3,lean:.08,dir:Math.PI/2,m:`palm-f`}],wx=[Cx.find(e=>e.m===`palm-f`).c,Cx.find(e=>e.m===`palm-b`).c];function Tx(e){let t=vx(31),n=[],r=(t,n)=>e.some(([e,r,i])=>Math.hypot(e-t,r-n)<i*.75+.35)||gx.some(([e,r,i])=>Math.hypot(e-t,r-n)<i+.4),i=(e,t)=>bx(e,t,.9,!0)&&!r(e,t)&&!n.some(n=>Math.hypot(n.c[0]-e,n.c[1]-t)<2.6);for(let e=-27;e<27;e+=3.4){let r=e+t()*1.8;for(let e of[1.9,2.3,2.8]){let a=l3(r)-e-t()*.3;if(i(r,a)){let e=.22+t()*.25,i=t();n.push({c:[r,a],h:3+t()*1.4,lean:e,dir:Math.PI/2+(t()-.5)*1.1,m:i<.2?`palm-f`:i<.32?`palm-e`:e>.32?`palm-b`:`palm-a`});break}}}let a=vx(37);for(let e=-27;e<27;e+=2.9){if(C6(e)<.7||a()<.35)continue;let t=2+ +(a()<.4),i=e+a()*1.2,o=1.3+a()*Math.max(.5,y6(i)-2.2);for(let e=0;e<t;e++){let e=i+(a()-.5)*2.2,t=l3(e)-o-(a()-.5)*1.4;if(!bx(e,t,.9,!0)||r(e,t)||n.some(n=>Math.hypot(n.c[0]-e,n.c[1]-t)<1.5))continue;let s=a(),c=l3(e)-t<2.2,l=.25+a()*.22,u=c&&s<.35?`palm-c`:s<.5?`palm-b`:s<.62?`palm-e`:s<.78?`palm-f`:s<.88?`palm-d`:`palm-a`,d=u===`palm-d`?1.1+a()*.4:u===`palm-c`?2.5+a()*.6:3.1+a()*1.3;n.push({c:[e,t],h:d,lean:u===`palm-c`?.67:u===`palm-d`?.05:l,dir:Math.PI/2+(a()-.5)*1.2,m:u})}}return n}var Ex={x0:-3.4,x1:-.4,d0:.35,d1:1.5};function e5(e){let t=vx(113),n=[...gx.map(([e,t,n])=>[e,t,n+.15]),...e.map(e=>[e.c[0],e.c[1],.35])];n.push(...s5());let r=(e,t,r)=>n.every(([n,i,a])=>Math.hypot(e-n,t-i)>a+r)&&!c5(e,t,r),i=(e,t)=>e8(e,t)>.06,a=(e,t,a,o,s,c,l=!0)=>l&&!i(t,a)||!r(t,a,o)||x3(d3,t,a)?!1:(e.push([t,a,s,c]),n.push([t,a,o]),!0),o=rx,s=(e,t,n,r)=>t>e.x0-r&&t<e.x1+r&&n>e.z0-r&&n<e.z1+r,c=(e,t)=>s(o.warehouse,e,t,.4)||s(o.niche,e,t,.1)||s(o.street,e,t,.2)||tx.some(n=>Math.abs(e-n)<1.225&&Math.abs(t-11.85)<1.1150000000000002),l=[],u=[],d=[],f=[],p=[];for(let a of e){if(a.m===`palm-d`||t()<.2)continue;let e=a.h*Math.sin(a.lean)*.8+.4+t()*.5,o=a.dir+(t()-.5)*1.2,s=a.c[0]+Math.cos(o)*e,u=a.c[1]+Math.sin(o)*e;i(s,u)&&r(s,u,.2)&&!c(s,u)&&(l.push([s,u,t()*6.28,.9+t()*.3]),n.push([s,u,.25]))}for(let[e,t,n]of[[-24.6,.9,.3],[-16.8,.7,-.4],[11.6,.8,.2],[20.5,.6,2.8]])[0,.8,-.8,1.6,-1.6].some(r=>a(u,e+r,l3(e+r)-t,.9,n,1));[-1.1,-1.6,-.7,-2.2,-2.8].some(e=>[(Ex.d0+Ex.d1)/2,Ex.d1-.2,Ex.d0+.2].some(t=>a(d,e,l3(e)-t,.2,.7,1)));for(let e=-27;e<27;e+=.55){if(y6(e)<.8||t()<.35)continue;let n=l3(e)-y6(e)-.1-t()*.9;a(f,e+(t()-.5)*.4,n,.2,t()*6.28,.8+t()*.5),C6(e)>.6&&t()<.12&&a(f,e,l3(e)-1.2-t()*(y6(e)-1.2),.2,t()*6.28,.6+t()*.3)}let m=C5.map(e=>[e.p[0],e.p[1],w5[e.k]]);for(let e=7.5;e<17;e+=.32)for(let i=-14;i<-4.5;i+=.32){let a=i+(t()-.5)*.25,o=e+(t()-.5)*.25;if(!x3(d3,a,o)||c(a,o)||!r(a,o,.15)||m.some(([e,t,n])=>Math.hypot(a-e,o-t)<n+.2)||S3(wx,a,o,!1)<.4||[o8,a8,i8].some(e=>s(e,a,o,.15)))continue;let l=w3(a,o),u=Math.abs(l+.02)<.13;(u&&t()<.85||l>.35&&t()<.035)&&(f.push([a,o,t()*6.28,u?.55+t()*.45:.45+t()*.3]),n.push([a,o,.12]))}for(let e=-26;e<26;e+=1.9)C6(e)<.6||t()<.3||a(p,e+t(),l3(e)-y6(e)-.5-t()*.6,.35,t()*6.28,.9+t()*.4);return{coco:l,drift:u,bottle:d,grass:f,helic:p}}var t5=[{p:[-25.4,-15.6]},{p:[-1.3,-11.75]},{p:[-23.6,-13.3]},{p:[13.6,-12.2]},{p:[-16.2,-12]},{p:[-17.7,-12.3]},{p:[-21.4,-13.8]},{p:[-24.9,-12.8]},{p:[12.2,-12.6]},{p:[17.4,-11.4]},{p:[22.8,-11.4]},{p:[19.2,-11.1]},{p:[4.3,-29.2]},{p:[25.4,-11.6]},{p:[21,-10.6]},{p:[15.8,-11.8]},{p:[3.3,-27.2]},{p:[-20,-13.1]}],n5={x0:-5.5,x1:-.9,z0:13.45,z1:14.4},r5={x0:-.9,x1:.95,z0:13,z1:14.85},i5=.42,a5=[1.55,14.1],o5=[3.45,13.8];function s5(){return[[m5[0],m5[1],1.75],[yx[0],yx[1],1],[_5[0],_5[1],.3],...b5.map(([e,t])=>[e,t,.3]),...px,...S5,...xx().map(([e,t])=>[e,t,.45])]}function c5(e,t,n){let[r,i]=eb,[a,o]=m5,s=a-r,c=o-i,l=Math.max(0,Math.min(1,((e-r)*s+(t-i)*c)/(s*s+c*c)));return Math.hypot(e-r-s*l,t-i-c*l)<n+.5}function l5(){let e=vx(47),t=[];for(let n=-27;n<27;n+=.85)for(let r=0;r<2;r++){let i=n+(e()-.5)*.7,a=l3(i)-Math.max(2,y6(i)+.8)-r*1.1-e()*.8;e()<.5||!bx(i,a,.2)||t.push([i,a,.75+e()*.5,+(e()<.3)])}return t}function u5(){let e=vx(91),t=[],n=(e,t,n)=>mb(e,t).d>.9+n&&p6(e,t)>1.3&&Math.hypot(e-yx[0],t-yx[1])>1.1+n&&m6.every(([n,r])=>Math.abs(e-n)>r+.3-+(l3(e)-t>.9)),r=(e,r,i,a)=>{let o=l3(e)-r;n(e,o,i*.4)&&t.push([e,o,i,a])};for(let t=4.3;t<11.8;t+=.5)Math.abs(t-r6)>1.45&&r(t+(e()-.5)*.3,o6(t)+.25+e()*.6,.8+e()*.5,e()<.6?0:2);for(let[t,n]of[[4,5.9],[9.9,12]])for(let i=0;i<9;i++){let a=t+(n-t)*e();r(a,o6(a)-1+e()*1.8,1.1+e()*.6,[1,2,3,0][i%4])}for(let t=4.5;t<6.9;t+=.42)r(t+(e()-.5)*.2,.08-e()*.12,.75+e()*.45,[2,0,0,3][Math.floor(e()*4)]);for(let t=0;t<10;t++){let n=r6+(t%2?1:-1)*(1.7+e()*1.6);r(n,o6(n)-.7-e()*1.6,.7+e()*.5,t%3==0?3:0)}for(let[e,t,n,i]of[[2,1.75,.7,0],[2.5,1.15,.75,0],[3.1,.85,.7,2],[2.75,1.9,.8,3],[3.6,.6,.6,0],[10.9,.55,.8,3],[11.5,.9,.7,0]])r(e,t,n,i);return t}function d5(){let e=[];for(let[t]of _x)for(let n=l3(t);n<l3(t)+1.5;n+=.05){let r=e8(t,n);if(r<-.05&&r>-.35){e.push([t,n+.08]);break}}return e}var f5={x0:-40,x1:40,z0:-66,z1:34},p5={x0:-29,x1:29,z0:-46,z1:22},m5=T6.c,h5=Math.atan2(eb[1]-m5[1],eb[0]-m5[0]),g5=[h5-1.6,h5+Math.PI,h5+1.65].map(e=>[m5[0]+Math.cos(e)*1.25,m5[1]+Math.sin(e)*1.25,e]),_5=[eb[0]+.8,eb[1]-.35],v5=[m5[0]+Math.cos(h5-.8)*1.85,m5[1]+Math.sin(h5-.8)*1.85];Math.atan2(m5[1]-v5[1],m5[0]-v5[0]);var y5=(()=>{let e=f8.x+f8.w/2+.02,t=i8.x1-.07,n=i8.z0+.07,r=a8.x0+.07,i=n8.z1+.06,a=(e,t)=>Array.from({length:e},(n,r)=>t(r/(e-1)));return{top:a(3,r=>[e+(t-e)*r,n]),stem:a(4,e=>[r,i+(o8.z1-i)*e]),deck:[[n8.x1-.14,r8.z1+.9]]}})(),b5=[...y5.top,...y5.stem,...y5.deck];function x5(e,t){let n=(n,r=0)=>e>=n.x0+r&&e<=n.x1-r&&t>=n.z0+r&&t<=n.z1-r;if(n(r8,-.12))return null;if(n(n8))return p8;if(n(i8)||n(a8)||n(c8)||d8(e,t))return m8;if(n(o8))return m8+(sb((o8.x0+o8.x1)/2,o8.z1)+.04-m8)*((t-o8.z0)/(o8.z1-o8.z0));if(Math.abs(e-f8.x)<=f8.w/2&&t<=f8.z0&&t>=f8.z1)return m8+(sb(f8.x,f8.z1)+.06-m8)*((f8.z0-t)/(f8.z0-f8.z1));let r=e8(e,t);return r>.08?r:null}{let e=(a8.x0+a8.x1)/2+.1;(i8.z0+i8.z1)/2-.05,(r8.x1+n8.x1)/2,f8.x,r8.z1+1.3,eb[0],eb[1]-.15,i8.x1-.55,(r8.x0+r8.x1)/2-.3,r8.z1+1.7,e+.2,n8.z1-.2,a8.z1-.1,o8.z1+.4,(rx.niche.x0+rx.niche.x1)/2,rx.niche.z1+.4,o8.z1+.4,a8.z1-.1,e+.2,n8.z1-.2,eb[0],eb[1]-.15}var S5=[[r6-.95,pb[1]-.1,.5],[r6+.95,pb[1]-.1,.5],[d6.c[0]-1.45,d6.c[1]-.35,.55],[d6.c[0]+1.5,d6.c[1]-.3,.6],[d6.c[0]+.5,d6.c[1]+.2,.25]],C5=[{k:`boat`,p:[-10.2,15.95],rot:Math.PI/2-.3}],w5={boat:.85,bench:.75,crates:.45,rope:.25,flowers:.3,starfish:.15,shell:.1},T5=[{c:[ox.c[0]+1,ox.c[1]-.5],r:3,y:4.6,speed:-.3}];function E5(e,t,n){let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e=1;e<=12;e++){let[t,n]=_8(e);r=Math.min(r,t),i=Math.max(i,t),a=Math.min(a,n),o=Math.max(o,n)}let s=1.5+n;if(e>r-s&&e<i+s&&t>a-s&&t<o+s)return!1;for(let r of[n8,i8,a8,o8])if(e>r.x0-n&&e<r.x1+n&&t>r.z0-n&&t<r.z1+n)return!1;return!(C3(d3,e,t)>-1.2-n||Math.hypot(e-cx[0],t-cx[1])<3.48||ux.some(n=>Math.hypot(e-n.c[0],t-n.c[1])<n.sx*.7+.3))}function e7(){let e=vx(61),t=[];for(let n=-6;n<24;n+=.55)for(let r=-26;r<26;r+=.55){let i=r+(e()-.5)*.45,a=n+(e()-.5)*.45;a-l3(i);let o=e8(i,a);if(!(Math.hypot(i-lx[0],a-lx[1])<4.5)||o>-.9||o<-2.6||p4(i*.32,2.7,a*.32)<-.25||e()>.5||!E5(i,a,.8))continue;let s=e();t.push([i,a,.3+e()*.35,s<.3?0:s<.6?1:s<.8?2:3,Math.floor(e()*5)])}return t}function t7(){let e=vx(73),t=[];for(let n=-8;n<24;n+=.7)for(let r=-26;r<26;r+=.7){let i=r+(e()-.5)*.6,a=n+(e()-.5)*.6,o=a-l3(i),s=e8(i,a);o<1.2||s>-.3||!E5(i,a,.5)||(dx.some(([e,t,n])=>Math.hypot(i-e,a-t)<n+1)&&e()<.35?t.push([i,a,.7+e()*.8*Math.min(1,-s/1.6),0]):o>1.5&&o<8&&s<-.35&&b6(i)<.3&&p4(i*.25,9.1,a*.25)>.6&&e()<.2&&t.push([i,a,.2+e()*.15,1]))}return t}var n7=e=>Math.round(e*1e3)/1e3;function r7(){let e=[],t=e=>l3(e)-(o6(e)-.15);for(let n=4;n<=12.0001;n+=.17){if(l6(n)<.45)continue;let r=t(n),i=t(n+.05)-t(n-.05),a=Math.hypot(.1,i),o=-i/a,s=.1/a,c=e8(n-o*.45,r-s*.45),l=Math.min(e8(n+o*.7,r+s*.7),c)-.35;c-l>.7&&e.push([n,r,o,s,l,c].map(n7))}let n=(e,t,n,r,i,a,o,s,c,l)=>{let u=[],d=c.map(()=>[-1,-1]),f=Math.round((o-a)*(t+n)*i/2/.14),p=a=>[e[0]+t*i*r(a)*Math.cos(a),e[1]+n*i*r(a)*Math.sin(a)];for(let e=0;e<=f;e++){let t=a+(o-a)*e/f,[n,r]=p(t),[i,m]=p(t-.01),[h,g]=p(t+.01),_=g-m,v=-(h-i),y=Math.hypot(_,v);_/=y,v/=y;let b=!1;c.forEach(([t,r],i)=>{Math.abs(n-t)<r&&(b=!0,d[i][0]<0&&(d[i][0]=e),d[i][1]=e)});let x=Math.min(e8(n+_*.5,r+v*.5),l-.6)-.3;u.push([n,r,_,v,x,b?l-.02:s].map(n7))}return{cols:u,spills:d,water:l}},r=l3(r6)-s6;return{origin:[n7(e6),0,n7(l3(e6))],cliff:e,rims:[n(f6.c,f6.rx,f6.rz,y3,1.12,.1*Math.PI,.9*Math.PI,2.64,m6,f6.y)],lip:[n7(r6),n7(fb[fb.length-1]),n7(r)],streams:[[n7(r6-.42),1.15],[n7(r6+.68),.42]]}}var i7={clown:{id:`clown`,name:`Рыба-клоун`,L:1,trait:{k:`hands`,name:`Машет плавниками · ✦ перламутровые полосы, «танцует»`},prof:{t:[0,.08,.25,.48,.75,.92,1],h:[.045,.145,.22,.235,.18,.115,.095],w:[.04,.115,.155,.16,.115,.06,.04],y:[0,.004,.006,0,0,0,0]},snout:{t:.2,p:.44,y:-.016},sec:2,back:`#e84400`,side:`#ff6f0f`,belly:`#ff9a3c`,marks:[{k:`band`,t:.265,w:.075,color:`#ffffff`,edge:`#17100c`,bow:-.02},{k:`band`,t:.56,w:.1,color:`#ffffff`,edge:`#17100c`,bow:.075},{k:`band`,t:.89,w:.05,color:`#ffffff`,edge:`#17100c`}],fin:{color:`#ff5f05`,tip:`#ff9330`,rim:`#17100c`,rays:9,notch:.02},caudal:{shape:`round`,size:.29},dorsal:{t0:.27,t1:.63,h:.105,spiny:!0},dorsal2:{t0:.57,t1:.92,h:.125},anal:{t0:.6,t1:.9,h:.12},pectoral:.3,pecW:.5,pelvic:.19,eye:.066,eyeT:.15,eyeH:.4,iris:`#ffb84d`,swim:`body`},tang:{id:`tang`,name:`Голубой хирург`,L:1.1,trait:{k:`sail`,name:`Высокий парус · ✦ задумывается`},prof:{t:[0,.08,.25,.48,.74,.92,1],h:[.03,.14,.245,.275,.2,.085,.055],w:[.03,.08,.13,.14,.1,.045,.034]},snout:{t:.24,p:.52,y:-.045},sec:2,back:`#0d46ea`,side:`#1c66ff`,belly:`#4f97ff`,marks:[{k:`saddle`,t0:.16,t1:.86,color:`#0a0d26`},{k:`spine`,t0:.14,t1:.86,w:.06,color:`#2f7bff`},{k:`wedge`,t:.8,color:`#ffd21f`}],fin:{color:`#1450f0`,tip:`#3f86ff`,rim:`#0a0d26`,rays:14,notch:0},caudal:{shape:`lunate`,size:.32,color:`#ffd21f`,edge:`#0a0d26`,cut:.58},dorsal:{t0:.17,t1:.94,h:.135},anal:{t0:.44,t1:.93,h:.105},pectoral:.26,pecW:.34,pelvic:.12,eye:.056,eyeT:.165,eyeH:.42,iris:`#6f8cff`,lidColor:`#1650e8`,swim:`body`},puffer:{id:`puffer`,name:`Иглобрюх-фугу`,L:.95,trait:{k:`puff`,name:`Раздувается шариком · ✦ сильнее и с иголками`},prof:{t:[0,.07,.25,.46,.72,.9,1],h:[.075,.18,.28,.29,.175,.1,.075],w:[.08,.185,.285,.29,.17,.09,.055],y:[0,0,0,-.008,.012,.012,.01]},snout:{t:.2,p:.44,y:-.015},lips:`#ffc07a`,sec:2,back:`#f5a300`,side:`#ffce2e`,belly:`#fff8e6`,marks:[{k:`under`,v:.2,color:`#fffaf0`},{k:`spots`,color:`#f2502c`,n:12,r:.046,from:.3,to:.84,seed:3}],fin:{color:`#ffb92e`,tip:`#ffdf86`,rim:`#ff8a3d`,rays:8,notch:.03},caudal:{shape:`round`,size:.33,color:`#ffc23a`,edge:`#ff8a3d`},dorsal:{t0:.66,t1:.86,h:.15},anal:{t0:.68,t1:.87,h:.13},pectoral:.23,pecW:.5,eye:.082,eyeT:.175,eyeH:.5,swim:`body`,spikes:170,puff:[0,.12,.26]},ray:{id:`ray`,name:`Пятнистый скат`,L:1.25,trait:{k:`glow`,name:`Пятна светятся · ✦ иногда бьёт хвостом-иглой`},prof:{t:[0,.1,.3,.5,.72,.9,1],h:[.02,.06,.1,.095,.066,.042,.03],w:[.07,.25,.41,.46,.42,.27,.05]},snout:{t:.2,p:.55},sec:1.3,back:`#b87a34`,side:`#d59a4e`,belly:`#fff4e4`,marks:[{k:`spots`,color:`#22b4ff`,n:38,r:.02,from:.1,to:.9,seed:11,glow:!0}],fin:{color:`#8a5423`,tip:`#c99a5e`},caudal:{shape:`none`,size:0},dorsal:null,anal:null,pectoral:0,eye:.055,whip:.7,swim:`wings`},dorado:{id:`dorado`,name:`Золотая дорада`,L:1.35,trait:{k:`glint`,name:`Золотой блик · ✦ вспыхивает боком на солнце`},prof:{t:[0,.08,.25,.44,.74,.92,1],h:[.04,.14,.22,.222,.145,.072,.055],w:[.035,.09,.13,.135,.092,.044,.032],y:[0,.012,.03,.02,.006,0,0]},snout:{t:.22,p:.46,y:-.05},sec:2,back:`#4f86ad`,side:`#dfeaf2`,belly:`#ffffff`,marks:[{k:`lines`,n:8,from:.12,to:.43,color:`#f0ac14`},{k:`patch`,t:.1,v:.43,rt:.2,rv:.12,color:`#7fa6c0`,a:.75},{k:`cap`,t:.115,w:.1,color:`#ffc91f`},{k:`spine`,t0:.2,t1:.86,w:.022,color:`#ffcc1a`},{k:`patch`,t:.27,v:.36,rt:.032,rv:.05,color:`#2c4256`,a:.9},{k:`patch`,t:.22,v:.24,rt:.05,rv:.05,color:`#ffc21a`,a:.9}],fin:{color:`#8fb8d2`,tip:`#d6e7f1`,rim:`#ffb81a`,rays:10,notch:.03},caudal:{shape:`fork`,size:.34},dorsal:{t0:.27,t1:.86,h:.11},anal:{t0:.6,t1:.86,h:.07},pectoral:.32,pecW:.2,pelvic:.12,eye:.052,eyeT:.15,eyeH:.48,lidColor:`#a9c0d0`,sheen:.3,swim:`body`},horse:{id:`horse`,name:`Морской конёк`,L:1,trait:{k:`pair`,name:`Живут парой, держатся хвостами`},prof:{t:[0,.3,.6,1],h:[.1,.12,.1,.04],w:[.06,.1,.09,.03]},sec:2,back:`#c81e4a`,side:`#f0405e`,belly:`#ffc861`,marks:[.4,.47,.54,.61,.68,.75,.82,.89].map(e=>({k:`band`,t:e,w:.012,color:`#ffb648`})),fin:{color:`#ff9d2e`,tip:`#fff0a8`,rim:`#e8375a`,rays:9,notch:.03},caudal:{shape:`none`,size:0},dorsal:null,anal:null,pectoral:0,eye:.048,iris:`#ffcf3a`,lidColor:`#d92a50`,swim:`horse`},mandarin:{id:`mandarin`,name:`Мандаринка`,L:.95,trait:{k:`maze`,name:`Узор у каждой свой`},prof:{t:[0,.08,.22,.42,.72,.92,1],h:[.04,.105,.155,.16,.115,.075,.066],w:[.06,.15,.185,.165,.1,.05,.036]},snout:{t:.18,p:.42,y:-.025},sec:2,back:`#f2590c`,side:`#ff7a1c`,belly:`#ffb04a`,marks:[{k:`patch`,t:.08,v:.2,rt:.17,rv:.2,color:`#20c9b0`,a:1},{k:`maze`,color:`#14a5e8`,edge:`#0b2a7a`,wave:.155}],fin:{color:`#1458e0`,tip:`#1fa6e6`,rim:`#1238b8`,dots:`#ffc63a`,rays:9,notch:.05},caudal:{shape:`round`,size:.33,color:`#ff8a26`,edge:`#1746d8`},dorsal:{t0:.24,t1:.46,h:.23,sail:!0},dorsal2:{t0:.5,t1:.88,h:.15},anal:{t0:.56,t1:.88,h:.11},pectoral:.31,pecW:.5,pelvic:.32,pelW:.5,eye:.06,eyeT:.14,eyeH:.66,iris:`#ff5a2a`,swim:`body`},blob:{id:`blob`,name:`Рыба-капля`,L:1.1,trait:{k:`sulk`,name:`Ленивая и ворчливая`},prof:{t:[0,.07,.22,.4,.66,.9,1],h:[.09,.19,.255,.245,.165,.09,.068],w:[.1,.215,.29,.265,.155,.06,.036],y:[-.01,-.02,-.03,-.018,0,.012,.012]},snout:{t:.2,p:.42,y:-.02},mouth:{t:.15,dy:-.36},pout:`#e8788c`,nose:.088,lids:!0,sec:2,back:`#e07f98`,side:`#f7a9b8`,belly:`#ffd2c8`,marks:[{k:`patch`,t:.5,v:.4,rt:.36,rv:.12,color:`#d56c8c`,a:.55},{k:`spots`,color:`#fbbcc6`,n:12,r:.009,from:.3,to:.85,seed:21}],fin:{color:`#ee8ba2`,tip:`#ffc9cd`,rim:`#e07a97`,rays:7,notch:.02},caudal:{shape:`round`,size:.25},dorsal:{t0:.38,t1:.9,h:.09},anal:{t0:.6,t1:.9,h:.065},pectoral:.31,pecW:.5,eye:.06,eyeT:.16,eyeH:.44,iris:`#5a3a56`,swim:`body`},lantern:{id:`lantern`,name:`Рыба-фонарик`,L:1,trait:{k:`lamp`,name:`Огонёк на лбу светит ночью`},prof:{t:[0,.07,.24,.44,.72,.92,1],h:[.1,.21,.29,.29,.17,.088,.066],w:[.1,.195,.255,.255,.14,.046,.034]},snout:{t:.2,p:.42,y:-.02},mouth:{t:.17,dy:.26},fangs:9,lure:`#ffe36a`,sec:2,back:`#6a48d6`,side:`#7d58e2`,belly:`#b79cf6`,marks:[{k:`lamps`,color:`#7ff4ff`,n:8,v:[.3,.2],r:.0145,from:.34,to:.88}],fin:{color:`#7a4fd8`,tip:`#f07ad0`,rim:`#ff9adf`,rays:7,notch:.06},caudal:{shape:`round`,size:.3},dorsal:{t0:.66,t1:.91,h:.15},anal:{t0:.7,t1:.91,h:.12},pectoral:.22,eye:.06,eyeT:.17,eyeH:.5,iris:`#ffd84a`,swim:`body`},shark:{id:`shark`,name:`Акулёнок`,L:1.5,trait:{k:`hunt`,name:`Распугивает соседей`},prof:{t:[0,.08,.25,.42,.72,.92,1],h:[.04,.105,.165,.176,.105,.056,.046],w:[.06,.13,.17,.17,.092,.042,.028],y:[.012,.01,0,0,.006,.01,.012]},snout:{t:.22,p:.44,y:.012},mouth:{t:.15,dy:.1,rel:-.6},teeth:!0,sec:2,back:`#4a6c90`,side:`#8fb4d0`,belly:`#ffffff`,marks:[{k:`under`,v:.165,color:`#ffffff`},{k:`gills`,t:.27,n:4,color:`#3a5066`}],fin:{color:`#5b7fa2`,tip:`#7298ba`,rim:`#16202b`,sharp:!0,band:`#dcebf5`,rays:0,notch:0},caudal:{shape:`lunate`,size:.36,low:.55,color:`#5b7fa2`,spread:1.08},dorsal:{t0:.32,t1:.56,h:.2},dorsal2:{t0:.76,t1:.85,h:.055},anal:{t0:.77,t1:.86,h:.05},pectoral:.4,pelvic:.12,eye:.046,eyeT:.16,eyeH:.4,iris:`#2a3440`,swim:`body`}},a7={flyer:{id:`flyer`,name:`Летучая рыба`,L:.95,trait:{k:`wild`,name:`Крылья-плавники`},prof:{t:[0,.08,.25,.45,.74,.92,1],h:[.02,.06,.1,.105,.075,.04,.03],w:[.02,.055,.09,.092,.06,.03,.022]},snout:{t:.18,p:.6,y:-.004},sec:2,back:`#0f3f9e`,side:`#5cb0ff`,belly:`#ffffff`,marks:[{k:`patch`,t:.5,v:.2,rt:.42,rv:.07,color:`#eef8ff`,a:.9}],fin:{color:`#3f8fe8`,tip:`#bfe6ff`,rim:`#1d5fc0`,alpha:.72},caudal:{shape:`fork`,size:.27,low:1.4},dorsal:{t0:.7,t1:.9,h:.09},anal:{t0:.74,t1:.9,h:.06},pectoral:.62,wings:!0,pelvic:.24,eye:.05,eyeT:.12,metal:.1,swim:`body`},parrot:{id:`parrot`,name:`Рыба-попугай`,L:1.2,trait:{k:`wild`,name:`Клюв`},prof:{t:[0,.08,.25,.46,.74,.92,1],h:[.04,.12,.185,.2,.14,.085,.075],w:[.04,.085,.12,.125,.085,.045,.034]},snout:{t:.2,p:.56,y:-.02},beak:`#fff3d6`,sec:2,back:`#0fa89f`,side:`#23cdb8`,belly:`#5fe3c8`,marks:[{k:`patch`,t:.54,v:.33,rt:.27,rv:.15,color:`#e05ad0`,a:.85},{k:`patch`,t:.12,v:.2,rt:.12,rv:.13,color:`#ffb640`,a:.95},{k:`patch`,t:.92,v:.3,rt:.08,rv:.2,color:`#19b9d8`,a:.8}],fin:{color:`#f05ab8`,tip:`#ff9ad4`,rim:`#1f9cf0`},caudal:{shape:`lunate`,size:.33,color:`#22c4d4`,edge:`#f05ab8`},dorsal:{t0:.25,t1:.9,h:.085},anal:{t0:.56,t1:.9,h:.075},pectoral:.25,pelvic:.13,eye:.05,eyeT:.15,swim:`body`},cuda:{id:`cuda`,name:`Барракуда`,L:1.65,trait:{k:`wild`,name:`Зубастая челюсть`},prof:{t:[0,.1,.28,.5,.76,.93,1],h:[.015,.045,.078,.085,.062,.036,.032],w:[.012,.036,.062,.068,.046,.024,.018]},snout:{t:.26,p:.72},mouth:{t:.13,dy:-.12},jaw:!0,sec:2,back:`#3f7f8f`,side:`#c5e2e6`,belly:`#ffffff`,marks:[...[.32,.4,.48,.56,.64,.72,.8].map(e=>({k:`band`,t:e,w:.022,color:`#245562`,top:!0})),{k:`patch`,t:.62,v:.2,rt:.022,rv:.06,color:`#16323c`,a:.9},{k:`patch`,t:.72,v:.17,rt:.018,rv:.05,color:`#16323c`,a:.9},{k:`patch`,t:.82,v:.22,rt:.022,rv:.06,color:`#16323c`,a:.9}],fin:{color:`#2b5663`,tip:`#4f8896`,rim:`#eafcff`},caudal:{shape:`fork`,size:.2},dorsal:{t0:.42,t1:.54,h:.075},dorsal2:{t0:.72,t1:.85,h:.08},anal:{t0:.73,t1:.86,h:.075},pectoral:.12,pelvic:.08,eye:.03,eyeT:.17,metal:.15,swim:`body`},sailfish:{id:`sailfish`,name:`Парусник`,L:1.75,trait:{k:`wild`,name:`Парус и меч`},prof:{t:[0,.08,.24,.42,.74,.93,1],h:[.02,.055,.1,.105,.065,.03,.026],w:[.02,.042,.068,.07,.044,.022,.018]},snout:{t:.2,p:.72,y:-.004},mouth:{t:.1,dy:-.1},bill:.36,sec:2,back:`#12308f`,side:`#3f86e0`,belly:`#f4faff`,marks:[...[.3,.38,.46,.54,.62,.7,.78].map(e=>({k:`band`,t:e,w:.014,color:`#8fd0ff`,top:!0})),{k:`patch`,t:.5,v:.16,rt:.42,rv:.07,color:`#f4faff`,a:.8}],fin:{color:`#1b3fc4`,tip:`#2f66ee`,rim:`#101f6a`,dots:`#0d1a5c`},caudal:{shape:`lunate`,size:.36,color:`#1c3cae`,spread:1.2},dorsal:{t0:.16,t1:.78,h:.32,sail:!0},dorsal2:{t0:.83,t1:.92,h:.04},anal:{t0:.64,t1:.78,h:.075},pectoral:.17,pelvic:.2,eye:.034,eyeT:.13,metal:.12,swim:`body`}};Object.keys(a7);var o7=e=>e in a7?a7[e]:i7[e],s7=Object.keys(i7),c7={0:.55,1:.76,2:1},l7={0:.82,1:.9,2:1};function u7(e,t){let{t:n,h:r,w:i,y:a}=e.prof,o=Math.max(0,Math.min(1,t)),s=0;for(;s<n.length-2&&o>n[s+1];)s++;return{h:d7(n,r,s,o),w:d7(n,i,s,o),y:a?d7(n,a,s,o):0}}function d7(e,t,n,r){let i=n=>(t[n+1]-t[n])/(e[n+1]-e[n]||1),a=t=>{if(t<=0)return i(0);if(t>=e.length-1)return i(e.length-2);let n=i(t-1),r=i(t);return n*r<=0?0:2*n*r/(n+r)},o=e[n+1]-e[n]||1,s=(r-e[n])/o,c=s*s,l=c*s;return(2*l-3*c+1)*t[n]+(l-2*c+s)*o*a(n)+(-2*l+3*c)*t[n+1]+(l-c)*o*a(n+1)}function f7(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new is;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=p7(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=p7(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function p7(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _o(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function m7(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,g7(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>g7(e,c,l));return h.setIndex(u),h}function h7(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function g7(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function _7(e){let t=new Map,n=new Map,r=e.clone();return v7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function v7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)v7(e.children[r],t.children[r],n)}var y7=class extends ph{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new E7(e)}),this.register(function(e){return new e9(e)}),this.register(function(e){return new t9(e)}),this.register(function(e){return new u9(e)}),this.register(function(e){return new d9(e)}),this.register(function(e){return new f9(e)}),this.register(function(e){return new r9(e)}),this.register(function(e){return new i9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new T7(e)}),this.register(function(e){return new s9(e)}),this.register(function(e){return new n9(e)}),this.register(function(e){return new l9(e)}),this.register(function(e){return new c9(e)}),this.register(function(e){return new C7(e)}),this.register(function(e){return new p9(e,S7.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new p9(e,S7.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new m9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=mg.extractUrlBase(e);a=mg.resolveURL(t,this.path)}else a=mg.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new gh(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===h9){try{a[S7.KHR_BINARY_GLTF]=new v9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[S7.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new _S(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case S7.KHR_MATERIALS_UNLIT:a[t]=new w7;break;case S7.KHR_DRACO_MESH_COMPRESSION:a[t]=new y9(i,this.dracoLoader);break;case S7.KHR_TEXTURE_TRANSFORM:a[t]=new b9;break;case S7.KHR_MESH_QUANTIZATION:a[t]=new x9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function b7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function x7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var S7={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},C7=class{constructor(e){this.parser=e,this.name=S7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],wt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new pg(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ug(s),o.distance=c;break;case`spot`:o=new cg(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),lS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},w7=class{constructor(){this.name=S7.KHR_MATERIALS_UNLIT}getMaterialType(){return lc}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],wt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ct))}return Promise.all(r)}},T7=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},E7=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},e9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},t9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_DISPERSION}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},n9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},r9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_SHEEN}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],wt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},i9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},a9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_VOLUME}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],wt),Promise.all(r)}},o9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_IOR}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},s9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_SPECULAR}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],wt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ct)),Promise.all(r)}},c9=class{constructor(e){this.parser=e,this.name=S7.EXT_MATERIALS_BUMP}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},l9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:cm}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},u9=class{constructor(e){this.parser=e,this.name=S7.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},d9=class{constructor(e){this.parser=e,this.name=S7.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},f9=class{constructor(e){this.parser=e,this.name=S7.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},p9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},m9=class{constructor(e){this.name=S7.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==T9.TRIANGLES&&e.mode!==T9.TRIANGLE_STRIP&&e.mode!==T9.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new ei,n=new W,a=new ir,s=new W(1,1,1),c=new bl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new fl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new is,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new fl(t.array,t.itemSize,t.normalized))}ea.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},h9=`glTF`,g9=12,_9={JSON:0x4e4f534a,BIN:5130562},v9=class{constructor(e){this.name=S7.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,g9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==h9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-g9,i=new DataView(e,g9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===_9.JSON){let r=new Uint8Array(e,g9+a,t);this.content=n.decode(r)}else if(r===_9.BIN){let n=g9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},y9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=S7.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=rS[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=rS[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=E9[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,wt,n)})})}},b9=class{constructor(){this.name=S7.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},x9=class{constructor(){this.name=S7.KHR_MESH_QUANTIZATION}},S9=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},C9=new ir,w9=class extends S9{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return C9.fromArray(i).normalize().toArray(i),i}},T9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},E9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eS={9728:y,9729:S,9984:b,9985:C,9986:x,9987:w},tS={33071:_,33648:v,10497:g},nS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rS={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},iS={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},aS={CUBICSPLINE:void 0,LINEAR:ht,STEP:mt},oS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function sS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new sm({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function cS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function lS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function uS(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function dS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function fS(e){let t,n=e.extensions&&e.extensions[S7.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+pS(n.attributes):e.indices+`:`+pS(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+pS(e.targets[n]);return t}function pS(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function mS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function hS(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var gS=new ei,_S=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new yh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new gg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return cS(i,a,r),lS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[S7.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(mg.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=nS[r.type],t=E9[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new _o(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=nS[r.type],o=E9[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new as(f,u/s),t.cache.add(n,c)),p=new cs(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new _o(f,a,d);if(r.sparse!==void 0){let t=nS.SCALAR,n=E9[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new _o(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=eS[n.magFilter]||1006,t.minFilter=eS[n.minFilter]||1008,t.wrapS=tS[n.wrapS]||1e3,t.wrapT=tS[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new xr(e);t.needsUpdate=!0,n(t)}),t.load(mg.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),lS(e,a),e.userData.mimeType=a.mimeType||hS(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[S7.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[S7.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[S7.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new mu,ms.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new eu,ms.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return sm}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[S7.KHR_MATERIALS_UNLIT]){let e=r[S7.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],wt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ct)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||oS.OPAQUE;if(l===oS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===oS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==lc&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==lc&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==lc){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],wt)}return i.emissiveTexture!==void 0&&a!==lc&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ct)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),lS(n,i),t.associations.set(n,{materials:e}),i.extensions&&cS(r,n,i),n})}createUniqueName(e){let t=n_.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[S7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return yS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=fS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[S7.KHR_DRACO_MESH_COMPRESSION]?i(o):yS(new is,o,t),o.mode===T9.TRIANGLE_STRIP?e=e.then(e=>h7(e,1)):o.mode===T9.TRIANGLE_FAN&&(e=e.then(e=>h7(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?sS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===T9.TRIANGLES||u.mode===T9.TRIANGLE_STRIP||u.mode===T9.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ol(l,f):new xc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===T9.LINES)d=new fu(l,f);else if(u.mode===T9.LINE_STRIP)d=new cu(l,f);else if(u.mode===T9.LINE_LOOP)d=new pu(l,f);else if(u.mode===T9.POINTS)d=new yu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&dS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),lS(d,i),u.extensions&&cS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&cS(r,c[0],i),c[0];let l=new ta;i.extensions&&cS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new og(rr.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new dg(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),lS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new ei;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new dl(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new sh(i,void 0,l);return lS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,gS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new sl:t.length>1?new ta:t.length===1?t[0]:new ea)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),lS(o,i),i.extensions&&cS(n,o,i),i.matrix!==void 0){let e=new ei;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ta;n.name&&(i.name=r.createUniqueName(n.name)),lS(i,n),n.extensions&&cS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(_7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ms||e instanceof xr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(iS[i.path]===iS.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),iS[i.path]){case iS.weights:c=nh;break;case iS.rotation:c=ih;break;case iS.translation:case iS.scale:c=oh;break;default:c=n.itemSize===1?nh:oh}let u=r.interpolation===void 0?ht:aS[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+iS[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=mS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ih?w9:S9)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vS(e,t,n){let r=t.attributes,i=new Ta;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=mS(E9[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=mS(E9[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Co;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function yS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=rS[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return dr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dr.workingColorSpace}" not supported.`),lS(e,t),vS(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:uS(e,t.targets,n)})}var bS=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),xS=`straw`,SS=`attribute vec3 straw;varying vec3 vStraw;
`,CS=`varying vec3 vStraw;
float stH(float n){return fract(sin(n*91.3458)*47453.5453);}



float stLayer(vec2 p,float W,float fy,float fu,bool ends,float seed,vec3 c,out vec3 m,out float body,out float tilt,out float top){
  m=vec3(1.);body=0.;tilt=0.;top=0.;
  float fw=fy/W,on=1.-smoothstep(.32,.6,fw);
  if(on<=0.)return 0.;
  float a=p.y/W+seed,id=floor(a),f=fract(a);
  float h=stH(id+seed),h2=stH(id*.71+seed+17.31);
  float L=ends?mix(.012,.03,h2):mix(.08,.3,h2); 
  float s=p.x/L+h*7.,sf=fract(s);
  float hs=stH(id*1.37+floor(s)*7.91+seed); 
  float e0=mix(.03,.24,stH(hs*13.1)),e1=1.-mix(.03,.24,stH(hs*29.7)); 
  float aa=max(fw,.02);
  body=smoothstep(e0-aa*.5,e0+aa*.5,f)*(1.-smoothstep(e1-aa*.5,e1+aa*.5,f));
  float au=max(fu/L,.002);
  float bw=ends?.3:.03/L; 
  body*=smoothstep(0.,bw+au,sf)*(ends?1.-smoothstep(1.-bw-au,1.,sf):1.);
  vec3 g=vec3(dot(c,vec3(.3,.59,.11))*1.08)/max(c,vec3(.02)); 
  vec3 tint=hs>.94?mix(vec3(1.),g*.9,.55):(hs<.35?vec3(1.07,.98,.8):vec3(1.04,1.03,.97)); 
  float val=mix(.76,1.22,hs)*(.88+.24*sf); 
  m=mix(vec3(.42,.35,.27),val*tint,body)*1.2; 
  tilt=(f-.5)*2.*body;
  top=step(.42,stH(hs*5.3))*body;
  return on;
}
`,wS=`
float stMk=vStraw.z;
bool stEnds=stMk>1.5;
vec2 stP=stEnds?vStraw.yx:vStraw.xy; 
stP.y+=.014*sin(stP.x*2.3+stP.y*1.7)+.006*sin(stP.x*6.1-stP.y*4.3); 
float stFy=length(vec2(dFdx(stP.y),dFdy(stP.y))); 
float stFu=length(vec2(dFdx(stP.x),dFdy(stP.x))); 
vec3 stQ0=dFdx(-vViewPosition),stQ1=dFdy(-vViewPosition);
float stS0=dFdx(stP.y),stS1=dFdy(stP.y);
float stOn=0.,stBody=0.,stTilt=0.;
if(stMk>.5){
  vec3 mA,mB;float bA,bB,tA,tB,topA,topB;
  float oA=stLayer(stP,stEnds?.014:.02,stFy,stFu,stEnds,0.,diffuseColor.rgb,mA,bA,tA,topA);
  float oB=stLayer(stP+vec2(.37,0.),stEnds?.009:.011,stFy,stFu,stEnds,5.3,diffuseColor.rgb,mB,bB,tB,topB);
  
  float cw=stEnds?.03:.05,ca=stP.y/cw+11.,ci=floor(ca),cf=smoothstep(0.,1.,fract(ca));
  float cj=floor(stP.x/.45+stH(ci)*3.),cj1=floor(stP.x/.45+stH(ci+1.)*3.);
  float cv=mix(stH(ci*3.1+cj),stH((ci+1.)*3.1+cj1),cf);
  diffuseColor.rgb*=mix(1.,.8+.4*cv,1.-smoothstep(.45,.9,stFy/cw)); 
  float cov=topA*oA; 
  float kB=oB*(1.-cov);
  vec3 m=mix(mix(vec3(1.),mA,oA),mB,kB);
  stOn=max(oA,oB);
  stBody=mix(bA*oA,bB,kB);
  stTilt=mix(tA*oA,tB,kB);
  diffuseColor.rgb*=m;
}
`,TS=`
roughnessFactor=mix(roughnessFactor,roughnessFactor*.7,stBody); 
`,ES=`
if(stOn>0.){
  vec3 stB=cross(stQ1,normal)*stS0+cross(normal,stQ0)*stS1;
  float stBl=dot(stB,stB);
  if(stBl>0.)normal=normalize(normal+stB*inversesqrt(stBl)*stTilt*.6);
}
`;function eC(e,t){let n=t.getAttribute(`_straw`)??t.getAttribute(`straw`);if(!n)return!1;t.getAttribute(`_straw`)&&(t.setAttribute(xS,n),t.deleteAttribute(`_straw`));let r=e.onBeforeCompile.bind(e),i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(e,t)=>{r(e,t),e.vertexShader=SS+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vStraw=straw;`),e.fragmentShader=CS+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+wS).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+TS).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+ES)},e.customProgramCacheKey=()=>`${i()}|straw:v1`,!0}async function tC(e){let t=await new y7().setMeshoptDecoder(bS).parseAsync(await a(e),``),n;if(t.scene.traverse(e=>{!n&&e.isMesh&&(n=e)}),!n)throw Error(`В модели ${e} нет сетки`);t.scene.updateMatrixWorld(!0);let r=n.material;return r.envMapIntensity=.45,n.geometry.name=e,eC(r,n.geometry),{geometry:n.geometry,material:r,local:n.matrixWorld.clone()}}function nC(e){e.onBeforeCompile=e=>{e.vertexShader=`varying float vPY;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 pw=vec4(transformed,1.);
#ifdef USE_INSTANCING
pw=instanceMatrix*pw;
#endif
vPY=(modelMatrix*pw).y;`),e.fragmentShader=`varying float vPY;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.72,.95,.95),vec3(.2,.62,.68),smoothstep(0.,1.9,-vPY)),1.-smoothstep(-.08,.02,vPY));

diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.45,.4)*.8,.85*smoothstep(.8,1.75,-vPY));`)},e.customProgramCacheKey=()=>`pile-mul`}function rC(e,t,n,r,i=1.2){let a=e.attributes.position,o=e.index,s=o?o.count:a.count,c=[new W,new W,new W],l=e=>{let n=[];for(let r=0;r<s;r+=3){for(let e=0;e<3;e++)c[e].fromBufferAttribute(a,o?o.getX(r+e):r+e).applyMatrix4(t);for(let t=0;t<3;t++){let r=c[t],i=c[(t+1)%3];(r.y-e)*(i.y-e)<0&&n.push(r.clone().lerp(i,(e-r.y)/(i.y-r.y)))}}let l=new W(r.x,e,r.z),u=0;for(let e of[i,i*.5,.35]){let t=n.filter(t=>t.distanceTo(l)<e);if(t.length<6)return null;l=t.reduce((e,t)=>e.add(t),new W).divideScalar(t.length),u=t.reduce((e,t)=>e+t.distanceTo(l),0)/t.length}return{at:l,r:u}},u=l(n),d=l(n+.12),f=l(n-.12);return u&&{...u,axis:d&&f?d.at.sub(f.at).normalize():new W(0,1,0)}}function iC(e,t,n,r,i={}){let a=new xc(e.geometry,e.material);e.local&&(a.matrixAutoUpdate=!1,a.matrix.copy(e.local)),a.castShadow=i.cast??!0,a.receiveShadow=!0;let o=new ta;o.add(a),o.position.set(t,n,r);let s=i.scale??1;return Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s),o.rotation.y=i.rotY??0,o}async function aC(e){let t=await tC(e),n=t.geometry,r=new is,i=new W,a=t.local??new ei;r.name=e;let o=new sr().getNormalMatrix(a),s=n.attributes.position,c=n.attributes.normal,l=new Float32Array(s.count*3),u=new Float32Array(s.count*3);for(let e=0;e<s.count;e++)i.fromBufferAttribute(s,e).applyMatrix4(a),l.set([i.x,i.y,i.z],e*3),c&&(i.fromBufferAttribute(c,e).applyMatrix3(o).normalize(),u.set([i.x,i.y,i.z],e*3));return r.setAttribute(`position`,new _o(l,3)),c?r.setAttribute(`normal`,new _o(u,3)):r.computeVertexNormals(),n.attributes.uv&&r.setAttribute(`uv`,n.attributes.uv),n.index&&r.setIndex(n.index),r.computeBoundingSphere(),{geometry:r,material:t.material}}function oC(e,t,n,r,i=!1){e.onBeforeCompile=e=>{e.uniforms.uT=t,i&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,d_.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb*=gl_FrontFacing?1.:.65;`)),e.vertexShader=`uniform float uT;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
float wph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.45;
#else
float wph=0.;
#endif
float wk=max(0.,position.y-${n.toFixed(2)});
transformed.x+=sin(uT*1.2+wph)*${r.toFixed(3)}*wk;transformed.z+=cos(uT*.9+wph*1.3)*${(r*.75).toFixed(3)}*wk;`)},e.customProgramCacheKey=()=>`wind:${n.toFixed(2)}:${r.toFixed(3)}:${i}`}function sC(e,t,n){let r=.5+.5*Math.sin(.6*e+.38*t-.17*n+1.4*Math.sin(.43*t-.27*e+.08*n));return r*r*(3-2*r)}var cC=`float breeze(vec2 p,float t){float a=.5+.5*sin(.6*p.x+.38*p.y-.17*t+1.4*sin(.43*p.y-.27*p.x+.08*t));return a*a*(3.-2.*a);}`,lC=(e,t,n)=>1+.7*sC(e,t,n),uC=.4,dC=e=>Math.round(Math.max(0,Math.min(1,(e- -3)/4))*255);function fC(e,t,n,r=[]){let i=Math.round((e.x1-e.x0)/e.step)+1,a=Math.round((e.z1-e.z0)/e.step)+1,o=new Uint8Array(i*a*4);for(let n=0;n<a;n++)for(let a=0;a<i;a++){let s=(n*i+a)*4,c=e.x0+a*e.step,l=e.z0+n*e.step;o[s]=dC(t(c,l));let u=typeof r==`function`?Math.max(0,Math.min(1,r(c,l))):0;if(typeof r!=`function`)for(let e of r){let t=Math.hypot(Math.max(e.x0-c,0,c-e.x1),Math.max(e.z0-l,0,l-e.z1));u=Math.max(u,t===0?1:e.soft?Math.max(0,1-t/e.soft):0)}o[s+2]=Math.round(u*u*(3-2*u)*255),o[s+3]=255}let s=new Float32Array(i*a);for(let t of n){let n=`x0`in t,r=n?t.x0:t.x,o=n?t.z0:t.z,c=n?t.x1:t.x,l=n?t.z1:t.z,u=t.r+uC,d=Math.max(0,Math.floor((Math.min(r,c)-u-e.x0)/e.step)),f=Math.min(i-1,Math.ceil((Math.max(r,c)+u-e.x0)/e.step)),p=Math.max(0,Math.floor((Math.min(o,l)-u-e.z0)/e.step)),m=Math.min(a-1,Math.ceil((Math.max(o,l)+u-e.z0)/e.step)),h=c-r,g=l-o,_=h*h+g*g;for(let n=p;n<=m;n++)for(let a=d;a<=f;a++){let c=e.x0+a*e.step,l=e.z0+n*e.step,u=_?Math.max(0,Math.min(1,((c-r)*h+(l-o)*g)/_)):0,d=Math.hypot(c-r-u*h,l-o-u*g)-t.r,f=1-Math.max(0,Math.min(1,d/uC)),p=n*i+a;f>s[p]&&(s[p]=f)}}for(let e=0;e<i*a;e++)o[e*4+1]=Math.round(s[e]*255);return{data:o,w:i,h:a}}function pC(e,t,n,r,i,a=[],o=[]){for(;o.length<8;)o.push(new Sr(0,0,-99,0));let s=fC(t,n,r,a),c=new cl(s.data,s.w,s.h,I,T);c.magFilter=c.minFilter=S,c.wrapS=c.wrapT=_,c.needsUpdate=!0;let l=new Sr(t.x0,t.z0,(s.w-1)*t.step,(s.h-1)*t.step),u={t:{value:0},hm:{value:c},bnd:{value:l},texel:{value:new U(1/s.w,1/s.h)},sun:{value:i.clone().normalize()},cShallow:{value:new G(`#4fcdc2`)},cMid:{value:new G(`#1f93a6`)},cDeep:{value:new G(`#155f80`)},cSpark:{value:new G(`#fff6dc`)},tint:{value:new G(`#ffffff`)},cSky:{value:new G(`#c8e6f4`)},rip:{value:o.slice(0,8)}},d=new am({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vXZ;varying vec3 vWP;void main(){vec4 w=modelMatrix*vec4(position,1.);vXZ=w.xz;vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform float t;uniform sampler2D hm;uniform vec4 bnd;uniform vec2 texel;uniform vec3 sun,cShallow,cMid,cDeep,cSpark,tint,cSky;uniform vec4 rip[8];varying vec2 vXZ;varying vec3 vWP;
${b4}
${_4}
${cC}

float wh(vec2 p){return .55*vn(p*1.25+t*vec2(.21,.09))+.3*vn(p*2.6-t*vec2(.13,-.19))+.15*vn(p*5.2+t*vec2(-.3,.24));}


vec3 vnd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),v=30.*f*f*(f*(f-2.)+1.);
 float a=hs(i),b=hs(i+vec2(1,0))-a,c=hs(i+vec2(0,1))-a,k=hs(i+vec2(1,1))-a-b-c;
 return vec3(a+b*u.x+c*u.y+k*u.x*u.y,v*vec2(b+k*u.y,c+k*u.x));}

const mat2 W1=mat2(.92,-.52,.3,1.34),W2=mat2(2.24,.5,-.62,2.8),W3=mat2(3.6,-3.1,3.3,4.4);
void main(){
 vec2 uv=(vXZ-bnd.xy)/bnd.zw*(1.-texel)+texel*.5;
 vec4 s=texture2D(hm,uv);
 bool out_=uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.;
 float h=out_?-2.6:s.r*${4 .toFixed(1)}+${(-3).toFixed(1)};
 float near=out_?0.:s.g;
 float d=max(0.,-h);
 vec2 p=vXZ;
 float day=smoothstep(.5,.85,tint.r); 
 float low=day*(1.-smoothstep(.33,.5,sun.y)); 
 vec3 w1=vec3(0.),w2=w1,w3=w1;
 if(day>0.){w1=vnd(W1*p+t*vec2(.12,.2));w2=vnd(W2*p+t*vec2(-.16,.24));w3=vnd(W3*p+t*vec2(.3,.26));}
 
 vec3 col=mix(cShallow,cMid,smoothstep(.2,1.3,d));col=mix(col,cDeep,smoothstep(1.4,2.6,d)*mix(.85,.2,out_?0.:s.b));
 
 
 float a=.62*(1.-exp(-d*1.7));
 
 float clr=out_?0.:s.b;clr=mix(clr,smoothstep(.7,1.,clr),day*.6); 
 a*=mix(1.,.6,clr);col=mix(col,cShallow,clr*.5); 
 
 float tn=day>0.?w1.x*.6+w2.x*.4:0.;if(day<1.)tn=mix(vn(p*1.1+vec2(t*.22,t*.1))*.6+vn(p*2.3-vec2(t*.15,-t*.27))*.4,tn,day);
 col*=.93+.14*tn;
 
 vec2 gr=.55*w1.yz*W1+.3*w2.yz*W2+.15*w3.yz*W3;
 if(day<1.){float e=.05,h0=wh(p);gr=mix(vec2(wh(p+vec2(e,0.))-h0,wh(p+vec2(0.,e))-h0)/e,gr,day);}
 float bz=out_?.5:breeze(p,t);
 gr*=.3*smoothstep(.0,.25,d)*mix(1.,.72+.62*bz,.35+.65*day); 
 
 float rp=dot(p,vec2(.55,1.5))+1.8*vn(p*.35+t*.04)-t*.85,rk=bz*smoothstep(.25,1.,d),roll=sin(rp)*rk;
 gr+=vec2(.55,1.5)*cos(rp)*rk*.022;
 vec3 N=normalize(vec3(-gr.x,1.,-gr.y));
 
 if(day>0.){float sw=vn(mat2(.17,-.07,.11,.3)*p+t*vec2(.03,.07))-.5;
  col=mix(col,cMid,day*max(-sw,0.)*.7);
  col*=1.+day*(sw*.14+clamp(dot(N.xz,normalize(sun.xz)),-.3,.3)*(1.-.6*low));a+=day*.1*max(-sw,0.)*smoothstep(.3,1.,d);
  
  
  if(low>0.){float wm=smoothstep(.42,.8,vn(vec2(p.x*.16+t*.02,p.y*.62-t*.05))*.7+w1.x*.3);
   col=mix(col,cSpark*.9,low*wm*.2);col=mix(col,cDeep,low*max(-sw,0.)*.45);a+=low*wm*.05;}}
 col*=1.+roll*mix(.035,.055,day);
 vec3 V=normalize(cameraPosition-vWP);
 
 float fr=pow(1.-max(dot(N,V),0.),3.);
 vec3 R=reflect(-V,N);
 vec3 sky=mix(cSky*1.08,mix(cSky,vec3(1.),.35),smoothstep(.0,.6,R.y));
 float edgeK=smoothstep(.0,.08,d); 
 col=mix(col,sky,clamp(fr*.6,0.,.38)*edgeK);a=max(a*edgeK,fr*.5*edgeK);
 
 
 vec3 Ls=normalize(vec3(sun.x*.6,max(sun.y,.15),-abs(sun.z)-.4));
 float nh=max(dot(N,normalize(Ls+V)),0.);
 float glintM=smoothstep(.55,.85,vn(p*.22+vec2(t*.03,-t*.02))); 
 float spec=(pow(nh,1400.)*1.1*glintM+pow(nh,90.)*mix(.012,.06,day))*smoothstep(.1,.5,d); 
 col+=cSpark*spec;a=max(a,min(spec,1.)*.9);
 
 
 float sp=sparks(p,t,day,sun.y);
 col=mix(col,cSpark,sp);a=max(a,sp*mix(.95,.6,day));
 
 float shore=0.; 
 
 
 float wave=0.;
 if(d<.46){ 
 float wph=t/6.3+vn(vec2(p.x*.13,p.y*.13))*2.4+p.x*.05,wu=fract(wph);
 float dB=.3*(1.-smoothstep(.64,1.,wu)); 
 float wb=vn(p*1.6+t*.1);
 wave=(1.-smoothstep(.0,.03+.05*wb,abs(d-dB)))*smoothstep(.6,.78,wu)*smoothstep(.35,.75,wb)*.45*smoothstep(.0,.03,d); 
 wave+=(1.-smoothstep(.0,.06,abs(d-dB-.05)))*smoothstep(.6,.72,wu)*.25*smoothstep(.62,.8,vn(p*6.3-t*.3));} 
 float ring=0.;
 if(near>0.){float fn=vn(p*3.1+t*.35);ring=smoothstep(.6,.95,near+(fn-.5)*.35-.1*(1.-bz))*(.6+.32*bz)+smoothstep(.85,1.,sin(near*12.-t*2.+fn*3.))*near*near*.4;}
 float foam=clamp(shore+wave*.75+ring,0.,1.)*(out_?0.:1.);
 col=mix(col,tint,foam*.88);a=max(a,foam*.88);
 
 float rr=0.;
 for(int i=0;i<8;i++){vec4 R=rip[i];float age=t-R.z;if(age>0.&&age<2.4){float l=length(p-R.xy),r0=.08+age*.55,d1=l-r0,d2=l-r0*.55;
  rr+=(exp(-d1*d1*220.)+.5*exp(-d2*d2*300.))*(1.-age/2.4)*R.w;}}
 rr=min(rr,1.);col=mix(col,tint,rr*.7);a=max(a,rr*.6);
 gl_FragColor=vec4(col,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}),f=new vp(160,160).rotateX(-Math.PI/2),p=new xc(f,d);return p.renderOrder=2,e.add(p),{mesh:p,uniforms:u,dispose:()=>{c.dispose(),f.dispose(),d.dispose()}}}var mC={dirt:`#d8c096`,sand:`#f5e3bd`,wetSand:`#d2b689`,grass:`#93a466`,grassDark:`#5f7847`,jungle:`#3a4f36`,stone:`#ab9b84`,stoneDark:`#7f6f5e`,moss:`#6a9145`,bedShallow:`#ecdcb6`,bedMid:`#3db0ac`,bedDeep:`#1c6688`,penSand:`#55b3ab`,wood:`#b98550`,woodDark:`#7d5631`,roof:`#d9774f`,wall:`#f3e8d0`,trunk:`#7a5a3c`,leaf:[`#4f8a3e`,`#78a552`,`#3a733c`,`#8aae5c`,`#2e6238`,`#5e9646`],foam:`#ffffff`,orange:`#f29a4e`,hint:`#f4e4bf`};d_.colorspace_fragment.includes(`gradeL`)||(d_.colorspace_fragment+=`
{ float gradeL = dot(gl_FragColor.rgb, vec3(.213,.715,.072)); gl_FragColor.rgb = clamp(clamp(mix(vec3(gradeL), gl_FragColor.rgb, 1.22), 0., 1.) * 1.06 - .03, 0., 1.); }`);var hC={value:0};d_.fog_vertex.includes(`vFogY`)||(d_.fog_pars_vertex+=`
#ifdef USE_FOG
varying float vFogY;
#endif`,d_.fog_vertex+=`
#ifdef USE_FOG
vFogY=(transpose(mat3(viewMatrix))*mvPosition.xyz).y+cameraPosition.y;
#endif`,d_.fog_pars_fragment+=`
#ifdef USE_FOG
varying float vFogY;
#endif`,d_.fog_fragment=d_.fog_fragment.replace(/gl_FragColor\.rgb = mix\( gl_FragColor\.rgb, fogColor, fogFactor \);/,`fogFactor*=smoothstep(-.1,3.2,vFogY); 
	float fogL=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
	gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(fogL),fogFactor*.4);
	gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor*.55+.45*pow(fogFactor,4.));`),d_.fog_fragment.includes(`fogL`)||console.warn(`fog_fragment: не нашёл строку смешивания (сменилась версия three?)`));function gC(e,t,n){let r=lC(e,t,n);return[r*.025*Math.sin(.7*t-.9*n+.4*e),r*(.011*Math.sin(.9*e+.55*t-1.25*n)+.006*Math.sin(-.6*e+1.2*t-1.8*n+1.3)),r*.025*Math.sin(.7*e-n+.3*t+2)]}var _C=cC+`vec3 swell(vec2 p,float t){return (1.+.7*breeze(p,t))*vec3(.025*sin(.7*p.y-.9*t+.4*p.x),.011*sin(.9*p.x+.55*p.y-1.25*t)+.006*sin(-.6*p.x+1.2*p.y-1.8*t+1.3),.025*sin(.7*p.x-1.*t+.3*p.y+2.));}`,vC={value:new G(1,1,1)};function yC(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,e),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,64,64);let i=new Su(t);return i.colorSpace=Ct,i}function bC(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.45,`rgba(255,255,255,0.15)`),n.addColorStop(.72,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Su(e);return r.colorSpace=Ct,r}function xC(e,t=!1){return new nc(new hs({map:yC(e),transparent:!0,depthWrite:!1,blending:t?2:1}))}function SC(e,t,n){let r=new yu(new is().setFromPoints(e),new mu({size:t/Math.tan(12*Math.PI/180),map:yC(`rgba(255,158,66,${n})`),transparent:!0,depthWrite:!1,blending:2,fog:!1}));return r.frustumCulled=!1,r}var Y=(e,t={})=>new sm({color:J(e),roughness:.92,...t});function X(e,t,n=0,r=0,i=0,a=!0){let o=new xc(e,t);return o.position.set(n,r,i),o.castShadow=a,o.receiveShadow=!0,o}function CC(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(i=>{let a=i;if(!a.isMesh||a.isInstancedMesh||Array.isArray(a.material)||i===e)return;let o=a.geometry.attributes;if(a.userData.noMerge||o.color||!(o.position.array instanceof Float32Array))return;let s=a.material,c=[s.type,s.color?.getHex(),s.emissive?.getHex(),s.emissiveIntensity,s.flatShading,s.map?.uuid,s.transparent,s.side,s.opacity,s.roughness,s.uuid===TC(s)?s.uuid:``].join(`|`),l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();l.applyMatrix4(new ei().multiplyMatrices(t,a.matrixWorld));for(let e of Object.keys(l.attributes))e!==`position`&&e!==`normal`&&!(e===`uv`&&s.map)&&l.deleteAttribute(e);l.attributes.normal||l.computeVertexNormals(),l.clearGroups();let u=n.get(c)??{m:s,gs:[],cast:!1};u.gs.push(l),u.cast||=a.castShadow,n.set(c,u),r.push(a)});for(let e of r)e.parent.remove(e);for(let t of n.values()){let n=f7(t.gs);if(!n)continue;let r=new xc(n,t.m);r.castShadow=t.cast,r.receiveShadow=!0,e.add(r)}}var wC=new Set,TC=e=>wC.has(e.uuid)?e.uuid:``;function Z(e,t,n,r){let i=new bl(e,t,n.length);return n.forEach((e,t)=>i.setMatrixAt(t,e)),r?.forEach((e,t)=>i.setColorAt(t,e)),i.castShadow=i.receiveShadow=!0,i}function EC(e,t,n,r){let i=new ta,a=new Map,o=new W;n.forEach((e,t)=>{o.setFromMatrixPosition(e);let n=`${Math.floor(o.x/16)},${Math.floor(o.z/24)}`,i=a.get(n);i||a.set(n,i={l:[],c:[]}),i.l.push(e),r&&i.c.push(r[t])});for(let n of a.values()){let a=Z(e,t,n.l,r?n.c:void 0);a.computeBoundingSphere(),i.add(a)}return i}var Q=(e,t,n,r=1,i=1,a=1,o=0,s=0,c=0)=>new ei().compose(new W(e,t,n),new ir().setFromEuler(new ui(s,o,c)),new W(r,i,a)),ew=7,$=()=>(ew=ew*16807%0x7fffffff)/0x7fffffff,tw=e=>{ew=e};function nw(e,t){let n=ew;ew=e;try{return t()}finally{ew=n}}var rw,iw=()=>rw??=Y(mC.woodDark),aw=()=>{rw=void 0},ow=[eb,T6.c],sw={"light-pirate":[[-1.45,1.91,1.14,.05],[-.62,2.142,1.14,.05],[.62,2.142,1.14,.05],[1.45,1.91,1.14,.05],[-1.32,.54,3.55,.068],[1.42,.54,2.35,.068]],"light-tropic":[[1.783,2.073,1.19,.045],[1.472,2.112,1.19,.045],[1.163,2.321,1.19,.045],[.853,2.36,1.19,.045],[.543,2.569,1.19,.045],[.233,2.608,1.19,.045]].flatMap(([e,t,n,r])=>[[e,t,n,r],[-e,t,n,r]]),"light-sea":[[-1.6,1.93,1.14,.1],[-1.15,1.83,1.14,.125],[-.72,2.222,1.14,.088],[.35,2.35,1.14,.088],[.75,1.95,1.14,.125],[1.12,2.102,1.14,.092],[1.6,1.77,1.14,.105]],"porch-pirate":[[.14,1.003,3.06,.022]],"porch-sea":[[.42,1.28,3.1,.05]]},cw=.5,lw=.9,uw=8e3;function dw(e,t){let{S:n,R:i,anim:a,env:o}=e,{hx:s,hz:c,lampM:l,cx:u,cz:d,cy:f,logs:m}=t,h=new Map,g=new Map,_=e=>e!==`seats`&&e!==`hearth`,v=e=>_(e)?new W(s,p8,c):new W(u,f,d),y=new W,b=new yu(new is().setAttribute(`position`,new _o(new Float32Array(42),3)),new mu({size:2.2,map:yC(`rgba(255,214,110,1)`),transparent:!0,depthWrite:!1,opacity:0,fog:!1}));b.renderOrder=9,b.visible=!1,b.frustumCulled=!1,n.add(b);let x=9,S=1,C,w=(e,t,n)=>{let r=new ta,i=v(e);if(r.position.copy(i),e===`seats`)for(let[e,t,a]of g5)r.add(iC(n,e-i.x,sb(e,t)-.03-i.y,t-i.z,{rotY:-a-Math.PI/2}));else r.add(iC(n,0,e===`hearth`?-.02:0,0,{scale:e===`hearth`&&t===`sea`?.86:1}));e===`roof`&&t===`tropic`&&n.material.color.setRGB(.8,.8,.72);let a=sw[`${e}-${t}`];if(a){let e=Z(new xp(1,12,8),l,a.map(([e,t,n,r])=>Q(e,t,n,r,r,r)));e.castShadow=!1;let t=SC(a.map(([e,t,n])=>new W(e,t,n)),a.length>8?.42:a[0][3]<.03?.3:.6,.65);t.userData.halo=!0,r.add(e,t)}return r},T=e=>{n.remove(e),e.traverse(e=>{let t=e;t.userData.halo?(t.material.map?.dispose(),t.material.dispose(),t.geometry.dispose()):t.isInstancedMesh&&(t.geometry.dispose(),t.dispose())})},E=(e,t)=>{let n=t&&g.get(`${e}-${t}`)?.part;n&&(n.geometry.dispose(),n.material.map?.dispose())},D=(e,t)=>{let r=h.get(e);if(r.on===r.want)return;let a=r.want&&g.get(`${e}-${r.want}`)?.part;if(!r.want||a){if(r.g&&T(r.g),E(e,r.on),r.g=null,r.on=r.want,a&&(n.add(r.g=w(e,r.want,a)),r.t=t?0:9),e===`seats`)for(let e of m)e.visible=!r.g;i.shadowMap.needsUpdate=!0}},O=(e,t,n)=>{let r=`${e}-${t}`,i=g.get(r)??{busy:!1,failAt:-8e3};g.set(r,i),i.part||i.busy||performance.now()-i.failAt<uw||(i.busy=!0,tC(`base-${r}`).then(t=>{t.material.needsUpdate=!0,i.part=t,C?.(r,`ok`),D(e,n)},()=>{i.failAt=performance.now(),C?.(r,`fail`)}).finally(()=>{i.busy=!1}))};return a.push((e,t)=>{for(let e of h.values()){if(!e.g)continue;for(let t of e.g.children)t.userData.halo&&(t.visible=o.nightK>.02);if(e.t>cw)continue;e.t+=t;let n=p(e.t/cw),a=1-r(n),s=Math.sin(n*Math.PI*2.2)*(1-n)*.05;e.g.position.y=e.g.userData.y0??=e.g.position.y,e.g.position.y+=a*.55,e.g.scale.set(1-s,1+s*1.6,1-s),n===1&&(e.g.scale.setScalar(1),e.g.position.y=e.g.userData.y0,i.shadowMap.needsUpdate=!0)}if(x<lw){x+=t;let e=p(x/lw),n=b.geometry.attributes.position;for(let t=0;t<14;t++){let i=t*2.4,a=S*(.55+.6*r(e))*(.8+.2*Math.sin(t*5.1));n.setXYZ(t,y.x+Math.cos(i)*a,y.y+.5*r(e)+.25*Math.sin(t*3.7),y.z+Math.sin(i)*a*.8)}n.needsUpdate=!0,b.material.opacity=1-e*e,b.visible=e<1}}),{setBase(e,t){for(let n of new Set([...h.keys(),...Object.keys(e)])){let r=e[n]??null,i=h.get(n)??{want:null,on:null,g:null,t:9};h.set(n,i),i.want=r,r&&O(n,r,t),D(n,t)}},onLook(e){C=e},cheerBase(e){let t=h.get(e);t?.g&&(t.t=0),y.copy(v(e)),e===`roof`||e===`light`?y.y+=2:(e===`porch`&&(y.x+=.42,y.z+=3.3),y.y+=.4),S=e===`roof`||e===`light`?2:1.3,x=0}}}async function fw(e,t){let{S:n}=e,{woodM:r,chillDeck:i,lampM:a,nightOnly:o,poolG:s,poolM:c}=t;{let[e,t]=s8.c,{rx:l,rz:u}=s8,d=m8,f=new ta;n.add(f);let[p,m]=await Promise.all([`chill-sofa`,`chill-bar`].map(e=>tC(e).catch(()=>null)));if(i)n.add(iC(i,e,d,t));else{let n=new td(1,1,.1,40);n.scale(l,1,u),f.add(X(n,r,e,d-.05,t))}let{p:[h,g],ry:_}=u8;if(p){let e=iC(p,h,d,g,{rotY:_}),t=X(new td(.026,.026,.09,8),a,.495,.322,-.18,!1);e.add(t),n.add(e)}m&&n.add(iC(m,7.75,d,-7.2,{rotY:.12}));let v=1.35,y=[-2,-1.1,-.15,.95],b=[],x=[],S=y.map(n=>[e+Math.cos(n)*(l-.1),t+Math.sin(n)*(u-.1)]);for(let e=0;e<S.length-1;e++){let[t,r]=S[e],[i,a]=S[e+1],s=new Cd(new W(t,d+v-.04,r),new W((t+i)/2,d+v-.5,(r+a)/2),new W(i,d+v-.04,a));b.push(new Cp(s,12,.006,3,!1));let c=Math.round(s.getLength()/.22);for(let e=1;e<c;e++){let t=s.getPoint(e/c);x.push(Q(t.x,t.y-.035,t.z))}let l=s.getPoint(.5),u=xC(`rgba(255,205,130,0.9)`,!0);u.position.set(l.x,l.y-.05,l.z),u.scale.setScalar(e===2?.7:1.3),n.add(u),o.push(u)}n.add(X(f7(b),Y(`#3a2f24`),0,0,0,!1));let C=Z(new xp(.028,8,6),a,x);C.castShadow=!1,n.add(C);let w=Z(new td(.01,.015,.022,6),Y(`#3a2f24`),x.map(e=>e.clone().premultiply(new ei().makeTranslation(0,.03,0))));w.castShadow=!1,n.add(w);let T=X(s,c,e+.1,d+.012,t+.1,!1);T.scale.set(3.4,1,2.9),T.renderOrder=6,n.add(T),o.push(T),f.updateMatrixWorld(!0),CC(f)}}async function pw(e,t){let{S:n,anim:r,env:i}=e,{rockG:a,J:o}=t,[s,c]=T6.c,l=sb(s,c),u=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;u.push(Q(s+Math.cos(t)*.42,l+.06,c+Math.sin(t)*.42,.13,.1,.13,$()*6))}let d=await tC(`campfire-a`).catch(()=>null);if(d?n.add(iC(d,s,l-.01,c,{rotY:.4,scale:1.05})):n.add(Z(a,Y(mC.stoneDark,{flatShading:!0}),u)),o){let e=s-1.9,t=c+.7,r=iC(o.chest,e,sb(e,t)-.2,t,{rotY:.6});r.rotation.x=.12,r.rotation.z=-.1,n.add(r)}for(let e=0;e<(d?0:3);e++){let t=X(new td(.06,.06,.62,6),iw(),s,l+.1,c);t.rotation.set(.45,e/3*Math.PI*2,Math.PI/2-.35,`YXZ`),n.add(t)}let f=function(){let e=new am({uniforms:{t:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;
      void main() { q = vec2(position.x * 2., position.y); vec4 mv = modelViewMatrix * vec4(0., position.y * 1.02, 0., 1.); mv.x += position.x * .86; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float t; varying vec2 q;
      float tongue(float x, float h, float w, float ph) {
        float y = q.y / (h * (1. + .1 * sin(t * 5.3 + ph) + .06 * sin(t * 11.7 + ph * 2.3)));
        if (y >= 1.) return 0.;
        float sway = (sin(y * 4.6 - t * 6.1 + ph) * .62 + sin(y * 9. - t * 9.7 + ph * 1.7) * .3) * y * y * .2;
        float r = w * 1.75 * pow(y + .015, .42) * pow(1. - y, .85);
        return max(0., 1. - abs(q.x - x * (1. - y * .45) - sway) / r);
      }
      void main() {
        float a = max(tongue(0., .84, .5, 0.), max(tongue(-.3, .62, .3, 2.1), max(tongue(.31, .7, .3, 4.4), max(tongue(-.14, .7, .32, 5.6), tongue(.17, .52, .3, 1.2)))));
        float heat = a * (1.25 - q.y * .8);
        vec3 c = mix(vec3(.96, .2, .03), vec3(1., .43, .06), smoothstep(.1, .5, heat));
        c = mix(c, vec3(1., .74, .26), smoothstep(.55, 1.05, heat));
        gl_FragColor = vec4(c, smoothstep(0., .16, a) * .96 * smoothstep(0., .07, q.y));
        #include <colorspace_fragment>
      }`}),t=X(new vp(1,1).translate(0,.5,0),e,0,0,0,!1);return t.receiveShadow=!1,t}();f.position.set(s,l+.05,c),n.add(f);let p=yC(`rgba(255,255,255,0.9)`),m=[0,1,2,3].map(e=>{let t=new nc(new hs({map:p,color:J(`#ffffff`),transparent:!0,depthWrite:!1}));return t.position.set(s,l,c),t.userData.ph=e/4,n.add(t),t}),h=xC(`rgba(255,112,36,0.85)`,!0);h.position.set(s,l+.6,c),h.scale.setScalar(1.1),n.add(h);let g=new ug(J(`#ffae62`),0,5.5,1.6);g.position.set(s,l+.75,c),n.add(g);let _=new lc({color:J(`#ffc061`),transparent:!0,blending:2,depthWrite:!1}),v=[0,1,2,3,4,5].map(e=>{let t=X(new xp(.012,5,4),_,s,l,c,!1);return t.userData.ph=e/6,n.add(t),t});r.push(e=>{let t=.9+Math.sin(e*9)*.06+Math.sin(e*4.3)*.05+Math.sin(e*17.3)*.03;h.material.opacity=(.45+i.nightK*.2)*t,h.scale.setScalar(1+i.nightK*.35),g.intensity=(.4+i.nightK*4.2)*t,v.forEach((t,n)=>{let r=(e*.6+t.userData.ph)%1;t.position.set(s+Math.sin(n*2.4+e)*.15*r,l+.3+r*1.3,c+Math.cos(n*1.7)*.12*r),t.visible=r<.85&&(n%2==0||i.nightK>.3)})});let y=new td(.17,.17,1,9),b=Y(`#d8b58a`),x=new ta;n.add(x);let S=await tC(`logbench-a`).catch(()=>null),C=S?g5.map(([e,t,n])=>iC(S,e,sb(e,t)-.065,t,{rotY:-n-Math.PI/2,scale:[1,1,1]})):[x];if(S)n.add(...C);else for(let[e,t,n]of g5){let r=new ta;r.add(X(y,iw(),0,0,0));for(let e of[-1,1]){let t=X(new ed(.15,9),b,0,e/2+e*.002,0,!1);t.rotation.x=-e*Math.PI/2,r.add(t)}r.position.set(e,sb(e,t)+.13,t),r.rotation.set(Math.PI/2,0,0);let i=new ta;i.add(r),r.position.set(0,sb(e,t)+.13,0),i.position.set(e,0,t),i.rotation.y=-n,x.add(i)}CC(x);let[w,T]=_5,E=sb(w,T);n.add(X(new td(.05,.05,1.2,6),iw(),w,E+.6,T));let D=document.createElement(`canvas`);D.width=256,D.height=128;let O=D.getContext(`2d`);O.fillStyle=`#c9a77a`,O.fillRect(0,0,256,128),O.strokeStyle=`#7d5a36`,O.lineWidth=8,O.strokeRect(4,4,248,120),O.fillStyle=`#4a3320`,O.font=`800 52px Nunito, system-ui, sans-serif`,O.textAlign=`center`,O.textBaseline=`middle`,O.fillText(`Ферма`,128,66);let k=new Su(D);k.colorSpace=Ct;let A=X(new Eu(.9,.45,.06),[iw(),iw(),iw(),iw(),new sm({map:k,roughness:.9}),iw()],w,E+1.05,T+.06);return A.rotation.y=-.25,n.add(A),r.push(e=>{f.material.uniforms.t.value=e%1e3,m.forEach(t=>{let n=(e*.3+t.userData.ph)%1;t.position.set(s+n*.5,l+.6+n*1.8,c-n*.2),t.scale.setScalar((.7+n*1.6)*.42),t.material.opacity=(.35+i.nightK*.2)*(1-n)*Math.min(1,n*6)})}),{puffs:m,cx:s,cz:c,cy:l,logs:C}}var mw={value:null};async function hw(){if(mw.value)return;let e=await new yh().loadAsync(`./textures/stone.webp`).catch(()=>{let e=new cl(new Uint8Array([128,128,128,255]),1,1);return e.needsUpdate=!0,e});e.wrapS=e.wrapT=g,e.anisotropy=4,mw.value=e}var gw=mw,_w=`uniform sampler2D uStone;
vec3 stone1(vec3 p,vec3 b,vec3 dx,vec3 dy){vec3 r=vec3(0.);
 if(b.x>.02)r+=textureGrad(uStone,p.zy,dx.zy,dy.zy).rgb*b.x;
 if(b.y>.02)r+=textureGrad(uStone,p.xz,dx.xz,dy.xz).rgb*b.y;
 if(b.z>.02)r+=textureGrad(uStone,p.xy,dx.xy,dy.xy).rgb*b.z;
 return r;}
vec3 stoneTri(vec3 p,vec3 n,vec3 dx,vec3 dy){
 vec3 b=pow(abs(n),vec3(4.));b/=b.x+b.y+b.z;
 vec3 A=stone1(p*.385,b,dx*.385,dy*.385),D=stone1(p*1.1+.37,b,dx*1.1,dy*1.1);
 return vec3(A.r*.7+D.r*.3,A.g*.65+D.g*.35,A.b);}
vec3 stoneCol(vec3 s){return mix(vec3(.135,.12,.102),vec3(.42,.385,.33),smoothstep(.22,.8,s.g))*mix(vec3(.95,.98,1.03),vec3(1.05,1.,.93),s.b);}

vec3 stoneBump(vec3 n,vec3 vp,float h){
 vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);
 vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);vec3 r=abs(det)*n-g;float l=dot(r,r);return l>0.?r*inversesqrt(l):n;}
`;function vw(e,t,n=.07){e.onBeforeCompile=e=>{e.uniforms.uStone=gw,e.uniforms.uStoneRef={value:t},e.uniforms.uStoneBump={value:n},e.vertexShader=`varying vec3 vSP;varying vec3 vSN;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
mat4 sM=modelMatrix;
#ifdef USE_INSTANCING
sM=modelMatrix*instanceMatrix;
#endif
vSP=(sM*vec4(transformed,1.)).xyz;vSN=mat3(sM)*objectNormal;`),e.fragmentShader=`varying vec3 vSP;varying vec3 vSN;uniform float uStoneRef,uStoneBump;
${_w}`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
vec3 sTri=stoneTri(vSP,normalize(vSN),dFdx(vSP),dFdy(vSP));
float sGr=smoothstep(.05,.24,(diffuseColor.g-max(diffuseColor.r,diffuseColor.b))/max(diffuseColor.g,1e-3)*(1.+(sTri.r-.5)*2.4)); 
float sSh=pow(clamp(dot(diffuseColor.rgb,vec3(.3,.59,.11))/uStoneRef,.12,1.5),.7);
diffuseColor.rgb=mix(stoneCol(sTri)*sSh,diffuseColor.rgb,sGr);

float sWet=1.-smoothstep(.03,.16+.1*sTri.r,vSP.y);
diffuseColor.rgb*=mix(1.,.62,sWet);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*vec3(.6,.9,.84),vec3(.42,.47,.36),.6*(1.-smoothstep(-.6,-.15,vSP.y))),1.-smoothstep(-.3,0.,vSP.y));`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=stoneBump(normal,-vViewPosition,(sTri.r-.5)*uStoneBump*(1.-sGr));`)},e.customProgramCacheKey=()=>`stone-sea`}var yw={t:{value:0},k:{value:1}};function bw(e){return e.onBeforeCompile=e=>{e.uniforms.uBT=yw.t,e.uniforms.uBK=yw.k,e.uniforms.uStone=gw,e.uniforms.uGrassC={value:J(mC.grass)},e.uniforms.uGrassD={value:J(mC.grassDark)},e.uniforms.uDirt={value:J(mC.dirt)},e.vertexShader=`attribute vec2 kind;attribute vec4 pat;varying vec2 vKind;varying vec4 vPat;varying vec3 vBW;varying vec3 vWN;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vBW=(modelMatrix*vec4(transformed,1.)).xyz;vKind=kind;vPat=pat;vWN=mat3(modelMatrix)*objectNormal;`);let t=d_.lights_fragment_begin.replace(`vDirectionalShadowCoord[ i ] ) : 1.0;`,`vDirectionalShadowCoord[ i ] ) * uwShK + ( 1.0 - uwShK ) : 1.0;
		bedLit = min( bedLit, length( directLight.color ) / max( length( directionalLights[ i ].color ), 1e-4 ) );`);e.fragmentShader=`uniform float uBT,uBK;uniform vec3 uGrassC,uGrassD,uDirt;varying vec3 vBW;varying vec2 vKind;varying vec4 vPat;varying vec3 vWN;
${b4}
${_w}

float bedC(vec2 q){q+=.22*vec2(vn(q*1.1+uBT*.1),vn(q*1.1+9.-uBT*.1));
 float a=1.-abs(vn(q*2.1+uBT*.22)-vn(q*2.3-uBT*.19+7.))*3.4,b=1.-abs(vn(mat2(.8,-.6,.6,.8)*q*3.7-uBT*.27)-vn(q*3.4+uBT*.24+3.))*3.;
 a=clamp(a,0.,1.);b=clamp(b,0.,1.);return a*a*a*(mix(.3,.05,smoothstep(.3,.65,uBK))+1.1*b*b);}
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
float swW=0.,rkW=0.,rkH=0.;vec3 gDx=dFdx(vBW),gDy=dFdy(vBW);





float gPW=max(fwidth(vBW.x),fwidth(vBW.z));
#define LO(f) (1.-smoothstep(.5,1.,gPW*(f)))




vec2 kd=vKind;
if(vPat.w>.5){vec2 q=vBW.xz;
 float n=(vn(q*1.3+11.)-.5)*.34+(vn(q*4.2)-.5)*.16+(vn(q*11.+4.)-.5)*.08*LO(11.);
 float soft=step(1.5,vPat.w),w=max(mix(.035,.2,soft),gPW*1.2),e=vPat.x+.04+n,l23=LO(23.);
 
 float fr=l23>0.?(vn(q*23.+7.)-.5)*.05*l23*(1.-soft)*(1.-smoothstep(.0,.3,abs(e))):0.;
 float g=smoothstep(-w,w,e+fr)*vPat.y;
 if(vPat.w<1.5){
  
  float m1=vn(q*.45+2.),m2=vn(q*1.8+5.);
  vec3 gc=mix(uGrassD,uGrassC,clamp(.25+.7*m1-.3*(m2-.5),0.,1.));
  gc=mix(gc*vec3(1.16,1.07,.72),gc,smoothstep(.0,.4,e))*vPat.z;
  diffuseColor.rgb=mix(diffuseColor.rgb,gc,g);
  kd=vec2(1.-g,g);
 }else{
  float l9=LO(9.);
  vec3 dc=uDirt*(.86+.22*vn(q*.8+1.))*mix(.82,1.,smoothstep(.0,.6,e)); 
  dc=mix(dc,dc*vec3(.72,.66,.6),smoothstep(.55,.75,vn(q*2.3+6.))*.5); 
  if(l9>0.){float lf=smoothstep(.74,.8,vn(q*9.+1.7))*l9,lf2=smoothstep(.78,.84,vn(mat2(.8,-.6,.6,.8)*q*12.+4.))*l9;
   dc=mix(dc,vec3(.5,.27,.1),lf*.55);   
   dc=mix(dc,vec3(.3,.26,.12),lf2*.5);} 
  diffuseColor.rgb=mix(diffuseColor.rgb,dc*vPat.z,g);
  kd=mix(kd,vec2(.5,0.),g);
 }}




float bpK=smoothstep(.45,1.,uBK)*(1.-smoothstep(-.95,-.4,vBW.y));
if(bpK>0.&&vPat.w<.5){vec2 q=vBW.xz;
 float n1=vn(q*.9+3.)-.5,n2=vn(mat2(.8,-.6,.6,.8)*q*5.3)-.5,b=vPat.y+n1*.45;
 float gs=smoothstep(.05,.85,b)*smoothstep(-2.4,-1.7,vBW.y),gd=smoothstep(0.,.9,-b); 
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.68,.47)*(1.+n2*.16),gs*.32*bpK);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.63,.65)*(1.+n2*.3),gd*.85*bpK);}
#define vKind kd
{vec2 q=vBW.xz;
 vec3 wn=normalize(vWN);
 float steep=1.-smoothstep(.5,.82,wn.y);
 float det=0.;
 if(vKind.x>0.&&steep<1.){
  float l29=LO(29.),l41=LO(41.),l57=LO(57.);
  float fine=vn(q*11.)*.55+(l29>0.?mix(.5,vn(q*29.),l29):.5)*.45, rip=sin(q.x*4.6+q.y*1.7+vn(q*.9)*5.)*.5+.5;
  float ptc=vn(q*.35)-.5, speck=0.; 
  if(l41>0.)speck+=smoothstep(.9,.97,vn(mat2(.8,-.6,.6,.8)*q*41.))*.5*l41;
  if(l57>0.)speck+=smoothstep(.94,.99,vn(mat2(.6,.8,-.8,.6)*q*57.+3.))*.6*l57;
  float sandD=(fine-.5)*.12+(rip-.5)*.07*smoothstep(.12,.3,vBW.y)+ptc*.07-speck*.12; 
  det+=vKind.x*sandD;}
 
 float tuft=0.,dry=0.,lush=0.,dirtS=0.;
 bool gr=vKind.y>0.&&steep<1.;
 if(gr){
  float l23=LO(23.),l41=LO(41.);
  float gw=vn(q*2.)*2.;
  tuft=smoothstep(.3,.8,vn(q*6.5+gw));
  float grassD=(vn(q*2.8)-.5)*.16+(tuft-.5)*.22;
  if(l23>0.)grassD+=(vn(q*23.)-.5)*.16*l23;
  if(l41>0.)grassD+=(vn(q*41.+5.)-.5)*.1*l41;
  float gp=vn(q*.45+3.)*.6+vn(q*1.7)*.4;
  dry=smoothstep(.58,.78,gp); lush=1.-smoothstep(.24,.42,gp);
  dirtS=smoothstep(.8,.9,vn(q*17.+9.))*(1.-tuft);
  det+=vKind.y*grassD;}
 diffuseColor.rgb*=1.+(1.-steep)*det;
 if(gr){float gk=vKind.y*(1.-steep);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.14,.68),dry*.55*gk);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.9,.74),lush*.5*gk);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.34,.24),dirtS*.18*gk);}
 
 
 
 float fallK=(1.-smoothstep(3.9,4.7,abs(vBW.x-${e6.toFixed(2)})))*smoothstep(-.35,.05,vBW.y)*(1.-smoothstep(-6.,-5.,vBW.z))*smoothstep(-29.5,-28.,vBW.z); 
 rkW=max(steep*.9*(1.-smoothstep(.1,.5,vKind.x)*(1.-fallK))*(1.-.85*vKind.y*(1.-fallK*smoothstep(.45,.9,steep))),fallK*clamp(1.-2.*vKind.x-vKind.y,0.,1.));
 if(rkW>.01){
  
  vec3 s3=stoneTri(vBW,wn,gDx,gDy);rkH=s3.r;
  vec3 stoneC=stoneCol(s3)*(.9+.2*vn(q*.7+vBW.y*.5));
  stoneC*=mix(.62,1.,smoothstep(-.1,.55,vBW.y+.12*s3.g)); 
  
  rkW=mix(rkW,smoothstep(.32,.68,rkW+(s3.r-.5)*.9),fallK);
  diffuseColor.rgb=mix(diffuseColor.rgb,stoneC,rkW);}
 if(vKind.x>0.&&vBW.y>-.1&&vBW.y<.34){
  
  
  float wet=vKind.x*(1.-smoothstep(.02,.05+.02*vn(q*.7),vBW.y))*smoothstep(-.1,-.01,vBW.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.9,.88,.84),wet*.6);}
 
 
 
 
 if(vKind.x>.01&&vBW.y>-.3&&vBW.y<.16&&steep<.5){
  float ph=uBT/6.3+vn(vec2(q.x*.13,q.y*.13))*2.4+q.x*.05,u=fract(ph),cyc=floor(ph);
  float Lm=.055+.065*vn(vec2(q.x*.45+cyc*3.7,cyc));
  float L=Lm*(u<.3?sin(u/.3*1.5708):1.-smoothstep(.3,.95,u));
  vec2 qr=mat2(.8,-.6,.6,.8)*q,qr2=mat2(.6,.8,-.8,.6)*q; 
  float y=vBW.y+(vn(qr*1.9)+vn(qr2*3.7+3.7)-1.)*.01;
  float film=1.-smoothstep(-.004,.004,y-L);
  
  float cw=mix(.014,.055,vn(qr*1.7+cyc*2.3)),fd=L-y,fz=vn(qr*8.+uBT*.3)*.55+vn(qr2*17.-uBT*.2)*.45;
  float crest=smoothstep(-.002,.002,fd)*(1.-smoothstep(0.,cw,fd));             
  crest=smoothstep(.0,.35,crest-.62*fz*smoothstep(0.,cw*.5,fd)-.06)*(1.-smoothstep(.7,.98,u))*mix(.25,1.,smoothstep(.3,.62,vn(qr*3.1+cyc*1.7)*.6+vn(qr2*7.)*.4)); 
  float lace=smoothstep(.64,.86,vn(qr*4.1+vec2(0.,uBT*.3))*.5+vn(qr2*6.3-vec2(uBT*.25,1.3))*.5)*film*(1.-smoothstep(.0,.6,u))*.4;
  float trail=(1.-smoothstep(Lm-.008,Lm+.008,y))*(1.-film)*(1.-smoothstep(.3,1.,u))*.3;
  
  float dn=smoothstep(-.3,-.02,vBW.y);lace*=smoothstep(-.07,-.01,vBW.y);
  float wetK=max(film*dn,trail)*vKind.x;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.8,.78,.72),wetK*.8); 
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.82,1.04,1.03),film*dn*.35*vKind.x); 
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.97,.98,.96),clamp(crest*.9+lace,0.,1.)*vKind.x);
  swW=wetK;}}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.18,swW);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=stoneBump(normal,-vViewPosition,rkH*.075*rkW); 
{vec2 q=vBW.xz;float e=.04;
 float k=vKind.x*.05*smoothstep(-.3,.1,vBW.y);
 if(k>0.){float l13=LO(13.)*.3;mat2 R=mat2(.8,-.6,.6,.8); 
  float h0=sin(q.x*4.6+q.y*1.7+vn(q*.9)*5.)*.6+(l13>0.?(vn(R*q*13.)+vn(q*7.3+2.)-.5)*l13:0.);
  float hx=sin((q.x+e)*4.6+q.y*1.7+vn((q+vec2(e,0.))*.9)*5.)*.6+(l13>0.?(vn(R*(q+vec2(e,0.))*13.)+vn((q+vec2(e,0.))*7.3+2.)-.5)*l13:0.);
  float hz=sin(q.x*4.6+(q.y+e)*1.7+vn((q+vec2(0.,e))*.9)*5.)*.6+(l13>0.?(vn(R*(q+vec2(0.,e))*13.)+vn((q+vec2(0.,e))*7.3+2.)-.5)*l13:0.);
  normal=normalize(normal+(viewMatrix*vec4(-(hx-h0)/e*k,0.,-(hz-h0)/e*k,0.)).xyz);}
 
 float kg=vKind.y*.03;
 if(kg>0.){float l23=LO(23.)*.3;
  vec2 qx=q+vec2(e,0.),qz=q+vec2(0.,e);
  float t0=vn(q*6.5+vn(q*2.)*2.)*.7+(l23>0.?vn(q*23.)*l23:0.);
  float tx=vn(qx*6.5+vn(qx*2.)*2.)*.7+(l23>0.?vn(qx*23.)*l23:0.), tz=vn(qz*6.5+vn(qz*2.)*2.)*.7+(l23>0.?vn(qz*23.)*l23:0.);
  normal=normalize(normal+(viewMatrix*vec4(-(tx-t0)/e*kg,0.,-(tz-t0)/e*kg,0.)).xyz);}}`).replace(`#include <lights_fragment_begin>`,`float uwShK=mix(mix(.6,.8,smoothstep(.72,1.,uBK)),1.,smoothstep(-1.6,-.3,vBW.y));float bedLit=1.;
`+t).replace(`#include <opaque_fragment>`,`float uw=(1.-smoothstep(-.16,-.02,vBW.y))*(1.-.85*(1.-smoothstep(-1.9,-.35,vBW.y)))*uBK*(.25+.75*bedLit);

if(uw>0.){vec2 q=vBW.xz;uw*=.22+.78*smoothstep(.42,.68,vn(q*.21+vec2(uBT*.012,-uBT*.009))*.7+vn(q*.55+4.)*.3);
outgoingLight+=bedC(q)*uw*.62*vec3(1.,.98,.9);}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`ground:swash20:pat:stone:bed2`,e}var xw=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};return(c(n,r)*(1-o)+c(n+1,r)*o)*(1-s)+(c(n,r+1)*(1-o)+c(n+1,r+1)*o)*s},Sw=Array.from({length:12},(e,t)=>_8(t+1));function Cw(e,t){let n=e+3.4*(xw(e*.21+5,t*.21)-.5),r=t+3.4*(xw(e*.21,t*.21+9)-.5),i=.68*xw(n*.22+r*.08+11,r*.3+4.07)+.32*xw(n*.5+19,r*.66+3),a=Math.max(-1,Math.min(1,(i-.52)*5)),o=Math.min(...Sw.map(([n,r])=>Math.max(Math.abs(e-n),Math.abs(t-r))))-1.5,s=Math.min(1,Math.max(0,1-o/2.2));return a+(.08+.12*a-a)*s*s*(3-2*s)}var ww=(()=>{let{warehouse:e,niche:t}=rx,n=C5.find(e=>e.k===`boat`);return[{x:(t.x0+e.x1)/2,z:(e.z0+e.z1)/2,hx:(e.x1-t.x0)/2,hz:(e.z1-e.z0)/2,rot:0,up:.05,w:.5,bare:null,shade:.34},{x:n.p[0],z:n.p[1],hx:.85,hz:.26,rot:n.rot,up:0,w:.34,bare:.2,shade:.24},{x:(o8.x0+o8.x1)/2,z:o8.z1+.08,hx:(o8.x1-o8.x0)/2,hz:.12,rot:0,up:.05,w:.4,bare:.25,shade:.12},...Cx.map(({c:[e,t]})=>({x:e,z:t,hx:.06,hz:.06,rot:0,up:.13,w:.45,bare:.12,shade:.24}))]})(),Tw=(e,t,n)=>{let r=Math.cos(e.rot),i=Math.sin(e.rot),a=t-e.x,o=n-e.z,s=Math.abs(a*r-o*i)-e.hx,c=Math.abs(a*i+o*r)-e.hz;return Math.hypot(Math.max(s,0),Math.max(c,0))+Math.min(Math.max(s,c),0)},Ew=(e,t)=>{let n=ww[1],r=e-n.x,i=t-n.z,a=-(r*Math.cos(n.rot)-i*Math.sin(n.rot)),o=r*Math.sin(n.rot)+i*Math.cos(n.rot),s=e=>Math.min(1,Math.max(0,e));return s((a-.6)/.3)*s((2.4-a)/.8)*s(1.6-Math.abs(o)/.22)},eT=(e,t)=>ww.reduce((n,r)=>{let i=Math.max(0,Tw(r,e,t))/r.w;return Math.max(n,i<2.5?r.up*Math.exp(-i*i):0)},0);function tT(e){let t=Object.fromEntries(Object.entries(mC).filter(([,e])=>typeof e==`string`).map(([e,t])=>[e,J(t)])),n=(n,r,i,a)=>{let o=n.x0,s=n.z0,c=Math.round((n.x1-n.x0)/r),l=Math.round((n.z1-n.z0)/r),u=new vp(n.x1-n.x0,n.z1-n.z0,c,l);u.rotateX(-Math.PI/2),u.translate((n.x0+n.x1)/2,0,(n.z0+n.z1)/2);let d=u.attributes.position,f=new Float32Array(d.count*3),p=new Float32Array(d.count*2),m=new Float32Array(d.count*4),h=new G,g=new G,_=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},v=(n.x1-n.x0)/c,y=(n.z1-n.z0)/l;for(let e=0;e<d.count;e++){let n=d.getX(e),r=d.getZ(e),a=e8(n,r);i&&n>p5.x0&&n<p5.x1&&r>p5.z0&&r<p5.z1&&(a-=.3*Math.min(1,n-p5.x0,p5.x1-n,r-p5.z0,p5.z1-r)),a>-.1&&(a+=eT(n,r)),d.setY(e,a);let o=l3(n)-r,s=C3(d3,n,r)>-.4,c=s?1:Math.max(_((C3(d3,n,r)+2.4)/1.4),_((b6(n)+.3*p4(n*1.3,6.1,r*1.3)-.4)/.3)),l=s?1:c*(1-_((o-y6(n)-.35)/.9)),u=_3(n,r),v=0,y=0,b,x=!1;if(u<1.1&&a<ub-.01){let e=Math.max(0,ub-a);h.copy(t.bedShallow).lerp(t.bedMid,Math.min(1,e/.6))}else if(u<1.35&&a<ub+.2)h.copy(t.stoneDark).lerp(t.grassDark,.45+.55*_((a-ub)/.2)),y=_((a-ub-.03)/.12);else if(Math.abs(n-g3.c[0])<4&&r>g3.c[1]-2&&r<h3.c[1]&&Tb(n,r)<.48){let e=Math.min(1,Math.max(0,(Tb(n,r)-.22)/.26));h.copy(t.stoneDark).lerp(t.grassDark,.2+.15*p4(n*5,3,r*5)+.65*e*e*(3-2*e)),y=.6+.4*_(e/.5)}else if((b=mb(n,r)).d<(a<b.y?.95+.45*(1-_((Math.hypot(n-pb[0],r-pb[1])-.6)/2.4)):2.4)&&a<b.y+.12&&a>b.y-.6&&l3(n)-r>.35-.3){let e=b.y-a,i=p4(n*6,7,r*6);e>0?h.copy(t.bedShallow).lerp(t.stone,.35+.4*i).lerp(g.set(`#2f7d74`),_((e-.06)/.26)*.85).lerp(t.stoneDark,.9*_((b.d-.4)/.2)):h.copy(t.stoneDark).lerp(g.set(`#5c5146`),.5*i).lerp(t.grassDark,_(-e/.12)),v=e>0?.5*(1-_((b.d-.4)/.2)):0,y=e>0?0:_(-e/.12),x=!0}else if(a<-.02){let e=-a;e<.8?h.copy(t.stone).lerp(t.bedShallow,c).lerp(t.bedMid,(e/.8)**1.4):h.copy(t.bedMid).lerp(t.bedDeep,Math.min(1,(e-.8)/1.5)),v=.7*c*(1-Math.min(1,e/1.4));let i=x8(n,r)*_((e-.45)/.9);i>0&&h.lerp(g.copy(t.penSand).multiplyScalar(.93+.1*p4(n*1.6,2,r*1.6)),i);let o=h6(n,r);o<1.5&&h.lerp(g.set(`#0e6b60`),.8*(1-_(o-.45)))}else if(s){let i=Math.min(.55-Tw(ww[0],n,r),C3(d3,n,r)-.35)+.12*p4(n*1.9,14,r*1.9),a=Math.min(Math.max(w3(n,r),i),...ww.map(e=>(e.bare===null?9:Tw(e,n,r)-e.bare)+.1*p4(n*1.7,21,r*1.7))),o=_((a+.05)/.2);h.copy(t.sand);let s=ww.reduce((e,t)=>{let i=Tw(t,n,r);return i<.5?e*(1-t.shade*(1-_(i/.5))):e},1);m.set([a,1,s,1],e*4),v=1-o,y=o}else o<1.15+.5*p4(n*.6,4,1)?(h.copy(t.stone).lerp(t.stoneDark,.5+.5*p4(n*3,2,r*3)).lerp(t.wetSand,.45*(1-_(o/.5))).lerp(t.moss,.55*_((o-.45)/.6)),y=.4*_((o-.45)/.6)):(y=1,h.copy(t.grassDark).lerp(t.grass,Math.max(0,Math.min(1,.55+.9*p4(n*.7,5,r*.7)+.5*p4(n*2.3,9,r*2.1)))).lerp(t.jungle,Math.min(.8,Math.max(0,(o-y6(n)-.5)/3))));a>=-.02&&!s&&l>.01&&u>=1.35&&(h.lerp(t.sand,l),v+=(1-v)*l,y*=1-l);let S=s?0:w6(n)*(1-_((o-1)/1.2))*(1-_((-a-.3)/.4));if(S>.01&&h.lerp(g.set(`#7a6646`),.12*S),Math.abs(n-h3.c[0])<6&&r>g3.c[1]-4&&r<h3.c[1]+3){let e=Math.hypot(e8(n+.25,r)-e8(n-.25,r),e8(n,r+.25)-e8(n,r-.25))/.5;h.lerp(t.grassDark,.6*_((e-.35)/.5)).multiplyScalar(1-.18*_((e-.5)/.6))}if(!x&&(Math.abs(n-e6)<4.6&&o>-.6&&o<9||c6(n)>0&&o>-.6&&o<o6(n)+1.5)&&a>-.3){let e=Math.hypot(e8(n+.2,r)-e8(n-.2,r),e8(n,r+.2)-e8(n,r-.2))/.4,t=_((e-.9)/1.2)*(1-_((-a-.1)/.3)),i=t*(1-_((e-1.9)/.8))*_((p4(n*1.4,3.3,r*1.4)+.5*p4(n*3.1,6.1,r*3.1)+.15)/.5)*_((a-.15)/.35),s=t*(1-i);s>.01&&(g.set(mC.stone).lerp(J(mC.stoneDark),.5+.5*Math.sin(a*9+n*.7)).multiplyScalar(.85+.15*p4(n*2,1.7,r*2)),h.lerp(g,s),v*=1-s,y*=1-s),i>.01&&(h.lerp(g.set(mC.moss).lerp(J(mC.grassDark),.5+.5*p4(n*2.6,4.4,r*2.6)),i*.7),v*=1-i,y=Math.max(y,i));let c=_((a-1.6)/.3)*(1-_((o-2.2)/1.5))*(1-s);c>.01&&(h.lerp(g.set(mC.stone).lerp(J(mC.moss),.35+.3*p4(n*1.6,2.2,r*1.6)),.75*c),v*=1-c,y*=1-.6*c)}if(s&&h.multiplyScalar(1-.12*Ew(n,r)),s)for(let e of ww){let t=Tw(e,n,r);t<.5&&h.multiplyScalar(1-e.shade*(1-_(t/.5)))}if(f.set([h.r,h.g,h.b],e*3),p.set([v,y],e*2),!s){let t=Math.max(T6.r-Math.hypot(n-T6.c[0],r-T6.c[1]),.4-S3(ow,n,r,!1));m.set(t>-1.2?[t,1-l,1,2]:[-9,a<-.2?Cw(n,r):0,1,0],e*4)}}if(u.setAttribute(`color`,new _o(f,3)),u.setAttribute(`kind`,new _o(p,2)),u.setAttribute(`pat`,new _o(m,4)),a){let e=a,t=e=>{let t=e%(c+1),n=Math.floor(e/(c+1));return t===0||t===c||n===0||n===l},n=(t,n,r)=>{let i=(d.getX(t)-e.X0)/e.sx,a=(d.getZ(t)-e.Z0)/e.sz,o=Math.floor(i+1e-4),s=Math.floor(a+1e-4),c=Math.max(0,i-o),l=Math.max(0,a-s),u=(t,i)=>n.getComponent(t*(e.nx+1)+i,r);return(u(s,o)*(1-c)+u(s,o+1)*c)*(1-l)+(u(s+1,o)*(1-c)+u(s+1,o+1)*c)*l},r=Array.from({length:d.count},(e,t)=>t).filter(t);for(let t of r)d.setY(t,n(t,e.p,1));u.computeVertexNormals();for(let t of r)u.attributes.normal.setXYZ(t,n(t,e.n,0),n(t,e.n,1),n(t,e.n,2))}else u.computeVertexNormals();return e.add(X(u,bw(new sm({vertexColors:!0,roughness:.95,polygonOffset:!i,polygonOffsetFactor:-1,polygonOffsetUnits:-4})),0,0,0,!1)),{shade:(e,t,n)=>{let r=Math.max(0,Math.floor((e-n-o)/v)),i=Math.min(c,Math.ceil((e+n-o)/v)),a=Math.max(0,Math.floor((t-n-s)/y)),u=Math.min(l,Math.ceil((t+n-s)/y));for(let o=a;o<=u;o++)for(let a=r;a<=i;a++){let r=o*(c+1)+a,i=Math.hypot(d.getX(r)-e,d.getZ(r)-t)/n;if(i>=1||d.getY(r)<.05)continue;let s=1-.3*(1-i*i);f[r*3]*=s,f[r*3+1]*=s,f[r*3+2]*=s,m[r*4+2]*=s}},cut:e=>{let t=Math.round((e.x0-o)/v),n=Math.round((e.x1-o)/v),r=Math.round((e.z0-s)/y),i=Math.round((e.z1-s)/y),a=u.index.array,l=[];for(let e=0;e<a.length;e+=6){let o=e/6,s=o%c,u=Math.floor(o/c);if(s<t||s>=n||u<r||u>=i)for(let t=0;t<6;t++)l.push(a[e+t])}return u.setIndex(l),{x0:o+t*v,x1:o+n*v,z0:s+r*y,z1:s+i*y}},coarse:{X0:o,Z0:s,sx:v,sz:y,nx:c,p:d,n:u.attributes.normal},done:()=>{u.attributes.color.needsUpdate=!0,u.attributes.pat.needsUpdate=!0}}},r=n(p5,.36,!1),i=r.cut(Cb),a=[r,n(f5,1,!0),n(i,r.coarse.sx/4,!1,r.coarse)],o=X(new vp(400,400).rotateX(-Math.PI/2),new sm({color:t.bedDeep,roughness:.95}),0,E3-.04,0,!1);return e.add(o),{bed:o,shadeUnder:(e,t,n)=>a.forEach(r=>r.shade(e,t,n)),done:()=>a.forEach(e=>e.done())}}function nT(e,t,n=!1,r=!1){let i={t:{value:0}};return{m:new am({uniforms:{t:i.t,c:{value:J(t)},tint:vC,L:{value:1e6},F:{value:.001}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;${r?`attribute vec2 st;varying vec2 vS;`:``}void main(){vUv=uv;${r?`vS=st;`:``}gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t,L,F;uniform vec3 c,tint;varying vec2 vUv;${r?`varying vec2 vS;`:``}
${b4}
void main(){
 
 float s=vn(vec2(vUv.x*7.,vUv.y*1.6-t*${e.toFixed(2)}))*.65+vn(vec2(vUv.x*15.+3.,vUv.y*3.-t*${(e*1.4).toFixed(2)}))*.35;
 float streak=smoothstep(.5,.9,s);vec3 col=mix(c*(.85+.3*s),vec3(1.),streak*.6);
 float edge=smoothstep(0.,.18,vUv.x)*(1.-smoothstep(.82,1.,vUv.x))*smoothstep(0.,F,vUv.y); 
${n?` 
 float mid=sin(3.1416*vUv.x);
 vec2 ce=vec2(vUv.x*14.,(vUv.y-t*${e.toFixed(2)}*1.2)*5.),fc=fract(ce)-.5;
 float sk=step(.93,hs(floor(ce)))*(1.-smoothstep(.05,.3,length(fc*vec2(1.,1.8))));
 col=mix(col,vec3(1.),sk*.9);
 float lipF=smoothstep(L-2.6,L-1.,vUv.y); 
 col=mix(col,c*(.8+.3*s),lipF*(1.-streak)*.6);
 gl_FragColor=vec4(col*tint,(.28+.3*mid+.5*streak+sk*.6+lipF*.5)*edge);${r?`
 float fo=smoothstep(.62-.5*vS.x,.95-.5*vS.x,s*.75+.35*vn(vec2(vUv.x*9.,vUv.y*7.-t*1.1)))*smoothstep(.05,.4,vS.x); 
 gl_FragColor=vec4(mix(mix(c*(.88+.22*s),vec3(1.),sk*.5),vec3(.97,1.,1.),fo*.9)*tint,(.42+.2*mid+.45*fo)*edge*vS.y);`:``}`:` gl_FragColor=vec4(col*tint,(.86+.12*streak)*edge);`}
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}),u:i}}function rT(e,t,n){let r=[],i=[],a=[],o=0;e.forEach((s,c)=>{c&&(o+=Math.hypot(s[0]-e[c-1][0],s[1]-e[c-1][1],s[2]-e[c-1][2]));let l=n(c).multiplyScalar((typeof t==`number`?t:t(c))/2);if(r.push(s[0]-l.x,s[1]-l.y,s[2]-l.z,s[0]+l.x,s[1]+l.y,s[2]+l.z),i.push(0,o,1,o),c){let e=(c-1)*2;a.push(e,e+2,e+1,e+1,e+2,e+3)}});let s=new is;return s.setAttribute(`position`,new K(r,3)),s.setAttribute(`uv`,new K(i,2)),s.setIndex(a),s}function iT(t,n){let{S:r,hemi:i,sun:a,sunOff:o,R:s,anim:l,env:u,host:d}=t,{poolG:f,nightOnly:p,unlitList:m,winM:h,lampM:g,poolM:_,storeLight:v,STORE_DAY:y,STORE_NIGHT:b,lampGlows:x,winGlows:S,cx:C,cz:w,cy:T,gy:E,store:D,water:O,mushM:k,grottoGlow:A,eyeM:j,aimSun:M,setFogNear:N}=n,ee=new lc({map:yC(`rgba(150,225,232,1)`),transparent:!0,opacity:0,blending:2,depthWrite:!1}),P=Array.from({length:c.maxPens},()=>new ta);r.add(...P);let te=e=>P.forEach((t,n)=>t.visible=n<e);te(c.startPens);for(let[e,t]of P.entries()){let[n,r]=_8(e+1),i=X(f,ee,n,-.06,r,!1);i.scale.setScalar(3.75),i.renderOrder=3,t.add(i),p.push(i)}let ne=new Float32Array(192),F=new Float32Array(192),re=new Float32Array(192);for(let e=0;e<64;e++){let t,n,r;if(e<10){let e=$()*6.28,i=1.2+$()*1.8;t=C+Math.cos(e)*i,n=w+Math.sin(e)*i,r=T+.5+$()*1.2}else if(e<46)t=-16+$()*30,n=l3(t)-.8-$()*7,r=sb(t,n)+.4+$()*1.8;else if(e<54){let e=$()*6.28;t=h3.c[0]+Math.cos(e)*h3.rx*(.6+$()*.7),n=h3.c[1]+Math.sin(e)*h3.rz*(.6+$()*.7),r=ub+.3+$()*.9}else t=-12+$()*6,n=10+$()*3,r=Math.max(0,E(t,n))+.4+$()*.8;ne.set([t,r,n],e*3)}let I=new is;I.setAttribute(`position`,new _o(F,3)),I.setAttribute(`color`,new _o(re,3));let L=new yu(I,new mu({size:.3,map:yC(`rgba(255,255,255,1)`),vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1}));L.frustumCulled=!1,r.add(L),p.push(L);let R=document.createElement(`canvas`);R.width=32,R.height=128;let ie=R.getContext(`2d`),ae=ie.createLinearGradient(0,0,0,128);ae.addColorStop(0,`rgba(255,255,255,0)`),ae.addColorStop(.25,`rgba(255,255,255,1)`),ae.addColorStop(1,`rgba(255,255,255,0)`),ie.fillStyle=ae,ie.fillRect(0,0,32,128),ie.globalCompositeOperation=`destination-in`;let oe=ie.createLinearGradient(0,0,32,0);oe.addColorStop(0,`rgba(0,0,0,0)`),oe.addColorStop(.5,`rgba(0,0,0,1)`),oe.addColorStop(1,`rgba(0,0,0,0)`),ie.fillStyle=oe,ie.fillRect(0,0,32,128);let se=new Su(R);se.colorSpace=Ct;let ce=[[-10.8,2],[-3.4,2.3],[-.4,1.4],[2.6,2],[6.6,2.2],[C+1.4,1.7]].map(([e,t],n)=>{let i=n===5?w-.6:l3(e)-2.2-$()*1.4,a=new nc(new hs({map:se,transparent:!0,blending:2,depthWrite:!1,fog:!1}));return a.position.set(e,sb(e,i)+2.5,i),a.scale.set(t,5.4,1),a.renderOrder=7,r.add(a),a}),le=[-14,-9.5,-5,-.5,4,8.5,13].map((e,t)=>{let n=xC(`rgba(255,255,255,0.85)`),i=l3(e)-5-t%3*1.6;return n.position.set(e,sb(e,i)+1.6+t%2*.5,i),n.scale.set(6,2.2,1),n.renderOrder=7,n.material.fog=!1,r.add(n),n}),ue=r.fog,z=e3(12),de=e=>{z=u.L=e3(e),u.nightK=z.night,i.color.copy(z.sky),i.groundColor.copy(z.ground),i.intensity=z.hemiI,a.color.copy(z.sun),a.intensity=z.sunI,o.copy(z.sunDir).multiplyScalar(31),M(),ue.color.copy(z.fog),N(66-18*z.haze),s.toneMappingExposure=z.exposure,s.setClearColor(z.deep);let t=O.uniforms;t.cShallow.value.copy(z.shallow),t.cMid.value.copy(z.mid),t.cDeep.value.copy(z.deep),t.cSpark.value.copy(z.spark),t.sun.value.copy(z.sunDir),t.tint.value.copy(z.unlit),t.cSky.value.copy(z.sky),g4.shallow.value.copy(z.shallow),g4.mid.value.copy(z.mid),g4.spark.value.copy(z.spark),g4.sun.value.copy(z.sunDir),g4.night.value=z.night,g4.day.value=rr.smoothstep(z.unlit.r,.5,.85),yw.k.value=1-.8*z.night,vC.value.copy(z.unlit);for(let[e,t]of m)e.color.copy(t).multiply(z.unlit);h.emissiveIntensity=z.night*.9,k.emissiveIntensity=.05+z.night*1.5,A.material.opacity=z.night*.35,g.emissiveIntensity=z.night*1.3,g.color.copy(J(`#cfc8b8`)).lerp(J(`#f6e3b0`),z.night),ee.opacity=z.night*.42,j.emissiveIntensity=z.night*1.3,_.opacity=z.night*.45;for(let e of p)e.visible=z.night>.02;z.night<=.02&&(v.intensity=D?y:0);let n=Math.max(-.55,Math.min(.55,-z.sunDir.x*.9));for(let e of ce)e.visible=z.rays>.02,e.material.rotation=n,e.material.color.copy(z.sun);for(let e of le)e.visible=z.haze>.02,e.material.color.copy(z.fog).lerp(J(`#ffffff`),.15);d.style.setProperty(`--vig`,z.vig)},fe=e(`time`),pe=fe===`cycle`,me=fe&&!pe&&Number.isFinite(Number(fe))?Number(fe):null,he=me??t3(),ge=-99;return de(he),l.push((e,t)=>{let n=pe?e*.4%24:me??t3();if(he=pe?n:function(e,t,n,r){let i=C4(t-e+12)-12,a=r*n;return C4(Math.abs(i)<=a?t:e+Math.sign(i)*a)}(he,n,t,8),Math.abs(he-ge)>.004&&(de(he),ge=he),z.rays>.02&&ce.forEach((t,n)=>t.material.opacity=z.rays*.4*(.7+.3*Math.sin(e*.35+n*1.7))),z.haze>.02&&le.forEach((t,n)=>{t.material.opacity=z.haze*.22,t.position.x+=Math.sin(e*.07+n)*.002}),z.night>.02){let t=.92+Math.sin(e*7.1)*.04+Math.sin(e*3.3)*.04;x.forEach((n,r)=>n.material.opacity=z.night*.8*(t+.03*Math.sin(e*5+r))),S.forEach(e=>e.material.opacity=z.night*.55),v.intensity=y+z.night*b*t;for(let t=0;t<64;t++){let n=t*2.39,r=t*3;F[r]=ne[r]+Math.sin(e*.7+n)*.35,F[r+1]=ne[r+1]+Math.sin(e*1.3+n*2)*.2,F[r+2]=ne[r+2]+Math.cos(e*.6+n)*.35;let i=z.night*(.15+.85*Math.max(0,Math.sin(e*1.9+n*3))**3);re[r]=.85*i,re[r+1]=+i,re[r+2]=.45*i}I.attributes.position.needsUpdate=!0,I.attributes.color.needsUpdate=!0}}),{setFixedH:e=>{me=e},glowPens:te}}async function aT(e){let{anim:t,S:n,foam:r}=e,i=p3.map(([e,t],n)=>[e,fb[n],t]),a=nT(.35,`#5fd0d6`,!0);t.push(e=>a.u.t.value=e);let o=e=>{let[t,,n]=i[e],r=1-Math.min(1,Math.max(0,(Math.hypot(t-pb[0],n-pb[1])-.6)/2.4));return(1.15+.12*Math.sin(e*1.3))*(1+.75*r*r*(3-2*r))},s=new xc(rT(i,o,e=>{let t=i[Math.max(0,e-4)],n=i[Math.min(i.length-1,e+4)];return new W(n[2]-t[2],0,-(n[0]-t[0])).normalize()}),a.m);s.renderOrder=3,n.add(s),a.m.uniforms.L.value=i.reduce((e,t,n)=>n?e+Math.hypot(t[0]-i[n-1][0],t[1]-i[n-1][1],t[2]-i[n-1][2]):0,0);let c={u:{t:{value:0}}};t.push(e=>c.u.t.value=e);let l=(e,t,n,r)=>new am({uniforms:{t:c.u.t,c:{value:J(n)},tint:vC},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float t;uniform vec3 c,tint;varying vec2 vUv;
${b4}
void main(){
 
 float q=vUv.y/${e.toFixed(3)};
 float sp_=${t.toFixed(2)};
 float s=vn(vec2(vUv.x*7.,vUv.y*.9-t*sp_))*.5+vn(vec2(vUv.x*19.+3.,vUv.y*2.2-t*sp_*1.4))*.32+vn(vec2(vUv.x*45.+7.,vUv.y*4.5-t*sp_*1.9))*.18;
 float streak=smoothstep(.5,.8,s);
 float aer=smoothstep(.04,.85,q);
 float round_=sin(3.1416*vUv.x);
 vec3 col=c*(.6+.45*round_)*(.92+.2*s);
 col=mix(col,vec3(.94,.99,1.),clamp(streak*(${(.3+.3*r).toFixed(2)}+.45*aer)+aer*.18,0.,1.));
 float lip=(1.-smoothstep(.0,.09,q));
 float glint=lip*(.55+.45*sin(vUv.x*34.+t*4.)*sin(vUv.x*13.-t*2.3));
 col+=vec3(.55,.62,.6)*glint;
 vec2 ce=vec2(vUv.x*40.,(vUv.y-t*sp_*1.25)*12.), fc=fract(ce)-.5;
 float sk=step(.978,hs(floor(ce)))*(1.-smoothstep(.05,.32,length(fc*vec2(1.,1.6))))*smoothstep(.1,.4,q);
 col=mix(col,vec3(1.),sk);
 float foam=smoothstep(.74,1.,q);
 col=mix(col,vec3(1.),foam*(.55+.45*s));
 float ex=vUv.x+(vn(vec2(vUv.y*2.6-t*sp_*.8,${r?`1.7`:`5.3`}))-.5)*.16;
 float edge=smoothstep(0.,.17,ex)*(1.-smoothstep(.83,1.,ex));
 float a=${r?`(.1+.75*streak*(.45+.55*aer)+.6*foam+.55*glint+sk)`:`(.26+.42*aer+.22*s)`}*edge;
 gl_FragColor=vec4(col*tint,clamp(a,0.,1.));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}),u=(e,t,r)=>{let i=[[e.x,e.topY,e.lipZ-.12]],a=e.topY-e.botY+.02;for(let t=0;t<=16;t++){let n=t/16;i.push([e.x+.03*Math.sin(t*1.7),e.topY+.02-a*n*n,e.lipZ+(e.hitZ-e.lipZ)*Math.sqrt(n)])}let o=i.length-1,s=0;for(let e=1;e<=o;e++)s+=Math.hypot(i[e][1]-i[e-1][1],i[e][2]-i[e-1][2]);let c=(e,t,n)=>{let r=[],a=[],s=[],c=0;i.forEach((l,u)=>{u&&(c+=Math.hypot(l[1]-i[u-1][1],l[2]-i[u-1][2]));let d=e*(.95+.3*(u/o)**2)*(1+.05*Math.sin(u*2.3));for(let e=0;e<=10;e++){let i=e/10,o=2*i-1;r.push(l[0]+o*d/2,l[1],l[2]+n+t*d*(1-o*o)*Math.min(1,u/3+.35)),a.push(i,c)}if(u)for(let e=0;e<10;e++){let t=(u-1)*11+e,n=u*11+e;s.push(t,n,t+1,t+1,n,n+1)}});let l=new is;return l.setAttribute(`position`,new K(r,3)),l.setAttribute(`uv`,new K(a,2)),l.setIndex(s),l},u=new xc(c(t*1.06,.12,-.04),l(s,r*.65,`#1fa9bb`,0));u.renderOrder=3,n.add(u);let d=new xc(c(t,.16,.02),l(s,r,`#6fdde4`,1));d.renderOrder=4,n.add(d)},d=r7(),[,f,p]=d.lip,m=d.streams.map(([e,t])=>{let n={x:e,topY:f,botY:f6.y,lipZ:p,hitZ:p+.65};return u(n,t,2.2),n}),h=(e,t,r,i,a,o)=>{let s=.24,c=[],u=[],d=[],f=t-r+.03,p=e=>e<0?[-.08,-.012]:[s+i*Math.sqrt(e),.012+f*e*e],m=0;for(let e=0;e<=10;e++){let t=p((e-1)/10),n=p(e/10);m+=Math.hypot(n[0]-t[0],n[1]-t[1])}e.forEach(([n,r,i,a],l)=>{let[f,m]=o??[i,a],h=0;for(let o=-1;o<=10;o++){let[g,_]=p(o/10);if(o>-1){let e=p((o-1)/10);h+=Math.hypot(g-e[0],_-e[1])}let[v,y]=o<=0?[i,a]:[f,m],b=n+i*(o<=0?0:s),x=r+a*(o<=0?0:s),S=o<=0?g:g-s;if(c.push(b+v*S,t+.015-_,x+y*S),u.push(l/(e.length-1),h),l&&o>-1){let e=(l-1)*12+o,t=l*12+o;d.push(e,t,e+1,e+1,t,t+1)}}});let h=new is;h.setAttribute(`position`,new K(c,3)),h.setAttribute(`uv`,new K(u,2)),h.setIndex(d);let g=new xc(h,l(m,a*.65,`#2fb4c0`,0));g.renderOrder=3,n.add(g);let _=new xc(h,l(m,a,`#8fe6ea`,1));_.renderOrder=4,n.add(_)},g=d.rims[0].spills.filter(([e,t])=>e>=0&&t>e).map(([e,t])=>d.rims[0].cols.slice(e,t+1));g.forEach((e,t)=>{t||h(e,f6.y,0,.5,1.9)});let _=Y(mC.stone),v=Y(`#4d463e`),y=new sm({color:J(`#2f3b3a`),emissive:J(`#5ff0e0`),emissiveIntensity:0,roughness:.4}),b=new ta,x=e8(yx[0],yx[1])-.06;b.position.set(yx[0],x,yx[1]),b.rotation.y=.3;let S=await tC(`idol-a`).catch(()=>null);S?b.add(iC(S,0,0,0)):b.add(X(new Eu(.8,2.2,.6),Y(`#a9a293`,{flatShading:!0}),0,1.1,0));for(let e of[-1,1]){let t=X(new xp(.06,10,8),y,e*.18,1.9,.3,!1);t.scale.set(1,.8,.5),b.add(t)}b.scale.setScalar(.95),n.add(b),wC.add(y.uuid);let C=(e,t,n)=>e?[0,1]:[t,n];g.forEach((e,t)=>e.forEach(([e,n,i,a],o)=>{if(o%3||t)return;let[s,c]=C(t,i,a),l=.68+.3*$(),u=(t?.12:.2)*(.6+.6*$());r.push({x:e+s*l+($()-.5)*.3,z:n+c*l+($()-.5)*.25,r:u})}));let w=[...g.slice(0,1).map((e,t)=>{let n=e[e.length>>1],[r,i]=C(t,n[2],n[3]);return{x:n[0]+n[2]*.24+r*.45,y:0,z:n[1]+n[3]*.24+i*.45,k:t?.55:1}}),...m.map((e,t)=>({x:e.x,y:f6.y,z:e.hitZ,k:t?.45:.8}))],T=w.flatMap((e,t)=>[0,1,2].map(r=>{let i=xC(`rgba(255,255,255,0.9)`);return i.userData.ph=r/3+t*.17,i.userData.sp=e,i.renderOrder=5,n.add(i),i})),E=(()=>{let e=new tf;for(let t=0;t<=11;t++){let n=t/11*Math.PI*2,r=.7+.3*Math.sin(t*2.7)*Math.cos(t*1.3);t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(r,0)}return new yp(e)})(),D=w.flatMap(e=>[0,1,2,3].map(t=>{let r=X(E,new lc({color:J(`#ffffff`),transparent:!0,depthWrite:!1}),e.x,e.y+.035,e.z+.2*e.k,!1);return r.rotation.set(-Math.PI/2,0,t*1.7),r.renderOrder=4,r.userData.ph=t/4,r.userData.k=e.k,r.userData.o=[($()-.5)*.8*e.k,($()-.2)*.5*e.k],n.add(r),r}));{let e=[],t=[];w.forEach(n=>{for(let r=0;r<42;r++)e.push(n.x,n.y,n.z),t.push($(),$(),$(),n.k)});let r=new is;r.setAttribute(`position`,new K(e,3)),r.setAttribute(`sd`,new K(t,4));let i={value:800},a=new yu(r,new am({uniforms:{t:c.u.t,px:i,tint:vC},transparent:!0,depthWrite:!1,vertexShader:`uniform float t,px;attribute vec4 sd;varying float vA;
void main(){
 float k=fract(t*(.75+.5*sd.x)+sd.y*7.);
 float an=sd.z*6.2832, r=(.25+.55*sd.x)*sd.w;
 vec3 p=position+vec3(cos(an)*r*k*1.1, (.9+.9*sd.y)*sd.w*k-1.9*sd.w*k*k+.03, sin(an)*r*k*.8+.12);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=px*projectionMatrix[1][1]*(.055+.045*sd.z)/-mv.z;
 vA=sin(k*3.1416)*.85;
}`,fragmentShader:`uniform vec3 tint;varying float vA;
void main(){vec2 d=gl_PointCoord-.5;float m=(1.-smoothstep(.2,.5,length(d)));gl_FragColor=vec4(tint*1.05,m*vA);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}));a.frustumCulled=!1,a.renderOrder=6;let o=new U;a.onBeforeRender=e=>{i.value=e.getDrawingBufferSize(o).y*.5},n.add(a)}return t.push(e=>{T.forEach((t,n)=>{let r=t.userData.sp,i=(e*.32+t.userData.ph)%1;t.position.set(r.x+Math.sin(n*2.1)*.6*r.k,r.y+.15+i*1.1,r.z+.1),t.scale.setScalar((.7+i*1.4)*r.k),t.material.opacity=.38*Math.sin(i*Math.PI)}),D.forEach(t=>{let n=(e*.35+t.userData.ph)%1,r=t.userData.k,[i,a]=t.userData.o;t.scale.set((.25+n*.5)*r,(.2+n*.4)*r,1),t.position.x=(t.userData.x0??=t.position.x)+i*(.3+n),t.position.z=(t.userData.z0??=t.position.z)+a*(.3+n),t.rotation.z+=.002,t.material.opacity=.42*(1-n)*Math.min(1,n*5)})}),{riverPts:i,riverW:o,darkM:v,stoneM:_,mist:T,rings:D,eyeM:y}}var oT=[[1,1,1],[1.02,.99,.95],[.98,.98,.97],[.96,.94,.91],[1,.97,.94],[.98,.95,.91],[1.03,1.02,1]],sT=.75,cT=new G(1.02,.93,.82),lT=[1.14,.9+.13*1.35-.006,1.04];async function uT(e,t){let{S:n,posOf:r,foam:i}=e,{J:a,darkM:o,stoneM:s}=t,c=Y(mC.wood),l=Y(mC.woodDark),u=Y(`#4a3524`),d=[],f={l:[],c:[]},p=(e,t,r=.14,i)=>{let o=e.x1-e.x0,s=e.z1-e.z0;if(a){n.add(X(new Eu(o-.14,r*.7,s-.14),u,(e.x0+e.x1)/2,t-.05-r*.35,(e.z0+e.z1)/2));let a=i??o>s,c=a?o:s,l=a?s:o;for(let n=.01;n<c-.1;){let r=Math.min(.17+$()*.1,c-n),i=n+r/2,o=l+.015+$()*.065,s=($()-.5)*.045,u=a?e.x0+i:(e.x0+e.x1)/2+s,d=a?(e.z0+e.z1)/2+s:e.z0+i;f.l.push(Q(u,t-.025+($()-.5)*.008,d,o,1,r/.22,a?Math.PI/2:0,($()-.5)*.02,($()-.5)*.004)),f.c.push(new G(1,1,1).multiplyScalar($()<.12?.86:.91+$()*.09)),n+=r+.018}}a||n.add(X(new Eu(o,r,s),c,(e.x0+e.x1)/2,t-r/2,(e.z0+e.z1)/2));let l=i??o>s,p=Math.floor((l?o:s)/.45),m=[];for(let n=1;n<p;n++){let r=n/p;m.push(l?Q(e.x0+r*o,t+.002,(e.z0+e.z1)/2,.025,1,s):Q((e.x0+e.x1)/2,t+.002,e.z0+r*s,o,1,.025))}if(!a){let e=Z(new vp(1,1).rotateX(-Math.PI/2),Y(mC.woodDark),m);e.castShadow=!1,n.add(e)}let h=2.1;for(let n=0;n<=(l?o:s)+.01;n+=Math.min(h,(l?o:s)/Math.max(1,Math.round((l?o:s)/h))))for(let i of[0,1]){let o=a?.26:.1,s=l?e.x0+n:i?e.x1-o:e.x0+o,c=l?i?e.z1-o:e.z0+o:e.z0+n,u=sb(s,c);if(u>t-.2)continue;let f=a?t-r-.02:t,p=a?.85+$()*.35:1;d.push(Q(s,(f+u)/2,c,p,f-u,p))}},m=(e,t,r=n)=>{let i=[];if(!a)return i;let o=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},s=[a.plank,a[`plank-b`],a[`plank-c`],a[`plank-d`],a[`deck-a`],a[`deck-b`],a[`deck-c`],a[`deck-d`]],c=s.map(()=>({l:[],c:[]})),l=new ei().makeRotationY(Math.PI),u=0;return e.forEach((e,n)=>{u=(u+1+Math.floor(o(n,1)*3))%4;let r=new W().setFromMatrixColumn(e,0).length()>2.2,i=c[u+(r?4:0)],[a,s,d]=oT[Math.floor(o(n,2)*oT.length)];i.l.push(o(n,3)<.5?e.clone().multiply(l):e);let f=t[n].clone().multiply(new G(a,s,d)).multiplyScalar(sT);i.c.push(u===1?f.multiply(cT):f)}),s.forEach((e,t)=>{c[t].l.length&&i.push(Z(e.geometry,e.material,c[t].l,c[t].c))}),i.length&&r.add(...i),i};p(n8,p8,.2),p(i8,m8),p(a8,m8);let h=await tC(`chill-deck`).catch(()=>null);h&&h.material.color.setScalar(sT);let g={l:f.l.length,c:f.c.length,p:d.length};p(c8,m8,.14,!0),h&&(f.l.length=g.l,f.c.length=g.c,d.length=g.p),a&&h&&(f.l.push(Q(i8.x1,m8-.036,(i8.z0+i8.z1)/2,i8.z1-i8.z0,1,.9,Math.PI/2)),f.c.push(new G(.85,.85,.85))),l8.forEach(([e,t],n)=>{let r=m8-.16,i=sb(e,t),a=.95+n%3*.08;d.push(Q(e,(r+i)/2,t,a,r-i,a))}),m(f.l,f.c);let _=a?Y(`#b39874`):c,v=[],y=.64,b=[],x=(e,t)=>{let n=new Cd(e,e.clone().lerp(t,.5).add(new W(0,-.28,0)),t),r=Math.max(2,Math.round(e.distanceTo(t)/.4));v.push(new Cp(n,10,.018,6,!1));for(let e=1;e<r;e++){let t=n.getPoint(e/r);b.push(t.setY(t.y-.055))}},S=(e,t,n)=>{let r=new W(e.x+t*.075,e.y,e.z+n*.075),i=r.clone().add(new W(t*.035,-.14,n*.035));v.push(new xp(.03,8,6).translate(r.x,r.y,r.z),new Cp(new Cd(r,r.clone().add(new W(t*.045,-.04,n*.045)),i),4,.016,6,!1))},C={y:0},w={l:[],c:[]},T=[],E=(e,t,r,i,o,s,c=!1)=>{let[u,d,f,p]=r<o?[t,r,i,o]:[i,o,t,r],m=f-u,h=p-d,g=Math.sign(m)||1,v=Math.max(3,Math.round(h/.15),Math.round(Math.hypot(m,h)/.3)),b=m/v,E=h/v,D=Math.hypot(m,h),O=Math.atan2(h,Math.abs(m)),k=new ta;for(let t of[-1,1]){let n=X(new Eu(.07,.2,D-.16),l,e+t*(s/2-.02),(d+p)/2-.14,(u+f)/2);n.rotation.x=-g*O,k.add(n)}for(let t=0;t<v;t++){let n=d+(t+1)*E-.025,r=u+(t+.5)*b,i=Math.abs(b)+.03;if(a)for(let t of[-1,1])w.l.push(Q(e+($()-.5)*.02,n,r+t*i/4,s+.04,1,(i/2-.01)/.22,0,0,($()-.5)*.02)),w.c.push(new G(1,1,1).multiplyScalar(.82+$()*.2));else k.add(X(new Eu(s+.04,.05,i),_,e,n,r))}let A=D>2.2?[0,.5,1]:[0,1];for(let t of[-1,1]){let n=e+t*(s/2+(c?-.08:.02)),r=A.map(e=>new W(n,d+h*e,u+m*e));if(r.forEach(e=>{let n=Q(e.x,e.y-(e===r[0]?0:.02),e.z,1,1,1,$()*6.28);!c&&!(t>0&&e===r[0])&&T.push(n)}),!(c&&t>0)){!c&&t>0&&(r[0].z=y5.top[0][1]),c&&r[r.length-1].set(a8.x0+.07,m8,a8.z1-.1);for(let e=0;e+1<r.length;e++)x(r[e].clone().setY(r[e].y+y),r[e+1].clone().setY(r[e+1].y+y));if(!c){let e=r[r.length-1];C.y=e.y-.02,S(e.clone().setY(e.y+y-.02),0,g),t<0&&S(r[0].clone().setY(r[0].y+y),0,-g)}}}n.add(k),CC(k)};E((o8.x0+o8.x1)/2,o8.z0,m8,o8.z1,sb((o8.x0+o8.x1)/2,o8.z1)+.02,o8.x1-o8.x0+.02,!0);let D=Math.max(...[-.5,0,.5].flatMap(e=>[0,.35].map(t=>sb(f8.x+e*f8.w,f8.z1+t))))+.04,O=f8.z0-f8.z1;E(f8.x,f8.z0,m8,f8.z1,D,f8.w),a&&(m(w.l,w.c),n.add(Z(a[`rail-post`].geometry,a[`rail-post`].material,T)));let k=d.length;for(let e=f8.z0-.5;e>f8.z1+.4;e-=1.1)for(let t of[-1,1]){let n=f8.x+t*(f8.w-.12)/2,r=m8+(D-m8)*((f8.z0-e)/O)-.1,i=e8(n,e);r-i>.15&&d.push(Q(n,(r+i)/2,e,.8,r-i,.8))}let A=Y(mC.woodDark);A.onBeforeCompile=e=>{y4(e,1,.35),e.uniforms.uT=hC};let j=await aC(`pile-a`).catch(()=>null);j&&nC(j.material);let M=j?d.slice(k):d;j&&n.add(Z(j.geometry,j.material,d.slice(0,k).map((e,t)=>{let n=e.elements,r=n[5],i=n[0]*.76;return Q(n[12],n[13]+r/2,n[14],i,1,i,t*2.4)}))),n.add(Z(new td(.1,.11,1,8),a?A:l,M));for(let e of d){let t=r(e);i.push({x:t.x,z:t.z,r:.08})}if(a){let e=[],t=(t,n,r,i,a)=>{let o=Array.from({length:a+1},(e,o)=>new W(t+(r-t)*o/a,m8+y,n+(i-n)*o/a));return o.forEach((t,n)=>{b5.some(([e,n])=>Math.hypot(t.x-e,t.z-n)<.1)||e.push(Q(t.x,m8,t.z,1,1,1,n*2.4,Math.sin(n*1.9)*.03,Math.cos(n*2.7)*.03)),n<a&&x(t,o[n+1])}),o[a]},{top:r,stem:i}=y5,o=[n8.x0+.07,n8.z1-.05];S(t(...r[0],...r[2],6),1,0),t(...i[0],...i[2],4),t(...i[2],i[0][0],a8.z1-.1,2),S(t(...o,o[0],r8.z1+.35,2),0,-1),t(...o,...i[0],2);for(let e=0;e<8;e++)$();n.add(Z(a[`rail-post`].geometry,a[`rail-post`].material,e)),n.add(X(f7(v),Y(`#d9c391`),0,0,0))}let N=new sm({color:J(`#f6e3b0`),roughness:.5,emissive:J(`#ff962e`),emissiveIntensity:.1}),ee=new vp(1,1).rotateX(-Math.PI/2),P=new lc({map:yC(`rgba(255,200,130,1)`),color:J(`#ffb866`),transparent:!0,opacity:0,blending:2,depthWrite:!1}),te=(r8.x0+r8.x1)/2,ne=(r8.z0+r8.z1)/2,F=r8.x1-r8.x0,re=r8.z1-r8.z0,I=1.75,L=await tC(`hut-pirate`).catch(()=>null),R=new td(1,1,re+.5,3,1);if(R.rotateX(-Math.PI/2),L){n.add(iC(L,te,p8,ne));let e=X(f7([[-1.6,.8,.45,.4],[0,.8,.45,.4],[1.6,.8,.45,.4],[-.9,.64,1.7,.4],[-1.18,.8,.66,.5],[1.14,1.06,1.15,.7],[.7,-1.45,2.1,.55],[-1.32,1.57,.8,.75],[-1.33,2.42,.65,.65]].map(([e,t,n,r])=>new vp(n,r).rotateX(-Math.PI/2).translate(e,0,t))),new lc({map:yC(`rgba(58,38,24,1)`),transparent:!0,opacity:.38,depthWrite:!1}),te,p8+.014,ne,!1);e.receiveShadow=!1,e.renderOrder=5,n.add(e)}let ie=await tC(`ball-a`).catch(()=>null);if(ie){let e=iC(ie,te+lT[0],p8+lT[1],ne+lT[2],{scale:1.35});e.rotation.set(0,-1.45,.3,`YXZ`),n.add(e)}if(!L){n.add(X(new Eu(F,I,re),Y(mC.wall),te,p8+I/2,ne));let e=X(R,Y(mC.roof,{flatShading:!0}),te,p8+I+.36,ne);e.scale.set((F/2+.35)/.866,.72,1),n.add(e),n.add(X(new Eu(.55,1.05,.05),o,te+.4,p8+.53,r8.z1+.02,!1));let t=X(new Eu(.3,.8,.3),s,te-F/2+.5,p8+I+.75,ne-.3);n.add(t)}return{woodM:c,pileM:A,woodDarkM:l,chillDeck:h,roofG:R,hd:re,hut:L,ball:ie,hx:te,hz:ne,bulbs:b,bridgeTop:C,lampM:N,poolG:ee,poolM:P,layPlanks:m,pileA:j,underM:u}}async function dT(e){let{S:t,anim:n}=e,r=Y(`#ffffff`,{roughness:.7}),i=Y(`#c9d2d8`,{roughness:.7}),a=Y(`#3c4146`),o=Y(`#f2b43a`),[s,c]=await Promise.all([tC(`gull-body`).catch(()=>null),tC(`gull-wing`).catch(()=>null)]),l=1.15,u=()=>{let e=new ta,n=new ta;if(e.add(n),s&&c){n.add(iC(s,0,0,0)),n.scale.setScalar(l);let r=[-1,1].map(t=>{let n=new ta;n.position.set(.035*l,.045*l,t*.045*l);let r=iC(c,0,0,0);return r.scale.set(l,l,t*l),n.add(r),e.add(n),{w:n,sd:t}});return t.add(e),{g:e,wings:r}}let u=X(new xp(1,10,8),r,0,0,0);u.scale.set(.2,.08,.085),n.add(u),n.add(X(new xp(.06,8,6),r,.17,.05,0)),n.add(X(new nd(.018,.08,5).rotateZ(-Math.PI/2),o,.25,.04,0,!1)),n.add(X(new Eu(.1,.015,.08),i,-.22,.01,0)),CC(n);let d=[-1,1].map(t=>{let n=new ta;return n.position.set(.02,.03,t*.06),n.add(X(new Eu(.15,.012,.34),i,0,0,t*.17)),n.add(X(new Eu(.1,.013,.1),a,-.02,0,t*.31,!1)),CC(n),e.add(n),{w:n,sd:t}});return t.add(e),{g:e,wings:d}},d=T5.map((e,t)=>({...e,ph:t*2.1,...u()}));for(let e of d)e.g.traverse(e=>e.castShadow=!1);let f=[{p:new W(ux[0].c[0]+.2,.72,ux[0].c[1]),rot:-2.4}].map(e=>{let t=u();return t.g.position.copy(e.p),t.g.rotation.y=e.rot,t.wings.forEach(({w:e,sd:t})=>c?(e.rotation.set(0,-t*1.54,0),e.scale.set(.7,.9,.85),e.position.y=.04*l):(e.rotation.x=t*1.35,e.position.y=.02)),{...t,rot:e.rot}}),p=(e,t,n)=>{let r=t*e.speed+e.ph+.45*Math.sin(t*.29+e.ph),i=e.r*(1+.32*Math.sin(t*.37+e.ph)+.14*Math.sin(t*.91+1+e.ph)),a=e.c[0]+.9*Math.sin(t*.13+e.ph),o=e.c[1]+.7*Math.cos(t*.17+e.ph);return n.set(a+Math.cos(r)*i,e.y+.7*Math.sin(t*.23+e.ph)+.25*Math.sin(t*.71+e.ph),o+Math.sin(r)*i)},m=new W,h=new W,g=new W,_=f.map((e,t)=>({yaw:e.rot,aim:e.rot,next:1+t,seed:t*7.3+1}));return n.push((e,t)=>{for(let t of d){p(t,e-.25,m),p(t,e,h),p(t,e+.25,g),t.g.position.copy(h);let n=Math.atan2(g.x-h.x,g.z-h.z)-Math.PI/2,r=Math.atan2(g.x-h.x,g.z-h.z)-Math.atan2(h.x-m.x,h.z-m.z),i=Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(r),Math.cos(r))*2.2)),a=(g.y-m.y)/.5;t.g.rotation.set(i,n,Math.max(-.25,Math.min(.25,a*.35)),`YXZ`);let o=Math.min(1,Math.max(0,a*2.5+.15)),s=o>.2?Math.sin(e*9+t.ph)*.55*o:.08;t.wings.forEach(({w:e,sd:t})=>e.rotation.x=-t*s)}f.forEach((n,r)=>{let i=_[r];if(e>i.next){i.seed=(i.seed*9301+49297)%233280;let t=i.seed/233280;i.aim=n.rot+(t-.5)*2.4,i.next=e+2+3*(t*7.13%1)}i.yaw+=(i.aim-i.yaw)*Math.min(1,t*3),n.g.rotation.y=i.yaw;let a=Math.max(0,Math.sin((e+r*4)%11/.6*Math.PI))*+((e+r*4)%11<.6);c&&n.wings.forEach(({w:e,sd:t})=>e.rotation.set(-t*.5*a,-t*1.54,0))})}),{sitters:f}}var fT={stick:[{m:`drift-a`,s:.62,sink:.03,tint:`#a88c6e`},{m:`drift-b`,s:.78,sink:.015,tint:`#cdb294`}],coco:[{m:`coco-a`,s:1.6,sink:.012},{m:`coco-b`,s:1.45,sink:.014},{m:`coco-c`,s:1.7,sink:.016}],bottle:[{m:`bottle-a`,s:1.35,sink:.03}],chest:[{m:`chest`,s:.5,sink:.07,tint:`#e08078`}]},pT=Object.keys(fT),mT=e=>Math.floor(e.id*.618034%1*fT[e.kind].length),hT=.6,gT=.25,_T=3,vT=(e,t)=>{let n=Math.sin((e+1)*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};async function yT(t){let{S:n,R:r,anim:i}=t,a=[],o={};await Promise.all(pT.map(async e=>{o[e]=await Promise.all(fT[e].map(async t=>{let r=await tC(t.m),i=r.material.clone();i.emissive=J(`#ffb45a`),i.emissiveIntensity=0,(e===`stick`||e===`coco`)&&a.push(i),t.tint&&(i.color=J(t.tint));let o=new bl(r.geometry,i,t5.length*2);return o.castShadow=o.receiveShadow=!0,o.userData.live=!0,o.setColorAt(0,J(`#ffffff`)),o.count=0,o.visible=!1,n.add(o),{im:o,local:r.local??new ei}}))}));let s=pT.flatMap(e=>o[e]),c=t5.length*2*_T,l=new is,u=new _o(new Float32Array(c*3),3),d=new _o(new Float32Array(c),1);l.setAttribute(`position`,u),l.setAttribute(`ph`,d),l.setDrawRange(0,0);let f={t:{value:0},h:{value:1}},p=new yu(l,new am({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`attribute float ph; uniform float t, h; varying float a;
      void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v;
        a = pow(max(0.0, sin(t * (1.1 + 0.5 * fract(ph * 7.3)) + ph * 6.2832)), 12.0);
        gl_PointSize = a < 0.02 ? 0.0 : max(h * 0.017, 0.42 * projectionMatrix[1][1] * h * 0.5 / -v.z) * (0.55 + 0.45 * a); }`,fragmentShader:`varying float a;
      void main() { vec2 q = abs(gl_PointCoord - 0.5) * 2.0; float ray = max(0.0, 1.0 - length(q)) * exp(-9.0 * min(q.x, q.y)), core = exp(-22.0 * dot(q, q));
        gl_FragColor = vec4(mix(vec3(1.0, 0.84, 0.45), vec3(1.0, 0.99, 0.93), clamp(core * 1.6 + ray * 0.6, 0.0, 1.0)), clamp(ray * 1.3 + core, 0.0, 1.0) * a); }`})),m=new U;p.onBeforeRender=e=>{f.h.value=e.getDrawingBufferSize(m).y},p.visible=!1,p.renderOrder=2,n.add(p);let h=[],g=!0,_=new W(0,1,0),v=new W,y=new ir,b=new W,x=new W,S=new ei,C=e=>{let{p:[t,n]}=t5[e.spot],r=mT(e),i=fT[e.kind][r],a=i.s*(.84+.36*vT(e.id,1)),o=new W(a,a,a);e.kind===`stick`&&(o.x*=.85+.45*vT(e.id,5));let s=new G().setHSL(e.kind===`coco`?.04+.1*vT(e.id,6):.08,e.kind===`bottle`||e.kind===`chest`?0:.22,.78+.2*vT(e.id,7)),c=.35,l=e8(t+c,n)-e8(t-c,n),u=e8(t,n+c)-e8(t,n-c);v.set(-l,2*c,-u).normalize();let d=new ir().setFromUnitVectors(_,v).multiply(y.setFromEuler(new ui((vT(e.id,2)-.5)*.16,vT(e.id,3)*6.28,(vT(e.id,4)-.5)*.16,`YXZ`)));return{...e,t:0,out:!1,pos:new W(t,e8(t,n)-i.sink*a,n),rot:d,s:o,col:s,look:r}},w=()=>{for(let{im:e}of s)e.count=0;let e=0;for(let t of h){let{im:n,local:r}=o[t.kind][t.look],i=t.t>=hT?1:1-(1-t.t/hT)**3,a=0;if(t.out){let e=Math.min(1,t.t/gT);a=.42*Math.sin(Math.min(1,e*1.25)*Math.PI*.62),i=1+.18*Math.sin(Math.min(1,e*2.5)*Math.PI)-e*e}if(b.copy(t.pos),b.y+=a,n.setMatrixAt(n.count++,S.compose(b,t.rot,x.copy(t.s).multiplyScalar(Math.max(.001,i))).multiply(r)),n.setColorAt(n.count-1,t.col),!t.out)for(let n=0;n<_T;n++){let r=t.kind===`stick`?.34:.13;b.set((n-1+(vT(t.id,10+n)-.5)*.7)*r,0,(vT(t.id,20+n)-.5)*.14).applyQuaternion(t.rot).add(t.pos),u.setXYZ(e,b.x,b.y+.13+.08*vT(t.id,30+n),b.z),d.setX(e++,vT(t.id,40+n)+n/_T)}}for(let{im:e}of s)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0,e.computeBoundingSphere());p.visible=e>0,l.setDrawRange(0,e),e&&(u.needsUpdate=d.needsUpdate=!0,l.computeBoundingSphere())},T=!1;i.push((e,t)=>{if(p.visible){f.t.value=e;let t=.025+.02*Math.sin(e*1.7);for(let e of a)e.emissiveIntensity=t}if(!T)return;let n=!1;for(let e of h)(e.out||e.t<hT)&&(e.t+=t,n=!0);let i=h.length;h=h.filter(e=>!e.out||e.t<gT),w(),n&&h.length===i||(r.shadowMap.needsUpdate=!0),T=n});let E=e=>{let t=e=>`${e.id}.${e.kind}.${e.spot}`,n=new Map(e.filter(e=>t5[e.spot]).map(e=>[t(e),e])),r=!1;for(let e of h)!e.out&&!n.delete(t(e))&&(e.out=!0,e.t=0,r=!0);for(let e of n.values()){let t=C(e);g&&(t.t=hT),h.push(t),r=!0}g=!1,r&&(T=!0)};return e(`beach`)&&E(t5.map((e,t)=>({id:t,kind:pT[[0,1,0,2,0,1,3][t%7]],spot:t}))),{show:E,at:e=>{let t=h.find(t=>t.id===e&&!t.out);return t?b.copy(t.pos).setY(t.pos.y+.3):null},hit(e,t,n,r,i){let a=null,o=1/0;for(let s of h){if(s.out)continue;b.copy(s.pos).setY(s.pos.y+.1);let c=i/(2*Math.tan(n.fov*Math.PI/360)*n.position.distanceTo(b));b.project(n);let l=Math.hypot((b.x+1)/2*r-e,(1-b.y)/2*i-t),u=.42*c;b.z<1&&l<Math.max(24,u)&&l<o&&(o=l,a={id:s.id,near:l<Math.max(10,u)})}return a}}}var bT=[`palm`,`banyan`],xT=14,ST=.62;async function CT(e,t){let{S:n,anim:r}=e,i={};for(let e of bT){let n=t.shaken[e];n&&(i[e]={...n,mark:n.mark.setY(e8(n.mark.x,n.mark.z)+.1),foot:n.foot.setY(e8(n.foot.x,n.foot.z)),a:0,v:0,dir:1})}let a=new vp(.2,.085,2,1),o=a.attributes.position;for(let e=0;e<o.count;e++)Math.abs(o.getX(e))>.05&&o.setY(e,o.getY(e)*.25);a.rotateX(-Math.PI/2),a.computeVertexNormals();let s=new bl(a,new sm({color:`#ffffff`,side:2,roughness:.8}),xT);s.userData.live=!0,s.frustumCulled=!1,s.visible=!1,s.receiveShadow=!0;let c=[`#8fbf4a`,`#b9b44a`,`#6fa344`,`#c99a45`].map(e=>new G(e));for(let e=0;e<xT;e++)s.setColorAt(e,c[e%c.length]);n.add(s);let l=Array.from({length:xT},()=>({t:9,life:1,p:new W,y1:0,ph:0})),u=0,d={};await Promise.all([[`palm`,`coco-a`,1.7],[`banyan`,`drift-b`,.8]].map(async([e,t,r])=>{let i=await tC(t),a=new xc(i.geometry,i.material),o=new ta;i.local&&(a.matrixAutoUpdate=!1,a.matrix.copy(i.local)),a.userData.live=!0,o.add(a),o.scale.setScalar(r),o.visible=!1,n.add(d[e]=o)}));let f=null,p=new ei,m=new ir,h=new W,g=new W(1,1,1),_=new W,v=new W,y=new ui,b=!1;return r.push((e,t)=>{if(!b)return;let n=Math.min(t,.04),r=!1;for(let e of bT){let t=i[e];t&&(t.a||t.v)&&(t.v+=(-190*t.a-5.5*t.v)*n,t.a+=t.v*n,Math.abs(t.a)<2e-4&&Math.abs(t.v)<.004?t.a=t.v=0:r=!0,m.setFromAxisAngle(h.set(.25,0,1).normalize(),t.a),t.set(p.makeTranslation(t.base.x,t.base.y,t.base.z).multiply(new ei().compose(v.set(0,0,0),m,g)).multiply(new ei().makeTranslation(-t.base.x,-t.base.y,-t.base.z))))}let a=0;if(l.forEach(e=>{if(e.t>=e.life)return;e.t+=n,r=!0;let t=Math.min(1,e.t/e.life),i=t>.85?(1-t)/.15:1;_.set(e.p.x+Math.sin(e.t*3+e.ph)*.22,e.p.y+(e.y1-e.p.y)*Math.min(1,t/.85),e.p.z+Math.cos(e.t*2.3+e.ph)*.12),s.setMatrixAt(a++,p.compose(_,m.setFromEuler(y.set(Math.sin(e.t*4+e.ph)*.6,e.ph+e.t,Math.cos(e.t*3.4+e.ph)*.6)),v.setScalar(Math.max(.01,i))))}),s.count=a,s.visible=a>0,s.instanceMatrix.needsUpdate=!0,f){r=!0;let e=i[f.k],t=d[f.k],a=(f.t+=n)/ST,o=e.foot,s=a<1?0:a<1.7?.34*(1-((a-1.35)/.35)**2):a<2.1?.1*(1-((a-1.9)/.2)**2):0,c=Math.min(1,a/2.1);if(t.visible=!0,t.position.set(f.from.x+(o.x-f.from.x)*c,a<1?f.from.y+(o.y+.08-f.from.y)*a*a:o.y+.08+s,f.from.z+(o.z-f.from.z)*c),t.rotation.set(c*4,.6,f.k===`banyan`?Math.min(1,a)*.2:c*3),a>2.6){let e=f.done;f=null,t.visible=!1,e?.()}}b=r}),{knock(e,t=!1){let n=i[e];if(!n||(b=!0,n.dir=-n.dir,n.v=rr.clamp(n.v+n.dir*n.soft*11,-n.soft*14,n.soft*14),!t&&Math.random()>.3))return;let r=l[u++%xT],a=Math.random()*6.28,o=n.r*Math.sqrt(Math.random())*.8;r.p.set(n.crown.x+Math.cos(a)*o,n.crown.y-n.r*.15,n.crown.z+Math.sin(a)*o),r.y1=Math.max(0,e8(r.p.x,r.p.z))+.04,r.t=0,r.life=1.5+Math.random()*.9,r.ph=Math.random()*6.28},drop(e,t){let n=i[e];if(!n||f)t?.();else{for(let t=0;t<6;t++)this.knock(e,!0);f={k:e,t:0,from:n.crown.clone().add(_.set((n.foot.x-n.crown.x)*.3,-n.r*.25,(n.foot.z-n.crown.z)*.3)),done:t}}},at:e=>i[e]?_.copy(i[e].mark):null,hit(e,t,n,r,a){for(let o of bT){let s=i[o];if(!s)continue;let c=a/(2*Math.tan(n.fov*Math.PI/360)*n.position.distanceTo(s.crown)),l=e=>(_.copy(e).project(n),_.z<1?{x:(_.x+1)/2*r,y:(1-_.y)/2*a}:null),u=l(s.crown),d=l(s.base);if(!u||!d)continue;if(Math.hypot(u.x-e,u.y-t)<s.r*c)return o;let f=d.x-u.x,p=d.y-u.y,m=Math.max(0,Math.min(1,((e-u.x)*f+(t-u.y)*p)/(f*f+p*p||1)));if(Math.hypot(u.x+f*m-e,u.y+p*m-t)<Math.max(22,(o===`banyan`?.95:.35)*c))return o}return null}}}var wT={clown:{by:`всем телом`,say:`Суетится у своего места: виляет всем телом и переваливается с боку на бок`,wave:{head:.03,tail:.11,pow:1.2,k:2.6,from:0,f:8.5},med:{a:.02,k:8,f:9},pec:{up:.06,row:.09,f:10,alt:1},bob:{a:.03,f:3},roll:{a:.14,f:4.25},pitch:0,bank:.1,bend:1,idle:.45},tang:{by:`грудными, как крыльями`,say:`Парит на грудных плавниках, корпус прямой, хвост подключает на разгоне`,wave:{head:.002,tail:.035,pow:2.4,k:2.4,from:.45,f:3.2},med:{a:.012,k:6,f:4},pec:{up:.19,row:.07,f:4.6,alt:0},bob:{a:.025,f:4.6},roll:{a:0,f:1},pitch:0,bank:.35,bend:.5,idle:.3},puffer:{by:`спинным и анальным`,say:`Висит, как вертолёт: дрожат плавнички, тело неподвижно, крутится на месте`,wave:{head:0,tail:.04,pow:1,k:.6,from:.72,f:2.6},med:{a:.085,k:5,f:17},pec:{up:.04,row:.08,f:15,alt:1},bob:{a:.04,f:1.5},roll:{a:.035,f:1.1},pitch:.04,bank:0,bend:.1,idle:.85},ray:{by:`крыльями`,say:`Летит над дном: по крыльям идёт медленная волна, потом долгое скольжение`,wave:{head:0,tail:.085,pow:2.6,k:7.5,from:0,f:4.6},med:{a:0,k:0,f:0},pec:{up:0,row:0,f:0,alt:0},bob:{a:.02,f:1.3},roll:{a:0,f:1},pitch:0,bank:.4,bend:1,idle:.2},dorado:{by:`хвостом`,say:`Спринтер: несколько частых ударов хвостом, потом катится стрелой`,wave:{head:.008,tail:.11,pow:2.2,k:3.6,from:.2,f:22},med:{a:.004,k:6,f:6},pec:{up:.01,row:.01,f:3,alt:0},bob:{a:.006,f:1.4},roll:{a:0,f:1},pitch:0,bank:.35,bend:1.1,idle:.12},horse:{by:`плавничком на спине`,say:`Стоит столбиком, трепещет спинным плавником, медленно всплывает и опускается`,wave:{head:0,tail:.04,pow:2,k:2.5,from:0,f:1.5},med:{a:.045,k:42,f:26},pec:{up:0,row:0,f:0,alt:0},bob:{a:.05,f:.9},roll:{a:.05,f:.7},pitch:0,bank:.05,bend:.2,idle:.8},mandarin:{by:`грудными веерами`,say:`Порхает, как колибри: короткий перелёт — зависла — снова перелёт`,wave:{head:0,tail:.03,pow:1.4,k:2,from:.5,f:4},med:{a:.035,k:9,f:10},pec:{up:.12,row:.1,f:20,alt:0},bob:{a:.06,f:2.2},roll:{a:.03,f:1.7},pitch:.12,bank:.12,bend:.4,idle:.75},blob:{by:`почти ничем`,say:`Висит мешком у дна, нехотя качнёт хвостом и снова оседает`,wave:{head:.01,tail:.07,pow:1.4,k:1.8,from:.1,f:1.5},med:{a:.015,k:4,f:1.6},pec:{up:.08,row:.03,f:1.4,alt:0},bob:{a:.05,f:.8},roll:{a:.06,f:.55},pitch:-.13,bank:.03,bend:.5,idle:.15},lantern:{by:`хвостом-веслом`,say:`Стоит в засаде, поводит огоньком и медленно подгребает хвостом`,wave:{head:0,tail:.09,pow:1.2,k:1.2,from:.55,f:2.4},med:{a:.02,k:5,f:4},pec:{up:.05,row:.09,f:2.4,alt:0},bob:{a:.05,f:1},roll:{a:0,f:1},pitch:.06,bank:.05,bend:.3,idle:.2},shark:{by:`всем телом, широко`,say:`Патрулирует кругами без остановки: широкая медленная волна, крылья неподвижны`,wave:{head:.025,tail:.12,pow:1.6,k:3.9,from:0,f:4.4},med:{a:0,k:0,f:0},pec:{up:.01,row:0,f:1.2,alt:0},bob:{a:.006,f:.8},roll:{a:0,f:1},pitch:0,bank:.5,bend:1.7,idle:.8},flyer:{by:`хвостом`,say:`Частая мелкая дрожь хвоста, крылья расправлены`,wave:{head:.006,tail:.13,pow:2,k:3.6,from:.2,f:14},med:{a:.004,k:6,f:6},pec:{up:.03,row:0,f:4,alt:0},bob:{a:.01,f:2},roll:{a:.04,f:1.6},pitch:.03,bank:.25,bend:.8,idle:.3},parrot:{by:`грудными, как крыльями`,say:`Гребёт грудными плавниками, хвост почти отдыхает`,wave:{head:.004,tail:.06,pow:2,k:2.4,from:.35,f:3.4},med:{a:.008,k:7,f:4},pec:{up:.15,row:.07,f:5.8,alt:0},bob:{a:.02,f:5.8},roll:{a:0,f:1},pitch:0,bank:.2,bend:.6,idle:.4},cuda:{by:`хвостом`,say:`Стоит стрелой, гребёт одним хвостом, бросается рывком`,wave:{head:.004,tail:.15,pow:2.2,k:4.2,from:.35,f:7},med:{a:.006,k:6,f:5},pec:{up:.03,row:.02,f:5,alt:1},bob:{a:.006,f:1},roll:{a:0,f:1},pitch:0,bank:.2,bend:1,idle:.2},sailfish:{by:`хвостом-полумесяцем`,say:`Тело как копьё, работает только хвост, парус чуть колышется`,wave:{head:.004,tail:.16,pow:2.6,k:3.4,from:.3,f:10},med:{a:.02,k:5,f:4},pec:{up:.02,row:0,f:2,alt:0},bob:{a:.006,f:1},roll:{a:0,f:1},pitch:0,bank:.35,bend:.9,idle:.25}};function TT(e,t,n,r){let i=Math.min(1.4,r.pace),a=Math.max(.12,r.thrust);return{swim:(e.idle+(1-e.idle)*i)*a,freq:e.wave.f*(.6+.4*i)*(.7+.3*a),fin:.55+.45*Math.min(1,i)+.7*r.brake+(r.paused?.35:0),bend:r.turn*e.bend,y:e.bob.a*(e.bob.f===e.pec.f?Math.cos(t*e.bob.f+n*1.7):Math.sin(t*e.bob.f+n)),roll:e.roll.a*Math.sin(t*e.roll.f+n*1.3)+e.bank*r.turn*.35,pitch:e.pitch+.35*e.bob.a*Math.cos(t*e.bob.f+n)}}var ET=.8;function eE(e,t){let n=n=>{let r=(n%2+2)%2*.5,i=e-n,a=9;for(let e=-1;e<=1;e++)a=Math.min(a,Math.hypot(i,t-(Math.floor(t-r)+e+.5+r)));return a},r=Math.floor(e),i=n(r);return(i<=ET?i:n(r+1))/ET}var tE=rr.smoothstep,nE=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function rE(e,t){let n=512*t,r=new Float32Array(n*n),i=new Float32Array(n*n).fill(1),a=e.bodyH;for(let o=0;o<a*t;o++){let s=1-(o+.5)/t/a,c=Math.abs(Math.sin(2*Math.PI*s)),l=(1-Math.cos(2*Math.PI*s))/2,u=Math.min(s,1-s),d=.3+.7*tE(l,.15,.6);for(let l=0;l<n;l++){let f=(l+.5)/t,p=f/512,m=o*n+l,h=0,g=1;if(e.scales){let t=tE(p,.29,.38)*(1-tE(p,.9,.97))*d;if(t>0){let n=p*e.scales*2,r=s*e.scalesV*2,i=Math.min(1.1,eE(n,r)),a=256/e.scales;h+=t*a*(.07*Math.min(1,i)**1.6+.0025*Math.sin(r*31)*tE(i,.4,.8)),g*=1+t*((.8+.27*tE(i,.15,.85))*(1-.34*tE(i,.86,.99))-1)}}if(e.bumps){let t=p*e.bumps,n=s*e.bumpsV,r=Math.floor(t),i=Math.floor(n),a=0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=r+o,l=((i+s)%e.bumpsV+e.bumpsV)%e.bumpsV,u=.28+.3*nE(c+3,l+9),d=Math.hypot(t-c-.5-.5*(nE(c,l)-.5),n-(i+s)-.5-.5*(nE(l+40,c)-.5))/u;d<1&&(a=Math.max(a,(1-d*d)**1.5*(.5+u)))}let o=tE(p,.05,.16)*(1-tE(p,.92,.98));h+=o*a*(512/e.bumps)*.16,g*=1+o*(.1*a-.05)}if(e.gill.k&&c>.3){let t=(p-e.gill.t-.075*c*c)*512,n=e.gill.k*tE(c,.5,.85);h+=n*(3.2*Math.exp(-(((t+7)/7)**2))*(t<0?1:.4)-2.6*Math.exp(-((t/2.4)**2))),g*=1-n*(.42*Math.exp(-((t/2.2)**2))+(t>0?.2*Math.exp(-t/9):0))}if(e.line&&p>.3&&p<.95){let e=(u-(.31+.055*(1-tE(p,.26,.6))))*a/1.7;if(Math.abs(e)<3){let t=.55+.45*Math.cos(f/7*Math.PI*2),n=Math.exp(-e*e)*t;h-=1.3*n,g*=1-.3*n}}if(e.nostril){let e=((p-.062)*512/2.6)**2+((u-.375)*a/2.6)**2;e<9&&(h-=2.4*Math.exp(-e),g*=1-.55*Math.exp(-e))}r[m]=h,i[m]=g}}if(e.rays)for(let[a,o]of e.fins)for(let s=a*t;s<o*t;s++)for(let c=0;c<e.finW*t;c++){let l=c/t/e.finW,u=((s+.5)/t-a)/(o-a)*e.rays,d=u-Math.round(u),f=.21*tE(l,.35,.95),p=.15-.05*l,m=(Math.abs(d)-f)/p,h=Math.exp(-m*m),g=s*n+c,_=.12*Math.max(0,Math.cos(l*90))**6;r[g]=1.5*h*(1-_)*(1-.4*l),i[g]=.84+.24*h-.1*_*h}let o=document.createElement(`canvas`);o.width=o.height=n;let s=o.getContext(`2d`),c=s.createImageData(n,n),l=c.data,u=t/2,d=(e,t)=>r[Math.min(n-1,Math.max(0,t))*n+Math.min(n-1,Math.max(0,e))];for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=-(d(t+1,e)-d(t-1,e))*u,a=(d(t,e+1)-d(t,e-1))*u,o=Math.hypot(r,a,1),s=(e*n+t)*4;l[s]=(r/o*.5+.5)*255,l[s+1]=(a/o*.5+.5)*255,l[s+2]=Math.min(255,i[e*n+t]/1.25*255),l[s+3]=255}return s.putImageData(c,0,0),o}var iE=.25,aE={0:1.45,1:1.25,2:1.1},oE=[1-444/512,.21875],sE=[.03125,1-452/512],cE=.78,lE={u:466/512,v:1-446/512,r:33/512},uE={clown:`#7a2a00`,tang:`#0a1a5c`,puffer:`#8a5a00`,ray:`#3a1f0a`,dorado:`#1d3e5c`,flyer:`#0c2a66`,parrot:`#0a5a66`,cuda:`#1c4450`,sailfish:`#0c1c58`,horse:`#6a0d2a`,mandarin:`#0b2a7a`,blob:`#8f3a55`,lantern:`#1c1250`,shark:`#1b3247`},dE=[419/512,1-407/512],fE=[419/512,1-421/512],pE=[418/512,1-435/512],mE=[418/512,1-452/512],hE=12,gE={0:.05,1:.03,2:0},_E={clown:9,tang:9,dorado:11,flyer:13,parrot:9,cuda:16,sailfish:18},vE={puffer:11,ray:12,lantern:10},yE=.89,bE={t:.2,p:.55,y:0};function xE(e,t,n=2){let r=e.snout??bE,{h:i,w:a,y:o}=u7(e,t);if(t<r.t){let n=u7(e,r.t),s=u7(e,r.t+.01),c=t-r.t,l=Math.max(0,t)/r.t,u=Math.max(.03,(1-(1-l)**2)**r.p);i=(n.h+(s.h-n.h)/.01*c)*u,a=(n.w+(s.w-n.w)/.01*c)*u,o+=(r.y??0)*(1-l)**2}let s=1+gE[n]*Math.sin(Math.PI*Math.min(1,Math.max(0,t)))**.8;if(e.swim===`body`&&t>yE){let e=(Math.min(1,t)-yE)/.10999999999999999;a*=Math.sqrt(1-.985*e*e),i*=Math.sqrt(1-.93*e**3)}return{h:i*s,w:a*s,y:o}}function SE(e,t,n){if(e.swim===`wings`)return(1-Math.cos(Math.PI*t/n))/2;let r=(e.snout??bE).t,i=Math.round(n*.3);return t<=i?r*(1-Math.cos(Math.PI/2*t/i)):r+(1-r)*(t-i)/(n-i)}var CE=e=>e.fin.rays??hE,wE=(e,t)=>Math.sign(e)*Math.abs(e)**+t,TE={body:0,pec:1,pelvic:2,dorsal:3,anal:4,tail:5,spike:6,eye:7,lure:8,lid:9},EE=new W,eD=class{p=[];uv=[];o=[];k=[];tri(e,t,n,r){for(let i=0;i<3;i++){let a=e[i],o=n[i];this.p.push(a.x,a.y,a.z),this.uv.push(...t[i]),this.o.push(a.x-o.x,a.y-o.y,a.z-o.z),this.k.push(...r[i])}}grid(e,t,n,r,i,a){for(let o=0;o<e;o++)for(let e=0;e<t;e++)for(let t of[[[o,e],[o+1,e],[o+1,e+1]],[[o,e],[o+1,e+1],[o,e+1]]])this.tri(t.map(([e,t])=>n(e,t)),t.map(([e,t])=>r(e,t)),t.map(([e])=>i(e)),t.map(([e,t])=>a(e,t)))}gridSelf(e,t,n,r,i){let a=this.o.length;this.grid(e,t,n,r,()=>EE,i),this.o.fill(0,a)}geo(e=!0){let t=new is;if(t.setAttribute(`position`,new K(this.p,3)),t.setAttribute(`uv`,new K(this.uv,2)),t.setAttribute(`aOff`,new K(this.o,3)),t.setAttribute(`aFin`,new K(this.k,3)),!e)return t.computeVertexNormals(),t;let n=m7(t,1e-5);return n.computeVertexNormals(),n.toNonIndexed()}};function tD(e,t,n,r=()=>1){let i=e.attributes.position,a=new Float32Array(i.count*3),o=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let s=i.getX(e),c=i.getY(e),l=i.getZ(e);a.set([s-n.x,c-n.y,l-n.z],e*3),o.set([t,r(s,c,l),0],e*3)}return e.setAttribute(`aOff`,new _o(a,3)),e.setAttribute(`aFin`,new _o(o,3)),e}function nD(e,t,n){let r=e.puff?1.1:1,i=Math.round((n?38:74)*r),a=Math.round((n?24:44)*r),o=[],s=[],c=[],l=2/e.sec,u=e.swim===`body`;for(let n=0;n<=i;n++){let r=SE(e,n,i),{h:c,w:d,y:f}=xE(e,r,t),p=.5-r,m=e=>{if(!u)return 0;let t=.245+.075*e*e;return .07*e*e*rr.smoothstep(r,.12,t-.03)*(1-rr.smoothstep(r,t-.006,t+.022))},h=u?Math.exp(-(((r-.17)/.07)**2))*(e.jaw||e.bill?0:.06):0;for(let e=0;e<=a;e++){let t=e/a*Math.PI*2,n=Math.abs(Math.sin(t));o.push(p,f-c*wE(Math.cos(t),l)*(1+h*n*.3),d*wE(Math.sin(t),l)*(1+h*n+m(n))),s.push(.004+r*.992,iE+e/a*.75*.998)}}let d=a+1;for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=e*d+t,r=n+d;c.push(n,n+1,r,n+1,r+1,r)}let f=o.length/3;o.push(.5005,xE(e,0,t).y,0),s.push(.002,.625);for(let e=0;e<a;e++)c.push(f,e+1,e);let p=o.length/3,m=i*d;o.push(-.505,0,0),s.push(.998,.625);for(let e=0;e<a;e++)c.push(p,m+e,m+e+1);let h=new is;h.setAttribute(`position`,new K(o,3)),h.setAttribute(`uv`,new K(s,2)),h.setIndex(c),h.computeVertexNormals();let g=h.attributes.normal;for(let e=0;e<=i;e++){let t=e*d,n=t+a,r=new W(g.getX(t)+g.getX(n),g.getY(t)+g.getY(n),g.getZ(t)+g.getZ(n)).normalize();g.setXYZ(t,r.x,r.y,r.z),g.setXYZ(n,r.x,r.y,r.z)}return h.toNonIndexed()}function rD(e,t,n){let r=new eD,i=(e,t,n)=>new W(e,t,n),a=CE(e),o=e.fin.notch??.04,s=a?n?Math.max(24,a*3):Math.max(48,a*4):n?24:48,c=n?2:5,l=(e,t)=>1-o*(.5-.5*Math.cos(2*Math.PI*a*e/t)),u=(e,t)=>Math.sin(2*Math.PI*a*e/t),d=t=>(e.fin.sharp?.024:.017)*(1-t)**1.3+.0015,f=(e,t)=>e[0]+(e[1]-e[0])*t;if(e.caudal.shape!==`none`){let n=s,a=c,o=e.caudal.spread??1,p=xE(e,yE,t).h,m=xE(e,yE,t).y,h=e.caudal.cut??.36,g=e.caudal.size,_=t=>{let n=Math.abs(t)/o,r=g*(t<0?1+((e.caudal.low??1)-1)*n:1);return e.caudal.shape===`fork`?r*(.5+.55*n**1.6):e.caudal.shape===`lunate`?r*(h+(1.11-h)*n**(h>.5?2:2.6)):r*(.3+.7*Math.cos(n*Math.PI/2)**.4)},v=(e,t)=>{let r=-o+2*o*e/n,s=i(-.39,m+p*.95*(r/o),0),c=i(-.5-_(r)*Math.cos(r),m+_(r)*Math.sin(r)*1.05,0);return s.lerp(c,t/a*l(e,n)).setZ(.0025*u(e,n)*(t/a))},y=(e,t,n)=>{let r=v(e,t);return r.z+=n*d(t/a)*.8,r};for(let e of[1,-1])r.gridSelf(n,a,(t,n)=>y(t,n,e),(e,t)=>[.01+t/a*cE,f(sE,e/n)],(e,t)=>[TE.tail,t/a,2*e/n-1])}for(let[n,o]of[[e.dorsal,1],[e.dorsal2,1],[e.anal,-1]]){if(!n)continue;let p=s,m=c,h=(r,s)=>{let c=r/p,d=n.t0+(n.t1-n.t0)*c,{h:f,y:h}=xE(e,d,t),g=`sail`in n&&n.sail?Math.min(1,c/.16)**.6*(1-.88*rr.smoothstep(c,.45,1)):Math.sin(Math.PI*Math.min(1,c*1.05))**.7*(1-.25*c);if(e.fin.sharp){let e=c<.72?(c/.72)**.85:((1-c)/.28)**1.5,t=(n.t1-n.t0)*.42*e;return i(.5-d,h+o*f*.9,0).lerp(i(.5-d-t,h+o*(f*.9+n.h*e),0),s/m)}let _=i(.5-d,h+o*f*.9,0),v=i(.5-d-Math.min(.09,.03+n.h*.25)*g,h+o*(f+n.h*g),0),y=`spiny`in n&&n.spiny?1-.2*(1-Math.abs(Math.cos(Math.PI*a*r/p))**1.5)*(1-.5*c):l(r,p);return _.lerp(v,s/m*y).setZ(.002*u(r,p)*(s/m))},g=t=>e.fin.sharp?t/p<.72?(t/p/.72)**.85:((1-t/p)/.28)**1.5:1,_=o>0?TE.dorsal:TE.anal;for(let e of[1,-1])r.grid(p,m,(t,n)=>{let r=h(t,n),i=t/p;return r.z+=e*d(n/m)*Math.sin(Math.PI*Math.min(1,.06+i*.94))**.5,r},(e,t)=>[.01+t/m*cE*g(e),f(oE,e/p)],e=>h(e,0).setZ(0),(e,t)=>[_,t/m,2*e/p-1])}let p=(a,o,s,c,l,u,d)=>{let{h:p,w:m,y:h}=xE(e,o,t);for(let t of[-1,1]){let g=i(.5-o,h+p*s,t*m*c),_=i(d[0],d[1],t*d[2]).normalize(),v=new W().crossVectors(_,i(0,1,0)).normalize(),y=new W().crossVectors(v,_).normalize(),b=n?18:36,x=n?3:5;r.grid(b,x,(t,n)=>{if(e.fin.sharp){let e=t/b,r=e<.6?(e/.6)**.9:((1-e)/.4)**1.4;return g.clone().addScaledVector(v,l*(.2-.4*e)).addScaledVector(_,l*r*(n/x)).addScaledVector(y,-l*.12*(r*n/x)**2)}let r=2*t/b-1,i=r*u*2.1,a=l*(1-.62*Math.abs(r)**2.6),o=n/x,s=g.clone().addScaledVector(v,.13*l*r),c=g.clone().addScaledVector(_,a*Math.cos(i)).addScaledVector(v,a*Math.sin(i)).addScaledVector(y,-l*.16*(.4+.6*r*r));return s.lerp(c,o*(1-.04*(.5-.5*Math.cos(2*Math.PI*7*t/b)))).addScaledVector(y,l*.09*Math.sin(Math.PI*o))},(t,n)=>[.01+n/x*cE*(e.fin.sharp?t/b<.6?(t/b/.6)**.9:((1-t/b)/.4)**1.4:1),f(oE,t/b)],()=>g,(e,n)=>[a,n/x,t*(2*e/b-1)])}};return e.wings?p(TE.pec,.25,.3,.9,e.pectoral,.27,[-.5,.12,.86]):e.pectoral>0&&p(TE.pec,.3,-.25,.9,e.pectoral,e.pecW??.42,[-.62,-.32,.72]),e.pelvic&&p(TE.pelvic,e.wings?.62:.4,-.7,.55,e.pelvic,e.bill?.09:e.pelW??.3,e.wings?[-.65,-.1,.75]:[-.72,-.62,.3]),r.geo()}function iD(e,t,n){let r=[],i=e.eye*aE[t];for(let a of[-1,1]){let o=new xp(i,n?12:22,n?8:16),s=o.attributes.position,c=o.attributes.uv,l=e.swim===`wings`;for(let e=0;e<s.count;e++){let t=s.getX(e)*(l?1:a),n=s.getY(e)*(l?a:1),r=Math.min(1,Math.acos(Math.max(-1,Math.min(1,s.getZ(e)/i)))/(Math.PI/2)),o=Math.hypot(t,n)||1;c.setXY(e,lE.u+t/o*r*lE.r,lE.v+n/o*r*lE.r)}if(l){let{h:n,w:r}=xE(e,.2,t),i=new W(.3,n*.9,a*r*.24);tD(o.rotateX(-Math.PI/2).rotateX(a*.45).scale(1,.85,1).translate(i.x,i.y,i.z),TE.body,i)}else oD(o.scale(1,1,cD),aD(e,t),a,TE.eye);r.push(o.toNonIndexed())}return f7(r)}function aD(e,t){let n=e.eyeT??.15,r=2/e.sec,i=Math.acos(-Math.sign(dD(e))*Math.abs(dD(e))**(1/r)),a=e.eye*aE[t],o=(n,i)=>{let{h:a,w:o,y:s}=xE(e,n,t);return new W(.5-n,s-a*wE(Math.cos(i),r),o*wE(Math.sin(i),r))},s=o(n,i),c=o(n-.03,i).sub(o(n+.03,i)).cross(o(n,i+.12).sub(o(n,i-.12))).normalize();c.z<0&&c.negate();let l=new W(0,0,1).lerp(c,.72).normalize();return{c:s.addScaledVector(c,-a*(e.eyeIn??.24)),q:new ir().setFromUnitVectors(new W(0,0,1),l),r:a}}function oD(e,t,n,r){if(e.applyQuaternion(t.q).translate(t.c.x,t.c.y,t.c.z),n<0){let t=e.attributes.position,n=e.attributes.normal,r=e.index;for(let e=0;e<t.count;e++)t.setZ(e,-t.getZ(e)),n.setZ(e,-n.getZ(e));for(let e=0;e<r.count;e+=3){let t=r.getX(e);r.setX(e,r.getX(e+1)),r.setX(e+1,t)}}return tD(e,r,new W(t.c.x,t.c.y,n*t.c.z))}function sD(e,t,n){if(e.swim!==`body`)return[];let r=aD(e,t),i=r.r*lD,a=uD(e),o=n?12:20,s=n?5:9;return[-1,1].map(t=>{let n=oD(mD(new xp(i,o,s,0,Math.PI*2,0,a).scale(1,1,cD+.03),e.eyeT??.15,-i,i*2.4),r,t,TE.lid),c=o+1,l=n.attributes.aFin;for(let e=0;e<l.count;e++)l.setXYZ(e,TE.lid,Math.floor(e/c)/s,e%c/o);return n.toNonIndexed()})}var cD=.66,lD=1.09,uD=e=>Math.PI*(e.lids?.3:.17),dD=e=>e.eyeH??.36;function fD(e,t){let n=e.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,t[0],t[1]);return e.index?e.toNonIndexed():e}function pD(e,t,n,r){return mD(e,t,n,r),e.index?e.toNonIndexed():e}function mD(e,t,n,r){let i=e.attributes.position,a=e.attributes.uv;for(let e=0;e<i.count;e++)a.setXY(e,t,iE+.75*(.25+.24*Math.max(-1,Math.min(1,(i.getY(e)-n)/r))));return e}function hD(e,t,n){if(e.swim!==`body`)return[];let r=[],i=xE(e,0,t).y,a=e.mouth?.t??.055,o=e.mouth?.dy??.05,s=(n,r,i,a=1)=>{let{h:o,w:s,y:c}=xE(e,n,t);return new W(.5-n,c+o*r,i*s*Math.sqrt(1-r*r)*a)},c=xE(e,a,t),l=n=>{let r=[];for(let a=-8;a<=8;a++){let s=a/8,l=c.w*.93*s,u=i+c.h*(n*.62+(o+(e.pout?0:.12))*s*s),d=0,f=.3;for(let n=0;n<18;n++){let n=(d+f)/2,r=xE(e,n,t);((u-r.y)/r.h)**2+(l/r.w)**2>1?d=n:f=n}r.push(new W(.4975-f,u,l))}return r},u=(e,t,r=1,i=.3)=>{let a=new md(l(e).map(e=>e.multiply(new W(1,1,r)))),o=n?14:28,s=n?5:8,c=new Cp(a,o,t,s,!1),u=c.attributes.position;for(let e=0;e<=o;e++){let t=2*e/o-1,n=i+(1-i)*Math.sqrt(1-t*t),r=a.getPointAt(e/o);for(let i=0;i<=s;i++){let a=e*(s+1)+i;u.setXYZ(a,r.x+(u.getX(a)-r.x)*n,r.y+(u.getY(a)-r.y)*n,r.z+(u.getZ(a)-r.z)*n-Math.sign(t)*.008*Math.abs(t)**6)}}return c};if(e.pout&&r.push(fD(u(-.2,.016),dE),fD(u(-.36,.036,.94),pE)),e.nose&&r.push(pD(new xp(e.nose,n?12:20,n?8:14).scale(.8,1.1,1).translate(.5-e.nose*.5,i+.04,0),.1,i,e.nose*2.6)),e.fangs){r.push(fD(u(-.28,.022),dE),pD(u(-.42,.03,.95),.12,i-.05,.3),pD(u(-.13,.02,.96),.12,i-.1,.3));let t=new md(l(-.28));for(let i=0;i<e.fangs;i++){let a=t.getPointAt(.2+.6*(i+.5)/e.fangs),o=i%2==0,s=[.085,.035,.06,.04][i%4];r.push(fD(new nd(.013,s,n?5:8).rotateX(o?0:Math.PI).translate(a.x+.012,a.y+(o?.008:-.004),a.z*1.05),pE))}}if(e.lure){let i=xE(e,.16,t),a=[1.1,1.05,1][t],o=new Cp(new md([[.34,i.y+i.h*.93],[.36,i.y+i.h+.13],[.45,i.y+i.h+.2],[.53,i.y+i.h+.13]].map(([e,t])=>new W(e,t,0))),n?10:20,.011,n?4:7,!1);{let e=new W(.34,i.y+i.h*.93,0);r.push(tD(pD(o,.2,-1,.1),TE.lure,e,e=>Math.max(0,Math.min(1,(e-.34)/.19))),tD(fD(new xp(.058*a,n?10:18,n?8:12).translate(.535,i.y+i.h+.1,0),mE),TE.lure,e))}}if(!e.lips&&!e.beak&&!e.pout&&!e.fangs){let t=e.mouth?.rel??-.28,n=e.jaw||e.bill;r.push(fD(u(t,n?.005:.0085,1,.15),dE)),n||r.push(pD(u(t+.13,.0135,1,.1),.05,i-.12,.3),pD(u(t-.15,.0155,.98,.1),.05,i+.02,.3))}if(e.teeth)for(let t of[-1,1]){let i=s(a*.35,(e.mouth?.rel??-.28)+o*.35,t,1.02);r.push(fD(new nd(.009,.028,n?4:6).rotateX(Math.PI).translate(i.x,i.y-.008,i.z),pE))}if(e.lips&&(r.push(fD(new Sp(.04,.024,n?6:10,n?14:24).scale(1,.72,.8).rotateY(Math.PI/2).translate(.482,i,0),pE)),r.push(fD(new xp(.026,8,6).scale(.4,.6,1).translate(.4915,i,0),dE))),e.beak){let{w:a}=xE(e,.05,t),o=n?10:16;for(let e of[1,-1])r.push(fD(new xp(1,o,o/2,0,Math.PI*2,0,Math.PI/2).scale(.052,.04,a*.72).rotateX(e>0?0:Math.PI).translate(.468,i-.012+e*.003,0),pE));r.push(fD(new xp(1,o,6).scale(.047,.006,a*.68).translate(.468,i-.012,0),dE))}if(e.jaw){let{w:a}=xE(e,.06,t),c=i-.014;r.push(pD(new xp(1,n?10:16,n?6:10).scale(.085,.013,a*.85).rotateZ(.05).translate(.452,c,0),.05,c+.03,.05));for(let e of[-1,1])for(let t=0;t<5;t++){let n=s(.012+.022*t,-.3+o*.5,e,1.02),i=t%2==0;r.push(fD(new nd(.0055,.022,4).rotateX(i?0:Math.PI).translate(n.x,n.y+(i?.006:-.006),n.z),pE))}}if(e.bill){let t=e.bill,a=n?6:10;r.push(pD(new td(.0025,.021,t,a,4).rotateZ(-Math.PI/2).translate(.465+t/2,i+.006,0),.03,i,.02)),r.push(pD(new td(.002,.014,t*.42,a,2).rotateZ(-Math.PI/2-.05).translate(.465+t*.21,i-.014,0),.03,i+.02,.03))}return r}var gD=.15;function _D(e,t){if(!e.spikes)return null;let n=new eD,r=Math.round(t?e.spikes*.6:e.spikes*.85),i=.0125,a=2/e.sec,o=[fE,fE,fE],s=aD(e,2).c;for(let c=0;c<r;c++){let l=.16+.6*((c+.5)/r),u=c*2.39996,{h:d,w:f,y:p}=xE(e,l),m=.062*(.8+.4*(c*.618%1)),h=new W(.5-l,p-d*wE(Math.cos(u),a),f*wE(Math.sin(u),a));if([-1,1].some(t=>h.distanceTo(new W(s.x,s.y,t*s.z))<e.eye*1.9||h.distanceTo(new W(.2,p-d*.25,t*f*.95))<.07))continue;let g=new W(0,h.y-p,h.z).normalize(),_=new W(1,0,0),v=new W().crossVectors(g,_),y=t?3:4,b=Array.from({length:y},(e,t)=>h.clone().addScaledVector(g,-.008).addScaledVector(_,i*Math.cos(t*2*Math.PI/y)).addScaledVector(v,i*Math.sin(t*2*Math.PI/y))),x=h.clone().addScaledVector(g,m*gD);for(let e=0;e<y;e++)n.tri([b[e],b[(e+1)%y],x],o,[h,h,h],[[TE.spike,0,0],[TE.spike,0,0],[TE.spike,1,0]])}return n.geo(!1)}function vD(e){if(!e.whip)return null;let t=new td(.004,.042,e.whip+.05,8,8).rotateZ(Math.PI/2).translate(-.5-e.whip/2+.025,0,0),n=t.attributes.position,r=t.attributes.uv;for(let t=0;t<n.count;t++)r.setXY(t,.01+cE*Math.max(0,Math.min(1,(-.5-n.getX(t))/e.whip)),sE[0]+(sE[1]-sE[0])*(.5+.48*Math.sin(Math.atan2(n.getZ(t),n.getY(t)))));return t.toNonIndexed()}var yD=[.085,.425];function bD(e,t,n){let r=(e,t)=>new W(e,t,0),i=n?14:28,a=[1.16,1.08,1][t],o=[],s=(e,t,n,a,s,c,l=.86)=>{let u=new md(e.map(([e,t])=>r(e,t))),d=[],f=[],p=[];for(let e=0;e<=t;e++){let r=e/t,o=u.getPointAt(r),p=u.getTangentAt(r),m=n(r);for(let e=0;e<=i;e++){let t=e/i*Math.PI*2,n=Math.cos(t)*m,u=e/i;d.push(o.x-p.y*n,o.y+p.x*n,Math.sin(t)*m*l),f.push(a+(s-a)*r,iE+(c?Math.abs(.5-u):u)*.75*.998)}}for(let e=0;e<t;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+i+1;p.push(n,r,n+1,n+1,r,r+1)}let m=new is;m.setAttribute(`position`,new K(d,3)),m.setAttribute(`uv`,new K(f,2)),m.setIndex(p),m.computeVertexNormals();let h=m.attributes.normal;for(let e=0;e<=t;e++){let t=e*(i+1),n=t+i,r=new W(h.getX(t)+h.getX(n),h.getY(t)+h.getY(n),h.getZ(t)+h.getZ(n)).normalize();h.setXYZ(t,r.x,r.y,r.z),h.setXYZ(n,r.x,r.y,r.z)}return o.push(m.toNonIndexed()),u},c=(e,t)=>n=>{let r=0;for(;r<e.length-2&&n>e[r+1];)r++;return rr.lerp(t[r],t[r+1],rr.smoothstep(n,e[r],e[r+1]))},l=c([0,.1,.28,.42,.6,.8,1],[.06,.066,.122,.112,.056,.03,.006]),u=s([[0,.42],[0,.31],[.06,.17],[.075,.02],[.02,-.14],[-.035,-.28],[-.01,-.41],[.09,-.47],[.18,-.41],[.168,-.325],[.1,-.318],[.078,-.37],[.115,-.395]],n?80:150,e=>l(e)*a*(1+.06*Math.cos(e*14*Math.PI*2)*rr.smoothstep(e,.06,.16)),.36,.985,!1),d=c([0,.12,.34,.56,.72,.93,1],[.012,.062,.088,.05,.03,.034,.024]);s([[-.065,.41],[.02,.43],[.11,.415],[.2,.38],[.33,.335]],n?22:40,e=>d(e)*(e<.6?a:1),.05,.36,!0,.8),o.push(fD(new xp(.02,8,6).scale(.35,1,.8).rotateZ(-.33).translate(.331,.335,0),dE));let f=(e,t,r,i,a,s,c=0)=>o.push(fD(new nd(s,a,n?5:8).translate(0,a*.4,0).rotateZ(-Math.atan2(r,i)).translate(e,t,c),pE));for(let[e,t,n,r]of[[-.005,-.5,.075,0],[.03,0,.095,0],[.065,.45,.07,0],[.025,-.1,.06,.035],[.025,-.1,.06,-.035]])f(e,.5,t,1,n*.82,.026,r);for(let e=2;e<11;e++){let t=e/14,n=u.getPointAt(t),r=u.getTangentAt(t),i=l(t)*a;f(n.x+r.y*i,n.y-r.x*i,r.y,-r.x,.045-e*.002,.013)}let p=new eD,m=n?18:36,h=n?2:4,g=(t,n,r)=>p.grid(m,h,(i,a)=>t(i/m).addScaledVector(n(i/m),r*Math.sin(Math.PI*(.1+i/m*.8))**.6*(a/h)*(1-.03*(.5-.5*Math.cos(2*Math.PI*CE(e)*i/m)))),(e,t)=>[.01+t/h*cE,oE[0]+(oE[1]-oE[0])*(e/m)],e=>t(e/m),(e,t)=>[TE.dorsal,t/h,2*e/m-1]);g(e=>{let t=.3+.2*e,n=u.getPointAt(t),i=u.getTangentAt(t);return n.add(r(i.y,-i.x).multiplyScalar(l(t)*.85))},e=>r(-1,.55-1.1*e).normalize(),.24);for(let e of[-1,1])g(t=>new W(0,.385-.055*t,e*.055),t=>new W(-.75,.5-t,e*.65).normalize(),.095);o.push(p.geo());let _=e.eye*aE[t],v=[];for(let e of[-1,1]){let t=new xp(_,n?12:22,n?8:16),r=t.attributes.position,i=t.attributes.uv;for(let t=0;t<r.count;t++)i.setXY(t,lE.u+r.getX(t)/_*lE.r*e,lE.v+r.getY(t)/_*lE.r);let o=new W(yD[0],yD[1],e*.062*a);v.push(tD(t.scale(1,1,.7).translate(o.x,o.y,o.z),TE.eye,o).toNonIndexed())}return o.push(f7(v)),o}function xD(e,t=2,n=!1){let r=e.swim===`horse`?bD(e,t,n):[nD(e,t,n),rD(e,t,n),iD(e,t,n),...sD(e,t,n),...hD(e,t,n),vD(e),t===2?_D(e,n):null].filter(e=>!!e);for(let e of r){for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,`aOff`,`aFin`].includes(t)||e.deleteAttribute(t);let t=e.attributes.position.count;for(let n of[`aOff`,`aFin`])e.attributes[n]||e.setAttribute(n,new K(new Float32Array(t*3),3))}return f7(r)}function SD(e){let t=e>>>0;return()=>(((t=t+0x6d2b79f5>>>0)^t>>>15)*(t|1)>>>0)/4294967296}var CD=(e,t,n)=>`#`+new G(e).lerp(new G(t),n).getHexString();function wD(e,t,n,r=1,i=1){let a=document.createElement(`canvas`);a.width=a.height=512*i;let o=a.getContext(`2d`);o.scale(i,i);let s=e.marks.some(e=>e.k===`spots`&&e.glow||e.k===`lamps`)||e.lure?document.createElement(`canvas`):null,c=s?.getContext(`2d`)??null;s&&c&&(s.width=s.height=512*i,c.scale(i,i),c.fillStyle=`#000`,c.fillRect(0,0,512,512));let l=1-l7[t],u=e=>CD(e,`#e6f2ef`,l*.5),d=e=>384*(1-e),f=o.createLinearGradient(0,0,0,384);t===0&&e.id===`dorado`&&(e={...e,side:`#eec25a`,back:`#dba235`}),f.addColorStop(0,u(e.belly)),f.addColorStop(.09,u(e.belly)),f.addColorStop(.24,u(e.side)),f.addColorStop(.5,t===0?CD(u(e.back),u(e.side),.45):u(e.back)),f.addColorStop(.76,u(e.side)),f.addColorStop(.91,u(e.belly)),f.addColorStop(1,u(e.belly)),o.fillStyle=f,o.fillRect(0,0,512,392);let{h:p,w:m}=u7(e,.5),h=p,g=m,_=Math.PI*(3*(h+g)-Math.sqrt((3*h+g)*(h+3*g))),v=384/_;for(let t of e.marks)if(t.k===`band`){let e=(t.t-t.w/2)*512,n=(t.t+t.w/2)*512;if(t.top){for(let e of[1,-1]){let n=t.t*512,r=t.w/2*512;o.fillStyle=u(t.color),o.beginPath(),o.moveTo(n-r,d(.5)),o.quadraticCurveTo(n-r-6,d(.5-e*.12),n+3,d(.5-e*.24)),o.quadraticCurveTo(n+r-2,d(.5-e*.12),n+r,d(.5)),o.fill()}continue}let r=(t.bow??0)*512,i=(e,t)=>e-r*Math.sin(t/384*Math.PI*2)**2+2.5*Math.sin(t/384*Math.PI*6),a=(t,r)=>{o.fillStyle=r,o.beginPath();for(let n=0;n<=384;n+=8)o.lineTo(i(e-t,n),n);for(let e=384;e>=0;e-=8)o.lineTo(i(n+t,e),e);o.closePath(),o.fill()};t.edge&&a(9,u(t.edge)),a(0,u(t.color))}else if(t.k===`spots`){let n=SD(t.seed),r=e.swim===`wings`,i=[],a=t=>{let n=xE(e,t);return Math.PI*(3*(n.h+n.w)-Math.sqrt((3*n.h+n.w)*(n.h+3*n.w)))};for(let s=0;i.length<t.n&&s<900;s++){let s=t.from+(t.to-t.from)*n(),l=(r?.02:.03)+(r?.2:.19)*n(),f=t.r*(r?[1.6,.6,1,.45,1.2][i.length%5]:[.7,1,1.35][i.length%3]),p=a(s),m=l*p;if(!(r&&(Math.abs(s-.2)<.07&&Math.abs(m-.12)<.09||m<f+.015))&&!(!r&&m<f+.012&&m>.004)&&!i.some(([e,t,n])=>Math.hypot(s-e,m-t)<f+n+(r?.026:.03))){i.push([s,m,f]);for(let n of[.5+l,.5-l]){let r=(e,t,r)=>{e.fillStyle=t,e.beginPath(),e.ellipse(s*512,d(n),(f+r)*512,(f+r)/p*384,0,0,Math.PI*2),e.fill()};r(o,t.glow?u(`#1b4a73`):u(CD(t.color,e.side,.45)),t.glow?.003:.004),r(o,u(t.color),0),t.glow&&c&&r(c,t.color,0)}}}}else if(t.k===`maze`){let n=o.getImageData(0,0,512*i,384*i),a=e=>{let t=parseInt(u(e).slice(1),16);return[t>>16,t>>8&255,t&255]},s=a(t.color),c=a(t.edge),l=r*17.3,d=(e,t)=>{let n=Math.sin(e*127.1+t*311.7+l)*43758.5453;return n-Math.floor(n)},f=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(d(n,r)*(1-o)+d(n+1,r)*o)*(1-s)+(d(n,r+1)*(1-o)+d(n+1,r+1)*o)*s-.5},p=(e,t,r)=>{for(let i=0;i<3;i++)n.data[e+i]=n.data[e+i]*(1-r)+t[i]*r};for(let n=0;n<512*i;n++){let r=n/512/i,a=xE(e,r),o=Math.PI*(3*(a.h+a.w)-Math.sqrt((3*a.h+a.w)*(a.h+3*a.w)));for(let e=0;e<384*i;e++){let a=Math.abs((e+.5)/384/i-.5)*o,l=f(r*7,a*7+9)+.4*f(r*15+40,a*15),u=Math.cos(Math.PI*2*(a*.75+r*.55)/t.wave+l*9),d=(e*512*i+n)*4,m=(e,t)=>rr.smoothstep(u,e,t);p(d,c,m(.05,.2)),p(d,s,m(.36,.52))}}o.putImageData(n,0,0)}else if(t.k===`lamps`)for(let n of t.v)for(let r=0;r<t.n;r++){let i=r/(t.n-1),a=t.from+(t.to-t.from)*i,s=t.r*(1.25-.75*i),l=xE(e,a),u=Math.PI*(l.h+l.w),f=n+(.5-n)*.25*i+.012*Math.sin(i*5);for(let n of[f,1-f])for(let[r,i,l]of[[o,.006,CD(e.back,`#000000`,.25)],[o,0,t.color],[c,0,t.color]])r&&(r.fillStyle=l,r.beginPath(),r.ellipse(a*512,d(n),(s+i)*512,(s+i)/u*384,0,0,7),r.fill())}else if(t.k===`under`){o.fillStyle=u(t.color);for(let e of[1,-1]){let n=n=>{let r=t.v+.022*Math.sin(n*15+1)-.05*rr.smoothstep(n,.55,.95)+.05*(1-rr.smoothstep(n,.02,.22));return e>0?r:1-r};o.beginPath(),o.moveTo(0,d(e>0?0:1));for(let e=0;e<=64;e++)o.lineTo(e*8,d(n(e/64)));o.lineTo(512,d(e>0?0:1)),o.fill()}}else if(t.k===`gills`){o.strokeStyle=u(t.color),o.lineWidth=3,o.lineCap=`round`;for(let e=0;e<t.n;e++)for(let n of[1,-1]){let r=(t.t+e*.022)*512,i=e=>d(n>0?e:1-e);o.beginPath(),o.moveTo(r,i(.2)),o.quadraticCurveTo(r+5,i(.25),r,i(.3)),o.stroke()}}else if(t.k===`patch`){let e=new G(u(t.color)).getStyle().replace(`rgb(`,``).replace(`)`,``);for(let n of[t.v,1-t.v]){o.save(),o.translate(t.t*512,d(n)),o.scale(t.rt*512,t.rv*384);let r=o.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,`rgba(${e},${t.a})`),r.addColorStop(.55,`rgba(${e},${t.a*.8})`),r.addColorStop(1,`rgba(${e},0)`),o.fillStyle=r,o.beginPath(),o.arc(0,0,1,0,7),o.fill(),o.restore()}}else if(t.k===`wedge`){o.fillStyle=u(t.color);for(let e of[.25,.75])o.beginPath(),o.moveTo(t.t*512,d(e)),o.lineTo(513,d(e-.2)),o.lineTo(513,d(e+.2)),o.fill()}else if(t.k===`spine`){let e=t.t0*512,n=t.t1*512,r=d(.5),i=t.w*384;o.fillStyle=u(t.color),o.beginPath();for(let t=0;t<=24;t++){let a=t/24;o.lineTo(e+(n-e)*a,r-i*Math.sin(Math.PI*a)**.6)}for(let t=24;t>=0;t--){let a=t/24;o.lineTo(e+(n-e)*a,r+i*Math.sin(Math.PI*a)**.6)}o.closePath(),o.fill()}else if(t.k===`saddle`)for(let e of[!0,!1]){let n=t=>e?t:1-t,r=(e,t,r,i,a)=>{o.fillStyle=a,o.beginPath(),o.ellipse(e*512,d(n(t)),r*512,i*384,0,0,Math.PI*2),o.fill()},i=e=>{let n=new md(e.map(([e,t,n])=>new W(e,t,n)));for(let e=0;e<=90;e++){let i=n.getPoint(e/90);r(i.x,i.y,i.z*.75,i.z*1.05,u(t.color))}};i([[.17,.365,.026],[.28,.41,.036],[.46,.425,.04],[.66,.4,.042],[.82,.335,.036],[.95,.27,.024]]),i([[.74,.36,.045],[.62,.3,.036],[.48,.275,.03],[.37,.285,.022],[.33,.315,.012]])}else if(t.k===`cap`){let e=t.t*512,n=d(.5),r=t.w*.7*512*1.6;o.save(),o.translate(e,n),o.scale(1,46.08/r);let i=o.createRadialGradient(0,0,0,0,0,r),a=new G(u(t.color)),s=e=>`rgba(${a.r*255|0},${a.g*255|0},${a.b*255|0},${e})`;i.addColorStop(0,s(.9)),i.addColorStop(.5,s(.55)),i.addColorStop(1,s(0)),o.fillStyle=i,o.beginPath(),o.arc(0,0,r,0,Math.PI*2),o.fill(),o.restore()}else if(t.k===`lines`){o.strokeStyle=u(t.color),o.lineWidth=2.5,o.globalAlpha=.8;for(let e=0;e<t.n;e++){let n=t.from+(t.to-t.from)*e/Math.max(1,t.n-1);for(let e of[n,1-n])o.beginPath(),o.moveTo(122.88,d(e)),o.bezierCurveTo(256,d(e)+3,384,d(e)-3,496.64,d(e+(.5-e)*.25)),o.stroke()}o.globalAlpha=1}else t.k===`dot`&&(o.fillStyle=u(t.color),o.beginPath(),o.ellipse(t.t*512,d(t.v),t.r*512,t.r*v,0,0,Math.PI*2),o.fill());if(e.swim===`body`){let t=e.eyeT??.15,n=xE(e,t),r=Math.PI*(3*(n.h+n.w)-Math.sqrt((3*n.h+n.w)*(n.h+3*n.w))),i=Math.acos(-dD(e))/(2*Math.PI),a=e.eye*1.75;for(let n of[i,1-i]){o.save(),o.translate(t*512,d(n)),o.scale(a*512,a/r*384);let i=new G(CD(e.back,`#1a0f1c`,.6)),s=`${i.r*255|0},${i.g*255|0},${i.b*255|0}`,c=o.createRadialGradient(0,0,.5,0,0,1);c.addColorStop(0,`rgba(${s},0.34)`),c.addColorStop(1,`rgba(${s},0)`),o.fillStyle=c,o.beginPath(),o.arc(0,0,1,0,7),o.fill(),o.restore()}}if(e.swim===`body`){let t=new G(CD(e.back,`#1a0f1c`,.6)),n=`${t.r*255|0},${t.g*255|0},${t.b*255|0}`,r=(e,t,r,i,a)=>{o.save(),o.translate(e*512,d(t)),o.scale(r*512,i*384);let s=o.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,`rgba(${n},${a})`),s.addColorStop(1,`rgba(${n},0)`),o.fillStyle=s,o.beginPath(),o.arc(0,0,1,0,7),o.fill(),o.restore()};for(let t of[e.dorsal,e.dorsal2])t&&r((t.t0+t.t1)/2,.5,(t.t1-t.t0)*.62,.05,.34);if(e.anal)for(let t of[0,1])r((e.anal.t0+e.anal.t1)/2,t,(e.anal.t1-e.anal.t0)*.62,.05,.26);if(e.pectoral>0&&!e.wings)for(let e of[.21,.79])r(.325,e,.06,.06,.32)}if(e.swim===`body`&&e.trait.k!==`wild`&&e.id!==`dorado`)for(let e of[.22,.78]){let t=102.4,n=d(e),r=25.6,i=o.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`rgba(255,105,140,0.3)`),i.addColorStop(1,`rgba(255,105,140,0)`),o.fillStyle=i,o.beginPath(),o.ellipse(t,n,r,r*.7,0,0,Math.PI*2),o.fill()}{let n=SD(e.id.length*977+t),r=new G(CD(e.back,`#1a1030`,.35)),i=`${r.r*255|0},${r.g*255|0},${r.b*255|0}`;for(let e=0;e<700;e++){let e=133.12+n()*.7*512,t=.17+.66*n(),r=d(t),a=1-Math.abs(t-.5)*2,s=n()<.35+.4*a,c=.02+.045*n();o.fillStyle=s?`rgba(${i},${c*1.6})`:`rgba(255,252,240,${c*.8})`,o.beginPath(),o.ellipse(e,r,.6+n()*1.5,.5+n()*1.1,0,0,7),o.fill()}}if(t===0){for(let e of[.27,.5,.73]){let t=o.createLinearGradient(92.16,0,486.4,0);t.addColorStop(0,`rgba(40,45,55,0)`),t.addColorStop(.15,`rgba(40,45,55,0.2)`),t.addColorStop(1,`rgba(40,45,55,0.1)`),o.strokeStyle=t,o.lineWidth=e===.5?2.2:1.6,o.beginPath(),o.moveTo(92.16,d(e)),o.lineTo(486.4,d(e+(.5-e)*.3)),o.stroke()}for(let e of[.08,.92]){let t=184.32,n=d(e),r=o.createRadialGradient(t,n,0,t,n,51.2);r.addColorStop(0,`rgba(235,240,245,0.75)`),r.addColorStop(1,`rgba(235,240,245,0)`),o.fillStyle=r,o.beginPath(),o.ellipse(t,n,51.2,23.04,0,0,7),o.fill()}}if(e.id===`ray`)for(let e of[.25,.75]){let t=d(e),n=.05*384,r=o.createLinearGradient(0,t-n,0,t+n);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.5,`rgba(255,214,150,0.35)`),r.addColorStop(1,`rgba(0,0,0,0)`),o.fillStyle=r,o.fillRect(0,t-n,512,2*n)}if(e.id===`puffer`){let e=Math.round(_*46);o.fillStyle=`rgba(255,247,214,0.4)`;for(let t=6;t<41.4;t++)for(let n=0;n<e;n++)Math.abs((n+.5)/e-.5)<.31||(o.beginPath(),o.arc((t+.5)/46*512,384*((n+.5+t%2*.5)/e),1.6,0,7),o.fill())}let y=(t,n,r,i,a,s)=>{e.fin.alpha&&(o.clearRect(0,t,405.36,n-t),o.globalAlpha=e.fin.alpha);let c=o.createLinearGradient(0,0,cE*512,0);if(c.addColorStop(0,u(CD(e.side,r,.15))),c.addColorStop(.2,u(r)),c.addColorStop(.85,u(i)),a&&e.fin.band&&(c.addColorStop(.8,u(i)),c.addColorStop(.82,u(e.fin.band)),c.addColorStop(.87,u(e.fin.band))),a?(c.addColorStop(.88,u(a)),c.addColorStop(1,u(a))):c.addColorStop(1,u(i)),o.fillStyle=c,o.fillRect(0,t,405.36,n-t),s){o.fillStyle=u(s);let e=(n-t)*.17;o.fillRect(0,t,405.36,e),o.fillRect(0,n-e,405.36,e)}if(e.fin.dots){let r=SD(5);o.fillStyle=e.fin.dots;for(let e=0;e<4;e++)for(let i=0;i<9;i++)o.beginPath(),o.ellipse(110+e*62+10*Math.sin(i*.7)+5*r(),t+(i+.5)/9*(n-t),9-e,1.7,0,0,7),o.fill()}o.globalAlpha=1,o.strokeStyle=`rgba(0,0,0,0.11)`,o.lineWidth=1.4;let l=CE(e);if(l)for(let e=0;e<=l;e++){let r=t+(n-t)*e/l;o.beginPath(),o.moveTo(4,r),o.lineTo(cE*512*.97,r),o.stroke()}};y(398,446,e.fin.color,e.fin.tip,e.fin.rim),y(450,498,e.caudal.color??e.fin.color,e.caudal.color?CD(e.caudal.color,`#ffffff`,.12):e.fin.tip,e.caudal.color?void 0:e.fin.rim,e.caudal.edge),e.whip&&(o.fillStyle=u(e.fin.color),o.fillRect(0,450,405.36,48),o.fillStyle=u(`#22b4ff`),o.fillRect(0,455,405.36,9),o.fillRect(0,484,405.36,9));let b=lE.u*512,x=(1-lE.v)*512,S=lE.r*512;o.fillStyle=u(e.lidColor??CD(e.back,e.side,.45)),o.fillRect(b-S-6,x-S-6,2*S+12,2*S+12),o.fillStyle=CD(e.lidColor??e.back,`#1a0f1c`,.62),o.beginPath(),o.arc(b,x,S*.86,0,7),o.fill(),o.fillStyle=e.iris?e.iris:e.id===`dorado`?`#e8b92c`:e.id===`clown`?`#ff8a2a`:e.id===`tang`?`#2b2f45`:e.id===`parrot`?`#ff8a3c`:e.id===`cuda`||e.id===`sailfish`||e.id===`flyer`?`#dfe9ee`:`#c7a24a`,o.beginPath(),o.arc(b,x,S*.79,0,7),o.fill();{let e=o.createLinearGradient(0,x-S*.8,0,x+S*.8);e.addColorStop(0,`rgba(20,8,20,0.42)`),e.addColorStop(.5,`rgba(20,8,20,0)`),e.addColorStop(1,`rgba(255,255,255,0.4)`),o.fillStyle=e,o.beginPath(),o.arc(b,x,S*.79,0,7),o.fill()}if(o.fillStyle=`#0d0d10`,o.beginPath(),o.arc(b,x,S*.54,0,7),o.fill(),o.fillStyle=`#5a2418`,o.fillRect(410,402,18,10),o.fillStyle=CD(u(e.side),`#fff3c4`,.75),o.fillRect(410,416,18,10),o.fillStyle=e.lips??e.beak??e.pout??(e.swim===`horse`?`#ffc14a`:`#ffffff`),o.fillRect(410,430,16,10),e.lure)for(let t of[o,c])t&&(t.fillStyle=e.lure,t.fillRect(410,444,15,16));if(o.fillStyle=`#ffffff`,o.beginPath(),o.arc(b+S*.22,x-S*.28,S*.23,0,7),o.fill(),o.beginPath(),o.arc(b-S*.24,x+S*.26,S*.1,0,7),o.fill(),o.globalCompositeOperation=`saturation`,o.fillStyle=`hsl(0,100%,50%)`,o.globalAlpha=.1,o.fillRect(0,0,512,392),o.fillRect(0,398,405.36,100),o.globalCompositeOperation=`source-over`,o.globalAlpha=1,n){o.globalCompositeOperation=`saturation`,o.fillStyle=`hsl(0,100%,50%)`,o.globalAlpha=.3,o.fillRect(0,0,512,392),o.fillRect(0,398,405.36,100),o.globalCompositeOperation=`source-over`,o.globalAlpha=1;let e=SD(99);for(let t=0;t<50;t++){let t=e()*512,n=e()<.85?e()*384:398+e()*100,r=.8+e()*1.8;n>384&&t>cE*512||(o.fillStyle=e()<.5?`rgba(255,255,255,0.9)`:`rgba(255,236,170,0.9)`,o.beginPath(),o.arc(t,n,r,0,7),o.fill())}}return{map:a,glow:s}}function TD(e,t,n,r){if(e<=0||e>=t+n+r)return 0;let i=e<t?e/t:e<=t+n?1:1-(e-t-n)/r;return i*i*(3-2*i)}var ED=new Map,eO=new Map;function tO(e,t){let n=`${e.id}|${t}`,r=eO.get(n);if(r)return r;let{h:i,w:a}=u7(e,.5),o=Math.PI*(3*(i+a)-Math.sqrt((3*i+a)*(i+3*a))),s=_E[e.id]??0,c=(vE[e.id]??0)*4,l=e.swim===`body`;return r=new Su(rE({scales:s,scalesV:Math.max(1,Math.round(o*s*1.15)),bumps:c,bumpsV:Math.max(1,Math.round(o*c)),gill:{t:.245,k:!l||e.marks.some(e=>e.k===`gills`)?0:e.puff?.35:1},line:!!s,nostril:l&&!e.beak&&!e.bill,rays:e.fin.sharp?0:CE(e),bodyH:384,fins:[[398,446],[450,498]],finW:Math.round(cE*512)+6},t)),r.anisotropy=4,eO.set(n,r),r}var nO=new Map,rO=`uniform float uFT,uSwim,uPhase,uFreq,uPuff,uJab,uLash,uSpk,uTurn,uFin,uPhOff,uFrom,uBlink;uniform vec4 uWave,uPec;uniform vec3 uMed;
attribute vec3 aOff,aFin;varying vec3 vObjN,vWN;
vec2 rot(vec2 a,float g){float c=cos(g),s=sin(g);return vec2(a.x*c-a.y*s,a.x*s+a.y*c);}
float swayAmp(float s){return uSwim*(uWave.x+uWave.y*pow(max(0.,(s-uFrom)/(1.-uFrom)),uWave.z));}

float spineZ(float s,float ph){return swayAmp(s)*sin(ph-s*uWave.w)+uTurn*(.26*s*s-.05*max(0.,.5-s));}
`,iO={x:.045,y:-.08,r:.42};function aO(e,t,n){let r=e=>`abs(kd-${e}.)<.5`,i=e.swim===`body`?aD(e,t):null,a=(e,t,n)=>{let r=new W(e,t,n).applyQuaternion(i.q);return`vec3(${r.x.toFixed(4)},${r.y.toFixed(4)},${r.z.toFixed(4)})`},o=`
if(${r(TE.pec)}){

float pw=uFT*uPec.z+uPhase*1.7+(sd<0.?3.1416*uPec.w:0.)-1.2*fv-.6*fq,el=.4+.6*fv;
float fa=sd*min(1.,5.*uPec.x*uFin)*el*sin(pw),fr=sd*(min(.9,4.*uPec.y*uFin)*el*cos(pw)+.35*clamp(uFin-1.,0.,1.));
o.zy=rot(o.zy,fa);N.zy=rot(N.zy,fa);o.zx=rot(o.zx,fr);N.zx=rot(N.zx,fr);}
if(${r(TE.pelvic)}){float fa=sd*(.4+.6*fv)*(.14*uSwim*sin(ph-.9*fv)+1.5*uPec.x*uFin*sin(uFT*uPec.z*.5+uPhase-fv));o.zy=rot(o.zy,fa);N.zy=rot(N.zy,fa);}
if(${r(TE.dorsal)}||${r(TE.anal)}){

float s0=.5-b.x,fa=(min(.8,uMed.x*8.)*sin(uFT*uMed.z-s0*uMed.y*3.-fv*.9)-min(.5,3.5*swayAmp(s0))*cos(ph-s0*uWave.w-fv*.5))*fv*(${r(TE.anal)}?${e.trait.k===`puff`?`1.`:`-1.`}:1.);
o.yz=rot(o.yz,fa);N.yz=rot(N.yz,fa);}`,s=e.trait.k===`puff`?`
{float s=.5-b.x,w=uPuff*smoothstep(.02,.32,s)*(1.-smoothstep(.54,.82,s))*(1.-.62*smoothstep(-.03,.25,b.y));
vec3 C=vec3(${iO.x},${iO.y},0.),u=normalize(b-C);
b=mix(b,C+u*${iO.r}*(kd>6.5?.88:kd>.5&&kd<5.5?.96:1.),w);
if(kd<.5)N=normalize(mix(N,u,min(1.,w)));
if(${r(TE.spike)}){float e=smoothstep(.35,.9,uPuff)*uSpk;o=mix(o,u*length(o),min(1.,w)*fv)*e*mix(1.,${(1/gD).toFixed(2)},fv);o.x-=(1.-e)*.03*fv;N=normalize(mix(N,u,.5));}}`:``,c=e.swim===`wings`?`

P=b+o;
{float s=clamp(.5-P.x,0.,1.8),e=clamp(abs(P.z)/${n},0.,1.),A=uSwim*uWave.y,g=ph-s*uWave.w-e*1.6,pe=pow(e,uWave.z);
float yx=A*pe*cos(g)*uWave.w,yz=A*(uWave.z*pow(max(e,1e-3),uWave.z-1.)*sin(g)-1.6*pe*cos(g))*sign(P.z)/${n};
P.y+=A*pe*sin(g);P.z+=uSwim*.04*s*s*sin(ph*.7-s*2.5);N=normalize(vec3(N.x-N.y*yx,N.y,N.z-N.y*yz));}`:e.swim===`horse`?`
if(${r(TE.dorsal)}){float fa=min(.9,uMed.x*7.)*uFin*fv*sin(uFT*uMed.z+b.y*uMed.y-fv);o.xz=rot(o.xz,fa);N.xz=rot(N.xz,fa);}
P=b+o;
{float hq=clamp(.45-P.y,0.,1.);P.z+=uSwim*uWave.y*hq*hq*sin(ph-hq*uWave.w);P.x+=uSwim*.055*hq*hq*sin(ph-hq*2.);P.z+=uTurn*.12*hq*hq;} `:`

if(kd<.5)b.z*=1.+.05*exp(-pow((.5-b.x-.24)/.055,2.))*sin(uFT*3.1+uPhase*2.);

{float s=clamp(.5-b.x,0.,1.8),lag=${r(TE.tail)}?fv*(.35+.6*(1.-fq*fq)):0.,f0=spineZ(s,ph-lag),d=(spineZ(s+.01,ph-lag)-f0)*100.;
vec3 Tn=normalize(vec3(1.,0.,-d)),Ln=normalize(vec3(d,0.,1.));
P=vec3(b.x,b.y+o.y,f0)+Ln*(b.z+o.z)+Tn*o.x;N=Tn*N.x+vec3(0.,N.y,0.)+Ln*N.z;}`;return`vec3 objectNormal,P,N=normal,o=aOff,b=position-aOff;
float kd=aFin.x,fv=aFin.y,fq=aFin.z,sd=b.z<0.?-1.:1.,ph=uFT*uFreq+uPhase+uPhOff;
b.yz*=1.+.012*sin(uFT*2.6+uPhase);${s}
${e.swim===`body`?`if(${r(TE.lid)}){

float th=fv*${uD(e).toFixed(3)}*(1.+${(Math.PI*.76/uD(e)-1).toFixed(3)}*uBlink),az=fq*6.28318,r=${(i.r*lD).toFixed(4)};
vec3 e=vec3(-cos(az)*sin(th),cos(th),sin(az)*sin(th)),X=${a(1,0,0)},Y=${a(0,1,0)},Z=${a(0,0,1)};
o=r*(X*e.x+Y*e.y+Z*e.z*${.6900000000000001.toFixed(2)});N=normalize(X*e.x+Y*e.y+Z*e.z);o.z*=sd;N.z*=sd;}`:``}
${e.swim===`horse`?`if(${r(TE.eye)})o.y*=1.-.9*uBlink;`:``}
${e.lure?`if(${r(TE.lure)}){o.yz=rot(o.yz,.3*fv*sin(uFT*1.7+uPhase-fv*.9));o.xy=rot(o.xy,.12*fv*sin(uFT*2.3+uPhase));}`:``}
${e.swim===`body`||e.swim===`wings`?o:``}${c}
${e.whip?`if(P.x<-.5&&kd<.5){float W=${e.whip.toFixed(3)},wq=clamp((-.5-P.x)/W,0.,1.),d=wq*W,k=uJab*3.3/W,an=d*k;
if(k>.001){P.x=-.5-sin(an)/k;P.y+=(1.-cos(an))/k;}
P.z+=uLash*W*.5*pow(wq,1.3)*sin(uFT*24.-wq*7.);}`:``}
objectNormal=normalize(N);`}function oO(e,t,n,r){let i=o7(e),a=`${e}|${t}|${!!r.lite}`,o=ED.get(a);o||ED.set(a,o=xD(i,t,r.lite));let s=i.trait.k===`maze`?1+(r.seed??0)%12:1,c=`${e}|${t}|${n}|${s}|${r.lite?1:2}`,l=nO.get(c);if(!l){let e=wD(i,t,n,s,r.lite?1:2),a=e=>{let t=new Su(e);return t.colorSpace=Ct,t.anisotropy=4,t};l={map:a(e.map),glow:e.glow?a(e.glow):null},nO.set(c,l)}let u=i.puff?.[t]??0,d=wT[e],f={uWave:{value:new Sr(d.wave.head,d.wave.tail,d.wave.pow,d.wave.k)},uFrom:{value:d.wave.from},uMed:{value:new W(d.med.a,d.med.k,d.med.f)},uPec:{value:new Sr(d.pec.up,d.pec.row,d.pec.f,d.pec.alt)},uSwim:{value:1},uPhase:{value:Math.random()*6.28},uFreq:{value:d.wave.f},uShine:{value:+!!n},uTurn:{value:0},uFin:{value:1},uPhOff:{value:0},uPuff:{value:u},uJab:{value:0},uLash:{value:0},uSpk:{value:0},uFlash:{value:0},uRimC:{value:new G(i.side).lerp(new G(`#ffffff`),.35).multiplyScalar(.4)},uLine:{value:new G(uE[i.id]??`#1a2a3a`)},uBlink:{value:0},uNight:{value:0}},p=new cm({map:l.map,side:2,roughness:.48,metalness:i.metal??0,clearcoat:n?.5:.4,clearcoatRoughness:.22,envMapIntensity:.35,specularIntensity:.6,...l.glow?{emissiveMap:l.glow,emissive:new G(`#ffffff`),emissiveIntensity:.5}:{},normalMap:tO(i,r.lite?1:2),normalScale:new U(1,1).multiplyScalar(vE[i.id]?.45:.9)});n&&Object.assign(p,{iridescence:.35,iridescenceIOR:1.45,iridescenceThicknessMinimum:250,iridescenceThicknessMaximum:500}),(t===0||i.fin.alpha)&&Object.assign(p,{transparent:!0,opacity:t===0?.93:1});let m=u7(i,.5).w.toFixed(3),h=r.under??0;p.onBeforeCompile=e=>{Object.assign(e.uniforms,{uFT:r.time,...f}),e.vertexShader=rO+e.vertexShader.replace(`#include <beginnormal_vertex>`,aO(i,t,m)).replace(`#include <begin_vertex>`,`vec3 transformed=P;
vObjN=objectNormal;vWN=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
float fin=step(vMapUv.y,.245)*step(vMapUv.x,.8);metalnessFactor*=1.-fin;roughnessFactor=mix(roughnessFactor,.7,fin);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=(1.-fin*.9)*mix(.2,1.,smoothstep(.03,.3,dot(diffuseColor.rgb,vec3(.3,.59,.11))));
#endif`).replace(`#include <normal_fragment_maps>`,`float cav=1.;
`+d_.normal_fragment_maps.replace(`vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;`,`vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz;cav=mapN.z*1.25;mapN.xy=mapN.xy*2.-1.;mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));mapN.xy*=mix(vec2(1.),vec2(1.,6.),fin);`)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{float ndv=clamp(abs(dot(mix(nonPerturbedNormal,normal,.25),normalize(vViewPosition))),0.,1.),ed=1.-ndv;


vec3 tone=mix(vec3(1.),uLine/max(.001,max(uLine.r,max(uLine.g,uLine.b))),.3);
float sh=mix(.7,1.,smoothstep(.1,.7,ndv))*mix(.9,1.05,smoothstep(-.7,.6,vObjN.y));
diffuseColor.rgb*=mix(vec3(1.),mix(tone,vec3(1.),smoothstep(.55,1.,sh))*sh,1.-fin);
float ln=smoothstep(.82,.95,ed)*.7*(1.-fin)*(1.-smoothstep(.86,.93,vMapUv.x));
diffuseColor.rgb=mix(diffuseColor.rgb,uLine,ln);

totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*1.05*pow(ed,3.)*(1.-fin)*(1.-ln);
totalEmissiveRadiance+=vec3(.22)*pow(ed,4.)*smoothstep(0.,.6,vWN.y);

vec3 rw=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
totalEmissiveRadiance+=vec3(.82,.97,1.)*(smoothstep(.62,.98,rw.y)*${((i.sheen??.16)*.5).toFixed(3)}+.05*smoothstep(.1,.7,rw.y))*(1.-fin*.8);
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.55,.95,.92)*.2*smoothstep(.1,-.9,vWN.y);}
diffuseColor.rgb*=cav;
${_E[i.id]?`
{float gl=pow(max(0.,sin(uFT*1.7+uPhase-floor(vMapUv.x*${(_E[i.id]??0)*2}.)*.55)),10.)*smoothstep(.98,1.08,cav)*smoothstep(.3,.4,vMapUv.x)*step(.25,vMapUv.y);
totalEmissiveRadiance+=(diffuseColor.rgb*.6+vec3(.25))*gl*.35*smoothstep(-.2,.6,vWN.y);}`:``}
totalEmissiveRadiance+=diffuseColor.rgb*fin*.25;

totalEmissiveRadiance+=diffuseColor.rgb*uNight*${i.swim===`wings`?`.12`:`.3`}*(1.-.6*smoothstep(.35,.8,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b))));

totalEmissiveRadiance+=vec3(1.,.95,.82)*uFlash*.75*step(.25,vMapUv.y)*(1.-fin)*smoothstep(.1,.8,vWN.y);
totalEmissiveRadiance+=diffuseColor.rgb*fin*.3*uShine;
${i.id===`clown`?`
{float wb=smoothstep(.72,.9,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))*(1.-fin),ed=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
vec3 pearl=.55+.45*cos(6.283*(ed*1.3+uFT*.12+uPhase+vec3(0.,.33,.67)));
totalEmissiveRadiance+=mix(vec3(1.),pearl,.6)*wb*uShine*(.22+.12*sin(uFT*2.+uPhase));}`:``}
${i.trait.k===`glint`?`{float gx=vMapUv.x-(fract(uFT*.2+uPhase*.16)*1.8-.4);totalEmissiveRadiance+=vec3(1.,.78,.3)*exp(-gx*gx*140.)*step(.25,vMapUv.y)*.9;}`:``}`),e.fragmentShader=`uniform float uFT,uPhase,uFlash,uShine,uNight;uniform vec3 uRimC,uLine;varying vec3 vObjN,vWN;
`+e.fragmentShader,h>0&&y4(e,h,.5,`if(wp.y<0.){float am=.006+.02*min(1.,-wp.y/1.2);wp.x+=am*sin(wp.z*9.+wp.y*11.+uT*2.1);wp.z+=am*cos(wp.x*8.+wp.y*9.-uT*1.8);}`,!0)},p.customProgramCacheKey=()=>`fish-${i.id}-${t}-${h}`;let g=new xc(o,p);g.scale.setScalar(i.L*c7[t]),g.castShadow=!0,n&&g.add(pO(i,r.time)),i.lure&&g.add(fO(i,t,f));let _=new ta;_.add(g);let v=dO(i,t,n,g,p,f,u),y=3+f.uPhase.value*7.31%3;return{root:_,mesh:g,update:e=>{let t=(e+f.uPhase.value*3)%y;f.uBlink.value=t<.15?Math.sin(t/.15*Math.PI):0,v(e)},sp:i,stage:t,shiny:n,u:f,mat:p,puff0:u,dispose:()=>{p.dispose(),g.traverse(e=>{if(e===g)return;let t=e;e instanceof nc||t.geometry?.dispose();for(let e of[].concat(t.material??[]))e.map?.dispose(),e.dispose()})}}}var sO=8;function cO(e,t=256,n=200){let r=document.createElement(`canvas`);r.width=t,r.height=n,e(r.getContext(`2d`));let i=new Su(r);return i.colorSpace=Ct,i}function lO(){return cO(e=>{e.font=`900 118px system-ui, -apple-system, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`rgba(255,255,255,0.92)`;for(let[t,n,r]of[[64,72,50],[34,84,30],[94,84,30],[46,48,30],[84,50,30]])e.beginPath(),e.arc(t,n,r,0,7),e.fill();e.lineWidth=12,e.strokeStyle=`rgba(120,70,0,0.55)`,e.strokeText(`?`,64,70),e.fillStyle=`#ffd21f`,e.fillText(`?`,64,70)},128,140)}function uO(){return cO(e=>{e.translate(64,64),e.fillStyle=`#ffffff`,e.beginPath();for(let t=0;t<16;t++){let n=t%2?22:60,r=t/16*Math.PI*2;e.lineTo(Math.cos(r)*n,Math.sin(r)*n)}e.fill(),e.fillStyle=`#ffe46b`,e.beginPath(),e.arc(0,0,18,0,7),e.fill()},128,128)}function dO(e,t,n,r,i,a,o){let s=a.uPhase.value,c=(e,t=sO)=>((e+a.uPhase.value*1.3)%t+t)%t,l=[];if((e.trait.k===`glow`||e.trait.k===`lamp`)&&l.push(e=>i.emissiveIntensity=.45+.35*Math.sin(e*1.6+s)),t===2&&e.trait.k===`puff`){a.uSpk.value=n?1:.7;let e=n?1.12:1;l.push(t=>{let n=TD(c(t),.4,1.8,.7);a.uPuff.value=o+(e-o)*n,a.uSwim.value*=1-.7*n})}if(t===2&&e.id===`ray`){let t=n?new nc(new hs({map:uO(),transparent:!0,depthWrite:!1})):null;t&&(t.position.set(-.5-(e.whip??.7)*.9,.05,0),r.add(t));let i=n?5:8;l.push(e=>{let n=c(e,i),o=TD(n,.45,.3,.12);if(a.uJab.value=o*(1+(n>.45&&n<.75?.05*Math.sin(n*60):0)),a.uLash.value=n>.8?Math.max(0,1-(n-.8)/.7):0,t){let e=n>.82?Math.max(0,1-(n-.82)/.4):0;t.visible=e>.01;let r=.12+.25*(1-e);t.scale.set(r,r,1),t.material.opacity=e}r.rotation.z=-.1*o+(n>.8&&n<1?.08:0)})}if(t!==2||!n)return e=>l.forEach(t=>t(e));if(e.id===`clown`&&l.push(e=>{let t=TD(c(e,6),.15,.9,.25);r.rotation.y=.14*t*Math.sin(e*26+s),r.rotation.x=.06*t*Math.sin(e*19+s),a.uFin.value=1+1.5*t,a.uSwim.value*=1-.6*t}),e.id===`dorado`&&l.push(e=>{let t=TD(c(e,7),.35,.45,.55);r.rotation.x=1.05*t,a.uFlash.value=t*t}),e.id===`tang`){let t=new cm({color:`#ffffff`,roughness:.05,transparent:!0,opacity:.45,clearcoat:1}),n=[.014,.022].map(e=>{let n=new xc(new xp(e,12,8),t);return r.add(n),n}),i=new nc(new hs({map:lO(),transparent:!0,depthWrite:!1}));r.add(i);let{h:o}=xE(e,.2);l.push(e=>{let t=c(e,10),s=TD(t,.6,3.6,.8);n.forEach((e,n)=>{let r=Math.min(1,Math.max(0,(t-.3-n*.35)/1.1));e.visible=s>.01&&r>0,e.position.set(.4-.04*r-n*.02,o+.02+.12*r+n*.04,.06)});let l=TD(t-1.3,.25,2.9,.4),u=1+.25*Math.max(0,1-Math.abs(t-1.45)/.15);i.visible=l>.01,i.position.set(.3,o+.3+.015*Math.sin(e*3),.06),i.scale.set(.3*l*u,.33*l*u,1),i.material.opacity=l,r.rotation.y=.35*Math.sin(e*1.3)*s,r.rotation.z=.08*s,a.uSwim.value*=1-.7*s})}return e=>l.forEach(t=>t(e))}function fO(e,t,n){let r=new nc(new hs({map:cO(e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.3,`rgba(255,255,255,0.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)},128,128),color:e.lure,transparent:!0,depthWrite:!1})),i=xE(e,.16,t);return r.position.set(.535,i.y+i.h+.1,0),r.renderOrder=4,r.onBeforeRender=()=>{r.material.opacity=.6+.4*n.uNight.value},r.scale.setScalar(.34),r}function pO(e,t){let n=new Float32Array(12),r=new Float32Array(4),i=SD(7);for(let t=0;t<4;t++){let a=.1+.8*i(),{h:o,w:s}=u7(e,a),c=i()*6.28;n.set([.5-a,Math.cos(c)*o*1.35,Math.sin(c)*s*1.35+(i()-.5)*.05],t*3),r[t]=i()}let a=new is;return a.setAttribute(`position`,new _o(n,3)),a.setAttribute(`aSeed`,new _o(r,1)),new yu(a,new am({uniforms:{uT:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uT;attribute float aSeed;varying float vA;void main(){vA=pow(max(0.,sin(uT*2.6+aSeed*40.)),8.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(14.+20.*vA)*(300./-mv.z)*.1;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying float vA;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);float star=max(0.,1.-abs(q.x)*14.)*max(0.,1.-abs(q.y)*2.5)+max(0.,1.-abs(q.y)*14.)*max(0.,1.-abs(q.x)*2.5);float a=((1.-smoothstep(.0,.5,d))*.6+star)*vA;gl_FragColor=vec4(vec3(1.,.97,.9)*a,a);}`}))}var mO={piles:[0,.55],planks:[.4,1.5],drop:.3,things:[1.45,1.8]},hO={back:.24,go:.34,fly:.62},gO={up:.55,hang:.55},_O=2.1,vO=9,yO=15,bO=.82,xO=class{pts;r;side;mesh;pos;nor;t=new W;a=new W;b=new W;up=new W(.3,.2,1).normalize();constructor(e,t,n,r=5){this.pts=e,this.r=t,this.side=r;let i=new is,a=e.length,o=[];this.pos=new _o(new Float32Array(a*r*3),3),this.nor=new _o(new Float32Array(a*r*3),3),i.setAttribute(`position`,this.pos),i.setAttribute(`normal`,this.nor);for(let e=0;e+1<a;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r;o.push(n,n+r,i,i,n+r,i+r)}i.setIndex(o),this.mesh=new xc(i,n),this.mesh.frustumCulled=!1,this.mesh.userData.live=!0}update(){let{pts:e,side:t,t:n,a:r,b:i}=this;e.forEach((a,o)=>{n.subVectors(e[Math.min(e.length-1,o+1)],e[Math.max(0,o-1)]).normalize(),r.crossVectors(n,this.up).normalize(),i.crossVectors(n,r);let s=this.r(o/(e.length-1));for(let e=0;e<t;e++){let n=Math.cos(e/t*6.283),c=Math.sin(e/t*6.283),l=r.x*n+i.x*c,u=r.y*n+i.y*c,d=r.z*n+i.z*c;this.pos.setXYZ(o*t+e,a.x+l*s,a.y+u*s,a.z+d*s),this.nor.setXYZ(o*t+e,l,u,d)}}),this.pos.needsUpdate=this.nor.needsUpdate=!0}};function SO(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);return t.filter=`blur(5px)`,t.fillStyle=`#fff`,t.beginPath(),t.moveTo(236,64),t.bezierCurveTo(214,30,150,34,78,58),t.lineTo(26,30),t.quadraticCurveTo(44,64,26,98),t.lineTo(78,70),t.bezierCurveTo(150,94,214,98,236,64),t.fill(),t.beginPath(),t.moveTo(176,40),t.lineTo(136,14),t.lineTo(142,46),t.moveTo(176,88),t.lineTo(136,114),t.lineTo(142,82),t.fill(),new Su(e)}async function CO(e,t){let{S:n,R:i,anim:a,env:o}=e,{J:l,layPlanks:d,pileA:f,underM:m,lampM:h,poolG:g,poolM:_,nightOnly:v,splashAt:y,ripple:b}=t,x=new ta,S=new ta,C=new ta;x.visible=!1,n.add(x),x.add(C,S);let w=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233+4.7)*43758.5453;return n-Math.floor(n)},T=[],E=[],D=i5,O=0,k=e=>{x.add(X(new Eu(e.x1-e.x0-.14,.1,e.z1-e.z0-.14),m,(e.x0+e.x1)/2,D-.1,(e.z0+e.z1)/2));for(let t=.01;t<e.x1-e.x0-.08;){let n=Math.min(.17+w(++O,1)*.1,e.x1-e.x0-t),r=e.z1-e.z0+.015+w(O,2)*.065;T.push(Q(e.x0+t+n/2,D-.025+(w(O,3)-.5)*.008,(e.z0+e.z1)/2+(w(O,4)-.5)*.045,r,1,n/.22,Math.PI/2,(w(O,5)-.5)*.02,0)),E.push(new G(1,1,1).multiplyScalar(w(O,6)<.12?.86:.91+w(O,6)*.09)),t+=n+.018}};k(n5),k(r5);let A=d(T,E,x).map(e=>(e.userData.live=!0,e.frustumCulled=!1,{im:e,base:Array.from({length:e.count},(t,n)=>{let r=new ei;return e.getMatrixAt(n,r),r})})),j=x.children.filter(e=>e!==C&&e!==S&&!A.some(t=>t.im===e)),M=[],N=(e,t,n)=>{let r=sb(e,t),i=D-.14;if(r>D-.3)return;let a=.7+w(n,7)*.2;M.push(f?Q(e,i,t,a,1,a,n*2.4):Q(e,(i+r)/2,t,1,i-r,1))};[-4,-2.45].forEach((e,t)=>{N(e,n5.z0+.2,t*2),N(e,n5.z1-.2,t*2+1)}),[r5.x0+.2,r5.x1-.22].forEach((e,t)=>{N(e,r5.z0+.22,6+t*2),N(e,r5.z1-.22,7+t*2)}),C.add(f?Z(f.geometry,f.material,M):Z(new td(.1,.11,1,8),m,M));let ee=r5.x0+.16,P=r5.z0+.14,te=new W(ee+.32,D+1.38,P);l&&S.add(Z(l.lantern.geometry,l.lantern.material,[Q(ee,D,P)])),S.add(X(new td(.055,.055,.17,8),h,te.x,te.y,te.z,!1));let ne=SC([te],.75,.75),F=X(g,_,.1,D+.012,13.9,!1);F.scale.set(3,1,2.6),F.renderOrder=6,S.add(ne,F),v.push(ne,F);let[re,I,L]=await Promise.all([`pen-bucket`,`drift-b`,`bottle-a`].map(e=>tC(e).catch(()=>null)));re&&S.add(iC(re,.02,D,14.5,{rotY:.9}));let R=new W(.74,D+.42,14.32),ie=Y(`#6d4a2c`),ae=X(new td(.045,.055,.5,8),ie,R.x-.03,D+.22,R.z);ae.rotation.z=-.25,S.add(ae);let oe=()=>new W,se=new xO(Array.from({length:vO},oe),e=>.036*(1-e)+.009,Y(`#b98a48`,{roughness:.6,emissive:new G(`#b98a48`),emissiveIntensity:0}),6),ce=new xO(Array.from({length:yO},oe),()=>.011,new sm({color:`#ffffff`,roughness:.8}),3);se.mesh.castShadow=ce.mesh.castShadow=!1;let le=X(new td(.075,.075,.07,12).rotateX(Math.PI/2),ie,0,0,0,!1),ue=new ta,z=e=>new xp(.12,16,8,0,Math.PI*2,e?0:Math.PI/2,Math.PI/2);ue.add(X(z(!0),Y(`#d8402c`,{roughness:.4}),0,0,0,!1),X(z(!1),Y(`#f2ead9`,{roughness:.5}),0,0,0,!1),X(new td(.014,.014,.2,6),ie,0,.19,0,!1),X(new xp(.03,8,6),Y(`#d8402c`),0,.3,0,!1)),ue.traverse(e=>{e.renderOrder=4;let t=e.material;t&&(t.transparent=!0)});let de=[[se.mesh.material,.16],[ce.mesh.material,.3]];ue.traverse(e=>{let t=e.material;t&&t!==ie&&(t.emissive=t.color.clone(),de.push([t,.5]))}),ce.mesh.material.emissive=new G(`#ffffff`),ce.mesh.renderOrder=4,ce.mesh.material.transparent=!0,S.add(se.mesh,ce.mesh,le,ue);let fe=SO(),pe=Array.from({length:4},()=>{let e=new xc(new vp(1,.5,10,1).rotateX(-Math.PI/2),new lc({map:fe,color:`#04283a`,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return e.renderOrder=3,e.visible=!1,e.frustumCulled=!1,e.userData.live=!0,n.add(e),{m:e,big:!1,seed:0,x:0,z:0,h:0,a:0,mode:`swim`,v:0}}),me=[[-.75,-1.75],[.85,1.05],[-.6,2.3],[.95,-.9]],he=[],ge=-1,_e=0,ve=!1,ye=(e,t,n)=>{let r=me[t],i=n*((.32+e.seed*.2)*(e.seed>.5?1:-1))+e.seed*40,a=.55+e.seed*.3;return[o5[0]+r[0]+Math.cos(i)*a,o5[1]+r[1]+Math.sin(i)*a*.9]},be=e=>e.big?1.85:1.12,xe=`idle`,Se=0,Ce=0,we=null,Te=!1,Ee=!1,et=new W,tt=new W,nt=new W,B=new W,rt=new W,it=new W,at={p:.72,vp:0,yaw:.1,bend:.06,vb:0},V=null,ot=!1,H=null,st=1,ct=null,lt=null,ut=!1,dt=0,ft=[0,0],pt=0,mt=1,ht=null,gt=-9,_t=0,vt=(e,t=null)=>{xe=e,Se=Ce,we=t},yt=()=>{let e=we;we=null,e?.()},bt=()=>{H&&=(n.remove(H.root),H.dispose(),null),ct=null},xt=()=>{lt&&=(n.remove(lt),null)},St=()=>{let e=new tf;e.moveTo(-.13,.3),e.lineTo(-.12,-.17),e.quadraticCurveTo(-.12,-.22,-.06,-.22),e.lineTo(.2,-.22),e.quadraticCurveTo(.29,-.2,.27,-.11),e.quadraticCurveTo(.2,-.05,.08,-.02),e.lineTo(.07,.3),e.closePath();let t=new pp(e,{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:3,curveSegments:8}).translate(.03,-.3,-.06),n=new ta;return n.add(X(t,Y(`#5d4634`,{roughness:.55}),0,0,0,!1),X(new Eu(.42,.05,.2),Y(`#33271f`),.1,-.55,0,!1),X(new td(.115,.115,.05,14),Y(`#7b624a`),0,0,0,!1)),n},Ct=()=>{let e=new ta,t=[Y(`#4f7f3a`,{side:2}),Y(`#6b9444`,{side:2})];for(let n=0;n<7;n++){let r=new vp(.075,.75,2,9),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=.5-i.getY(e)/.75;i.setXYZ(e,i.getX(e)*(1.15-t*.7)+Math.sin(t*7+n)*.05*t+(n-3)*.035*t,-t*(.5+n%4*.07),Math.cos(t*6+n*2)*.05*t)}r.computeVertexNormals();let a=X(r,t[n%2],0,0,0,!1);a.rotation.y=n*.9,e.add(a)}e.scale.setScalar(1.45);let n=new ta;return n.add(e),n},wt={},Tt=e=>{if(wt[e])return wt[e];let t=new ta,n=e===`stick`?I:e===`bottle`?L:null;if(n){let r=iC(n,0,-.42,0,{scale:e===`stick`?.75:1.5});r.rotation.z=e===`stick`?1.25:.5,t.add(r)}else t.add(e===`boot`?St():Ct());return wt[e]=t},Et=(e,t)=>{bt(),H=oO(e,2,!1,{time:hC,under:.15,lite:!0}),st=bO*(t?c.sea.big.len:1),H.root.scale.setScalar(st),H.root.rotation.order=`YXZ`,H.root.position.set(o5[0],-4,o5[1]),H.root.traverse(e=>{e.castShadow=!1,e.frustumCulled=!1;let t=e.material;if(t){e.renderOrder=e instanceof xc?3:4;for(let e of Array.isArray(t)?t:[t])e.transparent=!0}}),n.add(H.root)},en=!1,tn=-1,nn=new ei,rn=new ei().makeScale(0,0,0),an=e=>{C.position.y=-1.6*(1-r(u(e,...mO.piles)));for(let t of j)t.visible=e>mO.planks[1]-.1;for(let{im:t,base:n}of A)n.forEach((n,r)=>{let i=mO.planks[0]+(n.elements[12]-n5.x0)/(r5.x1-n5.x0)*(mO.planks[1]-mO.planks[0]-mO.drop),a=u(e,i,i+mO.drop);t.setMatrixAt(r,a<=0?rn:nn.copy(n).setPosition(n.elements[12],n.elements[13]+.7*(1-a*a)+(a===1?0:.03*Math.sin(a*Math.PI)),n.elements[14]))}),t.instanceMatrix.needsUpdate=!0;let t=u(e,...mO.things);S.visible=t>0,S.position.y=.25*(1-s(t))},on=e=>Math.atan2(Math.sin(e),Math.cos(e));a.push((e,t)=>{if(Ce=e,!en)return;tn>=0&&(tn+=t,an(tn),tn>mO.things[1]&&(tn=-1,an(9),i.shadowMap.needsUpdate=!0));let n=e-Se;if(ht&&e-pt>=mt/.85){let e=ht;ht=null,e()}dt=Math.max(0,dt-t*1.6),H&&(H.u.uNight.value=o.nightK);for(let[e,t]of de)e.emissiveIntensity=t*o.nightK;let a=.72+.02*Math.sin(e*.9),l=.1,d=.06;xe===`cast`?(a=n<hO.back?1.75:.5,l=Math.atan2(nt.z-R.z,nt.x-R.x),d=n<hO.back?-.12:.16):xe===`float`||xe===`bite`?(a=.62,l=Math.atan2(et.z-R.z,et.x-R.x)*.8,d=xe===`bite`?.22:.07):xe===`fight`&&V?(a=ot?1.12:.9,l=Math.atan2(et.z-R.z,et.x-R.x)*.8,d=.08+.55*V.ten+(V.mood===`warn`?.05*Math.sin(e*46):0)):xe===`junk`?a=1.05-.1*u(n,.9,1.4):xe===`land`&&(a=1.2),at.vp+=((a-at.p)*(xe===`cast`?420:90)-at.vp*(xe===`cast`?26:13))*Math.min(t,.03),at.p+=at.vp*t,at.vb+=((d-at.bend)*260-at.vb*9)*Math.min(t,.03),at.bend+=at.vb*t,at.yaw+=on(l-at.yaw)*Math.min(1,t*7);let f=Math.cos(at.p),m=rt.set(f*Math.cos(at.yaw),Math.sin(at.p),f*Math.sin(at.yaw)),h=it.set(Math.cos(at.yaw)*.45,-1,Math.sin(at.yaw)*.45).normalize();se.pts.forEach((e,t)=>{let n=t/8;e.copy(R).addScaledVector(m,_O*n-.16).addScaledVector(h,at.bend*_O*n*n*n)}),B.copy(se.pts[8]),se.update(),le.position.copy(se.pts[1]).y-=.08,le.rotation.z=_t;let g=gC(et.x,et.z,e),_=et.x+g[0],v=.02+g[1]*1.6,x=et.z+g[2],S=.12*Math.sin(e*1.7),C=.45;if(xe===`idle`)_=B.x+.04*Math.sin(e*1.3),v=B.y-.62,x=B.z+.03*Math.cos(e*1.1),S=C=0;else if(xe===`cast`){let t=u(n,hO.go,hO.go+hO.fly);t<=0?(_=B.x,v=B.y-.4,x=B.z,tt.set(_,v,x),C=0):(_=tt.x+(nt.x-tt.x)*t,x=tt.z+(nt.z-tt.z)*t,v=tt.y+(.02-tt.y)*t+4.6*t*(1-t),C=.1+.3*t,S=t*6.28),t>=1&&!Te&&(Te=!0,et.copy(nt),y(nt.x,nt.z,.35),b(nt.x,nt.z,e,1),xe=`float`,yt())}else if(xe===`float`){let t=e-gt;t<.45&&(v-=.09*Math.sin(t/.45*Math.PI))}else if(xe===`bite`)v=-.1+.03*Math.sin(e*17),_+=.05*Math.sin(e*13),C=.02,Ee||(Ee=!0,y(et.x,et.z,.5),b(et.x,et.z,e,1.1));else if(xe===`fight`&&V){let n=V,r=he[ge],i=n.mood===`jerk`,a=n.dist,o=ft[0]-a5[0],l=ft[1]-a5[1],u=Math.hypot(o,l)||1,d=Math.sin(n.t*1.35+1)*(.25+.75*a)+(i?Math.sin(n.t*9)*.3:0),f=a5[0]+o*a-l/u*d,m=a5[1]+l*a+o/u*d;i&&!ct&&c.sea.fight[n.kind].jump?(ct={t0:e,x:f,z:m,side:f>a5[0]+o*.5?-1:1},y(f,m,1.1),y(f,m,.7),b(f,m,e,1.3)):i&&dt<=0&&(dt=.55,y(f,m,.85),b(f,m,e,1)),n.mood===`warn`&&dt<=0&&(dt=.4,y(et.x,et.z,.3),b(et.x,et.z,e,.7));let h=s(1-p((a-.12)/.3));if(r){let e=f-r.x,n=m-r.z;Math.hypot(e,n)>1e-4&&(r.h+=on(Math.atan2(-n,e)-r.h)*Math.min(1,t*7)),r.x=f,r.z=m,r.a=ct?0:1-h}if(H){if(ct){let t=(e-ct.t0)/.78,n=Math.min(1,t)*Math.PI,r=ct.x+ct.side*1.1*(t-.5)*st;H.root.position.set(r,-.25+1.35*Math.sin(n),ct.z),H.root.rotation.set(.15*Math.sin(e*20),ct.side>0?0:Math.PI,Math.cos(n)*.9),H.u.uFreq.value=16,et.set(r,Math.max(0,H.root.position.y-.1),ct.z),t>=1&&(y(r,ct.z,1.3),y(r,ct.z,.8),b(r,ct.z,e,1.4),ct=null,H.root.position.y=-4)}else h>0?(H.root.position.set(f,-.42+.2*h,m),H.root.rotation.set(.1*Math.sin(e*6),r?.h??0,0),H.u.uFreq.value=9,H.root.scale.setScalar(st*(.75+.25*h))):H.root.position.y=-4;H.update(e)}let g=be(r??pe[0])*.55,w=r?.h??0;ct||(et.x+=(f+Math.cos(w)*g*.6-et.x)*Math.min(1,t*9),et.z+=(m-Math.sin(w)*g*.6-et.z)*Math.min(1,t*9),et.y=0),_=et.x,x=et.z,v=et.y+(ct?.05:-.05+.03*Math.sin(e*11)),C=.4*(1-n.ten)**2,S=.5*n.ten,ot&&(_t+=t*11),Math.floor(e*2.6)!==Math.floor((e-t)*2.6)&&!ct&&b(_,x,e,.5+.4*n.ten)}else if(xe===`land`){let t=u(n,0,gO.up),i=r(t);if(H){let n=tt.x+(a5[0]-.1-tt.x)*i,r=tt.z+(14.3-tt.z)*i;H.root.position.set(n,-.2+1.85*i+(t>=1?.04*Math.sin(e*4):0),r),H.root.scale.setScalar(st*(1+.25*i)),H.root.rotation.set(.12*Math.sin(e*15)*(1-.5*t),0,.9*(1-i)),H.u.uFreq.value=12,H.update(e),_=n+.62*st*H.sp.L,v=H.root.position.y+.35,x=r}C=.05,n>gO.up+gO.hang&&yt()}else if(xe===`junk`){let i=u(n,0,.75),a=u(n,.75,1.15);if(a<=0)_=tt.x+(a5[0]-tt.x)*s(i),x=tt.z+(a5[1]-tt.z)*s(i),v=-.03,C=.05,_t+=t*12,Math.floor(e*5)!==Math.floor((e-t)*5)&&b(_,x,e,.6);else{let t=r(a);Ee||(Ee=!0,y(a5[0],a5[1],.8),b(a5[0],a5[1],e,1)),_=a5[0]+(B.x-a5[0])*t,x=a5[1]+(B.z-a5[1])*t,v=(B.y-.5)*t,C=0}lt&&(lt.visible=a>0,lt.position.set(_,v-.06,x),lt.rotation.set(0,.5+.5*Math.sin(e*2.2),.16*Math.sin(e*5)*(1-u(n,1.2,2.6))),lt.scale.setScalar(1-s(u(n,2.45,2.7)))),n>2.7&&(xt(),xe=`idle`,yt())}else if(xe===`back`){let e=u(n,ut?.35:.15,ut?.4:.75),t=s(e);_=tt.x+(B.x-tt.x)*t,x=tt.z+(B.z-tt.z)*t,v=tt.y+(B.y-.62-tt.y)*t+.5*Math.sin(t*Math.PI),C=.35*(1-t),ut&&(ce.mesh.visible=e>=1),e>=1&&(xe=`idle`,ut=!1,ce.mesh.visible=!0,yt())}ue.position.set(_,v,x),ue.rotation.set(S*.6,0,S);let w=rt.set(_,v+.12,x),T=B.distanceTo(w);ce.pts.forEach((e,t)=>{let n=t/14;e.lerpVectors(B,w,n).y-=C*T*.42*4*n*(1-n)*(.6+.4*n),e.y<.015&&t<14&&(e.y=.015)}),ce.update(),_e+=(+!!ve-_e)*Math.min(1,t*2.6),he.forEach((n,r)=>{let i=n.x,a=n.z;if(n.mode===`swim`)[i,a]=ye(n,r,e);else if(n.mode===`come`){let r=s(p((e-pt)/mt)),o=Math.atan2(ft[1]-et.z,ft[0]-et.x)+1.5*r*(n.seed>.5?1:-1),c=Math.hypot(ft[0]-et.x,ft[1]-et.z)*(1-r)+be(n)*.55*r;i=et.x+Math.cos(o)*c,a=et.z+Math.sin(o)*c,n.h+=on(Math.atan2(-(et.z-a),et.x-i)-n.h)*Math.min(1,t*4*(.4+r))}else n.mode===`flee`&&(n.v=Math.min(3.4,n.v+t*5),i+=Math.cos(n.h)*n.v*t,a-=Math.sin(n.h)*n.v*t,n.h+=t*.5,n.a=Math.max(0,n.a-t*1.1));if(n.mode===`swim`){let e=i-n.x,r=a-n.z;Math.hypot(e,r)>1e-5&&(n.h+=on(Math.atan2(-r,e)-n.h)*Math.min(1,t*5))}n.x=i,n.z=a;let c=n.m,l=c.material,u=ge>=0&&r!==ge?.35:1;if(l.opacity+=((.78+.14*o.nightK)*n.a*_e*u-l.opacity)*Math.min(1,t*8),c.visible=l.opacity>.01,l.color.setRGB(.001,.021-.017*o.nightK,.042-.03*o.nightK),!c.visible)return;c.position.set(i,-.12,a),c.rotation.y=n.h,c.scale.set(be(n),1,be(n)*(n.big?.95:.9));let d=c.geometry.attributes.position,f=n.mode===`flee`||n.mode===`hook`?13:5.5;for(let t=0;t<d.count;t++){let r=.5-d.getX(t),i=t<11?-.25:.25;d.setZ(t,i+(.02+.13*r*r)*Math.sin(e*f+n.seed*9-r*3.4))}d.needsUpdate=!0})});let sn=e=>{tt.copy(ue.position),vt(`back`,e)};return{set(e,t){return e!==en&&(en=e,x.visible=e,tn=e&&t?0:-1,e&&an(t?0:9),!0)},on:()=>en,show(e){ve=!!e,ge=-1,e&&(pe.forEach(e=>e.m.visible=!1),he=e.map((e,t)=>{let n=pe[t];return Object.assign(n,{big:e.big,seed:e.seed,a:1,v:0,mode:`swim`}),n.m.material.opacity=0,[n.x,n.z]=ye(n,t,Ce),n}))},pick(e,t,n,r){let i=-1,a=r;return he.forEach((r,o)=>{if(r.mode!==`swim`)return;let s=n(rt.set(r.x,0,r.z)),c=Math.hypot(s.x-e,s.y-t)*(r.big?.8:1);c<a&&(a=c,i=o)}),i},cast(e,t,n){let r=he[e],[i,a]=ye(r,e,Ce+hO.go+hO.fly+.4);ge=e,Te=Ee=ut=!1,nt.set(Math.max(a5[0]+.6,i),0,a),t?Et(t.kind,t.big):bt(),vt(`cast`,n)},come(e,t){ht=t,pt=Ce,mt=e*.85;let n=he[ge];n&&(n.mode=`come`,ft=[n.x,n.z])},nibble(){gt=Ce,b(et.x,et.z,Ce,.8)},bite(){Ee=!1,vt(`bite`)},fight(e,t){if(xe!==`fight`){let e=he[ge];e&&(e.mode=`hook`,ft=[e.x,e.z]),vt(`fight`)}V=e,ot=t},lose(e,t){let n=he[ge];n&&(n.mode=`flee`,n.a=1,n.v=1,n.h=Math.atan2(-(n.z-a5[1]),n.x-a5[0])+(n.seed-.5),e&&y(n.x,n.z,.9)),V=null,bt(),ut=e,e&&(at.vb=-9),sn(t)},land(e){let t=he[ge];t&&(t.a=0,tt.set(t.x,0,t.z)),V=null,ct=null,y(tt.x,tt.z,1.4),y(tt.x,tt.z,1),b(tt.x,tt.z,Ce,1.5),vt(`land`,e)},junk(e,t){let r=he[ge];r&&(r.mode=`flee`),xt(),lt=Tt(e),lt.traverse(e=>{e.renderOrder=4}),lt.visible=!1,n.add(lt),tt.copy(et),Ee=!1,vt(`junk`,t)},rest(){V=null,we=ht=null,bt(),xt(),ve=!1,ge=-1,he.forEach(e=>{e.mode!==`swim`&&(e.a=0)}),xe=`idle`,ce.mesh.visible=!0},hideFish(){bt(),xe=`idle`},bobAt:()=>ue.position}}function wO(e,t){let n=e.geometry,r=n.attributes.position,i=n.index,a=e.local??new ei,o=new W,s=new Map,c=[],l=[];for(let e=0;e<r.count;e++){let t=`${r.getX(e).toFixed(4)},${r.getY(e).toFixed(4)},${r.getZ(e).toFixed(4)}`;s.has(t)||(s.set(t,l.length),l.push(o.fromBufferAttribute(r,e).applyMatrix4(a).clone())),c.push(s.get(t))}let u=l.map((e,t)=>t),d=e=>{for(;u[e]!==e;)e=u[e]=u[u[e]];return e};for(let e=0;e<i.count;e+=3){let t=d(c[i.getX(e)]);u[d(c[i.getX(e+1)])]=t,u[d(c[i.getX(e+2)])]=t}let f=new Map;l.forEach((e,t)=>{let n=d(t);f.has(n)||f.set(n,new Ta),f.get(n).expandByPoint(e)});let p=new Set([...f].filter(([,e])=>t(e,e.getSize(new W))).map(([e])=>e)),m=[];for(let e=0;e<i.count;e+=3)p.has(d(c[i.getX(e)]))&&m.push(i.getX(e),i.getX(e+1),i.getX(e+2));let h=new is;for(let[e,t]of Object.entries(n.attributes))h.setAttribute(e,t);h.setIndex(m),h.name=`${n.name}:part`;let g=new xc(h,e.material);return g.matrixAutoUpdate=!1,g.matrix.copy(a),g.castShadow=g.receiveShadow=!0,g}var TO=e=>wO(e,()=>!0),EO=(e,t,n,r,i=1,a=0)=>{let o=new ta;return o.add(e),o.position.set(t,n,r),Array.isArray(i)?o.scale.set(...i):o.scale.setScalar(i),o.rotation.y=a,o},ek={x:.04,y:.05,z:.05,rx:.5,rz:.38},tk=e=>e===3?[1.24,1,1.22]:e===2?[1.12,1,1.11]:[1,1,1],nk=(e,t,n,r)=>{let i=tk(r);return Q(e+ek.x*(1-i[0]),t,n+ek.z*(1-i[2]),...i)};function rk(e){let t=new ta,n=new xp(1,8,5),r=[];for(let[t,n,i,a,o]of[[8,.62,.16,.35,1],[6,.34,.3,.8,.8]])for(let s=0;s<t;s++){let c=s/t*Math.PI*2+(t===6?.5:0);r.push(new ei().makeRotationY(-c).multiply(Q(n*e,i*e,0,.42*e*o,.07*e,.2*e*o,0,0,a)))}return t.add(Z(n,Y(`#f4a6c2`,{roughness:.5}),r)),t.add(X(new xp(.2*e,8,6),Y(`#f6d35a`),0,.26*e,0,!1)),t}function ik(e,t){let n=new ta;if(!t.duck)return n;let r=tk(e),i=(e,t)=>e.max.y<.13&&(Math.max(t.x,t.z)<.29||t.x>.8&&e.max.y<.04);if(e===1){let e=(e,t)=>{let n=(e.min.x+e.max.x)/2-ek.x,r=(e.min.z+e.max.z)/2-ek.z;return n*t>-.2&&n*t<.36&&r*t>.2},r=(e,t)=>i(e,t)&&t.x<.5;return n.add(wO(t.duck,(t,n)=>i(t,n)&&!(r(t,n)&&e(t,1))),EO(wO(t.duck,(t,n)=>r(t,n)&&e(t,-1)),ek.x*2,0,ek.z*2,1,Math.PI)),n}n.add(EO(wO(t.duck,i),ek.x*(1-r[0]),0,ek.z*(1-r[2]),r));let a=e=>wO(t.duck,(t,n)=>!i(t,n)&&e((t.min.x+t.max.x)/2));if(n.add(EO(a(e=>e>=-.13&&e<.3),0,0,e===3?.08:.04)),e===3){n.add(EO(a(e=>e<-.13),-.1,0,-.08),EO(a(e=>e>=.3),.12,0,.04));let e=[],t=[];for(let n=0;n<26;n++){let i=-.42-n/25*1.75,a=.15+$()*.09;e.push(Q(ek.x+Math.cos(i)*(ek.rx*r[0]+.15),a/2-.03,ek.z+Math.sin(i)*(ek.rz*r[2]+.15),.031+$()*.007,a,.031+$()*.007,$()*6,($()-.5)*.12,($()-.5)*.12)),t.push(new G(`#8b6c4b`).multiplyScalar(.8+$()*.4))}n.add(Z(new td(.88,1,1,7),Y(`#ffffff`),e,t))}let o=Y(`#4f7f43`,{roughness:.4}),s=ek.y+.016,c=e===2?[[-.2,.17,.105],[.24,-.13,.12],[.36,.03,.07]]:[[-.24,.2,.12],[.26,-.17,.13],[.43,.05,.085],[-.34,-.06,.08],[.1,-.28,.075]];for(let[e,t,r]of c){let i=X(new ed(r,20,.35,Math.PI*2-.35).rotateX(-Math.PI/2),o,ek.x+e,s,ek.z+t,!1);i.rotation.y=$()*6,n.add(i)}for(let[t,r,i]of e===2?[[.24,-.13,.1]]:[[.26,-.17,.115],[-.24,.2,.09]]){let e=rk(i);e.position.set(ek.x+t,s,ek.z+r),n.add(e)}let l=(e,t)=>{e&&n.add(Z(e.geometry,e.material,t.map(([e,t,n])=>Q(ek.x+Math.cos(e)*(ek.rx*r[0]+t),-.02,ek.z+Math.sin(e)*(ek.rz*r[2]+t),n,n,n,$()*6))))},u=e===3?.12:0;return l(t.J?.[`bush-fern`],[[-1,.27+u,.42],[-.42,.27+u,.34],[2.72,.24,.32]]),l(t.B?.[`bgrass-a`],[[-1.45,.16+u,.8],[-.72,.16+u,.95],[-.15,.16+u,.75],[2.45,.16,.7],[3.05,.16,.85],[.45,.17,.6]]),e===3&&l(t.B?.[`helic-a`],[[-1.32,.34,.62],[-.7,.42,.5]]),n}function ak(e,t,n){let r=[-1,-.55,-.08,0,.08,.55,1],i=[],a=[],o=[],s=new G,c=new G(`#c4cf7a`),l=new G(`#557f3e`),u=new G(`#a39a4c`);for(let d=0;d<=22;d++){let f=d/22,p=t*.5*Math.max(.03,Math.max(0,Math.sin(Math.min(1,f*1.02+.03)*Math.PI))**.55);for(let t of r){let r=Math.abs(t)===1&&(d*5+n*(t>0?3:1))%7<2?.62:1;i.push(f*e,.05*Math.sin(f*Math.PI)-.055*t*t*(.6+.4*Math.sin(d*.9+n+t))+(t?0:.006),t*r*p),s.copy(t?l:c).lerp(u,t?.55*Math.max(0,f-.6)/.4+(Math.abs(t)===1?.18:0):0).multiplyScalar(d%2||!t?1:.9),a.push(s.r,s.g,s.b)}if(d)for(let e=0;e<r.length-1;e++){let t=d*r.length+e,n=t-r.length;o.push(n,n+1,t,t,n+1,t+1)}}let d=new is().setAttribute(`position`,new K(i,3)).setAttribute(`color`,new K(a,3));return d.setIndex(o),d.computeVertexNormals(),d}function ok(e,t){let n=new ta,r={y:()=>.264,rx:.375,rz:.24,z:.06};if(e===3){t.worms&&n.add(TO(t.worms));let e=Y(`#ffffff`,{vertexColors:!0,side:2,roughness:.6});for(let[t,r,i,a,o,s,c]of[[-.47,.335,-.2,.98,.3,-.1,1],[.49,.36,-.05,.84,.25,Math.PI-.26,2]]){let l=X(ak(a,o,c),e,t,r,i);l.rotation.y=s,n.add(l)}return{G:n,soil:r}}if(!t.dig)return{G:n,soil:r};let i=e===1?[.78,1.05,.8]:[.88,1.35,.82],a=wO(t.dig,(e,t)=>t.x>1.2||Math.max(t.x,t.y,t.z)<.14&&e.min.y<.15);n.add(EO(a,0,0,.05,i));let o=[],s=new W,c=a.geometry.attributes.position,l=a.geometry.index;for(let e=0;e<l.count;e+=3)o.push(s.fromBufferAttribute(c,l.getX(e)).applyMatrix4(a.matrix).multiply(new W(...i)).clone());if(e===2){let e=.66,r=.5,i=[],a=[],o=t.J?.plank,s=o?o.geometry.clone().rotateX(Math.PI/2).scale(1,.72,.8):new Eu(1,.15,.036);n.add(X(new vp(e*2,r*2).rotateX(-Math.PI/2),Y(`#4a3524`,{roughness:1}),0,.03,.05,!1));for(let t of[-1,1])for(let n of[-1,1])i.push(Q(n*e*.5,.075+$()*.015,.05+t*r+n*.012,.73,1,1,($()-.5)*.03,0,($()-.5)*.04));for(let t of[-1,1])i.push(Q(t*e,.075+$()*.015,.05,1.05,1,1,Math.PI/2+($()-.5)*.03,0,($()-.5)*.03));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1]])a.push(Q(e*.6950000000000001,.08,.05+t*.535,.026,.25+$()*.05,.026,0,($()-.5)*.1,($()-.5)*.1));n.add(Z(s,o?.material??t.wood,i),Z(new td(.9,1,1,7),t.woodDark,a))}return{G:n,soil:{y:(e,t)=>{let n=0,r=1e9;for(let i of o){let a=(i.x-e)**2+(i.z+.05-t)**2;a<r&&(r=a,n=i.y)}return n},rx:e===1?.34:.46,rz:e===1?.24:.32,z:.05}}}async function sk(t,n){let{S:r,R:i,anim:a}=t,{roofG:o,hd:s,woodDarkM:c,woodM:l,J:u,B:d}=n,f=rx,p=(e,t)=>sb(e,t),m=f.warehouse,h=(m.x0+m.x1)/2,g=(m.z0+m.z1)/2,_=m.x1-m.x0,v=m.z1-m.z0,y=await tC(`hut-store`).catch(()=>null),b=Math.min(p(m.x0,g),p(m.x1,g),p(h,m.z0),p(h,m.z1))-.04;if(y)r.add(iC(y,h,b,g));else{r.add(X(new Eu(_,1.3,v),Y(mC.wall),h,p(h,g)+.6,g)),r.add(X(new Eu(.05,.95,.62),Y(`#4a4a44`),m.x1+.02,p(h,g)+.45,g,!1));let e=X(o.clone(),Y(`#4f9fb0`,{flatShading:!0}),h,p(h,g)+1.5,g);e.scale.set((_/2+.25)/.866,.6,(v+.3)/(s+.5)),r.add(e)}let x=(t,n)=>(e(t)??n).split(`,`).map(e=>Math.max(0,Math.min(3,Math.round(Number(e)||0)))),[S,C,w]=await Promise.all([tC(`feed-duck`),tC(`feed-worms`),tC(`dig-a`)].map(e=>e.catch(()=>null))),T=yC(`rgba(255,214,110,1)`),E=(e,t,n,r,i)=>{let o=Array.from({length:5},(t,n)=>{let r=new nc(new hs({map:T,transparent:!0,depthWrite:!1,blending:2}));return r.userData={ph:n/5,ox:($()-.5)*i,oz:($()-.5)*i*.7},e.add(r),r});a.push(i=>{if(e.visible)for(let e of o){let a=(i*.35+e.userData.ph)%1;e.position.set(t+e.userData.ox+Math.sin(i*2+e.userData.ph*9)*.04,n+a*.6,r+e.userData.oz),e.material.opacity=Math.sin(a*Math.PI)*.9,e.scale.setScalar(.07+.05*Math.sin(a*Math.PI))}})},D={duck:S,worms:C,dig:w,wood:l,woodDark:c,J:u,B:d},O=e=>f.feed.find(t=>t.k===e).c,k=(e,t,n)=>{let[r,i]=O(e),o=p(r,i),s=new ta;if(e===`duck`){let e=ek.x,a=ek.z,c=ek.y;s.applyMatrix4(nk(r,o,i,t));let l=X(new ed(1,32).rotateX(-Math.PI/2),Y(`#58c4bd`,{roughness:.08,transparent:!0,opacity:.62}),e,c,a,!1);l.scale.set(ek.rx,1,ek.rz),s.add(l);let u=[0,6,46,0][n],d=[];for(let t=0;t<u;t++){let t=$()*6.28,r=n===1?.8+$()*.15:Math.sqrt($())*.92;if(n===2&&Math.sin(t*2+1)<-.1)continue;let i=.035+$()*.035;d.push(Q(e+Math.cos(t)*r*.5,c+.004,a+Math.sin(t)*r*.38,i,.006,i*.8,$()*6))}if(d.length&&s.add(Z(new xp(1,8,3),Y(`#9cb060`,{roughness:.5}),d)),n===3){let t=X(new ed(1,32).rotateX(-Math.PI/2),Y(`#8fa653`,{roughness:.55}),e,c+.006,a,!1);t.scale.set(.47,1,.355),s.add(t)}n===3&&E(s,e,c+.05,a,.7)}else{let{soil:c}=N(e,t),l=(e,t)=>o+c.y(e-r,t-i),u=r,d=i+c.z,f=c.rx*2,p=c.rz*2;t===3&&s.add(X(new vp(.94,.66).rotateX(-Math.PI/2),Y([`#a88a64`,`#5a3e2a`,`#4a3222`,`#3d2a1c`][n],{roughness:.75}),u,o+.27,d,!1));let m=[],h=(n===1?7:3)+(t<3?2:0);for(let e=0;e<h;e++){let e=u-.2+($()-.5)*.2,n=d+(t===3?.06:-.02)+($()-.5)*.15;m.push(Q(e,l(e,n)+.018,n,.05,.02,.035,$()*6))}s.add(Z(new xp(1,6,4),Y(`#7d8a3e`),m));let g=n<2?0:(n===2?3:9)+(t-1)*(n-1);if(g){let e=Y(`#e88c8c`,{roughness:.35}),r=[];for(let n=0;n<g;n++){let n=u+($()-.5)*f,i=d+(t===3?.07:0)+($()-.5)*(t===3?.36:p),a=X(new Sp(.036,.011,5,10,Math.PI),e,n,l(n,i)-.006,i,!1);a.rotation.y=$()*6,a.userData.ph=$()*6,r.push(a),s.add(a)}a.push(e=>{if(s.visible)for(let t of r)t.scale.y=.75+.35*Math.sin(e*2.3+t.userData.ph),t.rotation.z=.25*Math.sin(e*1.7+t.userData.ph)}),n===3&&E(s,u,l(u,d)+.03,d,.8)}}return s},A=new Map,j=new Map,M=Object.fromEntries(f.feed.map(({k:e,c:[t,n]})=>{let i=new ta,a=new ta;return i.position.set(t,p(t,n),n),i.scale.setScalar(T8),a.position.copy(i.position).negate(),i.add(a),r.add(i),[e,{p:i,world:a,y:i.position.y,t:1,shown:``}]}));function N(e,t){let n=A.get(e+t);return n||(n=nw(460+t,()=>e===`duck`?{G:ik(t,D),soil:{y:()=>0,rx:0,rz:0,z:0}}:ok(t,D)),M[e].p.add(n.G),A.set(e+t,n)),n}let ee=(e,t,n,r=!1)=>{let i=M[e],a=Math.max(1,Math.min(3,n)),o=t?e+a:``,s=t?`${e}${a}.${t}`:``;if(t&&(N(e,a),!j.has(s))){let n=nw(400+t,()=>k(e,a,t));j.set(s,n),i.world.add(n)}for(let[t,n]of A)t.startsWith(e)&&(n.G.visible=t===o);for(let[t,n]of j)t.startsWith(e)&&(n.visible=t===s);return i.shown!==o&&(i.shown=o,r&&o&&(i.t=0),!0)};a.push((e,t)=>{for(let e of Object.values(M)){if(e.t>=1)continue;e.t=Math.min(1,e.t+t/.55);let n=e.t-1,r=1+2.4*n**3+1.4*n**2;e.p.scale.set(.7+.3*r,.35+.65*r,.7+.3*r).multiplyScalar(T8),e.p.position.y=e.y+.1*Math.sin(e.t*Math.PI),e.t===1&&(i.shadowMap.needsUpdate=!0)}});for(let e=0;e<33;e++)$();let[P,te]=x(`feed`,`3,2`),[ne,F]=x(`lv`,`1,1`);ee(`duck`,P,ne),ee(`worms`,te,F);let re=new _p([[0,0],[.13,.005],[.175,.06],[.18,.14],[.15,.23],[.09,.29],[.042,.315],[.05,.34],[.075,.385],[0,.375]].map(([e,t])=>new U(e,t)),12),I=[[-1.61,.02,.17],[-1.29,.06,.17],[-1.5,.4,.17],[-1.4,.05,.43]].map(([e,t,n])=>Q(h+e,b+n,g+t,.95,.9,1.05,$()));r.add(Z(re,Y(`#b89d6e`,{roughness:1}),I)),r.add(Z(new Sp(.05,.014,5,12).rotateX(Math.PI/2).translate(0,.32,0),Y(`#e6d3a0`),I));let L=Y(`#efe2bd`),R=ix/2,ie=ax/2,ae=(([e,t])=>{let n=new ta;n.position.set(e,p(e,t),t),r.add(n);for(let e=0;e<55;e++)$();let i=[];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e*(R-.04*$()),a=t*(ie-.04*$()),o=.3+.06*$(),s=X(new td(.026,.036,o,6),c,r,o/2,a);s.rotation.set(($()-.5)*.25,0,($()-.5)*.25),n.add(s),i.push([r,a,o-.05])}return i.forEach(([e,t,r],a)=>{let[o,s,c]=i[(a+1)%4];for(let i=0;i<4;i++){let a=i/4,l=(i+1)/4,u=r+(c-r)*a-.07*Math.sin(Math.PI*a),d=r+(c-r)*l-.07*Math.sin(Math.PI*l),f=new W(e+(o-e)*a,u,t+(s-t)*a),p=new W(e+(o-e)*l,d,t+(s-t)*l),m=X(new td(.013,.013,f.distanceTo(p),4),L,(f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2,!1);m.quaternion.setFromUnitVectors(new W(0,1,0),p.clone().sub(f).normalize()),n.add(m)}}),CC(n),n})(O(`worms`)),oe=e=>{let t=ae.visible!==!!e;return ae.visible=!!e,t};oe(e(`bed`)?`worms`:null);let se=new ta;r.add(se);let ce=(e,t,n)=>{let r=new ta;return r.position.set(e,p(e,t),t),r.rotation.y=n,se.add(r),r},le=await tC(`boat-a`).catch(()=>null);for(let{k:e,p:[t,n],rot:i}of C5){let a=ce(t,n,i);if(e===`boat`&&le){r.add(a);let e=Math.cos(i),o=-Math.sin(i),s=r=>Math.max(...[-.3,0,.3].map(i=>p(t+e*r-o*i,n+o*r+e*i)),0),c=s(.8),l=s(-.8);a.position.y=(c+l)/2+.05;let u=iC(le,0,0,0);a.add(u),a.rotation.z=Math.atan2(c-l,1.6)+.02,u.rotation.x=.087}else if(e===`boat`){let e=(e,t,n)=>{let r=new Eu(e,t,n,8,1,1),i=r.attributes.position;for(let t=0;t<i.count;t++){let n=i.getX(t),r=1-(Math.abs(n)/(e/2))**2.4*.82;i.setZ(t,i.getZ(t)*r),i.getY(t)<0&&i.setZ(t,i.getZ(t)*.7)}return r.computeVertexNormals(),r};a.add(X(e(1.7,.3,.7),Y(`#a8774a`,{flatShading:!0}),0,.14,0)),a.add(X(e(1.5,.02,.56),Y(`#5e4029`),0,.27,0,!1)),a.add(X(new Eu(1.62,.03,.05),Y(`#7a5232`),0,.3,.2,!1)),a.add(X(new Eu(1.62,.03,.05),Y(`#7a5232`),0,.3,-.2,!1)),a.add(X(new Eu(.12,.04,.5),l,.12,.3,0));for(let e of[-1,1])a.add(X(new Eu(1.25,.025,.06),c,-.1,.32,e*.13,!1));a.rotation.z=.05}else if(e===`bench`){a.add(X(new Eu(1.1,.06,.3),l,0,.36,0));for(let e of[-1,1])a.add(X(new Eu(.07,.34,.26),c,e*.45,.17,0));a.add(X(new td(.11,.09,.2,10),Y(`#8a9aa6`,{roughness:.5}),.25,.49,0));let e=X(new td(.012,.02,1.8,5),c,-.35,.85,-.12,!1);e.rotation.z=-.45,a.add(e)}else if(e===`crates`){let e=Y(`#c89a62`);a.add(X(new Eu(.42,.36,.42),e,0,.18,0)),a.add(X(new Eu(.4,.34,.4),e,.42,.17,.05));let t=X(new Eu(.38,.32,.38),e,.18,.52,.02);t.rotation.y=.4,a.add(t)}else if(e===`rope`)for(let e=0;e<3;e++){let t=X(new Sp(.17-e*.015,.04,6,16).rotateX(Math.PI/2),Y(`#d9c9a0`),0,.04+e*.06,0);a.add(t)}else if(e===`flowers`){let e=[`#ff8fb1`,`#ffd84d`,`#ffffff`,`#ff6f61`];for(let t=0;t<6;t++){let n=t*1.9+i,r=.08+t%3*.08,o=.14+t%2*.08;a.add(X(new td(.008,.008,o,4),Y(`#4f8f3a`),Math.cos(n)*r,o/2,Math.sin(n)*r,!1)),a.add(X(new xp(.045,8,6),Y(e[(t+Math.round(i))%e.length]),Math.cos(n)*r,o+.02,Math.sin(n)*r,!1))}}else if(e===`starfish`){let e=new tf;for(let t=0;t<10;t++){let n=t/10*Math.PI*2,r=t%2?.05:.13;t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(Math.cos(n)*r,Math.sin(n)*r)}a.add(X(new pp(e,{depth:.025,bevelEnabled:!1}).rotateX(-Math.PI/2),Y(`#ff8a5c`),0,.01,0,!1))}else{let e=X(new xp(.07,10,6,0,Math.PI*2,0,Math.PI/2),Y(`#fbe3d6`),0,0,0,!1);e.scale.set(1,.5,1.2),a.add(e)}}return CC(se),{setFeed:ee,setSite:oe,bedOn:e=>M[e].shown!==``,siteOn:()=>ae.visible,gy:p,whx:h,whz:g,store:y,storeY:b,wh:m}}var ck=[[1,1,1],[1.06,1.02,.86],[.98,.95,.86],[.9,.98,1]];async function lk(e,t){let{S:n,posOf:r,scaleOf:i,foam:a,terrain:o,anim:s}=e,{riverPts:c,riverW:l}=t,u=`jtree-a.jtree-b.jtree-c.jtree-d.jtree-a-lo.jtree-b-lo.jtree-c-lo.jtree-d-lo.jtree-f.jtree-f-lo.banyan.palm-a.palm-b.palm-a-lo.palm-b-lo.bush-banana.bush-fern.bush-leafy.mossrock-a.mossrock-b.mossrock-c.fall-set.grotto.lantern.rail-post.chest.plank.plank-b.plank-c.plank-d.deck-a.deck-b.deck-c.deck-d`.split(`.`),d=await Promise.all(u.map(e=>aC(e))).then(e=>Object.fromEntries(u.map((t,n)=>[t,e[n]]))).catch(()=>null);if(d){for(let[e,t]of[[`jtree-a`,2.6],[`jtree-b`,1.4],[`jtree-c`,4],[`jtree-d`,1.5],[`jtree-f`,2.6]])oC(d[e].material,hC,t,.02,!0),oC(d[`${e}-lo`].material,hC,t,.02,!0),d[e].geometry.userData.lo=d[`${e}-lo`];oC(d.banyan.material,hC,3,.02,!0),oC(d[`bush-leafy`].material,hC,.1,.02,!0);for(let e of[`palm-a`,`palm-b`])oC(d[e].material,hC,2.4,.03,!0),oC(d[`${e}-lo`].material,hC,2.4,.03,!0),d[e].geometry.userData.lo=d[`${e}-lo`];oC(d[`bush-banana`].material,hC,.15,.05,!0),oC(d[`bush-fern`].material,hC,.05,.05,!0)}let f=[`palm-c`,`palm-d`,`palm-e`,`palm-f`,`palm-c-lo`,`palm-d-lo`,`palm-e-lo`,`palm-f-lo`,`bgrass-a`,`helic-a`,`coral-brain`,`coral-stag`,`coral-table`,`coral-fan`],p=await Promise.all(f.map(e=>aC(e))).then(e=>Object.fromEntries(f.map((t,n)=>[t,e[n]]))).catch(()=>null);if(p){for(let[e,t]of[[`palm-c`,1.7],[`palm-e`,2.2],[`palm-f`,2.9],[`palm-d`,.2]])oC(p[e].material,hC,t,.03,!0),oC(p[`${e}-lo`].material,hC,t,.03,!0),p[e].geometry.userData.lo=p[`${e}-lo`];oC(p[`bgrass-a`].material,hC,.02,.06,!0),oC(p[`helic-a`].material,hC,.2,.04,!0)}let m=new id(1,0),h=[],g=[],_=(e,t,n)=>Math.min(...[[0,0],[1,0],[-1,0],[0,1],[0,-1]].map(([r,i])=>e8(e+r*n*.8,t+i*n*.8))),v=new Set,y=(e,t,n)=>{h.push(Q(e,_(e,t,n)+n*.15,t,n*(1+$()*.4),n*(.6+$()*.4),n*(1+$()*.3),$()*6,$()*.5)),g.push(J(mC.stone).lerp(J(mC.stoneDark),$()))};for(let[e,t,n]of px)Math.abs(e-f8.x)>n*1.25+f8.w/2+.15&&y(e,t+.15,n*1.25);c.forEach(([e,t,n],r)=>{let i=Math.hypot(e-pb[0],n-pb[1]),a=c[Math.max(0,r-1)],o=c[Math.min(c.length-1,r+1)],s=Math.hypot(o[0]-a[0],o[2]-a[2])||1,u=(o[2]-a[2])/s,d=-(o[0]-a[0])/s,f=l(r);if(t-o[1]>.1&&i>1.5)for(let r of[-.42,-.08,.3]){let i=.12+$()*.08,a=r*f+($()-.5)*.1;h.push(Q(e+u*a,t-i*.2,n+d*a,i*1.3,i*.75,i,$()*6,.15)),g.push(J(mC.stoneDark).lerp(J(`#2c2a26`),.4))}if(!(r%2||i<.5||r<c.length-22&&r%4))for(let r of[-1,1]){if($()<.3)continue;let a=(.16+$()*.14)*(i<3?1.4:1),o=f/2+a*.5;h.push(Q(e+u*r*o,t+a*.15,n+d*r*o,a*1.2,a*.7,a,$()*6,.1)),g.push(J(mC.stone).lerp(J(mC.stoneDark),.1+$()*.3))}});for(let[e,t,n]of hx){let r=l3(e)+t*.45;h.push(Q(e,Math.min(-.15,e8(e,r+n)-.1),r,n*1.2,n*.9,n,$()*6,.2)),g.push(J(mC.stone));for(let t=0;t<3;t++)y(e+($()-.5)*n*2.2,r+($()-.3)*n*1.2,n*(.35+$()*.3))}S5.forEach(([e,t,n],r)=>{if(r<2){d||y(e,t,n);return}let i=_(e,t,n);h.push(Q(e,i,t,n*1.1,Math.max(n*.75,(n*.55-i)/1.3),n,$()*6,.15)),g.push(J(mC.stoneDark))});for(let[e,t]of[[4.2,6.9],[9.3,11.6]])for(let n=e;n<t;n+=.34+$()*.18){let t=e8(n,l3(n)-1.4);for(let r of[.2+$()*.15,.5+$()*.15,.78+$()*.12]){if($()<.25)continue;let i=.1+(t-.1)*r,a=NaN;for(let e=l3(n)-1.5;e<l3(n)+.6;e+=.04)if(e8(n,e)<i){a=e;break}if(!Number.isFinite(a)||t<.8||Math.abs(n-m6[1][0])<m6[1][1]+.3)continue;let o=.2+$()*.22;e<5&&v.add(h.length),Math.min(e8(n+o*1.4,a-o*.5),e8(n-o*1.4,a-o*.5))<i-o*.3&&v.add(h.length),h.push(Q(n+($()-.5)*.15,i,a-o*.5,o*1.25,o*.8,o*.9,$()*6,($()-.5)*.4)),g.push(J(mC.stone).lerp(J(mC.stoneDark),.3+$()*.5))}}for(let[e,t,n]of gx){let r=1/0;for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]])r=Math.min(r,e8(e+i*n*.6,t+a*n*.6));o.shadeUnder(e+.1,t+.08,n*1.9),h.push(Q(e,Math.max(r,-.5)-n*(n>.35?.25:.15),t,n*(1.15+$()*.35),n*(.65+$()*.3),n*(1.1+$()*.3),$()*6,$()*.06)),g.push(J(mC.stone).lerp(J(mC.stoneDark),$()*.4))}if(d){let e=new ei().makeScale(1,1.3,1),t=[[],[],[]],i=[[],[],[]];h.forEach((n,a)=>{let o=.85+$()*.2;if(v.has(a))return;let s=r(n),c=s.y<.1&&e8(s.x,s.z)<.1?1:a%3;t[c].push(n.clone().multiply(e)),i[c].push(new G(1,1,1).multiplyScalar(o))});for(let[e,[n,r,a]]of[[2.55,.5,.36],[3.05,.2,.26],[2.1,1.25,.2],[3.5,.05,.3],[5.7,.05,.36],[6.35,.12,.24],[10.6,.1,.46],[11.35,.45,.34]].entries()){let o=l3(n)-r;t[e%3].push(Q(n,Math.max(-.2,e8(n,o))-a*.05,o,a*1.25,+a,a,e*1.7)),i[e%3].push(new G(.95,.95,.95))}[`mossrock-a`,`mossrock-b`,`mossrock-c`].forEach(e=>vw(d[e].material,.26,.05)),[`mossrock-a`,`mossrock-b`,`mossrock-c`].forEach((e,r)=>t[r].length&&n.add(EC(d[e].geometry,d[e].material,t[r],i[r]))),vw(d[`fall-set`].material,.16),n.add(iC(d[`fall-set`],e6,0,l3(e6)))}else n.add(EC(m,Y(`#ffffff`,{flatShading:!0}),h,g));for(let[e,t]of h.entries()){if(v.has(e))continue;let n=r(t),o=i(t);sb(n.x,n.z)<.2&&n.y-o.y<.05&&n.y+o.y*1.1>.08&&a.push({x:n.x,z:n.z,r:Math.max(o.x,o.z)*.4})}let b=xx();for(let[e,t,n]of b)o.shadeUnder(e+.3,t+.25,n*1.15);o.shadeUnder(T6.c[0],T6.c[1],.75),o.shadeUnder(_5[0]+.05,_5[1]+.05,.4);for(let[e,t]of g5)o.shadeUnder(e+.05,t+.06,.6);o.shadeUnder(T6.c[0]-1.85,T6.c[1]+.78,.6);let x=[],S={l:[],c:[]},C={l:[],c:[]},w={},T=Cx.find(e=>e.m===`palm-c`),E=d?b.reduce((e,t)=>Math.hypot(t[0]+.7,t[1]+14.1)<Math.hypot(e[0]+.7,e[1]+14.1)?t:e):null;if(E)for(let[e,t,n]of[[1.3,1.38,.6],[.55,1.4,.5]])o.shadeUnder(E[0]+e,E[1]+t,n);o.done();let D=[0,1,2,3].map(()=>({l:[],c:[]})),O=[],k=[],A=d3.reduce((e,[t,n])=>[e[0]+t/d3.length,e[1]+n/d3.length],[0,0]),j=E?[[E[0],E[1],2.5]]:[],M=(e,t,n)=>j.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n);for(let[e,t,n,r]of b){let i=sb(e,t),a=Math.abs(e)>p5.x1+1||t<-52?C:S;if(d&&a===S){if(E&&Math.hypot(e-E[0],t-E[1])<3.4)continue;if(t>2){let n=(r+1.6)/4;k.push(Q(e,i-.1,t,n,n,n,Math.atan2(-(t-A[1]),e-A[0])));continue}let a=$(),o=n/1.45,s=r+1.5*n,[c,l,u]=r>3.6&&a<.22&&!(e>2.5&&e<12.5&&t<-16&&t>-30)?[2,1.25*s/5.4,o*1.05]:a<.4?[3,.5*s/2.4,o*1.05]:a<.68?[0,s/4.1,o*1.2]:[1,s/3.7,o*1.4],d=c>1?0:Math.min(.9,Math.max(0,...[0,1,2,3,4,5,6,7].map(n=>i-sb(e+Math.cos(n*.785)*.62*u,t+Math.sin(n*.785)*.62*u))));D[c].l.push(Q(e,i-.05-d,t,u,l+d/(c?3.7:4.1),u,$()*6.28)),j.push([e,t,.85*u+.25]);let f=ck[Math.floor($()*ck.length)];if(D[c].c.push(new G(f[0],f[1],f[2]).multiplyScalar(.92+$()*.14)),$()<.07){let i=$()*6.28,a=e+Math.cos(i)*(n*.9+.6),o=t+Math.sin(i)*(n*.9+.6);bx(a,o,.4)&&M(a,o,.3)&&(j.push([a,o,.3]),O.push(Q(a,sb(a,o)-.1,o,(r+1.2)/4,(r+1.2)/4,(r+1.2)/4,$()*6.28)))}}else if(d){let a=$(),o=$(),s=(e,t)=>e*t%1,c=n/1.45,l=r+1.5*n,u=s(a,7.13),[d,f,p]=r>3.6&&u<.22?[2,1.25*l/5.4,c*1.05]:u<.4?[3,.5*l/2.4,c*1.05]:u<.68?[0,l/4.1,c*1.2]:[1,l/3.7,c*1.4];D[d].l.push(Q(e,i-.05,t,p,f,p,a*6.28));let m=ck[Math.floor(s(o,5.71)*ck.length)];D[d].c.push(new G(m[0],m[1],m[2]).multiplyScalar(.92+o*.14))}else x.push(Q(e,i+r/2,t,1,r,1)),a.l.push(Q(e,i+r+n*.5,t,n,n*.82,n,$()*6)),a.c.push(J(mC.leaf[Math.floor($()*mC.leaf.length)])),n>1.2&&a===S&&(a.l.push(Q(e+n*.45,i+r+n*.15,t+n*.2,n*.7,n*.6,n*.7)),a.c.push(J(mC.leaf[Math.floor($()*mC.leaf.length)])))}if(n.add(EC(new td(.13,.2,1,7),Y(mC.trunk),x)),d){let e=[0,0],t=1/0;if([0,1].forEach(n=>D[n].l.forEach((i,a)=>{let o=r(i),s=Math.hypot(o.x+9.5,o.z+16.5);s<t&&(t=s,e=[n,a])})),t<6){let t=D[e[0]];t.c.splice(e[1],1),n.add(EC(d[`jtree-f`].geometry,d[`jtree-f`].material,t.l.splice(e[1],1)))}if([`jtree-a`,`jtree-b`,`jtree-c`,`jtree-d`].forEach((e,t)=>{D[t].l.length&&n.add(EC(d[e].geometry,d[e].material,D[t].l,D[t].c))}),O.length&&n.add(EC(d[`palm-a`].geometry,d[`palm-a`].material,O)),k.length&&n.add(Z(d[`palm-b`].geometry,d[`palm-b`].material,k)),E){let e=sb(E[0],E[1])-.1,t=iC(d.banyan,E[0],e,E[1],{scale:1.15,rotY:.4}),r=new ta;r.add(t),n.add(r),w.banyan={base:new W(E[0],e,E[1]),crown:new W(E[0],e+4.6,E[1]),r:2.1,foot:new W(E[0]-.8,0,E[1]+2.5),mark:new W(E[0]-.75,0,E[1]+1.75),soft:.009,set:e=>{r.matrixAutoUpdate=!1,r.matrix.copy(e),r.matrixWorldNeedsUpdate=!0}}}let i=[[],[],[]];for(let e=p5.x0+1;e<p5.x1-1;e+=1.15)for(let t=2.1;t<8;t+=1.15){let n=e+($()-.5)*.9,r=l3(e)-t+($()-.5)*.9,a=$(),o=.8+$()*.5;$()<.2||p4(n*.32,6.4,r*.32)<.02||!bx(n,r,.2)||!M(n,r,.45*o)||i[a<.4?0:a<.65?1:2].push(Q(n,sb(n,r)-.03,r,o,o,o,$()*6.28))}[`bush-fern`,`bush-banana`,`bush-leafy`].forEach((e,t)=>i[t].length&&n.add(EC(d[e].geometry,d[e].material,i[t])))}let N=e=>{let t=new gp(1,e),n=t.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=.62+.5*Math.max(0,Math.min(1,(n.getY(e)+.9)/1.8));r.set([t,t,t*.95],e*3)}return t.setAttribute(`color`,new _o(r,3)),t},ee=new sm({vertexColors:!0,flatShading:!0,roughness:.85});ee.onBeforeCompile=e=>{e.uniforms.uT=hC,e.vertexShader=`uniform float uT;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.45;
#else
float ph=0.;
#endif
float sw=clamp(position.y+.6,0.,1.6);
transformed.x+=sin(uT*1.2+ph)*.045*sw;transformed.z+=cos(uT*.9+ph*1.3)*.035*sw;`)},n.add(EC(N(1),ee,S.l,S.c)),C.l.length&&n.add(EC(N(0),ee,C.l,C.c));let P=[];for(let[e,t]of d5())for(let n=0;n<5;n++)P.push(Q(e+($()-.5)*.5,.2,t+($()-.5)*.15,1,.6+$()*.5,1,0,($()-.5)*.3,($()-.5)*.3));n.add(Z(new nd(.05,1,4),Y(`#7d9d5e`),P));let te=(e,t,n,r,i,a=12)=>{let o=new vp(1,1,a,2).rotateX(-Math.PI/2),s=o.attributes.position,c=new Float32Array(s.count*3),l=J(r),u=J(i),d=new G;for(let r=0;r<s.count;r++){let i=s.getX(r)+.5,o=s.getZ(r)*2,f=Math.round(i*a),p=t*Math.sin(Math.PI*Math.min(1,i*1.05))**.7*(f%2?1:.72);s.setXYZ(r,i*e,-n*i*i*e+.25*Math.abs(o)*p,o*p),d.copy(l).lerp(u,i*.9).multiplyScalar(Math.abs(o)<.1?.85:1),c.set([d.r,d.g,d.b],r*3)}return o.setAttribute(`color`,new _o(c,3)),o.computeVertexNormals(),o},ne=new sm({vertexColors:!0,side:2,roughness:.8,flatShading:!0}),F=new ea,re=(e,t,n,r,i,a,o=!1)=>(F.position.set(e,t,n),F.rotation.set(0,r,i,`YZX`),F.scale.setScalar(a),F.updateMatrix(),o?F.matrix:F.matrix.clone()),I=[...Tx(b),...Cx],L=[],R=[],ie=[];for(let e of I){let[t,n]=e.c,r=sb(t,n)-.1,i=Math.cos(e.dir),a=Math.sin(e.dir),o=e.h*Math.sin(e.lean),s=new W(i*o,e.h*Math.cos(e.lean),a*o),c=new Cd(new W,new W(i*o*.85,e.h*.5,a*o*.85),s),l=new Cp(c,14,.11,6,!1),u=l.attributes.position,d=new Float32Array(u.count*3),f=J(`#8a6b4a`),p=new G,m=new W,h=new W;for(let e=0;e<u.count;e++){let t=Math.floor(e/7),n=t/14;c.getPointAt(n,m),h.fromBufferAttribute(u,e).sub(m).multiplyScalar(1-.38*n).add(m),u.setXYZ(e,h.x,h.y,h.z),p.copy(f).multiplyScalar(t%2?.82:1.04),d.set([p.r,p.g,p.b],e*3)}l.setAttribute(`color`,new _o(d,3)),l.computeVertexNormals(),L.push(l.translate(t,r,n));let g=t+s.x,_=r+s.y,v=n+s.z,y=$()*6;for(let e=0;e<8;e++)R.push({x:g,y:_,z:v,yaw:e/8*Math.PI*2+$()*.4,pitch:.3+$()*.25,sc:.85+$()*.3,ph:y+e*.7});for(let e=0;e<2;e++)R.push({x:g,y:_,z:v,yaw:$()*6.28,pitch:1,sc:.55,ph:y+e});for(let e=0;e<3;e++){let t=e*2.1+y;ie.push(Q(g+Math.cos(t)*.12,_-.1,v+Math.sin(t)*.12,.09,.1,.09))}}let ae=new Map;if(d){let e=new Map,t=J(`#fff2c9`),r=J(`#d9f2d0`);for(let n of I){if(E&&Math.hypot(n.c[0]-E[0],n.c[1]-E[1])<=2.2)continue;let i=n.m??(n.lean>.32?`palm-b`:`palm-a`);!p&&i!==`palm-a`&&i!==`palm-b`&&(i=n.lean>.32?`palm-b`:`palm-a`);let a=n.h/Sx[i]*(.95+$()*.1);e.has(i)||e.set(i,{l:[],c:[]});let o=e.get(i);o.l.push(Q(n.c[0],sb(n.c[0],n.c[1])-.1,n.c[1],a,a*(.94+$()*.12),a,-n.dir+($()-.5)*.25)),wx.includes(n.c)&&ae.set(n.c,{m:i,mx:o.l.at(-1)}),o.c.push(new G(1,1,1).lerp($()<.5?t:r,$()*.6).multiplyScalar(.9+$()*.16))}for(let[t,r]of e){let e=t===`palm-a`||t===`palm-b`?d[t]:p[t],i=Z(e.geometry,e.material,r.l,r.c);n.add(i);let a=t===`palm-c`?r.l.findIndex(e=>Math.hypot(e.elements[12]-T.c[0],e.elements[14]-T.c[1])<.01):-1;if(a>=0){let{c:[e,t],h:n,lean:o,dir:s}=T,c=r.l[a].elements[13],l=n*Math.sin(o),u=r.l[a].clone(),d=new ei;w.palm={base:new W(e,c,t),crown:new W(e+Math.cos(s)*l,c+n*Math.cos(o),t+Math.sin(s)*l),r:1.35,foot:new W(e-.55,0,t+.75),mark:new W(e-.55,0,t+.55),soft:.028,set:e=>{i.setMatrixAt(a,d.multiplyMatrices(e,u)),i.instanceMatrix.needsUpdate=!0}}}}}else if(I.length){n.add(X(f7(L),new sm({vertexColors:!0,roughness:.9,flatShading:!0}),0,0,0)),n.add(Z(new xp(1,7,5),Y(`#6b4a2b`),ie));let e=Z(te(1.7,.3,.5,`#3a7234`,`#7fb257`),ne,R.map(e=>re(e.x,e.y,e.z,e.yaw,e.pitch,e.sc)));n.add(e),s.push(t=>{R.forEach((n,r)=>e.setMatrixAt(r,re(n.x,n.y,n.z,n.yaw+Math.sin(t*.7+n.ph)*.04,n.pitch+Math.sin(t*1.1+n.ph)*.05,n.sc,!0))),e.instanceMatrix.needsUpdate=!0})}if(p){let e=e5(I),t=(e,t,r)=>{t.length&&n.add(Z(e.geometry,e.material,t.map(([e,t,n,i])=>Q(e,e8(e,t)-r*i,t,i,i,i,n))))},{warehouse:r,niche:i}=rx,a=[[r.x1+.2,r.z0+.1,.4,1.1],[r.x1+.34,r.z0+.42,2.1,.8],[r.x1+.22,r.z1-.15,3.3,.9],[i.x0-.2,r.z1-.1,1.2,1],[i.x0-.3,r.z0+.5,4.2,.85],[i.x0+.35,r.z1+.22,5.1,.7],[-9.55,15.35,.9,.8],[r.x1-.1,r.z1+.17,1.7,.5],[r.x0+.1,r.z1+.17,3.9,.5],[_5[0]-.16,_5[1]+.08,.7,.55],[_5[0]+.17,_5[1]-.05,2.6,.7],...E?[[1.12,1.5,.3,.75],[1.42,1.42,2.2,.6],[.36,1.5,4,.65],[.68,1.52,5.2,.5]].map(([e,t,n,r])=>[E[0]+e,E[1]+t,n,r]):[]];d&&n.add(Z(d[`bush-fern`].geometry,d[`bush-fern`].material,[Q(r.x1+.45,e8(r.x1+.45,r.z0+.2)-.03,r.z0+.2,.6,.6,.6,1.1)])),n.add(Z(p[`bgrass-a`].geometry,p[`bgrass-a`].material,a.map(([e,t,n,r])=>Q(e,e8(e,t)+eT(e,t)-.02,t,r,r,r,n)))),t(p[`bgrass-a`],e.grass,.02),t(p[`helic-a`],e.helic,.03)}let oe=e=>(e===`palm-a`||e===`palm-b`?d?.[e]:p?.[e])?.geometry;{let e=(e,t)=>{let n=Cx.find(t=>t.c===e),r=t*Math.tan(n.lean)*.8,i=ae.get(e),a=i&&oe(i.m),o=sb(e[0],e[1])-.1+t,s=new W(e[0]+Math.cos(n.dir)*r,o,e[1]+Math.sin(n.dir)*r);return a&&rC(a,i.mx,o,s)||{at:s,r:.11,axis:new W(0,1,0)}},t=e(wx[0],1.05),r=e(wx[1],1.05),i=t.at,a=r.at,o=a.clone().sub(i),c=o.length();o.normalize();let l=i.clone().add(a).multiplyScalar(.5),u=new W(-o.z,0,o.x),d=1.22,f=document.createElement(`canvas`);f.width=128,f.height=256;let p=f.getContext(`2d`),m=e=>(e+d)/(2*d)*128,h=m(-1),g=m(1);p.fillStyle=`#c4ae88`,p.fillRect(h,0,g-h,256);for(let[e,t,n]of[[.62,.86,`#a3543c`],[.5,.56,`#3d7671`],[.9,.96,`#b98a44`],[-.04,.04,`#b39a72`]])for(let r of[-1,1]){let i=m(r*e),a=m(r*t);p.fillStyle=n,p.fillRect(Math.min(i,a),0,Math.abs(a-i),256)}for(let e=0;e<256;e+=3)p.fillStyle=e%6?`rgba(255,250,235,.22)`:`rgba(90,60,30,.2)`,p.fillRect(h,e,g-h,1);for(let e=Math.ceil(h);e<g;e+=3)p.fillStyle=e%6?`rgba(90,60,30,.16)`:`rgba(255,250,235,.18)`,p.fillRect(e,0,1,256);for(let e=0;e<900;e++)p.fillStyle=`rgba(${Math.random()<.5?`80,55,30`:`255,255,240`},${.05+Math.random()*.08})`,p.fillRect(h+Math.random()*(g-h),Math.random()*256,1,2+Math.random()*3);for(let[e,t]of[[0,h],[g,128]])for(let n=0;n<256;n+=4)p.fillStyle=(n>>2)%5?`#bba684`:`#a3543c`,p.fillRect(e,n,t-e,2);let _=new Su(f);_.colorSpace=Ct,_.anisotropy=4;let v=[],y=[],b=[],x=[],S=[];for(let e=0;e<=28;e++)for(let t=0;t<=14;t++){let n=e/28,r=(t/14*2-1)*d,a=.13+n*.74,s=Math.sin(n*Math.PI),f=Math.sin(Math.min(1,n*2.4,(1-n)*2.4)*Math.PI/2)**.8,p=Math.max(-1,Math.min(1,r)),m=Math.max(0,Math.abs(r)-1)/.21999999999999997,h=i.clone().addScaledVector(o,a*c).addScaledVector(u,p*.44*Math.max(.03,f)).sub(l);h.y+=-.44*s**.9-.09*(1-p*p)*s-m*.09*f,v.push(h),x.push(n),S.push(p*f),y.push(t/14,n)}for(let e=0;e<28;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+14+1;b.push(n,r,n+1,r,r+1,n+1)}let C=new is,w=new K(v.flatMap(e=>[e.x,e.y,e.z]),3);w.setUsage(nn),C.setAttribute(`position`,w),C.setAttribute(`uv`,new K(y,2)),C.setIndex(b),C.computeVertexNormals();let T=new xc(C,new sm({map:_,roughness:.97,side:2,alphaTest:.5}));T.position.copy(l),T.castShadow=!0,T.frustumCulled=!1;let E=Y(`#d9c391`),D=new ta;D.add(T);for(let[{at:e,r:n,axis:a},s]of[[t,.13],[r,.87]]){let t=i.clone().addScaledVector(o,s*c).add(new W(0,-.02,0));D.add(new xc(new Cp(new md([e,e.clone().lerp(t,.5).add(new W(0,-.03,0)),t]),6,.014,5),E)),D.add(X(new xp(.035,8,6),E,t.x,t.y,t.z,!1));let r=new ir().setFromUnitVectors(new W(0,0,1),a);for(let t of[-.02,.02])D.add(new xc(new Sp(n+.012,.02,6,18).applyQuaternion(r).translate(e.x+a.x*t,e.y+a.y*t,e.z+a.z*t),E))}n.add(D);let O=new ir,k=new W;s.push(e=>{for(let t=0;t<v.length;t++){let n=x[t],r=S[t],i=Math.sin(n*Math.PI),a=e-.35*Math.abs(n-.5),s=(.15*Math.sin(a*1.05)+.045*Math.sin(a*2.3+1.1)+.02*Math.sin(a*3.7+r*2))*i**.85;k.copy(v[t]),k.y*=1+.025*Math.sin(e*2.1),k.y+=.012*i*r*r*Math.sin(e*5.3+n*9),k.applyQuaternion(O.setFromAxisAngle(o,s)),w.setXYZ(t,k.x,k.y,k.z)}w.needsUpdate=!0,C.computeVertexNormals()})}let se=[],ce=[];for(let[e,t,n,r]of l5()){let i=sb(e,t)-.02,a=$()*6.28;if(r===0)for(let r=0;r<6;r++)se.push(re(e,i,t,a+r/6*6.28+$()*.3,.55+$()*.3,n));else for(let r=0;r<3;r++)ce.push(re(e,i,t,a+r/3*6.28+$()*.4,.95+$()*.3,n*1.1))}if(d){let e=[],t=[];for(let[n,r,i,a]of l5())M(n,r,.4*i)&&(a===0?e:t).push(Q(n,sb(n,r)-.03,r,i,i,i,$()*6.28));e.length&&n.add(Z(d[`bush-fern`].geometry,d[`bush-fern`].material,e)),t.length&&n.add(Z(d[`bush-banana`].geometry,d[`bush-banana`].material,t));let r=[[],[],[],[]];for(let[e,t,n,i]of u5())r[i].push(Q(e,e8(e,t)-.04,t,n,n,n,$()*6.28));let i=[d[`bush-fern`],d[`bush-banana`],d[`bush-leafy`],p?p[`helic-a`]:d[`bush-fern`]];r.forEach((e,t)=>e.length&&n.add(Z(i[t].geometry,i[t].material,e)))}else n.add(Z(te(.85,.17,.45,`#2c5f30`,`#5c9542`),ne,se)),n.add(Z(te(1,.3,.3,`#4a8a3a`,`#8cbf5e`,8),ne,ce));return{rockG:m,J:d,B:p,shaken:w}}var uk=[[1.12,2.055,.88],[-.51,1.915,.73],[.3,.45,-1.36]];function dk(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.uniforms.uLanK=t,i.uniforms.uLanP=n,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLan;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLan = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLan; uniform float uLanK; uniform vec3 uLanP[${uk.length}];`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      if (uLanK > .01) {
        float lan = 0.;
        for (int i = 0; i < ${uk.length}; i++) { vec3 d = uLanP[i] - vLan; float q = dot(d, d); lan += max(0., dot(normal, normalize((viewMatrix * vec4(d, 0.)).xyz)) * .85 + .15) / (.35 + q * 1.6); }
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .6, .28) * lan * uLanK * .34;
      }`)},e.customProgramCacheKey=()=>`${i}|lan`,e.needsUpdate=!0}function fk(e,t){let{S:n,anim:r,env:i}=e,{mist:a,rings:o,puffs:s,gy:c,whx:l,whz:u,store:d,storeY:f,wh:p,hut:m,ball:h,hx:g,hz:_,bulbs:v,bridgeTop:y,lampM:b,poolG:x,poolM:S,woodDarkM:C,J:w}=t,T=[],E=e=>T.push([e,e.color.clone()]);a.forEach(e=>E(e.material)),o.forEach(e=>E(e.material)),s.forEach(e=>E(e.material));let D=[],O=new sm({color:J(`#3d5a66`),roughness:.3,emissive:J(`#ff8f2e`),emissiveIntensity:0}),k=m?new td(.168,.168,.02,16).rotateX(Math.PI/2):new Eu(.44,.4,.02),A=c(l,u),j=[...m?[[g-1.18,p8+1.2,_+.566,0]]:[[g-.5,p8+1.05,r8.z1+.02,0],[r8.x1+.02,p8+1.05,_,Math.PI/2],[r8.x0-.02,p8+1.05,_,Math.PI/2]],...d?[[l+.05,f+1.42,p.z1-.37,0]]:[[l-.35,A+.75,p.z1+.02,0]]],M=j.length-+!!d,N=.45,ee=new ug(J(`#ffb066`),d?N:0,2.4,2);d&&(ee.position.set(l+.05,f+1.3,p.z1-.4),n.add(ee));let P=j.map(([e,t,r,i],a)=>{if(a<M){let a=X(k,O,e,t,r,!1);a.rotation.y=i,n.add(a)}let o=xC(`rgba(255,190,110,0.9)`,!0);return o.position.set(e+Math.sin(i)*.25,t,r+Math.cos(i)*.25),o.scale.setScalar(d&&a===M?.75:m?.6:1.3),n.add(o),D.push(o),o}),te=w?.32:0,ne=w?1.38:1.05,F=y5.deck,re=b5.map(e=>{let[t,n]=e,r=F.includes(e)?-1:1,i=x5(t,n)??sb(t,n);return{x:t,z:n,y:i,sd:r,at:new W(t+te*r,i+ne,n)}});if(w){n.add(Z(w.lantern.geometry,w.lantern.material,re.map(e=>Q(e.x,e.y,e.z,1,1,1,e.sd<0?Math.PI:0)))),n.add(Z(new td(.055,.055,.17,8),b,re.map(({at:e})=>Q(e.x,e.y,e.z))));let e=Z(new xp(.03,8,6),b,v.map(e=>Q(e.x,e.y,e.z))),t=Z(new td(.012,.017,.03,6),Y(`#3a2f24`),v.map(e=>Q(e.x,e.y+.035,e.z)));e.castShadow=t.castShadow=!1,n.add(e,t)}else n.add(Z(new td(.035,.045,1,6),C,re.map(({x:e,z:t,y:n})=>Q(e,n+.48,t,1,.96,1)))),n.add(Z(new Eu(.17,.2,.17),b,re.map(({x:e,z:t,y:n})=>Q(e,n+ne,t))));let I=d?[-2.02,1.44].map(e=>new W(l+e,f+1.64,u+1.35)):[];n.add(Z(new td(.009,.009,.2,5),C,I.map(e=>Q(e.x,e.y+.21,e.z)))),n.add(Z(new td(.055,.05,.15,8),b,I.map(e=>Q(e.x,e.y,e.z)))),n.add(Z(new td(.014,.086,.065,8),C,I.map(e=>Q(e.x,e.y+.105,e.z)))),n.add(Z(new td(.062,.05,.03,8),C,I.map(e=>Q(e.x,e.y-.085,e.z))));let L=[];if(d){let e=l-1.92,t=l+1.34,r=f+1.88,i=u+1.33,a=[];for(let n=0;n<3;n++){let o=a=>new W(e+(t-e)*(n+a)/3,r-.52*a*(1-a),i);a.push(new Cp(new md([0,.25,.5,.75,1].map(o)),10,.009,5,!1));for(let e=0;e<4;e++){let t=o((e+.5)/4);L.push(t.setY(t.y-.045))}}let o=Z(new xp(.032,8,6),b,L.map(e=>Q(e.x,e.y,e.z)));o.castShadow=!1,n.add(o,X(f7(a),Y(`#d9c391`),0,0,0,!1))}let R=[SC([...re.map(e=>e.at),...I],.75,.75),SC([...v,...L],.34,.6)];n.add(...R),D.push(...R);{let e=(i8.z0+i8.z1)/2,t=(a8.x0+a8.x1)/2,r=m8+.015,i=[],a=(e,t,n)=>Array.from({length:e},(r,i)=>t+(n-t)*i/(e-1));for(let t of a(4,y5.top[0][0],y5.top[2][0]))i.push(Q(t,r,e,4.6,1,1.7));for(let e of a(4,y5.stem[0][1],a8.z1-1.3))i.push(Q(t,r,e,1.7,1,4.4));for(let[e,t]of y5.deck)i.push(Q(e-.6,r,t,3.4,1,3.2));i.push(Q(n8.x0+1.9,r,n8.z1-1.3,4.2,1,3.6));let o=(e,t,n,r,a,o)=>i.push(Q(e,n+(a-n)*o+.09,t+(r-t)*o,1.7,1,3,0,Math.atan2(n-a,r-t)));o(t,o8.z0,m8,o8.z1,re[y5.top.length+y5.stem.length-1].y,.6);for(let e of[.8,.25])o(f8.x,f8.z1,y.y,f8.z0,m8,e);d&&i.push(Q(l-.3,c(l,p.z1+.6)+.1,p.z1+.55,4.4,1,1.7));for(let e of I)i.push(Q(e.x,c(e.x,e.z+.2)+.13,e.z+.2,2,1,1.7));let s=X(f7(i.map(e=>x.clone().applyMatrix4(e))),S,0,0,0,!1);s.renderOrder=6,n.add(s),D.push(s)}if(m){let e=uk.map(([e,t,n])=>new W(g+e,p8+t,_+n)),t=Z(new td(.037,.033,.115,8),b,e.map(e=>Q(e.x,e.y,e.z)));t.castShadow=!1,n.add(t);for(let t of e){let e=xC(`rgba(255,190,105,0.9)`,!0);e.position.copy(t),e.scale.setScalar(.42),n.add(e),D.push(e),R.push(e)}for(let[e,t,r,i]of[[.7,.018,.2,2],[.5,.018,-1,1.4],[-.5,.018,1.2,1.2],[.1,.018,2.6,3.2]]){let a=X(x,S,g+e,p8+t,_+r,!1);a.scale.setScalar(i),a.renderOrder=6,n.add(a),D.push(a)}let a={value:0},o={value:e.map((e,t)=>e.clone().add(new W(0,t===2?.15:0,t===2?.1:-.12)))};for(let e of[m.material,h?.material])e&&dk(e,a,o);r.push(e=>{a.value=i.nightK*(.94+.06*Math.sin(e*2.7))})}return{lampM:b,nightOnly:D,poolG:x,poolM:S,unlitList:T,winM:O,storeLight:ee,STORE_DAY:N,STORE_NIGHT:1.2,lampGlows:R,winGlows:P}}var pk={clown:{speed:.6,turn:3.4,pause:[.3,.9],pauseP:.35,burst:.3,cycle:[.3,.5],depth:.2,reach:.45,radius:.28,path:`home`},tang:{speed:.72,turn:1.6,pause:[.4,1],pauseP:.06,burst:0,cycle:[1,0],depth:.35,reach:1,radius:.6,path:`roam`},puffer:{speed:.3,turn:2.2,pause:[1.2,3],pauseP:.55,burst:0,cycle:[1,0],depth:.25,reach:.6,radius:.08,path:`roam`},ray:{speed:.55,turn:.9,pause:[.3,.8],pauseP:.05,burst:.45,cycle:[2.2,1.6],depth:.9,reach:1,radius:.6,path:`roam`},dorado:{speed:1.15,turn:2.6,pause:[.3,.6],pauseP:.05,burst:1,cycle:[.55,1.15],depth:.35,reach:1,radius:.55,path:`roam`},horse:{speed:.2,turn:1.2,pause:[1,2.5],pauseP:.5,burst:0,cycle:[1,0],depth:.5,reach:.7,radius:.05,path:`roam`},mandarin:{speed:.75,turn:4,pause:[.5,1.3],pauseP:.7,burst:0,cycle:[1,0],depth:.55,reach:.6,radius:.1,path:`roam`},blob:{speed:.2,turn:.8,pause:[1.5,4],pauseP:.6,burst:.8,cycle:[1.1,1.9],depth:1,reach:.5,radius:.3,path:`roam`},lantern:{speed:.26,turn:1.1,pause:[1.2,3],pauseP:.5,burst:.5,cycle:[.9,1.1],depth:.6,reach:.7,radius:.2,path:`roam`},shark:{speed:.72,turn:1.4,pause:[.2,.3],pauseP:0,burst:0,cycle:[1,0],depth:.3,reach:1,radius:.6,path:`patrol`}},mk={0:{speed:1.6,turn:1.5,reach:.6,pause:.5},1:{speed:1.25,turn:1.2,reach:.8,pause:.8},2:{speed:1,turn:1,reach:1,pause:1}},hk=-.13,gk=-.62,_k={fry:.75,teen:1,adult:1.15,shiny:1.4},vk=.85,yk={fry:1,teen:1,adult:1.2,shiny:1.4},bk={ray:.75,horse:1.15},xk={ray:1.45,shark:1.3,blob:.92};function Sk(e,t,n,r){let i=(t===0&&e===`dorado`?1.18:t===2?n?yk.shiny:yk.adult:1)*(bk[e]??1),a=o7(e).L*c7[t]*vk*i,o=t===0?_k.fry:t===1?_k.teen:n?_k.shiny:_k.adult;return Math.min(a,o*(xk[e]??1)/Math.max(.5,r))}var Ck=e=>Math.atan2(Math.sin(e),Math.cos(e)),wk=(e,t,n)=>Math.max(t,Math.min(n,e));function Tk(e){let t=e.seed>>>0||1,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=pk[e.id],i=mk[e.stage],a=Math.max(.1,e.half-e.len*.55-.12),o=r.speed*i.speed*e.len*(e.shiny?.7:1),s=r.turn*i.turn,c=e.id===`horse`,l=(e.seed*31+7)%0x7fffffff||1,u=e.shiny?0:r.depth,d=()=>{l=l*16807%0x7fffffff,u=e.shiny?0:wk(r.depth+(l/0x7fffffff*2-1)*.35,0,1)},f=Math.min(hk,-(e.top??e.len*.26)-(c?e.shiny?.12:.17:.03)),p=c?f-.16:Math.min(gk,f-.25),m=e.tail??e.len*.55,h=e.half-.15,g=e.len*.3+.08,_=s*4,v=e.len*r.radius,y=c?-(e.top??e.len*.26)-.04:-(e.top??e.len*.26)*.45,b=()=>(e.shiny?7:10)+n()*(e.shiny?8:15),x=(n()*2-1)*a*.6,S=(n()*2-1)*a*.6,C=f+(p-f)*u,w=n()*Math.PI*2,T=o*.5,E=0,D=0,O=0,k=n()*2,A=0,j=2+n()*8,M=0,N=!1,ee=!1;e.from&&(x=wk(e.from.x,-a,a),S=wk(e.from.z,-a,a),w=e.from.heading);let P={x,y:C,z:S,heading:w,speed:T,pace:.5,turnRate:0,vy:0,brake:0,paused:!1,legs:0,surf:0,splash:0,thrust:1,eating:!1},te=[(n()*2-1)*a*.45,(n()*2-1)*a*.45],ne=n()<.5?1:-1,F=null,re=null,I=()=>{d();let e=a*2*r.reach*i.reach,t=a*.8;if(re&&n()<.45){E=wk(re[0]*.72,-t,t),D=wk(re[1]*.72,-t,t),ee=!0;return}if(r.path===`patrol`){n()<.08&&(ne=-ne);let e=Math.atan2(S,x)+ne*(.9+.3*n()),t=a*(.72+.12*n());E=Math.cos(e)*t,D=Math.sin(e)*t,ee=!1;return}let o=[0,0],s=-1/0;for(let i=0;i<8;i++){let i=w+(n()*2-1)*2,a=e*(.45+.55*n()),c=r.path===`home`,l=wk((c?te[0]:x)+Math.cos(i)*a,-t,t),u=wk((c?te[1]:S)+Math.sin(i)*a,-t,t),d=Math.hypot(l-x,u-S)-Math.abs(Ck(Math.atan2(u-S,l-x)-w))*v*.8;d>s&&(o=[l,u],s=d)}[E,D]=o,ee=n()<r.pauseP};I();let L=(t,c,l)=>{let d=F?Math.max(o*2.4,2.1):o*(1-.4*l)*c;if(F){let t=Math.atan2(F[1]-S,F[0]-x),n=e.len*.5;E=wk(F[0]-Math.cos(t)*n,-a,a),D=wk(F[1]-Math.sin(t)*n,-a,a),ee=!0,O=0}let te=Math.hypot(E-x,D-S),ne=!!F&&te<.12+e.len*.1;O>0?(O-=t)<=0&&I():!F&&te<(ee?g:Math.max(g,Math.min(v*1.6,a*.6)))&&(P.legs++,ee?O=(r.pause[0]+n()*(r.pause[1]-r.pause[0]))*i.pause:I());let re=Math.atan2(D-S,E-x),L=Math.min(T*.9+v,te),R=x+Math.cos(w)*L,ie=S+Math.sin(w)*L;F?re=ne?Math.atan2(F[1]-S,F[0]-x):re:(Math.abs(R)>a||Math.abs(ie)>a)&&(re=Math.atan2(-S,-x));let ae=O>0||ne,oe=ae?0:d*(ee?wk(te/(e.len*1.5),.35,1):1)*(1-.3*Math.abs(Ck(re-w))/Math.PI);if(r.burst>0&&!ae&&!F){let[e,n]=r.cycle;k=(k+t)%(e+n);let i=k<e;oe*=1+((i?1.6:.5)-1)*r.burst,P.thrust+=((i?1:1-r.burst)-P.thrust)*Math.min(1,t*9)}else P.thrust+=(1-P.thrust)*Math.min(1,t*4);let se=T;T+=(oe-T)*Math.min(1,t*(F?7:oe<T?4:2.5));let ce=F?Math.max(s,7):Math.min(s,Math.max(T,d*.1)/v),le=ae&&!ne?0:wk(Ck(re-w)*2.2,-ce,ce),ue=F?Math.max(_,30):_;A=wk(A+wk(le-A,-ue*t,ue*t),-ce,ce),w=Ck(w+A*t),x+=Math.cos(w)*T*t,S+=Math.sin(w)*T*t;let z=x-Math.cos(w)*m,de=S-Math.sin(w)*m;Math.abs(z)>h&&(x-=z-Math.sign(z)*h),Math.abs(de)>h&&(S-=de-Math.sign(de)*h),x=wk(x,-a,a),S=wk(S,-a,a);let fe=f+(p-f)*wk(u+.3*l,0,1);(j-=t)<=0&&M<=0&&!ae&&(M=1.2+n()*1.2,N=!1,j=b());let pe=M>0||!!F,me=C;C+=((pe?y:fe)-C)*Math.min(1,t*(pe?1.6:.6));let he=wk((C-f)/Math.max(.001,y-f),0,1);pe&&!F&&he>.85&&(M-=t,N||(N=!0,n()<.7&&P.splash++)),P.surf=he<.02?0:he,P.x=x,P.z=S,P.y=C,P.heading=w,P.speed=T,P.pace=o>0?T/o:0,P.turnRate=A,P.vy=t>0?(C-me)/t:0,P.brake=wk((se-T)/Math.max(.001,d*t*2),0,1),P.paused=ae,P.eating=ne};return{out:P,beg(e){re=e},lure(e){F=e,e||(O=0,I())},step(e,t={}){let n=wk(Number.isFinite(e)?e:0,0,2),r=wk(t.slow??1,0,1),i=wk(t.night??0,0,1);for(n===0&&L(0,r,i);n>0;){let e=Math.min(.05,n);L(e,r,i),n-=e}return P}}}var Ek=J(`#2f5f4c`),eA=J(`#4b7d5a`),tA=J(`#7da06a`);function nA(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=new G,d=Math.cos(e),f=Math.sin(e),p=[.55,.85,1,.95,.85,.62,.2];for(let l=0;l<=6;l++)for(let m of[-1,0,1]){let h=l/6,g=.02+t*h,_=.05*Math.sin(h*5.2+e*4)*h,v=m*n*p[l]*(1+.16*Math.sin(l*2.4+m+e*3))/2+_,y=r*(1-h)+.035*a*Math.sin(h*3.1)-i*h*h-(m?.014:0);o.push(g*d-v*f,y,g*f+v*d);let b=new W(.35*h,1,m*.45).normalize();s.push(b.x*d-b.z*f,b.y,b.x*f+b.z*d),u.copy(Ek).lerp(eA,Math.min(1,h*1.3+a*.4)).lerp(tA,a*(m?.3:.75)*(.3+.7*h)),c.push(u.r,u.g,u.b,(a?.95:.85)*(1-(a?.35:.75)*h*h))}for(let e=0;e<6;e++)for(let t of[0,1]){let n=e*3+t;l.push(n,n+1,n+3,n+1,n+4,n+3)}let m=new is;return m.setAttribute(`position`,new K(o,3)),m.setAttribute(`normal`,new K(s,3)),m.setAttribute(`color`,new K(c,4)),m.setIndex(l),m}function rA(){let e=[-1.45,1.4,-.8,.85,-.3,.3].map((e,t)=>nA(e,.46+.1*Math.sin(t*2.3),.13,.02,.03,0)),t=[2.4,-2.2,-1.2,1.15,-.5,.1,.6].map((e,t)=>nA(e,.22+.05*Math.sin(t*1.9),.12,.05,.03,1));return f7([...e,...t])}function iA(){let e=new sm({vertexColors:!0,roughness:.75,side:2,transparent:!0,depthWrite:!1});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uT:hC,uTint:vC,cSea:{value:J(`#2F8F8B`)}}),e.vertexShader=`uniform float uT;varying float vSea;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*2.3,far=length(position.xz);transformed.y+=sin(uT*.9+ph+position.x*6.)*.05*far;transformed.z+=cos(uT*.7+ph+position.x*4.)*.07*far;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSea=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;`),e.fragmentShader=`varying float vSea;uniform vec3 uTint,cSea;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,d_.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*uTint*.16;float deep=smoothstep(.0,-.4,vSea);outgoingLight=mix(outgoingLight,cSea*uTint,.65*deep);diffuseColor.a*=1.-.8*deep;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`algae`,e}var aA=[[1,-1,0,1.15],[-1,1,.05,1.05],[1,1,.1,1.1],[.78,-1.02,.15,.95],[1.02,.76,.18,.9],[-.76,1.02,.2,.95],[1.02,-.78,.22,1],[.2,-1.03,.26,1.05],[.76,1.03,.34,.9],[1.03,.12,.36,1.1],[.36,-1.02,.4,.85],[-1.02,.78,.42,.95],[.2,-1,.46,1,1],[-.12,1.03,.5,1.05],[.56,-1.02,.55,1.1],[1.02,-.56,.57,.9],[.86,-.84,.6,1.1],[-.55,1.02,.62,1.1],[1.02,.3,.65,.9],[.6,-1,.67,1,1],[-1.02,.55,.7,1.05],[.85,.86,.72,1.05],[.04,-1.02,.75,.9],[1.02,-.06,.78,.95],[-.86,.85,.8,1.05],[.1,1.03,.82,.85],[-.12,-1,.84,.9,1],[-1.02,.08,.86,.9]],oA=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},sA=e=>aA.map(([t,n,r,i,a=0],o)=>{let s=oA(e+1,o+1),c=oA(o+7,e+3);return{x:t+(Math.abs(t)<.95?(s-.5)*.12:0),z:n+(Math.abs(n)<.95?(s-.5)*.12:0),a:(Math.abs(t)>.95&&Math.abs(n)>.95?Math.atan2(-n,-t):Math.abs(t)>Math.abs(n)?Math.atan2(0,-t):Math.atan2(-n,0))+(c-.5)*.9,b:r,s:i*(.85+.3*c),hang:a}}).sort((e,t)=>t.hang-e.hang||e.z-t.z);function cA(e,t){let n=new Map,r=null,i=null,a=new ea,o=t/2-.06,s=J(`#ffffff`),c=J(`#c9e6dc`),l=J(`#ffeeb8`);return a.rotation.order=`YZX`,{set(t,a,o,u){let d=n.get(t);if(!d){if(!o)return;let u=sA(t),f=new bl(r??=rA(),i??=iA(),u.length);f.renderOrder=2.5,f.frustumCulled=!1,f.receiveShadow=!0,f.userData.live=!0,u.forEach((e,n)=>f.setColorAt(n,s.clone().lerp(n%5==2?l:c,oA(n,t)*.8))),e.add(f),n.set(t,d={im:f,at:u,c:a,want:0,g:0,out:0})}o&&!d.want&&(d.g=0,d.out=0),o&&(d.im.visible=!0),d.want=o,u||(d.g=o,o||(d.im.visible=!1))},frame(e,t){for(let r of n.values())if(r.im.visible){if(r.want)r.g=r.want<r.g?r.want:Math.min(r.want,r.g+t*.5);else if((r.out+=t/.9)>=1){r.im.visible=!1,r.g=r.out=0;continue}r.at.forEach((t,n)=>{let i=r.c[0]+t.x*o,s=r.c[1]+t.z*o,[c,l,u]=gC(i,s,e),d=r.g<=t.b?0:.45+.55*Math.min(1,(r.g-t.b)/.35),f=.03+l;if(r.out){let e=Math.max(0,Math.min(1,(r.out-oA(n,3)*.25)/.75));f+=.07*Math.sin(Math.min(1,e*5)*Math.PI)-.55*e*e,d*=1-.75*e*e}a.position.set(i+c,f-t.hang*.02,s+u),a.rotation.set(0,-t.a,t.hang?-1.15:.02*Math.sin(e*.9+n)),a.scale.setScalar(Math.max(1e-4,d*t.s)),t.hang&&(a.scale.x*=1.35),a.updateMatrix(),r.im.setMatrixAt(n,a.matrix)}),r.im.instanceMatrix.needsUpdate=!0}}}}function lA(e){if(!e)return null;let t=[];for(let n of e.split(`,`).slice(0,12)){let e=n.trim();if(e===`-`){t.push(null);continue}let r=/^([a-z]+)\.([012])(s?)$/.exec(e);if(!r||!s7.includes(r[1]))return null;t.push({id:r[1],stage:Number(r[2]),shiny:r[3]===`s`&&r[2]===`2`})}return t.length?t:null}var uA=new Set([`puffer`,`ray`,`horse`,`blob`,`lantern`]);function dA(e){return e.map(e=>e?`${e.id}.${e.stage}${e.shiny&&e.stage===2?`s`:``}`:`-`).join(`,`)}function fA(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(11,58,64,1)`),n.addColorStop(.5,`rgba(11,58,64,0.7)`),n.addColorStop(1,`rgba(11,58,64,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Su(e);return r.colorSpace=Ct,r}function pA(e,t,n,r){let i=new xc(new vp(n,r).rotateX(-Math.PI/2),new lc({map:yC(`rgba(11,58,64,1)`),transparent:!0,opacity:.42,depthWrite:!1}));return i.position.set(e,.012,t),i.renderOrder=4,i}async function mA(i,a){let{S:c,foam:m,anim:h,env:g}=i,{woodM:_,pileM:v,woodDarkM:y,J:b,lampM:x,poolG:S,poolM:C}=a,w=.9,T=new am({uniforms:{cNet:{value:J(`#2c4f4a`)},cRope:{value:J(`#c9b48a`)},uT:hC,uTint:vC},transparent:!0,depthWrite:!1,side:2,vertexShader:`uniform float uT;${_C}varying vec2 vU;void main(){vU=uv;vec3 p=position+swell(position.xz,uT)*smoothstep(${.96.toFixed(3)},${.6000000000000001.toFixed(3)},uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform vec3 cNet,cRope,uTint;varying vec2 vU;void main(){
 vec2 q=vec2(vU.x*${(3/.11).toFixed(1)},vU.y*${(1/.11).toFixed(1)});vec2 g=abs(fract(vec2(q.x+q.y,q.x-q.y)*.5)-.5);
 float line=1.-smoothstep(.0,.12,min(g.x,g.y));
 float up=step(${w.toFixed(3)},vU.y);
 float a=mix(line*smoothstep(0.,.7,vU.y)*.3,line*.62,up);
 a=max(a,smoothstep(${.888.toFixed(3)},${w.toFixed(3)},vU.y)*smoothstep(${.93.toFixed(3)},${w.toFixed(3)},vU.y)*.35);
 float top=smoothstep(.975,.99,vU.y);
 vec3 c=mix(cNet,cRope,top)*uTint;
 gl_FragColor=vec4(c,max(a,top*.95));
 #include <colorspace_fragment>
}`}),E=(()=>{try{return null}catch{return null}})(),D=lA(null)??[{id:`clown`,stage:2,shiny:!0},{id:`tang`,stage:2,shiny:!1},{id:`puffer`,stage:1,shiny:!1},{id:`dorado`,stage:0,shiny:!1}],O=lA(E)??D,k=new vp(3,3).rotateX(-Math.PI/2),A=new lc({visible:!1}),j=e(`leap`)!==null,M=[],N=cA(c,3),ee=0,P=new vp(1,1).rotateX(-Math.PI/2),te=fA(),ne=bC(),F=(e,t)=>{let n=t&&e.spec?.id===t.id?e.fishes[0]?.sw.out:void 0;for(let t of e.fishes)c.remove(t.f.root,t.shadow),t.f.dispose(),t.shadow.material.dispose(),t.halo&&(c.remove(t.halo),t.halo.material.dispose());if(e.fishes.length=0,e.fish=[],e.spec=t,!t)return;let r=oO(t.id,t.stage,t.shiny,{time:hC,under:.15,lite:!0,seed:e.index+ee}),i=r.mesh.geometry;i.boundingBox||i.computeBoundingBox();let a=Sk(t.id,t.stage,t.shiny,i.boundingBox.max.x-i.boundingBox.min.x);r.root.scale.setScalar(a/r.sp.L/c7[t.stage]),r.root.rotation.order=`YXZ`,r.root.traverse(e=>{e.castShadow=!1;let t=e.material;if(t){e.renderOrder=e instanceof xc?3:4;for(let e of Array.isArray(t)?t:[t])e.transparent=!0}}),c.add(r.root);let o=r.sp.puff?1+.15*(t.stage===2?t.shiny?1.12:1:r.puff0):1,s=i.boundingBox.max.y*a*o,l=-i.boundingBox.min.x*a,u=Tk({...t,len:a,top:s,tail:l,half:1.5,seed:(e.index+1)*7919+ ++ee*104729,from:n&&{x:n.x,z:n.z,heading:n.heading}}),d=Math.max(.35,(i.boundingBox.max.z-i.boundingBox.min.z)*1.15)*a,f=new xc(P,new lc({map:te,transparent:!0,opacity:.48,depthWrite:!1}));r.sp.id===`horse`?f.scale.set(a*.8,1,a*.36):f.scale.set(a*1.25,1,d*1.35),f.userData.s0=f.scale.clone(),f.renderOrder=0,c.add(f);let p=null;t.stage===2&&t.shiny&&((p=new xc(P,new lc({map:ne,color:J(r.sp.fin.tip??r.sp.side),transparent:!0,opacity:.35,depthWrite:!1}))).scale.set(a*2,1,a*2),p.renderOrder=3,c.add(p)),e.fishes.push({f:r,sw:u,len:a,fq:r.u.uFreq.value,turn:0,slow:1,ripT:0,splash:0,kick:0,gulp:0,joy:-9,s0:r.root.scale.x,top:s,lean:0,trick:null,trickAt:4+Math.random()*6,leap:null,leapAt:j?1+Math.random():(t.shiny?8:15)+Math.random()*25,shadow:f,halo:p}),e.fish=[r]};for(let e=1;e<=12;e++){let[t,n]=_8(e),r=X(k,A,t,.12,n,!1);c.add(r);let i={index:e-1,unlocked:e<=4,fish:[],spec:null,hit:r,c:[t,n],fishes:[]};r.userData.pen=i,M.push(i),e<=4&&F(i,O[e-1]??null)}let re=[`pen-buoy`,`pen-ring`,`pen-bucket`,`pen-scoop`,`egret-a`],I=await Promise.all(re.map(e=>aC(e))).then(e=>Object.fromEntries(re.map((t,n)=>[t,e[n]]))).catch(()=>null),L=new td(.03,.045,.22,7),R=Y(`#2f5f52`),ie=new td(.042,.042,.12,8).translate(0,.225,0),ae=f7([new td(.012,.062,.05,8).translate(0,.31,0),new td(.055,.055,.02,8).translate(0,.16,0)]),oe=Y(`#4a3524`),se=SC(Array.from({length:40},()=>new W),.8,.75),ce=se.geometry.attributes.position;if(c.add(se),I){let e=I[`pen-buoy`].material;e.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 aRest; varying float vRope;
`+e.vertexShader.replace(`#include <project_vertex>`,`vec4 mvPosition = instanceMatrix * vec4(transformed, 1.);
float ropeT = clamp((-.09 - position.y) / 1.81, 0., 1.) * step(position.y, -.11) * aRest.w;
if (ropeT > 0.) { vec3 hook = (instanceMatrix * vec4(0., -.09, 0., 1.)).xyz; mvPosition.xyz = mix(hook, vec3(aRest.x, -aRest.y, aRest.z), ropeT) + vec3(transformed.x, 0., transformed.z); }
vRope = ropeT * aRest.y;
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=`varying float vRope;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= mix(vec3(1.), vec3(.3, .68, .72), smoothstep(0., 1.9, vRope));`)},e.customProgramCacheKey=()=>`buoy-rope`}let le=new vp(.52,.52).rotateX(-Math.PI/2),ue=new lc({map:yC(`rgba(255,255,255,1)`),color:J(`#c9f1ee`),transparent:!0,opacity:.5,depthWrite:!1}),z=(e,t=!1)=>{let n=new ta,r=[],i=[];for(let t=1;t<=e;t++){let[e,n]=_8(t),r=1.5;i.push({x:e-r+.62,z:n-r+.62,ph:t*2.3,ry:t*1.9})}let a=[];{let n=1.5,i=(h8-3)/2,o=(e,t)=>`${e.toFixed(2)},${t.toFixed(2)}`,s=new Map;for(let e=1;e<=12;e++)s.set(o(..._8(e)),e);let c=(e,t)=>s.get(o(e,t)),l=new Set,u=new Set,d=!1,f=(e,t)=>{let n=`${Math.round(e*6)},${Math.round(t*6)}`;u.has(n)||(u.add(n),r.push({x:e,z:t,nu:d}))};for(let r=1;r<=e;r++){let[s,u]=_8(r);d=t&&r===e;for(let[e,t]of[[0,-1],[0,1],[-1,0],[1,0]]){let r=n+(c(s+e*3.375,u+t*3.375)?i:0),p=s+e*r,m=u+t*r;if(l.has(o(p,m)))continue;l.add(o(p,m));let h=t===0?0:1,g=e===0?0:1,_=-1.5-(c(s-h*3.375,u-g*3.375)?i:0),v=n+(c(s+h*3.375,u+g*3.375)?i:0),y=[p+h*_,m+g*_],b=[p+h*v,m+g*v];a.push({x0:y[0],z0:y[1],x1:b[0],z1:b[1],nu:d}),f(...y),f(...b)}}}let o=e=>{let t=Math.hypot(e.x1-e.x0,e.z1-e.z0),n=Math.atan2(-(e.z1-e.z0),e.x1-e.x0);return new vp(t-.06,1,Math.max(8,Math.round(t*6)),6).translate(0,-.4,0).rotateY(n).translate((e.x0+e.x1)/2,0,(e.z0+e.z1)/2)},s=e=>new Cp(new md([0,.25,.5,.75,1].map(t=>new W(e.x0+(e.x1-e.x0)*t,.12000000000000001-.06*Math.sin(Math.PI*t),e.z0+(e.z1-e.z0)*t))),12,.014,4,!1),l=Y(`#cdb88c`,{roughness:.9}),u=a.filter(e=>!e.nu),d=a.filter(e=>e.nu),f=e=>e.map(s);u.length&&n.add(X(f7(f(u)),l,0,0,0,!1));let p=f(d).length?X(f7(f(d)),l,0,0,0,!1):null;p&&n.add(p);let m=I?r.map((e,t)=>({x:e.x,z:e.z,ry:t*1.7,nu:e.nu})):[],h=m.length&&I?Z(I[`pen-buoy`].geometry,I[`pen-buoy`].material,m.map(e=>Q(e.x,0,e.z))):null,g=new fl(new Float32Array(m.flatMap(e=>[e.x,.06-e8(e.x,e.z),e.z,+!e.nu])),4);if(h){h.geometry.setAttribute(`aRest`,g);let e=Z(ie,x,m.map(()=>new ei)),t=Z(ae,oe,m.map(()=>new ei));e.instanceMatrix=t.instanceMatrix=h.instanceMatrix,e.castShadow=t.castShadow=e.frustumCulled=t.frustumCulled=!1;let r=Z(L,R,m.map((e,t)=>Q(e.x,e8(e.x,e.z)+.06,e.z,1,1,1,t*1.3,.1)));r.castShadow=!1,n.add(h,e,t,r)}I||n.add(Z(new td(.042,.05,1,7),y,r.map(e=>Q(e.x,-.3,e.z))));let _=I?Z(I[`pen-ring`].geometry,I[`pen-ring`].material,i.map(e=>Q(e.x,.02,e.z))):Z(new Sp(.27,.035,6,22).rotateX(Math.PI/2),Y(`#d6b35e`,{roughness:.6}),i.map(e=>Q(e.x,.02,e.z)));_.castShadow=!1,n.add(_);let v=Z(le,ue,i.map(e=>Q(e.x,.02,e.z)));v.castShadow=v.receiveShadow=!1,v.renderOrder=3,n.add(v);let b=e=>{let t=new xc(f7(e.map(o)),T);return t.renderOrder=1,n.add(t),t};u.length&&b(u);let S=d.length?b(d):null;return c.add(n),{G:n,feedRings:i,ringIM:_,poolIM:v,buoys:m,buoyIM:h,newRope:p,newNet:S,rest:g}},de=z(4);for(let e=0;e<357;e++)$();let{feedRings:fe}=de,pe=await tC(`pelican-a`).catch(()=>null);if(pe){let e=a8.x0-.42,t=a8.z0+(a8.z1-a8.z0)*.42,n=m8+.28,r=sb(e,t)-.1,i=await aC(`pile-b`).catch(()=>null);if(i){nC(i.material);let r=X(i.geometry,i.material,e,n-.018,t);r.scale.set(.85,1,.85),c.add(r)}else c.add(X(new td(.11,.13,n-r,9),y,e,(n+r)/2,t));m.push({x:e,z:t,r:.05});let a=iC(pe,e,n,t,{scale:.9});c.add(a),h.push(e=>{a.rotation.y=.5+.55*Math.sin(e*.17)*Math.sin(e*.071+1)+.12*Math.sin(e*.9)*(Math.sin(e*.31)>.6)})}let me=null;if(I){let e=_8(1)[0]+h8/2,t=i8.z1-.24;c.add(iC(I[`pen-bucket`],e,m8,t,{rotY:.5}));let n=iC(I[`pen-scoop`],e+.42,m8,t+.06,{rotY:.2});n.rotation.set(-Math.PI/2+.06,0,-1.25),c.add(n);let r=13.05,i=l3(r)+.8;me=iC(I[`egret-a`],r,e8(r,i)-.01,i,{rotY:-2.4}),c.add(me)}let he=1.08,ge=null,_e=await tC(`pen-raft`).catch(()=>null),ve=null,ye=null;{let[e,t]=_8(5);(ve=new ta).add(_e?iC(_e,0,0,0):X(new Eu(1.1,.12,.8),Y(mC.wood),0,0,0)),ve.position.set(e,0,t),ve.rotation.y=.35,ve.scale.setScalar(he),ve.traverse(e=>e.castShadow=!1),ve.traverse(e=>{let t=e.material;t?.color&&(e.material=t.clone(),e.material.color.multiplyScalar(1.25))}),ge=pA(e+.06,t+.08,1.6,1.25),c.add(ve,ge),ye=X(new Eu(1.8,1.6,1.6),A,ve.position.x,.6,ve.position.z,!1),c.add(ye),h.push(e=>{let t=lC(ve.position.x,ve.position.z,e);ve.position.y=.018*t*Math.sin(e*1.4),ve.rotation.z=.025*t*Math.sin(e*1.1),ve.rotation.x=.018*t*Math.sin(e*.9+1)})}let be=new ei,xe=new ui,Se=new W,Ce=null,we=Array.from({length:8},()=>new Sr(0,0,-99,0)),Te=0,Ee=(e,t,n,r)=>we[Te++%8].set(e,t,n,r),et=new Float32Array(216).fill(-50),tt=new Float32Array(216),nt=new Float32Array(72),B=new is;B.setAttribute(`position`,new _o(et,3));let rt=new Float32Array(216).fill(1);B.setAttribute(`color`,new _o(rt,3));let it=new yu(B,new mu({size:7,sizeAttenuation:!1,map:yC(`rgba(255,255,255,1)`),transparent:!0,depthWrite:!1,vertexColors:!0}));it.frustumCulled=!1,it.renderOrder=4,c.add(it);let at=0,V=J(`#ffffff`),ot=(e,t,n,r=V)=>{for(let i=0;i<12;i++){let i=at++%72,a=Math.random()*Math.PI*2,o=(.4+Math.random()*.8)*n,s=i*3;et.set([e,.03,t],s),rt.set([r.r,r.g,r.b],s),tt.set([Math.cos(a)*o,(1.3+Math.random()*1.1)*Math.sqrt(n),Math.sin(a)*o],s),nt[i]=1.2}},H=e=>e*e*(3-2*e);h.push((e,t)=>{for(let e=0;e<72;e++){if(nt[e]<=0)continue;let n=e*3;nt[e]-=t,tt[n+1]-=9.8*t,et[n]+=tt[n]*t,et[n+1]+=tt[n+1]*t,et[n+2]+=tt[n+2]*t,(et[n+1]<0||nt[e]<=0)&&(nt[e]=0,et[n+1]=-50)}B.attributes.position.needsUpdate=B.attributes.color.needsUpdate=!0;let n=(t,n,r,i,a=1)=>{let[o,s,c]=gC(t,n,e),l=(gC(t+.15,n,e)[1]-gC(t-.15,n,e)[1])/.3,u=(gC(t,n+.15,e)[1]-gC(t,n-.15,e)[1])/.3;return xe.set(u*3.6*a,i,-l*3.6*a,`YXZ`),be.makeRotationFromEuler(xe).setPosition(t+o,r+s,n+c)},{ringIM:r,poolIM:i,buoyIM:a,buoys:o}=de,s=Ce?e-Ce.t0:99,c=(e,t)=>u(s,e,t),l=0;if(de.feedRings.forEach((t,i)=>r.setMatrixAt(i,n(t.x,t.z,.015+(Ce&&i===st-1?1.1*(1-c(...d.ring))**2:0),t.ry+Math.sin(e*.3+t.ph)*.4,1).scale(Se.setScalar(Ce&&i===st-1?Math.max(1e-4,Math.min(1,c(...d.ring)*3)):1)))),r.instanceMatrix.needsUpdate=!0,i.instanceMatrix.copy(r.instanceMatrix),i.instanceMatrix.needsUpdate=!0,ue.opacity=.5-.22*g.nightK,N.frame(e,t),a&&(o.forEach((t,r)=>{if(!t.nu||!Ce||Ce.wet.has(r)){a.setMatrixAt(r,n(t.x,t.z,.01,t.ry,1.2));return}let i=d.buoy+l++*d.buoyStep,o=c(i,i+d.buoyFor),[s,u]=Ce.from;o>=1&&(Ce.wet.add(r),de.rest.setW(r,1),de.rest.needsUpdate=!0,ot(t.x,t.z,.6),Ee(t.x,t.z,e,.8)),a.setMatrixAt(r,be.makeRotationY(t.ry+(1-o)*4).setPosition(s+(t.x-s)*o,.2*(1-o)+.9*Math.sin(Math.PI*o),u+(t.z-u)*o).scale(Se.setScalar(o>0?1:1e-4)))}),a.instanceMatrix.needsUpdate=!0),se.visible=!!a&&g.nightK>.02,a&&se.visible){let t=a.instanceMatrix.array;for(let e=0;e<o.length;e++)ce.setXYZ(e,t[e*16+12],t[e*16+13]+.225,t[e*16+14]);ce.needsUpdate=!0,se.geometry.setDrawRange(0,o.length),se.material.opacity=g.nightK*(.76+.04*Math.sin(e*3.1))}if(me){let n=Math.floor(e/4.5);me.rotation.y+=(-2.4+Math.sin(n*2.7)*.8-me.rotation.y)*Math.min(1,t*3),me.rotation.x=Math.max(0,Math.sin(e*.7))**8*.25}let f=(e,t)=>Math.max(-t,Math.min(t,e));for(let n of M)for(let r of n.fishes){let{f:i,sw:a}=r,o=i.u,s=a.step(t,{slow:r.slow,night:g.nightK}),c=Math.min(1.3,s.pace);r.turn+=(f(s.turnRate,3)-r.turn)*Math.min(1,t*4);let l=n.c[0]+s.x,u=n.c[1]+s.z,d=Math.cos(s.heading),p=Math.sin(s.heading),m=i.sp.id===`horse`,h=TT(wT[i.sp.id],e,o.uPhase.value,{pace:c,turn:r.turn,thrust:s.thrust,brake:s.brake,paused:s.paused});if(i.root.position.set(l,s.y+h.y*r.len,u-(m?.5:0)),m){r.lean+=((s.eating?.45:.1+.3*c)-r.lean)*Math.min(1,t*4);let e=Math.atan2(p*.5,d);i.root.rotation.set(h.roll-.3*Math.cos(e),-e,-r.lean+h.pitch)}else i.root.rotation.set(h.roll-(i.sp.id===`ray`?.12:.35)*d,-s.heading,f(s.vy*4,.3)+h.pitch);s.surf>.6&&e-r.ripT>3&&(r.ripT=e,Ee(l+d*r.len*.15,u+p*r.len*.15,e,.45*s.surf)),s.splash!==r.splash&&(r.splash=s.splash,r.kick=1,m?Ee(l,u-.5,e,.35):(ot(l-d*r.len*.4,u-p*r.len*.4,Math.min(1.4,.5+r.len)),Ee(l-d*r.len*.4,u-p*r.len*.4,e,1)));let _=0;if(i.stage>0&&!uA.has(i.sp.id)&&!r.leap&&e>r.leapAt&&(j||s.surf>.8&&!s.paused)&&(r.leap={t0:e,dur:.7+r.len*.45,h:.3+r.len*.4},ot(l,u,Math.min(1.2,.6+r.len)),Ee(l,u,e,.8)),r.leap){let t=(e-r.leap.t0)/r.leap.dur;t>=1?(r.leap=null,r.leapAt=e+(j?.05:(i.shiny?15:25)+Math.random()*30),r.kick=1,ot(l,u,Math.min(1.4,.7+r.len)),Ee(l,u,e,1)):(_=Math.sin(Math.PI*t),i.root.position.y+=r.leap.h*_-s.y*_,i.root.rotation.z=.95*Math.cos(Math.PI*t),r.kick=Math.max(r.kick,.6))}r.kick=Math.max(0,r.kick-t*1.8),r.gulp=Math.max(0,r.gulp-t*3.4);let v=Math.sin(r.gulp*Math.PI);i.root.scale.setScalar(r.s0*(1+.1*v)),i.root.rotation.z-=.3*v;let y=(e-r.joy)/.9;y>=0&&y<1&&(uA.has(i.sp.id)?i.root.position.y+=.07*Math.abs(Math.sin(y*Math.PI*2)):i.root.rotation.x+=Math.PI*2*H(y));let b=0;if(i.sp.id===`ray`&&i.stage===2&&(!r.trick&&e>r.trickAt&&!s.paused&&s.surf===0&&(r.trick={kind:[`roll`,`loop`,`flap`][Math.floor(Math.random()*3)],t0:e}),r.trick)){let t=r.trick.kind===`loop`?2:1.4,n=(e-r.trick.t0)/t;if(n>=1)r.trick=null,r.trickAt=e+(i.shiny?4:7)+Math.random()*6;else if(r.trick.kind===`roll`)i.root.rotation.x+=Math.PI*2*H(n),i.root.position.y-=r.len*.6*Math.sin(Math.PI*n);else if(r.trick.kind===`flap`)b=Math.sin(Math.PI*n);else{let e=Math.PI*2*H(n),t=.16;i.root.rotation.z-=e,i.root.position.x+=d*t*Math.sin(e),i.root.position.z+=p*t*Math.sin(e),i.root.position.y-=t*(1-Math.cos(e))+r.len*.5*Math.sin(Math.PI*n)}}m&&(i.root.position.y=Math.min(i.root.position.y,-(r.top+.02)));let x=i.root.position.y,S=i.root.position.x,C=i.root.position.z,w=e8(S,C)+.03,T=g.L.sunDir,E=(x-w)/Math.max(.35,T.y),D=m?.3:.22;r.shadow.position.set(S-f(T.x*E,D),w,C-f(T.z*E,D)),r.shadow.rotation.y=m?Math.atan2(T.z,-T.x):-s.heading,r.shadow.material.opacity=(.48*(1-.3*s.surf)*(1-_)+.42*_)*(1-.5*g.nightK)*(T.y<.45?.85:1),r.shadow.scale.copy(r.shadow.userData.s0).multiplyScalar(1-.3*_),r.halo&&(r.halo.position.set(S,x-.08,C),r.halo.material.opacity=.33+.08*Math.sin(e*2.2+o.uPhase.value));let O=h.swim+.8*r.kick+1.1*b;o.uSwim.value=O;let k=r.fq+(h.freq*(1+.5*r.kick)-r.fq)*Math.min(1,t*3);o.uPhOff.value+=e*(r.fq-k),o.uFreq.value=r.fq=k,o.uTurn.value=f(h.bend*.16,.6),o.uFin.value=Math.min(2,h.fin),i.update(e),o.uNight.value=g.nightK,(i.sp.trait.k===`glow`||i.sp.trait.k===`lamp`)&&(i.mat.emissiveIntensity*=1+2.5*g.nightK),r.slow=Math.max(0,Math.min(1,o.uSwim.value/O))}});let st=4,ct=0;h.push(e=>{ct=e,Ce&&dt(e)});let lt=(e,t,n=!1)=>{if(e===st){if(ve&&!Ce)for(let e of[ve,ge])e.visible=t;return!1}Ce&&ft();let r=n&&e===st+1&&!!ve;st=e,de.G.traverse(e=>{let t=e;t.isMesh&&(t instanceof bl?t.dispose():t.geometry.dispose())}),c.remove(de.G),de=z(e,r);for(let t of M)t.unlocked=t.index<e,t.unlocked||F(t,null);let i=ve&&t&&e<12?_8(e+1):null;if(ve)for(let e of[ve,ge])e.visible=t||r;return r?(Ce={t0:ct,from:[ve.position.x,ve.position.z],to:i&&[i[0],i[1]],wet:new Set,ring:!1,out:!1},dt(ct)):i&&ut(i[0],i[1]),!0},ut=(e,t)=>{for(let n of[ve,ye])n.position.x=e,n.position.z=t;ge.position.set(e+.08,.012,t+.1)},dt=e=>{let t=Ce,n=e-t.t0,{newRope:i,newNet:a}=de,o=u(n,...d.raftOut);if(o<1||!t.to){let n=o<.3?1+.12*Math.sin(o/.3*Math.PI):1-s((o-.3)/.7);ve.scale.setScalar(Math.max(.001,he*n)),ge.visible=n>.5,o>.3&&!t.out&&(t.out=!0,ot(t.from[0],t.from[1],.8),Ee(t.from[0],t.from[1],e,1))}else{let e=u(n,...d.raftIn);ve.visible=ge.visible=e>0,ve.scale.setScalar(he),ut(t.to[0],t.to[1]+f*(1-r(e)))}if(i){let e=i.geometry,t=e.index.count;e.setDrawRange(0,Math.floor(t*u(n,...d.rope)/6)*6)}if(a){let e=Math.max(.001,r(u(n,...d.net)));a.scale.y=e,a.position.y=.1*(1-e),a.visible=e>.01}if(!t.ring&&n>=d.ring[1]){t.ring=!0;let n=de.feedRings[st-1];ot(n.x,n.z,.5),Ee(n.x,n.z,e,1)}n>=d.end&&ft()},ft=()=>{let e=Ce,{newRope:t,newNet:n}=de;Ce=null,ve.scale.setScalar(he),ve.visible=ge.visible=!!e.to,e.to&&ut(e.to[0],e.to[1]),t?.geometry.setDrawRange(0,1/0),n&&(n.scale.y=1,n.position.y=0,n.visible=!0),i.R.shadowMap.needsUpdate=!0},pt=()=>!!ve?.visible&&(!Ce||!!Ce.to&&ct-Ce.t0>d.raftIn[1]-.1),mt=e=>!!Ce&&e===st-1&&ct-Ce.t0<d.ready,ht=(e,t,n)=>{let r=M[e];r&&N.set(e,r.c,t,n)},gt=[],_t=new Ta,vt=e=>{c.remove(e.f.root,e.shadow),e.f.dispose(),e.shadow.material.dispose(),e.halo&&(c.remove(e.halo),e.halo.material.dispose())},yt=e=>{let t=M[e],n=t?.fishes.shift();return!t||!n?null:{back:()=>{t.fishes.push(n)},go:(e,t)=>{let r=n.f.root;o[e],n.shadow.visible=!1,n.halo&&(n.halo.visible=!1),r.traverse(e=>{e.renderOrder=6}),gt.push({k:n,kind:e,t0:ct,x:r.position.x,y:r.position.y,z:r.position.z,head:r.rotation.y,s0:r.scale.x,wet:!1,top:!1,done:t})}}},bt=new xc(P,new lc({map:ne,transparent:!0,depthWrite:!1}));bt.renderOrder=5,bt.visible=!1,c.add(bt),h.push(e=>{if(bt.visible){let t=u(e,bt.userData.t0,bt.userData.t0+.75);bt.scale.setScalar(.6+3.4*r(t)),bt.material.opacity=.95*(1-t),bt.visible=t<1}for(let n=gt.length-1;n>=0;n--){let r=gt[n],i=r.k.f.root,a=t(r.kind,e-r.t0),s=r.k.f.u;if(a.done){gt.splice(n,1),_t.setFromObject(i),r.done(i.position,_t.max.x-_t.min.x),vt(r.k);continue}let c=o[r.kind],l=e-r.t0;if(!r.wet&&l>=.07){r.wet=!0;for(let e=0;e<c.drops;e++)ot(r.x,r.z,c.splash);c.gold&&(ot(r.x,r.z,c.splash*1.15,J(c.gold)),bt.position.set(r.x,.06,r.z),bt.material.color.set(c.gold),bt.userData.t0=e,bt.visible=!0),Ee(r.x,r.z,e,.9)}i.position.set(r.x,r.y+(c.h-r.y)*a.y,r.z),i.rotation.set(-.45*a.y,r.head*(1-a.y)+a.spin,a.pitch),i.scale.set(r.s0*a.s*a.long,r.s0*a.s*(2-a.long)**.7,r.s0*a.s),s.uSwim.value=1.9,s.uFin.value=2.2,s.uTurn.value=0,r.k.f.update(e),!r.top&&a.y>=1&&r.kind!==`normal`&&(r.top=!0,Ee(r.x,r.z,e,1))}});let xt=f7([0,1,2].map(e=>{let t=new gp(.042,1).scale(1,.35,1),n=e*2.09;return t.translate(Math.cos(n)*.036,0,Math.sin(n)*.036)})),St=new Cp(new md([[-.085,0,0],[-.04,.012,.03],[.01,0,-.022],[.05,.012,.022],[.088,0,0]].map(([e,t,n])=>new W(e,t,n))),10,.021,6),wt=[],Tt=27*l.crumbs,Et=[xt,St].map(e=>{let t=new bl(e,Y(`#ffffff`,{roughness:.55}),Tt);return t.count=0,t.visible=!1,t.frustumCulled=!1,t.castShadow=!1,t.renderOrder=5,t.userData.live=!0,t.setColorAt(0,V),c.add(t),t}),en=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#ff8f9c`,t.strokeStyle=`#ffffff`,t.lineWidth=5,t.lineJoin=`round`,t.beginPath(),t.moveTo(32,54),t.bezierCurveTo(4,34,8,10,22,10),t.bezierCurveTo(28,10,32,15,32,19),t.bezierCurveTo(32,15,36,10,42,10),t.bezierCurveTo(56,10,60,34,32,54),t.closePath(),t.stroke(),t.fill();let n=new Su(e);return n.colorSpace=Ct,n})(),tn=Array.from({length:10},()=>{let e=new nc(new hs({map:en,transparent:!0,depthWrite:!1,depthTest:!1}));return e.visible=!1,e.renderOrder=7,c.add(e),{s:e,t0:-9,x:0,y:0,z:0,ph:0}}),nn=(e,t,n,r,i)=>{for(let a=0;a<r;a++){let o=tn.reduce((e,t)=>t.t0<e.t0?t:e);Object.assign(o,{t0:i+a*.13,x:e+(a-(r-1)/2)*.17,y:t,z:n,ph:a*2.1})}};h.push(e=>{for(let t of tn){let n=(e-t.t0)/1.25;t.s.visible=n>0&&n<1,t.s.visible&&(t.s.position.set(t.x+.05*Math.sin(n*7+t.ph),t.y+.25+.75*r(n),t.z),t.s.scale.setScalar(.24*Math.min(1,n*7)),t.s.material.opacity=1-s(u(n,.55,1)))}});let rn=[`#7ccf4b`,`#5fb63f`,`#a4e06a`].map(e=>J(e)),an=[`#f08a86`,`#e06f78`,`#f7a79c`].map(e=>J(e)),on=new ui,sn=new ir,cn=new W,ln=new W,un=(e,t,n=!1)=>{let r=M[e],i=de.feedRings[e],a=r?.fishes[0];r&&i&&(wt.length<27&&wt.push({i:e,t0:ct,at:0,bite:0,worms:t===`worms`,land:0,full:n}),a?.sw.lure([i.x-r.c[0],i.z-r.c[1]]))},dn=e=>wt.some(t=>t.i===e);return h.push(e=>{if(!wt.length){for(let e of Et)e.visible&&(e.visible=!1,e.count=0);return}let t=[0,0];for(let r=wt.length-1;r>=0;r--){let i=wt[r],a=de.feedRings[i.i],o=M[i.i].fishes[0],s=e-i.t0,c=l.fall+l.gap*(l.crumbs-1);if(!a){wt.splice(r,1);continue}!i.at&&s>c&&(o?.sw.out.eating||s>l.wait)&&(i.at=e);let u=i.at?e-i.at:-1,d=n(u),f=u<0?0:Math.min(l.bites,Math.floor(u/l.step)+1);if(f>i.bite&&(i.bite=f,Ee(a.x,a.z,e,.7),ot(a.x,a.z,.28),o&&(o.kick=.7,o.gulp=1)),u>l.bites*l.step){wt.splice(r,1),dn(i.i)||o?.sw.lure(null),o&&(o.joy=e,nn(o.f.root.position.x,Math.max(0,o.f.root.position.y),o.f.root.position.z,i.full?5:2,e),ot(o.f.root.position.x,o.f.root.position.z,i.full?.8:.45));continue}let[m,h,g]=gC(a.x,a.z,e);for(let n=0;n<d;n++){let r=p((s-n*l.gap)/l.fall);if(r<=0)continue;r>=1&&n>=i.land&&(i.land=n+1,n%3==0&&Ee(a.x,a.z,e,.3),n%2==0&&ot(a.x,a.z,.12));let o=n*2.4+i.i+i.t0*9,c=.05+.15*Math.sqrt(n/l.crumbs),u=1.15*(1-r*r);cn.set(a.x+m+Math.cos(o)*c*(.5+.5*r)-.35*(1-r),.05+h+u,a.z+g+Math.sin(o)*c*(.5+.5*r)),sn.setFromEuler(on.set((1-r)*5+.1*Math.sin(e*2+n),o+.15*Math.sin(e+n),(1-r)*3));let d=+!!i.worms,f=Et[d],_=d?1+.18*Math.sin(e*9+n*2):1;ln.set(1.1*_,1.1,1.1/_),f.setMatrixAt(t[d],be.compose(cn,sn,ln)),f.setColorAt(t[d]++,(d?an:rn)[n%3])}}Et.forEach((e,n)=>{e.count=t[n],e.visible=t[n]>0,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0})}),{feedRings:fe,ripples:we,raftHit:ye,raftOn:pt,building:mt,hook:yt,feed:un,setHungry:(e,t)=>{let n=M[e],r=de.feedRings[e];n?.fishes[0]?.sw.beg(t&&r?[r.x-n.c[0],r.z-n.c[1]]:null)},eating:dn,ringAt:(e,t)=>{let n=de.feedRings[e];if(!n)return null;let[r,i,a]=gC(n.x,n.z,ct);return t.set(n.x+r,.03+i,n.z+a)},pens:M,plant:F,setOpen:lt,setAlgae:ht,splash:(e,t)=>{let n=M[e],r=n?.fishes[0]?.f.root.position;if(!n)return;let i=r?.x??n.c[0],a=r?.z??n.c[1];for(let e=0;e<3;e++)ot(i,a,t);Ee(i,a,ct,1)},splashAt:ot,ripple:Ee,PENS_KEY:`ff.dev.pens`,PENS_BASE:D}}function hA(e,t){let{foam:n,posOf:r,S:i,sun:a,anim:o}=e,{ripples:s,wreckDir:c,wreckC:l,planks:u,floatL:d,rockG:f,J:p,B:m}=t,h=c[0]*1.9*sx,g=c[1]*1.9*sx;n.push({x0:l[0]-h,z0:l[1]-g,x1:l[0]+h,z1:l[1]+g,r:.55});for(let e of u)n.push({x:e.position.x,z:e.position.z,r:.3});for(let{c:[e,t],sx:r,sz:i}of ux)n.push({x0:e-r*.6,z0:t,x1:e+r*.6,z1:t,r:i*.45});for(let e of d){let t=r(e);n.push({x:t.x,z:t.z,r:.11})}let _=pC(i,{x0:f5.x0,z0:-16,x1:f5.x1,z1:f5.z1,step:.2},e8,n,a.position.clone().sub(a.target.position),(e,t)=>S8(e,t),s);o.push(e=>_.uniforms.t.value=yw.t.value=e);let v=_.uniforms,y=new am({uniforms:{t:v.t,cShallow:v.cShallow,cMid:v.cMid,cSpark:v.cSpark,tint:v.tint},transparent:!0,depthWrite:!1,vertexShader:`attribute float ee;varying float vE;varying vec2 vW;void main(){vE=ee;vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform float t;uniform vec3 cShallow,cMid,cSpark,tint;varying float vE;varying vec2 vW;
${b4}
void main(){
 
 float r=clamp(vE+.22*(vn(vW*.9+3.1)-.5)+.08*(vn(vW*2.7)-.5),0.,1.);
 vec3 col=mix(cMid,cShallow,smoothstep(.35,.9,r));
 float n=vn(vW*1.6+vec2(t*.12,t*.05));col*=.94+.12*n;
 
 float sp=smoothstep(.6,.8,vn(vW*vec2(9.,17.)+t*vec2(.5,.2))*vn(vW*vec2(8.,15.)-t*vec2(.2,.45))); 
 col=mix(col,cSpark,sp*.55);
 
 float edge=smoothstep(.78,.9,r)*smoothstep(.5,.72,vn(vW*3.1+t*vec2(.12,-.08)));
 col=mix(col,tint,edge*.6);
 gl_FragColor=vec4(col,(mix(.72,.4,smoothstep(.3,.9,r))+sp*.2+edge*.3)*(1.-.75*smoothstep(.86,1.,vE)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}),b=(e,t,n,r)=>{let i=[0,0,0],a=[0],o=[];for(let o=1;o<=8;o++)for(let s=0;s<64;s++){let c=s/64*Math.PI*2,l=o/8*n(c)*r;i.push(Math.cos(c)*e*l,-Math.sin(c)*t*l,0),a.push(o/8)}let s=(e,t)=>e?1+(e-1)*64+t%64:0;for(let e=0;e<64;e++)o.push(0,s(1,e+1),s(1,e));for(let e=1;e<8;e++)for(let t=0;t<64;t++)o.push(s(e,t),s(e,t+1),s(e+1,t),s(e,t+1),s(e+1,t+1),s(e+1,t));let c=new is;return c.setAttribute(`position`,new K(i,3)),c.setAttribute(`ee`,new K(a,1)),c.setIndex(o),c},x=X(b(h3.rx,h3.rz,v3,1.14),y,h3.c[0],ub,h3.c[1],!1);x.rotation.x=-Math.PI/2,x.renderOrder=3,i.add(x);let S=X(b(f6.rx,f6.rz,y3,1.08),y,f6.c[0],f6.y,f6.c[1],!1);S.rotation.x=-Math.PI/2,S.renderOrder=3,i.add(S);let C=new ed(.22,12,.35,Math.PI*2-.7).rotateX(-Math.PI/2),w=[];for(let[e,t,n]of[[-.55,.1,1],[-.35,.35,.8],[.45,-.2,1.1],[.6,.15,.75],[-.1,-.45,.9],[.15,.45,.7]])w.push(Q(h3.c[0]+e*h3.rx,ub+.012,h3.c[1]+t*h3.rz,n,1,n,e*9));i.add(Z(C,Y(`#5f9448`,{side:2}),w));for(let[e,t]of[[-.55,.1],[.45,-.2]])i.add(X(new nd(.07,.1,6),Y(`#f49ac1`),h3.c[0]+e*h3.rx+.05,ub+.06,h3.c[1]+t*h3.rz,!1));let T=nT(.9,`#3cc4cf`,!0,!0);T.m.uniforms.F.value=.3,o.push(e=>T.u.t.value=e+3);let E=bb.map(()=>new W(vb.f[1],0,-vb.f[0])),D=rT(bb.map(e=>[e.x,e.y,e.z]),e=>(bb[e].w+.06)*2,e=>E[e].clone());D.setAttribute(`st`,new K(bb.flatMap((e,t)=>{let n=Math.min(1,(bb.length-1-t)/4);return[e.fall,n,e.fall,n]}),2));let O=new xc(D,T.m);O.renderOrder=4,i.add(O);let k=[];gb.forEach(([e,,t],n)=>{if(n%10!=2||n>gb.length-6)return;let r=n%10==2?1:-1,i=.16+$()*.2,a=e+r*(.85+i+$()*.3),o=t+($()-.5)*.4;k.push(Q(a,e8(a,o)+i*.15,o,i*1.2,i*.75,i,$()*6))});let[A,j]=vb.f,M=-j,N=A;vb.w;let ee=(e,t)=>[vb.gate[0]+A*e+M*t,vb.gate[1]+j*e+N*t],P=vb.floorY,te=Math.atan2(A,j);for(let e=0;e<30;e++)$();if(p){vw(p.grotto.material,.2,.06);let e=iC(p.grotto,vb.gate[0],P,vb.gate[1]);e.rotation.y=te,i.add(e);let t=e=>e.map(([e,t,n],r)=>{let[i,a]=ee(e,t);return Q(i,e8(i,a)-.05,a,n,n,n,r*2.3+.7)});i.add(Z(p[`bush-fern`].geometry,p[`bush-fern`].material,t([[.75,1.35,.5],[.95,-1.45,.45],[.1,2.75,.75],[.2,-2.7,.7],[1.5,1.05,.35],[-2.9,-1.9,.8],[2,-.8,.34],[2.75,.85,.4],[3.35,-.75,.3],[2.35,.7,.24]]))),i.add(Z(p[`bush-leafy`].geometry,p[`bush-leafy`].material,t([[-.6,3.1,.7],[-1.6,-3,.8]]))),m&&i.add(Z(m[`helic-a`].geometry,m[`helic-a`].material,t([[.55,2.2,.6],[-.3,-3.05,.7]])))}let ne=y.clone();Object.assign(ne.uniforms,{t:v.t,cShallow:{value:new G},cMid:{value:new G},cSpark:{value:new G},tint:{value:new G}}),o.push(()=>{let e=ne.uniforms;e.cShallow.value.copy(v.cShallow.value).multiplyScalar(.55),e.cMid.value.copy(v.cMid.value).multiplyScalar(.3),e.tint.value.copy(e.cShallow.value),e.cSpark.value.copy(v.cShallow.value)});let F=X(b(1.2,1.12,e=>1+.08*Math.sin(3*e+1),1),ne,...(()=>{let[e,t]=ee(-.6,0);return[e,P+.012,t]})(),!1);F.rotation.set(-Math.PI/2,0,te),F.renderOrder=3,i.add(F);let re=new sm({color:J(`#e8f6ee`),emissive:J(`#8ff0d0`),emissiveIntensity:.05,roughness:.6}),I=[],L=[];for(let[e,t,n]of[[1.15,-.98,1],[1.27,-.88,.7],[.68,.98,.85],[.8,.86,.6],[1.22,-1.1,.6],[.6,1.1,.7]]){let[r,i]=ee(e,t),a=e<0?P:e8(r,i);L.push(Q(r,a+.04*n,i,n,n,n)),I.push(Q(r,a+.085*n,i,.06*n,.035*n,.06*n))}i.add(Z(new td(.012,.016,.08,5),Y(`#f2efe4`),L)),i.add(Z(new xp(1,8,5,0,Math.PI*2,0,Math.PI/2),re,I));let R=xC(`rgba(140,240,210,0.9)`,!0);{let[e,t]=ee(-.3,0);R.position.set(e,P+.4,t)}R.scale.set(1.8,1.1,1),R.material.opacity=0,R.renderOrder=6,i.add(R);for(let[e,t,n]of[[.34,.2,0],[.62,.15,.05],[.88,.23,.02],[1.2,.17,.05],[1.5,.26,.08],[-.36,.17,0],[-.63,.22,.03],[-.95,.15,.03],[-1.22,.24,.06],[-1.52,.18,.06]]){let r=1.13+n,[i,a]=ee(-.6+1.05*r*Math.cos(e),1.15*r*Math.sin(e));k.push(Q(i,e8(i,a)+t*.05,a,t*1.35,t*.75,t,e*5))}let ie=bb.flatMap((e,t)=>e.fall===1?[t]:[]);for(let[e,t,n,r,i,a]of[[0,-.1,.16,-1,.3,.45],[0,.22,.05,-1,.1,.35],[0,.34,.1,1,.13,.4],[1,.02,.1,1,.21,.45],[1,.3,.03,1,.08,.3],[1,.42,.16,1,.11,.4],[2,.16,.2,-1,.25,.5],[2,.3,-.14,-1,.09,.3],[2,.46,.05,-1,.09,.35],[3,-.16,.22,1,.33,.5],[3,.12,.04,1,.12,.35],[3,.4,.07,-1,.1,.35],[4,.05,.12,-1,.17,.45],[4,.24,.1,-1,.09,.3],[4,.34,.16,1,.22,.45]]){let o=bb[ie[e]].z+t,s=Math.max(1,bb.findIndex(e=>e.z>=o)),c=bb[s-1],l=bb[s],u=Math.min(1,Math.max(0,(o-c.z)/Math.max(1e-6,l.z-c.z))),d=E[s],f=c.w+(l.w-c.w)*u+n,p=c.x+(l.x-c.x)*u+d.x*r*f,m=o+d.z*r*f,h=e*2.3+t*9;k.push(Q(p,e8(p,m)-i*.8*(a-.3),m,i*(1.15+.2*Math.sin(h)),i*.8,i*(1+.15*Math.cos(h*1.7)),h,.18*Math.sin(h*2.1),.16*Math.cos(h*1.3)))}for(let e=.4;e<6.2;e+=.75){let t=h3.c[0]+Math.cos(e)*h3.rx*1.12*v3(e),n=h3.c[1]+Math.sin(e)*h3.rz*1.12*v3(e);if(Math.hypot(t-p3[0][0],n-p3[0][1])<1.2)continue;let r=.18+$()*.16;k.push(Q(t,e8(t,n)+r*.2,n,r*1.3,r*.75,r,$()*6))}p?[`mossrock-b`,`mossrock-a`,`mossrock-c`].forEach((e,t)=>i.add(Z(p[e].geometry,p[e].material,k.filter((e,n)=>n%3===t)))):i.add(Z(f,Y(mC.stone,{flatShading:!0}),k));let ae=[];for(let e=.2;e<6.28;e+=.55)if(!(Math.sin(e)<-.3))for(let t=.75;t<1.15;t+=.03){let n=h3.c[0]+Math.cos(e)*h3.rx*t*v3(e),r=h3.c[1]+Math.sin(e)*h3.rz*t*v3(e),i=ub-e8(n,r);if(i>.05&&i<.3&&Math.hypot(n-p3[0][0],r-p3[0][1])>.9){for(let e=0;e<4;e++)ae.push(Q(n+($()-.5)*.3,ub+.15,r+($()-.5)*.15,1,.5+$()*.4,1,0,($()-.5)*.3,($()-.5)*.3));break}}ae.length&&i.add(Z(new nd(.05,1,4),Y(`#7d9d5e`),ae));let oe=xC(`rgba(255,255,255,0.8)`),{x:se,y:ce,z:le}=bb.filter(e=>e.fall===1).at(-1);return oe.position.set(se,ce+.1,le+.1),oe.scale.set(.8,.4,1),oe.renderOrder=5,i.add(oe),o.push(e=>oe.material.opacity=.45+Math.sin(e*5)*.12),{water:_,mushM:re,grottoGlow:R}}var gA=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function _A(e){let t=f5.z0+8,n=f5.z0-170,r=new vp(320,t-n,80,56).rotateX(-Math.PI/2).translate(0,0,(t+n)/2),i=r.attributes.position;for(let e=0;e<i.count;e++){let n=i.getX(e),r=i.getZ(e),a=t-r,o=e8(Math.max(f5.x0,Math.min(f5.x1,n)),Math.max(f5.z0,r)),s=4.6*gA(5,13,a),c=13*gA(10,90,a)+6*gA(40,150,a)*(.6+.4*p4(n*.02,2.7,r*.02))+3.5*p4(n*.035,5.3,r*.035)*gA(8,40,a)+1.2*p4(n*.11,1.9,r*.11)*gA(8,30,a);i.setY(e,o-.35*(1-gA(5,9,a))+s+c)}r.computeVertexNormals();let a=new sm({color:0xffffff,roughness:.9});a.onBeforeCompile=e=>{e.uniforms.uDark={value:J(mC.jungle)},e.uniforms.uLeaf={value:J(mC.leaf[0])},e.uniforms.uLeaf2={value:J(mC.leaf[3])},e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`uniform vec3 uDark,uLeaf,uLeaf2;varying vec3 vW;
${b4}
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}

vec2 crown(vec2 q){vec2 i=floor(q),f=fract(q);float d=8.,id=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 gg=vec2(float(x),float(y)),o=h2(i+gg);vec2 r=gg+o*.85-f;float e=dot(r,r);if(e<d){d=e;id=hs(i+gg);}}
 return vec2(1.-smoothstep(0.,.75,sqrt(d)),id);}
float canH(vec2 q,float lo){vec2 a=crown(q/2.4);float h=a.x*a.x*1.4;if(lo>0.)h+=crown(q/.9+7.).x*.35*lo;return h;}
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
float bPW=max(fwidth(vW.x),fwidth(vW.z));
float bLo=1.-smoothstep(.15,.35,bPW),bMid=1.-smoothstep(.6,1.4,bPW); 
vec2 bc=crown(vW.xz/2.4);
float bH=mix(.45,bc.x,bMid);
vec3 leafC=mix(uLeaf,uLeaf2,smoothstep(.3,.8,bc.y))*(.8+.4*vn(vW.xz*.05));
leafC*=mix(vec3(1.),vec3(1.08,1.05,.8),step(.82,bc.y)*bMid); 
diffuseColor.rgb=mix(uDark*.55,leafC,smoothstep(.05,.75,bH));`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if(bMid>0.){float e=.12,h0=canH(vW.xz,bLo),hx=canH(vW.xz+vec2(e,0.),bLo),hz=canH(vW.xz+vec2(0.,e),bLo);
 normal=normalize(normal+(viewMatrix*vec4(-(hx-h0)/e*.9*bMid,0.,-(hz-h0)/e*.9*bMid,0.)).xyz);}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=mix(.55,1.,smoothstep(.0,.6,bH));`)},a.customProgramCacheKey=()=>`backdrop:v1`;let o=new xc(r,a);return o.receiveShadow=!0,o.castShadow=!1,o.name=`backdrop`,e.add(o),o}async function vA(e,t){let{S:n,anim:r}=e,{woodDarkM:i,rockG:a,B:o,sitters:s}=t,c=new ta,l=await tC(`wreck-a`).catch(()=>null),u=new ta,d=new Eu(4.2,1,1.5,20,8,4),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=t/2.1,i=r>0?1-r**1.6*.94:1-(-r)**3*.35,a=.4+.6*(n+.5);f.setZ(e,f.getZ(e)*i*a),n>0&&f.setY(e,n+.28*Math.max(0,r)**2+.1*Math.max(0,-r)**2)}d.computeVertexNormals();let p=d.attributes.normal,m=new Float32Array(f.count*3),h=J(`#94693f`),g=J(`#6b4528`),_=J(`#4d5a36`),v=new G;for(let e=0;e<f.count;e++){let t=f.getY(e);if(p.getY(e)>.75)v.copy(h).multiplyScalar(.84+.2*Math.sin(f.getZ(e)*40));else{let n=Math.abs((t+.5)*5%1-.5)>.38?.72:1;v.copy(g).lerp(_,+(t<-.15)).multiplyScalar(n*(.92+.1*Math.sin(f.getX(e)*7)))}m.set([v.r,v.g,v.b],e*3)}d.setAttribute(`color`,new _o(m,3)),u.add(X(d,new sm({vertexColors:!0,roughness:.9,flatShading:!0}),0,0,0));let y=X(new Sp(1,.035,4,24),Y(`#c9a26e`),-.05,.5,0);y.rotation.x=Math.PI/2,y.scale.set(1.95,.62,1),u.add(y);let b=new lc({color:J(`#1c130c`)}),x=X(new ed(.3,8),b,.72,.555,.02,!1);x.rotation.set(-Math.PI/2,0,.2),x.scale.set(1.5,.95,1),u.add(x);for(let[e,t,n]of[[-.24,.62,0],[.02,.62,0],[.26,.34,.35]]){let r=X(new Eu(.06,.05,t),i,.72+e,.575,n?.15:0);r.rotation.x=n,u.add(r)}let S=X(new ed(.3,7),b,1.05,.02,.43,!1);S.scale.set(1.3,.85,1),S.rotation.y=.32,u.add(S);for(let[e,t,n,r]of[[-.25,.18,.5,.42],[.2,-.12,-.7,.36],[.05,.22,1.4,.3]]){let a=X(new Eu(r,.05,.1),i,1.05+e,.02+t,.5);a.rotation.set(.5,-.4,n),u.add(a)}let C=X(new td(.05,.07,.8,6),i,2.35,.9,0);C.rotation.z=-Math.PI/2+.35,u.add(C),u.add(X(new td(.09,.11,.8,7),i,-.35,.85,0));let w=X(new td(.07,.09,2.4,7),i,-.2,.75,.75);w.rotation.set(1.25,.3,.15),u.add(w);let T=new vp(1.15,.75,12,6),E=T.attributes.position,D=new Float32Array(E.count*3),O=J(`#efe4c8`),k=J(`#a99f84`);for(let e=0;e<E.count;e++){let t=E.getX(e),n=E.getY(e),r=.5-n/.75;E.setZ(e,.07*Math.sin(t*11+.6)*(.3+r)+.03*Math.sin(t*23)),r>.99&&E.setY(e,n+[.02,.2,.05,.28,0,.12,.3,.04,.18,.02,.25,.08,.15][e%13]),v.copy(O).lerp(k,Math.max(0,r-.45)*1.6),D.set([v.r,v.g,v.b],e*3)}T.setAttribute(`color`,new _o(D,3)),T.computeVertexNormals();let A=X(T,new sm({vertexColors:!0,roughness:.95,side:2}),-.15,.26,.92);A.rotation.set(-.5,.08,.04),u.add(A);let j=Y(`#5e3d22`,{flatShading:!0}),M=Y(`#a07a4c`);u.add(X(new Eu(.75,.42,.95),j,-1.45,.62,0));for(let[e,t]of[[-.36,0],[-.12,0],[.36,-.45]]){let n=X(new Eu(.85,.05,.21),M,-1.45,.855-(t?.08:0),e);n.rotation.set(t,0,t?.12:0),u.add(n)}u.add(X(new Eu(.75,.02,.2),b,-1.45,.835,.12,!1));for(let e of[-.17,.15])u.add(X(new vp(.13,.12),b,-1.45+e,.66,.476,!1));let N=[Math.cos(ox.rot),-Math.sin(ox.rot)],ee=[cx[0],cx[1]];c.add(l?iC(l,0,0,0):u),c.scale.setScalar(sx),c.position.set(ee[0],l?-.16:-.22,ee[1]),c.rotation.set(-.14,ox.rot,.17,`YXZ`),n.add(c),r.push(e=>A.rotation.x=-.5+Math.sin(e*1.1)*.035);let P=await tC(`barrel-a`).catch(()=>null),te=[[-1.9,1.35,.5],[-1,2.05,0]].map(([e,t,r],a)=>{let o=a===1,s=new ta;s.position.set(ee[0]+e*sx,.03,ee[1]+t*sx),s.rotation.y=r;let c=o?X(new td(.2,.2,.46,10),Y(`#8a5a34`),0,-.01,0):X(new Eu(1,.08,.24),i,0,0,0);if(o&&c.rotation.set(Math.PI/2,0,.7),o&&P?s.add(iC(P,0,0,0,{rotY:.7})):s.add(c),s.traverse(e=>e.castShadow=!1),o){let e=pA(.03,.05,.9,.8);e.position.y=-.02,s.add(e)}return n.add(s),{g:s,x:s.position.x,z:s.position.z,r}}),ne=te.map(e=>e.g);r.push(e=>te.forEach((t,n)=>{t.g.position.set(t.x+Math.sin(e*.23+n*2.1)*.14,.03+Math.sin(e*1.3+n*2)*.026*lC(t.x,t.z,e),t.z+Math.cos(e*.19+n*1.7)*.1),t.g.rotation.set(Math.sin(e*1.1+n)*.05,t.r+Math.sin(e*.3+n)*.18,Math.sin(e*1.3+n*2)*.06)}));let F=await Promise.all([`reef-a`,`reef-b`,`reef-c`].map(e=>tC(e).catch(()=>null))),re=new i_;ux.forEach(({c:[e,t],sx:r,sz:i,sy:o},c)=>{let l=(o??.72)*.93-.05,u=F[[0,1,2,1,2][c]];if(!u){let s=X(a,Y(mC.stone,{flatShading:!0}),e,-.05,t);s.scale.set(r,o??.72,i),s.rotation.y=e*1.7,n.add(s);return}let d=iC(u,0,0,0);d.updateMatrixWorld(!0);let f=l/(new Ta().setFromObject(d).max.y-.1);d.scale.set(r,f,i),d.position.set(e,-.1*f,t),d.rotation.y=e*1.7,n.add(d),d.updateMatrixWorld(!0);for(let e of c===0?s:[]){re.set(new W(e.g.position.x,5,e.g.position.z),new W(0,-1,0));let t=re.intersectObject(d,!0)[0];t&&(e.g.position.y=t.point.y)}});let I=F[1]?{...F[1],material:F[1].material.clone()}:null;I?.material.color.set(`#56685f`),dx.forEach(([e,t,r],i)=>{let o=I?iC(I,e,e8(e,t)-r*.2,t,{cast:!1}):X(a,Y(`#5d6a63`,{flatShading:!0}),e,-.62,t,!1);o.scale.set(r*1.3,r*.6,r),o.rotation.y=i*2.3,n.add(o)});{let e=[`#f08a7a`,`#f2cf7a`,`#b9a0e8`,`#7cc7a8`,`#f4a261`].map(e=>J(e)),t=J(`#8fa08a`),r=(e,t)=>(e.onBeforeCompile=e=>{y4(e,.4,.6),e.uniforms.uT=hC,t?.(e)},e.customProgramCacheKey=()=>`uw-bed:${t?t.toString():``}`,e),i=r(new sm({roughness:.75,flatShading:!0})),a=r(new sm({roughness:.75,flatShading:!0,side:2})),s=new gp(1,1),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=1+.12*p4(c.getX(e)*4,c.getY(e)*4,c.getZ(e)*4);c.setXYZ(e,c.getX(e)*t,c.getY(e)*t*.6,c.getZ(e)*t)}s.computeVertexNormals();let l=f7([0,1,2,3,4,5,6].map(e=>{let t=.5+e*37%10/30;return new td(.03,.06,t,5).translate(0,t/2,0).rotateZ(.25+e%3*.22).rotateY(e*.9)})),u=new ed(.5,14,0,Math.PI),d=u.attributes.position;for(let e=0;e<d.count;e++)d.setZ(e,.05*Math.sin(d.getX(e)*9));u.computeVertexNormals();let f=f7([[0,0,.36],[.11,.05,.26],[-.09,.08,.3],[.04,-.11,.2],[-.1,-.07,.22]].map(([e,t,n])=>new td(.05,.06,n,7,1,!0).translate(e,n/2,t))),p=[0,1,2,3].map(()=>({l:[],c:[]})),m=o?[`coral-brain`,`coral-stag`,`coral-table`,`coral-fan`].map(e=>{let t=o[e],n=(t.geometry.computeBoundingBox(),t.geometry.boundingBox);return t.material.onBeforeCompile=e=>{y4(e,.7,.5),e.uniforms.uT=hC},e===`coral-fan`&&(t.material.side=2),{part:t,k:2/Math.max(n.max.x-n.min.x,n.max.z-n.min.z,.01)}}):null;for(let[n,r,i,a,o]of e7()){let s=e8(n,r)-.04,c=p[a];if(m){let e=i*m[a].k*(a===2?.75:1);c.l.push(Q(n,s-(a===0?i*.25:0),r,e,e,e,$()*6,($()-.5)*.2,($()-.5)*.2))}else c.l.push(a===0?Q(n,s,r,i,i,i,$()*6):Q(n,s,r,i*1.2,i*1.2,i*1.2,$()*6,($()-.5)*.3,($()-.5)*.3));c.c.push(e[o].clone().lerp(t,a===2?.7:.45).multiplyScalar(m?.8+$()*.15:.62+$()*.1))}m?m.forEach(({part:e},t)=>{p[t].l.length&&n.add(Z(e.geometry,e.material,p[t].l,p[t].c))}):[[s,i],[l,i],[u,a],[f,a]].forEach(([e,t],r)=>{p[r].l.length&&n.add(Z(e,t,p[r].l,p[r].c))});let h=(e,t,n)=>{let r=new vp(1,1,1,6).translate(0,.5,0),i=r.attributes.position,a=new Float32Array(i.count*3),o=J(t),s=J(n),c=new G;for(let t=0;t<i.count;t++){let n=i.getY(t);i.setX(t,i.getX(t)*e*(1-.55*n)*(.8+.4*Math.sin(n*3.1))),i.setZ(t,.06*Math.sin(n*4)),c.copy(o).lerp(s,n),a.set([c.r,c.g,c.b],t*3)}return r.setAttribute(`color`,new _o(a,3)),r.computeVertexNormals(),r},g=r(new sm({vertexColors:!0,side:2,roughness:.8}),e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.9+instanceMatrix[3].z*.6;
#else
float ph=0.;
#endif
float yy=position.y*position.y;
transformed.x+=sin(uT*1.1+ph+position.y*1.6)*.2*yy;transformed.z+=cos(uT*.8+ph*1.3)*.1*yy;`)}),_=[],v=[];for(let[e,t,n,r]of t7()){let i=e8(e,t)-.03,a=r===0?4+Math.floor($()*3):6;if(!(-i-(r?.3:.5)<.12))for(let o=0;o<a;o++){let a=($()-.5)*(r?.35:.25),o=($()-.5)*(r?.35:.25),s=n*(.7+$()*.5);(r?v:_).push(Q(e+a,i,t+o,1,Math.min(s,-i-(r?.3:.5)),1,$()*6,($()-.5)*.25,($()-.5)*.25))}}_.length&&n.add(Z(h(.09,`#2f4a34`,`#5f7d4c`),g,_)),v.length&&n.add(Z(h(.05,`#33652f`,`#6fa84a`),g,v))}let L=Y(`#e7e0c8`),R=[],ie=[];for(let[[e,t],[r]]of fx){n.add(X(new Eu(r-e,.03,.03),L,(e+r)/2,.02,t,!1));for(let n=e+.3;n<r-.2;n+=.38)R.push(Q(n,-.05,t,.16,.1,.16,$()));ie.push(Q(e,.06,t),Q(r,.06,t))}return n.add(Z(new xp(1,8,6),Y(`#5e8f4c`),R)),n.add(Z(new xp(.11,10,8),Y(`#e2673c`),ie)),{wreckDir:N,wreckC:ee,planks:ne,floatL:ie}}var yA=6,bA=10;function xA(e,t,n,r=!1){let i=e.getContext(),a=i.getExtension(`EXT_disjoint_timer_query_webgl2`),o=new Uint8Array(4),s=e=>{if(!a){i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,o);let t=performance.now();return e(),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,o),Promise.resolve(performance.now()-t)}let t=i.createQuery();return i.beginQuery(a.TIME_ELAPSED_EXT,t),e(),i.endQuery(a.TIME_ELAPSED_EXT),new Promise(e=>{let n=()=>{if(!i.getQueryParameter(t,i.QUERY_RESULT_AVAILABLE))return void setTimeout(n,4);let r=i.getQueryParameter(t,i.QUERY_RESULT);i.deleteQuery(t),e(i.getParameter(a.GPU_DISJOINT_EXT)?NaN:r/1e6)};n()})},c=e=>{let t=e.filter(Number.isFinite).sort((e,t)=>e-t);return t.length?t[Math.floor(t.length/2)]:NaN},l=e=>Math.round(e*100)/100,u=()=>new Promise(e=>requestAnimationFrame(e)),d=()=>({calls:e.info.render.calls,tris:e.info.render.triangles});function f(n,r,i,a){let o=e.getDrawingBufferSize(new U),s=o.x,c=o.y,u=new wr(s,c),d=new Uint8Array(s*c*4),f=r.map(e=>({o:e,m:e.material,v:e.visible})),p=e=>{let t=e.material;return e.isSprite||e.isPoints||!!t?.transparent},m=(e,t,n)=>new am({uniforms:{c:{value:e}},vertexShader:`#include <common>
void main(){
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`uniform float c;void main(){gl_FragColor=vec4(c,0.,0.,1.);}`,side:t.side,polygonOffset:t.polygonOffset,polygonOffsetFactor:t.polygonOffsetFactor,polygonOffsetUnits:t.polygonOffsetUnits,transparent:n,blending:n?2:1,depthWrite:!n,depthTest:t.depthTest}),h=[],g=e=>(h.push(e),e),_=e.getClearColor(new G),v=e.getClearAlpha(),y=t.fog,b=t.background;t.fog=null,t.background=null,e.setClearColor(0,1),e.setRenderTarget(u);for(let e of r){let t=e.material;p(e)||!t?e.visible=!1:e.material=g(m((a.indexOf(i.get(e))+1)/255,t,!1))}e.clear(),e.render(t,n),e.readRenderTargetPixels(u,0,0,s,c,d);let x={},S=0;for(let e=0;e<s*c;e++){let t=d[e*4];if(!t)S++;else{let e=a[t-1];x[e]=(x[e]??0)+1}}let C=g(new lc({colorWrite:!1}));for(let e of f)!p(e.o)&&e.v&&(e.o.visible=!0,e.o.material=C);let w={};for(let r of a){let a=f.filter(e=>e.v&&p(e.o)&&!e.o.isPoints&&i.get(e.o)===r);if(!a.length)continue;for(let e of a){e.o.visible=!0;let t=e.m;e.o.material=e.o.isSprite?g(new hs({color:new G(1/255,0,0),blending:2,depthWrite:!1,sizeAttenuation:t.sizeAttenuation,rotation:t.rotation,depthTest:t.depthTest,toneMapped:!1})):g(m(1/255,t,!0))}e.clear(),e.render(t,n),e.readRenderTargetPixels(u,0,0,s,c,d);let o=0;for(let e=0;e<s*c;e++)o+=d[e*4];w[r]=l(o/(s*c));for(let e of a)e.o.visible=!1}for(let e of f)e.o.material=e.m,e.o.visible=e.v;e.setRenderTarget(null),e.setClearColor(_,v),t.fog=y,t.background=b,u.dispose(),h.forEach(e=>e.dispose());let T={};for(let e of a)x[e]&&(T[e]=l(x[e]/(s*c)*100));return{opaquePct:T,emptyPct:l(S/(s*c)*100),transparentLayers:w}}let p=!1,m=!1;return{render(i,a,o){m||p||a<4?e.render(t,i):(p=!0,(async()=>{e.render(t,i);let a=d();e.shadowMap.needsUpdate=!0,e.render(t,i);let h=d(),g=e.getDrawingBufferSize(new U),_=t.children.find(e=>e.isDirectionalLight),v=[];t.traverse(e=>{(e.isMesh||e.isSprite||e.isPoints)&&v.push(e)});let y=[...Object.keys(n),`прочее`],b=new Map;for(let e of v)b.set(e,Object.keys(n).find(t=>n[t](e))??`прочее`);let x=()=>{for(let n=0;n<yA;n++)e.render(t,i)},S=()=>{for(let n=0;n<yA;n++)e.shadowMap.needsUpdate=!0,e.render(t,i)},C=NaN,w=NaN;if(r){let e=[],t=[];for(let n=0;n<bA;n++){let n=await s(x),r=await s(S);e.push(n/yA),t.push((r-n)/yA),await u()}C=c(e),w=c(t)}let T={};for(let n of y){let o=v.filter(e=>b.get(e)===n&&e.visible),f=e=>o.forEach(t=>t.visible=!e);f(!0),e.render(t,i);let p=d();e.shadowMap.needsUpdate=!0,e.render(t,i);let m=d();f(!1);let g={calls:a.calls-p.calls,tris:a.tris-p.tris,shCalls:h.calls-a.calls-(m.calls-p.calls),shTris:h.tris-a.tris-(m.tris-p.tris)};if(r){let e=[];for(let t=0;t<bA;t++){let t=await s(x);f(!0);let n=await s(x);f(!1),e.push((t-n)/yA),await u()}g.ms=l(c(e))}T[n]=g}let E=f(i,v,b,y);e.shadowMap.needsUpdate=!0;let D=new Map;for(let e of v){let t=e,n=t.geometry;if(!n?.attributes.position)continue;let r=Math.round((n.index?n.index.count:n.attributes.position.count)/3),i=t.isInstancedMesh?t.count:1,a=D.get(n.uuid);a||D.set(n.uuid,a={name:n.name||b.get(e),tri:r,n:0,total:0,cast:!1}),a.n+=i,a.total+=r*i,a.cast||=e.castShadow}let O=[...D.values()].sort((e,t)=>t.total-e.total).slice(0,16),k={tag:o,px:`${g.x}x${g.y}`,mpx:l(g.x*g.y/1e6),dpr:e.getPixelRatio(),calls:a.calls,tris:a.tris,programs:e.info.programs?.length??0,shadow:{on:e.shadowMap.enabled,map:_?.shadow.mapSize.x??0,calls:h.calls-a.calls,tris:h.tris-a.tris,ms:l(w)},gpuMs:l(C),groups:T,pixels:E,heavy:O};console.log(`PERF `+JSON.stringify(k)),window.__perf=k,m=!0,p=!1})())}}}var SA=42*Math.PI/180,CA=-5*Math.PI/180,wA={x:-5.4,z:5.2,zoom:1.05},TA=24*Math.PI/360,EA=Math.tan(TA),ej=(e,t,n)=>Math.max(t,Math.min(n,e));function tj(e,t,n){let r=n/e/(2*EA),i=r*Math.sin(SA),a=r*Math.cos(SA);return{up:i/Math.tan(SA-TA)-a,down:a-i/Math.tan(SA+TA),half:t/2/e*(i/Math.sin(SA-TA))/r}}function nj(e,t,n,r,i,a){let o=a/i/(2*EA),s=SA-Math.atan((1-2*r)*EA),c=(o*Math.sin(SA)-n)/Math.tan(s)-o*Math.cos(SA);return[e+Math.sin(CA)*c,t+Math.cos(CA)*c]}var rj=24,ij=-14.5,aj=12,oj=-10;function sj(e,t,n,r,i){let a=tj(n,r,i),o=Math.sin(-CA)*a.up,s=ej(f5.z1-3-a.down,12,17),c=Math.min(12,Math.max(vb.c[1]-2,f5.z0+8+a.up));t=ej(t,c,s);let l=f5.x1-3-a.half,u=ej((t-(oj+a.up*.55))/6,0,1),d=ej(l-o,12,rj),f=-ej(l+o,12,rj);return[ej(e,f+Math.max(0,ij-f)*u,d-Math.max(0,d-aj)*u),t]}var cj=(e,t,n,r,i)=>Math.max(e,Math.hypot(r-t,i-n)),lj=(e,t,n,r,i,a)=>new Ta(new W(e,n,i),new W(t,r,a)),uj=([e,t],n)=>lj(e-E8/2,e+E8/2,0,n,t-ex/2,t+ex/2),dj=rx.warehouse,[fj,pj]=T6.c,mj=sb(fj,pj),hj=[{kind:`hut`,box:lj(r8.x0,r8.x1,p8,p8+3.3,r8.z0,r8.z1)},{kind:`fire`,box:lj(fj-1,fj+1,mj,mj+.7,pj-1,pj+1)},{kind:`store`,box:lj(rx.niche.x0,dj.x1,0,2,dj.z0,dj.z1)},{kind:`pier`,box:lj(n5.x0,r5.x1,0,i5+.5,n5.z0,n5.z1)},...rx.feed.map(e=>({kind:e.k,box:uj(e.c,.7)}))];function gj(e,t=()=>!0){let n=null,r=new W;for(let i of hj){if(!t(i.kind)||!e.intersectBox(i.box,r))continue;let a=r.distanceTo(e.origin);(!n||a<n.dist)&&(n={kind:i.kind,dist:a})}return n}var _j={high:{dpr:2,shadows:!0,shadowMap:2048,sunSlack:1.5,lodAll:!1},medium:{dpr:1.5,shadows:!0,shadowMap:1024,sunSlack:2.5,lodAll:!0},low:{dpr:1,shadows:!1,shadowMap:512,sunSlack:2.5,lodAll:!0}};async function vj(t,n,r=`high`,a){let o=i(a);o.catch(()=>{}),tw(7),wC.clear();let s=new d4({canvas:t,antialias:!0,powerPreference:`high-performance`}),c=!1,l=0,u,d=()=>{c=!1,clearTimeout(l),s.shadowMap.needsUpdate=!0},f=()=>{l=window.setTimeout(()=>{c&&(document.hidden?f():u?.())},3e3)},p=()=>{c=!0,f()};t.addEventListener(`webglcontextlost`,p),t.addEventListener(`webglcontextrestored`,d),s.toneMapping=4,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=1,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0,s.setClearColor(J(`#155f80`));let h=new ua;h.fog=new la(J(`#cfe2e6`),66,140);let g=new xh(J(`#c8e6f4`),J(`#b39a6c`),1.35);h.add(g);let _=new W(-14,22,16),v=new pg(J(`#ffefd2`),2.7);v.position.set(-14,22,16),v.target.position.set(0,0,0);let y=v.shadow.camera;y.left=-22,y.right=22,y.top=22,y.bottom=-22,y.near=1,y.far=80,v.shadow.bias=-6e-4,v.shadow.normalBias=.03,h.add(v,v.target),await hw();let b=tT(h);try{await o}catch(e){throw t.removeEventListener(`webglcontextlost`,p),t.removeEventListener(`webglcontextrestored`,d),s.dispose(),e}_A(h);let x=[e=>hC.value=e],S={S:h,R:s,host:n,anim:x,foam:[],sun:v,sunOff:_,hemi:g,terrain:b,posOf:e=>new W().setFromMatrixPosition(e),scaleOf:e=>new W().setFromMatrixScale(e),env:{nightK:0,L:e3(12)}},C=await aT(S),w=await lk(S,C),T=await pw(S,w),E=await uT(S,{...w,...C}),D=await mA(S,{...E,...w}),O=await sk(S,{...E,...w}),k=await dT(S),A=await vA(S,{...E,...w,...k}),j=hA(S,{...D,...A,...w}),{pens:M,plant:N,PENS_KEY:ee,PENS_BASE:P,raftHit:te,raftOn:ne}=D,F=dw(S,{...E,...T}),re=await yT(S),I=await CT(S,w),{water:L}=j,R=new og(24,1,.5,420),ie=Math.tan(24*Math.PI/360),ae=()=>fe/z/(2*ie),oe=66,se=()=>{let e=h.fog,t=ae();e.near=t+10-(66-oe)*.35,e.far=t+46+0},ce=.6,le=2.6,ue=new W(wA.x,0,wA.z),z=wA.zoom,de=19,fe=19,pe=e(`cam`)?.split(`,`).map(Number);pe?.length===3&&pe.every(Number.isFinite)&&(ue.set(pe[0],0,pe[1]),z=Math.min(le*3,Math.max(ce*.3,pe[2])));let me={pens:()=>{let e=M.filter(e=>e.unlocked),t=Math.min(...e.map(e=>e.c[0])),n=Math.max(...e.map(e=>e.c[0])),r=Math.min(...e.map(e=>e.c[1])),i=Math.max(...e.map(e=>e.c[1])),a=+(e.length===4);return{x:(t+n)/2+a,z:(r+i)/2+.9,zoom:Math.min(a?1.95:2.1,de/(n-t+3+2.6))}},island:()=>({x:-9.6,z:12,zoom:2})},he={x:(r8.x0+r8.x1)/2,z:(r8.z0+r8.z1)/2},ge={x:T6.c[0],y:sb(...T6.c),z:T6.c[1]},_e=e=>{if(e===`pier`){let[e,t]=nj(-2.4,13.9,.2,.2,1.7,fe);return{x:e,z:t,zoom:1.7}}if(e===`sea`){let e=Math.min(3,de/6.3),[t,n]=nj(o5[0]-.75,o5[1],0,.46,e,fe);return{x:t,z:n,zoom:e}}if(e===`palm`||e===`banyan`){let t=I.at(e),n=e===`palm`?2.1:1.6;if(!t)return me.island();let[r,i]=nj(t.x,t.z,.2,.62,n,fe);return{x:r,z:i,zoom:n}}if(e===`base-hut`||e===`base-porch`||e===`base-fire`){let t=e===`base-fire`?2.6:2.3,[n,r]=e===`base-hut`?nj(he.x,he.z+.9,.9,.25,t,fe):e===`base-porch`?nj(he.x,r8.z1+1.2,0,.3,t,fe):nj(ge.x,ge.z,ge.y+.3,.25,t,fe);return{x:n,z:r,zoom:t}}let t=D.raftHit?.position;if(e===`build`&&!(t&&D.raftOn()))return me.pens();let n=e===`build`?1.9:e===`hut`?1.5:le,[r,i]=e===`hut`?[he.x,he.z]:e===`build`?[t.x,t.z]:rx.feed.find(t=>t.k===e).c,[a,o]=nj(r,i,.2,.3,n,fe);return{x:a,z:o,zoom:n}},ve=null,ye=new W(Math.cos(CA),0,-Math.sin(CA)),be=new W(-Math.sin(CA),0,-Math.cos(CA)),xe=new W(1/0,0,0),Se=!1,Ce=1.5,we=()=>{let e=Se?Math.max(3.5,Ce):Ce;(Math.abs(ue.x-xe.x)>e||Math.abs(ue.z-xe.z)>e)&&xe.set(Math.round(ue.x*2)/2,0,Math.round(ue.z*2)/2),v.target.position.copy(xe),v.position.copy(xe).add(_)},Te=()=>{let e=ae();R.position.set(ue.x+Math.sin(CA)*Math.cos(SA)*e,Math.sin(SA)*e,ue.z+Math.cos(CA)*Math.cos(SA)*e),R.lookAt(ue),R.aspect=de/fe,R.updateProjectionMatrix(),se(),we()},Ee=1,et=1,tt=()=>{let e=Ee=n.clientWidth,t=et=n.clientHeight;s.setSize(e,t,!1);let r=e/t;de=r<1?19:19*r*.75,fe=de/r,Te()},nt=new ResizeObserver(tt);nt.observe(n);let B=r,rt={dpr:1},it=.8,at=z<it,V=()=>Math.max(Math.min(1,rt.dpr),rt.dpr*(at?.8:1)),ot=[],H=()=>{for(let e of ot){let t=_j[B].lodAll||at&&(/^jtree/.test(e.hi.name)?e.back:!/^palm/.test(e.hi.name));e.m.geometry=t?e.lo:e.hi,e.m.material=t?e.lm:e.hm}},st=e=>(e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere.center.z),ct=async()=>{let{SimplifyModifier:e}=await m(async()=>{let{SimplifyModifier:e}=await import(`./SimplifyModifier-Dkz2Ryy5.js`);return{SimplifyModifier:e}},[],import.meta.url),t=new e,n=new Map,r=[];h.traverse(e=>{let i=e,a=i.geometry;if(!i.isInstancedMesh||i.userData.live)return;let o=a.userData.lo;if(o){ot.push({m:i,hi:a,lo:o.geometry,hm:i.material,lm:o.material,back:st(i)<-34});return}if(!a.index||a.index.count<1200||!a.attributes.uv)return;let s=n.get(a.uuid);s||n.set(a.uuid,s=t.modify(a,Math.floor(a.attributes.position.count*.65)).then(e=>(e.name=`${a.name}:lod`,e.computeBoundingSphere(),e))),r.push(s.then(e=>void ot.push({m:i,hi:a,lo:e,hm:i.material,lm:i.material,back:!1})))}),await Promise.all(r);for(let e of ot){if(!e.m.castShadow||!e.m.parent)continue;let t=new bl(e.lo,e.lm,e.m.count);t.instanceMatrix=e.m.instanceMatrix,e.m.boundingSphere||e.m.computeBoundingSphere(),t.boundingSphere=e.m.boundingSphere.clone(),t.position.copy(e.m.position),t.quaternion.copy(e.m.quaternion),t.scale.copy(e.m.scale),t.layers.set(1),t.castShadow=!0,t.receiveShadow=!1,e.m.castShadow=!1,e.m.parent.add(t)}v.shadow.camera.layers.enable(1),s.shadowMap.needsUpdate=!0,H()},lt=e=>{B=e;let t=_j[B];rt.dpr=Math.min(t.dpr,window.devicePixelRatio||1),Ce=t.sunSlack,H(),s.shadowMap.needsUpdate=!0,s.setPixelRatio(V()),s.shadowMap.enabled=t.shadows,v.castShadow=t.shadows,v.shadow.mapSize.x!==t.shadowMap&&(v.shadow.mapSize.set(t.shadowMap,t.shadowMap),v.shadow.map?.dispose(),v.shadow.map=null),h.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(e=>e.needsUpdate=!0)}),tt()};lt(B);let ut=e=>{oe=e,se()},dt=fk(S,{...j,...C,...T,...O,...E,...w});await fw(S,{...E,...dt});let ft=await CO(S,{...w,...E,...dt,...D}),{setFixedH:pt,glowPens:mt}=iT(S,{...dt,...T,...O,...j,...C,aimSun:we,setFogNear:ut}),ht=()=>{[ue.x,ue.z]=sj(ue.x,ue.z,z,de,fe)},gt=!1,_t=e=>{z=Math.max(ce,Math.min(gt?3:le,e)),ht();let t=at?z<.9:z<it;t===at?Te():(at=t,s.setPixelRatio(V()),H(),tt())},vt=new Map,yt=0,bt=0,xt=0,St=0,Ct=0,wt=1,Tt,Et,en=new i_,tn=new U,nn=e=>{e.preventDefault(),ve=null,_t(z*Math.exp(-e.deltaY*.0015))},rn=null,an=0,on=0,sn=!1,cn=e=>{if(sn=!1,rn&&performance.now()<an){let n=t.getBoundingClientRect(),r={x:e.clientX-n.left,y:e.clientY-n.top};if(I.hit(r.x,r.y,R,n.width,n.height)===rn||performance.now()<on){if(Et?.(`tree`,r,rn),sn=!0,vt.size)return}else vt.size||(rn=null)}if(t.setPointerCapture(e.pointerId),ve=null,vt.set(e.pointerId,{x:e.clientX,y:e.clientY}),Se=!0,vt.size===1&&(yt=performance.now(),bt=e.clientX,xt=e.clientY,St=0),vt.size===2){let[e,t]=[...vt.values()];Ct=Math.hypot(e.x-t.x,e.y-t.y),wt=z}},ln=e=>{let t=vt.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,vt.size===1){if(St=cj(St,bt,xt,e.clientX,e.clientY),sn&&St<11)return;let t=et/(fe/z);ue.addScaledVector(ye,-n/t).addScaledVector(be,r/t/Math.sin(SA));let i=ue.x,a=ue.z;ht();let o=i-ue.x,s=a-ue.z;(o||s)&&(ue.x-=s*be.x/be.z,ue.z-=o*ye.z/ye.x,ht()),Te()}else if(vt.size===2){let[e,t]=[...vt.values()];Ct&&_t(wt*Math.hypot(e.x-t.x,e.y-t.y)/Ct),St=99}},un=e=>{let n=vt.size;if(vt.delete(e.pointerId),vt.size||(Se=!1,we()),sn||n!==1||St>=11||performance.now()-yt>=500)return;let r=t.getBoundingClientRect();tn.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),en.setFromCamera(tn,R);let i={x:e.clientX-r.left,y:e.clientY-r.top},a=re.hit(i.x,i.y,R,r.width,r.height);if(a?.near){Et?.(`find`,i,a.id);return}if(te&&ne()&&en.intersectObject(te).length){Et?.(`penBuild`,i);return}let o=en.intersectObjects(M.filter(e=>e.unlocked).map(e=>e.hit))[0],s=gj(en.ray,e=>e===`pier`?ft.on():e!==`duck`&&e!==`worms`||O.bedOn(e)||e===`worms`&&O.siteOn());if(s&&(!o||s.dist<o.distance))s.kind===`worms`&&!O.bedOn(`worms`)?Et?.(`bed`,i,s.kind):Et?.(s.kind,i);else if(o)Tt?.(o.object.userData.pen,i);else if(a)Et?.(`find`,i,a.id);else{let e=I.hit(i.x,i.y,R,r.width,r.height);e&&Et?.(`tree`,i,e)}},dn=e=>{vt.delete(e.pointerId),vt.size||(Se=!1,we())};t.addEventListener(`wheel`,nn,{passive:!1}),t.addEventListener(`pointerdown`,cn),t.addEventListener(`pointermove`,ln),t.addEventListener(`pointerup`,un),t.addEventListener(`pointercancel`,dn);let fn=performance.now(),pn=0,mn=0,hn=0,gn=fn,_n=0,vn=new W(1e9,0,0),yn,bn=e(`perf`),xn=e=>e.geometry?.name??``,Sn=bn?xA(s,h,{вода:e=>e===L.mesh,земля:e=>!!e.geometry?.attributes.kind||e===b.bed,"водопад и река":e=>/^fall/.test(xn(e))||e.material?.uniforms?.tint===vC,"деревья джунглей":e=>/^(jtree|banyan)/.test(xn(e)),пальмы:e=>/^palm/.test(xn(e)),"подлесок и папоротники":e=>/^bush/.test(xn(e)),"трава и цветы":e=>/^(bgrass|helic|grass|flowers)/.test(xn(e)),камни:e=>/(mossrock|boulder|cliff|rock)/.test(xn(e)),"кораллы и риф":e=>/^(coral|reef)/.test(xn(e)),"прочие инстансы":e=>!!e.isInstancedMesh,"прозрачное (дымка, пена, искры)":e=>e.isSprite||e.isPoints||!!e.material?.transparent},bn===`2`):null,Cn=!1,wn=e=>{e!==Cn&&(Cn=e,cancelAnimationFrame(mn),e||(fn=gn=performance.now(),hn=_n=0,mn=requestAnimationFrame(Tn)))},Tn=e=>{if(mn=requestAnimationFrame(Tn),c){fn=gn=e,hn=0;return}let t=(e-fn)/1e3;fn=e;let n=Math.min(.05,t);pn+=n;for(let e of x)e(pn,n);if(ve){ve.t=Math.min(1,ve.t+n/.55);let e=1-(1-ve.t)**3;ue.x=ve.x0+(ve.x-ve.x0)*e,ue.z=ve.z0+(ve.z-ve.z0)*e,_t(ve.k0*(ve.zoom/ve.k0)**e),ve.t===1&&(ve=null)}if(v.position.distanceToSquared(vn)>1e-4&&(s.shadowMap.needsUpdate=!0,vn.copy(v.position)),Sn?Sn.render(R,pn,`${bn} zoom=${z.toFixed(2)}`):s.render(h,R),hn++,_n=Math.max(_n,t*1e3),e-gn>=1e3){let t=s.getDrawingBufferSize(new U);yn?.({fps:Math.round(hn*1e3/(e-gn)),worstMs:Math.round(_n),calls:s.info.render.calls,triangles:s.info.render.triangles,width:t.x,height:t.y,dpr:s.getPixelRatio(),quality:B}),hn=0,gn=e,_n=0}};h.traverse(e=>{/^(bush|bgrass|helic|flowers|grass|coral|reef)/.test(e.geometry?.name??``)&&(e.castShadow=!1)}),mn=requestAnimationFrame(Tn),ct().catch(()=>ot.length=0);let En=`неизвестно`;try{let e=s.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);En=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER))}catch{}let er=[],tr=!1,nr=new W,rr={x:-99,y:-99,on:!1},ir=e=>(e.project(R),{x:(e.x+1)/2*Ee,y:(1-e.y)/2*et,on:e.z<1&&Math.abs(e.x)<1&&Math.abs(e.y)<1});return{apply(e){D.setOpen(e.pens.length,e.nextPen,tr)&&(s.shadowMap.needsUpdate=!0),mt(e.pens.length),e.pens.forEach((e,t)=>{let n=e?`${e.key}.${e.spec.stage}${e.spec.shiny?`s`:``}`:null;er[t]!==n&&!(e&&D.eating(t)&&er[t]?.split(`.`)[0]===e.key)&&(er[t]=n,N(M[t],e?.spec??null)),D.setAlgae(t,e?.algae??0,tr),D.setHungry(t,!!e?.hungry)});let t=O.setSite(e.bedSite);t=ft.set(e.pier,tr)||t;for(let n of[`duck`,`worms`])t=O.setFeed(n,e.feed[n],e.bedLevel[n],tr)||t;F.setBase(e.base,tr),tr=!0,t&&(s.shadowMap.needsUpdate=!0),re.show(e.beach)},hook(e){let t=D.hook(e);return t&&{back:t.back,go:(e,n)=>t.go(e,(e,t)=>{let r=ir(nr.copy(e)),i=ir(nr.copy(e).setX(e.x+t));n({x:r.x,y:r.y,w:Math.hypot(i.x-r.x,i.y-r.y)})})}},splash:(e,t=1.3)=>D.splash(e,t),feed:(e,t,n)=>D.feed(e,t,n),cheer:F.cheerBase,onLook:F.onLook,knock(e){let t=performance.now();(rn!==e||t>an)&&(on=t+1200),I.knock(e),rn=e,an=t+2500},shed:(e,t)=>I.drop(e,t),ring(e){let t=M[e]?.unlocked&&!D.building(e)?D.ringAt(e,nr):null;return t?ir(t):rr},goTo(e){gt=e===`sea`;let t=e===`pens`||e===`island`?me[e]():_e(e);ve={x0:ue.x,z0:ue.z,k0:z,...t,t:0}},anchor(e){let t=M[e],n=D.raftHit?.position;return D.building(e)?rr:t&&!t.unlocked?n&&D.raftOn()&&M[e-1]?.unlocked?ir(nr.set(n.x,.05,n.z+.95)):rr:t?ir(nr.set(t.c[0],.05,t.c[1]+.95)):rr},spot(e){if(typeof e==`object`){let t=re.at(e.beach);return t?ir(t):rr}if(typeof e==`number`){let t=M[e];return t?ir(nr.copy(t.fishes[0]?.f.root.position??new W(t.c[0],0,t.c[1]))):rr}if(e===`bob`)return ir(nr.copy(ft.bobAt()).setY(0));if(e===`pier`)return ir(ft.on()?nr.set((r5.x0+r5.x1)/2,i5,r5.z1+.75):nr.set(-3.9,.1,13.9));if(e===`hut`)return ir(nr.set(he.x,p8+3.35,he.z+.95));if(e===`base-hut`)return ir(nr.set(he.x-1.15,p8+.1,r8.z1+1.1));if(e===`base-fire`)return ir(nr.set(ge.x+.1,ge.y+.1,ge.z+1.15));if(e===`palm`||e===`banyan`){let t=I.at(e);return t?ir(t):rr}let[t,n]=rx.feed.find(t=>t.k===e).c;return ir(nr.set(t,.6*T8,n))},sea:{show:ft.show,cast:ft.cast,come:ft.come,nibble:ft.nibble,bite:ft.bite,fight:ft.fight,lose:ft.lose,land:ft.land,junk:ft.junk,hideFish:ft.hideFish,rest:ft.rest,pick:(e,t)=>ft.pick(e,t,ir,70)},setQuality:lt,onStats:e=>yn=e,onPenTap:e=>Tt=e,onPlaceTap:e=>Et=e,onLost:e=>u=e,pause:wn,zoomBy:e=>_t(z*e),setPenFish(e,t){let n=M[e];if(n&&n.unlocked&&(!t||s7.includes(t.id)&&[0,1,2].includes(t.stage))){N(n,t&&{id:t.id,stage:t.stage,shiny:t.shiny&&t.stage===2});try{localStorage.setItem(ee,dA(M.slice(0,8).map(e=>e.spec)))}catch{}}},showNew(e,t){M.filter(e=>e.unlocked).forEach((n,r)=>N(n,{id:s7[(r+t*4)%s7.length],stage:e,shiny:!1}))},resetPens(){try{localStorage.removeItem(ee)}catch{}M.forEach((e,t)=>e.unlocked&&N(e,P[t]??null))},setDay:e=>pt(e?n3[e]:null),gpu:En,dispose(){cancelAnimationFrame(mn),clearTimeout(l),t.removeEventListener(`webglcontextlost`,p),t.removeEventListener(`webglcontextrestored`,d),nt.disconnect(),aw();for(let e of ot)e.lo.dispose();t.removeEventListener(`wheel`,nn),t.removeEventListener(`pointerdown`,cn),t.removeEventListener(`pointermove`,ln),t.removeEventListener(`pointerup`,un),t.removeEventListener(`pointercancel`,dn),h.traverse(e=>{let t=e;t.geometry?.dispose(),(t.material?Array.isArray(t.material)?t.material:[t.material]:[]).forEach(e=>{e.map?.dispose(),e.dispose()})}),s.dispose()}}}export{vj as createBay,_o as n,is as r,m7 as t};