(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const oo="180",Pc=0,Ro=1,Dc=2,ql=1,Ic=2,Gn=3,ci=0,Ke=1,xe=2,ai=0,Ti=1,hi=2,Po=3,Do=4,Lc=5,bi=100,Uc=101,Nc=102,Fc=103,zc=104,kc=200,Oc=201,Bc=202,Hc=203,pa=204,ma=205,Vc=206,Gc=207,Wc=208,Xc=209,qc=210,Yc=211,$c=212,jc=213,Kc=214,ga=0,va=1,xa=2,Qi=3,_a=4,ya=5,Ma=6,Sa=7,Yl=0,Zc=1,Jc=2,oi=0,Qc=1,th=2,eh=3,nh=4,ih=5,sh=6,rh=7,Io="attached",ah="detached",$l=300,ts=301,es=302,ba=303,wa=304,gr=306,ns=1e3,Ei=1001,Ea=1002,en=1003,oh=1004,Rs=1005,Ge=1006,Cr=1007,yn=1008,Cn=1009,jl=1010,Kl=1011,ys=1012,lo=1013,ui=1014,Mn=1015,Kn=1016,co=1017,ho=1018,Ms=1020,Zl=35902,Jl=35899,Ql=1021,tc=1022,tn=1023,Ss=1026,bs=1027,ws=1028,uo=1029,vr=1030,fo=1031,po=1033,ir=33776,sr=33777,rr=33778,ar=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,Da=37492,Ia=37496,La=37808,Ua=37809,Na=37810,Fa=37811,za=37812,ka=37813,Oa=37814,Ba=37815,Ha=37816,Va=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,$a=36494,ja=36495,Ka=36283,Za=36284,Ja=36285,Qa=36286,lh=3200,ch=3201,hh=0,uh=1,Xn="",Qe="srgb",is="srgb-linear",cr="linear",ge="srgb",Di=7680,Lo=519,fh=512,dh=513,ph=514,mo=515,mh=516,gh=517,vh=518,xh=519,to=35044,fn=35048,Uo="300 es",Un=2e3,hr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rr=Math.PI/180,eo=180/Math.PI;function $n(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[r&255]+He[r>>8&255]+He[r>>16&255]+He[r>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ee(r,t,e){return Math.max(t,Math.min(e,r))}function _h(r,t){return(r%t+t)%t}function Pr(r,t,e){return(1-e)*r+e*t}function Ln(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ve(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),b=Math.atan2(w,p*x);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w}const _=o*x;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(No.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(No.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new D,No=new un;class Xt{constructor(t,e,n,i,s,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],w=i[2],b=i[5],T=i[8];return s[0]=a*v+o*x+l*w,s[3]=a*m+o*y+l*b,s[6]=a*p+o*_+l*T,s[1]=c*v+h*x+u*w,s[4]=c*m+h*y+u*b,s[7]=c*p+h*_+u*T,s[2]=f*v+d*x+g*w,s[5]=f*m+d*y+g*b,s[8]=f*p+d*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ir.makeScale(t,e)),this}rotate(t){return this.premultiply(Ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ir=new Xt;function ec(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ur(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yh(){const r=ur("canvas");return r.style.display="block",r}const Fo={};function Es(r){r in Fo||(Fo[r]=!0,console.warn(r))}function Mh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const zo=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ko=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){const r={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ge&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[is]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:zo,fromXYZ:ko,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:zo,fromXYZ:ko,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),r}const ce=Sh();function jn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ki(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ii;class bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=ur("canvas")),Ii.width=t.width,Ii.height=t.height;const i=Ii.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=jn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class go{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Lr(i[a].image)):s.push(Lr(i[a]))}else s=Lr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Lr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eh=0;const Ur=new D;class We extends as{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Ei,i=Ei,s=Ge,a=yn,o=tn,l=Cn,c=We.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=$n(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ur).x}get height(){return this.source.getSize(Ur).y}get depth(){return this.source.getSize(Ur).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=$l;We.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(d+1)/2,w=(p+1)/2,b=(h+f)/4,T=(u+v)/4,C=(g+m)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=T/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=C/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new We(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new go(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vo extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nc extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Ds.subVectors(this.max,hs),Li.subVectors(t.a,hs),Ui.subVectors(t.b,hs),Ni.subVectors(t.c,hs),Jn.subVectors(Ui,Li),Qn.subVectors(Ni,Ui),pi.subVectors(Li,Ni);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];return!Nr(e,Li,Ui,Ni,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,Li,Ui,Ni,Ds))?!1:(Is.crossVectors(Jn,Qn),e=[Is.x,Is.y,Is.z],Nr(e,Li,Ui,Ni,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,Ps=new Rn,Li=new D,Ui=new D,Ni=new D,Jn=new D,Qn=new D,pi=new D,hs=new D,Ds=new D,Is=new D,mi=new D;function Nr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){mi.fromArray(r,s);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ah=new Rn,us=new D,Fr=new D;class Fn{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ah.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Fr)),this.expandByPoint(us.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const kn=new D,zr=new D,Ls=new D,ti=new D,kr=new D,Us=new D,Or=new D;class xo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zr.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(zr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=ti.dot(this.direction),l=-ti.dot(Ls),c=ti.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(zr).addScaledVector(Ls,f),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,s){kr.subVectors(e,t),Us.subVectors(n,t),Or.crossVectors(kr,Us);let a=this.direction.dot(Or),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);const l=o*this.direction.dot(Us.crossVectors(ti,Us));if(l<0)return null;const c=o*this.direction.dot(kr.cross(ti));if(c<0||l+c>a)return null;const h=-o*ti.dot(Or);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,g,v,m){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),s=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Rh)}lookAt(t,e,n){const i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ei.crossVectors(n,cn),ei.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ei.crossVectors(n,cn)),ei.normalize(),Ns.crossVectors(cn,ei),i[0]=ei.x,i[4]=Ns.x,i[8]=cn.x,i[1]=ei.y,i[5]=Ns.y,i[9]=cn.y,i[2]=ei.z,i[6]=Ns.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],w=n[15],b=i[0],T=i[4],C=i[8],S=i[12],M=i[1],P=i[5],L=i[9],B=i[13],H=i[2],G=i[6],$=i[10],J=i[14],W=i[3],ot=i[7],pt=i[11],Ct=i[15];return s[0]=a*b+o*M+l*H+c*W,s[4]=a*T+o*P+l*G+c*ot,s[8]=a*C+o*L+l*$+c*pt,s[12]=a*S+o*B+l*J+c*Ct,s[1]=h*b+u*M+f*H+d*W,s[5]=h*T+u*P+f*G+d*ot,s[9]=h*C+u*L+f*$+d*pt,s[13]=h*S+u*B+f*J+d*Ct,s[2]=g*b+v*M+m*H+p*W,s[6]=g*T+v*P+m*G+p*ot,s[10]=g*C+v*L+m*$+p*pt,s[14]=g*S+v*B+m*J+p*Ct,s[3]=x*b+y*M+_*H+w*W,s[7]=x*T+y*P+_*G+w*ot,s[11]=x*C+y*L+_*$+w*pt,s[15]=x*S+y*B+_*J+w*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+m*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,_=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,w=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,b=e*x+n*y+i*_+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=x*T,t[1]=(v*f*s-u*m*s-v*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*p+n*l*p)*T,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=y*T,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*T,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=_*T,t[9]=(g*u*s-h*v*s-g*n*d+e*v*d+h*n*p-e*u*p)*T,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*p+e*o*p)*T,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=w*T,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*m+e*u*m)*T,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,v=a*h,m=a*u,p=o*u,x=l*c,y=l*h,_=l*u,w=n.x,b=n.y,T=n.z;return i[0]=(1-(v+p))*w,i[1]=(d+_)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+p))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(g+y)*T,i[9]=(m-x)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Fi.set(i[0],i[1],i[2]).length();const a=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const c=1/s,h=1/a,u=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Un,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Un)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===hr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Un,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Un)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===hr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new D,bn=new qt,Ch=new D(0,0,0),Rh=new D(1,1,1),ei=new D,Ns=new D,cn=new D,Oo=new qt,Bo=new un;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bo.setFromEuler(this),this.setFromQuaternion(Bo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ph=0;const Ho=new D,zi=new un,On=new qt,Fs=new D,fs=new D,Dh=new D,Ih=new un,Vo=new D(1,0,0),Go=new D(0,1,0),Wo=new D(0,0,1),Xo={type:"added"},Lh={type:"removed"},ki={type:"childadded",child:null},Br={type:"childremoved",child:null};class Be extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new D,e=new sn,n=new un,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Xt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Vo,t)}rotateY(t){return this.rotateOnAxis(Go,t)}rotateZ(t){return this.rotateOnAxis(Wo,t)}translateOnAxis(t,e){return Ho.copy(t).applyQuaternion(this.quaternion),this.position.add(Ho.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vo,t)}translateY(t){return this.translateOnAxis(Go,t)}translateZ(t){return this.translateOnAxis(Wo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(fs,Fs,this.up):On.lookAt(Fs,fs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(On),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xo),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),Br.child=t,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xo),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Be.DEFAULT_UP=new D(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new D,Bn=new D,Hr=new D,Hn=new D,Oi=new D,Bi=new D,qo=new D,Vr=new D,Gr=new D,Wr=new D,Xr=new ne,qr=new ne,Yr=new ne;class An{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wn.subVectors(i,e),Bn.subVectors(n,e),Hr.subVectors(t,e);const a=wn.dot(wn),o=wn.dot(Bn),l=wn.dot(Hr),c=Bn.dot(Bn),h=Bn.dot(Hr),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Xr.setScalar(0),qr.setScalar(0),Yr.setScalar(0),Xr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Xr,s.x),a.addScaledVector(qr,s.y),a.addScaledVector(Yr,s.z),a}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Bn.subVectors(t,e),wn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),wn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return An.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Oi.subVectors(i,n),Bi.subVectors(s,n),Vr.subVectors(t,n);const l=Oi.dot(Vr),c=Bi.dot(Vr);if(l<=0&&c<=0)return e.copy(n);Gr.subVectors(t,i);const h=Oi.dot(Gr),u=Bi.dot(Gr);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Oi,a);Wr.subVectors(t,s);const d=Oi.dot(Wr),g=Bi.dot(Wr);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return qo.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(qo,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},zs={h:0,s:0,l:0};function $r(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=_h(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=$r(a,s,t+1/3),this.g=$r(a,s,t),this.b=$r(a,s,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=sc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ce.workingToColorSpace(Ve.copy(this),t),Math.round(ee(Ve.r*255,0,255))*65536+Math.round(ee(Ve.g*255,0,255))*256+Math.round(ee(Ve.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,s=Ve.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Qe){ce.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(zs);const n=Pr(ni.h,zs.h,e),i=Pr(ni.s,zs.s,e),s=Pr(ni.l,zs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Wt;Wt.NAMES=sc;let Uh=0;class Ts extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ti,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rc extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qn=Nh();function Nh(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Fh(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=ee(r,-65504,65504),qn.floatView[0]=r;const t=qn.uint32View[0],e=t>>23&511;return qn.baseTable[e]+((t&8388607)>>qn.shiftTable[e])}function zh(r){const t=r>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[t]+(r&1023)]+qn.exponentTable[t],qn.floatView[0]}class kh{static toHalfFloat(t){return Fh(t)}static fromHalfFloat(t){return zh(t)}}const Le=new D,ks=new jt;let Oh=0;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==to&&(t.usage=this.usage),t}}class ac extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class oc extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Pt extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Bh=0;const xn=new qt,jr=new Be,Hi=new D,hn=new Rn,ds=new Rn,ze=new D;class he extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ec(t)?oc:ac)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(hn.min,ds.min),hn.expandByPoint(ze),ze.addVectors(hn.max,ds.max),hn.expandByPoint(ze)):(hn.expandByPoint(ds.min),hn.expandByPoint(ds.max))}hn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ze.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),ze.add(Hi)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,u=new D,f=new jt,d=new jt,g=new jt,v=new D,m=new D;function p(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[C].add(v),o[S].add(v),o[M].add(v),l[C].add(m),l[S].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,S=x.length;C<S;++C){const M=x[C],P=M.start,L=M.count;for(let B=P,H=P+L;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const y=new D,_=new D,w=new D,b=new D;function T(C){w.fromBufferAttribute(i,C),b.copy(w);const S=o[C];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(b,S);const P=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,S=x.length;C<S;++C){const M=x[C],P=M.start,L=M.count;for(let B=P,H=P+L;B<H;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yo=new qt,gi=new xo,Os=new Fn,$o=new D,Bs=new D,Hs=new D,Vs=new D,Kr=new D,Gs=new D,jo=new D,Ws=new D;class ae extends Be{constructor(t=new he,e=new rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Kr.fromBufferAttribute(u,t),a?Gs.addScaledVector(Kr,h):Gs.addScaledVector(Kr.sub(e),h))}e.add(Gs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(s),gi.copy(t.ray).recast(t.near),!(Os.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Os,$o)===null||gi.origin.distanceToSquared($o)>(t.far-t.near)**2))&&(Yo.copy(s).invert(),gi.copy(t.ray).applyMatrix4(Yo),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,w=y;_<w;_+=3){const b=o.getX(_),T=o.getX(_+1),C=o.getX(_+2);i=Xs(this,p,t,n,c,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Xs(this,a,t,n,c,h,u,x,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,w=y;_<w;_+=3){const b=_,T=_+1,C=_+2;i=Xs(this,p,t,n,c,h,u,b,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,_=m+2;i=Xs(this,a,t,n,c,h,u,x,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Hh(r,t,e,n,i,s,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===ci,o),l===null)return null;Ws.copy(o),Ws.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ws);return c<e.near||c>e.far?null:{distance:c,point:Ws.clone(),object:r}}function Xs(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Bs),r.getVertexPosition(l,Hs),r.getVertexPosition(c,Vs);const h=Hh(r,t,e,n,Bs,Hs,Vs,jo);if(h){const u=new D;An.getBarycoord(jo,Bs,Hs,Vs,u),i&&(h.uv=An.getInterpolatedAttribute(i,o,l,c,u,new jt)),s&&(h.uv1=An.getInterpolatedAttribute(s,o,l,c,u,new jt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};An.getNormal(Bs,Hs,Vs,f.normal),h.face=f,h.barycoord=u}return h}class Ai extends he{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(v,m,p,x,y,_,w,b,T,C,S){const M=_/T,P=w/C,L=_/2,B=w/2,H=b/2,G=T+1,$=C+1;let J=0,W=0;const ot=new D;for(let pt=0;pt<$;pt++){const Ct=pt*P-B;for(let Ot=0;Ot<G;Ot++){const de=Ot*M-L;ot[v]=de*x,ot[m]=Ct*y,ot[p]=H,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ot/T),u.push(1-pt/C),J+=1}}for(let pt=0;pt<C;pt++)for(let Ct=0;Ct<T;Ct++){const Ot=f+Ct+G*pt,de=f+Ct+G*(pt+1),pe=f+(Ct+1)+G*(pt+1),ie=f+(Ct+1)+G*pt;l.push(Ot,de,ie),l.push(de,pe,ie),W+=6}o.addGroup(d,W,S),d+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){const t={};for(let e=0;e<r.length;e++){const n=ss(r[e]);for(const i in n)t[i]=n[i]}return t}function Vh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function lc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Gh={clone:ss,merge:je};var Wh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class re extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wh,this.fragmentShader=Xh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Vh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cc extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new D,Ko=new jt,Zo=new jt;class _n extends cc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Ko,Zo),e.subVectors(Zo,Ko)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class qh extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new _n(Vi,Gi,t,e);i.layers=this.layers,this.add(i);const s=new _n(Vi,Gi,t,e);s.layers=this.layers,this.add(s);const a=new _n(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const o=new _n(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const l=new _n(Vi,Gi,t,e);l.layers=this.layers,this.add(l);const c=new _n(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hc extends We{constructor(t=[],e=ts,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yh extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ai(5,5,5),s=new re({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ai});s.uniforms.tEquirect.value=e;const a=new ae(i,s),o=e.minFilter;return e.minFilter===yn&&(e.minFilter=Ge),new qh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Oe extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $h={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($h)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class fr extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=to,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new D;class dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Jo=new D,Qo=new ne,tl=new ne,Kh=new D,el=new qt,qs=new D,Jr=new Fn,nl=new qt,Qr=new xo;class Zh extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Io,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qs),this.boundingBox.expandByPoint(qs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qs),this.boundingSphere.expandByPoint(qs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1&&(nl.copy(i).invert(),Qr.copy(t.ray).applyMatrix4(nl),!(this.boundingBox!==null&&Qr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Io?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ah?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Qo.fromBufferAttribute(i.attributes.skinIndex,t),tl.fromBufferAttribute(i.attributes.skinWeight,t),Jo.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=tl.getComponent(s);if(a!==0){const o=Qo.getComponent(s);el.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Kh.copy(Jo).applyMatrix4(el),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class uc extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yi extends We{constructor(t=null,e=1,n=1,i,s,a,o,l,c=en,h=en,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const il=new qt,Jh=new qt;class _o{constructor(t=[],e=[]){this.uuid=$n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:Jh;il.multiplyMatrices(o,e[s]),il.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new _o(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Yi(e,t,t,tn,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new uc),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Yn extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new qt,sl=new qt,Ys=[],rl=new Rn,Qh=new qt,ps=new ae,ms=new Fn;class tu extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),rl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(rl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ms.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Wi),sl.multiplyMatrices(n,Wi),ps.matrixWorld=sl,ps.raycast(t,Ys);for(let a=0,o=Ys.length;a<o;a++){const l=Ys[a];l.instanceId=s,l.object=this,e.push(l)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(i*this.count),i,this.count,ws,Mn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ta=new D,eu=new D,nu=new Xt;class Mi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ta.subVectors(n,e).cross(eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ta),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nu.getNormalMatrix(t),i=this.coplanarPoint(ta).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Fn,iu=new jt(.5,.5),$s=new D;class xr{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,s=new Mi,a=new Mi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],x=s[12],y=s[13],_=s[14],w=s[15];if(i[0].setComponents(c-a,d-h,p-g,w-x).normalize(),i[1].setComponents(c+a,d+h,p+g,w+x).normalize(),i[2].setComponents(c+o,d+u,p+v,w+y).normalize(),i[3].setComponents(c-o,d-u,p-v,w-y).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,p-m,w-_).normalize();else if(i[4].setComponents(c-l,d-f,p-m,w-_).normalize(),e===Un)i[5].setComponents(c+l,d+f,p+m,w+_).normalize();else if(e===hr)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=iu.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($s.x=i.normal.x>0?t.max.x:t.min.x,$s.y=i.normal.y>0?t.max.y:t.min.y,$s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class su extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new qt,no=new xo,js=new Fn,Ks=new D;class fc extends Be{constructor(t=new he,e=new su){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=s,t.ray.intersectsSphere(js)===!1)return;al.copy(i).invert(),no.copy(t.ray).applyMatrix4(al);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);Ks.fromBufferAttribute(u,m),ol(Ks,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Ks.fromBufferAttribute(u,g),ol(Ks,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ol(r,t,e,n,i,s,a){const o=no.distanceSqToPoint(r);if(o<e){const l=new D;no.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class yo extends We{constructor(t,e,n=ui,i,s,a,o=en,l=en,c,h=Ss,u=1){if(h!==Ss&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dc extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class li extends he{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(d,2));function x(){const _=new D,w=new D;let b=0;const T=(e-t)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,P=M*(e-t)+t;for(let L=0;L<=i;L++){const B=L/i,H=B*l+o,G=Math.sin(H),$=Math.cos(H);w.x=P*G,w.y=-M*n+m,w.z=P*$,u.push(w.x,w.y,w.z),_.set(G,T,$).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-M),S.push(g++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=v[S][C],P=v[S+1][C],L=v[S+1][C+1],B=v[S][C+1];(t>0||S!==0)&&(h.push(M,P,B),b+=3),(e>0||S!==s-1)&&(h.push(P,L,B),b+=3)}c.addGroup(p,b,0),p+=b}function y(_){const w=g,b=new jt,T=new D;let C=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let L=0;L<=i;L++){const H=L/i*l+o,G=Math.cos(H),$=Math.sin(H);T.x=S*$,T.y=m*M,T.z=S*G,u.push(T.x,T.y,T.z),f.push(0,M,0),b.x=G*.5+.5,b.y=$*.5*M+.5,d.push(b.x,b.y),g++}for(let L=0;L<i;L++){const B=w+L,H=P+L;_===!0?h.push(H,H+1,B):h.push(H+1,H,B),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends li{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Mo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _r extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(s.slice(),3)),this.setAttribute("uv",new Pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new D,_=new D,w=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],w),l(y,_,w,x)}function l(x,y,_,w){const b=w+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const S=x.clone().lerp(_,C/b),M=y.clone().lerp(_,C/b),P=b-C;for(let L=0;L<=P;L++)L===0&&C===b?T[C][L]=S:T[C][L]=S.clone().lerp(M,L/P)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const M=Math.floor(S/2);S%2===0?(f(T[C][M+1]),f(T[C+1][M]),f(T[C][M])):(f(T[C][M+1]),f(T[C+1][M+1]),f(T[C+1][M]))}}function c(x){const y=new D;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const x=new D;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],w=a[x+4],b=Math.max(y,_,w),T=Math.min(y,_,w);b>.9&&T<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const x=new D,y=new D,_=new D,w=new D,b=new jt,T=new jt,C=new jt;for(let S=0,M=0;S<s.length;S+=9,M+=6){x.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),w.copy(x).add(y).add(_).divideScalar(3);const P=m(w);v(b,M+0,x,P),v(T,M+2,y,P),v(C,M+4,_,P)}}function v(x,y,_,w){w<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.vertices,t.indices,t.radius,t.details)}}class yr extends _r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yr(t.radius,t.detail)}}class So extends _r{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class As extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*f-a;for(let y=0;y<c;y++){const _=y*u-s;g.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,_=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;d.push(y,_,b),d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.width,t.height,t.widthSegments,t.heightSegments)}}class bo extends he{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new D,g=new jt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,y=x,_=x+n+1,w=x+n+2,b=x+1;o.push(y,_,b),o.push(_,w,b)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class wo extends he{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const b=w/e;u.x=-t*Math.cos(i+b*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+b*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],w=h[p+1][x],b=h[p+1][x+1];(p!==0||a>0)&&d.push(y,_,b),(p!==n-1||l<Math.PI)&&d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Eo extends he{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*s,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,x=(i+1)*d+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ru extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class au extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Mr extends cc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rs extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class ou extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class lu extends jh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function ll(r,t,e,n){const i=cu(n);switch(e){case Ql:return r*t;case ws:return r*t/i.components*i.byteLength;case uo:return r*t/i.components*i.byteLength;case vr:return r*t*2/i.components*i.byteLength;case fo:return r*t*2/i.components*i.byteLength;case tc:return r*t*3/i.components*i.byteLength;case tn:return r*t*4/i.components*i.byteLength;case po:return r*t*4/i.components*i.byteLength;case ir:case sr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(r,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(r,8)*Math.max(t,8)/2;case Pa:case Da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ya:case $a:case ja:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ka:case Za:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ja:case Qa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cu(r){switch(r){case Cn:case jl:return{byteLength:1,components:1};case ys:case Kl:case Kn:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case ui:case lo:case Mn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);function pc(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function hu(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fu=`#ifdef USE_ALPHAHASH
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
#endif`,du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vu=`#ifdef USE_AOMAP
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
#endif`,xu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_u=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Eu=`#ifdef USE_BUMPMAP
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
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Uu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Nu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fu=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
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
}`,Qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Kf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,td=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ad=`#ifdef USE_TRANSMISSION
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fd=`uniform sampler2D t2D;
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`#include <common>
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
}`,xd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,yd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`uniform float scale;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Ed=`#include <common>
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
}`,Td=`uniform vec3 diffuse;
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
}`,Ad=`#define LAMBERT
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
}`,Cd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rd=`#define MATCAP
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
}`,Pd=`#define MATCAP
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
}`,Dd=`#define NORMAL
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
}`,Id=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ld=`#define PHONG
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
}`,Ud=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nd=`#define STANDARD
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
}`,Fd=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,zd=`#define TOON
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
}`,kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Od=`uniform float size;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Hd=`#include <common>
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
}`,Vd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gd=`uniform float rotation;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:uu,alphahash_pars_fragment:fu,alphamap_fragment:du,alphamap_pars_fragment:pu,alphatest_fragment:mu,alphatest_pars_fragment:gu,aomap_fragment:vu,aomap_pars_fragment:xu,batching_pars_vertex:_u,batching_vertex:yu,begin_vertex:Mu,beginnormal_vertex:Su,bsdfs:bu,iridescence_fragment:wu,bumpmap_pars_fragment:Eu,clipping_planes_fragment:Tu,clipping_planes_pars_fragment:Au,clipping_planes_pars_vertex:Cu,clipping_planes_vertex:Ru,color_fragment:Pu,color_pars_fragment:Du,color_pars_vertex:Iu,color_vertex:Lu,common:Uu,cube_uv_reflection_fragment:Nu,defaultnormal_vertex:Fu,displacementmap_pars_vertex:zu,displacementmap_vertex:ku,emissivemap_fragment:Ou,emissivemap_pars_fragment:Bu,colorspace_fragment:Hu,colorspace_pars_fragment:Vu,envmap_fragment:Gu,envmap_common_pars_fragment:Wu,envmap_pars_fragment:Xu,envmap_pars_vertex:qu,envmap_physical_pars_fragment:sf,envmap_vertex:Yu,fog_vertex:$u,fog_pars_vertex:ju,fog_fragment:Ku,fog_pars_fragment:Zu,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:Qu,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:ff,lights_fragment_end:df,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:vf,map_fragment:xf,map_pars_fragment:_f,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:wf,morphcolor_vertex:Ef,morphnormal_vertex:Tf,morphtarget_pars_vertex:Af,morphtarget_vertex:Cf,normal_fragment_begin:Rf,normal_fragment_maps:Pf,normal_pars_fragment:Df,normal_pars_vertex:If,normal_vertex:Lf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:zf,iridescence_pars_fragment:kf,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Gf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:$f,shadowmap_vertex:jf,shadowmask_pars_fragment:Kf,skinbase_vertex:Zf,skinning_pars_vertex:Jf,skinning_vertex:Qf,skinnormal_vertex:td,specularmap_fragment:ed,specularmap_pars_fragment:nd,tonemapping_fragment:id,tonemapping_pars_fragment:sd,transmission_fragment:rd,transmission_pars_fragment:ad,uv_pars_fragment:od,uv_pars_vertex:ld,uv_vertex:cd,worldpos_vertex:hd,background_vert:ud,background_frag:fd,backgroundCube_vert:dd,backgroundCube_frag:pd,cube_vert:md,cube_frag:gd,depth_vert:vd,depth_frag:xd,distanceRGBA_vert:_d,distanceRGBA_frag:yd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:bd,linedashed_frag:wd,meshbasic_vert:Ed,meshbasic_frag:Td,meshlambert_vert:Ad,meshlambert_frag:Cd,meshmatcap_vert:Rd,meshmatcap_frag:Pd,meshnormal_vert:Dd,meshnormal_frag:Id,meshphong_vert:Ld,meshphong_frag:Ud,meshphysical_vert:Nd,meshphysical_frag:Fd,meshtoon_vert:zd,meshtoon_frag:kd,points_vert:Od,points_frag:Bd,shadow_vert:Hd,shadow_frag:Vd,sprite_vert:Gd,sprite_frag:Wd},dt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},In={basic:{uniforms:je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:je([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:je([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:je([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:je([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:je([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:je([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:je([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:je([dt.lights,dt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};In.physical={uniforms:je([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Zs={r:0,b:0,g:0},xi=new sn,Xd=new qt;function qd(r,t,e,n,i,s,a){const o=new Wt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const w=g(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),_=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===gr)?(h===void 0&&(h=new ae(new Ai(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:ss(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(_.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xd.makeRotationFromEuler(xi)),h.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,(u!==w||f!==w.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ae(new As(2,2),new re({name:"BackgroundMaterial",uniforms:ss(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Zs,lc(r)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,_,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:x}}function Yd(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(M,P,L,B,H){let G=!1;const $=u(B,L,P);s!==$&&(s=$,c(s.object)),G=d(M,B,L,H),G&&g(M,B,L,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(M,P,L,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,P,L){const B=L.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let G=H[P.id];G===void 0&&(G={},H[P.id]=G);let $=G[B];return $===void 0&&($=f(l()),G[B]=$),$}function f(M){const P=[],L=[],B=[];for(let H=0;H<e;H++)P[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,P,L,B){const H=s.attributes,G=P.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){const pt=H[W];let Ct=G[W];if(Ct===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor)),pt===void 0||pt.attribute!==Ct||Ct&&pt.data!==Ct.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function g(M,P,L,B){const H={},G=P.attributes;let $=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){let pt=G[W];pt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const Ct={};Ct.attribute=pt,pt&&pt.data&&(Ct.data=pt.data),H[W]=Ct,$++}s.attributes=H,s.attributesNum=$,s.index=B}function v(){const M=s.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const L=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;L[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),H[M]!==P&&(r.vertexAttribDivisor(M,P),H[M]=P)}function x(){const M=s.newAttributes,P=s.enabledAttributes;for(let L=0,B=P.length;L<B;L++)P[L]!==M[L]&&(r.disableVertexAttribArray(L),P[L]=0)}function y(M,P,L,B,H,G,$){$===!0?r.vertexAttribIPointer(M,P,L,H,G):r.vertexAttribPointer(M,P,L,B,H,G)}function _(M,P,L,B){v();const H=B.attributes,G=L.getAttributes(),$=P.defaultAttributeValues;for(const J in G){const W=G[J];if(W.location>=0){let ot=H[J];if(ot===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const pt=ot.normalized,Ct=ot.itemSize,Ot=t.get(ot);if(Ot===void 0)continue;const de=Ot.buffer,pe=Ot.type,ie=Ot.bytesPerElement,Y=pe===r.INT||pe===r.UNSIGNED_INT||ot.gpuType===lo;if(ot.isInterleavedBufferAttribute){const Z=ot.data,_t=Z.stride,Nt=ot.offset;if(Z.isInstancedInterleavedBuffer){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);r.bindBuffer(r.ARRAY_BUFFER,de);for(let Et=0;Et<W.locationSize;Et++)y(W.location+Et,Ct/W.locationSize,pe,pt,_t*ie,(Nt+Ct/W.locationSize*Et)*ie,Y)}else{if(ot.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)p(W.location+Z,ot.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);r.bindBuffer(r.ARRAY_BUFFER,de);for(let Z=0;Z<W.locationSize;Z++)y(W.location+Z,Ct/W.locationSize,pe,pt,Ct*ie,Ct/W.locationSize*Z*ie,Y)}}else if($!==void 0){const pt=$[J];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(W.location,pt);break;case 3:r.vertexAttrib3fv(W.location,pt);break;case 4:r.vertexAttrib4fv(W.location,pt);break;default:r.vertexAttrib1fv(W.location,pt)}}}}x()}function w(){C();for(const M in n){const P=n[M];for(const L in P){const B=P[L];for(const H in B)h(B[H].object),delete B[H];delete P[L]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const L in P){const B=P[L];for(const H in B)h(B[H].object),delete B[H];delete P[L]}delete n[M.id]}function T(M){for(const P in n){const L=n[P];if(L[M.id]===void 0)continue;const B=L[M.id];for(const H in B)h(B[H].object),delete B[H];delete L[M.id]}}function C(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function $d(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jd(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==tn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Cn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mn&&!C)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:b}}function Kd(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Mi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let w=0;w!==y;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zd(r){let t=new WeakMap;function e(a,o){return o===ba?a.mapping=ts:o===wa&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ba||o===wa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Yh(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const $i=4,cl=[.125,.215,.35,.446,.526,.582],wi=20,ea=new Mr,hl=new Wt;let na=null,ia=0,sa=0,ra=!1;const Si=(1+Math.sqrt(5))/2,Xi=1/Si,ul=[new D(-Si,Xi,0),new D(Si,Xi,0),new D(-Xi,0,Si),new D(Xi,0,Si),new D(0,Si,-Xi),new D(0,Si,Xi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Jd=new D;class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=Jd}=s;na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Kn,format:tn,colorSpace:is,depthBuffer:!1},i=dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(s)),this._blurMaterial=tp(s,t,e)}return i}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,i,s){const l=new _n(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hl),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new rc({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new ae(new Ai,v);let p=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,p=!0):(v.color.copy(hl),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const w=this._cubeSize;Js(i,_*w,y>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Js(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ul[(i-s-1)%ul.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*wi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let x=0;for(let T=0;T<wi;++T){const C=T/v,S=Math.exp(-C*C/2);p.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const _=this._sizeLods[i],w=3*_*(i>y-$i?i-y+$i:0),b=4*(this._cubeSize-_);Js(e,w,b,3*_,2*_),l.setRenderTarget(e),l.render(u,ea)}}function Qd(r){const t=[],e=[],n=[];let i=r;const s=r-$i+1+cl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-$i?l=cl[a-r+$i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,C=b>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(S,v*g*b),y.set(f,m*g*b);const M=[b,b,b,b,b,b];_.set(M,p*g*b)}const w=new he;w.setAttribute("position",new se(x,v)),w.setAttribute("uv",new se(y,m)),w.setAttribute("faceIndex",new se(_,p)),t.push(w),i>$i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dl(r,t,e){const n=new nn(r,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function tp(r,t,e){const n=new Float32Array(wi),i=new D(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:To(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function pl(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:To(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ml(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function To(){return`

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
	`}function ep(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ba||l===wa,h=l===ts||l===es;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new fl(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new fl(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function np(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ip(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){const w=x[y+0],b=x[y+1],T=x[y+2];f.push(w,b,b,T,T,w)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const w=y+0,b=y+1,T=y+2;f.push(w,b,b,T,T,w)}}else return;const m=new(ec(f)?oc:ac)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function sp(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rp(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ap(r,t,e){const n=new WeakMap,i=new ne;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let w=o.attributes.position.count*_,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*b*4*u),C=new vo(T,w,b,u);C.type=Mn,C.needsUpdate=!0;const S=_*4;for(let P=0;P<u;P++){const L=p[P],B=x[P],H=y[P],G=w*b*4*P;for(let $=0;$<L.count;$++){const J=$*S;g===!0&&(i.fromBufferAttribute(L,$),T[G+J+0]=i.x,T[G+J+1]=i.y,T[G+J+2]=i.z,T[G+J+3]=0),v===!0&&(i.fromBufferAttribute(B,$),T[G+J+4]=i.x,T[G+J+5]=i.y,T[G+J+6]=i.z,T[G+J+7]=0),m===!0&&(i.fromBufferAttribute(H,$),T[G+J+8]=i.x,T[G+J+9]=i.y,T[G+J+10]=i.z,T[G+J+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new jt(w,b)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function op(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const mc=new We,gl=new yo(1,1),gc=new vo,vc=new nc,xc=new hc,vl=[],xl=[],_l=new Float32Array(16),yl=new Float32Array(9),Ml=new Float32Array(4);function os(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=vl[i];if(s===void 0&&(s=new Float32Array(i),vl[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ne(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Fe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Sr(r,t){let e=xl[t];e===void 0&&(e=new Int32Array(t),xl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function lp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function cp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2fv(this.addr,t),Fe(e,t)}}function hp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;r.uniform3fv(this.addr,t),Fe(e,t)}}function up(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4fv(this.addr,t),Fe(e,t)}}function fp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Ml.set(n),r.uniformMatrix2fv(this.addr,!1,Ml),Fe(e,n)}}function dp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;yl.set(n),r.uniformMatrix3fv(this.addr,!1,yl),Fe(e,n)}}function pp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;_l.set(n),r.uniformMatrix4fv(this.addr,!1,_l),Fe(e,n)}}function mp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function gp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2iv(this.addr,t),Fe(e,t)}}function vp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3iv(this.addr,t),Fe(e,t)}}function xp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4iv(this.addr,t),Fe(e,t)}}function _p(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function yp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;r.uniform2uiv(this.addr,t),Fe(e,t)}}function Mp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;r.uniform3uiv(this.addr,t),Fe(e,t)}}function Sp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;r.uniform4uiv(this.addr,t),Fe(e,t)}}function bp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gl.compareFunction=mo,s=gl):s=mc,e.setTexture2D(t||s,i)}function wp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vc,i)}function Ep(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xc,i)}function Tp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gc,i)}function Ap(r){switch(r){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return up;case 35674:return fp;case 35675:return dp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return vp;case 35669:case 35673:return xp;case 5125:return _p;case 36294:return yp;case 36295:return Mp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Tp}}function Cp(r,t){r.uniform1fv(this.addr,t)}function Rp(r,t){const e=os(t,this.size,2);r.uniform2fv(this.addr,e)}function Pp(r,t){const e=os(t,this.size,3);r.uniform3fv(this.addr,e)}function Dp(r,t){const e=os(t,this.size,4);r.uniform4fv(this.addr,e)}function Ip(r,t){const e=os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Lp(r,t){const e=os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Up(r,t){const e=os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Np(r,t){r.uniform1iv(this.addr,t)}function Fp(r,t){r.uniform2iv(this.addr,t)}function zp(r,t){r.uniform3iv(this.addr,t)}function kp(r,t){r.uniform4iv(this.addr,t)}function Op(r,t){r.uniform1uiv(this.addr,t)}function Bp(r,t){r.uniform2uiv(this.addr,t)}function Hp(r,t){r.uniform3uiv(this.addr,t)}function Vp(r,t){r.uniform4uiv(this.addr,t)}function Gp(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||mc,s[a])}function Wp(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vc,s[a])}function Xp(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xc,s[a])}function qp(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Ne(n,s)||(r.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gc,s[a])}function Yp(r){switch(r){case 5126:return Cp;case 35664:return Rp;case 35665:return Pp;case 35666:return Dp;case 35674:return Ip;case 35675:return Lp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Op;case 36294:return Bp;case 36295:return Hp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}class $p{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ap(e.type)}}class jp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yp(e.type)}}class Kp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function Sl(r,t){r.seq.push(t),r.map[t.id]=t}function Zp(r,t,e){const n=r.name,i=n.length;for(aa.lastIndex=0;;){const s=aa.exec(n),a=aa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sl(e,c===void 0?new $p(o,r,t):new jp(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Kp(o),Sl(e,u)),e=u}}}class or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Zp(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function bl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Jp=37297;let Qp=0;function t0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const wl=new Xt;function e0(r){ce._getMatrix(wl,ce.workingColorSpace,r);const t=`mat3( ${wl.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(r)){case cr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function El(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+t0(r.getShaderSource(t),o)}else return s}function n0(r,t){const e=e0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i0(r,t){let e;switch(t){case Qc:e="Linear";break;case th:e="Reinhard";break;case eh:e="Cineon";break;case nh:e="ACESFilmic";break;case sh:e="AgX";break;case rh:e="Neutral";break;case ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qs=new D;function s0(){ce.getLuminanceCoefficients(Qs);const r=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function a0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function xs(r){return r!==""}function Tl(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Al(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(r){return r.replace(l0,h0)}const c0=new Map;function h0(r,t){let e=Yt[t];if(e===void 0){const n=c0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return io(e)}const u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(r){return r.replace(u0,f0)}function f0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Rl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function d0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function p0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function g0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Zc:t="ENVMAP_BLENDING_MIX";break;case Jc:t="ENVMAP_BLENDING_ADD";break}return t}function v0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=d0(e),c=p0(e),h=m0(e),u=g0(e),f=v0(e),d=r0(e),g=a0(s),v=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==oi?i0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,n0("linearToOutputTexel",e.outputColorSpace),s0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=io(a),a=Tl(a,e),a=Al(a,e),o=io(o),o=Tl(o,e),o=Al(o,e),a=Cl(a),o=Cl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+a,_=x+p+o,w=bl(i,i.VERTEX_SHADER,y),b=bl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,w),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(P){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(v)||"",B=i.getShaderInfoLog(w)||"",H=i.getShaderInfoLog(b)||"",G=L.trim(),$=B.trim(),J=H.trim();let W=!0,ot=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,w,b);else{const pt=El(i,w,"vertex"),Ct=El(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+pt+`
`+Ct)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):($===""||J==="")&&(ot=!1);ot&&(P.diagnostics={runnable:W,programLog:G,vertexShader:{log:$,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(w),i.deleteShader(b),C=new or(i,v),S=o0(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Jp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=b,this}let _0=0;class y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new M0(t),e.set(t,n)),n}}class M0{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}}function S0(r,t,e,n,i,s,a){const o=new ic,l=new y0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,L,B){const H=L.fog,G=B.geometry,$=S.isMeshStandardMaterial?L.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),W=J&&J.mapping===gr?J.image.height:null,ot=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ct=pt!==void 0?pt.length:0;let Ot=0;G.morphAttributes.position!==void 0&&(Ot=1),G.morphAttributes.normal!==void 0&&(Ot=2),G.morphAttributes.color!==void 0&&(Ot=3);let de,pe,ie,Y;if(ot){const Qt=In[ot];de=Qt.vertexShader,pe=Qt.fragmentShader}else de=S.vertexShader,pe=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);const Z=r.getRenderTarget(),_t=r.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,$t=!!S.map,De=!!S.matcap,I=!!J,ue=!!S.aoMap,Ht=!!S.lightMap,Lt=!!S.bumpMap,j=!!S.normalMap,it=!!S.displacementMap,mt=!!S.emissiveMap,Vt=!!S.metalnessMap,Ie=!!S.roughnessMap,Ae=S.anisotropy>0,R=S.clearcoat>0,E=S.dispersion>0,O=S.iridescence>0,q=S.sheen>0,Q=S.transmission>0,X=Ae&&!!S.anisotropyMap,Mt=R&&!!S.clearcoatMap,at=R&&!!S.clearcoatNormalMap,St=R&&!!S.clearcoatRoughnessMap,bt=O&&!!S.iridescenceMap,rt=O&&!!S.iridescenceThicknessMap,ft=q&&!!S.sheenColorMap,Dt=q&&!!S.sheenRoughnessMap,wt=!!S.specularMap,ht=!!S.specularColorMap,Gt=!!S.specularIntensityMap,U=Q&&!!S.transmissionMap,st=Q&&!!S.thicknessMap,lt=!!S.gradientMap,gt=!!S.alphaMap,et=S.alphaTest>0,K=!!S.alphaHash,vt=!!S.extensions;let Bt=oi;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Bt=r.toneMapping);const fe={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:pe,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:is,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:De,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:W,aoMap:ue,lightMap:Ht,bumpMap:Lt,normalMap:j,displacementMap:f&&it,emissiveMap:mt,normalMapObjectSpace:j&&S.normalMapType===uh,normalMapTangentSpace:j&&S.normalMapType===hh,metalnessMap:Vt,roughnessMap:Ie,anisotropy:Ae,anisotropyMap:X,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:at,clearcoatRoughnessMap:St,dispersion:E,iridescence:O,iridescenceMap:bt,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:wt,specularColorMap:ht,specularIntensityMap:Gt,transmission:Q,transmissionMap:U,thicknessMap:st,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Ti&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:et,alphaHash:K,combine:S.combine,mapUv:$t&&v(S.map.channel),aoMapUv:ue&&v(S.aoMap.channel),lightMapUv:Ht&&v(S.lightMap.channel),bumpMapUv:Lt&&v(S.bumpMap.channel),normalMapUv:j&&v(S.normalMap.channel),displacementMapUv:it&&v(S.displacementMap.channel),emissiveMapUv:mt&&v(S.emissiveMap.channel),metalnessMapUv:Vt&&v(S.metalnessMap.channel),roughnessMapUv:Ie&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:Mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(S.sheenRoughnessMap.channel),specularMapUv:wt&&v(S.specularMap.channel),specularColorMapUv:ht&&v(S.specularColorMap.channel),specularIntensityMapUv:Gt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:st&&v(S.thicknessMap.channel),alphaMapUv:gt&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(j||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&($t||gt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Bt,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xe,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const M=g[S.type];let P;if(M){const L=In[M];P=Gh.clone(L.uniforms)}else P=S.uniforms;return P}function w(S,M){let P;for(let L=0,B=h.length;L<B;L++){const H=h[L];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new x0(r,M,S,s),h.push(P)),P}function b(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function b0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function w0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Pl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Dl(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||w0),n.length>1&&n.sort(f||Pl),i.length>1&&i.sort(f||Pl)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function E0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Dl,r.set(n,[a])):i>=s.length?(a=new Dl,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function T0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function A0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let C0=0;function R0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function P0(r){const t=new T0,e=A0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new qt,a=new qt;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,w=0,b=0,T=0;c.sort(R0);for(let S=0,M=c.length;S<M;S++){const P=c[S],L=P.color,B=P.intensity,H=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*B,u+=L.g*B,f+=L.b*B;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],B);T++}else if(P.isDirectionalLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=$,d++}else if(P.isSpotLight){const $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(L).multiplyScalar(B),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;const J=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,J.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=G,_++}v++}else if(P.isRectAreaLight){const $=t.get(P);$.color.copy(L).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=$,m++}else if(P.isPointLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=$,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=T,n.version=C0++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Il(r){const t=new P0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function D0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Il(r),t.set(i,[o])):s>=a.length?(o=new Il(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U0(r,t,e){let n=new xr;const i=new jt,s=new jt,a=new ne,o=new ru({depthPacking:ch}),l=new au,c={},h=e.maxTextureSize,u={[ci]:Ke,[Ke]:ci,[xe]:xe},f=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:I0,fragmentShader:L0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),L=r.state;L.setBlending(ai),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=p!==Gn&&this.type===Gn,H=p===Gn&&this.type!==Gn;for(let G=0,$=b.length;G<$;G++){const J=b[G],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ot=W.getFrameExtents();if(i.multiply(ot),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ot.x),i.x=s.x*ot.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ot.y),i.y=s.y*ot.y,W.mapSize.y=s.y)),W.map===null||B===!0||H===!0){const Ct=this.type!==Gn?{minFilter:en,magFilter:en}:{};W.map!==null&&W.map.dispose(),W.map=new nn(i.x,i.y,Ct),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const pt=W.getViewportCount();for(let Ct=0;Ct<pt;Ct++){const Ot=W.getViewport(Ct);a.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),L.viewport(a),W.updateMatrices(J,Ct),n=W.getFrustum(),_(T,C,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&x(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,P)};function x(b,T){const C=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new nn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,C,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,C,d,v,null)}function y(b,T,C,S){let M=null;const P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=M.uuid,B=T.uuid;let H=c[L];H===void 0&&(H={},c[L]=H);let G=H[B];G===void 0&&(G=M.clone(),H[B]=G,T.addEventListener("dispose",w)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,S===Gn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=r.properties.get(M);L.light=C}return M}function _(b,T,C,S,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Gn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const B=t.update(b),H=b.material;if(Array.isArray(H)){const G=B.groups;for(let $=0,J=G.length;$<J;$++){const W=G[$],ot=H[W.materialIndex];if(ot&&ot.visible){const pt=y(b,ot,S,M);b.onBeforeShadow(r,b,T,C,B,pt,W),r.renderBufferDirect(C,null,B,pt,b,W),b.onAfterShadow(r,b,T,C,B,pt,W)}}}else if(H.visible){const G=y(b,H,S,M);b.onBeforeShadow(r,b,T,C,B,G,null),r.renderBufferDirect(C,null,B,G,b,null),b.onAfterShadow(r,b,T,C,B,G,null)}}const L=b.children;for(let B=0,H=L.length;B<H;B++)_(L[B],T,C,S,M)}function w(b){b.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const N0={[ga]:va,[xa]:Ma,[_a]:Sa,[Qi]:ya,[va]:ga,[Ma]:xa,[Sa]:_a,[ya]:Qi};function F0(r,t){function e(){let U=!1;const st=new ne;let lt=null;const gt=new ne(0,0,0,0);return{setMask:function(et){lt!==et&&!U&&(r.colorMask(et,et,et,et),lt=et)},setLocked:function(et){U=et},setClear:function(et,K,vt,Bt,fe){fe===!0&&(et*=Bt,K*=Bt,vt*=Bt),st.set(et,K,vt,Bt),gt.equals(st)===!1&&(r.clearColor(et,K,vt,Bt),gt.copy(st))},reset:function(){U=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,lt=null,gt=null,et=null;return{setReversed:function(K){if(st!==K){const vt=t.get("EXT_clip_control");K?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),st=K;const Bt=et;et=null,this.setClear(Bt)}},getReversed:function(){return st},setTest:function(K){K?Z(r.DEPTH_TEST):_t(r.DEPTH_TEST)},setMask:function(K){lt!==K&&!U&&(r.depthMask(K),lt=K)},setFunc:function(K){if(st&&(K=N0[K]),gt!==K){switch(K){case ga:r.depthFunc(r.NEVER);break;case va:r.depthFunc(r.ALWAYS);break;case xa:r.depthFunc(r.LESS);break;case Qi:r.depthFunc(r.LEQUAL);break;case _a:r.depthFunc(r.EQUAL);break;case ya:r.depthFunc(r.GEQUAL);break;case Ma:r.depthFunc(r.GREATER);break;case Sa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=K}},setLocked:function(K){U=K},setClear:function(K){et!==K&&(st&&(K=1-K),r.clearDepth(K),et=K)},reset:function(){U=!1,lt=null,gt=null,et=null,st=!1}}}function i(){let U=!1,st=null,lt=null,gt=null,et=null,K=null,vt=null,Bt=null,fe=null;return{setTest:function(Qt){U||(Qt?Z(r.STENCIL_TEST):_t(r.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!U&&(r.stencilMask(Qt),st=Qt)},setFunc:function(Qt,dn,rn){(lt!==Qt||gt!==dn||et!==rn)&&(r.stencilFunc(Qt,dn,rn),lt=Qt,gt=dn,et=rn)},setOp:function(Qt,dn,rn){(K!==Qt||vt!==dn||Bt!==rn)&&(r.stencilOp(Qt,dn,rn),K=Qt,vt=dn,Bt=rn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){fe!==Qt&&(r.clearStencil(Qt),fe=Qt)},reset:function(){U=!1,st=null,lt=null,gt=null,et=null,K=null,vt=null,Bt=null,fe=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,w=null,b=null,T=new Wt(0,0,0),C=0,S=!1,M=null,P=null,L=null,B=null,H=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=J>=2);let ot=null,pt={};const Ct=r.getParameter(r.SCISSOR_BOX),Ot=r.getParameter(r.VIEWPORT),de=new ne().fromArray(Ct),pe=new ne().fromArray(Ot);function ie(U,st,lt,gt){const et=new Uint8Array(4),K=r.createTexture();r.bindTexture(U,K),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let vt=0;vt<lt;vt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,et):r.texImage2D(st+vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,et);return K}const Y={};Y[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(r.DEPTH_TEST),a.setFunc(Qi),Lt(!1),j(Ro),Z(r.CULL_FACE),ue(ai);function Z(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function _t(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Nt(U,st){return u[U]!==st?(r.bindFramebuffer(U,st),u[U]=st,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Et(U,st){let lt=d,gt=!1;if(U){lt=f.get(st),lt===void 0&&(lt=[],f.set(st,lt));const et=U.textures;if(lt.length!==et.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let K=0,vt=et.length;K<vt;K++)lt[K]=r.COLOR_ATTACHMENT0+K;lt.length=et.length,gt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,gt=!0);gt&&r.drawBuffers(lt)}function $t(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const De={[bi]:r.FUNC_ADD,[Uc]:r.FUNC_SUBTRACT,[Nc]:r.FUNC_REVERSE_SUBTRACT};De[Fc]=r.MIN,De[zc]=r.MAX;const I={[kc]:r.ZERO,[Oc]:r.ONE,[Bc]:r.SRC_COLOR,[pa]:r.SRC_ALPHA,[qc]:r.SRC_ALPHA_SATURATE,[Wc]:r.DST_COLOR,[Vc]:r.DST_ALPHA,[Hc]:r.ONE_MINUS_SRC_COLOR,[ma]:r.ONE_MINUS_SRC_ALPHA,[Xc]:r.ONE_MINUS_DST_COLOR,[Gc]:r.ONE_MINUS_DST_ALPHA,[Yc]:r.CONSTANT_COLOR,[$c]:r.ONE_MINUS_CONSTANT_COLOR,[jc]:r.CONSTANT_ALPHA,[Kc]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(U,st,lt,gt,et,K,vt,Bt,fe,Qt){if(U===ai){v===!0&&(_t(r.BLEND),v=!1);return}if(v===!1&&(Z(r.BLEND),v=!0),U!==Lc){if(U!==m||Qt!==S){if((p!==bi||_!==bi)&&(r.blendEquation(r.FUNC_ADD),p=bi,_=bi),Qt)switch(U){case Ti:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFunc(r.ONE,r.ONE);break;case Po:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Do:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ti:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Po:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,w=null,b=null,T.set(0,0,0),C=0,m=U,S=Qt}return}et=et||st,K=K||lt,vt=vt||gt,(st!==p||et!==_)&&(r.blendEquationSeparate(De[st],De[et]),p=st,_=et),(lt!==x||gt!==y||K!==w||vt!==b)&&(r.blendFuncSeparate(I[lt],I[gt],I[K],I[vt]),x=lt,y=gt,w=K,b=vt),(Bt.equals(T)===!1||fe!==C)&&(r.blendColor(Bt.r,Bt.g,Bt.b,fe),T.copy(Bt),C=fe),m=U,S=!1}function Ht(U,st){U.side===xe?_t(r.CULL_FACE):Z(r.CULL_FACE);let lt=U.side===Ke;st&&(lt=!lt),Lt(lt),U.blending===Ti&&U.transparent===!1?ue(ai):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):_t(r.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function j(U){U!==Pc?(Z(r.CULL_FACE),U!==P&&(U===Ro?r.cullFace(r.BACK):U===Dc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_t(r.CULL_FACE),P=U}function it(U){U!==L&&($&&r.lineWidth(U),L=U)}function mt(U,st,lt){U?(Z(r.POLYGON_OFFSET_FILL),(B!==st||H!==lt)&&(r.polygonOffset(st,lt),B=st,H=lt)):_t(r.POLYGON_OFFSET_FILL)}function Vt(U){U?Z(r.SCISSOR_TEST):_t(r.SCISSOR_TEST)}function Ie(U){U===void 0&&(U=r.TEXTURE0+G-1),ot!==U&&(r.activeTexture(U),ot=U)}function Ae(U,st,lt){lt===void 0&&(ot===null?lt=r.TEXTURE0+G-1:lt=ot);let gt=pt[lt];gt===void 0&&(gt={type:void 0,texture:void 0},pt[lt]=gt),(gt.type!==U||gt.texture!==st)&&(ot!==lt&&(r.activeTexture(lt),ot=lt),r.bindTexture(U,st||Y[U]),gt.type=U,gt.texture=st)}function R(){const U=pt[ot];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){de.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Dt(U){pe.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function wt(U,st){let lt=c.get(st);lt===void 0&&(lt=new WeakMap,c.set(st,lt));let gt=lt.get(U);gt===void 0&&(gt=r.getUniformBlockIndex(st,U.name),lt.set(U,gt))}function ht(U,st){const gt=c.get(st).get(U);l.get(st)!==gt&&(r.uniformBlockBinding(st,gt,U.__bindingPointIndex),l.set(st,gt))}function Gt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ot=null,pt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,w=null,b=null,T=new Wt(0,0,0),C=0,S=!1,M=null,P=null,L=null,B=null,H=null,de.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:_t,bindFramebuffer:Nt,drawBuffers:Et,useProgram:$t,setBlending:ue,setMaterial:Ht,setFlipSided:Lt,setCullFace:j,setLineWidth:it,setPolygonOffset:mt,setScissorTest:Vt,activeTexture:Ie,bindTexture:Ae,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:O,texImage2D:bt,texImage3D:rt,updateUBOMapping:wt,uniformBlockBinding:ht,texStorage2D:at,texStorage3D:St,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Mt,scissor:ft,viewport:Dt,reset:Gt}}function z0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return d?new OffscreenCanvas(R,E):ur("canvas")}function v(R,E,O){let q=1;const Q=Ae(R);if((Q.width>O||Q.height>O)&&(q=O/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(q*Q.width),Mt=Math.floor(q*Q.height);u===void 0&&(u=g(X,Mt));const at=E?g(X,Mt):u;return at.width=X,at.height=Mt,at.getContext("2d").drawImage(R,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Mt+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,E,O,q,Q=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=E;if(E===r.RED&&(O===r.FLOAT&&(X=r.R32F),O===r.HALF_FLOAT&&(X=r.R16F),O===r.UNSIGNED_BYTE&&(X=r.R8)),E===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(X=r.R8UI),O===r.UNSIGNED_SHORT&&(X=r.R16UI),O===r.UNSIGNED_INT&&(X=r.R32UI),O===r.BYTE&&(X=r.R8I),O===r.SHORT&&(X=r.R16I),O===r.INT&&(X=r.R32I)),E===r.RG&&(O===r.FLOAT&&(X=r.RG32F),O===r.HALF_FLOAT&&(X=r.RG16F),O===r.UNSIGNED_BYTE&&(X=r.RG8)),E===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(X=r.RG8UI),O===r.UNSIGNED_SHORT&&(X=r.RG16UI),O===r.UNSIGNED_INT&&(X=r.RG32UI),O===r.BYTE&&(X=r.RG8I),O===r.SHORT&&(X=r.RG16I),O===r.INT&&(X=r.RG32I)),E===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(X=r.RGB8UI),O===r.UNSIGNED_SHORT&&(X=r.RGB16UI),O===r.UNSIGNED_INT&&(X=r.RGB32UI),O===r.BYTE&&(X=r.RGB8I),O===r.SHORT&&(X=r.RGB16I),O===r.INT&&(X=r.RGB32I)),E===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),O===r.UNSIGNED_INT&&(X=r.RGBA32UI),O===r.BYTE&&(X=r.RGBA8I),O===r.SHORT&&(X=r.RGBA16I),O===r.INT&&(X=r.RGBA32I)),E===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),E===r.RGBA){const Mt=Q?cr:ce.getTransfer(q);O===r.FLOAT&&(X=r.RGBA32F),O===r.HALF_FLOAT&&(X=r.RGBA16F),O===r.UNSIGNED_BYTE&&(X=Mt===ge?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,E){let O;return R?E===null||E===ui||E===Ms?O=r.DEPTH24_STENCIL8:E===Mn?O=r.DEPTH32F_STENCIL8:E===ys&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ui||E===Ms?O=r.DEPTH_COMPONENT24:E===Mn?O=r.DEPTH_COMPONENT32F:E===ys&&(O=r.DEPTH_COMPONENT16),O}function w(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Ge?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function b(R){const E=R.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&h.delete(E)}function T(R){const E=R.target;E.removeEventListener("dispose",T),M(E)}function C(R){const E=n.get(R);if(E.__webglInit===void 0)return;const O=R.source,q=f.get(O);if(q){const Q=q[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(q).length===0&&f.delete(O)}n.remove(R)}function S(R){const E=n.get(R);r.deleteTexture(E.__webglTexture);const O=R.source,q=f.get(O);delete q[E.__cacheKey],a.memory.textures--}function M(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let Q=0;Q<E.__webglFramebuffer[q].length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[q][Q]);else r.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)r.deleteFramebuffer(E.__webglFramebuffer[q]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=R.textures;for(let q=0,Q=O.length;q<Q;q++){const X=n.get(O[q]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(R)}let P=0;function L(){P=0}function B(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function H(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function G(R,E){const O=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,R,E);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+E)}function $(R,E){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+E)}function J(R,E){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,E);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+E)}function W(R,E){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+E)}const ot={[ns]:r.REPEAT,[Ei]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},pt={[en]:r.NEAREST,[oh]:r.NEAREST_MIPMAP_NEAREST,[Rs]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[Cr]:r.LINEAR_MIPMAP_NEAREST,[yn]:r.LINEAR_MIPMAP_LINEAR},Ct={[fh]:r.NEVER,[xh]:r.ALWAYS,[dh]:r.LESS,[mo]:r.LEQUAL,[ph]:r.EQUAL,[vh]:r.GEQUAL,[mh]:r.GREATER,[gh]:r.NOTEQUAL};function Ot(R,E){if(E.type===Mn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ge||E.magFilter===Cr||E.magFilter===Rs||E.magFilter===yn||E.minFilter===Ge||E.minFilter===Cr||E.minFilter===Rs||E.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,ot[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,ot[E.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,ot[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,pt[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,pt[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==Rs&&E.minFilter!==yn||E.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(R,E){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",b));const q=E.source;let Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));const X=H(E);if(X!==R.__cacheKey){Q[X]===void 0&&(Q[X]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[X].usedTimes++;const Mt=Q[R.__cacheKey];Mt!==void 0&&(Q[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(E)),R.__cacheKey=X,R.__webglTexture=Q[X].texture}return O}function pe(R,E,O){return Math.floor(Math.floor(R/O)/E)}function ie(R,E,O,q){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,O,q,E.data);else{X.sort((rt,ft)=>rt.start-ft.start);let Mt=0;for(let rt=1;rt<X.length;rt++){const ft=X[Mt],Dt=X[rt],wt=ft.start+ft.count,ht=pe(Dt.start,E.width,4),Gt=pe(ft.start,E.width,4);Dt.start<=wt+1&&ht===Gt&&pe(Dt.start+Dt.count-1,E.width,4)===ht?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++Mt,X[Mt]=Dt)}X.length=Mt+1;const at=r.getParameter(r.UNPACK_ROW_LENGTH),St=r.getParameter(r.UNPACK_SKIP_PIXELS),bt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let rt=0,ft=X.length;rt<ft;rt++){const Dt=X[rt],wt=Math.floor(Dt.start/4),ht=Math.ceil(Dt.count/4),Gt=wt%E.width,U=Math.floor(wt/E.width),st=ht,lt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Gt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,Gt,U,st,lt,O,q,E.data)}R.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,at),r.pixelStorei(r.UNPACK_SKIP_PIXELS,St),r.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function Y(R,E,O){let q=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=r.TEXTURE_3D);const Q=de(R,E),X=E.source;e.bindTexture(q,R.__webglTexture,r.TEXTURE0+O);const Mt=n.get(X);if(X.version!==Mt.__version||Q===!0){e.activeTexture(r.TEXTURE0+O);const at=ce.getPrimaries(ce.workingColorSpace),St=E.colorSpace===Xn?null:ce.getPrimaries(E.colorSpace),bt=E.colorSpace===Xn||at===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let rt=v(E.image,!1,i.maxTextureSize);rt=Ie(E,rt);const ft=s.convert(E.format,E.colorSpace),Dt=s.convert(E.type);let wt=y(E.internalFormat,ft,Dt,E.colorSpace,E.isVideoTexture);Ot(q,E);let ht;const Gt=E.mipmaps,U=E.isVideoTexture!==!0,st=Mt.__version===void 0||Q===!0,lt=X.dataReady,gt=w(E,rt);if(E.isDepthTexture)wt=_(E.format===bs,E.type),st&&(U?e.texStorage2D(r.TEXTURE_2D,1,wt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,wt,rt.width,rt.height,0,ft,Dt,null));else if(E.isDataTexture)if(Gt.length>0){U&&st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,Gt[0].width,Gt[0].height);for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],U?lt&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(r.TEXTURE_2D,et,wt,ht.width,ht.height,0,ft,Dt,ht.data);E.generateMipmaps=!1}else U?(st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,rt.width,rt.height),lt&&ie(E,rt,ft,Dt)):e.texImage2D(r.TEXTURE_2D,0,wt,rt.width,rt.height,0,ft,Dt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,wt,Gt[0].width,Gt[0].height,rt.depth);for(let et=0,K=Gt.length;et<K;et++)if(ht=Gt[et],E.format!==tn)if(ft!==null)if(U){if(lt)if(E.layerUpdates.size>0){const vt=ll(ht.width,ht.height,E.format,E.type);for(const Bt of E.layerUpdates){const fe=ht.data.subarray(Bt*vt/ht.data.BYTES_PER_ELEMENT,(Bt+1)*vt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,Bt,ht.width,ht.height,1,ft,fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,rt.depth,ft,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,wt,ht.width,ht.height,rt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?lt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,rt.depth,ft,Dt,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,wt,ht.width,ht.height,rt.depth,0,ft,Dt,ht.data)}else{U&&st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,Gt[0].width,Gt[0].height);for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],E.format!==tn?ft!==null?U?lt&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,et,wt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?lt&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Dt,ht.data):e.texImage2D(r.TEXTURE_2D,et,wt,ht.width,ht.height,0,ft,Dt,ht.data)}else if(E.isDataArrayTexture)if(U){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,wt,rt.width,rt.height,rt.depth),lt)if(E.layerUpdates.size>0){const et=ll(rt.width,rt.height,E.format,E.type);for(const K of E.layerUpdates){const vt=rt.data.subarray(K*et/rt.data.BYTES_PER_ELEMENT,(K+1)*et/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,rt.width,rt.height,1,ft,Dt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ft,Dt,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,wt,rt.width,rt.height,rt.depth,0,ft,Dt,rt.data);else if(E.isData3DTexture)U?(st&&e.texStorage3D(r.TEXTURE_3D,gt,wt,rt.width,rt.height,rt.depth),lt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ft,Dt,rt.data)):e.texImage3D(r.TEXTURE_3D,0,wt,rt.width,rt.height,rt.depth,0,ft,Dt,rt.data);else if(E.isFramebufferTexture){if(st)if(U)e.texStorage2D(r.TEXTURE_2D,gt,wt,rt.width,rt.height);else{let et=rt.width,K=rt.height;for(let vt=0;vt<gt;vt++)e.texImage2D(r.TEXTURE_2D,vt,wt,et,K,0,ft,Dt,null),et>>=1,K>>=1}}else if(Gt.length>0){if(U&&st){const et=Ae(Gt[0]);e.texStorage2D(r.TEXTURE_2D,gt,wt,et.width,et.height)}for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],U?lt&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,ft,Dt,ht):e.texImage2D(r.TEXTURE_2D,et,wt,ft,Dt,ht);E.generateMipmaps=!1}else if(U){if(st){const et=Ae(rt);e.texStorage2D(r.TEXTURE_2D,gt,wt,et.width,et.height)}lt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Dt,rt)}else e.texImage2D(r.TEXTURE_2D,0,wt,ft,Dt,rt);m(E)&&p(q),Mt.__version=X.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Z(R,E,O){if(E.image.length!==6)return;const q=de(R,E),Q=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+O);const X=n.get(Q);if(Q.version!==X.__version||q===!0){e.activeTexture(r.TEXTURE0+O);const Mt=ce.getPrimaries(ce.workingColorSpace),at=E.colorSpace===Xn?null:ce.getPrimaries(E.colorSpace),St=E.colorSpace===Xn||Mt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const bt=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!bt&&!rt?ft[K]=v(E.image[K],!0,i.maxCubemapSize):ft[K]=rt?E.image[K].image:E.image[K],ft[K]=Ie(E,ft[K]);const Dt=ft[0],wt=s.convert(E.format,E.colorSpace),ht=s.convert(E.type),Gt=y(E.internalFormat,wt,ht,E.colorSpace),U=E.isVideoTexture!==!0,st=X.__version===void 0||q===!0,lt=Q.dataReady;let gt=w(E,Dt);Ot(r.TEXTURE_CUBE_MAP,E);let et;if(bt){U&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Gt,Dt.width,Dt.height);for(let K=0;K<6;K++){et=ft[K].mipmaps;for(let vt=0;vt<et.length;vt++){const Bt=et[vt];E.format!==tn?wt!==null?U?lt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Bt.width,Bt.height,wt,Bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Gt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Bt.width,Bt.height,wt,ht,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Gt,Bt.width,Bt.height,0,wt,ht,Bt.data)}}}else{if(et=E.mipmaps,U&&st){et.length>0&&gt++;const K=Ae(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(rt){U?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,wt,ht,ft[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,ft[K].width,ft[K].height,0,wt,ht,ft[K].data);for(let vt=0;vt<et.length;vt++){const fe=et[vt].image[K].image;U?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,fe.width,fe.height,wt,ht,fe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Gt,fe.width,fe.height,0,wt,ht,fe.data)}}else{U?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ht,ft[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,wt,ht,ft[K]);for(let vt=0;vt<et.length;vt++){const Bt=et[vt];U?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,wt,ht,Bt.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Gt,wt,ht,Bt.image[K])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),X.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function _t(R,E,O,q,Q,X){const Mt=s.convert(O.format,O.colorSpace),at=s.convert(O.type),St=y(O.internalFormat,Mt,at,O.colorSpace),bt=n.get(E),rt=n.get(O);if(rt.__renderTarget=E,!bt.__hasExternalTextures){const ft=Math.max(1,E.width>>X),Dt=Math.max(1,E.height>>X);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,St,ft,Dt,E.depth,0,Mt,at,null):e.texImage2D(Q,X,St,ft,Dt,0,Mt,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),mt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,Q,rt.__webglTexture,0,it(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,Q,rt.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(R,E,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){const q=E.depthTexture,Q=q&&q.isDepthTexture?q.type:null,X=_(E.stencilBuffer,Q),Mt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=it(E);mt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at,X,E.width,E.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,at,X,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,X,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,R)}else{const q=E.textures;for(let Q=0;Q<q.length;Q++){const X=q[Q],Mt=s.convert(X.format,X.colorSpace),at=s.convert(X.type),St=y(X.internalFormat,Mt,at,X.colorSpace),bt=it(E);O&&mt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,St,E.width,E.height):mt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt,St,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,St,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const Q=q.__webglTexture,X=it(E);if(E.depthTexture.format===Ss)mt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(E.depthTexture.format===bs)mt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function $t(R){const E=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Et(E.__webglFramebuffer[0],R):Et(E.__webglFramebuffer,R)}else if(O){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=r.createRenderbuffer(),Nt(E.__webglDepthbuffer[q],R,!1);else{const Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,X)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Nt(E.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function De(R,E,O){const q=n.get(R);E!==void 0&&_t(q.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&$t(R)}function I(R){const E=R.texture,O=n.get(R),q=n.get(E);R.addEventListener("dispose",T);const Q=R.textures,X=R.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=E.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let St=0;St<E.mipmaps.length;St++)O.__webglFramebuffer[at][St]=r.createFramebuffer()}else O.__webglFramebuffer[at]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)O.__webglFramebuffer[at]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let at=0,St=Q.length;at<St;at++){const bt=n.get(Q[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<Q.length;at++){const St=Q[at];O.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const bt=s.convert(St.format,St.colorSpace),rt=s.convert(St.type),ft=y(St.internalFormat,bt,rt,St.colorSpace,R.isXRRenderTarget===!0),Dt=it(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,ft,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,O.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Nt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)_t(O.__webglFramebuffer[at][St],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,St);else _t(O.__webglFramebuffer[at],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let at=0,St=Q.length;at<St;at++){const bt=Q[at],rt=n.get(bt);let ft=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,rt.__webglTexture),Ot(ft,bt),_t(O.__webglFramebuffer,R,bt,r.COLOR_ATTACHMENT0+at,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,q.__webglTexture),Ot(at,E),E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)_t(O.__webglFramebuffer[St],R,E,r.COLOR_ATTACHMENT0,at,St);else _t(O.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,at,0);m(E)&&p(at),e.unbindTexture()}R.depthBuffer&&$t(R)}function ue(R){const E=R.textures;for(let O=0,q=E.length;O<q;O++){const Q=E[O];if(m(Q)){const X=x(R),Mt=n.get(Q).__webglTexture;e.bindTexture(X,Mt),p(X),e.unbindTexture()}}}const Ht=[],Lt=[];function j(R){if(R.samples>0){if(mt(R)===!1){const E=R.textures,O=R.width,q=R.height;let Q=r.COLOR_BUFFER_BIT;const X=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(R),at=E.length>1;if(at)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const St=R.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);const rt=n.get(E[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,rt,0)}r.blitFramebuffer(0,0,O,q,0,0,O,q,Q,r.NEAREST),l===!0&&(Ht.length=0,Lt.length=0,Ht.push(r.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ht.push(X),Lt.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Lt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);const rt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,rt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function it(R){return Math.min(i.maxSamples,R.samples)}function mt(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(R){const E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ie(R,E){const O=R.colorSpace,q=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==is&&O!==Xn&&(ce.getTransfer(O)===ge?(q!==tn||Q!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=De,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=mt}function k0(r,t){function e(n,i=Xn){let s;const a=ce.getTransfer(i);if(n===Cn)return r.UNSIGNED_BYTE;if(n===co)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return r.BYTE;if(n===Kl)return r.SHORT;if(n===ys)return r.UNSIGNED_SHORT;if(n===lo)return r.INT;if(n===ui)return r.UNSIGNED_INT;if(n===Mn)return r.FLOAT;if(n===Kn)return r.HALF_FLOAT;if(n===Ql)return r.ALPHA;if(n===tc)return r.RGB;if(n===tn)return r.RGBA;if(n===Ss)return r.DEPTH_COMPONENT;if(n===bs)return r.DEPTH_STENCIL;if(n===ws)return r.RED;if(n===uo)return r.RED_INTEGER;if(n===vr)return r.RG;if(n===fo)return r.RG_INTEGER;if(n===po)return r.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ir)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ir)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Da||n===Ia)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pa||n===Da)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ia)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Ua||n===Na||n===Fa||n===za||n===ka||n===Oa||n===Ba||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===$a||n===ja)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Za||n===Ja||n===Qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`;class H0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new dc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new re({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends as{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new H0,p={},x=e.getContextAttributes();let y=null,_=null;const w=[],b=[],T=new jt;let C=null;const S=new _n;S.viewport=new ne;const M=new _n;M.viewport=new ne;const P=[S,M],L=new ou;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zr,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zr,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Zr,w[Y]=Z),Z.getHandSpace()};function G(Y){const Z=b.indexOf(Y.inputSource);if(Z===-1)return;const _t=w[Z];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<w.length;Y++){const Z=b[Y];Z!==null&&(b[Y]=null,w[Y].disconnect(Z))}B=null,H=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",$),i.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Nt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?bs:Ss,Nt=x.stencil?Ms:ui);const $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer($t),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new nn(f.textureWidth,f.textureHeight,{format:tn,type:Cn,depthTexture:new yo(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new nn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let Z=0;Z<Y.removed.length;Z++){const _t=Y.removed[Z],Nt=b.indexOf(_t);Nt>=0&&(b[Nt]=null,w[Nt].disconnect(_t))}for(let Z=0;Z<Y.added.length;Z++){const _t=Y.added[Z];let Nt=b.indexOf(_t);if(Nt===-1){for(let $t=0;$t<w.length;$t++)if($t>=b.length){b.push(_t),Nt=$t;break}else if(b[$t]===null){b[$t]=_t,Nt=$t;break}if(Nt===-1)break}const Et=w[Nt];Et&&Et.connect(_t)}}const W=new D,ot=new D;function pt(Y,Z,_t){W.setFromMatrixPosition(Z.matrixWorld),ot.setFromMatrixPosition(_t.matrixWorld);const Nt=W.distanceTo(ot),Et=Z.projectionMatrix.elements,$t=_t.projectionMatrix.elements,De=Et[14]/(Et[10]-1),I=Et[14]/(Et[10]+1),ue=(Et[9]+1)/Et[5],Ht=(Et[9]-1)/Et[5],Lt=(Et[8]-1)/Et[0],j=($t[8]+1)/$t[0],it=De*Lt,mt=De*j,Vt=Nt/(-Lt+j),Ie=Vt*-Lt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(Vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ae=De+Vt,R=I+Vt,E=it-Ie,O=mt+(Nt-Ie),q=ue*I/R*Ae,Q=Ht*I/R*Ae;Y.projectionMatrix.makePerspective(E,O,q,Q,Ae,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ct(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,_t=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),L.near=M.near=S.near=Z,L.far=M.far=S.far=_t,(B!==L.near||H!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,S.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;const Nt=Y.parent,Et=L.cameras;Ct(L,Nt);for(let $t=0;$t<Et.length;$t++)Ct(Et[$t],Nt);Et.length===2?pt(L,S,M):L.projectionMatrix.copy(S.projectionMatrix),Ot(Y,L,Nt)};function Ot(Y,Z,_t){_t===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=eo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let de=null;function pe(Y,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Nt=!1;_t.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let I=0;I<_t.length;I++){const ue=_t[I];let Ht=null;if(d!==null)Ht=d.getViewport(ue);else{const j=u.getViewSubImage(f,ue);Ht=j.viewport,I===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let Lt=P[I];Lt===void 0&&(Lt=new _n,Lt.layers.enable(I),Lt.viewport=new ne,P[I]=Lt),Lt.matrix.fromArray(ue.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ue.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),I===0&&(L.matrix.copy(Lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Lt)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const I=u.getDepthInformation(_t[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<_t.length;I++){const ue=_t[I].camera;if(ue){let Ht=p[ue];Ht||(Ht=new dc,p[ue]=Ht);const Lt=u.getCameraImage(ue);Ht.sourceTexture=Lt}}}}for(let _t=0;_t<w.length;_t++){const Nt=b[_t],Et=w[_t];Nt!==null&&Et!==void 0&&Et.update(Nt,Z,c||a)}de&&de(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ie=new pc;ie.setAnimationLoop(pe),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}}const _i=new sn,G0=new qt;function W0(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,_i.copy(_),_i.x*=-1,_i.y*=-1,_i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(_i)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X0(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(x,w);const b=t.render.frame;s[x.id]!==b&&(f(x),s[x.id]=b)}function h(x){const y=u();x.__bindingPointIndex=y;const _=r.createBuffer(),w=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=i[x.id],_=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,T=_.length;b<T;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=C.length;S<M;S++){const P=C[S];if(d(P,b,S,w)===!0){const L=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let G=0;G<B.length;G++){const $=B[G],J=v($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,L+H,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,y,_,w){const b=x.value,T=y+"_"+_;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(x){const y=x.uniforms;let _=0;const w=16;for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,P=S.length;M<P;M++){const L=S[M],B=Array.isArray(L.value)?L.value:[L.value];for(let H=0,G=B.length;H<G;H++){const $=B[H],J=v($),W=_%w,ot=W%J.boundary,pt=W+ot;_+=ot,pt!==0&&w-pt<J.storage&&(_+=w-pt),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=J.storage}}}const b=_%w;return b>0&&(_+=w-b),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class q0{constructor(t={}){const{canvas:e=yh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=Qe;let b=0,T=0,C=null,S=-1,M=null;const P=new ne,L=new ne;let B=null;const H=new Wt(0);let G=0,$=e.width,J=e.height,W=1,ot=null,pt=null;const Ct=new ne(0,0,$,J),Ot=new ne(0,0,$,J);let de=!1;const pe=new xr;let ie=!1,Y=!1;const Z=new qt,_t=new D,Nt=new ne,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function De(){return C===null?W:1}let I=n;function ue(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oo}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",et,!1),I===null){const F="webgl2";if(I=ue(F,A),I===null)throw ue(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ht,Lt,j,it,mt,Vt,Ie,Ae,R,E,O,q,Q,X,Mt,at,St,bt,rt,ft,Dt,wt,ht,Gt;function U(){Ht=new np(I),Ht.init(),wt=new k0(I,Ht),Lt=new jd(I,Ht,t,wt),j=new F0(I,Ht),Lt.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),it=new rp(I),mt=new b0,Vt=new z0(I,Ht,j,mt,Lt,wt,it),Ie=new Zd(_),Ae=new ep(_),R=new hu(I),ht=new Yd(I,R),E=new ip(I,R,it,ht),O=new op(I,E,R,it),rt=new ap(I,Lt,Vt),at=new Kd(mt),q=new S0(_,Ie,Ae,Ht,Lt,ht,at),Q=new W0(_,mt),X=new E0,Mt=new D0(Ht),bt=new qd(_,Ie,Ae,j,O,d,l),St=new U0(_,O,Lt),Gt=new X0(I,it,Lt,j),ft=new $d(I,Ht,it),Dt=new sp(I,Ht,it),it.programs=q.programs,_.capabilities=Lt,_.extensions=Ht,_.properties=mt,_.renderLists=X,_.shadowMap=St,_.state=j,_.info=it}U();const st=new V0(_,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize($,J,!1))},this.getSize=function(A){return A.set($,J)},this.setSize=function(A,F,z=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,J=F,e.width=Math.floor(A*W),e.height=Math.floor(F*W),z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set($*W,J*W).floor()},this.setDrawingBufferSize=function(A,F,z){$=A,J=F,W=z,e.width=Math.floor(A*z),e.height=Math.floor(F*z),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Ct)},this.setViewport=function(A,F,z,V){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,F,z,V),j.viewport(P.copy(Ct).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Ot)},this.setScissor=function(A,F,z,V){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,F,z,V),j.scissor(L.copy(Ot).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){j.setScissorTest(de=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,z=!0){let V=0;if(A){let k=!1;if(C!==null){const nt=C.texture.format;k=nt===po||nt===fo||nt===uo}if(k){const nt=C.texture.type,ut=nt===Cn||nt===ui||nt===ys||nt===Ms||nt===co||nt===ho,xt=bt.getClearColor(),ct=bt.getClearAlpha(),It=xt.r,Ft=xt.g,yt=xt.b;ut?(g[0]=It,g[1]=Ft,g[2]=yt,g[3]=ct,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=It,v[1]=Ft,v[2]=yt,v[3]=ct,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}F&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),bt.dispose(),X.dispose(),Mt.dispose(),mt.dispose(),Ie.dispose(),Ae.dispose(),O.dispose(),ht.dispose(),Gt.dispose(),q.dispose(),st.dispose(),st.removeEventListener("sessionstart",rn),st.removeEventListener("sessionend",Ci),pn.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=it.autoReset,F=St.enabled,z=St.autoUpdate,V=St.needsUpdate,k=St.type;U(),it.autoReset=A,St.enabled=F,St.autoUpdate=z,St.needsUpdate=V,St.type=k}function et(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){const F=A.target;F.removeEventListener("dispose",K),vt(F)}function vt(A){Bt(A),mt.remove(A)}function Bt(A){const F=mt.get(A).programs;F!==void 0&&(F.forEach(function(z){q.releaseProgram(z)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,z,V,k,nt){F===null&&(F=Et);const ut=k.isMesh&&k.matrixWorld.determinant()<0,xt=ls(A,F,z,V,k);j.setMaterial(V,ut);let ct=z.index,It=1;if(V.wireframe===!0){if(ct=E.getWireframeAttribute(z),ct===void 0)return;It=2}const Ft=z.drawRange,yt=z.attributes.position;let te=Ft.start*It,me=(Ft.start+Ft.count)*It;nt!==null&&(te=Math.max(te,nt.start*It),me=Math.min(me,(nt.start+nt.count)*It)),ct!==null?(te=Math.max(te,0),me=Math.min(me,ct.count)):yt!=null&&(te=Math.max(te,0),me=Math.min(me,yt.count));const Pe=me-te;if(Pe<0||Pe===1/0)return;ht.setup(k,V,xt,z,ct);let be,ye=ft;if(ct!==null&&(be=R.get(ct),ye=Dt,ye.setIndex(be)),k.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*De()),ye.setMode(I.LINES)):ye.setMode(I.TRIANGLES);else if(k.isLine){let Ut=V.linewidth;Ut===void 0&&(Ut=1),j.setLineWidth(Ut*De()),k.isLineSegments?ye.setMode(I.LINES):k.isLineLoop?ye.setMode(I.LINE_LOOP):ye.setMode(I.LINE_STRIP)}else k.isPoints?ye.setMode(I.POINTS):k.isSprite&&ye.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ye.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ut=k._multiDrawStarts,Ce=k._multiDrawCounts,oe=k._multiDrawCount,on=ct?R.get(ct).bytesPerElement:1,Pi=mt.get(V).currentProgram.getUniforms();for(let ln=0;ln<oe;ln++)Pi.setValue(I,"_gl_DrawID",ln),ye.render(Ut[ln]/on,Ce[ln])}else if(k.isInstancedMesh)ye.renderInstances(te,Pe,k.count);else if(z.isInstancedBufferGeometry){const Ut=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ce=Math.min(z.instanceCount,Ut);ye.renderInstances(te,Pe,Ce)}else ye.render(te,Pe)};function fe(A,F,z){A.transparent===!0&&A.side===xe&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,_e(A,F,z),A.side=ci,A.needsUpdate=!0,_e(A,F,z),A.side=xe):_e(A,F,z)}this.compile=function(A,F,z=null){z===null&&(z=A),p=Mt.get(z),p.init(F),y.push(p),z.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==z&&A.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const nt=k.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const xt=nt[ut];fe(xt,z,k),V.add(xt)}else fe(nt,z,k),V.add(nt)}),p=y.pop(),V},this.compileAsync=function(A,F,z=null){const V=this.compile(A,F,z);return new Promise(k=>{function nt(){if(V.forEach(function(ut){mt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){k(A);return}setTimeout(nt,10)}Ht.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Qt=null;function dn(A){Qt&&Qt(A)}function rn(){pn.stop()}function Ci(){pn.start()}const pn=new pc;pn.setAnimationLoop(dn),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(A){Qt=A,st.setAnimationLoop(A),A===null?pn.stop():pn.start()},st.addEventListener("sessionstart",rn),st.addEventListener("sessionend",Ci),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,C),p=Mt.get(A,y.length),p.init(F),y.push(p),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),pe.setFromProjectionMatrix(Z,Un,F.reversedDepth),Y=this.localClippingEnabled,ie=at.init(this.clippingPlanes,Y),m=X.get(A,x.length),m.init(),x.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&N(nt,F,-1/0,_.sortObjects)}N(A,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,pt),$t=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,$t&&bt.addToRenderList(m,A),this.info.render.frame++,ie===!0&&at.beginShadows();const z=p.state.shadowsArray;St.render(z,A,F),ie===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const nt=F.cameras;if(k.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){const ct=nt[ut];At(V,k,A,ct)}$t&&bt.render(A);for(let ut=0,xt=nt.length;ut<xt;ut++){const ct=nt[ut];tt(m,A,ct,ct.viewport)}}else k.length>0&&At(V,k,A,F),$t&&bt.render(A),tt(m,A,F);C!==null&&T===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,F),ht.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ie===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function N(A,F,z,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||pe.intersectsSprite(A)){V&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Z);const ut=O.update(A),xt=A.material;xt.visible&&m.push(A,ut,xt,z,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||pe.intersectsObject(A))){const ut=O.update(A),xt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(Z)),Array.isArray(xt)){const ct=ut.groups;for(let It=0,Ft=ct.length;It<Ft;It++){const yt=ct[It],te=xt[yt.materialIndex];te&&te.visible&&m.push(A,ut,te,z,Nt.z,yt)}}else xt.visible&&m.push(A,ut,xt,z,Nt.z,null)}}const nt=A.children;for(let ut=0,xt=nt.length;ut<xt;ut++)N(nt[ut],F,z,V)}function tt(A,F,z,V){const k=A.opaque,nt=A.transmissive,ut=A.transparent;p.setupLightsView(z),ie===!0&&at.setGlobalState(_.clippingPlanes,z),V&&j.viewport(P.copy(V)),k.length>0&&Zt(k,F,z),nt.length>0&&Zt(nt,F,z),ut.length>0&&Zt(ut,F,z),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function At(A,F,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new nn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Kn:Cn,minFilter:yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const nt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||P;nt.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);const xt=_.getRenderTarget(),ct=_.getActiveCubeFace(),It=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(H),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),$t&&bt.render(z);const Ft=_.toneMapping;_.toneMapping=oi;const yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),ie===!0&&at.setGlobalState(_.clippingPlanes,V),Zt(A,z,V),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let me=0,Pe=F.length;me<Pe;me++){const be=F[me],ye=be.object,Ut=be.geometry,Ce=be.material,oe=be.group;if(Ce.side===xe&&ye.layers.test(V.layers)){const on=Ce.side;Ce.side=Ke,Ce.needsUpdate=!0,Xe(ye,z,V,Ut,Ce,oe),Ce.side=on,Ce.needsUpdate=!0,te=!0}}te===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}_.setRenderTarget(xt,ct,It),_.setClearColor(H,G),yt!==void 0&&(V.viewport=yt),_.toneMapping=Ft}function Zt(A,F,z){const V=F.isScene===!0?F.overrideMaterial:null;for(let k=0,nt=A.length;k<nt;k++){const ut=A[k],xt=ut.object,ct=ut.geometry,It=ut.group;let Ft=ut.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),xt.layers.test(z.layers)&&Xe(xt,F,z,ct,Ft,It)}}function Xe(A,F,z,V,k,nt){A.onBeforeRender(_,F,z,V,k,nt),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(_,F,z,V,A,nt),k.transparent===!0&&k.side===xe&&k.forceSinglePass===!1?(k.side=Ke,k.needsUpdate=!0,_.renderBufferDirect(z,F,V,k,A,nt),k.side=ci,k.needsUpdate=!0,_.renderBufferDirect(z,F,V,k,A,nt),k.side=xe):_.renderBufferDirect(z,F,V,k,A,nt),A.onAfterRender(_,F,z,V,k,nt)}function _e(A,F,z){F.isScene!==!0&&(F=Et);const V=mt.get(A),k=p.state.lights,nt=p.state.shadowsArray,ut=k.state.version,xt=q.getParameters(A,k.state,nt,F,z),ct=q.getProgramCacheKey(xt);let It=V.programs;V.environment=A.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(A.isMeshStandardMaterial?Ae:Ie).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",K),It=new Map,V.programs=It);let Ft=It.get(ct);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===ut)return Ri(A,xt),Ft}else xt.uniforms=q.getUniforms(A),A.onBeforeCompile(xt,_),Ft=q.acquireProgram(xt,ct),It.set(ct,Ft),V.uniforms=xt.uniforms;const yt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(yt.clippingPlanes=at.uniform),Ri(A,xt),V.needsLights=wr(A),V.lightsStateVersion=ut,V.needsLights&&(yt.ambientLightColor.value=k.state.ambient,yt.lightProbe.value=k.state.probe,yt.directionalLights.value=k.state.directional,yt.directionalLightShadows.value=k.state.directionalShadow,yt.spotLights.value=k.state.spot,yt.spotLightShadows.value=k.state.spotShadow,yt.rectAreaLights.value=k.state.rectArea,yt.ltc_1.value=k.state.rectAreaLTC1,yt.ltc_2.value=k.state.rectAreaLTC2,yt.pointLights.value=k.state.point,yt.pointLightShadows.value=k.state.pointShadow,yt.hemisphereLights.value=k.state.hemi,yt.directionalShadowMap.value=k.state.directionalShadowMap,yt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,yt.spotShadowMap.value=k.state.spotShadowMap,yt.spotLightMatrix.value=k.state.spotLightMatrix,yt.spotLightMap.value=k.state.spotLightMap,yt.pointShadowMap.value=k.state.pointShadowMap,yt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function an(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=or.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ri(A,F){const z=mt.get(A);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function ls(A,F,z,V,k){F.isScene!==!0&&(F=Et),Vt.resetTextureUnits();const nt=F.fog,ut=V.isMeshStandardMaterial?F.environment:null,xt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:is,ct=(V.isMeshStandardMaterial?Ae:Ie).get(V.envMap||ut),It=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),yt=!!z.morphAttributes.position,te=!!z.morphAttributes.normal,me=!!z.morphAttributes.color;let Pe=oi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const be=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=be!==void 0?be.length:0,Ut=mt.get(V),Ce=p.state.lights;if(ie===!0&&(Y===!0||A!==M)){const qe=A===M&&V.id===S;at.setState(V,A,qe)}let oe=!1;V.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ce.state.version||Ut.outputColorSpace!==xt||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==ct||V.fog===!0&&Ut.fog!==nt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==It||Ut.vertexTangents!==Ft||Ut.morphTargets!==yt||Ut.morphNormals!==te||Ut.morphColors!==me||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==ye)&&(oe=!0):(oe=!0,Ut.__version=V.version);let on=Ut.currentProgram;oe===!0&&(on=_e(V,F,k));let Pi=!1,ln=!1,cs=!1;const Re=on.getUniforms(),gn=Ut.uniforms;if(j.useProgram(on.program)&&(Pi=!0,ln=!0,cs=!0),V.id!==S&&(S=V.id,ln=!0),Pi||M!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Re.setValue(I,"projectionMatrix",A.projectionMatrix),Re.setValue(I,"viewMatrix",A.matrixWorldInverse);const Ze=Re.map.cameraPosition;Ze!==void 0&&Ze.setValue(I,_t.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Re.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ln=!0,cs=!0)}if(k.isSkinnedMesh){Re.setOptional(I,k,"bindMatrix"),Re.setOptional(I,k,"bindMatrixInverse");const qe=k.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Re.setValue(I,"boneTexture",qe.boneTexture,Vt))}k.isBatchedMesh&&(Re.setOptional(I,k,"batchingTexture"),Re.setValue(I,"batchingTexture",k._matricesTexture,Vt),Re.setOptional(I,k,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",k._indirectTexture,Vt),Re.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",k._colorsTexture,Vt));const vn=z.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&rt.update(k,z,on),(ln||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,Re.setValue(I,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(gn.envMap.value=ct,gn.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),ln&&(Re.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Cs(gn,cs),nt&&V.fog===!0&&Q.refreshFogUniforms(gn,nt),Q.refreshMaterialUniforms(gn,V,W,J,p.state.transmissionRenderTarget[A.id]),or.upload(I,an(Ut),gn,Vt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(or.upload(I,an(Ut),gn,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Re.setValue(I,"center",k.center),Re.setValue(I,"modelViewMatrix",k.modelViewMatrix),Re.setValue(I,"normalMatrix",k.normalMatrix),Re.setValue(I,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const qe=V.uniformsGroups;for(let Ze=0,Ar=qe.length;Ze<Ar;Ze++){const di=qe[Ze];Gt.update(di,on),Gt.bind(di,on)}}return on}function Cs(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function wr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,z){const V=mt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),mt.get(A.texture).__webglTexture=F,mt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const z=mt.get(A);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const Er=I.createFramebuffer();this.setRenderTarget=function(A,F=0,z=0){C=A,b=F,T=z;let V=!0,k=null,nt=!1,ut=!1;if(A){const ct=mt.get(A);if(ct.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(ct.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(ct.__hasExternalTextures)Vt.rebindTextures(A,mt.get(A.texture).__webglTexture,mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const yt=A.depthTexture;if(ct.__boundDepthTexture!==yt){if(yt!==null&&mt.has(yt)&&(A.width!==yt.image.width||A.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}const It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);const Ft=mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?k=Ft[F][z]:k=Ft[F],nt=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?k=mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[z]:k=Ft,P.copy(A.viewport),L.copy(A.scissor),B=A.scissorTest}else P.copy(Ct).multiplyScalar(W).floor(),L.copy(Ot).multiplyScalar(W).floor(),B=de;if(z!==0&&(k=Er),j.bindFramebuffer(I.FRAMEBUFFER,k)&&V&&j.drawBuffers(A,k),j.viewport(P),j.scissor(L),j.setScissorTest(B),nt){const ct=mt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct.__webglTexture,z)}else if(ut){const ct=F;for(let It=0;It<A.textures.length;It++){const Ft=mt.get(A.textures[It]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+It,Ft.__webglTexture,z,ct)}}else if(A!==null&&z!==0){const ct=mt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(A,F,z,V,k,nt,ut,xt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(ct=ct[ut]),ct){j.bindFramebuffer(I.FRAMEBUFFER,ct);try{const It=A.textures[xt],Ft=It.format,yt=It.type;if(!Lt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&z>=0&&z<=A.height-k&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(F,z,V,k,wt.convert(Ft),wt.convert(yt),nt))}finally{const It=C!==null?mt.get(C).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,F,z,V,k,nt,ut,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ut!==void 0&&(ct=ct[ut]),ct)if(F>=0&&F<=A.width-V&&z>=0&&z<=A.height-k){j.bindFramebuffer(I.FRAMEBUFFER,ct);const It=A.textures[xt],Ft=It.format,yt=It.type;if(!Lt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,nt.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(F,z,V,k,wt.convert(Ft),wt.convert(yt),0);const me=C!==null?mt.get(C).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,me);const Pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mh(I,Pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,nt),I.deleteBuffer(te),I.deleteSync(Pe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,z=0){const V=Math.pow(2,-z),k=Math.floor(A.image.width*V),nt=Math.floor(A.image.height*V),ut=F!==null?F.x:0,xt=F!==null?F.y:0;Vt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,ut,xt,k,nt),j.unbindTexture()};const Tr=I.createFramebuffer(),mn=I.createFramebuffer();this.copyTextureToTexture=function(A,F,z=null,V=null,k=0,nt=null){nt===null&&(k!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=k,k=0):nt=0);let ut,xt,ct,It,Ft,yt,te,me,Pe;const be=A.isCompressedTexture?A.mipmaps[nt]:A.image;if(z!==null)ut=z.max.x-z.min.x,xt=z.max.y-z.min.y,ct=z.isBox3?z.max.z-z.min.z:1,It=z.min.x,Ft=z.min.y,yt=z.isBox3?z.min.z:0;else{const vn=Math.pow(2,-k);ut=Math.floor(be.width*vn),xt=Math.floor(be.height*vn),A.isDataArrayTexture?ct=be.depth:A.isData3DTexture?ct=Math.floor(be.depth*vn):ct=1,It=0,Ft=0,yt=0}V!==null?(te=V.x,me=V.y,Pe=V.z):(te=0,me=0,Pe=0);const ye=wt.convert(F.format),Ut=wt.convert(F.type);let Ce;F.isData3DTexture?(Vt.setTexture3D(F,0),Ce=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),Ce=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),Ce=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const oe=I.getParameter(I.UNPACK_ROW_LENGTH),on=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=I.getParameter(I.UNPACK_SKIP_PIXELS),ln=I.getParameter(I.UNPACK_SKIP_ROWS),cs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,yt);const Re=A.isDataArrayTexture||A.isData3DTexture,gn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const vn=mt.get(A),qe=mt.get(F),Ze=mt.get(vn.__renderTarget),Ar=mt.get(qe.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,Ze.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let di=0;di<ct;di++)Re&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(A).__webglTexture,k,yt+di),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,nt,Pe+di)),I.blitFramebuffer(It,Ft,ut,xt,te,me,ut,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||mt.has(A)){const vn=mt.get(A),qe=mt.get(F);j.bindFramebuffer(I.READ_FRAMEBUFFER,Tr),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,mn);for(let Ze=0;Ze<ct;Ze++)Re?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vn.__webglTexture,k,yt+Ze):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vn.__webglTexture,k),gn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.__webglTexture,nt,Pe+Ze):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,nt),k!==0?I.blitFramebuffer(It,Ft,ut,xt,te,me,ut,xt,I.COLOR_BUFFER_BIT,I.NEAREST):gn?I.copyTexSubImage3D(Ce,nt,te,me,Pe+Ze,It,Ft,ut,xt):I.copyTexSubImage2D(Ce,nt,te,me,It,Ft,ut,xt);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ce,nt,te,me,Pe,ut,xt,ct,ye,Ut,be.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ce,nt,te,me,Pe,ut,xt,ct,ye,be.data):I.texSubImage3D(Ce,nt,te,me,Pe,ut,xt,ct,ye,Ut,be):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,nt,te,me,ut,xt,ye,Ut,be.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,nt,te,me,be.width,be.height,ye,be.data):I.texSubImage2D(I.TEXTURE_2D,nt,te,me,ut,xt,ye,Ut,be);I.pixelStorei(I.UNPACK_ROW_LENGTH,oe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,ln),I.pixelStorei(I.UNPACK_SKIP_IMAGES,cs),nt===0&&F.generateMipmaps&&I.generateMipmap(Ce),j.unbindTexture()},this.initRenderTarget=function(A){mt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,j.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Y0{c;out;noise;wind;water;vol=.7;bt=3;mt=6;pad;start(){if(this.c){this.c.resume();return}const t=window.AudioContext;if(!t)return;const e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.vol;const n=e.createDynamicsCompressor();this.out.connect(n).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);const i=this.noise.getChannelData(0);let s=0;for(let o=0;o<i.length;o++)s=s*.96+(Math.random()*2-1)*.28,i[o]=s;const a=(o,l,c)=>{const h=e.createBufferSource();h.buffer=this.noise,h.loop=!0;const u=e.createBiquadFilter();u.type=o,u.frequency.value=l,u.Q.value=c;const f=e.createGain();return f.gain.value=0,h.connect(u).connect(f).connect(this.out),h.start(),{g:f,f:u}};this.wind=a("bandpass",420,.6),this.water=a("lowpass",1500,.3).g,this.pad=e.createGain(),this.pad.gain.value=.05,this.pad.connect(this.out)}volume(t){this.vol=t,this.c&&this.out.gain.setTargetAtTime(t,this.c.currentTime,.1)}suspend(t){this.c&&(t?this.c.suspend():this.c.resume())}burst(t,e,n,i,s="bandpass",a=e){const o=this.c;if(!o)return;const l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime;l.buffer=this.noise,c.type=s,c.frequency.setValueAtTime(e,u),c.frequency.exponentialRampToValueAtTime(Math.max(30,a),u+t),c.Q.value=n,h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(i,u+.008),h.gain.exponentialRampToValueAtTime(.001,u+t),l.connect(c).connect(h).connect(this.out),l.start(u,Math.random()*2,t+.05)}tone(t,e,n,i=0,s="sine",a=t,o,l=.01){const c=this.c;if(!c)return;const h=c.createOscillator(),u=c.createGain(),f=c.currentTime+i;h.type=s,h.frequency.setValueAtTime(t,f),a!==t&&h.frequency.exponentialRampToValueAtTime(a,f+e),u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(n,f+l),u.gain.exponentialRampToValueAtTime(8e-4,f+e),h.connect(u).connect(o??this.out),h.start(f),h.stop(f+e+.05)}step(t,e){const n={grass:[900,.7,.1],rock:[1700,1.1,.07],water:[700,.5,.12],wood:[330,2.2,.07],snow:[2400,.6,.13]}[t];this.burst(n[2],n[0]*(.85+Math.random()*.3),n[1],.16*e),this.burst(.06,110,1,.22*e,"lowpass")}sfx(t,e=1){switch(t){case"jump":this.burst(.16,700,.8,.12,"bandpass",1500);break;case"dodge":this.burst(.3,500,.7,.3,"bandpass",1700);break;case"land":this.burst(.18,180,.8,Math.min(.9,.15+e*.04),"lowpass",70);break;case"glide":this.burst(.5,300,.6,.5,"bandpass",900);break;case"glideEnd":this.burst(.25,800,.6,.25,"bandpass",300);break;case"splash":this.burst(.7,1800,.4,.5*e,"lowpass",350);break;case"hurt":this.tone(170,.25,.25,0,"triangle",80),this.burst(.15,300,1,.4,"lowpass");break;case"pick":this.tone(880,.18,.09),this.tone(1318,.3,.08,.07);break;case"chest":[523,659,784,1046].forEach((n,i)=>this.tone(n,.7,.09,.25+i*.09,"triangle")),this.burst(.5,260,3,.25,"bandpass",420);break;case"crystal":[659,988,1319,1976].forEach((n,i)=>this.tone(n,1.6,.06,i*.1));break;case"place":[392,587,784].forEach((n,i)=>this.tone(n,2.2,.06,i*.16,"triangle",n,void 0,.05));break;case"swingStart":this.burst(.16,900,.9,.2+e*.05,"bandpass",2600);break;case"hit":this.burst(.1,1500,.8,.5,"bandpass",500),this.tone(190,.1,.2,0,"triangle",90);break;case"hitHeavy":this.burst(.2,900,.7,.8,"bandpass",220),this.tone(150,.2,.32,0,"triangle",55);break;case"parry":[2100,3170,4250].forEach((n,i)=>this.tone(n,.5-i*.1,.09,0,"triangle")),this.burst(.08,3800,1,.4);break;case"block":this.tone(620,.14,.12,0,"triangle",380),this.burst(.1,1300,1,.4);break;case"evade":this.tone(1200,.5,.06,0,"sine",420),this.burst(.5,2400,.6,.25,"bandpass",500);break;case"charge":this.tone(140,.4,.1,0,"triangle",260);break;case"alert":this.tone(330,.12,.09,0,"triangle"),this.tone(495,.22,.09,.1,"triangle");break;case"shot":this.burst(.35,600,.8,.4,"bandpass",1900);break;case"boom":this.burst(.5,240,.6,.75*e,"lowpass",45),this.tone(75,.45,.35*Math.min(e,1.2),0,"sine",32);break;case"roar":this.burst(1.5,260,1.4,.8,"bandpass",110),this.tone(82,1.4,.2,0,"sawtooth",46);break;case"stun":[880,740,622].forEach((n,i)=>this.tone(n,.2,.06,i*.07,"triangle"));break;case"crumble":this.burst(.7,520,.6,.6,"lowpass",90),this.burst(.35,1600,.8,.25,"bandpass",500);break;case"gale":this.burst(1.1,400,.5,.9,"bandpass",2800),[392,587,880].forEach((n,i)=>this.tone(n,1,.07,i*.05,"triangle"));break;case"ready":this.tone(784,.25,.07),this.tone(1175,.4,.07,.09);break;case"levelup":[523,659,784,1046,1319].forEach((n,i)=>this.tone(n,.9,.08,i*.08,"triangle"));break;case"forge":[0,.22,.44].forEach(n=>{this.tone(1760,.3,.09,n,"triangle",1500),this.tone(2790,.2,.05,n)});break;case"lamp":[196,294,392,587,784,1175].forEach((n,i)=>this.tone(n,3,.07,i*.14,"triangle",n,void 0,.05)),this.burst(1.6,300,.5,.5,"bandpass",2200);break;case"ring":this.tone(988,.16,.07),this.tone(1480,.35,.07,.06);break;case"fail":this.tone(330,.3,.09,0,"triangle",247),this.tone(220,.5,.09,.2,"triangle",165);break;case"ui":this.tone(620,.07,.05);break;case"climb":this.burst(.1,1400,1,.12);break;case"tired":this.burst(.5,700,1.4,.25,"bandpass",400);break;case"heal":[523,784].forEach((n,i)=>this.tone(n,.5,.07,i*.1));break}}drum(t,e){if(!this.c)return;const i=t%16,s=e>1?[0,3,6,8,11,14]:[0,6,8,14],a=i%2===0;s.includes(i)&&(this.tone(92,.28,.24,0,"sine",44,this.out),this.burst(.1,300,.8,.14,"lowpass",90)),(i===4||i===12)&&(this.tone(180,.16,.12,0,"triangle",110),this.burst(.09,1100,.8,.12)),a&&this.burst(.03,5200,1.2,.05);const o=Math.floor(t/16)%4,l=(e>1?[73.4,73.4,87.3,65.4]:[98,98,87.3,110])[o];i%4===0&&this.tone(l,.42,.11,0,"triangle",l,void 0,.02),e>1&&i%2===1&&this.tone(l*[2,3,2.4,3][(i>>1)%4],.16,.035,0,"sawtooth")}ambient(t,e,n,i,s,a,o){const l=this.c;if(!l)return;const c=l.currentTime;if(this.wind.g.gain.setTargetAtTime(o?.02:(.1+Math.min(.6,e*e*.0036)+Math.min(.22,n*.0012))*(a?.2:1)*(.8+.3*Math.sin(c*.4)),c,.3),this.wind.f.frequency.setTargetAtTime(o?160:320+e*32,c,.3),this.water.gain.setTargetAtTime(o?.5:i*.75,c,.4),(this.bt-=t)<0&&!a&&!o)if(this.bt=s>.5?.5+Math.random()*1.6:1.5+Math.random()*6,s>.5)for(let h=0;h<3;h++)this.tone(4100+Math.random()*90,.035,.009,h*.055);else{const h=2300+Math.random()*1900,u=1+Math.floor(Math.random()*5);for(let f=0;f<u;f++)this.tone(h*(1+Math.random()*.2),.09,.014,f*(.09+Math.random()*.06),"sine",h*(.75+Math.random()*.6))}if((this.mt-=t)<0){this.mt=7.5;const h=s>.5?[220,261.6,329.6,392,493.9]:[196,246.9,293.7,370,440,587.3],u=h[Math.floor(Math.random()*3)];if(Math.random()<.72)for(const[f,d]of[[u/2,.5],[u,.42],[u*1.5,.3]])this.tone(f,9,d,0,"sine",f,this.pad,3);if(Math.random()<.6){let f=1;for(let d=0;d<4;d++)this.tone(h[Math.floor(Math.random()*h.length)]*2,3.5,.32,f,"triangle",void 0,this.pad,.04),f+=[.6,.9,1.2][Math.floor(Math.random()*3)]}}}}const Tt=(r,t=0,e=1)=>r<t?t:r>e?e:r,zt=(r,t,e)=>r+(t-r)*e,Ee=(r,t,e)=>{const n=Tt((e-r)/(t-r));return n*n*(3-2*n)},Kt=(r,t,e,n)=>zt(r,t,1-Math.exp(-e*n)),Se=r=>(r=(r+Math.PI)%(Math.PI*2),(r<0?r+Math.PI*2:r)-Math.PI),Jt=(r,t,e=0)=>{let n=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296},pr=r=>()=>{r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function $0(r,t,e,n=0){const i=Math.floor(r),s=Math.floor(t),a=Math.floor(e);let o=r-i,l=t-s,c=e-a;o=o*o*(3-2*o),l=l*l*(3-2*l),c=c*c*(3-2*c);const h=(u,f,d)=>Jt(i+u,s+f,a+d+n*57);return zt(zt(zt(h(0,0,0),h(1,0,0),o),zt(h(0,1,0),h(1,1,0),o),l),zt(zt(h(0,0,1),h(1,0,1),o),zt(h(0,1,1),h(1,1,1),o),l),c)}const Ll=(r,t,e,n=4,i=0)=>{let s=0,a=.5,o=0;for(let l=0;l<n;l++)s+=a*$0(r,t,e,i+l),o+=a,a*=.5,r*=2.03,t*=2.03,e*=2.03;return s/o};class j0{constructor(t,e){this.cam=t,this.w=e}cam;w;yaw=0;pitch=.16;dist=4.6;cur=4.6;t=new D;o=new D;d=new D;idle=9;shake=0;auto=!0;lock=null;far=0;init=!1;fov=58;drag(t,e){this.yaw=Se(this.yaw-t),this.pitch=Tt(this.pitch+e,-1.15,1.35),this.idle=0}zoom(t){this.dist=Tt(this.dist*t,2.2,9.5)}snap(){this.init=!1}update(t,e){this.idle+=e;const n=t.state,i=Math.hypot(t.vel.x,t.vel.z),s=n==="swim"||n==="dive",a=s?1.3:n==="climb"?1.25:1.5;this.o.set(t.pos.x,t.pos.y+a,t.pos.z),this.init||(this.t.copy(this.o),this.init=!0);const o=n==="glide"||n==="air"?16:13;this.t.x=Kt(this.t.x,this.o.x,o,e),this.t.y=Kt(this.t.y,this.o.y,9,e),this.t.z=Kt(this.t.z,this.o.z,o,e),this.t.distanceTo(this.o)>6&&this.t.copy(this.o);const l=this.lock;if(this.far=Kt(this.far,l?1.1+Tt((this.t.distanceTo(l)-5)*.12,0,1.4):0,3,e),l)this.idle>.45&&(this.yaw=Se(this.yaw+Se(Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+.16-this.yaw)*(1-Math.exp(-4.5*e))),this.pitch=Kt(this.pitch,.24,2.5,e));else if(this.auto&&this.idle>1.6&&i>1.5&&n!=="climb"){const v=Se(t.yaw+Math.PI-this.yaw),m=Math.abs(v);m<2.5&&(this.yaw=Se(this.yaw+v*Math.min(1,e*.75)*Math.sin(Math.min(m,1.57)))),this.pitch=Kt(this.pitch,n==="glide"?.3:.16,.5,e)}const c=this.dist+this.far+(n==="glide"?2.2:0)+(i>6.5&&n==="ground"?.5:0),h=Math.cos(this.pitch);this.d.set(Math.sin(this.yaw)*h,Math.sin(this.pitch),Math.cos(this.yaw)*h);const u=this.w.ray(this.t,this.d,c,.24),f=Math.max(.7,Math.min(c,u));this.cur=f<this.cur?Kt(this.cur,f,26,e):Kt(this.cur,f,3.2,e);const d=this.cam.position.copy(this.t).addScaledVector(this.d,this.cur),g=this.w.d.water(d.x,d.z);n!=="dive"&&g>-1e8&&d.y<g+.28&&!(this.w.cave.inside(d)&&d.y<this.w.d.height(d.x,d.z))?d.y=g+.28:n==="dive"&&g>-1e8&&Math.abs(d.y-g)<.25&&(d.y=g-.25),this.shake=Math.max(0,this.shake-e*2.4),this.shake>0&&(d.x+=(Math.random()-.5)*this.shake*.12,d.y+=(Math.random()-.5)*this.shake*.12),this.cam.lookAt(this.t.x,this.t.y+.1+Math.max(0,1.2-this.cur)*.2,this.t.z),this.fov=Kt(this.fov,n==="glide"?68:i>6.5?65:58,3,e),this.cam.fov=this.cam.aspect<1?Math.min(82,this.fov*1.25):this.fov,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.cam.matrixWorldInverse.copy(this.cam.matrixWorld).invert()}}const oa={tier:"auto",fps:30,sens:1,invert:!1,autoCam:!0,autoDash:!0,mirror:!1,btn:1,vol:.7,lay:2,layout:{}},_c="aether.",yc=r=>{try{const t=localStorage.getItem(_c+r);return t?JSON.parse(t):null}catch{return null}},Mc=(r,t)=>{try{return localStorage.setItem(_c+r,JSON.stringify(t)),!0}catch{return!1}},K0=()=>{const r=yc("settings")??{},t={...oa,...r};return r.lay!==oa.lay&&(t.lay=oa.lay,t.layout={}),t},gs=r=>Mc("settings",r),Sc=r=>r&&r.v===1&&Array.isArray(r.pos)&&r.pos.length===3&&r.pos.every(Number.isFinite)&&Array.isArray(r.done)&&Array.isArray(r.places)&&typeof r.fog=="string"?r:null,mr=r=>Sc(yc("save."+r)),so=(r,t)=>Mc("save."+r,t),Ul=()=>{const r=mr("auto"),t=mr("manual");return r?t?r.at>=t.at?r:t:r:t},Z0=r=>{let t="";for(const e of new TextEncoder().encode(JSON.stringify(r)))t+=String.fromCharCode(e);return"AETHER1."+btoa(t)};function J0(r){const t=r.replace(/\s+/g,"");if(!t.startsWith("AETHER1."))return null;try{return Sc(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(8)),e=>e.charCodeAt(0)))))}catch{return null}}class Q0{bits=new Uint8Array(512);dirty=!0;static N=64;reveal(t,e,n){const s=(t+2048)/64,a=(e+2048)/64,o=n/64;for(let l=Math.floor(a-o);l<=a+o;l++)for(let c=Math.floor(s-o);c<=s+o;c++)c>=0&&l>=0&&c<64&&l<64&&Math.hypot(c+.5-s,l+.5-a)<=o&&!this.has(c,l)&&(this.bits[l*64+c>>3]|=1<<(c&7),this.dirty=!0)}has(t,e){return t>=0&&e>=0&&t<64&&e<64&&(this.bits[e*64+t>>3]>>(t&7))%2===1}get rate(){let t=0;for(const e of this.bits)for(let n=e;n;n&=n-1)t++;return t/4096}encode(){let t="";for(const e of this.bits)t+=String.fromCharCode(e);return btoa(t)}decode(t){try{const e=atob(t);if(e.length===512)for(let n=0;n<512;n++)this.bits[n]=e.charCodeAt(n)}catch{}this.dirty=!0}}const Rt={uTime:{value:0},uSun:{value:new D(.4,.6,.5)},uSunCol:{value:new Wt(4,3.8,3.4)},uAmbUp:{value:new Wt(.5,.7,1)},uCSun:{value:new Wt(4,4,4)},uAmbHor:{value:new Wt(.6,.7,.8)},uAmbDn:{value:new Wt(.2,.2,.15)},uSky:{value:null},uCloud:{value:null},uCloudB:{value:null},uCloudMix:{value:0},uNoise3:{value:null},uHeight:{value:null},uHeightLo:{value:null},uNormalT:{value:null},uMasks:{value:null},uTShadow:{value:null},uShadow:{value:null},uShadowM:{value:new qt},uShadowOn:{value:1},uAlb:{value:null},uNrm:{value:null},uLeaf:{value:null},uPlayer:{value:new ne},uWind:{value:new D(.8,.6,1)},uCover:{value:.42},uNight:{value:0},uFog:{value:1},uUnder:{value:0},uCaveA:{value:Array.from({length:8},()=>new ne(0,-999,0,0))},uCaveB:{value:Array.from({length:8},()=>new ne(0,-999,0,0))},uMouth:{value:[new ne(0,-999,0,0),new ne(0,-999,0,0)]},uPL:{value:Array.from({length:4},()=>new ne(0,-999,0,1))},uPLC:{value:Array.from({length:4},()=>new Wt(0,0,0))},uCam:{value:new D},uQ:{value:2}},Te=(r={})=>({...Rt,...r}),we=`
precision highp float; precision highp int; precision highp sampler3D; precision highp sampler2DArray; precision highp sampler2DShadow;
#define PI 3.14159265
uniform float uTime,uCloudMix,uShadowOn,uCover,uNight,uFog,uUnder,uQ; uniform vec3 uSun,uSunCol,uCSun,uAmbUp,uAmbHor,uAmbDn,uWind,uCam;
uniform sampler2D uSky,uHeight,uHeightLo,uNormalT,uMasks,uTShadow; uniform sampler3D uNoise3; uniform sampler2DShadow uShadow; uniform mat4 uShadowM;
uniform vec4 uPlayer,uPL[4],uCaveA[8],uCaveB[8],uMouth[2]; uniform vec3 uPLC[4];
float sat(float x){return clamp(x,0.,1.);} vec3 sat(vec3 x){return clamp(x,0.,1.);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 mapUV(vec2 xz){return (xz+2048.)/4096.;}
float H(vec2 xz){vec2 u=clamp((xz+2048.)*.5,0.,2046.99);ivec2 i=ivec2(u);vec2 f=u-vec2(i);
 return mix(mix(texelFetch(uHeight,i,0).r,texelFetch(uHeight,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uHeight,i+ivec2(0,1),0).r,texelFetch(uHeight,i+ivec2(1,1),0).r,f.x),f.y);}
vec3 terrN(vec2 xz){vec2 n=texture(uNormalT,(xz+2049.)/4096.).rg*2.-1.;return normalize(vec3(n.x,sqrt(max(1.-dot(n,n),.02)),n.y));}
vec4 masks(vec2 xz){return texture(uMasks,(xz+2050.)/4096.);}
vec2 skyUV(vec3 d){float e=asin(clamp(d.y,-1.,1.))/(PI*.5);return vec2(atan(d.z,d.x)/(2.*PI)+.5,.5+.5*sign(e)*sqrt(abs(e)));}
vec3 skyCol(vec3 d){return texture(uSky,skyUV(d)).rgb;}
/* 草の色むら：地面と草の両方が使うので遠近でつながる */
vec3 grassTint(vec2 p){float a=vn(p*.011),b=vn(p*.047+9.),c=vn(p*.21+3.);vec3 g=mix(vec3(.115,.165,.032),vec3(.175,.205,.055),sat(a*1.5-.35+b*.35));g=mix(g,vec3(.075,.135,.034),sat(b*1.6-.75));return g*(.82+.36*c);}
float cloudShadow(vec3 p){vec2 q=p.xz+uSun.xz/max(uSun.y,.12)*(1300.-p.y);q=q*1.1e-4+uWind.xy*uTime*1.1e-6*8.;float n=texture(uNoise3,vec3(q.x,.35,q.y)).r;return 1.-.72*smoothstep(1.-uCover-.02,1.-uCover+.16,n);}
float caveOcc(vec3 p){float d=1e3;for(int i=0;i<8;i++){if(uCaveA[i].w<=0.)break;vec3 a=uCaveA[i].xyz,b=uCaveB[i].xyz,e=b-a;float t=sat(dot(p-a,e)/dot(e,e));d=min(d,distance(p,a+t*e)-mix(uCaveA[i].w,uCaveB[i].w,t));}
 if(d>2.5)return 1.;float o=smoothstep(.0,2.5,d);if(p.y>H(p.xz)-1.2)return 1.;float m=min(distance(p,uMouth[0].xyz),distance(p,uMouth[1].xyz));return max(o,exp(-max(m-3.,0.)/6.5));}
float shadowAt(vec3 wp,vec3 N,float cave){float s=cloudShadow(wp);s*=texture(uTShadow,mapUV(wp.xz)).r;
 if(uShadowOn>.5){vec4 q=uShadowM*vec4(wp+N*.07,1.);vec3 c=q.xyz*.5+.5;vec2 e=abs(q.xy);float f=smoothstep(1.,.85,max(e.x,e.y));if(f>0.&&c.z<1.){float r=0.;float t=1.1/float(textureSize(uShadow,0).x);float a=h21(gl_FragCoord.xy)*6.28;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  if(uQ>1.5){for(int i=0;i<5;i++){float g=float(i)*2.4;r+=texture(uShadow,vec3(c.xy+R*vec2(cos(g),sin(g))*t*sqrt(float(i)+.4),c.z-.0006));}r*=.2;}else r=texture(uShadow,vec3(c.xy,c.z-.0008));s*=mix(1.,r,f);}}
 return s*smoothstep(.75,1.,cave);}
vec3 ambient(vec3 N){vec3 a=N.y>0.?mix(uAmbHor,uAmbUp,N.y):mix(uAmbHor,uAmbDn,-N.y);return a;}
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(PI*d*d);}
vec3 lit(vec3 alb,vec3 N,vec3 V,float ro,float me,float ao,vec3 wp,float trans){
 float cave=caveOcc(wp);float s=shadowAt(wp,N,cave);float nl=dot(N,uSun),d=sat(nl);vec3 Hv=normalize(V+uSun);float nv=max(dot(N,V),.05);
 vec3 F0=mix(vec3(.04),alb,me);vec3 F=F0+(1.-F0)*pow(1.-sat(dot(Hv,V)),5.);float k=ro*ro*.5+.02;float sp=ggx(sat(dot(N,Hv)),max(ro,.08))*.25/mix(d*nv+.02,1.,k);
 vec3 dif=alb*(1.-me);vec3 c=(dif*d+min(sp,20.)*F*d*PI*.32)*uSunCol*s;
 if(trans>0.)c+=dif*uSunCol*s*trans*(.35*sat(-nl*.8+.2)+.9*pow(sat(dot(-V,uSun)),6.))*vec3(1.05,1.15,.55);
 float up=ao*(.12+.88*cave);c+=dif*ambient(N)*up;vec3 R=reflect(-V,N);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);vec3 env=mix(skyCol(vec3(R.x,max(R.y,.02),R.z)),ambient(R),sat(ro*1.4));c+=env*Fe*up*mix(1.,.45,ro);
 c+=dif*vec3(.05,.07,.10)*(1.-cave)*(.5+.5*N.y)*ao;
 for(int i=0;i<4;i++){vec3 L=uPL[i].xyz-wp;float l2=dot(L,L);float r=uPL[i].w;if(l2<r*r){float at=sat(1.-l2/(r*r));L/=sqrt(l2);c+=(dif*sat(dot(N,L)*.8+.2)+F*ggx(sat(dot(N,normalize(L+V))),max(ro,.2))*.15)*uPLC[i]*at*at/(1.+l2*.12);}}
 return c;}
vec3 fog(vec3 c,vec3 wp){vec3 v=wp-uCam;float d=length(v);v/=d;float h0=uCam.y,h1=wp.y;float k=110.;float dn=(abs(h1-h0)<1.?exp(-h0/k):(exp(-h0/k)-exp(-h1/k))*k/(h1-h0));
 vec3 b=vec3(.055,.085,.14)*1e-3*(.55+.45*dn)+vec3(.10)*1e-3*dn*uFog;vec3 t=exp(-b*d);vec3 f=skyCol(normalize(vec3(v.x,max(v.y,.0)+.035,v.z)));
 f+=uSunCol*.05*pow(sat(dot(v,uSun)),24.)*smoothstep(0.,.08,uSun.y)*texture(uTShadow,mapUV(wp.xz)).r;c=c*t+f*(1.-t)*mix(1.,.15,uUnder);
 if(uUnder>.5){float w=1.-exp(-d*.11);c=mix(c*vec3(.45,.85,.95),vec3(.012,.085,.11)*(uAmbUp.g+uSunCol.g*.25)*1.4,w);}return c;}
`,Zn=we.split("float shadowAt")[0],la=64,tr=7,En=32;class tm{constructor(t){this.d=t;const e=t.n,n=t.h,i=new Yi(n,e,e,ws,Mn);i.minFilter=i.magFilter=en,i.needsUpdate=!0,Rt.uHeight.value=i;const s=512,a=new Uint16Array(s*s);for(let m=0;m<s;m++)for(let p=0;p<s;p++){let x=0;for(let y=0;y<4;y++)for(let _=0;_<4;_++)x+=n[(m*4+y)*e+p*4+_];a[m*s+p]=kh.toHalfFloat(x/16)}const o=new Yi(a,s,s,ws,Kn);o.minFilter=o.magFilter=Ge,o.needsUpdate=!0,Rt.uHeightLo.value=o;const l=new Uint8Array(e*e*2);for(let m=0;m<e;m++)for(let p=0;p<e;p++){const x=m*e+p,y=(n[p<e-1?x+1:x]-n[p?x-1:x])/4,_=(n[m<e-1?x+e:x]-n[m?x-e:x])/4,w=1/Math.sqrt(y*y+_*_+1);l[x*2]=(-y*w*.5+.5)*255+.5,l[x*2+1]=(-_*w*.5+.5)*255+.5}const c=new Yi(l,e,e,vr,Cn);c.generateMipmaps=!0,c.minFilter=yn,c.magFilter=Ge,c.anisotropy=4,c.unpackAlignment=1,c.needsUpdate=!0,Rt.uNormalT.value=c;const h=new Yi(t.masks,t.w.maskCells,t.w.maskCells,tn);h.generateMipmaps=!0,h.minFilter=yn,h.magFilter=Ge,h.needsUpdate=!0,Rt.uMasks.value=h;let u=4096/la;const f=new Float32Array(u*u*2);for(let m=0;m<u;m++)for(let p=0;p<u;p++){let x=1e9,y=-1e9;for(let _=0;_<=En;_++)for(let w=0;w<=En;w++){const b=n[Math.min(m*En+_,e-1)*e+Math.min(p*En+w,e-1)];b<x&&(x=b),b>y&&(y=b)}f[(m*u+p)*2]=x,f[(m*u+p)*2+1]=y}this.mm.push(f);for(let m=1;m<tr;m++){const p=this.mm[m-1],x=u;u>>=1;const y=new Float32Array(u*u*2);for(let _=0;_<u;_++)for(let w=0;w<u;w++){let b=1e9,T=-1e9;for(let C=0;C<4;C++){const S=((_*2+(C>>1))*x+w*2+(C&1))*2;b=Math.min(b,p[S]),T=Math.max(T,p[S+1])}y[(_*u+w)*2]=b,y[(_*u+w)*2+1]=T}this.mm.push(y)}const d=this.geo=new rs,g=[],v=[];for(let m=0;m<=En;m++)for(let p=0;p<=En;p++)g.push(p,0,m);for(let m=0;m<En;m++)for(let p=0;p<En;p++){const x=m*(En+1)+p,y=x+1,_=x+En+1;p+m&1?v.push(x,_,y,y,_,_+1):v.push(x,_,_+1,x,_+1,y)}d.setAttribute("position",new Pt(g,3)),d.setIndex(v),this.inst=new Yn(new Float32Array(1024*4),4),this.inst.setUsage(fn),d.setAttribute("aNode",this.inst),this.mesh=new ae(d,new re({uniforms:Te({uRange:{value:1}}),vertexShader:Zn+`in vec4 aNode;uniform float uRange;out vec3 vW;
      void main(){float st=aNode.z/${En}.;vec2 g=position.xz;vec2 p=aNode.xy+g*st;float d=distance(vec3(p.x,H(p),p.y),uCam);float r=aNode.w;float k=sat((d-r*.72)/(r*.23));vec2 f=fract(g*.5)*2.;p-=f*st*k*vec2(1);float y=H(p);vW=vec3(p.x,y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:we+em})),this.mesh.frustumCulled=!1}d;mesh;lodScale=1;count=0;geo;inst;mm=[];fr=new xr;pm=new qt;box=new Rn;ranges=[];update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.count=0;for(let e=0;e<tr;e++)this.ranges[e]=la*2.6*this.lodScale*2**e;this.ranges[tr-1]=1e5,this.visit(tr-1,0,0,t.position,!0),this.geo.instanceCount=this.count,this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.count*4),this.inst.needsUpdate=!0}set(t,e,n){const i=la*2**t,s=4096/i,a=(n*s+e)*2;return this.box.min.set(e*i-2048,this.mm[t][a],n*i-2048),this.box.max.set((e+1)*i-2048,this.mm[t][a+1],(n+1)*i-2048),i}visit(t,e,n,i,s){const a=this.set(t,e,n);if(s&&!this.fr.intersectsBox(this.box))return;if(t>0&&this.box.distanceToPoint(i)<this.ranges[t-1]){for(let c=0;c<4;c++)this.visit(t-1,e*2+(c&1),n*2+(c>>1),i,!0);return}if(this.box.max.y<-8||this.count>=1024)return;const o=this.inst.array,l=this.count++*4;o[l]=e*a-2048,o[l+1]=n*a-2048,o[l+2]=a,o[l+3]=this.ranges[t]}}const fi=`
uniform sampler2DArray uAlb,uNrm;
vec3 unpackN(vec4 t){vec2 n=t.rg*2.-1.;return vec3(n,sqrt(max(1.-dot(n,n),.05)));}
void triplanar(float L,vec3 p,vec3 N,float s,out vec3 alb,out vec3 nn,out float hh){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;alb=vec3(0);nn=vec3(0);hh=0.;
 if(w.x>.08){vec2 u=p.zy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.x;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(0,m.y,m.x)*w.x;hh+=t.b*w.x;}
 if(w.z>.08){vec2 u=p.xy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.z;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,m.y,0)*w.z;hh+=t.b*w.z;}
 if(w.y>.08){vec2 u=p.xz*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.y;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,0,m.y)*w.y;hh+=t.b*w.y;}}
`,em=fi+`
in vec3 vW;
void layer(float L,vec2 p,float s,out vec3 a,out vec4 n){a=texture(uAlb,vec3(p*s,L)).rgb;n=texture(uNrm,vec3(p*s,L));}
void main(){
 for(int i=0;i<2;i++){vec3 q=vW-uMouth[i].xyz;q.y*=.95;if(dot(q,q)<uMouth[i].w*uMouth[i].w)discard;}
 for(int i=0;i<8;i++){if(uCaveA[i].w<=0.)break;vec3 a=uCaveA[i].xyz,e=uCaveB[i].xyz-a;float t=sat(dot(vW-a,e)/dot(e,e));if(distance(vW,a+t*e)<mix(uCaveA[i].w,uCaveB[i].w,t)-.35)discard;}
 vec3 Vv=uCam-vW;float dist=length(Vv);vec3 V=Vv/dist;vec3 N0=terrN(vW.xz);vec4 m=masks(vW.xz);vec2 p=vW.xz;
 float nz=vn(p*.09),nz2=vn(p*.021+5.);float near=1.-smoothstep(60.,220.,dist);
 float slope=1.-N0.y;float rk=smoothstep(.19,.34,slope+(nz-.5)*.10+(nz2-.5)*.08);float alt=vW.y+(nz2-.5)*90.+(nz-.5)*16.;
 rk=max(rk,smoothstep(230.,360.,alt)*.85);
 float snow=smoothstep(395.,470.,alt+N0.z*-40.)*smoothstep(.52,.30,slope);snow=max(snow,smoothstep(640.,760.,alt)*smoothstep(.62,.45,slope));
 bool lake=distance(p,vec2(150,-110))<560.;float wl=lake&&vW.y<60.?52.:0.;float sand=smoothstep(wl+1.3,wl+.25,vW.y+(nz-.5)*.9)*(1.-rk);sand=max(sand,m.a*smoothstep(.35,.9,m.a));
 float road=smoothstep(.3,.75,m.g+(nz-.5)*.35);float forest=smoothstep(.25,.6,m.r+(nz-.5)*.3);
 vec3 alb=vec3(0),nn=vec3(0);float ro=.92,hgt=.5;vec3 gt=grassTint(p);
 // 地面
 vec3 a;vec4 n;float gw=1.-rk;
 if(gw>.01){vec3 g=gt;vec3 gn=vec3(0,0,1);if(dist<260.){layer(0.,p,.42,a,n);float lum=dot(a,vec3(.33))/.085;float ng=1.-smoothstep(18.,85.,dist);g=gt*mix(1.,lum*.62+.12,ng);gn=mix(vec3(0,0,1),unpackN(n),ng);hgt=n.b;}
  if(forest>.01){layer(5.,p,.36,a,n);vec3 f=mix(vec3(.085,.075,.034),a*.8,near);f=mix(f,gt*.55,smoothstep(.45,.7,nz));g=mix(g,f,forest);gn=mix(gn,unpackN(n),forest);}
  if(road>.01){layer(2.,p,.46,a,n);float k=smoothstep(0.,.35,road*1.4-.4+(n.b-.5)*.5);g=mix(g,mix(a,vec3(dot(a,vec3(.33))),.35)*1.05,k);gn=mix(gn,unpackN(n),k);}
  if(sand>.01){layer(3.,p,.22,a,n);vec3 s=a*mix(vec3(.62,.60,.58),vec3(1),step(wl,1.));s*=mix(.42,1.,smoothstep(wl+.05,wl+.8,vW.y));g=mix(g,s,sand);gn=mix(gn,unpackN(n),sand);ro=mix(ro,.45,sand*smoothstep(wl+.7,wl+.1,vW.y));}
  alb=g*gw;nn=vec3(gn.x,0,gn.y)*gw*near;}
 if(rk>.01){vec3 ra,rn;float rh;triplanar(1.,vW,N0,.16,ra,rn,rh);if(uQ>1.5){vec3 r2,n2;float h2;triplanar(1.,vW+7.,N0,.031,r2,n2,h2);ra=mix(ra,ra*r2*4.2,.75);rn=rn*near+n2*1.1;}
  float st=vn(vec2(vW.y*.11+vn(p*.01)*3.,3.));ra*=mix(vec3(.82,.80,.80),vec3(1.12,1.02,.90),st);ra=mix(ra,gt*.8,smoothstep(.35,.1,slope+nz*.12)*.75*(1.-smoothstep(300.,420.,alt)));ra*=mix(1.,.6,m.a);alb+=ra*rk;nn+=rn*rk*1.1;ro=mix(ro,.82,rk);}
 if(snow>.01){vec3 s=vec3(.80,.85,.92);if(near>.01){layer(4.,p,.12,a,n);s=a*.95;nn=mix(nn,vec3(n.r-.5,0,n.g-.5)*.9*near,snow);}else nn*=1.-snow*.8;alb=mix(alb,s,snow);ro=mix(ro,.6,snow);}
 vec3 N=normalize(N0+nn*.75);float ao=m.b*mix(1.,.55+.6*hgt,near*gw);
 vec3 c=lit(alb,N,V,ro,0.,ao,vW,0.);
 gl_FragColor=vec4(fog(c,vW),1.);
}`,nm=globalThis.AETHER_DATA,br=r=>nm?.[r]??"./data/"+r;async function ro(r){const t=await fetch(br(r));if(!t.ok)throw new Error(`${r}: ${t.status}`);return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}const im=0;class Ao{constructor(t){this.w=t,this.n=t.cells}w;n;cell=2;half=2048;h;masks;riverGrid=new Map;static async load(t){const e=await(await fetch(br("world.json"))).json(),n=new Ao(e),[i,s]=await Promise.all([ro("height.bin"),ro("masks.bin")]);t(.4);const a=n.n,o=a*a,l=new Int32Array(o),c=n.h=new Float32Array(o);for(let f=0,d=0;f<a;f++)for(let g=0;g<a;g++,d++){const v=i[d]<<8|i[d+o];let m=v>>1^-(v&1);f&&g?m+=l[d-a]+l[d-1]-l[d-a-1]:g?m+=l[d-1]:f&&(m+=l[d-a]),l[d]=m,c[d]=m*e.step+e.min}const h=e.maskCells,u=h*h;n.masks=new Uint8Array(u*4);for(let f=0;f<4;f++)for(let d=0;d<h;d++){let g=0;for(let v=0;v<h;v++)g=g+s[f*u+d*h+v]&255,n.masks[(d*h+v)*4+f]=g}return e.rivers.forEach((f,d)=>f.p.forEach((g,v)=>{const m=(Math.floor(g[0]/32)+64)*128+Math.floor(g[1]/32)+64,p=n.riverGrid.get(m)??[];p.push(d*4096+v),n.riverGrid.set(m,p)})),n}height(t,e){const n=this.n,i=Tt((t+this.half)/2,0,n-1.001),s=Tt((e+this.half)/2,0,n-1.001),a=i|0,o=s|0,l=i-a,c=s-o,h=o*n+a,u=this.h;return zt(zt(u[h],u[h+1],l),zt(u[h+n],u[h+n+1],l),c)}normal(t,e,n=[0,1,0],i=1.2){const s=(this.height(t+i,e)-this.height(t-i,e))/(2*i),a=(this.height(t,e+i)-this.height(t,e-i))/(2*i),o=1/Math.hypot(s,a,1);return n[0]=-s*o,n[1]=o,n[2]=-a*o,n}mask(t,e,n){const i=this.w.maskCells,s=Tt(Math.round((t+2048)/4),0,i-1),a=Tt(Math.round((e+2048)/4),0,i-1);return this.masks[(a*i+s)*4+n]/252}water(t,e,n){let i=im;n&&(n[0]=n[1]=0);for(const u of this.w.lakes)((t-u.x)/u.rx)**2+((e-u.z)/u.rz)**2<1.75&&(i=Math.max(i,u.level));const s=Math.floor(t/32)+64,a=Math.floor(e/32)+64;let o=1e9,l=0,c,h=0;for(let u=-1;u<2;u++)for(let f=-1;f<2;f++)for(const d of this.riverGrid.get((s+u)*128+a+f)??[]){const g=this.w.rivers[d>>12],v=g.p[d&4095],m=(v[0]-t)**2+(v[1]-e)**2;m<o&&m<(v[3]+4)**2&&(o=m,l=v[2],c=g,h=d&4095)}if(c&&l>i&&(i=l,n&&h<c.p.length-1)){const u=c.p[h],f=c.p[h+1],d=Math.hypot(f[0]-u[0],f[1]-u[1])||1;n[0]=(f[0]-u[0])/d*1.6,n[1]=(f[1]-u[1])/d*1.6}return i>this.height(t,e)?i:-1/0}}var _s=(r=>(r[r.hy=0]="hy",r[r.hz=1]="hz",r[r.hrx=2]="hrx",r[r.hry=3]="hry",r[r.hrz=4]="hrz",r[r.srx=5]="srx",r[r.sry=6]="sry",r[r.srz=7]="srz",r[r.nrx=8]="nrx",r[r.nry=9]="nry",r[r.uLx=10]="uLx",r[r.uLy=11]="uLy",r[r.uLz=12]="uLz",r[r.fLx=13]="fLx",r[r.fLy=14]="fLy",r[r.fLz=15]="fLz",r[r.uRx=16]="uRx",r[r.uRy=17]="uRy",r[r.uRz=18]="uRz",r[r.fRx=19]="fRx",r[r.fRy=20]="fRy",r[r.fRz=21]="fRz",r[r.aLx=22]="aLx",r[r.aLy=23]="aLy",r[r.aLz=24]="aLz",r[r.pL=25]="pL",r[r.aRx=26]="aRx",r[r.aRy=27]="aRy",r[r.aRz=28]="aRz",r[r.pR=29]="pR",r[r.N=30]="N",r))(_s||{});const sm=we+fi+`in vec3 vW,vN,vB,vBN;in vec3 vC;in vec4 vM;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uCam-vW);float k=floor(vM.b*255./40.+.5);vec3 a=vC*vC;float ro=vM.r;vec3 n=vec3(0);
 if(k>.5&&k<2.5){vec3 t;float h;triplanar(k<1.5?7.:1.,vB,normalize(vBN),k<1.5?5.:3.,t,n,h);a*=k<1.5?mix(.72,1.2,t.g):mix(.6,1.35,t.g*1.7);n*=k<1.5?.55:.28;}
 else if(k>3.5){float s=vn(vec2(atan(vB.x,-vB.z)*34.,vB.y*9.))*.7+vn(vec2(atan(vB.x,-vB.z)*90.,vB.y*14.))*.3;a*=.55+.9*s;}
 vec3 c=lit(a,normalize(N+n),V,ro,vM.g,vM.a,vW,k>2.5&&k<3.5?.12:0.);
 if(k>.5&&k<1.5)c+=a*ambient(N)*pow(1.-sat(dot(N,V)),3.)*.8;
 if(k>2.5&&k<3.5)c+=vec3(.06,.012,.005)*uSunCol*sat(dot(N,uSun)*.5+.5)*(1.-sat(dot(N,uSun)))*shadowAt(vW,N,1.);
 gl_FragColor=vec4(fog(c,vW),1.);}`,Nl=r=>`${r?"#include <skinning_pars_vertex>":""}
in vec4 aM;in vec3 aCol;out vec3 vW,vN,vB,vBN,vC;out vec4 vM;void main(){vec3 transformed=position;vec3 objectNormal=normal;vB=position;vBN=normal;vC=aCol;vM=aM;
${r?`#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>`:""}
vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,ca=()=>new D,vs=()=>new un,Me=7,Je=10;class Co{root=new Oe;casters=[];pose=new Float32Array(30);cur=new Float32Array(30);bones={};J={};cp=new Float32Array(Me*Je*3);co=new Float32Array(Me*Je*3);capeGeo;capeMesh;glider;init=!1;pivot=new Oe;roll=0;static async load(){const t=await(await fetch(br("hero.json"))).json();return new Co(t,await ro("hero.bin"))}constructor(t,e){const n=t.verts,i=new he,s=new DataView(e.buffer,e.byteOffset);let a=0;const o=new Float32Array(n*3);for(let M=0;M<n*3;M++)o[M]=s.getInt16(a+M*2,!0)/16e3;a+=n*6;const l=new Float32Array(n*3);for(let M=0;M<n*3;M++)l[M]=s.getInt8(a+M)/127;a+=n*3;const c=e.slice(a,a+n);a+=n;const h=e.slice(a,a+n*4);a+=n*4;const u=e.slice(a,a+n*4);a+=n*4;const f=e.slice(a,a+n*3);a+=n*3;const d=e.slice(a,a+n*3);a+=n*3;const g=new Uint16Array(t.index);for(let M=0;M<t.index;M++)g[M]=s.getUint16(a+M*2,!0);const v=new Uint8Array(n*4);for(let M=0;M<n;M++)v[M*4]=d[M*3],v[M*4+1]=d[M*3+1],v[M*4+2]=d[M*3+2],v[M*4+3]=c[M];i.setAttribute("position",new se(o,3)),i.setAttribute("normal",new se(l,3)),i.setAttribute("aCol",new se(f,3,!0)),i.setAttribute("aM",new se(v,4,!0)),i.setAttribute("skinIndex",new se(h,4)),i.setAttribute("skinWeight",new se(u,4,!0)),i.setIndex(new se(g,1));const m=t.joints.map(M=>{const P=new uc;return P.name=M.name,this.bones[M.name]=P,this.J[M.name]=new D(...M.p),P});t.joints.forEach((M,P)=>{const L=new D(...M.p);M.parent>=0?(m[P].position.copy(L).sub(new D(...t.joints[M.parent].p)),m[M.parent].add(m[P])):m[P].position.copy(L)});const p=M=>new re({side:xe,uniforms:Te(),vertexShader:Nl(M),fragmentShader:sm}),x=M=>new re({side:xe,vertexShader:Nl(M),fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),y=new Zh(i,p(!0));y.frustumCulled=!1,y.add(m[0]),y.bind(new _o(m)),y.userData.depth=x(!0),this.pivot.add(y),this.root.add(this.pivot),this.casters.push(y);const _=this.capeGeo=new he,w=[],b=new Float32Array(Me*Je*3),T=new Float32Array(Me*Je*4),C=new Float32Array(Me*Je*3);for(let M=0;M<Je;M++)for(let P=0;P<Me;P++){const L=M*Me+P,B=M===Je-1;b.set(B?[.46,.3,.17]:[.33,.13,.1],L*3),T.set([.88,0,40/255,.95],L*4),C.set([P*.1,M*.1,0],L*3),P<Me-1&&M<Je-1&&w.push(L,L+Me,L+1,L+1,L+Me,L+Me+1)}_.setAttribute("position",new se(this.cp,3).setUsage(fn)),_.setAttribute("normal",new se(new Float32Array(Me*Je*3),3).setUsage(fn)),_.setAttribute("aCol",new se(b,3)),_.setAttribute("aM",new se(T,4)),_.setAttribute("aBind",new se(C,3)),_.setIndex(w);const S=p(!1);S.vertexShader=S.vertexShader.replace("in vec4 aM;","in vec4 aM;in vec3 aBind;").replace("vB=position;vBN=normal;","vB=aBind;vBN=vec3(0,0,1);"),this.capeMesh=new ae(_,S),this.capeMesh.frustumCulled=!1,this.capeMesh.userData.depth=x(!1),this.casters.push(this.capeMesh),this.makeSword(p(!1),x(!1)),this.glider=this.makeGlider(p(!1),x(!1)),this.root.add(this.glider),this.glider.visible=!1,this.idle(this.pose,0),this.cur.set(this.pose)}get cape(){return this.capeMesh}makeGlider(t,e){const n=new Oe,i=[],s=[],a=[],o=[],l=[],c=24,h=8;for(let v=0;v<=h;v++)for(let m=0;m<=c;m++){const p=m/c*2-1,x=v/h,y=1.95,_=1.25*(1-.55*Math.abs(p)**1.8),w=Math.abs(Math.sin(p*Math.PI*3)),b=p*y,T=.42-.55*p*p+.09*w*Math.sin(x*Math.PI)-.16*(x-.35)**2,C=.5-.5*Math.abs(p)**2-x*_;i.push(b,T,C),s.push(p*.5,.86,0);const S=x<.1||x>.9||w<.18;if(a.push(...S?[.74,.6,.38]:Math.abs(p)<.34?[.8,.74,.62]:[.2,.42,.46]),o.push(.85,0,40/255,1),m<c&&v<h){const M=v*(c+1)+m;l.push(M,M+c+1,M+1,M+1,M+c+1,M+c+2)}}const u=(v,m,p)=>{const x=new li(p,p,v.distanceTo(m),6),y=new qt().compose(v.clone().add(m).multiplyScalar(.5),vs().setFromUnitVectors(new D(0,1,0),m.clone().sub(v).normalize()),new D(1,1,1));x.applyMatrix4(y);const _=i.length/3,w=x.getAttribute("position"),b=x.getAttribute("normal");for(let T=0;T<w.count;T++)i.push(w.getX(T),w.getY(T),w.getZ(T)),s.push(b.getX(T),b.getY(T),b.getZ(T)),a.push(.42,.3,.2),o.push(.6,0,80/255,1);for(let T=0;T<x.index.count;T++)l.push(_+x.index.getX(T))},f=(v,m,p)=>new D(v,m,p);u(f(-.42,0,0),f(.42,0,0),.022);for(const v of[-1,1])u(f(.4*v,0,0),f(.62*v,.36,.28),.014),u(f(.4*v,0,0),f(1.25*v,.17,-.1),.012),u(f(.3*v,0,0),f(.3*v,.38,-.6),.012),u(f(0,.42,.5),f(1.2*v,.21,.3),.016),u(f(1.2*v,.21,.3),f(1.94*v,-.12,0),.013);const d=new he;d.setAttribute("position",new Pt(i,3)),d.setAttribute("normal",new Pt(s,3)),d.setAttribute("aCol",new Pt(a,3)),d.setAttribute("aM",new Pt(o,4)),d.setIndex(l);const g=new ae(d,t);return g.frustumCulled=!1,g.userData.depth=e,this.casters.push(g),n.add(g),n.position.set(0,2.03,.12),n}idle(t,e){const n=Math.sin(e*1.7),i=Math.sin(e*.43);t.fill(0),t[0]=-.022+n*.004,t[4]=i*.02,t[5]=.03+n*.012,t[9]=Math.sin(e*.31)*.22,t[8]=-.02,this.arms(t,.24,-.95,.04+n*.01,.12,-.93,.3),t.set([.115,.095,.03,0,-.125,.095,-.06,0],22)}arms(t,e,n,i,s,a,o){t.set([e,n,i,s,a,o,-e,n,i,-s,a,o],10)}gait(t,e,n,i,s,a,o){const l=Tt((n-1.6)/3.4),c=zt(zt(.62,.4,l),.31,s),h=n*i*c/2,u=zt(.1,.3,l)+s*.09,f=Math.sin(e*4*Math.PI+zt(.2,1.9,l)),d=Math.cos(e*2*Math.PI);t.fill(0),t[0]=-.035-l*.045-s*.03+f*zt(.016,.042,l),t[3]=d*-.13*(.6+l*.6),t[2]=.03+l*.1+s*.12,t[4]=-Math.sin(e*2*Math.PI)*.035-a*.1*l,t[5]=.03+l*.09+s*.16+o*.25,t[6]=d*.2*(.6+l*.8),t[7]=-a*.08*l,t[8]=-(t[5]+t[2])*.75,t[9]=-(t[6]+t[3])*.8+a*.18;const g=(p,x,y)=>{p=(p%1+1)%1;let _,w=0,b=0;if(p<c){const T=p/c;_=h*(1-2*T),b=T<.18?-.3*(1-T/.18)*(1-l*.6):T>.62?(T-.62)/.38*(.62+l*.25):0,w=b>0?b*.075:0}else{const T=(p-c)/(1-c),C=T*T*(3-2*T);_=-h+2*h*zt(T,C,.6)+Math.sin(T*Math.PI)*.05*l,w=Math.sin(Math.PI*Math.min(1,T*1.08)**.75)*u*(1-T*.35)+.05*(1-T),b=zt(.62+l*.7,-.3,Math.min(1,T*1.25))}t[x]=y*(1-l*.25),t[x+1]=.095+Math.max(w,0),t[x+2]=_-.02-l*.05,t[x+3]=b};g(e,22,.1),g(e+.5,26,-.1);const v=zt(.36,.72,l)+s*.25,m=(p,x,y)=>{const _=-y*v-l*.12,w=zt(.32,1.45,l)+(y<0?.25*l:0),b=_+w;t.set([x*(.24+.05*l),-Math.cos(_)*.95,Math.sin(_)*.95,x*(.1-.22*l),-Math.cos(b)*.95,Math.sin(b)*.95],p)};m(10,1,d),m(16,-1,-d)}air(t,e,n){const i=Tt(e/7,-1,1),s=Tt(-e/16);t.fill(0),t[2]=.08-i*.05,t[5]=.12,t[8]=.12*s;const a=Math.sin(n*13)*.12*s;this.arms(t,.55+s*.35,-.65+s*.6+a,.1,.45,-.5+s*.9-a,.55),t.set([.11,zt(.3,.16,s)+(i>0?.18*i:0),.16,.5,-.11,zt(.14,.24,s),-.22,.8],22)}glide(t,e,n){t.fill(0);const i=Math.sin(e*1.9)*.05;t[2]=.28+i*.4,t[4]=-n*.2,t[5]=-.12,t[8]=-.12,this.arms(t,.42,.9,.1,.08,.99,.1),t.set([.09,.14+i,-.3,.75,-.1,.11-i,-.18,.7],22)}climb(t,e,n){t.fill(0);const i=Math.sin(e*6.283),s=Math.cos(e*6.283),a=.35*n+.08;t[1]=-.02,t[0]=-.1,t[4]=i*.07*n,t[5]=.06,t[6]=i*.1*n,t[8]=-.42;const o=(l,c,h)=>t.set([c*.55,.45+h*a*1.2,.5,c*-.1,.86+h*a*.4,.42],l);o(10,1,i),o(16,-1,-i),t.set([.19,.34-i*a*.55,.3-Math.max(0,s)*.07*n,.35,-.19,.34+i*a*.55,.3-Math.max(0,-s)*.07*n,.35],22)}swim(t,e,n,i){t.fill(0);const s=Math.sin(e*6.283),a=Math.cos(e*6.283);if(n<.15&&!i){t[5]=.1,t[0]=s*.03,this.arms(t,.8,-.3+s*.1,.35,.55,-.15,.7+a*.25),t.set([.14,.2+s*.09,.08+a*.13,.7,-.14,.2-s*.09,.08-a*.13,.7],22);return}if(t[8]=i?-.5:-.95,t[5]=-.1,i){const l=.5-.5*a;this.arms(t,.25+l*.75,.95-l*1.2,.2+.25*l,l*.5,.95-l*1.3,.3)}else{const l=(c,h,u)=>{const f=u*6.283,d=Math.cos(f),g=Math.sin(f);t.set([h*(.28+Math.max(0,-g)*.4),d*.95,g*.8,h*.02,d*.8+.25,g*.9+.12],c)};l(10,1,e),l(16,-1,e+.5),t[6]=s*.3,t[3]=s*.12}const o=Math.sin(e*6.283*3)*.17;t.set([.09,.12,o-.03,1.1,-.09,.12,-o-.03,1.1],22)}rollPose(t){t.fill(0),t[0]=-.3,t[2]=.35,t[5]=1.15,t[8]=.7,this.arms(t,.3,-.45,.8,-.35,-.6,.72),t.set([.12,.3,.22,.5,-.12,.27,.13,.5],22)}land(t,e){t[0]-=.3*e,t[5]+=.5*e,t[2]+=.15*e,t[8]-=.35*e,t[10]+=.4*e,t[16]-=.4*e}gather(t){t.fill(0),t[0]=-.38,t[5]=.55,t[2]=.2,t[8]=.1,this.arms(t,.25,-.75,.55,.05,-.7,.7),t.set([.13,.095,.2,0,-.13,.13,-.24,.7],22)}slash(t,e,n,i){t.fill(0);const s=Tt(n*1.6),a=Tt((n-.62)/.5),o=a*a*(3-2*a),l=Tt((i-.72)/.28),c=(h,u,f)=>{for(let d=0;d<u.length;d++)t[h+d]=zt(u[d]*(.4+.6*s),f[d],o)};if(e===0?(c(16,[-.85,.05,-.45,-.75,.35,-.6],[.35,-.15,.9,.85,.05,.5]),t[6]=zt(-.75*s,.75,o),t[3]=zt(-.3*s,.3,o),t.set([.16,.095,zt(0,.34,o),0,-.17,.1,zt(-.1,-.34,o),.5],22)):e===1?(c(16,[.35,.1,.8,.95,.3,.1],[-.92,0,.35,-.95,.05,.3]),t[6]=zt(.75*s,-.6,o),t[3]=zt(.3*s,-.25,o),t.set([.17,.1,zt(.2,-.3,o),.4*o,-.16,.095,zt(-.2,.3,o),0],22)):(c(16,[-.3,.92,-.1,.1,.75,-.66],[.08,-.5,.86,.12,-.62,.78]),c(10,[.25,.85,.2,-.3,.8,-.4],[.05,-.55,.83,-.25,-.6,.76]),t[5]=zt(-.22*s,.55,o),t[0]=zt(.02,-.2,o),t[2]=.12*o,t.set([.15,.095,zt(.05,.42,o),0,-.17,.12,zt(-.1,-.36,o),.6],22)),e<2&&(t.set([.5,-.7,-.25+.3*o,.25,-.5,.7],10),t[0]=-.09,t[5]=.12),t[9]=-(t[6]+t[3])*.85,t[8]=-t[5]*.7,l>0)for(const h of[6,3,5])t[h]*=1-l*.7}plunge(t){t.fill(0),t[5]=.5,t[2]=.2,t[8]=-.3,t.set([.1,-.35,.92,-.45,-.75,.5,-.1,-.35,.92,.45,-.75,.5,.12,.42,.1,.9,-.12,.34,-.2,.9],10)}guard(t,e){const n=Math.exp(-e*9);t.set([.42,-.5,.75,-.45,.35,.82,-.42,-.35,.82,.62,.42+n*.3,.62],10),t[0]-=.09+n*.05,t[5]=.16-n*.12,t[6]=.25,t[9]=-.25}stagger(t,e){t.fill(0);const n=Math.sin(Tt(e)*Math.PI);t[5]=-.42*n,t[2]=-.12*n,t[8]=.35*n,t[0]=-.12*n,t.set([.75,-.3+n*.3,.4,.5,.1,.8,-.75,-.3+n*.3,.4,-.5,.1,.8,.15,.095,.16,-.2*n,-.16,.095,-.34,.2],10)}blade=[new D,new D];hand;hip;gem={value:0};arm(t){this.hand.visible=t,this.hip.visible=!t}temper(t){this.gem.value=t}makeSword(t,e){const n=[],i=[],s=[],a=[],o=[],l=(m,p,x,y,_,w)=>{const b=m.index?m.toNonIndexed():m;b.computeVertexNormals();const T=b.getAttribute("position"),C=b.getAttribute("normal");for(let S=0;S<T.count;S++)o.push(n.length/3),n.push(T.getX(S)+p,T.getY(S)+x,T.getZ(S)+y),i.push(C.getX(S),C.getY(S),C.getZ(S)),s.push(..._),a.push(...w)},c=new li(.026,.034,.74,4,1);c.scale(1,1,.3),l(c,0,.5,0,[.86,.9,.94],[.2,.95,0,1]);const h=new Mo(.026,.12,4);h.scale(1,1,.3),l(h,0,.93,0,[.86,.9,.94],[.2,.95,0,1]),l(new Ai(.2,.03,.045),0,.12,0,[.72,.56,.3],[.35,.9,0,1]),l(new li(.014,.014,.18,8),0,.02,0,[.34,.2,.14],[.8,0,80/255,1]),l(new So(.026),0,-.085,0,[.35,.85,.72],[.2,.4,0,1]);const u=new he;u.setAttribute("position",new Pt(n,3)),u.setAttribute("normal",new Pt(i,3)),u.setAttribute("aCol",new Pt(s,3)),u.setAttribute("aM",new Pt(a,4)),u.setIndex(o),t.uniforms.uGem=this.gem,t.fragmentShader=t.fragmentShader.replace("in vec3 vW,vN,vB,vBN;","uniform float uGem;in vec3 vW,vN,vB,vBN;").replace(" gl_FragColor=",` if(vB.y>.14)c+=vec3(.1,.75,.6)*uGem*.16*(.7+.3*sin(uTime*2.5+vB.y*9.));
 gl_FragColor=`);const f=()=>{const m=new Oe,p=new ae(u,t);return p.frustumCulled=!1,p.userData.depth=e,m.add(p),this.casters.push(p),m},d=this.J,g=new D(0,1,0),v=d.handR.clone().sub(d.foreR).normalize();this.hand=f(),this.hand.quaternion.setFromUnitVectors(g,v.clone().multiplyScalar(.72).add(new D(0,0,.7)).normalize()),this.hand.position.copy(v).multiplyScalar(.075),this.bones.handR.add(this.hand),this.hip=f(),this.hip.quaternion.setFromUnitVectors(g,new D(.22,-.62,-.75).normalize()),this.hip.position.set(.2,.06,.1),this.bones.hips.add(this.hip),this.arm(!1)}t1=ca();t2=ca();t3=ca();q1=vs();q2=vs();q3=vs();hq=vs();e=new sn;solve(t,e,n){const i=1-Math.exp(-e*t),s=this.cur,a=this.pose,o=this.bones,l=this.J;for(let f=0;f<30;f++)s[f]+=(a[f]-s[f])*i;let c=0,h=0;n&&(c=Tt(n(s[22],s[24]),-.38,.38),h=Tt(n(s[26],s[28]),-.38,.38)),this.fl=zt(this.fl,c,1-Math.exp(-18*t)),this.fr=zt(this.fr,h,1-Math.exp(-18*t));const u=Math.min(this.fl,this.fr,0);o.hips.position.set(0,l.hips.y+s[0]+u*.9,s[1]),o.hips.quaternion.setFromEuler(this.e.set(s[2],s[3],s[4],"YXZ")),this.hq.copy(o.hips.quaternion),this.q1.setFromEuler(this.e.set(s[5]*.5,s[6]*.5,s[7]*.5,"YXZ")),o.spine.quaternion.copy(this.q1),o.chest.quaternion.copy(this.q1),o.neck.quaternion.setFromEuler(this.e.set(s[8]*.4,s[9]*.4,0)),o.head.quaternion.setFromEuler(this.e.set(s[8]*.6,s[9]*.6,0,"YXZ"));for(const[f,d,g,v]of[["L",10,22,this.fl],["R",16,26,this.fr]]){const m=this.t1.subVectors(l["fore"+f],l["arm"+f]).normalize();this.q1.setFromUnitVectors(m,this.t2.set(s[d],s[d+1],s[d+2]).normalize()),o["arm"+f].quaternion.copy(this.q1);const p=this.t1.subVectors(l["hand"+f],l["fore"+f]).normalize();this.t2.set(s[d+3],s[d+4],s[d+5]).normalize().applyQuaternion(this.q2.copy(this.q1).invert()),o["fore"+f].quaternion.setFromUnitVectors(p,this.t2);const x=this.t1.subVectors(l["thigh"+f],l.hips).applyQuaternion(this.hq).add(o.hips.position),y=this.t2.set(s[g],s[g+1]+v,s[g+2]),_=l["thigh"+f].distanceTo(l["shin"+f]),w=l["shin"+f].distanceTo(l["foot"+f]),b=this.t3.subVectors(y,x);let T=b.length();const C=(_+w)*.997;b.divideScalar(T||1),T=Tt(T,.2,C);const S=Tt((_*_+T*T-w*w)/(2*_*T),-1,1),M=Math.sqrt(1-S*S)*_,P=new D(f==="L"?.12:-.12,0,1);P.addScaledVector(b,-P.dot(b)).normalize();const L=x.clone().addScaledVector(b,S*_).addScaledVector(P,M),B=x.clone().addScaledVector(b,T);this.rot(l["thigh"+f],l["shin"+f],x,L,this.q1),o["thigh"+f].quaternion.copy(this.q2.copy(this.hq).invert()).multiply(this.q1),this.rot(l["shin"+f],l["foot"+f],L,B,this.q3),o["shin"+f].quaternion.copy(this.q2.copy(this.q1).invert()).multiply(this.q3),this.q1.setFromEuler(this.e.set(s[g+3],f==="L"?.12:-.12,0,"YXZ")),o["foot"+f].quaternion.copy(this.q2.copy(this.q3).invert()).multiply(this.q1),o["toe"+f].quaternion.setFromEuler(this.e.set(-Math.max(0,Math.min(s[g+3],.7))*.8*(s[g+1]<.2?1:0),0,0))}this.pivot.position.set(0,.62,0),this.pivot.rotation.x=this.roll,this.pivot.children[0].position.set(0,-.62,0)}fl=0;fr=0;rot(t,e,n,i,s){const a=e.clone().sub(t).normalize(),o=i.clone().sub(n).normalize();s.setFromUnitVectors(a,o)}updateCape(t,e,n,i,s){this.root.updateMatrixWorld(!0),this.blade[0].set(0,.2,0).applyMatrix4(this.hand.matrixWorld),this.blade[1].set(0,1,0).applyMatrix4(this.hand.matrixWorld);const a=this.bones.chest.matrixWorld,o=this.cp,l=this.co,c=this.t1,h=Math.min(3,Math.max(1,Math.round(t/.012))),u=Math.min(t/h,.02),f=w=>{const b=w/(Me-1)-.5,T=b*2.6;return c.set(Math.sin(T)*.168,1.445-this.J.chest.y-Math.abs(b)*.03,-Math.cos(T)*.128-.012-this.J.chest.z).applyMatrix4(a)};if(!this.init||Math.hypot(o[0]-f(0).x,o[2]-c.z,o[1]-c.y)>2){this.init=!0;for(let w=0;w<Je;w++)for(let b=0;b<Me;b++){f(b);const T=(w*Me+b)*3;o[T]=l[T]=c.x,o[T+1]=l[T+1]=c.y-w*.1,o[T+2]=l[T+2]=c.z}}const d=Rt.uWind.value,g=[],v=w=>new D().setFromMatrixPosition(this.bones[w].matrixWorld),m=v("hips"),p=v("chest");p.lerp(v("neck"),.45),g.push([m,p,.17]);for(const w of["L","R"])g.push([v("thigh"+w),v("shin"+w),.12],[v("shin"+w),v("foot"+w),.085],[v("arm"+w),v("fore"+w),.06]);const x=.098,y=new D,_=new D;for(let w=0;w<h;w++){for(let b=1;b<Je;b++)for(let T=0;T<Me;T++){const C=(b*Me+T)*3,S=Math.sin(n*3.1+b*.6+T*.35)*.5+Math.sin(n*7.3+b*1.1-T)*.3,M=(d.x*d.z*2.4-e.x*1.15)*(1+S*.6),P=(d.y*d.z*2.4-e.z*1.15)*(1+S*.6),L=(s?-1.5:-9.8)-e.y*1.1+S*1.2;for(let B=0;B<3;B++){const H=o[C+B],G=(H-l[C+B])*.965;l[C+B]=H,o[C+B]=H+G+[M,L,P][B]*u*u}}for(let b=0;b<4;b++){for(let C=0;C<Me;C++)f(C),o[C*3]=c.x,o[C*3+1]=c.y,o[C*3+2]=c.z;const T=(C,S,M,P)=>{y.set(o[S*3]-o[C*3],o[S*3+1]-o[C*3+1],o[S*3+2]-o[C*3+2]);const L=y.length()||1e-5,B=C<Me?0:.5,H=S<Me?0:C<Me?1:.5;y.multiplyScalar((L-M)/L*P),o[C*3]+=y.x*B,o[C*3+1]+=y.y*B,o[C*3+2]+=y.z*B,o[S*3]-=y.x*H,o[S*3+1]-=y.y*H,o[S*3+2]-=y.z*H};for(let C=0;C<Je;C++)for(let S=0;S<Me;S++){const M=C*Me+S;C<Je-1&&T(M,M+Me,x,1),S<Me-1&&C&&T(M,M+1,.062+C*.0062,.9),C<Je-2&&T(M,M+Me*2,x*2,.25)}if(b>1)for(let C=Me*3;C<o.length;C+=3){for(const[S,M,P]of g){y.subVectors(M,S),_.set(o[C]-S.x,o[C+1]-S.y,o[C+2]-S.z);const L=Tt(_.dot(y)/y.lengthSq());_.addScaledVector(y,-L);const B=_.length();if(B<P){const H=(P-B)/(B||1);o[C]+=_.x*H,o[C+1]+=_.y*H,o[C+2]+=_.z*H}}o[C+1]<i+.03&&(o[C+1]=i+.03)}}}this.capeGeo.getAttribute("position").needsUpdate=!0,this.capeGeo.computeVertexNormals(),this.capeMesh.matrixAutoUpdate=!1}}const ha=[[.46,.17,1],[.44,.15,1.1],[.74,.31,1.9]],er=.3,qi=new D(0,1,0);class rm{constructor(t,e){this.w=t,this.hero=e}w;hero;pos=new D;vel=new D;yaw=0;state="air";hp=100;maxHp=100;st=100;maxSt=100;tired=!1;stIdle=0;t=0;phase=0;cphase=0;sT=0;landK=0;airT=0;peak=0;climbT=0;noClimb=0;turn=0;n=new D(0,1,0);g=new D;a=new D;b=new D;quat=new un;vq=new un;vis=new D;slopeF=0;ripple=0;climbMv=0;aim=null;swing=0;guarding=!1;guardT=9;safeHold=!1;boost=0;abuf=0;hitDone=!1;armed=0;kx=0;kz=0;safe=new D;safeT=0;waterY=-1/0;grounded=!1;bank=0;buf=0;coy=0;on=()=>{};flow=[0,0];spawn(t,e,n,i=0){this.pos.set(t,e,n),this.vel.set(0,0,0),this.yaw=i,this.state="ground",this.vis.copy(this.pos),this.safe.copy(this.pos),this.quat.setFromAxisAngle(qi,i),this.vq.copy(this.quat),this.peak=e}use(t){this.st=Math.max(0,this.st-t),this.stIdle=0,this.st<=0&&!this.tired&&(this.tired=!0,this.on("tired"))}hurt(t){this.state!=="down"&&(this.hp=Math.max(0,this.hp-t),this.on("hurt",t),this.hp<=0&&(this.set("down"),this.on("down")))}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}set(t){this.state=t,this.sT=0}gather(){this.set("gather"),this.vel.set(0,0,0)}face(t){this.yaw=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)}update(t,e){const n=Math.max(1,Math.ceil(t/.0334));for(let i=0;i<n;i++)this.step(t/n,i?{...e,jump:!1,dodge:!1,glide:!1,interact:!1,attack:!1}:e);this.animate(t,e)}step(t,e){this.t+=t,this.sT+=t,this.stIdle+=t,this.noClimb=Math.max(0,this.noClimb-t),this.landK=Math.max(0,this.landK-t*3.4),this.buf=e.jump?.14:Math.max(0,this.buf-t);const n=Math.min(1,Math.hypot(e.x,e.y)),i=Math.atan2(e.x,-e.y),s=e.yaw+Math.PI-i,a=n>.08?Math.sin(s):0,o=n>.08?Math.cos(s):0,l=this.w,c=this.pos,h=this.vel;this.waterY=l.d.water(c.x,c.z,this.flow),l.cave.inside(c)&&c.y<l.d.height(c.x,c.z)-2&&(this.waterY=-1/0);const u=this.waterY-c.y;this.tired&&this.st>this.maxSt*.28&&(this.tired=!1),(this.state==="ground"||this.state==="gather")&&this.stIdle>.65&&(this.st=Math.min(this.maxSt,this.st+26*t)),this.abuf=e.attack?.28:Math.max(0,this.abuf-t),this.armed=Math.max(0,this.armed-t),this.boost=Math.max(0,this.boost-t*3.2);const f=e.guard&&this.state==="ground"&&!this.tired&&u<.6;switch(f&&!this.guarding&&(this.guardT=0),this.guardT+=t,this.guarding=f,f&&(this.armed=4),this.state){case"attack":{const[d,g]=ha[this.swing],v=this.sT/d;this.aim&&this.sT<g&&(this.yaw=Se(this.yaw+Se(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-18*t))));const m=this.aim?Tt((this.aim.d-1.35)/Math.max(g-this.sT,.05),0,11):3.2,p=this.sT<g?m:0;if(h.x=Kt(h.x,Math.sin(this.yaw)*p,22,t),h.z=Kt(h.z,Math.cos(this.yaw)*p,22,t),!this.hitDone&&this.sT>=g&&(this.hitDone=!0,this.on("swing",this.swing)),e.dodge&&!this.tired&&this.sT>g*.5){this.dodge(n,s);break}if(this.hitDone&&this.abuf>0&&v>.62){this.strike((this.swing+1)%3,n,s);break}(v>=1||this.hitDone&&v>.8&&n>.3)&&this.set("ground"),this.drop(t,0,0),u>1.28&&this.set("swim");break}case"plunge":h.x*=Math.exp(-3*t),h.z*=Math.exp(-3*t),h.y=Math.min(h.y-40*t,-17),this.peak=c.y,this.fall(t,0,0),this.state==="ground"&&(this.swing=2,this.set("attack"),this.sT=.34,this.hitDone=!0,this.on("swing",3));break;case"stagger":h.x=this.kx*Math.max(0,1-this.sT/.34),h.z=this.kz*Math.max(0,1-this.sT/.34),this.drop(t,0,0),this.sT>.42&&this.set("ground");break;case"gather":this.sT>.75&&this.set("ground"),this.drop(t,0,0);break;case"down":h.multiplyScalar(Math.exp(-3*t)),this.fall(t,0,0);break;case"ground":case"roll":{const d=this.state==="roll";let g=n<.08?0:n<.55?1.75:zt(3.4,5.2,(n-.55)/.45);e.dash&&n>.3&&!this.tired&&!d&&(g=8.3,this.use(13*t),this.on("dashing")),u>.35&&(g*=zt(1,.45,Tt((u-.35)/.9)));const m=this.n.x*a+this.n.z*o;if(g*=1+Tt(m,-.6,.3)*.55,f&&(g=Math.min(g,1.5),this.aim&&(this.yaw=Se(this.yaw+Se(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-10*t))))),d){const p=Ee(.55,.15,this.sT);h.x=Math.sin(this.yaw)*(3+6*p),h.z=Math.cos(this.yaw)*(3+6*p),this.sT>.56&&this.set("ground")}else{const p=g>Math.hypot(h.x,h.z)?9:11;if(h.x=Kt(h.x,a*g,p,t),h.z=Kt(h.z,o*g,p,t),n>.08&&!(f&&this.aim)){const x=Se(s-this.yaw),y=x*(1-Math.exp(-11*t));this.yaw=Se(this.yaw+y),this.turn=Kt(this.turn,Tt(x*1.2,-1,1),8,t)}else this.turn=Kt(this.turn,0,8,t)}if(this.buf>0&&!d&&(this.buf=0,!this.tired)){h.y=7.7,this.use(5),this.set("air"),this.airT=1,this.peak=c.y,c.y+=.05,this.on("jump");break}if(e.dodge&&!d&&!this.tired)this.dodge(n,s);else if(this.abuf>0&&!d&&u<.9){this.strike(0,n,s);break}this.drop(t,a,o),u>1.28&&(this.set("swim"),this.on("splash",1));break}case"air":{if(this.airT+=t,h.x=Kt(h.x,a*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),n>.1?2.4:.4,t),h.z=Kt(h.z,o*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),n>.1?2.4:.4,t),n>.1&&(this.yaw=Se(this.yaw+Se(s-this.yaw)*(1-Math.exp(-5*t)))),h.y-=(h.y>0&&!e.jumpHeld?30:19.5)*t,h.y=Math.max(h.y,-46),this.peak=Math.max(this.peak,c.y),this.buf>0&&this.airT<.12&&(this.buf=0,h.y=7.7,this.airT=1,this.on("jump")),this.abuf>0&&l.down(c.x,c.y+.1,c.z,2.2)===null){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}if((e.glide||e.jump&&this.airT>.25&&h.y<5)&&!this.tired&&l.down(c.x,c.y+.1,c.z,1.6)===null){this.set("glide"),h.y=Math.max(h.y*.25,-4),this.on("glide");break}this.fall(t,a,o);break}case"glide":{const d=e.dash;if(this.use((d?1.2:3)*t),this.abuf>0){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}const g=l.water?this.wind:qi,v=Math.sin(this.yaw),m=Math.cos(this.yaw);if(n>.1){const w=Se(s-this.yaw);this.yaw=Se(this.yaw+Tt(w,-1.9*t,1.9*t)),this.bank=Kt(this.bank,Tt(w,-1,1),3,t)}else this.bank=Kt(this.bank,0,3,t);const p=n>.1?Math.max(0,Math.cos(Se(s-this.yaw))):.35,x=5.2+5.4*p+(d?6.5:0)+this.boost;h.x=Kt(h.x,v*x+g.x*1.6,1.5,t),h.z=Kt(h.z,m*x+g.z*1.6,1.5,t);let y=d?-13.5:-1.75-p*.35+this.boost*.28;for(const w of l.updrafts)Math.hypot(c.x-w.x,c.z-w.z)<w.r&&c.y>w.y-1&&c.y<w.y+w.h&&(y=6.5*Ee(w.h,w.h*.6,c.y-w.y)-1);const _=l.d.height(c.x,c.z);{const w=l.d.normal(c.x+g.x*9,c.z+g.z*9,[0,1,0],8),b=-(w[0]*g.x+w[2]*g.z);b>.12&&c.y-_<60&&!d&&(y+=b*4.2*Ee(60,15,c.y-_))}if(h.y=Kt(h.y,y,3.2,t),this.peak=c.y,e.glide||e.dodge||this.tired){this.set("air"),this.airT=1,this.on("glideEnd");break}this.fall(t,a,o);break}case"climb":this.climb(t,e,n);break;case"swim":{const d=e.dash&&!this.tired&&n>.2,g=(d?4:2.35)*n;h.x=Kt(h.x,a*g+this.flow[0],3.5,t),h.z=Kt(h.z,o*g+this.flow[1],3.5,t),n>.08?(this.yaw=Se(this.yaw+Se(s-this.yaw)*(1-Math.exp(-5*t))),this.use((d?11:2.6)*t)):this.use(.7*t);const v=this.waterY-1.36+Math.sin(this.t*1.9)*.035;if(h.y=Kt(h.y,Tt((v-c.y)*5,-3,3),9,t),this.move(t),e.glide||e.dodge){this.set("dive"),h.y=-2.6,this.on("dive");break}if(this.st<=0){this.drown();break}const m=l.down(c.x,c.y+1.1,c.z,1.4);if(this.waterY===-1/0){this.set("air");break}m!==null&&this.waterY-m<1.15?(c.y=m,this.set("ground")):e.jump&&n>.1?this.tryClimb(a,o,1):n>.3&&this.tryClimb(a,o,t);break}case"dive":{const d=Math.cos(e.pitch),g=-e.y,v=e.dash&&!this.tired?4.2:2.7,m=-Math.sin(e.yaw),p=-Math.cos(e.yaw);if(this.use((e.dash?9:4.6)*t),this.a.set(m*d*g+Math.cos(e.yaw)*e.x,-Math.sin(e.pitch)*g+(e.jumpHeld?1:0),p*d*g-Math.sin(e.yaw)*e.x),this.a.lengthSq()>1&&this.a.normalize(),h.x=Kt(h.x,this.a.x*v+this.flow[0]*.5,3,t),h.y=Kt(h.y,this.a.y*v+.18,3,t),h.z=Kt(h.z,this.a.z*v+this.flow[1]*.5,3,t),Math.hypot(h.x,h.z)>.3&&(this.yaw=Se(this.yaw+Se(Math.atan2(h.x,h.z)-this.yaw)*(1-Math.exp(-5*t)))),this.move(t),this.waterY===-1/0){this.set("air");break}c.y>this.waterY-1.36&&h.y>-.3&&this.sT>.5&&(this.set("swim"),this.on("splash",.4)),this.st<=0&&this.drown();break}}c.y<-70&&this.drown(),this.ripple=Kt(this.ripple,u>0&&this.state!=="dive"?Tt(Math.hypot(h.x,h.z)/3,.15,1):0,5,t),this.safeT+=t,this.state==="ground"&&this.safeT>1.2&&!this.safeHold&&u<.3&&this.n.y>.85&&(this.safeT=0,this.safe.copy(c))}strike(t,e,n){this.abuf=0,this.swing=t,this.hitDone=!1,this.armed=5,!this.aim&&e>.1&&(this.yaw=n),this.set("attack"),this.on("swingStart",t)}dodge(t,e){t>.1&&(this.yaw=e),this.use(15),this.set("roll"),this.on("dodge")}knock(t,e,n){if(this.state!=="down"){if(this.state==="climb"){this.leave();return}if(this.state!=="ground"&&this.state!=="attack"&&this.state!=="roll"){this.vel.x+=t*n,this.vel.z+=e*n;return}this.kx=t*n,this.kz=e*n,this.yaw=Math.atan2(-t,-e),this.set("stagger"),this.armed=4}}wind=new D(.8,0,.6);drown(){this.on("drown"),this.hurt(18),this.state!=="down"&&(this.spawn(this.safe.x,this.safe.y+.05,this.safe.z,this.yaw),this.st=this.maxSt*.5)}push(t){const e=this.pos,n=this.w;let i=!1;for(const s of t)for(let a=0;a<2;a++){const o=n.solid(e.x,e.y+s,e.z);if(o>er)break;n.grad(e.x,e.y+s,e.z,this.g),s<1.6&&(this.g.y=Math.min(this.g.y,0));const l=this.g.length();if(l<.1)break;this.g.divideScalar(l);const c=Math.min(er-o,.35);e.addScaledVector(this.g,c);const h=this.vel.dot(this.g);h<0&&this.vel.addScaledVector(this.g,-h),i=!0}return i}move(t){this.pos.addScaledVector(this.vel,t);const e=this.pos,n=this.w;for(const i of[.35,1,1.5]){const s=n.solid(e.x,e.y+i,e.z);if(s<er){n.grad(e.x,e.y+i,e.z,this.g),e.addScaledVector(this.g,er-s);const a=this.vel.dot(this.g);a<0&&this.vel.addScaledVector(this.g,-a)}}}drop(t,e,n){const i=this.pos,s=this.vel,a=this.w,o=i.x,l=i.z;i.x+=s.x*t,i.z+=s.z*t,this.push([.78,1.45]);let c=a.down(i.x,i.y+.62,i.z,1.25);if(c===null&&a.solid(i.x,i.y+.62,i.z)<0&&(i.x=o,i.z=l,s.x*=.3,s.z*=.3,c=a.down(i.x,i.y+.62,i.z,1.25)),c===null){this.state==="ground"||this.state==="roll"||this.state==="attack"?(this.set("air"),this.airT=0,this.peak=i.y,s.y=-1):i.y-=6*t;return}a.grad(i.x,c+.06,i.z,this.g,.28),this.n.lerp(this.g,1-Math.exp(-14*t)).normalize();const h=a.hitClimb,u=s.x*this.n.x+s.z*this.n.z;if(this.g.y<.66&&this.n.y<.72){if((e||n)&&u<.2&&h&&this.st>6&&!this.tired&&this.noClimb<=0&&this.enter(this.g))return;i.x+=this.g.x*5.5*t,i.z+=this.g.z*5.5*t,c=a.down(i.x,i.y+.62,i.z,1.4)??i.y-6*t}i.y=c,s.y=0,this.grounded=!0,(e||n)&&this.state==="ground"&&this.tryClimb(e,n,t)}tryClimb(t,e,n){const i=this.pos,s=this.w;if(this.tired||this.noClimb>0||this.st<6)return!1;const a=.42;return s.solid(i.x+t*a,i.y+1,i.z+e*a)<.1&&s.hitClimb&&(s.grad(i.x+t*.25,i.y+1,i.z+e*.25,this.g,.2),s.hitClimb&&this.g.y<.6&&this.g.x*t+this.g.z*e<-.5&&s.solid(i.x+t*.5,i.y+1.5,i.z+e*.5)<.25)?(this.climbT+=n,this.climbT>.13?this.enter(this.g):!1):(this.climbT=0,!1)}enter(t){return this.n.copy(t),this.climbT=0,this.vel.set(0,0,0),this.set("climb"),this.on("climb"),!0}climb(t,e,n){const i=this.pos,s=this.w,a=this.n,o=.95,l=this.a.copy(i).addScaledVector(qi,o),c=this.b.crossVectors(qi,a).normalize(),h=new D().crossVectors(a,c),u=e.dash&&!this.tired,f=u?2.5:1.55;n>.08?(l.addScaledVector(c,e.x*f*t).addScaledVector(h,-e.y*f*t),this.use((u?13:6.2)*t)):this.use(1.1*t),this.climbMv=Kt(this.climbMv,n,8,t),this.cphase+=n*t*(u?1.5:.95);for(let v=0;v<2;v++){const m=s.solid(l.x,l.y,l.z);if(s.grad(l.x,l.y,l.z,this.g,.3),l.addScaledVector(this.g,.42-m),v===0&&m>1.1){this.leave();return}}const d=s.hitClimb;a.lerp(this.g,1-Math.exp(-9*t)).normalize(),this.yaw=Math.atan2(-a.x,-a.z),i.copy(l).addScaledVector(qi,-o);const g=s.solid(l.x-a.x*.75,l.y+.78,l.z-a.z*.75);if(-e.y>.2&&(g>.4||a.y>.55)){const v=l.x-a.x*.85,m=l.z-a.z*.85,p=s.down(v,l.y+1.15,m,2);if(p!==null&&p>i.y+.25&&(s.grad(v,p+.06,m,this.g,.28),this.g.y>.6)){i.set(v,p,m),this.n.copy(this.g),this.set("ground"),this.noClimb=.35,this.on("mantle");return}}if(a.y>.74){const v=s.down(i.x,i.y+1,i.z,2.2);v!==null&&(i.y=v),this.set("ground"),this.noClimb=.3;return}if(e.y>.3){const v=s.down(l.x+a.x*.12,l.y,l.z+a.z*.12,1.05);if(v!==null&&(s.grad(l.x+a.x*.12,v+.06,l.z+a.z*.12,this.g,.2),this.g.y>.7)){i.y=v,i.x+=a.x*.1,i.z+=a.z*.1,this.set("ground"),this.noClimb=.4;return}}if(!d){this.on("slip"),this.leave();return}if(this.waterY>i.y+1.4){this.set("swim"),this.noClimb=.6;return}if(e.jump&&this.st>12){if(this.use(13),this.on("jump"),e.y>.3||n<.1){this.leave(),this.vel.set(a.x*5,6.2,a.z*5),this.yaw=Math.atan2(a.x,a.z);return}i.addScaledVector(h,0),this.leap=.22,this.leapX=e.x}this.leap>0&&(this.leap-=t,i.addScaledVector(h,6*t).addScaledVector(c,this.leapX*3*t)),(e.dodge||e.glide||this.st<=0)&&this.leave()}leap=0;leapX=0;leave(){this.pos.addScaledVector(this.n,.12),this.set("air"),this.airT=1,this.noClimb=.45,this.vel.set(this.n.x*1.5,0,this.n.z*1.5),this.peak=this.pos.y}fall(t,e,n){const i=this.pos,s=this.vel,a=this.w,o=i.y;if(i.addScaledVector(s,t),this.push([.6,1.45]),s.y>0&&a.solid(i.x,i.y+1.75,i.z)<.05&&(s.y=0),this.waterY>i.y+.9&&this.state!=="down"){const l=-s.y;this.on("splash",Tt(l/14,.3,1.6)),this.set(l>13?"dive":"swim"),s.y*=.35;return}if(s.y<=.1){const l=a.down(i.x,Math.max(o,i.y)+.45,i.z,Math.max(o-i.y,0)+.5);if(l!==null&&l>=i.y-.02){a.grad(i.x,l+.06,i.z,this.g,.28);const c=-s.y;if(i.y=l,this.state==="down"){s.y=0;return}if(this.g.y<.5&&this.g.y>-.2){this.n.copy(this.g),s.addScaledVector(this.g,-Math.min(0,s.dot(this.g))),i.addScaledVector(this.g,.05),(e||n)&&e*this.g.x+n*this.g.z<-.3&&!this.tired&&a.hitClimb&&this.noClimb<=0&&this.enter(this.g);return}this.n.copy(this.g),s.y=0,this.set("ground"),this.coy=0,this.landK=Tt(c/13,0,1),this.on("land",c),c>17.5&&this.hurt((c-17.5)*6.2);return}}(e||n)&&this.airT>.12&&this.tryClimb(e,n,t*1.6)}animate(t,e){const n=this.hero,i=this.state,s=Math.hypot(this.vel.x,this.vel.z),a=n.pose;let o=14,l=!1;n.roll=Kt(n.roll,0,30,t);const c=this.quat.setFromAxisAngle(qi,this.yaw);if(i==="ground"){if(s>.25){const d=Ee(5.6,7.8,s),g=zt(zt(1.08,.7,Tt((s-1.6)/3.4)),.56,d),v=this.phase;this.phase=(this.phase+t/g)%1,Math.floor(v*2)!==Math.floor(this.phase*2)&&this.on("step",s);const m=(this.n.x*this.vel.x+this.n.z*this.vel.z)/s;this.slopeF=Kt(this.slopeF,-m,6,t),n.gait(a,this.phase,s,g,d,this.turn,this.slopeF),o=26}else n.idle(a,this.t);this.guarding&&(n.guard(a,this.guardT),o=30),this.landK>0&&n.land(a,this.landK),this.tired&&s<.3&&(a[_s.srx]+=.4+Math.sin(this.t*6)*.05,a[_s.hy]-=.05),l=s<3}else if(i==="attack")n.slash(a,this.swing,this.sT/ha[this.swing][1],this.sT/ha[this.swing][0]),o=34,l=!0;else if(i==="plunge")n.plunge(a),o=20;else if(i==="stagger")n.stagger(a,this.sT/.42),o=26,l=!0;else if(i==="gather")n.gather(a),o=9;else if(i==="air")n.air(a,this.vel.y,this.t),o=10;else if(i==="glide")n.glide(a,this.t,this.bank),o=8;else if(i==="roll")n.rollPose(a),o=22,n.roll=Ee(0,.5,this.sT)*Math.PI*2,this.sT>.5&&(n.roll=0);else if(i==="climb"){n.climb(a,this.cphase,this.climbMv);const d=Math.asin(Tt(this.n.y,-.8,.95));c.multiply(new un().setFromAxisAngle(new D(1,0,0),d))}else if(i==="swim"||i==="dive"){const d=Tt(s/2+(i==="dive"?Math.abs(this.vel.y)/2:0));this.phase=(this.phase+t*zt(.45,.85,d))%1,n.swim(a,this.phase,d,i==="dive"),o=9;const g=i==="dive"?Math.PI/2-Math.atan2(this.vel.y,Math.max(s,.4))*.9:d>.15?1.3:.06;c.multiply(new un().setFromAxisAngle(new D(1,0,0),g))}else i==="down"&&(a.fill(0),a.set([.7,-.5,.4,.8,-.4,.3,-.7,-.4,.5,-.6,-.3,.7,.14,.12,.05,.6,-.16,.13,-.1,.6],_s.uLx),a[_s.hy]=-.02,c.multiply(new un().setFromAxisAngle(new D(1,0,0),Math.min(1,this.sT*1.7)**2*1.5)),o=6);this.vq.slerp(c,1-Math.exp(-(i==="swim"||i==="dive"||i==="climb"||i==="down"?7:18)*t));const h=i==="ground"||i==="gather"?Kt(this.vis.y,this.pos.y,22,t):this.pos.y;if(this.vis.set(this.pos.x,Math.abs(h-this.pos.y)>.8?this.pos.y:h,this.pos.z),i==="climb"){const d=Math.sin(Math.asin(Tt(this.n.y,-.8,.95)));this.vis.addScaledVector(this.n,-.16-0*d),this.a.set(0,.95,0).applyQuaternion(this.vq),this.vis.x+=0-this.a.x,this.vis.y+=.95-this.a.y,this.vis.z+=0-this.a.z}(i==="swim"||i==="dive")&&(this.a.set(0,1.28,0).applyQuaternion(this.vq),this.vis.x-=this.a.x,this.vis.y+=1.24-this.a.y,this.vis.z-=this.a.z),n.root.position.copy(this.vis),n.root.quaternion.copy(this.vq);const u=Math.cos(this.yaw),f=Math.sin(this.yaw);n.glider.visible=i==="glide",i==="glide"?(n.glider.rotation.set(.05,0,-this.bank*.28),n.glider.scale.setScalar(Kt(n.glider.scale.x,1,14,t))):n.glider.scale.setScalar(.25),n.arm(this.armed>0&&i!=="climb"&&i!=="glide"&&i!=="swim"&&i!=="dive"),n.solve(t,o,l?(d,g)=>{const v=this.vis.x+d*u+g*f,m=this.vis.z-d*f+g*u,p=this.w.down(v,this.vis.y+.5,m,1);return p===null?0:p-this.vis.y}:void 0),n.updateCape(t,this.vel,this.t,this.pos.y-(i==="ground"?0:9),i==="swim"||i==="dive")}get rippleAmt(){return this.ripple}}class am{group=new Oe;N=220;p=new Float32Array(this.N*3);v=new Float32Array(this.N*3);a=new Float32Array(this.N*4);c=new Float32Array(this.N*3);life=new Float32Array(this.N);k=0;g=new he;px={value:900};birds;bd=[];constructor(t){const e=(s,a,o,l)=>{const c=new fc(s,new re({uniforms:Te({uPx:this.px}),transparent:!0,depthWrite:!1,blending:l?hi:Ti,vertexShader:Zn+"uniform float uPx;"+a,fragmentShader:we+o}));return c.frustumCulled=!1,c.renderOrder=16,this.group.add(c),c};{const a=new he,o=new Float32Array(720);for(let l=0;l<720;l++)o[l]=Math.random();a.setAttribute("position",new se(o,3)),e(a,"out vec3 vC;out float vA;void main(){vec3 B=vec3(34,9,34);vec3 q=position*B+vec3(uWind.x*uTime*.5+sin(uTime*.5+position.y*30.)*.6,sin(uTime*.4+position.x*40.)*.7+uTime*.05,uWind.y*uTime*.5+cos(uTime*.45+position.z*30.)*.6);q=mod(q-uCam+B*.5,B)-B*.5+uCam;float gy=H(q.xz);float fl=step(.55,uNight);q.y=mix(q.y,gy+.4+position.y*1.8,fl);float ok=step(gy+.1,q.y)*step(position.x*.9+.1,mix(.7,masks(q.xz).r*.6+.35,fl));vec4 m=viewMatrix*vec4(q,1.);float d=-m.z;float bl=pow(.5+.5*sin(uTime*(1.3+position.z)+position.x*60.),4.);vC=mix((uSunCol*.35+uAmbUp*.3)*vec3(1.,.95,.7),vec3(.55,1.1,.18)*bl*1.5,fl);vA=ok*smoothstep(17.,9.,d)*smoothstep(.6,2.,d)*mix(.55,1.,fl)*(1.-uUnder);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*mix(.022,.07,fl)/d,1.,24.);}","in vec3 vC;in float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vC*vA*smoothstep(1.,0.,r),1.);}",!0)}{const s=90*t.updrafts.length,a=new he,o=new Float32Array(s*3),l=new Float32Array(s*3);t.updrafts.forEach((c,h)=>{for(let u=0;u<90;u++){const f=Math.random()*6.28,d=Math.sqrt(Math.random())*c.r;o.set([c.x+Math.cos(f)*d,c.y,c.z+Math.sin(f)*d],(h*90+u)*3),l.set([Math.random(),c.h,.5+Math.random()],(h*90+u)*3)}}),a.setAttribute("position",new se(o,3)),a.setAttribute("aS",new se(l,3)),e(a,"in vec3 aS;out float vA;void main(){float t=fract(uTime*.16*aS.z+aS.x);vec3 q=position;q.y+=t*aS.y;q.xz+=vec2(sin(t*9.+aS.x*40.),cos(t*8.+aS.x*30.))*.5;vec4 m=viewMatrix*vec4(q,1.);vA=smoothstep(0.,.1,t)*smoothstep(1.,.5,t)*.35*smoothstep(150.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*.3/-m.z,2.,60.);}","in float vA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=abs(q.x)*7.+q.y*q.y;gl_FragColor=vec4((uAmbUp*.6+uSunCol*.15)*vA*smoothstep(1.,0.,r),1.);}",!0)}this.g.setAttribute("position",new se(this.p,3).setUsage(fn)),this.g.setAttribute("aA",new se(this.a,4).setUsage(fn)),this.g.setAttribute("aC",new se(this.c,3).setUsage(fn)),this.p.fill(-999),e(this.g,"in vec4 aA;in vec3 aC;out vec4 vA;out vec3 vC;out vec3 vW;void main(){vA=aA;vC=aC;vW=position;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*aA.x/max(-m.z,.1),1.,300.);}","in vec4 vA;in vec3 vC,vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.||vA.y<.004)discard;float a=vA.y*(1.-r);if(vA.z<.5)a*=.45+.8*vn(q*2.3+vA.w);vec3 c=vA.z>1.5?vC:vC*(uSunCol*.45*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(vA.z>1.5?c:fog(c,vW),a);}",!1);const n=new he;n.setAttribute("position",new Pt([0,0,.28,0,0,-.3,.75,0,-.12,0,0,.28,-.75,0,-.12,0,0,-.3],3)),this.birds=new tu(n,new re({side:xe,uniforms:Te(),vertexShader:"uniform float uTime;out vec3 vW;void main(){vec3 p=position;float k=float(gl_InstanceID);float f=sin(uTime*(7.+fract(k*.37)*3.)+k)*step(.0,sin(uTime*.6+k*1.7)+.35);p.y+=abs(p.x)*(f*.7+.15);vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:we+"in vec3 vW;void main(){gl_FragColor=vec4(fog(vec3(.045,.045,.05)*(uAmbUp*1.5+uSunCol*.2),vW),1.);}"}),26),this.birds.frustumCulled=!1,this.group.add(this.birds);const i=t.water.falls[0];for(let s=0;s<26;s++){const a=Math.floor(s/9),o=[new D(150,84,-60),new D(i.x-60,128,i.z+60),new D(-40,128,420)][a];this.bd.push({o,r:60+a*22+Math.random()*14,s:.075+Math.random()*.012,p:a*2+Math.random()*.7})}}emit(t,e,n,i,s){for(let a=0;a<i;a++){const o=this.k=(this.k+1)%this.N,l=Math.random()*6.28,c=Math.random()*s.v;this.p.set([t+Math.cos(l)*.12,e,n+Math.sin(l)*.12],o*3),this.v.set([Math.cos(l)*c,s.up*(.4+Math.random()*.8),Math.sin(l)*c],o*3),this.a.set([s.size*(.6+Math.random()*.8),s.a,s.kind??0,Math.random()*50],o*4),this.c.set(s.col,o*3),this.life[o]=s.life*(.6+Math.random()*.6)}}update(t,e){for(let o=0;o<this.N;o++){if(this.life[o]<=0){this.a[o*4+1]=0;continue}this.life[o]-=t;const l=this.a[o*4+2];this.v[o*3+1]-=(l===1?9:l>1.5?-.4:-.2)*t;for(let c=0;c<3;c++)this.v[o*3+c]*=Math.exp(-(l===1?.4:2)*t),this.p[o*3+c]+=this.v[o*3+c]*t;l<.5&&(this.a[o*4]+=t*.9),this.a[o*4+1]*=Math.exp(-t*2.4)*(this.life[o]<.2?Tt(this.life[o]/.2,.6,1):1)}for(const o of["position","aA","aC"])this.g.getAttribute(o).needsUpdate=!0;const n=new qt,i=new un,s=new D(1,1,1),a=new D;this.birds.visible=Rt.uNight.value<.6,this.bd.forEach((o,l)=>{const c=o.p+e*o.s;a.set(o.o.x+Math.cos(c)*o.r,o.o.y+Math.sin(c*3+l)*5,o.o.z+Math.sin(c)*o.r),i.setFromEuler(new sn(0,-c,-.25,"YXZ")),n.compose(a,i,s),this.birds.setMatrixAt(l,n)}),this.birds.instanceMatrix.needsUpdate=!0}}class om{constructor(t){this.d=t,this.add(6,2600,3,0,17,.019,.42,1),this.add(8,1500,2,14,44,.036,.46,2),this.add(16,1500,1,40,120,.085,.5,3),this.flowers()}d;group=new Oe;density=1;range=1;lods=[];fr=new xr;pm=new qt;sp=new Fn;add(t,e,n,i,s,a,o,l){const c=pr(l*91),h=new rs,u=[],f=[],d=[];for(let g=0;g<e;g++){const v=c()*t,m=c()*t,p=c()*6.283,x=.55+c()*.75,y=u.length/3;for(let b=0;b<=n;b++){const T=b/n,C=a*(1-T*T*.96)*(b===n?0:1);if(b===n)u.push(v,1,m),f.push(0,p,x,c());else for(const S of[-1,1])u.push(v,T,m),f.push(S*C,p,x,c())}const _=f[y*4+3];for(let b=y;b<u.length/3;b++)f[b*4+3]=_;for(let b=0;b<n-1;b++){const T=y+b*2;d.push(T,T+1,T+2,T+1,T+3,T+2)}const w=y+(n-1)*2;d.push(w,w+1,w+2)}h.setAttribute("position",new Pt(u,3)),h.setAttribute("aB",new Pt(f,4)),h.setIndex(d),this.push(h,t,i,s,d.length,new re({side:xe,uniforms:Te({uH:{value:o},uR:{value:new jt(i,s)}}),vertexShader:Zn+`
      in vec4 aB;in vec2 aO;uniform float uH;uniform vec2 uR;out vec3 vW,vN,vC;out float vT;
      void main(){vec2 r=position.xz+aO;vec4 m=masks(r);vec3 tn=terrN(r);float y=H(r);float d=distance(r,uCam.xz);float t=position.y;
       float lush=vn(r*.047+9.),cl=vn(r*.33);float k=smoothstep(.55,.15,m.g+cl*.2)*smoothstep(.6,.05,m.a)*smoothstep(.74,.86,tn.y)*(1.-.6*smoothstep(.25,.7,m.r))*smoothstep(330.,230.,y);
       bool lake=distance(r,vec2(150,-110))<560.;float wl=lake&&y<60.?52.:0.;k*=smoothstep(wl+.7,wl+1.7,y);
       float keep=step(aB.w,k*1.25)*step(.05,k);float fd=smoothstep(uR.y,uR.y*.8,d+aB.w*uR.y*.12)*(uR.x>0.?smoothstep(uR.x*.8,uR.x*1.1,d-aB.w*uR.x*.1):1.);
       for(int i=0;i<2;i++)keep*=step(uMouth[i].w+1.,distance(vec3(r.x,y,r.y),uMouth[i].xyz));
       float hh=uH*aB.z*(.62+.75*lush+.35*cl)*sqrt(k)*keep*fd;
       vec2 dir=vec2(cos(aB.y),sin(aB.y));float ph=dot(r,uWind.xy);float gust=vn(r*.045-uWind.xy*uTime*1.4*.55);float sway=sin(uTime*2.6+ph*1.7+aB.w*6.)*.10+sin(uTime*5.1+aB.y*3.+ph)*.03;
       vec2 bend=dir*(.25+.35*aB.w)+uWind.xy*(uWind.z*(gust*gust*.95+sway));vec2 pp=r-uPlayer.xz;float pd=length(pp);bend+=pp/max(pd,.05)*smoothstep(.75,.1,pd)*1.5*step(abs(uPlayer.y-y),1.);
       float bl=length(bend);bend*=min(1.,1.25/max(bl,.01));float drop=1.-.32*t*min(bl,1.25);
       vec2 side=vec2(-dir.y,dir.x);vec3 toC=normalize(vec3(uCam.x-r.x,0,uCam.z-r.y));side=normalize(mix(side,vec2(-toC.z,toC.x)*sign(dot(side,vec2(-toC.z,toC.x))+.001),.55));
       vec3 w=vec3(r.x,y-.02,r.y);w.xz+=side*aB.x*keep*(1.+smoothstep(20.,90.,d)*.9)+bend*t*t*hh;w.y+=t*hh*drop;
       vec3 nr=normalize(vec3(-bend.x*t*.9,1.,-bend.y*t*.9)+vec3(side.x,0,side.y)*sign(aB.x)*.45);vN=normalize(mix(nr,tn,.45+.4*smoothstep(15.,60.,d)));vW=w;vT=t;
       vec3 g=grassTint(r);vC=g*mix(.42,1.55+.35*gust,t)*mix(vec3(1),vec3(1.08,1.03,.85),aB.w*t);vC=mix(vC,vec3(.36,.30,.13),step(.93,aB.w/max(k*1.25,.2))*t*.7);
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:we+"in vec3 vW,vN,vC;in float vT;void main(){vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);vec3 c=lit(vC,N,V,.62,0.,mix(.45,1.,vT)*masks(vW.xz).b,vW,vT*.8);gl_FragColor=vec4(fog(c,vW),1.);}"}))}flowers(){const t=pr(5),e=new rs,n=[],i=[],s=[],a=12;for(let o=0;o<90;o++){const l=t()*a,c=t()*a,h=.7+t()*.6,u=t(),f=t()*6;for(let g=0;g<5;g++){const v=f+g*6.283/5,m=n.length/3;for(const[p,x,y]of[[0,0,0],[.36,.7,.35],[-.36,.7,.35],[0,1,.3]])n.push(l,1,c),i.push((Math.cos(v)*x-Math.sin(v)*p)*.034*h,(Math.sin(v)*x+Math.cos(v)*p)*.034*h,y*.03*h+(x>0?0:-.004),u);s.push(m,m+1,m+3,m,m+3,m+2)}const d=n.length/3;n.push(l,0,c,l,0,c,l,1,c),i.push(-.004,0,0,u,.004,0,0,u,0,0,0,u),s.push(d,d+1,d+2)}e.setAttribute("position",new Pt(n,3)),e.setAttribute("aB",new Pt(i,4)),e.setIndex(s),this.push(e,a,0,46,s.length,new re({side:xe,uniforms:Te(),vertexShader:Zn+`in vec4 aB;in vec2 aO;out vec3 vW,vC;out float vP;
      void main(){vec2 r=position.xz+aO;vec4 m=masks(r);float y=H(r);float cl=vn(r*.07+40.),sp=vn(r*.018+80.);float k=smoothstep(.52,.72,cl)*step(m.g,.2)*step(m.a,.15)*step(.86,terrN(r).y)*step(m.r,.45)*step(y,300.);bool lake=distance(r,vec2(150,-110))<560.;k*=step(lake?53.6:4.,y);k*=smoothstep(46.,36.,distance(r,uCam.xz));
       float hh=(.34+.28*fract(aB.w*37.))*step(aB.w,k);vec2 bend=uWind.xy*uWind.z*(vn(r*.045-uWind.xy*uTime*.77)*.16+sin(uTime*2.6+aB.w*20.)*.03);vec3 w=vec3(r.x,y+position.y*hh,r.y);w.xz+=bend*position.y+aB.xy;w.y+=aB.z;vP=position.y;
       vec3 a=sp<.42?vec3(.86,.80,.62):sp<.58?vec3(.78,.42,.05):vec3(.30,.22,.70);vC=length(aB.xy)<.006?vec3(.75,.5,.08):a;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:we+"in vec3 vW,vC;in float vP;void main(){vec3 c=lit(mix(vec3(.12,.2,.04),vC,step(.999,vP)),vec3(0,1,0),normalize(uCam-vW),.7,0.,1.,vW,.5);gl_FragColor=vec4(fog(c,vW),1.);}"}))}push(t,e,n,i,s,a){const o=new Yn(new Float32Array(1024),2);o.setUsage(fn),t.setAttribute("aO",o);const l=new ae(t,a);l.frustumCulled=!1,this.group.add(l),this.lods.push({mesh:l,geo:t,at:o,size:e,near:n,far:i,full:s})}update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);const e=t.position,n=e.y-this.d.height(e.x,e.z);this.group.visible=n<110&&this.density>0,this.group.visible&&this.lods.forEach((i,s)=>{const a=i.far*(s===2?this.range:1),o=i.at.array,l=i.size,c=Math.floor((e.x-a)/l),h=Math.floor((e.x+a)/l),u=Math.floor((e.z-a)/l),f=Math.floor((e.z+a)/l);let d=0;i.mesh.material.uniforms.uR?.value?.set(i.near,a);for(let g=u;g<=f;g++)for(let v=c;v<=h;v++){const m=(v+.5)*l,p=(g+.5)*l,x=Math.hypot(m-e.x,p-e.z),y=l*.71;x-y>a||x+y<i.near*.8||d>=512||(this.sp.center.set(m,this.d.height(m,p),p),this.sp.radius=y+2.5,this.fr.intersectsSphere(this.sp)&&(o[d*2]=v*l,o[d*2+1]=g*l,d++))}i.geo.instanceCount=d,i.mesh.visible=d>0,i.geo.setDrawRange(0,Math.floor(i.full*this.density/45)*45),i.at.clearUpdateRanges(),i.at.addUpdateRange(0,d*2),i.at.needsUpdate=!0})}}const lm=new Mr(-1,1,1,-1,0,1),bc=new he;bc.setAttribute("position",new se(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));class Zi{mat;mesh;scene=new fr;constructor(t,e){this.mat=new re({uniforms:e,fragmentShader:t,vertexShader:"out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}),this.mesh=new ae(bc,this.mat),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(t,e){const n=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,lm),t.autoClear=n}}const Wn={low:{px:.85,shadow:1024,msaa:0,grass:.35,range:.55,lod:.62,tree:.6,q:0,bloom:!1,clouds:3,label:"省電力"},mid:{px:1.15,shadow:1024,msaa:2,grass:.65,range:.8,lod:.8,tree:.85,q:1,bloom:!0,clouds:2,label:"標準"},high:{px:1.6,shadow:2048,msaa:4,grass:1,range:1,lod:1,tree:1,q:2,bloom:!0,clouds:1,label:"高画質"}};class cm{r;scene=new fr;cam=new _n(58,1,.18,9e3);tier="mid";scale=1;enabled=!0;stats={calls:0,tris:0};hdr;bl=[];sh;sc=new Mr(-1,1,1,-1,1,400);ss=new fr;down;up;fin;frame=0;shNew=!0;constructor(t){this.r=new q0({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),this.r.autoClear=!1,this.r.info.autoReset=!1,this.r.setPixelRatio(1),this.scene.matrixWorldAutoUpdate=!0,this.down=new Zi("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;uniform float uF;void main(){vec3 c=vec3(0);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=min(texture(uT,vUv+vec2(x,y)*uP).rgb,vec3(24.));float k=(2.-abs(float(x)))*(2.-abs(float(y)));if(uF>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.9,2.6,l);k/=1.+l*.25;}c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{uT:{value:null},uP:{value:new jt},uF:{value:0}}),this.up=new Zi("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;void main(){vec3 c=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(uT,vUv+vec2(x,y)*uP).rgb*(2.-abs(float(x)))*(2.-abs(float(y)));gl_FragColor=vec4(c/16.*.8,1.);}",{uT:{value:null},uP:{value:new jt}}),this.up.mat.blending=hi,this.up.mat.transparent=!0,this.fin=new Zi(`precision highp float;in vec2 vUv;uniform sampler2D uT,uB;uniform float uE,uBl,uHurt,uTime,uUnder,uFade;uniform vec2 uRes;uniform vec4 uRay;
      vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 u=vUv;if(uUnder>.5)u+=vec2(sin(u.y*22.+uTime*1.7),cos(u.x*19.+uTime*1.4))*.0022;vec3 c=texture(uT,u).rgb;if(uBl>.5){c+=texture(uB,u).rgb*.10;if(uRay.w>.01){vec2 d=(uRay.xy-u)/14.;vec2 q=u;vec3 g=vec3(0);float w=1.;for(int i=0;i<14;i++){q+=d;g+=texture(uB,q).rgb*w;w*=.9;}c+=g*uRay.w*.011;}}
       c=aces(c*uE*1.12);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*c*(3.-2.*c),.16);c=pow(max(c,0.),vec3(1./2.2));vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=mix(c,vec3(.55,.03,.02),uHurt*smoothstep(.12,.55,dot(q,q)));c*=uFade;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.,1.);}`,{uT:{value:null},uB:{value:null},uE:{value:1},uBl:{value:1},uHurt:{value:0},uFade:{value:1},uTime:Rt.uTime,uUnder:Rt.uUnder,uRes:{value:new jt},uRay:{value:new ne}})}set(t,e){this.fin.mat.uniforms[t].value=e}resize(t,e){const n=Wn[this.tier],i=Math.min(window.devicePixelRatio||1,3),s=Math.min(i,n.px*Math.max(1,i>2?1.1:1)),a=Math.max(2,Math.round(t*s)),o=Math.max(2,Math.round(e*s));this.r.setSize(a,o,!1),this.cam.aspect=t/e;const l=this.scale,c=Math.round(a*l),h=Math.round(o*l);this.hdr?.dispose(),this.hdr=new nn(c,h,{type:Kn,samples:n.msaa,depthBuffer:!0}),this.bl.forEach(d=>d.dispose()),this.bl=[];let u=c>>1,f=h>>1;for(let d=0;d<5&&n.bloom;d++)this.bl.push(new nn(Math.max(2,u),Math.max(2,f),{type:Kn,depthBuffer:!1})),u>>=1,f>>=1;if(!this.sh||this.sh.width!==n.shadow){this.sh?.dispose(),this.sh?.depthTexture?.dispose(),this.sh=new nn(n.shadow,n.shadow);const d=new yo(n.shadow,n.shadow,ui);d.compareFunction=mo,d.minFilter=d.magFilter=Ge,this.sh.depthTexture=d,this.shNew=!0,Rt.uShadow.value=d}Rt.uQ.value=n.q}shadows(t,e,n){const i=Wn[this.tier],s=Rt.uSun.value,a=n*2/i.shadow,o=this.sc;o.left=o.bottom=-n,o.right=o.top=n,o.near=1,o.far=420,o.position.copy(e).addScaledVector(s,200),o.lookAt(e),o.updateMatrixWorld(),o.updateProjectionMatrix(),e.clone().applyMatrix4(o.matrixWorldInverse.copy(o.matrixWorld).invert());const l=new D(0,0,0).applyMatrix4(o.matrixWorldInverse),c=new D().setFromMatrixColumn(o.matrixWorld,0),h=new D().setFromMatrixColumn(o.matrixWorld,1);o.position.addScaledVector(c,l.x%a).addScaledVector(h,l.y%a),o.updateMatrixWorld(),o.matrixWorldInverse.copy(o.matrixWorld).invert(),Rt.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const u=[];this.r.setRenderTarget(this.sh),this.r.clear(!0,!0,!1);for(const d of t){if(!d.visible||!d.userData.depth||d.parent&&!this.shown(d.parent))continue;const g=d.geometry;d.frustumCulled&&(g.boundingSphere||g.computeBoundingSphere(),g.boundingSphere.center.clone().applyMatrix4(d.matrixWorld).distanceTo(e)>n*1.6+g.boundingSphere.radius)||u.push([d,d.parent,d.material])}for(const d of u)d[0].material=d[0].userData.depth;this.ss.matrixWorldAutoUpdate=!1,this.ss.children=u.map(d=>d[0]);const f=u.map(d=>d[0].frustumCulled);u.forEach(d=>d[0].frustumCulled=!1),this.r.render(this.ss,o),u.forEach((d,g)=>{d[0].material=d[2],d[0].frustumCulled=f[g]}),this.ss.children=[]}shown(t){for(;t;){if(!t.visible)return!1;t=t.parent}return!0}render(t,e,n,i){if(!this.enabled)return;const s=this.r,a=Wn[this.tier];s.info.reset(),Rt.uCam.value.copy(this.cam.position),this.scene.updateMatrixWorld(),this.frame++;const o=new D;this.cam.getWorldDirection(o),o.y=0,o.normalize();const l=this.tier==="high"?58:46;if((this.shNew||this.tier!=="low"||this.frame%2===0)&&(this.shNew=!1,this.shadows(t,e.clone().addScaledVector(o,l*.55),l)),s.setRenderTarget(this.hdr),s.clear(!0,!0,!1),s.render(this.scene,this.cam),a.bloom){const f=this.down.mat.uniforms,d=this.up.mat.uniforms;let g=this.hdr;this.bl.forEach((v,m)=>{f.uT.value=g.texture,f.uP.value.set(1/g.width,1/g.height),f.uF.value=m?0:1,this.down.render(s,v),g=v});for(let v=this.bl.length-1;v>0;v--)d.uT.value=this.bl[v].texture,d.uP.value.set(1/this.bl[v].width,1/this.bl[v].height),this.up.render(s,this.bl[v-1])}const c=this.fin.mat.uniforms;c.uT.value=this.hdr.texture,c.uB.value=this.bl[0]?.texture??null,c.uBl.value=a.bloom?1:0;const h=Rt.uSun.value.clone().multiplyScalar(4e3).add(this.cam.position).project(this.cam),u=o.copy(Rt.uSun.value).dot(new D(0,0,-1).applyQuaternion(this.cam.quaternion));c.uRay.value.set(h.x*.5+.5,h.y*.5+.5,0,a.q>1?Math.max(0,Math.min(1,(u-.35)*2))*i:0),this.fin.render(s,null),this.stats.calls=s.info.render.calls,this.stats.tris=s.info.render.triangles}}async function hm(r,t){const e=async l=>{const c=new Image;return c.src=t(l),await c.decode(),c},[n,i,s]=await Promise.all(["ground_albedo.webp","ground_normal.webp","leaves.webp"].map(e)),a=(l,c)=>{const u=l.height/512,f=document.createElement("canvas");f.width=512,f.height=512*u;const d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(l,0,0);const g=new vo(new Uint8Array(d.getImageData(0,0,512,512*u).data.buffer),512,512,u);return g.format=tn,g.colorSpace=c?Qe:Xn,g.wrapS=g.wrapT=ns,g.generateMipmaps=!0,g.minFilter=yn,g.magFilter=Ge,g.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),g.needsUpdate=!0,g};Rt.uAlb.value=a(n,!0),Rt.uNrm.value=a(i,!1);const o=new We(s);o.colorSpace=Qe,o.premultiplyAlpha=!1,o.generateMipmaps=!0,o.minFilter=yn,o.anisotropy=2,o.needsUpdate=!0,Rt.uLeaf.value=o}const um=`
const vec3 BR=vec3(5.802,13.558,33.1)*1e-6;const float BM=4.4e-6;const float RE=6371e3,RA=6431e3;
vec2 dens(float h){return exp(-max(h,0.)/vec2(8000.,1200.));}
float hit(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,D=b*b-c;return D<0.?-1.:-b+sqrt(D);}
vec3 trans(vec3 p,vec3 s){float t=hit(p,s,RA)/6.;vec2 o=vec2(0);for(int i=0;i<6;i++)o+=dens(length(p+s*t*(float(i)+.5))-RE)*t;float b=dot(p,s);float g=(b<0.&&dot(p,p)-b*b<RE*RE)?0.:1.;return g*exp(-BR*o.x*vec3(1.,1.12,1.)-BM*1.1*o.y);}
vec3 scatter(vec3 d,vec3 s){vec3 o=vec3(0,RE+150.,0);d.y=max(d.y,-.0);d=normalize(d);float t=hit(o,d,RA);float mu=dot(d,s);float pr=.0597*(1.+mu*mu);float g=.78;float pm=.1194*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
 vec2 od=vec2(0);vec3 r=vec3(0),m=vec3(0),ms=vec3(0);float a=0.;for(int i=0;i<18;i++){float b=t*pow(float(i+1)/18.,2.2);float ds=b-a;vec3 p=o+d*(a+b)*.5;a=b;vec2 e=dens(length(p)-RE)*ds;od+=e;vec3 T=exp(-BR*od.x*vec3(1.,1.1,1.)-BM*1.1*od.y);vec3 L=trans(p,s);r+=e.x*T*L;m+=e.y*T*L;ms+=e.x*T*(.3*L+.7*trans(vec3(0,RE+9000.,0),normalize(s+vec3(0,.06,0))));}
 return 12.6*(r*BR*pr+m*BM*pm+ms*BR*.055);}`;class fm{constructor(t){this.r=t;const e={type:Kn,depthBuffer:!1};this.lut=new nn(256,128,{...e,wrapS:ns}),Rt.uSky.value=this.lut.texture,this.pass=new Zi(we+um+`in vec2 vUv;uniform vec3 uRealSun;void main(){float e=vUv.y*2.-1.;e=sign(e)*e*e*PI*.5;float a=(vUv.x-.5)*2.*PI;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=scatter(d,uRealSun);
      c+=uNight*(vec3(.012,.020,.042)*(1.-.45*sat(d.y))+vec3(.05,.06,.08)*pow(sat(dot(d,uSun)),40.));if(d.y<0.)c*=mix(1.,.45,sat(-d.y*3.));gl_FragColor=vec4(c,1.);}`,Te({uRealSun:{value:this.realSun}})),this.makeNoise(),this.cloudRT=[0,1,2].map(()=>new nn(this.csize,this.csize,e)),Rt.uCloud.value=this.cloudRT[0].texture,Rt.uCloudB.value=this.cloudRT[1].texture,this.cloudPass=new Zi(we+`in vec2 vUv;
      float cd(vec3 p,bool hi){float h=(p.y-1100.)/1700.;if(h<0.||h>1.)return 0.;vec3 q=p*1.1e-4+vec3(uWind.x,0,uWind.y)*uTime*8.8e-6;float n=texture(uNoise3,vec3(q.x,.35+h*.12,q.z)).r;float cv=1.-uCover+.05*vn(q.xz*1.7);n=(n-cv)/(1.-cv)*1.7;
       n*=smoothstep(0.,.09,h)*smoothstep(1.,.25,h);n-=h*.12;if(n<=0.)return 0.;float w=texture(uNoise3,p*vec3(6.3e-4,8e-4,6.3e-4)+q*.3).g;n-=(1.-w)*.36*(1.-n*.5);if(hi&&n>0.)n-=(1.-texture(uNoise3,p*2.6e-3).g)*.17;return max(n,0.)*.032;}
      void main(){vec2 q=(vUv*2.-1.);float r=length(q);if(r>1.02){gl_FragColor=vec4(0,0,0,1);return;}float el=(1.-r);el=el*el*.9+.012;float y=sin(el*PI*.5);vec2 c=q/max(r,1e-4)*sqrt(1.-y*y);vec3 d=vec3(c.x,y,c.y);
       float a=1000./y,b=min(2800./y,a+9000.);a=1100./y;int N=44;float ds=(b-a)/float(N);float t=a+ds*h21(gl_FragCoord.xy);float T=1.;vec3 L=vec3(0);float mu=dot(d,uSun);float ph=mix(.35+.0,1.,0.)+1.5*pow(sat(mu*.5+.5),14.)+3.*pow(sat(mu),90.);
       for(int i=0;i<N;i++){vec3 p=d*t;float k=cd(p,true);if(k>0.){float o=0.;float ls=45.;vec3 lp=p;for(int j=0;j<5;j++){lp+=uSun*ls;o+=cd(lp,false)*ls;ls*=1.8;}float h=(p.y-1100.)/1700.;float be=max(exp(-o),.45*exp(-o*.16))*(1.-.6*exp(-k*180.));
         vec3 s=uCSun*be*ph*.95+mix(uAmbHor*.8,uAmbUp*1.2,h)*.95+uAmbDn*.35*(1.-h);float tr=exp(-k*ds);L+=T*(1.-tr)*s;T*=tr;if(T<.02)break;}t+=ds;}
       float f=smoothstep(.0,.16,y);L=mix(skyCol(d)*(1.-T),L,mix(.25,1.,f));gl_FragColor=vec4(L,mix(1.,T,smoothstep(.0,.05,y)));}`,Te()),this.tsRT=new nn(1024,1024,{depthBuffer:!1}),Rt.uTShadow.value=this.tsRT.texture,this.tsPass=new Zi(we+"in vec2 vUv;float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}void main(){vec2 p=vUv*4096.-2048.;float h=hl(p)+2.5;vec3 s=uSun;float l=length(s.xz);vec2 d=s.xz/max(l,1e-3);float k=s.y/max(l,1e-3);float r=1.,t=10.;for(int i=0;i<56;i++){float y=h+k*t-hl(p+d*t);r=min(r,.5+y/(t*.035+1.5)*.5);if(r<0.)break;t*=1.085;t+=2.;if(h+k*t>1100.)break;}gl_FragColor=vec4(smoothstep(0.,1.,r));}",Te()),this.dome=new ae(new wo(8e3,24,16),new re({side:Ke,depthWrite:!1,uniforms:Te({uRealSun:{value:this.realSun}}),vertexShader:"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:we+`in vec3 vD;uniform sampler2D uCloud,uCloudB;uniform vec3 uRealSun;
      void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);float up=smoothstep(0.,.12,d.y);
       if(uNight>.01&&d.y>0.){vec3 q=d*170.;vec3 i=floor(q);float n=h21(i.xy+i.z*71.);vec3 o=fract(q)-.5;float st=step(.985,n)*smoothstep(.28,.0,length(o))*(.6+.4*sin(uTime*2.+n*900.));float mw=pow(sat(1.-abs(dot(d,normalize(vec3(.5,.35,-.8))))*2.6),2.)*(.4+.6*vn(d.xz*9.));c+=uNight*up*(st*(.4+2.*fract(n*77.))*vec3(.8,.9,1.)+mw*vec3(.03,.035,.05));
        float m=dot(d,uSun);c+=uNight*smoothstep(.99970,.99982,m)*vec3(2.2,2.3,2.4)*(.75+.25*vn(d.xy*300.));}
       float sd=dot(d,uRealSun);c+=uSunCol*(1.-uNight)*(smoothstep(.99993,.99997,sd)*40.+.14*pow(sat(sd),900.));
       if(d.y>.005){float el=asin(d.y)/(PI*.5);float r=1.-sqrt(max(el-.012,0.)/.9);vec2 u=normalize(d.xz+1e-5)*r*.5+.5;vec4 k=mix(texture(uCloud,u),texture(uCloudB,u),uCloudMix);k=mix(vec4(0,0,0,1),k,smoothstep(.03,.12,d.y));c=c*k.a+k.rgb;}
       if(uUnder>.5)c=vec3(.012,.085,.11)*(uAmbUp.g+uSunCol.g*.25)*1.4;gl_FragColor=vec4(min(c,vec3(60.)),1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5}r;hour=8.2;moon=!1;exposure=1;lut;pass;lastSun=new D;realSun=new D;cloudRT;cloudPass;slice=0;first=!0;cur=0;slices=64;csize=768;dome;tsRT;tsPass;lastTS=new D;makeNoise(){const e=new Uint8Array(524288),n=[],i=(l,c)=>{const h=new Float32Array(l*l*l*3);let u=c;for(let f=0;f<h.length;f++)u=u*16807%2147483647,h[f]=u/2147483647;return h},s=[4,8,16];s.forEach((l,c)=>n.push(i(l,1234+c*77)));const a=(l,c,h,u)=>{const f=s[u],d=n[u];l*=f,c*=f,h*=f;const g=l|0,v=c|0,m=h|0;let p=9;for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let _=-1;_<2;_++){const w=((g+x+f)%f*f*f+(v+y+f)%f*f+(m+_+f)%f)*3,b=g+x+d[w]-l,T=v+y+d[w+1]-c,C=m+_+d[w+2]-h;p=Math.min(p,b*b+T*T+C*C)}return 1-Math.min(1,Math.sqrt(p))};for(let l=0,c=0;l<64;l++)for(let h=0;h<64;h++)for(let u=0;u<64;u++,c+=2){const f=a(u/64,h/64,l/64,0),d=a(u/64,h/64,l/64,1),g=a(u/64,h/64,l/64,2);e[c]=Tt(f*.72+d*.24+g*.1)*255,e[c+1]=Tt(d*.55+g*.55+.08)*255}const o=new nc(e,64,64,64);o.format=vr,o.type=Cn,o.minFilter=o.magFilter=Ge,o.wrapS=o.wrapT=o.wrapR=ns,o.unpackAlignment=1,o.needsUpdate=!0,Rt.uNoise3.value=o}renderSlice(t,e){const n=this.csize/this.slices;t.scissorTest=!0,t.scissor.set(0,e*n,this.csize,n),this.cloudPass.render(this.r,t),t.scissorTest=!1}*prewarm(){this.update(0,!0);for(let t=0;t<this.slices;t++)this.renderSlice(this.cloudRT[0],t),t%8===7&&(yield t/this.slices);this.cur=0,Rt.uCloud.value=this.cloudRT[0].texture,Rt.uCloudB.value=this.cloudRT[0].texture}update(t,e=!1){this.hour=(this.hour+t+24)%24;const n=(this.hour-6)/12*Math.PI,i=this.realSun.set(Math.cos(n),Math.sin(n)*.92,.42+.1*Math.sin(n)).normalize(),s=Ee(.02,-.12,i.y);this.moon=i.y<-.07;const a=this.moon?new D(-i.x,Math.max(.22,-i.y),.45).normalize():i;if(Rt.uNight.value=s,Rt.uSun.value.copy(a),!e&&this.lastSun.distanceTo(i)<.0025)return;this.lastSun.copy(i);const o=Math.asin(i.y),l=[.1,.24,.56].map(p=>Math.exp(-p*.95/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)))),c=Ee(-.05,.05,i.y),h=.16*Ee(-.07,-.2,i.y);this.moon?Rt.uSunCol.value.setRGB(.55*h,.72*h,1.05*h):Rt.uSunCol.value.setRGB(4.6*l[0]*c,4.6*l[1]*c,4.6*l[2]*c);{const p=.42/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)),x=4.6*Ee(-.09,.02,i.y);this.moon?Rt.uCSun.value.copy(Rt.uSunCol.value):Rt.uCSun.value.setRGB(x*Math.exp(-.1*p),x*Math.exp(-.24*p),x*Math.exp(-.56*p))}const u=Ee(-.16,.5,i.y),f=Ee(.4,.02,Math.abs(i.y))*Ee(-.2,0,i.y),d=[zt(.016,.37,u),zt(.028,.53,u),zt(.06,.84,u)],g=[zt(.018,.55,u)+.22*f,zt(.026,.66,u)+.08*f,zt(.045,.82,u)];Rt.uAmbUp.value.setRGB(d[0],d[1],d[2]),Rt.uAmbHor.value.setRGB(g[0]*.8,g[1]*.8,g[2]*.8);const v=Rt.uSunCol.value,m=Math.max(a.y,0);Rt.uAmbDn.value.setRGB((v.r*m+d[0])*.13,(v.g*m+d[1])*.13,(v.b*m+d[2])*.07),this.exposure=zt(5.2,1,Ee(-.16,.12,i.y)),this.pass.render(this.r,this.lut),(e||this.lastTS.distanceTo(a)>.006)&&(this.lastTS.copy(a),this.tsPass.render(this.r,this.tsRT))}redraw(){for(const t of this.prewarm());this.slice=0,this.first=!0}stepClouds(){const t=this.cur,e=(t+1)%3,n=(t+2)%3;this.renderSlice(this.cloudRT[e],this.slice),Rt.uCloud.value=this.cloudRT[this.first?t:n].texture,Rt.uCloudB.value=this.cloudRT[t].texture,Rt.uCloudMix.value=(this.slice+1)/this.slices,++this.slice>=this.slices&&(this.slice=0,this.cur=e,this.first=!1)}}class Tn{constructor(t){this.col=t}col;p=[];n=[];c=[];ix=[];add(t,e,n,i,s=0){const a=this.p.length/3,o=t.getAttribute("position"),l=t.getAttribute("normal"),c=new D,h=new Xt().getNormalMatrix(e);for(let f=0;f<o.count;f++)c.fromBufferAttribute(o,f).applyMatrix4(e),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(l,f).applyMatrix3(h).normalize(),this.n.push(c.x,c.y,c.z),this.c.push(n.r,n.g,n.b,i+s*10);const u=t.index;if(u)for(let f=0;f<u.count;f++)this.ix.push(a+u.getX(f));else for(let f=0;f<o.count;f++)this.ix.push(a+f)}box(t,e,n,i,s,a,o=0,l={}){const c=new Ai(i,s,a,3,3,3),h=c.getAttribute("position"),u=l.wear??.05,f=Math.min(u+.02,i/4,s/4,a/4),d=new D,g=new D;for(let v=0;v<h.count;v++){d.fromBufferAttribute(h,v);const m=[i,s,a].map((y,_)=>Math.abs(Math.abs(d.getComponent(_))-y/2)<1e-4?1:0),p=m[0]+m[1]+m[2];g.copy(d);for(let y=0;y<3;y++){const _=[i,s,a][y]/2;m[y]?p>1&&g.setComponent(y,Math.sign(d.getComponent(y))*(_-f*(p>2?.55:.35))):g.setComponent(y,Math.sign(d.getComponent(y))*(_-f))}const x=Jt((t+d.x)*53,(n+d.z)*41,(e+d.y)*37)-.5;g.multiplyScalar(1+x*u*.5/Math.max(i,s,a)),h.setXYZ(v,g.x,g.y,g.z)}c.computeVertexNormals(),this.smooth(c),this.add(c,new qt().makeRotationFromEuler(new sn(l.rx??0,o,l.rz??0,"YXZ")).setPosition(t,e,n),new Wt(l.col??16777215),l.layer??1,l.emit),l.solid!==!1&&this.col.push({x:t,y:e,z:n,hx:i/2,hy:s/2,hz:a/2,c:Math.cos(o),s:Math.sin(o),kind:0,climb:l.climb??!0})}smooth(t){const e=t.getAttribute("position"),n=t.getAttribute("normal"),i=new Map;for(let s=0;s<e.count;s++){const a=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,o=i.get(a)??[0,0,0];o[0]+=n.getX(s),o[1]+=n.getY(s),o[2]+=n.getZ(s),i.set(a,o)}for(let s=0;s<e.count;s++){const a=i.get(`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`),o=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(s,a[0]/o,a[1]/o,a[2]/o)}}cyl(t,e,n,i,s,a,o={}){const l=o.sides??24,c=new li(s,i,a,l,5),h=c.getAttribute("position");for(let f=0;f<h.count;f++){let d=h.getX(f),g=h.getY(f),v=h.getZ(f);const m=Math.atan2(v,d),p=o.flute?1-o.flute*(.5+.5*Math.cos(m*l/2)):1;o.broken&&g>a/2-.01&&(g-=(.5+.5*Math.sin(m*2+t))*i*1.3+Jt(m*9,t)*i*.4),h.setXYZ(f,d*p,g,v*p)}c.computeVertexNormals();const u=c.getAttribute("normal");for(let f=0;f<=5;f++){const d=f*(l+1),g=d+l,v=u.getX(d)+u.getX(g),m=u.getY(d)+u.getY(g),p=u.getZ(d)+u.getZ(g),x=Math.hypot(v,m,p)||1;u.setXYZ(d,v/x,m/x,p/x),u.setXYZ(g,v/x,m/x,p/x)}this.add(c,new qt().makeRotationFromEuler(new sn(o.rx??0,o.yaw??0,o.rz??0,"YXZ")).setPosition(t,e,n),new Wt(o.col??16777215),o.layer??1,o.emit),o.solid!==!1&&!o.rx&&!o.rz&&this.col.push({x:t,y:e-(o.broken?i*.4:0),z:n,hx:Math.max(i,s),hy:a/2,hz:0,c:1,s:0,kind:1,climb:o.climb??!0})}mesh(){const t=new he;t.setAttribute("position",new Pt(this.p,3)),t.setAttribute("normal",new Pt(this.n,3)),t.setAttribute("aC",new Pt(this.c,4)),t.setIndex(this.ix);const e=new ae(t,mm());return e.userData.depth=gm(),e}}let dm,pm;const mm=()=>dm??=new re({side:xe,uniforms:Te(),vertexShader:"in vec4 aC;out vec3 vW,vN,vL,vM;out vec4 vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=position;vM=normal;vN=normalize(mat3(modelMatrix)*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:we+fi+`in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);vec3 a,n;float h;
   if(L>7.5){vec3 c=lit(vC.rgb*.6,N,normalize(uCam-vW),.32,.9,.9,vW,0.);c+=vC.rgb*em*.8;gl_FragColor=vec4(fog(c,vW),1.);return;}
   triplanar(L,vL,normalize(vM),L<1.5?.45:L>6.5?1.2:.8,a,n,h);n=n*(L<1.5?.6:.8);float g=H(vW.xz);float moss=L<1.5?smoothstep(.55,.8,vn(vW.xz*.9+vW.y)*.6+vn(vW.xz*3.+vW.y*2.)*.25+N.y*.28)*.55:0.;a*=vC.rgb*(L<1.5?1.9:1.);a=mix(a,vec3(.075,.095,.03)*(.6+h),moss);a*=mix(vec3(.62,.58,.5),vec3(1),smoothstep(0.,.8,vW.y-g));
   vec3 M=normalize(N+n);vec3 c=lit(a,M,normalize(uCam-vW),L>6.5?.95:.82,0.,(.45+.55*h)*mix(.55,1.,smoothstep(-.1,.7,vW.y-g)),vW,L>6.5?.25:0.);c+=vC.rgb*em*2.5;gl_FragColor=vec4(fog(c,vW),1.);}`}),gm=()=>pm??=new re({side:xe,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});function wc(r,t=3){const e=new yr(1,t),n=e.getAttribute("position"),i=pr(r),s=Array.from({length:11},()=>({v:new D(i()-.5,i()-.5,i()-.5).normalize(),d:.62+i()*.3})),a=new D,o=new Map,l=[],c=[];for(let u=0;u<n.count;u++){a.fromBufferAttribute(n,u);const f=`${a.x.toFixed(4)},${a.y.toFixed(4)},${a.z.toFixed(4)}`;let d=o.get(f);if(d===void 0){for(const g of s){const v=a.dot(g.v)-g.d;v>0&&a.addScaledVector(g.v,-v*.92)}a.multiplyScalar(1+(Jt(a.x*90,a.y*90,a.z*90)-.5)*.035),d=l.length/3,o.set(f,d),l.push(a.x,a.y*.8,a.z)}c.push(d)}const h=new he;return h.setAttribute("position",new Pt(l,3)),h.setIndex(c),h.computeVertexNormals(),h}class Fl{all=[];grid=new Map;seal(){this.grid.clear();for(const t of this.all){const e=Math.hypot(t.hx,t.hz)+2;for(let n=Math.floor((t.x-e)/8);n<=Math.floor((t.x+e)/8);n++)for(let i=Math.floor((t.z-e)/8);i<=Math.floor((t.z+e)/8);i++){const s=(n+256)*512+i+256;(this.grid.get(s)??this.grid.set(s,[]).get(s)).push(t)}}}at(t,e){return this.grid.get((Math.floor(t/8)+256)*512+Math.floor(e/8)+256)}static dist(t,e,n,i){const s=e-t.x,a=Math.abs(n-t.y)-t.hy,o=i-t.z;let l,c;return t.kind?(l=Math.hypot(s,o)-t.hx,c=-1e9):(l=Math.abs(s*t.c-o*t.s)-t.hx,c=Math.abs(s*t.s+o*t.c)-t.hz),Math.hypot(Math.max(l,0),Math.max(c,0),Math.max(a,0))+Math.min(Math.max(l,c,a),0)}}const vm={kure:{name:"石くれ",hp:46,r:.5,h:.9,dmg:10,speed:3.7,xp:12,shard:1,poise:1,scale:1,sight:17},bannin:{name:"石の番人",hp:165,r:.7,h:2.3,dmg:22,speed:2.5,xp:36,shard:4,poise:60,scale:1,sight:19},kazakiri:{name:"風切り",hp:54,r:.55,h:2.5,dmg:13,speed:3.2,xp:22,shard:2,poise:1,scale:1,sight:23},king:{name:"石の王 ガルド",hp:3e3,r:1.7,h:5.6,dmg:28,speed:2.9,xp:320,shard:40,poise:420,scale:2.45,sight:24}},Ec=9,Tc=`in vec4 aC;in float aP;uniform mat4 uP[${Ec}];`,Ac="vec4 w=uP[int(aP+.5)]*vec4(position,1.);",xm=(r,t)=>new re({side:xe,uniforms:Te({uFx:r,uP:t}),vertexShader:Tc+`out vec3 vW,vN,vL,vM;out vec4 vC;void main(){${Ac}vW=w.xyz;vL=position*1.3;vM=normal;vN=normalize(mat3(uP[int(aP+.5)])*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:we+fi+`uniform vec4 uFx;in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);
   if(L>7.5){vec3 b=mix(vC.rgb,vec3(1.,.16,.05),uFx.y);b=mix(b,vec3(.18,.2,.24),uFx.z);gl_FragColor=vec4(fog(b*(.9+.35*sin(uTime*3.+vL.y*4.)+uFx.y*4.+uFx.x*4.)*2.2,vW),1.);return;}
   vec3 a,n;float h;triplanar(L,vL,normalize(vM),.7,a,n,h);float ms=smoothstep(.5,.75,vn(vL.xz*2.3+vL.y)*.55+vM.y*.42);a*=vC.rgb*1.9;a=mix(a,vec3(.06,.085,.028)*(.6+h),ms*.8);
   vec3 c=lit(a,normalize(N+n*.75),normalize(uCam-vW),.8,0.,(.5+.5*h)*mix(.5,1.,smoothstep(-.1,.7,vW.y-H(vW.xz))),vW,0.);c+=(c*1.6+vec3(.2,.18,.15))*uFx.x+vec3(.9,.12,.02)*uFx.y*.10;gl_FragColor=vec4(fog(c,vW),1.);}`}),_m=r=>new re({side:xe,uniforms:{uP:r},vertexShader:Tc+`void main(){${Ac}gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),ua=12170148,Pn=9275516,zl=5824704,kl=new Map;function ym(r){const t=kl.get(r);if(t)return t;const e=new Tn([]),n=[],i=new qt,s=(c,h)=>{for(h();n.length<e.p.length/3;)n.push(c)},a=(c,h,u,f,d,g,v,m=ua,p=1,x=0,y=2)=>e.add(wc(c,y),i.compose(new D(h,u,f),new un().setFromEuler(new sn(0,c,0)),new D(d,g,v)),new Wt(m),p,x),o=(c,h,u,f)=>a(5,c,h,u,f,f,f,zl,8,1,1);if(r==="kure"){s(0,()=>{a(3,0,0,0,.46,.42,.5),a(8,.2,.26,-.12,.24,.24,.26,Pn),a(9,-.22,.2,.02,.2,.26,.2),o(.13,.08,.41,.075),o(-.13,.08,.41,.075),o(0,.3,-.05,.16)});for(let c=0;c<4;c++)s(1+c,()=>{a(11+c,0,-.14,0,.13,.2,.14,Pn),a(21+c,0,-.32,.03,.12,.1,.16)})}else if(r==="kazakiri"){s(0,()=>{a(4,0,0,0,.3,.42,.3),o(0,.02,.2,.2),a(14,0,.42,-.04,.16,.3,.16,Pn),a(15,0,-.44,0,.13,.3,.13,Pn)});for(let c=0;c<3;c++)s(1+c,()=>{e.box(0,0,.72,.09,.52,.62,0,{col:14209732,solid:!1,rx:.5,wear:.06}),e.box(0,.05,1.08,.05,.3,.3,0,{col:Pn,solid:!1,rx:.8,wear:.05}),o(0,0,.66,.07)})}else{const c=r==="king";s(0,()=>{a(2,0,0,0,.36,.3,.3,Pn)}),s(1,()=>{a(1,0,.12,0,.62,.52,.44),a(7,0,-.2,.02,.4,.3,.32,Pn),o(0,.1,.36,c?.2:.17),a(12,.44,.44,-.06,.3,.24,.3),a(13,-.44,.44,-.06,.32,.26,.3)}),s(2,()=>{if(e.box(0,.1,.02,.36,.36,.36,0,{col:ua,solid:!1,wear:.12}),e.box(0,.27,.05,.42,.1,.44,0,{col:Pn,solid:!1,wear:.06}),o(.085,.1,.19,.045),o(-.085,.1,.19,.045),c)for(let h=0;h<7;h++){const u=h/7*6.283;e.cyl(Math.sin(u)*.2,.46+h%2*.05,Math.cos(u)*.2,.05,0,.34+h%2*.12,{col:zl,layer:8,emit:1,sides:5,solid:!1,rx:.32*Math.cos(u),rz:-.32*Math.sin(u)})}});for(const[h,u]of[[3,1],[5,-1]])s(h,()=>{a(16+h,0,-.24,0,.2,.34,.2,Pn),c&&e.cyl(.04*u,.24,0,.26,.24,.42,{col:14209732,flute:.07,sides:20,solid:!1,rz:-.35*u})}),s(h+1,()=>{a(26+h,0,-.26,.02,.27,.4,.27),a(36+h,0,-.62,.06,.3,.26,.32,ua),c&&o(0,-.3,.2,.1)});for(const[h,u]of[[7,1],[8,-1]])s(h,()=>{a(41+h,0,-.26,0,.21,.34,.22,Pn),a(51+h,.02*u,-.72,.04,.24,.3,.3)})}const l=new he;return l.setAttribute("position",new Pt(e.p,3)),l.setAttribute("normal",new Pt(e.n,3)),l.setAttribute("aC",new Pt(e.c,4)),l.setAttribute("aP",new Pt(n,1)),l.setIndex(e.ix),l.computeBoundingSphere(),kl.set(r,l),l}const Mm={kure:[[-1,0,.52,0],[0,.3,-.12,.28],[0,-.3,-.12,.28],[0,.3,-.12,-.28],[0,-.3,-.12,-.28]],kazakiri:[[-1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],man:[[-1,0,.98,0],[0,0,.5,0],[1,0,.62,.06],[1,.62,.3,0],[3,0,-.5,0],[1,-.62,.3,0],[5,0,-.5,0],[0,.24,-.02,0],[0,-.24,-.02,0]]},lr={leap:[.62,.36,.95],slam:[.95,.22,1.15],sweep:[.75,.3,1],shot:[.9,.1,1.5],stomp:[1.15,.2,1.25],throw:[1,.2,1.1],call:[1.3,.3,1]};class fa{constructor(t,e,n,i,s){this.kind=t,this.w=i,this.lv=s,this.s=vm[t],this.hp=this.maxHp=Math.round(this.s.hp*(t==="king"?1:1+.26*(s-1))),this.home=new D(e,i.d.height(e,n),n),this.pos.copy(this.home),t==="king"&&(this.state="sleep");const a={value:this.mats};this.mesh=new ae(ym(t),xm(this.fx,a)),this.mesh.frustumCulled=!1,this.mesh.userData.depth=_m(a);const o=Mm[t==="kure"?"kure":t==="kazakiri"?"kazakiri":"man"],l=new Be;this.nodes.push(l),o.forEach(([c,h,u,f])=>{const d=new Be;d.position.set(h,u,f),(c<0?l:this.nodes[c+1]).add(d),this.nodes.push(d)}),this.pose(.016)}kind;w;lv;s;pos=new D;vel=new D;yaw=Math.random()*6;hp;maxHp;state="idle";t=0;move="slam";done=!1;cool=.6+Math.random();poise=0;flash=0;glow=0;phase=1;calls=0;firm=0;speedK=1;engaged=!1;home;gone=!1;combo=0;mesh;nodes=[];fx={value:new ne};mats=Array.from({length:Ec},()=>new qt);walk=Math.random()*9;wander=0;side=Math.random()<.5?1:-1;scat=[];spin=0;T=0;r=new Array(20).fill(0);n=[0,1,0];get dmg(){return this.s.dmg*(this.kind==="king"?1:1+.16*(this.lv-1))}get alive(){return this.state!=="dead"}center(t){return t.set(this.pos.x,this.pos.y+(this.kind==="kazakiri"?1.7:this.kind==="kure"?.5:this.s.h*.55),this.pos.z)}set(t){this.state=t,this.t=0,this.done=!1}begin(t){this.move=t,this.set("wind")}go(t,e,n){const i=this.pos.x+t*n,s=this.pos.z+e*n,a=this.w.d;if(a.water(i,s)>a.height(i,s)+.3||a.normal(i,s,this.n)[1]<.72&&this.kind!=="kazakiri")return;const o=this.kind==="king"?1.2:.7;if(this.kind!=="king"&&this.w.solid(i,this.pos.y+o,s)<this.s.r*.6){const l=this.w.grad(i,this.pos.y+o,s,Ol);this.pos.x+=(t*.3-l.x*Math.min(0,t*l.x+e*l.z))*n,this.pos.z+=(e*.3-l.z*Math.min(0,t*l.x+e*l.z))*n;return}this.pos.x=i,this.pos.z=s,this.walk+=Math.hypot(t,e)*n}face(t,e,n){this.yaw=Se(this.yaw+Se(t-this.yaw)*(1-Math.exp(-e*n)))}roam(t,e,n){const i=this.s,s=e.x-this.pos.x,a=e.z-this.pos.z,o=Math.hypot(s,a)||1,l=Math.atan2(s,a);if(this.state==="idle"){if((this.wander-=t)<-3&&(this.wander=2+Math.random()*3),this.wander>0){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z;Math.hypot(c,h)>6?this.face(Math.atan2(c,h),3,t):this.yaw+=Math.sin(this.T*.7+this.walk)*t*.8,this.go(Math.sin(this.yaw)*i.speed*.25,Math.cos(this.yaw)*i.speed*.25,t)}}else if(this.state==="back"){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z,u=Math.hypot(c,h);this.face(Math.atan2(c,h),5,t),this.go(c/(u||1)*i.speed,h/(u||1)*i.speed,t),this.hp=Math.min(this.maxHp,this.hp+this.maxHp*.25*t),(u<2||this.t>12)&&(this.t>12&&this.pos.copy(this.home),this.set(this.kind==="king"?"sleep":"idle"))}else if(this.state==="chase"&&n){this.face(l,7,t);const c=i.speed*this.speedK,h=this.kind==="kazakiri"?10:this.kind==="kure"?2.7:this.kind==="king"?3.4:1.9;let u=o>h+.5?1:o<h-1?-.6:0;const f=this.kind==="king"?.25:.5;this.cool>0&&o<h+4&&(u*=.4,this.go(a/o*this.side*c*f,-s/o*this.side*c*f,t),Math.random()<t*.3&&(this.side*=-1)),this.go(s/o*c*u,a/o*c*u,t)}}ground(t){const e=this.pos,n=this.w.down(e.x,e.y+1.4,e.z,4)??this.w.d.height(e.x,e.z);e.y=Kt(e.y,n,16,t)}pose(t){this.T+=t,this.firm-=t;const e=this.nodes,n=e[0],i=this.kind,s=this.state,a=this.s.scale,o=this.r,l=lr[this.move],c=s==="wind"?Tt(this.t/(l[0]/this.speedK)):s==="hit"?1:0,h=s==="hit"?Ee(0,.8,this.t/l[1]):s==="rest"?1-Ee(.25,.8,this.t/l[2]):0,u=c*(1-h);this.flash=Math.max(0,this.flash-t*6),this.glow=Kt(this.glow,s==="wind"?.25+c*.75:s==="hit"?1:0,12,t),this.fx.value.set(this.flash,this.glow,Kt(this.fx.value.z,s==="stun"||s==="sleep"?1:0,8,t),0),n.position.copy(this.pos),n.rotation.set(0,this.yaw,0),n.scale.setScalar(a);const f=Math.sin(this.walk*(i==="kure"?3.4:i==="king"?1:2.1)),d=Math.cos(this.walk*(i==="kure"?3.4:i==="king"?1:2.1)),g=Math.sin(this.T*1.8),v=s==="stun"?1:0,m=s==="flinch"?1-Tt(this.t/.35):0,p=new Array(20).fill(0);if(i==="kure"){const y=s==="hit"?Math.sin(Tt(this.t/l[1])*Math.PI)*.75:0;p[0]=-u*.16+g*.012+Math.abs(f)*.04-v*.25+y,p[1]=-u*.4+(s==="hit"?.5:0)-m*.6,p[2]=v*.5+f*.05;for(let _=0;_<4;_++)p[3+_]=(_%3?f:-f)*.55-(s==="hit"?.9*(_<2?1:-1):0);this.mix(p,22,t),e[1].position.y=.52+o[0],e[1].rotation.set(o[1],0,o[2]);for(let _=0;_<4;_++)e[2+_].rotation.set(o[3+_],0,(_%2?-1:1)*.16)}else if(i==="kazakiri"){this.spin+=t*(1.6+this.glow*13)*(1-v*.9),p[0]=1.75+g*.16-v*1.15+m*.2,p[1]=u*-.3+m*-.5+v*.6,p[2]=1-u*.35+h*.5,this.mix(p,9,t),e[1].position.y=o[0],e[1].rotation.set(o[1],0,0);for(let y=0;y<3;y++)e[2+y].rotation.set(0,this.spin+y*Math.PI*2/3,0),e[2+y].scale.setScalar(Tt(o[2],.4,1.6))}else{const y=this.move,_=y==="slam"||y==="call"?1:0,w=y==="sweep"||y==="throw"?1:0,b=y==="stomp"?1:0,T=s==="sleep"?1:0;p[0]=Math.abs(d)*.05-.05-v*.38-T*.5-h*_*.22+u*b*.04,p[1]=.06+g*.02-u*_*.35+h*_*.95+v*.6+T*.75-m*.35-u*b*.15+h*b*.3,p[2]=f*.1-u*w*.95+h*w*1.1,p[3]=v*.5+T*.5-h*.2,p[4]=f*.45-u*_*2.7-h*_*1.15+u*w*.2-h*w*.6+u*b*-.5,p[5]=-f*.45-u*_*2.7-h*_*1.15-u*w*.9-h*w*1.45+u*b*-.5,p[6]=.14+u*_*.15+u*b*.9,p[7]=.14+u*_*.15+u*w*1.25+h*w*.1+u*b*.9,p[8]=-.35-u*.5+h*.3,p[9]=-.35-u*.4+h*.3,p[10]=-f*.5-v*.5-T*1.1-u*b*1.15,p[11]=f*.5+v*.3+T*.3+h*_*.3,this.mix(p,s==="hit"?26:11,t),e[1].position.y=.98+o[0],e[1].rotation.set(o[1]*.35,o[2]*.4,0,"YXZ"),e[2].rotation.set(o[1]*.65,o[2]*.6,0,"YXZ"),e[3].rotation.set(-o[1]*.6+o[3],-o[2]*.6,0,"YXZ"),e[4].rotation.set(o[4],0,o[6]),e[6].rotation.set(o[5],0,-o[7]),e[5].rotation.set(o[8],0,0),e[7].rotation.set(o[9],0,0),e[8].rotation.set(o[10]-o[1]*.35,0,.04),e[9].rotation.set(o[11]-o[1]*.35,0,-.04)}n.updateMatrixWorld(!0);const x=s==="dead"?this.t:0;for(let y=1;y<e.length;y++){const _=this.mats[y-1].copy(e[y].matrixWorld);if(s==="dead"){const w=this.scat[y]??=new D((Math.random()-.5)*5,1.5+Math.random()*3.4,(Math.random()-.5)*5).multiplyScalar(Math.sqrt(a)),b=Tt(1.5-x*1.15);_.scale(Ol.set(b,b,b));const T=_.elements;T[12]+=w.x*x,T[13]=Math.max(T[13]+w.y*x-6.5*x*x,this.pos.y+.1),T[14]+=w.z*x}}x>1.3&&(this.gone=!0)}mix(t,e,n){const i=1-Math.exp(-e*n);for(let s=0;s<t.length;s++)this.r[s]=zt(this.r[s],t[s],i)}dispose(){this.mesh.material.dispose(),this.mesh.userData.depth.dispose()}}const Ol=new D,Ue=(r,t,e,n,i,s)=>({id:r,x:t,z:e,lv:n,kinds:i,lamp:s,cleared:!1,t:0,foes:null}),Sm=()=>[Ue("camp",-60,212,1,["kure","kure"]),Ue("meadow_w",-330,420,1,["kure","kure","kure"]),Ue("meadow_sw",-300,620,1,["kure","kazakiri"]),Ue("meadow_e",300,560,2,["kure","kure","kazakiri"]),Ue("road_e1",170,296,1,["kure","kure"]),Ue("road_e2",340,322,2,["kure","kazakiri"]),Ue("bridge",700,66,2,["bannin"]),Ue("g_ruins",922,58,2,["bannin","kure","kure","kazakiri"],"ruins"),Ue("road_w1",-460,178,2,["kure","kure","kure"]),Ue("road_w2",-680,132,3,["kazakiri","kazakiri"]),Ue("g_shrine",-862,50,3,["bannin","kazakiri","kure","kure"],"shrine"),Ue("road_s1",-110,806,2,["kure","kure"]),Ue("road_s2",20,1096,3,["bannin","kure"]),Ue("g_stones",68,1184,3,["bannin","bannin","kure","kure"],"stones"),Ue("north_w",-300,-190,3,["kure","kure","kazakiri"]),Ue("north_gate",-190,-340,3,["bannin"]),Ue("far_nw",-478,-770,4,["bannin","kazakiri"]),Ue("far_e",1200,1040,3,["kure","kure","kure","kazakiri"]),Ue("far_w",-1122,428,4,["bannin","bannin"]),Ue("far_s",512,896,3,["bannin","kazakiri"])],Nn={x:-60,z:-447},le=new D,Vn=new D;class bm{constructor(t,e,n,i,s,a,o){this.w=t,this.p=e,this.rig=n,this.fx=i,this.au=s,this.ui=a,this.casters=o;const l=(d,g,v,m)=>{const p=new ae(d,new re({uniforms:Te(m),transparent:!0,depthWrite:!1,side:xe,blending:hi,vertexShader:Zn+g,fragmentShader:we+v}));return p.frustumCulled=!1,p.visible=!1,p.renderOrder=17,this.group.add(p),p};for(let d=0;d<12;d++){const g=l(new yr(.24,2),"out vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;in vec3 vN,vW;void main(){float f=pow(sat(dot(normalize(vN),normalize(uCam-vW))),1.5);gl_FragColor=vec4(uC*(.35+2.6*f),1.);}",{uC:{value:new Wt(2,.5,.2)}});this.shots.push({m:g,v:new D,dmg:0,life:0,own:!1,from:null})}const c=new bo(0,1,72,8),h="uniform vec4 uC;out vec2 vP;void main(){vP=position.xy;vec2 q=uC.xz+position.xy*uC.w;gl_Position=projectionMatrix*viewMatrix*vec4(q.x,max(H(q),uC.y-1.5)+.1,q.y,1.);}";for(let d=0;d<6;d++){const g=l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float w=uK.w;float a=smoothstep(1.-w,1.-w*.35,r)*smoothstep(1.,1.-w*.25,r);gl_FragColor=vec4(uK.rgb*a*(.7+.5*vn(vP*22.+uTime*3.)),1.);}",{uC:{value:new ne},uK:{value:new ne(1,1,1,.2)}});this.waves.push({m:g,r:0,v:0,max:0,dmg:0,hit:!1,from:null})}for(let d=0;d<4;d++)this.marks.push(l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float e=smoothstep(.9,.97,r)*smoothstep(1.,.98,r);float f=smoothstep(uK.a,uK.a-.04,r)*.34;gl_FragColor=vec4(uK.rgb*(e+f)*step(r,1.),1.);}",{uC:{value:new ne},uK:{value:new ne(1.6,.22,.05,0)}}));const u=new he,f=[];for(let d=0;d<47;d++)f.push(d*2,d*2+1,d*2+2,d*2+2,d*2+1,d*2+3);u.setAttribute("position",new se(this.tp,3).setUsage(fn)),u.setAttribute("aA",new se(this.ta,1).setUsage(fn)),u.setIndex(f),this.trail=l(u,"in float aA;out float vA;out float vE;void main(){vA=aA;vE=float(gl_VertexID%2);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","in float vA,vE;uniform float uG;void main(){float a=vA*vA*smoothstep(0.,.9,vE);gl_FragColor=vec4(mix(vec3(.75,.95,1.),vec3(.2,1.5,1.1),uG)*a*1.5,1.);}",{uG:{value:0}})}w;p;rig;fx;au;ui;casters;group=new Oe;groups=Sm();foes=[];peace=!1;king=null;kingDown=!1;kingOpen=!1;lv=1;xp=0;shards=0;sword=0;bonus=0;gauge=0;kills=0;lock=null;inv=0;slow=0;stop=0;crit=0;evadeId=-1;calm=0;fighting=0;beat=0;skillT=0;shots=[];waves=[];marks=[];trail;tp=new Float32Array(288);ta=new Float32Array(96);tn=0;last=[new D,new D];on=!1;onClear=()=>{};onKing=()=>{};onKill=()=>{};onDrop=()=>{};get need(){return Math.round(34*Math.pow(this.lv,1.35))}get atk(){return 12*(1+.08*(this.lv-1))*(1+.22*this.sword)}get forgeCost(){return[8,18,34,56,85][this.sword]??0}refit(){this.p.maxHp=100+8*(this.lv-1)+this.bonus,this.p.hp=Math.min(this.p.hp,this.p.maxHp),this.p.hero.temper(this.sword),this.trail.material.uniforms.uG.value=this.sword/5}gainXp(t){this.xp+=t;let e=!1;for(;this.xp>=this.need;)this.xp-=this.need,this.lv++,e=!0;e&&(this.refit(),this.p.hp=this.p.maxHp,this.p.st=this.p.maxSt,this.p.tired=!1,this.au.sfx("levelup"),this.ui.toast(`レベル ${this.lv} に上がった。体力と攻撃力が増えた`),this.fx.emit(this.p.pos.x,this.p.pos.y+.6,this.p.pos.z,26,{v:2.2,up:3,size:.1,a:1,life:1.2,col:[2.2,1.7,.6],kind:2}))}forge(){const t=this.forgeCost;return this.sword>=5?(this.ui.toast("剣はこれ以上鍛えられない"),!1):this.shards<t?(this.ui.toast(`風の欠片が足りない（${this.shards} / ${t}）`),!1):(this.shards-=t,this.sword++,this.refit(),this.au.sfx("forge"),this.ui.toast(`剣を鍛えた。強化 +${this.sword}`),!0)}warp(t){return this.stop>0?(this.stop-=t,t*.06):this.slow>0?(this.slow-=t,t*.32):t}update(t,e,n,i){const s=this.p,a=s.pos;this.inv=Math.max(0,this.inv-t),this.crit=Math.max(0,this.crit-t),this.skillT=Math.max(0,this.skillT-t),s.state!=="roll"&&(this.evadeId=-1),this.spawn(t);let o=0;for(const c of this.foes)this.think(c,t),c.pose(t),c.engaged&&c.alive&&(o=Math.max(o,c.kind==="king"?2:1));for(const c of this.foes)c.gone&&this.remove(c);if(this.foes=this.foes.filter(c=>!c.gone),this.push(t),o?(!this.fighting&&s.state==="ground"&&s.safe.copy(a),this.fighting=o,this.calm=0):(this.calm+=t)>2&&(this.fighting=0),s.safeHold=this.fighting>0,this.music(t),s.state==="down"){if(this.fighting)for(const c of this.foes)c.alive&&c.engaged&&(c.engaged=!1,c.set("back"));this.lock=null}this.lock&&(!this.lock.alive||this.lock.gone||this.lock.pos.distanceTo(a)>32)&&(this.lock=this.pick(16,e,this.lock)??null),i&&(this.lock=this.lock?null:this.pick(24,null)??null);const l=this.lock??this.pick(4.6,e);if(l){const c=l.pos.x-a.x,h=l.pos.z-a.z,u=Math.hypot(c,h);s.aim=u-l.s.r<6?{x:c,z:h,d:u-l.s.r+.35}:null}else s.aim=null;this.rig.lock=this.lock?this.lock.center(this.rig.lock??new D):null,n&&this.gale(),this.moveShots(t),this.moveWaves(t),this.marking(),this.ribbon(t),this.hudFoes()}pick(t,e,n){const i=this.p.pos,s=e??this.p.yaw;let a,o=1e9;for(const l of this.foes){if(!l.alive||l===n||l.state==="sleep")continue;const c=l.pos.x-i.x,h=l.pos.z-i.z,u=Math.hypot(c,h)-l.s.r,f=Math.abs(Se(Math.atan2(c,h)-s));if(u>t||Math.abs(l.pos.y-i.y)>6)continue;const d=u+f*(t>10?3:1.4);d<o&&(o=d,a=l)}return a}add(t){return this.foes.push(t),this.group.add(t.mesh),this.casters.push(t.mesh),t}remove(t){this.group.remove(t.mesh);const e=this.casters.indexOf(t.mesh);e>=0&&this.casters.splice(e,1),t.dispose(),t.gone=!0}spawn(t){const e=this.p.pos;for(const i of this.groups){const s=Math.hypot(i.x-e.x,i.z-e.z);if(i.cleared){!i.lamp&&(i.t+=t)>420&&s>90&&(i.cleared=!1,i.t=0);continue}!i.foes&&s<125?i.foes=i.kinds.map((a,o)=>{const l=o*2.4+.6,c=i.kinds.length>1?2.6+o*.7:0;return this.add(new fa(a,i.x+Math.cos(l)*c,i.z+Math.sin(l)*c,this.w,i.lv))}):i.foes&&(s>165&&!i.foes.some(a=>a.engaged)?(i.foes.forEach(a=>this.remove(a)),i.foes=null):i.foes.every(a=>!a.alive)&&(i.cleared=!0,i.t=0,i.foes=null,this.onClear(i)))}const n=Math.hypot(Nn.x-e.x,Nn.z-e.z);this.kingOpen&&!this.kingDown&&!this.king&&n<170&&(this.king=this.add(new fa("king",Nn.x,Nn.z,this.w,1)),this.king.yaw=0),this.king&&n>220&&(this.remove(this.king),this.king=null)}clear(){this.foes.forEach(t=>this.remove(t)),this.foes=[],this.king=null,this.lock=null;for(const t of this.groups)t.foes=null}think(t,e){const n=this.p,i=n.pos,s=i.x-t.pos.x,a=i.z-t.pos.z,o=i.y-t.pos.y,l=Math.hypot(s,a),c=Math.atan2(s,a),h=t.kind,u=h==="king";t.t+=e,t.cool-=e,t.state!=="dead"&&t.ground(e);const f=!this.peace&&n.state!=="down"&&Math.abs(o)<14,d=t.state;if((d==="idle"||d==="sleep")&&f&&l<t.s.sight*(n.guarding?.8:1)){this.alert(t);return}if(t.engaged&&t.alive&&d!=="back"&&(!f||Math.hypot(t.pos.x-t.home.x,t.pos.z-t.home.z)>(u?62:42)||l>(u?60:44))){t.engaged=!1,t.set("back"),t.phase=1,t.speedK=1;return}const g=lr[t.move],v=t.speedK;if(d==="idle"||d==="back"||d==="chase")t.roam(e,i,!0),d==="chase"&&t.cool<=0&&f&&this.choose(t,l,o);else if(d==="wind"){const m=t.t*v/g[0];m<.78&&t.face(c,8,e),m>=1&&(t.set("hit"),(t.move==="slam"||t.move==="sweep")&&this.au.sfx("dodge"))}else d==="hit"?(this.act(t,e,l,s,a,o),t.t>=g[1]&&t.set("rest")):d==="rest"?t.t>=g[2]/v&&(t.combo++,t.cool=(u?.35:.7+Math.random()*1.1)/v,t.set("chase")):d==="stun"?t.t>(u?4.2:2.4)&&(t.poise=0,t.set("chase"),t.cool=.5):d==="flinch"&&(t.go(t.vel.x,t.vel.z,e),t.vel.multiplyScalar(Math.exp(-7*e)),t.t>.42&&(t.set("chase"),t.cool=Math.max(t.cool,.35)))}alert(t){const e=this.groups.find(n=>n.foes?.includes(t));for(const n of e?.foes??[t])n.alive&&!n.engaged&&(n.engaged=!0,n.set("chase"),n.cool=.8+Math.random()*1.2);this.au.sfx("alert"),t.kind==="king"&&(t.engaged=!0,t.set("chase"),t.cool=1.6,this.rig.shake=1.2,this.au.sfx("roar"),this.onKing("wake"))}choose(t,e,n){const i=a=>{t.begin(a),this.au.sfx("charge")},s=this.foes.filter(a=>a!==t&&(a.state==="wind"||a.state==="hit")).length;if(t.kind!=="king"&&s>=2){t.cool=.3;return}if(t.kind==="kure")e<4.2&&Math.abs(n)<1.8&&i("leap");else if(t.kind==="kazakiri")e<17&&i("shot");else if(t.kind==="bannin")e<3&&Math.abs(n)<2.5&&i(t.combo%2?"sweep":"slam");else{const a=t.phase;a>=3&&t.calls<2&&this.foes.filter(o=>o.alive&&o.kind==="kure").length<2&&t.combo%4===3?(t.calls++,i("call")):a>=2&&(e>9||t.combo%5===4)?i("throw"):a>=2&&t.combo%3===2?i("stomp"):e<7?i(t.combo%2?"sweep":"slam"):e>13&&i("throw")}}act(t,e,n,i,s,a){const o=t.kind==="king",l=lr[t.move],c=Math.sin(t.yaw),h=Math.cos(t.yaw),u=this.p.pos,f=t.t>=l[1]*.55;switch(t.move){case"leap":t.go(c*9.5,h*9.5,e),!t.done&&n<t.s.r+.62&&a<1.1&&a>-1.4&&(t.done=!0,this.strike(t,t.dmg,t.pos));break;case"slam":if(f&&!t.done){t.done=!0;const d=o?4.3:1.7,g=o?3.5:1.75,v=t.pos.x+c*d,m=t.pos.z+h*d;this.dust(v,t.pos.y,m,o?26:12,o?5:2.4),this.wave(v,t.pos.y,m,g*.4,o?16:9,g*1.5,0,t,[1.2,.7,.35]),this.rig.shake=Math.max(this.rig.shake,o?1.3:Tt(1.1-n/12)),this.au.sfx("boom",o?1.4:.8),Math.hypot(u.x-v,u.z-m)<g+.2&&a<1.7&&this.strike(t,t.dmg*1.15,t.pos,!0)}break;case"sweep":f&&!t.done&&(t.done=!0,n<(o?6.6:2.9)+.2&&Math.abs(Se(Math.atan2(i,s)-t.yaw))<1.4&&a<t.s.h*.55&&this.strike(t,t.dmg,t.pos,!0),o&&(this.dust(t.pos.x+c*4,t.pos.y,t.pos.z+h*4,16,5),this.rig.shake=Math.max(this.rig.shake,.7)));break;case"stomp":t.done||(t.done=!0,this.wave(t.pos.x,t.pos.y,t.pos.z,1.5,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),t.phase>=3&&this.wave(t.pos.x,t.pos.y,t.pos.z,-6,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),this.dust(t.pos.x,t.pos.y,t.pos.z,26,6),this.rig.shake=1.4,this.au.sfx("boom",1.5));break;case"shot":t.done||(t.done=!0,t.center(le).add(Vn.set(c*.6,0,h*.6)),this.shoot(le,13,t.dmg,t,0),this.au.sfx("shot"));break;case"throw":if(!t.done){t.done=!0,t.center(le).add(Vn.set(c*2,1.2,h*2));for(const d of t.phase>=3?[-.32,-.16,0,.16,.32]:[-.2,0,.2])this.shoot(le,16,t.dmg*.7,t,d,2.1);this.au.sfx("shot"),this.au.sfx("boom",.6)}break;case"call":if(!t.done){t.done=!0,this.au.sfx("roar"),this.rig.shake=1;for(const d of[-1,1]){const g=t.pos.x+h*d*6,v=t.pos.z-c*d*6,m=this.add(new fa("kure",g,v,this.w,2));m.engaged=!0,m.set("chase"),this.dust(g,m.pos.y,v,12,2.5)}}break}}strike(t,e,n,i=!1){const s=this.p,a=s.pos;if(this.inv>0||s.state==="down"||this.peace)return"none";const o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l)||1;if(s.state==="roll"&&s.sT<.46)return this.evadeId<0&&(this.evadeId=1,s.sT<.34&&(this.slow=1,this.crit=2.6,this.charge(22),this.ui.float("見切り",le.copy(a).setY(a.y+2),"good"),this.au.sfx("evade"))),"evade";if(s.guarding&&Math.abs(Se(Math.atan2(o,l)-s.yaw))<1.75){const h=le.set(a.x+o/c*.6,a.y+1.25,a.z+l/c*.6);return s.guardT<.26?(this.charge(20),this.stop=.1,this.rig.shake=.7,this.au.sfx("parry"),this.fx.emit(h.x,h.y,h.z,22,{v:4.5,up:2.2,size:.05,a:1,life:.5,col:[5,3.6,1.6],kind:2}),this.ui.float("弾き",le.copy(a).setY(a.y+2),"good"),t&&c<t.s.r+6&&(t.kind==="king"?(t.poise+=70,this.poised(t)):this.stun(t)),s.use(-6),s.st=Math.min(s.maxSt,s.st),this.inv=.25,"parry"):(s.use(e*.9),s.hurt(e*.18),s.vel.x-=o/c*5,s.vel.z-=l/c*5,this.inv=.3,this.au.sfx("block"),this.fx.emit(h.x,h.y,h.z,8,{v:3,up:1.5,size:.04,a:1,life:.4,col:[3,2,1],kind:2}),this.rig.shake=.5,s.tired&&s.knock(-o/c,-l/c,6),"block")}return this.inv=.85,s.hurt(e),this.stop=.05,this.ui.float(String(Math.round(e)),le.copy(a).setY(a.y+1.9),"bad"),s.knock(-o/c,-l/c,i?8:4.5),"hit"}charge(t){const e=this.gauge>=100;this.gauge=Math.min(100,this.gauge+t),!e&&this.gauge>=100&&this.au.sfx("ready")}stun(t){t.set("stun"),t.poise=0,this.au.sfx("stun")}poised(t){t.poise>=t.s.poise&&t.state!=="stun"&&t.alive&&(this.stun(t),this.ui.float("体勢を崩した",t.center(le).setY(t.pos.y+t.s.h+.3),"good"))}swing(t){const e=this.p,n=e.pos,i=t===3,s=i?3.6:t===2?2.75:2.4,a=i?2.3:[1,1.1,1.9][t];let o=0;for(const l of this.foes){if(!l.alive)continue;const c=l.pos.x-n.x,h=l.pos.z-n.z,u=Math.hypot(c,h)-l.s.r,f=n.y-l.pos.y;u>s||f>l.s.h+.7||f<-2.2||!i&&u>.5&&Math.abs(Se(Math.atan2(c,h)-e.yaw))>1.25||(this.damage(l,this.atk*a,t>=2,c,h),o++)}i&&(this.dust(n.x,n.y,n.z,18,4),this.wave(n.x,n.y,n.z,.4,11,4.2,0,null,[.5,1.6,1.3]),this.rig.shake=.9,this.au.sfx("boom",.8)),o&&(this.stop=t>=2?.09:.05,this.rig.shake=Math.max(this.rig.shake,t>=2?.6:.28),this.charge(4+t*2+o));for(const l of this.shots)l.life>0&&!l.own&&l.m.position.distanceTo(le.copy(n).setY(n.y+1.1))<2.4&&this.reflect(l)}damage(t,e,n,i,s){if(!t.alive)return;!t.engaged&&this.foes.includes(t)&&((t.state==="sleep"||!t.engaged)&&this.alert(t),e*=1.5);const a=t.state==="stun"||this.crit>0;e=Math.max(1,Math.round(e*(a?1.6:1)*(.92+Math.random()*.16))),t.hp-=e,t.flash=1;const o=Math.hypot(i,s)||1;if(t.center(le),this.fx.emit(le.x-i/o*t.s.r*.7,le.y,le.z-s/o*t.s.r*.7,a?14:8,{v:3.6,up:2.4,size:.05,a:1,life:.45,col:a?[5,3.2,.9]:[2.4,3,2.8],kind:2}),this.fx.emit(le.x,le.y,le.z,5,{v:2,up:2,size:.12,a:.7,life:.6,col:[.5,.47,.4],kind:1}),this.ui.float(String(e),le.setY(le.y+.5+Math.random()*.3),a?"crit":""),this.au.sfx(n?"hitHeavy":"hit"),t.hp<=0){this.kill(t);return}if(t.s.poise<=1?t.state!=="hit"&&t.state!=="stun"&&(n||t.firm<=0)&&(t.firm=1.6,t.set("flinch"),t.vel.set(i/o*(n?6:3),0,s/o*(n?6:3))):t.state!=="stun"&&(t.poise+=e*(n?1.3:.8),this.poised(t)),t.kind==="king"){const l=t.hp<t.maxHp*.3?3:t.hp<t.maxHp*.65?2:1;l>t.phase&&(t.phase=l,t.speedK=l===3?1.35:1.12,t.poise=0,t.begin("stomp"),this.au.sfx("roar"),this.ui.toast(l===2?"大地が揺れはじめた。衝撃の輪は跳んでかわせる":"石の王が荒れ狂う"))}}kill(t){if(t.set("dead"),t.engaged=!1,this.kills++,this.stop=t.kind==="king"?.35:.1,t.kind==="king"&&(this.slow=1.6),this.rig.shake=Math.max(this.rig.shake,t.kind==="king"?2:.5),this.au.sfx("crumble"),t.center(le),this.dust(le.x,t.pos.y,le.z,t.kind==="king"?50:16,t.s.h),this.fx.emit(le.x,le.y,le.z,18,{v:2.4,up:2.6,size:.09,a:1,life:1.2,col:[.6,2.4,1.8],kind:2}),this.shards+=t.s.shard,this.ui.float(`欠片 +${t.s.shard}`,le.setY(le.y+1),"good"),this.gainXp(Math.round(t.s.xp*(1+.25*(t.lv-1)))),this.onKill(),Math.random()<.22&&this.onDrop(),t.kind==="king"){this.kingDown=!0,this.king=null;for(const e of this.foes)e.alive&&e.engaged&&this.kill(e);this.onKing("down")}}gale(){const t=this.p,e=t.pos,n=t.state;if(this.gauge<100||!(n==="ground"||n==="attack"||n==="air"||n==="glide"||n==="roll")){this.gauge<100&&this.ui.toast("風の力が足りない。攻撃や弾きで溜まる");return}this.gauge=0,this.inv=1,this.au.sfx("gale"),this.rig.shake=1,this.slow=.25;for(const[i,s]of[[.5,17],[-2,17]])this.wave(e.x,e.y,e.z,i,s,8.5,0,null,[.35,2.4,1.8]);this.fx.emit(e.x,e.y+.8,e.z,40,{v:8,up:4,size:.09,a:1,life:.9,col:[.5,2.6,2],kind:2});for(const i of this.foes){const s=i.pos.x-e.x,a=i.pos.z-e.z;i.alive&&Math.hypot(s,a)-i.s.r<7.2&&Math.abs(i.pos.y-e.y)<7&&(i.poise+=40,this.damage(i,this.atk*3.4,!0,s,a))}for(const i of this.shots)i.own||(i.life=0)}shoot(t,e,n,i,s,a=1){const o=this.shots.find(c=>c.life<=0);if(!o)return;o.m.position.copy(t),o.m.scale.setScalar(a);const l=this.p.pos;o.v.set(l.x+this.p.vel.x*.25-t.x,l.y+1-t.y,l.z+this.p.vel.z*.25-t.z).normalize().applyAxisAngle(wm,s).multiplyScalar(e),o.dmg=n,o.life=3.2,o.own=!1,o.from=i,o.m.material.uniforms.uC.value.setRGB(2.4,.55,.18)}reflect(t){t.own=!0,t.life=2.5;const e=t.from;e&&e.alive?t.v.copy(e.center(Vn)).sub(t.m.position).normalize().multiplyScalar(26):t.v.multiplyScalar(-1.5),t.dmg=this.atk*2.2,t.m.material.uniforms.uC.value.setRGB(.4,2.4,1.9),this.au.sfx("parry"),this.charge(8)}moveShots(t){const e=this.p.pos;for(const n of this.shots){if(n.m.visible=n.life>0,n.life<=0)continue;n.life-=t;const i=n.m.position,s=.24*n.m.scale.x;if(!n.own){le.set(e.x-i.x,e.y+1-i.y,e.z-i.z);const a=le.length(),o=n.v.length();a>4&&n.v.addScaledVector(le,o*.9*t/a).setLength(o)}if(i.addScaledVector(n.v,t),Math.random()<.6&&this.fx.emit(i.x,i.y,i.z,1,{v:.3,up:.2,size:.12*n.m.scale.x,a:.8,life:.4,col:n.own?[.4,2,1.6]:[2,.6,.2],kind:2}),this.w.solid(i.x,i.y,i.z)<s*.5){n.life=0,this.dust(i.x,i.y-.3,i.z,6,1.5);continue}if(n.own){for(const a of this.foes)if(a.alive&&a.center(le).distanceTo(i)<a.s.r+.5+s){this.damage(a,n.dmg,!0,n.v.x,n.v.z),a.alive&&a.kind!=="king"&&this.stun(a),n.life=0;break}}else{const a=Tt(i.y,e.y+.2,e.y+1.6);if(Math.hypot(e.x-i.x,a-i.y,e.z-i.z)<.42+s){const o=this.strike(null,n.dmg,Vn.copy(i).addScaledVector(n.v,-.1));o==="parry"?this.reflect(n):o!=="evade"&&(n.life=0)}}}}wave(t,e,n,i,s,a,o,l,c){const h=this.waves.find(f=>f.max<=0);if(!h)return;h.r=i,h.v=s,h.max=a,h.dmg=o,h.hit=!1,h.from=l;const u=h.m.material.uniforms;u.uC.value.set(t,e,n,.01),u.uK.value.set(...c,.3),h.m.userData.c=c}moveWaves(t){const e=this.p.pos;for(const n of this.waves){if(n.max<=0){n.m.visible=!1;continue}if(n.r+=n.v*t,n.r>=n.max){n.max=0,n.m.visible=!1;continue}n.m.visible=n.r>.05;const i=n.m.material.uniforms,s=i.uC.value,a=Math.min(1,(1-n.r/n.max)*2.2),o=n.m.userData.c;if(s.w=Math.max(.01,n.r),i.uK.value.set(o[0]*a,o[1]*a,o[2]*a,Math.min(.6,1.5/Math.max(n.r,.5))),n.dmg&&!n.hit&&n.r>0){const l=Math.hypot(e.x-s.x,e.z-s.z);Math.abs(l-n.r)<.75&&e.y-Math.max(this.w.d.height(e.x,e.z),s.y-1)<.45&&this.p.state!=="climb"?(n.hit=!0,this.strike(null,n.dmg,Vn.set(s.x,s.y,s.z),!0)):n.r>l+1.5&&(n.hit=!0)}}}marking(){let t=0;for(const e of this.foes){if(t>=this.marks.length)break;if(e.state!=="wind"||e.move!=="slam"&&!(e.move==="sweep"&&e.kind==="king"))continue;const n=e.kind==="king",i=e.move==="slam"?n?4.3:1.7:2.2,s=e.move==="slam"?n?3.5:1.75:5,a=this.marks[t].material.uniforms;a.uC.value.set(e.pos.x+Math.sin(e.yaw)*i,e.pos.y,e.pos.z+Math.cos(e.yaw)*i,s),a.uK.value.w=Tt(e.t*e.speedK/lr[e.move][0]),this.marks[t++].visible=!0}for(;t<this.marks.length;t++)this.marks[t].visible=!1}dust(t,e,n,i,s){this.fx.emit(t,e+.15,n,i,{v:s,up:1.1,size:.55,a:.4,life:1,col:[.46,.41,.32]})}push(t){const e=this.p,n=e.pos;for(const i of this.foes){if(!i.alive)continue;const s=n.x-i.pos.x,a=n.z-i.pos.z,o=Math.hypot(s,a)||.01,l=i.s.r+.3-o;if(l>0&&n.y<i.pos.y+i.s.h&&n.y>i.pos.y-1.5&&e.state!=="roll"){const c=Math.min(l,6*t),h=i.kind==="king"?1:i.kind==="bannin"?.7:.35,u=n.x+s/o*c*h,f=n.z+a/o*c*h;this.w.solid(u,n.y+.9,f)>.28&&(n.x=u,n.z=f),h<1&&i.go(-s/o*(c/t)*(1-h),-a/o*(c/t)*(1-h),t)}for(const c of this.foes){if(c===i||!c.alive)continue;const h=i.pos.x-c.pos.x,u=i.pos.z-c.pos.z,f=Math.hypot(h,u)||.01,d=i.s.r+c.s.r+.25-f;d>0&&i.kind!=="king"&&i.go(h/f*d*5,u/f*d*5,t)}}}ribbon(t){const e=this.p,n=e.state,i=n==="attack"&&!(e.swing===2&&e.sT>.5)||n==="plunge",s=e.hero.blade;if(i){this.on||(this.last[0].copy(s[0]),this.last[1].copy(s[1]));const o=le.set(e.pos.x,e.pos.y+1.3,e.pos.z),l=5;for(let c=1;c<=l;c++){const h=c/l;this.tn=Math.min(47,this.tn+1),this.tp.copyWithin(6,0,282),this.ta.copyWithin(2,0,94);for(let u=0;u<2;u++){const f=this.last[u],d=s[u],g=f.distanceTo(o),v=d.distanceTo(o);Vn.set(f.x+(d.x-f.x)*h-o.x,f.y+(d.y-f.y)*h-o.y,f.z+(d.z-f.z)*h-o.z).setLength(g+(v-g)*h).add(o),this.tp.set([Vn.x,Vn.y,Vn.z],u*3),this.ta[u]=1}}this.last[0].copy(s[0]),this.last[1].copy(s[1])}i&&!this.on&&this.ta.fill(0,12),this.on=i;let a=!1;for(let o=0;o<96;o++)this.ta[o]=Math.max(0,this.ta[o]-t*7.5),this.ta[o]>0&&(a=!0);this.trail.visible=a,a&&(this.trail.geometry.getAttribute("position").needsUpdate=!0,this.trail.geometry.getAttribute("aA").needsUpdate=!0)}hudFoes(){const t=[];for(const n of this.foes)n.alive&&n.kind!=="king"&&(n.engaged||n===this.lock)&&t.length<6&&t.push({p:new D(n.pos.x,n.pos.y+n.s.h+.35,n.pos.z),r:n.hp/n.maxHp,lock:n===this.lock});const e=this.king;this.ui.foes(t,e&&e.engaged?{n:e.s.name,r:e.hp/e.maxHp,s:Math.min(1,e.poise/e.s.poise),lock:e===this.lock?e.center(new D):null}:null)}music(t){if(!this.fighting){this.beat=0;return}const e=this.fighting>1?.21:.25,n=Math.floor(this.beat/e);this.beat+=t,Math.floor(this.beat/e)!==n&&this.au.drum(n+1,this.fighting)}get near(){return this.foes.some(t=>t.alive&&t.state!=="sleep"&&t.pos.distanceTo(this.p.pos)<24)}}const wm=new D(0,1,0);class Em{constructor(t,e){this.w=t;const n=t.d,i=(s,a,o,l,c)=>{const h=n.height(o,l),u=new Tn(t.col.all);u.cyl(o,h+.2,l,1.5,1.35,.5,{col:14209732,sides:24}),u.cyl(o,h+1.1,l,.42,.3,1.5,{col:14209732,flute:.07,sides:24}),u.cyl(o,h+1.95,l,.3,.72,.32,{col:14209732,sides:24});for(let p=0;p<4;p++){const x=p*1.571+.78;u.box(o+Math.cos(x)*.62,h+2.4,l+Math.sin(x)*.62,.12,.7,.12,-x,{layer:8,col:13215056,solid:!1,wear:.02})}const f=u.mesh();this.group.add(f),e.push(f);const d=new Tn([]);d.cyl(0,.22,0,.26,0,.44,{layer:8,col:7663816,emit:1,sides:6}),d.cyl(0,-.16,0,0,.26,.32,{layer:8,col:7663816,emit:1,sides:6});const g=d.mesh();g.position.set(o,h+2.65,l),this.group.add(g);const v=new D(o,h+1.2,l),m={id:s,name:a,pos:v,open:!1,lit:!1,beam:this.beam(o,h,l,1.5),gem:g,text:c};this.lamps.push(m),t.items.push({id:"lamp_"+s,kind:"lamp",pos:v,label:"風の灯を調べる"})};i("ruins","遺跡の灯",930,52,"「一の灯は、空を翔ぶ者のために。」"),i("shrine","森の灯",-868,42,"「二の灯は、森に眠る者のために。」"),i("stones","巨石の灯",66,1187,"「三の灯は、大地を歩む者のために。」");{const[s,,a]=n.w.sites.camp,o=s+3.4,l=a+4.4,c=n.height(o,l),h=new Tn(t.col.all);h.cyl(o,c+.3,l,.34,.3,.62,{layer:6,col:11045480}),h.box(o,c+.74,l,.72,.26,.34,.5,{col:9080210,layer:8,wear:.03}),h.box(o+.9,c+.35,l+.2,.5,.7,.5,.9,{layer:6,col:11045480});const u=h.mesh();this.group.add(u),e.push(u),t.items.push({id:"forge",kind:"forge",pos:new D(o,c+.8,l),label:"剣を鍛える"})}this.kingBeam=this.beam(Nn.x,n.height(Nn.x,Nn.z),Nn.z,3),this.kingBeam.material.uniforms.uC.value.set(2.2,.3,.12),this.kingBeam.visible=!1,t.col.seal()}w;lamps=[];group=new Oe;kingBeam;beam(t,e,n,i){const s=new li(i,i,420,16,1,!0);s.translate(0,210,0);const a=new ae(s,new re({uniforms:Te({uC:{value:new D(1.5,.75,.2)}}),transparent:!0,depthWrite:!1,side:xe,blending:hi,vertexShader:"out vec3 vW,vN;out float vH;void main(){vec3 q=position;q.xz*=1.+.0035*distance(cameraPosition.xz,modelMatrix[3].xz);vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;vN=normal;vH=position.y/420.;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:we+"uniform vec3 uC;in vec3 vW,vN;in float vH;void main(){vec3 v=vW-uCam;float d=length(v.xz);float f=pow(abs(dot(normalize(v.xz),vN.xz)),2.);float n=.65+.35*vn(vec2(atan(vN.z,vN.x)*3.,vH*26.-uTime*.7));gl_FragColor=vec4(uC*f*n*pow(1.-vH,1.6)*smoothstep(4.,45.,d)*(.24+.30*smoothstep(60.,900.,d))*(1.-uUnder),1.);}"}));return a.position.set(t,e,n),a.frustumCulled=!1,a.renderOrder=14,this.group.add(a),a}get lit(){return this.lamps.filter(t=>t.lit).length}lamp(t){return this.lamps.find(e=>e.id===t)}light(t){t.open=t.lit=!0;const e=this.w.items.find(n=>n.id==="lamp_"+t.id);e.label="石碑を読む",t.beam.material.uniforms.uC.value.set(.35,1.7,1.3),this.w.lights.some(n=>n.p.equals(t.gem.position))||this.w.lights.push({p:t.gem.position.clone(),r:14,c:new Wt(.8,3,2.3),f:0})}update(t,e){for(const n of this.lamps)n.gem.rotation.y=t*(n.lit?1.6:.2),n.gem.scale.setScalar(n.lit?1.25+.1*Math.sin(t*2.4):.8);this.kingBeam.visible=e}next(t){const e=this.lamps.filter(n=>!n.lit).sort((n,i)=>n.pos.distanceTo(t)-i.pos.distanceTo(t))[0];return e&&[e.pos.x,e.pos.z]}}class Tm{constructor(t,e){this.w=t;const n=t.d,i=(a,o,l,c,h,u,f,d,g,v,m)=>{const p=[];let x=l,y=c,_=h;for(let M=0;M<u;M++){const P=M?f:f*.8;x+=Math.sin(_)*P,y+=Math.cos(_)*P,_+=v*(M<u/2?1:-1),p.push(new D(x,Math.max(n.height(x,y)+9,Math.max(n.water(x,y),0)+9,d-g*M),y))}n.height(l,c);const w=new Tn(t.col.all),b=l-Math.sin(h)*1.5+Math.cos(h)*2.4,T=c-Math.cos(h)*1.5-Math.sin(h)*2.4,C=n.height(b,T);w.box(b,C+.9,T,.7,1.8,.4,h,{col:11843248,wear:.06}),w.cyl(b,C+2.05,T,.05,.3,.3,{layer:8,col:7663816,emit:1,sides:6,solid:!1});const S=w.mesh();this.group.add(S),e.push(S),t.items.push({id:"trial_"+a,kind:"trial",pos:new D(b,C+1,T),label:`風の試練「${o}」に挑む`}),this.courses.push({id:a,name:o,x:l,z:c,rings:p,time:m,best:0})};i("ruins","遺跡の風",768,46,-Math.PI/2,7,38,101,4.6,.05,[23,28,38]),i("falls","滝越え",318,n.height(318,-552)>90?-552:-560,-.42,8,40,95,4.6,.09,[27,33,44]),i("summit","白冠峰の大滑空",46,-1306,.12,14,74,864,38,.045,[72,84,105]),t.col.seal();const s=new Eo(4.6,.22,10,48);for(let a=0;a<3;a++){const o=new ae(s,new re({uniforms:Te({uK:{value:1}}),transparent:!0,depthWrite:!1,blending:hi,vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:we+"uniform float uK;in vec3 vP,vN,vW;void main(){float a=atan(vP.y,vP.x);float s=.55+.45*sin(a*6.-uTime*7.);float f=.6+.4*pow(1.-abs(dot(normalize(vN),normalize(uCam-vW))),2.);gl_FragColor=vec4(vec3(.35,2.3,1.7)*uK*s*f*1.4,1.);}"}));o.visible=!1,o.frustumCulled=!1,o.renderOrder=15,this.group.add(o),this.m.push(o)}}w;courses=[];group=new Oe;cur=null;i=0;t=0;m=[];last=new D;idle=0;on=()=>{};course(t){return this.courses.find(e=>e.id===t)}start(t){this.cur=t,this.i=0,this.t=0,this.idle=0,this.on("start",t)}stop(){this.cur=null,this.m.forEach(t=>t.visible=!1)}medal(t,e=t.best){return e?e<=t.time[0]?3:e<=t.time[1]?2:e<=t.time[2]?1:0:0}get goal(){const t=this.cur?.rings[this.i];return t&&[t.x,t.z]}update(t,e){const n=this.cur;if(!n){this.last.copy(e.pos);return}this.t+=t;const i=e.pos,s=i.y+1,a=this.last.x,o=this.last.y+1,l=this.last.z,c=i.x-a,h=s-o,u=i.z-l,f=g=>{if(!g)return!1;const v=Math.max(0,Math.min(1,((g.x-a)*c+(g.y-o)*h+(g.z-l)*u)/(c*c+h*h+u*u||1)));return Math.hypot(a+c*v-g.x,o+h*v-g.y,l+u*v-g.z)<5.4},d=!f(n.rings[this.i])&&f(n.rings[this.i+1]);if(d&&(this.t+=4,this.i++,this.on("miss",n)),d||f(n.rings[this.i])){if(this.i++,e.boost=7,e.st=Math.min(e.maxSt,e.st+22),e.tired=!1,this.i>=n.rings.length){this.on("goal",n),this.stop(),this.last.copy(i);return}this.on("ring",n)}if(this.last.copy(i),this.idle=e.state==="ground"&&this.i>0?this.idle+t:0,this.t>n.time[2]+15||this.idle>9||e.state==="down"){this.on("fail",n),this.stop();return}this.m.forEach((g,v)=>{const m=n.rings[this.i+v];if(g.visible=!!m,!m)return;g.position.copy(m);const p=this.i+v?n.rings[this.i+v-1]:new D(n.x,m.y,n.z);g.lookAt(p.x,p.y,p.z),g.scale.setScalar(v?.9:1+.05*Math.sin(this.t*6)),g.material.uniforms.uK.value=[1.5,.5,.22][v]})}}const Bl=globalThis,ao=!!Bl.AETHER_DATA||!!Bl.Capacitor?.isNativePlatform?.(),Cc=()=>!ao&&self===top&&isSecureContext&&location.protocol.startsWith("http")&&"serviceWorker"in navigator,Ji={ready:ao,failed:!1,onUpdate:()=>location.reload(),text(){return ao?"この版は、いつでも通信なしで遊べます":this.ready?"保存済みです。次からは通信なしで起動できます":Cc()?this.failed?"保存できませんでした。空き容量を確かめて開き直してください":"保存しています。しばらくお待ちください":"このページの開き方では、通信なしでは起動できません"}};async function Am(){if(Cc()){navigator.serviceWorker.addEventListener("message",r=>{r.data==="updated"&&(r.ports[0]?.postMessage("ok"),Ji.onUpdate())}),navigator.serviceWorker.startMessages(),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})});try{await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}),navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{}),await navigator.serviceWorker.ready,Ji.ready=!0,navigator.storage?.persist?.().catch(()=>!1)}catch{Ji.failed=!0}}}const Cm={jump:'<path d="M12 3v13M6 9l6-6 6 6M5 21h14"/>',dash:'<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',dodge:'<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>',glide:'<path d="M2 12C6 4 18 4 22 12c-3-2-5-2-6.500 0-2-2-5-2-7 0C7 10 5 10 2 12zM12 11v9"/>',dive:'<path d="M12 3v12M7 10l5 5 5-5M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',use:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',fruit:'<circle cx="12" cy="14" r="7"/><path d="M12 7c0-3 2-5 5-5M12 7c-1-2-3-3-5-3"/>',attack:'<path d="M20 3l-1.500 5L9 17.500 6.500 15 16 5.500zM5 13l6 6M7.500 16.500L3.500 20.500"/>',guard:'<path d="M12 3l7 2.500v6c0 4.500-3 7.500-7 9.500-4-2-7-5-7-9.500v-6z"/>',skill:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2"/>',lock:'<circle cx="12" cy="12" r="4"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'},da=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Cm[r]}</svg>`,Hl=[["attack","攻撃",62,68,80],["jump","ジャンプ",147,50,64],["dash","ダッシュ",216,44,54],["dodge","回避",128,124,60],["guard","防御",54,154,58],["glide","滑空",200,110,56],["skill","風刃",121,196,56],["use","調べる",270,98,54],["fruit","木の実",278,36,46],["lock","注視",48,222,46]],Rm={dash:[196,184],glide:[54,230],skill:[124,198],use:[126,268],fruit:[194,250],lock:[52,296]},kt=r=>document.querySelector(r);class Pm{constructor(t,e,n){this.w=t,this.fog=e,this.h=n,kt("#ui").innerHTML=`<div id="game" hidden><div id="hp" class="hud"><div class="bar"><i class="lag"></i><i class="now"></i></div><div class="xpb"><i class="xp"></i></div><span></span></div><div id="quest" class="hud"></div><canvas id="comp" class="hud"></canvas><button id="menuBtn" class="hud" aria-label="メニュー">${da("menu")}</button><div id="mini" class="hud" role="button" aria-label="全体地図を開く"><canvas width="208" height="208"></canvas></div><div id="clock" class="hud"></div><svg id="stam" viewBox="0 0 58 58" class="off"><circle cx="29" cy="29" r="22" stroke="rgba(0,0,0,.45)"/><circle id="sr" cx="29" cy="29" r="22" stroke="#9be36a" transform="rotate(-90 29 29)" stroke-dasharray="138.2" stroke-linecap="round"/></svg><div id="stick" class="hud keep"><i></i></div><div id="acts" class="keep">${Hl.map(([i,s,,,a])=>`<button class="act" data-k="${i}" style="--s:${a}px" aria-label="${s}">${da(i)}<span>${s}</span>${i==="fruit"?"<em>0</em>":""}</button>`).join("")}</div><div id="boss" hidden><b></b><div class="bar"><i></i></div><div class="poise"><i></i></div></div><div id="foes"></div><div id="aim" hidden></div><div id="float"></div><div id="prompt" hidden></div><div id="toast" aria-live="polite"></div><div id="place" class="serif"><h2></h2><p></p></div><div id="read" class="serif" hidden></div><div id="editBar" hidden>ボタンを好きな位置へ動かせます <button class="btn" id="edReset" style="min-width:0">初期配置</button><button class="btn main" id="edOk" style="min-width:0">決定</button></div></div>
    <div id="title" class="full" hidden><h1 class="serif">PROJECT AETHER<small>風と大地のアステリア</small></h1><div class="btns"><button class="btn main" id="tCont">続きから</button><button class="btn" id="tNew">はじめから</button></div><i id="ver"></i></div>
    <div id="menu" class="full" hidden><div class="tabs"><button class="tab" data-t="map">地図</button><button class="tab" data-t="status">状態</button><button class="tab" data-t="save">記録</button><button class="tab" data-t="set">設定</button><button class="x" id="mClose">閉じる</button></div><div id="mapPage" class="page"><canvas></canvas><p></p></div><div id="page" class="page"></div></div>`;for(const i of document.querySelectorAll(".act"))this.btn[i.dataset.k]=i;this.makeBase(),this.bindTouch(),this.bindKeys(),this.layout(),addEventListener("resize",()=>{this.layout(),this.paused&&this.drawMap()}),kt("#menuBtn").onclick=()=>this.open("map"),kt("#mini").onclick=()=>this.open("map"),kt("#mClose").onclick=()=>this.close(),document.querySelectorAll(".tab").forEach(i=>i.onclick=()=>{this.h.sound("ui"),this.open(i.dataset.t)}),kt("#edOk").onclick=()=>this.edit(!1),kt("#edReset").onclick=()=>{this.h.settings.layout={},this.layout(),gs(this.h.settings)},addEventListener("contextmenu",i=>{i.target instanceof HTMLTextAreaElement||i.preventDefault()});for(const i of["gesturestart","gesturechange"])document.addEventListener(i,s=>s.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest(".page")||i.preventDefault()},{passive:!1})}w;fog;h;input={x:0,y:0,dash:!1,jump:!1,jumpHeld:!1,dodge:!1,glide:!1,interact:!1,attack:!1,guard:!1,yaw:0,pitch:0};skillTap=!1;lockTap=!1;cam;look={x:0,y:0,zoom:1};fruitTap=!1;paused=!1;editing=!1;pin;keys=new Set;stickId=-1;sx=0;sy=0;cams=new Map;btn={};latch=!1;base;lag=1;tab="map";mz=1;mx=0;my=0;dashBtn=!1;bindTouch(){const t=kt("#gl"),e=kt("#stick"),n=e.firstElementChild,i=()=>{const a=this.h.settings.mirror,o=kt("#ui").getBoundingClientRect(),l=this.h.settings.layout.stick,c=l?l[0]*o.width:118,h=l?(1-l[1])*o.height:o.height-112;e.style.left=(a?o.width-c:c)+"px",e.style.top=h+"px",n.style.transform="",e.classList.remove("on","dash")};this.home=i,t.addEventListener("pointerdown",a=>{if(this.paused||this.editing)return;a.preventDefault(),window.focus(),this.reading&&performance.now()-this.readT>300&&this.closeRead(),a.isPrimary&&(this.stickId>=0||this.cams.size)&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,this.cams.clear(),i());try{t.setPointerCapture(a.pointerId)}catch{}const o=innerWidth,l=this.h.settings.mirror?a.clientX>o*.55:a.clientX<o*.45;a.button===0&&l&&this.stickId<0&&a.clientY>innerHeight*.3?(this.stickId=a.pointerId,this.sx=a.clientX,this.sy=a.clientY,e.style.left=this.sx+"px",e.style.top=this.sy+"px",e.classList.add("on")):this.cams.set(a.pointerId,[a.clientX,a.clientY])}),t.addEventListener("pointermove",a=>{if(a.pointerId===this.stickId){let h=a.clientX-this.sx,u=a.clientY-this.sy;const f=Math.hypot(h,u),d=52;if(f>d*1.9){const v=1-d*1.9/f;this.sx+=h*v,this.sy+=u*v,e.style.left=this.sx+"px",e.style.top=this.sy+"px"}const g=Math.min(1,f/d);h=f?h/f*g:0,u=f?u/f*g:0,this.input.x=h,this.input.y=u,this.latch=this.h.settings.autoDash&&f>d*1.6,e.classList.toggle("dash",this.latch),n.style.transform=`translate(${h*d}px,${u*d}px)`;return}const o=this.cams.get(a.pointerId);if(!o)return;const l=a.clientX-o[0],c=a.clientY-o[1];if(this.cams.size===2){const h=[...this.cams].find(([d])=>d!==a.pointerId)[1],u=Math.hypot(o[0]-h[0],o[1]-h[1]),f=Math.hypot(a.clientX-h[0],a.clientY-h[1]);u>10&&(this.look.zoom*=Tt(u/f,.8,1.25))}else this.look.x+=l,this.look.y+=c;o[0]=a.clientX,o[1]=a.clientY});const s=a=>{a.pointerId===this.stickId&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,i()),this.cams.delete(a.pointerId)};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("wheel",a=>{this.look.zoom*=1+Tt(a.deltaY,-100,100)*.001},{passive:!0});for(const a in this.btn){const o=this.btn[a];let l=-1,c=0,h=0;o.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation();try{o.setPointerCapture(f.pointerId)}catch{}l=f.pointerId;const d=o.getBoundingClientRect();c=f.clientX-(d.left+d.width/2),h=f.clientY-(d.top+d.height/2),!this.editing&&(o.classList.add("down"),this.press(a,!0))}),o.addEventListener("pointermove",f=>{if(!this.editing||f.pointerId!==l)return;const d=Tt((f.clientX-c)/innerWidth,.04,.96),g=Tt((f.clientY-h)/innerHeight,.06,.95);this.h.settings.layout[a]=[1-d,1-g],this.layout()});const u=f=>{if(f.pointerId===l){if(l=-1,o.classList.remove("down"),this.editing){gs(this.h.settings);return}this.press(a,!1)}};o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o.addEventListener("lostpointercapture",u)}addEventListener("blur",()=>{this.keys.clear(),this.stickId<0&&(this.input.x=this.input.y=0)})}home=()=>{};press(t,e){const n=this.input;t==="jump"?(e&&(n.jump=!0),n.jumpHeld=e):t==="dash"?this.dashBtn=e:t==="guard"?n.guard=e:e&&(t==="dodge"?n.dodge=!0:t==="attack"?n.attack=!0:t==="skill"?this.skillTap=!0:t==="lock"?this.lockTap=!0:t==="glide"?n.glide=!0:t==="use"?n.interact=!0:t==="fruit"&&(this.fruitTap=!0))}release(){this.keys.clear(),this.stickId=-1,this.cams.clear(),this.latch=!1,this.dashBtn=!1,this.input.x=this.input.y=0,this.input.jumpHeld=this.input.guard=!1,this.home();for(const t in this.btn)this.btn[t].classList.remove("down")}bindKeys(){const t={Space:"jump",ControlLeft:"dodge",KeyQ:"dodge",KeyF:"glide",KeyJ:"attack",KeyK:"guard",KeyR:"skill",KeyL:"lock",KeyE:"use",Digit1:"fruit"};addEventListener("keydown",e=>{if(!e.repeat){if(e.code==="Escape"||e.code==="KeyM"){this.paused?this.close():kt("#game").hidden||this.open("map");return}this.paused||(this.keys.add(e.code),t[e.code]&&(e.preventDefault(),this.press(t[e.code],!0)))}}),addEventListener("keyup",e=>{this.keys.delete(e.code),t[e.code]&&this.press(t[e.code],!1)})}poll(){const t=this.keys,e=this.input,n=(i,s)=>t.has(i)||t.has(s)?1:0;if(this.stickId<0){const i=n("KeyD","ArrowRight")-n("KeyA","ArrowLeft"),s=n("KeyS","ArrowDown")-n("KeyW","ArrowUp"),a=Math.hypot(i,s)||1;e.x=i/a,e.y=s/a}return e.dash=this.dashBtn||this.latch||n("ShiftLeft","ShiftRight")===1,e}endFrame(){const t=this.input;t.jump=t.dodge=t.glide=t.interact=t.attack=!1,this.fruitTap=this.skillTap=this.lockTap=!1,this.look.x=this.look.y=0,this.look.zoom=1}layout(){const t=this.h.settings,e=innerWidth,n=innerHeight;document.documentElement.style.setProperty("--b",String(t.btn*(n<e&&n<385?Tt(n/385,.74,1):1)));const i=n>e,s=n<e&&n<385?Tt(n/385,.74,1):1;for(const[a,,o,l]of Hl){const[c,h]=i&&Rm[a]||[o,l],u=this.btn[a],f=t.layout[a],d=f?f[0]*100+"%":`calc(${c*t.btn*s}px + ${t.mirror?"var(--sl)":"var(--sr)"})`;u.style.left=u.style.right="",t.mirror?(u.style.left=d,u.style.transform="translate(-50%,50%)"):(u.style.right=d,u.style.transform=""),u.style.bottom=f?f[1]*100+"%":`calc(${h*t.btn*s}px + var(--sb))`}this.home()}edit(t){this.editing=t,kt("#game").classList.toggle("edit",t),kt("#editBar").hidden=!t,t?kt("#menu").hidden=!0:(gs(this.h.settings),this.open("set"))}show(t){kt("#game").hidden=!t,kt("#title").hidden=t,t&&this.layout()}toast(t){const e=document.createElement("div");for(e.textContent=t,kt("#toast").append(e);kt("#toast").children.length>3;)kt("#toast").firstChild.remove();setTimeout(()=>e.remove(),3200)}arrive(t,e){const n=kt("#place");n.querySelector("h2").textContent=t,n.querySelector("p").textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}diagnose(t){let e=kt("#diag");if(e||(e=document.createElement("div"),e.id="diag",kt("#game").append(e),e.onclick=()=>{this.diagOff=!0,e.remove()}),this.diagOff){e.remove();return}e.textContent=["うまく動いていないようです。メニューの「記録」→「復帰する」を試し、直らなければこの表示を撮って送ってください（タップで消す）",...t].join(`
`)}diagOff=!1;read(t,e){const n=kt("#read");n.innerHTML="<small></small><span></span><u>タップで閉じる</u>",n.querySelector("small").textContent=t,n.querySelector("span").textContent=e,n.querySelector("u").textContent="画面をタップすると閉じる",this.readT=performance.now(),n.hidden=!1}readT=0;get reading(){return!kt("#read").hidden}closeRead(){kt("#read").hidden=!0}quest(t,e){const n=kt("#quest");n.hidden=!t;const i=t+"|"+e;n.dataset.s!==i&&(n.dataset.s=i,n.innerHTML="<b></b><span></span>",n.firstElementChild.textContent=t,n.lastElementChild.textContent=e)}V=new D;to(t){if(!this.cam)return null;const e=this.V.copy(t).project(this.cam);return e.z>1||Math.abs(e.x)>1.1||Math.abs(e.y)>1.1?null:[(e.x*.5+.5)*innerWidth,(-e.y*.5+.5)*innerHeight]}float(t,e,n=""){const i=this.to(e);if(!i)return;const s=kt("#float");s.childElementCount>14&&s.firstElementChild.remove();const a=document.createElement("span");a.textContent=t,a.className=n,a.style.left=i[0]+(Math.random()-.5)*24+"px",a.style.top=i[1]+"px",a.addEventListener("animationend",()=>a.remove()),s.append(a)}bars=[];foes(t,e){for(;this.bars.length<t.length;){const a=document.createElement("div");a.innerHTML="<i></i>",kt("#foes").append(a),this.bars.push(a)}let n=null;this.bars.forEach((a,o)=>{const l=t[o],c=l&&this.to(l.p);a.hidden=!c,c&&(a.style.transform=`translate(${c[0]}px,${c[1]}px)`,a.firstElementChild.style.transform=`scaleX(${l.r})`,l.lock&&(n=[c[0],c[1]]))});const i=kt("#boss");if(i.hidden=!e,e){const a=i.querySelector("b");a.textContent!==e.n&&(a.textContent=e.n),i.querySelector(".bar i").style.transform=`scaleX(${e.r})`,i.querySelector(".poise i").style.transform=`scaleX(${e.s})`,e.lock&&(n=this.to(e.lock))}const s=kt("#aim");s.hidden=!n,n&&(s.style.transform=`translate(${n[0]}px,${n[1]}px)`)}rpg={lv:1,xp:0,need:1,shards:0,gauge:0,near:!1,locked:!1,guard:!1};extra=()=>[];hudT=0;hud(t,e,n,i,s,a,o,l){const c=t.hp/t.maxHp;this.lag=this.lag>c?Math.max(c,this.lag-e*.35):c,kt("#hp .now").style.transform=`scaleX(${c})`,kt("#hp .lag").style.transform=`scaleX(${this.lag})`;const h=kt("#stam"),u=t.st/t.maxSt;h.classList.toggle("off",u>.995||!o),o&&(h.style.transform=`translate(${o[0]+34}px,${o[1]-40}px)`);const f=kt("#sr");f.setAttribute("stroke-dashoffset",String(138.2*(1-u))),f.setAttribute("stroke",t.tired?"#e2553f":u<.25?"#f0b64a":"#9be36a");const d=kt("#prompt");if(d.hidden=!a,a&&(d.textContent=a),(this.hudT-=e)>0)return;this.hudT=.08,kt("#hp span").textContent=`HP ${Math.ceil(t.hp)} / ${t.maxHp}　Lv ${this.rpg.lv}　欠片 ${this.rpg.shards}`,kt("#hp .xp").style.transform=`scaleX(${this.rpg.xp/this.rpg.need})`;const g=t.state,v=(x,y,_,w)=>{const b=this.btn[x];if(b.classList.toggle("dim",y),_){const T=b.querySelector("span");T.textContent!==_&&(T.textContent=_,b.setAttribute("aria-label",_),b.querySelector("svg").outerHTML=da(w??x))}};v("jump",t.tired&&g==="ground",g==="dive"?"浮上":g==="climb"?"飛び登り":"ジャンプ"),v("glide",!(g==="air"||g==="glide"||g==="swim"||g==="climb"),g==="swim"?"潜る":g==="glide"?"たたむ":"滑空",g==="swim"?"dive":"glide"),v("dodge",t.tired||g==="air",g==="climb"?"手を離す":"回避"),v("dash",t.tired,g==="glide"?"急降下":"ダッシュ"),v("guard",t.tired||g!=="ground"),v("attack",!(g==="ground"||g==="attack"||g==="air"||g==="glide"),g==="air"||g==="glide"?"落下斬り":"攻撃"),v("skill",this.rpg.gauge<100),this.btn.skill.style.setProperty("--g",this.rpg.gauge+"%"),this.btn.skill.classList.toggle("full",this.rpg.gauge>=100),v("lock",!this.rpg.near,this.rpg.locked?"解除":"注視"),v("use",!a),v("fruit",!s||t.hp>=t.maxHp),this.btn.fruit.querySelector("em").textContent=String(s);const m=Math.floor(i),p=Math.floor(i%1*60);kt("#clock").textContent=`${m<5?"夜":m<7?"夜明け":m<17?"昼":m<19?"夕暮れ":"夜"}  ${m}:${String(p).padStart(2,"0")}`,this.mini(t,n,l),this.compass(t,n,l)}makeBase(){const e=this.w.d,n=this.base=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d"),s=i.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){const l=o*8-2044,c=a*8-2044,h=e.height(l,c),u=e.normal(l,c,[0,1,0],6),f=Tt(.62-u[0]*.75-u[2]*.75,.25,1.35),d=e.mask(l,c,0),g=e.mask(l,c,1),v=h<0||e.water(l,c)>-1e8;let m=176,p=168,x=122;d>.25&&(m=112,p=128,x=88),u[1]<.78&&(m=142,p=132,x=116),h>430&&u[1]>.55&&(m=226,p=228,x=230),g>.4&&(m=214,p=188,x=134),v&&(m=84,p=124,x=138);const y=v?1:f,_=(a*512+o)*4,w=!v&&Math.floor(h/40)!==Math.floor(e.height(l+8,c)/40)?.86:1;s.data[_]=m*y*w,s.data[_+1]=p*y*w,s.data[_+2]=x*y*w,s.data[_+3]=255}i.putImageData(s,0,0)}fogC=document.createElement("canvas");fogLayer(){if(this.fog.dirty){this.fog.dirty=!1;const t=this.fogC;t.width=t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64);for(let i=0;i<64;i++)for(let s=0;s<64;s++){const a=(i*64+s)*4;n.data[a]=38,n.data[a+1]=44,n.data[a+2]=48,n.data[a+3]=this.fog.has(s,i)?0:247}e.putImageData(n,0,0)}return this.fogC}arrow(t,e,n,i,s){t.save(),t.translate(e,n),t.rotate(i),t.beginPath(),t.moveTo(0,-s),t.lineTo(s*.68,s*.8),t.lineTo(0,s*.4),t.lineTo(-s*.68,s*.8),t.closePath(),t.fillStyle="#fff",t.strokeStyle="#1b2226",t.lineWidth=s*.22,t.stroke(),t.fill(),t.restore()}mini(t,e,n){const i=kt("#mini canvas"),s=i.getContext("2d"),a=208,o=.62;s.setTransform(1,0,0,1,0,0),s.fillStyle="#26303a",s.fillRect(0,0,a,a),s.translate(a/2,a/2),s.rotate(e),s.scale(o,o),s.translate(-t.pos.x,-t.pos.z),s.imageSmoothingEnabled=!0,s.drawImage(this.base,-2048,-2048,4096,4096),s.drawImage(this.fogLayer(),-2048,-2048,4096,4096);const l=150,c=(h,u,f,d)=>{let g=h-t.pos.x,v=u-t.pos.z;const m=Math.hypot(g,v);m>l&&(g*=l/m,v*=l/m),s.beginPath(),s.arc(t.pos.x+g,t.pos.z+v,d/o,0,7),s.fillStyle=f,s.fill(),s.strokeStyle="#1b2226",s.lineWidth=2/o,s.stroke()};for(const h of this.w.places)this.known.has(h.id)&&Math.hypot(h.x-t.pos.x,h.z-t.pos.z)<l&&c(h.x,h.z,"#f0dba4",6);n&&c(n[0],n[1],"#ffb43c",8),this.pin&&c(this.pin[0],this.pin[1],"#6ee7ff",7),s.setTransform(1,0,0,1,0,0),this.arrow(s,a/2,a/2,e+Math.PI-t.yaw,13)}known=new Set;compass(t,e,n){const i=kt("#comp"),s=i.clientWidth,a=i.clientHeight;if(!s)return;const o=Math.min(2,devicePixelRatio||1);i.width!==Math.round(s*o)&&(i.width=Math.round(s*o),i.height=Math.round(a*o));const l=i.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,s,a);const c=Math.PI*1.1,h=(f,d)=>{let g=f+e;g=Math.atan2(Math.sin(g),Math.cos(g)),Math.abs(g)<c/2&&d(s/2+g/c*s,1-(Math.abs(g)/(c/2))**3)};l.textAlign="center",l.shadowColor="#000",l.shadowBlur=3;for(let f=0;f<24;f++)h(f/24*Math.PI*2,(d,g)=>{l.globalAlpha=g,l.fillStyle="#f4efe2",f%6===0?(l.font="600 14px sans-serif",l.fillText(["北","東","南","西"][f/6],d,16)):l.fillRect(d-.5,8,1,f%3?5:9)});const u=(f,d,g)=>h(Math.atan2(f-t.pos.x,-(d-t.pos.z)),(v,m)=>{l.globalAlpha=Math.max(.35,m),l.fillStyle=g,l.beginPath(),l.moveTo(v,20),l.lineTo(v+5,28),l.lineTo(v-5,28),l.fill()});for(const f of this.w.places)this.known.has(f.id)&&Math.hypot(f.x-t.pos.x,f.z-t.pos.z)<700&&u(f.x,f.z,"#f0dba4");n&&u(n[0],n[1],"#ffb43c"),this.pin&&u(this.pin[0],this.pin[1],"#6ee7ff"),l.globalAlpha=1}player;drawMap(){const t=kt("#mapPage canvas"),e=t.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1);if(!e.width)return;t.width=e.width*n,t.height=e.height*n;const i=t.getContext("2d");i.scale(n,n),i.fillStyle="#26303a",i.fillRect(0,0,e.width,e.height);const s=Math.min(e.width,e.height)/4096*this.mz,a=e.width/2-this.mx*s,o=e.height/2-this.my*s,l=u=>a+u*s,c=u=>o+u*s;i.imageSmoothingQuality="high",i.drawImage(this.base,l(-2048),c(-2048),4096*s,4096*s),i.drawImage(this.fogLayer(),l(-2048),c(-2048),4096*s,4096*s),i.textAlign="center";for(const u of this.w.places)this.known.has(u.id)&&(i.beginPath(),i.arc(l(u.x),c(u.z),5,0,7),i.fillStyle="#f0dba4",i.strokeStyle="#1b2226",i.lineWidth=2,i.stroke(),i.fill(),i.font='13px "Hiragino Sans","Noto Sans JP",sans-serif',i.lineWidth=4,i.lineJoin="round",i.strokeText(u.name,l(u.x),c(u.z)-11),i.fillText(u.name,l(u.x),c(u.z)-11));this.pin&&(i.beginPath(),i.arc(l(this.pin[0]),c(this.pin[1]),6,0,7),i.fillStyle="#6ee7ff",i.stroke(),i.fill());const h=this.player;h&&this.arrow(i,l(h.pos.x),c(h.pos.z),Math.PI-h.yaw,12),kt("#mapPage p").textContent=`踏破率 ${(this.fog.rate*100).toFixed(1)}%　タップで目印`,this.toW=(u,f)=>[(u-e.left-a)/s,(f-e.top-o)/s],this.mS=s}toW=()=>[0,0];mS=1;bindMap(){const t=kt("#mapPage canvas");if(t.dataset.b)return;t.dataset.b="1";const e=new Map;let n=0;t.addEventListener("pointerdown",s=>{try{t.setPointerCapture(s.pointerId)}catch{}e.set(s.pointerId,[s.clientX,s.clientY]),e.size===1&&(n=0)}),t.addEventListener("pointermove",s=>{const a=e.get(s.pointerId);if(a){if(e.size===2){const o=[...e].find(([h])=>h!==s.pointerId)[1],l=Math.hypot(a[0]-o[0],a[1]-o[1]),c=Math.hypot(s.clientX-o[0],s.clientY-o[1]);l>5&&(this.mz=Tt(this.mz*c/l,1,9)),n=99}else n+=Math.abs(s.clientX-a[0])+Math.abs(s.clientY-a[1]),this.mx=Tt(this.mx-(s.clientX-a[0])/this.mS,-2048,2048),this.my=Tt(this.my-(s.clientY-a[1])/this.mS,-2048,2048);a[0]=s.clientX,a[1]=s.clientY,this.drawMap()}});const i=s=>{if(e.delete(s.pointerId)&&n<9&&s.type==="pointerup"){const a=this.toW(s.clientX,s.clientY);this.pin=this.pin&&Math.hypot(this.pin[0]-a[0],this.pin[1]-a[1])*this.mS<18?void 0:a,this.h.sound("ui"),this.drawMap()}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{this.mz=Tt(this.mz*(1-s.deltaY*.0012),1,9),this.drawMap()},{passive:!0})}counts=()=>({crystals:0,chests:[0,0],places:[0,0],play:0});open(t){this.paused||(this.paused=!0,this.release(),this.h.pause(!0),this.player&&(this.mz=2.2,this.mx=this.player.pos.x,this.my=this.player.pos.z)),this.tab=t,kt("#menu").hidden=!1,document.querySelectorAll(".tab").forEach(n=>n.classList.toggle("on",n.dataset.t===t)),kt("#mapPage").hidden=t!=="map";const e=kt("#page");e.hidden=t==="map",e.scrollTop=0,t==="map"?(this.bindMap(),this.drawMap()):t==="status"?this.status(e):t==="save"?this.saves(e):this.sets(e)}close(){kt("#menu").hidden=!0,this.paused=!1,this.release(),this.h.pause(!1)}row(t,e,n,i){const s=document.createElement("div");s.className="row";const a=document.createElement("div");if(a.textContent=e,n){const o=document.createElement("small");o.textContent=n,a.append(o)}return s.append(a),i&&s.append(i),t.append(s),s}txt(t){const e=document.createElement("b");return e.textContent=t,e.style.whiteSpace="nowrap",e}status(t){t.innerHTML="";const e=this.player,n=this.counts();this.row(t,"体力","",this.txt(`${Math.ceil(e.hp)} / ${e.maxHp}`));for(const[i,s,a]of this.extra())this.row(t,i,s,this.txt(a));this.row(t,"スタミナ上限","風晶石に触れるごとに 10 増える",this.txt(`${e.maxSt}`)),this.row(t,"風晶石","各地の高みや洞に浮かぶ緑の石",this.txt(`${n.crystals} 個`)),this.row(t,"宝箱","",this.txt(`${n.chests[0]} / ${n.chests[1]}`)),this.row(t,"訪れた場所","",this.txt(`${n.places[0]} / ${n.places[1]}`)),this.row(t,"地図の踏破率","",this.txt(`${(this.fog.rate*100).toFixed(1)}%`)),this.row(t,"冒険時間","",this.txt(`${Math.floor(n.play/3600)}時間${Math.floor(n.play/60%60)}分`))}button(t,e,n=!1){const i=document.createElement("button");return i.className="btn"+(n?" main":""),i.textContent=t,i.style.minWidth="104px",i.onclick=()=>{this.h.sound("ui"),e()},i}saves(t){t.innerHTML="";const e=n=>{const i=this.h.slot(n);return i?new Date(i.at).toLocaleString("ja-JP",{dateStyle:"short",timeStyle:"short"}):"記録なし"};for(const n of["manual","auto"]){const i=document.createElement("div");i.className="btns",i.style.flexWrap="nowrap";const s=this.button("読み込む",()=>{this.close(),this.h.onLoad(n)});s.disabled=!this.h.slot(n),n==="manual"&&i.append(this.button("記録する",()=>{this.toastSave(this.h.onSave()),this.saves(t)},!0)),i.append(s),this.row(t,n==="manual"?"手動の記録":"自動の記録",e(n)+(n==="auto"?"（1分ごとと、発見や宝箱のたびに保存）":""),i)}this.row(t,"動けなくなったとき","最後に立っていた安全な場所へ戻ります。持ち物や記録はそのままです",this.button("復帰する",()=>{this.close(),this.h.rescue()})),this.row(t,"オフライン",Ji.text(),this.txt(Ji.ready?"使えます":"－")),this.transfer(t),this.row(t,"タイトルへ戻る","自動の記録に保存してから戻ります",this.button("戻る",()=>{this.close(),this.h.onTitle()}))}transfer(t){const e=document.createElement("textarea"),n=document.createElement("div");n.className="btns",e.id="saveCode",e.rows=2,e.placeholder="引き継ぎコード",e.setAttribute("aria-label","引き継ぎコード"),e.spellcheck=!1,e.addEventListener("keydown",o=>o.stopPropagation());let i=!1;const s=!!(this.h.slot("manual")||this.h.slot("auto")),a=this.button("取り込む",()=>{const o=J0(e.value);if(!o){this.toast(e.value.trim()?"コードが正しくありません。全体を貼り付けてください":"先にコードを貼り付けてください");return}if(s&&!i){i=!0,a.textContent="置き換える",this.toast("いまの記録は消えます。よければもう一度押してください");return}if(!so("manual",{...o,at:Date.now()})){this.toastSave(!1);return}this.close(),this.h.onLoad("manual")});n.append(this.button("書き出す",()=>{this.h.onSave();const o=this.h.slot("manual");if(!o){this.toastSave(!1);return}e.value=Z0(o),e.focus(),e.select();const l=()=>this.toast("コードを長押しして、すべてコピーしてください");try{navigator.clipboard.writeText(e.value).then(()=>this.toast("引き継ぎコードをコピーしました"),l)}catch{l()}}),a),this.row(t,"記録の引き継ぎ","「書き出す」でコードをコピーし、移す先のこの画面に貼り付けて「取り込む」を押します",n),t.append(e)}toastSave(t){this.toast(t?"記録しました":"記録できませんでした（保存領域が使えません）")}seg(t,e,n){const i=document.createElement("div");i.className="seg";for(const[s,a]of t){const o=document.createElement("button");o.textContent=s,o.className=a===e?"on":"",o.onclick=()=>{this.h.sound("ui"),n(a),gs(this.h.settings),this.h.onSettings(),this.layout();const l=kt("#page").scrollTop;this.sets(kt("#page")),kt("#page").scrollTop=l},i.append(o)}return i}range(t,e,n,i,s,a){const o=document.createElement("input");return o.type="range",o.min=String(t),o.max=String(e),o.step=String(n),o.value=String(i),o.setAttribute("aria-label",s),o.oninput=()=>{a(+o.value),this.h.onSettings(),this.layout()},o.onchange=()=>gs(this.h.settings),o}sets(t){t.innerHTML="";const e=this.h.settings,n=[["入",!0],["切",!1]];this.row(t,"画質",`いまの画質：${this.h.tierName()}。自動は処理速度を見て切り替えます`,this.seg([["自動","auto"],["省電力","low"],["標準","mid"],["高","high"]],e.tier,i=>e.tier=i)),this.row(t,"フレームレート","30は電池と発熱を抑えます",this.seg([["30",30],["60",60]],e.fps,i=>e.fps=i)),this.row(t,"カメラの速さ","",this.range(.3,2.5,.05,e.sens,"カメラの速さ",i=>e.sens=i)),this.row(t,"カメラの上下を反転","",this.seg(n,e.invert,i=>e.invert=i)),this.row(t,"カメラの自動追従","走ると進む方向へゆっくり向きます。片手で遊ぶときに便利です",this.seg(n,e.autoCam,i=>e.autoCam=i)),this.row(t,"スティックで自動ダッシュ","円の外まで倒し続けるとダッシュします",this.seg(n,e.autoDash,i=>e.autoDash=i)),this.row(t,"左右を入れ替える","左利き向けの配置",this.seg(n,e.mirror,i=>{e.mirror=i,e.layout={}})),this.row(t,"ボタンの大きさ","",this.range(.75,1.35,.05,e.btn,"ボタンの大きさ",i=>e.btn=i)),this.row(t,"ボタンの配置","指で動かして好きな位置に置けます",this.button("編集する",()=>this.edit(!0))),this.row(t,"音量","",this.range(0,1,.05,e.vol,"音量",i=>e.vol=i)),this.row(t,"描画の状態",this.h.stats())}}const Dm=42,Vl=120,ke=D;function Gl(r,t){const e={p:[],n:[],d:[],u:[],ix:[]},n=pr(r*100+7),i=[],s=(u,f,d)=>{const g=e.p.length/3;u.forEach((v,m)=>{const p=new ke().subVectors(u[Math.min(m+1,u.length-1)],u[Math.max(m-1,0)]).normalize(),x=new ke(0,0,1).cross(p);x.lengthSq()<.01&&x.set(1,0,0),x.normalize();const y=new ke().crossVectors(p,x);for(let _=0;_<=d;_++){const w=_/d*6.28318,b=x.clone().multiplyScalar(Math.cos(w)).addScaledVector(y,Math.sin(w));e.p.push(v.x+b.x*f[m],v.y+b.y*f[m],v.z+b.z*f[m]),e.n.push(b.x,b.y,b.z),e.d.push(0,Math.min(1,Math.max(0,v.y-1)/9),.75,0),e.u.push(_/d*Math.max(1,Math.round(f[0]*4)),v.y*.5)}});for(let v=0;v<u.length-1;v++)for(let m=0;m<d;m++){const p=g+v*(d+1)+m;e.ix.push(p,p+d+1,p+1,p+1,p+d+1,p+d+2)}},a=(u,f,d,g,v)=>{const m=[u.clone()],p=[g],x=v===0?7:4,y=f.clone(),_=[];for(let b=1;b<=x;b++)y.x+=(n()-.5)*.3,y.z+=(n()-.5)*.3,y.y+=(v?.09:0)+(n()-.5)*.1,y.normalize(),m.push(m[b-1].clone().addScaledVector(y,d/x)),p.push(g*(1-b/x*(v?.75:.6))),_.push([m[b],y.clone(),p[b]]);v===0&&(p[0]*=1.7),(v<2||t===0)&&s(m,p,t===0?[9,5,3][v]:[5,3,3][v]),v<2?_.forEach(([b,T,C],S)=>{if(v===0&&S<2)return;const M=v===0?S===x-1?4:3:(S===x-1,2);for(let P=0;P<M;P++){const L=P*(6.283/M)+S*2.4+n(),B=v===0?.25+.5*(S/x)+(S===x-1?.5:0):.25+n()*.4,H=new ke(Math.cos(L),B,Math.sin(L)).addScaledVector(T,.45).normalize();a(b,H,d*(v===0?.52*(1.1-S/x*.45):.55)*(.8+n()*.4),C*.55,v+1)}}):_.forEach(([b,T],C)=>{C>=1&&i.push({c:b,dir:T,s:1})})};let o=new ke(0,6,0),l=11;if(r===1){l=17,s([0,.05,.3,.7,1].map(f=>new ke(Math.sin(f*3)*.12,f*l*.97,0)),[.52,.34,.24,.12,.02],t?5:8);const u=t?11:19;for(let f=0;f<u;f++){const d=f/(u-1),g=l*(.13+.83*d),v=3.9*(1-d)**.85*(.9+n()*.2)+.45,m=t?5:Math.round(8-3*d);for(let p=0;p<m;p++){const x=p/m*6.283+f*1.9+n()*.4,y=new ke(Math.cos(x),-.24+.55*d,Math.sin(x)).normalize();c(new ke(0,g,0),y,v*(.85+n()*.3),v*(t?.95:.62),1,.35,t===0?2:1)}}o.set(0,7,0)}else r===0?(a(new ke,new ke(.05,1,0),7.6,.42,0),o.set(0,6.6,0)):(a(new ke,new ke(.06,1,.03),9.4,.2,0),o.set(0,7.5,0));function c(u,f,d,g,v,m,p){const x=new ke(-f.z,0,f.x).normalize();r!==1&&x.applyAxisAngle(f,(n()-.5)*2.6);const y=new ke().crossVectors(x,f).normalize();y.y<0&&y.negate();const _=e.p.length/3;u.clone().sub(o).length();for(let w=0;w<=p;w++)for(const b of[-1,1]){const T=w/p,C=u.clone().addScaledVector(f,d*T).addScaledVector(x,b*g*.5);C.y-=m*T*T*d*.35;const S=C.clone().sub(o);S.y*=r===1?.25:.8;const M=(r===1?new ke(C.x,.9,C.z):S.clone().addScaledVector(y,.6)).normalize();e.p.push(C.x,C.y,C.z),e.n.push(M.x,M.y,M.z);const P=r===1?.25+.75*T:Math.min(1,.3+(S.length()/4.6)**1.5*.7)*(C.y>o.y?1:.8);e.d.push(1,Math.min(1,C.y/10)*(.4+.6*T),P,v),e.u.push((v+.5+b*.49)/3,.02+T*.96)}for(let w=0;w<p;w++){const b=_+w*2;e.ix.push(b,b+1,b+2,b+1,b+3,b+2)}}if(r!==1){const u=t?4:1,f=(r===0?2.15:1.5)*(t?1.95:1);for(let d=0;d<i.length;d+=u){const g=i[d],v=n()*6.283,m=g.dir.clone().add(new ke(Math.cos(v)*.9,n()*.7-(r===2?.75:.25),Math.sin(v)*.9)).normalize();c(g.c.clone().addScaledVector(m,-.35*f),m,f*(.85+n()*.4),f*(.9+n()*.3),r,r===2?.6:.15,1)}}const h=new he;return h.setAttribute("position",new Pt(e.p,3)),h.setAttribute("normal",new Pt(e.n,3)),h.setAttribute("aD",new Pt(e.d,4)),h.setAttribute("uv",new Pt(e.u,2)),h.setIndex(e.ix),h}const Wl=Zn+`in vec4 aD,aI,aJ;uniform vec2 uFade;out vec3 vW,vN;out vec4 vD;out vec2 vU;out float vF;flat out float vR;
void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=R*(position*vec3(aI.w,aI.w*aJ.z,aI.w));float ph=dot(aI.xz,vec2(.13,.17));float g=vn(aI.xz*.03-uWind.xy*uTime*.5);p.xz+=uWind.xy*uWind.z*aD.y*aD.y*(.10+.35*g+.10*sin(uTime*1.5+ph))*aI.w;
 if(aD.x>.5)p+=(vec3(sin(uTime*3.1+position.x*2.+ph),sin(uTime*2.7+position.z*2.),cos(uTime*3.3+position.y*2.))*.035*uWind.z*(.4+g));
 vW=p+aI.xyz;vN=R*normal;vD=aD;vU=uv;vR=aJ.y;float d=distance(aI.xyz,uCam);vF=smoothstep(uFade.x-6.,uFade.x,d)*(1.-smoothstep(uFade.y-6.,uFade.y,d));if(uFade.x<=0.)vF=1.-smoothstep(uFade.y-6.,uFade.y,d);
 #ifdef SHADOW
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
 #else
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);
 #endif
}`,Rc="vec3 leafVar(vec3 a,float r,float k){vec3 v=k>.5&&k<1.5?mix(vec3(.75,.95,.95),vec3(1.05,1.05,.8),r):mix(vec3(.78,.92,.75),vec3(1.28,1.08,.72),r*r);return a*v;}",Im=fi+Rc+`in vec3 vW,vN;in vec4 vD;in vec2 vU;in float vF;flat in float vR;uniform sampler2D uLeaf;
void main(){if(vF<.999&&h21(gl_FragCoord.xy+.5)>vF)discard;vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);if(vD.x>.5){vec4 t=texture(uLeaf,vU);float w=fwidth(t.a);if(t.a<.42)discard;vec3 a=leafVar(t.rgb,vR,vD.w)*.9;if(!gl_FrontFacing)a*=.92;gl_FragColor=vec4(fog(lit(a,N,V,.8,0.,vD.z,vW,.75),vW),1.);}
 else{vec3 a=texture(uAlb,vec3(vU,6.)).rgb;vec4 n=texture(uNrm,vec3(vU,6.));if(uPlayer.w>-9.&&vR>=0.){}vec3 T=normalize(cross(vec3(0,1,0),N));N=normalize(N+T*(n.r*2.-1.)*.8+vec3(0,1,0)*(n.g*2.-1.)*.4);if(vD.w<-.5){a=mix(vec3(.62,.60,.55),vec3(.07,.06,.055),smoothstep(.52,.72,vn(vec2(vU.x*3.,vU.y*9.))));}gl_FragColor=vec4(fog(lit(a,N,V,.9,0.,vD.z*(.4+.6*n.b),vW,0.),vW),1.);}}`;class Lm{constructor(t,e){this.d=t;const n=6.4,i=Math.floor(4096/n);for(let s=0;s<i;s++)for(let a=0;a<i;a++){const o=(a+.15+Jt(a,s,1)*.7)*n-2048,l=(s+.15+Jt(a,s,2)*.7)*n-2048,c=t.mask(o,l,0),h=c<.05&&t.mask(o,l,1)<.05&&t.mask(o,l,3)<.05&&Math.hypot(o+40,(l-560)*.8)>170,u=t.height(o,l);if(Jt(a,s,3)>(h?.012:c*.42)||u<8||u>380||t.water(o,l)>-1e8||t.normal(o,l)[1]<.8||Object.values(t.w.sites).some(_=>Math.hypot(_[0]-o,_[2]-l)<24))continue;const d=u>170?.92:u>105?.5:o<-900?.35:.1,g=Jt(a,s,4),v=g<d?1:g<d+(1-d)*.3?2:0,m=(.72+Jt(a,s,5)*.6)*(h?1.15:1)*(o<-700?1.25:1),p={x:o,y:u-.15,z:l,s:m,yaw:Jt(a,s,6)*6.283,k:v,r:(v===0?.45:v===1?.36:.22)*m};this.list.push(p);const x=(Math.floor(o/64)+32)*64+Math.floor(l/64)+32;(this.tiles.get(x)??this.tiles.set(x,[]).get(x)).push(p);const y=(Math.floor(o/8)+256)*512+Math.floor(l/8)+256;(this.grid.get(y)??this.grid.set(y,[]).get(y)).push(p)}for(let s=0;s<3;s++)for(let a=0;a<2;a++){const o=Gl(s,a),l=new rs;l.index=o.index;for(const g in o.attributes)l.setAttribute(g,o.attributes[g]);if(s===2){const g=o.getAttribute("aD");for(let v=0;v<g.count;v++)g.getX(v)<.5&&g.setW(v,-1)}const c=a?1400:220,h=new Yn(new Float32Array(c*4),4),u=new Yn(new Float32Array(c*4),4);h.setUsage(fn),u.setUsage(fn),l.setAttribute("aI",h),l.setAttribute("aJ",u);const f=new re({side:xe,uniforms:Te({uFade:{value:new jt}}),vertexShader:Wl,fragmentShader:we+Im}),d=new ae(l,f);d.frustumCulled=!1,this.group.add(d),this.lods.push({mesh:d,geo:l,a:h,b:u,k:s,l:a,mat:f}),d.userData.depth=new re({side:xe,uniforms:f.uniforms,vertexShader:`#define SHADOW
`+Wl,fragmentShader:"uniform sampler2D uLeaf;in vec4 vD;in vec2 vU;void main(){if(vD.x>.5&&texture(uLeaf,vU).a<.4)discard;gl_FragColor=vec4(1.);}"}),this.casters.push(d)}this.bake(e),this.impostors()}d;group=new Oe;casters=[];list=[];tiles=new Map;lod=1;lods=[];lx=1e9;lz=1e9;grid=new Map;impMat;atlas;atlasN;bake(t){const n=()=>new nn(768,768,{generateMipmaps:!0,minFilter:yn});this.atlas=n(),this.atlasN=n();const i=new Mr(-10,10,10,-10,0,80),s=new fr,a=t.getClearColor(new Wt).clone(),o=t.getClearAlpha(),l=c=>new re({side:xe,uniforms:Te(),vertexShader:"in vec4 aD;out vec3 vN;out vec4 vD;out vec2 vU;void main(){vN=normal;vD=aD;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:we+fi+`in vec3 vN;in vec4 vD;in vec2 vU;uniform sampler2D uLeaf;void main(){vec3 a;if(vD.x>.5){vec4 t=texture(uLeaf,vU);if(t.a<.4)discard;a=t.rgb*.9;}else a=vD.w<-.5?vec3(.45):texture(uAlb,vec3(vU,6.)).rgb;gl_FragColor=${c?"vec4(normalize(vN)*.5+.5,1.)":"vec4(sqrt(a*mix(.55,1.,vD.z)),1.)"};}`});for(const[c,h]of[[this.atlas,!1],[this.atlasN,!0]]){const u=l(h);t.setRenderTarget(c),t.setClearColor(h?8454016:2898460,0),t.clear(),c.scissorTest=!0;for(let f=0;f<3;f++)for(let d=0;d<3;d++){const g=new ae(Gl(f,0),u);g.frustumCulled=!1,s.add(g);const v=d*35*Math.PI/180;i.position.set(0,8.6+Math.sin(v)*40,Math.cos(v)*40),i.lookAt(0,8.6,0),i.updateMatrixWorld(),c.viewport.set(f*256,d*256,256,256),c.scissor.set(f*256,d*256,256,256),t.setRenderTarget(c),t.autoClear=!1,t.render(s,i),s.remove(g),g.geometry.dispose()}c.scissorTest=!1,c.viewport.set(0,0,256*3,256*3)}t.setRenderTarget(null),t.setClearColor(a,o)}impostors(){this.impMat=new re({side:xe,uniforms:Te({uA:{value:this.atlas.texture},uN:{value:this.atlasN.texture},uD:{value:Vl}}),vertexShader:Zn+`in vec4 aI,aJ;uniform float uD;out vec3 vW,vX,vZ;out vec2 vU;out float vE,vF;flat out float vR,vK;
      void main(){vec3 c=aI.xyz+vec3(0,8.6*aI.w*aJ.z,0);vec3 v=uCam-c;float d=length(v);v/=d;vec3 x=normalize(vec3(v.z,0,-v.x));vec3 y=cross(v,x);float s=10.*aI.w;vec3 p=c+x*position.x*s+y*position.y*s*aJ.z;vW=p;vX=x;vZ=normalize(vec3(v.x,0,v.z));float fl=fract(aJ.y*7.)>.5?-1.:1.;vX*=fl;vU=vec2((aJ.w+.5+position.x*.496*fl)/3.,.5+position.y*.496);vE=clamp(asin(clamp(v.y,0.,1.))*57.3/35.,0.,2.);vF=smoothstep(uD-6.,uD,d);vR=aJ.y;vK=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:we+Rc+`in vec3 vW,vX,vZ;in vec2 vU;in float vE,vF;flat in float vR,vK;uniform sampler2D uA,uN;
      void main(){if(vF<.999&&h21(gl_FragCoord.xy+9.5)>vF)discard;float e=floor(vE+h21(gl_FragCoord.xy)*.7+.15);e=min(e,2.);vec2 u=vec2(vU.x,(e+vU.y)/3.);vec4 t=texture(uA,u);if(t.a<.35)discard;vec3 a=t.rgb/max(t.a,.5);a=leafVar(a*a,vR,vK);vec3 n=texture(uN,u).rgb/max(t.a,.5)*2.-1.;vec3 N=normalize(vX*n.x+vec3(0,1,0)*n.y+vZ*n.z);vec3 V=normalize(uCam-vW);gl_FragColor=vec4(fog(lit(a,N,V,.75,0.,.9,vW,.5),vW),1.);}`});const t=new Map;for(const e of this.list){const n=(Math.floor(e.x/512)+4)*16+Math.floor(e.z/512)+4;(t.get(n)??t.set(n,[]).get(n)).push(e)}for(const e of t.values()){const n=new rs;n.setAttribute("position",new Pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Float32Array(e.length*4),s=new Float32Array(e.length*4),a=new Rn;e.forEach((o,l)=>{this.put(i,s,l,o),a.expandByPoint(new ke(o.x,o.y,o.z))}),a.expandByScalar(24),n.setAttribute("aI",new Yn(i,4)),n.setAttribute("aJ",new Yn(s,4)),n.instanceCount=e.length,n.boundingBox=a,n.boundingSphere=a.getBoundingSphere(new Fn),this.group.add(new ae(n,this.impMat))}}put(t,e,n,i){t[n*4]=i.x,t[n*4+1]=i.y,t[n*4+2]=i.z,t[n*4+3]=i.s,e[n*4]=i.yaw,e[n*4+1]=Jt(i.x*10,i.z*10),e[n*4+2]=.9+Jt(i.x*7,i.z*9)*.25,e[n*4+3]=i.k}update(t,e=!1){const n=Dm*this.lod,i=Vl*this.lod;this.impMat.uniforms.uD.value=i;for(const o of this.lods)o.mat.uniforms.uFade.value.set(o.l?n:0,o.l?i+4:n+4);if(!e&&Math.hypot(t.x-this.lx,t.z-this.lz)<5)return;this.lx=t.x,this.lz=t.z;const s=this.lods.map(()=>0),a=i+14;for(let o=Math.floor((t.x-a)/64);o<=Math.floor((t.x+a)/64);o++)for(let l=Math.floor((t.z-a)/64);l<=Math.floor((t.z+a)/64);l++)for(const c of this.tiles.get((o+32)*64+l+32)??[]){const h=Math.hypot(c.x-t.x,c.z-t.z);if(!(h>a))for(let u=0;u<2;u++){if(u===0?h>n+12:h<n-40)continue;const f=c.k*2+u,d=this.lods[f];s[f]>=d.a.count||this.put(d.a.array,d.b.array,s[f]++,c)}}this.lods.forEach((o,l)=>{o.geo.instanceCount=s[l],o.mesh.visible=s[l]>0;for(const c of[o.a,o.b])c.clearUpdateRanges(),c.addUpdateRange(0,s[l]*4),c.needsUpdate=!0})}near(t,e,n){const i=Math.floor(t/8)+256,s=Math.floor(e/8)+256;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)for(const l of this.grid.get((i+a)*512+s+o)??[])n(l)}}const Um=Zn+"in vec4 aF;out vec3 vW;out vec4 vF;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vF=aF;gl_Position=projectionMatrix*viewMatrix*w;}",Nm=we+`in vec3 vW;in vec4 vF;uniform sampler2DArray uNrm;
float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}
vec2 wn(vec2 p,float t){vec2 a=vec2(vn(p*1.+t*.9),vn(p*1.+31.-t*.8)),b=vec2(vn(p*2.3-t*1.3+7.),vn(p*2.3+t*1.1+77.)),c=vec2(vn(p*5.7+t*2.1),vn(p*5.7-t*1.9+13.));return (a-.5)*.9+(b-.5)*.6+(c-.5)*.4;}
void main(){float gh=H(vW.xz);if(abs(vW.x)>2040.||abs(vW.z)>2040.)gh=-60.;float dep=vW.y-gh;if(dep<-.02||(vF.w>.5&&vF.w<1.5&&dep>5.))discard;vec3 vv=uCam-vW;float dist=length(vv);vec3 V=vv/dist;bool below=uCam.y<vW.y;
 float t=uTime;vec2 n;float foam=0.;if(vF.w>.5&&vF.w<1.5){float f1=fract(t*.45),f2=fract(t*.45+.5);vec2 q=vW.xz*.8;vec2 a=wn(q-vF.xy*f1*2.2,t*.4),b=wn(q+17.-vF.xy*f2*2.2,t*.4);n=mix(a,b,abs(f1*2.-1.))*1.1;float sp=length(vF.xy);foam=smoothstep(.62,.95,vn(vW.xz*1.7-vF.xy*t*.8)*.7+min(sp,3.)*.1)*smoothstep(1.2,2.6,sp)*.8;}
 else{float s=vF.w>1.5?.55:1.15;n=wn(vW.xz*s,t*.9)*.55+wn(vW.xz*mat2(.8,.6,-.6,.8)*s*2.7+5.,t*1.3)*.4*(1.-sat(dist/60.))+wn(vW.xz*s*.14+uWind.xy*t*.05,t*.35)*(vF.w>1.5?1.:.22);}
 float damp_=1./(1.+dist*.010);float gst=.5+.75*vn(vW.xz*.012+uWind.xy*t*.06);vec3 N=normalize(vec3(n.x*.27*gst*damp_,1.,n.y*.27*gst*damp_));if(below)N=-N;
 float nv=sat(dot(N,V));float F=.02+.98*pow(1.-nv,5.);vec3 R=reflect(-V,N);R.y=max(R.y,.01);R=normalize(R);
 vec3 sky=skyCol(R);vec3 up=mix(sky,uAmbUp*1.05+uSunCol*.05,uCover*.35);vec3 rf=up;
 // 地形の映り込み：低解像度の高さ場をたどる
 if(uQ>.5&&dist<2600.&&!below&&vF.w<1.5){float s=6.;vec3 p=vW;bool hitB=false;for(int i=0;i<26;i++){p=vW+R*s;float h=hl(p.xz);if(h>p.y){hitB=true;break;}s*=1.24;s+=3.;if(p.y>1050.)break;}
  if(hitB){float a=s/1.24-4.,b=s;for(int i=0;i<4;i++){float c=(a+b)*.5;vec3 q=vW+R*c;if(hl(q.xz)>q.y)b=c;else a=c;}p=vW+R*b;vec3 tn=terrN(p.xz);vec4 mk=masks(p.xz);float rk=smoothstep(.2,.36,1.-tn.y);vec3 al=mix(mix(grassTint(p.xz),vec3(.035,.055,.018),mk.r*.8),vec3(.23,.22,.205),max(rk,smoothstep(230.,360.,p.y)*.85));al=mix(al,vec3(.8,.85,.92),smoothstep(400.,480.,p.y)*smoothstep(.55,.35,1.-tn.y));
   vec3 c=al*(uSunCol*sat(dot(tn,uSun))*texture(uTShadow,mapUV(p.xz)).r+ambient(tn)*mk.b);vec3 e=exp(-vec3(.055,.085,.14)*1e-3*(b+dist)*1.2);rf=c*e+sky*(1.-e);}}
 float sh=shadowAt(vW,vec3(0,1,0),1.);vec3 hv=normalize(V+uSun);float ro=.045+.10*sat(dist/900.);float sp=min(ggx(sat(dot(N,hv)),sqrt(ro)),900.)*.25;
 vec3 abso=exp(-vec3(.42,.105,.085)*dep/max(abs(V.y),.28)*.75);vec3 body=vec3(.010,.062,.070)*(uSunCol*sat(uSun.y)*.55*sh+uAmbUp*1.2);
 if(vF.w>1.5)body=mix(vec3(.02,.12,.13),vec3(.004,.032,.062),smoothstep(0.,26.,dep))*(uSunCol*sat(uSun.y)*.6*sh+uAmbUp*1.2);
 float shore=smoothstep(vF.w>1.5?.4:.55,.0,dep);float w=vn(vW.xz*2.1+n*2.)*.6+vn(vW.xz*6.)*.4;float ln=sin(dep*(vF.w>1.5?3.2:9.)-t*1.4+w*4.)*.5+.5;foam=max(foam,shore*smoothstep(.42,.75,w*.7+ln*.45)*(vF.w>1.5?1.:.55));
 if(vF.w>1.5){float d2=smoothstep(1.8,.2,dep);float br=pow(ln,6.);foam=max(foam,d2*br*smoothstep(.38,.62,w)*.75);}
 float pd=length(vW.xz-uPlayer.xz);if(uPlayer.w>0.&&abs(uPlayer.y-vW.y)<2.)foam=max(foam,uPlayer.w*smoothstep(.55,.9,sin(pd*6.-t*7.)*.5+.5)*smoothstep(2.6,.3,pd)*.55);
 vec3 fc=(uSunCol*sat(uSun.y+.15)*.55*sh+uAmbUp)*.8;vec3 c=mix(body,rf,F)+uSunCol*sp*F*sh*8.;float al=1.-dot(abso,vec3(.33))*(1.-F);al=max(al*smoothstep(0.,.12,dep),F*smoothstep(0.,.25,dep));
 c=mix(c,fc,foam*.85);al=max(al,foam*.85);if(below){float tir=smoothstep(.55,.75,dot(-N,-V));c=mix(vec3(.02,.12,.14)*(uAmbUp.g+.3),skyCol(normalize(vec3(-V.x,abs(V.y)+.2,-V.z)))*vec3(.6,.95,1.),tir);al=.92;}
 vec4 o=vec4(fog(c,vW),al);if(vF.w>1.5&&dist>4000.)o.rgb=mix(o.rgb,skyCol(normalize(vec3(-V.x,.012,-V.z))),smoothstep(4000.,7600.,dist));gl_FragColor=o;}`;class Fm{group=new Oe;falls=[];constructor(t){const e=new re({uniforms:Te(),vertexShader:Um,fragmentShader:Nm,transparent:!0,side:xe,depthWrite:!0}),n=(i,s,a,o)=>{const l=new he;l.setAttribute("position",new Pt(i,3)),l.setAttribute("aF",new Pt(s,4)),l.setIndex(a);const c=new ae(l,e);return c.renderOrder=o,this.group.add(c),c};{const i=[],s=[],a=[],l=[0,900,1300,1700,2100,2800,4200,7900];l.forEach(c=>{for(let h=0;h<72;h++){const u=h/72*6.28318;i.push(Math.cos(u)*c,0,Math.sin(u)*c),s.push(0,0,0,2)}});for(let c=1;c<l.length-1;c++)for(let h=0;h<72;h++){const u=c*72+h,f=c*72+(h+1)%72;a.push(u,f,u+72,f,f+72,u+72)}n(i,s,a,10).frustumCulled=!1}for(const i of t.w.lakes){const s=[i.x,i.level,i.z],a=[0,0,0,0],o=[];for(let l=0;l<64;l++){const c=l/64*6.28318;s.push(i.x+Math.cos(c)*i.rx*1.3,i.level,i.z+Math.sin(c)*i.rz*1.3),a.push(0,0,0,0),o.push(0,1+(l+1)%64,1+l)}n(s,a,o,11)}for(const i of t.w.rivers){const s=[],a=[],o=[],l=i.p.length;for(let c=0;c<l;c++){const h=i.p[Math.max(c-1,0)],u=i.p[Math.min(c+1,l-1)],f=i.p[c],d=Math.hypot(u[0]-h[0],u[1]-h[1])||1,g=(u[0]-h[0])/d,v=(u[1]-h[1])/d,m=f[3]+3.5,p=1.3+Math.min(Math.max(0,(h[2]-u[2])/d)*14,2.2);for(let x=-2;x<=2;x++)s.push(f[0]-v*m*x/2,f[2]+(i.fall<0&&c<4?-.02:.03),f[1]+g*m*x/2),a.push(g*p,v*p,Math.abs(x)/2,1);if(c<l-1&&c!==i.fall-1)for(let x=0;x<4;x++){const y=c*5+x;o.push(y,y+1,y+5,y+1,y+6,y+5)}}if(n(s,a,o,12),i.fall>0){const c=i.p[i.fall-1],h=i.p[i.fall],u=i.p[i.fall-4],f=Math.hypot(c[0]-u[0],c[1]-u[1]);this.falls.push({x:c[0],z:c[1],y0:c[2],y1:h[2],w:c[3]*.62,dx:(c[0]-u[0])/f,dz:(c[1]-u[1])/f})}}for(const i of this.falls)this.waterfall(i,t)}waterfall(t,e){let n=0;for(;n<26&&e.height(t.x+t.dx*n,t.z+t.dz*n)>t.y0-6;)n+=.5;const i=[],s=[],a=[],o=14,l=26;for(let x=0;x<=l;x++)for(let y=0;y<=o;y++){const _=x/l,w=t.y0+.05-(t.y0-t.y1)*Math.max(0,_*1.08-.08)**1.25,b=-3+(n+3.2)*Math.min(1,_*6)+Math.sqrt(_)*3.4,T=y/o*2-1,C=t.w*(1+.28*_)*T,S=(1-T*T)*.9;i.push(t.x+t.dx*(b+S)-t.dz*C,w,t.z+t.dz*(b+S)+t.dx*C),s.push(T,_)}for(let x=0;x<l;x++)for(let y=0;y<o;y++){const _=x*(o+1)+y;a.push(_,_+1,_+o+1,_+1,_+o+2,_+o+1)}const c=new he;c.setAttribute("position",new Pt(i,3)),c.setAttribute("uv",new Pt(s,2)),c.setIndex(a);const h=new ae(c,new re({uniforms:Te(),transparent:!0,side:xe,depthWrite:!1,vertexShader:"out vec3 vW;out vec2 vU;void main(){vW=position;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:we+"in vec3 vW;in vec2 vU;void main(){float y=pow(vU.y,.62);vec2 q=vec2(vU.x*7.,y*7.-uTime*1.05);float a=vn(q*vec2(1.6,.8))*.5+vn(q*vec2(4.,1.7)+3.)*.32+vn(q*vec2(11.,3.6))*.22;float ed=smoothstep(1.,.62,abs(vU.x)+(a-.5)*.7);float al=smoothstep(.28,.62,a+.22*(1.-vU.y))*ed;al=max(al,ed*.45);float sh=shadowAt(vW,vec3(0,1,0),1.);vec3 c=mix(vec3(.30,.42,.45),vec3(.92),smoothstep(.38,.75,a))*(uSunCol*sh*.5*(.45+.55*sat(uSun.y))+uAmbUp*.8+uAmbHor*.25);gl_FragColor=vec4(fog(c,vW),al*.93);}"}));h.renderOrder=13,this.group.add(h);const u=t.x+t.dx*(n+4),f=t.z+t.dz*(n+4),d=70,g=new Float32Array(d*3),v=new Float32Array(d*2);for(let x=0;x<d;x++){const y=Math.random()*2-1;g.set([u-t.dz*y*t.w*1.2+t.dx*Math.random()*5,t.y1,f+t.dx*y*t.w*1.2+t.dz*Math.random()*5],x*3),v.set([Math.random(),Math.random()],x*2)}const m=new he;m.setAttribute("position",new se(g,3)),m.setAttribute("aS",new se(v,2));const p=new fc(m,new re({uniforms:Te({uD:{value:new jt(t.dx,t.dz)},uPx:{value:900}}),transparent:!0,depthWrite:!1,vertexShader:Zn+"in vec2 aS;uniform vec2 uD;uniform float uPx;out float vA;out vec3 vW;out float vR;void main(){float t=fract(uTime*(.09+.1*aS.x)+aS.y);vec3 p=position;p.y+=t*(5.+11.*aS.x);p.xz+=uD*t*9.+vec2(sin(aS.y*40.),cos(aS.x*50.))*t*5.;vA=(1.-t)*smoothstep(0.,.12,t)*.16;vR=aS.x*6.;vW=p;vec4 m=viewMatrix*vec4(p,1.);vA*=smoothstep(1.,6.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*(3.+t*8.)/-m.z,420.);}",fragmentShader:we+"in float vA,vR;in vec3 vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=vA*(1.-r)*(.5+.9*vn(q*2.+vR+uTime*.2));vec3 c=(uSunCol*.42*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(fog(c,vW),a);}"}));p.renderOrder=14,p.frustumCulled=!1,this.group.add(p)}}class zm{constructor(t,e){this.d=t;const n=(f,d)=>{for(let g=-470;g>-640;g-=.5)if(t.height(f,g)>d)return g;return-541},i=62,s=n(i,t.height(i,n(i,80)+14)+3),a=t.height(i,s+5)+1.5,o=e.x-1,l=n(o,e.y1+5),c=Math.max(a,e.y1+2),h=(f,d,g)=>new D(f,d,g),u=[[h(i,a,s+3.5),2.5],[h(i+6,c,s-14),2.7],[h(98,c+1,s-34),3],[h(126,c+4.2,s-42),9.4],[h(140,c+4.2,s-40),8],[h(165,c+.6,l-30),2.9],[h(o-8,c,l-14),2.8],[h(o,e.y1+2.1,l+2.2),2.6]];for(let f=0;f<u.length-1;f++)this.segs.push({a:u[f][0],b:u[f+1][0],ra:u[f][1],rb:u[f+1][1]});this.mouths=[u[0][0],u[u.length-1][0]],this.room=h(133,c,s-41),this.segs.forEach((f,d)=>{Rt.uCaveA.value[d].set(f.a.x,f.a.y,f.a.z,f.ra),Rt.uCaveB.value[d].set(f.b.x,f.b.y,f.b.z,f.rb),this.bb.expandByPoint(f.a).expandByPoint(f.b)}),this.bb.expandByScalar(11),this.mouths.forEach((f,d)=>Rt.uMouth.value[d].set(f.x,f.y,f.z,1.6)),this.build()}d;segs=[];mouths=[];room;mesh;bb=new Rn;floor=0;inside(t){return this.bb.containsPoint(t)}sdf(t,e,n,i=!0){let s=1e9,a=0;for(const u of this.segs){const f=u.b.x-u.a.x,d=u.b.y-u.a.y,g=u.b.z-u.a.z,v=Math.max(0,Math.min(1,((t-u.a.x)*f+(e-u.a.y)*d+(n-u.a.z)*g)/(f*f+d*d+g*g))),m=u.ra+(u.rb-u.ra)*v,p=Math.hypot(t-u.a.x-f*v,e-u.a.y-d*v,n-u.a.z-g*v)-m,x=1.6,y=Math.max(0,Math.min(1,.5+.5*(s-p)/x));p<s&&(a=u.a.y+d*v-(m>4?m*.62:m*.66)),s=s*(1-y)+p*y-x*y*(1-y)}const o=Math.min(Math.hypot(t-this.mouths[0].x,e-this.mouths[0].y,n-this.mouths[0].z),Math.hypot(t-this.mouths[1].x,e-this.mouths[1].y,n-this.mouths[1].z));i&&s<3&&(s+=(Ll(t*.42,e*.42,n*.42,3,9)-.5)*2*Ee(2,7,o));const l=a-e+(i?(Ll(t*.5,0,n*.5,2,4)-.5)*.45:0),c=.7,h=Math.max(0,Math.min(1,.5+.5*(l-s)/c));return s*(1-h)+l*h+c*h*(1-h)}build(){const e=this.bb.min,n=Math.ceil((this.bb.max.x-e.x)/.75),i=Math.ceil((this.bb.max.y-e.y)/.75),s=Math.ceil((this.bb.max.z-e.z)/.75),a=new Float32Array(n*i*s),o=(v,m,p)=>(p*i+m)*n+v;for(let v=0;v<s;v++)for(let m=0;m<i;m++)for(let p=0;p<n;p++)a[o(p,m,v)]=this.sdf(e.x+p*.75,e.y+m*.75,e.z+v*.75);const l=new Int32Array(n*i*s).fill(-1),c=[],h=[],u=[],f=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let v=0;v<s-1;v++)for(let m=0;m<i-1;m++)for(let p=0;p<n-1;p++){const x=[0,1,2,3,4,5,6,7].map(H=>a[o(p+(H&1),m+(H>>1&1),v+(H>>2))]);let y=0;for(const H of x)H<0&&y++;if(y===0||y===8)continue;let _=0,w=0,b=0,T=0;for(const[H,G]of f)if(x[H]<0!=x[G]<0){const $=x[H]/(x[H]-x[G]);_+=(H&1)+((G&1)-(H&1))*$,w+=(H>>1&1)+((G>>1&1)-(H>>1&1))*$,b+=(H>>2)+((G>>2)-(H>>2))*$,T++}const C=e.x+(p+_/T)*.75,S=e.y+(m+w/T)*.75,M=e.z+(v+b/T)*.75,P=.3;l[o(p,m,v)]=c.length/3,c.push(C,S,M);const L=[this.sdf(C+P,S,M)-this.sdf(C-P,S,M),this.sdf(C,S+P,M)-this.sdf(C,S-P,M),this.sdf(C,S,M+P)-this.sdf(C,S,M-P)],B=-1/(Math.hypot(L[0],L[1],L[2])||1);h.push(L[0]*B,L[1]*B,L[2]*B)}const d=(v,m,p,x,y)=>{v<0||m<0||p<0||x<0||(y?u.push(v,m,p,v,p,x):u.push(v,p,m,v,x,p))};for(let v=1;v<s-1;v++)for(let m=1;m<i-1;m++)for(let p=1;p<n-1;p++){const x=a[o(p,m,v)]<0;x!==a[o(p+1,m,v)]<0&&d(l[o(p,m,v)],l[o(p,m-1,v)],l[o(p,m-1,v-1)],l[o(p,m,v-1)],x),x!==a[o(p,m+1,v)]<0&&d(l[o(p,m,v)],l[o(p,m,v-1)],l[o(p-1,m,v-1)],l[o(p-1,m,v)],x),x!==a[o(p,m,v+1)]<0&&d(l[o(p,m,v)],l[o(p-1,m,v)],l[o(p-1,m-1,v)],l[o(p,m-1,v)],x)}const g=new he;g.setAttribute("position",new Pt(c,3)),g.setAttribute("normal",new Pt(h,3)),g.setIndex(u),this.mesh=new ae(g,new re({side:xe,uniforms:Te(),vertexShader:"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:we+fi+"in vec3 vW,vN;void main(){if(vW.y>H(vW.xz)+.05)discard;vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.22,a,n,h);a*=mix(vec3(.75,.72,.70),vec3(1.05),vn(vW.xz*.2+vW.y*.3));float wet=smoothstep(.45,.8,vn(vW.xz*.15+30.));vec3 M=normalize(N+n*1.1);vec3 c=lit(a*mix(1.,.6,wet),M,normalize(uCam-vW),mix(.85,.3,wet),0.,.5+.5*h,vW,0.);gl_FragColor=vec4(fog(c,vW),1.);}"})),this.d}}const $e=14209732,yi=13150344;class km{constructor(t,e){this.d=t,this.water=new Fm(t),this.group.add(this.water.group),this.cave=new zm(t,this.water.falls[0]),this.group.add(this.cave.mesh),this.trees=new Lm(t,e),this.group.add(this.trees.group),this.casters.push(...this.trees.casters),this.makeRocks(),this.makeSites(),this.col.seal()}d;group=new Oe;casters=[];col=new Fl;items=[];places=[];updrafts=[];lights=[];water;cave;trees;rocks=[];rgrid=new Map;flames=[];rockSets=[];rx=1e9;rz=1e9;hitClimb=!0;makeRocks(){const t=this.d,e=13,n=Math.floor(4096/e);for(let i=0;i<n;i++)for(let s=0;s<n;s++){const a=(s+Jt(s,i,11))*e-2048,o=(i+Jt(s,i,12))*e-2048,l=t.height(a,o);if(l<-3||l>700)continue;const c=t.normal(a,o),h=1-c[1],u=1-t.normal(a,o,[0,1,0],9)[1],f=Math.hypot((a-150)/370,(o+110)/270),d=.02+.5*Ee(.05,.2,u)*(h<.3?1:.2)+(l<3?.12:0)+(f>.92&&f<1.12?.16:0)+.25*t.mask(a,o,3);if(Jt(s,i,13)>d||t.mask(a,o,1)>.05||h>.5||Object.values(t.w.sites).some(_=>Math.hypot(_[0]-a,_[2]-o)<26)||this.cave.mouths.some(_=>Math.hypot(_.x-a,_.z-o)<11))continue;const g=Jt(s,i,14),v=.25+g*g*g*3.4*(.4+Ee(.02,.2,u)),m={x:a,z:o,r:v,hy:v*(.6+Jt(s,i,15)*.4),y:l-v*.12,yaw:Jt(s,i,16)*6.28,g:Math.floor(Jt(s,i,17)*3)};this.rocks.push(m);const p=Math.floor(a/16)+128,x=Math.floor(o/16)+128,y=p*256+x;(this.rgrid.get(y)??this.rgrid.set(y,[]).get(y)).push(m)}for(let i=0;i<3;i++){const s=wc(31+i*17),a=new rs;a.index=s.index,a.setAttribute("position",s.getAttribute("position")),a.setAttribute("normal",s.getAttribute("normal"));const o=new Yn(new Float32Array(400*8),4);o.setUsage(fn);const l=new lu(o.array,8);l.setUsage(fn),a.setAttribute("aI",new dr(l,4,0)),a.setAttribute("aJ",new dr(l,4,4));const c="in vec4 aI,aJ;out vec3 vW,vN;void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 S=vec3(aI.w,aJ.y,aI.w*.9);vW=R*(position*S)*aJ.z+aI.xyz;vN=normalize(R*(normal/S));gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",h=new ae(a,new re({uniforms:Te(),vertexShader:c,fragmentShader:we+fi+"in vec3 vW,vN;void main(){vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.38,a,n,h);float g=H(vW.xz);float ms=smoothstep(.45,.75,N.y*.6+vn(vW.xz*1.7)*.45)*smoothstep(420.,250.,vW.y)*smoothstep(1.5,5.,vW.y);a=mix(a,grassTint(vW.xz)*.75*(.5+h),ms*.85);float up=vW.y-g;a=mix(mix(grassTint(vW.xz)*.5,a,.35),a,smoothstep(-.05,.35,up));if(g<54.&&g>40.)a*=mix(.45,1.,smoothstep(52.05,52.4,vW.y));gl_FragColor=vec4(fog(lit(a,normalize(N+n*.8),normalize(uCam-vW),.85,0.,mix(.45,1.,smoothstep(-.1,.6,up))*(.5+.5*h),vW,0.),vW),1.);}"}));h.frustumCulled=!1,h.userData.depth=new re({vertexShader:c,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.group.add(h),this.casters.push(h),this.rockSets.push({g:a,a:l,m:h})}}updateRocks(t){if(Math.hypot(t.x-this.rx,t.z-this.rz)<6)return;this.rx=t.x,this.rz=t.z;const e=[0,0,0],n=210;for(let i=Math.floor((t.x-n)/16);i<=(t.x+n)/16;i++)for(let s=Math.floor((t.z-n)/16);s<=(t.z+n)/16;s++)for(const a of this.rgrid.get((i+128)*256+s+128)??[]){const o=Math.hypot(a.x-t.x,a.z-t.z),l=45+a.r*95;if(o>l||e[a.g]>=400)continue;const c=this.rockSets[a.g].a.array,h=e[a.g]++*8;c[h]=a.x,c[h+1]=a.y,c[h+2]=a.z,c[h+3]=a.r,c[h+4]=a.yaw,c[h+5]=a.hy,c[h+6]=Ee(l,l*.85,o),c[h+7]=0}this.rockSets.forEach((i,s)=>{i.g.instanceCount=e[s],i.m.visible=e[s]>0,i.a.needsUpdate=!0})}makeSites(){const t=this.d,e=t.w.sites,n=()=>new Tn(this.col.all),i=(h,u,f)=>{const d=h.mesh();d.geometry.computeBoundingSphere(),this.group.add(d),this.casters.push(d),d.userData.far=Math.hypot(u,f)};{const[h,u,f]=e.ruins,d=n();for(let g=-3;g<=3;g++)for(let v=-3;v<=3;v++)Jt(g,v,3)>.13&&d.box(h+g*4,u-.12+Jt(g,v,4)*.12,f+v*4,3.9,.7,3.9,(Jt(g,v)-.5)*.05,{col:$e});for(let g=0;g<14;g++){const v=g/14*6.283,m=19,p=h+Math.cos(v)*m,x=f+Math.sin(v)*m,y=t.height(p,x),_=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][g];d.box(p,y+.35,x,2.5,1.1,2.5,v,{col:$e}),d.cyl(p,y+.9+_/2,x,.88,.74,_,{col:$e,flute:.07,sides:32,broken:_<9}),_===9&&d.box(p,y+10.2,x,2.3,.7,2.3,v,{col:$e});const w=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][(g+1)%14];if(_===9&&w===9){const b=v+Math.PI/14,T=m*Math.cos(Math.PI/14);d.box(h+Math.cos(b)*T,y+11.1,f+Math.sin(b)*T,1.7,1.15,8.7,-b,{col:$e})}}d.box(h,u+.5,f,11,1,11,0,{col:$e}),d.box(h,u+1.4,f,9,.9,9,0,{col:$e}),d.box(h,u+9.5,f,6,15.6,6,0,{col:$e,wear:.16});for(let g=0;g<4;g++){const v=g*Math.PI/2+Math.PI/4;d.box(h+Math.cos(v)*4.2,u+8.6,f+Math.sin(v)*4.2,1.3,14,1.3,v,{col:$e})}d.box(h,u+17.6,f,8.2,.9,8.2,0,{col:$e,wear:.1});for(let g=0;g<4;g++){const v=g*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(v)*4.6,u+20.1,f+Math.sin(v)*4.6,.36,.3,4.2,{col:$e})}d.box(h,u+22.6,f,7.8,.7,7.8,0,{col:$e}),d.box(h,u+23.3,f,5,.8,5,0,{col:$e});for(let g=0;g<10;g++){const v=Jt(g,5)*6.28,m=8+Jt(g,6)*18,p=h+Math.cos(v)*m,x=f+Math.sin(v)*m;g<6?d.cyl(p,t.height(p,x)+.55,x,.78,.76,1.3+Jt(g,7)*2.4,{col:$e,rx:1.45,yaw:Jt(g,8)*6,flute:.07,sides:32}):d.box(p,t.height(p,x)+.35,x,1.8,1,1.4,v,{col:$e,rx:.25})}i(d,h,f),this.beacon("beacon_ruins",h,u+18.05,f,"風の石碑","「風を読む者よ、高みより翔べ。翼は風をはらみ、谷を越える。」"),this.place("ruins","風詠みの遺跡",h,f,60,"⛩")}{const[h,u,f]=e.camp,d=n();for(let v=0;v<9;v++){const m=v/9*6.283;d.box(h+Math.cos(m)*.85,u+.1,f+Math.sin(m)*.85,.42,.34,.3,-m,{col:10131088,solid:!1})}for(let v=0;v<5;v++)d.cyl(h+Math.cos(v*1.26)*.22,u+.28,f+Math.sin(v*1.26)*.22,.08,.05,.9,{col:6968904,layer:6,solid:!1,rx:.75,yaw:v*1.26+2});const g=(v,m,p,x)=>{const y=Math.cos(p),_=Math.sin(p),w=t.height(v,m),b=3.2,T=1.45,C=2.1,S=Math.atan2(T,C);for(const M of[-1,1]){const P=M*T/2;d.box(v+P*y,w+C/2,m-P*_,.05,Math.hypot(T,C)+.25,b,p,{col:x,layer:7,rz:M*S,solid:!1,wear:0})}for(const M of[-1,1])d.cyl(v+_*M*(b/2+.05),w+1.15,m+y*M*(b/2+.05),.05,.045,2.4,{layer:6,col:yi,solid:!1});this.col.all.push({x:v,y:w+.8,z:m,hx:.9,hy:.8,hz:b/2,c:y,s:_,kind:0,climb:!1})};g(h-5,f-3.2,.9,10254926),g(h-4,f+4.6,2.3,5991792),d.cyl(h+2.2,u+.24,f+1.2,.26,.24,2,{layer:6,col:yi,rx:1.5708,yaw:.5,solid:!1}),d.cyl(h+1,u+.24,f-2.4,.25,.24,1.8,{layer:6,col:yi,rx:1.5708,yaw:1.9,solid:!1});for(let v=0;v<3;v++)d.box(h+4.6+v%2*.85,u+.38+(v===2?.72:0),f-3-v%2*.1,.75,.72,.75,v*.4,{layer:6,col:yi});i(d,h,f),this.fire(h,u+.25,f,1),this.place("camp","旅人の野営地",h,f,34,"⛺"),this.updrafts.push({x:h,y:u,z:f,r:3,h:26}),this.items.push({id:"sign_camp",kind:"sign",pos:new D(h+2.2,u+.5,f+1.2),label:"旅人の手記",text:"「北の滝の裏には、光る石の眠る洞がある。崖沿いの西の入口からなら、濡れずに入れるはずだ。」"})}{const[h,u,f]=e.shrine,d=n();d.box(h,u,f,9,.7,9,.3,{col:12107178}),d.box(h,u+.6,f,6.6,.7,6.6,.3,{col:12107178});for(let g=0;g<4;g++){const v=.3+g*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(-v)*3.6,u+3.1,f+Math.sin(-v)*3.6,.42,.36,4.5,{col:12107178,sides:16})}d.box(h,u+5.7,f,7,.6,7,.3,{col:12107178}),d.box(h,u+6.3,f,5,.7,5,.3,{col:12107178}),d.box(h,u+6.95,f,3,.7,3,.3,{col:12107178}),d.box(h,u+1.4,f,1.4,1.1,1.4,.3,{col:12107178}),i(d,h,f),this.crystal("crystal_shrine",h,u+2.6,f),this.place("shrine","深緑の森の祠",h,f,40,"⛩")}{const[h,u,f]=e.stones,d=n();for(let g=0;g<9;g++){const v=g/9*6.283,m=h+Math.cos(v)*12,p=f+Math.sin(v)*12,x=3.6+Jt(g,1)*2.4;if(d.box(m,t.height(m,p)+x/2-.3,p,1.7,x,1,-v+Math.PI/2,{col:11184028,wear:.3,rx:(Jt(g,2)-.5)*.12}),g%3===0){const y=v+.35,_=h+Math.cos(y)*11.3,w=f+Math.sin(y)*11.3;d.box(_,t.height(_,w)+6.1,w,8.4,.9,1.2,-y+Math.PI/2,{col:11184028,wear:.25})}}i(d,h,f),this.place("stones","巨石の輪",h,f,40,"◎")}{const[h,u,f]=e.summit,d=n();for(let g=0;g<7;g++)d.box(h+4,u+.2+g*.42,f,1.7-g*.2,.44,1.5-g*.17,g*.7,{col:13158600,wear:.15});i(d,h,f),this.place("summit","白冠峰",h,f,60,"▲"),this.beacon("beacon_summit",h,u,f-3,"頂の石碑","「ここより見ゆるもの、すべて汝が歩める大地なり。」")}{const h=t.w.rivers[1].p,u=h.reduce((w,b)=>Math.hypot(b[0]-590,b[1]-122)<Math.hypot(w[0]-590,w[1]-122)?b:w),f=h.indexOf(u),d=h[f+1],g=Math.atan2(d[0]-u[0],d[1]-u[1]),v=Math.cos(g),m=Math.sin(g),p=n(),x=34,y=Math.max(t.height(u[0]+v*17,u[1]-m*17),t.height(u[0]-v*17,u[1]+m*17),u[2]+1.5)+.05,_=34;for(let w=0;w<_;w++){const b=((w+.5)/_-.5)*x,T=y+1.1*(1-(b/17)**2);p.box(u[0]+v*b,T,u[1]-m*b,.94,.16,3.2,g,{layer:6,col:yi,rz:-2.2*b/289,wear:.02})}for(const w of[-1,1])for(let b=0;b<=8;b++){const T=(b/8-.5)*x,C=y+1.1*(1-(T/17)**2),S=u[0]+v*T+m*w*1.5,M=u[1]-m*T+v*w*1.5;if(p.cyl(S,C-.9,M,.13,.12,4,{layer:6,col:yi,sides:10}),b<8){const P=T+x/16,L=y+1.1*(1-(P/17)**2);p.box(u[0]+v*P+m*w*1.5,L+.95,u[1]-m*P+v*w*1.5,x/8,.12,.1,g,{layer:6,col:yi,rz:-2.2*P/289,wear:.02})}}i(p,u[0],u[1]),this.place("bridge","東風橋",u[0],u[1],30,"═")}const s=(h,u)=>t.height(h,u),a=this.cave.room;this.chest("chest_cave",a.x+4,this.floor(a.x+4,a.y+2,a.z-3),a.z-3,2.6,"木の実×3・欠片×8"),this.crystal("crystal_cave",a.x-4,this.floor(a.x-4,a.y+2,a.z-2)+1.3,a.z-2),this.place("cave","滝裏の洞",this.cave.mouths[0].x,this.cave.mouths[0].z,18,"◗");const o=e.ruins,l=e.stones,c=e.summit;this.chest("chest_ruins",o[0]+8,o[1]+.25,o[2]+5,.6,"木の実×3・欠片×6"),this.crystal("crystal_tower",o[0],o[1]+25,o[2]),this.chest("chest_stones",l[0],s(l[0],l[2]),l[2],1,"木の実×3・欠片×8"),this.crystal("crystal_summit",c[0],c[1]+1.4,c[2]+2),this.chest("chest_north",e.northfield[0],s(e.northfield[0],e.northfield[2]),e.northfield[2],.2,"木の実×3・欠片×6");for(const[h,u,f]of[[0,338,-905],[1,-470,-760],[2,1210,1050],[3,-1130,420],[4,520,905]])this.chest("chest_f"+h,u,s(u,f),f,h*1.3,"木の実×2・欠片×10");for(const[h,u,f]of[[0,150,-640],[1,1020,-40],[2,-640,-340]])this.crystal("crystal_f"+h,u+14,s(u+14,f)+1.4,f);for(let h=0,u=0;h<900&&u<90;h++){const f=(Jt(h,1,70)-.5)*2600,d=(Jt(h,2,70)-.42)*2300,g=s(f,d);g<54||g>210||t.normal(f,d)[1]<.93||t.mask(f,d,1)>.02||t.water(f,d)>-1e8||(u++,this.fruit("fruit_"+h,f,g,d))}this.fruit("fruit_s1",-31,s(-31,632),632),this.fruit("fruit_s2",-52,s(-52,610),610);for(const[h,u,f,d]of[[-3,1,-6,5822719],[6,1.4,5,5822719],[-8,.8,3,8035583]]){const g=this.floor(a.x+h,a.y+2,a.z+f),v=n();for(let p=0;p<6;p++)v.cyl(a.x+h+(Jt(p,h)-.5)*1.3,g+.45,a.z+f+(Jt(p,f)-.5)*1.3,.16+Jt(p,3)*.08,.02,1.1+Jt(p,4)*1.1,{col:d,layer:8,emit:1,sides:6,solid:!1,rx:(Jt(p,5)-.5)*.9,yaw:Jt(p,6)*6});const m=v.mesh();this.group.add(m),this.lights.push({p:new D(a.x+h,g+1.5,a.z+f),r:15,c:new Wt(d).multiplyScalar(3.2*u),f:0})}this.place("lake","ルミナ湖",150,-110,330,"≈"),this.place("spawn","はじまりの丘",e.spawn[0],e.spawn[2],40,"⚑"),this.place("falls","白銀の滝",this.water.falls[0].x,this.water.falls[0].z+25,45,"⇊"),this.updrafts.push({x:o[0]-6,y:o[1],z:o[2]+9,r:4,h:42})}floor(t,e,n){return this.down(t,e,n,30)??this.d.height(t,n)}place(t,e,n,i,s,a){this.places.push({id:t,name:e,x:n,z:i,r:s,icon:a})}chest(t,e,n,i,s,a){const o=new Tn(this.col.all),l=new Oe,c=12159578,h=13215056;for(let g=0;g<4;g++)o.box(0,.12+g*.125,0,.98,.12,.6,0,{layer:6,col:c,solid:!1,wear:.012});for(const g of[-.42,0,.42])o.box(g,.3,0,.09,.56,.64,0,{layer:8,col:h,solid:!1,wear:.01});const u=o.mesh(),f=new Tn([]);for(let g=0;g<5;g++){const v=(g+.5)/5*Math.PI;f.box(0,Math.sin(v)*.21,.3-Math.cos(v)*.29-0,.98,.05,.21,0,{layer:6,col:c,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.01});for(const m of[-.42,0,.42])f.box(m,Math.sin(v)*.225,.3-Math.cos(v)*.305,.09,.05,.215,0,{layer:8,col:h,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.008})}f.box(0,0,.62,.16,.2,.05,0,{layer:8,col:h,solid:!1,wear:.01});const d=f.mesh();d.position.set(0,.58,-.3),d.name="lid",l.add(u,d),l.position.set(e,n,i),l.rotation.y=s,l.updateMatrixWorld(!0),this.group.add(l),this.casters.push(u,d),this.col.all.push({x:e,y:n+.4,z:i,hx:.5,hy:.42,hz:.32,c:Math.cos(s),s:Math.sin(s),kind:0,climb:!1}),this.items.push({id:t,kind:"chest",pos:new D(e,n+.5,i),label:"宝箱を開ける",loot:a,obj:l})}crystal(t,e,n,i){const s=new Tn([]);s.cyl(0,.28,0,.2,0,.56,{layer:8,col:7663816,emit:1,sides:6}),s.cyl(0,-.2,0,0,.2,.4,{layer:8,col:7663816,emit:1,sides:6});const a=s.mesh();a.position.set(e,n,i),this.group.add(a),this.items.push({id:t,kind:"crystal",pos:a.position.clone(),label:"風晶石に触れる",obj:a}),this.lights.push({p:a.position.clone(),r:7,c:new Wt(.5,1.7,1.3),f:0})}fruitGeo;fruit(t,e,n,i){if(!this.fruitGeo){const a=new Tn([]),o=(l,c)=>Jt(l,c,88);for(let l=0;l<46;l++){const c=o(l,1)*6.28,h=.1+o(l,2)*.34,u=.1+o(l,3)*.5;a.box(Math.cos(c)*h,u,Math.sin(c)*h,.17,.012,.09,-c,{layer:7,col:l%3?4155940:5734444,solid:!1,wear:0,rz:.35-o(l,4)})}for(let l=0;l<9;l++){const c=l*2.4,h=.16+o(l,6)*.2,u=.22+o(l,7)*.32;a.cyl(Math.cos(c)*h,u,Math.sin(c)*h,.022,.038,.05,{layer:7,col:14692380,solid:!1,sides:10,emit:0}),a.cyl(Math.cos(c)*h,u+.036,Math.sin(c)*h,.038,.018,.03,{layer:7,col:14692380,solid:!1,sides:10})}this.fruitGeo=a.mesh()}const s=new ae(this.fruitGeo.geometry,this.fruitGeo.material);s.position.set(e,n,i),s.rotation.y=e,s.userData.near=90,this.group.add(s),this.items.push({id:t,kind:"fruit",pos:new D(e,n+.4,i),label:"木の実を摘む",obj:s})}beacon(t,e,n,i,s,a){const o=new Tn(this.col.all);o.box(e,n+.75,i,.85,1.5,.3,.4,{col:11843248,wear:.05}),o.box(e,n+.1,i,1.2,.25,.7,.4,{col:11843248});const l=o.mesh();this.group.add(l),this.casters.push(l),this.items.push({id:t,kind:"beacon",pos:new D(e,n+.9,i),label:s,text:a})}fire(t,e,n,i){const s=new As(1.5*i,2*i),a=new ae(s,new re({uniforms:Te(),transparent:!0,depthWrite:!1,blending:hi,side:xe,vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:we+"in vec2 vU;void main(){vec2 u=vec2(vU.x*2.-1.,vU.y);float n=vn(vec2(u.x*2.6,u.y*3.-uTime*2.8))*.6+vn(vec2(u.x*6.,u.y*6.-uTime*4.6))*.4;float w=mix(.62,.05,pow(u.y,.8));float f=smoothstep(w,w*.15,abs(u.x+(n-.5)*.55*u.y))*smoothstep(1.,.25,u.y+n*.42)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.6,.22,.02),vec3(3.,1.5,.35),smoothstep(.25,.95,f*(1.3-u.y)));gl_FragColor=vec4(c*f*2.2,1.);}"}));a.position.set(t,e+.9*i,n),a.renderOrder=15,this.group.add(a),this.flames.push(a),this.lights.push({p:new D(t,e+.9,n),r:16,c:new Wt(5.2,2.1,.6),f:1})}setDone(t,e=!1){if(t.done=!0,t.kind==="crystal"||t.kind==="fruit"){t.obj&&(t.obj.visible=!1);const n=this.lights.findIndex(i=>i.p.equals(t.pos));t.kind==="crystal"&&n>=0&&this.lights.splice(n,1)}t.kind==="chest"&&e&&(t.obj.getObjectByName("lid").rotation.x=-1.9)}update(t,e,n){this.trees.update(t),this.updateRocks(t);for(const s of this.flames)s.rotation.y=Math.atan2(t.x-s.position.x,t.z-s.position.z);for(const s of this.items){if(s.obj&&!s.done){const a=s.obj.position.distanceTo(t);s.obj.visible=a<(s.obj.userData.near??420),s.kind==="crystal"&&(s.obj.rotation.y=e*.9,s.obj.position.y=s.pos.y+Math.sin(e*1.6)*.09)}if(s.done&&s.kind==="chest"){const a=s.obj.getObjectByName("lid");a.rotation.x+=(-1.9-a.rotation.x)*Math.min(1,n*5)}}const i=this.lights.map(s=>({l:s,d:s.p.distanceToSquared(t)})).sort((s,a)=>s.d-a.d);for(let s=0;s<4;s++){const a=i[s]?.l;if(!a){Rt.uPL.value[s].set(0,-999,0,1);continue}Rt.uPL.value[s].set(a.p.x,a.p.y,a.p.z,a.r),Rt.uPLC.value[s].copy(a.c).multiplyScalar(a.f?.8+.2*Math.sin(e*11)*Math.sin(e*7.3)+.12*Math.sin(e*23):1)}}nn=[0,1,0];solid(t,e,n,i){const s=this.d.height(t,n),a=this.d.normal(t,n,this.nn);let o=(e-s)*a[1];this.hitClimb=!0,(i?this.cave.inside(i):this.cave.inside(Om.set(t,e,n)))&&(o=Math.max(o,-this.cave.sdf(t,e,n,!0)));for(const h of this.col.at(t,n)??[]){const u=Fl.dist(h,t,e,n);u<o&&(o=u,this.hitClimb=h.climb)}const l=Math.floor(t/16)+128,c=Math.floor(n/16)+128;for(let h=-1;h<2;h++)for(let u=-1;u<2;u++)for(const f of this.rgrid.get((l+h)*256+c+u)??[]){if(f.r<.5)continue;const d=f.hy*.78,g=(t-f.x)/(f.r*.9),v=(e-f.y)/d,m=(n-f.z)/(f.r*.9),p=Math.sqrt(g*g+v*v+m*m),x=(p-1)*Math.min(f.r*.9,d);x<o&&(o=x,this.hitClimb=!0)}return this.trees.near(t,n,h=>{if(e>h.y+6*h.s)return;const u=Math.hypot(t-h.x,n-h.z)-h.r;u<o&&(o=u,this.hitClimb=!1)}),o}grad(t,e,n,i,s=.12){return i.set(this.solid(t+s,e,n)-this.solid(t-s,e,n),this.solid(t,e+s,n)-this.solid(t,e-s,n),this.solid(t,e,n+s)-this.solid(t,e,n-s)).normalize()}down(t,e,n,i){let s=0;for(let a=0;a<48;a++){const o=this.solid(t,e-s,n);if(o<.012)return a===0&&o<-.05?null:e-s;if(s+=Math.max(o*.92,.008),s>i)return null}return e-s}ray(t,e,n,i){let s=.1;for(let a=0;a<40&&s<n;a++){const o=this.solid(t.x+e.x*s,t.y+e.y*s,t.z+e.z*s)-i;if(o<.02)return s;s+=Math.max(o*.85,.05)}return n}}const Om=new D,ri=r=>document.querySelector(r),si=(r,t)=>{ri("#load .bar i").style.width=r*100+"%",t&&(ri("#load p").textContent=t)},ji=new Map,Dn=(r,t)=>{try{t()}catch(e){ji.has(r)||(ji.set(r,e instanceof Error?e.message:String(e)),console.error(r,e))}},Bm=(r,t)=>new Proxy(t,{get:(e,n)=>{const i=Reflect.get(e,n);return typeof i=="function"?(...s)=>{let a;return Dn(r,()=>{a=i.apply(e,s)}),a}:i}}),nr=()=>new Promise(r=>setTimeout(r,0)),Xl=["完走","銅","銀","金"];Am();async function Hm(){const r=ri("#gl"),t=K0(),e=Bm("音",new Y0);e.volume(t.vol);const n=new cm(r);if(!n.r.capabilities.isWebGL2)throw new Error("この端末のブラウザは WebGL2 に対応していません");si(.05,"大地を広げています");const i=await Ao.load(si);si(.45),await nr();const s=new tm(i);await hm(n.r,br),si(.6,"森を育てています"),await nr();const a=new km(i,n.r);si(.78,"空を描いています"),await nr();const o=await Co.load(),l=new rm(a,o),c=new j0(n.cam,a),h=new om(i),u=new am(a),f=new fm(n.r),d=new Q0;n.scene.add(s.mesh,a.group,h.group,o.root,o.cape,u.group,f.dome);const g=[...a.casters,...o.casters],v=new Em(a,g),m=new Tm(a,g);n.scene.add(v.group,m.group);for(const N of f.prewarm())si(.78+N*.17),await nr();const p=()=>{try{const N=localStorage.getItem("aether.tier");return N&&Wn[N]?N:null}catch{return null}};let x=!1,y=0,_=2,w=0,b=0,T=0,C=0,S=0,M=0,P=0,L=1,B=0,H="mid",G=0,$=0,J=0,W=0,ot=null,pt=null,Ct=0,Ot=!1,de=0,pe=0,ie=0;const Y=new Set,Z={d:0,look:0,dash:0,glide:0,climb:0,jump:0};let Nt=(()=>{const N=navigator.deviceMemory??4,tt=navigator.hardwareConcurrency??4,At=n.r.getContext(),Zt=At.getExtension("WEBGL_debug_renderer_info"),Xe=Zt?String(At.getParameter(Zt.UNMASKED_RENDERER_WEBGL)):"";return/SwiftShader|llvmpipe|Mali-[4T]|Adreno \(TM\) [345]|PowerVR/i.test(Xe)?"low":/Apple|Adreno \(TM\) [78]|Immortalis|RTX|Radeon/i.test(Xe)&&tt>=4?/Apple/i.test(Xe)?"mid":"high":N>=4&&tt>=6?"mid":"low"})();{const N=p();N&&(Nt=N)}const Et=new URLSearchParams(location.search).get("tier");Et&&Wn[Et]&&(t.tier=Et);const $t=()=>{H=t.tier==="auto"?Nt:t.tier,n.tier=H;const N=Wn[H];s.lodScale=N.lod,a.trees.lod=N.tree,h.density=N.grass,h.range=N.range,c.auto=t.autoCam,e.volume(t.vol),De()},De=()=>{const N=innerWidth,tt=innerHeight;n.resize(N,tt),u.px.value=r.height*n.scale*.5/Math.tan(n.cam.fov*Math.PI/360)};addEventListener("resize",De);const I=()=>({v:1,at:Date.now(),pos:(l.state==="ground"?l.pos:l.safe).toArray(),yaw:l.yaw,hp:Math.max(1,l.hp),maxSt:l.maxSt,crystals:y,fruits:_,done:a.items.filter(N=>N.done).map(N=>N.id),places:[...Y],hour:f.hour,fog:d.encode(),step:S,play:w,pin:it.pin,rpg:{lv:j.lv,xp:j.xp,shards:j.shards,sword:j.sword,gauge:j.gauge,kills:j.kills,open:v.lamps.filter(N=>N.open).map(N=>N.id),lit:v.lamps.filter(N=>N.lit).map(N=>N.id),king:j.kingDown,best:Object.fromEntries(m.courses.map(N=>[N.id,N.best]))}}),ue=()=>{x&&l.state!=="down"&&so("auto",I())},Ht=()=>{for(const N of a.items)N.done&&location.reload()},Lt=N=>{if(N){l.maxSt=N.maxSt,l.st=N.maxSt,l.hp=N.hp,y=N.crystals,_=N.fruits;const tt=new Set(N.done);for(const Zt of a.items)tt.has(Zt.id)&&a.setDone(Zt,!0);Y.clear(),N.places.forEach(Zt=>Y.add(Zt)),f.hour=N.hour,d.decode(N.fog),S=N.step,w=N.play,it.pin=N.pin;const At=N.rpg;if(At){Object.assign(j,{lv:At.lv,xp:At.xp,shards:At.shards,sword:At.sword,gauge:At.gauge,kills:At.kills,kingDown:At.king});for(const Zt of v.lamps)Zt.open=At.open.includes(Zt.id),At.lit.includes(Zt.id)&&v.light(Zt);for(const Zt of j.groups)Zt.lamp&&v.lamp(Zt.lamp).open&&(Zt.cleared=!0);for(const Zt of m.courses)Zt.best=At.best[Zt.id]??0}else S>=6&&(S=Math.min(10,S+1));j.bonus=v.lit*15,j.kingOpen=v.lit===3,j.refit(),l.hp=Math.min(N.hp,l.maxHp),l.spawn(N.pos[0],N.pos[1]+.05,N.pos[2],N.yaw)}else{const[tt,At]=i.w.spawn;l.spawn(tt,i.height(tt,At),At,Math.PI),l.hp=100,l.maxSt=l.st=100,f.hour=8.2,S=0}j.refit(),j.clear(),it.known=Y,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),x=!0,it.show(!0),it.player=l,e.start(),L=0,f.redraw()};let j;const it=new Pm(a,d,{settings:t,onSettings:$t,onSave:()=>so("manual",I()),onLoad:N=>{sessionStorage.setItem("aether.load",N),location.reload()},rescue:()=>Q(),slot:mr,onTitle:()=>{ue(),location.reload()},pause:N=>{N&&ue()},sound:N=>e.sfx(N),stats:()=>`版 12-25 12:54　${de} fps / ${n.stats.calls} 描画 / ${(n.stats.tris/1e3).toFixed(0)}k 三角形 / 解像度 ${Math.round(r.width*n.scale)}×${Math.round(r.height*n.scale)}`,tierName:()=>Wn[H].label});it.cam=n.cam,j=new bm(a,l,c,u,e,it,g),n.scene.add(j.group),it.extra=()=>[["レベル",`次のレベルまで ${j.need-j.xp}`,`${j.lv}`],["攻撃力",`剣の強化 +${j.sword}（野営地の金床で鍛える）`,j.atk.toFixed(0)],["風の欠片","敵や宝箱から手に入る。剣を鍛えるのに使う",`${j.shards}`],["風の灯","守り手を倒してともす。体力上限が 15 増える",`${v.lit} / 3`],...m.courses.map(N=>[`風の試練：${N.name}`,`金 ${N.time[0]}秒　銀 ${N.time[1]}秒　銅 ${N.time[2]}秒`,N.best?`${Xl[m.medal(N)]} ${N.best.toFixed(1)}秒`:"未挑戦"])],it.counts=()=>{const N=a.items.filter(tt=>tt.kind==="chest");return{crystals:y,chests:[N.filter(tt=>tt.done).length,N.length],places:[Y.size,a.places.length],play:w}},$t();const mt=N=>{const tt=a.places.find(At=>At.id===N);return[tt.x,tt.z]},Vt=[{t:"目覚めの丘",d:matchMedia("(pointer:coarse)").matches?"画面の左側をなぞると歩ける。大きく倒すと走る":"画面の左側をドラッグ、または W A S D キーで歩ける",ok:()=>Z.d>14},{t:"目覚めの丘",d:"右側をなぞって、あたりを見渡そう",ok:()=>Z.look>2.2},{t:"目覚めの丘",d:"ジャンプしてみよう",ok:()=>Z.jump>0},{t:"目覚めの丘",d:"ダッシュを押しながら走ろう。円の外まで倒してもよい",ok:()=>Z.dash>1.4},{t:"風の翼",d:"丘から跳び、空中で「滑空」を押そう",ok:()=>Z.glide>1.5},{t:"野営地の煙",d:"湖の手前にある旅人の野営地へ。火の上には上昇気流がある",ok:()=>Y.has("camp"),goal:mt("camp")},{t:"剣の心得",d:"野営地の南西に石くれがいる。「攻撃」で斬り、赤く光ったら「回避」か「防御」",ok:()=>j.kills>0,goal:[-60,212]},{t:"滝裏の洞",d:"北の崖下、滝の西にある入口を探そう",ok:()=>Y.has("cave"),goal:mt("cave")},{t:"崖の上へ",d:"壁へ進み続けると登れる。スタミナに気をつけて",ok:()=>Z.climb>7},{t:"風詠みの遺跡",d:"東の台地にある遺跡の塔に登ろう",ok:()=>a.items.some(N=>N.id==="crystal_tower"&&N.done),goal:mt("ruins")},{t:"風の灯",d:"島の三か所に立つ光の柱へ。守り手を倒し、灯をともそう",ok:()=>v.lit===3,goal:()=>v.next(l.pos)},{t:"石の王",d:"北の崖下、赤い光の柱のもとで石の王が目覚めた",ok:()=>j.kingDown,goal:[Nn.x,Nn.z]},{t:"白冠峰",d:"北の主峰の頂から、世界を見渡そう",ok:()=>Y.has("summit"),goal:mt("summit")}],Ie=N=>{if(N.kind==="lamp"){const tt=v.lamp(N.id.slice(5));return tt.lit?"石碑を読む":tt.open?"風の灯をともす":"封じられた灯を調べる"}return N.kind==="forge"?j.sword>=5?"剣は鍛えきった":`剣を鍛える（欠片 ${j.shards} / ${j.forgeCost}）`:N.kind==="trial"&&m.cur?"試練をやめる":N.label};j.onClear=N=>{const tt=N.lamp&&v.lamp(N.lamp);tt&&!tt.open&&(tt.open=!0,e.sfx("ready"),it.toast(`${tt.name}の封印が解けた。灯をともそう`),Ot=!0)},j.onDrop=()=>{_++,it.toast("木の実を拾った")},j.onKing=N=>{if(N==="wake"){it.arrive("石の王 ガルド","風を喰らい、大地を縛るもの");return}Ot=!0,setTimeout(()=>{e.sfx("lamp"),it.arrive("風は還った","アステリアに、ふたたび風が吹く"),it.read("石の王のささやき","「……風が、還ってゆく。旅人よ、この島の外にも、縛られた大地がある。頂に立ち、その目で確かめよ。」")},2600)},m.on=(N,tt)=>{if(N==="start")e.sfx("ready"),it.arrive(tt.name,"光の輪をくぐり抜けよ");else if(N==="ring")e.sfx("ring");else if(N==="miss")it.toast("輪をひとつ逃した　+4秒");else if(N==="fail")e.sfx("fail"),it.toast("試練は終わった。石碑からもう一度挑める");else{const At=m.medal(tt),Zt=m.medal(tt,m.t),Xe=!tt.best;(Xe||m.t<tt.best)&&(tt.best=m.t);const _e=(Xe?6:0)+Math.max(0,Zt-At)*6;j.shards+=_e,Xe&&j.gainXp(40),e.sfx("levelup"),it.arrive(`${Xl[Zt]}　${m.t.toFixed(1)}秒`,_e?`風の欠片を ${_e} 個手に入れた`:`最高記録 ${tt.best.toFixed(1)}秒`),Ot=!0}};const Ae=N=>{if(N.kind==="lamp"){const tt=v.lamp(N.id.slice(5));if(tt.lit){it.read(tt.name,tt.text),e.sfx("ui");return}if(!tt.open){it.read(tt.name,"灯は石の力に封じられている。守り手をすべて倒せば、封印は解ける。"),e.sfx("ui");return}l.face(N.pos),l.state==="ground"&&l.gather(),v.light(tt),j.bonus=v.lit*15,j.refit(),l.hp=l.maxHp,e.sfx("lamp"),c.shake=.8,it.arrive(`${tt.name}がともった`,v.lit<3?`体力上限が増えた　残り ${3-v.lit}`:"北の崖下で、何かが目を覚ました"),j.gainXp(60),j.kingOpen=v.lit===3,u.emit(N.pos.x,N.pos.y+1.4,N.pos.z,50,{v:5,up:7,size:.12,a:1,life:1.6,col:[.6,2.6,2],kind:2}),Ot=!0;return}if(N.kind==="forge"){j.forge()?(l.face(N.pos),l.state==="ground"&&l.gather(),u.emit(N.pos.x,N.pos.y+.2,N.pos.z,20,{v:3,up:3,size:.05,a:1,life:.6,col:[5,2.6,.8],kind:2}),Ot=!0):e.sfx("ui");return}if(N.kind==="trial"){const tt=m.course(N.id.slice(6));m.cur?(m.stop(),it.toast("試練をやめた")):m.start(tt);return}if(N.kind==="sign"||N.kind==="beacon"){it.read(N.label,N.text),e.sfx("ui");return}l.face(N.pos),l.state==="ground"&&l.gather(),pt=N,Ct=.38},R=N=>{if(a.setDone(N),N.kind==="fruit")_++,e.sfx("pick"),it.toast("木の実を手に入れた");else if(N.kind==="chest"){const tt=+(N.loot.match(/\d+/)?.[0]??1),At=+(N.loot.match(/欠片×(\d+)/)?.[1]??0);j.shards+=At,_+=tt,e.sfx("chest"),it.toast(`木の実 ${tt} 個${At?`と、風の欠片 ${At} 個`:""}を手に入れた`),u.emit(N.pos.x,N.pos.y,N.pos.z,16,{v:1.6,up:1.8,size:.09,a:1,life:1.2,col:[2.4,1.7,.6],kind:2})}else y++,l.maxSt+=10,l.st=l.maxSt,l.tired=!1,e.sfx("crystal"),it.toast("風晶石の力で、スタミナ上限が 10 増えた"),u.emit(N.pos.x,N.pos.y,N.pos.z,26,{v:3,up:2.2,size:.11,a:1,life:1.5,col:[.6,2.4,1.7],kind:2});Ot=!0},E=()=>{const N=l.pos;return l.waterY-N.y>.12?"water":N.y>470?"snow":N.y-i.height(N.x,N.z)>.3?Math.hypot(N.x-mt("bridge")[0],N.z-mt("bridge")[1])<24?"wood":"rock":i.normal(N.x,N.z)[1]<.8||a.cave.inside(N)&&N.y<i.height(N.x,N.z)-2||Math.hypot(N.x-mt("ruins")[0],N.z-mt("ruins")[1])<16?"rock":"grass"};l.on=(N,tt=0)=>{const At=l.pos;if(N==="step"){e.step(E(),Tt(tt/6,.3,1));const Zt=E();Zt==="water"?u.emit(At.x,l.waterY,At.z,6,{v:1.4,up:2.2,size:.05,a:.7,life:.5,col:[1,1,1],kind:1}):tt>6.5&&u.emit(At.x,At.y+.08,At.z,3,{v:.7,up:.5,size:.28,a:.24,life:.8,col:Zt==="snow"?[.9,.93,1]:[.42,.36,.26]});return}if(N==="swing"){j.swing(tt);return}if(N==="dodge"&&e.sfx("dodge"),N==="dashing"){Z.dash+=1/60;return}N==="jump"&&Z.jump++,N!=="dodge"&&e.sfx(N==="mantle"?"land":N,tt||1),N==="land"&&tt>9&&(c.shake=Tt(tt/22),u.emit(At.x,At.y+.1,At.z,9,{v:2,up:.5,size:.35,a:.28,life:.9,col:[.42,.36,.26]})),N==="splash"&&u.emit(At.x,l.waterY,At.z,26,{v:2.6*tt,up:3.6*tt,size:.07,a:.8,life:.9,col:[1,1,1],kind:1}),N==="hurt"&&(P=1,c.shake=1,e.sfx("hurt")),N==="drown"&&(L=0,it.toast("力尽きて、岸へ流れ着いた")),N==="down"&&(B=2.6,j.fighting&&it.toast("力尽きた。戦いの前の場所へ戻る")),N==="slip"&&it.toast("ここは登れない")};const O=new D;let q=.64;const Q=()=>{it.closeRead(),it.release(),m.stop();const N=[l.safe.x,l.safe.y,l.safe.z].every(Number.isFinite),[tt,At]=N?[l.safe.x,l.safe.z]:i.w.spawn;(!Number.isFinite(l.hp)||l.hp<=0)&&(l.hp=l.maxHp*.7),l.vel.set(0,0,0),l.yaw=Number.isFinite(l.yaw)?l.yaw:0,l.spawn(tt,N?l.safe.y+.05:i.height(tt,At),At,l.yaw),l.st=l.maxSt,l.tired=!1,j.lock=null,c.lock=null,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),L=0},X=()=>{[l.pos.x,l.pos.y,l.pos.z,l.vel.x,l.vel.y,l.vel.z,l.yaw,l.st,c.yaw,c.pitch].every(Number.isFinite)||(ji.set("位置",`${l.state} で数値が壊れたため復帰`),Q())},Mt=N=>{const tt=x?j.warp(N):N,At=Rt.uTime.value+=tt;q+=Math.sin(At*.05)*tt*.02;const Zt=.85+.35*Math.sin(At*.13)+.15*Math.sin(At*.37),Xe=Tt((n.cam.position.y-120)/500);if(Rt.uWind.value.set(Math.cos(q),Math.sin(q),Zt*(1+Xe*.6)),l.wind.set(Math.cos(q)*Zt,0,Math.sin(q)*Zt),Rt.uCover.value=.45+.09*Math.sin(At*.004+1),Rt.uFog.value=1+2.2*Ee(8.5,5.5,f.hour)*Ee(3.5,5.5,f.hour),x)X(),Dn("進行",()=>{const mn=.0042*t.sens*390/Math.min(innerWidth,innerHeight,700),A=it.look.x*mn,F=it.look.y*mn*(t.invert?-1:1);(A||F)&&(c.drag(A,F),Z.look+=Math.abs(A)+Math.abs(F)),it.look.zoom!==1&&c.zoom(it.look.zoom);const z=it.poll();z.yaw=c.yaw,z.pitch=c.pitch,it.reading&&performance.now()-it.readT>500&&Math.hypot(z.x,z.y)>.4&&it.closeRead(),it.reading&&((z.jump||z.interact||z.dodge||z.attack)&&(it.closeRead(),z.interact=!1),z.x=z.y=0,z.jump=z.dodge=z.glide=z.attack=z.guard=!1);const V=l.pos.x,k=l.pos.z;l.update(tt,z),Z.d+=Math.min(1,Math.hypot(l.pos.x-V,l.pos.z-k)),l.state==="glide"&&(Z.glide+=tt),l.state==="climb"&&z.y<-.2&&(Z.climb+=tt*1.5),Dn("戦闘",()=>j.update(tt,Math.hypot(z.x,z.y)>.3?z.yaw+Math.PI-Math.atan2(z.x,-z.y):null,it.skillTap,it.lockTap)),m.update(tt,l),v.update(At,j.kingOpen&&!j.kingDown),c.update(l,tt),w+=N,!j.fighting&&Math.hypot(l.pos.x-i.w.sites.camp[0],l.pos.z-i.w.sites.camp[2])<6&&l.heal(8*tt),Object.assign(it.rpg,{lv:j.lv,xp:j.xp,need:j.need,shards:j.shards,gauge:j.gauge,near:j.near,locked:!!j.lock}),ot=null;let nt=2.5;if(!it.reading&&l.state!=="glide"&&!pt)for(const ct of a.items){if(ct.done)continue;O.set(l.pos.x,l.pos.y+.8,l.pos.z);const It=O.distanceTo(ct.pos);It<nt&&(nt=It,ot=ct)}if(ot&&(z.interact||ot.kind==="crystal"&&nt<1.3)&&Ae(ot),pt&&(Ct-=tt)<0&&(R(pt),pt=null),it.fruitTap&&(_?l.hp>=l.maxHp?it.toast("体力は満ちている"):(_--,l.heal(35),e.sfx("heal"),u.emit(l.pos.x,l.pos.y+1,l.pos.z,10,{v:.8,up:1.2,size:.08,a:1,life:.9,col:[.7,2,.6],kind:2})):it.toast("木の実を持っていない")),(M-=tt)<0){M=.4;const ct=l.pos;d.reveal(ct.x,ct.z,230+Math.max(0,ct.y-80)*1.1);for(const yt of a.places)!Y.has(yt.id)&&Math.hypot(yt.x-ct.x,yt.z-ct.z)<yt.r&&(yt.id!=="summit"||ct.y>900)&&(yt.id!=="ruins"||ct.y>90)&&(Y.add(yt.id),it.arrive(yt.name,"緑の大平原"),e.sfx("place"),Ot=!0);Vt[S]?.ok()&&(S++,S===4&&(l.st=l.maxSt));const Ft=Vt[S];m.cur||it.quest(Ft?.t??"島の旅",Ft?.d??"残る宝箱と風晶石、風の試練の金を目指そう")}m.cur&&it.quest(m.cur.name,`輪 ${m.i} / ${m.cur.rings.length}　${m.t.toFixed(1)}秒　金 ${m.cur.time[0]}秒`);const ut=Vt[S]?.goal,xt=m.goal??(typeof ut=="function"?ut():ut)??null;(Ot||(b+=tt)>60)&&(b=0,Ot=!1,l.state!=="down"&&ue()),l.state==="down"?(B-=tt,B<.8&&(L=Math.max(0,B/.8)),B<=0&&(l.hp=l.maxHp*.7,l.st=l.maxSt,l.spawn(l.safe.x,l.safe.y+.05,l.safe.z,l.yaw),c.snap(),L=0)):L=Math.min(1,L+tt*1.4),O.copy(l.pos),O.y+=1.6,O.project(n.cam),it.hud(l,tt,c.yaw,f.hour,_,ot?Ie(ot):null,O.z<1?[(O.x*.5+.5)*innerWidth,(-O.y*.5+.5)*innerHeight]:null,xt),n.set("uFade",L)});else{W+=tt;const mn=-.42+Math.sin(W*.05)*.3,A=i.w.spawn[0],F=i.w.spawn[1];c.yaw=mn;const z=n.cam;z.fov=z.aspect<1?70:50,z.position.set(A+1.3+Math.sin(mn)*6.4,i.height(A+1.3+Math.sin(mn)*6.4,F+Math.cos(mn)*6.4)+1.9,F+Math.cos(mn)*6.4),z.lookAt(A+1.6-Math.sin(mn)*30,i.height(A,F)+1.2,F-Math.cos(mn)*30),z.updateProjectionMatrix(),z.updateMatrixWorld(),z.matrixWorldInverse.copy(z.matrixWorld).invert(),l.update(tt,{...it.input,x:0,y:0,dash:!1,jump:!1,dodge:!1,glide:!1,interact:!1,jumpHeld:!1,attack:!1,guard:!1})}it.endFrame();const _e=n.cam.position,an=a.cave.inside(_e)&&_e.y<i.height(_e.x,_e.z)-1,Ri=i.water(_e.x,_e.z),ls=!an&&Ri>_e.y;Rt.uUnder.value=ls?1:0,P=Math.max(0,P-tt*1.6),n.set("uHurt",Math.max(P,x&&l.hp<25?.3+.15*Math.sin(At*4):0)),at=Kt(at,an?2.1:1,1.5,tt),n.set("uE",f.exposure*at);const Cs=a.water.falls[0],wr=Math.hypot(_e.x-Cs.x,_e.z-Cs.z-8),Er=Ee(45,2,_e.y)*.4,Tr=Ee(1.25,1,Math.hypot((_e.x-150)/370,(_e.z+110)/270))*.12;x&&e.ambient(tt,l.vel.length(),Math.max(0,_e.y-i.height(_e.x,_e.z)),Math.max(Ee(130,8,wr),Er,Tr),Rt.uNight.value,an,ls),Rt.uPlayer.value.set(l.pos.x,l.pos.y,l.pos.z,l.rippleAmt),n.enabled&&Dn("空",()=>f.update(tt/60)),Dn("世界",()=>a.update(_e,At,tt)),Dn("草",()=>h.update(n.cam)),Dn("地形",()=>s.update(n.cam)),Dn("粒子",()=>u.update(tt,At)),n.enabled&&St++%Wn[H].clouds===0&&Dn("雲",()=>f.stepClouds()),Rt.uShadowOn.value=1,Dn("描画",()=>n.render(g,l.pos,s,an||ls?0:1-Rt.uNight.value))};let at=1,St=0;const bt=()=>{if(t.tier==="auto"&&H!=="low"){Nt=H==="high"?"mid":"low";try{localStorage.setItem("aether.tier",Nt)}catch{}$t()}else n.scale>.55&&(n.scale=Math.max(.5,n.scale-.12),De())},rt=N=>{if(G+=N,++$<3||G<1e3)return;const tt=G/$,At=1e3/t.fps;if(G=$=0,ft>0){ft--;return}tt>At*1.6?J+=2:tt>At*1.18?J++:J=Math.max(0,J-1),J>=4&&(J=0,ft=1,bt())};let ft=2,Dt=0,wt=0,ht=0;const Gt=N=>{const tt=N-C;if(C&&tt<1e3/t.fps-3.5)return;if(C=N,!T){T=1;return}if(wt=performance.now(),it.paused&&!it.editing)return;const At=Math.min(Math.max(tt,1)/1e3,.25);ie+=tt,++pe&&ie>500&&(de=Math.round(pe*1e3/ie),pe=ie=0),Dt++,Mt(At),Qt||rt(tt)};let U=!1,st=0,lt=0,gt=0,et=0;const K=N=>{requestAnimationFrame(K);const tt=performance.now();N-st>5&&tt-lt<200&&(U=!1),st=N,lt=tt,!Qt&&!U&&Gt(N)};setInterval(()=>{if(Qt||document.hidden&&it.stickId<0||!U&&performance.now()-wt<400||performance.now()-gt<Math.min(60,et*.3))return;const N=performance.now();U=!0,ht++,Gt(N),gt=performance.now(),et=gt-N},33);let vt=0,Bt=0;const fe=new D;setInterval(()=>{const N=it.input,tt=x&&!Qt&&!it.paused&&!it.reading&&it.stickId>=0&&Math.hypot(N.x,N.y)>.5&&(l.state==="ground"||l.state==="air"),At=Math.hypot(l.pos.x-fe.x,l.pos.z-fe.z);vt=tt&&At<.25?vt+.5:0,fe.copy(l.pos);const Zt=c.yaw+Math.PI-Math.atan2(N.x,-N.y),Xe=an=>a.solid(l.pos.x+Math.sin(Zt)*.6,l.pos.y+an,l.pos.z+Math.cos(Zt)*.6)>.1,_e=Dt-Bt;Bt=Dt,!((vt<2||!Xe(.9)||!Xe(1.5))&&!(ji.size&&x))&&(it.diagnose(["版 12-25 12:54",`状態 ${l.state}  位置 ${l.pos.toArray().map(an=>an.toFixed(1)).join(", ")}`,`入力 ${N.x.toFixed(2)}, ${N.y.toFixed(2)}  毎秒 ${_e*2} 回（代替 ${ht}）  隠れ ${document.hidden?"はい":"いいえ"}  メニュー ${it.paused?"開":"閉"}`,`画質 ${Wn[H].label} ${r.width}×${r.height}×${n.scale.toFixed(2)}  スタミナ ${l.st.toFixed(0)}`,...[...ji].map(([an,Ri])=>`${an}: ${Ri}`)]),vt>=3&&!j.near&&(vt=-6,Q()))},500);let Qt=!1;document.addEventListener("visibilitychange",()=>{e.suspend(document.hidden),document.hidden&&(ue(),it.release())}),addEventListener("pagehide",ue),r.addEventListener("webglcontextlost",N=>{N.preventDefault(),ue(),setTimeout(()=>location.reload(),300)});const[dn,rn]=i.w.spawn;l.spawn(dn,i.height(dn,rn),rn,Math.PI-.3),si(1),Mt(1/60);const Ci=ri("#load");Ci.style.opacity="0",Ci.style.pointerEvents="none",setTimeout(()=>Ci.remove(),900);let pn=null;try{pn=sessionStorage.getItem("aether.load"),sessionStorage.removeItem("aether.load")}catch{}if(pn)Lt(pn==="new"?null:mr(pn));else{it.show(!1);const N=ri("#tCont"),tt=Ul();N.hidden=!tt,ri("#tNew").classList.toggle("main",!tt),N.onclick=()=>Lt(Ul()),ri("#tNew").onclick=()=>{Ht(),Lt(null)}}window.AETHER={fight:j,quest:v,trials:m,player:l,world:a,rig:c,sky:f,R:n,ui:it,d:i,G:Rt,start:Lt,tick:Mt,S:t,apply:$t,visited:Y,fog:d,setManual:N=>Qt=N,get step(){return S},faults:ji,lower:bt,get tier(){return H},get ticks(){return Dt},get fruits(){return _},get crystals(){return y}},Ji.onUpdate=()=>{x?it.toast("新しい版を保存しました。次に開いたときに切り替わります"):location.reload()},ri("#ver").textContent="版 12-25 12:54",requestAnimationFrame(K)}Hm().catch(r=>{console.error(r),si(0,"起動できませんでした："+(r instanceof Error?r.message:String(r)))});
