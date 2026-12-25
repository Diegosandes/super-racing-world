(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const wo="180",Yc=0,Go=1,$c=2,cc=1,jc=2,$n=3,pi=0,tn=1,ge=2,fi=0,Ii=1,Bn=2,qo=3,Xo=4,Kc=5,Ri=100,Zc=101,Jc=102,Qc=103,th=104,eh=200,nh=201,ih=202,sh=203,Aa=204,Ca=205,rh=206,ah=207,oh=208,lh=209,ch=210,hh=211,uh=212,fh=213,dh=214,Ra=0,Pa=1,Da=2,os=3,Ia=4,La=5,Ua=6,Na=7,hc=0,ph=1,mh=2,di=0,gh=1,vh=2,xh=3,_h=4,yh=5,Mh=6,wh=7,Yo="attached",bh="detached",uc=300,ls=301,cs=302,za=303,Fa=304,Rr=306,hs=1e3,Di=1001,ka=1002,on=1003,Sh=1004,Fs=1005,Xe=1006,kr=1007,Mn=1008,Dn=1009,fc=1010,dc=1011,Ps=1012,bo=1013,mi=1014,wn=1015,ei=1016,So=1017,Eo=1018,Ds=1020,pc=35902,mc=35899,gc=1021,vc=1022,an=1023,Is=1026,Ls=1027,Us=1028,To=1029,Pr=1030,Ao=1031,Co=1033,pr=33776,mr=33777,gr=33778,vr=33779,Ba=35840,Oa=35841,Ha=35842,Va=35843,Wa=36196,Ga=37492,qa=37496,Xa=37808,Ya=37809,$a=37810,ja=37811,Ka=37812,Za=37813,Ja=37814,Qa=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,ao=36492,oo=36494,lo=36495,co=36283,ho=36284,uo=36285,fo=36286,Eh=3200,Th=3201,Ah=0,Ch=1,Kn="",sn="srgb",us="srgb-linear",Mr="linear",Me="srgb",ki=7680,$o=519,Rh=512,Ph=513,Dh=514,Ro=515,Ih=516,Lh=517,Uh=518,Nh=519,po=35044,Ye=35048,jo="300 es",Fn=2e3,wr=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Br=Math.PI/180,mo=180/Math.PI;function Jn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function re(r,t,e){return Math.max(t,Math.min(e,r))}function zh(r,t){return(r%t+t)%t}function Or(r,t,e){return(1-e)*r+e*t}function zn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function we(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ne{constructor(t=0,e=0){ne.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const u=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-o;const p=l*u+c*d+h*m+f*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),w=Math.atan2(T,p*x);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T}const _=o*x;if(l=l*g+u*_,c=c*g+d*_,h=h*g+m*_,f=f*g+v*_,g===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),u=l(n/2),d=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ko.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hr.copy(this).projectOnVector(t),this.sub(Hr)}reflect(t){return this.sub(Hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new R,Ko=new rn;class Xt{constructor(t,e,n,i,s,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],y=i[4],_=i[7],T=i[2],w=i[5],S=i[8];return s[0]=a*v+o*x+l*T,s[3]=a*g+o*y+l*w,s[6]=a*p+o*_+l*S,s[1]=c*v+h*x+f*T,s[4]=c*g+h*y+f*w,s[7]=c*p+h*_+f*S,s[2]=u*v+d*x+m*T,s[5]=u*g+d*y+m*w,s[8]=u*p+d*_+m*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vr=new Xt;function xc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function br(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fh(){const r=br("canvas");return r.style.display="block",r}const Zo={};function Ns(r){r in Zo||(Zo[r]=!0,console.warn(r))}function kh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Jo=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qo=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bh(){const r={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Me&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Mr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[us]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),r}const pe=Bh();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Bi;class Oh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=br("canvas")),Bi.width=t.width,Bi.height=t.height;const i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hh=0;class Po{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Wr(i[a].image)):s.push(Wr(i[a]))}else s=Wr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Wr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Oh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vh=0;const Gr=new R;class $e extends ds{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Di,i=Di,s=Xe,a=Mn,o=an,l=Dn,c=$e.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Jn(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gr).x}get height(){return this.source.getSize(Gr).y}get depth(){return this.source.getSize(Gr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=uc;$e.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,n=0,i=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(d+1)/2,T=(p+1)/2,w=(h+u)/4,S=(f+v)/4,C=(m+g)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=S/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=S/s,i=C/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wh extends ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new $e(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends Wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Do extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _c extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Bs.subVectors(this.max,_s),Oi.subVectors(t.a,_s),Hi.subVectors(t.b,_s),Vi.subVectors(t.c,_s),si.subVectors(Hi,Oi),ri.subVectors(Vi,Hi),yi.subVectors(Oi,Vi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-yi.z,yi.y,si.z,0,-si.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-si.y,si.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!qr(e,Oi,Hi,Vi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,Oi,Hi,Vi,Bs))?!1:(Os.crossVectors(si,ri),e=[Os.x,Os.y,Os.z],qr(e,Oi,Hi,Vi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new R,new R,new R,new R,new R,new R,new R,new R],bn=new R,ks=new Ln,Oi=new R,Hi=new R,Vi=new R,si=new R,ri=new R,yi=new R,_s=new R,Bs=new R,Os=new R,Mi=new R;function qr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Mi.fromArray(r,s);const o=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gh=new Ln,ys=new R,Xr=new R;class On{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Xr)),this.expandByPoint(ys.copy(t.center).sub(Xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Vn=new R,Yr=new R,Hs=new R,ai=new R,$r=new R,Vs=new R,jr=new R;class Io{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Yr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Hs),o=ai.dot(this.direction),l=-ai.dot(Hs),c=ai.lengthSq(),h=Math.abs(1-a*a);let f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=s*h,f>=0)if(u>=-m)if(u<=m){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Yr).addScaledVector(Hs,u),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,s){$r.subVectors(e,t),Vs.subVectors(n,t),jr.crossVectors($r,Vs);let a=this.direction.dot(jr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);const l=o*this.direction.dot(Vs.crossVectors(ai,Vs));if(l<0)return null;const c=o*this.direction.dot($r.cross(ai));if(c<0||l+c>a)return null;const h=-o*ai.dot(jr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,i,s,a,o,l,c,h,f,u,d,m,v,g){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,f,u,d,m,v,g)}set(t,e,n,i,s,a,o,l,c,h,f,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Wi.setFromMatrixColumn(t,0).length(),s=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qh,t,Xh)}lookAt(t,e,n){const i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),oi.crossVectors(n,mn),oi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),oi.crossVectors(n,mn)),oi.normalize(),Ws.crossVectors(mn,oi),i[0]=oi.x,i[4]=Ws.x,i[8]=mn.x,i[1]=oi.y,i[5]=Ws.y,i[9]=mn.y,i[2]=oi.z,i[6]=Ws.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],T=n[15],w=i[0],S=i[4],C=i[8],b=i[12],M=i[1],P=i[5],U=i[9],k=i[13],O=i[2],G=i[6],X=i[10],Q=i[14],q=i[3],ut=i[7],_t=i[11],St=i[15];return s[0]=a*w+o*M+l*O+c*q,s[4]=a*S+o*P+l*G+c*ut,s[8]=a*C+o*U+l*X+c*_t,s[12]=a*b+o*k+l*Q+c*St,s[1]=h*w+f*M+u*O+d*q,s[5]=h*S+f*P+u*G+d*ut,s[9]=h*C+f*U+u*X+d*_t,s[13]=h*b+f*k+u*Q+d*St,s[2]=m*w+v*M+g*O+p*q,s[6]=m*S+v*P+g*G+p*ut,s[10]=m*C+v*U+g*X+p*_t,s[14]=m*b+v*k+g*Q+p*St,s[3]=x*w+y*M+_*O+T*q,s[7]=x*S+y*P+_*G+T*ut,s[11]=x*C+y*U+_*X+T*_t,s[15]=x*b+y*k+_*Q+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*f-i*c*f-s*o*u+n*c*u+i*o*d-n*l*d)+v*(+e*l*d-e*c*u+s*a*u-i*a*d+i*c*h-s*l*h)+g*(+e*c*f-e*o*d-s*a*f+n*a*d+s*o*h-n*c*h)+p*(-i*o*h-e*l*f+e*o*u+i*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=f*g*c-v*u*c+v*l*d-o*g*d-f*l*p+o*u*p,y=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,_=h*v*c-m*f*c+m*o*d-a*v*d-h*o*p+a*f*p,T=m*f*l-h*v*l-m*o*u+a*v*u+h*o*g-a*f*g,w=e*x+n*y+i*_+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return t[0]=x*S,t[1]=(v*u*s-f*g*s-v*i*d+n*g*d+f*i*p-n*u*p)*S,t[2]=(o*g*s-v*l*s+v*i*c-n*g*c-o*i*p+n*l*p)*S,t[3]=(f*l*s-o*u*s-f*i*c+n*u*c+o*i*d-n*l*d)*S,t[4]=y*S,t[5]=(h*g*s-m*u*s+m*i*d-e*g*d-h*i*p+e*u*p)*S,t[6]=(m*l*s-a*g*s-m*i*c+e*g*c+a*i*p-e*l*p)*S,t[7]=(a*u*s-h*l*s+h*i*c-e*u*c-a*i*d+e*l*d)*S,t[8]=_*S,t[9]=(m*f*s-h*v*s-m*n*d+e*v*d+h*n*p-e*f*p)*S,t[10]=(a*v*s-m*o*s+m*n*c-e*v*c-a*n*p+e*o*p)*S,t[11]=(h*o*s-a*f*s-h*n*c+e*f*c+a*n*d-e*o*d)*S,t[12]=T*S,t[13]=(h*v*i-m*f*i+m*n*u-e*v*u-h*n*g+e*f*g)*S,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*g-e*o*g)*S,t[15]=(a*f*i-h*o*i+h*n*l-e*f*l-a*n*u+e*o*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,m=s*f,v=a*h,g=a*f,p=o*f,x=l*c,y=l*h,_=l*f,T=n.x,w=n.y,S=n.z;return i[0]=(1-(v+p))*T,i[1]=(d+_)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(u+p))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+y)*S,i[9]=(g-x)*S,i[10]=(1-(u+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Wi.set(i[0],i[1],i[2]).length();const a=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);const c=1/s,h=1/a,f=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Fn,l=!1){const c=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===Fn)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===wr)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Fn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===Fn)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===wr)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new R,Sn=new Yt,qh=new R(0,0,0),Xh=new R(1,1,1),oi=new R,Ws=new R,mn=new R,tl=new Yt,el=new rn;class cn{constructor(t=0,e=0,n=0,i=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class yc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yh=0;const nl=new R,Gi=new rn,Wn=new Yt,Gs=new R,Ms=new R,$h=new R,jh=new rn,il=new R(1,0,0),sl=new R(0,1,0),rl=new R(0,0,1),al={type:"added"},Kh={type:"removed"},qi={type:"childadded",child:null},Kr={type:"childremoved",child:null};class We extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new R,e=new cn,n=new rn,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Xt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ms,Gs,this.up):Wn.lookAt(Gs,Ms,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),Gi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(al),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(al),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,$h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}We.DEFAULT_UP=new R(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new R,Gn=new R,Zr=new R,qn=new R,Xi=new R,Yi=new R,ol=new R,Jr=new R,Qr=new R,ta=new R,ea=new Qt,na=new Qt,ia=new Qt;class Rn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){En.subVectors(i,e),Gn.subVectors(n,e),Zr.subVectors(t,e);const a=En.dot(En),o=En.dot(Gn),l=En.dot(Zr),c=Gn.dot(Gn),h=Gn.dot(Zr),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ea,s.x),a.addScaledVector(na,s.y),a.addScaledVector(ia,s.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),Gn.subVectors(t,e),En.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),En.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Xi.subVectors(i,n),Yi.subVectors(s,n),Jr.subVectors(t,n);const l=Xi.dot(Jr),c=Yi.dot(Jr);if(l<=0&&c<=0)return e.copy(n);Qr.subVectors(t,i);const h=Xi.dot(Qr),f=Yi.dot(Qr);if(h>=0&&f<=h)return e.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);ta.subVectors(t,s);const d=Xi.dot(ta),m=Yi.dot(ta);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Yi,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return ol.subVectors(s,i),o=(f-h)/(f-h+(d-m)),e.copy(i).addScaledVector(ol,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},qs={h:0,s:0,l:0};function sa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=zh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=sa(a,s,t+1/3),this.g=sa(a,s,t),this.b=sa(a,s,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Mc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return pe.workingToColorSpace(qe.copy(this),t),Math.round(re(qe.r*255,0,255))*65536+Math.round(re(qe.g*255,0,255))*256+Math.round(re(qe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,s=qe.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=sn){pe.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(qs);const n=Or(li.h,qs.h,e),i=Or(li.s,qs.s,e),s=Or(li.l,qs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Ft;Ft.NAMES=Mc;let Zh=0;class zs extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ii,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class wc extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Zn=Jh();function Jh(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Qh(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=re(r,-65504,65504),Zn.floatView[0]=r;const t=Zn.uint32View[0],e=t>>23&511;return Zn.baseTable[e]+((t&8388607)>>Zn.shiftTable[e])}function tu(r){const t=r>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[t]+(r&1023)]+Zn.exponentTable[t],Zn.floatView[0]}class eu{static toHalfFloat(t){return Qh(t)}static fromHalfFloat(t){return tu(t)}}const Ne=new R,Xs=new ne;let nu=0;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==po&&(t.usage=this.usage),t}}class bc extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sc extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Dt extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let iu=0;const _n=new Yt,ra=new We,$i=new R,gn=new Ln,ws=new Ln,Be=new R;class he extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xc(t)?Sc:bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(gn.min,ws.min),gn.expandByPoint(Be),Be.addVectors(gn.max,ws.max),gn.expandByPoint(Be)):(gn.expandByPoint(ws.min),gn.expandByPoint(ws.max))}gn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Be.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(t,c),Be.add($i)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const c=new R,h=new R,f=new R,u=new ne,d=new ne,m=new ne,v=new R,g=new R;function p(C,b,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),u.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),o[C].add(v),o[b].add(v),o[M].add(v),l[C].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,b=x.length;C<b;++C){const M=x[C],P=M.start,U=M.count;for(let k=P,O=P+U;k<O;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new R,_=new R,T=new R,w=new R;function S(C){T.fromBufferAttribute(i,C),w.copy(T);const b=o[C];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(w,b);const P=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,b=x.length;C<b;++C){const M=x[C],P=M.start,U=M.count;for(let k=P,O=P+U;k<O;k+=3)S(t.getX(k+0)),S(t.getX(k+1)),S(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new ie(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new Yt,wi=new Io,Ys=new On,cl=new R,$s=new R,js=new R,Ks=new R,aa=new R,Zs=new R,hl=new R,Js=new R;class ae extends We{constructor(t=new he,e=new wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Zs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(aa.fromBufferAttribute(f,t),a?Zs.addScaledVector(aa,h):Zs.addScaledVector(aa.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),wi.copy(t.ray).recast(t.near),!(Ys.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Ys,cl)===null||wi.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(ll.copy(s).invert(),wi.copy(t.ray).applyMatrix4(ll),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,T=y;_<T;_+=3){const w=o.getX(_),S=o.getX(_+1),C=o.getX(_+2);i=Qs(this,p,t,n,c,h,f,w,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=Qs(this,a,t,n,c,h,f,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,T=y;_<T;_+=3){const w=_,S=_+1,C=_+2;i=Qs(this,p,t,n,c,h,f,w,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const x=g,y=g+1,_=g+2;i=Qs(this,a,t,n,c,h,f,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function su(r,t,e,n,i,s,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===pi,o),l===null)return null;Js.copy(o),Js.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:r}}function Qs(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,$s),r.getVertexPosition(l,js),r.getVertexPosition(c,Ks);const h=su(r,t,e,n,$s,js,Ks,hl);if(h){const f=new R;Rn.getBarycoord(hl,$s,js,Ks,f),i&&(h.uv=Rn.getInterpolatedAttribute(i,o,l,c,f,new ne)),s&&(h.uv1=Rn.getInterpolatedAttribute(s,o,l,c,f,new ne)),a&&(h.normal=Rn.getInterpolatedAttribute(a,o,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};Rn.getNormal($s,js,Ks,u.normal),h.face=u,h.barycoord=f}return h}class Ui extends he{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function m(v,g,p,x,y,_,T,w,S,C,b){const M=_/S,P=T/C,U=_/2,k=T/2,O=w/2,G=S+1,X=C+1;let Q=0,q=0;const ut=new R;for(let _t=0;_t<X;_t++){const St=_t*P-k;for(let Wt=0;Wt<G;Wt++){const ve=Wt*M-U;ut[v]=ve*x,ut[g]=St*y,ut[p]=O,c.push(ut.x,ut.y,ut.z),ut[v]=0,ut[g]=0,ut[p]=w>0?1:-1,h.push(ut.x,ut.y,ut.z),f.push(Wt/S),f.push(1-_t/C),Q+=1}}for(let _t=0;_t<C;_t++)for(let St=0;St<S;St++){const Wt=u+St+G*_t,ve=u+St+G*(_t+1),oe=u+(St+1)+G*(_t+1),le=u+(St+1)+G*_t;l.push(Wt,ve,le),l.push(ve,oe,le),q+=6}o.addGroup(d,q,b),d+=q,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qe(r){const t={};for(let e=0;e<r.length;e++){const n=fs(r[e]);for(const i in n)t[i]=n[i]}return t}function ru(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ec(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const au={clone:fs,merge:Qe};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ee extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Tc extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new R,ul=new ne,fl=new ne;class yn extends Tc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,ul,fl),e.subVectors(fl,ul)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Ki=1;class cu extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(ji,Ki,t,e);i.layers=this.layers,this.add(i);const s=new yn(ji,Ki,t,e);s.layers=this.layers,this.add(s);const a=new yn(ji,Ki,t,e);a.layers=this.layers,this.add(a);const o=new yn(ji,Ki,t,e);o.layers=this.layers,this.add(o);const l=new yn(ji,Ki,t,e);l.layers=this.layers,this.add(l);const c=new yn(ji,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ac extends $e{constructor(t=[],e=ls,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hu extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ac(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ui(5,5,5),s=new ee({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:fi});s.uniforms.tEquirect.value=e;const a=new ae(i,s),o=e.minFilter;return e.minFilter===Mn&&(e.minFilter=Xe),new cu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Oe extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uu={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Sr extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new R;class Er{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const dl=new R,pl=new Qt,ml=new Qt,du=new R,gl=new Yt,tr=new R,la=new On,vl=new Yt,ca=new Io;class pu extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yo,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingBox.expandByPoint(tr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingSphere.expandByPoint(tr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),t.ray.intersectsSphere(la)!==!1&&(vl.copy(i).invert(),ca.copy(t.ray).applyMatrix4(vl),!(this.boundingBox!==null&&ca.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ca)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Qt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;pl.fromBufferAttribute(i.attributes.skinIndex,t),ml.fromBufferAttribute(i.attributes.skinWeight,t),dl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=ml.getComponent(s);if(a!==0){const o=pl.getComponent(s);gl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(du.copy(dl).applyMatrix4(gl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Cc extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}}class es extends $e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=on,h=on,f,u){super(null,a,o,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xl=new Yt,mu=new Yt;class Lo{constructor(t=[],e=[]){this.uuid=Jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:mu;xl.multiplyMatrices(o,e[s]),xl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Lo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new es(e,t,t,an,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Cc),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Pn extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new Yt,_l=new Yt,er=[],yl=new Ln,gu=new Yt,bs=new ae,Ss=new On;class go extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),yl.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(yl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ss.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Zi),_l.multiplyMatrices(n,Zi),bs.matrixWorld=_l,bs.raycast(t,er);for(let a=0,o=er.length;a<o;a++){const l=er[a];l.instanceId=s,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(i*this.count),i,this.count,Us,wn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ha=new R,vu=new R,xu=new Xt;class Ai{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ha.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ha),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xu.getNormalMatrix(t),i=this.coplanarPoint(ha).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new On,_u=new ne(.5,.5),nr=new R;class Dr{constructor(t=new Ai,e=new Ai,n=new Ai,i=new Ai,s=new Ai,a=new Ai){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],x=s[12],y=s[13],_=s[14],T=s[15];if(i[0].setComponents(c-a,d-h,p-m,T-x).normalize(),i[1].setComponents(c+a,d+h,p+m,T+x).normalize(),i[2].setComponents(c+o,d+f,p+v,T+y).normalize(),i[3].setComponents(c-o,d-f,p-v,T-y).normalize(),n)i[4].setComponents(l,u,g,_).normalize(),i[5].setComponents(c-l,d-u,p-g,T-_).normalize();else if(i[4].setComponents(c-l,d-u,p-g,T-_).normalize(),e===Fn)i[5].setComponents(c+l,d+u,p+g,T+_).normalize();else if(e===wr)i[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=_u.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(nr.x=i.normal.x>0?t.max.x:t.min.x,nr.y=i.normal.y>0?t.max.y:t.min.y,nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yu extends zs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ml=new Yt,vo=new Io,ir=new On,sr=new R;class Rc extends We{constructor(t=new he,e=new yu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(i),ir.radius+=s,t.ray.intersectsSphere(ir)===!1)return;Ml.copy(i).invert(),vo.copy(t.ray).applyMatrix4(Ml);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,v=d;m<v;m++){const g=c.getX(m);sr.fromBufferAttribute(f,g),wl(sr,g,l,i,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,v=d;m<v;m++)sr.fromBufferAttribute(f,m),wl(sr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wl(r,t,e,n,i,s,a){const o=vo.distanceSqToPoint(r);if(o<e){const l=new R;vo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Uo extends $e{constructor(t,e,n=mi,i,s,a,o=on,l=on,c,h=Is,f=1){if(h!==Is&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pc extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends he{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],f=[],u=[],d=[];let m=0;const v=[],g=n/2;let p=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(d,2));function x(){const _=new R,T=new R;let w=0;const S=(e-t)/n;for(let C=0;C<=s;C++){const b=[],M=C/s,P=M*(e-t)+t;for(let U=0;U<=i;U++){const k=U/i,O=k*l+o,G=Math.sin(O),X=Math.cos(O);T.x=P*G,T.y=-M*n+g,T.z=P*X,f.push(T.x,T.y,T.z),_.set(G,S,X).normalize(),u.push(_.x,_.y,_.z),d.push(k,1-M),b.push(m++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){const M=v[b][C],P=v[b+1][C],U=v[b+1][C+1],k=v[b][C+1];(t>0||b!==0)&&(h.push(M,P,k),w+=3),(e>0||b!==s-1)&&(h.push(P,U,k),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){const T=m,w=new ne,S=new R;let C=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),m++;const P=m;for(let U=0;U<=i;U++){const O=U/i*l+o,G=Math.cos(O),X=Math.sin(O);S.x=b*X,S.y=g*M,S.z=b*G,f.push(S.x,S.y,S.z),u.push(0,M,0),w.x=G*.5+.5,w.y=X*.5*M+.5,d.push(w.x,w.y),m++}for(let U=0;U<i;U++){const k=T+U,O=P+U;_===!0?h.push(O,O+1,k):h.push(O+1,O,k),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends ti{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new No(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ir extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(s.slice(),3)),this.setAttribute("uv",new Dt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new R,_=new R,T=new R;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],_),d(e[w+2],T),l(y,_,T,x)}function l(x,y,_,T){const w=T+1,S=[];for(let C=0;C<=w;C++){S[C]=[];const b=x.clone().lerp(_,C/w),M=y.clone().lerp(_,C/w),P=w-C;for(let U=0;U<=P;U++)U===0&&C===w?S[C][U]=b:S[C][U]=b.clone().lerp(M,U/P)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const M=Math.floor(b/2);b%2===0?(u(S[C][M+1]),u(S[C+1][M]),u(S[C][M])):(u(S[C][M+1]),u(S[C+1][M+1]),u(S[C+1][M]))}}function c(x){const y=new R;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(x),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const x=new R;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];const _=g(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(_,1-T)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){const y=a[x+0],_=a[x+2],T=a[x+4],w=Math.max(y,_,T),S=Math.min(y,_,T);w>.9&&S<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function d(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){const x=new R,y=new R,_=new R,T=new R,w=new ne,S=new ne,C=new ne;for(let b=0,M=0;b<s.length;b+=9,M+=6){x.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),w.set(a[M+0],a[M+1]),S.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),T.copy(x).add(y).add(_).divideScalar(3);const P=g(T);v(w,M+0,x,P),v(S,M+2,y,P),v(C,M+4,_,P)}}function v(x,y,_,T){T<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.vertices,t.indices,t.radius,t.details)}}class Lr extends Ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lr(t.radius,t.detail)}}class zo extends Ir{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zo(t.radius,t.detail)}}class ps extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*u-a;for(let y=0;y<c;y++){const _=y*f-s;m.push(_,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,_=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;d.push(y,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fo extends he{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/i,d=new R,m=new ne;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const p=s+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<i;v++){const g=v*(n+1);for(let p=0;p<n;p++){const x=p+g,y=x,_=x+n+1,T=x+n+2,w=x+1;o.push(y,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ko extends he{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new R,u=new R,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const w=T/e;f.x=-t*Math.cos(i+w*s)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(i+w*s)*Math.sin(a+y*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(w+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],T=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&d.push(y,_,w),(p!==n-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bo extends he{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,f=new R,u=new R;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*s,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;a.push(v,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mu extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wu extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ur extends Tc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Li extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class bu extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Su extends fu{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function bl(r,t,e,n){const i=Eu(n);switch(e){case gc:return r*t;case Us:return r*t/i.components*i.byteLength;case To:return r*t/i.components*i.byteLength;case Pr:return r*t*2/i.components*i.byteLength;case Ao:return r*t*2/i.components*i.byteLength;case vc:return r*t*3/i.components*i.byteLength;case an:return r*t*4/i.components*i.byteLength;case Co:return r*t*4/i.components*i.byteLength;case pr:case mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gr:case vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Va:return Math.max(r,16)*Math.max(t,8)/4;case Ba:case Ha:return Math.max(r,8)*Math.max(t,8)/2;case Wa:case Ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case lo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case co:case ho:return Math.ceil(r/4)*Math.ceil(t/4)*8;case uo:case fo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Eu(r){switch(r){case Dn:case fc:return{byteLength:1,components:1};case Ps:case dc:case ei:return{byteLength:2,components:1};case So:case Eo:return{byteLength:2,components:4};case mi:case bo:case wn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);function Dc(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Tu(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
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
#endif`,zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,Af=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ed=`#ifdef OPAQUE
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
}`,id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Md=`#ifdef USE_TRANSMISSION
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
#endif`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Ud=`#if DEPTH_PACKING == 3200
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
}`,zd=`#define DISTANCE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Hd=`#include <common>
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Wd=`#define LAMBERT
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
}`,Gd=`#define LAMBERT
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
}`,qd=`#define MATCAP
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define NORMAL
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
}`,$d=`#define NORMAL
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
}`,jd=`#define PHONG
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
}`,Kd=`#define PHONG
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
}`,Zd=`#define STANDARD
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
}`,Jd=`#define STANDARD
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
}`,Qd=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Pu,alphatest_fragment:Du,alphatest_pars_fragment:Iu,aomap_fragment:Lu,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:zu,begin_vertex:Fu,beginnormal_vertex:ku,bsdfs:Bu,iridescence_fragment:Ou,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Wu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:qu,color_fragment:Xu,color_pars_fragment:Yu,color_pars_vertex:$u,color_vertex:ju,common:Ku,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:yf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:ff,fog_fragment:df,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:xf,lights_pars_begin:_f,lights_toon_fragment:Mf,lights_toon_pars_fragment:wf,lights_phong_fragment:bf,lights_phong_pars_fragment:Sf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Cf,lights_fragment_end:Rf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Lf,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:zf,map_particle_pars_fragment:Ff,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Bf,morphinstance_vertex:Of,morphcolor_vertex:Hf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Gf,normal_fragment_begin:qf,normal_fragment_maps:Xf,normal_pars_fragment:Yf,normal_pars_vertex:$f,normal_vertex:jf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:td,opaque_fragment:ed,packing:nd,premultiplied_alpha_fragment:id,project_vertex:sd,dithering_fragment:rd,dithering_pars_fragment:ad,roughnessmap_fragment:od,roughnessmap_pars_fragment:ld,shadowmap_pars_fragment:cd,shadowmap_pars_vertex:hd,shadowmap_vertex:ud,shadowmask_pars_fragment:fd,skinbase_vertex:dd,skinning_pars_vertex:pd,skinning_vertex:md,skinnormal_vertex:gd,specularmap_fragment:vd,specularmap_pars_fragment:xd,tonemapping_fragment:_d,tonemapping_pars_fragment:yd,transmission_fragment:Md,transmission_pars_fragment:wd,uv_pars_fragment:bd,uv_pars_vertex:Sd,uv_vertex:Ed,worldpos_vertex:Td,background_vert:Ad,background_frag:Cd,backgroundCube_vert:Rd,backgroundCube_frag:Pd,cube_vert:Dd,cube_frag:Id,depth_vert:Ld,depth_frag:Ud,distanceRGBA_vert:Nd,distanceRGBA_frag:zd,equirect_vert:Fd,equirect_frag:kd,linedashed_vert:Bd,linedashed_frag:Od,meshbasic_vert:Hd,meshbasic_frag:Vd,meshlambert_vert:Wd,meshlambert_frag:Gd,meshmatcap_vert:qd,meshmatcap_frag:Xd,meshnormal_vert:Yd,meshnormal_frag:$d,meshphong_vert:jd,meshphong_frag:Kd,meshphysical_vert:Zd,meshphysical_frag:Jd,meshtoon_vert:Qd,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Nn={basic:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Qe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Qe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Qe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Qe([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Qe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Qe([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Qe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Qe([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Qe([mt.common,mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Qe([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Nn.physical={uniforms:Qe([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const rr={r:0,b:0,g:0},Si=new cn,op=new Yt;function lp(r,t,e,n,i,s,a){const o=new Ft(0);let l=s===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const T=m(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),_=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){const T=m(_);T&&(T.isCubeTexture||T.mapping===Rr)?(h===void 0&&(h=new ae(new Ui(1,1,1),new ee({name:"BackgroundCubeMaterial",uniforms:fs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(_.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(Si)),h.material.toneMapped=pe.getTransfer(T.colorSpace)!==Me,(f!==T||u!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ae(new ps(2,2),new ee({name:"BackgroundMaterial",uniforms:fs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(T.colorSpace)!==Me,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(rr,Ec(r)),n.buffers.color.setClear(rr.r,rr.g,rr.b,_,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g,dispose:x}}function cp(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(M,P,U,k,O){let G=!1;const X=f(k,U,P);s!==X&&(s=X,c(s.object)),G=d(M,k,U,O),G&&m(M,k,U,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(M,P,U,k),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,P,U){const k=U.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let G=O[P.id];G===void 0&&(G={},O[P.id]=G);let X=G[k];return X===void 0&&(X=u(l()),G[k]=X),X}function u(M){const P=[],U=[],k=[];for(let O=0;O<e;O++)P[O]=0,U[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,P,U,k){const O=s.attributes,G=P.attributes;let X=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){const _t=O[q];let St=G[q];if(St===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),_t===void 0||_t.attribute!==St||St&&_t.data!==St.data)return!0;X++}return s.attributesNum!==X||s.index!==k}function m(M,P,U,k){const O={},G=P.attributes;let X=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){let _t=G[q];_t===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const St={};St.attribute=_t,_t&&_t.data&&(St.data=_t.data),O[q]=St,X++}s.attributes=O,s.attributesNum=X,s.index=k}function v(){const M=s.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){const U=s.newAttributes,k=s.enabledAttributes,O=s.attributeDivisors;U[M]=1,k[M]===0&&(r.enableVertexAttribArray(M),k[M]=1),O[M]!==P&&(r.vertexAttribDivisor(M,P),O[M]=P)}function x(){const M=s.newAttributes,P=s.enabledAttributes;for(let U=0,k=P.length;U<k;U++)P[U]!==M[U]&&(r.disableVertexAttribArray(U),P[U]=0)}function y(M,P,U,k,O,G,X){X===!0?r.vertexAttribIPointer(M,P,U,O,G):r.vertexAttribPointer(M,P,U,k,O,G)}function _(M,P,U,k){v();const O=k.attributes,G=U.getAttributes(),X=P.defaultAttributeValues;for(const Q in G){const q=G[Q];if(q.location>=0){let ut=O[Q];if(ut===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){const _t=ut.normalized,St=ut.itemSize,Wt=t.get(ut);if(Wt===void 0)continue;const ve=Wt.buffer,oe=Wt.type,le=Wt.bytesPerElement,K=oe===r.INT||oe===r.UNSIGNED_INT||ut.gpuType===bo;if(ut.isInterleavedBufferAttribute){const tt=ut.data,vt=tt.stride,Ct=ut.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let Pt=0;Pt<q.locationSize;Pt++)y(q.location+Pt,St/q.locationSize,oe,_t,vt*le,(Ct+St/q.locationSize*Pt)*le,K)}else{if(ut.isInstancedBufferAttribute){for(let tt=0;tt<q.locationSize;tt++)p(q.location+tt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let tt=0;tt<q.locationSize;tt++)g(q.location+tt);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let tt=0;tt<q.locationSize;tt++)y(q.location+tt,St/q.locationSize,oe,_t,St*le,St/q.locationSize*tt*le,K)}}else if(X!==void 0){const _t=X[Q];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(q.location,_t);break;case 3:r.vertexAttrib3fv(q.location,_t);break;case 4:r.vertexAttrib4fv(q.location,_t);break;default:r.vertexAttrib1fv(q.location,_t)}}}}x()}function T(){C();for(const M in n){const P=n[M];for(const U in P){const k=P[U];for(const O in k)h(k[O].object),delete k[O];delete P[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const U in P){const k=P[U];for(const O in k)h(k[O].object),delete k[O];delete P[U]}delete n[M.id]}function S(M){for(const P in n){const U=n[P];if(U[M.id]===void 0)continue;const k=U[M.id];for(const O in k)h(k[O].object),delete k[O];delete U[M.id]}}function C(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function hp(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(r.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function up(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==an&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const C=S===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Dn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==wn&&!C)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function fp(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Ai,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(m,u,y,d);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function dp(r){let t=new WeakMap;function e(a,o){return o===za?a.mapping=ls:o===Fa&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===za||o===Fa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hu(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ns=4,Sl=[.125,.215,.35,.446,.526,.582],Pi=20,ua=new Ur,El=new Ft;let fa=null,da=0,pa=0,ma=!1;const Ci=(1+Math.sqrt(5))/2,Ji=1/Ci,Tl=[new R(-Ci,Ji,0),new R(Ci,Ji,0),new R(-Ji,0,Ci),new R(Ji,0,Ci),new R(0,Ci,-Ji),new R(0,Ci,Ji),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],pp=new R;class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=pp}=s;fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:ei,format:an,colorSpace:us,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mp(s)),this._blurMaterial=gp(s,t,e)}return i}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,i,s){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(El),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));const v=new wc({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ae(new Ui,v);let p=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,p=!0):(v.color.copy(El),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const T=this._cubeSize;ar(i,_*T,y>2?T:0,T,T),f.setRenderTarget(i),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Tl[(i-s-1)%Tl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ae(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):Pi;g>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);const p=[];let x=0;for(let S=0;S<Pi;++S){const C=S/v,b=Math.exp(-C*C/2);p.push(b),S===0?x+=b:S<g&&(x+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const _=this._sizeLods[i],T=3*_*(i>y-ns?i-y+ns:0),w=4*(this._cubeSize-_);ar(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(f,ua)}}function mp(r){const t=[],e=[],n=[];let i=r;const s=r-ns+1+Sl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-ns?l=Sl[a-r+ns-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){const S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];x.set(b,v*m*w),y.set(u,g*m*w);const M=[w,w,w,w,w,w];_.set(M,p*m*w)}const T=new he;T.setAttribute("position",new ie(x,v)),T.setAttribute("uv",new ie(y,g)),T.setAttribute("faceIndex",new ie(_,p)),t.push(T),i>ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(r,t,e){const n=new ln(r,t,e);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function gp(r,t,e){const n=new Float32Array(Pi),i=new R(0,1,0);return new ee({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Rl(){return new ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Pl(){return new ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Oo(){return`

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
	`}function vp(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===za||l===Fa,h=l===ls||l===cs;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Al(r)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Al(r)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function xp(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _p(r,t,e,n){const i={},s=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const d=s.get(u);d&&(t.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],r.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){const T=x[y+0],w=x[y+1],S=x[y+2];u.push(T,w,w,S,S,T)}}else if(m!==void 0){const x=m.array;v=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const T=y+0,w=y+1,S=y+2;u.push(T,w,w,S,S,T)}}else return;const g=new(xc(u)?Sc:bc)(u,1);g.version=v;const p=s.get(f);p&&t.remove(p),s.set(f,g)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function yp(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mp(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function wp(r,t,e){const n=new WeakMap,i=new Qt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=o.attributes.position.count*_,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const S=new Float32Array(T*w*4*f),C=new Do(S,T,w,f);C.type=wn,C.needsUpdate=!0;const b=_*4;for(let P=0;P<f;P++){const U=p[P],k=x[P],O=y[P],G=T*w*4*P;for(let X=0;X<U.count;X++){const Q=X*b;m===!0&&(i.fromBufferAttribute(U,X),S[G+Q+0]=i.x,S[G+Q+1]=i.y,S[G+Q+2]=i.z,S[G+Q+3]=0),v===!0&&(i.fromBufferAttribute(k,X),S[G+Q+4]=i.x,S[G+Q+5]=i.y,S[G+Q+6]=i.z,S[G+Q+7]=0),g===!0&&(i.fromBufferAttribute(O,X),S[G+Q+8]=i.x,S[G+Q+9]=i.y,S[G+Q+10]=i.z,S[G+Q+11]=O.itemSize===4?i.w:1)}}u={count:f,texture:C,size:new ne(T,w)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function bp(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Ic=new $e,Dl=new Uo(1,1),Lc=new Do,Uc=new _c,Nc=new Ac,Il=[],Ll=[],Ul=new Float32Array(16),Nl=new Float32Array(9),zl=new Float32Array(4);function ms(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Il[i];if(s===void 0&&(s=new Float32Array(i),Il[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Fe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ke(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Nr(r,t){let e=Ll[t];e===void 0&&(e=new Int32Array(t),Ll[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Sp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ep(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2fv(this.addr,t),ke(e,t)}}function Tp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;r.uniform3fv(this.addr,t),ke(e,t)}}function Ap(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4fv(this.addr,t),ke(e,t)}}function Cp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;zl.set(n),r.uniformMatrix2fv(this.addr,!1,zl),ke(e,n)}}function Rp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Nl.set(n),r.uniformMatrix3fv(this.addr,!1,Nl),ke(e,n)}}function Pp(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Ul.set(n),r.uniformMatrix4fv(this.addr,!1,Ul),ke(e,n)}}function Dp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ip(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2iv(this.addr,t),ke(e,t)}}function Lp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3iv(this.addr,t),ke(e,t)}}function Up(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4iv(this.addr,t),ke(e,t)}}function Np(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2uiv(this.addr,t),ke(e,t)}}function Fp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3uiv(this.addr,t),ke(e,t)}}function kp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4uiv(this.addr,t),ke(e,t)}}function Bp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Dl.compareFunction=Ro,s=Dl):s=Ic,e.setTexture2D(t||s,i)}function Op(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Uc,i)}function Hp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Nc,i)}function Vp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lc,i)}function Wp(r){switch(r){case 5126:return Sp;case 35664:return Ep;case 35665:return Tp;case 35666:return Ap;case 35674:return Cp;case 35675:return Rp;case 35676:return Pp;case 5124:case 35670:return Dp;case 35667:case 35671:return Ip;case 35668:case 35672:return Lp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return zp;case 36295:return Fp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Gp(r,t){r.uniform1fv(this.addr,t)}function qp(r,t){const e=ms(t,this.size,2);r.uniform2fv(this.addr,e)}function Xp(r,t){const e=ms(t,this.size,3);r.uniform3fv(this.addr,e)}function Yp(r,t){const e=ms(t,this.size,4);r.uniform4fv(this.addr,e)}function $p(r,t){const e=ms(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function jp(r,t){const e=ms(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Kp(r,t){const e=ms(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Zp(r,t){r.uniform1iv(this.addr,t)}function Jp(r,t){r.uniform2iv(this.addr,t)}function Qp(r,t){r.uniform3iv(this.addr,t)}function t0(r,t){r.uniform4iv(this.addr,t)}function e0(r,t){r.uniform1uiv(this.addr,t)}function n0(r,t){r.uniform2uiv(this.addr,t)}function i0(r,t){r.uniform3uiv(this.addr,t)}function s0(r,t){r.uniform4uiv(this.addr,t)}function r0(r,t,e){const n=this.cache,i=t.length,s=Nr(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ic,s[a])}function a0(r,t,e){const n=this.cache,i=t.length,s=Nr(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Uc,s[a])}function o0(r,t,e){const n=this.cache,i=t.length,s=Nr(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Nc,s[a])}function l0(r,t,e){const n=this.cache,i=t.length,s=Nr(e,i);Fe(n,s)||(r.uniform1iv(this.addr,s),ke(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Lc,s[a])}function c0(r){switch(r){case 5126:return Gp;case 35664:return qp;case 35665:return Xp;case 35666:return Yp;case 35674:return $p;case 35675:return jp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Qp;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}class h0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wp(e.type)}}class u0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c0(e.type)}}class f0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Fl(r,t){r.seq.push(t),r.map[t.id]=t}function d0(r,t,e){const n=r.name,i=n.length;for(ga.lastIndex=0;;){const s=ga.exec(n),a=ga.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Fl(e,c===void 0?new h0(o,r,t):new u0(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new f0(o),Fl(e,f)),e=f}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);d0(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function kl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const p0=37297;let m0=0;function g0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Bl=new Xt;function v0(r){pe._getMatrix(Bl,pe.workingColorSpace,r);const t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case Mr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ol(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+g0(r.getShaderSource(t),o)}else return s}function x0(r,t){const e=v0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _0(r,t){let e;switch(t){case gh:e="Linear";break;case vh:e="Reinhard";break;case xh:e="Cineon";break;case _h:e="ACESFilmic";break;case Mh:e="AgX";break;case wh:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new R;function y0(){pe.getLuminanceCoefficients(or);const r=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function w0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function As(r){return r!==""}function Hl(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(r){return r.replace(S0,T0)}const E0=new Map;function T0(r,t){let e=Zt[t];if(e===void 0){const n=E0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xo(e)}const A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(r){return r.replace(A0,C0)}function C0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Gl(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function R0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function P0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case hc:t="ENVMAP_BLENDING_MULTIPLY";break;case ph:t="ENVMAP_BLENDING_MIX";break;case mh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=R0(e),c=P0(e),h=D0(e),f=I0(e),u=L0(e),d=M0(e),m=w0(s),v=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),p.length>0&&(p+=`
`)):(g=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Zt.tonemapping_pars_fragment:"",e.toneMapping!==di?_0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,x0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=xo(a),a=Hl(a,e),a=Vl(a,e),o=xo(o),o=Hl(o,e),o=Vl(o,e),a=Wl(a),o=Wl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+a,_=x+p+o,T=kl(i,i.VERTEX_SHADER,y),w=kl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,T),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(P){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(v)||"",k=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(w)||"",G=U.trim(),X=k.trim(),Q=O.trim();let q=!0,ut=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,w);else{const _t=Ol(i,T,"vertex"),St=Ol(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+_t+`
`+St)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||Q==="")&&(ut=!1);ut&&(P.diagnostics={runnable:q,programLog:G,vertexShader:{log:X,prefix:g},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(T),i.deleteShader(w),C=new xr(i,v),b=b0(i,v)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,p0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let N0=0;class z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F0(t),e.set(t,n)),n}}class F0{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}}function k0(r,t,e,n,i,s,a){const o=new yc,l=new z0,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,U,k){const O=U.fog,G=k.geometry,X=b.isMeshStandardMaterial?U.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),q=Q&&Q.mapping===Rr?Q.image.height:null,ut=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,St=_t!==void 0?_t.length:0;let Wt=0;G.morphAttributes.position!==void 0&&(Wt=1),G.morphAttributes.normal!==void 0&&(Wt=2),G.morphAttributes.color!==void 0&&(Wt=3);let ve,oe,le,K;if(ut){const ce=Nn[ut];ve=ce.vertexShader,oe=ce.fragmentShader}else ve=b.vertexShader,oe=b.fragmentShader,l.update(b),le=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);const tt=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Ct=k.isInstancedMesh===!0,Pt=k.isBatchedMesh===!0,te=!!b.map,Ie=!!b.matcap,I=!!Q,ye=!!b.aoMap,Vt=!!b.lightMap,Lt=!!b.bumpMap,Et=!!b.normalMap,xe=!!b.displacementMap,W=!!b.emissiveMap,Z=!!b.metalnessMap,Se=!!b.roughnessMap,Re=b.anisotropy>0,D=b.clearcoat>0,E=b.dispersion>0,B=b.iridescence>0,$=b.sheen>0,et=b.transmission>0,Y=Re&&!!b.anisotropyMap,Rt=D&&!!b.clearcoatMap,ot=D&&!!b.clearcoatNormalMap,Tt=D&&!!b.clearcoatRoughnessMap,Mt=B&&!!b.iridescenceMap,nt=B&&!!b.iridescenceThicknessMap,pt=$&&!!b.sheenColorMap,kt=$&&!!b.sheenRoughnessMap,At=!!b.specularMap,ft=!!b.specularColorMap,Gt=!!b.specularIntensityMap,N=et&&!!b.transmissionMap,rt=et&&!!b.thicknessMap,ct=!!b.gradientMap,yt=!!b.alphaMap,it=b.alphaTest>0,J=!!b.alphaHash,wt=!!b.extensions;let Ht=di;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ht=r.toneMapping);const _e={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:oe,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&k._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&k.instanceColor!==null,instancingMorph:Ct&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?r.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:us,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:Ie,envMap:I,envMapMode:I&&Q.mapping,envMapCubeUVHeight:q,aoMap:ye,lightMap:Vt,bumpMap:Lt,normalMap:Et,displacementMap:u&&xe,emissiveMap:W,normalMapObjectSpace:Et&&b.normalMapType===Ch,normalMapTangentSpace:Et&&b.normalMapType===Ah,metalnessMap:Z,roughnessMap:Se,anisotropy:Re,anisotropyMap:Y,clearcoat:D,clearcoatMap:Rt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Tt,dispersion:E,iridescence:B,iridescenceMap:Mt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:pt,sheenRoughnessMap:kt,specularMap:At,specularColorMap:ft,specularIntensityMap:Gt,transmission:et,transmissionMap:N,thicknessMap:rt,gradientMap:ct,opaque:b.transparent===!1&&b.blending===Ii&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:it,alphaHash:J,combine:b.combine,mapUv:te&&v(b.map.channel),aoMapUv:ye&&v(b.aoMap.channel),lightMapUv:Vt&&v(b.lightMap.channel),bumpMapUv:Lt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:xe&&v(b.displacementMap.channel),emissiveMapUv:W&&v(b.emissiveMap.channel),metalnessMapUv:Z&&v(b.metalnessMap.channel),roughnessMapUv:Se&&v(b.roughnessMap.channel),anisotropyMapUv:Y&&v(b.anisotropyMap.channel),clearcoatMapUv:Rt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(b.sheenRoughnessMap.channel),specularMapUv:At&&v(b.specularMap.channel),specularColorMapUv:ft&&v(b.specularColorMap.channel),specularIntensityMapUv:Gt&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:rt&&v(b.thicknessMap.channel),alphaMapUv:yt&&v(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||Re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(te||yt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ht,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&pe.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:W&&b.emissiveMap.isVideoTexture===!0&&pe.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ge,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=m[b.type];let P;if(M){const U=Nn[M];P=au.clone(U.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let U=0,k=h.length;U<k;U++){const O=h[U];if(O.cacheKey===M){P=O,++P.usedTimes;break}}return P===void 0&&(P=new U0(r,M,b,s),h.push(P)),P}function w(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:C}}function B0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function O0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ql(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Xl(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,m,v,g){let p=r[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},r[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function o(f,u,d,m,v,g){const p=a(f,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(f,u,d,m,v,g){const p=a(f,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||O0),n.length>1&&n.sort(u||ql),i.length>1&&i.sort(u||ql)}function h(){for(let f=t,u=r.length;f<u;f++){const d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function H0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Xl,r.set(n,[a])):i>=s.length?(a=new Xl,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function V0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ft};break;case"SpotLight":e={position:new R,direction:new R,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function W0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let G0=0;function q0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function X0(r){const t=new V0,e=W0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Yt,a=new Yt;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,y=0,_=0,T=0,w=0,S=0;c.sort(q0);for(let b=0,M=c.length;b<M;b++){const P=c[b],U=P.color,k=P.intensity,O=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],k);S++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=X,d++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(k),X.distance=O,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const Q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Q.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=G,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(U).multiplyScalar(k),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const Q=P.shadow,q=e.get(P);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=X,m++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(k),X.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=S,n.version=G0++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Yl(r){const t=new X0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Y0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Yl(r),t.set(i,[o])):s>=a.length?(o=new Yl(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`;function K0(r,t,e){let n=new Dr;const i=new ne,s=new ne,a=new Qt,o=new Mu({depthPacking:Th}),l=new wu,c={},h=e.maxTextureSize,f={[pi]:tn,[tn]:pi,[ge]:ge},u=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:$0,fragmentShader:j0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new he;m.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let p=this.type;this.render=function(w,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),U=r.state;U.setBlending(fi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==$n&&this.type===$n,O=p===$n&&this.type!==$n;for(let G=0,X=w.length;G<X;G++){const Q=w[G],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ut=q.getFrameExtents();if(i.multiply(ut),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ut.x),i.x=s.x*ut.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ut.y),i.y=s.y*ut.y,q.mapSize.y=s.y)),q.map===null||k===!0||O===!0){const St=this.type!==$n?{minFilter:on,magFilter:on}:{};q.map!==null&&q.map.dispose(),q.map=new ln(i.x,i.y,St),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();const _t=q.getViewportCount();for(let St=0;St<_t;St++){const Wt=q.getViewport(St);a.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),U.viewport(a),q.updateMatrices(Q,St),n=q.getFrustum(),_(S,C,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===$n&&x(q,C),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,M,P)};function x(w,S){const C=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ln(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,C,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,C,d,v,null)}function y(w,S,C,b){let M=null;const P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const U=M.uuid,k=S.uuid;let O=c[U];O===void 0&&(O={},c[U]=O);let G=O[k];G===void 0&&(G=M.clone(),O[k]=G,S.addEventListener("dispose",T)),M=G}if(M.visible=S.visible,M.wireframe=S.wireframe,b===$n?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=r.properties.get(M);U.light=C}return M}function _(w,S,C,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===$n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const k=t.update(w),O=w.material;if(Array.isArray(O)){const G=k.groups;for(let X=0,Q=G.length;X<Q;X++){const q=G[X],ut=O[q.materialIndex];if(ut&&ut.visible){const _t=y(w,ut,b,M);w.onBeforeShadow(r,w,S,C,k,_t,q),r.renderBufferDirect(C,null,k,_t,w,q),w.onAfterShadow(r,w,S,C,k,_t,q)}}}else if(O.visible){const G=y(w,O,b,M);w.onBeforeShadow(r,w,S,C,k,G,null),r.renderBufferDirect(C,null,k,G,w,null),w.onAfterShadow(r,w,S,C,k,G,null)}}const U=w.children;for(let k=0,O=U.length;k<O;k++)_(U[k],S,C,b,M)}function T(w){w.target.removeEventListener("dispose",T);for(const C in c){const b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Z0={[Ra]:Pa,[Da]:Ua,[Ia]:Na,[os]:La,[Pa]:Ra,[Ua]:Da,[Na]:Ia,[La]:os};function J0(r,t){function e(){let N=!1;const rt=new Qt;let ct=null;const yt=new Qt(0,0,0,0);return{setMask:function(it){ct!==it&&!N&&(r.colorMask(it,it,it,it),ct=it)},setLocked:function(it){N=it},setClear:function(it,J,wt,Ht,_e){_e===!0&&(it*=Ht,J*=Ht,wt*=Ht),rt.set(it,J,wt,Ht),yt.equals(rt)===!1&&(r.clearColor(it,J,wt,Ht),yt.copy(rt))},reset:function(){N=!1,ct=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,ct=null,yt=null,it=null;return{setReversed:function(J){if(rt!==J){const wt=t.get("EXT_clip_control");J?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),rt=J;const Ht=it;it=null,this.setClear(Ht)}},getReversed:function(){return rt},setTest:function(J){J?tt(r.DEPTH_TEST):vt(r.DEPTH_TEST)},setMask:function(J){ct!==J&&!N&&(r.depthMask(J),ct=J)},setFunc:function(J){if(rt&&(J=Z0[J]),yt!==J){switch(J){case Ra:r.depthFunc(r.NEVER);break;case Pa:r.depthFunc(r.ALWAYS);break;case Da:r.depthFunc(r.LESS);break;case os:r.depthFunc(r.LEQUAL);break;case Ia:r.depthFunc(r.EQUAL);break;case La:r.depthFunc(r.GEQUAL);break;case Ua:r.depthFunc(r.GREATER);break;case Na:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}yt=J}},setLocked:function(J){N=J},setClear:function(J){it!==J&&(rt&&(J=1-J),r.clearDepth(J),it=J)},reset:function(){N=!1,ct=null,yt=null,it=null,rt=!1}}}function i(){let N=!1,rt=null,ct=null,yt=null,it=null,J=null,wt=null,Ht=null,_e=null;return{setTest:function(ce){N||(ce?tt(r.STENCIL_TEST):vt(r.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!N&&(r.stencilMask(ce),rt=ce)},setFunc:function(ce,hn,un){(ct!==ce||yt!==hn||it!==un)&&(r.stencilFunc(ce,hn,un),ct=ce,yt=hn,it=un)},setOp:function(ce,hn,un){(J!==ce||wt!==hn||Ht!==un)&&(r.stencilOp(ce,hn,un),J=ce,wt=hn,Ht=un)},setLocked:function(ce){N=ce},setClear:function(ce){_e!==ce&&(r.clearStencil(ce),_e=ce)},reset:function(){N=!1,rt=null,ct=null,yt=null,it=null,J=null,wt=null,Ht=null,_e=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,T=null,w=null,S=new Ft(0,0,0),C=0,b=!1,M=null,P=null,U=null,k=null,O=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=Q>=2);let ut=null,_t={};const St=r.getParameter(r.SCISSOR_BOX),Wt=r.getParameter(r.VIEWPORT),ve=new Qt().fromArray(St),oe=new Qt().fromArray(Wt);function le(N,rt,ct,yt){const it=new Uint8Array(4),J=r.createTexture();r.bindTexture(N,J),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let wt=0;wt<ct;wt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(rt,0,r.RGBA,1,1,yt,0,r.RGBA,r.UNSIGNED_BYTE,it):r.texImage2D(rt+wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,it);return J}const K={};K[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(r.DEPTH_TEST),a.setFunc(os),Lt(!1),Et(Go),tt(r.CULL_FACE),ye(fi);function tt(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function vt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ct(N,rt){return f[N]!==rt?(r.bindFramebuffer(N,rt),f[N]=rt,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=rt),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=rt),!0):!1}function Pt(N,rt){let ct=d,yt=!1;if(N){ct=u.get(rt),ct===void 0&&(ct=[],u.set(rt,ct));const it=N.textures;if(ct.length!==it.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let J=0,wt=it.length;J<wt;J++)ct[J]=r.COLOR_ATTACHMENT0+J;ct.length=it.length,yt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,yt=!0);yt&&r.drawBuffers(ct)}function te(N){return m!==N?(r.useProgram(N),m=N,!0):!1}const Ie={[Ri]:r.FUNC_ADD,[Zc]:r.FUNC_SUBTRACT,[Jc]:r.FUNC_REVERSE_SUBTRACT};Ie[Qc]=r.MIN,Ie[th]=r.MAX;const I={[eh]:r.ZERO,[nh]:r.ONE,[ih]:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,[ch]:r.SRC_ALPHA_SATURATE,[oh]:r.DST_COLOR,[rh]:r.DST_ALPHA,[sh]:r.ONE_MINUS_SRC_COLOR,[Ca]:r.ONE_MINUS_SRC_ALPHA,[lh]:r.ONE_MINUS_DST_COLOR,[ah]:r.ONE_MINUS_DST_ALPHA,[hh]:r.CONSTANT_COLOR,[uh]:r.ONE_MINUS_CONSTANT_COLOR,[fh]:r.CONSTANT_ALPHA,[dh]:r.ONE_MINUS_CONSTANT_ALPHA};function ye(N,rt,ct,yt,it,J,wt,Ht,_e,ce){if(N===fi){v===!0&&(vt(r.BLEND),v=!1);return}if(v===!1&&(tt(r.BLEND),v=!0),N!==Kc){if(N!==g||ce!==b){if((p!==Ri||_!==Ri)&&(r.blendEquation(r.FUNC_ADD),p=Ri,_=Ri),ce)switch(N){case Ii:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bn:r.blendFunc(r.ONE,r.ONE);break;case qo:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xo:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ii:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case qo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,T=null,w=null,S.set(0,0,0),C=0,g=N,b=ce}return}it=it||rt,J=J||ct,wt=wt||yt,(rt!==p||it!==_)&&(r.blendEquationSeparate(Ie[rt],Ie[it]),p=rt,_=it),(ct!==x||yt!==y||J!==T||wt!==w)&&(r.blendFuncSeparate(I[ct],I[yt],I[J],I[wt]),x=ct,y=yt,T=J,w=wt),(Ht.equals(S)===!1||_e!==C)&&(r.blendColor(Ht.r,Ht.g,Ht.b,_e),S.copy(Ht),C=_e),g=N,b=!1}function Vt(N,rt){N.side===ge?vt(r.CULL_FACE):tt(r.CULL_FACE);let ct=N.side===tn;rt&&(ct=!ct),Lt(ct),N.blending===Ii&&N.transparent===!1?ye(fi):ye(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const yt=N.stencilWrite;o.setTest(yt),yt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),W(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(r.SAMPLE_ALPHA_TO_COVERAGE):vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function Et(N){N!==Yc?(tt(r.CULL_FACE),N!==P&&(N===Go?r.cullFace(r.BACK):N===$c?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):vt(r.CULL_FACE),P=N}function xe(N){N!==U&&(X&&r.lineWidth(N),U=N)}function W(N,rt,ct){N?(tt(r.POLYGON_OFFSET_FILL),(k!==rt||O!==ct)&&(r.polygonOffset(rt,ct),k=rt,O=ct)):vt(r.POLYGON_OFFSET_FILL)}function Z(N){N?tt(r.SCISSOR_TEST):vt(r.SCISSOR_TEST)}function Se(N){N===void 0&&(N=r.TEXTURE0+G-1),ut!==N&&(r.activeTexture(N),ut=N)}function Re(N,rt,ct){ct===void 0&&(ut===null?ct=r.TEXTURE0+G-1:ct=ut);let yt=_t[ct];yt===void 0&&(yt={type:void 0,texture:void 0},_t[ct]=yt),(yt.type!==N||yt.texture!==rt)&&(ut!==ct&&(r.activeTexture(ct),ut=ct),r.bindTexture(N,rt||K[N]),yt.type=N,yt.texture=rt)}function D(){const N=_t[ut];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(N){ve.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ve.copy(N))}function kt(N){oe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function At(N,rt){let ct=c.get(rt);ct===void 0&&(ct=new WeakMap,c.set(rt,ct));let yt=ct.get(N);yt===void 0&&(yt=r.getUniformBlockIndex(rt,N.name),ct.set(N,yt))}function ft(N,rt){const yt=c.get(rt).get(N);l.get(rt)!==yt&&(r.uniformBlockBinding(rt,yt,N.__bindingPointIndex),l.set(rt,yt))}function Gt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ut=null,_t={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,T=null,w=null,S=new Ft(0,0,0),C=0,b=!1,M=null,P=null,U=null,k=null,O=null,ve.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:tt,disable:vt,bindFramebuffer:Ct,drawBuffers:Pt,useProgram:te,setBlending:ye,setMaterial:Vt,setFlipSided:Lt,setCullFace:Et,setLineWidth:xe,setPolygonOffset:W,setScissorTest:Z,activeTexture:Se,bindTexture:Re,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:Mt,texImage3D:nt,updateUBOMapping:At,uniformBlockBinding:ft,texStorage2D:ot,texStorage3D:Tt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:Rt,scissor:pt,viewport:kt,reset:Gt}}function Q0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return d?new OffscreenCanvas(D,E):br("canvas")}function v(D,E,B){let $=1;const et=Re(D);if((et.width>B||et.height>B)&&($=B/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Y=Math.floor($*et.width),Rt=Math.floor($*et.height);f===void 0&&(f=m(Y,Rt));const ot=E?m(Y,Rt):f;return ot.width=Y,ot.height=Rt,ot.getContext("2d").drawImage(D,0,0,Y,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Rt+")."),ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(D,E,B,$,et=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=E;if(E===r.RED&&(B===r.FLOAT&&(Y=r.R32F),B===r.HALF_FLOAT&&(Y=r.R16F),B===r.UNSIGNED_BYTE&&(Y=r.R8)),E===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.R8UI),B===r.UNSIGNED_SHORT&&(Y=r.R16UI),B===r.UNSIGNED_INT&&(Y=r.R32UI),B===r.BYTE&&(Y=r.R8I),B===r.SHORT&&(Y=r.R16I),B===r.INT&&(Y=r.R32I)),E===r.RG&&(B===r.FLOAT&&(Y=r.RG32F),B===r.HALF_FLOAT&&(Y=r.RG16F),B===r.UNSIGNED_BYTE&&(Y=r.RG8)),E===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RG8UI),B===r.UNSIGNED_SHORT&&(Y=r.RG16UI),B===r.UNSIGNED_INT&&(Y=r.RG32UI),B===r.BYTE&&(Y=r.RG8I),B===r.SHORT&&(Y=r.RG16I),B===r.INT&&(Y=r.RG32I)),E===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),B===r.UNSIGNED_INT&&(Y=r.RGB32UI),B===r.BYTE&&(Y=r.RGB8I),B===r.SHORT&&(Y=r.RGB16I),B===r.INT&&(Y=r.RGB32I)),E===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),B===r.UNSIGNED_INT&&(Y=r.RGBA32UI),B===r.BYTE&&(Y=r.RGBA8I),B===r.SHORT&&(Y=r.RGBA16I),B===r.INT&&(Y=r.RGBA32I)),E===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),E===r.RGBA){const Rt=et?Mr:pe.getTransfer($);B===r.FLOAT&&(Y=r.RGBA32F),B===r.HALF_FLOAT&&(Y=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Y=Rt===Me?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(D,E){let B;return D?E===null||E===mi||E===Ds?B=r.DEPTH24_STENCIL8:E===wn?B=r.DEPTH32F_STENCIL8:E===Ps&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===Ds?B=r.DEPTH_COMPONENT24:E===wn?B=r.DEPTH_COMPONENT32F:E===Ps&&(B=r.DEPTH_COMPONENT16),B}function T(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==Xe?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function w(D){const E=D.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&h.delete(E)}function S(D){const E=D.target;E.removeEventListener("dispose",S),M(E)}function C(D){const E=n.get(D);if(E.__webglInit===void 0)return;const B=D.source,$=u.get(B);if($){const et=$[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(D),Object.keys($).length===0&&u.delete(B)}n.remove(D)}function b(D){const E=n.get(D);r.deleteTexture(E.__webglTexture);const B=D.source,$=u.get(B);delete $[E.__cacheKey],a.memory.textures--}function M(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let et=0;et<E.__webglFramebuffer[$].length;et++)r.deleteFramebuffer(E.__webglFramebuffer[$][et]);else r.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)r.deleteFramebuffer(E.__webglFramebuffer[$]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=D.textures;for(let $=0,et=B.length;$<et;$++){const Y=n.get(B[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(D)}let P=0;function U(){P=0}function k(){const D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function O(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function G(D,E){const B=n.get(D);if(D.isVideoTexture&&Z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&B.__version!==D.version){const $=D.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,D,E);return}}else D.isExternalTexture&&(B.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+E)}function X(D,E){const B=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&B.__version!==D.version){K(B,D,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+E)}function Q(D,E){const B=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&B.__version!==D.version){K(B,D,E);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+E)}function q(D,E){const B=n.get(D);if(D.version>0&&B.__version!==D.version){tt(B,D,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+E)}const ut={[hs]:r.REPEAT,[Di]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},_t={[on]:r.NEAREST,[Sh]:r.NEAREST_MIPMAP_NEAREST,[Fs]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[kr]:r.LINEAR_MIPMAP_NEAREST,[Mn]:r.LINEAR_MIPMAP_LINEAR},St={[Rh]:r.NEVER,[Nh]:r.ALWAYS,[Ph]:r.LESS,[Ro]:r.LEQUAL,[Dh]:r.EQUAL,[Uh]:r.GEQUAL,[Ih]:r.GREATER,[Lh]:r.NOTEQUAL};function Wt(D,E){if(E.type===wn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Xe||E.magFilter===kr||E.magFilter===Fs||E.magFilter===Mn||E.minFilter===Xe||E.minFilter===kr||E.minFilter===Fs||E.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,ut[E.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,ut[E.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,ut[E.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,_t[E.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==Fs&&E.minFilter!==Mn||E.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ve(D,E){let B=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",w));const $=E.source;let et=u.get($);et===void 0&&(et={},u.set($,et));const Y=O(E);if(Y!==D.__cacheKey){et[Y]===void 0&&(et[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[Y].usedTimes++;const Rt=et[D.__cacheKey];Rt!==void 0&&(et[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(E)),D.__cacheKey=Y,D.__webglTexture=et[Y].texture}return B}function oe(D,E,B){return Math.floor(Math.floor(D/B)/E)}function le(D,E,B,$){const Y=D.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,B,$,E.data);else{Y.sort((nt,pt)=>nt.start-pt.start);let Rt=0;for(let nt=1;nt<Y.length;nt++){const pt=Y[Rt],kt=Y[nt],At=pt.start+pt.count,ft=oe(kt.start,E.width,4),Gt=oe(pt.start,E.width,4);kt.start<=At+1&&ft===Gt&&oe(kt.start+kt.count-1,E.width,4)===ft?pt.count=Math.max(pt.count,kt.start+kt.count-pt.start):(++Rt,Y[Rt]=kt)}Y.length=Rt+1;const ot=r.getParameter(r.UNPACK_ROW_LENGTH),Tt=r.getParameter(r.UNPACK_SKIP_PIXELS),Mt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let nt=0,pt=Y.length;nt<pt;nt++){const kt=Y[nt],At=Math.floor(kt.start/4),ft=Math.ceil(kt.count/4),Gt=At%E.width,N=Math.floor(At/E.width),rt=ft,ct=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Gt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,Gt,N,rt,ct,B,$,E.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ot),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Tt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function K(D,E,B){let $=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=r.TEXTURE_3D);const et=ve(D,E),Y=E.source;e.bindTexture($,D.__webglTexture,r.TEXTURE0+B);const Rt=n.get(Y);if(Y.version!==Rt.__version||et===!0){e.activeTexture(r.TEXTURE0+B);const ot=pe.getPrimaries(pe.workingColorSpace),Tt=E.colorSpace===Kn?null:pe.getPrimaries(E.colorSpace),Mt=E.colorSpace===Kn||ot===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let nt=v(E.image,!1,i.maxTextureSize);nt=Se(E,nt);const pt=s.convert(E.format,E.colorSpace),kt=s.convert(E.type);let At=y(E.internalFormat,pt,kt,E.colorSpace,E.isVideoTexture);Wt($,E);let ft;const Gt=E.mipmaps,N=E.isVideoTexture!==!0,rt=Rt.__version===void 0||et===!0,ct=Y.dataReady,yt=T(E,nt);if(E.isDepthTexture)At=_(E.format===Ls,E.type),rt&&(N?e.texStorage2D(r.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,At,nt.width,nt.height,0,pt,kt,null));else if(E.isDataTexture)if(Gt.length>0){N&&rt&&e.texStorage2D(r.TEXTURE_2D,yt,At,Gt[0].width,Gt[0].height);for(let it=0,J=Gt.length;it<J;it++)ft=Gt[it],N?ct&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ft.width,ft.height,pt,kt,ft.data):e.texImage2D(r.TEXTURE_2D,it,At,ft.width,ft.height,0,pt,kt,ft.data);E.generateMipmaps=!1}else N?(rt&&e.texStorage2D(r.TEXTURE_2D,yt,At,nt.width,nt.height),ct&&le(E,nt,pt,kt)):e.texImage2D(r.TEXTURE_2D,0,At,nt.width,nt.height,0,pt,kt,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,At,Gt[0].width,Gt[0].height,nt.depth);for(let it=0,J=Gt.length;it<J;it++)if(ft=Gt[it],E.format!==an)if(pt!==null)if(N){if(ct)if(E.layerUpdates.size>0){const wt=bl(ft.width,ft.height,E.format,E.type);for(const Ht of E.layerUpdates){const _e=ft.data.subarray(Ht*wt/ft.data.BYTES_PER_ELEMENT,(Ht+1)*wt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,Ht,ft.width,ft.height,1,pt,_e)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,nt.depth,pt,ft.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,At,ft.width,ft.height,nt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,ft.width,ft.height,nt.depth,pt,kt,ft.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,At,ft.width,ft.height,nt.depth,0,pt,kt,ft.data)}else{N&&rt&&e.texStorage2D(r.TEXTURE_2D,yt,At,Gt[0].width,Gt[0].height);for(let it=0,J=Gt.length;it<J;it++)ft=Gt[it],E.format!==an?pt!==null?N?ct&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(r.TEXTURE_2D,it,At,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ft.width,ft.height,pt,kt,ft.data):e.texImage2D(r.TEXTURE_2D,it,At,ft.width,ft.height,0,pt,kt,ft.data)}else if(E.isDataArrayTexture)if(N){if(rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,At,nt.width,nt.height,nt.depth),ct)if(E.layerUpdates.size>0){const it=bl(nt.width,nt.height,E.format,E.type);for(const J of E.layerUpdates){const wt=nt.data.subarray(J*it/nt.data.BYTES_PER_ELEMENT,(J+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,pt,kt,wt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,kt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,pt,kt,nt.data);else if(E.isData3DTexture)N?(rt&&e.texStorage3D(r.TEXTURE_3D,yt,At,nt.width,nt.height,nt.depth),ct&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,kt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,pt,kt,nt.data);else if(E.isFramebufferTexture){if(rt)if(N)e.texStorage2D(r.TEXTURE_2D,yt,At,nt.width,nt.height);else{let it=nt.width,J=nt.height;for(let wt=0;wt<yt;wt++)e.texImage2D(r.TEXTURE_2D,wt,At,it,J,0,pt,kt,null),it>>=1,J>>=1}}else if(Gt.length>0){if(N&&rt){const it=Re(Gt[0]);e.texStorage2D(r.TEXTURE_2D,yt,At,it.width,it.height)}for(let it=0,J=Gt.length;it<J;it++)ft=Gt[it],N?ct&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,pt,kt,ft):e.texImage2D(r.TEXTURE_2D,it,At,pt,kt,ft);E.generateMipmaps=!1}else if(N){if(rt){const it=Re(nt);e.texStorage2D(r.TEXTURE_2D,yt,At,it.width,it.height)}ct&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,kt,nt)}else e.texImage2D(r.TEXTURE_2D,0,At,pt,kt,nt);g(E)&&p($),Rt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function tt(D,E,B){if(E.image.length!==6)return;const $=ve(D,E),et=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+B);const Y=n.get(et);if(et.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+B);const Rt=pe.getPrimaries(pe.workingColorSpace),ot=E.colorSpace===Kn?null:pe.getPrimaries(E.colorSpace),Tt=E.colorSpace===Kn||Rt===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!Mt&&!nt?pt[J]=v(E.image[J],!0,i.maxCubemapSize):pt[J]=nt?E.image[J].image:E.image[J],pt[J]=Se(E,pt[J]);const kt=pt[0],At=s.convert(E.format,E.colorSpace),ft=s.convert(E.type),Gt=y(E.internalFormat,At,ft,E.colorSpace),N=E.isVideoTexture!==!0,rt=Y.__version===void 0||$===!0,ct=et.dataReady;let yt=T(E,kt);Wt(r.TEXTURE_CUBE_MAP,E);let it;if(Mt){N&&rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,yt,Gt,kt.width,kt.height);for(let J=0;J<6;J++){it=pt[J].mipmaps;for(let wt=0;wt<it.length;wt++){const Ht=it[wt];E.format!==an?At!==null?N?ct&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,Ht.width,Ht.height,At,Ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,Gt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,Ht.width,Ht.height,At,ft,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,Gt,Ht.width,Ht.height,0,At,ft,Ht.data)}}}else{if(it=E.mipmaps,N&&rt){it.length>0&&yt++;const J=Re(pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,yt,Gt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){N?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,At,ft,pt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,pt[J].width,pt[J].height,0,At,ft,pt[J].data);for(let wt=0;wt<it.length;wt++){const _e=it[wt].image[J].image;N?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,_e.width,_e.height,At,ft,_e.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,Gt,_e.width,_e.height,0,At,ft,_e.data)}}else{N?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At,ft,pt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Gt,At,ft,pt[J]);for(let wt=0;wt<it.length;wt++){const Ht=it[wt];N?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,At,ft,Ht.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,Gt,At,ft,Ht.image[J])}}}g(E)&&p(r.TEXTURE_CUBE_MAP),Y.__version=et.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function vt(D,E,B,$,et,Y){const Rt=s.convert(B.format,B.colorSpace),ot=s.convert(B.type),Tt=y(B.internalFormat,Rt,ot,B.colorSpace),Mt=n.get(E),nt=n.get(B);if(nt.__renderTarget=E,!Mt.__hasExternalTextures){const pt=Math.max(1,E.width>>Y),kt=Math.max(1,E.height>>Y);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,Tt,pt,kt,E.depth,0,Rt,ot,null):e.texImage2D(et,Y,Tt,pt,kt,0,Rt,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),W(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,et,nt.__webglTexture,0,xe(E)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,et,nt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(D,E,B){if(r.bindRenderbuffer(r.RENDERBUFFER,D),E.depthBuffer){const $=E.depthTexture,et=$&&$.isDepthTexture?$.type:null,Y=_(E.stencilBuffer,et),Rt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=xe(E);W(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ot,Y,E.width,E.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,ot,Y,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Y,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,D)}else{const $=E.textures;for(let et=0;et<$.length;et++){const Y=$[et],Rt=s.convert(Y.format,Y.colorSpace),ot=s.convert(Y.type),Tt=y(Y.internalFormat,Rt,ot,Y.colorSpace),Mt=xe(E);B&&W(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Mt,Tt,E.width,E.height):W(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Mt,Tt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const et=$.__webglTexture,Y=xe(E);if(E.depthTexture.format===Is)W(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(E.depthTexture.format===Ls)W(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function te(D){const E=n.get(D),B=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const $=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=$}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const $=D.texture.mipmaps;$&&$.length>0?Pt(E.__webglFramebuffer[0],D):Pt(E.__webglFramebuffer,D)}else if(B){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=r.createRenderbuffer(),Ct(E.__webglDepthbuffer[$],D,!1);else{const et=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,Y)}}else{const $=D.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Ct(E.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(D,E,B){const $=n.get(D);E!==void 0&&vt($.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&te(D)}function I(D){const E=D.texture,B=n.get(D),$=n.get(E);D.addEventListener("dispose",S);const et=D.textures,Y=D.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=E.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)B.__webglFramebuffer[ot][Tt]=r.createFramebuffer()}else B.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)B.__webglFramebuffer[ot]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let ot=0,Tt=et.length;ot<Tt;ot++){const Mt=n.get(et[ot]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&W(D)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){const Tt=et[ot];B.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Mt=s.convert(Tt.format,Tt.colorSpace),nt=s.convert(Tt.type),pt=y(Tt.internalFormat,Mt,nt,Tt.colorSpace,D.isXRRenderTarget===!0),kt=xe(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,pt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Ct(B.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)vt(B.__webglFramebuffer[ot][Tt],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt);else vt(B.__webglFramebuffer[ot],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ot=0,Tt=et.length;ot<Tt;ot++){const Mt=et[ot],nt=n.get(Mt);let pt=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),Wt(pt,Mt),vt(B.__webglFramebuffer,D,Mt,r.COLOR_ATTACHMENT0+ot,pt,0),g(Mt)&&p(pt)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Wt(ot,E),E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)vt(B.__webglFramebuffer[Tt],D,E,r.COLOR_ATTACHMENT0,ot,Tt);else vt(B.__webglFramebuffer,D,E,r.COLOR_ATTACHMENT0,ot,0);g(E)&&p(ot),e.unbindTexture()}D.depthBuffer&&te(D)}function ye(D){const E=D.textures;for(let B=0,$=E.length;B<$;B++){const et=E[B];if(g(et)){const Y=x(D),Rt=n.get(et).__webglTexture;e.bindTexture(Y,Rt),p(Y),e.unbindTexture()}}}const Vt=[],Lt=[];function Et(D){if(D.samples>0){if(W(D)===!1){const E=D.textures,B=D.width,$=D.height;let et=r.COLOR_BUFFER_BIT;const Y=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(D),ot=E.length>1;if(ot)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Tt=D.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const nt=n.get(E[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,et,r.NEAREST),l===!0&&(Vt.length=0,Lt.length=0,Vt.push(r.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Vt.push(Y),Lt.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Lt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const nt=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function xe(D){return Math.min(i.maxSamples,D.samples)}function W(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Se(D,E){const B=D.colorSpace,$=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||B!==us&&B!==Kn&&(pe.getTransfer(B)===Me?($!==an||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=W}function tm(r,t){function e(n,i=Kn){let s;const a=pe.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===So)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return r.BYTE;if(n===dc)return r.SHORT;if(n===Ps)return r.UNSIGNED_SHORT;if(n===bo)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===ei)return r.HALF_FLOAT;if(n===gc)return r.ALPHA;if(n===vc)return r.RGB;if(n===an)return r.RGBA;if(n===Is)return r.DEPTH_COMPONENT;if(n===Ls)return r.DEPTH_STENCIL;if(n===Us)return r.RED;if(n===To)return r.RED_INTEGER;if(n===Pr)return r.RG;if(n===Ao)return r.RG_INTEGER;if(n===Co)return r.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===vr)if(a===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===Ha||n===Va)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Ga||n===qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===Ga)return a===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qa)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===Ya||n===$a||n===ja||n===Ka||n===Za||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xa)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oo||n===lo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ao)return a===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===co)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const em=`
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

}`;class im{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ee({vertexShader:em,fragmentShader:nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sm extends ds{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new im,p={},x=e.getContextAttributes();let y=null,_=null;const T=[],w=[],S=new ne;let C=null;const b=new yn;b.viewport=new Qt;const M=new yn;M.viewport=new Qt;const P=[b,M],U=new bu;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=T[K];return tt===void 0&&(tt=new oa,T[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=T[K];return tt===void 0&&(tt=new oa,T[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=T[K];return tt===void 0&&(tt=new oa,T[K]=tt),tt.getHandSpace()};function G(K){const tt=w.indexOf(K.inputSource);if(tt===-1)return;const vt=T[tt];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){const tt=w[K];tt!==null&&(w[K]=null,T[K].disconnect(tt))}k=null,O=null,g.reset();for(const K in p)delete p[K];t.setRenderTarget(y),d=null,u=null,f=null,i=null,_=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,Pt=null;x.depth&&(Pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?Ls:Is,Ct=x.stencil?Ds:mi);const te={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(te),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ln(u.textureWidth,u.textureHeight,{format:an,type:Dn,depthTexture:new Uo(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ln(d.framebufferWidth,d.framebufferHeight,{format:an,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(K){for(let tt=0;tt<K.removed.length;tt++){const vt=K.removed[tt],Ct=w.indexOf(vt);Ct>=0&&(w[Ct]=null,T[Ct].disconnect(vt))}for(let tt=0;tt<K.added.length;tt++){const vt=K.added[tt];let Ct=w.indexOf(vt);if(Ct===-1){for(let te=0;te<T.length;te++)if(te>=w.length){w.push(vt),Ct=te;break}else if(w[te]===null){w[te]=vt,Ct=te;break}if(Ct===-1)break}const Pt=T[Ct];Pt&&Pt.connect(vt)}}const q=new R,ut=new R;function _t(K,tt,vt){q.setFromMatrixPosition(tt.matrixWorld),ut.setFromMatrixPosition(vt.matrixWorld);const Ct=q.distanceTo(ut),Pt=tt.projectionMatrix.elements,te=vt.projectionMatrix.elements,Ie=Pt[14]/(Pt[10]-1),I=Pt[14]/(Pt[10]+1),ye=(Pt[9]+1)/Pt[5],Vt=(Pt[9]-1)/Pt[5],Lt=(Pt[8]-1)/Pt[0],Et=(te[8]+1)/te[0],xe=Ie*Lt,W=Ie*Et,Z=Ct/(-Lt+Et),Se=Z*-Lt;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Se),K.translateZ(Z),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pt[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Re=Ie+Z,D=I+Z,E=xe-Se,B=W+(Ct-Se),$=ye*I/D*Re,et=Vt*I/D*Re;K.projectionMatrix.makePerspective(E,B,$,et,Re,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function St(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let tt=K.near,vt=K.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),U.near=M.near=b.near=tt,U.far=M.far=b.far=vt,(k!==U.near||O!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,O=U.far),U.layers.mask=K.layers.mask|6,b.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;const Ct=K.parent,Pt=U.cameras;St(U,Ct);for(let te=0;te<Pt.length;te++)St(Pt[te],Ct);Pt.length===2?_t(U,b,M):U.projectionMatrix.copy(b.projectionMatrix),Wt(K,U,Ct)};function Wt(K,tt,vt){vt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let ve=null;function oe(K,tt){if(h=tt.getViewerPose(c||a),m=tt,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ct=!1;vt.length!==U.cameras.length&&(U.cameras.length=0,Ct=!0);for(let I=0;I<vt.length;I++){const ye=vt[I];let Vt=null;if(d!==null)Vt=d.getViewport(ye);else{const Et=f.getViewSubImage(u,ye);Vt=Et.viewport,I===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let Lt=P[I];Lt===void 0&&(Lt=new yn,Lt.layers.enable(I),Lt.viewport=new Qt,P[I]=Lt),Lt.matrix.fromArray(ye.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ye.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),I===0&&(U.matrix.copy(Lt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ct===!0&&U.cameras.push(Lt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const I=f.getDepthInformation(vt[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(Pt&&Pt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<vt.length;I++){const ye=vt[I].camera;if(ye){let Vt=p[ye];Vt||(Vt=new Pc,p[ye]=Vt);const Lt=f.getCameraImage(ye);Vt.sourceTexture=Lt}}}}for(let vt=0;vt<T.length;vt++){const Ct=w[vt],Pt=T[vt];Ct!==null&&Pt!==void 0&&Pt.update(Ct,tt,c||a)}ve&&ve(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const le=new Dc;le.setAnimationLoop(oe),this.setAnimationLoop=function(K){ve=K},this.dispose=function(){}}}const Ei=new cn,rm=new Yt;function am(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ec(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,Ei.copy(_),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),g.envMapRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Ei)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function om(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(m(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(x,T);const w=t.render.frame;s[x.id]!==w&&(u(x),s[x.id]=w)}function h(x){const y=f();x.__bindingPointIndex=y;const _=r.createBuffer(),T=x.__size,w=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,T,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=i[x.id],_=x.uniforms,T=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,S=_.length;w<S;w++){const C=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,M=C.length;b<M;b++){const P=C[b];if(d(P,w,b,T)===!0){const U=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let G=0;G<k.length;G++){const X=k[G],Q=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,U+O,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,y,_,T){const w=x.value,S=y+"_"+_;if(T[S]===void 0)return typeof w=="number"||typeof w=="boolean"?T[S]=w:T[S]=w.clone(),!0;{const C=T[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(x){const y=x.uniforms;let _=0;const T=16;for(let S=0,C=y.length;S<C;S++){const b=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,P=b.length;M<P;M++){const U=b[M],k=Array.isArray(U.value)?U.value:[U.value];for(let O=0,G=k.length;O<G;O++){const X=k[O],Q=v(X),q=_%T,ut=q%Q.boundary,_t=q+ut;_+=ut,_t!==0&&T-_t<Q.storage&&(_+=T-_t),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Q.storage}}}const w=_%T;return w>0&&(_+=T-w),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class lm{constructor(t={}){const{canvas:e=Fh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=sn;let w=0,S=0,C=null,b=-1,M=null;const P=new Qt,U=new Qt;let k=null;const O=new Ft(0);let G=0,X=e.width,Q=e.height,q=1,ut=null,_t=null;const St=new Qt(0,0,X,Q),Wt=new Qt(0,0,X,Q);let ve=!1;const oe=new Dr;let le=!1,K=!1;const tt=new Yt,vt=new R,Ct=new Qt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Ie(){return C===null?q:1}let I=n;function ye(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",it,!1),I===null){const z="webgl2";if(I=ye(z,A),I===null)throw ye(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Vt,Lt,Et,xe,W,Z,Se,Re,D,E,B,$,et,Y,Rt,ot,Tt,Mt,nt,pt,kt,At,ft,Gt;function N(){Vt=new xp(I),Vt.init(),At=new tm(I,Vt),Lt=new up(I,Vt,t,At),Et=new J0(I,Vt),Lt.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),xe=new Mp(I),W=new B0,Z=new Q0(I,Vt,Et,W,Lt,At,xe),Se=new dp(_),Re=new vp(_),D=new Tu(I),ft=new cp(I,D),E=new _p(I,D,xe,ft),B=new bp(I,E,D,xe),nt=new wp(I,Lt,Z),ot=new fp(W),$=new k0(_,Se,Re,Vt,Lt,ft,ot),et=new am(_,W),Y=new H0,Rt=new Y0(Vt),Mt=new lp(_,Se,Re,Et,B,d,l),Tt=new K0(_,B,Lt),Gt=new om(I,xe,Lt,Et),pt=new hp(I,Vt,xe),kt=new yp(I,Vt,xe),xe.programs=$.programs,_.capabilities=Lt,_.extensions=Vt,_.properties=W,_.renderLists=Y,_.shadowMap=Tt,_.state=Et,_.info=xe}N();const rt=new sm(_,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(X,Q,!1))},this.getSize=function(A){return A.set(X,Q)},this.setSize=function(A,z,H=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,Q=z,e.width=Math.floor(A*q),e.height=Math.floor(z*q),H===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(X*q,Q*q).floor()},this.setDrawingBufferSize=function(A,z,H){X=A,Q=z,q=H,e.width=Math.floor(A*H),e.height=Math.floor(z*H),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(St)},this.setViewport=function(A,z,H,V){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,z,H,V),Et.viewport(P.copy(St).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Wt)},this.setScissor=function(A,z,H,V){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,z,H,V),Et.scissor(U.copy(Wt).multiplyScalar(q).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){Et.setScissorTest(ve=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,H=!0){let V=0;if(A){let F=!1;if(C!==null){const st=C.texture.format;F=st===Co||st===Ao||st===To}if(F){const st=C.texture.type,lt=st===Dn||st===mi||st===Ps||st===Ds||st===So||st===Eo,xt=Mt.getClearColor(),gt=Mt.getClearAlpha(),ht=xt.r,Ot=xt.g,It=xt.b;lt?(m[0]=ht,m[1]=Ot,m[2]=It,m[3]=gt,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=ht,v[1]=Ot,v[2]=It,v[3]=gt,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}z&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Mt.dispose(),Y.dispose(),Rt.dispose(),W.dispose(),Se.dispose(),Re.dispose(),B.dispose(),ft.dispose(),Gt.dispose(),$.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",un),rt.removeEventListener("sessionend",gs),fn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=xe.autoReset,z=Tt.enabled,H=Tt.autoUpdate,V=Tt.needsUpdate,F=Tt.type;N(),xe.autoReset=A,Tt.enabled=z,Tt.autoUpdate=H,Tt.needsUpdate=V,Tt.type=F}function it(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){const z=A.target;z.removeEventListener("dispose",J),wt(z)}function wt(A){Ht(A),W.remove(A)}function Ht(A){const z=W.get(A).programs;z!==void 0&&(z.forEach(function(H){$.releaseProgram(H)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,H,V,F,st){z===null&&(z=Pt);const lt=F.isMesh&&F.matrixWorld.determinant()<0,xt=j(A,z,H,V,F);Et.setMaterial(V,lt);let gt=H.index,ht=1;if(V.wireframe===!0){if(gt=E.getWireframeAttribute(H),gt===void 0)return;ht=2}const Ot=H.drawRange,It=H.attributes.position;let jt=Ot.start*ht,ue=(Ot.start+Ot.count)*ht;st!==null&&(jt=Math.max(jt,st.start*ht),ue=Math.min(ue,(st.start+st.count)*ht)),gt!==null?(jt=Math.max(jt,0),ue=Math.min(ue,gt.count)):It!=null&&(jt=Math.max(jt,0),ue=Math.min(ue,It.count));const Pe=ue-jt;if(Pe<0||Pe===1/0)return;ft.setup(F,V,xt,H,gt);let Kt,me=pt;if(gt!==null&&(Kt=D.get(gt),me=kt,me.setIndex(Kt)),F.isMesh)V.wireframe===!0?(Et.setLineWidth(V.wireframeLinewidth*Ie()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(F.isLine){let Ut=V.linewidth;Ut===void 0&&(Ut=1),Et.setLineWidth(Ut*Ie()),F.isLineSegments?me.setMode(I.LINES):F.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else F.isPoints?me.setMode(I.POINTS):F.isSprite&&me.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))me.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ut=F._multiDrawStarts,fe=F._multiDrawCounts,de=F._multiDrawCount,dn=gt?D.get(gt).bytesPerElement:1,Fi=W.get(V).currentProgram.getUniforms();for(let pn=0;pn<de;pn++)Fi.setValue(I,"_gl_DrawID",pn),me.render(Ut[pn]/dn,fe[pn])}else if(F.isInstancedMesh)me.renderInstances(jt,Pe,F.count);else if(H.isInstancedBufferGeometry){const Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,fe=Math.min(H.instanceCount,Ut);me.renderInstances(jt,Pe,fe)}else me.render(jt,Pe)};function _e(A,z,H){A.transparent===!0&&A.side===ge&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,ii(A,z,H),A.side=pi,A.needsUpdate=!0,ii(A,z,H),A.side=ge):ii(A,z,H)}this.compile=function(A,z,H=null){H===null&&(H=A),p=Rt.get(H),p.init(z),y.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),A!==H&&A.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const V=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const st=F.material;if(st)if(Array.isArray(st))for(let lt=0;lt<st.length;lt++){const xt=st[lt];_e(xt,H,F),V.add(xt)}else _e(st,H,F),V.add(st)}),p=y.pop(),V},this.compileAsync=function(A,z,H=null){const V=this.compile(A,z,H);return new Promise(F=>{function st(){if(V.forEach(function(lt){W.get(lt).currentProgram.isReady()&&V.delete(lt)}),V.size===0){F(A);return}setTimeout(st,10)}Vt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ce=null;function hn(A){ce&&ce(A)}function un(){fn.stop()}function gs(){fn.start()}const fn=new Dc;fn.setAnimationLoop(hn),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(A){ce=A,rt.setAnimationLoop(A),A===null?fn.stop():fn.start()},rt.addEventListener("sessionstart",un),rt.addEventListener("sessionend",gs),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(z),z=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,C),p=Rt.get(A,y.length),p.init(z),y.push(p),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),oe.setFromProjectionMatrix(tt,Fn,z.reversedDepth),K=this.localClippingEnabled,le=ot.init(this.clippingPlanes,K),g=Y.get(A,x.length),g.init(),x.push(g),rt.enabled===!0&&rt.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&Ni(st,z,-1/0,_.sortObjects)}Ni(A,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ut,_t),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&Mt.addToRenderList(g,A),this.info.render.frame++,le===!0&&ot.beginShadows();const H=p.state.shadowsArray;Tt.render(H,A,z),le===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,F=g.transmissive;if(p.setupLights(),z.isArrayCamera){const st=z.cameras;if(F.length>0)for(let lt=0,xt=st.length;lt<xt;lt++){const gt=st[lt];ni(V,F,A,gt)}te&&Mt.render(A);for(let lt=0,xt=st.length;lt<xt;lt++){const gt=st[lt];zi(g,A,gt,gt.viewport)}}else F.length>0&&ni(V,F,A,z),te&&Mt.render(A),zi(g,A,z);C!==null&&S===0&&(Z.updateMultisampleRenderTarget(C),Z.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,z),ft.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],le===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ni(A,z,H,V){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||oe.intersectsSprite(A)){V&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);const lt=B.update(A),xt=A.material;xt.visible&&g.push(A,lt,xt,H,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||oe.intersectsObject(A))){const lt=B.update(A),xt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ct.copy(lt.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(xt)){const gt=lt.groups;for(let ht=0,Ot=gt.length;ht<Ot;ht++){const It=gt[ht],jt=xt[It.materialIndex];jt&&jt.visible&&g.push(A,lt,jt,H,Ct.z,It)}}else xt.visible&&g.push(A,lt,xt,H,Ct.z,null)}}const st=A.children;for(let lt=0,xt=st.length;lt<xt;lt++)Ni(st[lt],z,H,V)}function zi(A,z,H,V){const F=A.opaque,st=A.transmissive,lt=A.transparent;p.setupLightsView(H),le===!0&&ot.setGlobalState(_.clippingPlanes,H),V&&Et.viewport(P.copy(V)),F.length>0&&vi(F,z,H),st.length>0&&vi(st,z,H),lt.length>0&&vi(lt,z,H),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ni(A,z,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?ei:Dn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const st=p.state.transmissionRenderTarget[V.id],lt=V.viewport||P;st.setSize(lt.z*_.transmissionResolutionScale,lt.w*_.transmissionResolutionScale);const xt=_.getRenderTarget(),gt=_.getActiveCubeFace(),ht=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(O),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),te&&Mt.render(H);const Ot=_.toneMapping;_.toneMapping=di;const It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),le===!0&&ot.setGlobalState(_.clippingPlanes,V),vi(A,H,V),Z.updateMultisampleRenderTarget(st),Z.updateRenderTargetMipmap(st),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ue=0,Pe=z.length;ue<Pe;ue++){const Kt=z[ue],me=Kt.object,Ut=Kt.geometry,fe=Kt.material,de=Kt.group;if(fe.side===ge&&me.layers.test(V.layers)){const dn=fe.side;fe.side=tn,fe.needsUpdate=!0,vs(me,H,V,Ut,fe,de),fe.side=dn,fe.needsUpdate=!0,jt=!0}}jt===!0&&(Z.updateMultisampleRenderTarget(st),Z.updateRenderTargetMipmap(st))}_.setRenderTarget(xt,gt,ht),_.setClearColor(O,G),It!==void 0&&(V.viewport=It),_.toneMapping=Ot}function vi(A,z,H){const V=z.isScene===!0?z.overrideMaterial:null;for(let F=0,st=A.length;F<st;F++){const lt=A[F],xt=lt.object,gt=lt.geometry,ht=lt.group;let Ot=lt.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),xt.layers.test(H.layers)&&vs(xt,z,H,gt,Ot,ht)}}function vs(A,z,H,V,F,st){A.onBeforeRender(_,z,H,V,F,st),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(_,z,H,V,A,st),F.transparent===!0&&F.side===ge&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,_.renderBufferDirect(H,z,V,F,A,st),F.side=pi,F.needsUpdate=!0,_.renderBufferDirect(H,z,V,F,A,st),F.side=ge):_.renderBufferDirect(H,z,V,F,A,st),A.onAfterRender(_,z,H,V,F,st)}function ii(A,z,H){z.isScene!==!0&&(z=Pt);const V=W.get(A),F=p.state.lights,st=p.state.shadowsArray,lt=F.state.version,xt=$.getParameters(A,F.state,st,z,H),gt=$.getProgramCacheKey(xt);let ht=V.programs;V.environment=A.isMeshStandardMaterial?z.environment:null,V.fog=z.fog,V.envMap=(A.isMeshStandardMaterial?Re:Se).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ht===void 0&&(A.addEventListener("dispose",J),ht=new Map,V.programs=ht);let Ot=ht.get(gt);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===lt)return L(A,xt),Ot}else xt.uniforms=$.getUniforms(A),A.onBeforeCompile(xt,_),Ot=$.acquireProgram(xt,gt),ht.set(gt,Ot),V.uniforms=xt.uniforms;const It=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=ot.uniform),L(A,xt),V.needsLights=$t(A),V.lightsStateVersion=lt,V.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function xi(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=xr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function L(A,z){const H=W.get(A);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function j(A,z,H,V,F){z.isScene!==!0&&(z=Pt),Z.resetTextureUnits();const st=z.fog,lt=V.isMeshStandardMaterial?z.environment:null,xt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:us,gt=(V.isMeshStandardMaterial?Re:Se).get(V.envMap||lt),ht=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ot=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),It=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,ue=!!H.morphAttributes.color;let Pe=di;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const Kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=Kt!==void 0?Kt.length:0,Ut=W.get(V),fe=p.state.lights;if(le===!0&&(K===!0||A!==M)){const je=A===M&&V.id===b;ot.setState(V,A,je)}let de=!1;V.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==fe.state.version||Ut.outputColorSpace!==xt||F.isBatchedMesh&&Ut.batching===!1||!F.isBatchedMesh&&Ut.batching===!0||F.isBatchedMesh&&Ut.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ut.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ut.instancing===!1||!F.isInstancedMesh&&Ut.instancing===!0||F.isSkinnedMesh&&Ut.skinning===!1||!F.isSkinnedMesh&&Ut.skinning===!0||F.isInstancedMesh&&Ut.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ut.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ut.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ut.instancingMorph===!1&&F.morphTexture!==null||Ut.envMap!==gt||V.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ot.numPlanes||Ut.numIntersection!==ot.numIntersection)||Ut.vertexAlphas!==ht||Ut.vertexTangents!==Ot||Ut.morphTargets!==It||Ut.morphNormals!==jt||Ut.morphColors!==ue||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==me)&&(de=!0):(de=!0,Ut.__version=V.version);let dn=Ut.currentProgram;de===!0&&(dn=ii(V,z,F));let Fi=!1,pn=!1,xs=!1;const De=dn.getUniforms(),vn=Ut.uniforms;if(Et.useProgram(dn.program)&&(Fi=!0,pn=!0,xs=!0),V.id!==b&&(b=V.id,pn=!0),Fi||M!==A){Et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),De.setValue(I,"projectionMatrix",A.projectionMatrix),De.setValue(I,"viewMatrix",A.matrixWorldInverse);const en=De.map.cameraPosition;en!==void 0&&en.setValue(I,vt.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&De.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&De.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,pn=!0,xs=!0)}if(F.isSkinnedMesh){De.setOptional(I,F,"bindMatrix"),De.setOptional(I,F,"bindMatrixInverse");const je=F.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),De.setValue(I,"boneTexture",je.boneTexture,Z))}F.isBatchedMesh&&(De.setOptional(I,F,"batchingTexture"),De.setValue(I,"batchingTexture",F._matricesTexture,Z),De.setOptional(I,F,"batchingIdTexture"),De.setValue(I,"batchingIdTexture",F._indirectTexture,Z),De.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&De.setValue(I,"batchingColorTexture",F._colorsTexture,Z));const xn=H.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&nt.update(F,H,dn),(pn||Ut.receiveShadow!==F.receiveShadow)&&(Ut.receiveShadow=F.receiveShadow,De.setValue(I,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(vn.envMap.value=gt,vn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),pn&&(De.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&dt(vn,xs),st&&V.fog===!0&&et.refreshFogUniforms(vn,st),et.refreshMaterialUniforms(vn,V,q,Q,p.state.transmissionRenderTarget[A.id]),xr.upload(I,xi(Ut),vn,Z)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xr.upload(I,xi(Ut),vn,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&De.setValue(I,"center",F.center),De.setValue(I,"modelViewMatrix",F.modelViewMatrix),De.setValue(I,"normalMatrix",F.normalMatrix),De.setValue(I,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const je=V.uniformsGroups;for(let en=0,Fr=je.length;en<Fr;en++){const _i=je[en];Gt.update(_i,dn),Gt.bind(_i,dn)}}return dn}function dt(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function $t(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,z,H){const V=W.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(A.texture).__webglTexture=z,W.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const H=W.get(A);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};const Le=I.createFramebuffer();this.setRenderTarget=function(A,z=0,H=0){C=A,w=z,S=H;let V=!0,F=null,st=!1,lt=!1;if(A){const gt=W.get(A);if(gt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(gt.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(gt.__hasExternalTextures)Z.rebindTextures(A,W.get(A.texture).__webglTexture,W.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const It=A.depthTexture;if(gt.__boundDepthTexture!==It){if(It!==null&&W.has(It)&&(A.width!==It.image.width||A.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}const ht=A.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(lt=!0);const Ot=W.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?F=Ot[z][H]:F=Ot[z],st=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?F=W.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[H]:F=Ot,P.copy(A.viewport),U.copy(A.scissor),k=A.scissorTest}else P.copy(St).multiplyScalar(q).floor(),U.copy(Wt).multiplyScalar(q).floor(),k=ve;if(H!==0&&(F=Le),Et.bindFramebuffer(I.FRAMEBUFFER,F)&&V&&Et.drawBuffers(A,F),Et.viewport(P),Et.scissor(U),Et.setScissorTest(k),st){const gt=W.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,H)}else if(lt){const gt=z;for(let ht=0;ht<A.textures.length;ht++){const Ot=W.get(A.textures[ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ht,Ot.__webglTexture,H,gt)}}else if(A!==null&&H!==0){const gt=W.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gt.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(A,z,H,V,F,st,lt,xt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){Et.bindFramebuffer(I.FRAMEBUFFER,gt);try{const ht=A.textures[xt],Ot=ht.format,It=ht.type;if(!Lt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-V&&H>=0&&H<=A.height-F&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(z,H,V,F,At.convert(Ot),At.convert(It),st))}finally{const ht=C!==null?W.get(C).__webglFramebuffer:null;Et.bindFramebuffer(I.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(A,z,H,V,F,st,lt,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=W.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt)if(z>=0&&z<=A.width-V&&H>=0&&H<=A.height-F){Et.bindFramebuffer(I.FRAMEBUFFER,gt);const ht=A.textures[xt],Ot=ht.format,It=ht.type;if(!Lt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(z,H,V,F,At.convert(Ot),At.convert(It),0);const ue=C!==null?W.get(C).__webglFramebuffer:null;Et.bindFramebuffer(I.FRAMEBUFFER,ue);const Pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kh(I,Pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(jt),I.deleteSync(Pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,H=0){const V=Math.pow(2,-H),F=Math.floor(A.image.width*V),st=Math.floor(A.image.height*V),lt=z!==null?z.x:0,xt=z!==null?z.y:0;Z.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,lt,xt,F,st),Et.unbindTexture()};const Ae=I.createFramebuffer(),Ue=I.createFramebuffer();this.copyTextureToTexture=function(A,z,H=null,V=null,F=0,st=null){st===null&&(F!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=F,F=0):st=0);let lt,xt,gt,ht,Ot,It,jt,ue,Pe;const Kt=A.isCompressedTexture?A.mipmaps[st]:A.image;if(H!==null)lt=H.max.x-H.min.x,xt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,ht=H.min.x,Ot=H.min.y,It=H.isBox3?H.min.z:0;else{const xn=Math.pow(2,-F);lt=Math.floor(Kt.width*xn),xt=Math.floor(Kt.height*xn),A.isDataArrayTexture?gt=Kt.depth:A.isData3DTexture?gt=Math.floor(Kt.depth*xn):gt=1,ht=0,Ot=0,It=0}V!==null?(jt=V.x,ue=V.y,Pe=V.z):(jt=0,ue=0,Pe=0);const me=At.convert(z.format),Ut=At.convert(z.type);let fe;z.isData3DTexture?(Z.setTexture3D(z,0),fe=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Z.setTexture2DArray(z,0),fe=I.TEXTURE_2D_ARRAY):(Z.setTexture2D(z,0),fe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const de=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Fi=I.getParameter(I.UNPACK_SKIP_PIXELS),pn=I.getParameter(I.UNPACK_SKIP_ROWS),xs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Kt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ot),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);const De=A.isDataArrayTexture||A.isData3DTexture,vn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const xn=W.get(A),je=W.get(z),en=W.get(xn.__renderTarget),Fr=W.get(je.__renderTarget);Et.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),Et.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let _i=0;_i<gt;_i++)De&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(A).__webglTexture,F,It+_i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(z).__webglTexture,st,Pe+_i)),I.blitFramebuffer(ht,Ot,lt,xt,jt,ue,lt,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);Et.bindFramebuffer(I.READ_FRAMEBUFFER,null),Et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||A.isRenderTargetTexture||W.has(A)){const xn=W.get(A),je=W.get(z);Et.bindFramebuffer(I.READ_FRAMEBUFFER,Ae),Et.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ue);for(let en=0;en<gt;en++)De?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,F,It+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,F),vn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,st,Pe+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,st),F!==0?I.blitFramebuffer(ht,Ot,lt,xt,jt,ue,lt,xt,I.COLOR_BUFFER_BIT,I.NEAREST):vn?I.copyTexSubImage3D(fe,st,jt,ue,Pe+en,ht,Ot,lt,xt):I.copyTexSubImage2D(fe,st,jt,ue,ht,Ot,lt,xt);Et.bindFramebuffer(I.READ_FRAMEBUFFER,null),Et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(fe,st,jt,ue,Pe,lt,xt,gt,me,Ut,Kt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(fe,st,jt,ue,Pe,lt,xt,gt,me,Kt.data):I.texSubImage3D(fe,st,jt,ue,Pe,lt,xt,gt,me,Ut,Kt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,jt,ue,lt,xt,me,Ut,Kt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,jt,ue,Kt.width,Kt.height,me,Kt.data):I.texSubImage2D(I.TEXTURE_2D,st,jt,ue,lt,xt,me,Ut,Kt);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fi),I.pixelStorei(I.UNPACK_SKIP_ROWS,pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,xs),st===0&&z.generateMipmaps&&I.generateMipmap(fe),Et.unbindTexture()},this.initRenderTarget=function(A){W.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,Et.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}class cm{c;out;noise;wind;water;rainG;fireG;vol=.7;bt=3;mt=6;pad;start(){if(this.c){this.c.resume();return}const t=window.AudioContext;if(!t)return;const e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.vol;const n=e.createDynamicsCompressor();this.out.connect(n).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);const i=this.noise.getChannelData(0);let s=0;for(let o=0;o<i.length;o++)s=s*.96+(Math.random()*2-1)*.28,i[o]=s;const a=(o,l,c)=>{const h=e.createBufferSource();h.buffer=this.noise,h.loop=!0;const f=e.createBiquadFilter();f.type=o,f.frequency.value=l,f.Q.value=c;const u=e.createGain();return u.gain.value=0,h.connect(f).connect(u).connect(this.out),h.start(),{g:u,f}};this.wind=a("bandpass",420,.6),this.water=a("lowpass",1500,.3).g,this.pad=e.createGain(),this.pad.gain.value=.05,this.pad.connect(this.out)}weather(t,e,n,i){const s=this.c;if(s){if(!this.rainG){const a=(o,l,c)=>{const h=s.createBufferSource(),f=s.createBiquadFilter(),u=s.createGain();return h.buffer=this.noise,h.loop=!0,f.type=o,f.frequency.value=l,f.Q.value=c,u.gain.value=0,h.connect(f).connect(u).connect(this.out),h.start(0,1),u};this.rainG=a("highpass",1900,.4),this.fireG=a("bandpass",620,.7)}this.rainG.gain.setTargetAtTime(t*(e?.12:1.25)*(n?.2:1),s.currentTime,.4),this.fireG.gain.setTargetAtTime(i*(.45+Math.random()*.25),s.currentTime,.12),this.wet=t}}wet=0;volume(t){this.vol=t,this.c&&this.out.gain.setTargetAtTime(t,this.c.currentTime,.1)}suspend(t){this.c&&(t?this.c.suspend():this.c.resume())}burst(t,e,n,i,s="bandpass",a=e){const o=this.c;if(!o)return;const l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),f=o.currentTime;l.buffer=this.noise,c.type=s,c.frequency.setValueAtTime(e,f),c.frequency.exponentialRampToValueAtTime(Math.max(30,a),f+t),c.Q.value=n,h.gain.setValueAtTime(0,f),h.gain.linearRampToValueAtTime(i,f+.008),h.gain.exponentialRampToValueAtTime(.001,f+t),l.connect(c).connect(h).connect(this.out),l.start(f,Math.random()*2,t+.05)}tone(t,e,n,i=0,s="sine",a=t,o,l=.01){const c=this.c;if(!c)return;const h=c.createOscillator(),f=c.createGain(),u=c.currentTime+i;h.type=s,h.frequency.setValueAtTime(t,u),a!==t&&h.frequency.exponentialRampToValueAtTime(a,u+e),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(n,u+l),f.gain.exponentialRampToValueAtTime(8e-4,u+e),h.connect(f).connect(o??this.out),h.start(u),h.stop(u+e+.05)}step(t,e){const n={grass:[900,.7,.1],rock:[1700,1.1,.07],water:[700,.5,.12],wood:[330,2.2,.07],snow:[2400,.6,.13]}[t];this.burst(n[2],n[0]*(.85+Math.random()*.3),n[1],.16*e),this.burst(.06,110,1,.22*e,"lowpass")}sfx(t,e=1){switch(t){case"thunder":this.burst(.5,900,.5,.9*e,"lowpass",120),this.burst(3.2,190,.5,1.1*e,"lowpass",38),this.tone(58,2.4,.22*e,.05,"sine",30);break;case"zap":this.burst(.16,3600,1.4,.5,"bandpass",900),this.tone(1500,.12,.07,0,"sawtooth",240);break;case"ignite":this.burst(.8,300,.6,.7,"bandpass",1300),this.tone(110,.5,.12,0,"triangle",60);break;case"freeze":[1760,2349,3136,3951].forEach((n,i)=>this.tone(n,.5,.045,i*.045,"triangle")),this.burst(.3,4200,1.2,.2);break;case"shatter":this.burst(.35,5200,.8,.5,"highpass",2600),[2637,3520,4699].forEach((n,i)=>this.tone(n,.25,.05,i*.03,"triangle"));break;case"elem":[[523,784],[392,659],[784,1175],[622,932]][e|0].forEach((n,i)=>this.tone(n,.35,.08,i*.07,"triangle"));break;case"slide":this.burst(.3,800,.9,.35,"bandpass",300);break;case"jump":this.burst(.16,700,.8,.12,"bandpass",1500);break;case"dodge":this.burst(.3,500,.7,.3,"bandpass",1700);break;case"land":this.burst(.18,180,.8,Math.min(.9,.15+e*.04),"lowpass",70);break;case"glide":this.burst(.5,300,.6,.5,"bandpass",900);break;case"glideEnd":this.burst(.25,800,.6,.25,"bandpass",300);break;case"splash":this.burst(.7,1800,.4,.5*e,"lowpass",350);break;case"hurt":this.tone(170,.25,.25,0,"triangle",80),this.burst(.15,300,1,.4,"lowpass");break;case"pick":this.tone(880,.18,.09),this.tone(1318,.3,.08,.07);break;case"chest":[523,659,784,1046].forEach((n,i)=>this.tone(n,.7,.09,.25+i*.09,"triangle")),this.burst(.5,260,3,.25,"bandpass",420);break;case"crystal":[659,988,1319,1976].forEach((n,i)=>this.tone(n,1.6,.06,i*.1));break;case"place":[392,587,784].forEach((n,i)=>this.tone(n,2.2,.06,i*.16,"triangle",n,void 0,.05));break;case"swingStart":this.burst(.16,900,.9,.2+e*.05,"bandpass",2600);break;case"hit":this.burst(.1,1500,.8,.5,"bandpass",500),this.tone(190,.1,.2,0,"triangle",90);break;case"hitHeavy":this.burst(.2,900,.7,.8,"bandpass",220),this.tone(150,.2,.32,0,"triangle",55);break;case"parry":[2100,3170,4250].forEach((n,i)=>this.tone(n,.5-i*.1,.09,0,"triangle")),this.burst(.08,3800,1,.4);break;case"block":this.tone(620,.14,.12,0,"triangle",380),this.burst(.1,1300,1,.4);break;case"evade":this.tone(1200,.5,.06,0,"sine",420),this.burst(.5,2400,.6,.25,"bandpass",500);break;case"charge":this.tone(140,.4,.1,0,"triangle",260);break;case"alert":this.tone(330,.12,.09,0,"triangle"),this.tone(495,.22,.09,.1,"triangle");break;case"shot":this.burst(.35,600,.8,.4,"bandpass",1900);break;case"boom":this.burst(.5,240,.6,.75*e,"lowpass",45),this.tone(75,.45,.35*Math.min(e,1.2),0,"sine",32);break;case"roar":this.burst(1.5,260,1.4,.8,"bandpass",110),this.tone(82,1.4,.2,0,"sawtooth",46);break;case"stun":[880,740,622].forEach((n,i)=>this.tone(n,.2,.06,i*.07,"triangle"));break;case"crumble":this.burst(.7,520,.6,.6,"lowpass",90),this.burst(.35,1600,.8,.25,"bandpass",500);break;case"gale":this.burst(1.1,400,.5,.9,"bandpass",2800),[392,587,880].forEach((n,i)=>this.tone(n,1,.07,i*.05,"triangle"));break;case"ready":this.tone(784,.25,.07),this.tone(1175,.4,.07,.09);break;case"levelup":[523,659,784,1046,1319].forEach((n,i)=>this.tone(n,.9,.08,i*.08,"triangle"));break;case"forge":[0,.22,.44].forEach(n=>{this.tone(1760,.3,.09,n,"triangle",1500),this.tone(2790,.2,.05,n)});break;case"lamp":[196,294,392,587,784,1175].forEach((n,i)=>this.tone(n,3,.07,i*.14,"triangle",n,void 0,.05)),this.burst(1.6,300,.5,.5,"bandpass",2200);break;case"ring":this.tone(988,.16,.07),this.tone(1480,.35,.07,.06);break;case"fail":this.tone(330,.3,.09,0,"triangle",247),this.tone(220,.5,.09,.2,"triangle",165);break;case"ui":this.tone(620,.07,.05);break;case"climb":this.burst(.1,1400,1,.12);break;case"tired":this.burst(.5,700,1.4,.25,"bandpass",400);break;case"heal":[523,784].forEach((n,i)=>this.tone(n,.5,.07,i*.1));break}}drum(t,e){if(!this.c)return;const i=t%16,s=e>1?[0,3,6,8,11,14]:[0,6,8,14],a=i%2===0;s.includes(i)&&(this.tone(92,.28,.24,0,"sine",44,this.out),this.burst(.1,300,.8,.14,"lowpass",90)),(i===4||i===12)&&(this.tone(180,.16,.12,0,"triangle",110),this.burst(.09,1100,.8,.12)),a&&this.burst(.03,5200,1.2,.05);const o=Math.floor(t/16)%4,l=(e>1?[73.4,73.4,87.3,65.4]:[98,98,87.3,110])[o];i%4===0&&this.tone(l,.42,.11,0,"triangle",l,void 0,.02),e>1&&i%2===1&&this.tone(l*[2,3,2.4,3][(i>>1)%4],.16,.035,0,"sawtooth")}ambient(t,e,n,i,s,a,o){const l=this.c;if(!l)return;const c=l.currentTime;if(this.wind.g.gain.setTargetAtTime(o?.02:(.1+Math.min(.6,e*e*.0036)+Math.min(.22,n*.0012))*(a?.2:1)*(.8+.3*Math.sin(c*.4)),c,.3),this.wind.f.frequency.setTargetAtTime(o?160:320+e*32,c,.3),this.water.gain.setTargetAtTime(o?.5:i*.75,c,.4),(this.bt-=t)<0&&!a&&!o&&this.wet<.15)if(this.bt=s>.5?.5+Math.random()*1.6:1.5+Math.random()*6,s>.5)for(let h=0;h<3;h++)this.tone(4100+Math.random()*90,.035,.009,h*.055);else{const h=2300+Math.random()*1900,f=1+Math.floor(Math.random()*5);for(let u=0;u<f;u++)this.tone(h*(1+Math.random()*.2),.09,.014,u*(.09+Math.random()*.06),"sine",h*(.75+Math.random()*.6))}if((this.mt-=t)<0){this.mt=7.5;const h=s>.5?[220,261.6,329.6,392,493.9]:[196,246.9,293.7,370,440,587.3],f=h[Math.floor(Math.random()*3)];if(Math.random()<.72)for(const[u,d]of[[f/2,.5],[f,.42],[f*1.5,.3]])this.tone(u,9,d,0,"sine",u,this.pad,3);if(Math.random()<.6){let u=1;for(let d=0;d<4;d++)this.tone(h[Math.floor(Math.random()*h.length)]*2,3.5,.32,u,"triangle",void 0,this.pad,.04),u+=[.6,.9,1.2][Math.floor(Math.random()*3)]}}}}const bt=(r,t=0,e=1)=>r<t?t:r>e?e:r,Bt=(r,t,e)=>r+(t-r)*e,se=(r,t,e)=>{const n=bt((e-r)/(t-r));return n*n*(3-2*n)},qt=(r,t,e,n)=>Bt(r,t,1-Math.exp(-e*n)),Ce=r=>(r=(r+Math.PI)%(Math.PI*2),(r<0?r+Math.PI*2:r)-Math.PI),Jt=(r,t,e=0)=>{let n=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296},Tr=r=>()=>{r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function hm(r,t,e,n=0){const i=Math.floor(r),s=Math.floor(t),a=Math.floor(e);let o=r-i,l=t-s,c=e-a;o=o*o*(3-2*o),l=l*l*(3-2*l),c=c*c*(3-2*c);const h=(f,u,d)=>Jt(i+f,s+u,a+d+n*57);return Bt(Bt(Bt(h(0,0,0),h(1,0,0),o),Bt(h(0,1,0),h(1,1,0),o),l),Bt(Bt(h(0,0,1),h(1,0,1),o),Bt(h(0,1,1),h(1,1,1),o),l),c)}const $l=(r,t,e,n=4,i=0)=>{let s=0,a=.5,o=0;for(let l=0;l<n;l++)s+=a*hm(r,t,e,i+l),o+=a,a*=.5,r*=2.03,t*=2.03,e*=2.03;return s/o};class um{constructor(t,e){this.cam=t,this.w=e}cam;w;yaw=0;pitch=.16;dist=4.6;cur=4.6;t=new R;o=new R;d=new R;idle=9;shake=0;auto=!0;lock=null;far=0;init=!1;fov=58;drag(t,e){this.yaw=Ce(this.yaw-t),this.pitch=bt(this.pitch+e,-1.15,1.35),this.idle=0}zoom(t){this.dist=bt(this.dist*t,2.2,9.5)}snap(){this.init=!1}update(t,e){this.idle+=e;const n=t.state,i=Math.hypot(t.vel.x,t.vel.z),s=n==="swim"||n==="dive",a=s?1.3:n==="climb"?1.25:1.5;this.o.set(t.pos.x,t.pos.y+a,t.pos.z),this.init||(this.t.copy(this.o),this.init=!0);const o=n==="glide"||n==="air"?16:13;this.t.x=qt(this.t.x,this.o.x,o,e),this.t.y=qt(this.t.y,this.o.y,9,e),this.t.z=qt(this.t.z,this.o.z,o,e),this.t.distanceTo(this.o)>6&&this.t.copy(this.o);const l=this.lock;if(this.far=qt(this.far,l?1.1+bt((this.t.distanceTo(l)-5)*.12,0,1.4):0,3,e),l)this.idle>.45&&(this.yaw=Ce(this.yaw+Ce(Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+.16-this.yaw)*(1-Math.exp(-4.5*e))),this.pitch=qt(this.pitch,.24,2.5,e));else if(this.auto&&this.idle>1.6&&i>1.5&&n!=="climb"){const v=Ce(t.yaw+Math.PI-this.yaw),g=Math.abs(v);g<2.5&&(this.yaw=Ce(this.yaw+v*Math.min(1,e*.75)*Math.sin(Math.min(g,1.57)))),this.pitch=qt(this.pitch,n==="glide"?.3:.16,.5,e)}const c=this.dist+this.far+(n==="glide"?2.2:0)+(i>6.5&&n==="ground"?.5:0),h=Math.cos(this.pitch);this.d.set(Math.sin(this.yaw)*h,Math.sin(this.pitch),Math.cos(this.yaw)*h);const f=this.w.ray(this.t,this.d,c,.24),u=Math.max(.7,Math.min(c,f));this.cur=u<this.cur?qt(this.cur,u,26,e):qt(this.cur,u,3.2,e);const d=this.cam.position.copy(this.t).addScaledVector(this.d,this.cur),m=this.w.d.water(d.x,d.z);n!=="dive"&&m>-1e8&&d.y<m+.28&&!(this.w.cave.inside(d)&&d.y<this.w.d.height(d.x,d.z))?d.y=m+.28:n==="dive"&&m>-1e8&&Math.abs(d.y-m)<.25&&(d.y=m-.25),this.shake=Math.max(0,this.shake-e*2.4),this.shake>0&&(d.x+=(Math.random()-.5)*this.shake*.12,d.y+=(Math.random()-.5)*this.shake*.12),this.cam.lookAt(this.t.x,this.t.y+.1+Math.max(0,1.2-this.cur)*.2,this.t.z),this.fov=qt(this.fov,n==="glide"?68:i>6.5?65:58,3,e),this.cam.fov=this.cam.aspect<1?Math.min(82,this.fov*1.25):this.fov,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.cam.matrixWorldInverse.copy(this.cam.matrixWorld).invert()}}const va={tier:"auto",fps:30,sens:1,invert:!1,autoCam:!0,autoDash:!0,mirror:!1,btn:1,vol:.7,lay:2,layout:{}},zc="aether.",Fc=r=>{try{const t=localStorage.getItem(zc+r);return t?JSON.parse(t):null}catch{return null}},kc=(r,t)=>{try{return localStorage.setItem(zc+r,JSON.stringify(t)),!0}catch{return!1}},fm=()=>{const r=Fc("settings")??{},t={...va,...r};return r.lay!==va.lay&&(t.lay=va.lay,t.layout={}),t},Es=r=>kc("settings",r),Bc=r=>r&&r.v===1&&Array.isArray(r.pos)&&r.pos.length===3&&r.pos.every(Number.isFinite)&&Array.isArray(r.done)&&Array.isArray(r.places)&&typeof r.fog=="string"?r:null,Ar=r=>Bc(Fc("save."+r)),_o=(r,t)=>kc("save."+r,t),jl=()=>{const r=Ar("auto"),t=Ar("manual");return r?t?r.at>=t.at?r:t:r:t},dm=r=>{let t="";for(const e of new TextEncoder().encode(JSON.stringify(r)))t+=String.fromCharCode(e);return"AETHER1."+btoa(t)};function pm(r){const t=r.replace(/\s+/g,"");if(!t.startsWith("AETHER1."))return null;try{return Bc(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(8)),e=>e.charCodeAt(0)))))}catch{return null}}class mm{bits=new Uint8Array(512);dirty=!0;static N=64;reveal(t,e,n){const s=(t+2048)/64,a=(e+2048)/64,o=n/64;for(let l=Math.floor(a-o);l<=a+o;l++)for(let c=Math.floor(s-o);c<=s+o;c++)c>=0&&l>=0&&c<64&&l<64&&Math.hypot(c+.5-s,l+.5-a)<=o&&!this.has(c,l)&&(this.bits[l*64+c>>3]|=1<<(c&7),this.dirty=!0)}has(t,e){return t>=0&&e>=0&&t<64&&e<64&&(this.bits[e*64+t>>3]>>(t&7))%2===1}get rate(){let t=0;for(const e of this.bits)for(let n=e;n;n&=n-1)t++;return t/4096}encode(){let t="";for(const e of this.bits)t+=String.fromCharCode(e);return btoa(t)}decode(t){try{const e=atob(t);if(e.length===512)for(let n=0;n<512;n++)this.bits[n]=e.charCodeAt(n)}catch{}this.dirty=!0}}const at={uTime:{value:0},uSun:{value:new R(.4,.6,.5)},uSunCol:{value:new Ft(4,3.8,3.4)},uAmbUp:{value:new Ft(.5,.7,1)},uCSun:{value:new Ft(4,4,4)},uAmbHor:{value:new Ft(.6,.7,.8)},uAmbDn:{value:new Ft(.2,.2,.15)},uSky:{value:null},uCloud:{value:null},uCloudB:{value:null},uCloudMix:{value:0},uNoise3:{value:null},uHeight:{value:null},uHeightLo:{value:null},uNormalT:{value:null},uMasks:{value:null},uTShadow:{value:null},uShadow:{value:null},uShadowM:{value:new Yt},uShadowOn:{value:1},uAlb:{value:null},uNrm:{value:null},uLeaf:{value:null},uPlayer:{value:new Qt},uWind:{value:new R(.8,.6,1)},uCover:{value:.42},uNight:{value:0},uFog:{value:1},uUnder:{value:0},uCaveA:{value:Array.from({length:8},()=>new Qt(0,-999,0,0))},uCaveB:{value:Array.from({length:8},()=>new Qt(0,-999,0,0))},uMouth:{value:[new Qt(0,-999,0,0),new Qt(0,-999,0,0)]},uPL:{value:Array.from({length:4},()=>new Qt(0,-999,0,1))},uPLC:{value:Array.from({length:4},()=>new Ft(0,0,0))},uWet:{value:0},uRain:{value:0},uSnowF:{value:0},uGloom:{value:0},uFlash:{value:0},uBurn:{value:Array.from({length:8},()=>new Qt)},uBurnN:{value:0},uCam:{value:new R},uQ:{value:2}},Te=(r={})=>({...at,...r}),be=`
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
 float cave=caveOcc(wp);if(uWet>.01){float w=uWet*smoothstep(.7,.98,cave)*sat(.4+N.y)*smoothstep(460.,390.,wp.y)*(1.-me);alb*=1.-.34*w;ro=mix(ro,ro*.55,w);}float s=shadowAt(wp,N,cave);float nl=dot(N,uSun),d=sat(nl);vec3 Hv=normalize(V+uSun);float nv=max(dot(N,V),.05);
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
`,In=be.split("float shadowAt")[0],xa=64,lr=7,Tn=32;class gm{constructor(t){this.d=t;const e=t.n,n=t.h,i=new es(n,e,e,Us,wn);i.minFilter=i.magFilter=on,i.needsUpdate=!0,at.uHeight.value=i;const s=512,a=new Uint16Array(s*s);for(let g=0;g<s;g++)for(let p=0;p<s;p++){let x=0;for(let y=0;y<4;y++)for(let _=0;_<4;_++)x+=n[(g*4+y)*e+p*4+_];a[g*s+p]=eu.toHalfFloat(x/16)}const o=new es(a,s,s,Us,ei);o.minFilter=o.magFilter=Xe,o.needsUpdate=!0,at.uHeightLo.value=o;const l=new Uint8Array(e*e*2);for(let g=0;g<e;g++)for(let p=0;p<e;p++){const x=g*e+p,y=(n[p<e-1?x+1:x]-n[p?x-1:x])/4,_=(n[g<e-1?x+e:x]-n[g?x-e:x])/4,T=1/Math.sqrt(y*y+_*_+1);l[x*2]=(-y*T*.5+.5)*255+.5,l[x*2+1]=(-_*T*.5+.5)*255+.5}const c=new es(l,e,e,Pr,Dn);c.generateMipmaps=!0,c.minFilter=Mn,c.magFilter=Xe,c.anisotropy=4,c.unpackAlignment=1,c.needsUpdate=!0,at.uNormalT.value=c;const h=new es(t.masks,t.w.maskCells,t.w.maskCells,an);h.generateMipmaps=!0,h.minFilter=Mn,h.magFilter=Xe,h.needsUpdate=!0,at.uMasks.value=h;let f=4096/xa;const u=new Float32Array(f*f*2);for(let g=0;g<f;g++)for(let p=0;p<f;p++){let x=1e9,y=-1e9;for(let _=0;_<=Tn;_++)for(let T=0;T<=Tn;T++){const w=n[Math.min(g*Tn+_,e-1)*e+Math.min(p*Tn+T,e-1)];w<x&&(x=w),w>y&&(y=w)}u[(g*f+p)*2]=x,u[(g*f+p)*2+1]=y}this.mm.push(u);for(let g=1;g<lr;g++){const p=this.mm[g-1],x=f;f>>=1;const y=new Float32Array(f*f*2);for(let _=0;_<f;_++)for(let T=0;T<f;T++){let w=1e9,S=-1e9;for(let C=0;C<4;C++){const b=((_*2+(C>>1))*x+T*2+(C&1))*2;w=Math.min(w,p[b]),S=Math.max(S,p[b+1])}y[(_*f+T)*2]=w,y[(_*f+T)*2+1]=S}this.mm.push(y)}const d=this.geo=new Li,m=[],v=[];for(let g=0;g<=Tn;g++)for(let p=0;p<=Tn;p++)m.push(p,0,g);for(let g=0;g<Tn;g++)for(let p=0;p<Tn;p++){const x=g*(Tn+1)+p,y=x+1,_=x+Tn+1;p+g&1?v.push(x,_,y,y,_,_+1):v.push(x,_,_+1,x,_+1,y)}d.setAttribute("position",new Dt(m,3)),d.setIndex(v),this.inst=new Pn(new Float32Array(1024*4),4),this.inst.setUsage(Ye),d.setAttribute("aNode",this.inst),this.mesh=new ae(d,new ee({uniforms:Te({uRange:{value:1}}),vertexShader:In+`in vec4 aNode;uniform float uRange;out vec3 vW;
      void main(){float st=aNode.z/${Tn}.;vec2 g=position.xz;vec2 p=aNode.xy+g*st;float d=distance(vec3(p.x,H(p),p.y),uCam);float r=aNode.w;float k=sat((d-r*.72)/(r*.23));vec2 f=fract(g*.5)*2.;p-=f*st*k*vec2(1);float y=H(p);vW=vec3(p.x,y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:be+vm})),this.mesh.frustumCulled=!1}d;mesh;lodScale=1;count=0;geo;inst;mm=[];fr=new Dr;pm=new Yt;box=new Ln;ranges=[];update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.count=0;for(let e=0;e<lr;e++)this.ranges[e]=xa*2.6*this.lodScale*2**e;this.ranges[lr-1]=1e5,this.visit(lr-1,0,0,t.position,!0),this.geo.instanceCount=this.count,this.inst.clearUpdateRanges(),this.inst.addUpdateRange(0,this.count*4),this.inst.needsUpdate=!0}set(t,e,n){const i=xa*2**t,s=4096/i,a=(n*s+e)*2;return this.box.min.set(e*i-2048,this.mm[t][a],n*i-2048),this.box.max.set((e+1)*i-2048,this.mm[t][a+1],(n+1)*i-2048),i}visit(t,e,n,i,s){const a=this.set(t,e,n);if(s&&!this.fr.intersectsBox(this.box))return;if(t>0&&this.box.distanceToPoint(i)<this.ranges[t-1]){for(let c=0;c<4;c++)this.visit(t-1,e*2+(c&1),n*2+(c>>1),i,!0);return}if(this.box.max.y<-8||this.count>=1024)return;const o=this.inst.array,l=this.count++*4;o[l]=e*a-2048,o[l+1]=n*a-2048,o[l+2]=a,o[l+3]=this.ranges[t]}}const gi=`
uniform sampler2DArray uAlb,uNrm;
vec3 unpackN(vec4 t){vec2 n=t.rg*2.-1.;return vec3(n,sqrt(max(1.-dot(n,n),.05)));}
void triplanar(float L,vec3 p,vec3 N,float s,out vec3 alb,out vec3 nn,out float hh){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;alb=vec3(0);nn=vec3(0);hh=0.;
 if(w.x>.08){vec2 u=p.zy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.x;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(0,m.y,m.x)*w.x;hh+=t.b*w.x;}
 if(w.z>.08){vec2 u=p.xy*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.z;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,m.y,0)*w.z;hh+=t.b*w.z;}
 if(w.y>.08){vec2 u=p.xz*s;alb+=texture(uAlb,vec3(u,L)).rgb*w.y;vec4 t=texture(uNrm,vec3(u,L));vec3 m=unpackN(t);nn+=vec3(m.x,0,m.y)*w.y;hh+=t.b*w.y;}}
`,vm=gi+`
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
 if(rk>.01){vec3 ra,rn;float rh;triplanar(1.,vW,N0,.16,ra,rn,rh);if(uQ>1.5){vec3 r2,n2;float h2;triplanar(1.,vW+7.,N0,.031,r2,n2,h2);ra=mix(ra,ra*r2*4.2,.75);rn=rn*near+n2*1.1;}
  float st=vn(vec2(vW.y*.11+vn(p*.01)*3.,3.));ra*=mix(vec3(.82,.80,.80),vec3(1.12,1.02,.90),st);ra=mix(ra,gt*.8,smoothstep(.35,.1,slope+nz*.12)*.75*(1.-smoothstep(300.,420.,alt)));ra*=mix(1.,.6,m.a);alb+=ra*rk;nn+=rn*rk*1.1;ro=mix(ro,.82,rk);}
 if(snow>.01){vec3 s=vec3(.80,.85,.92);if(near>.01){layer(4.,p,.12,a,n);s=a*.95;nn=mix(nn,vec3(n.r-.5,0,n.g-.5)*.9*near,snow);}else nn*=1.-snow*.8;alb=mix(alb,s,snow);ro=mix(ro,.6,snow);}
 if(uWet>.02&&dist<140.&&gw>.5){float pu=uWet*(1.-snow)*smoothstep(.54,.66,vn(p*.31)*.72+vn(p*1.1)*.28)*smoothstep(.05,.015,slope)*mix(.45,1.,road)*smoothstep(140.,70.,dist)*smoothstep(460.,390.,vW.y);if(pu>.01){alb*=1.-.55*pu;ro=mix(ro,.07,pu);nn*=1.-pu;if(uRain>.02&&dist<30.){vec2 q=ripple(p*2.2)*uRain*pu*.35;nn+=vec3(q.x,0,q.y);}}}
 vec3 N=normalize(N0+nn*.75);float ao=m.b*mix(1.,.55+.6*hgt,near*gw);
 vec3 c=lit(alb,N,V,ro,0.,ao,vW,0.);
 gl_FragColor=vec4(fog(c,vW),1.);
}`,xm=globalThis.AETHER_DATA,zr=r=>xm?.[r]??"./data/"+r;async function yo(r){const t=await fetch(zr(r));if(!t.ok)throw new Error(`${r}: ${t.status}`);return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}const _m=0;class Ho{constructor(t){this.w=t,this.n=t.cells}w;n;cell=2;half=2048;h;masks;riverGrid=new Map;static async load(t){const e=await(await fetch(zr("world.json"))).json(),n=new Ho(e),[i,s]=await Promise.all([yo("height.bin"),yo("masks.bin")]);t(.4);const a=n.n,o=a*a,l=new Int32Array(o),c=n.h=new Float32Array(o);for(let u=0,d=0;u<a;u++)for(let m=0;m<a;m++,d++){const v=i[d]<<8|i[d+o];let g=v>>1^-(v&1);u&&m?g+=l[d-a]+l[d-1]-l[d-a-1]:m?g+=l[d-1]:u&&(g+=l[d-a]),l[d]=g,c[d]=g*e.step+e.min}const h=e.maskCells,f=h*h;n.masks=new Uint8Array(f*4);for(let u=0;u<4;u++)for(let d=0;d<h;d++){let m=0;for(let v=0;v<h;v++)m=m+s[u*f+d*h+v]&255,n.masks[(d*h+v)*4+u]=m}return e.rivers.forEach((u,d)=>u.p.forEach((m,v)=>{const g=(Math.floor(m[0]/32)+64)*128+Math.floor(m[1]/32)+64,p=n.riverGrid.get(g)??[];p.push(d*4096+v),n.riverGrid.set(g,p)})),n}height(t,e){const n=this.n,i=bt((t+this.half)/2,0,n-1.001),s=bt((e+this.half)/2,0,n-1.001),a=i|0,o=s|0,l=i-a,c=s-o,h=o*n+a,f=this.h;return Bt(Bt(f[h],f[h+1],l),Bt(f[h+n],f[h+n+1],l),c)}normal(t,e,n=[0,1,0],i=1.2){const s=(this.height(t+i,e)-this.height(t-i,e))/(2*i),a=(this.height(t,e+i)-this.height(t,e-i))/(2*i),o=1/Math.hypot(s,a,1);return n[0]=-s*o,n[1]=o,n[2]=-a*o,n}mask(t,e,n){const i=this.w.maskCells,s=bt(Math.round((t+2048)/4),0,i-1),a=bt(Math.round((e+2048)/4),0,i-1);return this.masks[(a*i+s)*4+n]/252}water(t,e,n){let i=_m;n&&(n[0]=n[1]=0);for(const f of this.w.lakes)((t-f.x)/f.rx)**2+((e-f.z)/f.rz)**2<1.75&&(i=Math.max(i,f.level));const s=Math.floor(t/32)+64,a=Math.floor(e/32)+64;let o=1e9,l=0,c,h=0;for(let f=-1;f<2;f++)for(let u=-1;u<2;u++)for(const d of this.riverGrid.get((s+f)*128+a+u)??[]){const m=this.w.rivers[d>>12],v=m.p[d&4095],g=(v[0]-t)**2+(v[1]-e)**2;g<o&&g<(v[3]+4)**2&&(o=g,l=v[2],c=m,h=d&4095)}if(c&&l>i&&(i=l,n&&h<c.p.length-1)){const f=c.p[h],u=c.p[h+1],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1;n[0]=(u[0]-f[0])/d*1.6,n[1]=(u[1]-f[1])/d*1.6}return i>this.height(t,e)?i:-1/0}}var Cs=(r=>(r[r.hy=0]="hy",r[r.hz=1]="hz",r[r.hrx=2]="hrx",r[r.hry=3]="hry",r[r.hrz=4]="hrz",r[r.srx=5]="srx",r[r.sry=6]="sry",r[r.srz=7]="srz",r[r.nrx=8]="nrx",r[r.nry=9]="nry",r[r.uLx=10]="uLx",r[r.uLy=11]="uLy",r[r.uLz=12]="uLz",r[r.fLx=13]="fLx",r[r.fLy=14]="fLy",r[r.fLz=15]="fLz",r[r.uRx=16]="uRx",r[r.uRy=17]="uRy",r[r.uRz=18]="uRz",r[r.fRx=19]="fRx",r[r.fRy=20]="fRy",r[r.fRz=21]="fRz",r[r.aLx=22]="aLx",r[r.aLy=23]="aLy",r[r.aLz=24]="aLz",r[r.pL=25]="pL",r[r.aRx=26]="aRx",r[r.aRy=27]="aRy",r[r.aRz=28]="aRz",r[r.pR=29]="pR",r[r.N=30]="N",r))(Cs||{});const ym=be+gi+`in vec3 vW,vN,vB,vBN;in vec3 vC;in vec4 vM;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uCam-vW);float k=floor(vM.b*255./40.+.5);vec3 a=vC*vC;float ro=vM.r;vec3 n=vec3(0);
 if(k>.5&&k<2.5){vec3 t;float h;triplanar(k<1.5?7.:1.,vB,normalize(vBN),k<1.5?5.:3.,t,n,h);a*=k<1.5?mix(.72,1.2,t.g):mix(.6,1.35,t.g*1.7);n*=k<1.5?.55:.28;}
 else if(k>3.5){float s=vn(vec2(atan(vB.x,-vB.z)*34.,vB.y*9.))*.7+vn(vec2(atan(vB.x,-vB.z)*90.,vB.y*14.))*.3;a*=.55+.9*s;}
 vec3 c=lit(a,normalize(N+n),V,ro,vM.g,vM.a,vW,k>2.5&&k<3.5?.12:0.);
 if(k>.5&&k<1.5)c+=a*ambient(N)*pow(1.-sat(dot(N,V)),3.)*.8;
 if(k>2.5&&k<3.5)c+=vec3(.06,.012,.005)*uSunCol*sat(dot(N,uSun)*.5+.5)*(1.-sat(dot(N,uSun)))*shadowAt(vW,N,1.);
 gl_FragColor=vec4(fog(c,vW),1.);}`,Kl=r=>`${r?"#include <skinning_pars_vertex>":""}
in vec4 aM;in vec3 aCol;out vec3 vW,vN,vB,vBN,vC;out vec4 vM;void main(){vec3 transformed=position;vec3 objectNormal=normal;vB=position;vBN=normal;vC=aCol;vM=aM;
${r?`#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>`:""}
vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,_a=()=>new R,Ts=()=>new rn,Ee=7,nn=10;class Vo{root=new Oe;casters=[];pose=new Float32Array(30);cur=new Float32Array(30);bones={};J={};cp=new Float32Array(Ee*nn*3);co=new Float32Array(Ee*nn*3);capeGeo;capeMesh;glider;init=!1;pivot=new Oe;roll=0;static async load(){const t=await(await fetch(zr("hero.json"))).json();return new Vo(t,await yo("hero.bin"))}constructor(t,e){const n=t.verts,i=new he,s=new DataView(e.buffer,e.byteOffset);let a=0;const o=new Float32Array(n*3);for(let M=0;M<n*3;M++)o[M]=s.getInt16(a+M*2,!0)/16e3;a+=n*6;const l=new Float32Array(n*3);for(let M=0;M<n*3;M++)l[M]=s.getInt8(a+M)/127;a+=n*3;const c=e.slice(a,a+n);a+=n;const h=e.slice(a,a+n*4);a+=n*4;const f=e.slice(a,a+n*4);a+=n*4;const u=e.slice(a,a+n*3);a+=n*3;const d=e.slice(a,a+n*3);a+=n*3;const m=new Uint16Array(t.index);for(let M=0;M<t.index;M++)m[M]=s.getUint16(a+M*2,!0);const v=new Uint8Array(n*4);for(let M=0;M<n;M++)v[M*4]=d[M*3],v[M*4+1]=d[M*3+1],v[M*4+2]=d[M*3+2],v[M*4+3]=c[M];i.setAttribute("position",new ie(o,3)),i.setAttribute("normal",new ie(l,3)),i.setAttribute("aCol",new ie(u,3,!0)),i.setAttribute("aM",new ie(v,4,!0)),i.setAttribute("skinIndex",new ie(h,4)),i.setAttribute("skinWeight",new ie(f,4,!0)),i.setIndex(new ie(m,1));const g=t.joints.map(M=>{const P=new Cc;return P.name=M.name,this.bones[M.name]=P,this.J[M.name]=new R(...M.p),P});t.joints.forEach((M,P)=>{const U=new R(...M.p);M.parent>=0?(g[P].position.copy(U).sub(new R(...t.joints[M.parent].p)),g[M.parent].add(g[P])):g[P].position.copy(U)});const p=M=>new ee({side:ge,uniforms:Te(),vertexShader:Kl(M),fragmentShader:ym}),x=M=>new ee({side:ge,vertexShader:Kl(M),fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),y=new pu(i,p(!0));y.frustumCulled=!1,y.add(g[0]),y.bind(new Lo(g)),y.userData.depth=x(!0),this.pivot.add(y),this.root.add(this.pivot),this.casters.push(y);const _=this.capeGeo=new he,T=[],w=new Float32Array(Ee*nn*3),S=new Float32Array(Ee*nn*4),C=new Float32Array(Ee*nn*3);for(let M=0;M<nn;M++)for(let P=0;P<Ee;P++){const U=M*Ee+P,k=M===nn-1;w.set(k?[.46,.3,.17]:[.33,.13,.1],U*3),S.set([.88,0,40/255,.95],U*4),C.set([P*.1,M*.1,0],U*3),P<Ee-1&&M<nn-1&&T.push(U,U+Ee,U+1,U+1,U+Ee,U+Ee+1)}_.setAttribute("position",new ie(this.cp,3).setUsage(Ye)),_.setAttribute("normal",new ie(new Float32Array(Ee*nn*3),3).setUsage(Ye)),_.setAttribute("aCol",new ie(w,3)),_.setAttribute("aM",new ie(S,4)),_.setAttribute("aBind",new ie(C,3)),_.setIndex(T);const b=p(!1);b.vertexShader=b.vertexShader.replace("in vec4 aM;","in vec4 aM;in vec3 aBind;").replace("vB=position;vBN=normal;","vB=aBind;vBN=vec3(0,0,1);"),this.capeMesh=new ae(_,b),this.capeMesh.frustumCulled=!1,this.capeMesh.userData.depth=x(!1),this.casters.push(this.capeMesh),this.makeSword(p(!1),x(!1)),this.glider=this.makeGlider(p(!1),x(!1)),this.root.add(this.glider),this.glider.visible=!1,this.idle(this.pose,0),this.cur.set(this.pose)}get cape(){return this.capeMesh}makeGlider(t,e){const n=new Oe,i=[],s=[],a=[],o=[],l=[],c=24,h=8;for(let v=0;v<=h;v++)for(let g=0;g<=c;g++){const p=g/c*2-1,x=v/h,y=1.95,_=1.25*(1-.55*Math.abs(p)**1.8),T=Math.abs(Math.sin(p*Math.PI*3)),w=p*y,S=.42-.55*p*p+.09*T*Math.sin(x*Math.PI)-.16*(x-.35)**2,C=.5-.5*Math.abs(p)**2-x*_;i.push(w,S,C),s.push(p*.5,.86,0);const b=x<.1||x>.9||T<.18;if(a.push(...b?[.74,.6,.38]:Math.abs(p)<.34?[.8,.74,.62]:[.2,.42,.46]),o.push(.85,0,40/255,1),g<c&&v<h){const M=v*(c+1)+g;l.push(M,M+c+1,M+1,M+1,M+c+1,M+c+2)}}const f=(v,g,p)=>{const x=new ti(p,p,v.distanceTo(g),6),y=new Yt().compose(v.clone().add(g).multiplyScalar(.5),Ts().setFromUnitVectors(new R(0,1,0),g.clone().sub(v).normalize()),new R(1,1,1));x.applyMatrix4(y);const _=i.length/3,T=x.getAttribute("position"),w=x.getAttribute("normal");for(let S=0;S<T.count;S++)i.push(T.getX(S),T.getY(S),T.getZ(S)),s.push(w.getX(S),w.getY(S),w.getZ(S)),a.push(.42,.3,.2),o.push(.6,0,80/255,1);for(let S=0;S<x.index.count;S++)l.push(_+x.index.getX(S))},u=(v,g,p)=>new R(v,g,p);f(u(-.42,0,0),u(.42,0,0),.022);for(const v of[-1,1])f(u(.4*v,0,0),u(.62*v,.36,.28),.014),f(u(.4*v,0,0),u(1.25*v,.17,-.1),.012),f(u(.3*v,0,0),u(.3*v,.38,-.6),.012),f(u(0,.42,.5),u(1.2*v,.21,.3),.016),f(u(1.2*v,.21,.3),u(1.94*v,-.12,0),.013);const d=new he;d.setAttribute("position",new Dt(i,3)),d.setAttribute("normal",new Dt(s,3)),d.setAttribute("aCol",new Dt(a,3)),d.setAttribute("aM",new Dt(o,4)),d.setIndex(l);const m=new ae(d,t);return m.frustumCulled=!1,m.userData.depth=e,this.casters.push(m),n.add(m),n.position.set(0,2.03,.12),n}idle(t,e){const n=Math.sin(e*1.7),i=Math.sin(e*.43);t.fill(0),t[0]=-.022+n*.004,t[4]=i*.02,t[5]=.03+n*.012,t[9]=Math.sin(e*.31)*.22,t[8]=-.02,this.arms(t,.24,-.95,.04+n*.01,.12,-.93,.3),t.set([.115,.095,.03,0,-.125,.095,-.06,0],22)}arms(t,e,n,i,s,a,o){t.set([e,n,i,s,a,o,-e,n,i,-s,a,o],10)}gait(t,e,n,i,s,a,o){const l=bt((n-1.6)/3.4),c=Bt(Bt(.62,.4,l),.31,s),h=n*i*c/2,f=Bt(.1,.3,l)+s*.09,u=Math.sin(e*4*Math.PI+Bt(.2,1.9,l)),d=Math.cos(e*2*Math.PI);t.fill(0),t[0]=-.035-l*.045-s*.03+u*Bt(.016,.042,l),t[3]=d*-.13*(.6+l*.6),t[2]=.03+l*.1+s*.12,t[4]=-Math.sin(e*2*Math.PI)*.035-a*.1*l,t[5]=.03+l*.09+s*.16+o*.25,t[6]=d*.2*(.6+l*.8),t[7]=-a*.08*l,t[8]=-(t[5]+t[2])*.75,t[9]=-(t[6]+t[3])*.8+a*.18;const m=(p,x,y)=>{p=(p%1+1)%1;let _,T=0,w=0;if(p<c){const S=p/c;_=h*(1-2*S),w=S<.18?-.3*(1-S/.18)*(1-l*.6):S>.62?(S-.62)/.38*(.62+l*.25):0,T=w>0?w*.075:0}else{const S=(p-c)/(1-c),C=S*S*(3-2*S);_=-h+2*h*Bt(S,C,.6)+Math.sin(S*Math.PI)*.05*l,T=Math.sin(Math.PI*Math.min(1,S*1.08)**.75)*f*(1-S*.35)+.05*(1-S),w=Bt(.62+l*.7,-.3,Math.min(1,S*1.25))}t[x]=y*(1-l*.25),t[x+1]=.095+Math.max(T,0),t[x+2]=_-.02-l*.05,t[x+3]=w};m(e,22,.1),m(e+.5,26,-.1);const v=Bt(.36,.72,l)+s*.25,g=(p,x,y)=>{const _=-y*v-l*.12,T=Bt(.32,1.45,l)+(y<0?.25*l:0),w=_+T;t.set([x*(.24+.05*l),-Math.cos(_)*.95,Math.sin(_)*.95,x*(.1-.22*l),-Math.cos(w)*.95,Math.sin(w)*.95],p)};g(10,1,d),g(16,-1,-d)}air(t,e,n){const i=bt(e/7,-1,1),s=bt(-e/16);t.fill(0),t[2]=.08-i*.05,t[5]=.12,t[8]=.12*s;const a=Math.sin(n*13)*.12*s;this.arms(t,.55+s*.35,-.65+s*.6+a,.1,.45,-.5+s*.9-a,.55),t.set([.11,Bt(.3,.16,s)+(i>0?.18*i:0),.16,.5,-.11,Bt(.14,.24,s),-.22,.8],22)}glide(t,e,n){t.fill(0);const i=Math.sin(e*1.9)*.05;t[2]=.28+i*.4,t[4]=-n*.2,t[5]=-.12,t[8]=-.12,this.arms(t,.42,.9,.1,.08,.99,.1),t.set([.09,.14+i,-.3,.75,-.1,.11-i,-.18,.7],22)}climb(t,e,n){t.fill(0);const i=Math.sin(e*6.283),s=Math.cos(e*6.283),a=.35*n+.08;t[1]=-.02,t[0]=-.1,t[4]=i*.07*n,t[5]=.06,t[6]=i*.1*n,t[8]=-.42;const o=(l,c,h)=>t.set([c*.55,.45+h*a*1.2,.5,c*-.1,.86+h*a*.4,.42],l);o(10,1,i),o(16,-1,-i),t.set([.19,.34-i*a*.55,.3-Math.max(0,s)*.07*n,.35,-.19,.34+i*a*.55,.3-Math.max(0,-s)*.07*n,.35],22)}swim(t,e,n,i){t.fill(0);const s=Math.sin(e*6.283),a=Math.cos(e*6.283);if(n<.15&&!i){t[5]=.1,t[0]=s*.03,this.arms(t,.8,-.3+s*.1,.35,.55,-.15,.7+a*.25),t.set([.14,.2+s*.09,.08+a*.13,.7,-.14,.2-s*.09,.08-a*.13,.7],22);return}if(t[8]=i?-.5:-.95,t[5]=-.1,i){const l=.5-.5*a;this.arms(t,.25+l*.75,.95-l*1.2,.2+.25*l,l*.5,.95-l*1.3,.3)}else{const l=(c,h,f)=>{const u=f*6.283,d=Math.cos(u),m=Math.sin(u);t.set([h*(.28+Math.max(0,-m)*.4),d*.95,m*.8,h*.02,d*.8+.25,m*.9+.12],c)};l(10,1,e),l(16,-1,e+.5),t[6]=s*.3,t[3]=s*.12}const o=Math.sin(e*6.283*3)*.17;t.set([.09,.12,o-.03,1.1,-.09,.12,-o-.03,1.1],22)}rollPose(t){t.fill(0),t[0]=-.3,t[2]=.35,t[5]=1.15,t[8]=.7,this.arms(t,.3,-.45,.8,-.35,-.6,.72),t.set([.12,.3,.22,.5,-.12,.27,.13,.5],22)}land(t,e){t[0]-=.3*e,t[5]+=.5*e,t[2]+=.15*e,t[8]-=.35*e,t[10]+=.4*e,t[16]-=.4*e}gather(t){t.fill(0),t[0]=-.38,t[5]=.55,t[2]=.2,t[8]=.1,this.arms(t,.25,-.75,.55,.05,-.7,.7),t.set([.13,.095,.2,0,-.13,.13,-.24,.7],22)}slash(t,e,n,i){t.fill(0);const s=bt(n*1.6),a=bt((n-.62)/.5),o=a*a*(3-2*a),l=bt((i-.72)/.28),c=(h,f,u)=>{for(let d=0;d<f.length;d++)t[h+d]=Bt(f[d]*(.4+.6*s),u[d],o)};if(e===0?(c(16,[-.85,.05,-.45,-.75,.35,-.6],[.35,-.15,.9,.85,.05,.5]),t[6]=Bt(-.75*s,.75,o),t[3]=Bt(-.3*s,.3,o),t.set([.16,.095,Bt(0,.34,o),0,-.17,.1,Bt(-.1,-.34,o),.5],22)):e===1?(c(16,[.35,.1,.8,.95,.3,.1],[-.92,0,.35,-.95,.05,.3]),t[6]=Bt(.75*s,-.6,o),t[3]=Bt(.3*s,-.25,o),t.set([.17,.1,Bt(.2,-.3,o),.4*o,-.16,.095,Bt(-.2,.3,o),0],22)):(c(16,[-.3,.92,-.1,.1,.75,-.66],[.08,-.5,.86,.12,-.62,.78]),c(10,[.25,.85,.2,-.3,.8,-.4],[.05,-.55,.83,-.25,-.6,.76]),t[5]=Bt(-.22*s,.55,o),t[0]=Bt(.02,-.2,o),t[2]=.12*o,t.set([.15,.095,Bt(.05,.42,o),0,-.17,.12,Bt(-.1,-.36,o),.6],22)),e<2&&(t.set([.5,-.7,-.25+.3*o,.25,-.5,.7],10),t[0]=-.09,t[5]=.12),t[9]=-(t[6]+t[3])*.85,t[8]=-t[5]*.7,l>0)for(const h of[6,3,5])t[h]*=1-l*.7}plunge(t){t.fill(0),t[5]=.5,t[2]=.2,t[8]=-.3,t.set([.1,-.35,.92,-.45,-.75,.5,-.1,-.35,.92,.45,-.75,.5,.12,.42,.1,.9,-.12,.34,-.2,.9],10)}guard(t,e){const n=Math.exp(-e*9);t.set([.42,-.5,.75,-.45,.35,.82,-.42,-.35,.82,.62,.42+n*.3,.62],10),t[0]-=.09+n*.05,t[5]=.16-n*.12,t[6]=.25,t[9]=-.25}stagger(t,e){t.fill(0);const n=Math.sin(bt(e)*Math.PI);t[5]=-.42*n,t[2]=-.12*n,t[8]=.35*n,t[0]=-.12*n,t.set([.75,-.3+n*.3,.4,.5,.1,.8,-.75,-.3+n*.3,.4,-.5,.1,.8,.15,.095,.16,-.2*n,-.16,.095,-.34,.2],10)}blade=[new R,new R];hand;hip;gem={value:0};el={value:new Qt(0,0,0,0)};arm(t){this.hand.visible=t,this.hip.visible=!t}temper(t){this.gem.value=t}tint(t){this.el.value.set(t?.[0]??0,t?.[1]??0,t?.[2]??0,t?1:0)}makeSword(t,e){const n=[],i=[],s=[],a=[],o=[],l=(g,p,x,y,_,T)=>{const w=g.index?g.toNonIndexed():g;w.computeVertexNormals();const S=w.getAttribute("position"),C=w.getAttribute("normal");for(let b=0;b<S.count;b++)o.push(n.length/3),n.push(S.getX(b)+p,S.getY(b)+x,S.getZ(b)+y),i.push(C.getX(b),C.getY(b),C.getZ(b)),s.push(..._),a.push(...T)},c=new ti(.026,.034,.74,4,1);c.scale(1,1,.3),l(c,0,.5,0,[.86,.9,.94],[.2,.95,0,1]);const h=new No(.026,.12,4);h.scale(1,1,.3),l(h,0,.93,0,[.86,.9,.94],[.2,.95,0,1]),l(new Ui(.2,.03,.045),0,.12,0,[.72,.56,.3],[.35,.9,0,1]),l(new ti(.014,.014,.18,8),0,.02,0,[.34,.2,.14],[.8,0,80/255,1]),l(new zo(.026),0,-.085,0,[.35,.85,.72],[.2,.4,0,1]);const f=new he;f.setAttribute("position",new Dt(n,3)),f.setAttribute("normal",new Dt(i,3)),f.setAttribute("aCol",new Dt(s,3)),f.setAttribute("aM",new Dt(a,4)),f.setIndex(o),t.uniforms.uGem=this.gem,t.uniforms.uEl=this.el,t.fragmentShader=t.fragmentShader.replace("in vec3 vW,vN,vB,vBN;","uniform float uGem;uniform vec4 uEl;in vec3 vW,vN,vB,vBN;").replace(" gl_FragColor=",` if(vB.y>.14)c+=vec3(.1,.75,.6)*uGem*.16*(.7+.3*sin(uTime*2.5+vB.y*9.));if(vB.y>.14)c=mix(c,uEl.rgb*(.35+.75*vn(vec2(vB.y*7.-uTime*3.5,vB.x*30.))),uEl.w*.72);
 gl_FragColor=`);const u=()=>{const g=new Oe,p=new ae(f,t);return p.frustumCulled=!1,p.userData.depth=e,g.add(p),this.casters.push(p),g},d=this.J,m=new R(0,1,0),v=d.handR.clone().sub(d.foreR).normalize();this.hand=u(),this.hand.quaternion.setFromUnitVectors(m,v.clone().multiplyScalar(.72).add(new R(0,0,.7)).normalize()),this.hand.position.copy(v).multiplyScalar(.075),this.bones.handR.add(this.hand),this.hip=u(),this.hip.quaternion.setFromUnitVectors(m,new R(.22,-.62,-.75).normalize()),this.hip.position.set(.2,.06,.1),this.bones.hips.add(this.hip),this.arm(!1)}t1=_a();t2=_a();t3=_a();q1=Ts();q2=Ts();q3=Ts();hq=Ts();e=new cn;solve(t,e,n){const i=1-Math.exp(-e*t),s=this.cur,a=this.pose,o=this.bones,l=this.J;for(let u=0;u<30;u++)s[u]+=(a[u]-s[u])*i;let c=0,h=0;n&&(c=bt(n(s[22],s[24]),-.38,.38),h=bt(n(s[26],s[28]),-.38,.38)),this.fl=Bt(this.fl,c,1-Math.exp(-18*t)),this.fr=Bt(this.fr,h,1-Math.exp(-18*t));const f=Math.min(this.fl,this.fr,0);o.hips.position.set(0,l.hips.y+s[0]+f*.9,s[1]),o.hips.quaternion.setFromEuler(this.e.set(s[2],s[3],s[4],"YXZ")),this.hq.copy(o.hips.quaternion),this.q1.setFromEuler(this.e.set(s[5]*.5,s[6]*.5,s[7]*.5,"YXZ")),o.spine.quaternion.copy(this.q1),o.chest.quaternion.copy(this.q1),o.neck.quaternion.setFromEuler(this.e.set(s[8]*.4,s[9]*.4,0)),o.head.quaternion.setFromEuler(this.e.set(s[8]*.6,s[9]*.6,0,"YXZ"));for(const[u,d,m,v]of[["L",10,22,this.fl],["R",16,26,this.fr]]){const g=this.t1.subVectors(l["fore"+u],l["arm"+u]).normalize();this.q1.setFromUnitVectors(g,this.t2.set(s[d],s[d+1],s[d+2]).normalize()),o["arm"+u].quaternion.copy(this.q1);const p=this.t1.subVectors(l["hand"+u],l["fore"+u]).normalize();this.t2.set(s[d+3],s[d+4],s[d+5]).normalize().applyQuaternion(this.q2.copy(this.q1).invert()),o["fore"+u].quaternion.setFromUnitVectors(p,this.t2);const x=this.t1.subVectors(l["thigh"+u],l.hips).applyQuaternion(this.hq).add(o.hips.position),y=this.t2.set(s[m],s[m+1]+v,s[m+2]),_=l["thigh"+u].distanceTo(l["shin"+u]),T=l["shin"+u].distanceTo(l["foot"+u]),w=this.t3.subVectors(y,x);let S=w.length();const C=(_+T)*.997;w.divideScalar(S||1),S=bt(S,.2,C);const b=bt((_*_+S*S-T*T)/(2*_*S),-1,1),M=Math.sqrt(1-b*b)*_,P=new R(u==="L"?.12:-.12,0,1);P.addScaledVector(w,-P.dot(w)).normalize();const U=x.clone().addScaledVector(w,b*_).addScaledVector(P,M),k=x.clone().addScaledVector(w,S);this.rot(l["thigh"+u],l["shin"+u],x,U,this.q1),o["thigh"+u].quaternion.copy(this.q2.copy(this.hq).invert()).multiply(this.q1),this.rot(l["shin"+u],l["foot"+u],U,k,this.q3),o["shin"+u].quaternion.copy(this.q2.copy(this.q1).invert()).multiply(this.q3),this.q1.setFromEuler(this.e.set(s[m+3],u==="L"?.12:-.12,0,"YXZ")),o["foot"+u].quaternion.copy(this.q2.copy(this.q3).invert()).multiply(this.q1),o["toe"+u].quaternion.setFromEuler(this.e.set(-Math.max(0,Math.min(s[m+3],.7))*.8*(s[m+1]<.2?1:0),0,0))}this.pivot.position.set(0,.62,0),this.pivot.rotation.x=this.roll,this.pivot.children[0].position.set(0,-.62,0)}fl=0;fr=0;rot(t,e,n,i,s){const a=e.clone().sub(t).normalize(),o=i.clone().sub(n).normalize();s.setFromUnitVectors(a,o)}updateCape(t,e,n,i,s){this.root.updateMatrixWorld(!0),this.blade[0].set(0,.2,0).applyMatrix4(this.hand.matrixWorld),this.blade[1].set(0,1,0).applyMatrix4(this.hand.matrixWorld);const a=this.bones.chest.matrixWorld,o=this.cp,l=this.co,c=this.t1,h=Math.min(3,Math.max(1,Math.round(t/.012))),f=Math.min(t/h,.02),u=T=>{const w=T/(Ee-1)-.5,S=w*2.6;return c.set(Math.sin(S)*.168,1.445-this.J.chest.y-Math.abs(w)*.03,-Math.cos(S)*.128-.012-this.J.chest.z).applyMatrix4(a)};if(!this.init||Math.hypot(o[0]-u(0).x,o[2]-c.z,o[1]-c.y)>2){this.init=!0;for(let T=0;T<nn;T++)for(let w=0;w<Ee;w++){u(w);const S=(T*Ee+w)*3;o[S]=l[S]=c.x,o[S+1]=l[S+1]=c.y-T*.1,o[S+2]=l[S+2]=c.z}}const d=at.uWind.value,m=[],v=T=>new R().setFromMatrixPosition(this.bones[T].matrixWorld),g=v("hips"),p=v("chest");p.lerp(v("neck"),.45),m.push([g,p,.17]);for(const T of["L","R"])m.push([v("thigh"+T),v("shin"+T),.12],[v("shin"+T),v("foot"+T),.085],[v("arm"+T),v("fore"+T),.06]);const x=.098,y=new R,_=new R;for(let T=0;T<h;T++){for(let w=1;w<nn;w++)for(let S=0;S<Ee;S++){const C=(w*Ee+S)*3,b=Math.sin(n*3.1+w*.6+S*.35)*.5+Math.sin(n*7.3+w*1.1-S)*.3,M=(d.x*d.z*2.4-e.x*1.15)*(1+b*.6),P=(d.y*d.z*2.4-e.z*1.15)*(1+b*.6),U=(s?-1.5:-9.8)-e.y*1.1+b*1.2;for(let k=0;k<3;k++){const O=o[C+k],G=(O-l[C+k])*.965;l[C+k]=O,o[C+k]=O+G+[M,U,P][k]*f*f}}for(let w=0;w<4;w++){for(let C=0;C<Ee;C++)u(C),o[C*3]=c.x,o[C*3+1]=c.y,o[C*3+2]=c.z;const S=(C,b,M,P)=>{y.set(o[b*3]-o[C*3],o[b*3+1]-o[C*3+1],o[b*3+2]-o[C*3+2]);const U=y.length()||1e-5,k=C<Ee?0:.5,O=b<Ee?0:C<Ee?1:.5;y.multiplyScalar((U-M)/U*P),o[C*3]+=y.x*k,o[C*3+1]+=y.y*k,o[C*3+2]+=y.z*k,o[b*3]-=y.x*O,o[b*3+1]-=y.y*O,o[b*3+2]-=y.z*O};for(let C=0;C<nn;C++)for(let b=0;b<Ee;b++){const M=C*Ee+b;C<nn-1&&S(M,M+Ee,x,1),b<Ee-1&&C&&S(M,M+1,.062+C*.0062,.9),C<nn-2&&S(M,M+Ee*2,x*2,.25)}if(w>1)for(let C=Ee*3;C<o.length;C+=3){for(const[b,M,P]of m){y.subVectors(M,b),_.set(o[C]-b.x,o[C+1]-b.y,o[C+2]-b.z);const U=bt(_.dot(y)/y.lengthSq());_.addScaledVector(y,-U);const k=_.length();if(k<P){const O=(P-k)/(k||1);o[C]+=_.x*O,o[C+1]+=_.y*O,o[C+2]+=_.z*O}}o[C+1]<i+.03&&(o[C+1]=i+.03)}}}this.capeGeo.getAttribute("position").needsUpdate=!0,this.capeGeo.computeVertexNormals(),this.capeMesh.matrixAutoUpdate=!1}}const ya=[[.46,.17,1],[.44,.15,1.1],[.74,.31,1.9]],cr=.3,Qi=new R(0,1,0);class Mm{constructor(t,e){this.w=t,this.hero=e}w;hero;pos=new R;vel=new R;yaw=0;state="air";hp=100;maxHp=100;st=100;maxSt=100;tired=!1;stIdle=0;t=0;phase=0;cphase=0;sT=0;landK=0;airT=0;peak=0;climbT=0;noClimb=0;turn=0;n=new R(0,1,0);g=new R;a=new R;b=new R;quat=new rn;vq=new rn;vis=new R;slopeF=0;ripple=0;climbMv=0;aim=null;swing=0;guarding=!1;guardT=9;safeHold=!1;boost=0;abuf=0;hitDone=!1;armed=0;kx=0;kz=0;safe=new R;safeT=0;waterY=-1/0;grounded=!1;bank=0;buf=0;coy=0;on=()=>{};flow=[0,0];spawn(t,e,n,i=0){this.pos.set(t,e,n),this.vel.set(0,0,0),this.yaw=i,this.state="ground",this.vis.copy(this.pos),this.safe.copy(this.pos),this.quat.setFromAxisAngle(Qi,i),this.vq.copy(this.quat),this.peak=e}use(t){this.st=Math.max(0,this.st-t),this.stIdle=0,this.st<=0&&!this.tired&&(this.tired=!0,this.on("tired"))}hurt(t){this.state!=="down"&&(this.hp=Math.max(0,this.hp-t),this.on("hurt",t),this.hp<=0&&(this.set("down"),this.on("down")))}heal(t){this.hp=Math.min(this.maxHp,this.hp+t)}set(t){this.state=t,this.sT=0}gather(){this.set("gather"),this.vel.set(0,0,0)}face(t){this.yaw=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)}update(t,e){const n=Math.max(1,Math.ceil(t/.0334));for(let i=0;i<n;i++)this.step(t/n,i?{...e,jump:!1,dodge:!1,glide:!1,interact:!1,attack:!1}:e);this.animate(t,e)}step(t,e){this.t+=t,this.sT+=t,this.stIdle+=t,this.noClimb=Math.max(0,this.noClimb-t),this.landK=Math.max(0,this.landK-t*3.4),this.buf=e.jump?.14:Math.max(0,this.buf-t);const n=Math.min(1,Math.hypot(e.x,e.y)),i=Math.atan2(e.x,-e.y),s=e.yaw+Math.PI-i,a=n>.08?Math.sin(s):0,o=n>.08?Math.cos(s):0,l=this.w,c=this.pos,h=this.vel;this.waterY=l.d.water(c.x,c.z,this.flow),l.cave.inside(c)&&c.y<l.d.height(c.x,c.z)-2&&(this.waterY=-1/0);const f=this.waterY-c.y;this.tired&&this.st>this.maxSt*.28&&(this.tired=!1),(this.state==="ground"||this.state==="gather")&&this.stIdle>.65&&(this.st=Math.min(this.maxSt,this.st+26*t)),this.abuf=e.attack?.28:Math.max(0,this.abuf-t),this.armed=Math.max(0,this.armed-t),this.boost=Math.max(0,this.boost-t*3.2);const u=e.guard&&this.state==="ground"&&!this.tired&&f<.6;switch(u&&!this.guarding&&(this.guardT=0),this.guardT+=t,this.guarding=u,u&&(this.armed=4),this.state){case"attack":{const[d,m]=ya[this.swing],v=this.sT/d;this.aim&&this.sT<m&&(this.yaw=Ce(this.yaw+Ce(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-18*t))));const g=this.aim?bt((this.aim.d-1.35)/Math.max(m-this.sT,.05),0,11):3.2,p=this.sT<m?g:0;if(h.x=qt(h.x,Math.sin(this.yaw)*p,22,t),h.z=qt(h.z,Math.cos(this.yaw)*p,22,t),!this.hitDone&&this.sT>=m&&(this.hitDone=!0,this.on("swing",this.swing)),e.dodge&&!this.tired&&this.sT>m*.5){this.dodge(n,s);break}if(this.hitDone&&this.abuf>0&&v>.62){this.strike((this.swing+1)%3,n,s);break}(v>=1||this.hitDone&&v>.8&&n>.3)&&this.set("ground"),this.drop(t,0,0),f>1.28&&this.set("swim");break}case"plunge":h.x*=Math.exp(-3*t),h.z*=Math.exp(-3*t),h.y=Math.min(h.y-40*t,-17),this.peak=c.y,this.fall(t,0,0),this.state==="ground"&&(this.swing=2,this.set("attack"),this.sT=.34,this.hitDone=!0,this.on("swing",3));break;case"stagger":h.x=this.kx*Math.max(0,1-this.sT/.34),h.z=this.kz*Math.max(0,1-this.sT/.34),this.drop(t,0,0),this.sT>.42&&this.set("ground");break;case"gather":this.sT>.75&&this.set("ground"),this.drop(t,0,0);break;case"down":h.multiplyScalar(Math.exp(-3*t)),this.fall(t,0,0);break;case"ground":case"roll":{const d=this.state==="roll";let m=n<.08?0:n<.55?1.75:Bt(3.4,5.2,(n-.55)/.45);e.dash&&n>.3&&!this.tired&&!d&&(m=8.3,this.use(13*t),this.on("dashing")),f>.35&&(m*=Bt(1,.45,bt((f-.35)/.9)));const g=this.n.x*a+this.n.z*o;if(m*=1+bt(g,-.6,.3)*.55,u&&(m=Math.min(m,1.5),this.aim&&(this.yaw=Ce(this.yaw+Ce(Math.atan2(this.aim.x,this.aim.z)-this.yaw)*(1-Math.exp(-10*t))))),d){const p=se(.55,.15,this.sT);h.x=Math.sin(this.yaw)*(3+6*p),h.z=Math.cos(this.yaw)*(3+6*p),this.sT>.56&&this.set("ground")}else{const p=m>Math.hypot(h.x,h.z)?9:11;if(h.x=qt(h.x,a*m,p,t),h.z=qt(h.z,o*m,p,t),n>.08&&!(u&&this.aim)){const x=Ce(s-this.yaw),y=x*(1-Math.exp(-11*t));this.yaw=Ce(this.yaw+y),this.turn=qt(this.turn,bt(x*1.2,-1,1),8,t)}else this.turn=qt(this.turn,0,8,t)}if(this.buf>0&&!d&&(this.buf=0,!this.tired)){h.y=7.7,this.use(5),this.set("air"),this.airT=1,this.peak=c.y,c.y+=.05,this.on("jump");break}if(e.dodge&&!d&&!this.tired)this.dodge(n,s);else if(this.abuf>0&&!d&&f<.9){this.strike(0,n,s);break}this.drop(t,a,o),f>1.28&&(this.set("swim"),this.on("splash",1));break}case"air":{if(this.airT+=t,h.x=qt(h.x,a*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),n>.1?2.4:.4,t),h.z=qt(h.z,o*Math.max(4.6,Math.min(8.3,Math.hypot(h.x,h.z))),n>.1?2.4:.4,t),n>.1&&(this.yaw=Ce(this.yaw+Ce(s-this.yaw)*(1-Math.exp(-5*t)))),h.y-=(h.y>0&&!e.jumpHeld?30:19.5)*t,h.y=Math.max(h.y,-46),this.peak=Math.max(this.peak,c.y),this.buf>0&&this.airT<.12&&(this.buf=0,h.y=7.7,this.airT=1,this.on("jump")),this.abuf>0&&l.down(c.x,c.y+.1,c.z,2.2)===null){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}if((e.glide||e.jump&&this.airT>.25&&h.y<5)&&!this.tired&&l.down(c.x,c.y+.1,c.z,l.updrafts.some(d=>Math.hypot(c.x-d.x,c.z-d.z)<d.r+.5&&Math.abs(c.y-d.y)<4)?.5:1.6)===null){this.set("glide"),h.y=Math.max(h.y*.25,-4),this.on("glide");break}this.fall(t,a,o);break}case"glide":{const d=e.dash;if(this.use((d?1.2:3)*t),this.abuf>0){this.abuf=0,this.armed=5,this.set("plunge"),this.on("swingStart",2);break}const m=l.water?this.wind:Qi,v=Math.sin(this.yaw),g=Math.cos(this.yaw);if(n>.1){const w=Ce(s-this.yaw);this.yaw=Ce(this.yaw+bt(w,-1.9*t,1.9*t)),this.bank=qt(this.bank,bt(w,-1,1),3,t)}else this.bank=qt(this.bank,0,3,t);const p=v*m.x+g*m.z,x=n>.1?Math.max(0,Math.cos(Ce(s-this.yaw))):.35,y=5.2+5.4*x+(d?6.5:0)+this.boost;h.x=qt(h.x,v*y+m.x*2.2,1.5,t),h.z=qt(h.z,g*y+m.z*2.2,1.5,t);let _=d?-13.5:-1.75-x*.35+this.boost*.28+bt(-p-.9,0,1.4)*(d?0:.7);for(const w of l.updrafts)Math.hypot(c.x-w.x,c.z-w.z)<w.r&&c.y>w.y-1&&c.y<w.y+w.h&&(_=6.5*se(w.h,w.h*.6,c.y-w.y)-1);const T=l.d.height(c.x,c.z);{const w=l.d.normal(c.x+m.x*9,c.z+m.z*9,[0,1,0],8),S=-(w[0]*m.x+w[2]*m.z);S>.12&&c.y-T<60&&!d&&(_+=S*4.2*se(60,15,c.y-T))}if(h.y=qt(h.y,_,3.2,t),this.peak=c.y,e.glide||e.dodge||this.tired){this.set("air"),this.airT=1,this.on("glideEnd");break}this.fall(t,a,o);break}case"climb":this.climb(t,e,n);break;case"swim":{if(e.jump||n>.3){const p=l.floes.find(x=>Math.hypot(c.x-x.x,c.z-x.z)<x.r+.75&&Math.abs(x.y-this.waterY)<.6&&x.t<16&&(e.jump||(x.x-c.x)*a+(x.z-c.z)*o>0));if(p){const x=Math.hypot(c.x-p.x,c.z-p.z)||1,y=Math.min(1,p.r*.55/x);c.set(p.x+(c.x-p.x)*y,p.y,p.z+(c.z-p.z)*y),h.set(0,0,0),this.n.set(0,1,0),this.set("ground"),this.on("mantle");break}}const d=e.dash&&!this.tired&&n>.2,m=(d?4:2.35)*n;h.x=qt(h.x,a*m+this.flow[0],3.5,t),h.z=qt(h.z,o*m+this.flow[1],3.5,t),n>.08?(this.yaw=Ce(this.yaw+Ce(s-this.yaw)*(1-Math.exp(-5*t))),this.use((d?11:2.6)*t)):this.use(.7*t);const v=this.waterY-1.36+Math.sin(this.t*1.9)*.035;if(h.y=qt(h.y,bt((v-c.y)*5,-3,3),9,t),this.move(t),e.glide||e.dodge){this.set("dive"),h.y=-2.6,this.on("dive");break}if(this.st<=0){this.drown();break}const g=l.down(c.x,c.y+1.1,c.z,1.4);if(this.waterY===-1/0){this.set("air");break}g!==null&&this.waterY-g<1.15?(c.y=g,this.set("ground")):e.jump&&n>.1?this.tryClimb(a,o,1):n>.3&&this.tryClimb(a,o,t);break}case"dive":{const d=Math.cos(e.pitch),m=-e.y,v=e.dash&&!this.tired?4.2:2.7,g=-Math.sin(e.yaw),p=-Math.cos(e.yaw);if(this.use((e.dash?9:4.6)*t),this.a.set(g*d*m+Math.cos(e.yaw)*e.x,-Math.sin(e.pitch)*m+(e.jumpHeld?1:0),p*d*m-Math.sin(e.yaw)*e.x),this.a.lengthSq()>1&&this.a.normalize(),h.x=qt(h.x,this.a.x*v+this.flow[0]*.5,3,t),h.y=qt(h.y,this.a.y*v+.18,3,t),h.z=qt(h.z,this.a.z*v+this.flow[1]*.5,3,t),Math.hypot(h.x,h.z)>.3&&(this.yaw=Ce(this.yaw+Ce(Math.atan2(h.x,h.z)-this.yaw)*(1-Math.exp(-5*t)))),this.move(t),this.waterY===-1/0){this.set("air");break}c.y>this.waterY-1.36&&h.y>-.3&&this.sT>.5&&(this.set("swim"),this.on("splash",.4)),this.st<=0&&this.drown();break}}c.y<-70&&this.drown(),this.ripple=qt(this.ripple,f>0&&this.state!=="dive"?bt(Math.hypot(h.x,h.z)/3,.15,1):0,5,t),this.safeT+=t,this.state==="ground"&&this.safeT>1.2&&!this.safeHold&&f<.3&&this.n.y>.85&&!l.floes.some(d=>Math.hypot(d.x-c.x,d.z-c.z)<d.r+.3)&&(this.safeT=0,this.safe.copy(c))}strike(t,e,n){this.abuf=0,this.swing=t,this.hitDone=!1,this.armed=5,!this.aim&&e>.1&&(this.yaw=n),this.set("attack"),this.on("swingStart",t)}dodge(t,e){t>.1&&(this.yaw=e),this.use(15),this.set("roll"),this.on("dodge")}knock(t,e,n){if(this.state!=="down"){if(this.state==="climb"){this.leave();return}if(this.state!=="ground"&&this.state!=="attack"&&this.state!=="roll"){this.vel.x+=t*n,this.vel.z+=e*n;return}this.kx=t*n,this.kz=e*n,this.yaw=Math.atan2(-t,-e),this.set("stagger"),this.armed=4}}wind=new R(.8,0,.6);slick=0;slipT=0;drown(){this.on("drown"),this.hurt(18),this.state!=="down"&&(this.spawn(this.safe.x,this.safe.y+.05,this.safe.z,this.yaw),this.st=this.maxSt*.5)}push(t){const e=this.pos,n=this.w;let i=!1;for(const s of t)for(let a=0;a<2;a++){const o=n.solid(e.x,e.y+s,e.z);if(o>cr)break;n.grad(e.x,e.y+s,e.z,this.g),s<1.6&&(this.g.y=Math.min(this.g.y,0));const l=this.g.length();if(l<.1)break;this.g.divideScalar(l);const c=Math.min(cr-o,.35);e.addScaledVector(this.g,c);const h=this.vel.dot(this.g);h<0&&this.vel.addScaledVector(this.g,-h),i=!0}return i}move(t){this.pos.addScaledVector(this.vel,t);const e=this.pos,n=this.w;for(const i of[.35,1,1.5]){const s=n.solid(e.x,e.y+i,e.z);if(s<cr){n.grad(e.x,e.y+i,e.z,this.g),e.addScaledVector(this.g,cr-s);const a=this.vel.dot(this.g);a<0&&this.vel.addScaledVector(this.g,-a)}}}drop(t,e,n){const i=this.pos,s=this.vel,a=this.w,o=i.x,l=i.z;i.x+=s.x*t,i.z+=s.z*t,this.push([.78,1.45]);let c=a.down(i.x,i.y+.62,i.z,1.25);if(c===null&&a.solid(i.x,i.y+.62,i.z)<0&&(i.x=o,i.z=l,s.x*=.3,s.z*=.3,c=a.down(i.x,i.y+.62,i.z,1.25)),c===null){this.state==="ground"||this.state==="roll"||this.state==="attack"?(this.set("air"),this.airT=0,this.peak=i.y,s.y=-1):i.y-=6*t;return}a.grad(i.x,c+.06,i.z,this.g,.28),this.n.lerp(this.g,1-Math.exp(-14*t)).normalize();const h=a.hitClimb,f=s.x*this.n.x+s.z*this.n.z;if(this.g.y<.66&&this.n.y<.72){if((e||n)&&f<.2&&h&&this.st>6&&!this.tired&&this.noClimb<=0&&this.enter(this.g))return;i.x+=this.g.x*5.5*t,i.z+=this.g.z*5.5*t,c=a.down(i.x,i.y+.62,i.z,1.4)??i.y-6*t}i.y=c,s.y=0,this.grounded=!0,(e||n)&&this.state==="ground"&&this.tryClimb(e,n,t)}tryClimb(t,e,n){const i=this.pos,s=this.w;if(this.tired||this.noClimb>0||this.st<6)return!1;const a=.42;return s.solid(i.x+t*a,i.y+1,i.z+e*a)<.1&&s.hitClimb&&(s.grad(i.x+t*.25,i.y+1,i.z+e*.25,this.g,.2),s.hitClimb&&this.g.y<.6&&this.g.x*t+this.g.z*e<-.5&&s.solid(i.x+t*.5,i.y+1.5,i.z+e*.5)<.25)?(this.climbT+=n,this.climbT>.13?this.enter(this.g):!1):(this.climbT=0,!1)}enter(t){return this.n.copy(t),this.climbT=0,this.vel.set(0,0,0),this.set("climb"),this.on("climb"),!0}climb(t,e,n){const i=this.pos,s=this.w,a=this.n,o=.95,l=this.a.copy(i).addScaledVector(Qi,o),c=this.b.crossVectors(Qi,a).normalize(),h=new R().crossVectors(a,c),f=e.dash&&!this.tired,u=f?2.5:1.55;n>.08?(l.addScaledVector(c,e.x*u*t).addScaledVector(h,-e.y*u*t),this.use((f?13:6.2)*t)):this.use(1.1*t),this.climbMv=qt(this.climbMv,n,8,t),this.cphase+=n*t*(f?1.5:.95);for(let v=0;v<2;v++){const g=s.solid(l.x,l.y,l.z);if(s.grad(l.x,l.y,l.z,this.g,.3),l.addScaledVector(this.g,.42-g),v===0&&g>1.1){this.leave();return}}const d=s.hitClimb;a.lerp(this.g,1-Math.exp(-9*t)).normalize(),this.yaw=Math.atan2(-a.x,-a.z),i.copy(l).addScaledVector(Qi,-o),this.slip>0?(this.slip-=t,i.addScaledVector(h,-3.4*t)):this.slick>.35&&n>.2&&a.y<.5&&this.leap<=0&&(this.slipT+=t*this.slick*(f?1.6:1),this.slipT>2.6&&(this.slipT=Math.random()*.5,this.slip=.3,this.use(5),this.on("slide")));const m=s.solid(l.x-a.x*.75,l.y+.78,l.z-a.z*.75);if(-e.y>.2&&(m>.4||a.y>.55)){const v=l.x-a.x*.85,g=l.z-a.z*.85,p=s.down(v,l.y+1.15,g,2);if(p!==null&&p>i.y+.25&&(s.grad(v,p+.06,g,this.g,.28),this.g.y>.6)){i.set(v,p,g),this.n.copy(this.g),this.set("ground"),this.noClimb=.35,this.on("mantle");return}}if(a.y>.74){const v=s.down(i.x,i.y+1,i.z,2.2);v!==null&&(i.y=v),this.set("ground"),this.noClimb=.3;return}if(e.y>.3){const v=s.down(l.x+a.x*.12,l.y,l.z+a.z*.12,1.05);if(v!==null&&(s.grad(l.x+a.x*.12,v+.06,l.z+a.z*.12,this.g,.2),this.g.y>.7)){i.y=v,i.x+=a.x*.1,i.z+=a.z*.1,this.set("ground"),this.noClimb=.4;return}}if(!d){this.on("slip"),this.leave();return}if(this.waterY>i.y+1.4){this.set("swim"),this.noClimb=.6;return}if(e.jump&&this.st>12){if(this.use(13),this.on("jump"),e.y>.3||n<.1){this.leave(),this.vel.set(a.x*5,6.2,a.z*5),this.yaw=Math.atan2(a.x,a.z);return}i.addScaledVector(h,0),this.leap=.22,this.leapX=e.x}this.leap>0&&(this.leap-=t,i.addScaledVector(h,6*t).addScaledVector(c,this.leapX*3*t)),(e.dodge||e.glide||this.st<=0)&&this.leave()}slip=0;leap=0;leapX=0;leave(){this.pos.addScaledVector(this.n,.12),this.set("air"),this.airT=1,this.noClimb=.45,this.vel.set(this.n.x*1.5,0,this.n.z*1.5),this.peak=this.pos.y}fall(t,e,n){const i=this.pos,s=this.vel,a=this.w,o=i.y;if(i.addScaledVector(s,t),this.push([.6,1.45]),s.y>0&&a.solid(i.x,i.y+1.75,i.z)<.05&&(s.y=0),this.waterY>i.y+.9&&this.state!=="down"){const l=-s.y;this.on("splash",bt(l/14,.3,1.6)),this.set(l>13?"dive":"swim"),s.y*=.35;return}if(s.y<=.1){const l=a.down(i.x,Math.max(o,i.y)+.45,i.z,Math.max(o-i.y,0)+.5);if(l!==null&&l>=i.y-.02){a.grad(i.x,l+.06,i.z,this.g,.28);const c=-s.y;if(i.y=l,this.state==="down"){s.y=0;return}if(this.g.y<.5&&this.g.y>-.2){this.n.copy(this.g),s.addScaledVector(this.g,-Math.min(0,s.dot(this.g))),i.addScaledVector(this.g,.05),(e||n)&&e*this.g.x+n*this.g.z<-.3&&!this.tired&&a.hitClimb&&this.noClimb<=0&&this.enter(this.g);return}this.n.copy(this.g),s.y=0,this.set("ground"),this.coy=0,this.landK=bt(c/13,0,1),this.on("land",c),c>17.5&&this.hurt((c-17.5)*6.2);return}}(e||n)&&this.airT>.12&&this.tryClimb(e,n,t*1.6)}animate(t,e){const n=this.hero,i=this.state,s=Math.hypot(this.vel.x,this.vel.z),a=n.pose;let o=14,l=!1;n.roll=qt(n.roll,0,30,t);const c=this.quat.setFromAxisAngle(Qi,this.yaw);if(i==="ground"){if(s>.25){const d=se(5.6,7.8,s),m=Bt(Bt(1.08,.7,bt((s-1.6)/3.4)),.56,d),v=this.phase;this.phase=(this.phase+t/m)%1,Math.floor(v*2)!==Math.floor(this.phase*2)&&this.on("step",s);const g=(this.n.x*this.vel.x+this.n.z*this.vel.z)/s;this.slopeF=qt(this.slopeF,-g,6,t),n.gait(a,this.phase,s,m,d,this.turn,this.slopeF),o=26}else n.idle(a,this.t);this.guarding&&(n.guard(a,this.guardT),o=30),this.landK>0&&n.land(a,this.landK),this.tired&&s<.3&&(a[Cs.srx]+=.4+Math.sin(this.t*6)*.05,a[Cs.hy]-=.05),l=s<3}else if(i==="attack")n.slash(a,this.swing,this.sT/ya[this.swing][1],this.sT/ya[this.swing][0]),o=34,l=!0;else if(i==="plunge")n.plunge(a),o=20;else if(i==="stagger")n.stagger(a,this.sT/.42),o=26,l=!0;else if(i==="gather")n.gather(a),o=9;else if(i==="air")n.air(a,this.vel.y,this.t),o=10;else if(i==="glide")n.glide(a,this.t,this.bank),o=8;else if(i==="roll")n.rollPose(a),o=22,n.roll=se(0,.5,this.sT)*Math.PI*2,this.sT>.5&&(n.roll=0);else if(i==="climb"){n.climb(a,this.cphase,this.climbMv);const d=Math.asin(bt(this.n.y,-.8,.95));c.multiply(new rn().setFromAxisAngle(new R(1,0,0),d))}else if(i==="swim"||i==="dive"){const d=bt(s/2+(i==="dive"?Math.abs(this.vel.y)/2:0));this.phase=(this.phase+t*Bt(.45,.85,d))%1,n.swim(a,this.phase,d,i==="dive"),o=9;const m=i==="dive"?Math.PI/2-Math.atan2(this.vel.y,Math.max(s,.4))*.9:d>.15?1.3:.06;c.multiply(new rn().setFromAxisAngle(new R(1,0,0),m))}else i==="down"&&(a.fill(0),a.set([.7,-.5,.4,.8,-.4,.3,-.7,-.4,.5,-.6,-.3,.7,.14,.12,.05,.6,-.16,.13,-.1,.6],Cs.uLx),a[Cs.hy]=-.02,c.multiply(new rn().setFromAxisAngle(new R(1,0,0),Math.min(1,this.sT*1.7)**2*1.5)),o=6);this.vq.slerp(c,1-Math.exp(-(i==="swim"||i==="dive"||i==="climb"||i==="down"?7:18)*t));const h=i==="ground"||i==="gather"?qt(this.vis.y,this.pos.y,22,t):this.pos.y;if(this.vis.set(this.pos.x,Math.abs(h-this.pos.y)>.8?this.pos.y:h,this.pos.z),i==="climb"){const d=Math.sin(Math.asin(bt(this.n.y,-.8,.95)));this.vis.addScaledVector(this.n,-.16-0*d),this.a.set(0,.95,0).applyQuaternion(this.vq),this.vis.x+=0-this.a.x,this.vis.y+=.95-this.a.y,this.vis.z+=0-this.a.z}(i==="swim"||i==="dive")&&(this.a.set(0,1.28,0).applyQuaternion(this.vq),this.vis.x-=this.a.x,this.vis.y+=1.24-this.a.y,this.vis.z-=this.a.z),n.root.position.copy(this.vis),n.root.quaternion.copy(this.vq);const f=Math.cos(this.yaw),u=Math.sin(this.yaw);n.glider.visible=i==="glide",i==="glide"?(n.glider.rotation.set(.05,0,-this.bank*.28),n.glider.scale.setScalar(qt(n.glider.scale.x,1,14,t))):n.glider.scale.setScalar(.25),n.arm(this.armed>0&&i!=="climb"&&i!=="glide"&&i!=="swim"&&i!=="dive"),n.solve(t,o,l?(d,m)=>{const v=this.vis.x+d*f+m*u,g=this.vis.z-d*u+m*f,p=this.w.down(v,this.vis.y+.5,g,1);return p===null?0:p-this.vis.y}:void 0),n.updateCape(t,this.vel,this.t,this.pos.y-(i==="ground"?0:9),i==="swim"||i==="dive")}get rippleAmt(){return this.ripple}}class wm{group=new Oe;N=220;p=new Float32Array(this.N*3);v=new Float32Array(this.N*3);a=new Float32Array(this.N*4);c=new Float32Array(this.N*3);life=new Float32Array(this.N);k=0;g=new he;px={value:900};birds;bd=[];constructor(t){const e=(s,a,o,l)=>{const c=new Rc(s,new ee({uniforms:Te({uPx:this.px}),transparent:!0,depthWrite:!1,blending:l?Bn:Ii,vertexShader:In+"uniform float uPx;"+a,fragmentShader:be+o}));return c.frustumCulled=!1,c.renderOrder=16,this.group.add(c),c};{const a=new he,o=new Float32Array(720);for(let l=0;l<720;l++)o[l]=Math.random();a.setAttribute("position",new ie(o,3)),e(a,"out vec3 vC;out float vA;void main(){vec3 B=vec3(34,9,34);vec3 q=position*B+vec3(uWind.x*uTime*.5+sin(uTime*.5+position.y*30.)*.6,sin(uTime*.4+position.x*40.)*.7+uTime*.05,uWind.y*uTime*.5+cos(uTime*.45+position.z*30.)*.6);q=mod(q-uCam+B*.5,B)-B*.5+uCam;float gy=H(q.xz);float fl=step(.55,uNight);q.y=mix(q.y,gy+.4+position.y*1.8,fl);float ok=step(gy+.1,q.y)*step(position.x*.9+.1,mix(.7,masks(q.xz).r*.6+.35,fl));vec4 m=viewMatrix*vec4(q,1.);float d=-m.z;float bl=pow(.5+.5*sin(uTime*(1.3+position.z)+position.x*60.),4.);vC=mix((uSunCol*.35+uAmbUp*.3)*vec3(1.,.95,.7),vec3(.55,1.1,.18)*bl*1.5,fl);vA=ok*smoothstep(17.,9.,d)*smoothstep(.6,2.,d)*mix(.55,1.,fl)*(1.-uUnder);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*mix(.022,.07,fl)/d,1.,24.);}","in vec3 vC;in float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vC*vA*smoothstep(1.,0.,r),1.);}",!0)}{const s=90*t.updrafts.length,a=new he,o=new Float32Array(s*3),l=new Float32Array(s*3);t.updrafts.forEach((c,h)=>{for(let f=0;f<90;f++){const u=Math.random()*6.28,d=Math.sqrt(Math.random())*c.r;o.set([c.x+Math.cos(u)*d,c.y,c.z+Math.sin(u)*d],(h*90+f)*3),l.set([Math.random(),c.h,.5+Math.random()],(h*90+f)*3)}}),a.setAttribute("position",new ie(o,3)),a.setAttribute("aS",new ie(l,3)),e(a,"in vec3 aS;out float vA;void main(){float t=fract(uTime*.16*aS.z+aS.x);vec3 q=position;q.y+=t*aS.y;q.xz+=vec2(sin(t*9.+aS.x*40.),cos(t*8.+aS.x*30.))*.5;vec4 m=viewMatrix*vec4(q,1.);vA=smoothstep(0.,.1,t)*smoothstep(1.,.5,t)*.35*smoothstep(150.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*.3/-m.z,2.,60.);}","in float vA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=abs(q.x)*7.+q.y*q.y;gl_FragColor=vec4((uAmbUp*.6+uSunCol*.15)*vA*smoothstep(1.,0.,r),1.);}",!0)}this.g.setAttribute("position",new ie(this.p,3).setUsage(Ye)),this.g.setAttribute("aA",new ie(this.a,4).setUsage(Ye)),this.g.setAttribute("aC",new ie(this.c,3).setUsage(Ye)),this.p.fill(-999),e(this.g,"in vec4 aA;in vec3 aC;out vec4 vA;out vec3 vC;out vec3 vW;void main(){vA=aA;vC=aC;vW=position;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*aA.x/max(-m.z,.1),1.,300.);}","in vec4 vA;in vec3 vC,vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.||vA.y<.004)discard;float a=vA.y*(1.-r);if(vA.z<.5)a*=.45+.8*vn(q*2.3+vA.w);vec3 c=vA.z>1.5?vC:vC*(uSunCol*.45*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(vA.z>1.5?c:fog(c,vW),a);}",!1);const n=new he;n.setAttribute("position",new Dt([0,0,.28,0,0,-.3,.75,0,-.12,0,0,.28,-.75,0,-.12,0,0,-.3],3)),this.birds=new go(n,new ee({side:ge,uniforms:Te(),vertexShader:"uniform float uTime;out vec3 vW;void main(){vec3 p=position;float k=float(gl_InstanceID);float f=sin(uTime*(7.+fract(k*.37)*3.)+k)*step(.0,sin(uTime*.6+k*1.7)+.35);p.y+=abs(p.x)*(f*.7+.15);vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:be+"in vec3 vW;void main(){gl_FragColor=vec4(fog(vec3(.045,.045,.05)*(uAmbUp*1.5+uSunCol*.2),vW),1.);}"}),26),this.birds.frustumCulled=!1,this.group.add(this.birds);const i=t.water.falls[0];for(let s=0;s<26;s++){const a=Math.floor(s/9),o=[new R(150,84,-60),new R(i.x-60,128,i.z+60),new R(-40,128,420)][a];this.bd.push({o,r:60+a*22+Math.random()*14,s:.075+Math.random()*.012,p:a*2+Math.random()*.7})}}emit(t,e,n,i,s){for(let a=0;a<i;a++){const o=this.k=(this.k+1)%this.N,l=Math.random()*6.28,c=Math.random()*s.v;this.p.set([t+Math.cos(l)*.12,e,n+Math.sin(l)*.12],o*3),this.v.set([Math.cos(l)*c,s.up*(.4+Math.random()*.8),Math.sin(l)*c],o*3),this.a.set([s.size*(.6+Math.random()*.8),s.a,s.kind??0,Math.random()*50],o*4),this.c.set(s.col,o*3),this.life[o]=s.life*(.6+Math.random()*.6)}}update(t,e){for(let o=0;o<this.N;o++){if(this.life[o]<=0){this.a[o*4+1]=0;continue}this.life[o]-=t;const l=this.a[o*4+2];this.v[o*3+1]-=(l===1?9:l>1.5?-.4:-.2)*t;for(let c=0;c<3;c++)this.v[o*3+c]*=Math.exp(-(l===1?.4:2)*t),this.p[o*3+c]+=this.v[o*3+c]*t;l<.5&&(this.a[o*4]+=t*.9),this.a[o*4+1]*=Math.exp(-t*2.4)*(this.life[o]<.2?bt(this.life[o]/.2,.6,1):1)}for(const o of["position","aA","aC"])this.g.getAttribute(o).needsUpdate=!0;const n=new Yt,i=new rn,s=new R(1,1,1),a=new R;this.birds.visible=at.uNight.value<.6,this.bd.forEach((o,l)=>{const c=o.p+e*o.s;a.set(o.o.x+Math.cos(c)*o.r,o.o.y+Math.sin(c*3+l)*5,o.o.z+Math.sin(c)*o.r),i.setFromEuler(new cn(0,-c,-.25,"YXZ")),n.compose(a,i,s),this.birds.setMatrixAt(l,n)}),this.birds.instanceMatrix.needsUpdate=!0}}class bm{constructor(t){this.d=t,this.add(6,2600,3,0,17,.019,.42,1),this.add(8,1500,2,14,44,.036,.46,2),this.add(16,1500,1,40,120,.085,.5,3),this.flowers()}d;group=new Oe;density=1;range=1;lods=[];fr=new Dr;pm=new Yt;sp=new On;add(t,e,n,i,s,a,o,l){const c=Tr(l*91),h=new Li,f=[],u=[],d=[];for(let m=0;m<e;m++){const v=c()*t,g=c()*t,p=c()*6.283,x=.55+c()*.75,y=f.length/3;for(let w=0;w<=n;w++){const S=w/n,C=a*(1-S*S*.96)*(w===n?0:1);if(w===n)f.push(v,1,g),u.push(0,p,x,c());else for(const b of[-1,1])f.push(v,S,g),u.push(b*C,p,x,c())}const _=u[y*4+3];for(let w=y;w<f.length/3;w++)u[w*4+3]=_;for(let w=0;w<n-1;w++){const S=y+w*2;d.push(S,S+1,S+2,S+1,S+3,S+2)}const T=y+(n-1)*2;d.push(T,T+1,T+2)}h.setAttribute("position",new Dt(f,3)),h.setAttribute("aB",new Dt(u,4)),h.setIndex(d),this.push(h,t,i,s,d.length,new ee({side:ge,uniforms:Te({uH:{value:o},uR:{value:new ne(i,s)}}),vertexShader:In+`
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
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:be+"in vec3 vW,vN,vC;in float vT;void main(){vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);vec3 c=lit(vC,N,V,.62,0.,mix(.45,1.,vT)*masks(vW.xz).b,vW,vT*.8);gl_FragColor=vec4(fog(c,vW),1.);}"}))}flowers(){const t=Tr(5),e=new Li,n=[],i=[],s=[],a=12;for(let o=0;o<90;o++){const l=t()*a,c=t()*a,h=.7+t()*.6,f=t(),u=t()*6;for(let m=0;m<5;m++){const v=u+m*6.283/5,g=n.length/3;for(const[p,x,y]of[[0,0,0],[.36,.7,.35],[-.36,.7,.35],[0,1,.3]])n.push(l,1,c),i.push((Math.cos(v)*x-Math.sin(v)*p)*.034*h,(Math.sin(v)*x+Math.cos(v)*p)*.034*h,y*.03*h+(x>0?0:-.004),f);s.push(g,g+1,g+3,g,g+3,g+2)}const d=n.length/3;n.push(l,0,c,l,0,c,l,1,c),i.push(-.004,0,0,f,.004,0,0,f,0,0,0,f),s.push(d,d+1,d+2)}e.setAttribute("position",new Dt(n,3)),e.setAttribute("aB",new Dt(i,4)),e.setIndex(s),this.push(e,a,0,46,s.length,new ee({side:ge,uniforms:Te(),vertexShader:In+`in vec4 aB;in vec2 aO;out vec3 vW,vC;out float vP;
      void main(){vec2 r=position.xz+aO;vec4 m=masks(r);float y=H(r);float cl=vn(r*.07+40.),sp=vn(r*.018+80.);float k=smoothstep(.52,.72,cl)*step(m.g,.2)*step(m.a,.15)*step(.86,terrN(r).y)*step(m.r,.45)*step(y,300.);bool lake=distance(r,vec2(150,-110))<560.;k*=step(lake?53.6:4.,y);k*=smoothstep(46.,36.,distance(r,uCam.xz));
       float hh=(.34+.28*fract(aB.w*37.))*step(aB.w,k);if(uBurnN>0&&burnt(r)>.3)hh=0.;vec2 bend=uWind.xy*uWind.z*(vn(r*.045-uWind.xy*uTime*.77)*.16+sin(uTime*2.6+aB.w*20.)*.03);vec3 w=vec3(r.x,y+position.y*hh,r.y);w.xz+=bend*position.y+aB.xy;w.y+=aB.z;vP=position.y;
       vec3 a=sp<.42?vec3(.86,.80,.62):sp<.58?vec3(.78,.42,.05):vec3(.30,.22,.70);vC=length(aB.xy)<.006?vec3(.75,.5,.08):a;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hh<.01)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:be+"in vec3 vW,vC;in float vP;void main(){vec3 c=lit(mix(vec3(.12,.2,.04),vC,step(.999,vP)),vec3(0,1,0),normalize(uCam-vW),.7,0.,1.,vW,.5);gl_FragColor=vec4(fog(c,vW),1.);}"}))}push(t,e,n,i,s,a){const o=new Pn(new Float32Array(1024),2);o.setUsage(Ye),t.setAttribute("aO",o);const l=new ae(t,a);l.frustumCulled=!1,this.group.add(l),this.lods.push({mesh:l,geo:t,at:o,size:e,near:n,far:i,full:s})}update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);const e=t.position,n=e.y-this.d.height(e.x,e.z);this.group.visible=n<110&&this.density>0,this.group.visible&&this.lods.forEach((i,s)=>{const a=i.far*(s===2?this.range:1),o=i.at.array,l=i.size,c=Math.floor((e.x-a)/l),h=Math.floor((e.x+a)/l),f=Math.floor((e.z-a)/l),u=Math.floor((e.z+a)/l);let d=0;i.mesh.material.uniforms.uR?.value?.set(i.near,a);for(let m=f;m<=u;m++)for(let v=c;v<=h;v++){const g=(v+.5)*l,p=(m+.5)*l,x=Math.hypot(g-e.x,p-e.z),y=l*.71;x-y>a||x+y<i.near*.8||d>=512||(this.sp.center.set(g,this.d.height(g,p),p),this.sp.radius=y+2.5,this.fr.intersectsSphere(this.sp)&&(o[d*2]=v*l,o[d*2+1]=m*l,d++))}i.geo.instanceCount=d,i.mesh.visible=d>0,i.geo.setDrawRange(0,Math.floor(i.full*this.density/45)*45),i.at.clearUpdateRanges(),i.at.addUpdateRange(0,d*2),i.at.needsUpdate=!0})}}class Cr{mesh;g=new Li;u={value:new Qt(0,0,0,1)};off=new R;static MAX=2200;constructor(){const t=new Float32Array(Cr.MAX*4);for(let e=0;e<t.length;e++)t[e]=Math.random();this.g.setAttribute("position",new Dt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),this.g.setIndex([0,1,2,2,1,3]),this.g.setAttribute("aS",new Pn(t,4)),this.mesh=new ae(this.g,new ee({uniforms:Te({uO:this.u}),transparent:!0,depthWrite:!1,side:ge,vertexShader:In+`in vec4 aS;uniform vec4 uO;out vec2 vU;out float vA,vK;
      void main(){vec3 B=vec3(26.,18.,26.);float sn=smoothstep(395.,445.,uCam.y);
       /* 雪はゆっくり落ちて揺れる。落ちた距離は CPU で積むので、風が変わっても飛ばない */
       vec3 q=aS.xyz*B+uO.xyz*(sn>.5?vec3(1.,.13,1.):vec3(1.))*(.85+.3*aS.w);if(sn>.5)q.xz+=vec2(sin(uTime*1.1+aS.w*40.),cos(uTime*.9+aS.w*50.))*.5;q=mod(q-uCam+B*.5,B)-B*.5+uCam;
       vec3 vel=vec3(uWind.x*uWind.z*2.6,-14.,uWind.y*uWind.z*2.6);vec3 dir=normalize(vel);vec3 tc=normalize(uCam-q);vec3 sd=normalize(cross(dir,tc));float d=distance(q,uCam);vec3 w;
       if(sn>.5){vec3 up=cross(tc,sd);w=q+(sd*position.x+up*(position.y*2.-1.))*(.030+.034*aS.w)*(1.+d*.03);}else w=q+sd*position.x*(.0035+d*.0011)-dir*position.y*(.38+.3*aS.w);
       vU=vec2(position.x,position.y*2.-1.);vK=sn;float occ=q.y<H(q.xz)-1.?0.:1.;vA=uRain*occ*smoothstep(.4,1.6,d)*smoothstep(13.,8.,d)*(1.-uUnder);if(vA>.001)vA*=step(.8,caveOcc(q));
       gl_Position=vA<.002?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:be+"in vec2 vU;in float vA,vK;void main(){float a=vK>.5?smoothstep(1.,.2,length(vU))*.85:(1.-abs(vU.x))*smoothstep(1.,.2,abs(vU.y))*.46;vec3 c=vK>.5?vec3(.95)*(uAmbUp+uSunCol*.2):(uAmbUp*.8+uAmbHor*.7+uSunCol*.12);gl_FragColor=vec4(c,a*vA);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=19,this.mesh.visible=!1}update(t,e){const n=at.uWind.value,i=at.uRain.value;this.off.x+=n.x*n.z*2.6*t,this.off.z+=n.y*n.z*2.6*t,this.off.y-=14*t,this.u.value.set(this.off.x,this.off.y,this.off.z,1),this.mesh.visible=i>.02,this.g.instanceCount=Math.round(Cr.MAX*e*Math.min(1,.25+i))}}const Sm=new Ur(-1,1,1,-1,0,1),Oc=new he;Oc.setAttribute("position",new ie(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));class rs{mat;mesh;scene=new Sr;constructor(t,e){this.mat=new ee({uniforms:e,fragmentShader:t,vertexShader:"out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}),this.mesh=new ae(Oc,this.mat),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(t,e){const n=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,Sm),t.autoClear=n}}const jn={low:{px:.85,shadow:1024,msaa:0,grass:.35,range:.55,lod:.62,tree:.6,q:0,bloom:!1,clouds:3,label:"省電力"},mid:{px:1.15,shadow:1024,msaa:2,grass:.65,range:.8,lod:.8,tree:.85,q:1,bloom:!0,clouds:2,label:"標準"},high:{px:1.6,shadow:2048,msaa:4,grass:1,range:1,lod:1,tree:1,q:2,bloom:!0,clouds:1,label:"高画質"}};class Em{r;scene=new Sr;cam=new yn(58,1,.18,9e3);tier="mid";scale=1;enabled=!0;stats={calls:0,tris:0};hdr;bl=[];sh;sc=new Ur(-1,1,1,-1,1,400);ss=new Sr;down;up;fin;frame=0;shNew=!0;constructor(t){this.r=new lm({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),this.r.autoClear=!1,this.r.info.autoReset=!1,this.r.setPixelRatio(1),this.scene.matrixWorldAutoUpdate=!0,this.down=new rs("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;uniform float uF;void main(){vec3 c=vec3(0);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=min(texture(uT,vUv+vec2(x,y)*uP).rgb,vec3(24.));float k=(2.-abs(float(x)))*(2.-abs(float(y)));if(uF>.5){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.9,2.6,l);k/=1.+l*.25;}c+=s*k;w+=k;}gl_FragColor=vec4(c/w,1.);}",{uT:{value:null},uP:{value:new ne},uF:{value:0}}),this.up=new rs("precision highp float;in vec2 vUv;uniform sampler2D uT;uniform vec2 uP;void main(){vec3 c=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(uT,vUv+vec2(x,y)*uP).rgb*(2.-abs(float(x)))*(2.-abs(float(y)));gl_FragColor=vec4(c/16.*.8,1.);}",{uT:{value:null},uP:{value:new ne}}),this.up.mat.blending=Bn,this.up.mat.transparent=!0,this.fin=new rs(`precision highp float;in vec2 vUv;uniform sampler2D uT,uB;uniform float uE,uBl,uHurt,uTime,uUnder,uFade;uniform vec2 uRes;uniform vec4 uRay;
      vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 u=vUv;if(uUnder>.5)u+=vec2(sin(u.y*22.+uTime*1.7),cos(u.x*19.+uTime*1.4))*.0022;vec3 c=texture(uT,u).rgb;if(uBl>.5){c+=texture(uB,u).rgb*.10;if(uRay.w>.01){vec2 d=(uRay.xy-u)/14.;vec2 q=u;vec3 g=vec3(0);float w=1.;for(int i=0;i<14;i++){q+=d;g+=texture(uB,q).rgb*w;w*=.9;}c+=g*uRay.w*.011;}}
       c=aces(c*uE*1.12);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*c*(3.-2.*c),.16);c=pow(max(c,0.),vec3(1./2.2));vec2 q=vUv-.5;c*=1.-dot(q,q)*.42;c=mix(c,vec3(.55,.03,.02),uHurt*smoothstep(.12,.55,dot(q,q)));c*=uFade;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)/255.,1.);}`,{uT:{value:null},uB:{value:null},uE:{value:1},uBl:{value:1},uHurt:{value:0},uFade:{value:1},uTime:at.uTime,uUnder:at.uUnder,uRes:{value:new ne},uRay:{value:new Qt}})}set(t,e){this.fin.mat.uniforms[t].value=e}resize(t,e){const n=jn[this.tier],i=Math.min(window.devicePixelRatio||1,3),s=Math.min(i,n.px*Math.max(1,i>2?1.1:1)),a=Math.max(2,Math.round(t*s)),o=Math.max(2,Math.round(e*s));this.r.setSize(a,o,!1),this.cam.aspect=t/e;const l=this.scale,c=Math.round(a*l),h=Math.round(o*l);this.hdr?.dispose(),this.hdr=new ln(c,h,{type:ei,samples:n.msaa,depthBuffer:!0}),this.bl.forEach(d=>d.dispose()),this.bl=[];let f=c>>1,u=h>>1;for(let d=0;d<5&&n.bloom;d++)this.bl.push(new ln(Math.max(2,f),Math.max(2,u),{type:ei,depthBuffer:!1})),f>>=1,u>>=1;if(!this.sh||this.sh.width!==n.shadow){this.sh?.dispose(),this.sh?.depthTexture?.dispose(),this.sh=new ln(n.shadow,n.shadow);const d=new Uo(n.shadow,n.shadow,mi);d.compareFunction=Ro,d.minFilter=d.magFilter=Xe,this.sh.depthTexture=d,this.shNew=!0,at.uShadow.value=d}at.uQ.value=n.q}shadows(t,e,n){const i=jn[this.tier],s=at.uSun.value,a=n*2/i.shadow,o=this.sc;o.left=o.bottom=-n,o.right=o.top=n,o.near=1,o.far=420,o.position.copy(e).addScaledVector(s,200),o.lookAt(e),o.updateMatrixWorld(),o.updateProjectionMatrix(),e.clone().applyMatrix4(o.matrixWorldInverse.copy(o.matrixWorld).invert());const l=new R(0,0,0).applyMatrix4(o.matrixWorldInverse),c=new R().setFromMatrixColumn(o.matrixWorld,0),h=new R().setFromMatrixColumn(o.matrixWorld,1);o.position.addScaledVector(c,l.x%a).addScaledVector(h,l.y%a),o.updateMatrixWorld(),o.matrixWorldInverse.copy(o.matrixWorld).invert(),at.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const f=[];this.r.setRenderTarget(this.sh),this.r.clear(!0,!0,!1);for(const d of t){if(!d.visible||!d.userData.depth||d.parent&&!this.shown(d.parent))continue;const m=d.geometry;d.frustumCulled&&(m.boundingSphere||m.computeBoundingSphere(),m.boundingSphere.center.clone().applyMatrix4(d.matrixWorld).distanceTo(e)>n*1.6+m.boundingSphere.radius)||f.push([d,d.parent,d.material])}for(const d of f)d[0].material=d[0].userData.depth;this.ss.matrixWorldAutoUpdate=!1,this.ss.children=f.map(d=>d[0]);const u=f.map(d=>d[0].frustumCulled);f.forEach(d=>d[0].frustumCulled=!1),this.r.render(this.ss,o),f.forEach((d,m)=>{d[0].material=d[2],d[0].frustumCulled=u[m]}),this.ss.children=[]}shown(t){for(;t;){if(!t.visible)return!1;t=t.parent}return!0}render(t,e,n,i){if(!this.enabled)return;const s=this.r,a=jn[this.tier];s.info.reset(),at.uCam.value.copy(this.cam.position),this.scene.updateMatrixWorld(),this.frame++;const o=new R;this.cam.getWorldDirection(o),o.y=0,o.normalize();const l=this.tier==="high"?58:46;if((this.shNew||this.tier!=="low"||this.frame%2===0)&&(this.shNew=!1,this.shadows(t,e.clone().addScaledVector(o,l*.55),l)),s.setRenderTarget(this.hdr),s.clear(!0,!0,!1),s.render(this.scene,this.cam),a.bloom){const u=this.down.mat.uniforms,d=this.up.mat.uniforms;let m=this.hdr;this.bl.forEach((v,g)=>{u.uT.value=m.texture,u.uP.value.set(1/m.width,1/m.height),u.uF.value=g?0:1,this.down.render(s,v),m=v});for(let v=this.bl.length-1;v>0;v--)d.uT.value=this.bl[v].texture,d.uP.value.set(1/this.bl[v].width,1/this.bl[v].height),this.up.render(s,this.bl[v-1])}const c=this.fin.mat.uniforms;c.uT.value=this.hdr.texture,c.uB.value=this.bl[0]?.texture??null,c.uBl.value=a.bloom?1:0;const h=at.uSun.value.clone().multiplyScalar(4e3).add(this.cam.position).project(this.cam),f=o.copy(at.uSun.value).dot(new R(0,0,-1).applyQuaternion(this.cam.quaternion));c.uRay.value.set(h.x*.5+.5,h.y*.5+.5,0,a.q>1?Math.max(0,Math.min(1,(f-.35)*2))*i:0),this.fin.render(s,null),this.stats.calls=s.info.render.calls,this.stats.tris=s.info.render.triangles}}async function Tm(r,t){const e=async l=>{const c=new Image;return c.src=t(l),await c.decode(),c},[n,i,s]=await Promise.all(["ground_albedo.webp","ground_normal.webp","leaves.webp"].map(e)),a=(l,c)=>{const f=l.height/512,u=document.createElement("canvas");u.width=512,u.height=512*f;const d=u.getContext("2d",{willReadFrequently:!0});d.drawImage(l,0,0);const m=new Do(new Uint8Array(d.getImageData(0,0,512,512*f).data.buffer),512,512,f);return m.format=an,m.colorSpace=c?sn:Kn,m.wrapS=m.wrapT=hs,m.generateMipmaps=!0,m.minFilter=Mn,m.magFilter=Xe,m.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),m.needsUpdate=!0,m};at.uAlb.value=a(n,!0),at.uNrm.value=a(i,!1);const o=new $e(s);o.colorSpace=sn,o.premultiplyAlpha=!1,o.generateMipmaps=!0,o.minFilter=Mn,o.anisotropy=2,o.needsUpdate=!0,at.uLeaf.value=o}const Am=`
const vec3 BR=vec3(5.802,13.558,33.1)*1e-6;const float BM=4.4e-6;const float RE=6371e3,RA=6431e3;
vec2 dens(float h){return exp(-max(h,0.)/vec2(8000.,1200.));}
float hit(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,D=b*b-c;return D<0.?-1.:-b+sqrt(D);}
vec3 trans(vec3 p,vec3 s){float t=hit(p,s,RA)/6.;vec2 o=vec2(0);for(int i=0;i<6;i++)o+=dens(length(p+s*t*(float(i)+.5))-RE)*t;float b=dot(p,s);float g=(b<0.&&dot(p,p)-b*b<RE*RE)?0.:1.;return g*exp(-BR*o.x*vec3(1.,1.12,1.)-BM*1.1*o.y);}
vec3 scatter(vec3 d,vec3 s){vec3 o=vec3(0,RE+150.,0);d.y=max(d.y,-.0);d=normalize(d);float t=hit(o,d,RA);float mu=dot(d,s);float pr=.0597*(1.+mu*mu);float g=.78;float pm=.1194*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
 vec2 od=vec2(0);vec3 r=vec3(0),m=vec3(0),ms=vec3(0);float a=0.;for(int i=0;i<18;i++){float b=t*pow(float(i+1)/18.,2.2);float ds=b-a;vec3 p=o+d*(a+b)*.5;a=b;vec2 e=dens(length(p)-RE)*ds;od+=e;vec3 T=exp(-BR*od.x*vec3(1.,1.1,1.)-BM*1.1*od.y);vec3 L=trans(p,s);r+=e.x*T*L;m+=e.y*T*L;ms+=e.x*T*(.3*L+.7*trans(vec3(0,RE+9000.,0),normalize(s+vec3(0,.06,0))));}
 return 12.6*(r*BR*pr+m*BM*pm+ms*BR*.055);}`;class Cm{constructor(t){this.r=t;const e={type:ei,depthBuffer:!1};this.lut=new ln(256,128,{...e,wrapS:hs}),at.uSky.value=this.lut.texture,this.pass=new rs(be+Am+`in vec2 vUv;uniform vec3 uRealSun;void main(){float e=vUv.y*2.-1.;e=sign(e)*e*e*PI*.5;float a=(vUv.x-.5)*2.*PI;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=scatter(d,uRealSun);
      c+=uNight*(vec3(.012,.020,.042)*(1.-.45*sat(d.y))+vec3(.05,.06,.08)*pow(sat(dot(d,uSun)),40.));if(d.y<0.)c*=mix(1.,.45,sat(-d.y*3.));{float L=dot(c,vec3(.3,.5,.2));c=mix(c,L*vec3(.80,.92,1.05)*(1.-.42*uGloom),uGloom*.9);}gl_FragColor=vec4(c,1.);}`,Te({uRealSun:{value:this.realSun}})),this.makeNoise(),this.cloudRT=[0,1,2].map(()=>new ln(this.csize,this.csize,e)),at.uCloud.value=this.cloudRT[0].texture,at.uCloudB.value=this.cloudRT[1].texture,this.cloudPass=new rs(be+`in vec2 vUv;
      float cd(vec3 p,bool hi){float h=(p.y-1100.)/1700.;if(h<0.||h>1.)return 0.;vec3 q=p*1.1e-4+vec3(uWind.x,0,uWind.y)*uTime*8.8e-6;float n=texture(uNoise3,vec3(q.x,.35+h*.12,q.z)).r;float cv=1.-uCover+.05*vn(q.xz*1.7);n=(n-cv)/(1.-cv)*1.7;
       n*=smoothstep(0.,.09,h)*smoothstep(1.,.25,h);n-=h*.12;if(n<=0.)return 0.;float w=texture(uNoise3,p*vec3(6.3e-4,8e-4,6.3e-4)+q*.3).g;n-=(1.-w)*.36*(1.-n*.5);if(hi&&n>0.)n-=(1.-texture(uNoise3,p*2.6e-3).g)*.17;return max(n,0.)*.032;}
      void main(){vec2 q=(vUv*2.-1.);float r=length(q);if(r>1.02){gl_FragColor=vec4(0,0,0,1);return;}float el=(1.-r);el=el*el*.9+.012;float y=sin(el*PI*.5);vec2 c=q/max(r,1e-4)*sqrt(1.-y*y);vec3 d=vec3(c.x,y,c.y);
       float a=1000./y,b=min(2800./y,a+9000.);a=1100./y;int N=44;float ds=(b-a)/float(N);float t=a+ds*h21(gl_FragCoord.xy);float T=1.;vec3 L=vec3(0);float mu=dot(d,uSun);float ph=mix(.35+.0,1.,0.)+1.5*pow(sat(mu*.5+.5),14.)+3.*pow(sat(mu),90.);
       for(int i=0;i<N;i++){vec3 p=d*t;float k=cd(p,true);if(k>0.){float o=0.;float ls=45.;vec3 lp=p;for(int j=0;j<5;j++){lp+=uSun*ls;o+=cd(lp,false)*ls;ls*=1.8;}float h=(p.y-1100.)/1700.;float be=max(exp(-o),.45*exp(-o*.16))*(1.-.6*exp(-k*180.));
         vec3 s=uCSun*be*ph*.95+mix(uAmbHor*.8,uAmbUp*1.2,h)*.95+uAmbDn*.35*(1.-h);float tr=exp(-k*ds);L+=T*(1.-tr)*s;T*=tr;if(T<.02)break;}t+=ds;}
       float f=smoothstep(.0,.16,y);L=mix(skyCol(d)*(1.-T),L,mix(.25,1.,f));gl_FragColor=vec4(L,mix(1.,T,smoothstep(.0,.05,y)));}`,Te()),this.tsRT=new ln(1024,1024,{depthBuffer:!1}),at.uTShadow.value=this.tsRT.texture,this.tsPass=new rs(be+"in vec2 vUv;float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}void main(){vec2 p=vUv*4096.-2048.;float h=hl(p)+2.5;vec3 s=uSun;float l=length(s.xz);vec2 d=s.xz/max(l,1e-3);float k=s.y/max(l,1e-3);float r=1.,t=10.;for(int i=0;i<56;i++){float y=h+k*t-hl(p+d*t);r=min(r,.5+y/(t*.035+1.5)*.5);if(r<0.)break;t*=1.085;t+=2.;if(h+k*t>1100.)break;}gl_FragColor=vec4(smoothstep(0.,1.,r));}",Te()),this.dome=new ae(new ko(8e3,24,16),new ee({side:tn,depthWrite:!1,uniforms:Te({uRealSun:{value:this.realSun}}),vertexShader:"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:be+`in vec3 vD;uniform sampler2D uCloud,uCloudB;uniform vec3 uRealSun;
      void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);float up=smoothstep(0.,.12,d.y);
       if(uNight>.01&&d.y>0.){vec3 q=d*170.;vec3 i=floor(q);float n=h21(i.xy+i.z*71.);vec3 o=fract(q)-.5;float st=step(.985,n)*smoothstep(.28,.0,length(o))*(.6+.4*sin(uTime*2.+n*900.));float mw=pow(sat(1.-abs(dot(d,normalize(vec3(.5,.35,-.8))))*2.6),2.)*(.4+.6*vn(d.xz*9.));c+=uNight*up*(st*(.4+2.*fract(n*77.))*vec3(.8,.9,1.)+mw*vec3(.03,.035,.05));
        float m=dot(d,uSun);c+=uNight*smoothstep(.99970,.99982,m)*vec3(2.2,2.3,2.4)*(.75+.25*vn(d.xy*300.));}
       float sd=dot(d,uRealSun);c+=uSunCol*(1.-uNight)*(smoothstep(.99993,.99997,sd)*40.+.14*pow(sat(sd),900.));
       if(d.y>.005){float el=asin(d.y)/(PI*.5);float r=1.-sqrt(max(el-.012,0.)/.9);vec2 u=normalize(d.xz+1e-5)*r*.5+.5;vec4 k=mix(texture(uCloud,u),texture(uCloudB,u),uCloudMix);k=mix(vec4(0,0,0,1),k,smoothstep(.03,.12,d.y));c=c*k.a+k.rgb*(1.+uFlash*1.6)+uFlash*vec3(.35,.4,.6)*(1.-k.a);}
       if(uUnder>.5)c=vec3(.012,.085,.11)*(uAmbUp.g+uSunCol.g*.25)*1.4;gl_FragColor=vec4(min(c,vec3(60.)),1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5}r;gloom=0;flash=0;lastG=0;bS=new Ft;bC=new Ft;bU=new Ft;bH=new Ft;bD=new Ft;bE=1;hour=8.2;moon=!1;exposure=1;lut;pass;lastSun=new R;realSun=new R;cloudRT;cloudPass;slice=0;first=!0;cur=0;slices=64;csize=768;dome;tsRT;tsPass;lastTS=new R;makeNoise(){const e=new Uint8Array(524288),n=[],i=(l,c)=>{const h=new Float32Array(l*l*l*3);let f=c;for(let u=0;u<h.length;u++)f=f*16807%2147483647,h[u]=f/2147483647;return h},s=[4,8,16];s.forEach((l,c)=>n.push(i(l,1234+c*77)));const a=(l,c,h,f)=>{const u=s[f],d=n[f];l*=u,c*=u,h*=u;const m=l|0,v=c|0,g=h|0;let p=9;for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let _=-1;_<2;_++){const T=((m+x+u)%u*u*u+(v+y+u)%u*u+(g+_+u)%u)*3,w=m+x+d[T]-l,S=v+y+d[T+1]-c,C=g+_+d[T+2]-h;p=Math.min(p,w*w+S*S+C*C)}return 1-Math.min(1,Math.sqrt(p))};for(let l=0,c=0;l<64;l++)for(let h=0;h<64;h++)for(let f=0;f<64;f++,c+=2){const u=a(f/64,h/64,l/64,0),d=a(f/64,h/64,l/64,1),m=a(f/64,h/64,l/64,2);e[c]=bt(u*.72+d*.24+m*.1)*255,e[c+1]=bt(d*.55+m*.55+.08)*255}const o=new _c(e,64,64,64);o.format=Pr,o.type=Dn,o.minFilter=o.magFilter=Xe,o.wrapS=o.wrapT=o.wrapR=hs,o.unpackAlignment=1,o.needsUpdate=!0,at.uNoise3.value=o}renderSlice(t,e){const n=this.csize/this.slices;t.scissorTest=!0,t.scissor.set(0,e*n,this.csize,n),this.cloudPass.render(this.r,t),t.scissorTest=!1}*prewarm(){this.update(0,!0);for(let t=0;t<this.slices;t++)this.renderSlice(this.cloudRT[0],t),t%8===7&&(yield t/this.slices);this.cur=0,at.uCloud.value=this.cloudRT[0].texture,at.uCloudB.value=this.cloudRT[0].texture}update(t,e=!1){this.hour=(this.hour+t+24)%24;const n=(this.hour-6)/12*Math.PI,i=this.realSun.set(Math.cos(n),Math.sin(n)*.92,.42+.1*Math.sin(n)).normalize(),s=se(.02,-.12,i.y);this.moon=i.y<-.07;const a=this.moon?new R(-i.x,Math.max(.22,-i.y),.45).normalize():i;if(at.uNight.value=s,at.uSun.value.copy(a),at.uGloom.value=this.gloom,!e&&this.lastSun.distanceTo(i)<.0025&&Math.abs(this.gloom-this.lastG)<.015){this.tint();return}this.lastSun.copy(i),this.lastG=this.gloom;const o=Math.asin(i.y),l=[.1,.24,.56].map(p=>Math.exp(-p*.95/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)))),c=se(-.05,.05,i.y),h=.16*se(-.07,-.2,i.y);this.moon?at.uSunCol.value.setRGB(.55*h,.72*h,1.05*h):at.uSunCol.value.setRGB(4.6*l[0]*c,4.6*l[1]*c,4.6*l[2]*c);{const p=.42/(Math.max(Math.sin(o),0)+.15*Math.pow(Math.max(o*57.3+3.885,.05),-1.253)),x=4.6*se(-.09,.02,i.y);this.moon?at.uCSun.value.copy(at.uSunCol.value):at.uCSun.value.setRGB(x*Math.exp(-.1*p),x*Math.exp(-.24*p),x*Math.exp(-.56*p))}const f=se(-.16,.5,i.y),u=se(.4,.02,Math.abs(i.y))*se(-.2,0,i.y),d=[Bt(.016,.37,f),Bt(.028,.53,f),Bt(.06,.84,f)],m=[Bt(.018,.55,f)+.22*u,Bt(.026,.66,f)+.08*u,Bt(.045,.82,f)];at.uAmbUp.value.setRGB(d[0],d[1],d[2]),at.uAmbHor.value.setRGB(m[0]*.8,m[1]*.8,m[2]*.8);const v=at.uSunCol.value,g=Math.max(a.y,0);at.uAmbDn.value.setRGB((v.r*g+d[0])*.13,(v.g*g+d[1])*.13,(v.b*g+d[2])*.07),this.bS.copy(at.uSunCol.value),this.bC.copy(at.uCSun.value),this.bU.copy(at.uAmbUp.value),this.bH.copy(at.uAmbHor.value),this.bD.copy(at.uAmbDn.value),this.bE=Bt(5.2,1,se(-.16,.12,i.y)),this.tint(),this.pass.render(this.r,this.lut),(e||this.lastTS.distanceTo(a)>.006)&&(this.lastTS.copy(a),this.tsPass.render(this.r,this.tsRT))}tint(){const t=this.gloom,e=this.flash,n=(i,s,a)=>{const o=s.r*.3+s.g*.5+s.b*.2,l=t*.75;i.setRGB((s.r+(o*.84-s.r)*l)*a+e*.9,(s.g+(o*.97-s.g)*l)*a+e*1,(s.b+(o*1.12-s.b)*l)*a+e*1.35)};at.uSunCol.value.copy(this.bS).multiplyScalar(1-.86*t),at.uCSun.value.copy(this.bC).multiplyScalar(1-.66*t),n(at.uAmbUp.value,this.bU,1-.2*t),n(at.uAmbHor.value,this.bH,1-.26*t),at.uAmbDn.value.copy(this.bD).multiplyScalar(1-.5*t),at.uFlash.value=e,this.exposure=this.bE*(1+.12*t)}redraw(){for(const t of this.prewarm());this.slice=0,this.first=!0}stepClouds(){const t=this.cur,e=(t+1)%3,n=(t+2)%3;this.renderSlice(this.cloudRT[e],this.slice),at.uCloud.value=this.cloudRT[this.first?t:n].texture,at.uCloudB.value=this.cloudRT[t].texture,at.uCloudMix.value=(this.slice+1)/this.slices,++this.slice>=this.slices&&(this.slice=0,this.cur=e,this.first=!1)}}const Ma=["wind","fire","ice","bolt"],Ve={wind:{n:"風",skill:"風刃",col:[.35,2.4,1.8],css:"#7fe0c8",tip:"敵の体勢を崩しやすい",done:"吹き飛ばし"},fire:{n:"炎",skill:"炎渦",col:[3.4,1.05,.18],css:"#ff9a4d",tip:"草を燃やして上昇気流を作る。寒さと暗さにも効く",done:"炎上"},ice:{n:"氷",skill:"氷華",col:[.7,1.9,3.2],css:"#9fdcff",tip:"水辺で振ると足場ができる。敵を凍らせる",done:"凍結"},bolt:{n:"雷",skill:"雷鳴",col:[2.1,1.5,3.6],css:"#d2b4ff",tip:"近くの敵へ伝わる。雨の日はさらに強い",done:"感電"}},Rm={kure:["fire",null],kazakiri:["ice","wind"],bannin:["bolt","fire"]},Rs=(r,t=1)=>r==="king"?[["fire","ice","bolt"][t-1]??"bolt",null]:Rm[r],Ze=10,wa=55,ba=8,hr=14,ur=12,Xn=14,Zl=16,fr=18;class Pm{constructor(t,e,n,i){this.w=t,this.p=e,this.fx=n,this.au=i;{const s=new ps(1.5,2.1);s.translate(0,.95,0),this.flames=new go(s,new ee({uniforms:Te(),transparent:!0,depthWrite:!1,side:ge,blending:Bn,vertexShader:In+"in vec4 aI;out vec2 vU;out float vS;void main(){vU=uv;vS=fract(aI.x*.37+aI.z*.73)*50.;vec3 r=normalize(cross(vec3(0,1,0),uCam-aI.xyz));vec3 q=aI.xyz+(r*position.x+vec3(uWind.x,0,uWind.y)*uWind.z*.22*position.y*position.y+vec3(0,position.y,0))*aI.w;gl_Position=aI.w<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:be+"in vec2 vU;in float vS;void main(){vec2 u=vec2(vU.x*2.-1.,vU.y);float t=uTime+vS;float n=vn(vec2(u.x*2.6+vS,u.y*3.-t*2.8))*.6+vn(vec2(u.x*6.,u.y*6.-t*4.6))*.4;float w=mix(.62,.05,pow(u.y,.8));float f=smoothstep(w,w*.15,abs(u.x+(n-.5)*.6*u.y))*smoothstep(1.,.25,u.y+n*.42)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.5,.2,.02),vec3(3.,1.4,.3),smoothstep(.25,.95,f*(1.3-u.y)));gl_FragColor=vec4(c*f*1.5,1.);}"}),ba*hr),s.setAttribute("aI",new Pn(this.fa,4).setUsage(Ye)),this.flames.frustumCulled=!1,this.flames.renderOrder=15,this.flames.visible=!1,this.group.add(this.flames)}{const s=new ti(1,.8,.5,11,1),a=s.getAttribute("position");for(let l=0;l<a.count;l++){const c=a.getX(l),h=a.getZ(l),f=Math.atan2(h,c),u=Math.hypot(c,h)*(.93+.1*Math.sin(f*3+1)+.05*Math.sin(f*5));a.setXYZ(l,Math.cos(f)*u,a.getY(l)-.25,Math.sin(f)*u)}const o=s.toNonIndexed();o.computeVertexNormals(),this.floes=new go(o,new ee({uniforms:Te(),vertexShader:"out vec3 vW,vN;void main(){vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:be+"in vec3 vW,vN;void main(){vec3 N=normalize(vN);float a=vn(vW.xz*3.1),b=vn(vW.xz*9.+4.),cr=smoothstep(.035,.0,abs(vn(vW.xz*1.7+9.)-.5))+smoothstep(.02,.0,abs(vn(vW.xz*3.3+2.)-.5))*.6;vec3 al=mix(vec3(.26,.50,.60),vec3(.62,.78,.86),a*.6+b*.25+cr*.5);if(N.y>.6)N=normalize(N+vec3(a-.5,0.,b-.5)*.16);vec3 c=lit(al,N,normalize(uCam-vW),mix(.10,.35,b),0.,1.,vW,.3)+vec3(.02,.07,.09)*(uAmbUp+uSunCol*.15);gl_FragColor=vec4(fog(c,vW),1.);}"}),Zl),this.floes.frustumCulled=!1,this.floes.visible=!1,this.group.add(this.floes)}{const s=new he,a=[];for(let o=0;o<ur;o++)for(let l=0;l<Xn;l++){const c=(o*(Xn+1)+l)*2;a.push(c,c+1,c+2,c+2,c+1,c+3)}s.setAttribute("position",new ie(this.ap,3).setUsage(Ye)),s.setAttribute("aW",new ie(this.aw,2).setUsage(Ye)),s.setIndex(a),this.am=new ae(s,new ee({transparent:!0,depthWrite:!1,side:ge,blending:Bn,vertexShader:"in vec2 aW;out vec2 vW;void main(){vW=aW;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vW;void main(){float e=1.-abs(vW.x);gl_FragColor=vec4((vec3(1.4,1.1,3.)*e*e+vec3(5.,5.,6.)*smoothstep(.62,.95,e))*vW.y,1.);}"})),this.am.frustumCulled=!1,this.am.renderOrder=18,this.am.visible=!1,this.group.add(this.am);for(let o=0;o<ur;o++)this.arcs.push({a:new R,b:new R,w:.1,t:0,len:.2,p:new Float32Array((Xn+1)*3)})}}w;p;fx;au;group=new Oe;cur="wind";fires=[];flames;fa=new Float32Array(ba*hr*4);floes;arcs=[];am;ap=new Float32Array(ur*(Xn+1)*6);aw=new Float32Array(ur*(Xn+1)*4);glow=null;swordCol=new Ft;M=new Yt;Q=new rn;onHeat=()=>{};flammable(t,e){const n=this.w.d,i=n.height(t,e);return at.uWet.value<.4&&n.mask(t,e,1)<.3&&n.mask(t,e,3)<.3&&n.normal(t,e)[1]>.8&&i<320&&i>1.5&&n.water(t,e)===-1/0&&!(Math.hypot(t-150,e+110)<560&&i<53.5)}ignite(t,e,n=0){if(!this.flammable(t,e)||this.fires.some(o=>Math.hypot(o.x-t,o.z-e)<(o.t<Ze?1.8:o.r*.75)))return!1;if(this.fires.length>=ba){const o=this.fires.filter(l=>l.t>=Ze).sort((l,c)=>c.t-l.t)[0];if(!o)return!1;this.fires.splice(this.fires.indexOf(o),1)}const i=this.w.d.height(t,e),s={x:t,y:i,z:e,r:1.5,h:24},a={p:new R(t,i+1.2,e),r:14,c:new Ft(0,0,0),f:1};return this.w.updrafts.push(s),this.w.lights.push(a),this.fires.push({x:t,y:i,z:e,r:.6,t:0,gen:n,born:0,k:0,up:s,light:a,seed:Math.floor(Math.random()*999),tick:.6}),this.au.sfx("ignite"),!0}quench(t){if(t.up){const e=this.w.updrafts.indexOf(t.up);e>=0&&this.w.updrafts.splice(e,1),t.up=null}if(t.light){const e=this.w.lights.indexOf(t.light);e>=0&&this.w.lights.splice(e,1),t.light=null}t.t<Ze&&(t.t=Ze)}freeze(t,e,n=1.55){const i=this.w.d,s=this.w.floes,a=i.water(t,e);if(a===-1/0||a-i.height(t,e)<.25)return!1;const o=s.find(l=>Math.hypot(l.x-t,l.z-e)<1.7&&Math.abs(l.y-a)<1);return o?(o.t=Math.min(o.t,.4),!1):(s.length>=Zl&&s.splice(s.indexOf(s.reduce((l,c)=>l.t>c.t?l:c)),1),s.push({x:t,y:a+.14,z:e,r:n,t:0,k:.2,yaw:Math.random()*6}),this.fx.emit(t,a+.2,e,12,{v:2.4,up:1.6,size:.09,a:.9,life:.7,col:[1.2,2.2,3],kind:2}),this.au.sfx("freeze"),!0)}swing(t){const e=this.p.pos,n=Math.sin(this.p.yaw),i=Math.cos(this.p.yaw);if(this.cur==="fire"&&t>=2&&this.ignite(e.x+n*2.6,e.z+i*2.6),this.cur==="ice")for(const s of[1.8,2.6,3.4]){const a=e.x+n*s,o=e.z+i*s;if(!this.w.floes.some(l=>Math.hypot(l.x-a,l.z-o)<2)&&Math.abs(this.w.d.water(a,o)-e.y)<2.5&&this.freeze(a,o))break}}arc(t,e,n=.09,i=.22){const s=this.arcs.reduce((l,c)=>l.t<c.t?l:c);s.a.copy(t),s.b.copy(e),s.w=n,s.t=s.len=i;const a=t.distanceTo(e),o=Math.min(a*.09,14);for(let l=0;l<=Xn;l++){const c=l/Xn,h=Math.sin(c*Math.PI)>.05?1:0;for(let f=0;f<3;f++)s.p[l*3+f]=t.getComponent(f)+(e.getComponent(f)-t.getComponent(f))*c+(Math.random()-.5)*2*o*h}}skyBolt(t,e,n,i=.5){const s=new R(t+(Math.random()-.5)*60,e+260,n+(Math.random()-.5)*60),a=new R(t,e,n);this.arc(s,a,i,.32);const o=s.clone().lerp(a,.55);this.arc(o,new R(t+40*(Math.random()-.5),e+70,n+40*(Math.random()-.5)),i*.5,.24)}next(){this.cur=Ma[(Ma.indexOf(this.cur)+1)%4],this.paint();const t=this.p.pos;this.fx.emit(t.x,t.y+1.1,t.z,14,{v:1.8,up:1.6,size:.08,a:1,life:.7,col:Ve[this.cur].col,kind:2}),this.au.sfx("elem",Ma.indexOf(this.cur))}paint(){this.p.hero.tint(this.cur==="wind"?null:Ve[this.cur].col)}reset(){for(const t of this.fires)this.quench(t);this.fires.length=0,this.w.floes.length=0}update(t,e){const n=this.w,i=at.uCam.value,s=at.uWind.value;for(const u of this.fires)if(u.t+=t*(u.t<Ze?1+e*4:1),u.t<Ze){if(u.r=Math.min(3.3,u.r+t*.5),u.k=Math.min(1,u.k+t*.17),u.up&&(u.up.r=u.r+.4),u.light?.c.setRGB(4.6,1.8,.45).multiplyScalar(se(0,1.5,u.t)*se(Ze,Ze-2,u.t)),u.born<2&&u.gen<3&&u.t>3+u.born*2.6){u.born++;const d=Math.atan2(s.y,s.x)+(Math.random()-.5)*1.5,m=3.7+Math.random()*1.2;Math.random()<.45+s.z*.25&&this.ignite(u.x+Math.cos(d)*m,u.z+Math.sin(d)*m,u.gen+1)}if((u.tick-=t)<0&&(u.tick=.5,this.onHeat(u)),Math.random()<t*14){const d=Math.random()*6.28,m=Math.random()*u.r;this.fx.emit(u.x+Math.cos(d)*m,u.y+.8,u.z+Math.sin(d)*m,1,{v:.8,up:3.2,size:.05,a:1,life:1.4,col:[4,1.5,.3],kind:2})}}else this.quench(u),u.k=1-se(Ze+wa*.35,Ze+wa,u.t);for(let u=this.fires.length-1;u>=0;u--)this.fires[u].t>Ze+wa&&this.fires.splice(u,1);at.uBurnN.value=this.fires.length;let a=!1;this.fa.fill(0),this.fires.forEach((u,d)=>{if(at.uBurn.value[d].set(u.x,u.z,u.r,u.k),u.t>=Ze)return;a=!0;const m=se(0,.8,u.t)*se(Ze,Ze-2.5,u.t);for(let v=0;v<hr;v++){const g=Jt(v,u.seed,1)*6.28,p=Math.sqrt(Jt(v,u.seed,2))*3.1,x=u.x+Math.cos(g)*p,y=u.z+Math.sin(g)*p;p>u.r||this.fa.set([x,n.d.height(x,y)-.1,y,m*(.5+.55*Jt(v,u.seed,3))*se(u.r,u.r-.8,p)],(d*hr+v)*4)}}),this.flames.visible=a,a&&(this.flames.geometry.getAttribute("aI").needsUpdate=!0);const o=n.floes;for(const u of o)u.t+=t,u.k=Math.min(1,se(-.1,.35,u.t))*se(fr,fr-1.6,u.t);for(let u=o.length-1;u>=0;u--)o[u].t>=fr&&o.splice(u,1);this.floes.visible=o.length>0,this.floes.count=o.length,o.forEach((u,d)=>{const m=u.t>fr-4?Math.sin(u.t*34)*.02:0;this.Q.setFromAxisAngle(Jl,u.yaw),this.floes.setMatrixAt(d,this.M.compose(new R(u.x+m,u.y,u.z),this.Q,new R(u.r*u.k+.001,1,u.r*u.k+.001)))}),o.length&&(this.floes.instanceMatrix.needsUpdate=!0);let l=!1;const c=new R,h=new R,f=new R;this.arcs.forEach((u,d)=>{u.t=Math.max(0,u.t-t);const m=u.t>0?u.t/u.len*(.65+.35*Math.sin(u.t*90)):0;m>0&&(l=!0),c.subVectors(u.b,u.a).normalize();for(let v=0;v<=Xn;v++){const g=(d*(Xn+1)+v)*2;f.fromArray(u.p,v*3),h.subVectors(i,f).cross(c).normalize().multiplyScalar(m>0?u.w:0);for(const p of[0,1]){const x=p?-1:1;this.ap[(g+p)*3]=f.x+h.x*x,this.ap[(g+p)*3+1]=f.y+h.y*x,this.ap[(g+p)*3+2]=f.z+h.z*x,this.aw[(g+p)*2]=x,this.aw[(g+p)*2+1]=m}}}),this.am.visible=l,l&&(this.am.geometry.getAttribute("position").needsUpdate=!0,this.am.geometry.getAttribute("aW").needsUpdate=!0),this.cur==="fire"?(this.glow||(this.glow={p:new R,r:11,c:this.swordCol.setRGB(1.5,.62,.16),f:1},n.lights.push(this.glow)),this.glow.p.copy(this.p.pos).addScaledVector(Jl,1.5)):this.glow&&(n.lights.splice(n.lights.indexOf(this.glow),1),this.glow=null)}burning(t,e,n){return this.fires.find(i=>i.t>.8&&i.t<Ze-.5&&Math.hypot(i.x-t,i.z-n)<i.r*.8&&Math.abs(i.y-e)<1.4)}}const Jl=new R(0,1,0);class Cn{constructor(t){this.col=t}col;p=[];n=[];c=[];ix=[];add(t,e,n,i,s=0){const a=this.p.length/3,o=t.getAttribute("position"),l=t.getAttribute("normal"),c=new R,h=new Xt().getNormalMatrix(e);for(let u=0;u<o.count;u++)c.fromBufferAttribute(o,u).applyMatrix4(e),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(l,u).applyMatrix3(h).normalize(),this.n.push(c.x,c.y,c.z),this.c.push(n.r,n.g,n.b,i+s*10);const f=t.index;if(f)for(let u=0;u<f.count;u++)this.ix.push(a+f.getX(u));else for(let u=0;u<o.count;u++)this.ix.push(a+u)}box(t,e,n,i,s,a,o=0,l={}){const c=new Ui(i,s,a,3,3,3),h=c.getAttribute("position"),f=l.wear??.05,u=Math.min(f+.02,i/4,s/4,a/4),d=new R,m=new R;for(let v=0;v<h.count;v++){d.fromBufferAttribute(h,v);const g=[i,s,a].map((y,_)=>Math.abs(Math.abs(d.getComponent(_))-y/2)<1e-4?1:0),p=g[0]+g[1]+g[2];m.copy(d);for(let y=0;y<3;y++){const _=[i,s,a][y]/2;g[y]?p>1&&m.setComponent(y,Math.sign(d.getComponent(y))*(_-u*(p>2?.55:.35))):m.setComponent(y,Math.sign(d.getComponent(y))*(_-u))}const x=Jt((t+d.x)*53,(n+d.z)*41,(e+d.y)*37)-.5;m.multiplyScalar(1+x*f*.5/Math.max(i,s,a)),h.setXYZ(v,m.x,m.y,m.z)}c.computeVertexNormals(),this.smooth(c),this.add(c,new Yt().makeRotationFromEuler(new cn(l.rx??0,o,l.rz??0,"YXZ")).setPosition(t,e,n),new Ft(l.col??16777215),l.layer??1,l.emit),l.solid!==!1&&this.col.push({x:t,y:e,z:n,hx:i/2,hy:s/2,hz:a/2,c:Math.cos(o),s:Math.sin(o),kind:0,climb:l.climb??!0})}smooth(t){const e=t.getAttribute("position"),n=t.getAttribute("normal"),i=new Map;for(let s=0;s<e.count;s++){const a=`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`,o=i.get(a)??[0,0,0];o[0]+=n.getX(s),o[1]+=n.getY(s),o[2]+=n.getZ(s),i.set(a,o)}for(let s=0;s<e.count;s++){const a=i.get(`${e.getX(s).toFixed(3)},${e.getY(s).toFixed(3)},${e.getZ(s).toFixed(3)}`),o=Math.hypot(a[0],a[1],a[2])||1;n.setXYZ(s,a[0]/o,a[1]/o,a[2]/o)}}cyl(t,e,n,i,s,a,o={}){const l=o.sides??24,c=new ti(s,i,a,l,5),h=c.getAttribute("position");for(let u=0;u<h.count;u++){let d=h.getX(u),m=h.getY(u),v=h.getZ(u);const g=Math.atan2(v,d),p=o.flute?1-o.flute*(.5+.5*Math.cos(g*l/2)):1;o.broken&&m>a/2-.01&&(m-=(.5+.5*Math.sin(g*2+t))*i*1.3+Jt(g*9,t)*i*.4),h.setXYZ(u,d*p,m,v*p)}c.computeVertexNormals();const f=c.getAttribute("normal");for(let u=0;u<=5;u++){const d=u*(l+1),m=d+l,v=f.getX(d)+f.getX(m),g=f.getY(d)+f.getY(m),p=f.getZ(d)+f.getZ(m),x=Math.hypot(v,g,p)||1;f.setXYZ(d,v/x,g/x,p/x),f.setXYZ(m,v/x,g/x,p/x)}this.add(c,new Yt().makeRotationFromEuler(new cn(o.rx??0,o.yaw??0,o.rz??0,"YXZ")).setPosition(t,e,n),new Ft(o.col??16777215),o.layer??1,o.emit),o.solid!==!1&&!o.rx&&!o.rz&&this.col.push({x:t,y:e-(o.broken?i*.4:0),z:n,hx:Math.max(i,s),hy:a/2,hz:0,c:1,s:0,kind:1,climb:o.climb??!0})}mesh(){const t=new he;t.setAttribute("position",new Dt(this.p,3)),t.setAttribute("normal",new Dt(this.n,3)),t.setAttribute("aC",new Dt(this.c,4)),t.setIndex(this.ix);const e=new ae(t,Lm());return e.userData.depth=Um(),e}}let Dm,Im;const Lm=()=>Dm??=new ee({side:ge,uniforms:Te(),vertexShader:"in vec4 aC;out vec3 vW,vN,vL,vM;out vec4 vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=position;vM=normal;vN=normalize(mat3(modelMatrix)*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:be+gi+`in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);vec3 a,n;float h;
   if(L>7.5){vec3 c=lit(vC.rgb*.6,N,normalize(uCam-vW),.32,.9,.9,vW,0.);c+=vC.rgb*em*.8;gl_FragColor=vec4(fog(c,vW),1.);return;}
   triplanar(L,vL,normalize(vM),L<1.5?.45:L>6.5?1.2:.8,a,n,h);n=n*(L<1.5?.6:.8);float g=H(vW.xz);float moss=L<1.5?smoothstep(.55,.8,vn(vW.xz*.9+vW.y)*.6+vn(vW.xz*3.+vW.y*2.)*.25+N.y*.28)*.55:0.;a*=vC.rgb*(L<1.5?1.9:1.);a=mix(a,vec3(.075,.095,.03)*(.6+h),moss);a*=mix(vec3(.62,.58,.5),vec3(1),smoothstep(0.,.8,vW.y-g));
   vec3 M=normalize(N+n);vec3 c=lit(a,M,normalize(uCam-vW),L>6.5?.95:.82,0.,(.45+.55*h)*mix(.55,1.,smoothstep(-.1,.7,vW.y-g)),vW,L>6.5?.25:0.);c+=vC.rgb*em*2.5;gl_FragColor=vec4(fog(c,vW),1.);}`}),Um=()=>Im??=new ee({side:ge,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});function Hc(r,t=3){const e=new Lr(1,t),n=e.getAttribute("position"),i=Tr(r),s=Array.from({length:11},()=>({v:new R(i()-.5,i()-.5,i()-.5).normalize(),d:.62+i()*.3})),a=new R,o=new Map,l=[],c=[];for(let f=0;f<n.count;f++){a.fromBufferAttribute(n,f);const u=`${a.x.toFixed(4)},${a.y.toFixed(4)},${a.z.toFixed(4)}`;let d=o.get(u);if(d===void 0){for(const m of s){const v=a.dot(m.v)-m.d;v>0&&a.addScaledVector(m.v,-v*.92)}a.multiplyScalar(1+(Jt(a.x*90,a.y*90,a.z*90)-.5)*.035),d=l.length/3,o.set(u,d),l.push(a.x,a.y*.8,a.z)}c.push(d)}const h=new he;return h.setAttribute("position",new Dt(l,3)),h.setIndex(c),h.computeVertexNormals(),h}class Ql{all=[];grid=new Map;seal(){this.grid.clear();for(const t of this.all){const e=Math.hypot(t.hx,t.hz)+2;for(let n=Math.floor((t.x-e)/8);n<=Math.floor((t.x+e)/8);n++)for(let i=Math.floor((t.z-e)/8);i<=Math.floor((t.z+e)/8);i++){const s=(n+256)*512+i+256;(this.grid.get(s)??this.grid.set(s,[]).get(s)).push(t)}}}at(t,e){return this.grid.get((Math.floor(t/8)+256)*512+Math.floor(e/8)+256)}static dist(t,e,n,i){const s=e-t.x,a=Math.abs(n-t.y)-t.hy,o=i-t.z;let l,c;return t.kind?(l=Math.hypot(s,o)-t.hx,c=-1e9):(l=Math.abs(s*t.c-o*t.s)-t.hx,c=Math.abs(s*t.s+o*t.c)-t.hz),Math.hypot(Math.max(l,0),Math.max(c,0),Math.max(a,0))+Math.min(Math.max(l,c,a),0)}}const Wo={kure:{name:"石くれ",hp:46,r:.5,h:.9,dmg:10,speed:3.7,xp:12,shard:1,poise:1,scale:1,sight:17},bannin:{name:"石の番人",hp:165,r:.7,h:2.3,dmg:22,speed:2.5,xp:36,shard:4,poise:60,scale:1,sight:19},kazakiri:{name:"風切り",hp:54,r:.55,h:2.5,dmg:13,speed:3.2,xp:22,shard:2,poise:1,scale:1,sight:23},king:{name:"石の王 ガルド",hp:3e3,r:1.7,h:5.6,dmg:28,speed:2.9,xp:320,shard:40,poise:420,scale:2.45,sight:24}},Vc=9,Wc=`in vec4 aC;in float aP;uniform mat4 uP[${Vc}];`,Gc="vec4 w=uP[int(aP+.5)]*vec4(position,1.);",Nm=(r,t)=>new ee({side:ge,uniforms:Te({uFx:r,uP:t}),vertexShader:Wc+`out vec3 vW,vN,vL,vM;out vec4 vC;void main(){${Gc}vW=w.xyz;vL=position*1.3;vM=normal;vN=normalize(mat3(uP[int(aP+.5)])*normal);vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:be+gi+`uniform vec4 uFx;in vec3 vW,vN,vL,vM;in vec4 vC;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float em=floor(vC.a/10.+.01);float L=floor(vC.a-em*10.+.5);
   if(L>7.5){vec3 b=mix(vC.rgb,vec3(1.,.16,.05),uFx.y);b=mix(b,vec3(.18,.2,.24),uFx.z);gl_FragColor=vec4(fog(b*(.9+.35*sin(uTime*3.+vL.y*4.)+uFx.y*4.+uFx.x*4.)*2.2,vW),1.);return;}
   vec3 a,n;float h;triplanar(L,vL,normalize(vM),.7,a,n,h);float ms=smoothstep(.5,.75,vn(vL.xz*2.3+vL.y)*.55+vM.y*.42);a*=vC.rgb*1.9;a=mix(a,vec3(.06,.085,.028)*(.6+h),ms*.8);
   vec3 c=lit(a,normalize(N+n*.75),normalize(uCam-vW),.8,0.,(.5+.5*h)*mix(.5,1.,smoothstep(-.1,.7,vW.y-H(vW.xz))),vW,0.);c+=(c*1.6+vec3(.2,.18,.15))*uFx.x+vec3(.9,.12,.02)*uFx.y*.10;float q=vn(vL.xz*3.+vec2(vL.y*2.-uTime*2.,0.));if(uFx.w>3.5)c+=vec3(1.6,1.2,3.4)*step(.72,vn(vL.xy*9.+uTime*23.));else if(uFx.w>2.5)c=mix(c,(vec3(.42,.68,.85)*(uAmbUp+uSunCol*.35*sat(dot(N,uSun)))+vec3(.03,.10,.14))*(.7+.6*h),.86);else if(uFx.w>1.5)c=mix(c,vec3(.45,.66,.80)*(uAmbUp+uSunCol*.25),.42*smoothstep(.2,.7,N.y*.5+h));else if(uFx.w>.5)c+=vec3(1.5,.36,.04)*smoothstep(.5,.85,q);gl_FragColor=vec4(fog(c,vW),1.);}`}),zm=r=>new ee({side:ge,uniforms:{uP:r},vertexShader:Wc+`void main(){${Gc}gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),Sa=12170148,Un=9275516,tc=5824704,ec=new Map;function Fm(r){const t=ec.get(r);if(t)return t;const e=new Cn([]),n=[],i=new Yt,s=(c,h)=>{for(h();n.length<e.p.length/3;)n.push(c)},a=(c,h,f,u,d,m,v,g=Sa,p=1,x=0,y=2)=>e.add(Hc(c,y),i.compose(new R(h,f,u),new rn().setFromEuler(new cn(0,c,0)),new R(d,m,v)),new Ft(g),p,x),o=(c,h,f,u)=>a(5,c,h,f,u,u,u,tc,8,1,1);if(r==="kure"){s(0,()=>{a(3,0,0,0,.46,.42,.5),a(8,.2,.26,-.12,.24,.24,.26,Un),a(9,-.22,.2,.02,.2,.26,.2),o(.13,.08,.41,.075),o(-.13,.08,.41,.075),o(0,.3,-.05,.16)});for(let c=0;c<4;c++)s(1+c,()=>{a(11+c,0,-.14,0,.13,.2,.14,Un),a(21+c,0,-.32,.03,.12,.1,.16)})}else if(r==="kazakiri"){s(0,()=>{a(4,0,0,0,.3,.42,.3),o(0,.02,.2,.2),a(14,0,.42,-.04,.16,.3,.16,Un),a(15,0,-.44,0,.13,.3,.13,Un)});for(let c=0;c<3;c++)s(1+c,()=>{e.box(0,0,.72,.09,.52,.62,0,{col:14209732,solid:!1,rx:.5,wear:.06}),e.box(0,.05,1.08,.05,.3,.3,0,{col:Un,solid:!1,rx:.8,wear:.05}),o(0,0,.66,.07)})}else{const c=r==="king";s(0,()=>{a(2,0,0,0,.36,.3,.3,Un)}),s(1,()=>{a(1,0,.12,0,.62,.52,.44),a(7,0,-.2,.02,.4,.3,.32,Un),o(0,.1,.36,c?.2:.17),a(12,.44,.44,-.06,.3,.24,.3),a(13,-.44,.44,-.06,.32,.26,.3)}),s(2,()=>{if(e.box(0,.1,.02,.36,.36,.36,0,{col:Sa,solid:!1,wear:.12}),e.box(0,.27,.05,.42,.1,.44,0,{col:Un,solid:!1,wear:.06}),o(.085,.1,.19,.045),o(-.085,.1,.19,.045),c)for(let h=0;h<7;h++){const f=h/7*6.283;e.cyl(Math.sin(f)*.2,.46+h%2*.05,Math.cos(f)*.2,.05,0,.34+h%2*.12,{col:tc,layer:8,emit:1,sides:5,solid:!1,rx:.32*Math.cos(f),rz:-.32*Math.sin(f)})}});for(const[h,f]of[[3,1],[5,-1]])s(h,()=>{a(16+h,0,-.24,0,.2,.34,.2,Un),c&&e.cyl(.04*f,.24,0,.26,.24,.42,{col:14209732,flute:.07,sides:20,solid:!1,rz:-.35*f})}),s(h+1,()=>{a(26+h,0,-.26,.02,.27,.4,.27),a(36+h,0,-.62,.06,.3,.26,.32,Sa),c&&o(0,-.3,.2,.1)});for(const[h,f]of[[7,1],[8,-1]])s(h,()=>{a(41+h,0,-.26,0,.21,.34,.22,Un),a(51+h,.02*f,-.72,.04,.24,.3,.3)})}const l=new he;return l.setAttribute("position",new Dt(e.p,3)),l.setAttribute("normal",new Dt(e.n,3)),l.setAttribute("aC",new Dt(e.c,4)),l.setAttribute("aP",new Dt(n,1)),l.setIndex(e.ix),l.computeBoundingSphere(),ec.set(r,l),l}const km={kure:[[-1,0,.52,0],[0,.3,-.12,.28],[0,-.3,-.12,.28],[0,.3,-.12,-.28],[0,-.3,-.12,-.28]],kazakiri:[[-1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],man:[[-1,0,.98,0],[0,0,.5,0],[1,0,.62,.06],[1,.62,.3,0],[3,0,-.5,0],[1,-.62,.3,0],[5,0,-.5,0],[0,.24,-.02,0],[0,-.24,-.02,0]]},_r={leap:[.62,.36,.95],slam:[.95,.22,1.15],sweep:[.75,.3,1],shot:[.9,.1,1.5],stomp:[1.15,.2,1.25],throw:[1,.2,1.1],call:[1.3,.3,1]};class Ea{constructor(t,e,n,i,s){this.kind=t,this.w=i,this.lv=s,this.s=Wo[t],this.hp=this.maxHp=Math.round(this.s.hp*(t==="king"?1:1+.26*(s-1))),this.home=new R(e,i.d.height(e,n),n),this.pos.copy(this.home),t==="king"&&(this.state="sleep");const a={value:this.mats};this.mesh=new ae(Fm(t),Nm(this.fx,a)),this.mesh.frustumCulled=!1,this.mesh.userData.depth=zm(a);const o=km[t==="kure"?"kure":t==="kazakiri"?"kazakiri":"man"],l=new We;this.nodes.push(l),o.forEach(([c,h,f,u])=>{const d=new We;d.position.set(h,f,u),(c<0?l:this.nodes[c+1]).add(d),this.nodes.push(d)}),this.pose(.016)}kind;w;lv;s;pos=new R;vel=new R;yaw=Math.random()*6;hp;maxHp;state="idle";t=0;move="slam";done=!1;cool=.6+Math.random();poise=0;flash=0;glow=0;phase=1;calls=0;firm=0;speedK=1;engaged=!1;home;gone=!1;combo=0;mark={wind:0,fire:0,ice:0,bolt:0};burn=0;burnT=0;chill=0;frozen=0;shock=0;mesh;nodes=[];fx={value:new Qt};mats=Array.from({length:Vc},()=>new Yt);walk=Math.random()*9;wander=0;side=Math.random()<.5?1:-1;scat=[];spin=0;T=0;r=new Array(20).fill(0);n=[0,1,0];get dmg(){return this.s.dmg*(this.kind==="king"?1:1+.16*(this.lv-1))}get pace(){return this.alive?this.frozen>0?0:this.chill>0?.5:1:1}get alive(){return this.state!=="dead"}center(t){return t.set(this.pos.x,this.pos.y+(this.kind==="kazakiri"?1.7:this.kind==="kure"?.5:this.s.h*.55),this.pos.z)}set(t){this.state=t,this.t=0,this.done=!1}begin(t){this.move=t,this.set("wind")}go(t,e,n){const i=this.pos.x+t*n,s=this.pos.z+e*n,a=this.w.d;if(a.water(i,s)>a.height(i,s)+.3||a.normal(i,s,this.n)[1]<.72&&this.kind!=="kazakiri")return;const o=this.kind==="king"?1.2:.7;if(this.kind!=="king"&&this.w.solid(i,this.pos.y+o,s)<this.s.r*.6){const l=this.w.grad(i,this.pos.y+o,s,nc);this.pos.x+=(t*.3-l.x*Math.min(0,t*l.x+e*l.z))*n,this.pos.z+=(e*.3-l.z*Math.min(0,t*l.x+e*l.z))*n;return}this.pos.x=i,this.pos.z=s,this.walk+=Math.hypot(t,e)*n}face(t,e,n){this.yaw=Ce(this.yaw+Ce(t-this.yaw)*(1-Math.exp(-e*n)))}roam(t,e,n){const i=this.s,s=e.x-this.pos.x,a=e.z-this.pos.z,o=Math.hypot(s,a)||1,l=Math.atan2(s,a);if(this.state==="idle"){if((this.wander-=t)<-3&&(this.wander=2+Math.random()*3),this.wander>0){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z;Math.hypot(c,h)>6?this.face(Math.atan2(c,h),3,t):this.yaw+=Math.sin(this.T*.7+this.walk)*t*.8,this.go(Math.sin(this.yaw)*i.speed*.25,Math.cos(this.yaw)*i.speed*.25,t)}}else if(this.state==="back"){const c=this.home.x-this.pos.x,h=this.home.z-this.pos.z,f=Math.hypot(c,h);this.face(Math.atan2(c,h),5,t),this.go(c/(f||1)*i.speed,h/(f||1)*i.speed,t),this.hp=Math.min(this.maxHp,this.hp+this.maxHp*.25*t),(f<2||this.t>12)&&(this.t>12&&this.pos.copy(this.home),this.set(this.kind==="king"?"sleep":"idle"))}else if(this.state==="chase"&&n){this.face(l,7,t);const c=i.speed*this.speedK,h=this.kind==="kazakiri"?10:this.kind==="kure"?2.7:this.kind==="king"?3.4:1.9;let f=o>h+.5?1:o<h-1?-.6:0;const u=this.kind==="king"?.25:.5;this.cool>0&&o<h+4&&(f*=.4,this.go(a/o*this.side*c*u,-s/o*this.side*c*u,t),Math.random()<t*.3&&(this.side*=-1)),this.go(s/o*c*f,a/o*c*f,t)}}ground(t){const e=this.pos,n=this.w.down(e.x,e.y+1.4,e.z,4)??this.w.d.height(e.x,e.z);e.y=qt(e.y,n,16,t)}pose(t){this.T+=t,this.firm-=t;const e=this.nodes,n=e[0],i=this.kind,s=this.state,a=this.s.scale,o=this.r,l=_r[this.move],c=s==="wind"?bt(this.t/(l[0]/this.speedK)):s==="hit"?1:0,h=s==="hit"?se(0,.8,this.t/l[1]):s==="rest"?1-se(.25,.8,this.t/l[2]):0,f=c*(1-h);this.flash=Math.max(0,this.flash-t*6),this.glow=qt(this.glow,s==="wind"?.25+c*.75:s==="hit"?1:0,12,t),this.fx.value.set(this.flash,this.glow,qt(this.fx.value.z,s==="stun"||s==="sleep"?1:0,8,t),this.alive?this.frozen>0?3:this.chill>0?2:this.burn>0?1:this.shock>0?4:0:0),n.position.copy(this.pos),n.rotation.set(0,this.yaw,0),n.scale.setScalar(a);const u=Math.sin(this.walk*(i==="kure"?3.4:i==="king"?1:2.1)),d=Math.cos(this.walk*(i==="kure"?3.4:i==="king"?1:2.1)),m=Math.sin(this.T*1.8),v=s==="stun"?1:0,g=s==="flinch"?1-bt(this.t/.35):0,p=new Array(20).fill(0);if(i==="kure"){const y=s==="hit"?Math.sin(bt(this.t/l[1])*Math.PI)*.75:0;p[0]=-f*.16+m*.012+Math.abs(u)*.04-v*.25+y,p[1]=-f*.4+(s==="hit"?.5:0)-g*.6,p[2]=v*.5+u*.05;for(let _=0;_<4;_++)p[3+_]=(_%3?u:-u)*.55-(s==="hit"?.9*(_<2?1:-1):0);this.mix(p,22,t),e[1].position.y=.52+o[0],e[1].rotation.set(o[1],0,o[2]);for(let _=0;_<4;_++)e[2+_].rotation.set(o[3+_],0,(_%2?-1:1)*.16)}else if(i==="kazakiri"){this.spin+=t*(1.6+this.glow*13)*(1-v*.9),p[0]=1.75+m*.16-v*1.15+g*.2,p[1]=f*-.3+g*-.5+v*.6,p[2]=1-f*.35+h*.5,this.mix(p,9,t),e[1].position.y=o[0],e[1].rotation.set(o[1],0,0);for(let y=0;y<3;y++)e[2+y].rotation.set(0,this.spin+y*Math.PI*2/3,0),e[2+y].scale.setScalar(bt(o[2],.4,1.6))}else{const y=this.move,_=y==="slam"||y==="call"?1:0,T=y==="sweep"||y==="throw"?1:0,w=y==="stomp"?1:0,S=s==="sleep"?1:0;p[0]=Math.abs(d)*.05-.05-v*.38-S*.5-h*_*.22+f*w*.04,p[1]=.06+m*.02-f*_*.35+h*_*.95+v*.6+S*.75-g*.35-f*w*.15+h*w*.3,p[2]=u*.1-f*T*.95+h*T*1.1,p[3]=v*.5+S*.5-h*.2,p[4]=u*.45-f*_*2.7-h*_*1.15+f*T*.2-h*T*.6+f*w*-.5,p[5]=-u*.45-f*_*2.7-h*_*1.15-f*T*.9-h*T*1.45+f*w*-.5,p[6]=.14+f*_*.15+f*w*.9,p[7]=.14+f*_*.15+f*T*1.25+h*T*.1+f*w*.9,p[8]=-.35-f*.5+h*.3,p[9]=-.35-f*.4+h*.3,p[10]=-u*.5-v*.5-S*1.1-f*w*1.15,p[11]=u*.5+v*.3+S*.3+h*_*.3,this.mix(p,s==="hit"?26:11,t),e[1].position.y=.98+o[0],e[1].rotation.set(o[1]*.35,o[2]*.4,0,"YXZ"),e[2].rotation.set(o[1]*.65,o[2]*.6,0,"YXZ"),e[3].rotation.set(-o[1]*.6+o[3],-o[2]*.6,0,"YXZ"),e[4].rotation.set(o[4],0,o[6]),e[6].rotation.set(o[5],0,-o[7]),e[5].rotation.set(o[8],0,0),e[7].rotation.set(o[9],0,0),e[8].rotation.set(o[10]-o[1]*.35,0,.04),e[9].rotation.set(o[11]-o[1]*.35,0,-.04)}n.updateMatrixWorld(!0);const x=s==="dead"?this.t:0;for(let y=1;y<e.length;y++){const _=this.mats[y-1].copy(e[y].matrixWorld);if(s==="dead"){const T=this.scat[y]??=new R((Math.random()-.5)*5,1.5+Math.random()*3.4,(Math.random()-.5)*5).multiplyScalar(Math.sqrt(a)),w=bt(1.5-x*1.15);_.scale(nc.set(w,w,w));const S=_.elements;S[12]+=T.x*x,S[13]=Math.max(S[13]+T.y*x-6.5*x*x,this.pos.y+.1),S[14]+=T.z*x}}x>1.3&&(this.gone=!0)}mix(t,e,n){const i=1-Math.exp(-e*n);for(let s=0;s<t.length;s++)this.r[s]=Bt(this.r[s],t[s],i)}dispose(){this.mesh.material.dispose(),this.mesh.userData.depth.dispose()}}const nc=new R,ze=(r,t,e,n,i,s)=>({id:r,x:t,z:e,lv:n,kinds:i,lamp:s,cleared:!1,t:0,foes:null}),Bm=()=>[ze("camp",-60,212,1,["kure","kure"]),ze("meadow_w",-330,420,1,["kure","kure","kure"]),ze("meadow_sw",-300,620,1,["kure","kazakiri"]),ze("meadow_e",300,560,2,["kure","kure","kazakiri"]),ze("road_e1",170,296,1,["kure","kure"]),ze("road_e2",340,322,2,["kure","kazakiri"]),ze("bridge",700,66,2,["bannin"]),ze("g_ruins",922,58,2,["bannin","kure","kure","kazakiri"],"ruins"),ze("road_w1",-460,178,2,["kure","kure","kure"]),ze("road_w2",-680,132,3,["kazakiri","kazakiri"]),ze("g_shrine",-862,50,3,["bannin","kazakiri","kure","kure"],"shrine"),ze("road_s1",-110,806,2,["kure","kure"]),ze("road_s2",20,1096,3,["bannin","kure"]),ze("g_stones",68,1184,3,["bannin","bannin","kure","kure"],"stones"),ze("north_w",-300,-190,3,["kure","kure","kazakiri"]),ze("north_gate",-190,-340,3,["bannin"]),ze("far_nw",-478,-770,4,["bannin","kazakiri"]),ze("far_e",1200,1040,3,["kure","kure","kure","kazakiri"]),ze("far_w",-1122,428,4,["bannin","bannin"]),ze("far_s",512,896,3,["bannin","kazakiri"])],kn={x:-60,z:-447},Nt=new R,Yn=new R;class Om{constructor(t,e,n,i,s,a,o){this.w=t,this.p=e,this.rig=n,this.fx=i,this.au=s,this.ui=a,this.casters=o,this.el=new Pm(t,e,i,s),this.group.add(this.el.group),this.el.onHeat=d=>{for(const v of this.foes)v.alive&&Math.hypot(v.pos.x-d.x,v.pos.z-d.z)<d.r+v.s.r*.5&&Math.abs(v.pos.y-d.y)<3&&(this.afflict(v,"fire",26),this.hurtFoe(v,this.atk*.22,"fire"));const m=e.pos;!this.peace&&e.state!=="roll"&&e.state!=="glide"&&e.state!=="air"&&Math.hypot(m.x-d.x,m.z-d.z)<d.r*.7&&d.t>1.2&&d.t<9&&Math.abs(m.y-d.y)<1.3&&e.hurt(3)};const l=(d,m,v,g)=>{const p=new ae(d,new ee({uniforms:Te(g),transparent:!0,depthWrite:!1,side:ge,blending:Bn,vertexShader:In+m,fragmentShader:be+v}));return p.frustumCulled=!1,p.visible=!1,p.renderOrder=17,this.group.add(p),p};for(let d=0;d<12;d++){const m=l(new Lr(.24,2),"out vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}","uniform vec3 uC;in vec3 vN,vW;void main(){float f=pow(sat(dot(normalize(vN),normalize(uCam-vW))),1.5);gl_FragColor=vec4(uC*(.35+2.6*f),1.);}",{uC:{value:new Ft(2,.5,.2)}});this.shots.push({m,v:new R,dmg:0,life:0,own:!1,from:null})}const c=new Fo(0,1,72,8),h="uniform vec4 uC;out vec2 vP;void main(){vP=position.xy;vec2 q=uC.xz+position.xy*uC.w;gl_Position=projectionMatrix*viewMatrix*vec4(q.x,max(H(q),uC.y-1.5)+.1,q.y,1.);}";for(let d=0;d<6;d++){const m=l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float w=uK.w;float a=smoothstep(1.-w,1.-w*.35,r)*smoothstep(1.,1.-w*.25,r);gl_FragColor=vec4(uK.rgb*a*(.7+.5*vn(vP*22.+uTime*3.)),1.);}",{uC:{value:new Qt},uK:{value:new Qt(1,1,1,.2)}});this.waves.push({m,r:0,v:0,max:0,dmg:0,hit:!1,from:null})}for(let d=0;d<4;d++)this.marks.push(l(c,h,"uniform vec4 uK;in vec2 vP;void main(){float r=length(vP);float e=smoothstep(.9,.97,r)*smoothstep(1.,.98,r);float f=smoothstep(uK.a,uK.a-.04,r)*.34;gl_FragColor=vec4(uK.rgb*(e+f)*step(r,1.),1.);}",{uC:{value:new Qt},uK:{value:new Qt(1.6,.22,.05,0)}}));const f=new he,u=[];for(let d=0;d<47;d++)u.push(d*2,d*2+1,d*2+2,d*2+2,d*2+1,d*2+3);f.setAttribute("position",new ie(this.tp,3).setUsage(Ye)),f.setAttribute("aA",new ie(this.ta,1).setUsage(Ye)),f.setIndex(u),this.trail=l(f,"in float aA;out float vA;out float vE;void main(){vA=aA;vE=float(gl_VertexID%2);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","in float vA,vE;uniform float uG;uniform vec4 uE;void main(){float a=vA*vA*smoothstep(0.,.9,vE);vec3 c=mix(mix(vec3(.75,.95,1.),vec3(.2,1.5,1.1),uG),uE.rgb*(.55+.8*vE),uE.w);gl_FragColor=vec4(c*a*1.5,1.);}",{uG:{value:0},uE:{value:new Qt}})}w;p;rig;fx;au;ui;casters;group=new Oe;groups=Bm();foes=[];peace=!1;king=null;kingDown=!1;kingOpen=!1;lv=1;xp=0;shards=0;sword=0;bonus=0;gauge=0;kills=0;lock=null;inv=0;slow=0;stop=0;crit=0;evadeId=-1;calm=0;fighting=0;beat=0;skillT=0;shots=[];waves=[];marks=[];trail;tp=new Float32Array(288);ta=new Float32Array(96);tn=0;last=[new R,new R];on=!1;onClear=()=>{};onKing=()=>{};onKill=()=>{};onDrop=()=>{};el;seen=new Set;get need(){return Math.round(34*Math.pow(this.lv,1.35))}get atk(){return 12*(1+.08*(this.lv-1))*(1+.22*this.sword)}get forgeCost(){return[8,18,34,56,85][this.sword]??0}refit(){this.p.maxHp=100+8*(this.lv-1)+this.bonus,this.p.hp=Math.min(this.p.hp,this.p.maxHp),this.p.hero.temper(this.sword),this.trail.material.uniforms.uG.value=this.sword/5}gainXp(t){this.xp+=t;let e=!1;for(;this.xp>=this.need;)this.xp-=this.need,this.lv++,e=!0;e&&(this.refit(),this.p.hp=this.p.maxHp,this.p.st=this.p.maxSt,this.p.tired=!1,this.au.sfx("levelup"),this.ui.toast(`レベル ${this.lv} に上がった。体力と攻撃力が増えた`),this.fx.emit(this.p.pos.x,this.p.pos.y+.6,this.p.pos.z,26,{v:2.2,up:3,size:.1,a:1,life:1.2,col:[2.2,1.7,.6],kind:2}))}forge(){const t=this.forgeCost;return this.sword>=5?(this.ui.toast("剣はこれ以上鍛えられない"),!1):this.shards<t?(this.ui.toast(`風の欠片が足りない（${this.shards} / ${t}）`),!1):(this.shards-=t,this.sword++,this.refit(),this.au.sfx("forge"),this.ui.toast(`剣を鍛えた。強化 +${this.sword}`),!0)}warp(t){return this.stop>0?(this.stop-=t,t*.06):this.slow>0?(this.slow-=t,t*.32):t}update(t,e,n,i){const s=this.p,a=s.pos;this.inv=Math.max(0,this.inv-t),this.crit=Math.max(0,this.crit-t),this.skillT=Math.max(0,this.skillT-t),s.state!=="roll"&&(this.evadeId=-1),this.spawn(t);let o=0;this.el.update(t,at.uWet.value>.45?1:0);for(const c of this.foes){this.ail(c,t);const h=c.pace;h>0&&this.think(c,t*h),c.pose(t*h||1e-4),c.engaged&&c.alive&&(o=Math.max(o,c.kind==="king"?2:1))}for(const c of this.foes)c.gone&&this.remove(c);if(this.foes=this.foes.filter(c=>!c.gone),this.push(t),o?(!this.fighting&&s.state==="ground"&&s.safe.copy(a),this.fighting=o,this.calm=0):(this.calm+=t)>2&&(this.fighting=0),s.safeHold=this.fighting>0,this.music(t),s.state==="down"){if(this.fighting)for(const c of this.foes)c.alive&&c.engaged&&(c.engaged=!1,c.set("back"));this.lock=null}this.lock&&(!this.lock.alive||this.lock.gone||this.lock.pos.distanceTo(a)>32)&&(this.lock=this.pick(16,e,this.lock)??null),i&&(this.lock=this.lock?null:this.pick(24,null)??null);const l=this.lock??this.pick(4.6,e);if(l){const c=l.pos.x-a.x,h=l.pos.z-a.z,f=Math.hypot(c,h);s.aim=f-l.s.r<6?{x:c,z:h,d:f-l.s.r+.35}:null}else s.aim=null;this.rig.lock=this.lock?this.lock.center(this.rig.lock??new R):null,n&&this.gale(),this.moveShots(t),this.moveWaves(t),this.marking(),this.ribbon(t),this.hudFoes()}pick(t,e,n){const i=this.p.pos,s=e??this.p.yaw;let a,o=1e9;for(const l of this.foes){if(!l.alive||l===n||l.state==="sleep")continue;const c=l.pos.x-i.x,h=l.pos.z-i.z,f=Math.hypot(c,h)-l.s.r,u=Math.abs(Ce(Math.atan2(c,h)-s));if(f>t||Math.abs(l.pos.y-i.y)>6)continue;const d=f+u*(t>10?3:1.4);d<o&&(o=d,a=l)}return a}add(t){return this.foes.push(t),this.group.add(t.mesh),this.casters.push(t.mesh),t}remove(t){this.group.remove(t.mesh);const e=this.casters.indexOf(t.mesh);e>=0&&this.casters.splice(e,1),t.dispose(),t.gone=!0}spawn(t){const e=this.p.pos;for(const i of this.groups){const s=Math.hypot(i.x-e.x,i.z-e.z);if(i.cleared){!i.lamp&&(i.t+=t)>420&&s>90&&(i.cleared=!1,i.t=0);continue}!i.foes&&s<125?i.foes=i.kinds.map((a,o)=>{const l=o*2.4+.6,c=i.kinds.length>1?2.6+o*.7:0;return this.add(new Ea(a,i.x+Math.cos(l)*c,i.z+Math.sin(l)*c,this.w,i.lv))}):i.foes&&(s>165&&!i.foes.some(a=>a.engaged)?(i.foes.forEach(a=>this.remove(a)),i.foes=null):i.foes.every(a=>!a.alive)&&(i.cleared=!0,i.t=0,i.foes=null,this.onClear(i)))}const n=Math.hypot(kn.x-e.x,kn.z-e.z);this.kingOpen&&!this.kingDown&&!this.king&&n<170&&(this.king=this.add(new Ea("king",kn.x,kn.z,this.w,1)),this.king.yaw=0),this.king&&n>220&&(this.remove(this.king),this.king=null)}clear(){this.el.reset(),this.foes.forEach(t=>this.remove(t)),this.foes=[],this.king=null,this.lock=null;for(const t of this.groups)t.foes=null}think(t,e){const n=this.p,i=n.pos,s=i.x-t.pos.x,a=i.z-t.pos.z,o=i.y-t.pos.y,l=Math.hypot(s,a),c=Math.atan2(s,a),h=t.kind,f=h==="king";t.t+=e,t.cool-=e,t.state!=="dead"&&t.ground(e);const u=!this.peace&&n.state!=="down"&&Math.abs(o)<14,d=t.state;if((d==="idle"||d==="sleep")&&u&&l<t.s.sight*(n.guarding?.8:1)){this.alert(t);return}if(t.engaged&&t.alive&&d!=="back"&&(!u||Math.hypot(t.pos.x-t.home.x,t.pos.z-t.home.z)>(f?62:42)||l>(f?60:44))){t.engaged=!1,t.set("back"),t.phase=1,t.speedK=1;return}const m=_r[t.move],v=t.speedK;if(d==="idle"||d==="back"||d==="chase")t.roam(e,i,!0),d==="chase"&&t.cool<=0&&u&&this.choose(t,l,o);else if(d==="wind"){const g=t.t*v/m[0];g<.78&&t.face(c,8,e),g>=1&&(t.set("hit"),(t.move==="slam"||t.move==="sweep")&&this.au.sfx("dodge"))}else d==="hit"?(this.act(t,e,l,s,a,o),t.t>=m[1]&&t.set("rest")):d==="rest"?t.t>=m[2]/v&&(t.combo++,t.cool=(f?.35:.7+Math.random()*1.1)/v,t.set("chase")):d==="stun"?t.t>(f?4.2:2.4)&&(t.poise=0,t.set("chase"),t.cool=.5):d==="flinch"&&(t.go(t.vel.x,t.vel.z,e),t.vel.multiplyScalar(Math.exp(-7*e)),t.t>.42&&(t.set("chase"),t.cool=Math.max(t.cool,.35)))}alert(t){const e=this.groups.find(n=>n.foes?.includes(t));for(const n of e?.foes??[t])n.alive&&!n.engaged&&(n.engaged=!0,n.set("chase"),n.cool=.8+Math.random()*1.2);this.au.sfx("alert"),t.kind==="king"&&(t.engaged=!0,t.set("chase"),t.cool=1.6,this.rig.shake=1.2,this.au.sfx("roar"),this.onKing("wake"))}choose(t,e,n){const i=a=>{t.begin(a),this.au.sfx("charge")},s=this.foes.filter(a=>a!==t&&(a.state==="wind"||a.state==="hit")).length;if(t.kind!=="king"&&s>=2){t.cool=.3;return}if(t.kind==="kure")e<4.2&&Math.abs(n)<1.8&&i("leap");else if(t.kind==="kazakiri")e<17&&i("shot");else if(t.kind==="bannin")e<3&&Math.abs(n)<2.5&&i(t.combo%2?"sweep":"slam");else{const a=t.phase;a>=3&&t.calls<2&&this.foes.filter(o=>o.alive&&o.kind==="kure").length<2&&t.combo%4===3?(t.calls++,i("call")):a>=2&&(e>9||t.combo%5===4)?i("throw"):a>=2&&t.combo%3===2?i("stomp"):e<7?i(t.combo%2?"sweep":"slam"):e>13&&i("throw")}}act(t,e,n,i,s,a){const o=t.kind==="king",l=_r[t.move],c=Math.sin(t.yaw),h=Math.cos(t.yaw),f=this.p.pos,u=t.t>=l[1]*.55;switch(t.move){case"leap":t.go(c*9.5,h*9.5,e),!t.done&&n<t.s.r+.62&&a<1.1&&a>-1.4&&(t.done=!0,this.strike(t,t.dmg,t.pos));break;case"slam":if(u&&!t.done){t.done=!0;const d=o?4.3:1.7,m=o?3.5:1.75,v=t.pos.x+c*d,g=t.pos.z+h*d;this.dust(v,t.pos.y,g,o?26:12,o?5:2.4),this.wave(v,t.pos.y,g,m*.4,o?16:9,m*1.5,0,t,[1.2,.7,.35]),this.rig.shake=Math.max(this.rig.shake,o?1.3:bt(1.1-n/12)),this.au.sfx("boom",o?1.4:.8),Math.hypot(f.x-v,f.z-g)<m+.2&&a<1.7&&this.strike(t,t.dmg*1.15,t.pos,!0)}break;case"sweep":u&&!t.done&&(t.done=!0,n<(o?6.6:2.9)+.2&&Math.abs(Ce(Math.atan2(i,s)-t.yaw))<1.4&&a<t.s.h*.55&&this.strike(t,t.dmg,t.pos,!0),o&&(this.dust(t.pos.x+c*4,t.pos.y,t.pos.z+h*4,16,5),this.rig.shake=Math.max(this.rig.shake,.7)));break;case"stomp":t.done||(t.done=!0,this.wave(t.pos.x,t.pos.y,t.pos.z,1.5,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),t.phase>=3&&this.wave(t.pos.x,t.pos.y,t.pos.z,-6,11.5,26,t.dmg*.9,t,[2.2,.75,.2]),this.dust(t.pos.x,t.pos.y,t.pos.z,26,6),this.rig.shake=1.4,this.au.sfx("boom",1.5));break;case"shot":t.done||(t.done=!0,t.center(Nt).add(Yn.set(c*.6,0,h*.6)),this.shoot(Nt,13,t.dmg,t,0),this.au.sfx("shot"));break;case"throw":if(!t.done){t.done=!0,t.center(Nt).add(Yn.set(c*2,1.2,h*2));for(const d of t.phase>=3?[-.32,-.16,0,.16,.32]:[-.2,0,.2])this.shoot(Nt,16,t.dmg*.7,t,d,2.1);this.au.sfx("shot"),this.au.sfx("boom",.6)}break;case"call":if(!t.done){t.done=!0,this.au.sfx("roar"),this.rig.shake=1;for(const d of[-1,1]){const m=t.pos.x+h*d*6,v=t.pos.z-c*d*6,g=this.add(new Ea("kure",m,v,this.w,2));g.engaged=!0,g.set("chase"),this.dust(m,g.pos.y,v,12,2.5)}}break}}strike(t,e,n,i=!1){const s=this.p,a=s.pos;if(this.inv>0||s.state==="down"||this.peace)return"none";const o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l)||1;if(s.state==="roll"&&s.sT<.46)return this.evadeId<0&&(this.evadeId=1,s.sT<.34&&(this.slow=1,this.crit=2.6,this.charge(22),this.ui.float("見切り",Nt.copy(a).setY(a.y+2),"good"),this.au.sfx("evade"))),"evade";if(s.guarding&&Math.abs(Ce(Math.atan2(o,l)-s.yaw))<1.75){const h=Nt.set(a.x+o/c*.6,a.y+1.25,a.z+l/c*.6);return s.guardT<.26?(this.charge(20),this.stop=.1,this.rig.shake=.7,this.au.sfx("parry"),this.fx.emit(h.x,h.y,h.z,22,{v:4.5,up:2.2,size:.05,a:1,life:.5,col:[5,3.6,1.6],kind:2}),this.ui.float("弾き",Nt.copy(a).setY(a.y+2),"good"),t&&c<t.s.r+6&&(t.kind==="king"?(t.poise+=70,this.poised(t)):this.stun(t)),s.use(-6),s.st=Math.min(s.maxSt,s.st),this.inv=.25,"parry"):(s.use(e*.9),s.hurt(e*.18),s.vel.x-=o/c*5,s.vel.z-=l/c*5,this.inv=.3,this.au.sfx("block"),this.fx.emit(h.x,h.y,h.z,8,{v:3,up:1.5,size:.04,a:1,life:.4,col:[3,2,1],kind:2}),this.rig.shake=.5,s.tired&&s.knock(-o/c,-l/c,6),"block")}return this.inv=.85,s.hurt(e),this.stop=.05,this.ui.float(String(Math.round(e)),Nt.copy(a).setY(a.y+1.9),"bad"),s.knock(-o/c,-l/c,i?8:4.5),"hit"}charge(t){const e=this.gauge>=100;this.gauge=Math.min(100,this.gauge+t),!e&&this.gauge>=100&&this.au.sfx("ready")}stun(t){t.set("stun"),t.poise=0,this.au.sfx("stun")}poised(t){t.poise>=t.s.poise&&t.state!=="stun"&&t.alive&&(this.stun(t),this.ui.float("体勢を崩した",t.center(Nt).setY(t.pos.y+t.s.h+.3),"good"))}swing(t){const e=this.p,n=e.pos,i=t===3,s=i?3.6:t===2?2.75:2.4,a=i?2.3:[1,1.1,1.9][t];let o=0;for(const l of this.foes){if(!l.alive)continue;const c=l.pos.x-n.x,h=l.pos.z-n.z,f=Math.hypot(c,h)-l.s.r,u=n.y-l.pos.y;f>s||u>l.s.h+.7||u<-2.2||!i&&f>.5&&Math.abs(Ce(Math.atan2(c,h)-e.yaw))>1.25||(this.damage(l,this.atk*a,t>=2,c,h),o++)}i&&(this.dust(n.x,n.y,n.z,18,4),this.wave(n.x,n.y,n.z,.4,11,4.2,0,null,[.5,1.6,1.3]),this.rig.shake=.9,this.au.sfx("boom",.8)),o&&(this.stop=t>=2?.09:.05,this.rig.shake=Math.max(this.rig.shake,t>=2?.6:.28),this.charge(4+t*2+o)),this.el.swing(t);for(const l of this.shots)l.life>0&&!l.own&&l.m.position.distanceTo(Nt.copy(n).setY(n.y+1.1))<2.4&&this.reflect(l)}afflict(t,e,n){if(!t.alive)return;const i=at.uWet.value,s=Rs(t.kind,t.phase);let a=s[0]===e?1.6:s[1]===e?.5:1;if(e==="fire"&&(a*=1-i*.5),e==="bolt"&&(a*=1+i*.5),e==="ice"&&(a*=1+i*.25),t.kind==="king"&&(a*=.35),!(e==="ice"&&t.frozen>0||e==="fire"&&t.burn>1)&&!((t.mark[e]+=n*a)<100))if(t.mark[e]=0,t.center(Nt),this.ui.float(Ve[e].done,Nt.setY(t.pos.y+t.s.h+.5),"el-"+e),t.center(Nt),this.fx.emit(Nt.x,Nt.y,Nt.z,16,{v:3,up:2.4,size:.1,a:1,life:.8,col:Ve[e].col,kind:2}),e==="fire")t.burn=5*(1-i*.5),t.burnT=.5,t.chill=t.frozen=0,this.el.ignite(t.pos.x,t.pos.z),this.au.sfx("ignite");else if(e==="ice")t.burn=0,t.kind==="king"?t.chill=6:(t.frozen=t.kind==="bannin"?2:2.7,t.chill=t.frozen+3),this.au.sfx("freeze");else if(e==="bolt")this.chain(t),t.poise+=35,this.poised(t);else{if(t.poise+=50,t.s.poise<=1){const o=this.p.pos,l=t.pos.x-o.x,c=t.pos.z-o.z,h=Math.hypot(l,c)||1;t.state!=="stun"&&t.set("flinch"),t.firm=1.6,t.vel.set(l/h*15,0,c/h*15)}else this.poised(t);this.au.sfx("gale")}}chain(t){const e=at.uWet.value,n=7+4*e,i=t.center(new R),s=e>.4?3:2;t.shock=.7,this.au.sfx("zap"),this.foes.filter(a=>a!==t&&a.alive&&a.pos.distanceTo(t.pos)<n+a.s.r).sort((a,o)=>a.pos.distanceTo(t.pos)-o.pos.distanceTo(t.pos)).slice(0,s).forEach(a=>{const o=a.center(new R);this.el.arc(i,o,.08,.3),a.shock=.7,this.hurtFoe(a,this.atk*.7,"bolt")})}ail(t,e){for(const n of["wind","fire","ice","bolt"])t.mark[n]=Math.max(0,t.mark[n]-6*e);t.frozen=Math.max(0,t.frozen-e),t.chill=Math.max(0,t.chill-e),t.shock=Math.max(0,t.shock-e),t.burn>0&&t.alive&&(t.burn-=e,Math.random()<e*22&&(t.center(Nt),this.fx.emit(Nt.x+(Math.random()-.5)*t.s.r,Nt.y+(Math.random()-.3)*t.s.h*.5,Nt.z+(Math.random()-.5)*t.s.r,1,{v:.4,up:2.2,size:.16*t.s.scale,a:.9,life:.6,col:[3,.9,.15],kind:2})),(t.burnT-=e)<0&&(t.burnT=.5,this.hurtFoe(t,this.atk*.24,"fire")))}hurtFoe(t,e,n){if(!t.alive)return;const i=Rs(t.kind,t.phase);e=Math.max(1,Math.round(e*(i[0]===n?1.5:i[1]===n?.6:1))),!t.engaged&&t.state!=="back"&&this.alert(t),t.hp-=e,t.flash=Math.max(t.flash,.4),t.center(Nt),this.ui.float(String(e),Nt.setY(Nt.y+.5),"el-"+n),t.hp<=0?this.kill(t):this.phases(t)}damage(t,e,n,i,s,a=this.el.cur){if(!t.alive)return;{const c=Rs(t.kind,t.phase);if(c[0]===a){e*=1.5,this.ui.float("弱点",t.center(Nt).setY(t.pos.y+t.s.h+.2),"el-"+a);const h=t.kind+(t.kind==="king"?t.phase:"")+":"+a;this.seen.has(h)||(this.seen.add(h),this.ui.toast(`${Wo[t.kind].name}は${Ve[a].n}に弱い`))}else c[1]===a&&(e*=.7);a==="bolt"&&(e*=1+.25*at.uWet.value),t.frozen>0&&(e*=1.3,n&&(t.frozen=0,t.center(Nt),this.fx.emit(Nt.x,Nt.y,Nt.z,20,{v:4.5,up:3,size:.09,a:1,life:.7,col:[1,2,2.8],kind:2}),this.au.sfx("shatter")))}!t.engaged&&this.foes.includes(t)&&((t.state==="sleep"||!t.engaged)&&this.alert(t),e*=1.5);const o=t.state==="stun"||this.crit>0;e=Math.max(1,Math.round(e*(o?1.6:1)*(.92+Math.random()*.16))),t.hp-=e,t.flash=1;const l=Math.hypot(i,s)||1;if(t.center(Nt),this.fx.emit(Nt.x-i/l*t.s.r*.7,Nt.y,Nt.z-s/l*t.s.r*.7,o?14:8,{v:3.6,up:2.4,size:.05,a:1,life:.45,col:o?[5,3.2,.9]:[2.4,3,2.8],kind:2}),this.fx.emit(Nt.x,Nt.y,Nt.z,5,{v:2,up:2,size:.12,a:.7,life:.6,col:[.5,.47,.4],kind:1}),this.ui.float(String(e),Nt.setY(Nt.y+.5+Math.random()*.3),o?"crit":""),this.au.sfx(n?"hitHeavy":"hit"),t.hp<=0){this.kill(t);return}if(this.afflict(t,a,n?40:24),t.frozen>0)return void this.phases(t);t.s.poise<=1?t.state!=="hit"&&t.state!=="stun"&&(n||t.firm<=0)&&(t.firm=1.6,t.set("flinch"),t.vel.set(i/l*(n?6:3),0,s/l*(n?6:3))):t.state!=="stun"&&(t.poise+=e*(n?1.3:.8),this.poised(t)),this.phases(t)}phases(t){if(t.kind==="king"){const e=t.hp<t.maxHp*.3?3:t.hp<t.maxHp*.65?2:1;e>t.phase&&(t.phase=e,t.speedK=e===3?1.35:1.12,t.poise=0,t.begin("stomp"),this.au.sfx("roar"),this.ui.toast(e===2?"大地が揺れはじめた。衝撃の輪は跳んでかわせる":"石の王が荒れ狂う"))}}kill(t){if(t.set("dead"),t.engaged=!1,this.kills++,this.stop=t.kind==="king"?.35:.1,t.kind==="king"&&(this.slow=1.6),this.rig.shake=Math.max(this.rig.shake,t.kind==="king"?2:.5),this.au.sfx("crumble"),t.center(Nt),this.dust(Nt.x,t.pos.y,Nt.z,t.kind==="king"?50:16,t.s.h),this.fx.emit(Nt.x,Nt.y,Nt.z,18,{v:2.4,up:2.6,size:.09,a:1,life:1.2,col:[.6,2.4,1.8],kind:2}),this.shards+=t.s.shard,this.ui.float(`欠片 +${t.s.shard}`,Nt.setY(Nt.y+1),"good"),this.gainXp(Math.round(t.s.xp*(1+.25*(t.lv-1)))),this.onKill(),Math.random()<.22&&this.onDrop(),t.kind==="king"){this.kingDown=!0,this.king=null;for(const e of this.foes)e.alive&&e.engaged&&this.kill(e);this.onKing("down")}}gale(){const t=this.p,e=t.pos,n=t.state;if(this.gauge<100||!(n==="ground"||n==="attack"||n==="air"||n==="glide"||n==="roll")){this.gauge<100&&this.ui.toast("力が足りない。攻撃や弾きで溜まる");return}const i=this.el.cur,s=Ve[i].col,a=i==="bolt"?13:7.2,o=at.uWet.value;this.gauge=0,this.inv=1,this.au.sfx(i==="wind"?"gale":i==="fire"?"ignite":i==="ice"?"freeze":"thunder",.8),this.rig.shake=1,this.slow=.25;for(const[c,h]of[[.5,17],[-2,17]])this.wave(e.x,e.y,e.z,c,i==="bolt"?24:h,a+1.3,0,null,s);this.fx.emit(e.x,e.y+.8,e.z,40,{v:8,up:4,size:.09,a:1,life:.9,col:s,kind:2});let l=0;for(const c of[...this.foes].sort((h,f)=>h.pos.distanceTo(e)-f.pos.distanceTo(e))){const h=c.pos.x-e.x,f=c.pos.z-e.z;if(!(!c.alive||Math.hypot(h,f)-c.s.r>=a||Math.abs(c.pos.y-e.y)>=7)){if(i==="bolt"){if(l>=6)break;c.center(Nt),this.el.skyBolt(Nt.x,Nt.y,Nt.z,.13),c.shock=.8}l++,c.poise+=40,this.damage(c,this.atk*(i==="wind"?3.4:i==="bolt"?2.5+o*.8:2.4),!0,h,f,i),this.afflict(c,i,100)}}if(i==="fire")for(let c=0;c<5;c++)this.el.ignite(e.x+Math.sin(t.yaw+(c-2)*.75)*4.2,e.z+Math.cos(t.yaw+(c-2)*.75)*4.2,1);if(i==="ice")for(let c=0;c<6;c++)this.el.freeze(e.x+Math.sin(t.yaw)*(1.9+c*2.4),e.z+Math.cos(t.yaw)*(1.9+c*2.4));i==="bolt"&&!l&&this.el.skyBolt(e.x+Math.sin(t.yaw)*5,this.w.d.height(e.x+Math.sin(t.yaw)*5,e.z+Math.cos(t.yaw)*5),e.z+Math.cos(t.yaw)*5,.13);for(const c of this.shots)c.own||(c.life=0)}shoot(t,e,n,i,s,a=1){const o=this.shots.find(c=>c.life<=0);if(!o)return;o.m.position.copy(t),o.m.scale.setScalar(a);const l=this.p.pos;o.v.set(l.x+this.p.vel.x*.25-t.x,l.y+1-t.y,l.z+this.p.vel.z*.25-t.z).normalize().applyAxisAngle(Hm,s).multiplyScalar(e),o.dmg=n,o.life=3.2,o.own=!1,o.from=i,o.m.material.uniforms.uC.value.setRGB(2.4,.55,.18)}reflect(t){t.own=!0,t.life=2.5;const e=t.from;e&&e.alive?t.v.copy(e.center(Yn)).sub(t.m.position).normalize().multiplyScalar(26):t.v.multiplyScalar(-1.5),t.dmg=this.atk*2.2,t.m.material.uniforms.uC.value.setRGB(.4,2.4,1.9),this.au.sfx("parry"),this.charge(8)}moveShots(t){const e=this.p.pos;for(const n of this.shots){if(n.m.visible=n.life>0,n.life<=0)continue;n.life-=t;const i=n.m.position,s=.24*n.m.scale.x;if(!n.own){Nt.set(e.x-i.x,e.y+1-i.y,e.z-i.z);const a=Nt.length(),o=n.v.length();a>4&&n.v.addScaledVector(Nt,o*.9*t/a).setLength(o)}if(i.addScaledVector(n.v,t),Math.random()<.6&&this.fx.emit(i.x,i.y,i.z,1,{v:.3,up:.2,size:.12*n.m.scale.x,a:.8,life:.4,col:n.own?[.4,2,1.6]:[2,.6,.2],kind:2}),this.w.solid(i.x,i.y,i.z)<s*.5){n.life=0,this.dust(i.x,i.y-.3,i.z,6,1.5);continue}if(n.own){for(const a of this.foes)if(a.alive&&a.center(Nt).distanceTo(i)<a.s.r+.5+s){this.damage(a,n.dmg,!0,n.v.x,n.v.z),a.alive&&a.kind!=="king"&&this.stun(a),n.life=0;break}}else{const a=bt(i.y,e.y+.2,e.y+1.6);if(Math.hypot(e.x-i.x,a-i.y,e.z-i.z)<.42+s){const o=this.strike(null,n.dmg,Yn.copy(i).addScaledVector(n.v,-.1));o==="parry"?this.reflect(n):o!=="evade"&&(n.life=0)}}}}wave(t,e,n,i,s,a,o,l,c){const h=this.waves.find(u=>u.max<=0);if(!h)return;h.r=i,h.v=s,h.max=a,h.dmg=o,h.hit=!1,h.from=l;const f=h.m.material.uniforms;f.uC.value.set(t,e,n,.01),f.uK.value.set(...c,.3),h.m.userData.c=c}moveWaves(t){const e=this.p.pos;for(const n of this.waves){if(n.max<=0){n.m.visible=!1;continue}if(n.r+=n.v*t,n.r>=n.max){n.max=0,n.m.visible=!1;continue}n.m.visible=n.r>.05;const i=n.m.material.uniforms,s=i.uC.value,a=Math.min(1,(1-n.r/n.max)*2.2),o=n.m.userData.c;if(s.w=Math.max(.01,n.r),i.uK.value.set(o[0]*a,o[1]*a,o[2]*a,Math.min(.6,1.5/Math.max(n.r,.5))),n.dmg&&!n.hit&&n.r>0){const l=Math.hypot(e.x-s.x,e.z-s.z);Math.abs(l-n.r)<.75&&e.y-Math.max(this.w.d.height(e.x,e.z),s.y-1)<.45&&this.p.state!=="climb"?(n.hit=!0,this.strike(null,n.dmg,Yn.set(s.x,s.y,s.z),!0)):n.r>l+1.5&&(n.hit=!0)}}}marking(){let t=0;for(const e of this.foes){if(t>=this.marks.length)break;if(e.state!=="wind"||e.move!=="slam"&&!(e.move==="sweep"&&e.kind==="king"))continue;const n=e.kind==="king",i=e.move==="slam"?n?4.3:1.7:2.2,s=e.move==="slam"?n?3.5:1.75:5,a=this.marks[t].material.uniforms;a.uC.value.set(e.pos.x+Math.sin(e.yaw)*i,e.pos.y,e.pos.z+Math.cos(e.yaw)*i,s),a.uK.value.w=bt(e.t*e.speedK/_r[e.move][0]),this.marks[t++].visible=!0}for(;t<this.marks.length;t++)this.marks[t].visible=!1}dust(t,e,n,i,s){this.fx.emit(t,e+.15,n,i,{v:s,up:1.1,size:.55,a:.4,life:1,col:[.46,.41,.32]})}push(t){const e=this.p,n=e.pos;for(const i of this.foes){if(!i.alive)continue;const s=n.x-i.pos.x,a=n.z-i.pos.z,o=Math.hypot(s,a)||.01,l=i.s.r+.3-o;if(l>0&&n.y<i.pos.y+i.s.h&&n.y>i.pos.y-1.5&&e.state!=="roll"){const c=Math.min(l,6*t),h=i.kind==="king"?1:i.kind==="bannin"?.7:.35,f=n.x+s/o*c*h,u=n.z+a/o*c*h;this.w.solid(f,n.y+.9,u)>.28&&(n.x=f,n.z=u),h<1&&i.go(-s/o*(c/t)*(1-h),-a/o*(c/t)*(1-h),t)}for(const c of this.foes){if(c===i||!c.alive)continue;const h=i.pos.x-c.pos.x,f=i.pos.z-c.pos.z,u=Math.hypot(h,f)||.01,d=i.s.r+c.s.r+.25-u;d>0&&i.kind!=="king"&&i.go(h/u*d*5,f/u*d*5,t)}}}ribbon(t){{const o=this.el.cur==="wind"?null:Ve[this.el.cur].col,l=this.trail.material.uniforms.uE.value;o?l.set(o[0],o[1],o[2],1):l.w=0}const e=this.p,n=e.state,i=n==="attack"&&!(e.swing===2&&e.sT>.5)||n==="plunge",s=e.hero.blade;if(i){this.on||(this.last[0].copy(s[0]),this.last[1].copy(s[1]));const o=Nt.set(e.pos.x,e.pos.y+1.3,e.pos.z),l=5;for(let c=1;c<=l;c++){const h=c/l;this.tn=Math.min(47,this.tn+1),this.tp.copyWithin(6,0,282),this.ta.copyWithin(2,0,94);for(let f=0;f<2;f++){const u=this.last[f],d=s[f],m=u.distanceTo(o),v=d.distanceTo(o);Yn.set(u.x+(d.x-u.x)*h-o.x,u.y+(d.y-u.y)*h-o.y,u.z+(d.z-u.z)*h-o.z).setLength(m+(v-m)*h).add(o),this.tp.set([Yn.x,Yn.y,Yn.z],f*3),this.ta[f]=1}}this.last[0].copy(s[0]),this.last[1].copy(s[1])}i&&!this.on&&this.ta.fill(0,12),this.on=i;let a=!1;for(let o=0;o<96;o++)this.ta[o]=Math.max(0,this.ta[o]-t*7.5),this.ta[o]>0&&(a=!0);this.trail.visible=a,a&&(this.trail.geometry.getAttribute("position").needsUpdate=!0,this.trail.geometry.getAttribute("aA").needsUpdate=!0)}hudFoes(){const t=[];for(const n of this.foes)n.alive&&n.kind!=="king"&&(n.engaged||n===this.lock)&&t.length<6&&t.push({p:new R(n.pos.x,n.pos.y+n.s.h+.35,n.pos.z),r:n.hp/n.maxHp,lock:n===this.lock});const e=this.king;this.ui.foes(t,e&&e.engaged?{n:e.s.name,r:e.hp/e.maxHp,s:Math.min(1,e.poise/e.s.poise),lock:e===this.lock?e.center(new R):null}:null)}music(t){if(!this.fighting){this.beat=0;return}const e=this.fighting>1?.21:.25,n=Math.floor(this.beat/e);this.beat+=t,Math.floor(this.beat/e)!==n&&this.au.drum(n+1,this.fighting)}get near(){return this.foes.some(t=>t.alive&&t.state!=="sleep"&&t.pos.distanceTo(this.p.pos)<24)}}const Hm=new R(0,1,0);class Vm{constructor(t,e){this.w=t;const n=t.d,i=(s,a,o,l,c)=>{const h=n.height(o,l),f=new Cn(t.col.all);f.cyl(o,h+.2,l,1.5,1.35,.5,{col:14209732,sides:24}),f.cyl(o,h+1.1,l,.42,.3,1.5,{col:14209732,flute:.07,sides:24}),f.cyl(o,h+1.95,l,.3,.72,.32,{col:14209732,sides:24});for(let p=0;p<4;p++){const x=p*1.571+.78;f.box(o+Math.cos(x)*.62,h+2.4,l+Math.sin(x)*.62,.12,.7,.12,-x,{layer:8,col:13215056,solid:!1,wear:.02})}const u=f.mesh();this.group.add(u),e.push(u);const d=new Cn([]);d.cyl(0,.22,0,.26,0,.44,{layer:8,col:7663816,emit:1,sides:6}),d.cyl(0,-.16,0,0,.26,.32,{layer:8,col:7663816,emit:1,sides:6});const m=d.mesh();m.position.set(o,h+2.65,l),this.group.add(m);const v=new R(o,h+1.2,l),g={id:s,name:a,pos:v,open:!1,lit:!1,beam:this.beam(o,h,l,1.5),gem:m,text:c};this.lamps.push(g),t.items.push({id:"lamp_"+s,kind:"lamp",pos:v,label:"風の灯を調べる"})};i("ruins","遺跡の灯",930,52,"「一の灯は、空を翔ぶ者のために。」"),i("shrine","森の灯",-868,42,"「二の灯は、森に眠る者のために。」"),i("stones","巨石の灯",66,1187,"「三の灯は、大地を歩む者のために。」");{const[s,,a]=n.w.sites.camp,o=s+3.4,l=a+4.4,c=n.height(o,l),h=new Cn(t.col.all);h.cyl(o,c+.3,l,.34,.3,.62,{layer:6,col:11045480}),h.box(o,c+.74,l,.72,.26,.34,.5,{col:9080210,layer:8,wear:.03}),h.box(o+.9,c+.35,l+.2,.5,.7,.5,.9,{layer:6,col:11045480});const f=h.mesh();this.group.add(f),e.push(f),t.items.push({id:"forge",kind:"forge",pos:new R(o,c+.8,l),label:"剣を鍛える"})}this.kingBeam=this.beam(kn.x,n.height(kn.x,kn.z),kn.z,3),this.kingBeam.material.uniforms.uC.value.set(2.2,.3,.12),this.kingBeam.visible=!1,t.col.seal()}w;lamps=[];group=new Oe;kingBeam;beam(t,e,n,i){const s=new ti(i,i,420,16,1,!0);s.translate(0,210,0);const a=new ae(s,new ee({uniforms:Te({uC:{value:new R(1.5,.75,.2)}}),transparent:!0,depthWrite:!1,side:ge,blending:Bn,vertexShader:"out vec3 vW,vN;out float vH;void main(){vec3 q=position;q.xz*=1.+.0035*distance(cameraPosition.xz,modelMatrix[3].xz);vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;vN=normal;vH=position.y/420.;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:be+"uniform vec3 uC;in vec3 vW,vN;in float vH;void main(){vec3 v=vW-uCam;float d=length(v.xz);float f=pow(abs(dot(normalize(v.xz),vN.xz)),2.);float n=.65+.35*vn(vec2(atan(vN.z,vN.x)*3.,vH*26.-uTime*.7));gl_FragColor=vec4(uC*f*n*pow(1.-vH,1.6)*smoothstep(4.,45.,d)*(.24+.30*smoothstep(60.,900.,d))*(1.-uUnder),1.);}"}));return a.position.set(t,e,n),a.frustumCulled=!1,a.renderOrder=14,this.group.add(a),a}get lit(){return this.lamps.filter(t=>t.lit).length}lamp(t){return this.lamps.find(e=>e.id===t)}light(t){t.open=t.lit=!0;const e=this.w.items.find(n=>n.id==="lamp_"+t.id);e.label="石碑を読む",t.beam.material.uniforms.uC.value.set(.35,1.7,1.3),this.w.lights.some(n=>n.p.equals(t.gem.position))||this.w.lights.push({p:t.gem.position.clone(),r:14,c:new Ft(.8,3,2.3),f:0})}update(t,e){for(const n of this.lamps)n.gem.rotation.y=t*(n.lit?1.6:.2),n.gem.scale.setScalar(n.lit?1.25+.1*Math.sin(t*2.4):.8);this.kingBeam.visible=e}next(t){const e=this.lamps.filter(n=>!n.lit).sort((n,i)=>n.pos.distanceTo(t)-i.pos.distanceTo(t))[0];return e&&[e.pos.x,e.pos.z]}}class Wm{constructor(t,e){this.w=t;const n=t.d,i=(a,o,l,c,h,f,u,d,m,v,g)=>{const p=[];let x=l,y=c,_=h;for(let M=0;M<f;M++){const P=M?u:u*.8;x+=Math.sin(_)*P,y+=Math.cos(_)*P,_+=v*(M<f/2?1:-1),p.push(new R(x,Math.max(n.height(x,y)+9,Math.max(n.water(x,y),0)+9,d-m*M),y))}n.height(l,c);const T=new Cn(t.col.all),w=l-Math.sin(h)*1.5+Math.cos(h)*2.4,S=c-Math.cos(h)*1.5-Math.sin(h)*2.4,C=n.height(w,S);T.box(w,C+.9,S,.7,1.8,.4,h,{col:11843248,wear:.06}),T.cyl(w,C+2.05,S,.05,.3,.3,{layer:8,col:7663816,emit:1,sides:6,solid:!1});const b=T.mesh();this.group.add(b),e.push(b),t.items.push({id:"trial_"+a,kind:"trial",pos:new R(w,C+1,S),label:`風の試練「${o}」に挑む`}),this.courses.push({id:a,name:o,x:l,z:c,rings:p,time:g,best:0})};i("ruins","遺跡の風",768,46,-Math.PI/2,7,38,101,4.6,.05,[23,28,38]),i("falls","滝越え",318,n.height(318,-552)>90?-552:-560,-.42,8,40,95,4.6,.09,[27,33,44]),i("summit","白冠峰の大滑空",46,-1306,.12,14,74,864,38,.045,[72,84,105]),t.col.seal();const s=new Bo(4.6,.22,10,48);for(let a=0;a<3;a++){const o=new ae(s,new ee({uniforms:Te({uK:{value:1}}),transparent:!0,depthWrite:!1,blending:Bn,vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:be+"uniform float uK;in vec3 vP,vN,vW;void main(){float a=atan(vP.y,vP.x);float s=.55+.45*sin(a*6.-uTime*7.);float f=.6+.4*pow(1.-abs(dot(normalize(vN),normalize(uCam-vW))),2.);gl_FragColor=vec4(vec3(.35,2.3,1.7)*uK*s*f*1.4,1.);}"}));o.visible=!1,o.frustumCulled=!1,o.renderOrder=15,this.group.add(o),this.m.push(o)}}w;courses=[];group=new Oe;cur=null;i=0;t=0;m=[];last=new R;idle=0;on=()=>{};course(t){return this.courses.find(e=>e.id===t)}start(t){this.cur=t,this.i=0,this.t=0,this.idle=0,this.on("start",t)}stop(){this.cur=null,this.m.forEach(t=>t.visible=!1)}medal(t,e=t.best){return e?e<=t.time[0]?3:e<=t.time[1]?2:e<=t.time[2]?1:0:0}get goal(){const t=this.cur?.rings[this.i];return t&&[t.x,t.z]}update(t,e){const n=this.cur;if(!n){this.last.copy(e.pos);return}this.t+=t;const i=e.pos,s=i.y+1,a=this.last.x,o=this.last.y+1,l=this.last.z,c=i.x-a,h=s-o,f=i.z-l,u=m=>{if(!m)return!1;const v=Math.max(0,Math.min(1,((m.x-a)*c+(m.y-o)*h+(m.z-l)*f)/(c*c+h*h+f*f||1)));return Math.hypot(a+c*v-m.x,o+h*v-m.y,l+f*v-m.z)<5.4},d=!u(n.rings[this.i])&&u(n.rings[this.i+1]);if(d&&(this.t+=4,this.i++,this.on("miss",n)),d||u(n.rings[this.i])){if(this.i++,e.boost=7,e.st=Math.min(e.maxSt,e.st+22),e.tired=!1,this.i>=n.rings.length){this.on("goal",n),this.stop(),this.last.copy(i);return}this.on("ring",n)}if(this.last.copy(i),this.idle=e.state==="ground"&&this.i>0?this.idle+t:0,this.t>n.time[2]+15||this.idle>9||e.state==="down"){this.on("fail",n),this.stop();return}this.m.forEach((m,v)=>{const g=n.rings[this.i+v];if(m.visible=!!g,!g)return;m.position.copy(g);const p=this.i+v?n.rings[this.i+v-1]:new R(n.x,g.y,n.z);m.lookAt(p.x,p.y,p.z),m.scale.setScalar(v?.9:1+.05*Math.sin(this.t*6)),m.material.uniforms.uK.value=[1.5,.5,.22][v]})}}const ic=globalThis,Mo=!!ic.AETHER_DATA||!!ic.Capacitor?.isNativePlatform?.(),qc=()=>!Mo&&self===top&&isSecureContext&&location.protocol.startsWith("http")&&"serviceWorker"in navigator,as={ready:Mo,failed:!1,onUpdate:()=>location.reload(),text(){return Mo?"この版は、いつでも通信なしで遊べます":this.ready?"保存済みです。次からは通信なしで起動できます":qc()?this.failed?"保存できませんでした。空き容量を確かめて開き直してください":"保存しています。しばらくお待ちください":"このページの開き方では、通信なしでは起動できません"}};async function Gm(){if(qc()){navigator.serviceWorker.addEventListener("message",r=>{r.data==="updated"&&(r.ports[0]?.postMessage("ok"),as.onUpdate())}),navigator.serviceWorker.startMessages(),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})});try{await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}),navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{}),await navigator.serviceWorker.ready,as.ready=!0,navigator.storage?.persist?.().catch(()=>!1)}catch{as.failed=!0}}}const qm={jump:'<path d="M12 3v13M6 9l6-6 6 6M5 21h14"/>',dash:'<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',dodge:'<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>',glide:'<path d="M2 12C6 4 18 4 22 12c-3-2-5-2-6.500 0-2-2-5-2-7 0C7 10 5 10 2 12zM12 11v9"/>',dive:'<path d="M12 3v12M7 10l5 5 5-5M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',use:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',fruit:'<circle cx="12" cy="14" r="7"/><path d="M12 7c0-3 2-5 5-5M12 7c-1-2-3-3-5-3"/>',attack:'<path d="M20 3l-1.500 5L9 17.500 6.500 15 16 5.500zM5 13l6 6M7.500 16.500L3.500 20.500"/>',guard:'<path d="M12 3l7 2.500v6c0 4.500-3 7.500-7 9.500-4-2-7-5-7-9.500v-6z"/>',skill:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2"/>',lock:'<circle cx="12" cy="12" r="4"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',elem:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2"/>',fire:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2.200 1.700 2.200C12 9 10.500 6.500 12 3z"/>',ice:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',bolt:'<path d="M13 3L6 13.500h5L10 21l8-11h-5.500z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'},Ta=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${qm[r]}</svg>`,sc=[["attack","攻撃",62,68,80],["jump","ジャンプ",147,50,64],["dash","ダッシュ",216,44,54],["dodge","回避",128,124,60],["guard","防御",54,154,58],["glide","滑空",200,110,56],["skill","風刃",121,196,56],["use","調べる",270,98,54],["fruit","木の実",278,36,46],["lock","注視",48,222,46],["elem","風",187,178,52]],Xm={dash:[196,184],glide:[54,230],skill:[124,198],use:[126,268],fruit:[194,250],lock:[52,296],elem:[126,332]},zt=r=>document.querySelector(r);class Ym{constructor(t,e,n){this.w=t,this.fog=e,this.h=n,zt("#ui").innerHTML=`<div id="game" hidden><div id="hp" class="hud"><div class="bar"><i class="lag"></i><i class="now"></i></div><div class="xpb"><i class="xp"></i></div><span></span></div><div id="quest" class="hud"></div><canvas id="comp" class="hud"></canvas><button id="menuBtn" class="hud" aria-label="メニュー">${Ta("menu")}</button><div id="mini" class="hud" role="button" aria-label="全体地図を開く"><canvas width="208" height="208"></canvas></div><div id="clock" class="hud"><div></div><div id="wx"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="風の向き"><path d="M12 20V4M6 10l6-6 6 6"/></svg></div></div><div id="chill"></div><svg id="stam" viewBox="0 0 58 58" class="off"><circle cx="29" cy="29" r="22" stroke="rgba(0,0,0,.45)"/><circle id="sr" cx="29" cy="29" r="22" stroke="#9be36a" transform="rotate(-90 29 29)" stroke-dasharray="138.2" stroke-linecap="round"/></svg><div id="stick" class="hud keep"><i></i></div><div id="acts" class="keep">${sc.map(([i,s,,,a])=>`<button class="act" data-k="${i}" style="--s:${a}px" aria-label="${s}">${Ta(i)}<span>${s}</span>${i==="fruit"?"<em>0</em>":""}</button>`).join("")}</div><div id="boss" hidden><b></b><div class="bar"><i></i></div><div class="poise"><i></i></div></div><div id="foes"></div><div id="aim" hidden></div><div id="float"></div><div id="prompt" hidden></div><div id="toast" aria-live="polite"></div><div id="place" class="serif"><h2></h2><p></p></div><div id="read" class="serif" hidden></div><div id="editBar" hidden>ボタンを好きな位置へ動かせます <button class="btn" id="edReset" style="min-width:0">初期配置</button><button class="btn main" id="edOk" style="min-width:0">決定</button></div></div>
    <div id="title" class="full" hidden><h1 class="serif">PROJECT AETHER<small>風と大地のアステリア</small></h1><div class="btns"><button class="btn main" id="tCont">続きから</button><button class="btn" id="tNew">はじめから</button></div><i id="ver"></i></div>
    <div id="menu" class="full" hidden><div class="tabs"><button class="tab" data-t="map">地図</button><button class="tab" data-t="status">状態</button><button class="tab" data-t="save">記録</button><button class="tab" data-t="set">設定</button><button class="x" id="mClose">閉じる</button></div><div id="mapPage" class="page"><canvas></canvas><p></p></div><div id="page" class="page"></div></div>`;for(const i of document.querySelectorAll(".act"))this.btn[i.dataset.k]=i;this.makeBase(),this.bindTouch(),this.bindKeys(),this.layout(),addEventListener("resize",()=>{this.layout(),this.paused&&this.drawMap()}),zt("#menuBtn").onclick=()=>this.open("map"),zt("#mini").onclick=()=>this.open("map"),zt("#mClose").onclick=()=>this.close(),document.querySelectorAll(".tab").forEach(i=>i.onclick=()=>{this.h.sound("ui"),this.open(i.dataset.t)}),zt("#edOk").onclick=()=>this.edit(!1),zt("#edReset").onclick=()=>{this.h.settings.layout={},this.layout(),Es(this.h.settings)},addEventListener("contextmenu",i=>{i.target instanceof HTMLTextAreaElement||i.preventDefault()});for(const i of["gesturestart","gesturechange"])document.addEventListener(i,s=>s.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest(".page")||i.preventDefault()},{passive:!1})}w;fog;h;input={x:0,y:0,dash:!1,jump:!1,jumpHeld:!1,dodge:!1,glide:!1,interact:!1,attack:!1,guard:!1,yaw:0,pitch:0};skillTap=!1;lockTap=!1;elemTap=!1;cam;look={x:0,y:0,zoom:1};fruitTap=!1;paused=!1;editing=!1;pin;keys=new Set;stickId=-1;sx=0;sy=0;cams=new Map;btn={};latch=!1;base;lag=1;tab="map";mz=1;mx=0;my=0;dashBtn=!1;bindTouch(){const t=zt("#gl"),e=zt("#stick"),n=e.firstElementChild,i=()=>{const a=this.h.settings.mirror,o=zt("#ui").getBoundingClientRect(),l=this.h.settings.layout.stick,c=l?l[0]*o.width:118,h=l?(1-l[1])*o.height:o.height-112;e.style.left=(a?o.width-c:c)+"px",e.style.top=h+"px",n.style.transform="",e.classList.remove("on","dash")};this.home=i,t.addEventListener("pointerdown",a=>{if(this.paused||this.editing)return;a.preventDefault(),window.focus(),this.reading&&performance.now()-this.readT>300&&this.closeRead(),a.isPrimary&&(this.stickId>=0||this.cams.size)&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,this.cams.clear(),i());try{t.setPointerCapture(a.pointerId)}catch{}const o=innerWidth,l=this.h.settings.mirror?a.clientX>o*.55:a.clientX<o*.45;a.button===0&&l&&this.stickId<0&&a.clientY>innerHeight*.3?(this.stickId=a.pointerId,this.sx=a.clientX,this.sy=a.clientY,e.style.left=this.sx+"px",e.style.top=this.sy+"px",e.classList.add("on")):this.cams.set(a.pointerId,[a.clientX,a.clientY])}),t.addEventListener("pointermove",a=>{if(a.pointerId===this.stickId){let h=a.clientX-this.sx,f=a.clientY-this.sy;const u=Math.hypot(h,f),d=52;if(u>d*1.9){const v=1-d*1.9/u;this.sx+=h*v,this.sy+=f*v,e.style.left=this.sx+"px",e.style.top=this.sy+"px"}const m=Math.min(1,u/d);h=u?h/u*m:0,f=u?f/u*m:0,this.input.x=h,this.input.y=f,this.latch=this.h.settings.autoDash&&u>d*1.6,e.classList.toggle("dash",this.latch),n.style.transform=`translate(${h*d}px,${f*d}px)`;return}const o=this.cams.get(a.pointerId);if(!o)return;const l=a.clientX-o[0],c=a.clientY-o[1];if(this.cams.size===2){const h=[...this.cams].find(([d])=>d!==a.pointerId)[1],f=Math.hypot(o[0]-h[0],o[1]-h[1]),u=Math.hypot(a.clientX-h[0],a.clientY-h[1]);f>10&&(this.look.zoom*=bt(f/u,.8,1.25))}else this.look.x+=l,this.look.y+=c;o[0]=a.clientX,o[1]=a.clientY});const s=a=>{a.pointerId===this.stickId&&(this.stickId=-1,this.input.x=this.input.y=0,this.latch=!1,i()),this.cams.delete(a.pointerId)};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("wheel",a=>{this.look.zoom*=1+bt(a.deltaY,-100,100)*.001},{passive:!0});for(const a in this.btn){const o=this.btn[a];let l=-1,c=0,h=0;o.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();try{o.setPointerCapture(u.pointerId)}catch{}l=u.pointerId;const d=o.getBoundingClientRect();c=u.clientX-(d.left+d.width/2),h=u.clientY-(d.top+d.height/2),!this.editing&&(o.classList.add("down"),this.press(a,!0))}),o.addEventListener("pointermove",u=>{if(!this.editing||u.pointerId!==l)return;const d=bt((u.clientX-c)/innerWidth,.04,.96),m=bt((u.clientY-h)/innerHeight,.06,.95);this.h.settings.layout[a]=[1-d,1-m],this.layout()});const f=u=>{if(u.pointerId===l){if(l=-1,o.classList.remove("down"),this.editing){Es(this.h.settings);return}this.press(a,!1)}};o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),o.addEventListener("lostpointercapture",f)}addEventListener("blur",()=>{this.keys.clear(),this.stickId<0&&(this.input.x=this.input.y=0)})}home=()=>{};press(t,e){const n=this.input;t==="jump"?(e&&(n.jump=!0),n.jumpHeld=e):t==="dash"?this.dashBtn=e:t==="guard"?n.guard=e:e&&(t==="dodge"?n.dodge=!0:t==="attack"?n.attack=!0:t==="skill"?this.skillTap=!0:t==="lock"?this.lockTap=!0:t==="elem"?this.elemTap=!0:t==="glide"?n.glide=!0:t==="use"?n.interact=!0:t==="fruit"&&(this.fruitTap=!0))}release(){this.keys.clear(),this.stickId=-1,this.cams.clear(),this.latch=!1,this.dashBtn=!1,this.input.x=this.input.y=0,this.input.jumpHeld=this.input.guard=!1,this.home();for(const t in this.btn)this.btn[t].classList.remove("down")}bindKeys(){const t={Space:"jump",ControlLeft:"dodge",KeyQ:"dodge",KeyF:"glide",KeyJ:"attack",KeyK:"guard",KeyR:"skill",KeyL:"lock",KeyT:"elem",KeyE:"use",Digit1:"fruit"};addEventListener("keydown",e=>{if(!e.repeat){if(e.code==="Escape"||e.code==="KeyM"){this.paused?this.close():zt("#game").hidden||this.open("map");return}this.paused||(this.keys.add(e.code),t[e.code]&&(e.preventDefault(),this.press(t[e.code],!0)))}}),addEventListener("keyup",e=>{this.keys.delete(e.code),t[e.code]&&this.press(t[e.code],!1)})}poll(){const t=this.keys,e=this.input,n=(i,s)=>t.has(i)||t.has(s)?1:0;if(this.stickId<0){const i=n("KeyD","ArrowRight")-n("KeyA","ArrowLeft"),s=n("KeyS","ArrowDown")-n("KeyW","ArrowUp"),a=Math.hypot(i,s)||1;e.x=i/a,e.y=s/a}return e.dash=this.dashBtn||this.latch||n("ShiftLeft","ShiftRight")===1,e}endFrame(){const t=this.input;t.jump=t.dodge=t.glide=t.interact=t.attack=!1,this.fruitTap=this.skillTap=this.lockTap=this.elemTap=!1,this.look.x=this.look.y=0,this.look.zoom=1}layout(){const t=this.h.settings,e=innerWidth,n=innerHeight;document.documentElement.style.setProperty("--b",String(t.btn*(n<e&&n<385?bt(n/385,.74,1):1)));const i=n>e,s=n<e&&n<385?bt(n/385,.74,1):1;for(const[a,,o,l]of sc){const[c,h]=i&&Xm[a]||[o,l],f=this.btn[a],u=t.layout[a],d=u?u[0]*100+"%":`calc(${c*t.btn*s}px + ${t.mirror?"var(--sl)":"var(--sr)"})`;f.style.left=f.style.right="",t.mirror?(f.style.left=d,f.style.transform="translate(-50%,50%)"):(f.style.right=d,f.style.transform=""),f.style.bottom=u?u[1]*100+"%":`calc(${h*t.btn*s}px + var(--sb))`}this.home()}edit(t){this.editing=t,zt("#game").classList.toggle("edit",t),zt("#editBar").hidden=!t,t?zt("#menu").hidden=!0:(Es(this.h.settings),this.open("set"))}show(t){zt("#game").hidden=!t,zt("#title").hidden=t,t&&this.layout()}toast(t){const e=document.createElement("div");for(e.textContent=t,zt("#toast").append(e);zt("#toast").children.length>3;)zt("#toast").firstChild.remove();setTimeout(()=>e.remove(),3200)}arrive(t,e){const n=zt("#place");n.querySelector("h2").textContent=t,n.querySelector("p").textContent=e,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}diagnose(t){let e=zt("#diag");if(e||(e=document.createElement("div"),e.id="diag",zt("#game").append(e),e.onclick=()=>{this.diagOff=!0,e.remove()}),this.diagOff){e.remove();return}e.textContent=["うまく動いていないようです。メニューの「記録」→「復帰する」を試し、直らなければこの表示を撮って送ってください（タップで消す）",...t].join(`
`)}diagOff=!1;read(t,e){const n=zt("#read");n.innerHTML="<small></small><span></span><u>タップで閉じる</u>",n.querySelector("small").textContent=t,n.querySelector("span").textContent=e,n.querySelector("u").textContent="画面をタップすると閉じる",this.readT=performance.now(),n.hidden=!1}readT=0;get reading(){return!zt("#read").hidden}closeRead(){zt("#read").hidden=!0}quest(t,e){const n=zt("#quest");n.hidden=!t;const i=t+"|"+e;n.dataset.s!==i&&(n.dataset.s=i,n.innerHTML="<b></b><span></span>",n.firstElementChild.textContent=t,n.lastElementChild.textContent=e)}V=new R;to(t){if(!this.cam)return null;const e=this.V.copy(t).project(this.cam);return e.z>1||Math.abs(e.x)>1.1||Math.abs(e.y)>1.1?null:[(e.x*.5+.5)*innerWidth,(-e.y*.5+.5)*innerHeight]}float(t,e,n=""){const i=this.to(e);if(!i)return;const s=zt("#float");s.childElementCount>14&&s.firstElementChild.remove();const a=document.createElement("span");a.textContent=t,a.className=n,a.style.left=i[0]+(Math.random()-.5)*24+"px",a.style.top=i[1]+"px",a.addEventListener("animationend",()=>a.remove()),s.append(a)}bars=[];foes(t,e){for(;this.bars.length<t.length;){const a=document.createElement("div");a.innerHTML="<i></i>",zt("#foes").append(a),this.bars.push(a)}let n=null;this.bars.forEach((a,o)=>{const l=t[o],c=l&&this.to(l.p);a.hidden=!c,c&&(a.style.transform=`translate(${c[0]}px,${c[1]}px)`,a.firstElementChild.style.transform=`scaleX(${l.r})`,l.lock&&(n=[c[0],c[1]]))});const i=zt("#boss");if(i.hidden=!e,e){const a=i.querySelector("b");a.textContent!==e.n&&(a.textContent=e.n),i.querySelector(".bar i").style.transform=`scaleX(${e.r})`,i.querySelector(".poise i").style.transform=`scaleX(${e.s})`,e.lock&&(n=this.to(e.lock))}const s=zt("#aim");s.hidden=!n,n&&(s.style.transform=`translate(${n[0]}px,${n[1]}px)`)}rpg={lv:1,xp:0,need:1,shards:0,gauge:0,near:!1,locked:!1,guard:!1,el:{n:"風",skill:"風刃",css:"#7fe0c8",ic:"skill"},wx:"晴れ",temp:18,wind:0,windK:1,chill:0};extra=()=>[];hudT=0;hud(t,e,n,i,s,a,o,l){const c=t.hp/t.maxHp;this.lag=this.lag>c?Math.max(c,this.lag-e*.35):c,zt("#hp .now").style.transform=`scaleX(${c})`,zt("#hp .lag").style.transform=`scaleX(${this.lag})`;const h=zt("#stam"),f=t.st/t.maxSt;h.classList.toggle("off",f>.995||!o),o&&(h.style.transform=`translate(${o[0]+34}px,${o[1]-40}px)`);const u=zt("#sr");u.setAttribute("stroke-dashoffset",String(138.2*(1-f))),u.setAttribute("stroke",t.tired?"#e2553f":f<.25?"#f0b64a":"#9be36a");const d=zt("#prompt");if(d.hidden=!a,a&&(d.textContent=a),(this.hudT-=e)>0)return;this.hudT=.08,zt("#hp span").textContent=`HP ${Math.ceil(t.hp)} / ${t.maxHp}　Lv ${this.rpg.lv}　欠片 ${this.rpg.shards}`,zt("#hp .xp").style.transform=`scaleX(${this.rpg.xp/this.rpg.need})`;const m=t.state,v=(x,y,_,T)=>{const w=this.btn[x];if(w.classList.toggle("dim",y),_){const S=w.querySelector("span");S.textContent!==_&&(S.textContent=_,w.setAttribute("aria-label",_),w.querySelector("svg").outerHTML=Ta(T??x))}};v("jump",t.tired&&m==="ground",m==="dive"?"浮上":m==="climb"?"飛び登り":"ジャンプ"),v("glide",!(m==="air"||m==="glide"||m==="swim"||m==="climb"),m==="swim"?"潜る":m==="glide"?"たたむ":"滑空",m==="swim"?"dive":"glide"),v("dodge",t.tired||m==="air",m==="climb"?"手を離す":"回避"),v("dash",t.tired,m==="glide"?"急降下":"ダッシュ"),v("guard",t.tired||m!=="ground"),v("attack",!(m==="ground"||m==="attack"||m==="air"||m==="glide"),m==="air"||m==="glide"?"落下斬り":"攻撃");{const x=this.rpg.el;v("skill",this.rpg.gauge<100,x.skill,x.ic),v("elem",!1,x.n,x.ic==="skill"?"skill":x.ic);const y=zt("#acts").style;y.getPropertyValue("--el")!==x.css&&(y.setProperty("--el",x.css),y.setProperty("--elA",x.css+"8c"))}this.btn.skill.style.setProperty("--g",this.rpg.gauge+"%"),this.btn.skill.classList.toggle("full",this.rpg.gauge>=100),v("lock",!this.rpg.near,this.rpg.locked?"解除":"注視"),v("use",!a),v("fruit",!s||t.hp>=t.maxHp),this.btn.fruit.querySelector("em").textContent=String(s);const g=Math.floor(i),p=Math.floor(i%1*60);zt("#clock").firstElementChild.textContent=`${g<5?"夜":g<7?"夜明け":g<17?"昼":g<19?"夕暮れ":"夜"}  ${g}:${String(p).padStart(2,"0")}`;{const x=this.rpg,y=zt("#wx");y.querySelector("span").textContent=`${x.wx} ${Math.round(x.temp)}℃`,y.classList.toggle("cold",x.chill>.25);const _=y.querySelector("svg");_.style.transform=`rotate(${x.wind}rad) scale(${Math.min(1.25,.7+x.windK*.25)})`,zt("#chill").style.opacity=String(Math.min(1,x.chill*1.1))}this.mini(t,n,l),this.compass(t,n,l)}makeBase(){const e=this.w.d,n=this.base=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d"),s=i.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){const l=o*8-2044,c=a*8-2044,h=e.height(l,c),f=e.normal(l,c,[0,1,0],6),u=bt(.62-f[0]*.75-f[2]*.75,.25,1.35),d=e.mask(l,c,0),m=e.mask(l,c,1),v=h<0||e.water(l,c)>-1e8;let g=176,p=168,x=122;d>.25&&(g=112,p=128,x=88),f[1]<.78&&(g=142,p=132,x=116),h>430&&f[1]>.55&&(g=226,p=228,x=230),m>.4&&(g=214,p=188,x=134),v&&(g=84,p=124,x=138);const y=v?1:u,_=(a*512+o)*4,T=!v&&Math.floor(h/40)!==Math.floor(e.height(l+8,c)/40)?.86:1;s.data[_]=g*y*T,s.data[_+1]=p*y*T,s.data[_+2]=x*y*T,s.data[_+3]=255}i.putImageData(s,0,0)}fogC=document.createElement("canvas");fogLayer(){if(this.fog.dirty){this.fog.dirty=!1;const t=this.fogC;t.width=t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64);for(let i=0;i<64;i++)for(let s=0;s<64;s++){const a=(i*64+s)*4;n.data[a]=38,n.data[a+1]=44,n.data[a+2]=48,n.data[a+3]=this.fog.has(s,i)?0:247}e.putImageData(n,0,0)}return this.fogC}arrow(t,e,n,i,s){t.save(),t.translate(e,n),t.rotate(i),t.beginPath(),t.moveTo(0,-s),t.lineTo(s*.68,s*.8),t.lineTo(0,s*.4),t.lineTo(-s*.68,s*.8),t.closePath(),t.fillStyle="#fff",t.strokeStyle="#1b2226",t.lineWidth=s*.22,t.stroke(),t.fill(),t.restore()}mini(t,e,n){const i=zt("#mini canvas"),s=i.getContext("2d"),a=208,o=.62;s.setTransform(1,0,0,1,0,0),s.fillStyle="#26303a",s.fillRect(0,0,a,a),s.translate(a/2,a/2),s.rotate(e),s.scale(o,o),s.translate(-t.pos.x,-t.pos.z),s.imageSmoothingEnabled=!0,s.drawImage(this.base,-2048,-2048,4096,4096),s.drawImage(this.fogLayer(),-2048,-2048,4096,4096);const l=150,c=(h,f,u,d)=>{let m=h-t.pos.x,v=f-t.pos.z;const g=Math.hypot(m,v);g>l&&(m*=l/g,v*=l/g),s.beginPath(),s.arc(t.pos.x+m,t.pos.z+v,d/o,0,7),s.fillStyle=u,s.fill(),s.strokeStyle="#1b2226",s.lineWidth=2/o,s.stroke()};for(const h of this.w.places)this.known.has(h.id)&&Math.hypot(h.x-t.pos.x,h.z-t.pos.z)<l&&c(h.x,h.z,"#f0dba4",6);n&&c(n[0],n[1],"#ffb43c",8),this.pin&&c(this.pin[0],this.pin[1],"#6ee7ff",7),s.setTransform(1,0,0,1,0,0),this.arrow(s,a/2,a/2,e+Math.PI-t.yaw,13)}known=new Set;compass(t,e,n){const i=zt("#comp"),s=i.clientWidth,a=i.clientHeight;if(!s)return;const o=Math.min(2,devicePixelRatio||1);i.width!==Math.round(s*o)&&(i.width=Math.round(s*o),i.height=Math.round(a*o));const l=i.getContext("2d");l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,s,a);const c=Math.PI*1.1,h=(u,d)=>{let m=u+e;m=Math.atan2(Math.sin(m),Math.cos(m)),Math.abs(m)<c/2&&d(s/2+m/c*s,1-(Math.abs(m)/(c/2))**3)};l.textAlign="center",l.shadowColor="#000",l.shadowBlur=3;for(let u=0;u<24;u++)h(u/24*Math.PI*2,(d,m)=>{l.globalAlpha=m,l.fillStyle="#f4efe2",u%6===0?(l.font="600 14px sans-serif",l.fillText(["北","東","南","西"][u/6],d,16)):l.fillRect(d-.5,8,1,u%3?5:9)});const f=(u,d,m)=>h(Math.atan2(u-t.pos.x,-(d-t.pos.z)),(v,g)=>{l.globalAlpha=Math.max(.35,g),l.fillStyle=m,l.beginPath(),l.moveTo(v,20),l.lineTo(v+5,28),l.lineTo(v-5,28),l.fill()});for(const u of this.w.places)this.known.has(u.id)&&Math.hypot(u.x-t.pos.x,u.z-t.pos.z)<700&&f(u.x,u.z,"#f0dba4");n&&f(n[0],n[1],"#ffb43c"),this.pin&&f(this.pin[0],this.pin[1],"#6ee7ff"),l.globalAlpha=1}player;drawMap(){const t=zt("#mapPage canvas"),e=t.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1);if(!e.width)return;t.width=e.width*n,t.height=e.height*n;const i=t.getContext("2d");i.scale(n,n),i.fillStyle="#26303a",i.fillRect(0,0,e.width,e.height);const s=Math.min(e.width,e.height)/4096*this.mz,a=e.width/2-this.mx*s,o=e.height/2-this.my*s,l=f=>a+f*s,c=f=>o+f*s;i.imageSmoothingQuality="high",i.drawImage(this.base,l(-2048),c(-2048),4096*s,4096*s),i.drawImage(this.fogLayer(),l(-2048),c(-2048),4096*s,4096*s),i.textAlign="center";for(const f of this.w.places)this.known.has(f.id)&&(i.beginPath(),i.arc(l(f.x),c(f.z),5,0,7),i.fillStyle="#f0dba4",i.strokeStyle="#1b2226",i.lineWidth=2,i.stroke(),i.fill(),i.font='13px "Hiragino Sans","Noto Sans JP",sans-serif',i.lineWidth=4,i.lineJoin="round",i.strokeText(f.name,l(f.x),c(f.z)-11),i.fillText(f.name,l(f.x),c(f.z)-11));this.pin&&(i.beginPath(),i.arc(l(this.pin[0]),c(this.pin[1]),6,0,7),i.fillStyle="#6ee7ff",i.stroke(),i.fill());const h=this.player;h&&this.arrow(i,l(h.pos.x),c(h.pos.z),Math.PI-h.yaw,12),zt("#mapPage p").textContent=`踏破率 ${(this.fog.rate*100).toFixed(1)}%　タップで目印`,this.toW=(f,u)=>[(f-e.left-a)/s,(u-e.top-o)/s],this.mS=s}toW=()=>[0,0];mS=1;bindMap(){const t=zt("#mapPage canvas");if(t.dataset.b)return;t.dataset.b="1";const e=new Map;let n=0;t.addEventListener("pointerdown",s=>{try{t.setPointerCapture(s.pointerId)}catch{}e.set(s.pointerId,[s.clientX,s.clientY]),e.size===1&&(n=0)}),t.addEventListener("pointermove",s=>{const a=e.get(s.pointerId);if(a){if(e.size===2){const o=[...e].find(([h])=>h!==s.pointerId)[1],l=Math.hypot(a[0]-o[0],a[1]-o[1]),c=Math.hypot(s.clientX-o[0],s.clientY-o[1]);l>5&&(this.mz=bt(this.mz*c/l,1,9)),n=99}else n+=Math.abs(s.clientX-a[0])+Math.abs(s.clientY-a[1]),this.mx=bt(this.mx-(s.clientX-a[0])/this.mS,-2048,2048),this.my=bt(this.my-(s.clientY-a[1])/this.mS,-2048,2048);a[0]=s.clientX,a[1]=s.clientY,this.drawMap()}});const i=s=>{if(e.delete(s.pointerId)&&n<9&&s.type==="pointerup"){const a=this.toW(s.clientX,s.clientY);this.pin=this.pin&&Math.hypot(this.pin[0]-a[0],this.pin[1]-a[1])*this.mS<18?void 0:a,this.h.sound("ui"),this.drawMap()}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{this.mz=bt(this.mz*(1-s.deltaY*.0012),1,9),this.drawMap()},{passive:!0})}counts=()=>({crystals:0,chests:[0,0],places:[0,0],play:0});open(t){this.paused||(this.paused=!0,this.release(),this.h.pause(!0),this.player&&(this.mz=2.2,this.mx=this.player.pos.x,this.my=this.player.pos.z)),this.tab=t,zt("#menu").hidden=!1,document.querySelectorAll(".tab").forEach(n=>n.classList.toggle("on",n.dataset.t===t)),zt("#mapPage").hidden=t!=="map";const e=zt("#page");e.hidden=t==="map",e.scrollTop=0,t==="map"?(this.bindMap(),this.drawMap()):t==="status"?this.status(e):t==="save"?this.saves(e):this.sets(e)}close(){zt("#menu").hidden=!0,this.paused=!1,this.release(),this.h.pause(!1)}row(t,e,n,i){const s=document.createElement("div");s.className="row";const a=document.createElement("div");if(a.textContent=e,n){const o=document.createElement("small");o.textContent=n,a.append(o)}return s.append(a),i&&s.append(i),t.append(s),s}txt(t){const e=document.createElement("b");return e.textContent=t,e.style.whiteSpace="nowrap",e}status(t){t.innerHTML="";const e=this.player,n=this.counts();this.row(t,"体力","",this.txt(`${Math.ceil(e.hp)} / ${e.maxHp}`));for(const[i,s,a]of this.extra())this.row(t,i,s,this.txt(a));this.row(t,"スタミナ上限","風晶石に触れるごとに 10 増える",this.txt(`${e.maxSt}`)),this.row(t,"風晶石","各地の高みや洞に浮かぶ緑の石",this.txt(`${n.crystals} 個`)),this.row(t,"宝箱","",this.txt(`${n.chests[0]} / ${n.chests[1]}`)),this.row(t,"訪れた場所","",this.txt(`${n.places[0]} / ${n.places[1]}`)),this.row(t,"地図の踏破率","",this.txt(`${(this.fog.rate*100).toFixed(1)}%`)),this.row(t,"冒険時間","",this.txt(`${Math.floor(n.play/3600)}時間${Math.floor(n.play/60%60)}分`))}button(t,e,n=!1){const i=document.createElement("button");return i.className="btn"+(n?" main":""),i.textContent=t,i.style.minWidth="104px",i.onclick=()=>{this.h.sound("ui"),e()},i}saves(t){t.innerHTML="";const e=n=>{const i=this.h.slot(n);return i?new Date(i.at).toLocaleString("ja-JP",{dateStyle:"short",timeStyle:"short"}):"記録なし"};for(const n of["manual","auto"]){const i=document.createElement("div");i.className="btns",i.style.flexWrap="nowrap";const s=this.button("読み込む",()=>{this.close(),this.h.onLoad(n)});s.disabled=!this.h.slot(n),n==="manual"&&i.append(this.button("記録する",()=>{this.toastSave(this.h.onSave()),this.saves(t)},!0)),i.append(s),this.row(t,n==="manual"?"手動の記録":"自動の記録",e(n)+(n==="auto"?"（1分ごとと、発見や宝箱のたびに保存）":""),i)}this.row(t,"動けなくなったとき","最後に立っていた安全な場所へ戻ります。持ち物や記録はそのままです",this.button("復帰する",()=>{this.close(),this.h.rescue()})),this.row(t,"オフライン",as.text(),this.txt(as.ready?"使えます":"－")),this.transfer(t),this.row(t,"タイトルへ戻る","自動の記録に保存してから戻ります",this.button("戻る",()=>{this.close(),this.h.onTitle()}))}transfer(t){const e=document.createElement("textarea"),n=document.createElement("div");n.className="btns",e.id="saveCode",e.rows=2,e.placeholder="引き継ぎコード",e.setAttribute("aria-label","引き継ぎコード"),e.spellcheck=!1,e.addEventListener("keydown",o=>o.stopPropagation());let i=!1;const s=!!(this.h.slot("manual")||this.h.slot("auto")),a=this.button("取り込む",()=>{const o=pm(e.value);if(!o){this.toast(e.value.trim()?"コードが正しくありません。全体を貼り付けてください":"先にコードを貼り付けてください");return}if(s&&!i){i=!0,a.textContent="置き換える",this.toast("いまの記録は消えます。よければもう一度押してください");return}if(!_o("manual",{...o,at:Date.now()})){this.toastSave(!1);return}this.close(),this.h.onLoad("manual")});n.append(this.button("書き出す",()=>{this.h.onSave();const o=this.h.slot("manual");if(!o){this.toastSave(!1);return}e.value=dm(o),e.focus(),e.select();const l=()=>this.toast("コードを長押しして、すべてコピーしてください");try{navigator.clipboard.writeText(e.value).then(()=>this.toast("引き継ぎコードをコピーしました"),l)}catch{l()}}),a),this.row(t,"記録の引き継ぎ","「書き出す」でコードをコピーし、移す先のこの画面に貼り付けて「取り込む」を押します",n),t.append(e)}toastSave(t){this.toast(t?"記録しました":"記録できませんでした（保存領域が使えません）")}seg(t,e,n){const i=document.createElement("div");i.className="seg";for(const[s,a]of t){const o=document.createElement("button");o.textContent=s,o.className=a===e?"on":"",o.onclick=()=>{this.h.sound("ui"),n(a),Es(this.h.settings),this.h.onSettings(),this.layout();const l=zt("#page").scrollTop;this.sets(zt("#page")),zt("#page").scrollTop=l},i.append(o)}return i}range(t,e,n,i,s,a){const o=document.createElement("input");return o.type="range",o.min=String(t),o.max=String(e),o.step=String(n),o.value=String(i),o.setAttribute("aria-label",s),o.oninput=()=>{a(+o.value),this.h.onSettings(),this.layout()},o.onchange=()=>Es(this.h.settings),o}sets(t){t.innerHTML="";const e=this.h.settings,n=[["入",!0],["切",!1]];this.row(t,"画質",`いまの画質：${this.h.tierName()}。自動は処理速度を見て切り替えます`,this.seg([["自動","auto"],["省電力","low"],["標準","mid"],["高","high"]],e.tier,i=>e.tier=i)),this.row(t,"フレームレート","30は電池と発熱を抑えます",this.seg([["30",30],["60",60]],e.fps,i=>e.fps=i)),this.row(t,"カメラの速さ","",this.range(.3,2.5,.05,e.sens,"カメラの速さ",i=>e.sens=i)),this.row(t,"カメラの上下を反転","",this.seg(n,e.invert,i=>e.invert=i)),this.row(t,"カメラの自動追従","走ると進む方向へゆっくり向きます。片手で遊ぶときに便利です",this.seg(n,e.autoCam,i=>e.autoCam=i)),this.row(t,"スティックで自動ダッシュ","円の外まで倒し続けるとダッシュします",this.seg(n,e.autoDash,i=>e.autoDash=i)),this.row(t,"左右を入れ替える","左利き向けの配置",this.seg(n,e.mirror,i=>{e.mirror=i,e.layout={}})),this.row(t,"ボタンの大きさ","",this.range(.75,1.35,.05,e.btn,"ボタンの大きさ",i=>e.btn=i)),this.row(t,"ボタンの配置","指で動かして好きな位置に置けます",this.button("編集する",()=>this.edit(!0))),this.row(t,"音量","",this.range(0,1,.05,e.vol,"音量",i=>e.vol=i)),this.row(t,"描画の状態",this.h.stats())}}const ts={clear:{n:"晴れ",cover:0,gloom:0,fog:1,rain:0,wind:1,len:[200,380],next:[["cloud",.75],["fog",.25]]},cloud:{n:"くもり",cover:.17,gloom:.45,fog:2,rain:0,wind:1.35,len:[70,150],next:[["rain",.5],["clear",.3],["storm",.2]]},rain:{n:"雨",cover:.33,gloom:.8,fog:9,rain:.7,wind:1.3,len:[110,220],next:[["cloud",.6],["storm",.25],["fog",.15]]},storm:{n:"雷雨",cover:.4,gloom:1,fog:12,rain:1,wind:2.1,len:[80,150],next:[["rain",.65],["cloud",.35]]},fog:{n:"霧",cover:.08,gloom:.5,fog:95,rain:0,wind:.5,len:[80,150],next:[["clear",.7],["cloud",.3]]}},yr=420;class $m{kind="clear";left=260;cover=0;gloom=0;fog=1;rain=0;wind=1;wet=0;snow=0;flash=0;hold=!1;temp=18;chill=0;strike=6;onChange=()=>{};onBolt=()=>{};set(t,e=!1){const n=this.kind;this.kind=t;const[i,s]=ts[t].len;if(this.left=i+Math.random()*(s-i),this.strike=4+Math.random()*5,e){const a=ts[t];this.cover=a.cover,this.gloom=a.gloom,this.fog=a.fog,this.rain=a.rain,this.wind=a.wind,this.wet=a.rain?1:0}n!==t&&this.onChange(t)}save(){return{k:this.kind,t:Math.round(this.left),wet:+this.wet.toFixed(2)}}load(t){this.chill=0,this.set(t&&ts[t.k]?t.k:"clear",!0),this.left=t&&Number.isFinite(t.t)?bt(t.t,20,400):260,this.wet=t&&Number.isFinite(t.wet)?bt(t.wet):0}update(t,e,n){if(!this.hold&&(this.left-=t)<=0){let o=Math.random();const l=ts[this.kind].next;for(const[c,h]of l)if((o-=h)<=0){this.set(c);break}this.left<=0&&this.set(l[0][0])}const i=ts[this.kind],s=.16;this.cover=qt(this.cover,i.cover,s,t),this.gloom=qt(this.gloom,i.gloom,s,t),this.fog=qt(this.fog,i.fog,.1,t),this.wind=qt(this.wind,i.wind,s,t);const a=i.rain*se(.45,.72,this.gloom);this.rain=qt(this.rain,a,.5,t),this.rain<.01&&(this.rain=0),this.wet=this.rain>.1?Math.min(1,this.wet+this.rain*t/14):Math.max(0,this.wet-t/55),this.snow=this.rain>.1?Math.min(1,this.snow+this.rain*t/60):Math.max(0,this.snow-t/240),this.flash*=Math.exp(-7*t),this.kind==="storm"&&this.rain>.5&&(this.strike-=t)<0&&(this.strike=8+Math.random()*10,this.onBolt()),this.temp=21-e*.031-n*6-this.gloom*3-this.rain*4}cold(t,e){const n=e?1:se(0,-9,this.temp);return this.chill=bt(this.chill+(e||this.temp>0?-t/6:n*t/40)),this.chill>=1}slick(t,e){return e?0:this.wet*se(yr+30,yr-30,t)}label(t){return this.rain>.1&&t>yr?this.kind==="storm"?"吹雪":"雪":ts[this.kind].n}}const jm=42,rc=120,He=R;function ac(r,t){const e={p:[],n:[],d:[],u:[],ix:[]},n=Tr(r*100+7),i=[],s=(f,u,d)=>{const m=e.p.length/3;f.forEach((v,g)=>{const p=new He().subVectors(f[Math.min(g+1,f.length-1)],f[Math.max(g-1,0)]).normalize(),x=new He(0,0,1).cross(p);x.lengthSq()<.01&&x.set(1,0,0),x.normalize();const y=new He().crossVectors(p,x);for(let _=0;_<=d;_++){const T=_/d*6.28318,w=x.clone().multiplyScalar(Math.cos(T)).addScaledVector(y,Math.sin(T));e.p.push(v.x+w.x*u[g],v.y+w.y*u[g],v.z+w.z*u[g]),e.n.push(w.x,w.y,w.z),e.d.push(0,Math.min(1,Math.max(0,v.y-1)/9),.75,0),e.u.push(_/d*Math.max(1,Math.round(u[0]*4)),v.y*.5)}});for(let v=0;v<f.length-1;v++)for(let g=0;g<d;g++){const p=m+v*(d+1)+g;e.ix.push(p,p+d+1,p+1,p+1,p+d+1,p+d+2)}},a=(f,u,d,m,v)=>{const g=[f.clone()],p=[m],x=v===0?7:4,y=u.clone(),_=[];for(let w=1;w<=x;w++)y.x+=(n()-.5)*.3,y.z+=(n()-.5)*.3,y.y+=(v?.09:0)+(n()-.5)*.1,y.normalize(),g.push(g[w-1].clone().addScaledVector(y,d/x)),p.push(m*(1-w/x*(v?.75:.6))),_.push([g[w],y.clone(),p[w]]);v===0&&(p[0]*=1.7),(v<2||t===0)&&s(g,p,t===0?[9,5,3][v]:[5,3,3][v]),v<2?_.forEach(([w,S,C],b)=>{if(v===0&&b<2)return;const M=v===0?b===x-1?4:3:(b===x-1,2);for(let P=0;P<M;P++){const U=P*(6.283/M)+b*2.4+n(),k=v===0?.25+.5*(b/x)+(b===x-1?.5:0):.25+n()*.4,O=new He(Math.cos(U),k,Math.sin(U)).addScaledVector(S,.45).normalize();a(w,O,d*(v===0?.52*(1.1-b/x*.45):.55)*(.8+n()*.4),C*.55,v+1)}}):_.forEach(([w,S],C)=>{C>=1&&i.push({c:w,dir:S,s:1})})};let o=new He(0,6,0),l=11;if(r===1){l=17,s([0,.05,.3,.7,1].map(u=>new He(Math.sin(u*3)*.12,u*l*.97,0)),[.52,.34,.24,.12,.02],t?5:8);const f=t?11:19;for(let u=0;u<f;u++){const d=u/(f-1),m=l*(.13+.83*d),v=3.9*(1-d)**.85*(.9+n()*.2)+.45,g=t?5:Math.round(8-3*d);for(let p=0;p<g;p++){const x=p/g*6.283+u*1.9+n()*.4,y=new He(Math.cos(x),-.24+.55*d,Math.sin(x)).normalize();c(new He(0,m,0),y,v*(.85+n()*.3),v*(t?.95:.62),1,.35,t===0?2:1)}}o.set(0,7,0)}else r===0?(a(new He,new He(.05,1,0),7.6,.42,0),o.set(0,6.6,0)):(a(new He,new He(.06,1,.03),9.4,.2,0),o.set(0,7.5,0));function c(f,u,d,m,v,g,p){const x=new He(-u.z,0,u.x).normalize();r!==1&&x.applyAxisAngle(u,(n()-.5)*2.6);const y=new He().crossVectors(x,u).normalize();y.y<0&&y.negate();const _=e.p.length/3;f.clone().sub(o).length();for(let T=0;T<=p;T++)for(const w of[-1,1]){const S=T/p,C=f.clone().addScaledVector(u,d*S).addScaledVector(x,w*m*.5);C.y-=g*S*S*d*.35;const b=C.clone().sub(o);b.y*=r===1?.25:.8;const M=(r===1?new He(C.x,.9,C.z):b.clone().addScaledVector(y,.6)).normalize();e.p.push(C.x,C.y,C.z),e.n.push(M.x,M.y,M.z);const P=r===1?.25+.75*S:Math.min(1,.3+(b.length()/4.6)**1.5*.7)*(C.y>o.y?1:.8);e.d.push(1,Math.min(1,C.y/10)*(.4+.6*S),P,v),e.u.push((v+.5+w*.49)/3,.02+S*.96)}for(let T=0;T<p;T++){const w=_+T*2;e.ix.push(w,w+1,w+2,w+1,w+3,w+2)}}if(r!==1){const f=t?4:1,u=(r===0?2.15:1.5)*(t?1.95:1);for(let d=0;d<i.length;d+=f){const m=i[d],v=n()*6.283,g=m.dir.clone().add(new He(Math.cos(v)*.9,n()*.7-(r===2?.75:.25),Math.sin(v)*.9)).normalize();c(m.c.clone().addScaledVector(g,-.35*u),g,u*(.85+n()*.4),u*(.9+n()*.3),r,r===2?.6:.15,1)}}const h=new he;return h.setAttribute("position",new Dt(e.p,3)),h.setAttribute("normal",new Dt(e.n,3)),h.setAttribute("aD",new Dt(e.d,4)),h.setAttribute("uv",new Dt(e.u,2)),h.setIndex(e.ix),h}const oc=In+`in vec4 aD,aI,aJ;uniform vec2 uFade;out vec3 vW,vN;out vec4 vD;out vec2 vU;out float vF;flat out float vR;
void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 p=R*(position*vec3(aI.w,aI.w*aJ.z,aI.w));float ph=dot(aI.xz,vec2(.13,.17));float g=vn(aI.xz*.03-uWind.xy*uTime*.5);p.xz+=uWind.xy*uWind.z*aD.y*aD.y*(.10+.35*g+.10*sin(uTime*1.5+ph))*aI.w;
 if(aD.x>.5)p+=(vec3(sin(uTime*3.1+position.x*2.+ph),sin(uTime*2.7+position.z*2.),cos(uTime*3.3+position.y*2.))*.035*uWind.z*(.4+g));
 vW=p+aI.xyz;vN=R*normal;vD=aD;vU=uv;vR=aJ.y;float d=distance(aI.xyz,uCam);vF=smoothstep(uFade.x-6.,uFade.x,d)*(1.-smoothstep(uFade.y-6.,uFade.y,d));if(uFade.x<=0.)vF=1.-smoothstep(uFade.y-6.,uFade.y,d);
 #ifdef SHADOW
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
 #else
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);
 #endif
}`,Xc="vec3 leafVar(vec3 a,float r,float k){vec3 v=k>.5&&k<1.5?mix(vec3(.75,.95,.95),vec3(1.05,1.05,.8),r):mix(vec3(.78,.92,.75),vec3(1.28,1.08,.72),r*r);return a*v;}",Km=gi+Xc+`in vec3 vW,vN;in vec4 vD;in vec2 vU;in float vF;flat in float vR;uniform sampler2D uLeaf;
void main(){if(vF<.999&&h21(gl_FragCoord.xy+.5)>vF)discard;vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);if(vD.x>.5){vec4 t=texture(uLeaf,vU);float w=fwidth(t.a);if(t.a<.42)discard;vec3 a=leafVar(t.rgb,vR,vD.w)*.9;if(!gl_FrontFacing)a*=.92;gl_FragColor=vec4(fog(lit(a,N,V,.8,0.,vD.z,vW,.75),vW),1.);}
 else{vec3 a=texture(uAlb,vec3(vU,6.)).rgb;vec4 n=texture(uNrm,vec3(vU,6.));if(uPlayer.w>-9.&&vR>=0.){}vec3 T=normalize(cross(vec3(0,1,0),N));N=normalize(N+T*(n.r*2.-1.)*.8+vec3(0,1,0)*(n.g*2.-1.)*.4);if(vD.w<-.5){a=mix(vec3(.62,.60,.55),vec3(.07,.06,.055),smoothstep(.52,.72,vn(vec2(vU.x*3.,vU.y*9.))));}gl_FragColor=vec4(fog(lit(a,N,V,.9,0.,vD.z*(.4+.6*n.b),vW,0.),vW),1.);}}`;class Zm{constructor(t,e){this.d=t;const n=6.4,i=Math.floor(4096/n);for(let s=0;s<i;s++)for(let a=0;a<i;a++){const o=(a+.15+Jt(a,s,1)*.7)*n-2048,l=(s+.15+Jt(a,s,2)*.7)*n-2048,c=t.mask(o,l,0),h=c<.05&&t.mask(o,l,1)<.05&&t.mask(o,l,3)<.05&&Math.hypot(o+40,(l-560)*.8)>170,f=t.height(o,l);if(Jt(a,s,3)>(h?.012:c*.42)||f<8||f>380||t.water(o,l)>-1e8||t.normal(o,l)[1]<.8||Object.values(t.w.sites).some(_=>Math.hypot(_[0]-o,_[2]-l)<24))continue;const d=f>170?.92:f>105?.5:o<-900?.35:.1,m=Jt(a,s,4),v=m<d?1:m<d+(1-d)*.3?2:0,g=(.72+Jt(a,s,5)*.6)*(h?1.15:1)*(o<-700?1.25:1),p={x:o,y:f-.15,z:l,s:g,yaw:Jt(a,s,6)*6.283,k:v,r:(v===0?.45:v===1?.36:.22)*g};this.list.push(p);const x=(Math.floor(o/64)+32)*64+Math.floor(l/64)+32;(this.tiles.get(x)??this.tiles.set(x,[]).get(x)).push(p);const y=(Math.floor(o/8)+256)*512+Math.floor(l/8)+256;(this.grid.get(y)??this.grid.set(y,[]).get(y)).push(p)}for(let s=0;s<3;s++)for(let a=0;a<2;a++){const o=ac(s,a),l=new Li;l.index=o.index;for(const m in o.attributes)l.setAttribute(m,o.attributes[m]);if(s===2){const m=o.getAttribute("aD");for(let v=0;v<m.count;v++)m.getX(v)<.5&&m.setW(v,-1)}const c=a?1400:220,h=new Pn(new Float32Array(c*4),4),f=new Pn(new Float32Array(c*4),4);h.setUsage(Ye),f.setUsage(Ye),l.setAttribute("aI",h),l.setAttribute("aJ",f);const u=new ee({side:ge,uniforms:Te({uFade:{value:new ne}}),vertexShader:oc,fragmentShader:be+Km}),d=new ae(l,u);d.frustumCulled=!1,this.group.add(d),this.lods.push({mesh:d,geo:l,a:h,b:f,k:s,l:a,mat:u}),d.userData.depth=new ee({side:ge,uniforms:u.uniforms,vertexShader:`#define SHADOW
`+oc,fragmentShader:"uniform sampler2D uLeaf;in vec4 vD;in vec2 vU;void main(){if(vD.x>.5&&texture(uLeaf,vU).a<.4)discard;gl_FragColor=vec4(1.);}"}),this.casters.push(d)}this.bake(e),this.impostors()}d;group=new Oe;casters=[];list=[];tiles=new Map;lod=1;lods=[];lx=1e9;lz=1e9;grid=new Map;impMat;atlas;atlasN;bake(t){const n=()=>new ln(768,768,{generateMipmaps:!0,minFilter:Mn});this.atlas=n(),this.atlasN=n();const i=new Ur(-10,10,10,-10,0,80),s=new Sr,a=t.getClearColor(new Ft).clone(),o=t.getClearAlpha(),l=c=>new ee({side:ge,uniforms:Te(),vertexShader:"in vec4 aD;out vec3 vN;out vec4 vD;out vec2 vU;void main(){vN=normal;vD=aD;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:be+gi+`in vec3 vN;in vec4 vD;in vec2 vU;uniform sampler2D uLeaf;void main(){vec3 a;if(vD.x>.5){vec4 t=texture(uLeaf,vU);if(t.a<.4)discard;a=t.rgb*.9;}else a=vD.w<-.5?vec3(.45):texture(uAlb,vec3(vU,6.)).rgb;gl_FragColor=${c?"vec4(normalize(vN)*.5+.5,1.)":"vec4(sqrt(a*mix(.55,1.,vD.z)),1.)"};}`});for(const[c,h]of[[this.atlas,!1],[this.atlasN,!0]]){const f=l(h);t.setRenderTarget(c),t.setClearColor(h?8454016:2898460,0),t.clear(),c.scissorTest=!0;for(let u=0;u<3;u++)for(let d=0;d<3;d++){const m=new ae(ac(u,0),f);m.frustumCulled=!1,s.add(m);const v=d*35*Math.PI/180;i.position.set(0,8.6+Math.sin(v)*40,Math.cos(v)*40),i.lookAt(0,8.6,0),i.updateMatrixWorld(),c.viewport.set(u*256,d*256,256,256),c.scissor.set(u*256,d*256,256,256),t.setRenderTarget(c),t.autoClear=!1,t.render(s,i),s.remove(m),m.geometry.dispose()}c.scissorTest=!1,c.viewport.set(0,0,256*3,256*3)}t.setRenderTarget(null),t.setClearColor(a,o)}impostors(){this.impMat=new ee({side:ge,uniforms:Te({uA:{value:this.atlas.texture},uN:{value:this.atlasN.texture},uD:{value:rc}}),vertexShader:In+`in vec4 aI,aJ;uniform float uD;out vec3 vW,vX,vZ;out vec2 vU;out float vE,vF;flat out float vR,vK;
      void main(){vec3 c=aI.xyz+vec3(0,8.6*aI.w*aJ.z,0);vec3 v=uCam-c;float d=length(v);v/=d;vec3 x=normalize(vec3(v.z,0,-v.x));vec3 y=cross(v,x);float s=10.*aI.w;vec3 p=c+x*position.x*s+y*position.y*s*aJ.z;vW=p;vX=x;vZ=normalize(vec3(v.x,0,v.z));float fl=fract(aJ.y*7.)>.5?-1.:1.;vX*=fl;vU=vec2((aJ.w+.5+position.x*.496*fl)/3.,.5+position.y*.496);vE=clamp(asin(clamp(v.y,0.,1.))*57.3/35.,0.,2.);vF=smoothstep(uD-6.,uD,d);vR=aJ.y;vK=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(vF<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:be+Xc+`in vec3 vW,vX,vZ;in vec2 vU;in float vE,vF;flat in float vR,vK;uniform sampler2D uA,uN;
      void main(){if(vF<.999&&h21(gl_FragCoord.xy+9.5)>vF)discard;float e=floor(vE+h21(gl_FragCoord.xy)*.7+.15);e=min(e,2.);vec2 u=vec2(vU.x,(e+vU.y)/3.);vec4 t=texture(uA,u);if(t.a<.35)discard;vec3 a=t.rgb/max(t.a,.5);a=leafVar(a*a,vR,vK);vec3 n=texture(uN,u).rgb/max(t.a,.5)*2.-1.;vec3 N=normalize(vX*n.x+vec3(0,1,0)*n.y+vZ*n.z);vec3 V=normalize(uCam-vW);gl_FragColor=vec4(fog(lit(a,N,V,.75,0.,.9,vW,.5),vW),1.);}`});const t=new Map;for(const e of this.list){const n=(Math.floor(e.x/512)+4)*16+Math.floor(e.z/512)+4;(t.get(n)??t.set(n,[]).get(n)).push(e)}for(const e of t.values()){const n=new Li;n.setAttribute("position",new Dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);const i=new Float32Array(e.length*4),s=new Float32Array(e.length*4),a=new Ln;e.forEach((o,l)=>{this.put(i,s,l,o),a.expandByPoint(new He(o.x,o.y,o.z))}),a.expandByScalar(24),n.setAttribute("aI",new Pn(i,4)),n.setAttribute("aJ",new Pn(s,4)),n.instanceCount=e.length,n.boundingBox=a,n.boundingSphere=a.getBoundingSphere(new On),this.group.add(new ae(n,this.impMat))}}put(t,e,n,i){t[n*4]=i.x,t[n*4+1]=i.y,t[n*4+2]=i.z,t[n*4+3]=i.s,e[n*4]=i.yaw,e[n*4+1]=Jt(i.x*10,i.z*10),e[n*4+2]=.9+Jt(i.x*7,i.z*9)*.25,e[n*4+3]=i.k}update(t,e=!1){const n=jm*this.lod,i=rc*this.lod;this.impMat.uniforms.uD.value=i;for(const o of this.lods)o.mat.uniforms.uFade.value.set(o.l?n:0,o.l?i+4:n+4);if(!e&&Math.hypot(t.x-this.lx,t.z-this.lz)<5)return;this.lx=t.x,this.lz=t.z;const s=this.lods.map(()=>0),a=i+14;for(let o=Math.floor((t.x-a)/64);o<=Math.floor((t.x+a)/64);o++)for(let l=Math.floor((t.z-a)/64);l<=Math.floor((t.z+a)/64);l++)for(const c of this.tiles.get((o+32)*64+l+32)??[]){const h=Math.hypot(c.x-t.x,c.z-t.z);if(!(h>a))for(let f=0;f<2;f++){if(f===0?h>n+12:h<n-40)continue;const u=c.k*2+f,d=this.lods[u];s[u]>=d.a.count||this.put(d.a.array,d.b.array,s[u]++,c)}}this.lods.forEach((o,l)=>{o.geo.instanceCount=s[l],o.mesh.visible=s[l]>0;for(const c of[o.a,o.b])c.clearUpdateRanges(),c.addUpdateRange(0,s[l]*4),c.needsUpdate=!0})}near(t,e,n){const i=Math.floor(t/8)+256,s=Math.floor(e/8)+256;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)for(const l of this.grid.get((i+a)*512+s+o)??[])n(l)}}const Jm=In+"in vec4 aF;out vec3 vW;out vec4 vF;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vF=aF;gl_Position=projectionMatrix*viewMatrix*w;}",Qm=be+`in vec3 vW;in vec4 vF;uniform sampler2DArray uNrm;
float hl(vec2 p){return texture(uHeightLo,(p+2052.)/4096.).r;}
vec2 wn(vec2 p,float t){vec2 a=vec2(vn(p*1.+t*.9),vn(p*1.+31.-t*.8)),b=vec2(vn(p*2.3-t*1.3+7.),vn(p*2.3+t*1.1+77.)),c=vec2(vn(p*5.7+t*2.1),vn(p*5.7-t*1.9+13.));return (a-.5)*.9+(b-.5)*.6+(c-.5)*.4;}
void main(){float gh=H(vW.xz);if(abs(vW.x)>2040.||abs(vW.z)>2040.)gh=-60.;float dep=vW.y-gh;if(dep<-.02||(vF.w>.5&&vF.w<1.5&&dep>5.))discard;vec3 vv=uCam-vW;float dist=length(vv);vec3 V=vv/dist;bool below=uCam.y<vW.y;
 float t=uTime;vec2 n;float foam=0.;if(vF.w>.5&&vF.w<1.5){float f1=fract(t*.45),f2=fract(t*.45+.5);vec2 q=vW.xz*.8;vec2 a=wn(q-vF.xy*f1*2.2,t*.4),b=wn(q+17.-vF.xy*f2*2.2,t*.4);n=mix(a,b,abs(f1*2.-1.))*1.1;float sp=length(vF.xy);foam=smoothstep(.62,.95,vn(vW.xz*1.7-vF.xy*t*.8)*.7+min(sp,3.)*.1)*smoothstep(1.2,2.6,sp)*.8;}
 else{float s=vF.w>1.5?.55:1.15;n=wn(vW.xz*s,t*.9)*.55+wn(vW.xz*mat2(.8,.6,-.6,.8)*s*2.7+5.,t*1.3)*.4*(1.-sat(dist/60.))+wn(vW.xz*s*.14+uWind.xy*t*.05,t*.35)*(vF.w>1.5?1.:.22);}
 if(uRain>.02&&dist<50.&&!below)n+=ripple(vW.xz*1.6)*uRain*1.1*(1.-dist/50.);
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
 vec4 o=vec4(fog(c,vW),al);if(vF.w>1.5&&dist>4000.)o.rgb=mix(o.rgb,skyCol(normalize(vec3(-V.x,.012,-V.z))),smoothstep(4000.,7600.,dist));gl_FragColor=o;}`;class tg{group=new Oe;falls=[];constructor(t){const e=new ee({uniforms:Te(),vertexShader:Jm,fragmentShader:Qm,transparent:!0,side:ge,depthWrite:!0}),n=(i,s,a,o)=>{const l=new he;l.setAttribute("position",new Dt(i,3)),l.setAttribute("aF",new Dt(s,4)),l.setIndex(a);const c=new ae(l,e);return c.renderOrder=o,this.group.add(c),c};{const i=[],s=[],a=[],l=[0,900,1300,1700,2100,2800,4200,7900];l.forEach(c=>{for(let h=0;h<72;h++){const f=h/72*6.28318;i.push(Math.cos(f)*c,0,Math.sin(f)*c),s.push(0,0,0,2)}});for(let c=1;c<l.length-1;c++)for(let h=0;h<72;h++){const f=c*72+h,u=c*72+(h+1)%72;a.push(f,u,f+72,u,u+72,f+72)}n(i,s,a,10).frustumCulled=!1}for(const i of t.w.lakes){const s=[i.x,i.level,i.z],a=[0,0,0,0],o=[];for(let l=0;l<64;l++){const c=l/64*6.28318;s.push(i.x+Math.cos(c)*i.rx*1.3,i.level,i.z+Math.sin(c)*i.rz*1.3),a.push(0,0,0,0),o.push(0,1+(l+1)%64,1+l)}n(s,a,o,11)}for(const i of t.w.rivers){const s=[],a=[],o=[],l=i.p.length;for(let c=0;c<l;c++){const h=i.p[Math.max(c-1,0)],f=i.p[Math.min(c+1,l-1)],u=i.p[c],d=Math.hypot(f[0]-h[0],f[1]-h[1])||1,m=(f[0]-h[0])/d,v=(f[1]-h[1])/d,g=u[3]+3.5,p=1.3+Math.min(Math.max(0,(h[2]-f[2])/d)*14,2.2);for(let x=-2;x<=2;x++)s.push(u[0]-v*g*x/2,u[2]+(i.fall<0&&c<4?-.02:.03),u[1]+m*g*x/2),a.push(m*p,v*p,Math.abs(x)/2,1);if(c<l-1&&c!==i.fall-1)for(let x=0;x<4;x++){const y=c*5+x;o.push(y,y+1,y+5,y+1,y+6,y+5)}}if(n(s,a,o,12),i.fall>0){const c=i.p[i.fall-1],h=i.p[i.fall],f=i.p[i.fall-4],u=Math.hypot(c[0]-f[0],c[1]-f[1]);this.falls.push({x:c[0],z:c[1],y0:c[2],y1:h[2],w:c[3]*.62,dx:(c[0]-f[0])/u,dz:(c[1]-f[1])/u})}}for(const i of this.falls)this.waterfall(i,t)}waterfall(t,e){let n=0;for(;n<26&&e.height(t.x+t.dx*n,t.z+t.dz*n)>t.y0-6;)n+=.5;const i=[],s=[],a=[],o=14,l=26;for(let x=0;x<=l;x++)for(let y=0;y<=o;y++){const _=x/l,T=t.y0+.05-(t.y0-t.y1)*Math.max(0,_*1.08-.08)**1.25,w=-3+(n+3.2)*Math.min(1,_*6)+Math.sqrt(_)*3.4,S=y/o*2-1,C=t.w*(1+.28*_)*S,b=(1-S*S)*.9;i.push(t.x+t.dx*(w+b)-t.dz*C,T,t.z+t.dz*(w+b)+t.dx*C),s.push(S,_)}for(let x=0;x<l;x++)for(let y=0;y<o;y++){const _=x*(o+1)+y;a.push(_,_+1,_+o+1,_+1,_+o+2,_+o+1)}const c=new he;c.setAttribute("position",new Dt(i,3)),c.setAttribute("uv",new Dt(s,2)),c.setIndex(a);const h=new ae(c,new ee({uniforms:Te(),transparent:!0,side:ge,depthWrite:!1,vertexShader:"out vec3 vW;out vec2 vU;void main(){vW=position;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:be+"in vec3 vW;in vec2 vU;void main(){float y=pow(vU.y,.62);vec2 q=vec2(vU.x*7.,y*7.-uTime*1.05);float a=vn(q*vec2(1.6,.8))*.5+vn(q*vec2(4.,1.7)+3.)*.32+vn(q*vec2(11.,3.6))*.22;float ed=smoothstep(1.,.62,abs(vU.x)+(a-.5)*.7);float al=smoothstep(.28,.62,a+.22*(1.-vU.y))*ed;al=max(al,ed*.45);float sh=shadowAt(vW,vec3(0,1,0),1.);vec3 c=mix(vec3(.30,.42,.45),vec3(.92),smoothstep(.38,.75,a))*(uSunCol*sh*.5*(.45+.55*sat(uSun.y))+uAmbUp*.8+uAmbHor*.25);gl_FragColor=vec4(fog(c,vW),al*.93);}"}));h.renderOrder=13,this.group.add(h);const f=t.x+t.dx*(n+4),u=t.z+t.dz*(n+4),d=70,m=new Float32Array(d*3),v=new Float32Array(d*2);for(let x=0;x<d;x++){const y=Math.random()*2-1;m.set([f-t.dz*y*t.w*1.2+t.dx*Math.random()*5,t.y1,u+t.dx*y*t.w*1.2+t.dz*Math.random()*5],x*3),v.set([Math.random(),Math.random()],x*2)}const g=new he;g.setAttribute("position",new ie(m,3)),g.setAttribute("aS",new ie(v,2));const p=new Rc(g,new ee({uniforms:Te({uD:{value:new ne(t.dx,t.dz)},uPx:{value:900}}),transparent:!0,depthWrite:!1,vertexShader:In+"in vec2 aS;uniform vec2 uD;uniform float uPx;out float vA;out vec3 vW;out float vR;void main(){float t=fract(uTime*(.09+.1*aS.x)+aS.y);vec3 p=position;p.y+=t*(5.+11.*aS.x);p.xz+=uD*t*9.+vec2(sin(aS.y*40.),cos(aS.x*50.))*t*5.;vA=(1.-t)*smoothstep(0.,.12,t)*.16;vR=aS.x*6.;vW=p;vec4 m=viewMatrix*vec4(p,1.);vA*=smoothstep(1.,6.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(uPx*(3.+t*8.)/-m.z,420.);}",fragmentShader:be+"in float vA,vR;in vec3 vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=vA*(1.-r)*(.5+.9*vn(q*2.+vR+uTime*.2));vec3 c=(uSunCol*.42*shadowAt(vW,vec3(0,1,0),1.)+uAmbUp);gl_FragColor=vec4(fog(c,vW),a);}"}));p.renderOrder=14,p.frustumCulled=!1,this.group.add(p)}}class eg{constructor(t,e){this.d=t;const n=(u,d)=>{for(let m=-470;m>-640;m-=.5)if(t.height(u,m)>d)return m;return-541},i=62,s=n(i,t.height(i,n(i,80)+14)+3),a=t.height(i,s+5)+1.5,o=e.x-1,l=n(o,e.y1+5),c=Math.max(a,e.y1+2),h=(u,d,m)=>new R(u,d,m),f=[[h(i,a,s+3.5),2.5],[h(i+6,c,s-14),2.7],[h(98,c+1,s-34),3],[h(126,c+4.2,s-42),9.4],[h(140,c+4.2,s-40),8],[h(165,c+.6,l-30),2.9],[h(o-8,c,l-14),2.8],[h(o,e.y1+2.1,l+2.2),2.6]];for(let u=0;u<f.length-1;u++)this.segs.push({a:f[u][0],b:f[u+1][0],ra:f[u][1],rb:f[u+1][1]});this.mouths=[f[0][0],f[f.length-1][0]],this.room=h(133,c,s-41),this.segs.forEach((u,d)=>{at.uCaveA.value[d].set(u.a.x,u.a.y,u.a.z,u.ra),at.uCaveB.value[d].set(u.b.x,u.b.y,u.b.z,u.rb),this.bb.expandByPoint(u.a).expandByPoint(u.b)}),this.bb.expandByScalar(11),this.mouths.forEach((u,d)=>at.uMouth.value[d].set(u.x,u.y,u.z,1.6)),this.build()}d;segs=[];mouths=[];room;mesh;bb=new Ln;floor=0;inside(t){return this.bb.containsPoint(t)}sdf(t,e,n,i=!0){let s=1e9,a=0;for(const f of this.segs){const u=f.b.x-f.a.x,d=f.b.y-f.a.y,m=f.b.z-f.a.z,v=Math.max(0,Math.min(1,((t-f.a.x)*u+(e-f.a.y)*d+(n-f.a.z)*m)/(u*u+d*d+m*m))),g=f.ra+(f.rb-f.ra)*v,p=Math.hypot(t-f.a.x-u*v,e-f.a.y-d*v,n-f.a.z-m*v)-g,x=1.6,y=Math.max(0,Math.min(1,.5+.5*(s-p)/x));p<s&&(a=f.a.y+d*v-(g>4?g*.62:g*.66)),s=s*(1-y)+p*y-x*y*(1-y)}const o=Math.min(Math.hypot(t-this.mouths[0].x,e-this.mouths[0].y,n-this.mouths[0].z),Math.hypot(t-this.mouths[1].x,e-this.mouths[1].y,n-this.mouths[1].z));i&&s<3&&(s+=($l(t*.42,e*.42,n*.42,3,9)-.5)*2*se(2,7,o));const l=a-e+(i?($l(t*.5,0,n*.5,2,4)-.5)*.45:0),c=.7,h=Math.max(0,Math.min(1,.5+.5*(l-s)/c));return s*(1-h)+l*h+c*h*(1-h)}build(){const e=this.bb.min,n=Math.ceil((this.bb.max.x-e.x)/.75),i=Math.ceil((this.bb.max.y-e.y)/.75),s=Math.ceil((this.bb.max.z-e.z)/.75),a=new Float32Array(n*i*s),o=(v,g,p)=>(p*i+g)*n+v;for(let v=0;v<s;v++)for(let g=0;g<i;g++)for(let p=0;p<n;p++)a[o(p,g,v)]=this.sdf(e.x+p*.75,e.y+g*.75,e.z+v*.75);const l=new Int32Array(n*i*s).fill(-1),c=[],h=[],f=[],u=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let v=0;v<s-1;v++)for(let g=0;g<i-1;g++)for(let p=0;p<n-1;p++){const x=[0,1,2,3,4,5,6,7].map(O=>a[o(p+(O&1),g+(O>>1&1),v+(O>>2))]);let y=0;for(const O of x)O<0&&y++;if(y===0||y===8)continue;let _=0,T=0,w=0,S=0;for(const[O,G]of u)if(x[O]<0!=x[G]<0){const X=x[O]/(x[O]-x[G]);_+=(O&1)+((G&1)-(O&1))*X,T+=(O>>1&1)+((G>>1&1)-(O>>1&1))*X,w+=(O>>2)+((G>>2)-(O>>2))*X,S++}const C=e.x+(p+_/S)*.75,b=e.y+(g+T/S)*.75,M=e.z+(v+w/S)*.75,P=.3;l[o(p,g,v)]=c.length/3,c.push(C,b,M);const U=[this.sdf(C+P,b,M)-this.sdf(C-P,b,M),this.sdf(C,b+P,M)-this.sdf(C,b-P,M),this.sdf(C,b,M+P)-this.sdf(C,b,M-P)],k=-1/(Math.hypot(U[0],U[1],U[2])||1);h.push(U[0]*k,U[1]*k,U[2]*k)}const d=(v,g,p,x,y)=>{v<0||g<0||p<0||x<0||(y?f.push(v,g,p,v,p,x):f.push(v,p,g,v,x,p))};for(let v=1;v<s-1;v++)for(let g=1;g<i-1;g++)for(let p=1;p<n-1;p++){const x=a[o(p,g,v)]<0;x!==a[o(p+1,g,v)]<0&&d(l[o(p,g,v)],l[o(p,g-1,v)],l[o(p,g-1,v-1)],l[o(p,g,v-1)],x),x!==a[o(p,g+1,v)]<0&&d(l[o(p,g,v)],l[o(p,g,v-1)],l[o(p-1,g,v-1)],l[o(p-1,g,v)],x),x!==a[o(p,g,v+1)]<0&&d(l[o(p,g,v)],l[o(p-1,g,v)],l[o(p-1,g-1,v)],l[o(p,g-1,v)],x)}const m=new he;m.setAttribute("position",new Dt(c,3)),m.setAttribute("normal",new Dt(h,3)),m.setIndex(f),this.mesh=new ae(m,new ee({side:ge,uniforms:Te(),vertexShader:"out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:be+gi+"in vec3 vW,vN;void main(){if(vW.y>H(vW.xz)+.05)discard;vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.22,a,n,h);a*=mix(vec3(.75,.72,.70),vec3(1.05),vn(vW.xz*.2+vW.y*.3));float wet=smoothstep(.45,.8,vn(vW.xz*.15+30.));vec3 M=normalize(N+n*1.1);vec3 c=lit(a*mix(1.,.6,wet),M,normalize(uCam-vW),mix(.85,.3,wet),0.,.5+.5*h,vW,0.);gl_FragColor=vec4(fog(c,vW),1.);}"})),this.d}}const Je=14209732,Ti=13150344;class ng{constructor(t,e){this.d=t,this.water=new tg(t),this.group.add(this.water.group),this.cave=new eg(t,this.water.falls[0]),this.group.add(this.cave.mesh),this.trees=new Zm(t,e),this.group.add(this.trees.group),this.casters.push(...this.trees.casters),this.makeRocks(),this.makeSites(),this.col.seal()}d;group=new Oe;casters=[];col=new Ql;items=[];places=[];updrafts=[];lights=[];water;cave;trees;rocks=[];rgrid=new Map;flames=[];rockSets=[];rx=1e9;rz=1e9;hitClimb=!0;floes=[];makeRocks(){const t=this.d,e=13,n=Math.floor(4096/e);for(let i=0;i<n;i++)for(let s=0;s<n;s++){const a=(s+Jt(s,i,11))*e-2048,o=(i+Jt(s,i,12))*e-2048,l=t.height(a,o);if(l<-3||l>700)continue;const c=t.normal(a,o),h=1-c[1],f=1-t.normal(a,o,[0,1,0],9)[1],u=Math.hypot((a-150)/370,(o+110)/270),d=.02+.5*se(.05,.2,f)*(h<.3?1:.2)+(l<3?.12:0)+(u>.92&&u<1.12?.16:0)+.25*t.mask(a,o,3);if(Jt(s,i,13)>d||t.mask(a,o,1)>.05||h>.5||Object.values(t.w.sites).some(_=>Math.hypot(_[0]-a,_[2]-o)<26)||this.cave.mouths.some(_=>Math.hypot(_.x-a,_.z-o)<11))continue;const m=Jt(s,i,14),v=.25+m*m*m*3.4*(.4+se(.02,.2,f)),g={x:a,z:o,r:v,hy:v*(.6+Jt(s,i,15)*.4),y:l-v*.12,yaw:Jt(s,i,16)*6.28,g:Math.floor(Jt(s,i,17)*3)};this.rocks.push(g);const p=Math.floor(a/16)+128,x=Math.floor(o/16)+128,y=p*256+x;(this.rgrid.get(y)??this.rgrid.set(y,[]).get(y)).push(g)}for(let i=0;i<3;i++){const s=Hc(31+i*17),a=new Li;a.index=s.index,a.setAttribute("position",s.getAttribute("position")),a.setAttribute("normal",s.getAttribute("normal"));const o=new Pn(new Float32Array(400*8),4);o.setUsage(Ye);const l=new Su(o.array,8);l.setUsage(Ye),a.setAttribute("aI",new Er(l,4,0)),a.setAttribute("aJ",new Er(l,4,4));const c="in vec4 aI,aJ;out vec3 vW,vN;void main(){float c=cos(aJ.x),s=sin(aJ.x);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);vec3 S=vec3(aI.w,aJ.y,aI.w*.9);vW=R*(position*S)*aJ.z+aI.xyz;vN=normalize(R*(normal/S));gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",h=new ae(a,new ee({uniforms:Te(),vertexShader:c,fragmentShader:be+gi+"in vec3 vW,vN;void main(){vec3 N=normalize(vN);vec3 a,n;float h;triplanar(1.,vW,N,.38,a,n,h);float g=H(vW.xz);float ms=smoothstep(.45,.75,N.y*.6+vn(vW.xz*1.7)*.45)*smoothstep(420.,250.,vW.y)*smoothstep(1.5,5.,vW.y);a=mix(a,grassTint(vW.xz)*.75*(.5+h),ms*.85);float up=vW.y-g;a=mix(mix(grassTint(vW.xz)*.5,a,.35),a,smoothstep(-.05,.35,up));if(g<54.&&g>40.)a*=mix(.45,1.,smoothstep(52.05,52.4,vW.y));gl_FragColor=vec4(fog(lit(a,normalize(N+n*.8),normalize(uCam-vW),.85,0.,mix(.45,1.,smoothstep(-.1,.6,up))*(.5+.5*h),vW,0.),vW),1.);}"}));h.frustumCulled=!1,h.userData.depth=new ee({vertexShader:c,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.group.add(h),this.casters.push(h),this.rockSets.push({g:a,a:l,m:h})}}updateRocks(t){if(Math.hypot(t.x-this.rx,t.z-this.rz)<6)return;this.rx=t.x,this.rz=t.z;const e=[0,0,0],n=210;for(let i=Math.floor((t.x-n)/16);i<=(t.x+n)/16;i++)for(let s=Math.floor((t.z-n)/16);s<=(t.z+n)/16;s++)for(const a of this.rgrid.get((i+128)*256+s+128)??[]){const o=Math.hypot(a.x-t.x,a.z-t.z),l=45+a.r*95;if(o>l||e[a.g]>=400)continue;const c=this.rockSets[a.g].a.array,h=e[a.g]++*8;c[h]=a.x,c[h+1]=a.y,c[h+2]=a.z,c[h+3]=a.r,c[h+4]=a.yaw,c[h+5]=a.hy,c[h+6]=se(l,l*.85,o),c[h+7]=0}this.rockSets.forEach((i,s)=>{i.g.instanceCount=e[s],i.m.visible=e[s]>0,i.a.needsUpdate=!0})}makeSites(){const t=this.d,e=t.w.sites,n=()=>new Cn(this.col.all),i=(h,f,u)=>{const d=h.mesh();d.geometry.computeBoundingSphere(),this.group.add(d),this.casters.push(d),d.userData.far=Math.hypot(f,u)};{const[h,f,u]=e.ruins,d=n();for(let m=-3;m<=3;m++)for(let v=-3;v<=3;v++)Jt(m,v,3)>.13&&d.box(h+m*4,f-.12+Jt(m,v,4)*.12,u+v*4,3.9,.7,3.9,(Jt(m,v)-.5)*.05,{col:Je});for(let m=0;m<14;m++){const v=m/14*6.283,g=19,p=h+Math.cos(v)*g,x=u+Math.sin(v)*g,y=t.height(p,x),_=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][m];d.box(p,y+.35,x,2.5,1.1,2.5,v,{col:Je}),d.cyl(p,y+.9+_/2,x,.88,.74,_,{col:Je,flute:.07,sides:32,broken:_<9}),_===9&&d.box(p,y+10.2,x,2.3,.7,2.3,v,{col:Je});const T=[9,9,4.2,9,2.4,9,9,6.5,9,3.4,9,9,5.2,9][(m+1)%14];if(_===9&&T===9){const w=v+Math.PI/14,S=g*Math.cos(Math.PI/14);d.box(h+Math.cos(w)*S,y+11.1,u+Math.sin(w)*S,1.7,1.15,8.7,-w,{col:Je})}}d.box(h,f+.5,u,11,1,11,0,{col:Je}),d.box(h,f+1.4,u,9,.9,9,0,{col:Je}),d.box(h,f+9.5,u,6,15.6,6,0,{col:Je,wear:.16});for(let m=0;m<4;m++){const v=m*Math.PI/2+Math.PI/4;d.box(h+Math.cos(v)*4.2,f+8.6,u+Math.sin(v)*4.2,1.3,14,1.3,v,{col:Je})}d.box(h,f+17.6,u,8.2,.9,8.2,0,{col:Je,wear:.1});for(let m=0;m<4;m++){const v=m*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(v)*4.6,f+20.1,u+Math.sin(v)*4.6,.36,.3,4.2,{col:Je})}d.box(h,f+22.6,u,7.8,.7,7.8,0,{col:Je}),d.box(h,f+23.3,u,5,.8,5,0,{col:Je});for(let m=0;m<10;m++){const v=Jt(m,5)*6.28,g=8+Jt(m,6)*18,p=h+Math.cos(v)*g,x=u+Math.sin(v)*g;m<6?d.cyl(p,t.height(p,x)+.55,x,.78,.76,1.3+Jt(m,7)*2.4,{col:Je,rx:1.45,yaw:Jt(m,8)*6,flute:.07,sides:32}):d.box(p,t.height(p,x)+.35,x,1.8,1,1.4,v,{col:Je,rx:.25})}i(d,h,u),this.beacon("beacon_ruins",h,f+18.05,u,"風の石碑","「風を読む者よ、高みより翔べ。翼は風をはらみ、谷を越える。」"),this.place("ruins","風詠みの遺跡",h,u,60,"⛩")}{const[h,f,u]=e.camp,d=n();for(let v=0;v<9;v++){const g=v/9*6.283;d.box(h+Math.cos(g)*.85,f+.1,u+Math.sin(g)*.85,.42,.34,.3,-g,{col:10131088,solid:!1})}for(let v=0;v<5;v++)d.cyl(h+Math.cos(v*1.26)*.22,f+.28,u+Math.sin(v*1.26)*.22,.08,.05,.9,{col:6968904,layer:6,solid:!1,rx:.75,yaw:v*1.26+2});const m=(v,g,p,x)=>{const y=Math.cos(p),_=Math.sin(p),T=t.height(v,g),w=3.2,S=1.45,C=2.1,b=Math.atan2(S,C);for(const M of[-1,1]){const P=M*S/2;d.box(v+P*y,T+C/2,g-P*_,.05,Math.hypot(S,C)+.25,w,p,{col:x,layer:7,rz:M*b,solid:!1,wear:0})}for(const M of[-1,1])d.cyl(v+_*M*(w/2+.05),T+1.15,g+y*M*(w/2+.05),.05,.045,2.4,{layer:6,col:Ti,solid:!1});this.col.all.push({x:v,y:T+.8,z:g,hx:.9,hy:.8,hz:w/2,c:y,s:_,kind:0,climb:!1})};m(h-5,u-3.2,.9,10254926),m(h-4,u+4.6,2.3,5991792),d.cyl(h+2.2,f+.24,u+1.2,.26,.24,2,{layer:6,col:Ti,rx:1.5708,yaw:.5,solid:!1}),d.cyl(h+1,f+.24,u-2.4,.25,.24,1.8,{layer:6,col:Ti,rx:1.5708,yaw:1.9,solid:!1});for(let v=0;v<3;v++)d.box(h+4.6+v%2*.85,f+.38+(v===2?.72:0),u-3-v%2*.1,.75,.72,.75,v*.4,{layer:6,col:Ti});i(d,h,u),this.fire(h,f+.25,u,1),this.place("camp","旅人の野営地",h,u,34,"⛺"),this.updrafts.push({x:h,y:f,z:u,r:3,h:26}),this.items.push({id:"sign_camp",kind:"sign",pos:new R(h+2.2,f+.5,u+1.2),label:"旅人の手記",text:"「北の滝の裏には、光る石の眠る洞がある。崖沿いの西の入口からなら、濡れずに入れるはずだ。」"})}{const[h,f,u]=e.shrine,d=n();d.box(h,f,u,9,.7,9,.3,{col:12107178}),d.box(h,f+.6,u,6.6,.7,6.6,.3,{col:12107178});for(let m=0;m<4;m++){const v=.3+m*Math.PI/2+Math.PI/4;d.cyl(h+Math.cos(-v)*3.6,f+3.1,u+Math.sin(-v)*3.6,.42,.36,4.5,{col:12107178,sides:16})}d.box(h,f+5.7,u,7,.6,7,.3,{col:12107178}),d.box(h,f+6.3,u,5,.7,5,.3,{col:12107178}),d.box(h,f+6.95,u,3,.7,3,.3,{col:12107178}),d.box(h,f+1.4,u,1.4,1.1,1.4,.3,{col:12107178}),i(d,h,u),this.crystal("crystal_shrine",h,f+2.6,u),this.place("shrine","深緑の森の祠",h,u,40,"⛩")}{const[h,f,u]=e.stones,d=n();for(let m=0;m<9;m++){const v=m/9*6.283,g=h+Math.cos(v)*12,p=u+Math.sin(v)*12,x=3.6+Jt(m,1)*2.4;if(d.box(g,t.height(g,p)+x/2-.3,p,1.7,x,1,-v+Math.PI/2,{col:11184028,wear:.3,rx:(Jt(m,2)-.5)*.12}),m%3===0){const y=v+.35,_=h+Math.cos(y)*11.3,T=u+Math.sin(y)*11.3;d.box(_,t.height(_,T)+6.1,T,8.4,.9,1.2,-y+Math.PI/2,{col:11184028,wear:.25})}}i(d,h,u),this.place("stones","巨石の輪",h,u,40,"◎")}{const[h,f,u]=e.summit,d=n();for(let m=0;m<7;m++)d.box(h+4,f+.2+m*.42,u,1.7-m*.2,.44,1.5-m*.17,m*.7,{col:13158600,wear:.15});i(d,h,u),this.place("summit","白冠峰",h,u,60,"▲"),this.beacon("beacon_summit",h,f,u-3,"頂の石碑","「ここより見ゆるもの、すべて汝が歩める大地なり。」")}{const h=t.w.rivers[1].p,f=h.reduce((T,w)=>Math.hypot(w[0]-590,w[1]-122)<Math.hypot(T[0]-590,T[1]-122)?w:T),u=h.indexOf(f),d=h[u+1],m=Math.atan2(d[0]-f[0],d[1]-f[1]),v=Math.cos(m),g=Math.sin(m),p=n(),x=34,y=Math.max(t.height(f[0]+v*17,f[1]-g*17),t.height(f[0]-v*17,f[1]+g*17),f[2]+1.5)+.05,_=34;for(let T=0;T<_;T++){const w=((T+.5)/_-.5)*x,S=y+1.1*(1-(w/17)**2);p.box(f[0]+v*w,S,f[1]-g*w,.94,.16,3.2,m,{layer:6,col:Ti,rz:-2.2*w/289,wear:.02})}for(const T of[-1,1])for(let w=0;w<=8;w++){const S=(w/8-.5)*x,C=y+1.1*(1-(S/17)**2),b=f[0]+v*S+g*T*1.5,M=f[1]-g*S+v*T*1.5;if(p.cyl(b,C-.9,M,.13,.12,4,{layer:6,col:Ti,sides:10}),w<8){const P=S+x/16,U=y+1.1*(1-(P/17)**2);p.box(f[0]+v*P+g*T*1.5,U+.95,f[1]-g*P+v*T*1.5,x/8,.12,.1,m,{layer:6,col:Ti,rz:-2.2*P/289,wear:.02})}}i(p,f[0],f[1]),this.place("bridge","東風橋",f[0],f[1],30,"═")}const s=(h,f)=>t.height(h,f),a=this.cave.room;this.chest("chest_cave",a.x+4,this.floor(a.x+4,a.y+2,a.z-3),a.z-3,2.6,"木の実×3・欠片×8"),this.crystal("crystal_cave",a.x-4,this.floor(a.x-4,a.y+2,a.z-2)+1.3,a.z-2),this.place("cave","滝裏の洞",this.cave.mouths[0].x,this.cave.mouths[0].z,18,"◗");const o=e.ruins,l=e.stones,c=e.summit;this.chest("chest_ruins",o[0]+8,o[1]+.25,o[2]+5,.6,"木の実×3・欠片×6"),this.crystal("crystal_tower",o[0],o[1]+25,o[2]),this.chest("chest_stones",l[0],s(l[0],l[2]),l[2],1,"木の実×3・欠片×8"),this.crystal("crystal_summit",c[0],c[1]+1.4,c[2]+2),this.chest("chest_north",e.northfield[0],s(e.northfield[0],e.northfield[2]),e.northfield[2],.2,"木の実×3・欠片×6");for(const[h,f,u]of[[0,338,-905],[1,-470,-760],[2,1210,1050],[3,-1130,420],[4,520,905]])this.chest("chest_f"+h,f,s(f,u),u,h*1.3,"木の実×2・欠片×10");for(const[h,f,u]of[[0,150,-640],[1,1020,-40],[2,-640,-340]])this.crystal("crystal_f"+h,f+14,s(f+14,u)+1.4,u);for(let h=0,f=0;h<900&&f<90;h++){const u=(Jt(h,1,70)-.5)*2600,d=(Jt(h,2,70)-.42)*2300,m=s(u,d);m<54||m>210||t.normal(u,d)[1]<.93||t.mask(u,d,1)>.02||t.water(u,d)>-1e8||(f++,this.fruit("fruit_"+h,u,m,d))}this.fruit("fruit_s1",-31,s(-31,632),632),this.fruit("fruit_s2",-52,s(-52,610),610);for(const[h,f,u,d]of[[-3,1,-6,5822719],[6,1.4,5,5822719],[-8,.8,3,8035583]]){const m=this.floor(a.x+h,a.y+2,a.z+u),v=n();for(let p=0;p<6;p++)v.cyl(a.x+h+(Jt(p,h)-.5)*1.3,m+.45,a.z+u+(Jt(p,u)-.5)*1.3,.16+Jt(p,3)*.08,.02,1.1+Jt(p,4)*1.1,{col:d,layer:8,emit:1,sides:6,solid:!1,rx:(Jt(p,5)-.5)*.9,yaw:Jt(p,6)*6});const g=v.mesh();this.group.add(g),this.lights.push({p:new R(a.x+h,m+1.5,a.z+u),r:15,c:new Ft(d).multiplyScalar(3.2*f),f:0})}this.place("lake","ルミナ湖",150,-110,330,"≈"),this.place("spawn","はじまりの丘",e.spawn[0],e.spawn[2],40,"⚑"),this.place("falls","白銀の滝",this.water.falls[0].x,this.water.falls[0].z+25,45,"⇊"),this.updrafts.push({x:o[0]-6,y:o[1],z:o[2]+9,r:4,h:42})}floor(t,e,n){return this.down(t,e,n,30)??this.d.height(t,n)}place(t,e,n,i,s,a){this.places.push({id:t,name:e,x:n,z:i,r:s,icon:a})}chest(t,e,n,i,s,a){const o=new Cn(this.col.all),l=new Oe,c=12159578,h=13215056;for(let m=0;m<4;m++)o.box(0,.12+m*.125,0,.98,.12,.6,0,{layer:6,col:c,solid:!1,wear:.012});for(const m of[-.42,0,.42])o.box(m,.3,0,.09,.56,.64,0,{layer:8,col:h,solid:!1,wear:.01});const f=o.mesh(),u=new Cn([]);for(let m=0;m<5;m++){const v=(m+.5)/5*Math.PI;u.box(0,Math.sin(v)*.21,.3-Math.cos(v)*.29-0,.98,.05,.21,0,{layer:6,col:c,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.01});for(const g of[-.42,0,.42])u.box(g,Math.sin(v)*.225,.3-Math.cos(v)*.305,.09,.05,.215,0,{layer:8,col:h,solid:!1,rx:v-Math.PI/2+Math.PI,wear:.008})}u.box(0,0,.62,.16,.2,.05,0,{layer:8,col:h,solid:!1,wear:.01});const d=u.mesh();d.position.set(0,.58,-.3),d.name="lid",l.add(f,d),l.position.set(e,n,i),l.rotation.y=s,l.updateMatrixWorld(!0),this.group.add(l),this.casters.push(f,d),this.col.all.push({x:e,y:n+.4,z:i,hx:.5,hy:.42,hz:.32,c:Math.cos(s),s:Math.sin(s),kind:0,climb:!1}),this.items.push({id:t,kind:"chest",pos:new R(e,n+.5,i),label:"宝箱を開ける",loot:a,obj:l})}crystal(t,e,n,i){const s=new Cn([]);s.cyl(0,.28,0,.2,0,.56,{layer:8,col:7663816,emit:1,sides:6}),s.cyl(0,-.2,0,0,.2,.4,{layer:8,col:7663816,emit:1,sides:6});const a=s.mesh();a.position.set(e,n,i),this.group.add(a),this.items.push({id:t,kind:"crystal",pos:a.position.clone(),label:"風晶石に触れる",obj:a}),this.lights.push({p:a.position.clone(),r:7,c:new Ft(.5,1.7,1.3),f:0})}fruitGeo;fruit(t,e,n,i){if(!this.fruitGeo){const a=new Cn([]),o=(l,c)=>Jt(l,c,88);for(let l=0;l<46;l++){const c=o(l,1)*6.28,h=.1+o(l,2)*.34,f=.1+o(l,3)*.5;a.box(Math.cos(c)*h,f,Math.sin(c)*h,.17,.012,.09,-c,{layer:7,col:l%3?4155940:5734444,solid:!1,wear:0,rz:.35-o(l,4)})}for(let l=0;l<9;l++){const c=l*2.4,h=.16+o(l,6)*.2,f=.22+o(l,7)*.32;a.cyl(Math.cos(c)*h,f,Math.sin(c)*h,.022,.038,.05,{layer:7,col:14692380,solid:!1,sides:10,emit:0}),a.cyl(Math.cos(c)*h,f+.036,Math.sin(c)*h,.038,.018,.03,{layer:7,col:14692380,solid:!1,sides:10})}this.fruitGeo=a.mesh()}const s=new ae(this.fruitGeo.geometry,this.fruitGeo.material);s.position.set(e,n,i),s.rotation.y=e,s.userData.near=90,this.group.add(s),this.items.push({id:t,kind:"fruit",pos:new R(e,n+.4,i),label:"木の実を摘む",obj:s})}beacon(t,e,n,i,s,a){const o=new Cn(this.col.all);o.box(e,n+.75,i,.85,1.5,.3,.4,{col:11843248,wear:.05}),o.box(e,n+.1,i,1.2,.25,.7,.4,{col:11843248});const l=o.mesh();this.group.add(l),this.casters.push(l),this.items.push({id:t,kind:"beacon",pos:new R(e,n+.9,i),label:s,text:a})}fire(t,e,n,i){const s=new ps(1.5*i,2*i),a=new ae(s,new ee({uniforms:Te(),transparent:!0,depthWrite:!1,blending:Bn,side:ge,vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:be+"in vec2 vU;void main(){vec2 u=vec2(vU.x*2.-1.,vU.y);float n=vn(vec2(u.x*2.6,u.y*3.-uTime*2.8))*.6+vn(vec2(u.x*6.,u.y*6.-uTime*4.6))*.4;float w=mix(.62,.05,pow(u.y,.8));float f=smoothstep(w,w*.15,abs(u.x+(n-.5)*.55*u.y))*smoothstep(1.,.25,u.y+n*.42)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.6,.22,.02),vec3(3.,1.5,.35),smoothstep(.25,.95,f*(1.3-u.y)));gl_FragColor=vec4(c*f*2.2,1.);}"}));a.position.set(t,e+.9*i,n),a.renderOrder=15,this.group.add(a),this.flames.push(a),this.lights.push({p:new R(t,e+.9,n),r:16,c:new Ft(5.2,2.1,.6),f:1})}setDone(t,e=!1){if(t.done=!0,t.kind==="crystal"||t.kind==="fruit"){t.obj&&(t.obj.visible=!1);const n=this.lights.findIndex(i=>i.p.equals(t.pos));t.kind==="crystal"&&n>=0&&this.lights.splice(n,1)}t.kind==="chest"&&e&&(t.obj.getObjectByName("lid").rotation.x=-1.9)}update(t,e,n){this.trees.update(t),this.updateRocks(t);for(const s of this.flames)s.rotation.y=Math.atan2(t.x-s.position.x,t.z-s.position.z);for(const s of this.items){if(s.obj&&!s.done){const a=s.obj.position.distanceTo(t);s.obj.visible=a<(s.obj.userData.near??420),s.kind==="crystal"&&(s.obj.rotation.y=e*.9,s.obj.position.y=s.pos.y+Math.sin(e*1.6)*.09)}if(s.done&&s.kind==="chest"){const a=s.obj.getObjectByName("lid");a.rotation.x+=(-1.9-a.rotation.x)*Math.min(1,n*5)}}const i=this.lights.map(s=>({l:s,d:s.p.distanceToSquared(t)})).sort((s,a)=>s.d-a.d);for(let s=0;s<4;s++){const a=i[s]?.l;if(!a){at.uPL.value[s].set(0,-999,0,1);continue}at.uPL.value[s].set(a.p.x,a.p.y,a.p.z,a.r),at.uPLC.value[s].copy(a.c).multiplyScalar(a.f?.8+.2*Math.sin(e*11)*Math.sin(e*7.3)+.12*Math.sin(e*23):1)}}nn=[0,1,0];solid(t,e,n,i){const s=this.d.height(t,n),a=this.d.normal(t,n,this.nn);let o=(e-s)*a[1];this.hitClimb=!0,(i?this.cave.inside(i):this.cave.inside(ig.set(t,e,n)))&&(o=Math.max(o,-this.cave.sdf(t,e,n,!0)));for(const h of this.col.at(t,n)??[]){const f=Ql.dist(h,t,e,n);f<o&&(o=f,this.hitClimb=h.climb)}for(const h of this.floes){const f=Math.hypot(t-h.x,n-h.z)-h.r*h.k*.95,u=Math.abs(e-h.y+.25)-.25,d=f>0&&u>0?Math.hypot(f,u):Math.max(f,u);d<o&&(o=d,this.hitClimb=!1)}const l=Math.floor(t/16)+128,c=Math.floor(n/16)+128;for(let h=-1;h<2;h++)for(let f=-1;f<2;f++)for(const u of this.rgrid.get((l+h)*256+c+f)??[]){if(u.r<.5)continue;const d=u.hy*.78,m=(t-u.x)/(u.r*.9),v=(e-u.y)/d,g=(n-u.z)/(u.r*.9),p=Math.sqrt(m*m+v*v+g*g),x=(p-1)*Math.min(u.r*.9,d);x<o&&(o=x,this.hitClimb=!0)}return this.trees.near(t,n,h=>{if(e>h.y+6*h.s)return;const f=Math.hypot(t-h.x,n-h.z)-h.r;f<o&&(o=f,this.hitClimb=!1)}),o}grad(t,e,n,i,s=.12){return i.set(this.solid(t+s,e,n)-this.solid(t-s,e,n),this.solid(t,e+s,n)-this.solid(t,e-s,n),this.solid(t,e,n+s)-this.solid(t,e,n-s)).normalize()}down(t,e,n,i){let s=0;for(let a=0;a<48;a++){const o=this.solid(t,e-s,n);if(o<.012)return a===0&&o<-.05?null:e-s;if(s+=Math.max(o*.92,.008),s>i)return null}return e-s}ray(t,e,n,i){let s=.1;for(let a=0;a<40&&s<n;a++){const o=this.solid(t.x+e.x*s,t.y+e.y*s,t.z+e.z*s)-i;if(o<.02)return s;s+=Math.max(o*.85,.05)}return n}}const ig=new R,ui=r=>document.querySelector(r),hi=(r,t)=>{ui("#load .bar i").style.width=r*100+"%",t&&(ui("#load p").textContent=t)},is=new Map,An=(r,t)=>{try{t()}catch(e){is.has(r)||(is.set(r,e instanceof Error?e.message:String(e)),console.error(r,e))}},sg=(r,t)=>new Proxy(t,{get:(e,n)=>{const i=Reflect.get(e,n);return typeof i=="function"?(...s)=>{let a;return An(r,()=>{a=i.apply(e,s)}),a}:i}}),dr=()=>new Promise(r=>setTimeout(r,0)),lc=["完走","銅","銀","金"];Gm();async function rg(){const r=ui("#gl"),t=fm(),e=sg("音",new cm);e.volume(t.vol);const n=new Em(r);if(!n.r.capabilities.isWebGL2)throw new Error("この端末のブラウザは WebGL2 に対応していません");hi(.05,"大地を広げています");const i=await Ho.load(hi);hi(.45),await dr();const s=new gm(i);await Tm(n.r,zr),hi(.6,"森を育てています"),await dr();const a=new ng(i,n.r);hi(.78,"空を描いています"),await dr();const o=await Vo.load(),l=new Mm(a,o),c=new um(n.cam,a),h=new bm(i),f=new wm(a),u=new Cm(n.r),d=new mm,m=new $m,v=new Cr;n.scene.add(s.mesh,a.group,h.group,o.root,o.cape,f.group,v.mesh,u.dome);const g=[...a.casters,...o.casters],p=new Vm(a,g),x=new Wm(a,g);n.scene.add(p.group,x.group);for(const L of u.prewarm())hi(.78+L*.17),await dr();const y=()=>{try{const L=localStorage.getItem("aether.tier");return L&&jn[L]?L:null}catch{return null}};let _=!1,T=0,w=2,S=0,C=0,b=0,M=0,P=0,U=0,k=0,O=1,G=0,X="mid",Q=0,q=0,ut=0,_t=0,St=null,Wt=null,ve=0,oe=!1,le=0,K=0,tt=0;const vt=new Set,Ct={d:0,look:0,dash:0,glide:0,climb:0,jump:0,el:0};let te=(()=>{const L=navigator.deviceMemory??4,j=navigator.hardwareConcurrency??4,dt=n.r.getContext(),$t=dt.getExtension("WEBGL_debug_renderer_info"),Le=$t?String(dt.getParameter($t.UNMASKED_RENDERER_WEBGL)):"";return/SwiftShader|llvmpipe|Mali-[4T]|Adreno \(TM\) [345]|PowerVR/i.test(Le)?"low":/Apple|Adreno \(TM\) [78]|Immortalis|RTX|Radeon/i.test(Le)&&j>=4?/Apple/i.test(Le)?"mid":"high":L>=4&&j>=6?"mid":"low"})();{const L=y();L&&(te=L)}const Ie=new URLSearchParams(location.search).get("tier");Ie&&jn[Ie]&&(t.tier=Ie);const I=()=>{X=t.tier==="auto"?te:t.tier,n.tier=X;const L=jn[X];s.lodScale=L.lod,a.trees.lod=L.tree,h.density=L.grass,h.range=L.range,c.auto=t.autoCam,e.volume(t.vol),ye()},ye=()=>{const L=innerWidth,j=innerHeight;n.resize(L,j),f.px.value=r.height*n.scale*.5/Math.tan(n.cam.fov*Math.PI/360)};addEventListener("resize",ye);const Vt=()=>({v:1,at:Date.now(),pos:(l.state==="ground"?l.pos:l.safe).toArray(),yaw:l.yaw,hp:Math.max(1,l.hp),maxSt:l.maxSt,crystals:T,fruits:w,done:a.items.filter(L=>L.done).map(L=>L.id),places:[...vt],hour:u.hour,fog:d.encode(),step:P,play:S,pin:Z.pin,rpg:{lv:W.lv,xp:W.xp,shards:W.shards,sword:W.sword,gauge:W.gauge,kills:W.kills,open:p.lamps.filter(L=>L.open).map(L=>L.id),lit:p.lamps.filter(L=>L.lit).map(L=>L.id),king:W.kingDown,best:Object.fromEntries(x.courses.map(L=>[L.id,L.best]))},wx:m.save(),el:{cur:W.el.cur,seen:[...W.seen]}}),Lt=()=>{_&&l.state!=="down"&&_o("auto",Vt())},Et=()=>{for(const L of a.items)L.done&&location.reload()},xe=L=>{if(L){l.maxSt=L.maxSt,l.st=L.maxSt,l.hp=L.hp,T=L.crystals,w=L.fruits;const j=new Set(L.done);for(const $t of a.items)j.has($t.id)&&a.setDone($t,!0);vt.clear(),L.places.forEach($t=>vt.add($t)),u.hour=L.hour,d.decode(L.fog),P=L.step,S=L.play,Z.pin=L.pin;const dt=L.rpg;if(dt){Object.assign(W,{lv:dt.lv,xp:dt.xp,shards:dt.shards,sword:dt.sword,gauge:dt.gauge,kills:dt.kills,kingDown:dt.king});for(const $t of p.lamps)$t.open=dt.open.includes($t.id),dt.lit.includes($t.id)&&p.light($t);for(const $t of W.groups)$t.lamp&&p.lamp($t.lamp).open&&($t.cleared=!0);for(const $t of x.courses)$t.best=dt.best[$t.id]??0}else P>=6&&(P=Math.min(10,P+1));W.bonus=p.lit*15,W.kingOpen=p.lit===3,W.refit(),l.hp=Math.min(L.hp,l.maxHp),l.spawn(L.pos[0],L.pos[1]+.05,L.pos[2],L.yaw)}else{const[j,dt]=i.w.spawn;l.spawn(j,i.height(j,dt),dt,Math.PI),l.hp=100,l.maxSt=l.st=100,u.hour=8.2,P=0}L&&!L.wx&&L.step>=7&&P++,m.load(L?.wx),W.el.cur=L?.el&&Ve[L.el.cur]?L.el.cur:"wind",W.el.paint(),W.seen.clear(),L?.el?.seen?.forEach(j=>W.seen.add(j)),W.refit(),W.clear(),Z.known=vt,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),_=!0,Z.show(!0),Z.player=l,e.start(),O=0,Tt(0),u.redraw()};let W;const Z=new Ym(a,d,{settings:t,onSettings:I,onSave:()=>_o("manual",Vt()),onLoad:L=>{sessionStorage.setItem("aether.load",L),location.reload()},rescue:()=>pt(),slot:Ar,onTitle:()=>{Lt(),location.reload()},pause:L=>{L&&Lt()},sound:L=>e.sfx(L),stats:()=>`版 12-25 13:22　${le} fps / ${n.stats.calls} 描画 / ${(n.stats.tris/1e3).toFixed(0)}k 三角形 / 解像度 ${Math.round(r.width*n.scale)}×${Math.round(r.height*n.scale)}`,tierName:()=>jn[X].label});Z.cam=n.cam,W=new Om(a,l,c,f,e,Z,g),n.scene.add(W.group),Z.extra=()=>[["レベル",`次のレベルまで ${W.need-W.xp}`,`${W.lv}`],["攻撃力",`剣の強化 +${W.sword}（野営地の金床で鍛える）`,W.atk.toFixed(0)],["風の欠片","敵や宝箱から手に入る。剣を鍛えるのに使う",`${W.shards}`],["風の灯","守り手を倒してともす。体力上限が 15 増える",`${p.lit} / 3`],...x.courses.map(L=>[`風の試練：${L.name}`,`金 ${L.time[0]}秒　銀 ${L.time[1]}秒　銅 ${L.time[2]}秒`,L.best?`${lc[x.medal(L)]} ${L.best.toFixed(1)}秒`:"未挑戦"]),["いまの天気","雨の日は岩が滑り、雷が伝わりやすい。風下へ滑空すると遠くまで届く",`${m.label(l.pos.y)}　${Math.round(m.temp)}℃`],[`宿した属性：${Ve[W.el.cur].n}`,Ve[W.el.cur].tip,Ve[W.el.cur].skill],...["kure","kazakiri","bannin"].map(L=>{const j=Rs(L)[0],dt=W.seen.has(`${L}:${j}`);return[`弱点：${Wo[L].name}`,dt?"":"属性を変えて攻撃すると見つかる",dt?Ve[j].n:"？"]}),["弱点：石の王 ガルド","段階ごとに変わる",[1,2,3].map(L=>{const j=Rs("king",L)[0];return W.seen.has(`king${L}:${j}`)?Ve[j].n:"？"}).join("・")]],Z.counts=()=>{const L=a.items.filter(j=>j.kind==="chest");return{crystals:T,chests:[L.filter(j=>j.done).length,L.length],places:[vt.size,a.places.length],play:S}},I();const Se=L=>{const j=a.places.find(dt=>dt.id===L);return[j.x,j.z]},Re=[{t:"目覚めの丘",d:matchMedia("(pointer:coarse)").matches?"画面の左側をなぞると歩ける。大きく倒すと走る":"画面の左側をドラッグ、または W A S D キーで歩ける",ok:()=>Ct.d>14},{t:"目覚めの丘",d:"右側をなぞって、あたりを見渡そう",ok:()=>Ct.look>2.2},{t:"目覚めの丘",d:"ジャンプしてみよう",ok:()=>Ct.jump>0},{t:"目覚めの丘",d:"ダッシュを押しながら走ろう。円の外まで倒してもよい",ok:()=>Ct.dash>1.4},{t:"風の翼",d:"丘から跳び、空中で「滑空」を押そう",ok:()=>Ct.glide>1.5},{t:"野営地の煙",d:"湖の手前にある旅人の野営地へ。火の上には上昇気流がある",ok:()=>vt.has("camp"),goal:Se("camp")},{t:"剣の心得",d:"野営地の南西に石くれがいる。「攻撃」で斬り、赤く光ったら「回避」か「防御」",ok:()=>W.kills>0,goal:[-60,212]},{t:"四つの理",d:"「風」のボタンで、剣に宿す力を炎・氷・雷へ変えられる",ok:()=>Ct.el>0},{t:"滝裏の洞",d:"北の崖下、滝の西にある入口を探そう",ok:()=>vt.has("cave"),goal:Se("cave")},{t:"崖の上へ",d:"壁へ進み続けると登れる。スタミナに気をつけて",ok:()=>Ct.climb>7},{t:"風詠みの遺跡",d:"東の台地にある遺跡の塔に登ろう",ok:()=>a.items.some(L=>L.id==="crystal_tower"&&L.done),goal:Se("ruins")},{t:"風の灯",d:"島の三か所に立つ光の柱へ。守り手を倒し、灯をともそう",ok:()=>p.lit===3,goal:()=>p.next(l.pos)},{t:"石の王",d:"北の崖下、赤い光の柱のもとで石の王が目覚めた",ok:()=>W.kingDown,goal:[kn.x,kn.z]},{t:"白冠峰",d:"北の主峰の頂から、世界を見渡そう",ok:()=>vt.has("summit"),goal:Se("summit")}],D=L=>{if(L.kind==="lamp"){const j=p.lamp(L.id.slice(5));return j.lit?"石碑を読む":j.open?"風の灯をともす":"封じられた灯を調べる"}return L.kind==="forge"?W.sword>=5?"剣は鍛えきった":`剣を鍛える（欠片 ${W.shards} / ${W.forgeCost}）`:L.kind==="trial"&&x.cur?"試練をやめる":L.label};W.onClear=L=>{const j=L.lamp&&p.lamp(L.lamp);j&&!j.open&&(j.open=!0,e.sfx("ready"),Z.toast(`${j.name}の封印が解けた。灯をともそう`),oe=!0)},W.onDrop=()=>{w++,Z.toast("木の実を拾った")},W.onKing=L=>{if(L==="wake"){Z.arrive("石の王 ガルド","風を喰らい、大地を縛るもの");return}oe=!0,setTimeout(()=>{e.sfx("lamp"),Z.arrive("風は還った","アステリアに、ふたたび風が吹く"),Z.read("石の王のささやき","「……風が、還ってゆく。旅人よ、この島の外にも、縛られた大地がある。頂に立ち、その目で確かめよ。」")},2600)},x.on=(L,j)=>{if(L==="start")e.sfx("ready"),Z.arrive(j.name,"光の輪をくぐり抜けよ");else if(L==="ring")e.sfx("ring");else if(L==="miss")Z.toast("輪をひとつ逃した　+4秒");else if(L==="fail")e.sfx("fail"),Z.toast("試練は終わった。石碑からもう一度挑める");else{const dt=x.medal(j),$t=x.medal(j,x.t),Le=!j.best;(Le||x.t<j.best)&&(j.best=x.t);const Ae=(Le?6:0)+Math.max(0,$t-dt)*6;W.shards+=Ae,Le&&W.gainXp(40),e.sfx("levelup"),Z.arrive(`${lc[$t]}　${x.t.toFixed(1)}秒`,Ae?`風の欠片を ${Ae} 個手に入れた`:`最高記録 ${j.best.toFixed(1)}秒`),oe=!0}};const E=L=>{if(L.kind==="lamp"){const j=p.lamp(L.id.slice(5));if(j.lit){Z.read(j.name,j.text),e.sfx("ui");return}if(!j.open){Z.read(j.name,"灯は石の力に封じられている。守り手をすべて倒せば、封印は解ける。"),e.sfx("ui");return}l.face(L.pos),l.state==="ground"&&l.gather(),p.light(j),W.bonus=p.lit*15,W.refit(),l.hp=l.maxHp,e.sfx("lamp"),c.shake=.8,Z.arrive(`${j.name}がともった`,p.lit<3?`体力上限が増えた　残り ${3-p.lit}`:"北の崖下で、何かが目を覚ました"),W.gainXp(60),W.kingOpen=p.lit===3,f.emit(L.pos.x,L.pos.y+1.4,L.pos.z,50,{v:5,up:7,size:.12,a:1,life:1.6,col:[.6,2.6,2],kind:2}),oe=!0;return}if(L.kind==="forge"){W.forge()?(l.face(L.pos),l.state==="ground"&&l.gather(),f.emit(L.pos.x,L.pos.y+.2,L.pos.z,20,{v:3,up:3,size:.05,a:1,life:.6,col:[5,2.6,.8],kind:2}),oe=!0):e.sfx("ui");return}if(L.kind==="trial"){const j=x.course(L.id.slice(6));x.cur?(x.stop(),Z.toast("試練をやめた")):x.start(j);return}if(L.kind==="sign"||L.kind==="beacon"){Z.read(L.label,L.text),e.sfx("ui");return}l.face(L.pos),l.state==="ground"&&l.gather(),Wt=L,ve=.38},B=L=>{if(a.setDone(L),L.kind==="fruit")w++,e.sfx("pick"),Z.toast("木の実を手に入れた");else if(L.kind==="chest"){const j=+(L.loot.match(/\d+/)?.[0]??1),dt=+(L.loot.match(/欠片×(\d+)/)?.[1]??0);W.shards+=dt,w+=j,e.sfx("chest"),Z.toast(`木の実 ${j} 個${dt?`と、風の欠片 ${dt} 個`:""}を手に入れた`),f.emit(L.pos.x,L.pos.y,L.pos.z,16,{v:1.6,up:1.8,size:.09,a:1,life:1.2,col:[2.4,1.7,.6],kind:2})}else T++,l.maxSt+=10,l.st=l.maxSt,l.tired=!1,e.sfx("crystal"),Z.toast("風晶石の力で、スタミナ上限が 10 増えた"),f.emit(L.pos.x,L.pos.y,L.pos.z,26,{v:3,up:2.2,size:.11,a:1,life:1.5,col:[.6,2.4,1.7],kind:2});oe=!0},$=()=>{const L=l.pos;return l.waterY-L.y>.12?"water":L.y>470-m.snow*90?"snow":L.y-i.height(L.x,L.z)>.3?Math.hypot(L.x-Se("bridge")[0],L.z-Se("bridge")[1])<24?"wood":"rock":i.normal(L.x,L.z)[1]<.8||a.cave.inside(L)&&L.y<i.height(L.x,L.z)-2||Math.hypot(L.x-Se("ruins")[0],L.z-Se("ruins")[1])<16?"rock":"grass"};l.on=(L,j=0)=>{const dt=l.pos;if(L==="step"){e.step($(),bt(j/6,.3,1));const $t=$();$t==="water"?f.emit(dt.x,l.waterY,dt.z,6,{v:1.4,up:2.2,size:.05,a:.7,life:.5,col:[1,1,1],kind:1}):j>6.5&&f.emit(dt.x,dt.y+.08,dt.z,3,{v:.7,up:.5,size:.28,a:.24,life:.8,col:$t==="snow"?[.9,.93,1]:[.42,.36,.26]});return}if(L==="swing"){W.swing(j);return}if(L==="dodge"&&e.sfx("dodge"),L==="dashing"){Ct.dash+=1/60;return}L==="jump"&&Ct.jump++,L!=="dodge"&&e.sfx(L==="mantle"?"land":L,j||1),L==="land"&&j>9&&(c.shake=bt(j/22),f.emit(dt.x,dt.y+.1,dt.z,9,{v:2,up:.5,size:.35,a:.28,life:.9,col:[.42,.36,.26]})),L==="splash"&&f.emit(dt.x,l.waterY,dt.z,26,{v:2.6*j,up:3.6*j,size:.07,a:.8,life:.9,col:[1,1,1],kind:1}),L==="hurt"&&(k=1,c.shake=1,e.sfx("hurt")),L==="drown"&&(O=0,Z.toast("力尽きて、岸へ流れ着いた")),L==="down"&&(G=2.6,W.fighting&&Z.toast("力尽きた。戦いの前の場所へ戻る")),L==="slip"&&Z.toast("ここは登れない"),L==="slide"&&(f.emit(dt.x,dt.y+.8,dt.z,6,{v:1,up:1,size:.05,a:.7,life:.5,col:[.8,.9,1],kind:1}),performance.now()-et>25e3&&(et=performance.now(),Z.toast("雨で岩が滑る。やむのを待つか、休まず登ろう")))};let et=-1e9,Y=0,Rt=0,ot=[];m.onChange=L=>{_&&Z.toast({clear:"空が晴れてきた",cloud:"雲が出てきた",rain:"雨の気配がする。岩が滑りやすくなる",storm:"雷雲が近い。風が強まる",fog:"霧が立ちこめてきた"}[L])},m.onBolt=()=>{const L=Math.random()*6.28,j=90+Math.random()*420,dt=n.cam.position,$t=dt.x+Math.cos(L)*j,Le=dt.z+Math.sin(L)*j;n.enabled&&W.el.skyBolt($t,Math.max(0,i.height($t,Le)),Le,.4+j*.004),m.flash=.55-j*6e-4,ot.push({t:j/340,v:1.1-j*.0014})};const Tt=L=>{const j=n.cam.position,dt=l.pos,$t=a.cave.inside(dt)&&dt.y<i.height(dt.x,dt.z)-1;m.update(L,_?dt.y:60,at.uNight.value);for(const Ue of ot)(Ue.t-=L)<=0&&e.sfx("thunder",Ue.v);if(ot=ot.filter(Ue=>Ue.t>0),u.gloom=m.gloom,u.flash=m.flash,at.uCover.value+=m.cover,at.uFog.value=Math.max(at.uFog.value,m.fog*(j.y>300?1.6:1)),at.uWet.value=m.wet,at.uRain.value=m.rain,at.uSnowF.value=m.snow,v.update(L,{low:.5,mid:.75,high:1}[X]),l.slick=m.slick(dt.y,$t),!_)return;const Le=W.el.fires.reduce((Ue,A)=>A.t<10?Math.max(Ue,se(26,3,Math.hypot(A.x-dt.x,A.z-dt.z))):Ue,se(14,2,Math.hypot(dt.x-i.w.sites.camp[0],dt.z-i.w.sites.camp[2]))*.6);e.weather(m.rain,j.y>yr,$t||at.uUnder.value>.5,Le);const Ae=W.el.cur==="fire"||Le>.4||$t;m.cold(L,Ae)&&l.state!=="down"&&(Y-=L)<0&&(Y=1,l.hp>12&&(l.hp=Math.max(12,l.hp-2))),m.chill>.35&&performance.now()-Rt>6e4&&(Rt=performance.now(),Z.toast("寒さが体を冷やす。炎の力を剣に宿すと温まる"))},Mt=new R;let nt=.64;const pt=()=>{Z.closeRead(),Z.release(),x.stop();const L=[l.safe.x,l.safe.y,l.safe.z].every(Number.isFinite),[j,dt]=L?[l.safe.x,l.safe.z]:i.w.spawn;(!Number.isFinite(l.hp)||l.hp<=0)&&(l.hp=l.maxHp*.7),l.vel.set(0,0,0),l.yaw=Number.isFinite(l.yaw)?l.yaw:0,l.spawn(j,L?l.safe.y+.05:i.height(j,dt),dt,l.yaw),l.st=l.maxSt,l.tired=!1,W.lock=null,c.lock=null,c.yaw=l.yaw+Math.PI,c.pitch=.14,c.snap(),O=0},kt=()=>{[l.pos.x,l.pos.y,l.pos.z,l.vel.x,l.vel.y,l.vel.z,l.yaw,l.st,c.yaw,c.pitch].every(Number.isFinite)||(is.set("位置",`${l.state} で数値が壊れたため復帰`),pt())},At=L=>{const j=_?W.warp(L):L,dt=at.uTime.value+=j;nt+=Math.sin(dt*.05)*j*.02;const $t=.85+.35*Math.sin(dt*.13)+.15*Math.sin(dt*.37),Le=bt((n.cam.position.y-120)/500);at.uWind.value.set(Math.cos(nt),Math.sin(nt),$t*(1+Le*.6)),l.wind.set(Math.cos(nt)*$t,0,Math.sin(nt)*$t),at.uCover.value=.45+.09*Math.sin(dt*.004+1);{const lt=m.wind;at.uWind.value.z*=lt,l.wind.multiplyScalar(x.cur?Math.min(lt,1)*.73:lt)}if(at.uFog.value=1+2.2*se(8.5,5.5,u.hour)*se(3.5,5.5,u.hour),An("天気",()=>Tt(j)),_)kt(),An("進行",()=>{const lt=.0042*t.sens*390/Math.min(innerWidth,innerHeight,700),xt=Z.look.x*lt,gt=Z.look.y*lt*(t.invert?-1:1);(xt||gt)&&(c.drag(xt,gt),Ct.look+=Math.abs(xt)+Math.abs(gt)),Z.look.zoom!==1&&c.zoom(Z.look.zoom);const ht=Z.poll();ht.yaw=c.yaw,ht.pitch=c.pitch,Z.reading&&performance.now()-Z.readT>500&&Math.hypot(ht.x,ht.y)>.4&&Z.closeRead(),Z.reading&&((ht.jump||ht.interact||ht.dodge||ht.attack)&&(Z.closeRead(),ht.interact=!1),ht.x=ht.y=0,ht.jump=ht.dodge=ht.glide=ht.attack=ht.guard=!1);const Ot=l.pos.x,It=l.pos.z;if(l.update(j,ht),Ct.d+=Math.min(1,Math.hypot(l.pos.x-Ot,l.pos.z-It)),l.state==="glide"&&(Ct.glide+=j),l.state==="climb"&&ht.y<-.2&&(Ct.climb+=j*1.5),An("戦闘",()=>W.update(j,Math.hypot(ht.x,ht.y)>.3?ht.yaw+Math.PI-Math.atan2(ht.x,-ht.y):null,Z.skillTap,Z.lockTap)),Z.elemTap&&l.state!=="down"){W.el.next(),Ct.el++;const Kt=Ve[W.el.cur];Z.toast(`${Kt.n}：${Kt.tip}`)}x.update(j,l),p.update(dt,W.kingOpen&&!W.kingDown),c.update(l,j),S+=L,!W.fighting&&Math.hypot(l.pos.x-i.w.sites.camp[0],l.pos.z-i.w.sites.camp[2])<6&&l.heal(8*j),Object.assign(Z.rpg,{lv:W.lv,xp:W.xp,need:W.need,shards:W.shards,gauge:W.gauge,near:W.near,locked:!!W.lock,el:{n:Ve[W.el.cur].n,skill:Ve[W.el.cur].skill,css:Ve[W.el.cur].css,ic:{wind:"skill",fire:"fire",ice:"ice",bolt:"bolt"}[W.el.cur]},wx:m.label(l.pos.y),temp:m.temp,wind:Math.atan2(l.wind.x,-l.wind.z)+c.yaw,windK:m.wind,chill:m.chill}),St=null;let jt=2.5;if(!Z.reading&&l.state!=="glide"&&!Wt)for(const Kt of a.items){if(Kt.done)continue;Mt.set(l.pos.x,l.pos.y+.8,l.pos.z);const me=Mt.distanceTo(Kt.pos);me<jt&&(jt=me,St=Kt)}if(St&&(ht.interact||St.kind==="crystal"&&jt<1.3)&&E(St),Wt&&(ve-=j)<0&&(B(Wt),Wt=null),Z.fruitTap&&(w?l.hp>=l.maxHp?Z.toast("体力は満ちている"):(w--,l.heal(35),e.sfx("heal"),f.emit(l.pos.x,l.pos.y+1,l.pos.z,10,{v:.8,up:1.2,size:.08,a:1,life:.9,col:[.7,2,.6],kind:2})):Z.toast("木の実を持っていない")),(U-=j)<0){U=.4;const Kt=l.pos;d.reveal(Kt.x,Kt.z,230+Math.max(0,Kt.y-80)*1.1);for(const fe of a.places)!vt.has(fe.id)&&Math.hypot(fe.x-Kt.x,fe.z-Kt.z)<fe.r&&(fe.id!=="summit"||Kt.y>900)&&(fe.id!=="ruins"||Kt.y>90)&&(vt.add(fe.id),Z.arrive(fe.name,"緑の大平原"),e.sfx("place"),oe=!0);Re[P]?.ok()&&(P++,P===4&&(l.st=l.maxSt));const Ut=Re[P];x.cur||Z.quest(Ut?.t??"島の旅",Ut?.d??"残る宝箱と風晶石、風の試練の金を目指そう")}x.cur&&Z.quest(x.cur.name,`輪 ${x.i} / ${x.cur.rings.length}　${x.t.toFixed(1)}秒　金 ${x.cur.time[0]}秒`);const ue=Re[P]?.goal,Pe=x.goal??(typeof ue=="function"?ue():ue)??null;(oe||(C+=j)>60)&&(C=0,oe=!1,l.state!=="down"&&Lt()),l.state==="down"?(G-=j,G<.8&&(O=Math.max(0,G/.8)),G<=0&&(l.hp=l.maxHp*.7,l.st=l.maxSt,l.spawn(l.safe.x,l.safe.y+.05,l.safe.z,l.yaw),c.snap(),O=0)):O=Math.min(1,O+j*1.4),Mt.copy(l.pos),Mt.y+=1.6,Mt.project(n.cam),Z.hud(l,j,c.yaw,u.hour,w,St?D(St):null,Mt.z<1?[(Mt.x*.5+.5)*innerWidth,(-Mt.y*.5+.5)*innerHeight]:null,Pe),n.set("uFade",O)});else{_t+=j;const lt=-.42+Math.sin(_t*.05)*.3,xt=i.w.spawn[0],gt=i.w.spawn[1];c.yaw=lt;const ht=n.cam;ht.fov=ht.aspect<1?70:50,ht.position.set(xt+1.3+Math.sin(lt)*6.4,i.height(xt+1.3+Math.sin(lt)*6.4,gt+Math.cos(lt)*6.4)+1.9,gt+Math.cos(lt)*6.4),ht.lookAt(xt+1.6-Math.sin(lt)*30,i.height(xt,gt)+1.2,gt-Math.cos(lt)*30),ht.updateProjectionMatrix(),ht.updateMatrixWorld(),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),l.update(j,{...Z.input,x:0,y:0,dash:!1,jump:!1,dodge:!1,glide:!1,interact:!1,jumpHeld:!1,attack:!1,guard:!1})}Z.endFrame();const Ae=n.cam.position,Ue=a.cave.inside(Ae)&&Ae.y<i.height(Ae.x,Ae.z)-1,A=i.water(Ae.x,Ae.z),z=!Ue&&A>Ae.y;at.uUnder.value=z?1:0,k=Math.max(0,k-j*1.6),n.set("uHurt",Math.max(k,_&&l.hp<25?.3+.15*Math.sin(dt*4):0)),ft=qt(ft,Ue?2.1:1,1.5,j),n.set("uE",u.exposure*ft);const H=a.water.falls[0],V=Math.hypot(Ae.x-H.x,Ae.z-H.z-8),F=se(45,2,Ae.y)*.4,st=se(1.25,1,Math.hypot((Ae.x-150)/370,(Ae.z+110)/270))*.12;_&&e.ambient(j,l.vel.length(),Math.max(0,Ae.y-i.height(Ae.x,Ae.z)),Math.max(se(130,8,V),F,st),at.uNight.value,Ue,z),at.uPlayer.value.set(l.pos.x,l.pos.y,l.pos.z,l.rippleAmt),n.enabled&&An("空",()=>u.update(j/60)),An("世界",()=>a.update(Ae,dt,j)),An("草",()=>h.update(n.cam)),An("地形",()=>s.update(n.cam)),An("粒子",()=>f.update(j,dt)),n.enabled&&Gt++%jn[X].clouds===0&&An("雲",()=>u.stepClouds()),at.uShadowOn.value=1,An("描画",()=>n.render(g,l.pos,s,Ue||z?0:1-at.uNight.value))};let ft=1,Gt=0;const N=()=>{if(t.tier==="auto"&&X!=="low"){te=X==="high"?"mid":"low";try{localStorage.setItem("aether.tier",te)}catch{}I()}else n.scale>.55&&(n.scale=Math.max(.5,n.scale-.12),ye())},rt=L=>{if(Q+=L,++q<3||Q<1e3)return;const j=Q/q,dt=1e3/t.fps;if(Q=q=0,ct>0){ct--;return}j>dt*1.6?ut+=2:j>dt*1.18?ut++:ut=Math.max(0,ut-1),ut>=4&&(ut=0,ct=1,N())};let ct=2,yt=0,it=0,J=0;const wt=L=>{const j=L-M;if(M&&j<1e3/t.fps-3.5)return;if(M=L,!b){b=1;return}if(it=performance.now(),Z.paused&&!Z.editing)return;const dt=Math.min(Math.max(j,1)/1e3,.25);tt+=j,++K&&tt>500&&(le=Math.round(K*1e3/tt),K=tt=0),yt++,At(dt),ni||rt(j)};let Ht=!1,_e=0,ce=0,hn=0,un=0;const gs=L=>{requestAnimationFrame(gs);const j=performance.now();L-_e>5&&j-ce<200&&(Ht=!1),_e=L,ce=j,!ni&&!Ht&&wt(L)};setInterval(()=>{if(ni||document.hidden&&Z.stickId<0||!Ht&&performance.now()-it<400||performance.now()-hn<Math.min(60,un*.3))return;const L=performance.now();Ht=!0,J++,wt(L),hn=performance.now(),un=hn-L},33);let fn=0,Ni=0;const zi=new R;setInterval(()=>{const L=Z.input,j=_&&!ni&&!Z.paused&&!Z.reading&&Z.stickId>=0&&Math.hypot(L.x,L.y)>.5&&(l.state==="ground"||l.state==="air"),dt=Math.hypot(l.pos.x-zi.x,l.pos.z-zi.z);fn=j&&dt<.25?fn+.5:0,zi.copy(l.pos);const $t=c.yaw+Math.PI-Math.atan2(L.x,-L.y),Le=Ue=>a.solid(l.pos.x+Math.sin($t)*.6,l.pos.y+Ue,l.pos.z+Math.cos($t)*.6)>.1,Ae=yt-Ni;Ni=yt,!((fn<2||!Le(.9)||!Le(1.5))&&!(is.size&&_))&&(Z.diagnose(["版 12-25 13:22",`状態 ${l.state}  位置 ${l.pos.toArray().map(Ue=>Ue.toFixed(1)).join(", ")}`,`入力 ${L.x.toFixed(2)}, ${L.y.toFixed(2)}  毎秒 ${Ae*2} 回（代替 ${J}）  隠れ ${document.hidden?"はい":"いいえ"}  メニュー ${Z.paused?"開":"閉"}`,`画質 ${jn[X].label} ${r.width}×${r.height}×${n.scale.toFixed(2)}  スタミナ ${l.st.toFixed(0)}`,...[...is].map(([Ue,A])=>`${Ue}: ${A}`)]),fn>=3&&!W.near&&(fn=-6,pt()))},500);let ni=!1;document.addEventListener("visibilitychange",()=>{e.suspend(document.hidden),document.hidden&&(Lt(),Z.release())}),addEventListener("pagehide",Lt),r.addEventListener("webglcontextlost",L=>{L.preventDefault(),Lt(),setTimeout(()=>location.reload(),300)});const[vi,vs]=i.w.spawn;l.spawn(vi,i.height(vi,vs),vs,Math.PI-.3),hi(1),At(1/60);const ii=ui("#load");ii.style.opacity="0",ii.style.pointerEvents="none",setTimeout(()=>ii.remove(),900);let xi=null;try{xi=sessionStorage.getItem("aether.load"),sessionStorage.removeItem("aether.load")}catch{}if(xi)xe(xi==="new"?null:Ar(xi));else{Z.show(!1);const L=ui("#tCont"),j=jl();L.hidden=!j,ui("#tNew").classList.toggle("main",!j),L.onclick=()=>xe(jl()),ui("#tNew").onclick=()=>{Et(),xe(null)}}window.AETHER={wx:m,fight:W,quest:p,trials:x,player:l,world:a,rig:c,sky:u,R:n,ui:Z,d:i,G:at,start:xe,tick:At,S:t,apply:I,visited:vt,fog:d,setManual:L=>ni=L,get step(){return P},faults:is,lower:N,get tier(){return X},get ticks(){return yt},get fruits(){return w},get crystals(){return T}},as.onUpdate=()=>{_?Z.toast("新しい版を保存しました。次に開いたときに切り替わります"):location.reload()},ui("#ver").textContent="版 12-25 13:22",requestAnimationFrame(gs)}rg().catch(r=>{console.error(r),hi(0,"起動できませんでした："+(r instanceof Error?r.message:String(r)))});
