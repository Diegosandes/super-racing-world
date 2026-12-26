(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const So="180",$c=0,qo=1,jc=2,hc=1,Kc=2,Wi=3,un=0,Je=1,de=2,ln=0,Cn=1,Li=2,Xo=3,Yo=4,Zc=5,En=100,Jc=101,Qc=102,th=103,eh=104,ih=200,nh=201,sh=202,rh=203,Ra=204,Pa=205,ah=206,oh=207,lh=208,ch=209,hh=210,uh=211,fh=212,dh=213,ph=214,Da=0,Ia=1,La=2,ns=3,Ua=4,za=5,Na=6,Fa=7,uc=0,mh=1,gh=2,cn=0,vh=1,xh=2,_h=3,yh=4,Mh=5,wh=6,bh=7,$o="attached",Sh="detached",fc=300,ss=301,rs=302,ka=303,Ba=304,Pr=306,as=1e3,An=1001,Oa=1002,ri=1003,Eh=1004,Fs=1005,Ge=1006,Or=1007,gi=1008,Si=1009,dc=1010,pc=1011,Cs=1012,Eo=1013,Qi=1014,vi=1015,mi=1016,To=1017,Ao=1018,Rs=1020,mc=35902,gc=35899,vc=1021,xc=1022,si=1023,Ps=1026,Ds=1027,Is=1028,Co=1029,Dr=1030,Ro=1031,Po=1033,pr=33776,mr=33777,gr=33778,vr=33779,Ha=35840,Va=35841,Wa=35842,Ga=35843,qa=36196,Xa=37492,Ya=37496,$a=37808,ja=37809,Ka=37810,Za=37811,Ja=37812,Qa=37813,to=37814,eo=37815,io=37816,no=37817,so=37818,ro=37819,ao=37820,oo=37821,lo=36492,co=36494,ho=36495,uo=36283,fo=36284,po=36285,mo=36286,Th=3200,Ah=3201,Ch=0,Rh=1,$i="",ni="srgb",os="srgb-linear",Mr="linear",Me="srgb",Un=7680,jo=519,Ph=512,Dh=513,Ih=514,Do=515,Lh=516,Uh=517,zh=518,Nh=519,go=35044,Fe=35048,Ko="300 es",Di=2e3,wr=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hr=Math.PI/180,vo=180/Math.PI;function Ki(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[a&255]+Ve[a>>8&255]+Ve[a>>16&255]+Ve[a>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function ae(a,t,e){return Math.max(t,Math.min(e,a))}function Fh(a,t){return(a%t+t)%t}function Vr(a,t,e){return(1-e)*a+e*t}function Pi(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function we(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3];const u=s[r+0],d=s[r+1],m=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-o;const p=l*u+c*d+h*m+f*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),b=Math.atan2(T,p*x);g=Math.sin(g*b)/T,o=Math.sin(o*b)/T}const y=o*x;if(l=l*g+u*y,c=c*g+d*y,h=h*g+m*y,f=f*g+v*y,g===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(s/2),u=l(i/2),d=l(n/2),m=l(s/2);switch(r){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-n)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(r-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-s*n),f=2*(s*i-r*e);return this.x=e+l*c+r*f-o*h,this.y=i+l*h+o*c-s*f,this.z=n+l*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wr.copy(this).projectOnVector(t),this.sub(Wr)}reflect(t){return this.sub(Wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wr=new P,Zo=new Ze;class Yt{constructor(t,e,i,n,s,r,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c)}set(t,e,i,n,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=n[0],g=n[3],p=n[6],x=n[1],M=n[4],y=n[7],T=n[2],b=n[5],E=n[8];return s[0]=r*v+o*x+l*T,s[3]=r*g+o*M+l*b,s[6]=r*p+o*y+l*E,s[1]=c*v+h*x+f*T,s[4]=c*g+h*M+f*b,s[7]=c*p+h*y+f*E,s[2]=u*v+d*x+m*T,s[5]=u*g+d*M+m*b,s[8]=u*p+d*y+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,u=o*l-h*s,d=c*s-r*l,m=e*f+i*u+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new Yt;function _c(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function br(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function kh(){const a=br("canvas");return a.style.display="block",a}const Jo={};function Ls(a){a in Jo||(Jo[a]=!0,console.warn(a))}function Bh(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Qo=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oh(){const a={enabled:!0,workingColorSpace:os,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Me&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[os]:{primaries:t,whitePoint:i,transfer:Mr,toXYZ:Qo,fromXYZ:tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Qo,fromXYZ:tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),a}const fe=Oh();function Zi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function es(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let zn;class Hh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zn===void 0&&(zn=br("canvas")),zn.width=t.width,zn.height=t.height;const n=zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=zn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Zi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vh=0;class Io{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(qr(n[r].image)):s.push(qr(n[r]))}else s=qr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function qr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Hh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wh=0;const Xr=new P;class qe extends cs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=An,n=An,s=Ge,r=gi,o=si,l=Si,c=qe.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Ki(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xr).x}get height(){return this.source.getSize(Xr).y}get depth(){return this.source.getSize(Xr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=fc;qe.DEFAULT_ANISOTROPY=1;class $t{constructor(t=0,e=0,i=0,n=1){$t.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,T=(p+1)/2,b=(h+u)/4,E=(f+v)/4,R=(m+g)/4;return M>y&&M>T?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=b/i,s=E/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=R/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=E/s,n=R/s),this.set(i,n,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gh extends cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);const n={width:t,height:e,depth:i.depth},s=new qe(n);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oe extends Gh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lo extends qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yc extends qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,xi):xi.fromBufferAttribute(s,r),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ks.copy(i.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Bs.subVectors(this.max,vs),Nn.subVectors(t.a,vs),Fn.subVectors(t.b,vs),kn.subVectors(t.c,vs),en.subVectors(Fn,Nn),nn.subVectors(kn,Fn),gn.subVectors(Nn,kn);let e=[0,-en.z,en.y,0,-nn.z,nn.y,0,-gn.z,gn.y,en.z,0,-en.x,nn.z,0,-nn.x,gn.z,0,-gn.x,-en.y,en.x,0,-nn.y,nn.x,0,-gn.y,gn.x,0];return!Yr(e,Nn,Fn,kn,Bs)||(e=[1,0,0,0,1,0,0,0,1],!Yr(e,Nn,Fn,kn,Bs))?!1:(Os.crossVectors(en,nn),e=[Os.x,Os.y,Os.z],Yr(e,Nn,Fn,kn,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ni=[new P,new P,new P,new P,new P,new P,new P,new P],xi=new P,ks=new Ti,Nn=new P,Fn=new P,kn=new P,en=new P,nn=new P,gn=new P,vs=new P,Bs=new P,Os=new P,vn=new P;function Yr(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){vn.fromArray(a,s);const o=n.x*Math.abs(vn.x)+n.y*Math.abs(vn.y)+n.z*Math.abs(vn.z),l=t.dot(vn),c=e.dot(vn),h=i.dot(vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qh=new Ti,xs=new P,$r=new P;class Ui{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(xs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add($r)),this.expandByPoint(xs.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Fi=new P,jr=new P,Hs=new P,sn=new P,Kr=new P,Vs=new P,Zr=new P;class Uo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){jr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),sn.copy(this.origin).sub(jr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Hs),o=sn.dot(this.direction),l=-sn.dot(Hs),c=sn.lengthSq(),h=Math.abs(1-r*r);let f,u,d,m;if(h>0)if(f=r*l-o,u=r*o-l,m=s*h,f>=0)if(u>=-m)if(u<=m){const v=1/h;f*=v,u*=v,d=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(jr).addScaledVector(Hs,u),d}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);const i=Fi.dot(this.direction),n=Fi.dot(Fi)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,n,s){Kr.subVectors(e,t),Vs.subVectors(i,t),Zr.crossVectors(Kr,Vs);let r=this.direction.dot(Zr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;sn.subVectors(this.origin,t);const l=o*this.direction.dot(Vs.crossVectors(sn,Vs));if(l<0)return null;const c=o*this.direction.dot(Kr.cross(sn));if(c<0||l+c>r)return null;const h=-o*sn.dot(Zr);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(t,e,i,n,s,r,o,l,c,h,f,u,d,m,v,g){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c,h,f,u,d,m,v,g)}set(t,e,i,n,s,r,o,l,c,h,f,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Bn.setFromMatrixColumn(t,0).length(),s=1/Bn.setFromMatrixColumn(t,1).length(),r=1/Bn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=r*h,d=r*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-r*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,d=r*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,d=r*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){const u=r*l,d=r*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=r*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xh,t,Yh)}lookAt(t,e,i){const n=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),rn.crossVectors(i,oi),rn.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),rn.crossVectors(i,oi)),rn.normalize(),Ws.crossVectors(oi,rn),n[0]=rn.x,n[4]=Ws.x,n[8]=oi.x,n[1]=rn.y,n[5]=Ws.y,n[9]=oi.y,n[2]=rn.z,n[6]=Ws.z,n[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],M=i[7],y=i[11],T=i[15],b=n[0],E=n[4],R=n[8],S=n[12],w=n[1],D=n[5],z=n[9],B=n[13],H=n[2],W=n[6],G=n[10],J=n[14],q=n[3],ot=n[7],dt=n[11],yt=n[15];return s[0]=r*b+o*w+l*H+c*q,s[4]=r*E+o*D+l*W+c*ot,s[8]=r*R+o*z+l*G+c*dt,s[12]=r*S+o*B+l*J+c*yt,s[1]=h*b+f*w+u*H+d*q,s[5]=h*E+f*D+u*W+d*ot,s[9]=h*R+f*z+u*G+d*dt,s[13]=h*S+f*B+u*J+d*yt,s[2]=m*b+v*w+g*H+p*q,s[6]=m*E+v*D+g*W+p*ot,s[10]=m*R+v*z+g*G+p*dt,s[14]=m*S+v*B+g*J+p*yt,s[3]=x*b+M*w+y*H+T*q,s[7]=x*E+M*D+y*W+T*ot,s[11]=x*R+M*z+y*G+T*dt,s[15]=x*S+M*B+y*J+T*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*f-n*c*f-s*o*u+i*c*u+n*o*d-i*l*d)+v*(+e*l*d-e*c*u+s*r*u-n*r*d+n*c*h-s*l*h)+g*(+e*c*f-e*o*d-s*r*f+i*r*d+s*o*h-i*c*h)+p*(-n*o*h-e*l*f+e*o*u+n*r*f-i*r*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=f*g*c-v*u*c+v*l*d-o*g*d-f*l*p+o*u*p,M=m*u*c-h*g*c-m*l*d+r*g*d+h*l*p-r*u*p,y=h*v*c-m*f*c+m*o*d-r*v*d-h*o*p+r*f*p,T=m*f*l-h*v*l-m*o*u+r*v*u+h*o*g-r*f*g,b=e*x+i*M+n*y+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(v*u*s-f*g*s-v*n*d+i*g*d+f*n*p-i*u*p)*E,t[2]=(o*g*s-v*l*s+v*n*c-i*g*c-o*n*p+i*l*p)*E,t[3]=(f*l*s-o*u*s-f*n*c+i*u*c+o*n*d-i*l*d)*E,t[4]=M*E,t[5]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*p+e*u*p)*E,t[6]=(m*l*s-r*g*s-m*n*c+e*g*c+r*n*p-e*l*p)*E,t[7]=(r*u*s-h*l*s+h*n*c-e*u*c-r*n*d+e*l*d)*E,t[8]=y*E,t[9]=(m*f*s-h*v*s-m*i*d+e*v*d+h*i*p-e*f*p)*E,t[10]=(r*v*s-m*o*s+m*i*c-e*v*c-r*i*p+e*o*p)*E,t[11]=(h*o*s-r*f*s-h*i*c+e*f*c+r*i*d-e*o*d)*E,t[12]=T*E,t[13]=(h*v*n-m*f*n+m*i*u-e*v*u-h*i*g+e*f*g)*E,t[14]=(m*o*n-r*v*n-m*i*l+e*v*l+r*i*g-e*o*g)*E,t[15]=(r*f*n-h*o*n+h*i*l-e*f*l-r*i*u+e*o*u)*E,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,f=o+o,u=s*c,d=s*h,m=s*f,v=r*h,g=r*f,p=o*f,x=l*c,M=l*h,y=l*f,T=i.x,b=i.y,E=i.z;return n[0]=(1-(v+p))*T,n[1]=(d+y)*T,n[2]=(m-M)*T,n[3]=0,n[4]=(d-y)*b,n[5]=(1-(u+p))*b,n[6]=(g+x)*b,n[7]=0,n[8]=(m+M)*E,n[9]=(g-x)*E,n[10]=(1-(u+v))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Bn.set(n[0],n[1],n[2]).length();const r=Bn.set(n[4],n[5],n[6]).length(),o=Bn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],_i.copy(this);const c=1/s,h=1/r,f=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=Di,l=!1){const c=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let m,v;if(l)m=s/(r-s),v=r*s/(r-s);else if(o===Di)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===wr)m=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Di,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n);let m,v;if(l)m=1/(r-s),v=r/(r-s);else if(o===Di)m=-2/(r-s),v=-(r+s)/(r-s);else if(o===wr)m=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Bn=new P,_i=new Bt,Xh=new P(0,0,0),Yh=new P(1,1,1),rn=new P,Ws=new P,oi=new P,el=new Bt,il=new Ze;class ai{constructor(t=0,e=0,i=0,n=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return el.makeRotationFromQuaternion(t),this.setFromRotationMatrix(el,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $h=0;const nl=new P,On=new Ze,ki=new Bt,Gs=new P,_s=new P,jh=new P,Kh=new Ze,sl=new P(1,0,0),rl=new P(0,1,0),al=new P(0,0,1),ol={type:"added"},Zh={type:"removed"},Hn={type:"childadded",child:null},Jr={type:"childremoved",child:null};class He extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new P,e=new ai,i=new Ze,n=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Yt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(sl,t)}rotateY(t){return this.rotateOnAxis(rl,t)}rotateZ(t){return this.rotateOnAxis(al,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sl,t)}translateY(t){return this.translateOnAxis(rl,t)}translateZ(t){return this.translateOnAxis(al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gs.copy(t):Gs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(_s,Gs,this.up):ki.lookAt(Gs,_s,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),On.setFromRotationMatrix(ki),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Kh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}He.DEFAULT_UP=new P(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new P,Bi=new P,Qr=new P,Oi=new P,Vn=new P,Wn=new P,ll=new P,ta=new P,ea=new P,ia=new P,na=new $t,sa=new $t,ra=new $t;class bi{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yi.subVectors(t,e),n.cross(yi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){yi.subVectors(n,e),Bi.subVectors(i,e),Qr.subVectors(t,e);const r=yi.dot(yi),o=yi.dot(Bi),l=yi.dot(Qr),c=Bi.dot(Bi),h=Bi.dot(Qr),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(r*h-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(r,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return na.setScalar(0),sa.setScalar(0),ra.setScalar(0),na.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,i),ra.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(na,s.x),r.addScaledVector(sa,s.y),r.addScaledVector(ra,s.z),r}static isFrontFacing(t,e,i,n){return yi.subVectors(i,e),Bi.subVectors(t,e),yi.cross(Bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),yi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return bi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;Vn.subVectors(n,i),Wn.subVectors(s,i),ta.subVectors(t,i);const l=Vn.dot(ta),c=Wn.dot(ta);if(l<=0&&c<=0)return e.copy(i);ea.subVectors(t,n);const h=Vn.dot(ea),f=Wn.dot(ea);if(h>=0&&f<=h)return e.copy(n);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Vn,r);ia.subVectors(t,s);const d=Vn.dot(ia),m=Wn.dot(ia);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Wn,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return ll.subVectors(s,n),o=(f-h)/(f-h+(d-m)),e.copy(n).addScaledVector(ll,o);const p=1/(g+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(Vn,r).addScaledVector(Wn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},qs={h:0,s:0,l:0};function aa(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=Fh(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=aa(r,s,t+1/3),this.g=aa(r,s,t),this.b=aa(r,s,t-1/3)}return fe.colorSpaceToWorking(this,n),this}setStyle(t,e=ni){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){const i=wc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return fe.workingToColorSpace(We.copy(this),t),Math.round(ae(We.r*255,0,255))*65536+Math.round(ae(We.g*255,0,255))*256+Math.round(ae(We.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(We.copy(this),e);const i=We.r,n=We.g,s=We.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ni){fe.workingToColorSpace(We.copy(this),t);const e=We.r,i=We.g,n=We.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(qs);const i=Vr(an.h,qs.h,e),n=Vr(an.s,qs.s,e),s=Vr(an.l,qs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Nt;Nt.NAMES=wc;let Jh=0;class Us extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Cn,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=En,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cn&&(i.blending=this.blending),this.side!==un&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ra&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==En&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bc extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ji=Qh();function Qh(){const a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function tu(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=ae(a,-65504,65504),ji.floatView[0]=a;const t=ji.uint32View[0],e=t>>23&511;return ji.baseTable[e]+((t&8388607)>>ji.shiftTable[e])}function eu(a){const t=a>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[t]+(a&1023)]+ji.exponentTable[t],ji.floatView[0]}class iu{static toHalfFloat(t){return tu(t)}static fromHalfFloat(t){return eu(t)}}const Pe=new P,Xs=new jt;let nu=0;class ne{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=go,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==go&&(t.usage=this.usage),t}}class Sc extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ec extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Rt extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}}let su=0;const di=new Bt,oa=new He,Gn=new P,li=new Ti,ys=new Ti,Ne=new P;class ue extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_c(t)?Ec:Sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Rt(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(li.min,ys.min),li.expandByPoint(Ne),Ne.addVectors(li.max,ys.max),li.expandByPoint(Ne)):(li.expandByPoint(ys.min),li.expandByPoint(ys.max))}li.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Ne.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ne));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(Gn.fromBufferAttribute(t,c),Ne.add(Gn)),n=Math.max(n,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;const c=new P,h=new P,f=new P,u=new jt,d=new jt,m=new jt,v=new P,g=new P;function p(R,S,w){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,w),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,w),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(D),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),o[R].add(v),o[S].add(v),o[w].add(v),l[R].add(g),l[S].add(g),l[w].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const w=x[R],D=w.start,z=w.count;for(let B=D,H=D+z;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new P,y=new P,T=new P,b=new P;function E(R){T.fromBufferAttribute(n,R),b.copy(T);const S=o[R];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(b,S);const D=y.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,S=x.length;R<S;++R){const w=x[R],D=w.start,z=w.count;for(let B=D,H=D+z;B<H;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new P,s=new P,r=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,s),f.subVectors(n,s),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new ne(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cl=new Bt,xn=new Uo,Ys=new Ui,hl=new P,$s=new P,js=new P,Ks=new P,la=new P,Zs=new P,ul=new P,Js=new P;class se extends He{constructor(t=new ue,e=new bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){Zs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(la.fromBufferAttribute(f,t),r?Zs.addScaledVector(la,h):Zs.addScaledVector(la.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(s),xn.copy(t.ray).recast(t.near),!(Ys.containsPoint(xn.origin)===!1&&(xn.intersectSphere(Ys,hl)===null||xn.origin.distanceToSquared(hl)>(t.far-t.near)**2))&&(cl.copy(s).invert(),xn.copy(t.ray).applyMatrix4(cl),!(i.boundingBox!==null&&xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,T=M;y<T;y+=3){const b=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);n=Qs(this,p,t,i,c,h,f,b,E,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=Qs(this,r,t,i,c,h,f,x,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,T=M;y<T;y+=3){const b=y,E=y+1,R=y+2;n=Qs(this,p,t,i,c,h,f,b,E,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=g,M=g+1,y=g+2;n=Qs(this,r,t,i,c,h,f,x,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function ru(a,t,e,i,n,s,r,o){let l;if(t.side===Je?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===un,o),l===null)return null;Js.copy(o),Js.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:a}}function Qs(a,t,e,i,n,s,r,o,l,c){a.getVertexPosition(o,$s),a.getVertexPosition(l,js),a.getVertexPosition(c,Ks);const h=ru(a,t,e,i,$s,js,Ks,ul);if(h){const f=new P;bi.getBarycoord(ul,$s,js,Ks,f),n&&(h.uv=bi.getInterpolatedAttribute(n,o,l,c,f,new jt)),s&&(h.uv1=bi.getInterpolatedAttribute(s,o,l,c,f,new jt)),r&&(h.normal=bi.getInterpolatedAttribute(r,o,l,c,f,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};bi.getNormal($s,js,Ks,u.normal),h.face=u,h.barycoord=f}return h}class Rn extends ue{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,i,e,t,r,s,0),m("z","y","x",1,-1,i,e,-t,r,s,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function m(v,g,p,x,M,y,T,b,E,R,S){const w=y/E,D=T/R,z=y/2,B=T/2,H=b/2,W=E+1,G=R+1;let J=0,q=0;const ot=new P;for(let dt=0;dt<G;dt++){const yt=dt*D-B;for(let Wt=0;Wt<W;Wt++){const me=Wt*w-z;ot[v]=me*x,ot[g]=yt*M,ot[p]=H,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[g]=0,ot[p]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(Wt/E),f.push(1-dt/R),J+=1}}for(let dt=0;dt<R;dt++)for(let yt=0;yt<E;yt++){const Wt=u+yt+W*dt,me=u+yt+W*(dt+1),oe=u+(yt+1)+W*(dt+1),he=u+(yt+1)+W*dt;l.push(Wt,me,he),l.push(me,oe,he),q+=6}o.addGroup(d,q,S),d+=q,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ke(a){const t={};for(let e=0;e<a.length;e++){const i=ls(a[e]);for(const n in i)t[n]=i[n]}return t}function au(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Tc(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const ou={clone:ls,merge:Ke};var lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ac extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const on=new P,fl=new jt,dl=new jt;class pi extends Ac{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){on.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(on.x,on.y).multiplyScalar(-t/on.z),on.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(on.x,on.y).multiplyScalar(-t/on.z)}getViewSize(t,e){return this.getViewBounds(t,fl,dl),e.subVectors(dl,fl)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qn=-90,Xn=1;class hu extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new pi(qn,Xn,t,e);n.layers=this.layers,this.add(n);const s=new pi(qn,Xn,t,e);s.layers=this.layers,this.add(s);const r=new pi(qn,Xn,t,e);r.layers=this.layers,this.add(r);const o=new pi(qn,Xn,t,e);o.layers=this.layers,this.add(o);const l=new pi(qn,Xn,t,e);l.layers=this.layers,this.add(l);const c=new pi(qn,Xn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Cc extends qe{constructor(t=[],e=ss,i,n,s,r,o,l,c,h){super(t,e,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uu extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Cc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Rn(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:ln});s.uniforms.tEquirect.value=e;const r=new se(n,s),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Ge),new hu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}class Le extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Sr extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class du{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new P;class Er{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const pl=new P,ml=new $t,gl=new $t,pu=new P,vl=new Bt,tr=new P,ha=new Ui,xl=new Bt,ua=new Uo;class mu extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$o,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tr),this.boundingBox.expandByPoint(tr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tr),this.boundingSphere.expandByPoint(tr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),t.ray.intersectsSphere(ha)!==!1&&(xl.copy(n).invert(),ua.copy(t.ray).applyMatrix4(xl),!(this.boundingBox!==null&&ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ua)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new $t,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$o?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;ml.fromBufferAttribute(n.attributes.skinIndex,t),gl.fromBufferAttribute(n.attributes.skinWeight,t),pl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=gl.getComponent(s);if(r!==0){const o=ml.getComponent(s);vl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(pu.copy(pl).applyMatrix4(vl),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Rc extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jn extends qe{constructor(t=null,e=1,i=1,n,s,r,o,l,c=ri,h=ri,f,u){super(null,r,o,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _l=new Bt,gu=new Bt;class zo{constructor(t=[],e=[]){this.uuid=Ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Bt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const o=t[s]?t[s].matrixWorld:gu;_l.multiplyMatrices(o,e[s]),_l.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new zo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Jn(e,t,t,si,vi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Rc),this.bones.push(r),this.boneInverses.push(new Bt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class ci extends ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yn=new Bt,yl=new Bt,er=[],Ml=new Ti,vu=new Bt,Ms=new se,ws=new Ui;class xo extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,vu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yn),Ml.copy(t.boundingBox).applyMatrix4(Yn),this.boundingBox.union(Ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yn),ws.copy(t.boundingSphere).applyMatrix4(Yn),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),t.ray.intersectsSphere(ws)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Yn),yl.multiplyMatrices(i,Yn),Ms.matrixWorld=yl,Ms.raycast(t,er);for(let r=0,o=er.length;r<o;r++){const l=er[r];l.instanceId=s,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(n*this.count),n,this.count,Is,vi));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fa=new P,xu=new P,_u=new Yt;class bn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=fa.subVectors(i,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_u.getNormalMatrix(t),n=this.coplanarPoint(fa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _n=new Ui,yu=new jt(.5,.5),ir=new P;class Ir{constructor(t=new bn,e=new bn,i=new bn,n=new bn,s=new bn,r=new bn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],x=s[12],M=s[13],y=s[14],T=s[15];if(n[0].setComponents(c-r,d-h,p-m,T-x).normalize(),n[1].setComponents(c+r,d+h,p+m,T+x).normalize(),n[2].setComponents(c+o,d+f,p+v,T+M).normalize(),n[3].setComponents(c-o,d-f,p-v,T-M).normalize(),i)n[4].setComponents(l,u,g,y).normalize(),n[5].setComponents(c-l,d-u,p-g,T-y).normalize();else if(n[4].setComponents(c-l,d-u,p-g,T-y).normalize(),e===Di)n[5].setComponents(c+l,d+u,p+g,T+y).normalize();else if(e===wr)n[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(t){_n.center.set(0,0,0);const e=yu.distanceTo(t.center);return _n.radius=.7071067811865476+e,_n.applyMatrix4(t.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ir.x=n.normal.x>0?t.max.x:t.min.x,ir.y=n.normal.y>0?t.max.y:t.min.y,ir.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mu extends Us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wl=new Bt,_o=new Uo,nr=new Ui,sr=new P;class Pc extends He{constructor(t=new ue,e=new Mu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(n),nr.radius+=s,t.ray.intersectsSphere(nr)===!1)return;wl.copy(n).invert(),_o.copy(t.ray).applyMatrix4(wl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let m=u,v=d;m<v;m++){const g=c.getX(m);sr.fromBufferAttribute(f,g),bl(sr,g,l,n,t,e,this)}}else{const u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let m=u,v=d;m<v;m++)sr.fromBufferAttribute(f,m),bl(sr,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bl(a,t,e,i,n,s,r){const o=_o.distanceSqToPoint(a);if(o<e){const l=new P;_o.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Tr extends qe{constructor(t,e,i=Qi,n,s,r,o=ri,l=ri,c,h=Ps,f=1){if(h!==Ps&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dc extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ji extends ue{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],f=[],u=[],d=[];let m=0;const v=[],g=i/2;let p=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function x(){const y=new P,T=new P;let b=0;const E=(e-t)/i;for(let R=0;R<=s;R++){const S=[],w=R/s,D=w*(e-t)+t;for(let z=0;z<=n;z++){const B=z/n,H=B*l+o,W=Math.sin(H),G=Math.cos(H);T.x=D*W,T.y=-w*i+g,T.z=D*G,f.push(T.x,T.y,T.z),y.set(W,E,G).normalize(),u.push(y.x,y.y,y.z),d.push(B,1-w),S.push(m++)}v.push(S)}for(let R=0;R<n;R++)for(let S=0;S<s;S++){const w=v[S][R],D=v[S+1][R],z=v[S+1][R+1],B=v[S][R+1];(t>0||S!==0)&&(h.push(w,D,B),b+=3),(e>0||S!==s-1)&&(h.push(D,z,B),b+=3)}c.addGroup(p,b,0),p+=b}function M(y){const T=m,b=new jt,E=new P;let R=0;const S=y===!0?t:e,w=y===!0?1:-1;for(let z=1;z<=n;z++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),m++;const D=m;for(let z=0;z<=n;z++){const H=z/n*l+o,W=Math.cos(H),G=Math.sin(H);E.x=S*G,E.y=g*w,E.z=S*W,f.push(E.x,E.y,E.z),u.push(0,w,0),b.x=W*.5+.5,b.y=G*.5*w+.5,d.push(b.x,b.y),m++}for(let z=0;z<n;z++){const B=T+z,H=D+z;y===!0?h.push(H,H+1,B):h.push(H+1,H,B),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends Ji{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new No(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends ue{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),c(i),h(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new P,y=new P,T=new P;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],y),d(e[b+2],T),l(M,y,T,x)}function l(x,M,y,T){const b=T+1,E=[];for(let R=0;R<=b;R++){E[R]=[];const S=x.clone().lerp(y,R/b),w=M.clone().lerp(y,R/b),D=b-R;for(let z=0;z<=D;z++)z===0&&R===b?E[R][z]=S:E[R][z]=S.clone().lerp(w,z/D)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const w=Math.floor(S/2);S%2===0?(u(E[R][w+1]),u(E[R+1][w]),u(E[R][w])):(u(E[R][w+1]),u(E[R+1][w+1]),u(E[R+1][w]))}}function c(x){const M=new P;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(x),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){const x=new P;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const y=g(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;r.push(y,1-T)}m(),f()}function f(){for(let x=0;x<r.length;x+=6){const M=r[x+0],y=r[x+2],T=r[x+4],b=Math.max(M,y,T),E=Math.min(M,y,T);b>.9&&E<.1&&(M<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function d(x,M){const y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){const x=new P,M=new P,y=new P,T=new P,b=new jt,E=new jt,R=new jt;for(let S=0,w=0;S<s.length;S+=9,w+=6){x.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(r[w+0],r[w+1]),E.set(r[w+2],r[w+3]),R.set(r[w+4],r[w+5]),T.copy(x).add(M).add(y).divideScalar(3);const D=g(T);v(b,w+0,x,D),v(E,w+2,M,D),v(R,w+4,y,D)}}function v(x,M,y,T){T<0&&x.x===1&&(r[M]=x.x-1),y.x===0&&y.z===0&&(r[M]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.vertices,t.indices,t.radius,t.details)}}class Ur extends Lr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ur(t.radius,t.detail)}}class Fo extends Lr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class hs extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*u-r;for(let M=0;M<c;M++){const y=M*f-s;m.push(y,-x,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const M=x+c*p,y=x+c*(p+1),T=x+1+c*(p+1),b=x+1+c*p;d.push(M,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class ko extends ue{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/n,d=new P,m=new jt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const p=s+g/i*r;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<n;v++){const g=v*(i+1);for(let p=0;p<i;p++){const x=p+g,M=x,y=x+i+1,T=x+i+2,b=x+1;o.push(M,y,b),o.push(y,T,b)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bo extends ue{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],f=new P,u=new P,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const b=T/e;f.x=-t*Math.cos(n+b*s)*Math.sin(r+M*o),f.y=t*Math.cos(r+M*o),f.z=t*Math.sin(n+b*s)*Math.sin(r+M*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(b+y,1-M),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const M=h[p][x+1],y=h[p][x],T=h[p+1][x],b=h[p+1][x+1];(p!==0||r>0)&&d.push(M,y,b),(p!==i-1||l<Math.PI)&&d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oo extends ue{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],c=[],h=new P,f=new P,u=new P;for(let d=0;d<=i;d++)for(let m=0;m<=n;m++){const v=m/n*s,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=n;m++){const v=(n+1)*d+m-1,g=(n+1)*(d-1)+m-1,p=(n+1)*(d-1)+m,x=(n+1)*d+m;r.push(v,g,x),r.push(g,p,x)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wu extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bu extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class zr extends Ac{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hn extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Su extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Eu extends du{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function Sl(a,t,e,i){const n=Tu(i);switch(e){case vc:return a*t;case Is:return a*t/n.components*n.byteLength;case Co:return a*t/n.components*n.byteLength;case Dr:return a*t*2/n.components*n.byteLength;case Ro:return a*t*2/n.components*n.byteLength;case xc:return a*t*3/n.components*n.byteLength;case si:return a*t*4/n.components*n.byteLength;case Po:return a*t*4/n.components*n.byteLength;case pr:case mr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ga:return Math.max(a,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(a,8)*Math.max(t,8)/2;case qa:case Xa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case ao:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case lo:case co:case ho:return Math.ceil(a/4)*Math.ceil(t/4)*16;case uo:case fo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tu(a){switch(a){case Si:case dc:return{byteLength:1,components:1};case Cs:case pc:case mi:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case Qi:case Eo:case vi:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);function Ic(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Au(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=a.HALF_FLOAT:d=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=a.SHORT;else if(c instanceof Uint32Array)d=a.UNSIGNED_INT;else if(c instanceof Int32Array)d=a.INT;else if(c instanceof Int8Array)d=a.BYTE;else if(c instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(a.bindBuffer(c,o),f.length===0)a.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ru=`#ifdef USE_ALPHAHASH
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
#endif`,Pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uu=`#ifdef USE_AOMAP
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
#endif`,zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hu=`#ifdef USE_IRIDESCENCE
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
#endif`,Vu=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,Ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qu=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Cf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dd=`float getShadowMask() {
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
}`,pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,gd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rd=`uniform sampler2D t2D;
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`#include <common>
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
}`,zd=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Fd=`#define DISTANCE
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`uniform float scale;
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Vd=`#include <common>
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Gd=`#define LAMBERT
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
}`,qd=`#define LAMBERT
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,$d=`#define NORMAL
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
}`,jd=`#define NORMAL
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
}`,Kd=`#define PHONG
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
}`,Zd=`#define PHONG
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
}`,Jd=`#define STANDARD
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
}`,Qd=`#define STANDARD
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
}`,tp=`#define TOON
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
}`,ep=`#define TOON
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
}`,ip=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 color;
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
}`,ap=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Cu,alphahash_pars_fragment:Ru,alphamap_fragment:Pu,alphamap_pars_fragment:Du,alphatest_fragment:Iu,alphatest_pars_fragment:Lu,aomap_fragment:Uu,aomap_pars_fragment:zu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:ku,beginnormal_vertex:Bu,bsdfs:Ou,iridescence_fragment:Hu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:$u,color_pars_vertex:ju,color_vertex:Ku,common:Zu,cube_uv_reflection_fragment:Ju,defaultnormal_vertex:Qu,displacementmap_pars_vertex:tf,displacementmap_vertex:ef,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Mf,envmap_vertex:uf,fog_vertex:ff,fog_pars_vertex:df,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:vf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:_f,lights_pars_begin:yf,lights_toon_fragment:wf,lights_toon_pars_fragment:bf,lights_phong_fragment:Sf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Tf,lights_physical_pars_fragment:Af,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:Pf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Uf,map_fragment:zf,map_pars_fragment:Nf,map_particle_fragment:Ff,map_particle_pars_fragment:kf,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:Of,morphinstance_vertex:Hf,morphcolor_vertex:Vf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Gf,morphtarget_vertex:qf,normal_fragment_begin:Xf,normal_fragment_maps:Yf,normal_pars_fragment:$f,normal_pars_vertex:jf,normal_vertex:Kf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:td,iridescence_pars_fragment:ed,opaque_fragment:id,packing:nd,premultiplied_alpha_fragment:sd,project_vertex:rd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:ld,roughnessmap_pars_fragment:cd,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:ud,shadowmap_vertex:fd,shadowmask_pars_fragment:dd,skinbase_vertex:pd,skinning_pars_vertex:md,skinning_vertex:gd,skinnormal_vertex:vd,specularmap_fragment:xd,specularmap_pars_fragment:_d,tonemapping_fragment:yd,tonemapping_pars_fragment:Md,transmission_fragment:wd,transmission_pars_fragment:bd,uv_pars_fragment:Sd,uv_pars_vertex:Ed,uv_vertex:Td,worldpos_vertex:Ad,background_vert:Cd,background_frag:Rd,backgroundCube_vert:Pd,backgroundCube_frag:Dd,cube_vert:Id,cube_frag:Ld,depth_vert:Ud,depth_frag:zd,distanceRGBA_vert:Nd,distanceRGBA_frag:Fd,equirect_vert:kd,equirect_frag:Bd,linedashed_vert:Od,linedashed_frag:Hd,meshbasic_vert:Vd,meshbasic_frag:Wd,meshlambert_vert:Gd,meshlambert_frag:qd,meshmatcap_vert:Xd,meshmatcap_frag:Yd,meshnormal_vert:$d,meshnormal_frag:jd,meshphong_vert:Kd,meshphong_frag:Zd,meshphysical_vert:Jd,meshphysical_frag:Qd,meshtoon_vert:tp,meshtoon_frag:ep,points_vert:ip,points_frag:np,shadow_vert:sp,shadow_frag:rp,sprite_vert:ap,sprite_frag:op},ht={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ri={basic:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ke([ht.points,ht.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ke([ht.common,ht.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ke([ht.sprite,ht.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ke([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ke([ht.lights,ht.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Ri.physical={uniforms:Ke([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const rr={r:0,b:0,g:0},yn=new ai,lp=new Bt;function cp(a,t,e,i,n,s,r){const o=new Nt(0);let l=s===!0?0:1,c,h,f=null,u=0,d=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const T=m(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),y=!0);const b=a.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(M,y){const T=m(y);T&&(T.isCubeTexture||T.mapping===Pr)?(h===void 0&&(h=new se(new Rn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ls(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),yn.copy(y.backgroundRotation),yn.x*=-1,yn.y*=-1,yn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lp.makeRotationFromEuler(yn)),h.material.toneMapped=fe.getTransfer(T.colorSpace)!==Me,(f!==T||u!==T.version||d!==a.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new se(new hs(2,2),new Qt({name:"BackgroundMaterial",uniforms:ls(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(T.colorSpace)!==Me,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(rr,Tc(a)),i.buffers.color.setClear(rr.r,rr.g,rr.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:g,dispose:x}}function hp(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function o(w,D,z,B,H){let W=!1;const G=f(B,z,D);s!==G&&(s=G,c(s.object)),W=d(w,B,z,H),W&&m(w,B,z,H),H!==null&&t.update(H,a.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(w,D,z,B),H!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return a.createVertexArray()}function c(w){return a.bindVertexArray(w)}function h(w){return a.deleteVertexArray(w)}function f(w,D,z){const B=z.wireframe===!0;let H=i[w.id];H===void 0&&(H={},i[w.id]=H);let W=H[D.id];W===void 0&&(W={},H[D.id]=W);let G=W[B];return G===void 0&&(G=u(l()),W[B]=G),G}function u(w){const D=[],z=[],B=[];for(let H=0;H<e;H++)D[H]=0,z[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,D,z,B){const H=s.attributes,W=D.attributes;let G=0;const J=z.getAttributes();for(const q in J)if(J[q].location>=0){const dt=H[q];let yt=W[q];if(yt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function m(w,D,z,B){const H={},W=D.attributes;let G=0;const J=z.getAttributes();for(const q in J)if(J[q].location>=0){let dt=W[q];dt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));const yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),H[q]=yt,G++}s.attributes=H,s.attributesNum=G,s.index=B}function v(){const w=s.newAttributes;for(let D=0,z=w.length;D<z;D++)w[D]=0}function g(w){p(w,0)}function p(w,D){const z=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;z[w]=1,B[w]===0&&(a.enableVertexAttribArray(w),B[w]=1),H[w]!==D&&(a.vertexAttribDivisor(w,D),H[w]=D)}function x(){const w=s.newAttributes,D=s.enabledAttributes;for(let z=0,B=D.length;z<B;z++)D[z]!==w[z]&&(a.disableVertexAttribArray(z),D[z]=0)}function M(w,D,z,B,H,W,G){G===!0?a.vertexAttribIPointer(w,D,z,H,W):a.vertexAttribPointer(w,D,z,B,H,W)}function y(w,D,z,B){v();const H=B.attributes,W=z.getAttributes(),G=D.defaultAttributeValues;for(const J in W){const q=W[J];if(q.location>=0){let ot=H[J];if(ot===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){const dt=ot.normalized,yt=ot.itemSize,Wt=t.get(ot);if(Wt===void 0)continue;const me=Wt.buffer,oe=Wt.type,he=Wt.bytesPerElement,K=oe===a.INT||oe===a.UNSIGNED_INT||ot.gpuType===Eo;if(ot.isInterleavedBufferAttribute){const Q=ot.data,ft=Q.stride,St=ot.offset;if(Q.isInstancedInterleavedBuffer){for(let Ct=0;Ct<q.locationSize;Ct++)p(q.location+Ct,Q.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ct=0;Ct<q.locationSize;Ct++)g(q.location+Ct);a.bindBuffer(a.ARRAY_BUFFER,me);for(let Ct=0;Ct<q.locationSize;Ct++)M(q.location+Ct,yt/q.locationSize,oe,dt,ft*he,(St+yt/q.locationSize*Ct)*he,K)}else{if(ot.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,ot.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q);a.bindBuffer(a.ARRAY_BUFFER,me);for(let Q=0;Q<q.locationSize;Q++)M(q.location+Q,yt/q.locationSize,oe,dt,yt*he,yt/q.locationSize*Q*he,K)}}else if(G!==void 0){const dt=G[J];if(dt!==void 0)switch(dt.length){case 2:a.vertexAttrib2fv(q.location,dt);break;case 3:a.vertexAttrib3fv(q.location,dt);break;case 4:a.vertexAttrib4fv(q.location,dt);break;default:a.vertexAttrib1fv(q.location,dt)}}}}x()}function T(){R();for(const w in i){const D=i[w];for(const z in D){const B=D[z];for(const H in B)h(B[H].object),delete B[H];delete D[z]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;const D=i[w.id];for(const z in D){const B=D[z];for(const H in B)h(B[H].object),delete B[H];delete D[z]}delete i[w.id]}function E(w){for(const D in i){const z=i[D];if(z[w.id]===void 0)continue;const B=z[w.id];for(const H in B)h(B[H].object),delete B[H];delete z[w.id]}}function R(){S(),r=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function up(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,f){f!==0&&(a.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fp(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){return!(E!==si&&i.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Si&&i.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!R)}function l(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),x=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,b=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:b}}function dp(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new bn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=a.get(f);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:i,M=x*4;let y=p.clippingState||null;l.value=y,y=h(m,u,M,d);for(let T=0;T!==M;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)r.copy(f[M]).applyMatrix4(x,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function pp(a){let t=new WeakMap;function e(r,o){return o===ka?r.mapping=ss:o===Ba&&(r.mapping=rs),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===ka||o===Ba)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new uu(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Qn=4,El=[.125,.215,.35,.446,.526,.582],Tn=20,da=new zr,Tl=new Nt;let pa=null,ma=0,ga=0,va=!1;const Sn=(1+Math.sqrt(5))/2,$n=1/Sn,Al=[new P(-Sn,$n,0),new P(Sn,$n,0),new P(-$n,0,Sn),new P($n,0,Sn),new P(0,Sn,-$n),new P(0,Sn,$n),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],mp=new P;class Cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=mp}=s;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:mi,format:si,colorSpace:os,depthBuffer:!1},n=Rl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gp(s)),this._blurMaterial=vp(s,t,e)}return n}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,i,n,s){const l=new pi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Tl),f.toneMapping=cn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(n),f.clearDepth(),f.setRenderTarget(null));const v=new bc({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new se(new Rn,v);let p=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,p=!0):(v.color.copy(Tl),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const T=this._cubeSize;ar(n,y*T,M>2?T:0,T,T),f.setRenderTarget(n),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ss||t.mapping===rs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,da)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Al[(n-s-1)%Al.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new se(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Tn-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Tn;g>Tn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tn}`);const p=[];let x=0;for(let E=0;E<Tn;++E){const R=E/v,S=Math.exp(-R*R/2);p.push(S),E===0?x+=S:E<g&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const y=this._sizeLods[n],T=3*y*(n>M-Qn?n-M+Qn:0),b=4*(this._cubeSize-y);ar(e,T,b,3*y,2*y),l.setRenderTarget(e),l.render(f,da)}}function gp(a){const t=[],e=[],i=[];let n=a;const s=a-Qn+1+El.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>a-Qn?l=El[r-a+Qn-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),M=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,R=b>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(S,v*m*b),M.set(u,g*m*b);const w=[b,b,b,b,b,b];y.set(w,p*m*b)}const T=new ue;T.setAttribute("position",new ne(x,v)),T.setAttribute("uv",new ne(M,g)),T.setAttribute("faceIndex",new ne(y,p)),t.push(T),n>Qn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rl(a,t,e){const i=new Oe(a,t,e);return i.texture.mapping=Pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ar(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function vp(a,t,e){const i=new Float32Array(Tn),n=new P(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Tn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Pl(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Dl(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Ho(){return`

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
	`}function xp(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ka||l===Ba,h=l===ss||l===rs;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Cl(a)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Cl(a)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function _p(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ls("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function yp(a,t,e,i){const n={},s=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete n[u.id];const d=s.get(u);d&&(t.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],a.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let M=0,y=x.length;M<y;M+=3){const T=x[M+0],b=x[M+1],E=x[M+2];u.push(T,b,b,E,E,T)}}else if(m!==void 0){const x=m.array;v=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){const T=M+0,b=M+1,E=M+2;u.push(T,b,b,E,E,T)}}else return;const g=new(_c(u)?Ec:Sc)(u,1);g.version=v;const p=s.get(f);p&&t.remove(p),s.set(f,g)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Mp(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*r),e.update(d,i,1)}function c(u,d,m){m!==0&&(a.drawElementsInstanced(i,d,s,u*r,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function wp(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function bp(a,t,e){const i=new WeakMap,n=new $t;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var d=w;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let T=o.attributes.position.count*y,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*f),R=new Lo(E,T,b,f);R.type=vi,R.needsUpdate=!0;const S=y*4;for(let D=0;D<f;D++){const z=p[D],B=x[D],H=M[D],W=T*b*4*D;for(let G=0;G<z.count;G++){const J=G*S;m===!0&&(n.fromBufferAttribute(z,G),E[W+J+0]=n.x,E[W+J+1]=n.y,E[W+J+2]=n.z,E[W+J+3]=0),v===!0&&(n.fromBufferAttribute(B,G),E[W+J+4]=n.x,E[W+J+5]=n.y,E[W+J+6]=n.z,E[W+J+7]=0),g===!0&&(n.fromBufferAttribute(H,G),E[W+J+8]=n.x,E[W+J+9]=n.y,E[W+J+10]=n.z,E[W+J+11]=H.itemSize===4?n.w:1)}}u={count:f,texture:R,size:new jt(T,b)},i.set(o,u),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function Sp(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return f}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Lc=new qe,Il=new Tr(1,1),Uc=new Lo,zc=new yc,Nc=new Cc,Ll=[],Ul=[],zl=new Float32Array(16),Nl=new Float32Array(9),Fl=new Float32Array(4);function us(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Ll[n];if(s===void 0&&(s=new Float32Array(n),Ll[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Ue(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function ze(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function Nr(a,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Ep(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Tp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;a.uniform2fv(this.addr,t),ze(e,t)}}function Ap(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;a.uniform3fv(this.addr,t),ze(e,t)}}function Cp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;a.uniform4fv(this.addr,t),ze(e,t)}}function Rp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;Fl.set(i),a.uniformMatrix2fv(this.addr,!1,Fl),ze(e,i)}}function Pp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;Nl.set(i),a.uniformMatrix3fv(this.addr,!1,Nl),ze(e,i)}}function Dp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ue(e,i))return;zl.set(i),a.uniformMatrix4fv(this.addr,!1,zl),ze(e,i)}}function Ip(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Lp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;a.uniform2iv(this.addr,t),ze(e,t)}}function Up(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;a.uniform3iv(this.addr,t),ze(e,t)}}function zp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;a.uniform4iv(this.addr,t),ze(e,t)}}function Np(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Fp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;a.uniform2uiv(this.addr,t),ze(e,t)}}function kp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;a.uniform3uiv(this.addr,t),ze(e,t)}}function Bp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;a.uniform4uiv(this.addr,t),ze(e,t)}}function Op(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Il.compareFunction=Do,s=Il):s=Lc,e.setTexture2D(t||s,n)}function Hp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||zc,n)}function Vp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Nc,n)}function Wp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Uc,n)}function Gp(a){switch(a){case 5126:return Ep;case 35664:return Tp;case 35665:return Ap;case 35666:return Cp;case 35674:return Rp;case 35675:return Pp;case 35676:return Dp;case 5124:case 35670:return Ip;case 35667:case 35671:return Lp;case 35668:case 35672:return Up;case 35669:case 35673:return zp;case 5125:return Np;case 36294:return Fp;case 36295:return kp;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(a,t){a.uniform1fv(this.addr,t)}function Xp(a,t){const e=us(t,this.size,2);a.uniform2fv(this.addr,e)}function Yp(a,t){const e=us(t,this.size,3);a.uniform3fv(this.addr,e)}function $p(a,t){const e=us(t,this.size,4);a.uniform4fv(this.addr,e)}function jp(a,t){const e=us(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Kp(a,t){const e=us(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Zp(a,t){const e=us(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Jp(a,t){a.uniform1iv(this.addr,t)}function Qp(a,t){a.uniform2iv(this.addr,t)}function t0(a,t){a.uniform3iv(this.addr,t)}function e0(a,t){a.uniform4iv(this.addr,t)}function i0(a,t){a.uniform1uiv(this.addr,t)}function n0(a,t){a.uniform2uiv(this.addr,t)}function s0(a,t){a.uniform3uiv(this.addr,t)}function r0(a,t){a.uniform4uiv(this.addr,t)}function a0(a,t,e){const i=this.cache,n=t.length,s=Nr(e,n);Ue(i,s)||(a.uniform1iv(this.addr,s),ze(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Lc,s[r])}function o0(a,t,e){const i=this.cache,n=t.length,s=Nr(e,n);Ue(i,s)||(a.uniform1iv(this.addr,s),ze(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||zc,s[r])}function l0(a,t,e){const i=this.cache,n=t.length,s=Nr(e,n);Ue(i,s)||(a.uniform1iv(this.addr,s),ze(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Nc,s[r])}function c0(a,t,e){const i=this.cache,n=t.length,s=Nr(e,n);Ue(i,s)||(a.uniform1iv(this.addr,s),ze(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Uc,s[r])}function h0(a){switch(a){case 5126:return qp;case 35664:return Xp;case 35665:return Yp;case 35666:return $p;case 35674:return jp;case 35675:return Kp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return i0;case 36294:return n0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}class u0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}}class f0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h0(e.type)}}class d0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function kl(a,t){a.seq.push(t),a.map[t.id]=t}function p0(a,t,e){const i=a.name,n=i.length;for(xa.lastIndex=0;;){const s=xa.exec(i),r=xa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){kl(e,c===void 0?new u0(o,a,t):new f0(o,a,t));break}else{let f=e.map[o];f===void 0&&(f=new d0(o),kl(e,f)),e=f}}}class xr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);p0(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Bl(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const m0=37297;let g0=0;function v0(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Ol=new Yt;function x0(a){fe._getMatrix(Ol,fe.workingColorSpace,a);const t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(a)){case Mr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Hl(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v0(a.getShaderSource(t),o)}else return s}function _0(a,t){const e=x0(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y0(a,t){let e;switch(t){case vh:e="Linear";break;case xh:e="Reinhard";break;case _h:e="Cineon";break;case yh:e="ACESFilmic";break;case wh:e="AgX";break;case bh:e="Neutral";break;case Mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new P;function M0(){fe.getLuminanceCoefficients(or);const a=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function b0(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S0(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Es(a){return a!==""}function Vl(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wl(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(a){return a.replace(E0,A0)}const T0=new Map;function A0(a,t){let e=Kt[t];if(e===void 0){const i=T0.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yo(e)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(a){return a.replace(C0,R0)}function R0(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ql(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P0(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function D0(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function L0(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case uc:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function U0(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z0(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=P0(e),c=D0(e),h=I0(e),f=L0(e),u=U0(e),d=w0(e),m=b0(s),v=n.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Es).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Es).join(`
`),p.length>0&&(p+=`
`)):(g=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),p=[ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==cn?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),r=yo(r),r=Vl(r,e),r=Wl(r,e),o=yo(o),o=Vl(o,e),o=Wl(o,e),r=Gl(r),o=Gl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+r,y=x+p+o,T=Bl(n,n.VERTEX_SHADER,M),b=Bl(n,n.FRAGMENT_SHADER,y);n.attachShader(v,T),n.attachShader(v,b),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function E(D){if(a.debug.checkShaderErrors){const z=n.getProgramInfoLog(v)||"",B=n.getShaderInfoLog(T)||"",H=n.getShaderInfoLog(b)||"",W=z.trim(),G=B.trim(),J=H.trim();let q=!0,ot=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,T,b);else{const dt=Hl(n,T,"vertex"),yt=Hl(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+dt+`
`+yt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||J==="")&&(ot=!1);ot&&(D.diagnostics={runnable:q,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:J,prefix:p}})}n.deleteShader(T),n.deleteShader(b),R=new xr(n,v),S=S0(n,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(v,m0)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let N0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new k0(t),e.set(t,i)),i}}class k0{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}}function B0(a,t,e,i,n,s,r){const o=new Mc,l=new F0,c=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures;let d=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,D,z,B){const H=z.fog,W=B.geometry,G=S.isMeshStandardMaterial?z.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),q=J&&J.mapping===Pr?J.image.height:null,ot=m[S.type];S.precision!==null&&(d=n.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=dt!==void 0?dt.length:0;let Wt=0;W.morphAttributes.position!==void 0&&(Wt=1),W.morphAttributes.normal!==void 0&&(Wt=2),W.morphAttributes.color!==void 0&&(Wt=3);let me,oe,he,K;if(ot){const te=Ri[ot];me=te.vertexShader,oe=te.fragmentShader}else me=S.vertexShader,oe=S.fragmentShader,l.update(S),he=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);const Q=a.getRenderTarget(),ft=a.state.buffers.depth.getReversed(),St=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Jt=!!S.map,Re=!!S.matcap,U=!!J,_e=!!S.aoMap,Vt=!!S.lightMap,Dt=!!S.bumpMap,Mt=!!S.normalMap,ge=!!S.displacementMap,V=!!S.emissiveMap,j=!!S.metalnessMap,be=!!S.roughnessMap,ie=S.anisotropy>0,I=S.clearcoat>0,A=S.dispersion>0,O=S.iridescence>0,$=S.sheen>0,et=S.transmission>0,X=ie&&!!S.anisotropyMap,Tt=I&&!!S.clearcoatMap,at=I&&!!S.clearcoatNormalMap,wt=I&&!!S.clearcoatRoughnessMap,Et=O&&!!S.iridescenceMap,it=O&&!!S.iridescenceThicknessMap,ut=$&&!!S.sheenColorMap,At=$&&!!S.sheenRoughnessMap,_t=!!S.specularMap,ct=!!S.specularColorMap,Gt=!!S.specularIntensityMap,N=et&&!!S.transmissionMap,st=et&&!!S.thicknessMap,lt=!!S.gradientMap,gt=!!S.alphaMap,nt=S.alphaTest>0,Z=!!S.alphaHash,vt=!!S.extensions;let Ht=cn;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ht=a.toneMapping);const ve={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:oe,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:St,instancingColor:St&&B.instanceColor!==null,instancingMorph:St&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?a.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:Re,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:q,aoMap:_e,lightMap:Vt,bumpMap:Dt,normalMap:Mt,displacementMap:u&&ge,emissiveMap:V,normalMapObjectSpace:Mt&&S.normalMapType===Rh,normalMapTangentSpace:Mt&&S.normalMapType===Ch,metalnessMap:j,roughnessMap:be,anisotropy:ie,anisotropyMap:X,clearcoat:I,clearcoatMap:Tt,clearcoatNormalMap:at,clearcoatRoughnessMap:wt,dispersion:A,iridescence:O,iridescenceMap:Et,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ut,sheenRoughnessMap:At,specularMap:_t,specularColorMap:ct,specularIntensityMap:Gt,transmission:et,transmissionMap:N,thicknessMap:st,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Cn&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:nt,alphaHash:Z,combine:S.combine,mapUv:Jt&&v(S.map.channel),aoMapUv:_e&&v(S.aoMap.channel),lightMapUv:Vt&&v(S.lightMap.channel),bumpMapUv:Dt&&v(S.bumpMap.channel),normalMapUv:Mt&&v(S.normalMap.channel),displacementMapUv:ge&&v(S.displacementMap.channel),emissiveMapUv:V&&v(S.emissiveMap.channel),metalnessMapUv:j&&v(S.metalnessMap.channel),roughnessMapUv:be&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:Tt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(S.sheenRoughnessMap.channel),specularMapUv:_t&&v(S.specularMap.channel),specularColorMapUv:ct&&v(S.specularColorMap.channel),specularIntensityMapUv:Gt&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:st&&v(S.thicknessMap.channel),alphaMapUv:gt&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||ie),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Jt||gt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===Me,decodeVideoTextureEmissive:V&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===Me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===de,flipSided:S.side===Je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(x(w,S),M(w,S),w.push(a.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function M(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const w=m[S.type];let D;if(w){const z=Ri[w];D=ou.clone(z.uniforms)}else D=S.uniforms;return D}function T(S,w){let D;for(let z=0,B=h.length;z<B;z++){const H=h[z];if(H.cacheKey===w){D=H,++D.usedTimes;break}}return D===void 0&&(D=new z0(a,w,S,s),h.push(D)),D}function b(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:R}}function O0(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function H0(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Xl(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Yl(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(f,u,d,m,v,g){let p=a[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},a[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,u,d,m,v,g){const p=r(f,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(f,u,d,m,v,g){const p=r(f,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||H0),i.length>1&&i.sort(u||Xl),n.length>1&&n.sort(u||Xl)}function h(){for(let f=t,u=a.length;f<u;f++){const d=a[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function V0(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new Yl,a.set(i,[r])):n>=s.length?(r=new Yl,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function W0(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return a[t.id]=e,e}}}function G0(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let q0=0;function X0(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Y0(a){const t=new W0,e=G0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const n=new P,s=new Bt,r=new Bt;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,M=0,y=0,T=0,b=0,E=0;c.sort(X0);for(let S=0,w=c.length;S<w;S++){const D=c[S],z=D.color,B=D.intensity,H=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*B,f+=z.g*B,u+=z.b*B;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],B);E++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,q=e.get(D);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=D.shadow.matrix,x++}i.directional[d]=G,d++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=H,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[v]=G;const J=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[v]=J.matrix,D.castShadow){const q=e.get(D);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,y++}v++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=G,g++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const J=D.shadow,q=e.get(D);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=G,m++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[p]=G,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=E,i.version=q0++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(M.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function $l(a){const t=new Y0(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function $0(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new $l(a),t.set(n,[o])):s>=r.length?(o=new $l(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`;function Z0(a,t,e){let i=new Ir;const n=new jt,s=new jt,r=new $t,o=new wu({depthPacking:Ah}),l=new bu,c={},h=e.maxTextureSize,f={[un]:Je,[Je]:un,[de]:de},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:j0,fragmentShader:K0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ue;m.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(b,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=a.getRenderTarget(),w=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),z=a.state;z.setBlending(ln),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==Wi&&this.type===Wi,H=p===Wi&&this.type!==Wi;for(let W=0,G=b.length;W<G;W++){const J=b[W],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);const ot=q.getFrameExtents();if(n.multiply(ot),s.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ot.x),n.x=s.x*ot.x,q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ot.y),n.y=s.y*ot.y,q.mapSize.y=s.y)),q.map===null||B===!0||H===!0){const yt=this.type!==Wi?{minFilter:ri,magFilter:ri}:{};q.map!==null&&q.map.dispose(),q.map=new Oe(n.x,n.y,yt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}a.setRenderTarget(q.map),a.clear();const dt=q.getViewportCount();for(let yt=0;yt<dt;yt++){const Wt=q.getViewport(yt);r.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),z.viewport(r),q.updateMatrices(J,yt),i=q.getFrustum(),y(E,R,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Wi&&x(q,R),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(S,w,D)};function x(b,E){const R=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Oe(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,a.setRenderTarget(b.mapPass),a.clear(),a.renderBufferDirect(E,null,R,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,a.setRenderTarget(b.map),a.clear(),a.renderBufferDirect(E,null,R,d,v,null)}function M(b,E,R,S){let w=null;const D=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=R.isPointLight===!0?l:o,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const z=w.uuid,B=E.uuid;let H=c[z];H===void 0&&(H={},c[z]=H);let W=H[B];W===void 0&&(W=w.clone(),H[B]=W,E.addEventListener("dispose",T)),w=W}if(w.visible=E.visible,w.wireframe=E.wireframe,S===Wi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=a.properties.get(w);z.light=R}return w}function y(b,E,R,S,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Wi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),H=b.material;if(Array.isArray(H)){const W=B.groups;for(let G=0,J=W.length;G<J;G++){const q=W[G],ot=H[q.materialIndex];if(ot&&ot.visible){const dt=M(b,ot,S,w);b.onBeforeShadow(a,b,E,R,B,dt,q),a.renderBufferDirect(R,null,B,dt,b,q),b.onAfterShadow(a,b,E,R,B,dt,q)}}}else if(H.visible){const W=M(b,H,S,w);b.onBeforeShadow(a,b,E,R,B,W,null),a.renderBufferDirect(R,null,B,W,b,null),b.onAfterShadow(a,b,E,R,B,W,null)}}const z=b.children;for(let B=0,H=z.length;B<H;B++)y(z[B],E,R,S,w)}function T(b){b.target.removeEventListener("dispose",T);for(const R in c){const S=c[R],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const J0={[Da]:Ia,[La]:Na,[Ua]:Fa,[ns]:za,[Ia]:Da,[Na]:La,[Fa]:Ua,[za]:ns};function Q0(a,t){function e(){let N=!1;const st=new $t;let lt=null;const gt=new $t(0,0,0,0);return{setMask:function(nt){lt!==nt&&!N&&(a.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){N=nt},setClear:function(nt,Z,vt,Ht,ve){ve===!0&&(nt*=Ht,Z*=Ht,vt*=Ht),st.set(nt,Z,vt,Ht),gt.equals(st)===!1&&(a.clearColor(nt,Z,vt,Ht),gt.copy(st))},reset:function(){N=!1,lt=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,st=!1,lt=null,gt=null,nt=null;return{setReversed:function(Z){if(st!==Z){const vt=t.get("EXT_clip_control");Z?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const Ht=nt;nt=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(Z){Z?Q(a.DEPTH_TEST):ft(a.DEPTH_TEST)},setMask:function(Z){lt!==Z&&!N&&(a.depthMask(Z),lt=Z)},setFunc:function(Z){if(st&&(Z=J0[Z]),gt!==Z){switch(Z){case Da:a.depthFunc(a.NEVER);break;case Ia:a.depthFunc(a.ALWAYS);break;case La:a.depthFunc(a.LESS);break;case ns:a.depthFunc(a.LEQUAL);break;case Ua:a.depthFunc(a.EQUAL);break;case za:a.depthFunc(a.GEQUAL);break;case Na:a.depthFunc(a.GREATER);break;case Fa:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}gt=Z}},setLocked:function(Z){N=Z},setClear:function(Z){nt!==Z&&(st&&(Z=1-Z),a.clearDepth(Z),nt=Z)},reset:function(){N=!1,lt=null,gt=null,nt=null,st=!1}}}function n(){let N=!1,st=null,lt=null,gt=null,nt=null,Z=null,vt=null,Ht=null,ve=null;return{setTest:function(te){N||(te?Q(a.STENCIL_TEST):ft(a.STENCIL_TEST))},setMask:function(te){st!==te&&!N&&(a.stencilMask(te),st=te)},setFunc:function(te,Qe,hi){(lt!==te||gt!==Qe||nt!==hi)&&(a.stencilFunc(te,Qe,hi),lt=te,gt=Qe,nt=hi)},setOp:function(te,Qe,hi){(Z!==te||vt!==Qe||Ht!==hi)&&(a.stencilOp(te,Qe,hi),Z=te,vt=Qe,Ht=hi)},setLocked:function(te){N=te},setClear:function(te){ve!==te&&(a.clearStencil(te),ve=te)},reset:function(){N=!1,st=null,lt=null,gt=null,nt=null,Z=null,vt=null,Ht=null,ve=null}}}const s=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,T=null,b=null,E=new Nt(0,0,0),R=0,S=!1,w=null,D=null,z=null,B=null,H=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const q=a.getParameter(a.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let ot=null,dt={};const yt=a.getParameter(a.SCISSOR_BOX),Wt=a.getParameter(a.VIEWPORT),me=new $t().fromArray(yt),oe=new $t().fromArray(Wt);function he(N,st,lt,gt){const nt=new Uint8Array(4),Z=a.createTexture();a.bindTexture(N,Z),a.texParameteri(N,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(N,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let vt=0;vt<lt;vt++)N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY?a.texImage3D(st,0,a.RGBA,1,1,gt,0,a.RGBA,a.UNSIGNED_BYTE,nt):a.texImage2D(st+vt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,nt);return Z}const K={};K[a.TEXTURE_2D]=he(a.TEXTURE_2D,a.TEXTURE_2D,1),K[a.TEXTURE_CUBE_MAP]=he(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[a.TEXTURE_2D_ARRAY]=he(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),K[a.TEXTURE_3D]=he(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(a.DEPTH_TEST),r.setFunc(ns),Dt(!1),Mt(qo),Q(a.CULL_FACE),_e(ln);function Q(N){h[N]!==!0&&(a.enable(N),h[N]=!0)}function ft(N){h[N]!==!1&&(a.disable(N),h[N]=!1)}function St(N,st){return f[N]!==st?(a.bindFramebuffer(N,st),f[N]=st,N===a.DRAW_FRAMEBUFFER&&(f[a.FRAMEBUFFER]=st),N===a.FRAMEBUFFER&&(f[a.DRAW_FRAMEBUFFER]=st),!0):!1}function Ct(N,st){let lt=d,gt=!1;if(N){lt=u.get(st),lt===void 0&&(lt=[],u.set(st,lt));const nt=N.textures;if(lt.length!==nt.length||lt[0]!==a.COLOR_ATTACHMENT0){for(let Z=0,vt=nt.length;Z<vt;Z++)lt[Z]=a.COLOR_ATTACHMENT0+Z;lt.length=nt.length,gt=!0}}else lt[0]!==a.BACK&&(lt[0]=a.BACK,gt=!0);gt&&a.drawBuffers(lt)}function Jt(N){return m!==N?(a.useProgram(N),m=N,!0):!1}const Re={[En]:a.FUNC_ADD,[Jc]:a.FUNC_SUBTRACT,[Qc]:a.FUNC_REVERSE_SUBTRACT};Re[th]=a.MIN,Re[eh]=a.MAX;const U={[ih]:a.ZERO,[nh]:a.ONE,[sh]:a.SRC_COLOR,[Ra]:a.SRC_ALPHA,[hh]:a.SRC_ALPHA_SATURATE,[lh]:a.DST_COLOR,[ah]:a.DST_ALPHA,[rh]:a.ONE_MINUS_SRC_COLOR,[Pa]:a.ONE_MINUS_SRC_ALPHA,[ch]:a.ONE_MINUS_DST_COLOR,[oh]:a.ONE_MINUS_DST_ALPHA,[uh]:a.CONSTANT_COLOR,[fh]:a.ONE_MINUS_CONSTANT_COLOR,[dh]:a.CONSTANT_ALPHA,[ph]:a.ONE_MINUS_CONSTANT_ALPHA};function _e(N,st,lt,gt,nt,Z,vt,Ht,ve,te){if(N===ln){v===!0&&(ft(a.BLEND),v=!1);return}if(v===!1&&(Q(a.BLEND),v=!0),N!==Zc){if(N!==g||te!==S){if((p!==En||y!==En)&&(a.blendEquation(a.FUNC_ADD),p=En,y=En),te)switch(N){case Cn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Li:a.blendFunc(a.ONE,a.ONE);break;case Xo:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Yo:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Li:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Xo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,T=null,b=null,E.set(0,0,0),R=0,g=N,S=te}return}nt=nt||st,Z=Z||lt,vt=vt||gt,(st!==p||nt!==y)&&(a.blendEquationSeparate(Re[st],Re[nt]),p=st,y=nt),(lt!==x||gt!==M||Z!==T||vt!==b)&&(a.blendFuncSeparate(U[lt],U[gt],U[Z],U[vt]),x=lt,M=gt,T=Z,b=vt),(Ht.equals(E)===!1||ve!==R)&&(a.blendColor(Ht.r,Ht.g,Ht.b,ve),E.copy(Ht),R=ve),g=N,S=!1}function Vt(N,st){N.side===de?ft(a.CULL_FACE):Q(a.CULL_FACE);let lt=N.side===Je;st&&(lt=!lt),Dt(lt),N.blending===Cn&&N.transparent===!1?_e(ln):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),V(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(a.SAMPLE_ALPHA_TO_COVERAGE):ft(a.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(N){w!==N&&(N?a.frontFace(a.CW):a.frontFace(a.CCW),w=N)}function Mt(N){N!==$c?(Q(a.CULL_FACE),N!==D&&(N===qo?a.cullFace(a.BACK):N===jc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ft(a.CULL_FACE),D=N}function ge(N){N!==z&&(G&&a.lineWidth(N),z=N)}function V(N,st,lt){N?(Q(a.POLYGON_OFFSET_FILL),(B!==st||H!==lt)&&(a.polygonOffset(st,lt),B=st,H=lt)):ft(a.POLYGON_OFFSET_FILL)}function j(N){N?Q(a.SCISSOR_TEST):ft(a.SCISSOR_TEST)}function be(N){N===void 0&&(N=a.TEXTURE0+W-1),ot!==N&&(a.activeTexture(N),ot=N)}function ie(N,st,lt){lt===void 0&&(ot===null?lt=a.TEXTURE0+W-1:lt=ot);let gt=dt[lt];gt===void 0&&(gt={type:void 0,texture:void 0},dt[lt]=gt),(gt.type!==N||gt.texture!==st)&&(ot!==lt&&(a.activeTexture(lt),ot=lt),a.bindTexture(N,st||K[N]),gt.type=N,gt.texture=st)}function I(){const N=dt[ot];N!==void 0&&N.type!==void 0&&(a.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function A(){try{a.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{a.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{a.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{a.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{a.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{a.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{a.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{a.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{a.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{a.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(N){me.equals(N)===!1&&(a.scissor(N.x,N.y,N.z,N.w),me.copy(N))}function At(N){oe.equals(N)===!1&&(a.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function _t(N,st){let lt=c.get(st);lt===void 0&&(lt=new WeakMap,c.set(st,lt));let gt=lt.get(N);gt===void 0&&(gt=a.getUniformBlockIndex(st,N.name),lt.set(N,gt))}function ct(N,st){const gt=c.get(st).get(N);l.get(st)!==gt&&(a.uniformBlockBinding(st,gt,N.__bindingPointIndex),l.set(st,gt))}function Gt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},ot=null,dt={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,M=null,y=null,T=null,b=null,E=new Nt(0,0,0),R=0,S=!1,w=null,D=null,z=null,B=null,H=null,me.set(0,0,a.canvas.width,a.canvas.height),oe.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Q,disable:ft,bindFramebuffer:St,drawBuffers:Ct,useProgram:Jt,setBlending:_e,setMaterial:Vt,setFlipSided:Dt,setCullFace:Mt,setLineWidth:ge,setPolygonOffset:V,setScissorTest:j,activeTexture:be,bindTexture:ie,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:O,texImage2D:Et,texImage3D:it,updateUBOMapping:_t,uniformBlockBinding:ct,texStorage2D:at,texStorage3D:wt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:Tt,scissor:ut,viewport:At,reset:Gt}}function tm(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):br("canvas")}function v(I,A,O){let $=1;const et=ie(I);if((et.width>O||et.height>O)&&($=O/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const X=Math.floor($*et.width),Tt=Math.floor($*et.height);f===void 0&&(f=m(X,Tt));const at=A?m(X,Tt):f;return at.width=X,at.height=Tt,at.getContext("2d").drawImage(I,0,0,X,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+Tt+")."),at}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){a.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?a.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(I,A,O,$,et=!1){if(I!==null){if(a[I]!==void 0)return a[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=A;if(A===a.RED&&(O===a.FLOAT&&(X=a.R32F),O===a.HALF_FLOAT&&(X=a.R16F),O===a.UNSIGNED_BYTE&&(X=a.R8)),A===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(X=a.R8UI),O===a.UNSIGNED_SHORT&&(X=a.R16UI),O===a.UNSIGNED_INT&&(X=a.R32UI),O===a.BYTE&&(X=a.R8I),O===a.SHORT&&(X=a.R16I),O===a.INT&&(X=a.R32I)),A===a.RG&&(O===a.FLOAT&&(X=a.RG32F),O===a.HALF_FLOAT&&(X=a.RG16F),O===a.UNSIGNED_BYTE&&(X=a.RG8)),A===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(X=a.RG8UI),O===a.UNSIGNED_SHORT&&(X=a.RG16UI),O===a.UNSIGNED_INT&&(X=a.RG32UI),O===a.BYTE&&(X=a.RG8I),O===a.SHORT&&(X=a.RG16I),O===a.INT&&(X=a.RG32I)),A===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(X=a.RGB8UI),O===a.UNSIGNED_SHORT&&(X=a.RGB16UI),O===a.UNSIGNED_INT&&(X=a.RGB32UI),O===a.BYTE&&(X=a.RGB8I),O===a.SHORT&&(X=a.RGB16I),O===a.INT&&(X=a.RGB32I)),A===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(X=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(X=a.RGBA16UI),O===a.UNSIGNED_INT&&(X=a.RGBA32UI),O===a.BYTE&&(X=a.RGBA8I),O===a.SHORT&&(X=a.RGBA16I),O===a.INT&&(X=a.RGBA32I)),A===a.RGB&&(O===a.UNSIGNED_INT_5_9_9_9_REV&&(X=a.RGB9_E5),O===a.UNSIGNED_INT_10F_11F_11F_REV&&(X=a.R11F_G11F_B10F)),A===a.RGBA){const Tt=et?Mr:fe.getTransfer($);O===a.FLOAT&&(X=a.RGBA32F),O===a.HALF_FLOAT&&(X=a.RGBA16F),O===a.UNSIGNED_BYTE&&(X=Tt===Me?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(X=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(X=a.RGB5_A1)}return(X===a.R16F||X===a.R32F||X===a.RG16F||X===a.RG32F||X===a.RGBA16F||X===a.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(I,A){let O;return I?A===null||A===Qi||A===Rs?O=a.DEPTH24_STENCIL8:A===vi?O=a.DEPTH32F_STENCIL8:A===Cs&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qi||A===Rs?O=a.DEPTH_COMPONENT24:A===vi?O=a.DEPTH_COMPONENT32F:A===Cs&&(O=a.DEPTH_COMPONENT16),O}function T(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==ri&&I.minFilter!==Ge?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){const A=I.target;A.removeEventListener("dispose",b),R(A),A.isVideoTexture&&h.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),w(A)}function R(I){const A=i.get(I);if(A.__webglInit===void 0)return;const O=I.source,$=u.get(O);if($){const et=$[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(I),Object.keys($).length===0&&u.delete(O)}i.remove(I)}function S(I){const A=i.get(I);a.deleteTexture(A.__webglTexture);const O=I.source,$=u.get(O);delete $[A.__cacheKey],r.memory.textures--}function w(I){const A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let et=0;et<A.__webglFramebuffer[$].length;et++)a.deleteFramebuffer(A.__webglFramebuffer[$][et]);else a.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&a.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)a.deleteFramebuffer(A.__webglFramebuffer[$]);else a.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&a.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&a.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&a.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const O=I.textures;for(let $=0,et=O.length;$<et;$++){const X=i.get(O[$]);X.__webglTexture&&(a.deleteTexture(X.__webglTexture),r.memory.textures--),i.remove(O[$])}i.remove(I)}let D=0;function z(){D=0}function B(){const I=D;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),D+=1,I}function H(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function W(I,A){const O=i.get(I);if(I.isVideoTexture&&j(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){const $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,I,A);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+A)}function G(I,A){const O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){K(O,I,A);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+A)}function J(I,A){const O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){K(O,I,A);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+A)}function q(I,A){const O=i.get(I);if(I.version>0&&O.__version!==I.version){Q(O,I,A);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+A)}const ot={[as]:a.REPEAT,[An]:a.CLAMP_TO_EDGE,[Oa]:a.MIRRORED_REPEAT},dt={[ri]:a.NEAREST,[Eh]:a.NEAREST_MIPMAP_NEAREST,[Fs]:a.NEAREST_MIPMAP_LINEAR,[Ge]:a.LINEAR,[Or]:a.LINEAR_MIPMAP_NEAREST,[gi]:a.LINEAR_MIPMAP_LINEAR},yt={[Ph]:a.NEVER,[Nh]:a.ALWAYS,[Dh]:a.LESS,[Do]:a.LEQUAL,[Ih]:a.EQUAL,[zh]:a.GEQUAL,[Lh]:a.GREATER,[Uh]:a.NOTEQUAL};function Wt(I,A){if(A.type===vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ge||A.magFilter===Or||A.magFilter===Fs||A.magFilter===gi||A.minFilter===Ge||A.minFilter===Or||A.minFilter===Fs||A.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(I,a.TEXTURE_WRAP_S,ot[A.wrapS]),a.texParameteri(I,a.TEXTURE_WRAP_T,ot[A.wrapT]),(I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY)&&a.texParameteri(I,a.TEXTURE_WRAP_R,ot[A.wrapR]),a.texParameteri(I,a.TEXTURE_MAG_FILTER,dt[A.magFilter]),a.texParameteri(I,a.TEXTURE_MIN_FILTER,dt[A.minFilter]),A.compareFunction&&(a.texParameteri(I,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(I,a.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ri||A.minFilter!==Fs&&A.minFilter!==gi||A.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function me(I,A){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));const $=A.source;let et=u.get($);et===void 0&&(et={},u.set($,et));const X=H(A);if(X!==I.__cacheKey){et[X]===void 0&&(et[X]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),et[X].usedTimes++;const Tt=et[I.__cacheKey];Tt!==void 0&&(et[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(A)),I.__cacheKey=X,I.__webglTexture=et[X].texture}return O}function oe(I,A,O){return Math.floor(Math.floor(I/O)/A)}function he(I,A,O,$){const X=I.updateRanges;if(X.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,A.width,A.height,O,$,A.data);else{X.sort((it,ut)=>it.start-ut.start);let Tt=0;for(let it=1;it<X.length;it++){const ut=X[Tt],At=X[it],_t=ut.start+ut.count,ct=oe(At.start,A.width,4),Gt=oe(ut.start,A.width,4);At.start<=_t+1&&ct===Gt&&oe(At.start+At.count-1,A.width,4)===ct?ut.count=Math.max(ut.count,At.start+At.count-ut.start):(++Tt,X[Tt]=At)}X.length=Tt+1;const at=a.getParameter(a.UNPACK_ROW_LENGTH),wt=a.getParameter(a.UNPACK_SKIP_PIXELS),Et=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,A.width);for(let it=0,ut=X.length;it<ut;it++){const At=X[it],_t=Math.floor(At.start/4),ct=Math.ceil(At.count/4),Gt=_t%A.width,N=Math.floor(_t/A.width),st=ct,lt=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Gt),a.pixelStorei(a.UNPACK_SKIP_ROWS,N),e.texSubImage2D(a.TEXTURE_2D,0,Gt,N,st,lt,O,$,A.data)}I.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,at),a.pixelStorei(a.UNPACK_SKIP_PIXELS,wt),a.pixelStorei(a.UNPACK_SKIP_ROWS,Et)}}function K(I,A,O){let $=a.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=a.TEXTURE_3D);const et=me(I,A),X=A.source;e.bindTexture($,I.__webglTexture,a.TEXTURE0+O);const Tt=i.get(X);if(X.version!==Tt.__version||et===!0){e.activeTexture(a.TEXTURE0+O);const at=fe.getPrimaries(fe.workingColorSpace),wt=A.colorSpace===$i?null:fe.getPrimaries(A.colorSpace),Et=A.colorSpace===$i||at===wt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,A.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let it=v(A.image,!1,n.maxTextureSize);it=be(A,it);const ut=s.convert(A.format,A.colorSpace),At=s.convert(A.type);let _t=M(A.internalFormat,ut,At,A.colorSpace,A.isVideoTexture);Wt($,A);let ct;const Gt=A.mipmaps,N=A.isVideoTexture!==!0,st=Tt.__version===void 0||et===!0,lt=X.dataReady,gt=T(A,it);if(A.isDepthTexture)_t=y(A.format===Ds,A.type),st&&(N?e.texStorage2D(a.TEXTURE_2D,1,_t,it.width,it.height):e.texImage2D(a.TEXTURE_2D,0,_t,it.width,it.height,0,ut,At,null));else if(A.isDataTexture)if(Gt.length>0){N&&st&&e.texStorage2D(a.TEXTURE_2D,gt,_t,Gt[0].width,Gt[0].height);for(let nt=0,Z=Gt.length;nt<Z;nt++)ct=Gt[nt],N?lt&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,ct.width,ct.height,ut,At,ct.data):e.texImage2D(a.TEXTURE_2D,nt,_t,ct.width,ct.height,0,ut,At,ct.data);A.generateMipmaps=!1}else N?(st&&e.texStorage2D(a.TEXTURE_2D,gt,_t,it.width,it.height),lt&&he(A,it,ut,At)):e.texImage2D(a.TEXTURE_2D,0,_t,it.width,it.height,0,ut,At,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){N&&st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,gt,_t,Gt[0].width,Gt[0].height,it.depth);for(let nt=0,Z=Gt.length;nt<Z;nt++)if(ct=Gt[nt],A.format!==si)if(ut!==null)if(N){if(lt)if(A.layerUpdates.size>0){const vt=Sl(ct.width,ct.height,A.format,A.type);for(const Ht of A.layerUpdates){const ve=ct.data.subarray(Ht*vt/ct.data.BYTES_PER_ELEMENT,(Ht+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,Ht,ct.width,ct.height,1,ut,ve)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,nt,_t,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?lt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,0,ct.width,ct.height,it.depth,ut,At,ct.data):e.texImage3D(a.TEXTURE_2D_ARRAY,nt,_t,ct.width,ct.height,it.depth,0,ut,At,ct.data)}else{N&&st&&e.texStorage2D(a.TEXTURE_2D,gt,_t,Gt[0].width,Gt[0].height);for(let nt=0,Z=Gt.length;nt<Z;nt++)ct=Gt[nt],A.format!==si?ut!==null?N?lt&&e.compressedTexSubImage2D(a.TEXTURE_2D,nt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(a.TEXTURE_2D,nt,_t,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?lt&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,ct.width,ct.height,ut,At,ct.data):e.texImage2D(a.TEXTURE_2D,nt,_t,ct.width,ct.height,0,ut,At,ct.data)}else if(A.isDataArrayTexture)if(N){if(st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,gt,_t,it.width,it.height,it.depth),lt)if(A.layerUpdates.size>0){const nt=Sl(it.width,it.height,A.format,A.type);for(const Z of A.layerUpdates){const vt=it.data.subarray(Z*nt/it.data.BYTES_PER_ELEMENT,(Z+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,ut,At,vt)}A.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,At,it.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,_t,it.width,it.height,it.depth,0,ut,At,it.data);else if(A.isData3DTexture)N?(st&&e.texStorage3D(a.TEXTURE_3D,gt,_t,it.width,it.height,it.depth),lt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,At,it.data)):e.texImage3D(a.TEXTURE_3D,0,_t,it.width,it.height,it.depth,0,ut,At,it.data);else if(A.isFramebufferTexture){if(st)if(N)e.texStorage2D(a.TEXTURE_2D,gt,_t,it.width,it.height);else{let nt=it.width,Z=it.height;for(let vt=0;vt<gt;vt++)e.texImage2D(a.TEXTURE_2D,vt,_t,nt,Z,0,ut,At,null),nt>>=1,Z>>=1}}else if(Gt.length>0){if(N&&st){const nt=ie(Gt[0]);e.texStorage2D(a.TEXTURE_2D,gt,_t,nt.width,nt.height)}for(let nt=0,Z=Gt.length;nt<Z;nt++)ct=Gt[nt],N?lt&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,ut,At,ct):e.texImage2D(a.TEXTURE_2D,nt,_t,ut,At,ct);A.generateMipmaps=!1}else if(N){if(st){const nt=ie(it);e.texStorage2D(a.TEXTURE_2D,gt,_t,nt.width,nt.height)}lt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,ut,At,it)}else e.texImage2D(a.TEXTURE_2D,0,_t,ut,At,it);g(A)&&p($),Tt.__version=X.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,O){if(A.image.length!==6)return;const $=me(I,A),et=A.source;e.bindTexture(a.TEXTURE_CUBE_MAP,I.__webglTexture,a.TEXTURE0+O);const X=i.get(et);if(et.version!==X.__version||$===!0){e.activeTexture(a.TEXTURE0+O);const Tt=fe.getPrimaries(fe.workingColorSpace),at=A.colorSpace===$i?null:fe.getPrimaries(A.colorSpace),wt=A.colorSpace===$i||Tt===at?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,A.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Et=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!Et&&!it?ut[Z]=v(A.image[Z],!0,n.maxCubemapSize):ut[Z]=it?A.image[Z].image:A.image[Z],ut[Z]=be(A,ut[Z]);const At=ut[0],_t=s.convert(A.format,A.colorSpace),ct=s.convert(A.type),Gt=M(A.internalFormat,_t,ct,A.colorSpace),N=A.isVideoTexture!==!0,st=X.__version===void 0||$===!0,lt=et.dataReady;let gt=T(A,At);Wt(a.TEXTURE_CUBE_MAP,A);let nt;if(Et){N&&st&&e.texStorage2D(a.TEXTURE_CUBE_MAP,gt,Gt,At.width,At.height);for(let Z=0;Z<6;Z++){nt=ut[Z].mipmaps;for(let vt=0;vt<nt.length;vt++){const Ht=nt[vt];A.format!==si?_t!==null?N?lt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,Ht.width,Ht.height,_t,Ht.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Gt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,Ht.width,Ht.height,_t,ct,Ht.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Gt,Ht.width,Ht.height,0,_t,ct,Ht.data)}}}else{if(nt=A.mipmaps,N&&st){nt.length>0&&gt++;const Z=ie(ut[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,gt,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){N?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,_t,ct,ut[Z].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,ut[Z].width,ut[Z].height,0,_t,ct,ut[Z].data);for(let vt=0;vt<nt.length;vt++){const ve=nt[vt].image[Z].image;N?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,ve.width,ve.height,_t,ct,ve.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Gt,ve.width,ve.height,0,_t,ct,ve.data)}}else{N?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_t,ct,ut[Z]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,_t,ct,ut[Z]);for(let vt=0;vt<nt.length;vt++){const Ht=nt[vt];N?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,_t,ct,Ht.image[Z]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Gt,_t,ct,Ht.image[Z])}}}g(A)&&p(a.TEXTURE_CUBE_MAP),X.__version=et.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ft(I,A,O,$,et,X){const Tt=s.convert(O.format,O.colorSpace),at=s.convert(O.type),wt=M(O.internalFormat,Tt,at,O.colorSpace),Et=i.get(A),it=i.get(O);if(it.__renderTarget=A,!Et.__hasExternalTextures){const ut=Math.max(1,A.width>>X),At=Math.max(1,A.height>>X);et===a.TEXTURE_3D||et===a.TEXTURE_2D_ARRAY?e.texImage3D(et,X,wt,ut,At,A.depth,0,Tt,at,null):e.texImage2D(et,X,wt,ut,At,0,Tt,at,null)}e.bindFramebuffer(a.FRAMEBUFFER,I),V(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,et,it.__webglTexture,0,ge(A)):(et===a.TEXTURE_2D||et>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,et,it.__webglTexture,X),e.bindFramebuffer(a.FRAMEBUFFER,null)}function St(I,A,O){if(a.bindRenderbuffer(a.RENDERBUFFER,I),A.depthBuffer){const $=A.depthTexture,et=$&&$.isDepthTexture?$.type:null,X=y(A.stencilBuffer,et),Tt=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,at=ge(A);V(A)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,at,X,A.width,A.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,at,X,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,X,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Tt,a.RENDERBUFFER,I)}else{const $=A.textures;for(let et=0;et<$.length;et++){const X=$[et],Tt=s.convert(X.format,X.colorSpace),at=s.convert(X.type),wt=M(X.internalFormat,Tt,at,X.colorSpace),Et=ge(A);O&&V(A)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Et,wt,A.width,A.height):V(A)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Et,wt,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,wt,A.width,A.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ct(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);const et=$.__webglTexture,X=ge(A);if(A.depthTexture.format===Ps)V(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,et,0,X):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,et,0);else if(A.depthTexture.format===Ds)V(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,et,0,X):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Jt(I){const A=i.get(I),O=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const $=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){const et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=$}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const $=I.texture.mipmaps;$&&$.length>0?Ct(A.__webglFramebuffer[0],I):Ct(A.__webglFramebuffer,I)}else if(O){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=a.createRenderbuffer(),St(A.__webglDepthbuffer[$],I,!1);else{const et=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,X),a.framebufferRenderbuffer(a.FRAMEBUFFER,et,a.RENDERBUFFER,X)}}else{const $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=a.createRenderbuffer(),St(A.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,X),a.framebufferRenderbuffer(a.FRAMEBUFFER,et,a.RENDERBUFFER,X)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Re(I,A,O){const $=i.get(I);A!==void 0&&ft($.__webglFramebuffer,I,I.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&Jt(I)}function U(I){const A=I.texture,O=i.get(I),$=i.get(A);I.addEventListener("dispose",E);const et=I.textures,X=I.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=A.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let wt=0;wt<A.mipmaps.length;wt++)O.__webglFramebuffer[at][wt]=a.createFramebuffer()}else O.__webglFramebuffer[at]=a.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)O.__webglFramebuffer[at]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Tt)for(let at=0,wt=et.length;at<wt;at++){const Et=i.get(et[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=a.createTexture(),r.memory.textures++)}if(I.samples>0&&V(I)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){const wt=et[at];O.__webglColorRenderbuffer[at]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const Et=s.convert(wt.format,wt.colorSpace),it=s.convert(wt.type),ut=M(wt.internalFormat,Et,it,wt.colorSpace,I.isXRRenderTarget===!0),At=ge(I);a.renderbufferStorageMultisample(a.RENDERBUFFER,At,ut,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+at,a.RENDERBUFFER,O.__webglColorRenderbuffer[at])}a.bindRenderbuffer(a.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),St(O.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(X){e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),Wt(a.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)ft(O.__webglFramebuffer[at][wt],I,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+at,wt);else ft(O.__webglFramebuffer[at],I,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(A)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let at=0,wt=et.length;at<wt;at++){const Et=et[at],it=i.get(Et);let ut=a.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Wt(ut,Et),ft(O.__webglFramebuffer,I,Et,a.COLOR_ATTACHMENT0+at,ut,0),g(Et)&&p(ut)}e.unbindTexture()}else{let at=a.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),Wt(at,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)ft(O.__webglFramebuffer[wt],I,A,a.COLOR_ATTACHMENT0,at,wt);else ft(O.__webglFramebuffer,I,A,a.COLOR_ATTACHMENT0,at,0);g(A)&&p(at),e.unbindTexture()}I.depthBuffer&&Jt(I)}function _e(I){const A=I.textures;for(let O=0,$=A.length;O<$;O++){const et=A[O];if(g(et)){const X=x(I),Tt=i.get(et).__webglTexture;e.bindTexture(X,Tt),p(X),e.unbindTexture()}}}const Vt=[],Dt=[];function Mt(I){if(I.samples>0){if(V(I)===!1){const A=I.textures,O=I.width,$=I.height;let et=a.COLOR_BUFFER_BIT;const X=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Tt=i.get(I),at=A.length>1;if(at)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Et,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Et,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=a.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=a.STENCIL_BUFFER_BIT)),at){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);const it=i.get(A[Et]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,it,0)}a.blitFramebuffer(0,0,O,$,0,0,O,$,et,a.NEAREST),l===!0&&(Vt.length=0,Dt.length=0,Vt.push(a.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Vt.push(X),Dt.push(X),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Dt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Et,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);const it=i.get(A[Et]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Et,a.TEXTURE_2D,it,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[A])}}}function ge(I){return Math.min(n.maxSamples,I.samples)}function V(I){const A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function j(I){const A=r.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function be(I,A){const O=I.colorSpace,$=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==os&&O!==$i&&(fe.getTransfer(O)===Me?($!==si||et!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),A}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=Re,this.setupRenderTarget=U,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=V}function em(a,t){function e(i,n=$i){let s;const r=fe.getTransfer(n);if(i===Si)return a.UNSIGNED_BYTE;if(i===To)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return a.UNSIGNED_SHORT_5_5_5_1;if(i===mc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===gc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return a.BYTE;if(i===pc)return a.SHORT;if(i===Cs)return a.UNSIGNED_SHORT;if(i===Eo)return a.INT;if(i===Qi)return a.UNSIGNED_INT;if(i===vi)return a.FLOAT;if(i===mi)return a.HALF_FLOAT;if(i===vc)return a.ALPHA;if(i===xc)return a.RGB;if(i===si)return a.RGBA;if(i===Ps)return a.DEPTH_COMPONENT;if(i===Ds)return a.DEPTH_STENCIL;if(i===Is)return a.RED;if(i===Co)return a.RED_INTEGER;if(i===Dr)return a.RG;if(i===Ro)return a.RG_INTEGER;if(i===Po)return a.RGBA_INTEGER;if(i===pr||i===mr||i===gr||i===vr)if(r===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Va||i===Wa||i===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Xa||i===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qa||i===Xa)return r===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ya)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===ja||i===Ka||i===Za||i===Ja||i===Qa||i===to||i===eo||i===io||i===no||i===so||i===ro||i===ao||i===oo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$a)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eo)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===no)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===so)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ro)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ao)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oo)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===co||i===ho)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===lo)return r===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uo||i===fo||i===po||i===mo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const im=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nm=`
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

}`;class sm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Dc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Qt({vertexShader:im,fragmentShader:nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rm extends cs{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new sm,p={},x=e.getContextAttributes();let M=null,y=null;const T=[],b=[],E=new jt;let R=null;const S=new pi;S.viewport=new $t;const w=new pi;w.viewport=new $t;const D=[S,w],z=new Su;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=T[K];return Q===void 0&&(Q=new ca,T[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=T[K];return Q===void 0&&(Q=new ca,T[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=T[K];return Q===void 0&&(Q=new ca,T[K]=Q),Q.getHandSpace()};function W(K){const Q=b.indexOf(K.inputSource);if(Q===-1)return;const ft=T[Q];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||r),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){const Q=b[K];Q!==null&&(b[K]=null,T[K].disconnect(Q))}B=null,H=null,g.reset();for(const K in p)delete p[K];t.setRenderTarget(M),d=null,u=null,f=null,n=null,y=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",G),n.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,St=null,Ct=null;x.depth&&(Ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?Ds:Ps,St=x.stencil?Rs:Qi);const Jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Jt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Oe(u.textureWidth,u.textureHeight,{format:si,type:Si,depthTexture:new Tr(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Oe(d.framebufferWidth,d.framebufferHeight,{format:si,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),he.setContext(n),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let Q=0;Q<K.removed.length;Q++){const ft=K.removed[Q],St=b.indexOf(ft);St>=0&&(b[St]=null,T[St].disconnect(ft))}for(let Q=0;Q<K.added.length;Q++){const ft=K.added[Q];let St=b.indexOf(ft);if(St===-1){for(let Jt=0;Jt<T.length;Jt++)if(Jt>=b.length){b.push(ft),St=Jt;break}else if(b[Jt]===null){b[Jt]=ft,St=Jt;break}if(St===-1)break}const Ct=T[St];Ct&&Ct.connect(ft)}}const q=new P,ot=new P;function dt(K,Q,ft){q.setFromMatrixPosition(Q.matrixWorld),ot.setFromMatrixPosition(ft.matrixWorld);const St=q.distanceTo(ot),Ct=Q.projectionMatrix.elements,Jt=ft.projectionMatrix.elements,Re=Ct[14]/(Ct[10]-1),U=Ct[14]/(Ct[10]+1),_e=(Ct[9]+1)/Ct[5],Vt=(Ct[9]-1)/Ct[5],Dt=(Ct[8]-1)/Ct[0],Mt=(Jt[8]+1)/Jt[0],ge=Re*Dt,V=Re*Mt,j=St/(-Dt+Mt),be=j*-Dt;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(j),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ct[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ie=Re+j,I=U+j,A=ge-be,O=V+(St-be),$=_e*U/I*ie,et=Vt*U/I*ie;K.projectionMatrix.makePerspective(A,O,$,et,ie,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function yt(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let Q=K.near,ft=K.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),z.near=w.near=S.near=Q,z.far=w.far=S.far=ft,(B!==z.near||H!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,H=z.far),z.layers.mask=K.layers.mask|6,S.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;const St=K.parent,Ct=z.cameras;yt(z,St);for(let Jt=0;Jt<Ct.length;Jt++)yt(Ct[Jt],St);Ct.length===2?dt(z,S,w):z.projectionMatrix.copy(S.projectionMatrix),Wt(K,z,St)};function Wt(K,Q,ft){ft===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(K){return p[K]};let me=null;function oe(K,Q){if(h=Q.getViewerPose(c||r),m=Q,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let St=!1;ft.length!==z.cameras.length&&(z.cameras.length=0,St=!0);for(let U=0;U<ft.length;U++){const _e=ft[U];let Vt=null;if(d!==null)Vt=d.getViewport(_e);else{const Mt=f.getViewSubImage(u,_e);Vt=Mt.viewport,U===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let Dt=D[U];Dt===void 0&&(Dt=new pi,Dt.layers.enable(U),Dt.viewport=new $t,D[U]=Dt),Dt.matrix.fromArray(_e.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(_e.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),U===0&&(z.matrix.copy(Dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),St===!0&&z.cameras.push(Dt)}const Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const U=f.getDepthInformation(ft[0]);U&&U.isValid&&U.texture&&g.init(U,n.renderState)}if(Ct&&Ct.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<ft.length;U++){const _e=ft[U].camera;if(_e){let Vt=p[_e];Vt||(Vt=new Dc,p[_e]=Vt);const Dt=f.getCameraImage(_e);Vt.sourceTexture=Dt}}}}for(let ft=0;ft<T.length;ft++){const St=b[ft],Ct=T[ft];St!==null&&Ct!==void 0&&Ct.update(St,Q,c||r)}me&&me(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const he=new Ic;he.setAnimationLoop(oe),this.setAnimationLoop=function(K){me=K},this.dispose=function(){}}}const Mn=new ai,am=new Bt;function om(a,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Tc(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,Mn.copy(y),Mn.x*=-1,Mn.y*=-1,Mn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mn.y*=-1,Mn.z*=-1),g.envMapRotation.value.setFromMatrix4(am.makeRotationFromEuler(Mn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function lm(a,t,e,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const y=M.program;i.uniformBlockBinding(x,y)}function c(x,M){let y=n[x.id];y===void 0&&(m(x),y=h(x),n[x.id]=y,x.addEventListener("dispose",g));const T=M.program;i.updateUBOMapping(x,T);const b=t.render.frame;s[x.id]!==b&&(u(x),s[x.id]=b)}function h(x){const M=f();x.__bindingPointIndex=M;const y=a.createBuffer(),T=x.__size,b=x.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,T,b),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,y),y}function f(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=n[x.id],y=x.uniforms,T=x.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let b=0,E=y.length;b<E;b++){const R=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,w=R.length;S<w;S++){const D=R[S];if(d(D,b,S,T)===!0){const z=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let H=0;for(let W=0;W<B.length;W++){const G=B[W],J=v(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,a.bufferSubData(a.UNIFORM_BUFFER,z+H,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,z,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function d(x,M,y,T){const b=x.value,E=M+"_"+y;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const R=T[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(x){const M=x.uniforms;let y=0;const T=16;for(let E=0,R=M.length;E<R;E++){const S=Array.isArray(M[E])?M[E]:[M[E]];for(let w=0,D=S.length;w<D;w++){const z=S[w],B=Array.isArray(z.value)?z.value:[z.value];for(let H=0,W=B.length;H<W;H++){const G=B[H],J=v(G),q=y%T,ot=q%J.boundary,dt=q+ot;y+=ot,dt!==0&&T-dt<J.storage&&(y+=T-dt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=J.storage}}}const b=y%T;return b>0&&(y+=T-b),x.__size=y,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const x in n)a.deleteBuffer(n[x]);r=[],n={},s={}}return{bind:l,update:c,dispose:p}}class cm{constructor(t={}){const{canvas:e=kh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let T=!1;this._outputColorSpace=ni;let b=0,E=0,R=null,S=-1,w=null;const D=new $t,z=new $t;let B=null;const H=new Nt(0);let W=0,G=e.width,J=e.height,q=1,ot=null,dt=null;const yt=new $t(0,0,G,J),Wt=new $t(0,0,G,J);let me=!1;const oe=new Ir;let he=!1,K=!1;const Q=new Bt,ft=new P,St=new $t,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Re(){return R===null?q:1}let U=i;function _e(_,C){return e.getContext(_,C)}try{const _={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),U===null){const C="webgl2";if(U=_e(C,_),U===null)throw _e(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Vt,Dt,Mt,ge,V,j,be,ie,I,A,O,$,et,X,Tt,at,wt,Et,it,ut,At,_t,ct,Gt;function N(){Vt=new _p(U),Vt.init(),_t=new em(U,Vt),Dt=new fp(U,Vt,t,_t),Mt=new Q0(U,Vt),Dt.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),ge=new wp(U),V=new O0,j=new tm(U,Vt,Mt,V,Dt,_t,ge),be=new pp(y),ie=new xp(y),I=new Au(U),ct=new hp(U,I),A=new yp(U,I,ge,ct),O=new Sp(U,A,I,ge),it=new bp(U,Dt,j),at=new dp(V),$=new B0(y,be,ie,Vt,Dt,ct,at),et=new om(y,V),X=new V0,Tt=new $0(Vt),Et=new cp(y,be,ie,Mt,O,d,l),wt=new Z0(y,O,Dt),Gt=new lm(U,ge,Dt,Mt),ut=new up(U,Vt,ge),At=new Mp(U,Vt,ge),ge.programs=$.programs,y.capabilities=Dt,y.extensions=Vt,y.properties=V,y.renderLists=X,y.shadowMap=wt,y.state=Mt,y.info=ge}N();const st=new rm(y,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const _=Vt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Vt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(_){_!==void 0&&(q=_,this.setSize(G,J,!1))},this.getSize=function(_){return _.set(G,J)},this.setSize=function(_,C,L=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,J=C,e.width=Math.floor(_*q),e.height=Math.floor(C*q),L===!0&&(e.style.width=_+"px",e.style.height=C+"px"),this.setViewport(0,0,_,C)},this.getDrawingBufferSize=function(_){return _.set(G*q,J*q).floor()},this.setDrawingBufferSize=function(_,C,L){G=_,J=C,q=L,e.width=Math.floor(_*L),e.height=Math.floor(C*L),this.setViewport(0,0,_,C)},this.getCurrentViewport=function(_){return _.copy(D)},this.getViewport=function(_){return _.copy(yt)},this.setViewport=function(_,C,L,k){_.isVector4?yt.set(_.x,_.y,_.z,_.w):yt.set(_,C,L,k),Mt.viewport(D.copy(yt).multiplyScalar(q).round())},this.getScissor=function(_){return _.copy(Wt)},this.setScissor=function(_,C,L,k){_.isVector4?Wt.set(_.x,_.y,_.z,_.w):Wt.set(_,C,L,k),Mt.scissor(z.copy(Wt).multiplyScalar(q).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(_){Mt.setScissorTest(me=_)},this.setOpaqueSort=function(_){ot=_},this.setTransparentSort=function(_){dt=_},this.getClearColor=function(_){return _.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(_=!0,C=!0,L=!0){let k=0;if(_){let F=!1;if(R!==null){const Y=R.texture.format;F=Y===Po||Y===Ro||Y===Co}if(F){const Y=R.texture.type,rt=Y===Si||Y===Qi||Y===Cs||Y===Rs||Y===To||Y===Ao,pt=Et.getClearColor(),mt=Et.getClearAlpha(),Ut=pt.r,kt=pt.g,Pt=pt.b;rt?(m[0]=Ut,m[1]=kt,m[2]=Pt,m[3]=mt,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ut,v[1]=kt,v[2]=Pt,v[3]=mt,U.clearBufferiv(U.COLOR,0,v))}else k|=U.COLOR_BUFFER_BIT}C&&(k|=U.DEPTH_BUFFER_BIT),L&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Et.dispose(),X.dispose(),Tt.dispose(),V.dispose(),be.dispose(),ie.dispose(),O.dispose(),ct.dispose(),Gt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",hi),st.removeEventListener("sessionend",fs),ui.stop()};function lt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const _=ge.autoReset,C=wt.enabled,L=wt.autoUpdate,k=wt.needsUpdate,F=wt.type;N(),ge.autoReset=_,wt.enabled=C,wt.autoUpdate=L,wt.needsUpdate=k,wt.type=F}function nt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Z(_){const C=_.target;C.removeEventListener("dispose",Z),vt(C)}function vt(_){Ht(_),V.remove(_)}function Ht(_){const C=V.get(_).programs;C!==void 0&&(C.forEach(function(L){$.releaseProgram(L)}),_.isShaderMaterial&&$.releaseShaderCache(_))}this.renderBufferDirect=function(_,C,L,k,F,Y){C===null&&(C=Ct);const rt=F.isMesh&&F.matrixWorld.determinant()<0,pt=pn(_,C,L,k,F);Mt.setMaterial(k,rt);let mt=L.index,Ut=1;if(k.wireframe===!0){if(mt=A.getWireframeAttribute(L),mt===void 0)return;Ut=2}const kt=L.drawRange,Pt=L.attributes.position;let ee=kt.start*Ut,Ot=(kt.start+kt.count)*Ut;Y!==null&&(ee=Math.max(ee,Y.start*Ut),Ot=Math.min(Ot,(Y.start+Y.count)*Ut)),mt!==null?(ee=Math.max(ee,0),Ot=Math.min(Ot,mt.count)):Pt!=null&&(ee=Math.max(ee,0),Ot=Math.min(Ot,Pt.count));const le=Ot-ee;if(le<0||le===1/0)return;ct.setup(F,k,pt,L,mt);let ce,bt=ut;if(mt!==null&&(ce=I.get(mt),bt=At,bt.setIndex(ce)),F.isMesh)k.wireframe===!0?(Mt.setLineWidth(k.wireframeLinewidth*Re()),bt.setMode(U.LINES)):bt.setMode(U.TRIANGLES);else if(F.isLine){let Lt=k.linewidth;Lt===void 0&&(Lt=1),Mt.setLineWidth(Lt*Re()),F.isLineSegments?bt.setMode(U.LINES):F.isLineLoop?bt.setMode(U.LINE_LOOP):bt.setMode(U.LINE_STRIP)}else F.isPoints?bt.setMode(U.POINTS):F.isSprite&&bt.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))bt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Lt=F._multiDrawStarts,Ae=F._multiDrawCounts,re=F._multiDrawCount,ke=mt?I.get(mt).bytesPerElement:1,tn=V.get(k).currentProgram.getUniforms();for(let ye=0;ye<re;ye++)tn.setValue(U,"_gl_DrawID",ye),bt.render(Lt[ye]/ke,Ae[ye])}else if(F.isInstancedMesh)bt.renderInstances(ee,le,F.count);else if(L.isInstancedBufferGeometry){const Lt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,Ae=Math.min(L.instanceCount,Lt);bt.renderInstances(ee,le,Ae)}else bt.render(ee,le)};function ve(_,C,L){_.transparent===!0&&_.side===de&&_.forceSinglePass===!1?(_.side=Je,_.needsUpdate=!0,Ai(_,C,L),_.side=un,_.needsUpdate=!0,Ai(_,C,L),_.side=de):Ai(_,C,L)}this.compile=function(_,C,L=null){L===null&&(L=_),p=Tt.get(L),p.init(C),M.push(p),L.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),_!==L&&_.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const k=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const Y=F.material;if(Y)if(Array.isArray(Y))for(let rt=0;rt<Y.length;rt++){const pt=Y[rt];ve(pt,L,F),k.add(pt)}else ve(Y,L,F),k.add(Y)}),p=M.pop(),k},this.compileAsync=function(_,C,L=null){const k=this.compile(_,C,L);return new Promise(F=>{function Y(){if(k.forEach(function(rt){V.get(rt).currentProgram.isReady()&&k.delete(rt)}),k.size===0){F(_);return}setTimeout(Y,10)}Vt.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let te=null;function Qe(_){te&&te(_)}function hi(){ui.stop()}function fs(){ui.start()}const ui=new Ic;ui.setAnimationLoop(Qe),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(_){te=_,st.setAnimationLoop(_),_===null?ui.stop():ui.start()},st.addEventListener("sessionstart",hi),st.addEventListener("sessionend",fs),this.render=function(_,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(C),C=st.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,C,R),p=Tt.get(_,M.length),p.init(C),M.push(p),Q.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),oe.setFromProjectionMatrix(Q,Di,C.reversedDepth),K=this.localClippingEnabled,he=at.init(this.clippingPlanes,K),g=X.get(_,x.length),g.init(),x.push(g),st.enabled===!0&&st.isPresenting===!0){const Y=y.xr.getDepthSensingMesh();Y!==null&&Pn(Y,C,-1/0,y.sortObjects)}Pn(_,C,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ot,dt),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&Et.addToRenderList(g,_),this.info.render.frame++,he===!0&&at.beginShadows();const L=p.state.shadowsArray;wt.render(L,_,C),he===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=g.opaque,F=g.transmissive;if(p.setupLights(),C.isArrayCamera){const Y=C.cameras;if(F.length>0)for(let rt=0,pt=Y.length;rt<pt;rt++){const mt=Y[rt];Dn(k,F,_,mt)}Jt&&Et.render(_);for(let rt=0,pt=Y.length;rt<pt;rt++){const mt=Y[rt];ds(g,_,mt,mt.viewport)}}else F.length>0&&Dn(k,F,_,C),Jt&&Et.render(_),ds(g,_,C);R!==null&&E===0&&(j.updateMultisampleRenderTarget(R),j.updateRenderTargetMipmap(R)),_.isScene===!0&&_.onAfterRender(y,_,C),ct.resetDefaultState(),S=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],he===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Pn(_,C,L,k){if(_.visible===!1)return;if(_.layers.test(C.layers)){if(_.isGroup)L=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(C);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||oe.intersectsSprite(_)){k&&St.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Q);const rt=O.update(_),pt=_.material;pt.visible&&g.push(_,rt,pt,L,St.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||oe.intersectsObject(_))){const rt=O.update(_),pt=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),St.copy(_.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),St.copy(rt.boundingSphere.center)),St.applyMatrix4(_.matrixWorld).applyMatrix4(Q)),Array.isArray(pt)){const mt=rt.groups;for(let Ut=0,kt=mt.length;Ut<kt;Ut++){const Pt=mt[Ut],ee=pt[Pt.materialIndex];ee&&ee.visible&&g.push(_,rt,ee,L,St.z,Pt)}}else pt.visible&&g.push(_,rt,pt,L,St.z,null)}}const Y=_.children;for(let rt=0,pt=Y.length;rt<pt;rt++)Pn(Y[rt],C,L,k)}function ds(_,C,L,k){const F=_.opaque,Y=_.transmissive,rt=_.transparent;p.setupLightsView(L),he===!0&&at.setGlobalState(y.clippingPlanes,L),k&&Mt.viewport(D.copy(k)),F.length>0&&dn(F,C,L),Y.length>0&&dn(Y,C,L),rt.length>0&&dn(rt,C,L),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Dn(_,C,L,k){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Oe(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?mi:Si,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const Y=p.state.transmissionRenderTarget[k.id],rt=k.viewport||D;Y.setSize(rt.z*y.transmissionResolutionScale,rt.w*y.transmissionResolutionScale);const pt=y.getRenderTarget(),mt=y.getActiveCubeFace(),Ut=y.getActiveMipmapLevel();y.setRenderTarget(Y),y.getClearColor(H),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&Et.render(L);const kt=y.toneMapping;y.toneMapping=cn;const Pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),he===!0&&at.setGlobalState(y.clippingPlanes,k),dn(_,L,k),j.updateMultisampleRenderTarget(Y),j.updateRenderTargetMipmap(Y),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ot=0,le=C.length;Ot<le;Ot++){const ce=C[Ot],bt=ce.object,Lt=ce.geometry,Ae=ce.material,re=ce.group;if(Ae.side===de&&bt.layers.test(k.layers)){const ke=Ae.side;Ae.side=Je,Ae.needsUpdate=!0,ps(bt,L,k,Lt,Ae,re),Ae.side=ke,Ae.needsUpdate=!0,ee=!0}}ee===!0&&(j.updateMultisampleRenderTarget(Y),j.updateRenderTargetMipmap(Y))}y.setRenderTarget(pt,mt,Ut),y.setClearColor(H,W),Pt!==void 0&&(k.viewport=Pt),y.toneMapping=kt}function dn(_,C,L){const k=C.isScene===!0?C.overrideMaterial:null;for(let F=0,Y=_.length;F<Y;F++){const rt=_[F],pt=rt.object,mt=rt.geometry,Ut=rt.group;let kt=rt.material;kt.allowOverride===!0&&k!==null&&(kt=k),pt.layers.test(L.layers)&&ps(pt,C,L,mt,kt,Ut)}}function ps(_,C,L,k,F,Y){_.onBeforeRender(y,C,L,k,F,Y),_.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(y,C,L,k,_,Y),F.transparent===!0&&F.side===de&&F.forceSinglePass===!1?(F.side=Je,F.needsUpdate=!0,y.renderBufferDirect(L,C,k,F,_,Y),F.side=un,F.needsUpdate=!0,y.renderBufferDirect(L,C,k,F,_,Y),F.side=de):y.renderBufferDirect(L,C,k,F,_,Y),_.onAfterRender(y,C,L,k,F,Y)}function Ai(_,C,L){C.isScene!==!0&&(C=Ct);const k=V.get(_),F=p.state.lights,Y=p.state.shadowsArray,rt=F.state.version,pt=$.getParameters(_,F.state,Y,C,L),mt=$.getProgramCacheKey(pt);let Ut=k.programs;k.environment=_.isMeshStandardMaterial?C.environment:null,k.fog=C.fog,k.envMap=(_.isMeshStandardMaterial?ie:be).get(_.envMap||k.environment),k.envMapRotation=k.environment!==null&&_.envMap===null?C.environmentRotation:_.envMapRotation,Ut===void 0&&(_.addEventListener("dispose",Z),Ut=new Map,k.programs=Ut);let kt=Ut.get(mt);if(kt!==void 0){if(k.currentProgram===kt&&k.lightsStateVersion===rt)return In(_,pt),kt}else pt.uniforms=$.getUniforms(_),_.onBeforeCompile(pt,y),kt=$.acquireProgram(pt,mt),Ut.set(mt,kt),k.uniforms=pt.uniforms;const Pt=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pt.clippingPlanes=at.uniform),In(_,pt),k.needsLights=Ns(_),k.lightsStateVersion=rt,k.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=kt,k.uniformsList=null,kt}function ms(_){if(_.uniformsList===null){const C=_.currentProgram.getUniforms();_.uniformsList=xr.seqWithValue(C.seq,_.uniforms)}return _.uniformsList}function In(_,C){const L=V.get(_);L.outputColorSpace=C.outputColorSpace,L.batching=C.batching,L.batchingColor=C.batchingColor,L.instancing=C.instancing,L.instancingColor=C.instancingColor,L.instancingMorph=C.instancingMorph,L.skinning=C.skinning,L.morphTargets=C.morphTargets,L.morphNormals=C.morphNormals,L.morphColors=C.morphColors,L.morphTargetsCount=C.morphTargetsCount,L.numClippingPlanes=C.numClippingPlanes,L.numIntersection=C.numClipIntersection,L.vertexAlphas=C.vertexAlphas,L.vertexTangents=C.vertexTangents,L.toneMapping=C.toneMapping}function pn(_,C,L,k,F){C.isScene!==!0&&(C=Ct),j.resetTextureUnits();const Y=C.fog,rt=k.isMeshStandardMaterial?C.environment:null,pt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:os,mt=(k.isMeshStandardMaterial?ie:be).get(k.envMap||rt),Ut=k.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,kt=!!L.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!L.morphAttributes.position,ee=!!L.morphAttributes.normal,Ot=!!L.morphAttributes.color;let le=cn;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=y.toneMapping);const ce=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,bt=ce!==void 0?ce.length:0,Lt=V.get(k),Ae=p.state.lights;if(he===!0&&(K===!0||_!==w)){const Xe=_===w&&k.id===S;at.setState(k,_,Xe)}let re=!1;k.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ae.state.version||Lt.outputColorSpace!==pt||F.isBatchedMesh&&Lt.batching===!1||!F.isBatchedMesh&&Lt.batching===!0||F.isBatchedMesh&&Lt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Lt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Lt.instancing===!1||!F.isInstancedMesh&&Lt.instancing===!0||F.isSkinnedMesh&&Lt.skinning===!1||!F.isSkinnedMesh&&Lt.skinning===!0||F.isInstancedMesh&&Lt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Lt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Lt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Lt.instancingMorph===!1&&F.morphTexture!==null||Lt.envMap!==mt||k.fog===!0&&Lt.fog!==Y||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==kt||Lt.morphTargets!==Pt||Lt.morphNormals!==ee||Lt.morphColors!==Ot||Lt.toneMapping!==le||Lt.morphTargetsCount!==bt)&&(re=!0):(re=!0,Lt.__version=k.version);let ke=Lt.currentProgram;re===!0&&(ke=Ai(k,C,F));let tn=!1,ye=!1,zi=!1;const Ee=ke.getUniforms(),Ce=Lt.uniforms;if(Mt.useProgram(ke.program)&&(tn=!0,ye=!0,zi=!0),k.id!==S&&(S=k.id,ye=!0),tn||w!==_){Mt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ee.setValue(U,"projectionMatrix",_.projectionMatrix),Ee.setValue(U,"viewMatrix",_.matrixWorldInverse);const ti=Ee.map.cameraPosition;ti!==void 0&&ti.setValue(U,ft.setFromMatrixPosition(_.matrixWorld)),Dt.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),w!==_&&(w=_,ye=!0,zi=!0)}if(F.isSkinnedMesh){Ee.setOptional(U,F,"bindMatrix"),Ee.setOptional(U,F,"bindMatrixInverse");const Xe=F.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ee.setValue(U,"boneTexture",Xe.boneTexture,j))}F.isBatchedMesh&&(Ee.setOptional(U,F,"batchingTexture"),Ee.setValue(U,"batchingTexture",F._matricesTexture,j),Ee.setOptional(U,F,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",F._indirectTexture,j),Ee.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",F._colorsTexture,j));const fi=L.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&it.update(F,L,ke),(ye||Lt.receiveShadow!==F.receiveShadow)&&(Lt.receiveShadow=F.receiveShadow,Ee.setValue(U,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ce.envMap.value=mt,Ce.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&C.environment!==null&&(Ce.envMapIntensity.value=C.environmentIntensity),ye&&(Ee.setValue(U,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&zs(Ce,zi),Y&&k.fog===!0&&et.refreshFogUniforms(Ce,Y),et.refreshMaterialUniforms(Ce,k,q,J,p.state.transmissionRenderTarget[_.id]),xr.upload(U,ms(Lt),Ce,j)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(xr.upload(U,ms(Lt),Ce,j),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ee.setValue(U,"center",F.center),Ee.setValue(U,"modelViewMatrix",F.modelViewMatrix),Ee.setValue(U,"normalMatrix",F.normalMatrix),Ee.setValue(U,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Xe=k.uniformsGroups;for(let ti=0,Br=Xe.length;ti<Br;ti++){const mn=Xe[ti];Gt.update(mn,ke),Gt.bind(mn,ke)}}return ke}function zs(_,C){_.ambientLightColor.needsUpdate=C,_.lightProbe.needsUpdate=C,_.directionalLights.needsUpdate=C,_.directionalLightShadows.needsUpdate=C,_.pointLights.needsUpdate=C,_.pointLightShadows.needsUpdate=C,_.spotLights.needsUpdate=C,_.spotLightShadows.needsUpdate=C,_.rectAreaLights.needsUpdate=C,_.hemisphereLights.needsUpdate=C}function Ns(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(_,C,L){const k=V.get(_);k.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),V.get(_.texture).__webglTexture=C,V.get(_.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:L,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,C){const L=V.get(_);L.__webglFramebuffer=C,L.__useDefaultFramebuffer=C===void 0};const gs=U.createFramebuffer();this.setRenderTarget=function(_,C=0,L=0){R=_,b=C,E=L;let k=!0,F=null,Y=!1,rt=!1;if(_){const mt=V.get(_);if(mt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(mt.__webglFramebuffer===void 0)j.setupRenderTarget(_);else if(mt.__hasExternalTextures)j.rebindTextures(_,V.get(_.texture).__webglTexture,V.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Pt=_.depthTexture;if(mt.__boundDepthTexture!==Pt){if(Pt!==null&&V.has(Pt)&&(_.width!==Pt.image.width||_.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(_)}}const Ut=_.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(rt=!0);const kt=V.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(kt[C])?F=kt[C][L]:F=kt[C],Y=!0):_.samples>0&&j.useMultisampledRTT(_)===!1?F=V.get(_).__webglMultisampledFramebuffer:Array.isArray(kt)?F=kt[L]:F=kt,D.copy(_.viewport),z.copy(_.scissor),B=_.scissorTest}else D.copy(yt).multiplyScalar(q).floor(),z.copy(Wt).multiplyScalar(q).floor(),B=me;if(L!==0&&(F=gs),Mt.bindFramebuffer(U.FRAMEBUFFER,F)&&k&&Mt.drawBuffers(_,F),Mt.viewport(D),Mt.scissor(z),Mt.setScissorTest(B),Y){const mt=V.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+C,mt.__webglTexture,L)}else if(rt){const mt=C;for(let Ut=0;Ut<_.textures.length;Ut++){const kt=V.get(_.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,kt.__webglTexture,L,mt)}}else if(_!==null&&L!==0){const mt=V.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,L)}S=-1},this.readRenderTargetPixels=function(_,C,L,k,F,Y,rt,pt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=V.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&rt!==void 0&&(mt=mt[rt]),mt){Mt.bindFramebuffer(U.FRAMEBUFFER,mt);try{const Ut=_.textures[pt],kt=Ut.format,Pt=Ut.type;if(!Dt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=_.width-k&&L>=0&&L<=_.height-F&&(_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt),U.readPixels(C,L,k,F,_t.convert(kt),_t.convert(Pt),Y))}finally{const Ut=R!==null?V.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(_,C,L,k,F,Y,rt,pt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=V.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&rt!==void 0&&(mt=mt[rt]),mt)if(C>=0&&C<=_.width-k&&L>=0&&L<=_.height-F){Mt.bindFramebuffer(U.FRAMEBUFFER,mt);const Ut=_.textures[pt],kt=Ut.format,Pt=Ut.type;if(!Dt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.bufferData(U.PIXEL_PACK_BUFFER,Y.byteLength,U.STREAM_READ),_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt),U.readPixels(C,L,k,F,_t.convert(kt),_t.convert(Pt),0);const Ot=R!==null?V.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,Ot);const le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bh(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Y),U.deleteBuffer(ee),U.deleteSync(le),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,C=null,L=0){const k=Math.pow(2,-L),F=Math.floor(_.image.width*k),Y=Math.floor(_.image.height*k),rt=C!==null?C.x:0,pt=C!==null?C.y:0;j.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,L,0,0,rt,pt,F,Y),Mt.unbindTexture()};const kr=U.createFramebuffer(),Ln=U.createFramebuffer();this.copyTextureToTexture=function(_,C,L=null,k=null,F=0,Y=null){Y===null&&(F!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=F,F=0):Y=0);let rt,pt,mt,Ut,kt,Pt,ee,Ot,le;const ce=_.isCompressedTexture?_.mipmaps[Y]:_.image;if(L!==null)rt=L.max.x-L.min.x,pt=L.max.y-L.min.y,mt=L.isBox3?L.max.z-L.min.z:1,Ut=L.min.x,kt=L.min.y,Pt=L.isBox3?L.min.z:0;else{const fi=Math.pow(2,-F);rt=Math.floor(ce.width*fi),pt=Math.floor(ce.height*fi),_.isDataArrayTexture?mt=ce.depth:_.isData3DTexture?mt=Math.floor(ce.depth*fi):mt=1,Ut=0,kt=0,Pt=0}k!==null?(ee=k.x,Ot=k.y,le=k.z):(ee=0,Ot=0,le=0);const bt=_t.convert(C.format),Lt=_t.convert(C.type);let Ae;C.isData3DTexture?(j.setTexture3D(C,0),Ae=U.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(j.setTexture2DArray(C,0),Ae=U.TEXTURE_2D_ARRAY):(j.setTexture2D(C,0),Ae=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,C.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,C.unpackAlignment);const re=U.getParameter(U.UNPACK_ROW_LENGTH),ke=U.getParameter(U.UNPACK_IMAGE_HEIGHT),tn=U.getParameter(U.UNPACK_SKIP_PIXELS),ye=U.getParameter(U.UNPACK_SKIP_ROWS),zi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pt);const Ee=_.isDataArrayTexture||_.isData3DTexture,Ce=C.isDataArrayTexture||C.isData3DTexture;if(_.isDepthTexture){const fi=V.get(_),Xe=V.get(C),ti=V.get(fi.__renderTarget),Br=V.get(Xe.__renderTarget);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let mn=0;mn<mt;mn++)Ee&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(_).__webglTexture,F,Pt+mn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(C).__webglTexture,Y,le+mn)),U.blitFramebuffer(Ut,kt,rt,pt,ee,Ot,rt,pt,U.DEPTH_BUFFER_BIT,U.NEAREST);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||V.has(_)){const fi=V.get(_),Xe=V.get(C);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,kr),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ln);for(let ti=0;ti<mt;ti++)Ee?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fi.__webglTexture,F,Pt+ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fi.__webglTexture,F),Ce?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,Y,le+ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,Y),F!==0?U.blitFramebuffer(Ut,kt,rt,pt,ee,Ot,rt,pt,U.COLOR_BUFFER_BIT,U.NEAREST):Ce?U.copyTexSubImage3D(Ae,Y,ee,Ot,le+ti,Ut,kt,rt,pt):U.copyTexSubImage2D(Ae,Y,ee,Ot,Ut,kt,rt,pt);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ce?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(Ae,Y,ee,Ot,le,rt,pt,mt,bt,Lt,ce.data):C.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,Y,ee,Ot,le,rt,pt,mt,bt,ce.data):U.texSubImage3D(Ae,Y,ee,Ot,le,rt,pt,mt,bt,Lt,ce):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Y,ee,Ot,rt,pt,bt,Lt,ce.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Y,ee,Ot,ce.width,ce.height,bt,ce.data):U.texSubImage2D(U.TEXTURE_2D,Y,ee,Ot,rt,pt,bt,Lt,ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zi),Y===0&&C.generateMipmaps&&U.generateMipmap(Ae),Mt.unbindTexture()},this.initRenderTarget=function(_){V.get(_).__webglFramebuffer===void 0&&j.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?j.setTextureCube(_,0):_.isData3DTexture?j.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?j.setTexture2DArray(_,0):j.setTexture2D(_,0),Mt.unbindTexture()},this.resetState=function(){b=0,E=0,R=null,Mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class hm{c;out;noise;wind;water;rainG;fireG;vol=.7;bt=3;mt=6;pad;start(){if(this.c){this.c.resume();return}const t=window.AudioContext;if(!t)return;const e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.vol;const i=e.createDynamicsCompressor();this.out.connect(i).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);const n=this.noise.getChannelData(0);let s=0;for(let o=0;o<n.length;o++)s=s*.96+(Math.random()*2-1)*.28,n[o]=s;const r=(o,l,c)=>{const h=e.createBufferSource();h.buffer=this.noise,h.loop=!0;const f=e.createBiquadFilter();f.type=o,f.frequency.value=l,f.Q.value=c;const u=e.createGain();return u.gain.value=0,h.connect(f).connect(u).connect(this.out),h.start(),{g:u,f}};this.wind=r("bandpass",420,.6),this.water=r("lowpass",1500,.3).g,this.pad=e.createGain(),this.pad.gain.value=.05,this.pad.connect(this.out)}weather(t,e,i,n){const s=this.c;if(s){if(!this.rainG){const r=(o,l,c)=>{const h=s.createBufferSource(),f=s.createBiquadFilter(),u=s.createGain();return h.buffer=this.noise,h.loop=!0,f.type=o,f.frequency.value=l,f.Q.value=c,u.gain.value=0,h.connect(f).connect(u).connect(this.out),h.start(0,1),u};this.rainG=r("highpass",1900,.4),this.fireG=r("bandpass",620,.7)}this.rainG.gain.setTargetAtTime(t*(e?.12:1.25)*(i?.2:1),s.currentTime,.4),this.fireG.gain.setTargetAtTime(n*(.45+Math.random()*.25),s.currentTime,.12),this.wet=t}}wet=0;volume(t){this.vol=t,this.c&&this.out.gain.setTargetAtTime(t,this.c.currentTime,.1)}suspend(t){this.c&&(t?this.c.suspend():this.c.resume())}burst(t,e,i,n,s="bandpass",r=e){const o=this.c;if(!o)return;const l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),f=o.currentTime;l.buffer=this.noise,c.type=s,c.frequency.setValueAtTime(e,f),c.frequency.exponentialRampToValueAtTime(Math.max(30,r),f+t),c.Q.value=i,h.gain.setValueAtTime(0,f),h.gain.linearRampToValueAtTime(n,f+.008),h.gain.exponentialRampToValueAtTime(.001,f+t),l.connect(c).connect(h).connect(this.out),l.start(f,Math.random()*2,t+.05)}tone(t,e,i,n=0,s="sine",r=t,o,l=.01){const c=this.c;if(!c)return;const h=c.createOscillator(),f=c.createGain(),u=c.currentTime+n;h.type=s,h.frequency.setValueAtTime(t,u),r!==t&&h.frequency.exponentialRampToValueAtTime(r,u+e),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(i,u+l),f.gain.exponentialRampToValueAtTime(8e-4,u+e),h.connect(f).connect(o??this.out),h.start(u),h.stop(u+e+.05)}step(t,e){const i={grass:[900,.7,.1],rock:[1700,1.1,.07],water:[700,.5,.12],wood:[330,2.2,.07],snow:[2400,.6,.13]}[t];this.burst(i[2],i[0]*(.85+Math.random()*.3),i[1],.16*e),this.burst(.06,110,1,.22*e,"lowpass")}sfx(t,e=1){switch(t){case"thunder":this.burst(.5,900,.5,.9*e,"lowpass",120),this.burst(3.2,190,.5,1.1*e,"lowpass",38),this.tone(58,2.4,.22*e,.05,"sine",30);break;case"zap":this.burst(.16,3600,1.4,.5,"bandpass",900),this.tone(1500,.12,.07,0,"sawtooth",240);break;case"ignite":this.burst(.8,300,.6,.7,"bandpass",1300),this.tone(110,.5,.12,0,"triangle",60);break;case"freeze":[1760,2349,3136,3951].forEach((i,n)=>this.tone(i,.5,.045,n*.045,"triangle")),this.burst(.3,4200,1.2,.2);break;case"shatter":this.burst(.35,5200,.8,.5,"highpass",2600),[2637,3520,4699].forEach((i,n)=>this.tone(i,.25,.05,n*.03,"triangle"));break;case"elem":[[523,784],[392,659],[784,1175],[622,932]][e|0].forEach((i,n)=>this.tone(i,.35,.08,n*.07,"triangle"));break;case"slide":this.burst(.3,800,.9,.35,"bandpass",300);break;case"jump":this.burst(.16,700,.8,.12,"bandpass",1500);break;case"dodge":this.burst(.3,500,.7,.3,"bandpass",1700);break;case"land":this.burst(.18,180,.8,Math.min(.9,.15+e*.04),"lowpass",70);break;case"glide":this.burst(.5,300,.6,.5,"bandpass",900);break;case"glideEnd":this.burst(.25,800,.6,.25,"bandpass",300);break;case"splash":this.burst(.7,1800,.4,.5*e,"lowpass",350);break;case"hurt":this.tone(170,.25,.25,0,"triangle",80),this.burst(.15,300,1,.4,"lowpass");break;case"pick":this.tone(880,.18,.09),this.tone(1318,.3,.08,.07);break;case"chest":[523,659,784,1046].forEach((i,n)=>this.tone(i,.7,.09,.25+n*.09,"triangle")),this.burst(.5,260,3,.25,"bandpass",420);break;case"crystal":[659,988,1319,1976].forEach((i,n)=>this.tone(i,1.6,.06,n*.1));break;case"place":[392,587,784].forEach((i,n)=>this.tone(i,2.2,.06,n*.16,"triangle",i,void 0,.05));break;case"swingStart":this.burst(.16,900,.9,.2+e*.05,"bandpass",2600);break;case"hit":this.burst(.1,1500,.8,.5,"bandpass",500),this.tone(190,.1,.2,0,"triangle",90);break;case"hitHeavy":this.burst(.2,900,.7,.8,"bandpass",220),this.tone(150,.2,.32,0,"triangle",55);break;case"parry":[2100,3170,4250].forEach((i,n)=>this.tone(i,.5-n*.1,.09,0,"triangle")),this.burst(.08,3800,1,.4);break;case"block":this.tone(620,.14,.12,0,"triangle",380),this.burst(.1,1300,1,.4);break;case"evade":this.tone(1200,.5,.06,0,"sine",420),this.burst(.5,2400,.6,.25,"bandpass",500);break;case"charge":this.tone(140,.4,.1,0,"triangle",260);break;case"alert":this.tone(330,.12,.09,0,"triangle"),this.tone(495,.22,.09,.1,"triangle");break;case"shot":this.burst(.35,600,.8,.4,"bandpass",1900);break;case"boom":this.burst(.5,240,.6,.75*e,"lowpass",45),this.tone(75,.45,.35*Math.min(e,1.2),0,"sine",32);break;case"roar":this.burst(1.5,260,1.4,.8,"bandpass",110),this.tone(82,1.4,.2,0,"sawtooth",46);break;case"stun":[880,740,622].forEach((i,n)=>this.tone(i,.2,.06,n*.07,"triangle"));break;case"crumble":this.burst(.7,520,.6,.6,"lowpass",90),this.burst(.35,1600,.8,.25,"bandpass",500);break;case"gale":this.burst(1.1,400,.5,.9,"bandpass",2800),[392,587,880].forEach((i,n)=>this.tone(i,1,.07,n*.05,"triangle"));break;case"ready":this.tone(784,.25,.07),this.tone(1175,.4,.07,.09);break;case"levelup":[523,659,784,1046,1319].forEach((i,n)=>this.tone(i,.9,.08,n*.08,"triangle"));break;case"forge":[0,.22,.44].forEach(i=>{this.tone(1760,.3,.09,i,"triangle",1500),this.tone(2790,.2,.05,i)});break;case"lamp":[196,294,392,587,784,1175].forEach((i,n)=>this.tone(i,3,.07,n*.14,"triangle",i,void 0,.05)),this.burst(1.6,300,.5,.5,"bandpass",2200);break;case"ring":this.tone(988,.16,.07),this.tone(1480,.35,.07,.06);break;case"fail":this.tone(330,.3,.09,0,"triangle",247),this.tone(220,.5,.09,.2,"triangle",165);break;case"ui":this.tone(620,.07,.05);break;case"climb":this.burst(.1,1400,1,.12);break;case"tired":this.burst(.5,700,1.4,.25,"bandpass",400);break;case"heal":[523,784].forEach((i,n)=>this.tone(i,.5,.07,n*.1));break}}drum(t,e){if(!this.c)return;const n=t%16,s=e>1?[0,3,6,8,11,14]:[0,6,8,14],r=n%2===0;s.includes(n)&&(this.tone(92,.28,.24,0,"sine",44,this.out),this.burst(.1,300,.8,.14,"lowpass",90)),(n===4||n===12)&&(this.tone(180,.16,.12,0,"triangle",110),this.burst(.09,1100,.8,.12)),r&&this.burst(.03,5200,1.2,.05);const o=Math.floor(t/16)%4,l=(e>1?[73.4,73.4,87.3,65.4]:[98,98,87.3,110])[o];n%4===0&&this.tone(l,.42,.11,0,"triangle",l,void 0,.02),e>1&&n%2===1&&this.tone(l*[2,3,2.4,3][(n>>1)%4],.16,.035,0,"sawtooth")}ambient(t,e,i,n,s,r,o){const l=this.c;if(!l)return;const c=l.currentTime;if(this.wind.g.gain.setTargetAtTime(o?.02:(.1+Math.min(.6,e*e*.0036)+Math.min(.22,i*.0012))*(r?.2:1)*(.8+.3*Math.sin(c*.4)),c,.3),this.wind.f.frequency.setTargetAtTime(o?160:320+e*32,c,.3),this.water.gain.setTargetAtTime(o?.5:n*.75,c,.4),(this.bt-=t)<0&&!r&&!o&&this.wet<.15)if(this.bt=s>.5?.5+Math.random()*1.6:1.5+Math.random()*6,s>.5)for(let h=0;h<3;h++)this.tone(4100+Math.random()*90,.035,.009,h*.055);else{const h=2300+Math.random()*1900,f=1+Math.floor(Math.random()*5);for(let u=0;u<f;u++)this.tone(h*(1+Math.random()*.2),.09,.014,u*(.09+Math.random()*.06),"sine",h*(.75+Math.random()*.6))}if((this.mt-=t)<0){this.mt=7.5;const h=s>.5?[220,261.6,329.6,392,493.9]:[196,246.9,293.7,370,440,587.3],f=h[Math.floor(Math.random()*3)];if(Math.random()<.72)for(const[u,d]of[[f/2,.5],[f,.42],[f*1.5,.3]])this.tone(u,9,d,0,"sine",u,this.pad,3);if(Math.random()<.6){let u=1;for(let d=0;d<4;d++)this.tone(h[Math.floor(Math.random()*h.length)]*2,3.5,.32,u,"triangle",void 0,this.pad,.04),u+=[.6,.9,1.2][Math.floor(Math.random()*3)]}}}}const xt=(a,t=0,e=1)=>a<t?t:a>e?e:a,Ft=(a,t,e)=>a+(t-a)*e,Xt=(a,t,e)=>{const i=xt((e-a)/(t-a));return i*i*(3-2*i)},qt=(a,t,e,i)=>Ft(a,t,1-Math.exp(-e*i)),Te=a=>(a=(a+Math.PI)%(Math.PI*2),(a<0?a+Math.PI*2:a)-Math.PI),Zt=(a,t,e=0)=>{let i=Math.imul(a|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296},Ar=a=>()=>{a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function um(a,t,e,i=0){const n=Math.floor(a),s=Math.floor(t),r=Math.floor(e);let o=a-n,l=t-s,c=e-r;o=o*o*(3-2*o),l=l*l*(3-2*l),c=c*c*(3-2*c);const h=(f,u,d)=>Zt(n+f,s+u,r+d+i*57);return Ft(Ft(Ft(h(0,0,0),h(1,0,0),o),Ft(h(0,1,0),h(1,1,0),o),l),Ft(Ft(h(0,0,1),h(1,0,1),o),Ft(h(0,1,1),h(1,1,1),o),l),c)}const jl=(a,t,e,i=4,n=0)=>{let s=0,r=.5,o=0;for(let l=0;l<i;l++)s+=r*um(a,t,e,n+l),o+=r,r*=.5,a*=2.03,t*=2.03,e*=2.03;return s/o};class fm{constructor(t,e){this.cam=t,this.w=e}cam;w;yaw=0;pitch=.16;dist=4.6;cur=4.6;t=new P;o=new P;d=new P;idle=9;shake=0;auto=!0;lock=null;far=0;init=!1;fov=58;drag(t,e){this.yaw=Te(this.yaw-t),this.pitch=xt(this.pitch+e,-1.15,1.35),this.idle=0}zoom(t){this.dist=xt(this.dist*t,2.2,9.5)}snap(){this.init=!1}update(t,e){this.idle+=e;const i=t.state,n=Math.hypot(t.vel.x,t.vel.z),s=i==="swim"||i==="dive",r=s?1.3:i==="climb"?1.25:1.5;this.o.set(t.pos.x,t.pos.y+r,t.pos.z),this.init||(this.t.copy(this.o),this.init=!0);const o=i==="glide"||i==="air"?16:13;this.t.x=qt(this.t.x,this.o.x,o,e),this.t.y=qt(this.t.y,this.o.y,9,e),this.t.z=qt(this.t.z,this.o.z,o,e),this.t.distanceTo(this.o)>6&&this.t.copy(this.o);const l=this.lock;if(this.far=qt(this.far,l?1.1+xt((this.t.distanceTo(l)-5)*.12,0,1.4):0,3,e),l)this.idle>.45&&(this.yaw=Te(this.yaw+Te(Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+.16-this.yaw)*(1-Math.exp(-4.5*e))),this.pitch=qt(this.pitch,.24,2.5,e));else if(this.auto&&this.idle>1.6&&n>1.5&&i!=="climb"){const v=Te(t.yaw+Math.PI-this.yaw),g=Math.abs(v);g<2.5&&(this.yaw=Te(this.yaw+v*Math.min(1,e*.75)*Math.sin(Math.min(g,1.57)))),this.pitch=qt(this.pitch,i==="glide"?.3:.16,.5,e)}const c=this.dist+this.far+(i==="glide"?2.2:0)+(n>6.5&&i==="ground"?.5:0),h=Math.cos(this.pitch);this.d.set(Math.sin(this.yaw)*h,Math.sin(this.pitch),Math.cos(this.yaw)*h);const f=this.w.ray(this.t,this.d,c,.24),u=Math.max(.7,Math.min(c,f));this.cur=u<this.cur?qt(this.cur,u,26,e):qt(this.cur,u,3.2,e);const d=this.cam.position.copy(this.t).addScaledVector(this.d,this.cur),m=this.w.d.water(d.x,d.z);i!=="dive"&&m>-1e8&&d.y<m+.28&&!(this.w.cave.inside(d)&&d.y<this.w.d.height(d.x,d.z))?d.y=m+.28:i==="dive"&&m>-1e8&&Math.abs(d.y-m)<.25&&(d.y=m-.25),this.shake=Math.max(0,this.shake-e*2.4),this.shake>0&&(d.x+=(Math.random()-.5)*this.shake*.12,d.y+=(Math.random()-.5)*this.shake*.12),this.cam.lookAt(this.t.x,this.t.y+.1+Math.max(0,1.2-this.cur)*.2,this.t.z),this.fov=qt(this.fov,i==="glide"?68:n>6.5?65:58,3,e),this.cam.fov=this.cam.aspect<1?Math.min(82,this.fov*1.25):this.fov,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.cam.matrixWorldInverse.copy(this.cam.matrixWorld).invert()}}const lr={tier:"auto",fps:60,sens:1,invert:!1,autoCam:!0,autoDash:!0,mirror:!1,btn:1,vol:.7,lay:3,layout:{}},Fc="aether.",kc=a=>{try{const t=localStorage.getItem(Fc+a);return t?JSON.parse(t):null}catch{return null}},Bc=(a,t)=>{try{return localStorage.setItem(Fc+a,JSON.stringify(t)),!0}catch{return!1}},dm=()=>{const a=kc("settings")??{},t={...lr,...a};return a.lay!==lr.lay&&((a.lay??0)<2&&(t.layout={}),t.lay=lr.lay,t.fps=lr.fps),t},bs=a=>Bc("settings",a),Oc=a=>a&&a.v===1&&Array.isArray(a.pos)&&a.pos.length===3&&a.pos.every(Number.isFinite)&&Array.isArray(a.done)&&Array.isArray(a.places)&&typeof a.fog=="string"?a:null,Cr=a=>Oc(kc("save."+a)),Mo=(a,t)=>Bc("save."+a,t),Kl=()=>{const a=Cr("auto"),t=Cr("manual");return a?t?a.at>=t.at?a:t:a:t},pm=a=>{let t="";for(const e of new TextEncoder().encode(JSON.stringify(a)))t+=String.fromCharCode(e);return"AETHER1."+btoa(t)};function mm(a){const t=a.replace(/\s+/g,"");if(!t.startsWith("AETHER1."))return null;try{return Oc(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(8)),e=>e.charCodeAt(0)))))}catch{return null}}class gm{bits=new Uint8Array(512);dirty=!0;static N=64;reveal(t,e,i){const s=(t+2048)/64,r=(e+2048)/64,o=i/64;for(let l=Math.floor(r-o);l<=r+o;l++)for(let c=Math.floor(s-o);c<=s+o;c++)c>=0&&l>=0&&c<64&&l<64&&Math.hypot(c+.5-s,l+.5-r)<=o&&!this.has(c,l)&&(this.bits[l*64+c>>3]|=1<<(c&7),this.dirty=!0)}has(t,e){return t>=0&&e>=0&&t<64&&e<64&&(this.bits[e*64+t>>3]>>(t&7))%2===1}get rate(){let t=0;for(const e of this.bits)for(let i=e;i;i&=i-1)t++;return t/4096}encode(){let t="";for(const e of this.bits)t+=String.fromCharCode(e);return btoa(t)}decode(t){try{const e=atob(t);if(e.length===512)for(let i=0;i<512;i++)this.bits[i]=e.charCodeAt(i)}catch{}this.dirty=!0}}const tt={uTime:{value:0},uSun:{value:new P(.4,.6,.5)},uSunCol:{value:new Nt(4,3.8,3.4)},uAmbUp:{value:new Nt(.5,.7,1)},uCSun:{value:new Nt(4,4,4)},uAmbHor:{value:new Nt(.6,.7,.8)},uAmbDn:{value:new Nt(.2,.2,.15)},uSky:{value:null},uCloud:{value:null},uCloudB:{value:null},uCloudMix:{value:0},uNoise3:{value:null},uHeight:{value:null},uHeightLo:{value:null},uNormalT:{value:null},uMasks:{value:null},uTShadow:{value:null},uShadow:{value:null},uShadowM:{value:new Bt},uShadowOn:{value:1},uAlb:{value:null},uNrm:{value:null},uLeaf:{value:null},uPlayer:{value:new $t},uWind:{value:new P(.8,.6,1)},uCover:{value:.42},uNight:{value:0},uFog:{value:1},uUnder:{value:0},uCaveA:{value:Array.from({length:8},()=>new $t(0,-999,0,0))},uCaveB:{value:Array.from({length:8},()=>new $t(0,-999,0,0))},uMouth:{value:[new $t(0,-999,0,0),new $t(0,-999,0,0)]},uPL:{value:Array.from({length:4},()=>new $t(0,-999,0,1))},uPLC:{value:Array.from({length:4},()=>new Nt(0,0,0))},uWet:{value:0},uRain:{value:0},uSnowF:{value:0},uGloom:{value:0},uFlash:{value:0},uBurn:{value:Array.from({length:8},()=>new $t)},uBurnN:{value:0},uCam:{value:new P},uHist:{value:null},uAux:{value:null},uPVP:{value:new Bt},uSSR:{value:0},uQ:{value:2}},xe=(a={})=>({...tt,...a}),pe=`
precision highp float; precision highp int; precision highp sampler3D; precision highp sampler2DArray; precision highp sampler2DShadow;
#define PI 3.14159265
uniform float uTime,uCloudMix,uShadowOn,uCover,uNight,uFog,uUnder,uQ,uWet,uRain,uSnowF,uGloom,uFlash; uniform vec4 uBurn[8]; uniform int uBurnN; uniform vec3 uSun,uSunCol,uCSun,uAmbUp,uAmbHor,uAmbDn,uWind,uCam;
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
/* 焦げ跡（0..1） */
float burnt(vec2 p){float b=0.;for(int i=0;i<8;i++){if(i>=uBurnN)break;vec4 q=uBurn[i];float d=distance(p,q.xy);if(d<q.z+1.)b=max(b,q.w*smoothstep(q.z+.5,q.z-.7,d+(vn(p*1.7)-.5)*1.3));}return b;}
/* 雨粒の輪 */
vec2 ripple(vec2 p){vec2 r=vec2(0);for(int k=0;k<2;k++){float f=float(k);vec2 q=p*(1.3+f*.8)+f*17.;vec2 c=floor(q);float t=uTime*1.4+h21(c+f*7.);vec2 d=fract(q)-.25-.5*h22(c+floor(t));t=fract(t);float l=length(d),e=l-t*.42;r+=d/max(l,.02)*sin(e*52.)*smoothstep(.09,.0,abs(e))*(1.-t);}return r;}
/* 草の色むら：地面と草の両方が使うので遠近でつながる */
vec3 grassTint(vec2 p){float a=vn(p*.011),b=vn(p*.047+9.),c=vn(p*.21+3.);vec3 g=mix(vec3(.115,.165,.032),vec3(.175,.205,.055),sat(a*1.5-.35+b*.35));g=mix(g,vec3(.075,.135,.034),sat(b*1.6-.75));g=mix(g,g*vec3(.86,1.06,.92),.7);return g*(.82+.36*c);}
float cloudShadow(vec3 p){vec2 q=p.xz+uSun.xz/max(uSun.y,.12)*(1300.-p.y);q=q*1.1e-4+uWind.xy*uTime*1.1e-6*8.;float n=texture(uNoise3,vec3(q.x,.35,q.y)).r;return 1.-.72*smoothstep(1.-uCover-.02,1.-uCover+.16,n);}
float caveOcc(vec3 p){float d=1e3;for(int i=0;i<8;i++){if(uCaveA[i].w<=0.)break;vec3 a=uCaveA[i].xyz,b=uCaveB[i].xyz,e=b-a;float t=sat(dot(p-a,e)/dot(e,e));d=min(d,distance(p,a+t*e)-mix(uCaveA[i].w,uCaveB[i].w,t));}
 if(d>2.5)return 1.;float o=smoothstep(.0,2.5,d);if(p.y>H(p.xz)-1.2)return 1.;float m=min(distance(p,uMouth[0].xyz),distance(p,uMouth[1].xyz));return max(o,exp(-max(m-3.,0.)/6.5));}
float shadowAt(vec3 wp,vec3 N,float cave){float s=cloudShadow(wp);s*=texture(uTShadow,mapUV(wp.xz)).r;
 if(uShadowOn>.5){vec4 q=uShadowM*vec4(wp+N*.07,1.);vec3 c=q.xyz*.5+.5;vec2 e=abs(q.xy);float f=smoothstep(1.,.85,max(e.x,e.y));if(f>0.&&c.z<1.){float r=0.;float t=1.1/float(textureSize(uShadow,0).x);float a=h21(gl_FragCoord.xy)*6.28;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  if(uQ>1.5){for(int i=0;i<5;i++){float g=float(i)*2.4;r+=texture(uShadow,vec3(c.xy+R*vec2(cos(g),sin(g))*t*sqrt(float(i)+.4),c.z-.0006));}r*=.2;}else r=texture(uShadow,vec3(c.xy,c.z-.0008));s*=mix(1.,r,f);}}
 return s*smoothstep(.75,1.,cave);}
vec3 ambient(vec3 N){return N.y>0.?mix(uAmbHor,uAmbUp,N.y):mix(uAmbHor,uAmbDn*1.5,-N.y);}
float ggx(float nh,float r){float a=r*r;a*=a;float d=nh*nh*(a-1.)+1.;return a/(PI*d*d);}
vec3 lit(vec3 alb,vec3 N,vec3 V,float ro,float me,float ao,vec3 wp,float trans){
 float cave=caveOcc(wp);if(uWet>.01){float w=uWet*smoothstep(.7,.98,cave)*sat(.4+N.y)*smoothstep(460.,390.,wp.y)*(1.-me);alb*=1.-.34*w;ro=mix(ro,ro*.55,w);}float s=shadowAt(wp,N,cave);float nl=dot(N,uSun),d=sat(nl);vec3 Hv=normalize(V+uSun);float nv=max(dot(N,V),.05);
 vec3 F0=mix(vec3(.04),alb,me);vec3 F=F0+(1.-F0)*pow(1.-sat(dot(Hv,V)),5.);float k=ro*ro*.5+.02;float sp=ggx(sat(dot(N,Hv)),max(ro,.08))*.25/mix(d*nv+.02,1.,k);
 vec3 dif=alb*(1.-me);vec3 c=(dif*d+min(sp,20.)*F*d*PI*.32)*uSunCol*s;
 if(trans>0.)c+=dif*uSunCol*s*trans*(.42*sat(-nl*.8+.3)+1.1*pow(sat(dot(-V,uSun)*.5+.5),7.))*vec3(1.08,1.15,.5);
 float up=ao*(.12+.88*cave);float fo=smoothstep(.15,.7,masks(wp.xz).r)*smoothstep(26.,12.,wp.y-textureLod(uHeightLo,(wp.xz+2052.)/4096.,0.).r)*.75;vec3 am=ambient(N);am=mix(am,dot(am,vec3(.3,.5,.2))*vec3(.98,1.1,.66),fo);c+=dif*am*up;vec3 R=reflect(-V,N);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);vec3 env=mix(skyCol(vec3(R.x,max(R.y,.02),R.z)),ambient(R),sat(ro*1.4));c+=env*Fe*up*mix(1.,.45,ro)*(1.-fo);
 c+=dif*vec3(.05,.07,.10)*(1.-cave)*(.5+.5*N.y)*ao;
 for(int i=0;i<4;i++){vec3 L=uPL[i].xyz-wp;float l2=dot(L,L);float r=uPL[i].w;if(l2<r*r){float at=sat(1.-l2/(r*r));L/=sqrt(l2);c+=(dif*sat(dot(N,L)*.8+.2)+F*ggx(sat(dot(N,normalize(L+V))),max(ro,.2))*.15)*uPLC[i]*at*at/(1.+l2*.12);}}
 return c;}
vec3 fog(vec3 c,vec3 wp){vec3 v=wp-uCam;float d=length(v);v/=d;float h0=uCam.y,h1=wp.y;float k=110.;float dn=(abs(h1-h0)<1.?exp(-h0/k):(exp(-h0/k)-exp(-h1/k))*k/(h1-h0));
 vec3 b=vec3(.055,.085,.14)*1e-3*(.55+.45*dn)+vec3(.10)*1e-3*dn*uFog;float va=uFog>1.02?(uFog-1.)*.9e-3*max(0.,exp(-max(h1,0.)/38.))*(.55+.9*vn(wp.xz*.006+uWind.xy*uTime*.02)):0.;vec3 t=exp(-b*d-va*min(max(d-25.,0.),900.));vec3 f=skyCol(normalize(vec3(v.x,max(v.y,.0)+.035,v.z)));
 f+=uSunCol*.05*pow(sat(dot(v,uSun)),24.)*smoothstep(0.,.08,uSun.y)*texture(uTShadow,mapUV(wp.xz)).r;c=c*t+f*(1.-t)*mix(1.,.15,uUnder);
 if(uUnder>.5){float w=1.-exp(-d*.11);c=mix(c*vec3(.45,.85,.95),vec3(.012,.085,.11)*(uAmbUp.g+uSunCol.g*.25)*1.4,w);}return c;}
`,Ei=pe.split("float shadowAt")[0],_a=64,cr=7,Mi=32;class vm{constructor(t){this.d=t;const e=t.n,i=t.h,n=new Jn(i,e,e,Is,vi);n.minFilter=n.magFilter=ri,n.needsUpdate=!0,tt.uHeight.value=n;const s=512,r=new Uint16Array(s*s);for(let g=0;g<s;g++)for(let p=0;p<s;p++){let x=0;for(let M=0;M<4;M++)for(let y=0;y<4;y++)x+=i[(g*4+M)*e+p*4+y];r[g*s+p]=iu.toHalfFloat(x/16)}const o=new Jn(r,s,s,Is,mi);o.minFilter=o.magFilter=Ge,o.needsUpdate=!0,tt.uHeightLo.value=o;const l=new Uint8Array(e*e*2);for(let g=0;g<e;g++)for(let p=0;p<e;p++){const x=g*e+p,M=(i[p<e-1?x+1:x]-i[p?x-1:x])/4,y=(i[g<e-1?x+e:x]-i[g?x-e:x])/4,T=1/Math.sqrt(M*M+y*y+1);l[x*2]=(-M*T*.5+.5)*255+.5,l[x*2+1]=(-y*T*.5+.5)*255+.5}const c=new Jn(l,e,e,Dr,Si);c.generateMipmaps=!0,c.minFilter=gi,c.magFilter=Ge,c.anisotropy=4,c.unpackAlignment=1,c.needsUpdate=!0,tt.uNormalT.value=c;const h=new Jn(t.masks,t.w.maskCells,t.w.maskCells,si);h.generateMipmaps=!0,h.minFilter=gi,h.magFilter=Ge,h.needsUpdate=!0,tt.uMasks.value=h;let f=4096/_a;const u=new Float32Array(f*f*2);for(let g=0;g<f;g++)for(let p=0;p<f;p++){let x=1e9,M=-1e9;for(let y=0;y<=Mi;y++)for(let T=0;T<=Mi;T++){const b=i[Math.min(g*Mi+y,e-1)*e+Math.min(p*Mi+T,e-1)];b<x&&(x=b),b>M&&(M=b)}u[(g*f+p)*2]=x,u[(g*f+p)*2+1]=M}this.mm.push(u);for(let g=1;g<cr;g++){const p=this.mm[g-1],x=f;f>>=1;const M=new Float32Array(f*f*2);for(let y=0;y<f;y++)for(let T=0;T<f;T++){let b=1e9,E=-1e9;for(let R=0;R<4;R++){const S=((y*2+(R>>1))*x+T*2+(R&1))*2;b=Math.min(b,p[S]),E=Math.max(E,p[S+1])}M[(y*f+T)*2]=b,M[(y*f+T)*2+1]=E}this.mm.push(M)}const d=this.geo=new hn,m=[],v=[];for(let g=0;g<=Mi;g++)for(let p=0;p<=Mi;p++)m.push(p,0,g);for(let g=0;g<Mi;g++)for(let p=0;p<Mi;p++){const x=g*(Mi+1)+p,M=x+1,y=x+Mi+1;p+g&1?v.push(x,y,M,M,y,y+1):v.push(x,y,y+1,x,y+1,M)}d.setAttribute("position",new Rt(m,3)),d.setIndex(v),this.inst=new ci(new Float32Array(1024*4),4),this.inst.setUsage(Fe),d.setAttribute("aNode",this.inst),this.mesh=new se(d,new Qt({uniforms:xe({uRange:{value:1}}),vertexShader:Ei+`in vec4 aNode;uniform float uRange;out vec3 vW;
      void main(){float st=aNode.z/${Mi}.;vec2 g=position.xz;vec2 p=aNode.xy+g*st;float d=distance(vec3(p.x,H(p),p.y),uCam);float r=aNode.w;float k=sat((d-r*.72)/(r*.23));vec2 f=fract(g*.5)*2.;p-=f*st*k*vec2(1);float y=H(p);vW=vec3(p.x,y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:pe+xm})),this.mesh.frustumCulled=!1}d;mesh;lodScale=1;count=0;geo;inst;mm=[];fr=new Ir;pm=new Bt;box=new Ti;ranges=[];update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.count=0;for(let e=0;e<cr;e++)this.ranges[e]=_a*2.6*this.lodScale*2**e;this.ranges[cr-1]=1e5,this.visit(cr-1,0,0,t.position,!0),this.geo.instanceCount=this.count,this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.count*4),this.inst.needsUpdate=!0}set(t,e,i){const n=_a*2**t,s=4096/n,r=(i*s+e)*2;return this.box.min.set(e*n-2048,this.mm[t][r],i*n-2048),this.box.max.set((e+1)*n-2048,this.mm[t][r+1],(i+1)*n-2048),n}visit(t,e,i,n,s){const r=this.set(t,e,i);if(s&&!this.fr.intersectsBox(this.box))return;if(t>0&&this.box.distanceToPoint(n)<this.ranges[t-1]){for(let c=0;c<4;c++)this.visit(t-1,e*2+(c&1),i*2+(c>>1),n,!0);return}if(this.box.max.y<-8||this.count>=1024)return;const o=this.inst.array,l=this.count++*4;o[l]=e*r-2048,o[l+1]=i*r-2048,o[l+2]=r,o[l+3]=this.ranges[t]}}const fn=`
uniform sampler2DArray uAlb,uNrm;
vec3 unpackN(vec4 t){vec2 n=t.rg*2.-1.;return vec3(n,sqrt(max(1.-dot(n,n),.05)));}
void triplanar(float L,vec3 p,vec3 N,float s,out vec3 alb,out vec3 nn,out float hh){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;alb=vec3(0);nn=vec3(0);hh=0.;
 if(w.x>.08){vec2 u=p.zy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.x;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(0,m.y,m.x)*w.x;hh+=t.b*w.x;}
 if(w.z>.08){vec2 u=p.xy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.z;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,m.y,0)*w.z;hh+=t.b*w.z;}
 if(w.y>.08){vec2 u=p.xz*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.y;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,0,m.y)*w.y;hh+=t.b*w.y;}}
`,xm=fn+`
in vec3 vW;
void layer(float L,vec2 p,float s,out vec3 a,out vec4 n){a=texture(uAlb,vec3(p*s,L)).rgb;n=texture(uNrm,vec3(p*s,L));}
void main(){
 for(int i=0;i<2;i++){vec3 q=vW-uMouth[i].xyz;q.y*=.95;if(dot(q,q)<uMouth[i].w*uMouth[i].w)discard;}
 for(int i=0;i<8;i++){if(uCaveA[i].w<=0.)break;vec3 a=uCaveA[i].xyz,e=uCaveB[i].xyz-a;float t=sat(dot(vW-a,e)/dot(e,e));if(distance(vW,a+t*e)<mix(uCaveA[i].w,uCaveB[i].w,t)-.35)discard;}
 vec3 Vv=uCam-vW;float dist=length(Vv);vec3 V=Vv/dist;vec3 N0=terrN(vW.xz);vec4 m=masks(vW.xz);vec2 p=vW.xz;
 float nz=vn(p*.09),nz2=vn(p*.021+5.);float near=1.-smoothstep(60.,220.,dist);
 float slope=1.-N0.y;float rk=smoothstep(.19,.34,slope+(nz-.5)*.10+(nz2-.5)*.08);float alt=vW.y+(nz2-.5)*90.+(nz-.5)*16.;
 rk=max(rk,smoothstep(230.,360.,alt)*.85);
 float snow=smoothstep(395.,470.,alt+uSnowF*95.+N0.z*-40.)*smoothstep(.52,.30,slope);snow=max(snow,smoothstep(640.,760.,alt)*smoothstep(.62,.45,slope));
 bool lake=distance(p,vec2(150,-110))<560.;float wl=lake&&vW.y<60.?52.:0.;float sand=smoothstep(wl+1.3,wl+.25,vW.y+(nz-.5)*.9)*(1.-rk);sand=max(sand,m.a*smoothstep(.35,.9,m.a));
 float road=smoothstep(.3,.75,m.g+(nz-.5)*.35);float forest=smoothstep(.25,.6,m.r+(nz-.5)*.3);
 vec3 alb=vec3(0),nn=vec3(0);float ro=.92,hgt=.5;vec3 gt=grassTint(p);
 // 地面
 vec3 a;vec4 n;float gw=1.-rk;
 if(gw>.01){vec3 g=gt;vec3 gn=vec3(0,0,1);if(dist<260.){layer(0.,p,.42,a,n);float lum=dot(a,vec3(.33))/.085;float ng=1.-smoothstep(18.,85.,dist);g=gt*mix(1.,lum*.62+.12,ng);gn=mix(vec3(0,0,1),unpackN(n),ng);hgt=n.b;}
  if(forest>.01){layer(5.,p,.36,a,n);vec3 f=mix(vec3(.085,.075,.034),a*.8,near);f=mix(f,gt*.55,smoothstep(.45,.7,nz));g=mix(g,f,forest);gn=mix(gn,unpackN(n),forest);}
  if(road>.01){layer(2.,p,.46,a,n);float k=smoothstep(0.,.35,road*1.4-.4+(n.b-.5)*.5);g=mix(g,mix(a,vec3(dot(a,vec3(.33))),.35)*1.05,k);gn=mix(gn,unpackN(n),k);}
  if(sand>.01){layer(3.,p,.22,a,n);vec3 s=a*mix(vec3(.62,.60,.58),vec3(1),step(wl,1.));s*=mix(.42,1.,smoothstep(wl+.05,wl+.8,vW.y));g=mix(g,s,sand);gn=mix(gn,unpackN(n),sand);ro=mix(ro,.45,sand*smoothstep(wl+.7,wl+.1,vW.y));}
  if(uBurnN>0){float bu=burnt(p);g=mix(g,vec3(.022,.018,.015)*(.6+hgt),bu*.93);}
  alb=g*gw;nn=vec3(gn.x,0,gn.y)*gw*near;}
 if(rk>.01){vec3 ra,rn;float rh;triplanar(1.,vW,N0,.16,ra,rn,rh);if(uQ>.5){vec3 r2,n2;float h2;triplanar(1.,vW+7.,N0,.031,r2,n2,h2);ra=mix(ra,ra*(.45+dot(r2,vec3(1.6))),.8);rn=rn*near+n2*1.1;}
  ra=mix(ra,dot(ra,vec3(.3,.5,.2))*vec3(1.0,.98,.97),.55);ra*=mix(.80,1.22,vn(vW.xz*.013+vW.y*.021))*mix(.86,1.12,vn(vec2(vW.x+vW.z,vW.y*2.3)*.045));rn*=mix(1.,.55,smoothstep(40.,160.,dist));float st=vn(vec2(vW.y*.11+vn(p*.01)*3.,3.));ra*=mix(vec3(.82,.80,.80),vec3(1.12,1.02,.90),st);ra=mix(ra,gt*.8,smoothstep(.35,.1,slope+nz*.12)*.75*(1.-smoothstep(300.,420.,alt)));ra*=mix(1.,.6,m.a);alb+=ra*rk;nn+=rn*rk*1.1;ro=mix(ro,.82,rk);}
 if(snow>.01){vec3 s=vec3(.80,.85,.92);if(near>.01){layer(4.,p,.12,a,n);s=a*1.02;vec2 wd=p*mat2(.86,.5,-.5,.86);float e=.35,r0=vn(wd*vec2(.16,.75)+vn(p*.07)*4.)+.35*vn(wd*vec2(.6,2.9)),rx=vn((wd+vec2(0,e))*vec2(.16,.75)+vn(p*.07)*4.)+.35*vn((wd+vec2(0,e))*vec2(.6,2.9));s*=mix(vec3(.86,.92,1.),vec3(1.03),sat(r0));nn=mix(nn,vec3(n.r-.5,0,n.g-.5)*.9*near+vec3(.5,0,.86)*(r0-rx)*1.5*near,snow);}else nn*=1.-snow*.8;alb=mix(alb,s,snow);ro=mix(ro,.6,snow);}
 if(uWet>.02&&dist<140.&&gw>.5){float pu=uWet*(1.-snow)*smoothstep(.54,.66,vn(p*.31)*.72+vn(p*1.1)*.28)*smoothstep(.05,.015,slope)*mix(.45,1.,road)*smoothstep(140.,70.,dist)*smoothstep(460.,390.,vW.y);if(pu>.01){alb*=1.-.55*pu;ro=mix(ro,.07,pu);nn*=1.-pu;if(uRain>.02&&dist<30.){vec2 q=ripple(p*2.2)*uRain*pu*.35;nn+=vec3(q.x,0,q.y);}}}
 vec3 N=normalize(N0+nn*.75);float ao=m.b*mix(1.,.55+.6*hgt,near*gw);
 vec3 c=lit(alb,N,V,ro,0.,ao,vW,0.);
 if(snow>.3&&dist<28.&&uQ>.5){vec2 g=p*26.;vec2 i=floor(g);vec3 f=normalize(vec3(h22(i)-.5,.45).xzy);float k=pow(sat(dot(f,normalize(V+uSun))),160.)*smoothstep(.45,.1,length(fract(g)-.5));c+=uSunCol*k*2.5*snow*shadowAt(vW,N,1.)*smoothstep(28.,6.,dist);}
 gl_FragColor=vec4(fog(c,vW),1.);
}`,_m=globalThis.AETHER_DATA,Fr=a=>_m?.[a]??"./data/"+a;async function wo(a){const t=await fetch(Fr(a));if(!t.ok)throw new Error(`${a}: ${t.status}`);return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}const ym=0;class Vo{constructor(t){this.w=t,this.n=t.cells}w;n;cell=2;half=2048;h;masks;riverGrid=new Map;static async load(t){const e=await(await fetch(Fr("world.json"))).json(),i=new Vo(e),[n,s]=await Promise.all([wo("height.bin"),wo("masks.bin")]);t(.4);const r=i.n,o=r*r,l=new Int32Array(o),c=i.h=new Float32Array(o);for(let u=0,d=0;u<r;u++)for(let m=0;m<r;m++,d++){const v=n[d]<<8|n[d+o];let g=v>>1^-(v&1);u&&m?g+=l[d-r]+l[d-1]-l[d-r-1]:m?g+=l[d-1]:u&&(g+=l[d-r]),l[d]=g,c[d]=g*e.step+e.min}const h=e.maskCells,f=h*h;i.masks=new Uint8Array(f*4);for(let u=0;u<4;u++)for(let d=0;d<h;d++){let m=0;for(let v=0;v<h;v++)m=m+s[u*f+d*h+v]&255,i.masks[(d*h+v)*4+u]=m}return e.rivers.forEach((u,d)=>u.p.forEach((m,v)=>{const g=(Math.floor(m[0]/32)+64)*128+Math.floor(m[1]/32)+64,p=i.riverGrid.get(g)??[];p.push(d*4096+v),i.riverGrid.set(g,p)})),i}height(t,e){const i=this.n,n=xt((t+this.half)/2,0,i-1.001),s=xt((e+this.half)/2,0,i-1.001),r=n|0,o=s|0,l=n-r,c=s-o,h=o*i+r,f=this.h;return Ft(Ft(f[h],f[h+1],l),Ft(f[h+i],f[h+i+1],l),c)}normal(t,e,i=[0,1,0],n=1.2){const s=(this.height(t+n,e)-this.height(t-n,e))/(2*n),r=(this.height(t,e+n)-this.height(t,e-n))/(2*n),o=1/Math.hypot(s,r,1);return i[0]=-s*o,i[1]=o,i[2]=-r*o,i}mask(t,e,i){const n=this.w.maskCells,s=xt(Math.round((t+2048)/4),0,n-1),r=xt(Math.round((e+2048)/4),0,n-1);return this.masks[(r*n+s)*4+i]/252}water(t,e,i){let n=ym;i&&(i[0]=i[1]=0);for(const f of this.w.lakes)((t-f.x)/f.rx)**2+((e-f.z)/f.rz)**2<1.75&&(n=Math.max(n,f.level));const s=Math.floor(t/32)+64,r=Math.floor(e/32)+64;let o=1e9,l=0,c,h=0;for(let f=-1;f<2;f++)for(let u=-1;u<2;u++)for(const d of this.riverGrid.get((s+f)*128+r+u)??[]){const m=this.w.rivers[d>>12],v=m.p[d&4095],g=(v[0]-t)**2+(v[1]-e)**2;g<o&&g<(v[3]+4)**2&&(o=g,l=v[2],c=m,h=d&4095)}if(c&&l>n&&(n=l,i&&h<c.p.length-1)){const f=c.p[h],u=c.p[h+1],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1;i[0]=(u[0]-f[0])/d*1.6,i[1]=(u[1]-f[1])/d*1.6}return n>this.height(t,e)?n:-1/0}}var Ts=(a=>(a[a.hy=0]="hy",a[a.hz=1]="hz",a[a.hrx=2]="hrx",a[a.hry=3]="hry",a[a.hrz=4]="hrz",a[a.srx=5]="srx",a[a.sry=6]="sry",a[a.srz=7]="srz",a[a.nrx=8]="nrx",a[a.nry=9]="nry",a[a.uLx=10]="uLx",a[a.uLy=11]="uLy",a[a.uLz=12]="uLz",a[a.fLx=13]="fLx",a[a.fLy=14]="fLy",a[a.fLz=15]="fLz",a[a.uRx=16]="uRx",a[a.uRy=17]="uRy",a[a.uRz=18]="uRz",a[a.fRx=19]="fRx",a[a.fRy=20]="fRy",a[a.fRz=21]="fRz",a[a.aLx=22]="aLx",a[a.aLy=23]="aLy",a[a.aLz=24]="aLz",a[a.pL=25]="pL",a[a.aRx=26]="aRx",a[a.aRy=27]="aRy",a[a.aRz=28]="aRz",a[a.pR=29]="pR",a[a.N=30]="N",a))(Ts||{});const Mm=pe+fn+`in vec3 vW,vN,vB,vBN;in vec3 vC;in vec4 vM;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uCam-vW);float k=floor(vM.b*255./40.+.5);vec3 a=vC*vC;float ro=vM.r;vec3 n=vec3(0);
 if(k>.5&&k<2.5){vec3 t;float h;triplanar(k<1.5?7.:1.,vB,normalize(vBN),k<1.5?5.:3.,t,n,h);a*=k<1.5?mix(.72,1.2,t.g):mix(.6,1.35,t.g*1.7);n*=k<1.5?.55:.28;}
 else if(k>3.5){float s=vn(vec2(atan(vB.x,-vB.z)*34.,vB.y*9.))*.7+vn(vec2(atan(vB.x,-vB.z)*90.,vB.y*14.))*.3;a*=.55+.9*s;}
 vec3 c=lit(a,normalize(N+n),V,ro,vM.g,vM.a,vW,k>2.5&&k<3.5?.12:0.);
 if(k>.5&&k<1.5)c+=a*ambient(N)*pow(1.-sat(dot(N,V)),3.)*.8;
 if(k>2.5&&k<3.5)c+=vec3(.06,.012,.005)*uSunCol*sat(dot(N,uSun)*.5+.5)*(1.-sat(dot(N,uSun)))*shadowAt(vW,N,1.);
 gl_FragColor=vec4(fog(c,vW),1.);}`,Zl=a=>`${a?"#include <skinning_pars_vertex>":""}
in vec4 aM;in vec3 aCol;out vec3 vW,vN,vB,vBN,vC;out vec4 vM;void main(){vec3 transformed=position;vec3 objectNormal=normal;vB=position;vBN=normal;vC=aCol;vM=aM;
${a?`#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>`:""}
vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,ya=()=>new P,Ss=()=>new Ze,Se=7,ei=10;class Wo{root=new Le;casters=[];pose=new Float32Array(30);cur=new Float32Array(30);bones={};J={};cp=new Float32Array(Se*ei*3);co=new Float32Array(Se*ei*3);capeGeo;capeMesh;glider;init=!1;pivot=new Le;roll=0;static async load(){const t=await(await fetch(Fr("hero.json"))).json();return new Wo(t,await wo("hero.bin"))}constructor(t,e){const i=t.verts,n=new ue,s=new DataView(e.buffer,e.byteOffset);let r=0;const o=new Float32Array(i*3);for(let w=0;w<i*3;w++)o[w]=s.getInt16(r+w*2,!0)/16e3;r+=i*6;const l=new Float32Array(i*3);for(let w=0;w<i*3;w++)l[w]=s.getInt8(r+w)/127;r+=i*3;const c=e.slice(r,r+i);r+=i;const h=e.slice(r,r+i*4);r+=i*4;const f=e.slice(r,r+i*4);r+=i*4;const u=e.slice(r,r+i*3);r+=i*3;const d=e.slice(r,r+i*3);r+=i*3;const m=new Uint16Array(t.index);for(let w=0;w<t.index;w++)m[w]=s.getUint16(r+w*2,!0);const v=new Uint8Array(i*4);for(let w=0;w<i;w++)v[w*4]=d[w*3],v[w*4+1]=d[w*3+1],v[w*4+2]=d[w*3+2],v[w*4+3]=c[w];n.setAttribute("position",new ne(o,3)),n.setAttribute("normal",new ne(l,3)),n.setAttribute("aCol",new ne(u,3,!0)),n.setAttribute("aM",new ne(v,4,!0)),n.setAttribute("skinIndex",new ne(h,4)),n.setAttribute("skinWeight",new ne(f,4,!0)),n.setIndex(new ne(m,1));const g=t.joints.map(w=>{const D=new Rc;return D.name=w.name,this.bones[w.name]=D,this.J[w.name]=new P(...w.p),D});t.joints.forEach((w,D)=>{const z=new P(...w.p);w.parent>=0?(g[D].position.copy(z).sub(new P(...t.joints[w.parent].p)),g[w.parent].add(g[D])):g[D].position.copy(z)});const p=w=>new Qt({side:de,uniforms:xe(),vertexShader:Zl(w),fragmentShader:Mm}),x=w=>new Qt({side:de,vertexShader:Zl(w),fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),M=new mu(n,p(!0));M.frustumCulled=!1,M.add(g[0]),M.bind(new zo(g)),M.userData.depth=x(!0),this.pivot.add(M),this.root.add(this.pivot),this.casters.push(M);const y=this.capeGeo=new ue,T=[],b=new Float32Array(Se*ei*3),E=new Float32Array(Se*ei*4),R=new Float32Array(Se*ei*3);for(let w=0;w<ei;w++)for(let D=0;D<Se;D++){const z=w*Se+D,B=w===ei-1;b.set(B?[.46,.3,.17]:[.33,.13,.1],z*3),E.set([.88,0,40/255,.95],z*4),R.set([D*.1,w*.1,0],z*3),D<Se-1&&w<ei-1&&T.push(z,z+Se,z+1,z+1,z+Se,z+Se+1)}y.setAttribute("position",new ne(this.cp,3).setUsage(Fe)),y.setAttribute("normal",new ne(new Float32Array(Se*ei*3),3).setUsage(Fe)),y.setAttribute("aCol",new ne(b,3)),y.setAttribute("aM",new ne(E,4)),y.setAttribute("aBind",new ne(R,3)),y.setIndex(T);const S=p(!1);S.vertexShader=S.vertexShader.replace("in vec4 aM;","in vec4 aM;in vec3 aBind;").replace("vB=position;vBN=normal;","vB=aBind;vBN=vec3(0,0,1);"),this.capeMesh=new se(y,S),this.capeMesh.frustumCulled=!1,this.capeMesh.userData.depth=x(!1),this.casters.push(this.capeMesh),this.makeSword(p(!1),x(!1)),this.glider=this.makeGlider(p(!1),x(!1)),this.root.add(this.glider),this.glider.visible=!1,this.idle(this.pose,0),this.cur.set(this.pose)}get cape(){return this.capeMesh}makeGlider(t,e){const i=new Le,n=[],s=[],r=[],o=[],l=[],c=24,h=8;for(let v=0;v<=h;v++)for(let g=0;g<=c;g++){const p=g/c*2-1,x=v/h,M=1.95,y=1.25*(1-.55*Math.abs(p)**1.8),T=Math.abs(Math.sin(p*Math.PI*3)),b=p*M,E=.42-.55*p*p+.09*T*Math.sin(x*Math.PI)-.16*(x-.35)**2,R=.5-.5*Math.abs(p)**2-x*y;n.push(b,E,R),s.push(p*.5,.86,0);const S=x<.1||x>.9||T<.18;if(r.push(...S?[.74,.6,.38]:Math.abs(p)<.34?[.8,.74,.62]:[.2,.42,.46]),o.push(.85,0,40/255,1),g<c&&v<h){const w=v*(c+1)+g;l.push(w,w+c+1,w+1,w+1,w+c+1,w+c+2)}}const f=(v,g,p)=>{const x=new Ji(p,p,v.distanceTo(g),6),M=new Bt().compose(v.clone().add(g).multiplyScalar(.5),Ss().setFromUnitVectors(new P(0,1,0),g.clone().sub(v).normalize()),new P(1,1,1));x.applyMatrix4(M);const y=n.length/3,T=x.getAttribute("position"),b=x.getAttribute("normal");for(let E=0;E<T.count;E++)n.push(T.getX(E),T.getY(E),T.getZ(E)),s.push(b.getX(E),b.getY(E),b.getZ(E)),r.push(.42,.3,.2),o.push(.6,0,80/255,1);for(let E=0;E<x.index.count;E++)l.push(y+x.index.getX(E))},u=(v,g,p)=>new P(v,g,p);f(u(-.42,0,0),u(.42,0,0),.022);for(const v of[-1,1])f(u(.4*v,0,0),u(.62*v,.36,.28),.014),f(u(.4*v,0,0),u(1.25*v,.17,-.1),.012),f(u(.3*v,0,0),u(.3*v,.38,-.6),.012),f(u(0,.42,.5),u(1.2*v,.21,.3),.016),f(u(1.2*v,.21,.3),u(1.94*v,-.12,0),.013);const d=new ue;d.setAttribute("position",new Rt(n,3)),d.setAttribute("normal",new Rt(s,3)),d.setAttribute("aCol",new Rt(r,3)),d.setAttribute("aM",new Rt(o,4)),d.setIndex(l);const m=new se(d,t);return m.frustumCulled=!1,m.userData.depth=e,this.casters.push(m),i.add(m),i.position.set(0,2.03,.12),i}idle(t,e){const i=Math.sin(e*1.7),n=Math.sin(e*.43);t.fill(0),t[0]=-.022+i*.004,t[4]=n*.02,t[5]=.03+i*.012,t[9]=Math.sin(e*.31)*.22,t[8]=-.02,this.arms(t,.24,-.95,.04+i*.01,.12,-.93,.3),t.set([.115,.095,.03,0,-.125,.095,-.06,0],22)}arms(t,e,i,n,s,r,o){t.set([e,i,n,s,r,o,-e,i,n,-s,r,o],10)}gait(t,e,i,n,s,r,o){const l=xt((i-1.6)/3.4),c=Ft(Ft(.62,.4,l),.31,s),h=i*n*c/2,f=Ft(.1,.3,l)+s*.09,u=Math.sin(e*4*Math.PI+Ft(.2,1.9,l)),d=Math.cos(e*2*Math.PI);t.fill(0),t[0]=-.035-l*.045-s*.03+u*Ft(.016,.042,l),t[3]=d*-.13*(.6+l*.6),t[2]=.03+l*.1+s*.12,t[4]=-Math.sin(e*2*Math.PI)*.035-r*.1*l,t[5]=.03+l*.09+s*.16+o*.25,t[6]=d*.2*(.6+l*.8),t[7]=-r*.08*l,t[8]=-(t[5]+t[2])*.75,t[9]=-(t[6]+t[3])*.8+r*.18;const m=(p,x,M)=>{p=(p%1+1)%1;let y,T=0,b=0;if(p<c){const E=p/c;y=h*(1-2*E),b=E<.18?-.3*(1-E/.18)*(1-l*.6):E>.62?(E-.62)/.38*(.62+l*.25):0,T=b>0?b*.075:0}else{const E=(p-c)/(1-c),R=E*E*(3-2*E);y=-h+2*h*Ft(E,R,.6)+Math.sin(E*Math.PI)*.05*l,T=Math.sin(Math.PI*Math.min(1,E*1.08)**.75)*f*(1-E*.35)+.05*(1-E),b=Ft(.62+l*.7,-.3,Math.min(1,E*1.25))}t[x]=M*(1-l*.25),t[x+1]=.095+Math.max(T,0),t[x+2]=y-.02-l*.05,t[x+3]=b};m(e,22,.1),m(e+.5,26,-.1);const v=Ft(.36,.72,l)+s*.25,g=(p,x,M)=>{const y=-M*v-l*.12,T=Ft(.32,1.45,l)+(M<0?.25*l:0),b=y+T;t.set([x*(.24+.05*l),-Math.cos(y)*.95,Math.sin(y)*.95,x*(.1-.22*l),-Math.cos(b)*.95,Math.sin(b)*.95],p)};g(10,1,d),g(16,-1,-d)}air(t,e,i){const n=xt(e/7,-1,1),s=xt(-e/16);t.fill(0),t[2]=.08-n*.05,t[5]=.12,t[8]=.12*s;const r=Math.sin(i*13)*.12*s;this.arms(t,.55+s*.35,-.65+s*.6+r,.1,.45,-.5+s*.9-r,.55),t.set([.11,Ft(.3,.16,s)+(n>0?.18*n:0),.16,.5,-.11,Ft(.14,.24,s),-.22,.8],22)}glide(t,e,i){t.fill(0);const n=Math.sin(e*1.9)*.05;t[2]=.28+n*.4,t[4]=-i*.2,t[5]=-.12,t[8]=-.12,this.arms(t,.42,.9,.1,.08,.99,.1),t.set([.09,.14+n,-.3,.75,-.1,.11-n,-.18,.7],22)}climb(t,e,i){t.fill(0);const n=Math.sin(e*6.283),s=Math.cos(e*6.283),r=.35*i+.08;t[1]=-.02,t[0]=-.1,t[4]=n*.07*i,t[5]=.06,t[6]=n*.1*i,t[8]=-.42;const o=(l,c,h)=>t.set([c*.55,.45+h*r*1.2,.5,c*-.1,.86+h*r*.4,.42],l);o(10,1,n),o(16,-1,-n),t.set([.19,.34-n*r*.55,.3-Math.max(0,s)*.07*i,.35,-.19,.34+n*r*.55,.3-Math.max(0,-s)*.07*i,.35],22)}swim(t,e,i,n){t.fill(0);const s=Math.sin(e*6.283),r=Math.cos(e*6.283);if(i<.15&&!n){t[5]=.1,t[0]=s*.03,this.arms(t,.8,-.3+s*.1,.35,.55,-.15,.7+r*.25),t.set([.14,.2+s*.09,.08+r*.13,.7,-.14,.2-s*.09,.08-r*.13,.7],22);return}if(t[8]=n?-.5:-.95,t[5]=-.1,n){const l=.5-.5*r;this.arms(t,.25+l*.75,.95-l*1.2,.2+.25*l,l*.5,.95-l*1.3,.3)}else{const l=(c,h,f)=>{const u=f*6.283,d=Math.cos(u),m=Math.sin(u);t.set([h*(.28+Math.max(0,-m)*.4),d*.95,m*.8,h*.02,d*.8+.25,m*.9+.12],c)};l(10,1,e),l(16,-1,e+.5),t[6]=s*.3,t[3]=s*.12}const o=Math.sin(e*6.283*3)*.17;t.set([.09,.12,o-.03,1.1,-.09,.12,-o-.03,1.1],22)}rollPose(t){t.fill(0),t[0]=-.3,t[2]=.35,t[5]=1.15,t[8]=.7,this.arms(t,.3,-.45,.8,-.35,-.6,.72),t.set([.12,.3,.22,.5,-.12,.27,.13,.5],22)}land(t,e){t[0]-=.3*e,t[5]+=.5*e,t[2]+=.15*e,t[8]-=.35*e,t[10]+=.4*e,t[16]-=.4*e}gather(t){t.fill(0),t[0]=-.38,t[5]=.55,t[2]=.2,t[8]=.1,this.arms(t,.25,-.75,.55,.05,-.7,.7),t.set([.13,.095,.2,0,-.13,.13,-.24,.7],22)}slash(t,e,i,n){t.fill(0);const s=xt(i*1.6),r=xt((i-.62)/.5),o=r*r*(3-2*r),l=xt((n-.72)/.28),c=(h,f,u)=>{for(let d=0;d<f.length;d++)t[h+d]=Ft(f[d]*(.4+.6*s),u[d],o)};if(e===0?(c(16,[-.85,.05,-.45,-.75,.35,-.6],[.35,-.15,.9,.85,.05,.5]),t[6]=Ft(-.75*s,.75,o),t[3]=Ft(-.3*s,.3,o),t.set([.16,.095,Ft(0,.34,o),0,-.17,.1,Ft(-.1,-.34,o),.5],22)):e===1?(c(16,[.35,.1,.8,.95,.3,.1],[-.92,0,.35,-.95,.05,.3]),t[6]=Ft(.75*s,-.6,o),t[3]=Ft(.3*s,-.25,o),t.set([.17,.1,Ft(.2,-.3,o),.4*o,-.16,.095,Ft(-.2,.3,o),0],22)):(c(16,[-.3,.92,-.1,.1,.75,-.66],[.08,-.5,.86,.12,-.62,.78]),c(10,[.25,.85,.2,-.3,.8,-.4],[.05,-.55,.83,-.25,-.6,.76]),t[5]=Ft(-.22*s,.55,o),t[0]=Ft(.02,-.2,o),t[2]=.12*o,t.set([.15,.095,Ft(.05,.42,o),0,-.17,.12,Ft(-.1,-.36,o),.6],22)),e<2&&(t.set([.5,-.7,-.25+.3*o,.25,-.5,.7],10),t[0]=-.09,t[5]=.12),t[9]=-(t[6]+t[3])*.85,t[8]=-t[5]*.7,l>0)for(const h of[6,3,5])t[h]*=1-l*.7}plunge(t){t.fill(0),t[5]=.5,t[2]=.2,t[8]=-.3,t.set([.1,-.35,.92,-.45,-.75,.5,-.1,-.35,.92,.45,-.75,.5,.12,.42,.1,.9,-.12,.34,-.2,.9],10)}guard(t,e){const i=Math.exp(-e*9);t.set([.42,-.5,.75,-.45,.35,.82,-.42,-.35,.82,.62,.42+i*.3,.62],10),t[0]-=.09+i*.05,t[5]=.16-i*.12,t[6]=.25,t[9]=-.25}stagger(t,e){t.fill(0);const i=Math.sin(xt(e)*Math.PI);t[5]=-.42*i,t[2]=-.12*i,t[8]=.35*i,t[0]=-.12*i,t.set([.75,-.3+i*.3,.4,.5,.1,.8,-.75,-.3+i*.3,.4,-.5,.1,.8,.15,.095,.16,-.2*i,-.16,.095,-.34,.2],10)}blade=[new P,new P];hand;hip;gem={value:0};el={value:new $t(0,0,0,0)};arm(t){this.hand.visible=t,this.hip.visible=!t}temper(t){this.gem.value=t}tint(t){this.el.value.set(t?.[0]??0,t?.[1]??0,t?.[2]??0,t?1:0)}makeSword(t,e){const i=[],n=[],s=[],r=[],o=[],l=(g,p,x,M,y,T)=>{const b=g.index?g.toNonIndexed():g;b.computeVertexNormals();const E=b.getAttribute("position"),R=b.getAttribute("normal");for(let S=0;S<E.count;S++)o.push(i.length/3),i.push(E.getX(S)+p,E.getY(S)+x,E.getZ(S)+M),n.push(R.getX(S),R.getY(S),R.getZ(S)),s.push(...y),r.push(...T)},c=new Ji(.026,.034,.74,4,1);c.scale(1,1,.3),l(c,0,.5,0,[.86,.9,.94],[.2,.95,0,1]);const h=new No(.026,.12,4);h.scale(1,1,.3),l(h,0,.93,0,[.86,.9,.94],[.2,.95,0,1]),l(new Rn(.2,.03,.045),0,.12,0,[.72,.56,.3],[.35,.9,0,1]),l(new Ji(.014,.014,.18,8),0,.02,0,[.34,.2,.14],[.8,0,80/255,1]),l(new Fo(.026),0,-.085,0,[.35,.85,.72],[.2,.4,0,1]);const f=new ue;f.setAttribute("position",new Rt(i,3)),f.setAttribute("normal",new Rt(n,3)),f.setAttribute("aCol",new Rt(s,3)),f.setAttribute("aM",new Rt(r,4)),f.setIndex(o),t.uniforms.uGem=this.gem,t.uniforms.uEl=this.el,t.fragmentShader=t.fragmentShader.replace("in vec3 vW,vN,vB,vBN;","uniform float uGem;uniform vec4 uEl;in vec3 vW,vN,vB,vBN;").replace(" gl_FragColor=",` if(vB.y>.14)c+=vec3(.1,.75,.6)*uGem*.16*(.7+.3*sin(uTime*2.5+vB.y*9.));if(vB.y>.14)c=mix(c,uEl.rgb*(.35+.75*vn(vec2(vB.y*7.-uTime*3.5,vB.x*30.))),uEl.w*.72);
 gl_FragColor=`);const u=()=>{const g=new Le,p=new se(f,t);return p.frustumCulled=!1,p.userData.depth=e,g.add(p),this.casters.push(p),g},d=this.J,m=new P(0,1,0),v=d.handR.clone().sub(d.foreR).normalize();this.hand=u(),this.hand.quaternion.setFromUnitVectors(m,v.clone().multiplyScalar(.72).add(new P(0,0,.7)).normalize()),this.hand.position.copy(v).multiplyScalar(.075),this.bones.handR.add(this.hand),this.hip=u(),this.hip.quaternion.setFromUnitVectors(m,new P(.22,-.62,-.75).normalize()),this.hip.position.set(.2,.06,.1),this.bones.hips.add(this.hip),this.arm(!1)}t1=ya();t2=ya();t3=ya();q1=Ss();q2=Ss();q3=Ss();hq=Ss();e=new ai;solve(t,e,i){const n=1-Math.exp(-e*t),s=this.cur,r=this.pose,o=this.bones,l=this.J;for(let u=0;u<30;u++)s[u]+=(r[u]-s[u])*n;let c=0,h=0;i&&(c=xt(i(s[22],s[24]),-.38,.38),h=xt(i(s[26],s[28]),-.38,.38)),this.fl=Ft(this.fl,c,1-Math.exp(-18*t)),this.fr=Ft(this.fr,h,1-Math.exp(-18*t));const f=Math.min(this.fl,this.fr,0);o.hips.position.set(0,l.hips.y+s[0]+f*.9,s[1]),o.hips.quaternion.setFromEuler(this.e.set(s[2],s[3],s[4],"YXZ")),this.hq.copy(o.hips.quaternion),this.q1.setFromEuler(this.e.set(s[5]*.5,s[6]*.5,s[7]*.5,"YXZ")),o.spine.quaternion.copy(this.q1),o.chest.quaternion.copy(this.q1),o.neck.quaternion.setFromEuler(this.e.set(s[8]*.4,s[9]*.4,0)),o.head.quaternion.setFromEuler(this.e.set(s[8]*.6,s[9]*.6,0,"YXZ"));for(const[u,d,m,v]of[["L",10,22,this.fl],["R",16,26,this.fr]]){const g=this.t1.subVectors(l["fore"+u],l["arm"+u]).normalize();this.q1.setFromUnitVectors(g,this.t2.set(s[d],s[d+1],s[d+2]).normalize()),o["arm"+u].quaternion.copy(this.q1);const p=this.t1.subVectors(l["hand"+u],l["fore"+u]).normalize();this.t2.set(s[d+3],s[d+4],s[d+5]).normalize().applyQuaternion(this.q2.copy(this.q1).invert()),o["fore"+u].quaternion.setFromUnitVectors(p,this.t2);const x=this.t1.subVectors(l["thigh"+u],l.hips).applyQuaternion(this.hq).add(o.hips.position),M=this.t2.set(s[m],s[m+1]+v,s[m+2]),y=l["thigh"+u].distanceTo(l["shin"+u]),T=l["shin"+u].distanceTo(l["foot"+u]),b=this.t3.subVectors(M,x);let E=b.length();const R=(y+T)*.997;b.divideScalar(E||1),E=xt(E,.2,R);const S=xt((y*y+E*E-T*T)/(2*y*E),-1,1),w=Math.sqrt(1-S*S)*y,D=new P(u==="L"?.12:-.12,0,1);D.addScaledVector(b,-D.dot(b)).normalize();const z=x.clone().addScaledVector(b,S*y).addScaledVector(D,w),B=x.clone().addScaledVector(b,E);this.rot(l["thigh"+u],l["shin"+u],x,z,this.q1),o["thigh"+u].quaternion.copy(this.q2.copy(this.hq).invert()).multiply(this.q1),this.rot(l["shin"+u],l["foot"+u],z,B,this.q3),o["shin"+u].quaternion.copy(this.q2.copy(this.q1).invert()).multiply(this.q3),this.q1.setFromEuler(this.e.set(s[m+3],u==="L"?.12:-.12,0,"YXZ")),o["foot"+u].quaternion.copy(this.q2.copy(this.q3).invert()).multiply(this.q1),o["toe"+u].quaternion.setFromEuler(this.e.set(-Math.max(0,Math.min(s[m+3],.7))*.8*(s[m+1]<.2?1:0),0,0))}this.pivot.position.set(0,.62,0),this.pivot.rotation.x=this.roll,this.pivot.children[0].position.set(0,-.62,0)}fl=0;fr=0;rot(t,e,i,n,s){const r=e.clone().sub(t).normalize(),o=n.clone().sub(i).normalize();s.setFromUnitVectors(r,o)}updateCape(t,e,i,n,s){this.root.updateMatrixWorld(!0),this.blade[0].set(0,.2,0).applyMatrix4(this.hand.matrixWorld),this.blade[1].set(0,1,0).applyMatrix4(this.hand.matrixWorld);const r=this.bones.chest.matrixWorld,o=this.cp,l=this.co,c=this.t1,h=Math.min(3,Math.max(1,Math.round(t/.012))),f=Math.min(t/h,.02),u=T=>{const b=T/(Se-1)-.5,E=b*2.6;return c.set(Math.sin(E)*.168,1.445-this.J.chest.y-Math.abs(b)*.03,-Math.cos(E)*.128-.012-this.J.chest.z).applyMatrix4(r)};if(!this.init||Math.hypot(o[0]-u(0).x,o[2]-c.z,o[1]-c.y)>2){this.init=!0;for(let T=0;T<ei;T++)for(let b=0;b<Se;b++){u(b);const E=(T*Se+b)*3;o[E]=l[E]=c.x,o[E+1]=l[E+1]=c.y-T*.1,o[E+2]=l[E+2]=c.z}}const d=tt.uWind.value,m=[],v=T=>new P().setFromMatrixPosition(this.bones[T].matrixWorld),g=v("hips"),p=v("chest");p.lerp(v("neck"),.45),m.push([g,p,.17]);for(const T of["L","R"])m.push([v("thigh"+T),v("shin"+T),.12],[v("shin"+T),v("foot"+T),.085],[v("arm"+T),v("fore"+T),.06]);const x=.098,M=new P,y=new P;for(let T=0;T<h;T++){for(let b=1;b<ei;b++)for(let E=0;E<Se;E++){const R=(b*Se+E)*3,S=Math.sin(i*3.1+b*.6+E*.35)*.5+Math.sin(i*7.3+b*1.1-E)*.3,w=(d.x*d.z*2.4-e.x*1.15)*(1+S*.6),D=(d.y*d.z*2.4-e.z*1.15)*(1+S*.6),z=(s?-1.5:-9.8)-e.y*1.1+S*1.2;for(let B=0;B<3;B++){const H=o[R+B],W=(H-l[R+B])*.965;l[R+B]=H,o[R+B]=H+W+[w,z,D][B]*f*f}}for(let b=0;b<4;b++){for(let R=0;R<Se;R++)u(R),o[R*3]=c.x,o[R*3+1]=c.y,o[R*3+2]=c.z;const E=(R,S,w,D)=>{M.set(o[S*3]-o[R*3],o[S*3+1]-o[R*3+1],o[S*3+2]-o[R*3+2]);const z=M.length()||1e-5,B=R<Se?0:.5,H=S<Se?0:R<Se?1:.5;M.multiplyScalar((z-w)/z*D),o[R*3]+=M.x*B,o[R*3+1]+=M.y*B,o[R*3+2]+=M.z*B,o[S*3]-=M.x*H,o[S*3+1]-=M.y*H,o[S*3+2]-=M.z*H};for(let R=0;R<ei;R++)for(let S=0;S<Se;S++){const w=R*Se+S;R<ei-1&&E(w,w+Se,x,1),S<Se-1&&R&&E(w,w+1,.062+R*.0062,.9),R<ei-2&&E(w,w+Se*2,x*2,.25)}if(b>1)for(let R=Se*3;R<o.length;R+=3){for(const[S,w,D]of m){M.subVectors(w,S),y.set(o[R]-S.x,o[R+1]-S.y,o[R+2]-S.z);const z=xt(y.dot(M)/M.lengthSq());y.addScaledVector(M,-z);const B=y.length();if(B<D){const H=(D-B)/(B||1);o[R]+=y.x*H,o[R+1]+=y.y*H,o[R+2]+=y.z*H}}o[R+1]<n+.03&&(o[R+1]=n+.03)}}}this.capeGeo.getAttribute("position").needsUpdate=!0,this.capeGeo.computeVertexNormals(),this.capeMesh.matrixAutoUpdate=!1}}const Ma=[[.46,.17,1],[.44,.15,1.1],[.74,.31,1.9]],hr=.3,jn=new P(0,1,0);class wm{constructor(t,e){this.w=t,this.hero=e}w;hero;pos=new P;vel=new P;yaw=0;state="air";hp=100;maxHp=100;st=100;maxSt=100;tired=!1;stIdle=0;t=0;phase=0;cphase=0;sT=0;landK=0;airT=0;peak=0;climbT=0;noClimb=0;turn=0;n=new P(0,1,0);g=new P;a=new P;b=new P;quat=new Ze;vq=new Ze;vis=new P;slopeF=0;ripple=0;climbMv=0;aim=null;swing=0;guarding=!1;guardT=9;safeHold=!1;boost=0;abuf=0;hitDone=!1;armed=0;kx=0;kz=0;safe=new P;safeT=0;waterY=-1/0;grounded=!1;bank=0;buf=0;coy=0;on=()=>{};flow=[0,0];spawn(t,e,i,n=0){this.pos.set(t,e,i),this.vel.set(0,0,0),this.yaw=n,this.state="ground",this.vis.copy(this.pos),this.safe.copy(this.pos),this.quat.setFromAxisAngle(jn,n),this.vq.copy(this.quat),this.peak=e}use(t){this.st=Math.max(0,this.st-t),this.stIdle=0,this.st<=0&&!this.tired&&(this.tired=!0,this.on("tired"))}hurt(t){this.state!=="down"&&(this.hp=Math.max(0,this.hp-t),this.on("hurt",t),this.hp<=0&&(this.set("down"),this.on("down")))}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}set(t){this.state=t,this.sT=0}gather(){this.set("gather"),this.vel.set(0,0,0)}face(t){this.yaw=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)}update(t,e){const i=Math.max(1,Math.ceil(t/.0334));for(let n=0;n<i;n++)this.step(t/i,n?{...e,jump:!1,dodge:!1,glide:!1,interact:!1,attack:!1}:e);this.animate(t,e)}step(t,e){this.t+=t,this.sT+=t,this.stIdle+=t,this.noClimb=Math.max(0,this.noClimb-t),this.landK=Math.max(0,this.landK-t*3.4),this.buf=e.jump?.14:Math.max(0,this.buf-t);const i=Math.min(1,Math.hypot(e.x,e.y)),n=Math.atan2(e.x,-e.y),s=e.yaw+Math.PI-n,r=i>.08?Math.sin(s):0,o=i>.08?Math.cos(s):0,l=this.w,c=this.pos,h=this.vel;this.waterY=l.d.water(c.x,c.z,this.flow),l.cave.inside(c)&&c.y<l.d.height(c.x,c.z)-2&&(this.waterY=-1/0);const f=this.waterY-c.y;this.tired&&this.st>this.maxSt*.28&&(this.tired=!1),(this.state==="ground"||this.state==="gather")&&this.stIdle>.65&&(this.st=Math.min(this.maxSt,this.st+26*t)),this.abuf=e.attack?.28:Math.max(0,this.abuf-t),this.armed=Math.max(0,this.armed-t),this.boost=Math.max(0,this.boost-t*3.2);const u=e.guard&&this.state==="ground"&&!this.tired&&f<.6;switch(u&&!this.guarding&&(this.guardT=0),this.guardT+=t,this.guarding=u,u&&(this.armed=4),this.state){case"attack":{const[d,m]=Ma[this.swing],v=this.sT/d;this.aim&&this.sT<m&&(this.yaw=Te(this.yaw+Te(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-18*t))));const g=this.aim?xt((this.aim.d-1.35)/Math.max(m-this.sT,.05),0,11):3.2,p=this.sT<m?g:0;if(h.x=qt(h.x,Math.sin(this.yaw)*p,22,t),h.z=qt(h.z,Math.cos(this.yaw)*p,22,t),!this.hitDone&&this.sT>=m&&(this.hitDone=!0,this.on("swing",this.swing)),e.dodge&&!this.tired&&this.sT>m*.5){this.dodge(i,s);break}if(this.hitDone&&this.abuf>0&&v>.62){this.strike((this.swing+1)%3,i,s);break}(v>=1||this.hitDone&&v>.8&&i>.3)&&this.set("ground"),this.drop(t,0,0),f>1.28&&this.set("swim");break}case"plunge":h.x*=Math.exp(-3*t),h.z*=Math.exp(-3*t),h.y=Math.min(h.y-40*t,-17),this.peak=c.y,this.fall(t,0,0),this.state==="ground"&&(this.swing=2,this.set("attack"),this.sT=.34,this.hitDone=!0,this.on("swing",3));break;case"stagger":h.x=this.kx*Math.max(0,1-this.sT/.34),h.z=this.kz*Math.max(0,1-this.sT/.34),this.drop(t,0,0),this.sT>.42&&this.set("ground");break;case"gather":this.sT>.75&&this.set("ground"),this.drop(t,0,0);break;case"down":h.multiplyScalar(Math.exp(-3*t)),this.fall(t,0,0);break;case"ground":case"roll":{const d=this.state==="roll";let m=i<.08?0:i<.55?1.75:Ft(3.4,5.2,(i-.55)/.45);e.dash&&i>.3&&!this.tired&&!d&&(m=8.3,this.use(13*t),this.on("dashing")),f>.35&&(m*=Ft(1,.45,xt((f-.35)/.9)));const g=this.n.x*r+this.n.z*o;if(m*=1+xt(g,-.6,.3)*.55,u&&(m=Math.min(m,1.5),this.aim&&(this.yaw=Te(this.yaw+Te(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-10*t))))),d){const p=Xt(.55,.15,this.sT);h.x=Math.sin(this.yaw)*(3+6*p),h.z=Math.cos(this.yaw)*(3+6*p),this.sT>.56&&this.set("ground")}else{const p=m>Math.hypot(h.x,h.z)?9:11;if(h.x=qt(h.x,r*m,p,t),h.z=qt(h.z,o*m,p,t),i>.08&&!(u&&this.aim)){const x=Te(s-this.yaw),M=x*(1-Math.exp(-11*t));this.yaw=Te(this.yaw+M),this.turn=qt(this.turn,xt(x*1.2,-1,1),8,t)}else this.turn=qt(this.turn,0,8,t)}if(this.buf>0&&!d&&(this.buf=0,!this.tired)){h.y=7.7,this.use(5),this.set("air"),this.airT=1,this.peak=c.y,c.y+=.05,this.on("jump");break}if(e.dodge&&!d&&!this.tired)this.dodge(i,s);else if(this.abuf>0&&!d&&f<.9){this.strike(0,i,s);break}this.drop(t,r,o),f>1.28&&(this.set("swim"),this.on("splash",1));break}case"air":{if(this.airT+=t,h.x=qt(h.x,r*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),i>.1?2.4:.4,t),h.z=qt(h.z,o*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),i>.1?2.4:.4,t),i>.1&&(this.yaw=Te(this.yaw+Te(s-this.yaw)*(1-Math.exp(-5*t)))),h.y-=(h.y>0&&!e.jumpHeld?30:19.5)*t,h.y=Math.max(h.y,-46),this.peak=Math.max(this.peak,c.y),this.buf>0&&this.airT<.12&&(this.buf=0,h.y=7.7,this.airT=1,this.on("jump")),this.abuf>0&&l.down(c.x,c.y+.1,c.z,2.2)===null){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}if((e.glide||e.jump&&this.airT>.25&&h.y<5)&&!this.tired&&l.down(c.x,c.y+.1,c.z,l.updrafts.some(d=>Math.hypot(c.x-d.x,c.z-d.z)<d.r+.5&&Math.abs(c.y-d.y)<4)?.5:1.6)===null){this.set("glide"),h.y=Math.max(h.y*.25,-4),this.on("glide");break}this.fall(t,r,o);break}case"glide":{const d=e.dash;if(this.use((d?1.2:3)*t),this.abuf>0){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}const m=l.water?this.wind:jn,v=Math.sin(this.yaw),g=Math.cos(this.yaw);if(i>.1){const b=Te(s-this.yaw);this.yaw=Te(this.yaw+xt(b,-1.9*t,1.9*t)),this.bank=qt(this.bank,xt(b,-1,1),3,t)}else this.bank=qt(this.bank,0,3,t);const p=v*m.x+g*m.z,x=i>.1?Math.max(0,Math.cos(Te(s-this.yaw))):.35,M=5.2+5.4*x+(d?6.5:0)+this.boost;h.x=qt(h.x,v*M+m.x*2.2,1.5,t),h.z=qt(h.z,g*M+m.z*2.2,1.5,t);let y=d?-13.5:-1.75-x*.35+this.boost*.28+xt(-p-.9,0,1.4)*(d?0:.7);for(const b of l.updrafts)Math.hypot(c.x-b.x,c.z-b.z)<b.r&&c.y>b.y-1&&c.y<b.y+b.h&&(y=6.5*Xt(b.h,b.h*.6,c.y-b.y)-1);const T=l.d.height(c.x,c.z);{const b=l.d.normal(c.x+m.x*9,c.z+m.z*9,[0,1,0],8),E=-(b[0]*m.x+b[2]*m.z);E>.12&&c.y-T<60&&!d&&(y+=E*4.2*Xt(60,15,c.y-T))}if(h.y=qt(h.y,y,3.2,t),this.peak=c.y,e.glide||e.dodge||this.tired){this.set("air"),this.airT=1,this.on("glideEnd");break}this.fall(t,r,o);break}case"climb":this.climb(t,e,i);break;case"swim":{if(e.jump||i>.3){const p=l.floes.find(x=>Math.hypot(c.x-x.x,c.z-x.z)<x.r+.75&&Math.abs(x.y-this.waterY)<.6&&x.t<16&&(e.jump||(x.x-c.x)*r+(x.z-c.z)*o>0));if(p){const x=Math.hypot(c.x-p.x,c.z-p.z)||1,M=Math.min(1,p.r*.55/x);c.set(p.x+(c.x-p.x)*M,p.y,p.z+(c.z-p.z)*M),h.set(0,0,0),this.n.set(0,1,0),this.set("ground"),this.on("mantle");break}}const d=e.dash&&!this.tired&&i>.2,m=(d?4:2.35)*i;h.x=qt(h.x,r*m+this.flow[0],3.5,t),h.z=qt(h.z,o*m+this.flow[1],3.5,t),i>.08?(this.yaw=Te(this.yaw+Te(s-this.yaw)*(1-Math.exp(-5*t))),this.use((d?11:2.6)*t)):this.use(.7*t);const v=this.waterY-1.36+Math.sin(this.t*1.9)*.035;if(h.y=qt(h.y,xt((v-c.y)*5,-3,3),9,t),this.move(t),e.glide||e.dodge){this.set("dive"),h.y=-2.6,this.on("dive");break}if(this.st<=0){this.drown();break}const g=l.down(c.x,c.y+1.1,c.z,1.4);if(this.waterY===-1/0){this.set("air");break}g!==null&&this.waterY-g<1.15?(c.y=g,this.set("ground")):e.jump&&i>.1?this.tryClimb(r,o,1):i>.3&&this.tryClimb(r,o,t);break}case"dive":{const d=Math.cos(e.pitch),m=-e.y,v=e.dash&&!this.tired?4.2:2.7,g=-Math.sin(e.yaw),p=-Math.cos(e.yaw);if(this.use((e.dash?9:4.6)*t),this.a.set(g*d*m+Math.cos(e.yaw)*e.x,-Math.sin(e.pitch)*m+(e.jumpHeld?1:0),p*d*m-Math.sin(e.yaw)*e.x),this.a.lengthSq()>1&&this.a.normalize(),h.x=qt(h.x,this.a.x*v+this.flow[0]*.5,3,t),h.y=qt(h.y,this.a.y*v+.18,3,t),h.z=qt(h.z,this.a.z*v+this.flow[1]*.5,3,t),Math.hypot(h.x,h.z)>.3&&(this.yaw=Te(this.yaw+Te(Math.atan2(h.x,h.z)-this.yaw)*(1-Math.exp(-5*t)))),this.move(t),this.waterY===-1/0){this.set("air");break}c.y>this.waterY-1.36&&h.y>-.3&&this.sT>.5&&(this.set("swim"),this.on("splash",.4)),this.st<=0&&this.drown();break}}c.y<-70&&this.drown(),this.ripple=qt(this.ripple,f>0&&this.state!=="dive"?xt(Math.hypot(h.x,h.z)/3,.15,1):0,5,t),this.safeT+=t,this.state==="ground"&&this.safeT>1.2&&!this.safeHold&&f<.3&&this.n.y>.85&&!l.floes.some(d=>Math.hypot(d.x-c.x,d.z-c.z)<d.r+.3)&&(this.safeT=0,this.safe.copy(c))}strike(t,e,i){this.abuf=0,this.swing=t,this.hitDone=!1,this.armed=5,!this.aim&&e>.1&&(this.yaw=i),this.set("attack"),this.on("swingStart",t)}dodge(t,e){t>.1&&(this.yaw=e),this.use(15),this.set("roll"),this.on("dodge")}knock(t,e,i){if(this.state!=="down"){if(this.state==="climb"){this.leave();return}if(this.state!=="ground"&&this.state!=="attack"&&this.state!=="roll"){this.vel.x+=t*i,this.vel.z+=e*i;return}this.kx=t*i,this.kz=e*i,this.yaw=Math.atan2(-t,-e),this.set("stagger"),this.armed=4}}wind=new P(.8,0,.6);slick=0;slipT=0;drown(){this.on("drown"),this.hurt(18),this.state!=="down"&&(this.spawn(this.safe.x,this.safe.y+.05,this.safe.z,this.yaw),this.st=this.maxSt*.5)}push(t){const e=this.pos,i=this.w;let n=!1;for(const s of t)for(let r=0;r<2;r++){const o=i.solid(e.x,e.y+s,e.z);if(o>hr)break;i.grad(e.x,e.y+s,e.z,this.g),s<1.6&&(this.g.y=Math.min(this.g.y,0));const l=this.g.length();if(l<.1)break;this.g.divideScalar(l);const c=Math.min(hr-o,.35);e.addScaledVector(this.g,c);const h=this.vel.dot(this.g);h<0&&this.vel.addScaledVector(this.g,-h),n=!0}return n}move(t){this.pos.addScaledVector(this.vel,t);const e=this.pos,i=this.w;for(const n of[.35,1,1.5]){const s=i.solid(e.x,e.y+n,e.z);if(s<hr){i.grad(e.x,e.y+n,e.z,this.g),e.addScaledVector(this.g,hr-s);const r=this.vel.dot(this.g);r<0&&this.vel.addScaledVector(this.g,-r)}}}drop(t,e,i){const n=this.pos,s=this.vel,r=this.w,o=n.x,l=n.z;n.x+=s.x*t,n.z+=s.z*t,this.push([.78,1.45]);let c=r.down(n.x,n.y+.62,n.z,1.25);if(c===null&&r.solid(n.x,n.y+.62,n.z)<0&&(n.x=o,n.z=l,s.x*=.3,s.z*=.3,c=r.down(n.x,n.y+.62,n.z,1.25)),c===null){this.state==="ground"||this.state==="roll"||this.state==="attack"?(this.set("air"),this.airT=0,this.peak=n.y,s.y=-1):n.y-=6*t;return}r.grad(n.x,c+.06,n.z,this.g,.28),this.n.lerp(this.g,1-Math.exp(-14*t)).normalize();const h=r.hitClimb,f=s.x*this.n.x+s.z*this.n.z;if(this.g.y<.66&&this.n.y<.72){if((e||i)&&f<.2&&h&&this.st>6&&!this.tired&&this.noClimb<=0&&this.enter(this.g))return;n.x+=this.g.x*5.5*t,n.z+=this.g.z*5.5*t,c=r.down(n.x,n.y+.62,n.z,1.4)??n.y-6*t}n.y=c,s.y=0,this.grounded=!0,(e||i)&&this.state==="ground"&&this.tryClimb(e,i,t)}tryClimb(t,e,i){const n=this.pos,s=this.w;if(this.tired||this.noClimb>0||this.st<6)return!1;const r=.42;return s.solid(n.x+t*r,n.y+1,n.z+e*r)<.1&&s.hitClimb&&(s.grad(n.x+t*.25,n.y+1,n.z+e*.25,this.g,.2),s.hitClimb&&this.g.y<.6&&this.g.x*t+this.g.z*e<-.5&&s.solid(n.x+t*.5,n.y+1.5,n.z+e*.5)<.25)?(this.climbT+=i,this.climbT>.13?this.enter(this.g):!1):(this.climbT=0,!1)}enter(t){return this.n.copy(t),this.climbT=0,this.vel.set(0,0,0),this.set("climb"),this.on("climb"),!0}climb(t,e,i){const n=this.pos,s=this.w,r=this.n,o=.95,l=this.a.copy(n).addScaledVector(jn,o),c=this.b.crossVectors(jn,r).normalize(),h=new P().crossVectors(r,c),f=e.dash&&!this.tired,u=f?2.5:1.55;i>.08?(l.addScaledVector(c,e.x*u*t).addScaledVector(h,-e.y*u*t),this.use((f?13:6.2)*t)):this.use(1.1*t),this.climbMv=qt(this.climbMv,i,8,t),this.cphase+=i*t*(f?1.5:.95);for(let v=0;v<2;v++){const g=s.solid(l.x,l.y,l.z);if(s.grad(l.x,l.y,l.z,this.g,.3),l.addScaledVector(this.g,.42-g),v===0&&g>1.1){this.leave();return}}const d=s.hitClimb;r.lerp(this.g,1-Math.exp(-9*t)).normalize(),this.yaw=Math.atan2(-r.x,-r.z),n.copy(l).addScaledVector(jn,-o),this.slip>0?(this.slip-=t,n.addScaledVector(h,-3.4*t)):this.slick>.35&&i>.2&&r.y<.5&&this.leap<=0&&(this.slipT+=t*this.slick*(f?1.6:1),this.slipT>2.6&&(this.slipT=Math.random()*.5,this.slip=.3,this.use(5),this.on("slide")));const m=s.solid(l.x-r.x*.75,l.y+.78,l.z-r.z*.75);if(-e.y>.2&&(m>.4||r.y>.55)){const v=l.x-r.x*.85,g=l.z-r.z*.85,p=s.down(v,l.y+1.15,g,2);if(p!==null&&p>n.y+.25&&(s.grad(v,p+.06,g,this.g,.28),this.g.y>.6)){n.set(v,p,g),this.n.copy(this.g),this.set("ground"),this.noClimb=.35,this.on("mantle");return}}if(r.y>.74){const v=s.down(n.x,n.y+1,n.z,2.2);v!==null&&(n.y=v),this.set("ground"),this.noClimb=.3;return}if(e.y>.3){const v=s.down(l.x+r.x*.12,l.y,l.z+r.z*.12,1.05);if(v!==null&&(s.grad(l.x+r.x*.12,v+.06,l.z+r.z*.12,this.g,.2),this.g.y>.7)){n.y=v,n.x+=r.x*.1,n.z+=r.z*.1,this.set("ground"),this.noClimb=.4;return}}if(!d){this.on("slip"),this.leave();return}if(this.waterY>n.y+1.4){this.set("swim"),this.noClimb=.6;return}if(e.jump&&this.st>12){if(this.use(13),this.on("jump"),e.y>.3||i<.1){this.leave(),this.vel.set(r.x*5,6.2,r.z*5),this.yaw=Math.atan2(r.x,r.z);return}n.addScaledVector(h,0),this.leap=.22,this.leapX=e.x}this.leap>0&&(this.leap-=t,n.addScaledVector(h,6*t).addScaledVector(c,this.leapX*3*t)),(e.dodge||e.glide||this.st<=0)&&this.leave()}slip=0;leap=0;leapX=0;leave(){this.pos.addScaledVector(this.n,.12),this.set("air"),this.airT=1,this.noClimb=.45,this.vel.set(this.n.x*1.5,0,this.n.z*1.5),this.peak=this.pos.y}fall(t,e,i){const n=this.pos,s=this.vel,r=this.w,o=n.y;if(n.addScaledVector(s,t),this.push([.6,1.45]),s.y>0&&r.solid(n.x,n.y+1.75,n.z)<.05&&(s.y=0),this.waterY>n.y+.9&&this.state!=="down"){const l=-s.y;this.on("splash",xt(l/14,.3,1.6)),this.set(l>13?"dive":"swim"),s.y*=.35;return}if(s.y<=.1){const l=r.down(n.x,Math.max(o,n.y)+.45,n.z,Math.max(o-n.y,0)+.5);if(l!==null&&l>=n.y-.02){r.grad(n.x,l+.06,n.z,this.g,.28);const c=-s.y;if(n.y=l,this.state==="down"){s.y=0;return}if(this.g.y<.5&&this.g.y>-.2){this.n.copy(this.g),s.addScaledVector(this.g,-Math.min(0,s.dot(this.g))),n.addScaledVector(this.g,.05),(e||i)&&e*this.g.x+i*this.g.z<-.3&&!this.tired&&r.hitClimb&&this.noClimb<=0&&this.enter(this.g);return}this.n.copy(this.g),s.y=0,this.set("ground"),this.coy=0,this.landK=xt(c/13,0,1),this.on("land",c),c>17.5&&this.hurt((c-17.5)*6.2);return}}(e||i)&&this.airT>.12&&this.tryClimb(e,i,t*1.6)}animate(t,e){const i=this.hero,n=this.state,s=Math.hypot(this.vel.x,this.vel.z),r=i.pose;let o=14,l=!1;i.roll=qt(i.roll,0,30,t);const c=this.quat.setFromAxisAngle(jn,this.yaw);if(n==="ground"){if(s>.25){const d=Xt(5.6,7.8,s),m=Ft(Ft(1.08,.7,xt((s-1.6)/3.4)),.56,d),v=this.phase;this.phase=(this.phase+t/m)%1,Math.floor(v*2)!==Math.floor(this.phase*2)&&this.on("step",s);const g=(this.n.x*this.vel.x+this.n.z*this.vel.z)/s;this.slopeF=qt(this.slopeF,-g,6,t),i.gait(r,this.phase,s,m,d,this.turn,this.slopeF),o=26}else i.idle(r,this.t);this.guarding&&(i.guard(r,this.guardT),o=30),this.landK>0&&i.land(r,this.landK),this.tired&&s<.3&&(r[Ts.srx]+=.4+Math.sin(this.t*6)*.05,r[Ts.hy]-=.05),l=s<3}else if(n==="attack")i.slash(r,this.swing,this.sT/Ma[this.swing][1],this.sT/Ma[this.swing][0]),o=34,l=!0;else if(n==="plunge")i.plunge(r),o=20;else if(n==="stagger")i.stagger(r,this.sT/.42),o=26,l=!0;else if(n==="gather")i.gather(r),o=9;else if(n==="air")i.air(r,this.vel.y,this.t),o=10;else if(n==="glide")i.glide(r,this.t,this.bank),o=8;else if(n==="roll")i.rollPose(r),o=22,i.roll=Xt(0,.5,this.sT)*Math.PI*2,this.sT>.5&&(i.roll=0);else if(n==="climb"){i.climb(r,this.cphase,this.climbMv);const d=Math.asin(xt(this.n.y,-.8,.95));c.multiply(new Ze().setFromAxisAngle(new P(1,0,0),d))}else if(n==="swim"||n==="dive"){const d=xt(s/2+(n==="dive"?Math.abs(this.vel.y)/2:0));this.phase=(this.phase+t*Ft(.45,.85,d))%1,i.swim(r,this.phase,d,n==="dive"),o=9;const m=n==="dive"?Math.PI/2-Math.atan2(this.vel.y,Math.max(s,.4))*.9:d>.15?1.3:.06;c.multiply(new Ze().setFromAxisAngle(new P(1,0,0),m))}else n==="down"&&(r.fill(0),r.set([.7,-.5,.4,.8,-.4,.3,-.7,-.4,.5,-.6,-.3,.7,.14,.12,.05,.6,-.16,.13,-.1,.6],Ts.uLx),r[Ts.hy]=-.02,c.multiply(new Ze().setFromAxisAngle(new P(1,0,0),Math.min(1,this.sT*1.7)**2*1.5)),o=6);this.vq.slerp(c,1-Math.exp(-(n==="swim"||n==="dive"||n==="climb"||n==="down"?7:18)*t));const h=n==="ground"||n==="gather"?qt(this.vis.y,this.pos.y,22,t):this.pos.y;if(this.vis.set(this.pos.x,Math.abs(h-this.pos.y)>.8?this.pos.y:h,this.pos.z),n==="climb"){const d=Math.sin(Math.asin(xt(this.n.y,-.8,.95)));this.vis.addScaledVector(this.n,-.16-0*d),this.a.set(0,.95,0).applyQuaternion(this.vq),this.vis.x+=0-this.a.x,this.vis.y+=.95-this.a.y,this.vis.z+=0-this.a.z}(n==="swim"||n==="dive")&&(this.a.set(0,1.28,0).applyQuaternion(this.vq),this.vis.x-=this.a.x,this.vis.y+=1.24-this.a.y,this.vis.z-=this.a.z),i.root.position.copy(this.vis),i.root.quaternion.copy(this.vq);const f=Math.cos(this.yaw),u=Math.sin(this.yaw);i.glider.visible=n==="glide",n==="glide"?(i.glider.rotation.set(.05,0,-this.bank*.28),i.glider.scale.setScalar(qt(i.glider.scale.x,1,14,t))):i.glider.scale.setScalar(.25),i.arm(this.armed>0&&n!=="climb"&&n!=="glide"&&n!=="swim"&&n!=="dive"),i.solve(t,o,l?(d,m)=>{const v=this.vis.x+d*f+m*u,g=this.vis.z-d*u+m*f,p=this.w.down(v,this.vis.y+.5,g,1);return p===null?0:p-this.vis.y}:void 0),i.updateCape(t,this.vel,this.t,this.pos.y-(n==="ground"?0:9),n==="swim"||n==="dive")}get rippleAmt(){return this.ripple}}class bm{group=new Le;N=220;p=new Float32Array(this.N*3);v=new Float32Array(this.N*3);a=new Float32Array(this.N*4);c=new Float32Array(this.N*3);life=new Float32Array(this.N);k=0;g=new ue;px={value:900};birds;bd=[];constructor(t){const e=(s,r,o,l)=>{const c=new Pc(s,new Qt({uniforms:xe({uPx:this.px}),transparent:!0,depthWrite:!1,blending:l?Li:Cn,vertexShader:Ei+"uniform float uPx;"+r,fragmentShader:pe+o}));return c.frustumCulled=!1,c.renderOrder=16,this.group.add(c),c};{const r=new ue,o=new Float32Array(720);for(let l=0;l<720;l++)o[l]=Math.random();r.setAttribute("position",new ne(o,3)),e(r,"out vec3 vC;out float vA;void main(){vec3 B=vec3(34,9,34);vec3 q=position*B+vec3(uWind.x*uTime*.5+sin(uTime*.5+position.y*30.)*.6,sin(uTime*.4+position.x*40.)*.7+uTime*.05,uWind.y*uTime*.5+cos(uTime*.45+position.z*30.)*.6);q=mod(q-uCam+B*.5,B)-B*.5+uCam;float gy=H(q.xz);float fl=step(.55,uNight);q.y=mix(q.y,gy+.4+position.y*1.8,fl);float ok=step(gy+.1,q.y)*step(position.x*.9+.1,mix(.7,masks(q.xz).r*.6+.35,fl));vec4 m=viewMatrix*vec4(q,1.);float d=-m.z;float bl=pow(.5+.5*sin(uTime*(1.3+position.z)+position.x*60.),4.);vC=mix((uSunCol*.35+uAmbUp*.3)*vec3(1.,.95,.7),vec3(.55,1.1,.18)*bl*1.5,fl);vA=ok*smoothstep(17.,9.,d)*smoothstep(.6,2.,d)*mix(.55,1.,fl)*(1.-uUnder);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*mix(.022,.07,fl)/d,1.,24.);}","in vec3 vC;in float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vC*vA*smoothstep(1.,0.,r),1.);}",!0)}{const s=90*t.updrafts.length,r=new ue,o=new Float32Array(s*3),l=new Float32Array(s*3);t.updrafts.forEach((c,h)=>{for(let f=0;f<90;f++){const u=Math.random()*6.28,d=Math.sqrt(Math.random())*c.r;o.set([c.x+Math.cos(u)*d,c.y,c.z+Math.sin(u)*d],(h*90+f)*3),l.set([Math.random(),c.h,.5+Math.random()],(h*90+f)*3)}}),r.setAttribute("position",new ne(o,3)),r.setAttribute("aS",new ne(l,3)),e(r,"in vec3 aS;out float vA;void main(){float t=fract(uTime*.16*aS.z+aS.x);vec3 q=position;q.y+=t*aS.y;q.xz+=vec2(sin(t*9.+aS.x*40.),cos(t*8.+aS.x*30.))*.5;vec4 m=viewMatrix*vec4(q,1.);vA=smoothstep(0.,.1,t)*smoothstep(1.,.5,t)*.35*smoothstep(150.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*.3/-m.z,2.,60.);}","in float vA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=abs(q.x)*7.+q.y*q.y;gl_FragColor=vec4((uAmbUp*.6+uSunCol*.15)*vA*smoothstep(1.,0.,r),1.);}",!0)}this.g.setAttribute("position",new ne(this.p,3).setUsage(Fe)),this.g.setAttribute("aA",new ne(this.a,4).setUsage(Fe)),this.g.setAttribute("aC",new ne(this.c,3).setUsage(Fe)),this.p.fill(-999),e(this.g,"in vec4 aA;in vec3 aC;out vec4 vA;out vec3 vC;out vec3 vW;void main(){vA=aA;vC=aC;vW=position;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*aA.x/max(-m.z,.1),1.,300.);}","in vec4 vA;in vec3 vC,vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.||vA.y<.004)discard;float a=vA.y*(1.-r);if(vA.z<.5)a*=.45+.8*vn(q*2.3+vA.w);vec3 c=vA.z>1.5?vC:vC*(uSunCol*.45*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(vA.z>1.5?c:fog(c,vW),a);}",!1);const i=new ue;i.setAttribute("position",new Rt([0,0,.28,0,0,-.3,.75,0,-.12,0,0,.28,-.75,0,-.12,0,0,-.3],3)),this.birds=new xo(i,new Qt({side:de,uniforms:xe(),vertexShader:"uniform float uTime;out vec3 vW;void main(){vec3 p=position;float k=float(gl_InstanceID);float f=sin(uTime*(7.+fract(k*.37)*3.)+k)*step(.0,sin(uTime*.6+k*1.7)+.35);p.y+=abs(p.x)*(f*.7+.15);vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pe+"in vec3 vW;void main(){gl_FragColor=vec4(fog(vec3(.045,.045,.05)*(uAmbUp*1.5+uSunCol*.2),vW),1.);}"}),26),this.birds.frustumCulled=!1,this.group.add(this.birds);const n=t.water.falls[0];for(let s=0;s<26;s++){const r=Math.floor(s/9),o=[new P(150,84,-60),new P(n.x-60,128,n.z+60),new P(-40,128,420)][r];this.bd.push({o,r:60+r*22+Math.random()*14,s:.075+Math.random()*.012,p:r*2+Math.random()*.7})}}emit(t,e,i,n,s){for(let r=0;r<n;r++){const o=this.k=(this.k+1)%this.N,l=Math.random()*6.28,c=Math.random()*s.v;this.p.set([t+Math.cos(l)*.12,e,i+Math.sin(l)*.12],o*3),this.v.set([Math.cos(l)*c,s.up*(.4+Math.random()*.8),Math.sin(l)*c],o*3),this.a.set([s.size*(.6+Math.random()*.8),s.a,s.kind??0,Math.random()*50],o*4),this.c.set(s.col,o*3),this.life[o]=s.life*(.6+Math.random()*.6)}}update(t,e){for(let o=0;o<this.N;o++){if(this.life[o]<=0){this.a[o*4+1]=0;continue}this.life[o]-=t;const l=this.a[o*4+2];this.v[o*3+1]-=(l===1?9:l>1.5?-.4:-.2)*t;for(let c=0;c<3;c++)this.v[o*3+c]*=Math.exp(-(l===1?.4:2)*t),this.p[o*3+c]+=this.v[o*3+c]*t;l<.5&&(this.a[o*4]+=t*.9),this.a[o*4+1]*=Math.exp(-t*2.4)*(this.life[o]<.2?xt(this.life[o]/.2,.6,1):1)}for(const o of["position","aA","aC"])this.g.getAttribute(o).needsUpdate=!0;const i=new Bt,n=new Ze,s=new P(1,1,1),r=new P;this.birds.visible=tt.uNight.value<.6,this.bd.forEach((o,l)=>{const c=o.p+e*o.s;r.set(o.o.x+Math.cos(c)*o.r,o.o.y+Math.sin(c*3+l)*5,o.o.z+Math.sin(c)*o.r),n.setFromEuler(new ai(0,-c,-.25,"YXZ")),i.compose(r,n,s),this.birds.setMatrixAt(l,i)}),this.birds.instanceMatrix.needsUpdate=!0}}class Sm{constructor(t){this.d=t,this.add(6,2600,3,0,17,.019,.42,1),this.add(8,1500,2,14,44,.036,.46,2),this.add(16,1500,1,40,120,.085,.5,3),this.flowers()}d;group=new Le;density=1;range=1;lods=[];fr=new Ir;pm=new Bt;sp=new Ui;add(t,e,i,n,s,r,o,l){const c=Ar(l*91),h=new hn,f=[],u=[],d=[];for(let m=0;m<e;m++){const v=c()*t,g=c()*t,p=c()*6.283,x=.55+c()*.75,M=f.length/3;for(let b=0;b<=i;b++){const E=b/i,R=r*(1-E*E*.96)*(b===i?0:1);if(b===i)f.push(v,1,g),u.push(0,p,x,c());else for(const S of[-1,1])f.push(v,E,g),u.push(S*R,p,x,c())}const y=u[M*4+3];for(let b=M;b<f.length/3;b++)u[b*4+3]=y;for(let b=0;b<i-1;b++){const E=M+b*2;d.push(E,E+1,E+2,E+1,E+3,E+2)}const T=M+(i-1)*2;d.push(T,T+1,T+2)}h.setAttribute("position",new Rt(f,3)),h.setAttribute("aB",new Rt(u,4)),h.setIndex(d),this.push(h,t,n,s,d.length,new Qt({side:de,uniforms:xe({uH:{value:o},uR:{value:new jt(n,s)}}),vertexShader:Ei+`
      in vec4 aB;in vec2 aO;uniform float uH;uniform vec2 uR;out vec3 vW,vN,vC;out float vT;
      void main(){vec2 r=position.xz+aO;vec4 m=masks(r);vec3 tn=terrN(r);float y=H(r);float d=distance(r,uCam.xz);float t=position.y;
       float lush=vn(r*.047+9.),cl=vn(r*.33);float k=smoothstep(.55,.15,m.g+cl*.2)*smoothstep(.6,.05,m.a)*smoothstep(.74,.86,tn.y)*(1.-.6*smoothstep(.25,.7,m.r))*smoothstep(330.,230.,y);
       bool lake=distance(r,vec2(150,-110))<560.;float wl=lake&&y<60.?52.:0.;k*=smoothstep(wl+.7,wl+1.7,y);
       float keep=step(aB.w,k*1.25)*step(.05,k);float fd=smoothstep(uR.y,uR.y*.8,d+aB.w*uR.y*.12)*(uR.x>0.?smoothstep(uR.x*.8,uR.x*1.1,d-aB.w*uR.x*.1):1.);
       for(int i=0;i<2;i++)keep*=step(uMouth[i].w+1.,distance(vec3(r.x,y,r.y),uMouth[i].xyz));
       float hh=uH*aB.z*(.62+.75*lush+.35*cl)*sqrt(k)*keep*fd;float bu=uBurnN>0?burnt(r):0.;hh*=1.-.9*bu;
       vec2 dir=vec2(cos(aB.y),sin(aB.y));float ph=dot(r,uWind.xy);float gust=vn(r*.045-uWind.xy*uTime*1.4*.55);float sway=sin(uTime*2.6+ph*1.7+aB.w*6.)*.10+sin(uTime*5.1+aB.y*3.+ph)*.03;
       vec2 bend=dir*(.25+.35*aB.w)+uWind.xy*(uWind.z*(gust*gust*.95+sway));vec2 pp=r-uPlayer.xz;float pd=length(pp);bend+=pp/max(pd,.05)*smoothstep(.75,.1,pd)*1.5*step(abs(uPlayer.y-y),1.);
       float bl=length(bend);bend*=min(1.,1.25/max(bl,.01));float drop=1.-.32*t*min(bl,1.25);
       vec2 side=vec2(-dir.y,dir.x);vec3 toC=normalize(vec3(uCam.x-r.x,0,uCam.z-r.y));side=normalize(mix(side,vec2(-toC.z,toC.x)*sign(dot(side,vec2(-toC.z,toC.x))+.001),.55));
       vec3 w=vec3(r.x,y-.02,r.y);w.xz+=side*aB.x*keep*(1.+smoothstep(20.,90.,d)*.9)+bend*t*t*hh;w.y+=t*hh*drop;
       vec3 nr=normalize(vec3(-bend.x*t*.9,1.,-bend.y*t*.9)+vec3(side.x,0,side.y)*sign(aB.x)*.45);vN=normalize(mix(nr,tn,.45+.4*smoothstep(15.,60.,d)));vW=w;vT=t;
       vec3 g=grassTint(r);vC=g*mix(.42,1.55+.35*gust,t)*mix(vec3(1),vec3(1.08,1.03,.85),aB.w*t);vC=mix(vC,vec3(.36,.30,.13),step(.93,aB.w/max(k*1.25,.2))*t*.7);vC=mix(vC,vec3(.016,.013,.011),bu*.94);
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:pe+"in vec3 vW,vN,vC;in float vT;void main(){vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);vec3 c=lit(vC,N,V,.62,0.,mix(.45,1.,vT)*masks(vW.xz).b,vW,vT*.6);gl_FragColor=vec4(fog(c,vW),1.);}"}))}flowers(){const t=Ar(5),e=new hn,i=[],n=[],s=[],r=12;for(let o=0;o<90;o++){const l=t()*r,c=t()*r,h=.7+t()*.6,f=t(),u=t()*6;for(let m=0;m<5;m++){const v=u+m*6.283/5,g=i.length/3;for(const[p,x,M]of[[0,0,0],[.36,.7,.35],[-.36,.7,.35],[0,1,.3]])i.push(l,1,c),n.push((Math.cos(v)*x-Math.sin(v)*p)*.034*h,(Math.sin(v)*x+Math.cos(v)*p)*.034*h,M*.03*h+(x>0?0:-.004),f);s.push(g,g+1,g+3,g,g+3,g+2)}const d=i.length/3;i.push(l,0,c,l,0,c,l,1,c),n.push(-.004,0,0,f,.004,0,0,f,0,0,0,f),s.push(d,d+1,d+2)}e.setAttribute("position",new Rt(i,3)),e.setAttribute("aB",new Rt(n,4)),e.setIndex(s),this.push(e,r,0,46,s.length,new Qt({side:de,uniforms:xe(),vertexShader:Ei+`in vec4 aB;in vec2 aO;out vec3 vW,vC;out float vP;
      void main(){vec2 r=position.xz+aO;vec4 m=masks(r);float y=H(r);float cl=vn(r*.07+40.),sp=vn(r*.018+80.);float k=smoothstep(.52,.72,cl)*step(m.g,.2)*step(m.a,.15)*step(.86,terrN(r).y)*step(m.r,.45)*step(y,300.);bool lake=distance(r,vec2(150,-110))<560.;k*=step(lake?53.6:4.,y);k*=smoothstep(46.,36.,distance(r,uCam.xz));
       float hh=(.34+.28*fract(aB.w*37.))*step(aB.w,k);if(uBurnN>0&&burnt(r)>.3)hh=0.;vec2 bend=uWind.xy*uWind.z*(vn(r*.045-uWind.xy*uTime*.77)*.16+sin(uTime*2.6+aB.w*20.)*.03);vec3 w=vec3(r.x,y+position.y*hh,r.y);w.xz+=bend*position.y+aB.xy;w.y+=aB.z;vP=position.y;
       vec3 a=sp<.42?vec3(.86,.80,.62):sp<.58?vec3(.78,.42,.05):vec3(.30,.22,.70);vC=length(aB.xy)<.006?vec3(.75,.5,.08):a;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:pe+"in vec3 vW,vC;in float vP;void main(){vec3 c=lit(mix(vec3(.12,.2,.04),vC,step(.999,vP)),vec3(0,1,0),normalize(uCam-vW),.7,0.,1.,vW,.5);gl_FragColor=vec4(fog(c,vW),1.);}"}))}push(t,e,i,n,s,r){const o=new ci(new Float32Array(1024),2);o.setUsage(Fe),t.setAttribute("aO",o);const l=new se(t,r);l.frustumCulled=!1,this.group.add(l),this.lods.push({mesh:l,geo:t,at:o,size:e,near:i,far:n,full:s})}update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);const e=t.position,i=e.y-this.d.height(e.x,e.z);this.group.visible=i<110&&this.density>0,this.group.visible&&this.lods.forEach((n,s)=>{const r=n.far*(s===2?this.range:1),o=n.at.array,l=n.size,c=Math.floor((e.x-r)/l),h=Math.floor((e.x+r)/l),f=Math.floor((e.z-r)/l),u=Math.floor((e.z+r)/l);let d=0;n.mesh.material.uniforms.uR?.value?.set(n.near,r);for(let m=f;m<=u;m++)for(let v=c;v<=h;v++){const g=(v+.5)*l,p=(m+.5)*l,x=Math.hypot(g-e.x,p-e.z),M=l*.71;x-M>r||x+M<n.near*.8||d>=512||(this.sp.center.set(g,this.d.height(g,p),p),this.sp.radius=M+2.5,this.fr.intersectsSphere(this.sp)&&(o[d*2]=v*l,o[d*2+1]=m*l,d++))}n.geo.instanceCount=d,n.mesh.visible=d>0,n.geo.setDrawRange(0,Math.floor(n.full*this.density/45)*45),n.at.clearUpdateRanges(),n.at.addUpdateRange(0,d*2),n.at.needsUpdate=!0})}}class Rr{mesh;g=new hn;u={value:new $t(0,0,0,1)};off=new P;static MAX=2200;constructor(){const t=new Float32Array(Rr.MAX*4);for(let e=0;e<t.length;e++)t[e]=Math.random();this.g.setAttribute("position",new Rt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),this.g.setIndex([0,1,2,2,1,3]),this.g.setAttribute("aS",new ci(t,4)),this.mesh=new se(this.g,new Qt({uniforms:xe({uO:this.u}),transparent:!0,depthWrite:!1,side:de,vertexShader:Ei+`in vec4 aS;uniform vec4 uO;out vec2 vU;out float vA,vK;
      void main(){vec3 B=vec3(26.,18.,26.);float sn=smoothstep(395.,445.,uCam.y);
       /* 雪はゆっくり落ちて揺れる。落ちた距離は CPU で積むので、風が変わっても飛ばない */
       vec3 q=aS.xyz*B+uO.xyz*(sn>.5?vec3(1.,.13,1.):vec3(1.))*(.85+.3*aS.w);if(sn>.5)q.xz+=vec2(sin(uTime*1.1+aS.w*40.),cos(uTime*.9+aS.w*50.))*.5;q=mod(q-uCam+B*.5,B)-B*.5+uCam;
       vec3 vel=vec3(uWind.x*uWind.z*2.6,-14.,uWind.y*uWind.z*2.6);vec3 dir=normalize(vel);vec3 tc=normalize(uCam-q);vec3 sd=normalize(cross(dir,tc));float d=distance(q,uCam);vec3 w;
       if(sn>.5){vec3 up=cross(tc,sd);w=q+(sd*position.x+up*(position.y*2.-1.))*(.030+.034*aS.w)*(1.+d*.03);}else w=q+sd*position.x*(.0035+d*.0011)-dir*position.y*(.38+.3*aS.w);
       vU=vec2(position.x,position.y*2.-1.);vK=sn;float occ=q.y<H(q.xz)-1.?0.:1.;vA=uRain*occ*smoothstep(.4,1.6,d)*smoothstep(13.,8.,d)*(1.-uUnder);if(vA>.001)vA*=step(.8,caveOcc(q));
       gl_Position=vA<.002?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:pe+"in vec2 vU;in float vA,vK;void main(){float a=vK>.5?smoothstep(1.,.2,length(vU))*.85:(1.-abs(vU.x))*smoothstep(1.,.2,abs(vU.y))*.46;vec3 c=vK>.5?vec3(.95)*(uAmbUp+uSunCol*.2):(uAmbUp*.8+uAmbHor*.7+uSunCol*.12);gl_FragColor=vec4(c,a*vA);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=19,this.mesh.visible=!1}update(t,e){const i=tt.uWind.value,n=tt.uRain.value;this.off.x+=i.x*i.z*2.6*t,this.off.z+=i.y*i.z*2.6*t,this.off.y-=14*t,this.u.value.set(this.off.x,this.off.y,this.off.z,1),this.mesh.visible=n>.02,this.g.instanceCount=Math.round(Rr.MAX*e*Math.min(1,.25+n))}}const Em=new zr(-1,1,1,-1,0,1),Hc=new ue;Hc.setAttribute("position",new ne(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));class Xi{mat;mesh;scene=new Sr;constructor(t,e){this.mat=new Qt({uniforms:e,fragmentShader:t,vertexShader:"out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}),this.mesh=new se(Hc,this.mat),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(t,e){const i=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,Em),t.autoClear=i}}const Yi={low:{px:.85,ss:1,taa:!1,shadow:1024,grass:.35,range:.55,lod:.62,tree:.6,q:0,bloom:!1,clouds:3,label:"省電力"},mid:{px:1.5,ss:.74,taa:!0,shadow:1024,grass:.65,range:.8,lod:.8,tree:.85,q:1,bloom:!0,clouds:2,label:"標準"},high:{px:2,ss:.8,taa:!0,shadow:2048,grass:1,range:1,lod:1,tree:1,q:2,bloom:!0,clouds:1,label:"高画質"}},Tm=pe+`in vec2 vUv;uniform highp sampler2D uD;uniform vec4 uPr;uniform mat4 uIV;uniform float uFr,uShaft;
float lz(ivec2 p){float d=texelFetch(uD,clamp(p,ivec2(0),textureSize(uD,0)-1),0).r*2.-1.;return 2.*.18*9000./(9000.18-d*8999.82);}
vec3 vp(ivec2 p){vec2 n=(vec2(p)+.5)/vec2(textureSize(uD,0))*2.-1.;return vec3(n*uPr.xy,-1.)*lz(p);}
void main(){ivec2 S=textureSize(uD,0),p=ivec2(vUv*vec2(S));vec3 P=vp(p);float z=-P.z;float n0=fract(52.9829189*fract(dot(gl_FragCoord.xy+uFr*5.588238,vec2(.06711056,.00583715))));float ao=1.;
 if(z<90.){vec3 a=vp(p+ivec2(1,0))-P,b=P-vp(p-ivec2(1,0)),c=vp(p+ivec2(0,1))-P,d=P-vp(p-ivec2(0,1));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float rw=mix(.75,2.2,sat(z/50.)),rp=min(rw/(z*uPr.y)*.5*float(S.y),float(S.y)*.12),o=0.;for(int i=0;i<8;i++){float t=(float(i)+n0)/8.,g=float(i)*2.4+n0*6.283;vec3 v=vp(p+ivec2(vec2(cos(g),sin(g))*rp*t+.5))-P;float l=length(v);o+=max(dot(N,v)/max(l,1e-3)-.12,0.)*smoothstep(rw*1.6,rw*.3,l);}
  ao=1.-sat(o/8.*2.1)*.78*smoothstep(90.,45.,z);}
 float sh=0.;if(uShaft>.01){vec3 dir=mat3(uIV)*(P/z);float L=min(z,64.);for(int i=0;i<9;i++){float t=(float(i)+n0)/9.;t*=t;float w=2.*(float(i)+n0)/81.;vec3 q=uCam+dir*L*t;float k=texture(uTShadow,mapUV(q.xz)).r;vec4 e=uShadowM*vec4(q,1.);if(max(abs(e.x),abs(e.y))<.98)k*=textureLod(uShadow,vec3(e.xyz*.5+.5),0.);sh+=k*w;}
  float mu=dot(normalize(dir),uSun);sh*=(1.-exp(-L*.012))*(.02+1.05*pow(sat(mu*.5+.5),9.))*uShaft;}
 gl_FragColor=vec4(ao,z,sh,1.);}`,Am=pe+`in vec2 vUv;uniform sampler2D uT,uH,uX;uniform highp sampler2D uD;uniform mat4 uIVP,uPVP;uniform vec2 uJ;uniform vec3 uDP;uniform float uReset;
vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.004);}
vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 cy(vec3 c){return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);}
void main(){vec2 S=vec2(textureSize(uT,0));ivec2 M=textureSize(uT,0)-1;vec2 p=vUv*S-uJ;ivec2 c=ivec2(floor(p));vec3 m1=vec3(0),m2=vec3(0),cur=vec3(0);float W=0.,mx=0.,dz=1.;ivec2 bo=ivec2(0);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(c+ivec2(x,y),ivec2(0),M);vec3 v=yc(tm(texelFetch(uT,q,0).rgb));vec2 d=vec2(c+ivec2(x,y))+.5-p;float w=exp(-2.2*dot(d,d));cur+=v*w;W+=w;mx=max(mx,w);m1+=v;m2+=v*v;float e=texelFetch(uD,q,0).r;if(e<dz)dz=e;}
 cur/=W;m1/=9.;m2=sqrt(max(m2/9.-m1*m1,0.));vec4 x=texture(uX,vUv);
 { // 接地の陰と光の筋を、奥行きの近い所だけから拾う
  float z0=2.*.18*9000./(9000.18-(texelFetch(uD,clamp(c,ivec2(0),M),0).r*2.-1.)*8999.82);vec2 t=1./vec2(textureSize(uX,0));float sw=.001;vec2 r=vec2(1.,x.b)*.001;for(int i=0;i<4;i++){vec4 q=texture(uX,vUv+(vec2(i&1,i>>1)-.5)*t*1.6);float w=1./(.02+abs(q.g-z0)/z0);r+=q.rb*w;sw+=w;}x.rb=r/sw;}
 vec3 wp;{vec4 w=uIVP*vec4(vUv*2.-1.,dz*2.-1.,1.);wp=w.xyz/w.w;}vec3 rel=wp-uPlayer.xyz;if(length(rel.xz)<.95&&rel.y>.14&&rel.y<2.4)wp-=uDP;vec4 h=uPVP*vec4(wp,1.);vec2 u=h.xy/h.w*.5+.5;
 vec3 res=cur;if(uReset<.5&&h.w>0.&&all(greaterThan(u,vec2(0)))&&all(lessThan(u,vec2(1)))){
  vec2 HS=vec2(textureSize(uH,0)),sp=u*HS,t1=floor(sp-.5)+.5,f=sp-t1,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,a=(t1-1.)/HS,b=(t1+w2/w12)/HS,d=(t1+2.)/HS;
  vec3 hs=tm(texture(uH,vec2(b.x,b.y)).rgb)*w12.x*w12.y+tm(texture(uH,vec2(b.x,a.y)).rgb)*w12.x*w0.y+tm(texture(uH,vec2(a.x,b.y)).rgb)*w0.x*w12.y+tm(texture(uH,vec2(d.x,b.y)).rgb)*w3.x*w12.y+tm(texture(uH,vec2(b.x,d.y)).rgb)*w12.x*w3.y;hs/=w12.x*w12.y+w12.x*w0.y+w0.x*w12.y+w3.x*w12.y+w12.x*w3.y;hs=yc(max(hs,0.));
  float mv=length((u-vUv)*HS);vec3 k0=yc(tm(it(cy(cur))*x.r+uSunCol*x.b));vec3 sf=k0-cur;vec3 md=m1+sf,e=m2*mix(1.35,1.,sat(mv*.1))+.002;vec3 df=hs-md,q=abs(df)/e;float mm=max(q.x,max(q.y,q.z));if(mm>1.)hs=md+df/mm;float al=mix(.035,.13,mx)*mix(1.,1.5,sat(mv*.05));res=mix(hs,k0,al);}
 else res=yc(tm(it(cy(cur))*x.r+uSunCol*x.b));
 gl_FragColor=vec4(it(clamp(cy(res),0.,.996)),1.);}`;class Cm{r;scene=new Sr;cam=new pi(58,1,.18,9e3);tier="mid";scale=1;enabled=!0;stats={calls:0,tris:0};hdr;bl=[];sh;sc=new zr(-1,1,1,-1,1,400);ss=new Sr;down;up;fin;frame=0;aux;hist=[];hi=0;reset=!0;xp;tp;pvp=new Bt;vp=new Bt;lc=new P;lp=new P;iw=2;ih=2;shaft=0;shNew=!0;constructor(t){this.r=new cm({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),this.r.autoClear=!1,this.r.info.autoReset=!1,this.r.setPixelRatio(1),this.scene.matrixWorldAutoUpdate=!0,this.down=new Xi("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;uniform float uF;void main(){vec3 c=vec3(0);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=min(texture(uT,vUv+vec2(x,y)*uP).rgb,vec3(24.));float k=(2.-abs(float(x)))*(2.-abs(float(y)));if(uF>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.9,2.6,l);k/=1.+l*.25;}c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{uT:{value:null},uP:{value:new jt},uF:{value:0}}),this.up=new Xi("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;void main(){vec3 c=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(uT,vUv+vec2(x,y)*uP).rgb*(2.-abs(float(x)))*(2.-abs(float(y)));gl_FragColor=vec4(c/16.*.8,1.);}",{uT:{value:null},uP:{value:new jt}}),this.up.mat.blending=Li,this.up.mat.transparent=!0,this.xp=new Xi(Tm,xe({uD:{value:null},uPr:{value:new $t},uIV:{value:new Bt},uFr:{value:0},uShaft:{value:0}})),this.tp=new Xi(Am,xe({uT:{value:null},uH:{value:null},uX:{value:null},uD:{value:null},uIVP:{value:new Bt},uPVP:{value:new Bt},uJ:{value:new jt},uDP:{value:new P},uReset:{value:1}})),this.fin=new Xi(`precision highp float;in vec2 vUv;uniform sampler2D uT,uB;uniform sampler2D uS;uniform float uMix,uSE,uE,uBl,uHurt,uTime,uUnder,uFade;uniform vec2 uRes;uniform vec4 uRay;
      vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 u=vUv;if(uUnder>.5)u+=vec2(sin(u.y*22.+uTime*1.7),cos(u.x*19.+uTime*1.4))*.0022;vec3 c=texture(uT,u).rgb;if(uRes.x>.5){vec2 e=1./vec2(textureSize(uT,0));vec3 a=texture(uT,u+vec2(e.x,0)).rgb,b=texture(uT,u-vec2(e.x,0)).rgb,d=texture(uT,u+vec2(0,e.y)).rgb,f=texture(uT,u-vec2(0,e.y)).rgb;vec3 lo=min(c,min(min(a,b),min(d,f))),hi=max(c,max(max(a,b),max(d,f)));c=clamp(c+(c-(a+b+d+f)*.25)*.55,lo,hi);}if(uBl>.5){c+=texture(uB,u).rgb*.075;if(uRay.w>.01){vec2 d=(uRay.xy-u)/14.;vec2 q=u;vec3 g=vec3(0);float w=1.;for(int i=0;i<14;i++){q+=d;g+=texture(uB,q).rgb*w;w*=.9;}c+=g*uRay.w*.011;}}
       if(uMix>.001)c=mix(c,texture(uS,u).rgb*uSE/uE,uMix*uMix*(3.-2.*uMix));c=aces(c*uE*1.12);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);c*=mix(vec3(.95,1.,1.07),vec3(1.03,1.,.96),smoothstep(.02,.5,l));c=mix(c,c*c*(3.-2.*c),.16);c=pow(max(c,0.),vec3(1./2.2));vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=mix(c,vec3(.55,.03,.02),uHurt*smoothstep(.12,.55,dot(q,q)));c*=uFade;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.,1.);}`,{uT:{value:null},uB:{value:null},uE:{value:1},uS:{value:null},uMix:{value:0},uSE:{value:1},uBl:{value:1},uHurt:{value:0},uFade:{value:1},uTime:tt.uTime,uUnder:tt.uUnder,uRes:{value:new jt},uRay:{value:new $t}})}still=null;last=null;copy=new Xi("precision highp float;in vec2 vUv;uniform sampler2D uT;void main(){gl_FragColor=texture(uT,vUv);}",{uT:{value:null}});mixT=0;mixD=1;dissolve(t){const e=this.last;if(!e||!this.enabled)return;(this.still?.width!==e.width||this.still?.height!==e.height)&&(this.still?.dispose(),this.still=new Oe(e.width,e.height,{type:mi,depthBuffer:!1})),this.copy.mat.uniforms.uT.value=e.texture,this.copy.render(this.r,this.still),this.copy.mat.uniforms.uT.value=null;const i=this.fin.mat.uniforms;i.uS.value=this.still.texture,i.uSE.value=i.uE.value,this.mixT=this.mixD=t,this.reset=!0}set(t,e){this.fin.mat.uniforms[t].value=e}resize(t,e){const i=Yi[this.tier],n=Math.min(window.devicePixelRatio||1,3),s=Math.min(n,i.px*Math.max(1,n>2?1.1:1)),r=Math.max(2,Math.round(t*s)),o=Math.max(2,Math.round(e*s));this.r.setSize(r,o,!1),this.cam.aspect=t/e;const l=this.scale*i.ss,c=Math.round(r*l),h=Math.round(o*l);this.iw=c,this.ih=h,this.hdr?.depthTexture?.dispose(),this.hdr?.dispose(),this.hdr=new Oe(c,h,{type:mi,depthBuffer:!0}),i.taa?(this.hdr.depthTexture=new Tr(c,h,Qi),this.aux?.dispose(),this.aux=new Oe(Math.max(2,c>>1),Math.max(2,h>>1),{type:mi,depthBuffer:!1}),(this.hist[0]?.width!==r||this.hist[0]?.height!==o)&&(this.hist.forEach(d=>d.dispose()),this.hist=[0,1].map(()=>new Oe(r,o,{type:mi,depthBuffer:!1})),this.reset=!0)):(this.hist.forEach(d=>d.dispose()),this.hist=[],this.aux?.dispose()),tt.uSSR.value=0,tt.uHist.value=tt.uAux.value=null,this.bl.forEach(d=>d.dispose()),this.bl=[];let f=(i.taa?r:c)>>1,u=(i.taa?o:h)>>1;for(let d=0;d<5&&i.bloom;d++)this.bl.push(new Oe(Math.max(2,f),Math.max(2,u),{type:mi,depthBuffer:!1})),f>>=1,u>>=1;if(!this.sh||this.sh.width!==i.shadow){this.sh?.dispose(),this.sh?.depthTexture?.dispose(),this.sh=new Oe(i.shadow,i.shadow);const d=new Tr(i.shadow,i.shadow,Qi);d.compareFunction=Do,d.minFilter=d.magFilter=Ge,this.sh.depthTexture=d,this.shNew=!0,tt.uShadow.value=d}this.last=null,tt.uQ.value=i.q}shadows(t,e,i){const n=Yi[this.tier],s=tt.uSun.value,r=i*2/n.shadow,o=this.sc;o.left=o.bottom=-i,o.right=o.top=i,o.near=1,o.far=420,o.position.copy(e).addScaledVector(s,200),o.lookAt(e),o.updateMatrixWorld(),o.updateProjectionMatrix(),e.clone().applyMatrix4(o.matrixWorldInverse.copy(o.matrixWorld).invert());const l=new P(0,0,0).applyMatrix4(o.matrixWorldInverse),c=new P().setFromMatrixColumn(o.matrixWorld,0),h=new P().setFromMatrixColumn(o.matrixWorld,1);o.position.addScaledVector(c,l.x%r).addScaledVector(h,l.y%r),o.updateMatrixWorld(),o.matrixWorldInverse.copy(o.matrixWorld).invert(),tt.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const f=[];this.r.setRenderTarget(this.sh),this.r.clear(!0,!0,!1);for(const d of t){if(!d.visible||!d.userData.depth||d.parent&&!this.shown(d.parent))continue;const m=d.geometry;d.frustumCulled&&(m.boundingSphere||m.computeBoundingSphere(),m.boundingSphere.center.clone().applyMatrix4(d.matrixWorld).distanceTo(e)>i*1.6+m.boundingSphere.radius)||f.push([d,d.parent,d.material])}for(const d of f)d[0].material=d[0].userData.depth;this.ss.matrixWorldAutoUpdate=!1,this.ss.children=f.map(d=>d[0]);const u=f.map(d=>d[0].frustumCulled);f.forEach(d=>d[0].frustumCulled=!1),this.r.render(this.ss,o),f.forEach((d,m)=>{d[0].material=d[2],d[0].frustumCulled=u[m]}),this.ss.children=[]}shown(t){for(;t;){if(!t.visible)return!1;t=t.parent}return!0}warm(t){this.r.compile(this.scene,this.cam);const e=new Le,i=new Set;for(const n of t){const s=n.userData.depth;s&&!i.has(s)&&(i.add(s),e.add(new se(n.geometry,s)))}this.r.compile(e,this.sc)}render(t,e,i,n,s=0){if(!this.enabled)return;const r=this.r,o=Yi[this.tier];r.info.reset(),tt.uCam.value.copy(this.cam.position),this.scene.updateMatrixWorld(),this.frame++;const l=new P;this.cam.getWorldDirection(l),l.y=0,l.normalize();const c=this.tier==="high"?58:46;(this.shNew||this.tier!=="low"||this.frame%2===0)&&(this.shNew=!1,this.shadows(t,e.clone().addScaledVector(l,c*.55),c));const h=this.cam,f=h.projectionMatrix,u=new jt;if(this.vp.multiplyMatrices(f,h.matrixWorldInverse),this.lc.distanceTo(h.position)>9&&(this.reset=!0),o.taa){const p=(M,y)=>{let T=1,b=0;for(;M>0;)T/=y,b+=T*(M%y),M=Math.floor(M/y);return b-.5},x=this.frame%16+1;u.set(p(x,2),p(x,3)),f.elements[8]+=u.x*2/this.iw,f.elements[9]+=u.y*2/this.ih,tt.uSSR.value=this.reset?0:1,tt.uPVP.value.copy(this.pvp)}r.setRenderTarget(this.hdr),r.clear(!0,!0,!1),r.render(this.scene,h);let d=this.hdr;if(o.taa){f.elements[8]-=u.x*2/this.iw,f.elements[9]-=u.y*2/this.ih;const p=this.xp.mat.uniforms,x=this.tp.mat.uniforms,M=this.hdr.depthTexture,y=tt.uPlayer.value;tt.uAux.value=tt.uHist.value=null,p.uD.value=M,p.uPr.value.set(1/f.elements[0],1/f.elements[5],0,0),p.uIV.value.copy(h.matrixWorld),p.uFr.value=this.frame%64,p.uShaft.value=this.shaft*n,this.xp.render(r,this.aux);const T=this.hist[this.hi^1];x.uT.value=this.hdr.texture,x.uD.value=M,x.uX.value=this.aux.texture,x.uH.value=this.hist[this.hi].texture,x.uIVP.value.copy(this.vp).invert(),x.uPVP.value.copy(this.pvp),x.uJ.value.copy(u),x.uDP.value.set(y.x-this.lp.x,y.y-this.lp.y,y.z-this.lp.z),x.uReset.value=this.reset?1:0,this.tp.render(r,T),this.hi^=1,this.reset=!1,d=T,tt.uHist.value=T.texture,tt.uAux.value=this.aux.texture,this.lp.set(y.x,y.y,y.z)}if(this.pvp.copy(this.vp),this.lc.copy(h.position),o.bloom){const p=this.down.mat.uniforms,x=this.up.mat.uniforms;let M=d;this.bl.forEach((y,T)=>{p.uT.value=M.texture,p.uP.value.set(1/M.width,1/M.height),p.uF.value=T?0:1,this.down.render(r,y),M=y});for(let y=this.bl.length-1;y>0;y--)x.uT.value=this.bl[y].texture,x.uP.value.set(1/this.bl[y].width,1/this.bl[y].height),this.up.render(r,this.bl[y-1])}this.last=d,this.mixT=Math.max(0,this.mixT-s);const m=this.fin.mat.uniforms;m.uMix.value=this.mixT/this.mixD,!this.mixT&&this.still&&(m.uS.value=null,this.still.dispose(),this.still=null),m.uT.value=d.texture,m.uRes.value.x=o.taa?1:0,m.uB.value=this.bl[0]?.texture??null,m.uBl.value=o.bloom?1:0;const v=tt.uSun.value.clone().multiplyScalar(4e3).add(this.cam.position).project(this.cam),g=l.copy(tt.uSun.value).dot(new P(0,0,-1).applyQuaternion(this.cam.quaternion));m.uRay.value.set(v.x*.5+.5,v.y*.5+.5,0,o.q>0?Math.max(0,Math.min(1,(g-.35)*2))*n*.22:0),this.fin.render(r,null),this.stats.calls=r.info.render.calls,this.stats.tris=r.info.render.triangles}}async function Rm(a,t){const e=async l=>{const c=new Image;return c.src=t(l),await c.decode(),c},[i,n,s]=await Promise.all(["ground_albedo.webp","ground_normal.webp","leaves.webp"].map(e)),r=(l,c)=>{const f=l.height/512,u=document.createElement("canvas");u.width=512,u.height=512*f;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(l,0,0);const m=new Lo(new Uint8Array(d.getImageData(0,0,512,512*f).data.buffer),512,512,f);return m.format=si,m.colorSpace=c?ni:$i,m.wrapS=m.wrapT=as,m.generateMipmaps=!0,m.minFilter=gi,m.magFilter=Ge,m.anisotropy=Math.min(4,a.capabilities.getMaxAnisotropy()),m.needsUpdate=!0,m};tt.uAlb.value=r(i,!0),tt.uNrm.value=r(n,!1);const o=new qe(s);o.colorSpace=ni,o.premultiplyAlpha=!1,o.generateMipmaps=!0,o.minFilter=gi,o.anisotropy=2,o.needsUpdate=!0,tt.uLeaf.value=o}const Pm=`
const vec3 BR=vec3(5.802,13.558,33.1)*1e-6;const float BM=4.4e-6;const float RE=6371e3,RA=6431e3;
vec2 dens(float h){return exp(-max(h,0.)/vec2(8000.,1200.));}
float hit(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,D=b*b-c;return D<0.?-1.:-b+sqrt(D);}
vec3 trans(vec3 p,vec3 s){float t=hit(p,s,RA)/6.;vec2 o=vec2(0);for(int i=0;i<6;i++)o+=dens(length(p+s*t*(float(i)+.5))-RE)*t;float b=dot(p,s);float g=(b<0.&&dot(p,p)-b*b<RE*RE)?0.:1.;return g*exp(-BR*o.x*vec3(1.,1.12,1.)-BM*1.1*o.y);}
vec3 scatter(vec3 d,vec3 s){vec3 o=vec3(0,RE+150.,0);d.y=max(d.y,-.0);d=normalize(d);float t=hit(o,d,RA);float mu=dot(d,s);float pr=.0597*(1.+mu*mu);float g=.78;float pm=.1194*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
 vec2 od=vec2(0);vec3 r=vec3(0),m=vec3(0),ms=vec3(0);float a=0.;for(int i=0;i<18;i++){float b=t*pow(float(i+1)/18.,2.2);float ds=b-a;vec3 p=o+d*(a+b)*.5;a=b;vec2 e=dens(length(p)-RE)*ds;od+=e;vec3 T=exp(-BR*od.x*vec3(1.,1.1,1.)-BM*1.1*od.y);vec3 L=trans(p,s);r+=e.x*T*L;m+=e.y*T*L;ms+=e.x*T*(.3*L+.7*trans(vec3(0,RE+9000.,0),normalize(s+vec3(0,.06,0))));}
 return 12.6*(r*BR*pr+m*BM*pm+ms*BR*.055);}`;class Dm{constructor(t){this.r=t;const e={type:mi,depthBuffer:!1};this.lut=new Oe(256,128,{...e,wrapS:as}),tt.uSky.value=this.lut.texture,this.pass=new Xi(pe+Pm+`in vec2 vUv;uniform vec3 uRealSun;void main(){float e=vUv.y*2.-1.;e=sign(e)*e*e*PI*.5;float a=(vUv.x-.5)*2.*PI;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=scatter(d,uRealSun);
      c+=uNight*(vec3(.012,.020,.042)*(1.-.45*sat(d.y))+vec3(.05,.06,.08)*pow(sat(dot(d,uSun)),40.));if(d.y<0.)c*=mix(1.,.45,sat(-d.y*3.));{float L=dot(c,vec3(.3,.5,.2));c=mix(c,L*vec3(.80,.92,1.05)*(1.-.42*uGloom),uGloom*.9);}gl_FragColor=vec4(c,1.);}`,xe({uRealSun:{value:this.realSun}})),this.makeNoise(),this.cloudRT=[0,1,2].map(()=>new Oe(this.csize,this.csize,e)),tt.uCloud.value=this.cloudRT[0].texture,tt.uCloudB.value=this.cloudRT[1].texture,this.cloudPass=new Xi(pe+`in vec2 vUv;
      float cd(vec3 p,bool hi){float h=(p.y-1100.)/1700.;if(h<0.||h>1.)return 0.;vec3 q=p*1.1e-4+vec3(uWind.x,0,uWind.y)*uTime*8.8e-6;float n=texture(uNoise3,vec3(q.x,.35+h*.12,q.z)).r;float cv=1.-uCover+.05*vn(q.xz*1.7);n=(n-cv)/(1.-cv)*1.7;
       n*=smoothstep(0.,.09,h)*smoothstep(1.,.25,h);n-=h*.12;if(n<=0.)return 0.;float w=texture(uNoise3,p*vec3(6.3e-4,8e-4,6.3e-4)+q*.3).g;n-=(1.-w)*.36*(1.-n*.5);if(hi&&n>0.)n-=(1.-texture(uNoise3,p*2.6e-3).g)*.17;return max(n,0.)*.032;}
      void main(){vec2 q=(vUv*2.-1.);float r=length(q);if(r>1.02){gl_FragColor=vec4(0,0,0,1);return;}float el=(1.-r);el=el*el*.9+.012;float y=sin(el*PI*.5);vec2 c=q/max(r,1e-4)*sqrt(1.-y*y);vec3 d=vec3(c.x,y,c.y);
       float a=1000./y,b=min(2800./y,a+9000.);a=1100./y;int N=44;float ds=(b-a)/float(N);float t=a+ds*h21(gl_FragCoord.xy);float T=1.;vec3 L=vec3(0);float mu=dot(d,uSun);float ph=mix(.35+.0,1.,0.)+1.5*pow(sat(mu*.5+.5),14.)+3.*pow(sat(mu),90.);
       for(int i=0;i<N;i++){vec3 p=d*t;float k=cd(p,true);if(k>0.){float o=0.;float ls=45.;vec3 lp=p;for(int j=0;j<5;j++){lp+=uSun*ls;o+=cd(lp,false)*ls;ls*=1.8;}float h=(p.y-1100.)/1700.;float be=max(exp(-o),.45*exp(-o*.16))*(1.-.6*exp(-k*180.));
         vec3 s=uCSun*be*ph*.95+mix(uAmbHor*.8,uAmbUp*1.2,h)*.95+uAmbDn*.35*(1.-h);float tr=exp(-k*ds);L+=T*(1.-tr)*s;T*=tr;if(T<.02)break;}t+=ds;}
       float f=smoothstep(.0,.16,y);L=mix(skyCol(d)*(1.-T),L,mix(.25,1.,f));gl_FragColor=vec4(L,mix(1.,T,smoothstep(.0,.05,y)));}`,xe()),this.tsRT=new Oe(1024,1024,{depthBuffer:!1}),tt.uTShadow.value=this.tsRT.texture,this.tsPass=new Xi(pe+"in vec2 vUv;float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}void main(){vec2 p=vUv*4096.-2048.;float h=hl(p)+2.5;vec3 s=uSun;float l=length(s.xz);vec2 d=s.xz/max(l,1e-3);float k=s.y/max(l,1e-3);float r=1.,t=10.;for(int i=0;i<56;i++){float y=h+k*t-hl(p+d*t);r=min(r,.5+y/(t*.035+1.5)*.5);if(r<0.)break;t*=1.085;t+=2.;if(h+k*t>1100.)break;}gl_FragColor=vec4(smoothstep(0.,1.,r));}",xe()),this.dome=new se(new Bo(8e3,24,16),new Qt({side:Je,depthWrite:!1,uniforms:xe({uRealSun:{value:this.realSun}}),vertexShader:"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:pe+`in vec3 vD;uniform sampler2D uCloud,uCloudB;uniform vec3 uRealSun;
      void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);float up=smoothstep(0.,.12,d.y);
       if(uNight>.01&&d.y>0.){vec3 q=d*170.;vec3 i=floor(q);float n=h21(i.xy+i.z*71.);vec3 o=fract(q)-.5;float st=step(.985,n)*smoothstep(.28,.0,length(o))*(.6+.4*sin(uTime*2.+n*900.));float mw=pow(sat(1.-abs(dot(d,normalize(vec3(.5,.35,-.8))))*2.6),2.)*(.4+.6*vn(d.xz*9.));c+=uNight*up*(st*(.4+2.*fract(n*77.))*vec3(.8,.9,1.)+mw*vec3(.03,.035,.05));
        float m=dot(d,uSun);c+=uNight*smoothstep(.99970,.99982,m)*vec3(2.2,2.3,2.4)*(.75+.25*vn(d.xy*300.));}
       float sd=dot(d,uRealSun);c+=uSunCol*(1.-uNight)*(smoothstep(.99993,.99997,sd)*40.+.14*pow(sat(sd),900.));
       if(d.y>.005){float el=asin(d.y)/(PI*.5);float r=1.-sqrt(max(el-.012,0.)/.9);vec2 u=normalize(d.xz+1e-5)*r*.5+.5;vec4 k=mix(texture(uCloud,u),texture(uCloudB,u),uCloudMix);k=mix(vec4(0,0,0,1),k,smoothstep(.03,.12,d.y));c=c*k.a+k.rgb*(1.+uFlash*1.6)+uFlash*vec3(.35,.4,.6)*(1.-k.a);}
       if(uUnder>.5)c=vec3(.012,.085,.11)*(uAmbUp.g+uSunCol.g*.25)*1.4;gl_FragColor=vec4(min(c,vec3(60.)),1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5}r;gloom=0;flash=0;lastG=0;bS=new Nt;bC=new Nt;bU=new Nt;bH=new Nt;bD=new Nt;bE=1;hour=8.2;moon=!1;exposure=1;lut;pass;lastSun=new P;realSun=new P;cloudRT;cloudPass;slice=0;first=!0;cur=0;slices=64;csize=768;dome;tsRT;tsPass;lastTS=new P;makeNoise(){const e=new Uint8Array(524288),i=[],n=(l,c)=>{const h=new Float32Array(l*l*l*3);let f=c;for(let u=0;u<h.length;u++)f=f*16807%2147483647,h[u]=f/2147483647;return h},s=[4,8,16];s.forEach((l,c)=>i.push(n(l,1234+c*77)));const r=(l,c,h,f)=>{const u=s[f],d=i[f];l*=u,c*=u,h*=u;const m=l|0,v=c|0,g=h|0;let p=9;for(let x=-1;x<2;x++)for(let M=-1;M<2;M++)for(let y=-1;y<2;y++){const T=((m+x+u)%u*u*u+(v+M+u)%u*u+(g+y+u)%u)*3,b=m+x+d[T]-l,E=v+M+d[T+1]-c,R=g+y+d[T+2]-h;p=Math.min(p,b*b+E*E+R*R)}return 1-Math.min(1,Math.sqrt(p))};for(let l=0,c=0;l<64;l++)for(let h=0;h<64;h++)for(let f=0;f<64;f++,c+=2){const u=r(f/64,h/64,l/64,0),d=r(f/64,h/64,l/64,1),m=r(f/64,h/64,l/64,2);e[c]=xt(u*.72+d*.24+m*.1)*255,e[c+1]=xt(d*.55+m*.55+.08)*255}const o=new yc(e,64,64,64);o.format=Dr,o.type=Si,o.minFilter=o.magFilter=Ge,o.wrapS=o.wrapT=o.wrapR=as,o.unpackAlignment=1,o.needsUpdate=!0,tt.uNoise3.value=o}renderSlice(t,e){const i=this.csize/this.slices;t.scissorTest=!0,t.scissor.set(0,e*i,this.csize,i),this.cloudPass.render(this.r,t),t.scissorTest=!1}*prewarm(){this.update(0,!0);for(let t=0;t<this.slices;t++)this.renderSlice(this.cloudRT[0],t),t%8===7&&(yield t/this.slices);this.cur=0,tt.uCloud.value=this.cloudRT[0].texture,tt.uCloudB.value=this.cloudRT[0].texture}update(t,e=!1){this.hour=(this.hour+t+24)%24;const i=(this.hour-6)/12*Math.PI,n=this.realSun.set(Math.cos(i),Math.sin(i)*.92,.42+.1*Math.sin(i)).normalize(),s=Xt(.02,-.12,n.y);this.moon=n.y<-.07;const r=this.moon?new P(-n.x,Math.max(.22,-n.y),.45).normalize():n;if(tt.uNight.value=s,tt.uSun.value.copy(r),tt.uGloom.value=this.gloom,!e&&this.lastSun.distanceTo(n)<.0025&&Math.abs(this.gloom-this.lastG)<.015){this.tint();return}this.lastSun.copy(n),this.lastG=this.gloom;const o=Math.asin(n.y),l=[.1,.24,.56].map(p=>Math.exp(-p*.95/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)))),c=Xt(-.05,.05,n.y),h=.16*Xt(-.07,-.2,n.y);this.moon?tt.uSunCol.value.setRGB(.55*h,.72*h,1.05*h):tt.uSunCol.value.setRGB(4.6*l[0]*c,4.6*l[1]*c,4.6*l[2]*c);{const p=.42/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)),x=4.6*Xt(-.09,.02,n.y);this.moon?tt.uCSun.value.copy(tt.uSunCol.value):tt.uCSun.value.setRGB(x*Math.exp(-.1*p),x*Math.exp(-.24*p),x*Math.exp(-.56*p))}const f=Xt(-.16,.5,n.y),u=Xt(.4,.02,Math.abs(n.y))*Xt(-.2,0,n.y),d=[Ft(.016,.37,f),Ft(.028,.53,f),Ft(.06,.84,f)],m=[Ft(.018,.55,f)+.13*u,Ft(.026,.66,f)+.06*u,Ft(.045,.82,f)+.07*u];tt.uAmbUp.value.setRGB(d[0],d[1],d[2]),tt.uAmbHor.value.setRGB(m[0]*.8,m[1]*.8,m[2]*.8);const v=tt.uSunCol.value,g=Math.max(r.y,0);tt.uAmbDn.value.setRGB((v.r*g+d[0])*.13,(v.g*g+d[1])*.13,(v.b*g+d[2])*.07),this.bS.copy(tt.uSunCol.value),this.bC.copy(tt.uCSun.value),this.bU.copy(tt.uAmbUp.value),this.bH.copy(tt.uAmbHor.value),this.bD.copy(tt.uAmbDn.value),this.bE=Ft(5.2,1,Xt(-.16,.12,n.y)),this.tint(),this.pass.render(this.r,this.lut),(e||this.lastTS.distanceTo(r)>.006)&&(this.lastTS.copy(r),this.tsPass.render(this.r,this.tsRT))}tint(){const t=this.gloom,e=this.flash,i=(n,s,r)=>{const o=s.r*.3+s.g*.5+s.b*.2,l=t*.75;n.setRGB((s.r+(o*.84-s.r)*l)*r+e*.9,(s.g+(o*.97-s.g)*l)*r+e*1,(s.b+(o*1.12-s.b)*l)*r+e*1.35)};tt.uSunCol.value.copy(this.bS).multiplyScalar(1-.86*t),tt.uCSun.value.copy(this.bC).multiplyScalar(1-.66*t),i(tt.uAmbUp.value,this.bU,1-.2*t),i(tt.uAmbHor.value,this.bH,1-.26*t),tt.uAmbDn.value.copy(this.bD).multiplyScalar(1-.5*t),tt.uFlash.value=e,this.exposure=this.bE*(1+.12*t)}redraw(){for(const t of this.prewarm());this.slice=0,this.first=!0}stepClouds(){const t=this.cur,e=(t+1)%3,i=(t+2)%3;this.renderSlice(this.cloudRT[e],this.slice),tt.uCloud.value=this.cloudRT[this.first?t:i].texture,tt.uCloudB.value=this.cloudRT[t].texture,tt.uCloudMix.value=(this.slice+1)/this.slices,++this.slice>=this.slices&&(this.slice=0,this.cur=e,this.first=!1)}}const wa=["wind","fire","ice","bolt"],Be={wind:{n:"風",skill:"風刃",col:[.35,2.4,1.8],css:"#7fe0c8",tip:"敵の体勢を崩しやすい",done:"吹き飛ばし"},fire:{n:"炎",skill:"炎渦",col:[3.4,1.05,.18],css:"#ff9a4d",tip:"草を燃やして上昇気流を作る。寒さと暗さにも効く",done:"炎上"},ice:{n:"氷",skill:"氷華",col:[.7,1.9,3.2],css:"#9fdcff",tip:"水辺で振ると足場ができる。敵を凍らせる",done:"凍結"},bolt:{n:"雷",skill:"雷鳴",col:[2.1,1.5,3.6],css:"#d2b4ff",tip:"近くの敵へ伝わる。雨の日はさらに強い",done:"感電"}},Im={kure:["fire",null],kazakiri:["ice","wind"],bannin:["bolt","fire"]},As=(a,t=1)=>a==="king"?[["fire","ice","bolt"][t-1]??"bolt",null]:Im[a],$e=10,ba=55,Sa=8,ur=14,fr=12,Hi=14,Jl=16,dr=18;class Lm{constructor(t,e,i,n){this.w=t,this.p=e,this.fx=i,this.au=n;{const s=new hs(1.5,2.1);s.translate(0,.95,0),this.flames=new xo(s,new Qt({uniforms:xe(),transparent:!0,depthWrite:!1,side:de,blending:Li,vertexShader:Ei+"in vec4 aI;out vec2 vU;out float vS;void main(){vU=uv;vS=fract(aI.x*.37+aI.z*.73)*50.;vec3 r=normalize(cross(vec3(0,1,0),uCam-aI.xyz));vec3 q=aI.xyz+(r*position.x+vec3(uWind.x,0,uWind.y)*uWind.z*.22*position.y*position.y+vec3(0,position.y,0))*aI.w;gl_Position=aI.w<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:pe+"in vec2 vU;in float vS;void main(){vec2 u=vec2(vU.x*2.-1.,vU.y);float t=uTime+vS;float n=vn(vec2(u.x*2.6+vS,u.y*3.-t*2.8))*.6+vn(vec2(u.x*6.,u.y*6.-t*4.6))*.4;float w=mix(.62,.05,pow(u.y,.8));float f=smoothstep(w,w*.15,abs(u.x+(n-.5)*.6*u.y))*smoothstep(1.,.25,u.y+n*.42)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.5,.2,.02),vec3(3.,1.4,.3),smoothstep(.25,.95,f*(1.3-u.y)));gl_FragColor=vec4(c*f*1.5,1.);}"}),Sa*ur),s.setAttribute("aI",new ci(this.fa,4).setUsage(Fe)),this.flames.frustumCulled=!1,this.flames.renderOrder=15,this.flames.visible=!1,this.group.add(this.flames)}{const s=new Ji(1,.8,.5,11,1),r=s.getAttribute("position");for(let l=0;l<r.count;l++){const c=r.getX(l),h=r.getZ(l),f=Math.atan2(h,c),u=Math.hypot(c,h)*(.93+.1*Math.sin(f*3+1)+.05*Math.sin(f*5));r.setXYZ(l,Math.cos(f)*u,r.getY(l)-.25,Math.sin(f)*u)}const o=s.toNonIndexed();o.computeVertexNormals(),this.floes=new xo(o,new Qt({uniforms:xe(),vertexShader:"out vec3 vW,vN;void main(){vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pe+"in vec3 vW,vN;void main(){vec3 N=normalize(vN);float a=vn(vW.xz*3.1),b=vn(vW.xz*9.+4.),cr=smoothstep(.035,.0,abs(vn(vW.xz*1.7+9.)-.5))+smoothstep(.02,.0,abs(vn(vW.xz*3.3+2.)-.5))*.6;vec3 al=mix(vec3(.26,.50,.60),vec3(.62,.78,.86),a*.6+b*.25+cr*.5);if(N.y>.6)N=normalize(N+vec3(a-.5,0.,b-.5)*.16);vec3 c=lit(al,N,normalize(uCam-vW),mix(.10,.35,b),0.,1.,vW,.3)+vec3(.02,.07,.09)*(uAmbUp+uSunCol*.15);gl_FragColor=vec4(fog(c,vW),1.);}"}),Jl),this.floes.frustumCulled=!1,this.floes.visible=!1,this.group.add(this.floes)}{const s=new ue,r=[];for(let o=0;o<fr;o++)for(let l=0;l<Hi;l++){const c=(o*(Hi+1)+l)*2;r.push(c,c+1,c+2,c+2,c+1,c+3)}s.setAttribute("position",new ne(this.ap,3).setUsage(Fe)),s.setAttribute("aW",new ne(this.aw,2).setUsage(Fe)),s.setIndex(r),this.am=new se(s,new Qt({transparent:!0,depthWrite:!1,side:de,blending:Li,vertexShader:"in vec2 aW;out vec2 vW;void main(){vW=aW;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vW;void main(){float e=1.-abs(vW.x);gl_FragColor=vec4((vec3(1.4,1.1,3.)*e*e+vec3(5.,5.,6.)*smoothstep(.62,.95,e))*vW.y,1.);}"})),this.am.frustumCulled=!1,this.am.renderOrder=18,this.am.visible=!1,this.group.add(this.am);for(let o=0;o<fr;o++)this.arcs.push({a:new P,b:new P,w:.1,t:0,len:.2,p:new Float32Array((Hi+1)*3)})}}w;p;fx;au;group=new Le;cur="wind";fires=[];flames;fa=new Float32Array(Sa*ur*4);floes;arcs=[];am;ap=new Float32Array(fr*(Hi+1)*6);aw=new Float32Array(fr*(Hi+1)*4);glow=null;swordCol=new Nt;M=new Bt;Q=new Ze;onHeat=()=>{};flammable(t,e){const i=this.w.d,n=i.height(t,e);return tt.uWet.value<.4&&i.mask(t,e,1)<.3&&i.mask(t,e,3)<.3&&i.normal(t,e)[1]>.8&&n<320&&n>1.5&&i.water(t,e)===-1/0&&!(Math.hypot(t-150,e+110)<560&&n<53.5)}ignite(t,e,i=0){if(!this.flammable(t,e)||this.fires.some(o=>Math.hypot(o.x-t,o.z-e)<(o.t<$e?1.8:o.r*.75)))return!1;if(this.fires.length>=Sa){const o=this.fires.filter(l=>l.t>=$e).sort((l,c)=>c.t-l.t)[0];if(!o)return!1;this.fires.splice(this.fires.indexOf(o),1)}const n=this.w.d.height(t,e),s={x:t,y:n,z:e,r:1.5,h:24},r={p:new P(t,n+1.2,e),r:14,c:new Nt(0,0,0),f:1};return this.w.updrafts.push(s),this.w.lights.push(r),this.fires.push({x:t,y:n,z:e,r:.6,t:0,gen:i,born:0,k:0,up:s,light:r,seed:Math.floor(Math.random()*999),tick:.6}),this.au.sfx("ignite"),!0}quench(t){if(t.up){const e=this.w.updrafts.indexOf(t.up);e>=0&&this.w.updrafts.splice(e,1),t.up=null}if(t.light){const e=this.w.lights.indexOf(t.light);e>=0&&this.w.lights.splice(e,1),t.light=null}t.t<$e&&(t.t=$e)}freeze(t,e,i=1.55){const n=this.w.d,s=this.w.floes,r=n.water(t,e);if(r===-1/0||r-n.height(t,e)<.25)return!1;const o=s.find(l=>Math.hypot(l.x-t,l.z-e)<1.7&&Math.abs(l.y-r)<1);return o?(o.t=Math.min(o.t,.4),!1):(s.length>=Jl&&s.splice(s.indexOf(s.reduce((l,c)=>l.t>c.t?l:c)),1),s.push({x:t,y:r+.14,z:e,r:i,t:0,k:.2,yaw:Math.random()*6}),this.fx.emit(t,r+.2,e,12,{v:2.4,up:1.6,size:.09,a:.9,life:.7,col:[1.2,2.2,3],kind:2}),this.au.sfx("freeze"),!0)}swing(t){const e=this.p.pos,i=Math.sin(this.p.yaw),n=Math.cos(this.p.yaw);if(this.cur==="fire"&&t>=2&&this.ignite(e.x+i*2.6,e.z+n*2.6),this.cur==="ice")for(const s of[1.8,2.6,3.4]){const r=e.x+i*s,o=e.z+n*s;if(!this.w.floes.some(l=>Math.hypot(l.x-r,l.z-o)<2)&&Math.abs(this.w.d.water(r,o)-e.y)<2.5&&this.freeze(r,o))break}}arc(t,e,i=.09,n=.22){const s=this.arcs.reduce((l,c)=>l.t<c.t?l:c);s.a.copy(t),s.b.copy(e),s.w=i,s.t=s.len=n;const r=t.distanceTo(e),o=Math.min(r*.09,14);for(let l=0;l<=Hi;l++){const c=l/Hi,h=Math.sin(c*Math.PI)>.05?1:0;for(let f=0;f<3;f++)s.p[l*3+f]=t.getComponent(f)+(e.getComponent(f)-t.getComponent(f))*c+(Math.random()-.5)*2*o*h}}skyBolt(t,e,i,n=.5){const s=new P(t+(Math.random()-.5)*60,e+260,i+(Math.random()-.5)*60),r=new P(t,e,i);this.arc(s,r,n,.32);const o=s.clone().lerp(r,.55);this.arc(o,new P(t+40*(Math.random()-.5),e+70,i+40*(Math.random()-.5)),n*.5,.24)}next(){this.cur=wa[(wa.indexOf(this.cur)+1)%4],this.paint();const t=this.p.pos;this.fx.emit(t.x,t.y+1.1,t.z,14,{v:1.8,up:1.6,size:.08,a:1,life:.7,col:Be[this.cur].col,kind:2}),this.au.sfx("elem",wa.indexOf(this.cur))}paint(){this.p.hero.tint(this.cur==="wind"?null:Be[this.cur].col)}reset(){for(const t of this.fires)this.quench(t);this.fires.length=0,this.w.floes.length=0}update(t,e){const i=this.w,n=tt.uCam.value,s=tt.uWind.value;for(const u of this.fires)if(u.t+=t*(u.t<$e?1+e*4:1),u.t<$e){if(u.r=Math.min(3.3,u.r+t*.5),u.k=Math.min(1,u.k+t*.17),u.up&&(u.up.r=u.r+.4),u.light?.c.setRGB(4.6,1.8,.45).multiplyScalar(Xt(0,1.5,u.t)*Xt($e,$e-2,u.t)),u.born<2&&u.gen<3&&u.t>3+u.born*2.6){u.born++;const d=Math.atan2(s.y,s.x)+(Math.random()-.5)*1.5,m=3.7+Math.random()*1.2;Math.random()<.45+s.z*.25&&this.ignite(u.x+Math.cos(d)*m,u.z+Math.sin(d)*m,u.gen+1)}if((u.tick-=t)<0&&(u.tick=.5,this.onHeat(u)),Math.random()<t*14){const d=Math.random()*6.28,m=Math.random()*u.r;this.fx.emit(u.x+Math.cos(d)*m,u.y+.8,u.z+Math.sin(d)*m,1,{v:.8,up:3.2,size:.05,a:1,life:1.4,col:[4,1.5,.3],kind:2})}}else this.quench(u),u.k=1-Xt($e+ba*.35,$e+ba,u.t);for(let u=this.fires.length-1;u>=0;u--)this.fires[u].t>$e+ba&&this.fires.splice(u,1);tt.uBurnN.value=this.fires.length;let r=!1;this.fa.fill(0),this.fires.forEach((u,d)=>{if(tt.uBurn.value[d].set(u.x,u.z,u.r,u.k),u.t>=$e)return;r=!0;const m=Xt(0,.8,u.t)*Xt($e,$e-2.5,u.t);for(let v=0;v<ur;v++){const g=Zt(v,u.seed,1)*6.28,p=Math.sqrt(Zt(v,u.seed,2))*3.1,x=u.x+Math.cos(g)*p,M=u.z+Math.sin(g)*p;p>u.r||this.fa.set([x,i.d.height(x,M)-.1,M,m*(.5+.55*Zt(v,u.seed,3))*Xt(u.r,u.r-.8,p)],(d*ur+v)*4)}}),this.flames.visible=r,r&&(this.flames.geometry.getAttribute("aI").needsUpdate=!0);const o=i.floes;for(const u of o)u.t+=t,u.k=Math.min(1,Xt(-.1,.35,u.t))*Xt(dr,dr-1.6,u.t);for(let u=o.length-1;u>=0;u--)o[u].t>=dr&&o.splice(u,1);this.floes.visible=o.length>0,this.floes.count=o.length,o.forEach((u,d)=>{const m=u.t>dr-4?Math.sin(u.t*34)*.02:0;this.Q.setFromAxisAngle(Ql,u.yaw),this.floes.setMatrixAt(d,this.M.compose(new P(u.x+m,u.y,u.z),this.Q,new P(u.r*u.k+.001,1,u.r*u.k+.001)))}),o.length&&(this.floes.instanceMatrix.needsUpdate=!0);let l=!1;const c=new P,h=new P,f=new P;this.arcs.forEach((u,d)=>{u.t=Math.max(0,u.t-t);const m=u.t>0?u.t/u.len*(.65+.35*Math.sin(u.t*90)):0;m>0&&(l=!0),c.subVectors(u.b,u.a).normalize();for(let v=0;v<=Hi;v++){const g=(d*(Hi+1)+v)*2;f.fromArray(u.p,v*3),h.subVectors(n,f).cross(c).normalize().multiplyScalar(m>0?u.w:0);for(const p of[0,1]){const x=p?-1:1;this.ap[(g+p)*3]=f.x+h.x*x,this.ap[(g+p)*3+1]=f.y+h.y*x,this.ap[(g+p)*3+2]=f.z+h.z*x,this.aw[(g+p)*2]=x,this.aw[(g+p)*2+1]=m}}}),this.am.visible=l,l&&(this.am.geometry.getAttribute("position").needsUpdate=!0,this.am.geometry.getAttribute("aW").needsUpdate=!0),this.cur==="fire"?(this.glow||(this.glow={p:new P,r:11,c:this.swordCol.setRGB(1.5,.62,.16),f:1},i.lights.push(this.glow)),this.glow.p.copy(this.p.pos).addScaledVector(Ql,1.5)):this.glow&&(i.lights.splice(i.lights.indexOf(this.glow),1),this.glow=null)}burning(t,e,i){return this.fires.find(n=>n.t>.8&&n.t<$e-.5&&Math.hypot(n.x-t,n.z-i)<n.r*.8&&Math.abs(n.y-e)<1.4)}}const Ql=new P(0,1,0);class wi{constructor(t){this.col=t}col;p=[];n=[];c=[];ix=[];add(t,e,i,n,s=0){const r=this.p.length/3,o=t.getAttribute("position"),l=t.getAttribute("normal"),c=new P,h=new Yt().getNormalMatrix(e);for(let u=0;u<o.count;u++)c.fromBufferAttribute(o,u).applyMatrix4(e),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(l,u).applyMatrix3(h).normalize(),this.n.push(c.x,c.y,c.z),this.c.push(i.r,i.g,i.b,n+s*10);const f=t.index;if(f)for(let u=0;u<f.count;u++)this.ix.push(r+f.getX(u));else for(let u=0;u<o.count;u++)this.ix.push(r+u)}box(t,e,i,n,s,r,o=0,l={}){const c=new Rn(n,s,r,3,3,3),h=c.getAttribute("position"),f=l.wear??.05,u=Math.min(f+.02,n/4,s/4,r/4),d=new P,m=new P;for(let v=0;v<h.count;v++){d.fromBufferAttribute(h,v);const g=[n,s,r].map((M,y)=>Math.abs(Math.abs(d.getComponent(y))-M/2)<1e-4?1:0),p=g[0]+g[1]+g[2];m.copy(d);for(let M=0;M<3;M++){const y=[n,s,r][M]/2;g[M]?p>1&&m.setComponent(M,Math.sign(d.getComponent(M))*(y-u*(p>2?.55:.35))):m.setComponent(M,Math.sign(d.getComponent(M))*(y-u))}const x=Zt((t+d.x)*53,(i+d.z)*41,(e+d.y)*37)-.5;m.multiplyScalar(1+x*f*.5/Math.max(n,s,r)),h.setXYZ(v,m.x,m.y,m.z)}c.computeVertexNormals(),this.smooth(c),this.add(c,new Bt().makeRotationFromEuler(new ai(l.rx??0,o,l.rz??0,"YXZ")).setPosition(t,e,i),new Nt(l.col??16777215),l.layer??1,l.emit),l.solid!==!1&&this.col.push({x:t,y:e,z:i,hx:n/2,hy:s/2,hz:r/2,c:Math.cos(o),s:Math.sin(o),kind:0,climb:l.climb??!0})}smooth(t){const e=t.getAttribute("position"),i=t.getAttribute("normal"),n=new Map;for(let s=0;s<e.count;s++){const r=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,o=n.get(r)??[0,0,0];o[0]+=i.getX(s),o[1]+=i.getY(s),o[2]+=i.getZ(s),n.set(r,o)}for(let s=0;s<e.count;s++){const r=n.get(`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`),o=Math.hypot(r[0],r[1],r[2])||1;i.setXYZ(s,r[0]/o,r[1]/o,r[2]/o)}}cyl(t,e,i,n,s,r,o={}){const l=o.sides??24,c=new Ji(s,n,r,l,5),h=c.getAttribute("position");for(let u=0;u<h.count;u++){let d=h.getX(u),m=h.getY(u),v=h.getZ(u);const g=Math.atan2(v,d),p=o.flute?1-o.flute*(.5+.5*Math.cos(g*l/2)):1;o.broken&&m>r/2-.01&&(m-=(.5+.5*Math.sin(g*2+t))*n*1.3+Zt(g*9,t)*n*.4),h.setXYZ(u,d*p,m,v*p)}c.computeVertexNormals();const f=c.getAttribute("normal");for(let u=0;u<=5;u++){const d=u*(l+1),m=d+l,v=f.getX(d)+f.getX(m),g=f.getY(d)+f.getY(m),p=f.getZ(d)+f.getZ(m),x=Math.hypot(v,g,p)||1;f.setXYZ(d,v/x,g/x,p/x),f.setXYZ(m,v/x,g/x,p/x)}this.add(c,new Bt().makeRotationFromEuler(new ai(o.rx??0,o.yaw??0,o.rz??0,"YXZ")).setPosition(t,e,i),new Nt(o.col??16777215),o.layer??1,o.emit),o.solid!==!1&&!o.rx&&!o.rz&&this.col.push({x:t,y:e-(o.broken?n*.4:0),z:i,hx:Math.max(n,s),hy:r/2,hz:0,c:1,s:0,kind:1,climb:o.climb??!0})}mesh(){const t=new ue;t.setAttribute("position",new Rt(this.p,3)),t.setAttribute("normal",new Rt(this.n,3)),t.setAttribute("aC",new Rt(this.c,4)),t.setIndex(this.ix);const e=new se(t,Nm());return e.userData.depth=Fm(),e}}let Um,zm;const Nm=()=>Um??=new Qt({side:de,uniforms:xe(),vertexShader:"in vec4 aC;out vec3 vW,vN,vL,vM;out vec4 vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=position;vM=normal;vN=normalize(mat3(modelMatrix)*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pe+fn+`in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);vec3 a,n;float h;
   if(L>7.5){vec3 c=lit(vC.rgb*.6,N,normalize(uCam-vW),.32,.9,.9,vW,0.);c+=vC.rgb*em*.8;gl_FragColor=vec4(fog(c,vW),1.);return;}
   triplanar(L,vL,normalize(vM),L<1.5?.45:L>6.5?1.2:.8,a,n,h);n=n*(L<1.5?.6:.8);float g=H(vW.xz);float moss=L<1.5?smoothstep(.55,.8,vn(vW.xz*.9+vW.y)*.6+vn(vW.xz*3.+vW.y*2.)*.25+N.y*.28)*.55:0.;a*=vC.rgb*(L<1.5?1.9:1.);a=mix(a,vec3(.075,.095,.03)*(.6+h),moss);a*=mix(vec3(.62,.58,.5),vec3(1),smoothstep(0.,.8,vW.y-g));
   vec3 M=normalize(N+n);vec3 c=lit(a,M,normalize(uCam-vW),L>6.5?.95:.82,0.,(.45+.55*h)*mix(.55,1.,smoothstep(-.1,.7,vW.y-g)),vW,L>6.5?.25:0.);c+=vC.rgb*em*2.5;gl_FragColor=vec4(fog(c,vW),1.);}`}),Fm=()=>zm??=new Qt({side:de,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});function Vc(a,t=3){const e=new Ur(1,t),i=e.getAttribute("position"),n=Ar(a),s=Array.from({length:11},()=>({v:new P(n()-.5,n()-.5,n()-.5).normalize(),d:.62+n()*.3})),r=new P,o=new Map,l=[],c=[];for(let f=0;f<i.count;f++){r.fromBufferAttribute(i,f);const u=`${r.x.toFixed(4)},${r.y.toFixed(4)},${r.z.toFixed(4)}`;let d=o.get(u);if(d===void 0){for(const m of s){const v=r.dot(m.v)-m.d;v>0&&r.addScaledVector(m.v,-v*.92)}r.multiplyScalar(1+(Zt(r.x*90,r.y*90,r.z*90)-.5)*.035),d=l.length/3,o.set(u,d),l.push(r.x,r.y*.8,r.z)}c.push(d)}const h=new ue;return h.setAttribute("position",new Rt(l,3)),h.setIndex(c),h.computeVertexNormals(),h}class tc{all=[];grid=new Map;seal(){this.grid.clear();for(const t of this.all){const e=Math.hypot(t.hx,t.hz)+2;for(let i=Math.floor((t.x-e)/8);i<=Math.floor((t.x+e)/8);i++)for(let n=Math.floor((t.z-e)/8);n<=Math.floor((t.z+e)/8);n++){const s=(i+256)*512+n+256;(this.grid.get(s)??this.grid.set(s,[]).get(s)).push(t)}}}at(t,e){return this.grid.get((Math.floor(t/8)+256)*512+Math.floor(e/8)+256)}static dist(t,e,i,n){const s=e-t.x,r=Math.abs(i-t.y)-t.hy,o=n-t.z;let l,c;return t.kind?(l=Math.hypot(s,o)-t.hx,c=-1e9):(l=Math.abs(s*t.c-o*t.s)-t.hx,c=Math.abs(s*t.s+o*t.c)-t.hz),Math.hypot(Math.max(l,0),Math.max(c,0),Math.max(r,0))+Math.min(Math.max(l,c,r),0)}}const Go={kure:{name:"石くれ",hp:46,r:.5,h:.9,dmg:10,speed:3.7,xp:12,shard:1,poise:1,scale:1,sight:17},bannin:{name:"石の番人",hp:165,r:.7,h:2.3,dmg:22,speed:2.5,xp:36,shard:4,poise:60,scale:1,sight:19},kazakiri:{name:"風切り",hp:54,r:.55,h:2.5,dmg:13,speed:3.2,xp:22,shard:2,poise:1,scale:1,sight:23},king:{name:"石の王 ガルド",hp:3e3,r:1.7,h:5.6,dmg:28,speed:2.9,xp:320,shard:40,poise:420,scale:2.45,sight:24}},Wc=9,Gc=`in vec4 aC;in float aP;uniform mat4 uP[${Wc}];`,qc="vec4 w=uP[int(aP+.5)]*vec4(position,1.);",km=(a,t)=>new Qt({side:de,uniforms:xe({uFx:a,uP:t}),vertexShader:Gc+`out vec3 vW,vN,vL,vM;out vec4 vC;void main(){${qc}vW=w.xyz;vL=position*1.3;vM=normal;vN=normalize(mat3(uP[int(aP+.5)])*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:pe+fn+`uniform vec4 uFx;in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);
   if(L>7.5){vec3 b=mix(vC.rgb,vec3(1.,.16,.05),uFx.y);b=mix(b,vec3(.18,.2,.24),uFx.z);gl_FragColor=vec4(fog(b*(.9+.35*sin(uTime*3.+vL.y*4.)+uFx.y*4.+uFx.x*4.)*2.2,vW),1.);return;}
   vec3 a,n;float h;triplanar(L,vL,normalize(vM),.7,a,n,h);float ms=smoothstep(.5,.75,vn(vL.xz*2.3+vL.y)*.55+vM.y*.42);a*=vC.rgb*1.9;a=mix(a,vec3(.06,.085,.028)*(.6+h),ms*.8);
   vec3 c=lit(a,normalize(N+n*.75),normalize(uCam-vW),.8,0.,(.5+.5*h)*mix(.5,1.,smoothstep(-.1,.7,vW.y-H(vW.xz))),vW,0.);c+=(c*1.6+vec3(.2,.18,.15))*uFx.x+vec3(.9,.12,.02)*uFx.y*.10;float q=vn(vL.xz*3.+vec2(vL.y*2.-uTime*2.,0.));if(uFx.w>3.5)c+=vec3(1.6,1.2,3.4)*step(.72,vn(vL.xy*9.+uTime*23.));else if(uFx.w>2.5)c=mix(c,(vec3(.42,.68,.85)*(uAmbUp+uSunCol*.35*sat(dot(N,uSun)))+vec3(.03,.10,.14))*(.7+.6*h),.86);else if(uFx.w>1.5)c=mix(c,vec3(.45,.66,.80)*(uAmbUp+uSunCol*.25),.42*smoothstep(.2,.7,N.y*.5+h));else if(uFx.w>.5)c+=vec3(1.5,.36,.04)*smoothstep(.5,.85,q);gl_FragColor=vec4(fog(c,vW),1.);}`}),Bm=a=>new Qt({side:de,uniforms:{uP:a},vertexShader:Gc+`void main(){${qc}gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),Ea=12170148,Ci=9275516,ec=5824704,ic=new Map;function Om(a){const t=ic.get(a);if(t)return t;const e=new wi([]),i=[],n=new Bt,s=(c,h)=>{for(h();i.length<e.p.length/3;)i.push(c)},r=(c,h,f,u,d,m,v,g=Ea,p=1,x=0,M=2)=>e.add(Vc(c,M),n.compose(new P(h,f,u),new Ze().setFromEuler(new ai(0,c,0)),new P(d,m,v)),new Nt(g),p,x),o=(c,h,f,u)=>r(5,c,h,f,u,u,u,ec,8,1,1);if(a==="kure"){s(0,()=>{r(3,0,0,0,.46,.42,.5),r(8,.2,.26,-.12,.24,.24,.26,Ci),r(9,-.22,.2,.02,.2,.26,.2),o(.13,.08,.41,.075),o(-.13,.08,.41,.075),o(0,.3,-.05,.16)});for(let c=0;c<4;c++)s(1+c,()=>{r(11+c,0,-.14,0,.13,.2,.14,Ci),r(21+c,0,-.32,.03,.12,.1,.16)})}else if(a==="kazakiri"){s(0,()=>{r(4,0,0,0,.3,.42,.3),o(0,.02,.2,.2),r(14,0,.42,-.04,.16,.3,.16,Ci),r(15,0,-.44,0,.13,.3,.13,Ci)});for(let c=0;c<3;c++)s(1+c,()=>{e.box(0,0,.72,.09,.52,.62,0,{col:14209732,solid:!1,rx:.5,wear:.06}),e.box(0,.05,1.08,.05,.3,.3,0,{col:Ci,solid:!1,rx:.8,wear:.05}),o(0,0,.66,.07)})}else{const c=a==="king";s(0,()=>{r(2,0,0,0,.36,.3,.3,Ci)}),s(1,()=>{r(1,0,.12,0,.62,.52,.44),r(7,0,-.2,.02,.4,.3,.32,Ci),o(0,.1,.36,c?.2:.17),r(12,.44,.44,-.06,.3,.24,.3),r(13,-.44,.44,-.06,.32,.26,.3)}),s(2,()=>{if(e.box(0,.1,.02,.36,.36,.36,0,{col:Ea,solid:!1,wear:.12}),e.box(0,.27,.05,.42,.1,.44,0,{col:Ci,solid:!1,wear:.06}),o(.085,.1,.19,.045),o(-.085,.1,.19,.045),c)for(let h=0;h<7;h++){const f=h/7*6.283;e.cyl(Math.sin(f)*.2,.46+h%2*.05,Math.cos(f)*.2,.05,0,.34+h%2*.12,{col:ec,layer:8,emit:1,sides:5,solid:!1,rx:.32*Math.cos(f),rz:-.32*Math.sin(f)})}});for(const[h,f]of[[3,1],[5,-1]])s(h,()=>{r(16+h,0,-.24,0,.2,.34,.2,Ci),c&&e.cyl(.04*f,.24,0,.26,.24,.42,{col:14209732,flute:.07,sides:20,solid:!1,rz:-.35*f})}),s(h+1,()=>{r(26+h,0,-.26,.02,.27,.4,.27),r(36+h,0,-.62,.06,.3,.26,.32,Ea),c&&o(0,-.3,.2,.1)});for(const[h,f]of[[7,1],[8,-1]])s(h,()=>{r(41+h,0,-.26,0,.21,.34,.22,Ci),r(51+h,.02*f,-.72,.04,.24,.3,.3)})}const l=new ue;return l.setAttribute("position",new Rt(e.p,3)),l.setAttribute("normal",new Rt(e.n,3)),l.setAttribute("aC",new Rt(e.c,4)),l.setAttribute("aP",new Rt(i,1)),l.setIndex(e.ix),l.computeBoundingSphere(),ic.set(a,l),l}const Hm={kure:[[-1,0,.52,0],[0,.3,-.12,.28],[0,-.3,-.12,.28],[0,.3,-.12,-.28],[0,-.3,-.12,-.28]],kazakiri:[[-1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],man:[[-1,0,.98,0],[0,0,.5,0],[1,0,.62,.06],[1,.62,.3,0],[3,0,-.5,0],[1,-.62,.3,0],[5,0,-.5,0],[0,.24,-.02,0],[0,-.24,-.02,0]]},_r={leap:[.62,.36,.95],slam:[.95,.22,1.15],sweep:[.75,.3,1],shot:[.9,.1,1.5],stomp:[1.15,.2,1.25],throw:[1,.2,1.1],call:[1.3,.3,1]};class Ta{constructor(t,e,i,n,s){this.kind=t,this.w=n,this.lv=s,this.s=Go[t],this.hp=this.maxHp=Math.round(this.s.hp*(t==="king"?1:1+.26*(s-1))),this.home=new P(e,n.d.height(e,i),i),this.pos.copy(this.home),t==="king"&&(this.state="sleep");const r={value:this.mats};this.mesh=new se(Om(t),km(this.fx,r)),this.mesh.frustumCulled=!1,this.mesh.userData.depth=Bm(r);const o=Hm[t==="kure"?"kure":t==="kazakiri"?"kazakiri":"man"],l=new He;this.nodes.push(l),o.forEach(([c,h,f,u])=>{const d=new He;d.position.set(h,f,u),(c<0?l:this.nodes[c+1]).add(d),this.nodes.push(d)}),this.pose(.016)}kind;w;lv;s;pos=new P;vel=new P;yaw=Math.random()*6;hp;maxHp;state="idle";t=0;move="slam";done=!1;cool=.6+Math.random();poise=0;flash=0;glow=0;phase=1;calls=0;firm=0;speedK=1;engaged=!1;home;gone=!1;combo=0;mark={wind:0,fire:0,ice:0,bolt:0};burn=0;burnT=0;chill=0;frozen=0;shock=0;mesh;nodes=[];fx={value:new $t};mats=Array.from({length:Wc},()=>new Bt);walk=Math.random()*9;wander=0;side=Math.random()<.5?1:-1;scat=[];spin=0;T=0;r=new Array(20).fill(0);n=[0,1,0];get dmg(){return this.s.dmg*(this.kind==="king"?1:1+.16*(this.lv-1))}get pace(){return this.alive?this.frozen>0?0:this.chill>0?.5:1:1}get alive(){return this.state!=="dead"}center(t){return t.set(this.pos.x,this.pos.y+(this.kind==="kazakiri"?1.7:this.kind==="kure"?.5:this.s.h*.55),this.pos.z)}set(t){this.state=t,this.t=0,this.done=!1}begin(t){this.move=t,this.set("wind")}go(t,e,i){const n=this.pos.x+t*i,s=this.pos.z+e*i,r=this.w.d;if(r.water(n,s)>r.height(n,s)+.3||r.normal(n,s,this.n)[1]<.72&&this.kind!=="kazakiri")return;const o=this.kind==="king"?1.2:.7;if(this.kind!=="king"&&this.w.solid(n,this.pos.y+o,s)<this.s.r*.6){const l=this.w.grad(n,this.pos.y+o,s,nc);this.pos.x+=(t*.3-l.x*Math.min(0,t*l.x+e*l.z))*i,this.pos.z+=(e*.3-l.z*Math.min(0,t*l.x+e*l.z))*i;return}this.pos.x=n,this.pos.z=s,this.walk+=Math.hypot(t,e)*i}face(t,e,i){this.yaw=Te(this.yaw+Te(t-this.yaw)*(1-Math.exp(-e*i)))}roam(t,e,i){const n=this.s,s=e.x-this.pos.x,r=e.z-this.pos.z,o=Math.hypot(s,r)||1,l=Math.atan2(s,r);if(this.state==="idle"){if((this.wander-=t)<-3&&(this.wander=2+Math.random()*3),this.wander>0){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z;Math.hypot(c,h)>6?this.face(Math.atan2(c,h),3,t):this.yaw+=Math.sin(this.T*.7+this.walk)*t*.8,this.go(Math.sin(this.yaw)*n.speed*.25,Math.cos(this.yaw)*n.speed*.25,t)}}else if(this.state==="back"){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z,f=Math.hypot(c,h);this.face(Math.atan2(c,h),5,t),this.go(c/(f||1)*n.speed,h/(f||1)*n.speed,t),this.hp=Math.min(this.maxHp,this.hp+this.maxHp*.25*t),(f<2||this.t>12)&&(this.t>12&&this.pos.copy(this.home),this.set(this.kind==="king"?"sleep":"idle"))}else if(this.state==="chase"&&i){this.face(l,7,t);const c=n.speed*this.speedK,h=this.kind==="kazakiri"?10:this.kind==="kure"?2.7:this.kind==="king"?3.4:1.9;let f=o>h+.5?1:o<h-1?-.6:0;const u=this.kind==="king"?.25:.5;this.cool>0&&o<h+4&&(f*=.4,this.go(r/o*this.side*c*u,-s/o*this.side*c*u,t),Math.random()<t*.3&&(this.side*=-1)),this.go(s/o*c*f,r/o*c*f,t)}}ground(t){const e=this.pos,i=this.w.down(e.x,e.y+1.4,e.z,4)??this.w.d.height(e.x,e.z);e.y=qt(e.y,i,16,t)}pose(t){this.T+=t,this.firm-=t;const e=this.nodes,i=e[0],n=this.kind,s=this.state,r=this.s.scale,o=this.r,l=_r[this.move],c=s==="wind"?xt(this.t/(l[0]/this.speedK)):s==="hit"?1:0,h=s==="hit"?Xt(0,.8,this.t/l[1]):s==="rest"?1-Xt(.25,.8,this.t/l[2]):0,f=c*(1-h);this.flash=Math.max(0,this.flash-t*6),this.glow=qt(this.glow,s==="wind"?.25+c*.75:s==="hit"?1:0,12,t),this.fx.value.set(this.flash,this.glow,qt(this.fx.value.z,s==="stun"||s==="sleep"?1:0,8,t),this.alive?this.frozen>0?3:this.chill>0?2:this.burn>0?1:this.shock>0?4:0:0),i.position.copy(this.pos),i.rotation.set(0,this.yaw,0),i.scale.setScalar(r);const u=Math.sin(this.walk*(n==="kure"?3.4:n==="king"?1:2.1)),d=Math.cos(this.walk*(n==="kure"?3.4:n==="king"?1:2.1)),m=Math.sin(this.T*1.8),v=s==="stun"?1:0,g=s==="flinch"?1-xt(this.t/.35):0,p=new Array(20).fill(0);if(n==="kure"){const M=s==="hit"?Math.sin(xt(this.t/l[1])*Math.PI)*.75:0;p[0]=-f*.16+m*.012+Math.abs(u)*.04-v*.25+M,p[1]=-f*.4+(s==="hit"?.5:0)-g*.6,p[2]=v*.5+u*.05;for(let y=0;y<4;y++)p[3+y]=(y%3?u:-u)*.55-(s==="hit"?.9*(y<2?1:-1):0);this.mix(p,22,t),e[1].position.y=.52+o[0],e[1].rotation.set(o[1],0,o[2]);for(let y=0;y<4;y++)e[2+y].rotation.set(o[3+y],0,(y%2?-1:1)*.16)}else if(n==="kazakiri"){this.spin+=t*(1.6+this.glow*13)*(1-v*.9),p[0]=1.75+m*.16-v*1.15+g*.2,p[1]=f*-.3+g*-.5+v*.6,p[2]=1-f*.35+h*.5,this.mix(p,9,t),e[1].position.y=o[0],e[1].rotation.set(o[1],0,0);for(let M=0;M<3;M++)e[2+M].rotation.set(0,this.spin+M*Math.PI*2/3,0),e[2+M].scale.setScalar(xt(o[2],.4,1.6))}else{const M=this.move,y=M==="slam"||M==="call"?1:0,T=M==="sweep"||M==="throw"?1:0,b=M==="stomp"?1:0,E=s==="sleep"?1:0;p[0]=Math.abs(d)*.05-.05-v*.38-E*.5-h*y*.22+f*b*.04,p[1]=.06+m*.02-f*y*.35+h*y*.95+v*.6+E*.75-g*.35-f*b*.15+h*b*.3,p[2]=u*.1-f*T*.95+h*T*1.1,p[3]=v*.5+E*.5-h*.2,p[4]=u*.45-f*y*2.7-h*y*1.15+f*T*.2-h*T*.6+f*b*-.5,p[5]=-u*.45-f*y*2.7-h*y*1.15-f*T*.9-h*T*1.45+f*b*-.5,p[6]=.14+f*y*.15+f*b*.9,p[7]=.14+f*y*.15+f*T*1.25+h*T*.1+f*b*.9,p[8]=-.35-f*.5+h*.3,p[9]=-.35-f*.4+h*.3,p[10]=-u*.5-v*.5-E*1.1-f*b*1.15,p[11]=u*.5+v*.3+E*.3+h*y*.3,this.mix(p,s==="hit"?26:11,t),e[1].position.y=.98+o[0],e[1].rotation.set(o[1]*.35,o[2]*.4,0,"YXZ"),e[2].rotation.set(o[1]*.65,o[2]*.6,0,"YXZ"),e[3].rotation.set(-o[1]*.6+o[3],-o[2]*.6,0,"YXZ"),e[4].rotation.set(o[4],0,o[6]),e[6].rotation.set(o[5],0,-o[7]),e[5].rotation.set(o[8],0,0),e[7].rotation.set(o[9],0,0),e[8].rotation.set(o[10]-o[1]*.35,0,.04),e[9].rotation.set(o[11]-o[1]*.35,0,-.04)}i.updateMatrixWorld(!0);const x=s==="dead"?this.t:0;for(let M=1;M<e.length;M++){const y=this.mats[M-1].copy(e[M].matrixWorld);if(s==="dead"){const T=this.scat[M]??=new P((Math.random()-.5)*5,1.5+Math.random()*3.4,(Math.random()-.5)*5).multiplyScalar(Math.sqrt(r)),b=xt(1.5-x*1.15);y.scale(nc.set(b,b,b));const E=y.elements;E[12]+=T.x*x,E[13]=Math.max(E[13]+T.y*x-6.5*x*x,this.pos.y+.1),E[14]+=T.z*x}}x>1.3&&(this.gone=!0)}mix(t,e,i){const n=1-Math.exp(-e*i);for(let s=0;s<t.length;s++)this.r[s]=Ft(this.r[s],t[s],n)}dispose(){this.mesh.material.dispose(),this.mesh.userData.depth.dispose()}}const nc=new P,De=(a,t,e,i,n,s)=>({id:a,x:t,z:e,lv:i,kinds:n,lamp:s,cleared:!1,t:0,foes:null}),Vm=()=>[De("camp",-60,212,1,["kure","kure"]),De("meadow_w",-330,420,1,["kure","kure","kure"]),De("meadow_sw",-300,620,1,["kure","kazakiri"]),De("meadow_e",300,560,2,["kure","kure","kazakiri"]),De("road_e1",170,296,1,["kure","kure"]),De("road_e2",340,322,2,["kure","kazakiri"]),De("bridge",700,66,2,["bannin"]),De("g_ruins",922,58,2,["bannin","kure","kure","kazakiri"],"ruins"),De("road_w1",-460,178,2,["kure","kure","kure"]),De("road_w2",-680,132,3,["kazakiri","kazakiri"]),De("g_shrine",-862,50,3,["bannin","kazakiri","kure","kure"],"shrine"),De("road_s1",-110,806,2,["kure","kure"]),De("road_s2",20,1096,3,["bannin","kure"]),De("g_stones",68,1184,3,["bannin","bannin","kure","kure"],"stones"),De("north_w",-300,-190,3,["kure","kure","kazakiri"]),De("north_gate",-190,-340,3,["bannin"]),De("far_nw",-478,-770,4,["bannin","kazakiri"]),De("far_e",1200,1040,3,["kure","kure","kure","kazakiri"]),De("far_w",-1122,428,4,["bannin","bannin"]),De("far_s",512,896,3,["bannin","kazakiri"])],Ii={x:-60,z:-447},It=new P,Vi=new P;class Wm{constructor(t,e,i,n,s,r,o){this.w=t,this.p=e,this.rig=i,this.fx=n,this.au=s,this.ui=r,this.casters=o,this.el=new Lm(t,e,n,s),this.group.add(this.el.group),this.el.onHeat=d=>{for(const v of this.foes)v.alive&&Math.hypot(v.pos.x-d.x,v.pos.z-d.z)<d.r+v.s.r*.5&&Math.abs(v.pos.y-d.y)<3&&(this.afflict(v,"fire",26),this.hurtFoe(v,this.atk*.22,"fire"));const m=e.pos;!this.peace&&e.state!=="roll"&&e.state!=="glide"&&e.state!=="air"&&Math.hypot(m.x-d.x,m.z-d.z)<d.r*.7&&d.t>1.2&&d.t<9&&Math.abs(m.y-d.y)<1.3&&e.hurt(3)};const l=(d,m,v,g)=>{const p=new se(d,new Qt({uniforms:xe(g),transparent:!0,depthWrite:!1,side:de,blending:Li,vertexShader:Ei+m,fragmentShader:pe+v}));return p.frustumCulled=!1,p.visible=!1,p.renderOrder=17,this.group.add(p),p};for(let d=0;d<12;d++){const m=l(new Ur(.24,2),"out vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;in vec3 vN,vW;void main(){float f=pow(sat(dot(normalize(vN),normalize(uCam-vW))),1.5);gl_FragColor=vec4(uC*(.35+2.6*f),1.);}",{uC:{value:new Nt(2,.5,.2)}});this.shots.push({m,v:new P,dmg:0,life:0,own:!1,from:null})}const c=new ko(0,1,72,8),h="uniform vec4 uC;out vec2 vP;void main(){vP=position.xy;vec2 q=uC.xz+position.xy*uC.w;gl_Position=projectionMatrix*viewMatrix*vec4(q.x,max(H(q),uC.y-1.5)+.1,q.y,1.);}";for(let d=0;d<6;d++){const m=l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float w=uK.w;float a=smoothstep(1.-w,1.-w*.35,r)*smoothstep(1.,1.-w*.25,r);gl_FragColor=vec4(uK.rgb*a*(.7+.5*vn(vP*22.+uTime*3.)),1.);}",{uC:{value:new $t},uK:{value:new $t(1,1,1,.2)}});this.waves.push({m,r:0,v:0,max:0,dmg:0,hit:!1,from:null})}for(let d=0;d<4;d++)this.marks.push(l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float e=smoothstep(.9,.97,r)*smoothstep(1.,.98,r);float f=smoothstep(uK.a,uK.a-.04,r)*.34;gl_FragColor=vec4(uK.rgb*(e+f)*step(r,1.),1.);}",{uC:{value:new $t},uK:{value:new $t(1.6,.22,.05,0)}}));const f=new ue,u=[];for(let d=0;d<47;d++)u.push(d*2,d*2+1,d*2+2,d*2+2,d*2+1,d*2+3);f.setAttribute("position",new ne(this.tp,3).setUsage(Fe)),f.setAttribute("aA",new ne(this.ta,1).setUsage(Fe)),f.setIndex(u),this.trail=l(f,"in float aA;out float vA;out float vE;void main(){vA=aA;vE=float(gl_VertexID%2);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","in float vA,vE;uniform float uG;uniform vec4 uE;void main(){float a=vA*vA*smoothstep(0.,.9,vE);vec3 c=mix(mix(vec3(.75,.95,1.),vec3(.2,1.5,1.1),uG),uE.rgb*(.55+.8*vE),uE.w);gl_FragColor=vec4(c*a*1.5,1.);}",{uG:{value:0},uE:{value:new $t}})}w;p;rig;fx;au;ui;casters;group=new Le;groups=Vm();foes=[];peace=!1;king=null;kingDown=!1;kingOpen=!1;lv=1;xp=0;shards=0;sword=0;bonus=0;gauge=0;kills=0;lock=null;inv=0;slow=0;stop=0;crit=0;evadeId=-1;calm=0;fighting=0;beat=0;skillT=0;shots=[];waves=[];marks=[];trail;tp=new Float32Array(288);ta=new Float32Array(96);tn=0;last=[new P,new P];on=!1;onClear=()=>{};onKing=()=>{};onKill=()=>{};onDrop=()=>{};el;seen=new Set;get need(){return Math.round(34*Math.pow(this.lv,1.35))}get atk(){return 12*(1+.08*(this.lv-1))*(1+.22*this.sword)}get forgeCost(){return[8,18,34,56,85][this.sword]??0}refit(){this.p.maxHp=100+8*(this.lv-1)+this.bonus,this.p.hp=Math.min(this.p.hp,this.p.maxHp),this.p.hero.temper(this.sword),this.trail.material.uniforms.uG.value=this.sword/5}gainXp(t){this.xp+=t;let e=!1;for(;this.xp>=this.need;)this.xp-=this.need,this.lv++,e=!0;e&&(this.refit(),this.p.hp=this.p.maxHp,this.p.st=this.p.maxSt,this.p.tired=!1,this.au.sfx("levelup"),this.ui.toast(`レベル ${this.lv} に上がった。体力と攻撃力が増えた`),this.fx.emit(this.p.pos.x,this.p.pos.y+.6,this.p.pos.z,26,{v:2.2,up:3,size:.1,a:1,life:1.2,col:[2.2,1.7,.6],kind:2}))}forge(){const t=this.forgeCost;return this.sword>=5?(this.ui.toast("剣はこれ以上鍛えられない"),!1):this.shards<t?(this.ui.toast(`風の欠片が足りない（${this.shards} / ${t}）`),!1):(this.shards-=t,this.sword++,this.refit(),this.au.sfx("forge"),this.ui.toast(`剣を鍛えた。強化 +${this.sword}`),!0)}warp(t){return this.stop>0?(this.stop-=t,t*.06):this.slow>0?(this.slow-=t,t*.32):t}update(t,e,i,n){const s=this.p,r=s.pos;this.inv=Math.max(0,this.inv-t),this.crit=Math.max(0,this.crit-t),this.skillT=Math.max(0,this.skillT-t),s.state!=="roll"&&(this.evadeId=-1),this.spawn(t);let o=0;this.el.update(t,tt.uWet.value>.45?1:0);for(const c of this.foes){this.ail(c,t);const h=c.pace;h>0&&this.think(c,t*h),c.pose(t*h||1e-4),c.engaged&&c.alive&&(o=Math.max(o,c.kind==="king"?2:1))}for(const c of this.foes)c.gone&&this.remove(c);if(this.foes=this.foes.filter(c=>!c.gone),this.push(t),o?(!this.fighting&&s.state==="ground"&&s.safe.copy(r),this.fighting=o,this.calm=0):(this.calm+=t)>2&&(this.fighting=0),s.safeHold=this.fighting>0,this.music(t),s.state==="down"){if(this.fighting)for(const c of this.foes)c.alive&&c.engaged&&(c.engaged=!1,c.set("back"));this.lock=null}this.lock&&(!this.lock.alive||this.lock.gone||this.lock.pos.distanceTo(r)>32)&&(this.lock=this.pick(16,e,this.lock)??null),n&&(this.lock=this.lock?null:this.pick(24,null)??null);const l=this.lock??this.pick(4.6,e);if(l){const c=l.pos.x-r.x,h=l.pos.z-r.z,f=Math.hypot(c,h);s.aim=f-l.s.r<6?{x:c,z:h,d:f-l.s.r+.35}:null}else s.aim=null;this.rig.lock=this.lock?this.lock.center(this.rig.lock??new P):null,i&&this.gale(),this.moveShots(t),this.moveWaves(t),this.marking(),this.ribbon(t),this.hudFoes()}pick(t,e,i){const n=this.p.pos,s=e??this.p.yaw;let r,o=1e9;for(const l of this.foes){if(!l.alive||l===i||l.state==="sleep")continue;const c=l.pos.x-n.x,h=l.pos.z-n.z,f=Math.hypot(c,h)-l.s.r,u=Math.abs(Te(Math.atan2(c,h)-s));if(f>t||Math.abs(l.pos.y-n.y)>6)continue;const d=f+u*(t>10?3:1.4);d<o&&(o=d,r=l)}return r}add(t){return this.foes.push(t),this.group.add(t.mesh),this.casters.push(t.mesh),t}remove(t){this.group.remove(t.mesh);const e=this.casters.indexOf(t.mesh);e>=0&&this.casters.splice(e,1),t.dispose(),t.gone=!0}spawn(t){const e=this.p.pos;for(const n of this.groups){const s=Math.hypot(n.x-e.x,n.z-e.z);if(n.cleared){!n.lamp&&(n.t+=t)>420&&s>90&&(n.cleared=!1,n.t=0);continue}!n.foes&&s<125?n.foes=n.kinds.map((r,o)=>{const l=o*2.4+.6,c=n.kinds.length>1?2.6+o*.7:0;return this.add(new Ta(r,n.x+Math.cos(l)*c,n.z+Math.sin(l)*c,this.w,n.lv))}):n.foes&&(s>165&&!n.foes.some(r=>r.engaged)?(n.foes.forEach(r=>this.remove(r)),n.foes=null):n.foes.every(r=>!r.alive)&&(n.cleared=!0,n.t=0,n.foes=null,this.onClear(n)))}const i=Math.hypot(Ii.x-e.x,Ii.z-e.z);this.kingOpen&&!this.kingDown&&!this.king&&i<170&&(this.king=this.add(new Ta("king",Ii.x,Ii.z,this.w,1)),this.king.yaw=0),this.king&&i>220&&(this.remove(this.king),this.king=null)}clear(){this.el.reset(),this.foes.forEach(t=>this.remove(t)),this.foes=[],this.king=null,this.lock=null;for(const t of this.groups)t.foes=null}think(t,e){const i=this.p,n=i.pos,s=n.x-t.pos.x,r=n.z-t.pos.z,o=n.y-t.pos.y,l=Math.hypot(s,r),c=Math.atan2(s,r),h=t.kind,f=h==="king";t.t+=e,t.cool-=e,t.state!=="dead"&&t.ground(e);const u=!this.peace&&i.state!=="down"&&Math.abs(o)<14,d=t.state;if((d==="idle"||d==="sleep")&&u&&l<t.s.sight*(i.guarding?.8:1)){this.alert(t);return}if(t.engaged&&t.alive&&d!=="back"&&(!u||Math.hypot(t.pos.x-t.home.x,t.pos.z-t.home.z)>(f?62:42)||l>(f?60:44))){t.engaged=!1,t.set("back"),t.phase=1,t.speedK=1;return}const m=_r[t.move],v=t.speedK;if(d==="idle"||d==="back"||d==="chase")t.roam(e,n,!0),d==="chase"&&t.cool<=0&&u&&this.choose(t,l,o);else if(d==="wind"){const g=t.t*v/m[0];g<.78&&t.face(c,8,e),g>=1&&(t.set("hit"),(t.move==="slam"||t.move==="sweep")&&this.au.sfx("dodge"))}else d==="hit"?(this.act(t,e,l,s,r,o),t.t>=m[1]&&t.set("rest")):d==="rest"?t.t>=m[2]/v&&(t.combo++,t.cool=(f?.35:.7+Math.random()*1.1)/v,t.set("chase")):d==="stun"?t.t>(f?4.2:2.4)&&(t.poise=0,t.set("chase"),t.cool=.5):d==="flinch"&&(t.go(t.vel.x,t.vel.z,e),t.vel.multiplyScalar(Math.exp(-7*e)),t.t>.42&&(t.set("chase"),t.cool=Math.max(t.cool,.35)))}alert(t){const e=this.groups.find(i=>i.foes?.includes(t));for(const i of e?.foes??[t])i.alive&&!i.engaged&&(i.engaged=!0,i.set("chase"),i.cool=.8+Math.random()*1.2);this.au.sfx("alert"),t.kind==="king"&&(t.engaged=!0,t.set("chase"),t.cool=1.6,this.rig.shake=1.2,this.au.sfx("roar"),this.onKing("wake"))}choose(t,e,i){const n=r=>{t.begin(r),this.au.sfx("charge")},s=this.foes.filter(r=>r!==t&&(r.state==="wind"||r.state==="hit")).length;if(t.kind!=="king"&&s>=2){t.cool=.3;return}if(t.kind==="kure")e<4.2&&Math.abs(i)<1.8&&n("leap");else if(t.kind==="kazakiri")e<17&&n("shot");else if(t.kind==="bannin")e<3&&Math.abs(i)<2.5&&n(t.combo%2?"sweep":"slam");else{const r=t.phase;r>=3&&t.calls<2&&this.foes.filter(o=>o.alive&&o.kind==="kure").length<2&&t.combo%4===3?(t.calls++,n("call")):r>=2&&(e>9||t.combo%5===4)?n("throw"):r>=2&&t.combo%3===2?n("stomp"):e<7?n(t.combo%2?"sweep":"slam"):e>13&&n("throw")}}act(t,e,i,n,s,r){const o=t.kind==="king",l=_r[t.move],c=Math.sin(t.yaw),h=Math.cos(t.yaw),f=this.p.pos,u=t.t>=l[1]*.55;switch(t.move){case"leap":t.go(c*9.5,h*9.5,e),!t.done&&i<t.s.r+.62&&r<1.1&&r>-1.4&&(t.done=!0,this.strike(t,t.dmg,t.pos));break;case"slam":if(u&&!t.done){t.done=!0;const d=o?4.3:1.7,m=o?3.5:1.75,v=t.pos.x+c*d,g=t.pos.z+h*d;this.dust(v,t.pos.y,g,o?26:12,o?5:2.4),this.wave(v,t.pos.y,g,m*.4,o?16:9,m*1.5,0,t,[1.2,.7,.35]),this.rig.shake=Math.max(this.rig.shake,o?1.3:xt(1.1-i/12)),this.au.sfx("boom",o?1.4:.8),Math.hypot(f.x-v,f.z-g)<m+.2&&r<1.7&&this.strike(t,t.dmg*1.15,t.pos,!0)}break;case"sweep":u&&!t.done&&(t.done=!0,i<(o?6.6:2.9)+.2&&Math.abs(Te(Math.atan2(n,s)-t.yaw))<1.4&&r<t.s.h*.55&&this.strike(t,t.dmg,t.pos,!0),o&&(this.dust(t.pos.x+c*4,t.pos.y,t.pos.z+h*4,16,5),this.rig.shake=Math.max(this.rig.shake,.7)));break;case"stomp":t.done||(t.done=!0,this.wave(t.pos.x,t.pos.y,t.pos.z,1.5,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),t.phase>=3&&this.wave(t.pos.x,t.pos.y,t.pos.z,-6,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),this.dust(t.pos.x,t.pos.y,t.pos.z,26,6),this.rig.shake=1.4,this.au.sfx("boom",1.5));break;case"shot":t.done||(t.done=!0,t.center(It).add(Vi.set(c*.6,0,h*.6)),this.shoot(It,13,t.dmg,t,0),this.au.sfx("shot"));break;case"throw":if(!t.done){t.done=!0,t.center(It).add(Vi.set(c*2,1.2,h*2));for(const d of t.phase>=3?[-.32,-.16,0,.16,.32]:[-.2,0,.2])this.shoot(It,16,t.dmg*.7,t,d,2.1);this.au.sfx("shot"),this.au.sfx("boom",.6)}break;case"call":if(!t.done){t.done=!0,this.au.sfx("roar"),this.rig.shake=1;for(const d of[-1,1]){const m=t.pos.x+h*d*6,v=t.pos.z-c*d*6,g=this.add(new Ta("kure",m,v,this.w,2));g.engaged=!0,g.set("chase"),this.dust(m,g.pos.y,v,12,2.5)}}break}}strike(t,e,i,n=!1){const s=this.p,r=s.pos;if(this.inv>0||s.state==="down"||this.peace)return"none";const o=i.x-r.x,l=i.z-r.z,c=Math.hypot(o,l)||1;if(s.state==="roll"&&s.sT<.46)return this.evadeId<0&&(this.evadeId=1,s.sT<.34&&(this.slow=1,this.crit=2.6,this.charge(22),this.ui.float("見切り",It.copy(r).setY(r.y+2),"good"),this.au.sfx("evade"))),"evade";if(s.guarding&&Math.abs(Te(Math.atan2(o,l)-s.yaw))<1.75){const h=It.set(r.x+o/c*.6,r.y+1.25,r.z+l/c*.6);return s.guardT<.26?(this.charge(20),this.stop=.1,this.rig.shake=.7,this.au.sfx("parry"),this.fx.emit(h.x,h.y,h.z,22,{v:4.5,up:2.2,size:.05,a:1,life:.5,col:[5,3.6,1.6],kind:2}),this.ui.float("弾き",It.copy(r).setY(r.y+2),"good"),t&&c<t.s.r+6&&(t.kind==="king"?(t.poise+=70,this.poised(t)):this.stun(t)),s.use(-6),s.st=Math.min(s.maxSt,s.st),this.inv=.25,"parry"):(s.use(e*.9),s.hurt(e*.18),s.vel.x-=o/c*5,s.vel.z-=l/c*5,this.inv=.3,this.au.sfx("block"),this.fx.emit(h.x,h.y,h.z,8,{v:3,up:1.5,size:.04,a:1,life:.4,col:[3,2,1],kind:2}),this.rig.shake=.5,s.tired&&s.knock(-o/c,-l/c,6),"block")}return this.inv=.85,s.hurt(e),this.stop=.05,this.ui.float(String(Math.round(e)),It.copy(r).setY(r.y+1.9),"bad"),s.knock(-o/c,-l/c,n?8:4.5),"hit"}charge(t){const e=this.gauge>=100;this.gauge=Math.min(100,this.gauge+t),!e&&this.gauge>=100&&this.au.sfx("ready")}stun(t){t.set("stun"),t.poise=0,this.au.sfx("stun")}poised(t){t.poise>=t.s.poise&&t.state!=="stun"&&t.alive&&(this.stun(t),this.ui.float("体勢を崩した",t.center(It).setY(t.pos.y+t.s.h+.3),"good"))}swing(t){const e=this.p,i=e.pos,n=t===3,s=n?3.6:t===2?2.75:2.4,r=n?2.3:[1,1.1,1.9][t];let o=0;for(const l of this.foes){if(!l.alive)continue;const c=l.pos.x-i.x,h=l.pos.z-i.z,f=Math.hypot(c,h)-l.s.r,u=i.y-l.pos.y;f>s||u>l.s.h+.7||u<-2.2||!n&&f>.5&&Math.abs(Te(Math.atan2(c,h)-e.yaw))>1.25||(this.damage(l,this.atk*r,t>=2,c,h),o++)}n&&(this.dust(i.x,i.y,i.z,18,4),this.wave(i.x,i.y,i.z,.4,11,4.2,0,null,[.5,1.6,1.3]),this.rig.shake=.9,this.au.sfx("boom",.8)),o&&(this.stop=t>=2?.09:.05,this.rig.shake=Math.max(this.rig.shake,t>=2?.6:.28),this.charge(4+t*2+o)),this.el.swing(t);for(const l of this.shots)l.life>0&&!l.own&&l.m.position.distanceTo(It.copy(i).setY(i.y+1.1))<2.4&&this.reflect(l)}afflict(t,e,i){if(!t.alive)return;const n=tt.uWet.value,s=As(t.kind,t.phase);let r=s[0]===e?1.6:s[1]===e?.5:1;if(e==="fire"&&(r*=1-n*.5),e==="bolt"&&(r*=1+n*.5),e==="ice"&&(r*=1+n*.25),t.kind==="king"&&(r*=.35),!(e==="ice"&&t.frozen>0||e==="fire"&&t.burn>1)&&!((t.mark[e]+=i*r)<100))if(t.mark[e]=0,t.center(It),this.ui.float(Be[e].done,It.setY(t.pos.y+t.s.h+.5),"el-"+e),t.center(It),this.fx.emit(It.x,It.y,It.z,16,{v:3,up:2.4,size:.1,a:1,life:.8,col:Be[e].col,kind:2}),e==="fire")t.burn=5*(1-n*.5),t.burnT=.5,t.chill=t.frozen=0,this.el.ignite(t.pos.x,t.pos.z),this.au.sfx("ignite");else if(e==="ice")t.burn=0,t.kind==="king"?t.chill=6:(t.frozen=t.kind==="bannin"?2:2.7,t.chill=t.frozen+3),this.au.sfx("freeze");else if(e==="bolt")this.chain(t),t.poise+=35,this.poised(t);else{if(t.poise+=50,t.s.poise<=1){const o=this.p.pos,l=t.pos.x-o.x,c=t.pos.z-o.z,h=Math.hypot(l,c)||1;t.state!=="stun"&&t.set("flinch"),t.firm=1.6,t.vel.set(l/h*15,0,c/h*15)}else this.poised(t);this.au.sfx("gale")}}chain(t){const e=tt.uWet.value,i=7+4*e,n=t.center(new P),s=e>.4?3:2;t.shock=.7,this.au.sfx("zap"),this.foes.filter(r=>r!==t&&r.alive&&r.pos.distanceTo(t.pos)<i+r.s.r).sort((r,o)=>r.pos.distanceTo(t.pos)-o.pos.distanceTo(t.pos)).slice(0,s).forEach(r=>{const o=r.center(new P);this.el.arc(n,o,.08,.3),r.shock=.7,this.hurtFoe(r,this.atk*.7,"bolt")})}ail(t,e){for(const i of["wind","fire","ice","bolt"])t.mark[i]=Math.max(0,t.mark[i]-6*e);t.frozen=Math.max(0,t.frozen-e),t.chill=Math.max(0,t.chill-e),t.shock=Math.max(0,t.shock-e),t.burn>0&&t.alive&&(t.burn-=e,Math.random()<e*22&&(t.center(It),this.fx.emit(It.x+(Math.random()-.5)*t.s.r,It.y+(Math.random()-.3)*t.s.h*.5,It.z+(Math.random()-.5)*t.s.r,1,{v:.4,up:2.2,size:.16*t.s.scale,a:.9,life:.6,col:[3,.9,.15],kind:2})),(t.burnT-=e)<0&&(t.burnT=.5,this.hurtFoe(t,this.atk*.24,"fire")))}hurtFoe(t,e,i){if(!t.alive)return;const n=As(t.kind,t.phase);e=Math.max(1,Math.round(e*(n[0]===i?1.5:n[1]===i?.6:1))),!t.engaged&&t.state!=="back"&&this.alert(t),t.hp-=e,t.flash=Math.max(t.flash,.4),t.center(It),this.ui.float(String(e),It.setY(It.y+.5),"el-"+i),t.hp<=0?this.kill(t):this.phases(t)}damage(t,e,i,n,s,r=this.el.cur){if(!t.alive)return;{const c=As(t.kind,t.phase);if(c[0]===r){e*=1.5,this.ui.float("弱点",t.center(It).setY(t.pos.y+t.s.h+.2),"el-"+r);const h=t.kind+(t.kind==="king"?t.phase:"")+":"+r;this.seen.has(h)||(this.seen.add(h),this.ui.toast(`${Go[t.kind].name}は${Be[r].n}に弱い`))}else c[1]===r&&(e*=.7);r==="bolt"&&(e*=1+.25*tt.uWet.value),t.frozen>0&&(e*=1.3,i&&(t.frozen=0,t.center(It),this.fx.emit(It.x,It.y,It.z,20,{v:4.5,up:3,size:.09,a:1,life:.7,col:[1,2,2.8],kind:2}),this.au.sfx("shatter")))}!t.engaged&&this.foes.includes(t)&&((t.state==="sleep"||!t.engaged)&&this.alert(t),e*=1.5);const o=t.state==="stun"||this.crit>0;e=Math.max(1,Math.round(e*(o?1.6:1)*(.92+Math.random()*.16))),t.hp-=e,t.flash=1;const l=Math.hypot(n,s)||1;if(t.center(It),this.fx.emit(It.x-n/l*t.s.r*.7,It.y,It.z-s/l*t.s.r*.7,o?14:8,{v:3.6,up:2.4,size:.05,a:1,life:.45,col:o?[5,3.2,.9]:[2.4,3,2.8],kind:2}),this.fx.emit(It.x,It.y,It.z,5,{v:2,up:2,size:.12,a:.7,life:.6,col:[.5,.47,.4],kind:1}),this.ui.float(String(e),It.setY(It.y+.5+Math.random()*.3),o?"crit":""),this.au.sfx(i?"hitHeavy":"hit"),t.hp<=0){this.kill(t);return}if(this.afflict(t,r,i?40:24),t.frozen>0)return void this.phases(t);t.s.poise<=1?t.state!=="hit"&&t.state!=="stun"&&(i||t.firm<=0)&&(t.firm=1.6,t.set("flinch"),t.vel.set(n/l*(i?6:3),0,s/l*(i?6:3))):t.state!=="stun"&&(t.poise+=e*(i?1.3:.8),this.poised(t)),this.phases(t)}phases(t){if(t.kind==="king"){const e=t.hp<t.maxHp*.3?3:t.hp<t.maxHp*.65?2:1;e>t.phase&&(t.phase=e,t.speedK=e===3?1.35:1.12,t.poise=0,t.begin("stomp"),this.au.sfx("roar"),this.ui.toast(e===2?"大地が揺れはじめた。衝撃の輪は跳んでかわせる":"石の王が荒れ狂う"))}}kill(t){if(t.set("dead"),t.engaged=!1,this.kills++,this.stop=t.kind==="king"?.35:.1,t.kind==="king"&&(this.slow=1.6),this.rig.shake=Math.max(this.rig.shake,t.kind==="king"?2:.5),this.au.sfx("crumble"),t.center(It),this.dust(It.x,t.pos.y,It.z,t.kind==="king"?50:16,t.s.h),this.fx.emit(It.x,It.y,It.z,18,{v:2.4,up:2.6,size:.09,a:1,life:1.2,col:[.6,2.4,1.8],kind:2}),this.shards+=t.s.shard,this.ui.float(`欠片 +${t.s.shard}`,It.setY(It.y+1),"good"),this.gainXp(Math.round(t.s.xp*(1+.25*(t.lv-1)))),this.onKill(),Math.random()<.22&&this.onDrop(),t.kind==="king"){this.kingDown=!0,this.king=null;for(const e of this.foes)e.alive&&e.engaged&&this.kill(e);this.onKing("down")}}gale(){const t=this.p,e=t.pos,i=t.state;if(this.gauge<100||!(i==="ground"||i==="attack"||i==="air"||i==="glide"||i==="roll")){this.gauge<100&&this.ui.toast("力が足りない。攻撃や弾きで溜まる");return}const n=this.el.cur,s=Be[n].col,r=n==="bolt"?13:7.2,o=tt.uWet.value;this.gauge=0,this.inv=1,this.au.sfx(n==="wind"?"gale":n==="fire"?"ignite":n==="ice"?"freeze":"thunder",.8),this.rig.shake=1,this.slow=.25;for(const[c,h]of[[.5,17],[-2,17]])this.wave(e.x,e.y,e.z,c,n==="bolt"?24:h,r+1.3,0,null,s);this.fx.emit(e.x,e.y+.8,e.z,40,{v:8,up:4,size:.09,a:1,life:.9,col:s,kind:2});let l=0;for(const c of[...this.foes].sort((h,f)=>h.pos.distanceTo(e)-f.pos.distanceTo(e))){const h=c.pos.x-e.x,f=c.pos.z-e.z;if(!(!c.alive||Math.hypot(h,f)-c.s.r>=r||Math.abs(c.pos.y-e.y)>=7)){if(n==="bolt"){if(l>=6)break;c.center(It),this.el.skyBolt(It.x,It.y,It.z,.13),c.shock=.8}l++,c.poise+=40,this.damage(c,this.atk*(n==="wind"?3.4:n==="bolt"?2.5+o*.8:2.4),!0,h,f,n),this.afflict(c,n,100)}}if(n==="fire")for(let c=0;c<5;c++)this.el.ignite(e.x+Math.sin(t.yaw+(c-2)*.75)*4.2,e.z+Math.cos(t.yaw+(c-2)*.75)*4.2,1);if(n==="ice")for(let c=0;c<6;c++)this.el.freeze(e.x+Math.sin(t.yaw)*(1.9+c*2.4),e.z+Math.cos(t.yaw)*(1.9+c*2.4));n==="bolt"&&!l&&this.el.skyBolt(e.x+Math.sin(t.yaw)*5,this.w.d.height(e.x+Math.sin(t.yaw)*5,e.z+Math.cos(t.yaw)*5),e.z+Math.cos(t.yaw)*5,.13);for(const c of this.shots)c.own||(c.life=0)}shoot(t,e,i,n,s,r=1){const o=this.shots.find(c=>c.life<=0);if(!o)return;o.m.position.copy(t),o.m.scale.setScalar(r);const l=this.p.pos;o.v.set(l.x+this.p.vel.x*.25-t.x,l.y+1-t.y,l.z+this.p.vel.z*.25-t.z).normalize().applyAxisAngle(Gm,s).multiplyScalar(e),o.dmg=i,o.life=3.2,o.own=!1,o.from=n,o.m.material.uniforms.uC.value.setRGB(2.4,.55,.18)}reflect(t){t.own=!0,t.life=2.5;const e=t.from;e&&e.alive?t.v.copy(e.center(Vi)).sub(t.m.position).normalize().multiplyScalar(26):t.v.multiplyScalar(-1.5),t.dmg=this.atk*2.2,t.m.material.uniforms.uC.value.setRGB(.4,2.4,1.9),this.au.sfx("parry"),this.charge(8)}moveShots(t){const e=this.p.pos;for(const i of this.shots){if(i.m.visible=i.life>0,i.life<=0)continue;i.life-=t;const n=i.m.position,s=.24*i.m.scale.x;if(!i.own){It.set(e.x-n.x,e.y+1-n.y,e.z-n.z);const r=It.length(),o=i.v.length();r>4&&i.v.addScaledVector(It,o*.9*t/r).setLength(o)}if(n.addScaledVector(i.v,t),Math.random()<.6&&this.fx.emit(n.x,n.y,n.z,1,{v:.3,up:.2,size:.12*i.m.scale.x,a:.8,life:.4,col:i.own?[.4,2,1.6]:[2,.6,.2],kind:2}),this.w.solid(n.x,n.y,n.z)<s*.5){i.life=0,this.dust(n.x,n.y-.3,n.z,6,1.5);continue}if(i.own){for(const r of this.foes)if(r.alive&&r.center(It).distanceTo(n)<r.s.r+.5+s){this.damage(r,i.dmg,!0,i.v.x,i.v.z),r.alive&&r.kind!=="king"&&this.stun(r),i.life=0;break}}else{const r=xt(n.y,e.y+.2,e.y+1.6);if(Math.hypot(e.x-n.x,r-n.y,e.z-n.z)<.42+s){const o=this.strike(null,i.dmg,Vi.copy(n).addScaledVector(i.v,-.1));o==="parry"?this.reflect(i):o!=="evade"&&(i.life=0)}}}}wave(t,e,i,n,s,r,o,l,c){const h=this.waves.find(u=>u.max<=0);if(!h)return;h.r=n,h.v=s,h.max=r,h.dmg=o,h.hit=!1,h.from=l;const f=h.m.material.uniforms;f.uC.value.set(t,e,i,.01),f.uK.value.set(...c,.3),h.m.userData.c=c}moveWaves(t){const e=this.p.pos;for(const i of this.waves){if(i.max<=0){i.m.visible=!1;continue}if(i.r+=i.v*t,i.r>=i.max){i.max=0,i.m.visible=!1;continue}i.m.visible=i.r>.05;const n=i.m.material.uniforms,s=n.uC.value,r=Math.min(1,(1-i.r/i.max)*2.2),o=i.m.userData.c;if(s.w=Math.max(.01,i.r),n.uK.value.set(o[0]*r,o[1]*r,o[2]*r,Math.min(.6,1.5/Math.max(i.r,.5))),i.dmg&&!i.hit&&i.r>0){const l=Math.hypot(e.x-s.x,e.z-s.z);Math.abs(l-i.r)<.75&&e.y-Math.max(this.w.d.height(e.x,e.z),s.y-1)<.45&&this.p.state!=="climb"?(i.hit=!0,this.strike(null,i.dmg,Vi.set(s.x,s.y,s.z),!0)):i.r>l+1.5&&(i.hit=!0)}}}marking(){let t=0;for(const e of this.foes){if(t>=this.marks.length)break;if(e.state!=="wind"||e.move!=="slam"&&!(e.move==="sweep"&&e.kind==="king"))continue;const i=e.kind==="king",n=e.move==="slam"?i?4.3:1.7:2.2,s=e.move==="slam"?i?3.5:1.75:5,r=this.marks[t].material.uniforms;r.uC.value.set(e.pos.x+Math.sin(e.yaw)*n,e.pos.y,e.pos.z+Math.cos(e.yaw)*n,s),r.uK.value.w=xt(e.t*e.speedK/_r[e.move][0]),this.marks[t++].visible=!0}for(;t<this.marks.length;t++)this.marks[t].visible=!1}dust(t,e,i,n,s){this.fx.emit(t,e+.15,i,n,{v:s,up:1.1,size:.55,a:.4,life:1,col:[.46,.41,.32]})}push(t){const e=this.p,i=e.pos;for(const n of this.foes){if(!n.alive)continue;const s=i.x-n.pos.x,r=i.z-n.pos.z,o=Math.hypot(s,r)||.01,l=n.s.r+.3-o;if(l>0&&i.y<n.pos.y+n.s.h&&i.y>n.pos.y-1.5&&e.state!=="roll"){const c=Math.min(l,6*t),h=n.kind==="king"?1:n.kind==="bannin"?.7:.35,f=i.x+s/o*c*h,u=i.z+r/o*c*h;this.w.solid(f,i.y+.9,u)>.28&&(i.x=f,i.z=u),h<1&&n.go(-s/o*(c/t)*(1-h),-r/o*(c/t)*(1-h),t)}for(const c of this.foes){if(c===n||!c.alive)continue;const h=n.pos.x-c.pos.x,f=n.pos.z-c.pos.z,u=Math.hypot(h,f)||.01,d=n.s.r+c.s.r+.25-u;d>0&&n.kind!=="king"&&n.go(h/u*d*5,f/u*d*5,t)}}}ribbon(t){{const o=this.el.cur==="wind"?null:Be[this.el.cur].col,l=this.trail.material.uniforms.uE.value;o?l.set(o[0],o[1],o[2],1):l.w=0}const e=this.p,i=e.state,n=i==="attack"&&!(e.swing===2&&e.sT>.5)||i==="plunge",s=e.hero.blade;if(n){this.on||(this.last[0].copy(s[0]),this.last[1].copy(s[1]));const o=It.set(e.pos.x,e.pos.y+1.3,e.pos.z),l=5;for(let c=1;c<=l;c++){const h=c/l;this.tn=Math.min(47,this.tn+1),this.tp.copyWithin(6,0,282),this.ta.copyWithin(2,0,94);for(let f=0;f<2;f++){const u=this.last[f],d=s[f],m=u.distanceTo(o),v=d.distanceTo(o);Vi.set(u.x+(d.x-u.x)*h-o.x,u.y+(d.y-u.y)*h-o.y,u.z+(d.z-u.z)*h-o.z).setLength(m+(v-m)*h).add(o),this.tp.set([Vi.x,Vi.y,Vi.z],f*3),this.ta[f]=1}}this.last[0].copy(s[0]),this.last[1].copy(s[1])}n&&!this.on&&this.ta.fill(0,12),this.on=n;let r=!1;for(let o=0;o<96;o++)this.ta[o]=Math.max(0,this.ta[o]-t*7.5),this.ta[o]>0&&(r=!0);this.trail.visible=r,r&&(this.trail.geometry.getAttribute("position").needsUpdate=!0,this.trail.geometry.getAttribute("aA").needsUpdate=!0)}hudFoes(){const t=[];for(const i of this.foes)i.alive&&i.kind!=="king"&&(i.engaged||i===this.lock)&&t.length<6&&t.push({p:new P(i.pos.x,i.pos.y+i.s.h+.35,i.pos.z),r:i.hp/i.maxHp,lock:i===this.lock});const e=this.king;this.ui.foes(t,e&&e.engaged?{n:e.s.name,r:e.hp/e.maxHp,s:Math.min(1,e.poise/e.s.poise),lock:e===this.lock?e.center(new P):null}:null)}music(t){if(!this.fighting){this.beat=0;return}const e=this.fighting>1?.21:.25,i=Math.floor(this.beat/e);this.beat+=t,Math.floor(this.beat/e)!==i&&this.au.drum(i+1,this.fighting)}get near(){return this.foes.some(t=>t.alive&&t.state!=="sleep"&&t.pos.distanceTo(this.p.pos)<24)}}const Gm=new P(0,1,0);class qm{constructor(t,e){this.w=t;const i=t.d,n=(s,r,o,l,c)=>{const h=i.height(o,l),f=new wi(t.col.all);f.cyl(o,h+.2,l,1.5,1.35,.5,{col:14209732,sides:24}),f.cyl(o,h+1.1,l,.42,.3,1.5,{col:14209732,flute:.07,sides:24}),f.cyl(o,h+1.95,l,.3,.72,.32,{col:14209732,sides:24});for(let p=0;p<4;p++){const x=p*1.571+.78;f.box(o+Math.cos(x)*.62,h+2.4,l+Math.sin(x)*.62,.12,.7,.12,-x,{layer:8,col:13215056,solid:!1,wear:.02})}const u=f.mesh();this.group.add(u),e.push(u);const d=new wi([]);d.cyl(0,.22,0,.26,0,.44,{layer:8,col:7663816,emit:1,sides:6}),d.cyl(0,-.16,0,0,.26,.32,{layer:8,col:7663816,emit:1,sides:6});const m=d.mesh();m.position.set(o,h+2.65,l),this.group.add(m);const v=new P(o,h+1.2,l),g={id:s,name:r,pos:v,open:!1,lit:!1,beam:this.beam(o,h,l,1.5),gem:m,text:c};this.lamps.push(g),t.items.push({id:"lamp_"+s,kind:"lamp",pos:v,label:"風の灯を調べる"})};n("ruins","遺跡の灯",930,52,"「一の灯は、空を翔ぶ者のために。」"),n("shrine","森の灯",-868,42,"「二の灯は、森に眠る者のために。」"),n("stones","巨石の灯",66,1187,"「三の灯は、大地を歩む者のために。」");{const[s,,r]=i.w.sites.camp,o=s+3.4,l=r+4.4,c=i.height(o,l),h=new wi(t.col.all);h.cyl(o,c+.3,l,.34,.3,.62,{layer:6,col:11045480}),h.box(o,c+.74,l,.72,.26,.34,.5,{col:9080210,layer:8,wear:.03}),h.box(o+.9,c+.35,l+.2,.5,.7,.5,.9,{layer:6,col:11045480});const f=h.mesh();this.group.add(f),e.push(f),t.items.push({id:"forge",kind:"forge",pos:new P(o,c+.8,l),label:"剣を鍛える"})}this.kingBeam=this.beam(Ii.x,i.height(Ii.x,Ii.z),Ii.z,3),this.kingBeam.material.uniforms.uC.value.set(2.2,.3,.12),this.kingBeam.visible=!1,t.col.seal()}w;lamps=[];group=new Le;kingBeam;beam(t,e,i,n){const s=new Ji(n,n,420,16,1,!0);s.translate(0,210,0);const r=new se(s,new Qt({uniforms:xe({uC:{value:new P(1.5,.75,.2)}}),transparent:!0,depthWrite:!1,side:de,blending:Li,vertexShader:"out vec3 vW,vN;out float vH;void main(){vec3 q=position;q.xz*=1.+.0035*distance(cameraPosition.xz,modelMatrix[3].xz);vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;vN=normal;vH=position.y/420.;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pe+"uniform vec3 uC;in vec3 vW,vN;in float vH;void main(){vec3 v=vW-uCam;float d=length(v.xz);float f=pow(abs(dot(normalize(v.xz),vN.xz)),2.);float n=.65+.35*vn(vec2(atan(vN.z,vN.x)*3.,vH*26.-uTime*.7));gl_FragColor=vec4(uC*f*n*pow(1.-vH,1.6)*smoothstep(4.,45.,d)*(.24+.30*smoothstep(60.,900.,d))*(1.-uUnder),1.);}"}));return r.position.set(t,e,i),r.frustumCulled=!1,r.renderOrder=14,this.group.add(r),r}get lit(){return this.lamps.filter(t=>t.lit).length}lamp(t){return this.lamps.find(e=>e.id===t)}light(t){t.open=t.lit=!0;const e=this.w.items.find(i=>i.id==="lamp_"+t.id);e.label="石碑を読む",t.beam.material.uniforms.uC.value.set(.35,1.7,1.3),this.w.lights.some(i=>i.p.equals(t.gem.position))||this.w.lights.push({p:t.gem.position.clone(),r:14,c:new Nt(.8,3,2.3),f:0})}update(t,e){for(const i of this.lamps)i.gem.rotation.y=t*(i.lit?1.6:.2),i.gem.scale.setScalar(i.lit?1.25+.1*Math.sin(t*2.4):.8);this.kingBeam.visible=e}next(t){const e=this.lamps.filter(i=>!i.lit).sort((i,n)=>i.pos.distanceTo(t)-n.pos.distanceTo(t))[0];return e&&[e.pos.x,e.pos.z]}}const Aa=P;class Xm{constructor(t){this.d=t;const e=t.w.sites,[i,n]=t.w.spawn,s=e.summit,r=e.ruins;this.shots=[{dur:7.5,hour:6.75,fov:52,cam:[[330,7,60],[250,5,-30],[165,6,-130],[70,14,-230]],look:[[60,60,-420],[20,70,-560],[-10,95,-760],[10,150,-1e3]],text:"風が、島を渡っていく。"},{dur:6.5,hour:9.6,fov:46,cam:[[r[0]+74,13,r[2]+58],[r[0]+34,15,r[2]+82],[r[0]-18,18,r[2]+80],[r[0]-58,24,r[2]+62]],look:[[r[0],12,r[2]],[r[0],12,r[2]],[r[0],13,r[2]],[r[0],14,r[2]]],text:"かつて三つの灯が、この大地の風をつないでいた。"},{dur:7,hour:17.25,fov:42,abs:!0,cam:[[s[0]-1080,300,s[2]+1180],[s[0]-900,330,s[2]+1130],[s[0]-700,370,s[2]+1080],[s[0]-500,420,s[2]+1040]],look:[[s[0]-60,470,s[2]],[s[0]-40,490,s[2]],[s[0]-20,510,s[2]],[s[0],540,s[2]]],text:"灯は消え、石の王が目を覚ました。"},{dur:8.5,hour:8.2,fov:54,cam:[[i+60,92,n+190],[i+40,58,n+120],[i+14,22,n+52],[i+2,4,n+12]],look:[[i-40,30,n-500],[i-20,20,n-260],[i-4,6,n-60],[i,1.6,n]],text:"旅人よ。もう一度、この島に風を。"}]}d;on=!1;onCut=()=>{};onText=()=>{};onEnd=()=>{};kind="film";t=0;i=0;out=0;shots;c=new Aa;l=new Aa;q=new Ze;m=new Bt;o=new Aa;a0=0;y=-1e9;film(){this.kind="film",this.on=!0,this.t=0,this.i=0,this.out=0,this.y=-1e9,this.onCut(this.shots[0].hour),this.onText(this.shots[0].text)}orbit(t,e){this.kind="orbit",this.on=!0,this.t=0,this.out=0,this.o.copy(t),this.a0=e}skip(){!this.on||this.out||this.t<.12&&!this.i||(this.kind==="film"?this.end(!0):this.out=.001)}end(t){this.on=!1,this.onText(null),t&&this.onCut(8.2),this.onEnd()}at(t,e,i,n){const s=t.length-1,r=xt(e)*s,o=Math.min(Math.floor(r),s-1),l=r-o,c=v=>t[Math.max(0,Math.min(s,v))],h=c(o-1),f=c(o),u=c(o+1),d=c(o+2),m=v=>.5*(2*f[v]+(u[v]-h[v])*l+(2*h[v]-5*f[v]+4*u[v]-d[v])*l*l+(3*f[v]-h[v]-3*u[v]+d[v])*l*l*l);if(i.set(m(0),m(1),m(2)),!n){let v=0;for(const[g,p]of[[0,0],[26,0],[-26,0],[0,26],[0,-26]])v+=Math.max(this.d.height(i.x+g,i.z+p),this.d.water(i.x+g,i.z+p),0);i.y+=v/5}return i}update(t,e){if(!this.on)return;this.t+=e;let i=1,n=50;if(this.kind==="orbit"){this.out&&(this.out+=e);const o=this.t/4.2,l=this.a0+(o-.3)*1.1,c=6.5+3.5*o;if(i=Xt(0,.9,this.t)*Xt(4.2,4.2-1.1,this.t)*(this.out?1-xt(this.out/.35):1),this.t>=4.2||this.out>.35){this.end(!1);return}this.c.set(this.o.x+Math.sin(l)*c,this.o.y+1.2+2.4*o,this.o.z+Math.cos(l)*c),this.l.set(this.o.x,this.o.y+1.4+1.6*o,this.o.z)}else{let r=this.shots[this.i];const o=this.i===this.shots.length-1;if(this.t>=r.dur){if(o){this.end(!1);return}this.t=0,this.i++,r=this.shots[this.i],this.y=-1e9,this.onCut(r.hour),this.onText(r.text)}const l=this.t/r.dur,c=this.i===this.shots.length-1?l*(2-l)*.5+.5*(l*l*(3-2*l)):l;this.at(r.cam,c,this.c,r.abs),this.at(r.look,c,this.l,r.abs),n=r.fov,this.i===this.shots.length-1&&(i=1-Xt(.66,1,l))}const s=Math.max(this.d.height(this.c.x,this.c.z),this.d.water(this.c.x,this.c.z))+1.4;this.y=this.y<-1e8?Math.max(this.c.y,s):Math.max(s,this.y+(this.c.y-this.y)*(1-Math.exp(-4*e))),this.c.y=this.y,this.m.lookAt(this.c,this.l,t.up),this.q.setFromRotationMatrix(this.m),t.aspect<1&&(n*=1.35),t.position.lerp(this.c,i),t.quaternion.slerp(this.q,i),t.fov+=(n-t.fov)*i,t.updateProjectionMatrix(),t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert()}}class Ym{constructor(t,e){this.w=t;const i=t.d,n=(r,o,l,c,h,f,u,d,m,v,g)=>{const p=[];let x=l,M=c,y=h;for(let w=0;w<f;w++){const D=w?u:u*.8;x+=Math.sin(y)*D,M+=Math.cos(y)*D,y+=v*(w<f/2?1:-1),p.push(new P(x,Math.max(i.height(x,M)+9,Math.max(i.water(x,M),0)+9,d-m*w),M))}i.height(l,c);const T=new wi(t.col.all),b=l-Math.sin(h)*1.5+Math.cos(h)*2.4,E=c-Math.cos(h)*1.5-Math.sin(h)*2.4,R=i.height(b,E);T.box(b,R+.9,E,.7,1.8,.4,h,{col:11843248,wear:.06}),T.cyl(b,R+2.05,E,.05,.3,.3,{layer:8,col:7663816,emit:1,sides:6,solid:!1});const S=T.mesh();this.group.add(S),e.push(S),t.items.push({id:"trial_"+r,kind:"trial",pos:new P(b,R+1,E),label:`風の試練「${o}」に挑む`}),this.courses.push({id:r,name:o,x:l,z:c,rings:p,time:g,best:0})};n("ruins","遺跡の風",768,46,-Math.PI/2,7,38,101,4.6,.05,[23,28,38]),n("falls","滝越え",318,i.height(318,-552)>90?-552:-560,-.42,8,40,95,4.6,.09,[27,33,44]),n("summit","白冠峰の大滑空",46,-1306,.12,14,74,864,38,.045,[72,84,105]),t.col.seal();const s=new Oo(4.6,.22,10,48);for(let r=0;r<3;r++){const o=new se(s,new Qt({uniforms:xe({uK:{value:1}}),transparent:!0,depthWrite:!1,blending:Li,vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pe+"uniform float uK;in vec3 vP,vN,vW;void main(){float a=atan(vP.y,vP.x);float s=.55+.45*sin(a*6.-uTime*7.);float f=.6+.4*pow(1.-abs(dot(normalize(vN),normalize(uCam-vW))),2.);gl_FragColor=vec4(vec3(.35,2.3,1.7)*uK*s*f*1.4,1.);}"}));o.visible=!1,o.frustumCulled=!1,o.renderOrder=15,this.group.add(o),this.m.push(o)}}w;courses=[];group=new Le;cur=null;i=0;t=0;m=[];last=new P;idle=0;on=()=>{};course(t){return this.courses.find(e=>e.id===t)}start(t){this.cur=t,this.i=0,this.t=0,this.idle=0,this.on("start",t)}stop(){this.cur=null,this.m.forEach(t=>t.visible=!1)}medal(t,e=t.best){return e?e<=t.time[0]?3:e<=t.time[1]?2:e<=t.time[2]?1:0:0}get goal(){const t=this.cur?.rings[this.i];return t&&[t.x,t.z]}update(t,e){const i=this.cur;if(!i){this.last.copy(e.pos);return}this.t+=t;const n=e.pos,s=n.y+1,r=this.last.x,o=this.last.y+1,l=this.last.z,c=n.x-r,h=s-o,f=n.z-l,u=m=>{if(!m)return!1;const v=Math.max(0,Math.min(1,((m.x-r)*c+(m.y-o)*h+(m.z-l)*f)/(c*c+h*h+f*f||1)));return Math.hypot(r+c*v-m.x,o+h*v-m.y,l+f*v-m.z)<5.4},d=!u(i.rings[this.i])&&u(i.rings[this.i+1]);if(d&&(this.t+=4,this.i++,this.on("miss",i)),d||u(i.rings[this.i])){if(this.i++,e.boost=7,e.st=Math.min(e.maxSt,e.st+22),e.tired=!1,this.i>=i.rings.length){this.on("goal",i),this.stop(),this.last.copy(n);return}this.on("ring",i)}if(this.last.copy(n),this.idle=e.state==="ground"&&this.i>0?this.idle+t:0,this.t>i.time[2]+15||this.idle>9||e.state==="down"){this.on("fail",i),this.stop();return}this.m.forEach((m,v)=>{const g=i.rings[this.i+v];if(m.visible=!!g,!g)return;m.position.copy(g);const p=this.i+v?i.rings[this.i+v-1]:new P(i.x,g.y,i.z);m.lookAt(p.x,p.y,p.z),m.scale.setScalar(v?.9:1+.05*Math.sin(this.t*6)),m.material.uniforms.uK.value=[1.5,.5,.22][v]})}}const sc=globalThis,bo=!!sc.AETHER_DATA||!!sc.Capacitor?.isNativePlatform?.(),Xc=()=>!bo&&self===top&&isSecureContext&&location.protocol.startsWith("http")&&"serviceWorker"in navigator,is={ready:bo,failed:!1,onUpdate:()=>location.reload(),text(){return bo?"この版は、いつでも通信なしで遊べます":this.ready?"保存済みです。次からは通信なしで起動できます":Xc()?this.failed?"保存できませんでした。空き容量を確かめて開き直してください":"保存しています。しばらくお待ちください":"このページの開き方では、通信なしでは起動できません"}};async function $m(){if(Xc()){navigator.serviceWorker.addEventListener("message",a=>{a.data==="updated"&&(a.ports[0]?.postMessage("ok"),is.onUpdate())}),navigator.serviceWorker.startMessages(),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.serviceWorker.getRegistration().then(a=>a?.update()).catch(()=>{})});try{await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}),navigator.serviceWorker.getRegistration().then(a=>a?.update()).catch(()=>{}),await navigator.serviceWorker.ready,is.ready=!0,navigator.storage?.persist?.().catch(()=>!1)}catch{is.failed=!0}}}const jm={jump:'<path d="M12 3v13M6 9l6-6 6 6M5 21h14"/>',dash:'<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',dodge:'<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>',glide:'<path d="M2 12C6 4 18 4 22 12c-3-2-5-2-6.500 0-2-2-5-2-7 0C7 10 5 10 2 12zM12 11v9"/>',dive:'<path d="M12 3v12M7 10l5 5 5-5M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',use:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',fruit:'<circle cx="12" cy="14" r="7"/><path d="M12 7c0-3 2-5 5-5M12 7c-1-2-3-3-5-3"/>',attack:'<path d="M20 3l-1.500 5L9 17.500 6.500 15 16 5.500zM5 13l6 6M7.500 16.500L3.500 20.500"/>',guard:'<path d="M12 3l7 2.500v6c0 4.500-3 7.500-7 9.500-4-2-7-5-7-9.500v-6z"/>',skill:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2"/>',lock:'<circle cx="12" cy="12" r="4"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',elem:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2"/>',fire:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2.200 1.700 2.200C12 9 10.500 6.500 12 3z"/>',ice:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',bolt:'<path d="M13 3L6 13.500h5L10 21l8-11h-5.500z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'},Ca=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${jm[a]}</svg>`,rc=[["attack","攻撃",62,68,80],["jump","ジャンプ",147,50,64],["dash","ダッシュ",216,44,54],["dodge","回避",128,124,60],["guard","防御",54,154,58],["glide","滑空",200,110,56],["skill","風刃",121,196,56],["use","調べる",270,98,54],["fruit","木の実",278,36,46],["lock","注視",48,222,46],["elem","風",187,178,52]],Km={dash:[196,184],glide:[54,230],skill:[124,198],use:[126,268],fruit:[194,250],lock:[52,296],elem:[126,332]},zt=a=>document.querySelector(a);class Zm{constructor(t,e,i){this.w=t,this.fog=e,this.h=i,zt("#ui").innerHTML=`<div id="game" hidden><div id="hp" class="hud"><div class="bar"><i class="lag"></i><i class="now"></i></div><div class="xpb"><i class="xp"></i></div><span></span></div><div id="quest" class="hud"></div><canvas id="comp" class="hud"></canvas><button id="menuBtn" class="hud" aria-label="メニュー">${Ca("menu")}</button><div id="mini" class="hud" role="button" aria-label="全体地図を開く"><canvas width="208" height="208"></canvas></div><div id="clock" class="hud"><div></div><div id="wx"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="風の向き"><path d="M12 20V4M6 10l6-6 6 6"/></svg></div></div><div id="chill"></div><svg id="stam" viewBox="0 0 58 58" class="off"><circle cx="29" cy="29" r="22" stroke="rgba(0,0,0,.45)"/><circle id="sr" cx="29" cy="29" r="22" stroke="#9be36a" transform="rotate(-90 29 29)" stroke-dasharray="138.2" stroke-linecap="round"/></svg><div id="stick" class="hud keep"><i></i></div><div id="acts" class="keep">${rc.map(([n,s,,,r])=>`<button class="act" data-k="${n}" style="--s:${r}px" aria-label="${s}">${Ca(n)}<span>${s}</span>${n==="fruit"?"<em>0</em>":""}</button>`).join("")}</div><div id="boss" hidden><b></b><div class="bar"><i></i></div><div class="poise"><i></i></div></div><div id="foes"></div><div id="aim" hidden></div><div id="float"></div><div id="prompt" hidden></div><div id="toast" aria-live="polite"></div><div id="place" class="serif"><h2></h2><p></p></div><div id="read" class="serif" hidden></div><div id="editBar" hidden>ボタンを好きな位置へ動かせます <button class="btn" id="edReset" style="min-width:0">初期配置</button><button class="btn main" id="edOk" style="min-width:0">決定</button></div></div>
    <div id="film" aria-live="polite"><p class="serif"></p><small>画面に触れると、すぐに始まる</small></div>
    <div id="title" class="full" hidden><h1 class="serif">PROJECT AETHER<small>風と大地のアステリア</small></h1><div class="btns"><button class="btn main" id="tCont">続きから</button><button class="btn" id="tNew">はじめから</button></div><i id="ver"></i></div>
    <div id="menu" class="full" hidden><div class="tabs"><button class="tab" data-t="map">地図</button><button class="tab" data-t="status">状態</button><button class="tab" data-t="save">記録</button><button class="tab" data-t="set">設定</button><button class="x" id="mClose">閉じる</button></div><div id="mapPage" class="page"><canvas></canvas><p></p></div><div id="page" class="page"></div></div>`;for(const n of document.querySelectorAll(".act"))this.btn[n.dataset.k]=n;this.makeBase(),this.bindTouch(),this.bindKeys(),this.layout(),addEventListener("resize",()=>{this.layout(),this.paused&&this.drawMap()}),zt("#menuBtn").onclick=()=>this.open("map"),zt("#mini").onclick=()=>this.open("map"),zt("#mClose").onclick=()=>this.close(),document.querySelectorAll(".tab").forEach(n=>n.onclick=()=>{this.h.sound("ui"),this.open(n.dataset.t)}),zt("#edOk").onclick=()=>this.edit(!1),zt("#edReset").onclick=()=>{this.h.settings.layout={},this.layout(),bs(this.h.settings)},addEventListener("contextmenu",n=>{n.target instanceof HTMLTextAreaElement||n.preventDefault()});for(const n of["gesturestart","gesturechange"])document.addEventListener(n,s=>s.preventDefault());document.addEventListener("touchmove",n=>{n.target.closest(".page")||n.preventDefault()},{passive:!1})}w;fog;h;input={x:0,y:0,dash:!1,jump:!1,jumpHeld:!1,dodge:!1,glide:!1,interact:!1,attack:!1,guard:!1,yaw:0,pitch:0};skillTap=!1;lockTap=!1;elemTap=!1;cam;look={x:0,y:0,zoom:1};fruitTap=!1;paused=!1;editing=!1;pin;keys=new Set;stickId=-1;sx=0;sy=0;cams=new Map;btn={};latch=!1;base;lag=1;tab="map";mz=1;mx=0;my=0;dashBtn=!1;bindTouch(){const t=zt("#gl"),e=zt("#stick"),i=e.firstElementChild,n=()=>{const r=this.h.settings.mirror,o=zt("#ui").getBoundingClientRect(),l=this.h.settings.layout.stick,c=l?l[0]*o.width:118,h=l?(1-l[1])*o.height:o.height-112;e.style.left=(r?o.width-c:c)+"px",e.style.top=h+"px",i.style.transform="",e.classList.remove("on","dash")};this.home=n,t.addEventListener("pointerdown",r=>{if(this.paused||this.editing)return;r.preventDefault(),window.focus(),this.reading&&performance.now()-this.readT>300&&this.closeRead(),r.isPrimary&&(this.stickId>=0||this.cams.size)&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,this.cams.clear(),n());try{t.setPointerCapture(r.pointerId)}catch{}const o=innerWidth,l=this.h.settings.mirror?r.clientX>o*.55:r.clientX<o*.45;r.button===0&&l&&this.stickId<0&&r.clientY>innerHeight*.3?(this.stickId=r.pointerId,this.sx=r.clientX,this.sy=r.clientY,e.style.left=this.sx+"px",e.style.top=this.sy+"px",e.classList.add("on")):this.cams.set(r.pointerId,[r.clientX,r.clientY])}),t.addEventListener("pointermove",r=>{if(r.pointerId===this.stickId){let h=r.clientX-this.sx,f=r.clientY-this.sy;const u=Math.hypot(h,f),d=52;if(u>d*1.9){const v=1-d*1.9/u;this.sx+=h*v,this.sy+=f*v,e.style.left=this.sx+"px",e.style.top=this.sy+"px"}const m=Math.min(1,u/d);h=u?h/u*m:0,f=u?f/u*m:0,this.input.x=h,this.input.y=f,this.latch=this.h.settings.autoDash&&u>d*1.6,e.classList.toggle("dash",this.latch),i.style.transform=`translate(${h*d}px,${f*d}px)`;return}const o=this.cams.get(r.pointerId);if(!o)return;const l=r.clientX-o[0],c=r.clientY-o[1];if(this.cams.size===2){const h=[...this.cams].find(([d])=>d!==r.pointerId)[1],f=Math.hypot(o[0]-h[0],o[1]-h[1]),u=Math.hypot(r.clientX-h[0],r.clientY-h[1]);f>10&&(this.look.zoom*=xt(f/u,.8,1.25))}else this.look.x+=l,this.look.y+=c;o[0]=r.clientX,o[1]=r.clientY});const s=r=>{r.pointerId===this.stickId&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,n()),this.cams.delete(r.pointerId)};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("wheel",r=>{this.look.zoom*=1+xt(r.deltaY,-100,100)*.001},{passive:!0});for(const r in this.btn){const o=this.btn[r];let l=-1,c=0,h=0;o.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();try{o.setPointerCapture(u.pointerId)}catch{}l=u.pointerId;const d=o.getBoundingClientRect();c=u.clientX-(d.left+d.width/2),h=u.clientY-(d.top+d.height/2),!this.editing&&(o.classList.add("down"),this.press(r,!0))}),o.addEventListener("pointermove",u=>{if(!this.editing||u.pointerId!==l)return;const d=xt((u.clientX-c)/innerWidth,.04,.96),m=xt((u.clientY-h)/innerHeight,.06,.95);this.h.settings.layout[r]=[1-d,1-m],this.layout()});const f=u=>{if(u.pointerId===l){if(l=-1,o.classList.remove("down"),this.editing){bs(this.h.settings);return}this.press(r,!1)}};o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),o.addEventListener("lostpointercapture",f)}addEventListener("blur",()=>{this.keys.clear(),this.stickId<0&&(this.input.x=this.input.y=0)})}home=()=>{};press(t,e){const i=this.input;t==="jump"?(e&&(i.jump=!0),i.jumpHeld=e):t==="dash"?this.dashBtn=e:t==="guard"?i.guard=e:e&&(t==="dodge"?i.dodge=!0:t==="attack"?i.attack=!0:t==="skill"?this.skillTap=!0:t==="lock"?this.lockTap=!0:t==="elem"?this.elemTap=!0:t==="glide"?i.glide=!0:t==="use"?i.interact=!0:t==="fruit"&&(this.fruitTap=!0))}release(){this.keys.clear(),this.stickId=-1,this.cams.clear(),this.latch=!1,this.dashBtn=!1,this.input.x=this.input.y=0,this.input.jumpHeld=this.input.guard=!1,this.home();for(const t in this.btn)this.btn[t].classList.remove("down")}bindKeys(){const t={Space:"jump",ControlLeft:"dodge",KeyQ:"dodge",KeyF:"glide",KeyJ:"attack",KeyK:"guard",KeyR:"skill",KeyL:"lock",KeyT:"elem",KeyE:"use",Digit1:"fruit"};addEventListener("keydown",e=>{if(!e.repeat){if(e.code==="Escape"||e.code==="KeyM"){this.paused?this.close():zt("#game").hidden||this.open("map");return}this.paused||(this.keys.add(e.code),t[e.code]&&(e.preventDefault(),this.press(t[e.code],!0)))}}),addEventListener("keyup",e=>{this.keys.delete(e.code),t[e.code]&&this.press(t[e.code],!1)})}poll(){const t=this.keys,e=this.input,i=(n,s)=>t.has(n)||t.has(s)?1:0;if(this.stickId<0){const n=i("KeyD","ArrowRight")-i("KeyA","ArrowLeft"),s=i("KeyS","ArrowDown")-i("KeyW","ArrowUp"),r=Math.hypot(n,s)||1;e.x=n/r,e.y=s/r}return e.dash=this.dashBtn||this.latch||i("ShiftLeft","ShiftRight")===1,e}endFrame(){const t=this.input;t.jump=t.dodge=t.glide=t.interact=t.attack=!1,this.fruitTap=this.skillTap=this.lockTap=this.elemTap=!1,this.look.x=this.look.y=0,this.look.zoom=1}layout(){const t=this.h.settings,e=innerWidth,i=innerHeight;document.documentElement.style.setProperty("--b",String(t.btn*(i<e&&i<385?xt(i/385,.74,1):1)));const n=i>e,s=i<e&&i<385?xt(i/385,.74,1):1;for(const[r,,o,l]of rc){const[c,h]=n&&Km[r]||[o,l],f=this.btn[r],u=t.layout[r],d=u?u[0]*100+"%":`calc(${c*t.btn*s}px + ${t.mirror?"var(--sl)":"var(--sr)"})`;f.style.left=f.style.right="",t.mirror?(f.style.left=d,f.style.transform="translate(-50%,50%)"):(f.style.right=d,f.style.transform=""),f.style.bottom=u?u[1]*100+"%":`calc(${h*t.btn*s}px + var(--sb))`}this.home()}edit(t){this.editing=t,zt("#game").classList.toggle("edit",t),zt("#editBar").hidden=!t,t?zt("#menu").hidden=!0:(bs(this.h.settings),this.open("set"))}show(t){zt("#game").hidden=!t,zt("#title").hidden=t,t&&this.layout()}toast(t){const e=document.createElement("div");for(e.textContent=t,zt("#toast").append(e);zt("#toast").children.length>3;)zt("#toast").firstChild.remove();setTimeout(()=>e.remove(),3200)}arrive(t,e){const i=zt("#place");i.querySelector("h2").textContent=t,i.querySelector("p").textContent=e,i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}diagnose(t){let e=zt("#diag");if(e||(e=document.createElement("div"),e.id="diag",zt("#game").append(e),e.onclick=()=>{this.diagOff=!0,e.remove()}),this.diagOff){e.remove();return}e.textContent=["うまく動いていないようです。メニューの「記録」→「復帰する」を試し、直らなければこの表示を撮って送ってください（タップで消す）",...t].join(`
`)}diagOff=!1;read(t,e){const i=zt("#read");i.innerHTML="<small></small><span></span><u>タップで閉じる</u>",i.querySelector("small").textContent=t,i.querySelector("span").textContent=e,i.querySelector("u").textContent="画面をタップすると閉じる",this.readT=performance.now(),i.hidden=!1}readT=0;get reading(){return!zt("#read").hidden}closeRead(){zt("#read").hidden=!0}quest(t,e){const i=zt("#quest");i.hidden=!t;const n=t+"|"+e;i.dataset.s!==n&&(i.dataset.s=n,i.innerHTML="<b></b><span></span>",i.firstElementChild.textContent=t,i.lastElementChild.textContent=e)}V=new P;to(t){if(!this.cam)return null;const e=this.V.copy(t).project(this.cam);return e.z>1||Math.abs(e.x)>1.1||Math.abs(e.y)>1.1?null:[(e.x*.5+.5)*innerWidth,(-e.y*.5+.5)*innerHeight]}float(t,e,i=""){const n=this.to(e);if(!n)return;const s=zt("#float");s.childElementCount>14&&s.firstElementChild.remove();const r=document.createElement("span");r.textContent=t,r.className=i,r.style.left=n[0]+(Math.random()-.5)*24+"px",r.style.top=n[1]+"px",r.addEventListener("animationend",()=>r.remove()),s.append(r)}bars=[];foes(t,e){for(;this.bars.length<t.length;){const r=document.createElement("div");r.innerHTML="<i></i>",zt("#foes").append(r),this.bars.push(r)}let i=null;this.bars.forEach((r,o)=>{const l=t[o],c=l&&this.to(l.p);r.hidden=!c,c&&(r.style.transform=`translate(${c[0]}px,${c[1]}px)`,r.firstElementChild.style.transform=`scaleX(${l.r})`,l.lock&&(i=[c[0],c[1]]))});const n=zt("#boss");if(n.hidden=!e,e){const r=n.querySelector("b");r.textContent!==e.n&&(r.textContent=e.n),n.querySelector(".bar i").style.transform=`scaleX(${e.r})`,n.querySelector(".poise i").style.transform=`scaleX(${e.s})`,e.lock&&(i=this.to(e.lock))}const s=zt("#aim");s.hidden=!i,i&&(s.style.transform=`translate(${i[0]}px,${i[1]}px)`)}rpg={lv:1,xp:0,need:1,shards:0,gauge:0,near:!1,locked:!1,guard:!1,el:{n:"風",skill:"風刃",css:"#7fe0c8",ic:"skill"},wx:"晴れ",temp:18,wind:0,windK:1,chill:0};extra=()=>[];hudT=0;hud(t,e,i,n,s,r,o,l){const c=t.hp/t.maxHp;this.lag=this.lag>c?Math.max(c,this.lag-e*.35):c,zt("#hp .now").style.transform=`scaleX(${c})`,zt("#hp .lag").style.transform=`scaleX(${this.lag})`;const h=zt("#stam"),f=t.st/t.maxSt;h.classList.toggle("off",f>.995||!o),o&&(h.style.transform=`translate(${o[0]+34}px,${o[1]-40}px)`);const u=zt("#sr");u.setAttribute("stroke-dashoffset",String(138.2*(1-f))),u.setAttribute("stroke",t.tired?"#e2553f":f<.25?"#f0b64a":"#9be36a");const d=zt("#prompt");if(d.hidden=!r,r&&(d.textContent=r),(this.hudT-=e)>0)return;this.hudT=.08,zt("#hp span").textContent=`HP ${Math.ceil(t.hp)} / ${t.maxHp}　Lv ${this.rpg.lv}　欠片 ${this.rpg.shards}`,zt("#hp .xp").style.transform=`scaleX(${this.rpg.xp/this.rpg.need})`;const m=t.state,v=(x,M,y,T)=>{const b=this.btn[x];if(b.classList.toggle("dim",M),y){const E=b.querySelector("span");E.textContent!==y&&(E.textContent=y,b.setAttribute("aria-label",y),b.querySelector("svg").outerHTML=Ca(T??x))}};v("jump",t.tired&&m==="ground",m==="dive"?"浮上":m==="climb"?"飛び登り":"ジャンプ"),v("glide",!(m==="air"||m==="glide"||m==="swim"||m==="climb"),m==="swim"?"潜る":m==="glide"?"たたむ":"滑空",m==="swim"?"dive":"glide"),v("dodge",t.tired||m==="air",m==="climb"?"手を離す":"回避"),v("dash",t.tired,m==="glide"?"急降下":"ダッシュ"),v("guard",t.tired||m!=="ground"),v("attack",!(m==="ground"||m==="attack"||m==="air"||m==="glide"),m==="air"||m==="glide"?"落下斬り":"攻撃");{const x=this.rpg.el;v("skill",this.rpg.gauge<100,x.skill,x.ic),v("elem",!1,x.n,x.ic==="skill"?"skill":x.ic);const M=zt("#acts").style;M.getPropertyValue("--el")!==x.css&&(M.setProperty("--el",x.css),M.setProperty("--elA",x.css+"8c"))}this.btn.skill.style.setProperty("--g",this.rpg.gauge+"%"),this.btn.skill.classList.toggle("full",this.rpg.gauge>=100),v("lock",!this.rpg.near,this.rpg.locked?"解除":"注視"),v("use",!r),v("fruit",!s||t.hp>=t.maxHp),this.btn.fruit.querySelector("em").textContent=String(s);const g=Math.floor(n),p=Math.floor(n%1*60);zt("#clock").firstElementChild.textContent=`${g<5?"夜":g<7?"夜明け":g<17?"昼":g<19?"夕暮れ":"夜"}  ${g}:${String(p).padStart(2,"0")}`;{const x=this.rpg,M=zt("#wx");M.querySelector("span").textContent=`${x.wx} ${Math.round(x.temp)}℃`,M.classList.toggle("cold",x.chill>.25);const y=M.querySelector("svg");y.style.transform=`rotate(${x.wind}rad) scale(${Math.min(1.25,.7+x.windK*.25)})`,zt("#chill").style.opacity=String(Math.min(1,x.chill*1.1))}this.mini(t,i,l),this.compass(t,i,l)}makeBase(){const e=this.w.d,i=this.base=document.createElement("canvas");i.width=i.height=512;const n=i.getContext("2d"),s=n.createImageData(512,512);for(let r=0;r<512;r++)for(let o=0;o<512;o++){const l=o*8-2044,c=r*8-2044,h=e.height(l,c),f=e.normal(l,c,[0,1,0],6),u=xt(.62-f[0]*.75-f[2]*.75,.25,1.35),d=e.mask(l,c,0),m=e.mask(l,c,1),v=h<0||e.water(l,c)>-1e8;let g=176,p=168,x=122;d>.25&&(g=112,p=128,x=88),f[1]<.78&&(g=142,p=132,x=116),h>430&&f[1]>.55&&(g=226,p=228,x=230),m>.4&&(g=214,p=188,x=134),v&&(g=84,p=124,x=138);const M=v?1:u,y=(r*512+o)*4,T=!v&&Math.floor(h/40)!==Math.floor(e.height(l+8,c)/40)?.86:1;s.data[y]=g*M*T,s.data[y+1]=p*M*T,s.data[y+2]=x*M*T,s.data[y+3]=255}n.putImageData(s,0,0)}fogC=document.createElement("canvas");fogLayer(){if(this.fog.dirty){this.fog.dirty=!1;const t=this.fogC;t.width=t.height=64;const e=t.getContext("2d"),i=e.createImageData(64,64);for(let n=0;n<64;n++)for(let s=0;s<64;s++){const r=(n*64+s)*4;i.data[r]=38,i.data[r+1]=44,i.data[r+2]=48,i.data[r+3]=this.fog.has(s,n)?0:247}e.putImageData(i,0,0)}return this.fogC}arrow(t,e,i,n,s){t.save(),t.translate(e,i),t.rotate(n),t.beginPath(),t.moveTo(0,-s),t.lineTo(s*.68,s*.8),t.lineTo(0,s*.4),t.lineTo(-s*.68,s*.8),t.closePath(),t.fillStyle="#fff",t.strokeStyle="#1b2226",t.lineWidth=s*.22,t.stroke(),t.fill(),t.restore()}mini(t,e,i){const n=zt("#mini canvas"),s=n.getContext("2d"),r=208,o=.62;s.setTransform(1,0,0,1,0,0),s.fillStyle="#26303a",s.fillRect(0,0,r,r),s.translate(r/2,r/2),s.rotate(e),s.scale(o,o),s.translate(-t.pos.x,-t.pos.z),s.imageSmoothingEnabled=!0,s.drawImage(this.base,-2048,-2048,4096,4096),s.drawImage(this.fogLayer(),-2048,-2048,4096,4096);const l=150,c=(h,f,u,d)=>{let m=h-t.pos.x,v=f-t.pos.z;const g=Math.hypot(m,v);g>l&&(m*=l/g,v*=l/g),s.beginPath(),s.arc(t.pos.x+m,t.pos.z+v,d/o,0,7),s.fillStyle=u,s.fill(),s.strokeStyle="#1b2226",s.lineWidth=2/o,s.stroke()};for(const h of this.w.places)this.known.has(h.id)&&Math.hypot(h.x-t.pos.x,h.z-t.pos.z)<l&&c(h.x,h.z,"#f0dba4",6);i&&c(i[0],i[1],"#ffb43c",8),this.pin&&c(this.pin[0],this.pin[1],"#6ee7ff",7),s.setTransform(1,0,0,1,0,0),this.arrow(s,r/2,r/2,e+Math.PI-t.yaw,13)}known=new Set;compass(t,e,i){const n=zt("#comp"),s=n.clientWidth,r=n.clientHeight;if(!s)return;const o=Math.min(2,devicePixelRatio||1);n.width!==Math.round(s*o)&&(n.width=Math.round(s*o),n.height=Math.round(r*o));const l=n.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,s,r);const c=Math.PI*1.1,h=(u,d)=>{let m=u+e;m=Math.atan2(Math.sin(m),Math.cos(m)),Math.abs(m)<c/2&&d(s/2+m/c*s,1-(Math.abs(m)/(c/2))**3)};l.textAlign="center",l.shadowColor="#000",l.shadowBlur=3;for(let u=0;u<24;u++)h(u/24*Math.PI*2,(d,m)=>{l.globalAlpha=m,l.fillStyle="#f4efe2",u%6===0?(l.font="600 14px sans-serif",l.fillText(["北","東","南","西"][u/6],d,16)):l.fillRect(d-.5,8,1,u%3?5:9)});const f=(u,d,m)=>h(Math.atan2(u-t.pos.x,-(d-t.pos.z)),(v,g)=>{l.globalAlpha=Math.max(.35,g),l.fillStyle=m,l.beginPath(),l.moveTo(v,20),l.lineTo(v+5,28),l.lineTo(v-5,28),l.fill()});for(const u of this.w.places)this.known.has(u.id)&&Math.hypot(u.x-t.pos.x,u.z-t.pos.z)<700&&f(u.x,u.z,"#f0dba4");i&&f(i[0],i[1],"#ffb43c"),this.pin&&f(this.pin[0],this.pin[1],"#6ee7ff"),l.globalAlpha=1}player;drawMap(){const t=zt("#mapPage canvas"),e=t.getBoundingClientRect(),i=Math.min(2,devicePixelRatio||1);if(!e.width)return;t.width=e.width*i,t.height=e.height*i;const n=t.getContext("2d");n.scale(i,i),n.fillStyle="#26303a",n.fillRect(0,0,e.width,e.height);const s=Math.min(e.width,e.height)/4096*this.mz,r=e.width/2-this.mx*s,o=e.height/2-this.my*s,l=f=>r+f*s,c=f=>o+f*s;n.imageSmoothingQuality="high",n.drawImage(this.base,l(-2048),c(-2048),4096*s,4096*s),n.drawImage(this.fogLayer(),l(-2048),c(-2048),4096*s,4096*s),n.textAlign="center";for(const f of this.w.places)this.known.has(f.id)&&(n.beginPath(),n.arc(l(f.x),c(f.z),5,0,7),n.fillStyle="#f0dba4",n.strokeStyle="#1b2226",n.lineWidth=2,n.stroke(),n.fill(),n.font='13px "Hiragino Sans","Noto Sans JP",sans-serif',n.lineWidth=4,n.lineJoin="round",n.strokeText(f.name,l(f.x),c(f.z)-11),n.fillText(f.name,l(f.x),c(f.z)-11));this.pin&&(n.beginPath(),n.arc(l(this.pin[0]),c(this.pin[1]),6,0,7),n.fillStyle="#6ee7ff",n.stroke(),n.fill());const h=this.player;h&&this.arrow(n,l(h.pos.x),c(h.pos.z),Math.PI-h.yaw,12),zt("#mapPage p").textContent=`踏破率 ${(this.fog.rate*100).toFixed(1)}%　タップで目印`,this.toW=(f,u)=>[(f-e.left-r)/s,(u-e.top-o)/s],this.mS=s}toW=()=>[0,0];mS=1;bindMap(){const t=zt("#mapPage canvas");if(t.dataset.b)return;t.dataset.b="1";const e=new Map;let i=0;t.addEventListener("pointerdown",s=>{try{t.setPointerCapture(s.pointerId)}catch{}e.set(s.pointerId,[s.clientX,s.clientY]),e.size===1&&(i=0)}),t.addEventListener("pointermove",s=>{const r=e.get(s.pointerId);if(r){if(e.size===2){const o=[...e].find(([h])=>h!==s.pointerId)[1],l=Math.hypot(r[0]-o[0],r[1]-o[1]),c=Math.hypot(s.clientX-o[0],s.clientY-o[1]);l>5&&(this.mz=xt(this.mz*c/l,1,9)),i=99}else i+=Math.abs(s.clientX-r[0])+Math.abs(s.clientY-r[1]),this.mx=xt(this.mx-(s.clientX-r[0])/this.mS,-2048,2048),this.my=xt(this.my-(s.clientY-r[1])/this.mS,-2048,2048);r[0]=s.clientX,r[1]=s.clientY,this.drawMap()}});const n=s=>{if(e.delete(s.pointerId)&&i<9&&s.type==="pointerup"){const r=this.toW(s.clientX,s.clientY);this.pin=this.pin&&Math.hypot(this.pin[0]-r[0],this.pin[1]-r[1])*this.mS<18?void 0:r,this.h.sound("ui"),this.drawMap()}};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",s=>{this.mz=xt(this.mz*(1-s.deltaY*.0012),1,9),this.drawMap()},{passive:!0})}counts=()=>({crystals:0,chests:[0,0],places:[0,0],play:0});open(t){this.paused||(this.paused=!0,this.release(),this.h.pause(!0),this.player&&(this.mz=2.2,this.mx=this.player.pos.x,this.my=this.player.pos.z)),this.tab=t,zt("#menu").hidden=!1,document.querySelectorAll(".tab").forEach(i=>i.classList.toggle("on",i.dataset.t===t)),zt("#mapPage").hidden=t!=="map";const e=zt("#page");e.hidden=t==="map",e.scrollTop=0,t==="map"?(this.bindMap(),this.drawMap()):t==="status"?this.status(e):t==="save"?this.saves(e):this.sets(e)}close(){zt("#menu").hidden=!0,this.paused=!1,this.release(),this.h.pause(!1)}row(t,e,i,n){const s=document.createElement("div");s.className="row";const r=document.createElement("div");if(r.textContent=e,i){const o=document.createElement("small");o.textContent=i,r.append(o)}return s.append(r),n&&s.append(n),t.append(s),s}txt(t){const e=document.createElement("b");return e.textContent=t,e.style.whiteSpace="nowrap",e}status(t){t.innerHTML="";const e=this.player,i=this.counts();this.row(t,"体力","",this.txt(`${Math.ceil(e.hp)} / ${e.maxHp}`));for(const[n,s,r]of this.extra())this.row(t,n,s,this.txt(r));this.row(t,"スタミナ上限","風晶石に触れるごとに 10 増える",this.txt(`${e.maxSt}`)),this.row(t,"風晶石","各地の高みや洞に浮かぶ緑の石",this.txt(`${i.crystals} 個`)),this.row(t,"宝箱","",this.txt(`${i.chests[0]} / ${i.chests[1]}`)),this.row(t,"訪れた場所","",this.txt(`${i.places[0]} / ${i.places[1]}`)),this.row(t,"地図の踏破率","",this.txt(`${(this.fog.rate*100).toFixed(1)}%`)),this.row(t,"冒険時間","",this.txt(`${Math.floor(i.play/3600)}時間${Math.floor(i.play/60%60)}分`))}button(t,e,i=!1){const n=document.createElement("button");return n.className="btn"+(i?" main":""),n.textContent=t,n.style.minWidth="104px",n.onclick=()=>{this.h.sound("ui"),e()},n}saves(t){t.innerHTML="";const e=i=>{const n=this.h.slot(i);return n?new Date(n.at).toLocaleString("ja-JP",{dateStyle:"short",timeStyle:"short"}):"記録なし"};for(const i of["manual","auto"]){const n=document.createElement("div");n.className="btns",n.style.flexWrap="nowrap";const s=this.button("読み込む",()=>{this.close(),this.h.onLoad(i)});s.disabled=!this.h.slot(i),i==="manual"&&n.append(this.button("記録する",()=>{this.toastSave(this.h.onSave()),this.saves(t)},!0)),n.append(s),this.row(t,i==="manual"?"手動の記録":"自動の記録",e(i)+(i==="auto"?"（1分ごとと、発見や宝箱のたびに保存）":""),n)}this.row(t,"動けなくなったとき","最後に立っていた安全な場所へ戻ります。持ち物や記録はそのままです",this.button("復帰する",()=>{this.close(),this.h.rescue()})),this.row(t,"オープニング","旅の始まりの映像をもう一度見ます。画面に触れると終わります",this.button("見る",()=>{this.close(),this.h.movie()})),this.row(t,"オフライン",is.text(),this.txt(is.ready?"使えます":"－")),this.transfer(t),this.row(t,"タイトルへ戻る","自動の記録に保存してから戻ります",this.button("戻る",()=>{this.close(),this.h.onTitle()}))}transfer(t){const e=document.createElement("textarea"),i=document.createElement("div");i.className="btns",e.id="saveCode",e.rows=2,e.placeholder="引き継ぎコード",e.setAttribute("aria-label","引き継ぎコード"),e.spellcheck=!1,e.addEventListener("keydown",o=>o.stopPropagation());let n=!1;const s=!!(this.h.slot("manual")||this.h.slot("auto")),r=this.button("取り込む",()=>{const o=mm(e.value);if(!o){this.toast(e.value.trim()?"コードが正しくありません。全体を貼り付けてください":"先にコードを貼り付けてください");return}if(s&&!n){n=!0,r.textContent="置き換える",this.toast("いまの記録は消えます。よければもう一度押してください");return}if(!Mo("manual",{...o,at:Date.now()})){this.toastSave(!1);return}this.close(),this.h.onLoad("manual")});i.append(this.button("書き出す",()=>{this.h.onSave();const o=this.h.slot("manual");if(!o){this.toastSave(!1);return}e.value=pm(o),e.focus(),e.select();const l=()=>this.toast("コードを長押しして、すべてコピーしてください");try{navigator.clipboard.writeText(e.value).then(()=>this.toast("引き継ぎコードをコピーしました"),l)}catch{l()}}),r),this.row(t,"記録の引き継ぎ","「書き出す」でコードをコピーし、移す先のこの画面に貼り付けて「取り込む」を押します",i),t.append(e)}toastSave(t){this.toast(t?"記録しました":"記録できませんでした（保存領域が使えません）")}seg(t,e,i){const n=document.createElement("div");n.className="seg";for(const[s,r]of t){const o=document.createElement("button");o.textContent=s,o.className=r===e?"on":"",o.onclick=()=>{this.h.sound("ui"),i(r),bs(this.h.settings),this.h.onSettings(),this.layout();const l=zt("#page").scrollTop;this.sets(zt("#page")),zt("#page").scrollTop=l},n.append(o)}return n}range(t,e,i,n,s,r){const o=document.createElement("input");return o.type="range",o.min=String(t),o.max=String(e),o.step=String(i),o.value=String(n),o.setAttribute("aria-label",s),o.oninput=()=>{r(+o.value),this.h.onSettings(),this.layout()},o.onchange=()=>bs(this.h.settings),o}sets(t){t.innerHTML="";const e=this.h.settings,i=[["入",!0],["切",!1]];this.row(t,"画質",`いまの画質：${this.h.tierName()}。自動は処理速度を見て切り替えます`,this.seg([["自動","auto"],["省電力","low"],["標準","mid"],["高","high"]],e.tier,n=>e.tier=n)),this.row(t,"フレームレート","30は電池と発熱を抑えます",this.seg([["30",30],["60",60]],e.fps,n=>e.fps=n)),this.row(t,"カメラの速さ","",this.range(.3,2.5,.05,e.sens,"カメラの速さ",n=>e.sens=n)),this.row(t,"カメラの上下を反転","",this.seg(i,e.invert,n=>e.invert=n)),this.row(t,"カメラの自動追従","走ると進む方向へゆっくり向きます。片手で遊ぶときに便利です",this.seg(i,e.autoCam,n=>e.autoCam=n)),this.row(t,"スティックで自動ダッシュ","円の外まで倒し続けるとダッシュします",this.seg(i,e.autoDash,n=>e.autoDash=n)),this.row(t,"左右を入れ替える","左利き向けの配置",this.seg(i,e.mirror,n=>{e.mirror=n,e.layout={}})),this.row(t,"ボタンの大きさ","",this.range(.75,1.35,.05,e.btn,"ボタンの大きさ",n=>e.btn=n)),this.row(t,"ボタンの配置","指で動かして好きな位置に置けます",this.button("編集する",()=>this.edit(!0))),this.row(t,"音量","",this.range(0,1,.05,e.vol,"音量",n=>e.vol=n)),this.row(t,"描画の状態",this.h.stats())}}const Kn={clear:{n:"晴れ",cover:0,gloom:0,fog:1,rain:0,wind:1,len:[200,380],next:[["cloud",.75],["fog",.25]]},cloud:{n:"くもり",cover:.17,gloom:.45,fog:2,rain:0,wind:1.35,len:[70,150],next:[["rain",.5],["clear",.3],["storm",.2]]},rain:{n:"雨",cover:.33,gloom:.8,fog:9,rain:.7,wind:1.3,len:[110,220],next:[["cloud",.6],["storm",.25],["fog",.15]]},storm:{n:"雷雨",cover:.4,gloom:1,fog:12,rain:1,wind:2.1,len:[80,150],next:[["rain",.65],["cloud",.35]]},fog:{n:"霧",cover:.08,gloom:.5,fog:95,rain:0,wind:.5,len:[80,150],next:[["clear",.7],["cloud",.3]]}},yr=420;class Jm{kind="clear";left=260;cover=0;gloom=0;fog=1;rain=0;wind=1;wet=0;snow=0;flash=0;hold=!1;temp=18;chill=0;strike=6;onChange=()=>{};onBolt=()=>{};set(t,e=!1){const i=this.kind;this.kind=t;const[n,s]=Kn[t].len;if(this.left=n+Math.random()*(s-n),this.strike=4+Math.random()*5,e){const r=Kn[t];this.cover=r.cover,this.gloom=r.gloom,this.fog=r.fog,this.rain=r.rain,this.wind=r.wind,this.wet=r.rain?1:0}i!==t&&this.onChange(t)}save(){return{k:this.kind,t:Math.round(this.left),wet:+this.wet.toFixed(2)}}load(t){this.chill=0,this.set(t&&Kn[t.k]?t.k:"clear",!0),this.left=t&&Number.isFinite(t.t)?xt(t.t,20,400):260,this.wet=t&&Number.isFinite(t.wet)?xt(t.wet):0}update(t,e,i){if(!this.hold&&(this.left-=t)<=0){let o=Math.random();const l=Kn[this.kind].next;for(const[c,h]of l)if((o-=h)<=0){this.set(c);break}this.left<=0&&this.set(l[0][0])}const n=Kn[this.kind],s=.16;this.cover=qt(this.cover,n.cover,s,t),this.gloom=qt(this.gloom,n.gloom,s,t),this.fog=qt(this.fog,n.fog,.1,t),this.wind=qt(this.wind,n.wind,s,t);const r=n.rain*Xt(.45,.72,this.gloom);this.rain=qt(this.rain,r,.5,t),this.rain<.01&&(this.rain=0),this.wet=this.rain>.1?Math.min(1,this.wet+this.rain*t/14):Math.max(0,this.wet-t/55),this.snow=this.rain>.1?Math.min(1,this.snow+this.rain*t/60):Math.max(0,this.snow-t/240),this.flash*=Math.exp(-7*t),this.kind==="storm"&&this.rain>.5&&(this.strike-=t)<0&&(this.strike=8+Math.random()*10,this.onBolt()),this.temp=21-e*.031-i*6-this.gloom*3-this.rain*4}cold(t,e){const i=e?1:Xt(0,-9,this.temp);return this.chill=xt(this.chill+(e||this.temp>0?-t/6:i*t/40)),this.chill>=1}slick(t,e){return e?0:this.wet*Xt(yr+30,yr-30,t)}label(t){return this.rain>.1&&t>yr?this.kind==="storm"?"吹雪":"雪":Kn[this.kind].n}}const Qm=42,ac=120,Ie=P;function oc(a,t){const e={p:[],n:[],d:[],u:[],ix:[]},i=Ar(a*100+7),n=[],s=(u,d,m)=>{const v=e.p.length/3;u.forEach((g,p)=>{const x=new Ie().subVectors(u[Math.min(p+1,u.length-1)],u[Math.max(p-1,0)]).normalize(),M=new Ie(0,0,1).cross(x);M.lengthSq()<.01&&M.set(1,0,0),M.normalize();const y=new Ie().crossVectors(x,M);for(let T=0;T<=m;T++){const b=T/m*6.28318,E=M.clone().multiplyScalar(Math.cos(b)).addScaledVector(y,Math.sin(b));e.p.push(g.x+E.x*d[p],g.y+E.y*d[p],g.z+E.z*d[p]),e.n.push(E.x,E.y,E.z),e.d.push(0,Math.min(1,Math.max(0,g.y-1)/9),.75,0),e.u.push(T/m*Math.max(1,Math.round(d[0]*4)),g.y*.5)}});for(let g=0;g<u.length-1;g++)for(let p=0;p<m;p++){const x=v+g*(m+1)+p;e.ix.push(x,x+m+1,x+1,x+1,x+m+1,x+m+2)}},r=(u,d,m,v,g)=>{const p=[u.clone()],x=[v],M=g===0?7:4,y=d.clone(),T=[];for(let E=1;E<=M;E++)y.x+=(i()-.5)*.3,y.z+=(i()-.5)*.3,y.y+=(g?.09:0)+(i()-.5)*.1,y.normalize(),p.push(p[E-1].clone().addScaledVector(y,m/M)),x.push(v*(1-E/M*(g?.75:.6))),T.push([p[E],y.clone(),x[E]]);g===0&&(x[0]*=1.7),(g<2||t===0)&&s(p,x,t===0?[9,5,3][g]:[5,3,3][g]),g<2?T.forEach(([E,R,S],w)=>{if(g===0&&w<2)return;const D=g===0?w===M-1?4:3:(w===M-1,2);for(let z=0;z<D;z++){const B=z*(6.283/D)+w*2.4+i(),H=g===0?.25+.5*(w/M)+(w===M-1?.5:0):.25+i()*.4,W=new Ie(Math.cos(B),H,Math.sin(B)).addScaledVector(R,.45).normalize();r(E,W,m*(g===0?.52*(1.1-w/M*.45):.55)*(.8+i()*.4),S*.55,g+1)}}):T.forEach(([E,R],S)=>{S>=1&&n.push({c:E,dir:R,s:1})})};let o=new Ie(0,6,0),l=11,c=0;if(a===1){l=17,s([0,.05,.3,.7,1].map(d=>new Ie(Math.sin(d*3)*.12,d*l*.97,0)),[.52,.34,.24,.12,.02],t?5:8);const u=t?13:23;for(let d=0;d<u;d++){const m=d/(u-1),v=l*(.1+.87*m),g=4.1*(1-m)**.8*(.82+i()*.34)+.5,p=t?5:Math.round(8-3*m);for(let x=0;x<p;x++){const M=x/p*6.283+d*2.4+i()*.5,y=new Ie(Math.cos(M),-.32+.75*m**1.3+(i()-.5)*.16,Math.sin(M)).normalize(),T=g*(.8+i()*.36);if(t)h(new Ie(0,v,0),y,T,T*.95,1,.3,1);else for(const b of[-1,1])c=b*(.5+i()*.25),h(new Ie(0,v,0),y,T*(b>0?1:.92),T*.66,1,.28-.3*m,2)}}c=0;for(let d=0;d<3;d++)h(new Ie(0,l*.9,0),new Ie(Math.cos(d*2.09)*.12,1,Math.sin(d*2.09)*.12).normalize(),l*.12,.9,1,0,1);o.set(0,7,0)}else a===0?(r(new Ie,new Ie(.05,1,0),7.6,.42,0),o.set(0,6.6,0)):(r(new Ie,new Ie(.06,1,.03),9.4,.2,0),o.set(0,7.5,0));function h(u,d,m,v,g,p,x){const M=new Ie(-d.z,0,d.x).normalize();M.applyAxisAngle(d,a!==1?(i()-.5)*2.6:c);const y=new Ie().crossVectors(M,d).normalize();y.y<0&&y.negate();const T=e.p.length/3;u.clone().sub(o).length();for(let b=0;b<=x;b++)for(const E of[-1,1]){const R=b/x,S=u.clone().addScaledVector(d,m*R).addScaledVector(M,E*v*.5);S.y-=p*R*R*m*.35;const w=S.clone().sub(o);w.y*=a===1?.25:.8;const D=(a===1?new Ie(S.x,.55+.35*Math.hypot(S.x,S.z),S.z).addScaledVector(y,.8):w.clone().addScaledVector(y,.6)).normalize();e.p.push(S.x,S.y,S.z),e.n.push(D.x,D.y,D.z);const z=a===1?.34+.66*R:Math.min(1,.42+(w.length()/4.6)**1.5*.6)*(S.y>o.y?1:.86);e.d.push(1,Math.min(1,S.y/10)*(.4+.6*R),z,g),e.u.push((g+.5+E*.49)/3,.02+R*.96)}for(let b=0;b<x;b++){const E=T+b*2;e.ix.push(E,E+1,E+2,E+1,E+3,E+2)}}if(a!==1){const u=t?4:1,d=(a===0?2.15:1.5)*(t?1.95:1);for(let m=0;m<n.length;m+=u){const v=n[m],g=i()*6.283,p=v.dir.clone().add(new Ie(Math.cos(g)*.9,i()*.7-(a===2?.75:.25),Math.sin(g)*.9)).normalize();h(v.c.clone().addScaledVector(p,-.35*d),p,d*(.85+i()*.4),d*(.9+i()*.3),a,a===2?.6:.15,1)}}const f=new ue;return f.setAttribute("position",new Rt(e.p,3)),f.setAttribute("normal",new Rt(e.n,3)),f.setAttribute("aD",new Rt(e.d,4)),f.setAttribute("uv",new Rt(e.u,2)),f.setIndex(e.ix),f}const lc=Ei+`in vec4 aD,aI,aJ;uniform vec2 uFade;out vec3 vW,vN;out vec4 vD;out vec2 vU;out float vF;flat out float vR;
void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=R*(position*vec3(aI.w,aI.w*aJ.z,aI.w));float ph=dot(aI.xz,vec2(.13,.17));float g=vn(aI.xz*.03-uWind.xy*uTime*.5);p.xz+=uWind.xy*uWind.z*aD.y*aD.y*(.10+.35*g+.10*sin(uTime*1.5+ph))*aI.w;
 if(aD.x>.5)p+=(vec3(sin(uTime*3.1+position.x*2.+ph),sin(uTime*2.7+position.z*2.),cos(uTime*3.3+position.y*2.))*.035*uWind.z*(.4+g));
 vW=p+aI.xyz;vN=R*normal;vD=aD;vU=uv;vR=aJ.y;float d=distance(aI.xyz,uCam);vF=smoothstep(uFade.x-6.,uFade.x,d)*(1.-smoothstep(uFade.y-6.,uFade.y,d));if(uFade.x<=0.)vF=1.-smoothstep(uFade.y-6.,uFade.y,d);
 #ifdef SHADOW
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
 #else
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);
 #endif
}`,Yc="vec3 leafVar(vec3 a,float r,float k){vec3 v=k>.5&&k<1.5?mix(vec3(.75,.95,.95),vec3(1.05,1.05,.8),r):mix(vec3(.78,.92,.75),vec3(1.28,1.08,.72),r*r);return a*v;}",tg=fn+Yc+`in vec3 vW,vN;in vec4 vD;in vec2 vU;in float vF;flat in float vR;uniform sampler2D uLeaf;
void main(){if(vF<.999&&h21(gl_FragCoord.xy+.5)>vF)discard;vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);if(vD.x>.5){vec4 t=texture(uLeaf,vU,-.6);float ml=max(0.,log2(max(length(dFdx(vU*vec2(1536.,512.))),length(dFdy(vU*vec2(1536.,512.)))))-.6);bool pine=vD.w>.5&&vD.w<1.5;if(pine?t.a<.40+.24*sat(ml*.6):t.a*(1.+ml*.07)<.42)discard;{vec3 g=normalize(cross(dFdx(vW),dFdy(vW)));if(abs(dot(g,V))<.10+.22*h21(gl_FragCoord.xy+fract(uTime)*9.))discard;}float lm=dot(t.rgb,vec3(.3,.6,.1));vec3 a=leafVar(t.rgb,vR,vD.w)*(vD.w>.5&&vD.w<1.5?.72:1.);a*=mix(vec3(.9,.95,1.05),vec3(1.18,1.1,.8),vD.y);N=normalize(N+vec3(t.r-t.g*.6,lm*2.-.2,t.g-lm*1.6)*.5);gl_FragColor=vec4(fog(lit(a,N,V,.62,0.,vD.z,vW,.8),vW),1.);}
 else{vec3 a=texture(uAlb,vec3(vU,6.)).rgb;vec4 n=texture(uNrm,vec3(vU,6.));if(uPlayer.w>-9.&&vR>=0.){}vec3 T=normalize(cross(vec3(0,1,0),N));N=normalize(N+T*(n.r*2.-1.)*.8+vec3(0,1,0)*(n.g*2.-1.)*.4);if(vD.w<-.5){a=mix(vec3(.62,.60,.55),vec3(.07,.06,.055),smoothstep(.52,.72,vn(vec2(vU.x*3.,vU.y*9.))));}gl_FragColor=vec4(fog(lit(a,N,V,.9,0.,vD.z*(.4+.6*n.b),vW,0.),vW),1.);}}`;class eg{constructor(t,e){this.d=t;const i=6.4,n=Math.floor(4096/i);for(let s=0;s<n;s++)for(let r=0;r<n;r++){const o=(r+.15+Zt(r,s,1)*.7)*i-2048,l=(s+.15+Zt(r,s,2)*.7)*i-2048,c=t.mask(o,l,0),h=c<.05&&t.mask(o,l,1)<.05&&t.mask(o,l,3)<.05&&Math.hypot(o+40,(l-560)*.8)>170,f=t.height(o,l);if(Zt(r,s,3)>(h?.012:c*.42)||f<8||f>380||t.water(o,l)>-1e8||t.normal(o,l)[1]<.8||Object.values(t.w.sites).some(y=>Math.hypot(y[0]-o,y[2]-l)<24))continue;const d=f>170?.92:f>105?.5:o<-900?.35:.1,m=Zt(r,s,4),v=m<d?1:m<d+(1-d)*.3?2:0,g=(.72+Zt(r,s,5)*.6)*(h?1.15:1)*(o<-700?1.25:1),p={x:o,y:f-.15,z:l,s:g,yaw:Zt(r,s,6)*6.283,k:v,r:(v===0?.45:v===1?.36:.22)*g};this.list.push(p);const x=(Math.floor(o/64)+32)*64+Math.floor(l/64)+32;(this.tiles.get(x)??this.tiles.set(x,[]).get(x)).push(p);const M=(Math.floor(o/8)+256)*512+Math.floor(l/8)+256;(this.grid.get(M)??this.grid.set(M,[]).get(M)).push(p)}for(let s=0;s<3;s++)for(let r=0;r<2;r++){const o=oc(s,r),l=new hn;l.index=o.index;for(const m in o.attributes)l.setAttribute(m,o.attributes[m]);if(s===2){const m=o.getAttribute("aD");for(let v=0;v<m.count;v++)m.getX(v)<.5&&m.setW(v,-1)}const c=r?1400:220,h=new ci(new Float32Array(c*4),4),f=new ci(new Float32Array(c*4),4);h.setUsage(Fe),f.setUsage(Fe),l.setAttribute("aI",h),l.setAttribute("aJ",f);const u=new Qt({side:de,uniforms:xe({uFade:{value:new jt}}),vertexShader:lc,fragmentShader:pe+tg}),d=new se(l,u);d.frustumCulled=!1,this.group.add(d),this.lods.push({mesh:d,geo:l,a:h,b:f,k:s,l:r,mat:u}),d.userData.depth=new Qt({side:de,uniforms:u.uniforms,vertexShader:`#define SHADOW
`+lc,fragmentShader:"uniform sampler2D uLeaf;in vec4 vD;in vec2 vU;void main(){if(vD.x>.5&&texture(uLeaf,vU).a<.4)discard;gl_FragColor=vec4(1.);}"}),r&&this.casters.push(d)}for(let s=0;s<3;s++){const r=this.lods[s*2],o=this.lods[s*2+1],l=new hn;l.index=o.geo.index;for(const u of["position","normal","aD","uv"])l.setAttribute(u,o.geo.getAttribute(u));const c=new ci(new Float32Array(r.a.array.length),4),h=new ci(new Float32Array(r.a.array.length),4);c.setUsage(Fe),h.setUsage(Fe),l.setAttribute("aI",c),l.setAttribute("aJ",h);const f=new se(l,r.mat);f.frustumCulled=!1,f.userData.depth=r.mesh.userData.depth,this.sh.push({mesh:f,geo:l,a:c,b:h}),this.casters.push(f)}this.bake(e),this.impostors()}d;group=new Le;casters=[];list=[];tiles=new Map;lod=1;lods=[];sh=[];yaw=9;lx=1e9;lz=1e9;grid=new Map;impMat;atlas;atlasN;bake(t){const i=()=>new Oe(768,768,{generateMipmaps:!0,minFilter:gi});this.atlas=i(),this.atlasN=i();const n=new zr(-10,10,10,-10,0,80),s=new Sr,r=t.getClearColor(new Nt).clone(),o=t.getClearAlpha(),l=c=>new Qt({side:de,uniforms:xe(),vertexShader:"in vec4 aD;out vec3 vN;out vec4 vD;out vec2 vU;void main(){vN=normal;vD=aD;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:pe+fn+`in vec3 vN;in vec4 vD;in vec2 vU;uniform sampler2D uLeaf;void main(){vec3 a;if(vD.x>.5){vec4 t=texture(uLeaf,vU);if(t.a<.4)discard;a=t.rgb*.9;}else a=vD.w<-.5?vec3(.45):texture(uAlb,vec3(vU,6.)).rgb;gl_FragColor=${c?"vec4(normalize(vN)*.5+.5,1.)":"vec4(sqrt(a*mix(.55,1.,vD.z)),1.)"};}`});for(const[c,h]of[[this.atlas,!1],[this.atlasN,!0]]){const f=l(h);t.setRenderTarget(c),t.setClearColor(h?8454016:2898460,0),t.clear(),c.scissorTest=!0;for(let u=0;u<3;u++)for(let d=0;d<3;d++){const m=new se(oc(u,0),f);m.frustumCulled=!1,s.add(m);const v=d*35*Math.PI/180;n.position.set(0,8.6+Math.sin(v)*40,Math.cos(v)*40),n.lookAt(0,8.6,0),n.updateMatrixWorld(),c.viewport.set(u*256,d*256,256,256),c.scissor.set(u*256,d*256,256,256),t.setRenderTarget(c),t.autoClear=!1,t.render(s,n),s.remove(m),m.geometry.dispose()}c.scissorTest=!1,c.viewport.set(0,0,256*3,256*3)}t.setRenderTarget(null),t.setClearColor(r,o)}impostors(){this.impMat=new Qt({side:de,uniforms:xe({uA:{value:this.atlas.texture},uN:{value:this.atlasN.texture},uD:{value:ac}}),vertexShader:Ei+`in vec4 aI,aJ;uniform float uD;out vec3 vW,vX,vZ;out vec2 vU;out float vE,vF;flat out float vR,vK;
      void main(){vec3 c=aI.xyz+vec3(0,8.6*aI.w*aJ.z,0);vec3 v=uCam-c;float d=length(v);v/=d;vec3 x=normalize(vec3(v.z,0,-v.x));vec3 y=cross(v,x);float s=10.*aI.w;vec3 p=c+x*position.x*s+y*position.y*s*aJ.z;vW=p;vX=x;vZ=normalize(vec3(v.x,0,v.z));float fl=fract(aJ.y*7.)>.5?-1.:1.;vX*=fl;vU=vec2((aJ.w+.5+position.x*.496*fl)/3.,.5+position.y*.496);vE=clamp(asin(clamp(v.y,0.,1.))*57.3/35.,0.,2.);vF=smoothstep(uD-6.,uD,d);vR=aJ.y;vK=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:pe+Yc+`in vec3 vW,vX,vZ;in vec2 vU;in float vE,vF;flat in float vR,vK;uniform sampler2D uA,uN;
      void main(){if(vF<.999&&h21(gl_FragCoord.xy+9.5)>vF)discard;float e=floor(vE+h21(gl_FragCoord.xy)*.7+.15);e=min(e,2.);vec2 u=vec2(vU.x,(e+vU.y)/3.);vec4 t=texture(uA,u);if(t.a<.35)discard;vec3 a=t.rgb/max(t.a,.5);a=leafVar(a*a,vR,vK)*(vK>.5&&vK<1.5?.85:1.1);vec3 n=texture(uN,u).rgb/max(t.a,.5)*2.-1.;vec3 N=normalize(vX*n.x+vec3(0,1,0)*n.y+vZ*n.z);vec3 V=normalize(uCam-vW);gl_FragColor=vec4(fog(lit(a,N,V,.7,0.,.9,vW,.85),vW),1.);}`});const t=new Map;for(const e of this.list){const i=(Math.floor(e.x/512)+4)*16+Math.floor(e.z/512)+4;(t.get(i)??t.set(i,[]).get(i)).push(e)}for(const e of t.values()){const i=new hn;i.setAttribute("position",new Rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);const n=new Float32Array(e.length*4),s=new Float32Array(e.length*4),r=new Ti;e.forEach((o,l)=>{this.put(n,s,l,o),r.expandByPoint(new Ie(o.x,o.y,o.z))}),r.expandByScalar(24),i.setAttribute("aI",new ci(n,4)),i.setAttribute("aJ",new ci(s,4)),i.instanceCount=e.length,i.boundingBox=r,i.boundingSphere=r.getBoundingSphere(new Ui),this.group.add(new se(i,this.impMat))}}put(t,e,i,n){t[i*4]=n.x,t[i*4+1]=n.y,t[i*4+2]=n.z,t[i*4+3]=n.s,e[i*4]=n.yaw,e[i*4+1]=Zt(n.x*10,n.z*10),e[i*4+2]=.9+Zt(n.x*7,n.z*9)*.25,e[i*4+3]=n.k}update(t,e=!1,i){const n=Qm*this.lod,s=ac*this.lod;this.impMat.uniforms.uD.value=s;for(const g of this.lods)g.mat.uniforms.uFade.value.set(g.l?n:0,g.l?s+4:n+4);const r=i?.matrixWorld.elements,o=r?-r[8]:0,l=r?-r[10]:0,c=Math.atan2(o,l),h=!r||Math.hypot(o,l)<.6,f=i?Math.atan(Math.tan(i.fov*Math.PI/360)*Math.max(i.aspect,.7))+.42:9;let u=Math.abs(c-this.yaw);if(u=Math.min(u,6.2832-u),!e&&u<.2&&Math.hypot(t.x-this.lx,t.z-this.lz)<5)return;this.yaw=c;const d=[0,0,0];this.lx=t.x,this.lz=t.z;const m=this.lods.map(()=>0),v=s+14;for(let g=Math.floor((t.x-v)/64);g<=Math.floor((t.x+v)/64);g++)for(let p=Math.floor((t.z-v)/64);p<=Math.floor((t.z+v)/64);p++)for(const x of this.tiles.get((g+32)*64+p+32)??[]){const M=Math.hypot(x.x-t.x,x.z-t.z);if(M>v)continue;let y=!1;if(!h&&M>16){let T=Math.abs(Math.atan2(x.x-t.x,x.z-t.z)-c);T=Math.min(T,6.2832-T),y=T>f+8/M}if(M<n+12){const T=this.sh[x.k];d[x.k]<T.a.count&&this.put(T.a.array,T.b.array,d[x.k]++,x)}for(let T=0;T<2;T++){if((T===0?M>n+12:M<n-40)||y&&(T===0||M>75))continue;const b=x.k*2+T,E=this.lods[b];m[b]>=E.a.count||this.put(E.a.array,E.b.array,m[b]++,x)}}this.sh.forEach((g,p)=>{g.geo.instanceCount=d[p],g.mesh.visible=d[p]>0;for(const x of[g.a,g.b])x.clearUpdateRanges(),x.addUpdateRange(0,d[p]*4),x.needsUpdate=!0}),this.lods.forEach((g,p)=>{g.geo.instanceCount=m[p],g.mesh.visible=m[p]>0;for(const x of[g.a,g.b])x.clearUpdateRanges(),x.addUpdateRange(0,m[p]*4),x.needsUpdate=!0})}near(t,e,i){const n=Math.floor(t/8)+256,s=Math.floor(e/8)+256;for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)for(const l of this.grid.get((n+r)*512+s+o)??[])i(l)}}const ig=Ei+"in vec4 aF;out vec3 vW;out vec4 vF;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vF=aF;gl_Position=projectionMatrix*viewMatrix*w;}",ng=pe+`in vec3 vW;in vec4 vF;uniform sampler2DArray uNrm;uniform sampler2D uHist,uAux,uCloud,uCloudB;uniform mat4 uPVP;uniform float uSSR;
/* 雲を含む空 */
vec3 skyFull(vec3 d){vec3 c=skyCol(d);float el=asin(d.y)/(PI*.5);float r=1.-sqrt(max(el-.012,0.)/.9);vec2 u=normalize(d.xz+1e-5)*r*.5+.5;vec4 k=mix(textureLod(uCloud,u,0.),textureLod(uCloudB,u,0.),uCloudMix);k=mix(vec4(0,0,0,1),k,smoothstep(.03,.14,d.y));return c*k.a+k.rgb;}
/* 画面に写っている木や岸を、前の画面からたどって映す */
vec4 ssr(vec3 o,vec3 R,float j){float s=.35+.3*j,a=0.;for(int i=0;i<20;i++){vec4 q=uPVP*vec4(o+R*s,1.);if(q.w<.2)break;vec2 u=q.xy/q.w*.5+.5;if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)break;float d=textureLod(uAux,u,0.).g;if(d<q.w-.02&&q.w-d<1.+(s-a)*1.3&&d<4000.){float b=s;for(int k=0;k<4;k++){float c=(a+b)*.5;q=uPVP*vec4(o+R*c,1.);u=q.xy/q.w*.5+.5;if(textureLod(uAux,u,0.).g<q.w)b=c;else a=c;}vec2 e=smoothstep(vec2(0),vec2(.08,.05),u)*smoothstep(vec2(1),vec2(.92,.94),u);return vec4(min(textureLod(uHist,u,0.).rgb,vec3(20.)),e.x*e.y);}a=s;s=s*1.36+.12;}return vec4(0);}
float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}
vec2 wn(vec2 p,float t){vec2 a=vec2(vn(p*1.+t*.9),vn(p*1.+31.-t*.8)),b=vec2(vn(p*2.3-t*1.3+7.),vn(p*2.3+t*1.1+77.)),c=vec2(vn(p*5.7+t*2.1),vn(p*5.7-t*1.9+13.));return (a-.5)*.9+(b-.5)*.6+(c-.5)*.4;}
void main(){float gh=H(vW.xz);if(abs(vW.x)>2040.||abs(vW.z)>2040.)gh=-60.;float dep=vW.y-gh;if(dep<-.02||(vF.w>.5&&vF.w<1.5&&dep>5.))discard;vec3 vv=uCam-vW;float dist=length(vv);vec3 V=vv/dist;bool below=uCam.y<vW.y;
 float t=uTime;vec2 n;float foam=0.;if(vF.w>.5&&vF.w<1.5){float f1=fract(t*.45),f2=fract(t*.45+.5);vec2 q=vW.xz*.8;vec2 a=wn(q-vF.xy*f1*2.2,t*.4),b=wn(q+17.-vF.xy*f2*2.2,t*.4);n=mix(a,b,abs(f1*2.-1.))*1.1;float sp=length(vF.xy);foam=smoothstep(.62,.95,vn(vW.xz*1.7-vF.xy*t*.8)*.7+min(sp,3.)*.1)*smoothstep(1.2,2.6,sp)*.8;}
 else{float s=vF.w>1.5?.55:1.15;n=wn(vW.xz*s,t*.9)*.55+wn(vW.xz*mat2(.8,.6,-.6,.8)*s*2.7+5.,t*1.3)*.4*(1.-sat(dist/60.))+wn(vW.xz*s*.14+uWind.xy*t*.05,t*.35)*(vF.w>1.5?1.:.22);}
 if(uRain>.02&&dist<50.&&!below)n+=ripple(vW.xz*1.6)*uRain*1.1*(1.-dist/50.);
 float damp_=1./(1.+dist*.022);float gst=.5+.75*vn(vW.xz*.012+uWind.xy*t*.06);vec3 N=normalize(vec3(n.x*.27*gst*damp_,1.,n.y*.27*gst*damp_));if(below)N=-N;
 float nv=sat(dot(N,V));float F=.02+.98*pow(1.-nv,5.);vec3 R=reflect(-V,N);R.y=max(R.y,.01);R=normalize(R);
 vec3 sky=uQ>.5?skyFull(R):skyCol(R);vec3 up=uQ>.5?sky:mix(sky,uAmbUp*1.05+uSunCol*.05,uCover*.35);vec3 rf=up;
 // 地形の映り込み：低解像度の高さ場をたどる
 if(uQ>.5&&dist<2600.&&!below&&vF.w<1.5){float s=6.;vec3 p=vW;bool hitB=false;for(int i=0;i<26;i++){p=vW+R*s;float h=hl(p.xz);if(h>p.y){hitB=true;break;}s*=1.24;s+=3.;if(p.y>1050.)break;}
  if(hitB){float a=s/1.24-4.,b=s;for(int i=0;i<4;i++){float c=(a+b)*.5;vec3 q=vW+R*c;if(hl(q.xz)>q.y)b=c;else a=c;}p=vW+R*b;vec3 tn=terrN(p.xz);vec4 mk=masks(p.xz);float rk=smoothstep(.2,.36,1.-tn.y);vec3 al=mix(mix(grassTint(p.xz),vec3(.035,.055,.018),mk.r*.8),vec3(.23,.22,.205),max(rk,smoothstep(230.,360.,p.y)*.85));al=mix(al,vec3(.8,.85,.92),smoothstep(400.,480.,p.y)*smoothstep(.55,.35,1.-tn.y));
   vec3 c=al*(uSunCol*sat(dot(tn,uSun))*texture(uTShadow,mapUV(p.xz)).r+ambient(tn)*mk.b);vec3 e=exp(-vec3(.055,.085,.14)*1e-3*(b+dist)*1.2);rf=c*e+sky*(1.-e);}}
 if(uSSR>.5&&!below&&dist<900.){vec4 q=ssr(vW,R,h21(gl_FragCoord.xy+fract(t)*61.));rf=mix(rf,q.rgb,q.a);}
 float sh=shadowAt(vW,vec3(0,1,0),1.);vec3 hv=normalize(V+uSun);float ro=.045+.10*sat(dist/900.);float sp=min(ggx(sat(dot(N,hv)),sqrt(ro)),900.)*.25;
 vec3 abso=exp(-vec3(.42,.105,.085)*dep/max(abs(V.y),.28)*.75);vec3 body=vec3(.010,.062,.070)*(uSunCol*sat(uSun.y)*.55*sh+uAmbUp*1.2);
 if(vF.w>1.5)body=mix(vec3(.02,.12,.13),vec3(.004,.032,.062),smoothstep(0.,26.,dep))*(uSunCol*sat(uSun.y)*.6*sh+uAmbUp*1.2);
 float shore=smoothstep(vF.w>1.5?.4:.55,.0,dep);float w=vn(vW.xz*2.1+n*2.)*.6+vn(vW.xz*6.)*.4;float ln=sin(dep*(vF.w>1.5?3.2:9.)-t*1.4+w*4.)*.5+.5;foam=max(foam,shore*smoothstep(.42,.75,w*.7+ln*.45)*(vF.w>1.5?1.:.55));
 if(vF.w>1.5){float d2=smoothstep(1.8,.2,dep);float br=pow(ln,6.);foam=max(foam,d2*br*smoothstep(.38,.62,w)*.75);}
 float pd=length(vW.xz-uPlayer.xz);if(uPlayer.w>0.&&abs(uPlayer.y-vW.y)<2.)foam=max(foam,uPlayer.w*smoothstep(.55,.9,sin(pd*6.-t*7.)*.5+.5)*smoothstep(2.6,.3,pd)*.55);
 vec3 fc=(uSunCol*sat(uSun.y+.15)*.55*sh+uAmbUp)*.8;vec3 c=mix(body,rf,F)+uSunCol*sp*F*sh*8.;float al=1.-dot(abso,vec3(.33))*(1.-F);al=max(al*smoothstep(0.,.12,dep),F*smoothstep(0.,.25,dep));
 c=mix(c,fc,foam*.85);al=max(al,foam*.85);if(below){float tir=smoothstep(.55,.75,dot(-N,-V));c=mix(vec3(.02,.12,.14)*(uAmbUp.g+.3),skyCol(normalize(vec3(-V.x,abs(V.y)+.2,-V.z)))*vec3(.6,.95,1.),tir);al=.92;}
 vec4 o=vec4(fog(c,vW),al);if(vF.w>1.5&&dist>4000.)o.rgb=mix(o.rgb,skyCol(normalize(vec3(-V.x,.012,-V.z))),smoothstep(4000.,7600.,dist));gl_FragColor=o;}`;class sg{px={value:900};group=new Le;falls=[];constructor(t){const e=new Qt({uniforms:xe(),vertexShader:ig,fragmentShader:ng,transparent:!0,side:de,depthWrite:!0}),i=(n,s,r,o)=>{const l=new ue;l.setAttribute("position",new Rt(n,3)),l.setAttribute("aF",new Rt(s,4)),l.setIndex(r);const c=new se(l,e);return c.renderOrder=o,this.group.add(c),c};{const n=[],s=[],r=[],l=[0,900,1300,1700,2100,2800,4200,7900];l.forEach(c=>{for(let h=0;h<72;h++){const f=h/72*6.28318;n.push(Math.cos(f)*c,0,Math.sin(f)*c),s.push(0,0,0,2)}});for(let c=1;c<l.length-1;c++)for(let h=0;h<72;h++){const f=c*72+h,u=c*72+(h+1)%72;r.push(f,u,f+72,u,u+72,f+72)}i(n,s,r,10).frustumCulled=!1}for(const n of t.w.lakes){const s=[n.x,n.level,n.z],r=[0,0,0,0],o=[];for(let l=0;l<64;l++){const c=l/64*6.28318;s.push(n.x+Math.cos(c)*n.rx*1.3,n.level,n.z+Math.sin(c)*n.rz*1.3),r.push(0,0,0,0),o.push(0,1+(l+1)%64,1+l)}i(s,r,o,11)}for(const n of t.w.rivers){const s=[],r=[],o=[],l=n.p.length;for(let c=0;c<l;c++){const h=n.p[Math.max(c-1,0)],f=n.p[Math.min(c+1,l-1)],u=n.p[c],d=Math.hypot(f[0]-h[0],f[1]-h[1])||1,m=(f[0]-h[0])/d,v=(f[1]-h[1])/d,g=u[3]+3.5,p=1.3+Math.min(Math.max(0,(h[2]-f[2])/d)*14,2.2);for(let x=-2;x<=2;x++)s.push(u[0]-v*g*x/2,u[2]+(n.fall<0&&c<4?-.02:.03),u[1]+m*g*x/2),r.push(m*p,v*p,Math.abs(x)/2,1);if(c<l-1&&c!==n.fall-1)for(let x=0;x<4;x++){const M=c*5+x;o.push(M,M+1,M+5,M+1,M+6,M+5)}}if(i(s,r,o,12),n.fall>0){const c=n.p[n.fall-1],h=n.p[n.fall],f=n.p[n.fall-4],u=Math.hypot(c[0]-f[0],c[1]-f[1]);this.falls.push({x:c[0],z:c[1],y0:c[2],y1:h[2],w:c[3]*.62,dx:(c[0]-f[0])/u,dz:(c[1]-f[1])/u})}}for(const n of this.falls)this.waterfall(n,t)}waterfall(t,e){let i=0;for(;i<26&&e.height(t.x+t.dx*i,t.z+t.dz*i)>t.y0-6;)i+=.5;const n=[],s=[],r=[],o=14,l=26;for(let x=0;x<=l;x++)for(let M=0;M<=o;M++){const y=x/l,T=t.y0+.05-(t.y0-t.y1)*Math.max(0,y*1.08-.08)**1.25,b=-3+(i+3.2)*Math.min(1,y*6)+Math.sqrt(y)*3.4,E=M/o*2-1,R=t.w*(1+.28*y)*E,S=(1-E*E)*.9;n.push(t.x+t.dx*(b+S)-t.dz*R,T,t.z+t.dz*(b+S)+t.dx*R),s.push(E,y)}for(let x=0;x<l;x++)for(let M=0;M<o;M++){const y=x*(o+1)+M;r.push(y,y+1,y+o+1,y+1,y+o+2,y+o+1)}const c=new ue;c.setAttribute("position",new Rt(n,3)),c.setAttribute("uv",new Rt(s,2)),c.setIndex(r);const h=new se(c,new Qt({uniforms:xe(),transparent:!0,side:de,depthWrite:!1,vertexShader:"out vec3 vW;out vec2 vU;void main(){vW=position;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:pe+"in vec3 vW;in vec2 vU;void main(){float y=pow(vU.y,.62);vec2 q=vec2(vU.x*7.,y*7.-uTime*1.05);float a=vn(q*vec2(1.6,.8))*.5+vn(q*vec2(4.,1.7)+3.)*.32+vn(q*vec2(11.,3.6))*.22;float ed=smoothstep(1.,.62,abs(vU.x)+(a-.5)*.7);float al=smoothstep(.28,.62,a+.22*(1.-vU.y))*ed;al=max(al,ed*.45);float sh=shadowAt(vW,vec3(0,1,0),1.);vec3 c=mix(vec3(.30,.42,.45),vec3(.92),smoothstep(.38,.75,a))*(uSunCol*sh*.5*(.45+.55*sat(uSun.y))+uAmbUp*.8+uAmbHor*.25);gl_FragColor=vec4(fog(c,vW),al*.93);}"}));h.renderOrder=13,this.group.add(h);const f=t.x+t.dx*(i+4),u=t.z+t.dz*(i+4),d=70,m=new Float32Array(d*3),v=new Float32Array(d*2);for(let x=0;x<d;x++){const M=Math.random()*2-1;m.set([f-t.dz*M*t.w*1.2+t.dx*Math.random()*5,t.y1,u+t.dx*M*t.w*1.2+t.dz*Math.random()*5],x*3),v.set([Math.random(),Math.random()],x*2)}const g=new ue;g.setAttribute("position",new ne(m,3)),g.setAttribute("aS",new ne(v,2));const p=new Pc(g,new Qt({uniforms:xe({uD:{value:new jt(t.dx,t.dz)},uPx:this.px}),transparent:!0,depthWrite:!1,vertexShader:Ei+"in vec2 aS;uniform vec2 uD;uniform float uPx;out float vA;out vec3 vW;out float vR;void main(){float t=fract(uTime*(.09+.1*aS.x)+aS.y);vec3 p=position;p.y+=t*(5.+11.*aS.x);p.xz+=uD*t*9.+vec2(sin(aS.y*40.),cos(aS.x*50.))*t*5.;vA=(1.-t)*smoothstep(0.,.12,t)*.16;vR=aS.x*6.;vW=p;vec4 m=viewMatrix*vec4(p,1.);vA*=smoothstep(1.,6.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*(3.+t*8.)/-m.z,420.);}",fragmentShader:pe+"in float vA,vR;in vec3 vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=vA*(1.-r)*(.5+.9*vn(q*2.+vR+uTime*.2));vec3 c=(uSunCol*.42*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(fog(c,vW),a);}"}));p.renderOrder=14,p.frustumCulled=!1,this.group.add(p)}}class rg{constructor(t,e){this.d=t;const i=(u,d)=>{for(let m=-470;m>-640;m-=.5)if(t.height(u,m)>d)return m;return-541},n=62,s=i(n,t.height(n,i(n,80)+14)+3),r=t.height(n,s+5)+1.5,o=e.x-1,l=i(o,e.y1+5),c=Math.max(r,e.y1+2),h=(u,d,m)=>new P(u,d,m),f=[[h(n,r,s+3.5),2.5],[h(n+6,c,s-14),2.7],[h(98,c+1,s-34),3],[h(126,c+4.2,s-42),9.4],[h(140,c+4.2,s-40),8],[h(165,c+.6,l-30),2.9],[h(o-8,c,l-14),2.8],[h(o,e.y1+2.1,l+2.2),2.6]];for(let u=0;u<f.length-1;u++)this.segs.push({a:f[u][0],b:f[u+1][0],ra:f[u][1],rb:f[u+1][1]});this.mouths=[f[0][0],f[f.length-1][0]],this.room=h(133,c,s-41),this.segs.forEach((u,d)=>{tt.uCaveA.value[d].set(u.a.x,u.a.y,u.a.z,u.ra),tt.uCaveB.value[d].set(u.b.x,u.b.y,u.b.z,u.rb),this.bb.expandByPoint(u.a).expandByPoint(u.b)}),this.bb.expandByScalar(11),this.mouths.forEach((u,d)=>tt.uMouth.value[d].set(u.x,u.y,u.z,1.6)),this.build()}d;segs=[];mouths=[];room;mesh;bb=new Ti;floor=0;inside(t){return this.bb.containsPoint(t)}sdf(t,e,i,n=!0){let s=1e9,r=0;for(const f of this.segs){const u=f.b.x-f.a.x,d=f.b.y-f.a.y,m=f.b.z-f.a.z,v=Math.max(0,Math.min(1,((t-f.a.x)*u+(e-f.a.y)*d+(i-f.a.z)*m)/(u*u+d*d+m*m))),g=f.ra+(f.rb-f.ra)*v,p=Math.hypot(t-f.a.x-u*v,e-f.a.y-d*v,i-f.a.z-m*v)-g,x=1.6,M=Math.max(0,Math.min(1,.5+.5*(s-p)/x));p<s&&(r=f.a.y+d*v-(g>4?g*.62:g*.66)),s=s*(1-M)+p*M-x*M*(1-M)}const o=Math.min(Math.hypot(t-this.mouths[0].x,e-this.mouths[0].y,i-this.mouths[0].z),Math.hypot(t-this.mouths[1].x,e-this.mouths[1].y,i-this.mouths[1].z));n&&s<3&&(s+=(jl(t*.42,e*.42,i*.42,3,9)-.5)*2*Xt(2,7,o));const l=r-e+(n?(jl(t*.5,0,i*.5,2,4)-.5)*.45:0),c=.7,h=Math.max(0,Math.min(1,.5+.5*(l-s)/c));return s*(1-h)+l*h+c*h*(1-h)}build(){const e=this.bb.min,i=Math.ceil((this.bb.max.x-e.x)/.75),n=Math.ceil((this.bb.max.y-e.y)/.75),s=Math.ceil((this.bb.max.z-e.z)/.75),r=new Float32Array(i*n*s),o=(v,g,p)=>(p*n+g)*i+v;for(let v=0;v<s;v++)for(let g=0;g<n;g++)for(let p=0;p<i;p++)r[o(p,g,v)]=this.sdf(e.x+p*.75,e.y+g*.75,e.z+v*.75);const l=new Int32Array(i*n*s).fill(-1),c=[],h=[],f=[],u=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let v=0;v<s-1;v++)for(let g=0;g<n-1;g++)for(let p=0;p<i-1;p++){const x=[0,1,2,3,4,5,6,7].map(H=>r[o(p+(H&1),g+(H>>1&1),v+(H>>2))]);let M=0;for(const H of x)H<0&&M++;if(M===0||M===8)continue;let y=0,T=0,b=0,E=0;for(const[H,W]of u)if(x[H]<0!=x[W]<0){const G=x[H]/(x[H]-x[W]);y+=(H&1)+((W&1)-(H&1))*G,T+=(H>>1&1)+((W>>1&1)-(H>>1&1))*G,b+=(H>>2)+((W>>2)-(H>>2))*G,E++}const R=e.x+(p+y/E)*.75,S=e.y+(g+T/E)*.75,w=e.z+(v+b/E)*.75,D=.3;l[o(p,g,v)]=c.length/3,c.push(R,S,w);const z=[this.sdf(R+D,S,w)-this.sdf(R-D,S,w),this.sdf(R,S+D,w)-this.sdf(R,S-D,w),this.sdf(R,S,w+D)-this.sdf(R,S,w-D)],B=-1/(Math.hypot(z[0],z[1],z[2])||1);h.push(z[0]*B,z[1]*B,z[2]*B)}const d=(v,g,p,x,M)=>{v<0||g<0||p<0||x<0||(M?f.push(v,g,p,v,p,x):f.push(v,p,g,v,x,p))};for(let v=1;v<s-1;v++)for(let g=1;g<n-1;g++)for(let p=1;p<i-1;p++){const x=r[o(p,g,v)]<0;x!==r[o(p+1,g,v)]<0&&d(l[o(p,g,v)],l[o(p,g-1,v)],l[o(p,g-1,v-1)],l[o(p,g,v-1)],x),x!==r[o(p,g+1,v)]<0&&d(l[o(p,g,v)],l[o(p,g,v-1)],l[o(p-1,g,v-1)],l[o(p-1,g,v)],x),x!==r[o(p,g,v+1)]<0&&d(l[o(p,g,v)],l[o(p-1,g,v)],l[o(p-1,g-1,v)],l[o(p,g-1,v)],x)}const m=new ue;m.setAttribute("position",new Rt(c,3)),m.setAttribute("normal",new Rt(h,3)),m.setIndex(f),this.mesh=new se(m,new Qt({side:de,uniforms:xe(),vertexShader:"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:pe+fn+"in vec3 vW,vN;void main(){if(vW.y>H(vW.xz)+.05)discard;vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.22,a,n,h);a*=mix(vec3(.75,.72,.70),vec3(1.05),vn(vW.xz*.2+vW.y*.3));float wet=smoothstep(.45,.8,vn(vW.xz*.15+30.));vec3 M=normalize(N+n*1.1);vec3 c=lit(a*mix(1.,.6,wet),M,normalize(uCam-vW),mix(.85,.3,wet),0.,.5+.5*h,vW,0.);gl_FragColor=vec4(fog(c,vW),1.);}"})),this.d}}const je=14209732,wn=13150344;class ag{constructor(t,e){this.d=t,this.water=new sg(t),this.group.add(this.water.group),this.cave=new rg(t,this.water.falls[0]),this.group.add(this.cave.mesh),this.trees=new eg(t,e),this.group.add(this.trees.group),this.casters.push(...this.trees.casters),this.makeRocks(),this.makeSites(),this.col.seal()}d;group=new Le;casters=[];col=new tc;items=[];places=[];updrafts=[];lights=[];water;cave;trees;rocks=[];rgrid=new Map;flames=[];rockSets=[];rx=1e9;rz=1e9;hitClimb=!0;floes=[];makeRocks(){const t=this.d,e=13,i=Math.floor(4096/e);for(let n=0;n<i;n++)for(let s=0;s<i;s++){const r=(s+Zt(s,n,11))*e-2048,o=(n+Zt(s,n,12))*e-2048,l=t.height(r,o);if(l<-3||l>700)continue;const c=t.normal(r,o),h=1-c[1],f=1-t.normal(r,o,[0,1,0],9)[1],u=Math.hypot((r-150)/370,(o+110)/270),d=.02+.5*Xt(.05,.2,f)*(h<.3?1:.2)+(l<3?.12:0)+(u>.92&&u<1.12?.16:0)+.25*t.mask(r,o,3);if(Zt(s,n,13)>d||t.mask(r,o,1)>.05||h>.5||Object.values(t.w.sites).some(y=>Math.hypot(y[0]-r,y[2]-o)<26)||this.cave.mouths.some(y=>Math.hypot(y.x-r,y.z-o)<11))continue;const m=Zt(s,n,14),v=.25+m*m*m*3.4*(.4+Xt(.02,.2,f)),g={x:r,z:o,r:v,hy:v*(.6+Zt(s,n,15)*.4),y:l-v*.12,yaw:Zt(s,n,16)*6.28,g:Math.floor(Zt(s,n,17)*3)};this.rocks.push(g);const p=Math.floor(r/16)+128,x=Math.floor(o/16)+128,M=p*256+x;(this.rgrid.get(M)??this.rgrid.set(M,[]).get(M)).push(g)}for(let n=0;n<3;n++){const s=Vc(31+n*17),r=new hn;r.index=s.index,r.setAttribute("position",s.getAttribute("position")),r.setAttribute("normal",s.getAttribute("normal"));const o=new ci(new Float32Array(400*8),4);o.setUsage(Fe);const l=new Eu(o.array,8);l.setUsage(Fe),r.setAttribute("aI",new Er(l,4,0)),r.setAttribute("aJ",new Er(l,4,4));const c="in vec4 aI,aJ;out vec3 vW,vN;void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 S=vec3(aI.w,aJ.y,aI.w*.9);vW=R*(position*S)*aJ.z+aI.xyz;vN=normalize(R*(normal/S));gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",h=new se(r,new Qt({uniforms:xe(),vertexShader:c,fragmentShader:pe+fn+"in vec3 vW,vN;void main(){vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.38,a,n,h);float g=H(vW.xz);float ms=smoothstep(.45,.75,N.y*.6+vn(vW.xz*1.7)*.45)*smoothstep(420.,250.,vW.y)*smoothstep(1.5,5.,vW.y);a=mix(a,grassTint(vW.xz)*.75*(.5+h),ms*.85);float up=vW.y-g;a=mix(mix(grassTint(vW.xz)*.5,a,.35),a,smoothstep(-.05,.35,up));if(g<54.&&g>40.)a*=mix(.45,1.,smoothstep(52.05,52.4,vW.y));gl_FragColor=vec4(fog(lit(a,normalize(N+n*.8),normalize(uCam-vW),.85,0.,mix(.45,1.,smoothstep(-.1,.6,up))*(.5+.5*h),vW,0.),vW),1.);}"}));h.frustumCulled=!1,h.userData.depth=new Qt({vertexShader:c,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.group.add(h),this.casters.push(h),this.rockSets.push({g:r,a:l,m:h})}}updateRocks(t){if(Math.hypot(t.x-this.rx,t.z-this.rz)<6)return;this.rx=t.x,this.rz=t.z;const e=[0,0,0],i=210;for(let n=Math.floor((t.x-i)/16);n<=(t.x+i)/16;n++)for(let s=Math.floor((t.z-i)/16);s<=(t.z+i)/16;s++)for(const r of this.rgrid.get((n+128)*256+s+128)??[]){const o=Math.hypot(r.x-t.x,r.z-t.z),l=45+r.r*95;if(o>l||e[r.g]>=400)continue;const c=this.rockSets[r.g].a.array,h=e[r.g]++*8;c[h]=r.x,c[h+1]=r.y,c[h+2]=r.z,c[h+3]=r.r,c[h+4]=r.yaw,c[h+5]=r.hy,c[h+6]=Xt(l,l*.85,o),c[h+7]=0}this.rockSets.forEach((n,s)=>{n.g.instanceCount=e[s],n.m.visible=e[s]>0,n.a.needsUpdate=!0})}makeSites(){const t=this.d,e=t.w.sites,i=()=>new wi(this.col.all),n=(h,f,u)=>{const d=h.mesh();d.geometry.computeBoundingSphere(),this.group.add(d),this.casters.push(d),d.userData.far=Math.hypot(f,u)};{const[h,f,u]=e.ruins,d=i();for(let m=-3;m<=3;m++)for(let v=-3;v<=3;v++)Zt(m,v,3)>.13&&d.box(h+m*4,f-.12+Zt(m,v,4)*.12,u+v*4,3.9,.7,3.9,(Zt(m,v)-.5)*.05,{col:je});for(let m=0;m<14;m++){const v=m/14*6.283,g=19,p=h+Math.cos(v)*g,x=u+Math.sin(v)*g,M=t.height(p,x),y=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][m];d.box(p,M+.35,x,2.5,1.1,2.5,v,{col:je}),d.cyl(p,M+.9+y/2,x,.88,.74,y,{col:je,flute:.07,sides:32,broken:y<9}),y===9&&d.box(p,M+10.2,x,2.3,.7,2.3,v,{col:je});const T=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][(m+1)%14];if(y===9&&T===9){const b=v+Math.PI/14,E=g*Math.cos(Math.PI/14);d.box(h+Math.cos(b)*E,M+11.1,u+Math.sin(b)*E,1.7,1.15,8.7,-b,{col:je})}}d.box(h,f+.5,u,11,1,11,0,{col:je}),d.box(h,f+1.4,u,9,.9,9,0,{col:je}),d.box(h,f+9.5,u,6,15.6,6,0,{col:je,wear:.16});for(let m=0;m<4;m++){const v=m*Math.PI/2+Math.PI/4;d.box(h+Math.cos(v)*4.2,f+8.6,u+Math.sin(v)*4.2,1.3,14,1.3,v,{col:je})}d.box(h,f+17.6,u,8.2,.9,8.2,0,{col:je,wear:.1});for(let m=0;m<4;m++){const v=m*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(v)*4.6,f+20.1,u+Math.sin(v)*4.6,.36,.3,4.2,{col:je})}d.box(h,f+22.6,u,7.8,.7,7.8,0,{col:je}),d.box(h,f+23.3,u,5,.8,5,0,{col:je});for(let m=0;m<10;m++){const v=Zt(m,5)*6.28,g=8+Zt(m,6)*18,p=h+Math.cos(v)*g,x=u+Math.sin(v)*g;m<6?d.cyl(p,t.height(p,x)+.55,x,.78,.76,1.3+Zt(m,7)*2.4,{col:je,rx:1.45,yaw:Zt(m,8)*6,flute:.07,sides:32}):d.box(p,t.height(p,x)+.35,x,1.8,1,1.4,v,{col:je,rx:.25})}n(d,h,u),this.beacon("beacon_ruins",h,f+18.05,u,"風の石碑","「風を読む者よ、高みより翔べ。翼は風をはらみ、谷を越える。」"),this.place("ruins","風詠みの遺跡",h,u,60,"⛩")}{const[h,f,u]=e.camp,d=i();for(let v=0;v<9;v++){const g=v/9*6.283;d.box(h+Math.cos(g)*.85,f+.1,u+Math.sin(g)*.85,.42,.34,.3,-g,{col:10131088,solid:!1})}for(let v=0;v<5;v++)d.cyl(h+Math.cos(v*1.26)*.22,f+.28,u+Math.sin(v*1.26)*.22,.08,.05,.9,{col:6968904,layer:6,solid:!1,rx:.75,yaw:v*1.26+2});const m=(v,g,p,x)=>{const M=Math.cos(p),y=Math.sin(p),T=t.height(v,g),b=3.2,E=1.45,R=2.1,S=Math.atan2(E,R);for(const w of[-1,1]){const D=w*E/2;d.box(v+D*M,T+R/2,g-D*y,.05,Math.hypot(E,R)+.25,b,p,{col:x,layer:7,rz:w*S,solid:!1,wear:0})}for(const w of[-1,1])d.cyl(v+y*w*(b/2+.05),T+1.15,g+M*w*(b/2+.05),.05,.045,2.4,{layer:6,col:wn,solid:!1});this.col.all.push({x:v,y:T+.8,z:g,hx:.9,hy:.8,hz:b/2,c:M,s:y,kind:0,climb:!1})};m(h-5,u-3.2,.9,10254926),m(h-4,u+4.6,2.3,5991792),d.cyl(h+2.2,f+.24,u+1.2,.26,.24,2,{layer:6,col:wn,rx:1.5708,yaw:.5,solid:!1}),d.cyl(h+1,f+.24,u-2.4,.25,.24,1.8,{layer:6,col:wn,rx:1.5708,yaw:1.9,solid:!1});for(let v=0;v<3;v++)d.box(h+4.6+v%2*.85,f+.38+(v===2?.72:0),u-3-v%2*.1,.75,.72,.75,v*.4,{layer:6,col:wn});n(d,h,u),this.fire(h,f+.25,u,1),this.place("camp","旅人の野営地",h,u,34,"⛺"),this.updrafts.push({x:h,y:f,z:u,r:3,h:26}),this.items.push({id:"sign_camp",kind:"sign",pos:new P(h+2.2,f+.5,u+1.2),label:"旅人の手記",text:"「北の滝の裏には、光る石の眠る洞がある。崖沿いの西の入口からなら、濡れずに入れるはずだ。」"})}{const[h,f,u]=e.shrine,d=i();d.box(h,f,u,9,.7,9,.3,{col:12107178}),d.box(h,f+.6,u,6.6,.7,6.6,.3,{col:12107178});for(let m=0;m<4;m++){const v=.3+m*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(-v)*3.6,f+3.1,u+Math.sin(-v)*3.6,.42,.36,4.5,{col:12107178,sides:16})}d.box(h,f+5.7,u,7,.6,7,.3,{col:12107178}),d.box(h,f+6.3,u,5,.7,5,.3,{col:12107178}),d.box(h,f+6.95,u,3,.7,3,.3,{col:12107178}),d.box(h,f+1.4,u,1.4,1.1,1.4,.3,{col:12107178}),n(d,h,u),this.crystal("crystal_shrine",h,f+2.6,u),this.place("shrine","深緑の森の祠",h,u,40,"⛩")}{const[h,f,u]=e.stones,d=i();for(let m=0;m<9;m++){const v=m/9*6.283,g=h+Math.cos(v)*12,p=u+Math.sin(v)*12,x=3.6+Zt(m,1)*2.4;if(d.box(g,t.height(g,p)+x/2-.3,p,1.7,x,1,-v+Math.PI/2,{col:11184028,wear:.3,rx:(Zt(m,2)-.5)*.12}),m%3===0){const M=v+.35,y=h+Math.cos(M)*11.3,T=u+Math.sin(M)*11.3;d.box(y,t.height(y,T)+6.1,T,8.4,.9,1.2,-M+Math.PI/2,{col:11184028,wear:.25})}}n(d,h,u),this.place("stones","巨石の輪",h,u,40,"◎")}{const[h,f,u]=e.summit,d=i();for(let m=0;m<7;m++)d.box(h+4,f+.2+m*.42,u,1.7-m*.2,.44,1.5-m*.17,m*.7,{col:13158600,wear:.15});n(d,h,u),this.place("summit","白冠峰",h,u,60,"▲"),this.beacon("beacon_summit",h,f,u-3,"頂の石碑","「ここより見ゆるもの、すべて汝が歩める大地なり。」")}{const h=t.w.rivers[1].p,f=h.reduce((T,b)=>Math.hypot(b[0]-590,b[1]-122)<Math.hypot(T[0]-590,T[1]-122)?b:T),u=h.indexOf(f),d=h[u+1],m=Math.atan2(d[0]-f[0],d[1]-f[1]),v=Math.cos(m),g=Math.sin(m),p=i(),x=34,M=Math.max(t.height(f[0]+v*17,f[1]-g*17),t.height(f[0]-v*17,f[1]+g*17),f[2]+1.5)+.05,y=34;for(let T=0;T<y;T++){const b=((T+.5)/y-.5)*x,E=M+1.1*(1-(b/17)**2);p.box(f[0]+v*b,E,f[1]-g*b,.94,.16,3.2,m,{layer:6,col:wn,rz:-2.2*b/289,wear:.02})}for(const T of[-1,1])for(let b=0;b<=8;b++){const E=(b/8-.5)*x,R=M+1.1*(1-(E/17)**2),S=f[0]+v*E+g*T*1.5,w=f[1]-g*E+v*T*1.5;if(p.cyl(S,R-.9,w,.13,.12,4,{layer:6,col:wn,sides:10}),b<8){const D=E+x/16,z=M+1.1*(1-(D/17)**2);p.box(f[0]+v*D+g*T*1.5,z+.95,f[1]-g*D+v*T*1.5,x/8,.12,.1,m,{layer:6,col:wn,rz:-2.2*D/289,wear:.02})}}n(p,f[0],f[1]),this.place("bridge","東風橋",f[0],f[1],30,"═")}const s=(h,f)=>t.height(h,f),r=this.cave.room;this.chest("chest_cave",r.x+4,this.floor(r.x+4,r.y+2,r.z-3),r.z-3,2.6,"木の実×3・欠片×8"),this.crystal("crystal_cave",r.x-4,this.floor(r.x-4,r.y+2,r.z-2)+1.3,r.z-2),this.place("cave","滝裏の洞",this.cave.mouths[0].x,this.cave.mouths[0].z,18,"◗");const o=e.ruins,l=e.stones,c=e.summit;this.chest("chest_ruins",o[0]+8,o[1]+.25,o[2]+5,.6,"木の実×3・欠片×6"),this.crystal("crystal_tower",o[0],o[1]+25,o[2]),this.chest("chest_stones",l[0],s(l[0],l[2]),l[2],1,"木の実×3・欠片×8"),this.crystal("crystal_summit",c[0],c[1]+1.4,c[2]+2),this.chest("chest_north",e.northfield[0],s(e.northfield[0],e.northfield[2]),e.northfield[2],.2,"木の実×3・欠片×6");for(const[h,f,u]of[[0,338,-905],[1,-470,-760],[2,1210,1050],[3,-1130,420],[4,520,905]])this.chest("chest_f"+h,f,s(f,u),u,h*1.3,"木の実×2・欠片×10");for(const[h,f,u]of[[0,150,-640],[1,1020,-40],[2,-640,-340]])this.crystal("crystal_f"+h,f+14,s(f+14,u)+1.4,u);for(let h=0,f=0;h<900&&f<90;h++){const u=(Zt(h,1,70)-.5)*2600,d=(Zt(h,2,70)-.42)*2300,m=s(u,d);m<54||m>210||t.normal(u,d)[1]<.93||t.mask(u,d,1)>.02||t.water(u,d)>-1e8||(f++,this.fruit("fruit_"+h,u,m,d))}this.fruit("fruit_s1",-31,s(-31,632),632),this.fruit("fruit_s2",-52,s(-52,610),610);for(const[h,f,u,d]of[[-3,1,-6,5822719],[6,1.4,5,5822719],[-8,.8,3,8035583]]){const m=this.floor(r.x+h,r.y+2,r.z+u),v=i();for(let p=0;p<6;p++)v.cyl(r.x+h+(Zt(p,h)-.5)*1.3,m+.45,r.z+u+(Zt(p,u)-.5)*1.3,.16+Zt(p,3)*.08,.02,1.1+Zt(p,4)*1.1,{col:d,layer:8,emit:1,sides:6,solid:!1,rx:(Zt(p,5)-.5)*.9,yaw:Zt(p,6)*6});const g=v.mesh();this.group.add(g),this.lights.push({p:new P(r.x+h,m+1.5,r.z+u),r:15,c:new Nt(d).multiplyScalar(3.2*f),f:0})}this.place("lake","ルミナ湖",150,-110,330,"≈"),this.place("spawn","はじまりの丘",e.spawn[0],e.spawn[2],40,"⚑"),this.place("falls","白銀の滝",this.water.falls[0].x,this.water.falls[0].z+25,45,"⇊"),this.updrafts.push({x:o[0]-6,y:o[1],z:o[2]+9,r:4,h:42})}floor(t,e,i){return this.down(t,e,i,30)??this.d.height(t,i)}place(t,e,i,n,s,r){this.places.push({id:t,name:e,x:i,z:n,r:s,icon:r})}chest(t,e,i,n,s,r){const o=new wi(this.col.all),l=new Le,c=12159578,h=13215056;for(let m=0;m<4;m++)o.box(0,.12+m*.125,0,.98,.12,.6,0,{layer:6,col:c,solid:!1,wear:.012});for(const m of[-.42,0,.42])o.box(m,.3,0,.09,.56,.64,0,{layer:8,col:h,solid:!1,wear:.01});const f=o.mesh(),u=new wi([]);for(let m=0;m<5;m++){const v=(m+.5)/5*Math.PI;u.box(0,Math.sin(v)*.21,.3-Math.cos(v)*.29-0,.98,.05,.21,0,{layer:6,col:c,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.01});for(const g of[-.42,0,.42])u.box(g,Math.sin(v)*.225,.3-Math.cos(v)*.305,.09,.05,.215,0,{layer:8,col:h,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.008})}u.box(0,0,.62,.16,.2,.05,0,{layer:8,col:h,solid:!1,wear:.01});const d=u.mesh();d.position.set(0,.58,-.3),d.name="lid",l.add(f,d),l.position.set(e,i,n),l.rotation.y=s,l.updateMatrixWorld(!0),this.group.add(l),this.casters.push(f,d),this.col.all.push({x:e,y:i+.4,z:n,hx:.5,hy:.42,hz:.32,c:Math.cos(s),s:Math.sin(s),kind:0,climb:!1}),this.items.push({id:t,kind:"chest",pos:new P(e,i+.5,n),label:"宝箱を開ける",loot:r,obj:l})}crystal(t,e,i,n){const s=new wi([]);s.cyl(0,.28,0,.2,0,.56,{layer:8,col:7663816,emit:1,sides:6}),s.cyl(0,-.2,0,0,.2,.4,{layer:8,col:7663816,emit:1,sides:6});const r=s.mesh();r.position.set(e,i,n),this.group.add(r),this.items.push({id:t,kind:"crystal",pos:r.position.clone(),label:"風晶石に触れる",obj:r}),this.lights.push({p:r.position.clone(),r:7,c:new Nt(.5,1.7,1.3),f:0})}fruitGeo;fruit(t,e,i,n){if(!this.fruitGeo){const r=new wi([]),o=(l,c)=>Zt(l,c,88);for(let l=0;l<46;l++){const c=o(l,1)*6.28,h=.1+o(l,2)*.34,f=.1+o(l,3)*.5;r.box(Math.cos(c)*h,f,Math.sin(c)*h,.17,.012,.09,-c,{layer:7,col:l%3?4155940:5734444,solid:!1,wear:0,rz:.35-o(l,4)})}for(let l=0;l<9;l++){const c=l*2.4,h=.16+o(l,6)*.2,f=.22+o(l,7)*.32;r.cyl(Math.cos(c)*h,f,Math.sin(c)*h,.022,.038,.05,{layer:7,col:14692380,solid:!1,sides:10,emit:0}),r.cyl(Math.cos(c)*h,f+.036,Math.sin(c)*h,.038,.018,.03,{layer:7,col:14692380,solid:!1,sides:10})}this.fruitGeo=r.mesh()}const s=new se(this.fruitGeo.geometry,this.fruitGeo.material);s.position.set(e,i,n),s.rotation.y=e,s.userData.near=90,this.group.add(s),this.items.push({id:t,kind:"fruit",pos:new P(e,i+.4,n),label:"木の実を摘む",obj:s})}beacon(t,e,i,n,s,r){const o=new wi(this.col.all);o.box(e,i+.75,n,.85,1.5,.3,.4,{col:11843248,wear:.05}),o.box(e,i+.1,n,1.2,.25,.7,.4,{col:11843248});const l=o.mesh();this.group.add(l),this.casters.push(l),this.items.push({id:t,kind:"beacon",pos:new P(e,i+.9,n),label:s,text:r})}fire(t,e,i,n){const s=new hs(1.5*n,2*n),r=new se(s,new Qt({uniforms:xe(),transparent:!0,depthWrite:!1,blending:Li,side:de,vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:pe+"in vec2 vU;void main(){vec2 u=vec2(vU.x*2.-1.,vU.y);float n=vn(vec2(u.x*2.6,u.y*3.-uTime*2.8))*.6+vn(vec2(u.x*6.,u.y*6.-uTime*4.6))*.4;float w=mix(.62,.05,pow(u.y,.8));float f=smoothstep(w,w*.15,abs(u.x+(n-.5)*.55*u.y))*smoothstep(1.,.25,u.y+n*.42)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.6,.22,.02),vec3(3.,1.5,.35),smoothstep(.25,.95,f*(1.3-u.y)));gl_FragColor=vec4(c*f*2.2,1.);}"}));r.position.set(t,e+.9*n,i),r.renderOrder=15,this.group.add(r),this.flames.push(r),this.lights.push({p:new P(t,e+.9,i),r:16,c:new Nt(5.2,2.1,.6),f:1})}setDone(t,e=!1){if(t.done=!0,t.kind==="crystal"||t.kind==="fruit"){t.obj&&(t.obj.visible=!1);const i=this.lights.findIndex(n=>n.p.equals(t.pos));t.kind==="crystal"&&i>=0&&this.lights.splice(i,1)}t.kind==="chest"&&e&&(t.obj.getObjectByName("lid").rotation.x=-1.9)}view;update(t,e,i){this.trees.update(t,!1,this.view),this.updateRocks(t);for(const s of this.flames)s.rotation.y=Math.atan2(t.x-s.position.x,t.z-s.position.z);for(const s of this.items){if(s.obj&&!s.done){const r=s.obj.position.distanceTo(t);s.obj.visible=r<(s.obj.userData.near??420),s.kind==="crystal"&&(s.obj.rotation.y=e*.9,s.obj.position.y=s.pos.y+Math.sin(e*1.6)*.09)}if(s.done&&s.kind==="chest"){const r=s.obj.getObjectByName("lid");r.rotation.x+=(-1.9-r.rotation.x)*Math.min(1,i*5)}}const n=this.lights.map(s=>({l:s,d:s.p.distanceToSquared(t)})).sort((s,r)=>s.d-r.d);for(let s=0;s<4;s++){const r=n[s]?.l;if(!r){tt.uPL.value[s].set(0,-999,0,1);continue}tt.uPL.value[s].set(r.p.x,r.p.y,r.p.z,r.r),tt.uPLC.value[s].copy(r.c).multiplyScalar(r.f?.8+.2*Math.sin(e*11)*Math.sin(e*7.3)+.12*Math.sin(e*23):1)}}nn=[0,1,0];solid(t,e,i,n){const s=this.d.height(t,i),r=this.d.normal(t,i,this.nn);let o=(e-s)*r[1];this.hitClimb=!0,(n?this.cave.inside(n):this.cave.inside(og.set(t,e,i)))&&(o=Math.max(o,-this.cave.sdf(t,e,i,!0)));for(const h of this.col.at(t,i)??[]){const f=tc.dist(h,t,e,i);f<o&&(o=f,this.hitClimb=h.climb)}for(const h of this.floes){const f=Math.hypot(t-h.x,i-h.z)-h.r*h.k*.95,u=Math.abs(e-h.y+.25)-.25,d=f>0&&u>0?Math.hypot(f,u):Math.max(f,u);d<o&&(o=d,this.hitClimb=!1)}const l=Math.floor(t/16)+128,c=Math.floor(i/16)+128;for(let h=-1;h<2;h++)for(let f=-1;f<2;f++)for(const u of this.rgrid.get((l+h)*256+c+f)??[]){if(u.r<.5)continue;const d=u.hy*.78,m=(t-u.x)/(u.r*.9),v=(e-u.y)/d,g=(i-u.z)/(u.r*.9),p=Math.sqrt(m*m+v*v+g*g),x=(p-1)*Math.min(u.r*.9,d);x<o&&(o=x,this.hitClimb=!0)}return this.trees.near(t,i,h=>{if(e>h.y+6*h.s)return;const f=Math.hypot(t-h.x,i-h.z)-h.r;f<o&&(o=f,this.hitClimb=!1)}),o}grad(t,e,i,n,s=.12){return n.set(this.solid(t+s,e,i)-this.solid(t-s,e,i),this.solid(t,e+s,i)-this.solid(t,e-s,i),this.solid(t,e,i+s)-this.solid(t,e,i-s)).normalize()}down(t,e,i,n){let s=0;for(let r=0;r<48;r++){const o=this.solid(t,e-s,i);if(o<.012)return r===0&&o<-.05?null:e-s;if(s+=Math.max(o*.92,.008),s>n)return null}return e-s}ray(t,e,i,n){let s=.1;for(let r=0;r<40&&s<i;r++){const o=this.solid(t.x+e.x*s,t.y+e.y*s,t.z+e.z*s)-n;if(o<.02)return s;s+=Math.max(o*.85,.05)}return i}}const og=new P,qi=a=>document.querySelector(a),Gi=(a,t)=>{qi("#load .bar i").style.width=a*100+"%",t&&(qi("#load p").textContent=t)},ts=new Map,ii=(a,t)=>{try{t()}catch(e){ts.has(a)||(ts.set(a,e instanceof Error?e.message:String(e)),console.error(a,e))}},lg=(a,t)=>new Proxy(t,{get:(e,i)=>{const n=Reflect.get(e,i);return typeof n=="function"?(...s)=>{let r;return ii(a,()=>{r=n.apply(e,s)}),r}:n}}),Zn=()=>new Promise(a=>setTimeout(a,0)),cc=["完走","銅","銀","金"];$m();async function cg(){const a=qi("#gl"),t=dm(),e=lg("音",new hm);e.volume(t.vol);const i=new Cm(a);if(!i.r.capabilities.isWebGL2)throw new Error("この端末のブラウザは WebGL2 に対応していません");Gi(.05,"大地を広げています");const n=await Vo.load(Gi);Gi(.45),await Zn();const s=new vm(n);await Rm(i.r,Fr),Gi(.6,"森を育てています"),await Zn();const r=new ag(n,i.r);Gi(.78,"空を描いています"),await Zn();const o=await Wo.load(),l=new wm(r,o),c=new fm(i.cam,r),h=new Sm(n),f=new bm(r),u=new Dm(i.r),d=new gm,m=new Jm,v=new Rr;i.scene.add(s.mesh,r.group,h.group,o.root,o.cape,f.group,v.mesh,u.dome);const g=[...r.casters,...o.casters],p=new qm(r,g),x=new Ym(r,g);i.scene.add(p.group,x.group);for(const _ of u.prewarm())Gi(.78+_*.17),await Zn();const M=()=>{try{const _=localStorage.getItem("aether.tier");return _&&Yi[_]?_:null}catch{return null}};let y=!1,T=0,b=2,E=0,R=0,S=0,w=0,D=0,z=0,B=0,H=1,W=0,G="mid",J=0,q=0,ot=0,dt=0,yt=null,Wt=null,me=0,oe=!1,he=0,K=0,Q=0;const ft=new Set,St={d:0,look:0,dash:0,glide:0,climb:0,jump:0,el:0};let Jt=(()=>{const _=navigator.deviceMemory??4,C=navigator.hardwareConcurrency??4,L=i.r.getContext(),k=L.getExtension("WEBGL_debug_renderer_info"),F=k?String(L.getParameter(k.UNMASKED_RENDERER_WEBGL)):"";return/SwiftShader|llvmpipe|Mali-[4T]|Adreno \(TM\) [345]|PowerVR/i.test(F)?"low":/Apple|Adreno \(TM\) [78]|Immortalis|RTX|Radeon/i.test(F)&&C>=4?/Apple/i.test(F)?"mid":"high":_>=4&&C>=6?"mid":"low"})();{const _=M();_&&(Jt=_)}const Re=new URLSearchParams(location.search).get("tier");Re&&Yi[Re]&&(t.tier=Re);const U=()=>{G=t.tier==="auto"?Jt:t.tier,i.tier=G;const _=Yi[G];s.lodScale=_.lod,r.trees.lod=_.tree,h.density=_.grass,h.range=_.range,c.auto=t.autoCam,e.volume(t.vol),_e()},_e=()=>{const _=innerWidth,C=innerHeight;i.resize(_,C),r.water.px.value=i.ih*1.15,f.px.value=i.ih*.5/Math.tan(i.cam.fov*Math.PI/360)};addEventListener("resize",_e);const Vt=()=>({v:1,at:Date.now(),pos:(l.state==="ground"?l.pos:l.safe).toArray(),yaw:l.yaw,hp:Math.max(1,l.hp),maxSt:l.maxSt,crystals:T,fruits:b,done:r.items.filter(_=>_.done).map(_=>_.id),places:[...ft],hour:u.hour,fog:d.encode(),step:D,play:E,pin:j.pin,rpg:{lv:V.lv,xp:V.xp,shards:V.shards,sword:V.sword,gauge:V.gauge,kills:V.kills,open:p.lamps.filter(_=>_.open).map(_=>_.id),lit:p.lamps.filter(_=>_.lit).map(_=>_.id),king:V.kingDown,best:Object.fromEntries(x.courses.map(_=>[_.id,_.best]))},wx:m.save(),el:{cur:V.el.cur,seen:[...V.seen]}}),Dt=()=>{y&&l.state!=="down"&&Mo("auto",Vt())},Mt=()=>{for(const _ of r.items)_.done&&location.reload()},ge=_=>{if(_){l.maxSt=_.maxSt,l.st=_.maxSt,l.hp=_.hp,T=_.crystals,b=_.fruits;const C=new Set(_.done);for(const k of r.items)C.has(k.id)&&r.setDone(k,!0);ft.clear(),_.places.forEach(k=>ft.add(k)),u.hour=_.hour,d.decode(_.fog),D=_.step,E=_.play,j.pin=_.pin;const L=_.rpg;if(L){Object.assign(V,{lv:L.lv,xp:L.xp,shards:L.shards,sword:L.sword,gauge:L.gauge,kills:L.kills,kingDown:L.king});for(const k of p.lamps)k.open=L.open.includes(k.id),L.lit.includes(k.id)&&p.light(k);for(const k of V.groups)k.lamp&&p.lamp(k.lamp).open&&(k.cleared=!0);for(const k of x.courses)k.best=L.best[k.id]??0}else D>=6&&(D=Math.min(10,D+1));V.bonus=p.lit*15,V.kingOpen=p.lit===3,V.refit(),l.hp=Math.min(_.hp,l.maxHp),l.spawn(_.pos[0],_.pos[1]+.05,_.pos[2],_.yaw)}else{const[C,L]=n.w.spawn;l.spawn(C,n.height(C,L),L,Math.PI),l.hp=100,l.maxSt=l.st=100,u.hour=8.2,D=0}_&&!_.wx&&_.step>=7&&D++,m.load(_?.wx),V.el.cur=_?.el&&Be[_.el.cur]?_.el.cur:"wind",V.el.paint(),V.seen.clear(),_?.el?.seen?.forEach(C=>V.seen.add(C)),V.refit(),V.clear(),j.known=ft,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),y=!0,j.show(!0),j.player=l,e.start(),H=0,ut(0),u.redraw()};let V;const j=new Zm(r,d,{settings:t,onSettings:U,onSave:()=>Mo("manual",Vt()),onLoad:_=>{sessionStorage.setItem("aether.load",_),location.reload()},rescue:()=>ct(),movie:()=>{const _=u.hour;A();const C=ie.onEnd;ie.onEnd=()=>{C(),ie.onEnd=C,u.hour=_}},slot:Cr,onTitle:()=>{Dt(),location.reload()},pause:_=>{_&&Dt()},sound:_=>e.sfx(_),stats:()=>`版 12-26 17:06　${he} fps / ${i.stats.calls} 描画 / ${(i.stats.tris/1e3).toFixed(0)}k 三角形 / 解像度 ${i.iw}×${i.ih} → ${a.width}×${a.height}`,tierName:()=>Yi[G].label});j.cam=i.cam,V=new Wm(r,l,c,f,e,j,g),i.scene.add(V.group),j.extra=()=>[["レベル",`次のレベルまで ${V.need-V.xp}`,`${V.lv}`],["攻撃力",`剣の強化 +${V.sword}（野営地の金床で鍛える）`,V.atk.toFixed(0)],["風の欠片","敵や宝箱から手に入る。剣を鍛えるのに使う",`${V.shards}`],["風の灯","守り手を倒してともす。体力上限が 15 増える",`${p.lit} / 3`],...x.courses.map(_=>[`風の試練：${_.name}`,`金 ${_.time[0]}秒　銀 ${_.time[1]}秒　銅 ${_.time[2]}秒`,_.best?`${cc[x.medal(_)]} ${_.best.toFixed(1)}秒`:"未挑戦"]),["いまの天気","雨の日は岩が滑り、雷が伝わりやすい。風下へ滑空すると遠くまで届く",`${m.label(l.pos.y)}　${Math.round(m.temp)}℃`],[`宿した属性：${Be[V.el.cur].n}`,Be[V.el.cur].tip,Be[V.el.cur].skill],...["kure","kazakiri","bannin"].map(_=>{const C=As(_)[0],L=V.seen.has(`${_}:${C}`);return[`弱点：${Go[_].name}`,L?"":"属性を変えて攻撃すると見つかる",L?Be[C].n:"？"]}),["弱点：石の王 ガルド","段階ごとに変わる",[1,2,3].map(_=>{const C=As("king",_)[0];return V.seen.has(`king${_}:${C}`)?Be[C].n:"？"}).join("・")]],j.counts=()=>{const _=r.items.filter(C=>C.kind==="chest");return{crystals:T,chests:[_.filter(C=>C.done).length,_.length],places:[ft.size,r.places.length],play:E}},U();const be=_=>{const C=r.places.find(L=>L.id===_);return[C.x,C.z]},ie=new Xm(n),I=qi("#film"),A=()=>{ie.film(),document.body.classList.add("cine")};r.view=i.cam,ie.onCut=_=>{i.dissolve(1.1),_!==void 0&&(u.hour=_,i.enabled&&ie.on&&G!=="low"&&u.redraw())},ie.onText=_=>{I.querySelector("p").textContent=_??"",I.classList.remove("on"),I.offsetWidth,_&&I.classList.add("on")},ie.onEnd=()=>document.body.classList.remove("cine");for(const _ of["pointerdown","keydown"])addEventListener(_,()=>ie.skip(),!0);const O=[{t:"目覚めの丘",d:matchMedia("(pointer:coarse)").matches?"画面の左側をなぞると歩ける。大きく倒すと走る":"画面の左側をドラッグ、または W A S D キーで歩ける",ok:()=>St.d>14},{t:"目覚めの丘",d:"右側をなぞって、あたりを見渡そう",ok:()=>St.look>2.2},{t:"目覚めの丘",d:"ジャンプしてみよう",ok:()=>St.jump>0},{t:"目覚めの丘",d:"ダッシュを押しながら走ろう。円の外まで倒してもよい",ok:()=>St.dash>1.4},{t:"風の翼",d:"丘から跳び、空中で「滑空」を押そう",ok:()=>St.glide>1.5},{t:"野営地の煙",d:"湖の手前にある旅人の野営地へ。火の上には上昇気流がある",ok:()=>ft.has("camp"),goal:be("camp")},{t:"剣の心得",d:"野営地の南西に石くれがいる。「攻撃」で斬り、赤く光ったら「回避」か「防御」",ok:()=>V.kills>0,goal:[-60,212]},{t:"四つの理",d:"「風」のボタンで、剣に宿す力を炎・氷・雷へ変えられる",ok:()=>St.el>0},{t:"滝裏の洞",d:"北の崖下、滝の西にある入口を探そう",ok:()=>ft.has("cave"),goal:be("cave")},{t:"崖の上へ",d:"壁へ進み続けると登れる。スタミナに気をつけて",ok:()=>St.climb>7},{t:"風詠みの遺跡",d:"東の台地にある遺跡の塔に登ろう",ok:()=>r.items.some(_=>_.id==="crystal_tower"&&_.done),goal:be("ruins")},{t:"風の灯",d:"島の三か所に立つ光の柱へ。守り手を倒し、灯をともそう",ok:()=>p.lit===3,goal:()=>p.next(l.pos)},{t:"石の王",d:"北の崖下、赤い光の柱のもとで石の王が目覚めた",ok:()=>V.kingDown,goal:[Ii.x,Ii.z]},{t:"白冠峰",d:"北の主峰の頂から、世界を見渡そう",ok:()=>ft.has("summit"),goal:be("summit")}],$=_=>{if(_.kind==="lamp"){const C=p.lamp(_.id.slice(5));return C.lit?"石碑を読む":C.open?"風の灯をともす":"封じられた灯を調べる"}return _.kind==="forge"?V.sword>=5?"剣は鍛えきった":`剣を鍛える（欠片 ${V.shards} / ${V.forgeCost}）`:_.kind==="trial"&&x.cur?"試練をやめる":_.label};V.onClear=_=>{const C=_.lamp&&p.lamp(_.lamp);C&&!C.open&&(C.open=!0,e.sfx("ready"),j.toast(`${C.name}の封印が解けた。灯をともそう`),oe=!0)},V.onDrop=()=>{b++,j.toast("木の実を拾った")},V.onKing=_=>{if(_==="wake"){j.arrive("石の王 ガルド","風を喰らい、大地を縛るもの");return}oe=!0,setTimeout(()=>{e.sfx("lamp"),j.arrive("風は還った","アステリアに、ふたたび風が吹く"),j.read("石の王のささやき","「……風が、還ってゆく。旅人よ、この島の外にも、縛られた大地がある。頂に立ち、その目で確かめよ。」")},2600)},x.on=(_,C)=>{if(_==="start")e.sfx("ready"),j.arrive(C.name,"光の輪をくぐり抜けよ");else if(_==="ring")e.sfx("ring");else if(_==="miss")j.toast("輪をひとつ逃した　+4秒");else if(_==="fail")e.sfx("fail"),j.toast("試練は終わった。石碑からもう一度挑める");else{const L=x.medal(C),k=x.medal(C,x.t),F=!C.best;(F||x.t<C.best)&&(C.best=x.t);const Y=(F?6:0)+Math.max(0,k-L)*6;V.shards+=Y,F&&V.gainXp(40),e.sfx("levelup"),j.arrive(`${cc[k]}　${x.t.toFixed(1)}秒`,Y?`風の欠片を ${Y} 個手に入れた`:`最高記録 ${C.best.toFixed(1)}秒`),oe=!0}};const et=_=>{if(_.kind==="lamp"){const C=p.lamp(_.id.slice(5));if(C.lit){j.read(C.name,C.text),e.sfx("ui");return}if(!C.open){j.read(C.name,"灯は石の力に封じられている。守り手をすべて倒せば、封印は解ける。"),e.sfx("ui");return}l.face(_.pos),l.state==="ground"&&l.gather(),p.light(C),V.bonus=p.lit*15,V.refit(),l.hp=l.maxHp,e.sfx("lamp"),c.shake=.8,ie.orbit(_.pos,c.yaw),j.arrive(`${C.name}がともった`,p.lit<3?`体力上限が増えた　残り ${3-p.lit}`:"北の崖下で、何かが目を覚ました"),V.gainXp(60),V.kingOpen=p.lit===3,f.emit(_.pos.x,_.pos.y+1.4,_.pos.z,50,{v:5,up:7,size:.12,a:1,life:1.6,col:[.6,2.6,2],kind:2}),oe=!0;return}if(_.kind==="forge"){V.forge()?(l.face(_.pos),l.state==="ground"&&l.gather(),f.emit(_.pos.x,_.pos.y+.2,_.pos.z,20,{v:3,up:3,size:.05,a:1,life:.6,col:[5,2.6,.8],kind:2}),oe=!0):e.sfx("ui");return}if(_.kind==="trial"){const C=x.course(_.id.slice(6));x.cur?(x.stop(),j.toast("試練をやめた")):x.start(C);return}if(_.kind==="sign"||_.kind==="beacon"){j.read(_.label,_.text),e.sfx("ui");return}l.face(_.pos),l.state==="ground"&&l.gather(),Wt=_,me=.38},X=_=>{if(r.setDone(_),_.kind==="fruit")b++,e.sfx("pick"),j.toast("木の実を手に入れた");else if(_.kind==="chest"){const C=+(_.loot.match(/\d+/)?.[0]??1),L=+(_.loot.match(/欠片×(\d+)/)?.[1]??0);V.shards+=L,b+=C,e.sfx("chest"),j.toast(`木の実 ${C} 個${L?`と、風の欠片 ${L} 個`:""}を手に入れた`),f.emit(_.pos.x,_.pos.y,_.pos.z,16,{v:1.6,up:1.8,size:.09,a:1,life:1.2,col:[2.4,1.7,.6],kind:2})}else T++,l.maxSt+=10,l.st=l.maxSt,l.tired=!1,e.sfx("crystal"),j.toast("風晶石の力で、スタミナ上限が 10 増えた"),f.emit(_.pos.x,_.pos.y,_.pos.z,26,{v:3,up:2.2,size:.11,a:1,life:1.5,col:[.6,2.4,1.7],kind:2});oe=!0},Tt=()=>{const _=l.pos;return l.waterY-_.y>.12?"water":_.y>470-m.snow*90?"snow":_.y-n.height(_.x,_.z)>.3?Math.hypot(_.x-be("bridge")[0],_.z-be("bridge")[1])<24?"wood":"rock":n.normal(_.x,_.z)[1]<.8||r.cave.inside(_)&&_.y<n.height(_.x,_.z)-2||Math.hypot(_.x-be("ruins")[0],_.z-be("ruins")[1])<16?"rock":"grass"};l.on=(_,C=0)=>{const L=l.pos;if(_==="step"){e.step(Tt(),xt(C/6,.3,1));const k=Tt();k==="water"?f.emit(L.x,l.waterY,L.z,6,{v:1.4,up:2.2,size:.05,a:.7,life:.5,col:[1,1,1],kind:1}):C>6.5&&f.emit(L.x,L.y+.08,L.z,3,{v:.7,up:.5,size:.28,a:.24,life:.8,col:k==="snow"?[.9,.93,1]:[.42,.36,.26]});return}if(_==="swing"){V.swing(C);return}if(_==="dodge"&&e.sfx("dodge"),_==="dashing"){St.dash+=1/60;return}_==="jump"&&St.jump++,_!=="dodge"&&e.sfx(_==="mantle"?"land":_,C||1),_==="land"&&C>9&&(c.shake=xt(C/22),f.emit(L.x,L.y+.1,L.z,9,{v:2,up:.5,size:.35,a:.28,life:.9,col:[.42,.36,.26]})),_==="splash"&&f.emit(L.x,l.waterY,L.z,26,{v:2.6*C,up:3.6*C,size:.07,a:.8,life:.9,col:[1,1,1],kind:1}),_==="hurt"&&(B=1,c.shake=1,e.sfx("hurt")),_==="drown"&&(H=0,j.toast("力尽きて、岸へ流れ着いた")),_==="down"&&(W=2.6,V.fighting&&j.toast("力尽きた。戦いの前の場所へ戻る")),_==="slip"&&j.toast("ここは登れない"),_==="slide"&&(f.emit(L.x,L.y+.8,L.z,6,{v:1,up:1,size:.05,a:.7,life:.5,col:[.8,.9,1],kind:1}),performance.now()-at>25e3&&(at=performance.now(),j.toast("雨で岩が滑る。やむのを待つか、休まず登ろう")))};let at=-1e9,wt=0,Et=0,it=[];m.onChange=_=>{y&&j.toast({clear:"空が晴れてきた",cloud:"雲が出てきた",rain:"雨の気配がする。岩が滑りやすくなる",storm:"雷雲が近い。風が強まる",fog:"霧が立ちこめてきた"}[_])},m.onBolt=()=>{const _=Math.random()*6.28,C=90+Math.random()*420,L=i.cam.position,k=L.x+Math.cos(_)*C,F=L.z+Math.sin(_)*C;i.enabled&&V.el.skyBolt(k,Math.max(0,n.height(k,F)),F,.4+C*.004),m.flash=.55-C*6e-4,it.push({t:C/340,v:1.1-C*.0014})};const ut=_=>{const C=i.cam.position,L=l.pos,k=r.cave.inside(L)&&L.y<n.height(L.x,L.z)-1;m.update(_,y?L.y:60,tt.uNight.value);for(const rt of it)(rt.t-=_)<=0&&e.sfx("thunder",rt.v);if(it=it.filter(rt=>rt.t>0),u.gloom=m.gloom,u.flash=m.flash,tt.uCover.value+=m.cover,tt.uFog.value=Math.max(tt.uFog.value,m.fog*(C.y>300?1.6:1)),tt.uWet.value=m.wet,tt.uRain.value=m.rain,tt.uSnowF.value=m.snow,v.update(_,{low:.5,mid:.75,high:1}[G]),l.slick=m.slick(L.y,k),!y)return;const F=V.el.fires.reduce((rt,pt)=>pt.t<10?Math.max(rt,Xt(26,3,Math.hypot(pt.x-L.x,pt.z-L.z))):rt,Xt(14,2,Math.hypot(L.x-n.w.sites.camp[0],L.z-n.w.sites.camp[2]))*.6);e.weather(m.rain,C.y>yr,k||tt.uUnder.value>.5,F);const Y=V.el.cur==="fire"||F>.4||k;m.cold(_,Y)&&l.state!=="down"&&(wt-=_)<0&&(wt=1,l.hp>12&&(l.hp=Math.max(12,l.hp-2))),m.chill>.35&&performance.now()-Et>6e4&&(Et=performance.now(),j.toast("寒さが体を冷やす。炎の力を剣に宿すと温まる"))},At=new P;let _t=.64;const ct=()=>{j.closeRead(),j.release(),x.stop();const _=[l.safe.x,l.safe.y,l.safe.z].every(Number.isFinite),[C,L]=_?[l.safe.x,l.safe.z]:n.w.spawn;(!Number.isFinite(l.hp)||l.hp<=0)&&(l.hp=l.maxHp*.7),l.vel.set(0,0,0),l.yaw=Number.isFinite(l.yaw)?l.yaw:0,l.spawn(C,_?l.safe.y+.05:n.height(C,L),L,l.yaw),l.st=l.maxSt,l.tired=!1,V.lock=null,c.lock=null,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),H=0},Gt=()=>{[l.pos.x,l.pos.y,l.pos.z,l.vel.x,l.vel.y,l.vel.z,l.yaw,l.st,c.yaw,c.pitch].every(Number.isFinite)||(ts.set("位置",`${l.state} で数値が壊れたため復帰`),ct())},N=_=>{const C=y?V.warp(_):_,L=tt.uTime.value+=C;_t+=Math.sin(L*.05)*C*.02;const k=.85+.35*Math.sin(L*.13)+.15*Math.sin(L*.37),F=xt((i.cam.position.y-120)/500);tt.uWind.value.set(Math.cos(_t),Math.sin(_t),k*(1+F*.6)),l.wind.set(Math.cos(_t)*k,0,Math.sin(_t)*k),tt.uCover.value=.45+.09*Math.sin(L*.004+1);{const Ot=m.wind;tt.uWind.value.z*=Ot,l.wind.multiplyScalar(x.cur?Math.min(Ot,1)*.73:Ot)}if(tt.uFog.value=1+1.5*Xt(8.5,5.5,u.hour)*Xt(3.5,5.5,u.hour),ii("天気",()=>ut(C)),y)ie.on?ii("映像",()=>{j.poll(),Math.hypot(j.input.x,j.input.y)>.3&&ie.skip(),l.update(C,{...j.input,x:0,y:0,dash:!1,jump:!1,dodge:!1,glide:!1,interact:!1,jumpHeld:!1,attack:!1,guard:!1}),p.update(L,V.kingOpen&&!V.kingDown),c.update(l,C),ie.update(i.cam,C),H=1,i.set("uFade",1)}):(Gt(),ii("進行",()=>{const Ot=.0042*t.sens*390/Math.min(innerWidth,innerHeight,700),le=j.look.x*Ot,ce=j.look.y*Ot*(t.invert?-1:1);(le||ce)&&(c.drag(le,ce),St.look+=Math.abs(le)+Math.abs(ce)),j.look.zoom!==1&&c.zoom(j.look.zoom);const bt=j.poll();bt.yaw=c.yaw,bt.pitch=c.pitch,j.reading&&performance.now()-j.readT>500&&Math.hypot(bt.x,bt.y)>.4&&j.closeRead(),j.reading&&((bt.jump||bt.interact||bt.dodge||bt.attack)&&(j.closeRead(),bt.interact=!1),bt.x=bt.y=0,bt.jump=bt.dodge=bt.glide=bt.attack=bt.guard=!1);const Lt=l.pos.x,Ae=l.pos.z;if(l.update(C,bt),St.d+=Math.min(1,Math.hypot(l.pos.x-Lt,l.pos.z-Ae)),l.state==="glide"&&(St.glide+=C),l.state==="climb"&&bt.y<-.2&&(St.climb+=C*1.5),ii("戦闘",()=>V.update(C,Math.hypot(bt.x,bt.y)>.3?bt.yaw+Math.PI-Math.atan2(bt.x,-bt.y):null,j.skillTap,j.lockTap)),j.elemTap&&l.state!=="down"){V.el.next(),St.el++;const ye=Be[V.el.cur];j.toast(`${ye.n}：${ye.tip}`)}x.update(C,l),p.update(L,V.kingOpen&&!V.kingDown),c.update(l,C),E+=_,!V.fighting&&Math.hypot(l.pos.x-n.w.sites.camp[0],l.pos.z-n.w.sites.camp[2])<6&&l.heal(8*C),Object.assign(j.rpg,{lv:V.lv,xp:V.xp,need:V.need,shards:V.shards,gauge:V.gauge,near:V.near,locked:!!V.lock,el:{n:Be[V.el.cur].n,skill:Be[V.el.cur].skill,css:Be[V.el.cur].css,ic:{wind:"skill",fire:"fire",ice:"ice",bolt:"bolt"}[V.el.cur]},wx:m.label(l.pos.y),temp:m.temp,wind:Math.atan2(l.wind.x,-l.wind.z)+c.yaw,windK:m.wind,chill:m.chill}),yt=null;let re=2.5;if(!j.reading&&l.state!=="glide"&&!Wt)for(const ye of r.items){if(ye.done)continue;At.set(l.pos.x,l.pos.y+.8,l.pos.z);const zi=At.distanceTo(ye.pos);zi<re&&(re=zi,yt=ye)}if(yt&&(bt.interact||yt.kind==="crystal"&&re<1.3)&&et(yt),Wt&&(me-=C)<0&&(X(Wt),Wt=null),j.fruitTap&&(b?l.hp>=l.maxHp?j.toast("体力は満ちている"):(b--,l.heal(35),e.sfx("heal"),f.emit(l.pos.x,l.pos.y+1,l.pos.z,10,{v:.8,up:1.2,size:.08,a:1,life:.9,col:[.7,2,.6],kind:2})):j.toast("木の実を持っていない")),(z-=C)<0){z=.4;const ye=l.pos;d.reveal(ye.x,ye.z,230+Math.max(0,ye.y-80)*1.1);for(const Ce of r.places)!ft.has(Ce.id)&&Math.hypot(Ce.x-ye.x,Ce.z-ye.z)<Ce.r&&(Ce.id!=="summit"||ye.y>900)&&(Ce.id!=="ruins"||ye.y>90)&&(ft.add(Ce.id),j.arrive(Ce.name,"緑の大平原"),e.sfx("place"),oe=!0);O[D]?.ok()&&(D++,D===4&&(l.st=l.maxSt));const Ee=O[D];x.cur||j.quest(Ee?.t??"島の旅",Ee?.d??"残る宝箱と風晶石、風の試練の金を目指そう")}x.cur&&j.quest(x.cur.name,`輪 ${x.i} / ${x.cur.rings.length}　${x.t.toFixed(1)}秒　金 ${x.cur.time[0]}秒`);const ke=O[D]?.goal,tn=x.goal??(typeof ke=="function"?ke():ke)??null;(oe||(R+=C)>60)&&(R=0,oe=!1,l.state!=="down"&&Dt()),l.state==="down"?(W-=C,W<.8&&(H=Math.max(0,W/.8)),W<=0&&(l.hp=l.maxHp*.7,l.st=l.maxSt,l.spawn(l.safe.x,l.safe.y+.05,l.safe.z,l.yaw),c.snap(),H=0)):H=Math.min(1,H+C*1.4),At.copy(l.pos),At.y+=1.6,At.project(i.cam),j.hud(l,C,c.yaw,u.hour,b,yt?$(yt):null,At.z<1?[(At.x*.5+.5)*innerWidth,(-At.y*.5+.5)*innerHeight]:null,tn),i.set("uFade",H)}));else{dt+=C;const Ot=-.42+Math.sin(dt*.05)*.3,le=n.w.spawn[0],ce=n.w.spawn[1];c.yaw=Ot;const bt=i.cam;bt.fov=bt.aspect<1?70:50,bt.position.set(le+1.3+Math.sin(Ot)*6.4,n.height(le+1.3+Math.sin(Ot)*6.4,ce+Math.cos(Ot)*6.4)+1.9,ce+Math.cos(Ot)*6.4),bt.lookAt(le+1.6-Math.sin(Ot)*30,n.height(le,ce)+1.2,ce-Math.cos(Ot)*30),bt.updateProjectionMatrix(),bt.updateMatrixWorld(),bt.matrixWorldInverse.copy(bt.matrixWorld).invert(),l.update(C,{...j.input,x:0,y:0,dash:!1,jump:!1,dodge:!1,glide:!1,interact:!1,jumpHeld:!1,attack:!1,guard:!1})}j.endFrame();const Y=i.cam.position,rt=r.cave.inside(Y)&&Y.y<n.height(Y.x,Y.z)-1,pt=n.water(Y.x,Y.z),mt=!rt&&pt>Y.y;tt.uUnder.value=mt?1:0,B=Math.max(0,B-C*1.6),i.set("uHurt",Math.max(B,y&&l.hp<25?.3+.15*Math.sin(L*4):0));{const Ot=n.mask(Y.x,Y.z,0)*(Y.y-n.height(Y.x,Y.z)<14?1:0),le=Xt(.42,.1,u.realSun.y)*(1-tt.uNight.value);st=qt(st,rt?2.1:1+.55*Xt(.2,.75,Ot)*(1-tt.uNight.value)-.1*le,1.5,C),i.shaft=(.5+.9*Xt(.1,.7,Ot)+.5*le)*Math.min(1.6,.7+tt.uFog.value*.3)*(1-m.gloom)}i.set("uE",u.exposure*st);const Ut=r.water.falls[0],kt=Math.hypot(Y.x-Ut.x,Y.z-Ut.z-8),Pt=Xt(45,2,Y.y)*.4,ee=Xt(1.25,1,Math.hypot((Y.x-150)/370,(Y.z+110)/270))*.12;y&&e.ambient(C,l.vel.length(),Math.max(0,Y.y-n.height(Y.x,Y.z)),Math.max(Xt(130,8,kt),Pt,ee),tt.uNight.value,rt,mt),tt.uPlayer.value.set(l.pos.x,l.pos.y,l.pos.z,l.rippleAmt),i.enabled&&ii("空",()=>u.update(C/60)),ii("世界",()=>r.update(Y,L,C)),ii("草",()=>h.update(i.cam)),ii("地形",()=>s.update(i.cam)),ii("粒子",()=>f.update(C,L)),i.enabled&&lt++%Yi[G].clouds===0&&ii("雲",()=>u.stepClouds()),tt.uShadowOn.value=1,ii("描画",()=>i.render(g,ie.on&&Y.distanceTo(l.pos)>40?At.set(Y.x,Math.max(0,n.height(Y.x,Y.z)),Y.z):l.pos,s,rt||mt?0:1-tt.uNight.value,_))};let st=1,lt=0;const gt=(_=!0)=>{if(t.tier==="auto"&&G!=="low"&&_&&i.scale<.8){Jt=G==="high"?"mid":"low",i.scale=1;try{localStorage.setItem("aether.tier",Jt)}catch{}U()}else i.scale>(G==="low"?.55:.7)?(i.scale=Math.max(.5,i.scale-.1),_e()):t.tier==="auto"&&G!=="low"&&_&&(i.scale=.75,gt())},nt=_=>{if(J+=_,++q<3||J<1e3)return;const C=J/q,L=1e3/t.fps;if(J=q=0,Z>0){Z--;return}C>L*1.6?ot+=2:C>L*1.18?ot++:ot=Math.max(0,ot-1),ot>=4&&(ot=0,Z=1,gt(C>28))};let Z=2,vt=0,Ht=0,ve=0,te=1/60,Qe=0;const hi=_=>{if(_>.05||Math.abs(_-te)>te*.6)return te=_,Qe=0,_;te+=(_-te)*.08,Qe+=_-te;const C=Qe*.1;return Qe-=C,te+C},fs=_=>{const C=_-w;if(w&&C<1e3/t.fps-3.5)return;if(w=_,!S){S=1;return}if(Ht=performance.now(),j.paused&&!j.editing)return;const L=hi(Math.min(Math.max(C,1)/1e3,.25));Q+=C,++K&&Q>500&&(he=Math.round(K*1e3/Q),K=Q=0),vt++,N(L),pn||nt(C)};let ui=!1,Pn=0,ds=0,Dn=0,dn=0;const ps=_=>{requestAnimationFrame(ps);const C=performance.now();_-Pn>5&&C-ds<200&&(ui=!1),Pn=_,ds=C,!pn&&!ui&&fs(_)};setInterval(()=>{if(pn||document.hidden&&j.stickId<0||!ui&&performance.now()-Ht<400||performance.now()-Dn<Math.min(60,dn*.3))return;const _=performance.now();ui=!0,ve++,fs(_),Dn=performance.now(),dn=Dn-_},33);let Ai=0,ms=0;const In=new P;setInterval(()=>{const _=j.input,C=y&&!pn&&!j.paused&&!j.reading&&j.stickId>=0&&Math.hypot(_.x,_.y)>.5&&(l.state==="ground"||l.state==="air"),L=Math.hypot(l.pos.x-In.x,l.pos.z-In.z);Ai=C&&L<.25?Ai+.5:0,In.copy(l.pos);const k=c.yaw+Math.PI-Math.atan2(_.x,-_.y),F=rt=>r.solid(l.pos.x+Math.sin(k)*.6,l.pos.y+rt,l.pos.z+Math.cos(k)*.6)>.1,Y=vt-ms;ms=vt,!((Ai<2||!F(.9)||!F(1.5))&&!(ts.size&&y))&&(j.diagnose(["版 12-26 17:06",`状態 ${l.state}  位置 ${l.pos.toArray().map(rt=>rt.toFixed(1)).join(", ")}`,`入力 ${_.x.toFixed(2)}, ${_.y.toFixed(2)}  毎秒 ${Y*2} 回（代替 ${ve}）  隠れ ${document.hidden?"はい":"いいえ"}  メニュー ${j.paused?"開":"閉"}`,`画質 ${Yi[G].label} ${a.width}×${a.height}×${i.scale.toFixed(2)}  スタミナ ${l.st.toFixed(0)}`,...[...ts].map(([rt,pt])=>`${rt}: ${pt}`)]),Ai>=3&&!V.near&&(Ai=-6,ct()))},500);let pn=!1;document.addEventListener("visibilitychange",()=>{e.suspend(document.hidden),document.hidden&&(Dt(),j.release())}),addEventListener("pagehide",Dt),a.addEventListener("webglcontextlost",_=>{_.preventDefault(),Dt(),setTimeout(()=>location.reload(),300)});const[zs,Ns]=n.w.spawn;l.spawn(zs,n.height(zs,Ns),Ns,Math.PI-.3),Gi(.96,"旅の支度をしています"),await Zn(),ii("準備",()=>i.warm(g));{const{x:_,z:C}=n.w.lakes[0],L=i.cam;L.position.set(_,n.w.lakes[0].level+5,C),L.lookAt(_,n.w.lakes[0].level+12,C-300),L.updateMatrixWorld(),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ii("準備",()=>{r.update(L.position,0,0),s.update(L),h.update(L),i.render(g,L.position,s,1)}),await Zn()}Gi(1),N(1/60);const gs=qi("#load");gs.style.opacity="0",gs.style.pointerEvents="none",setTimeout(()=>gs.remove(),900);const kr=new URLSearchParams(location.search).get("movie")!=="0";let Ln=null;try{Ln=sessionStorage.getItem("aether.load"),sessionStorage.removeItem("aether.load")}catch{}if(Ln)ge(Ln==="new"?null:Cr(Ln));else{j.show(!1);const _=qi("#tCont"),C=Kl();_.hidden=!C,qi("#tNew").classList.toggle("main",!C),_.onclick=()=>ge(Kl()),qi("#tNew").onclick=()=>{Mt(),ge(null),kr&&A()}}window.AETHER={cine:ie,movie:A,wx:m,fight:V,quest:p,trials:x,player:l,world:r,rig:c,sky:u,R:i,ui:j,d:n,G:tt,start:ge,tick:N,S:t,apply:U,visited:ft,fog:d,setManual:_=>pn=_,get step(){return D},faults:ts,lower:gt,get tier(){return G},get ticks(){return vt},get fruits(){return b},get crystals(){return T}},is.onUpdate=()=>{y?j.toast("新しい版を保存しました。次に開いたときに切り替わります"):location.reload()},qi("#ver").textContent="版 12-26 17:06",requestAnimationFrame(ps)}cg().catch(a=>{console.error(a),Gi(0,"起動できませんでした："+(a instanceof Error?a.message:String(a)))});
