var Zp=0,pf=1,Kp=2;var mf=1,rl=2,Ii=3,gi=0,Un=1,ge=2,en=0,Hs=1,si=2,gf=3,xf=4,ol=5,Kn=100,Jp=101,Qp=102,tm=103,em=104,nr=200,nm=201,im=202,sm=203,Vc=204,Gc=205,Ea=206,rm=207,Ta=208,om=209,am=210,cm=211,lm=212,hm=213,um=214,al=0,cl=1,ll=2,Vs=3,hl=4,ul=5,fl=6,dl=7,pl=0,fm=1,dm=2,ns=0,ml=1,gl=2,xl=3,oo=4,vl=5,_l=6,yl=7,Qu="attached",pm="detached",vf=300,ir=301,sr=302,rr=303,Ml=304,wa=306,fn=1e3,Ti=1001,Wr=1002,tn=1003,bl=1004;var or=1005;var Ve=1006,ao=1007;var Qn=1008;var ti=1009,_f=1010,yf=1011,co=1012,Sl=1013,Ss=1014,ri=1015,gn=1016,El=1017,Tl=1018,Es=1020,Mf=35902,bf=35899,Sf=1021,Ef=1022,Fn=1023,qr=1026,Ts=1027,lo=1028,wl=1029,Tf=1030,Al=1031;var Rl=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37808,Ol=37809,zl=37810,Bl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,ql=37817,Xl=37818,jl=37819,Yl=37820,$l=37821,Zl=36492,Kl=36494,Jl=36495,Ql=36283,th=36284,eh=36285,nh=36286;var Gs=2300,Ws=2301,Hc=2302,tf=2400,ef=2401,nf=2402,mm=2500;var wf=0,Ia=1,ho=2,gm=3200,ih=3201;var La=0,xm=1,_i="",Le="srgb",xn="srgb-linear",ta="linear",Se="srgb";var ks=7680;var sf=519,vm=512,_m=513,ym=514,Af=515,Mm=516,bm=517,Sm=518,Em=519,Wc=35044,Da=35048;var Rf="300 es",pi=2e3,ea=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=1234567,Jo=Math.PI/180,qs=180/Math.PI;function mi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ue(r,t,e){return Math.max(t,Math.min(e,r))}function Cf(r,t){return(r%t+t)%t}function E1(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function T1(r,t,e){return r!==t?(e-r)/(t-r):0}function Qo(r,t,e){return(1-e)*r+e*t}function w1(r,t,e,n){return Qo(r,t,1-Math.exp(-e*n))}function A1(r,t=1){return t-Math.abs(Cf(r,t*2)-t)}function R1(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function C1(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function P1(r,t){return r+Math.floor(Math.random()*(t-r+1))}function I1(r,t){return r+Math.random()*(t-r)}function L1(r){return r*(.5-Math.random())}function D1(r){r!==void 0&&(up=r);let t=up+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N1(r){return r*Jo}function U1(r){return r*qs}function F1(r){return(r&r-1)===0&&r!==0}function O1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function z1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function B1(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Pf={DEG2RAD:Jo,RAD2DEG:qs,generateUUID:mi,clamp:ue,euclideanModulo:Cf,mapLinear:E1,inverseLerp:T1,lerp:Qo,damp:w1,pingpong:A1,smoothstep:R1,smootherstep:C1,randInt:P1,randFloat:I1,randFloatSpread:L1,seededRandom:D1,degToRad:N1,radToDeg:U1,isPowerOfTwo:F1,ceilPowerOfTwo:O1,floorPowerOfTwo:z1,setQuaternionFromProperEuler:B1,normalize:Te,denormalize:di},At=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let g=1-a,x=l*f+c*d+h*p+u*m,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let M=Math.sqrt(y),b=Math.atan2(M,x*v);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+m*_,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wu.copy(this).projectOnVector(t),this.sub(wu)}reflect(t){return this.sub(wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new O,fp=new Ye,ae=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],x=i[6],v=i[1],y=i[4],_=i[7],M=i[2],b=i[5],E=i[8];return s[0]=o*m+a*v+l*M,s[3]=o*g+a*y+l*b,s[6]=o*x+a*_+l*E,s[1]=c*m+h*v+u*M,s[4]=c*g+h*y+u*b,s[7]=c*x+h*_+u*E,s[2]=f*m+d*v+p*M,s[5]=f*g+d*y+p*b,s[8]=f*x+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Au.makeScale(t,e)),this}rotate(t){return this.premultiply(Au.makeRotation(-t)),this}translate(t,e){return this.premultiply(Au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Au=new ae;function If(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Xr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Tm(){let r=Xr("canvas");return r.style.display="block",r}var dp={};function jr(r){r in dp||(dp[r]=!0,console.warn(r))}function wm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var pp=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mp=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k1(){let r={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Se&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=Gr(i.r),i.g=Gr(i.g),i.b=Gr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?ta:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xn]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}var he=k1();function $i(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Cr,qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Xr("canvas")),Cr.width=t.width,Cr.height=t.height;let i=Cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H1=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ru(i[o].image)):s.push(Ru(i[o]))}else s=Ru(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ru(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V1=0,Cu=new O,$e=class r extends Zi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ti,i=Ti,s=Ve,o=Qn,a=Fn,l=ti,c=r.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=mi(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=vf;$e.DEFAULT_ANISOTROPY=1;var fe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,M=(x+1)/2,b=(h+f)/4,E=(u+m)/4,A=(p+g)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=E/n):_>M?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=A/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=E/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new $e(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Go),gc.subVectors(this.max,Go),Pr.subVectors(t.a,Go),Ir.subVectors(t.b,Go),Lr.subVectors(t.c,Go),fs.subVectors(Ir,Pr),ds.subVectors(Lr,Ir),Fs.subVectors(Pr,Lr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Fs.z,Fs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Fs.z,0,-Fs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Fs.y,Fs.x,0];return!Pu(e,Pr,Ir,Lr,gc)||(e=[1,0,0,0,1,0,0,0,1],!Pu(e,Pr,Ir,Lr,gc))?!1:(xc.crossVectors(fs,ds),e=[xc.x,xc.y,xc.z],Pu(e,Pr,Ir,Lr,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new O,new O,new O,new O,new O,new O,new O,new O],hi=new O,mc=new Ze,Pr=new O,Ir=new O,Lr=new O,fs=new O,ds=new O,Fs=new O,Go=new O,gc=new O,xc=new O,Os=new O;function Pu(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Os.fromArray(r,s);let a=i.x*Math.abs(Os.x)+i.y*Math.abs(Os.y)+i.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var G1=new Ze,Wo=new O,Iu=new O,dn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G1.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(Iu)),this.expandByPoint(Wo.copy(t.center).sub(Iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wi=new O,Lu=new O,vc=new O,ps=new O,Du=new O,_c=new O,Nu=new O,js=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lu.copy(t).add(e).multiplyScalar(.5),vc.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(Lu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(vc),a=ps.dot(this.direction),l=-ps.dot(vc),c=ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lu).addScaledVector(vc,f),d}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,i,s){Du.subVectors(e,t),_c.subVectors(n,t),Nu.crossVectors(Du,_c);let o=this.direction.dot(Nu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,t);let l=a*this.direction.dot(_c.crossVectors(ps,_c));if(l<0)return null;let c=a*this.direction.dot(Du.cross(ps));if(c<0||l+c>o)return null;let h=-a*ps.dot(Nu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,p,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,m,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Dr.setFromMatrixColumn(t,0).length(),s=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W1,t,q1)}lookAt(t,e,n){let i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ms.crossVectors(n,$n),ms.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ms.crossVectors(n,$n)),ms.normalize(),yc.crossVectors($n,ms),i[0]=ms.x,i[4]=yc.x,i[8]=$n.x,i[1]=ms.y,i[5]=yc.y,i[9]=$n.y,i[2]=ms.z,i[6]=yc.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],y=n[7],_=n[11],M=n[15],b=i[0],E=i[4],A=i[8],S=i[12],T=i[1],R=i[5],C=i[9],I=i[13],F=i[2],z=i[6],H=i[10],Z=i[14],B=i[3],N=i[7],G=i[11],V=i[15];return s[0]=o*b+a*T+l*F+c*B,s[4]=o*E+a*R+l*z+c*N,s[8]=o*A+a*C+l*H+c*G,s[12]=o*S+a*I+l*Z+c*V,s[1]=h*b+u*T+f*F+d*B,s[5]=h*E+u*R+f*z+d*N,s[9]=h*A+u*C+f*H+d*G,s[13]=h*S+u*I+f*Z+d*V,s[2]=p*b+m*T+g*F+x*B,s[6]=p*E+m*R+g*z+x*N,s[10]=p*A+m*C+g*H+x*G,s[14]=p*S+m*I+g*Z+x*V,s[3]=v*b+y*T+_*F+M*B,s[7]=v*E+y*R+_*z+M*N,s[11]=v*A+y*C+_*H+M*G,s[15]=v*S+y*I+_*Z+M*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15];return p*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+m*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+x*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],v=u*g*c-m*f*c+m*l*d-a*g*d-u*l*x+a*f*x,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*x-o*f*x,_=h*m*c-p*u*c+p*a*d-o*m*d-h*a*x+o*u*x,M=p*u*l-h*m*l-p*a*f+o*m*f+h*a*g-o*u*g,b=e*v+n*y+i*_+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=v*E,t[1]=(m*f*s-u*g*s-m*i*d+n*g*d+u*i*x-n*f*x)*E,t[2]=(a*g*s-m*l*s+m*i*c-n*g*c-a*i*x+n*l*x)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=y*E,t[5]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*x+e*f*x)*E,t[6]=(p*l*s-o*g*s-p*i*c+e*g*c+o*i*x-e*l*x)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=_*E,t[9]=(p*u*s-h*m*s-p*n*d+e*m*d+h*n*x-e*u*x)*E,t[10]=(o*m*s-p*a*s+p*n*c-e*m*c-o*n*x+e*a*x)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=M*E,t[13]=(h*m*i-p*u*i+p*n*f-e*m*f-h*n*g+e*u*g)*E,t[14]=(p*a*i-o*m*i-p*n*l+e*m*l+o*n*g-e*a*g)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,p=s*u,m=o*h,g=o*u,x=a*u,v=l*c,y=l*h,_=l*u,M=n.x,b=n.y,E=n.z;return i[0]=(1-(m+x))*M,i[1]=(d+_)*M,i[2]=(p-y)*M,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+x))*b,i[6]=(g+v)*b,i[7]=0,i[8]=(p+y)*E,i[9]=(g-v)*E,i[10]=(1-(f+m))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Dr.set(i[0],i[1],i[2]).length(),o=Dr.set(i[4],i[5],i[6]).length(),a=Dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ui.copy(this);let c=1/s,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=pi,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===pi)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ea)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===pi)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ea)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new O,ui=new kt,W1=new O(0,0,0),q1=new O(1,1,1),ms=new O,yc=new O,$n=new O,gp=new kt,xp=new Ye,qn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xp.setFromEuler(this),this.setFromQuaternion(xp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X1=0,vp=new O,Nr=new Ye,qi=new kt,Mc=new O,qo=new O,j1=new O,Y1=new Ye,_p=new O(1,0,0),yp=new O(0,1,0),Mp=new O(0,0,1),bp={type:"added"},$1={type:"removed"},Ur={type:"childadded",child:null},Uu={type:"childremoved",child:null},ze=class r extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new qn,n=new Ye,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new ae}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(_p,t)}rotateY(t){return this.rotateOnAxis(yp,t)}rotateZ(t){return this.rotateOnAxis(Mp,t)}translateOnAxis(t,e){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_p,t)}translateY(t){return this.translateOnAxis(yp,t)}translateZ(t){return this.translateOnAxis(Mp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mc.copy(t):Mc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(qo,Mc,this.up):qi.lookAt(Mc,qo,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Nr.setFromRotationMatrix(qi),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($1),Uu.child=t,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,j1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Y1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new O(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new O,Xi=new O,Fu=new O,ji=new O,Fr=new O,Or=new O,Sp=new O,Ou=new O,zu=new O,Bu=new O,ku=new fe,Hu=new fe,Vu=new fe,vs=class r{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){fi.subVectors(i,e),Xi.subVectors(n,e),Fu.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(Xi),l=fi.dot(Fu),c=Xi.dot(Xi),h=Xi.dot(Fu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ku.setScalar(0),Hu.setScalar(0),Vu.setScalar(0),ku.fromBufferAttribute(t,e),Hu.fromBufferAttribute(t,n),Vu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ku,s.x),o.addScaledVector(Hu,s.y),o.addScaledVector(Vu,s.z),o}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),Xi.subVectors(t,e),fi.cross(Xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),fi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Fr.subVectors(i,n),Or.subVectors(s,n),Ou.subVectors(t,n);let l=Fr.dot(Ou),c=Or.dot(Ou);if(l<=0&&c<=0)return e.copy(n);zu.subVectors(t,i);let h=Fr.dot(zu),u=Or.dot(zu);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fr,o);Bu.subVectors(t,s);let d=Fr.dot(Bu),p=Or.dot(Bu);if(p>=0&&d<=p)return e.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Or,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Sp.subVectors(s,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Sp,a);let x=1/(g+m+f);return o=m*x,a=f*x,e.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Gu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Cf(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Gu(o,s,t+1/3),this.g=Gu(o,s,t),this.b=Gu(o,s,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Am[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return he.workingToColorSpace(wn.copy(this),t),Math.round(ue(wn.r*255,0,255))*65536+Math.round(ue(wn.g*255,0,255))*256+Math.round(ue(wn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,s=wn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Le){he.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,i=wn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(bc);let n=Qo(gs.h,bc.h,e),i=Qo(gs.s,bc.s,e),s=Qo(gs.l,bc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Tt;Tt.NAMES=Am;var Z1=0,An=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Hs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},We=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new O,Sc=new At,K1=0,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var ia=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},J1=0,ii=new kt,Wu=new ze,zr=new O,Zn=new Ze,Xo=new Ze,un=new O,Jt=class r extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Wu.lookAt(t),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Zn.min,Xo.min),Zn.expandByPoint(un),un.addVectors(Zn.max,Xo.max),Zn.expandByPoint(un)):(Zn.expandByPoint(Xo.min),Zn.expandByPoint(Xo.max))}Zn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)un.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(un));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(t,c),un.add(zr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let c=new O,h=new O,u=new O,f=new At,d=new At,p=new At,m=new O,g=new O;function x(A,S,T){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,T),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,T),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(m),a[S].add(m),a[T].add(m),l[A].add(g),l[S].add(g),l[T].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,S=v.length;A<S;++A){let T=v[A],R=T.start,C=T.count;for(let I=R,F=R+C;I<F;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new O,_=new O,M=new O,b=new O;function E(A){M.fromBufferAttribute(i,A),b.copy(M);let S=a[A];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(b,S);let R=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,S=v.length;A<S;++A){let T=v[A],R=T.start,C=T.count;for(let I=R,F=R+C;I<F;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ep=new kt,zs=new js,Ec=new dn,Tp=new O,Tc=new O,wc=new O,Ac=new O,qu=new O,Rc=new O,wp=new O,Cc=new O,re=class extends ze{constructor(t=new Jt,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Rc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(qu.fromBufferAttribute(u,t),o?Rc.addScaledVector(qu,h):Rc.addScaledVector(qu.sub(e),h))}e.add(Rc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(s),zs.copy(t.ray).recast(t.near),!(Ec.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ec,Tp)===null||zs.origin.distanceToSquared(Tp)>(t.far-t.near)**2))&&(Ep.copy(s).invert(),zs.copy(t.ray).applyMatrix4(Ep),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let b=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);i=Pc(this,x,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=Pc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let b=_,E=_+1,A=_+2;i=Pc(this,x,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=g,y=g+1,_=g+2;i=Pc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Q1(r,t,e,n,i,s,o,a){let l;if(t.side===Un?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===gi,a),l===null)return null;Cc.copy(a),Cc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Cc);return c<e.near||c>e.far?null:{distance:c,point:Cc.clone(),object:r}}function Pc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Tc),r.getVertexPosition(l,wc),r.getVertexPosition(c,Ac);let h=Q1(r,t,e,n,Tc,wc,Ac,wp);if(h){let u=new O;vs.getBarycoord(wp,Tc,wc,Ac,u),i&&(h.uv=vs.getInterpolatedAttribute(i,a,l,c,u,new At)),s&&(h.uv1=vs.getInterpolatedAttribute(s,a,l,c,u,new At)),o&&(h.normal=vs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};vs.getNormal(Tc,wc,Ac,f.normal),h.face=f,h.barycoord=u}return h}var nn=class r extends Jt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function p(m,g,x,v,y,_,M,b,E,A,S){let T=_/E,R=M/A,C=_/2,I=M/2,F=b/2,z=E+1,H=A+1,Z=0,B=0,N=new O;for(let G=0;G<H;G++){let V=G*R-I;for(let Q=0;Q<z;Q++){let at=Q*T-C;N[m]=at*v,N[g]=V*y,N[x]=F,c.push(N.x,N.y,N.z),N[m]=0,N[g]=0,N[x]=b>0?1:-1,h.push(N.x,N.y,N.z),u.push(Q/E),u.push(1-G/A),Z+=1}}for(let G=0;G<A;G++)for(let V=0;V<E;V++){let Q=f+V+z*G,at=f+V+z*(G+1),$=f+(V+1)+z*(G+1),K=f+(V+1)+z*G;l.push(Q,at,K),l.push(at,$,K),B+=6}a.addGroup(d,B,S),d+=B,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Cn(r){let t={};for(let e=0;e<r.length;e++){let n=ar(r[e]);for(let i in n)t[i]=n[i]}return t}function tx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Lf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var _n={clone:ar,merge:Cn},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ra=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new O,Ap=new At,Rp=new At,Qe=class extends ra{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Ap,Rp),e.subVectors(Rp,Ap)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,kr=1,Yc=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(Br,kr,t,e);i.layers=this.layers,this.add(i);let s=new Qe(Br,kr,t,e);s.layers=this.layers,this.add(s);let o=new Qe(Br,kr,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Br,kr,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Br,kr,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Br,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oa=class extends $e{constructor(t=[],e=ir,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$r=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new oa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),s=new me({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:en});s.uniforms.tEquirect.value=e;let o=new re(i,s),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Ve),new Yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Qt=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},aa=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new O,Qr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cp=new O,Pp=new fe,Ip=new fe,sx=new O,Lp=new kt,Ic=new O,Xu=new dn,Dp=new kt,ju=new js,ca=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ze),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ic),this.boundingBox.expandByPoint(Ic)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ic),this.boundingSphere.expandByPoint(Ic)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xu.copy(this.boundingSphere),Xu.applyMatrix4(i),t.ray.intersectsSphere(Xu)!==!1&&(Dp.copy(i).invert(),ju.copy(t.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ju)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Pp.fromBufferAttribute(i.attributes.skinIndex,t),Ip.fromBufferAttribute(i.attributes.skinWeight,t),Cp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Ip.getComponent(s);if(o!==0){let a=Pp.getComponent(s);Lp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sx.copy(Cp).applyMatrix4(Lp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},to=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends $e{constructor(t=null,e=1,n=1,i,s,o,a,l,c=tn,h=tn,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new kt,rx=new kt,la=class r{constructor(t=[],e=[]){this.uuid=mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:rx;Np.multiplyMatrices(a,e[s]),Np.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vn(e,t,t,Fn,ri);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new to),this.bones.push(o),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},sn=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new kt,Up=new kt,Lc=[],Fp=new Ze,ox=new kt,jo=new re,Yo=new dn,pn=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Fp.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Fp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Yo.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),t.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hr),Up.multiplyMatrices(n,Hr),jo.matrixWorld=Up,jo.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){let l=Lc[o];l.instanceId=s,l.object=this,e.push(l)}Lc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,lo,ri));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yu=new O,ax=new O,cx=new ae,Ei=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yu.subVectors(n,e).cross(ax.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cx.getNormalMatrix(t),i=this.coplanarPoint(Yu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new dn,lx=new At(.5,.5),Dc=new O,Ki=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,s=new Ei,o=new Ei){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],y=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-o,d-h,x-p,M-v).normalize(),i[1].setComponents(c+o,d+h,x+p,M+v).normalize(),i[2].setComponents(c+a,d+u,x+m,M+y).normalize(),i[3].setComponents(c-a,d-u,x-m,M-y).normalize(),n)i[4].setComponents(l,f,g,_).normalize(),i[5].setComponents(c-l,d-f,x-g,M-_).normalize();else if(i[4].setComponents(c-l,d-f,x-g,M-_).normalize(),e===pi)i[5].setComponents(c+l,d+f,x+g,M+_).normalize();else if(e===ea)i[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=lx.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Dc.x=i.normal.x>0?t.max.x:t.min.x,Dc.y=i.normal.y>0?t.max.y:t.min.y,Dc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _s=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$c=new O,Zc=new O,Op=new kt,$o=new js,Nc=new dn,$u=new O,zp=new O,Ys=class extends ze{constructor(t=new Jt,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)$c.fromBufferAttribute(e,i-1),Zc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$c.distanceTo(Zc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(i),Nc.radius+=s,t.ray.intersectsSphere(Nc)===!1)return;Op.copy(i).invert(),$o.copy(t.ray).applyMatrix4(Op);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let x=h.getX(m),v=h.getX(m+1),y=Uc(this,t,$o,l,x,v,m);y&&e.push(y)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(d),x=Uc(this,t,$o,l,m,g,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let x=Uc(this,t,$o,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=Uc(this,t,$o,l,p-1,d,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Uc(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if($c.fromBufferAttribute(a,i),Zc.fromBufferAttribute(a,s),e.distanceSqToSegment($c,Zc,$u,zp)>n)return;$u.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo($u);if(!(c<t.near||c>t.far))return{distance:c,point:zp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Bp=new O,kp=new O,xi=class extends Ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Bp.fromBufferAttribute(e,i),kp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bp.distanceTo(kp);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ha=class extends Ys{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ys=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hp=new kt,rf=new js,Fc=new dn,Oc=new O,Ms=class extends ze{constructor(t=new Jt,e=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(i),Fc.radius+=s,t.ray.intersectsSphere(Fc)===!1)return;Hp.copy(i).invert(),rf.copy(t.ray).applyMatrix4(Hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,m=d;p<m;p++){let g=c.getX(p);Oc.fromBufferAttribute(u,g),Vp(Oc,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,m=d;p<m;p++)Oc.fromBufferAttribute(u,p),Vp(Oc,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Vp(r,t,e,n,i,s,o){let a=rf.distanceSqToPoint(r);if(a<e){let l=new O;rf.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jn=class extends $e{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends $e{constructor(t,e,n=Ss,i,s,o,a=tn,l=tn,c,h=qr,u=1){if(h!==qr&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ua=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Zs=class r extends Jt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new O,h=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class r extends Jt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,m=[],g=n/2,x=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function v(){let _=new O,M=new O,b=0,E=(e-t)/n;for(let A=0;A<=s;A++){let S=[],T=A/s,R=T*(e-t)+t;for(let C=0;C<=i;C++){let I=C/i,F=I*l+a,z=Math.sin(F),H=Math.cos(F);M.x=R*z,M.y=-T*n+g,M.z=R*H,u.push(M.x,M.y,M.z),_.set(z,E,H).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-T),S.push(p++)}m.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){let T=m[S][A],R=m[S+1][A],C=m[S+1][A+1],I=m[S][A+1];(t>0||S!==0)&&(h.push(T,R,I),b+=3),(e>0||S!==s-1)&&(h.push(R,C,I),b+=3)}c.addGroup(x,b,0),x+=b}function y(_){let M=p,b=new At,E=new O,A=0,S=_===!0?t:e,T=_===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=i;C++){let F=C/i*l+a,z=Math.cos(F),H=Math.sin(F);E.x=S*H,E.y=g*T,E.z=S*z,u.push(E.x,E.y,E.z),f.push(0,T,0),b.x=z*.5+.5,b.y=H*.5*T+.5,d.push(b.x,b.y),p++}for(let C=0;C<i;C++){let I=M+C,F=R+C;_===!0?h.push(F,F+1,I):h.push(F+1,F,I),A+=3}c.addGroup(x,A,_===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class r extends Ne{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function hx(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Rm(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=mx(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return fa(s,o,e,a,l,c,0),o}function Rm(r,t,e,n,i){let s;if(i===wx(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Gp(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Gp(o/n|0,r[o],r[o+1],s);return s&&eo(s,s.next)&&(pa(s),s=s.next),s}function Js(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||Oe(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(r,t,e,n,i,s,o){if(!r)return;!o&&s&&yx(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?fx(r,n,i,s):ux(r)){t.push(l.i,r.i,c.i),pa(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=dx(Js(r),t),fa(r,t,e,n,i,s,2)):o===2&&px(r,t,e,n,i,s):fa(Js(r),t,e,n,i,s,1);break}}}function ux(r){let t=r.prev,e=r,n=r.next;if(Oe(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ko(i,a,s,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fx(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Oe(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),m=Math.max(a,l,c),g=Math.max(h,u,f),x=of(d,p,t,e,n),v=of(m,g,t,e,n),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=x&&_&&_.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ko(a,h,l,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ko(a,h,l,u,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ko(a,h,l,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ko(a,h,l,u,c,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dx(r,t){let e=r;do{let n=e.prev,i=e.next.next;!eo(n,i)&&Pm(n,e,e.next,i)&&da(n,i)&&da(i,n)&&(t.push(n.i,e.i,i.i),pa(e),pa(e.next),e=r=i),e=e.next}while(e!==r);return Js(e)}function px(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let l=Im(o,a);o=Js(o,o.next),l=Js(l,l.next),fa(o,t,e,n,i,s,0),fa(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function mx(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Rm(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(bx(c))}i.sort(gx);for(let s=0;s<i.length;s++)e=xx(i[s],e);return e}function gx(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function xx(r,t){let e=vx(r,t);if(!e)return t;let n=Im(e,r);return Js(n,n.next),Js(e,e.next)}function vx(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(eo(r,e))return e;do{if(eo(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cm(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);da(e,r)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&_x(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function _x(r,t){return Oe(r.prev,r,t.prev)<0&&Oe(t.next,r,r.next)<0}function yx(r,t,e,n){let i=r;do i.z===0&&(i.z=of(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Mx(i)}function Mx(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function of(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function bx(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Cm(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ko(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Cm(r,t,e,n,i,s,o,a)}function Sx(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Ex(r,t)&&(da(r,t)&&da(t,r)&&Tx(r,t)&&(Oe(r.prev,r,t.prev)||Oe(r,t.prev,t))||eo(r,t)&&Oe(r.prev,r,r.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function eo(r,t){return r.x===t.x&&r.y===t.y}function Pm(r,t,e,n){let i=Bc(Oe(r,t,e)),s=Bc(Oe(r,t,n)),o=Bc(Oe(e,n,r)),a=Bc(Oe(e,n,t));return!!(i!==s&&o!==a||i===0&&zc(r,e,t)||s===0&&zc(r,n,t)||o===0&&zc(e,r,n)||a===0&&zc(e,t,n))}function zc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Bc(r){return r>0?1:r<0?-1:0}function Ex(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Pm(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function da(r,t){return Oe(r.prev,r,r.next)<0?Oe(r,t,r.next)>=0&&Oe(r,r.prev,t)>=0:Oe(r,t,r.prev)<0||Oe(r,r.next,t)<0}function Tx(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Im(r,t){let e=af(r.i,r.x,r.y),n=af(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Gp(r,t,e,n){let i=af(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function af(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wx(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var cf=class{static triangulate(t,e,n=2){return hx(t,e,n)}},Qs=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Wp(t),qp(n,t);let o=t.length;e.forEach(Wp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,qp(n,e[l]);let a=cf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Wp(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function qp(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ma=class r extends Jt{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,f=new At,d=new O,p=new O,m=new O,g=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-g,d.z=x*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-g,d.z=x*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*i,_=Math.sin(y),M=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);let E=l[3*b+0]*_,A=l[3*b+1],S=l[3*b+0]*M;c.push(E,A,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,b=_+t.length,E=_+t.length+1,A=_+1;s.push(M,b,A),s.push(E,A,b)}this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Dn=class r extends Jt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let x=0;x<h;x++){let v=x*f-o;for(let y=0;y<c;y++){let _=y*u-s;p.push(_,-v,0),m.push(0,0,1),g.push(y/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let y=v+c*x,_=v+c*(x+1),M=v+1+c*(x+1),b=v+1+c*x;d.push(y,_,b),d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(m,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nn=class r extends Jt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],y=x/n,_=0;x===0&&o===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(i+b*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+b*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(b+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let y=h[x][v+1],_=h[x][v],M=h[x+1][v],b=h[x+1][v+1];(x!==0||o>0)&&d.push(y,_,b),(x!==n-1||l<Math.PI)&&d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(m,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ga=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends Be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xa=class extends An{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Rn=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},no=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kc(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ax(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rx(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Xp(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Lm(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends Ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ef:s=t,a=2*e-n;break;case nf:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ef:o=t,l=2*n-e;break;case nf:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*m+.5*p,_=d*g-d*m;for(let M=0;M!==a;++M)s[M]=x*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[u+M];return s}},Qc=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},tl=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ax(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ws;var Qi=class extends Xn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}};va.prototype.ValueTypeName="color";var Ai=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}};Ai.prototype.ValueTypeName="number";var el=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ri=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Xn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Gs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Xn{constructor(t,e,n,i){super(t,e,n,i)}};Ci.prototype.ValueTypeName="vector";var _a=class{constructor(t="",e=-1,n=[],i=mm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Px(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(Xn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Rx(l);l=Xp(l,1,h),c=Xp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ai(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,m){if(d.length!==0){let g=[],x=[];Lm(d,g,x,p),g.length!==0&&m.push(new u(f,g,x))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let m=0;m<f[p].morphTargets.length;m++)d[f[p].morphTargets[m]]=-1;for(let m in d){let g=[],x=[];for(let v=0;v!==f[p].morphTargets.length;++v){let y=f[p];g.push(y.time),x.push(y.morphTarget===m?1:0)}i.push(new Ai(".morphTargetInfluence["+m+"]",g,x))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(Ci,d+".position",f,"pos",i),n(Ri,d+".quaternion",f,"rot",i),n(Ci,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Cx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return va;case"quaternion":return Ri;case"bool":case"boolean":return Qi;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Px(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Cx(r.type);if(r.times===void 0){let e=[],n=[];Lm(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var wi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},nl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dm=new nl,Pi=class{constructor(t){this.manager=t!==void 0?t:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},lf=class extends Error{constructor(t,e){super(t),this.response=e}},io=class extends Pi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=wi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Yi[t]!==void 0){Yi[t].push({onLoad:e,onProgress:n,onError:i});return}Yi[t]=[],Yi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Yi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,m=0,g=new ReadableStream({start(x){v();function v(){u.read().then(({done:y,value:_})=>{if(y)x.close();else{m+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let b=0,E=h.length;b<E;b++){let A=h[b];A.onProgress&&A.onProgress(M)}x.enqueue(_),v()}},y=>{x.error(y)})}}});return new Response(g)}else throw new lf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${t}`,c);let h=Yi[t];delete Yi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Yi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Yi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,il=class extends Pi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=wi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Xr("img");function l(){h(),e&&e(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),wi.remove(`image:${t}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Vr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var ya=class extends Pi{constructor(t){super(t)}load(t,e,n,i){let s=new $e,o=new il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},so=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Zu=new kt,jp=new O,Yp=new O,Ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),Yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yp),e.updateMatrixWorld(),Zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hf=class extends Ma{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},tr=class extends so{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new hf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},$p=new kt,Zo=new O,Ku=new O,uf=class extends Ma{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Zo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zo),Ku.copy(n.position),Ku.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ku),n.updateMatrixWorld(),i.makeTranslation(-Zo.x,-Zo.y,-Zo.z),$p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($p,n.coordinateSystem,n.reversedDepth)}},ba=class extends so{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vi=class extends ra{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ff=class extends Ma{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new ff}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var es=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ro=class extends Jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ju=new WeakMap,bs=class extends Pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=wi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(Ju.has(o)===!0)i&&i(Ju.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Ju.set(l,c),wi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});wi.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Sa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Df="\\[\\]\\.:\\/",Ix=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",Lx="[^"+Df.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Nx=/(WCOD+)?/.source.replace("WCOD",Lx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),Ox=new RegExp("^"+Dx+Nx+Ux+Fx+"$"),zx=["material","materials","bones","map"],df=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(t){let e=Ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);zx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=df;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CS=new Float32Array(1);function Uf(r,t,e,n){let i=Bx(n);switch(e){case Sf:return r*t;case lo:return r*t/i.components*i.byteLength;case wl:return r*t/i.components*i.byteLength;case Tf:return r*t*2/i.components*i.byteLength;case Al:return r*t*2/i.components*i.byteLength;case Ef:return r*t*3/i.components*i.byteLength;case Fn:return r*t*4/i.components*i.byteLength;case Rl:return r*t*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(r,16)*Math.max(t,8)/4;case Cl:case Il:return Math.max(r,8)*Math.max(t,8)/2;case Dl:case Nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Kl:case Jl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ql:case th:return Math.ceil(r/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bx(r){switch(r){case ti:case _f:return{byteLength:1,components:1};case co:case yf:case gn:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Ss:case Sl:case ri:return{byteLength:4,components:1};case Mf:case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function i0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hx(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],m=u[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let m=u[d];r.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zx=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dv=`uniform bool receiveShadow;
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
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bv=`PhysicalMaterial material;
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
#endif`,kv=`struct PhysicalMaterial {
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
}`,Hv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,oy=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,cy=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,hy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,dy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,vy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Vx,alphahash_pars_fragment:Gx,alphamap_fragment:Wx,alphamap_pars_fragment:qx,alphatest_fragment:Xx,alphatest_pars_fragment:jx,aomap_fragment:Yx,aomap_pars_fragment:$x,batching_pars_vertex:Zx,batching_vertex:Kx,begin_vertex:Jx,beginnormal_vertex:Qx,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:ov,color_fragment:av,color_pars_fragment:cv,color_pars_vertex:lv,color_vertex:hv,common:uv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:dv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:xv,colorspace_fragment:vv,colorspace_pars_fragment:_v,envmap_fragment:yv,envmap_common_pars_fragment:Mv,envmap_pars_fragment:bv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Nv,envmap_vertex:Ev,fog_vertex:Tv,fog_pars_vertex:wv,fog_fragment:Av,fog_pars_fragment:Rv,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Dv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Ov,lights_phong_pars_fragment:zv,lights_physical_fragment:Bv,lights_physical_pars_fragment:kv,lights_fragment_begin:Hv,lights_fragment_maps:Vv,lights_fragment_end:Gv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:jv,map_fragment:Yv,map_pars_fragment:$v,map_particle_fragment:Zv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:o_,normal_pars_fragment:a_,normal_pars_vertex:c_,normal_vertex:l_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:x_,project_vertex:v_,dithering_fragment:__,dithering_pars_fragment:y_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:E_,shadowmap_vertex:T_,shadowmask_pars_fragment:w_,skinbase_vertex:A_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:P_,specularmap_fragment:I_,specularmap_pars_fragment:L_,tonemapping_fragment:D_,tonemapping_pars_fragment:N_,transmission_fragment:U_,transmission_pars_fragment:F_,uv_pars_fragment:O_,uv_pars_vertex:z_,uv_vertex:B_,worldpos_vertex:k_,background_vert:H_,background_frag:V_,backgroundCube_vert:G_,backgroundCube_frag:W_,cube_vert:q_,cube_frag:X_,depth_vert:j_,depth_frag:Y_,distanceRGBA_vert:$_,distanceRGBA_frag:Z_,equirect_vert:K_,equirect_frag:J_,linedashed_vert:Q_,linedashed_frag:ty,meshbasic_vert:ey,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:oy,meshnormal_vert:ay,meshnormal_frag:cy,meshphong_vert:ly,meshphong_frag:hy,meshphysical_vert:uy,meshphysical_frag:fy,meshtoon_vert:dy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:xy,shadow_frag:vy,sprite_vert:_y,sprite_frag:yy},Et={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Li={basic:{uniforms:Cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Cn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Cn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Cn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Cn([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Cn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Cn([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Cn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Cn([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Cn([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Cn([Et.lights,Et.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Li.physical={uniforms:Cn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var sh={r:0,b:0,g:0},cr=new qn,My=new kt;function by(r,t,e,n,i,s,o){let a=new Tt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function m(y){let _=!1,M=p(y);M===null?x(a,l):M&&M.isColor&&(x(M,1),_=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===wa)?(h===void 0&&(h=new re(new nn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:ar(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),cr.copy(_.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(My.makeRotationFromEuler(cr)),h.material.toneMapped=he.getTransfer(M.colorSpace)!==Se,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new re(new Dn(2,2),new me({name:"BackgroundMaterial",uniforms:ar(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=he.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function x(y,_){y.getRGB(sh,Lf(r)),n.buffers.color.setClear(sh.r,sh.g,sh.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,x(a,l)},render:m,addToRenderList:g,dispose:v}}function Sy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(T,R,C,I,F){let z=!1,H=u(I,C,R);s!==H&&(s=H,c(s.object)),z=d(T,I,C,F),z&&p(T,I,C,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(T,R,C,I),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(T){return r.bindVertexArray(T)}function h(T){return r.deleteVertexArray(T)}function u(T,R,C){let I=C.wireframe===!0,F=n[T.id];F===void 0&&(F={},n[T.id]=F);let z=F[R.id];z===void 0&&(z={},F[R.id]=z);let H=z[I];return H===void 0&&(H=f(l()),z[I]=H),H}function f(T){let R=[],C=[],I=[];for(let F=0;F<e;F++)R[F]=0,C[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:I,object:T,attributes:{},index:null}}function d(T,R,C,I){let F=s.attributes,z=R.attributes,H=0,Z=C.getAttributes();for(let B in Z)if(Z[B].location>=0){let G=F[B],V=z[B];if(V===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),G===void 0||G.attribute!==V||V&&G.data!==V.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function p(T,R,C,I){let F={},z=R.attributes,H=0,Z=C.getAttributes();for(let B in Z)if(Z[B].location>=0){let G=z[B];G===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(G=T.instanceColor));let V={};V.attribute=G,G&&G.data&&(V.data=G.data),F[B]=V,H++}s.attributes=F,s.attributesNum=H,s.index=I}function m(){let T=s.newAttributes;for(let R=0,C=T.length;R<C;R++)T[R]=0}function g(T){x(T,0)}function x(T,R){let C=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;C[T]=1,I[T]===0&&(r.enableVertexAttribArray(T),I[T]=1),F[T]!==R&&(r.vertexAttribDivisor(T,R),F[T]=R)}function v(){let T=s.newAttributes,R=s.enabledAttributes;for(let C=0,I=R.length;C<I;C++)R[C]!==T[C]&&(r.disableVertexAttribArray(C),R[C]=0)}function y(T,R,C,I,F,z,H){H===!0?r.vertexAttribIPointer(T,R,C,F,z):r.vertexAttribPointer(T,R,C,I,F,z)}function _(T,R,C,I){m();let F=I.attributes,z=C.getAttributes(),H=R.defaultAttributeValues;for(let Z in z){let B=z[Z];if(B.location>=0){let N=F[Z];if(N===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),N!==void 0){let G=N.normalized,V=N.itemSize,Q=t.get(N);if(Q===void 0)continue;let at=Q.buffer,$=Q.type,K=Q.bytesPerElement,X=$===r.INT||$===r.UNSIGNED_INT||N.gpuType===Sl;if(N.isInterleavedBufferAttribute){let it=N.data,lt=it.stride,Mt=N.offset;if(it.isInstancedInterleavedBuffer){for(let ct=0;ct<B.locationSize;ct++)x(B.location+ct,it.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct);r.bindBuffer(r.ARRAY_BUFFER,at);for(let ct=0;ct<B.locationSize;ct++)y(B.location+ct,V/B.locationSize,$,G,lt*K,(Mt+V/B.locationSize*ct)*K,X)}else{if(N.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)x(B.location+it,N.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let it=0;it<B.locationSize;it++)g(B.location+it);r.bindBuffer(r.ARRAY_BUFFER,at);for(let it=0;it<B.locationSize;it++)y(B.location+it,V/B.locationSize,$,G,V*K,V/B.locationSize*it*K,X)}}else if(H!==void 0){let G=H[Z];if(G!==void 0)switch(G.length){case 2:r.vertexAttrib2fv(B.location,G);break;case 3:r.vertexAttrib3fv(B.location,G);break;case 4:r.vertexAttrib4fv(B.location,G);break;default:r.vertexAttrib1fv(B.location,G)}}}}v()}function M(){A();for(let T in n){let R=n[T];for(let C in R){let I=R[C];for(let F in I)h(I[F].object),delete I[F];delete R[C]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let C in R){let I=R[C];for(let F in I)h(I[F].object),delete I[F];delete R[C]}delete n[T.id]}function E(T){for(let R in n){let C=n[R];if(C[T.id]===void 0)continue;let I=C[T.id];for(let F in I)h(I[F].object),delete I[F];delete C[T.id]}}function A(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function Ey(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m]*f[m];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ty(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Fn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ti&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ri&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function wy(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Ei,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,x=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,y=v*4,_=x.clippingState||null;l.value=_,_=h(p,f,y,d);for(let M=0;M!==y;++M)_[M]=e[M];x.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let x=d+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let y=0,_=d;y!==m;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Ay(r){let t=new WeakMap;function e(o,a){return a===rr?o.mapping=ir:a===Ml&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rr||a===Ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $r(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var fo=4,Nm=[.125,.215,.35,.446,.526,.582],ur=20,Ff=new vi,Um=new Tt,Of=null,zf=0,Bf=0,kf=!1,hr=(1+Math.sqrt(5))/2,uo=1/hr,Fm=[new O(-hr,uo,0),new O(hr,uo,0),new O(-uo,0,hr),new O(uo,0,hr),new O(0,hr,-uo),new O(0,hr,uo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ry=new O,mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Ry}=s;Of=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Bf=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Of,zf,Bf),this._renderer.xr.enabled=kf,t.scissorTest=!1,rh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Of=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Bf=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:gn,format:Fn,colorSpace:xn,depthBuffer:!1},i=Om(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(s)),this._blurMaterial=Py(s,t,e)}return i}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Ff)}_sceneToCubeUV(t,e,n,i,s){let l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Um),u.toneMapping=ns,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let m=new We({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new re(new nn,m),x=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,x=!0):(m.color.copy(Um),x=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let M=this._cubeSize;rh(i,_*M,y>2?M:0,M,M),u.setRenderTarget(i),x&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ir||t.mapping===sr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;rh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ff)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fm[(i-s-1)%Fm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ur-1),m=s/p,g=isFinite(s)?1+Math.floor(h*m):ur;g>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let x=[],v=0;for(let E=0;E<ur;++E){let A=E/m,S=Math.exp(-A*A/2);x.push(S),E===0?v+=S:E<g&&(v+=2*S)}for(let E=0;E<x.length;E++)x[E]=x[E]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=x,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[i],M=3*_*(i>y-fo?i-y+fo:0),b=4*(this._cubeSize-_);rh(e,M,b,3*_,2*_),l.setRenderTarget(e),l.render(u,Ff)}};function Cy(r){let t=[],e=[],n=[],i=r,s=r-fo+1+Nm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-fo?l=Nm[o-r+fo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,m=3,g=2,x=1,v=new Float32Array(m*p*d),y=new Float32Array(g*p*d),_=new Float32Array(x*p*d);for(let b=0;b<d;b++){let E=b%3*2/3-1,A=b>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(S,m*p*b),y.set(f,g*p*b);let T=[b,b,b,b,b,b];_.set(T,x*p*b)}let M=new Jt;M.setAttribute("position",new se(v,m)),M.setAttribute("uv",new se(y,g)),M.setAttribute("faceIndex",new se(_,x)),t.push(M),i>fo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Om(r,t,e){let n=new Ge(r,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rh(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Py(r,t,e){let n=new Float32Array(ur),i=new O(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function zm(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Bm(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function Iy(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rr||l===Ml,h=l===ir||l===sr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new mo(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new mo(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ly(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dy(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,m=0;if(d!==null){let v=d.array;m=d.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],b=v[y+1],E=v[y+2];f.push(M,b,b,E,E,M)}}else if(p!==void 0){let v=p.array;m=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,b=y+1,E=y+2;f.push(M,b,b,E,E,M)}}else return;let g=new(If(f)?sa:ia)(f,1);g.version=m;let x=s.get(u);x&&t.remove(x),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ny(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];e.update(g,n,1)}function u(f,d,p,m){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<f.length;x++)c(f[x]/o,d[x],m[x]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,m,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v]*m[v];e.update(x,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Uy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fy(r,t,e){let n=new WeakMap,i=new fe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*M*4*u),E=new Xs(b,_,M,u);E.type=ri,E.needsUpdate=!0;let A=y*4;for(let T=0;T<u;T++){let R=g[T],C=x[T],I=v[T],F=_*M*4*T;for(let z=0;z<R.count;z++){let H=z*A;d===!0&&(i.fromBufferAttribute(R,z),b[F+H+0]=i.x,b[F+H+1]=i.y,b[F+H+2]=i.z,b[F+H+3]=0),p===!0&&(i.fromBufferAttribute(C,z),b[F+H+4]=i.x,b[F+H+5]=i.y,b[F+H+6]=i.z,b[F+H+7]=0),m===!0&&(i.fromBufferAttribute(I,z),b[F+H+8]=i.x,b[F+H+9]=i.y,b[F+H+10]=i.z,b[F+H+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new At(_,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Oy(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var s0=new $e,km=new $s(1,1),r0=new Xs,o0=new jc,a0=new oa,Hm=[],Vm=[],Gm=new Float32Array(16),Wm=new Float32Array(9),qm=new Float32Array(4);function go(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Hm[i];if(s===void 0&&(s=new Float32Array(i),Hm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function rn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function on(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ch(r,t){let e=Vm[t];e===void 0&&(e=new Int32Array(t),Vm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function zy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function By(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2fv(this.addr,t),on(e,t)}}function ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;r.uniform3fv(this.addr,t),on(e,t)}}function Hy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4fv(this.addr,t),on(e,t)}}function Vy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;qm.set(n),r.uniformMatrix2fv(this.addr,!1,qm),on(e,n)}}function Gy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Wm.set(n),r.uniformMatrix3fv(this.addr,!1,Wm),on(e,n)}}function Wy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Gm.set(n),r.uniformMatrix4fv(this.addr,!1,Gm),on(e,n)}}function qy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Xy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2iv(this.addr,t),on(e,t)}}function jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3iv(this.addr,t),on(e,t)}}function Yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4iv(this.addr,t),on(e,t)}}function $y(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2uiv(this.addr,t),on(e,t)}}function Ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3uiv(this.addr,t),on(e,t)}}function Jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4uiv(this.addr,t),on(e,t)}}function Qy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(km.compareFunction=Af,s=km):s=s0,e.setTexture2D(t||s,i)}function tM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||o0,i)}function eM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||a0,i)}function nM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||r0,i)}function iM(r){switch(r){case 5126:return zy;case 35664:return By;case 35665:return ky;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return jy;case 35669:case 35673:return Yy;case 5125:return $y;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(r,t){r.uniform1fv(this.addr,t)}function rM(r,t){let e=go(t,this.size,2);r.uniform2fv(this.addr,e)}function oM(r,t){let e=go(t,this.size,3);r.uniform3fv(this.addr,e)}function aM(r,t){let e=go(t,this.size,4);r.uniform4fv(this.addr,e)}function cM(r,t){let e=go(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function lM(r,t){let e=go(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function hM(r,t){let e=go(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function uM(r,t){r.uniform1iv(this.addr,t)}function fM(r,t){r.uniform2iv(this.addr,t)}function dM(r,t){r.uniform3iv(this.addr,t)}function pM(r,t){r.uniform4iv(this.addr,t)}function mM(r,t){r.uniform1uiv(this.addr,t)}function gM(r,t){r.uniform2uiv(this.addr,t)}function xM(r,t){r.uniform3uiv(this.addr,t)}function vM(r,t){r.uniform4uiv(this.addr,t)}function _M(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||s0,s[o])}function yM(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||o0,s[o])}function MM(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a0,s[o])}function bM(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||r0,s[o])}function SM(r){switch(r){case 5126:return sM;case 35664:return rM;case 35665:return oM;case 35666:return aM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return bM}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iM(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=SM(e.type)}},Wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Hf=/(\w+)(\])?(\[|\.)?/g;function Xm(r,t){r.seq.push(t),r.map[t.id]=t}function EM(r,t,e){let n=r.name,i=n.length;for(Hf.lastIndex=0;;){let s=Hf.exec(n),o=Hf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xm(e,c===void 0?new Vf(a,r,t):new Gf(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Wf(a),Xm(e,u)),e=u}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);EM(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function jm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var TM=37297,wM=0;function AM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ym=new ae;function RM(r){he._getMatrix(Ym,he.workingColorSpace,r);let t=`mat3( ${Ym.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(r)){case ta:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function $m(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+AM(r.getShaderSource(t),a)}else return s}function CM(r,t){let e=RM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function PM(r,t){let e;switch(t){case ml:e="Linear";break;case gl:e="Reinhard";break;case xl:e="Cineon";break;case oo:e="ACESFilmic";break;case _l:e="AgX";break;case yl:e="Neutral";break;case vl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oh=new O;function IM(){he.getLuminanceCoefficients(oh);let r=oh.x.toFixed(4),t=oh.y.toFixed(4),e=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function DM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function NM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Na(r){return r!==""}function Zm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Km(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(r){return r.replace(UM,OM)}var FM=new Map;function OM(r,t){let e=ne[t];if(e===void 0){let n=FM.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qf(e)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(r){return r.replace(zM,BM)}function BM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qm(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function kM(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function HM(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function VM(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function GM(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case dm:t="ENVMAP_BLENDING_ADD";break}return t}function WM(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kM(e),c=HM(e),h=VM(e),u=GM(e),f=WM(e),d=LM(e),p=DM(s),m=i.createProgram(),g,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),x.length>0&&(x+=`
`)):(g=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),x=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?ne.tonemapping_pars_fragment:"",e.toneMapping!==ns?PM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,CM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=qf(o),o=Zm(o,e),o=Km(o,e),a=qf(a),a=Zm(a,e),a=Km(a,e),o=Jm(o),a=Jm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+g+o,_=v+x+a,M=jm(i,i.VERTEX_SHADER,y),b=jm(i,i.FRAGMENT_SHADER,_);i.attachShader(m,M),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(R){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(m)||"",I=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(b)||"",z=C.trim(),H=I.trim(),Z=F.trim(),B=!0,N=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,M,b);else{let G=$m(i,M,"vertex"),V=$m(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+G+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||Z==="")&&(N=!1);N&&(R.diagnostics={runnable:B,programLog:z,vertexShader:{log:H,prefix:g},fragmentShader:{log:Z,prefix:x}})}i.deleteShader(M),i.deleteShader(b),A=new po(i,m),S=NM(i,m)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,TM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var XM=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jf(t),e.set(t,n)),n}},jf=class{constructor(t){this.id=XM++,this.code=t,this.usedTimes=0}};function jM(r,t,e,n,i,s,o){let a=new na,l=new Xf,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,T,R,C,I){let F=C.fog,z=I.geometry,H=S.isMeshStandardMaterial?C.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),B=Z&&Z.mapping===wa?Z.image.height:null,N=p[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,V=G!==void 0?G.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let at,$,K,X;if(N){let xe=Li[N];at=xe.vertexShader,$=xe.fragmentShader}else at=S.vertexShader,$=S.fragmentShader,l.update(S),K=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let it=r.getRenderTarget(),lt=r.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,ct=I.isBatchedMesh===!0,Ct=!!S.map,qt=!!S.matcap,U=!!Z,te=!!S.aoMap,W=!!S.lightMap,Lt=!!S.bumpMap,xt=!!S.normalMap,Xt=!!S.displacementMap,Rt=!!S.emissiveMap,Gt=!!S.metalnessMap,ie=!!S.roughnessMap,oe=S.anisotropy>0,L=S.clearcoat>0,w=S.dispersion>0,q=S.iridescence>0,nt=S.sheen>0,ot=S.transmission>0,tt=oe&&!!S.anisotropyMap,wt=L&&!!S.clearcoatMap,ut=L&&!!S.clearcoatNormalMap,yt=L&&!!S.clearcoatRoughnessMap,Dt=q&&!!S.iridescenceMap,dt=q&&!!S.iridescenceThicknessMap,vt=nt&&!!S.sheenColorMap,Ft=nt&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,_t=!!S.specularColorMap,Wt=!!S.specularIntensityMap,k=ot&&!!S.transmissionMap,ft=ot&&!!S.thicknessMap,ht=!!S.gradientMap,It=!!S.alphaMap,pt=S.alphaTest>0,rt=!!S.alphaHash,Bt=!!S.extensions,$t=ns;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($t=r.toneMapping);let pe={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:$,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ct,batchingColor:ct&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xn,alphaToCoverage:!!S.alphaToCoverage,map:Ct,matcap:qt,envMap:U,envMapMode:U&&Z.mapping,envMapCubeUVHeight:B,aoMap:te,lightMap:W,bumpMap:Lt,normalMap:xt,displacementMap:f&&Xt,emissiveMap:Rt,normalMapObjectSpace:xt&&S.normalMapType===xm,normalMapTangentSpace:xt&&S.normalMapType===La,metalnessMap:Gt,roughnessMap:ie,anisotropy:oe,anisotropyMap:tt,clearcoat:L,clearcoatMap:wt,clearcoatNormalMap:ut,clearcoatRoughnessMap:yt,dispersion:w,iridescence:q,iridescenceMap:Dt,iridescenceThicknessMap:dt,sheen:nt,sheenColorMap:vt,sheenRoughnessMap:Ft,specularMap:Pt,specularColorMap:_t,specularIntensityMap:Wt,transmission:ot,transmissionMap:k,thicknessMap:ft,gradientMap:ht,opaque:S.transparent===!1&&S.blending===Hs&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:pt,alphaHash:rt,combine:S.combine,mapUv:Ct&&m(S.map.channel),aoMapUv:te&&m(S.aoMap.channel),lightMapUv:W&&m(S.lightMap.channel),bumpMapUv:Lt&&m(S.bumpMap.channel),normalMapUv:xt&&m(S.normalMap.channel),displacementMapUv:Xt&&m(S.displacementMap.channel),emissiveMapUv:Rt&&m(S.emissiveMap.channel),metalnessMapUv:Gt&&m(S.metalnessMap.channel),roughnessMapUv:ie&&m(S.roughnessMap.channel),anisotropyMapUv:tt&&m(S.anisotropyMap.channel),clearcoatMapUv:wt&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&m(S.sheenRoughnessMap.channel),specularMapUv:Pt&&m(S.specularMap.channel),specularColorMapUv:_t&&m(S.specularColorMap.channel),specularIntensityMapUv:Wt&&m(S.specularIntensityMap.channel),transmissionMapUv:k&&m(S.transmissionMap.channel),thicknessMapUv:ft&&m(S.thicknessMap.channel),alphaMapUv:It&&m(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||oe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Ct||It),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:$t,decodeVideoTexture:Ct&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===Se,decodeVideoTextureEmissive:Rt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===Se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ge,flipSided:S.side===Un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function x(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(T,S),y(T,S),T.push(r.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function y(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let T=p[S.type],R;if(T){let C=Li[T];R=_n.clone(C.uniforms)}else R=S.uniforms;return R}function M(S,T){let R;for(let C=0,I=h.length;C<I;C++){let F=h[C];if(F.cacheKey===T){R=F,++R.usedTimes;break}}return R===void 0&&(R=new qM(r,T,S,s),h.push(R)),R}function b(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function YM(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function $M(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function t0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function e0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,m,g){let x=r[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:m,group:g},r[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=m,x.group=g),t++,x}function a(u,f,d,p,m,g){let x=o(u,f,d,p,m,g);d.transmission>0?n.push(x):d.transparent===!0?i.push(x):e.push(x)}function l(u,f,d,p,m,g){let x=o(u,f,d,p,m,g);d.transmission>0?n.unshift(x):d.transparent===!0?i.unshift(x):e.unshift(x)}function c(u,f){e.length>1&&e.sort(u||$M),n.length>1&&n.sort(f||t0),i.length>1&&i.sort(f||t0)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function ZM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new e0,r.set(n,[o])):i>=s.length?(o=new e0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function KM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Tt};break;case"SpotLight":e={position:new O,direction:new O,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function JM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var QM=0;function t2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function e2(r){let t=new KM,e=JM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new kt,o=new kt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,m=0,g=0,x=0,v=0,y=0,_=0,M=0,b=0,E=0;c.sort(t2);for(let S=0,T=c.length;S<T;S++){let R=c[S],C=R.color,I=R.intensity,F=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*I,u+=C.g*I,f+=C.b*I;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],I);E++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,B=e.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(C).multiplyScalar(I),H.distance=F,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[m]=H;let Z=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,Z.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[m]=Z.matrix,R.castShadow){let B=e.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.spotShadow[m]=B,n.spotShadowMap[m]=z,_++}m++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(C).multiplyScalar(I),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=H,g++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Z=R.shadow,B=e.get(R);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=H,p++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(I),H.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[x]=H,x++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==m||A.rectAreaLength!==g||A.hemiLength!==x||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==M||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=d,A.pointLength=p,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=x,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=M,A.numLightProbes=E,n.version=QM++)}function l(c,h){let u=0,f=0,d=0,p=0,m=0,g=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function n0(r){let t=new e2(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function n2(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new n0(r),t.set(i,[a])):s>=o.length?(a=new n0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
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
}`;function r2(r,t,e){let n=new Ki,i=new At,s=new At,o=new fe,a=new no({depthPacking:ih}),l=new Kc,c={},h=e.maxTextureSize,u={[gi]:Un,[Un]:gi,[ge]:ge},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new re(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let x=this.type;this.render=function(b,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),T=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),C=r.state;C.setBlending(en),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=x!==Ii&&this.type===Ii,F=x===Ii&&this.type!==Ii;for(let z=0,H=b.length;z<H;z++){let Z=b[z],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let N=B.getFrameExtents();if(i.multiply(N),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/N.x),i.x=s.x*N.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/N.y),i.y=s.y*N.y,B.mapSize.y=s.y)),B.map===null||I===!0||F===!0){let V=this.type!==Ii?{minFilter:tn,magFilter:tn}:{};B.map!==null&&B.map.dispose(),B.map=new Ge(i.x,i.y,V),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();let G=B.getViewportCount();for(let V=0;V<G;V++){let Q=B.getViewport(V);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),C.viewport(o),B.updateMatrices(Z,V),n=B.getFrustum(),_(E,A,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Ii&&v(B,A),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,r.setRenderTarget(S,T,R)};function v(b,E){let A=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ge(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,A,f,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,A,d,m,null)}function y(b,E,A,S){let T=null,R=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=A.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=T.uuid,I=E.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let z=F[I];z===void 0&&(z=T.clone(),F[I]=z,E.addEventListener("dispose",M)),T=z}if(T.visible=E.visible,T.wireframe=E.wireframe,S===Ii?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,A.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=r.properties.get(T);C.light=A}return T}function _(b,E,A,S,T){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let I=t.update(b),F=b.material;if(Array.isArray(F)){let z=I.groups;for(let H=0,Z=z.length;H<Z;H++){let B=z[H],N=F[B.materialIndex];if(N&&N.visible){let G=y(b,N,S,T);b.onBeforeShadow(r,b,E,A,I,G,B),r.renderBufferDirect(A,null,I,G,b,B),b.onAfterShadow(r,b,E,A,I,G,B)}}}else if(F.visible){let z=y(b,F,S,T);b.onBeforeShadow(r,b,E,A,I,z,null),r.renderBufferDirect(A,null,I,z,b,null),b.onAfterShadow(r,b,E,A,I,z,null)}}let C=b.children;for(let I=0,F=C.length;I<F;I++)_(C[I],E,A,S,T)}function M(b){b.target.removeEventListener("dispose",M);for(let A in c){let S=c[A],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var o2={[al]:cl,[ll]:fl,[hl]:dl,[Vs]:ul,[cl]:al,[fl]:ll,[dl]:hl,[ul]:Vs};function a2(r,t){function e(){let k=!1,ft=new fe,ht=null,It=new fe(0,0,0,0);return{setMask:function(pt){ht!==pt&&!k&&(r.colorMask(pt,pt,pt,pt),ht=pt)},setLocked:function(pt){k=pt},setClear:function(pt,rt,Bt,$t,pe){pe===!0&&(pt*=$t,rt*=$t,Bt*=$t),ft.set(pt,rt,Bt,$t),It.equals(ft)===!1&&(r.clearColor(pt,rt,Bt,$t),It.copy(ft))},reset:function(){k=!1,ht=null,It.set(-1,0,0,0)}}}function n(){let k=!1,ft=!1,ht=null,It=null,pt=null;return{setReversed:function(rt){if(ft!==rt){let Bt=t.get("EXT_clip_control");rt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ft=rt;let $t=pt;pt=null,this.setClear($t)}},getReversed:function(){return ft},setTest:function(rt){rt?it(r.DEPTH_TEST):lt(r.DEPTH_TEST)},setMask:function(rt){ht!==rt&&!k&&(r.depthMask(rt),ht=rt)},setFunc:function(rt){if(ft&&(rt=o2[rt]),It!==rt){switch(rt){case al:r.depthFunc(r.NEVER);break;case cl:r.depthFunc(r.ALWAYS);break;case ll:r.depthFunc(r.LESS);break;case Vs:r.depthFunc(r.LEQUAL);break;case hl:r.depthFunc(r.EQUAL);break;case ul:r.depthFunc(r.GEQUAL);break;case fl:r.depthFunc(r.GREATER);break;case dl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}It=rt}},setLocked:function(rt){k=rt},setClear:function(rt){pt!==rt&&(ft&&(rt=1-rt),r.clearDepth(rt),pt=rt)},reset:function(){k=!1,ht=null,It=null,pt=null,ft=!1}}}function i(){let k=!1,ft=null,ht=null,It=null,pt=null,rt=null,Bt=null,$t=null,pe=null;return{setTest:function(xe){k||(xe?it(r.STENCIL_TEST):lt(r.STENCIL_TEST))},setMask:function(xe){ft!==xe&&!k&&(r.stencilMask(xe),ft=xe)},setFunc:function(xe,Hn,En){(ht!==xe||It!==Hn||pt!==En)&&(r.stencilFunc(xe,Hn,En),ht=xe,It=Hn,pt=En)},setOp:function(xe,Hn,En){(rt!==xe||Bt!==Hn||$t!==En)&&(r.stencilOp(xe,Hn,En),rt=xe,Bt=Hn,$t=En)},setLocked:function(xe){k=xe},setClear:function(xe){pe!==xe&&(r.clearStencil(xe),pe=xe)},reset:function(){k=!1,ft=null,ht=null,It=null,pt=null,rt=null,Bt=null,$t=null,pe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,m=!1,g=null,x=null,v=null,y=null,_=null,M=null,b=null,E=new Tt(0,0,0),A=0,S=!1,T=null,R=null,C=null,I=null,F=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=Z>=2);let N=null,G={},V=r.getParameter(r.SCISSOR_BOX),Q=r.getParameter(r.VIEWPORT),at=new fe().fromArray(V),$=new fe().fromArray(Q);function K(k,ft,ht,It){let pt=new Uint8Array(4),rt=r.createTexture();r.bindTexture(k,rt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<ht;Bt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,It,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(ft+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return rt}let X={};X[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(r.DEPTH_TEST),o.setFunc(Vs),Lt(!1),xt(pf),it(r.CULL_FACE),te(en);function it(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function lt(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function Mt(k,ft){return u[k]!==ft?(r.bindFramebuffer(k,ft),u[k]=ft,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ft),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function ct(k,ft){let ht=d,It=!1;if(k){ht=f.get(ft),ht===void 0&&(ht=[],f.set(ft,ht));let pt=k.textures;if(ht.length!==pt.length||ht[0]!==r.COLOR_ATTACHMENT0){for(let rt=0,Bt=pt.length;rt<Bt;rt++)ht[rt]=r.COLOR_ATTACHMENT0+rt;ht.length=pt.length,It=!0}}else ht[0]!==r.BACK&&(ht[0]=r.BACK,It=!0);It&&r.drawBuffers(ht)}function Ct(k){return p!==k?(r.useProgram(k),p=k,!0):!1}let qt={[Kn]:r.FUNC_ADD,[Jp]:r.FUNC_SUBTRACT,[Qp]:r.FUNC_REVERSE_SUBTRACT};qt[tm]=r.MIN,qt[em]=r.MAX;let U={[nr]:r.ZERO,[nm]:r.ONE,[im]:r.SRC_COLOR,[Vc]:r.SRC_ALPHA,[am]:r.SRC_ALPHA_SATURATE,[Ta]:r.DST_COLOR,[Ea]:r.DST_ALPHA,[sm]:r.ONE_MINUS_SRC_COLOR,[Gc]:r.ONE_MINUS_SRC_ALPHA,[om]:r.ONE_MINUS_DST_COLOR,[rm]:r.ONE_MINUS_DST_ALPHA,[cm]:r.CONSTANT_COLOR,[lm]:r.ONE_MINUS_CONSTANT_COLOR,[hm]:r.CONSTANT_ALPHA,[um]:r.ONE_MINUS_CONSTANT_ALPHA};function te(k,ft,ht,It,pt,rt,Bt,$t,pe,xe){if(k===en){m===!0&&(lt(r.BLEND),m=!1);return}if(m===!1&&(it(r.BLEND),m=!0),k!==ol){if(k!==g||xe!==S){if((x!==Kn||_!==Kn)&&(r.blendEquation(r.FUNC_ADD),x=Kn,_=Kn),xe)switch(k){case Hs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case si:r.blendFunc(r.ONE,r.ONE);break;case gf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case si:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case gf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,M=null,b=null,E.set(0,0,0),A=0,g=k,S=xe}return}pt=pt||ft,rt=rt||ht,Bt=Bt||It,(ft!==x||pt!==_)&&(r.blendEquationSeparate(qt[ft],qt[pt]),x=ft,_=pt),(ht!==v||It!==y||rt!==M||Bt!==b)&&(r.blendFuncSeparate(U[ht],U[It],U[rt],U[Bt]),v=ht,y=It,M=rt,b=Bt),($t.equals(E)===!1||pe!==A)&&(r.blendColor($t.r,$t.g,$t.b,pe),E.copy($t),A=pe),g=k,S=!1}function W(k,ft){k.side===ge?lt(r.CULL_FACE):it(r.CULL_FACE);let ht=k.side===Un;ft&&(ht=!ht),Lt(ht),k.blending===Hs&&k.transparent===!1?te(en):te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let It=k.stencilWrite;a.setTest(It),It&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Rt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){T!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),T=k)}function xt(k){k!==Zp?(it(r.CULL_FACE),k!==R&&(k===pf?r.cullFace(r.BACK):k===Kp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):lt(r.CULL_FACE),R=k}function Xt(k){k!==C&&(H&&r.lineWidth(k),C=k)}function Rt(k,ft,ht){k?(it(r.POLYGON_OFFSET_FILL),(I!==ft||F!==ht)&&(r.polygonOffset(ft,ht),I=ft,F=ht)):lt(r.POLYGON_OFFSET_FILL)}function Gt(k){k?it(r.SCISSOR_TEST):lt(r.SCISSOR_TEST)}function ie(k){k===void 0&&(k=r.TEXTURE0+z-1),N!==k&&(r.activeTexture(k),N=k)}function oe(k,ft,ht){ht===void 0&&(N===null?ht=r.TEXTURE0+z-1:ht=N);let It=G[ht];It===void 0&&(It={type:void 0,texture:void 0},G[ht]=It),(It.type!==k||It.texture!==ft)&&(N!==ht&&(r.activeTexture(ht),N=ht),r.bindTexture(k,ft||X[k]),It.type=k,It.texture=ft)}function L(){let k=G[N];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(k){at.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),at.copy(k))}function Ft(k){$.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function Pt(k,ft){let ht=c.get(ft);ht===void 0&&(ht=new WeakMap,c.set(ft,ht));let It=ht.get(k);It===void 0&&(It=r.getUniformBlockIndex(ft,k.name),ht.set(k,It))}function _t(k,ft){let It=c.get(ft).get(k);l.get(ft)!==It&&(r.uniformBlockBinding(ft,It,k.__bindingPointIndex),l.set(ft,It))}function Wt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},N=null,G={},u={},f=new WeakMap,d=[],p=null,m=!1,g=null,x=null,v=null,y=null,_=null,M=null,b=null,E=new Tt(0,0,0),A=0,S=!1,T=null,R=null,C=null,I=null,F=null,at.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:lt,bindFramebuffer:Mt,drawBuffers:ct,useProgram:Ct,setBlending:te,setMaterial:W,setFlipSided:Lt,setCullFace:xt,setLineWidth:Xt,setPolygonOffset:Rt,setScissorTest:Gt,activeTexture:ie,bindTexture:oe,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Dt,texImage3D:dt,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:ut,texStorage3D:yt,texSubImage2D:nt,texSubImage3D:ot,compressedTexSubImage2D:tt,compressedTexSubImage3D:wt,scissor:vt,viewport:Ft,reset:Wt}}function c2(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return d?new OffscreenCanvas(L,w):Xr("canvas")}function m(L,w,q){let nt=1,ot=oe(L);if((ot.width>q||ot.height>q)&&(nt=q/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let tt=Math.floor(nt*ot.width),wt=Math.floor(nt*ot.height);u===void 0&&(u=p(tt,wt));let ut=w?p(tt,wt):u;return ut.width=tt,ut.height=wt,ut.getContext("2d").drawImage(L,0,0,tt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+wt+")."),ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function g(L){return L.generateMipmaps}function x(L){r.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,w,q,nt,ot=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let tt=w;if(w===r.RED&&(q===r.FLOAT&&(tt=r.R32F),q===r.HALF_FLOAT&&(tt=r.R16F),q===r.UNSIGNED_BYTE&&(tt=r.R8)),w===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(tt=r.R8UI),q===r.UNSIGNED_SHORT&&(tt=r.R16UI),q===r.UNSIGNED_INT&&(tt=r.R32UI),q===r.BYTE&&(tt=r.R8I),q===r.SHORT&&(tt=r.R16I),q===r.INT&&(tt=r.R32I)),w===r.RG&&(q===r.FLOAT&&(tt=r.RG32F),q===r.HALF_FLOAT&&(tt=r.RG16F),q===r.UNSIGNED_BYTE&&(tt=r.RG8)),w===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(tt=r.RG8UI),q===r.UNSIGNED_SHORT&&(tt=r.RG16UI),q===r.UNSIGNED_INT&&(tt=r.RG32UI),q===r.BYTE&&(tt=r.RG8I),q===r.SHORT&&(tt=r.RG16I),q===r.INT&&(tt=r.RG32I)),w===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),q===r.UNSIGNED_INT&&(tt=r.RGB32UI),q===r.BYTE&&(tt=r.RGB8I),q===r.SHORT&&(tt=r.RGB16I),q===r.INT&&(tt=r.RGB32I)),w===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),q===r.UNSIGNED_INT&&(tt=r.RGBA32UI),q===r.BYTE&&(tt=r.RGBA8I),q===r.SHORT&&(tt=r.RGBA16I),q===r.INT&&(tt=r.RGBA32I)),w===r.RGB&&(q===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(tt=r.R11F_G11F_B10F)),w===r.RGBA){let wt=ot?ta:he.getTransfer(nt);q===r.FLOAT&&(tt=r.RGBA32F),q===r.HALF_FLOAT&&(tt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(tt=wt===Se?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(L,w){let q;return L?w===null||w===Ss||w===Es?q=r.DEPTH24_STENCIL8:w===ri?q=r.DEPTH32F_STENCIL8:w===co&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ss||w===Es?q=r.DEPTH_COMPONENT24:w===ri?q=r.DEPTH_COMPONENT32F:w===co&&(q=r.DEPTH_COMPONENT16),q}function M(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Ve?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){let w=L.target;w.removeEventListener("dispose",b),A(w),w.isVideoTexture&&h.delete(w)}function E(L){let w=L.target;w.removeEventListener("dispose",E),T(w)}function A(L){let w=n.get(L);if(w.__webglInit===void 0)return;let q=L.source,nt=f.get(q);if(nt){let ot=nt[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(L),Object.keys(nt).length===0&&f.delete(q)}n.remove(L)}function S(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let q=L.source,nt=f.get(q);delete nt[w.__cacheKey],o.memory.textures--}function T(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ot=0;ot<w.__webglFramebuffer[nt].length;ot++)r.deleteFramebuffer(w.__webglFramebuffer[nt][ot]);else r.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)r.deleteFramebuffer(w.__webglFramebuffer[nt]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=L.textures;for(let nt=0,ot=q.length;nt<ot;nt++){let tt=n.get(q[nt]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(L)}let R=0;function C(){R=0}function I(){let L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function F(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){let q=n.get(L);if(L.isVideoTexture&&Gt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(q,L,w);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+w)}function H(L,w){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){X(q,L,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+w)}function Z(L,w){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){X(q,L,w);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+w)}function B(L,w){let q=n.get(L);if(L.version>0&&q.__version!==L.version){it(q,L,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+w)}let N={[fn]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[Wr]:r.MIRRORED_REPEAT},G={[tn]:r.NEAREST,[bl]:r.NEAREST_MIPMAP_NEAREST,[or]:r.NEAREST_MIPMAP_LINEAR,[Ve]:r.LINEAR,[ao]:r.LINEAR_MIPMAP_NEAREST,[Qn]:r.LINEAR_MIPMAP_LINEAR},V={[vm]:r.NEVER,[Em]:r.ALWAYS,[_m]:r.LESS,[Af]:r.LEQUAL,[ym]:r.EQUAL,[Sm]:r.GEQUAL,[Mm]:r.GREATER,[bm]:r.NOTEQUAL};function Q(L,w){if(w.type===ri&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ve||w.magFilter===ao||w.magFilter===or||w.magFilter===Qn||w.minFilter===Ve||w.minFilter===ao||w.minFilter===or||w.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,N[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,N[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,N[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,G[w.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==or&&w.minFilter!==Qn||w.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(L,w){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));let nt=w.source,ot=f.get(nt);ot===void 0&&(ot={},f.set(nt,ot));let tt=F(w);if(tt!==L.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[tt].usedTimes++;let wt=ot[L.__cacheKey];wt!==void 0&&(ot[L.__cacheKey].usedTimes--,wt.usedTimes===0&&S(w)),L.__cacheKey=tt,L.__webglTexture=ot[tt].texture}return q}function $(L,w,q){return Math.floor(Math.floor(L/q)/w)}function K(L,w,q,nt){let tt=L.updateRanges;if(tt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,q,nt,w.data);else{tt.sort((dt,vt)=>dt.start-vt.start);let wt=0;for(let dt=1;dt<tt.length;dt++){let vt=tt[wt],Ft=tt[dt],Pt=vt.start+vt.count,_t=$(Ft.start,w.width,4),Wt=$(vt.start,w.width,4);Ft.start<=Pt+1&&_t===Wt&&$(Ft.start+Ft.count-1,w.width,4)===_t?vt.count=Math.max(vt.count,Ft.start+Ft.count-vt.start):(++wt,tt[wt]=Ft)}tt.length=wt+1;let ut=r.getParameter(r.UNPACK_ROW_LENGTH),yt=r.getParameter(r.UNPACK_SKIP_PIXELS),Dt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let dt=0,vt=tt.length;dt<vt;dt++){let Ft=tt[dt],Pt=Math.floor(Ft.start/4),_t=Math.ceil(Ft.count/4),Wt=Pt%w.width,k=Math.floor(Pt/w.width),ft=_t,ht=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Wt),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),e.texSubImage2D(r.TEXTURE_2D,0,Wt,k,ft,ht,q,nt,w.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ut),r.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Dt)}}function X(L,w,q){let nt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=r.TEXTURE_3D);let ot=at(L,w),tt=w.source;e.bindTexture(nt,L.__webglTexture,r.TEXTURE0+q);let wt=n.get(tt);if(tt.version!==wt.__version||ot===!0){e.activeTexture(r.TEXTURE0+q);let ut=he.getPrimaries(he.workingColorSpace),yt=w.colorSpace===_i?null:he.getPrimaries(w.colorSpace),Dt=w.colorSpace===_i||ut===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let dt=m(w.image,!1,i.maxTextureSize);dt=ie(w,dt);let vt=s.convert(w.format,w.colorSpace),Ft=s.convert(w.type),Pt=y(w.internalFormat,vt,Ft,w.colorSpace,w.isVideoTexture);Q(nt,w);let _t,Wt=w.mipmaps,k=w.isVideoTexture!==!0,ft=wt.__version===void 0||ot===!0,ht=tt.dataReady,It=M(w,dt);if(w.isDepthTexture)Pt=_(w.format===Ts,w.type),ft&&(k?e.texStorage2D(r.TEXTURE_2D,1,Pt,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,Pt,dt.width,dt.height,0,vt,Ft,null));else if(w.isDataTexture)if(Wt.length>0){k&&ft&&e.texStorage2D(r.TEXTURE_2D,It,Pt,Wt[0].width,Wt[0].height);for(let pt=0,rt=Wt.length;pt<rt;pt++)_t=Wt[pt],k?ht&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(r.TEXTURE_2D,pt,Pt,_t.width,_t.height,0,vt,Ft,_t.data);w.generateMipmaps=!1}else k?(ft&&e.texStorage2D(r.TEXTURE_2D,It,Pt,dt.width,dt.height),ht&&K(w,dt,vt,Ft)):e.texImage2D(r.TEXTURE_2D,0,Pt,dt.width,dt.height,0,vt,Ft,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Pt,Wt[0].width,Wt[0].height,dt.depth);for(let pt=0,rt=Wt.length;pt<rt;pt++)if(_t=Wt[pt],w.format!==Fn)if(vt!==null)if(k){if(ht)if(w.layerUpdates.size>0){let Bt=Uf(_t.width,_t.height,w.format,w.type);for(let $t of w.layerUpdates){let pe=_t.data.subarray($t*Bt/_t.data.BYTES_PER_ELEMENT,($t+1)*Bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,$t,_t.width,_t.height,1,vt,pe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,_t.width,_t.height,dt.depth,vt,_t.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pt,Pt,_t.width,_t.height,dt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ht&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,_t.width,_t.height,dt.depth,vt,Ft,_t.data):e.texImage3D(r.TEXTURE_2D_ARRAY,pt,Pt,_t.width,_t.height,dt.depth,0,vt,Ft,_t.data)}else{k&&ft&&e.texStorage2D(r.TEXTURE_2D,It,Pt,Wt[0].width,Wt[0].height);for(let pt=0,rt=Wt.length;pt<rt;pt++)_t=Wt[pt],w.format!==Fn?vt!==null?k?ht&&e.compressedTexSubImage2D(r.TEXTURE_2D,pt,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(r.TEXTURE_2D,pt,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ht&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(r.TEXTURE_2D,pt,Pt,_t.width,_t.height,0,vt,Ft,_t.data)}else if(w.isDataArrayTexture)if(k){if(ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Pt,dt.width,dt.height,dt.depth),ht)if(w.layerUpdates.size>0){let pt=Uf(dt.width,dt.height,w.format,w.type);for(let rt of w.layerUpdates){let Bt=dt.data.subarray(rt*pt/dt.data.BYTES_PER_ELEMENT,(rt+1)*pt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,vt,Ft,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,vt,Ft,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,dt.width,dt.height,dt.depth,0,vt,Ft,dt.data);else if(w.isData3DTexture)k?(ft&&e.texStorage3D(r.TEXTURE_3D,It,Pt,dt.width,dt.height,dt.depth),ht&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,vt,Ft,dt.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,dt.width,dt.height,dt.depth,0,vt,Ft,dt.data);else if(w.isFramebufferTexture){if(ft)if(k)e.texStorage2D(r.TEXTURE_2D,It,Pt,dt.width,dt.height);else{let pt=dt.width,rt=dt.height;for(let Bt=0;Bt<It;Bt++)e.texImage2D(r.TEXTURE_2D,Bt,Pt,pt,rt,0,vt,Ft,null),pt>>=1,rt>>=1}}else if(Wt.length>0){if(k&&ft){let pt=oe(Wt[0]);e.texStorage2D(r.TEXTURE_2D,It,Pt,pt.width,pt.height)}for(let pt=0,rt=Wt.length;pt<rt;pt++)_t=Wt[pt],k?ht&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,vt,Ft,_t):e.texImage2D(r.TEXTURE_2D,pt,Pt,vt,Ft,_t);w.generateMipmaps=!1}else if(k){if(ft){let pt=oe(dt);e.texStorage2D(r.TEXTURE_2D,It,Pt,pt.width,pt.height)}ht&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Ft,dt)}else e.texImage2D(r.TEXTURE_2D,0,Pt,vt,Ft,dt);g(w)&&x(nt),wt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function it(L,w,q){if(w.image.length!==6)return;let nt=at(L,w),ot=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+q);let tt=n.get(ot);if(ot.version!==tt.__version||nt===!0){e.activeTexture(r.TEXTURE0+q);let wt=he.getPrimaries(he.workingColorSpace),ut=w.colorSpace===_i?null:he.getPrimaries(w.colorSpace),yt=w.colorSpace===_i||wt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let rt=0;rt<6;rt++)!Dt&&!dt?vt[rt]=m(w.image[rt],!0,i.maxCubemapSize):vt[rt]=dt?w.image[rt].image:w.image[rt],vt[rt]=ie(w,vt[rt]);let Ft=vt[0],Pt=s.convert(w.format,w.colorSpace),_t=s.convert(w.type),Wt=y(w.internalFormat,Pt,_t,w.colorSpace),k=w.isVideoTexture!==!0,ft=tt.__version===void 0||nt===!0,ht=ot.dataReady,It=M(w,Ft);Q(r.TEXTURE_CUBE_MAP,w);let pt;if(Dt){k&&ft&&e.texStorage2D(r.TEXTURE_CUBE_MAP,It,Wt,Ft.width,Ft.height);for(let rt=0;rt<6;rt++){pt=vt[rt].mipmaps;for(let Bt=0;Bt<pt.length;Bt++){let $t=pt[Bt];w.format!==Fn?Pt!==null?k?ht&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,$t.width,$t.height,Pt,$t.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,Wt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,$t.width,$t.height,Pt,_t,$t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,Wt,$t.width,$t.height,0,Pt,_t,$t.data)}}}else{if(pt=w.mipmaps,k&&ft){pt.length>0&&It++;let rt=oe(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,It,Wt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){k?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,vt[rt].width,vt[rt].height,Pt,_t,vt[rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Wt,vt[rt].width,vt[rt].height,0,Pt,_t,vt[rt].data);for(let Bt=0;Bt<pt.length;Bt++){let pe=pt[Bt].image[rt].image;k?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,pe.width,pe.height,Pt,_t,pe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,Wt,pe.width,pe.height,0,Pt,_t,pe.data)}}else{k?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt,_t,vt[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Wt,Pt,_t,vt[rt]);for(let Bt=0;Bt<pt.length;Bt++){let $t=pt[Bt];k?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Pt,_t,$t.image[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,Wt,Pt,_t,$t.image[rt])}}}g(w)&&x(r.TEXTURE_CUBE_MAP),tt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function lt(L,w,q,nt,ot,tt){let wt=s.convert(q.format,q.colorSpace),ut=s.convert(q.type),yt=y(q.internalFormat,wt,ut,q.colorSpace),Dt=n.get(w),dt=n.get(q);if(dt.__renderTarget=w,!Dt.__hasExternalTextures){let vt=Math.max(1,w.width>>tt),Ft=Math.max(1,w.height>>tt);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,yt,vt,Ft,w.depth,0,wt,ut,null):e.texImage2D(ot,tt,yt,vt,Ft,0,wt,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),Rt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,ot,dt.__webglTexture,0,Xt(w)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,ot,dt.__webglTexture,tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(L,w,q){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let nt=w.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,tt=_(w.stencilBuffer,ot),wt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Xt(w);Rt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,tt,w.width,w.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,tt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,tt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,L)}else{let nt=w.textures;for(let ot=0;ot<nt.length;ot++){let tt=nt[ot],wt=s.convert(tt.format,tt.colorSpace),ut=s.convert(tt.type),yt=y(tt.internalFormat,wt,ut,tt.colorSpace),Dt=Xt(w);q&&Rt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,yt,w.width,w.height):Rt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Dt,yt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,yt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let ot=nt.__webglTexture,tt=Xt(w);if(w.depthTexture.format===qr)Rt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Ts)Rt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ct(L){let w=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=nt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let nt=L.texture.mipmaps;nt&&nt.length>0?ct(w.__webglFramebuffer[0],L):ct(w.__webglFramebuffer,L)}else if(q){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=r.createRenderbuffer(),Mt(w.__webglDepthbuffer[nt],L,!1);else{let ot=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,tt)}}else{let nt=L.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Mt(w.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,tt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function qt(L,w,q){let nt=n.get(L);w!==void 0&&lt(nt.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Ct(L)}function U(L){let w=L.texture,q=n.get(L),nt=n.get(w);L.addEventListener("dispose",E);let ot=L.textures,tt=L.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=w.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[ut]=[];for(let yt=0;yt<w.mipmaps.length;yt++)q.__webglFramebuffer[ut][yt]=r.createFramebuffer()}else q.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)q.__webglFramebuffer[ut]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(wt)for(let ut=0,yt=ot.length;ut<yt;ut++){let Dt=n.get(ot[ut]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Rt(L)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ut=0;ut<ot.length;ut++){let yt=ot[ut];q.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[ut]);let Dt=s.convert(yt.format,yt.colorSpace),dt=s.convert(yt.type),vt=y(yt.internalFormat,Dt,dt,yt.colorSpace,L.isXRRenderTarget===!0),Ft=Xt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,vt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,q.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Mt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(tt){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(r.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)lt(q.__webglFramebuffer[ut][yt],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else lt(q.__webglFramebuffer[ut],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(w)&&x(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,yt=ot.length;ut<yt;ut++){let Dt=ot[ut],dt=n.get(Dt),vt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(vt,dt.__webglTexture),Q(vt,Dt),lt(q.__webglFramebuffer,L,Dt,r.COLOR_ATTACHMENT0+ut,vt,0),g(Dt)&&x(vt)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),Q(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)lt(q.__webglFramebuffer[yt],L,w,r.COLOR_ATTACHMENT0,ut,yt);else lt(q.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,ut,0);g(w)&&x(ut),e.unbindTexture()}L.depthBuffer&&Ct(L)}function te(L){let w=L.textures;for(let q=0,nt=w.length;q<nt;q++){let ot=w[q];if(g(ot)){let tt=v(L),wt=n.get(ot).__webglTexture;e.bindTexture(tt,wt),x(tt),e.unbindTexture()}}}let W=[],Lt=[];function xt(L){if(L.samples>0){if(Rt(L)===!1){let w=L.textures,q=L.width,nt=L.height,ot=r.COLOR_BUFFER_BIT,tt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(L),ut=w.length>1;if(ut)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let yt=L.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);let dt=n.get(w[Dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,dt,0)}r.blitFramebuffer(0,0,q,nt,0,0,q,nt,ot,r.NEAREST),l===!0&&(W.length=0,Lt.length=0,W.push(r.COLOR_ATTACHMENT0+Dt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(W.push(tt),Lt.push(tt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Lt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);let dt=n.get(w[Dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.TEXTURE_2D,dt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Xt(L){return Math.min(i.maxSamples,L.samples)}function Rt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ie(L,w){let q=L.colorSpace,nt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==xn&&q!==_i&&(he.getTransfer(q)===Se?(nt!==Fn||ot!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=qt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Rt}function l2(r,t){function e(n,i=_i){let s,o=he.getTransfer(i);if(n===ti)return r.UNSIGNED_BYTE;if(n===El)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return r.BYTE;if(n===yf)return r.SHORT;if(n===co)return r.UNSIGNED_SHORT;if(n===Sl)return r.INT;if(n===Ss)return r.UNSIGNED_INT;if(n===ri)return r.FLOAT;if(n===gn)return r.HALF_FLOAT;if(n===Sf)return r.ALPHA;if(n===Ef)return r.RGB;if(n===Fn)return r.RGBA;if(n===qr)return r.DEPTH_COMPONENT;if(n===Ts)return r.DEPTH_STENCIL;if(n===lo)return r.RED;if(n===wl)return r.RED_INTEGER;if(n===Tf)return r.RG;if(n===Al)return r.RG_INTEGER;if(n===Rl)return r.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(o===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Dl||n===Nl)return o===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===$l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Kl||n===Jl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zl)return o===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===th||n===eh||n===nh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(n===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:h2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends Zi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,m=typeof XRWebGLBinding<"u",g=new Yf,x={},v=e.getContextAttributes(),y=null,_=null,M=[],b=[],E=new At,A=null,S=new Qe;S.viewport=new fe;let T=new Qe;T.viewport=new fe;let R=[S,T],C=new sl,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=M[X];return it===void 0&&(it=new Zr,M[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=M[X];return it===void 0&&(it=new Zr,M[X]=it),it.getGripSpace()},this.getHand=function(X){let it=M[X];return it===void 0&&(it=new Zr,M[X]=it),it.getHandSpace()};function z(X){let it=b.indexOf(X.inputSource);if(it===-1)return;let lt=M[it];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<M.length;X++){let it=b[X];it!==null&&(b[X]=null,M[X].disconnect(it))}I=null,F=null,g.reset();for(let X in x)delete x[X];t.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Mt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?Ts:qr,Mt=v.stencil?Es:Ss);let Ct={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ge(f.textureWidth,f.textureHeight,{format:Fn,type:ti,depthTexture:new $s(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,lt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ge(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(X){for(let it=0;it<X.removed.length;it++){let lt=X.removed[it],Mt=b.indexOf(lt);Mt>=0&&(b[Mt]=null,M[Mt].disconnect(lt))}for(let it=0;it<X.added.length;it++){let lt=X.added[it],Mt=b.indexOf(lt);if(Mt===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=b.length){b.push(lt),Mt=Ct;break}else if(b[Ct]===null){b[Ct]=lt,Mt=Ct;break}if(Mt===-1)break}let ct=M[Mt];ct&&ct.connect(lt)}}let B=new O,N=new O;function G(X,it,lt){B.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(lt.matrixWorld);let Mt=B.distanceTo(N),ct=it.projectionMatrix.elements,Ct=lt.projectionMatrix.elements,qt=ct[14]/(ct[10]-1),U=ct[14]/(ct[10]+1),te=(ct[9]+1)/ct[5],W=(ct[9]-1)/ct[5],Lt=(ct[8]-1)/ct[0],xt=(Ct[8]+1)/Ct[0],Xt=qt*Lt,Rt=qt*xt,Gt=Mt/(-Lt+xt),ie=Gt*-Lt;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ie),X.translateZ(Gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ct[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let oe=qt+Gt,L=U+Gt,w=Xt-ie,q=Rt+(Mt-ie),nt=te*U/L*oe,ot=W*U/L*oe;X.projectionMatrix.makePerspective(w,q,nt,ot,oe,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let it=X.near,lt=X.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),C.near=T.near=S.near=it,C.far=T.far=S.far=lt,(I!==C.near||F!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,F=C.far),C.layers.mask=X.layers.mask|6,S.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let Mt=X.parent,ct=C.cameras;V(C,Mt);for(let Ct=0;Ct<ct.length;Ct++)V(ct[Ct],Mt);ct.length===2?G(C,S,T):C.projectionMatrix.copy(S.projectionMatrix),Q(X,C,Mt)};function Q(X,it,lt){lt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(X){return x[X]};let at=null;function $(X,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Mt=!1;lt.length!==C.cameras.length&&(C.cameras.length=0,Mt=!0);for(let U=0;U<lt.length;U++){let te=lt[U],W=null;if(d!==null)W=d.getViewport(te);else{let xt=u.getViewSubImage(f,te);W=xt.viewport,U===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let Lt=R[U];Lt===void 0&&(Lt=new Qe,Lt.layers.enable(U),Lt.viewport=new fe,R[U]=Lt),Lt.matrix.fromArray(te.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(te.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(W.x,W.y,W.width,W.height),U===0&&(C.matrix.copy(Lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Mt===!0&&C.cameras.push(Lt)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let U=u.getDepthInformation(lt[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(ct&&ct.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<lt.length;U++){let te=lt[U].camera;if(te){let W=x[te];W||(W=new ua,x[te]=W);let Lt=u.getCameraImage(te);W.sourceTexture=Lt}}}}for(let lt=0;lt<M.length;lt++){let Mt=b[lt],ct=M[lt];Mt!==null&&ct!==void 0&&ct.update(Mt,it,c||o)}at&&at(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let K=new i0;K.setAnimationLoop($),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}},lr=new qn,f2=new kt;function d2(r,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Lf(r)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,v,y,_){x.isMeshBasicMaterial||x.isMeshLambertMaterial?s(g,x):x.isMeshToonMaterial?(s(g,x),u(g,x)):x.isMeshPhongMaterial?(s(g,x),h(g,x)):x.isMeshStandardMaterial?(s(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,_)):x.isMeshMatcapMaterial?(s(g,x),p(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),m(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,y):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Un&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Un&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(lr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,y){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=y*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,v){g.ior.value=x.ior,x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Un&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p2(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let M=y.program;n.updateUBOMapping(v,M);let b=t.render.frame;s[v.id]!==b&&(f(v),s[v.id]=b)}function h(v){let y=u();v.__bindingPointIndex=y;let _=r.createBuffer(),M=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,M,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,E=_.length;b<E;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,T=A.length;S<T;S++){let R=A[S];if(d(R,b,S,M)===!0){let C=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],F=0;for(let z=0;z<I.length;z++){let H=I[z],Z=m(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,C+F,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,C,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,y,_,M){let b=v.value,E=y+"_"+_;if(M[E]===void 0)return typeof b=="number"||typeof b=="boolean"?M[E]=b:M[E]=b.clone(),!0;{let A=M[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(v){let y=v.uniforms,_=0,M=16;for(let E=0,A=y.length;E<A;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,R=S.length;T<R;T++){let C=S[T],I=Array.isArray(C.value)?C.value:[C.value];for(let F=0,z=I.length;F<z;F++){let H=I[F],Z=m(H),B=_%M,N=B%Z.boundary,G=B+N;_+=N,G!==0&&M-G<Z.storage&&(_+=M-G),C.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=Z.storage}}}let b=_%M;return b>0&&(_+=M-b),v.__size=_,v.__cache={},this}function m(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function x(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:x}}var ah=class{constructor(t={}){let{canvas:e=Tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),m=new Int32Array(4),g=null,x=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Le;let b=0,E=0,A=null,S=-1,T=null,R=new fe,C=new fe,I=null,F=new Tt(0),z=0,H=e.width,Z=e.height,B=1,N=null,G=null,V=new fe(0,0,H,Z),Q=new fe(0,0,H,Z),at=!1,$=new Ki,K=!1,X=!1,it=new kt,lt=new O,Mt=new fe,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function qt(){return A===null?B:1}let U=n;function te(P,j){return e.getContext(P,j)}try{let P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let j="webgl2";if(U=te(j,P),U===null)throw te(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let W,Lt,xt,Xt,Rt,Gt,ie,oe,L,w,q,nt,ot,tt,wt,ut,yt,Dt,dt,vt,Ft,Pt,_t,Wt;function k(){W=new Ly(U),W.init(),Pt=new l2(U,W),Lt=new Ty(U,W,t,Pt),xt=new a2(U,W),Lt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),Xt=new Uy(U),Rt=new YM,Gt=new c2(U,W,xt,Rt,Lt,Pt,Xt),ie=new Ay(_),oe=new Iy(_),L=new Hx(U),_t=new Sy(U,L),w=new Dy(U,L,Xt,_t),q=new Oy(U,w,L,Xt),dt=new Fy(U,Lt,Gt),ut=new wy(Rt),nt=new jM(_,ie,oe,W,Lt,_t,ut),ot=new d2(_,Rt),tt=new ZM,wt=new n2(W),Dt=new by(_,ie,oe,xt,q,d,l),yt=new r2(_,q,Lt),Wt=new p2(U,Xt,Lt,xt),vt=new Ey(U,W,Xt),Ft=new Ny(U,W,Xt),Xt.programs=nt.programs,_.capabilities=Lt,_.extensions=W,_.properties=Rt,_.renderLists=tt,_.shadowMap=yt,_.state=xt,_.info=Xt}k();let ft=new $f(_,U);this.xr=ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=W.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=W.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(H,Z,!1))},this.getSize=function(P){return P.set(H,Z)},this.setSize=function(P,j,J=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=P,Z=j,e.width=Math.floor(P*B),e.height=Math.floor(j*B),J===!0&&(e.style.width=P+"px",e.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(H*B,Z*B).floor()},this.setDrawingBufferSize=function(P,j,J){H=P,Z=j,B=J,e.width=Math.floor(P*J),e.height=Math.floor(j*J),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,j,J,et){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,j,J,et),xt.viewport(R.copy(V).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,j,J,et){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,j,J,et),xt.scissor(C.copy(Q).multiplyScalar(B).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(P){xt.setScissorTest(at=P)},this.setOpaqueSort=function(P){N=P},this.setTransparentSort=function(P){G=P},this.getClearColor=function(P){return P.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,J=!0){let et=0;if(P){let Y=!1;if(A!==null){let mt=A.texture.format;Y=mt===Rl||mt===Al||mt===wl}if(Y){let mt=A.texture.type,St=mt===ti||mt===Ss||mt===co||mt===Es||mt===El||mt===Tl,zt=Dt.getClearColor(),Nt=Dt.getClearAlpha(),jt=zt.r,Zt=zt.g,Vt=zt.b;St?(p[0]=jt,p[1]=Zt,p[2]=Vt,p[3]=Nt,U.clearBufferuiv(U.COLOR,0,p)):(m[0]=jt,m[1]=Zt,m[2]=Vt,m[3]=Nt,U.clearBufferiv(U.COLOR,0,m))}else et|=U.COLOR_BUFFER_BIT}j&&(et|=U.DEPTH_BUFFER_BIT),J&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Dt.dispose(),tt.dispose(),wt.dispose(),Rt.dispose(),ie.dispose(),oe.dispose(),q.dispose(),_t.dispose(),Wt.dispose(),nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",En),ft.removeEventListener("sessionend",Er),Re.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Xt.autoReset,j=yt.enabled,J=yt.autoUpdate,et=yt.needsUpdate,Y=yt.type;k(),Xt.autoReset=P,yt.enabled=j,yt.autoUpdate=J,yt.needsUpdate=et,yt.type=Y}function pt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function rt(P){let j=P.target;j.removeEventListener("dispose",rt),Bt(j)}function Bt(P){$t(P),Rt.remove(P)}function $t(P){let j=Rt.get(P).programs;j!==void 0&&(j.forEach(function(J){nt.releaseProgram(J)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,J,et,Y,mt){j===null&&(j=ct);let St=Y.isMesh&&Y.matrixWorld.determinant()<0,zt=Fo(P,j,J,et,Y);xt.setMaterial(et,St);let Nt=J.index,jt=1;if(et.wireframe===!0){if(Nt=w.getWireframeAttribute(J),Nt===void 0)return;jt=2}let Zt=J.drawRange,Vt=J.attributes.position,ce=Zt.start*jt,Ee=(Zt.start+Zt.count)*jt;mt!==null&&(ce=Math.max(ce,mt.start*jt),Ee=Math.min(Ee,(mt.start+mt.count)*jt)),Nt!==null?(ce=Math.max(ce,0),Ee=Math.min(Ee,Nt.count)):Vt!=null&&(ce=Math.max(ce,0),Ee=Math.min(Ee,Vt.count));let Fe=Ee-ce;if(Fe<0||Fe===1/0)return;_t.setup(Y,et,zt,J,Nt);let ve,Me=vt;if(Nt!==null&&(ve=L.get(Nt),Me=Ft,Me.setIndex(ve)),Y.isMesh)et.wireframe===!0?(xt.setLineWidth(et.wireframeLinewidth*qt()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(Y.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),xt.setLineWidth(Ht*qt()),Y.isLineSegments?Me.setMode(U.LINES):Y.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else Y.isPoints?Me.setMode(U.POINTS):Y.isSprite&&Me.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ht=Y._multiDrawStarts,Ce=Y._multiDrawCounts,le=Y._multiDrawCount,_e=Nt?L.get(Nt).bytesPerElement:1,Hi=Rt.get(et).currentProgram.getUniforms();for(let je=0;je<le;je++)Hi.setValue(U,"_gl_DrawID",je),Me.render(Ht[je]/_e,Ce[je])}else if(Y.isInstancedMesh)Me.renderInstances(ce,Fe,Y.count);else if(J.isInstancedBufferGeometry){let Ht=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ce=Math.min(J.instanceCount,Ht);Me.renderInstances(ce,Fe,Ce)}else Me.render(ce,Fe)};function pe(P,j,J){P.transparent===!0&&P.side===ge&&P.forceSinglePass===!1?(P.side=Un,P.needsUpdate=!0,Vn(P,j,J),P.side=gi,P.needsUpdate=!0,Vn(P,j,J),P.side=ge):Vn(P,j,J)}this.compile=function(P,j,J=null){J===null&&(J=P),x=wt.get(J),x.init(j),y.push(x),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),P!==J&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights();let et=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){let zt=mt[St];pe(zt,J,Y),et.add(zt)}else pe(mt,J,Y),et.add(mt)}),x=y.pop(),et},this.compileAsync=function(P,j,J=null){let et=this.compile(P,j,J);return new Promise(Y=>{function mt(){if(et.forEach(function(St){Rt.get(St).currentProgram.isReady()&&et.delete(St)}),et.size===0){Y(P);return}setTimeout(mt,10)}W.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let xe=null;function Hn(P){xe&&xe(P)}function En(){Re.stop()}function Er(){Re.start()}let Re=new i0;Re.setAnimationLoop(Hn),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(P){xe=P,ft.setAnimationLoop(P),P===null?Re.stop():Re.start()},ft.addEventListener("sessionstart",En),ft.addEventListener("sessionend",Er),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(j),j=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,j,A),x=wt.get(P,y.length),x.init(j),y.push(x),it.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$.setFromProjectionMatrix(it,pi,j.reversedDepth),X=this.localClippingEnabled,K=ut.init(this.clippingPlanes,X),g=tt.get(P,v.length),g.init(),v.push(g),ft.enabled===!0&&ft.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&Tr(mt,j,-1/0,_.sortObjects)}Tr(P,j,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(N,G),Ct=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ct&&Dt.addToRenderList(g,P),this.info.render.frame++,K===!0&&ut.beginShadows();let J=x.state.shadowsArray;yt.render(J,P,j),K===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,Y=g.transmissive;if(x.setupLights(),j.isArrayCamera){let mt=j.cameras;if(Y.length>0)for(let St=0,zt=mt.length;St<zt;St++){let Nt=mt[St];Uo(et,Y,P,Nt)}Ct&&Dt.render(P);for(let St=0,zt=mt.length;St<zt;St++){let Nt=mt[St];hs(g,P,Nt,Nt.viewport)}}else Y.length>0&&Uo(et,Y,P,j),Ct&&Dt.render(P),hs(g,P,j);A!==null&&E===0&&(Gt.updateMultisampleRenderTarget(A),Gt.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,j),_t.resetDefaultState(),S=-1,T=null,y.pop(),y.length>0?(x=y[y.length-1],K===!0&&ut.setGlobalState(_.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Tr(P,j,J,et){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||$.intersectsSprite(P)){et&&Mt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(it);let St=q.update(P),zt=P.material;zt.visible&&g.push(P,St,zt,J,Mt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||$.intersectsObject(P))){let St=q.update(P),zt=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Mt.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Mt.copy(St.boundingSphere.center)),Mt.applyMatrix4(P.matrixWorld).applyMatrix4(it)),Array.isArray(zt)){let Nt=St.groups;for(let jt=0,Zt=Nt.length;jt<Zt;jt++){let Vt=Nt[jt],ce=zt[Vt.materialIndex];ce&&ce.visible&&g.push(P,St,ce,J,Mt.z,Vt)}}else zt.visible&&g.push(P,St,zt,J,Mt.z,null)}}let mt=P.children;for(let St=0,zt=mt.length;St<zt;St++)Tr(mt[St],j,J,et)}function hs(P,j,J,et){let Y=P.opaque,mt=P.transmissive,St=P.transparent;x.setupLightsView(J),K===!0&&ut.setGlobalState(_.clippingPlanes,J),et&&xt.viewport(R.copy(et)),Y.length>0&&Us(Y,j,J),mt.length>0&&Us(mt,j,J),St.length>0&&Us(St,j,J),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Uo(P,j,J,et){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[et.id]===void 0&&(x.state.transmissionRenderTarget[et.id]=new Ge(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?gn:ti,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let mt=x.state.transmissionRenderTarget[et.id],St=et.viewport||R;mt.setSize(St.z*_.transmissionResolutionScale,St.w*_.transmissionResolutionScale);let zt=_.getRenderTarget(),Nt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(mt),_.getClearColor(F),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&Dt.render(J);let Zt=_.toneMapping;_.toneMapping=ns;let Vt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),x.setupLightsView(et),K===!0&&ut.setGlobalState(_.clippingPlanes,et),Us(P,J,et),Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt),W.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ee=0,Fe=j.length;Ee<Fe;Ee++){let ve=j[Ee],Me=ve.object,Ht=ve.geometry,Ce=ve.material,le=ve.group;if(Ce.side===ge&&Me.layers.test(et.layers)){let _e=Ce.side;Ce.side=Un,Ce.needsUpdate=!0,wr(Me,J,et,Ht,Ce,le),Ce.side=_e,Ce.needsUpdate=!0,ce=!0}}ce===!0&&(Gt.updateMultisampleRenderTarget(mt),Gt.updateRenderTargetMipmap(mt))}_.setRenderTarget(zt,Nt,jt),_.setClearColor(F,z),Vt!==void 0&&(et.viewport=Vt),_.toneMapping=Zt}function Us(P,j,J){let et=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,mt=P.length;Y<mt;Y++){let St=P[Y],zt=St.object,Nt=St.geometry,jt=St.group,Zt=St.material;Zt.allowOverride===!0&&et!==null&&(Zt=et),zt.layers.test(J.layers)&&wr(zt,j,J,Nt,Zt,jt)}}function wr(P,j,J,et,Y,mt){P.onBeforeRender(_,j,J,et,Y,mt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(_,j,J,et,P,mt),Y.transparent===!0&&Y.side===ge&&Y.forceSinglePass===!1?(Y.side=Un,Y.needsUpdate=!0,_.renderBufferDirect(J,j,et,Y,P,mt),Y.side=gi,Y.needsUpdate=!0,_.renderBufferDirect(J,j,et,Y,P,mt),Y.side=ge):_.renderBufferDirect(J,j,et,Y,P,mt),P.onAfterRender(_,j,J,et,Y,mt)}function Vn(P,j,J){j.isScene!==!0&&(j=ct);let et=Rt.get(P),Y=x.state.lights,mt=x.state.shadowsArray,St=Y.state.version,zt=nt.getParameters(P,Y.state,mt,j,J),Nt=nt.getProgramCacheKey(zt),jt=et.programs;et.environment=P.isMeshStandardMaterial?j.environment:null,et.fog=j.fog,et.envMap=(P.isMeshStandardMaterial?oe:ie).get(P.envMap||et.environment),et.envMapRotation=et.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",rt),jt=new Map,et.programs=jt);let Zt=jt.get(Nt);if(Zt!==void 0){if(et.currentProgram===Zt&&et.lightsStateVersion===St)return Ar(P,zt),Zt}else zt.uniforms=nt.getUniforms(P),P.onBeforeCompile(zt,_),Zt=nt.acquireProgram(zt,Nt),jt.set(Nt,Zt),et.uniforms=zt.uniforms;let Vt=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=ut.uniform),Ar(P,zt),et.needsLights=_u(P),et.lightsStateVersion=St,et.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=Zt,et.uniformsList=null,Zt}function Si(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=po.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Ar(P,j){let J=Rt.get(P);J.outputColorSpace=j.outputColorSpace,J.batching=j.batching,J.batchingColor=j.batchingColor,J.instancing=j.instancing,J.instancingColor=j.instancingColor,J.instancingMorph=j.instancingMorph,J.skinning=j.skinning,J.morphTargets=j.morphTargets,J.morphNormals=j.morphNormals,J.morphColors=j.morphColors,J.morphTargetsCount=j.morphTargetsCount,J.numClippingPlanes=j.numClippingPlanes,J.numIntersection=j.numClipIntersection,J.vertexAlphas=j.vertexAlphas,J.vertexTangents=j.vertexTangents,J.toneMapping=j.toneMapping}function Fo(P,j,J,et,Y){j.isScene!==!0&&(j=ct),Gt.resetTextureUnits();let mt=j.fog,St=et.isMeshStandardMaterial?j.environment:null,zt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xn,Nt=(et.isMeshStandardMaterial?oe:ie).get(et.envMap||St),jt=et.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Vt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,Ee=!!J.morphAttributes.color,Fe=ns;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let ve=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Me=ve!==void 0?ve.length:0,Ht=Rt.get(et),Ce=x.state.lights;if(K===!0&&(X===!0||P!==T)){let ln=P===T&&et.id===S;ut.setState(et,P,ln)}let le=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ce.state.version||Ht.outputColorSpace!==zt||Y.isBatchedMesh&&Ht.batching===!1||!Y.isBatchedMesh&&Ht.batching===!0||Y.isBatchedMesh&&Ht.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ht.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ht.instancing===!1||!Y.isInstancedMesh&&Ht.instancing===!0||Y.isSkinnedMesh&&Ht.skinning===!1||!Y.isSkinnedMesh&&Ht.skinning===!0||Y.isInstancedMesh&&Ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ht.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ht.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ht.instancingMorph===!1&&Y.morphTexture!==null||Ht.envMap!==Nt||et.fog===!0&&Ht.fog!==mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ut.numPlanes||Ht.numIntersection!==ut.numIntersection)||Ht.vertexAlphas!==jt||Ht.vertexTangents!==Zt||Ht.morphTargets!==Vt||Ht.morphNormals!==ce||Ht.morphColors!==Ee||Ht.toneMapping!==Fe||Ht.morphTargetsCount!==Me)&&(le=!0):(le=!0,Ht.__version=et.version);let _e=Ht.currentProgram;le===!0&&(_e=Vn(et,j,Y));let Hi=!1,je=!1,us=!1,De=_e.getUniforms(),ye=Ht.uniforms;if(xt.useProgram(_e.program)&&(Hi=!0,je=!0,us=!0),et.id!==S&&(S=et.id,je=!0),Hi||T!==P){xt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),De.setValue(U,"projectionMatrix",P.projectionMatrix),De.setValue(U,"viewMatrix",P.matrixWorldInverse);let hn=De.map.cameraPosition;hn!==void 0&&hn.setValue(U,lt.setFromMatrixPosition(P.matrixWorld)),Lt.logarithmicDepthBuffer&&De.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&De.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,je=!0,us=!0)}if(Y.isSkinnedMesh){De.setOptional(U,Y,"bindMatrix"),De.setOptional(U,Y,"bindMatrixInverse");let ln=Y.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),De.setValue(U,"boneTexture",ln.boneTexture,Gt))}Y.isBatchedMesh&&(De.setOptional(U,Y,"batchingTexture"),De.setValue(U,"batchingTexture",Y._matricesTexture,Gt),De.setOptional(U,Y,"batchingIdTexture"),De.setValue(U,"batchingIdTexture",Y._indirectTexture,Gt),De.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(U,"batchingColorTexture",Y._colorsTexture,Gt));let Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&dt.update(Y,J,_e),(je||Ht.receiveShadow!==Y.receiveShadow)&&(Ht.receiveShadow=Y.receiveShadow,De.setValue(U,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ye.envMap.value=Nt,ye.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&j.environment!==null&&(ye.envMapIntensity.value=j.environmentIntensity),je&&(De.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Oo(ye,us),mt&&et.fog===!0&&ot.refreshFogUniforms(ye,mt),ot.refreshMaterialUniforms(ye,et,B,Z,x.state.transmissionRenderTarget[P.id]),po.upload(U,Si(Ht),ye,Gt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(po.upload(U,Si(Ht),ye,Gt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&De.setValue(U,"center",Y.center),De.setValue(U,"modelViewMatrix",Y.modelViewMatrix),De.setValue(U,"normalMatrix",Y.normalMatrix),De.setValue(U,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let ln=et.uniformsGroups;for(let hn=0,Rr=ln.length;hn<Rr;hn++){let Wn=ln[hn];Wt.update(Wn,_e),Wt.bind(Wn,_e)}}return _e}function Oo(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function _u(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,j,J){let et=Rt.get(P);et.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Rt.get(P.texture).__webglTexture=j,Rt.get(P.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:J,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let J=Rt.get(P);J.__webglFramebuffer=j,J.__useDefaultFramebuffer=j===void 0};let zo=U.createFramebuffer();this.setRenderTarget=function(P,j=0,J=0){A=P,b=j,E=J;let et=!0,Y=null,mt=!1,St=!1;if(P){let Nt=Rt.get(P);if(Nt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)Gt.setupRenderTarget(P);else if(Nt.__hasExternalTextures)Gt.rebindTextures(P,Rt.get(P.texture).__webglTexture,Rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Vt=P.depthTexture;if(Nt.__boundDepthTexture!==Vt){if(Vt!==null&&Rt.has(Vt)&&(P.width!==Vt.image.width||P.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(P)}}let jt=P.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(St=!0);let Zt=Rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Zt[j])?Y=Zt[j][J]:Y=Zt[j],mt=!0):P.samples>0&&Gt.useMultisampledRTT(P)===!1?Y=Rt.get(P).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[J]:Y=Zt,R.copy(P.viewport),C.copy(P.scissor),I=P.scissorTest}else R.copy(V).multiplyScalar(B).floor(),C.copy(Q).multiplyScalar(B).floor(),I=at;if(J!==0&&(Y=zo),xt.bindFramebuffer(U.FRAMEBUFFER,Y)&&et&&xt.drawBuffers(P,Y),xt.viewport(R),xt.scissor(C),xt.setScissorTest(I),mt){let Nt=Rt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,Nt.__webglTexture,J)}else if(St){let Nt=j;for(let jt=0;jt<P.textures.length;jt++){let Zt=Rt.get(P.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,Zt.__webglTexture,J,Nt)}}else if(P!==null&&J!==0){let Nt=Rt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(P,j,J,et,Y,mt,St,zt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(Nt=Nt[St]),Nt){xt.bindFramebuffer(U.FRAMEBUFFER,Nt);try{let jt=P.textures[zt],Zt=jt.format,Vt=jt.type;if(!Lt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-et&&J>=0&&J<=P.height-Y&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(j,J,et,Y,Pt.convert(Zt),Pt.convert(Vt),mt))}finally{let jt=A!==null?Rt.get(A).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,j,J,et,Y,mt,St,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(Nt=Nt[St]),Nt)if(j>=0&&j<=P.width-et&&J>=0&&J<=P.height-Y){xt.bindFramebuffer(U.FRAMEBUFFER,Nt);let jt=P.textures[zt],Zt=jt.format,Vt=jt.type;if(!Lt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(j,J,et,Y,Pt.convert(Zt),Pt.convert(Vt),0);let Ee=A!==null?Rt.get(A).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,Ee);let Fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,Fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(ce),U.deleteSync(Fe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,J=0){let et=Math.pow(2,-J),Y=Math.floor(P.image.width*et),mt=Math.floor(P.image.height*et),St=j!==null?j.x:0,zt=j!==null?j.y:0;Gt.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,St,zt,Y,mt),xt.unbindTexture()};let uc=U.createFramebuffer(),yu=U.createFramebuffer();this.copyTextureToTexture=function(P,j,J=null,et=null,Y=0,mt=null){mt===null&&(Y!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=Y,Y=0):mt=0);let St,zt,Nt,jt,Zt,Vt,ce,Ee,Fe,ve=P.isCompressedTexture?P.mipmaps[mt]:P.image;if(J!==null)St=J.max.x-J.min.x,zt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,jt=J.min.x,Zt=J.min.y,Vt=J.isBox3?J.min.z:0;else{let Gn=Math.pow(2,-Y);St=Math.floor(ve.width*Gn),zt=Math.floor(ve.height*Gn),P.isDataArrayTexture?Nt=ve.depth:P.isData3DTexture?Nt=Math.floor(ve.depth*Gn):Nt=1,jt=0,Zt=0,Vt=0}et!==null?(ce=et.x,Ee=et.y,Fe=et.z):(ce=0,Ee=0,Fe=0);let Me=Pt.convert(j.format),Ht=Pt.convert(j.type),Ce;j.isData3DTexture?(Gt.setTexture3D(j,0),Ce=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Gt.setTexture2DArray(j,0),Ce=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(j,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let le=U.getParameter(U.UNPACK_ROW_LENGTH),_e=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hi=U.getParameter(U.UNPACK_SKIP_PIXELS),je=U.getParameter(U.UNPACK_SKIP_ROWS),us=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Vt);let De=P.isDataArrayTexture||P.isData3DTexture,ye=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Gn=Rt.get(P),ln=Rt.get(j),hn=Rt.get(Gn.__renderTarget),Rr=Rt.get(ln.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let Wn=0;Wn<Nt;Wn++)De&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,Y,Vt+Wn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(j).__webglTexture,mt,Fe+Wn)),U.blitFramebuffer(jt,Zt,St,zt,ce,Ee,St,zt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Rt.has(P)){let Gn=Rt.get(P),ln=Rt.get(j);xt.bindFramebuffer(U.READ_FRAMEBUFFER,uc),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,yu);for(let hn=0;hn<Nt;hn++)De?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gn.__webglTexture,Y,Vt+hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gn.__webglTexture,Y),ye?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,mt,Fe+hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,mt),Y!==0?U.blitFramebuffer(jt,Zt,St,zt,ce,Ee,St,zt,U.COLOR_BUFFER_BIT,U.NEAREST):ye?U.copyTexSubImage3D(Ce,mt,ce,Ee,Fe+hn,jt,Zt,St,zt):U.copyTexSubImage2D(Ce,mt,ce,Ee,jt,Zt,St,zt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Ce,mt,ce,Ee,Fe,St,zt,Nt,Me,Ht,ve.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,mt,ce,Ee,Fe,St,zt,Nt,Me,ve.data):U.texSubImage3D(Ce,mt,ce,Ee,Fe,St,zt,Nt,Me,Ht,ve):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,ce,Ee,St,zt,Me,Ht,ve.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,ce,Ee,ve.width,ve.height,Me,ve.data):U.texSubImage2D(U.TEXTURE_2D,mt,ce,Ee,St,zt,Me,Ht,ve);U.pixelStorei(U.UNPACK_ROW_LENGTH,le),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hi),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,us),mt===0&&j.generateMipmaps&&U.generateMipmap(Ce),xt.unbindTexture()},this.initRenderTarget=function(P){Rt.get(P).__webglFramebuffer===void 0&&Gt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Gt.setTextureCube(P,0):P.isData3DTexture?Gt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Gt.setTexture2DArray(P,0):Gt.setTexture2D(P,0),xt.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,xt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Di={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},m2=new vi(-1,1,1,-1,0,1),Kf=class extends Jt{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},g2=new Kf,Ni=class{constructor(t){this._mesh=new re(g2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,m2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lh=class extends On{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_n.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ni(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=class extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},hh=class extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var uh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lh(Di),this.copyPass.material.blending=en,this.clock=new Sa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(o instanceof Ua?n=!0:o instanceof hh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fh=class extends On{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var c0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xo=class r extends On{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(s,o,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ge(s,o,{type:gn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ge(s,o,{type:gn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=c0;this.highPassUniforms=_n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_n.clone(Di.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:Di.vertexShader,fragmentShader:Di.fragmentShader,blending:si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new Ni(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};xo.BlurDirectionX=new At(1,0);xo.BlurDirectionY=new At(0,1);var Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dh=class extends On{constructor(){super(),this.uniforms=_n.clone(Fa.uniforms),this.material=new ga({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new Ni(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ml?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new kt},cameraProjectionMatrixInverse:{value:new kt},cameraWorldMatrix:{value:new kt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},za={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ph={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function l0(r=5){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=x2(t),n=e.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new O(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}let s=new vn(i,t,t);return s.wrapS=fn,s.wrapT=fn,s.needsUpdate=!0,s}function x2(r){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),s=t-1;for(let o=1;o<=e;){if(i===-1&&s===t?(s=t-2,i=0):(s===t&&(s=0),i<0&&(i=t-1)),n[i*t+s]!==0){s-=2,i++;continue}else n[i*t+s]=o++;s++,i--}return n}var Ba={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Jf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraProjectionMatrixInverse:{value:new kt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Jf(r,t,e){let n=v2(r,t,e),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let o=n[s];i+=`vec3(${o.x}, ${o.y}, ${o.z})${s<r-1?",":")"}`}return i}function v2(r,t,e){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*t*i/r,o=Math.pow(i/(r-1),e);n.push(new O(Math.cos(s),Math.sin(s),o))}return n}var mh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=t-f,m=e-d,g,x;p>m?(g=1,x=0):(g=0,x=1);let v=p-g+h,y=m-x+h,_=p-1+2*h,M=m-1+2*h,b=l&255,E=c&255,A=this.perm[b+this.perm[E]]%12,S=this.perm[b+g+this.perm[E+x]]%12,T=this.perm[b+1+this.perm[E+1]]%12,R=.5-p*p-m*m;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[A],p,m));let C=.5-v*v-y*y;C<0?i=0:(C*=C,i=C*C*this._dot(this.grad3[S],v,y));let I=.5-_*_-M*M;return I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[T],_,M)),70*(n+i+s)}noise3d(t,e,n){let i,s,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,m=h-p,g=u-p,x=f-p,v=t-m,y=e-g,_=n-x,M,b,E,A,S,T;v>=y?y>=_?(M=1,b=0,E=0,A=1,S=1,T=0):v>=_?(M=1,b=0,E=0,A=1,S=0,T=1):(M=0,b=0,E=1,A=1,S=0,T=1):y<_?(M=0,b=0,E=1,A=0,S=1,T=1):v<_?(M=0,b=1,E=0,A=0,S=1,T=1):(M=0,b=1,E=0,A=1,S=1,T=0);let R=v-M+d,C=y-b+d,I=_-E+d,F=v-A+2*d,z=y-S+2*d,H=_-T+2*d,Z=v-1+3*d,B=y-1+3*d,N=_-1+3*d,G=h&255,V=u&255,Q=f&255,at=this.perm[G+this.perm[V+this.perm[Q]]]%12,$=this.perm[G+M+this.perm[V+b+this.perm[Q+E]]]%12,K=this.perm[G+A+this.perm[V+S+this.perm[Q+T]]]%12,X=this.perm[G+1+this.perm[V+1+this.perm[Q+1]]]%12,it=.6-v*v-y*y-_*_;it<0?i=0:(it*=it,i=it*it*this._dot3(this.grad3[at],v,y,_));let lt=.6-R*R-C*C-I*I;lt<0?s=0:(lt*=lt,s=lt*lt*this._dot3(this.grad3[$],R,C,I));let Mt=.6-F*F-z*z-H*H;Mt<0?o=0:(Mt*=Mt,o=Mt*Mt*this._dot3(this.grad3[K],F,z,H));let ct=.6-Z*Z-B*B-N*N;return ct<0?a=0:(ct*=ct,a=ct*ct*this._dot3(this.grad3[X],Z,B,N)),32*(i+s+o+a)}noise4d(t,e,n,i){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,m=(t+e+n+i)*l,g=Math.floor(t+m),x=Math.floor(e+m),v=Math.floor(n+m),y=Math.floor(i+m),_=(g+x+v+y)*c,M=g-_,b=x-_,E=v-_,A=y-_,S=t-M,T=e-b,R=n-E,C=i-A,I=S>T?32:0,F=S>R?16:0,z=T>R?8:0,H=S>C?4:0,Z=T>C?2:0,B=R>C?1:0,N=I+F+z+H+Z+B,G=o[N][0]>=3?1:0,V=o[N][1]>=3?1:0,Q=o[N][2]>=3?1:0,at=o[N][3]>=3?1:0,$=o[N][0]>=2?1:0,K=o[N][1]>=2?1:0,X=o[N][2]>=2?1:0,it=o[N][3]>=2?1:0,lt=o[N][0]>=1?1:0,Mt=o[N][1]>=1?1:0,ct=o[N][2]>=1?1:0,Ct=o[N][3]>=1?1:0,qt=S-G+c,U=T-V+c,te=R-Q+c,W=C-at+c,Lt=S-$+2*c,xt=T-K+2*c,Xt=R-X+2*c,Rt=C-it+2*c,Gt=S-lt+3*c,ie=T-Mt+3*c,oe=R-ct+3*c,L=C-Ct+3*c,w=S-1+4*c,q=T-1+4*c,nt=R-1+4*c,ot=C-1+4*c,tt=g&255,wt=x&255,ut=v&255,yt=y&255,Dt=a[tt+a[wt+a[ut+a[yt]]]]%32,dt=a[tt+G+a[wt+V+a[ut+Q+a[yt+at]]]]%32,vt=a[tt+$+a[wt+K+a[ut+X+a[yt+it]]]]%32,Ft=a[tt+lt+a[wt+Mt+a[ut+ct+a[yt+Ct]]]]%32,Pt=a[tt+1+a[wt+1+a[ut+1+a[yt+1]]]]%32,_t=.6-S*S-T*T-R*R-C*C;_t<0?h=0:(_t*=_t,h=_t*_t*this._dot4(s[Dt],S,T,R,C));let Wt=.6-qt*qt-U*U-te*te-W*W;Wt<0?u=0:(Wt*=Wt,u=Wt*Wt*this._dot4(s[dt],qt,U,te,W));let k=.6-Lt*Lt-xt*xt-Xt*Xt-Rt*Rt;k<0?f=0:(k*=k,f=k*k*this._dot4(s[vt],Lt,xt,Xt,Rt));let ft=.6-Gt*Gt-ie*ie-oe*oe-L*L;ft<0?d=0:(ft*=ft,d=ft*ft*this._dot4(s[Ft],Gt,ie,oe,L));let ht=.6-w*w-q*q-nt*nt-ot*ot;return ht<0?p=0:(ht*=ht,p=ht*ht*this._dot4(s[Pt],w,q,nt,ot)),27*(h+u+f+d+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}};var ka=class r extends On{constructor(t,e,n=512,i=512,s,o,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=l0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ge(this.width,this.height,{type:gn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new me({defines:Object.assign({},Oa.defines),uniforms:_n.clone(Oa.uniforms),vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,blending:en,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xa,this.normalMaterial.blending=en,this.pdMaterial=new me({defines:Object.assign({},Ba.defines),uniforms:_n.clone(Ba.uniforms),vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new me({defines:Object.assign({},za.defines),uniforms:_n.clone(za.uniforms),vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:en}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new me({uniforms:_n.clone(Di.uniforms),vertexShader:Di.vertexShader,fragmentShader:Di.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ta,blendDst:nr,blendEquation:Kn,blendSrcAlpha:Ea,blendDstAlpha:nr,blendEquationAlpha:Kn}),this.blendMaterial=new me({uniforms:_n.clone(ph.uniforms),vertexShader:ph.vertexShader,fragmentShader:ph.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ol,blendSrc:Ta,blendDst:nr,blendEquation:Kn,blendSrcAlpha:Ea,blendDstAlpha:nr,blendEquationAlpha:Kn}),this._fsQuad=new Ni(null),this._originalClearColor=new Tt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new $s,this.depthTexture.format=Ts,this.depthTexture.type=Es,this.normalRenderTarget=new Ge(this.width,this.height,{minFilter:tn,magFilter:tn,type:gn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Jf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new mh,n=t*t*4,i=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;i[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new vn(i,t,t,Fn,ti);return s.wrapS=fn,s.wrapT=fn,s.needsUpdate=!0,s}};ka.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var h0={teresa:[1.07,1.09,1.09,1.06,1.06,1.17,1.34,1.37,1.29,1.23,1.12,1,.94,.87,.86,.98,1.11,1.24,1.49,1.44,.99,.71,.73,1.03,1.14,1.11,1.06,1.01,.88,.82,.82,.83,.88,1.02,1.01,.57,.21,.2,.2,.2,.2,.2,.2,.28,.56,.68,.78,.89,1.23,1.53,1.45,1.19,1.1,1.02,.97,1.03,1.19,1.2,1.05,.96,1.03,1.26,1.17,.7,.47,.56,.94,1.11,1.12,1.14,1.12,1.08,1.07,1.08,1.07,1.05,.98,.98,1.09,1.21,1.21,1.14,1.08,.95,.87,.91,1.05,1.09,1.1,1.09,1.1,1.15,1.12,.96,.85,.92,1.19,1.27,1.19,1.08,.64,.2,.2,.2,.2,.3,.95,1.29,.98,.77,.8,1,.93,.53,.32,.27,.28,.32,.56,.93,1.07,1.14,1.16,1.15,1.14,1.14,1.2,1.22,1.21,1.17,1.21,1.35,1.35,1.15,1,.98,1.02,1.02,1.01,1,1,1],antonio:[.2,.2,.2,.45,1.63,.84,.33,.29,.44,.59,.89,1.38,1.44,1.16,.91,.48,.24,.28,.82,1.29,1.31,1.29,1.36,1.6,1.6,1.21,.89,.88,1.09,1.22,1.31,1.39,1.41,1.39,1.37,1.22,1.05,1.03,1.15,1.18,1.05,.9,.93,1.17,1.3,1.34,1.39,1.41,1.45,1.25,.65,.31,.34,.8,1.17,1.31,1.45,1.4,1.16,1.06,1.03,1,1.07,1.36,1.47,1.34,1.21,1.15,1.08,1.07,1.17,1.28,1.29,1.22,1.17,1.07,.96,.98,1.14,1.23,1.25,1.25,1.29,1.42,1.42,1.12,.81,.79,.97,1.08,1.13,1.17,1.19,1.22,1.23,1.2,1.17,1.18,1.26,1.25,1.03,.8,.81,1.06,1.23,1.25,1.25,1.25,1.26,1.24,1.13,1,1.02,1.22,1.34,1.37,1.39,1.36,1.24,1.19,1.21,1.22,1.2,1.17,1.14,1.02,.88,.96,1.46,1.53,.91,.49,.5,.95,1.28,1.23,1.12,1.11,1.15,1.16,1.13,1.09,1.06,.99,1.02,1.4,2.1,.73,.2,.2,.2,.2,.2,.2,.5,1,1,1],amazonas:[1.46,1.46,1.43,1.32,1.25,1.18,1.1,1.1,1.19,1.25,1.3,1.35,1.35,1.28,1.24,1.2,1.15,1.15,1.2,1.23,1.26,1.29,1.21,.99,.9,.98,1.12,1.15,1.12,1.12,1.19,1.31,1.3,1.2,1.16,1.22,1.31,1.33,1.3,1.27,1.23,1.17,1.16,1.17,1.19,1.2,1.21,1.21,1.17,1.03,.98,.98,1.02,1.18,1.25,1.2,1.13,1.13,1.19,1.21,1.19,1.18,1.11,.9,.86,1.03,1.27,1.19,.81,.71,.91,1.23,1.26,1.07,1.01,1.04,1.08,1.09,1.11,1.15,1.24,1.34,1.32,1.19,1.16,1.23,1.32,1.25,1,.93,1.01,1.11,1.15,1.19,1.22,1.3,1.4,1.21,.73,.65,.89,1.27,1.33,1.17,1.13,1.22,1.33,1.29,1.09,1.02,1.02,1.03,1.09,1.29,1.34,1.14,.95,.97,1.16,1.17,.87,.59,.27,.2,.2,.2,1.32,.27,.2,.2,.2,.38,1.39,1.18,1.03,1,1,1,1,1,1,1,1,1,1.02,1.06,1.06,1.12,1.32,1.45,1.36,1.08,1,1,1],cristiano:[1.05,1.09,1.15,1.29,1.32,1.25,1.18,1.14,1.09,1.07,1.07,1.07,1.1,1.18,1.2,1.08,.94,.96,1.16,1.27,1.28,1.26,1.24,1.18,1.16,1.16,1.17,1.16,1.11,1.09,1.14,1.2,1.17,1,.94,1.05,1.22,1.25,1.19,1.16,1.18,1.21,1.19,1.09,1.05,1.09,1.15,1.19,1.23,1.26,1.27,1.26,1.28,1.35,1.37,1.25,1.06,1.03,1.1,1.15,1.18,1.22,1.2,1.09,1.04,1.05,1.08,1.04,.91,.86,.97,1.18,1.21,1.09,1.05,1.13,1.28,1.12,.65,.49,.62,.95,1.08,1.05,1,.86,.69,.65,.66,.68,.76,.87,.94,1.08,1.19,1.27,1.38,1.39,1.31,1.27,1.25,1.24,1.19,1.08,1.02,1.05,1.12,1.14,1.14,1.15,1.29,1.54,1.19,.42,.25,.44,1.31,1.05,.2,.2,.2,1.24,1.18,.2,.2,.2,.59,1.02,1.25,1.33,.94,.52,.45,.5,.56,.74,1.11,1.22,1.11,1.04,1.08,1.21,1.27,1.34,1.34,1.2,1.04,1.04,1.22,1.33,1.31,1.24,1.22,1.23,1.22,1.1,.95,.93,.97,1,1.07,1.19,1.19,1.05,.98,1.05,1.18,1.23,1.18,1.04,1,1]};var Kt=(r,t)=>{let e=atob(r),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new t(n.buffer)},_2=.46,Ha=.15,u0={k:.0145,base:.07},td=[{rms:_2,ganho:1},{rms:1,ganho:.84,nome:"pedra"},{rms:.78,ganho:1.5,nome:"cimento"},{rms:1.1,ganho:1.36,nome:"terra"},{rms:.6,ganho:.97,nome:"bloquete"}],ws=512,Qf=.125,ss=new Float32Array(ws*ws);{let r=1234567,t=()=>(r=Math.imul(r^r>>>15,2246822519)+2654435769|0,((r^r>>>13)>>>0)/4294967296);for(let n of[64,32,16,8,4,2]){let i=ws/n,s=Float32Array.from({length:i*i},()=>t()*2-1),o=Math.sqrt(n*Qf);for(let a=0;a<ws;a++)for(let l=0;l<ws;l++){let c=l/n,h=a/n,u=c|0,f=h|0,d=c-u,p=h-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let m=(u+1)%i,g=(f+1)%i;ss[a*ws+l]+=o*((s[f*i+u]*(1-d)+s[f*i+m]*d)*(1-p)+(s[g*i+u]*(1-d)+s[g*i+m]*d)*p)}}let e=0;for(let n of ss)e+=n*n;e=Math.sqrt(e/ss.length);for(let n=0;n<ss.length;n++)ss[n]/=e}function is(r,t){r/=Qf,t/=Qf;let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=e&511,a=e+1&511,l=(n&511)*ws,c=(n+1&511)*ws;return(ss[l+o]*(1-i)+ss[l+a]*i)*(1-s)+(ss[c+o]*(1-i)+ss[c+a]*i)*s}var y2=[(r,t)=>is(r,t),(r,t)=>is(r,t)*.5+is(r*3,t*3)*.9,(r,t)=>is(r,t),(r,t)=>is(r,t)*(.6+.5*Math.min(2,Math.abs(is(r*.13+9,t*.13)))),(r,t)=>is(r,t)*.6+is(r*4,t*4)*.7],As=class r{constructor(t,e,n=4){this.lx=t.lx,this.lz=t.lz,this.p=t.passo,[this.nx,this.nz]=t.h.n,this.h=Kt(t.h.d,Uint16Array),this.esc=t.esc||200,t.liso&&(this.h=Float32Array.from(this.h,(o,a)=>o+t.liso[a]*this.esc/100)),this.w=t.lx,this.hh=t.lz;let i=this.w*this.hh;this.sd=new Uint8Array(i),this.rm=new Uint8Array(i),this.ob=new Uint8Array(i);for(let o=0;o<i;o++)this.sd[o]=e[o*n],this.rm[o]=e[o*n+1],this.ob[o]=e[o*n+2];this.piso=t.cara?.p?Kt(t.cara.p,Uint8Array):null,this.rota=t.rotas.ida.p,this.ajusta(h0[t.avenida?.id??"teresa"]||[]),this.leDanos(Kt(t.danos,Float32Array)),this.solidos=new Map;let s=Kt(t.solidos,Int16Array);for(let o=0;o<s.length;o+=2)this.poe(this.solidos,{x:s[o]/20,z:s[o+1]/20,r:.2},.2);for(let[o,a]of t.pilares||[])this.poe(this.solidos,{x:o,z:a,r:.5},.5)}static pronto(t){let{danos:e,...n}=t,i=Object.assign(Object.create(r.prototype),n,{aj:null,solidos:new Map});return i.leDanos(e),i}listas(){let{lx:t,lz:e,p:n,nx:i,nz:s,h:o,esc:a,w:l,hh:c,sd:h,rm:u,ob:f,piso:d,crus:p}=this;return{lx:t,lz:e,p:n,nx:i,nz:s,h:o,esc:a,w:l,hh:c,sd:h,rm:u,ob:f,piso:d,danos:p}}leDanos(t){this.crus=t,this.danos=new Map,this.listaDanos=[];for(let e=0;e<t.length;e+=6){let n={x:t[e],z:t[e+1],r:t[e+2],prof:t[e+3],ang:t[e+4],tipo:t[e+5]};this.listaDanos.push(n),this.poe(this.danos,n,n.r)}}ajusta(t){this.aj=null;let e=this.rota;if(!t.length||!e.length)return;this.aj=new Uint8Array(this.w*this.hh).fill(100);let n=new Map;for(let i=0;i<e.length/2;i++){let s=Math.min(t.length-1.001,i/10),o=s|0,a=(t[o]*(1-(s-o))+t[o+1]*(s-o))*100,l=Math.round(e[2*i]/20+this.lx/2),c=Math.round(e[2*i+1]/20+this.lz/2);for(let h=c-9;h<=c+9;h++)for(let u=l-9;u<=l+9;u++){let f=(u-l)**2+(h-c)**2,d=h*this.w+u;f<81&&f<(n.get(d)??1e9)&&u>=0&&h>=0&&u<this.w&&h<this.hh&&(n.set(d,f),this.aj[d]=Math.min(255,a))}}}poe(t,e,n){for(let i=Math.floor((e.x-n)/4);i<=Math.floor((e.x+n)/4);i++)for(let s=Math.floor((e.z-n)/4);s<=Math.floor((e.z+n)/4);s++){let o=i*4096+s;(t.get(o)||t.set(o,[]).get(o)).push(e)}}perto(t,e,n){return t.get(Math.floor(e/4)*4096+Math.floor(n/4))}amostra(t,e,n){let i=e+this.lx/2-.5,s=n+this.lz/2-.5;i=Math.min(Math.max(i,0),this.w-1.001),s=Math.min(Math.max(s,0),this.hh-1.001);let o=i|0,a=s|0,l=i-o,c=s-a,h=a*this.w+o,u=this.w;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+u]*(1-l)+t[h+u+1]*l)*c}relevo(t,e){let n=(t+this.lx/2)/this.p,i=(e+this.lz/2)/this.p;n=Math.min(Math.max(n,0),this.nx-1.001),i=Math.min(Math.max(i,0),this.nz-1.001);let s=n|0,o=i|0,a=n-s,l=i-o,c=o*this.nx+s,h=this.h;return((h[c]*(1-a)+h[c+1]*a)*(1-l)+(h[c+this.nx]*(1-a)+h[c+this.nx+1]*a)*l)/this.esc}correcao(t,e,n){let i=(e+this.lx/2)/this.p,s=(n+this.lz/2)/this.p;i=Math.min(Math.max(i,0),this.nx-1.001),s=Math.min(Math.max(s,0),this.nz-1.001);let o=i|0,a=s|0,l=i-o,c=s-a,h=a*this.nx+o;return((t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+this.nx]*(1-l)+t[h+this.nx+1]*l)*c)/100}borda(t,e){return(this.amostra(this.sd,t,e)-128)/16}naPista(t,e){return this.borda(t,e)>-.3}obstaculo(t,e){return this.amostra(this.ob,t,e)/16}medido(t,e){let n=Math.round(t+this.lx/2-.5),i=Math.round(e+this.lz/2-.5);return n<0||i<0||n>=this.w||i>=this.hh?0:this.rm[i*this.w+n]/100}tipoPiso(t,e){let n=this.piso;if(!n)return 0;let i=Math.floor(t/2+125),s=Math.floor(e/2+125);return n[(s<0?0:s>249?249:s)*250+(i<0?0:i>249?249:i)]}aspereza(t,e,n,i){let s=td[t];return y2[t](e,n)*Math.max(0,Math.max(i||s.rms,.2)-u0.base)*u0.k*s.ganho}rua(t,e){let n=this.medido(t,e);if(!this.piso)return this.aspereza(0,t,e,n);let i=this.tipoPiso(t-1,e-1),s=this.tipoPiso(t+1,e-1),o=this.tipoPiso(t-1,e+1),a=this.tipoPiso(t+1,e+1);if(i===s&&i===o&&i===a)return this.aspereza(i,t,e,n);let l=t/2-.5,c=e/2-.5,h=l-Math.floor(l),u=c-Math.floor(c);return(1-h)*(1-u)*this.aspereza(i,t,e,n)+h*(1-u)*this.aspereza(s,t,e,n)+(1-h)*u*this.aspereza(o,t,e,n)+h*u*this.aspereza(a,t,e,n)}dano(t,e){let n=0,i=this.perto(this.danos,t,e);if(i)for(let s of i){let o=Math.hypot(t-s.x,e-s.z)/s.r;if(!(o>=1))if(s.tipo===0){let a=Math.min(1,(1-o)/.38);n-=s.prof*a*a*(3-2*a)}else n+=s.prof*Math.min(1,(1-o)/.12)}return n}altura(t,e){let n=this.borda(t,e),i=this.relevo(t,e);return n<.08&&(i+=Ha*Math.min(1,(.08-n)/.16)),i+(n>0?(this.aj?this.rua(t,e)*this.amostra(this.aj,t,e)/100:this.rua(t,e))+this.dano(t,e):is(t*.7,e*.7)*.012)}};var we=.0020833333333333333,Va=9.81,M2=[[1,1],[-1,1],[1,-1],[-1,-1]],b2=[[0,1],[0,-1]],ed={nome:"carro",rodas:M2,massa:1060,roda:34,raio:.313,entreA:1.16,entreB:1.468,meiaBitola:.733,cg:.54,ix:1480,iy:1700,iz:400,ks:22e3,ccomp:1450,cext:2250,curso:.17,batente:16e4,barra:9e3,kt:19e4,ct:320,mu:.95,potencia:6e4,forcaMax:4500,motor:[.5,0],freio:10400,fr:[.31,.19],mao:3600,arrasto:.72,rolagem:.014,esterco:.58,drift:{solta:.5,angulo:.62,forca:5,empurra:2.6},celular:.75,meiaLarg:.82,frente:1.9,tras:-2.15,folga:.45},f0={nome:"moto",rodas:b2,massa:176,roda:11,raio:.31,entreA:.66,entreB:.63,meiaBitola:0,cg:.66,ix:27,iy:20,iz:12,ks:10500,ccomp:300,cext:620,curso:.12,batente:6e4,barra:0,kt:95e3,ct:170,mu:1.15,potencia:8600,forcaMax:820,motor:[0,1],freio:1900,fr:[.62,.38],mao:500,arrasto:.5,rolagem:.016,esterco:.48,celular:.45,meiaLarg:.3,frente:.95,tras:-.95,folga:.3,firme:22,aLat:8,abre:.002},qe=(r,t,e)=>r<t?t:r>e?e:r,d0=(r,t)=>Math.min(r.esterco/(1+(t/11)**2*.9),r.aLat?Math.atan(r.aLat*((r.entreA+r.entreB)/Math.max(1,t*t)+r.abre)):9),Ga=class{constructor(t,e=ed){this.t=t,this.C=e,this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.w=[0,0,0],this.rodas=e.rodas.map(([n,i])=>({s:n,e:i,y:0,vy:0,giro:0,carga:0,g:0,slip:0,mola:0})),this.volante=0,this.cmd={gas:0,freio:0,dir:0,mao:0,re:0},this.batida=0,this.choque=0,this.pancada=0,this.deita=0,this.vDeita=0,this.ac=0,this.acS=0,this.empina=0,this.vEmpina=0,this.puxou=0,this.caiu=0,this.drift=0,this.M=new Float64Array(9)}poe(t,e,n,i=0){let s=this.C,o=this.rodas.length,a=s.massa*Va/o/s.ks,l=0;this.q=[0,Math.sin(n/2),0,Math.cos(n/2)],this.matriz();let c=this.M;for(let h of this.rodas){let u=h.e>0?s.entreA:-s.entreB,f=t+c[0]*h.s*s.meiaBitola+c[2]*u,d=e+c[6]*h.s*s.meiaBitola+c[8]*u;h.g=this.t.altura(f,d),h.y=h.g+s.raio-.015,h.vy=0,l+=h.g/o}this.p=[t,l+s.cg,e],this.v=[c[2]*i,0,c[8]*i],this.w=[0,0,0],this.volante=0,this.est=a,this.deita=this.vDeita=this.empina=this.vEmpina=0,this.drift=0}get desliza(){let t=this.M;return Math.atan2(this.v[0]*t[0]+this.v[2]*t[6],Math.max(.1,Math.abs(this.vel)))}matriz(){let[t,e,n,i]=this.q,s=this.M;s[0]=1-2*(e*e+n*n),s[1]=2*(t*e-n*i),s[2]=2*(t*n+e*i),s[3]=2*(t*e+n*i),s[4]=1-2*(t*t+n*n),s[5]=2*(e*n-t*i),s[6]=2*(t*n-e*i),s[7]=2*(e*n+t*i),s[8]=1-2*(t*t+e*e)}get vel(){let t=this.M;return this.v[0]*t[2]+this.v[1]*t[5]+this.v[2]*t[8]}get rumo(){return Math.atan2(this.M[2],this.M[8])}passo(){this.t.nivel?.(this.p[1],this.p[0],this.p[2]);let t=this.C,e=this.rodas.length,n=e===2,i=(t.massa/e+t.roda)*Va,s=this.t,o=this.cmd,a=this.M;this.matriz();let l=this.vel,c=Math.abs(l);t.drift&&this.derrapa(o,c);let h=o.dir*Math.min(t.esterco,d0(t,c)*(1+1.5*this.drift)),u=(2.1-Math.min(1.1,c/28)+2*this.drift)*we;this.volante+=qe(h-this.volante,-u,u);let f=[0,-t.massa*Va,0],d=[0,0,0],p=t.arrasto*.5*1.2*Math.hypot(...this.v);f[0]-=p*this.v[0],f[2]-=p*this.v[2];let m=(o.re?-1:1)*o.gas*Math.min(t.forcaMax,t.potencia/Math.max(4,c))*(o.re&&l<-8?0:1),g=this.rodas,x=[0,0,0,0];for(let $=0;$<e;$++){let K=g[$],X=K.s*t.meiaBitola,it=K.e>0?t.entreA:-t.entreB,lt=t.raio-t.cg;K.rx=a[0]*X+a[1]*lt+a[2]*it,K.ry=a[3]*X+a[4]*lt+a[5]*it,K.rz=a[6]*X+a[7]*lt+a[8]*it,K.x=this.p[0]+K.rx,K.z=this.p[2]+K.rz,x[$]=K.mola=K.y-(this.p[1]+K.ry)}let v=n?[qe(g[1].carga/i*3-.3,.05,1),qe(g[0].carga/i*3-.3,.05,1)]:[1,1],y=n?Math.min(1,Math.abs(this.w[1]*l)/t.aLat):0,_=1-.72*y,[M,b,E]=this.w;this.pancada=0;for(let $=0;$<e;$++){let K=g[$],X=this.v[1]+E*K.rx-M*K.rz,it=K.vy-X,lt=t.ks*(K.mola+this.est)+(it>0?t.ccomp:t.cext)*it+(n?0:t.barra*(K.mola-x[$^1])*.5);K.mola>t.curso*.5&&(lt+=t.batente*(K.mola-t.curso*.5)),K.mola<-t.curso&&(lt=Math.min(lt,0)+t.batente*.4*(K.mola+t.curso));let Mt=K.e>0?this.volante:0,ct=Math.cos(Mt),Ct=Math.sin(Mt),qt=a[2]*ct+a[0]*Ct,U=a[8]*ct+a[6]*Ct,te=Math.hypot(qt,U)||1;qt/=te,U/=te;let W=0;for(let Ft=-2;Ft<=2;Ft++)W+=s.altura(K.x+qt*Ft*.05,K.z+U*Ft*.05)*(Ft?Ft*Ft>1?.12:.23:.3);let Lt=qe((W-K.g)/we,-4,4);K.g=W;let xt=W+t.raio-K.y,Xt=xt>0?Math.max(0,t.kt*xt+t.ct*(Lt-K.vy)):0;K.carga=Xt,K.vy+=(Xt-lt-t.roda*Va)/t.roda*we,K.y+=K.vy*we,Math.abs(Xt-i)*2800/i>this.pancada&&(this.pancada=Math.abs(Xt-i)*2800/i);let Rt=this.v[0]+b*K.rz-E*K.ry,Gt=this.v[2]+M*K.ry-b*K.rx,ie=Rt*qt+Gt*U,oe=Rt*U-Gt*qt,L=s.borda(K.x,K.z)<-2.4?.62:1,w=t.mu*L*(s.aderencia||1)*(K.e<0&&this.drift?1-t.drift.solta*this.drift:1),q=w*Xt,nt=Math.atan2(oe,Math.abs(ie)+.6),ot=-q*Math.sin(1.45*Math.atan(9.5*nt));if(Math.abs(ie)<2){let Ft=qe(-oe*i*1.4,-q,q),Pt=Math.abs(ie)/2;ot=Ft*(1-Pt)+ot*Pt}let tt=m*v[1]*t.motor[K.e>0?0:1],wt=o.freio*v[0]*_*t.freio*t.fr[K.e>0?0:1]+(o.mao&&K.e<0?t.mao*(1-.85*this.drift):0)+t.rolagem*Xt*(L<1?4:1);if(tt-=qe(ie*i*.6,-wt,wt),n&&K.e>0&&this.empina>.12&&(ot*=.3,tt=0),n&&!o.mao){let Ft=Math.sqrt(Math.max(q*q*.97-ot*ot,(q*.12)**2));tt=qe(tt,-Ft,Ft)}tt=qe(tt,-q*.98,q*.98);let ut=Math.hypot(tt,ot),yt=ut>q&&ut>0?q/ut:1;tt*=yt,ot*=yt,K.slip=Math.abs(oe)*Math.min(1,Xt/i*2)+(yt<.9?.8:0);let Dt=tt*qt+ot*U,dt=tt*U-ot*qt,vt=K.ry-t.raio*.72;f[0]+=Dt,f[1]+=lt,f[2]+=dt,d[0]+=vt*dt-K.rz*lt,d[1]+=K.rz*Dt-K.rx*dt,d[2]+=K.rx*lt-vt*Dt,K.giro+=ie/t.raio*we,K.vl=ie}let A=we/t.massa,S=f[1]/t.massa;this.v[0]+=f[0]*A,this.v[1]+=f[1]*A,this.v[2]+=f[2]*A;let T=($,K)=>a[K]*$[0]+a[3+K]*$[1]+a[6+K]*$[2],R=[t.ix,t.iy,t.iz],C=[0,1,2].map($=>T(d,$)/R[$]);if(n&&(C[2]=-90*a[3]-16*T(this.w,2)),t.firme&&!o.mao&&c>1.5&&g.some($=>$.carga>0)){let $=this.v[0]*a[0]+this.v[2]*a[6],K=qe(l*Math.tan(this.volante)/(t.entreA+t.entreB),-t.aLat/c,t.aLat/c)+qe(Math.atan2($,c),-.6,.6)*4;C[1]+=qe((K-this.w[1])*t.firme,-40,40)}if(this.drift>.02&&g.some($=>$.carga>0)){let $=t.drift,K=this.drift,X=qe(l*Math.tan(this.volante)/(t.entreA+t.entreB),-7/Math.max(3,c),7/Math.max(3,c))+(this.desliza+o.dir*$.angulo*(o.mao||o.gas>.3?1:.4))*3;C[1]+=qe((X-this.w[1])*$.forca*K,-14,14);let it=o.gas*$.empurra*K*Math.min(1,Math.abs(this.desliza)*3)*we;this.v[0]+=a[2]*it,this.v[2]+=a[8]*it}let I=[0,1,2].map($=>T(this.w,$)*(1-($===1?.15:.05)*we)+C[$]*we);if(this.w=[0,1,2].map($=>a[$*3]*I[0]+a[$*3+1]*I[1]+a[$*3+2]*I[2]),this.ac=S-C[0]*t.celular,this.acS+=(this.ac-this.acS)*we*30,n){let $=qe(-Math.atan(l*this.w[1]/Va),-.8,.8);this.vDeita+=(($-this.deita)*38-this.vDeita*10.5)*we,this.deita+=this.vDeita*we}n&&this.empinar(o,l);for(let $=0;$<3;$++)this.p[$]+=this.v[$]*we;let[F,z,H,Z]=this.q,[B,N,G]=this.w,V=we/2,Q=[F+V*(B*Z+N*H-G*z),z+V*(N*Z+G*F-B*H),H+V*(G*Z+B*z-N*F),Z-V*(B*F+N*z+G*H)],at=Math.hypot(...Q);this.q=Q.map($=>$/at),this.colide()}derrapa(t,e){let n=Math.abs(this.desliza),i=t.mao&&e>5&&(Math.abs(t.dir)>.2||n>.12),s=!t.mao&&this.drift>.3&&e>5&&t.gas>.3&&Math.abs(t.dir)>.2&&n>.2;this.drift=i?Math.min(1,this.drift+we*6):s?Math.max(.55,this.drift-we*.8):Math.max(0,this.drift-we*2)}empinar(t,e){let n=this.empina,i=e>2?t.gas*qe(1.4-e/20,.35,1):0;if(t.empina&&!this.puxou&&n<.05&&t.gas>.3&&e>2.2&&e<20&&(this.vEmpina=1.6),this.puxou=t.empina?1:0,n<=0&&this.vEmpina<=0)return;let s=9.5*i*(1-.3*n)+(t.empina&&n<.35?3:0),o=9*Math.sin(1-n)+4.5*(1-t.gas)+14*t.freio;if(this.vEmpina+=(s-o-7*this.vEmpina)*we,this.empina=n+this.vEmpina*we,this.empina<=0&&(this.vEmpina<-1.5&&(this.batida=Math.max(this.batida,(-this.vEmpina-1.5)*1.5),this.choque=Math.max(this.choque,-this.vEmpina)),this.empina=this.vEmpina=0),this.empina>1.22){this.empina=this.vEmpina=0,this.caiu=1;for(let a=0;a<3;a++)this.v[a]*=.25}}empurra(t,e,n,i,s){let o=this.M,a=this.C,l=[e*s,n*i-t*s,-e*i],c=f=>o[f]*l[0]+o[3+f]*l[1]+o[6+f]*l[2],h=this.rodas.length===2,u=[qe(c(0)/a.ix*(h?.12:.55),-1.5,1.5),0,qe(c(2)/a.iz*(h?.1:.4),-1.2,1.2)];for(let f=0;f<3;f++)this.w[f]+=o[f*3]*u[0]+o[f*3+1]*u[1]+o[f*3+2]*u[2]}colide(){let t=this.t,e=this.M,n=this.C,i=n.meiaLarg,s=n.frente-.1,o=n.tras+.1;if(!(t.obstaculo(this.p[0],this.p[2])>4&&!t.perto(t.solidos,this.p[0]+e[2]*1.8,this.p[2]+e[8]*1.8)&&!t.perto(t.solidos,this.p[0],this.p[2])&&!t.perto(t.solidos,this.p[0]-e[2]*1.8,this.p[2]-e[8]*1.8)))for(let[a,l]of[[i,s],[-i,s],[i,0],[-i,0],[i,o],[-i,o],[0,s+.1],[0,o-.1]]){let c=this.p[0]+e[0]*a+e[2]*l,h=this.p[2]+e[6]*a+e[8]*l,u=0,f=0,d=0,p=t.obstaculo(c,h);p<n.folga&&(u=t.obstaculo(c+.6,h)-t.obstaculo(c-.6,h),f=t.obstaculo(c,h+.6)-t.obstaculo(c,h-.6),d=n.folga-p);let m=t.perto(t.solidos,c,h);if(m)for(let z of m){let H=c-z.x,Z=h-z.z,B=Math.hypot(H,Z);B<z.r+.16&&z.r+.16-B>d&&(u=H,f=Z,d=z.r+.16-B)}let g=Math.hypot(u,f);if(d<=0||g<1e-4)continue;u/=g,f/=g,this.p[0]+=u*d*.5,this.p[2]+=f*d*.5;let x=c-this.p[0],v=h-this.p[2],y=this.v[0]+this.w[1]*v,_=this.v[2]-this.w[1]*x,M=y*u+_*f;if(M>=0)continue;let b=n.iy*(this.rodas.length===2?3:1),E=.12+.18*qe(1-(-M-3)/12,0,1),A=v*u-x*f,S=-(1+E)*M/(1/n.massa+A*A/b);this.v[0]+=u*S/n.massa,this.v[2]+=f*S/n.massa;let T=-f,R=u,C=y*T+_*R,I=v*T-x*R,F=qe(-C/(1/n.massa+I*I/b),-S*.45,S*.45);this.v[0]+=T*F/n.massa,this.v[2]+=R*F/n.massa,this.w[1]+=(A*S+I*F)/b,this.empurra(x,.45-n.cg,v,u*S+T*F,f*S+R*F),this.batida=Math.max(this.batida,-M),this.choque=Math.max(this.choque,-M)}}},gh=class{constructor(){this.g=0,this.zera(),this.trechos=[],this.vivo=0,this.trecho=0}limpa(){this.zera(),this.vivo=this.trecho=0}zera(){this.m=0,this.s=0,this.n=0,this.pico=0}amostra(t,e,n){this.g+=(t-this.g)*n/(1+n);let i=t-this.g;if(this.vivo+=(i*i-this.vivo)*Math.min(1,n/.9),this.trecho+=(i*i-this.trecho)*Math.min(1,n*Math.max(e,4)/30),e*3.6<15)return this.zera(),null;if(this.m+=e*n,this.s+=i*i,this.n++,this.pico=Math.max(this.pico,Math.abs(i)),this.m<50)return null;let s={rms:Math.sqrt(this.s/this.n),pico:this.pico};return this.zera(),s}},vo=class{constructor(t,e=0){this.pts=Float32Array.from(t,n=>n/20),this.i=0,this.desvio=e}acha(t,e){let n=1e9;for(let i=0;i<this.pts.length;i+=2){let s=Math.hypot(this.pts[i]-t,this.pts[i+1]-e);s<n&&(n=s,this.i=i/2)}return n}ponto(t){let e=this.pts.length/2,n=Math.min(e-2,Math.max(0,Math.floor(t))),i=t-n,s=this.pts,o=s[2*n+2]-s[2*n],a=s[2*n+3]-s[2*n+1],l=Math.hypot(o,a)||1;return[s[2*n]+o*i+a/l*this.desvio,s[2*n+1]+a*i-o/l*this.desvio,Math.atan2(o,a)]}comando(t,e){let n=this.pts.length/2;for(;this.i<n-2&&Math.hypot(this.pts[2*this.i+2]-t.p[0],this.pts[2*this.i+3]-t.p[2])<Math.hypot(this.pts[2*this.i]-t.p[0],this.pts[2*this.i+1]-t.p[2]);)this.i++;let i=Math.max(2,t.vel),[s,o]=this.ponto(this.i+(4+i*.62)/2),l=Math.atan2(s-t.p[0],o-t.p[2])-t.rumo;l=Math.atan2(Math.sin(l),Math.cos(l));let c=Math.hypot(s-t.p[0],o-t.p[2]),h=Math.atan2(2*(t.C.entreA+t.C.entreB)*Math.sin(l),c),u=d0(t.C,i),f=0;for(let m=6;m<26;m+=4){let g=this.ponto(this.i+m)[2],x=this.ponto(this.i+m+4)[2];f=Math.max(f,Math.abs(Math.atan2(Math.sin(x-g),Math.cos(x-g)))/8)}let d=Math.min(e/3.6,Math.sqrt(2.6/Math.max(f,.002))),p=d-i;return{dir:qe(h/u,-1,1),gas:qe(p*.45+.12,0,1),freio:qe(-p*.25-.1,0,1),mao:0,re:0}}};function ei(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Jt,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=p0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);let p=p0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function p0(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new se(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function nd(r,t){if(t===wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ho||t===Ia){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===ho)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function m0(r,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new O,new O,new O],s=new O,o=new O,a=new O,l=new O;function c(m){let g=~~(m.x*n),x=~~(m.y*n),v=~~(m.z*n);return`${g},${x},${v}`}let h=r.index?r.toNonIndexed():r,u=h.attributes.position,f={};for(let m=0,g=u.count/3;m<g;m++){let x=3*m,v=i[0].fromBufferAttribute(u,x+0),y=i[1].fromBufferAttribute(u,x+1),_=i[2].fromBufferAttribute(u,x+2);s.subVectors(_,y),o.subVectors(v,y);let M=new O().crossVectors(s,o).normalize();for(let b=0;b<3;b++){let E=i[b],A=c(E);A in f||(f[A]=[]),f[A].push(M)}}let d=new Float32Array(u.count*3),p=new se(d,3,!1);for(let m=0,g=u.count/3;m<g;m++){let x=3*m,v=i[0].fromBufferAttribute(u,x+0),y=i[1].fromBufferAttribute(u,x+1),_=i[2].fromBufferAttribute(u,x+2);s.subVectors(_,y),o.subVectors(v,y),a.crossVectors(s,o).normalize();for(let M=0;M<3;M++){let b=i[M],E=c(b),A=f[E];l.set(0,0,0);for(let S=0,T=A.length;S<T;S++){let R=A[S];a.dot(R)>e&&l.add(R)}l.normalize(),p.setXYZ(x+M,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}function S2(r,t){let e=new Jt,n=r.attributes.position.count;for(let[s,o]of Object.entries(r.attributes)){let a=o.itemSize,l=new Float32Array(o.count*a);for(let c=0;c<o.count;c++)for(let h=0;h<a;h++)l[c*a+h]=o.getComponent(c,h);e.setAttribute(s,new se(l,a))}let i=r.index?Uint32Array.from(r.index.array):Uint32Array.from({length:n},(s,o)=>o);if(t.determinant()<0)for(let s=0;s<i.length;s+=3){let o=i[s+1];i[s+1]=i[s+2],i[s+2]=o}return e.setIndex(new se(i,1)),e.applyMatrix4(t)}function fr(r,t=!1){r.updateMatrixWorld(!0);let e=r.matrixWorld.clone().invert(),n=new Map,i=[],s=o=>{o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&o.visible&&!o.morphTargetInfluences&&i.push(o)};t?r.traverse(s):r.children.forEach(s);for(let o of i){let a=[o.material.uuid,o.castShadow,o.receiveShadow,o.renderOrder,...Object.entries(o.geometry.attributes).map(([l,c])=>l+c.itemSize).sort()].join();(n.get(a)||n.set(a,[]).get(a)).push(o)}for(let o of n.values()){if(o.length<2)continue;let a=ei(o.map(c=>S2(c.geometry,e.clone().multiply(c.matrixWorld))));if(!a)continue;let l=new re(a,o[0].material);Object.assign(l,{castShadow:o[0].castShadow,receiveShadow:o[0].receiveShadow,renderOrder:o[0].renderOrder,name:o.map(c=>c.name).filter(Boolean).join("+")});for(let c of o)c.removeFromParent();r.add(l)}}var xh=class extends Pi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ld(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new Sd(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(t);o=es.resolveURL(c,this.path)}else o=es.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new io(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===y0){try{o[de.KHR_BINARY_GLTF]=new Ed(t)}catch(u){i&&i(u);return}s=JSON.parse(o[de.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Id(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:o[u]=new ad;break;case de.KHR_DRACO_MESH_COMPRESSION:o[u]=new Td(s,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:o[u]=new wd;break;case de.KHR_MESH_QUANTIZATION:o[u]=new Ad;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function E2(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},od=class{constructor(t){this.parser=t,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new Tt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new er(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ba(h),c.distance=u;break;case"spot":c=new tr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},ad=class{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return We}extendParams(t,e,n){let i=[];t.color=new Tt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],xn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Le))}return Promise.all(i)}},cd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},ld=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new At(a,a)}return Promise.all(s)}},hd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ud=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},fd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new Tt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Le)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},dd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},pd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Tt().setRGB(a[0],a[1],a[2],xn),Promise.all(s)}},md=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},gd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Tt().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Le)),Promise.all(s)}},xd=class{constructor(t){this.parser=t,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},vd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},_d=class{constructor(t){this.parser=t,this.name=de.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},yd=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Md=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},bd=class{constructor(t){this.name=de.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Sd=class{constructor(t){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let m=new kt,g=new O,x=new Ye,v=new O(1,1,1),y=new pn(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,m.compose(g,x,v));for(let _ in l)if(_==="_COLOR_0"){let M=l[_];y.instanceColor=new sn(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);ze.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},y0="glTF",Wa=12,g0={JSON:1313821514,BIN:5130562},Ed=class{constructor(t){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wa,s=new DataView(t,Wa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===g0.JSON){let c=new Uint8Array(t,Wa+o,a);this.content=n.decode(c)}else if(l===g0.BIN){let c=Wa+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Td=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Cd[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Cd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=_o[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let m=d.attributes[p],g=l[p];g!==void 0&&(m.normalized=g)}u(d)},a,c,xn,f)})})}},wd=class{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Ad=class{constructor(){this.name=de.KHR_MESH_QUANTIZATION}},vh=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,m=p-c,g=-2*d+3*f,x=d-f,v=1-g,y=x-f+u;for(let _=0;_!==a;_++){let M=o[m+_+a],b=o[m+_+l]*h,E=o[p+_+a],A=o[p+_]*h;s[_]=v*M+y*b+g*E+x*A}return s}},T2=new Ye,Rd=class extends vh{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return T2.fromArray(s).normalize().toArray(s),s}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_o={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x0={9728:tn,9729:Ve,9984:bl,9985:ao,9986:or,9987:Qn},v0={33071:Ti,33648:Wr,10497:fn},id={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w2={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},sd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A2(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),r.DefaultMaterial}function dr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ui(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function R2(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function C2(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function P2(r){let t,e=r.extensions&&r.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+rd(e.attributes):t=r.indices+":"+rd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+rd(r.targets[n]);return t}function rd(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Pd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function I2(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var L2=new kt,Id=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new E2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ya(this.options.manager):this.textureLoader=new bs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return dr(s,a,i),Ui(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(es.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=id[i.type],a=_o[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new se(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=id[i.type],c=_o[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(d&&d!==u){let x=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,y=e.cache.get(v);y||(m=new c(a,x*d,i.count*d/h),y=new Jr(m,d/h),e.cache.add(v,y)),g=new Qr(y,l,f%d/h,p)}else a===null?m=new c(i.count*l):m=new c(a,f,i.count*l),g=new se(m,l,p);if(i.sparse!==void 0){let x=id.SCALAR,v=_o[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(o[1],y,i.sparse.count*x),b=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new se(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,A=M.length;E<A;E++){let S=M[E];if(g.setX(S,b[E*l]),l>=2&&g.setY(S,b[E*l+1]),l>=3&&g.setZ(S,b[E*l+2]),l>=4&&g.setW(S,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=x0[f.magFilter]||Ve,h.minFilter=x0[f.minFilter]||Qn,h.wrapS=v0[f.wrapS]||fn,h.wrapT=v0[f.wrapT]||fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==Ve,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(m){let g=new $e(m);g.needsUpdate=!0,f(g)}),e.load(es.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ui(u,o),u.userData.mimeType=o.mimeType||I2(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[de.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ys,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _s,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Be}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[de.KHR_MATERIALS_UNLIT]){let u=i[de.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Tt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Le)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=ge);let h=s.alphaMode||sd.OPAQUE;if(h===sd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===sd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==We&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new At(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==We&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==We){let u=s.emissiveFactor;a.emissive=new Tt().setRGB(u[0],u[1],u[2],xn)}return s.emissiveTexture!==void 0&&o!==We&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Le)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Ui(u,s),e.associations.set(u,{materials:t}),s.extensions&&dr(i,u,s),u})}createUniqueName(t){let e=Ie.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return _0(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=P2(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[de.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=_0(new Jt,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?A2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let m=h[d],g=o[d],x,v=c[d];if(g.mode===oi.TRIANGLES||g.mode===oi.TRIANGLE_STRIP||g.mode===oi.TRIANGLE_FAN||g.mode===void 0)x=s.isSkinnedMesh===!0?new ca(m,v):new re(m,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),g.mode===oi.TRIANGLE_STRIP?x.geometry=nd(x.geometry,Ia):g.mode===oi.TRIANGLE_FAN&&(x.geometry=nd(x.geometry,ho));else if(g.mode===oi.LINES)x=new xi(m,v);else if(g.mode===oi.LINE_STRIP)x=new Ys(m,v);else if(g.mode===oi.LINE_LOOP)x=new ha(m,v);else if(g.mode===oi.POINTS)x=new Ms(m,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&C2(x,s),x.name=e.createUniqueName(s.name||"mesh_"+t),Ui(x,s),g.extensions&&dr(i,x,g),e.assignFinalMaterial(x),u.push(x)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&dr(i,u[0],s),u[0];let f=new Qt;s.extensions&&dr(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Qe(Pf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ui(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new kt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new la(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],m=d.target,g=m.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],m=u[3],g=u[4],x=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],b=d[y],E=p[y],A=m[y],S=g[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,b,E,A,S);if(T)for(let R=0;R<T.length;R++)x.push(T[R])}let v=new _a(s,void 0,x);return Ui(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,L2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new to:c.length>1?h=new Qt:c.length===1?h=c[0]:h=new ze,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ui(h,s),s.extensions&&dr(n,h,s),s.matrix!==void 0){let u=new kt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Qt;n.name&&(s.name=i.createUniqueName(n.name)),Ui(s,n),n.extensions&&dr(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof An||f instanceof $e)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];Rs[s.path]===Rs.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Rs[s.path]){case Rs.weights:c=Ai;break;case Rs.rotation:c=Ri;break;case Rs.translation:case Rs.scale:c=Ci;break;default:n.itemSize===1?c=Ai:c=Ci;break}let h=i.interpolation!==void 0?w2[i.interpolation]:Ws,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Rs[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Pd(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Ri?Rd:vh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function D2(r,t,e){let n=t.attributes,i=new Ze;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=Pd(_o[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let m=Pd(_o[f.componentType]);l.multiplyScalar(m)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function _0(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Cd[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return he.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${he.workingColorSpace}" not supported.`),Ui(r,t),D2(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?R2(r,t.targets,e):r})}var Fi=O,_h=(r,t,e)=>Math.min(e,Math.max(t,r)),M0=new Fi(0,1,0);function N2(r,t,e,n,i){let s=t.clone().sub(r),o=Math.min(s.length(),(e+n)*.999),a=s.normalize(),l=(e*e-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,e*e-l*l)),h=i.clone().addScaledVector(a,-i.dot(a)).normalize();return r.clone().addScaledVector(a,l).addScaledVector(h,c)}function b0(r,t){let e=(B,N=.8)=>new Be({color:B,roughness:N}),n=e(11039567,.62),i=e(2379886,.9),s=e(2303532,.9),o=e(1708557,.85),a=e(723982,.25),l=new Qt,c=new Qt,h=new Qt,[u,f,d]=r,p=new Fi(u,.6,d-.09);c.position.copy(p),l.add(c);let m=(B,N,G,V,Q,at,$=[1,1,1],K=[0,0,0])=>{let X=new re(N,G);return X.position.set(V,Q,at),X.scale.set(...$),X.rotation.set(...K),X.castShadow=X.receiveShadow=!0,B.add(X),X},g=f-p.y,x=[[.001,-.08],[.145,-.06],[.155,.05],[.15,.14],[.168,.25],[.185,.33],[.17,.385],[.11,.425],[.058,.445],[.001,.447]].map(([B,N])=>new At(B,N*g/.57));m(c,new ma(x,22),i,0,0,0,[1.08,1,.68]);let v=.365*g/.57;for(let B of[-1,1])m(c,new Nn(.068,14,10),i,B*.178,v,0,[1,.95,.95]);h.position.set(0,.44*g/.57,.01),c.add(h),m(h,new Ne(.05,.057,.12,14),n,0,.02,0);let y=.165;m(h,new Nn(.092,22,16),n,0,y,.015,[.88,1.2,1]),m(h,new Nn(.05,14,10),n,0,y-.075,.045,[.95,.75,.9]),m(h,new Ks(.016,.045,8),n,0,y-.005,.112,[1,1,1],[.25,0,0]),m(h,new Nn(.099,22,14,0,6.2832,0,1.72),o,0,y+.018,-.004,[.91,1.14,1],[-.42,0,0]);for(let B of[-1,1])m(h,new Nn(.02,10,8),n,B*.082,y-.005,.005,[.45,1.2,.85]),m(h,new nn(.052,.03,.012),a,B*.032,y+.018,.104,[1,1,1],[0,B*.22,0]),m(h,new nn(.006,.009,.1),a,B*.078,y+.022,.055);let _=(B,N,G)=>m(l,new Ne(N,B,1,12),G,0,0,0),M=(B,N,G)=>{let V=G.clone().sub(N),Q=V.length()||1;B.position.copy(N).addScaledVector(V,.5),B.scale.set(1,Q,1),B.quaternion.setFromUnitVectors(M0,V.divideScalar(Q))},b=(B,N)=>m(l,new Nn(B,12,9),N,0,0,0),E=[-1,1].map(B=>({s:B,cima:_(.054,.045,i),junta:b(.044,n),baixo:_(.042,.029,n),mao:m(l,new Nn(.043,12,9),n,0,0,0,[.8,1.1,.95])})),A=new Qt;l.add(A);for(let B of[-1,1]){let N=new Fi(p.x+B*.09,.57,p.z+.06),G=new Fi(p.x+B*.14,.66,p.z+.47),V=new Fi(p.x+B*.12,.3,p.z+.8),Q=_(.085,.062,s),at=b(.064,s),$=_(.06,.045,s);M(Q,N,G),at.position.copy(G),M($,G,V),A.add(Q,at,$)}fr(c),fr(h),fr(A);let S=t.eixo,T=new Fi(1,0,0).addScaledVector(S,-S.x).normalize(),R=new Fi().crossVectors(S,T).normalize();R.y<0&&R.negate();let C=0,I=0,F=0,z=0,H=new Fi,Z=new Fi;return{grupo:l,quadro(B,N=.016,G="fora"){let V=Math.min(1,(N||0)*7),Q=B.vel||0;C+=(_h(B.volante*2.4,-.85,.85)-C)*V,I+=(_h(B.volante*Q*.022,-.13,.13)-I)*V;let at=N?_h((Q-F)/N,-10,10):0;F=Q,z+=(_h(-at*.012,-.05,.11)-z)*V,c.rotation.set(0+z,0,I),h.rotation.set(-z*.6,C*.45,-I*.7),c.visible=G!=="dentro",c.updateMatrix();for(let $ of E){H.set($.s*.185,v-.01,.01).applyMatrix4(c.matrix);let K=Math.PI/2-$.s*1.45-C,X=Math.cos(K),it=Math.sin(K);Z.copy(t.p).addScaledVector(T,X*t.r).addScaledVector(R,it*t.r).addScaledVector(M0,.012);let lt=N2(H,Z,.275,.265,new Fi($.s*.55,-1,-.15));M($.cima,H,lt),$.junta.position.copy(lt),M($.baixo,lt,Z),$.mao.position.copy(Z),$.mao.quaternion.copy($.baixo.quaternion)}}}}var pr=O,rs=(r,t,e)=>Math.min(e,Math.max(t,r)),{PI:Ld}=Math,yh={prata:[11844029,.45],branco:[15921902,0],laranja:[16734730,.1],vermelho:[10686226,.1],preto:[1382170,.3]},yo={carro:{fisica:ed,arquivo:"carro.json",dz:-.154,olho:[.37,1.17,-.05],capo:[0,1.13,.95],fone:{p:[.02,1.04,.62],r:[-.18,Ld+.22,0]},dist:5.6,alt:1.75,mira:.95,incl:-.07},moto:{fisica:f0,arquivo:"moto.json",dz:.015,olho:[0,1.5,-.2],capo:[0,1.12,.62],fone:{p:[0,1.15,.33],r:[-.75,Ld,0]},dist:4.1,alt:1.75,mira:1,incl:-.3}};function U2(r){let t=document.createElement("canvas");t.width=400,t.height=r?340:130;let e=t.getContext("2d");e.fillStyle="#f4f4f1",e.fillRect(0,0,400,t.height),e.fillStyle="#12398f",e.fillRect(0,0,400,r?60:30),e.fillStyle="#fff",e.textAlign="center",e.font=`700 ${r?40:22}px Overpass, sans-serif`,e.fillText("BH",200,r?45:23),e.fillStyle="#14161a",e.font=`900 ${r?130:92}px Overpass, sans-serif`,r?(e.fillText("TRE",200,185),e.fillText("MOR",200,310)):e.fillText("TREMOR",200,114),e.lineWidth=5,e.strokeStyle="#14161a",e.strokeRect(3,3,394,t.height-6);let n=new Jn(t);return n.flipY=!1,n.colorSpace=Le,n.anisotropy=8,n}function F2(r,t){let e=r.clone();return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCor; uniform float uMetal;`).replace("#include <map_fragment>",`#include <map_fragment>
float tinta=1.-smoothstep(.15,.9,diffuseColor.a); diffuseColor.rgb*=mix(vec3(1.),uCor*1.25,tinta); diffuseColor.a=1.;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor*.55,.16,.42),tinta);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,uMetal,tinta);`)},e.customProgramCacheKey=()=>"lataria",e}var mr=new pr(0,.87,-.24),O2=new pr(0,1.36,-.17);function z2(r,t){let e=r.position,n=r.scale.x,i=c=>`vec3(${((c.x-e.x)/n).toFixed(4)},${((c.y-e.y)/n).toFixed(4)},${((c.z-e.z)/n).toFixed(4)})`,s=c=>c.toFixed(4),o=`uniform vec3 uGiro; uniform float uDesce;
float pesoCorpo(vec3 p){ float y=${s(e.y)}+p.y*${s(n)}, z=${s(e.z)}+p.z*${s(n)}; return smoothstep(${s(mr.y-.04)},${s(mr.y+.32)},y)*(1.-.85*smoothstep(-.03,.07,z)*step(.9,y)); }
vec3 giraCorpo(vec3 q,float w){ float a=uGiro.z*w,c=cos(a),s=sin(a); q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c); a=uGiro.x*w; c=cos(a); s=sin(a); q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c); return q; }
vec3 dobraCorpo(vec3 p){ float w=pesoCorpo(p); return giraCorpo(p-${i(mr)},w)+${i(mr)}-vec3(0.,uDesce*w,0.); }`,a=(c,h,u)=>(c.onBeforeCompile=f=>{Object.assign(f.uniforms,t),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
`+o).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=dobraCorpo(transformed);`),u&&(f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=giraCorpo(objectNormal,pesoCorpo(position));`))},c.customProgramCacheKey=()=>h,c),l=a(new no({depthPacking:ih}),"piloto-sombra",!1);r.traverse(c=>{c.isMesh&&(c.material=a(c.material.clone(),"piloto",!0),c.customDepthMaterial=l)})}var B2=`varying vec3 vCa; varying vec3 vCaN;
// flor de 5 p\xE9talas pontudas: <0 dentro; r = raio, g = giro
float florD(vec2 q, float r, float g){ float d=length(q)/r, a=atan(q.y,q.x)+g+.55*d; float p=.22+.78*pow(abs(cos(a*2.5)),1.8); return d-p; }  // p\xE9talas pontudas e torcidas, como chama
vec3 flor(vec3 cor, vec2 q, float r, float g){
  float d=florD(q,r,g), aa=fwidth(d)*1.2+.002;
  cor=mix(cor, vec3(.55,.56,.6), 1.-smoothstep(.10-aa,.10+aa,d));                       // contorno cinza
  vec3 rosa=mix(vec3(.93,.16,.52), vec3(.70,.06,.36), smoothstep(-.35,0.,d));          // rosa mais escuro na ponta das p\xE9talas
  cor=mix(cor, rosa, 1.-smoothstep(-aa,aa,d));
  float e=florD(q*2.6,r,g+.6); cor=mix(cor, vec3(.92,.93,.95), 1.-smoothstep(-aa,aa,e)); // estrela branca no meio
  return cor; }
vec3 pintaCasco(vec3 p, vec3 n){
  vec3 cor=vec3(.94,.94,.93);
  float lado=smoothstep(.25,.6,abs(n.x)), topo=smoothstep(.5,.8,n.y);
  vec2 s=vec2(p.z, p.y);                                                                    // vista de lado (a frente \xE9 +z nos dois lados)
  if(lado>0.){ vec3 c=cor; c=flor(c, s-vec2(-.2,.40), .38, .3); c=flor(c, s-vec2(-.64,.02), .26, 1.1); c=flor(c, s-vec2(.1,.12), .15, 2.); cor=mix(cor,c,lado); }
  if(topo>0.) cor=mix(cor, flor(cor, p.xz-vec2(0.,-.1), .38, 1.57), topo);
  // listra cinza clara (o "respiro") no alto do lado
  float resp=1.-smoothstep(.0,.03,length(max(abs(vec2(s.x+.05,s.y-.18)*vec2(1.,3.2)-vec2(0.))-vec2(.20,.0),0.))-.06);
  cor=mix(cor, vec3(.80,.81,.83), resp*lado*.8);
  // moldura preta em volta da viseira e disco da articula\xE7\xE3o
  float moldura=step(.38,p.z)*step(-.52,p.y)*step(p.y,.46)*step(abs(p.x),.93);
  float disco=1.-smoothstep(.15,.17,length(s-vec2(.32,-.08)));
  // faixa preta de baixo, um pouco mais alta atr\xE1s
  float corte=p.y-(-.2-.08*smoothstep(0.,.8,p.z)), baixo=1.-smoothstep(-.01,.01,corte);
  cor=mix(cor, vec3(.62,.63,.66), 1.-smoothstep(.012,.022,abs(corte-.035)));  // filete cinza acima da faixa
  cor=mix(cor, vec3(.035,.037,.04), max(max(moldura,disco*lado),baixo));
  return cor; }`;function k2(){let r=new mn({side:ge,color:16777215,roughness:.3,clearcoat:1,clearcoatRoughness:.05});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCa; varying vec3 vCaN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCa=position; vCaN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+B2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=pow(pintaCasco(vCa,normalize(vCaN)),vec3(2.2));`)},r.customProgramCacheKey=()=>"casco-flores",r}function H2(){let r=new Be({color:12158051,roughness:.7}),t=(e,n,i,s,o=1,a=1,l=1)=>{let c=new re(e,r);return c.position.set(n,i,s),c.scale.set(o,a,l),c.castShadow=!0,c.userData.cabeca=!0,c};return[t(new Nn(.088,20,14),0,1.505,-.095,1,1.15,1.08),t(new Ne(.05,.056,.17,14),0,1.4,-.13)]}function V2(){let r=new mn({color:1448737,roughness:.04,clearcoat:1,transparent:!0,opacity:.72,depthWrite:!1});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVi=position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <opaque_fragment>",`float borda=max(max(smoothstep(.33,.37,vVi.y),1.-smoothstep(-.52,-.48,vVi.y)),1.-smoothstep(.06,.14,vVi.z));
outgoingLight=mix(outgoingLight,vec3(.012),borda); diffuseColor.a=mix(diffuseColor.a,1.,borda);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"viseira-fume",r}async function S0(r,t,e){let n=yo[r],i=n.fisica,s=r==="moto",o=(await new xh().parseAsync(Kt(JSON.parse(t).dados,Uint8Array).buffer,"")).scene,a=new Qt,l=new Qt,c=new Qt,h=new Qt;h.position.set(0,-i.cg,-i.entreB),l.position.set(0,0,i.entreB),c.position.z=n.dz,l.add(c),h.add(l),a.add(h),c.add(o),a.updateMatrixWorld(!0);let u=V=>o.getObjectByName(V),f=V=>new Ze().setFromObject(V).getCenter(new pr),d={uCor:{value:new Tt},uMetal:{value:0}},p=new Map,m=new mn({color:791059,transparent:!0,opacity:.3,roughness:.04,envMapIntensity:1.1,depthWrite:!1}),g=V2(),x=k2(),v=new Be({map:U2(s),roughness:.5});o.traverse(V=>{if(!V.isMesh)return;let Q=V.material,at=Q.name;V.castShadow=V.receiveShadow=!0,p.has(Q)||p.set(Q,/^(Kuzov1|material)$/.test(at)?F2(Q,d):/glass/i.test(at)?m:at==="helmet"?x:at==="Material.002"?g:/^Placa/.test(at)?v:Q),V.material=p.get(Q),V.material===m&&(V.castShadow=!1,V.renderOrder=4)});let y=new pr(0,Math.cos(.45),-Math.sin(.45)),_=new Qt;s&&(_.position.set(0,.856,.311),c.add(_),_.updateMatrixWorld(!0),_.attach(u("Garfo")));let M=(s?["RodaF","RodaT"]:["RodaFE","RodaFD","RodaTE","RodaTD"]).map((V,Q)=>{let at=u(V),$=f(at),K=new Qt,X=new Qt,it=s&&Q===0?_:c;return c.worldToLocal($),it===_&&$.sub(_.position),K.position.copy($),K.add(X),it.add(K),a.updateMatrixWorld(!0),X.attach(at),{vira:K,giro:X,y:$.y,r:i.raio}}),b=u("Volante"),E=new Qt,A=new pr(0,.41,-.91).normalize();b&&(E.position.copy(c.worldToLocal(f(b))),c.add(E),a.updateMatrixWorld(!0),E.attach(b));let S=null;if(b){let V=new Ze().setFromObject(b).getSize(new pr);S=b0(n.olho,{p:E.position,eixo:A,r:V.x/2*.94}),c.add(S.grupo)}let T=new Qt;T.add(new re(new nn(.165,.082,.009),new Be({color:789775,roughness:.3})));let R=new re(new Dn(.155,.074),new We({map:e,toneMapped:!1}));R.position.z=.0055,T.add(R),T.position.set(...n.fone.p),T.rotation.set(...n.fone.r,"YXZ"),s?(T.position.sub(_.position),_.add(T)):c.add(T);let C=new We({color:16717064,transparent:!0,opacity:0,blending:si,depthWrite:!1}),I=new Qt;c.add(I);for(let[V,Q,at,$,K]of s?[[0,.83,-1.005,.13,.05]]:[[.655,.88,-2.035,.1,.25],[-.655,.88,-2.035,.1,.25]]){let X=new re(new Dn($,K),C);X.position.set(V,Q,at),X.rotation.y=Ld+(V>0?-.35:V<0?.35:0),I.add(X)}fr(I);let F=u("Piloto"),z=u("Capacete"),H={uGiro:{value:new pr},uDesce:{value:0}},Z=new Qt,B=new Qt,N={p:0,pv:0,r:0,rv:0,d:0,dv:0,v:0,aL:0};if(s&&F&&z){z2(F,H),Z.position.copy(mr),o.add(Z),B.position.copy(O2).sub(mr),Z.add(B);for(let V of H2())o.add(V);a.updateMatrixWorld(!0),B.attach(z);for(let V of o.children.filter(Q=>Q.userData.cabeca))B.attach(V)}let G=(V,Q)=>{let at=Math.min(.05,Q||0);if(!at)return;let $=V.vel;if(N.aL+=(rs(($-N.v)/at,-12,12)-N.aL)*Math.min(1,at*6),N.v=$,V.choque>.5){let Mt=Math.min(V.choque,12);N.pv+=Mt*.35,N.dv+=Mt*.05}V.choque=0;let K=rs((Math.abs($)-4)/9,0,1),X=V.deita*(-.35+.5*K),it=rs(-N.aL*.03,-.14,.28)+.05*K+V.empina*.45,lt=rs(V.acS,-15,15);for(let Mt=0;Mt<2;Mt++){let ct=at/2;N.pv+=((it-N.p)*45-N.pv*8+lt*.3)*ct,N.p=rs(N.p+N.pv*ct,-.25,.5),N.rv+=((X-N.r)*35-N.rv*7)*ct,N.r=rs(N.r+N.rv*ct,-.35,.35),N.dv+=(-N.d*110-N.dv*11+lt*.5)*ct,N.d=rs(N.d+N.dv*ct,-.04,.06)}H.uGiro.value.set(N.p,0,N.r),H.uDesce.value=N.d/F.scale.x,Z.rotation.set(N.p,0,N.r),Z.position.y=mr.y-N.d,B.rotation.set(-N.p*.65,0,-(V.deita+N.r)*.45)};return s||fr(o,!0),{tipo:r,T:n,C:i,corpo:a,casca:c,deita:l,garfo:_,cor(V){let[Q,at]=yh[V]||yh.prata;d.uCor.value.set(Q),d.uMetal.value=at},quadro(V,Q,at){V.rodas.forEach(($,K)=>{let X=M[K];X.vira.position.y=X.y+rs($.mola,-.1,.08),s||(X.vira.rotation.y=$.e>0?V.volante:0),X.giro.rotation.x=$.giro}),E.quaternion.setFromAxisAngle(A,-V.volante*5),s&&(_.quaternion.setFromAxisAngle(y,rs(V.volante*.8,-.3,.3)),l.rotation.z=V.deita,h.rotation.x=-V.empina,F&&G(V,at),z.visible=Q==="fora",F&&(F.visible=Q!=="capo")),S?.quadro(V,at,Q),C.opacity=V.cmd.freio>.05||V.cmd.mao?.85:V.farol?.38:0},olho(V,Q,at=0){let $=V==="dentro"?n.olho:n.capo;return Q.set($[0],$[1]+at,$[2]+n.dz),l.localToWorld(Q)}}}var G2=5;var E0={1:[[.46,.2,.11],[.52,.25,.15],[.42,.2,.13]],2:[[.47,.49,.47],[.29,.37,.46],[.58,.54,.44],[.49,.18,.09]],3:[[.71,.68,.57],[.79,.64,.35],[.72,.47,.24],[.39,.55,.58],[.51,.61,.42],[.75,.5,.38],[.74,.74,.71],[.66,.25,.13]],4:[[.71,.63,.47],[.66,.52,.33],[.7,.68,.63],[.58,.39,.25],[.56,.59,.52],[.7,.56,.43]],5:[[.73,.71,.65],[.66,.59,.45],[.54,.35,.21],[.7,.63,.52],[.4,.31,.26],[.57,.6,.63],[.76,.72,.62],[.48,.25,.15]],6:[[.58,.53,.43],[.49,.45,.39],[.66,.59,.43],[.44,.37,.29],[.53,.53,.53],[.68,.65,.58],[.46,.4,.26]],7:[[.16,.23,.31],[.13,.22,.22],[.27,.2,.13]],8:[[.69,.65,.55],[.8,.58,.2],[.39,.52,.59],[.72,.42,.25],[.74,.74,.71],[.52,.59,.39],[.7,.29,.18],[.55,.51,.48]],9:[[.75,.68,.51],[.7,.7,.66],[.67,.5,.26],[.66,.56,.46]]},w0=(r,t)=>E0[r][t*E0[r].length|0],W2=(r,t)=>r&&(r[t*3]||r[t*3+1]||r[t*3+2])?[0,1,2].map(e=>(r[t*3+e]/255)**2):null,q2=r=>{let t=Math.floor((r-.5)/3);return[t,(r-t*3)/2]},Cs=r=>r-Math.floor(r),X2=(r,t)=>{let e=Cs(r*123.34),n=Cs(t*456.21),i=e*(e+45.32)+n*(n+45.32);return Cs((e+i)*(n+i))},j2=r=>({x:r[0],z:r[1]}),Y2=r=>{for(let t=0;t<=11;t+=.5)if(r(t)<1.9)return Math.max(0,t-.5);return 0},$2=r=>Cs(r*7),Z2=(r,t)=>Math.min(r,t-1-r)%2===(t>2?1:0),K2=r=>Math.floor($2(r)*3.99),A0={arco:.88/7,cobogo:.975/7},R0=`
  float celula(float tp,float rua,float loja,float s,float andar,float nc,float cx,float hb,float ha){
    float k=fract(s*7.), k2=fract(s*13.), sim=min(cx,nc-1.-cx);
    if(andar<.5&&rua>.5){
      if(loja>.5){ float q=floor(hb*15.99); return q<8.?24.+q:48.+(q-8.); }
      if(tp<3.5) return hb<.38?(k2<.5?33.:36.):hb<.6?37.:35.;
      if(tp>8.5) return abs(cx-floor(nc*.5))<.5?43.:44.;
      if(tp>6.5&&tp<7.5) return abs(cx-floor(nc*.5))<.5?32.:26.;
      if(tp>7.5) return hb<.5?27.:hb<.7?28.:35.;
      return abs(cx-floor(nc*.5))<.5?(k2<.5?32.:34.):hb<.35?(k<.5?33.:36.):tp<4.5?35.:38.+step(.5,k2);
    }
    if(tp<3.5) return ha<.40?7.:ha<.55?4.:floor(k*3.99);
    if(tp<4.5) return ha<.22?7.:ha<.36?4.:ha<.48?6.:k<.3?0.:k<.55?1.:k<.8?2.:5.;
    if(tp<5.5){ if(rua>.5&&nc>1.5&&abs(mod(sim,2.)-(nc>2.5?1.:0.))<.5) return 8.+floor(k*3.99); if(rua<.5&&ha<.45) return ha<.25?15.:4.; return k2<.35?12.:k2<.7?14.:0.; }
    if(tp<6.5){ if(rua<.5) return ha<.5?7.:14.; return k<.28?16.:k<.5?17.:k<.64?18.:k<.78?19.:k<.9?23.:1.; }
    if(tp<7.5) return 20.+floor(k*2.99);
    if(tp<8.5) return rua<.5?(ha<.5?7.:0.):k<.3?1.:k<.5?16.:k<.75?0.:k<.95?42.:6.;
    return k<.5?44.:k<.75?40.:41.;
  }`,Mh=class{constructor(){this.mt=[],this.cr=[],this.c=[1e9,1e9,1e9,-1e9,-1e9,-1e9]}get n(){return this.mt.length/16}por(t,e,n,i,s,o,a){this.mt.push(e[0]*i,0,e[1]*i,0,0,s,0,0,n[0]*o,0,n[1]*o,0,t[0],t[1],t[2],1);for(let c=0;c<3;c++)this.cr.push(Math.round(Math.min(1,a[c])*255));this.cr.push(255);let l=this.c;for(let c of[0,1]){let h=e[c]*i,u=n[c]*o,f=c*2;l[f]=Math.min(l[f],t[f]+Math.min(0,h)+Math.min(0,u)),l[f+3]=Math.max(l[f+3],t[f]+Math.max(0,h)+Math.max(0,u))}l[1]=Math.min(l[1],t[1]),l[4]=Math.max(l[4],t[1]+s)}peca(t,e){return{m:"cara",g:"caixote",n:this.n,mt:Float32Array.from(this.mt),cr:Uint8Array.from(this.cr),s:t,d:e,c:this.c}}},J2="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&.'- ",Dd=null;function Sh(){if(Dd)return Dd;let r=document.createElement("canvas"),t=8,e=96;r.width=r.height=t*e;let n=r.getContext("2d"),i={};n.font='800 78px Overpass, "Arial Black", Arial, sans-serif',n.fillStyle="#fff",n.textBaseline="alphabetic",[...J2].forEach((o,a)=>{let l=n.measureText(o).width;n.save(),n.beginPath(),n.rect(a%t*e,(a/t|0)*e,e,e),n.clip(),n.fillText(o,a%t*e+6,(a/t|0)*e+76),n.restore(),i[o]=[a%t/t,1-((a/t|0)+1)/t,Math.min(1,(l+8)/e)]});let s=new Jn(r);return s.anisotropy=4,Dd={t:s,L:i,q:1/t}}var T0=[[[.86,.1,.08],[1,1,1]],[[.96,.78,.1],[.62,.04,.04]],[[.06,.2,.52],[1,1,1]],[[.95,.95,.93],[.12,.12,.14]],[[.06,.38,.2],[1,1,1]],[[.1,.1,.11],[.96,.84,.5]],[[.95,.95,.93],[.72,.08,.1]],[[.86,.36,.06],[1,1,1]],[[.36,.1,.34],[1,1,1]],[[.12,.46,.56],[1,1,1]]],Q2=(r,t)=>T0[/DROG|FARMA/.test(r)?6:/LANCH|PASTEL|REST|BAR |PIZZ|ACOUG/.test(r)?t<.5?0:1:/OTICA|BANCO|LOTER/.test(r)?2:t*T0.length|0],bh=class{constructor(t,e,n){this.letras=n,this.T=Kt(t.t,Uint8Array),this.k=t.k?Kt(t.k,Uint8Array):null,this.w=t.w?Kt(t.w,Uint8Array):null,this.leve=e,this.porPredio=new Map;for(let i of t.l){let s=i[0]*1e3+i[1];(this.porPredio.get(s)||this.porPredio.set(s,[]).get(s)).push(i)}this.K=new Map,this.fixo=new Mh}tipo(t){return this.T[t]&15}loja(t){return this.T[t]>>4&1}corReal(t){return W2(this.k,t)}bloco(t,e){let n=this.leve?"":Math.floor(t/125)+"_"+Math.floor(e/125);return this.K.get(n)||this.K.set(n,{fixo:this.fixo,fino:new Mh,lp:[],ln:[],lu:[],lc:[],li:[]}).get(n)}parede(t,e,n,i,s,o,a,l,c,h=this.tipo(t),u){let f=Math.hypot(i[0]-n[0],i[1]-n[1]),d=[(i[0]-n[0])/f,(i[1]-n[1])/f],p=[-d[1],d[0]],[m,g]=q2(f);if(m<1)return;let x=this.bloco((n[0]+i[0])/2,(n[1]+i[1])/2),v=(_,M,b=0)=>[n[0]+d[0]*_+p[0]*b,M,n[1]+d[1]*_+p[1]*b],y=[.6,.58,.54];if(this.loja(t)&&c>1.6&&h!==7&&o-s>3.6&&x.fixo.por(v(0,s+3.55),d,p,f,.22,Math.min(1.5,c-.5),h>6?l.map(_=>_*.8):y),h===G2&&m>1&&!this.leve){let _=K2(a),M=Math.floor((o-s+.75)/3),b=_===0?[.34,.46,.48]:_===2?[.16,.16,.17]:l.map(A=>Math.min(1,A*1.06)),E=Math.min(1.15,Math.max(.5,c-.3));for(let A=0;A<m;A++)if(Z2(A,m))for(let S=1;S<M;S++){let T=g+A*3+.08,R=s+S*3;x.fino.por(v(T,R-.06),d,p,2.84,.14,E,y),x.fino.por(v(T,R+(_===2?.98:.08),E-.06),d,p,2.84,_===2?.06:1,.06,b);for(let C of[0,2.78])x.fino.por(v(T+C,R+.08),d,p,.06,1,E,b)}}u&&f>25&&this.placa(x,v,d,p,f/2,s+8,u,a,4);for(let[,,_,M]of this.porPredio.get(t*1e3+e)||[])this.placa(x,v,d,p,_/10,s,M,a)}muro(t,e,n,i,s,o){let a=this.w?.[t],l=Math.hypot(n[0]-e[0],n[1]-e[1]),c=[];if(!a||l<4)return c;let h=[(n[0]-e[0])/l,(n[1]-e[1])/l],u=[-h[1],h[0]],f=Y2(b=>Math.min(...[.1,.5,.9].map(E=>-i.borda(e[0]+h[0]*l*E+u[0]*b,e[1]+h[1]*l*E+u[1]*b))));if(f<1.2)return c;let d=(b,E=0)=>[e[0]+h[0]*b+u[0]*(f+E),e[1]+h[1]*b+u[1]*(f+E)];for(let b of[.02,.25,.5,.75,.98])if(i.obstaculo(...d(l*b))<.5)return c;let p=Math.max(1,Math.round(l/2.6)),m=l/p,g=p>1?Math.floor(s*13%1*p):-1,x=1.9+.7*Cs(s*29),v=a===1?x:a===3?.75:.18,y=Cs(s*17)<.6?o.map(b=>b*.92):[.5,.48,.43],_=Cs(s*19)<.5?[.07,.07,.08]:[.42,.43,.43],M=this.bloco(...d(l/2));for(let b=0;b<p;b++){let E=d(b*m),A=d((b+.5)*m),S=i.relevo(...A),T=[E[0],S-.4,E[1]];if(c.push({x:A[0],z:A[1],r:.55}),m>1.6&&c.push({...j2(d((b+1)*m)),r:.55}),b===g){let I=[[.07,.07,.08],[.55,.55,.53],[.24,.25,.26],[.22,.12,.07],[.52,.46,.34]][Cs(s*37)*5|0];M.fino.por([E[0],S+.05,E[1]],h,u,m-.1,x+.15,.05,I.map(F=>F*.75));for(let F=0,z=this.leve?3:8;F<z;F++){let H=d(b*m+(m-.1)*(F+.15)/z,.05);M.fino.por([H[0],S+.05,H[1]],h,u,(m-.1)/z*.7,x+.15,.03,I)}continue}if(M.fino.por(T,h,u,m,v+.4,.16,y),a===1)continue;let R=Math.max(x,1.9),C=this.leve?4:9;for(let I=0;I<C;I++){let F=d((b+(I+.5)/C)*m,.05);M.fino.por([F[0],S+v,F[1]],h,u,this.leve?.05:.03,R-v,.03,_)}M.fino.por([d(b*m,.04)[0],S+R-.1,d(b*m,.04)[1]],h,u,m,.05,.05,_)}return c}placa(t,e,n,i,s,o,a,l,c=1,h){let u=X2(l*31+s,a.length+a.charCodeAt(0)),[f,d]=h||Q2(a,u),{L:p,q:m}=this.letras;f&&t.fino.por(e(s-1.42*c,o+3.05-.39*c),n,i,2.84*c,.78*c,.14,f);let g=[...a].reduce((_,M)=>_+(p[M]||p[" "])[2],0),x=Math.min(.66,2.64/g)*c,v=s-g*x/2,y=o+3.05-x*.5;for(let _ of a){let M=p[_]||p[" "];if(_!==" "){let b=e(v,y,.155),E=e(v+M[2]*x,y,.155),A=M[0]*65535,S=(M[0]+M[2]*m)*65535,T=M[1]*65535,R=(M[1]+m)*65535,C=t.lp.length/3;t.lp.push(b[0],b[1],b[2],E[0],E[1],E[2],E[0],E[1]+x,E[2],b[0],b[1]+x,b[2]),t.lu.push(A,T,S,T,S,R,A,R);for(let I=0;I<4;I++)t.ln.push(i[0],0,i[1]),t.lc.push(d[0]*255,d[1]*255,d[2]*255,255);t.li.push(C,C+1,C+2,C,C+2,C+3)}v+=M[2]*x}}topo(t,e,n,i,s,o,a){let l=0,c=[1,0];for(let g=0;g<e.length;g++){let x=e[g],v=e[(g+1)%e.length],y=Math.hypot(v[0]-x[0],v[1]-x[1]);y>l&&(l=y,c=[(v[0]-x[0])/y,(v[1]-x[1])/y])}let h=Math.min(7,l*.4),u=Math.min(4.5,l*.28),f=[-c[1],c[0]],d=this.bloco(n,i).fixo,p=a.map(g=>g*.92),m=(g,x,v)=>[n-c[0]*g/2-f[0]*x/2,v,i-c[1]*g/2-f[1]*x/2];d.por(m(h,u,s),c,f,h,2.8+o*1.6,u,p),o>.35&&d.por(m(h*.55,u*.8,s+2.8+o*1.6),c,f,h*.55,1.9,u*.8,p)}monta(t){this.fixo.n&&t.poe(this.fixo.peca(3));for(let e of this.K.values())e.fino.n&&t.poe(e.fino.peca(this.leve?2:3,110)),e.lp.length&&t.poe({m:"letreiro",s:2,d:70,a:{position:[Float32Array.from(e.lp),3],normal:[Int8Array.from(e.ln.flatMap((n,i)=>i%3===2?[Math.round(n*127),0]:[Math.round(n*127)])),4,!0],uv:[Uint16Array.from(e.lu,Math.round),2,!0],color:[Uint8Array.from(e.lc,Math.round),4,!0]},i:e.lp.length/3>65535?Uint32Array.from(e.li):Uint16Array.from(e.li)});this.K.clear()}};var bo={a:[606860.05,779418115e-2],b:[606867.2,77941728e-1],fundo:7.4},C0=[.045,.045,.05],Nd=[.8,.58,.07],qa=[.36,.35,.32],P0=[.06,.055,.05],Eh=[.07,.045,.03],I0=[.66,.66,.63],Th=[.03,.035,.04],Ps=[.56,.035,.05],Mo=[.03,.09,.42],wh=[.74,.62,.07],L0=[.03,.2,.1],tb=[.3,.36,.46],gr=r=>{let t=Math.sin(r*127.1+3.7)*43758.5453;return t-Math.floor(t)};function D0(r){let t=r(bo.a),e=r(bo.b),n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[0]-t[0])/n,(e[1]-t[1])/n];return{A:t,d:i,f:[-i[1],i[0]],L:n}}function N0(r){let{A:t,d:e,f:n,L:i}=D0(r),s=.7,o=bo.fundo,a=(c,h)=>({x:t[0]+e[0]*c+n[0]*h,z:t[1]+e[1]*c+n[1]*h,r:s}),l=[];for(let c=s;c<=i-s+.01;c+=(i-2*s)/10)l.push(a(c,-s),a(c,-o+s));for(let c=s;c<=o-s;c+=1)l.push(a(s,-c),a(i-s,-c));return l}function U0(r,{local:t,rel:e,cara:n}){let{A:i,d:s,f:o,L:a}=D0(t),l=bo.fundo,c=(C,I)=>[i[0]+s[0]*C+o[0]*I,i[1]+s[1]*C+o[1]*I],h=C=>e(...c(C,.3)),u=h(2.8)+.06,f=Math.min(h(0),h(a),e(...c(0,-l)),e(...c(a,-l)))-.6,d=(C,I,F,z,H,Z,B)=>{let[N,G]=c((C+I)/2,(F+z)/2);r.caixa(N,G,H,s,I-C,Z,Math.abs(z-F),B)},p=(C,I,F)=>{let[z,H]=c(C,I);return[z,F,H]};d(0,a,-l,-.12,f,u+3.95-f,[.42,.41,.38]);let m=[[1.5,4.15],[6.8,9.05]],g=[[0,1.5],[4.15,6.8],[9.05,a]];for(let[C,I]of g)d(C,I,-.14,.06,f,u+2.15-f,C0),d(C,I,-.14,.05,u+2.15,1.85,Nd);for(let[C,I]of m){d(C,I,-.14,.06,f,u-f,C0),d(C,I,-.14,.05,u+2.85,1.15,Nd);for(let z=0;z<2.85;z+=.095)d(C,I,-.12,-.06+(z/.095&1)*.018,u+z,.095,z/.095&1?I0:I0.map(H=>H*.82));for(let z of[C,(C+I)/2,I-.05])d(z,z+.05,-.05,.05,u,2.45,Th);for(let z of[0,1.1,2.4])d(C,I,-.04,.05,u+z,.05,Th);let F=C+(I-C)*.33;d(C,F,-.03,.02,u,2.4,[.05,.05,.055]);for(let z=F;z<I;z+=.13)d(z,z+.022,-.02,.02,u,2.4,Th);for(let z=.25;z<2.4;z+=.27)d(F,I,-.02,.03,u+z,.022,Th)}d(-.02,a+.02,-.2,.08,u+3.95,.62,Nd);let x=46,v=u+3.86,y=u+3.34,_=1,M=(a+.5)/x;for(let C=0;C<x;C++){let I=-.25+C*M,F=.75+.4*gr(C),z=[.34*F,.13*F,.075*F],H=z.map(Z=>Z*.55);for(let Z=0;Z<4;Z++){let B=Z/4,N=(Z+1)/4,G=(at,$,K)=>p(at,.05+_*$,v+(y-v)*$+K),V=.85+.3*gr(C*7+Z),Q=z.map(at=>at*V);r.quad(G(I,N,.02),G(I+M*.5,N,.1),G(I+M*.5,B,.06),G(I,B,0),Q),r.quad(G(I+M*.5,N,.1),G(I+M,N,.02),G(I+M,B,0),G(I+M*.5,B,.06),H)}}r.quad(p(-.25,.05,v-.06),p(a+.25,.05,v-.06),p(a+.25,1.05,y-.06),p(-.25,1.05,y-.06),Eh),d(-.25,a+.25,1.02,1.1,y-.09,.1,[.5,.5,.48]);for(let C of[.25,1.3,4.35,5.6,6.75,9.25,a-.25]){d(C-.045,C+.045,.05,.14,u+2.2,1.45,Eh);for(let I of[-.04,.04])r.quad(p(C+I,.12,u+2.62),p(C+I,.12,u+2.48),p(C+I,.85,y-.02),p(C+I,.85,y+.12),Eh);r.quad(p(C-.04,.12,u+2.48),p(C+.04,.12,u+2.48),p(C+.04,.85,y-.02),p(C-.04,.85,y-.02),Eh)}let b=u+4.5,E=u+6.95;d(0,.42,-l,.05,u+3.95,E-u-3.95,qa),d(a-.42,a,-l,.05,u+3.95,E-u-3.95,qa),d(0,a,-l,-l+.2,u+3.95,E-u-3.95,qa),d(0,a,-l,.1,E,.42,qa.map(C=>C*.9)),d(5.42,5.7,-.3,.03,b,E-b,qa),d(.42,a-.42,-3.2,-3.1,b,E-b,P0),d(.42,a-.42,-3.1,-.2,b-.3,.3,P0);let A=.43,S=.315,T=(C,I,F,z)=>{d(C+.01,C+A-.012,F-.34,F,b+I*S,S-.014,z);let[H,Z,B]=[C+.13,C+A-.13,b+I*S+S*.62];r.quad(p(H,F+.004,B),p(Z,F+.004,B),p(Z,F+.004,B+.055),p(H,F+.004,B+.055),z.map(N=>N*.2));for(let N of[.08,S-.06])r.quad(p(C+.02,F+.003,b+I*S+N),p(C+A-.03,F+.003,b+I*S+N),p(C+A-.03,F+.003,b+I*S+N+.02),p(C+.02,F+.003,b+I*S+N+.02),z.map(G=>G*.6))};[[Ps,5],[Mo,5],[wh,5],[Mo,5],[Ps,3],[Ps,2],[L0,5],[Ps,2],[Ps,2],[wh,7],[Mo,4]].forEach(([C,I],F)=>{for(let z=0;z<I;z++)T(.52+F*A,z,-.12-.12*gr(F),F>3&&z<2?Ps:gr(F*13+z)<.68?C:[wh,Mo,Ps][gr(F+z*5)*3|0])});for(let C=0;C<11;C++)for(let I=0;I<(C>9?3:7);I++){let F=gr(C*31+I*7.3);T(5.78+C*A,I,-.1-.08*gr(C+50),C<2?F<.5?tb:Mo:F<.33?Ps:F<.66?Mo:F<.95?wh:L0)}if(n){let C=(F,z,H=0)=>p(F,.08+H-.14,z),I=c(a/2,0);n.placa(n.bloco(...I),C,s,o,a/2,u+4.26-3.05,"MERCEARIA MANHUMIRIM",.5,2.9,[null,[.03,.03,.03]])}}var Oi=[.5,.48,.43],yi=[.58,.56,.51],Fd=[.1,.1,.1],F0=[.1,.26,.05],ai=[.7,.7,.68],yn=(r,t)=>r.map(e=>e*t),Xa={p:[607721,7803024],a:110,b:139,eixo:[.124,.992],e:2},Rh={p:[607553,7803463],a:74,b:74,eixo:[0,1],e:2},Ch={p:[603202,7795960],a:100,b:119,eixo:[.553,.833],e:3.4};function Ah({p:r,a:t,b:e,eixo:[n,i],e:s},o,a=0){let l=Math.cos(o),c=Math.sin(o),h=d=>Math.sign(d)*Math.abs(d)**(2/s),u=h(l)*(t+a),f=h(c)*(e+a);return[r[0]+i*u+n*f,r[1]-n*u+i*f]}function z0({p:r,a:t,b:e,eixo:[n,i],e:s},o,a,l=0){let c=o-r[0],h=a-r[1],u=c*i-h*n,f=c*n+h*i;return Math.abs(u/(t+l))**s+Math.abs(f/(e+l))**s<1}function B0(r,t){let e=[],n=null;for(let i=0;i<3e3;i++){let s=Ah(r,i/3e3*2*Math.PI,-2);if(n&&Math.hypot(s[0]-n[0],s[1]-n[1])<4.5)continue;n=s;let[o,a]=t(s);e.push({x:o,z:a,r:3})}return e}function ke(r,t,e,n,i,s,o,a,l){for(let c=0;c<n;c++){let h=c/n*2*Math.PI,u=(c+1)/n*2*Math.PI,f=(d,p,m)=>{let[g,x]=e(Ah(t,d,p));return[g,m,x]};r.quad(f(h,i,s),f(u,i,s),f(u,o,a),f(h,o,a),typeof l=="function"?l(c):l)}}function Od(r,t,e,n,i,s,o){let a=e(Ah(t,n,0)),l=e(Ah(t,n,1)),c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=[(l[0]-a[0])/c,(l[1]-a[1])/c],u=[-h[1]*s/2,h[0]*s/2],f=([p,m],g)=>[a[0]+h[0]*p+u[0]*g,m,a[1]+h[1]*p+u[1]*g],d=i.length;for(let p=1;p<d-1;p++)r.tri(f(i[0],1),f(i[p],1),f(i[p+1],1),o),r.tri(f(i[0],-1),f(i[p+1],-1),f(i[p],-1),o);for(let p=0;p<d;p++){let m=i[p],g=i[(p+1)%d];r.quad(f(m,1),f(m,-1),f(g,-1),f(g,1),yn(o,.85))}}function k0(r,t,e,n){let{p:i,eixo:[s,o]}=t,a=(c,h,u=0)=>{let[f,d]=e([i[0]+o*c+s*h,i[1]-s*c+o*h]);return[f,n+u,d]},l=(c,h,u,f,d,p)=>r.quad(a(c,u,d),a(h,u,d),a(h,f,d),a(c,f,d),p);l(-42,42,-60,60,0,yn(F0,.8));for(let c=0;c<14;c++)l(-34,34,-52.5+c*7.5,-45+c*7.5,.05,yn(F0,c&1?1:1.25));for(let[c,h,u,f]of[[-34,34,-52.5,-52.3],[-34,34,52.3,52.5],[-34,34,-.1,.1],[-34,-33.8,-52.5,52.5],[33.8,34,-52.5,52.5],[-20,20,-36.1,-35.9],[-20,20,35.9,36.1]])l(c,h,u,f,.1,ai)}function H0(r,{local:t,chao:e,leve:n}){let i=Xa,s=88,o=e,a=o+28;ke(r,i,t,s,-5,o-8,-5,o+10,Fd),ke(r,i,t,s,-.5,o+9,1.2,o+21,c=>yn(yi,.92+.08*(c*7%5)/4)),ke(r,i,t,s,-5,o+10,-.5,o+9,yn(Oi,.6));for(let c=0;c<s;c++)Od(r,i,t,c/s*2*Math.PI,[[-5,o-2],[-.2,o-2],[4.2,a],[-13,o+21.5],[-5,o+17]],.9,yi);ke(r,i,t,s,1.2,o+21,-13,o+22,Oi),ke(r,i,t,s,-13,o+22,-42,o+24.5,ai),ke(r,i,t,s,-42,o+23.6,-13,o+21.2,yn(Oi,.8)),ke(r,i,t,s,-42,o+23.6,-42,o+24.5,yi);let l=n?3:8;for(let c=0;c<l;c++)ke(r,i,t,s,-14-40*c/l,o+16-18*c/l,-14-40*(c+1)/l,o+16-18*(c+1)/l,h=>h%11?yn([.34,.36,.4],c&1?1:.8):Oi);k0(r,i,t,o-2.4)}function V0(r,t,e,n,i){for(let s=0;s<t.length;s++){let o=t[s],a=t[(s+1)%t.length];r.quad([o[0],e,o[1]],[a[0],e,a[1]],[a[0],n+1.1,a[1]],[o[0],n+1.1,o[1]],yn(Oi,.9))}i(t,n,yn(yi,.8))}function G0(r,{local:t,chao:e}){let n=Rh,i=60,s=e;ke(r,n,t,i,-9,s-8,-9,s+9,Fd),ke(r,n,t,i,-9,s+9,0,s+12,yn(Oi,.7)),ke(r,n,t,i,0,s+12,1,s+19,o=>yn(Oi,o&1?1:.93));for(let o=0;o<i;o+=2)Od(r,n,t,o/i*2*Math.PI,[[-11,s-8],[-8,s-8],[1.6,s+12],[1.6,s+20.5],[-6,s+20.5],[-4,s+11]],1.5,yn(Oi,.95));for(let o=0;o<6;o++){let a=c=>1-75*c,l=c=>s+19+9*(1-(1-c)**2);ke(r,n,t,i,a(o/6),l(o/6),a((o+1)/6),l((o+1)/6),c=>yn([.62,.63,.63],c+o&1?1:.96))}}function W0(r,{local:t,chao:e,leve:n}){let i=Ch,s=96,o=e,a=[.045,.047,.05];ke(r,i,t,s,-6,o-16,-6,o+6,yn(Oi,.8)),ke(r,i,t,s,-6,o+6,0,o+7,Fd);for(let[l,c]of[[7,17],[18,28],[29,37]])ke(r,i,t,s,0,o+l,.6,o+c,a),ke(r,i,t,s,1.4,o+c,1.4,o+c+1,ai),ke(r,i,t,s,.4,o+c,1.4,o+c,yi),ke(r,i,t,s,1.4,o+c+1,.4,o+c+1,yi);for(let l=0;l<s;l+=n?2:1)Od(r,i,t,(l+.5)/s*2*Math.PI,[[.4,o+7],[1.5,o+7],[2.1,o+37],[.4,o+37]],.35,l%3?[.42,.43,.45]:ai);ke(r,i,t,s,1.4,o+38,-20,o+42,ai),ke(r,i,t,s,-20,o+42,-50,o+40,l=>yn(ai,l&1?1:.94)),ke(r,i,t,s,-50,o+39,-4,o+37,yn(Oi,.5)),ke(r,i,t,s,-50,o+39,-50,o+40,yi);for(let[l,c,h,u]of[[-8,31,-28,17],[-22,15,-56,1]])ke(r,i,t,s,l,o+c,h,o+u,f=>yn(f%8?[.09,.09,.1]:[.5,.5,.5],1));k0(r,i,t,o+.4)}var Ud={fundo:[606896.6,7803860],frente:[606908,7803879],torre:[606911.4,78038852e-1]},eb=[.1,.24,.52],nb=[.5,.64,.72],O0=[.2,.11,.06];function q0(r,{local:t,y:e}){let n=t(Ud.fundo),i=t(Ud.frente),s=Math.hypot(i[0]-n[0],i[1]-n[1]),o=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-o[1],o[0]],l=(v,y,_)=>[n[0]+o[0]*v+a[0]*y,e+_,n[1]+o[1]*v+a[1]*y],c=18,h=(v,y,_,M,b,E,A,S)=>{for(let T=0;T<c;T++){let R=(F,z,H,Z)=>l(z,_+(F-.5)*H,Z*(1-(2*F-1)**2)),C=T/c,I=(T+1)/c;r.quad(R(C,v,M,b),R(C,y,E,A),R(I,y,E,A),R(I,v,M,b),S)}},u=(v,y,_,M,b,E=8)=>{for(let A=0;A<c;A++){let S=A/c,T=(A+1)/c,R=C=>M*(1-(2*C-1)**2);for(let C=0;C<E;C++)r.quad(l(v,y+(S-.5)*_,R(S)*C/E),l(v,y+(T-.5)*_,R(T)*C/E),l(v,y+(T-.5)*_,R(T)*(C+1)/E),l(v,y+(S-.5)*_,R(S)*(C+1)/E),b(A,C))}};h(2,s,0,11,9.4,14.5,8.2,nb),h(-4,4.5,0,9.6,9.6,9.6,9.6,ai);for(let[v,y,_]of[[-7.1,4.8,5.2],[-10.9,3.6,4],[7.1,4.8,5.2],[10.9,3.6,4]])h(-4,4,v,y,_,y,_,ai);let f=(v,y)=>{let _=Math.sin(v*12.9+y*78.2)*43758.5,M=_-Math.floor(_);return M<.38?eb:M<.6?[.3,.45,.68]:[.74,.8,.84]};for(let[v,y,_]of[[0,9.4,9.4],[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(-3.6,v,y,_,f,14);for(let[v,y,_]of[[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(3.7,v,y,_,()=>ai,1);u(s-1,0,14.1,7.9,(v,y)=>y>3?v&1?O0:[.34,.21,.12]:[.06,.08,.1]);let d=t(Ud.torre),p=l(s+3.2,0,0),m=[d[0]-p[0],d[1]-p[2]],g=Math.hypot(...m),x=[m[0]/g,m[1]/g];r.caixa((p[0]+d[0])/2,(p[2]+d[1])/2,e+3.1,x,g+3,.22,5.2,ai),r.caixa(p[0],p[2],e+3.1,a,13,.22,5,ai);for(let v of[-6,6]){let y=l(s+5,v,0);r.tronco(y[0],y[2],e,3.1,.09,.09,6,yi)}for(let v=0;v<4;v++){let y=Math.PI/4+v*Math.PI/2,_=y+Math.PI/2,M=(b,E,A)=>[d[0]+Math.cos(b)*E,e+A,d[1]+Math.sin(b)*E];for(let b=0;b<9;b++){let E=(b+.25)/9,A=(b+.75)/9,S=(T,R,C)=>T.map((I,F)=>I+(R[F]-I)*C);r.quad(S(M(y,1.2,0),M(_,1.2,0),E),S(M(y,1.2,0),M(_,1.2,0),A),S(M(y,2.3,16),M(_,2.3,16),A),S(M(y,2.3,16),M(_,2.3,16),E),O0)}}r.caixa(d[0],d[1],e+16,o,3.3,.3,3.3,ai),r.caixa(d[0],d[1],e,o,1.7,.4,1.7,yi),r.caixa(d[0],d[1],e+16.3,o,.1,2,.1,yi),r.caixa(d[0],d[1],e+17.5,o,.9,.1,.1,yi)}var Ph=609e3,Ih=7797500,Mn=(r,t)=>[r[0]-Ph-t.x,Ih-r[1]-t.z],zd=[.8,.72,.56],So=[.56,.54,.51],X0=[.42,.17,.1],xr=[.2,.21,.23],os=[.07,.08,.1],Is=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i){let s=e.map((c,h)=>c-t[h]),o=n.map((c,h)=>c-t[h]),a=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],l=Math.hypot(...a)||1;for(let c of[t,e,n])this.p.push(...c),this.n.push(a[0]/l,a[1]/l,a[2]/l),this.c.push(...i)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(t,n,i,s)}tronco(t,e,n,i,s,o,a,l,c=0){let h=(u,f,d)=>[t+Math.cos(c+f/a*2*Math.PI)*u,d,e+Math.sin(c+f/a*2*Math.PI)*u];for(let u=0;u<a;u++)this.quad(h(s,u+1,n),h(s,u,n),h(o,u,n+i),h(o,u+1,n+i),l),this.tri([t,n+i,e],h(o,u+1,n+i),h(o,u,n+i),l)}caixa(t,e,n,i,s,o,a,l){let c=[-i[1],i[0]],h=(f,d,p)=>[t+i[0]*s*f+c[0]*a*p,n+o*d,e+i[1]*s*f+c[1]*a*p],u=.5;this.quad(h(-u,0,u),h(u,0,u),h(u,1,u),h(-u,1,u),l),this.quad(h(u,0,-u),h(-u,0,-u),h(-u,1,-u),h(u,1,-u),l),this.quad(h(u,0,u),h(u,0,-u),h(u,1,-u),h(u,1,u),l),this.quad(h(-u,0,-u),h(-u,0,u),h(-u,1,u),h(-u,1,-u),l),this.quad(h(-u,1,u),h(u,1,u),h(u,1,-u),h(-u,1,-u),l),this.quad(h(-u,0,-u),h(u,0,-u),h(u,0,u),h(-u,0,u),l)}telhado(t,e,n,i,s,o,a,l,c){let h=[-i[1],i[0]],u=(d,p,m)=>[t+i[0]*s*d+h[0]*o*p,m,e+i[1]*s*d+h[1]*o*p],f=.5;this.quad(u(-f,f,n),u(f,f,n),u(f,0,n+a),u(-f,0,n+a),l),this.quad(u(f,-f,n),u(-f,-f,n),u(-f,0,n+a),u(f,0,n+a),l);for(let d of[-f,f])this.tri(u(d,-f,n),u(d,f,n),u(d,0,n+a),c)}anel(t,e,n,i,s){let o=t.length,a=t.map((c,h)=>{let u=t[(h+1)%o],f=Math.hypot(u[0]-c[0],u[1]-c[1])||1;return[-(u[1]-c[1])/f,(u[0]-c[0])/f]}),l=t.map((c,h)=>{let u=a[(h+o-1)%o],f=a[h],d=[u[0]+f[0],u[1]+f[1]],p=Math.hypot(...d)||1,m=e/Math.max(.55,(d[0]*f[0]+d[1]*f[1])/p)/p;return[c[0]+d[0]*m,c[1]+d[1]*m]});for(let c=0;c<o;c++){let h=(c+1)%o,[u,f,d,p]=[l[c],l[h],t[h],t[c]];this.quad([u[0],n,u[1]],[f[0],n,f[1]],[f[0],n+i,f[1]],[u[0],n+i,u[1]],s),this.quad([u[0],n+i,u[1]],[f[0],n+i,f[1]],[d[0],n+i,d[1]],[p[0],n+i,p[1]],s),this.quad([f[0],n,f[1]],[u[0],n,u[1]],[p[0],n,p[1]],[d[0],n,d[1]],s)}}peca(){let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=this.p;for(let n=0;n<e.length;n++){let i=n%3;e[n]<t[i]&&(t[i]=e[n]),e[n]>t[i+3]&&(t[i+3]=e[n])}return{m:"marco",s:3,c:t,a:{position:[Float32Array.from(e),3],normal:[Float32Array.from(this.n),3],color:[Float32Array.from(this.c),3]}}}},ib=r=>r.map((t,e)=>{let n=r[(e+1)%r.length],i=Math.hypot(n[0]-t[0],n[1]-t[1]),s=[(n[0]-t[0])/i,(n[1]-t[1])/i];return[t,i,s,[-s[1],s[0]]]}),j0=245-.001,sb=[{nome:"Mineir\xE3o",p:Xa.p,some:!0,quem:(r,t)=>Math.abs(r.length-64)<1,faz(r,{D:t,leve:e}){H0(r,{local:n=>Mn(n,t),chao:j0-t.y,leve:e})}},{nome:"Mineir\xE3o (anel de dentro)",p:Xa.p,some:!0,quem:r=>Math.abs(r.length-59)<1,faz(){}},{nome:"Esplanada do Mineir\xE3o",p:[607850,7803e3],some:!0,faz(r,{P:t,D:e,b:n}){V0(r,t,n-14,j0-e.y,(i,s,o)=>{let a=i.map(l=>new At(...l));for(let l of Qs.triangulateShape(a,[])){let c=l.map(u=>[i[u][0],s,i[u][1]]),h=(c[1][2]-c[0][2])*(c[2][0]-c[0][0])-(c[1][0]-c[0][0])*(c[2][2]-c[0][2])>0;r.tri(c[0],h?c[1]:c[2],h?c[2]:c[1],o)}})}},{nome:"Igrejinha da Pampulha",p:[606897,7803861],some:!0,faz(r,{D:t,rel:e}){q0(r,{local:n=>Mn(n,t),y:e(...Mn([606902,7803868],t))})}},{nome:"Igrejinha da Pampulha (marquise)",p:[606902,78038835e-1],some:!0,faz(){}},{nome:"Mercearia Manhumirim",p:[606867,77941756e-1],some:!0,faz(r,{D:t,rel:e,cara:n}){U0(r,{local:i=>Mn(i,t),rel:e,cara:n})}},{nome:"Edif\xEDcio Niemeyer",p:[611210,7795615],tipo:7,tinta:[.3,.29,.27],sorte:.5,faz(r,{P:t,b:e,h:n,leve:i}){let s=i?2.1:1.05;for(let o=e+5;o<e+n-.3;o+=s)r.anel(t,.95,o,.34,[.8,.78,.72]);r.anel(t,1.15,e+n-.2,.6,[.8,.78,.72])}},{nome:"Edif\xEDcio Acaiaca",p:[611212,7796968],tipo:6,tinta:[.7,.6,.45],faz(r,{P:t,b:e,h:n}){let i=[.76,.66,.5],s=null,o=-9;for(let u of ib(t)){let[f,d,p,m]=u;for(let x=.3;x<d;x+=3)r.caixa(f[0]+p[0]*x+m[0]*.2,f[1]+p[1]*x+m[1]*.2,e+6.5,p,.55,n-5.2,.5,i);let g=(m[0]*.74-m[1]*.67)*Math.min(d,12);g>o&&(o=g,s=u)}r.anel(t,.6,e+5.9,.6,i),r.anel(t,.5,e+n*.8,.5,i),r.anel(t,.5,e+n-.3,1.1,i);let[a,l,c,h]=s;for(let u of[.2,.8]){let f=(p,m,g,x,v)=>r.caixa(a[0]+c[0]*l*u+h[0]*(.4+x/2),a[1]+c[1]*l*u+h[1]*(.4+x/2),e+p,c,m,g,x,v),d=[.62,.5,.36];f(7.4,1.5,1.1,.8,d),f(8.4,2.1,3,1.2,d),f(9.5,.5,1,1.7,d),f(11.2,2.7,.6,1.3,i),[-1.1,-.55,0,.55,1.1].forEach((p,m)=>r.caixa(a[0]+c[0]*(l*u+p)+h[0]*.9,a[1]+c[1]*(l*u+p)+h[1]*.9,e+11.8,c,.42,2+.5*(2-Math.abs(m-2)),.9,i))}}},{nome:"Igreja S\xE3o Jos\xE9",p:[611090,7796857],some:!0,faz(r,{D:t,b:e}){let n=Mn([611069.9,77968611e-1],t),i=Mn([611107.3,77968514e-1],t),s=Math.hypot(i[0]-n[0],i[1]-n[1]),o=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-o[1],o[0]],l=(p,m=0)=>[n[0]+o[0]*p+a[0]*m,n[1]+o[1]*p+a[1]*m],c=[.74,.56,.36],h=[.5,.2,.12],u=e-1,f=(p,m,g,x,v,y,_)=>r.caixa(...l(p,m),g,o,x,v,y,_);f(s/2-2,0,u,s-4,14.5,12,c),r.telhado(...l(s/2-2),u+14.5,o,s-3.4,13,7,X0,c);for(let p of[1,-1]){f(s/2-2,p*8.2,u,s-8,8.5,5,c),f(s/2-2,p*8.4,u+8.5,s-7.6,.5,5.6,h);for(let m=5;m<s-7;m+=4.2)f(m,p*10.75,u+2.6,1.3,3.6,.12,os),f(m,p*10.8,u+6.2,1.7,.35,.2,h),f(m+2.1,p*10.9,u,.7,9,.8,c),f(m,p*6.05,u+10,1.2,2.6,.12,os)}f(10,0,u,9,14.5,23,c),r.telhado(...l(10),u+14.5,a,23.6,9.6,6,X0,c);let d=s-1.5;f(d,0,u,7.4,27,7.4,c);for(let p of[9,14.5,20.5,26.6])f(d,0,u+p,8,.55,8,h);for(let p of[1,-1])f(d-.5,p*6.2,u,5.6,12.5,5,c),r.tronco(...l(d-.5,p*6.2),u+12.5,6,3.4,.1,4,xr,Math.atan2(o[1],o[0])+Math.PI/4),f(d+2.4,p*6.2,u+3,.14,4,1.3,os);f(d+3.74,0,u+1,.14,5.2,3,[.22,.12,.07]),f(d+3.8,0,u+6.2,.2,.5,3.8,h);for(let[p,m]of[[0,2.4]])f(d+3.74,p,u+10.3,.14,3.2,m,os);for(let[p,m,g]of[[3.74,0,0],[-3.74,0,0],[0,3.74,1],[0,-3.74,1]])for(let x of[-1.3,1.3])g?f(d+x,m,u+21.8,1.1,4,.14,os):f(d+p,x,u+21.8,.14,4,1.1,os);for(let p of[1,-1])for(let m of[1,-1])r.tronco(...l(d+p*3.3,m*3.3),u+27.1,5,.8,.05,4,c,.4);r.tronco(...l(d),u+27.1,17,3.7,.08,8,xr,Math.atan2(o[1],o[0])+Math.PI/8),f(d,0,u+44,.12,2,.12,So),f(d,0,u+45.1,.12,.14,1.1,So)}},{nome:"Pal\xE1cio da Liberdade",p:[611093,7795505],tipo:9,tinta:[.8,.7,.52],sorte:"arco",pe:1.75,faz(r,{P:t,D:e,b:n,h:i}){for(let[l,c]of[[.02,.5],[.25,.4],[.5,.4],[.985,.9]])r.anel(t,c*.8,n+i*l,c,[.86,.8,.68]);for(let l of[[611080.5,77955233e-1],[611109.5,77955158e-1]]){let[c,h]=Mn(l,e);r.tronco(c,h,n+i,1,3.9,3.7,14,zd),r.tronco(c,h,n+i+1,2.4,3.6,1.6,14,xr),r.tronco(c,h,n+i+3.4,1.8,1,.1,10,xr)}let[s,o]=Mn([611095.5,7795522],e),a=[.967,.255];r.caixa(s,o,n+i,a,14,2.4,6,zd),r.tronco(s,o,n+i+2.4,3.6,6.6,4,4,xr,Math.atan2(a[1],a[0])+Math.PI/4),r.caixa(s,o,n+i+6,a,.12,6,.12,So)}},{nome:"Esta\xE7\xE3o Central (Museu de Artes e Of\xEDcios)",p:[611650,7797400],tipo:9,tinta:[.78,.56,.24],sorte:"arco",pe:1.75,faz(r,{P:t,D:e,b:n,h:i}){let s=[.86,.82,.72];for(let[u,f]of[[.45,.4],[.96,.8]])r.anel(t,f*.7,n+i*u,f,s);let[o,a]=Mn([611649,77974065e-1],e),l=[.24,-.97],c=[.78,.56,.24];r.caixa(o,a,n,l,11,i+4,10,c),r.caixa(o,a,n+i+4,l,11.8,.7,10.8,s),r.caixa(o,a,n+i+4.7,l,6.4,9.5,6.4,c),r.caixa(o,a,n+i+14.2,l,7.4,.7,7.4,s);let h=[-l[1],l[0]];for(let[u,f]of[[l,h],[h,l],[[-l[0],-l[1]],h],[[-h[0],-h[1]],l]])r.caixa(o+u[0]*3.26,a+u[1]*3.26,n+i+9.4,f,3.2,3.2,.16,[.9,.88,.82]),r.caixa(o+u[0]*3.36,a+u[1]*3.36,n+i+11,f,.16,1.3,.1,os),r.caixa(o+u[0]*3.36+f[0]*.4,a+u[1]*3.36+f[1]*.4,n+i+10.95,f,.9,.16,.1,os),r.caixa(o+u[0]*3.22,a+u[1]*3.22,n+i+5.4,f,1.6,3.2,.1,os);r.tronco(o,a,n+i+14.9,2.6,3.4,2.5,12,xr),r.tronco(o,a,n+i+17.5,1.6,2.5,.7,12,xr),r.tronco(o,a,n+i+19.1,3,.5,.25,8,[.3,.42,.36])}},{nome:"Mercado Central",p:[610609,7796740],tipo:8,tinta:[.6,.34,.22],sorte:"cobogo",letreiro:"MERCADO CENTRAL",faz(r,{P:t,b:e,h:n}){r.anel(t,.5,e+n-.4,1,[.62,.6,.56]),r.anel(t,.4,e+4,.5,[.62,.6,.56])}},{nome:"Centro Cultural Banco do Brasil",p:[611221,7795679],tipo:9,tinta:[.66,.48,.3],sorte:"arco",pe:1.75,faz(r,{P:t,b:e,h:n}){for(let[i,s]of[[.2,.5],[.8,.5],[.985,1]])r.anel(t,s*.7,e+n*i,s,zd)}}],rb=(r,t,e)=>{let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++)r[i][1]>e!=r[s][1]>e&&t<(r[s][0]-r[i][0])*(e-r[i][1])/(r[s][1]-r[i][1])+r[i][0]&&(n=!n);return n},Y0=(r,t)=>sb.find(e=>{let[n,i]=Mn(e.p,t);return Math.abs(n-r[0][0])<320&&Math.abs(i-r[0][1])<320&&rb(r,n,i)&&(!e.quem||e.quem(r,t))}),bn={a:[611117,77955995e-1],b:[611165,77957815e-1],meia:12},ob=(r,t,e=bn.meia)=>{let n=bn.b[0]-bn.a[0],i=bn.b[1]-bn.a[1],s=Math.hypot(n,i),o=((r-bn.a[0])*n+(t-bn.a[1])*i)/s,a=((r-bn.a[0])*-i+(t-bn.a[1])*n)/s;return o>-4&&o<s+4&&Math.abs(a)<e},Lh=(r,t)=>ob(r+Ph,Ih-t)||[Xa,Rh,Ch].some(e=>z0(e,r+Ph,Ih-t,6));function $0(){let r=new Is,t=15;r.tronco(0,0,0,1.2,.4,.32,8,[.3,.28,.24]),r.tronco(0,0,1.2,t-3,.34,.22,8,[.36,.34,.3]),r.tronco(0,0,t-1.8,1.9,.24,.16,8,[.16,.3,.08]);for(let i=0;i<22;i++){let s=i*2.4,o=Math.cos(s),a=Math.sin(s),l=-.2+1.9*i/21,c=6,h=null;for(let u=0;u<=c;u++){let f=u/c,d=(3.2+.5*(i%3))*Math.sin(f*1.35)*(1.25-.22*l),p=t+l*3.4*f-4.2*f*f,m=.42*Math.sin(Math.PI*Math.min(1,f*.9+.1))+.03,g=[[o*d-a*m,p-.8*m,a*d+o*m],[o*d,p,a*d],[o*d+a*m,p-.8*m,a*d-o*m]];if(h){let x=[.045+.05*f,.12+.06*f,.022];r.quad(h[0],h[1],g[1],g[0],x),r.quad(h[1],h[2],g[2],g[1],x)}h=g}}let e=new Jt,n=r.peca();for(let i in n.a)e.setAttribute(i,new se(...n.a[i]));return e}function Z0(r){let t=r.desl,{lx:e,lz:n}=r.d,i=d=>{let[p,m]=Mn(d,t);return Math.abs(p)<=e/2&&Math.abs(m)<=n/2?[p,m]:null},s=new Is,o=[],a=(d,p)=>r.t.relevo(d,p);i(bo.b)&&o.push(...N0(d=>Mn(d,t)));for(let[d,p,m]of[[Rh,G0,224],[Ch,W0,328]])i(d.p)&&(p(s,{local:g=>Mn(g,t),chao:m-t.y,leve:r.leve}),o.push(...B0(d,g=>Mn(g,t))));let l=i([611087,77971195e-1]);if(l){let[d,p]=l,m=[.74,.67],g=a(d,p),x=Math.atan2(m[1],m[0])+Math.PI/4;[[5.4,.3],[4.4,.3],[3.4,.35]].reduce((v,[y,_])=>(s.caixa(d,p,v,m,y,_,y,So),v+_),g-.1),s.caixa(d,p,g+.85,m,2.3,2.3,2.3,[.6,.58,.55]),s.caixa(d,p,g+3.15,m,2.7,.3,2.7,So),s.tronco(d,p,g+3.45,9.1,1.06,.68,4,[.66,.64,.6],x),s.tronco(d,p,g+12.55,1.1,.68,.02,4,[.66,.64,.6],x);for(let v of[1,-1])for(let y of[1,-1])s.caixa(d+m[0]*v*2.4-m[1]*y*2.4,p+m[1]*v*2.4+m[0]*y*2.4,g,m,.3,1.1,.3,So);o.push({x:d,z:p,r:2.6})}{let d=r.viad,p=Mn([611472.84,77969999e-1],t),m=Mn([611519.78,779702659e-2],t),g=(v,y)=>d?.todos(v+t.x,y+t.z)[0],x=i([611472.84,77969999e-1])&&g(...p);if(x){let M=F=>{let z=p[0]+(m[0]-p[0])*F/54,H=p[1]+(m[1]-p[1])*F/54;return[z,H,(g(z,H)||x).h-t.y]},b=[.6,.58,.54],E=26,A=M(0),S=M(54),T=Math.hypot(S[0]-A[0],S[1]-A[1]),R=[(S[0]-A[0])/T,(S[1]-A[1])/T],C=[-R[1],R[0]],I=F=>11*(1-(2*F-1)**2)-.8;for(let F of[1,-1]){let z=F*6.75,H=null;for(let Z=0;Z<=E;Z++){let B=Z/E,N=M(0+54*B),G=N[0]+C[0]*z,V=N[1]+C[1]*z,Q=N[2]+I(B),at=[[G-C[0]*.4,Q,V-C[1]*.4],[G+C[0]*.4,Q,V+C[1]*.4],[G+C[0]*.4,Q+1.15,V+C[1]*.4],[G-C[0]*.4,Q+1.15,V-C[1]*.4]];if(H)for(let $=0;$<4;$++)s.quad(H[$],H[($+1)%4],at[($+1)%4],at[$],b);H=at,Z%2===0&&I(B)>1&&s.caixa(G,V,N[2],R,.34,I(B)+.2,.34,b)}}for(let F of[.34,.5,.66]){let z=M(0+54*F);s.caixa(z[0],z[1],z[2]+I(F)+.3,R,.5,.6,12.6+1,b)}}}let c=[],h=bn.b[0]-bn.a[0],u=bn.b[1]-bn.a[1],f=Math.hypot(h,u);for(let d=5;d<f-3;d+=8.5)for(let p of[-9.5,-5,5,9.5]){let m=i([bn.a[0]+h/f*d-u/f*p,bn.a[1]+u/f*d+h/f*p]);m&&r.t.borda(...m)<-1.2&&(c.push(m),o.push({x:m[0],z:m[1],r:.4}))}if(c.length){for(let x=1;x<f-1;x+=2){let v=(y,_)=>{let[M,b]=Mn([bn.a[0]+h/f*y-u/f*_,bn.a[1]+u/f*y+h/f*_],t);return[M,a(M,b)+.07,b]};for(let[y,_]of[[-3.6,-1.2],[-1.2,1.2],[1.2,3.6]]){let M=v(x+1,(y+_)/2);i([M[0]+t.x+Ph,Ih-M[2]-t.z])&&r.t.borda(M[0],M[2])<-.4&&s.quad(v(x,y),v(x,_),v(x+2,_),v(x+2,y),[.62,.52,.38])}}let d=new kt,p=new kt,m=new Float32Array(c.length*16),g=[1e9,1e9,1e9,-1e9,-1e9,-1e9];c.forEach(([x,v],y)=>{let _=.9+.25*(y*37%11/11),M=a(x,v)-.1;d.makeScale(_,_,_).premultiply(p.makeRotationY(y*1.7)).setPosition(x,M,v).toArray(m,y*16),[x-5,M,v-5].forEach((b,E)=>g[E]=Math.min(g[E],b)),[x+5,M+22,v+5].forEach((b,E)=>g[E+3]=Math.max(g[E+3],b))}),r.poe({m:"palmeira",g:"palmeira",n:c.length,mt:m,s:1,c:g})}return s.p.length&&r.poe(s.peca()),o}var zi={x:2516.5,z:-2294.5,altura:17,r:.85},Bd=r=>()=>(r=Math.imul(r^r>>>15,2246822519)+2654435769|0,((r^r>>>13)>>>0)/4294967296);function ab(){let r=Bd(20261216),t=[],e=[],n=(l,c,h)=>new O(l,c,h),i=(l,c,h,u,f)=>{let d=f===0?5:3,p=l.clone(),m=c.clone(),g=u;for(let y=0;y<d;y++){let _=g*(f===0?.9:.84),M=p.clone().addScaledVector(m,h/d);t.push([p.clone(),M.clone(),g,_]),p=M,g=_,m.add(n((r()-.5)*.22,f>1?.05:.03,(r()-.5)*.22)).normalize(),f>=3&&e.push(p.clone())}if(f===4){e.push(p.clone());return}let x=f===0?5:f<3?3:2,v=r()*6.28;for(let y=0;y<x;y++){let _=v+y/x*6.2832+(r()-.5)*.7,M=f===0?.62+r()*.25:.5+r()*.4,b=n(Math.cos(_),0,Math.sin(_)),E=b.sub(m.clone().multiplyScalar(b.dot(m))).normalize();i(p,m.clone().multiplyScalar(Math.cos(M)).addScaledVector(E,Math.sin(M)).normalize(),h*(f===0?.62:.74)*(.85+r()*.3),g*(f===0?.62:.64),f+1)}};i(n(0,-.4,0),n(.04,1,.02).normalize(),7.6,.84,0);let s=Math.max(...e.map(l=>l.y)),o=(zi.altura-1.2)/s,a=n(o*1.2,o,o*1.2);for(let l of t)l[0].multiply(a),l[1].multiply(a);for(let l of e)l.multiply(a);return{G:t,pontas:e}}function K0(){let r=document.createElement("canvas");r.width=r.height=256;let t=r.getContext("2d"),e=Bd(7),n=["#c2437f","#d4578f","#e273a6","#ec8fb9","#f3aecb"];for(let s=0;s<120;s++){let o=e()*6.283,a=Math.sqrt(e())*104,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a,h=13+e()*9,u=e()*6.28;t.fillStyle=n[Math.min(4,s/120*3.4+e()*1.6|0)];for(let f=0;f<5;f++){let d=u+f*1.2566;t.beginPath(),t.ellipse(l+Math.cos(d)*h*.5,c+Math.sin(d)*h*.5,h*.55,h*.4,d,0,6.283),t.fill()}t.fillStyle="#f6d98a",t.beginPath(),t.arc(l,c,h*.16,0,6.283),t.fill()}let i=new Jn(r);return i.colorSpace=Le,i.anisotropy=4,i}function J0({leve:r,relevo:t}){let{G:e,pontas:n}=ab(),i=Bd(99),s=new O(0,1,0),o=new kt,a=new Ye,l=zi.altura*.8,c=[-l,-4,-l,l,zi.altura+2,l],h=ei(e.filter(R=>!r||R[2]>.05).map(([R,C,I,F])=>{let z=C.clone().sub(R),H=z.length();return new Ne(F,I,H*1.04,I>.3?14:I>.1?8:5,1,!0).applyMatrix4(o.compose(R.clone().addScaledVector(z,.5),a.setFromUnitVectors(s,z.normalize()),new O(1,1,1)))})),u=ei([0,1,2,3,4,5].map(R=>new Ks(.34,2.6,7,1,!0).rotateZ(.42).translate(.72,.75,0).rotateY(R*1.047+.3))),f=ei([h,u]),d=r?5:14,p=n.length*d,m=new Float32Array(p*16),g=new Float32Array(p*3),x=n.reduce((R,C)=>R.add(C),new O).multiplyScalar(1/n.length),v=new O(0,0,1),y=new O,_=new O,M=new O,b=0;for(let R of n)for(let C=0;C<d;C++){y.copy(R).add(M.set((i()-.5)*2.6,(i()-.35)*1.9,(i()-.5)*2.6)),_.copy(y).sub(x).normalize().add(M.set(i()-.5,i()-.2,i()-.5)).normalize();let I=(r?1.9:1.25)*(.7+i()*.7);o.compose(y,a.setFromUnitVectors(v,_).multiply(new Ye().setFromAxisAngle(v,i()*6.28)),M.set(I,I,I)).toArray(m,b*16);let F=.74+.34*i()+.12*Math.min(1,Math.max(0,(y.y-x.y)/8));g.set([F,F*(.9+.1*i()),F],3*b++)}let E=r?240:800,A=new Float32Array(E*16);for(let R=0;R<E;R++){let C=i()*6.283,I=1+Math.pow(i(),.8)*11,F=Math.cos(C)*I,z=Math.sin(C)*I,H=.6+i()*.9;o.compose(y.set(F,t(F,z)+.03,z),a.setFromAxisAngle(s,i()*6.28),M.set(H,1,H*.7)).toArray(A,R*16)}let{position:S,normal:T}=f.attributes;return[{m:"ipe-casca",s:3,c,a:{position:[S.array,3],normal:[T.array,3]},i:f.index.array},{m:"ipe-copa",g:"cartao",n:p,mt:m,cr:g,s:r?0:1,c},{m:"ipe-petala",g:"petala",n:E,mt:A,s:2,c}]}var Eo=new O(Math.cos(.5975)*Math.cos(.8353),Math.sin(.8353),Math.sin(.5975)*Math.cos(.8353));var zn=(r,t=0)=>{let e=Math.imul(r+1,374761393)+Math.imul(t+1,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},cb=r=>{let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let e=0;e<r.length;e+=3)for(let n=0;n<3;n++){let i=r[e+n];i<t[n]&&(t[n]=i),i>t[n+3]&&(t[n+3]=i)}return t},ja=(r,t=Int8Array)=>{let e=r.length/3,n=new t(e*4),i=t===Int8Array?127:32767;for(let s=0;s<e;s++)for(let o=0;o<3;o++)n[4*s+o]=Math.round(r[3*s+o]*i);return n},Q0=(r,t=1)=>{let e=r.length/3,n=new Uint8Array(e*4).fill(255);for(let i=0;i<e;i++)for(let s=0;s<3;s++)n[4*i+s]=Math.round(Math.sqrt(Math.min(1,r[3*i+s]/t))*255);return n},Ya=(r,t)=>t>65535?Uint32Array.from(r):Uint16Array.from(r);function lb(r,t){let e=new Float32Array(r.length);for(let n=0;n<t.length;n+=3){let i=t[n]*3,s=t[n+1]*3,o=t[n+2]*3,a=r[o]-r[s],l=r[o+1]-r[s+1],c=r[o+2]-r[s+2],h=r[i]-r[s],u=r[i+1]-r[s+1],f=r[i+2]-r[s+2],d=l*f-c*u,p=c*h-a*f,m=a*u-l*h;e[i]+=d,e[i+1]+=p,e[i+2]+=m,e[s]+=d,e[s+1]+=p,e[s+2]+=m,e[o]+=d,e[o+1]+=p,e[o+2]+=m}for(let n=0;n<e.length;n+=3){let i=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=i,e[n+1]/=i,e[n+2]/=i}return e}var tg=(r,t)=>{for(let e=0;e<t.length;e+=3){let n=t[e]*3,i=t[e+1]*3,s=t[e+2]*3;if((r[i+2]-r[n+2])*(r[s]-r[n])-(r[i]-r[n])*(r[s+2]-r[n+2])<-1e-6){let o=t[e+1];t[e+1]=t[e+2],t[e+2]=o}}return t};function hb(r,t,e,n,i,s=4.1){let o=Array.from(r),a=[],l=[],c=new Map,h=(g,x)=>g<x?g*4194304+x:x*4194304+g,u=new Map;if(i)for(let g=0;g<o.length;g+=3)o[g+1]+=o[g+1]-n(o[g],o[g+2])<.05?-.12:.012;else for(let g=0;g<t.length;g+=3)for(let x=0;x<3;x++){let v=h(t[g+x],t[g+(x+1)%3]);u.set(v,(u.get(v)||0)+1)}let f=(g,x)=>i||u.get(h(g,x))===1?Math.hypot(o[g*3]-o[x*3],o[g*3+2]-o[x*3+2]):0,d=(g,x)=>{let v=h(g,x),y=c.get(v);if(y===void 0){let _=g*3,M=x*3,b=(o[_]+o[M])/2,E=(o[_+2]+o[M+2])/2,A=(o[_+1]-n(o[_],o[_+2])+o[M+1]-n(o[M],o[M+2]))/2;y=o.length/3,o.push(b,n(b,E)+A,E),c.set(v,y),i||(u.set(h(g,y),1),u.set(h(y,x),1))}return y},p=(g,x,v)=>{let y=[f(g,x),f(x,v),f(v,g)],_=Math.max(...y);if(_<=s)return a.push(g,x,v);let[M,b,E]=_===y[0]?[g,x,v]:_===y[1]?[x,v,g]:[v,g,x],A=d(M,b);p(M,A,E),p(A,b,E)},m=0;for(let g of e){let x=a.length;for(let v=m*3;v<(m+g)*3;v+=3)p(t[v],t[v+1],t[v+2]);m+=g,l.push((a.length-x)/3)}return{P:Float32Array.from(o),I:Uint32Array.from(a),grupos:l}}function ub(r,t,e,n,i=.7){let s=Array.from(r),o=[],a=[],l=new Map,c=(p,m)=>Math.hypot(s[p*3]-s[m*3],s[p*3+2]-s[m*3+2]),h=(p,m)=>{let g=p<m?p*4194304+m:m*4194304+p,x=l.get(g);if(x===void 0){x=s.length/3;for(let v=0;v<3;v++)s.push((s[p*3+v]+s[m*3+v])/2);l.set(g,x)}return x},u=(p,m,g)=>{let x=0;for(let v=0;v<=4;v++)for(let y=0;v+y<=4;y++){let _=v/4,M=y/4,b=1-_-M;x+=n(s[p*3]*b+s[m*3]*_+s[g*3]*M,s[p*3+2]*b+s[m*3+2]*_+s[g*3+2]*M)}return x},f=(p,m,g)=>{let x=u(p,m,g);if(!x)return o.push(p,m,g);if(x===15)return;let v=[c(p,m),c(m,g),c(g,p)],y=Math.max(...v);if(y<i){x<8&&o.push(p,m,g);return}let[_,M,b]=y===v[0]?[p,m,g]:y===v[1]?[m,g,p]:[g,p,m],E=h(_,M);f(_,E,b),f(E,M,b)},d=0;for(let p of e){let m=o.length;for(let g=d*3;g<(d+p)*3;g+=3)f(t[g],t[g+1],t[g+2]);d+=p,a.push((o.length-m)/3)}return{P:Float32Array.from(s),I:Uint32Array.from(o),grupos:a}}var fb=(r,t)=>r!==1?r:t<.1?3:t<.16?4:t<.21?5:1,db=(r,t,e)=>e===3?11:e>3?r[1]:r[t],pb=[[.8,.78,.73],[.83,.81,.78],[.74,.66,.5],[.79,.7,.55],[.7,.5,.38],[.6,.64,.6],[.58,.66,.72],[.76,.74,.62],[.62,.6,.57],[.72,.58,.52],[.5,.56,.46],[.84,.83,.8]],Dh=class{constructor(t,e,n){this.d=t,this.t=e,this.pecas=[],Object.assign(this,n),this.grafites||=[],this.chao(),this.muretas(),this.predios(),this.postes(),this.arvores(),this.ipeGigante(),this.danos(),this.pintura(),this.ciclovias(),this.pichacoes()}poe(t){t.c||(t.c=cb(t.a.position[0])),this.pecas.push(t)}poeChao(t,e,n,i={},s={}){this.poe({m:t,s:2,...i,a:{position:[e,3],normal:[ja(lb(e,n),Int16Array),4,!0],...s},i:Ya(n,e.length/3)})}malha(t,e,n){let i=this.d.malhas[t];if(!i)return;let s=Kt(i.v,Int16Array),o=Kt(i.y,Uint16Array),a=s.length/3,l=new Float32Array(a*3),c=Kt(i.i,i.i16?Uint16Array:Uint32Array),h=i.g;for(let u=0;u<a;u++)l[3*u]=s[3*u]/20,l[3*u+1]=(o[u]-2e3)/(this.d.esc||200),l[3*u+2]=s[3*u+2]/20;if(this.d.liso&&t!=="agua"&&t!=="viaduto")for(let u=0;u<a;u++)l[3*u+1]+=this.t.correcao(this.d.liso,l[3*u],l[3*u+2]);(t==="fio"||t==="bloco")&&({P:l,I:c,grupos:h}=hb(l,c,h,(u,f)=>this.t.relevo(u,f),t==="fio")),this.viad?.corte.has(this.quadra)&&/^(rua|bloco|fio)$/.test(t)&&({P:l,I:c,grupos:h}=ub(l,c,h,(u,f)=>this.viad.furo(u+this.desl.x,f+this.desl.z))),this.poeChao(e,l,tg(l,c),n)}chao(){this.malha("rua","rua",{mapa:!0}),this.malha("bloco","bloco",{mapa:!0}),this.malha("fio","conc|vec3(2.5,2.6,2.75)|.6",{d:330}),this.malha("canal","conc|vec3(1.75,1.85,1.9)|.22"),this.malha("viaduto","conc|vec3(2.1,2.25,2.4)|.2",{s:3}),this.malha("agua","agua");let t=new Is;for(let[e,n,i,s]of this.d.pilares||[])t.tronco(e,n,i,s-i,.5,.5,16,[1,1,1]);if(t.p.length){let{color:e,...n}=t.peca().a;this.poe({m:"conc|vec3(2.1,2.25,2.4)|.21",s:3,a:n})}}muretas(){let t=this.d.mureta.filter(l=>l.length>4);if(!t.length)return;let e=new Is,n=.85,i=.16/2,s=Ha-.05;for(let l of t){let c=null,h=l.length/2;for(let u=0;u<h;u++){let f=l[2*u]/20,d=l[2*u+1]/20,p=Math.max(0,u-1),m=Math.min(h-1,u+1),g=l[2*m]-l[2*p],x=l[2*m+1]-l[2*p+1],v=Math.hypot(g,x)||1;g/=v,x/=v;let y=this.t.relevo(f,d)+s,_=[[1,0],[1,n],[-1,n],[-1,0]].map(([M,b])=>[f-x*i*M,y+b,d+g*i*M]);if(c)for(let M=0;M<3;M++)e.tri(c[M],_[M],c[M+1],[1,1,1]),e.tri(c[M+1],_[M],_[M+1],[1,1,1]);c=_}}let{color:o,...a}=e.peca().a;this.poe({m:"conc|vec3(2.3,2.45,2.55)|.35",s:3,a})}predios(){let t=this.d,e=Kt(t.predios.c,Uint16Array),n=Kt(t.predios.v,Int16Array),i={p:[],n:[],u:[],a:[],c:[],i:[]},s={p:[],n:[],u:[],c:[],i:[]},o=[],a=t.cara&&new bh(t.cara,this.leve,this.letras),l=0,c=null;for(let h=0;h<e.length/5;h++){let[u,f,d,p,m]=e.subarray(h*5,h*5+5),g=u/20,x=f/20,v=[];for(let N=0;N<p;N++,l+=2)v.push([n[l]/20,n[l+1]/20]);let y=0;for(let N=0;N<p;N++){let G=v[N],V=v[(N+1)%p];y+=G[0]*V[1]-V[0]*G[1]}y>0&&v.reverse();let _=null;if(m){_=[];for(let N=0;N<4;N++,l+=2)_.push([n[l]/20,n[l+1]/20])}let M=v.reduce((N,G)=>N+G[0],0)/p,b=v.reduce((N,G)=>N+G[1],0)/p,E=a&&Y0(v,this.desl),A=A0[E?.sorte]??E?.sorte??zn(h,7);if(E&&(c||=new Is,E.faz(c,{P:v,D:this.desl,b:g,h:x,leve:this.leve,cara:a,rel:(N,G)=>this.t.relevo(N,G)}),E.some))continue;let S=E?.tipo||(a?a.tipo(h):0),T=!S&&d<2&&x<12&&zn(h,3)<.15,R=E?.tinta||a?.corReal(h)||(S?w0(S,zn(h,5)):T?[.52,.25,.15]:d===2?[[.62,.63,.62],[.44,.52,.6],[.72,.7,.64],[.55,.3,.22]][zn(h,5)*4|0]:pb[zn(h,5)*12|0]),C=d===0&&x>4?.55:0,I=d===1?x-.9:x,F=S>2&&a.loja(h)?2:0,z=E?.pe||1,H=(N,G,V,Q,at,$,K=g)=>{let X=G[1]-N[1],it=N[0]-G[0],lt=Math.hypot(X,it)||1,Mt=i.p.length/3,ct=(V-K)/z,Ct=(Q-K)/z,qt=at/z;i.p.push(N[0],V,N[1],G[0],V,G[1],G[0],Q,G[1],N[0],Q,N[1]),i.u.push(0,ct,qt,ct,qt,Ct,0,Ct);for(let U=0;U<4;U++)i.n.push(-X/lt,0,-it/lt),i.a.push(A+F,$,(I-(K-g))/z,qt),i.c.push(R[0],R[1],R[2]);i.i.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3)},Z=S||(T?1:d===2?2:0);for(let N=0;N<p;N++){let G=v[N],V=v[(N+1)%p],Q=Math.hypot(V[0]-G[0],V[1]-G[1]);if(Q<.15)continue;let at=(G[0]+V[0])/2,$=(G[1]+V[1])/2,K=-(V[1]-G[1])/Q,X=(V[0]-G[0])/Q,it=this.t.borda(at+K*7,$+X*7)>-2?1:0,lt=!it&&this.t.obstaculo(at+K*2.2,$+X*2.2)<.6?1:0,Mt=this.grafites.find(Ct=>Ct[0]===h&&Ct[1]===N),ct=S&&it?Math.max(g,Math.min(g+I-2.8,this.t.relevo(at+K*.6,$+X*.6))):g;if(H(G,V,g-1.5,g+I,Q,Z+it*10+(lt||Mt?20:0),ct),Mt){(this.pichos||=[]).push({A:G,d:[(V[0]-G[0])/Q,(V[1]-G[1])/Q],n:[K,X],u:Mt[2],w:Mt[3],topo:g+I});continue}if(S&&it){let Ct=0;for(;Ct<4&&this.t.borda(at+K*Ct,$+X*Ct)<-.2;)Ct+=.5;if(a.parede(h,N,G,V,ct,g+I,A,R,Ct,S,E?.letreiro),!E)for(let qt of a.muro(h,G,V,this.t,A,R))(this.muros||=[]).push(qt)}}S&&x>17&&!E&&a.topo(h,v,M,b,g+x-C,A,R);let B=(N,G,V,Q)=>{let[at,$,K]=N,X=$[0]-at[0],it=$[1]-at[1],lt=$[2]-at[2],Mt=K[0]-at[0],ct=K[1]-at[1],Ct=K[2]-at[2],qt=[it*Ct-lt*ct,lt*Mt-X*Ct,X*ct-it*Mt],U=Math.hypot(...qt)||1,te=qt[1]<0?-1:1,W=s.p.length/3;qt=qt.map(Lt=>Lt/U*te);for(let Lt of N)s.p.push(...Lt),s.n.push(...qt),s.c.push(...Q);s.u.push(0,0,d,G,0,d,G,V,d,0,V,d),te>0?s.i.push(W,W+1,W+2,W,W+2,W+3):s.i.push(W,W+2,W+1,W,W+3,W+2)};if(d&&_){let[N,G,V,Q]=_;Math.hypot(N[0]-G[0],N[1]-G[1])<Math.hypot(G[0]-V[0],G[1]-V[1])&&([N,G,V,Q]=[G,V,Q,N]);let at=Math.hypot(G[0]-N[0],G[1]-N[1]),$=Math.hypot(Q[0]-N[0],Q[1]-N[1]),K=d===1?.45:.25,X=(G[0]-N[0])/at,it=(G[1]-N[1])/at,lt=(Q[0]-N[0])/$,Mt=(Q[1]-N[1])/$,ct=d===1?.3:.13,Ct=($/2+K)*ct,qt=g+I-K*ct,U=(oe,L,w)=>[N[0]+X*oe+lt*L,w,N[1]+it*oe+Mt*L],te=U(-K,-K,qt),W=U(at+K,-K,qt),Lt=U(-K,$/2,qt+Ct),xt=U(at+K,$/2,qt+Ct),Xt=U(-K,$+K,qt),Rt=U(at+K,$+K,qt),Gt=($/2+K)*Math.hypot(1,ct),ie=d===1?Array(3).fill(.75+.4*zn(h,11)):[[.75,.77,.78],[.5,.42,.36],[.62,.66,.7]][zn(h,12)*3|0];B([te,W,xt,Lt],at,Gt,ie),B([Xt,Rt,xt,Lt],at,Gt,ie);for(let[oe,L,w]of[[N,Q,0],[G,V,1]]){let q=[(oe[0]+L[0])/2,(oe[1]+L[1])/2],nt=[X*(w?1:-1),0,it*(w?1:-1)],ot=-(L[1]-oe[1])*nt[0]+(L[0]-oe[0])*nt[2]>0,tt=[[oe,0,0],[L,0,$],[q,Ct-K*ct,$/2]],wt=i.p.length/3;for(let[ut,yt,Dt]of ot?tt:[tt[1],tt[0],tt[2]])i.p.push(ut[0],g+I+yt,ut[1]),i.n.push(...nt),i.u.push(Dt,I+yt),i.a.push(A,Z+20,0,$),i.c.push(R[0],R[1],R[2]);i.i.push(wt,wt+1,wt+2)}}else{let N=g+x-C,G=zn(h,13)*.25+.8,V=s.p.length/3;for(let Q of v)s.p.push(Q[0],N,Q[1]),s.n.push(0,1,0),s.u.push(Q[0],Q[1],d),s.c.push(G,G,G);for(let[Q,at,$]of Qs.triangulateShape(v.map(K=>new At(K[0],K[1])),[]))(v[at][1]-v[Q][1])*(v[$][0]-v[Q][0])-(v[at][0]-v[Q][0])*(v[$][1]-v[Q][1])<0?s.i.push(V+Q,V+$,V+at):s.i.push(V+Q,V+at,V+$);x<14&&v.length<12&&zn(h,21)<.5&&o.push([M,N,b,.75+zn(h,22)*.5])}}if(i.p.length&&this.poe({m:"parede",s:3,a:{position:[Float32Array.from(i.p),3],normal:[ja(i.n),4,!0],aU:[Float32Array.from(i.u),2],aA:[Float32Array.from(i.a),4],aC:[Q0(i.c),4,!0]},i:Ya(i.i,i.p.length/3)}),s.p.length&&this.poe({m:"telhado",s:3,a:{position:[Float32Array.from(s.p),3],normal:[ja(s.n),4,!0],aU:[Float32Array.from(s.u),3],aC:[Q0(s.c,1.5),4,!0]},i:Ya(s.i,s.p.length/3)}),a?.monta(this),c?.p.length&&this.poe(c.peca()),o.length){let h=new Float32Array(o.length*16);o.forEach(([u,f,d,p],m)=>h.set([p,0,0,0,0,p,0,0,0,0,p,0,u,f,d,1],m*16)),this.poe({m:"caixa-longe",g:"caixa-longe",perto:"caixa",n:o.length,mt:h,s:0,d:260,c:eg(h,1.5,2)})}}postes(){let t=Kt(this.d.postes,Int16Array),e=Kt(this.d.fios,Uint16Array),n=t.length/3,i=new Float32Array(n),s=new Float32Array(n*16);if(!n)return;for(let l=0;l<n;l++){let c=t[3*l]/20,h=t[3*l+1]/20,u=-t[3*l+2]/1e3,f=Math.cos(u),d=Math.sin(u);i[l]=this.t.relevo(c,h),s.set([f,0,-d,0,0,1,0,0,d,0,f,0,c,i[l],h,1],l*16)}this.poe({m:"poste-longe",g:"poste-longe",perto:"poste",n,mt:s,s:0,d:420,c:eg(s,3,10)});let o=[],a=[];for(let l=0;l<e.length;l+=2){let c=e[l],h=e[l+1],u=t[3*c]/20,f=t[3*c+1]/20,d=t[3*h]/20,p=t[3*h+1]/20,m=Math.hypot(d-u,p-f),g=-(p-f)/m,x=(d-u)/m;for(let[v,y,_]of[[-.8,9.1,.016],[-.1,9.1,.018],[.8,9.1,.015],[.12,6.9,.022],[.14,6.2,.026],[.1,5.9,.03],[.16,5.75,.022]])for(let M=0;M<=8;M++){let b=M/8,E=o.length/3;o.push(u+(d-u)*b+g*v,i[c]*(1-b)+i[h]*b+y-4*_*m*b*(1-b),f+(p-f)*b+x*v),M&&a.push(E-1,E)}}a.length&&this.poe({m:"fio",linha:!0,s:0,d:290,a:{position:[Float32Array.from(o),3]},i:Ya(a,o.length/3)})}arvores(){let t=Kt(this.d.arvores,Int16Array);{let a=[];for(let l=0;l<t.length;l+=4){let c=t[l]/20,h=t[l+1]/20;!this.t.naPista(c,h)&&!Lh(c+this.desl.x,h+this.desl.z)&&!this.viad?.cobre(c+this.desl.x,h+this.desl.z,1.5)&&!this.ciclo?.em(c+this.desl.x,h+this.desl.z)&&a.push(t[l],t[l+1],t[l+2],t[l+3])}t=a}let e=t.length/4,n=new Float32Array(e*4),i=new Float32Array(e*2),s=[33.27*.42,6.78*1.25,7.21*1.05],o=[1e9,1e9,1e9,-1e9,-1e9,-1e9];if(e){for(let a=0;a<e;a++){let l=t[4*a]/20,c=t[4*a+1]/20,h=fb(t[4*a+2],zn(a,31)),u=this.t.relevo(l,c)+.08,f=db(s,t[4*a+2],h)*t[4*a+3]/100*(.85+.35*zn(a,1)),d=f*.55;n.set([l,u,c,f],a*4),i.set([h,zn(a,2)*8],a*2),o[0]=Math.min(o[0],l-d),o[1]=Math.min(o[1],u),o[2]=Math.min(o[2],c-d),o[3]=Math.max(o[3],l+d),o[4]=Math.max(o[4],u+f),o[5]=Math.max(o[5],c+d)}this.poe({m:"arvore",ms:"arvore-sombra",g:"figura",n:e,s:1,c:o,ai:{iA:[n,4],iB:[i,2]}})}}ipeGigante(){let t=zi.x-this.desl.x,e=zi.z-this.desl.z;if(Math.abs(t)>this.d.lx/2||Math.abs(e)>this.d.lz/2)return;let n=this.t.altura(t,e);for(let i of J0({leve:this.leve,relevo:(s,o)=>this.t.altura(t+s,e+o)-n}))this.poe({...i,em:[t,n,e]})}danos(){let t=this.t.listaDanos,e=3,n=(e+1)**2,i=new Float32Array(t.length*n*3),s=new Float32Array(t.length*n*2),o=new Float32Array(t.length*n*2),a=[],l=0;if(t.length){for(let c of t){let h=c.tipo===0?c.r*1.28:c.r*(c.tipo===2?1:1.12),u=Math.cos(c.ang),f=Math.sin(c.ang),d=c.tipo===0?zn(c.x*91|0)*4|0:c.tipo===1?4+(zn(c.x*91|0)*3|0):7,p=l;for(let m=0;m<=e;m++)for(let g=0;g<=e;g++,l++){let x=g/e*2-1,v=m/e*2-1,y=c.x+(x*u-v*f)*h,_=c.z+(x*f+v*u)*h;i[3*l]=y,i[3*l+1]=this.t.relevo(y,_)+.012,i[3*l+2]=_,s[2*l]=(d%4+(x*.5+.5)*.992+.004)/4,s[2*l+1]=(1-(d/4|0)+(.5-v*.5)*.992+.004)/2,o[2*l]=u,o[2*l+1]=f}for(let m=0;m<e;m++)for(let g=0;g<e;g++){let x=p+m*(e+1)+g;a.push(x,x+e+1,x+1,x+1,x+e+1,x+e+2)}}this.poeChao("danos",i,a,{o:1,mapa:!0},{aU:[s,2],aT:[o,2]})}}pichacoes(){for(let{A:t,d:e,n,u:i,w:s,topo:o}of this.pichos||[]){let a=s*347/512,l=(d,p)=>[t[0]+e[0]*d+n[0]*p,t[1]+e[1]*d+n[1]*p],c=Math.max(...[-.5,0,.5].map(d=>this.t.relevo(...l(i+d*s,.5)))),h=c+Math.min(.75,(o-c-a)*.5),u=[],f=[];for(let[d,p]of[[0,0],[1,0],[1,1],[0,1]]){let[m,g]=l(i+(d-.5)*s,.03);u.push(m,h+p*a,g),f.push(d,p)}this.poe({m:"grafite",s:2,o:2,a:{position:[Float32Array.from(u),3],normal:[ja(Array(4).fill([n[0],0,n[1]]).flat()),4,!0],aU:[Float32Array.from(f),2]},i:Uint16Array.from([0,1,2,0,2,3])})}}ciclovias(){let t=this.ciclo?.geometria(this.quadra,this.t,this.desl,(s,o)=>!!this.viad?.cobre(s,o));if(!t)return;let{position:e,normal:n,aK:i}=t.attributes;this.poe({m:"ciclovia",s:2,o:2,a:{position:[e.array,3],normal:[ja(n.array,Int16Array),4,!0],aK:[i.array,4]},i:Ya(t.index.array,e.count)})}pintura(){let t=Kt(this.d.pintura,Float32Array),e=[],n=[],i=[],s=this.viad?.corte.has(this.quadra);for(let o=0;o<t.length;o+=5){let[a,l,c,h,u]=t.subarray(o,o+5),f=Math.hypot(c-a,h-l);if(f<.05||this.t.tipoPiso((a+c)/2,(l+h)/2)||s&&this.viad.furo((a+c)/2+this.desl.x,(l+h)/2+this.desl.z))continue;let d=Math.abs(u-.13)<.004?255:0,p=-(h-l)/f*u/2,m=(c-a)/f*u/2,g=Math.max(1,Math.ceil(f/2));for(let x=0;x<=g;x++){let v=x/g,y=a+(c-a)*v,_=l+(h-l)*v,M=e.length/3;for(let b of[1,-1])e.push(y+p*b,this.t.relevo(y+p*b,_+m*b)+.014,_+m*b),i.push(d,0,0,0);x<g&&n.push(M,M+2,M+1,M+1,M+2,M+3)}}if(n.length){let o=Float32Array.from(e);this.poeChao("pintura",o,tg(o,n),{o:2,mapa:!0},{aY:[Uint8Array.from(i),4,!0]})}}},eg=(r,t,e)=>{let n=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=12;i<r.length;i+=16){let s=r[i],o=r[i+1],a=r[i+2];n[0]=Math.min(n[0],s-t),n[1]=Math.min(n[1],o-.5),n[2]=Math.min(n[2],a-t),n[3]=Math.max(n[3],s+t),n[4]=Math.max(n[4],o+e),n[5]=Math.max(n[5],a+t)}return n};var mb=(r,t,e)=>Math.max(t,Math.min(e,r)),Nh=class{constructor(){this.on=!1}liga(){if(this.c){this.c.resume(),this.on=!0,this.m.gain.setTargetAtTime(.8,this.c.currentTime,.1);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.on=!0;let n=this.m=e.createGain(),i=e.createBiquadFilter(),s=e.createDynamicsCompressor();n.gain.value=.8,i.type="lowpass",i.frequency.value=1500,s.threshold.value=-12,s.knee.value=6,s.ratio.value=12,s.attack.value=.003,s.release.value=.2;let o=e.createGain();o.gain.value=1.8,n.connect(i).connect(s).connect(o).connect(e.destination);let a=this.ru=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0),c=0;for(let d=0;d<l.length;d++)c=c*.97+(Math.random()*2-1)*.03,l[d]=c*6;let h=(d,p,m)=>{let g=e.createBufferSource(),x=e.createBiquadFilter(),v=e.createGain();return g.buffer=a,g.loop=!0,x.type=d,x.frequency.value=p,x.Q.value=m,v.gain.value=0,g.connect(x).connect(v).connect(n),g.start(0,Math.random()*2),{k:x,g:v}};this.pneu=h("lowpass",110,.5),this.vento=h("lowpass",260,.3),this.derr=h("bandpass",820,4);let u=this.mg=e.createGain(),f=this.mf=e.createBiquadFilter();f.type="lowpass",f.frequency.value=220,u.gain.value=0,f.connect(u).connect(n),this.os=[[.5,"triangle",.42],[1,"sawtooth",.26],[1.5,"triangle",.14]].map(([d,p,m])=>{let g=e.createOscillator(),x=e.createGain();return g.type=p,x.gain.value=m,g.connect(x).connect(f),g.start(),[g,d]}),this.rpm=850,this.marcha=1,this.chuva=h("lowpass",620,.3),this.rua=h("lowpass",170,.6),this.lados=[-.35,.35].map(d=>{let p=e.createStereoPanner();return p.pan.value=d,p.connect(n),p})}volta(t,e){if(!this.c||!this.on)return;let n=this.c.currentTime;this.chuva.g.gain.setTargetAtTime(t*.085,n,.6),this.rua.g.gain.setTargetAtTime(Math.min(.16,e*.16),n,.3)}nota(t,e,n,i,s="triangle",o=this.m){let a=this.c,l=a.currentTime+e,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.value=t,h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.012),h.gain.setValueAtTime(i,l+n*.6),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(o),c.start(l),c.stop(l+n+.02)}toca(t){if(!(!this.c||!this.on))for(let[e,n,i]of[[[440,0,.14]],[[660,0,.14],[880,.13,.26]],[[523,0,.15],[659,.13,.15],[784,.26,.34]]][t])this.nota(e,n,i,.22)}buzina(t,e,n){if(!this.c||!this.on)return;let i=.16/(1+e/14),s=this.lados[t<0?0:1];for(let o of[0,.26])for(let a of n?[520]:[392,494])this.nota(a,o,o?.34:.16,i,"square",s)}desliga(){this.on=!1,this.m?.gain.setTargetAtTime(0,this.c.currentTime,.08)}quadro(t,e,n,i,s,o){if(!this.c||!this.on)return;let a=this.tipo==="moto",l=this.c.currentTime,c=a?[8.6,5.4,4,3.2,2.7]:[3.7,2.1,1.4,1.02,.8],h=Math.abs(t),u=m=>h/.33*9.55*c[m-1]*4.1;u(this.marcha)>(a?4700+e*2900:2500+e*1900)&&this.marcha<5?this.marcha++:this.marcha>1&&u(this.marcha)<(a?3e3+e*1300:1250+e*700)&&this.marcha--;let f=Math.max((a?1300:850)+e*900*Math.max(0,1-h/4),u(this.marcha));this.rpm+=(f-this.rpm)*Math.min(1,o*7);let d=this.rpm/(a?60:30);for(let[m,g]of this.os)m.frequency.setTargetAtTime(d*g,l,.02);this.mf.frequency.setTargetAtTime((a?260:s?150:190)+e*260,l,.05),this.mg.gain.setTargetAtTime(a?.045+e*.06:.04+e*.06,l,.05);let p=Math.min(1,h/22);this.pneu.g.gain.setTargetAtTime(p*(.03+Math.min(.1,n*.035)),l,.08),this.vento.g.gain.setTargetAtTime(Math.min(.08,(h/38)**2*(a?.2:.08)),l,.2),this.derr.g.gain.setTargetAtTime(Math.min(.2,Math.max(0,i-2.6)*.08),l,.04)}pancada(t,e=0){if(!this.c||!this.on)return;let n=this.c,i=n.currentTime,s=this.tipo==="moto",o=this.lados[e<0?0:1],a=mb(t,0,1)**1.3,l=(d,p,m,g)=>{let x=n.createOscillator(),v=n.createGain();x.frequency.setValueAtTime(d,i),x.frequency.exponentialRampToValueAtTime(p,i+g*.5),v.gain.setValueAtTime(1e-4,i),v.gain.linearRampToValueAtTime(m,i+.006),v.gain.exponentialRampToValueAtTime(1e-4,i+g),x.connect(v).connect(o),x.start(i),x.stop(i+g+.02)},c=.92+Math.random()*.16;l((s?125:98)*c,(s?58:44)*c,.12+a*.85,.16+a*.16);let h=n.createBufferSource(),u=n.createBiquadFilter(),f=n.createGain();h.buffer=this.ru,u.type="lowpass",u.frequency.value=260+a*420,f.gain.setValueAtTime(.15+a*.9,i),f.gain.exponentialRampToValueAtTime(.001,i+.05+a*.05),h.connect(u).connect(f).connect(o),h.start(i,Math.random()*2,.14),a>.35&&(l(188*c,176*c,a*.13,.2),l(307*c,296*c,a*.06,.13))}};var gb=(r,t,e)=>Math.max(t,Math.min(e,r));function sg(){let e=new Uint8Array(1048576),n=(o,a,l)=>{let c=Math.imul(o+1,374761393)+Math.imul(a+1,668265263)+Math.imul(l,982451653)|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},i=(o,a,l,c)=>{let h=Math.floor(o),u=Math.floor(a),f=o-h,d=a-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=h%l,m=(h+1)%l,g=u%l,x=(u+1)%l;return(n(p,g,c)*(1-f)+n(m,g,c)*f)*(1-d)+(n(p,x,c)*(1-f)+n(m,x,c)*f)*d};for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=a/512*64,c=o/512*64,h=i(l,c,64,1),u=(o*512+a)*4;e[u]=255*(h*.5+i(l*2,c*2,128,2)*.28+i(l*4,c*4,256,3)*.15+i(l*8,c*8,512,4)*.07),e[u+1]=255*h,e[u+3]=255}let s=new vn(e,512,512);return s.wrapS=s.wrapT=fn,s.magFilter=Ve,s.minFilter=Qn,s.generateMipmaps=!0,s.anisotropy=2,s.needsUpdate=!0,s}function rg(){let r=ne.shadowmap_pars_fragment,t=r.indexOf("shadow = (",r.indexOf("SHADOWMAP_TYPE_PCF_SOFT )")),e=r.indexOf("* ( 1.0 / 9.0 );",t);t<0||e<0||(ne.shadowmap_pars_fragment=r.slice(0,t)+"shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ), f.x ), mix( texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ), texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ), f.x ), f.y );"+r.slice(e+16))}var $a="max(vec3(0.),vec3(.626,.738,1.083)+vec3(.247,.311,.447)*nCeu.x+vec3(.247,.293,.438)*nCeu.y+vec3(.167,.205,.282)*nCeu.z)",og=`
uniform vec3 uCar; uniform vec2 uCarR; uniform vec4 uCx[6]; uniform vec3 uSolL; uniform vec4 uRd;
// sombra do ve\xEDculo calculada direto: o carro vira 6 fatias e cada pixel do ch\xE3o pergunta se alguma tapa o sol
vec2 sombraCarro(vec3 w){ vec2 d=w.xz-uCar.xz; if(dot(d,d)>36.) return vec2(1.); d=vec2(d.x*uCarR.x-d.y*uCarR.y,d.x*uCarR.y+d.y*uCarR.x); float s=1., y=w.y-uCar.y, ao=1.;
  for(int i=0;i<6;i++){ vec4 c=uCx[i]; float h=max(c.w-y,0.); vec2 q=abs(d+uSolL.xz*h-vec2(0.,c.z))-c.xy; float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.04,.05+.07*h,k)); if(i==0) ao=mix(.28,1.,smoothstep(-.35,.45,k)); }
  // rodas: a sombra nasce no ponto em que o pneu encosta no ch\xE3o; sem ela, com sol de lado o carro parecia flutuar
  for(int i=0;i<4;i++){ vec2 e=d-vec2(i<2?uRd.x:-uRd.x,(i==0||i==2)?uRd.y:-uRd.z); float h=clamp(-dot(e,uSolL.xz)/max(dot(uSolL.xz,uSolL.xz),.01),0.,.6), t=(h-.31)/.31; vec2 q=abs(e+uSolL.xz*h)-vec2(uRd.w,.31*sqrt(max(.08,1.-t*t)));
    float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.03,.03+.06*h,k)); ao*=mix(.45,1.,smoothstep(.4,1.7,length(e/vec2(uRd.w+.08,.26)))); } return vec2(s,ao); }
`,ag=r=>r.replace("#include <lights_fragment_begin>",`vec2 sCar=sombraCarro(vP);
`+ne.lights_fragment_begin.replace("getShadow( directionalShadowMap[ i ]","sCar.x*getShadow( directionalShadowMap[ i ]")).replace("#include <lights_fragment_maps>",`#if defined( RE_IndirectDiffuse )
 vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=${$a}*sCar.y;
#endif
#include <lights_fragment_maps>
 if(asp<.35){ float fr=1.-abs(dot(geometryNormal,geometryViewDir)); totalEmissiveRadiance+=vec3(.42,.55,.78)*(.07+.75*fr*fr*fr)*alfa; }`),ng={carro:[[.78,2.02,-.02,.22],[.82,2.08,-.02,.5],[.82,2.06,-.02,.78],[.78,1.55,-.22,.98],[.64,1.05,-.3,1.22],[.58,.8,-.34,1.42]],moto:[[.07,.92,0,.12],[.14,.8,0,.42],[.18,.62,-.05,.75],[.3,.3,-.05,1],[.24,.2,-.22,1.28],[.14,.15,-.14,1.58]]},ig={carro:[.733,1.16,1.468,.095],moto:[0,.66,.63,.05]},Uh=class{constructor(t){this.sol=t,this.u={uCar:{value:new O(0,-1e4,0)},uCarR:{value:new At(1,0)},uCx:{value:ng.carro.map(e=>new fe(...e))},uSolL:{value:new O},uRd:{value:new fe(...ig.carro)}}}veiculo(t){ng[t].forEach((e,n)=>this.u.uCx.value[n].set(...e)),this.u.uRd.value.set(...ig[t])}quadro(t,e){let n=t.rumo,i=Math.cos(n),s=Math.sin(n),o=1/this.sol.y,a=this.sol.x*o,l=this.sol.z*o;this.u.uCar.value.set(e.x,t.rodas.reduce((c,h)=>c+h.g,0)/t.rodas.length,e.z),this.u.uCarR.value.set(i,s),this.u.uSolL.value.set(a*i-l*s,1,a*s+l*i)}};var Fh=class{constructor(t,e,n){this.max=this.esc=t,this.min=e,this.muda=n,this.hz=60,this.pula=1,this.feito=0,this.l=[],this.cru=[],this.ult=0,this.teto=t,this.bom=0,this.qps=60,this.espera=2,this.sufoco=0,this.cpu=[],this.porCpu=!1,this.folga=0,this.voltas=0}bate(t){let e=t-this.ult;if(this.ult=t,e>250)return this.l=[],this.cru=[],this.feito=t,!0;if(e>2&&this.cru.push(e),this.cru.length>=90){let i=[...this.cru].sort((s,o)=>s-o)[9];this.hz=gb(Math.round(1e3/i/30)*30,60,240),this.cru=[]}let n=t-this.feito;return n<(this.n-.5)*1e3/this.hz?!1:(this.feito=t,this.l.push(n),this.l.length>=45&&this.avalia(),!0)}js(t){this.cpu.push(t)}get n(){return this.pula>1?Math.max(2,Math.round(this.hz/30)):Math.max(1,Math.round(this.hz/60))}avalia(){let t=1e3/this.hz*this.n,e=this.l.reduce((s,o)=>s+o,0)/this.l.length,n=this.l.filter(s=>s>t*1.35).length/this.l.length,i=this.cpu.length?[...this.cpu].sort((s,o)=>s-o)[this.cpu.length>>1]/t:0;if(this.l=[],this.cpu=[],this.qps=1e3/e,!(this.espera-- >0)){if(this.pula===2&&this.porCpu&&this.voltas<2)if(n<.05&&i>0&&i<.38){if(++this.folga>=6){this.pula=1,this.porCpu=!1,this.folga=0,this.voltas++,this.espera=2;return}}else this.folga=0;n>.18?(this.bom=0,i<.8&&this.esc>this.min+.01?(this.teto=this.esc*.97,this.troca(Math.max(this.min,this.esc*(n>.5?.78:.88)))):this.pula===1?(this.pula=2,this.porCpu=i>=.8,this.teto=this.max,this.espera=2):++this.sufoco===4&&this.socorro?.()):(this.sufoco=0,++this.bom>12&&this.esc<Math.min(this.max,this.teto)-.02?(this.bom=0,this.troca(Math.min(this.max,this.teto,this.esc*1.08))):this.bom>60&&(this.teto=this.max,this.bom=0))}}troca(t){this.esc=t,this.espera=1,this.muda(t)}},cg=(r,t=8)=>t<=3||/Adreno[^0-9]*([1-5]\d\d|60\d|61[0-3])\b|Mali-(4\d\d|T\d+|G3\d|G5[0-27])\b|PowerVR.*(GE|SGX|G6)/i.test(r||""),lg=r=>/Intel|Radeon\(TM\) Graphics|Radeon Graphics|Vega \d+ Graphics|GeForce (MX|GT) ?\d|SwiftShader|llvmpipe|Basic Render/i.test(r||"")&&!/\bArc\b/i.test(r||"");var Za=(r,t,e)=>Math.max(t,Math.min(e,r));var Ka=class{constructor(t,e,n,i){this.w=t*2*Math.PI,this.z=e,this.k=n,this.max=i,this.x=this.v=0}passo(t,e){this.v+=(t*this.k-this.w*this.w*this.x-2*this.z*this.w*this.v)*e,this.x=Za(this.x+this.v*e,-this.max,this.max)}},Oh=class{constructor(){this.forca=1,this.limpa()}limpa(){this.sobe=new Ka(5.5,.22,10,.07),this.cabeceia=new Ka(7.5,.2,7,.035),this.rola=new Ka(6.2,.2,9,.035)}passo(t,e,n){let i=this.forca;this.sobe.passo(-t*i,n),this.cabeceia.passo(t*i,n),this.rola.passo(e*4*i,n)}},zh=class{constructor(){this.limpa()}limpa(){this.media=.3,this.antes=0,this.espera=.5,this.lado=0}passo(t,e){let n=(t.C.massa/t.rodas.length+t.C.roda)*9.81,i=0,s=0;for(let l of t.rodas){let c=Math.abs(l.carga-n)/n;c>i&&(i=c,s=l.s)}this.media+=(i-this.media)*Math.min(1,e/1.2),this.espera-=e;let o=i<this.antes&&this.antes>Math.max(.5,this.media*1.9)&&this.espera<=0,a=this.antes;return this.antes=i,o?(this.espera=.13,this.lado=s,Za((a-.35)/1.5,.08,1)):0}},Bh=class{constructor(){this.t=0,this.golpe=0}bate(t){this.golpe=Math.max(this.golpe,t)}quadro(t,e,n,i){if(this.t-=i,this.t>0)return;this.t=.09;let s=this.golpe,o=e?Za((t-.25)*.28,0,.6):0;if(this.golpe=0,s+o<.04)return;navigator.getGamepads?.()[0]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:110,strongMagnitude:Za(s*1.1+o*.4,0,1),weakMagnitude:Za(o+s*.4,0,1)})?.catch?.(()=>{}),n&&navigator.vibrate?.(Math.round(s>.1?18+s*60:o*30))}};var xb=(r,t)=>async e=>{let n=await fetch(r+e,{signal:AbortSignal.timeout?.(25e3)});if(!n.ok)throw new Error(e+" "+n.status);let i=await n.blob();return t(i.size),i},kh=class{constructor(t,e,n,i,s=Math.max(1,Math.min(2,(navigator.hardwareConcurrency||2)-1))){Object.assign(this,{base:e,conta:n,aqui:i}),this.espera=new Map,this.vez=0,this.l=[];try{for(let o=0;o<s;o++){let a=new Worker("operario.js");a.onmessage=l=>this.chega(l.data),a.onerror=l=>{l.preventDefault(),this.desiste(l.message)},a.postMessage({inicio:{...t,base:new URL(e||".",location.href).href}}),this.l.push(a)}}catch(o){this.desiste(o.message)}}chega(t){if(t.bytes)return this.conta(t.bytes);if(t.quebrou)return this.desiste(t.quebrou);let e=this.espera.get(t.k);e&&(this.espera.delete(t.k),t.r?e.ok(t.r):e.erro(new Error(t.erro)))}faz(t){return this.so?this.so.faz(t,xb(this.base,this.conta)):new Promise((e,n)=>{this.espera.set(t,{ok:e,erro:n}),this.l[this.vez++%this.l.length].postMessage({k:t})})}desiste(t){if(this.so)return;console.warn("sem segundo plano:",t);for(let n of this.l)n.terminate();this.l=[],this.so=this.aqui();let e=[...this.espera];this.espera.clear();for(let[n,i]of e)this.faz(n).then(i.ok,i.erro)}};var vb=Ki.prototype.intersectsObject;Ki.prototype.intersectsObject=function(r){return r.caixa?this.intersectsBox(r.caixa):vb.call(this,r)};var ug=function(){this.array=null},Hh=([r,t,e=!1],n=se)=>new n(r,t,e).onUpload(ug),fg=r=>[...Object.values(r.a||{}),...Object.values(r.ai||{})].reduce((t,[e])=>t+e.byteLength,(r.i?.byteLength||0)+(r.mt?.byteLength||0)+(r.cr?.byteLength||0)),hg=(r,t)=>(t.index=r.index,Object.assign(t.attributes,r.attributes),t.molde=r,t);function dg(r,t,e){let n=t.pega(r.m),i,s;if(r.mt)i=hg(t.molde(r.g),new Jt),s=new pn(i,n,0),s.instanceMatrix=new sn(r.mt,16),s.count=r.n,r.perto||s.instanceMatrix.onUpload(ug),r.cr&&(s.instanceColor=Hh([r.cr,r.cr.length/r.n,r.cr instanceof Uint8Array],sn));else{if(r.ai){i=hg(t.molde(r.g),new ro);for(let m in r.ai)i.setAttribute(m,Hh(r.ai[m],sn));i.instanceCount=r.n}else{i=r.mapa?new ro:new Jt;for(let m in r.a)i.setAttribute(m,Hh(r.a[m]));r.i&&i.setIndex(Hh([r.i,1])),r.mapa&&(i.instanceCount=1,i.setAttribute("aCam",new sn(new Float32Array([e.camada]),1)))}s=new(r.linha?xi:re)(i,n)}let[o,a,l]=r.em||[0,0,0],c=r.c,h=e.x+o,u=e.y+a,f=e.z+l,d=new Ze(new O(c[0],c[1],c[2]),new O(c[3],c[4],c[5])),p=d.getBoundingSphere(new dn);return s.isInstancedMesh?(s.boundingBox=d,s.boundingSphere=p):(i.boundingBox=d,i.boundingSphere=p),s.position.set(h,u,f),s.updateMatrix(),s.matrixWorld.copy(s.matrix),s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1,s.caixa=new Ze(new O(c[0]+h,c[1]+u,c[2]+f),new O(c[3]+h,c[4]+u,c[5]+f)),s.castShadow=!!(r.s&1),s.receiveShadow=!!(r.s&2),s.renderOrder=r.o||0,r.ms&&(s.customDepthMaterial=t.pega(r.ms)),s.peca=r.m,s.frustumCulled=!1,s.onAfterRender=()=>{s.frustumCulled=!0,s.onAfterRender=_b},s}var _b=()=>{};function pg(r){let t=r.geometry;if(r.removeFromParent(),r.isInstancedMesh&&r.dispose(),t.molde){for(let e in t.molde.attributes)delete t.attributes[e];t.index=null}t.dispose()}var mg=(r,t,e)=>Math.hypot(Math.max(r.min.x-t,t-r.max.x,0),Math.max(r.min.z-e,e-r.max.z,0)),Ja=class{constructor(t,e,n,i=480){this.nome=e;let s=this.malha=new pn(t.molde(e),t.pega(e),i);s.count=0,s.frustumCulled=!1,s.castShadow=n,s.receiveShadow=!0,s.matrixAutoUpdate=!1}junta(t,e,n,i){let s=this.malha,o=s.instanceMatrix.array,a=Math.round(e),l=Math.round(n),c=o.length/16,h=0;for(let u of t){let f=u.rep?.[this.nome];if(!(!f||Math.abs(u.x-e)>i+250||Math.abs(u.z-n)>i+250))for(let d=0;d<f.length&&h<c;d+=16){let p=f[d+12]+u.x-e,m=f[d+14]+u.z-n;if(p*p+m*m>=i*i)continue;let g=h++*16;for(let x=0;x<16;x++)o[g+x]=f[d+x];o[g+12]+=u.x-a,o[g+13]+=u.y,o[g+14]+=u.z-l}}s.count=h,s.visible=h>0,s.position.set(a,0,l),s.updateMatrix(),s.matrixWorld.copy(s.matrix),s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,h*16),s.instanceMatrix.needsUpdate=!0}};var{PI:_g}=Math,gg=(r,t,e,n)=>{let i=r.attributes.position.count,s=new Tt(t),o=new Float32Array(i*3),a=new Float32Array(i*2);for(let l=0;l<i;l++)o.set([s.r,s.g,s.b],l*3),a.set([e,n],l*2);return r.setAttribute("color",new se(o,3)),r.setAttribute("aRM",new se(a,2)),r.deleteAttribute("uv"),r},xg=(r,t)=>ei([gg(ei([new Ne(.1,.17,10,r,1,!t).translate(0,4.6,0),new nn(.1,.12,1.9).translate(0,8.9,0),...t?[-.8,-.1,.8].map(e=>new Ne(.04,.05,.18,6).translate(0,9.05,e)):[]]),9407364,.95,0),gg(ei([new Ne(.035,.04,2.5,t?6:3,1,!t).rotateZ(-_g/2+.22).translate(1.25,7.75,0),new nn(.62,.09,.24).translate(2.6,8.05,0)]),10133668,.5,.4)]),vg=(r,t)=>ei([new Ne(.72,.6,.85,r,1,t).translate(0,.75,0),new Ne(t?.01:.2,.76,.16,r,1,t).translate(0,1.25,0),new nn(1.5,.35,1.5).translate(0,.17,0)]);function yb(){let r=[[[0,0,1],[1,0,1],[1,1,1],[0,1,1],[0,0,1]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,-1,0]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0],[-1,0,0]],[[1,0,0],[1,1,0],[1,1,1],[1,0,1],[1,0,0]]],t=new Jt;return t.setAttribute("position",new ee(r.flatMap(e=>e.slice(0,4).flat()),3)),t.setAttribute("normal",new ee(r.flatMap(e=>Array(4).fill(e[4]).flat()),3)),t.setIndex(r.flatMap((e,n)=>[0,1,2,0,2,3].map(i=>n*4+i))),t}var yg={poste:()=>xg(8,!0),"poste-longe":()=>xg(5,!1),caixa:()=>vg(14,!1),"caixa-longe":()=>vg(7,!0),caixote:yb,palmeira:$0,figura:()=>new Dn(1,1).translate(0,.5,0),cartao:()=>new Dn(1,1),petala:()=>new Zs(.07,5).rotateX(-_g/2)};var Mg=2,Vh=class{constructor(t,e){this.Q=new Map,this.celulas=new Set;for(let[n,i,s,o,a,l]of t.l){let c=Kt(s,Int16Array),h=c.length/2,u=Array.from({length:h},(p,m)=>[n+c[2*m]/20,i+c[2*m+1]/20]),f=u.map((p,m)=>{let g=u[Math.max(0,m-1)],x=u[Math.min(h-1,m+1)],v=x[0]-g[0],y=x[1]-g[1],_=Math.hypot(v,y)||1;return[y/_,-v/_]}),d=0;for(let p=0;p+1<h;p++){let m=u[p],g=u[p+1],x=Math.hypot(g[0]-m[0],g[1]-m[1]);if(x<.05)continue;let v=e((m[0]+g[0])/2,(m[1]+g[1])/2).join("_");(this.Q.get(v)||this.Q.set(v,[]).get(v)).push({a:m,c:g,na:f[p],nc:f[p+1],s:d,L:x,larg:o,dupla:a,tachao:l}),d+=x;for(let y=0;y<1;y+=1/Math.ceil(x))for(let _ of[-o/2,0,o/2])this.celulas.add(this.chave(m[0]+(g[0]-m[0])*y+f[p][0]*_,m[1]+(g[1]-m[1])*y+f[p][1]*_))}}}chave(t,e){return(Math.floor(t/Mg)+2e4)*5e4+Math.floor(e/Mg)+2e4}em(t,e){return this.celulas.has(this.chave(t,e))}geometria(t,e,n,i=()=>!1){let s=this.Q.get(t);if(!s)return null;let o=[],a=[],l=[],c=(u,f)=>{let d=e.borda(u,f);return e.relevo(u,f)+(d<.08?Ha*Math.min(1,(.08-d)/.16):0)+.035};for(let u of s){if(i((u.a[0]+u.c[0])/2,(u.a[1]+u.c[1])/2))continue;let f=o.length/3,d=Math.max(1,Math.ceil(u.L/1.6)),p=3;for(let m=0;m<=d;m++)for(let g=0;g<=p;g++){let x=m/d,v=(g/p-.5)*u.larg,y=u.na[0]+(u.nc[0]-u.na[0])*x,_=u.na[1]+(u.nc[1]-u.na[1])*x,M=u.a[0]+(u.c[0]-u.a[0])*x+y*v-n.x,b=u.a[1]+(u.c[1]-u.a[1])*x+_*v-n.z;o.push(M,c(M,b),b),a.push(u.s+u.L*x,v,u.larg,u.dupla+2*u.tachao)}for(let m=0;m<d;m++)for(let g=0;g<p;g++){let x=f+m*(p+1)+g,v=x+p+1;l.push(x,x+1,v,v,x+1,v+1)}}if(!l.length)return null;for(let u=0;u<l.length;u+=3){let[f,d,p]=[l[u]*3,l[u+1]*3,l[u+2]*3];(o[d+2]-o[f+2])*(o[p]-o[f])-(o[d]-o[f])*(o[p+2]-o[f+2])<0&&([l[u+1],l[u+2]]=[l[u+2],l[u+1]])}let h=new Jt;return h.setAttribute("position",new ee(o,3)),h.setAttribute("aK",new ee(a,4)),h.setIndex(l),h.computeVertexNormals(),h}},bg=`
  vec2 p=vP.xz; float u=vK.y, w=vK.z*.5, d=w-abs(u), aa=fwidth(u)+.005, gasto=fbm(p*2.1); cor=vec3(.43,.085,.06)*(.72+.5*fbm(p*.5+9.)); cor=mix(cor,vec3(.20),smoothstep(.62,.78,gasto)*.55);
  cor=mix(cor,vec3(.74,.74,.71)*(.75+.3*gasto),smoothstep(.04-aa,.04,d)*smoothstep(.15+aa,.15,d));
  if(mod(vK.w,2.)>.5) cor=mix(cor,vec3(.80,.58,.14),smoothstep(.05+aa,.05,abs(u))*step(mod(vK.x,3.),1.5)); if(vK.w>1.5) cor=mix(cor,vec3(.95,.70,.08),step(d,.17)*step(mod(vK.x,2.),.22)); asp=.8;`;var Gh={dia:"Dia",noite:"Noite",chuva:"Chuva",temporal:"Noite de chuva"},Qa={value:0},kd={value:0},wo={value:new Tt(1,1,1)},Mb=.72,bb={dia:{},noite:{sol:[10335456,1.5],amb:.85,ceu:659746,fog:[1054762,1.15],leve:[.21,.24,.33],arv:[.1,.12,.18]},chuva:{sol:[14673646,1.5],amb:1.75,ceu:9147806,fog:[9147806,1.7],leve:[.52,.54,.55],arv:[.42,.46,.5]},temporal:{sol:[10335456,.8],amb:.7,ceu:790553,fog:[1053983,1.7],leve:[.17,.195,.26],arv:[.08,.09,.125]}},To={janela:"cor=mix(cor,j.rgb,j.a);",rua:"float sarj=",ceuLeve:"irradiance+=max(vec3(0.)",reflexo:"totalEmissiveRadiance+=vec3(.42,.55,.78)"};function Sg(r){let t=r.replace("#include <common>",`#include <common>
uniform float uNoite,uMolhado; uniform vec3 uCeuK;`);return t.includes(To.janela)&&(t=t.replace(To.janela,To.janela+" if(uNoite>.01&&jn.b<.4&&j.a>.5){ float ac=h21(vec2(s*61.+cx*7.3,andar*3.1+vA.w)); if(ac<(andar<.5?.16:.34)){ vec3 tom=mix(vec3(1.,.62,.28),vec3(.80,.90,1.),step(.26,ac)); totalEmissiveRadiance+=tom*(.22+.5*dot(j.rgb,vec3(.333)))*uNoite*(.5+1.4*ac); } }")),t.includes(To.rua)&&(t=t.replace(" diffuseColor.rgb=cor;",` if(uMolhado>.01){ float poca=smoothstep(.52,.70,fbm(vP.xz*.13+17.)); cor*=1.-uMolhado*(.30+.22*poca); rel*=1.-uMolhado*.75*poca; asp=mix(asp,mix(.42,.10,poca),uMolhado); }
 diffuseColor.rgb=cor;`)),t.replace(To.ceuLeve,"irradiance+=uCeuK*max(vec3(0.)").replace(To.reflexo,"totalEmissiveRadiance+=uCeuK*vec3(.42,.55,.78)")}var Wh=class{constructor(t){Object.assign(this,t);let e=t.cena;this.modo="dia",this.padrao={sol:t.sol.color.getHex(),forca:t.sol.intensity,amb:e.environmentIntensity,ceu:e.background,fog:e.fog.color.getHex(),dens:e.fog.density},this.t=9,this.postes=new Map;let n=t.leve?500:1400,i=new Float32Array(n*6),s=new Float32Array(n*2);for(let a=0;a<n;a++){let l=Math.random(),c=Math.random(),h=Math.random();i.set([l,c,h,l,c,h],6*a),s[2*a+1]=1}let o=new Jt;o.setAttribute("position",new se(i,3)),o.setAttribute("aP",new se(s,1)),this.uC={uT:{value:0},uCam:{value:new O},uCor:{value:new Tt}},this.gotas=new xi(o,new me({transparent:!0,depthWrite:!1,uniforms:this.uC,vertexShader:"attribute float aP; uniform float uT; uniform vec3 uCam; varying float a; void main(){ vec3 L=vec3(30.,18.,30.); vec3 v=position*L; v.y-=uT*13.; v.x+=uT*1.2; v=mod(v-uCam+L*.5,L)-L*.5+uCam; v.y+=aP*.5; v.x-=aP*.05; a=aP*.35+.08; a*=smoothstep(1.,4.,distance(v,uCam)); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }",fragmentShader:"uniform vec3 uCor; varying float a; void main(){ gl_FragColor=vec4(uCor,a); }"})),this.gotas.frustumCulled=!1,this.gotas.visible=!1,e.add(this.gotas),this.matLuz=new me({transparent:!0,depthWrite:!1,blending:si,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uF:{value:0}},vertexShader:"attribute vec2 aQ; varying vec2 q; varying float d; void main(){ q=aQ; vec4 v=modelViewMatrix*vec4(position,1.); d=-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 q; varying float d; uniform float uF; void main(){ float r=length(q), a=pow(max(0.,1.-r),2.)*uF*smoothstep(260.,120.,d); gl_FragColor=vec4(vec3(1.,.66,.34)*a,1.); }"}),this.matBola=new ys({color:16763024,size:1.6,transparent:!0,depthWrite:!1,blending:si,map:Sb(),fog:!0})}get noite(){return this.modo==="noite"||this.modo==="temporal"}get chove(){return this.modo==="chuva"||this.modo==="temporal"}get piso(){return this.chove?Mb:1}proximo(){let t=Object.keys(Gh);return t[(t.indexOf(this.modo)+1)%t.length]}muda(t){Gh[t]||(t="dia"),this.modo=t;let e=bb[t],n=this.padrao,i=this.cena;this.sol.color.setHex(e.sol?.[0]??n.sol),this.sol.intensity=e.sol?.[1]??n.forca,this.sol.shadow.intensity=this.noite?.35:1,i.environmentIntensity=e.amb??n.amb,i.background=e.ceu===void 0?n.ceu:new Tt(e.ceu),i.fog.color.setHex(e.fog?.[0]??n.fog),i.fog.density=n.dens*(e.fog?.[1]??1),Qa.value=this.noite?1:0,kd.value=this.chove?1:0,wo.value.setRGB(...e.leve||[1,1,1]);{let s=this.cidade.M.pega("arvore").uniforms,o=e.arv||[1,1,1];s.uLuz.value.setRGB(2*o[0],1.86*o[1],1.6*o[2]),s.uAmb.value.setRGB(.775*o[0],.9*o[1],1.1*o[2])}this.gotas.visible=this.chove,this.uC.uCor.value.setRGB(...this.noite?[.45,.48,.55]:[.8,.84,.88]),this.matLuz.uniforms.uF.value=this.leve?.5:1.1,this.t=9,this.farois(),this.ajeita()}farois(){if(!this.luz){let t=this.luz=new tr(16773328,0,90,.55,.7,1.6);t.castShadow=!1,this.cena.add(t,t.target)}this.luz.intensity=this.noite?900:0}ajeita(){let t=new Set(this.noite?[...this.cidade.Q.values()].filter(n=>n.pronto):[]);for(let[n,i]of this.postes)if(!t.has(n)){for(let s of i.children)s.geometry.dispose();i.removeFromParent(),this.postes.delete(n)}let e=0;for(let n of t)if(!this.postes.has(n)&&(this.postes.set(n,this.acende(n)),++e===4)){this.t=9;break}}acende(t){let{P:e,U:n,I:i,B:s}=t.luzes,o=new Qt;if(!s.length)return o;let a=new Jt;a.setAttribute("position",new se(e,3)),a.setAttribute("aQ",new se(n,2)),a.setIndex(new se(i,1));let l=new Jt;l.setAttribute("position",new se(s,3));let c=new re(a,this.matLuz);return c.renderOrder=3,o.add(c,new Ms(l,this.matBola)),o.position.set(t.x,t.y,t.z),o.updateMatrix(),o.matrixAutoUpdate=!1,o.updateMatrixWorld(!0),this.cena.add(o),o}amostra(){let t=new Jt,e=new Qt,n=this.gotas.visible;e.add(new re(t,this.matLuz),new Ms(t,this.matBola));for(let i of e.children)i.frustumCulled=!1;return this.cena.add(e),this.gotas.visible=!0,()=>{this.gotas.visible=n,e.removeFromParent(),t.dispose()}}quadro(t,e,n){if(n.farol=this.noite,this.chove&&(this.uC.uT.value=(this.uC.uT.value+t)%3600,this.uC.uCam.value.copy(e.position)),this.luz){let i=Math.sin(n.rumo),s=Math.cos(n.rumo),o=n.M,a=n.C.frente;this.luz.position.set(n.p[0]+i*a,n.p[1]+.25,n.p[2]+s*a),this.luz.target.position.set(n.p[0]+o[2]*22,n.p[1]+o[5]*22-.9,n.p[2]+o[8]*22),this.luz.target.updateMatrixWorld()}(this.t+=t)>.5&&(this.t=0,this.ajeita())}};function Sb(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Jn(r)}var Eb=`
uniform float uCores;
uniform sampler2D uRuido;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ return texture2D(uRuido,p/64.).g; }
float fbm(vec2 p){ return texture2D(uRuido,p/64.).r; }
vec3 corTremor(float r){ vec3 a=vec3(.008,.366,.069),b=vec3(.366,.791,.036),c=vec3(.913,.342,.003),d=vec3(.863,.058,.058),e=vec3(.871,.018,.328);
  return r<.5?mix(a,b,smoothstep(.36,.46,r)):r<.72?mix(b,c,smoothstep(.55,.66,r)):r<.97?mix(c,d,smoothstep(.80,.90,r)):mix(d,e,smoothstep(1.05,1.15,r)); }
// textura sem repeti\xE7\xE3o vis\xEDvel: mistura duas amostras com escala e \xE2ngulo diferentes
vec4 tx(sampler2D t, vec2 p){ vec4 a=texture2D(t,p), b=texture2D(t,mat2(.8,.6,-.6,.8)*p*.37+.31); return mix(a,b,smoothstep(.35,.65,vn(p*.9))*.75); }
`,Tb=`
uniform sampler2DArray uMapa; flat varying vec3 vQd;
vec3 mapa(vec2 p){ vec3 t=texture(uMapa,vec3((p-vQd.xy+250.)/500.,vQd.z)).rgb*255.; return vec3((t.r-128.)/16.,t.g/100.,t.b/16.); }
// m\xE9dia s\xF3 dos vizinhos que t\xEAm medi\xE7\xE3o, para a borda n\xE3o inventar um valor mais baixo
float medido(vec2 p){ vec2 q=p-vQd.xy+249.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); float s=0.,w=0.; for(int a=0;a<2;a++) for(int b=0;b<2;b++){ float v=texelFetch(uMapa,ivec3(i+ivec2(a,b),int(vQd.z)),0).g*2.55, k=(a==0?1.-f.x:f.x)*(b==0?1.-f.y:f.y)+.001; if(v>.05){ s+=v*k; w+=k; } } return w>.0?s/w:0.; }
float tipoPiso(vec2 p){ return floor(texelFetch(uMapa,ivec3(ivec2(clamp((p-vQd.xy+250.)*.5,0.,249.))*2,int(vQd.z)),0).a*255.+.5); }   // um valor a cada 2 m
`,Hd=(r,t)=>Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:r.tex[n]}])),Vd=(r,t)=>(r.onBeforeCompile=e=>{e.uniforms.uCeuK=wo,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCeuK;`).replace("#include <lights_fragment_maps>",`{ vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=uCeuK*${$a}; }
#include <lights_fragment_maps>`),t?.(e)},r),Eg=(r,t,e)=>{let n=r.onBeforeCompile;return r.onBeforeCompile=i=>{n.call(r,i),i.uniforms.uPerto=t.perto,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uPerto;`).replace("#include <project_vertex>",`#include <project_vertex>
 float dP=distance((modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xz,uPerto.xy); if(dP<uPerto.z||dP>${(t.leve?e:e*1.8).toFixed(1)}) gl_Position=vec4(0.,0.,-2.,1.);`)},r},tc={rua:r=>r.material(`
      vec2 p=vP.xz; vec3 m=mapa(p); m.y=medido(p); float r=m.y<.05?.46:m.y; float dist=length(vViewPosition);
      float ruim=smoothstep(.45,1.05,r+(fbm(p*.11)-.5)*.5); float gr=fbm(p*.35+40.);
      vec4 a=tx(tA,p*.28), b=tx(tB,p*.24); vec3 an=tx(tAn,p*.28).rgb, bn=tx(tBn,p*.24).rgb; float k=smoothstep(.15,.85,ruim*.95+(a.r-.5)*.5);
      cor=mix(a.rgb*vec3(.50,.50,.505),b.rgb*vec3(.98,.97,.97),k); vec3 n3=mix(an,bn,k); rel=(n3.rg-.5)*vec2(1.6,-1.6)*mix(.8,1.7,ruim)*(1.-smoothstep(30.,120.,dist)*.7); asp=mix(.82,.94,n3.b);
      cor*=.80+.42*gr; cor*=mix(1.,.80,smoothstep(.55,.2,fbm(p*.06)));
      float ps=tipoPiso(p+(vec2(vn(p*.5),vn(p*.5+30.))-.5)*1.6); float lg=1.-smoothstep(.15,.6,fwidth(p.x*5.)+fwidth(p.y*5.));
      if(ps>.5&&ps<1.5){ vec2 q=p*7.5, c0=floor(q); float d1=9., d2=9., id=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++){ vec2 c=c0+vec2(i,j); float h=h21(mod(c,512.)+3.), h2=h21(mod(c,512.)+71.); vec2 w=c+.5+(vec2(h,h2)-.5)*.75-q; float d=dot(w,w); if(d<d1){ d2=d1; d1=d; id=h; } else if(d<d2) d2=d; }   // p\xE9 de moleque
        float jt=smoothstep(.02,.16,sqrt(d2)-sqrt(d1)); cor=mix(vec3(.17,.16,.145)*(.75+.3*gr),mix(vec3(.075,.06,.045),vec3(.21,.20,.185)*(.6+.75*id),jt),lg); rel*=.3+1.2*jt*lg; asp=.85; }
      else if(ps>1.5&&ps<2.5){ vec2 q=abs(fract(p/vec2(3.4))-.5); cor=vec3(.46,.45,.43)*(.65+.55*gr)*(.85+.3*a.r); cor*=1.-.35*smoothstep(.485,.496,max(q.x,q.y)); asp=.92; rel*=.5; }
      else if(ps>2.5&&ps<3.5){ cor=mix(vec3(.40,.22,.12),vec3(.52,.34,.21),fbm(p*.22))*(.6+.7*b.r+.25*gr); rel*=1.5; asp=.97; }
      else if(ps>3.5){ vec2 q=p*vec2(5.,9.); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float jt=1.-smoothstep(.40,.48,max(f.x,f.y)); cor=mix(vec3(.36,.35,.34),vec3(.42,.41,.40)*(.75+.35*h21(mod(floor(q),512.)))*(.6+.4*jt),lg)*(.75+.4*gr); rel*=.4; }
      float sarj=smoothstep(.9,.05,m.x); cor=mix(cor,vec3(.16,.135,.10)*(.6+.8*a.r),sarj*.55*smoothstep(.25,.75,fbm(p*.5+9.)));   // terra e folha na sarjeta
      float tr=smoothstep(.6,.8,fbm(p*vec2(1.7)+80.))*.16; cor*=1.-tr; // \xF3leo
      if(uCores>.001){ vec3 c=m.y<.05?vec3(.10,.11,.14):corTremor(m.y); float on=.75+.25*sin(p.x*1.2+p.y*1.2); cor=mix(cor,c*(m.y<.05?on:1.)*.9,uCores*.82); rel*=1.-uCores*.4; }
    `,{mapa:!0,uniforms:Hd(r,{tA:"asfalto",tAn:"asfalto_n",tB:"rachado",tBn:"rachado_n"}),decl:"uniform sampler2D tA,tAn,tB,tBn;"}),bloco:r=>r.material(`
      vec2 p=vP.xz; vec3 m=mapa(p); float d=-m.x, ob=m.z; float gr=fbm(p*.3+11.);
      vec4 c=texture2D(tC,p*.42); vec3 cn=texture2D(tCn,p*.42).rgb; vec4 g=tx(tG,p*.33); vec3 gn=tx(tGn,p*.33).rgb;
      vec3 grama=g.rgb*vec3(.43,.66,.30)*(.65+.8*fbm(p*.09)); vec3 terra=vec3(.30,.185,.11)*(.6+.8*g.r); grama=mix(grama,terra,smoothstep(.52,.72,fbm(p*.16+31.)+.10*(g.g-.5)));
      float calc=smoothstep(2.7,2.45,d)*smoothstep(13.5,11.,ob); float piso=smoothstep(7.5,4.5,ob+(gr-.5)*5.); float duro=max(calc,piso);
      vec3 cc=c.rgb*vec3(.92,.94,.96)*(.62+.6*gr); cc=mix(cc,vec3(.36,.34,.31)*(.55+.7*gr),piso*(1.-calc)*.75); cor=mix(grama,cc,duro);
      float mato=smoothstep(.62,.70,fbm(p*1.3+5.))*calc*smoothstep(.7,.2,abs(d-2.4)); cor=mix(cor,grama,mato*.8);
      rel=mix((gn.rg-.5)*vec2(2.4,-2.4),(cn.rg-.5)*vec2(1.2,-1.2),duro); asp=mix(.97,cn.b*.9+.08,duro);
    `,{mapa:!0,uniforms:Hd(r,{tC:"calcada",tCn:"calcada_n",tG:"grama",tGn:"grama_n"}),decl:"uniform sampler2D tC,tCn,tG,tGn;"}),conc:(r,t,e)=>r.material(`
      vec2 u=abs(vNw.y)>.6?vP.xz:vec2(abs(vNw.x)>abs(vNw.z)?vP.z:vP.x,vP.y); vec4 c=tx(tC,u*${e}); cor=c.rgb*${t}; float s=fbm(vec2(u.x*.8,u.y*.15)); cor*=.6+.75*s; asp=.92; relN=vec3(0.,(texture2D(tCn,u*${e}).g-.5)*.8,0.);
    `,{uniforms:Hd(r,{tC:"concreto",tCn:"concreto_n"}),decl:"uniform sampler2D tC,tCn;",flatShading:!1,side:ge}),agua:r=>r.material("vec2 p=vP.xz; float t=uTempo; cor=vec3(.085,.075,.045); vec2 q=p*1.3+vec2(t*.15,-t*.5); rel=vec2(fbm(q)-fbm(q+vec2(.12,0.)),fbm(q)-fbm(q+vec2(0.,.12)))*1.4; asp=.10;",{brilha:!0,decl:"uniform float uTempo;"}),parede:r=>{let t=r.tex;return r.material(`
      float tp=mod(vA.y,10.), rua=step(10.,mod(vA.y,20.)), cego=step(20.,vA.y); vec2 u=vU; float loja=step(2.,vA.x), s=vA.x-loja*2.; vec3 tinta=vC; vec4 rb=texture2D(tR,u*.35); vec3 rn=texture2D(tRn,u*.35).rgb; vec3 t3=normalize(vec3(-vNw.z,0.,vNw.x));
      cor=tinta*(rb.rgb*1.45); asp=.9; vec2 nr=(rn.rg-.5)*.9;
      if(tp>.5&&tp<1.5){ vec2 q=u/vec2(.30,.20); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q); float jt=smoothstep(.0,.05,f.x)*smoothstep(.0,.08,f.y)*smoothstep(1.,.95,f.x)*smoothstep(1.,.92,f.y); cor=mix(vec3(.40,.37,.33),tinta*(.80+.30*h21(floor(q)+s*91.)),jt); nr=vec2(0.); }
      if(tp>1.5&&tp<2.5){ vec3 mt=texture2D(tMn,u*.5).rgb; if(u.y>2.2){ cor=tinta*(.75+.25*fbm(u*.6)); nr=(mt.rg-.5)*1.8; asp=.55; } }
      if(tp>3.5&&tp<6.5&&h21(vec2(s*71.,1.))<.6){ vec2 q=u/.11, f2=abs(fract(q)-.5); float lg=1.-smoothstep(.02,.10,fwidth(q.x)+fwidth(q.y)-.25); cor=tinta*(.92+.16*(h21(floor(q)+s*31.)-.5)*lg); cor*=1.-.22*smoothstep(.40,.47,max(f2.x,f2.y))*lg; nr=vec2(0.); asp=.45; }   // pastilha
      if(tp>4.5&&tp<6.5&&u.y>3.&&u.y<vA.z){ float lj2=fract(u.y/3.); cor*=mix(1.,h21(vec2(s*41.,3.))<.5?.80:1.12,step(.9,lj2)+step(lj2,.04)); }   // faixa da laje
      float andar=floor(u.y/3.), nc=floor((vA.w-.5)/3.), mg=(vA.w-nc*3.)*.5, cx=floor((u.x-mg)/3.); vec2 f=vec2(fract((u.x-mg)/3.),fract(u.y/3.));
      if(u.y>0.&&nc>.5&&cx>=0.&&cx<nc&&(andar+1.)*3.<=vA.z+.75&&cego<.5&&!(tp>1.5&&tp<2.5&&andar>.5)){
        float hb=h21(vec2(s*97.,cx+vA.w*3.)), ha=h21(vec2(s*31.,cx)), e; if(andar<.5){ e=rua>.5?(h21(vec2(s*17.,2.))<.45||tp>1.5?8.+floor(hb*3.99):8.+floor(hb*7.99)):(hb<.55?13.:14.); if(tp>1.5&&hb>.5) e=14.; } else { e=floor(h21(vec2(s*53.,4.))*4.99); if(ha<.16) e=5.; else if(ha<.28+.25*(1.-rua)) e=6.; }
        vec2 q=(vec2(mod(e,4.),3.-floor(e/4.))+clamp(f,.004,.996))/4.; vec2 gx=dFdx(u)/12., gy=dFdy(u)/12.; vec4 j; vec3 jn;
        if(tp>2.5){ e=celula(tp,rua,loja,s,andar,nc,cx,hb,ha); q=(vec2(mod(e,8.),7.-floor(e/8.))+clamp(f,.006,.994))/8.; gx*=.5; gy*=.5; j=textureGrad(tG2,q,gx,gy); jn=textureGrad(tG2n,q,gx,gy).rgb; } else { j=textureGrad(tF,q,gx,gy); jn=textureGrad(tFn,q,gx,gy).rgb; }
        cor=mix(cor,j.rgb,j.a); asp=mix(asp,jn.b,j.a); nr=mix(nr,(jn.rg-.5)*2.2,max(j.a,step(.02,abs(jn.r-.5)+abs(jn.g-.5)))); if(jn.b<.35&&j.a>.5) cor*=.8;
      }
      float suj=fbm(vec2(u.x*1.1+s*40.,u.y*.18)); cor*=mix(1.,.58+.5*suj,.75); cor*=mix(.62,1.,smoothstep(-.1,1.1,u.y+suj*.6)); cor*=mix(1.,.72,smoothstep(.9,.0,vA.z-u.y)*suj);
      relN=t3*nr.x+vec3(0.,nr.y,0.);
    `,{uniforms:{tR:{value:t.reboco},tRn:{value:t.reboco_n},tMn:{value:t.metal_n},tF:{value:t.fachada},tFn:{value:t.fachada_n},tG2:{value:t.predios},tG2n:{value:t.predios_n}},decl:"uniform sampler2D tG2,tG2n;"+R0+"uniform sampler2D tR,tRn,tMn,tF,tFn; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vert:"attribute vec2 aU; attribute vec4 aA; attribute vec3 aC; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vertCorpo:"vU=aU; vA=aA; vC=aC*aC;",side:ge})},telhado:r=>{let t=r.tex;return r.material(`
      vec2 u=vU.xy; float suj=fbm(vP.xz*.22+3.);
      if(vU.z<.5){ vec4 c=tx(tC,u*.16); cor=c.rgb*vec3(1.5,1.62,1.75)*vC*(.45+.85*suj); asp=.95; }
      else if(vU.z<1.5){ vec4 c=tx(tT,u*.30); vec3 n=texture2D(tTn,u*.30).rgb; cor=texture2D(tT,u*.30).rgb*vC*(.55+.7*suj); relN=vec3((n.r-.5)*1.6,0.,(n.g-.5)*1.6); asp=.92; }
      else { vec3 n=texture2D(tMn,u.yx*.45).rgb; cor=vC*(.50+.6*suj); cor=mix(cor,vec3(.33,.17,.09),smoothstep(.6,.8,fbm(u*vec2(.6,.1)+8.))*.5); relN=vec3((n.r-.5),0.,(n.r-.5))*1.3; asp=.5; }
    `,{uniforms:{tC:{value:t.concreto},tT:{value:t.telha},tTn:{value:t.telha_n},tMn:{value:t.metal_n}},decl:"uniform sampler2D tC,tT,tTn,tMn; varying vec3 vU; varying vec3 vC;",vert:"attribute vec3 aU; attribute vec3 aC; varying vec3 vU; varying vec3 vC;",vertCorpo:"vU=aU; vC=aC*aC*1.5;",side:ge})},danos:r=>r.material("vec4 c=texture2D(tD,vU); vec3 n=texture2D(tDn,vU).rgb*2.-1.; cor=c.rgb*(.8+.4*fbm(vP.xz*2.)); alfa=c.a; vec2 q=vec2(n.x,-n.y)*1.5; rel=vec2(q.x*vT.x-q.y*vT.y,q.x*vT.y+q.y*vT.x); asp=.9; if(uCores>.001){ vec3 mm=vec3(0.,medido(vP.xz),0.); cor=mix(cor,(mm.y<.05?vec3(.06):corTremor(mm.y)*.45),uCores*.7); }",{mapa:!0,uniforms:{tD:{value:r.tex.danos},tDn:{value:r.tex.danos_n}},decl:"uniform sampler2D tD,tDn; varying vec2 vU; varying vec2 vT;",vert:"attribute vec2 aU; attribute vec2 aT; varying vec2 vU; varying vec2 vT;",vertCorpo:"vU=aU; vT=aT;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),pintura:r=>r.material("vec2 p=vP.xz; float r=mapa(p).y; cor=mix(vec3(.74,.74,.71),vec3(.80,.60,.16),vY)*(.75+.35*fbm(p*3.)); float g1=texture2D(tA,p*.28).r; alfa=smoothstep(.30,.62,fbm(p*2.3)+.28*(g1-.4)+.22-.16*clamp(r,0.,1.2))*.92; asp=.75;",{mapa:!0,uniforms:{tA:{value:r.tex.asfalto}},decl:"uniform sampler2D tA; varying float vY;",vert:"attribute float aY; varying float vY;",vertCorpo:"vY=aY;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),grafite:r=>r.material("vec4 gr=texture2D(tGr,vU); cor=gr.rgb*(.82+.22*fbm(vU*9.)); alfa=gr.a*(.94+.06*fbm(vU*40.)); asp=.7;",{uniforms:{tGr:{value:r.tex.grafite}},decl:"uniform sampler2D tGr; varying vec2 vU;",vert:"attribute vec2 aU; varying vec2 vU;",vertCorpo:"vU=aU;",transparent:!0,depthWrite:!1,side:ge,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),ciclovia:r=>r.material(bg,{decl:"varying vec4 vK;",vert:"attribute vec4 aK; varying vec4 vK;",vertCorpo:"vK=aK;",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),poste(){let r=new Be({vertexColors:!0,roughness:1,metalness:1});return r.onBeforeCompile=t=>{t.vertexShader=`attribute vec2 aRM; varying vec2 vRM;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRM=aRM;`),t.fragmentShader=`varying vec2 vRM;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")},r},"poste-longe":r=>Eg(tc.poste(),r,420),caixa:()=>new Be({color:2777768,roughness:.6}),"caixa-longe":r=>Eg(tc.caixa(),r,260),fio(){let r=new _s({color:1316122,transparent:!0,depthWrite:!1});return r.onBeforeCompile=t=>{t.vertexShader=`varying float vD;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vD=-mvPosition.z;`),t.fragmentShader=`varying float vD;
`+t.fragmentShader.replace("#include <map_fragment>","diffuseColor.a=.9*clamp(16./max(vD,1.),.0,1.); if(diffuseColor.a<.05) discard;")},r},cara:()=>new Be({roughness:.8}),letreiro:()=>new Be({vertexColors:!0,roughness:.6,alphaMap:Sh().t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),marco:()=>new Be({vertexColors:!0,roughness:.85,side:ge}),palmeira:()=>new Be({vertexColors:!0,roughness:.8,side:ge}),arvore:r=>r.arvore().m,"arvore-sombra":r=>r.arvore().s,"ipe-casca":()=>Vd(new Rn({color:7034438})),"ipe-copa":r=>Vd(new Rn({map:K0(),alphaTest:.45,side:ge}),t=>{t.uniforms.uTempo=r.u.uTempo,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTempo;`).replace("#include <begin_vertex>","vec3 transformed=position; vec3 ip=instanceMatrix[3].xyz; transformed.xy+=.05*vec2(sin(uTempo*1.4+ip.x),cos(uTempo*1.1+ip.z));")}),"ipe-petala":()=>Vd(new Rn({color:15043250,side:ge,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}))},Wd=class{constructor(t,e){this.rend=t,this.livres=Array.from({length:e},(i,s)=>e-1-s);let n=this.t=new Xs(null,500,500,e);n.minFilter=n.magFilter=Ve,n.source.dataReady=!1,n.needsUpdate=!0}poe(t){let e=this.livres.pop();return e===void 0?-1:(this.rend.copyTextureToTexture(new vn(t,500,500),this.t,null,new O(0,0,e)),e)}solta(t){t>=0&&this.livres.push(t)}},Gd=new Map,Tg=new Map,qh=class{constructor(t,e,n,i,s){this.tex=t,this.leve=e==="leve",this.mapas=new Wd(s,this.leve?22:28),this.perto={value:new O(1e9,0,0)},this.u={...n,uMapa:{value:this.mapas.t},...this.leve?i.u:{}},this.feitos=new Map,this.moldes=new Map}mostruario(){let t=new Jt,e=new Qt,n=new Set(["cara","poste","poste-longe","caixa","caixa-longe","palmeira"]);for(let i of[...Object.keys(tc).filter(s=>tc[s].length<=1&&s!=="arvore-sombra"),"conc|vec3(2.3,2.45,2.55)|.35","conc|vec3(2.1,2.25,2.4)|.21"]){let s=this.pega(i),o=n.has(i)?new pn(t,s,1):i==="fio"?new xi(t,s):new re(t,s);i==="cara"&&(o.instanceColor=new sn(new Uint8Array(4),4,!0)),o.frustumCulled=!1,e.add(o)}return{G:e,solta:()=>{e.removeFromParent();for(let i of e.children)i.isInstancedMesh&&i.dispose();t.dispose()}}}pega(t){let e=this.feitos.get(t);if(!e){let[n,...i]=t.split("|");e=tc[n](this,...i),e.name=t,Object.hasOwn(e,"customProgramCacheKey")||(e.customProgramCacheKey=()=>t),this.feitos.set(t,e)}return e}molde(t){let e=this.moldes.get(t);return e||this.moldes.set(t,e=yg[t]()),e}material(t,e={}){let{uniforms:n={},vert:i="",vertCorpo:s="",decl:o="",brilha:a=!1,mapa:l=!1,...c}=e,h=this.leve&&!a,u=h?new Rn(c):new Be({roughness:1,metalness:0,...c}),f=h+t+s+o+Object.keys(c),d=Gd.get(f)??Gd.set(f,Gd.size).get(f);return u.onBeforeCompile=p=>{Object.assign(p.uniforms,this.u,{uNoite:Qa,uMolhado:kd,uCeuK:wo},n);let m=Tg.get(d);if(m){[p.vertexShader,p.fragmentShader]=m;return}p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${l?"attribute float aCam; flat varying vec3 vQd;":""} ${i}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=(modelMatrix*vec4(position,1.)).xyz; vNw=normal; ${l?"vQd=vec3(modelMatrix[3].xz,aCam);":""} ${s}`);let g=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${Eb} ${l?Tb:""} ${o}`).replace("#include <map_fragment>",`vec3 cor=vec3(.5); vec2 rel=vec2(0.); float asp=.9; float alfa=1.; vec3 relN=vec3(0.); ${t}
 diffuseColor.rgb=cor; diffuseColor.a*=alfa;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(asp,.04,1.);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(rel.x+relN.x,relN.y,rel.y+relN.z,0.)).xyz);");h&&(g=ag(g.replace("#include <common>",`#include <common>
`+og))),p.fragmentShader=Sg(g),Tg.set(d,[p.vertexShader,p.fragmentShader])},u.customProgramCacheKey=()=>"m"+d,u}arvore(){if(this.arv)return this.arv;let t=s=>`attribute vec4 iA; attribute vec2 iB; varying vec2 vUv; varying float vTom; varying vec3 vN2; uniform float uTempo;
${s?"uniform vec3 uSol;":"#include <fog_pars_vertex>"}

      void main(){ vec3 b=iA.xyz+modelMatrix[3].xyz; vec3 d=${s?"uSol":"cameraPosition-b"}; d.y=0.; d=normalize(d); vec3 lado=vec3(d.z,0.,-d.x); float an=atan(d.x,d.z)/6.2831853*8.+iB.y; float k=mod(floor(an+.5),8.); vec2 u=uv; vUv=vec2((k+clamp(u.x,.004,.996))/8.,(5.-iB.x+clamp(u.y,.004,.996))/6.); vTom=.82+.36*fract(iB.y*7.3);
        float v=position.y*position.y*.035*sin(uTempo*1.3+b.x*.2+b.z*.17); vec3 p=b+lado*(position.x*iA.w+v*iA.w*.25)+vec3(0.,position.y*iA.w,0.); vN2=normalize(lado*position.x*1.6+vec3(0.,position.y*1.1-.15,0.)+d*.7); vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition; 
${s?"":"#include <fog_vertex>"}
}`,e={tA:{value:this.tex.arvores},uTempo:this.u.uTempo,uSol:{value:Eo},uLuz:{value:new Tt(1,.93,.8).multiplyScalar(2)},uAmb:{value:new Tt(.62,.72,.88).multiplyScalar(1.25)}},n=new me({uniforms:{..._n.clone(Et.fog),...e},fog:!0,side:ge,alphaToCoverage:!0,vertexShader:t(!1),fragmentShader:`uniform sampler2D tA; uniform vec3 uSol,uLuz,uAmb; varying vec2 vUv; varying float vTom; varying vec3 vN2;
#include <common>
#include <fog_pars_fragment>
void main(){ vec4 c=texture2D(tA,vUv); float a=c.a; float w=max(fwidth(a),.0001); a=clamp((a-.42)/w+.5,0.,1.); if(a<.05) discard; vec3 alb=c.rgb*vTom*1.55; float l=max(0.,dot(normalize(vN2),uSol)); float tras=.22*c.g; vec3 cor=alb*(uAmb*(.55+.45*vN2.y)+uLuz*(l*.95+tras)); gl_FragColor=vec4(cor,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`.replace(/; #include/g,`;
#include`)}),i=new me({uniforms:e,side:ge,vertexShader:t(!0),fragmentShader:`#include <packing>
uniform sampler2D tA; varying vec2 vUv; void main(){ if(texture2D(tA,vUv).a<.4) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`});return this.arv={m:n,s:i}}};async function vr(r){let t=new Uint8Array(await r.slice(0,2).arrayBuffer()),e=t[0]===31&&t[1]===139?r.stream().pipeThrough(new DecompressionStream("gzip")):r.stream();return JSON.parse(await new Response(e).text())}async function wg(r){let t=new Uint8Array(await r.arrayBuffer()),e=new DataView(t.buffer),n=[],i=0,s=0,o=3;for(let h=8;h+8<=t.length;){let u=e.getUint32(h),f=String.fromCharCode(...t.subarray(h+4,h+8));if(f==="IEND")break;if(f==="IHDR"){if(i=e.getUint32(h+8),s=e.getUint32(h+12),o={2:3,6:4}[t[h+17]],t[h+16]!==8||!o||t[h+20])throw new Error("PNG de um tipo que n\xE3o sei ler")}else f==="IDAT"&&n.push(t.subarray(h+8,h+8+u));h+=u+12}let a=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),l=i*o,c=new Uint8Array(l*s);if(!i||a.length<(l+1)*s)throw new Error("PNG cortado");for(let h=0;h<s;h++){let u=a[h*(l+1)],f=h*(l+1)+1,d=h*l,p=h?d-l:-1;for(let m=0;m<l;m++){let g=m>=o?c[d+m-o]:0,x=p<0?0:c[p+m],v=0;if(u===1)v=g;else if(u===2)v=x;else if(u===3)v=g+x>>1;else if(u===4){let y=m>=o&&p>=0?c[p+m-o]:0,_=g+x-y,M=Math.abs(_-g),b=Math.abs(_-x),E=Math.abs(_-y);v=M<=b&&M<=E?g:b<=E?x:y}c[d+m]=a[f+m]+v}}return{px:c,w:i,h:s,n:o}}function Ag(r,t){let e=r.length/3,n=4,i=(n+1)**2,s=new Float32Array(e*i*3),o=new Float32Array(e*i*2),a=new Uint16Array(e*n*n*6),l=new Float32Array(e*3),c=8.5,h=0,u=0;for(let f=0;f<e;f++){let d=-r[3*f+2]/1e3,p=r[3*f]/20+Math.cos(d)*2.6,m=r[3*f+1]/20-Math.sin(d)*2.6;l.set([p,t(r[3*f]/20,r[3*f+1]/20)+7.95,m],3*f);for(let g=0;g<=n;g++)for(let x=0;x<=n;x++,h++){let v=x/n*2-1,y=g/n*2-1;if(s[3*h]=p+v*c,s[3*h+1]=t(p+v*c,m+y*c)+.05,s[3*h+2]=m+y*c,o[2*h]=v,o[2*h+1]=y,g<n&&x<n)for(let _ of[0,n+1,1,1,n+1,n+2])a[u++]=h+_}}return{P:s,U:o,I:a,B:l}}var ec=.9,wb=.85,Xh=.5,jh=2.6,Ls=10,Ab=5,nc=(r,t)=>(Math.floor(r/Ls)+3e3)*8e3+Math.floor(t/Ls)+3e3,Yh=Object.freeze([]),Ao=class{constructor(t,e=null){this.grade=new Map,this.aterro=new Map,this.pilares=[],this.passarelas=t.a||[];for(let n of[t.t,t.ta||[]])for(let i=0;i<n.length;i+=4)this.pilares.push(n.slice(i,i+4));this.l=t.v.map(n=>{let i=Kt(n.p,Int16Array),s=i.length/6,o=(l,c,h=0)=>Float64Array.from({length:s},(u,f)=>i[6*f+l]/c+h),a={n:s,x:o(0,20,n.o[0]),z:o(1,20,n.o[1]),h:o(2,50),g:o(3,50),e:o(4,50),d:o(5,50),lig:[!!(n.f&1),!!(n.f&2)]};return this.poe(a),a}),this.tuneis=(e?.t||[]).map(n=>{let i=Kt(n.p,Int16Array),s=i.length/4,o=(c,h,u)=>Float64Array.from({length:s},(f,d)=>i[4*d+c]/h+u),a=new Float64Array(s).fill(n.w),l={n:s,x:o(0,20,n.o[0]),z:o(1,20,n.o[1]),h:o(2,50,n.y0),g:o(3,50,n.y0),e:a,d:a,lig:[!1,!1],tunel:n.nome,boca:n.boca};return this.poe(l),l}),this.corte=new Map(Object.entries(e?.corte||{}))}poe(t){for(let e=0;e<t.n-1;e++){let n=Math.max(t.e[e],t.d[e],t.e[e+1],t.d[e+1])+Ab,i=Math.min(t.x[e],t.x[e+1])-n,s=Math.max(t.x[e],t.x[e+1])+n,o=Math.min(t.z[e],t.z[e+1])-n,a=Math.max(t.z[e],t.z[e+1])+n;for(let l=Math.floor(i/Ls);l<=Math.floor(s/Ls);l++)for(let c=Math.floor(o/Ls);c<=Math.floor(a/Ls);c++){let h=nc(l*Ls,c*Ls);(this.grade.get(h)||this.grade.set(h,[]).get(h)).push([t,e]),this.eMuro(t,e)&&(this.aterro.get(h)||this.aterro.set(h,[]).get(h)).push([t,e])}}}eMuro(t,e){let n=t.h[e]-t.g[e],i=t.h[e+1]-t.g[e+1],s=Math.min(n,i);return!t.tunel&&s>=Xh&&s<=jh&&Math.max(n,i)<jh+1}tem(t,e){return this.grade.has(nc(t,e))}furo(t,e){for(let[n,i]of this.grade.get(nc(t,e))||[]){if(!n.tunel)continue;let s=this.pedaco(n,i,t,e),o=i>=n.boca[0]&&i<n.boca[1];if(s.m<(o?-.1:.25)||s.f<-6.8)continue;let a=n.n-1,l=(c,h)=>(t-n.x[c])*(n.x[h]-n.x[c])+(e-n.z[c])*(n.z[h]-n.z[c])<0;if(!l(0,1)&&!l(a,a-1))return!0}return!1}tunel(t,e,n){for(let i of this.todos(t,e))if(i.d.tunel&&n>i.h-1.6&&n<i.h+5.5)return i;return null}pedaco(t,e,n,i,s=1/0){let o=t.x[e],a=t.z[e],l=t.x[e+1]-o,c=t.z[e+1]-a,h=l*l+c*c||1,u=n-o,f=i-a,d=(u*l+f*c)/h,p=d<0?0:d>1?1:d,m=u-l*p,g=f-c*p,x=Math.sqrt(m*m+g*g),v=d<0&&e===0&&!t.lig[0]||d>1&&e===t.n-2&&!t.lig[1],y=u*c-f*l>0?t.e:t.d,_=v?-Math.max(.01,x):y[e]+p*(y[e+1]-y[e])-x;if(_<-s)return null;let M=t.h[e]+p*(t.h[e+1]-t.h[e]);return{d:t,i:e,h:M,f:M-t.g[e]-p*(t.g[e+1]-t.g[e]),m:_}}todos(t,e,n=0){let i=this.grade.get(nc(t,e));if(!i)return Yh;let s=Yh;for(let o=0;o<i.length;o++){let a=i[o][0],l=this.pedaco(a,i[o][1],t,e,n);if(!l)continue;let c=0;for(;c<s.length&&(s[c].d!==a||Math.abs(s[c].h-l.h)>=2);)c++;c<s.length?l.m>s[c].m&&(s[c]=l):s===Yh?s=[l]:s.push(l)}return s}em(t,e,n,i,s=0){let o=this.todos(t,e,s);if(!o.length)return null;let a=f=>!(f.d.tunel?n<f.h-1.6||n>f.h+5.5:n<f.h-.9||i>f.h),l=null;for(let f of o)a(f)&&(!l||f.m>=0>(l.m>=0)||f.m>=0==l.m>=0&&Math.abs(n-f.h)<Math.abs(n-l.h))&&(l=f);if(!l)return null;let c=0,h=0,u=-9;for(let f of o)if(a(f)&&Math.abs(f.h-l.h)<1.6){let d=Math.max(f.m,0)+.001;c+=f.h*d,h+=d,u=Math.max(u,(f.d.tunel?f.f>-1.5:f.f<Xh)?9:f.m)}return{d:l.d,h:c/h,lado:u}}muro(t,e,n=null,i=-1e4){let s=this.aterro.get(nc(t,e)),o=99;if(!s)return o;for(let[a,l]of s){if(n?.includes(a))continue;let c=this.pedaco(a,l,t,e);c.h-i>.35&&(o=Math.min(o,-c.m))}return o}entrando(t,e){let n=this.todos(t,e);return n.length?n.filter(i=>i.f<Xh).map(i=>i.d):Yh}cobre(t,e,n=0){return this.todos(t,e,n).some(i=>!i.d.tunel||i.f>-8)}geometrias(){let t=new Map,e=(i,s)=>{let o=Math.floor(i/500)+"_"+Math.floor(s/500);return t.get(o)||t.set(o,{x:(Math.floor(i/500)+.5)*500,z:(Math.floor(s/500)+.5)*500,pista:$h(),concreto:$h(),chao:$h(),galeria:$h()}).get(o)};for(let i of this.l){let s=Array.from({length:i.n},(h,u)=>{let f=Math.max(0,u-1),d=Math.min(i.n-1,u+1),p=i.x[d]-i.x[f],m=i.z[d]-i.z[f],g=Math.hypot(p,m)||1;return[m/g,-p/g]}),o=[0];for(let h=1;h<i.n;h++)o.push(o[h-1]+Math.hypot(i.x[h]-i.x[h-1],i.z[h]-i.z[h-1]));let a=(h,u,f)=>[i.x[h]+s[h][0]*u,f,i.z[h]+s[h][1]*u],l=h=>i.h[h]-i.g[h],c=[1,-1].map(h=>Array.from({length:i.n},(u,f)=>{if(l(f)<Xh)return!0;let[d,,p]=a(f,h*((h>0?i.e:i.d)[f]-.1),0);return this.todos(d,p).some(m=>m.d!==i&&m.m>.3&&Math.abs(m.h-i.h[f])<1.6)}));for(let h=0;h<i.n-1;h++){let u=e(i.x[h],i.z[h]),f=h+1,d=.02,p=(v,y,_,M,b,E)=>Mi(v,y,_,M,b,E);p(u.pista,a(h,i.e[h],i.h[h]+d),a(h,-i.d[h],i.h[h]+d),a(f,-i.d[f],i.h[f]+d),a(f,i.e[f],i.h[f]+d),[[o[h],0,i.e[h]+i.d[h]],[o[h],i.e[h]+i.d[h],i.e[h]+i.d[h]],[o[f],i.e[f]+i.d[f],i.e[f]+i.d[f]],[o[f],0,i.e[f]+i.d[f]]]);let m=Math.min(l(h),l(f))<jh,g=v=>m?i.g[v]-1.2:i.h[v]-ec;m||p(u.concreto,a(h,-i.d[h],i.h[h]-ec),a(h,i.e[h],i.h[h]-ec),a(f,i.e[f],i.h[f]-ec),a(f,-i.d[f],i.h[f]-ec),[[o[h],0],[o[h],6],[o[f],6],[o[f],0]]),[1,-1].forEach((v,y)=>{let _=v>0?i.e:i.d,M=c[y][h]||c[y][f],b=A=>i.h[A]+(M?0:wb),E=A=>[[o[A],g(A)],[o[A],b(A)]];if(p(u.concreto,a(h,v*_[h],g(h)),a(h,v*_[h],b(h)),a(f,v*_[f],b(f)),a(f,v*_[f],g(f)),[E(h)[0],E(h)[1],E(f)[1],E(f)[0]]),!M){let A=S=>v*(_[S]-.22);p(u.concreto,a(h,A(h),i.h[h]),a(h,A(h),b(h)),a(f,A(f),b(f)),a(f,A(f),i.h[f]),[[o[h],i.h[h]],[o[h],b(h)],[o[f],b(f)],[o[f],i.h[f]]]),p(u.concreto,a(h,A(h),b(h)),a(h,v*_[h],b(h)),a(f,v*_[f],b(f)),a(f,A(f),b(f)),[[o[h],0],[o[h],.22],[o[f],.22],[o[f],0]])}});let x=h>0&&Math.min(l(h-1),l(h))<jh;h>0&&x!==m&&p(u.concreto,a(h,-i.d[h],i.g[h]-1.2),a(h,i.e[h],i.g[h]-1.2),a(h,i.e[h],i.h[h]-.02),a(h,-i.d[h],i.h[h]-.02),[[0,i.g[h]],[i.e[h]+i.d[h],i.g[h]],[i.e[h]+i.d[h],i.h[h]],[0,i.h[h]]])}for(let[h,u]of[[0,0],[i.n-1,1]])if(i.lig[u]){let f=e(i.x[h],i.z[h]),d=Math.min(i.e[h],i.d[h]),p=i.h[h]+.005;for(let m=0;m<12;m++){let g=x=>[i.x[h]+d*Math.cos(x*Math.PI/6),p,i.z[h]+d*Math.sin(x*Math.PI/6)];Mi(f.pista,[i.x[h],p,i.z[h]],g(m),g(m+1),g(m+1),[[0,9,99],[0,9,99],[0,9,99],[0,9,99]])}}}for(let i of this.tuneis)this.galeria(i,e);for(let[i,s,o,a]of this.pilares){let l=e(i,s).concreto;for(let c=0;c<12;c++){let h=(u,f)=>[i+.55*Math.cos(u*Math.PI/6),f,s+.55*Math.sin(u*Math.PI/6)];Mi(l,h(c,o),h(c,a),h(c+1,a),h(c+1,o),[[c*.29,o],[c*.29,a],[c*.29+.29,a],[c*.29+.29,o]])}}let n=this.passarelas;for(let i=0;i<n.length;i+=9){let s=e(n[i],n[i+2]).concreto,o=[0,3,6].map(a=>[n[i+a],n[i+a+1],n[i+a+2]]);Mi(s,o[0],o[1],o[2],o[2],o.map(a=>[a[0]+a[2],a[1]]).concat([[0,0]]))}return[...t.values()]}galeria(t,e){let n=t.e[0],[i,s]=t.boca,o=Array.from({length:t.n},(h,u)=>{let f=Math.max(0,u-1),d=Math.min(t.n-1,u+1),p=t.x[d]-t.x[f],m=t.z[d]-t.z[f],g=Math.hypot(p,m)||1;return[m/g,-p/g]}),a=(h,u,f)=>[t.x[h]+o[h][0]*u,t.h[h]+f,t.z[h]+o[h][1]*u],l=[[n,-.1],[n,1.1],[n,3.6],...Array.from({length:9},(h,u)=>[n*Math.cos((u+1)*Math.PI/10),3.6+2.6*Math.sin((u+1)*Math.PI/10)]),[-n,3.6],[-n,1.1],[-n,-.1]],c=0;for(let h=0;h<t.n-1;h++){let u=h+1,f=Math.hypot(t.x[u]-t.x[h],t.z[u]-t.z[h]),d=h>=i&&h<s,p=e(t.x[h],t.z[h]),m=d?p.chao:p.pista,g=2*n;if(Mi(m,a(h,n,.03),a(h,-n,.03),a(u,-n,.03),a(u,n,.03),[[c,0,g],[c,g,g],[c+f,g,g],[c+f,0,g]]),d)for(let x=0;x+1<l.length;x++){let[v,y]=l[x],[_,M]=l[x+1];Mi(p.galeria,a(h,v,y),a(u,v,y),a(u,_,M),a(h,_,M),[[c,y,v/n],[c+f,y,v/n],[c+f,M,_/n],[c,M,_/n]])}c+=f}for(let[h,u]of[[0,i],[s,t.n-1]])for(let f=h;f<u;f++){let d=f+1,p=e(t.x[f],t.z[f]),m=n+1.3,g=(y,_,M)=>[y[0]+(t.x[_]-t.x[f+d-_])/3*M,y[1],y[2]+(t.z[_]-t.z[f+d-_])/3*M],x=f===0?.8:0,v=d===t.n-1?.8:0;Mi(p.concreto,g(a(f,m,-.1),f,x),g(a(f,-m,-.1),f,x),g(a(d,-m,-.1),d,v),g(a(d,m,-.1),d,v),[[0,0],[2*m,0],[2*m,3],[0,3]])}for(let[h,u]of[[i,-1],[s,1]]){let f=e(t.x[h],t.z[h]),d=[-o[h][1]*u,o[h][0]*u],p=(E,A,S)=>{let T=a(h,E,A);return[T[0]+d[0]*S,T[1],T[2]+d[1]*S]},m=n+4.5,g=8.6,x=([E,A])=>A<=3.6?[Math.sign(E)*m,A<0?-2.5:A]:[E/n*m,g],v=E=>[E[0],E[1]],y=f.concreto,_=[...l.slice(0,3),...l.slice(3,-3),...l.slice(-3)],M=[m,g],b=[-m,g];for(let E of[1.2])for(let A=0;A+1<_.length;A++){let S=_[A],T=_[A+1],R=x(S),C=x(T);Mi(y,p(...S,E),p(...T,E),p(...C,E),p(...R,E),[v(S),v(T),v(C),v(R)]),Mi(y,p(...S,0),p(...T,0),p(...T,E),p(...S,E),[[S[0],0],[T[0],0],[T[0],E],[S[0],E]])}for(let[E,A]of[[M,2],[b,_.length-4]]){let S=_[A],T=_[A+1],R=x(S),C=x(T);Mi(y,p(...R,1.2),p(...C,1.2),p(...E,1.2),p(...E,1.2),[v(R),v(C),E,E])}for(let[E,A]of[[[m,-2.5],[m,g]],[[m,g],[-m,g]],[[-m,g],[-m,-2.5]]])Mi(y,p(...E,1.2),p(...A,1.2),p(...A,-8),p(...E,-8),[[0,E[1]],[0,A[1]],[9.2,A[1]],[9.2,E[1]]])}}monta(t,e){this.cena=new Qt,this.cena.matrixAutoUpdate=!1,this.blocos=[];let n={vert:"attribute vec3 aV; varying vec3 vV;",vertCorpo:"vV=aV;"},i=u=>Object.fromEntries(Object.entries(u).map(([f,d])=>[f,{value:e[d]}])),s=t.material(`
      vec2 p=vP.xz; vec4 a=tx(tA,p*.28); vec3 an=tx(tAn,p*.28).rgb; float gr=fbm(p*.35+40.); cor=a.rgb*vec3(.50,.50,.505)*(.80+.42*gr); rel=(an.rg-.5)*vec2(1.3,-1.3); asp=.86;
      float w=vV.z, l=vV.y, aa=fwidth(l)+.01; float junta=smoothstep(.10,.04,abs(mod(vV.x,27.)-13.5)); cor*=1.-.6*junta*step(w,90.);
      float n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx; float linha=smoothstep(.07+aa,.07,min(abs(l-.45),abs(w-.45-l)));
      float meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.06+aa,.06,meio); cor=mix(cor,vec3(.62,.62,.60)*(.7+.5*a.r),max(linha,d0)*.85*step(w,90.));
    `,{...n,vert:n.vert,uniforms:i({tA:"asfalto",tAn:"asfalto_n"}),decl:"varying vec3 vV; uniform sampler2D tA,tAn;",side:ge}),o=t.material("vec2 u=vV.xy; vec4 c=tx(tC,u*.2); cor=c.rgb*vec3(1.9,2.0,2.1); cor*=.62+.6*fbm(vec2(u.x*.8,u.y*.15)); cor*=1.-.25*smoothstep(.03,.0,abs(mod(u.x,6.)-3.)); asp=.92; relN=vec3(0.,(texture2D(tCn,u*.2).g-.5)*.6,0.);",{...n,uniforms:i({tC:"concreto",tCn:"concreto_n"}),decl:"varying vec3 vV; uniform sampler2D tC,tCn;",side:ge}),a="float lm=abs(mod(vV.x,9.)-4.5); float cl=.34+.66*exp(-lm*lm*.22);",l=u=>{let f=u.onBeforeCompile;u.onBeforeCompile=(p,m)=>{f.call(u,p,m),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=brilho;
#include <opaque_fragment>`).replace("void main() {",`vec3 brilho=vec3(0.);
void main() {`)};let d=u.customProgramCacheKey();return u.customProgramCacheKey=()=>"tunel"+d,u},c=l(t.material(`${a} vec4 c=tx(tC,vV.xy*.2); cor=c.rgb*vec3(1.5,1.45,1.35); vec2 az=abs(fract(vV.xy/vec2(.6,.3))-.5); if(vV.y<3.2){ cor=vec3(.62,.60,.54)*(.85+.3*fbm(vV.xy*.4)); cor*=1.-.25*smoothstep(.46,.49,max(az.x,az.y)); } if(vV.y<1.1&&vV.y>.95) cor=vec3(.75,.45,.05); cor*=.75+.35*fbm(vV.xy*vec2(.1,.5));
      float lu=step(abs(abs(vV.z)-.55),.045)*step(lm,.75)*step(4.,vV.y); brilho=mix(cor*vec3(1.,.80,.55)*cl*.62,vec3(1.6,1.25,.8),lu);`,{...n,uniforms:i({tC:"concreto"}),decl:"varying vec3 vV; uniform sampler2D tC;",side:ge})),h=l(t.material(`${a} vec4 a=tx(tA,vP.xz*.28); cor=a.rgb*vec3(.55,.54,.52)*(.8+.4*fbm(vP.xz*.35)); float w=vV.z, l=vV.y, n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx, aa=fwidth(l)+.01; float linha=smoothstep(.08+aa,.08,min(abs(l-.45),abs(w-.45-l))), meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.07+aa,.07,meio);
      cor=mix(cor,vec3(.70),max(linha,d0)*.85); brilho=cor*vec3(1.,.82,.6)*cl*1.5;`,{...n,uniforms:i({tA:"asfalto"}),decl:"varying vec3 vV; uniform sampler2D tA;",side:ge}));for(let u of this.geometrias())for(let[f,d]of[[u.pista,s],[u.concreto,o],[u.chao,h],[u.galeria,c]])if(f.p.length){let p=new Jt;p.setAttribute("position",new ee(f.p.map((g,x)=>x%3===0?g-u.x:x%3===2?g-u.z:g),3)),p.setAttribute("normal",new ee(f.n,3)),p.setAttribute("aV",new ee(f.v,3));let m=new re(p,d);m.position.set(u.x,0,u.z),m.updateMatrix(),m.matrixAutoUpdate=!1,m.castShadow=m.receiveShadow=!0,this.blocos.push(m),this.cena.add(m)}return this.cena}corta(t,e){for(let n of this.blocos||[])n.visible=Math.hypot(n.position.x-t.x,n.position.z-t.z)<e+350}},$h=()=>({p:[],n:[],v:[]});function Mi(r,t,e,n,i,s){let o=(a,l,c,h)=>{let u=l[0]-a[0],f=l[1]-a[1],d=l[2]-a[2],p=c[0]-a[0],m=c[1]-a[1],g=c[2]-a[2],x=[f*g-d*m,d*p-u*g,u*m-f*p],v=Math.hypot(...x);if(!(v<1e-6)){x=x.map(y=>y/v),x[1]<-.5&&r.cima&&(x=x.map(y=>-y));for(let[y,_]of[[a,h[0]],[l,h[1]],[c,h[2]]])r.p.push(...y),r.n.push(...x),r.v.push(_[0],_[1],_[2]??0)}};o(t,e,n,s),o(t,n,i,[s[0],s[2],s[3]])}var qd=(r,t,e)=>[Math.floor((t+r.cx-r.ox)/r.lado),Math.floor((r.cy-e-r.oy)/r.lado)],Zh=class{constructor(t,e={}){this.o=t,this.caras=new Set(t.caras),this.lisos=new Set(t.lisos),this.viad=e.viad??(t.viad&&new Ao(t.viad,t.tuneis)),this.ciclo=e.ciclo??(t.ciclo&&new Vh(t.ciclo,(n,i)=>qd(t.cid,n,i)))}async faz(t,e){let{viad:n,ciclo:i}=this,[s,o,a,l]=await Promise.all([e(`q/${t}.json.gz`).then(vr),e(`q/${t}.png`).then(wg),this.caras.has(t)?e(`q/${t}.cara.json.gz`).then(vr):null,this.lisos.has(t)?e(`q/${t}.liso.gz`).then(vr):null]);s.cara=a,s.liso=l&&Kt(l.d,Int8Array);let c=n?.corte.get(t);if(c){let T=Kt(c,Int16Array);s.liso=Float32Array.from(T,(R,C)=>R+(s.liso?s.liso[C]:0))}n&&(s.pilares=[],delete s.malhas.viaduto);let{x:h,y:u,z:f}=s.quadrado,d={x:h,y:u,z:f},p=new As(s,o.px,o.n),m=new Dh(s,p,{leve:this.o.leve,desl:d,quadra:t,viad:n,ciclo:i,grafites:this.o.grafites?.[t],letras:this.o.letras}),g=[],x=(T,R,C)=>g.push(T+h,R+f,C),v=new Set,y=Kt(s.arvores,Int16Array),_=new Set;for(let T=0;T<y.length;T+=4)_.add(y[T]+"_"+y[T+1]);for(let T of p.solidos.values())for(let R of T)v.has(R)||(v.add(R),_.has(Math.round(R.x*20)+"_"+Math.round(R.z*20))&&(p.naPista(R.x,R.z)||i?.em(R.x+h,R.z+f))||Lh(R.x+h,R.z+f)||n?.cobre(R.x+h,R.z+f,.5))||x(R.x,R.z,R.r);if(a)for(let T of Z0(m))x(T.x,T.z,T.r);for(let T of m.muros||[])x(T.x,T.z,T.r);let{w:M,h:b,n:E,px:A}=o,S=new Uint8Array(M*b*4);for(let T=0,R=0;T<b;T++)for(let C=0;C<M;C++,R++)S[4*R]=A[E*R],S[4*R+1]=A[E*R+1],S[4*R+2]=A[E*R+2],S[4*R+3]=p.piso?p.piso[(T>>1)*250+(C>>1)]:0;return{k:t,x:h,y:u,z:f,ter:p.listas(),mapa:S,pecas:m.pecas,sol:Float32Array.from(g),nomes:s.nomes,pn:Kt(s.pn,Int16Array),traco:Kt(s.pintura,Float32Array),luzes:Ag(Kt(s.postes,Int16Array),(T,R)=>p.relevo(T,R)),faixas:s.faixas,lojas:a?Rb(s):[]}}};function Rb(r){let t=Kt(r.predios.c,Uint16Array),e=Kt(r.predios.v,Int16Array),n=new Map,i=[];for(let o of r.cara.l)(n.get(o[0])||n.set(o[0],[]).get(o[0])).push(o[3]);let s=0;for(let o=0;o<t.length/5;o++){let a=t[5*o+3];if(n.has(o)){let l=0,c=0;for(let h=0;h<a;h++)l+=e[s+2*h]/20/a,c+=e[s+2*h+1]/20/a;i.push([n.get(o),l,c])}s+=2*a+(t[5*o+4]?8:0)}return i}var Xd=260,Jh=class{constructor(t){let e=this.leve=t.q==="leve";if(this.c=t.cid,this.tem=new Set(t.indice),this.raio=e?560:760,this.Q=new Map,this.fila=new Set,this.falhas=new Map,this.cena=new Qt,this.cena.matrixAutoUpdate=!1,this.solidos=new Map,this.viad=t.viad,this.emCima=!1,this.yRef=0,this.yPadrao=0,this.obras=[],this.cx=this.cz=this.px=this.pz=1e9,this.ax=this.az=0,this.u={uCores:{value:0},uTempo:{value:0},uRuido:{value:sg()}},this.sc=new Uh(Eo),this.faixas=null,this.M=new qh(t.tex,t.q,this.u,this.sc,t.rend),t.viad){this.cena.add(t.viad.monta(this.M,t.tex));for(let[o,a]of t.viad.pilares)Kh(this.solidos,this.chave.bind(this),{x:o,z:a,r:.55})}Kh(this.solidos,this.chave.bind(this),{x:zi.x,z:zi.z,r:zi.r}),this.deperto=[new Ja(this.M,"poste",!0),new Ja(this.M,"caixa",!e)];for(let o of this.deperto)this.cena.add(o.malha);let{L:n,q:i}=Sh(),s={cid:t.cid,leve:e,caras:t.caras,lisos:t.lisos,viad:t.crus.viad,tuneis:t.crus.tuneis,ciclo:t.ciclo,grafites:t.grafites,letras:{L:n,q:i}};this.equipe=new kh(s,t.base,t.conta,()=>new Zh(s,{viad:t.viad}))}postes(t){for(let[e,n]of t)Kh(this.solidos,this.chave.bind(this),{x:e,z:n,r:.12})}tracos(t,e){let n=this.aqui(t,e),i=[];if(!n)return i;if(!n.tracos){n.tracos=new Map;let a=n.traco;for(let l=0;l<a.length;l+=5){if(a[l+4]<.11)continue;let c=a[l+2]-a[l],h=a[l+3]-a[l+1],u=Math.hypot(c,h);if(u<.05)continue;let f=[(a[l]+a[l+2])/2+n.x,(a[l+1]+a[l+3])/2+n.z,c/u,h/u,Math.abs(a[l+4]-.13)<.004],d=Math.floor(f[0]/12)*1e4+Math.floor(f[1]/12),p=n.tracos.get(d);p?p.push(f):n.tracos.set(d,[f])}}let s=Math.floor(t/12),o=Math.floor(e/12);for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=n.tracos.get((s+a)*1e4+o+l);if(c)for(let h of c)i.push(h)}return i}ij(t,e){return qd(this.c,t,e)}centro(t,e){return[this.c.ox+(t+.5)*this.c.lado-this.c.cx,this.c.cy-(this.c.oy+(e+.5)*this.c.lado)]}existe(t,e){let[n,i]=this.ij(t,e);return this.tem.has(n+"_"+i)}aqui(t,e){let n=this.c,i=Math.floor((t+n.cx-n.ox)/n.lado),s=Math.floor((n.cy-e-n.oy)/n.lado),o=this.lemb||=new Array(256).fill(null),a=(i&15)<<4|s&15,l=o[a];if(l!==null&&l.i===i&&l.j===s)return l.t;let c=this.Q.get(i+"_"+s);return c?.ter?(o[a]={i,j:s,t:c},c):null}esquece(){this.lemb=null}nivel(t,e,n){this.yRef=t,e!==void 0&&(this.emCima=!!this.deck(e,n),this.rampas=this.viad?.entrando(e,n))}deck(t,e,n=0){let i=this.viad;return i&&i.tem(t,e)?i.em(t,e,this.yRef,this.relevo(t,e),n):null}andar(t,e,n){let i=this.relevo(t,e),s=null;for(let o of this.viad?.todos(t,e)||[]){let a=o.d,l=a.x[o.i+1]-a.x[o.i],c=a.z[o.i+1]-a.z[o.i];(o.h>i||o.d.tunel)&&Math.abs(l*Math.sin(n)+c*Math.cos(n))/(Math.hypot(l,c)||1)>.85&&(!s||o.m>s.m)&&(s=o)}this.yRef=(s?s.h:i)+.5,this.emCima=!!s}temDeck(t,e){return!!this.viad?.todos(t,e,1).length}tunel(t,e){return this.viad?.tunel(t,e,this.yRef)||null}relevo(t,e){let n=this.aqui(t,e);return n?n.ter.relevo(t-n.x,e-n.z)+n.y:this.yPadrao}altura(t,e){let n=this.deck(t,e);if(n)return n.h+.02;let i=this.aqui(t,e);return i?this.yPadrao=i.ter.altura(t-i.x,e-i.z)+i.y:this.yPadrao}borda(t,e){if(this.deck(t,e))return 3;let n=this.aqui(t,e);return n?n.ter.borda(t-n.x,e-n.z):-6}obstaculo(t,e){let n=this.emCima===!1&&this.viad?.muro(t,e,this.rampas,this.yRef-.5)<0?null:this.deck(t,e,1.5);if(n)return n.lado;let i=this.aqui(t,e),s=i?i.ter.obstaculo(t-i.x,e-i.z):0;return this.viad&&!this.emCima?Math.min(s,this.viad.muro(t,e,this.rampas,this.yRef-.5)):s}medido(t,e){if(this.deck(t,e))return 0;let n=this.aqui(t,e);return n?n.ter.medido(t-n.x,e-n.z):0}tipoPiso(t,e){if(this.deck(t,e))return 0;let n=this.aqui(t,e);return n?n.ter.tipoPiso(t-n.x,e-n.z):0}chave(t,e){return(Math.floor(t/4)+8e3)*2e4+Math.floor(e/4)+8e3}perto(t,e,n){return this.viad&&this.deck(e,n)?void 0:t.get(this.chave(e,n))}atualiza(t,e,n=0,i=0,s=!1){if(this.indo&&!s)return Promise.resolve();this.ax=t,this.az=e,s&&this.apressa();let o=t+n*4,a=e+i*4,l=this.raio,[c,h]=this.ij(o,a),u=Math.ceil(l/this.c.lado)+1,f=[];for(let p=c-u;p<=c+u;p++)for(let m=h-u;m<=h+u;m++){let g=p+"_"+m;if(!this.tem.has(g)||this.Q.has(g)||this.falhas.get(g)?.[1]>performance.now())continue;let[x,v]=this.centro(p,m),y=Math.max(0,Math.hypot(x-o,v-a)-this.c.lado*.7);y<l&&f.push([y,p,m])}for(let[p,m]of this.Q){if(!m.ter)continue;Math.hypot(m.x-t,m.z-e)-this.c.lado*.7>l+Xd&&this.descarta(p)}f.sort((p,m)=>p[0]-m[0]);let d=f.slice(0,s?f.length:Math.max(0,2-this.fila.size)).map(([,p,m])=>this.carrega(p,m,s));return s?(this.indo=(this.indo||0)+1,Promise.all(d).finally(()=>this.indo--)):Promise.all(d)}async carrega(t,e,n=!1){let i=t+"_"+e;if(this.Q.has(i))return;let s={k:i};this.Q.set(i,s),this.fila.add(i);try{let o=await this.equipe.faz(i);if(this.fila.delete(i),this.Q.get(i)!==s)return;if(Math.hypot(o.x-this.ax,o.z-this.az)-this.c.lado*.7>this.raio+Xd)return this.descarta(i);let a=this.M.mapas.poe(o.mapa);if(a<0)throw new Error("sem lugar para o mapa");Object.assign(s,{x:o.x,y:o.y,z:o.z,camada:a,nomes:o.nomes,pn:o.pn,traco:o.traco,luzes:o.luzes,lojas:o.lojas,falta:o.pecas,malhas:[],rep:{},sol:[],ter:As.pronto(o.ter)}),this.faixas||=o.faixas;for(let l=0;l<o.sol.length;l+=3){let c={x:o.sol[l],z:o.sol[l+1],r:o.sol[l+2]};s.sol.push(c),Kh(this.solidos,this.chave.bind(this),c)}n||this.indo?this.sobe(s,1/0):await new Promise(l=>{s.feito=l,this.obras.push(s)}),s.pronto&&this.falhas.delete(i)}catch(o){console.warn("quadrado",i,o),this.Q.get(i)===s&&this.descarta(i);let a=(this.falhas.get(i)?.[0]||0)+1;this.falhas.set(i,[a,performance.now()+Math.min(30,2**a)*1e3])}finally{this.fila.delete(i)}}sobe(t,e){for(;t.falta.length&&e>0;){let n=t.falta.shift(),i=dg(n,this.M,t);e-=fg(n),n.perto&&(t.rep[n.perto]=n.mt),n.m==="arvore"&&(t.arv=i),i.longe=n.d,t.malhas.push(i),this.cena.add(i),this.novo=!0}return t.falta.length||(t.pronto=!0,t.feito?.()),e}apressa(){for(let t of this.obras.splice(0))this.sobe(t,1/0)}obra(){let t=this.leve?35e4:12e5;for(;this.obras.length&&t>0;)t=this.sobe(this.obras[0],t),this.obras[0].pronto&&this.obras.shift()}descarta(t){let e=this.Q.get(t);if(!e||(this.Q.delete(t),this.esquece(),!e.ter))return;this.novo=!0;for(let i of e.malhas)pg(i);this.M.mapas.solta(e.camada),e.falta=[];let n=this.obras.indexOf(e);n>=0&&this.obras.splice(n,1),e.feito?.();for(let i of e.sol)for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){let a=this.chave(i.x+s*4,i.z+o*4),l=this.solidos.get(a);if(l){let c=l.indexOf(i);c>=0&&(l.splice(c,1),l.length||this.solidos.delete(a))}}}pronto(t,e){return!!this.aqui(t,e)}montados(){return[...this.Q].filter(([,t])=>t.pronto).map(([t])=>t)}tempo(t){this.u.uTempo.value=t}corta(t){let{x:e,z:n}=t;if(!this.novo&&Math.hypot(e-this.cx,n-this.cz)<3)return;this.cx=e,this.cz=n,this.viad?.corta(t,this.raio+Xd);let i=this.leve?1:1.8,s=this.leve?520:800;for(let o of this.Q.values())if(o.malhas){for(let a of o.malhas)a.longe&&(a.visible=mg(a.caixa,e,n)<a.longe*i);o.arv&&(o.arv.visible=Math.hypot(o.x-e,o.z-n)<s)}if(this.novo||Math.hypot(e-this.px,n-this.pz)>12){this.px=e,this.pz=n;let o=this.leve?150:200,a=[...this.Q.values()];for(let l of this.deperto)l.junta(a,e,n,o);this.M.perto.value.set(e,n,o)}this.novo=!1}mostraTudo(){for(let t of this.Q.values())for(let e of t.malhas||[])e.visible=!0;for(let t of this.deperto)t.malha.visible=!0;return()=>{for(let t of this.deperto)t.malha.visible=t.malha.count>0;this.novo=!0}}semArvores(){let t=[];for(let e of this.Q.values())e.arv?.visible&&(e.arv.visible=!1,t.push(e.arv));return()=>{for(let e of t)e.visible=!0}}ruaAqui(t,e){let n=this.tunel(t,e);if(n)return n.d.tunel;let i=900,s="",o=Math.floor(t/30),a=Math.floor(e/30);for(let l of this.Q.values()){if(!l.pn||Math.abs(l.x-t)>300||Math.abs(l.z-e)>300)continue;let c=l.pn,h=l.pnG||=Cb(l);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let d=h.get((o+u)*1e5+a+f);if(d)for(let p of d){let m=c[p]/20+l.x-t,g=c[p+1]/20+l.z-e,x=m*m+g*g;x<i&&(i=x,s=l.nomes[c[p+2]])}}}return s}};function Kh(r,t,e){let n=new Set;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=e.x+i*e.r,a=e.z+s*e.r;n.add(t(o,a))}for(let i of n)(r.get(i)||r.set(i,[]).get(i)).push(e)}function Cb(r){let t=new Map,e=r.pn;for(let n=0;n<e.length;n+=3){let i=Math.floor((e[n]/20+r.x)/30)*1e5+Math.floor((e[n+1]/20+r.z)/30),s=t.get(i);s?s.push(n):t.set(i,[n])}return t}var Pb=2,Ib=[2.6,2.6,2.6,2,1.7,1.6,1.4,1.2],Rg=5,Qh=class{constructor(t,e=()=>!0,n=null){this.chao=n,this.parado=this.re=this.tentou=this.livre=0,this.N=Kt(t.n,Int16Array),this.P=Kt(t.p,Int16Array);let i=Kt(t.e,Int32Array);this.nomes=t.nomes,this.pode=e,this.E=[],this.sai=new Map,this.grade=new Map;for(let s=0;s<i.length;s+=7){let o={a:i[s],b:i[s+1],mao:i[s+2],cl:i[s+3],nome:i[s+4],p0:i[s+5],p1:i[s+6],id:s/7};this.E.push(o),(this.sai.get(o.a)||this.sai.set(o.a,[]).get(o.a)).push([o,1]),o.mao||(this.sai.get(o.b)||this.sai.set(o.b,[]).get(o.b)).push([o,-1]);for(let a=o.p0;a<o.p1;a++){let l=this.cel(this.P[2*a]/2,this.P[2*a+1]/2),c=this.grade.get(l)||this.grade.set(l,[]).get(l);c.at(-1)!==o&&c.push(o)}}this.pil=new vo([]),this.rota=[],this.i=0,this.ultima=null,this.prontas=new Map}liga(t){if(!this.toca){this.toca=new Map;for(let e of this.E)for(let n of[e.a,e.b])(this.toca.get(n)||this.toca.set(n,[]).get(n)).push([e])}return this.toca.get(t)||[]}cel(t,e){return Math.floor(t/50)*1e5+Math.floor(e/50)}get pts(){return this.pil.pts}linha(t,e){let n=[];for(let i=t.p0;i<t.p1;i++)n.push([this.P[2*i]/2,this.P[2*i+1]/2]);return e>0?n:n.reverse()}da(t,e,n,i=!1){let s=t.p1-t.p0,o=i?Math.max(0,s-n):Math.min(s-1,n),a=e>0?t.p0+o:t.p1-1-o;return[this.P[2*a]/2,this.P[2*a+1]/2]}perto(t,e,n,i=1,s=null){let o=1e9,a=null,l=Math.sin(n),c=Math.cos(n);for(let h=-i;h<=i;h++)for(let u=-i;u<=i;u++)for(let f of this.grade.get(this.cel(t+h*50,e+u*50))||[])if(!(s&&!s(f)))for(let d=f.p0;d<f.p1-1;d++){let p=this.P[2*d]/2,m=this.P[2*d+1]/2,g=this.P[2*d+2]/2,x=this.P[2*d+3]/2,v=g-p,y=x-m,_=v*v+y*y||1,M=Math.max(0,Math.min(1,((t-p)*v+(e-m)*y)/_)),b=Math.hypot(p+v*M-t,m+y*M-e),E=(v*l+y*c)/Math.sqrt(_),A=E>=0||f.mao?1:-1,S=b+(f.mao&&E<0?40:0)+(1-Math.abs(E))*4;S<o&&(o=S,a={a:f,s:A,p:d,t:M})}return a}chama(t){let e=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),n=e(t);return i=>e(this.nomes[i.nome]||"")===n}ruaPerto(t,e,n){let i=n&&this.chama(n);for(let[s,o]of[...i?[[1,i],[3,i]]:[],[1],[3],[8],[30]]){let a=this.perto(t,e,0,s,o);if(!a)continue;let l=this.P,c=a.p,h=[l[2*c]/2,l[2*c+1]/2],u=[l[2*c+2]/2,l[2*c+3]/2],f=[h[0]+(u[0]-h[0])*a.t,h[1]+(u[1]-h[1])*a.t];if(this.pode(...f))return f}return null}inicia(t,e,n,i){let s=i&&this.perto(t,e,n,1,this.chama(i))||this.perto(t,e,n);if(!s)return!1;let o=this.linha(s.a,s.s),a=s.s>0?s.p-s.a.p0:s.a.p1-2-s.p;return this.rota=[],this.ultima=[s.a,s.s],this.junta(o.slice(Math.max(0,a)),s.a,s.s),this.i=0,this.estende(),this.monta(),!0}traca(t,e,n){let i=e.mao?e.cl<Rg&&e.cl>1?.8:0:Ib[e.cl],s=[];for(let l=0;l<t.length-1;l++){let[c,h]=t[l],[u,f]=t[l+1],d=Math.hypot(u-c,f-h);if(d<.01)continue;let p=Math.max(1,Math.round(d/Pb)),m=-(f-h)/d,g=(u-c)/d;for(let x=0;x<p;x++)s.push([c+(u-c)*x/p+m*i,h+(f-h)*x/p+g*i,e.cl,m,g])}let o=this.chao,a=!o||s.every(([l,c])=>o.pronto(l-15,c-15)&&o.pronto(l+15,c-15)&&o.pronto(l-15,c+15)&&o.pronto(l+15,c+15));return this.centra(s),this.encaixa(s,e.mao),{pts:s,guarda:a}}rua(t,e){let n=this.prontas,i=this.faixa||0,s=n.get(i)||n.set(i,new Map).get(i),o=t.id*2+(e>0?1:0),a=s.get(o);if(a)return a;let{pts:l,guarda:c}=this.traca(this.linha(t,e),t,e);return c&&(s.size>1500&&s.delete(s.keys().next().value),s.set(o,l)),l}junta(t,e,n){let i=t?this.traca(t,e,n).pts:this.rua(e,n),s=this.rota.length;this.rota.push(...i);for(let o=0;o<3;o++)for(let a=Math.max(1,s-6);a<Math.min(this.rota.length-1,s+6);a++){let l=this.rota[a-1],c=this.rota[a+1];this.rota[a]=[(l[0]+c[0]+2*this.rota[a][0])/4,(l[1]+c[1]+2*this.rota[a][1])/4,this.rota[a][2]]}}centra(t){let e=this.chao;if(!e)return;let n=(s,o)=>Math.min(e.borda(s,o),1.7)+Math.min(e.obstaculo(s,o),1.7),i=t.map(([s,o,,a,l])=>{if(!e.pronto(s,o)||e.temDeck(s,o))return 0;let c=n(s,o),h=0;if(c>=3.3)return 0;for(let u=.5;u<=5;u+=.5)for(let f of[u,-u]){let d=n(s+a*f,o+l*f)-.15*u;d>c+.05&&(c=d,h=f)}return h});for(let s=0;s<2;s++)i=i.map((o,a)=>{let l=0,c=0;for(let h=Math.max(0,a-2);h<=Math.min(i.length-1,a+2);h++)l+=i[h],c++;return l/c});t.forEach((s,o)=>{s[0]+=s[3]*i[o],s[1]+=s[4]*i[o]})}pistas(t,e,n,i,s){let o=this.chao;if(!o?.tracos||!o.pronto(t,e)||o.temDeck(t,e))return null;let a=[],l=-1/0;for(let[p,m,g,x,v]of o.tracos(t,e)){let y=p-t,_=m-e;if(Math.abs(g*i-x*n)<.95||Math.abs(y*i-_*n)>8)continue;let M=y*n+_*i;Math.abs(M)>11||(a.push(M),v&&!s&&Math.abs(M)<7&&(l=Math.max(l,M)))}if(!a.length)return null;let c=p=>{let m=.5;for(;m<13&&o.borda(t+n*m*p,e+i*m*p)>.1;)m+=.5;return m*p};a.sort((p,m)=>p-m);let h=[c(-1)],u=[];for(let p of[...a,1/0]){if(u.length&&p-u.at(-1)>.9){let m=u.reduce((g,x)=>g+x,0)/u.length;m-h.at(-1)>1.5&&h.push(m),u=[]}u.push(p)}let f=c(1);f-h.at(-1)<1.5&&h.pop(),h.push(f);let d=[];for(let p=1;p<h.length;p++){let m=(h[p]+h[p-1])/2;h[p]-h[p-1]>2.2&&h[p]-h[p-1]<8&&m>l&&d.push(m)}return d.length?d:null}encaixa(t,e){let n=null,i=t.map(([a,l,,c,h])=>{let u=this.pistas(a,l,c,h,e);if(!u)return null;let f=u[0],d=p=>Math.abs(p)*.4+Math.abs(p-(n??p));for(let p of u)d(p)<d(f)&&(f=p);return n=f});if(n===null)return;let s=i.flatMap((a,l)=>a===null?[]:[l]),o=i.map((a,l)=>{if(a!==null)return a;let c=s.findLast(d=>d<l),h=s.find(d=>d>l),u=c===void 0?i[h]:i[c],f=h===void 0?u:i[h];return c===void 0||h===void 0?u*Math.max(0,1-Math.abs(l-(c??h))/12):u+(f-u)*(l-c)/(h-c)});t.forEach((a,l)=>{let c=0,h=0;for(let u=Math.max(0,l-4);u<=Math.min(t.length-1,l+4);u++)c+=o[u],h++;a[0]+=a[3]*c/h,a[1]+=a[4]*c/h})}destrava(t,e){let n=we*8;if(this.re>0)return this.re-=n,{dir:-Math.sign(e.dir||1)*Math.min(1,Math.abs(e.dir)*2),gas:.55,freio:0,mao:0,re:1};if(Math.abs(t.vel)>2)return this.parado=0,(this.livre+=n)>4&&(this.tentou=0),e;if(this.livre=0,(this.parado+=n)<1.2)return e;if(this.parado=0,++this.tentou<=2)return this.re=1.3,e;this.tentou=0;let[i,s,o]=this.ponto(Math.min(this.rota.length-3,this.i+7));return t.poe(i,s,o,3),e}proxima(){let[t,e]=this.ultima,n=e>0?t.b:t.a,[i,s]=this.da(t,e,2,!0),[o,a]=this.da(t,e,1,!0),l=Math.atan2(o-i,a-s),c=(this.sai.get(n)||[]).filter(([f,d])=>f!==t&&this.pode(...this.da(f,d,3)));if(!c.length)return this.pode(i,s)?[t,-e]:null;let h=c.map(([f,d])=>{let[p,m]=this.da(f,d,0),[g,x]=this.da(f,d,2),v=Math.atan2(g-p,x-m)-l;return v=Math.atan2(Math.sin(v),Math.cos(v)),Math.exp(-v*v/.9)*(1+(6-f.cl)*.12)+.12}),u=Math.random()*h.reduce((f,d)=>f+d,0);for(let f=0;f<c.length;f++)if(u-=h[f],u<=0)return c[f];return c.at(-1)}estende(){let t=!1;for(;this.rota.length-this.i<150;){let e=this.proxima();if(!e)break;this.ultima=e,this.junta(null,e[0],e[1]),t=!0}return this.i>100&&(this.rota.splice(0,this.i-20),this.i=20,t=!0),t}monta(){let t=new Float32Array(this.rota.length*2);this.rota.forEach(([e,n],i)=>{t[2*i]=e,t[2*i+1]=n}),this.pil.pts=t,this.pil.i=this.i}classe(){return this.rota[Math.min(this.rota.length-1,this.i+5)]?.[2]??6}nome(){return this.nomes[this.ultima?.[0].nome]||""}acha(t,e){let n=this.pil.acha(t,e);return this.i=this.pil.i,n}ponto(t){return this.pil.ponto(t)}comando(t,e){(this.pil.pts.length<8||this.acha(t.p[0],t.p[2])>14)&&this.inicia(t.p[0],t.p[2],t.rumo),this.estende()&&this.monta();let n=this.classe()>=Rg?Math.min(e,32):e,i=this.pil.comando(t,n);return this.i=this.pil.i,this.destrava(t,i)}};var _r=(r,t,e)=>Math.min(e,Math.max(t,r)),Cg=r=>Math.atan2(Math.sin(r),Math.cos(r));var Lb={fora:[1/0,-.22,1.2],dentro:[2.5,-.7,.8],capo:[1.5,-.5,.6]},tu=class{constructor(t=()=>null,e=()=>{}){this.guarda=t,this.avisa=e,this.visao="fora",this.alvoG=this.alvoA=this.giro=this.alt=0,this.parada=99,this.tras=!1,this.preso=!1,this.folga=1,this.alvoZ=this.z=_r(+t("camdist")||1,.55,3)}gira(t,e,n=1){let[i,s,o]=Lb[this.visao];this.alvoG=_r(this.alvoG-t*.0032*n,-i,i),this.alvoA=_r(this.alvoA+e*.0032*.8*n,s,o),this.parada=0}zoom(t){this.alvoZ=_r(this.alvoZ*t,.55,3),this.guarda("camdist",this.alvoZ.toFixed(2))}centra(){this.giro=Cg(this.giro),this.alvoG=this.alvoA=0}muda(t){this.visao=t,this.giro=this.alt=this.alvoG=this.alvoA=0}quadro(t,e,n,i){let s=a=>Math.abs(a||0)>.14?a:0;if(i&&i.axes.length>3&&(s(i.axes[2])||s(i.axes[3]))&&this.gira(s(i.axes[2])*t*800,s(i.axes[3])*t*600),(this.parada+=t)>3&&!this.segura&&!n&&e>3&&(this.alvoG||this.alvoA)){if(Math.abs(this.alvoG)>Math.PI){let l=Cg(this.alvoG);this.giro+=l-this.alvoG,this.alvoG=l}let a=Math.exp(-t*1.6);this.alvoG*=a,this.alvoA*=a,Math.abs(this.alvoG)+Math.abs(this.alvoA)<.002&&(this.alvoG=this.alvoA=0)}let o=1-Math.exp(-t*22);this.giro+=(this.alvoG-this.giro)*o,this.alt+=(this.alvoA-this.alt)*o,this.z+=(this.alvoZ-this.z)*(1-Math.exp(-t*12))}get olhar(){return this.tras?Math.PI:this.giro}get altura(){return this.tras?0:this.alt}livre(t,e,n,i){let s=1,o=i.distanceTo(n),a=Math.ceil(o/.4);if(i.y-n.y<9&&!e.deck?.(n.x,n.z))for(let c=1;c<=a;c++){let h=c/a;if(h*o>1.2&&e.obstaculo(n.x+(i.x-n.x)*h,n.z+(i.z-n.z)*h)<.45){s=Math.min(1,Math.max(2.6/o,(c-1)/a));break}}let l=e.tunel?.(n.x,n.z);if(l&&l.f<-1.5)for(let c=1;c<=a;c++){let h=c/a,u=e.tunel(n.x+(i.x-n.x)*h,n.z+(i.z-n.z)*h);if(!u||u.m<.5){s=Math.min(s,Math.max(1.5/o,(c-1)/a));break}}return this.folga=s<this.folga?s:this.folga+(s-this.folga)*(1-Math.exp(-t*3)),this.folga}liga(t,e){let n=null,i=0,s=0,o=0,a=()=>{n=null,this.segura=!1,t.classList.remove("arrasta")};t.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("wheel",l=>{t.contains(l.target)&&(l.preventDefault(),e()&&this.zoom(Math.exp(_r(l.deltaY*(l.deltaMode?30:1),-120,120)*.0014)))},{passive:!1}),t.addEventListener("pointerdown",l=>{if(!(n!==null||!e())){if(l.button===1)return l.preventDefault(),this.centra();n=l.pointerId,i=l.clientX,s=l.clientY,o=0,this.segura=!0,this.preso||t.classList.add("arrasta")}}),addEventListener("pointermove",l=>{if(this.preso){l.pointerType==="mouse"&&this.gira(_r(l.movementX,-200,200),_r(l.movementY,-200,200),.8);return}if(l.pointerId!==n)return;let c=l.clientX-i,h=l.clientY-s;i=l.clientX,s=l.clientY,o+=Math.hypot(c,h),this.gira(c,h,l.pointerType==="mouse"?1.3:1.9)}),addEventListener("pointerup",l=>{if(l.pointerId===n&&(a(),!(l.pointerType!=="mouse"||l.button!==0))){if(this.preso)document.exitPointerLock();else if(o<5)try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}),addEventListener("pointercancel",l=>{l.pointerId===n&&a()}),addEventListener("blur",()=>{a(),this.tras=!1}),document.addEventListener("pointerlockchange",()=>{this.preso=document.pointerLockElement===t,this.avisa(this.preso)})}};var Db=new Set(["de","da","do","das","dos","e","mg","minas","gerais","brasil","no","numero","belo","horizonte","bh"]),ic=new Set(["rua","avenida","praca","alameda","travessa","rodovia","estrada","beco","viaduto","largo","bairro"]),Nb={r:"rua",av:"avenida",ave:"avenida",pc:"praca",pca:"praca",al:"alameda",tv:"travessa",trav:"travessa",rod:"rodovia",est:"estrada",bc:"beco",dr:"doutor",dra:"doutora",prof:"professor",profa:"professora",sta:"santa",sto:"santo",cel:"coronel",pres:"presidente",gov:"governador",eng:"engenheiro",pe:"padre",gal:"general",cap:"capitao",sen:"senador",dep:"deputado",des:"desembargador",min:"ministro",vl:"vila",jd:"jardim"},Ub=r=>r.replace(/ph/g,"f").replace(/th/g,"t").replace(/z/g,"s").replace(/y/g,"i").replace(/([a-z])\1/g,"$1"),Fb=r=>r.replace(/\b\d{5}-?\d{3}\b/g," ").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(t=>Nb[t]??t),jd=r=>{let t=Fb(r),e=t.filter(n=>!Db.has(n));return(e.length?e:t).map(n=>ic.has(n)?n:Ub(n))};function Ob(r){let t=[],e=0,n=0,i=0;for(let s=0;s<r.length;s+=3)e+=r[s],n+=r[s+1],i+=r[s+2],t.push({num:e,x:n,z:i});return t}function zb(r,t){let e=[...r.nome],n=0,i=0,s=null;for(let o of t){let a=/^\d+$/.test(o),l=e.indexOf(o),c=l>=0||a?l:e.findIndex(h=>h.startsWith(o));if(c>=0)e.splice(c,1),n+=l>=0?10:6,i++;else if(r.tipos.includes(o))n+=4;else if(a)s??=+o;else if(ic.has(o))n-=4;else if(r.lugar.some(h=>h.startsWith(o)))n+=3;else return null}return i?{pontos:n-3*e.length,pedido:s}:null}function Yd(r,t=[]){let e=(i,s,o,a)=>{let l=jd(s);return{tipo:i,n:s,sub:o,d:a,tipos:i==="bairro"?["bairro"]:l.filter(c=>ic.has(c)),nome:l.filter(c=>!ic.has(c)),lugar:i==="rua"?jd(o):[]}},n=[...t.map(([i,s,o])=>e("bairro",i,"bairro",[s,o])),...(r?.lugares||[]).map(([i,s,o,a])=>e("lugar",i,s,[o,a])),...(r?.ruas||[]).map(([i,s,o])=>e("rua",i,s,o))];return i=>{let s=jd(i);if(!s.some(a=>a.length>=2&&!ic.has(a)))return[];let o=[];for(let a of n){let l=zb(a,s);!l||l.pedido!==null&&a.tipo!=="rua"||o.push({it:a,pedido:l.pedido,pontos:l.pontos+(a.tipo==="rua"?Math.min(2,a.d.length/600):a.tipo==="lugar"?3.5:3)})}return o.sort((a,l)=>l.pontos-a.pontos).slice(0,500).map(({it:a,pedido:l,pontos:c})=>{if(a.tipo!=="rua")return{nome:a.n,sub:a.sub,x:a.d[0],z:a.d[1],pontos:c};let h=Ob(a.d),u=l===null?h[h.length>>1]:h.reduce((p,m)=>Math.abs(m.num-l)<Math.abs(p.num-l)?m:p),f=l===null?0:Math.abs(u.num-l),d=[f?u.num?`o ${l} n\xE3o aparece; o mais perto \xE9 o ${u.num}`:"rua sem numera\xE7\xE3o":"",a.sub].filter(Boolean).join(" \xB7 ");return{nome:a.n+(l!==null&&u.num?", "+u.num:""),sub:d,x:u.x,z:u.z,rua:a.n,pontos:c-(f?2+Math.min(5,f/50):0)}}).sort((a,l)=>l.pontos-a.pontos).slice(0,7)}}var Pg=[4,4,3.4,3,2.6,2,1.6,1.3],Bb=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],kb=4,Ig=9,Hb=`#mapao{position:fixed;inset:0;z-index:20;background:#1d2026;pointer-events:auto;opacity:1}#mapao canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#mapao canvas:active{cursor:grabbing}
#mapao .topo{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:12px;right:12px;display:flex;gap:8px;max-width:560px;margin:0 auto}#mapao .busca{flex:1;min-width:0;position:relative}
#mapao input{width:100%;height:48px;padding:0 14px;border:0;border-radius:10px;font:700 16px Overpass,system-ui,sans-serif;background:#fff;color:#111214;user-select:text;-webkit-user-select:text}#mapao input::placeholder{color:#5c616b;opacity:1}#mapao input:focus-visible{outline:3px solid var(--lar,#ff6a13)}
#mapao button{min-width:48px;height:48px;padding:0 14px;border-radius:10px;background:#0b0d11;color:#fff;pointer-events:auto}
#mapao ul{position:absolute;top:54px;left:0;right:0;margin:0;padding:0;list-style:none;background:#fff;color:#111214;border-radius:10px;overflow:auto;max-height:min(420px,calc(100dvh - 90px));box-shadow:0 8px 30px rgba(0,0,0,.5)}#mapao li{min-height:48px;padding:8px 14px;cursor:pointer;font-weight:700;line-height:1.25}#mapao li+li{border-top:1px solid #e4e6ea}#mapao li small{display:block;font-weight:500;font-size:14px;color:#4b505a}#mapao li[aria-selected=true]{background:#ffe3d1}#mapao li.nada{cursor:default;font-weight:500}
#mapao .zoom{position:absolute;right:12px;bottom:calc(env(safe-area-inset-bottom) + 16px);display:grid;gap:8px}#mapao .zoom button{font-size:24px;padding:0}#mapao .zoom svg{width:22px;height:22px;display:block;margin:auto}
@media(max-width:560px){#mapao .topo{left:8px;right:8px}}`,ci=(r,t={},...e)=>{let n=Object.assign(document.createElement(r),t);return n.append(...e),n},eu=class{constructor({nav:t,cid:e,indice:n,bairros:i,vai:s,enderecos:o,seta:a,trilha:l,alvo:c}){Object.assign(this,{nav:t,cid:e,bairros:i,vai:s,enderecos:o,seta:a,trilha:l,alvo:c,tela:null,busca:null}),document.head.append(ci("style",{textContent:Hb}));let h=e;this.lim=[h.ox-h.cx,h.cy-h.y1,h.x1-h.cx,h.cy-h.oy],this.quads=n.map(f=>{let[d,p]=f.split("_").map(Number);return[h.ox+d*h.lado-h.cx,h.cy-h.oy-(p+1)*h.lado]});let u=t.P;this.ar=Pg.map(()=>[]);for(let f of t.E){let d=1e9,p=1e9,m=-1e9,g=-1e9;for(let x=f.p0;x<f.p1;x++){let v=u[2*x]/2,y=u[2*x+1]/2;d=Math.min(d,v),m=Math.max(m,v),p=Math.min(p,y),g=Math.max(g,y)}this.ar[Math.min(7,f.cl)].push({a:f,x0:d,z0:p,x1:m,z1:g})}}abre(t){if(this.tela)return;this.onde=t,this.cv=ci("canvas",{title:"Toque onde quer dirigir"}),this.cx=this.cv.getContext("2d"),this.campo=ci("input",{type:"search",placeholder:"Rua e n\xFAmero, bairro ou lugar",autocomplete:"off",spellcheck:!1,enterKeyHint:"go"}),this.lista=ci("ul",{id:"achados",hidden:!0});for(let[l,c]of Object.entries({role:"combobox","aria-label":"Buscar endere\xE7o, bairro ou lugar","aria-controls":"achados","aria-expanded":"false"}))this.campo.setAttribute(l,c);this.lista.setAttribute("role","listbox");let e=(l,c,h)=>{let u=ci("button",{type:"button",innerHTML:l,onclick:h});return u.setAttribute("aria-label",c),u},n=l=>this.zoom(l,innerWidth/2,innerHeight/2);this.tela=ci("div",{id:"mapao"},this.cv,ci("div",{className:"zoom"},e("+","Aproximar",()=>n(1.8)),e("\u2212","Afastar",()=>n(1/1.8)),e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="6"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>',"Onde estou",()=>{[this.x,this.z]=this.onde,this.s=Math.max(this.s,.35),this.pede()})),ci("div",{className:"topo"},ci("div",{className:"busca"},this.campo,this.lista),e("Fechar","Fechar o mapa",()=>this.fecha()))),document.body.append(this.tela),this.gestos(),this.digita(),this.redim=()=>this.ajusta(),addEventListener("resize",this.redim);let[i,s,o,a]=this.lim;this.x=(i+o)/2,this.z=(s+a)/2,this.s=0,this.ajusta(),this.enderecos().then(l=>this.busca=Yd(l,this.bairros)).catch(()=>this.busca=Yd(null,this.bairros)).then(()=>{this.tela&&this.campo.value&&this.mostra()})}fecha(){if(!this.tela)return;let t=this.tela;this.tela=null,removeEventListener("resize",this.redim),cancelAnimationFrame(this.raf),this.raf=0,t.remove()}ajusta(){let t=this.dpr=Math.min(2,devicePixelRatio||1),[e,n,i,s]=this.lim;this.W=innerWidth,this.H=innerHeight,this.cv.width=this.W*t,this.cv.height=this.H*t,this.min=Math.min((this.W-24)/(i-e),(this.H-96)/(s-n)),this.s=Math.max(this.s,this.min),this.pede()}mundo(t,e){return[this.x+(t-this.W/2)/this.s,this.z+(e-this.H/2)/this.s]}zoom(t,e,n){let[i,s]=this.mundo(e,n);this.s=Math.min(kb,Math.max(this.min,this.s*t)),this.x=i-(e-this.W/2)/this.s,this.z=s-(n-this.H/2)/this.s,this.pede()}gestos(){let t=this.cv,e=new Map,n=0;t.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Math.exp(-Math.max(-120,Math.min(120,s.deltaY*(s.deltaMode?30:1)))*.0032),s.clientX,s.clientY)},{passive:!1}),t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),e.size||(n=0),e.set(s.pointerId,[s.clientX,s.clientY]),e.size>1&&(n=99),this.campo.blur(),this.lista.hidden=!0}),t.addEventListener("pointermove",s=>{let o=e.get(s.pointerId);if(!o)return;let a=[s.clientX,s.clientY],l=a[0]-o[0],c=a[1]-o[1];if(n+=Math.hypot(l,c),e.size===1){e.set(s.pointerId,a),n>Ig&&(this.x-=l/this.s,this.z-=c/this.s,this.pede());return}let h=[...e].find(([d])=>d!==s.pointerId)[1],u=Math.hypot(o[0]-h[0],o[1]-h[1]),f=Math.hypot(a[0]-h[0],a[1]-h[1]);e.set(s.pointerId,a),this.x-=l/2/this.s,this.z-=c/2/this.s,u>5&&this.zoom(f/u,(a[0]+h[0])/2,(a[1]+h[1])/2)});let i=s=>{if(!e.delete(s.pointerId)||e.size||s.type!=="pointerup"||n>Ig)return;let[o,a]=this.mundo(s.clientX,s.clientY);this.vaiPara({x:o,z:a})};for(let s of["pointerup","pointercancel"])t.addEventListener(s,i)}vaiPara(t){this.fecha(),this.vai(t.x,t.z,t)}digita(){let t=this.campo,e;t.addEventListener("input",()=>{clearTimeout(e),e=setTimeout(()=>this.tela&&this.mostra(),90)}),t.addEventListener("focus",()=>{t.value&&this.mostra()});for(let n of["keyup","keypress"])t.addEventListener(n,i=>i.stopPropagation());t.addEventListener("keydown",n=>{if(n.stopPropagation(),n.key==="Escape")return this.fecha();if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let i=this.achados?.length||0;i&&this.marca((this.sel+(n.key==="ArrowDown"?1:i-1))%i)}if(n.key==="Enter"){clearTimeout(e);let i=this.sel;this.mostra();let s=this.achados?.[i]||this.achados?.[0];s&&this.vaiPara(s)}})}mostra(){let t=this.campo.value.trim(),e=this.lista,n=i=>e.replaceChildren(ci("li",{className:"nada",textContent:i}));if(this.achados=[],this.sel=0,e.hidden=t.length<2,this.campo.setAttribute("aria-expanded",!e.hidden),!e.hidden){if(!this.busca)return n("Carregando os endere\xE7os\u2026");if(this.achados=this.busca(t),!this.achados.length)return n("N\xE3o achei. Confira o nome ou toque no mapa.");e.replaceChildren(...this.achados.map((i,s)=>{let o=ci("li",{id:"ach"+s,onclick:()=>this.vaiPara(i)},i.nome,ci("small",{textContent:i.sub}));return o.setAttribute("role","option"),o})),this.marca(0)}}marca(t){this.sel=t,[...this.lista.children].forEach((e,n)=>e.setAttribute("aria-selected",n===t)),this.campo.setAttribute("aria-activedescendant","ach"+t),this.lista.children[t]?.scrollIntoView({block:"nearest"})}pede(t=!1){this.tela&&(clearTimeout(this.fim),t||(this.fim=setTimeout(()=>this.pede(!0),140)),this.raf||=requestAnimationFrame(()=>{this.raf=0,this.tela&&this.desenha(t)}))}desenha(t){let[e,n,i,s]=this.lim;this.x=Math.min(i,Math.max(e,this.x)),this.z=Math.min(s,Math.max(n,this.z)),this.s<=this.min*1.001&&(this.x=(e+i)/2,this.z=(n+s)/2-30/this.s);let o=this.cx,a=this.dpr,l=this.s,c=l*a,h=this.nav.P,[u,f]=this.mundo(0,0),[d,p]=this.mundo(this.W,this.H),m=b=>b.x1>u&&b.x0<d&&b.z1>f&&b.z0<p,g=this.cid.lado;o.setTransform(1,0,0,1,0,0),o.fillStyle="#1d2026",o.fillRect(0,0,this.cv.width,this.cv.height),o.fillStyle="#34383f";for(let[b,E]of this.quads)b+g>u&&b<d&&E+g>f&&E<p&&o.fillRect((b-u)*c,(E-f)*c,g*c+1,g*c+1);o.lineCap=o.lineJoin="round";let x=Math.min(1,Math.max(0,Math.log(l/.03)/Math.log(40)));for(let b=7;b>=0;b--)if(!(!t&&l<.12&&b>4)){o.strokeStyle=Bb[b],o.globalAlpha=b<5?.95:.45+.5*x,o.lineWidth=Math.max(.6,Pg[b]*(.35+1.1*x)*a,(b<5?9:6)*c*x),o.beginPath();for(let E of this.ar[b])if(m(E))for(let A=E.a.p0;A<E.a.p1;A++){let S=(h[2*A]/2-u)*c,T=(h[2*A+1]/2-f)*c;A===E.a.p0?o.moveTo(S,T):o.lineTo(S,T)}o.stroke()}o.globalAlpha=1,o.textAlign="center",o.textBaseline="middle";let v=[],y=(b,E,A,S)=>v.some(T=>Math.abs(T[0]-b)<T[2]+A&&Math.abs(T[1]-E)<T[3]+S)?!1:(v.push([b,E,A,S]),!0),_=(b,E,A,S=0)=>{o.save(),o.translate(E,A),o.rotate(S),o.strokeStyle="rgba(16,18,22,.88)",o.lineWidth=3.5*a,o.strokeText(b,0,0),o.fillText(b,0,0),o.restore()},M=b=>[(b[0]-u)*c,(b[1]-f)*c];if(this.lento?.desenhaTudo(o,M,2.6*a),this.trilha?.(o,this.pts,M,5*a),this.fimRota&&this.alvo?.(o,...M(this.fimRota),9*a),this.onde&&this.seta(o,(this.onde[0]-u)*c,(this.onde[1]-f)*c,this.onde[2],10*a),o.fillStyle="#fff",o.font=`700 ${Math.round((12+4*x)*a)}px Overpass, system-ui, sans-serif`,l<1.2)for(let[b,E,A,S]of this.bairros){if(Math.sqrt(S)*100*l<24)break;let T=(E-u)*c,R=(A-f)*c,C=o.measureText(b).width/2+5*a;T>C&&T<this.cv.width-C&&R>0&&R<this.cv.height&&y(T,R,C,10*a)&&_(b,T,R)}if(l>.3&&t){o.font=`500 ${13*a}px Overpass, system-ui, sans-serif`,o.fillStyle="#ffe9c9";let b=new Map;this.ar.forEach((E,A)=>{if(l>(A<5?.3:.7))for(let S of E)m(S)&&this.nomeDaRua(S,o,c,u,f,b,y,_)})}}nomeDaRua({a:t},e,n,i,s,o,a,l){let c=this.nav.nomes[t.nome];if(!c)return;let h=this.nav.P,u=this.dpr,f=0,d=0;for(let b=t.p0;b<t.p1-1;b++){let E=Math.hypot(h[2*b+2]-h[2*b],h[2*b+3]-h[2*b+1]);E>f&&(f=E,d=b)}let p=e.measureText(c).width;if(f/2*n<p*.8)return;let m=((h[2*d]+h[2*d+2])/4-i)*n,g=((h[2*d+1]+h[2*d+3])/4-s)*n,x=o.get(c)||[];if(x.some(([b,E])=>Math.hypot(b-m,E-g)<320*u))return;let v=Math.atan2(h[2*d+3]-h[2*d+1],h[2*d+2]-h[2*d]);v>Math.PI/2&&(v-=Math.PI),v<-Math.PI/2&&(v+=Math.PI);let y=Math.abs(Math.cos(v)),_=Math.abs(Math.sin(v)),M=8*u;a(m,g,p/2*y+M*_,p/2*_+M*y)&&(o.set(c,[...x,[m,g]]),l(c,m,g,v))}};var nu=[130,220,380,650,1100],Lg=[4,4,3.4,3,2.6,2,1.6,1.3],Vb=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],iu=class{constructor(t,e,n,i,s,o,a){this.nav=t,this.t=9,this.guarda=a,this.z=nu[+a("zoom")]&&a("zoom")!==null?+a("zoom"):2,this.mapa=new eu({nav:t,cid:e,indice:n,bairros:s,vai:i,enderecos:o,seta:Ug,trilha:Dg,alvo:Ng});let l=matchMedia("(pointer: coarse)").matches,c=l?104:168;this.cv=Object.assign(document.createElement("canvas"),{width:c*2,height:c*2,title:"Abrir o mapa de BH"}),Object.assign(this.cv.style,{position:"fixed",width:c+"px",height:c+"px",borderRadius:"50%",cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.45)",border:"2px solid rgba(255,255,255,.75)",background:"#2b2f36",...l?{left:"12px",top:"calc(env(safe-area-inset-top) + 64px)"}:{right:"16px",bottom:"16px"}}),this.cv.className="ui",this.cv.addEventListener("click",()=>this.mapa.abre(this.ultimo)),this.cv.addEventListener("wheel",f=>{f.preventDefault(),Math.abs(this.roda=(this.roda||0)+f.deltaY)>60&&(this.zoom(Math.sign(this.roda)),this.roda=0)},{passive:!1});let h=document.getElementById("aviso");h?h.before(this.cv):document.body.append(this.cv),this.cx=this.cv.getContext("2d");let u=document.createElement("div");u.className="ui",Object.assign(u.style,{position:"fixed",display:"grid",gap:"6px",...l?{left:c+20+"px",top:"calc(env(safe-area-inset-top) + 70px)"}:{right:c+26+"px",bottom:"52px"}}),this.bts=[["+","Aproximar o mapa",-1],["\u2212","Afastar o mapa",1]].map(([f,d,p])=>{let m=Object.assign(document.createElement("button"),{type:"button",textContent:f,onclick:()=>{this.zoom(p),m.blur()}});return m.setAttribute("aria-label",d),Object.assign(m.style,{width:"44px",height:"44px",borderRadius:"50%",background:"rgba(12,14,18,.72)",fontSize:"22px",padding:0}),u.append(m),m}),this.cv.before(u),this.zoom(0)}zoom(t){this.z=Math.min(nu.length-1,Math.max(0,this.z+t)),this.t=9,t&&this.guarda("zoom",this.z),this.bts.forEach((e,n)=>e.style.opacity=this.z===(n?nu.length-1:0)?.4:1)}quadro(t,e,n,i){if((this.t+=t)<1/6)return;this.t=0;let s=nu[this.z],o=this.cx,a=this.cv.width,l=a/2/s,c=Math.min(1.5,Math.max(.55,(380/s)**.6)),h=this.nav.P;o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(a/2,a/2,a/2,0,7),o.clip(),o.fillStyle="#2b2f36",o.fillRect(0,0,a,a),o.lineCap=o.lineJoin="round";let u=new Set,f=Lg.map(()=>[]);for(let d=-s;d<=s+50;d+=50)for(let p=-s;p<=s+50;p+=50)for(let m of this.nav.grade.get(this.nav.cel(e+d,n+p))||[])u.has(m.id)||(u.add(m.id),f[Math.min(7,m.cl)].push(m));for(let d=7;d>=0;d--){o.strokeStyle=Vb[d],o.lineWidth=Lg[d]*c*a/200,o.beginPath();for(let p of f[d])for(let m=p.p0;m<p.p1;m++){let g=a/2+(h[2*m]/2-e)*l,x=a/2+(h[2*m+1]/2-n)*l;m===p.p0?o.moveTo(g,x):o.lineTo(g,x)}o.stroke()}if(this.lento?.desenha(o,e,n,s,d=>[a/2+(d[0]-e)*l,a/2+(d[1]-n)*l],3.2*c*a/200),Dg(o,this.trilha,d=>[a/2+(d[0]-e)*l,a/2+(d[1]-n)*l],a/34),this.fim){let d=(this.fim[0]-e)*l,p=(this.fim[1]-n)*l,m=Math.hypot(d,p),g=a/2-a/16;m>g&&(d*=g/m,p*=g/m),Ng(o,a/2+d,a/2+p,a/26)}Ug(o,a/2,a/2,i,a/18),o.restore()}segue(t,e){this.trilha=this.mapa.pts=t,this.fim=this.mapa.fimRota=e}mostra(t){this.lento=this.mapa.lento=t}onde(t,e,n){this.ultimo=[t,e,n],this.mapa.onde=this.ultimo}some(t){this.cv.style.display=t?"none":""}};function Dg(r,t,e,n){t?.length&&(r.save(),r.lineCap=r.lineJoin="round",r.beginPath(),t.forEach((i,s)=>r[s?"lineTo":"moveTo"](...e(i))),r.strokeStyle="rgba(20,12,6,.8)",r.lineWidth=n*1.7,r.stroke(),r.strokeStyle="#ff6a13",r.lineWidth=n,r.stroke(),r.restore())}function Ng(r,t,e,n){r.beginPath(),r.arc(t,e,n,0,7),r.fillStyle="#fff",r.fill(),r.beginPath(),r.arc(t,e,n*.55,0,7),r.fillStyle="#ff6a13",r.fill()}function Ug(r,t,e,n,i){let s=Math.sin(n),o=Math.cos(n);r.beginPath(),r.moveTo(t+s*i*1.3,e+o*i*1.3),r.lineTo(t-s*i*.8+o*i*.8,e-o*i*.8-s*i*.8),r.lineTo(t-s*i*.35,e-o*i*.35),r.lineTo(t-s*i*.8-o*i*.8,e-o*i*.8+s*i*.8),r.closePath(),r.fillStyle="#ff7a1a",r.strokeStyle="#fff",r.lineWidth=i/4,r.fill(),r.stroke()}var su=class{constructor(t,e){let[n,i]=t.n,s=Kt(t.h,Int16Array),o=new Float32Array(n*i*3),a=new Uint32Array((n-1)*(i-1)*6);for(let d=0;d<i;d++)for(let p=0;p<n;p++){let m=d*n+p;o[3*m]=t.x0+p*t.passo,o[3*m+1]=s[m]/10-1,o[3*m+2]=t.z0+d*t.passo}let l=0;for(let d=0;d<i-1;d++)for(let p=0;p<n-1;p++){let m=d*n+p,g=m+1,x=m+n,v=x+1;a.set([m,x,g,g,x,v],l),l+=6}let c=16,h=[];for(let d=0;d<i-1;d+=c)for(let p=0;p<n-1;p+=c)h.push([d,p]);let u=new Jt;u.setAttribute("position",new se(o,3)),u.setIndex(new se(a,1)),u.computeVertexNormals(),this.c=e,this.nx=Math.round((e.x1-e.ox)/e.lado),this.ny=Math.round((e.y1-e.oy)/e.lado),this.mask=new vn(new Uint8Array(this.nx*this.ny),this.nx,this.ny,lo),this.mask.needsUpdate=!0;let f=new Rn({color:8157807});f.onBeforeCompile=d=>{Object.assign(d.uniforms,{uMask:{value:this.mask},uGrade:{value:new fe(e.cx-e.ox,e.cy-e.oy,e.lado,0)},uN:{value:new At(this.nx,this.ny)}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMundo = (modelMatrix * vec4(position, 1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN;`).replace("void main() {",`void main() {
  vec2 q = floor(vec2(vMundo.x + uGrade.x, uGrade.y - vMundo.z) / uGrade.z);
  if (texture2D(uMask, (q + .5) / uN).r > .5) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .85 + .3 * fract(sin(dot(floor(vMundo.xz / 37.), vec2(12.9898, 78.233))) * 43758.5453);`)},f.customProgramCacheKey=()=>"horizonte",this.cena=new Qt,this.cena.matrixAutoUpdate=!1,this.chaves="";for(let[d,p]of h){let m=[],g=new Ze,x=new O;for(let _=d;_<Math.min(i-1,d+c);_++){let M=(_*(n-1)+p)*6,b=(_*(n-1)+Math.min(n-1,p+c))*6;for(let E=M;E<b;E++)m.push(a[E]),g.expandByPoint(x.fromArray(o,a[E]*3))}let v=new Jt;v.setAttribute("position",u.attributes.position),v.setAttribute("normal",u.attributes.normal),v.setIndex(new se(new Uint32Array(m),1)),v.boundingBox=g,v.boundingSphere=g.getBoundingSphere(new dn);let y=new re(v,f);y.renderOrder=-1,y.matrixAutoUpdate=!1,this.cena.add(y)}}atualiza(t){let e=t.slice().sort().join();if(e===this.chaves)return;this.chaves=e;let n=this.mask.image.data;n.fill(0);for(let i of t){let[s,o]=i.split("_").map(Number);s>=0&&o>=0&&s<this.nx&&o<this.ny&&(n[o*this.nx+s]=255)}this.mask.needsUpdate=!0}},ru=class{constructor(t,e,n,i=2600){let s=Kt(t.d,Int16Array),o=n?350:0,a=new kt,l=new Ye,c=new O(0,1,0),h=new Tt,u=[];for(let g=0;g<s.length;g+=7)s[g+5]>=o&&u.push(g);let f=new nn(1,1,1).translate(0,.5,0),d=new Rn,p=e.c;d.onBeforeCompile=g=>{Object.assign(g.uniforms,{uMask:{value:e.mask},uGrade:{value:new fe(p.cx-p.ox,p.cy-p.oy,p.lado,i)},uN:{value:new At(e.nx,e.ny)}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN; varying float vAndar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 cIn = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; vec2 q = floor(vec2(cIn.x + uGrade.x, uGrade.y - cIn.z) / uGrade.z);
  vAndar = transformed.y * instanceMatrix[1][1] / 3.1;
  if (texture2D(uMask, (q + .5) / uN).r > .5 || distance(cIn, cameraPosition) > uGrade.w) transformed = vec3(0.);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vAndar;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .82 + .18 * step(.35, fract(vAndar));`)},d.customProgramCacheKey=()=>"silhuetas";let m=new Map;for(let g of u){let x=Math.floor(s[g]/1e3)*4096+Math.floor(s[g+1]/1e3);(m.get(x)||m.set(x,[]).get(x)).push(g)}this.cena=new Qt,this.cena.matrixAutoUpdate=!1,this.longe=i;for(let g of m.values()){let x=new pn(f,d,g.length);g.forEach((v,y)=>{l.setFromAxisAngle(c,s[v+4]/100),a.compose(new O(s[v],s[v+6]/10-.5,s[v+1]),l,new O(Math.max(4,s[v+2]/10),s[v+5]/10+.5,Math.max(4,s[v+3]/10))),x.setMatrixAt(y,a);let _=Math.sin(v*12.9898)*43758.5453%1;h.setHSL(.09+.05*_,.08+.1*Math.abs(_),.55+.2*Math.abs(_)),x.setColorAt(y,h)}),x.computeBoundingSphere(),x.matrixAutoUpdate=!1,this.cena.add(x)}}corta(t){for(let e of this.cena.children)e.visible=e.boundingSphere.center.distanceTo(t)-e.boundingSphere.radius<this.longe}};var as={carro:{meia:.86,frente:1.98,tras:-2.3,eixoF:1.16,eixoT:-1.47,massa:1060,chance:38},hatch:{meia:.84,frente:1.9,tras:-1.95,eixoF:1.22,eixoT:-1.25,massa:980,chance:22},utilitario:{meia:.9,frente:2.1,tras:-2.2,eixoF:1.32,eixoT:-1.35,massa:1400,chance:16},moto:{meia:.36,frente:.95,tras:-1,eixoF:.66,eixoT:-.63,massa:190,chance:14,anda:1.12},onibus:{meia:1.25,frente:5.9,tras:-5.9,eixoF:3.3,eixoT:-2.9,massa:14e3,chance:6,anda:.8,classe:4,acel:.7},caminhao:{meia:1.15,frente:3.4,tras:-3.6,eixoF:2.3,eixoT:-2.1,massa:7e3,chance:4,anda:.82,classe:4,acel:.7}},Fg=[[15,.74,.74,.72],[15,.46,.48,.5],[12,.17,.18,.19],[13,.022,.023,.026],[11,.42,.022,.025],[5,.17,.012,.022],[8,.028,.085,.3],[5,.1,.25,.42],[4,.02,.085,.055],[4,.3,.24,.16],[3,.5,.22,.02],[3,.13,.075,.045],[2,.55,.42,.04]],Gb=[[.03,.16,.42],[.5,.33,.02],[.02,.24,.1],[.45,.05,.04]],Wb=(r,t)=>{let e=r*t.reduce((n,i)=>n+i[0],0);for(let[n,...i]of t)if((e-=n)<0)return i;return t[0].slice(1)},zg=(r,t)=>r==="onibus"?Gb[t*4|0]:Wb(t,r==="caminhao"?Fg.slice(0,7):Fg),Ns=[.02,.028,.035,0],Bn=[.018,.018,.02,0],Sn=[1,1,1,1],ou=[.3,.31,.32,0],yr=[.72,.72,.7,0],sc=[.62,.66,.7,0],rc=[.5,.012,.012,0],jn=class{constructor(){this.p=[],this.c=[],this.l=[]}face(t,e,n=0){for(let i=1;i<t.length-1;i++)for(let s of[t[0],t[i],t[i+1]])this.p.push(...s),this.c.push(...e),this.l.push(n)}caixa(t,e,n,i,s,o,a,l){let c=(u,f,d)=>[u?e:t,f?i:n,d?o:s],h=(...u)=>this.face(u.map(f=>c(...f)),a,l);h([0,0,1],[1,0,1],[1,1,1],[0,1,1]),h([1,0,0],[0,0,0],[0,1,0],[1,1,0]),h([1,0,1],[1,0,0],[1,1,0],[1,1,1]),h([0,0,0],[0,0,1],[0,1,1],[0,1,0]),h([0,1,1],[1,1,1],[1,1,0],[0,1,0])}roda(t,e,n,i,s=!1){let o=t,a=12,l=Math.sign(t),c=h=>[Math.cos(h/a*6.2832)*n,Math.sin(h/a*6.2832)*n];for(let h=0;h<a;h++){let[u,f]=c(h),[d,p]=c(h+1),m=t,g=t-l*i,x=[[m,n+f,e+u],[m,n+p,e+d],[g,n+p,e+d],[g,n+f,e+u]];this.face(l>0?x:x.reverse(),Bn);let v=[[m,n,e],[m,n+p,e+d],[m,n+f,e+u]],y=[[m+l*.01,n,e],[m+l*.01,n+p*.62,e+d*.62],[m+l*.01,n+f*.62,e+u*.62]];this.face(l>0?v:v.reverse(),Bn),this.face(l>0?y:y.reverse(),ou)}if(s)for(let h=0;h<5;h++){let u=(h+.5)/5*6.2832,f=(p,m)=>[o+l*.016,n+Math.sin(u+p)*n*m,e+Math.cos(u+p)*n*m],d=[f(-.34,.56),f(.34,.56),f(.2,.2),f(-.2,.2)];this.face(l>0?d.reverse():d,Bn)}}casco(t){let e=([a,l,c,h,u,f])=>[[u*.9,l,a],[u,l+(c-l)*.45,a],[u*.97,c,a],[f,Math.max(c,h-.06),a],[f*.86,Math.max(c,h),a]],n=t.map(e),i=a=>[-a[0],a[1],a[2]];for(let a=0;a<t.length-1;a++){let l=n[a],c=n[a+1],h=(d=>d[3]-d[2]>.1),u=h(t[a])&&h(t[a+1]),f=h(t[a])!==h(t[a+1]);for(let d=0;d<4;d++){let p=d===2&&(u||f)?Ns:Sn;this.face([l[d],l[d+1],c[d+1],c[d]],p),this.face([i(c[d]),i(c[d+1]),i(l[d+1]),i(l[d])],p)}this.face([l[4],i(l[4]),i(c[4]),c[4]],f?Ns:Sn),this.face([l[0],c[0],i(c[0]),i(l[0])],Bn)}let s=n.at(-1),o=n[0];this.face([...s,...[...s].reverse().map(i)],Sn),this.face([...[...o].reverse(),...o.map(i)],Sn)}carroceria(t,{rodas:e,r:n,porta:i,retro:s}){let o=([p,m,g,x,v,y])=>{let _=x-g>.1,M=_?y:Math.min(y,v*.9),b=Math.max(g,x);return[[v*.88,m,p],[v*.975,m+.09,p],[v,m+(g-m)*.5,p],[v*.985,g-.09,p],[v*.94,g,p],[M,b-(_?.055:-.008),p],[M*.86,b+(_?0:.016),p],[0,b+(_?.022:.028),p]]},a=t.map(o),l=p=>[-p[0],p[1],p[2]],c=p=>p[3]-p[2]>.1;for(let p=0;p<t.length-1;p++){let m=a[p],g=a[p+1],x=c(t[p])!==c(t[p+1]);for(let v=0;v<7;v++){let y=v===0?Bn:v===4&&t[p][6]||v===6&&x?Ns:Sn;this.face([m[v],m[v+1],g[v+1],g[v]],y),this.face([l(g[v]),l(g[v+1]),l(m[v+1]),l(m[v])],y)}this.face([m[0],g[0],l(g[0]),l(m[0])],Bn)}let h=a.at(-1),u=a[0];this.face([...h,...[...h].reverse().slice(1).map(l)],Sn),this.face([...[...u].reverse(),...u.slice(0,-1).map(l)],Sn);let f=Math.max(...t.map(p=>p[4])),d=p=>{let m=0;for(;m<t.length-2&&t[m+1][0]<p;)m++;return t[m][2]};for(let p of[-1,1]){for(let m of e){let g=n+.065,x=Array.from({length:11},(v,y)=>{let _=-.22+y/10*(Math.PI+.44);return[p*(f+.004),n+Math.sin(_)*g,m-p*Math.cos(_)*g]});this.face(p>0?x.reverse().reverse():x,Bn)}for(let m of i)this.caixa(p>0?f-.02:-f-.003,p>0?f+.003:-f+.02,.36,d(m)-.1,m,m+.014,Bn);for(let m of i.slice(0,-1))this.caixa(p>0?f-.03:-f-.022,p>0?f+.022:-f+.03,d(m)-.17,d(m)-.14,m+.07,m+.24,Sn);this.caixa(p>0?f-.05:-f-.15,p>0?f+.15:-f+.05,s[1],s[1]+.13,s[0],s[0]+.09,Sn),this.caixa(p>0?f+.01:-f-.135,p>0?f+.135:-f-.01,s[1]+.02,s[1]+.11,s[0]-.004,s[0],Ns);for(let m of e)this.roda(p*(f+.012),m,n,.2,!0)}}cara({zf:t,zt:e,w:n,yf:i,yt:s,at:o=.12,grade:a=.1,placa:l}){for(let c of[-1,1]){let h=(u,f,d)=>this.face(c>0?u:u.reverse(),f,d);h([[c*n*.46,i-.07,t+.014],[c*n*.88,i-.07,t-.015],[c*n*.9,i+.1,t-.035],[c*n*.5,i+.065,t+.006]],sc,1),h([[c*n*.88,i-.07,t-.015],[c*(n+.05),i-.02,t-.2],[c*(n+.05),i+.115,t-.26],[c*n*.9,i+.1,t-.035]],sc,1),h([[c*n*.92,s-o,e-.012],[c*n*.58,s-o*.8,e-.02],[c*n*.58,s+o*.8,e-.015],[c*n*.92,s+o,e-.005]],rc,2),h([[c*(n+.045),s-o*.8,e+.17],[c*n*.92,s-o,e-.012],[c*n*.92,s+o,e-.005],[c*(n+.045),s+o*.9,e+.19]],rc,2)}this.caixa(-n*.46,n*.46,i-a/2,i+a/2,t-.06,t+.014,Bn),this.caixa(-n*.46,n*.46,i-.008,i+.008,t-.05,t+.02,ou),this.caixa(-n*.62,n*.62,i-.27,i-.17,t-.06,t+.016,Bn),this.caixa(-.2,.2,i-.16,i-.06,t-.04,t+.024,yr),this.caixa(-.21,.21,l-.06,l+.06,e-.028,e+.04,yr),this.caixa(-n*.8,n*.8,.33,.41,e-.018,e+.05,Bn)}geo(){let t=new Jt;return t.setAttribute("position",new ee(this.p,3)),t.setAttribute("aCor",new ee(this.c,4)),t.setAttribute("aLuz",new ee(this.l,1)),m0(t,.75)}},Ds=(r,t,e,n,i,s,o=.16,a=.09)=>{for(let l of[-1,1])r.face([[l*t-o,e-a,n],[l*t+o,e-a,n],[l*t+o,e+a,n],[l*t-o,e+a,n]],sc,1),r.face([[l*t+o*.7,i-a,s],[l*t-o*.7,i-a,s],[l*t-o*.7,i+a,s],[l*t+o*.7,i+a,s]],rc,2)},Og={carro(){let r=new jn;return r.carroceria([[-2.28,.36,.86,.86,.74,.6],[-2.2,.27,1,1,.81,.66],[-2.02,.24,1.04,1.04,.84,.7],[-1.62,.22,1.05,1.05,.855,.72],[-1.02,.22,1.02,1.4,.86,.6],[-.9,.22,1.01,1.44,.86,.605,1],[-.12,.22,.985,1.475,.86,.61],[-.04,.22,.98,1.475,.86,.61,1],[.4,.22,.965,1.45,.86,.6,1],[.5,.22,.96,1.42,.86,.595,1],[1.22,.22,.93,.93,.855,.7],[1.62,.24,.88,.88,.84,.68],[1.86,.27,.8,.8,.8,.64],[1.96,.36,.68,.68,.72,.58]],{rodas:[1.16,-1.47],r:.31,porta:[-.95,-.08,.86],retro:[.66,.97]}),r.cara({zf:1.965,zt:-2.285,w:.74,yf:.64,yt:.82,at:.11,placa:.66}),r.geo()},hatch(){let r=new jn;return r.carroceria([[-1.93,.36,.8,.8,.74,.6],[-1.87,.26,.97,.97,.8,.64],[-1.62,.23,1,1.42,.83,.6],[-1.5,.22,1,1.47,.84,.61,1],[-.86,.22,.985,1.51,.84,.62],[-.76,.22,.98,1.51,.84,.62,1],[-.08,.22,.96,1.51,.84,.62],[0,.22,.955,1.51,.84,.62,1],[.46,.22,.94,1.47,.84,.605,1],[.56,.22,.935,1.44,.84,.6,1],[1.2,.22,.92,.92,.835,.68],[1.56,.24,.87,.87,.82,.66],[1.78,.27,.79,.79,.78,.62],[1.88,.36,.67,.67,.7,.56]],{rodas:[1.22,-1.25],r:.31,porta:[-.81,-.04,.88],retro:[.7,.96]}),r.cara({zf:1.885,zt:-1.935,w:.72,yf:.64,yt:.84,at:.13,placa:.6}),r.geo()},utilitario(){let r=new jn;r.carroceria([[-2.18,.44,.92,.92,.8,.66],[-2.12,.32,1.08,1.08,.86,.7],[-1.92,.3,1.11,1.58,.89,.66],[-1.8,.28,1.11,1.63,.9,.67,1],[-.96,.28,1.09,1.69,.9,.68],[-.86,.28,1.085,1.69,.9,.68,1],[-.1,.28,1.07,1.69,.9,.68],[-.01,.28,1.065,1.69,.9,.68,1],[.5,.28,1.05,1.64,.9,.665,1],[.6,.28,1.045,1.61,.9,.66,1],[1.24,.28,1.04,1.04,.895,.74],[1.72,.3,1,1,.88,.72],[1.98,.33,.92,.92,.84,.68],[2.08,.44,.78,.78,.77,.62]],{rodas:[1.32,-1.35],r:.36,porta:[-.91,-.05,.92],retro:[.76,1.08]}),r.cara({zf:2.085,zt:-2.185,w:.79,yf:.76,yt:.96,at:.14,grade:.16,placa:.72});for(let t of[-.62,.59])r.caixa(t,t+.03,1.7,1.74,-1.6,.2,ou);return r.geo()},onibus(){let r=new jn,t=1.25;r.caixa(-t,t,.35,1.15,-5.9,5.9,Sn),r.caixa(-t*.985,t*.985,1.15,2.35,-5.85,5.85,Ns),r.caixa(-t,t,2.35,3.05,-5.9,5.9,yr),r.caixa(-.9,.9,3.05,3.25,-2.5,1.5,ou);for(let e=-5.9;e<5.8;e+=1.45)for(let n of[-1,1])r.caixa(Math.min(n*t,n*t*.97),Math.max(n*t,n*t*.97),1.15,2.35,e,e+.12,yr);r.caixa(-.95,.95,2.45,2.85,5.9,5.93,Bn),r.caixa(-.8,.8,2.53,2.77,5.93,5.94,[.9,.45,.05,0],1);for(let e of[-1.26,1.26])for(let n of[3.3,-2.9])r.roda(e,n,.48,.3);return Ds(r,.95,.72,5.91,.9,-5.91,.17,.12),r.geo()},caminhao(){let r=new jn;r.caixa(-1.05,1.05,.55,1.45,1.75,3.4,Sn),r.caixa(-1.03,1.03,1.45,2.15,1.85,3.25,Ns),r.caixa(-1.05,1.05,2.15,2.3,1.75,3.25,Sn),r.caixa(-1.05,1.05,1.45,2.2,1.7,1.95,Sn),r.caixa(-1.15,1.15,.95,3.05,-3.6,1.6,yr),r.caixa(-.5,.5,.55,.95,-3.5,1.8,Bn);for(let t of[-1.1,1.1])for(let e of[2.3,-2.1])r.roda(t,e,.44,.3);return Ds(r,.8,.85,3.41,.8,-3.61,.15,.1),r.geo()}},qb={carro(){let r=new jn;return r.casco([[-2.28,.25,.92,.92,.84,.62],[-1.5,.25,.95,.95,.86,.62],[-1,.25,.95,1.43,.86,.62],[.1,.25,.95,1.43,.86,.62],[.8,.25,.92,.92,.86,.62],[1.96,.28,.72,.72,.78,.6]]),Ds(r,.62,.66,1.99,.8,-2.3),r.geo()},hatch(){let r=new jn;return r.casco([[-1.92,.25,.92,.92,.82,.62],[-1.5,.25,.95,1.46,.84,.62],[.2,.25,.95,1.46,.84,.62],[1.1,.25,.93,.93,.84,.64],[1.89,.28,.72,.72,.76,.58]]),Ds(r,.55,.66,1.905,.8,-1.94),r.geo()},utilitario(){let r=new jn;return r.casco([[-2.18,.3,1,1,.88,.68],[-1.8,.3,1.06,1.66,.9,.7],[.3,.3,1.05,1.66,.9,.7],[1.15,.3,1.05,1.05,.9,.74],[2.09,.34,.85,.85,.84,.66]]),Ds(r,.62,.8,2.105,.95,-2.19),r.geo()},onibus(){let r=new jn,t=1.25;return r.caixa(-t,t,.35,1.15,-5.9,5.9,Sn),r.caixa(-t,t,1.15,2.35,-5.9,5.9,Ns),r.caixa(-t,t,2.35,3.15,-5.9,5.9,yr),Ds(r,.95,.72,5.91,.9,-5.91,.17,.12),r.geo()},caminhao(){let r=new jn;return r.caixa(-1.05,1.05,.45,1.45,1.75,3.4,Sn),r.caixa(-1.03,1.03,1.45,2.25,1.8,3.25,Ns),r.caixa(-1.15,1.15,.6,3.05,-3.6,1.6,yr),Ds(r,.8,.85,3.41,.8,-3.61,.15,.1),r.geo()},moto(){let r=new jn;return r.caixa(-.06,.06,.1,.65,-1,.95,Bn),r.caixa(-.14,.14,.5,.85,-.6,.45,Sn),r.caixa(-.22,.22,.85,1.45,-.35,0,Bn),r.caixa(-.13,.13,1.45,1.72,-.28,0,Sn),r.caixa(-.07,.07,.86,.98,.86,.88,sc,1),r.caixa(-.06,.06,.8,.86,-1.02,-1,rc,2),r.geo()}};function Xb(r,t,e){let n=[.012,.013,.015,0],i=[.36,.19,.11,0],s=1.525,o=-.085,a=Math.PI/2,l=(h,u)=>{let f=h.toNonIndexed(),d=f.attributes.position,p=f.attributes.normal;r.push(...d.array),t.push(...p.array);for(let m=0;m<d.count;m++)e.push(...u)},c=(h,u,f,...d)=>new Nn(1,u,f,...d).scale(.132*h,.152*h,.158*h).translate(0,s,o);l(c(1,18,12),[1,1,1,1]),l(c(1.025,10,3,a-1.15,2.3,1.16,.74),n),l(c(1.02,18,2,0,2*Math.PI,2.34,.5),n),l(new Ne(.055,.075,.16,10,1,!0).translate(0,1.36,o-.04),i)}function jb(r,t){let e=Kt(r.p,Int16Array),n=Kt(r.n,Int8Array),i=Kt(r.c,Uint8Array),s=Kt(r.i,Uint16Array),o=[],a=[],l=[],c=p=>(p/255)**2.2;for(let p of s){o.push(e[3*p]/1e3,e[3*p+1]/1e3,e[3*p+2]/1e3),a.push(n[4*p]/127,n[4*p+1]/127,n[4*p+2]/127);let m=i[4*p+3]/255;l.push(c(i[4*p]),c(i[4*p+1]),c(i[4*p+2]),m)}t==="moto"&&Xb(o,a,l);let h=new jn;t==="carro"?Ds(h,.62,.66,1.99,.88,-2.1,.15,.08):(h.caixa(-.07,.07,.86,.98,.86,.88,sc,1),h.caixa(-.06,.06,.8,.86,-1.02,-1,rc,2));let u=h.geo(),f=new Jt,d=(p,m)=>new ee([...p,...m],p.length/(o.length/3));return f.setAttribute("position",d(o,u.attributes.position.array)),f.setAttribute("normal",d(a,u.attributes.normal.array)),f.setAttribute("aCor",d(l,u.attributes.aCor.array)),f.setAttribute("aLuz",new ee([...new Array(o.length/3).fill(0),...u.attributes.aLuz.array],1)),f}var au=class{constructor(t,e,n,i={value:0},s={value:new Tt(1,1,1)}){this.cena=new Qt,this.max=e,this.lotes={},this.longe=n?32:70,this.M=new kt;let o=n?new Rn:new Be({roughness:.42,metalness:.1});o.onBeforeCompile=c=>{c.uniforms.uNoite=i,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCor; attribute float aLuz; attribute vec4 iCor; varying vec3 vCorV; varying float vLuz, vFreio;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCorV=mix(aCor.rgb,iCor.rgb*(aCor.r+aCor.g+aCor.b>2.9?vec3(1.):clamp(aCor.rgb*1.6,0.,1.)),aCor.a); vLuz=aLuz; vFreio=iCor.a;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNoite; varying vec3 vCorV; varying float vLuz, vFreio;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=vCorV; if(vLuz>1.5) totalEmissiveRadiance+=vec3(1.,.03,.02)*(uNoite*.9+vFreio*2.2); else if(vLuz>.5) totalEmissiveRadiance+=(vCorV.b>.1?vec3(1.,.93,.78):vec3(.9,.42,.05))*uNoite*4.;`),n&&(c.uniforms.uCeuK=s,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCeuK;`).replace("#include <lights_fragment_maps>",`{ vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=uCeuK*${$a}; }
#include <lights_fragment_maps>`))};for(let c of Object.keys(as))for(let h of["","_"]){let u=h?qb[c]():Og[c]?Og[c]():jb(t[c],c),f=new pn(u,o,e);f.iCor=new sn(new Float32Array(e*4),4),f.iCor.setUsage(Da),f.instanceMatrix.setUsage(Da),f.geometry.setAttribute("iCor",f.iCor),f.count=0,f.frustumCulled=!1,f.castShadow=!n&&!h,f.receiveShadow=!0,this.lotes[c+h]=f,this.cena.add(f)}let a=new Dn(2,2).rotateX(-Math.PI/2),l=new We({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});l.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position.xz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","vec2 q=smoothstep(vec2(1.),vec2(.55),abs(vQ)); diffuseColor.a=.62*q.x*q.y;")},this.chao=new pn(a,l,e),this.chao.instanceMatrix.setUsage(Da),this.chao.frustumCulled=!1,this.chao.count=0,this.chao.renderOrder=3,this.cena.add(this.chao),this.cena.matrixAutoUpdate=!1,this._v=[0,1,2,3].map(()=>new O),this._s=new kt}desenha(t,e){let n={};for(let u in this.lotes)n[u]=0;let i=0,[s,o,a,l]=this._v,c=e?.matrixWorld.elements,h=this.longe**2;for(let u of t){let f=u.tipo;if(c){let x=u.x-c[12],v=u.y-c[13],y=u.z-c[14],_=x*x+v*v+y*y;if(_>900&&x*c[8]+v*c[9]+y*c[10]>0)continue;if(_>h)f+="_";else if(_<64&&v>-4){let M=u.rumo,b=-x*Math.sin(M)-y*Math.cos(M),E=-x*Math.cos(M)+y*Math.sin(M),A=as[f];if(b<A.frente+1&&b>A.tras-1&&Math.abs(E)<A.meia+.6)continue}}let d=this.lotes[f],p=n[f]++,m=as[u.tipo],g=Math.cos(u.arfa);p>=this.max||i>=this.max||(a.set(Math.sin(u.rumo)*g,Math.sin(u.arfa),Math.cos(u.rumo)*g),s.set(Math.cos(u.rumo),0,-Math.sin(u.rumo)),o.crossVectors(a,s),l.set(u.x,u.y,u.z),this.M.makeBasis(s,o,a).setPosition(l),this._s.copy(this.M),this._s.scale(o.set(m.meia*1.25,1,(m.frente-m.tras)/2*1.12)),this._s.elements[13]+=.03,this.chao.setMatrixAt(i++,this._s),u.deita&&(this._s.makeRotationZ(u.deita),this.M.multiply(this._s)),d.setMatrixAt(p,this.M),d.iCor.setXYZW(p,...u.cor,u.freio))}for(let u in this.lotes){let f=this.lotes[u];f.count=Math.min(n[u],this.max),f.visible=f.count>0,f.instanceMatrix.needsUpdate=f.iCor.needsUpdate=!0}this.chao.count=i,this.chao.instanceMatrix.needsUpdate=!0}};var Zd=0,Bg=1,cu=2,kg=16,Yb=10,$b=8,$d=3,Hg=2,oc=200,Vg=330,Ro=360,Gg=[[16720916,2.6],[16754688,2.4],[1638272,2.2]],lu=class{constructor(t){this.t=0,this.l=t,this.chega=new Map,this.comSinal=new Set,this.grade=new Map,this.perto=[],this.muda=1/0,t.forEach((e,n)=>{e.g=[kg,e.m[1]===9?$b:e.m[1]>e.m[0]+1?Yb:kg],e.ciclo=e.g[0]+e.g[1]+2*($d+Hg),e.ini=n*7.3%e.ciclo;for(let[i,,s,o,a]of e.a)this.chega.set(s+"_"+i,[e,o,a]),this.comSinal.add(s);for(let i of e.s){let s=this.cel(i[0],i[1]);(this.grade.get(s)||this.grade.set(s,[]).get(s)).push([i,e])}})}cel(t,e){return Math.floor(t/oc)*1e4+Math.floor(e/oc)}luz(t,e){let n=(this.t+t.ini)%t.ciclo;return e&&(n-=t.g[0]+$d+Hg),n<0||n>=t.g[e]+$d?Zd:n<t.g[e]?cu:Bg}para(t,e){let n=this.chega.get(t+"_"+e);return n?{luz:this.luz(n[0],n[1]),recuo:n[2]}:null}limite(t,e,n,i,s){let o=t.perto(e,n,i);if(!o)return 1/0;let a=this.para(o.s>0?o.a.b:o.a.a,o.a.id);if(!a||a.luz===cu)return 1/0;let l=t.linha(o.a,o.s),c=o.s>0?o.p-o.a.p0:o.a.p1-2-o.p,u=-(o.s>0?o.t:1-o.t)*Math.hypot(l[c+1][0]-l[c][0],l[c+1][1]-l[c][1]);for(let d=c;d<l.length-1;d++)u+=Math.hypot(l[d+1][0]-l[d][0],l[d+1][1]-l[d][1]);let f=u-a.recuo-2.4;return f<-1.5||a.luz===Bg&&s*s/6>f?1/0:Math.sqrt(5*Math.max(0,f))}monta(){let t=new Rn({color:3816767}),e=new Rn({color:1052946}),n=(o,a,l)=>ei([new nn(.36,1.06,.2).translate(o,a,l),...[.33,0,-.33].map(c=>new Ne(.14,.14,.16,10,1,!0,-Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(o,a+c,l-.17))]),i=(o,a,l)=>{let c=new pn(o,a,l);return c.count=0,c.frustumCulled=!1,c},s=new Zs(.115,14).rotateY(Math.PI);return this.cena=new Qt,this.poste=i(new Ne(.065,.09,6,8).translate(0,3,0),t,Ro),this.braco=i(new Ne(.045,.055,1,7).rotateZ(Math.PI/2).translate(.5,5.85,0),t,Ro),this.caixas=i(n(0,0,0),e,Ro*2),this.luzes=i(s,new We({toneMapped:!1}),Ro*6),this.luzes.instanceColor=new sn(new Float32Array(Ro*18),3),e.side=ge,this.poste.castShadow=this.braco.castShadow=!0,this.cena.add(this.poste,this.braco,this.caixas,this.luzes),this.cena}quadro(t,e,n,i){if(this.t+=t,!this.cena)return;this.muda+=t,(this.muda>1.2||Math.hypot(e-this.x,n-this.z)>40)&&(this.muda=0,this.x=e,this.z=n,this.arruma(e,n,i));let s=new Tt,o=0,a=!1;for(let l of this.perto){let c=this.luz(l.s,l.p[4]);if(c!==l.luz){l.luz=c,a=!0;for(let h=0;h<2;h++)for(let u=0;u<3;u++)s.setHex(Gg[u][0]).multiplyScalar(u===c?Gg[u][1]:.06),this.luzes.setColorAt(o+h*3+u,s)}o+=6}a&&(this.luzes.instanceColor.needsUpdate=!0)}arruma(t,e,n){let i=[],s=Math.ceil(Vg/oc),o=Math.floor(t/oc),a=Math.floor(e/oc);for(let f=o-s;f<=o+s;f++)for(let d=a-s;d<=a+s;d++)for(let[p,m]of this.grade.get(f*1e4+d)||[]){let g=Math.hypot(p[0]-t,p[1]-e);g<Vg&&i.push([g,p,m])}i.sort((f,d)=>f[0]-d[0]),this.perto=[];let l=new kt,c=new kt,h=new kt,u=0;for(let[,f,d]of i){if(u>=Ro)break;let p=n(f[0],f[1]);p!==null&&(this.perto.push({p:f,s:d,luz:-1}),c.makeRotationY(f[2]).setPosition(f[0],p-.1,f[1]),this.poste.setMatrixAt(u,c),this.braco.setMatrixAt(u,l.copy(c).multiply(h.makeScale(f[3],1,1))),[[f[3],5.45],[0,2.9]].forEach(([m,g],x)=>{this.caixas.setMatrixAt(u*2+x,l.copy(c).multiply(h.makeTranslation(m,g,-.12)));for(let v=0;v<3;v++)this.luzes.setMatrixAt(u*6+x*3+v,l.copy(c).multiply(h.makeTranslation(m,g+.33-v*.33,-.235)))}),u++)}this.poste.count=this.braco.count=u,this.caixas.count=u*2,this.luzes.count=u*6;for(let f of[this.poste,this.braco,this.caixas,this.luzes])f.instanceMatrix.needsUpdate=!0,f.visible=u>0}};var kn=2,hu=6,Wg=[62,58,50,45,40,34,29],uu=3.2,Zb=7,Kb=.9,Jb=22,Qb=[38,38,40,46,65,120,200],tS=[1.1,1.1,1.15,1.3,2,5,13],eS=r=>6.5+1.15*r,nS=[1.3,1.1,1.5,1,2.8,2],iS=[0,3.1,-3.1,6.2,-6.2],Co=25,qg=14,sS=8,Kd=2,ac=(r,t,e)=>r<t?t:r>e?e:r,Xg=r=>r-2*Math.PI*Math.round(r/(2*Math.PI));function rS(r){let t=new Map,e=i=>(r.sai.get(i)||[]).filter(([s])=>s.cl<=hu),n=(i,s,o)=>{let a=e(s>0?i.b:i.a).filter(([l])=>l!==i);return!a.length||o>0&&a.every(([l,c])=>n(l,c,o-1))};return{get(i){let s=t.get(i);if(!s){let o=e(i),a=o.filter(([l,c])=>!n(l,c,3));t.set(i,s=a.length?a:o)}return s}}}function jg(r,t,e,n=45){e=Math.round(e*2)/2;let i=Object.create(r);return i.rota=[],i.ultima=null,i.sai=t,i.nos=[],i.base=0,i.faixa=e,i.estende=function(){for(;this.rota.length-this.i<n;){let s=this.proxima();if(!s||s[0]===this.ultima[0])break;let[o,a]=this.ultima,l=a>0?o.b:o.a,c=this.rota.length;this.ultima=s,this.junta(null,...s),((r.sai.get(l)?.length||0)>2||r.semaforos?.comSinal.has(l))&&this.nos.push({no:l,k:this.base+c,de:o.id})}if(this.i>40){let s=this.i-10;this.rota.splice(0,s),this.i-=s,this.base+=s,this.nos=this.nos.filter(o=>o.k>this.base)}},i.centra=function(s){if(r.centra.call(this,s),!e||!this.ultima[0].mao||!this.chao)return;let o=this.chao,a=s.map(([l,c,,h,u])=>o.pronto(l,c)&&!o.temDeck(l,c)&&o.borda(l+h*e,c+u*e)>1.4?1:0);s.forEach((l,c)=>{let h=0;for(let f=-8;f<=8;f++)h+=a[ac(c+f,0,s.length-1)];let u=h===17?e:e*Math.max(0,h-9)/8*a[c];l[0]+=l[3]*u,l[1]+=l[4]*u})},i}function Yg(r,t,e,n,i=46){let s=Math.sin(n.rumo),o=Math.cos(n.rumo),a=Math.max(0,Math.floor(t/kn)),l=Math.min(r.length-1,a+Math.ceil(i/kn));for(let c=a;c<=l;c++){let h=r[c][0]-n.x,u=r[c][1]-n.z,f=h*s+u*o;if(Math.abs(h*o-u*s)<e+n.meia+.2&&f<n.frente+.6&&f>n.tras-.6)return Math.max(0,c*kn-t)}return 1/0}function $g(r,t,e,n,i=1.6){let s=2+r*1.15+Math.max(0,r*(r-n)/(2*Math.sqrt(i*uu)));return ac(i*(1-(r/Math.max(.5,t))**4-(e<1e3?(s/Math.max(e,.4))**2:0)),-8,i)}var fu=class{constructor(t,e,n,i,s=Math.random){Object.assign(this,{chao:t,nav:e,n,raio:i,sorte:s,l:[],posse:new Map,t:0,espera:0,batidas:0,buzinou:0,lento:null,grade:new Map,ruas:[],prox:0,tique:0,sinais:new Map,larguras:new Map}),this.saidas=rS(e),this.ids=0,this.soma=Object.values(as).reduce((o,a)=>o+a.chance,0)}limpa(){this.l=[],this.posse.clear(),this.grade.clear(),this.centro=null,this.enche=2.5}chegou(t,e){if(!this.ult||Math.hypot(t-this.ult[0],e-this.ult[1])>120)this.limpa();else{let n=this.l.filter(i=>Math.hypot(i.x-t,i.z-e)<12);for(let i of n)this.solta(i);this.l=this.l.filter(i=>!n.includes(i))}this.ult=[t,e]}solta(t){if(!t.no)return;let e=this.posse.get(t.no);e?.delete(t),e?.size||this.posse.delete(t.no),t.no=null}barulho(t,e){let n=0;for(let i of this.l)n+=(.25+i.v/14)*(i.massa>5e3?2.5:1)/(1+((i.x-t)**2+(i.z-e)**2)/160);return Math.min(1,n*.6)}sorteia(){let t=this.sorte()*this.soma;for(let e in as)if((t-=as[e].chance)<0)return e;return"hatch"}celula(t,e){return Math.floor(t/Co)*1e5+Math.floor(e/Co)}poeNaGrade(t){let e=this.celula(t.x,t.z),n=this.grade.get(e);n?n.push(t):this.grade.set(e,[t])}vizinhos(t,e,n,i){let s=Math.floor((t-n)/Co),o=Math.floor((t+n)/Co),a=Math.floor((e-n)/Co),l=Math.floor((e+n)/Co);for(let c=s;c<=o;c++)for(let h=a;h<=l;h++){let u=this.grade.get(c*1e5+h);if(u)for(let f of u)i(f)}}ocupado(t,e,n){let i=!1;return this.vizinhos(t,e,n+4,s=>{!i&&Math.hypot(s.x-t,s.z-e)<n&&(i=!0)}),i}vao(t,e){let n=this.lento;if(!n)return Qb[t];let i=(e||Wg[t]*.6)/3.6;return eS(i)*(e&&e<=20?1:tS[t])*(nS[n.periodo]??1)}faixas(t,e){if(!t.mao||e.length<2)return[0];let n=this.larguras.get(t.id);if(n)return n;let i=e.length-1>>1,[s,o]=e[i],[a,l]=e[i+1],c=Math.hypot(a-s,l-o)||1,h=(s+a)/2,u=(o+l)/2;if(!this.chao.pronto(h,u))return[0];let f=-(l-o)/c,d=(a-s)/c;return n=this.nav.pistas?.(h,u,f,d,1),!n&&t.cl>3&&(n=[0]),n?(this.larguras.set(t.id,n),n):(this.larguras.set(t.id,n=iS.filter(p=>!p||this.chao.borda(h-(l-o)/c*p,u+(a-s)/c*p)>1.4)),n)}levanta(t,e){this.centro=[t,e];let n=this.raio,i=new Set,s=this.nav.P;this.ruas=[];let o=0;for(let a=Math.floor((t-n)/50);a<=Math.floor((t+n)/50);a++)for(let l=Math.floor((e-n)/50);l<=Math.floor((e+n)/50);l++)for(let c of this.nav.grade.get(a*1e5+l)||[]){if(i.has(c)||(i.add(c),c.cl>hu||c.p1-c.p0<2))continue;let h=c.p0+c.p1>>1,u=Math.hypot(s[2*h]/2-t,s[2*h+1]/2-e);for(let f of c.mao?[1]:[1,-1]){let d=this.nav.linha(c,f),p=[0];for(let M=1;M<d.length;M++)p.push(p[M-1]+Math.hypot(d[M][0]-d[M-1][0],d[M][1]-d[M-1][1]));if(p.at(-1)<8)continue;let m=d[d.length>>1],g=d[(d.length>>1)-1],x=this.lento?this.lento.kmh((m[0]+g[0])/2,(m[1]+g[1])/2,Math.atan2(m[0]-g[0],m[1]-g[1])):0,v=this.vao(c.cl,x),y=this.faixas(c,d),_=0;for(let M=1;M<d.length;M++)Math.hypot(d[M][0]-t,d[M][1]-e)<n&&(_+=p[M]-p[M-1]);o+=_*y.length/v,this.ruas.push({e:c,s:f,l:d,ac:p,vao:v,d:u})}}this.ruas.sort((a,l)=>a.d-l.d),this.folga=Math.max(1,o/Math.max(1,this.n)),this.prox=0}povoa(t,e){let{e:n,s:i,l:s,ac:o}=t,a=t.vao*this.folga,l=o.at(-1);for(let c of this.faixas(n,s)){let h=[],u=1;for(let d=a*this.sorte();d<l;d+=a*(.75+.5*this.sorte())){for(;o[u]<d;)u++;let p=(d-o[u-1])/(o[u]-o[u-1]||1),m=s[u-1],g=s[u],x=Math.hypot(g[0]-m[0],g[1]-m[1])||1,v=-(g[1]-m[1])/x,y=(g[0]-m[0])/x,_=c+(n.mao?0:2),M=m[0]+(g[0]-m[0])*p+v*_,b=m[1]+(g[1]-m[1])*p+y*_;e(M,b)&&this.chao.pronto(M,b)&&!this.ocupado(M,b,Math.min(a*.7,c||!n.mao?14:18)*(n.mao?.45:.6)+2)&&h.push(d)}if(!h.length)continue;let f=jg(this.nav,this.saidas,c);f.i=0,f.ultima=[n,i],f.junta(null,n,i),f.estende();for(let d of h){if(this.l.length>=this.n)return;let p=this.sorteia();(as[p].classe??hu)<n.cl&&(p="carro");let m=as[p],g=Math.max(0,Math.floor((d+m.eixoT)/kn)-1),x=jg(this.nav,this.saidas,c);if(x.rota=f.rota.slice(g),x.ultima=f.ultima,x.i=0,x.base=g,x.nos=f.nos.filter(_=>_.k>g).map(_=>({..._})),x.estende(),x.rota.length<12)continue;let v={id:++this.ids,tipo:p,T:m,rota:x,s:Math.max(d-g*kn,-m.eixoT+.1),v:0,anda:(m.anda||1)*(.85+.3*this.sorte()),cor:zg(p,this.sorte()),freio:0,arfa:0,deita:0,deitaV:0,susto:0,ox:0,oz:0,vx:0,vz:0,parado:0,med:0,meia:m.meia,frente:m.frente,tras:m.tras,massa:m.massa,no:null,vel:0,abre:0,falta:0};if(this.poe(v,!0),!e(v.x,v.z)||!this.chao.pronto(v.x,v.z))continue;let y=!1;if(this.vizinhos(v.x,v.z,16,_=>{let M=_.x-v.x,b=_.z-v.z,E=M*Math.sin(v.rumo)+b*Math.cos(v.rumo);Math.abs(M*Math.cos(v.rumo)-b*Math.sin(v.rumo))<v.meia+_.meia+(Math.abs(Math.cos(_.rumo-v.rumo))>.8?.3:2.2)&&E<v.frente-_.tras+1.5&&E>v.tras-_.frente-1.5&&(y=!0)}),!y){this.lento&&(v.med=this.lento.kmh(v.x,v.z,v.rumo)),v.v=this.alvo(v)*(this.lento?.5:.8);{let _=v.v;v.v=0;let M=this.vermelho(v,v.s+m.frente);v.v=M<1e3?Math.min(_,Math.sqrt(4*Math.max(0,M-1))):_}this.l.push(v),this.poeNaGrade(v)}}}}ponto(t,e){let n=ac(Math.floor(e/kn),0,t.length-2),i=e/kn-n,s=t[n],o=t[n+1];return[s[0]+(o[0]-s[0])*i,s[1]+(o[1]-s[1])*i]}altura(t,e,n,i){let s=this.chao,o=s.yRef,a=s.emCima,l=s.yPadrao;n===null?s.andar?.(t,e,i):s.yRef=n+.5;let c=s.altura(t,e);return s.yRef=o,s.emCima=a,s.yPadrao=l,c}poe(t,e=!1){let n=t.rota.rota,[i,s]=this.ponto(n,t.s+t.T.eixoF),[o,a]=this.ponto(n,t.s+t.T.eixoT),l=t.T.eixoF-t.T.eixoT,c=-t.T.eixoT/l,h=Math.atan2(i-o,s-a);t.giro=e?0:Xg(h-t.rumo),t.rumo=h;let u=t.ox-Math.cos(h)*t.abre,f=t.oz+Math.sin(h)*t.abre;t.x=o+(i-o)*c+u,t.z=a+(s-a)*c+f;let d=this.altura(i+u,s+f,e?null:t.y,h),p=this.altura(o+u,a+f,e?null:t.y,h),m=p+(d-p)*c,g=Math.atan2(d-p,l);e?(t.y=m,t.arfa=g):(t.y+=(m-t.y)*.35,t.arfa+=(g-t.arfa)*.2)}passa(t,e){let n=(e.x-t.x)*Math.sin(t.rumo)+(e.z-t.z)*Math.cos(t.rumo),i=Math.cos(e.rumo-t.rumo);return n<.3&&i>.5?!0:t.parado>3&&e.v<.4&&t.id<e.id&&n<(i<-.5?t.frente+e.frente+5:i<.7?7:2.5)}alvo(t){let e=t.rota.rota,n=Math.floor((t.s+t.T.eixoF)/kn),i=e[Math.min(e.length-1,n+4)][2],s=t.rota.base+n,o=t.curva;if(t.curvaEm!==s){t.curvaEm=s,o=0;for(let c=n;c<n+12;c+=3){let h=e[c],u=e[c+3],f=e[c+6];if(!f)break;o=Math.max(o,Math.abs(Xg(Math.atan2(f[0]-u[0],f[1]-u[1])-Math.atan2(u[0]-h[0],u[1]-h[1])))/6)}t.curva=o}let a=Math.sqrt(1.9/Math.max(o,.002));if(!t.med)return Math.max(2,Math.min(Wg[Math.min(6,i)]/3.6*t.anda*(this.lento?this.lento.pico?.65:.85:1),a));let l=t.med<Jb?1+.85*Math.sin(this.t*.3+(t.x*Math.sin(t.rumo)+t.z*Math.cos(t.rumo))*.07):1;return Math.max(.5,Math.min(Math.min(t.med,80)/3.6*t.anda*l,a))}sinal(t){let e=this.sinais.get(t);if(e!==void 0)return e;let n=this.nav.P,i=[],s=(l,c)=>Math.atan2(n[2*c]-n[2*l],n[2*c+1]-n[2*l+1]);for(let[l]of this.nav.liga(t))l.cl>hu||l.p1-l.p0<2||(l.b===t&&i.push([l,s(l.p1-2,l.p1-1)]),l.a===t&&!l.mao&&i.push([l,s(l.p0+1,l.p0)]));i.sort((l,c)=>l[0].cl-c[0].cl);let o=new Map,a=[9,9];for(let[l,c]of i){let h=Math.abs(Math.cos(c-i[0][1]))>.7?0:1;o.set(l.id,h),a[h]=Math.min(a[h],l.cl)}return e=a[1]===9?null:{de:o,t:[qg,a[1]>a[0]+1?sS:qg],ini:t*7.3%30},this.sinais.set(t,e),e}aberto(t,e){let n=this.sinal(t);if(!n)return!0;let i=n.t[0]+n.t[1]+2*Kd,s=(this.t+n.ini)%i;return n.de.get(e)??0?s>n.t[0]+Kd&&s<i-Kd:s<n.t[0]}vermelho(t,e){let n=this.nav.semaforos;if(!n)return 1/0;let i=t.rota;for(let s of i.nos){let o=(s.k-i.base)*kn-e;if(o<0)continue;if(o>30+t.v*t.v/(2*uu))break;let a=n.para(s.no,s.de);if(!a||a.luz===cu)continue;let l=o-a.recuo;if(l>(t.v<4?-3:-1.5)&&(a.luz===Zd?t.v<4||t.v*t.v/16<l+1.5:t.v*t.v/(2*uu)<l))return t.no===s.no&&this.solta(t),Math.max(.1,l)}return 1/0}vez(t,e,n,i=1/0,s=0){let o=t.rota,a=t.s+t.T.frente,l=o.nos.find(E=>(E.k-o.base)*kn>t.s+t.T.tras-2);t.no&&(!l||l.no!==t.no)&&(this.posse.get(t.no)?.delete(t)&&(this.posse.get(t.no).size||this.posse.delete(t.no)),t.no=null);let c=this.vermelho(t,a);if(c<1/0)return c;if(!l)return 1/0;let h=(l.k-o.base)*kn-a,u=this.nav.semaforos,f=u?.para(l.no,l.de)?.recuo??4;if(t.no===l.no||h>6+f+t.v*t.v/(2*uu)||h<1)return 1/0;let d=this.sinal(l.no),p=Math.max(.1,h-f);if(d&&!u?.comSinal.has(l.no)&&h>2&&!this.aberto(l.no,l.de)&&t.v*t.v/8<h||d&&s<1.5&&i<h+t.T.frente-t.T.tras+5&&t.parado<30)return p;let m=this.posse.get(l.no),g=d?.de.get(l.de),x=d&&m&&[...m].some(E=>E.de!==l.de&&d.de.get(E.de)!==g),v=o.rota[Math.min(o.rota.length-1,l.k-o.base)],y=v[0]-n.x,_=v[1]-n.z,M=Math.hypot(y,_),b=Math.abs(n.vel)>2&&M<24&&Math.abs(n.y-t.y)<3&&(y*Math.sin(n.rumo)+_*Math.cos(n.rumo)>0||M<7)&&Math.cos(n.rumo-t.rumo)<.8;return(x||b)&&(t.parado<Zb||b&&M<9)?p:(t.de=l.de,t.no=l.no,(m||this.posse.set(l.no,new Set).get(l.no)).add(t),1/0)}quadro(t,e,n=e.rumo){this.t+=t,this.tique++,this.ult=[e.x,e.z];let i=this.lento,s=this.raio;this.grade.clear();for(let c of this.l)this.poeNaGrade(c);(!this.centro||Math.hypot(e.x-this.centro[0],e.z-this.centro[1])>40||(this.velho=(this.velho||0)+t)>4)&&(this.levanta(e.x,e.z),this.velho=0);let o=this.enche>0,a=(c,h)=>{let u=c-e.x,f=h-e.z,d=Math.hypot(u,f);return d>s*.95||d<18?!1:o||d>s*(Math.cos(Math.atan2(u,f)-n)>.5?.72:.5)};if(this.l.length<this.n&&this.ruas.length){let c=performance.now(),h=o?this.enche===2.5?60:5:1;for(let u=0;u<(o?this.ruas.length:12)&&this.l.length<this.n&&!(u&&performance.now()-c>h);u++)this.povoa(this.ruas[this.prox++%this.ruas.length],a)}o&&(this.enche-=t);let l=t;for(let c of this.l){let h=Math.hypot(c.x-e.x,c.z-e.z),u=h<90?1:h<180?2:4;if(t=c.falta+=l,(this.tique+c.id)%u){c.x+=Math.sin(c.rumo)*c.v*l,c.z+=Math.cos(c.rumo)*c.v*l;continue}c.falta=0,i?(c.tMed=(c.tMed||0)-t)<=0&&(c.tMed=1+c.id%10/10,c.med=i.kmh(c.x,c.z,c.rumo)):c.med=0;let f=c.rota.rota,d=c.s+c.T.frente,p=1/0,m=0,g=null,x=0,v=16+c.v*2.6,y=Math.sin(c.rumo),_=Math.cos(c.rumo),M=I=>{if(I===c||Math.abs(I.y-c.y)>2.8)return;let F=I.x-c.x,z=I.z-c.z,H=F*y+z*_;if(H<-7||H>v+12||Math.abs(F*_-z*y)>4+v*.6||I!==e&&this.passa(c,I))return;let Z=c.meia;if(Math.cos(I.rumo-c.rumo)<-.5){let N=I.x-c.x,G=I.z-c.z,V=N*Math.sin(c.rumo)+G*Math.cos(c.rumo);V>-6&&V<32&&Math.abs(N*Math.cos(c.rumo)-G*Math.sin(c.rumo))<c.meia+I.meia+.3+c.abre*2&&(I!==e||e.auto)&&(x=Kb),(I!==e||e.auto)&&(Z-=.35+c.abre)}let B=Yg(f,d+.2,Z,I,v);B<p&&(p=B,g=I,m=Math.max(0,(I.vel??I.v)*Math.cos(I.rumo-c.rumo)))};this.vizinhos(c.x+y*v/2,c.z+_*v/2,v/2+8,M),Math.abs(e.x-c.x)<55&&Math.abs(e.z-c.z)<55&&M(e),c.abre+=ac(x-c.abre,-t*.5,t*1.1);let b=this.alvo(c),E=(f.length-2)*kn-d,A=this.vez(c,t,e,p,m),S=$g(c.v,b,p,m,1.6*(c.T.acel||1));for(let I of[A,E<30?E:1/0])I<1e3&&(S=Math.min(S,$g(c.v,b,Math.max(.1,I+1.5),0)));c.susto>0&&(c.susto-=t,S=-6),c.v=Math.max(0,c.v+S*t),c.v<.12&&S<.1&&(c.v=0),c.vel=c.v,c.freio+=((S<-.7||c.v<.1?1:0)-c.freio)*Math.min(1,t*9),c.parado=c.v<.4?c.parado+t:0,g===e&&c.parado>4&&this.t-this.buzinou>6&&Math.abs(e.vel)<1&&c.parado<14&&(this.buzinou=this.t,this.buzina?.(c)),c.s+=c.v*t,c.ox+=c.vx*t,c.oz+=c.vz*t;let T=Math.exp(-t*4);if(c.vx*=T,c.vz*=T,c.susto<=0&&c.v>1){let I=Math.exp(-t*.9);c.ox*=I,c.oz*=I}let R=Math.floor(c.s/kn),C=c.rota.base;if(c.rota.i=Math.max(0,R),c.rota.estende(),c.s-=(c.rota.base-C)*kn,this.poe(c),c.tipo==="moto"){let I=ac(-Math.atan(c.v*(c.giro/Math.max(t,.004))/9.81),-.6,.6);c.deitaV+=(I-c.deitaV)*Math.min(1,t*6),c.deita=c.deitaV}}this.l=this.l.filter(c=>{let h=Math.hypot(c.x-e.x,c.z-e.z),u=c.parado>2&&(c.rota.rota.length-2)*kn-c.s-c.T.frente<6,f=h>this.raio*1.1||u&&h>70||!this.chao.pronto(c.x,c.z)||c.parado>75&&h>this.raio*.5||!isFinite(c.x);return f&&this.solta(c),!f})}limite(t,e,n){let i=1/0,s=[];for(let o=n;o<Math.min(e.length/2,n+24);o++)s.push([e[2*o],e[2*o+1]]);for(let o of this.l){if(Math.abs(o.y-t.y)>2.8||Math.abs(o.x-t.x)>55||Math.abs(o.z-t.z)>55)continue;let a=Yg(s,t.frente,t.meia,o);if(a<1e3){let l=Math.max(0,o.v*Math.cos(o.rumo-t.rumo));i=Math.min(i,Math.sqrt(l*l+6*Math.max(0,a-3)))}}return i}bate(t){let e=t.M,n=t.C,i=n.meiaLarg,s=t.p[1]-n.cg,o=0;for(let a of this.l){if(Math.abs(a.x-t.p[0])>9||Math.abs(a.z-t.p[2])>9||Math.abs(a.y-s)>2)continue;let l=Math.sin(a.rumo),c=Math.cos(a.rumo),h=null,u=(S,T,R)=>{let C=S-a.x,I=T-a.z,F=C*l+I*c,z=C*c-I*l,H=a.frente-F,Z=F-a.tras,B=a.meia-z,N=a.meia+z,G=Math.min(H,Z,B,N);if(G<=0||h&&h.p>=G)return;let V=G===H?[l,c]:G===Z?[-l,-c]:G===B?[c,-l]:[-c,l];h={p:G,n:V,x:S,z:T}};for(let[S,T]of[[i,n.frente],[-i,n.frente],[0,n.frente],[i,0],[-i,0],[i,n.tras],[-i,n.tras],[0,n.tras],[i,n.frente/2],[-i,n.frente/2],[i,n.tras/2],[-i,n.tras/2]])u(t.p[0]+e[0]*S+e[2]*T,t.p[2]+e[6]*S+e[8]*T);if(!h){let S=e[2],T=e[8];for(let[R,C]of[[a.meia,a.frente],[-a.meia,a.frente],[a.meia,a.tras],[-a.meia,a.tras]]){let I=a.x+c*R+l*C,F=a.z-l*R+c*C,z=I-t.p[0],H=F-t.p[2],Z=z*S+H*T,B=z*T-H*S,N=n.frente-Z,G=Z-n.tras,V=i-B,Q=i+B,at=Math.min(N,G,V,Q);if(at<=0||h&&h.p>=at)continue;let $=at===N?[-S,-T]:at===G?[S,T]:at===V?[-T,S]:[T,-S];h={p:at,n:$,x:I,z:F}}}if(!h)continue;let[f,d]=h.n,p=a.massa,m=1/n.massa+1/p,g=1/n.massa/m;t.p[0]+=f*h.p*g,t.p[2]+=d*h.p*g,a.ox-=f*h.p*(1-g),a.oz-=d*h.p*(1-g);let x=h.x-t.p[0],v=h.z-t.p[2],y=l*a.v+a.vx,_=c*a.v+a.vz,M=(t.v[0]+t.w[1]*v-y)*f+(t.v[2]-t.w[1]*x-_)*d;if(M>=0)continue;let b=n.iy*(t.rodas.length===2?3:1),E=v*f-x*d,A=-1.15*M/(m+E*E/b);if(t.v[0]+=f*A/n.massa,t.v[2]+=d*A/n.massa,t.w[1]+=E*A/b,t.empurra(x,.5-n.cg,v,f*A,d*A),a.vx-=f*A/p,a.vz-=d*A/p,-M>.8){a.susto=2.5;let S=a.vx*l+a.vz*c;S<0&&(a.v=Math.max(0,a.v+S))}t.batida=Math.max(t.batida,-M),t.choque=Math.max(t.choque,-M),o=Math.max(o,-M),-M>2&&this.batidas++}return o}};var Zg=(r,t)=>{let e=Math.min(3,t?r/2:r)-.7;return e>0?1.2*e**1.5:0},Kg=r=>Math.min(35,Math.max(0,r-2)*4),Jg=r=>Math.round(r*1.5+30);function Qg(r,t,e,n){let i=Math.max(0,e-n)/n,s=t>=92&&!i;return Math.round((6+2.2*r/1e3)*(.3+.7*t/100)*Math.max(.5,1-i)*(s?1.3:1)*100)/100}var oS=[[/PIZZ/,"uma pizza",1.1],[/CONFEIT|BOLO|DOCE|DOCERIA/,"um bolo de anivers\xE1rio",1.6],[/PADARIA|PANIF|PAO DE/,"p\xE3o de queijo quentinho",.9],[/FLOR/,"um buqu\xEA de flores",1.2],[/DROG|FARMA/,"uma caixa de rem\xE9dios",.7],[/SORVE|ACAI/,"um pote de a\xE7a\xED",1.2],[/LANCH|PASTEL|BURG|ESPET/,"um lanche",1],[/\bREST|CHURRAS|MARMIT|COZINHA/,"um almo\xE7o",1.2],[/HORTI|SACOL|MERCEARIA|MERCADO|SUPERM/,"uma d\xFAzia de ovos",1.7],[/\bLIVR|\bPAPEL/,"um pacote de livros",.6],[/OTICA/,"um par de \xF3culos",1.3],[/VIDR|CRISTAL/,"um espelho",1.9]],Jd=r=>{let t=oS.find(([e])=>e.test(r));return t?{oque:t[1],fragil:t[2]}:null},aS=new Set(["de","da","do","das","dos","e"]),t1=r=>r.toLowerCase().split(" ").map((t,e)=>e&&aS.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" "),Yn=r=>(r=Math.max(0,Math.round(r)),Math.floor(r/60)+":"+String(r%60).padStart(2,"0")),Qd=r=>"R$ "+r.toFixed(2).replace(".",",");function e1(r,t,e){let n=1e9,i="";for(let[s,o,a,l]of r){let c=Math.hypot(o-t,a-e)/Math.sqrt(Math.max(8,l));c<n&&(n=c,i=s)}return i}var n1=(r=new Date)=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(r);function cS(r){let t=2166136261;for(let e of r)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>{t=Math.imul(t^t>>>15,2246822519)+2654435769|0;let e=Math.imul(t^t>>>13,3266489917);return((e^e>>>16)>>>0)/4294967296}}function i1(r,t,e,n){let i=cS("tremor-"+r),s=t.filter(o=>o[3]>=25&&o[3]<500);for(let o=0;o<60;o++){let a=s[i()*s.length|0],l=s.filter(d=>{let p=Math.hypot(d[1]-a[1],d[2]-a[2]);return p>1400&&p<3200}),c=l[i()*l.length|0];if(!c)continue;let h=e(a[1],a[2]),u=e(c[1],c[2]);if(!h||!u||Math.hypot(h[0]-a[1],h[1]-a[2])>400||Math.hypot(u[0]-c[1],u[1]-c[2])>400)continue;let f=n(h,u);if(f&&f.m>1800&&f.m<5e3)return{de:a[0],para:c[0],a:h,b:u,rota:f}}return null}var cc=.5,s1=(r,t)=>r+t*cc;var cs=1080,Po=1920,du="#ff6a13",li=84;function lS(r,t,e,n,i){let s=r.map(f=>f[0]),o=r.map(f=>f[1]),a=Math.min(...s),l=Math.min(...o),c=Math.max(...s)-a||1,h=Math.max(...o)-l||1,u=Math.min(n/c,i/h);return r.map(f=>[t+(n-c*u)/2+(f[0]-a)*u,e+(i-h*u)/2+(f[1]-l)*u])}function hS(r,t,e){let n=[],i="";for(let s of r.split(" ")){let o=i?i+" "+s:s;i&&e(o)>t?(n.push(i),i=s):i=o}return i?[...n,i]:n}function uS(r,t,e,n,i){for(;;n-=4){r.font=`900 ${n}px Overpass, sans-serif`;let s=hS(t,e,o=>r.measureText(o).width);if(n<40||s.length<=i&&s.every(o=>r.measureText(o).width<=e))return[s,n]}}function r1(r,t){let e=document.createElement("canvas");e.width=cs,e.height=Po;let n=e.getContext("2d");if(n.fillStyle="#14171c",n.fillRect(0,0,cs,Po),t?.width){let h=Math.max(cs/t.width,Po/t.height),u=cs/h,f=Po/h;n.drawImage(t,(t.width-u)/2,(t.height-f)/2,u,f,0,0,cs,Po)}for(let[h,u,f,d]of[[0,900,.86,0],[880,Po,0,.94]]){let p=n.createLinearGradient(0,h,0,u);p.addColorStop(0,`rgba(10,12,16,${f})`),p.addColorStop(1,`rgba(10,12,16,${d})`),n.fillStyle=p,n.fillRect(0,h,cs,u-h)}let i=(h,u,f,d,p="#fff",m="left")=>{n.font=d+" Overpass, sans-serif",n.fillStyle=p,n.textAlign=m,n.fillText(h,u,f)};i("Desafio do dia",li,300,"700 44px",du),i(r.dia.split("-").reverse().slice(0,2).join("/"),cs-li,300,"700 44px","#fff","right");let[s,o]=uS(n,`${r.de} at\xE9 ${r.para}`,cs-2*li,92,3);s.forEach((h,u)=>i(h,li,400+u*o*1.04,`900 ${o}px`));let a=430+(s.length-1)*o*1.04,l=lS(r.pts,li+40,a+50,cs-2*li-80,1130-a-50);n.lineJoin=n.lineCap="round";for(let[h,u]of[["rgba(10,12,16,.75)",30],["#fff",18],[du,11]])n.strokeStyle=h,n.lineWidth=u,n.beginPath(),l.forEach(([f,d],p)=>p?n.lineTo(f,d):n.moveTo(f,d)),n.stroke();for(let[[h,u],f]of[[l[0],"#fff"],[l.at(-1),du]])n.fillStyle="#0a0c10",n.beginPath(),n.arc(h,u,27,0,7),n.fill(),n.fillStyle=f,n.beginPath(),n.arc(h,u,17,0,7),n.fill();return i(r.recorde?"Meu melhor tempo de hoje":"Meu tempo",li,1260,"700 40px","#d5d9e0"),i(Yn(r.total),li-8,1460,"900 230px"),[["Dirigindo",Yn(r.gasto)],["Tremor","+ "+Yn(r.tremor)],["Percurso",r.km.toFixed(1).replace(".",",")+" km"]].forEach(([h,u],f)=>{let d=li+f*320;i(h,d,1535,"500 34px","#b9bfca"),i(u,d,1592,"700 54px")}),i(`Fui de ${r.tipo}. Faz melhor?`,li,1690,"700 46px"),i("tremorbh.vercel.app",li,1752,"900 46px",du),i("Mapa: OpenStreetMap e Prefeitura de BH",li,1800,"500 24px","#98a0ad"),e}var o1=r=>new Promise((t,e)=>r.toBlob(n=>n?t(new File([n],"tremor-bh-desafio.jpg",{type:"image/jpeg"})):e(new Error("imagem n\xE3o saiu")),"image/jpeg",.92)),a1=r=>!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[r]}));function tp(r){let t=URL.createObjectURL(r),e=Object.assign(document.createElement("a"),{href:t,download:r.name});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}var ep=[60,55,48,42,38,32,28,10],np=class{constructor(){this.h=[]}get vazia(){return!this.h.length}poe(t,e){let n=this.h,i=n.push([t,e])-1;for(;i>0;){let s=i-1>>1;if(n[s][0]<=t)break;[n[i],n[s]]=[n[s],n[i]],i=s}}tira(){let t=this.h,e=t[0],n=t.pop();if(t.length){t[0]=n;let i=0;for(;;){let s=i;for(let o of[2*i+1,2*i+2])o<t.length&&t[o][0]<t[s][0]&&(s=o);if(s===i)break;[t[i],t[s]]=[t[s],t[i]],i=s}}return e}},Io=r=>{let t=0;for(let e=1;e<r.length;e++)t+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);return t};function Lo(r,t,e,n=6e4){let i=r.perto(t[0],t[1],t[2]||0,2),s=r.perto(e[0],e[1],0,2);if(!i||!s)return null;let o=r.P,a=(E,A)=>{let S=E.p0+A;return[o[2*S]/2,o[2*S+1]/2]},l=new Map,c=E=>{let A=l.get(E);return A===void 0&&(A=Io(r.linha(E,1))/(ep[Math.min(7,E.cl)]/3.6),l.set(E,A)),A},h=(E,A,S)=>{let T=r.linha(E.a,1),R=E.p-E.a.p0,[C,I]=[T[R],T[R+1]],F=[C[0]+(I[0]-C[0])*E.t,C[1]+(I[1]-C[1])*E.t],z=[...T.slice(0,R+1),F],H=[F,...T.slice(R+1)];return S?A>0?H:z.reverse():A>0?z:H.reverse()},u=E=>ep[Math.min(7,E.cl)]/3.6,f=(E,A)=>A>0?E.b:E.a,d=(E,A)=>A>0?E.a:E.b,p=new Map;for(let E of s.a.mao?[1]:[1,-1])p.set(d(s.a,E),[...p.get(d(s.a,E))||[],E]);if(i.a===s.a){let E=s.p+s.t-i.p-i.t,A=Math.sign(E)||1;if(A>0||!i.a.mao){let S=r.linha(i.a,1),T=i.p-i.a.p0,R=s.p-i.a.p0,C=h(i,1,!0)[0],I=h(s,1,!0)[0],F=A>0?[C,...S.slice(T+1,R+1),I]:[C,...S.slice(R+1,T+1).reverse(),I],z=Io(F);return{pts:F,m:z,s:z/u(i.a)}}}let m=new Map,g=new np,x=E=>Math.hypot(E[0]-e[0],E[1]-e[1])/(ep[0]/3.6),v=0;for(let E of i.a.mao?[1]:[i.s,-i.s]){let A=h(i,E,!0),S=Io(A)/u(i.a)+(E===i.s?0:12),T=f(i.a,E);m.get(T)?.c<=S||(m.set(T,{c:S,de:null,a:i.a,s:E,l:A}),g.poe(S+x(A.at(-1)),T))}let y=new Set,_=null;for(;!g.vazia&&v++<n;){let[E,A]=g.tira();if(_&&E>=_.c)break;if(y.has(A))continue;y.add(A);let S=m.get(A);for(let T of p.get(A)||[]){let R=h(s,T,!1),C=S.c+Io(R)/u(s.a);(!_||C<_.c)&&(_={c:C,n:A,l:R})}for(let[T,R]of r.sai.get(A)||[]){let C=f(T,R),I=S.c+c(T)+(T===S.a?15:1.5);if(y.has(C)||m.get(C)?.c<=I)continue;let F=a(T,R>0?T.p1-T.p0-1:0);r.pode(F[0],F[1])&&(m.set(C,{c:I,de:A,a:T,s:R}),g.poe(I+x(F),C))}}if(!_)return null;let M=[_.l];for(let E=_.n;E!=null;){let A=m.get(E);M.push(A.l||r.linha(A.a,A.s)),E=A.de}let b=[];for(let E of M.reverse())for(let A of E){let S=b.at(-1);(!S||Math.hypot(S[0]-A[0],S[1]-A[1])>.3)&&b.push(A)}return{pts:b,m:Io(b),s:_.c}}function c1(r,t,e){let n=1e9,i=0,s=0;for(let h=0;h<r.length-1;h++){let[u,f]=r[h],d=r[h+1][0]-u,p=r[h+1][1]-f,m=Math.max(0,Math.min(1,((t-u)*d+(e-f)*p)/(d*d+p*p||1))),g=Math.hypot(u+d*m-t,f+p*m-e);g<n&&(n=g,i=h,s=m)}if(r.length<2)return{m:0,fora:0,k:0};let[o,a]=r[i],[l,c]=r[i+1];return{m:Math.hypot(l-o,c-a)*(1-s)+Io(r.slice(i+1)),fora:n,k:i}}var fS=14,dS=3.2,pS=3,mS=`#missao{position:fixed;left:16px;top:88px;width:290px;background:rgba(10,12,16,.82);border-radius:12px;padding:12px 14px;z-index:2;line-height:1.25}#missao h2{font-size:14px;font-weight:500;color:#c3c8d1}#missao b{display:block;font-weight:900;font-size:19px}#missao .lin{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:7px;font-weight:700;font-variant-numeric:tabular-nums}#missao .lin svg{width:26px;height:26px;flex:none}#missao .est{height:8px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:8px}#missao .est i{display:block;height:100%;background:#22c55e}#missao .atraso{color:#ffb27d}
#cartao{position:fixed;inset:0;z-index:15;display:grid;place-items:center;background:rgba(7,8,11,.55);padding:20px}#cartao>div{background:#14171d;border-radius:16px;padding:24px;width:min(440px,100%);display:grid;gap:12px}#cartao h2{font-weight:900;font-size:28px;line-height:1.1}#cartao p{color:#dfe2e8}#cartao dl{display:grid;grid-template-columns:1fr auto;gap:4px 16px;font-variant-numeric:tabular-nums}#cartao dd{font-weight:700;margin:0;text-align:right}#cartao .bts{display:flex;flex-wrap:wrap;gap:8px}#cartao button{min-height:48px;padding:0 18px;border-radius:10px;background:#2a2f38}#cartao button:first-child{background:var(--lar);color:#111214}#cartao .story{display:block;margin:0 auto;height:min(38vh,400px);border-radius:10px}#cartao .dica{font-size:14px;text-align:center;color:#b9bfca}#cartao{overflow:auto}
#conta{position:fixed;left:50%;top:44%;translate:-50% 0;font-weight:900;font-size:110px;text-shadow:0 2px 24px rgba(0,0,0,.7);z-index:6;pointer-events:none}
@media(pointer:coarse){.menu #missao{display:none}#missao:not([hidden])~#aviso{top:calc(env(safe-area-inset-top) + 214px)}#missao{left:auto;right:12px;top:calc(env(safe-area-inset-top) + 70px);width:min(204px,50vw);padding:9px 11px}#missao b{font-size:16px}}@media(pointer:coarse) and (orientation:landscape){#missao{right:100px;width:210px}#missao:not([hidden])~#aviso{top:54%}#conta{top:12%}}`,Ue=(r,t={},...e)=>{let n=Object.assign(document.createElement(r),t);return n.append(...e),n},pu=class{constructor(t){this.j=t,this.m=null,this.t=0,document.head.append(Ue("style",{textContent:mS})),this.tela=Ue("div",{id:"missao",className:"ui",hidden:!0}),this.conta=Ue("div",{id:"conta",hidden:!0}),document.getElementById("aviso").before(this.tela,this.conta);let e=new Ne(3,3,30,28,1,!0).translate(0,15,0),n=new me({transparent:!0,depthWrite:!1,side:ge,blending:si,uniforms:{uT:{value:0}},vertexShader:"varying float h; void main(){ h=position.y/30.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; uniform float uT; void main(){ float a=pow(1.-h,2.2)*.55+smoothstep(.04,.0,h)*.5; a*=.85+.15*sin(uT*3.-h*18.); gl_FragColor=vec4(vec3(1.,.36,.05)*a,a); }"});this.marco=new re(e,n),this.marco.visible=!1,this.marco.frustumCulled=!1,this.marco.renderOrder=6,t.cena.add(this.marco)}get ativa(){return!!this.m}get trava(){return this.m?.tipo==="desafio"&&this.m.larga>0}get rota(){return this.m?.rota?.pts||null}get alvo(){return this.m?.alvo||null}alterna(){if(this.m?.tipo==="entrega")return this.encerra(),this.j.aviso("Expediente encerrado.");this.entrega()}lojas(){let t=[];for(let e of this.j.cidade.Q.values())e.pronto&&(e.comercios||=e.lojas.flatMap(([n,i,s])=>{let o=n.find(Jd);return o?[{nome:t1(o),...Jd(o),x:i+e.x,z:s+e.z}]:[]}),t.push(...e.comercios));return t}entrega(){let{nav:t,car:e,aviso:n}=this.j,[i,,s]=e().p,o=e().rumo,a=this.lojas().map(l=>({...l,d:Math.hypot(l.x-i,l.z-s)})).filter(l=>l.d>90&&l.d<650).sort(()=>Math.random()-.5);for(let l of a.slice(0,12)){let c=this.naRua(l.x,l.z);if(!c||Math.hypot(c[0]-l.x,c[1]-l.z)>60)continue;let h=Lo(t,[i,s,o],c);if(!(!h||h.m>1600))return this.m={tipo:"entrega",fase:"busca",loja:l,alvo:c,rota:h,gasto:0,dano:0},this.poeMarco(),this.j.piloto(!1),this.pinta(),n(`${l.nome} chamou: ${l.oque}. Siga a linha laranja no mapa redondo.`)}n("Nenhum com\xE9rcio chamou por aqui. V\xE1 para uma regi\xE3o com mais lojas e tente de novo.")}naRua(t,e){let n=this.j.nav,i=n.perto(t,e,0,2,a=>a.cl>0&&a.cl<=6);if(!i)return null;let s=n.P,o=i.p;return[(s[2*o]+(s[2*o+2]-s[2*o])*i.t)/2,(s[2*o+1]+(s[2*o+3]-s[2*o+1])*i.t)/2]}destino(){let{nav:t,car:e,bairros:n}=this.j,[i,,s]=e().p;for(let o=0;o<40;o++){let a=Math.random()*6.283,l=700+Math.random()*1500,c=this.naRua(i+Math.sin(a)*l,s+Math.cos(a)*l);if(!c||!t.pode(...c))continue;let h=t.perto(...c,0,1,d=>d.cl>0&&d.cl<=6),u=t.nomes[h?.a.nome];if(!u)continue;let f=Lo(t,[i,s,e().rumo],c);if(f&&f.m>700&&f.m<4500)return{alvo:c,rota:f,rua:u,bairro:e1(n,...c)}}return null}chegou(){let t=this.m,{aviso:e,guarda:n,som:i}=this.j;if(t.tipo==="desafio")return this.fimDesafio();if(t.fase==="busca"){let l=this.destino();return l?(Object.assign(t,l,{fase:"leva",m0:l.rota.m,gasto:0,dano:0,prazo:Jg(l.rota.s*(this.j.folga?.()||1))}),this.poeMarco(),i()?.toca(1),e(`Leve ${t.loja.oque} at\xE9 ${t.rua}, ${t.bairro}. Rua ruim estraga a encomenda.`)):(this.encerra(),e("N\xE3o achei destino saindo daqui. Tente outra entrega."))}let s=Qg(t.m0,100-t.dano,t.gasto,t.prazo),o=(+n("entregas")||0)+1,a=(+n("saldo")||0)+s;n("entregas",o),n("saldo",a.toFixed(2)),i()?.toca(2),e(`Entregue${t.dano<8?" inteirinha":t.dano>60?", bem amassada":""}! Voc\xEA ganhou ${Qd(s)}. Total: ${Qd(a)} em ${o} ${o===1?"entrega":"entregas"}.`),this.encerra(),this.prox=6}trajeto(){let t=n1(),{nav:e,bairros:n}=this.j;return this.dia?.d!==t&&(this.dia={d:t,t:i1(t,n,(i,s)=>e.ruaPerto(i,s),(i,s)=>Lo(e,[...i,0],s))}),this.dia.t}async desafio(){let t=this.trajeto(),{aviso:e,leva:n,piloto:i,nav:s}=this.j;if(!t)return e("O desafio de hoje n\xE3o abriu. Tente de novo amanh\xE3.");this.encerra(),this.fecha();let o=t.rota,a=Math.atan2(o.pts[1][0]-o.pts[0][0],o.pts[1][1]-o.pts[0][1]),l=this.vez={};if(!await n(t.a[0],t.a[1],a)||this.vez!==l)return;i(!1);let c=Lo(s,[...t.a,a],t.b)||o;this.m={tipo:"desafio",dia:this.dia.d,t,alvo:t.b,rota:c,gasto:0,dano:0,larga:pS+.99},this.poeMarco(),this.pinta(),e(`Desafio de hoje: ${t.de} at\xE9 ${t.para}. Cada ponto de tremor soma meio segundo.`)}fimDesafio(){let{guarda:t,partilha:e,som:n,tipo:i}=this.j,s=this.m,o=s1(s.gasto,s.dano),a=`desafio-${s.dia}-${i()}`,l=+t(a)||0,c=!l||o<l;c&&t(a,o.toFixed(1)),n()?.toca(2);let h=s.t.rota;this.encerra();let u=`Tremor BH, desafio de ${s.dia.split("-").reverse().slice(0,2).join("/")}: ${s.t.de} at\xE9 ${s.t.para} em ${Yn(o)} de ${i()}. Faz melhor?`,f=(d,p)=>[Ue("dt",{textContent:d}),Ue("dd",{textContent:p})];this.cartao("Voc\xEA chegou!",c&&l?"Seu melhor tempo de hoje.":`${s.t.de} at\xE9 ${s.t.para}.`,Ue("dl",{},...f("Tempo",Yn(s.gasto)),...f("Tremor sofrido",`+ ${Yn(s.dano*cc)}`),...f("Resultado",Yn(o)),...f("Seu melhor hoje",Yn(c?o:l))),[["Copiar texto",d=>e(u,d.currentTarget)],["Tentar de novo",()=>this.desafio()],["Fechar",()=>this.fecha()]]),this.story({dia:s.dia,de:s.t.de,para:s.t.para,gasto:s.gasto,tremor:s.dano*cc,total:o,recorde:c,tipo:i(),pts:h.pts,km:h.m/1e3})}async story(t){let e=this.aberto;try{await document.fonts?.load("900 40px Overpass").catch(()=>{});let n=r1(t,this.j.foto?.()),i=await o1(n);if(this.aberto!==e)return;let s=a1(i),o=Ue("button",{type:"button",className:"forte",textContent:s?"Postar no story":"Baixar imagem do story"}),a=Ue("img",{src:n.toDataURL("image/jpeg",.7),alt:`Imagem do desafio: ${t.de} at\xE9 ${t.para} em ${Yn(t.total)}`});a.className="story",o.onclick=async()=>{if(!s){tp(i),o.textContent="Imagem baixada";return}try{await navigator.share({files:[i]})}catch(c){c.name!=="AbortError"&&(tp(i),o.textContent="Imagem baixada")}};let l=Ue("p",{className:"dica",textContent:s?"No menu que abrir, escolha Instagram e depois Story.":"No celular, o bot\xE3o abre o menu para postar direto no Instagram."});e.querySelector(".bts").before(a,l),e.querySelector(".bts").prepend(o),o.focus()}catch(n){console.warn("story",n)}}cartao(t,e,n,i){this.fecha(),document.exitPointerLock?.();let s=Ue("h2",{textContent:t,tabIndex:-1}),o=Ue("div",{id:"cartao"},Ue("div",{},s,Ue("p",{textContent:e}),n,Ue("div",{className:"bts"},...i.map(([a,l])=>Ue("button",{type:"button",textContent:a,onclick:l})))));o.setAttribute("role","dialog"),o.setAttribute("aria-label",t),document.body.append(o),this.aberto=o,o.querySelector("button").focus()}fecha(){this.aberto?.remove(),this.aberto=null}encerra(){this.m=null,this.prox=0,this.vez=null,this.marco.visible=!1,this.tela.hidden=!0,this.conta.hidden=!0}cancela(t){if(!this.m&&!this.prox)return;let e=this.m;this.encerra(),e&&this.j.aviso(t)}poeMarco(){let[t,e]=this.m.alvo;this.marco.position.set(t,this.j.cidade.pronto(t,e)?this.j.cidade.relevo(t,e):this.j.car().p[1]-1,e),this.marco.visible=!0}batida(t){let e=this.m;if(!e||e.fase==="busca")return;let n=Kg(t);e.gasto-(e.tBat??-9)>1&&(e.tBat=e.gasto,e.vBat=0),n>e.vBat&&(e.dano+=n-e.vBat,e.pancadas=(e.pancadas||0)+n-e.vBat,e.vBat=n)}caiu(){this.m&&this.m.fase!=="busca"&&(this.m.dano+=30)}quadro(t,e){this.prox>0&&(this.prox-=t)<=0&&(this.prox=0,this.entrega());let n=this.m;if(!n)return;this.marco.material.uniforms.uT.value+=t;let i=this.j.car(),[s,,o]=i.p,a=Math.abs(i.vel);if(n.larga>0){let c=Math.floor(n.larga);n.larga-=t;let h=Math.floor(n.larga);this.conta.hidden=!1,this.conta.textContent=h>=1?h:"J\xE1!",c!==h&&this.j.som()?.toca(h>=1?0:1),n.larga<1&&(n.larga=0);return}if(n.gasto+=t,n.tipo==="desafio"&&n.gasto>.8&&(this.conta.hidden=!0),n.fase!=="busca"&&(n.dano+=Zg(a>1.5?e:0,this.j.tipo()==="moto")*(n.loja?.fragil||1)*t,n.tipo==="entrega"&&n.dano>=100))return this.encerra(),this.prox=7,this.j.aviso(`J\xE1 era: ${n.loja.oque} n\xE3o aguentou a viagem. Vem outra entrega a\xED.`);if(Math.hypot(n.alvo[0]-s,n.alvo[1]-o)<fS&&a<(n.tipo==="desafio"?99:dS))return this.chegou();if((this.t+=t)<.25)return;this.t=0;let l=c1(n.rota.pts,s,o);if(n.falta=l.m,n.k=l.k,l.fora>45&&n.gasto-(n.ref||0)>3){n.ref=n.gasto;let c=Lo(this.j.nav,[s,o,i.rumo],n.alvo);c&&(n.rota=c)}Math.hypot(n.alvo[0]-s,n.alvo[1]-o)<600&&this.poeMarco(),this.pinta()}pinta(){let t=this.m;if(!t)return;this.tela.hidden=!1;let e=this.j.car(),[n,,i]=e.p,s=t.rota.pts,o=s[Math.min(s.length-1,(t.k||0)+2)],a=Math.atan2(o[0]-n,o[1]-i)-e.rumo,l=t.falta??t.rota.m,c=l>950?(l/1e3).toFixed(1).replace(".",",")+" km":Math.max(0,Math.round(l/10)*10)+" m",h=t.prazo?t.prazo-t.gasto:t.gasto,u=t.tipo==="desafio"?["Desafio do dia","At\xE9 "+t.t.para]:t.fase==="busca"?["Buscar "+t.loja.oque,t.loja.nome]:["Entregar em",`${t.rua}, ${t.bairro}`],f=Math.hypot(t.alvo[0]-n,t.alvo[1]-i)<40&&t.tipo==="entrega",d=`<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-9 7 8 0 4-7 8Z" fill="#ff6a13" transform="rotate(${(-a*180/Math.PI).toFixed(0)})"/></svg>`;if(this.tela.replaceChildren(Ue("h2",{textContent:u[0]}),Ue("b",{textContent:u[1]}),Ue("div",{className:"lin",innerHTML:d},Ue("span",{textContent:f?"Pare no c\xEDrculo":c}),Ue("span",{className:h<0?"atraso":"",textContent:t.fase==="busca"?"":h<0?"atraso "+Yn(-h):Yn(h)}))),t.tipo==="desafio")this.tela.append(Ue("div",{className:"lin"},Ue("span",{textContent:"Tremor"}),Ue("span",{textContent:"+ "+Yn(t.dano*cc)})));else if(t.fase==="leva"){let p=Math.max(0,100-t.dano),m=Ue("i");m.style.width=p+"%",m.style.background=p>70?"#22c55e":p>35?"#f59e0b":"#ef4444";let g=Ue("div",{className:"est"},m);g.setAttribute("role","img"),g.setAttribute("aria-label",`Encomenda ${Math.round(p)}% inteira`),this.tela.append(g)}}};function l1(r,t){let e=(r||"").split(",").map(Number);if(e.length<2||e.length>3||!r.trim()||e.some(o=>!Number.isFinite(o)))return null;let[n,i,s=0]=e;return n<t.ox-t.cx||n>t.x1-t.cx||i<t.cy-t.y1||i>t.cy-t.oy?null:[n,i,s*Math.PI/180]}function h1(r,t,e,n,i,s){let o=Math.round((n*180/Math.PI%360+360)%360);return`${r}?av=livre&em=${Math.round(t)},${Math.round(e)},${o}&v=${i}${s&&s!=="dia"?"&clima="+s:""}`}async function u1(r,t,e){if(e&&navigator.share)try{return await navigator.share({text:r,url:t}),"enviado"}catch(n){if(n.name==="AbortError")return"cancelado"}try{return await navigator.clipboard.writeText(`${r} ${t}`),"copiado"}catch{return"falhou"}}var gS="https://tremor-bh.vercel.app/lentidao.json",gu={sem:"Tr\xE2nsito desligado",comum:"Tr\xE2nsito comum",real:"Tr\xE2nsito real",pico:"Tr\xE2nsito de pico"},f1=1.5,Do=50,lc=14,d1=3,xS=0,vS=4,_S=5,Mr=[[10,"#f0249b","quase parado"],[20,"#EF4444","lento"],[30,"#F59E0B","devagar"],[45,"#A3E635","andando bem"],[1/0,"#16A34A","livre"]],mu=r=>Mr.find(t=>r<=t[0]);function yS(r,t,e){let n=Math.PI/180,i=6378137,s=1/298.257222101,o=s*(2-s),a=o*o,l=a*o,c=o/(1-o),h=t*n,u=Math.sin(h),f=Math.cos(h),d=i/Math.sqrt(1-o*u*u),p=Math.tan(h)**2,m=c*f*f,g=f*(r+45)*n,x=i*((1-o/4-3*a/64-5*l/256)*h-(3*o/8+3*a/32+45*l/1024)*Math.sin(2*h)+(15*a/256+45*l/1024)*Math.sin(4*h)-35*l/3072*Math.sin(6*h)),v=5e5+.9996*d*(g+(1-p+m)*g**3/6+(5-18*p+p*p+72*m-58*c)*g**5/120),y=1e7+.9996*(x+d*Math.tan(h)*(g*g/2+(5-p+9*m+4*m*m)*g**4/24+(61-58*p+p*p+600*m-330*c)*g**6/720));return[v-e.cx,e.cy-y]}function MS(r){let t=new Date(r-108e5),e=t.getUTCHours(),n=t.getUTCDay()%6===0;return e<6||e>=20?vS:n?_S:e<10?1:e<16?2:d1}var ip=class{constructor(t,e,n=Date.now){if(!Array.isArray(t?.ruas)||!Array.isArray(t.periodos))throw new Error("lentidao.json em outro formato");this.agora=n,this.pico=!1,this.periodos=t.periodos,this.grade=new Map,this.l=[];for(let i of t.ruas){let s=i?.[2],o=i?.[3];if(!Array.isArray(s)||!Array.isArray(o)||s.length<4)continue;let a=[];for(let h=0;h+1<s.length;h+=2)a.push(yS(s[h],s[h+1],e));if(a.some(h=>!h.every(Number.isFinite)))continue;let l={p:a,v:t.periodos.map((h,u)=>o[u]?.[0]>0?o[u][0]:0)},c=new Set;this.l.push(l);for(let h=0;h+1<a.length;h++){let u=Math.hypot(a[h+1][0]-a[h][0],a[h+1][1]-a[h][1]),f=Math.ceil(u/20)||1;for(let d=0;d<=f;d++)c.add(this.cel(a[h][0]+(a[h+1][0]-a[h][0])*d/f,a[h][1]+(a[h+1][1]-a[h][1])*d/f))}for(let h of c)(this.grade.get(h)||this.grade.set(h,[]).get(h)).push(l)}if(!this.l.length)throw new Error("lentidao.json vazio")}cel(t,e){return Math.floor(t/Do)*1e5+Math.floor(e/Do)}get periodo(){return this.pico?d1:MS(this.agora())}vel(t,e=this.periodo){return t.v[e]||t.v[xS]}kmh(t,e,n){let i=Math.sin(n),s=Math.cos(n),o=new Set,a=lc,l=null;for(let c of[-lc,lc])for(let h of[-lc,lc])for(let u of this.grade.get(this.cel(t+c,e+h))||[])if(!o.has(u)){o.add(u);for(let f=0;f+1<u.p.length;f++){let[d,p]=u.p[f],m=u.p[f+1][0]-d,g=u.p[f+1][1]-p,x=Math.hypot(m,g);if(x<.5||(m*i+g*s)/x<.7)continue;let v=Math.max(0,Math.min(1,((t-d)*m+(e-p)*g)/(x*x))),y=Math.hypot(d+m*v-t,p+g*v-e);y<a&&(a=y,l=u)}}return l?this.vel(l):0}desenha(t,e,n,i,s,o){let a=Mr.map(()=>[]),l=new Set,c=this.periodo;for(let h=-i;h<=i+Do;h+=Do)for(let u=-i;u<=i+Do;u+=Do)for(let f of this.grade.get(this.cel(e+h,n+u))||[])l.has(f)||(l.add(f),a[Mr.indexOf(mu(this.vel(f,c)))].push(f));this.traca(t,a,s,o)}desenhaTudo(t,e,n){let i=Mr.map(()=>[]),s=this.periodo;for(let o of this.l)i[Mr.indexOf(mu(this.vel(o,s)))].push(o);this.traca(t,i,e,n)}traca(t,e,n,i){t.save(),t.lineCap=t.lineJoin="round",t.lineWidth=i;for(let s=Mr.length-1;s>=0;s--){t.strokeStyle=Mr[s][1],t.beginPath();for(let o of e[s])o.p.forEach((a,l)=>t[l?"lineTo":"moveTo"](...n(a)));t.stroke()}t.restore()}};async function p1(r,t=gS){let e=await fetch(t,{signal:AbortSignal.timeout(15e3)});if(!e.ok)throw new Error("lentid\xE3o "+e.status);return new ip(await e.json(),r)}var Ut=r=>document.querySelector(r),Pn=new URLSearchParams(location.search),xu=matchMedia("(pointer:coarse)").matches,br=O,sp=(r,t,e)=>Math.min(e,Math.max(t,r)),cn=(r,t)=>{try{if(t===void 0)return localStorage.getItem("tbh-"+r);localStorage.setItem("tbh-"+r,t)}catch{return null}},m1=()=>{try{let r=document.createElement("canvas").getContext("webgl",{powerPreference:"high-performance"}),t=r.getExtension("WEBGL_debug_renderer_info"),e=t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER);return r.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}},Ke=Pn.get("q")||cn("q")||(xu?"leve":lg(m1())?"media":"alta"),bi={alta:{dpr:1.5,sombra:4096,ao:!0,bloom:!0,msaa:4,longe:4500},media:{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3},leve:{dpr:1.25,min:.65,sombra:1536,ao:!1,bloom:!1,msaa:0,longe:3e3}}[Ke]||(Ke="media",{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3});Pn.has("fraco")&&cn("fraco",Pn.get("fraco"));var ls=Ke==="leve"&&(cn("fraco")==="1"||cn("fraco")!=="0"&&cg(m1(),navigator.deviceMemory));ls&&Object.assign(bi,{dpr:1,min:.55,sombra:1024,longe:2400});var Xe=Pn.get("v")||cn("v")||"carro";yo[Xe]||(Xe="carro");var No={livre:{nome:"Centro de BH",tam:[9e3,0]}},ki="livre",Ae=ki==="livre",vu={mundo:`mundo-${ki}.json`,mapa:`mapa-${ki}.png`};Ut("#capa h1").textContent=Ae?"Dirija por BH":"Dirija na "+No[ki].nome;Ae&&(Ut("#capa p").textContent="Belo Horizonte inteira, rua por rua, com o asfalto tremendo onde um celular j\xE1 mediu. Toque no mapa redondo para escolher o bairro.",Ut("#br").textContent="Voltar \xE0 rua");document.title=Ae?"Tremor BH, dirija por BH":"Tremor BH, dirija na "+No[ki].nome;var CR={[vu.mundo]:No[ki].tam[0],[vu.mapa]:No[ki].tam[1],"ceu.jpg":411},hc={},bS=5910+No[ki].tam[0]+No[ki].tam[1]+(Xe==="moto"?4500:2200),g1=()=>{let r=Object.values(hc).reduce((t,e)=>t+e,0)/1024;Ut("#barra i").style.width=Math.min(98,r/bS*100)+"%",Ut("#carga").textContent=`Carregando ${Ae?"BH":"a avenida"}: ${(r/1024).toFixed(1).replace(".",",")} MB`},x1=Ut("meta[name=cidade]")?.content||"";async function Sr(r){let t=await fetch(r.startsWith("q/")?x1+r:r);if(!t.ok)throw new Error(r+" "+t.status);let e=t.body.getReader(),n=[];for(;;){let{done:i,value:s}=await e.read();if(i)break;n.push(s),hc[r]=(hc[r]||0)+s.length,g1()}return new Blob(n)}async function Bi(r,t={}){let e={premultiplyAlpha:"none",colorSpaceConversion:"none"},n=await createImageBitmap(await Sr(r),{imageOrientation:t.vira===!1?"none":"flipY",...e});if(ls&&n.width>=1024){let s=n;n=await createImageBitmap(s,{resizeWidth:s.width/2,resizeHeight:s.height/2,resizeQuality:"medium",...e}),s.close()}let i=new $e(n);return i.flipY=!1,i.colorSpace=t.cor?Le:_i,i.wrapS=i.wrapT=fn,i.anisotropy=ls?2:Ke==="leve"?4:12,i.needsUpdate=!0,i}var v1=new Map,SS=URL.createObjectURL.bind(URL),ES=bs.prototype.load;URL.createObjectURL=r=>{let t=SS(r);return v1.set(t,r),t};bs.prototype.load=function(r,t,e,n){let i=v1.get(r);if(!i)return ES.call(this,r,t,e,n);createImageBitmap(i,{...this.options,colorSpaceConversion:"none"}).then(t,n)};function TS(r,t,e){let n=new Ge(e,e/2,{type:gn,depthBuffer:!1}),i=new Kr,s=new Dn(2,2),o=new We({map:t,toneMapped:!1,depthTest:!1});i.add(new re(s,o));let a=r.getRenderTarget();return r.setRenderTarget(n),r.render(i,new vi(-1,1,1,-1,0,1)),r.setRenderTarget(a),s.dispose(),o.dispose(),n.texture.mapping=rr,n}function wS(r,t,e){let n=new $r(e,{depthBuffer:!1}),i=t.generateMipmaps,s=t.minFilter;return t.generateMipmaps=!1,t.minFilter=Ve,n.fromEquirectangularTexture(r,t),t.generateMipmaps=i,t.minFilter=s,n.texture}async function AS(){Ke==="leve"&&rg();let r=new ah({antialias:!bi.bloom,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,bi.dpr)),r.shadowMap.enabled=!0,r.shadowMap.type=rl,r.toneMapping=oo,r.toneMappingExposure=.95,Ut("#tela").append(r.domElement);let t=["asfalto","rachado","calcada","concreto","reboco","telha","grama"],e={},n=Ae?Promise.all(["q/cidade.json","q/indice.json","q/grafo.json","q/horizonte.json","q/silhuetas.json","q/bairros.json","q/caras.json","q/viadutos.json.gz","trafego.json","q/lisos.json","q/ciclovias.json.gz","q/tuneis.json.gz","q/grafites.json","q/semaforos.json.gz"].map(D=>Sr(D).then(st=>/gz$/.test(D)?vr(st):st.text().then(JSON.parse)).catch(st=>{if(/horizonte|silhuetas|bairros|caras|viadutos|trafego|lisos|ciclovias|tuneis|grafites|semaforos/.test(D))return null;throw st}))):Promise.all([Sr(vu.mundo).then(D=>D.text()).then(JSON.parse),Sr(vu.mapa).then(D=>createImageBitmap(D,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))]),[[i,s,o,a,l,c,h,u,f,d,p,m,g,x],v]=await Promise.all([n,Sr(yo[Xe].arquivo).then(D=>D.text()),...t.flatMap(D=>[Bi(D+".jpg",{cor:1}).then(st=>e[D]=st),Bi(D+"_n.jpg").then(st=>e[D+"_n"]=st)]),Bi("metal_n.jpg").then(D=>e.metal_n=D),...["arvores","fachada","danos"].map(D=>Bi(D+".webp",{cor:1}).then(st=>e[D]=st)),Bi("fachada_n.webp").then(D=>e.fachada_n=D),...Ae?[Bi("grafite.webp",{cor:1}).then(D=>e.grafite=D),Bi("predios.webp",{cor:1}).then(D=>e.predios=D),Bi("predios_n.webp").then(D=>e.predios_n=D)]:[],Bi("danos_n.webp").then(D=>e.danos_n=D),Bi("ceu.jpg",{cor:1}).then(D=>e.ceu=D)]);Ut("#carga").textContent="Montando pr\xE9dios, postes e buracos",await new Promise(D=>setTimeout(D,30));let y,_,M,b,E=null;if(Ae){if(await document.fonts?.load("800 78px Overpass").catch(()=>{}),_=y=new Jh({cid:i,indice:s,tex:e,q:Ke,rend:r,base:x1,conta:gt=>{hc.q=(hc.q||0)+gt,g1()},caras:h||[],viad:u&&new Ao(u,m),crus:{viad:u,tuneis:m},lisos:d||[],ciclo:p,grafites:g}),ls&&(_.raio=400),M=new Qh(o,(gt,bt)=>_.existe(gt,bt),_),E=l1(Pn.get("em"),i),E){let gt=M.ruaPerto(E[0],E[1]);E=gt&&[...gt,E[2]]}let[D,st]=E||[i.praca_sete[0]-i.cx,i.cy-i.praca_sete[1]];Ut("#carga").textContent=E?"Carregando o lugar do link":"Carregando o Centro",await _.atualiza(D,st,0,0,!0),M.inicia(D,st,E?E[2]:-.75),b=M.ponto(2)}else{let D=new OffscreenCanvas(s.width,s.height),st=D.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});st.drawImage(s,0,0);let gt=st.getImageData(0,0,s.width,s.height).data;e.mapa=new vn(new Uint8Array(gt.buffer),s.width,s.height),e.mapa.minFilter=e.mapa.magFilter=Ve,e.mapa.needsUpdate=!0,y=new As(i,gt)}let A=D=>{if(Ae)return 0;let st=i.rotas[D].p,gt=0,bt=0;for(let Ot=0;Ot<st.length;Ot+=20)bt++,y.medido(st[Ot]/20,st[Ot+1]/20)>.05&&gt++;return gt/Math.max(1,bt)},S={ida:A("ida"),volta:A("volta")},T=D=>(D==="volta"?"Pista de volta: ":"Pista de ida: ")+(S[D]>.8?"toda medida por celular.":S[D]>.3?"parte medida por celular.":"quase ningu\xE9m mediu este lado ainda."),R=new Kr,C=_;R.matrixAutoUpdate=!1,R.add(C.cena);let I=Ae&&a&&new su(a,i),F;I&&(R.add(I.cena),I.atualiza(_.montados()),l&&R.add((F=new ru(l,I,Ke==="leve",ls?1700:2600)).cena)),e.ceu.mapping=rr;let z=new mo(r),H=TS(r,e.ceu,Ke==="leve"?1024:2048);R.environment=z.fromEquirectangular(H.texture).texture,H.dispose(),z.dispose(),R.background=wS(r,e.ceu,Ke==="leve"?1024:1536),e.ceu.dispose(),e.ceu.image.close?.(),delete e.ceu,R.backgroundIntensity=2.6,R.environmentIntensity=2.9,R.fog=new aa(11123917,Ae?Ke==="leve"?.0019:.0015:52e-5);let Z=new er(16772562,7.4),B=Ke==="leve"?60:85;Z.castShadow=!0,Z.shadow.mapSize.setScalar(bi.sombra),Object.assign(Z.shadow.camera,{left:-B,right:B,top:B,bottom:-B,near:10,far:420}),Z.shadow.bias=-25e-5,Z.shadow.normalBias=.035,R.add(Z,Z.target);let N=new Qe(62,1,.12,bi.longe);R.add(N);let G=new Wh({cena:R,sol:Z,cidade:_,mundo:C,leve:Ke==="leve"}),V=Ae&&x?new lu(x):null;V&&(M.semaforos=V,R.add(V.monta()),_.postes(x.flatMap(D=>D.s)));let Q=Ae&&f&&Pn.get("transito")!=="0"?new fu(_,M,ls?90:{alta:700,media:450,leve:220}[Ke],ls?170:{alta:420,media:380,leve:260}[Ke]):null,at=Q&&new au(f,Q.n,Ke==="leve",Qa,wo);at&&R.add(at.cena);let $=null,K=document.createElement("canvas");K.width=384,K.height=216;let X=K.getContext("2d"),it=new Jn(K);it.colorSpace=Le;let lt={},Mt={[Xe]:v},ct,Ct,qt=yh[cn("cor")]?cn("cor"):"prata",U=async D=>lt[D]||=await S0(D,Mt[D]||=await Sr(yo[D].arquivo).then(st=>st.text()),it),te=new Float32Array(240),W=new Ga(y,yo[Xe].fisica),Lt=new gh,xt=new Nh,Xt=new Oh,Rt=new zh,Gt=new Bh,ie=Ae?{livre:M}:Object.fromEntries(Object.entries(i.rotas).map(([D,st])=>[D,new vo(st.p)])),oe=Ae?"livre":"ida",L=oe,w=!0,q=!1,nt=Pn.get("cam")||"fora",ot=!1,tt=0,wt=0,ut=0,yt,Dt=!1,dt=()=>yt={km:0,s:[],m:[],pior:null,media:[]};dt();let vt=(D,st=6)=>{L=D;let gt=ie[D],[bt,Ot,Yt]=gt.ponto(st);Ae&&_.andar(bt,Ot,Yt),W.poe(bt,Ot,Yt,w?8:0),Q?.chegou(bt,Ot),gt.acha(bt,Ot),Lt.limpa(),Xt.limpa(),Rt.limpa(),te.fill(0),Ft.set(bt-Math.sin(Yt)*6,W.p[1]+2.2,Ot-Math.cos(Yt)*6),k=Yt,ft=W.p[1]},Ft=new br,Pt=new br,_t={p:new br,q:new Ye},Wt={p:new br,q:new Ye},k=0,ft=0,ht={},It={e:0,d:0,gas:0,freio:0,emp:0},pt={c:()=>Bt(),v:()=>$t(),p:()=>pe(!w),r:()=>Hn(),m:()=>xe(),t:()=>Ut("#bm").click(),f:()=>rt.centra(),q:()=>rt.tras=!0};addEventListener("keydown",D=>{if(D.repeat){/Arrow| /.test(D.key)&&D.preventDefault();return}let st=D.key.toLowerCase();/arrow| /.test(st)&&D.preventDefault(),ht[st]=1,q&&(pt[st]?.(),w&&/^(w|a|s|d|arrow.*)$/.test(st)&&pe(!1))}),addEventListener("keyup",D=>{ht[D.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let D in ht)ht[D]=0});for(let[D,st]of[["#be","e"],["#bd","d"],["#bg","gas"],["#bf","freio"],["#bw","emp"]]){let gt=Ut(D),bt=Ot=>Yt=>{Yt.preventDefault(),It[st]=Ot,gt.classList.toggle("ativo",!!Ot),Ot&&w&&pe(!1)};gt.addEventListener("pointerdown",Ot=>{gt.setPointerCapture(Ot.pointerId),bt(1)(Ot)});for(let Ot of["pointerup","pointercancel","lostpointercapture"])gt.addEventListener(Ot,bt(0));gt.addEventListener("contextmenu",Ot=>Ot.preventDefault())}let rt=new tu(cn,D=>Re(D?"Mouse preso: mova para olhar em volta. Esc ou um clique solta.":"Mouse solto. Clique na tela para prender de novo."));rt.muda(nt),rt.liga(Ut("#tela"),()=>q),addEventListener("keyup",D=>{D.key.toLowerCase()==="q"&&(rt.tras=!1)});let Bt=()=>{nt={fora:"dentro",dentro:"capo",capo:"fora"}[nt],rt.muda(nt),je()},$t=()=>{ot=!ot,Ut("#bv").setAttribute("aria-pressed",ot),Ut("#legenda").hidden=!ot},pe=D=>{D&&!w&&$?.cancela("No piloto autom\xE1tico a miss\xE3o n\xE3o vale: encerrei por aqui."),w=D,Ut("#bp").setAttribute("aria-pressed",D),D&&ie[L].acha(W.p[0],W.p[2])},xe=()=>{xt.on?xt.desliga():xt.liga(),Ut("#bs").setAttribute("aria-pressed",xt.on)},Hn=()=>{if(Ae){M.inicia(W.p[0],W.p[2],W.rumo);let bt=w;w=!1,vt("livre",1),w=bt;return}let D=1e9,st=L;for(let bt in ie){let Ot=ie[bt].acha(W.p[0],W.p[2]);Ot<D&&(D=Ot,st=bt)}let gt=w;w=!1,vt(st,ie[st].i),w=gt};Ae&&document.body.classList.add("livre"),Ut("#rec").onclick=()=>{let D=document.body.classList.toggle("enxuto");Ut("#rec").setAttribute("aria-expanded",!D),Ut("#rec").setAttribute("aria-label",D?"Mostrar medi\xE7\xF5es":"Esconder medi\xE7\xF5es")},Ut("#nx").onclick=()=>document.body.classList.add("semaviso"),Ut("#bc").onclick=Bt,Ut("#bx").onclick=()=>{let D=document.body.classList.toggle("menu");Ut("#bx").textContent=D?"Fechar":"Mais",Ut("#bx").setAttribute("aria-expanded",D)},Ut("#bv").onclick=$t,Ut("#bp").onclick=()=>pe(!w),Ut("#br").onclick=Hn,Ut("#bs").onclick=xe,Ut("#bq").value=Ke,Ut("#bq").onchange=D=>{cn("q",D.target.value),cn("q")===D.target.value?location.reload():location.search="?q="+D.target.value};let En=D=>{E&&M.inicia(...E),q=!0,pe(D),document.body.classList.add("jogando"),xt.liga(),Ut("#bs").setAttribute("aria-pressed",xt.on),dt(),vt(oe,E?1:6),Re(D?"O piloto autom\xE1tico anda a 45 km/h. Aperte qualquer dire\xE7\xE3o para assumir.":xu?"Use os bot\xF5es para acelerar e virar."+(Xe==="moto"?" Empina + acelera levanta a frente; dose o acelerador para equilibrar.":" Drift na curva, acelerando, solta a traseira."):"Setas ou WASD dirigem, espa\xE7o "+(Xe==="moto"?"empina":"\xE9 o freio de m\xE3o (na curva, acelerando, faz drift)")+". Clique na tela para olhar com o mouse; a roda aproxima."+(Xe==="moto"?" Segure espa\xE7o e acelere para empinar; dose o acelerador para equilibrar.":""))};Ut("#dirigir").onclick=()=>En(!1),Ut("#olhar").onclick=()=>En(!0);let Er,Re=D=>{let st=Ut("#aviso");st.textContent=D,st.classList.add("ve"),clearTimeout(Er),Er=setTimeout(()=>st.classList.remove("ve"),5200)};r.domElement.addEventListener("webglcontextlost",()=>{Re("A placa de v\xEDdeo ficou sem mem\xF3ria. Feche outras abas, recarregue a p\xE1gina e, se repetir, escolha a imagem leve."),clearTimeout(Er)});let Tr=null,hs=Ae&&new iu(M,i,s,async(D,st,gt={})=>{$?.cancela("Voc\xEA foi pelo mapa: a miss\xE3o foi encerrada.");let bt=M.ruaPerto(D,st,gt.rua);if(!bt||([D,st]=bt,Re(gt.nome?`Indo para ${gt.nome}\u2026`:"Indo para l\xE1\u2026"),await _.atualiza(D,st,0,0,!0),!M.inicia(D,st,W.rumo,gt.rua)))return Re("N\xE3o achei rua ali perto. Escolha outro ponto do mapa.");let Ot=w;w=!1,vt("livre",1),w=Ot,Re(gt.nome?`Chegou: ${gt.nome}. Bora rodar.`:"Chegou. Bora rodar.")},c||[],()=>Tr||=Sr("q/enderecos.json.gz").then(vr).catch(D=>{throw console.warn("endere\xE7os",D),Tr=null,D}),cn),Uo=()=>({auto:w,x:W.p[0],y:W.p[1]-W.C.cg,z:W.p[2],rumo:W.rumo,vel:W.vel,meia:W.C.meiaLarg,frente:W.C.frente,tras:W.C.tras}),Us=async(D,st,gt)=>{let bt=await u1(D,st,xu&&!gt);if(gt){gt.textContent=bt==="copiado"?"Texto copiado":"N\xE3o deu para copiar";return}bt==="copiado"&&Re("Copiado! \xC9 s\xF3 colar na conversa."),bt==="falhou"&&Re("N\xE3o consegui copiar aqui. O endere\xE7o \xE9 "+st)};Ae&&($=new pu({folga:()=>Q?.lento?f1:1,nav:M,cidade:_,bairros:c||[],cena:R,guarda:cn,aviso:Re,car:()=>W,tipo:()=>Xe,piloto:D=>pe(D),som:()=>xt,partilha:(D,st)=>Us(D,ko()+"?av=livre",st),foto:()=>(_e?_e.render(.016):r.render(R,N),r.domElement),leva:async(D,st,gt)=>{if(Re("Indo para a largada\u2026"),await _.atualiza(D,st,0,0,!0),!_.pronto(D,st)||!M.inicia(D,st,gt))return Re("A largada n\xE3o carregou. Confira a internet e tente de novo."),!1;let bt=w;return w=!1,vt("livre",1),w=bt,!0}})),Q&&(Q.buzina=D=>{let st=D.x-W.p[0],gt=D.z-W.p[2];xt.buzina(Math.sin(Math.atan2(st,gt)-W.rumo)>0?-1:1,Math.hypot(st,gt),D.tipo==="moto")});let wr=(D,st)=>{G.muda(D),y.aderencia=G.piso,cn("clima",G.modo),Ut("#bcl").textContent=Gh[G.modo],st||Re({dia:"Dia claro.",noite:"Noite: farol e postes acesos.",chuva:"Chuva: a pista escorrega, freie antes.",temporal:"Noite de chuva: v\xE1 com calma."}[G.modo])},Vn=null,Si="comum",Ar=!1,Fo=async(D,st)=>{if(!Q||Ar||!gu[D])return;let gt=!1;if((D==="real"||D==="pico")&&!Vn){Ar=Ut("#btr").disabled=!0;try{Vn=await p1(i)}catch(Ot){console.warn(Ot),D="comum",gt=!0,st||Re("N\xE3o consegui baixar o tr\xE2nsito medido. Confira a internet e tente de novo."),st=!0}Ar=Ut("#btr").disabled=!1}Si=D,gt||cn("transito",D),Ut("#btr").value=D,Vn&&(Vn.pico=D==="pico");let bt=D==="real"||D==="pico"?Vn:null;hs.mostra(bt),Ut("#tmed").hidden=!bt,Q.lento=bt,Q.limpa(),st||Re(bt?`Tr\xE2nsito medido. ${bt.periodos[bt.periodo]}. Rua colorida no mapa foi medida; nas outras, \xE9 estimativa.`:D==="sem"?"Tr\xE2nsito desligado: a rua \xE9 s\xF3 sua.":"Tr\xE2nsito comum.")};if(Q){Ut("#btr").hidden=!1;for(let[st,gt]of Object.entries(gu))Ut("#btr").add(new Option(gt,st));Ut("#btr").onchange=st=>Fo(st.target.value);let D=Pn.get("transito")||cn("transito");Ut("#btr").value=Si,Fo(gu[D]?D:"real",!0)}Ut("#bcl").onclick=()=>wr(G.proximo()),Ut("#bco").onclick=()=>Us(`Olha ${Vt()} no Tremor BH:`,Ae?h1(ko(),W.p[0],W.p[2],W.rumo,Xe,G.modo):ko()+"?av="+ki);for(let D of["#ben","#bde","#cen","#cde"])Ut(D).hidden=!Ae;Ut("#ben").onclick=()=>$.alterna(),Ut("#bde").onclick=()=>$.desafio(),Ut("#cen").onclick=()=>{En(!1),$.entrega()},Ut("#cde").onclick=()=>{En(!1),$.desafio()};let Oo=0,_u=()=>{if(window.__jogo?.comandoTeste)return window.__jogo.comandoTeste();if($?.trava)return{dir:0,gas:0,freio:1,re:0,mao:1,empina:0};if(w){let Pe=+(Pn.get("kmh")||45),In=V?V.limite(M,W.p[0],W.p[2],W.rumo,W.vel):1/0;if(In<Pe/3.6&&(Pe=In*3.6,In<3&&(M.parado=Oo=0)),Q){let ni=Q.limite(Uo(),M.pts,M.i);ni>=3&&(Oo=0),ni<Pe/3.6&&(Pe=ni*3.6,ni<3&&(Oo+=we*8)<8&&(M.parado=0))}return ie[L].comando(W,Pe)}let D=navigator.getGamepads?.()[0],st=D&&Math.abs(D.axes[0])>.12?-D.axes[0]:0,gt=D?.buttons[7]?.value||0,bt=D?.buttons[6]?.value||0,Ot=sp((ht.a||ht.arrowleft?1:0)-(ht.d||ht.arrowright?1:0)+It.e-It.d+st,-1,1),Yt=Math.max(ht.s||ht.arrowdown?1:0,It.freio,bt),be=Math.max(ht.w||ht.arrowup?1:0,It.gas,gt),He=Yt&&W.vel<.6;return{dir:Ot,gas:He?Yt*.6:be,freio:He?0:Yt,re:He?1:0,mao:Xe!=="moto"&&(ht[" "]||It.emp||D?.buttons[0]?.pressed)?1:0,empina:ht[" "]||ht.e||It.emp||D?.buttons[0]?.pressed?1:0}},zo=Ae?_.faixas:i.faixas,uc=D=>zo.find(st=>st[0]===null||D<st[0])||zo.at(-1),yu=["#22c55e","#a3e635","#f59e0b","#ef4444","#ff3fae"],P=D=>yu[zo.indexOf(uc(D))],j=D=>uc(D)[2].split(" (")[0],J=(D,st=2)=>D.toFixed(st).replace(".",","),et=Ae?new Int16Array(0):Kt(i.pn,Int16Array),Y=Ut("#sismo"),mt=Y.getContext("2d"),St=0,zt="",Nt=0,jt=null,Zt=0,Vt=()=>{if(Ae)return _.ruaAqui(W.p[0],W.p[2])||M.nome()||"Belo Horizonte";let D=900,st=-1;for(let gt=0;gt<et.length;gt+=3){let bt=et[gt]/20-W.p[0],Ot=et[gt+1]/20-W.p[2],Yt=bt*bt+Ot*Ot;Yt<D&&(D=Yt,st=et[gt+2])}return st<0?"Belo Horizonte":i.nomes[st]},ce=(D,st,gt,bt,Ot)=>{D.lineWidth=Ot,D.lineJoin="round";let Yt=te.length,be=Pe=>gt/2-sp(Pe*bt,-gt/2+2,gt/2-2),He=null;for(let Pe=1;Pe<Yt;Pe++){let In=te[(St+Pe-1)%Yt],ni=te[(St+Pe)%Yt],Ho=P(Math.abs(ni)*.55);Ho!==He&&(He&&D.stroke(),He=D.strokeStyle=Ho,D.beginPath(),D.moveTo((Pe-1)/Yt*st,be(In))),D.lineTo(Pe/Yt*st,be(ni))}He&&D.stroke()},Ee={},Fe=D=>Ee[D]||=Ut(D),ve=(D,st,gt)=>{let bt=Fe(D);bt["_"+st]!==gt&&(bt["_"+st]=gt,bt[st]=gt)},Me=0,Ht=0,Ce=!0;window.ResizeObserver&&new ResizeObserver(()=>{Ce=!0}).observe(Y);let le=()=>{if(Ce||!window.ResizeObserver){Ce=!1;let Yt=Math.floor(Y.clientWidth*1.5),be=Math.floor(Y.clientHeight*1.5);(Yt!==Me||be!==Ht)&&(Y.width=Me=Yt,Y.height=Ht=be)}ve("#kmh","textContent",String(Math.round(Math.abs(W.vel)*3.6)));let D=y.medido(W.p[0],W.p[2]),st=y.borda(W.p[0],W.p[2])>0,gt=Vt();gt!==zt&&(zt=gt,ve("#rua","textContent",gt));let bt=Math.sqrt(Lt.trecho),Ot=D>.05&&st;if(D>.05&&st?(ve("#medido","innerHTML",`<b style="color:${P(D)}">${J(D)}</b><span>${j(D)}</span>`),ve("#nmed","hidden",!0)):(ve("#medido","innerHTML",'<b class="nada">sem medi\xE7\xE3o</b>'),ve("#nmed","hidden",!st)),ve("#sentido","innerHTML",Math.abs(W.vel)*3.6<15?'<b class="nada">acima de 15 km/h</b>':Ot?Xe==="moto"?`<b>${J(bt)}</b><span>${J(bt/D,1)}\xD7 o carro</span>`:`<b style="color:${P(bt)}">${J(bt)}</b><span>${j(bt)}</span>`:`<b class="nada">${td[y.tipoPiso(W.p[0],W.p[2])].nome||"asfalto"} ${y.tipoPiso(W.p[0],W.p[2])?"(estimado)":"inventado"}</b>`),Vn&&(Si==="real"||Si==="pico")){let Yt=Vn.kmh(W.p[0],W.p[2],W.rumo),be=Yt&&mu(Yt),He=be?`<b style="color:${be[1]}">${Math.round(Yt)}</b><span>km/h, ${be[2]}</span>`:'<b class="nada">sem medi\xE7\xE3o</b>';He!==le.h&&(Ut("#tmedv").innerHTML=le.h=He)}mt.clearRect(0,0,Me,Ht),ce(mt,Me,Ht,Ht/9,2.6),nt!=="fora"&&(X.fillStyle="#0b0d11",X.fillRect(0,0,384,216),X.save(),X.translate(0,78),ce(X,384,138,15,4),X.restore(),X.fillStyle=Ot&&Xe!=="moto"?P(bt):"#d5d8de",X.font="900 64px Overpass, sans-serif",X.fillText(Ot?J(bt):"?",16,66),X.fillStyle="#fff",X.font="700 32px Overpass, sans-serif",X.fillText(Ot?Xe==="moto"?"na moto":j(bt):"ningu\xE9m mediu",Ot?170:80,60),it.needsUpdate=!0)},_e=null,Hi;if(bi.bloom){let D=new Ge(4,4,{type:gn,samples:bi.msaa});if(_e=new uh(r,D),_e.addPass(new fh(R,N)),bi.ao){let st=new ka(R,N,4,4);st.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:10}),st.blendIntensity=.85;let gt=st.setSize.bind(st);st.setSize=(Yt,be)=>gt(Math.ceil(Yt/2),Math.ceil(be/2));let bt=st._overrideVisibility.bind(st);st._overrideVisibility=()=>{bt();for(let Yt of G.postes.values())Yt.visible=!1;st._volta=_.semArvores()};let Ot=st._restoreVisibility.bind(st);st._restoreVisibility=()=>{Ot();for(let Yt of G.postes.values())Yt.visible=!0;st._volta?.()},_e.addPass(st)}Hi=new xo(new At(4,4),.16,.5,1.1),_e.addPass(Hi),_e.addPass(new dh)}let je=()=>{let D=innerWidth,st=innerHeight,gt=st>D;r.setSize(D,st),_e?.setPixelRatio(r.getPixelRatio()),_e?.setSize(D,st),N.aspect=D/st,N.fov=nt==="dentro"?gt?82:66:gt?74:56,N.updateProjectionMatrix()};addEventListener("resize",je),je();let us=new qn,De=new Ye,ye=new br,Gn=new br,ln=0,hn=!1,Rr=0,Wn=D=>{D.p.fromArray(W.p),D.q.fromArray(W.q)},Bo=0;function _1(D){let[st,gt,bt]=W.p;if(!_.existe(st,bt)||_.pronto(st,bt)){if(Bo){Bo=0;let Ot=gt-(_.deck(st,bt)?.h??_.relevo(st,bt));(Ot<-1||Ot>15)&&Hn()}return!1}return Bo||Re("Carregando esta parte de BH\u2026"),(Bo+=D)>.4&&(Bo=.01,_.atualiza(st,bt)),!0}function Mu(D){if(Ae&&_1(D))return;wt+=Math.min(D,.1);let st=0;for(;wt>=we&&st++<60;){if((st===1||st%8===0)&&(W.cmd=_u()),Wn(_t),W.passo(),wt-=we,++ln%4===0){let Yt=W.rodas.reduce((Pe,In)=>Pe+In.s*In.carga,0)/(W.C.massa*9.81);Xt.passo(W.ac-Lt.g,Yt,we*4);let be=Lt.amostra(W.ac,W.vel,we*4),He=y.medido(W.p[0],W.p[2]);if(yt.m.push(He),be){let Pe=yt.m.filter(In=>In>.05);yt.s.push(be.rms),Pe.length>yt.m.length*.8&&yt.media.push([be.rms,Pe.reduce((In,ni)=>In+ni,0)/Pe.length]),(!yt.pior||be.rms>yt.pior[0])&&(yt.pior=[be.rms,zt]),yt.m=[]}ln%8===0&&(te[St]=W.ac-Lt.g,St=(St+1)%te.length)}let Ot=Math.abs(W.vel)>1?Rt.passo(W,we):0;Ot&&(xt.pancada(Ot,Rt.lado),Gt.bate(Ot))}V?.quadro(D,W.p[0],W.p[2],(Ot,Yt)=>_.pronto(Ot,Yt)?_.relevo(Ot,Yt):null);let gt=$?.m?.tipo==="desafio";if(Q&&Si==="sem"&&!gt?Q.l.length&&Q.limpa():Q&&(Q.lento=gt||Si==="comum"||Si==="sem"?null:Vn,Q.quadro(D,Uo(),W.rumo+Math.PI*2+(nt==="fora"?rt.olhar:0)),Q.bate(W)),$?.quadro(D,Math.sqrt(Lt.vivo)),yt.km+=Math.abs(W.vel)*D/1e3,Wn(Wt),W.batida>2&&(xt.pancada(1),Gt.bate(1),$?.batida(W.batida)),W.batida=0,W.caiu&&(W.caiu=0,$?.caiu(),xt.pancada(1),Gt.bate(1),Re("Passou do ponto: a moto virou para tr\xE1s.")),(!isFinite(W.p[0])||W.M[4]<.2||(Ae?!_.existe(W.p[0],W.p[2]):Math.abs(W.p[0])>i.lx/2-12||Math.abs(W.p[2])>i.lz/2-12))&&Hn(),Ae){hs.quadro(D,W.p[0],W.p[2],W.rumo),hs.onde(W.p[0],W.p[2],W.rumo),hs.segue($.rota,$.alvo),(Rr+=D)>.4&&(Rr=0,_.atualiza(W.p[0],W.p[2],W.v[0],W.v[2]),I?.atualiza(_.montados()));return}let bt=ie[L];if(!w){let Ot=1e9;for(let Yt in ie){let be=ie[Yt].acha(W.p[0],W.p[2]);be<Ot&&(Ot=be,L=Yt)}}!hn&&bt.i>bt.pts.length/2-22&&W.vel>1&&Math.abs(bt.ponto(bt.i)[0]-W.p[0])<12&&y1()}function y1(){hn=!0;let D=yt,st=Ut("#fim"),gt=D.media.length?D.media.reduce((Yt,be)=>Yt+be[0],0)/D.media.length:0,bt=D.media.length?D.media.reduce((Yt,be)=>Yt+be[1],0)/D.media.length:0,Ot=L==="ida"?"volta":"ida";Ut("#fim p").textContent=q?bt?`Em ${J(D.km,1)} km, o celular do jogo sentiu ${J(gt)} em m\xE9dia. O celular de verdade mediu ${J(bt)} nesses mesmos trechos.`:S[L]<.3?`Voc\xEA andou ${J(D.km,1)} km numa pista que quase ningu\xE9m mediu.`:`Voc\xEA andou ${J(D.km,1)} km.`:"",Ut("#escuro").classList.add("ve"),q&&st.classList.add("ve"),setTimeout(()=>{dt(),vt(Ot),Ut("#escuro").classList.remove("ve"),q&&Re(T(Ot)),setTimeout(()=>{st.classList.remove("ve"),hn=!1},3800)},900)}function bu(D){let st=wt/we;Ct.position.lerpVectors(_t.p,Wt.p,st),Ct.quaternion.slerpQuaternions(_t.q,Wt.q,st),ct.quadro(W,nt,D),Ct.updateMatrixWorld(!0);let gt=W.rumo,bt=Math.abs(W.vel),Ot=gt-k;Ot=Math.atan2(Math.sin(Ot),Math.cos(Ot)),k+=Ot*Math.min(1,D*(2.2+bt*.14)),rt.quadro(D,bt,w,navigator.getGamepads?.()[0]);let Yt=rt.olhar,be=rt.altura;if(nt==="fora"){let Pe=k+Yt,In=ct.T.dist*(innerHeight>innerWidth?1.2:1)+bt*.035,ni=ct.T.alt-ct.T.mira,Ho=sp(Math.atan2(ni,In)+be,-.12,1.35),Tu=Math.hypot(In,ni)*rt.z,pc=Math.cos(Ho);ft+=(Ct.position.y-ft)*Math.min(1,D*9),Pt.set(Ct.position.x,ft+ct.T.mira-ct.C.cg,Ct.position.z),ye.set(Pt.x-Math.sin(Pe)*Tu*pc,Pt.y+Tu*Math.sin(Ho),Pt.z-Math.cos(Pe)*Tu*pc),ye.lerpVectors(Pt,ye,rt.livre(D,y,Pt,ye));{let Vo=y.tunel?.(ye.x,ye.z);ye.y=Vo?Math.min(Math.max(ye.y,Vo.h+.5),Vo.f<-1.5?Vo.h+5.2-Math.max(0,3-Vo.m)*.5:1e9):Math.max(ye.y,y.relevo(ye.x,ye.z)+.5)}Ft.copy(ye),N.position.copy(Ft);let hp=2.5*pc*pc*Math.min(1,rt.z);Pt.x+=Math.sin(Pe)*hp,Pt.z+=Math.cos(Pe)*hp,N.lookAt(Pt),N.position.y+=Xt.sobe.x,N.rotation.z+=Xt.rola.x,N.rotation.x+=Xt.cabeceia.x}else N.position.copy(ct.olho(nt,ye,Xt.sobe.x*.6)),us.set((nt==="dentro"?ct.T.incl:-.05)-be+Xt.cabeceia.x*1.25,RS+Yt+W.volante*.25,-W.deita*.4+Xt.rola.x*1.25,"YXZ"),N.quaternion.copy(Ct.quaternion).multiply(De.setFromEuler(us));let He=2*B/bi.sombra*8;ye.copy(Ct.position).addScaledVector(Gn.set(Math.sin(gt),0,Math.cos(gt)),B*.55),ye.set(Math.round(ye.x/He)*He,Math.round(ye.y/He)*He,Math.round(ye.z/He)*He),Z.target.position.copy(ye),Z.position.copy(ye).addScaledVector(Eo,220),at?.desenha(Q.l,N),G.quadro(D,N,W),xt.volta(G.chove?1:0,Q?Q.barulho(W.p[0],W.p[2]):0),C.u.uCores.value+=((ot?1:0)-C.u.uCores.value)*Math.min(1,D*5),C.tempo(ut),xt.quadro(W.vel,W.cmd.gas,Math.sqrt(Lt.vivo),Math.max(...W.rodas.map(Pe=>Pe.slip)),nt==="dentro",D),q&&Gt.quadro(Math.sqrt(Lt.vivo),Math.abs(W.vel)>2,xu,D)}let fc=async D=>{if(ct?.tipo===D)return;document.body.classList.add("trocando");let st=await U(D).finally(()=>document.body.classList.remove("trocando")),gt=W.vel,[bt,,Ot]=W.p,Yt=W.rumo,be=!ct;ct&&R.remove(ct.corpo),ct=st,Ct=ct.corpo,Xe=D,cn("v",D),ct.cor(qt),R.add(Ct),xt.tipo=D,be||(W=new Ga(y,ct.C),W.poe(bt,Ot,Yt,Math.max(0,gt)),Lt.limpa(),Xt.limpa(),Rt.limpa(),te.fill(0),Wn(_t),Wn(Wt),window.__jogo.car=W),Ke==="leve"&&(C.sc.veiculo(D),Ct.traverse(He=>He.castShadow=!1)),rp(),je()},M1=D=>{qt=D,cn("cor",D),ct.cor(D),rp()},rp=()=>{document.querySelectorAll("[data-v]").forEach(D=>D.setAttribute("aria-pressed",D.dataset.v===Xe)),document.querySelectorAll("[data-cor]").forEach(D=>D.setAttribute("aria-pressed",D.dataset.cor===qt)),Ut("#bm").textContent=Xe==="moto"?"Ir de carro":"Ir de moto",Ut("#bw").hidden=!1,Ut("#bw").textContent=Xe==="moto"?"Empina":"Drift",Ut("#onde").textContent=Xe==="moto"?"Sentido na moto":"Sentido no jogo"};document.querySelectorAll("[data-v]").forEach(D=>D.onclick=()=>fc(D.dataset.v)),document.querySelectorAll("[data-cor]").forEach(D=>D.onclick=()=>M1(D.dataset.cor)),Ut("#bm").onclick=()=>fc(Xe==="moto"?"carro":"moto"),await fc(Xe),vt(oe,Ae?2:Pn.get("i")?+Pn.get("i"):60),Pn.get("lado")&&vt(Pn.get("lado"),+Pn.get("i")||60),Wn(_t),Wn(Wt),Pn.get("cores")&&$t(),je(),wr(Pn.get("clima")||cn("clima")||"dia",!0);let ko=Math.min(devicePixelRatio,bi.dpr),Vi=new Fh(ko,Math.min(ko,bi.min||.75),D=>{r.setPixelRatio(D),je()}),Su=Ke==="leve",b1=Su?.1:.05;ls?Vi.pula=2:Su&&(Vi.socorro=()=>{cn("fraco","1"),_&&(_.raio=400),Re(Ke==="leve"?"Este celular est\xE1 no limite: deixei a cidade mais leve. Recarregue a p\xE1gina para aliviar mais.":`Este aparelho est\xE1 no limite: deixei a cidade mais leve. Para aliviar mais, escolha a imagem ${Ke==="alta"?"m\xE9dia":"leve"} em Mais.`)});let op=new br(1e9,0,0),ap=D=>{if(requestAnimationFrame(ap),Dt||!Vi.bate(D))return;let st=performance.now(),gt=Math.min(.1,(D-tt)/1e3||.016);if(tt=D,ut+=gt,Mu(gt),bu(gt),q&&(Nt+=gt)>b1&&(Nt=0,le()),Su){C.sc.quadro(W,Ct.position);let bt=op.distanceTo(Z.target.position)>12;bt&&op.copy(Z.target.position),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=bt}_?.obra(),C.corta(N.position),F?.corta(N.position),_e?_e.render(gt):r.render(R,N),Eu.n++,Eu.t+=gt,Vi.js(performance.now()-st)},dc=[];Ut("#vel").addEventListener("pointerdown",D=>{if(dc=[...dc.filter(gt=>D.timeStamp-gt<900),D.timeStamp],dc.length<3)return;dc=[];let st=Ut("#diag");st.hidden=!st.hidden});let cp=r.getContext(),lp=cp.getExtension("WEBGL_debug_renderer_info"),S1=lp?cp.getParameter(lp.UNMASKED_RENDERER_WEBGL):"?";setInterval(()=>{let D=Ut("#diag");D.hidden||(D.textContent=`${Vi.qps.toFixed(0)} quadros/s | tela ${Vi.hz} Hz | nitidez ${Vi.esc.toFixed(2)}${Vi.pula>1?" | modo 30":""} | ${Ke}${ls?" fraco":""} | ${r.domElement.width}\xD7${r.domElement.height} | ${S1}`)},500);let Eu={n:0,t:0};matchMedia("(prefers-reduced-motion: reduce)").matches&&(Xt.forca=.3),window.__jogo={mudaTransito:Fo,get lent(){return Vn},transito:Q,semaforos:V,missoes:$,clima:G,frota:at,mudaClima:wr,desenha:()=>_e?_e.render(.016):r.render(R,N),som:xt,mm:hs,get ritmo(){return Vi},fisica:D=>Mu(D),quadro:D=>bu(D),painel:()=>le(),bal:Xt,car:W,rend:r,med:Eu,cam:N,cena:R,mundo:C,sol:Z,ter:y,anda:D=>{for(let st=0;st<D*60;st++)Mu(1/60),ut+=1/60,bu(1/60);le(),_e?_e.render(.016):r.render(R,N)},pausa:D=>Dt=D,comeca:En,poe:vt,rotas:ie,troca:Bt,pinta:$t,piloto:pe,usa:fc,get V(){return ct},olhar:rt,visao:D=>{nt=D,rt.muda(D),je()}},document.addEventListener("visibilitychange",()=>{document.hidden?xt.desliga():q&&Ut("#bs").getAttribute("aria-pressed")==="true"&&xt.liga()});{let D=_?.M.mostruario(),st=G.amostra(),gt=_?.mostraTudo();D&&R.add(D.G),_e&&r.setRenderTarget(_e.renderTarget1),await r.compileAsync?.(R,N),r.setRenderTarget(null),D?.solta(),st(),gt?.(),_e?_e.render(.016):r.render(R,N)}Ut("#barra i").style.width="100%",document.body.classList.add("pronto"),requestAnimationFrame(ap)}var RS=Math.PI;AS().catch(r=>{console.error(r),document.body.classList.add("erro"),Ut("#carga").textContent="O jogo n\xE3o abriu neste aparelho ("+r.message+"). Tente no computador ou atualize o navegador."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
