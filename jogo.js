var up=0,Du=1,fp=2;var Nu=1,Fc=2,Ri=3,pi=0,Rn=1,Se=2,$e=0,Fs=1,Jn=2,Uu=3,Fu=4,Oc=5,Vn=100,dp=101,pp=102,mp=103,gp=104,$s=200,xp=201,vp=202,_p=203,vc=204,_c=205,da=206,yp=207,pa=208,Mp=209,bp=210,Sp=211,Tp=212,Ep=213,wp=214,Bc=0,zc=1,kc=2,Os=3,Hc=4,Vc=5,Gc=6,Wc=7,qc=0,Ap=1,Rp=2,Zi=0,Xc=1,Yc=2,jc=3,Xr=4,$c=5,Zc=6,Kc=7,_u="attached",Cp="detached",Ou=300,Zs=301,Ks=302,Yr=303,Jc=304,ma=306,on=1e3,Mi=1001,Lr=1002,Ye=1003,Qc=1004;var Js=1005;var ke=1006,jr=1007;var Wn=1008;var qn=1009,Bu=1010,zu=1011,$r=1012,tl=1013,xs=1014,Qn=1015,dn=1016,el=1017,nl=1018,vs=1020,ku=35902,Hu=35899,Vu=1021,Gu=1022,Cn=1023,Dr=1026,_s=1027,ys=1028,il=1029,Wu=1030,sl=1031;var rl=1033,ga=33776,xa=33777,va=33778,_a=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,vl=37813,_l=37814,yl=37815,Ml=37816,bl=37817,Sl=37818,Tl=37819,El=37820,wl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,Ll=36285,Dl=36286;var Bs=2300,zs=2301,xc=2302,yu=2400,Mu=2401,bu=2402,Pp=2500;var qu=0,ya=1,Zr=2,Ip=3200,Nl=3201;var Ma=0,Lp=1,gi="",Ie="srgb",fn="srgb-linear",zo="linear",_e="srgb";var Us=7680;var Su=519,Dp=512,Np=513,Up=514,Xu=515,Fp=516,Op=517,Bp=518,zp=519,yc=35044,ba=35048;var Yu="300 es",fi=2e3,ko=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Oo=Math.PI/180,ks=180/Math.PI;function di(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function fe(r,t,e){return Math.max(t,Math.min(e,r))}function ju(r,t){return(r%t+t)%t}function ug(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function fg(r,t,e){return r!==t?(e-r)/(t-r):0}function Bo(r,t,e){return(1-e)*r+e*t}function dg(r,t,e,n){return Bo(r,t,1-Math.exp(-e*n))}function pg(r,t=1){return t-Math.abs(ju(r,t*2)-t)}function mg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function gg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function xg(r,t){return r+Math.floor(Math.random()*(t-r+1))}function vg(r,t){return r+Math.random()*(t-r)}function _g(r){return r*(.5-Math.random())}function yg(r){r!==void 0&&(wd=r);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mg(r){return r*Oo}function bg(r){return r*ks}function Sg(r){return(r&r-1)===0&&r!==0}function Tg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Eg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function wg(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function be(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var $u={DEG2RAD:Oo,RAD2DEG:ks,generateUUID:di,clamp:fe,euclideanModulo:ju,mapLinear:ug,inverseLerp:fg,lerp:Bo,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:vg,randFloatSpread:_g,seededRandom:yg,degToRad:Mg,radToDeg:bg,isPowerOfTwo:Sg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:wg,normalize:be,denormalize:ui},Pt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),b=Math.atan2(T,m*v);g=Math.sin(g*b)/T,a=Math.sin(a*b)/T}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new O,Ad=new an,re=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],y=i[4],_=i[7],T=i[2],b=i[5],E=i[8];return s[0]=o*x+a*v+l*T,s[3]=o*g+a*y+l*b,s[6]=o*m+a*_+l*E,s[1]=c*x+h*v+u*T,s[4]=c*g+h*y+u*b,s[7]=c*m+h*_+u*E,s[2]=f*x+d*v+p*T,s[5]=f*g+d*y+p*b,s[8]=f*m+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new re;function Zu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Nr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function kp(){let r=Nr("canvas");return r.style.display="block",r}var Rd={};function Ur(r){r in Rd||(Rd[r]=!0,console.warn(r))}function Hp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Cd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let r={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?zo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[fn]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),r}var le=Ag();function Vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xr,Mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Nr("canvas")),xr.width=t.width,xr.height=t.height;let i=xr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rg=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(jh(i[o].image)):s.push(jh(i[o]))}else s=jh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function jh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cg=0,$h=new O,He=class r extends Gi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Mi,i=Mi,s=ke,o=Wn,a=Cn,l=qn,c=r.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=di(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case on:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case on:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Ou;He.DEFAULT_ANISOTROPY=1;var he=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,T=(m+1)/2,b=(h+f)/4,E=(u+x)/4,A=(p+g)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=E/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=A/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new He(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Xa.subVectors(this.max,Ro),vr.subVectors(t.a,Ro),_r.subVectors(t.b,Ro),yr.subVectors(t.c,Ro),as.subVectors(_r,vr),cs.subVectors(yr,_r),Is.subVectors(vr,yr);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Is.z,Is.y,as.z,0,-as.x,cs.z,0,-cs.x,Is.z,0,-Is.x,-as.y,as.x,0,-cs.y,cs.x,0,-Is.y,Is.x,0];return!Zh(e,vr,_r,yr,Xa)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,vr,_r,yr,Xa))?!1:(Ya.crossVectors(as,cs),e=[Ya.x,Ya.y,Ya.z],Zh(e,vr,_r,yr,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new O,new O,new O,new O,new O,new O,new O,new O],ci=new O,qa=new Ke,vr=new O,_r=new O,yr=new O,as=new O,cs=new O,Is=new O,Ro=new O,Xa=new O,Ya=new O,Ls=new O;function Zh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ls.fromArray(r,s);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pg=new Ke,Co=new O,Kh=new O,Je=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Co,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(Kh)),this.expandByPoint(Co.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Oi=new O,Jh=new O,ja=new O,ls=new O,Qh=new O,$a=new O,tu=new O,Hs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Jh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=ls.dot(this.direction),l=-ls.dot(ja),c=ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jh).addScaledVector(ja,f),d}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,s){Qh.subVectors(e,t),$a.subVectors(n,t),tu.crossVectors(Qh,$a);let o=this.direction.dot(tu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);let l=a*this.direction.dot($a.crossVectors(ls,$a));if(l<0)return null;let c=a*this.direction.dot(Qh.cross(ls));if(c<0||l+c>o)return null;let h=-a*ls.dot(tu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ig,t,Lg)}lookAt(t,e,n){let i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),hs.crossVectors(n,kn),hs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),hs.crossVectors(n,kn)),hs.normalize(),Za.crossVectors(kn,hs),i[0]=hs.x,i[4]=Za.x,i[8]=kn.x,i[1]=hs.y,i[5]=Za.y,i[9]=kn.y,i[2]=hs.z,i[6]=Za.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],y=n[7],_=n[11],T=n[15],b=i[0],E=i[4],A=i[8],M=i[12],S=i[1],I=i[5],R=i[9],P=i[13],F=i[2],U=i[6],H=i[10],G=i[14],q=i[3],V=i[7],K=i[11],it=i[15];return s[0]=o*b+a*S+l*F+c*q,s[4]=o*E+a*I+l*U+c*V,s[8]=o*A+a*R+l*H+c*K,s[12]=o*M+a*P+l*G+c*it,s[1]=h*b+u*S+f*F+d*q,s[5]=h*E+u*I+f*U+d*V,s[9]=h*A+u*R+f*H+d*K,s[13]=h*M+u*P+f*G+d*it,s[2]=p*b+x*S+g*F+m*q,s[6]=p*E+x*I+g*U+m*V,s[10]=p*A+x*R+g*H+m*K,s[14]=p*M+x*P+g*G+m*it,s[3]=v*b+y*S+_*F+T*q,s[7]=v*E+y*I+_*U+T*V,s[11]=v*A+y*R+_*H+T*K,s[15]=v*M+y*P+_*G+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,T=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,b=e*v+n*y+i*_+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=v*E,t[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*m-n*f*m)*E,t[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*m+n*l*m)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=y*E,t[5]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*m+e*f*m)*E,t[6]=(p*l*s-o*g*s-p*i*c+e*g*c+o*i*m-e*l*m)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=_*E,t[9]=(p*u*s-h*x*s-p*n*d+e*x*d+h*n*m-e*u*m)*E,t[10]=(o*x*s-p*a*s+p*n*c-e*x*c-o*n*m+e*a*m)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(h*x*i-p*u*i+p*n*f-e*x*f-h*n*g+e*u*g)*E,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,p=s*u,x=o*h,g=o*u,m=a*u,v=l*c,y=l*h,_=l*u,T=n.x,b=n.y,E=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+_)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+m))*b,i[6]=(g+v)*b,i[7]=0,i[8]=(p+y)*E,i[9]=(g-v)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Mr.set(i[0],i[1],i[2]).length(),o=Mr.set(i[4],i[5],i[6]).length(),a=Mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],li.copy(this);let c=1/s,h=1/o,u=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=fi,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===fi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ko)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===fi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===ko)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new O,li=new qt,Ig=new O(0,0,0),Lg=new O(1,1,1),hs=new O,Za=new O,kn=new O,Id=new qt,Ld=new an,Dn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dg=0,Dd=new O,br=new an,Bi=new qt,Ka=new O,Po=new O,Ng=new O,Ug=new an,Nd=new O(1,0,0),Ud=new O(0,1,0),Fd=new O(0,0,1),Od={type:"added"},Fg={type:"removed"},Sr={type:"childadded",child:null},eu={type:"childremoved",child:null},Ue=class r extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new Dn,n=new an,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new re}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Po,Ka,this.up):Bi.lookAt(Ka,Po,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),br.setFromRotationMatrix(Bi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fg),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,Ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new O(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new O,zi=new O,nu=new O,ki=new O,Tr=new O,Er=new O,Bd=new O,iu=new O,su=new O,ru=new O,ou=new he,au=new he,cu=new he,ds=class r{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hi.subVectors(i,e),zi.subVectors(n,e),nu.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(zi),l=hi.dot(nu),c=zi.dot(zi),h=zi.dot(nu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ou.setScalar(0),au.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(t,e),au.fromBufferAttribute(t,n),cu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ou,s.x),o.addScaledVector(au,s.y),o.addScaledVector(cu,s.z),o}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Tr.subVectors(i,n),Er.subVectors(s,n),iu.subVectors(t,n);let l=Tr.dot(iu),c=Er.dot(iu);if(l<=0&&c<=0)return e.copy(n);su.subVectors(t,i);let h=Tr.dot(su),u=Er.dot(su);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Tr,o);ru.subVectors(t,s);let d=Tr.dot(ru),p=Er.dot(ru);if(p>=0&&d<=p)return e.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Er,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Bd.subVectors(s,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Bd,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Tr,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function lu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=ju(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=lu(o,s,t+1/3),this.g=lu(o,s,t),this.b=lu(o,s,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return le.workingToColorSpace(yn.copy(this),t),Math.round(fe(yn.r*255,0,255))*65536+Math.round(fe(yn.g*255,0,255))*256+Math.round(fe(yn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,s=yn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Ie){le.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Ja);let n=Bo(us.h,Ja.h,e),i=Bo(us.s,Ja.s,e),s=Bo(us.l,Ja.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new It;It.NAMES=Vp;var Og=0,Mn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Fs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=_c,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},je=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new O,Qa=new Pt,Bg=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var Go=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},zg=0,Zn=new qt,hu=new Ue,wr=new O,Hn=new Ke,Io=new Ke,rn=new O,Qt=class r extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Hn.min,Io.min),Hn.expandByPoint(rn),rn.addVectors(Hn.max,Io.max),Hn.expandByPoint(rn)):(Hn.expandByPoint(Io.min),Hn.expandByPoint(Io.max))}Hn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)rn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(rn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),rn.add(wr)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let c=new O,h=new O,u=new O,f=new Pt,d=new Pt,p=new Pt,x=new O,g=new O;function m(A,M,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[A].add(x),a[M].add(x),a[S].add(x),l[A].add(g),l[M].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,M=v.length;A<M;++A){let S=v[A],I=S.start,R=S.count;for(let P=I,F=I+R;P<F;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new O,_=new O,T=new O,b=new O;function E(A){T.fromBufferAttribute(i,A),b.copy(T);let M=a[A];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(b,M);let I=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,M=v.length;A<M;++A){let S=v[A],I=S.start,R=S.count;for(let P=I,F=I+R;P<F;P+=3)E(t.getX(P+0)),E(t.getX(P+1)),E(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zd=new qt,Ds=new Hs,tc=new Je,kd=new O,ec=new O,nc=new O,ic=new O,uu=new O,sc=new O,Hd=new O,rc=new O,Kt=class extends Ue{constructor(t=new Qt,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(uu.fromBufferAttribute(u,t),o?sc.addScaledVector(uu,h):sc.addScaledVector(uu.sub(e),h))}e.add(sc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),Ds.copy(t.ray).recast(t.near),!(tc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(tc,kd)===null||Ds.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(zd.copy(s).invert(),Ds.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let b=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);i=oc(this,m,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=oc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let b=_,E=_+1,A=_+2;i=oc(this,m,t,n,c,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,_=g+2;i=oc(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function kg(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===pi,a),l===null)return null;rc.copy(a),rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?null:{distance:c,point:rc.clone(),object:r}}function oc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ec),r.getVertexPosition(l,nc),r.getVertexPosition(c,ic);let h=kg(r,t,e,n,ec,nc,ic,Hd);if(h){let u=new O;ds.getBarycoord(Hd,ec,nc,ic,u),i&&(h.uv=ds.getInterpolatedAttribute(i,a,l,c,u,new Pt)),s&&(h.uv1=ds.getInterpolatedAttribute(s,a,l,c,u,new Pt)),o&&(h.normal=ds.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};ds.getNormal(ec,nc,ic,f.normal),h.face=f,h.barycoord=u}return h}var bn=class r extends Qt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(x,g,m,v,y,_,T,b,E,A,M){let S=_/E,I=T/A,R=_/2,P=T/2,F=b/2,U=E+1,H=A+1,G=0,q=0,V=new O;for(let K=0;K<H;K++){let it=K*I-P;for(let Mt=0;Mt<U;Mt++){let Vt=Mt*S-R;V[x]=Vt*v,V[g]=it*y,V[m]=F,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(Mt/E),u.push(1-K/A),G+=1}}for(let K=0;K<A;K++)for(let it=0;it<E;it++){let Mt=f+it+U*K,Vt=f+it+U*(K+1),at=f+(it+1)+U*(K+1),et=f+(it+1)+U*K;l.push(Mt,Vt,et),l.push(Vt,at,et),q+=6}a.addGroup(d,q,M),d+=q,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(r){let t={};for(let e=0;e<r.length;e++){let n=Qs(r[e]);for(let i in n)t[i]=n[i]}return t}function Hg(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ku(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var pn={clone:Qs,merge:Tn},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new O,Vd=new Pt,Gd=new Pt,Xe=class extends qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Gd),e.subVectors(Gd,Vd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ar=-90,Rr=1,Tc=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(Ar,Rr,t,e);i.layers=this.layers,this.add(i);let s=new Xe(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let o=new Xe(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends He{constructor(t=[],e=Zs,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bn(5,5,5),s=new me({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:$e});s.uniforms.tEquirect.value=e;let o=new Kt(i,s),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=ke),new Tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},de=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yo=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jo=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Br=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new O,zr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wd=new O,qd=new he,Xd=new he,qg=new O,Yd=new qt,ac=new O,fu=new Je,jd=new qt,du=new Hs,$o=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ke),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Je),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ac),this.boundingSphere.expandByPoint(ac)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(i),t.ray.intersectsSphere(fu)!==!1&&(jd.copy(i).invert(),du.copy(t.ray).applyMatrix4(jd),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;qd.fromBufferAttribute(i.attributes.skinIndex,t),Xd.fromBufferAttribute(i.attributes.skinWeight,t),Wd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Xd.getComponent(s);if(o!==0){let a=qd.getComponent(s);Yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qg.copy(Wd).applyMatrix4(Yd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qe=class extends He{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ye,h=Ye,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$d=new qt,Xg=new qt,Zo=class r{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Xg;$d.multiplyMatrices(a,e[s]),$d.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qe(e,t,t,Cn,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new kr),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Gn=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new qt,Zd=new qt,cc=[],Kd=new Ke,Yg=new qt,Lo=new Kt,Do=new Je,Nn=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Kd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Do.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),t.ray.intersectsSphere(Do)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Cr),Zd.multiplyMatrices(n,Cr),Lo.matrixWorld=Zd,Lo.raycast(t,cc);for(let o=0,a=cc.length;o<a;o++){let l=cc[o];l.instanceId=s,l.object=this,e.push(l)}cc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qe(new Float32Array(i*this.count),i,this.count,ys,Qn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pu=new O,jg=new O,$g=new re,yi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=pu.subVectors(n,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$g.getNormalMatrix(t),i=this.coplanarPoint(pu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Je,Zg=new Pt(.5,.5),lc=new O,Hr=class{constructor(t=new yi,e=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],v=s[12],y=s[13],_=s[14],T=s[15];if(i[0].setComponents(c-o,d-h,m-p,T-v).normalize(),i[1].setComponents(c+o,d+h,m+p,T+v).normalize(),i[2].setComponents(c+a,d+u,m+x,T+y).normalize(),i[3].setComponents(c-a,d-u,m-x,T-y).normalize(),n)i[4].setComponents(l,f,g,_).normalize(),i[5].setComponents(c-l,d-f,m-g,T-_).normalize();else if(i[4].setComponents(c-l,d-f,m-g,T-_).normalize(),e===fi)i[5].setComponents(c+l,d+f,m+g,T+_).normalize();else if(e===ko)i[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Zg.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(lc.x=i.normal.x>0?t.max.x:t.min.x,lc.y=i.normal.y>0?t.max.y:t.min.y,lc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wc=new O,Ac=new O,Jd=new qt,No=new Hs,hc=new Je,mu=new O,Qd=new O,Vs=class extends Ue{constructor(t=new Qt,e=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)wc.fromBufferAttribute(e,i-1),Ac.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wc.distanceTo(Ac);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),hc.radius+=s,t.ray.intersectsSphere(hc)===!1)return;Jd.copy(i).invert(),No.copy(t.ray).applyMatrix4(Jd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),y=uc(this,t,No,l,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=uc(this,t,No,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=uc(this,t,No,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=uc(this,t,No,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function uc(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(wc.fromBufferAttribute(a,i),Ac.fromBufferAttribute(a,s),e.distanceSqToSegment(wc,Ac,mu,Qd)>n)return;mu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:Qd.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var tp=new O,ep=new O,Wi=class extends Vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tp.fromBufferAttribute(e,i),ep.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tp.distanceTo(ep);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ko=class extends Vs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ms=class extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},np=new qt,Tu=new Hs,fc=new Je,dc=new O,Gs=class extends Ue{constructor(t=new Qt,e=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(i),fc.radius+=s,t.ray.intersectsSphere(fc)===!1)return;np.copy(i).invert(),Tu.copy(t.ray).applyMatrix4(np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);dc.fromBufferAttribute(u,g),ip(dc,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)dc.fromBufferAttribute(u,p),ip(dc,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ip(r,t,e,n,i,s,o){let a=Tu.distanceSqToPoint(r);if(a<e){let l=new O;Tu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mi=class extends He{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends He{constructor(t,e,n=xs,i,s,o,a=Ye,l=Ye,c,h=Dr,u=1){if(h!==Dr&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jo=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qo=class r extends Qt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new O,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class r extends Qt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){let _=new O,T=new O,b=0,E=(e-t)/n;for(let A=0;A<=s;A++){let M=[],S=A/s,I=S*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,F=P*l+a,U=Math.sin(F),H=Math.cos(F);T.x=I*U,T.y=-S*n+g,T.z=I*H,u.push(T.x,T.y,T.z),_.set(U,E,H).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-S),M.push(p++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<s;M++){let S=x[M][A],I=x[M+1][A],R=x[M+1][A+1],P=x[M][A+1];(t>0||M!==0)&&(h.push(S,I,P),b+=3),(e>0||M!==s-1)&&(h.push(I,R,P),b+=3)}c.addGroup(m,b,0),m+=b}function y(_){let T=p,b=new Pt,E=new O,A=0,M=_===!0?t:e,S=_===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;let I=p;for(let R=0;R<=i;R++){let F=R/i*l+a,U=Math.cos(F),H=Math.sin(F);E.x=M*H,E.y=g*S,E.z=M*U,u.push(E.x,E.y,E.z),f.push(0,S,0),b.x=U*.5+.5,b.y=H*.5*S+.5,d.push(b.x,b.y),p++}for(let R=0;R<i;R++){let P=T+R,F=I+R;_===!0?h.push(F,F+1,P):h.push(F+1,F,P),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Kg(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Gp(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=n1(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ta(s,o,e,a,l,c,0),o}function Gp(r,t,e,n,i){let s;if(i===d1(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=sp(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=sp(o/n|0,r[o],r[o+1],s);return s&&Vr(s,s.next)&&(na(s),s=s.next),s}function qs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(r,t,e,n,i,s,o){if(!r)return;!o&&s&&a1(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Qg(r,n,i,s):Jg(r)){t.push(l.i,r.i,c.i),na(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=t1(qs(r),t),ta(r,t,e,n,i,s,2)):o===2&&e1(r,t,e,n,i,s):ta(qs(r),t,e,n,i,s,1);break}}}function Jg(r){let t=r.prev,e=r,n=r.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Fo(i,a,s,l,o,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qg(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ne(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=Eu(d,p,t,e,n),v=Eu(x,g,t,e,n),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Fo(a,h,l,u,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Fo(a,h,l,u,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Fo(a,h,l,u,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Fo(a,h,l,u,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function t1(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Vr(n,i)&&qp(n,e,e.next,i)&&ea(n,i)&&ea(i,n)&&(t.push(n.i,e.i,i.i),na(e),na(e.next),e=r=i),e=e.next}while(e!==r);return qs(e)}function e1(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h1(o,a)){let l=Xp(o,a);o=qs(o,o.next),l=qs(l,l.next),ta(o,t,e,n,i,s,0),ta(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function n1(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Gp(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(l1(c))}i.sort(i1);for(let s=0;s<i.length;s++)e=s1(i[s],e);return e}function i1(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function s1(r,t){let e=r1(r,t);if(!e)return t;let n=Xp(e,r);return qs(n,n.next),qs(e,e.next)}function r1(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Vr(r,e))return e;do{if(Vr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wp(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ea(e,r)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&o1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function o1(r,t){return Ne(r.prev,r,t.prev)<0&&Ne(t.next,r,r.next)<0}function a1(r,t,e,n){let i=r;do i.z===0&&(i.z=Eu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,c1(i)}function c1(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Eu(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function l1(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Wp(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Fo(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Wp(r,t,e,n,i,s,o,a)}function h1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!u1(r,t)&&(ea(r,t)&&ea(t,r)&&f1(r,t)&&(Ne(r.prev,r,t.prev)||Ne(r,t.prev,t))||Vr(r,t)&&Ne(r.prev,r,r.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vr(r,t){return r.x===t.x&&r.y===t.y}function qp(r,t,e,n){let i=mc(Ne(r,t,e)),s=mc(Ne(r,t,n)),o=mc(Ne(e,n,r)),a=mc(Ne(e,n,t));return!!(i!==s&&o!==a||i===0&&pc(r,e,t)||s===0&&pc(r,n,t)||o===0&&pc(e,r,n)||a===0&&pc(e,t,n))}function pc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function mc(r){return r>0?1:r<0?-1:0}function u1(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ea(r,t){return Ne(r.prev,r,r.next)<0?Ne(r,t,r.next)>=0&&Ne(r,r.prev,t)>=0:Ne(r,t,r.prev)<0||Ne(r,r.next,t)<0}function f1(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Xp(r,t){let e=wu(r.i,r.x,r.y),n=wu(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function sp(r,t,e,n){let i=wu(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wu(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d1(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Au=class{static triangulate(t,e,n=2){return Kg(t,e,n)}},Xs=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];rp(t),op(n,t);let o=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,op(n,e[l]);let a=Au.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function rp(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function op(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Kn=class r extends Qt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let y=0;y<c;y++){let _=y*u-s;p.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,_=v+c*(m+1),T=v+1+c*(m+1),b=v+1+c*m;d.push(y,_,b),d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ia=class r extends Qt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let b=T/e;u.x=-t*Math.cos(i+b*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+b*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(b+_,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=h[m][v+1],_=h[m][v],T=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(y,_,b),(m!==n-1||l<Math.PI)&&d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cn=class extends Le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ra=class extends Mn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Si=class extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gr=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gc(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function p1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function m1(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ap(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Yp(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mu:s=t,a=2*e-n;break;case bu:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mu:o=t,l=2*n-e;break;case bu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+v*o[c+T]+y*o[l+T]+_*o[u+T];return s}},Pc=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Ic=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gc(e,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gc(t.times,Array),values:gc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case zs:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&p1(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=zs;var Xi=class extends Un{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Bs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};oa.prototype.ValueTypeName="color";var Ti=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};Ti.prototype.ValueTypeName="number";var Lc=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ei=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Un{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Bs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};wi.prototype.ValueTypeName="vector";var aa=class{constructor(t="",e=-1,n=[],i=Pp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(x1(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(Un.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=m1(l);l=ap(l,1,h),c=ap(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ti(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];Yp(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let y=f[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Ti(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(wi,d+".position",f,"pos",i),n(Ei,d+".quaternion",f,"rot",i),n(wi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function g1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return oa;case"quaternion":return Ei;case"bool":case"boolean":return Xi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function x1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=g1(r.type);if(r.times===void 0){let e=[],n=[];Yp(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var bi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Dc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jp=new Dc,Ai=class{constructor(t){this.manager=t!==void 0?t:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Ru=class extends Error{constructor(t,e){super(t),this.response=e}},Wr=class extends Ai{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=bi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Hi[t]!==void 0){Hi[t].push({onLoad:e,onProgress:n,onError:i});return}Hi[t]=[],Hi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,E=h.length;b<E;b++){let A=h[b];A.onProgress&&A.onProgress(T)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{bi.add(`file:${t}`,c);let h=Hi[t];delete Hi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Hi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Hi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Nc=class extends Ai{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=bi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Pr.get(o);u===void 0&&(u=[],Pr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Nr("img");function l(){h(),e&&e(this);let u=Pr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),bi.remove(`image:${t}`);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Pr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var ca=class extends Ai{constructor(t){super(t)}load(t,e,n,i){let s=new He,o=new Nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},qr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var gu=new qt,cp=new O,lp=new O,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cu=class extends la{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ks*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ys=class extends qr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hp=new qt,Uo=new O,xu=new O,Pu=class extends la{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Uo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Uo),xu.copy(n.position),xu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xu),n.updateMatrixWorld(),i.makeTranslation(-Uo.x,-Uo.y,-Uo.z),hp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp,n.coordinateSystem,n.reversedDepth)}},ha=class extends qr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ji=class extends qo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends la{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $i=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ua=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vu=new WeakMap,gs=class extends Ai{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=bi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(vu.has(o)===!0)i&&i(vu.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vu.set(l,c),bi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});bi.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Uc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},fa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Ju="\\[\\]\\.:\\/",v1=new RegExp("["+Ju+"]","g"),Qu="[^"+Ju+"]",_1="[^"+Ju.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",Qu),M1=/(WCOD+)?/.source.replace("WCOD",_1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),T1=new RegExp("^"+y1+M1+b1+S1+"$"),E1=["material","materials","bones","map"],Lu=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(t){let e=T1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);E1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Lu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);function tf(r,t,e,n){let i=w1(n);switch(e){case Vu:return r*t;case ys:return r*t/i.components*i.byteLength;case il:return r*t/i.components*i.byteLength;case Wu:return r*t*2/i.components*i.byteLength;case sl:return r*t*2/i.components*i.byteLength;case Gu:return r*t*3/i.components*i.byteLength;case Cn:return r*t*4/i.components*i.byteLength;case rl:return r*t*4/i.components*i.byteLength;case ga:case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case va:case _a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(r,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(r,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ll:case Dl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w1(r){switch(r){case qn:case Bu:return{byteLength:1,components:1};case $r:case zu:case dn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case xs:case tl:case Qn:return{byteLength:4,components:1};case ku:case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function R1(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,Q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Ax=`struct PhysicalMaterial {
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Zv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,Qv=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:C1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:N1,aomap_fragment:U1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:k1,bsdfs:H1,iridescence_fragment:V1,bumpmap_pars_fragment:G1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:Y1,color_fragment:j1,color_pars_fragment:$1,color_pars_vertex:Z1,color_vertex:K1,common:J1,cube_uv_reflection_fragment:Q1,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ox,envmap_fragment:ax,envmap_common_pars_fragment:cx,envmap_pars_fragment:lx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:Mx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:_x,lights_pars_begin:yx,lights_toon_fragment:bx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ex,lights_physical_fragment:wx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:kx,morphinstance_vertex:Hx,morphcolor_vertex:Vx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:Yx,normal_pars_fragment:jx,normal_pars_vertex:$x,normal_vertex:Zx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:tv,iridescence_pars_fragment:ev,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:ov,dithering_pars_fragment:av,roughnessmap_fragment:cv,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:uv,shadowmap_vertex:fv,shadowmask_pars_fragment:dv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:xv,specularmap_fragment:vv,specularmap_pars_fragment:_v,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:bv,transmission_pars_fragment:Sv,uv_pars_fragment:Tv,uv_pars_vertex:Ev,uv_vertex:wv,worldpos_vertex:Av,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Iv,cube_vert:Lv,cube_frag:Dv,depth_vert:Nv,depth_frag:Uv,distanceRGBA_vert:Fv,distanceRGBA_frag:Ov,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:kv,linedashed_frag:Hv,meshbasic_vert:Vv,meshbasic_frag:Gv,meshlambert_vert:Wv,meshlambert_frag:qv,meshmatcap_vert:Xv,meshmatcap_frag:Yv,meshnormal_vert:jv,meshnormal_frag:$v,meshphong_vert:Zv,meshphong_frag:Kv,meshphysical_vert:Jv,meshphysical_frag:Qv,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ci={basic:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Tn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Tn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Tn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Tn([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ci.physical={uniforms:Tn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ul={r:0,b:0,g:0},tr=new Dn,c_=new qt;function l_(r,t,e,n,i,s,o){let a=new It(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=p(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),_=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){let T=p(_);T&&(T.isCubeTexture||T.mapping===ma)?(h===void 0&&(h=new Kt(new bn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Qs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(tr)),h.material.toneMapped=le.getTransfer(T.colorSpace)!==_e,(u!==T||f!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Kt(new Kn(2,2),new me({name:"BackgroundMaterial",uniforms:Qs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==_e,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Ul,Ku(r)),n.buffers.color.setClear(Ul.r,Ul.g,Ul.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:v}}function h_(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(S,I,R,P,F){let U=!1,H=u(P,R,I);s!==H&&(s=H,c(s.object)),U=d(S,P,R,F),U&&p(S,P,R,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(S,I,R,P),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,I,R){let P=R.wireframe===!0,F=n[S.id];F===void 0&&(F={},n[S.id]=F);let U=F[I.id];U===void 0&&(U={},F[I.id]=U);let H=U[P];return H===void 0&&(H=f(l()),U[P]=H),H}function f(S){let I=[],R=[],P=[];for(let F=0;F<e;F++)I[F]=0,R[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:P,object:S,attributes:{},index:null}}function d(S,I,R,P){let F=s.attributes,U=I.attributes,H=0,G=R.getAttributes();for(let q in G)if(G[q].location>=0){let K=F[q],it=U[q];if(it===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),K===void 0||K.attribute!==it||it&&K.data!==it.data)return!0;H++}return s.attributesNum!==H||s.index!==P}function p(S,I,R,P){let F={},U=I.attributes,H=0,G=R.getAttributes();for(let q in G)if(G[q].location>=0){let K=U[q];K===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let it={};it.attribute=K,K&&K.data&&(it.data=K.data),F[q]=it,H++}s.attributes=F,s.attributesNum=H,s.index=P}function x(){let S=s.newAttributes;for(let I=0,R=S.length;I<R;I++)S[I]=0}function g(S){m(S,0)}function m(S,I){let R=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;R[S]=1,P[S]===0&&(r.enableVertexAttribArray(S),P[S]=1),F[S]!==I&&(r.vertexAttribDivisor(S,I),F[S]=I)}function v(){let S=s.newAttributes,I=s.enabledAttributes;for(let R=0,P=I.length;R<P;R++)I[R]!==S[R]&&(r.disableVertexAttribArray(R),I[R]=0)}function y(S,I,R,P,F,U,H){H===!0?r.vertexAttribIPointer(S,I,R,F,U):r.vertexAttribPointer(S,I,R,P,F,U)}function _(S,I,R,P){x();let F=P.attributes,U=R.getAttributes(),H=I.defaultAttributeValues;for(let G in U){let q=U[G];if(q.location>=0){let V=F[G];if(V===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let K=V.normalized,it=V.itemSize,Mt=t.get(V);if(Mt===void 0)continue;let Vt=Mt.buffer,at=Mt.type,et=Mt.bytesPerElement,k=at===r.INT||at===r.UNSIGNED_INT||V.gpuType===tl;if(V.isInterleavedBufferAttribute){let Y=V.data,nt=Y.stride,ut=V.offset;if(Y.isInstancedInterleavedBuffer){for(let z=0;z<q.locationSize;z++)m(q.location+z,Y.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let z=0;z<q.locationSize;z++)g(q.location+z);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let z=0;z<q.locationSize;z++)y(q.location+z,it/q.locationSize,at,K,nt*et,(ut+it/q.locationSize*z)*et,k)}else{if(V.isInstancedBufferAttribute){for(let Y=0;Y<q.locationSize;Y++)m(q.location+Y,V.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Y=0;Y<q.locationSize;Y++)g(q.location+Y);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let Y=0;Y<q.locationSize;Y++)y(q.location+Y,it/q.locationSize,at,K,it*et,it/q.locationSize*Y*et,k)}}else if(H!==void 0){let K=H[G];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(q.location,K);break;case 3:r.vertexAttrib3fv(q.location,K);break;case 4:r.vertexAttrib4fv(q.location,K);break;default:r.vertexAttrib1fv(q.location,K)}}}}v()}function T(){A();for(let S in n){let I=n[S];for(let R in I){let P=I[R];for(let F in P)h(P[F].object),delete P[F];delete I[R]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let R in I){let P=I[R];for(let F in P)h(P[F].object),delete P[F];delete I[R]}delete n[S.id]}function E(S){for(let I in n){let R=n[I];if(R[S.id]===void 0)continue;let P=R[S.id];for(let F in P)h(P[F].object),delete P[F];delete R[S.id]}}function A(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function u_(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function f_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Cn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qn&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function d_(r){let t=this,e=null,n=0,i=!1,s=!1,o=new yi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,y=v*4,_=m.clippingState||null;l.value=_,_=h(p,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function p_(r){let t=new WeakMap;function e(o,a){return a===Yr?o.mapping=Zs:a===Jc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yr||a===Jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ec(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Jr=4,$p=[.125,.215,.35,.446,.526,.582],ir=20,ef=new ji,Zp=new It,nf=null,sf=0,rf=0,of=!1,nr=(1+Math.sqrt(5))/2,Kr=1/nr,Kp=[new O(-nr,Kr,0),new O(nr,Kr,0),new O(-Kr,0,nr),new O(Kr,0,nr),new O(0,nr,-Kr),new O(0,nr,Kr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],m_=new O,to=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=m_}=s;nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nf,sf,rf),this._renderer.xr.enabled=of,t.scissorTest=!1,Fl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:dn,format:Cn,colorSpace:fn,depthBuffer:!1},i=Jp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(s)),this._blurMaterial=x_(s,t,e)}return i}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,ef)}_sceneToCubeUV(t,e,n,i,s){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zp),u.toneMapping=Zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new je({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new Kt(new bn,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Zp),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;Fl(i,_*T,y>2?T:0,T,T),u.setRenderTarget(i),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Zs||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Fl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ef)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kp[(i-s-1)%Kp.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ir-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):ir;g>ir&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let m=[],v=0;for(let E=0;E<ir;++E){let A=E/x,M=Math.exp(-A*A/2);m.push(M),E===0?v+=M:E<g&&(v+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-Jr?i-y+Jr:0),b=4*(this._cubeSize-_);Fl(e,T,b,3*_,2*_),l.setRenderTarget(e),l.render(u,ef)}};function g_(r){let t=[],e=[],n=[],i=r,s=r-Jr+1+$p.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Jr?l=$p[o-r+Jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),y=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let b=0;b<d;b++){let E=b%3*2/3-1,A=b>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(M,x*p*b),y.set(f,g*p*b);let S=[b,b,b,b,b,b];_.set(S,m*p*b)}let T=new Qt;T.setAttribute("position",new xe(v,x)),T.setAttribute("uv",new xe(y,g)),T.setAttribute("faceIndex",new xe(_,m)),t.push(T),i>Jr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jp(r,t,e){let n=new Ve(r,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function x_(r,t,e){let n=new Float32Array(ir),i=new O(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gf(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function Qp(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gf(),fragmentShader:`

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
		`,blending:$e,depthTest:!1,depthWrite:!1})}function tm(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$e,depthTest:!1,depthWrite:!1})}function gf(){return`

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
	`}function v_(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yr||l===Jc,h=l===Zs||l===Ks;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new to(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new to(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function __(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function y_(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],b=v[y+1],E=v[y+2];f.push(T,b,b,E,E,T)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,b=y+1,E=y+2;f.push(T,b,b,E,E,T)}}else return;let g=new(Zu(f)?Wo:Go)(f,1);g.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function M_(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b_(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S_(r,t,e){let n=new WeakMap,i=new he;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*T*4*u),E=new Ho(b,_,T,u);E.type=Qn,E.needsUpdate=!0;let A=y*4;for(let S=0;S<u;S++){let I=g[S],R=m[S],P=v[S],F=_*T*4*S;for(let U=0;U<I.count;U++){let H=U*A;d===!0&&(i.fromBufferAttribute(I,U),b[F+H+0]=i.x,b[F+H+1]=i.y,b[F+H+2]=i.z,b[F+H+3]=0),p===!0&&(i.fromBufferAttribute(R,U),b[F+H+4]=i.x,b[F+H+5]=i.y,b[F+H+6]=i.z,b[F+H+7]=0),x===!0&&(i.fromBufferAttribute(P,U),b[F+H+8]=i.x,b[F+H+9]=i.y,b[F+H+10]=i.z,b[F+H+11]=P.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new Pt(_,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function T_(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var _m=new He,em=new Ws(1,1),ym=new Ho,Mm=new Sc,bm=new Xo,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),om=new Float32Array(4);function eo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=nm[i];if(s===void 0&&(s=new Float32Array(i),nm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function tn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function en(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function zl(r,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function E_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function w_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2fv(this.addr,t),en(e,t)}}function A_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;r.uniform3fv(this.addr,t),en(e,t)}}function R_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4fv(this.addr,t),en(e,t)}}function C_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;om.set(n),r.uniformMatrix2fv(this.addr,!1,om),en(e,n)}}function P_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;rm.set(n),r.uniformMatrix3fv(this.addr,!1,rm),en(e,n)}}function I_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;sm.set(n),r.uniformMatrix4fv(this.addr,!1,sm),en(e,n)}}function L_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function D_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2iv(this.addr,t),en(e,t)}}function N_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;r.uniform3iv(this.addr,t),en(e,t)}}function U_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4iv(this.addr,t),en(e,t)}}function F_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function O_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2uiv(this.addr,t),en(e,t)}}function B_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;r.uniform3uiv(this.addr,t),en(e,t)}}function z_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4uiv(this.addr,t),en(e,t)}}function k_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(em.compareFunction=Xu,s=em):s=_m,e.setTexture2D(t||s,i)}function H_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mm,i)}function V_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||bm,i)}function G_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ym,i)}function W_(r){switch(r){case 5126:return E_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function q_(r,t){r.uniform1fv(this.addr,t)}function X_(r,t){let e=eo(t,this.size,2);r.uniform2fv(this.addr,e)}function Y_(r,t){let e=eo(t,this.size,3);r.uniform3fv(this.addr,e)}function j_(r,t){let e=eo(t,this.size,4);r.uniform4fv(this.addr,e)}function $_(r,t){let e=eo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Z_(r,t){let e=eo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function K_(r,t){let e=eo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function J_(r,t){r.uniform1iv(this.addr,t)}function Q_(r,t){r.uniform2iv(this.addr,t)}function ty(r,t){r.uniform3iv(this.addr,t)}function ey(r,t){r.uniform4iv(this.addr,t)}function ny(r,t){r.uniform1uiv(this.addr,t)}function iy(r,t){r.uniform2uiv(this.addr,t)}function sy(r,t){r.uniform3uiv(this.addr,t)}function ry(r,t){r.uniform4uiv(this.addr,t)}function oy(r,t,e){let n=this.cache,i=t.length,s=zl(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_m,s[o])}function ay(r,t,e){let n=this.cache,i=t.length,s=zl(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mm,s[o])}function cy(r,t,e){let n=this.cache,i=t.length,s=zl(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||bm,s[o])}function ly(r,t,e){let n=this.cache,i=t.length,s=zl(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ym,s[o])}function hy(r){switch(r){case 5126:return q_;case 35664:return X_;case 35665:return Y_;case 35666:return j_;case 35674:return $_;case 35675:return Z_;case 35676:return K_;case 5124:case 35670:return J_;case 35667:case 35671:return Q_;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}var cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hy(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function am(r,t){r.seq.push(t),r.map[t.id]=t}function uy(r,t,e){let n=r.name,i=n.length;for(af.lastIndex=0;;){let s=af.exec(n),o=af.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){am(e,c===void 0?new cf(a,r,t):new lf(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new hf(a),am(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);uy(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function cm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var fy=37297,dy=0;function py(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lm=new re;function my(r){le._getMatrix(lm,le.workingColorSpace,r);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case zo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function hm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+py(r.getShaderSource(t),a)}else return s}function gy(r,t){let e=my(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xy(r,t){let e;switch(t){case Xc:e="Linear";break;case Yc:e="Reinhard";break;case jc:e="Cineon";break;case Xr:e="ACESFilmic";break;case Zc:e="AgX";break;case Kc:e="Neutral";break;case $c:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new O;function vy(){le.getLuminanceCoefficients(Ol);let r=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function yy(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function My(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Sa(r){return r!==""}function um(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(r){return r.replace(by,Ty)}var Sy=new Map;function Ty(r,t){let e=se[t];if(e===void 0){let n=Sy.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uf(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(r){return r.replace(Ey,wy)}function wy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function pm(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Ay(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function Ry(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Zs:case Ks:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cy(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Py(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case qc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function Iy(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ly(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ay(e),c=Ry(e),h=Cy(e),u=Py(e),f=Iy(e),d=_y(e),p=yy(s),x=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(g=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?se.tonemapping_pars_fragment:"",e.toneMapping!==Zi?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),o=uf(o),o=um(o,e),o=fm(o,e),a=uf(a),a=um(a,e),a=fm(a,e),o=dm(o),a=dm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+g+o,_=v+m+a,T=cm(i,i.VERTEX_SHADER,y),b=cm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(I){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",P=i.getShaderInfoLog(T)||"",F=i.getShaderInfoLog(b)||"",U=R.trim(),H=P.trim(),G=F.trim(),q=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,T,b);else{let K=hm(i,T,"vertex"),it=hm(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+K+`
`+it)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||G==="")&&(V=!1);V&&(I.diagnostics={runnable:q,programLog:U,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(T),i.deleteShader(b),A=new Qr(i,x),M=My(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,fy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var Dy=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new df(t),e.set(t,n)),n}},df=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Ny(r,t,e,n,i,s,o){let a=new Vo,l=new ff,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,I,R,P){let F=R.fog,U=P.geometry,H=M.isMeshStandardMaterial?R.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),q=G&&G.mapping===ma?G.image.height:null,V=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,it=K!==void 0?K.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Vt,at,et,k;if(V){let ge=Ci[V];Vt=ge.vertexShader,at=ge.fragmentShader}else Vt=M.vertexShader,at=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),k=l.getFragmentShaderID(M);let Y=r.getRenderTarget(),nt=r.state.buffers.depth.getReversed(),ut=P.isInstancedMesh===!0,z=P.isBatchedMesh===!0,St=!!M.map,Ct=!!M.matcap,D=!!G,$t=!!M.aoMap,Ft=!!M.lightMap,wt=!!M.bumpMap,pt=!!M.normalMap,Xt=!!M.displacementMap,lt=!!M.emissiveMap,Ut=!!M.metalnessMap,Jt=!!M.roughnessMap,ue=M.anisotropy>0,L=M.clearcoat>0,w=M.dispersion>0,X=M.iridescence>0,Q=M.sheen>0,st=M.transmission>0,$=ue&&!!M.anisotropyMap,xt=L&&!!M.clearcoatMap,ot=L&&!!M.clearcoatNormalMap,_t=L&&!!M.clearcoatRoughnessMap,Lt=X&&!!M.iridescenceMap,ct=X&&!!M.iridescenceThicknessMap,yt=Q&&!!M.sheenColorMap,Rt=Q&&!!M.sheenRoughnessMap,bt=!!M.specularMap,mt=!!M.specularColorMap,jt=!!M.specularIntensityMap,B=st&&!!M.transmissionMap,ht=st&&!!M.thicknessMap,gt=!!M.gradientMap,Dt=!!M.alphaMap,ft=M.alphaTest>0,rt=!!M.alphaHash,Ot=!!M.extensions,te=Zi;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(te=r.toneMapping);let ne={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Vt,fragmentShader:at,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:z,batchingColor:z&&P._colorsTexture!==null,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fn,alphaToCoverage:!!M.alphaToCoverage,map:St,matcap:Ct,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:q,aoMap:$t,lightMap:Ft,bumpMap:wt,normalMap:pt,displacementMap:f&&Xt,emissiveMap:lt,normalMapObjectSpace:pt&&M.normalMapType===Lp,normalMapTangentSpace:pt&&M.normalMapType===Ma,metalnessMap:Ut,roughnessMap:Jt,anisotropy:ue,anisotropyMap:$,clearcoat:L,clearcoatMap:xt,clearcoatNormalMap:ot,clearcoatRoughnessMap:_t,dispersion:w,iridescence:X,iridescenceMap:Lt,iridescenceThicknessMap:ct,sheen:Q,sheenColorMap:yt,sheenRoughnessMap:Rt,specularMap:bt,specularColorMap:mt,specularIntensityMap:jt,transmission:st,transmissionMap:B,thicknessMap:ht,gradientMap:gt,opaque:M.transparent===!1&&M.blending===Fs&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:rt,combine:M.combine,mapUv:St&&x(M.map.channel),aoMapUv:$t&&x(M.aoMap.channel),lightMapUv:Ft&&x(M.lightMap.channel),bumpMapUv:wt&&x(M.bumpMap.channel),normalMapUv:pt&&x(M.normalMap.channel),displacementMapUv:Xt&&x(M.displacementMap.channel),emissiveMapUv:lt&&x(M.emissiveMap.channel),metalnessMapUv:Ut&&x(M.metalnessMap.channel),roughnessMapUv:Jt&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:xt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(M.sheenRoughnessMap.channel),specularMapUv:bt&&x(M.specularMap.channel),specularColorMapUv:mt&&x(M.specularColorMap.channel),specularIntensityMapUv:jt&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:Dt&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(St||Dt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:te,decodeVideoTexture:St&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Se,flipSided:M.side===Rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=p[M.type],I;if(S){let R=Ci[S];I=pn.clone(R.uniforms)}else I=M.uniforms;return I}function T(M,S){let I;for(let R=0,P=h.length;R<P;R++){let F=h[R];if(F.cacheKey===S){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Ly(r,S,M,s),h.push(I)),I}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function Uy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Fy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function mm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function gm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Fy),n.length>1&&n.sort(f||mm),i.length>1&&i.sort(f||mm)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Oy(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new gm,r.set(n,[o])):i>=s.length?(o=new gm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function By(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new It};break;case"SpotLight":e={position:new O,direction:new O,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function zy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ky=0;function Hy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Vy(r){let t=new By,e=zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new qt,o=new qt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,y=0,_=0,T=0,b=0,E=0;c.sort(Hy);for(let M=0,S=c.length;M<S;M++){let I=c[M],R=I.color,P=I.intensity,F=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=R.r*P,u+=R.g*P,f+=R.b*P;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],P);E++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=H,d++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(R).multiplyScalar(P),H.distance=F,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let G=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=G.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=U,_++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(R).multiplyScalar(P),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=H,g++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let G=I.shadow,q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,y++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(P),H.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[m]=H,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=E,n.version=ky++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function xm(r){let t=new Vy(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Gy(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new xm(r),t.set(i,[a])):s>=o.length?(a=new xm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`;function Xy(r,t,e){let n=new Hr,i=new Pt,s=new Pt,o=new he,a=new Gr({depthPacking:Nl}),l=new Rc,c={},h=e.maxTextureSize,u={[pi]:Rn,[Rn]:pi,[Se]:Se},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Wy,fragmentShader:qy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let m=this.type;this.render=function(b,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=r.getRenderTarget(),S=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),R=r.state;R.setBlending($e),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=m!==Ri&&this.type===Ri,F=m===Ri&&this.type!==Ri;for(let U=0,H=b.length;U<H;U++){let G=b[U],q=G.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let V=q.getFrameExtents();if(i.multiply(V),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/V.x),i.x=s.x*V.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/V.y),i.y=s.y*V.y,q.mapSize.y=s.y)),q.map===null||P===!0||F===!0){let it=this.type!==Ri?{minFilter:Ye,magFilter:Ye}:{};q.map!==null&&q.map.dispose(),q.map=new Ve(i.x,i.y,it),q.map.texture.name=G.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let K=q.getViewportCount();for(let it=0;it<K;it++){let Mt=q.getViewport(it);o.set(s.x*Mt.x,s.y*Mt.y,s.x*Mt.z,s.y*Mt.w),R.viewport(o),q.updateMatrices(G,it),n=q.getFrustum(),_(E,A,q.camera,G,this.type)}q.isPointLightShadow!==!0&&this.type===Ri&&v(q,A),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,I)};function v(b,E){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ve(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,A,d,x,null)}function y(b,E,A,M){let S=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=S.uuid,P=E.uuid,F=c[R];F===void 0&&(F={},c[R]=F);let U=F[P];U===void 0&&(U=S.clone(),F[P]=U,E.addEventListener("dispose",T)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Ri?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=r.properties.get(S);R.light=A}return S}function _(b,E,A,M,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ri)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let P=t.update(b),F=b.material;if(Array.isArray(F)){let U=P.groups;for(let H=0,G=U.length;H<G;H++){let q=U[H],V=F[q.materialIndex];if(V&&V.visible){let K=y(b,V,M,S);b.onBeforeShadow(r,b,E,A,P,K,q),r.renderBufferDirect(A,null,P,K,b,q),b.onAfterShadow(r,b,E,A,P,K,q)}}}else if(F.visible){let U=y(b,F,M,S);b.onBeforeShadow(r,b,E,A,P,U,null),r.renderBufferDirect(A,null,P,U,b,null),b.onAfterShadow(r,b,E,A,P,U,null)}}let R=b.children;for(let P=0,F=R.length;P<F;P++)_(R[P],E,A,M,S)}function T(b){b.target.removeEventListener("dispose",T);for(let A in c){let M=c[A],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Yy={[Bc]:zc,[kc]:Gc,[Hc]:Wc,[Os]:Vc,[zc]:Bc,[Gc]:kc,[Wc]:Hc,[Vc]:Os};function jy(r,t){function e(){let B=!1,ht=new he,gt=null,Dt=new he(0,0,0,0);return{setMask:function(ft){gt!==ft&&!B&&(r.colorMask(ft,ft,ft,ft),gt=ft)},setLocked:function(ft){B=ft},setClear:function(ft,rt,Ot,te,ne){ne===!0&&(ft*=te,rt*=te,Ot*=te),ht.set(ft,rt,Ot,te),Dt.equals(ht)===!1&&(r.clearColor(ft,rt,Ot,te),Dt.copy(ht))},reset:function(){B=!1,gt=null,Dt.set(-1,0,0,0)}}}function n(){let B=!1,ht=!1,gt=null,Dt=null,ft=null;return{setReversed:function(rt){if(ht!==rt){let Ot=t.get("EXT_clip_control");rt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ht=rt;let te=ft;ft=null,this.setClear(te)}},getReversed:function(){return ht},setTest:function(rt){rt?Y(r.DEPTH_TEST):nt(r.DEPTH_TEST)},setMask:function(rt){gt!==rt&&!B&&(r.depthMask(rt),gt=rt)},setFunc:function(rt){if(ht&&(rt=Yy[rt]),Dt!==rt){switch(rt){case Bc:r.depthFunc(r.NEVER);break;case zc:r.depthFunc(r.ALWAYS);break;case kc:r.depthFunc(r.LESS);break;case Os:r.depthFunc(r.LEQUAL);break;case Hc:r.depthFunc(r.EQUAL);break;case Vc:r.depthFunc(r.GEQUAL);break;case Gc:r.depthFunc(r.GREATER);break;case Wc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Dt=rt}},setLocked:function(rt){B=rt},setClear:function(rt){ft!==rt&&(ht&&(rt=1-rt),r.clearDepth(rt),ft=rt)},reset:function(){B=!1,gt=null,Dt=null,ft=null,ht=!1}}}function i(){let B=!1,ht=null,gt=null,Dt=null,ft=null,rt=null,Ot=null,te=null,ne=null;return{setTest:function(ge){B||(ge?Y(r.STENCIL_TEST):nt(r.STENCIL_TEST))},setMask:function(ge){ht!==ge&&!B&&(r.stencilMask(ge),ht=ge)},setFunc:function(ge,wn,Bn){(gt!==ge||Dt!==wn||ft!==Bn)&&(r.stencilFunc(ge,wn,Bn),gt=ge,Dt=wn,ft=Bn)},setOp:function(ge,wn,Bn){(rt!==ge||Ot!==wn||te!==Bn)&&(r.stencilOp(ge,wn,Bn),rt=ge,Ot=wn,te=Bn)},setLocked:function(ge){B=ge},setClear:function(ge){ne!==ge&&(r.clearStencil(ge),ne=ge)},reset:function(){B=!1,ht=null,gt=null,Dt=null,ft=null,rt=null,Ot=null,te=null,ne=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,T=null,b=null,E=new It(0,0,0),A=0,M=!1,S=null,I=null,R=null,P=null,F=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=G>=2);let V=null,K={},it=r.getParameter(r.SCISSOR_BOX),Mt=r.getParameter(r.VIEWPORT),Vt=new he().fromArray(it),at=new he().fromArray(Mt);function et(B,ht,gt,Dt){let ft=new Uint8Array(4),rt=r.createTexture();r.bindTexture(B,rt),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ot=0;Ot<gt;Ot++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,Dt,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(ht+Ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return rt}let k={};k[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),k[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),k[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(r.DEPTH_TEST),o.setFunc(Os),wt(!1),pt(Du),Y(r.CULL_FACE),$t($e);function Y(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function nt(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function ut(B,ht){return u[B]!==ht?(r.bindFramebuffer(B,ht),u[B]=ht,B===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),B===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function z(B,ht){let gt=d,Dt=!1;if(B){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));let ft=B.textures;if(gt.length!==ft.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let rt=0,Ot=ft.length;rt<Ot;rt++)gt[rt]=r.COLOR_ATTACHMENT0+rt;gt.length=ft.length,Dt=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Dt=!0);Dt&&r.drawBuffers(gt)}function St(B){return p!==B?(r.useProgram(B),p=B,!0):!1}let Ct={[Vn]:r.FUNC_ADD,[dp]:r.FUNC_SUBTRACT,[pp]:r.FUNC_REVERSE_SUBTRACT};Ct[mp]=r.MIN,Ct[gp]=r.MAX;let D={[$s]:r.ZERO,[xp]:r.ONE,[vp]:r.SRC_COLOR,[vc]:r.SRC_ALPHA,[bp]:r.SRC_ALPHA_SATURATE,[pa]:r.DST_COLOR,[da]:r.DST_ALPHA,[_p]:r.ONE_MINUS_SRC_COLOR,[_c]:r.ONE_MINUS_SRC_ALPHA,[Mp]:r.ONE_MINUS_DST_COLOR,[yp]:r.ONE_MINUS_DST_ALPHA,[Sp]:r.CONSTANT_COLOR,[Tp]:r.ONE_MINUS_CONSTANT_COLOR,[Ep]:r.CONSTANT_ALPHA,[wp]:r.ONE_MINUS_CONSTANT_ALPHA};function $t(B,ht,gt,Dt,ft,rt,Ot,te,ne,ge){if(B===$e){x===!0&&(nt(r.BLEND),x=!1);return}if(x===!1&&(Y(r.BLEND),x=!0),B!==Oc){if(B!==g||ge!==M){if((m!==Vn||_!==Vn)&&(r.blendEquation(r.FUNC_ADD),m=Vn,_=Vn),ge)switch(B){case Fs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case Uu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,T=null,b=null,E.set(0,0,0),A=0,g=B,M=ge}return}ft=ft||ht,rt=rt||gt,Ot=Ot||Dt,(ht!==m||ft!==_)&&(r.blendEquationSeparate(Ct[ht],Ct[ft]),m=ht,_=ft),(gt!==v||Dt!==y||rt!==T||Ot!==b)&&(r.blendFuncSeparate(D[gt],D[Dt],D[rt],D[Ot]),v=gt,y=Dt,T=rt,b=Ot),(te.equals(E)===!1||ne!==A)&&(r.blendColor(te.r,te.g,te.b,ne),E.copy(te),A=ne),g=B,M=!1}function Ft(B,ht){B.side===Se?nt(r.CULL_FACE):Y(r.CULL_FACE);let gt=B.side===Rn;ht&&(gt=!gt),wt(gt),B.blending===Fs&&B.transparent===!1?$t($e):$t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Dt=B.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),lt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Y(r.SAMPLE_ALPHA_TO_COVERAGE):nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function wt(B){S!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),S=B)}function pt(B){B!==up?(Y(r.CULL_FACE),B!==I&&(B===Du?r.cullFace(r.BACK):B===fp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):nt(r.CULL_FACE),I=B}function Xt(B){B!==R&&(H&&r.lineWidth(B),R=B)}function lt(B,ht,gt){B?(Y(r.POLYGON_OFFSET_FILL),(P!==ht||F!==gt)&&(r.polygonOffset(ht,gt),P=ht,F=gt)):nt(r.POLYGON_OFFSET_FILL)}function Ut(B){B?Y(r.SCISSOR_TEST):nt(r.SCISSOR_TEST)}function Jt(B){B===void 0&&(B=r.TEXTURE0+U-1),V!==B&&(r.activeTexture(B),V=B)}function ue(B,ht,gt){gt===void 0&&(V===null?gt=r.TEXTURE0+U-1:gt=V);let Dt=K[gt];Dt===void 0&&(Dt={type:void 0,texture:void 0},K[gt]=Dt),(Dt.type!==B||Dt.texture!==ht)&&(V!==gt&&(r.activeTexture(gt),V=gt),r.bindTexture(B,ht||k[B]),Dt.type=B,Dt.texture=ht)}function L(){let B=K[V];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{r.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{r.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{r.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{r.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{r.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{r.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{r.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{r.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(B){Vt.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Vt.copy(B))}function Rt(B){at.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),at.copy(B))}function bt(B,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let Dt=gt.get(B);Dt===void 0&&(Dt=r.getUniformBlockIndex(ht,B.name),gt.set(B,Dt))}function mt(B,ht){let Dt=c.get(ht).get(B);l.get(ht)!==Dt&&(r.uniformBlockBinding(ht,Dt,B.__bindingPointIndex),l.set(ht,Dt))}function jt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},V=null,K={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,T=null,b=null,E=new It(0,0,0),A=0,M=!1,S=null,I=null,R=null,P=null,F=null,Vt.set(0,0,r.canvas.width,r.canvas.height),at.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:nt,bindFramebuffer:ut,drawBuffers:z,useProgram:St,setBlending:$t,setMaterial:Ft,setFlipSided:wt,setCullFace:pt,setLineWidth:Xt,setPolygonOffset:lt,setScissorTest:Ut,activeTexture:Jt,bindTexture:ue,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Lt,texImage3D:ct,updateUBOMapping:bt,uniformBlockBinding:mt,texStorage2D:ot,texStorage3D:_t,texSubImage2D:Q,texSubImage3D:st,compressedTexSubImage2D:$,compressedTexSubImage3D:xt,scissor:yt,viewport:Rt,reset:jt}}function $y(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return d?new OffscreenCanvas(L,w):Nr("canvas")}function x(L,w,X){let Q=1,st=ue(L);if((st.width>X||st.height>X)&&(Q=X/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(Q*st.width),xt=Math.floor(Q*st.height);u===void 0&&(u=p($,xt));let ot=w?p($,xt):u;return ot.width=$,ot.height=xt,ot.getContext("2d").drawImage(L,0,0,$,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+xt+")."),ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){r.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,w,X,Q,st=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=w;if(w===r.RED&&(X===r.FLOAT&&($=r.R32F),X===r.HALF_FLOAT&&($=r.R16F),X===r.UNSIGNED_BYTE&&($=r.R8)),w===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.R8UI),X===r.UNSIGNED_SHORT&&($=r.R16UI),X===r.UNSIGNED_INT&&($=r.R32UI),X===r.BYTE&&($=r.R8I),X===r.SHORT&&($=r.R16I),X===r.INT&&($=r.R32I)),w===r.RG&&(X===r.FLOAT&&($=r.RG32F),X===r.HALF_FLOAT&&($=r.RG16F),X===r.UNSIGNED_BYTE&&($=r.RG8)),w===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RG8UI),X===r.UNSIGNED_SHORT&&($=r.RG16UI),X===r.UNSIGNED_INT&&($=r.RG32UI),X===r.BYTE&&($=r.RG8I),X===r.SHORT&&($=r.RG16I),X===r.INT&&($=r.RG32I)),w===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGB8UI),X===r.UNSIGNED_SHORT&&($=r.RGB16UI),X===r.UNSIGNED_INT&&($=r.RGB32UI),X===r.BYTE&&($=r.RGB8I),X===r.SHORT&&($=r.RGB16I),X===r.INT&&($=r.RGB32I)),w===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGBA8UI),X===r.UNSIGNED_SHORT&&($=r.RGBA16UI),X===r.UNSIGNED_INT&&($=r.RGBA32UI),X===r.BYTE&&($=r.RGBA8I),X===r.SHORT&&($=r.RGBA16I),X===r.INT&&($=r.RGBA32I)),w===r.RGB&&(X===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),w===r.RGBA){let xt=st?zo:le.getTransfer(Q);X===r.FLOAT&&($=r.RGBA32F),X===r.HALF_FLOAT&&($=r.RGBA16F),X===r.UNSIGNED_BYTE&&($=xt===_e?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(L,w){let X;return L?w===null||w===xs||w===vs?X=r.DEPTH24_STENCIL8:w===Qn?X=r.DEPTH32F_STENCIL8:w===$r&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xs||w===vs?X=r.DEPTH_COMPONENT24:w===Qn?X=r.DEPTH_COMPONENT32F:w===$r&&(X=r.DEPTH_COMPONENT16),X}function T(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ye&&L.minFilter!==ke?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){let w=L.target;w.removeEventListener("dispose",b),A(w),w.isVideoTexture&&h.delete(w)}function E(L){let w=L.target;w.removeEventListener("dispose",E),S(w)}function A(L){let w=n.get(L);if(w.__webglInit===void 0)return;let X=L.source,Q=f.get(X);if(Q){let st=Q[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(L),Object.keys(Q).length===0&&f.delete(X)}n.remove(L)}function M(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let X=L.source,Q=f.get(X);delete Q[w.__cacheKey],o.memory.textures--}function S(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let st=0;st<w.__webglFramebuffer[Q].length;st++)r.deleteFramebuffer(w.__webglFramebuffer[Q][st]);else r.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)r.deleteFramebuffer(w.__webglFramebuffer[Q]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=L.textures;for(let Q=0,st=X.length;Q<st;Q++){let $=n.get(X[Q]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(L)}let I=0;function R(){I=0}function P(){let L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function F(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function U(L,w){let X=n.get(L);if(L.isVideoTexture&&Ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+w)}function H(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){k(X,L,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+w)}function G(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){k(X,L,w);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+w)}function q(L,w){let X=n.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+w)}let V={[on]:r.REPEAT,[Mi]:r.CLAMP_TO_EDGE,[Lr]:r.MIRRORED_REPEAT},K={[Ye]:r.NEAREST,[Qc]:r.NEAREST_MIPMAP_NEAREST,[Js]:r.NEAREST_MIPMAP_LINEAR,[ke]:r.LINEAR,[jr]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},it={[Dp]:r.NEVER,[zp]:r.ALWAYS,[Np]:r.LESS,[Xu]:r.LEQUAL,[Up]:r.EQUAL,[Bp]:r.GEQUAL,[Fp]:r.GREATER,[Op]:r.NOTEQUAL};function Mt(L,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ke||w.magFilter===jr||w.magFilter===Js||w.magFilter===Wn||w.minFilter===ke||w.minFilter===jr||w.minFilter===Js||w.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,V[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,V[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,V[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,K[w.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ye||w.minFilter!==Js&&w.minFilter!==Wn||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));let Q=w.source,st=f.get(Q);st===void 0&&(st={},f.set(Q,st));let $=F(w);if($!==L.__cacheKey){st[$]===void 0&&(st[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[$].usedTimes++;let xt=st[L.__cacheKey];xt!==void 0&&(st[L.__cacheKey].usedTimes--,xt.usedTimes===0&&M(w)),L.__cacheKey=$,L.__webglTexture=st[$].texture}return X}function at(L,w,X){return Math.floor(Math.floor(L/X)/w)}function et(L,w,X,Q){let $=L.updateRanges;if($.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,X,Q,w.data);else{$.sort((ct,yt)=>ct.start-yt.start);let xt=0;for(let ct=1;ct<$.length;ct++){let yt=$[xt],Rt=$[ct],bt=yt.start+yt.count,mt=at(Rt.start,w.width,4),jt=at(yt.start,w.width,4);Rt.start<=bt+1&&mt===jt&&at(Rt.start+Rt.count-1,w.width,4)===mt?yt.count=Math.max(yt.count,Rt.start+Rt.count-yt.start):(++xt,$[xt]=Rt)}$.length=xt+1;let ot=r.getParameter(r.UNPACK_ROW_LENGTH),_t=r.getParameter(r.UNPACK_SKIP_PIXELS),Lt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let ct=0,yt=$.length;ct<yt;ct++){let Rt=$[ct],bt=Math.floor(Rt.start/4),mt=Math.ceil(Rt.count/4),jt=bt%w.width,B=Math.floor(bt/w.width),ht=mt,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,jt),r.pixelStorei(r.UNPACK_SKIP_ROWS,B),e.texSubImage2D(r.TEXTURE_2D,0,jt,B,ht,gt,X,Q,w.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ot),r.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),r.pixelStorei(r.UNPACK_SKIP_ROWS,Lt)}}function k(L,w,X){let Q=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=r.TEXTURE_3D);let st=Vt(L,w),$=w.source;e.bindTexture(Q,L.__webglTexture,r.TEXTURE0+X);let xt=n.get($);if($.version!==xt.__version||st===!0){e.activeTexture(r.TEXTURE0+X);let ot=le.getPrimaries(le.workingColorSpace),_t=w.colorSpace===gi?null:le.getPrimaries(w.colorSpace),Lt=w.colorSpace===gi||ot===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ct=x(w.image,!1,i.maxTextureSize);ct=Jt(w,ct);let yt=s.convert(w.format,w.colorSpace),Rt=s.convert(w.type),bt=y(w.internalFormat,yt,Rt,w.colorSpace,w.isVideoTexture);Mt(Q,w);let mt,jt=w.mipmaps,B=w.isVideoTexture!==!0,ht=xt.__version===void 0||st===!0,gt=$.dataReady,Dt=T(w,ct);if(w.isDepthTexture)bt=_(w.format===_s,w.type),ht&&(B?e.texStorage2D(r.TEXTURE_2D,1,bt,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,bt,ct.width,ct.height,0,yt,Rt,null));else if(w.isDataTexture)if(jt.length>0){B&&ht&&e.texStorage2D(r.TEXTURE_2D,Dt,bt,jt[0].width,jt[0].height);for(let ft=0,rt=jt.length;ft<rt;ft++)mt=jt[ft],B?gt&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,mt.width,mt.height,yt,Rt,mt.data):e.texImage2D(r.TEXTURE_2D,ft,bt,mt.width,mt.height,0,yt,Rt,mt.data);w.generateMipmaps=!1}else B?(ht&&e.texStorage2D(r.TEXTURE_2D,Dt,bt,ct.width,ct.height),gt&&et(w,ct,yt,Rt)):e.texImage2D(r.TEXTURE_2D,0,bt,ct.width,ct.height,0,yt,Rt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){B&&ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,bt,jt[0].width,jt[0].height,ct.depth);for(let ft=0,rt=jt.length;ft<rt;ft++)if(mt=jt[ft],w.format!==Cn)if(yt!==null)if(B){if(gt)if(w.layerUpdates.size>0){let Ot=tf(mt.width,mt.height,w.format,w.type);for(let te of w.layerUpdates){let ne=mt.data.subarray(te*Ot/mt.data.BYTES_PER_ELEMENT,(te+1)*Ot/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,te,mt.width,mt.height,1,yt,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,mt.width,mt.height,ct.depth,yt,mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ft,bt,mt.width,mt.height,ct.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,mt.width,mt.height,ct.depth,yt,Rt,mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ft,bt,mt.width,mt.height,ct.depth,0,yt,Rt,mt.data)}else{B&&ht&&e.texStorage2D(r.TEXTURE_2D,Dt,bt,jt[0].width,jt[0].height);for(let ft=0,rt=jt.length;ft<rt;ft++)mt=jt[ft],w.format!==Cn?yt!==null?B?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ft,0,0,mt.width,mt.height,yt,mt.data):e.compressedTexImage2D(r.TEXTURE_2D,ft,bt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?gt&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,mt.width,mt.height,yt,Rt,mt.data):e.texImage2D(r.TEXTURE_2D,ft,bt,mt.width,mt.height,0,yt,Rt,mt.data)}else if(w.isDataArrayTexture)if(B){if(ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,bt,ct.width,ct.height,ct.depth),gt)if(w.layerUpdates.size>0){let ft=tf(ct.width,ct.height,w.format,w.type);for(let rt of w.layerUpdates){let Ot=ct.data.subarray(rt*ft/ct.data.BYTES_PER_ELEMENT,(rt+1)*ft/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,yt,Rt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,yt,Rt,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,bt,ct.width,ct.height,ct.depth,0,yt,Rt,ct.data);else if(w.isData3DTexture)B?(ht&&e.texStorage3D(r.TEXTURE_3D,Dt,bt,ct.width,ct.height,ct.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,yt,Rt,ct.data)):e.texImage3D(r.TEXTURE_3D,0,bt,ct.width,ct.height,ct.depth,0,yt,Rt,ct.data);else if(w.isFramebufferTexture){if(ht)if(B)e.texStorage2D(r.TEXTURE_2D,Dt,bt,ct.width,ct.height);else{let ft=ct.width,rt=ct.height;for(let Ot=0;Ot<Dt;Ot++)e.texImage2D(r.TEXTURE_2D,Ot,bt,ft,rt,0,yt,Rt,null),ft>>=1,rt>>=1}}else if(jt.length>0){if(B&&ht){let ft=ue(jt[0]);e.texStorage2D(r.TEXTURE_2D,Dt,bt,ft.width,ft.height)}for(let ft=0,rt=jt.length;ft<rt;ft++)mt=jt[ft],B?gt&&e.texSubImage2D(r.TEXTURE_2D,ft,0,0,yt,Rt,mt):e.texImage2D(r.TEXTURE_2D,ft,bt,yt,Rt,mt);w.generateMipmaps=!1}else if(B){if(ht){let ft=ue(ct);e.texStorage2D(r.TEXTURE_2D,Dt,bt,ft.width,ft.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Rt,ct)}else e.texImage2D(r.TEXTURE_2D,0,bt,yt,Rt,ct);g(w)&&m(Q),xt.__version=$.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Y(L,w,X){if(w.image.length!==6)return;let Q=Vt(L,w),st=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+X);let $=n.get(st);if(st.version!==$.__version||Q===!0){e.activeTexture(r.TEXTURE0+X);let xt=le.getPrimaries(le.workingColorSpace),ot=w.colorSpace===gi?null:le.getPrimaries(w.colorSpace),_t=w.colorSpace===gi||xt===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let rt=0;rt<6;rt++)!Lt&&!ct?yt[rt]=x(w.image[rt],!0,i.maxCubemapSize):yt[rt]=ct?w.image[rt].image:w.image[rt],yt[rt]=Jt(w,yt[rt]);let Rt=yt[0],bt=s.convert(w.format,w.colorSpace),mt=s.convert(w.type),jt=y(w.internalFormat,bt,mt,w.colorSpace),B=w.isVideoTexture!==!0,ht=$.__version===void 0||Q===!0,gt=st.dataReady,Dt=T(w,Rt);Mt(r.TEXTURE_CUBE_MAP,w);let ft;if(Lt){B&&ht&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Dt,jt,Rt.width,Rt.height);for(let rt=0;rt<6;rt++){ft=yt[rt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){let te=ft[Ot];w.format!==Cn?bt!==null?B?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,te.width,te.height,bt,te.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,jt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,te.width,te.height,bt,mt,te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,jt,te.width,te.height,0,bt,mt,te.data)}}}else{if(ft=w.mipmaps,B&&ht){ft.length>0&&Dt++;let rt=ue(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Dt,jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){B?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,yt[rt].width,yt[rt].height,bt,mt,yt[rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,yt[rt].width,yt[rt].height,0,bt,mt,yt[rt].data);for(let Ot=0;Ot<ft.length;Ot++){let ne=ft[Ot].image[rt].image;B?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,ne.width,ne.height,bt,mt,ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,jt,ne.width,ne.height,0,bt,mt,ne.data)}}else{B?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,bt,mt,yt[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,bt,mt,yt[rt]);for(let Ot=0;Ot<ft.length;Ot++){let te=ft[Ot];B?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,bt,mt,te.image[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,jt,bt,mt,te.image[rt])}}}g(w)&&m(r.TEXTURE_CUBE_MAP),$.__version=st.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function nt(L,w,X,Q,st,$){let xt=s.convert(X.format,X.colorSpace),ot=s.convert(X.type),_t=y(X.internalFormat,xt,ot,X.colorSpace),Lt=n.get(w),ct=n.get(X);if(ct.__renderTarget=w,!Lt.__hasExternalTextures){let yt=Math.max(1,w.width>>$),Rt=Math.max(1,w.height>>$);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,$,_t,yt,Rt,w.depth,0,xt,ot,null):e.texImage2D(st,$,_t,yt,Rt,0,xt,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,st,ct.__webglTexture,0,Xt(w)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,st,ct.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(L,w,X){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let Q=w.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,$=_(w.stencilBuffer,st),xt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=Xt(w);lt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ot,$,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,ot,$,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,$,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,L)}else{let Q=w.textures;for(let st=0;st<Q.length;st++){let $=Q[st],xt=s.convert($.format,$.colorSpace),ot=s.convert($.type),_t=y($.internalFormat,xt,ot,$.colorSpace),Lt=Xt(w);X&&lt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,_t,w.width,w.height):lt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Lt,_t,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,_t,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function z(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let st=Q.__webglTexture,$=Xt(w);if(w.depthTexture.format===Dr)lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(w.depthTexture.format===_s)lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function St(L){let w=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=Q}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=L.texture.mipmaps;Q&&Q.length>0?z(w.__webglFramebuffer[0],L):z(w.__webglFramebuffer,L)}else if(X){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=r.createRenderbuffer(),ut(w.__webglDepthbuffer[Q],L,!1);else{let st=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,$)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ut(w.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,$)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(L,w,X){let Q=n.get(L);w!==void 0&&nt(Q.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&St(L)}function D(L){let w=L.texture,X=n.get(L),Q=n.get(w);L.addEventListener("dispose",E);let st=L.textures,$=L.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=w.version,o.memory.textures++),$){X.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ot]=[];for(let _t=0;_t<w.mipmaps.length;_t++)X.__webglFramebuffer[ot][_t]=r.createFramebuffer()}else X.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)X.__webglFramebuffer[ot]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(xt)for(let ot=0,_t=st.length;ot<_t;ot++){let Lt=n.get(st[ot]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ot=0;ot<st.length;ot++){let _t=st[ot];X.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ot]);let Lt=s.convert(_t.format,_t.colorSpace),ct=s.convert(_t.type),yt=y(_t.internalFormat,Lt,ct,_t.colorSpace,L.isXRRenderTarget===!0),Rt=Xt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Rt,yt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,X.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Mt(r.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)nt(X.__webglFramebuffer[ot][_t],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t);else nt(X.__webglFramebuffer[ot],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(w)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ot=0,_t=st.length;ot<_t;ot++){let Lt=st[ot],ct=n.get(Lt),yt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,ct.__webglTexture),Mt(yt,Lt),nt(X.__webglFramebuffer,L,Lt,r.COLOR_ATTACHMENT0+ot,yt,0),g(Lt)&&m(yt)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,Q.__webglTexture),Mt(ot,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)nt(X.__webglFramebuffer[_t],L,w,r.COLOR_ATTACHMENT0,ot,_t);else nt(X.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,ot,0);g(w)&&m(ot),e.unbindTexture()}L.depthBuffer&&St(L)}function $t(L){let w=L.textures;for(let X=0,Q=w.length;X<Q;X++){let st=w[X];if(g(st)){let $=v(L),xt=n.get(st).__webglTexture;e.bindTexture($,xt),m($),e.unbindTexture()}}}let Ft=[],wt=[];function pt(L){if(L.samples>0){if(lt(L)===!1){let w=L.textures,X=L.width,Q=L.height,st=r.COLOR_BUFFER_BIT,$=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=n.get(L),ot=w.length>1;if(ot)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Lt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Lt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let _t=L.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[Lt]);let ct=n.get(w[Lt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ct,0)}r.blitFramebuffer(0,0,X,Q,0,0,X,Q,st,r.NEAREST),l===!0&&(Ft.length=0,wt.length=0,Ft.push(r.COLOR_ATTACHMENT0+Lt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ft.push($),wt.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,wt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Lt,r.RENDERBUFFER,xt.__webglColorRenderbuffer[Lt]);let ct=n.get(w[Lt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Lt,r.TEXTURE_2D,ct,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Xt(L){return Math.min(i.maxSamples,L.samples)}function lt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ut(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Jt(L,w){let X=L.colorSpace,Q=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==fn&&X!==gi&&(le.getTransfer(X)===_e?(Q!==Cn||st!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=q,this.rebindTextures=Ct,this.setupRenderTarget=D,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=lt}function Zy(r,t){function e(n,i=gi){let s,o=le.getTransfer(i);if(n===qn)return r.UNSIGNED_BYTE;if(n===el)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return r.BYTE;if(n===zu)return r.SHORT;if(n===$r)return r.UNSIGNED_SHORT;if(n===tl)return r.INT;if(n===xs)return r.UNSIGNED_INT;if(n===Qn)return r.FLOAT;if(n===dn)return r.HALF_FLOAT;if(n===Vu)return r.ALPHA;if(n===Gu)return r.RGB;if(n===Cn)return r.RGBA;if(n===Dr)return r.DEPTH_COMPONENT;if(n===_s)return r.DEPTH_STENCIL;if(n===ys)return r.RED;if(n===il)return r.RED_INTEGER;if(n===Wu)return r.RG;if(n===sl)return r.RG_INTEGER;if(n===rl)return r.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===_a)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hl||n===ul)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===Tl||n===El||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:Ky,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends Gi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new pf,m={},v=e.getContextAttributes(),y=null,_=null,T=[],b=[],E=new Pt,A=null,M=new Xe;M.viewport=new he;let S=new Xe;S.viewport=new he;let I=[M,S],R=new Uc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=T[k];return Y===void 0&&(Y=new Or,T[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=T[k];return Y===void 0&&(Y=new Or,T[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=T[k];return Y===void 0&&(Y=new Or,T[k]=Y),Y.getHandSpace()};function U(k){let Y=b.indexOf(k.inputSource);if(Y===-1)return;let nt=T[Y];nt!==void 0&&(nt.update(k.inputSource,k.frame,c||o),nt.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",G);for(let k=0;k<T.length;k++){let Y=b[k];Y!==null&&(b[k]=null,T[k].disconnect(Y))}P=null,F=null,g.reset();for(let k in m)delete m[k];t.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",H),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ut=null,z=null;v.depth&&(z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?_s:Dr,ut=v.stencil?vs:xs);let St={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(St),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ve(f.textureWidth,f.textureHeight,{format:Cn,type:qn,depthTexture:new Ws(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ve(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(k){for(let Y=0;Y<k.removed.length;Y++){let nt=k.removed[Y],ut=b.indexOf(nt);ut>=0&&(b[ut]=null,T[ut].disconnect(nt))}for(let Y=0;Y<k.added.length;Y++){let nt=k.added[Y],ut=b.indexOf(nt);if(ut===-1){for(let St=0;St<T.length;St++)if(St>=b.length){b.push(nt),ut=St;break}else if(b[St]===null){b[St]=nt,ut=St;break}if(ut===-1)break}let z=T[ut];z&&z.connect(nt)}}let q=new O,V=new O;function K(k,Y,nt){q.setFromMatrixPosition(Y.matrixWorld),V.setFromMatrixPosition(nt.matrixWorld);let ut=q.distanceTo(V),z=Y.projectionMatrix.elements,St=nt.projectionMatrix.elements,Ct=z[14]/(z[10]-1),D=z[14]/(z[10]+1),$t=(z[9]+1)/z[5],Ft=(z[9]-1)/z[5],wt=(z[8]-1)/z[0],pt=(St[8]+1)/St[0],Xt=Ct*wt,lt=Ct*pt,Ut=ut/(-wt+pt),Jt=Ut*-wt;if(Y.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Jt),k.translateZ(Ut),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),z[10]===-1)k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ue=Ct+Ut,L=D+Ut,w=Xt-Jt,X=lt+(ut-Jt),Q=$t*D/L*ue,st=Ft*D/L*ue;k.projectionMatrix.makePerspective(w,X,Q,st,ue,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function it(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let Y=k.near,nt=k.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),R.near=S.near=M.near=Y,R.far=S.far=M.far=nt,(P!==R.near||F!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,F=R.far),R.layers.mask=k.layers.mask|6,M.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let ut=k.parent,z=R.cameras;it(R,ut);for(let St=0;St<z.length;St++)it(z[St],ut);z.length===2?K(R,M,S):R.projectionMatrix.copy(M.projectionMatrix),Mt(k,R,ut)};function Mt(k,Y,nt){nt===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(nt.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ks*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(k){return m[k]};let Vt=null;function at(k,Y){if(h=Y.getViewerPose(c||o),p=Y,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ut=!1;nt.length!==R.cameras.length&&(R.cameras.length=0,ut=!0);for(let D=0;D<nt.length;D++){let $t=nt[D],Ft=null;if(d!==null)Ft=d.getViewport($t);else{let pt=u.getViewSubImage(f,$t);Ft=pt.viewport,D===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let wt=I[D];wt===void 0&&(wt=new Xe,wt.layers.enable(D),wt.viewport=new he,I[D]=wt),wt.matrix.fromArray($t.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray($t.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),D===0&&(R.matrix.copy(wt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ut===!0&&R.cameras.push(wt)}let z=i.enabledFeatures;if(z&&z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(nt[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(z&&z.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<nt.length;D++){let $t=nt[D].camera;if($t){let Ft=m[$t];Ft||(Ft=new Jo,m[$t]=Ft);let wt=u.getCameraImage($t);Ft.sourceTexture=wt}}}}for(let nt=0;nt<T.length;nt++){let ut=b[nt],z=T[nt];ut!==null&&z!==void 0&&z.update(ut,Y,c||o)}Vt&&Vt(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}let et=new vm;et.setAnimationLoop(at),this.setAnimationLoop=function(k){Vt=k},this.dispose=function(){}}},er=new Dn,Qy=new qt;function tM(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ku(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(er)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function eM(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(v,T);let b=t.render.frame;s[v.id]!==b&&(f(v),s[v.id]=b)}function h(v){let y=u();v.__bindingPointIndex=y;let _=r.createBuffer(),T=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,T,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,E=_.length;b<E;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,S=A.length;M<S;M++){let I=A[M];if(d(I,b,M,T)===!0){let R=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],F=0;for(let U=0;U<P.length;U++){let H=P[U],G=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,R+F,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,y,_,T){let b=v.value,E=y+"_"+_;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{let A=T[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(v){let y=v.uniforms,_=0,T=16;for(let E=0,A=y.length;E<A;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,I=M.length;S<I;S++){let R=M[S],P=Array.isArray(R.value)?R.value:[R.value];for(let F=0,U=P.length;F<U;F++){let H=P[F],G=x(H),q=_%T,V=q%G.boundary,K=q+V;_+=V,K!==0&&T-K<G.storage&&(_+=T-K),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=G.storage}}}let b=_%T;return b>0&&(_+=T-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Bl=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ie;let b=0,E=0,A=null,M=-1,S=null,I=new he,R=new he,P=null,F=new It(0),U=0,H=e.width,G=e.height,q=1,V=null,K=null,it=new he(0,0,H,G),Mt=new he(0,0,H,G),Vt=!1,at=new Hr,et=!1,k=!1,Y=new qt,nt=new O,ut=new he,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Ct(){return A===null?q:1}let D=n;function $t(C,W){return e.getContext(C,W)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let W="webgl2";if(D=$t(W,C),D===null)throw $t(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ft,wt,pt,Xt,lt,Ut,Jt,ue,L,w,X,Q,st,$,xt,ot,_t,Lt,ct,yt,Rt,bt,mt,jt;function B(){Ft=new __(D),Ft.init(),bt=new Zy(D,Ft),wt=new f_(D,Ft,t,bt),pt=new jy(D,Ft),wt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Xt=new b_(D),lt=new Uy,Ut=new $y(D,Ft,pt,lt,wt,bt,Xt),Jt=new p_(_),ue=new v_(_),L=new R1(D),mt=new h_(D,L),w=new y_(D,L,Xt,mt),X=new T_(D,w,L,Xt),ct=new S_(D,wt,Ut),ot=new d_(lt),Q=new Ny(_,Jt,ue,Ft,wt,mt,ot),st=new tM(_,lt),$=new Oy,xt=new Gy(Ft),Lt=new l_(_,Jt,ue,pt,X,d,l),_t=new Xy(_,X,wt),jt=new eM(D,Xt,wt,pt),yt=new u_(D,Ft,Xt),Rt=new M_(D,Ft,Xt),Xt.programs=Q.programs,_.capabilities=wt,_.extensions=Ft,_.properties=lt,_.renderLists=$,_.shadowMap=_t,_.state=pt,_.info=Xt}B();let ht=new mf(_,D);this.xr=ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(H,G,!1))},this.getSize=function(C){return C.set(H,G)},this.setSize=function(C,W,Z=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,G=W,e.width=Math.floor(C*q),e.height=Math.floor(W*q),Z===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(H*q,G*q).floor()},this.setDrawingBufferSize=function(C,W,Z){H=C,G=W,q=Z,e.width=Math.floor(C*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,W,Z,J){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,W,Z,J),pt.viewport(I.copy(it).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,W,Z,J){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,W,Z,J),pt.scissor(R.copy(Mt).multiplyScalar(q).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){pt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,Z=!0){let J=0;if(C){let j=!1;if(A!==null){let dt=A.texture.format;j=dt===rl||dt===sl||dt===il}if(j){let dt=A.texture.type,Et=dt===qn||dt===xs||dt===$r||dt===vs||dt===el||dt===nl,Ht=Lt.getClearColor(),Nt=Lt.getClearAlpha(),kt=Ht.r,Zt=Ht.g,Gt=Ht.b;Et?(p[0]=kt,p[1]=Zt,p[2]=Gt,p[3]=Nt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=kt,x[1]=Zt,x[2]=Gt,x[3]=Nt,D.clearBufferiv(D.COLOR,0,x))}else J|=D.COLOR_BUFFER_BIT}W&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt.dispose(),$.dispose(),xt.dispose(),lt.dispose(),Jt.dispose(),ue.dispose(),X.dispose(),mt.dispose(),jt.dispose(),Q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Bn),ht.removeEventListener("sessionend",To),oi.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Xt.autoReset,W=_t.enabled,Z=_t.autoUpdate,J=_t.needsUpdate,j=_t.type;B(),Xt.autoReset=C,_t.enabled=W,_t.autoUpdate=Z,_t.needsUpdate=J,_t.type=j}function ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){let W=C.target;W.removeEventListener("dispose",rt),Ot(W)}function Ot(C){te(C),lt.remove(C)}function te(C){let W=lt.get(C).programs;W!==void 0&&(W.forEach(function(Z){Q.releaseProgram(Z)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,Z,J,j,dt){W===null&&(W=z);let Et=j.isMesh&&j.matrixWorld.determinant()<0,Ht=Gh(C,W,Z,J,j);pt.setMaterial(J,Et);let Nt=Z.index,kt=1;if(J.wireframe===!0){if(Nt=w.getWireframeAttribute(Z),Nt===void 0)return;kt=2}let Zt=Z.drawRange,Gt=Z.attributes.position,ae=Zt.start*kt,ye=(Zt.start+Zt.count)*kt;dt!==null&&(ae=Math.max(ae,dt.start*kt),ye=Math.min(ye,(dt.start+dt.count)*kt)),Nt!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Nt.count)):Gt!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,Gt.count));let oe=ye-ae;if(oe<0||oe===1/0)return;mt.setup(j,J,Ht,Z,Nt);let we,Me=yt;if(Nt!==null&&(we=L.get(Nt),Me=Rt,Me.setIndex(we)),j.isMesh)J.wireframe===!0?(pt.setLineWidth(J.wireframeLinewidth*Ct()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(j.isLine){let Yt=J.linewidth;Yt===void 0&&(Yt=1),pt.setLineWidth(Yt*Ct()),j.isLineSegments?Me.setMode(D.LINES):j.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else j.isPoints?Me.setMode(D.POINTS):j.isSprite&&Me.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Yt=j._multiDrawStarts,Ce=j._multiDrawCounts,ce=j._multiDrawCount,Ze=Nt?L.get(Nt).bytesPerElement:1,os=lt.get(J).currentProgram.getUniforms();for(let hn=0;hn<ce;hn++)os.setValue(D,"_gl_DrawID",hn),Me.render(Yt[hn]/Ze,Ce[hn])}else if(j.isInstancedMesh)Me.renderInstances(ae,oe,j.count);else if(Z.isInstancedBufferGeometry){let Yt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,Yt);Me.renderInstances(ae,oe,Ce)}else Me.render(ae,oe)};function ne(C,W,Z){C.transparent===!0&&C.side===Se&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,dr(C,W,Z),C.side=pi,C.needsUpdate=!0,dr(C,W,Z),C.side=Se):dr(C,W,Z)}this.compile=function(C,W,Z=null){Z===null&&(Z=C),m=xt.get(Z),m.init(W),y.push(m),Z.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),C!==Z&&C.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let J=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let dt=j.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let Ht=dt[Et];ne(Ht,Z,j),J.add(Ht)}else ne(dt,Z,j),J.add(dt)}),m=y.pop(),J},this.compileAsync=function(C,W,Z=null){let J=this.compile(C,W,Z);return new Promise(j=>{function dt(){if(J.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&J.delete(Et)}),J.size===0){j(C);return}setTimeout(dt,10)}Ft.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ge=null;function wn(C){ge&&ge(C)}function Bn(){oi.stop()}function To(){oi.start()}let oi=new vm;oi.setAnimationLoop(wn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(C){ge=C,ht.setAnimationLoop(C),C===null?oi.stop():oi.start()},ht.addEventListener("sessionstart",Bn),ht.addEventListener("sessionend",To),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(W),W=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,W,A),m=xt.get(C,y.length),m.init(W),y.push(m),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),at.setFromProjectionMatrix(Y,fi,W.reversedDepth),k=this.localClippingEnabled,et=ot.init(this.clippingPlanes,k),g=$.get(C,v.length),g.init(),v.push(g),ht.enabled===!0&&ht.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&zn(dt,W,-1/0,_.sortObjects)}zn(C,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(V,K),St=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,St&&Lt.addToRenderList(g,C),this.info.render.frame++,et===!0&&ot.beginShadows();let Z=m.state.shadowsArray;_t.render(Z,C,W),et===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,j=g.transmissive;if(m.setupLights(),W.isArrayCamera){let dt=W.cameras;if(j.length>0)for(let Et=0,Ht=dt.length;Et<Ht;Et++){let Nt=dt[Et];fr(J,j,C,Nt)}St&&Lt.render(C);for(let Et=0,Ht=dt.length;Et<Ht;Et++){let Nt=dt[Et];_i(g,C,Nt,Nt.viewport)}}else j.length>0&&fr(J,j,C,W),St&&Lt.render(C),_i(g,C,W);A!==null&&E===0&&(Ut.updateMultisampleRenderTarget(A),Ut.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,W),mt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],et===!0&&ot.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function zn(C,W,Z,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||at.intersectsSprite(C)){J&&ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);let Et=X.update(C),Ht=C.material;Ht.visible&&g.push(C,Et,Ht,Z,ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||at.intersectsObject(C))){let Et=X.update(C),Ht=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ut.copy(C.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ut.copy(Et.boundingSphere.center)),ut.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(Ht)){let Nt=Et.groups;for(let kt=0,Zt=Nt.length;kt<Zt;kt++){let Gt=Nt[kt],ae=Ht[Gt.materialIndex];ae&&ae.visible&&g.push(C,Et,ae,Z,ut.z,Gt)}}else Ht.visible&&g.push(C,Et,Ht,Z,ut.z,null)}}let dt=C.children;for(let Et=0,Ht=dt.length;Et<Ht;Et++)zn(dt[Et],W,Z,J)}function _i(C,W,Z,J){let j=C.opaque,dt=C.transmissive,Et=C.transparent;m.setupLightsView(Z),et===!0&&ot.setGlobalState(_.clippingPlanes,Z),J&&pt.viewport(I.copy(J)),j.length>0&&rs(j,W,Z),dt.length>0&&rs(dt,W,Z),Et.length>0&&rs(Et,W,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function fr(C,W,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ve(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?dn:qn,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let dt=m.state.transmissionRenderTarget[J.id],Et=J.viewport||I;dt.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);let Ht=_.getRenderTarget(),Nt=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(dt),_.getClearColor(F),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),St&&Lt.render(Z);let Zt=_.toneMapping;_.toneMapping=Zi;let Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),et===!0&&ot.setGlobalState(_.clippingPlanes,J),rs(C,Z,J),Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ye=0,oe=W.length;ye<oe;ye++){let we=W[ye],Me=we.object,Yt=we.geometry,Ce=we.material,ce=we.group;if(Ce.side===Se&&Me.layers.test(J.layers)){let Ze=Ce.side;Ce.side=Rn,Ce.needsUpdate=!0,Eo(Me,Z,J,Yt,Ce,ce),Ce.side=Ze,Ce.needsUpdate=!0,ae=!0}}ae===!0&&(Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt))}_.setRenderTarget(Ht,Nt,kt),_.setClearColor(F,U),Gt!==void 0&&(J.viewport=Gt),_.toneMapping=Zt}function rs(C,W,Z){let J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,dt=C.length;j<dt;j++){let Et=C[j],Ht=Et.object,Nt=Et.geometry,kt=Et.group,Zt=Et.material;Zt.allowOverride===!0&&J!==null&&(Zt=J),Ht.layers.test(Z.layers)&&Eo(Ht,W,Z,Nt,Zt,kt)}}function Eo(C,W,Z,J,j,dt){C.onBeforeRender(_,W,Z,J,j,dt),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(_,W,Z,J,C,dt),j.transparent===!0&&j.side===Se&&j.forceSinglePass===!1?(j.side=Rn,j.needsUpdate=!0,_.renderBufferDirect(Z,W,J,j,C,dt),j.side=pi,j.needsUpdate=!0,_.renderBufferDirect(Z,W,J,j,C,dt),j.side=Se):_.renderBufferDirect(Z,W,J,j,C,dt),C.onAfterRender(_,W,Z,J,j,dt)}function dr(C,W,Z){W.isScene!==!0&&(W=z);let J=lt.get(C),j=m.state.lights,dt=m.state.shadowsArray,Et=j.state.version,Ht=Q.getParameters(C,j.state,dt,W,Z),Nt=Q.getProgramCacheKey(Ht),kt=J.programs;J.environment=C.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(C.isMeshStandardMaterial?ue:Jt).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",rt),kt=new Map,J.programs=kt);let Zt=kt.get(Nt);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===Et)return wo(C,Ht),Zt}else Ht.uniforms=Q.getUniforms(C),C.onBeforeCompile(Ht,_),Zt=Q.acquireProgram(Ht,Nt),kt.set(Nt,Zt),J.uniforms=Ht.uniforms;let Gt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=ot.uniform),wo(C,Ht),J.needsLights=Ao(C),J.lightsStateVersion=Et,J.needsLights&&(Gt.ambientLightColor.value=j.state.ambient,Gt.lightProbe.value=j.state.probe,Gt.directionalLights.value=j.state.directional,Gt.directionalLightShadows.value=j.state.directionalShadow,Gt.spotLights.value=j.state.spot,Gt.spotLightShadows.value=j.state.spotShadow,Gt.rectAreaLights.value=j.state.rectArea,Gt.ltc_1.value=j.state.rectAreaLTC1,Gt.ltc_2.value=j.state.rectAreaLTC2,Gt.pointLights.value=j.state.point,Gt.pointLightShadows.value=j.state.pointShadow,Gt.hemisphereLights.value=j.state.hemi,Gt.directionalShadowMap.value=j.state.directionalShadowMap,Gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Gt.spotShadowMap.value=j.state.spotShadowMap,Gt.spotLightMatrix.value=j.state.spotLightMatrix,Gt.spotLightMap.value=j.state.spotLightMap,Gt.pointShadowMap.value=j.state.pointShadowMap,Gt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function pr(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Qr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function wo(C,W){let Z=lt.get(C);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function Gh(C,W,Z,J,j){W.isScene!==!0&&(W=z),Ut.resetTextureUnits();let dt=W.fog,Et=J.isMeshStandardMaterial?W.environment:null,Ht=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fn,Nt=(J.isMeshStandardMaterial?ue:Jt).get(J.envMap||Et),kt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,ye=!!Z.morphAttributes.color,oe=Zi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(oe=_.toneMapping);let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Me=we!==void 0?we.length:0,Yt=lt.get(J),Ce=m.state.lights;if(et===!0&&(k===!0||C!==S)){let nn=C===S&&J.id===M;ot.setState(J,C,nn)}let ce=!1;J.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ce.state.version||Yt.outputColorSpace!==Ht||j.isBatchedMesh&&Yt.batching===!1||!j.isBatchedMesh&&Yt.batching===!0||j.isBatchedMesh&&Yt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Yt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Yt.instancing===!1||!j.isInstancedMesh&&Yt.instancing===!0||j.isSkinnedMesh&&Yt.skinning===!1||!j.isSkinnedMesh&&Yt.skinning===!0||j.isInstancedMesh&&Yt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Yt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Yt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Yt.instancingMorph===!1&&j.morphTexture!==null||Yt.envMap!==Nt||J.fog===!0&&Yt.fog!==dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ot.numPlanes||Yt.numIntersection!==ot.numIntersection)||Yt.vertexAlphas!==kt||Yt.vertexTangents!==Zt||Yt.morphTargets!==Gt||Yt.morphNormals!==ae||Yt.morphColors!==ye||Yt.toneMapping!==oe||Yt.morphTargetsCount!==Me)&&(ce=!0):(ce=!0,Yt.__version=J.version);let Ze=Yt.currentProgram;ce===!0&&(Ze=dr(J,W,j));let os=!1,hn=!1,Cs=!1,Ae=Ze.getUniforms(),un=Yt.uniforms;if(pt.useProgram(Ze.program)&&(os=!0,hn=!0,Cs=!0),J.id!==M&&(M=J.id,hn=!0),os||S!==C){pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ae.setValue(D,"projectionMatrix",C.projectionMatrix),Ae.setValue(D,"viewMatrix",C.matrixWorldInverse);let Ge=Ae.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,nt.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,hn=!0,Cs=!0)}if(j.isSkinnedMesh){Ae.setOptional(D,j,"bindMatrix"),Ae.setOptional(D,j,"bindMatrixInverse");let nn=j.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ae.setValue(D,"boneTexture",nn.boneTexture,Ut))}j.isBatchedMesh&&(Ae.setOptional(D,j,"batchingTexture"),Ae.setValue(D,"batchingTexture",j._matricesTexture,Ut),Ae.setOptional(D,j,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",j._indirectTexture,Ut),Ae.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",j._colorsTexture,Ut));let Ln=Z.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ct.update(j,Z,Ze),(hn||Yt.receiveShadow!==j.receiveShadow)&&(Yt.receiveShadow=j.receiveShadow,Ae.setValue(D,"receiveShadow",j.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(un.envMap.value=Nt,un.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(un.envMapIntensity.value=W.environmentIntensity),hn&&(Ae.setValue(D,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&mr(un,Cs),dt&&J.fog===!0&&st.refreshFogUniforms(un,dt),st.refreshMaterialUniforms(un,J,q,G,m.state.transmissionRenderTarget[C.id]),Qr.upload(D,pr(Yt),un,Ut)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Qr.upload(D,pr(Yt),un,Ut),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ae.setValue(D,"center",j.center),Ae.setValue(D,"modelViewMatrix",j.modelViewMatrix),Ae.setValue(D,"normalMatrix",j.normalMatrix),Ae.setValue(D,"modelMatrix",j.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let nn=J.uniformsGroups;for(let Ge=0,$n=nn.length;Ge<$n;Ge++){let ai=nn[Ge];jt.update(ai,Ze),jt.bind(ai,Ze)}}return Ze}function mr(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Ao(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,W,Z){let J=lt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),lt.get(C.texture).__webglTexture=W,lt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let Z=lt.get(C);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let jn=D.createFramebuffer();this.setRenderTarget=function(C,W=0,Z=0){A=C,b=W,E=Z;let J=!0,j=null,dt=!1,Et=!1;if(C){let Nt=lt.get(C);if(Nt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Nt.__webglFramebuffer===void 0)Ut.setupRenderTarget(C);else if(Nt.__hasExternalTextures)Ut.rebindTextures(C,lt.get(C.texture).__webglTexture,lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Gt=C.depthTexture;if(Nt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(C.width!==Gt.image.width||C.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(C)}}let kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Et=!0);let Zt=lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?j=Zt[W][Z]:j=Zt[W],dt=!0):C.samples>0&&Ut.useMultisampledRTT(C)===!1?j=lt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[Z]:j=Zt,I.copy(C.viewport),R.copy(C.scissor),P=C.scissorTest}else I.copy(it).multiplyScalar(q).floor(),R.copy(Mt).multiplyScalar(q).floor(),P=Vt;if(Z!==0&&(j=jn),pt.bindFramebuffer(D.FRAMEBUFFER,j)&&J&&pt.drawBuffers(C,j),pt.viewport(I),pt.scissor(R),pt.setScissorTest(P),dt){let Nt=lt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,Z)}else if(Et){let Nt=W;for(let kt=0;kt<C.textures.length;kt++){let Zt=lt.get(C.textures[kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+kt,Zt.__webglTexture,Z,Nt)}}else if(C!==null&&Z!==0){let Nt=lt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(C,W,Z,J,j,dt,Et,Ht=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){pt.bindFramebuffer(D.FRAMEBUFFER,Nt);try{let kt=C.textures[Ht],Zt=kt.format,Gt=kt.type;if(!wt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&Z>=0&&Z<=C.height-j&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ht),D.readPixels(W,Z,J,j,bt.convert(Zt),bt.convert(Gt),dt))}finally{let kt=A!==null?lt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,W,Z,J,j,dt,Et,Ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt)if(W>=0&&W<=C.width-J&&Z>=0&&Z<=C.height-j){pt.bindFramebuffer(D.FRAMEBUFFER,Nt);let kt=C.textures[Ht],Zt=kt.format,Gt=kt.type;if(!wt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ht),D.readPixels(W,Z,J,j,bt.convert(Zt),bt.convert(Gt),0);let ye=A!==null?lt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,ye);let oe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hp(D,oe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.deleteBuffer(ae),D.deleteSync(oe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,Z=0){let J=Math.pow(2,-Z),j=Math.floor(C.image.width*J),dt=Math.floor(C.image.height*J),Et=W!==null?W.x:0,Ht=W!==null?W.y:0;Ut.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Et,Ht,j,dt),pt.unbindTexture()};let gr=D.createFramebuffer(),Rs=D.createFramebuffer();this.copyTextureToTexture=function(C,W,Z=null,J=null,j=0,dt=null){dt===null&&(j!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=j,j=0):dt=0);let Et,Ht,Nt,kt,Zt,Gt,ae,ye,oe,we=C.isCompressedTexture?C.mipmaps[dt]:C.image;if(Z!==null)Et=Z.max.x-Z.min.x,Ht=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Zt=Z.min.y,Gt=Z.isBox3?Z.min.z:0;else{let Ln=Math.pow(2,-j);Et=Math.floor(we.width*Ln),Ht=Math.floor(we.height*Ln),C.isDataArrayTexture?Nt=we.depth:C.isData3DTexture?Nt=Math.floor(we.depth*Ln):Nt=1,kt=0,Zt=0,Gt=0}J!==null?(ae=J.x,ye=J.y,oe=J.z):(ae=0,ye=0,oe=0);let Me=bt.convert(W.format),Yt=bt.convert(W.type),Ce;W.isData3DTexture?(Ut.setTexture3D(W,0),Ce=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ut.setTexture2DArray(W,0),Ce=D.TEXTURE_2D_ARRAY):(Ut.setTexture2D(W,0),Ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let ce=D.getParameter(D.UNPACK_ROW_LENGTH),Ze=D.getParameter(D.UNPACK_IMAGE_HEIGHT),os=D.getParameter(D.UNPACK_SKIP_PIXELS),hn=D.getParameter(D.UNPACK_SKIP_ROWS),Cs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let Ae=C.isDataArrayTexture||C.isData3DTexture,un=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Ln=lt.get(C),nn=lt.get(W),Ge=lt.get(Ln.__renderTarget),$n=lt.get(nn.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,Ge.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let ai=0;ai<Nt;ai++)Ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(C).__webglTexture,j,Gt+ai),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(W).__webglTexture,dt,oe+ai)),D.blitFramebuffer(kt,Zt,Et,Ht,ae,ye,Et,Ht,D.DEPTH_BUFFER_BIT,D.NEAREST);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||lt.has(C)){let Ln=lt.get(C),nn=lt.get(W);pt.bindFramebuffer(D.READ_FRAMEBUFFER,gr),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rs);for(let Ge=0;Ge<Nt;Ge++)Ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ln.__webglTexture,j,Gt+Ge):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ln.__webglTexture,j),un?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,dt,oe+Ge):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,dt),j!==0?D.blitFramebuffer(kt,Zt,Et,Ht,ae,ye,Et,Ht,D.COLOR_BUFFER_BIT,D.NEAREST):un?D.copyTexSubImage3D(Ce,dt,ae,ye,oe+Ge,kt,Zt,Et,Ht):D.copyTexSubImage2D(Ce,dt,ae,ye,kt,Zt,Et,Ht);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else un?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ce,dt,ae,ye,oe,Et,Ht,Nt,Me,Yt,we.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,dt,ae,ye,oe,Et,Ht,Nt,Me,we.data):D.texSubImage3D(Ce,dt,ae,ye,oe,Et,Ht,Nt,Me,Yt,we):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,ae,ye,Et,Ht,Me,Yt,we.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,ae,ye,we.width,we.height,Me,we.data):D.texSubImage2D(D.TEXTURE_2D,dt,ae,ye,Et,Ht,Me,Yt,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ze),D.pixelStorei(D.UNPACK_SKIP_PIXELS,os),D.pixelStorei(D.UNPACK_SKIP_ROWS,hn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cs),dt===0&&W.generateMipmaps&&D.generateMipmap(Ce),pt.unbindTexture()},this.initRenderTarget=function(C){lt.get(C).__webglFramebuffer===void 0&&Ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ut.setTextureCube(C,0):C.isData3DTexture?Ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ut.setTexture2DArray(C,0):Ut.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,pt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Pi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nM=new ji(-1,1,1,-1,0,1),xf=class extends Qt{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},iM=new xf,Ii=class{constructor(t){this._mesh=new Kt(iM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var kl=class extends Pn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pn.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ii(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ta=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Hl=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kl(Pi),this.copyPass.material.blending=$e,this.clock=new fa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ta!==void 0&&(o instanceof Ta?n=!0:o instanceof Hl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gl=class extends Pn{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Sm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var no=class r extends Pn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(s,o,{type:dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ve(s,o,{type:dn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ve(s,o,{type:dn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Sm;this.highPassUniforms=pn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pn.clone(Pi.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:Pi.vertexShader,fragmentShader:Pi.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new Ii(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Pt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};no.BlurDirectionX=new Pt(1,0);no.BlurDirectionY=new Pt(0,1);var Ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Wl=class extends Pn{constructor(){super(),this.uniforms=pn.clone(Ea.uniforms),this.material=new sa({name:Ea.name,uniforms:this.uniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader}),this._fsQuad=new Ii(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new qt},cameraProjectionMatrixInverse:{value:new qt},cameraWorldMatrix:{value:new qt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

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
		}`},Aa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ql={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Tm(r=5){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=sM(t),n=e.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new O(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}let s=new Qe(i,t,t);return s.wrapS=on,s.wrapT=on,s.needsUpdate=!0,s}function sM(r){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),s=t-1;for(let o=1;o<=e;){if(i===-1&&s===t?(s=t-2,i=0):(s===t&&(s=0),i<0&&(i=t-1)),n[i*t+s]!==0){s-=2,i++;continue}else n[i*t+s]=o++;s++,i--}return n}var Ra={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:vf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pt},cameraProjectionMatrixInverse:{value:new qt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function vf(r,t,e){let n=rM(r,t,e),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let o=n[s];i+=`vec3(${o.x}, ${o.y}, ${o.z})${s<r-1?",":")"}`}return i}function rM(r,t,e){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*t*i/r,o=Math.pow(i/(r-1),e);n.push(new O(Math.cos(s),Math.sin(s),o))}return n}var Xl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,s,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=t-f,x=e-d,g,m;p>x?(g=1,m=0):(g=0,m=1);let v=p-g+h,y=x-m+h,_=p-1+2*h,T=x-1+2*h,b=l&255,E=c&255,A=this.perm[b+this.perm[E]]%12,M=this.perm[b+g+this.perm[E+m]]%12,S=this.perm[b+1+this.perm[E+1]]%12,I=.5-p*p-x*x;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[A],p,x));let R=.5-v*v-y*y;R<0?i=0:(R*=R,i=R*R*this._dot(this.grad3[M],v,y));let P=.5-_*_-T*T;return P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[S],_,T)),70*(n+i+s)}noise3d(t,e,n){let i,s,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,x=h-p,g=u-p,m=f-p,v=t-x,y=e-g,_=n-m,T,b,E,A,M,S;v>=y?y>=_?(T=1,b=0,E=0,A=1,M=1,S=0):v>=_?(T=1,b=0,E=0,A=1,M=0,S=1):(T=0,b=0,E=1,A=1,M=0,S=1):y<_?(T=0,b=0,E=1,A=0,M=1,S=1):v<_?(T=0,b=1,E=0,A=0,M=1,S=1):(T=0,b=1,E=0,A=1,M=1,S=0);let I=v-T+d,R=y-b+d,P=_-E+d,F=v-A+2*d,U=y-M+2*d,H=_-S+2*d,G=v-1+3*d,q=y-1+3*d,V=_-1+3*d,K=h&255,it=u&255,Mt=f&255,Vt=this.perm[K+this.perm[it+this.perm[Mt]]]%12,at=this.perm[K+T+this.perm[it+b+this.perm[Mt+E]]]%12,et=this.perm[K+A+this.perm[it+M+this.perm[Mt+S]]]%12,k=this.perm[K+1+this.perm[it+1+this.perm[Mt+1]]]%12,Y=.6-v*v-y*y-_*_;Y<0?i=0:(Y*=Y,i=Y*Y*this._dot3(this.grad3[Vt],v,y,_));let nt=.6-I*I-R*R-P*P;nt<0?s=0:(nt*=nt,s=nt*nt*this._dot3(this.grad3[at],I,R,P));let ut=.6-F*F-U*U-H*H;ut<0?o=0:(ut*=ut,o=ut*ut*this._dot3(this.grad3[et],F,U,H));let z=.6-G*G-q*q-V*V;return z<0?a=0:(z*=z,a=z*z*this._dot3(this.grad3[k],G,q,V)),32*(i+s+o+a)}noise4d(t,e,n,i){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,x=(t+e+n+i)*l,g=Math.floor(t+x),m=Math.floor(e+x),v=Math.floor(n+x),y=Math.floor(i+x),_=(g+m+v+y)*c,T=g-_,b=m-_,E=v-_,A=y-_,M=t-T,S=e-b,I=n-E,R=i-A,P=M>S?32:0,F=M>I?16:0,U=S>I?8:0,H=M>R?4:0,G=S>R?2:0,q=I>R?1:0,V=P+F+U+H+G+q,K=o[V][0]>=3?1:0,it=o[V][1]>=3?1:0,Mt=o[V][2]>=3?1:0,Vt=o[V][3]>=3?1:0,at=o[V][0]>=2?1:0,et=o[V][1]>=2?1:0,k=o[V][2]>=2?1:0,Y=o[V][3]>=2?1:0,nt=o[V][0]>=1?1:0,ut=o[V][1]>=1?1:0,z=o[V][2]>=1?1:0,St=o[V][3]>=1?1:0,Ct=M-K+c,D=S-it+c,$t=I-Mt+c,Ft=R-Vt+c,wt=M-at+2*c,pt=S-et+2*c,Xt=I-k+2*c,lt=R-Y+2*c,Ut=M-nt+3*c,Jt=S-ut+3*c,ue=I-z+3*c,L=R-St+3*c,w=M-1+4*c,X=S-1+4*c,Q=I-1+4*c,st=R-1+4*c,$=g&255,xt=m&255,ot=v&255,_t=y&255,Lt=a[$+a[xt+a[ot+a[_t]]]]%32,ct=a[$+K+a[xt+it+a[ot+Mt+a[_t+Vt]]]]%32,yt=a[$+at+a[xt+et+a[ot+k+a[_t+Y]]]]%32,Rt=a[$+nt+a[xt+ut+a[ot+z+a[_t+St]]]]%32,bt=a[$+1+a[xt+1+a[ot+1+a[_t+1]]]]%32,mt=.6-M*M-S*S-I*I-R*R;mt<0?h=0:(mt*=mt,h=mt*mt*this._dot4(s[Lt],M,S,I,R));let jt=.6-Ct*Ct-D*D-$t*$t-Ft*Ft;jt<0?u=0:(jt*=jt,u=jt*jt*this._dot4(s[ct],Ct,D,$t,Ft));let B=.6-wt*wt-pt*pt-Xt*Xt-lt*lt;B<0?f=0:(B*=B,f=B*B*this._dot4(s[yt],wt,pt,Xt,lt));let ht=.6-Ut*Ut-Jt*Jt-ue*ue-L*L;ht<0?d=0:(ht*=ht,d=ht*ht*this._dot4(s[Rt],Ut,Jt,ue,L));let gt=.6-w*w-X*X-Q*Q-st*st;return gt<0?p=0:(gt*=gt,p=gt*gt*this._dot4(s[bt],w,X,Q,st)),27*(h+u+f+d+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}};var Ca=class r extends Pn{constructor(t,e,n=512,i=512,s,o,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Tm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ve(this.width,this.height,{type:dn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new me({defines:Object.assign({},wa.defines),uniforms:pn.clone(wa.uniforms),vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ra,this.normalMaterial.blending=$e,this.pdMaterial=new me({defines:Object.assign({},Ra.defines),uniforms:pn.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new me({defines:Object.assign({},Aa.defines),uniforms:pn.clone(Aa.uniforms),vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,blending:$e}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new me({uniforms:pn.clone(Pi.uniforms),vertexShader:Pi.vertexShader,fragmentShader:Pi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pa,blendDst:$s,blendEquation:Vn,blendSrcAlpha:da,blendDstAlpha:$s,blendEquationAlpha:Vn}),this.blendMaterial=new me({uniforms:pn.clone(ql.uniforms),vertexShader:ql.vertexShader,fragmentShader:ql.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Oc,blendSrc:pa,blendDst:$s,blendEquation:Vn,blendSrcAlpha:da,blendDstAlpha:$s,blendEquationAlpha:Vn}),this._fsQuad=new Ii(null),this._originalClearColor=new It,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ws,this.depthTexture.format=_s,this.depthTexture.type=vs,this.normalRenderTarget=new Ve(this.width,this.height,{minFilter:Ye,magFilter:Ye,type:dn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=vf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=$e,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,i,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,s=e.clearAlpha||s,i!=null&&(t.setClearColor(i),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Xl,n=t*t*4,i=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;i[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new Qe(i,t,t,Cn,qn);return s.wrapS=on,s.wrapT=on,s.needsUpdate=!0,s}};Ca.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Em={teresa:[1.07,1.09,1.09,1.06,1.06,1.17,1.34,1.37,1.29,1.23,1.12,1,.94,.87,.86,.98,1.11,1.24,1.49,1.44,.99,.71,.73,1.03,1.14,1.11,1.06,1.01,.88,.82,.82,.83,.88,1.02,1.01,.57,.21,.2,.2,.2,.2,.2,.2,.28,.56,.68,.78,.89,1.23,1.53,1.45,1.19,1.1,1.02,.97,1.03,1.19,1.2,1.05,.96,1.03,1.26,1.17,.7,.47,.56,.94,1.11,1.12,1.14,1.12,1.08,1.07,1.08,1.07,1.05,.98,.98,1.09,1.21,1.21,1.14,1.08,.95,.87,.91,1.05,1.09,1.1,1.09,1.1,1.15,1.12,.96,.85,.92,1.19,1.27,1.19,1.08,.64,.2,.2,.2,.2,.3,.95,1.29,.98,.77,.8,1,.93,.53,.32,.27,.28,.32,.56,.93,1.07,1.14,1.16,1.15,1.14,1.14,1.2,1.22,1.21,1.17,1.21,1.35,1.35,1.15,1,.98,1.02,1.02,1.01,1,1,1],antonio:[.2,.2,.2,.45,1.63,.84,.33,.29,.44,.59,.89,1.38,1.44,1.16,.91,.48,.24,.28,.82,1.29,1.31,1.29,1.36,1.6,1.6,1.21,.89,.88,1.09,1.22,1.31,1.39,1.41,1.39,1.37,1.22,1.05,1.03,1.15,1.18,1.05,.9,.93,1.17,1.3,1.34,1.39,1.41,1.45,1.25,.65,.31,.34,.8,1.17,1.31,1.45,1.4,1.16,1.06,1.03,1,1.07,1.36,1.47,1.34,1.21,1.15,1.08,1.07,1.17,1.28,1.29,1.22,1.17,1.07,.96,.98,1.14,1.23,1.25,1.25,1.29,1.42,1.42,1.12,.81,.79,.97,1.08,1.13,1.17,1.19,1.22,1.23,1.2,1.17,1.18,1.26,1.25,1.03,.8,.81,1.06,1.23,1.25,1.25,1.25,1.26,1.24,1.13,1,1.02,1.22,1.34,1.37,1.39,1.36,1.24,1.19,1.21,1.22,1.2,1.17,1.14,1.02,.88,.96,1.46,1.53,.91,.49,.5,.95,1.28,1.23,1.12,1.11,1.15,1.16,1.13,1.09,1.06,.99,1.02,1.4,2.1,.73,.2,.2,.2,.2,.2,.2,.5,1,1,1],amazonas:[1.46,1.46,1.43,1.32,1.25,1.18,1.1,1.1,1.19,1.25,1.3,1.35,1.35,1.28,1.24,1.2,1.15,1.15,1.2,1.23,1.26,1.29,1.21,.99,.9,.98,1.12,1.15,1.12,1.12,1.19,1.31,1.3,1.2,1.16,1.22,1.31,1.33,1.3,1.27,1.23,1.17,1.16,1.17,1.19,1.2,1.21,1.21,1.17,1.03,.98,.98,1.02,1.18,1.25,1.2,1.13,1.13,1.19,1.21,1.19,1.18,1.11,.9,.86,1.03,1.27,1.19,.81,.71,.91,1.23,1.26,1.07,1.01,1.04,1.08,1.09,1.11,1.15,1.24,1.34,1.32,1.19,1.16,1.23,1.32,1.25,1,.93,1.01,1.11,1.15,1.19,1.22,1.3,1.4,1.21,.73,.65,.89,1.27,1.33,1.17,1.13,1.22,1.33,1.29,1.09,1.02,1.02,1.03,1.09,1.29,1.34,1.14,.95,.97,1.16,1.17,.87,.59,.27,.2,.2,.2,1.32,.27,.2,.2,.2,.38,1.39,1.18,1.03,1,1,1,1,1,1,1,1,1,1.02,1.06,1.06,1.12,1.32,1.45,1.36,1.08,1,1,1],cristiano:[1.05,1.09,1.15,1.29,1.32,1.25,1.18,1.14,1.09,1.07,1.07,1.07,1.1,1.18,1.2,1.08,.94,.96,1.16,1.27,1.28,1.26,1.24,1.18,1.16,1.16,1.17,1.16,1.11,1.09,1.14,1.2,1.17,1,.94,1.05,1.22,1.25,1.19,1.16,1.18,1.21,1.19,1.09,1.05,1.09,1.15,1.19,1.23,1.26,1.27,1.26,1.28,1.35,1.37,1.25,1.06,1.03,1.1,1.15,1.18,1.22,1.2,1.09,1.04,1.05,1.08,1.04,.91,.86,.97,1.18,1.21,1.09,1.05,1.13,1.28,1.12,.65,.49,.62,.95,1.08,1.05,1,.86,.69,.65,.66,.68,.76,.87,.94,1.08,1.19,1.27,1.38,1.39,1.31,1.27,1.25,1.24,1.19,1.08,1.02,1.05,1.12,1.14,1.14,1.15,1.29,1.54,1.19,.42,.25,.44,1.31,1.05,.2,.2,.2,1.24,1.18,.2,.2,.2,.59,1.02,1.25,1.33,.94,.52,.45,.5,.56,.74,1.11,1.22,1.11,1.04,1.08,1.21,1.27,1.34,1.34,1.2,1.04,1.04,1.22,1.33,1.31,1.24,1.22,1.23,1.22,1.1,.95,.93,.97,1,1.07,1.19,1.19,1.05,.98,1.05,1.18,1.23,1.18,1.04,1,1]};var ee=(r,t)=>{let e=atob(r),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new t(n.buffer)},oM=.46,Pa=.15,wm={k:.0145,base:.07},yf=[{rms:oM,ganho:1},{rms:1,ganho:.84,nome:"pedra"},{rms:.78,ganho:1.5,nome:"cimento"},{rms:1.1,ganho:1.36,nome:"terra"},{rms:.6,ganho:.97,nome:"bloquete"}],Ms=512,_f=.125,Ji=new Float32Array(Ms*Ms);{let r=1234567,t=()=>(r=Math.imul(r^r>>>15,2246822519)+2654435769|0,((r^r>>>13)>>>0)/4294967296);for(let n of[64,32,16,8,4,2]){let i=Ms/n,s=Float32Array.from({length:i*i},()=>t()*2-1),o=Math.sqrt(n*_f);for(let a=0;a<Ms;a++)for(let l=0;l<Ms;l++){let c=l/n,h=a/n,u=c|0,f=h|0,d=c-u,p=h-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=(u+1)%i,g=(f+1)%i;Ji[a*Ms+l]+=o*((s[f*i+u]*(1-d)+s[f*i+x]*d)*(1-p)+(s[g*i+u]*(1-d)+s[g*i+x]*d)*p)}}let e=0;for(let n of Ji)e+=n*n;e=Math.sqrt(e/Ji.length);for(let n=0;n<Ji.length;n++)Ji[n]/=e}function Ki(r,t){r/=_f,t/=_f;let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=e&511,a=e+1&511,l=(n&511)*Ms,c=(n+1&511)*Ms;return(Ji[l+o]*(1-i)+Ji[l+a]*i)*(1-s)+(Ji[c+o]*(1-i)+Ji[c+a]*i)*s}var aM=[(r,t)=>Ki(r,t),(r,t)=>Ki(r,t)*.5+Ki(r*3,t*3)*.9,(r,t)=>Ki(r,t),(r,t)=>Ki(r,t)*(.6+.5*Math.min(2,Math.abs(Ki(r*.13+9,t*.13)))),(r,t)=>Ki(r,t)*.6+Ki(r*4,t*4)*.7],io=class{constructor(t,e,n=4){this.lx=t.lx,this.lz=t.lz,this.p=t.passo,[this.nx,this.nz]=t.h.n,this.h=ee(t.h.d,Uint16Array),this.esc=t.esc||200,t.liso&&(this.h=Float32Array.from(this.h,(a,l)=>a+t.liso[l]*this.esc/100)),this.w=t.lx,this.hh=t.lz;let i=this.w*this.hh;this.sd=new Uint8Array(i),this.rm=new Uint8Array(i),this.ob=new Uint8Array(i);for(let a=0;a<i;a++)this.sd[a]=e[a*n],this.rm[a]=e[a*n+1],this.ob[a]=e[a*n+2];this.piso=t.cara?.p?ee(t.cara.p,Uint8Array):null,this.rota=t.rotas.ida.p,this.ajusta(Em[t.avenida?.id??"teresa"]||[]),this.danos=new Map;let s=ee(t.danos,Float32Array);this.listaDanos=[];for(let a=0;a<s.length;a+=6){let l={x:s[a],z:s[a+1],r:s[a+2],prof:s[a+3],ang:s[a+4],tipo:s[a+5]};this.listaDanos.push(l),this.poe(this.danos,l,l.r)}this.solidos=new Map;let o=ee(t.solidos,Int16Array);for(let a=0;a<o.length;a+=2)this.poe(this.solidos,{x:o[a]/20,z:o[a+1]/20,r:.2},.2);for(let[a,l]of t.pilares||[])this.poe(this.solidos,{x:a,z:l,r:.5},.5)}ajusta(t){if(this.aj=new Uint8Array(this.w*this.hh).fill(100),!t.length)return;let e=this.rota,n=new Map;for(let i=0;i<e.length/2;i++){let s=Math.min(t.length-1.001,i/10),o=s|0,a=(t[o]*(1-(s-o))+t[o+1]*(s-o))*100,l=Math.round(e[2*i]/20+this.lx/2),c=Math.round(e[2*i+1]/20+this.lz/2);for(let h=c-9;h<=c+9;h++)for(let u=l-9;u<=l+9;u++){let f=(u-l)**2+(h-c)**2,d=h*this.w+u;f<81&&f<(n.get(d)??1e9)&&u>=0&&h>=0&&u<this.w&&h<this.hh&&(n.set(d,f),this.aj[d]=Math.min(255,a))}}}poe(t,e,n){for(let i=Math.floor((e.x-n)/4);i<=Math.floor((e.x+n)/4);i++)for(let s=Math.floor((e.z-n)/4);s<=Math.floor((e.z+n)/4);s++){let o=i*4096+s;(t.get(o)||t.set(o,[]).get(o)).push(e)}}perto(t,e,n){return t.get(Math.floor(e/4)*4096+Math.floor(n/4))}amostra(t,e,n){let i=e+this.lx/2-.5,s=n+this.lz/2-.5;i=Math.min(Math.max(i,0),this.w-1.001),s=Math.min(Math.max(s,0),this.hh-1.001);let o=i|0,a=s|0,l=i-o,c=s-a,h=a*this.w+o,u=this.w;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+u]*(1-l)+t[h+u+1]*l)*c}relevo(t,e){let n=(t+this.lx/2)/this.p,i=(e+this.lz/2)/this.p;n=Math.min(Math.max(n,0),this.nx-1.001),i=Math.min(Math.max(i,0),this.nz-1.001);let s=n|0,o=i|0,a=n-s,l=i-o,c=o*this.nx+s,h=this.h;return((h[c]*(1-a)+h[c+1]*a)*(1-l)+(h[c+this.nx]*(1-a)+h[c+this.nx+1]*a)*l)/this.esc}correcao(t,e,n){let i=(e+this.lx/2)/this.p,s=(n+this.lz/2)/this.p;i=Math.min(Math.max(i,0),this.nx-1.001),s=Math.min(Math.max(s,0),this.nz-1.001);let o=i|0,a=s|0,l=i-o,c=s-a,h=a*this.nx+o;return((t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+this.nx]*(1-l)+t[h+this.nx+1]*l)*c)/100}borda(t,e){return(this.amostra(this.sd,t,e)-128)/16}naPista(t,e){return this.borda(t,e)>-.3}obstaculo(t,e){return this.amostra(this.ob,t,e)/16}medido(t,e){let n=Math.round(t+this.lx/2-.5),i=Math.round(e+this.lz/2-.5);return n<0||i<0||n>=this.w||i>=this.hh?0:this.rm[i*this.w+n]/100}tipoPiso(t,e){let n=this.piso,i=s=>Math.min(249,Math.max(0,Math.floor(s/2+125)));return n?n[i(e)*250+i(t)]:0}aspereza(t,e,n,i){let s=yf[t];return aM[t](e,n)*Math.max(0,Math.max(i||s.rms,.2)-wm.base)*wm.k*s.ganho}rua(t,e){let n=this.medido(t,e);if(!this.piso)return this.aspereza(0,t,e,n);let i=t/2-.5,s=e/2-.5,o=i-Math.floor(i),a=s-Math.floor(s),l=[this.tipoPiso(t-1,e-1),this.tipoPiso(t+1,e-1),this.tipoPiso(t-1,e+1),this.tipoPiso(t+1,e+1)];if(l[0]===l[1]&&l[0]===l[2]&&l[0]===l[3])return this.aspereza(l[0],t,e,n);let c=[(1-o)*(1-a),o*(1-a),(1-o)*a,o*a];return l.reduce((h,u,f)=>h+c[f]*this.aspereza(u,t,e,n),0)}dano(t,e){let n=0,i=this.perto(this.danos,t,e);if(i)for(let s of i){let o=Math.hypot(t-s.x,e-s.z)/s.r;if(!(o>=1))if(s.tipo===0){let a=Math.min(1,(1-o)/.38);n-=s.prof*a*a*(3-2*a)}else n+=s.prof*Math.min(1,(1-o)/.12)}return n}altura(t,e){let n=this.borda(t,e),i=this.relevo(t,e);return n<.08&&(i+=Pa*Math.min(1,(.08-n)/.16)),i+(n>0?this.rua(t,e)*this.amostra(this.aj,t,e)/100+this.dano(t,e):Ki(t*.7,e*.7)*.012)}};var Te=.0020833333333333333,Ia=9.81,cM=[[1,1],[-1,1],[1,-1],[-1,-1]],lM=[[0,1],[0,-1]],Mf={nome:"carro",rodas:cM,massa:1060,roda:34,raio:.313,entreA:1.16,entreB:1.468,meiaBitola:.733,cg:.54,ix:1480,iy:1700,iz:400,ks:22e3,ccomp:1450,cext:2250,curso:.17,batente:16e4,barra:9e3,kt:19e4,ct:320,mu:.95,potencia:6e4,forcaMax:4500,motor:[.5,0],freio:10400,fr:[.31,.19],mao:3600,arrasto:.72,rolagem:.014,esterco:.58,drift:{solta:.5,angulo:.62,forca:5,empurra:2.6},celular:.75,meiaLarg:.82,frente:1.9,tras:-2.15,folga:.45},Am={nome:"moto",rodas:lM,massa:176,roda:11,raio:.31,entreA:.66,entreB:.63,meiaBitola:0,cg:.66,ix:27,iy:20,iz:12,ks:10500,ccomp:300,cext:620,curso:.12,batente:6e4,barra:0,kt:95e3,ct:170,mu:1.15,potencia:8600,forcaMax:820,motor:[0,1],freio:1900,fr:[.62,.38],mao:500,arrasto:.5,rolagem:.016,esterco:.48,celular:.45,meiaLarg:.3,frente:.95,tras:-.95,folga:.3,firme:22,aLat:8,abre:.002},Oe=(r,t,e)=>r<t?t:r>e?e:r,Rm=(r,t)=>Math.min(r.esterco/(1+(t/11)**2*.9),r.aLat?Math.atan(r.aLat*((r.entreA+r.entreB)/Math.max(1,t*t)+r.abre)):9),La=class{constructor(t,e=Mf){this.t=t,this.C=e,this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.w=[0,0,0],this.rodas=e.rodas.map(([n,i])=>({s:n,e:i,y:0,vy:0,giro:0,carga:0,g:0,slip:0,mola:0})),this.volante=0,this.cmd={gas:0,freio:0,dir:0,mao:0,re:0},this.batida=0,this.choque=0,this.pancada=0,this.deita=0,this.vDeita=0,this.ac=0,this.acS=0,this.empina=0,this.vEmpina=0,this.puxou=0,this.caiu=0,this.drift=0,this.M=new Float64Array(9)}poe(t,e,n,i=0){let s=this.C,o=this.rodas.length,a=s.massa*Ia/o/s.ks,l=0;this.q=[0,Math.sin(n/2),0,Math.cos(n/2)],this.matriz();let c=this.M;for(let h of this.rodas){let u=h.e>0?s.entreA:-s.entreB,f=t+c[0]*h.s*s.meiaBitola+c[2]*u,d=e+c[6]*h.s*s.meiaBitola+c[8]*u;h.g=this.t.altura(f,d),h.y=h.g+s.raio-.015,h.vy=0,l+=h.g/o}this.p=[t,l+s.cg,e],this.v=[c[2]*i,0,c[8]*i],this.w=[0,0,0],this.volante=0,this.est=a,this.deita=this.vDeita=this.empina=this.vEmpina=0,this.drift=0}get desliza(){let t=this.M;return Math.atan2(this.v[0]*t[0]+this.v[2]*t[6],Math.max(.1,Math.abs(this.vel)))}matriz(){let[t,e,n,i]=this.q,s=this.M;s[0]=1-2*(e*e+n*n),s[1]=2*(t*e-n*i),s[2]=2*(t*n+e*i),s[3]=2*(t*e+n*i),s[4]=1-2*(t*t+n*n),s[5]=2*(e*n-t*i),s[6]=2*(t*n-e*i),s[7]=2*(e*n+t*i),s[8]=1-2*(t*t+e*e)}get vel(){let t=this.M;return this.v[0]*t[2]+this.v[1]*t[5]+this.v[2]*t[8]}get rumo(){return Math.atan2(this.M[2],this.M[8])}passo(){this.t.nivel?.(this.p[1],this.p[0],this.p[2]);let t=this.C,e=this.rodas.length,n=e===2,i=(t.massa/e+t.roda)*Ia,s=this.t,o=this.cmd,a=this.M;this.matriz();let l=this.vel,c=Math.abs(l);t.drift&&this.derrapa(o,c);let h=o.dir*Math.min(t.esterco,Rm(t,c)*(1+1.5*this.drift)),u=(2.1-Math.min(1.1,c/28)+2*this.drift)*Te;this.volante+=Oe(h-this.volante,-u,u);let f=[0,-t.massa*Ia,0],d=[0,0,0],p=t.arrasto*.5*1.2*Math.hypot(...this.v);f[0]-=p*this.v[0],f[2]-=p*this.v[2];let x=(o.re?-1:1)*o.gas*Math.min(t.forcaMax,t.potencia/Math.max(4,c))*(o.re&&l<-8?0:1),g=this.rodas,m=[0,0,0,0];for(let at=0;at<e;at++){let et=g[at],k=et.s*t.meiaBitola,Y=et.e>0?t.entreA:-t.entreB,nt=t.raio-t.cg;et.rx=a[0]*k+a[1]*nt+a[2]*Y,et.ry=a[3]*k+a[4]*nt+a[5]*Y,et.rz=a[6]*k+a[7]*nt+a[8]*Y,et.x=this.p[0]+et.rx,et.z=this.p[2]+et.rz,m[at]=et.mola=et.y-(this.p[1]+et.ry)}let v=n?[Oe(g[1].carga/i*3-.3,.05,1),Oe(g[0].carga/i*3-.3,.05,1)]:[1,1],y=n?Math.min(1,Math.abs(this.w[1]*l)/t.aLat):0,_=1-.72*y,[T,b,E]=this.w;this.pancada=0;for(let at=0;at<e;at++){let et=g[at],k=this.v[1]+E*et.rx-T*et.rz,Y=et.vy-k,nt=t.ks*(et.mola+this.est)+(Y>0?t.ccomp:t.cext)*Y+(n?0:t.barra*(et.mola-m[at^1])*.5);et.mola>t.curso*.5&&(nt+=t.batente*(et.mola-t.curso*.5)),et.mola<-t.curso&&(nt=Math.min(nt,0)+t.batente*.4*(et.mola+t.curso));let ut=et.e>0?this.volante:0,z=Math.cos(ut),St=Math.sin(ut),Ct=a[2]*z+a[0]*St,D=a[8]*z+a[6]*St,$t=Math.hypot(Ct,D)||1;Ct/=$t,D/=$t;let Ft=0;for(let Rt=-2;Rt<=2;Rt++)Ft+=s.altura(et.x+Ct*Rt*.05,et.z+D*Rt*.05)*(Rt?Rt*Rt>1?.12:.23:.3);let wt=Oe((Ft-et.g)/Te,-4,4);et.g=Ft;let pt=Ft+t.raio-et.y,Xt=pt>0?Math.max(0,t.kt*pt+t.ct*(wt-et.vy)):0;et.carga=Xt,et.vy+=(Xt-nt-t.roda*Ia)/t.roda*Te,et.y+=et.vy*Te,Math.abs(Xt-i)*2800/i>this.pancada&&(this.pancada=Math.abs(Xt-i)*2800/i);let lt=this.v[0]+b*et.rz-E*et.ry,Ut=this.v[2]+T*et.ry-b*et.rx,Jt=lt*Ct+Ut*D,ue=lt*D-Ut*Ct,L=s.borda(et.x,et.z)<-2.4?.62:1,w=t.mu*L*(s.aderencia||1)*(et.e<0&&this.drift?1-t.drift.solta*this.drift:1),X=w*Xt,Q=Math.atan2(ue,Math.abs(Jt)+.6),st=-X*Math.sin(1.45*Math.atan(9.5*Q));if(Math.abs(Jt)<2){let Rt=Oe(-ue*i*1.4,-X,X),bt=Math.abs(Jt)/2;st=Rt*(1-bt)+st*bt}let $=x*v[1]*t.motor[et.e>0?0:1],xt=o.freio*v[0]*_*t.freio*t.fr[et.e>0?0:1]+(o.mao&&et.e<0?t.mao*(1-.85*this.drift):0)+t.rolagem*Xt*(L<1?4:1);if($-=Oe(Jt*i*.6,-xt,xt),n&&et.e>0&&this.empina>.12&&(st*=.3,$=0),n&&!o.mao){let Rt=Math.sqrt(Math.max(X*X*.97-st*st,(X*.12)**2));$=Oe($,-Rt,Rt)}$=Oe($,-X*.98,X*.98);let ot=Math.hypot($,st),_t=ot>X&&ot>0?X/ot:1;$*=_t,st*=_t,et.slip=Math.abs(ue)*Math.min(1,Xt/i*2)+(_t<.9?.8:0);let Lt=$*Ct+st*D,ct=$*D-st*Ct,yt=et.ry-t.raio*.72;f[0]+=Lt,f[1]+=nt,f[2]+=ct,d[0]+=yt*ct-et.rz*nt,d[1]+=et.rz*Lt-et.rx*ct,d[2]+=et.rx*nt-yt*Lt,et.giro+=Jt/t.raio*Te,et.vl=Jt}let A=Te/t.massa,M=f[1]/t.massa;this.v[0]+=f[0]*A,this.v[1]+=f[1]*A,this.v[2]+=f[2]*A;let S=(at,et)=>a[et]*at[0]+a[3+et]*at[1]+a[6+et]*at[2],I=[t.ix,t.iy,t.iz],R=[0,1,2].map(at=>S(d,at)/I[at]);if(n&&(R[2]=-90*a[3]-16*S(this.w,2)),t.firme&&!o.mao&&c>1.5&&g.some(at=>at.carga>0)){let at=this.v[0]*a[0]+this.v[2]*a[6],et=Oe(l*Math.tan(this.volante)/(t.entreA+t.entreB),-t.aLat/c,t.aLat/c)+Oe(Math.atan2(at,c),-.6,.6)*4;R[1]+=Oe((et-this.w[1])*t.firme,-40,40)}if(this.drift>.02&&g.some(at=>at.carga>0)){let at=t.drift,et=this.drift,k=Oe(l*Math.tan(this.volante)/(t.entreA+t.entreB),-7/Math.max(3,c),7/Math.max(3,c))+(this.desliza+o.dir*at.angulo*(o.mao||o.gas>.3?1:.4))*3;R[1]+=Oe((k-this.w[1])*at.forca*et,-14,14);let Y=o.gas*at.empurra*et*Math.min(1,Math.abs(this.desliza)*3)*Te;this.v[0]+=a[2]*Y,this.v[2]+=a[8]*Y}let P=[0,1,2].map(at=>S(this.w,at)*(1-(at===1?.15:.05)*Te)+R[at]*Te);if(this.w=[0,1,2].map(at=>a[at*3]*P[0]+a[at*3+1]*P[1]+a[at*3+2]*P[2]),this.ac=M-R[0]*t.celular,this.acS+=(this.ac-this.acS)*Te*30,n){let at=Oe(-Math.atan(l*this.w[1]/Ia),-.8,.8);this.vDeita+=((at-this.deita)*38-this.vDeita*10.5)*Te,this.deita+=this.vDeita*Te}n&&this.empinar(o,l);for(let at=0;at<3;at++)this.p[at]+=this.v[at]*Te;let[F,U,H,G]=this.q,[q,V,K]=this.w,it=Te/2,Mt=[F+it*(q*G+V*H-K*U),U+it*(V*G+K*F-q*H),H+it*(K*G+q*U-V*F),G-it*(q*F+V*U+K*H)],Vt=Math.hypot(...Mt);this.q=Mt.map(at=>at/Vt),this.colide()}derrapa(t,e){let n=Math.abs(this.desliza),i=t.mao&&e>5&&(Math.abs(t.dir)>.2||n>.12),s=!t.mao&&this.drift>.3&&e>5&&t.gas>.3&&Math.abs(t.dir)>.2&&n>.2;this.drift=i?Math.min(1,this.drift+Te*6):s?Math.max(.55,this.drift-Te*.8):Math.max(0,this.drift-Te*2)}empinar(t,e){let n=this.empina,i=e>2?t.gas*Oe(1.4-e/20,.35,1):0;if(t.empina&&!this.puxou&&n<.05&&t.gas>.3&&e>2.2&&e<20&&(this.vEmpina=1.6),this.puxou=t.empina?1:0,n<=0&&this.vEmpina<=0)return;let s=9.5*i*(1-.3*n)+(t.empina&&n<.35?3:0),o=9*Math.sin(1-n)+4.5*(1-t.gas)+14*t.freio;if(this.vEmpina+=(s-o-7*this.vEmpina)*Te,this.empina=n+this.vEmpina*Te,this.empina<=0&&(this.vEmpina<-1.5&&(this.batida=Math.max(this.batida,(-this.vEmpina-1.5)*1.5),this.choque=Math.max(this.choque,-this.vEmpina)),this.empina=this.vEmpina=0),this.empina>1.22){this.empina=this.vEmpina=0,this.caiu=1;for(let a=0;a<3;a++)this.v[a]*=.25}}empurra(t,e,n,i,s){let o=this.M,a=this.C,l=[e*s,n*i-t*s,-e*i],c=f=>o[f]*l[0]+o[3+f]*l[1]+o[6+f]*l[2],h=this.rodas.length===2,u=[Oe(c(0)/a.ix*(h?.12:.55),-1.5,1.5),0,Oe(c(2)/a.iz*(h?.1:.4),-1.2,1.2)];for(let f=0;f<3;f++)this.w[f]+=o[f*3]*u[0]+o[f*3+1]*u[1]+o[f*3+2]*u[2]}colide(){let t=this.t,e=this.M,n=this.C,i=n.meiaLarg,s=n.frente-.1,o=n.tras+.1;if(!(t.obstaculo(this.p[0],this.p[2])>4&&!t.perto(t.solidos,this.p[0]+e[2]*1.8,this.p[2]+e[8]*1.8)&&!t.perto(t.solidos,this.p[0],this.p[2])&&!t.perto(t.solidos,this.p[0]-e[2]*1.8,this.p[2]-e[8]*1.8)))for(let[a,l]of[[i,s],[-i,s],[i,0],[-i,0],[i,o],[-i,o],[0,s+.1],[0,o-.1]]){let c=this.p[0]+e[0]*a+e[2]*l,h=this.p[2]+e[6]*a+e[8]*l,u=0,f=0,d=0,p=t.obstaculo(c,h);p<n.folga&&(u=t.obstaculo(c+.6,h)-t.obstaculo(c-.6,h),f=t.obstaculo(c,h+.6)-t.obstaculo(c,h-.6),d=n.folga-p);let x=t.perto(t.solidos,c,h);if(x)for(let U of x){let H=c-U.x,G=h-U.z,q=Math.hypot(H,G);q<U.r+.16&&U.r+.16-q>d&&(u=H,f=G,d=U.r+.16-q)}let g=Math.hypot(u,f);if(d<=0||g<1e-4)continue;u/=g,f/=g,this.p[0]+=u*d*.5,this.p[2]+=f*d*.5;let m=c-this.p[0],v=h-this.p[2],y=this.v[0]+this.w[1]*v,_=this.v[2]-this.w[1]*m,T=y*u+_*f;if(T>=0)continue;let b=n.iy*(this.rodas.length===2?3:1),E=.12+.18*Oe(1-(-T-3)/12,0,1),A=v*u-m*f,M=-(1+E)*T/(1/n.massa+A*A/b);this.v[0]+=u*M/n.massa,this.v[2]+=f*M/n.massa;let S=-f,I=u,R=y*S+_*I,P=v*S-m*I,F=Oe(-R/(1/n.massa+P*P/b),-M*.45,M*.45);this.v[0]+=S*F/n.massa,this.v[2]+=I*F/n.massa,this.w[1]+=(A*M+P*F)/b,this.empurra(m,.45-n.cg,v,u*M+S*F,f*M+I*F),this.batida=Math.max(this.batida,-T),this.choque=Math.max(this.choque,-T)}}},Yl=class{constructor(){this.g=0,this.zera(),this.trechos=[],this.vivo=0,this.trecho=0}limpa(){this.zera(),this.vivo=this.trecho=0}zera(){this.m=0,this.s=0,this.n=0,this.pico=0}amostra(t,e,n){this.g+=(t-this.g)*n/(1+n);let i=t-this.g;if(this.vivo+=(i*i-this.vivo)*Math.min(1,n/.9),this.trecho+=(i*i-this.trecho)*Math.min(1,n*Math.max(e,4)/30),e*3.6<15)return this.zera(),null;if(this.m+=e*n,this.s+=i*i,this.n++,this.pico=Math.max(this.pico,Math.abs(i)),this.m<50)return null;let s={rms:Math.sqrt(this.s/this.n),pico:this.pico};return this.zera(),s}},so=class{constructor(t,e=0){this.pts=Float32Array.from(t,n=>n/20),this.i=0,this.desvio=e}acha(t,e){let n=1e9;for(let i=0;i<this.pts.length;i+=2){let s=Math.hypot(this.pts[i]-t,this.pts[i+1]-e);s<n&&(n=s,this.i=i/2)}return n}ponto(t){let e=this.pts.length/2,n=Math.min(e-2,Math.max(0,Math.floor(t))),i=t-n,s=this.pts,o=s[2*n+2]-s[2*n],a=s[2*n+3]-s[2*n+1],l=Math.hypot(o,a)||1;return[s[2*n]+o*i+a/l*this.desvio,s[2*n+1]+a*i-o/l*this.desvio,Math.atan2(o,a)]}comando(t,e){let n=this.pts.length/2;for(;this.i<n-2&&Math.hypot(this.pts[2*this.i+2]-t.p[0],this.pts[2*this.i+3]-t.p[2])<Math.hypot(this.pts[2*this.i]-t.p[0],this.pts[2*this.i+1]-t.p[2]);)this.i++;let i=Math.max(2,t.vel),[s,o]=this.ponto(this.i+(4+i*.62)/2),l=Math.atan2(s-t.p[0],o-t.p[2])-t.rumo;l=Math.atan2(Math.sin(l),Math.cos(l));let c=Math.hypot(s-t.p[0],o-t.p[2]),h=Math.atan2(2*(t.C.entreA+t.C.entreB)*Math.sin(l),c),u=Rm(t.C,i),f=0;for(let x=6;x<26;x+=4){let g=this.ponto(this.i+x)[2],m=this.ponto(this.i+x+4)[2];f=Math.max(f,Math.abs(Math.atan2(Math.sin(m-g),Math.cos(m-g)))/8)}let d=Math.min(e/3.6,Math.sqrt(2.6/Math.max(f,.002))),p=d-i;return{dir:Oe(h/u,-1,1),gas:Oe(p*.45+.12,0,1),freio:Oe(-p*.25-.1,0,1),mao:0,re:0}}};function sr(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Qt,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Cm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Cm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Cm(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new xe(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function bf(r,t){if(t===qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Zr||t===ya){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Zr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function Pm(r,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new O,new O,new O],s=new O,o=new O,a=new O,l=new O;function c(x){let g=~~(x.x*n),m=~~(x.y*n),v=~~(x.z*n);return`${g},${m},${v}`}let h=r.index?r.toNonIndexed():r,u=h.attributes.position,f={};for(let x=0,g=u.count/3;x<g;x++){let m=3*x,v=i[0].fromBufferAttribute(u,m+0),y=i[1].fromBufferAttribute(u,m+1),_=i[2].fromBufferAttribute(u,m+2);s.subVectors(_,y),o.subVectors(v,y);let T=new O().crossVectors(s,o).normalize();for(let b=0;b<3;b++){let E=i[b],A=c(E);A in f||(f[A]=[]),f[A].push(T)}}let d=new Float32Array(u.count*3),p=new xe(d,3,!1);for(let x=0,g=u.count/3;x<g;x++){let m=3*x,v=i[0].fromBufferAttribute(u,m+0),y=i[1].fromBufferAttribute(u,m+1),_=i[2].fromBufferAttribute(u,m+2);s.subVectors(_,y),o.subVectors(v,y),a.crossVectors(s,o).normalize();for(let T=0;T<3;T++){let b=i[T],E=c(b),A=f[E];l.set(0,0,0);for(let M=0,S=A.length;M<S;M++){let I=A[M];a.dot(I)>e&&l.add(I)}l.normalize(),p.setXYZ(m+T,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}var jl=class extends Ai{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Hf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Gf(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(t);o=$i.resolveURL(c,this.path)}else o=$i.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Wr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Um){try{o[pe.KHR_BINARY_GLTF]=new Wf(t)}catch(u){i&&i(u);return}s=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kf(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:o[u]=new Af;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[u]=new qf(s,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[u]=new Xf;break;case pe.KHR_MESH_QUANTIZATION:o[u]=new Yf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function hM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new It(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new js(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ha(h),c.distance=u;break;case"spot":c=new Ys(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Af=class{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(t,e,n){let i=[];t.color=new It(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],fn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ie))}return Promise.all(i)}},Rf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},Cf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Pt(a,a)}return Promise.all(s)}},Pf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},If=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Lf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ie)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Df=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Nf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(a[0],a[1],a[2],fn),Promise.all(s)}},Uf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ff=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ie)),Promise.all(s)}},Of=class{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Bf=class{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},zf=class{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},kf=class{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Hf=class{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Vf=class{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Gf=class{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ti.TRIANGLES&&c.mode!==ti.TRIANGLE_STRIP&&c.mode!==ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new qt,g=new O,m=new an,v=new O(1,1,1),y=new Nn(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(g,m,v));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];y.instanceColor=new Gn(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Ue.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Um="glTF",Da=12,Im={JSON:1313821514,BIN:5130562},Wf=class{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Um)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Da,s=new DataView(t,Da),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Im.JSON){let c=new Uint8Array(t,Da+o,a);this.content=n.decode(c)}else if(l===Im.BIN){let c=Da+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=$f[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=$f[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=ro[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,fn,f)})})}},Xf=class{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Yf=class{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}},$l=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,x=p-c,g=-2*d+3*f,m=d-f,v=1-g,y=m-f+u;for(let _=0;_!==a;_++){let T=o[x+_+a],b=o[x+_+l]*h,E=o[p+_+a],A=o[p+_]*h;s[_]=v*T+y*b+g*E+m*A}return s}},uM=new an,jf=class extends $l{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return uM.fromArray(s).normalize().toArray(s),s}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lm={9728:Ye,9729:ke,9984:Qc,9985:jr,9986:Js,9987:Wn},Dm={33071:Mi,33648:Lr,10497:on},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$f={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fM={CUBICSPLINE:void 0,LINEAR:zs,STEP:Bs},Tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),r.DefaultMaterial}function rr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Li(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function pM(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function mM(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gM(r){let t,e=r.extensions&&r.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ef(e.attributes):t=r.indices+":"+Ef(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Ef(r.targets[n]);return t}function Ef(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Zf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vM=new qt,Kf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new hM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ca(this.options.manager):this.textureLoader=new gs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return rr(s,a,i),Li(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load($i.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Sf[i.type],a=ro[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xe(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Sf[i.type],c=ro[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=e.cache.get(v);y||(x=new c(a,m*d,i.count*d/h),y=new Br(x,d/h),e.cache.add(v,y)),g=new zr(y,l,f%d/h,p)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),g=new xe(x,l,p);if(i.sparse!==void 0){let m=Sf.SCALAR,v=ro[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,T=new v(o[1],y,i.sparse.count*m),b=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new xe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,A=T.length;E<A;E++){let M=T[E];if(g.setX(M,b[E*l]),l>=2&&g.setY(M,b[E*l+1]),l>=3&&g.setZ(M,b[E*l+2]),l>=4&&g.setW(M,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Lm[f.magFilter]||ke,h.minFilter=Lm[f.minFilter]||Wn,h.wrapS=Dm[f.wrapS]||on,h.wrapT=Dm[f.wrapT]||on,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ye&&h.minFilter!==ke,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(x){let g=new He(x);g.needsUpdate=!0,f(g)}),e.load($i.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Li(u,o),u.userData.mimeType=o.mimeType||xM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[pe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ms,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Le}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[pe.KHR_MATERIALS_UNLIT]){let u=i[pe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new It(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ie)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Se);let h=s.alphaMode||Tf.OPAQUE;if(h===Tf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Tf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==je&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Pt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==je&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==je){let u=s.emissiveFactor;a.emissive=new It().setRGB(u[0],u[1],u[2],fn)}return s.emissiveTexture!==void 0&&o!==je&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ie)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Li(u,s),e.associations.set(u,{materials:t}),s.extensions&&rr(i,u,s),u})}createUniqueName(t){let e=Re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Nm(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=gM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Nm(new Qt,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?dM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,v=c[d];if(g.mode===ti.TRIANGLES||g.mode===ti.TRIANGLE_STRIP||g.mode===ti.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new $o(x,v):new Kt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===ti.TRIANGLE_STRIP?m.geometry=bf(m.geometry,ya):g.mode===ti.TRIANGLE_FAN&&(m.geometry=bf(m.geometry,Zr));else if(g.mode===ti.LINES)m=new Wi(x,v);else if(g.mode===ti.LINE_STRIP)m=new Vs(x,v);else if(g.mode===ti.LINE_LOOP)m=new Ko(x,v);else if(g.mode===ti.POINTS)m=new Gs(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mM(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),Li(m,s),g.extensions&&rr(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&rr(i,u[0],s),u[0];let f=new de;s.extensions&&rr(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Xe($u.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Li(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new qt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Zo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],x=d.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=f.length;y<_;y++){let T=f[y],b=d[y],E=p[y],A=x[y],M=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,b,E,A,M);if(S)for(let I=0;I<S.length;I++)m.push(S[I])}let v=new aa(s,void 0,m);return Li(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new kr:c.length>1?h=new de:c.length===1?h=c[0]:h=new Ue,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Li(h,s),s.extensions&&rr(n,h,s),s.matrix!==void 0){let u=new qt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new de;n.name&&(s.name=i.createUniqueName(n.name)),Li(s,n),n.extensions&&rr(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Mn||f instanceof He)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];bs[s.path]===bs.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(bs[s.path]){case bs.weights:c=Ti;break;case bs.rotation:c=Ei;break;case bs.translation:case bs.scale:c=wi;break;default:n.itemSize===1?c=Ti:c=wi;break}let h=i.interpolation!==void 0?fM[i.interpolation]:zs,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+bs[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Zf(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Ei?jf:$l;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _M(r,t,e){let n=t.attributes,i=new Ke;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=Zf(ro[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Zf(ro[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Je;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Nm(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=$f[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return le.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`),Li(r,t),_M(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?pM(r,t.targets,e):r})}var oo=O,Qi=(r,t,e)=>Math.min(e,Math.max(t,r)),{PI:Jf}=Math,Zl={prata:[11844029,.45],branco:[15921902,0],laranja:[16734730,.1],vermelho:[10686226,.1],preto:[1382170,.3]},ao={carro:{fisica:Mf,arquivo:"carro.json",dz:-.154,olho:[.37,1.17,-.05],capo:[0,1.13,.95],fone:{p:[.02,1.04,.62],r:[-.18,Jf+.22,0]},dist:5.6,alt:1.75,mira:.95,incl:-.07},moto:{fisica:Am,arquivo:"moto.json",dz:.015,olho:[0,1.5,-.2],capo:[0,1.12,.62],fone:{p:[0,1.15,.33],r:[-.75,Jf,0]},dist:4.1,alt:1.75,mira:1,incl:-.3}};function yM(r){let t=document.createElement("canvas");t.width=400,t.height=r?340:130;let e=t.getContext("2d");e.fillStyle="#f4f4f1",e.fillRect(0,0,400,t.height),e.fillStyle="#12398f",e.fillRect(0,0,400,r?60:30),e.fillStyle="#fff",e.textAlign="center",e.font=`700 ${r?40:22}px Overpass, sans-serif`,e.fillText("BH",200,r?45:23),e.fillStyle="#14161a",e.font=`900 ${r?130:92}px Overpass, sans-serif`,r?(e.fillText("TRE",200,185),e.fillText("MOR",200,310)):e.fillText("TREMOR",200,114),e.lineWidth=5,e.strokeStyle="#14161a",e.strokeRect(3,3,394,t.height-6);let n=new mi(t);return n.flipY=!1,n.colorSpace=Ie,n.anisotropy=8,n}function MM(r,t){let e=r.clone();return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCor; uniform float uMetal;`).replace("#include <map_fragment>",`#include <map_fragment>
float tinta=1.-smoothstep(.15,.9,diffuseColor.a); diffuseColor.rgb*=mix(vec3(1.),uCor*1.25,tinta); diffuseColor.a=1.;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor*.55,.16,.42),tinta);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,uMetal,tinta);`)},e.customProgramCacheKey=()=>"lataria",e}var or=new oo(0,.87,-.24),bM=new oo(0,1.36,-.17);function SM(r,t){let e=r.position,n=r.scale.x,i=c=>`vec3(${((c.x-e.x)/n).toFixed(4)},${((c.y-e.y)/n).toFixed(4)},${((c.z-e.z)/n).toFixed(4)})`,s=c=>c.toFixed(4),o=`uniform vec3 uGiro; uniform float uDesce;
float pesoCorpo(vec3 p){ float y=${s(e.y)}+p.y*${s(n)}, z=${s(e.z)}+p.z*${s(n)}; return smoothstep(${s(or.y-.04)},${s(or.y+.32)},y)*(1.-.85*smoothstep(-.03,.07,z)*step(.9,y)); }
vec3 giraCorpo(vec3 q,float w){ float a=uGiro.z*w,c=cos(a),s=sin(a); q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c); a=uGiro.x*w; c=cos(a); s=sin(a); q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c); return q; }
vec3 dobraCorpo(vec3 p){ float w=pesoCorpo(p); return giraCorpo(p-${i(or)},w)+${i(or)}-vec3(0.,uDesce*w,0.); }`,a=(c,h,u)=>(c.onBeforeCompile=f=>{Object.assign(f.uniforms,t),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
`+o).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=dobraCorpo(transformed);`),u&&(f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=giraCorpo(objectNormal,pesoCorpo(position));`))},c.customProgramCacheKey=()=>h,c),l=a(new Gr({depthPacking:Nl}),"piloto-sombra",!1);r.traverse(c=>{c.isMesh&&(c.material=a(c.material.clone(),"piloto",!0),c.customDepthMaterial=l)})}var TM=`varying vec3 vCa; varying vec3 vCaN;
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
  return cor; }`;function EM(){let r=new cn({side:Se,color:16777215,roughness:.3,clearcoat:1,clearcoatRoughness:.05});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCa; varying vec3 vCaN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCa=position; vCaN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+TM).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=pow(pintaCasco(vCa,normalize(vCaN)),vec3(2.2));`)},r.customProgramCacheKey=()=>"casco-flores",r}function wM(){let r=new Le({color:12158051,roughness:.7}),t=(e,n,i,s,o=1,a=1,l=1)=>{let c=new Kt(e,r);return c.position.set(n,i,s),c.scale.set(o,a,l),c.castShadow=!0,c.userData.cabeca=!0,c};return[t(new ia(.088,20,14),0,1.505,-.095,1,1.15,1.08),t(new Sn(.05,.056,.17,14),0,1.4,-.13)]}function AM(){let r=new cn({color:1448737,roughness:.04,clearcoat:1,transparent:!0,opacity:.72,depthWrite:!1});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVi=position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <opaque_fragment>",`float borda=max(max(smoothstep(.33,.37,vVi.y),1.-smoothstep(-.52,-.48,vVi.y)),1.-smoothstep(.06,.14,vVi.z));
outgoingLight=mix(outgoingLight,vec3(.012),borda); diffuseColor.a=mix(diffuseColor.a,1.,borda);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"viseira-fume",r}async function Fm(r,t,e){let n=ao[r],i=n.fisica,s=r==="moto",o=(await new jl().parseAsync(ee(JSON.parse(t).dados,Uint8Array).buffer,"")).scene,a=new de,l=new de,c=new de,h=new de;h.position.set(0,-i.cg,-i.entreB),l.position.set(0,0,i.entreB),c.position.z=n.dz,l.add(c),h.add(l),a.add(h),c.add(o),a.updateMatrixWorld(!0);let u=V=>o.getObjectByName(V),f=V=>new Ke().setFromObject(V).getCenter(new oo),d={uCor:{value:new It},uMetal:{value:0}},p=new Map,x=new cn({color:791059,transparent:!0,opacity:.3,roughness:.04,envMapIntensity:1.1,depthWrite:!1}),g=AM(),m=EM(),v=new Le({map:yM(s),roughness:.5});o.traverse(V=>{if(!V.isMesh)return;let K=V.material,it=K.name;V.castShadow=V.receiveShadow=!0,p.has(K)||p.set(K,/^(Kuzov1|material)$/.test(it)?MM(K,d):/glass/i.test(it)?x:it==="helmet"?m:it==="Material.002"?g:/^Placa/.test(it)?v:K),V.material=p.get(K),V.material===x&&(V.castShadow=!1,V.renderOrder=4)});let y=new oo(0,Math.cos(.45),-Math.sin(.45)),_=new de;s&&(_.position.set(0,.856,.311),c.add(_),_.updateMatrixWorld(!0),_.attach(u("Garfo")));let T=(s?["RodaF","RodaT"]:["RodaFE","RodaFD","RodaTE","RodaTD"]).map((V,K)=>{let it=u(V),Mt=f(it),Vt=new de,at=new de,et=s&&K===0?_:c;return c.worldToLocal(Mt),et===_&&Mt.sub(_.position),Vt.position.copy(Mt),Vt.add(at),et.add(Vt),a.updateMatrixWorld(!0),at.attach(it),{vira:Vt,giro:at,y:Mt.y,r:i.raio}}),b=u("Volante"),E=new de,A=new oo(0,.41,-.91).normalize();b&&(E.position.copy(c.worldToLocal(f(b))),c.add(E),a.updateMatrixWorld(!0),E.attach(b));let M=new de;M.add(new Kt(new bn(.165,.082,.009),new Le({color:789775,roughness:.3})));let S=new Kt(new Kn(.155,.074),new je({map:e,toneMapped:!1}));S.position.z=.0055,M.add(S),M.position.set(...n.fone.p),M.rotation.set(...n.fone.r,"YXZ"),s?(M.position.sub(_.position),_.add(M)):c.add(M);let I=new je({color:16717064,transparent:!0,opacity:0,blending:Jn,depthWrite:!1});for(let[V,K,it,Mt,Vt]of s?[[0,.83,-1.005,.13,.05]]:[[.655,.88,-2.035,.1,.25],[-.655,.88,-2.035,.1,.25]]){let at=new Kt(new Kn(Mt,Vt),I);at.position.set(V,K,it),at.rotation.y=Jf+(V>0?-.35:V<0?.35:0),c.add(at)}let R=u("Piloto"),P=u("Capacete"),F={uGiro:{value:new oo},uDesce:{value:0}},U=new de,H=new de,G={p:0,pv:0,r:0,rv:0,d:0,dv:0,v:0,aL:0};if(s&&R&&P){SM(R,F),U.position.copy(or),o.add(U),H.position.copy(bM).sub(or),U.add(H);for(let V of wM())o.add(V);a.updateMatrixWorld(!0),H.attach(P);for(let V of o.children.filter(K=>K.userData.cabeca))H.attach(V)}let q=(V,K)=>{let it=Math.min(.05,K||0);if(!it)return;let Mt=V.vel;if(G.aL+=(Qi((Mt-G.v)/it,-12,12)-G.aL)*Math.min(1,it*6),G.v=Mt,V.choque>.5){let Y=Math.min(V.choque,12);G.pv+=Y*.35,G.dv+=Y*.05}V.choque=0;let Vt=Qi((Math.abs(Mt)-4)/9,0,1),at=V.deita*(-.35+.5*Vt),et=Qi(-G.aL*.03,-.14,.28)+.05*Vt+V.empina*.45,k=Qi(V.acS,-15,15);for(let Y=0;Y<2;Y++){let nt=it/2;G.pv+=((et-G.p)*45-G.pv*8+k*.3)*nt,G.p=Qi(G.p+G.pv*nt,-.25,.5),G.rv+=((at-G.r)*35-G.rv*7)*nt,G.r=Qi(G.r+G.rv*nt,-.35,.35),G.dv+=(-G.d*110-G.dv*11+k*.5)*nt,G.d=Qi(G.d+G.dv*nt,-.04,.06)}F.uGiro.value.set(G.p,0,G.r),F.uDesce.value=G.d/R.scale.x,U.rotation.set(G.p,0,G.r),U.position.y=or.y-G.d,H.rotation.set(-G.p*.65,0,-(V.deita+G.r)*.45)};return{tipo:r,T:n,C:i,corpo:a,casca:c,deita:l,garfo:_,cor(V){let[K,it]=Zl[V]||Zl.prata;d.uCor.value.set(K),d.uMetal.value=it},quadro(V,K,it){V.rodas.forEach((Mt,Vt)=>{let at=T[Vt];at.vira.position.y=at.y+Qi(Mt.mola,-.1,.08),s||(at.vira.rotation.y=Mt.e>0?V.volante:0),at.giro.rotation.x=Mt.giro}),E.quaternion.setFromAxisAngle(A,-V.volante*5),s&&(_.quaternion.setFromAxisAngle(y,Qi(V.volante*.8,-.3,.3)),l.rotation.z=V.deita,h.rotation.x=-V.empina,R&&q(V,it),P.visible=K==="fora",R&&(R.visible=K!=="capo")),I.opacity=V.cmd.freio>.05||V.cmd.mao?.85:V.farol?.38:0},olho(V,K,it=0){let Mt=V==="dentro"?n.olho:n.capo;return K.set(Mt[0],Mt[1]+it,Mt[2]+n.dz),l.localToWorld(K)}}}var RM=5;var Om={1:[[.46,.2,.11],[.52,.25,.15],[.42,.2,.13]],2:[[.47,.49,.47],[.29,.37,.46],[.58,.54,.44],[.49,.18,.09]],3:[[.71,.68,.57],[.79,.64,.35],[.72,.47,.24],[.39,.55,.58],[.51,.61,.42],[.75,.5,.38],[.74,.74,.71],[.66,.25,.13]],4:[[.71,.63,.47],[.66,.52,.33],[.7,.68,.63],[.58,.39,.25],[.56,.59,.52],[.7,.56,.43]],5:[[.73,.71,.65],[.66,.59,.45],[.54,.35,.21],[.7,.63,.52],[.4,.31,.26],[.57,.6,.63],[.76,.72,.62],[.48,.25,.15]],6:[[.58,.53,.43],[.49,.45,.39],[.66,.59,.43],[.44,.37,.29],[.53,.53,.53],[.68,.65,.58],[.46,.4,.26]],7:[[.16,.23,.31],[.13,.22,.22],[.27,.2,.13]],8:[[.69,.65,.55],[.8,.58,.2],[.39,.52,.59],[.72,.42,.25],[.74,.74,.71],[.52,.59,.39],[.7,.29,.18],[.55,.51,.48]],9:[[.75,.68,.51],[.7,.7,.66],[.67,.5,.26],[.66,.56,.46]]},km=(r,t)=>Om[r][t*Om[r].length|0],CM=(r,t)=>r&&(r[t*3]||r[t*3+1]||r[t*3+2])?[0,1,2].map(e=>(r[t*3+e]/255)**2):null,PM=r=>{let t=Math.floor((r-.5)/3);return[t,(r-t*3)/2]},Ss=r=>r-Math.floor(r),IM=(r,t)=>{let e=Ss(r*123.34),n=Ss(t*456.21),i=e*(e+45.32)+n*(n+45.32);return Ss((e+i)*(n+i))},LM=r=>({x:r[0],z:r[1]}),DM=r=>{for(let t=0;t<=11;t+=.5)if(r(t)<1.9)return Math.max(0,t-.5);return 0},NM=r=>Ss(r*7),UM=(r,t)=>Math.min(r,t-1-r)%2===(t>2?1:0),FM=r=>Math.floor(NM(r)*3.99),Hm={arco:.88/7,cobogo:.975/7},Vm=`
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
  }`,Kl=class{constructor(){this.p=[],this.n=[],this.c=[]}por(t,e,n,i,s,o,a){let l=(h,u,f)=>[t[0]+e[0]*i*h+n[0]*o*f,t[1]+s*u,t[2]+e[1]*i*h+n[1]*o*f],c=(h,u,f,d,p)=>{for(let x of[h,u,f,h,f,d])this.p.push(...x),this.n.push(...p),this.c.push(...a)};c(l(0,0,1),l(1,0,1),l(1,1,1),l(0,1,1),[n[0],0,n[1]]),c(l(0,1,0),l(0,1,1),l(1,1,1),l(1,1,0),[0,1,0]),c(l(0,0,0),l(1,0,0),l(1,0,1),l(0,0,1),[0,-1,0]),c(l(0,0,0),l(0,0,1),l(0,1,1),l(0,1,0),[-e[0],0,-e[1]]),c(l(1,0,0),l(1,1,0),l(1,1,1),l(1,0,1),[e[0],0,e[1]])}malha(t){let e=new Qt;for(let[i,s]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(i,new Wt(s,3));e.computeBoundingSphere();let n=new Kt(e,t);return n.boundingSphere=e.boundingSphere,n.matrixAutoUpdate=!1,n}},OM="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&.'- ",Qf=null;function Bm(){if(Qf)return Qf;let r=document.createElement("canvas"),t=8,e=96;r.width=r.height=t*e;let n=r.getContext("2d"),i={};n.font='800 78px Overpass, "Arial Black", Arial, sans-serif',n.fillStyle="#fff",n.textBaseline="alphabetic",[...OM].forEach((o,a)=>{let l=n.measureText(o).width;n.save(),n.beginPath(),n.rect(a%t*e,(a/t|0)*e,e,e),n.clip(),n.fillText(o,a%t*e+6,(a/t|0)*e+76),n.restore(),i[o]=[a%t/t,1-((a/t|0)+1)/t,Math.min(1,(l+8)/e)]});let s=new mi(r);return s.anisotropy=4,Qf={t:s,L:i,q:1/t}}var zm=[[[.86,.1,.08],[1,1,1]],[[.96,.78,.1],[.62,.04,.04]],[[.06,.2,.52],[1,1,1]],[[.95,.95,.93],[.12,.12,.14]],[[.06,.38,.2],[1,1,1]],[[.1,.1,.11],[.96,.84,.5]],[[.95,.95,.93],[.72,.08,.1]],[[.86,.36,.06],[1,1,1]],[[.36,.1,.34],[1,1,1]],[[.12,.46,.56],[1,1,1]]],BM=(r,t)=>zm[/DROG|FARMA/.test(r)?6:/LANCH|PASTEL|REST|BAR |PIZZ|ACOUG/.test(r)?t<.5?0:1:/OTICA|BANCO|LOTER/.test(r)?2:t*zm.length|0],Jl=class{constructor(t,e){this.T=ee(t.t,Uint8Array),this.k=t.k?ee(t.k,Uint8Array):null,this.w=t.w?ee(t.w,Uint8Array):null,this.leve=e,this.porPredio=new Map;for(let n of t.l){let i=n[0]*1e3+n[1];(this.porPredio.get(i)||this.porPredio.set(i,[]).get(i)).push(n)}this.K=new Map,this.fixo=new Kl}tipo(t){return this.T[t]&15}loja(t){return this.T[t]>>4&1}corReal(t){return CM(this.k,t)}bloco(t,e){let n=Math.floor(t/125)+"_"+Math.floor(e/125);return this.K.get(n)||this.K.set(n,{fixo:this.fixo,fino:new Kl,lp:[],lu:[],lc:[]}).get(n)}parede(t,e,n,i,s,o,a,l,c,h=this.tipo(t),u){let f=Math.hypot(i[0]-n[0],i[1]-n[1]),d=[(i[0]-n[0])/f,(i[1]-n[1])/f],p=[-d[1],d[0]],[x,g]=PM(f);if(x<1)return;let m=this.bloco((n[0]+i[0])/2,(n[1]+i[1])/2),v=(_,T,b=0)=>[n[0]+d[0]*_+p[0]*b,T,n[1]+d[1]*_+p[1]*b],y=[.6,.58,.54];if(this.loja(t)&&c>1.6&&h!==7&&o-s>3.6&&m.fixo.por(v(0,s+3.55),d,p,f,.22,Math.min(1.5,c-.5),h>6?l.map(_=>_*.8):y),h===RM&&x>1&&!this.leve){let _=FM(a),T=Math.floor((o-s+.75)/3),b=_===0?[.34,.46,.48]:_===2?[.16,.16,.17]:l.map(A=>Math.min(1,A*1.06)),E=Math.min(1.15,Math.max(.5,c-.3));for(let A=0;A<x;A++)if(UM(A,x))for(let M=1;M<T;M++){let S=g+A*3+.08,I=s+M*3;m.fino.por(v(S,I-.06),d,p,2.84,.14,E,y),m.fino.por(v(S,I+(_===2?.98:.08),E-.06),d,p,2.84,_===2?.06:1,.06,b);for(let R of[0,2.78])m.fino.por(v(S+R,I+.08),d,p,.06,1,E,b)}}u&&f>25&&this.placa(m,v,d,p,f/2,s+8,u,a,4);for(let[,,_,T]of this.porPredio.get(t*1e3+e)||[])this.placa(m,v,d,p,_/10,s,T,a)}muro(t,e,n,i,s,o){let a=this.w?.[t],l=Math.hypot(n[0]-e[0],n[1]-e[1]),c=[];if(!a||l<4)return c;let h=[(n[0]-e[0])/l,(n[1]-e[1])/l],u=[-h[1],h[0]],f=DM(b=>Math.min(...[.1,.5,.9].map(E=>-i.borda(e[0]+h[0]*l*E+u[0]*b,e[1]+h[1]*l*E+u[1]*b))));if(f<1.2)return c;let d=(b,E=0)=>[e[0]+h[0]*b+u[0]*(f+E),e[1]+h[1]*b+u[1]*(f+E)];for(let b of[.02,.25,.5,.75,.98])if(i.obstaculo(...d(l*b))<.5)return c;let p=Math.max(1,Math.round(l/2.6)),x=l/p,g=p>1?Math.floor(s*13%1*p):-1,m=1.9+.7*Ss(s*29),v=a===1?m:a===3?.75:.18,y=Ss(s*17)<.6?o.map(b=>b*.92):[.5,.48,.43],_=Ss(s*19)<.5?[.07,.07,.08]:[.42,.43,.43],T=this.bloco(...d(l/2));for(let b=0;b<p;b++){let E=d(b*x),A=d((b+.5)*x),M=i.relevo(...A),S=[E[0],M-.4,E[1]];if(c.push({x:A[0],z:A[1],r:.55}),x>1.6&&c.push({...LM(d((b+1)*x)),r:.55}),b===g){let P=[[.07,.07,.08],[.55,.55,.53],[.24,.25,.26],[.22,.12,.07],[.52,.46,.34]][Ss(s*37)*5|0];T.fino.por([E[0],M+.05,E[1]],h,u,x-.1,m+.15,.05,P.map(F=>F*.75));for(let F=0,U=this.leve?3:8;F<U;F++){let H=d(b*x+(x-.1)*(F+.15)/U,.05);T.fino.por([H[0],M+.05,H[1]],h,u,(x-.1)/U*.7,m+.15,.03,P)}continue}if(T.fino.por(S,h,u,x,v+.4,.16,y),a===1)continue;let I=Math.max(m,1.9),R=this.leve?4:9;for(let P=0;P<R;P++){let F=d((b+(P+.5)/R)*x,.05);T.fino.por([F[0],M+v,F[1]],h,u,this.leve?.05:.03,I-v,.03,_)}T.fino.por([d(b*x,.04)[0],M+I-.1,d(b*x,.04)[1]],h,u,x,.05,.05,_)}return c}placa(t,e,n,i,s,o,a,l,c=1,h){let u=IM(l*31+s,a.length+a.charCodeAt(0)),[f,d]=h||BM(a,u),{L:p,q:x}=Bm();f&&t.fino.por(e(s-1.42*c,o+3.05-.39*c),n,i,2.84*c,.78*c,.14,f);let g=[...a].reduce((_,T)=>_+(p[T]||p[" "])[2],0),m=Math.min(.66,2.64/g)*c,v=s-g*m/2,y=o+3.05-m*.5;for(let _ of a){let T=p[_]||p[" "];if(_!==" "){let b=e(v,y,.155),E=e(v+T[2]*m,y,.155),A=[T[0],T[0]+T[2]*x],M=[T[1],T[1]+x];for(let[S,I,R,P]of[[b,0,A[0],M[0]],[E,0,A[1],M[0]],[E,m,A[1],M[1]],[b,0,A[0],M[0]],[E,m,A[1],M[1]],[b,m,A[0],M[1]]])t.lp.push(S[0],S[1]+I,S[2]),t.lu.push(R,P),t.lc.push(...d);t.ln=t.ln||[];for(let S=0;S<6;S++)t.ln.push(i[0],0,i[1])}v+=T[2]*m}}topo(t,e,n,i,s,o,a){let l=0,c=[1,0];for(let g=0;g<e.length;g++){let m=e[g],v=e[(g+1)%e.length],y=Math.hypot(v[0]-m[0],v[1]-m[1]);y>l&&(l=y,c=[(v[0]-m[0])/y,(v[1]-m[1])/y])}let h=Math.min(7,l*.4),u=Math.min(4.5,l*.28),f=[-c[1],c[0]],d=this.bloco(n,i).fixo,p=a.map(g=>g*.92),x=(g,m,v)=>[n-c[0]*g/2-f[0]*m/2,v,i-c[1]*g/2-f[1]*m/2];d.por(x(h,u,s),c,f,h,2.8+o*1.6,u,p),o>.35&&d.por(x(h*.55,u*.8,s+2.8+o*1.6),c,f,h*.55,1.9,u*.8,p)}monta(t){let e=new Le({vertexColors:!0,roughness:.8}),n=new Le({vertexColors:!0,roughness:.6,alphaMap:Bm().t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});if(this.fixo.p.length){let i=this.fixo.malha(e);i.castShadow=i.receiveShadow=!0,t.cena.add(i)}for(let i of this.K.values()){if(i.fino.p.length){let s=i.fino.malha(e);s.castShadow=!this.leve,s.receiveShadow=!0,t.longe(s,110),t.cena.add(s)}if(i.lp.length){let s=new Qt;s.setAttribute("position",new Wt(i.lp,3)),s.setAttribute("normal",new Wt(i.ln,3)),s.setAttribute("uv",new Wt(i.lu,2)),s.setAttribute("color",new Wt(i.lc,3)),s.computeBoundingSphere();let o=new Kt(s,n);o.boundingSphere=s.boundingSphere,o.receiveShadow=!0,o.matrixAutoUpdate=!1,t.longe(o,70),t.cena.add(o)}}this.K.clear()}};var lo={a:[606860.05,779418115e-2],b:[606867.2,77941728e-1],fundo:7.4},Gm=[.045,.045,.05],td=[.8,.58,.07],Na=[.36,.35,.32],Wm=[.06,.055,.05],Ql=[.07,.045,.03],qm=[.66,.66,.63],th=[.03,.035,.04],Ts=[.56,.035,.05],co=[.03,.09,.42],eh=[.74,.62,.07],Xm=[.03,.2,.1],zM=[.3,.36,.46],ar=r=>{let t=Math.sin(r*127.1+3.7)*43758.5453;return t-Math.floor(t)};function Ym(r){let t=r(lo.a),e=r(lo.b),n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[0]-t[0])/n,(e[1]-t[1])/n];return{A:t,d:i,f:[-i[1],i[0]],L:n}}function jm(r){let{A:t,d:e,f:n,L:i}=Ym(r),s=.7,o=lo.fundo,a=(c,h)=>({x:t[0]+e[0]*c+n[0]*h,z:t[1]+e[1]*c+n[1]*h,r:s}),l=[];for(let c=s;c<=i-s+.01;c+=(i-2*s)/10)l.push(a(c,-s),a(c,-o+s));for(let c=s;c<=o-s;c+=1)l.push(a(s,-c),a(i-s,-c));return l}function $m(r,{local:t,rel:e,cara:n}){let{A:i,d:s,f:o,L:a}=Ym(t),l=lo.fundo,c=(R,P)=>[i[0]+s[0]*R+o[0]*P,i[1]+s[1]*R+o[1]*P],h=R=>e(...c(R,.3)),u=h(2.8)+.06,f=Math.min(h(0),h(a),e(...c(0,-l)),e(...c(a,-l)))-.6,d=(R,P,F,U,H,G,q)=>{let[V,K]=c((R+P)/2,(F+U)/2);r.caixa(V,K,H,s,P-R,G,Math.abs(U-F),q)},p=(R,P,F)=>{let[U,H]=c(R,P);return[U,F,H]};d(0,a,-l,-.12,f,u+3.95-f,[.42,.41,.38]);let x=[[1.5,4.15],[6.8,9.05]],g=[[0,1.5],[4.15,6.8],[9.05,a]];for(let[R,P]of g)d(R,P,-.14,.06,f,u+2.15-f,Gm),d(R,P,-.14,.05,u+2.15,1.85,td);for(let[R,P]of x){d(R,P,-.14,.06,f,u-f,Gm),d(R,P,-.14,.05,u+2.85,1.15,td);for(let U=0;U<2.85;U+=.095)d(R,P,-.12,-.06+(U/.095&1)*.018,u+U,.095,U/.095&1?qm:qm.map(H=>H*.82));for(let U of[R,(R+P)/2,P-.05])d(U,U+.05,-.05,.05,u,2.45,th);for(let U of[0,1.1,2.4])d(R,P,-.04,.05,u+U,.05,th);let F=R+(P-R)*.33;d(R,F,-.03,.02,u,2.4,[.05,.05,.055]);for(let U=F;U<P;U+=.13)d(U,U+.022,-.02,.02,u,2.4,th);for(let U=.25;U<2.4;U+=.27)d(F,P,-.02,.03,u+U,.022,th)}d(-.02,a+.02,-.2,.08,u+3.95,.62,td);let m=46,v=u+3.86,y=u+3.34,_=1,T=(a+.5)/m;for(let R=0;R<m;R++){let P=-.25+R*T,F=.75+.4*ar(R),U=[.34*F,.13*F,.075*F],H=U.map(G=>G*.55);for(let G=0;G<4;G++){let q=G/4,V=(G+1)/4,K=(Vt,at,et)=>p(Vt,.05+_*at,v+(y-v)*at+et),it=.85+.3*ar(R*7+G),Mt=U.map(Vt=>Vt*it);r.quad(K(P,V,.02),K(P+T*.5,V,.1),K(P+T*.5,q,.06),K(P,q,0),Mt),r.quad(K(P+T*.5,V,.1),K(P+T,V,.02),K(P+T,q,0),K(P+T*.5,q,.06),H)}}r.quad(p(-.25,.05,v-.06),p(a+.25,.05,v-.06),p(a+.25,1.05,y-.06),p(-.25,1.05,y-.06),Ql),d(-.25,a+.25,1.02,1.1,y-.09,.1,[.5,.5,.48]);for(let R of[.25,1.3,4.35,5.6,6.75,9.25,a-.25]){d(R-.045,R+.045,.05,.14,u+2.2,1.45,Ql);for(let P of[-.04,.04])r.quad(p(R+P,.12,u+2.62),p(R+P,.12,u+2.48),p(R+P,.85,y-.02),p(R+P,.85,y+.12),Ql);r.quad(p(R-.04,.12,u+2.48),p(R+.04,.12,u+2.48),p(R+.04,.85,y-.02),p(R-.04,.85,y-.02),Ql)}let b=u+4.5,E=u+6.95;d(0,.42,-l,.05,u+3.95,E-u-3.95,Na),d(a-.42,a,-l,.05,u+3.95,E-u-3.95,Na),d(0,a,-l,-l+.2,u+3.95,E-u-3.95,Na),d(0,a,-l,.1,E,.42,Na.map(R=>R*.9)),d(5.42,5.7,-.3,.03,b,E-b,Na),d(.42,a-.42,-3.2,-3.1,b,E-b,Wm),d(.42,a-.42,-3.1,-.2,b-.3,.3,Wm);let A=.43,M=.315,S=(R,P,F,U)=>{d(R+.01,R+A-.012,F-.34,F,b+P*M,M-.014,U);let[H,G,q]=[R+.13,R+A-.13,b+P*M+M*.62];r.quad(p(H,F+.004,q),p(G,F+.004,q),p(G,F+.004,q+.055),p(H,F+.004,q+.055),U.map(V=>V*.2));for(let V of[.08,M-.06])r.quad(p(R+.02,F+.003,b+P*M+V),p(R+A-.03,F+.003,b+P*M+V),p(R+A-.03,F+.003,b+P*M+V+.02),p(R+.02,F+.003,b+P*M+V+.02),U.map(K=>K*.6))};[[Ts,5],[co,5],[eh,5],[co,5],[Ts,3],[Ts,2],[Xm,5],[Ts,2],[Ts,2],[eh,7],[co,4]].forEach(([R,P],F)=>{for(let U=0;U<P;U++)S(.52+F*A,U,-.12-.12*ar(F),F>3&&U<2?Ts:ar(F*13+U)<.68?R:[eh,co,Ts][ar(F+U*5)*3|0])});for(let R=0;R<11;R++)for(let P=0;P<(R>9?3:7);P++){let F=ar(R*31+P*7.3);S(5.78+R*A,P,-.1-.08*ar(R+50),R<2?F<.5?zM:co:F<.33?Ts:F<.66?co:F<.95?eh:Xm)}if(n){let R=(F,U,H=0)=>p(F,.08+H-.14,U),P=c(a/2,0);n.placa(n.bloco(...P),R,s,o,a/2,u+4.26-3.05,"MERCEARIA MANHUMIRIM",.5,2.9,[null,[.03,.03,.03]])}}var Di=[.5,.48,.43],xi=[.58,.56,.51],nd=[.1,.1,.1],Zm=[.1,.26,.05],ei=[.7,.7,.68],mn=(r,t)=>r.map(e=>e*t),Ua={p:[607721,7803024],a:110,b:139,eixo:[.124,.992],e:2},ih={p:[607553,7803463],a:74,b:74,eixo:[0,1],e:2},sh={p:[603202,7795960],a:100,b:119,eixo:[.553,.833],e:3.4};function nh({p:r,a:t,b:e,eixo:[n,i],e:s},o,a=0){let l=Math.cos(o),c=Math.sin(o),h=d=>Math.sign(d)*Math.abs(d)**(2/s),u=h(l)*(t+a),f=h(c)*(e+a);return[r[0]+i*u+n*f,r[1]-n*u+i*f]}function Jm({p:r,a:t,b:e,eixo:[n,i],e:s},o,a,l=0){let c=o-r[0],h=a-r[1],u=c*i-h*n,f=c*n+h*i;return Math.abs(u/(t+l))**s+Math.abs(f/(e+l))**s<1}function Qm(r,t){let e=[],n=null;for(let i=0;i<3e3;i++){let s=nh(r,i/3e3*2*Math.PI,-2);if(n&&Math.hypot(s[0]-n[0],s[1]-n[1])<4.5)continue;n=s;let[o,a]=t(s);e.push({x:o,z:a,r:3})}return e}function Fe(r,t,e,n,i,s,o,a,l){for(let c=0;c<n;c++){let h=c/n*2*Math.PI,u=(c+1)/n*2*Math.PI,f=(d,p,x)=>{let[g,m]=e(nh(t,d,p));return[g,x,m]};r.quad(f(h,i,s),f(u,i,s),f(u,o,a),f(h,o,a),typeof l=="function"?l(c):l)}}function id(r,t,e,n,i,s,o){let a=e(nh(t,n,0)),l=e(nh(t,n,1)),c=Math.hypot(l[0]-a[0],l[1]-a[1]),h=[(l[0]-a[0])/c,(l[1]-a[1])/c],u=[-h[1]*s/2,h[0]*s/2],f=([p,x],g)=>[a[0]+h[0]*p+u[0]*g,x,a[1]+h[1]*p+u[1]*g],d=i.length;for(let p=1;p<d-1;p++)r.tri(f(i[0],1),f(i[p],1),f(i[p+1],1),o),r.tri(f(i[0],-1),f(i[p+1],-1),f(i[p],-1),o);for(let p=0;p<d;p++){let x=i[p],g=i[(p+1)%d];r.quad(f(x,1),f(x,-1),f(g,-1),f(g,1),mn(o,.85))}}function t0(r,t,e,n){let{p:i,eixo:[s,o]}=t,a=(c,h,u=0)=>{let[f,d]=e([i[0]+o*c+s*h,i[1]-s*c+o*h]);return[f,n+u,d]},l=(c,h,u,f,d,p)=>r.quad(a(c,u,d),a(h,u,d),a(h,f,d),a(c,f,d),p);l(-42,42,-60,60,0,mn(Zm,.8));for(let c=0;c<14;c++)l(-34,34,-52.5+c*7.5,-45+c*7.5,.05,mn(Zm,c&1?1:1.25));for(let[c,h,u,f]of[[-34,34,-52.5,-52.3],[-34,34,52.3,52.5],[-34,34,-.1,.1],[-34,-33.8,-52.5,52.5],[33.8,34,-52.5,52.5],[-20,20,-36.1,-35.9],[-20,20,35.9,36.1]])l(c,h,u,f,.1,ei)}function e0(r,{local:t,chao:e,leve:n}){let i=Ua,s=88,o=e,a=o+28;Fe(r,i,t,s,-5,o-8,-5,o+10,nd),Fe(r,i,t,s,-.5,o+9,1.2,o+21,c=>mn(xi,.92+.08*(c*7%5)/4)),Fe(r,i,t,s,-5,o+10,-.5,o+9,mn(Di,.6));for(let c=0;c<s;c++)id(r,i,t,c/s*2*Math.PI,[[-5,o-2],[-.2,o-2],[4.2,a],[-13,o+21.5],[-5,o+17]],.9,xi);Fe(r,i,t,s,1.2,o+21,-13,o+22,Di),Fe(r,i,t,s,-13,o+22,-42,o+24.5,ei),Fe(r,i,t,s,-42,o+23.6,-13,o+21.2,mn(Di,.8)),Fe(r,i,t,s,-42,o+23.6,-42,o+24.5,xi);let l=n?3:8;for(let c=0;c<l;c++)Fe(r,i,t,s,-14-40*c/l,o+16-18*c/l,-14-40*(c+1)/l,o+16-18*(c+1)/l,h=>h%11?mn([.34,.36,.4],c&1?1:.8):Di);t0(r,i,t,o-2.4)}function n0(r,t,e,n,i){for(let s=0;s<t.length;s++){let o=t[s],a=t[(s+1)%t.length];r.quad([o[0],e,o[1]],[a[0],e,a[1]],[a[0],n+1.1,a[1]],[o[0],n+1.1,o[1]],mn(Di,.9))}i(t,n,mn(xi,.8))}function i0(r,{local:t,chao:e}){let n=ih,i=60,s=e;Fe(r,n,t,i,-9,s-8,-9,s+9,nd),Fe(r,n,t,i,-9,s+9,0,s+12,mn(Di,.7)),Fe(r,n,t,i,0,s+12,1,s+19,o=>mn(Di,o&1?1:.93));for(let o=0;o<i;o+=2)id(r,n,t,o/i*2*Math.PI,[[-11,s-8],[-8,s-8],[1.6,s+12],[1.6,s+20.5],[-6,s+20.5],[-4,s+11]],1.5,mn(Di,.95));for(let o=0;o<6;o++){let a=c=>1-75*c,l=c=>s+19+9*(1-(1-c)**2);Fe(r,n,t,i,a(o/6),l(o/6),a((o+1)/6),l((o+1)/6),c=>mn([.62,.63,.63],c+o&1?1:.96))}}function s0(r,{local:t,chao:e,leve:n}){let i=sh,s=96,o=e,a=[.045,.047,.05];Fe(r,i,t,s,-6,o-16,-6,o+6,mn(Di,.8)),Fe(r,i,t,s,-6,o+6,0,o+7,nd);for(let[l,c]of[[7,17],[18,28],[29,37]])Fe(r,i,t,s,0,o+l,.6,o+c,a),Fe(r,i,t,s,1.4,o+c,1.4,o+c+1,ei),Fe(r,i,t,s,.4,o+c,1.4,o+c,xi),Fe(r,i,t,s,1.4,o+c+1,.4,o+c+1,xi);for(let l=0;l<s;l+=n?2:1)id(r,i,t,(l+.5)/s*2*Math.PI,[[.4,o+7],[1.5,o+7],[2.1,o+37],[.4,o+37]],.35,l%3?[.42,.43,.45]:ei);Fe(r,i,t,s,1.4,o+38,-20,o+42,ei),Fe(r,i,t,s,-20,o+42,-50,o+40,l=>mn(ei,l&1?1:.94)),Fe(r,i,t,s,-50,o+39,-4,o+37,mn(Di,.5)),Fe(r,i,t,s,-50,o+39,-50,o+40,xi);for(let[l,c,h,u]of[[-8,31,-28,17],[-22,15,-56,1]])Fe(r,i,t,s,l,o+c,h,o+u,f=>mn(f%8?[.09,.09,.1]:[.5,.5,.5],1));t0(r,i,t,o+.4)}var ed={fundo:[606896.6,7803860],frente:[606908,7803879],torre:[606911.4,78038852e-1]},kM=[.1,.24,.52],HM=[.5,.64,.72],Km=[.2,.11,.06];function r0(r,{local:t,y:e}){let n=t(ed.fundo),i=t(ed.frente),s=Math.hypot(i[0]-n[0],i[1]-n[1]),o=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-o[1],o[0]],l=(v,y,_)=>[n[0]+o[0]*v+a[0]*y,e+_,n[1]+o[1]*v+a[1]*y],c=18,h=(v,y,_,T,b,E,A,M)=>{for(let S=0;S<c;S++){let I=(F,U,H,G)=>l(U,_+(F-.5)*H,G*(1-(2*F-1)**2)),R=S/c,P=(S+1)/c;r.quad(I(R,v,T,b),I(R,y,E,A),I(P,y,E,A),I(P,v,T,b),M)}},u=(v,y,_,T,b,E=8)=>{for(let A=0;A<c;A++){let M=A/c,S=(A+1)/c,I=R=>T*(1-(2*R-1)**2);for(let R=0;R<E;R++)r.quad(l(v,y+(M-.5)*_,I(M)*R/E),l(v,y+(S-.5)*_,I(S)*R/E),l(v,y+(S-.5)*_,I(S)*(R+1)/E),l(v,y+(M-.5)*_,I(M)*(R+1)/E),b(A,R))}};h(2,s,0,11,9.4,14.5,8.2,HM),h(-4,4.5,0,9.6,9.6,9.6,9.6,ei);for(let[v,y,_]of[[-7.1,4.8,5.2],[-10.9,3.6,4],[7.1,4.8,5.2],[10.9,3.6,4]])h(-4,4,v,y,_,y,_,ei);let f=(v,y)=>{let _=Math.sin(v*12.9+y*78.2)*43758.5,T=_-Math.floor(_);return T<.38?kM:T<.6?[.3,.45,.68]:[.74,.8,.84]};for(let[v,y,_]of[[0,9.4,9.4],[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(-3.6,v,y,_,f,14);for(let[v,y,_]of[[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(3.7,v,y,_,()=>ei,1);u(s-1,0,14.1,7.9,(v,y)=>y>3?v&1?Km:[.34,.21,.12]:[.06,.08,.1]);let d=t(ed.torre),p=l(s+3.2,0,0),x=[d[0]-p[0],d[1]-p[2]],g=Math.hypot(...x),m=[x[0]/g,x[1]/g];r.caixa((p[0]+d[0])/2,(p[2]+d[1])/2,e+3.1,m,g+3,.22,5.2,ei),r.caixa(p[0],p[2],e+3.1,a,13,.22,5,ei);for(let v of[-6,6]){let y=l(s+5,v,0);r.tronco(y[0],y[2],e,3.1,.09,.09,6,xi)}for(let v=0;v<4;v++){let y=Math.PI/4+v*Math.PI/2,_=y+Math.PI/2,T=(b,E,A)=>[d[0]+Math.cos(b)*E,e+A,d[1]+Math.sin(b)*E];for(let b=0;b<9;b++){let E=(b+.25)/9,A=(b+.75)/9,M=(S,I,R)=>S.map((P,F)=>P+(I[F]-P)*R);r.quad(M(T(y,1.2,0),T(_,1.2,0),E),M(T(y,1.2,0),T(_,1.2,0),A),M(T(y,2.3,16),T(_,2.3,16),A),M(T(y,2.3,16),T(_,2.3,16),E),Km)}}r.caixa(d[0],d[1],e+16,o,3.3,.3,3.3,ei),r.caixa(d[0],d[1],e,o,1.7,.4,1.7,xi),r.caixa(d[0],d[1],e+16.3,o,.1,2,.1,xi),r.caixa(d[0],d[1],e+17.5,o,.9,.1,.1,xi)}var rh=609e3,oh=7797500,gn=(r,t)=>[r[0]-rh-t.x,oh-r[1]-t.z],sd=[.8,.72,.56],ho=[.56,.54,.51],o0=[.42,.17,.1],cr=[.2,.21,.23],ts=[.07,.08,.1],uo=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i){let s=e.map((c,h)=>c-t[h]),o=n.map((c,h)=>c-t[h]),a=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],l=Math.hypot(...a)||1;for(let c of[t,e,n])this.p.push(...c),this.n.push(a[0]/l,a[1]/l,a[2]/l),this.c.push(...i)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(t,n,i,s)}tronco(t,e,n,i,s,o,a,l,c=0){let h=(u,f,d)=>[t+Math.cos(c+f/a*2*Math.PI)*u,d,e+Math.sin(c+f/a*2*Math.PI)*u];for(let u=0;u<a;u++)this.quad(h(s,u+1,n),h(s,u,n),h(o,u,n+i),h(o,u+1,n+i),l),this.tri([t,n+i,e],h(o,u+1,n+i),h(o,u,n+i),l)}caixa(t,e,n,i,s,o,a,l){let c=[-i[1],i[0]],h=(f,d,p)=>[t+i[0]*s*f+c[0]*a*p,n+o*d,e+i[1]*s*f+c[1]*a*p],u=.5;this.quad(h(-u,0,u),h(u,0,u),h(u,1,u),h(-u,1,u),l),this.quad(h(u,0,-u),h(-u,0,-u),h(-u,1,-u),h(u,1,-u),l),this.quad(h(u,0,u),h(u,0,-u),h(u,1,-u),h(u,1,u),l),this.quad(h(-u,0,-u),h(-u,0,u),h(-u,1,u),h(-u,1,-u),l),this.quad(h(-u,1,u),h(u,1,u),h(u,1,-u),h(-u,1,-u),l),this.quad(h(-u,0,-u),h(u,0,-u),h(u,0,u),h(-u,0,u),l)}telhado(t,e,n,i,s,o,a,l,c){let h=[-i[1],i[0]],u=(d,p,x)=>[t+i[0]*s*d+h[0]*o*p,x,e+i[1]*s*d+h[1]*o*p],f=.5;this.quad(u(-f,f,n),u(f,f,n),u(f,0,n+a),u(-f,0,n+a),l),this.quad(u(f,-f,n),u(-f,-f,n),u(-f,0,n+a),u(f,0,n+a),l);for(let d of[-f,f])this.tri(u(d,-f,n),u(d,f,n),u(d,0,n+a),c)}anel(t,e,n,i,s){let o=t.length,a=t.map((c,h)=>{let u=t[(h+1)%o],f=Math.hypot(u[0]-c[0],u[1]-c[1])||1;return[-(u[1]-c[1])/f,(u[0]-c[0])/f]}),l=t.map((c,h)=>{let u=a[(h+o-1)%o],f=a[h],d=[u[0]+f[0],u[1]+f[1]],p=Math.hypot(...d)||1,x=e/Math.max(.55,(d[0]*f[0]+d[1]*f[1])/p)/p;return[c[0]+d[0]*x,c[1]+d[1]*x]});for(let c=0;c<o;c++){let h=(c+1)%o,[u,f,d,p]=[l[c],l[h],t[h],t[c]];this.quad([u[0],n,u[1]],[f[0],n,f[1]],[f[0],n+i,f[1]],[u[0],n+i,u[1]],s),this.quad([u[0],n+i,u[1]],[f[0],n+i,f[1]],[d[0],n+i,d[1]],[p[0],n+i,p[1]],s),this.quad([f[0],n,f[1]],[u[0],n,u[1]],[p[0],n,p[1]],[d[0],n,d[1]],s)}}malha(t){let e=new Qt;for(let[i,s]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(i,new Wt(s,3));let n=new Kt(e,t);return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,n}},VM=r=>r.map((t,e)=>{let n=r[(e+1)%r.length],i=Math.hypot(n[0]-t[0],n[1]-t[1]),s=[(n[0]-t[0])/i,(n[1]-t[1])/i];return[t,i,s,[-s[1],s[0]]]}),a0=245-.001,GM=[{nome:"Mineir\xE3o",p:Ua.p,some:!0,quem:(r,t)=>Math.abs(r.length-64)<1,faz(r,{D:t,leve:e}){e0(r,{local:n=>gn(n,t),chao:a0-t.y,leve:e})}},{nome:"Mineir\xE3o (anel de dentro)",p:Ua.p,some:!0,quem:r=>Math.abs(r.length-59)<1,faz(){}},{nome:"Esplanada do Mineir\xE3o",p:[607850,7803e3],some:!0,faz(r,{P:t,D:e,b:n}){n0(r,t,n-14,a0-e.y,(i,s,o)=>{let a=i.map(l=>new Pt(...l));for(let l of Xs.triangulateShape(a,[])){let c=l.map(u=>[i[u][0],s,i[u][1]]),h=(c[1][2]-c[0][2])*(c[2][0]-c[0][0])-(c[1][0]-c[0][0])*(c[2][2]-c[0][2])>0;r.tri(c[0],h?c[1]:c[2],h?c[2]:c[1],o)}})}},{nome:"Igrejinha da Pampulha",p:[606897,7803861],some:!0,faz(r,{D:t,rel:e}){r0(r,{local:n=>gn(n,t),y:e(...gn([606902,7803868],t))})}},{nome:"Igrejinha da Pampulha (marquise)",p:[606902,78038835e-1],some:!0,faz(){}},{nome:"Mercearia Manhumirim",p:[606867,77941756e-1],some:!0,faz(r,{D:t,rel:e,cara:n}){$m(r,{local:i=>gn(i,t),rel:e,cara:n})}},{nome:"Edif\xEDcio Niemeyer",p:[611210,7795615],tipo:7,tinta:[.3,.29,.27],sorte:.5,faz(r,{P:t,b:e,h:n,leve:i}){let s=i?2.1:1.05;for(let o=e+5;o<e+n-.3;o+=s)r.anel(t,.95,o,.34,[.8,.78,.72]);r.anel(t,1.15,e+n-.2,.6,[.8,.78,.72])}},{nome:"Edif\xEDcio Acaiaca",p:[611212,7796968],tipo:6,tinta:[.7,.6,.45],faz(r,{P:t,b:e,h:n}){let i=[.76,.66,.5],s=null,o=-9;for(let u of VM(t)){let[f,d,p,x]=u;for(let m=.3;m<d;m+=3)r.caixa(f[0]+p[0]*m+x[0]*.2,f[1]+p[1]*m+x[1]*.2,e+6.5,p,.55,n-5.2,.5,i);let g=(x[0]*.74-x[1]*.67)*Math.min(d,12);g>o&&(o=g,s=u)}r.anel(t,.6,e+5.9,.6,i),r.anel(t,.5,e+n*.8,.5,i),r.anel(t,.5,e+n-.3,1.1,i);let[a,l,c,h]=s;for(let u of[.2,.8]){let f=(p,x,g,m,v)=>r.caixa(a[0]+c[0]*l*u+h[0]*(.4+m/2),a[1]+c[1]*l*u+h[1]*(.4+m/2),e+p,c,x,g,m,v),d=[.62,.5,.36];f(7.4,1.5,1.1,.8,d),f(8.4,2.1,3,1.2,d),f(9.5,.5,1,1.7,d),f(11.2,2.7,.6,1.3,i),[-1.1,-.55,0,.55,1.1].forEach((p,x)=>r.caixa(a[0]+c[0]*(l*u+p)+h[0]*.9,a[1]+c[1]*(l*u+p)+h[1]*.9,e+11.8,c,.42,2+.5*(2-Math.abs(x-2)),.9,i))}}},{nome:"Igreja S\xE3o Jos\xE9",p:[611090,7796857],some:!0,faz(r,{D:t,b:e}){let n=gn([611069.9,77968611e-1],t),i=gn([611107.3,77968514e-1],t),s=Math.hypot(i[0]-n[0],i[1]-n[1]),o=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-o[1],o[0]],l=(p,x=0)=>[n[0]+o[0]*p+a[0]*x,n[1]+o[1]*p+a[1]*x],c=[.74,.56,.36],h=[.5,.2,.12],u=e-1,f=(p,x,g,m,v,y,_)=>r.caixa(...l(p,x),g,o,m,v,y,_);f(s/2-2,0,u,s-4,14.5,12,c),r.telhado(...l(s/2-2),u+14.5,o,s-3.4,13,7,o0,c);for(let p of[1,-1]){f(s/2-2,p*8.2,u,s-8,8.5,5,c),f(s/2-2,p*8.4,u+8.5,s-7.6,.5,5.6,h);for(let x=5;x<s-7;x+=4.2)f(x,p*10.75,u+2.6,1.3,3.6,.12,ts),f(x,p*10.8,u+6.2,1.7,.35,.2,h),f(x+2.1,p*10.9,u,.7,9,.8,c),f(x,p*6.05,u+10,1.2,2.6,.12,ts)}f(10,0,u,9,14.5,23,c),r.telhado(...l(10),u+14.5,a,23.6,9.6,6,o0,c);let d=s-1.5;f(d,0,u,7.4,27,7.4,c);for(let p of[9,14.5,20.5,26.6])f(d,0,u+p,8,.55,8,h);for(let p of[1,-1])f(d-.5,p*6.2,u,5.6,12.5,5,c),r.tronco(...l(d-.5,p*6.2),u+12.5,6,3.4,.1,4,cr,Math.atan2(o[1],o[0])+Math.PI/4),f(d+2.4,p*6.2,u+3,.14,4,1.3,ts);f(d+3.74,0,u+1,.14,5.2,3,[.22,.12,.07]),f(d+3.8,0,u+6.2,.2,.5,3.8,h);for(let[p,x]of[[0,2.4]])f(d+3.74,p,u+10.3,.14,3.2,x,ts);for(let[p,x,g]of[[3.74,0,0],[-3.74,0,0],[0,3.74,1],[0,-3.74,1]])for(let m of[-1.3,1.3])g?f(d+m,x,u+21.8,1.1,4,.14,ts):f(d+p,m,u+21.8,.14,4,1.1,ts);for(let p of[1,-1])for(let x of[1,-1])r.tronco(...l(d+p*3.3,x*3.3),u+27.1,5,.8,.05,4,c,.4);r.tronco(...l(d),u+27.1,17,3.7,.08,8,cr,Math.atan2(o[1],o[0])+Math.PI/8),f(d,0,u+44,.12,2,.12,ho),f(d,0,u+45.1,.12,.14,1.1,ho)}},{nome:"Pal\xE1cio da Liberdade",p:[611093,7795505],tipo:9,tinta:[.8,.7,.52],sorte:"arco",pe:1.75,faz(r,{P:t,D:e,b:n,h:i}){for(let[l,c]of[[.02,.5],[.25,.4],[.5,.4],[.985,.9]])r.anel(t,c*.8,n+i*l,c,[.86,.8,.68]);for(let l of[[611080.5,77955233e-1],[611109.5,77955158e-1]]){let[c,h]=gn(l,e);r.tronco(c,h,n+i,1,3.9,3.7,14,sd),r.tronco(c,h,n+i+1,2.4,3.6,1.6,14,cr),r.tronco(c,h,n+i+3.4,1.8,1,.1,10,cr)}let[s,o]=gn([611095.5,7795522],e),a=[.967,.255];r.caixa(s,o,n+i,a,14,2.4,6,sd),r.tronco(s,o,n+i+2.4,3.6,6.6,4,4,cr,Math.atan2(a[1],a[0])+Math.PI/4),r.caixa(s,o,n+i+6,a,.12,6,.12,ho)}},{nome:"Esta\xE7\xE3o Central (Museu de Artes e Of\xEDcios)",p:[611650,7797400],tipo:9,tinta:[.78,.56,.24],sorte:"arco",pe:1.75,faz(r,{P:t,D:e,b:n,h:i}){let s=[.86,.82,.72];for(let[u,f]of[[.45,.4],[.96,.8]])r.anel(t,f*.7,n+i*u,f,s);let[o,a]=gn([611649,77974065e-1],e),l=[.24,-.97],c=[.78,.56,.24];r.caixa(o,a,n,l,11,i+4,10,c),r.caixa(o,a,n+i+4,l,11.8,.7,10.8,s),r.caixa(o,a,n+i+4.7,l,6.4,9.5,6.4,c),r.caixa(o,a,n+i+14.2,l,7.4,.7,7.4,s);let h=[-l[1],l[0]];for(let[u,f]of[[l,h],[h,l],[[-l[0],-l[1]],h],[[-h[0],-h[1]],l]])r.caixa(o+u[0]*3.26,a+u[1]*3.26,n+i+9.4,f,3.2,3.2,.16,[.9,.88,.82]),r.caixa(o+u[0]*3.36,a+u[1]*3.36,n+i+11,f,.16,1.3,.1,ts),r.caixa(o+u[0]*3.36+f[0]*.4,a+u[1]*3.36+f[1]*.4,n+i+10.95,f,.9,.16,.1,ts),r.caixa(o+u[0]*3.22,a+u[1]*3.22,n+i+5.4,f,1.6,3.2,.1,ts);r.tronco(o,a,n+i+14.9,2.6,3.4,2.5,12,cr),r.tronco(o,a,n+i+17.5,1.6,2.5,.7,12,cr),r.tronco(o,a,n+i+19.1,3,.5,.25,8,[.3,.42,.36])}},{nome:"Mercado Central",p:[610609,7796740],tipo:8,tinta:[.6,.34,.22],sorte:"cobogo",letreiro:"MERCADO CENTRAL",faz(r,{P:t,b:e,h:n}){r.anel(t,.5,e+n-.4,1,[.62,.6,.56]),r.anel(t,.4,e+4,.5,[.62,.6,.56])}},{nome:"Centro Cultural Banco do Brasil",p:[611221,7795679],tipo:9,tinta:[.66,.48,.3],sorte:"arco",pe:1.75,faz(r,{P:t,b:e,h:n}){for(let[i,s]of[[.2,.5],[.8,.5],[.985,1]])r.anel(t,s*.7,e+n*i,s,sd)}}],WM=(r,t,e)=>{let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++)r[i][1]>e!=r[s][1]>e&&t<(r[s][0]-r[i][0])*(e-r[i][1])/(r[s][1]-r[i][1])+r[i][0]&&(n=!n);return n},c0=(r,t)=>GM.find(e=>{let[n,i]=gn(e.p,t);return Math.abs(n-r[0][0])<320&&Math.abs(i-r[0][1])<320&&WM(r,n,i)&&(!e.quem||e.quem(r,t))}),xn={a:[611117,77955995e-1],b:[611165,77957815e-1],meia:12},qM=(r,t,e=xn.meia)=>{let n=xn.b[0]-xn.a[0],i=xn.b[1]-xn.a[1],s=Math.hypot(n,i),o=((r-xn.a[0])*n+(t-xn.a[1])*i)/s,a=((r-xn.a[0])*-i+(t-xn.a[1])*n)/s;return o>-4&&o<s+4&&Math.abs(a)<e},ah=(r,t)=>qM(r+rh,oh-t)||[Ua,ih,sh].some(e=>Jm(e,r+rh,oh-t,6));function XM(){let r=new uo,t=15;r.tronco(0,0,0,1.2,.4,.32,8,[.3,.28,.24]),r.tronco(0,0,1.2,t-3,.34,.22,8,[.36,.34,.3]),r.tronco(0,0,t-1.8,1.9,.24,.16,8,[.16,.3,.08]);for(let n=0;n<22;n++){let i=n*2.4,s=Math.cos(i),o=Math.sin(i),a=-.2+1.9*n/21,l=6,c=null;for(let h=0;h<=l;h++){let u=h/l,f=(3.2+.5*(n%3))*Math.sin(u*1.35)*(1.25-.22*a),d=t+a*3.4*u-4.2*u*u,p=.42*Math.sin(Math.PI*Math.min(1,u*.9+.1))+.03,x=[[s*f-o*p,d-.8*p,o*f+s*p],[s*f,d,o*f],[s*f+o*p,d-.8*p,o*f-s*p]];if(c){let g=[.045+.05*u,.12+.06*u,.022];r.quad(c[0],c[1],x[1],x[0],g),r.quad(c[1],c[2],x[2],x[1],g)}c=x}}return r.malha().geometry}function l0(r){let t=r.desl,{lx:e,lz:n}=r.d,i=d=>{let[p,x]=gn(d,t);return Math.abs(p)<=e/2&&Math.abs(x)<=n/2?[p,x]:null},s=new uo,o=[],a=(d,p)=>r.t.relevo(d,p);i(lo.b)&&o.push(...jm(d=>gn(d,t)));for(let[d,p,x]of[[ih,i0,224],[sh,s0,328]])i(d.p)&&(p(s,{local:g=>gn(g,t),chao:x-t.y,leve:r.leve}),o.push(...Qm(d,g=>gn(g,t))));let l=i([611087,77971195e-1]);if(l){let[d,p]=l,x=[.74,.67],g=a(d,p),m=Math.atan2(x[1],x[0])+Math.PI/4;[[5.4,.3],[4.4,.3],[3.4,.35]].reduce((v,[y,_])=>(s.caixa(d,p,v,x,y,_,y,ho),v+_),g-.1),s.caixa(d,p,g+.85,x,2.3,2.3,2.3,[.6,.58,.55]),s.caixa(d,p,g+3.15,x,2.7,.3,2.7,ho),s.tronco(d,p,g+3.45,9.1,1.06,.68,4,[.66,.64,.6],m),s.tronco(d,p,g+12.55,1.1,.68,.02,4,[.66,.64,.6],m);for(let v of[1,-1])for(let y of[1,-1])s.caixa(d+x[0]*v*2.4-x[1]*y*2.4,p+x[1]*v*2.4+x[0]*y*2.4,g,x,.3,1.1,.3,ho);o.push({x:d,z:p,r:2.6})}{let d=r.viad,p=gn([611472.84,77969999e-1],t),x=gn([611519.78,779702659e-2],t),g=(v,y)=>d?.todos(v+t.x,y+t.z)[0],m=i([611472.84,77969999e-1])&&g(...p);if(m){let T=F=>{let U=p[0]+(x[0]-p[0])*F/54,H=p[1]+(x[1]-p[1])*F/54;return[U,H,(g(U,H)||m).h-t.y]},b=[.6,.58,.54],E=26,A=T(0),M=T(54),S=Math.hypot(M[0]-A[0],M[1]-A[1]),I=[(M[0]-A[0])/S,(M[1]-A[1])/S],R=[-I[1],I[0]],P=F=>11*(1-(2*F-1)**2)-.8;for(let F of[1,-1]){let U=F*6.75,H=null;for(let G=0;G<=E;G++){let q=G/E,V=T(0+54*q),K=V[0]+R[0]*U,it=V[1]+R[1]*U,Mt=V[2]+P(q),Vt=[[K-R[0]*.4,Mt,it-R[1]*.4],[K+R[0]*.4,Mt,it+R[1]*.4],[K+R[0]*.4,Mt+1.15,it+R[1]*.4],[K-R[0]*.4,Mt+1.15,it-R[1]*.4]];if(H)for(let at=0;at<4;at++)s.quad(H[at],H[(at+1)%4],Vt[(at+1)%4],Vt[at],b);H=Vt,G%2===0&&P(q)>1&&s.caixa(K,it,V[2],I,.34,P(q)+.2,.34,b)}}for(let F of[.34,.5,.66]){let U=T(0+54*F);s.caixa(U[0],U[1],U[2]+P(F)+.3,I,.5,.6,12.6+1,b)}}}let c=[],h=xn.b[0]-xn.a[0],u=xn.b[1]-xn.a[1],f=Math.hypot(h,u);for(let d=5;d<f-3;d+=8.5)for(let p of[-9.5,-5,5,9.5]){let x=i([xn.a[0]+h/f*d-u/f*p,xn.a[1]+u/f*d+h/f*p]);x&&r.t.borda(...x)<-1.2&&(c.push(x),o.push({x:x[0],z:x[1],r:.4}))}if(c.length){for(let g=1;g<f-1;g+=2){let m=(v,y)=>{let[_,T]=gn([xn.a[0]+h/f*v-u/f*y,xn.a[1]+u/f*v+h/f*y],t);return[_,a(_,T)+.07,T]};for(let[v,y]of[[-3.6,-1.2],[-1.2,1.2],[1.2,3.6]]){let _=m(g+1,(v+y)/2);i([_[0]+t.x+rh,oh-_[2]-t.z])&&r.t.borda(_[0],_[2])<-.4&&s.quad(m(g,v),m(g,y),m(g+2,y),m(g+2,v),[.62,.52,.38])}}let d=new Nn(XM(),new Le({vertexColors:!0,roughness:.8,side:Se}),c.length),p=new qt,x=new qt;c.forEach(([g,m],v)=>{let y=.9+.25*(v*37%11/11);d.setMatrixAt(v,p.makeScale(y,y,y).premultiply(x.makeRotationY(v*1.7)).setPosition(g,a(g,m)-.1,m))}),d.castShadow=!0,r.cena.add(d)}return s.p.length&&r.cena.add(s.malha(rd())),o}var rd=()=>new Le({vertexColors:!0,roughness:.85,side:Se});var h0=2,ch=class{constructor(t,e){this.Q=new Map,this.celulas=new Set;for(let[n,i,s,o,a,l]of t.l){let c=ee(s,Int16Array),h=c.length/2,u=Array.from({length:h},(p,x)=>[n+c[2*x]/20,i+c[2*x+1]/20]),f=u.map((p,x)=>{let g=u[Math.max(0,x-1)],m=u[Math.min(h-1,x+1)],v=m[0]-g[0],y=m[1]-g[1],_=Math.hypot(v,y)||1;return[y/_,-v/_]}),d=0;for(let p=0;p+1<h;p++){let x=u[p],g=u[p+1],m=Math.hypot(g[0]-x[0],g[1]-x[1]);if(m<.05)continue;let v=e((x[0]+g[0])/2,(x[1]+g[1])/2).join("_");(this.Q.get(v)||this.Q.set(v,[]).get(v)).push({a:x,c:g,na:f[p],nc:f[p+1],s:d,L:m,larg:o,dupla:a,tachao:l}),d+=m;for(let y=0;y<1;y+=1/Math.ceil(m))for(let _ of[-o/2,0,o/2])this.celulas.add(this.chave(x[0]+(g[0]-x[0])*y+f[p][0]*_,x[1]+(g[1]-x[1])*y+f[p][1]*_))}}}chave(t,e){return(Math.floor(t/h0)+2e4)*5e4+Math.floor(e/h0)+2e4}em(t,e){return this.celulas.has(this.chave(t,e))}geometria(t,e,n,i=()=>!1){let s=this.Q.get(t);if(!s)return null;let o=[],a=[],l=[],c=(u,f)=>{let d=e.borda(u,f);return e.relevo(u,f)+(d<.08?Pa*Math.min(1,(.08-d)/.16):0)+.035};for(let u of s){if(i((u.a[0]+u.c[0])/2,(u.a[1]+u.c[1])/2))continue;let f=o.length/3,d=Math.max(1,Math.ceil(u.L/1.6)),p=3;for(let x=0;x<=d;x++)for(let g=0;g<=p;g++){let m=x/d,v=(g/p-.5)*u.larg,y=u.na[0]+(u.nc[0]-u.na[0])*m,_=u.na[1]+(u.nc[1]-u.na[1])*m,T=u.a[0]+(u.c[0]-u.a[0])*m+y*v-n.x,b=u.a[1]+(u.c[1]-u.a[1])*m+_*v-n.z;o.push(T,c(T,b),b),a.push(u.s+u.L*m,v,u.larg,u.dupla+2*u.tachao)}for(let x=0;x<d;x++)for(let g=0;g<p;g++){let m=f+x*(p+1)+g,v=m+p+1;l.push(m,m+1,v,v,m+1,v+1)}}if(!l.length)return null;for(let u=0;u<l.length;u+=3){let[f,d,p]=[l[u]*3,l[u+1]*3,l[u+2]*3];(o[d+2]-o[f+2])*(o[p]-o[f])-(o[d]-o[f])*(o[p+2]-o[f+2])<0&&([l[u+1],l[u+2]]=[l[u+2],l[u+1]])}let h=new Qt;return h.setAttribute("position",new Wt(o,3)),h.setAttribute("aK",new Wt(a,4)),h.setIndex(l),h.computeVertexNormals(),h}},u0=`
  vec2 p=vP.xz; float u=vK.y, w=vK.z*.5, d=w-abs(u), aa=fwidth(u)+.005, gasto=fbm(p*2.1); cor=vec3(.43,.085,.06)*(.72+.5*fbm(p*.5+9.)); cor=mix(cor,vec3(.20),smoothstep(.62,.78,gasto)*.55);
  cor=mix(cor,vec3(.74,.74,.71)*(.75+.3*gasto),smoothstep(.04-aa,.04,d)*smoothstep(.15+aa,.15,d));
  if(mod(vK.w,2.)>.5) cor=mix(cor,vec3(.80,.58,.14),smoothstep(.05+aa,.05,abs(u))*step(mod(vK.x,3.),1.5)); if(vK.w>1.5) cor=mix(cor,vec3(.95,.70,.08),step(d,.17)*step(mod(vK.x,2.),.22)); asp=.8;`;var YM=(r,t,e)=>Math.max(t,Math.min(e,r));function hh(){let e=new Uint8Array(1048576),n=(o,a,l)=>{let c=Math.imul(o+1,374761393)+Math.imul(a+1,668265263)+Math.imul(l,982451653)|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},i=(o,a,l,c)=>{let h=Math.floor(o),u=Math.floor(a),f=o-h,d=a-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=h%l,x=(h+1)%l,g=u%l,m=(u+1)%l;return(n(p,g,c)*(1-f)+n(x,g,c)*f)*(1-d)+(n(p,m,c)*(1-f)+n(x,m,c)*f)*d};for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=a/512*64,c=o/512*64,h=i(l,c,64,1),u=(o*512+a)*4;e[u]=255*(h*.5+i(l*2,c*2,128,2)*.28+i(l*4,c*4,256,3)*.15+i(l*8,c*8,512,4)*.07),e[u+1]=255*h,e[u+3]=255}let s=new Qe(e,512,512);return s.wrapS=s.wrapT=on,s.magFilter=ke,s.minFilter=Wn,s.generateMipmaps=!0,s.anisotropy=2,s.needsUpdate=!0,s}function p0(){let r=se.shadowmap_pars_fragment,t=r.indexOf("shadow = (",r.indexOf("SHADOWMAP_TYPE_PCF_SOFT )")),e=r.indexOf("* ( 1.0 / 9.0 );",t);t<0||e<0||(se.shadowmap_pars_fragment=r.slice(0,t)+"shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ), f.x ), mix( texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ), texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ), f.x ), f.y );"+r.slice(e+16))}var od="max(vec3(0.),vec3(.626,.738,1.083)+vec3(.247,.311,.447)*nCeu.x+vec3(.247,.293,.438)*nCeu.y+vec3(.167,.205,.282)*nCeu.z)",m0=`
uniform vec3 uCar; uniform vec2 uCarR; uniform vec4 uCx[6]; uniform vec3 uSolL; uniform vec4 uRd;
// sombra do ve\xEDculo calculada direto: o carro vira 6 fatias e cada pixel do ch\xE3o pergunta se alguma tapa o sol
vec2 sombraCarro(vec3 w){ vec2 d=w.xz-uCar.xz; if(dot(d,d)>36.) return vec2(1.); d=vec2(d.x*uCarR.x-d.y*uCarR.y,d.x*uCarR.y+d.y*uCarR.x); float s=1., y=w.y-uCar.y, ao=1.;
  for(int i=0;i<6;i++){ vec4 c=uCx[i]; float h=max(c.w-y,0.); vec2 q=abs(d+uSolL.xz*h-vec2(0.,c.z))-c.xy; float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.04,.05+.07*h,k)); if(i==0) ao=mix(.28,1.,smoothstep(-.35,.45,k)); }
  // rodas: a sombra nasce no ponto em que o pneu encosta no ch\xE3o; sem ela, com sol de lado o carro parecia flutuar
  for(int i=0;i<4;i++){ vec2 e=d-vec2(i<2?uRd.x:-uRd.x,(i==0||i==2)?uRd.y:-uRd.z); float h=clamp(-dot(e,uSolL.xz)/max(dot(uSolL.xz,uSolL.xz),.01),0.,.6), t=(h-.31)/.31; vec2 q=abs(e+uSolL.xz*h)-vec2(uRd.w,.31*sqrt(max(.08,1.-t*t)));
    float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.03,.03+.06*h,k)); ao*=mix(.45,1.,smoothstep(.4,1.7,length(e/vec2(uRd.w+.08,.26)))); } return vec2(s,ao); }
`,g0=r=>r.replace("#include <lights_fragment_begin>",`vec2 sCar=sombraCarro(vP);
`+se.lights_fragment_begin.replace("getShadow( directionalShadowMap[ i ]","sCar.x*getShadow( directionalShadowMap[ i ]")).replace("#include <lights_fragment_maps>",`#if defined( RE_IndirectDiffuse )
 vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=${od}*sCar.y;
#endif
#include <lights_fragment_maps>
 if(asp<.35){ float fr=1.-abs(dot(geometryNormal,geometryViewDir)); totalEmissiveRadiance+=vec3(.42,.55,.78)*(.07+.75*fr*fr*fr)*alfa; }`),f0={carro:[[.78,2.02,-.02,.22],[.82,2.08,-.02,.5],[.82,2.06,-.02,.78],[.78,1.55,-.22,.98],[.64,1.05,-.3,1.22],[.58,.8,-.34,1.42]],moto:[[.07,.92,0,.12],[.14,.8,0,.42],[.18,.62,-.05,.75],[.3,.3,-.05,1],[.24,.2,-.22,1.28],[.14,.15,-.14,1.58]]},d0={carro:[.733,1.16,1.468,.095],moto:[0,.66,.63,.05]},fo=class{constructor(t){this.sol=t,this.u={uCar:{value:new O(0,-1e4,0)},uCarR:{value:new Pt(1,0)},uCx:{value:f0.carro.map(e=>new he(...e))},uSolL:{value:new O},uRd:{value:new he(...d0.carro)}}}veiculo(t){f0[t].forEach((e,n)=>this.u.uCx.value[n].set(...e)),this.u.uRd.value.set(...d0[t])}quadro(t,e){let n=t.rumo,i=Math.cos(n),s=Math.sin(n),o=1/this.sol.y,a=this.sol.x*o,l=this.sol.z*o;this.u.uCar.value.set(e.x,t.rodas.reduce((c,h)=>c+h.g,0)/t.rodas.length,e.z),this.u.uCarR.value.set(i,s),this.u.uSolL.value.set(a*i-l*s,1,a*s+l*i)}};function uh(r,t,e,n=128){let i=new Map;for(let s of e){let o=Math.floor(s.x/n)*4096+Math.floor(s.z/n);(i.get(o)||i.set(o,[]).get(o)).push(s)}return[...i.values()].map(s=>{let o=new Nn(r,t,s.length);return s.forEach((a,l)=>o.setMatrixAt(l,a.m)),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,o})}var lh=class{constructor(t,e,n){this.max=this.esc=t,this.min=e,this.muda=n,this.hz=60,this.pula=1,this.feito=0,this.l=[],this.cru=[],this.ult=0,this.teto=t,this.bom=0,this.qps=60,this.espera=2,this.sufoco=0}bate(t){let e=t-this.ult;if(this.ult=t,e>250)return this.l=[],this.cru=[],this.feito=t,!0;if(e>2&&this.cru.push(e),this.cru.length>=90){let i=[...this.cru].sort((s,o)=>s-o)[9];this.hz=YM(Math.round(1e3/i/30)*30,60,240),this.cru=[]}let n=t-this.feito;return n<(this.n-.5)*1e3/this.hz?!1:(this.feito=t,this.l.push(n),this.l.length>=45&&this.avalia(),!0)}get n(){return this.pula>1?Math.max(2,Math.round(this.hz/30)):Math.max(1,Math.round(this.hz/60))}avalia(){let t=1e3/this.hz*this.n,e=this.l.reduce((i,s)=>i+s,0)/this.l.length,n=this.l.filter(i=>i>t*1.35).length/this.l.length;this.l=[],this.qps=1e3/e,!(this.espera-- >0)&&(n>.18?(this.bom=0,this.esc>this.min+.01?(this.teto=this.esc*.97,this.troca(Math.max(this.min,this.esc*(n>.5?.78:.88)))):this.pula===1?(this.pula=2,this.teto=this.max,this.espera=2):++this.sufoco===4&&this.socorro?.()):(this.sufoco=0,++this.bom>12&&this.esc<Math.min(this.max,this.teto)-.02?(this.bom=0,this.troca(Math.min(this.max,this.teto,this.esc*1.08))):this.bom>60&&(this.teto=this.max,this.bom=0)))}troca(t){this.esc=t,this.espera=1,this.muda(t)}},x0=(r,t=8)=>t<=3||/Adreno[^0-9]*([1-5]\d\d|60\d|61[0-3])\b|Mali-(4\d\d|T\d+|G3\d|G5[0-27])\b|PowerVR.*(GE|SGX|G6)/i.test(r||"");var{PI:v0}=Math,po=new O(Math.cos(.5975)*Math.cos(.8353),Math.sin(.8353),Math.sin(.5975)*Math.cos(.8353));var En=(r,t=0)=>{let e=Math.imul(r+1,374761393)+Math.imul(t+1,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},jM=`
uniform sampler2D uMapa; uniform vec2 uLado; uniform vec2 uOrig; uniform float uCores;
uniform sampler2D uRuido;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ return texture2D(uRuido,p/64.).g; }
float fbm(vec2 p){ return texture2D(uRuido,p/64.).r; }
vec3 mapa(vec2 p){ p-=uOrig; vec3 t=texture2D(uMapa,(p+uLado*.5)/uLado).rgb*255.; return vec3((t.r-128.)/16.,t.g/100.,t.b/16.); }
// m\xE9dia s\xF3 dos vizinhos que t\xEAm medi\xE7\xE3o, para a borda n\xE3o inventar um valor mais baixo
float medido(vec2 p){ vec2 q=(p-uOrig+uLado*.5)-.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); float s=0.,w=0.; for(int a=0;a<2;a++) for(int b=0;b<2;b++){ float v=texelFetch(uMapa,i+ivec2(a,b),0).g*2.55, k=(a==0?1.-f.x:f.x)*(b==0?1.-f.y:f.y)+.001; if(v>.05){ s+=v*k; w+=k; } } return w>.0?s/w:0.; }
vec3 corTremor(float r){ vec3 a=vec3(.008,.366,.069),b=vec3(.366,.791,.036),c=vec3(.913,.342,.003),d=vec3(.863,.058,.058),e=vec3(.871,.018,.328);
  return r<.5?mix(a,b,smoothstep(.36,.46,r)):r<.72?mix(b,c,smoothstep(.55,.66,r)):r<.97?mix(c,d,smoothstep(.80,.90,r)):mix(d,e,smoothstep(1.05,1.15,r)); }
// textura sem repeti\xE7\xE3o vis\xEDvel: mistura duas amostras com escala e \xE2ngulo diferentes
vec4 tx(sampler2D t, vec2 p){ vec4 a=texture2D(t,p), b=texture2D(t,mat2(.8,.6,-.6,.8)*p*.37+.31); return mix(a,b,smoothstep(.35,.65,vn(p*.9))*.75); }
`,_0=(r,t,e,n)=>Object.assign(Object.create(Ni.prototype),{tex:r,q:t,leve:t==="leve",u:{uMapa:{value:null},uLado:{value:new Pt(1,1)},uOrig:{value:new Pt},...e,...t==="leve"?n.u:{}}});function $M(r,t,e,n,i,s=4.1){let o=Array.from(r),a=[],l=[],c=new Map,h=(g,m)=>g<m?g*4194304+m:m*4194304+g,u=new Map;if(i)for(let g=0;g<o.length;g+=3)o[g+1]+=o[g+1]-n(o[g],o[g+2])<.05?-.12:.012;else for(let g=0;g<t.length;g+=3)for(let m=0;m<3;m++){let v=h(t[g+m],t[g+(m+1)%3]);u.set(v,(u.get(v)||0)+1)}let f=(g,m)=>i||u.get(h(g,m))===1?Math.hypot(o[g*3]-o[m*3],o[g*3+2]-o[m*3+2]):0,d=(g,m)=>{let v=h(g,m),y=c.get(v);if(y===void 0){let _=g*3,T=m*3,b=(o[_]+o[T])/2,E=(o[_+2]+o[T+2])/2,A=(o[_+1]-n(o[_],o[_+2])+o[T+1]-n(o[T],o[T+2]))/2;y=o.length/3,o.push(b,n(b,E)+A,E),c.set(v,y),i||(u.set(h(g,y),1),u.set(h(y,m),1))}return y},p=(g,m,v)=>{let y=[f(g,m),f(m,v),f(v,g)],_=Math.max(...y);if(_<=s)return a.push(g,m,v);let[T,b,E]=_===y[0]?[g,m,v]:_===y[1]?[m,v,g]:[v,g,m],A=d(T,b);p(T,A,E),p(A,b,E)},x=0;for(let g of e){let m=a.length;for(let v=x*3;v<(x+g)*3;v+=3)p(t[v],t[v+1],t[v+2]);x+=g,l.push((a.length-m)/3)}return{P:Float32Array.from(o),I:Uint32Array.from(a),grupos:l}}var ZM=(r,t)=>r!==1?r:t<.1?3:t<.16?4:t<.21?5:1,KM=(r,t,e)=>e===3?11:e>3?r[1]:r[t],Ni=class{constructor(t,e,n,i,s={}){if(this.d=t,this.t=e,this.tex=n,this.q=i,this.cena=new de,this.desl=s.desl||null,this.viad=s.viad||null,this.ciclo=s.ciclo||null,this.quadra=s.quadra,this.desl&&this.cena.position.copy(this.desl),this.u={uMapa:{value:n.mapa},uLado:{value:new Pt(t.lx,t.lz)},uOrig:{value:new Pt(this.desl?.x||0,this.desl?.z||0)},uCores:s.u?.uCores||{value:0},uTempo:s.u?.uTempo||{value:0},uRuido:s.u?.uRuido||{value:hh()}},this.leve=i==="leve",this.sc=s.sc||new fo(po),this.leve&&Object.assign(this.u,this.sc.u),this.eixo=[...t.rotas.ida.p,...t.rotas.volta.p].map(o=>o/20),this.partes=[()=>this.chao(),()=>{s.semBorda||this.borda()},()=>this.muretas(),()=>this.predios(),()=>this.postes(),()=>this.arvores(),()=>this.danos(),()=>this.pintura(),()=>this.ciclovias(),()=>this.semaforos()],!s.aos)for(let o of this.partes)o()}material(t,e={}){let{uniforms:n={},vert:i="",vertCorpo:s="",decl:o="",...a}=e,l=a.brilha;delete a.brilha;let c=this.leve&&!l,h=c?new Si(a):new Le({roughness:1,metalness:0,...a});return h.onBeforeCompile=u=>{Object.assign(u.uniforms,this.u,n),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${i}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=(modelMatrix*vec4(position,1.)).xyz; vNw=normal; ${s}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${jM} ${o}`).replace("#include <map_fragment>",`vec3 cor=vec3(.5); vec2 rel=vec2(0.); float asp=.9; float alfa=1.; vec3 relN=vec3(0.); ${t}
 diffuseColor.rgb=cor; diffuseColor.a*=alfa;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(asp,.04,1.);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(rel.x+relN.x,relN.y,rel.y+relN.z,0.)).xyz);"),c&&(u.fragmentShader=g0(u.fragmentShader.replace("#include <common>",`#include <common>
`+m0)))},h.customProgramCacheKey=()=>c+t+s+JSON.stringify(Object.keys(a)),h}malha(t,e,n=[!1,!0]){let i=this.d.malhas[t];if(!i)return;let s=ee(i.v,Int16Array),o=ee(i.y,Uint16Array),a=s.length/3,l=new Float32Array(a*3),c=ee(i.i,i.i16?Uint16Array:Uint32Array),h=i.g;for(let d=0;d<a;d++)l[3*d]=s[3*d]/20,l[3*d+1]=(o[d]-2e3)/(this.d.esc||200),l[3*d+2]=s[3*d+2]/20;if(this.d.liso&&t!=="agua"&&t!=="viaduto")for(let d=0;d<a;d++)l[3*d+1]+=this.t.correcao(this.d.liso,l[3*d],l[3*d+2]);(t==="fio"||t==="bloco")&&({P:l,I:c,grupos:h}=$M(l,c,i.g,(d,p)=>this.t.relevo(d,p),t==="fio"));for(let d=0;d<c.length;d+=3){let[p,x,g]=[c[d]*3,c[d+1]*3,c[d+2]*3];if((l[x+2]-l[p+2])*(l[g]-l[p])-(l[x]-l[p])*(l[g+2]-l[p+2])<-1e-6){let m=c[d+1];c[d+1]=c[d+2],c[d+2]=m}}let u=new Qt;u.setAttribute("position",new xe(l,3)),u.setIndex(new xe(c,1)),u.computeVertexNormals();let f=0;for(let d of h){let p=new Qt;p.setAttribute("position",u.attributes.position),p.setAttribute("normal",u.attributes.normal),p.setIndex(new xe(c.subarray(f*3,(f+d)*3),1)),f+=d;let x=new Ke,g=new O;for(let v of p.index.array)x.expandByPoint(g.fromArray(l,v*3));p.boundingBox=x,p.boundingSphere=x.getBoundingSphere(new Je);let m=new Kt(p,e);[m.castShadow,m.receiveShadow]=n,m.matrixAutoUpdate=!1,this.cena.add(m)}}chao(){let t=this.tex,e=o=>({uniforms:Object.fromEntries(Object.entries(o).map(([a,l])=>[a,{value:t[l]}]))}),n=this.t.piso&&new Qe(this.t.piso,250,250,ys);n&&(n.needsUpdate=!0,this.piso=n),this.malha("rua",this.material(`
      vec2 p=vP.xz; vec3 m=mapa(p); m.y=medido(p); float r=m.y<.05?.46:m.y; float dist=length(vViewPosition);
      float ruim=smoothstep(.45,1.05,r+(fbm(p*.11)-.5)*.5); float gr=fbm(p*.35+40.);
      vec4 a=tx(tA,p*.28), b=tx(tB,p*.24); vec3 an=tx(tAn,p*.28).rgb, bn=tx(tBn,p*.24).rgb; float k=smoothstep(.15,.85,ruim*.95+(a.r-.5)*.5);
      cor=mix(a.rgb*vec3(.50,.50,.505),b.rgb*vec3(.98,.97,.97),k); vec3 n3=mix(an,bn,k); rel=(n3.rg-.5)*vec2(1.6,-1.6)*mix(.8,1.7,ruim)*(1.-smoothstep(30.,120.,dist)*.7); asp=mix(.82,.94,n3.b);
      cor*=.80+.42*gr; cor*=mix(1.,.80,smoothstep(.55,.2,fbm(p*.06)));
      ${n?`float ps=floor(texture2D(tPiso,(p-uOrig+uLado*.5+(vec2(vn(p*.5),vn(p*.5+30.))-.5)*1.6)/uLado).r*255.+.5); float lg=1.-smoothstep(.15,.6,fwidth(p.x*5.)+fwidth(p.y*5.));
      if(ps>.5&&ps<1.5){ vec2 q=p*7.5, c0=floor(q); float d1=9., d2=9., id=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++){ vec2 c=c0+vec2(i,j); float h=h21(mod(c,512.)+3.), h2=h21(mod(c,512.)+71.); vec2 w=c+.5+(vec2(h,h2)-.5)*.75-q; float d=dot(w,w); if(d<d1){ d2=d1; d1=d; id=h; } else if(d<d2) d2=d; }   // p\xE9 de moleque
        float jt=smoothstep(.02,.16,sqrt(d2)-sqrt(d1)); cor=mix(vec3(.17,.16,.145)*(.75+.3*gr),mix(vec3(.075,.06,.045),vec3(.21,.20,.185)*(.6+.75*id),jt),lg); rel*=.3+1.2*jt*lg; asp=.85; }
      else if(ps>1.5&&ps<2.5){ vec2 q=abs(fract(p/vec2(3.4))-.5); cor=vec3(.46,.45,.43)*(.65+.55*gr)*(.85+.3*a.r); cor*=1.-.35*smoothstep(.485,.496,max(q.x,q.y)); asp=.92; rel*=.5; }
      else if(ps>2.5&&ps<3.5){ cor=mix(vec3(.40,.22,.12),vec3(.52,.34,.21),fbm(p*.22))*(.6+.7*b.r+.25*gr); rel*=1.5; asp=.97; }
      else if(ps>3.5){ vec2 q=p*vec2(5.,9.); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float jt=1.-smoothstep(.40,.48,max(f.x,f.y)); cor=mix(vec3(.36,.35,.34),vec3(.42,.41,.40)*(.75+.35*h21(mod(floor(q),512.)))*(.6+.4*jt),lg)*(.75+.4*gr); rel*=.4; }`:""}
      float sarj=smoothstep(.9,.05,m.x); cor=mix(cor,vec3(.16,.135,.10)*(.6+.8*a.r),sarj*.55*smoothstep(.25,.75,fbm(p*.5+9.)));   // terra e folha na sarjeta
      float tr=smoothstep(.6,.8,fbm(p*vec2(1.7)+80.))*.16; cor*=1.-tr; // \xF3leo
      if(uCores>.001){ vec3 c=m.y<.05?vec3(.10,.11,.14):corTremor(m.y); float on=.75+.25*sin(p.x*1.2+p.y*1.2); cor=mix(cor,c*(m.y<.05?on:1.)*.9,uCores*.82); rel*=1.-uCores*.4; }
    `,{uniforms:{...e({tA:"asfalto",tAn:"asfalto_n",tB:"rachado",tBn:"rachado_n"}).uniforms,...n?{tPiso:{value:n}}:{}},decl:"uniform sampler2D tA,tAn,tB,tBn;"+(n?"uniform sampler2D tPiso;":"")})),this.malha("bloco",this.material(`
      vec2 p=vP.xz; vec3 m=mapa(p); float d=-m.x, ob=m.z; float gr=fbm(p*.3+11.);
      vec4 c=texture2D(tC,p*.42); vec3 cn=texture2D(tCn,p*.42).rgb; vec4 g=tx(tG,p*.33); vec3 gn=tx(tGn,p*.33).rgb;
      vec3 grama=g.rgb*vec3(.43,.66,.30)*(.65+.8*fbm(p*.09)); vec3 terra=vec3(.30,.185,.11)*(.6+.8*g.r); grama=mix(grama,terra,smoothstep(.52,.72,fbm(p*.16+31.)+.10*(g.g-.5)));
      float calc=smoothstep(2.7,2.45,d)*smoothstep(13.5,11.,ob); float piso=smoothstep(7.5,4.5,ob+(gr-.5)*5.); float duro=max(calc,piso);
      vec3 cc=c.rgb*vec3(.92,.94,.96)*(.62+.6*gr); cc=mix(cc,vec3(.36,.34,.31)*(.55+.7*gr),piso*(1.-calc)*.75); cor=mix(grama,cc,duro);
      float mato=smoothstep(.62,.70,fbm(p*1.3+5.))*calc*smoothstep(.7,.2,abs(d-2.4)); cor=mix(cor,grama,mato*.8);
      rel=mix((gn.rg-.5)*vec2(2.4,-2.4),(cn.rg-.5)*vec2(1.2,-1.2),duro); asp=mix(.97,cn.b*.9+.08,duro);
    `,{...e({tC:"calcada",tCn:"calcada_n",tG:"grama",tGn:"grama_n"}),decl:"uniform sampler2D tC,tCn,tG,tGn;"}));let i=(o,a)=>this.material(`
      vec2 u=abs(vNw.y)>.6?vP.xz:vec2(abs(vNw.x)>abs(vNw.z)?vP.z:vP.x,vP.y); vec4 c=tx(tC,u*${a}); cor=c.rgb*${o}; float s=fbm(vec2(u.x*.8,u.y*.15)); cor*=.6+.75*s; asp=.92; relN=vec3(0.,(texture2D(tCn,u*${a}).g-.5)*.8,0.);
    `,{...e({tC:"concreto",tCn:"concreto_n"}),decl:"uniform sampler2D tC,tCn;",flatShading:!1,side:Se});this.conc=i,this.malha("fio",i("vec3(2.5,2.6,2.75)",".6")),this.malha("canal",i("vec3(1.75,1.85,1.9)",".22")),this.malha("viaduto",i("vec3(2.1,2.25,2.4)",".2"),[!0,!0]);let s=(this.d.pilares||[]).map(([o,a,l,c])=>new Sn(.5,.5,c-l,16).translate(o,(l+c)/2,a));if(s.length){let o=new Kt(sr(s),i("vec3(2.1,2.25,2.4)",".21"));o.castShadow=o.receiveShadow=!0,this.cena.add(o)}this.malha("agua",this.material("vec2 p=vP.xz; float t=uTempo; cor=vec3(.085,.075,.045); vec2 q=p*1.3+vec2(t*.15,-t*.5); rel=vec2(fbm(q)-fbm(q+vec2(.12,0.)),fbm(q)-fbm(q+vec2(0.,.12)))*1.4; asp=.10;",{brilha:!0,decl:"uniform float uTempo;"}))}borda(){let{lx:t,lz:e}=this.d,n=[],i=[],s=40,o=[];for(let h=0;h<s;h++)o.push([-t/2+t*h/s,-e/2]);for(let h=0;h<s;h++)o.push([t/2,-e/2+e*h/s]);for(let h=0;h<s;h++)o.push([t/2-t*h/s,e/2]);for(let h=0;h<s;h++)o.push([-t/2,e/2-e*h/s]);let a=[1,1.35,2,3.2,6],l=o.length;a.forEach((h,u)=>o.forEach(([f,d],p)=>{let x=Math.atan2(d,f),g=Math.max(0,Math.sin(x*2+1)*.5+Math.sin(x*5+2)*.3+.35)*150*[0,.1,.45,1,1.5][u];n.push(f*h,this.t.relevo(f,d)*(u?.8:1)+g-(u?0:.3),d*h)}));for(let h=0;h<a.length-1;h++)for(let u=0;u<l;u++){let f=h*l+u,d=h*l+(u+1)%l;i.push(f,f+l,d,d,f+l,d+l)}let c=new Qt;c.setAttribute("position",new Wt(n,3)),c.setIndex(i),c.computeVertexNormals(),this.cena.add(new Kt(c,this.material("vec2 p=vP.xz; float c=step(.45,vn(p*.06))*step(.4,h21(floor(p*.07))); cor=mix(vec3(.10,.15,.06)*(.6+.8*fbm(p*.01)),mix(vec3(.42,.36,.31),vec3(.45,.22,.14),h21(floor(p*.07)+3.)),c*.7); asp=1.;",{side:Se})))}fita(t,e,n,i=0){let s=[],o=[],a=t.length/2,l=0;for(let u=0;u<a;u++){let f=t[2*u]/20,d=t[2*u+1]/20,p=Math.max(0,u-1),x=Math.min(a-1,u+1),g=t[2*x]-t[2*p],m=t[2*x+1]-t[2*p+1],v=Math.hypot(g,m)||1;g/=v,m/=v;let y=this.t.relevo(f,d)+i;for(let[_,T]of[[1,0],[1,e],[-1,e],[-1,0]])s.push(f-m*n/2*_,y+T,d+g*n/2*_);if(u<a-1)for(let _=0;_<3;_++){let T=u*4+_;o.push(T,T+4,T+1,T+1,T+4,T+5)}}let c=new Qt;c.setAttribute("position",new Wt(s,3)),c.setIndex(o);let h=c.toNonIndexed();return h.computeVertexNormals(),h}muretas(){let t=this.d.mureta.filter(i=>i.length>4);if(!t.length)return;let e=sr(t.map(i=>this.fita(i,.85,.16,Pa-.05))),n=new Kt(e,this.conc("vec3(2.3,2.45,2.55)",".35"));n.castShadow=n.receiveShadow=!0,this.cena.add(n)}predios(){let t=ee(this.d.predios.c,Uint16Array),e=ee(this.d.predios.v,Int16Array),n=new Map,i=[],s=this.d.cara&&new Jl(this.d.cara,this.leve),o=0,a=[[.8,.78,.73],[.83,.81,.78],[.74,.66,.5],[.79,.7,.55],[.7,.5,.38],[.6,.64,.6],[.58,.66,.72],[.76,.74,.62],[.62,.6,.57],[.72,.58,.52],[.5,.56,.46],[.84,.83,.8]];for(let p=0;p<t.length/5;p++){let[x,g,m,v,y]=t.subarray(p*5,p*5+5),_=x/20,T=g/20,b=[];for(let k=0;k<v;k++,o+=2)b.push([e[o]/20,e[o+1]/20]);let E=0;for(let k=0;k<v;k++){let Y=b[k],nt=b[(k+1)%v];E+=Y[0]*nt[1]-nt[0]*Y[1]}E>0&&b.reverse();let A=null;if(y){A=[];for(let k=0;k<4;k++,o+=2)A.push([e[o]/20,e[o+1]/20])}let M=b.reduce((k,Y)=>k+Y[0],0)/v,S=b.reduce((k,Y)=>k+Y[1],0)/v,I=Math.floor(M/256)*1e3+Math.floor(S/256),R=n.get(I)||n.set(I,{p:[],n:[],u:[],a:[],c:[],rp:[],rn:[],ru:[],rc:[]}).get(I),P=s&&c0(b,this.desl),F=Hm[P?.sorte]??P?.sorte??En(p,7);if(P&&(this.pm||=new uo,P.faz(this.pm,{P:b,D:this.desl,b:_,h:T,leve:this.leve,cara:s,rel:(k,Y)=>this.t.relevo(k,Y)}),P.some))continue;let U=P?.tipo||(s?s.tipo(p):0),H=!U&&m<2&&T<12&&En(p,3)<.15,G=P?.tinta||s?.corReal(p)||(U?km(U,En(p,5)):H?[.52,.25,.15]:m===2?[[.62,.63,.62],[.44,.52,.6],[.72,.7,.64],[.55,.3,.22]][En(p,5)*4|0]:a[En(p,5)*12|0]),q=m===0&&T>4?.55:0,V=m===1?T-.9:T,K=U>2&&s.loja(p)?2:0,it=P?.pe||1,Mt=(k,Y,nt,ut,z,St,Ct=_)=>{let D=Y[1]-k[1],$t=k[0]-Y[0],Ft=Math.hypot(D,$t)||1,wt=[-D/Ft,0,-$t/Ft];for(let[pt,Xt,lt]of[[k,nt,0],[Y,nt,z],[Y,ut,z],[k,nt,0],[Y,ut,z],[k,ut,0]])R.p.push(pt[0],Xt,pt[1]),R.n.push(...wt),R.u.push(lt/it,(Xt-Ct)/it),R.a.push(F+K,St,(V-(Ct-_))/it,z/it),R.c.push(...G)},Vt=b.map(k=>k[0]),at=U||(H?1:m===2?2:0);for(let k=0;k<v;k++){let Y=b[k],nt=b[(k+1)%v],ut=Math.hypot(nt[0]-Y[0],nt[1]-Y[1]);if(ut<.15)continue;let z=(Y[0]+nt[0])/2,St=(Y[1]+nt[1])/2,Ct=-(nt[1]-Y[1])/ut,D=(nt[0]-Y[0])/ut,$t=this.t.borda(z+Ct*7,St+D*7)>-2?1:0,Ft=!$t&&this.t.obstaculo(z+Ct*2.2,St+D*2.2)<.6?1:0,wt=U&&$t?Math.max(_,Math.min(_+V-2.8,this.t.relevo(z+Ct*.6,St+D*.6))):_;if(Mt(Y,nt,_-1.5,_+V,ut,at+$t*10+Ft*20,wt),U&&$t){let pt=0;for(;pt<4&&this.t.borda(z+Ct*pt,St+D*pt)<-.2;)pt+=.5;if(s.parede(p,k,Y,nt,wt,_+V,F,G,pt,U,P?.letreiro),!P)for(let Xt of s.muro(p,Y,nt,this.t,F,G))(this.muros||=[]).push(Xt)}}U&&T>17&&!P&&s.topo(p,b,M,S,_+T-q,F,G);let et=(k,Y,nt,ut,z)=>{let St=Y[0]-k[0],Ct=Y[1]-k[1],D=Y[2]-k[2],$t=nt[0]-k[0],Ft=nt[1]-k[1],wt=nt[2]-k[2],pt=[Ct*wt-D*Ft,D*$t-St*wt,St*Ft-Ct*$t],Xt=Math.hypot(...pt)||1,lt=pt[1]<0?-1:1;pt=pt.map(Ut=>Ut/Xt*lt),(lt<0?[[k,ut[0]],[nt,ut[2]],[Y,ut[1]]]:[[k,ut[0]],[Y,ut[1]],[nt,ut[2]]]).forEach(([Ut,Jt])=>{R.rp.push(...Ut),R.rn.push(...pt),R.ru.push(...Jt,m),R.rc.push(...z)})};if(m&&A){let[k,Y,nt,ut]=A;Math.hypot(k[0]-Y[0],k[1]-Y[1])<Math.hypot(Y[0]-nt[0],Y[1]-nt[1])&&([k,Y,nt,ut]=[Y,nt,ut,k]);let z=Math.hypot(Y[0]-k[0],Y[1]-k[1]),St=Math.hypot(ut[0]-k[0],ut[1]-k[1]),Ct=m===1?.45:.25,D=(Y[0]-k[0])/z,$t=(Y[1]-k[1])/z,Ft=(ut[0]-k[0])/St,wt=(ut[1]-k[1])/St,pt=m===1?.3:.13,Xt=(St/2+Ct)*pt,lt=_+V-Ct*pt,Ut=(xt,ot,_t)=>[k[0]+D*xt+Ft*ot,_t,k[1]+$t*xt+wt*ot],Jt=Ut(-Ct,-Ct,lt),ue=Ut(z+Ct,-Ct,lt),L=Ut(-Ct,St/2,lt+Xt),w=Ut(z+Ct,St/2,lt+Xt),X=Ut(-Ct,St+Ct,lt),Q=Ut(z+Ct,St+Ct,lt),st=(St/2+Ct)*Math.hypot(1,pt),$=m===1?[1,1,1].map((xt,ot)=>.75+.4*En(p,11)):[[.75,.77,.78],[.5,.42,.36],[.62,.66,.7]][En(p,12)*3|0];et(Jt,ue,w,[[0,0],[z,0],[z,st]],$),et(Jt,w,L,[[0,0],[z,st],[0,st]],$),et(X,w,Q,[[0,0],[z,st],[z,0]],$),et(X,L,w,[[0,0],[0,st],[z,st]],$);for(let[xt,ot,_t]of[[k,ut,0],[Y,nt,1]]){let Lt=[(xt[0]+ot[0])/2,(xt[1]+ot[1])/2],ct=[D*(_t?1:-1),0,$t*(_t?1:-1)],yt=-(ot[1]-xt[1])*ct[0]+(ot[0]-xt[0])*ct[2]>0,Rt=[[xt,0,0],[ot,0,St],[Lt,Xt-Ct*pt,St/2]];for(let[bt,mt,jt]of yt?Rt:[Rt[1],Rt[0],Rt[2]])R.p.push(bt[0],_+V+mt,bt[1]),R.n.push(...ct),R.u.push(jt,V+mt),R.a.push(F,at+20,0,St),R.c.push(...G)}}else{let k=b.map(ut=>new Pt(ut[0],ut[1])),Y=_+T-q,nt=En(p,13)*.25+.8;for(let ut of Xs.triangulateShape(k,[])){let z=ut.map(St=>[b[St][0],Y,b[St][1]]);et(z[0],z[1],z[2],z.map(St=>[St[0],St[2]]),[nt,nt,nt])}T<14&&b.length<12&&En(p,21)<.5&&i.push([M,Y,S,.75+En(p,22)*.5])}}s?.monta(this),this.pm&&this.cena.add(this.pm.malha(rd()));let l=this.tex,c=this.material(`
      float tp=mod(vA.y,10.), rua=step(10.,mod(vA.y,20.)), cego=step(20.,vA.y); vec2 u=vU; float loja=step(2.,vA.x), s=vA.x-loja*2.; vec3 tinta=vC; vec4 rb=texture2D(tR,u*.35); vec3 rn=texture2D(tRn,u*.35).rgb; vec3 t3=normalize(vec3(-vNw.z,0.,vNw.x));
      cor=tinta*(rb.rgb*1.45); asp=.9; vec2 nr=(rn.rg-.5)*.9;
      if(tp>.5&&tp<1.5){ vec2 q=u/vec2(.30,.20); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q); float jt=smoothstep(.0,.05,f.x)*smoothstep(.0,.08,f.y)*smoothstep(1.,.95,f.x)*smoothstep(1.,.92,f.y); cor=mix(vec3(.40,.37,.33),tinta*(.80+.30*h21(floor(q)+s*91.)),jt); nr=vec2(0.); }
      if(tp>1.5&&tp<2.5){ vec3 mt=texture2D(tMn,u*.5).rgb; if(u.y>2.2){ cor=tinta*(.75+.25*fbm(u*.6)); nr=(mt.rg-.5)*1.8; asp=.55; } }
      ${s?`if(tp>3.5&&tp<6.5&&h21(vec2(s*71.,1.))<.6){ vec2 q=u/.11, f2=abs(fract(q)-.5); float lg=1.-smoothstep(.02,.10,fwidth(q.x)+fwidth(q.y)-.25); cor=tinta*(.92+.16*(h21(floor(q)+s*31.)-.5)*lg); cor*=1.-.22*smoothstep(.40,.47,max(f2.x,f2.y))*lg; nr=vec2(0.); asp=.45; }   // pastilha
      if(tp>4.5&&tp<6.5&&u.y>3.&&u.y<vA.z){ float lj2=fract(u.y/3.); cor*=mix(1.,h21(vec2(s*41.,3.))<.5?.80:1.12,step(.9,lj2)+step(lj2,.04)); }   // faixa da laje`:""}
      float andar=floor(u.y/3.), nc=floor((vA.w-.5)/3.), mg=(vA.w-nc*3.)*.5, cx=floor((u.x-mg)/3.); vec2 f=vec2(fract((u.x-mg)/3.),fract(u.y/3.));
      if(u.y>0.&&nc>.5&&cx>=0.&&cx<nc&&(andar+1.)*3.<=vA.z+.75&&cego<.5&&!(tp>1.5&&tp<2.5&&andar>.5)){
        float hb=h21(vec2(s*97.,cx+vA.w*3.)), ha=h21(vec2(s*31.,cx)), e; if(andar<.5){ e=rua>.5?(h21(vec2(s*17.,2.))<.45||tp>1.5?8.+floor(hb*3.99):8.+floor(hb*7.99)):(hb<.55?13.:14.); if(tp>1.5&&hb>.5) e=14.; } else { e=floor(h21(vec2(s*53.,4.))*4.99); if(ha<.16) e=5.; else if(ha<.28+.25*(1.-rua)) e=6.; }
        vec2 q=(vec2(mod(e,4.),3.-floor(e/4.))+clamp(f,.004,.996))/4.; vec2 gx=dFdx(u)/12., gy=dFdy(u)/12.; vec4 j; vec3 jn;
        ${s?"if(tp>2.5){ e=celula(tp,rua,loja,s,andar,nc,cx,hb,ha); q=(vec2(mod(e,8.),7.-floor(e/8.))+clamp(f,.006,.994))/8.; gx*=.5; gy*=.5; j=textureGrad(tG2,q,gx,gy); jn=textureGrad(tG2n,q,gx,gy).rgb; } else":""} { j=textureGrad(tF,q,gx,gy); jn=textureGrad(tFn,q,gx,gy).rgb; }
        cor=mix(cor,j.rgb,j.a); asp=mix(asp,jn.b,j.a); nr=mix(nr,(jn.rg-.5)*2.2,max(j.a,step(.02,abs(jn.r-.5)+abs(jn.g-.5)))); if(jn.b<.35&&j.a>.5) cor*=.8;
      }
      float suj=fbm(vec2(u.x*1.1+s*40.,u.y*.18)); cor*=mix(1.,.58+.5*suj,.75); cor*=mix(.62,1.,smoothstep(-.1,1.1,u.y+suj*.6)); cor*=mix(1.,.72,smoothstep(.9,.0,vA.z-u.y)*suj);
      relN=t3*nr.x+vec3(0.,nr.y,0.);
    `,{uniforms:{tR:{value:l.reboco},tRn:{value:l.reboco_n},tMn:{value:l.metal_n},tF:{value:l.fachada},tFn:{value:l.fachada_n},...s?{tG2:{value:l.predios},tG2n:{value:l.predios_n}}:{}},decl:(s?"uniform sampler2D tG2,tG2n;"+Vm:"")+"uniform sampler2D tR,tRn,tMn,tF,tFn; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vert:"attribute vec2 aU; attribute vec4 aA; attribute vec3 aC; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vertCorpo:"vU=aU; vA=aA; vC=aC;",side:Se}),h=this.material(`
      vec2 u=vU.xy; float suj=fbm(vP.xz*.22+3.);
      if(vU.z<.5){ vec4 c=tx(tC,u*.16); cor=c.rgb*vec3(1.5,1.62,1.75)*vC*(.45+.85*suj); asp=.95; }
      else if(vU.z<1.5){ vec4 c=tx(tT,u*.30); vec3 n=texture2D(tTn,u*.30).rgb; cor=texture2D(tT,u*.30).rgb*vC*(.55+.7*suj); relN=vec3((n.r-.5)*1.6,0.,(n.g-.5)*1.6); asp=.92; }
      else { vec3 n=texture2D(tMn,u.yx*.45).rgb; cor=vC*(.50+.6*suj); cor=mix(cor,vec3(.33,.17,.09),smoothstep(.6,.8,fbm(u*vec2(.6,.1)+8.))*.5); relN=vec3((n.r-.5),0.,(n.r-.5))*1.3; asp=.5; }
    `,{uniforms:{tC:{value:l.concreto},tT:{value:l.telha},tTn:{value:l.telha_n},tMn:{value:l.metal_n}},decl:"uniform sampler2D tC,tT,tTn,tMn; varying vec3 vU; varying vec3 vC;",vert:"attribute vec3 aU; attribute vec3 aC; varying vec3 vU; varying vec3 vC;",vertCorpo:"vU=aU; vC=aC;",side:Se}),u=(p,x)=>new Wt(p,x);for(let p of n.values())for(let[x,g,m,v,y,_,T]of[[p.p,p.n,p.u,p.a,p.c,c,2],[p.rp,p.rn,p.ru,null,p.rc,h,3]]){if(!x.length)continue;let b=new Qt;b.setAttribute("position",u(x,3)),b.setAttribute("normal",u(g,3)),b.setAttribute("aU",u(m,T)),v&&b.setAttribute("aA",u(v,4)),b.setAttribute("aC",u(y,3));let E=new Kt(b,_);E.castShadow=E.receiveShadow=!0,E.matrixAutoUpdate=!1,this.cena.add(E)}let f=sr([new Sn(.72,.6,.85,14).translate(0,.75,0),new Sn(.2,.76,.16,14).translate(0,1.25,0),new bn(1.5,.35,1.5).translate(0,.17,0)]),d=new Le({color:2777768,roughness:.6});for(let p of uh(f,d,i.map(([x,g,m,v])=>({x,z:m,m:new qt().makeScale(v,v,v).setPosition(x,g,m)}))))p.castShadow=!this.leve,this.longe(p,260),this.cena.add(p)}longe(t,e){(this.perto||=[]).push([t,e])}corta(t){let e=this.leve?1:1.8,n=this.desl?(this._c||=new O).copy(t).sub(this.desl):t;for(let[i,s]of this.perto||[])i.visible=i.boundingSphere.center.distanceTo(n)-i.boundingSphere.radius<s*e}postes(){let t=ee(this.d.postes,Int16Array),e=ee(this.d.fios,Uint16Array),n=t.length/3,i=new qt,s=new Sn(.035,.04,2.5,6).rotateZ(-v0/2+.22).translate(1.25,7.75,0),o=new bn(.1,.12,1.9).translate(0,8.9,0),a=sr([new Sn(.1,.17,10,8).translate(0,4.6,0),o,...[-.8,-.1,.8].map(p=>new Sn(.04,.05,.18,6).translate(0,9.05,p))]),l=sr([s,new bn(.62,.09,.24).translate(2.6,8.05,0)]),c=new Float32Array(n),h=[];for(let p=0;p<n;p++){let x=t[3*p]/20,g=t[3*p+1]/20;c[p]=this.t.relevo(x,g),h.push({x,z:g,m:i.clone().makeRotationY(-t[3*p+2]/1e3).setPosition(x,c[p],g)})}let u=(p,x)=>new Le({color:p,...x});for(let p of uh(a,u(9407364,{roughness:.95}),h))p.castShadow=p.receiveShadow=!0,this.longe(p,420),this.cena.add(p);for(let p of uh(l,u(10133668,{roughness:.5,metalness:.4}),h))p.castShadow=!this.leve,this.longe(p,320),this.cena.add(p);let f=[];for(let p=0;p<e.length;p+=2){let x=e[p],g=e[p+1],m=t[3*x]/20,v=t[3*x+1]/20,y=t[3*g]/20,_=t[3*g+1]/20,T=Math.hypot(y-m,_-v),b=-(_-v)/T,E=(y-m)/T;for(let[A,M,S]of[[-.8,9.1,.016],[-.1,9.1,.018],[.8,9.1,.015],[.12,6.9,.022],[.14,6.2,.026],[.1,5.9,.03],[.16,5.75,.022]]){let I=null;for(let R=0;R<=8;R++){let P=R/8,F=c[x]*(1-P)+c[g]*P+M-4*S*T*P*(1-P),U=[m+(y-m)*P+b*A,F,v+(_-v)*P+E*A];I&&f.push(...I,...U),I=U}}}let d=new Qt;d.setAttribute("position",new Wt(f,3)),this.cena.add(new Wi(d,this.fioMat()))}fioMat(){let t=new ps({color:1316122,transparent:!0,depthWrite:!1});return t.onBeforeCompile=e=>{e.vertexShader=`varying float vD;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vD=-mvPosition.z;`),e.fragmentShader=`varying float vD;
`+e.fragmentShader.replace("#include <map_fragment>","diffuseColor.a=.9*clamp(16./max(vD,1.),.0,1.); if(diffuseColor.a<.05) discard;")},t}arvores(){let t=ee(this.d.arvores,Int16Array);if(this.desl){let d=[];for(let p=0;p<t.length;p+=4)!this.t.naPista(t[p]/20,t[p+1]/20)&&!ah(t[p]/20+this.desl.x,t[p+1]/20+this.desl.z)&&!this.viad?.cobre(t[p]/20+this.desl.x,t[p+1]/20+this.desl.z,1.5)&&!this.ciclo?.em(t[p]/20+this.desl.x,t[p+1]/20+this.desl.z)&&d.push(...t.subarray(p,p+4));t=d}let e=t.length/4,n=new ua,i=new Kn(1,1).translate(0,.5,0);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),n.setAttribute("normal",i.attributes.normal);let s=new Float32Array(e*4),o=new Float32Array(e*2),a=[33.27*.42,6.78*1.25,7.21*1.05];for(let d=0;d<e;d++){let p=t[4*d]/20,x=t[4*d+1]/20,g=this.desl?ZM(t[4*d+2],En(d,31)):t[4*d+2];s.set([p,this.t.relevo(p,x)+.08,x,KM(a,t[4*d+2],g)*t[4*d+3]/100*(.85+.35*En(d,1))],d*4),o.set([g,En(d,2)*8],d*2)}n.setAttribute("iA",new Gn(s,4)),n.setAttribute("iB",new Gn(o,2)),n.boundingSphere=new Je(new O,1e5),n.instanceCount=e;let l=d=>`attribute vec4 iA; attribute vec2 iB; varying vec2 vUv; varying float vTom; varying vec3 vN2; uniform float uTempo;
${d?"uniform vec3 uSol;":"#include <fog_pars_vertex>"}

      uniform vec3 uDesl;
      void main(){ vec3 b=iA.xyz+uDesl; vec3 d=${d?"uSol":"cameraPosition-b"}; d.y=0.; d=normalize(d); vec3 lado=vec3(d.z,0.,-d.x); float an=atan(d.x,d.z)/6.2831853*8.+iB.y; float k=mod(floor(an+.5),8.); vec2 u=uv; vUv=vec2((k+clamp(u.x,.004,.996))/8.,(5.-iB.x+clamp(u.y,.004,.996))/6.); vTom=.82+.36*fract(iB.y*7.3);
        float v=position.y*position.y*.035*sin(uTempo*1.3+b.x*.2+b.z*.17); vec3 p=b+lado*(position.x*iA.w+v*iA.w*.25)+vec3(0.,position.y*iA.w,0.); vN2=normalize(lado*position.x*1.6+vec3(0.,position.y*1.1-.15,0.)+d*.7); vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition; 
${d?"":"#include <fog_vertex>"}
}`,c={tA:{value:this.tex.arvores},uDesl:{value:this.desl||new O},uTempo:this.u.uTempo,uSol:{value:po},uLuz:{value:new It(1,.93,.8).multiplyScalar(2)},uAmb:{value:new It(.62,.72,.88).multiplyScalar(1.25)}},h=new me({uniforms:{...pn.clone(Tt.fog),...c},fog:!0,side:Se,alphaToCoverage:!0,vertexShader:l(!1),fragmentShader:`uniform sampler2D tA; uniform vec3 uSol,uLuz,uAmb; varying vec2 vUv; varying float vTom; varying vec3 vN2;
#include <common>
#include <fog_pars_fragment>
void main(){ vec4 c=texture2D(tA,vUv); float a=c.a; float w=max(fwidth(a),.0001); a=clamp((a-.42)/w+.5,0.,1.); if(a<.05) discard; vec3 alb=c.rgb*vTom*1.55; float l=max(0.,dot(normalize(vN2),uSol)); float tras=.22*c.g; vec3 cor=alb*(uAmb*(.55+.45*vN2.y)+uLuz*(l*.95+tras)); gl_FragColor=vec4(cor,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`.replace(/; #include/g,`;
#include`)}),u=new me({uniforms:c,side:Se,vertexShader:l(!0),fragmentShader:`#include <packing>
uniform sampler2D tA; varying vec2 vUv; void main(){ if(texture2D(tA,vUv).a<.4) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`}),f=new Kt(n,h);f.customDepthMaterial=u,f.castShadow=!0,f.frustumCulled=!1,this.cena.add(f),this.arv=f}danos(){let t=[],e=[],n=[],i=[];for(let a of this.t.listaDanos){let l=a.tipo===0?a.r*1.28:a.r*(a.tipo===2?1:1.12),c=Math.cos(a.ang),h=Math.sin(a.ang),u=a.tipo===0?En(a.x*91|0)*4|0:a.tipo===1?4+(En(a.x*91|0)*3|0):7,f=t.length/3,d=3;for(let p=0;p<=d;p++)for(let x=0;x<=d;x++){let g=x/d*2-1,m=p/d*2-1,v=a.x+(g*c-m*h)*l,y=a.z+(g*h+m*c)*l;t.push(v,this.t.relevo(v,y)+.012,y),e.push((u%4+(g*.5+.5)*.992+.004)/4,(1-(u/4|0)+(.5-m*.5)*.992+.004)/2),i.push(c,h)}for(let p=0;p<d;p++)for(let x=0;x<d;x++){let g=f+p*(d+1)+x;n.push(g,g+d+1,g+1,g+1,g+d+1,g+d+2)}}let s=new Qt;s.setAttribute("position",new Wt(t,3)),s.setAttribute("aU",new Wt(e,2)),s.setAttribute("aT",new Wt(i,2)),s.setIndex(n),s.computeVertexNormals();let o=new Kt(s,this.material("vec4 c=texture2D(tD,vU); vec3 n=texture2D(tDn,vU).rgb*2.-1.; cor=c.rgb*(.8+.4*fbm(vP.xz*2.)); alfa=c.a; vec2 q=vec2(n.x,-n.y)*1.5; rel=vec2(q.x*vT.x-q.y*vT.y,q.x*vT.y+q.y*vT.x); asp=.9; if(uCores>.001){ vec3 mm=vec3(0.,medido(vP.xz),0.); cor=mix(cor,(mm.y<.05?vec3(.06):corTremor(mm.y)*.45),uCores*.7); }",{uniforms:{tD:{value:this.tex.danos},tDn:{value:this.tex.danos_n}},decl:"uniform sampler2D tD,tDn; varying vec2 vU; varying vec2 vT;",vert:"attribute vec2 aU; attribute vec2 aT; varying vec2 vU; varying vec2 vT;",vertCorpo:"vU=aU; vT=aT;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.receiveShadow=!0,o.renderOrder=1,this.cena.add(o)}ciclovias(){let t=this.ciclo?.geometria(this.quadra,this.t,this.desl,(n,i)=>!!this.viad?.cobre(n,i));if(!t)return;let e=new Kt(t,this.material(u0,{decl:"varying vec4 vK;",vert:"attribute vec4 aK; varying vec4 vK;",vertCorpo:"vK=aK;",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));e.receiveShadow=!0,e.renderOrder=2,this.cena.add(e)}pintura(){this.pinta(!1),this.pinta(!0)}pinta(t){let e=ee(this.d.pintura,Float32Array),n=[],i=[];for(let a=0;a<e.length;a+=5){let[l,c,h,u,f]=e.subarray(a,a+5),d=Math.hypot(h-l,u-c);if(d<.05||Math.abs(f-.13)<.004!==t||this.t.tipoPiso((l+h)/2,(c+u)/2))continue;let p=-(u-c)/d*f/2,x=(h-l)/d*f/2,g=Math.max(1,Math.ceil(d/2));for(let m=0;m<=g;m++){let v=m/g,y=l+(h-l)*v,_=c+(u-c)*v,T=n.length/3;for(let b of[1,-1])n.push(y+p*b,this.t.relevo(y+p*b,_+x*b)+.014,_+x*b);m<g&&i.push(T,T+2,T+1,T+1,T+2,T+3)}}for(let a=0;a<i.length;a+=3){let[l,c,h]=[i[a]*3,i[a+1]*3,i[a+2]*3];(n[c+2]-n[l+2])*(n[h]-n[l])-(n[c]-n[l])*(n[h+2]-n[l+2])<0&&([i[a+1],i[a+2]]=[i[a+2],i[a+1]])}if(!i.length)return;let s=new Qt;s.setAttribute("position",new Wt(n,3)),s.setIndex(i),s.computeVertexNormals();let o=new Kt(s,this.material(`vec2 p=vP.xz; float r=mapa(p).y; cor=${t?"vec3(.80,.60,.16)":"vec3(.74,.74,.71)"}*(.75+.35*fbm(p*3.)); float g1=texture2D(tA,p*.28).r; alfa=smoothstep(.30,.62,fbm(p*2.3)+.28*(g1-.4)+.22-.16*clamp(r,0.,1.2))*.92; asp=.75;`,{uniforms:{tA:{value:this.tex.asfalto}},decl:"uniform sampler2D tA;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));o.receiveShadow=!0,o.renderOrder=2,this.cena.add(o)}semaforos(){let t=new Le({color:2895665,roughness:.6}),e=new Qo(.1,16);this.luzes=[];for(let[n,i,s,o]of this.d.semaforos){let a=new de,l=Math.min(o*.6+.7,6),c=this.t.relevo(n,i);a.add(new Kt(sr([new Sn(.07,.09,6,8).translate(0,3,0),new Sn(.05,.06,l,8).rotateZ(v0/2).translate(l/2,5.8,0),new bn(.34,1,.22).translate(l,5.5,0),new bn(.34,1,.22).translate(0,3,0)]),t)),a.children[0].castShadow=!0;let h=[16722458,16756736,1703818].map((u,f)=>{let d=new je({color:u}),p=[[l,5.82-f*.32],[0,3.32-f*.32]].map(([x,g])=>{let m=new Kt(e,d);return m.position.set(x,g,.115),m});return a.add(...p),d});this.luzes.push([h,En(n*3|0)*20]),a.position.set(n,c,i),a.rotation.y=s,this.cena.add(a)}}tempo(t){this.u.uTempo.value=t;for(let[e,n]of this.luzes||[]){let i=(t+n)%24,s=i<13?2:i<15?1:0;e.forEach((o,a)=>{o.color.setHex([16722458,16756736,1703818][a]).multiplyScalar(a===s?3:.05)})}}};var JM=(r,t,e)=>Math.max(t,Math.min(e,r)),fh=class{constructor(){this.on=!1}liga(){if(this.c){this.c.resume(),this.on=!0,this.m.gain.setTargetAtTime(.8,this.c.currentTime,.1);return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.on=!0;let n=this.m=e.createGain(),i=e.createBiquadFilter(),s=e.createDynamicsCompressor();n.gain.value=.8,i.type="lowpass",i.frequency.value=1500,s.threshold.value=-12,s.knee.value=6,s.ratio.value=12,s.attack.value=.003,s.release.value=.2;let o=e.createGain();o.gain.value=1.8,n.connect(i).connect(s).connect(o).connect(e.destination);let a=this.ru=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0),c=0;for(let d=0;d<l.length;d++)c=c*.97+(Math.random()*2-1)*.03,l[d]=c*6;let h=(d,p,x)=>{let g=e.createBufferSource(),m=e.createBiquadFilter(),v=e.createGain();return g.buffer=a,g.loop=!0,m.type=d,m.frequency.value=p,m.Q.value=x,v.gain.value=0,g.connect(m).connect(v).connect(n),g.start(0,Math.random()*2),{k:m,g:v}};this.pneu=h("lowpass",110,.5),this.vento=h("lowpass",260,.3),this.derr=h("bandpass",820,4);let u=this.mg=e.createGain(),f=this.mf=e.createBiquadFilter();f.type="lowpass",f.frequency.value=220,u.gain.value=0,f.connect(u).connect(n),this.os=[[.5,"triangle",.42],[1,"sawtooth",.26],[1.5,"triangle",.14]].map(([d,p,x])=>{let g=e.createOscillator(),m=e.createGain();return g.type=p,m.gain.value=x,g.connect(m).connect(f),g.start(),[g,d]}),this.rpm=850,this.marcha=1,this.chuva=h("lowpass",620,.3),this.rua=h("lowpass",170,.6),this.lados=[-.35,.35].map(d=>{let p=e.createStereoPanner();return p.pan.value=d,p.connect(n),p})}volta(t,e){if(!this.c||!this.on)return;let n=this.c.currentTime;this.chuva.g.gain.setTargetAtTime(t*.085,n,.6),this.rua.g.gain.setTargetAtTime(Math.min(.16,e*.16),n,.3)}nota(t,e,n,i,s="triangle",o=this.m){let a=this.c,l=a.currentTime+e,c=a.createOscillator(),h=a.createGain();c.type=s,c.frequency.value=t,h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.012),h.gain.setValueAtTime(i,l+n*.6),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h).connect(o),c.start(l),c.stop(l+n+.02)}toca(t){if(!(!this.c||!this.on))for(let[e,n,i]of[[[440,0,.14]],[[660,0,.14],[880,.13,.26]],[[523,0,.15],[659,.13,.15],[784,.26,.34]]][t])this.nota(e,n,i,.22)}buzina(t,e,n){if(!this.c||!this.on)return;let i=.16/(1+e/14),s=this.lados[t<0?0:1];for(let o of[0,.26])for(let a of n?[520]:[392,494])this.nota(a,o,o?.34:.16,i,"square",s)}desliga(){this.on=!1,this.m?.gain.setTargetAtTime(0,this.c.currentTime,.08)}quadro(t,e,n,i,s,o){if(!this.c||!this.on)return;let a=this.tipo==="moto",l=this.c.currentTime,c=a?[8.6,5.4,4,3.2,2.7]:[3.7,2.1,1.4,1.02,.8],h=Math.abs(t),u=x=>h/.33*9.55*c[x-1]*4.1;u(this.marcha)>(a?4700+e*2900:2500+e*1900)&&this.marcha<5?this.marcha++:this.marcha>1&&u(this.marcha)<(a?3e3+e*1300:1250+e*700)&&this.marcha--;let f=Math.max((a?1300:850)+e*900*Math.max(0,1-h/4),u(this.marcha));this.rpm+=(f-this.rpm)*Math.min(1,o*7);let d=this.rpm/(a?60:30);for(let[x,g]of this.os)x.frequency.setTargetAtTime(d*g,l,.02);this.mf.frequency.setTargetAtTime((a?260:s?150:190)+e*260,l,.05),this.mg.gain.setTargetAtTime(a?.045+e*.06:.04+e*.06,l,.05);let p=Math.min(1,h/22);this.pneu.g.gain.setTargetAtTime(p*(.03+Math.min(.1,n*.035)),l,.08),this.vento.g.gain.setTargetAtTime(Math.min(.08,(h/38)**2*(a?.2:.08)),l,.2),this.derr.g.gain.setTargetAtTime(Math.min(.2,Math.max(0,i-2.6)*.08),l,.04)}pancada(t,e=0){if(!this.c||!this.on)return;let n=this.c,i=n.currentTime,s=this.tipo==="moto",o=this.lados[e<0?0:1],a=JM(t,0,1)**1.3,l=(d,p,x,g)=>{let m=n.createOscillator(),v=n.createGain();m.frequency.setValueAtTime(d,i),m.frequency.exponentialRampToValueAtTime(p,i+g*.5),v.gain.setValueAtTime(1e-4,i),v.gain.linearRampToValueAtTime(x,i+.006),v.gain.exponentialRampToValueAtTime(1e-4,i+g),m.connect(v).connect(o),m.start(i),m.stop(i+g+.02)},c=.92+Math.random()*.16;l((s?125:98)*c,(s?58:44)*c,.12+a*.85,.16+a*.16);let h=n.createBufferSource(),u=n.createBiquadFilter(),f=n.createGain();h.buffer=this.ru,u.type="lowpass",u.frequency.value=260+a*420,f.gain.setValueAtTime(.15+a*.9,i),f.gain.exponentialRampToValueAtTime(.001,i+.05+a*.05),h.connect(u).connect(f).connect(o),h.start(i,Math.random()*2,.14),a>.35&&(l(188*c,176*c,a*.13,.2),l(307*c,296*c,a*.06,.13))}};var Fa=(r,t,e)=>Math.max(t,Math.min(e,r));var Oa=class{constructor(t,e,n,i){this.w=t*2*Math.PI,this.z=e,this.k=n,this.max=i,this.x=this.v=0}passo(t,e){this.v+=(t*this.k-this.w*this.w*this.x-2*this.z*this.w*this.v)*e,this.x=Fa(this.x+this.v*e,-this.max,this.max)}},dh=class{constructor(){this.forca=1,this.limpa()}limpa(){this.sobe=new Oa(5.5,.22,10,.07),this.cabeceia=new Oa(7.5,.2,7,.035),this.rola=new Oa(6.2,.2,9,.035)}passo(t,e,n){let i=this.forca;this.sobe.passo(-t*i,n),this.cabeceia.passo(t*i,n),this.rola.passo(e*4*i,n)}},ph=class{constructor(){this.limpa()}limpa(){this.media=.3,this.antes=0,this.espera=.5,this.lado=0}passo(t,e){let n=(t.C.massa/t.rodas.length+t.C.roda)*9.81,i=0,s=0;for(let l of t.rodas){let c=Math.abs(l.carga-n)/n;c>i&&(i=c,s=l.s)}this.media+=(i-this.media)*Math.min(1,e/1.2),this.espera-=e;let o=i<this.antes&&this.antes>Math.max(.5,this.media*1.9)&&this.espera<=0,a=this.antes;return this.antes=i,o?(this.espera=.13,this.lado=s,Fa((a-.35)/1.5,.08,1)):0}},mh=class{constructor(){this.t=0,this.golpe=0}bate(t){this.golpe=Math.max(this.golpe,t)}quadro(t,e,n,i){if(this.t-=i,this.t>0)return;this.t=.09;let s=this.golpe,o=e?Fa((t-.25)*.28,0,.6):0;if(this.golpe=0,s+o<.04)return;navigator.getGamepads?.()[0]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:110,strongMagnitude:Fa(s*1.1+o*.4,0,1),weakMagnitude:Fa(o+s*.4,0,1)})?.catch?.(()=>{}),n&&navigator.vibrate?.(Math.round(s>.1?18+s*60:o*30))}};var y0=260,xh=class{constructor(t,e,n,i,s,o=[],a=null,l=[],c=null){if(this.c=t,this.tem=new Set(e),this.caras=new Set(o),this.lisos=new Set(l),this.ciclo=c&&new ch(c,(u,f)=>this.ij(u,f)),this.tex=n,this.q=i,this.baixa=s,this.raio=i==="leve"?560:760,this.Q=new Map,this.fila=new Set,this.falhas=new Map,this.cena=new de,this.solidos=new Map,this.viad=a,this.emCima=!1,this.yRef=0,this.yPadrao=0,this.u={uCores:{value:0},uTempo:{value:0},uRuido:{value:hh()}},this.sc=new fo(po),this.faixas=null,a){this.cena.add(a.monta(_0(n,i,this.u,this.sc),n));for(let[u,f]of a.pilares)gh(this.solidos,this.chave.bind(this),{x:u,z:f,r:.55})}let h=this;this.arv={get visible(){return!0},set visible(u){for(let f of h.Q.values())f.mundo?.arv&&(f.mundo.arv.visible=u)}}}ij(t,e){return[Math.floor((t+this.c.cx-this.c.ox)/this.c.lado),Math.floor((this.c.cy-e-this.c.oy)/this.c.lado)]}centro(t,e){return[this.c.ox+(t+.5)*this.c.lado-this.c.cx,this.c.cy-(this.c.oy+(e+.5)*this.c.lado)]}existe(t,e){let[n,i]=this.ij(t,e);return this.tem.has(n+"_"+i)}aqui(t,e){let[n,i]=this.ij(t,e),s=this.Q.get(n+"_"+i);return s?.ter?s:null}nivel(t,e,n){this.yRef=t,e!==void 0&&(this.emCima=!!this.deck(e,n),this.rampas=this.viad?.entrando(e,n))}deck(t,e,n=0){return this.viad?this.viad.em(t,e,this.yRef,this.relevo(t,e),n):null}andar(t,e,n){let i=this.relevo(t,e),s=null;for(let o of this.viad?.todos(t,e)||[]){let a=o.d,l=a.x[o.i+1]-a.x[o.i],c=a.z[o.i+1]-a.z[o.i];o.h>i&&Math.abs(l*Math.sin(n)+c*Math.cos(n))/(Math.hypot(l,c)||1)>.85&&(!s||o.m>s.m)&&(s=o)}this.yRef=(s?s.h:i)+.5,this.emCima=!!s}temDeck(t,e){return!!this.viad?.cobre(t,e,1)}relevo(t,e){let n=this.aqui(t,e);return n?n.ter.relevo(t-n.x,e-n.z)+n.y:this.yPadrao}altura(t,e){let n=this.deck(t,e);if(n)return n.h+.02;let i=this.aqui(t,e);return i?this.yPadrao=i.ter.altura(t-i.x,e-i.z)+i.y:this.yPadrao}borda(t,e){if(this.deck(t,e))return 3;let n=this.aqui(t,e);return n?n.ter.borda(t-n.x,e-n.z):-6}obstaculo(t,e){let n=this.emCima===!1&&this.viad?.muro(t,e,this.rampas,this.yRef-.5)<0?null:this.deck(t,e,1.5);if(n)return n.lado;let i=this.aqui(t,e),s=i?i.ter.obstaculo(t-i.x,e-i.z):0;return this.viad&&!this.emCima?Math.min(s,this.viad.muro(t,e,this.rampas,this.yRef-.5)):s}medido(t,e){if(this.deck(t,e))return 0;let n=this.aqui(t,e);return n?n.ter.medido(t-n.x,e-n.z):0}tipoPiso(t,e){if(this.deck(t,e))return 0;let n=this.aqui(t,e);return n?n.ter.tipoPiso(t-n.x,e-n.z):0}chave(t,e){return(Math.floor(t/4)+8e3)*2e4+Math.floor(e/4)+8e3}perto(t,e,n){return this.viad&&this.deck(e,n)?void 0:t.get(this.chave(e,n))}atualiza(t,e,n=0,i=0,s=!1){if(this.indo&&!s)return Promise.resolve();let o=t+n*4,a=e+i*4,l=this.raio,[c,h]=this.ij(o,a),u=Math.ceil(l/this.c.lado)+1,f=[];for(let p=c-u;p<=c+u;p++)for(let x=h-u;x<=h+u;x++){let g=p+"_"+x;if(!this.tem.has(g)||this.Q.has(g)||this.falhas.get(g)?.[1]>performance.now())continue;let[m,v]=this.centro(p,x),y=Math.max(0,Math.hypot(m-o,v-a)-this.c.lado*.7);y<l&&f.push([y,p,x])}for(let[p,x]of this.Q){if(!x.mundo)continue;Math.hypot(x.x-t,x.z-e)-this.c.lado*.7>l+y0&&this.descarta(p)}f.sort((p,x)=>p[0]-x[0]);let d=f.slice(0,s?f.length:Math.max(0,2-this.fila.size)).map(([,p,x])=>this.carrega(p,x,s));return s?(this.indo=(this.indo||0)+1,Promise.all(d).finally(()=>this.indo--)):Promise.all(d)}async carrega(t,e,n=!1){let i=t+"_"+e;if(this.Q.has(i))return;let s={i:t,j:e};this.Q.set(i,s),this.fila.add(i);try{let[o,a,l,c]=await Promise.all([this.baixa(`q/${i}.json.gz`).then(mo),this.baixa(`q/${i}.png`).then(v=>createImageBitmap(v,{premultiplyAlpha:"none",colorSpaceConversion:"none"})),this.caras.has(i)?this.baixa(`q/${i}.cara.json.gz`).then(mo):null,this.lisos.has(i)?this.baixa(`q/${i}.liso.gz`).then(mo):null]);if(this.Q.get(i)!==s)return;o.cara=l,o.liso=c&&ee(c.d,Int8Array);let h=new OffscreenCanvas(a.width,a.height),u=h.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});u.drawImage(a,0,0);let f=u.getImageData(0,0,a.width,a.height).data,d=new Qe(new Uint8Array(f.buffer),a.width,a.height);d.minFilter=d.magFilter=ke,d.needsUpdate=!0;let p=o.quadrado;s.x=p.x,s.z=p.z,s.y=p.y,s.dados=o,s.mapa=d,this.faixas||=o.faixas,this.viad&&(o.pilares=[],delete o.malhas.viaduto),s.ter=new io(o,f),s.mundo=new Ni(o,s.ter,{...this.tex,mapa:d},this.q,{desl:new O(s.x,s.y,s.z),u:this.u,sc:this.sc,semBorda:!0,aos:!0,viad:this.viad,ciclo:this.ciclo,quadra:i}),s.sol=[],s.sol=[];let x=new Set,g=ee(o.arvores,Int16Array),m=new Set;for(let v=0;v<g.length;v+=4)m.add(g[v]+"_"+g[v+1]);for(let v of s.ter.solidos.values())for(let y of v){if(x.has(y)||(x.add(y),s.ter.naPista(y.x,y.z)&&m.has(Math.round(y.x*20)+"_"+Math.round(y.z*20)))||ah(y.x+s.x,y.z+s.z)||this.viad?.cobre(y.x+s.x,y.z+s.z,.5)||this.ciclo?.em(y.x+s.x,y.z+s.z)&&m.has(Math.round(y.x*20)+"_"+Math.round(y.z*20)))continue;let _={x:y.x+s.x,z:y.z+s.z,r:y.r};s.sol.push(_),gh(this.solidos,this.chave.bind(this),_)}if(l)for(let v of l0(s.mundo)){let y={x:v.x+s.x,z:v.z+s.z,r:v.r};s.sol.push(y),gh(this.solidos,this.chave.bind(this),y)}s.nomes=o.nomes,s.pn=ee(o.pn,Int16Array);for(let v of s.mundo.partes){if(!n&&(await new Promise(y=>requestAnimationFrame(y)),this.Q.get(i)!==s))return;v()}for(let v of s.mundo.muros||[]){let y={x:v.x+s.x,z:v.z+s.z,r:v.r};s.sol.push(y),gh(this.solidos,this.chave.bind(this),y)}s.mundo.cena.updateMatrixWorld(!0),s.mundo.cena.updateMatrixWorld=()=>{},this.cena.add(s.mundo.cena),s.pronto=!0,this.falhas.delete(i)}catch(o){console.warn("quadrado",i,o),this.Q.get(i)===s&&(s.mundo?this.descarta(i):this.Q.delete(i));let a=(this.falhas.get(i)?.[0]||0)+1;this.falhas.set(i,[a,performance.now()+Math.min(30,2**a)*1e3])}finally{this.fila.delete(i)}}descarta(t){let e=this.Q.get(t);if(e&&(this.Q.delete(t),!!e.mundo)){this.cena.remove(e.mundo.cena),e.mundo.cena.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose();for(let i of[n.material,n.customDepthMaterial].flat())i?.dispose?.()}),e.mapa.dispose(),e.mundo.piso?.dispose();for(let n of e.sol){let i=this.solidos.get(this.chave(n.x,n.z));if(i){let s=i.indexOf(n);s>=0&&i.splice(s,1)}}for(let n of e.sol)for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=this.solidos.get(this.chave(n.x+i*4,n.z+s*4));if(o){let a=o.indexOf(n);a>=0&&o.splice(a,1)}}}}pronto(t,e){return!!this.aqui(t,e)}montados(){return[...this.Q].filter(([,t])=>t.pronto).map(([t])=>t)}tempo(t){this.u.uTempo.value=t}corta(t){this.viad?.corta(t,this.raio+y0);for(let e of this.Q.values())e.mundo&&(e.mundo.corta(t),e.mundo.arv&&(e.mundo.arv.visible=Math.hypot(e.x-t.x,e.z-t.z)<(this.q==="leve"?520:800)))}ruaAqui(t,e){let n=900,i="";for(let s of this.Q.values()){if(!s.pn||Math.abs(s.x-t)>300||Math.abs(s.z-e)>300)continue;let o=s.pn;for(let a=0;a<o.length;a+=3){let l=o[a]/20+s.x-t,c=o[a+1]/20+s.z-e,h=l*l+c*c;h<n&&(n=h,i=s.nomes[o[a+2]])}}return i}};function gh(r,t,e){let n=new Set;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=e.x+i*e.r,a=e.z+s*e.r;n.add(t(o,a))}for(let i of n)(r.get(i)||r.set(i,[]).get(i)).push(e)}async function mo(r){let t=new Uint8Array(await r.slice(0,2).arrayBuffer()),e=t[0]===31&&t[1]===139?r.stream().pipeThrough(new DecompressionStream("gzip")):r.stream();return JSON.parse(await new Response(e).text())}var QM=2,tb=[2.6,2.6,2.6,2,1.7,1.6,1.4,1.2],M0=5,vh=class{constructor(t,e=()=>!0,n=null){this.chao=n,this.parado=this.re=this.tentou=this.livre=0,this.N=ee(t.n,Int16Array),this.P=ee(t.p,Int16Array);let i=ee(t.e,Int32Array);this.nomes=t.nomes,this.pode=e,this.E=[],this.sai=new Map,this.grade=new Map;for(let s=0;s<i.length;s+=7){let o={a:i[s],b:i[s+1],mao:i[s+2],cl:i[s+3],nome:i[s+4],p0:i[s+5],p1:i[s+6],id:s/7};this.E.push(o),(this.sai.get(o.a)||this.sai.set(o.a,[]).get(o.a)).push([o,1]),o.mao||(this.sai.get(o.b)||this.sai.set(o.b,[]).get(o.b)).push([o,-1]);for(let a=o.p0;a<o.p1;a++){let l=this.cel(this.P[2*a]/2,this.P[2*a+1]/2),c=this.grade.get(l)||this.grade.set(l,[]).get(l);c.at(-1)!==o&&c.push(o)}}this.pil=new so([]),this.rota=[],this.i=0,this.ultima=null}liga(t){if(!this.toca){this.toca=new Map;for(let e of this.E)for(let n of[e.a,e.b])(this.toca.get(n)||this.toca.set(n,[]).get(n)).push([e])}return this.toca.get(t)||[]}cel(t,e){return Math.floor(t/50)*1e5+Math.floor(e/50)}get pts(){return this.pil.pts}linha(t,e){let n=[];for(let i=t.p0;i<t.p1;i++)n.push([this.P[2*i]/2,this.P[2*i+1]/2]);return e>0?n:n.reverse()}perto(t,e,n,i=1,s=null){let o=1e9,a=null,l=Math.sin(n),c=Math.cos(n);for(let h=-i;h<=i;h++)for(let u=-i;u<=i;u++)for(let f of this.grade.get(this.cel(t+h*50,e+u*50))||[])if(!(s&&!s(f)))for(let d=f.p0;d<f.p1-1;d++){let p=this.P[2*d]/2,x=this.P[2*d+1]/2,g=this.P[2*d+2]/2,m=this.P[2*d+3]/2,v=g-p,y=m-x,_=v*v+y*y||1,T=Math.max(0,Math.min(1,((t-p)*v+(e-x)*y)/_)),b=Math.hypot(p+v*T-t,x+y*T-e),E=(v*l+y*c)/Math.sqrt(_),A=E>=0||f.mao?1:-1,M=b+(f.mao&&E<0?40:0)+(1-Math.abs(E))*4;M<o&&(o=M,a={a:f,s:A,p:d,t:T})}return a}chama(t){let e=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),n=e(t);return i=>e(this.nomes[i.nome]||"")===n}ruaPerto(t,e,n){let i=n&&this.chama(n);for(let[s,o]of[...i?[[1,i],[3,i]]:[],[1],[3],[8],[30]]){let a=this.perto(t,e,0,s,o);if(!a)continue;let l=this.P,c=a.p,h=[l[2*c]/2,l[2*c+1]/2],u=[l[2*c+2]/2,l[2*c+3]/2],f=[h[0]+(u[0]-h[0])*a.t,h[1]+(u[1]-h[1])*a.t];if(this.pode(...f))return f}return null}inicia(t,e,n,i){let s=i&&this.perto(t,e,n,1,this.chama(i))||this.perto(t,e,n);if(!s)return!1;let o=this.linha(s.a,s.s),a=s.s>0?s.p-s.a.p0:s.a.p1-2-s.p;return this.rota=[],this.ultima=[s.a,s.s],this.junta(o.slice(Math.max(0,a)),s.a,s.s),this.i=0,this.estende(),this.monta(),!0}junta(t,e,n){let i=e.mao?e.cl<M0&&e.cl>1?.8:0:tb[e.cl],s=[];for(let a=0;a<t.length-1;a++){let[l,c]=t[a],[h,u]=t[a+1],f=Math.hypot(h-l,u-c);if(f<.01)continue;let d=Math.max(1,Math.round(f/QM)),p=-(u-c)/f,x=(h-l)/f;for(let g=0;g<d;g++)s.push([l+(h-l)*g/d+p*i,c+(u-c)*g/d+x*i,e.cl,p,x])}this.centra(s);let o=this.rota.length;this.rota.push(...s);for(let a=0;a<3;a++)for(let l=Math.max(1,o-6);l<Math.min(this.rota.length-1,o+6);l++){let c=this.rota[l-1],h=this.rota[l+1];this.rota[l]=[(c[0]+h[0]+2*this.rota[l][0])/4,(c[1]+h[1]+2*this.rota[l][1])/4,this.rota[l][2]]}}centra(t){let e=this.chao;if(!e)return;let n=(s,o)=>Math.min(e.borda(s,o),1.7)+Math.min(e.obstaculo(s,o),1.7),i=t.map(([s,o,,a,l])=>{if(!e.pronto(s,o)||e.temDeck(s,o))return 0;let c=n(s,o),h=0;if(c>=3.3)return 0;for(let u=.5;u<=5;u+=.5)for(let f of[u,-u]){let d=n(s+a*f,o+l*f)-.15*u;d>c+.05&&(c=d,h=f)}return h});for(let s=0;s<2;s++)i=i.map((o,a)=>{let l=0,c=0;for(let h=Math.max(0,a-2);h<=Math.min(i.length-1,a+2);h++)l+=i[h],c++;return l/c});t.forEach((s,o)=>{s[0]+=s[3]*i[o],s[1]+=s[4]*i[o]})}destrava(t,e){let n=Te*8;if(this.re>0)return this.re-=n,{dir:-Math.sign(e.dir||1)*Math.min(1,Math.abs(e.dir)*2),gas:.55,freio:0,mao:0,re:1};if(Math.abs(t.vel)>2)return this.parado=0,(this.livre+=n)>4&&(this.tentou=0),e;if(this.livre=0,(this.parado+=n)<1.2)return e;if(this.parado=0,++this.tentou<=2)return this.re=1.3,e;this.tentou=0;let[i,s,o]=this.ponto(Math.min(this.rota.length-3,this.i+7));return t.poe(i,s,o,3),e}proxima(){let[t,e]=this.ultima,n=e>0?t.b:t.a,i=this.linha(t,e),[s,o]=i.at(-2)||i[0],[a,l]=i.at(-1),c=Math.atan2(a-s,l-o),h=(this.sai.get(n)||[]).filter(([d])=>d!==t);if(h=h.filter(([d,p])=>{let x=this.linha(d,p),g=x[Math.min(x.length-1,3)];return this.pode(g[0],g[1])}),!h.length)return this.pode(s,o)?[t,-e]:null;let u=h.map(([d,p])=>{let x=this.linha(d,p),[g,m]=x[0],[v,y]=x[Math.min(x.length-1,2)],_=Math.atan2(v-g,y-m)-c;return _=Math.atan2(Math.sin(_),Math.cos(_)),Math.exp(-_*_/.9)*(1+(6-d.cl)*.12)+.12}),f=Math.random()*u.reduce((d,p)=>d+p,0);for(let d=0;d<h.length;d++)if(f-=u[d],f<=0)return h[d];return h.at(-1)}estende(){let t=!1;for(;this.rota.length-this.i<150;){let e=this.proxima();if(!e)break;this.ultima=e,this.junta(this.linha(e[0],e[1]),e[0],e[1]),t=!0}return this.i>100&&(this.rota.splice(0,this.i-20),this.i=20,t=!0),t}monta(){let t=new Float32Array(this.rota.length*2);this.rota.forEach(([e,n],i)=>{t[2*i]=e,t[2*i+1]=n}),this.pil.pts=t,this.pil.i=this.i}classe(){return this.rota[Math.min(this.rota.length-1,this.i+5)]?.[2]??6}nome(){return this.nomes[this.ultima?.[0].nome]||""}acha(t,e){let n=this.pil.acha(t,e);return this.i=this.pil.i,n}ponto(t){return this.pil.ponto(t)}comando(t,e){(this.pil.pts.length<8||this.acha(t.p[0],t.p[2])>14)&&this.inicia(t.p[0],t.p[2],t.rumo),this.estende()&&this.monta();let n=this.classe()>=M0?Math.min(e,32):e,i=this.pil.comando(t,n);return this.i=this.pil.i,this.destrava(t,i)}};var Ba=.9,eb=.85,_h=.5,yh=2.6,Es=10,nb=5,ad=(r,t)=>(Math.floor(r/Es)+3e3)*8e3+Math.floor(t/Es)+3e3,bh=class{constructor(t){this.grade=new Map,this.pilares=[],this.passarelas=t.a||[];for(let e=0;e<t.t.length;e+=4)this.pilares.push(t.t.slice(e,e+4));this.l=t.v.map(e=>{let n=ee(e.p,Int16Array),i=n.length/6,s=(a,l,c=0)=>Float64Array.from({length:i},(h,u)=>n[6*u+a]/l+c),o={n:i,x:s(0,20,e.o[0]),z:s(1,20,e.o[1]),h:s(2,50),g:s(3,50),e:s(4,50),d:s(5,50),lig:[!!(e.f&1),!!(e.f&2)]};for(let a=0;a<i-1;a++){let l=Math.max(o.e[a],o.d[a],o.e[a+1],o.d[a+1])+nb,c=Math.min(o.x[a],o.x[a+1])-l,h=Math.max(o.x[a],o.x[a+1])+l,u=Math.min(o.z[a],o.z[a+1])-l,f=Math.max(o.z[a],o.z[a+1])+l;for(let d=Math.floor(c/Es);d<=Math.floor(h/Es);d++)for(let p=Math.floor(u/Es);p<=Math.floor(f/Es);p++){let x=ad(d*Es,p*Es);(this.grade.get(x)||this.grade.set(x,[]).get(x)).push([o,a])}}return o})}pedaco(t,e,n,i){let s=t.x[e+1]-t.x[e],o=t.z[e+1]-t.z[e],a=s*s+o*o||1,l=n-t.x[e],c=i-t.z[e],h=(l*s+c*o)/a,u=Math.max(0,Math.min(1,h)),f=h<0&&e===0&&!t.lig[0]||h>1&&e===t.n-2&&!t.lig[1],d=l*o-c*s>0,p=d?t.e:t.d,x=p[e]+u*(p[e+1]-p[e]),g=Math.hypot(l-s*u,c-o*u),m=t.h[e]+u*(t.h[e+1]-t.h[e]);return{d:t,i:e,h:m,f:m-t.g[e]-u*(t.g[e+1]-t.g[e]),m:f?-Math.max(.01,g):x-g}}todos(t,e,n=0){let i=this.grade.get(ad(t,e)),s=[];if(!i)return s;for(let[o,a]of i){let l=this.pedaco(o,a,t,e);if(l.m<-n)continue;let c=s.findIndex(h=>h.d===o&&Math.abs(h.h-l.h)<2);c<0?s.push(l):l.m>s[c].m&&(s[c]=l)}return s}em(t,e,n,i,s=0){let o=null,a=[];for(let u of this.todos(t,e,s))n<u.h-.9||i>u.h||(a.push(u),(!o||u.m>=0>(o.m>=0)||u.m>=0==o.m>=0&&Math.abs(n-u.h)<Math.abs(n-o.h))&&(o=u));if(!o)return null;let l=0,c=0,h=-9;for(let u of a)if(Math.abs(u.h-o.h)<1.6){let f=Math.max(u.m,0)+.001;l+=u.h*f,c+=f,h=Math.max(h,u.f<_h?9:u.m)}return{d:o.d,h:l/c,lado:h}}muro(t,e,n=null,i=-1e4){let s=this.grade.get(ad(t,e)),o=99;if(!s)return o;for(let[a,l]of s){if(n?.includes(a))continue;let c=Math.min(a.h[l]-a.g[l],a.h[l+1]-a.g[l+1]),h=Math.max(a.h[l]-a.g[l],a.h[l+1]-a.g[l+1]);if(c<_h||c>yh)continue;let u=this.pedaco(a,l,t,e);h<yh+1&&u.h-i>.35&&(o=Math.min(o,-u.m))}return o}entrando(t,e){return this.todos(t,e).filter(n=>n.f<_h).map(n=>n.d)}cobre(t,e,n=0){return this.todos(t,e,n).length>0}geometrias(){let t=new Map,e=(i,s)=>{let o=Math.floor(i/500)+"_"+Math.floor(s/500);return t.get(o)||t.set(o,{x:(Math.floor(i/500)+.5)*500,z:(Math.floor(s/500)+.5)*500,pista:b0(),concreto:b0()}).get(o)};for(let i of this.l){let s=Array.from({length:i.n},(h,u)=>{let f=Math.max(0,u-1),d=Math.min(i.n-1,u+1),p=i.x[d]-i.x[f],x=i.z[d]-i.z[f],g=Math.hypot(p,x)||1;return[x/g,-p/g]}),o=[0];for(let h=1;h<i.n;h++)o.push(o[h-1]+Math.hypot(i.x[h]-i.x[h-1],i.z[h]-i.z[h-1]));let a=(h,u,f)=>[i.x[h]+s[h][0]*u,f,i.z[h]+s[h][1]*u],l=h=>i.h[h]-i.g[h],c=[1,-1].map(h=>Array.from({length:i.n},(u,f)=>{if(l(f)<_h)return!0;let[d,,p]=a(f,h*((h>0?i.e:i.d)[f]-.1),0);return this.todos(d,p).some(x=>x.d!==i&&x.m>.3&&Math.abs(x.h-i.h[f])<1.6)}));for(let h=0;h<i.n-1;h++){let u=e(i.x[h],i.z[h]),f=h+1,d=.02,p=(v,y,_,T,b,E)=>Mh(v,y,_,T,b,E);p(u.pista,a(h,i.e[h],i.h[h]+d),a(h,-i.d[h],i.h[h]+d),a(f,-i.d[f],i.h[f]+d),a(f,i.e[f],i.h[f]+d),[[o[h],0,i.e[h]+i.d[h]],[o[h],i.e[h]+i.d[h],i.e[h]+i.d[h]],[o[f],i.e[f]+i.d[f],i.e[f]+i.d[f]],[o[f],0,i.e[f]+i.d[f]]]);let x=Math.min(l(h),l(f))<yh,g=v=>x?i.g[v]-1.2:i.h[v]-Ba;x||p(u.concreto,a(h,-i.d[h],i.h[h]-Ba),a(h,i.e[h],i.h[h]-Ba),a(f,i.e[f],i.h[f]-Ba),a(f,-i.d[f],i.h[f]-Ba),[[o[h],0],[o[h],6],[o[f],6],[o[f],0]]),[1,-1].forEach((v,y)=>{let _=v>0?i.e:i.d,T=c[y][h]||c[y][f],b=A=>i.h[A]+(T?0:eb),E=A=>[[o[A],g(A)],[o[A],b(A)]];if(p(u.concreto,a(h,v*_[h],g(h)),a(h,v*_[h],b(h)),a(f,v*_[f],b(f)),a(f,v*_[f],g(f)),[E(h)[0],E(h)[1],E(f)[1],E(f)[0]]),!T){let A=M=>v*(_[M]-.22);p(u.concreto,a(h,A(h),i.h[h]),a(h,A(h),b(h)),a(f,A(f),b(f)),a(f,A(f),i.h[f]),[[o[h],i.h[h]],[o[h],b(h)],[o[f],b(f)],[o[f],i.h[f]]]),p(u.concreto,a(h,A(h),b(h)),a(h,v*_[h],b(h)),a(f,v*_[f],b(f)),a(f,A(f),b(f)),[[o[h],0],[o[h],.22],[o[f],.22],[o[f],0]])}});let m=h>0&&Math.min(l(h-1),l(h))<yh;h>0&&m!==x&&p(u.concreto,a(h,-i.d[h],i.g[h]-1.2),a(h,i.e[h],i.g[h]-1.2),a(h,i.e[h],i.h[h]-.02),a(h,-i.d[h],i.h[h]-.02),[[0,i.g[h]],[i.e[h]+i.d[h],i.g[h]],[i.e[h]+i.d[h],i.h[h]],[0,i.h[h]]])}for(let[h,u]of[[0,0],[i.n-1,1]])if(i.lig[u]){let f=e(i.x[h],i.z[h]),d=Math.min(i.e[h],i.d[h]),p=i.h[h]+.005;for(let x=0;x<12;x++){let g=m=>[i.x[h]+d*Math.cos(m*Math.PI/6),p,i.z[h]+d*Math.sin(m*Math.PI/6)];Mh(f.pista,[i.x[h],p,i.z[h]],g(x),g(x+1),g(x+1),[[0,9,99],[0,9,99],[0,9,99],[0,9,99]])}}}for(let[i,s,o,a]of this.pilares){let l=e(i,s).concreto;for(let c=0;c<12;c++){let h=(u,f)=>[i+.55*Math.cos(u*Math.PI/6),f,s+.55*Math.sin(u*Math.PI/6)];Mh(l,h(c,o),h(c,a),h(c+1,a),h(c+1,o),[[c*.29,o],[c*.29,a],[c*.29+.29,a],[c*.29+.29,o]])}}let n=this.passarelas;for(let i=0;i<n.length;i+=9){let s=e(n[i],n[i+2]).concreto,o=[0,3,6].map(a=>[n[i+a],n[i+a+1],n[i+a+2]]);Mh(s,o[0],o[1],o[2],o[2],o.map(a=>[a[0]+a[2],a[1]]).concat([[0,0]]))}return[...t.values()]}monta(t,e){this.cena=new de,this.blocos=[];let n={vert:"attribute vec3 aV; varying vec3 vV;",vertCorpo:"vV=aV;"},i=a=>Object.fromEntries(Object.entries(a).map(([l,c])=>[l,{value:e[c]}])),s=t.material(`
      vec2 p=vP.xz; vec4 a=tx(tA,p*.28); vec3 an=tx(tAn,p*.28).rgb; float gr=fbm(p*.35+40.); cor=a.rgb*vec3(.50,.50,.505)*(.80+.42*gr); rel=(an.rg-.5)*vec2(1.3,-1.3); asp=.86;
      float w=vV.z, l=vV.y, aa=fwidth(l)+.01; float junta=smoothstep(.10,.04,abs(mod(vV.x,27.)-13.5)); cor*=1.-.6*junta*step(w,90.);
      float n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx; float linha=smoothstep(.07+aa,.07,min(abs(l-.45),abs(w-.45-l)));
      float meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.06+aa,.06,meio); cor=mix(cor,vec3(.62,.62,.60)*(.7+.5*a.r),max(linha,d0)*.85*step(w,90.));
    `,{...n,vert:n.vert,uniforms:i({tA:"asfalto",tAn:"asfalto_n"}),decl:"varying vec3 vV; uniform sampler2D tA,tAn;",side:Se}),o=t.material("vec2 u=vV.xy; vec4 c=tx(tC,u*.2); cor=c.rgb*vec3(1.9,2.0,2.1); cor*=.62+.6*fbm(vec2(u.x*.8,u.y*.15)); cor*=1.-.25*smoothstep(.03,.0,abs(mod(u.x,6.)-3.)); asp=.92; relN=vec3(0.,(texture2D(tCn,u*.2).g-.5)*.6,0.);",{...n,uniforms:i({tC:"concreto",tCn:"concreto_n"}),decl:"varying vec3 vV; uniform sampler2D tC,tCn;",side:Se});for(let a of this.geometrias())for(let[l,c]of[[a.pista,s],[a.concreto,o]])if(l.p.length){let h=new Qt;h.setAttribute("position",new Wt(l.p.map((f,d)=>d%3===0?f-a.x:d%3===2?f-a.z:f),3)),h.setAttribute("normal",new Wt(l.n,3)),h.setAttribute("aV",new Wt(l.v,3));let u=new Kt(h,c);u.position.set(a.x,0,a.z),u.updateMatrix(),u.matrixAutoUpdate=!1,u.castShadow=u.receiveShadow=!0,this.blocos.push(u),this.cena.add(u)}return this.cena}corta(t,e){for(let n of this.blocos||[])n.visible=Math.hypot(n.position.x-t.x,n.position.z-t.z)<e+350}},b0=()=>({p:[],n:[],v:[]});function Mh(r,t,e,n,i,s){let o=(a,l,c,h)=>{let u=l[0]-a[0],f=l[1]-a[1],d=l[2]-a[2],p=c[0]-a[0],x=c[1]-a[1],g=c[2]-a[2],m=[f*g-d*x,d*p-u*g,u*x-f*p],v=Math.hypot(...m);if(!(v<1e-6)){m=m.map(y=>y/v),m[1]<-.5&&r.cima&&(m=m.map(y=>-y));for(let[y,_]of[[a,h[0]],[l,h[1]],[c,h[2]]])r.p.push(...y),r.n.push(...m),r.v.push(_[0],_[1],_[2]??0)}};o(t,e,n,s),o(t,n,i,[s[0],s[2],s[3]])}var lr=(r,t,e)=>Math.min(e,Math.max(t,r)),S0=r=>Math.atan2(Math.sin(r),Math.cos(r));var ib={fora:[1/0,-.22,1.2],dentro:[2.5,-.7,.8],capo:[1.5,-.5,.6]},Sh=class{constructor(t=()=>null,e=()=>{}){this.guarda=t,this.avisa=e,this.visao="fora",this.alvoG=this.alvoA=this.giro=this.alt=0,this.parada=99,this.tras=!1,this.preso=!1,this.folga=1,this.alvoZ=this.z=lr(+t("camdist")||1,.55,3)}gira(t,e,n=1){let[i,s,o]=ib[this.visao];this.alvoG=lr(this.alvoG-t*.0032*n,-i,i),this.alvoA=lr(this.alvoA+e*.0032*.8*n,s,o),this.parada=0}zoom(t){this.alvoZ=lr(this.alvoZ*t,.55,3),this.guarda("camdist",this.alvoZ.toFixed(2))}centra(){this.giro=S0(this.giro),this.alvoG=this.alvoA=0}muda(t){this.visao=t,this.giro=this.alt=this.alvoG=this.alvoA=0}quadro(t,e,n,i){let s=a=>Math.abs(a||0)>.14?a:0;if(i&&i.axes.length>3&&(s(i.axes[2])||s(i.axes[3]))&&this.gira(s(i.axes[2])*t*800,s(i.axes[3])*t*600),(this.parada+=t)>3&&!this.segura&&!n&&e>3&&(this.alvoG||this.alvoA)){if(Math.abs(this.alvoG)>Math.PI){let l=S0(this.alvoG);this.giro+=l-this.alvoG,this.alvoG=l}let a=Math.exp(-t*1.6);this.alvoG*=a,this.alvoA*=a,Math.abs(this.alvoG)+Math.abs(this.alvoA)<.002&&(this.alvoG=this.alvoA=0)}let o=1-Math.exp(-t*22);this.giro+=(this.alvoG-this.giro)*o,this.alt+=(this.alvoA-this.alt)*o,this.z+=(this.alvoZ-this.z)*(1-Math.exp(-t*12))}get olhar(){return this.tras?Math.PI:this.giro}get altura(){return this.tras?0:this.alt}livre(t,e,n,i){let s=1,o=i.distanceTo(n),a=Math.ceil(o/.4);if(i.y-n.y<9&&!e.deck?.(n.x,n.z))for(let l=1;l<=a;l++){let c=l/a;if(c*o>1.2&&e.obstaculo(n.x+(i.x-n.x)*c,n.z+(i.z-n.z)*c)<.45){s=Math.min(1,Math.max(2.6/o,(l-1)/a));break}}return this.folga=s<this.folga?s:this.folga+(s-this.folga)*(1-Math.exp(-t*3)),this.folga}liga(t,e){let n=null,i=0,s=0,o=0,a=()=>{n=null,this.segura=!1,t.classList.remove("arrasta")};t.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("wheel",l=>{t.contains(l.target)&&(l.preventDefault(),e()&&this.zoom(Math.exp(lr(l.deltaY*(l.deltaMode?30:1),-120,120)*.0014)))},{passive:!1}),t.addEventListener("pointerdown",l=>{if(!(n!==null||!e())){if(l.button===1)return l.preventDefault(),this.centra();n=l.pointerId,i=l.clientX,s=l.clientY,o=0,this.segura=!0,this.preso||t.classList.add("arrasta")}}),addEventListener("pointermove",l=>{if(this.preso){l.pointerType==="mouse"&&this.gira(lr(l.movementX,-200,200),lr(l.movementY,-200,200),.8);return}if(l.pointerId!==n)return;let c=l.clientX-i,h=l.clientY-s;i=l.clientX,s=l.clientY,o+=Math.hypot(c,h),this.gira(c,h,l.pointerType==="mouse"?1.3:1.9)}),addEventListener("pointerup",l=>{if(l.pointerId===n&&(a(),!(l.pointerType!=="mouse"||l.button!==0))){if(this.preso)document.exitPointerLock();else if(o<5)try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}),addEventListener("pointercancel",l=>{l.pointerId===n&&a()}),addEventListener("blur",()=>{a(),this.tras=!1}),document.addEventListener("pointerlockchange",()=>{this.preso=document.pointerLockElement===t,this.avisa(this.preso)})}};var sb=new Set(["de","da","do","das","dos","e","mg","minas","gerais","brasil","no","numero","belo","horizonte","bh"]),za=new Set(["rua","avenida","praca","alameda","travessa","rodovia","estrada","beco","viaduto","largo","bairro"]),rb={r:"rua",av:"avenida",ave:"avenida",pc:"praca",pca:"praca",al:"alameda",tv:"travessa",trav:"travessa",rod:"rodovia",est:"estrada",bc:"beco",dr:"doutor",dra:"doutora",prof:"professor",profa:"professora",sta:"santa",sto:"santo",cel:"coronel",pres:"presidente",gov:"governador",eng:"engenheiro",pe:"padre",gal:"general",cap:"capitao",sen:"senador",dep:"deputado",des:"desembargador",min:"ministro",vl:"vila",jd:"jardim"},ob=r=>r.replace(/ph/g,"f").replace(/th/g,"t").replace(/z/g,"s").replace(/y/g,"i").replace(/([a-z])\1/g,"$1"),ab=r=>r.replace(/\b\d{5}-?\d{3}\b/g," ").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(t=>rb[t]??t),cd=r=>{let t=ab(r),e=t.filter(n=>!sb.has(n));return(e.length?e:t).map(n=>za.has(n)?n:ob(n))};function cb(r){let t=[],e=0,n=0,i=0;for(let s=0;s<r.length;s+=3)e+=r[s],n+=r[s+1],i+=r[s+2],t.push({num:e,x:n,z:i});return t}function lb(r,t){let e=[...r.nome],n=0,i=0,s=null;for(let o of t){let a=/^\d+$/.test(o),l=e.indexOf(o),c=l>=0||a?l:e.findIndex(h=>h.startsWith(o));if(c>=0)e.splice(c,1),n+=l>=0?10:6,i++;else if(r.tipos.includes(o))n+=4;else if(a)s??=+o;else if(za.has(o))n-=4;else if(r.lugar.some(h=>h.startsWith(o)))n+=3;else return null}return i?{pontos:n-3*e.length,pedido:s}:null}function ld(r,t=[]){let e=(i,s,o,a)=>{let l=cd(s);return{tipo:i,n:s,sub:o,d:a,tipos:i==="bairro"?["bairro"]:l.filter(c=>za.has(c)),nome:l.filter(c=>!za.has(c)),lugar:i==="rua"?cd(o):[]}},n=[...t.map(([i,s,o])=>e("bairro",i,"bairro",[s,o])),...(r?.lugares||[]).map(([i,s,o,a])=>e("lugar",i,s,[o,a])),...(r?.ruas||[]).map(([i,s,o])=>e("rua",i,s,o))];return i=>{let s=cd(i);if(!s.some(a=>a.length>=2&&!za.has(a)))return[];let o=[];for(let a of n){let l=lb(a,s);!l||l.pedido!==null&&a.tipo!=="rua"||o.push({it:a,pedido:l.pedido,pontos:l.pontos+(a.tipo==="rua"?Math.min(2,a.d.length/600):a.tipo==="lugar"?3.5:3)})}return o.sort((a,l)=>l.pontos-a.pontos).slice(0,500).map(({it:a,pedido:l,pontos:c})=>{if(a.tipo!=="rua")return{nome:a.n,sub:a.sub,x:a.d[0],z:a.d[1],pontos:c};let h=cb(a.d),u=l===null?h[h.length>>1]:h.reduce((p,x)=>Math.abs(x.num-l)<Math.abs(p.num-l)?x:p),f=l===null?0:Math.abs(u.num-l),d=[f?u.num?`o ${l} n\xE3o aparece; o mais perto \xE9 o ${u.num}`:"rua sem numera\xE7\xE3o":"",a.sub].filter(Boolean).join(" \xB7 ");return{nome:a.n+(l!==null&&u.num?", "+u.num:""),sub:d,x:u.x,z:u.z,rua:a.n,pontos:c-(f?2+Math.min(5,f/50):0)}}).sort((a,l)=>l.pontos-a.pontos).slice(0,7)}}var T0=[4,4,3.4,3,2.6,2,1.6,1.3],hb=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],ub=4,E0=9,fb=`#mapao{position:fixed;inset:0;z-index:20;background:#1d2026;pointer-events:auto;opacity:1}#mapao canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#mapao canvas:active{cursor:grabbing}
#mapao .topo{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:12px;right:12px;display:flex;gap:8px;max-width:560px;margin:0 auto}#mapao .busca{flex:1;min-width:0;position:relative}
#mapao input{width:100%;height:48px;padding:0 14px;border:0;border-radius:10px;font:700 16px Overpass,system-ui,sans-serif;background:#fff;color:#111214;user-select:text;-webkit-user-select:text}#mapao input::placeholder{color:#5c616b;opacity:1}#mapao input:focus-visible{outline:3px solid var(--lar,#ff6a13)}
#mapao button{min-width:48px;height:48px;padding:0 14px;border-radius:10px;background:#0b0d11;color:#fff;pointer-events:auto}
#mapao ul{position:absolute;top:54px;left:0;right:0;margin:0;padding:0;list-style:none;background:#fff;color:#111214;border-radius:10px;overflow:auto;max-height:min(420px,calc(100dvh - 90px));box-shadow:0 8px 30px rgba(0,0,0,.5)}#mapao li{min-height:48px;padding:8px 14px;cursor:pointer;font-weight:700;line-height:1.25}#mapao li+li{border-top:1px solid #e4e6ea}#mapao li small{display:block;font-weight:500;font-size:14px;color:#4b505a}#mapao li[aria-selected=true]{background:#ffe3d1}#mapao li.nada{cursor:default;font-weight:500}
#mapao .zoom{position:absolute;right:12px;bottom:calc(env(safe-area-inset-bottom) + 16px);display:grid;gap:8px}#mapao .zoom button{font-size:24px;padding:0}#mapao .zoom svg{width:22px;height:22px;display:block;margin:auto}
@media(max-width:560px){#mapao .topo{left:8px;right:8px}}`,ni=(r,t={},...e)=>{let n=Object.assign(document.createElement(r),t);return n.append(...e),n},Th=class{constructor({nav:t,cid:e,indice:n,bairros:i,vai:s,enderecos:o,seta:a,trilha:l,alvo:c}){Object.assign(this,{nav:t,cid:e,bairros:i,vai:s,enderecos:o,seta:a,trilha:l,alvo:c,tela:null,busca:null}),document.head.append(ni("style",{textContent:fb}));let h=e;this.lim=[h.ox-h.cx,h.cy-h.y1,h.x1-h.cx,h.cy-h.oy],this.quads=n.map(f=>{let[d,p]=f.split("_").map(Number);return[h.ox+d*h.lado-h.cx,h.cy-h.oy-(p+1)*h.lado]});let u=t.P;this.ar=T0.map(()=>[]);for(let f of t.E){let d=1e9,p=1e9,x=-1e9,g=-1e9;for(let m=f.p0;m<f.p1;m++){let v=u[2*m]/2,y=u[2*m+1]/2;d=Math.min(d,v),x=Math.max(x,v),p=Math.min(p,y),g=Math.max(g,y)}this.ar[Math.min(7,f.cl)].push({a:f,x0:d,z0:p,x1:x,z1:g})}}abre(t){if(this.tela)return;this.onde=t,this.cv=ni("canvas",{title:"Toque onde quer dirigir"}),this.cx=this.cv.getContext("2d"),this.campo=ni("input",{type:"search",placeholder:"Rua e n\xFAmero, bairro ou lugar",autocomplete:"off",spellcheck:!1,enterKeyHint:"go"}),this.lista=ni("ul",{id:"achados",hidden:!0});for(let[l,c]of Object.entries({role:"combobox","aria-label":"Buscar endere\xE7o, bairro ou lugar","aria-controls":"achados","aria-expanded":"false"}))this.campo.setAttribute(l,c);this.lista.setAttribute("role","listbox");let e=(l,c,h)=>{let u=ni("button",{type:"button",innerHTML:l,onclick:h});return u.setAttribute("aria-label",c),u},n=l=>this.zoom(l,innerWidth/2,innerHeight/2);this.tela=ni("div",{id:"mapao"},this.cv,ni("div",{className:"zoom"},e("+","Aproximar",()=>n(1.8)),e("\u2212","Afastar",()=>n(1/1.8)),e('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="6"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>',"Onde estou",()=>{[this.x,this.z]=this.onde,this.s=Math.max(this.s,.35),this.pede()})),ni("div",{className:"topo"},ni("div",{className:"busca"},this.campo,this.lista),e("Fechar","Fechar o mapa",()=>this.fecha()))),document.body.append(this.tela),this.gestos(),this.digita(),this.redim=()=>this.ajusta(),addEventListener("resize",this.redim);let[i,s,o,a]=this.lim;this.x=(i+o)/2,this.z=(s+a)/2,this.s=0,this.ajusta(),this.enderecos().then(l=>this.busca=ld(l,this.bairros)).catch(()=>this.busca=ld(null,this.bairros)).then(()=>{this.tela&&this.campo.value&&this.mostra()})}fecha(){if(!this.tela)return;let t=this.tela;this.tela=null,removeEventListener("resize",this.redim),cancelAnimationFrame(this.raf),this.raf=0,t.remove()}ajusta(){let t=this.dpr=Math.min(2,devicePixelRatio||1),[e,n,i,s]=this.lim;this.W=innerWidth,this.H=innerHeight,this.cv.width=this.W*t,this.cv.height=this.H*t,this.min=Math.min((this.W-24)/(i-e),(this.H-96)/(s-n)),this.s=Math.max(this.s,this.min),this.pede()}mundo(t,e){return[this.x+(t-this.W/2)/this.s,this.z+(e-this.H/2)/this.s]}zoom(t,e,n){let[i,s]=this.mundo(e,n);this.s=Math.min(ub,Math.max(this.min,this.s*t)),this.x=i-(e-this.W/2)/this.s,this.z=s-(n-this.H/2)/this.s,this.pede()}gestos(){let t=this.cv,e=new Map,n=0;t.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Math.exp(-Math.max(-120,Math.min(120,s.deltaY*(s.deltaMode?30:1)))*.0032),s.clientX,s.clientY)},{passive:!1}),t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),e.size||(n=0),e.set(s.pointerId,[s.clientX,s.clientY]),e.size>1&&(n=99),this.campo.blur(),this.lista.hidden=!0}),t.addEventListener("pointermove",s=>{let o=e.get(s.pointerId);if(!o)return;let a=[s.clientX,s.clientY],l=a[0]-o[0],c=a[1]-o[1];if(n+=Math.hypot(l,c),e.size===1){e.set(s.pointerId,a),n>E0&&(this.x-=l/this.s,this.z-=c/this.s,this.pede());return}let h=[...e].find(([d])=>d!==s.pointerId)[1],u=Math.hypot(o[0]-h[0],o[1]-h[1]),f=Math.hypot(a[0]-h[0],a[1]-h[1]);e.set(s.pointerId,a),this.x-=l/2/this.s,this.z-=c/2/this.s,u>5&&this.zoom(f/u,(a[0]+h[0])/2,(a[1]+h[1])/2)});let i=s=>{if(!e.delete(s.pointerId)||e.size||s.type!=="pointerup"||n>E0)return;let[o,a]=this.mundo(s.clientX,s.clientY);this.vaiPara({x:o,z:a})};for(let s of["pointerup","pointercancel"])t.addEventListener(s,i)}vaiPara(t){this.fecha(),this.vai(t.x,t.z,t)}digita(){let t=this.campo,e;t.addEventListener("input",()=>{clearTimeout(e),e=setTimeout(()=>this.tela&&this.mostra(),90)}),t.addEventListener("focus",()=>{t.value&&this.mostra()});for(let n of["keyup","keypress"])t.addEventListener(n,i=>i.stopPropagation());t.addEventListener("keydown",n=>{if(n.stopPropagation(),n.key==="Escape")return this.fecha();if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let i=this.achados?.length||0;i&&this.marca((this.sel+(n.key==="ArrowDown"?1:i-1))%i)}if(n.key==="Enter"){clearTimeout(e);let i=this.sel;this.mostra();let s=this.achados?.[i]||this.achados?.[0];s&&this.vaiPara(s)}})}mostra(){let t=this.campo.value.trim(),e=this.lista,n=i=>e.replaceChildren(ni("li",{className:"nada",textContent:i}));if(this.achados=[],this.sel=0,e.hidden=t.length<2,this.campo.setAttribute("aria-expanded",!e.hidden),!e.hidden){if(!this.busca)return n("Carregando os endere\xE7os\u2026");if(this.achados=this.busca(t),!this.achados.length)return n("N\xE3o achei. Confira o nome ou toque no mapa.");e.replaceChildren(...this.achados.map((i,s)=>{let o=ni("li",{id:"ach"+s,onclick:()=>this.vaiPara(i)},i.nome,ni("small",{textContent:i.sub}));return o.setAttribute("role","option"),o})),this.marca(0)}}marca(t){this.sel=t,[...this.lista.children].forEach((e,n)=>e.setAttribute("aria-selected",n===t)),this.campo.setAttribute("aria-activedescendant","ach"+t),this.lista.children[t]?.scrollIntoView({block:"nearest"})}pede(t=!1){this.tela&&(clearTimeout(this.fim),t||(this.fim=setTimeout(()=>this.pede(!0),140)),this.raf||=requestAnimationFrame(()=>{this.raf=0,this.tela&&this.desenha(t)}))}desenha(t){let[e,n,i,s]=this.lim;this.x=Math.min(i,Math.max(e,this.x)),this.z=Math.min(s,Math.max(n,this.z)),this.s<=this.min*1.001&&(this.x=(e+i)/2,this.z=(n+s)/2-30/this.s);let o=this.cx,a=this.dpr,l=this.s,c=l*a,h=this.nav.P,[u,f]=this.mundo(0,0),[d,p]=this.mundo(this.W,this.H),x=b=>b.x1>u&&b.x0<d&&b.z1>f&&b.z0<p,g=this.cid.lado;o.setTransform(1,0,0,1,0,0),o.fillStyle="#1d2026",o.fillRect(0,0,this.cv.width,this.cv.height),o.fillStyle="#34383f";for(let[b,E]of this.quads)b+g>u&&b<d&&E+g>f&&E<p&&o.fillRect((b-u)*c,(E-f)*c,g*c+1,g*c+1);o.lineCap=o.lineJoin="round";let m=Math.min(1,Math.max(0,Math.log(l/.03)/Math.log(40)));for(let b=7;b>=0;b--)if(!(!t&&l<.12&&b>4)){o.strokeStyle=hb[b],o.globalAlpha=b<5?.95:.45+.5*m,o.lineWidth=Math.max(.6,T0[b]*(.35+1.1*m)*a,(b<5?9:6)*c*m),o.beginPath();for(let E of this.ar[b])if(x(E))for(let A=E.a.p0;A<E.a.p1;A++){let M=(h[2*A]/2-u)*c,S=(h[2*A+1]/2-f)*c;A===E.a.p0?o.moveTo(M,S):o.lineTo(M,S)}o.stroke()}o.globalAlpha=1,o.textAlign="center",o.textBaseline="middle";let v=[],y=(b,E,A,M)=>v.some(S=>Math.abs(S[0]-b)<S[2]+A&&Math.abs(S[1]-E)<S[3]+M)?!1:(v.push([b,E,A,M]),!0),_=(b,E,A,M=0)=>{o.save(),o.translate(E,A),o.rotate(M),o.strokeStyle="rgba(16,18,22,.88)",o.lineWidth=3.5*a,o.strokeText(b,0,0),o.fillText(b,0,0),o.restore()},T=b=>[(b[0]-u)*c,(b[1]-f)*c];if(this.lento?.desenhaTudo(o,T,2.6*a),this.trilha?.(o,this.pts,T,5*a),this.fimRota&&this.alvo?.(o,...T(this.fimRota),9*a),this.onde&&this.seta(o,(this.onde[0]-u)*c,(this.onde[1]-f)*c,this.onde[2],10*a),o.fillStyle="#fff",o.font=`700 ${Math.round((12+4*m)*a)}px Overpass, system-ui, sans-serif`,l<1.2)for(let[b,E,A,M]of this.bairros){if(Math.sqrt(M)*100*l<24)break;let S=(E-u)*c,I=(A-f)*c,R=o.measureText(b).width/2+5*a;S>R&&S<this.cv.width-R&&I>0&&I<this.cv.height&&y(S,I,R,10*a)&&_(b,S,I)}if(l>.3&&t){o.font=`500 ${13*a}px Overpass, system-ui, sans-serif`,o.fillStyle="#ffe9c9";let b=new Map;this.ar.forEach((E,A)=>{if(l>(A<5?.3:.7))for(let M of E)x(M)&&this.nomeDaRua(M,o,c,u,f,b,y,_)})}}nomeDaRua({a:t},e,n,i,s,o,a,l){let c=this.nav.nomes[t.nome];if(!c)return;let h=this.nav.P,u=this.dpr,f=0,d=0;for(let b=t.p0;b<t.p1-1;b++){let E=Math.hypot(h[2*b+2]-h[2*b],h[2*b+3]-h[2*b+1]);E>f&&(f=E,d=b)}let p=e.measureText(c).width;if(f/2*n<p*.8)return;let x=((h[2*d]+h[2*d+2])/4-i)*n,g=((h[2*d+1]+h[2*d+3])/4-s)*n,m=o.get(c)||[];if(m.some(([b,E])=>Math.hypot(b-x,E-g)<320*u))return;let v=Math.atan2(h[2*d+3]-h[2*d+1],h[2*d+2]-h[2*d]);v>Math.PI/2&&(v-=Math.PI),v<-Math.PI/2&&(v+=Math.PI);let y=Math.abs(Math.cos(v)),_=Math.abs(Math.sin(v)),T=8*u;a(x,g,p/2*y+T*_,p/2*_+T*y)&&(o.set(c,[...m,[x,g]]),l(c,x,g,v))}};var Eh=[130,220,380,650,1100],w0=[4,4,3.4,3,2.6,2,1.6,1.3],db=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],wh=class{constructor(t,e,n,i,s,o,a){this.nav=t,this.t=9,this.guarda=a,this.z=Eh[+a("zoom")]&&a("zoom")!==null?+a("zoom"):2,this.mapa=new Th({nav:t,cid:e,indice:n,bairros:s,vai:i,enderecos:o,seta:C0,trilha:A0,alvo:R0});let l=matchMedia("(pointer: coarse)").matches,c=l?104:168;this.cv=Object.assign(document.createElement("canvas"),{width:c*2,height:c*2,title:"Abrir o mapa de BH"}),Object.assign(this.cv.style,{position:"fixed",width:c+"px",height:c+"px",borderRadius:"50%",cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.45)",border:"2px solid rgba(255,255,255,.75)",background:"#2b2f36",...l?{left:"12px",top:"calc(env(safe-area-inset-top) + 64px)"}:{right:"16px",bottom:"16px"}}),this.cv.className="ui",this.cv.addEventListener("click",()=>this.mapa.abre(this.ultimo)),this.cv.addEventListener("wheel",f=>{f.preventDefault(),Math.abs(this.roda=(this.roda||0)+f.deltaY)>60&&(this.zoom(Math.sign(this.roda)),this.roda=0)},{passive:!1});let h=document.getElementById("aviso");h?h.before(this.cv):document.body.append(this.cv),this.cx=this.cv.getContext("2d");let u=document.createElement("div");u.className="ui",Object.assign(u.style,{position:"fixed",display:"grid",gap:"6px",...l?{left:c+20+"px",top:"calc(env(safe-area-inset-top) + 70px)"}:{right:c+26+"px",bottom:"52px"}}),this.bts=[["+","Aproximar o mapa",-1],["\u2212","Afastar o mapa",1]].map(([f,d,p])=>{let x=Object.assign(document.createElement("button"),{type:"button",textContent:f,onclick:()=>{this.zoom(p),x.blur()}});return x.setAttribute("aria-label",d),Object.assign(x.style,{width:"44px",height:"44px",borderRadius:"50%",background:"rgba(12,14,18,.72)",fontSize:"22px",padding:0}),u.append(x),x}),this.cv.before(u),this.zoom(0)}zoom(t){this.z=Math.min(Eh.length-1,Math.max(0,this.z+t)),this.t=9,t&&this.guarda("zoom",this.z),this.bts.forEach((e,n)=>e.style.opacity=this.z===(n?Eh.length-1:0)?.4:1)}quadro(t,e,n,i){if((this.t+=t)<1/6)return;this.t=0;let s=Eh[this.z],o=this.cx,a=this.cv.width,l=a/2/s,c=Math.min(1.5,Math.max(.55,(380/s)**.6)),h=this.nav.P;o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(a/2,a/2,a/2,0,7),o.clip(),o.fillStyle="#2b2f36",o.fillRect(0,0,a,a),o.lineCap=o.lineJoin="round";let u=new Set,f=w0.map(()=>[]);for(let d=-s;d<=s+50;d+=50)for(let p=-s;p<=s+50;p+=50)for(let x of this.nav.grade.get(this.nav.cel(e+d,n+p))||[])u.has(x.id)||(u.add(x.id),f[Math.min(7,x.cl)].push(x));for(let d=7;d>=0;d--){o.strokeStyle=db[d],o.lineWidth=w0[d]*c*a/200,o.beginPath();for(let p of f[d])for(let x=p.p0;x<p.p1;x++){let g=a/2+(h[2*x]/2-e)*l,m=a/2+(h[2*x+1]/2-n)*l;x===p.p0?o.moveTo(g,m):o.lineTo(g,m)}o.stroke()}if(this.lento?.desenha(o,e,n,s,d=>[a/2+(d[0]-e)*l,a/2+(d[1]-n)*l],3.2*c*a/200),A0(o,this.trilha,d=>[a/2+(d[0]-e)*l,a/2+(d[1]-n)*l],a/34),this.fim){let d=(this.fim[0]-e)*l,p=(this.fim[1]-n)*l,x=Math.hypot(d,p),g=a/2-a/16;x>g&&(d*=g/x,p*=g/x),R0(o,a/2+d,a/2+p,a/26)}C0(o,a/2,a/2,i,a/18),o.restore()}segue(t,e){this.trilha=this.mapa.pts=t,this.fim=this.mapa.fimRota=e}mostra(t){this.lento=this.mapa.lento=t}onde(t,e,n){this.ultimo=[t,e,n],this.mapa.onde=this.ultimo}some(t){this.cv.style.display=t?"none":""}};function A0(r,t,e,n){t?.length&&(r.save(),r.lineCap=r.lineJoin="round",r.beginPath(),t.forEach((i,s)=>r[s?"lineTo":"moveTo"](...e(i))),r.strokeStyle="rgba(20,12,6,.8)",r.lineWidth=n*1.7,r.stroke(),r.strokeStyle="#ff6a13",r.lineWidth=n,r.stroke(),r.restore())}function R0(r,t,e,n){r.beginPath(),r.arc(t,e,n,0,7),r.fillStyle="#fff",r.fill(),r.beginPath(),r.arc(t,e,n*.55,0,7),r.fillStyle="#ff6a13",r.fill()}function C0(r,t,e,n,i){let s=Math.sin(n),o=Math.cos(n);r.beginPath(),r.moveTo(t+s*i*1.3,e+o*i*1.3),r.lineTo(t-s*i*.8+o*i*.8,e-o*i*.8-s*i*.8),r.lineTo(t-s*i*.35,e-o*i*.35),r.lineTo(t-s*i*.8-o*i*.8,e-o*i*.8+s*i*.8),r.closePath(),r.fillStyle="#ff7a1a",r.strokeStyle="#fff",r.lineWidth=i/4,r.fill(),r.stroke()}var Ah=class{constructor(t,e){let[n,i]=t.n,s=ee(t.h,Int16Array),o=new Float32Array(n*i*3),a=new Uint32Array((n-1)*(i-1)*6);for(let d=0;d<i;d++)for(let p=0;p<n;p++){let x=d*n+p;o[3*x]=t.x0+p*t.passo,o[3*x+1]=s[x]/10-1,o[3*x+2]=t.z0+d*t.passo}let l=0;for(let d=0;d<i-1;d++)for(let p=0;p<n-1;p++){let x=d*n+p,g=x+1,m=x+n,v=m+1;a.set([x,m,g,g,m,v],l),l+=6}let c=16,h=[];for(let d=0;d<i-1;d+=c)for(let p=0;p<n-1;p+=c)h.push([d,p]);let u=new Qt;u.setAttribute("position",new xe(o,3)),u.setIndex(new xe(a,1)),u.computeVertexNormals(),this.c=e,this.nx=Math.round((e.x1-e.ox)/e.lado),this.ny=Math.round((e.y1-e.oy)/e.lado),this.mask=new Qe(new Uint8Array(this.nx*this.ny),this.nx,this.ny,ys),this.mask.needsUpdate=!0;let f=new Si({color:8157807});f.onBeforeCompile=d=>{Object.assign(d.uniforms,{uMask:{value:this.mask},uGrade:{value:new he(e.cx-e.ox,e.cy-e.oy,e.lado,0)},uN:{value:new Pt(this.nx,this.ny)}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMundo = (modelMatrix * vec4(position, 1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN;`).replace("void main() {",`void main() {
  vec2 q = floor(vec2(vMundo.x + uGrade.x, uGrade.y - vMundo.z) / uGrade.z);
  if (texture2D(uMask, (q + .5) / uN).r > .5) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .85 + .3 * fract(sin(dot(floor(vMundo.xz / 37.), vec2(12.9898, 78.233))) * 43758.5453);`)},f.customProgramCacheKey=()=>"horizonte",this.cena=new de,this.chaves="";for(let[d,p]of h){let x=[],g=new Ke,m=new O;for(let _=d;_<Math.min(i-1,d+c);_++){let T=(_*(n-1)+p)*6,b=(_*(n-1)+Math.min(n-1,p+c))*6;for(let E=T;E<b;E++)x.push(a[E]),g.expandByPoint(m.fromArray(o,a[E]*3))}let v=new Qt;v.setAttribute("position",u.attributes.position),v.setAttribute("normal",u.attributes.normal),v.setIndex(new xe(new Uint32Array(x),1)),v.boundingBox=g,v.boundingSphere=g.getBoundingSphere(new Je);let y=new Kt(v,f);y.renderOrder=-1,y.matrixAutoUpdate=!1,this.cena.add(y)}}atualiza(t){let e=t.slice().sort().join();if(e===this.chaves)return;this.chaves=e;let n=this.mask.image.data;n.fill(0);for(let i of t){let[s,o]=i.split("_").map(Number);s>=0&&o>=0&&s<this.nx&&o<this.ny&&(n[o*this.nx+s]=255)}this.mask.needsUpdate=!0}},Rh=class{constructor(t,e,n,i=2600){let s=ee(t.d,Int16Array),o=n?350:0,a=new qt,l=new an,c=new O(0,1,0),h=new It,u=[];for(let g=0;g<s.length;g+=7)s[g+5]>=o&&u.push(g);let f=new bn(1,1,1).translate(0,.5,0),d=new Si,p=e.c;d.onBeforeCompile=g=>{Object.assign(g.uniforms,{uMask:{value:e.mask},uGrade:{value:new he(p.cx-p.ox,p.cy-p.oy,p.lado,i)},uN:{value:new Pt(e.nx,e.ny)}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN; varying float vAndar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 cIn = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; vec2 q = floor(vec2(cIn.x + uGrade.x, uGrade.y - cIn.z) / uGrade.z);
  vAndar = transformed.y * instanceMatrix[1][1] / 3.1;
  if (texture2D(uMask, (q + .5) / uN).r > .5 || distance(cIn, cameraPosition) > uGrade.w) transformed = vec3(0.);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vAndar;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .82 + .18 * step(.35, fract(vAndar));`)},d.customProgramCacheKey=()=>"silhuetas";let x=new Map;for(let g of u){let m=Math.floor(s[g]/1e3)*4096+Math.floor(s[g+1]/1e3);(x.get(m)||x.set(m,[]).get(m)).push(g)}this.cena=new de,this.longe=i;for(let g of x.values()){let m=new Nn(f,d,g.length);g.forEach((v,y)=>{l.setFromAxisAngle(c,s[v+4]/100),a.compose(new O(s[v],s[v+6]/10-.5,s[v+1]),l,new O(Math.max(4,s[v+2]/10),s[v+5]/10+.5,Math.max(4,s[v+3]/10))),m.setMatrixAt(y,a);let _=Math.sin(v*12.9898)*43758.5453%1;h.setHSL(.09+.05*_,.08+.1*Math.abs(_),.55+.2*Math.abs(_)),m.setColorAt(y,h)}),m.computeBoundingSphere(),m.matrixAutoUpdate=!1,this.cena.add(m)}}corta(t){for(let e of this.cena.children)e.visible=e.boundingSphere.center.distanceTo(t)-e.boundingSphere.radius<this.longe}};var es={carro:{meia:.86,frente:1.98,tras:-2.3,eixoF:1.16,eixoT:-1.47,massa:1060,chance:38},hatch:{meia:.84,frente:1.9,tras:-1.95,eixoF:1.22,eixoT:-1.25,massa:980,chance:22},utilitario:{meia:.9,frente:2.1,tras:-2.2,eixoF:1.32,eixoT:-1.35,massa:1400,chance:16},moto:{meia:.36,frente:.95,tras:-1,eixoF:.66,eixoT:-.63,massa:190,chance:14,anda:1.12},onibus:{meia:1.25,frente:5.9,tras:-5.9,eixoF:3.3,eixoT:-2.9,massa:14e3,chance:6,anda:.8,classe:4,acel:.7},caminhao:{meia:1.15,frente:3.4,tras:-3.6,eixoF:2.3,eixoT:-2.1,massa:7e3,chance:4,anda:.82,classe:4,acel:.7}},hd=[[.86,.86,.84],[.86,.86,.84],[.86,.86,.84],[.42,.44,.46],[.42,.44,.46],[.6,.62,.64],[.6,.62,.64],[.025,.027,.03],[.025,.027,.03],[.36,.02,.025],[.03,.07,.22],[.22,.16,.09]],pb=[[.03,.16,.42],[.5,.33,.02],[.02,.24,.1],[.45,.05,.04]],I0=(r,t)=>r==="onibus"?pb[t*4|0]:r==="caminhao"?hd[t*7|0]:hd[t*hd.length|0],xo=[.02,.028,.035,0],ii=[.018,.018,.02,0],si=[1,1,1,1],L0=[.3,.31,.32,0],go=[.72,.72,.7,0],ud=[.42,.45,.48,0],fd=[.4,.012,.012,0],Yn=class{constructor(){this.p=[],this.c=[],this.l=[]}face(t,e,n=0){for(let i=1;i<t.length-1;i++)for(let s of[t[0],t[i],t[i+1]])this.p.push(...s),this.c.push(...e),this.l.push(n)}caixa(t,e,n,i,s,o,a,l){let c=(u,f,d)=>[u?e:t,f?i:n,d?o:s],h=(...u)=>this.face(u.map(f=>c(...f)),a,l);h([0,0,1],[1,0,1],[1,1,1],[0,1,1]),h([1,0,0],[0,0,0],[0,1,0],[1,1,0]),h([1,0,1],[1,0,0],[1,1,0],[1,1,1]),h([0,0,0],[0,0,1],[0,1,1],[0,1,0]),h([0,1,1],[1,1,1],[1,1,0],[0,1,0])}roda(t,e,n,i){let o=Math.sign(t),a=l=>[Math.cos(l/12*6.2832)*n,Math.sin(l/12*6.2832)*n];for(let l=0;l<12;l++){let[c,h]=a(l),[u,f]=a(l+1),d=t,p=t-o*i,x=[[d,n+h,e+c],[d,n+f,e+u],[p,n+f,e+u],[p,n+h,e+c]];this.face(o>0?x:x.reverse(),ii);let g=[[d,n,e],[d,n+f,e+u],[d,n+h,e+c]],m=[[d+o*.01,n,e],[d+o*.01,n+f*.62,e+u*.62],[d+o*.01,n+h*.62,e+c*.62]];this.face(o>0?g:g.reverse(),ii),this.face(o>0?m:m.reverse(),L0)}}casco(t){let e=([a,l,c,h,u,f])=>[[u*.9,l,a],[u,l+(c-l)*.45,a],[u*.97,c,a],[f,Math.max(c,h-.06),a],[f*.86,Math.max(c,h),a]],n=t.map(e),i=a=>[-a[0],a[1],a[2]];for(let a=0;a<t.length-1;a++){let l=n[a],c=n[a+1],h=(d=>d[3]-d[2]>.1),u=h(t[a])&&h(t[a+1]),f=h(t[a])!==h(t[a+1]);for(let d=0;d<4;d++){let p=d===2&&(u||f)?xo:si;this.face([l[d],l[d+1],c[d+1],c[d]],p),this.face([i(c[d]),i(c[d+1]),i(l[d+1]),i(l[d])],p)}this.face([l[4],i(l[4]),i(c[4]),c[4]],f?xo:si),this.face([l[0],c[0],i(c[0]),i(l[0])],ii)}let s=n.at(-1),o=n[0];this.face([...s,...[...s].reverse().map(i)],si),this.face([...[...o].reverse(),...o.map(i)],si)}geo(){let t=new Qt;return t.setAttribute("position",new Wt(this.p,3)),t.setAttribute("aCor",new Wt(this.c,4)),t.setAttribute("aLuz",new Wt(this.l,1)),Pm(t,.75)}},Ui=(r,t,e,n,i,s,o=.16,a=.09)=>{for(let l of[-1,1])r.face([[l*t-o,e-a,n],[l*t+o,e-a,n],[l*t+o,e+a,n],[l*t-o,e+a,n]],ud,1),r.face([[l*t+o*.7,i-a,s],[l*t-o*.7,i-a,s],[l*t-o*.7,i+a,s],[l*t+o*.7,i+a,s]],fd,2)},P0={hatch(){let r=new Yn;r.casco([[-1.93,.34,.84,.84,.74,.6],[-1.86,.24,.95,.95,.8,.62],[-1.52,.22,.98,1.42,.84,.62],[-1.1,.22,.98,1.5,.84,.64],[.1,.22,.95,1.5,.84,.64],[.42,.22,.95,1.44,.84,.62],[1.12,.22,.93,.93,.84,.66],[1.7,.24,.8,.8,.8,.62],[1.9,.34,.66,.66,.7,.56]]);for(let t of[-.85,.85])for(let e of[1.22,-1.25])r.roda(t,e,.31,.2);return Ui(r,.55,.66,1.905,.86,-1.94),r.caixa(-.36,.36,.52,.62,1.86,1.912,ii),r.caixa(-.62,.62,.34,.44,1.84,1.9,ii),r.caixa(-.2,.2,.45,.54,-1.95,-1.9,go),r.caixa(-.6,.6,.34,.44,-1.94,-1.88,ii),r.geo()},utilitario(){let r=new Yn;r.casco([[-2.18,.42,.98,.98,.82,.66],[-2.12,.3,1.05,1.05,.88,.68],[-1.95,.28,1.08,1.58,.9,.68],[-1.5,.28,1.08,1.68,.9,.7],[.2,.28,1.05,1.68,.9,.7],[.5,.28,1.05,1.62,.9,.68],[1.15,.28,1.05,1.05,.9,.74],[1.92,.3,.98,.98,.87,.72],[2.1,.42,.78,.78,.78,.64]]);for(let t of[-.91,.91])for(let e of[1.32,-1.35])r.roda(t,e,.36,.23);Ui(r,.62,.8,2.105,1,-2.19),r.caixa(-.36,.36,.5,.7,2.08,2.11,ii);for(let t of[-.6,.58])r.caixa(t,t+.03,1.7,1.74,-1.5,.1,ii);return r.geo()},onibus(){let r=new Yn,t=1.25;r.caixa(-t,t,.35,1.15,-5.9,5.9,si),r.caixa(-t*.985,t*.985,1.15,2.35,-5.85,5.85,xo),r.caixa(-t,t,2.35,3.05,-5.9,5.9,go),r.caixa(-.9,.9,3.05,3.25,-2.5,1.5,L0);for(let e=-5.9;e<5.8;e+=1.45)for(let n of[-1,1])r.caixa(Math.min(n*t,n*t*.97),Math.max(n*t,n*t*.97),1.15,2.35,e,e+.12,go);r.caixa(-.95,.95,2.45,2.85,5.9,5.93,ii),r.caixa(-.8,.8,2.53,2.77,5.93,5.94,[.9,.45,.05,0],1);for(let e of[-1.26,1.26])for(let n of[3.3,-2.9])r.roda(e,n,.48,.3);return Ui(r,.95,.72,5.91,.9,-5.91,.17,.12),r.geo()},caminhao(){let r=new Yn;r.caixa(-1.05,1.05,.55,1.45,1.75,3.4,si),r.caixa(-1.03,1.03,1.45,2.15,1.85,3.25,xo),r.caixa(-1.05,1.05,2.15,2.3,1.75,3.25,si),r.caixa(-1.05,1.05,1.45,2.2,1.7,1.95,si),r.caixa(-1.15,1.15,.95,3.05,-3.6,1.6,go),r.caixa(-.5,.5,.55,.95,-3.5,1.8,ii);for(let t of[-1.1,1.1])for(let e of[2.3,-2.1])r.roda(t,e,.44,.3);return Ui(r,.8,.85,3.41,.8,-3.61,.15,.1),r.geo()}},mb={carro(){let r=new Yn;return r.casco([[-2.28,.25,.92,.92,.84,.62],[-1.5,.25,.95,.95,.86,.62],[-1,.25,.95,1.43,.86,.62],[.1,.25,.95,1.43,.86,.62],[.8,.25,.92,.92,.86,.62],[1.96,.28,.72,.72,.78,.6]]),Ui(r,.62,.66,1.99,.8,-2.3),r.geo()},hatch(){let r=new Yn;return r.casco([[-1.92,.25,.92,.92,.82,.62],[-1.5,.25,.95,1.46,.84,.62],[.2,.25,.95,1.46,.84,.62],[1.1,.25,.93,.93,.84,.64],[1.89,.28,.72,.72,.76,.58]]),Ui(r,.55,.66,1.905,.8,-1.94),r.geo()},utilitario(){let r=new Yn;return r.casco([[-2.18,.3,1,1,.88,.68],[-1.8,.3,1.06,1.66,.9,.7],[.3,.3,1.05,1.66,.9,.7],[1.15,.3,1.05,1.05,.9,.74],[2.09,.34,.85,.85,.84,.66]]),Ui(r,.62,.8,2.105,.95,-2.19),r.geo()},onibus(){let r=new Yn,t=1.25;return r.caixa(-t,t,.35,1.15,-5.9,5.9,si),r.caixa(-t,t,1.15,2.35,-5.9,5.9,xo),r.caixa(-t,t,2.35,3.15,-5.9,5.9,go),Ui(r,.95,.72,5.91,.9,-5.91,.17,.12),r.geo()},caminhao(){let r=new Yn;return r.caixa(-1.05,1.05,.45,1.45,1.75,3.4,si),r.caixa(-1.03,1.03,1.45,2.25,1.8,3.25,xo),r.caixa(-1.15,1.15,.6,3.05,-3.6,1.6,go),Ui(r,.8,.85,3.41,.8,-3.61,.15,.1),r.geo()},moto(){let r=new Yn;return r.caixa(-.06,.06,.1,.65,-1,.95,ii),r.caixa(-.14,.14,.5,.85,-.6,.45,si),r.caixa(-.22,.22,.85,1.45,-.35,0,ii),r.caixa(-.13,.13,1.45,1.72,-.28,0,si),r.caixa(-.07,.07,.86,.98,.86,.88,ud,1),r.caixa(-.06,.06,.8,.86,-1.02,-1,fd,2),r.geo()}};function gb(r,t){let e=ee(r.p,Int16Array),n=ee(r.n,Int8Array),i=ee(r.c,Uint8Array),s=ee(r.i,Uint16Array),o=[],a=[],l=[],c=p=>(p/255)**2.2;for(let p of s){o.push(e[3*p]/1e3,e[3*p+1]/1e3,e[3*p+2]/1e3),a.push(n[4*p]/127,n[4*p+1]/127,n[4*p+2]/127);let x=i[4*p+3]/255;l.push(c(i[4*p]),c(i[4*p+1]),c(i[4*p+2]),x)}let h=new Yn;t==="carro"?Ui(h,.62,.66,1.99,.88,-2.1,.15,.08):(h.caixa(-.07,.07,.86,.98,.86,.88,ud,1),h.caixa(-.06,.06,.8,.86,-1.02,-1,fd,2));let u=h.geo(),f=new Qt,d=(p,x)=>new Wt([...p,...x],p.length/(o.length/3));return f.setAttribute("position",d(o,u.attributes.position.array)),f.setAttribute("normal",d(a,u.attributes.normal.array)),f.setAttribute("aCor",d(l,u.attributes.aCor.array)),f.setAttribute("aLuz",new Wt([...new Array(o.length/3).fill(0),...u.attributes.aLuz.array],1)),f}var Ch=class{constructor(t,e,n,i={value:0},s={value:new It(1,1,1)}){this.cena=new de,this.max=e,this.lotes={},this.longe=n?32:70,this.M=new qt;let o=n?new Si:new Le({roughness:.42,metalness:.1});o.onBeforeCompile=c=>{c.uniforms.uNoite=i,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCor; attribute float aLuz; attribute vec4 iCor; varying vec3 vCorV; varying float vLuz, vFreio;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCorV=mix(aCor.rgb,iCor.rgb*(aCor.r+aCor.g+aCor.b>2.9?vec3(1.):clamp(aCor.rgb*1.6,0.,1.)),aCor.a); vLuz=aLuz; vFreio=iCor.a;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNoite; varying vec3 vCorV; varying float vLuz, vFreio;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=vCorV; if(vLuz>1.5) totalEmissiveRadiance+=vec3(1.,.03,.02)*(uNoite*.9+vFreio*2.2); else if(vLuz>.5) totalEmissiveRadiance+=(vCorV.b>.1?vec3(1.,.93,.78):vec3(.9,.42,.05))*uNoite*4.;`),n&&(c.uniforms.uCeuK=s,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCeuK;`).replace("#include <lights_fragment_maps>",`{ vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=uCeuK*${od}; }
#include <lights_fragment_maps>`))};for(let c of Object.keys(es))for(let h of["","_"]){let u=h?mb[c]():P0[c]?P0[c]():gb(t[c],c),f=new Nn(u,o,e);f.iCor=new Gn(new Float32Array(e*4),4),f.iCor.setUsage(ba),f.instanceMatrix.setUsage(ba),f.geometry.setAttribute("iCor",f.iCor),f.count=0,f.frustumCulled=!1,f.castShadow=!n&&!h,f.receiveShadow=!0,this.lotes[c+h]=f,this.cena.add(f)}let a=new Kn(2,2).rotateX(-Math.PI/2),l=new je({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});l.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position.xz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","vec2 q=smoothstep(vec2(1.),vec2(.55),abs(vQ)); diffuseColor.a=.62*q.x*q.y;")},this.chao=new Nn(a,l,e),this.chao.instanceMatrix.setUsage(ba),this.chao.frustumCulled=!1,this.chao.count=0,this.chao.renderOrder=3,this.cena.add(this.chao),this.cena.matrixAutoUpdate=!1,this._v=[0,1,2,3].map(()=>new O),this._s=new qt}desenha(t,e){let n={};for(let u in this.lotes)n[u]=0;let i=0,[s,o,a,l]=this._v,c=e?.matrixWorld.elements,h=this.longe**2;for(let u of t){let f=u.tipo;if(c){let m=u.x-c[12],v=u.y-c[13],y=u.z-c[14],_=m*m+v*v+y*y;if(_>900&&m*c[8]+v*c[9]+y*c[10]>0)continue;if(_>h)f+="_";else if(_<64&&v>-4){let T=u.rumo,b=-m*Math.sin(T)-y*Math.cos(T),E=-m*Math.cos(T)+y*Math.sin(T),A=es[f];if(b<A.frente+1&&b>A.tras-1&&Math.abs(E)<A.meia+.6)continue}}let d=this.lotes[f],p=n[f]++,x=es[u.tipo],g=Math.cos(u.arfa);p>=this.max||i>=this.max||(a.set(Math.sin(u.rumo)*g,Math.sin(u.arfa),Math.cos(u.rumo)*g),s.set(Math.cos(u.rumo),0,-Math.sin(u.rumo)),o.crossVectors(a,s),l.set(u.x,u.y,u.z),this.M.makeBasis(s,o,a).setPosition(l),this._s.copy(this.M),this._s.scale(o.set(x.meia*1.25,1,(x.frente-x.tras)/2*1.12)),this._s.elements[13]+=.03,this.chao.setMatrixAt(i++,this._s),u.deita&&(this._s.makeRotationZ(u.deita),this.M.multiply(this._s)),d.setMatrixAt(p,this.M),d.iCor.setXYZW(p,...u.cor,u.freio))}for(let u in this.lotes){let f=this.lotes[u];f.count=Math.min(n[u],this.max),f.visible=f.count>0,f.instanceMatrix.needsUpdate=f.iCor.needsUpdate=!0}this.chao.count=i,this.chao.instanceMatrix.needsUpdate=!0}};var Fn=2,Ph=6,D0=[62,58,50,45,40,34,29],z0=3.2,xb=7,vb=.9,_b=22,yb=[38,38,40,46,65,120,200],Mb=[1.1,1.1,1.15,1.3,2,5,13],bb=r=>6.5+1.15*r,Sb=[1.3,1.1,1.5,1,2.8,2],Tb=[0,3.1,-3.1,6.2,-6.2],vo=25,N0=14,Eb=8,dd=2,ka=(r,t,e)=>r<t?t:r>e?e:r,U0=r=>Math.atan2(Math.sin(r),Math.cos(r));function wb(r){let t=new Map,e=i=>(r.sai.get(i)||[]).filter(([s])=>s.cl<=Ph),n=(i,s,o)=>{let a=e(s>0?i.b:i.a).filter(([l])=>l!==i);return!a.length||o>0&&a.every(([l,c])=>n(l,c,o-1))};return{get(i){let s=t.get(i);if(!s){let o=e(i),a=o.filter(([l,c])=>!n(l,c,3));t.set(i,s=a.length?a:o)}return s}}}function F0(r,t,e,n=45){let i=Object.create(r);return i.rota=[],i.ultima=null,i.sai=t,i.nos=[],i.base=0,i.estende=function(){for(;this.rota.length-this.i<n;){let s=this.proxima();if(!s||s[0]===this.ultima[0])break;let[o,a]=this.ultima,l=a>0?o.b:o.a,c=this.rota.length;this.ultima=s,this.junta(this.linha(...s),...s),(r.sai.get(l)?.length||0)>2&&this.nos.push({no:l,k:this.base+c,de:o.id})}if(this.i>40){let s=this.i-10;this.rota.splice(0,s),this.i-=s,this.base+=s,this.nos=this.nos.filter(o=>o.k>this.base)}},i.centra=function(s){if(r.centra.call(this,s),!e||!this.ultima[0].mao||this.ultima[0].cl>3||!this.chao)return;let o=this.chao,a=s.map(([l,c,,h,u])=>o.pronto(l,c)&&!o.temDeck(l,c)&&o.borda(l+h*e,c+u*e)>1.4?1:0);s.forEach((l,c)=>{let h=0;for(let f=-8;f<=8;f++)h+=a[ka(c+f,0,s.length-1)];let u=h===17?e:e*Math.max(0,h-9)/8*a[c];l[0]+=l[3]*u,l[1]+=l[4]*u})},i}function O0(r,t,e,n,i=46){let s=Math.sin(n.rumo),o=Math.cos(n.rumo),a=Math.max(0,Math.floor(t/Fn)),l=Math.min(r.length-1,a+Math.ceil(i/Fn));for(let c=a;c<=l;c++){let h=r[c][0]-n.x,u=r[c][1]-n.z,f=h*s+u*o;if(Math.abs(h*o-u*s)<e+n.meia+.2&&f<n.frente+.6&&f>n.tras-.6)return Math.max(0,c*Fn-t)}return 1/0}function B0(r,t,e,n,i=1.6){let s=2+r*1.15+Math.max(0,r*(r-n)/(2*Math.sqrt(i*z0)));return ka(i*(1-(r/Math.max(.5,t))**4-(e<1e3?(s/Math.max(e,.4))**2:0)),-8,i)}var Ih=class{constructor(t,e,n,i,s=Math.random){Object.assign(this,{chao:t,nav:e,n,raio:i,sorte:s,l:[],posse:new Map,t:0,espera:0,batidas:0,buzinou:0,lento:null,grade:new Map,ruas:[],prox:0,tique:0,sinais:new Map,larguras:new Map}),this.saidas=wb(e),this.ids=0,this.soma=Object.values(es).reduce((o,a)=>o+a.chance,0)}limpa(){this.l=[],this.posse.clear(),this.grade.clear(),this.centro=null,this.enche=2.5}chegou(t,e){if(!this.ult||Math.hypot(t-this.ult[0],e-this.ult[1])>120)this.limpa();else{let n=this.l.filter(i=>Math.hypot(i.x-t,i.z-e)<12);for(let i of n)this.solta(i);this.l=this.l.filter(i=>!n.includes(i))}this.ult=[t,e]}solta(t){if(!t.no)return;let e=this.posse.get(t.no);e?.delete(t),e?.size||this.posse.delete(t.no),t.no=null}barulho(t,e){let n=0;for(let i of this.l)n+=(.25+i.v/14)*(i.massa>5e3?2.5:1)/(1+((i.x-t)**2+(i.z-e)**2)/160);return Math.min(1,n*.6)}sorteia(){let t=this.sorte()*this.soma;for(let e in es)if((t-=es[e].chance)<0)return e;return"hatch"}celula(t,e){return Math.floor(t/vo)*1e5+Math.floor(e/vo)}poeNaGrade(t){let e=this.celula(t.x,t.z),n=this.grade.get(e);n?n.push(t):this.grade.set(e,[t])}vizinhos(t,e,n,i){let s=Math.floor((t-n)/vo),o=Math.floor((t+n)/vo),a=Math.floor((e-n)/vo),l=Math.floor((e+n)/vo);for(let c=s;c<=o;c++)for(let h=a;h<=l;h++){let u=this.grade.get(c*1e5+h);if(u)for(let f of u)i(f)}}ocupado(t,e,n){let i=!1;return this.vizinhos(t,e,n+4,s=>{!i&&Math.hypot(s.x-t,s.z-e)<n&&(i=!0)}),i}vao(t,e){let n=this.lento;if(!n)return yb[t];let i=(e||D0[t]*.6)/3.6;return bb(i)*(e&&e<=20?1:Mb[t])*(Sb[n.periodo]??1)}faixas(t,e){if(!t.mao||t.cl>3||e.length<2)return[0];let n=this.larguras.get(t.id);if(n)return n;let i=e.length-1>>1,[s,o]=e[i],[a,l]=e[i+1],c=Math.hypot(a-s,l-o)||1,h=(s+a)/2,u=(o+l)/2;return this.chao.pronto(h,u)?(this.larguras.set(t.id,n=Tb.filter(f=>!f||this.chao.borda(h-(l-o)/c*f,u+(a-s)/c*f)>1.4)),n):[0]}levanta(t,e){this.centro=[t,e];let n=this.raio,i=new Set,s=this.nav.P;this.ruas=[];let o=0;for(let a=Math.floor((t-n)/50);a<=Math.floor((t+n)/50);a++)for(let l=Math.floor((e-n)/50);l<=Math.floor((e+n)/50);l++)for(let c of this.nav.grade.get(a*1e5+l)||[]){if(i.has(c)||(i.add(c),c.cl>Ph||c.p1-c.p0<2))continue;let h=c.p0+c.p1>>1,u=Math.hypot(s[2*h]/2-t,s[2*h+1]/2-e);for(let f of c.mao?[1]:[1,-1]){let d=this.nav.linha(c,f),p=[0];for(let T=1;T<d.length;T++)p.push(p[T-1]+Math.hypot(d[T][0]-d[T-1][0],d[T][1]-d[T-1][1]));if(p.at(-1)<8)continue;let x=d[d.length>>1],g=d[(d.length>>1)-1],m=this.lento?this.lento.kmh((x[0]+g[0])/2,(x[1]+g[1])/2,Math.atan2(x[0]-g[0],x[1]-g[1])):0,v=this.vao(c.cl,m),y=this.faixas(c,d),_=0;for(let T=1;T<d.length;T++)Math.hypot(d[T][0]-t,d[T][1]-e)<n&&(_+=p[T]-p[T-1]);o+=_*y.length/v,this.ruas.push({e:c,s:f,l:d,ac:p,vao:v,d:u})}}this.ruas.sort((a,l)=>a.d-l.d),this.folga=Math.max(1,o/Math.max(1,this.n)),this.prox=0}povoa(t,e){let{e:n,s:i,l:s,ac:o}=t,a=t.vao*this.folga,l=o.at(-1);for(let c of this.faixas(n,s)){let h=[],u=1;for(let d=a*this.sorte();d<l;d+=a*(.75+.5*this.sorte())){for(;o[u]<d;)u++;let p=(d-o[u-1])/(o[u]-o[u-1]||1),x=s[u-1],g=s[u],m=Math.hypot(g[0]-x[0],g[1]-x[1])||1,v=-(g[1]-x[1])/m,y=(g[0]-x[0])/m,_=c+(n.mao?0:2),T=x[0]+(g[0]-x[0])*p+v*_,b=x[1]+(g[1]-x[1])*p+y*_;e(T,b)&&this.chao.pronto(T,b)&&!this.ocupado(T,b,Math.min(a*.7,c||!n.mao?14:18)*(n.mao&&n.cl<=3?.45:.6)+2)&&h.push(d)}if(!h.length)continue;let f=F0(this.nav,this.saidas,c);f.i=0,f.ultima=[n,i],f.junta(s,n,i),f.estende();for(let d of h){if(this.l.length>=this.n)return;let p=this.sorteia();(es[p].classe??Ph)<n.cl&&(p="carro");let x=es[p],g=Math.max(0,Math.floor((d+x.eixoT)/Fn)-1),m=F0(this.nav,this.saidas,c);if(m.rota=f.rota.slice(g),m.ultima=f.ultima,m.i=0,m.base=g,m.nos=f.nos.filter(_=>_.k>g).map(_=>({..._})),m.estende(),m.rota.length<12)continue;let v={id:++this.ids,tipo:p,T:x,rota:m,s:Math.max(d-g*Fn,-x.eixoT+.1),v:0,anda:(x.anda||1)*(.85+.3*this.sorte()),cor:I0(p,this.sorte()),freio:0,arfa:0,deita:0,deitaV:0,susto:0,ox:0,oz:0,vx:0,vz:0,parado:0,med:0,meia:x.meia,frente:x.frente,tras:x.tras,massa:x.massa,no:null,vel:0,abre:0,falta:0};if(this.poe(v,!0),!e(v.x,v.z)||!this.chao.pronto(v.x,v.z))continue;let y=!1;this.vizinhos(v.x,v.z,16,_=>{let T=_.x-v.x,b=_.z-v.z,E=T*Math.sin(v.rumo)+b*Math.cos(v.rumo);Math.abs(T*Math.cos(v.rumo)-b*Math.sin(v.rumo))<v.meia+_.meia+(Math.abs(Math.cos(_.rumo-v.rumo))>.8?.3:2.2)&&E<v.frente-_.tras+1.5&&E>v.tras-_.frente-1.5&&(y=!0)}),!y&&(this.lento&&(v.med=this.lento.kmh(v.x,v.z,v.rumo)),v.v=this.alvo(v)*(this.lento?.5:.8),this.l.push(v),this.poeNaGrade(v))}}}ponto(t,e){let n=ka(Math.floor(e/Fn),0,t.length-2),i=e/Fn-n,s=t[n],o=t[n+1];return[s[0]+(o[0]-s[0])*i,s[1]+(o[1]-s[1])*i]}altura(t,e,n,i){let s=this.chao,o=[s.yRef,s.emCima,s.yPadrao];n===null?s.andar?.(t,e,i):s.yRef=n+.5;let a=s.altura(t,e);return[s.yRef,s.emCima,s.yPadrao]=o,a}poe(t,e=!1){let n=t.rota.rota,[i,s]=this.ponto(n,t.s+t.T.eixoF),[o,a]=this.ponto(n,t.s+t.T.eixoT),l=t.T.eixoF-t.T.eixoT,c=-t.T.eixoT/l,h=Math.atan2(i-o,s-a);t.giro=e?0:U0(h-t.rumo),t.rumo=h;let u=t.ox-Math.cos(h)*t.abre,f=t.oz+Math.sin(h)*t.abre;t.x=o+(i-o)*c+u,t.z=a+(s-a)*c+f;let d=this.altura(i+u,s+f,e?null:t.y,h),p=this.altura(o+u,a+f,e?null:t.y,h),x=p+(d-p)*c,g=Math.atan2(d-p,l);e?(t.y=x,t.arfa=g):(t.y+=(x-t.y)*.35,t.arfa+=(g-t.arfa)*.2)}passa(t,e){let n=(e.x-t.x)*Math.sin(t.rumo)+(e.z-t.z)*Math.cos(t.rumo),i=Math.cos(e.rumo-t.rumo);return n<.3&&i>.5?!0:t.parado>3&&e.v<.4&&t.id<e.id&&n<(i<-.5?t.frente+e.frente+5:i<.7?7:2.5)}alvo(t){let e=t.rota.rota,n=Math.floor((t.s+t.T.eixoF)/Fn),i=e[Math.min(e.length-1,n+4)][2],s=0;for(let l=n;l<n+12;l+=3){let c=e[l],h=e[l+3],u=e[l+6];if(!u)break;s=Math.max(s,Math.abs(U0(Math.atan2(u[0]-h[0],u[1]-h[1])-Math.atan2(h[0]-c[0],h[1]-c[1])))/6)}let o=Math.sqrt(1.9/Math.max(s,.002));if(!t.med)return Math.max(2,Math.min(D0[Math.min(6,i)]/3.6*t.anda*(this.lento?this.lento.pico?.65:.85:1),o));let a=t.med<_b?1+.85*Math.sin(this.t*.3+(t.x*Math.sin(t.rumo)+t.z*Math.cos(t.rumo))*.07):1;return Math.max(.5,Math.min(Math.min(t.med,80)/3.6*t.anda*a,o))}sinal(t){let e=this.sinais.get(t);if(e!==void 0)return e;let n=this.nav.P,i=[],s=(l,c)=>Math.atan2(n[2*c]-n[2*l],n[2*c+1]-n[2*l+1]);for(let[l]of this.nav.liga(t))l.cl>Ph||l.p1-l.p0<2||(l.b===t&&i.push([l,s(l.p1-2,l.p1-1)]),l.a===t&&!l.mao&&i.push([l,s(l.p0+1,l.p0)]));i.sort((l,c)=>l[0].cl-c[0].cl);let o=new Map,a=[9,9];for(let[l,c]of i){let h=Math.abs(Math.cos(c-i[0][1]))>.7?0:1;o.set(l.id,h),a[h]=Math.min(a[h],l.cl)}return e=a[1]===9?null:{de:o,t:[N0,a[1]>a[0]+1?Eb:N0],ini:t*7.3%30},this.sinais.set(t,e),e}aberto(t,e){let n=this.sinal(t);if(!n)return!0;let i=n.t[0]+n.t[1]+2*dd,s=(this.t+n.ini)%i;return n.de.get(e)??0?s>n.t[0]+dd&&s<i-dd:s<n.t[0]}vez(t,e,n,i=1/0,s=0){let o=t.rota,a=t.s+t.T.frente,l=o.nos.find(_=>(_.k-o.base)*Fn>t.s+t.T.tras-2);if(t.no&&(!l||l.no!==t.no)&&(this.posse.get(t.no)?.delete(t)&&(this.posse.get(t.no).size||this.posse.delete(t.no)),t.no=null),!l)return 1/0;let c=(l.k-o.base)*Fn-a;if(t.no===l.no||c>10+t.v*t.v/(2*z0)||c<1)return 1/0;let h=this.sinal(l.no),u=Math.max(.1,c-4);if(h&&c>2&&!this.aberto(l.no,l.de)&&t.v*t.v/8<c||h&&s<1.5&&i<c+t.T.frente-t.T.tras+5&&t.parado<30)return u;let f=this.posse.get(l.no),d=h?.de.get(l.de),p=h&&f&&[...f].some(_=>_.de!==l.de&&h.de.get(_.de)!==d),x=o.rota[Math.min(o.rota.length-1,l.k-o.base)],g=x[0]-n.x,m=x[1]-n.z,v=Math.hypot(g,m),y=Math.abs(n.vel)>2&&v<24&&Math.abs(n.y-t.y)<3&&(g*Math.sin(n.rumo)+m*Math.cos(n.rumo)>0||v<7)&&Math.cos(n.rumo-t.rumo)<.8;return(p||y)&&(t.parado<xb||y&&v<9)?u:(t.de=l.de,t.no=l.no,(f||this.posse.set(l.no,new Set).get(l.no)).add(t),1/0)}quadro(t,e,n=e.rumo){this.t+=t,this.tique++,this.ult=[e.x,e.z];let i=this.lento,s=this.raio;this.grade.clear();for(let c of this.l)this.poeNaGrade(c);(!this.centro||Math.hypot(e.x-this.centro[0],e.z-this.centro[1])>40||(this.velho=(this.velho||0)+t)>4)&&(this.levanta(e.x,e.z),this.velho=0);let o=this.enche>0,a=(c,h)=>{let u=c-e.x,f=h-e.z,d=Math.hypot(u,f);return d>s*.95||d<18?!1:o||d>s*(Math.cos(Math.atan2(u,f)-n)>.5?.72:.5)};if(this.l.length<this.n&&this.ruas.length){let c=performance.now(),h=o?this.enche===2.5?60:5:1;for(let u=0;u<(o?this.ruas.length:12)&&this.l.length<this.n&&!(u&&performance.now()-c>h);u++)this.povoa(this.ruas[this.prox++%this.ruas.length],a)}o&&(this.enche-=t);let l=t;for(let c of this.l){let h=Math.hypot(c.x-e.x,c.z-e.z),u=h<90?1:h<180?2:4;if(t=c.falta+=l,(this.tique+c.id)%u){c.x+=Math.sin(c.rumo)*c.v*l,c.z+=Math.cos(c.rumo)*c.v*l;continue}c.falta=0,i?(c.tMed=(c.tMed||0)-t)<=0&&(c.tMed=1+c.id%10/10,c.med=i.kmh(c.x,c.z,c.rumo)):c.med=0;let f=c.rota.rota,d=c.s+c.T.frente,p=1/0,x=0,g=null,m=0,v=16+c.v*2.6,y=Math.sin(c.rumo),_=Math.cos(c.rumo),T=P=>{if(P===c||Math.abs(P.y-c.y)>2.8)return;let F=P.x-c.x,U=P.z-c.z,H=F*y+U*_;if(H<-7||H>v+12||Math.abs(F*_-U*y)>4+v*.6||P!==e&&this.passa(c,P))return;let G=c.meia;if(Math.cos(P.rumo-c.rumo)<-.5){let V=P.x-c.x,K=P.z-c.z,it=V*Math.sin(c.rumo)+K*Math.cos(c.rumo);it>-6&&it<32&&Math.abs(V*Math.cos(c.rumo)-K*Math.sin(c.rumo))<2.6&&(m=vb),G-=.35+c.abre}let q=O0(f,d+.2,G,P,v);q<p&&(p=q,g=P,x=Math.max(0,(P.vel??P.v)*Math.cos(P.rumo-c.rumo)))};this.vizinhos(c.x+y*v/2,c.z+_*v/2,v/2+8,T),Math.abs(e.x-c.x)<55&&Math.abs(e.z-c.z)<55&&T(e),c.abre+=ka(m-c.abre,-t*.5,t*1.1);let b=this.alvo(c),E=(f.length-2)*Fn-d,A=this.vez(c,t,e,p,x),M=B0(c.v,b,p,x,1.6*(c.T.acel||1));for(let P of[A,E<30?E:1/0])P<1e3&&(M=Math.min(M,B0(c.v,b,Math.max(.1,P+1.5),0)));c.susto>0&&(c.susto-=t,M=-6),c.v=Math.max(0,c.v+M*t),c.v<.12&&M<.1&&(c.v=0),c.vel=c.v,c.freio+=((M<-.7||c.v<.1?1:0)-c.freio)*Math.min(1,t*9),c.parado=c.v<.4?c.parado+t:0,g===e&&c.parado>4&&this.t-this.buzinou>6&&Math.abs(e.vel)<1&&c.parado<14&&(this.buzinou=this.t,this.buzina?.(c)),c.s+=c.v*t,c.ox+=c.vx*t,c.oz+=c.vz*t;let S=Math.exp(-t*4);if(c.vx*=S,c.vz*=S,c.susto<=0&&c.v>1){let P=Math.exp(-t*.9);c.ox*=P,c.oz*=P}let I=Math.floor(c.s/Fn),R=c.rota.base;if(c.rota.i=Math.max(0,I),c.rota.estende(),c.s-=(c.rota.base-R)*Fn,this.poe(c),c.tipo==="moto"){let P=ka(-Math.atan(c.v*(c.giro/Math.max(t,.004))/9.81),-.6,.6);c.deitaV+=(P-c.deitaV)*Math.min(1,t*6),c.deita=c.deitaV}}this.l=this.l.filter(c=>{let h=Math.hypot(c.x-e.x,c.z-e.z),u=c.parado>2&&(c.rota.rota.length-2)*Fn-c.s-c.T.frente<6,f=h>this.raio*1.1||u&&h>70||!this.chao.pronto(c.x,c.z)||c.parado>75&&h>this.raio*.5||!isFinite(c.x);return f&&this.solta(c),!f})}limite(t,e,n){let i=1/0,s=[];for(let o=n;o<Math.min(e.length/2,n+24);o++)s.push([e[2*o],e[2*o+1]]);for(let o of this.l){if(Math.abs(o.y-t.y)>2.8||Math.abs(o.x-t.x)>55||Math.abs(o.z-t.z)>55)continue;let a=O0(s,t.frente,t.meia,o);if(a<1e3){let l=Math.max(0,o.v*Math.cos(o.rumo-t.rumo));i=Math.min(i,Math.sqrt(l*l+6*Math.max(0,a-3)))}}return i}bate(t){let e=t.M,n=t.C,i=n.meiaLarg,s=t.p[1]-n.cg,o=0;for(let a of this.l){if(Math.abs(a.x-t.p[0])>9||Math.abs(a.z-t.p[2])>9||Math.abs(a.y-s)>2)continue;let l=Math.sin(a.rumo),c=Math.cos(a.rumo),h=null,u=(M,S,I)=>{let R=M-a.x,P=S-a.z,F=R*l+P*c,U=R*c-P*l,H=a.frente-F,G=F-a.tras,q=a.meia-U,V=a.meia+U,K=Math.min(H,G,q,V);if(K<=0||h&&h.p>=K)return;let it=K===H?[l,c]:K===G?[-l,-c]:K===q?[c,-l]:[-c,l];h={p:K,n:it,x:M,z:S}};for(let[M,S]of[[i,n.frente],[-i,n.frente],[0,n.frente],[i,0],[-i,0],[i,n.tras],[-i,n.tras],[0,n.tras],[i,n.frente/2],[-i,n.frente/2],[i,n.tras/2],[-i,n.tras/2]])u(t.p[0]+e[0]*M+e[2]*S,t.p[2]+e[6]*M+e[8]*S);if(!h){let M=e[2],S=e[8];for(let[I,R]of[[a.meia,a.frente],[-a.meia,a.frente],[a.meia,a.tras],[-a.meia,a.tras]]){let P=a.x+c*I+l*R,F=a.z-l*I+c*R,U=P-t.p[0],H=F-t.p[2],G=U*M+H*S,q=U*S-H*M,V=n.frente-G,K=G-n.tras,it=i-q,Mt=i+q,Vt=Math.min(V,K,it,Mt);if(Vt<=0||h&&h.p>=Vt)continue;let at=Vt===V?[-M,-S]:Vt===K?[M,S]:Vt===it?[-S,M]:[S,-M];h={p:Vt,n:at,x:P,z:F}}}if(!h)continue;let[f,d]=h.n,p=a.massa,x=1/n.massa+1/p,g=1/n.massa/x;t.p[0]+=f*h.p*g,t.p[2]+=d*h.p*g,a.ox-=f*h.p*(1-g),a.oz-=d*h.p*(1-g);let m=h.x-t.p[0],v=h.z-t.p[2],y=l*a.v+a.vx,_=c*a.v+a.vz,T=(t.v[0]+t.w[1]*v-y)*f+(t.v[2]-t.w[1]*m-_)*d;if(T>=0)continue;let b=n.iy*(t.rodas.length===2?3:1),E=v*f-m*d,A=-1.15*T/(x+E*E/b);if(t.v[0]+=f*A/n.massa,t.v[2]+=d*A/n.massa,t.w[1]+=E*A/b,t.empurra(m,.5-n.cg,v,f*A,d*A),a.vx-=f*A/p,a.vz-=d*A/p,-T>.8){a.susto=2.5;let M=a.vx*l+a.vz*c;M<0&&(a.v=Math.max(0,a.v+M))}t.batida=Math.max(t.batida,-T),t.choque=Math.max(t.choque,-T),o=Math.max(o,-T),-T>2&&this.batidas++}return o}};var k0=(r,t)=>{let e=Math.min(3,t?r/2:r)-.7;return e>0?1.2*e**1.5:0},H0=r=>Math.min(35,Math.max(0,r-2)*4),V0=r=>Math.round(r*1.5+30);function G0(r,t,e,n){let i=Math.max(0,e-n)/n,s=t>=92&&!i;return Math.round((6+2.2*r/1e3)*(.3+.7*t/100)*Math.max(.5,1-i)*(s?1.3:1)*100)/100}var Ab=[[/PIZZ/,"uma pizza",1.1],[/CONFEIT|BOLO|DOCE|DOCERIA/,"um bolo de anivers\xE1rio",1.6],[/PADARIA|PANIF|PAO DE/,"p\xE3o de queijo quentinho",.9],[/FLOR/,"um buqu\xEA de flores",1.2],[/DROG|FARMA/,"uma caixa de rem\xE9dios",.7],[/SORVE|ACAI/,"um pote de a\xE7a\xED",1.2],[/LANCH|PASTEL|BURG|ESPET/,"um lanche",1],[/\bREST|CHURRAS|MARMIT|COZINHA/,"um almo\xE7o",1.2],[/HORTI|SACOL|MERCEARIA|MERCADO|SUPERM/,"uma d\xFAzia de ovos",1.7],[/\bLIVR|\bPAPEL/,"um pacote de livros",.6],[/OTICA/,"um par de \xF3culos",1.3],[/VIDR|CRISTAL/,"um espelho",1.9]],W0=r=>{let t=Ab.find(([e])=>e.test(r));return t?{oque:t[1],fragil:t[2]}:null},Rb=new Set(["de","da","do","das","dos","e"]),q0=r=>r.toLowerCase().split(" ").map((t,e)=>e&&Rb.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" "),On=r=>(r=Math.max(0,Math.round(r)),Math.floor(r/60)+":"+String(r%60).padStart(2,"0")),pd=r=>"R$ "+r.toFixed(2).replace(".",",");function X0(r,t,e){let n=1e9,i="";for(let[s,o,a,l]of r){let c=Math.hypot(o-t,a-e)/Math.sqrt(Math.max(8,l));c<n&&(n=c,i=s)}return i}var Y0=(r=new Date)=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(r);function Cb(r){let t=2166136261;for(let e of r)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>{t=Math.imul(t^t>>>15,2246822519)+2654435769|0;let e=Math.imul(t^t>>>13,3266489917);return((e^e>>>16)>>>0)/4294967296}}function j0(r,t,e,n){let i=Cb("tremor-"+r),s=t.filter(o=>o[3]>=25&&o[3]<500);for(let o=0;o<60;o++){let a=s[i()*s.length|0],l=s.filter(d=>{let p=Math.hypot(d[1]-a[1],d[2]-a[2]);return p>1400&&p<3200}),c=l[i()*l.length|0];if(!c)continue;let h=e(a[1],a[2]),u=e(c[1],c[2]);if(!h||!u||Math.hypot(h[0]-a[1],h[1]-a[2])>400||Math.hypot(u[0]-c[1],u[1]-c[2])>400)continue;let f=n(h,u);if(f&&f.m>1800&&f.m<5e3)return{de:a[0],para:c[0],a:h,b:u,rota:f}}return null}var Ha=.5,$0=(r,t)=>r+t*Ha;var ns=1080,_o=1920,Lh="#ff6a13",ri=84;function Pb(r,t,e,n,i){let s=r.map(f=>f[0]),o=r.map(f=>f[1]),a=Math.min(...s),l=Math.min(...o),c=Math.max(...s)-a||1,h=Math.max(...o)-l||1,u=Math.min(n/c,i/h);return r.map(f=>[t+(n-c*u)/2+(f[0]-a)*u,e+(i-h*u)/2+(f[1]-l)*u])}function Ib(r,t,e){let n=[],i="";for(let s of r.split(" ")){let o=i?i+" "+s:s;i&&e(o)>t?(n.push(i),i=s):i=o}return i?[...n,i]:n}function Lb(r,t,e,n,i){for(;;n-=4){r.font=`900 ${n}px Overpass, sans-serif`;let s=Ib(t,e,o=>r.measureText(o).width);if(n<40||s.length<=i&&s.every(o=>r.measureText(o).width<=e))return[s,n]}}function Z0(r,t){let e=document.createElement("canvas");e.width=ns,e.height=_o;let n=e.getContext("2d");if(n.fillStyle="#14171c",n.fillRect(0,0,ns,_o),t?.width){let h=Math.max(ns/t.width,_o/t.height),u=ns/h,f=_o/h;n.drawImage(t,(t.width-u)/2,(t.height-f)/2,u,f,0,0,ns,_o)}for(let[h,u,f,d]of[[0,900,.86,0],[880,_o,0,.94]]){let p=n.createLinearGradient(0,h,0,u);p.addColorStop(0,`rgba(10,12,16,${f})`),p.addColorStop(1,`rgba(10,12,16,${d})`),n.fillStyle=p,n.fillRect(0,h,ns,u-h)}let i=(h,u,f,d,p="#fff",x="left")=>{n.font=d+" Overpass, sans-serif",n.fillStyle=p,n.textAlign=x,n.fillText(h,u,f)};i("Desafio do dia",ri,300,"700 44px",Lh),i(r.dia.split("-").reverse().slice(0,2).join("/"),ns-ri,300,"700 44px","#fff","right");let[s,o]=Lb(n,`${r.de} at\xE9 ${r.para}`,ns-2*ri,92,3);s.forEach((h,u)=>i(h,ri,400+u*o*1.04,`900 ${o}px`));let a=430+(s.length-1)*o*1.04,l=Pb(r.pts,ri+40,a+50,ns-2*ri-80,1130-a-50);n.lineJoin=n.lineCap="round";for(let[h,u]of[["rgba(10,12,16,.75)",30],["#fff",18],[Lh,11]])n.strokeStyle=h,n.lineWidth=u,n.beginPath(),l.forEach(([f,d],p)=>p?n.lineTo(f,d):n.moveTo(f,d)),n.stroke();for(let[[h,u],f]of[[l[0],"#fff"],[l.at(-1),Lh]])n.fillStyle="#0a0c10",n.beginPath(),n.arc(h,u,27,0,7),n.fill(),n.fillStyle=f,n.beginPath(),n.arc(h,u,17,0,7),n.fill();return i(r.recorde?"Meu melhor tempo de hoje":"Meu tempo",ri,1260,"700 40px","#d5d9e0"),i(On(r.total),ri-8,1460,"900 230px"),[["Dirigindo",On(r.gasto)],["Tremor","+ "+On(r.tremor)],["Percurso",r.km.toFixed(1).replace(".",",")+" km"]].forEach(([h,u],f)=>{let d=ri+f*320;i(h,d,1535,"500 34px","#b9bfca"),i(u,d,1592,"700 54px")}),i(`Fui de ${r.tipo}. Faz melhor?`,ri,1690,"700 46px"),i("tremorbh.vercel.app",ri,1752,"900 46px",Lh),i("Mapa: OpenStreetMap e Prefeitura de BH",ri,1800,"500 24px","#98a0ad"),e}var K0=r=>new Promise((t,e)=>r.toBlob(n=>n?t(new File([n],"tremor-bh-desafio.jpg",{type:"image/jpeg"})):e(new Error("imagem n\xE3o saiu")),"image/jpeg",.92)),J0=r=>!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[r]}));function md(r){let t=URL.createObjectURL(r),e=Object.assign(document.createElement("a"),{href:t,download:r.name});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}var gd=[60,55,48,42,38,32,28,10],xd=class{constructor(){this.h=[]}get vazia(){return!this.h.length}poe(t,e){let n=this.h,i=n.push([t,e])-1;for(;i>0;){let s=i-1>>1;if(n[s][0]<=t)break;[n[i],n[s]]=[n[s],n[i]],i=s}}tira(){let t=this.h,e=t[0],n=t.pop();if(t.length){t[0]=n;let i=0;for(;;){let s=i;for(let o of[2*i+1,2*i+2])o<t.length&&t[o][0]<t[s][0]&&(s=o);if(s===i)break;[t[i],t[s]]=[t[s],t[i]],i=s}}return e}},yo=r=>{let t=0;for(let e=1;e<r.length;e++)t+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);return t};function Mo(r,t,e,n=6e4){let i=r.perto(t[0],t[1],t[2]||0,2),s=r.perto(e[0],e[1],0,2);if(!i||!s)return null;let o=r.P,a=(E,A)=>{let M=E.p0+A;return[o[2*M]/2,o[2*M+1]/2]},l=new Map,c=E=>{let A=l.get(E);return A===void 0&&(A=yo(r.linha(E,1))/(gd[Math.min(7,E.cl)]/3.6),l.set(E,A)),A},h=(E,A,M)=>{let S=r.linha(E.a,1),I=E.p-E.a.p0,[R,P]=[S[I],S[I+1]],F=[R[0]+(P[0]-R[0])*E.t,R[1]+(P[1]-R[1])*E.t],U=[...S.slice(0,I+1),F],H=[F,...S.slice(I+1)];return M?A>0?H:U.reverse():A>0?U:H.reverse()},u=E=>gd[Math.min(7,E.cl)]/3.6,f=(E,A)=>A>0?E.b:E.a,d=(E,A)=>A>0?E.a:E.b,p=new Map;for(let E of s.a.mao?[1]:[1,-1])p.set(d(s.a,E),[...p.get(d(s.a,E))||[],E]);if(i.a===s.a){let E=s.p+s.t-i.p-i.t,A=Math.sign(E)||1;if(A>0||!i.a.mao){let M=r.linha(i.a,1),S=i.p-i.a.p0,I=s.p-i.a.p0,R=h(i,1,!0)[0],P=h(s,1,!0)[0],F=A>0?[R,...M.slice(S+1,I+1),P]:[R,...M.slice(I+1,S+1).reverse(),P],U=yo(F);return{pts:F,m:U,s:U/u(i.a)}}}let x=new Map,g=new xd,m=E=>Math.hypot(E[0]-e[0],E[1]-e[1])/(gd[0]/3.6),v=0;for(let E of i.a.mao?[1]:[i.s,-i.s]){let A=h(i,E,!0),M=yo(A)/u(i.a)+(E===i.s?0:12),S=f(i.a,E);x.get(S)?.c<=M||(x.set(S,{c:M,de:null,a:i.a,s:E,l:A}),g.poe(M+m(A.at(-1)),S))}let y=new Set,_=null;for(;!g.vazia&&v++<n;){let[E,A]=g.tira();if(_&&E>=_.c)break;if(y.has(A))continue;y.add(A);let M=x.get(A);for(let S of p.get(A)||[]){let I=h(s,S,!1),R=M.c+yo(I)/u(s.a);(!_||R<_.c)&&(_={c:R,n:A,l:I})}for(let[S,I]of r.sai.get(A)||[]){let R=f(S,I),P=M.c+c(S)+(S===M.a?15:1.5);if(y.has(R)||x.get(R)?.c<=P)continue;let F=a(S,I>0?S.p1-S.p0-1:0);r.pode(F[0],F[1])&&(x.set(R,{c:P,de:A,a:S,s:I}),g.poe(P+m(F),R))}}if(!_)return null;let T=[_.l];for(let E=_.n;E!=null;){let A=x.get(E);T.push(A.l||r.linha(A.a,A.s)),E=A.de}let b=[];for(let E of T.reverse())for(let A of E){let M=b.at(-1);(!M||Math.hypot(M[0]-A[0],M[1]-A[1])>.3)&&b.push(A)}return{pts:b,m:yo(b),s:_.c}}function Q0(r,t,e){let n=1e9,i=0,s=0;for(let h=0;h<r.length-1;h++){let[u,f]=r[h],d=r[h+1][0]-u,p=r[h+1][1]-f,x=Math.max(0,Math.min(1,((t-u)*d+(e-f)*p)/(d*d+p*p||1))),g=Math.hypot(u+d*x-t,f+p*x-e);g<n&&(n=g,i=h,s=x)}if(r.length<2)return{m:0,fora:0,k:0};let[o,a]=r[i],[l,c]=r[i+1];return{m:Math.hypot(l-o,c-a)*(1-s)+yo(r.slice(i+1)),fora:n,k:i}}var Db=14,Nb=3.2,Ub=3,Fb=`#missao{position:fixed;left:16px;top:88px;width:290px;background:rgba(10,12,16,.82);border-radius:12px;padding:12px 14px;z-index:2;line-height:1.25}#missao h2{font-size:14px;font-weight:500;color:#c3c8d1}#missao b{display:block;font-weight:900;font-size:19px}#missao .lin{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:7px;font-weight:700;font-variant-numeric:tabular-nums}#missao .lin svg{width:26px;height:26px;flex:none}#missao .est{height:8px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:8px}#missao .est i{display:block;height:100%;background:#22c55e}#missao .atraso{color:#ffb27d}
#cartao{position:fixed;inset:0;z-index:15;display:grid;place-items:center;background:rgba(7,8,11,.55);padding:20px}#cartao>div{background:#14171d;border-radius:16px;padding:24px;width:min(440px,100%);display:grid;gap:12px}#cartao h2{font-weight:900;font-size:28px;line-height:1.1}#cartao p{color:#dfe2e8}#cartao dl{display:grid;grid-template-columns:1fr auto;gap:4px 16px;font-variant-numeric:tabular-nums}#cartao dd{font-weight:700;margin:0;text-align:right}#cartao .bts{display:flex;flex-wrap:wrap;gap:8px}#cartao button{min-height:48px;padding:0 18px;border-radius:10px;background:#2a2f38}#cartao button:first-child{background:var(--lar);color:#111214}#cartao .story{display:block;margin:0 auto;height:min(38vh,400px);border-radius:10px}#cartao .dica{font-size:14px;text-align:center;color:#b9bfca}#cartao{overflow:auto}
#conta{position:fixed;left:50%;top:44%;translate:-50% 0;font-weight:900;font-size:110px;text-shadow:0 2px 24px rgba(0,0,0,.7);z-index:6;pointer-events:none}
@media(pointer:coarse){.menu #missao{display:none}#missao:not([hidden])~#aviso{top:calc(env(safe-area-inset-top) + 214px)}#missao{left:auto;right:12px;top:calc(env(safe-area-inset-top) + 70px);width:min(204px,50vw);padding:9px 11px}#missao b{font-size:16px}}@media(pointer:coarse) and (orientation:landscape){#missao{right:100px;width:210px}#missao:not([hidden])~#aviso{top:54%}#conta{top:12%}}`,Pe=(r,t={},...e)=>{let n=Object.assign(document.createElement(r),t);return n.append(...e),n},Dh=class{constructor(t){this.j=t,this.m=null,this.t=0,document.head.append(Pe("style",{textContent:Fb})),this.tela=Pe("div",{id:"missao",className:"ui",hidden:!0}),this.conta=Pe("div",{id:"conta",hidden:!0}),document.getElementById("aviso").before(this.tela,this.conta);let e=new Sn(3,3,30,28,1,!0).translate(0,15,0),n=new me({transparent:!0,depthWrite:!1,side:Se,blending:Jn,uniforms:{uT:{value:0}},vertexShader:"varying float h; void main(){ h=position.y/30.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; uniform float uT; void main(){ float a=pow(1.-h,2.2)*.55+smoothstep(.04,.0,h)*.5; a*=.85+.15*sin(uT*3.-h*18.); gl_FragColor=vec4(vec3(1.,.36,.05)*a,a); }"});this.marco=new Kt(e,n),this.marco.visible=!1,this.marco.frustumCulled=!1,this.marco.renderOrder=6,t.cena.add(this.marco)}get ativa(){return!!this.m}get trava(){return this.m?.tipo==="desafio"&&this.m.larga>0}get rota(){return this.m?.rota?.pts||null}get alvo(){return this.m?.alvo||null}alterna(){if(this.m?.tipo==="entrega")return this.encerra(),this.j.aviso("Expediente encerrado.");this.entrega()}lojas(){let t=[];for(let e of this.j.cidade.Q.values())if(!(!e.pronto||!e.dados?.cara)){if(!e.lojas){e.lojas=[];let n=ee(e.dados.predios.c,Uint16Array),i=ee(e.dados.predios.v,Int16Array),s=new Map;for(let a of e.dados.cara.l){let l=W0(a[3]);l&&!s.has(a[0])&&s.set(a[0],{nome:q0(a[3]),...l})}let o=0;for(let a=0;a<n.length/5;a++){let l=n[5*a+3];if(s.has(a)){let c=0,h=0;for(let u=0;u<l;u++)c+=i[o+2*u]/20/l,h+=i[o+2*u+1]/20/l;e.lojas.push({...s.get(a),x:c+e.x,z:h+e.z})}o+=2*l+(n[5*a+4]?8:0)}}t.push(...e.lojas)}return t}entrega(){let{nav:t,car:e,aviso:n}=this.j,[i,,s]=e().p,o=e().rumo,a=this.lojas().map(l=>({...l,d:Math.hypot(l.x-i,l.z-s)})).filter(l=>l.d>90&&l.d<650).sort(()=>Math.random()-.5);for(let l of a.slice(0,12)){let c=this.naRua(l.x,l.z);if(!c||Math.hypot(c[0]-l.x,c[1]-l.z)>60)continue;let h=Mo(t,[i,s,o],c);if(!(!h||h.m>1600))return this.m={tipo:"entrega",fase:"busca",loja:l,alvo:c,rota:h,gasto:0,dano:0},this.poeMarco(),this.j.piloto(!1),this.pinta(),n(`${l.nome} chamou: ${l.oque}. Siga a linha laranja no mapa redondo.`)}n("Nenhum com\xE9rcio chamou por aqui. V\xE1 para uma regi\xE3o com mais lojas e tente de novo.")}naRua(t,e){let n=this.j.nav,i=n.perto(t,e,0,2,a=>a.cl>0&&a.cl<=6);if(!i)return null;let s=n.P,o=i.p;return[(s[2*o]+(s[2*o+2]-s[2*o])*i.t)/2,(s[2*o+1]+(s[2*o+3]-s[2*o+1])*i.t)/2]}destino(){let{nav:t,car:e,bairros:n}=this.j,[i,,s]=e().p;for(let o=0;o<40;o++){let a=Math.random()*6.283,l=700+Math.random()*1500,c=this.naRua(i+Math.sin(a)*l,s+Math.cos(a)*l);if(!c||!t.pode(...c))continue;let h=t.perto(...c,0,1,d=>d.cl>0&&d.cl<=6),u=t.nomes[h?.a.nome];if(!u)continue;let f=Mo(t,[i,s,e().rumo],c);if(f&&f.m>700&&f.m<4500)return{alvo:c,rota:f,rua:u,bairro:X0(n,...c)}}return null}chegou(){let t=this.m,{aviso:e,guarda:n,som:i}=this.j;if(t.tipo==="desafio")return this.fimDesafio();if(t.fase==="busca"){let l=this.destino();return l?(Object.assign(t,l,{fase:"leva",m0:l.rota.m,gasto:0,dano:0,prazo:V0(l.rota.s*(this.j.folga?.()||1))}),this.poeMarco(),i()?.toca(1),e(`Leve ${t.loja.oque} at\xE9 ${t.rua}, ${t.bairro}. Rua ruim estraga a encomenda.`)):(this.encerra(),e("N\xE3o achei destino saindo daqui. Tente outra entrega."))}let s=G0(t.m0,100-t.dano,t.gasto,t.prazo),o=(+n("entregas")||0)+1,a=(+n("saldo")||0)+s;n("entregas",o),n("saldo",a.toFixed(2)),i()?.toca(2),e(`Entregue${t.dano<8?" inteirinha":t.dano>60?", bem amassada":""}! Voc\xEA ganhou ${pd(s)}. Total: ${pd(a)} em ${o} ${o===1?"entrega":"entregas"}.`),this.encerra(),this.prox=6}trajeto(){let t=Y0(),{nav:e,bairros:n}=this.j;return this.dia?.d!==t&&(this.dia={d:t,t:j0(t,n,(i,s)=>e.ruaPerto(i,s),(i,s)=>Mo(e,[...i,0],s))}),this.dia.t}async desafio(){let t=this.trajeto(),{aviso:e,leva:n,piloto:i,nav:s}=this.j;if(!t)return e("O desafio de hoje n\xE3o abriu. Tente de novo amanh\xE3.");this.encerra(),this.fecha();let o=t.rota,a=Math.atan2(o.pts[1][0]-o.pts[0][0],o.pts[1][1]-o.pts[0][1]),l=this.vez={};if(!await n(t.a[0],t.a[1],a)||this.vez!==l)return;i(!1);let c=Mo(s,[...t.a,a],t.b)||o;this.m={tipo:"desafio",dia:this.dia.d,t,alvo:t.b,rota:c,gasto:0,dano:0,larga:Ub+.99},this.poeMarco(),this.pinta(),e(`Desafio de hoje: ${t.de} at\xE9 ${t.para}. Cada ponto de tremor soma meio segundo.`)}fimDesafio(){let{guarda:t,partilha:e,som:n,tipo:i}=this.j,s=this.m,o=$0(s.gasto,s.dano),a=`desafio-${s.dia}-${i()}`,l=+t(a)||0,c=!l||o<l;c&&t(a,o.toFixed(1)),n()?.toca(2);let h=s.t.rota;this.encerra();let u=`Tremor BH, desafio de ${s.dia.split("-").reverse().slice(0,2).join("/")}: ${s.t.de} at\xE9 ${s.t.para} em ${On(o)} de ${i()}. Faz melhor?`,f=(d,p)=>[Pe("dt",{textContent:d}),Pe("dd",{textContent:p})];this.cartao("Voc\xEA chegou!",c&&l?"Seu melhor tempo de hoje.":`${s.t.de} at\xE9 ${s.t.para}.`,Pe("dl",{},...f("Tempo",On(s.gasto)),...f("Tremor sofrido",`+ ${On(s.dano*Ha)}`),...f("Resultado",On(o)),...f("Seu melhor hoje",On(c?o:l))),[["Copiar texto",d=>e(u,d.currentTarget)],["Tentar de novo",()=>this.desafio()],["Fechar",()=>this.fecha()]]),this.story({dia:s.dia,de:s.t.de,para:s.t.para,gasto:s.gasto,tremor:s.dano*Ha,total:o,recorde:c,tipo:i(),pts:h.pts,km:h.m/1e3})}async story(t){let e=this.aberto;try{await document.fonts?.load("900 40px Overpass").catch(()=>{});let n=Z0(t,this.j.foto?.()),i=await K0(n);if(this.aberto!==e)return;let s=J0(i),o=Pe("button",{type:"button",className:"forte",textContent:s?"Postar no story":"Baixar imagem do story"}),a=Pe("img",{src:n.toDataURL("image/jpeg",.7),alt:`Imagem do desafio: ${t.de} at\xE9 ${t.para} em ${On(t.total)}`});a.className="story",o.onclick=async()=>{if(!s){md(i),o.textContent="Imagem baixada";return}try{await navigator.share({files:[i]})}catch(c){c.name!=="AbortError"&&(md(i),o.textContent="Imagem baixada")}};let l=Pe("p",{className:"dica",textContent:s?"No menu que abrir, escolha Instagram e depois Story.":"No celular, o bot\xE3o abre o menu para postar direto no Instagram."});e.querySelector(".bts").before(a,l),e.querySelector(".bts").prepend(o),o.focus()}catch(n){console.warn("story",n)}}cartao(t,e,n,i){this.fecha(),document.exitPointerLock?.();let s=Pe("h2",{textContent:t,tabIndex:-1}),o=Pe("div",{id:"cartao"},Pe("div",{},s,Pe("p",{textContent:e}),n,Pe("div",{className:"bts"},...i.map(([a,l])=>Pe("button",{type:"button",textContent:a,onclick:l})))));o.setAttribute("role","dialog"),o.setAttribute("aria-label",t),document.body.append(o),this.aberto=o,o.querySelector("button").focus()}fecha(){this.aberto?.remove(),this.aberto=null}encerra(){this.m=null,this.prox=0,this.vez=null,this.marco.visible=!1,this.tela.hidden=!0,this.conta.hidden=!0}cancela(t){if(!this.m&&!this.prox)return;let e=this.m;this.encerra(),e&&this.j.aviso(t)}poeMarco(){let[t,e]=this.m.alvo;this.marco.position.set(t,this.j.cidade.pronto(t,e)?this.j.cidade.relevo(t,e):this.j.car().p[1]-1,e),this.marco.visible=!0}batida(t){let e=this.m;if(!e||e.fase==="busca")return;let n=H0(t);e.gasto-(e.tBat??-9)>1&&(e.tBat=e.gasto,e.vBat=0),n>e.vBat&&(e.dano+=n-e.vBat,e.pancadas=(e.pancadas||0)+n-e.vBat,e.vBat=n)}caiu(){this.m&&this.m.fase!=="busca"&&(this.m.dano+=30)}quadro(t,e){this.prox>0&&(this.prox-=t)<=0&&(this.prox=0,this.entrega());let n=this.m;if(!n)return;this.marco.material.uniforms.uT.value+=t;let i=this.j.car(),[s,,o]=i.p,a=Math.abs(i.vel);if(n.larga>0){let c=Math.floor(n.larga);n.larga-=t;let h=Math.floor(n.larga);this.conta.hidden=!1,this.conta.textContent=h>=1?h:"J\xE1!",c!==h&&this.j.som()?.toca(h>=1?0:1),n.larga<1&&(n.larga=0);return}if(n.gasto+=t,n.tipo==="desafio"&&n.gasto>.8&&(this.conta.hidden=!0),n.fase!=="busca"&&(n.dano+=k0(a>1.5?e:0,this.j.tipo()==="moto")*(n.loja?.fragil||1)*t,n.tipo==="entrega"&&n.dano>=100))return this.encerra(),this.prox=7,this.j.aviso(`J\xE1 era: ${n.loja.oque} n\xE3o aguentou a viagem. Vem outra entrega a\xED.`);if(Math.hypot(n.alvo[0]-s,n.alvo[1]-o)<Db&&a<(n.tipo==="desafio"?99:Nb))return this.chegou();if((this.t+=t)<.25)return;this.t=0;let l=Q0(n.rota.pts,s,o);if(n.falta=l.m,n.k=l.k,l.fora>45&&n.gasto-(n.ref||0)>3){n.ref=n.gasto;let c=Mo(this.j.nav,[s,o,i.rumo],n.alvo);c&&(n.rota=c)}Math.hypot(n.alvo[0]-s,n.alvo[1]-o)<600&&this.poeMarco(),this.pinta()}pinta(){let t=this.m;if(!t)return;this.tela.hidden=!1;let e=this.j.car(),[n,,i]=e.p,s=t.rota.pts,o=s[Math.min(s.length-1,(t.k||0)+2)],a=Math.atan2(o[0]-n,o[1]-i)-e.rumo,l=t.falta??t.rota.m,c=l>950?(l/1e3).toFixed(1).replace(".",",")+" km":Math.max(0,Math.round(l/10)*10)+" m",h=t.prazo?t.prazo-t.gasto:t.gasto,u=t.tipo==="desafio"?["Desafio do dia","At\xE9 "+t.t.para]:t.fase==="busca"?["Buscar "+t.loja.oque,t.loja.nome]:["Entregar em",`${t.rua}, ${t.bairro}`],f=Math.hypot(t.alvo[0]-n,t.alvo[1]-i)<40&&t.tipo==="entrega",d=`<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-9 7 8 0 4-7 8Z" fill="#ff6a13" transform="rotate(${(-a*180/Math.PI).toFixed(0)})"/></svg>`;if(this.tela.replaceChildren(Pe("h2",{textContent:u[0]}),Pe("b",{textContent:u[1]}),Pe("div",{className:"lin",innerHTML:d},Pe("span",{textContent:f?"Pare no c\xEDrculo":c}),Pe("span",{className:h<0?"atraso":"",textContent:t.fase==="busca"?"":h<0?"atraso "+On(-h):On(h)}))),t.tipo==="desafio")this.tela.append(Pe("div",{className:"lin"},Pe("span",{textContent:"Tremor"}),Pe("span",{textContent:"+ "+On(t.dano*Ha)})));else if(t.fase==="leva"){let p=Math.max(0,100-t.dano),x=Pe("i");x.style.width=p+"%",x.style.background=p>70?"#22c55e":p>35?"#f59e0b":"#ef4444";let g=Pe("div",{className:"est"},x);g.setAttribute("role","img"),g.setAttribute("aria-label",`Encomenda ${Math.round(p)}% inteira`),this.tela.append(g)}}};var Nh={dia:"Dia",noite:"Noite",chuva:"Chuva",temporal:"Noite de chuva"},Fh={value:0},tg={value:0},Oh={value:new It(1,1,1)},Ob=.72,Bb={dia:{},noite:{sol:[10335456,1.5],amb:.85,ceu:659746,fog:[1054762,1.15],leve:[.21,.24,.33],arv:[.1,.12,.18]},chuva:{sol:[14673646,1.5],amb:1.75,ceu:9147806,fog:[9147806,1.7],leve:[.52,.54,.55],arv:[.42,.46,.5]},temporal:{sol:[10335456,.8],amb:.7,ceu:790553,fog:[1053983,1.7],leve:[.17,.195,.26],arv:[.08,.09,.125]}},bo={janela:"cor=mix(cor,j.rgb,j.a);",rua:"float sarj=",ceuLeve:"irradiance+=max(vec3(0.)",reflexo:"totalEmissiveRadiance+=vec3(.42,.55,.78)"};function zb(r){let t=r.replace("#include <common>",`#include <common>
uniform float uNoite,uMolhado; uniform vec3 uCeuK;`);return t.includes(bo.janela)&&(t=t.replace(bo.janela,bo.janela+" if(uNoite>.01&&jn.b<.4&&j.a>.5){ float ac=h21(vec2(s*61.+cx*7.3,andar*3.1+vA.w)); if(ac<(andar<.5?.16:.34)){ vec3 tom=mix(vec3(1.,.62,.28),vec3(.80,.90,1.),step(.26,ac)); totalEmissiveRadiance+=tom*(.22+.5*dot(j.rgb,vec3(.333)))*uNoite*(.5+1.4*ac); } }")),t.includes(bo.rua)&&(t=t.replace(" diffuseColor.rgb=cor;",` if(uMolhado>.01){ float poca=smoothstep(.52,.70,fbm(vP.xz*.13+17.)); cor*=1.-uMolhado*(.30+.22*poca); rel*=1.-uMolhado*.75*poca; asp=mix(asp,mix(.42,.10,poca),uMolhado); }
 diffuseColor.rgb=cor;`)),t.replace(bo.ceuLeve,"irradiance+=uCeuK*max(vec3(0.)").replace(bo.reflexo,"totalEmissiveRadiance+=uCeuK*vec3(.42,.55,.78)")}function eg(){let r=Ni.prototype.material;if(r.clima)return;let t=function(e,n){let i=r.call(this,e,n),s=i.onBeforeCompile;return i.onBeforeCompile=(o,a)=>{s.call(i,o,a),Object.assign(o.uniforms,{uNoite:Fh,uMolhado:tg,uCeuK:Oh}),o.fragmentShader=zb(o.fragmentShader)},i};t.clima=!0,Ni.prototype.material=t}var Uh=class{constructor(t){Object.assign(this,t);let e=t.cena;this.modo="dia",this.padrao={sol:t.sol.color.getHex(),forca:t.sol.intensity,amb:e.environmentIntensity,ceu:e.background,fog:e.fog.color.getHex(),dens:e.fog.density},this.t=9,this.postes=new Map;let n=t.leve?500:1400,i=new Float32Array(n*6),s=new Float32Array(n*2);for(let a=0;a<n;a++){let l=Math.random(),c=Math.random(),h=Math.random();i.set([l,c,h,l,c,h],6*a),s[2*a+1]=1}let o=new Qt;o.setAttribute("position",new xe(i,3)),o.setAttribute("aP",new xe(s,1)),this.uC={uT:{value:0},uCam:{value:new O},uCor:{value:new It}},this.gotas=new Wi(o,new me({transparent:!0,depthWrite:!1,uniforms:this.uC,vertexShader:"attribute float aP; uniform float uT; uniform vec3 uCam; varying float a; void main(){ vec3 L=vec3(30.,18.,30.); vec3 v=position*L; v.y-=uT*13.; v.x+=uT*1.2; v=mod(v-uCam+L*.5,L)-L*.5+uCam; v.y+=aP*.5; v.x-=aP*.05; a=aP*.35+.08; a*=smoothstep(1.,4.,distance(v,uCam)); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }",fragmentShader:"uniform vec3 uCor; varying float a; void main(){ gl_FragColor=vec4(uCor,a); }"})),this.gotas.frustumCulled=!1,this.gotas.visible=!1,e.add(this.gotas),this.matLuz=new me({transparent:!0,depthWrite:!1,blending:Jn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uF:{value:0}},vertexShader:"attribute vec2 aQ; varying vec2 q; varying float d; void main(){ q=aQ; vec4 v=modelViewMatrix*vec4(position,1.); d=-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 q; varying float d; uniform float uF; void main(){ float r=length(q), a=pow(max(0.,1.-r),2.)*uF*smoothstep(260.,120.,d); gl_FragColor=vec4(vec3(1.,.66,.34)*a,1.); }"}),this.matBola=new ms({color:16763024,size:1.6,transparent:!0,depthWrite:!1,blending:Jn,map:kb(),fog:!0})}get noite(){return this.modo==="noite"||this.modo==="temporal"}get chove(){return this.modo==="chuva"||this.modo==="temporal"}get piso(){return this.chove?Ob:1}proximo(){let t=Object.keys(Nh);return t[(t.indexOf(this.modo)+1)%t.length]}muda(t){Nh[t]||(t="dia"),this.modo=t;let e=Bb[t],n=this.padrao,i=this.cena;this.sol.color.setHex(e.sol?.[0]??n.sol),this.sol.intensity=e.sol?.[1]??n.forca,this.sol.shadow.intensity=this.noite?.35:1,i.environmentIntensity=e.amb??n.amb,i.background=e.ceu===void 0?n.ceu:new It(e.ceu),i.fog.color.setHex(e.fog?.[0]??n.fog),i.fog.density=n.dens*(e.fog?.[1]??1),Fh.value=this.noite?1:0,tg.value=this.chove?1:0,Oh.value.setRGB(...e.leve||[1,1,1]),this.arv=e.arv||[1,1,1],this.gotas.visible=this.chove,this.uC.uCor.value.setRGB(...this.noite?[.45,.48,.55]:[.8,.84,.88]),this.matLuz.uniforms.uF.value=this.leve?.5:1.1,this.t=9,this.farois(),this.ajeita()}farois(){if(this.noite&&!this.luz){let t=this.luz=new Ys(16773328,900,90,.55,.7,1.6);t.castShadow=!1,this.cena.add(t,t.target)}else!this.noite&&this.luz&&(this.cena.remove(this.luz,this.luz.target),this.luz.dispose(),this.luz=null)}ajeita(){let t=this.cidade?[...this.cidade.Q.values()].filter(n=>n.pronto).map(n=>n.mundo):[this.mundo],e=new Set(t);for(let n of t){let i=n.arv?.material.uniforms;i&&i.uLuz.value.k!==this.modo&&(i.uLuz.value.setRGB(2*this.arv[0],1.86*this.arv[1],1.6*this.arv[2]),i.uAmb.value.setRGB(.775*this.arv[0],.9*this.arv[1],1.1*this.arv[2]),i.uLuz.value.k=this.modo),this.noite&&!this.postes.has(n)&&this.postes.set(n,this.acende(n))}for(let[n,i]of this.postes)if(!e.has(n)||!this.noite){for(let s of i.children)s.geometry.dispose();i.removeFromParent(),this.postes.delete(n)}}acende(t){let e=ee(t.d.postes,Int16Array),n=[],i=[],s=[],o=[],a=8.5,l=4,c=new de;for(let d=0;d<e.length;d+=3){let p=-e[d+2]/1e3,x=e[d]/20+Math.cos(p)*2.6,g=e[d+1]/20-Math.sin(p)*2.6,m=n.length/3;o.push(x,t.t.relevo(e[d]/20,e[d+1]/20)+7.95,g);for(let v=0;v<=l;v++)for(let y=0;y<=l;y++){let _=y/l*2-1,T=v/l*2-1;if(n.push(x+_*a,t.t.relevo(x+_*a,g+T*a)+.05,g+T*a),i.push(_,T),v<l&&y<l){let b=m+v*(l+1)+y;s.push(b,b+l+1,b+1,b+1,b+l+1,b+l+2)}}}if(!o.length)return c;let h=new Qt;h.setAttribute("position",new Wt(n,3)),h.setAttribute("aQ",new Wt(i,2)),h.setIndex(s);let u=new Qt;u.setAttribute("position",new Wt(o,3));let f=new Kt(h,this.matLuz);return f.renderOrder=3,c.add(f,new Gs(u,this.matBola)),t.desl&&c.position.copy(t.desl),c.updateMatrixWorld(!0),this.cena.add(c),c}quadro(t,e,n){if(n.farol=this.noite,this.chove&&(this.uC.uT.value=(this.uC.uT.value+t)%3600,this.uC.uCam.value.copy(e.position)),this.luz){let i=Math.sin(n.rumo),s=Math.cos(n.rumo),o=n.M,a=n.C.frente;this.luz.position.set(n.p[0]+i*a,n.p[1]+.25,n.p[2]+s*a),this.luz.target.position.set(n.p[0]+o[2]*22,n.p[1]+o[5]*22-.9,n.p[2]+o[8]*22),this.luz.target.updateMatrixWorld()}(this.t+=t)>.5&&(this.t=0,this.ajeita())}};function kb(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new mi(r)}function ng(r,t){let e=(r||"").split(",").map(Number);if(e.length<2||e.length>3||!r.trim()||e.some(o=>!Number.isFinite(o)))return null;let[n,i,s=0]=e;return n<t.ox-t.cx||n>t.x1-t.cx||i<t.cy-t.y1||i>t.cy-t.oy?null:[n,i,s*Math.PI/180]}function ig(r,t,e,n,i,s){let o=Math.round((n*180/Math.PI%360+360)%360);return`${r}?av=livre&em=${Math.round(t)},${Math.round(e)},${o}&v=${i}${s&&s!=="dia"?"&clima="+s:""}`}async function sg(r,t,e){if(e&&navigator.share)try{return await navigator.share({text:r,url:t}),"enviado"}catch(n){if(n.name==="AbortError")return"cancelado"}try{return await navigator.clipboard.writeText(`${r} ${t}`),"copiado"}catch{return"falhou"}}var Hb="https://tremor-bh.vercel.app/lentidao.json",zh={sem:"Tr\xE2nsito desligado",comum:"Tr\xE2nsito comum",real:"Tr\xE2nsito real",pico:"Tr\xE2nsito de pico"},rg=1.5,So=50,Va=14,og=3,Vb=0,Gb=4,Wb=5,hr=[[10,"#f0249b","quase parado"],[20,"#EF4444","lento"],[30,"#F59E0B","devagar"],[45,"#A3E635","andando bem"],[1/0,"#16A34A","livre"]],Bh=r=>hr.find(t=>r<=t[0]);function qb(r,t,e){let n=Math.PI/180,i=6378137,s=1/298.257222101,o=s*(2-s),a=o*o,l=a*o,c=o/(1-o),h=t*n,u=Math.sin(h),f=Math.cos(h),d=i/Math.sqrt(1-o*u*u),p=Math.tan(h)**2,x=c*f*f,g=f*(r+45)*n,m=i*((1-o/4-3*a/64-5*l/256)*h-(3*o/8+3*a/32+45*l/1024)*Math.sin(2*h)+(15*a/256+45*l/1024)*Math.sin(4*h)-35*l/3072*Math.sin(6*h)),v=5e5+.9996*d*(g+(1-p+x)*g**3/6+(5-18*p+p*p+72*x-58*c)*g**5/120),y=1e7+.9996*(m+d*Math.tan(h)*(g*g/2+(5-p+9*x+4*x*x)*g**4/24+(61-58*p+p*p+600*x-330*c)*g**6/720));return[v-e.cx,e.cy-y]}function Xb(r){let t=new Date(r-108e5),e=t.getUTCHours(),n=t.getUTCDay()%6===0;return e<6||e>=20?Gb:n?Wb:e<10?1:e<16?2:og}var vd=class{constructor(t,e,n=Date.now){if(!Array.isArray(t?.ruas)||!Array.isArray(t.periodos))throw new Error("lentidao.json em outro formato");this.agora=n,this.pico=!1,this.periodos=t.periodos,this.grade=new Map,this.l=[];for(let i of t.ruas){let s=i?.[2],o=i?.[3];if(!Array.isArray(s)||!Array.isArray(o)||s.length<4)continue;let a=[];for(let h=0;h+1<s.length;h+=2)a.push(qb(s[h],s[h+1],e));if(a.some(h=>!h.every(Number.isFinite)))continue;let l={p:a,v:t.periodos.map((h,u)=>o[u]?.[0]>0?o[u][0]:0)},c=new Set;this.l.push(l);for(let h=0;h+1<a.length;h++){let u=Math.hypot(a[h+1][0]-a[h][0],a[h+1][1]-a[h][1]),f=Math.ceil(u/20)||1;for(let d=0;d<=f;d++)c.add(this.cel(a[h][0]+(a[h+1][0]-a[h][0])*d/f,a[h][1]+(a[h+1][1]-a[h][1])*d/f))}for(let h of c)(this.grade.get(h)||this.grade.set(h,[]).get(h)).push(l)}if(!this.l.length)throw new Error("lentidao.json vazio")}cel(t,e){return Math.floor(t/So)*1e5+Math.floor(e/So)}get periodo(){return this.pico?og:Xb(this.agora())}vel(t,e=this.periodo){return t.v[e]||t.v[Vb]}kmh(t,e,n){let i=Math.sin(n),s=Math.cos(n),o=new Set,a=Va,l=null;for(let c of[-Va,Va])for(let h of[-Va,Va])for(let u of this.grade.get(this.cel(t+c,e+h))||[])if(!o.has(u)){o.add(u);for(let f=0;f+1<u.p.length;f++){let[d,p]=u.p[f],x=u.p[f+1][0]-d,g=u.p[f+1][1]-p,m=Math.hypot(x,g);if(m<.5||(x*i+g*s)/m<.7)continue;let v=Math.max(0,Math.min(1,((t-d)*x+(e-p)*g)/(m*m))),y=Math.hypot(d+x*v-t,p+g*v-e);y<a&&(a=y,l=u)}}return l?this.vel(l):0}desenha(t,e,n,i,s,o){let a=hr.map(()=>[]),l=new Set,c=this.periodo;for(let h=-i;h<=i+So;h+=So)for(let u=-i;u<=i+So;u+=So)for(let f of this.grade.get(this.cel(e+h,n+u))||[])l.has(f)||(l.add(f),a[hr.indexOf(Bh(this.vel(f,c)))].push(f));this.traca(t,a,s,o)}desenhaTudo(t,e,n){let i=hr.map(()=>[]),s=this.periodo;for(let o of this.l)i[hr.indexOf(Bh(this.vel(o,s)))].push(o);this.traca(t,i,e,n)}traca(t,e,n,i){t.save(),t.lineCap=t.lineJoin="round",t.lineWidth=i;for(let s=hr.length-1;s>=0;s--){t.strokeStyle=hr[s][1],t.beginPath();for(let o of e[s])o.p.forEach((a,l)=>t[l?"lineTo":"moveTo"](...n(a)));t.stroke()}t.restore()}};async function ag(r,t=Hb){let e=await fetch(t,{signal:AbortSignal.timeout(15e3)});if(!e.ok)throw new Error("lentid\xE3o "+e.status);return new vd(await e.json(),r)}var At=r=>document.querySelector(r),vn=new URLSearchParams(location.search),Hh=matchMedia("(pointer:coarse)").matches,ur=O,kh=(r,t,e)=>Math.min(e,Math.max(t,r)),ze=(r,t)=>{try{if(t===void 0)return localStorage.getItem("tbh-"+r);localStorage.setItem("tbh-"+r,t)}catch{return null}},ln=vn.get("q")||ze("q")||(Hh?"leve":"alta"),vi={alta:{dpr:1.5,sombra:4096,ao:!0,bloom:!0,msaa:4,longe:4500},media:{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3},leve:{dpr:1.25,min:.65,sombra:1536,ao:!1,bloom:!1,msaa:0,longe:3e3}}[ln]||(ln="media",{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3}),Yb=()=>{try{let r=document.createElement("canvas").getContext("webgl"),t=r.getExtension("WEBGL_debug_renderer_info"),e=t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER);return r.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}};vn.has("fraco")&&ze("fraco",vn.get("fraco"));var ss=ln==="leve"&&(ze("fraco")==="1"||ze("fraco")!=="0"&&x0(Yb(),navigator.deviceMemory));ss&&Object.assign(vi,{dpr:1,min:.55,sombra:1024,longe:2400});var Be=vn.get("v")||ze("v")||"carro";ao[Be]||(Be="carro");var As={livre:{nome:"Centro de BH",botao:"BH livre",tam:[9e3,0]},teresa:{nome:"Teresa Cristina",tam:[7730,2752]},antonio:{nome:"Ant\xF4nio Carlos",tam:[7557,2334]},cristiano:{nome:"Cristiano Machado",tam:[6696,2201]},amazonas:{nome:"Amazonas",tam:[6352,2348]}},In=vn.get("av")||ze("av")||"livre";As[In]||(In="teresa");ze("av",In);var Ee=In==="livre",Vh={mundo:`mundo-${In}.json`,mapa:`mapa-${In}.png`};At("#capa h1").textContent=Ee?"Dirija por BH":"Dirija na "+As[In].nome;Ee&&(At("#capa p").textContent="Belo Horizonte inteira, rua por rua, com o asfalto tremendo onde um celular j\xE1 mediu. Toque no mapa redondo para escolher o bairro.",At("#br").textContent="Voltar \xE0 rua");document.title=Ee?"Tremor BH, dirija por BH":"Tremor BH, dirija na "+As[In].nome;for(let[r,t]of Object.entries(As)){let e=document.createElement("button");e.textContent=t.botao||t.nome,e.dataset.av=r,e.setAttribute("aria-pressed",r===In),e.onclick=()=>{if(r===In)return;ze("av",r);let n=new URLSearchParams(location.search);n.set("av",r),location.search=n},At("#avs").append(e)}var yA={[Vh.mundo]:As[In].tam[0],[Vh.mapa]:As[In].tam[1],"ceu.jpg":411},_d={},jb=5910+As[In].tam[0]+As[In].tam[1]+(Be==="moto"?4500:2200),$b=()=>{let r=Object.values(_d).reduce((t,e)=>t+e,0)/1024;At("#barra i").style.width=Math.min(98,r/jb*100)+"%",At("#carga").textContent=`Carregando ${Ee?"BH":"a avenida"}: ${(r/1024).toFixed(1).replace(".",",")} MB`},Zb=At("meta[name=cidade]")?.content||"";async function ws(r){let t=await fetch(r.startsWith("q/")?Zb+r:r);if(!t.ok)throw new Error(r+" "+t.status);let e=t.body.getReader(),n=[];for(;;){let{done:i,value:s}=await e.read();if(i)break;n.push(s),_d[r]=(_d[r]||0)+s.length,$b()}return new Blob(n)}async function is(r,t={}){let e={premultiplyAlpha:"none",colorSpaceConversion:"none"},n=await createImageBitmap(await ws(r),{imageOrientation:t.vira===!1?"none":"flipY",...e});if(ss&&n.width>=1024){let s=n;n=await createImageBitmap(s,{resizeWidth:s.width/2,resizeHeight:s.height/2,resizeQuality:"medium",...e}),s.close()}let i=new He(n);return i.flipY=!1,i.colorSpace=t.cor?Ie:gi,i.wrapS=i.wrapT=on,i.anisotropy=ss?2:ln==="leve"?4:12,i.needsUpdate=!0,i}var cg=new Map,Kb=URL.createObjectURL.bind(URL),Jb=gs.prototype.load;URL.createObjectURL=r=>{let t=Kb(r);return cg.set(t,r),t};gs.prototype.load=function(r,t,e,n){let i=cg.get(r);if(!i)return Jb.call(this,r,t,e,n);createImageBitmap(i,{...this.options,colorSpaceConversion:"none"}).then(t,n)};async function Qb(){eg(),ln==="leve"&&p0();let r=new Bl({antialias:!vi.bloom,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,vi.dpr)),r.shadowMap.enabled=!0,r.shadowMap.type=Fc,r.toneMapping=Xr,r.toneMappingExposure=.95,At("#tela").append(r.domElement);let t=["asfalto","rachado","calcada","concreto","reboco","telha","grama"],e={},n=Ee?Promise.all(["q/cidade.json","q/indice.json","q/grafo.json","q/horizonte.json","q/silhuetas.json","q/bairros.json","q/caras.json","q/viadutos.json.gz","trafego.json","q/lisos.json","q/ciclovias.json.gz"].map(N=>ws(N).then(tt=>/gz$/.test(N)?mo(tt):tt.text().then(JSON.parse)).catch(tt=>{if(/horizonte|silhuetas|bairros|caras|viadutos|trafego|lisos|ciclovias/.test(N))return null;throw tt}))):Promise.all([ws(Vh.mundo).then(N=>N.text()).then(JSON.parse),ws(Vh.mapa).then(N=>createImageBitmap(N,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))]),[[i,s,o,a,l,c,h,u,f,d,p],x]=await Promise.all([n,ws(ao[Be].arquivo).then(N=>N.text()),...t.flatMap(N=>[is(N+".jpg",{cor:1}).then(tt=>e[N]=tt),is(N+"_n.jpg").then(tt=>e[N+"_n"]=tt)]),is("metal_n.jpg").then(N=>e.metal_n=N),...["arvores","fachada","danos"].map(N=>is(N+".webp",{cor:1}).then(tt=>e[N]=tt)),is("fachada_n.webp").then(N=>e.fachada_n=N),...Ee?[is("predios.webp",{cor:1}).then(N=>e.predios=N),is("predios_n.webp").then(N=>e.predios_n=N)]:[],is("danos_n.webp").then(N=>e.danos_n=N),is("ceu.jpg",{cor:1}).then(N=>e.ceu=N)]);At("#carga").textContent="Montando pr\xE9dios, postes e buracos",await new Promise(N=>setTimeout(N,30));let g,m,v,y,_=null;if(Ee){if(m=g=new xh(i,s,e,ln,ws,h||[],u&&new bh(u),d||[],p),ss&&(m.raio=400),v=new vh(o,(vt,Bt)=>m.existe(vt,Bt),m),_=ng(vn.get("em"),i),_){let vt=v.ruaPerto(_[0],_[1]);_=vt&&[...vt,_[2]]}let[N,tt]=_||[i.praca_sete[0]-i.cx,i.cy-i.praca_sete[1]];At("#carga").textContent=_?"Carregando o lugar do link":"Carregando o Centro",await m.atualiza(N,tt,0,0,!0),v.inicia(N,tt,_?_[2]:-.75),y=v.ponto(2)}else{let N=new OffscreenCanvas(s.width,s.height),tt=N.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});tt.drawImage(s,0,0);let vt=tt.getImageData(0,0,s.width,s.height).data;e.mapa=new Qe(new Uint8Array(vt.buffer),s.width,s.height),e.mapa.minFilter=e.mapa.magFilter=ke,e.mapa.needsUpdate=!0,g=new io(i,vt)}let T=N=>{if(Ee)return 0;let tt=i.rotas[N].p,vt=0,Bt=0;for(let zt=0;zt<tt.length;zt+=20)Bt++,g.medido(tt[zt]/20,tt[zt+1]/20)>.05&&vt++;return vt/Math.max(1,Bt)},b={ida:T("ida"),volta:T("volta")},E=N=>(N==="volta"?"Pista de volta: ":"Pista de ida: ")+(b[N]>.8?"toda medida por celular.":b[N]>.3?"parte medida por celular.":"quase ningu\xE9m mediu este lado ainda."),A=new jo,M=Ee?m:new Ni(i,g,e,ln);A.add(M.cena);let S=Ee&&a&&new Ah(a,i),I;S&&(A.add(S.cena),S.atualiza(m.montados()),l&&A.add((I=new Rh(l,S,ln==="leve",ss?1700:2600)).cena)),e.ceu.mapping=Yr,A.background=e.ceu;let R=new to(r);A.environment=R.fromEquirectangular(e.ceu).texture,A.backgroundIntensity=2.6,A.environmentIntensity=2.9,A.fog=new Yo(11123917,Ee?ln==="leve"?.0019:.0015:52e-5);let P=new js(16772562,7.4),F=ln==="leve"?60:85;P.castShadow=!0,P.shadow.mapSize.setScalar(vi.sombra),Object.assign(P.shadow.camera,{left:-F,right:F,top:F,bottom:-F,near:10,far:420}),P.shadow.bias=-25e-5,P.shadow.normalBias=.035,A.add(P,P.target);let U=new Xe(62,1,.12,vi.longe);A.add(U);let H=new Uh({cena:A,sol:P,cidade:m,mundo:M,leve:ln==="leve"}),G=Ee&&f&&vn.get("transito")!=="0"?new Ih(m,v,ss?90:{alta:700,media:450,leve:220}[ln],ss?170:{alta:420,media:380,leve:260}[ln]):null,q=G&&new Ch(f,G.n,ln==="leve",Fh,Oh);q&&A.add(q.cena);let V=null,K=document.createElement("canvas");K.width=384,K.height=216;let it=K.getContext("2d"),Mt=new mi(K);Mt.colorSpace=Ie;let Vt={},at={[Be]:x},et,k,Y=Zl[ze("cor")]?ze("cor"):"prata",nt=async N=>Vt[N]||=await Fm(N,at[N]||=await ws(ao[N].arquivo).then(tt=>tt.text()),Mt),ut=new Float32Array(240),z=new La(g,ao[Be].fisica),St=new Yl,Ct=new fh,D=new dh,$t=new ph,Ft=new mh,wt=Ee?{livre:v}:Object.fromEntries(Object.entries(i.rotas).map(([N,tt])=>[N,new so(tt.p)])),pt=Ee?"livre":"ida",Xt=pt,lt=!0,Ut=!1,Jt=vn.get("cam")||"fora",ue=!1,L=0,w=0,X=0,Q,st=!1,$=()=>Q={km:0,s:[],m:[],pior:null,media:[]};$();let xt=(N,tt=6)=>{Xt=N;let vt=wt[N],[Bt,zt,ie]=vt.ponto(tt);Ee&&m.andar(Bt,zt,ie),z.poe(Bt,zt,ie,lt?8:0),G?.chegou(Bt,zt),vt.acha(Bt,zt),St.limpa(),D.limpa(),$t.limpa(),ut.fill(0),ot.set(Bt-Math.sin(ie)*6,z.p[1]+2.2,zt-Math.cos(ie)*6),yt=ie,Rt=z.p[1]},ot=new ur,_t=new ur,Lt={p:new ur,q:new an},ct={p:new ur,q:new an},yt=0,Rt=0,bt={},mt={e:0,d:0,gas:0,freio:0,emp:0},jt={c:()=>ht(),v:()=>gt(),p:()=>Dt(!lt),r:()=>rt(),m:()=>ft(),t:()=>At("#bm").click(),f:()=>B.centra(),q:()=>B.tras=!0};addEventListener("keydown",N=>{if(N.repeat){/Arrow| /.test(N.key)&&N.preventDefault();return}let tt=N.key.toLowerCase();/arrow| /.test(tt)&&N.preventDefault(),bt[tt]=1,Ut&&(jt[tt]?.(),lt&&/^(w|a|s|d|arrow.*)$/.test(tt)&&Dt(!1))}),addEventListener("keyup",N=>{bt[N.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let N in bt)bt[N]=0});for(let[N,tt]of[["#be","e"],["#bd","d"],["#bg","gas"],["#bf","freio"],["#bw","emp"]]){let vt=At(N),Bt=zt=>ie=>{ie.preventDefault(),mt[tt]=zt,vt.classList.toggle("ativo",!!zt),zt&&lt&&Dt(!1)};vt.addEventListener("pointerdown",zt=>{vt.setPointerCapture(zt.pointerId),Bt(1)(zt)});for(let zt of["pointerup","pointercancel","lostpointercapture"])vt.addEventListener(zt,Bt(0));vt.addEventListener("contextmenu",zt=>zt.preventDefault())}let B=new Sh(ze,N=>ne(N?"Mouse preso: mova para olhar em volta. Esc ou um clique solta.":"Mouse solto. Clique na tela para prender de novo."));B.muda(Jt),B.liga(At("#tela"),()=>Ut),addEventListener("keyup",N=>{N.key.toLowerCase()==="q"&&(B.tras=!1)});let ht=()=>{Jt={fora:"dentro",dentro:"capo",capo:"fora"}[Jt],B.muda(Jt),Gt()},gt=()=>{ue=!ue,At("#bv").setAttribute("aria-pressed",ue),At("#legenda").hidden=!ue},Dt=N=>{N&&!lt&&V?.cancela("No piloto autom\xE1tico a miss\xE3o n\xE3o vale: encerrei por aqui."),lt=N,At("#bp").setAttribute("aria-pressed",N),N&&wt[Xt].acha(z.p[0],z.p[2])},ft=()=>{Ct.on?Ct.desliga():Ct.liga(),At("#bs").setAttribute("aria-pressed",Ct.on)},rt=()=>{if(Ee){v.inicia(z.p[0],z.p[2],z.rumo);let Bt=lt;lt=!1,xt("livre",1),lt=Bt;return}let N=1e9,tt=Xt;for(let Bt in wt){let zt=wt[Bt].acha(z.p[0],z.p[2]);zt<N&&(N=zt,tt=Bt)}let vt=lt;lt=!1,xt(tt,wt[tt].i),lt=vt};Ee&&document.body.classList.add("livre"),At("#rec").onclick=()=>{let N=document.body.classList.toggle("enxuto");At("#rec").setAttribute("aria-expanded",!N),At("#rec").setAttribute("aria-label",N?"Mostrar medi\xE7\xF5es":"Esconder medi\xE7\xF5es")},At("#nx").onclick=()=>document.body.classList.add("semaviso"),At("#bc").onclick=ht,At("#bx").onclick=()=>{let N=document.body.classList.toggle("menu");At("#bx").textContent=N?"Fechar":"Mais",At("#bx").setAttribute("aria-expanded",N)},At("#bv").onclick=gt,At("#bp").onclick=()=>Dt(!lt),At("#br").onclick=rt,At("#bs").onclick=ft,At("#bq").value=ln,At("#bq").onchange=N=>{ze("q",N.target.value),ze("q")===N.target.value?location.reload():location.search="?q="+N.target.value};let Ot=N=>{_&&v.inicia(..._),Ut=!0,Dt(N),document.body.classList.add("jogando"),Ct.liga(),At("#bs").setAttribute("aria-pressed",Ct.on),$(),xt(pt,_?1:6),ne(N?"O piloto autom\xE1tico anda a 45 km/h. Aperte qualquer dire\xE7\xE3o para assumir.":Hh?"Use os bot\xF5es para acelerar e virar."+(Be==="moto"?" Empina + acelera levanta a frente; dose o acelerador para equilibrar.":" Drift na curva, acelerando, solta a traseira."):"Setas ou WASD dirigem, espa\xE7o \xE9 o freio de m\xE3o"+(Be==="moto"?"":" (na curva, acelerando, faz drift)")+". Clique na tela para olhar com o mouse; a roda aproxima."+(Be==="moto"?" Segure E e acelere para empinar; dose o acelerador para equilibrar.":""))};At("#dirigir").onclick=()=>Ot(!1),At("#olhar").onclick=()=>Ot(!0);let te,ne=N=>{let tt=At("#aviso");tt.textContent=N,tt.classList.add("ve"),clearTimeout(te),te=setTimeout(()=>tt.classList.remove("ve"),5200)};r.domElement.addEventListener("webglcontextlost",()=>{ne("A placa de v\xEDdeo ficou sem mem\xF3ria. Feche outras abas, recarregue a p\xE1gina e, se repetir, escolha a imagem leve."),clearTimeout(te)});let ge=null,wn=Ee&&new wh(v,i,s,async(N,tt,vt={})=>{V?.cancela("Voc\xEA foi pelo mapa: a miss\xE3o foi encerrada.");let Bt=v.ruaPerto(N,tt,vt.rua);if(!Bt||([N,tt]=Bt,ne(vt.nome?`Indo para ${vt.nome}\u2026`:"Indo para l\xE1\u2026"),await m.atualiza(N,tt,0,0,!0),!v.inicia(N,tt,z.rumo,vt.rua)))return ne("N\xE3o achei rua ali perto. Escolha outro ponto do mapa.");let zt=lt;lt=!1,xt("livre",1),lt=zt,ne(vt.nome?`Chegou: ${vt.nome}. Bora rodar.`:"Chegou. Bora rodar.")},c||[],()=>ge||=ws("q/enderecos.json.gz").then(mo).catch(N=>{throw console.warn("endere\xE7os",N),ge=null,N}),ze),Bn=()=>({x:z.p[0],y:z.p[1]-z.C.cg,z:z.p[2],rumo:z.rumo,vel:z.vel,meia:z.C.meiaLarg,frente:z.C.frente,tras:z.C.tras}),To=async(N,tt,vt)=>{let Bt=await sg(N,tt,Hh&&!vt);if(vt){vt.textContent=Bt==="copiado"?"Texto copiado":"N\xE3o deu para copiar";return}Bt==="copiado"&&ne("Copiado! \xC9 s\xF3 colar na conversa."),Bt==="falhou"&&ne("N\xE3o consegui copiar aqui. O endere\xE7o \xE9 "+tt)};Ee&&(V=new Dh({folga:()=>G?.lento?rg:1,nav:v,cidade:m,bairros:c||[],cena:A,guarda:ze,aviso:ne,car:()=>z,tipo:()=>Be,piloto:N=>Dt(N),som:()=>Ct,partilha:(N,tt)=>To(N,Ge()+"?av=livre",tt),foto:()=>(kt?kt.render(.016):r.render(A,U),r.domElement),leva:async(N,tt,vt)=>{if(ne("Indo para a largada\u2026"),await m.atualiza(N,tt,0,0,!0),!m.pronto(N,tt)||!v.inicia(N,tt,vt))return ne("A largada n\xE3o carregou. Confira a internet e tente de novo."),!1;let Bt=lt;return lt=!1,xt("livre",1),lt=Bt,!0}})),G&&(G.buzina=N=>{let tt=N.x-z.p[0],vt=N.z-z.p[2];Ct.buzina(Math.sin(Math.atan2(tt,vt)-z.rumo)>0?-1:1,Math.hypot(tt,vt),N.tipo==="moto")});let oi=(N,tt)=>{H.muda(N),g.aderencia=H.piso,ze("clima",H.modo),At("#bcl").textContent=Nh[H.modo],tt||ne({dia:"Dia claro.",noite:"Noite: farol e postes acesos.",chuva:"Chuva: a pista escorrega, freie antes.",temporal:"Noite de chuva: v\xE1 com calma."}[H.modo])},zn=null,_i="comum",fr=!1,rs=async(N,tt)=>{if(!G||fr||!zh[N])return;let vt=!1;if((N==="real"||N==="pico")&&!zn){fr=At("#btr").disabled=!0;try{zn=await ag(i)}catch(zt){console.warn(zt),N="comum",vt=!0,tt||ne("N\xE3o consegui baixar o tr\xE2nsito medido. Confira a internet e tente de novo."),tt=!0}fr=At("#btr").disabled=!1}_i=N,vt||ze("transito",N),At("#btr").value=N,zn&&(zn.pico=N==="pico");let Bt=N==="real"||N==="pico"?zn:null;wn.mostra(Bt),At("#tmed").hidden=!Bt,G.lento=Bt,G.limpa(),tt||ne(Bt?`Tr\xE2nsito medido. ${Bt.periodos[Bt.periodo]}. Rua colorida no mapa foi medida; nas outras, \xE9 estimativa.`:N==="sem"?"Tr\xE2nsito desligado: a rua \xE9 s\xF3 sua.":"Tr\xE2nsito comum.")};if(G){At("#btr").hidden=!1;for(let[tt,vt]of Object.entries(zh))At("#btr").add(new Option(vt,tt));At("#btr").onchange=tt=>rs(tt.target.value);let N=vn.get("transito")||ze("transito");At("#btr").value=_i,rs(zh[N]?N:"real",!0)}At("#bcl").onclick=()=>oi(H.proximo()),At("#bco").onclick=()=>To(`Olha ${Et()} no Tremor BH:`,Ee?ig(Ge(),z.p[0],z.p[2],z.rumo,Be,H.modo):Ge()+"?av="+In);for(let N of["#ben","#bde","#cen","#cde"])At(N).hidden=!Ee;At("#ben").onclick=()=>V.alterna(),At("#bde").onclick=()=>V.desafio(),At("#cen").onclick=()=>{Ot(!1),V.entrega()},At("#cde").onclick=()=>{Ot(!1),V.desafio()};let Eo=0,dr=()=>{if(window.__jogo?.comandoTeste)return window.__jogo.comandoTeste();if(V?.trava)return{dir:0,gas:0,freio:1,re:0,mao:1,empina:0};if(lt){let De=+(vn.get("kmh")||45);if(G){let sn=G.limite(Bn(),v.pts,v.i);sn>=3&&(Eo=0),sn<De/3.6&&(De=sn*3.6,sn<3&&(Eo+=Te*8)<8&&(v.parado=0))}return wt[Xt].comando(z,De)}let N=navigator.getGamepads?.()[0],tt=N&&Math.abs(N.axes[0])>.12?-N.axes[0]:0,vt=N?.buttons[7]?.value||0,Bt=N?.buttons[6]?.value||0,zt=kh((bt.a||bt.arrowleft?1:0)-(bt.d||bt.arrowright?1:0)+mt.e-mt.d+tt,-1,1),ie=Math.max(bt.s||bt.arrowdown?1:0,mt.freio,Bt),ve=Math.max(bt.w||bt.arrowup?1:0,mt.gas,vt),We=ie&&z.vel<.6;return{dir:zt,gas:We?ie*.6:ve,freio:We?0:ie,re:We?1:0,mao:bt[" "]||Be!=="moto"&&(mt.emp||N?.buttons[0]?.pressed)?1:0,empina:bt.e||mt.emp||N?.buttons[0]?.pressed?1:0}},pr=Ee?m.faixas:i.faixas,wo=N=>pr.find(tt=>tt[0]===null||N<tt[0])||pr.at(-1),Gh=["#22c55e","#a3e635","#f59e0b","#ef4444","#ff3fae"],mr=N=>Gh[pr.indexOf(wo(N))],Ao=N=>wo(N)[2].split(" (")[0],jn=(N,tt=2)=>N.toFixed(tt).replace(".",","),gr=Ee?new Int16Array(0):ee(i.pn,Int16Array),Rs=At("#sismo"),C=Rs.getContext("2d"),W=0,Z="",J=0,j=null,dt=0,Et=()=>{if(Ee)return m.ruaAqui(z.p[0],z.p[2])||v.nome()||"Belo Horizonte";let N=900,tt=-1;for(let vt=0;vt<gr.length;vt+=3){let Bt=gr[vt]/20-z.p[0],zt=gr[vt+1]/20-z.p[2],ie=Bt*Bt+zt*zt;ie<N&&(N=ie,tt=gr[vt+2])}return tt<0?"Belo Horizonte":i.nomes[tt]},Ht=(N,tt,vt,Bt,zt)=>{N.lineWidth=zt,N.lineJoin="round";let ie=ut.length;for(let ve=1;ve<ie;ve++){let We=ut[(W+ve-1)%ie],De=ut[(W+ve)%ie];N.strokeStyle=mr(Math.abs(De)*.55),N.beginPath(),N.moveTo((ve-1)/ie*tt,vt/2-kh(We*Bt,-vt/2+2,vt/2-2)),N.lineTo(ve/ie*tt,vt/2-kh(De*Bt,-vt/2+2,vt/2-2)),N.stroke()}},Nt=()=>{At("#kmh").textContent=Math.round(Math.abs(z.vel)*3.6);let N=g.medido(z.p[0],z.p[2]),tt=g.borda(z.p[0],z.p[2])>0,vt=Et();vt!==Z&&(Z=vt,At("#rua").textContent=vt);let Bt=At("#medido"),zt=Math.sqrt(St.trecho),ie=N>.05&&tt;if(N>.05&&tt?(Bt.innerHTML=`<b style="color:${mr(N)}">${jn(N)}</b><span>${Ao(N)}</span>`,At("#nmed").hidden=!0):(Bt.innerHTML='<b class="nada">sem medi\xE7\xE3o</b>',At("#nmed").hidden=!tt),At("#sentido").innerHTML=Math.abs(z.vel)*3.6<15?'<b class="nada">acima de 15 km/h</b>':ie?Be==="moto"?`<b>${jn(zt)}</b><span>${jn(zt/N,1)}\xD7 o carro</span>`:`<b style="color:${mr(zt)}">${jn(zt)}</b><span>${Ao(zt)}</span>`:`<b class="nada">${yf[g.tipoPiso(z.p[0],z.p[2])].nome||"asfalto"} ${g.tipoPiso(z.p[0],z.p[2])?"(estimado)":"inventado"}</b>`,zn&&(_i==="real"||_i==="pico")){let De=zn.kmh(z.p[0],z.p[2],z.rumo),sn=De&&Bh(De),Ps=sn?`<b style="color:${sn[1]}">${Math.round(De)}</b><span>km/h, ${sn[2]}</span>`:'<b class="nada">sem medi\xE7\xE3o</b>';Ps!==Nt.h&&(At("#tmedv").innerHTML=Nt.h=Ps)}let ve=Rs.width=Rs.clientWidth*1.5,We=Rs.height=Rs.clientHeight*1.5;C.clearRect(0,0,ve,We),Ht(C,ve,We,We/9,2.6),Jt!=="fora"&&(it.fillStyle="#0b0d11",it.fillRect(0,0,384,216),it.save(),it.translate(0,78),Ht(it,384,138,15,4),it.restore(),it.fillStyle=ie&&Be!=="moto"?mr(zt):"#d5d8de",it.font="900 64px Overpass, sans-serif",it.fillText(ie?jn(zt):"?",16,66),it.fillStyle="#fff",it.font="700 32px Overpass, sans-serif",it.fillText(ie?Be==="moto"?"na moto":Ao(zt):"ningu\xE9m mediu",ie?170:80,60),Mt.needsUpdate=!0)},kt=null,Zt;if(vi.bloom){let N=new Ve(4,4,{type:dn,samples:vi.msaa});if(kt=new Vl(r,N),kt.addPass(new Gl(A,U)),vi.ao){let tt=new Ca(A,U,4,4);tt.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:10}),tt.blendIntensity=.85;let vt=tt.setSize.bind(tt);tt.setSize=(ie,ve)=>vt(Math.ceil(ie/2),Math.ceil(ve/2));let Bt=tt._overrideVisibility.bind(tt);tt._overrideVisibility=()=>{Bt();for(let ie of H.postes.values())ie.visible=!1;M.arv.visible&&(tt._arv=!0,M.arv.visible=!1)};let zt=tt._restoreVisibility.bind(tt);tt._restoreVisibility=()=>{zt();for(let ie of H.postes.values())ie.visible=!0;tt._arv&&(M.arv.visible=!0,tt._arv=!1)},kt.addPass(tt)}Zt=new no(new Pt(4,4),.16,.5,1.1),kt.addPass(Zt),kt.addPass(new Wl)}let Gt=()=>{let N=innerWidth,tt=innerHeight,vt=tt>N;r.setSize(N,tt),kt?.setPixelRatio(r.getPixelRatio()),kt?.setSize(N,tt),U.aspect=N/tt,U.fov=Jt==="dentro"?vt?82:66:vt?74:56,U.updateProjectionMatrix()};addEventListener("resize",Gt),Gt();let ae=new Dn,ye=new an,oe=new ur,we=new ur,Me=0,Yt=!1,Ce=0,ce=N=>{N.p.fromArray(z.p),N.q.fromArray(z.q)},Ze=0;function os(N){let[tt,vt,Bt]=z.p;if(!m.existe(tt,Bt)||m.pronto(tt,Bt)){if(Ze){Ze=0;let zt=vt-m.relevo(tt,Bt);(zt<-1||zt>15)&&rt()}return!1}return Ze||ne("Carregando esta parte de BH\u2026"),(Ze+=N)>.4&&(Ze=.01,m.atualiza(tt,Bt)),!0}function hn(N){if(Ee&&os(N))return;w+=Math.min(N,.1);let tt=0;for(;w>=Te&&tt++<60;){if((tt===1||tt%8===0)&&(z.cmd=dr()),ce(Lt),z.passo(),w-=Te,++Me%4===0){let ie=z.rodas.reduce((De,sn)=>De+sn.s*sn.carga,0)/(z.C.massa*9.81);D.passo(z.ac-St.g,ie,Te*4);let ve=St.amostra(z.ac,z.vel,Te*4),We=g.medido(z.p[0],z.p[2]);if(Q.m.push(We),ve){let De=Q.m.filter(sn=>sn>.05);Q.s.push(ve.rms),De.length>Q.m.length*.8&&Q.media.push([ve.rms,De.reduce((sn,Ps)=>sn+Ps,0)/De.length]),(!Q.pior||ve.rms>Q.pior[0])&&(Q.pior=[ve.rms,Z]),Q.m=[]}Me%8===0&&(ut[W]=z.ac-St.g,W=(W+1)%ut.length)}let zt=Math.abs(z.vel)>1?$t.passo(z,Te):0;zt&&(Ct.pancada(zt,$t.lado),Ft.bate(zt))}let vt=V?.m?.tipo==="desafio";if(G&&_i==="sem"&&!vt?G.l.length&&G.limpa():G&&(G.lento=vt||_i==="comum"||_i==="sem"?null:zn,G.quadro(N,Bn(),z.rumo+Math.PI*2+(Jt==="fora"?B.olhar:0)),G.bate(z)),V?.quadro(N,Math.sqrt(St.vivo)),Q.km+=Math.abs(z.vel)*N/1e3,ce(ct),z.batida>2&&(Ct.pancada(1),Ft.bate(1),V?.batida(z.batida)),z.batida=0,z.caiu&&(z.caiu=0,V?.caiu(),Ct.pancada(1),Ft.bate(1),ne("Passou do ponto: a moto virou para tr\xE1s.")),(!isFinite(z.p[0])||z.M[4]<.2||(Ee?!m.existe(z.p[0],z.p[2]):Math.abs(z.p[0])>i.lx/2-12||Math.abs(z.p[2])>i.lz/2-12))&&rt(),Ee){wn.quadro(N,z.p[0],z.p[2],z.rumo),wn.onde(z.p[0],z.p[2],z.rumo),wn.segue(V.rota,V.alvo),(Ce+=N)>.4&&(Ce=0,m.atualiza(z.p[0],z.p[2],z.v[0],z.v[2]),S?.atualiza(m.montados()));return}let Bt=wt[Xt];if(!lt){let zt=1e9;for(let ie in wt){let ve=wt[ie].acha(z.p[0],z.p[2]);ve<zt&&(zt=ve,Xt=ie)}}!Yt&&Bt.i>Bt.pts.length/2-22&&z.vel>1&&Math.abs(Bt.ponto(Bt.i)[0]-z.p[0])<12&&Cs()}function Cs(){Yt=!0;let N=Q,tt=At("#fim"),vt=N.media.length?N.media.reduce((ie,ve)=>ie+ve[0],0)/N.media.length:0,Bt=N.media.length?N.media.reduce((ie,ve)=>ie+ve[1],0)/N.media.length:0,zt=Xt==="ida"?"volta":"ida";At("#fim p").textContent=Ut?Bt?`Em ${jn(N.km,1)} km, o celular do jogo sentiu ${jn(vt)} em m\xE9dia. O celular de verdade mediu ${jn(Bt)} nesses mesmos trechos.`:b[Xt]<.3?`Voc\xEA andou ${jn(N.km,1)} km numa pista que quase ningu\xE9m mediu.`:`Voc\xEA andou ${jn(N.km,1)} km.`:"",At("#escuro").classList.add("ve"),Ut&&tt.classList.add("ve"),setTimeout(()=>{$(),xt(zt),At("#escuro").classList.remove("ve"),Ut&&ne(E(zt)),setTimeout(()=>{tt.classList.remove("ve"),Yt=!1},3800)},900)}function Ae(N){let tt=w/Te;k.position.lerpVectors(Lt.p,ct.p,tt),k.quaternion.slerpQuaternions(Lt.q,ct.q,tt),et.quadro(z,Jt,N),k.updateMatrixWorld(!0);let vt=z.rumo,Bt=Math.abs(z.vel),zt=vt-yt;zt=Math.atan2(Math.sin(zt),Math.cos(zt)),yt+=zt*Math.min(1,N*(2.2+Bt*.14)),B.quadro(N,Bt,lt,navigator.getGamepads?.()[0]);let ie=B.olhar,ve=B.altura;if(Jt==="fora"){let De=yt+ie,sn=et.T.dist*(innerHeight>innerWidth?1.2:1)+Bt*.035,Ps=et.T.alt-et.T.mira,Td=kh(Math.atan2(Ps,sn)+ve,-.12,1.35),qh=Math.hypot(sn,Ps)*B.z,Wa=Math.cos(Td);Rt+=(k.position.y-Rt)*Math.min(1,N*9),_t.set(k.position.x,Rt+et.T.mira-et.C.cg,k.position.z),oe.set(_t.x-Math.sin(De)*qh*Wa,_t.y+qh*Math.sin(Td),_t.z-Math.cos(De)*qh*Wa),oe.lerpVectors(_t,oe,B.livre(N,g,_t,oe)),oe.y=Math.max(oe.y,g.relevo(oe.x,oe.z)+.5),ot.copy(oe),U.position.copy(ot);let Ed=2.5*Wa*Wa*Math.min(1,B.z);_t.x+=Math.sin(De)*Ed,_t.z+=Math.cos(De)*Ed,U.lookAt(_t),U.position.y+=D.sobe.x,U.rotation.z+=D.rola.x,U.rotation.x+=D.cabeceia.x}else U.position.copy(et.olho(Jt,oe,D.sobe.x*.6)),ae.set((Jt==="dentro"?et.T.incl:-.05)-ve+D.cabeceia.x*1.25,t2+ie+z.volante*.25,-z.deita*.4+D.rola.x*1.25,"YXZ"),U.quaternion.copy(k.quaternion).multiply(ye.setFromEuler(ae));let We=2*F/vi.sombra*8;oe.copy(k.position).addScaledVector(we.set(Math.sin(vt),0,Math.cos(vt)),F*.55),oe.set(Math.round(oe.x/We)*We,Math.round(oe.y/We)*We,Math.round(oe.z/We)*We),P.target.position.copy(oe),P.position.copy(oe).addScaledVector(po,220),q?.desenha(G.l,U),H.quadro(N,U,z),Ct.volta(H.chove?1:0,G?G.barulho(z.p[0],z.p[2]):0),M.u.uCores.value+=((ue?1:0)-M.u.uCores.value)*Math.min(1,N*5),M.tempo(X),Ct.quadro(z.vel,z.cmd.gas,Math.sqrt(St.vivo),Math.max(...z.rodas.map(De=>De.slip)),Jt==="dentro",N),Ut&&Ft.quadro(Math.sqrt(St.vivo),Math.abs(z.vel)>2,Hh,N)}let un=async N=>{if(et?.tipo===N)return;document.body.classList.add("trocando");let tt=await nt(N).finally(()=>document.body.classList.remove("trocando")),vt=z.vel,[Bt,,zt]=z.p,ie=z.rumo,ve=!et;et&&A.remove(et.corpo),et=tt,k=et.corpo,Be=N,ze("v",N),et.cor(Y),A.add(k),Ct.tipo=N,ve||(z=new La(g,et.C),z.poe(Bt,zt,ie,Math.max(0,vt)),St.limpa(),D.limpa(),$t.limpa(),ut.fill(0),ce(Lt),ce(ct),window.__jogo.car=z),ln==="leve"&&(M.sc.veiculo(N),k.traverse(We=>We.castShadow=!1)),nn(),Gt()},Ln=N=>{Y=N,ze("cor",N),et.cor(N),nn()},nn=()=>{document.querySelectorAll("[data-v]").forEach(N=>N.setAttribute("aria-pressed",N.dataset.v===Be)),document.querySelectorAll("[data-cor]").forEach(N=>N.setAttribute("aria-pressed",N.dataset.cor===Y)),At("#bm").textContent=Be==="moto"?"Ir de carro":"Ir de moto",At("#bw").hidden=!1,At("#bw").textContent=Be==="moto"?"Empina":"Drift",At("#onde").textContent=Be==="moto"?"Sentido na moto":"Sentido no jogo"};document.querySelectorAll("[data-v]").forEach(N=>N.onclick=()=>un(N.dataset.v)),document.querySelectorAll("[data-cor]").forEach(N=>N.onclick=()=>Ln(N.dataset.cor)),At("#bm").onclick=()=>un(Be==="moto"?"carro":"moto"),await un(Be),xt(pt,Ee?2:vn.get("i")?+vn.get("i"):60),vn.get("lado")&&xt(vn.get("lado"),+vn.get("i")||60),ce(Lt),ce(ct),vn.get("cores")&&gt(),Gt(),oi(vn.get("clima")||ze("clima")||"dia",!0);let Ge=Math.min(devicePixelRatio,vi.dpr),$n=new lh(Ge,Math.min(Ge,vi.min||.75),N=>{r.setPixelRatio(N),Gt()}),ai=ln==="leve",lg=ai?.1:.05;ss?$n.pula=2:ai&&($n.socorro=()=>{ze("fraco","1"),m&&(m.raio=400),ne("Este celular est\xE1 no limite: deixei a cidade mais leve. Recarregue a p\xE1gina para aliviar mais.")});let yd=new ur(1e9,0,0),Md=N=>{if(requestAnimationFrame(Md),st||!$n.bate(N))return;let tt=Math.min(.1,(N-L)/1e3||.016);if(L=N,X+=tt,hn(tt),Ae(tt),Ut&&(J+=tt)>lg&&(J=0,Nt()),ai){M.sc.quadro(z,k.position);let vt=yd.distanceTo(P.target.position)>12;vt&&yd.copy(P.target.position),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=vt}M.corta(U.position),I?.corta(U.position),kt?kt.render(tt):r.render(A,U),Wh.n++,Wh.t+=tt},Ga=[];At("#vel").addEventListener("pointerdown",N=>{if(Ga=[...Ga.filter(vt=>N.timeStamp-vt<900),N.timeStamp],Ga.length<3)return;Ga=[];let tt=At("#diag");tt.hidden=!tt.hidden});let bd=r.getContext(),Sd=bd.getExtension("WEBGL_debug_renderer_info"),hg=Sd?bd.getParameter(Sd.UNMASKED_RENDERER_WEBGL):"?";setInterval(()=>{let N=At("#diag");N.hidden||(N.textContent=`${$n.qps.toFixed(0)} quadros/s | tela ${$n.hz} Hz | nitidez ${$n.esc.toFixed(2)}${$n.pula>1?" | modo 30":""} | ${ln}${ss?" fraco":""} | ${r.domElement.width}\xD7${r.domElement.height} | ${hg}`)},500);let Wh={n:0,t:0};matchMedia("(prefers-reduced-motion: reduce)").matches&&(D.forca=.3),window.__jogo={mudaTransito:rs,get lent(){return zn},transito:G,missoes:V,clima:H,frota:q,mudaClima:oi,desenha:()=>kt?kt.render(.016):r.render(A,U),som:Ct,mm:wn,get ritmo(){return $n},fisica:N=>hn(N),quadro:N=>Ae(N),painel:()=>Nt(),bal:D,car:z,rend:r,med:Wh,cam:U,cena:A,mundo:M,sol:P,ter:g,anda:N=>{for(let tt=0;tt<N*60;tt++)hn(1/60),X+=1/60,Ae(1/60);Nt(),kt?kt.render(.016):r.render(A,U)},pausa:N=>st=N,comeca:Ot,poe:xt,rotas:wt,troca:ht,pinta:gt,piloto:Dt,usa:un,get V(){return et},olhar:B,visao:N=>{Jt=N,B.muda(N),Gt()}},document.addEventListener("visibilitychange",()=>{document.hidden?Ct.desliga():Ut&&At("#bs").getAttribute("aria-pressed")==="true"&&Ct.liga()}),await r.compileAsync?.(A,U),At("#barra i").style.width="100%",document.body.classList.add("pronto"),requestAnimationFrame(Md)}var t2=Math.PI;Qb().catch(r=>{console.error(r),document.body.classList.add("erro"),At("#carga").textContent="O jogo n\xE3o abriu neste aparelho ("+r.message+"). Tente no computador ou atualize o navegador."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
