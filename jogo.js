var jf=0,Ah=1,Zf=2;var Rh=1,Ya=2,si=3,qn=0,xn=1,wt=2,kt=0,rs=1,gs=2,Ch=3,Ph=4,ja=5,Pn=100,$f=101,Kf=102,Jf=103,Qf=104,xs=200,ed=201,td=202,nd=203,Ca=204,Pa=205,wo=206,id=207,Ao=208,sd=209,rd=210,od=211,ad=212,cd=213,ld=214,Za=0,$a=1,Ka=2,os=3,Ja=4,Qa=5,ec=6,tc=7,nc=0,hd=1,ud=2,Ti=0,ic=1,sc=2,rc=3,fr=4,oc=5,ac=6,cc=7,dh="attached",fd="detached",Ih=300,vs=301,_s=302,dr=303,lc=304,Ro=306,Zt=1e3,Kn=1001,Ks=1002,zt=1003,hc=1004;var ys=1005;var Nt=1006,pr=1007;var In=1008;var Dn=1009,Dh=1010,Lh=1011,mr=1012,uc=1013,Vi=1014,Un=1015,sn=1016,fc=1017,dc=1018,Gi=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,vn=1023,Js=1026,Wi=1027,qi=1028,pc=1029,Bh=1030,mc=1031;var gc=1033,Co=33776,Po=33777,Io=33778,Do=33779,xc=35840,vc=35841,_c=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,Tc=37808,Ec=37809,wc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Dc=37816,Lc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,Bc=36492,zc=36494,kc=36495,Hc=36283,Vc=36284,Gc=36285,Wc=36286;var as=2300,cs=2301,Ra=2302,ph=2400,mh=2401,gh=2402,dd=2500;var zh=0,Lo=1,gr=2,pd=3200,qc=3201;var No=0,md=1,jn="",Rt="srgb",nn="srgb-linear",jr="linear",mt="srgb";var ss=7680;var xh=519,gd=512,xd=513,vd=514,kh=515,_d=516,yd=517,Md=518,bd=519,Ia=35044;var Hh="300 es",Gn=2e3,Zr=2001;var xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,Xr=Math.PI/180,ls=180/Math.PI;function Wn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function lt(r,e,t){return Math.max(e,Math.min(t,r))}function Vh(r,e){return(r%e+e)%e}function Jp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Qp(r,e,t){return r!==e?(t-r)/(e-r):0}function Yr(r,e,t){return(1-t)*r+t*e}function em(r,e,t,n){return Yr(r,e,1-Math.exp(-t*n))}function tm(r,e=1){return e-Math.abs(Vh(r,e*2)-e)}function nm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function im(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function sm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function rm(r,e){return r+Math.random()*(e-r)}function om(r){return r*(.5-Math.random())}function am(r){r!==void 0&&(lf=r);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(r){return r*Xr}function lm(r){return r*ls}function hm(r){return(r&r-1)===0&&r!==0}function um(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function fm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function dm(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*p,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*p,a*l);break;case"ZYZ":r.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function _t(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Gh={DEG2RAD:Xr,RAD2DEG:ls,generateUUID:Wn,clamp:lt,euclideanModulo:Vh,mapLinear:Jp,inverseLerp:Qp,lerp:Yr,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:cm,radToDeg:lm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:fm,setQuaternionFromProperEuler:dm,normalize:_t,denormalize:Vn},Re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,m*_);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let v=a*_;if(c=c*g+f*v,l=l*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new U,hf=new $t,nt=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],y=i[4],v=i[7],T=i[2],E=i[5],A=i[8];return s[0]=o*x+a*_+c*T,s[3]=o*g+a*y+c*E,s[6]=o*m+a*v+c*A,s[1]=l*x+h*_+u*T,s[4]=l*g+h*y+u*E,s[7]=l*m+h*v+u*A,s[2]=f*x+d*_+p*T,s[5]=f*g+d*y+p*E,s[8]=f*m+d*v+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new nt;function Wh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sd(){let r=Qs("canvas");return r.style.display="block",r}var uf={};function er(r){r in uf||(uf[r]=!0,console.warn(r))}function Td(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ff=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let r={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[nn]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),r}var ot=pm();function gi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Fs,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=Qs("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Vl(i[o].image)):s.push(Vl(i[o]))}else s=Vl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Da.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,Gl=new U,Ut=class r extends xi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Kn,i=Kn,s=Nt,o=In,a=vn,c=Dn,l=r.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Wn(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zt:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zt:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Ih;Ut.DEFAULT_ANISOTROPY=1;var at=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,T=(m+1)/2,E=(h+f)/4,A=(u+x)/4,I=(p+g)/4;return y>v&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=A/n):v>T?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=A/s,i=I/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ut(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),ia.subVectors(this.max,Or),Os.subVectors(e.a,Or),Bs.subVectors(e.b,Or),zs.subVectors(e.c,Or),Di.subVectors(Bs,Os),Li.subVectors(zs,Bs),es.subVectors(Os,zs);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-es.z,es.y,Di.z,0,-Di.x,Li.z,0,-Li.x,es.z,0,-es.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-es.y,es.x,0];return!Wl(t,Os,Bs,zs,ia)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,Os,Bs,zs,ia))?!1:(sa.crossVectors(Di,Li),t=[sa.x,sa.y,sa.z],Wl(t,Os,Bs,zs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,na=new Gt,Os=new U,Bs=new U,zs=new U,Di=new U,Li=new U,es=new U,Or=new U,ia=new U,sa=new U,ts=new U;function Wl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ts.fromArray(r,s);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var xm=new Gt,Br=new U,ql=new U,Wt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(ql)),this.expandByPoint(Br.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new U,Xl=new U,ra=new U,Ni=new U,Yl=new U,oa=new U,jl=new U,hs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xl.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Xl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=Ni.dot(this.direction),c=-Ni.dot(ra),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=s*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xl).addScaledVector(ra,f),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),i=ui.dot(ui)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,s){Yl.subVectors(t,e),oa.subVectors(n,e),jl.crossVectors(Yl,oa);let o=this.direction.dot(jl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let c=a*this.direction.dot(oa.crossVectors(Ni,oa));if(c<0)return null;let l=a*this.direction.dot(Yl.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(jl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class r{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,p,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,p,x,g)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,_m)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ui.crossVectors(n,Rn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ui.crossVectors(n,Rn)),Ui.normalize(),aa.crossVectors(Rn,Ui),i[0]=Ui.x,i[4]=aa.x,i[8]=Rn.x,i[1]=Ui.y,i[5]=aa.y,i[9]=Rn.y,i[2]=Ui.z,i[6]=aa.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],T=n[15],E=i[0],A=i[4],I=i[8],M=i[12],S=i[1],P=i[5],R=i[9],L=i[13],O=i[2],B=i[6],Y=i[10],W=i[14],V=i[3],q=i[7],te=i[11],re=i[15];return s[0]=o*E+a*S+c*O+l*V,s[4]=o*A+a*P+c*B+l*q,s[8]=o*I+a*R+c*Y+l*te,s[12]=o*M+a*L+c*W+l*re,s[1]=h*E+u*S+f*O+d*V,s[5]=h*A+u*P+f*B+d*q,s[9]=h*I+u*R+f*Y+d*te,s[13]=h*M+u*L+f*W+d*re,s[2]=p*E+x*S+g*O+m*V,s[6]=p*A+x*P+g*B+m*q,s[10]=p*I+x*R+g*Y+m*te,s[14]=p*M+x*L+g*W+m*re,s[3]=_*E+y*S+v*O+T*V,s[7]=_*A+y*P+v*B+T*q,s[11]=_*I+y*R+v*Y+T*te,s[15]=_*M+y*L+v*W+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,y=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,v=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,T=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,E=t*_+n*y+i*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*m-n*f*m)*A,e[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*m+n*c*m)*A,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*A,e[4]=y*A,e[5]=(h*g*s-p*f*s+p*i*d-t*g*d-h*i*m+t*f*m)*A,e[6]=(p*c*s-o*g*s-p*i*l+t*g*l+o*i*m-t*c*m)*A,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*A,e[8]=v*A,e[9]=(p*u*s-h*x*s-p*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*s-p*a*s+p*n*l-t*x*l-o*n*m+t*a*m)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*x*i-p*u*i+p*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(p*a*i-o*x*i-p*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,p=s*u,x=o*h,g=o*u,m=a*u,_=c*l,y=c*h,v=c*u,T=n.x,E=n.y,A=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+v)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+m))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(p+y)*A,i[9]=(g-_)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ks.set(i[0],i[1],i[2]).length(),o=ks.set(i[4],i[5],i[6]).length(),a=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let l=1/s,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Gn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===Gn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Zr)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Gn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===Gn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Zr)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new U,kn=new We,vm=new U(0,0,0),_m=new U(1,1,1),Ui=new U,aa=new U,Rn=new U,pf=new We,mf=new $t,bn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,gf=new U,Hs=new $t,fi=new We,ca=new U,zr=new U,Mm=new U,bm=new $t,xf=new U(1,0,0),vf=new U(0,1,0),_f=new U(0,0,1),yf={type:"added"},Sm={type:"removed"},Vs={type:"childadded",child:null},Zl={type:"childremoved",child:null},Dt=class r extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new bn,n=new $t,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new nt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(_f,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(_f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(zr,ca,this.up):fi.lookAt(ca,zr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(fi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Dt.DEFAULT_UP=new U(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new U,di=new U,$l=new U,pi=new U,Gs=new U,Ws=new U,Mf=new U,Kl=new U,Jl=new U,Ql=new U,eh=new at,th=new at,nh=new at,Bi=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Hn.subVectors(i,t),di.subVectors(n,t),$l.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(di),c=Hn.dot($l),l=di.dot(di),h=di.dot($l),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(eh,s.x),o.addScaledVector(th,s.y),o.addScaledVector(nh,s.z),o}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),di.subVectors(e,t),Hn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Gs.subVectors(i,n),Ws.subVectors(s,n),Kl.subVectors(e,n);let c=Gs.dot(Kl),l=Ws.dot(Kl);if(c<=0&&l<=0)return t.copy(n);Jl.subVectors(e,i);let h=Gs.dot(Jl),u=Ws.dot(Jl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Gs,o);Ql.subVectors(e,s);let d=Gs.dot(Ql),p=Ws.dot(Ql);if(p>=0&&d<=p)return t.copy(s);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ws,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Mf.subVectors(s,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Mf,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},la={h:0,s:0,l:0};function ih(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Vh(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ih(o,s,e+1/3),this.g=ih(o,s,e),this.b=ih(o,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ot.workingToColorSpace(fn.copy(this),e),Math.round(lt(fn.r*255,0,255))*65536+Math.round(lt(fn.g*255,0,255))*256+Math.round(lt(fn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,s=fn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Rt){ot.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,i=fn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(la);let n=Yr(Fi.h,la.h,t),i=Yr(Fi.s,la.s,t),s=Yr(Fi.l,la.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Le;Le.NAMES=Ed;var Tm=0,dn=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=rs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Pn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new U,ha=new Re,Em=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ia&&(e.usage=this.usage),e}};var Jr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qr=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=0,Nn=new We,sh=new Dt,qs=new U,Cn=new Gt,kr=new Gt,jt=new U,rt=class r extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?Qr:Jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Cn.min,kr.min),Cn.expandByPoint(jt),jt.addVectors(Cn.max,kr.max),Cn.expandByPoint(jt)):(Cn.expandByPoint(kr.min),Cn.expandByPoint(kr.max))}Cn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),jt.add(qs)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new U,c[I]=new U;let l=new U,h=new U,u=new U,f=new Re,d=new Re,p=new Re,x=new U,g=new U;function m(I,M,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[I].add(x),a[M].add(x),a[S].add(x),c[I].add(g),c[M].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,M=_.length;I<M;++I){let S=_[I],P=S.start,R=S.count;for(let L=P,O=P+R;L<O;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new U,v=new U,T=new U,E=new U;function A(I){T.fromBufferAttribute(i,I),E.copy(T);let M=a[I];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(E,M);let P=v.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,M=_.length;I<M;++I){let S=_[I],P=S.start,R=S.count;for(let L=P,O=P+R;L<O;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new We,ns=new hs,ua=new Wt,Sf=new U,fa=new U,da=new U,pa=new U,rh=new U,ma=new U,Tf=new U,ga=new U,Qe=class extends Dt{constructor(e=new rt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ma.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(rh.fromBufferAttribute(u,e),o?ma.addScaledVector(rh,h):ma.addScaledVector(rh.sub(t),h))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(ua.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ua,Sf)===null||ns.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(bf.copy(s).invert(),ns.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let E=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);i=xa(this,m,e,n,l,h,u,E,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=xa(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let E=v,A=v+1,I=v+2;i=xa(this,m,e,n,l,h,u,E,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;i=xa(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Am(r,e,t,n,i,s,o,a){let c;if(e.side===xn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===qn,a),c===null)return null;ga.copy(a),ga.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:r}}function xa(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,fa),r.getVertexPosition(c,da),r.getVertexPosition(l,pa);let h=Am(r,e,t,n,fa,da,pa,Tf);if(h){let u=new U;Bi.getBarycoord(Tf,fa,da,pa,u),i&&(h.uv=Bi.getInterpolatedAttribute(i,a,c,l,u,new Re)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,a,c,l,u,new Re)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Bi.getNormal(fa,da,pa,f.normal),h.face=f,h.barycoord=u}return h}var pn=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(x,g,m,_,y,v,T,E,A,I,M){let S=v/A,P=T/I,R=v/2,L=T/2,O=E/2,B=A+1,Y=I+1,W=0,V=0,q=new U;for(let te=0;te<Y;te++){let re=te*P-L;for(let j=0;j<B;j++){let Oe=j*S-R;q[x]=Oe*_,q[g]=re*y,q[m]=O,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(j/A),u.push(1-te/I),W+=1}}for(let te=0;te<I;te++)for(let re=0;re<A;re++){let j=f+re+B*te,Oe=f+re+B*(te+1),oe=f+(re+1)+B*(te+1),ie=f+(re+1)+B*te;c.push(j,Oe,ie),c.push(Oe,oe,ie),V+=6}a.addGroup(d,V,M),d+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function mn(r){let e={};for(let t=0;t<r.length;t++){let n=Ms(r[t]);for(let i in n)e[i]=n[i]}return e}function Rm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function qh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var rn={clone:Ms,merge:mn},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},eo=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new U,Ef=new Re,wf=new Re,Bt=class extends eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,wf),t.subVectors(wf,Ef)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,Ys=1,Ua=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Xs,Ys,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Xs,Ys,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Xs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Xs,Ys,e,t);a.layers=this.layers,this.add(a);let c=new Bt(Xs,Ys,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Xs,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},to=class extends Ut{constructor(e=[],t=vs,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new to(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:kt});s.uniforms.tEquirect.value=t;let o=new Qe(i,s),a=t.minFilter;return t.minFilter===In&&(t.minFilter=Nt),new Ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},dt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},no=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new U,sr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Af=new U,Rf=new at,Cf=new at,Dm=new U,Pf=new We,va=new U,oh=new Wt,If=new We,ah=new hs,so=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingSphere.expandByPoint(va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(i),e.ray.intersectsSphere(oh)!==!1&&(If.copy(i).invert(),ah.copy(e.ray).applyMatrix4(If),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Rf.fromBufferAttribute(i.attributes.skinIndex,e),Cf.fromBufferAttribute(i.attributes.skinWeight,e),Af.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Cf.getComponent(s);if(o!==0){let a=Rf.getComponent(s);Pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dm.copy(Af).applyMatrix4(Pf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends Ut{constructor(e=null,t=1,n=1,i,s,o,a,c,l=zt,h=zt,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Df=new We,Lm=new We,ro=class r{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Lm;Df.multiplyMatrices(a,t[s]),Df.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qt(t,e,e,vn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new rr),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Xn=class extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new We,Lf=new We,_a=[],Nf=new Gt,Nm=new We,Hr=new Qe,Vr=new Wt,Yn=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Nf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Vr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,js),Lf.multiplyMatrices(n,js),Hr.matrixWorld=Lf,Hr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=s,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(i*this.count),i,this.count,qi,Un));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new U,Um=new U,Fm=new nt,$n=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ch.subVectors(n,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),i=this.coplanarPoint(ch).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Wt,Om=new Re(.5,.5),ya=new U,or=class{constructor(e=new $n,t=new $n,n=new $n,i=new $n,s=new $n,o=new $n){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],_=s[12],y=s[13],v=s[14],T=s[15];if(i[0].setComponents(l-o,d-h,m-p,T-_).normalize(),i[1].setComponents(l+o,d+h,m+p,T+_).normalize(),i[2].setComponents(l+a,d+u,m+x,T+y).normalize(),i[3].setComponents(l-a,d-u,m-x,T-y).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,m-g,T-v).normalize();else if(i[4].setComponents(l-c,d-f,m-g,T-v).normalize(),t===Gn)i[5].setComponents(l+c,d+f,m+g,T+v).normalize();else if(t===Zr)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Om.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ya.x=i.normal.x>0?e.max.x:e.min.x,ya.y=i.normal.y>0?e.max.y:e.min.y,ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oa=new U,Ba=new U,Uf=new We,Gr=new hs,Ma=new Wt,lh=new U,Ff=new U,us=class extends Dt{constructor(e=new rt,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Oa.fromBufferAttribute(t,i-1),Ba.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Oa.distanceTo(Ba);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;Uf.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(Uf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),y=ba(this,e,Gr,c,m,_,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=ba(this,e,Gr,c,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=ba(this,e,Gr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ba(this,e,Gr,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ba(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Oa.fromBufferAttribute(a,i),Ba.fromBufferAttribute(a,s),t.distanceSqToSegment(Oa,Ba,lh,Ff)>n)return;lh.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(lh);if(!(l<e.near||l>e.far))return{distance:l,point:Ff.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Of=new U,Bf=new U,fs=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Of.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Of.distanceTo(Bf);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ar=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new We,vh=new hs,Sa=new Wt,Ta=new U,ao=class extends Dt{constructor(e=new rt,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=s,e.ray.intersectsSphere(Sa)===!1)return;zf.copy(i).invert(),vh.copy(e.ray).applyMatrix4(zf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);Ta.fromBufferAttribute(u,g),kf(Ta,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ta.fromBufferAttribute(u,p),kf(Ta,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function kf(r,e,t,n,i,s,o){let a=vh.distanceSqToPoint(r);if(a<t){let c=new U;vh.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vi=class extends Ut{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Ut{constructor(e,t,n=Vi,i,s,o,a=zt,c=zt,l,h=Js,u=1){if(h!==Js&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},co=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lo=class r extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new U,h=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function _(){let v=new U,T=new U,E=0,A=(t-e)/n;for(let I=0;I<=s;I++){let M=[],S=I/s,P=S*(t-e)+e;for(let R=0;R<=i;R++){let L=R/i,O=L*c+a,B=Math.sin(O),Y=Math.cos(O);T.x=P*B,T.y=-S*n+g,T.z=P*Y,u.push(T.x,T.y,T.z),v.set(B,A,Y).normalize(),f.push(v.x,v.y,v.z),d.push(L,1-S),M.push(p++)}x.push(M)}for(let I=0;I<i;I++)for(let M=0;M<s;M++){let S=x[M][I],P=x[M+1][I],R=x[M+1][I+1],L=x[M][I+1];(e>0||M!==0)&&(h.push(S,P,L),E+=3),(t>0||M!==s-1)&&(h.push(P,R,L),E+=3)}l.addGroup(m,E,0),m+=E}function y(v){let T=p,E=new Re,A=new U,I=0,M=v===!0?e:t,S=v===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;let P=p;for(let R=0;R<=i;R++){let O=R/i*c+a,B=Math.cos(O),Y=Math.sin(O);A.x=M*Y,A.y=g*S,A.z=M*B,u.push(A.x,A.y,A.z),f.push(0,S,0),E.x=B*.5+.5,E.y=Y*.5*S+.5,d.push(E.x,E.y),p++}for(let R=0;R<i;R++){let L=T+R,O=P+R;v===!0?h.push(O,O+1,L):h.push(O+1,O,L),I+=3}l.addGroup(m,I,v===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};function Bm(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=wd(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Gm(r,e,s,t)),r.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=r[f],p=r[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ho(s,o,t,a,c,l,0),o}function wd(r,e,t,n,i){let s;if(i===e0(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Hf(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Hf(o/n|0,r[o],r[o+1],s);return s&&cr(s,s.next)&&(fo(s),s=s.next),s}function ps(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||It(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(r,e,t,n,i,s,o){if(!r)return;!o&&s&&jm(r,n,i,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?km(r,n,i,s):zm(r)){e.push(c.i,r.i,l.i),fo(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=Hm(ps(r),e),ho(r,e,t,n,i,s,2)):o===2&&Vm(r,e,t,n,i,s):ho(ps(r),e,t,n,i,s,1);break}}}function zm(r){let e=r.prev,t=r,n=r.next;if(It(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,s,o),u=Math.min(a,c,l),f=Math.max(i,s,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&qr(i,a,s,c,o,l,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function km(r,e,t,n){let i=r.prev,s=r,o=r.next;if(It(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),m=_h(d,p,e,t,n),_=_h(x,g,e,t,n),y=r.prevZ,v=r.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&qr(a,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&qr(a,h,c,u,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&qr(a,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&qr(a,h,c,u,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hm(r,e){let t=r;do{let n=t.prev,i=t.next.next;!cr(n,i)&&Rd(n,t,t.next,i)&&uo(n,i)&&uo(i,n)&&(e.push(n.i,t.i,i.i),fo(t),fo(t.next),t=r=i),t=t.next}while(t!==r);return ps(t)}function Vm(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Km(o,a)){let c=Cd(o,a);o=ps(o,o.next),c=ps(c,c.next),ho(o,e,t,n,i,s,0),ho(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Gm(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=wd(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push($m(l))}i.sort(Wm);for(let s=0;s<i.length;s++)t=qm(i[s],t);return t}function Wm(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function qm(r,e){let t=Xm(r,e);if(!t)return e;let n=Cd(t,r);return ps(n,n.next),ps(t,t.next)}function Xm(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(cr(r,t))return t;do{if(cr(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ad(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);uo(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ym(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ym(r,e){return It(r.prev,r,e.prev)<0&&It(e.next,r,r.next)<0}function jm(r,e,t,n){let i=r;do i.z===0&&(i.z=_h(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Zm(i)}function Zm(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function _h(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function $m(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ad(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function qr(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Ad(r,e,t,n,i,s,o,a)}function Km(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Jm(r,e)&&(uo(r,e)&&uo(e,r)&&Qm(r,e)&&(It(r.prev,r,e.prev)||It(r,e.prev,e))||cr(r,e)&&It(r.prev,r,r.next)>0&&It(e.prev,e,e.next)>0)}function It(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function cr(r,e){return r.x===e.x&&r.y===e.y}function Rd(r,e,t,n){let i=wa(It(r,e,t)),s=wa(It(r,e,n)),o=wa(It(t,n,r)),a=wa(It(t,n,e));return!!(i!==s&&o!==a||i===0&&Ea(r,t,e)||s===0&&Ea(r,n,e)||o===0&&Ea(t,r,n)||a===0&&Ea(t,e,n))}function Ea(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function wa(r){return r>0?1:r<0?-1:0}function Jm(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Rd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function uo(r,e){return It(r.prev,r,r.next)<0?It(r,e,r.next)>=0&&It(r,r.prev,e)>=0:It(r,e,r.prev)<0||It(r,r.next,e)<0}function Qm(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Cd(r,e){let t=yh(r.i,r.x,r.y),n=yh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Hf(r,e,t,n){let i=yh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function yh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Mh=class{static triangulate(e,t,n=2){return Bm(e,t,n)}},po=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Vf(e),Gf(n,e);let o=e.length;t.forEach(Vf);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Gf(n,t[c]);let a=Mh.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Vf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Gf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Qn=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<l;y++){let v=y*u-s;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+l*m,v=_+l*(m+1),T=_+1+l*(m+1),E=_+1+l*m;d.push(y,v,E),d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var mo=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(i+E*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+E*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-y),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],T=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,E),(m!==n-1||c<Math.PI)&&d.push(v,T,E)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var go=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends dn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ki=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lr=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function t0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function n0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Wf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Pd(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var _i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends _i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:s=e,a=2*t-n;break;case gh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,c=2*n-t;break;case gh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+_*o[l+T]+y*o[c+T]+v*o[u+T];return s}},Ha=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Va=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&t0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=cs;var yi=class extends Tn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=as;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};vo.prototype.ValueTypeName="color";var ei=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="number";var Ga=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)$t.slerpFlat(s,0,o,l-a,o,l,c);return s}},ti=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=as;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="vector";var _o=class{constructor(e="",t=-1,n=[],i=dd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(s0(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Tn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=n0(c);c=Wf(c,1,h),l=Wf(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ei(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];Pd(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let y=f[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new ei(".morphTargetInfluence["+x+"]",g,m))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ni,d+".position",f,"pos",i),n(ti,d+".quaternion",f,"rot",i),n(ni,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function i0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ei;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return vo;case"quaternion":return ti;case"bool":case"boolean":return yi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function s0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i0(r.type);if(r.times===void 0){let t=[],n=[];Pd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Jn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Wa=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new Wa,ii=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},bh=class extends Error{constructor(e,t){super(e),this.response=t}},hr=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,A=h.length;E<A;E++){let I=h[E];I.onProgress&&I.onProgress(T)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new bh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Jn.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=new WeakMap,qa=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Jn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Zs.get(o);u===void 0&&(u=[],Zs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Qs("img");function c(){h(),t&&t(this);let u=Zs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Zs.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Jn.remove(`image:${e}`);let f=Zs.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var yo=class extends ii{constructor(e){super(e)}load(e,t,n,i){let s=new Ut,o=new qa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ur=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var hh=new We,qf=new U,Xf=new U,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends Mo{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bo=class extends ur{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yf=new We,Wr=new U,uh=new U,Th=class extends Mo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wr),uh.copy(n.position),uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uh),n.updateMatrixWorld(),i.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,n.coordinateSystem,n.reversedDepth)}},So=class extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bi=class extends eo{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends Mo{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},To=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fh=new WeakMap,Hi=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Jn.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(fh.has(o)===!0)i&&i(fh.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Jn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),fh.set(c,l),Jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xa=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Eo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Xh="\\[\\]\\.:\\/",r0=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",o0="[^"+Xh.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),c0=/(WCOD+)?/.source.replace("WCOD",o0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),u0=new RegExp("^"+a0+c0+l0+h0+"$"),f0=["material","materials","bones","map"],wh=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);f0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=wh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);function jh(r,e,t,n){let i=d0(n);switch(t){case Fh:return r*e;case qi:return r*e/i.components*i.byteLength;case pc:return r*e/i.components*i.byteLength;case Bh:return r*e*2/i.components*i.byteLength;case mc:return r*e*2/i.components*i.byteLength;case Oh:return r*e*3/i.components*i.byteLength;case vn:return r*e*4/i.components*i.byteLength;case gc:return r*e*4/i.components*i.byteLength;case Co:case Po:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Io:case Do:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vc:case yc:return Math.max(r,16)*Math.max(e,8)/4;case xc:case _c:return Math.max(r,8)*Math.max(e,8)/2;case Mc:case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Bc:case zc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Hc:case Vc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(r){switch(r){case Dn:case Dh:return{byteLength:1,components:1};case mr:case Lh:case sn:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Vi:case uc:case Un:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tp(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function m0(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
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
}`,zx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:v0,alphamap_pars_fragment:_0,alphatest_fragment:y0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:S0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:w0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:z0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:Y0,envmap_fragment:j0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:$0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:cg,envmap_vertex:J0,fog_vertex:Q0,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Sg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:qg,project_vertex:Xg,dithering_fragment:Yg,dithering_pars_fragment:jg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:cx,transmission_fragment:lx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:vx,cube_vert:_x,cube_frag:yx,depth_vert:Mx,depth_frag:bx,distanceRGBA_vert:Sx,distanceRGBA_frag:Tx,equirect_vert:Ex,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Dx,meshmatcap_vert:Lx,meshmatcap_frag:Nx,meshnormal_vert:Ux,meshnormal_frag:Fx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:zx,meshphysical_frag:kx,meshtoon_vert:Hx,meshtoon_frag:Vx,points_vert:Gx,points_frag:Wx,shadow_vert:qx,shadow_frag:Xx,sprite_vert:Yx,sprite_frag:jx},Te={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ri={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ri.physical={uniforms:mn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Xc={r:0,b:0,g:0},bs=new bn,Zx=new We;function $x(r,e,t,n,i,s,o){let a=new Le(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,T=p(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,v){let T=p(v);T&&(T.isCubeTexture||T.mapping===Ro)?(h===void 0&&(h=new Qe(new pn(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ms(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(v.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(bs)),h.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,(u!==T||f!==T.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Qe(new Qn(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ms(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(T.colorSpace)!==mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(Xc,qh(r)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:g,dispose:_}}function Kx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(S,P,R,L,O){let B=!1,Y=u(L,R,P);s!==Y&&(s=Y,l(s.object)),B=d(S,L,R,O),B&&p(S,L,R,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,P,R,L),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,P,R){let L=R.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let B=O[P.id];B===void 0&&(B={},O[P.id]=B);let Y=B[L];return Y===void 0&&(Y=f(c()),B[L]=Y),Y}function f(S){let P=[],R=[],L=[];for(let O=0;O<t;O++)P[O]=0,R[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,P,R,L){let O=s.attributes,B=P.attributes,Y=0,W=R.getAttributes();for(let V in W)if(W[V].location>=0){let te=O[V],re=B[V];if(re===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),te===void 0||te.attribute!==re||re&&te.data!==re.data)return!0;Y++}return s.attributesNum!==Y||s.index!==L}function p(S,P,R,L){let O={},B=P.attributes,Y=0,W=R.getAttributes();for(let V in W)if(W[V].location>=0){let te=B[V];te===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));let re={};re.attribute=te,te&&te.data&&(re.data=te.data),O[V]=re,Y++}s.attributes=O,s.attributesNum=Y,s.index=L}function x(){let S=s.newAttributes;for(let P=0,R=S.length;P<R;P++)S[P]=0}function g(S){m(S,0)}function m(S,P){let R=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;R[S]=1,L[S]===0&&(r.enableVertexAttribArray(S),L[S]=1),O[S]!==P&&(r.vertexAttribDivisor(S,P),O[S]=P)}function _(){let S=s.newAttributes,P=s.enabledAttributes;for(let R=0,L=P.length;R<L;R++)P[R]!==S[R]&&(r.disableVertexAttribArray(R),P[R]=0)}function y(S,P,R,L,O,B,Y){Y===!0?r.vertexAttribIPointer(S,P,R,O,B):r.vertexAttribPointer(S,P,R,L,O,B)}function v(S,P,R,L){x();let O=L.attributes,B=R.getAttributes(),Y=P.defaultAttributeValues;for(let W in B){let V=B[W];if(V.location>=0){let q=O[W];if(q===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let te=q.normalized,re=q.itemSize,j=e.get(q);if(j===void 0)continue;let Oe=j.buffer,oe=j.type,ie=j.bytesPerElement,z=oe===r.INT||oe===r.UNSIGNED_INT||q.gpuType===uc;if(q.isInterleavedBufferAttribute){let X=q.data,Q=X.stride,de=q.offset;if(X.isInstancedInterleavedBuffer){for(let ae=0;ae<V.locationSize;ae++)m(V.location+ae,X.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<V.locationSize;ae++)g(V.location+ae);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let ae=0;ae<V.locationSize;ae++)y(V.location+ae,re/V.locationSize,oe,te,Q*ie,(de+re/V.locationSize*ae)*ie,z)}else{if(q.isInstancedBufferAttribute){for(let X=0;X<V.locationSize;X++)m(V.location+X,q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let X=0;X<V.locationSize;X++)g(V.location+X);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let X=0;X<V.locationSize;X++)y(V.location+X,re/V.locationSize,oe,te,re*ie,re/V.locationSize*X*ie,z)}}else if(Y!==void 0){let te=Y[W];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(V.location,te);break;case 3:r.vertexAttrib3fv(V.location,te);break;case 4:r.vertexAttrib4fv(V.location,te);break;default:r.vertexAttrib1fv(V.location,te)}}}}_()}function T(){I();for(let S in n){let P=n[S];for(let R in P){let L=P[R];for(let O in L)h(L[O].object),delete L[O];delete P[R]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let R in P){let L=P[R];for(let O in L)h(L[O].object),delete L[O];delete P[R]}delete n[S.id]}function A(S){for(let P in n){let R=n[P];if(R[S.id]===void 0)continue;let L=R[S.id];for(let O in L)h(L[O].object),delete L[O];delete R[S.id]}}function I(){M(),o=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Jx(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==vn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!I)}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function ev(r){let e=this,t=null,n=0,i=!1,s=!1,o=new $n,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):l();else{let _=s?0:n,y=_*4,v=m.clippingState||null;c.value=v,v=h(p,f,y,d);for(let T=0;T!==y;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function tv(r){let e=new WeakMap;function t(o,a){return a===dr?o.mapping=vs:a===lc&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dr||a===lc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fa(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var vr=4,Dd=[.125,.215,.35,.446,.526,.582],Es=20,Zh=new bi,Ld=new Le,$h=null,Kh=0,Jh=0,Qh=!1,Ts=(1+Math.sqrt(5))/2,xr=1/Ts,Nd=[new U(-Ts,xr,0),new U(Ts,xr,0),new U(-xr,0,Ts),new U(xr,0,Ts),new U(0,Ts,-xr),new U(0,Ts,xr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],nv=new U,yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=nv}=s;$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($h,Kh,Jh),this._renderer.xr.enabled=Qh,e.scissorTest=!1,Yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:sn,format:vn,colorSpace:nn,depthBuffer:!1},i=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(s)),this._blurMaterial=sv(s,e,t)}return i}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Zh)}_sceneToCubeUV(e,t,n,i,s){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ld),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Kt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Qe(new pn,x),m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(Ld),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;Yc(i,v*T,y>2?T:0,T,T),u.setRenderTarget(i),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===vs||e.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Yc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Nd[(i-s-1)%Nd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Es-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):Es;g>Es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let m=[],_=0;for(let A=0;A<Es;++A){let I=A/x,M=Math.exp(-I*I/2);m.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let v=this._sizeLods[i],T=3*v*(i>y-vr?i-y+vr:0),E=4*(this._cubeSize-v);Yc(t,T,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Zh)}};function iv(r){let e=[],t=[],n=[],i=r,s=r-vr+1+Dd.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>r-vr?c=Dd[o-r+vr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),y=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,I=E>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(M,x*p*E),y.set(f,g*p*E);let S=[E,E,E,E,E,E];v.set(S,m*p*E)}let T=new rt;T.setAttribute("position",new yt(_,x)),T.setAttribute("uv",new yt(y,g)),T.setAttribute("faceIndex",new yt(v,m)),e.push(T),i>vr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ud(r,e,t){let n=new Ft(r,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function sv(r,e,t){let n=new Float32Array(Es),i=new U(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:lu(),fragmentShader:`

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
		`,blending:kt,depthTest:!1,depthWrite:!1})}function Fd(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:kt,depthTest:!1,depthWrite:!1})}function Od(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kt,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function rv(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===dr||c===lc,h=c===vs||c===_s;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yr(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new yr(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ov(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function av(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let T=_[y+0],E=_[y+1],A=_[y+2];f.push(T,E,E,A,A,T)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let T=y+0,E=y+1,A=y+2;f.push(T,E,E,A,A,T)}}else return;let g=new(Wh(f)?Qr:Jr)(f,1);g.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function cv(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hv(r,e,t){let n=new WeakMap,i=new at;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*u),A=new $r(E,v,T,u);A.type=Un,A.needsUpdate=!0;let I=y*4;for(let S=0;S<u;S++){let P=g[S],R=m[S],L=_[S],O=v*T*4*S;for(let B=0;B<P.count;B++){let Y=B*I;d===!0&&(i.fromBufferAttribute(P,B),E[O+Y+0]=i.x,E[O+Y+1]=i.y,E[O+Y+2]=i.z,E[O+Y+3]=0),p===!0&&(i.fromBufferAttribute(R,B),E[O+Y+4]=i.x,E[O+Y+5]=i.y,E[O+Y+6]=i.z,E[O+Y+7]=0),x===!0&&(i.fromBufferAttribute(L,B),E[O+Y+8]=i.x,E[O+Y+9]=i.y,E[O+Y+10]=i.z,E[O+Y+11]=L.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Re(v,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function uv(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var np=new Ut,Bd=new ds(1,1),ip=new $r,sp=new Na,rp=new to,zd=[],kd=[],Hd=new Float32Array(16),Vd=new Float32Array(9),Gd=new Float32Array(4);function Mr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=zd[i];if(s===void 0&&(s=new Float32Array(i),zd[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Xt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function $c(r,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function fv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function dv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function pv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function mv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function gv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Gd.set(n),r.uniformMatrix2fv(this.addr,!1,Gd),Yt(t,n)}}function xv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Vd.set(n),r.uniformMatrix3fv(this.addr,!1,Vd),Yt(t,n)}}function vv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Hd.set(n),r.uniformMatrix4fv(this.addr,!1,Hd),Yt(t,n)}}function _v(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function Mv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function bv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function Sv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Tv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function Ev(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function wv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function Av(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Bd.compareFunction=kh,s=Bd):s=np,t.setTexture2D(e||s,i)}function Rv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sp,i)}function Cv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||rp,i)}function Pv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ip,i)}function Iv(r){switch(r){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Tv;case 36295:return Ev;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(r,e){r.uniform1fv(this.addr,e)}function Lv(r,e){let t=Mr(e,this.size,2);r.uniform2fv(this.addr,t)}function Nv(r,e){let t=Mr(e,this.size,3);r.uniform3fv(this.addr,t)}function Uv(r,e){let t=Mr(e,this.size,4);r.uniform4fv(this.addr,t)}function Fv(r,e){let t=Mr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ov(r,e){let t=Mr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Bv(r,e){let t=Mr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zv(r,e){r.uniform1iv(this.addr,e)}function kv(r,e){r.uniform2iv(this.addr,e)}function Hv(r,e){r.uniform3iv(this.addr,e)}function Vv(r,e){r.uniform4iv(this.addr,e)}function Gv(r,e){r.uniform1uiv(this.addr,e)}function Wv(r,e){r.uniform2uiv(this.addr,e)}function qv(r,e){r.uniform3uiv(this.addr,e)}function Xv(r,e){r.uniform4uiv(this.addr,e)}function Yv(r,e,t){let n=this.cache,i=e.length,s=$c(t,i);Xt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||np,s[o])}function jv(r,e,t){let n=this.cache,i=e.length,s=$c(t,i);Xt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||sp,s[o])}function Zv(r,e,t){let n=this.cache,i=e.length,s=$c(t,i);Xt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||rp,s[o])}function $v(r,e,t){let n=this.cache,i=e.length,s=$c(t,i);Xt(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ip,s[o])}function Kv(r){switch(r){case 5126:return Dv;case 35664:return Lv;case 35665:return Nv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Wd(r,e){r.seq.push(e),r.map[e.id]=e}function Jv(r,e,t){let n=r.name,i=n.length;for(eu.lastIndex=0;;){let s=eu.exec(n),o=eu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Wd(t,l===void 0?new tu(a,r,e):new nu(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new iu(a),Wd(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Jv(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Qv=37297,e_=0;function t_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xd=new nt;function n_(r){ot._getMatrix(Xd,ot.workingColorSpace,r);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case jr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Yd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+t_(r.getShaderSource(e),a)}else return s}function i_(r,e){let t=n_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(r,e){let t;switch(e){case ic:t="Linear";break;case sc:t="Reinhard";break;case rc:t="Cineon";break;case fr:t="ACESFilmic";break;case ac:t="AgX";break;case cc:t="Neutral";break;case oc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new U;function r_(){ot.getLuminanceCoefficients(jc);let r=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function a_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c_(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Uo(r){return r!==""}function jd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(r){return r.replace(l_,u_)}var h_=new Map;function u_(r,e){let t=et[e];if(t===void 0){let n=h_.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return su(t)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(r){return r.replace(f_,d_)}function d_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Kd(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function m_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vs:case _s:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g_(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===_s&&(e="ENVMAP_MODE_REFRACTION"),e}function x_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case hd:e="ENVMAP_BLENDING_MIX";break;case ud:e="ENVMAP_BLENDING_ADD";break}return e}function v_(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function __(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=p_(t),l=m_(t),h=g_(t),u=x_(t),f=v_(t),d=o_(t),p=a_(s),x=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Uo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(g=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?et.tonemapping_pars_fragment:"",t.toneMapping!==Ti?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=su(o),o=jd(o,t),o=Zd(o,t),a=su(a),a=jd(a,t),a=Zd(a,t),o=$d(o),a=$d(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,T=qd(i,i.VERTEX_SHADER,y),E=qd(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(P){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",L=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(E)||"",B=R.trim(),Y=L.trim(),W=O.trim(),V=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,T,E);else{let te=Yd(i,T,"vertex"),re=Yd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+te+`
`+re)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(Y===""||W==="")&&(q=!1);q&&(P.diagnostics={runnable:V,programLog:B,vertexShader:{log:Y,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(T),i.deleteShader(E),I=new _r(i,x),M=c_(i,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Qv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var y_=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function M_(r,e,t,n,i,s,o){let a=new Kr,c=new ru,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,P,R,L){let O=R.fog,B=L.geometry,Y=M.isMeshStandardMaterial?R.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),V=W&&W.mapping===Ro?W.image.height:null,q=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=te!==void 0?te.length:0,j=0;B.morphAttributes.position!==void 0&&(j=1),B.morphAttributes.normal!==void 0&&(j=2),B.morphAttributes.color!==void 0&&(j=3);let Oe,oe,ie,z;if(q){let it=ri[q];Oe=it.vertexShader,oe=it.fragmentShader}else Oe=M.vertexShader,oe=M.fragmentShader,c.update(M),ie=c.getVertexShaderID(M),z=c.getFragmentShaderID(M);let X=r.getRenderTarget(),Q=r.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,xe=!!M.map,Ue=!!M.matcap,D=!!W,Ze=!!M.aoMap,Fe=!!M.lightMap,Ie=!!M.bumpMap,pe=!!M.normalMap,Ve=!!M.displacementMap,be=!!M.emissiveMap,ze=!!M.metalnessMap,tt=!!M.roughnessMap,ut=M.anisotropy>0,C=M.clearcoat>0,b=M.dispersion>0,k=M.iridescence>0,ee=M.sheen>0,ne=M.transmission>0,Z=ut&&!!M.anisotropyMap,ye=C&&!!M.clearcoatMap,ce=C&&!!M.clearcoatNormalMap,ge=C&&!!M.clearcoatRoughnessMap,Ce=k&&!!M.iridescenceMap,le=k&&!!M.iridescenceThicknessMap,_e=ee&&!!M.sheenColorMap,we=ee&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,ve=!!M.specularColorMap,je=!!M.specularIntensityMap,F=ne&&!!M.transmissionMap,he=ne&&!!M.thicknessMap,me=!!M.gradientMap,Ne=!!M.alphaMap,ue=M.alphaTest>0,se=!!M.alphaHash,ke=!!M.extensions,Ke=Ti;M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ke=r.toneMapping);let xt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Oe,fragmentShader:oe,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?r.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nn,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:Ue,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:V,aoMap:Ze,lightMap:Fe,bumpMap:Ie,normalMap:pe,displacementMap:f&&Ve,emissiveMap:be,normalMapObjectSpace:pe&&M.normalMapType===md,normalMapTangentSpace:pe&&M.normalMapType===No,metalnessMap:ze,roughnessMap:tt,anisotropy:ut,anisotropyMap:Z,clearcoat:C,clearcoatMap:ye,clearcoatNormalMap:ce,clearcoatRoughnessMap:ge,dispersion:b,iridescence:k,iridescenceMap:Ce,iridescenceThicknessMap:le,sheen:ee,sheenColorMap:_e,sheenRoughnessMap:we,specularMap:Ae,specularColorMap:ve,specularIntensityMap:je,transmission:ne,transmissionMap:F,thicknessMap:he,gradientMap:me,opaque:M.transparent===!1&&M.blending===rs&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ue,alphaHash:se,combine:M.combine,mapUv:xe&&x(M.map.channel),aoMapUv:Ze&&x(M.aoMap.channel),lightMapUv:Fe&&x(M.lightMap.channel),bumpMapUv:Ie&&x(M.bumpMap.channel),normalMapUv:pe&&x(M.normalMap.channel),displacementMapUv:Ve&&x(M.displacementMap.channel),emissiveMapUv:be&&x(M.emissiveMap.channel),metalnessMapUv:ze&&x(M.metalnessMap.channel),roughnessMapUv:tt&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:ye&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(M.sheenRoughnessMap.channel),specularMapUv:Ae&&x(M.specularMap.channel),specularColorMapUv:ve&&x(M.specularColorMap.channel),specularIntensityMapUv:je&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:he&&x(M.thicknessMap.channel),alphaMapUv:Ne&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pe||ut),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(xe||Ne),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wt,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function m(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=p[M.type],P;if(S){let R=ri[S];P=rn.clone(R.uniforms)}else P=M.uniforms;return P}function T(M,S){let P;for(let R=0,L=h.length;R<L;R++){let O=h[R];if(O.cacheKey===S){P=O,++P.usedTimes;break}}return P===void 0&&(P=new __(r,S,M,s),h.push(P)),P}function E(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function b_(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function S_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Jd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Qd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,g){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||S_),n.length>1&&n.sort(f||Jd),i.length>1&&i.sort(f||Jd)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function T_(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Qd,r.set(n,[o])):i>=s.length?(o=new Qd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function E_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function w_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var A_=0;function R_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function C_(r){let e=new E_,t=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,s=new We,o=new We;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,T=0,E=0,A=0;l.sort(R_);for(let M=0,S=l.length;M<S;M++){let P=l[M],R=P.color,L=P.intensity,O=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=R.r*L,u+=R.g*L,f+=R.b*L;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],L);A++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,V=t.get(P);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=Y,d++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(R).multiplyScalar(L),Y.distance=O,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,W.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=W.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=B,v++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(R).multiplyScalar(L),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=Y,g++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,V=t.get(P);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(L),Y.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[m]=Y,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=d,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=T,I.numLightProbes=A,n.version=A_++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let y=l[m];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function ep(r){let e=new C_(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function P_(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new ep(r),e.set(i,[a])):s>=o.length?(a=new ep(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function L_(r,e,t){let n=new or,i=new Re,s=new Re,o=new at,a=new lr({depthPacking:qc}),c=new za,l={},h=t.maxTextureSize,u={[qn]:xn,[xn]:qn,[wt]:wt},f=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:I_,fragmentShader:D_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new rt;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),S=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),R=r.state;R.setBlending(kt),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=m!==si&&this.type===si,O=m===si&&this.type!==si;for(let B=0,Y=E.length;B<Y;B++){let W=E[B],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let q=V.getFrameExtents();if(i.multiply(q),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/q.x),i.x=s.x*q.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/q.y),i.y=s.y*q.y,V.mapSize.y=s.y)),V.map===null||L===!0||O===!0){let re=this.type!==si?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new Ft(i.x,i.y,re),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();let te=V.getViewportCount();for(let re=0;re<te;re++){let j=V.getViewport(re);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),R.viewport(o),V.updateMatrices(W,re),n=V.getFrustum(),v(A,I,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===si&&_(V,I),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,P)};function _(E,A){let I=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ft(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,I,d,x,null)}function y(E,A,I,M){let S=null,P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?c:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=S.uuid,L=A.uuid,O=l[R];O===void 0&&(O={},l[R]=O);let B=O[L];B===void 0&&(B=S.clone(),O[L]=B,A.addEventListener("dispose",T)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,M===si?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=r.properties.get(S);R.light=I}return S}function v(E,A,I,M,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let L=e.update(E),O=E.material;if(Array.isArray(O)){let B=L.groups;for(let Y=0,W=B.length;Y<W;Y++){let V=B[Y],q=O[V.materialIndex];if(q&&q.visible){let te=y(E,q,M,S);E.onBeforeShadow(r,E,A,I,L,te,V),r.renderBufferDirect(I,null,L,te,E,V),E.onAfterShadow(r,E,A,I,L,te,V)}}}else if(O.visible){let B=y(E,O,M,S);E.onBeforeShadow(r,E,A,I,L,B,null),r.renderBufferDirect(I,null,L,B,E,null),E.onAfterShadow(r,E,A,I,L,B,null)}}let R=E.children;for(let L=0,O=R.length;L<O;L++)v(R[L],A,I,M,S)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let M=l[I],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var N_={[Za]:$a,[Ka]:ec,[Ja]:tc,[os]:Qa,[$a]:Za,[ec]:Ka,[tc]:Ja,[Qa]:os};function U_(r,e){function t(){let F=!1,he=new at,me=null,Ne=new at(0,0,0,0);return{setMask:function(ue){me!==ue&&!F&&(r.colorMask(ue,ue,ue,ue),me=ue)},setLocked:function(ue){F=ue},setClear:function(ue,se,ke,Ke,xt){xt===!0&&(ue*=Ke,se*=Ke,ke*=Ke),he.set(ue,se,ke,Ke),Ne.equals(he)===!1&&(r.clearColor(ue,se,ke,Ke),Ne.copy(he))},reset:function(){F=!1,me=null,Ne.set(-1,0,0,0)}}}function n(){let F=!1,he=!1,me=null,Ne=null,ue=null;return{setReversed:function(se){if(he!==se){let ke=e.get("EXT_clip_control");se?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),he=se;let Ke=ue;ue=null,this.setClear(Ke)}},getReversed:function(){return he},setTest:function(se){se?X(r.DEPTH_TEST):Q(r.DEPTH_TEST)},setMask:function(se){me!==se&&!F&&(r.depthMask(se),me=se)},setFunc:function(se){if(he&&(se=N_[se]),Ne!==se){switch(se){case Za:r.depthFunc(r.NEVER);break;case $a:r.depthFunc(r.ALWAYS);break;case Ka:r.depthFunc(r.LESS);break;case os:r.depthFunc(r.LEQUAL);break;case Ja:r.depthFunc(r.EQUAL);break;case Qa:r.depthFunc(r.GEQUAL);break;case ec:r.depthFunc(r.GREATER);break;case tc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ne=se}},setLocked:function(se){F=se},setClear:function(se){ue!==se&&(he&&(se=1-se),r.clearDepth(se),ue=se)},reset:function(){F=!1,me=null,Ne=null,ue=null,he=!1}}}function i(){let F=!1,he=null,me=null,Ne=null,ue=null,se=null,ke=null,Ke=null,xt=null;return{setTest:function(it){F||(it?X(r.STENCIL_TEST):Q(r.STENCIL_TEST))},setMask:function(it){he!==it&&!F&&(r.stencilMask(it),he=it)},setFunc:function(it,Mn,cn){(me!==it||Ne!==Mn||ue!==cn)&&(r.stencilFunc(it,Mn,cn),me=it,Ne=Mn,ue=cn)},setOp:function(it,Mn,cn){(se!==it||ke!==Mn||Ke!==cn)&&(r.stencilOp(it,Mn,cn),se=it,ke=Mn,Ke=cn)},setLocked:function(it){F=it},setClear:function(it){xt!==it&&(r.clearStencil(it),xt=it)},reset:function(){F=!1,he=null,me=null,Ne=null,ue=null,se=null,ke=null,Ke=null,xt=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,T=null,E=null,A=new Le(0,0,0),I=0,M=!1,S=null,P=null,R=null,L=null,O=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,W=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=W>=2);let q=null,te={},re=r.getParameter(r.SCISSOR_BOX),j=r.getParameter(r.VIEWPORT),Oe=new at().fromArray(re),oe=new at().fromArray(j);function ie(F,he,me,Ne){let ue=new Uint8Array(4),se=r.createTexture();r.bindTexture(F,se),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ke=0;ke<me;ke++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(he,0,r.RGBA,1,1,Ne,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(he+ke,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return se}let z={};z[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),z[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),z[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(r.DEPTH_TEST),o.setFunc(os),Ie(!1),pe(Ah),X(r.CULL_FACE),Ze(kt);function X(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Q(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function de(F,he){return u[F]!==he?(r.bindFramebuffer(F,he),u[F]=he,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=he),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=he),!0):!1}function ae(F,he){let me=d,Ne=!1;if(F){me=f.get(he),me===void 0&&(me=[],f.set(he,me));let ue=F.textures;if(me.length!==ue.length||me[0]!==r.COLOR_ATTACHMENT0){for(let se=0,ke=ue.length;se<ke;se++)me[se]=r.COLOR_ATTACHMENT0+se;me.length=ue.length,Ne=!0}}else me[0]!==r.BACK&&(me[0]=r.BACK,Ne=!0);Ne&&r.drawBuffers(me)}function xe(F){return p!==F?(r.useProgram(F),p=F,!0):!1}let Ue={[Pn]:r.FUNC_ADD,[$f]:r.FUNC_SUBTRACT,[Kf]:r.FUNC_REVERSE_SUBTRACT};Ue[Jf]=r.MIN,Ue[Qf]=r.MAX;let D={[xs]:r.ZERO,[ed]:r.ONE,[td]:r.SRC_COLOR,[Ca]:r.SRC_ALPHA,[rd]:r.SRC_ALPHA_SATURATE,[Ao]:r.DST_COLOR,[wo]:r.DST_ALPHA,[nd]:r.ONE_MINUS_SRC_COLOR,[Pa]:r.ONE_MINUS_SRC_ALPHA,[sd]:r.ONE_MINUS_DST_COLOR,[id]:r.ONE_MINUS_DST_ALPHA,[od]:r.CONSTANT_COLOR,[ad]:r.ONE_MINUS_CONSTANT_COLOR,[cd]:r.CONSTANT_ALPHA,[ld]:r.ONE_MINUS_CONSTANT_ALPHA};function Ze(F,he,me,Ne,ue,se,ke,Ke,xt,it){if(F===kt){x===!0&&(Q(r.BLEND),x=!1);return}if(x===!1&&(X(r.BLEND),x=!0),F!==ja){if(F!==g||it!==M){if((m!==Pn||v!==Pn)&&(r.blendEquation(r.FUNC_ADD),m=Pn,v=Pn),it)switch(F){case rs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gs:r.blendFunc(r.ONE,r.ONE);break;case Ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ph:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,T=null,E=null,A.set(0,0,0),I=0,g=F,M=it}return}ue=ue||he,se=se||me,ke=ke||Ne,(he!==m||ue!==v)&&(r.blendEquationSeparate(Ue[he],Ue[ue]),m=he,v=ue),(me!==_||Ne!==y||se!==T||ke!==E)&&(r.blendFuncSeparate(D[me],D[Ne],D[se],D[ke]),_=me,y=Ne,T=se,E=ke),(Ke.equals(A)===!1||xt!==I)&&(r.blendColor(Ke.r,Ke.g,Ke.b,xt),A.copy(Ke),I=xt),g=F,M=!1}function Fe(F,he){F.side===wt?Q(r.CULL_FACE):X(r.CULL_FACE);let me=F.side===xn;he&&(me=!me),Ie(me),F.blending===rs&&F.transparent===!1?Ze(kt):Ze(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Ne=F.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?X(r.SAMPLE_ALPHA_TO_COVERAGE):Q(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){S!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),S=F)}function pe(F){F!==jf?(X(r.CULL_FACE),F!==P&&(F===Ah?r.cullFace(r.BACK):F===Zf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Q(r.CULL_FACE),P=F}function Ve(F){F!==R&&(Y&&r.lineWidth(F),R=F)}function be(F,he,me){F?(X(r.POLYGON_OFFSET_FILL),(L!==he||O!==me)&&(r.polygonOffset(he,me),L=he,O=me)):Q(r.POLYGON_OFFSET_FILL)}function ze(F){F?X(r.SCISSOR_TEST):Q(r.SCISSOR_TEST)}function tt(F){F===void 0&&(F=r.TEXTURE0+B-1),q!==F&&(r.activeTexture(F),q=F)}function ut(F,he,me){me===void 0&&(q===null?me=r.TEXTURE0+B-1:me=q);let Ne=te[me];Ne===void 0&&(Ne={type:void 0,texture:void 0},te[me]=Ne),(Ne.type!==F||Ne.texture!==he)&&(q!==me&&(r.activeTexture(me),q=me),r.bindTexture(F,he||z[F]),Ne.type=F,Ne.texture=he)}function C(){let F=te[q];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(F){Oe.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Oe.copy(F))}function we(F){oe.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function Ae(F,he){let me=l.get(he);me===void 0&&(me=new WeakMap,l.set(he,me));let Ne=me.get(F);Ne===void 0&&(Ne=r.getUniformBlockIndex(he,F.name),me.set(F,Ne))}function ve(F,he){let Ne=l.get(he).get(F);c.get(he)!==Ne&&(r.uniformBlockBinding(he,Ne,F.__bindingPointIndex),c.set(he,Ne))}function je(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},q=null,te={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,T=null,E=null,A=new Le(0,0,0),I=0,M=!1,S=null,P=null,R=null,L=null,O=null,Oe.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:Q,bindFramebuffer:de,drawBuffers:ae,useProgram:xe,setBlending:Ze,setMaterial:Fe,setFlipSided:Ie,setCullFace:pe,setLineWidth:Ve,setPolygonOffset:be,setScissorTest:ze,activeTexture:tt,bindTexture:ut,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Ce,texImage3D:le,updateUBOMapping:Ae,uniformBlockBinding:ve,texStorage2D:ce,texStorage3D:ge,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:Z,compressedTexSubImage3D:ye,scissor:_e,viewport:we,reset:je}}function F_(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return d?new OffscreenCanvas(C,b):Qs("canvas")}function x(C,b,k){let ee=1,ne=ut(C);if((ne.width>k||ne.height>k)&&(ee=k/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(ee*ne.width),ye=Math.floor(ee*ne.height);u===void 0&&(u=p(Z,ye));let ce=b?p(Z,ye):u;return ce.width=Z,ce.height=ye,ce.getContext("2d").drawImage(C,0,0,Z,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+ye+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,b,k,ee,ne=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===r.RED&&(k===r.FLOAT&&(Z=r.R32F),k===r.HALF_FLOAT&&(Z=r.R16F),k===r.UNSIGNED_BYTE&&(Z=r.R8)),b===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Z=r.R8UI),k===r.UNSIGNED_SHORT&&(Z=r.R16UI),k===r.UNSIGNED_INT&&(Z=r.R32UI),k===r.BYTE&&(Z=r.R8I),k===r.SHORT&&(Z=r.R16I),k===r.INT&&(Z=r.R32I)),b===r.RG&&(k===r.FLOAT&&(Z=r.RG32F),k===r.HALF_FLOAT&&(Z=r.RG16F),k===r.UNSIGNED_BYTE&&(Z=r.RG8)),b===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Z=r.RG8UI),k===r.UNSIGNED_SHORT&&(Z=r.RG16UI),k===r.UNSIGNED_INT&&(Z=r.RG32UI),k===r.BYTE&&(Z=r.RG8I),k===r.SHORT&&(Z=r.RG16I),k===r.INT&&(Z=r.RG32I)),b===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),k===r.UNSIGNED_INT&&(Z=r.RGB32UI),k===r.BYTE&&(Z=r.RGB8I),k===r.SHORT&&(Z=r.RGB16I),k===r.INT&&(Z=r.RGB32I)),b===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),k===r.UNSIGNED_INT&&(Z=r.RGBA32UI),k===r.BYTE&&(Z=r.RGBA8I),k===r.SHORT&&(Z=r.RGBA16I),k===r.INT&&(Z=r.RGBA32I)),b===r.RGB&&(k===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),b===r.RGBA){let ye=ne?jr:ot.getTransfer(ee);k===r.FLOAT&&(Z=r.RGBA32F),k===r.HALF_FLOAT&&(Z=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Z=ye===mt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,b){let k;return C?b===null||b===Vi||b===Gi?k=r.DEPTH24_STENCIL8:b===Un?k=r.DEPTH32F_STENCIL8:b===mr&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vi||b===Gi?k=r.DEPTH_COMPONENT24:b===Un?k=r.DEPTH_COMPONENT32F:b===mr&&(k=r.DEPTH_COMPONENT16),k}function T(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==Nt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=C.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),S(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let k=C.source,ee=f.get(k);if(ee){let ne=ee[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(C),Object.keys(ee).length===0&&f.delete(k)}n.remove(C)}function M(C){let b=n.get(C);r.deleteTexture(b.__webglTexture);let k=C.source,ee=f.get(k);delete ee[b.__cacheKey],o.memory.textures--}function S(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ne=0;ne<b.__webglFramebuffer[ee].length;ne++)r.deleteFramebuffer(b.__webglFramebuffer[ee][ne]);else r.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)r.deleteFramebuffer(b.__webglFramebuffer[ee]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=C.textures;for(let ee=0,ne=k.length;ee<ne;ee++){let Z=n.get(k[ee]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[ee])}n.remove(C)}let P=0;function R(){P=0}function L(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function O(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let k=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let ee=C.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(k,C,b);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+b)}function Y(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){z(k,C,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+b)}function W(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){z(k,C,b);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+b)}function V(C,b){let k=n.get(C);if(C.version>0&&k.__version!==C.version){X(k,C,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+b)}let q={[Zt]:r.REPEAT,[Kn]:r.CLAMP_TO_EDGE,[Ks]:r.MIRRORED_REPEAT},te={[zt]:r.NEAREST,[hc]:r.NEAREST_MIPMAP_NEAREST,[ys]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[pr]:r.LINEAR_MIPMAP_NEAREST,[In]:r.LINEAR_MIPMAP_LINEAR},re={[gd]:r.NEVER,[bd]:r.ALWAYS,[xd]:r.LESS,[kh]:r.LEQUAL,[vd]:r.EQUAL,[Md]:r.GEQUAL,[_d]:r.GREATER,[yd]:r.NOTEQUAL};function j(C,b){if(b.type===Un&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Nt||b.magFilter===pr||b.magFilter===ys||b.magFilter===In||b.minFilter===Nt||b.minFilter===pr||b.minFilter===ys||b.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,q[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,q[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,q[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,te[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zt||b.minFilter!==ys&&b.minFilter!==In||b.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(C,b){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));let ee=b.source,ne=f.get(ee);ne===void 0&&(ne={},f.set(ee,ne));let Z=O(b);if(Z!==C.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[Z].usedTimes++;let ye=ne[C.__cacheKey];ye!==void 0&&(ne[C.__cacheKey].usedTimes--,ye.usedTimes===0&&M(b)),C.__cacheKey=Z,C.__webglTexture=ne[Z].texture}return k}function oe(C,b,k){return Math.floor(Math.floor(C/k)/b)}function ie(C,b,k,ee){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,k,ee,b.data);else{Z.sort((le,_e)=>le.start-_e.start);let ye=0;for(let le=1;le<Z.length;le++){let _e=Z[ye],we=Z[le],Ae=_e.start+_e.count,ve=oe(we.start,b.width,4),je=oe(_e.start,b.width,4);we.start<=Ae+1&&ve===je&&oe(we.start+we.count-1,b.width,4)===ve?_e.count=Math.max(_e.count,we.start+we.count-_e.start):(++ye,Z[ye]=we)}Z.length=ye+1;let ce=r.getParameter(r.UNPACK_ROW_LENGTH),ge=r.getParameter(r.UNPACK_SKIP_PIXELS),Ce=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let le=0,_e=Z.length;le<_e;le++){let we=Z[le],Ae=Math.floor(we.start/4),ve=Math.ceil(we.count/4),je=Ae%b.width,F=Math.floor(Ae/b.width),he=ve,me=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,je),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),t.texSubImage2D(r.TEXTURE_2D,0,je,F,he,me,k,ee,b.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ce),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ge),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ce)}}function z(C,b,k){let ee=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=r.TEXTURE_3D);let ne=Oe(C,b),Z=b.source;t.bindTexture(ee,C.__webglTexture,r.TEXTURE0+k);let ye=n.get(Z);if(Z.version!==ye.__version||ne===!0){t.activeTexture(r.TEXTURE0+k);let ce=ot.getPrimaries(ot.workingColorSpace),ge=b.colorSpace===jn?null:ot.getPrimaries(b.colorSpace),Ce=b.colorSpace===jn||ce===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let le=x(b.image,!1,i.maxTextureSize);le=tt(b,le);let _e=s.convert(b.format,b.colorSpace),we=s.convert(b.type),Ae=y(b.internalFormat,_e,we,b.colorSpace,b.isVideoTexture);j(ee,b);let ve,je=b.mipmaps,F=b.isVideoTexture!==!0,he=ye.__version===void 0||ne===!0,me=Z.dataReady,Ne=T(b,le);if(b.isDepthTexture)Ae=v(b.format===Wi,b.type),he&&(F?t.texStorage2D(r.TEXTURE_2D,1,Ae,le.width,le.height):t.texImage2D(r.TEXTURE_2D,0,Ae,le.width,le.height,0,_e,we,null));else if(b.isDataTexture)if(je.length>0){F&&he&&t.texStorage2D(r.TEXTURE_2D,Ne,Ae,je[0].width,je[0].height);for(let ue=0,se=je.length;ue<se;ue++)ve=je[ue],F?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ve.width,ve.height,_e,we,ve.data):t.texImage2D(r.TEXTURE_2D,ue,Ae,ve.width,ve.height,0,_e,we,ve.data);b.generateMipmaps=!1}else F?(he&&t.texStorage2D(r.TEXTURE_2D,Ne,Ae,le.width,le.height),me&&ie(b,le,_e,we)):t.texImage2D(r.TEXTURE_2D,0,Ae,le.width,le.height,0,_e,we,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,Ae,je[0].width,je[0].height,le.depth);for(let ue=0,se=je.length;ue<se;ue++)if(ve=je[ue],b.format!==vn)if(_e!==null)if(F){if(me)if(b.layerUpdates.size>0){let ke=jh(ve.width,ve.height,b.format,b.type);for(let Ke of b.layerUpdates){let xt=ve.data.subarray(Ke*ke/ve.data.BYTES_PER_ELEMENT,(Ke+1)*ke/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Ke,ve.width,ve.height,1,_e,xt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ve.width,ve.height,le.depth,_e,ve.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,Ae,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,ve.width,ve.height,le.depth,_e,we,ve.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,Ae,ve.width,ve.height,le.depth,0,_e,we,ve.data)}else{F&&he&&t.texStorage2D(r.TEXTURE_2D,Ne,Ae,je[0].width,je[0].height);for(let ue=0,se=je.length;ue<se;ue++)ve=je[ue],b.format!==vn?_e!==null?F?me&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,Ae,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,ve.width,ve.height,_e,we,ve.data):t.texImage2D(r.TEXTURE_2D,ue,Ae,ve.width,ve.height,0,_e,we,ve.data)}else if(b.isDataArrayTexture)if(F){if(he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,Ae,le.width,le.height,le.depth),me)if(b.layerUpdates.size>0){let ue=jh(le.width,le.height,b.format,b.type);for(let se of b.layerUpdates){let ke=le.data.subarray(se*ue/le.data.BYTES_PER_ELEMENT,(se+1)*ue/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,_e,we,ke)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,we,le.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ae,le.width,le.height,le.depth,0,_e,we,le.data);else if(b.isData3DTexture)F?(he&&t.texStorage3D(r.TEXTURE_3D,Ne,Ae,le.width,le.height,le.depth),me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,we,le.data)):t.texImage3D(r.TEXTURE_3D,0,Ae,le.width,le.height,le.depth,0,_e,we,le.data);else if(b.isFramebufferTexture){if(he)if(F)t.texStorage2D(r.TEXTURE_2D,Ne,Ae,le.width,le.height);else{let ue=le.width,se=le.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(r.TEXTURE_2D,ke,Ae,ue,se,0,_e,we,null),ue>>=1,se>>=1}}else if(je.length>0){if(F&&he){let ue=ut(je[0]);t.texStorage2D(r.TEXTURE_2D,Ne,Ae,ue.width,ue.height)}for(let ue=0,se=je.length;ue<se;ue++)ve=je[ue],F?me&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,_e,we,ve):t.texImage2D(r.TEXTURE_2D,ue,Ae,_e,we,ve);b.generateMipmaps=!1}else if(F){if(he){let ue=ut(le);t.texStorage2D(r.TEXTURE_2D,Ne,Ae,ue.width,ue.height)}me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,we,le)}else t.texImage2D(r.TEXTURE_2D,0,Ae,_e,we,le);g(b)&&m(ee),ye.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function X(C,b,k){if(b.image.length!==6)return;let ee=Oe(C,b),ne=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+k);let Z=n.get(ne);if(ne.version!==Z.__version||ee===!0){t.activeTexture(r.TEXTURE0+k);let ye=ot.getPrimaries(ot.workingColorSpace),ce=b.colorSpace===jn?null:ot.getPrimaries(b.colorSpace),ge=b.colorSpace===jn||ye===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let se=0;se<6;se++)!Ce&&!le?_e[se]=x(b.image[se],!0,i.maxCubemapSize):_e[se]=le?b.image[se].image:b.image[se],_e[se]=tt(b,_e[se]);let we=_e[0],Ae=s.convert(b.format,b.colorSpace),ve=s.convert(b.type),je=y(b.internalFormat,Ae,ve,b.colorSpace),F=b.isVideoTexture!==!0,he=Z.__version===void 0||ee===!0,me=ne.dataReady,Ne=T(b,we);j(r.TEXTURE_CUBE_MAP,b);let ue;if(Ce){F&&he&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,je,we.width,we.height);for(let se=0;se<6;se++){ue=_e[se].mipmaps;for(let ke=0;ke<ue.length;ke++){let Ke=ue[ke];b.format!==vn?Ae!==null?F?me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke,0,0,Ke.width,Ke.height,Ae,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke,je,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke,0,0,Ke.width,Ke.height,Ae,ve,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke,je,Ke.width,Ke.height,0,Ae,ve,Ke.data)}}}else{if(ue=b.mipmaps,F&&he){ue.length>0&&Ne++;let se=ut(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,je,se.width,se.height)}for(let se=0;se<6;se++)if(le){F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e[se].width,_e[se].height,Ae,ve,_e[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,je,_e[se].width,_e[se].height,0,Ae,ve,_e[se].data);for(let ke=0;ke<ue.length;ke++){let xt=ue[ke].image[se].image;F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke+1,0,0,xt.width,xt.height,Ae,ve,xt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke+1,je,xt.width,xt.height,0,Ae,ve,xt.data)}}else{F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ae,ve,_e[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,je,Ae,ve,_e[se]);for(let ke=0;ke<ue.length;ke++){let Ke=ue[ke];F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke+1,0,0,Ae,ve,Ke.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ke+1,je,Ae,ve,Ke.image[se])}}}g(b)&&m(r.TEXTURE_CUBE_MAP),Z.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,k,ee,ne,Z){let ye=s.convert(k.format,k.colorSpace),ce=s.convert(k.type),ge=y(k.internalFormat,ye,ce,k.colorSpace),Ce=n.get(b),le=n.get(k);if(le.__renderTarget=b,!Ce.__hasExternalTextures){let _e=Math.max(1,b.width>>Z),we=Math.max(1,b.height>>Z);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,ge,_e,we,b.depth,0,ye,ce,null):t.texImage2D(ne,Z,ge,_e,we,0,ye,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ee,ne,le.__webglTexture,0,Ve(b)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ee,ne,le.__webglTexture,Z),t.bindFramebuffer(r.FRAMEBUFFER,null)}function de(C,b,k){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){let ee=b.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,Z=v(b.stencilBuffer,ne),ye=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=Ve(b);be(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,Z,b.width,b.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,Z,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Z,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,C)}else{let ee=b.textures;for(let ne=0;ne<ee.length;ne++){let Z=ee[ne],ye=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),ge=y(Z.internalFormat,ye,ce,Z.colorSpace),Ce=Ve(b);k&&be(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,ge,b.width,b.height):be(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,ge,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ge,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ae(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(b.depthTexture);ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let ne=ee.__webglTexture,Z=Ve(b);if(b.depthTexture.format===Js)be(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0);else if(b.depthTexture.format===Wi)be(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function xe(C){let b=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=ee}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let ee=C.texture.mipmaps;ee&&ee.length>0?ae(b.__webglFramebuffer[0],C):ae(b.__webglFramebuffer,C)}else if(k){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=r.createRenderbuffer(),de(b.__webglDepthbuffer[ee],C,!1);else{let ne=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[ee];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,Z)}}else{let ee=C.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),de(b.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,Z)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ue(C,b,k){let ee=n.get(C);b!==void 0&&Q(ee.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&xe(C)}function D(C){let b=C.texture,k=n.get(C),ee=n.get(b);C.addEventListener("dispose",A);let ne=C.textures,Z=C.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture()),ee.__version=b.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let ge=0;ge<b.mipmaps.length;ge++)k.__webglFramebuffer[ce][ge]=r.createFramebuffer()}else k.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)k.__webglFramebuffer[ce]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(ye)for(let ce=0,ge=ne.length;ce<ge;ce++){let Ce=n.get(ne[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){let ge=ne[ce];k.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);let Ce=s.convert(ge.format,ge.colorSpace),le=s.convert(ge.type),_e=y(ge.internalFormat,Ce,le,ge.colorSpace,C.isXRRenderTarget===!0),we=Ve(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,we,_e,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),de(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture),j(r.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Q(k.__webglFramebuffer[ce][ge],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ge);else Q(k.__webglFramebuffer[ce],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(b)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ce=0,ge=ne.length;ce<ge;ce++){let Ce=ne[ce],le=n.get(Ce),_e=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),j(_e,Ce),Q(k.__webglFramebuffer,C,Ce,r.COLOR_ATTACHMENT0+ce,_e,0),g(Ce)&&m(_e)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),j(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Q(k.__webglFramebuffer[ge],C,b,r.COLOR_ATTACHMENT0,ce,ge);else Q(k.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,ce,0);g(b)&&m(ce),t.unbindTexture()}C.depthBuffer&&xe(C)}function Ze(C){let b=C.textures;for(let k=0,ee=b.length;k<ee;k++){let ne=b[k];if(g(ne)){let Z=_(C),ye=n.get(ne).__webglTexture;t.bindTexture(Z,ye),m(Z),t.unbindTexture()}}}let Fe=[],Ie=[];function pe(C){if(C.samples>0){if(be(C)===!1){let b=C.textures,k=C.width,ee=C.height,ne=r.COLOR_BUFFER_BIT,Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(C),ce=b.length>1;if(ce)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let ge=C.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[Ce]);let le=n.get(b[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,le,0)}r.blitFramebuffer(0,0,k,ee,0,0,k,ee,ne,r.NEAREST),c===!0&&(Fe.length=0,Ie.length=0,Fe.push(r.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Fe.push(Z),Ie.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ie)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,ye.__webglColorRenderbuffer[Ce]);let le=n.get(b[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ve(C){return Math.min(i.maxSamples,C.samples)}function be(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function tt(C,b){let k=C.colorSpace,ee=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==nn&&k!==jn&&(ot.getTransfer(k)===mt?(ee!==vn||ne!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=be}function O_(r,e){function t(n,i=jn){let s,o=ot.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===fc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return r.BYTE;if(n===Lh)return r.SHORT;if(n===mr)return r.UNSIGNED_SHORT;if(n===uc)return r.INT;if(n===Vi)return r.UNSIGNED_INT;if(n===Un)return r.FLOAT;if(n===sn)return r.HALF_FLOAT;if(n===Fh)return r.ALPHA;if(n===Oh)return r.RGB;if(n===vn)return r.RGBA;if(n===Js)return r.DEPTH_COMPONENT;if(n===Wi)return r.DEPTH_STENCIL;if(n===qi)return r.RED;if(n===pc)return r.RED_INTEGER;if(n===Bh)return r.RG;if(n===mc)return r.RG_INTEGER;if(n===gc)return r.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Do)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===_c||n===yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mc||n===bc)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ec||n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Uc||n===Fc||n===Oc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===zc||n===kc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bc)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:B_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends xi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new au,m={},_=t.getContextAttributes(),y=null,v=null,T=[],E=[],A=new Re,I=null,M=new Bt;M.viewport=new at;let S=new Bt;S.viewport=new at;let P=[M,S],R=new Xa,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=T[z];return X===void 0&&(X=new nr,T[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=T[z];return X===void 0&&(X=new nr,T[z]=X),X.getGripSpace()},this.getHand=function(z){let X=T[z];return X===void 0&&(X=new nr,T[z]=X),X.getHandSpace()};function B(z){let X=E.indexOf(z.inputSource);if(X===-1)return;let Q=T[X];Q!==void 0&&(Q.update(z.inputSource,z.frame,l||o),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function Y(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",W);for(let z=0;z<T.length;z++){let X=E[z];X!==null&&(E[z]=null,T[z].disconnect(X))}L=null,O=null,g.reset();for(let z in m)delete m[z];e.setRenderTarget(y),d=null,f=null,u=null,i=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,de=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?Wi:Js,de=_.stencil?Gi:Vi);let xe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(xe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ft(f.textureWidth,f.textureHeight,{format:vn,type:Dn,depthTexture:new ds(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ft(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(z){for(let X=0;X<z.removed.length;X++){let Q=z.removed[X],de=E.indexOf(Q);de>=0&&(E[de]=null,T[de].disconnect(Q))}for(let X=0;X<z.added.length;X++){let Q=z.added[X],de=E.indexOf(Q);if(de===-1){for(let xe=0;xe<T.length;xe++)if(xe>=E.length){E.push(Q),de=xe;break}else if(E[xe]===null){E[xe]=Q,de=xe;break}if(de===-1)break}let ae=T[de];ae&&ae.connect(Q)}}let V=new U,q=new U;function te(z,X,Q){V.setFromMatrixPosition(X.matrixWorld),q.setFromMatrixPosition(Q.matrixWorld);let de=V.distanceTo(q),ae=X.projectionMatrix.elements,xe=Q.projectionMatrix.elements,Ue=ae[14]/(ae[10]-1),D=ae[14]/(ae[10]+1),Ze=(ae[9]+1)/ae[5],Fe=(ae[9]-1)/ae[5],Ie=(ae[8]-1)/ae[0],pe=(xe[8]+1)/xe[0],Ve=Ue*Ie,be=Ue*pe,ze=de/(-Ie+pe),tt=ze*-Ie;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(tt),z.translateZ(ze),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ae[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ut=Ue+ze,C=D+ze,b=Ve-tt,k=be+(de-tt),ee=Ze*D/C*ut,ne=Fe*D/C*ut;z.projectionMatrix.makePerspective(b,k,ee,ne,ut,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function re(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let X=z.near,Q=z.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),R.near=S.near=M.near=X,R.far=S.far=M.far=Q,(L!==R.near||O!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,O=R.far),R.layers.mask=z.layers.mask|6,M.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let de=z.parent,ae=R.cameras;re(R,de);for(let xe=0;xe<ae.length;xe++)re(ae[xe],de);ae.length===2?te(R,M,S):R.projectionMatrix.copy(M.projectionMatrix),j(z,R,de)};function j(z,X,Q){Q===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ls*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(z){return m[z]};let Oe=null;function oe(z,X){if(h=X.getViewerPose(l||o),p=X,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let de=!1;Q.length!==R.cameras.length&&(R.cameras.length=0,de=!0);for(let D=0;D<Q.length;D++){let Ze=Q[D],Fe=null;if(d!==null)Fe=d.getViewport(Ze);else{let pe=u.getViewSubImage(f,Ze);Fe=pe.viewport,D===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let Ie=P[D];Ie===void 0&&(Ie=new Bt,Ie.layers.enable(D),Ie.viewport=new at,P[D]=Ie),Ie.matrix.fromArray(Ze.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ze.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),D===0&&(R.matrix.copy(Ie.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),de===!0&&R.cameras.push(Ie)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(Q[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Q.length;D++){let Ze=Q[D].camera;if(Ze){let Fe=m[Ze];Fe||(Fe=new co,m[Ze]=Fe);let Ie=u.getCameraImage(Ze);Fe.sourceTexture=Ie}}}}for(let Q=0;Q<T.length;Q++){let de=E[Q],ae=T[Q];de!==null&&ae!==void 0&&ae.update(de,X,l||o)}Oe&&Oe(z,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),p=null}let ie=new tp;ie.setAnimationLoop(oe),this.setAnimationLoop=function(z){Oe=z},this.dispose=function(){}}},Ss=new bn,k_=new We;function H_(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qh(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Ss.copy(v),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Ss)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function V_(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(_,T);let E=e.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let v=r.createBuffer(),T=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],v=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,S=I.length;M<S;M++){let P=I[M];if(d(P,E,M,T)===!0){let R=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],O=0;for(let B=0;B<L.length;B++){let Y=L[B],W=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,R+O,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,v,T){let E=_.value,A=y+"_"+v;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(_){let y=_.uniforms,v=0,T=16;for(let A=0,I=y.length;A<I;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=M.length;S<P;S++){let R=M[S],L=Array.isArray(R.value)?R.value:[R.value];for(let O=0,B=L.length;O<B;O++){let Y=L[O],W=x(Y),V=v%T,q=V%W.boundary,te=V+q;v+=q,te!==0&&T-te<W.storage&&(v+=T-te),R.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=W.storage}}}let E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}var Zc=class{constructor(e={}){let{canvas:t=Sd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Rt;let E=0,A=0,I=null,M=-1,S=null,P=new at,R=new at,L=null,O=new Le(0),B=0,Y=t.width,W=t.height,V=1,q=null,te=null,re=new at(0,0,Y,W),j=new at(0,0,Y,W),Oe=!1,oe=new or,ie=!1,z=!1,X=new We,Q=new U,de=new at,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ue(){return I===null?V:1}let D=n;function Ze(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){let H="webgl2";if(D=Ze(H,w),D===null)throw Ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Fe,Ie,pe,Ve,be,ze,tt,ut,C,b,k,ee,ne,Z,ye,ce,ge,Ce,le,_e,we,Ae,ve,je;function F(){Fe=new ov(D),Fe.init(),Ae=new O_(D,Fe),Ie=new Qx(D,Fe,e,Ae),pe=new U_(D,Fe),Ie.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Ve=new lv(D),be=new b_,ze=new F_(D,Fe,pe,be,Ie,Ae,Ve),tt=new tv(v),ut=new rv(v),C=new m0(D),ve=new Kx(D,C),b=new av(D,C,Ve,ve),k=new uv(D,b,C,Ve),le=new hv(D,Ie,ze),ce=new ev(be),ee=new M_(v,tt,ut,Fe,Ie,ve,ce),ne=new H_(v,be),Z=new T_,ye=new P_(Fe),Ce=new $x(v,tt,ut,pe,k,d,c),ge=new L_(v,k,Ie),je=new V_(D,Ve,Ie,pe),_e=new Jx(D,Fe,Ve),we=new cv(D,Fe,Ve),Ve.programs=ee.programs,v.capabilities=Ie,v.extensions=Fe,v.properties=be,v.renderLists=Z,v.shadowMap=ge,v.state=pe,v.info=Ve}F();let he=new cu(v,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(Y,W,!1))},this.getSize=function(w){return w.set(Y,W)},this.setSize=function(w,H,K=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,W=H,t.width=Math.floor(w*V),t.height=Math.floor(H*V),K===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(Y*V,W*V).floor()},this.setDrawingBufferSize=function(w,H,K){Y=w,W=H,V=K,t.width=Math.floor(w*K),t.height=Math.floor(H*K),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(re)},this.setViewport=function(w,H,K,$){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,H,K,$),pe.viewport(P.copy(re).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,H,K,$){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,H,K,$),pe.scissor(R.copy(j).multiplyScalar(V).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){pe.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,K=!0){let $=0;if(w){let G=!1;if(I!==null){let fe=I.texture.format;G=fe===gc||fe===mc||fe===pc}if(G){let fe=I.texture.type,Ee=fe===Dn||fe===Vi||fe===mr||fe===Gi||fe===fc||fe===dc,Be=Ce.getClearColor(),Pe=Ce.getClearAlpha(),Xe=Be.r,$e=Be.g,Ge=Be.b;Ee?(p[0]=Xe,p[1]=$e,p[2]=Ge,p[3]=Pe,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Xe,x[1]=$e,x[2]=Ge,x[3]=Pe,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT),K&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce.dispose(),Z.dispose(),ye.dispose(),be.dispose(),tt.dispose(),ut.dispose(),k.dispose(),ve.dispose(),je.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",cn),he.removeEventListener("sessionend",Nr),An.stop()};function me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ve.autoReset,H=ge.enabled,K=ge.autoUpdate,$=ge.needsUpdate,G=ge.type;F(),Ve.autoReset=w,ge.enabled=H,ge.autoUpdate=K,ge.needsUpdate=$,ge.type=G}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let H=w.target;H.removeEventListener("dispose",se),ke(H)}function ke(w){Ke(w),be.remove(w)}function Ke(w){let H=be.get(w).programs;H!==void 0&&(H.forEach(function(K){ee.releaseProgram(K)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,K,$,G,fe){H===null&&(H=ae);let Ee=G.isMesh&&G.matrixWorld.determinant()<0,Be=Jo(w,H,K,$,G);pe.setMaterial($,Ee);let Pe=K.index,Xe=1;if($.wireframe===!0){if(Pe=b.getWireframeAttribute(K),Pe===void 0)return;Xe=2}let $e=K.drawRange,Ge=K.attributes.position,st=$e.start*Xe,ct=($e.start+$e.count)*Xe;fe!==null&&(st=Math.max(st,fe.start*Xe),ct=Math.min(ct,(fe.start+fe.count)*Xe)),Pe!==null?(st=Math.max(st,0),ct=Math.min(ct,Pe.count)):Ge!=null&&(st=Math.max(st,0),ct=Math.min(ct,Ge.count));let At=ct-st;if(At<0||At===1/0)return;ve.setup(G,$,Be,K,Pe);let Tt,vt=_e;if(Pe!==null&&(Tt=C.get(Pe),vt=we,vt.setIndex(Tt)),G.isMesh)$.wireframe===!0?(pe.setLineWidth($.wireframeLinewidth*Ue()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(G.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),pe.setLineWidth(Ye*Ue()),G.isLineSegments?vt.setMode(D.LINES):G.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else G.isPoints?vt.setMode(D.POINTS):G.isSprite&&vt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,bt=G._multiDrawCounts,ft=G._multiDrawCount,hn=Pe?C.get(Pe).bytesPerElement:1,Ii=be.get($).currentProgram.getUniforms();for(let en=0;en<ft;en++)Ii.setValue(D,"_gl_DrawID",en),vt.render(Ye[en]/hn,bt[en])}else if(G.isInstancedMesh)vt.renderInstances(st,At,G.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,bt=Math.min(K.instanceCount,Ye);vt.renderInstances(st,At,bt)}else vt.render(st,At)};function xt(w,H,K){w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,Qi(w,H,K),w.side=qn,w.needsUpdate=!0,Qi(w,H,K),w.side=wt):Qi(w,H,K)}this.compile=function(w,H,K=null){K===null&&(K=w),m=ye.get(K),m.init(H),y.push(m),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),w!==K&&w.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let $=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let Be=fe[Ee];xt(Be,K,G),$.add(Be)}else xt(fe,K,G),$.add(fe)}),m=y.pop(),$},this.compileAsync=function(w,H,K=null){let $=this.compile(w,H,K);return new Promise(G=>{function fe(){if($.forEach(function(Ee){be.get(Ee).currentProgram.isReady()&&$.delete(Ee)}),$.size===0){G(w);return}setTimeout(fe,10)}Fe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let it=null;function Mn(w){it&&it(w)}function cn(){An.stop()}function Nr(){An.start()}let An=new tp;An.setAnimationLoop(Mn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(w){it=w,he.setAnimationLoop(w),w===null?An.stop():An.start()},he.addEventListener("sessionstart",cn),he.addEventListener("sessionend",Nr),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,H,I),m=ye.get(w,y.length),m.init(H),y.push(m),X.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),oe.setFromProjectionMatrix(X,Gn,H.reversedDepth),z=this.localClippingEnabled,ie=ce.init(this.clippingPlanes,z),g=Z.get(w,_.length),g.init(),_.push(g),he.enabled===!0&&he.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&Ji(fe,H,-1/0,v.sortObjects)}Ji(w,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(q,te),xe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,xe&&Ce.addToRenderList(g,w),this.info.render.frame++,ie===!0&&ce.beginShadows();let K=m.state.shadowsArray;ge.render(K,w,H),ie===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let fe=H.cameras;if(G.length>0)for(let Ee=0,Be=fe.length;Ee<Be;Ee++){let Pe=fe[Ee];Fl($,G,w,Pe)}xe&&Ce.render(w);for(let Ee=0,Be=fe.length;Ee<Be;Ee++){let Pe=fe[Ee];Ur(g,w,Pe,Pe.viewport)}}else G.length>0&&Fl($,G,w,H),xe&&Ce.render(w),Ur(g,w,H);I!==null&&A===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,H),ve.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],ie===!0&&ce.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ji(w,H,K,$){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||oe.intersectsSprite(w)){$&&de.setFromMatrixPosition(w.matrixWorld).applyMatrix4(X);let Ee=k.update(w),Be=w.material;Be.visible&&g.push(w,Ee,Be,K,de.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||oe.intersectsObject(w))){let Ee=k.update(w),Be=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),de.copy(w.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),de.copy(Ee.boundingSphere.center)),de.applyMatrix4(w.matrixWorld).applyMatrix4(X)),Array.isArray(Be)){let Pe=Ee.groups;for(let Xe=0,$e=Pe.length;Xe<$e;Xe++){let Ge=Pe[Xe],st=Be[Ge.materialIndex];st&&st.visible&&g.push(w,Ee,st,K,de.z,Ge)}}else Be.visible&&g.push(w,Ee,Be,K,de.z,null)}}let fe=w.children;for(let Ee=0,Be=fe.length;Ee<Be;Ee++)Ji(fe[Ee],H,K,$)}function Ur(w,H,K,$){let G=w.opaque,fe=w.transmissive,Ee=w.transparent;m.setupLightsView(K),ie===!0&&ce.setGlobalState(v.clippingPlanes,K),$&&pe.viewport(P.copy($)),G.length>0&&Fr(G,H,K),fe.length>0&&Fr(fe,H,K),Ee.length>0&&Fr(Ee,H,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Fl(w,H,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ft(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?sn:Dn,minFilter:In,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let fe=m.state.transmissionRenderTarget[$.id],Ee=$.viewport||P;fe.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),Pe=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(fe),v.getClearColor(O),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),xe&&Ce.render(K);let $e=v.toneMapping;v.toneMapping=Ti;let Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),ie===!0&&ce.setGlobalState(v.clippingPlanes,$),Fr(w,K,$),ze.updateMultisampleRenderTarget(fe),ze.updateRenderTargetMipmap(fe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let ct=0,At=H.length;ct<At;ct++){let Tt=H[ct],vt=Tt.object,Ye=Tt.geometry,bt=Tt.material,ft=Tt.group;if(bt.side===wt&&vt.layers.test($.layers)){let hn=bt.side;bt.side=xn,bt.needsUpdate=!0,Ko(vt,K,$,Ye,bt,ft),bt.side=hn,bt.needsUpdate=!0,st=!0}}st===!0&&(ze.updateMultisampleRenderTarget(fe),ze.updateRenderTargetMipmap(fe))}v.setRenderTarget(Be,Pe,Xe),v.setClearColor(O,B),Ge!==void 0&&($.viewport=Ge),v.toneMapping=$e}function Fr(w,H,K){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,fe=w.length;G<fe;G++){let Ee=w[G],Be=Ee.object,Pe=Ee.geometry,Xe=Ee.group,$e=Ee.material;$e.allowOverride===!0&&$!==null&&($e=$),Be.layers.test(K.layers)&&Ko(Be,H,K,Pe,$e,Xe)}}function Ko(w,H,K,$,G,fe){w.onBeforeRender(v,H,K,$,G,fe),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(v,H,K,$,w,fe),G.transparent===!0&&G.side===wt&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,v.renderBufferDirect(K,H,$,G,w,fe),G.side=qn,G.needsUpdate=!0,v.renderBufferDirect(K,H,$,G,w,fe),G.side=wt):v.renderBufferDirect(K,H,$,G,w,fe),w.onAfterRender(v,H,K,$,G,fe)}function Qi(w,H,K){H.isScene!==!0&&(H=ae);let $=be.get(w),G=m.state.lights,fe=m.state.shadowsArray,Ee=G.state.version,Be=ee.getParameters(w,G.state,fe,H,K),Pe=ee.getProgramCacheKey(Be),Xe=$.programs;$.environment=w.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(w.isMeshStandardMaterial?ut:tt).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",se),Xe=new Map,$.programs=Xe);let $e=Xe.get(Pe);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Ee)return ln(w,Be),$e}else Be.uniforms=ee.getUniforms(w),w.onBeforeCompile(Be,v),$e=ee.acquireProgram(Be,Pe),Xe.set(Pe,$e),$.uniforms=Be.uniforms;let Ge=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=ce.uniform),ln(w,Be),$.needsLights=Qo(w),$.lightsStateVersion=Ee,$.needsLights&&(Ge.ambientLightColor.value=G.state.ambient,Ge.lightProbe.value=G.state.probe,Ge.directionalLights.value=G.state.directional,Ge.directionalLightShadows.value=G.state.directionalShadow,Ge.spotLights.value=G.state.spot,Ge.spotLightShadows.value=G.state.spotShadow,Ge.rectAreaLights.value=G.state.rectArea,Ge.ltc_1.value=G.state.rectAreaLTC1,Ge.ltc_2.value=G.state.rectAreaLTC2,Ge.pointLights.value=G.state.point,Ge.pointLightShadows.value=G.state.pointShadow,Ge.hemisphereLights.value=G.state.hemi,Ge.directionalShadowMap.value=G.state.directionalShadowMap,Ge.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ge.spotShadowMap.value=G.state.spotShadowMap,Ge.spotLightMatrix.value=G.state.spotLightMatrix,Ge.spotLightMap.value=G.state.spotLightMap,Ge.pointShadowMap.value=G.state.pointShadowMap,Ge.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Us(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function ln(w,H){let K=be.get(w);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Jo(w,H,K,$,G){H.isScene!==!0&&(H=ae),ze.resetTextureUnits();let fe=H.fog,Ee=$.isMeshStandardMaterial?H.environment:null,Be=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:nn,Pe=($.isMeshStandardMaterial?ut:tt).get($.envMap||Ee),Xe=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,ct=!!K.morphAttributes.color,At=Ti;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(At=v.toneMapping);let Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=Tt!==void 0?Tt.length:0,Ye=be.get($),bt=m.state.lights;if(ie===!0&&(z===!0||w!==S)){let Se=w===S&&$.id===M;ce.setState($,w,Se)}let ft=!1;$.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==bt.state.version||Ye.outputColorSpace!==Be||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==Pe||$.fog===!0&&Ye.fog!==fe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ce.numPlanes||Ye.numIntersection!==ce.numIntersection)||Ye.vertexAlphas!==Xe||Ye.vertexTangents!==$e||Ye.morphTargets!==Ge||Ye.morphNormals!==st||Ye.morphColors!==ct||Ye.toneMapping!==At||Ye.morphTargetsCount!==vt)&&(ft=!0):(ft=!0,Ye.__version=$.version);let hn=Ye.currentProgram;ft===!0&&(hn=Qi($,H,G));let Ii=!1,en=!1,N=!1,J=hn.getUniforms(),Me=Ye.uniforms;if(pe.useProgram(hn.program)&&(Ii=!0,en=!0,N=!0),$.id!==M&&(M=$.id,en=!0),Ii||S!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),J.setValue(D,"projectionMatrix",w.projectionMatrix),J.setValue(D,"viewMatrix",w.matrixWorldInverse);let He=J.map.cameraPosition;He!==void 0&&He.setValue(D,Q.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&J.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&J.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,en=!0,N=!0)}if(G.isSkinnedMesh){J.setOptional(D,G,"bindMatrix"),J.setOptional(D,G,"bindMatrixInverse");let Se=G.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),J.setValue(D,"boneTexture",Se.boneTexture,ze))}G.isBatchedMesh&&(J.setOptional(D,G,"batchingTexture"),J.setValue(D,"batchingTexture",G._matricesTexture,ze),J.setOptional(D,G,"batchingIdTexture"),J.setValue(D,"batchingIdTexture",G._indirectTexture,ze),J.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&J.setValue(D,"batchingColorTexture",G._colorsTexture,ze));let De=K.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&le.update(G,K,hn),(en||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,J.setValue(D,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Me.envMap.value=Pe,Me.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Me.envMapIntensity.value=H.environmentIntensity),en&&(J.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&li(Me,N),fe&&$.fog===!0&&ne.refreshFogUniforms(Me,fe),ne.refreshMaterialUniforms(Me,$,V,W,m.state.transmissionRenderTarget[w.id]),_r.upload(D,Us(Ye),Me,ze)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_r.upload(D,Us(Ye),Me,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&J.setValue(D,"center",G.center),J.setValue(D,"modelViewMatrix",G.modelViewMatrix),J.setValue(D,"normalMatrix",G.normalMatrix),J.setValue(D,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Se=$.uniformsGroups;for(let He=0,St=Se.length;He<St;He++){let pt=Se[He];je.update(pt,hn),je.bind(pt,hn)}}return hn}function li(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Qo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,H,K){let $=be.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),be.get(w.texture).__webglTexture=H,be.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let K=be.get(w);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let Ol=D.createFramebuffer();this.setRenderTarget=function(w,H=0,K=0){I=w,E=H,A=K;let $=!0,G=null,fe=!1,Ee=!1;if(w){let Pe=be.get(w);if(Pe.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)ze.setupRenderTarget(w);else if(Pe.__hasExternalTextures)ze.rebindTextures(w,be.get(w.texture).__webglTexture,be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ge=w.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&be.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ee=!0);let $e=be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[H])?G=$e[H][K]:G=$e[H],fe=!0):w.samples>0&&ze.useMultisampledRTT(w)===!1?G=be.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[K]:G=$e,P.copy(w.viewport),R.copy(w.scissor),L=w.scissorTest}else P.copy(re).multiplyScalar(V).floor(),R.copy(j).multiplyScalar(V).floor(),L=Oe;if(K!==0&&(G=Ol),pe.bindFramebuffer(D.FRAMEBUFFER,G)&&$&&pe.drawBuffers(w,G),pe.viewport(P),pe.scissor(R),pe.setScissorTest(L),fe){let Pe=be.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,K)}else if(Ee){let Pe=H;for(let Xe=0;Xe<w.textures.length;Xe++){let $e=be.get(w.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,K,Pe)}}else if(w!==null&&K!==0){let Pe=be.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(w,H,K,$,G,fe,Ee,Be=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){pe.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let Xe=w.textures[Be],$e=Xe.format,Ge=Xe.type;if(!Ie.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-$&&K>=0&&K<=w.height-G&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(H,K,$,G,Ae.convert($e),Ae.convert(Ge),fe))}finally{let Xe=I!==null?be.get(I).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,H,K,$,G,fe,Ee,Be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(H>=0&&H<=w.width-$&&K>=0&&K<=w.height-G){pe.bindFramebuffer(D.FRAMEBUFFER,Pe);let Xe=w.textures[Be],$e=Xe.format,Ge=Xe.type;if(!Ie.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Be),D.readPixels(H,K,$,G,Ae.convert($e),Ae.convert(Ge),0);let ct=I!==null?be.get(I).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,ct);let At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Td(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,st),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.deleteBuffer(st),D.deleteSync(At),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,K=0){let $=Math.pow(2,-K),G=Math.floor(w.image.width*$),fe=Math.floor(w.image.height*$),Ee=H!==null?H.x:0,Be=H!==null?H.y:0;ze.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ee,Be,G,fe),pe.unbindTexture()};let Vt=D.createFramebuffer(),Bl=D.createFramebuffer();this.copyTextureToTexture=function(w,H,K=null,$=null,G=0,fe=null){fe===null&&(G!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=G,G=0):fe=0);let Ee,Be,Pe,Xe,$e,Ge,st,ct,At,Tt=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(K!==null)Ee=K.max.x-K.min.x,Be=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,$e=K.min.y,Ge=K.isBox3?K.min.z:0;else{let De=Math.pow(2,-G);Ee=Math.floor(Tt.width*De),Be=Math.floor(Tt.height*De),w.isDataArrayTexture?Pe=Tt.depth:w.isData3DTexture?Pe=Math.floor(Tt.depth*De):Pe=1,Xe=0,$e=0,Ge=0}$!==null?(st=$.x,ct=$.y,At=$.z):(st=0,ct=0,At=0);let vt=Ae.convert(H.format),Ye=Ae.convert(H.type),bt;H.isData3DTexture?(ze.setTexture3D(H,0),bt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),bt=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let ft=D.getParameter(D.UNPACK_ROW_LENGTH),hn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ii=D.getParameter(D.UNPACK_SKIP_PIXELS),en=D.getParameter(D.UNPACK_SKIP_ROWS),N=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xe),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ge);let J=w.isDataArrayTexture||w.isData3DTexture,Me=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let De=be.get(w),Se=be.get(H),He=be.get(De.__renderTarget),St=be.get(Se.__renderTarget);pe.bindFramebuffer(D.READ_FRAMEBUFFER,He.__webglFramebuffer),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<Pe;pt++)J&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(w).__webglTexture,G,Ge+pt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(H).__webglTexture,fe,At+pt)),D.blitFramebuffer(Xe,$e,Ee,Be,st,ct,Ee,Be,D.DEPTH_BUFFER_BIT,D.NEAREST);pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||be.has(w)){let De=be.get(w),Se=be.get(H);pe.bindFramebuffer(D.READ_FRAMEBUFFER,Vt),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bl);for(let He=0;He<Pe;He++)J?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,G,Ge+He):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,G),Me?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,fe,At+He):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,fe),G!==0?D.blitFramebuffer(Xe,$e,Ee,Be,st,ct,Ee,Be,D.COLOR_BUFFER_BIT,D.NEAREST):Me?D.copyTexSubImage3D(bt,fe,st,ct,At+He,Xe,$e,Ee,Be):D.copyTexSubImage2D(bt,fe,st,ct,Xe,$e,Ee,Be);pe.bindFramebuffer(D.READ_FRAMEBUFFER,null),pe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(bt,fe,st,ct,At,Ee,Be,Pe,vt,Ye,Tt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,fe,st,ct,At,Ee,Be,Pe,vt,Tt.data):D.texSubImage3D(bt,fe,st,ct,At,Ee,Be,Pe,vt,Ye,Tt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,st,ct,Ee,Be,vt,Ye,Tt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,st,ct,Tt.width,Tt.height,vt,Tt.data):D.texSubImage2D(D.TEXTURE_2D,fe,st,ct,Ee,Be,vt,Ye,Tt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,hn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ii),D.pixelStorei(D.UNPACK_SKIP_ROWS,en),D.pixelStorei(D.UNPACK_SKIP_IMAGES,N),fe===0&&H.generateMipmaps&&D.generateMipmap(bt),pe.unbindTexture()},this.initRenderTarget=function(w){be.get(w).__webglFramebuffer===void 0&&ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ze.setTextureCube(w,0):w.isData3DTexture?ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ze.setTexture2DArray(w,0):ze.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var oi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},G_=new bi(-1,1,1,-1,0,1),hu=class extends rt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},W_=new hu,ai=class{constructor(e){this._mesh=new Qe(W_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kc=class extends _n{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rn.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ai(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fo=class extends _n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Jc=class extends _n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kc(oi),this.copyPass.material.blending=kt,this.clock=new Eo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(o instanceof Fo?n=!0:o instanceof Jc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var el=class extends _n{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var op={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var br=class r extends _n{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(s,o,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ft(s,o,{type:sn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ft(s,o,{type:sn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=op;this.highPassUniforms=rn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Re(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=rn.clone(oi.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:oi.vertexShader,fragmentShader:oi.fragmentShader,blending:gs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new ai(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};br.BlurDirectionX=new Re(1,0);br.BlurDirectionY=new Re(0,1);var Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var tl=class extends _n{constructor(){super(),this.uniforms=rn.clone(Oo.uniforms),this.material=new go({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new ai(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Re},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new We},cameraProjectionMatrixInverse:{value:new We},cameraWorldMatrix:{value:new We},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},zo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},nl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ap(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=q_(e),n=t.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],c=2*Math.PI*a/n,l=new U(Math.cos(c),Math.sin(c),0).normalize();i[o*4]=(l.x*.5+.5)*255,i[o*4+1]=(l.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}let s=new qt(i,e,e);return s.wrapS=Zt,s.wrapT=Zt,s.needsUpdate=!0,s}function q_(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),s=e-1;for(let o=1;o<=t;){if(i===-1&&s===e?(s=e-2,i=0):(s===e&&(s=0),i<0&&(i=e-1)),n[i*e+s]!==0){s-=2,i++;continue}else n[i*e+s]=o++;s++,i--}return n}var ko={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:uu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Re},cameraProjectionMatrixInverse:{value:new We},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function uu(r,e,t){let n=X_(r,e,t),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let o=n[s];i+=`vec3(${o.x}, ${o.y}, ${o.z})${s<r-1?",":")"}`}return i}function X_(r,e,t){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*e*i/r,o=Math.pow(i/(r-1),t);n.push(new U(Math.cos(s),Math.sin(s),o))}return n}var il=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,s,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,p=e-f,x=t-d,g,m;p>x?(g=1,m=0):(g=0,m=1);let _=p-g+h,y=x-m+h,v=p-1+2*h,T=x-1+2*h,E=c&255,A=l&255,I=this.perm[E+this.perm[A]]%12,M=this.perm[E+g+this.perm[A+m]]%12,S=this.perm[E+1+this.perm[A+1]]%12,P=.5-p*p-x*x;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[I],p,x));let R=.5-_*_-y*y;R<0?i=0:(R*=R,i=R*R*this._dot(this.grad3[M],_,y));let L=.5-v*v-T*T;return L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[S],v,T)),70*(n+i+s)}noise3d(e,t,n){let i,s,o,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),u=Math.floor(t+l),f=Math.floor(n+l),d=1/6,p=(h+u+f)*d,x=h-p,g=u-p,m=f-p,_=e-x,y=t-g,v=n-m,T,E,A,I,M,S;_>=y?y>=v?(T=1,E=0,A=0,I=1,M=1,S=0):_>=v?(T=1,E=0,A=0,I=1,M=0,S=1):(T=0,E=0,A=1,I=1,M=0,S=1):y<v?(T=0,E=0,A=1,I=0,M=1,S=1):_<v?(T=0,E=1,A=0,I=0,M=1,S=1):(T=0,E=1,A=0,I=1,M=1,S=0);let P=_-T+d,R=y-E+d,L=v-A+d,O=_-I+2*d,B=y-M+2*d,Y=v-S+2*d,W=_-1+3*d,V=y-1+3*d,q=v-1+3*d,te=h&255,re=u&255,j=f&255,Oe=this.perm[te+this.perm[re+this.perm[j]]]%12,oe=this.perm[te+T+this.perm[re+E+this.perm[j+A]]]%12,ie=this.perm[te+I+this.perm[re+M+this.perm[j+S]]]%12,z=this.perm[te+1+this.perm[re+1+this.perm[j+1]]]%12,X=.6-_*_-y*y-v*v;X<0?i=0:(X*=X,i=X*X*this._dot3(this.grad3[Oe],_,y,v));let Q=.6-P*P-R*R-L*L;Q<0?s=0:(Q*=Q,s=Q*Q*this._dot3(this.grad3[oe],P,R,L));let de=.6-O*O-B*B-Y*Y;de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[ie],O,B,Y));let ae=.6-W*W-V*V-q*q;return ae<0?a=0:(ae*=ae,a=ae*ae*this._dot3(this.grad3[z],W,V,q)),32*(i+s+o+a)}noise4d(e,t,n,i){let s=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,f,d,p,x=(e+t+n+i)*c,g=Math.floor(e+x),m=Math.floor(t+x),_=Math.floor(n+x),y=Math.floor(i+x),v=(g+m+_+y)*l,T=g-v,E=m-v,A=_-v,I=y-v,M=e-T,S=t-E,P=n-A,R=i-I,L=M>S?32:0,O=M>P?16:0,B=S>P?8:0,Y=M>R?4:0,W=S>R?2:0,V=P>R?1:0,q=L+O+B+Y+W+V,te=o[q][0]>=3?1:0,re=o[q][1]>=3?1:0,j=o[q][2]>=3?1:0,Oe=o[q][3]>=3?1:0,oe=o[q][0]>=2?1:0,ie=o[q][1]>=2?1:0,z=o[q][2]>=2?1:0,X=o[q][3]>=2?1:0,Q=o[q][0]>=1?1:0,de=o[q][1]>=1?1:0,ae=o[q][2]>=1?1:0,xe=o[q][3]>=1?1:0,Ue=M-te+l,D=S-re+l,Ze=P-j+l,Fe=R-Oe+l,Ie=M-oe+2*l,pe=S-ie+2*l,Ve=P-z+2*l,be=R-X+2*l,ze=M-Q+3*l,tt=S-de+3*l,ut=P-ae+3*l,C=R-xe+3*l,b=M-1+4*l,k=S-1+4*l,ee=P-1+4*l,ne=R-1+4*l,Z=g&255,ye=m&255,ce=_&255,ge=y&255,Ce=a[Z+a[ye+a[ce+a[ge]]]]%32,le=a[Z+te+a[ye+re+a[ce+j+a[ge+Oe]]]]%32,_e=a[Z+oe+a[ye+ie+a[ce+z+a[ge+X]]]]%32,we=a[Z+Q+a[ye+de+a[ce+ae+a[ge+xe]]]]%32,Ae=a[Z+1+a[ye+1+a[ce+1+a[ge+1]]]]%32,ve=.6-M*M-S*S-P*P-R*R;ve<0?h=0:(ve*=ve,h=ve*ve*this._dot4(s[Ce],M,S,P,R));let je=.6-Ue*Ue-D*D-Ze*Ze-Fe*Fe;je<0?u=0:(je*=je,u=je*je*this._dot4(s[le],Ue,D,Ze,Fe));let F=.6-Ie*Ie-pe*pe-Ve*Ve-be*be;F<0?f=0:(F*=F,f=F*F*this._dot4(s[_e],Ie,pe,Ve,be));let he=.6-ze*ze-tt*tt-ut*ut-C*C;he<0?d=0:(he*=he,d=he*he*this._dot4(s[we],ze,tt,ut,C));let me=.6-b*b-k*k-ee*ee-ne*ne;return me<0?p=0:(me*=me,p=me*me*this._dot4(s[Ae],b,k,ee,ne)),27*(h+u+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}};var Ho=class r extends _n{constructor(e,t,n=512,i=512,s,o,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ap(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ft(this.width,this.height,{type:sn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Mt({defines:Object.assign({},Bo.defines),uniforms:rn.clone(Bo.uniforms),vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xo,this.normalMaterial.blending=kt,this.pdMaterial=new Mt({defines:Object.assign({},ko.defines),uniforms:rn.clone(ko.uniforms),vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Mt({defines:Object.assign({},zo.defines),uniforms:rn.clone(zo.uniforms),vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader,blending:kt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Mt({uniforms:rn.clone(oi.uniforms),vertexShader:oi.vertexShader,fragmentShader:oi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ao,blendDst:xs,blendEquation:Pn,blendSrcAlpha:wo,blendDstAlpha:xs,blendEquationAlpha:Pn}),this.blendMaterial=new Mt({uniforms:rn.clone(nl.uniforms),vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ja,blendSrc:Ao,blendDst:xs,blendEquation:Pn,blendSrcAlpha:wo,blendDstAlpha:xs,blendEquationAlpha:Pn}),this._fsQuad=new ai(null),this._originalClearColor=new Le,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ds,this.depthTexture.format=Wi,this.depthTexture.type=Gi,this.normalRenderTarget=new Ft(this.width,this.height,{minFilter:zt,magFilter:zt,type:sn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=uu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,i,s){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,s=t.clearAlpha||s,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new il,n=e*e*4,i=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;i[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,i[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,i[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,i[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let s=new qt(i,e,e,vn,Dn);return s.wrapS=Zt,s.wrapT=Zt,s.needsUpdate=!0,s}};Ho.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var cp={teresa:[1.07,1.09,1.09,1.06,1.06,1.17,1.34,1.37,1.29,1.23,1.12,1,.94,.87,.86,.98,1.11,1.24,1.49,1.44,.99,.71,.73,1.03,1.14,1.11,1.06,1.01,.88,.82,.82,.83,.88,1.02,1.01,.57,.21,.2,.2,.2,.2,.2,.2,.28,.56,.68,.78,.89,1.23,1.53,1.45,1.19,1.1,1.02,.97,1.03,1.19,1.2,1.05,.96,1.03,1.26,1.17,.7,.47,.56,.94,1.11,1.12,1.14,1.12,1.08,1.07,1.08,1.07,1.05,.98,.98,1.09,1.21,1.21,1.14,1.08,.95,.87,.91,1.05,1.09,1.1,1.09,1.1,1.15,1.12,.96,.85,.92,1.19,1.27,1.19,1.08,.64,.2,.2,.2,.2,.3,.95,1.29,.98,.77,.8,1,.93,.53,.32,.27,.28,.32,.56,.93,1.07,1.14,1.16,1.15,1.14,1.14,1.2,1.22,1.21,1.17,1.21,1.35,1.35,1.15,1,.98,1.02,1.02,1.01,1,1,1],antonio:[.2,.2,.2,.45,1.63,.84,.33,.29,.44,.59,.89,1.38,1.44,1.16,.91,.48,.24,.28,.82,1.29,1.31,1.29,1.36,1.6,1.6,1.21,.89,.88,1.09,1.22,1.31,1.39,1.41,1.39,1.37,1.22,1.05,1.03,1.15,1.18,1.05,.9,.93,1.17,1.3,1.34,1.39,1.41,1.45,1.25,.65,.31,.34,.8,1.17,1.31,1.45,1.4,1.16,1.06,1.03,1,1.07,1.36,1.47,1.34,1.21,1.15,1.08,1.07,1.17,1.28,1.29,1.22,1.17,1.07,.96,.98,1.14,1.23,1.25,1.25,1.29,1.42,1.42,1.12,.81,.79,.97,1.08,1.13,1.17,1.19,1.22,1.23,1.2,1.17,1.18,1.26,1.25,1.03,.8,.81,1.06,1.23,1.25,1.25,1.25,1.26,1.24,1.13,1,1.02,1.22,1.34,1.37,1.39,1.36,1.24,1.19,1.21,1.22,1.2,1.17,1.14,1.02,.88,.96,1.46,1.53,.91,.49,.5,.95,1.28,1.23,1.12,1.11,1.15,1.16,1.13,1.09,1.06,.99,1.02,1.4,2.1,.73,.2,.2,.2,.2,.2,.2,.5,1,1,1],amazonas:[1.46,1.46,1.43,1.32,1.25,1.18,1.1,1.1,1.19,1.25,1.3,1.35,1.35,1.28,1.24,1.2,1.15,1.15,1.2,1.23,1.26,1.29,1.21,.99,.9,.98,1.12,1.15,1.12,1.12,1.19,1.31,1.3,1.2,1.16,1.22,1.31,1.33,1.3,1.27,1.23,1.17,1.16,1.17,1.19,1.2,1.21,1.21,1.17,1.03,.98,.98,1.02,1.18,1.25,1.2,1.13,1.13,1.19,1.21,1.19,1.18,1.11,.9,.86,1.03,1.27,1.19,.81,.71,.91,1.23,1.26,1.07,1.01,1.04,1.08,1.09,1.11,1.15,1.24,1.34,1.32,1.19,1.16,1.23,1.32,1.25,1,.93,1.01,1.11,1.15,1.19,1.22,1.3,1.4,1.21,.73,.65,.89,1.27,1.33,1.17,1.13,1.22,1.33,1.29,1.09,1.02,1.02,1.03,1.09,1.29,1.34,1.14,.95,.97,1.16,1.17,.87,.59,.27,.2,.2,.2,1.32,.27,.2,.2,.2,.38,1.39,1.18,1.03,1,1,1,1,1,1,1,1,1,1.02,1.06,1.06,1.12,1.32,1.45,1.36,1.08,1,1,1],cristiano:[1.05,1.09,1.15,1.29,1.32,1.25,1.18,1.14,1.09,1.07,1.07,1.07,1.1,1.18,1.2,1.08,.94,.96,1.16,1.27,1.28,1.26,1.24,1.18,1.16,1.16,1.17,1.16,1.11,1.09,1.14,1.2,1.17,1,.94,1.05,1.22,1.25,1.19,1.16,1.18,1.21,1.19,1.09,1.05,1.09,1.15,1.19,1.23,1.26,1.27,1.26,1.28,1.35,1.37,1.25,1.06,1.03,1.1,1.15,1.18,1.22,1.2,1.09,1.04,1.05,1.08,1.04,.91,.86,.97,1.18,1.21,1.09,1.05,1.13,1.28,1.12,.65,.49,.62,.95,1.08,1.05,1,.86,.69,.65,.66,.68,.76,.87,.94,1.08,1.19,1.27,1.38,1.39,1.31,1.27,1.25,1.24,1.19,1.08,1.02,1.05,1.12,1.14,1.14,1.15,1.29,1.54,1.19,.42,.25,.44,1.31,1.05,.2,.2,.2,1.24,1.18,.2,.2,.2,.59,1.02,1.25,1.33,.94,.52,.45,.5,.56,.74,1.11,1.22,1.11,1.04,1.08,1.21,1.27,1.34,1.34,1.2,1.04,1.04,1.22,1.33,1.31,1.24,1.22,1.23,1.22,1.1,.95,.93,.97,1,1.07,1.19,1.19,1.05,.98,1.05,1.18,1.23,1.18,1.04,1,1]};var gt=(r,e)=>{let t=atob(r),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return new e(n.buffer)},Y_=.46,du=.15,lp={k:.0145,base:.07},pu=[{rms:Y_,ganho:1},{rms:1,ganho:.84,nome:"pedra"},{rms:.78,ganho:1.5,nome:"cimento"},{rms:1.1,ganho:1.36,nome:"terra"},{rms:.6,ganho:.97,nome:"bloquete"}],Xi=512,fu=.125,Ai=new Float32Array(Xi*Xi);{let r=1234567,e=()=>(r=Math.imul(r^r>>>15,2246822519)+2654435769|0,((r^r>>>13)>>>0)/4294967296);for(let n of[64,32,16,8,4,2]){let i=Xi/n,s=Float32Array.from({length:i*i},()=>e()*2-1),o=Math.sqrt(n*fu);for(let a=0;a<Xi;a++)for(let c=0;c<Xi;c++){let l=c/n,h=a/n,u=l|0,f=h|0,d=l-u,p=h-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=(u+1)%i,g=(f+1)%i;Ai[a*Xi+c]+=o*((s[f*i+u]*(1-d)+s[f*i+x]*d)*(1-p)+(s[g*i+u]*(1-d)+s[g*i+x]*d)*p)}}let t=0;for(let n of Ai)t+=n*n;t=Math.sqrt(t/Ai.length);for(let n=0;n<Ai.length;n++)Ai[n]/=t}function wi(r,e){r/=fu,e/=fu;let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n,o=t&511,a=t+1&511,c=(n&511)*Xi,l=(n+1&511)*Xi;return(Ai[c+o]*(1-i)+Ai[c+a]*i)*(1-s)+(Ai[l+o]*(1-i)+Ai[l+a]*i)*s}var j_=[(r,e)=>wi(r,e),(r,e)=>wi(r,e)*.5+wi(r*3,e*3)*.9,(r,e)=>wi(r,e),(r,e)=>wi(r,e)*(.6+.5*Math.min(2,Math.abs(wi(r*.13+9,e*.13)))),(r,e)=>wi(r,e)*.6+wi(r*4,e*4)*.7],Sr=class{constructor(e,t,n=4){this.lx=e.lx,this.lz=e.lz,this.p=e.passo,[this.nx,this.nz]=e.h.n,this.h=gt(e.h.d,Uint16Array),this.esc=e.esc||200,this.w=e.lx,this.hh=e.lz;let i=this.w*this.hh;this.sd=new Uint8Array(i),this.rm=new Uint8Array(i),this.ob=new Uint8Array(i);for(let a=0;a<i;a++)this.sd[a]=t[a*n],this.rm[a]=t[a*n+1],this.ob[a]=t[a*n+2];this.piso=e.cara?.p?gt(e.cara.p,Uint8Array):null,this.rota=e.rotas.ida.p,this.ajusta(cp[e.avenida?.id??"teresa"]||[]),this.danos=new Map;let s=gt(e.danos,Float32Array);this.listaDanos=[];for(let a=0;a<s.length;a+=6){let c={x:s[a],z:s[a+1],r:s[a+2],prof:s[a+3],ang:s[a+4],tipo:s[a+5]};this.listaDanos.push(c),this.poe(this.danos,c,c.r)}this.solidos=new Map;let o=gt(e.solidos,Int16Array);for(let a=0;a<o.length;a+=2)this.poe(this.solidos,{x:o[a]/20,z:o[a+1]/20,r:.2},.2);for(let[a,c]of e.pilares||[])this.poe(this.solidos,{x:a,z:c,r:.5},.5)}ajusta(e){if(this.aj=new Uint8Array(this.w*this.hh).fill(100),!e.length)return;let t=this.rota,n=new Map;for(let i=0;i<t.length/2;i++){let s=Math.min(e.length-1.001,i/10),o=s|0,a=(e[o]*(1-(s-o))+e[o+1]*(s-o))*100,c=Math.round(t[2*i]/20+this.lx/2),l=Math.round(t[2*i+1]/20+this.lz/2);for(let h=l-9;h<=l+9;h++)for(let u=c-9;u<=c+9;u++){let f=(u-c)**2+(h-l)**2,d=h*this.w+u;f<81&&f<(n.get(d)??1e9)&&u>=0&&h>=0&&u<this.w&&h<this.hh&&(n.set(d,f),this.aj[d]=Math.min(255,a))}}}poe(e,t,n){for(let i=Math.floor((t.x-n)/4);i<=Math.floor((t.x+n)/4);i++)for(let s=Math.floor((t.z-n)/4);s<=Math.floor((t.z+n)/4);s++){let o=i*4096+s;(e.get(o)||e.set(o,[]).get(o)).push(t)}}perto(e,t,n){return e.get(Math.floor(t/4)*4096+Math.floor(n/4))}amostra(e,t,n){let i=t+this.lx/2-.5,s=n+this.lz/2-.5;i=Math.min(Math.max(i,0),this.w-1.001),s=Math.min(Math.max(s,0),this.hh-1.001);let o=i|0,a=s|0,c=i-o,l=s-a,h=a*this.w+o,u=this.w;return(e[h]*(1-c)+e[h+1]*c)*(1-l)+(e[h+u]*(1-c)+e[h+u+1]*c)*l}relevo(e,t){let n=(e+this.lx/2)/this.p,i=(t+this.lz/2)/this.p;n=Math.min(Math.max(n,0),this.nx-1.001),i=Math.min(Math.max(i,0),this.nz-1.001);let s=n|0,o=i|0,a=n-s,c=i-o,l=o*this.nx+s,h=this.h;return((h[l]*(1-a)+h[l+1]*a)*(1-c)+(h[l+this.nx]*(1-a)+h[l+this.nx+1]*a)*c)/this.esc}borda(e,t){return(this.amostra(this.sd,e,t)-128)/16}obstaculo(e,t){return this.amostra(this.ob,e,t)/16}medido(e,t){let n=Math.round(e+this.lx/2-.5),i=Math.round(t+this.lz/2-.5);return n<0||i<0||n>=this.w||i>=this.hh?0:this.rm[i*this.w+n]/100}tipoPiso(e,t){let n=this.piso,i=s=>Math.min(249,Math.max(0,Math.floor(s/2+125)));return n?n[i(t)*250+i(e)]:0}aspereza(e,t,n,i){let s=pu[e];return j_[e](t,n)*Math.max(0,Math.max(i||s.rms,.2)-lp.base)*lp.k*s.ganho}rua(e,t){let n=this.medido(e,t);if(!this.piso)return this.aspereza(0,e,t,n);let i=e/2-.5,s=t/2-.5,o=i-Math.floor(i),a=s-Math.floor(s),c=[this.tipoPiso(e-1,t-1),this.tipoPiso(e+1,t-1),this.tipoPiso(e-1,t+1),this.tipoPiso(e+1,t+1)];if(c[0]===c[1]&&c[0]===c[2]&&c[0]===c[3])return this.aspereza(c[0],e,t,n);let l=[(1-o)*(1-a),o*(1-a),(1-o)*a,o*a];return c.reduce((h,u,f)=>h+l[f]*this.aspereza(u,e,t,n),0)}dano(e,t){let n=0,i=this.perto(this.danos,e,t);if(i)for(let s of i){let o=Math.hypot(e-s.x,t-s.z)/s.r;if(!(o>=1))if(s.tipo===0){let a=Math.min(1,(1-o)/.38);n-=s.prof*a*a*(3-2*a)}else n+=s.prof*Math.min(1,(1-o)/.12)}return n}altura(e,t){let n=this.borda(e,t),i=this.relevo(e,t);return n<.08&&(i+=du*Math.min(1,(.08-n)/.16)),i+(n>0?this.rua(e,t)*this.amostra(this.aj,e,t)/100+this.dano(e,t):wi(e*.7,t*.7)*.012)}};var Ct=.0020833333333333333,Vo=9.81,Z_=[[1,1],[-1,1],[1,-1],[-1,-1]],$_=[[0,1],[0,-1]],mu={nome:"carro",rodas:Z_,massa:1060,roda:34,raio:.313,entreA:1.16,entreB:1.468,meiaBitola:.733,cg:.54,ix:1480,iy:1700,iz:400,ks:22e3,ccomp:1450,cext:2250,curso:.17,batente:16e4,barra:9e3,kt:19e4,ct:320,mu:.95,potencia:6e4,forcaMax:4500,motor:[.5,0],freio:10400,fr:[.31,.19],mao:3600,arrasto:.72,rolagem:.014,esterco:.58,celular:.75,meiaLarg:.82,frente:1.9,tras:-2.15,folga:.45},hp={nome:"moto",rodas:$_,massa:176,roda:11,raio:.31,entreA:.66,entreB:.63,meiaBitola:0,cg:.66,ix:27,iy:20,iz:12,ks:10500,ccomp:300,cext:620,curso:.12,batente:6e4,barra:0,kt:95e3,ct:170,mu:1.15,potencia:8600,forcaMax:820,motor:[0,1],freio:1900,fr:[.62,.38],mao:500,arrasto:.5,rolagem:.016,esterco:.48,celular:.45,meiaLarg:.3,frente:.95,tras:-.95,folga:.3,firme:22,aLat:8,abre:.002},Ht=(r,e,t)=>r<e?e:r>t?t:r,up=(r,e)=>Math.min(r.esterco/(1+(e/11)**2*.9),r.aLat?Math.atan(r.aLat*((r.entreA+r.entreB)/Math.max(1,e*e)+r.abre)):9),Go=class{constructor(e,t=mu){this.t=e,this.C=t,this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.w=[0,0,0],this.rodas=t.rodas.map(([n,i])=>({s:n,e:i,y:0,vy:0,giro:0,carga:0,g:0,slip:0,mola:0})),this.volante=0,this.cmd={gas:0,freio:0,dir:0,mao:0,re:0},this.batida=0,this.choque=0,this.pancada=0,this.deita=0,this.vDeita=0,this.ac=0,this.acS=0,this.empina=0,this.vEmpina=0,this.puxou=0,this.caiu=0,this.M=new Float64Array(9)}poe(e,t,n,i=0){let s=this.C,o=this.rodas.length,a=s.massa*Vo/o/s.ks,c=0;this.q=[0,Math.sin(n/2),0,Math.cos(n/2)],this.matriz();let l=this.M;for(let h of this.rodas){let u=h.e>0?s.entreA:-s.entreB,f=e+l[0]*h.s*s.meiaBitola+l[2]*u,d=t+l[6]*h.s*s.meiaBitola+l[8]*u;h.g=this.t.altura(f,d),h.y=h.g+s.raio-.015,h.vy=0,c+=h.g/o}this.p=[e,c+s.cg,t],this.v=[l[2]*i,0,l[8]*i],this.w=[0,0,0],this.volante=0,this.est=a,this.deita=this.vDeita=this.empina=this.vEmpina=0}matriz(){let[e,t,n,i]=this.q,s=this.M;s[0]=1-2*(t*t+n*n),s[1]=2*(e*t-n*i),s[2]=2*(e*n+t*i),s[3]=2*(e*t+n*i),s[4]=1-2*(e*e+n*n),s[5]=2*(t*n-e*i),s[6]=2*(e*n-t*i),s[7]=2*(t*n+e*i),s[8]=1-2*(e*e+t*t)}get vel(){let e=this.M;return this.v[0]*e[2]+this.v[1]*e[5]+this.v[2]*e[8]}get rumo(){return Math.atan2(this.M[2],this.M[8])}passo(){this.t.nivel?.(this.p[1],this.p[0],this.p[2]);let e=this.C,t=this.rodas.length,n=t===2,i=(e.massa/t+e.roda)*Vo,s=this.t,o=this.cmd,a=this.M;this.matriz();let c=this.vel,l=Math.abs(c),h=o.dir*up(e,l),u=(2.1-Math.min(1.1,l/28))*Ct;this.volante+=Ht(h-this.volante,-u,u);let f=[0,-e.massa*Vo,0],d=[0,0,0],p=e.arrasto*.5*1.2*Math.hypot(...this.v);f[0]-=p*this.v[0],f[2]-=p*this.v[2];let x=(o.re?-1:1)*o.gas*Math.min(e.forcaMax,e.potencia/Math.max(4,l))*(o.re&&c<-8?0:1),g=this.rodas,m=[0,0,0,0];for(let oe=0;oe<t;oe++){let ie=g[oe],z=ie.s*e.meiaBitola,X=ie.e>0?e.entreA:-e.entreB,Q=e.raio-e.cg;ie.rx=a[0]*z+a[1]*Q+a[2]*X,ie.ry=a[3]*z+a[4]*Q+a[5]*X,ie.rz=a[6]*z+a[7]*Q+a[8]*X,ie.x=this.p[0]+ie.rx,ie.z=this.p[2]+ie.rz,m[oe]=ie.mola=ie.y-(this.p[1]+ie.ry)}let _=n?[Ht(g[1].carga/i*3-.3,.05,1),Ht(g[0].carga/i*3-.3,.05,1)]:[1,1],y=n?Math.min(1,Math.abs(this.w[1]*c)/e.aLat):0,v=1-.72*y,[T,E,A]=this.w;this.pancada=0;for(let oe=0;oe<t;oe++){let ie=g[oe],z=this.v[1]+A*ie.rx-T*ie.rz,X=ie.vy-z,Q=e.ks*(ie.mola+this.est)+(X>0?e.ccomp:e.cext)*X+(n?0:e.barra*(ie.mola-m[oe^1])*.5);ie.mola>e.curso*.5&&(Q+=e.batente*(ie.mola-e.curso*.5)),ie.mola<-e.curso&&(Q=Math.min(Q,0)+e.batente*.4*(ie.mola+e.curso));let de=ie.e>0?this.volante:0,ae=Math.cos(de),xe=Math.sin(de),Ue=a[2]*ae+a[0]*xe,D=a[8]*ae+a[6]*xe,Ze=Math.hypot(Ue,D)||1;Ue/=Ze,D/=Ze;let Fe=0;for(let we=-2;we<=2;we++)Fe+=s.altura(ie.x+Ue*we*.05,ie.z+D*we*.05)*(we?we*we>1?.12:.23:.3);let Ie=Ht((Fe-ie.g)/Ct,-4,4);ie.g=Fe;let pe=Fe+e.raio-ie.y,Ve=pe>0?Math.max(0,e.kt*pe+e.ct*(Ie-ie.vy)):0;ie.carga=Ve,ie.vy+=(Ve-Q-e.roda*Vo)/e.roda*Ct,ie.y+=ie.vy*Ct,Math.abs(Ve-i)*2800/i>this.pancada&&(this.pancada=Math.abs(Ve-i)*2800/i);let be=this.v[0]+E*ie.rz-A*ie.ry,ze=this.v[2]+T*ie.ry-E*ie.rx,tt=be*Ue+ze*D,ut=be*D-ze*Ue,C=s.borda(ie.x,ie.z)<-2.4?.62:1,b=e.mu*C,k=b*Ve,ee=Math.atan2(ut,Math.abs(tt)+.6),ne=-k*Math.sin(1.45*Math.atan(9.5*ee));if(Math.abs(tt)<2){let we=Ht(-ut*i*1.4,-k,k),Ae=Math.abs(tt)/2;ne=we*(1-Ae)+ne*Ae}let Z=x*_[1]*e.motor[ie.e>0?0:1],ye=o.freio*_[0]*v*e.freio*e.fr[ie.e>0?0:1]+(o.mao&&ie.e<0?e.mao:0)+e.rolagem*Ve*(C<1?4:1);if(Z-=Ht(tt*i*.6,-ye,ye),n&&ie.e>0&&this.empina>.12&&(ne*=.3,Z=0),n&&!o.mao){let we=Math.sqrt(Math.max(k*k*.97-ne*ne,(k*.12)**2));Z=Ht(Z,-we,we)}Z=Ht(Z,-k*.98,k*.98);let ce=Math.hypot(Z,ne),ge=ce>k&&ce>0?k/ce:1;Z*=ge,ne*=ge,ie.slip=Math.abs(ut)*Math.min(1,Ve/i*2)+(ge<.9?.8:0);let Ce=Z*Ue+ne*D,le=Z*D-ne*Ue,_e=ie.ry-e.raio*.72;f[0]+=Ce,f[1]+=Q,f[2]+=le,d[0]+=_e*le-ie.rz*Q,d[1]+=ie.rz*Ce-ie.rx*le,d[2]+=ie.rx*Q-_e*Ce,ie.giro+=tt/e.raio*Ct,ie.vl=tt}let I=Ct/e.massa,M=f[1]/e.massa;this.v[0]+=f[0]*I,this.v[1]+=f[1]*I,this.v[2]+=f[2]*I;let S=(oe,ie)=>a[ie]*oe[0]+a[3+ie]*oe[1]+a[6+ie]*oe[2],P=[e.ix,e.iy,e.iz],R=[0,1,2].map(oe=>S(d,oe)/P[oe]);if(n&&(R[2]=-90*a[3]-16*S(this.w,2)),e.firme&&!o.mao&&l>1.5&&g.some(oe=>oe.carga>0)){let oe=this.v[0]*a[0]+this.v[2]*a[6],ie=Ht(c*Math.tan(this.volante)/(e.entreA+e.entreB),-e.aLat/l,e.aLat/l)+Ht(Math.atan2(oe,l),-.6,.6)*4;R[1]+=Ht((ie-this.w[1])*e.firme,-40,40)}let L=[0,1,2].map(oe=>S(this.w,oe)*(1-(oe===1?.15:.05)*Ct)+R[oe]*Ct);if(this.w=[0,1,2].map(oe=>a[oe*3]*L[0]+a[oe*3+1]*L[1]+a[oe*3+2]*L[2]),this.ac=M-R[0]*e.celular,this.acS+=(this.ac-this.acS)*Ct*30,n){let oe=Ht(-Math.atan(c*this.w[1]/Vo),-.8,.8);this.vDeita+=((oe-this.deita)*38-this.vDeita*10.5)*Ct,this.deita+=this.vDeita*Ct}n&&this.empinar(o,c);for(let oe=0;oe<3;oe++)this.p[oe]+=this.v[oe]*Ct;let[O,B,Y,W]=this.q,[V,q,te]=this.w,re=Ct/2,j=[O+re*(V*W+q*Y-te*B),B+re*(q*W+te*O-V*Y),Y+re*(te*W+V*B-q*O),W-re*(V*O+q*B+te*Y)],Oe=Math.hypot(...j);this.q=j.map(oe=>oe/Oe),this.colide()}empinar(e,t){let n=this.empina,i=t>2?e.gas*Ht(1.4-t/20,.35,1):0;if(e.empina&&!this.puxou&&n<.05&&e.gas>.3&&t>2.2&&t<20&&(this.vEmpina=1.6),this.puxou=e.empina?1:0,n<=0&&this.vEmpina<=0)return;let s=9.5*i*(1-.3*n)+(e.empina&&n<.35?3:0),o=9*Math.sin(1-n)+4.5*(1-e.gas)+14*e.freio;if(this.vEmpina+=(s-o-7*this.vEmpina)*Ct,this.empina=n+this.vEmpina*Ct,this.empina<=0&&(this.vEmpina<-1.5&&(this.batida=Math.max(this.batida,(-this.vEmpina-1.5)*1.5),this.choque=Math.max(this.choque,-this.vEmpina)),this.empina=this.vEmpina=0),this.empina>1.22){this.empina=this.vEmpina=0,this.caiu=1;for(let a=0;a<3;a++)this.v[a]*=.25}}empurra(e,t,n,i,s){let o=this.M,a=this.C,c=[t*s,n*i-e*s,-t*i],l=f=>o[f]*c[0]+o[3+f]*c[1]+o[6+f]*c[2],h=this.rodas.length===2,u=[Ht(l(0)/a.ix*(h?.12:.55),-1.5,1.5),0,Ht(l(2)/a.iz*(h?.1:.4),-1.2,1.2)];for(let f=0;f<3;f++)this.w[f]+=o[f*3]*u[0]+o[f*3+1]*u[1]+o[f*3+2]*u[2]}colide(){let e=this.t,t=this.M,n=this.C,i=n.meiaLarg,s=n.frente-.1,o=n.tras+.1;if(!(e.obstaculo(this.p[0],this.p[2])>4&&!e.perto(e.solidos,this.p[0]+t[2]*1.8,this.p[2]+t[8]*1.8)&&!e.perto(e.solidos,this.p[0],this.p[2])&&!e.perto(e.solidos,this.p[0]-t[2]*1.8,this.p[2]-t[8]*1.8)))for(let[a,c]of[[i,s],[-i,s],[i,0],[-i,0],[i,o],[-i,o],[0,s+.1],[0,o-.1]]){let l=this.p[0]+t[0]*a+t[2]*c,h=this.p[2]+t[6]*a+t[8]*c,u=0,f=0,d=0,p=e.obstaculo(l,h);p<n.folga&&(u=e.obstaculo(l+.6,h)-e.obstaculo(l-.6,h),f=e.obstaculo(l,h+.6)-e.obstaculo(l,h-.6),d=n.folga-p);let x=e.perto(e.solidos,l,h);if(x)for(let B of x){let Y=l-B.x,W=h-B.z,V=Math.hypot(Y,W);V<B.r+.16&&B.r+.16-V>d&&(u=Y,f=W,d=B.r+.16-V)}let g=Math.hypot(u,f);if(d<=0||g<1e-4)continue;u/=g,f/=g,this.p[0]+=u*d*.5,this.p[2]+=f*d*.5;let m=l-this.p[0],_=h-this.p[2],y=this.v[0]+this.w[1]*_,v=this.v[2]-this.w[1]*m,T=y*u+v*f;if(T>=0)continue;let E=n.iy*(this.rodas.length===2?3:1),A=.12+.18*Ht(1-(-T-3)/12,0,1),I=_*u-m*f,M=-(1+A)*T/(1/n.massa+I*I/E);this.v[0]+=u*M/n.massa,this.v[2]+=f*M/n.massa;let S=-f,P=u,R=y*S+v*P,L=_*S-m*P,O=Ht(-R/(1/n.massa+L*L/E),-M*.45,M*.45);this.v[0]+=S*O/n.massa,this.v[2]+=P*O/n.massa,this.w[1]+=(I*M+L*O)/E,this.empurra(m,.45-n.cg,_,u*M+S*O,f*M+P*O),this.batida=Math.max(this.batida,-T),this.choque=Math.max(this.choque,-T)}}},sl=class{constructor(){this.g=0,this.zera(),this.trechos=[],this.vivo=0,this.trecho=0}limpa(){this.zera(),this.vivo=this.trecho=0}zera(){this.m=0,this.s=0,this.n=0,this.pico=0}amostra(e,t,n){this.g+=(e-this.g)*n/(1+n);let i=e-this.g;if(this.vivo+=(i*i-this.vivo)*Math.min(1,n/.9),this.trecho+=(i*i-this.trecho)*Math.min(1,n*Math.max(t,4)/30),t*3.6<15)return this.zera(),null;if(this.m+=t*n,this.s+=i*i,this.n++,this.pico=Math.max(this.pico,Math.abs(i)),this.m<50)return null;let s={rms:Math.sqrt(this.s/this.n),pico:this.pico};return this.zera(),s}},Tr=class{constructor(e,t=0){this.pts=Float32Array.from(e,n=>n/20),this.i=0,this.desvio=t}acha(e,t){let n=1e9;for(let i=0;i<this.pts.length;i+=2){let s=Math.hypot(this.pts[i]-e,this.pts[i+1]-t);s<n&&(n=s,this.i=i/2)}return n}ponto(e){let t=this.pts.length/2,n=Math.min(t-2,Math.max(0,Math.floor(e))),i=e-n,s=this.pts,o=s[2*n+2]-s[2*n],a=s[2*n+3]-s[2*n+1],c=Math.hypot(o,a)||1;return[s[2*n]+o*i+a/c*this.desvio,s[2*n+1]+a*i-o/c*this.desvio,Math.atan2(o,a)]}comando(e,t){let n=this.pts.length/2;for(;this.i<n-2&&Math.hypot(this.pts[2*this.i+2]-e.p[0],this.pts[2*this.i+3]-e.p[2])<Math.hypot(this.pts[2*this.i]-e.p[0],this.pts[2*this.i+1]-e.p[2]);)this.i++;let i=Math.max(2,e.vel),[s,o]=this.ponto(this.i+(4+i*.62)/2),c=Math.atan2(s-e.p[0],o-e.p[2])-e.rumo;c=Math.atan2(Math.sin(c),Math.cos(c));let l=Math.hypot(s-e.p[0],o-e.p[2]),h=Math.atan2(2*(e.C.entreA+e.C.entreB)*Math.sin(c),l),u=up(e.C,i),f=0;for(let x=6;x<26;x+=4){let g=this.ponto(this.i+x)[2],m=this.ponto(this.i+x+4)[2];f=Math.max(f,Math.abs(Math.atan2(Math.sin(m-g),Math.cos(m-g)))/8)}let d=Math.min(t/3.6,Math.sqrt(2.6/Math.max(f,.002))),p=d-i;return{dir:Ht(h/u,-1,1),gas:Ht(p*.45+.12,0,1),freio:Ht(-p*.25-.1,0,1),mao:0,re:0}}};function ws(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new rt,l=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=fp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=fp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function fp(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new yt(o,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function gu(r,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===gr||e===Lo){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===gr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var rl=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(e);o=Si.resolveURL(l,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new hr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===xp){try{o[ht.KHR_BINARY_GLTF]=new Bu(e)}catch(u){i&&i(u);return}s=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:o[u]=new Mu;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[u]=new zu(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[u]=new ku;break;case ht.KHR_MESH_QUANTIZATION:o[u]=new Hu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function K_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ms(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new So(h),l.distance=u;break;case"spot":l=new bo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Mu=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let i=[];e.color=new Le(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Rt))}return Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Su=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},wu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],nn),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Nu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Uu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Fu=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Ou=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let x=new We,g=new U,m=new $t,_=new U(1,1,1),y=new Yn(p.geometry,p.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,m,_));for(let v in c)if(v==="_COLOR_0"){let T=c[v];y.instanceColor=new Xn(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);Dt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},xp="glTF",Wo=12,dp={JSON:1313821514,BIN:5130562},Bu=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wo,s=new DataView(e,Wo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===dp.JSON){let l=new Uint8Array(e,Wo+o,a);this.content=n.decode(l)}else if(c===dp.BIN){let l=Wo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Gu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Gu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Er[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(d)},a,l,nn,f)})})}},ku=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hu=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},ol=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,x=p-l,g=-2*d+3*f,m=d-f,_=1-g,y=m-f+u;for(let v=0;v!==a;v++){let T=o[x+v+a],E=o[x+v+c]*h,A=o[p+v+a],I=o[p+v]*h;s[v]=_*T+y*E+g*A+m*I}return s}},J_=new $t,Vu=class extends ol{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return J_.fromArray(s).normalize().toArray(s),s}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pp={9728:zt,9729:Nt,9984:hc,9985:pr,9986:ys,9987:In},mp={33071:Kn,33648:Ks,10497:Zt},xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:cs,STEP:as},vu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),r.DefaultMaterial}function As(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t1(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function n1(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i1(r){let e,t=r.extensions&&r.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_u(t.attributes):e=r.indices+":"+_u(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+_u(r.targets[n]);return e}function _u(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Wu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var r1=new We,qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new yo(this.options.manager):this.textureLoader=new Hi(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return As(s,a,i),ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Si.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=xu[i.type],a=Er[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new yt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=xu[i.type],l=Er[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(_);y||(x=new l(a,m*d,i.count*d/h),y=new ir(x,d/h),t.cache.add(_,y)),g=new sr(y,c,f%d/h,p)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),g=new yt(x,c,p);if(i.sparse!==void 0){let m=xu.SCALAR,_=Er[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new _(o[1],y,i.sparse.count*m),E=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,I=T.length;A<I;A++){let M=T[A];if(g.setX(M,E[A*c]),c>=2&&g.setY(M,E[A*c+1]),c>=3&&g.setZ(M,E[A*c+2]),c>=4&&g.setW(M,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=pp[f.magFilter]||Nt,h.minFilter=pp[f.minFilter]||In,h.wrapS=mp[f.wrapS]||Zt,h.wrapT=mp[f.wrapT]||Zt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Ut(x);g.needsUpdate=!0,f(g)}),t.load(Si.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ci(u,o),u.userData.mimeType=o.mimeType||s1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ar,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new zi,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Lt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let u=i[ht.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=wt);let h=s.alphaMode||vu.OPAQUE;if(h===vu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Re(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Kt){let u=s.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],nn)}return s.emissiveTexture!==void 0&&o!==Kt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Rt)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),ci(u,s),t.associations.set(u,{materials:e}),s.extensions&&As(i,u,s),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return gp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=i1(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=gp(new rt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?e1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,_=l[d];if(g.mode===Fn.TRIANGLES||g.mode===Fn.TRIANGLE_STRIP||g.mode===Fn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new so(x,_):new Qe(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Fn.TRIANGLE_STRIP?m.geometry=gu(m.geometry,Lo):g.mode===Fn.TRIANGLE_FAN&&(m.geometry=gu(m.geometry,gr));else if(g.mode===Fn.LINES)m=new fs(x,_);else if(g.mode===Fn.LINE_STRIP)m=new us(x,_);else if(g.mode===Fn.LINE_LOOP)m=new oo(x,_);else if(g.mode===Fn.POINTS)m=new ao(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&n1(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),ci(m,s),g.extensions&&As(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&As(i,u[0],s),u[0];let f=new dt;s.extensions&&As(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Gh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new We;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ro(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],x=d.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,v=f.length;y<v;y++){let T=f[y],E=d[y],A=p[y],I=x[y],M=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,E,A,I,M);if(S)for(let P=0;P<S.length;P++)m.push(S[P])}let _=new _o(s,void 0,m);return ci(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,r1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new rr:l.length>1?h=new dt:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),ci(h,s),s.extensions&&As(n,h,s),s.matrix!==void 0){let u=new We;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new dt;n.name&&(s.name=i.createUniqueName(n.name)),ci(s,n),n.extensions&&As(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof dn||f instanceof Ut)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];Yi[s.path]===Yi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Yi[s.path]){case Yi.weights:l=ei;break;case Yi.rotation:l=ti;break;case Yi.translation:case Yi.scale:l=ni;break;default:n.itemSize===1?l=ei:l=ni;break}let h=i.interpolation!==void 0?Q_[i.interpolation]:cs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let p=new l(c[f]+"."+Yi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wu(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?Vu:ol;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function o1(r,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=Wu(Er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new U,c=new U;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Wu(Er[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Wt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function gp(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Gu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ot.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),ci(r,e),o1(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?t1(r,e.targets,t):r})}var wr=U,Ri=(r,e,t)=>Math.min(t,Math.max(e,r)),{PI:Xu}=Math,al={prata:[11844029,.45],branco:[15921902,0],laranja:[16734730,.1],vermelho:[10686226,.1],preto:[1382170,.3]},Ar={carro:{fisica:mu,arquivo:"carro.json",dz:-.154,olho:[.37,1.17,-.05],capo:[0,1.13,.95],fone:{p:[.02,1.04,.62],r:[-.18,Xu+.22,0]},dist:5.6,alt:1.75,mira:.95,incl:-.07},moto:{fisica:hp,arquivo:"moto.json",dz:.015,olho:[0,1.5,-.2],capo:[0,1.12,.62],fone:{p:[0,1.15,.33],r:[-.75,Xu,0]},dist:4.1,alt:1.75,mira:1,incl:-.3}};function a1(r){let e=document.createElement("canvas");e.width=400,e.height=r?340:130;let t=e.getContext("2d");t.fillStyle="#f4f4f1",t.fillRect(0,0,400,e.height),t.fillStyle="#12398f",t.fillRect(0,0,400,r?60:30),t.fillStyle="#fff",t.textAlign="center",t.font=`700 ${r?40:22}px Overpass, sans-serif`,t.fillText("BH",200,r?45:23),t.fillStyle="#14161a",t.font=`900 ${r?130:92}px Overpass, sans-serif`,r?(t.fillText("TRE",200,185),t.fillText("MOR",200,310)):t.fillText("TREMOR",200,114),t.lineWidth=5,t.strokeStyle="#14161a",t.strokeRect(3,3,394,e.height-6);let n=new vi(e);return n.flipY=!1,n.colorSpace=Rt,n.anisotropy=8,n}function c1(r,e){let t=r.clone();return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCor; uniform float uMetal;`).replace("#include <map_fragment>",`#include <map_fragment>
float tinta=1.-smoothstep(.15,.9,diffuseColor.a); diffuseColor.rgb*=mix(vec3(1.),uCor*1.25,tinta); diffuseColor.a=1.;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor*.55,.16,.42),tinta);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,uMetal,tinta);`)},t.customProgramCacheKey=()=>"lataria",t}var Rs=new wr(0,.87,-.24),l1=new wr(0,1.36,-.17);function h1(r,e){let t=r.position,n=r.scale.x,i=l=>`vec3(${((l.x-t.x)/n).toFixed(4)},${((l.y-t.y)/n).toFixed(4)},${((l.z-t.z)/n).toFixed(4)})`,s=l=>l.toFixed(4),o=`uniform vec3 uGiro; uniform float uDesce;
float pesoCorpo(vec3 p){ float y=${s(t.y)}+p.y*${s(n)}, z=${s(t.z)}+p.z*${s(n)}; return smoothstep(${s(Rs.y-.04)},${s(Rs.y+.32)},y)*(1.-.85*smoothstep(-.03,.07,z)*step(.9,y)); }
vec3 giraCorpo(vec3 q,float w){ float a=uGiro.z*w,c=cos(a),s=sin(a); q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c); a=uGiro.x*w; c=cos(a); s=sin(a); q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c); return q; }
vec3 dobraCorpo(vec3 p){ float w=pesoCorpo(p); return giraCorpo(p-${i(Rs)},w)+${i(Rs)}-vec3(0.,uDesce*w,0.); }`,a=(l,h,u)=>(l.onBeforeCompile=f=>{Object.assign(f.uniforms,e),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
`+o).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=dobraCorpo(transformed);`),u&&(f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=giraCorpo(objectNormal,pesoCorpo(position));`))},l.customProgramCacheKey=()=>h,l),c=a(new lr({depthPacking:qc}),"piloto-sombra",!1);r.traverse(l=>{l.isMesh&&(l.material=a(l.material.clone(),"piloto",!0),l.customDepthMaterial=c)})}var u1=`varying vec3 vCa; varying vec3 vCaN;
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
  return cor; }`;function f1(){let r=new Jt({side:wt,color:16777215,roughness:.3,clearcoat:1,clearcoatRoughness:.05});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCa; varying vec3 vCaN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCa=position; vCaN=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+u1).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=pow(pintaCasco(vCa,normalize(vCaN)),vec3(2.2));`)},r.customProgramCacheKey=()=>"casco-flores",r}function d1(){let r=new Lt({color:12158051,roughness:.7}),e=(t,n,i,s,o=1,a=1,c=1)=>{let l=new Qe(t,r);return l.position.set(n,i,s),l.scale.set(o,a,c),l.castShadow=!0,l.userData.cabeca=!0,l};return[e(new mo(.088,20,14),0,1.505,-.095,1,1.15,1.08),e(new Sn(.05,.056,.17,14),0,1.4,-.13)]}function p1(){let r=new Jt({color:1448737,roughness:.04,clearcoat:1,transparent:!0,opacity:.72,depthWrite:!1});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVi=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vVi;`).replace("#include <opaque_fragment>",`float borda=max(max(smoothstep(.33,.37,vVi.y),1.-smoothstep(-.52,-.48,vVi.y)),1.-smoothstep(.06,.14,vVi.z));
outgoingLight=mix(outgoingLight,vec3(.012),borda); diffuseColor.a=mix(diffuseColor.a,1.,borda);
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"viseira-fume",r}async function vp(r,e,t){let n=Ar[r],i=n.fisica,s=r==="moto",o=(await new rl().parseAsync(gt(JSON.parse(e).dados,Uint8Array).buffer,"")).scene,a=new dt,c=new dt,l=new dt,h=new dt;h.position.set(0,-i.cg,-i.entreB),c.position.set(0,0,i.entreB),l.position.z=n.dz,c.add(l),h.add(c),a.add(h),l.add(o),a.updateMatrixWorld(!0);let u=q=>o.getObjectByName(q),f=q=>new Gt().setFromObject(q).getCenter(new wr),d={uCor:{value:new Le},uMetal:{value:0}},p=new Map,x=new Jt({color:791059,transparent:!0,opacity:.3,roughness:.04,envMapIntensity:1.1,depthWrite:!1}),g=p1(),m=f1(),_=new Lt({map:a1(s),roughness:.5});o.traverse(q=>{if(!q.isMesh)return;let te=q.material,re=te.name;q.castShadow=q.receiveShadow=!0,p.has(te)||p.set(te,/^(Kuzov1|material)$/.test(re)?c1(te,d):/glass/i.test(re)?x:re==="helmet"?m:re==="Material.002"?g:/^Placa/.test(re)?_:te),q.material=p.get(te),q.material===x&&(q.castShadow=!1,q.renderOrder=4)});let y=new wr(0,Math.cos(.45),-Math.sin(.45)),v=new dt;s&&(v.position.set(0,.856,.311),l.add(v),v.updateMatrixWorld(!0),v.attach(u("Garfo")));let T=(s?["RodaF","RodaT"]:["RodaFE","RodaFD","RodaTE","RodaTD"]).map((q,te)=>{let re=u(q),j=f(re),Oe=new dt,oe=new dt,ie=s&&te===0?v:l;return l.worldToLocal(j),ie===v&&j.sub(v.position),Oe.position.copy(j),Oe.add(oe),ie.add(Oe),a.updateMatrixWorld(!0),oe.attach(re),{vira:Oe,giro:oe,y:j.y,r:i.raio}}),E=u("Volante"),A=new dt,I=new wr(0,.41,-.91).normalize();E&&(A.position.copy(l.worldToLocal(f(E))),l.add(A),a.updateMatrixWorld(!0),A.attach(E));let M=new dt;M.add(new Qe(new pn(.165,.082,.009),new Lt({color:789775,roughness:.3})));let S=new Qe(new Qn(.155,.074),new Kt({map:t,toneMapped:!1}));S.position.z=.0055,M.add(S),M.position.set(...n.fone.p),M.rotation.set(...n.fone.r,"YXZ"),s?(M.position.sub(v.position),v.add(M)):l.add(M);let P=new Kt({color:16717064,transparent:!0,opacity:0,blending:gs,depthWrite:!1});for(let[q,te,re,j,Oe]of s?[[0,.83,-1.005,.13,.05]]:[[.66,.88,-1.93,.1,.28],[-.66,.88,-1.93,.1,.28]]){let oe=new Qe(new Qn(j,Oe),P);oe.position.set(q,te,re),oe.rotation.y=Xu+(q>0?-.35:q<0?.35:0),l.add(oe)}let R=u("Piloto"),L=u("Capacete"),O={uGiro:{value:new wr},uDesce:{value:0}},B=new dt,Y=new dt,W={p:0,pv:0,r:0,rv:0,d:0,dv:0,v:0,aL:0};if(s&&R&&L){h1(R,O),B.position.copy(Rs),o.add(B),Y.position.copy(l1).sub(Rs),B.add(Y);for(let q of d1())o.add(q);a.updateMatrixWorld(!0),Y.attach(L);for(let q of o.children.filter(te=>te.userData.cabeca))Y.attach(q)}let V=(q,te)=>{let re=Math.min(.05,te||0);if(!re)return;let j=q.vel;if(W.aL+=(Ri((j-W.v)/re,-12,12)-W.aL)*Math.min(1,re*6),W.v=j,q.choque>.5){let X=Math.min(q.choque,12);W.pv+=X*.35,W.dv+=X*.05}q.choque=0;let Oe=Ri((Math.abs(j)-4)/9,0,1),oe=q.deita*(-.35+.5*Oe),ie=Ri(-W.aL*.03,-.14,.28)+.05*Oe+q.empina*.45,z=Ri(q.acS,-15,15);for(let X=0;X<2;X++){let Q=re/2;W.pv+=((ie-W.p)*45-W.pv*8+z*.3)*Q,W.p=Ri(W.p+W.pv*Q,-.25,.5),W.rv+=((oe-W.r)*35-W.rv*7)*Q,W.r=Ri(W.r+W.rv*Q,-.35,.35),W.dv+=(-W.d*110-W.dv*11+z*.5)*Q,W.d=Ri(W.d+W.dv*Q,-.04,.06)}O.uGiro.value.set(W.p,0,W.r),O.uDesce.value=W.d/R.scale.x,B.rotation.set(W.p,0,W.r),B.position.y=Rs.y-W.d,Y.rotation.set(-W.p*.65,0,-(q.deita+W.r)*.45)};return{tipo:r,T:n,C:i,corpo:a,casca:l,deita:c,garfo:v,cor(q){let[te,re]=al[q]||al.prata;d.uCor.value.set(te),d.uMetal.value=re},quadro(q,te,re){q.rodas.forEach((j,Oe)=>{let oe=T[Oe];oe.vira.position.y=oe.y+Ri(j.mola,-.1,.08),s||(oe.vira.rotation.y=j.e>0?q.volante:0),oe.giro.rotation.x=j.giro}),A.quaternion.setFromAxisAngle(I,-q.volante*5),s&&(v.quaternion.setFromAxisAngle(y,Ri(q.volante*.8,-.3,.3)),c.rotation.z=q.deita,h.rotation.x=-q.empina,R&&V(q,re),L.visible=te==="fora",R&&(R.visible=te!=="capo")),P.opacity=q.cmd.freio>.05||q.cmd.mao?.85:0},olho(q,te,re=0){let j=q==="dentro"?n.olho:n.capo;return te.set(j[0],j[1]+re,j[2]+n.dz),c.localToWorld(te)}}}var m1=5;var _p={1:[[.46,.2,.11],[.52,.25,.15],[.42,.2,.13]],2:[[.47,.49,.47],[.29,.37,.46],[.58,.54,.44],[.49,.18,.09]],3:[[.71,.68,.57],[.79,.64,.35],[.72,.47,.24],[.39,.55,.58],[.51,.61,.42],[.75,.5,.38],[.74,.74,.71],[.66,.25,.13]],4:[[.71,.63,.47],[.66,.52,.33],[.7,.68,.63],[.58,.39,.25],[.56,.59,.52],[.7,.56,.43]],5:[[.73,.71,.65],[.66,.59,.45],[.54,.35,.21],[.7,.63,.52],[.4,.31,.26],[.57,.6,.63],[.76,.72,.62],[.48,.25,.15]],6:[[.58,.53,.43],[.49,.45,.39],[.66,.59,.43],[.44,.37,.29],[.53,.53,.53],[.68,.65,.58],[.46,.4,.26]],7:[[.16,.23,.31],[.13,.22,.22],[.27,.2,.13]],8:[[.69,.65,.55],[.8,.58,.2],[.39,.52,.59],[.72,.42,.25],[.74,.74,.71],[.52,.59,.39],[.7,.29,.18],[.55,.51,.48]],9:[[.75,.68,.51],[.7,.7,.66],[.67,.5,.26],[.66,.56,.46]]},bp=(r,e)=>_p[r][e*_p[r].length|0],g1=r=>{let e=Math.floor((r-.5)/3);return[e,(r-e*3)/2]},cl=r=>r-Math.floor(r),x1=(r,e)=>{let t=cl(r*123.34),n=cl(e*456.21),i=t*(t+45.32)+n*(n+45.32);return cl((t+i)*(n+i))},v1=r=>cl(r*7),_1=(r,e)=>Math.min(r,e-1-r)%2===(e>2?1:0),y1=r=>Math.floor(v1(r)*3.99),Sp={arco:.88/7,cobogo:.975/7},Tp=`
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
  }`,ll=class{constructor(){this.p=[],this.n=[],this.c=[]}por(e,t,n,i,s,o,a){let c=(h,u,f)=>[e[0]+t[0]*i*h+n[0]*o*f,e[1]+s*u,e[2]+t[1]*i*h+n[1]*o*f],l=(h,u,f,d,p)=>{for(let x of[h,u,f,h,f,d])this.p.push(...x),this.n.push(...p),this.c.push(...a)};l(c(0,0,1),c(1,0,1),c(1,1,1),c(0,1,1),[n[0],0,n[1]]),l(c(0,1,0),c(0,1,1),c(1,1,1),c(1,1,0),[0,1,0]),l(c(0,0,0),c(1,0,0),c(1,0,1),c(0,0,1),[0,-1,0]),l(c(0,0,0),c(0,0,1),c(0,1,1),c(0,1,0),[-t[0],0,-t[1]]),l(c(1,0,0),c(1,1,0),c(1,1,1),c(1,0,1),[t[0],0,t[1]])}malha(e){let t=new rt;for(let[i,s]of[["position",this.p],["normal",this.n],["color",this.c]])t.setAttribute(i,new Je(s,3));t.computeBoundingSphere();let n=new Qe(t,e);return n.boundingSphere=t.boundingSphere,n.matrixAutoUpdate=!1,n}},M1="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&.'- ",Yu=null;function yp(){if(Yu)return Yu;let r=document.createElement("canvas"),e=8,t=96;r.width=r.height=e*t;let n=r.getContext("2d"),i={};n.font='800 78px Overpass, "Arial Black", Arial, sans-serif',n.fillStyle="#fff",n.textBaseline="alphabetic",[...M1].forEach((o,a)=>{let c=n.measureText(o).width;n.save(),n.beginPath(),n.rect(a%e*t,(a/e|0)*t,t,t),n.clip(),n.fillText(o,a%e*t+6,(a/e|0)*t+76),n.restore(),i[o]=[a%e/e,1-((a/e|0)+1)/e,Math.min(1,(c+8)/t)]});let s=new vi(r);return s.anisotropy=4,Yu={t:s,L:i,q:1/e}}var Mp=[[[.86,.1,.08],[1,1,1]],[[.96,.78,.1],[.62,.04,.04]],[[.06,.2,.52],[1,1,1]],[[.95,.95,.93],[.12,.12,.14]],[[.06,.38,.2],[1,1,1]],[[.1,.1,.11],[.96,.84,.5]],[[.95,.95,.93],[.72,.08,.1]],[[.86,.36,.06],[1,1,1]],[[.36,.1,.34],[1,1,1]],[[.12,.46,.56],[1,1,1]]],b1=(r,e)=>Mp[/DROG|FARMA/.test(r)?6:/LANCH|PASTEL|REST|BAR |PIZZ|ACOUG/.test(r)?e<.5?0:1:/OTICA|BANCO|LOTER/.test(r)?2:e*Mp.length|0],hl=class{constructor(e,t){this.T=gt(e.t,Uint8Array),this.leve=t,this.porPredio=new Map;for(let n of e.l){let i=n[0]*1e3+n[1];(this.porPredio.get(i)||this.porPredio.set(i,[]).get(i)).push(n)}this.K=new Map,this.fixo=new ll}tipo(e){return this.T[e]&15}loja(e){return this.T[e]>>4&1}bloco(e,t){let n=Math.floor(e/125)+"_"+Math.floor(t/125);return this.K.get(n)||this.K.set(n,{fixo:this.fixo,fino:new ll,lp:[],lu:[],lc:[]}).get(n)}parede(e,t,n,i,s,o,a,c,l,h=this.tipo(e),u){let f=Math.hypot(i[0]-n[0],i[1]-n[1]),d=[(i[0]-n[0])/f,(i[1]-n[1])/f],p=[-d[1],d[0]],[x,g]=g1(f);if(x<1)return;let m=this.bloco((n[0]+i[0])/2,(n[1]+i[1])/2),_=(v,T,E=0)=>[n[0]+d[0]*v+p[0]*E,T,n[1]+d[1]*v+p[1]*E],y=[.6,.58,.54];if(this.loja(e)&&l>1.6&&h!==7&&o-s>3.6&&m.fixo.por(_(0,s+3.55),d,p,f,.22,Math.min(1.5,l-.5),h>6?c.map(v=>v*.8):y),h===m1&&x>1&&!this.leve){let v=y1(a),T=Math.floor((o-s+.75)/3),E=v===0?[.34,.46,.48]:v===2?[.16,.16,.17]:c.map(I=>Math.min(1,I*1.06)),A=Math.min(1.15,Math.max(.5,l-.3));for(let I=0;I<x;I++)if(_1(I,x))for(let M=1;M<T;M++){let S=g+I*3+.08,P=s+M*3;m.fino.por(_(S,P-.06),d,p,2.84,.14,A,y),m.fino.por(_(S,P+(v===2?.98:.08),A-.06),d,p,2.84,v===2?.06:1,.06,E);for(let R of[0,2.78])m.fino.por(_(S+R,P+.08),d,p,.06,1,A,E)}}u&&f>25&&this.placa(m,_,d,p,f/2,s+8,u,a,4);for(let[,,v,T]of this.porPredio.get(e*1e3+t)||[])this.placa(m,_,d,p,v/10,s,T,a)}placa(e,t,n,i,s,o,a,c,l=1,h){let u=x1(c*31+s,a.length+a.charCodeAt(0)),[f,d]=h||b1(a,u),{L:p,q:x}=yp();f&&e.fino.por(t(s-1.42*l,o+3.05-.39*l),n,i,2.84*l,.78*l,.14,f);let g=[...a].reduce((v,T)=>v+(p[T]||p[" "])[2],0),m=Math.min(.66,2.64/g)*l,_=s-g*m/2,y=o+3.05-m*.5;for(let v of a){let T=p[v]||p[" "];if(v!==" "){let E=t(_,y,.155),A=t(_+T[2]*m,y,.155),I=[T[0],T[0]+T[2]*x],M=[T[1],T[1]+x];for(let[S,P,R,L]of[[E,0,I[0],M[0]],[A,0,I[1],M[0]],[A,m,I[1],M[1]],[E,0,I[0],M[0]],[A,m,I[1],M[1]],[E,m,I[0],M[1]]])e.lp.push(S[0],S[1]+P,S[2]),e.lu.push(R,L),e.lc.push(...d);e.ln=e.ln||[];for(let S=0;S<6;S++)e.ln.push(i[0],0,i[1])}_+=T[2]*m}}topo(e,t,n,i,s,o,a){let c=0,l=[1,0];for(let g=0;g<t.length;g++){let m=t[g],_=t[(g+1)%t.length],y=Math.hypot(_[0]-m[0],_[1]-m[1]);y>c&&(c=y,l=[(_[0]-m[0])/y,(_[1]-m[1])/y])}let h=Math.min(7,c*.4),u=Math.min(4.5,c*.28),f=[-l[1],l[0]],d=this.bloco(n,i).fixo,p=a.map(g=>g*.92),x=(g,m,_)=>[n-l[0]*g/2-f[0]*m/2,_,i-l[1]*g/2-f[1]*m/2];d.por(x(h,u,s),l,f,h,2.8+o*1.6,u,p),o>.35&&d.por(x(h*.55,u*.8,s+2.8+o*1.6),l,f,h*.55,1.9,u*.8,p)}monta(e){let t=new Lt({vertexColors:!0,roughness:.8}),n=new Lt({vertexColors:!0,roughness:.6,alphaMap:yp().t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});if(this.fixo.p.length){let i=this.fixo.malha(t);i.castShadow=i.receiveShadow=!0,e.cena.add(i)}for(let i of this.K.values()){if(i.fino.p.length){let s=i.fino.malha(t);s.castShadow=!this.leve,s.receiveShadow=!0,e.longe(s,110),e.cena.add(s)}if(i.lp.length){let s=new rt;s.setAttribute("position",new Je(i.lp,3)),s.setAttribute("normal",new Je(i.ln,3)),s.setAttribute("uv",new Je(i.lu,2)),s.setAttribute("color",new Je(i.lc,3)),s.computeBoundingSphere();let o=new Qe(s,n);o.boundingSphere=s.boundingSphere,o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.longe(o,70),e.cena.add(o)}}this.K.clear()}};var Cr={a:[606860.05,779418115e-2],b:[606867.2,77941728e-1],fundo:7.4},Ep=[.045,.045,.05],ju=[.8,.58,.07],qo=[.36,.35,.32],wp=[.06,.055,.05],ul=[.07,.045,.03],Ap=[.66,.66,.63],fl=[.03,.035,.04],ji=[.56,.035,.05],Rr=[.03,.09,.42],dl=[.74,.62,.07],Rp=[.03,.2,.1],S1=[.3,.36,.46],Cs=r=>{let e=Math.sin(r*127.1+3.7)*43758.5453;return e-Math.floor(e)};function Cp(r){let e=r(Cr.a),t=r(Cr.b),n=Math.hypot(t[0]-e[0],t[1]-e[1]),i=[(t[0]-e[0])/n,(t[1]-e[1])/n];return{A:e,d:i,f:[-i[1],i[0]],L:n}}function Pp(r){let{A:e,d:t,f:n,L:i}=Cp(r),s=.7,o=Cr.fundo,a=(l,h)=>({x:e[0]+t[0]*l+n[0]*h,z:e[1]+t[1]*l+n[1]*h,r:s}),c=[];for(let l=s;l<=i-s+.01;l+=(i-2*s)/10)c.push(a(l,-s),a(l,-o+s));for(let l=s;l<=o-s;l+=1)c.push(a(s,-l),a(i-s,-l));return c}function Ip(r,{local:e,rel:t,cara:n}){let{A:i,d:s,f:o,L:a}=Cp(e),c=Cr.fundo,l=(R,L)=>[i[0]+s[0]*R+o[0]*L,i[1]+s[1]*R+o[1]*L],h=R=>t(...l(R,.3)),u=h(2.8)+.06,f=Math.min(h(0),h(a),t(...l(0,-c)),t(...l(a,-c)))-.6,d=(R,L,O,B,Y,W,V)=>{let[q,te]=l((R+L)/2,(O+B)/2);r.caixa(q,te,Y,s,L-R,W,Math.abs(B-O),V)},p=(R,L,O)=>{let[B,Y]=l(R,L);return[B,O,Y]};d(0,a,-c,-.12,f,u+3.95-f,[.42,.41,.38]);let x=[[1.5,4.15],[6.8,9.05]],g=[[0,1.5],[4.15,6.8],[9.05,a]];for(let[R,L]of g)d(R,L,-.14,.06,f,u+2.15-f,Ep),d(R,L,-.14,.05,u+2.15,1.85,ju);for(let[R,L]of x){d(R,L,-.14,.06,f,u-f,Ep),d(R,L,-.14,.05,u+2.85,1.15,ju);for(let B=0;B<2.85;B+=.095)d(R,L,-.12,-.06+(B/.095&1)*.018,u+B,.095,B/.095&1?Ap:Ap.map(Y=>Y*.82));for(let B of[R,(R+L)/2,L-.05])d(B,B+.05,-.05,.05,u,2.45,fl);for(let B of[0,1.1,2.4])d(R,L,-.04,.05,u+B,.05,fl);let O=R+(L-R)*.33;d(R,O,-.03,.02,u,2.4,[.05,.05,.055]);for(let B=O;B<L;B+=.13)d(B,B+.022,-.02,.02,u,2.4,fl);for(let B=.25;B<2.4;B+=.27)d(O,L,-.02,.03,u+B,.022,fl)}d(-.02,a+.02,-.2,.08,u+3.95,.62,ju);let m=46,_=u+3.86,y=u+3.34,v=1,T=(a+.5)/m;for(let R=0;R<m;R++){let L=-.25+R*T,O=.75+.4*Cs(R),B=[.34*O,.13*O,.075*O],Y=B.map(W=>W*.55);for(let W=0;W<4;W++){let V=W/4,q=(W+1)/4,te=(Oe,oe,ie)=>p(Oe,.05+v*oe,_+(y-_)*oe+ie),re=.85+.3*Cs(R*7+W),j=B.map(Oe=>Oe*re);r.quad(te(L,q,.02),te(L+T*.5,q,.1),te(L+T*.5,V,.06),te(L,V,0),j),r.quad(te(L+T*.5,q,.1),te(L+T,q,.02),te(L+T,V,0),te(L+T*.5,V,.06),Y)}}r.quad(p(-.25,.05,_-.06),p(a+.25,.05,_-.06),p(a+.25,1.05,y-.06),p(-.25,1.05,y-.06),ul),d(-.25,a+.25,1.02,1.1,y-.09,.1,[.5,.5,.48]);for(let R of[.25,1.3,4.35,5.6,6.75,9.25,a-.25]){d(R-.045,R+.045,.05,.14,u+2.2,1.45,ul);for(let L of[-.04,.04])r.quad(p(R+L,.12,u+2.62),p(R+L,.12,u+2.48),p(R+L,.85,y-.02),p(R+L,.85,y+.12),ul);r.quad(p(R-.04,.12,u+2.48),p(R+.04,.12,u+2.48),p(R+.04,.85,y-.02),p(R-.04,.85,y-.02),ul)}let E=u+4.5,A=u+6.95;d(0,.42,-c,.05,u+3.95,A-u-3.95,qo),d(a-.42,a,-c,.05,u+3.95,A-u-3.95,qo),d(0,a,-c,-c+.2,u+3.95,A-u-3.95,qo),d(0,a,-c,.1,A,.42,qo.map(R=>R*.9)),d(5.42,5.7,-.3,.03,E,A-E,qo),d(.42,a-.42,-3.2,-3.1,E,A-E,wp),d(.42,a-.42,-3.1,-.2,E-.3,.3,wp);let I=.43,M=.315,S=(R,L,O,B)=>{d(R+.01,R+I-.012,O-.34,O,E+L*M,M-.014,B);let[Y,W,V]=[R+.13,R+I-.13,E+L*M+M*.62];r.quad(p(Y,O+.004,V),p(W,O+.004,V),p(W,O+.004,V+.055),p(Y,O+.004,V+.055),B.map(q=>q*.2));for(let q of[.08,M-.06])r.quad(p(R+.02,O+.003,E+L*M+q),p(R+I-.03,O+.003,E+L*M+q),p(R+I-.03,O+.003,E+L*M+q+.02),p(R+.02,O+.003,E+L*M+q+.02),B.map(te=>te*.6))};[[ji,5],[Rr,5],[dl,5],[Rr,5],[ji,3],[ji,2],[Rp,5],[ji,2],[ji,2],[dl,7],[Rr,4]].forEach(([R,L],O)=>{for(let B=0;B<L;B++)S(.52+O*I,B,-.12-.12*Cs(O),O>3&&B<2?ji:Cs(O*13+B)<.68?R:[dl,Rr,ji][Cs(O+B*5)*3|0])});for(let R=0;R<11;R++)for(let L=0;L<(R>9?3:7);L++){let O=Cs(R*31+L*7.3);S(5.78+R*I,L,-.1-.08*Cs(R+50),R<2?O<.5?S1:Rr:O<.33?ji:O<.66?Rr:O<.95?dl:Rp)}if(n){let R=(O,B,Y=0)=>p(O,.08+Y-.14,B),L=l(a/2,0);n.placa(n.bloco(...L),R,s,o,a/2,u+4.26-3.05,"MERCEARIA MANHUMIRIM",.5,2.9,[null,[.03,.03,.03]])}}var $u=609e3,Ku=7797500,On=(r,e)=>[r[0]-$u-e.x,Ku-r[1]-e.z],Zu=[.8,.72,.56],Pr=[.56,.54,.51],Dp=[.42,.17,.1],Ps=[.2,.21,.23],Ci=[.07,.08,.1],Ir=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(e,t,n,i){let s=t.map((l,h)=>l-e[h]),o=n.map((l,h)=>l-e[h]),a=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],c=Math.hypot(...a)||1;for(let l of[e,t,n])this.p.push(...l),this.n.push(a[0]/c,a[1]/c,a[2]/c),this.c.push(...i)}quad(e,t,n,i,s){this.tri(e,t,n,s),this.tri(e,n,i,s)}tronco(e,t,n,i,s,o,a,c,l=0){let h=(u,f,d)=>[e+Math.cos(l+f/a*2*Math.PI)*u,d,t+Math.sin(l+f/a*2*Math.PI)*u];for(let u=0;u<a;u++)this.quad(h(s,u+1,n),h(s,u,n),h(o,u,n+i),h(o,u+1,n+i),c),this.tri([e,n+i,t],h(o,u+1,n+i),h(o,u,n+i),c)}caixa(e,t,n,i,s,o,a,c){let l=[-i[1],i[0]],h=(f,d,p)=>[e+i[0]*s*f+l[0]*a*p,n+o*d,t+i[1]*s*f+l[1]*a*p],u=.5;this.quad(h(-u,0,u),h(u,0,u),h(u,1,u),h(-u,1,u),c),this.quad(h(u,0,-u),h(-u,0,-u),h(-u,1,-u),h(u,1,-u),c),this.quad(h(u,0,u),h(u,0,-u),h(u,1,-u),h(u,1,u),c),this.quad(h(-u,0,-u),h(-u,0,u),h(-u,1,u),h(-u,1,-u),c),this.quad(h(-u,1,u),h(u,1,u),h(u,1,-u),h(-u,1,-u),c),this.quad(h(-u,0,-u),h(u,0,-u),h(u,0,u),h(-u,0,u),c)}telhado(e,t,n,i,s,o,a,c,l){let h=[-i[1],i[0]],u=(d,p,x)=>[e+i[0]*s*d+h[0]*o*p,x,t+i[1]*s*d+h[1]*o*p],f=.5;this.quad(u(-f,f,n),u(f,f,n),u(f,0,n+a),u(-f,0,n+a),c),this.quad(u(f,-f,n),u(-f,-f,n),u(-f,0,n+a),u(f,0,n+a),c);for(let d of[-f,f])this.tri(u(d,-f,n),u(d,f,n),u(d,0,n+a),l)}anel(e,t,n,i,s){let o=e.length,a=e.map((l,h)=>{let u=e[(h+1)%o],f=Math.hypot(u[0]-l[0],u[1]-l[1])||1;return[-(u[1]-l[1])/f,(u[0]-l[0])/f]}),c=e.map((l,h)=>{let u=a[(h+o-1)%o],f=a[h],d=[u[0]+f[0],u[1]+f[1]],p=Math.hypot(...d)||1,x=t/Math.max(.55,(d[0]*f[0]+d[1]*f[1])/p)/p;return[l[0]+d[0]*x,l[1]+d[1]*x]});for(let l=0;l<o;l++){let h=(l+1)%o,[u,f,d,p]=[c[l],c[h],e[h],e[l]];this.quad([u[0],n,u[1]],[f[0],n,f[1]],[f[0],n+i,f[1]],[u[0],n+i,u[1]],s),this.quad([u[0],n+i,u[1]],[f[0],n+i,f[1]],[d[0],n+i,d[1]],[p[0],n+i,p[1]],s),this.quad([f[0],n,f[1]],[u[0],n,u[1]],[p[0],n,p[1]],[d[0],n,d[1]],s)}}malha(e){let t=new rt;for(let[i,s]of[["position",this.p],["normal",this.n],["color",this.c]])t.setAttribute(i,new Je(s,3));let n=new Qe(t,e);return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,n}},T1=r=>r.map((e,t)=>{let n=r[(t+1)%r.length],i=Math.hypot(n[0]-e[0],n[1]-e[1]),s=[(n[0]-e[0])/i,(n[1]-e[1])/i];return[e,i,s,[-s[1],s[0]]]}),E1=[{nome:"Mercearia Manhumirim",p:[606867,77941756e-1],some:!0,faz(r,{D:e,rel:t,cara:n}){Ip(r,{local:i=>On(i,e),rel:t,cara:n})}},{nome:"Edif\xEDcio Niemeyer",p:[611210,7795615],tipo:7,tinta:[.3,.29,.27],sorte:.5,faz(r,{P:e,b:t,h:n,leve:i}){let s=i?2.1:1.05;for(let o=t+5;o<t+n-.3;o+=s)r.anel(e,.95,o,.34,[.8,.78,.72]);r.anel(e,1.15,t+n-.2,.6,[.8,.78,.72])}},{nome:"Edif\xEDcio Acaiaca",p:[611212,7796968],tipo:6,tinta:[.7,.6,.45],faz(r,{P:e,b:t,h:n}){let i=[.76,.66,.5],s=null,o=-9;for(let u of T1(e)){let[f,d,p,x]=u;for(let m=.3;m<d;m+=3)r.caixa(f[0]+p[0]*m+x[0]*.2,f[1]+p[1]*m+x[1]*.2,t+6.5,p,.55,n-5.2,.5,i);let g=(x[0]*.74-x[1]*.67)*Math.min(d,12);g>o&&(o=g,s=u)}r.anel(e,.6,t+5.9,.6,i),r.anel(e,.5,t+n*.8,.5,i),r.anel(e,.5,t+n-.3,1.1,i);let[a,c,l,h]=s;for(let u of[.2,.8]){let f=(p,x,g,m,_)=>r.caixa(a[0]+l[0]*c*u+h[0]*(.4+m/2),a[1]+l[1]*c*u+h[1]*(.4+m/2),t+p,l,x,g,m,_),d=[.62,.5,.36];f(7.4,1.5,1.1,.8,d),f(8.4,2.1,3,1.2,d),f(9.5,.5,1,1.7,d),f(11.2,2.7,.6,1.3,i),[-1.1,-.55,0,.55,1.1].forEach((p,x)=>r.caixa(a[0]+l[0]*(c*u+p)+h[0]*.9,a[1]+l[1]*(c*u+p)+h[1]*.9,t+11.8,l,.42,2+.5*(2-Math.abs(x-2)),.9,i))}}},{nome:"Igreja S\xE3o Jos\xE9",p:[611090,7796857],some:!0,faz(r,{D:e,b:t}){let n=On([611069.9,77968611e-1],e),i=On([611107.3,77968514e-1],e),s=Math.hypot(i[0]-n[0],i[1]-n[1]),o=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-o[1],o[0]],c=(p,x=0)=>[n[0]+o[0]*p+a[0]*x,n[1]+o[1]*p+a[1]*x],l=[.74,.56,.36],h=[.5,.2,.12],u=t-1,f=(p,x,g,m,_,y,v)=>r.caixa(...c(p,x),g,o,m,_,y,v);f(s/2-2,0,u,s-4,14.5,12,l),r.telhado(...c(s/2-2),u+14.5,o,s-3.4,13,7,Dp,l);for(let p of[1,-1]){f(s/2-2,p*8.2,u,s-8,8.5,5,l),f(s/2-2,p*8.4,u+8.5,s-7.6,.5,5.6,h);for(let x=5;x<s-7;x+=4.2)f(x,p*10.75,u+2.6,1.3,3.6,.12,Ci),f(x,p*10.8,u+6.2,1.7,.35,.2,h),f(x+2.1,p*10.9,u,.7,9,.8,l),f(x,p*6.05,u+10,1.2,2.6,.12,Ci)}f(10,0,u,9,14.5,23,l),r.telhado(...c(10),u+14.5,a,23.6,9.6,6,Dp,l);let d=s-1.5;f(d,0,u,7.4,27,7.4,l);for(let p of[9,14.5,20.5,26.6])f(d,0,u+p,8,.55,8,h);for(let p of[1,-1])f(d-.5,p*6.2,u,5.6,12.5,5,l),r.tronco(...c(d-.5,p*6.2),u+12.5,6,3.4,.1,4,Ps,Math.atan2(o[1],o[0])+Math.PI/4),f(d+2.4,p*6.2,u+3,.14,4,1.3,Ci);f(d+3.74,0,u+1,.14,5.2,3,[.22,.12,.07]),f(d+3.8,0,u+6.2,.2,.5,3.8,h);for(let[p,x]of[[0,2.4]])f(d+3.74,p,u+10.3,.14,3.2,x,Ci);for(let[p,x,g]of[[3.74,0,0],[-3.74,0,0],[0,3.74,1],[0,-3.74,1]])for(let m of[-1.3,1.3])g?f(d+m,x,u+21.8,1.1,4,.14,Ci):f(d+p,m,u+21.8,.14,4,1.1,Ci);for(let p of[1,-1])for(let x of[1,-1])r.tronco(...c(d+p*3.3,x*3.3),u+27.1,5,.8,.05,4,l,.4);r.tronco(...c(d),u+27.1,17,3.7,.08,8,Ps,Math.atan2(o[1],o[0])+Math.PI/8),f(d,0,u+44,.12,2,.12,Pr),f(d,0,u+45.1,.12,.14,1.1,Pr)}},{nome:"Pal\xE1cio da Liberdade",p:[611093,7795505],tipo:9,tinta:[.8,.7,.52],sorte:"arco",pe:1.75,faz(r,{P:e,D:t,b:n,h:i}){for(let[c,l]of[[.02,.5],[.25,.4],[.5,.4],[.985,.9]])r.anel(e,l*.8,n+i*c,l,[.86,.8,.68]);for(let c of[[611080.5,77955233e-1],[611109.5,77955158e-1]]){let[l,h]=On(c,t);r.tronco(l,h,n+i,1,3.9,3.7,14,Zu),r.tronco(l,h,n+i+1,2.4,3.6,1.6,14,Ps),r.tronco(l,h,n+i+3.4,1.8,1,.1,10,Ps)}let[s,o]=On([611095.5,7795522],t),a=[.967,.255];r.caixa(s,o,n+i,a,14,2.4,6,Zu),r.tronco(s,o,n+i+2.4,3.6,6.6,4,4,Ps,Math.atan2(a[1],a[0])+Math.PI/4),r.caixa(s,o,n+i+6,a,.12,6,.12,Pr)}},{nome:"Esta\xE7\xE3o Central (Museu de Artes e Of\xEDcios)",p:[611650,7797400],tipo:9,tinta:[.78,.56,.24],sorte:"arco",pe:1.75,faz(r,{P:e,D:t,b:n,h:i}){let s=[.86,.82,.72];for(let[u,f]of[[.45,.4],[.96,.8]])r.anel(e,f*.7,n+i*u,f,s);let[o,a]=On([611649,77974065e-1],t),c=[.24,-.97],l=[.78,.56,.24];r.caixa(o,a,n,c,11,i+4,10,l),r.caixa(o,a,n+i+4,c,11.8,.7,10.8,s),r.caixa(o,a,n+i+4.7,c,6.4,9.5,6.4,l),r.caixa(o,a,n+i+14.2,c,7.4,.7,7.4,s);let h=[-c[1],c[0]];for(let[u,f]of[[c,h],[h,c],[[-c[0],-c[1]],h],[[-h[0],-h[1]],c]])r.caixa(o+u[0]*3.26,a+u[1]*3.26,n+i+9.4,f,3.2,3.2,.16,[.9,.88,.82]),r.caixa(o+u[0]*3.36,a+u[1]*3.36,n+i+11,f,.16,1.3,.1,Ci),r.caixa(o+u[0]*3.36+f[0]*.4,a+u[1]*3.36+f[1]*.4,n+i+10.95,f,.9,.16,.1,Ci),r.caixa(o+u[0]*3.22,a+u[1]*3.22,n+i+5.4,f,1.6,3.2,.1,Ci);r.tronco(o,a,n+i+14.9,2.6,3.4,2.5,12,Ps),r.tronco(o,a,n+i+17.5,1.6,2.5,.7,12,Ps),r.tronco(o,a,n+i+19.1,3,.5,.25,8,[.3,.42,.36])}},{nome:"Mercado Central",p:[610609,7796740],tipo:8,tinta:[.6,.34,.22],sorte:"cobogo",letreiro:"MERCADO CENTRAL",faz(r,{P:e,b:t,h:n}){r.anel(e,.5,t+n-.4,1,[.62,.6,.56]),r.anel(e,.4,t+4,.5,[.62,.6,.56])}},{nome:"Centro Cultural Banco do Brasil",p:[611221,7795679],tipo:9,tinta:[.66,.48,.3],sorte:"arco",pe:1.75,faz(r,{P:e,b:t,h:n}){for(let[i,s]of[[.2,.5],[.8,.5],[.985,1]])r.anel(e,s*.7,t+n*i,s,Zu)}}],w1=(r,e,t)=>{let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++)r[i][1]>t!=r[s][1]>t&&e<(r[s][0]-r[i][0])*(t-r[i][1])/(r[s][1]-r[i][1])+r[i][0]&&(n=!n);return n},Lp=(r,e)=>E1.find(t=>{let[n,i]=On(t.p,e);return Math.abs(n-r[0][0])<200&&Math.abs(i-r[0][1])<200&&w1(r,n,i)}),on={a:[611117,77955995e-1],b:[611165,77957815e-1],meia:12},A1=(r,e,t=on.meia)=>{let n=on.b[0]-on.a[0],i=on.b[1]-on.a[1],s=Math.hypot(n,i),o=((r-on.a[0])*n+(e-on.a[1])*i)/s,a=((r-on.a[0])*-i+(e-on.a[1])*n)/s;return o>-4&&o<s+4&&Math.abs(a)<t},pl=(r,e)=>A1(r+$u,Ku-e);function R1(){let r=new Ir,e=15;r.tronco(0,0,0,1.2,.4,.32,8,[.3,.28,.24]),r.tronco(0,0,1.2,e-3,.34,.22,8,[.36,.34,.3]),r.tronco(0,0,e-1.8,1.9,.24,.16,8,[.16,.3,.08]);for(let n=0;n<22;n++){let i=n*2.4,s=Math.cos(i),o=Math.sin(i),a=-.2+1.9*n/21,c=6,l=null;for(let h=0;h<=c;h++){let u=h/c,f=(3.2+.5*(n%3))*Math.sin(u*1.35)*(1.25-.22*a),d=e+a*3.4*u-4.2*u*u,p=.42*Math.sin(Math.PI*Math.min(1,u*.9+.1))+.03,x=[[s*f-o*p,d-.8*p,o*f+s*p],[s*f,d,o*f],[s*f+o*p,d-.8*p,o*f-s*p]];if(l){let g=[.045+.05*u,.12+.06*u,.022];r.quad(l[0],l[1],x[1],x[0],g),r.quad(l[1],l[2],x[2],x[1],g)}l=x}}return r.malha().geometry}function Np(r){let e=r.desl,{lx:t,lz:n}=r.d,i=d=>{let[p,x]=On(d,e);return Math.abs(p)<=t/2&&Math.abs(x)<=n/2?[p,x]:null},s=new Ir,o=[],a=(d,p)=>r.t.relevo(d,p);i(Cr.b)&&o.push(...Pp(d=>On(d,e)));let c=i([611087,77971195e-1]);if(c){let[d,p]=c,x=[.74,.67],g=a(d,p),m=Math.atan2(x[1],x[0])+Math.PI/4;[[5.4,.3],[4.4,.3],[3.4,.35]].reduce((_,[y,v])=>(s.caixa(d,p,_,x,y,v,y,Pr),_+v),g-.1),s.caixa(d,p,g+.85,x,2.3,2.3,2.3,[.6,.58,.55]),s.caixa(d,p,g+3.15,x,2.7,.3,2.7,Pr),s.tronco(d,p,g+3.45,9.1,1.06,.68,4,[.66,.64,.6],m),s.tronco(d,p,g+12.55,1.1,.68,.02,4,[.66,.64,.6],m);for(let _ of[1,-1])for(let y of[1,-1])s.caixa(d+x[0]*_*2.4-x[1]*y*2.4,p+x[1]*_*2.4+x[0]*y*2.4,g,x,.3,1.1,.3,Pr);o.push({x:d,z:p,r:2.6})}{let d=r.viad,p=On([611472.84,77969999e-1],e),x=On([611519.78,779702659e-2],e),g=(_,y)=>d?.todos(_+e.x,y+e.z)[0],m=i([611472.84,77969999e-1])&&g(...p);if(m){let T=O=>{let B=p[0]+(x[0]-p[0])*O/54,Y=p[1]+(x[1]-p[1])*O/54;return[B,Y,(g(B,Y)||m).h-e.y]},E=[.6,.58,.54],A=26,I=T(0),M=T(54),S=Math.hypot(M[0]-I[0],M[1]-I[1]),P=[(M[0]-I[0])/S,(M[1]-I[1])/S],R=[-P[1],P[0]],L=O=>11*(1-(2*O-1)**2)-.8;for(let O of[1,-1]){let B=O*6.75,Y=null;for(let W=0;W<=A;W++){let V=W/A,q=T(0+54*V),te=q[0]+R[0]*B,re=q[1]+R[1]*B,j=q[2]+L(V),Oe=[[te-R[0]*.4,j,re-R[1]*.4],[te+R[0]*.4,j,re+R[1]*.4],[te+R[0]*.4,j+1.15,re+R[1]*.4],[te-R[0]*.4,j+1.15,re-R[1]*.4]];if(Y)for(let oe=0;oe<4;oe++)s.quad(Y[oe],Y[(oe+1)%4],Oe[(oe+1)%4],Oe[oe],E);Y=Oe,W%2===0&&L(V)>1&&s.caixa(te,re,q[2],P,.34,L(V)+.2,.34,E)}}for(let O of[.34,.5,.66]){let B=T(0+54*O);s.caixa(B[0],B[1],B[2]+L(O)+.3,P,.5,.6,12.6+1,E)}}}let l=[],h=on.b[0]-on.a[0],u=on.b[1]-on.a[1],f=Math.hypot(h,u);for(let d=5;d<f-3;d+=8.5)for(let p of[-9.5,-5,5,9.5]){let x=i([on.a[0]+h/f*d-u/f*p,on.a[1]+u/f*d+h/f*p]);x&&r.t.borda(...x)<-1.2&&(l.push(x),o.push({x:x[0],z:x[1],r:.4}))}if(l.length){for(let g=1;g<f-1;g+=2){let m=(_,y)=>{let[v,T]=On([on.a[0]+h/f*_-u/f*y,on.a[1]+u/f*_+h/f*y],e);return[v,a(v,T)+.07,T]};for(let[_,y]of[[-3.6,-1.2],[-1.2,1.2],[1.2,3.6]]){let v=m(g+1,(_+y)/2);i([v[0]+e.x+$u,Ku-v[2]-e.z])&&r.t.borda(v[0],v[2])<-.4&&s.quad(m(g,_),m(g,y),m(g+2,y),m(g+2,_),[.62,.52,.38])}}let d=new Yn(R1(),new Lt({vertexColors:!0,roughness:.8,side:wt}),l.length),p=new We,x=new We;l.forEach(([g,m],_)=>{let y=.9+.25*(_*37%11/11);d.setMatrixAt(_,p.makeScale(y,y,y).premultiply(x.makeRotationY(_*1.7)).setPosition(g,a(g,m)-.1,m))}),d.castShadow=!0,r.cena.add(d)}return s.p.length&&r.cena.add(s.malha(Ju())),o}var Ju=()=>new Lt({vertexColors:!0,roughness:.85,side:wt});var C1=(r,e,t)=>Math.max(e,Math.min(t,r));function gl(){let t=new Uint8Array(1048576),n=(o,a,c)=>{let l=Math.imul(o+1,374761393)+Math.imul(a+1,668265263)+Math.imul(c,982451653)|0;return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296},i=(o,a,c,l)=>{let h=Math.floor(o),u=Math.floor(a),f=o-h,d=a-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=h%c,x=(h+1)%c,g=u%c,m=(u+1)%c;return(n(p,g,l)*(1-f)+n(x,g,l)*f)*(1-d)+(n(p,m,l)*(1-f)+n(x,m,l)*f)*d};for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=a/512*64,l=o/512*64,h=i(c,l,64,1),u=(o*512+a)*4;t[u]=255*(h*.5+i(c*2,l*2,128,2)*.28+i(c*4,l*4,256,3)*.15+i(c*8,l*8,512,4)*.07),t[u+1]=255*h,t[u+3]=255}let s=new qt(t,512,512);return s.wrapS=s.wrapT=Zt,s.magFilter=Nt,s.minFilter=In,s.generateMipmaps=!0,s.anisotropy=2,s.needsUpdate=!0,s}function Op(){let r=et.shadowmap_pars_fragment,e=r.indexOf("shadow = (",r.indexOf("SHADOWMAP_TYPE_PCF_SOFT )")),t=r.indexOf("* ( 1.0 / 9.0 );",e);e<0||t<0||(et.shadowmap_pars_fragment=r.slice(0,e)+"shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ), f.x ), mix( texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ), texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ), f.x ), f.y );"+r.slice(t+16))}var P1="max(vec3(0.),vec3(.626,.738,1.083)+vec3(.247,.311,.447)*nCeu.x+vec3(.247,.293,.438)*nCeu.y+vec3(.167,.205,.282)*nCeu.z)",Bp=`
uniform vec3 uCar; uniform vec2 uCarR; uniform vec4 uCx[6]; uniform vec3 uSolL; uniform vec4 uRd;
// sombra do ve\xEDculo calculada direto: o carro vira 6 fatias e cada pixel do ch\xE3o pergunta se alguma tapa o sol
vec2 sombraCarro(vec3 w){ vec2 d=w.xz-uCar.xz; if(dot(d,d)>36.) return vec2(1.); d=vec2(d.x*uCarR.x-d.y*uCarR.y,d.x*uCarR.y+d.y*uCarR.x); float s=1., y=w.y-uCar.y, ao=1.;
  for(int i=0;i<6;i++){ vec4 c=uCx[i]; float h=max(c.w-y,0.); vec2 q=abs(d+uSolL.xz*h-vec2(0.,c.z))-c.xy; float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.04,.05+.07*h,k)); if(i==0) ao=mix(.28,1.,smoothstep(-.35,.45,k)); }
  // rodas: a sombra nasce no ponto em que o pneu encosta no ch\xE3o; sem ela, com sol de lado o carro parecia flutuar
  for(int i=0;i<4;i++){ vec2 e=d-vec2(i<2?uRd.x:-uRd.x,(i==0||i==2)?uRd.y:-uRd.z); float h=clamp(-dot(e,uSolL.xz)/max(dot(uSolL.xz,uSolL.xz),.01),0.,.6), t=(h-.31)/.31; vec2 q=abs(e+uSolL.xz*h)-vec2(uRd.w,.31*sqrt(max(.08,1.-t*t)));
    float k=length(max(q,0.))+min(max(q.x,q.y),0.); s=min(s,smoothstep(-.03,.03+.06*h,k)); ao*=mix(.45,1.,smoothstep(.4,1.7,length(e/vec2(uRd.w+.08,.26)))); } return vec2(s,ao); }
`,zp=r=>r.replace("#include <lights_fragment_begin>",`vec2 sCar=sombraCarro(vP);
`+et.lights_fragment_begin.replace("getShadow( directionalShadowMap[ i ]","sCar.x*getShadow( directionalShadowMap[ i ]")).replace("#include <lights_fragment_maps>",`#if defined( RE_IndirectDiffuse )
 vec3 nCeu=inverseTransformDirection(geometryNormal,viewMatrix); irradiance+=${P1}*sCar.y;
#endif
#include <lights_fragment_maps>
 if(asp<.35){ float fr=1.-abs(dot(geometryNormal,geometryViewDir)); totalEmissiveRadiance+=vec3(.42,.55,.78)*(.07+.75*fr*fr*fr)*alfa; }`),Up={carro:[[.78,2.02,-.02,.22],[.82,2.08,-.02,.5],[.82,2.06,-.02,.78],[.78,1.55,-.22,.98],[.64,1.05,-.3,1.22],[.58,.8,-.34,1.42]],moto:[[.07,.92,0,.12],[.14,.8,0,.42],[.18,.62,-.05,.75],[.3,.3,-.05,1],[.24,.2,-.22,1.28],[.14,.15,-.14,1.58]]},Fp={carro:[.733,1.16,1.468,.095],moto:[0,.66,.63,.05]},Dr=class{constructor(e){this.sol=e,this.u={uCar:{value:new U(0,-1e4,0)},uCarR:{value:new Re(1,0)},uCx:{value:Up.carro.map(t=>new at(...t))},uSolL:{value:new U},uRd:{value:new at(...Fp.carro)}}}veiculo(e){Up[e].forEach((t,n)=>this.u.uCx.value[n].set(...t)),this.u.uRd.value.set(...Fp[e])}quadro(e,t){let n=e.rumo,i=Math.cos(n),s=Math.sin(n),o=1/this.sol.y,a=this.sol.x*o,c=this.sol.z*o;this.u.uCar.value.set(t.x,e.rodas.reduce((l,h)=>l+h.g,0)/e.rodas.length,t.z),this.u.uCarR.value.set(i,s),this.u.uSolL.value.set(a*i-c*s,1,a*s+c*i)}};function xl(r,e,t,n=128){let i=new Map;for(let s of t){let o=Math.floor(s.x/n)*4096+Math.floor(s.z/n);(i.get(o)||i.set(o,[]).get(o)).push(s)}return[...i.values()].map(s=>{let o=new Yn(r,e,s.length);return s.forEach((a,c)=>o.setMatrixAt(c,a.m)),o.computeBoundingSphere(),o.matrixAutoUpdate=!1,o})}var ml=class{constructor(e,t,n){this.max=this.esc=e,this.min=t,this.muda=n,this.hz=60,this.pula=1,this.feito=0,this.l=[],this.cru=[],this.ult=0,this.teto=e,this.bom=0,this.qps=60,this.espera=2,this.sufoco=0}bate(e){let t=e-this.ult;if(this.ult=e,t>250)return this.l=[],this.cru=[],this.feito=e,!0;if(t>2&&this.cru.push(t),this.cru.length>=90){let i=[...this.cru].sort((s,o)=>s-o)[9];this.hz=C1(Math.round(1e3/i/30)*30,60,240),this.cru=[]}let n=e-this.feito;return n<(this.n-.5)*1e3/this.hz?!1:(this.feito=e,this.l.push(n),this.l.length>=45&&this.avalia(),!0)}get n(){return this.pula>1?Math.max(2,Math.round(this.hz/30)):Math.max(1,Math.round(this.hz/60))}avalia(){let e=1e3/this.hz*this.n,t=this.l.reduce((i,s)=>i+s,0)/this.l.length,n=this.l.filter(i=>i>e*1.35).length/this.l.length;this.l=[],this.qps=1e3/t,!(this.espera-- >0)&&(n>.18?(this.bom=0,this.esc>this.min+.01?(this.teto=this.esc*.97,this.troca(Math.max(this.min,this.esc*(n>.5?.78:.88)))):this.pula===1?(this.pula=2,this.teto=this.max,this.espera=2):++this.sufoco===4&&this.socorro?.()):(this.sufoco=0,++this.bom>12&&this.esc<Math.min(this.max,this.teto)-.02?(this.bom=0,this.troca(Math.min(this.max,this.teto,this.esc*1.08))):this.bom>60&&(this.teto=this.max,this.bom=0)))}troca(e){this.esc=e,this.espera=1,this.muda(e)}},kp=(r,e=8)=>e<=3||/Adreno[^0-9]*([1-5]\d\d|60\d|61[0-3])\b|Mali-(4\d\d|T\d+|G3\d|G5[0-27])\b|PowerVR.*(GE|SGX|G6)/i.test(r||"");var{PI:Hp}=Math,Lr=new U(Math.cos(.5975)*Math.cos(.8353),Math.sin(.8353),Math.sin(.5975)*Math.cos(.8353));var yn=(r,e=0)=>{let t=Math.imul(r+1,374761393)+Math.imul(e+1,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},I1=`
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
`,Vp=(r,e,t,n)=>Object.assign(Object.create(Is.prototype),{tex:r,q:e,leve:e==="leve",u:{uMapa:{value:null},uLado:{value:new Re(1,1)},uOrig:{value:new Re},...t,...e==="leve"?n.u:{}}}),Is=class{constructor(e,t,n,i,s={}){if(this.d=e,this.t=t,this.tex=n,this.q=i,this.cena=new dt,this.desl=s.desl||null,this.viad=s.viad||null,this.desl&&this.cena.position.copy(this.desl),this.u={uMapa:{value:n.mapa},uLado:{value:new Re(e.lx,e.lz)},uOrig:{value:new Re(this.desl?.x||0,this.desl?.z||0)},uCores:s.u?.uCores||{value:0},uTempo:s.u?.uTempo||{value:0},uRuido:s.u?.uRuido||{value:gl()}},this.leve=i==="leve",this.sc=s.sc||new Dr(Lr),this.leve&&Object.assign(this.u,this.sc.u),this.eixo=[...e.rotas.ida.p,...e.rotas.volta.p].map(o=>o/20),this.partes=[()=>this.chao(),()=>{s.semBorda||this.borda()},()=>this.muretas(),()=>this.predios(),()=>this.postes(),()=>this.arvores(),()=>this.danos(),()=>this.pintura(),()=>this.semaforos()],!s.aos)for(let o of this.partes)o()}material(e,t={}){let{uniforms:n={},vert:i="",vertCorpo:s="",decl:o="",...a}=t,c=a.brilha;delete a.brilha;let l=this.leve&&!c,h=l?new ki(a):new Lt({roughness:1,metalness:0,...a});return h.onBeforeCompile=u=>{Object.assign(u.uniforms,this.u,n),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${i}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=(modelMatrix*vec4(position,1.)).xyz; vNw=normal; ${s}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vNw; ${I1} ${o}`).replace("#include <map_fragment>",`vec3 cor=vec3(.5); vec2 rel=vec2(0.); float asp=.9; float alfa=1.; vec3 relN=vec3(0.); ${e}
 diffuseColor.rgb=cor; diffuseColor.a*=alfa;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(asp,.04,1.);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(rel.x+relN.x,relN.y,rel.y+relN.z,0.)).xyz);"),l&&(u.fragmentShader=zp(u.fragmentShader.replace("#include <common>",`#include <common>
`+Bp)))},h.customProgramCacheKey=()=>l+e+s+JSON.stringify(Object.keys(a)),h}malha(e,t,n=[!1,!0]){let i=this.d.malhas[e];if(!i)return;let s=gt(i.v,Int16Array),o=gt(i.y,Uint16Array),a=gt(i.i,i.i16?Uint16Array:Uint32Array),c=s.length/3,l=new Float32Array(c*3);for(let f=0;f<c;f++)l[3*f]=s[3*f]/20,l[3*f+1]=(o[f]-2e3)/(this.d.esc||200),l[3*f+2]=s[3*f+2]/20;for(let f=0;f<a.length;f+=3){let[d,p,x]=[a[f]*3,a[f+1]*3,a[f+2]*3];if((l[p+2]-l[d+2])*(l[x]-l[d])-(l[p]-l[d])*(l[x+2]-l[d+2])<-1e-6){let g=a[f+1];a[f+1]=a[f+2],a[f+2]=g}}let h=new rt;h.setAttribute("position",new yt(l,3)),h.setIndex(new yt(a,1)),h.computeVertexNormals();let u=0;for(let f of i.g){let d=new rt;d.setAttribute("position",h.attributes.position),d.setAttribute("normal",h.attributes.normal),d.setIndex(new yt(a.subarray(u*3,(u+f)*3),1)),u+=f;let p=new Gt,x=new U;for(let m of d.index.array)p.expandByPoint(x.fromArray(l,m*3));d.boundingBox=p,d.boundingSphere=p.getBoundingSphere(new Wt);let g=new Qe(d,t);[g.castShadow,g.receiveShadow]=n,g.matrixAutoUpdate=!1,this.cena.add(g)}}chao(){let e=this.tex,t=o=>({uniforms:Object.fromEntries(Object.entries(o).map(([a,c])=>[a,{value:e[c]}]))}),n=this.t.piso&&new qt(this.t.piso,250,250,qi);n&&(n.needsUpdate=!0,this.piso=n),this.malha("rua",this.material(`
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
    `,{uniforms:{...t({tA:"asfalto",tAn:"asfalto_n",tB:"rachado",tBn:"rachado_n"}).uniforms,...n?{tPiso:{value:n}}:{}},decl:"uniform sampler2D tA,tAn,tB,tBn;"+(n?"uniform sampler2D tPiso;":"")})),this.malha("bloco",this.material(`
      vec2 p=vP.xz; vec3 m=mapa(p); float d=-m.x, ob=m.z; float gr=fbm(p*.3+11.);
      vec4 c=texture2D(tC,p*.42); vec3 cn=texture2D(tCn,p*.42).rgb; vec4 g=tx(tG,p*.33); vec3 gn=tx(tGn,p*.33).rgb;
      vec3 grama=g.rgb*vec3(.43,.66,.30)*(.65+.8*fbm(p*.09)); vec3 terra=vec3(.30,.185,.11)*(.6+.8*g.r); grama=mix(grama,terra,smoothstep(.52,.72,fbm(p*.16+31.)+.10*(g.g-.5)));
      float calc=smoothstep(2.7,2.45,d)*smoothstep(13.5,11.,ob); float piso=smoothstep(7.5,4.5,ob+(gr-.5)*5.); float duro=max(calc,piso);
      vec3 cc=c.rgb*vec3(.92,.94,.96)*(.62+.6*gr); cc=mix(cc,vec3(.36,.34,.31)*(.55+.7*gr),piso*(1.-calc)*.75); cor=mix(grama,cc,duro);
      float mato=smoothstep(.62,.70,fbm(p*1.3+5.))*calc*smoothstep(.7,.2,abs(d-2.4)); cor=mix(cor,grama,mato*.8);
      rel=mix((gn.rg-.5)*vec2(2.4,-2.4),(cn.rg-.5)*vec2(1.2,-1.2),duro); asp=mix(.97,cn.b*.9+.08,duro);
    `,{...t({tC:"calcada",tCn:"calcada_n",tG:"grama",tGn:"grama_n"}),decl:"uniform sampler2D tC,tCn,tG,tGn;"}));let i=(o,a)=>this.material(`
      vec2 u=abs(vNw.y)>.6?vP.xz:vec2(abs(vNw.x)>abs(vNw.z)?vP.z:vP.x,vP.y); vec4 c=tx(tC,u*${a}); cor=c.rgb*${o}; float s=fbm(vec2(u.x*.8,u.y*.15)); cor*=.6+.75*s; asp=.92; relN=vec3(0.,(texture2D(tCn,u*${a}).g-.5)*.8,0.);
    `,{...t({tC:"concreto",tCn:"concreto_n"}),decl:"uniform sampler2D tC,tCn;",flatShading:!1,side:wt});this.conc=i,this.malha("fio",i("vec3(2.5,2.6,2.75)",".6")),this.malha("canal",i("vec3(1.75,1.85,1.9)",".22")),this.malha("viaduto",i("vec3(2.1,2.25,2.4)",".2"),[!0,!0]);let s=(this.d.pilares||[]).map(([o,a,c,l])=>new Sn(.5,.5,l-c,16).translate(o,(c+l)/2,a));if(s.length){let o=new Qe(ws(s),i("vec3(2.1,2.25,2.4)",".21"));o.castShadow=o.receiveShadow=!0,this.cena.add(o)}this.malha("agua",this.material("vec2 p=vP.xz; float t=uTempo; cor=vec3(.085,.075,.045); vec2 q=p*1.3+vec2(t*.15,-t*.5); rel=vec2(fbm(q)-fbm(q+vec2(.12,0.)),fbm(q)-fbm(q+vec2(0.,.12)))*1.4; asp=.10;",{brilha:!0,decl:"uniform float uTempo;"}))}borda(){let{lx:e,lz:t}=this.d,n=[],i=[],s=40,o=[];for(let h=0;h<s;h++)o.push([-e/2+e*h/s,-t/2]);for(let h=0;h<s;h++)o.push([e/2,-t/2+t*h/s]);for(let h=0;h<s;h++)o.push([e/2-e*h/s,t/2]);for(let h=0;h<s;h++)o.push([-e/2,t/2-t*h/s]);let a=[1,1.35,2,3.2,6],c=o.length;a.forEach((h,u)=>o.forEach(([f,d],p)=>{let x=Math.atan2(d,f),g=Math.max(0,Math.sin(x*2+1)*.5+Math.sin(x*5+2)*.3+.35)*150*[0,.1,.45,1,1.5][u];n.push(f*h,this.t.relevo(f,d)*(u?.8:1)+g-(u?0:.3),d*h)}));for(let h=0;h<a.length-1;h++)for(let u=0;u<c;u++){let f=h*c+u,d=h*c+(u+1)%c;i.push(f,f+c,d,d,f+c,d+c)}let l=new rt;l.setAttribute("position",new Je(n,3)),l.setIndex(i),l.computeVertexNormals(),this.cena.add(new Qe(l,this.material("vec2 p=vP.xz; float c=step(.45,vn(p*.06))*step(.4,h21(floor(p*.07))); cor=mix(vec3(.10,.15,.06)*(.6+.8*fbm(p*.01)),mix(vec3(.42,.36,.31),vec3(.45,.22,.14),h21(floor(p*.07)+3.)),c*.7); asp=1.;",{side:wt})))}fita(e,t,n,i=0){let s=[],o=[],a=e.length/2,c=0;for(let u=0;u<a;u++){let f=e[2*u]/20,d=e[2*u+1]/20,p=Math.max(0,u-1),x=Math.min(a-1,u+1),g=e[2*x]-e[2*p],m=e[2*x+1]-e[2*p+1],_=Math.hypot(g,m)||1;g/=_,m/=_;let y=this.t.relevo(f,d)+i;for(let[v,T]of[[1,0],[1,t],[-1,t],[-1,0]])s.push(f-m*n/2*v,y+T,d+g*n/2*v);if(u<a-1)for(let v=0;v<3;v++){let T=u*4+v;o.push(T,T+4,T+1,T+1,T+4,T+5)}}let l=new rt;l.setAttribute("position",new Je(s,3)),l.setIndex(o);let h=l.toNonIndexed();return h.computeVertexNormals(),h}muretas(){let e=this.d.mureta.filter(i=>i.length>4);if(!e.length)return;let t=ws(e.map(i=>this.fita(i,.85,.16,du-.05))),n=new Qe(t,this.conc("vec3(2.3,2.45,2.55)",".35"));n.castShadow=n.receiveShadow=!0,this.cena.add(n)}predios(){let e=gt(this.d.predios.c,Uint16Array),t=gt(this.d.predios.v,Int16Array),n=new Map,i=[],s=this.d.cara&&new hl(this.d.cara,this.leve),o=0,a=[[.8,.78,.73],[.83,.81,.78],[.74,.66,.5],[.79,.7,.55],[.7,.5,.38],[.6,.64,.6],[.58,.66,.72],[.76,.74,.62],[.62,.6,.57],[.72,.58,.52],[.5,.56,.46],[.84,.83,.8]];for(let p=0;p<e.length/5;p++){let[x,g,m,_,y]=e.subarray(p*5,p*5+5),v=x/20,T=g/20,E=[];for(let z=0;z<_;z++,o+=2)E.push([t[o]/20,t[o+1]/20]);let A=0;for(let z=0;z<_;z++){let X=E[z],Q=E[(z+1)%_];A+=X[0]*Q[1]-Q[0]*X[1]}A>0&&E.reverse();let I=null;if(y){I=[];for(let z=0;z<4;z++,o+=2)I.push([t[o]/20,t[o+1]/20])}let M=E.reduce((z,X)=>z+X[0],0)/_,S=E.reduce((z,X)=>z+X[1],0)/_,P=Math.floor(M/256)*1e3+Math.floor(S/256),R=n.get(P)||n.set(P,{p:[],n:[],u:[],a:[],c:[],rp:[],rn:[],ru:[],rc:[]}).get(P),L=s&&Lp(E,this.desl),O=Sp[L?.sorte]??L?.sorte??yn(p,7);if(L&&(this.pm||=new Ir,L.faz(this.pm,{P:E,D:this.desl,b:v,h:T,leve:this.leve,cara:s,rel:(z,X)=>this.t.relevo(z,X)}),L.some))continue;let B=L?.tipo||(s?s.tipo(p):0),Y=!B&&m<2&&T<12&&yn(p,3)<.15,W=L?.tinta||(B?bp(B,yn(p,5)):Y?[.52,.25,.15]:m===2?[[.62,.63,.62],[.44,.52,.6],[.72,.7,.64],[.55,.3,.22]][yn(p,5)*4|0]:a[yn(p,5)*12|0]),V=m===0&&T>4?.55:0,q=m===1?T-.9:T,te=B>2&&s.loja(p)?2:0,re=L?.pe||1,j=(z,X,Q,de,ae,xe,Ue=v)=>{let D=X[1]-z[1],Ze=z[0]-X[0],Fe=Math.hypot(D,Ze)||1,Ie=[-D/Fe,0,-Ze/Fe];for(let[pe,Ve,be]of[[z,Q,0],[X,Q,ae],[X,de,ae],[z,Q,0],[X,de,ae],[z,de,0]])R.p.push(pe[0],Ve,pe[1]),R.n.push(...Ie),R.u.push(be/re,(Ve-Ue)/re),R.a.push(O+te,xe,(q-(Ue-v))/re,ae/re),R.c.push(...W)},Oe=E.map(z=>z[0]),oe=B||(Y?1:m===2?2:0);for(let z=0;z<_;z++){let X=E[z],Q=E[(z+1)%_],de=Math.hypot(Q[0]-X[0],Q[1]-X[1]);if(de<.15)continue;let ae=(X[0]+Q[0])/2,xe=(X[1]+Q[1])/2,Ue=-(Q[1]-X[1])/de,D=(Q[0]-X[0])/de,Ze=this.t.borda(ae+Ue*7,xe+D*7)>-2?1:0,Fe=!Ze&&this.t.obstaculo(ae+Ue*2.2,xe+D*2.2)<.6?1:0,Ie=B&&Ze?Math.max(v,Math.min(v+q-2.8,this.t.relevo(ae+Ue*.6,xe+D*.6))):v;if(j(X,Q,v-1.5,v+q,de,oe+Ze*10+Fe*20,Ie),B&&Ze){let pe=0;for(;pe<4&&this.t.borda(ae+Ue*pe,xe+D*pe)<-.2;)pe+=.5;s.parede(p,z,X,Q,Ie,v+q,O,W,pe,B,L?.letreiro)}}B&&T>17&&!L&&s.topo(p,E,M,S,v+T-V,O,W);let ie=(z,X,Q,de,ae)=>{let xe=X[0]-z[0],Ue=X[1]-z[1],D=X[2]-z[2],Ze=Q[0]-z[0],Fe=Q[1]-z[1],Ie=Q[2]-z[2],pe=[Ue*Ie-D*Fe,D*Ze-xe*Ie,xe*Fe-Ue*Ze],Ve=Math.hypot(...pe)||1,be=pe[1]<0?-1:1;pe=pe.map(ze=>ze/Ve*be),(be<0?[[z,de[0]],[Q,de[2]],[X,de[1]]]:[[z,de[0]],[X,de[1]],[Q,de[2]]]).forEach(([ze,tt])=>{R.rp.push(...ze),R.rn.push(...pe),R.ru.push(...tt,m),R.rc.push(...ae)})};if(m&&I){let[z,X,Q,de]=I;Math.hypot(z[0]-X[0],z[1]-X[1])<Math.hypot(X[0]-Q[0],X[1]-Q[1])&&([z,X,Q,de]=[X,Q,de,z]);let ae=Math.hypot(X[0]-z[0],X[1]-z[1]),xe=Math.hypot(de[0]-z[0],de[1]-z[1]),Ue=m===1?.45:.25,D=(X[0]-z[0])/ae,Ze=(X[1]-z[1])/ae,Fe=(de[0]-z[0])/xe,Ie=(de[1]-z[1])/xe,pe=m===1?.3:.13,Ve=(xe/2+Ue)*pe,be=v+q-Ue*pe,ze=(ye,ce,ge)=>[z[0]+D*ye+Fe*ce,ge,z[1]+Ze*ye+Ie*ce],tt=ze(-Ue,-Ue,be),ut=ze(ae+Ue,-Ue,be),C=ze(-Ue,xe/2,be+Ve),b=ze(ae+Ue,xe/2,be+Ve),k=ze(-Ue,xe+Ue,be),ee=ze(ae+Ue,xe+Ue,be),ne=(xe/2+Ue)*Math.hypot(1,pe),Z=m===1?[1,1,1].map((ye,ce)=>.75+.4*yn(p,11)):[[.75,.77,.78],[.5,.42,.36],[.62,.66,.7]][yn(p,12)*3|0];ie(tt,ut,b,[[0,0],[ae,0],[ae,ne]],Z),ie(tt,b,C,[[0,0],[ae,ne],[0,ne]],Z),ie(k,b,ee,[[0,0],[ae,ne],[ae,0]],Z),ie(k,C,b,[[0,0],[0,ne],[ae,ne]],Z);for(let[ye,ce,ge]of[[z,de,0],[X,Q,1]]){let Ce=[(ye[0]+ce[0])/2,(ye[1]+ce[1])/2],le=[D*(ge?1:-1),0,Ze*(ge?1:-1)],_e=-(ce[1]-ye[1])*le[0]+(ce[0]-ye[0])*le[2]>0,we=[[ye,0,0],[ce,0,xe],[Ce,Ve-Ue*pe,xe/2]];for(let[Ae,ve,je]of _e?we:[we[1],we[0],we[2]])R.p.push(Ae[0],v+q+ve,Ae[1]),R.n.push(...le),R.u.push(je,q+ve),R.a.push(O,oe+20,0,xe),R.c.push(...W)}}else{let z=E.map(de=>new Re(de[0],de[1])),X=v+T-V,Q=yn(p,13)*.25+.8;for(let de of po.triangulateShape(z,[])){let ae=de.map(xe=>[E[xe][0],X,E[xe][1]]);ie(ae[0],ae[1],ae[2],ae.map(xe=>[xe[0],xe[2]]),[Q,Q,Q])}T<14&&E.length<12&&yn(p,21)<.5&&i.push([M,X,S,.75+yn(p,22)*.5])}}s?.monta(this),this.pm&&this.cena.add(this.pm.malha(Ju()));let c=this.tex,l=this.material(`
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
    `,{uniforms:{tR:{value:c.reboco},tRn:{value:c.reboco_n},tMn:{value:c.metal_n},tF:{value:c.fachada},tFn:{value:c.fachada_n},...s?{tG2:{value:c.predios},tG2n:{value:c.predios_n}}:{}},decl:(s?"uniform sampler2D tG2,tG2n;"+Tp:"")+"uniform sampler2D tR,tRn,tMn,tF,tFn; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vert:"attribute vec2 aU; attribute vec4 aA; attribute vec3 aC; varying vec2 vU; flat varying vec4 vA; varying vec3 vC;",vertCorpo:"vU=aU; vA=aA; vC=aC;",side:wt}),h=this.material(`
      vec2 u=vU.xy; float suj=fbm(vP.xz*.22+3.);
      if(vU.z<.5){ vec4 c=tx(tC,u*.16); cor=c.rgb*vec3(1.5,1.62,1.75)*vC*(.45+.85*suj); asp=.95; }
      else if(vU.z<1.5){ vec4 c=tx(tT,u*.30); vec3 n=texture2D(tTn,u*.30).rgb; cor=texture2D(tT,u*.30).rgb*vC*(.55+.7*suj); relN=vec3((n.r-.5)*1.6,0.,(n.g-.5)*1.6); asp=.92; }
      else { vec3 n=texture2D(tMn,u.yx*.45).rgb; cor=vC*(.50+.6*suj); cor=mix(cor,vec3(.33,.17,.09),smoothstep(.6,.8,fbm(u*vec2(.6,.1)+8.))*.5); relN=vec3((n.r-.5),0.,(n.r-.5))*1.3; asp=.5; }
    `,{uniforms:{tC:{value:c.concreto},tT:{value:c.telha},tTn:{value:c.telha_n},tMn:{value:c.metal_n}},decl:"uniform sampler2D tC,tT,tTn,tMn; varying vec3 vU; varying vec3 vC;",vert:"attribute vec3 aU; attribute vec3 aC; varying vec3 vU; varying vec3 vC;",vertCorpo:"vU=aU; vC=aC;",side:wt}),u=(p,x)=>new Je(p,x);for(let p of n.values())for(let[x,g,m,_,y,v,T]of[[p.p,p.n,p.u,p.a,p.c,l,2],[p.rp,p.rn,p.ru,null,p.rc,h,3]]){if(!x.length)continue;let E=new rt;E.setAttribute("position",u(x,3)),E.setAttribute("normal",u(g,3)),E.setAttribute("aU",u(m,T)),_&&E.setAttribute("aA",u(_,4)),E.setAttribute("aC",u(y,3));let A=new Qe(E,v);A.castShadow=A.receiveShadow=!0,A.matrixAutoUpdate=!1,this.cena.add(A)}let f=ws([new Sn(.72,.6,.85,14).translate(0,.75,0),new Sn(.2,.76,.16,14).translate(0,1.25,0),new pn(1.5,.35,1.5).translate(0,.17,0)]),d=new Lt({color:2777768,roughness:.6});for(let p of xl(f,d,i.map(([x,g,m,_])=>({x,z:m,m:new We().makeScale(_,_,_).setPosition(x,g,m)}))))p.castShadow=!this.leve,this.longe(p,260),this.cena.add(p)}longe(e,t){(this.perto||=[]).push([e,t])}corta(e){let t=this.leve?1:1.8,n=this.desl?(this._c||=new U).copy(e).sub(this.desl):e;for(let[i,s]of this.perto||[])i.visible=i.boundingSphere.center.distanceTo(n)-i.boundingSphere.radius<s*t}postes(){let e=gt(this.d.postes,Int16Array),t=gt(this.d.fios,Uint16Array),n=e.length/3,i=new We,s=new Sn(.035,.04,2.5,6).rotateZ(-Hp/2+.22).translate(1.25,7.75,0),o=new pn(.1,.12,1.9).translate(0,8.9,0),a=ws([new Sn(.1,.17,10,8).translate(0,4.6,0),o,...[-.8,-.1,.8].map(p=>new Sn(.04,.05,.18,6).translate(0,9.05,p))]),c=ws([s,new pn(.62,.09,.24).translate(2.6,8.05,0)]),l=new Float32Array(n),h=[];for(let p=0;p<n;p++){let x=e[3*p]/20,g=e[3*p+1]/20;l[p]=this.t.relevo(x,g),h.push({x,z:g,m:i.clone().makeRotationY(-e[3*p+2]/1e3).setPosition(x,l[p],g)})}let u=(p,x)=>new Lt({color:p,...x});for(let p of xl(a,u(9407364,{roughness:.95}),h))p.castShadow=p.receiveShadow=!0,this.longe(p,420),this.cena.add(p);for(let p of xl(c,u(10133668,{roughness:.5,metalness:.4}),h))p.castShadow=!this.leve,this.longe(p,320),this.cena.add(p);let f=[];for(let p=0;p<t.length;p+=2){let x=t[p],g=t[p+1],m=e[3*x]/20,_=e[3*x+1]/20,y=e[3*g]/20,v=e[3*g+1]/20,T=Math.hypot(y-m,v-_),E=-(v-_)/T,A=(y-m)/T;for(let[I,M,S]of[[-.8,9.1,.016],[-.1,9.1,.018],[.8,9.1,.015],[.12,6.9,.022],[.14,6.2,.026],[.1,5.9,.03],[.16,5.75,.022]]){let P=null;for(let R=0;R<=8;R++){let L=R/8,O=l[x]*(1-L)+l[g]*L+M-4*S*T*L*(1-L),B=[m+(y-m)*L+E*I,O,_+(v-_)*L+A*I];P&&f.push(...P,...B),P=B}}}let d=new rt;d.setAttribute("position",new Je(f,3)),this.cena.add(new fs(d,this.fioMat()))}fioMat(){let e=new zi({color:1316122,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{t.vertexShader=`varying float vD;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vD=-mvPosition.z;`),t.fragmentShader=`varying float vD;
`+t.fragmentShader.replace("#include <map_fragment>","diffuseColor.a=.9*clamp(16./max(vD,1.),.0,1.); if(diffuseColor.a<.05) discard;")},e}arvores(){let e=gt(this.d.arvores,Int16Array);if(this.desl){let d=[];for(let p=0;p<e.length;p+=4)!pl(e[p]/20+this.desl.x,e[p+1]/20+this.desl.z)&&!this.viad?.cobre(e[p]/20+this.desl.x,e[p+1]/20+this.desl.z,1.5)&&d.push(...e.subarray(p,p+4));e=d}let t=e.length/4,n=new To,i=new Qn(1,1).translate(0,.5,0);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),n.setAttribute("normal",i.attributes.normal);let s=new Float32Array(t*4),o=new Float32Array(t*2),a=[33.27*.42,6.78*1.25,7.21*1.05];for(let d=0;d<t;d++){let p=e[4*d]/20,x=e[4*d+1]/20,g=e[4*d+2];s.set([p,this.t.relevo(p,x)+.08,x,a[g]*e[4*d+3]/100*(.85+.35*yn(d,1))],d*4),o.set([g,yn(d,2)*8],d*2)}n.setAttribute("iA",new Xn(s,4)),n.setAttribute("iB",new Xn(o,2)),n.boundingSphere=new Wt(new U,1e5),n.instanceCount=t;let c=d=>`attribute vec4 iA; attribute vec2 iB; varying vec2 vUv; varying float vTom; varying vec3 vN2; uniform float uTempo;
${d?"uniform vec3 uSol;":"#include <fog_pars_vertex>"}

      uniform vec3 uDesl;
      void main(){ vec3 b=iA.xyz+uDesl; vec3 d=${d?"uSol":"cameraPosition-b"}; d.y=0.; d=normalize(d); vec3 lado=vec3(d.z,0.,-d.x); float an=atan(d.x,d.z)/6.2831853*8.+iB.y; float k=mod(floor(an+.5),8.); vec2 u=uv; vUv=vec2((k+clamp(u.x,.004,.996))/8.,(2.-iB.x+clamp(u.y,.004,.996))/3.); vTom=.82+.36*fract(iB.y*7.3);
        float v=position.y*position.y*.035*sin(uTempo*1.3+b.x*.2+b.z*.17); vec3 p=b+lado*(position.x*iA.w+v*iA.w*.25)+vec3(0.,position.y*iA.w,0.); vN2=normalize(lado*position.x*1.6+vec3(0.,position.y*1.1-.15,0.)+d*.7); vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition; 
${d?"":"#include <fog_vertex>"}
}`,l={tA:{value:this.tex.arvores},uDesl:{value:this.desl||new U},uTempo:this.u.uTempo,uSol:{value:Lr},uLuz:{value:new Le(1,.93,.8).multiplyScalar(2)},uAmb:{value:new Le(.62,.72,.88).multiplyScalar(1.25)}},h=new Mt({uniforms:{...rn.clone(Te.fog),...l},fog:!0,side:wt,alphaToCoverage:!0,vertexShader:c(!1),fragmentShader:`uniform sampler2D tA; uniform vec3 uSol,uLuz,uAmb; varying vec2 vUv; varying float vTom; varying vec3 vN2;
#include <common>
#include <fog_pars_fragment>
void main(){ vec4 c=texture2D(tA,vUv); float a=c.a; float w=max(fwidth(a),.0001); a=clamp((a-.42)/w+.5,0.,1.); if(a<.05) discard; vec3 alb=c.rgb*vTom*1.55; float l=max(0.,dot(normalize(vN2),uSol)); float tras=.22*c.g; vec3 cor=alb*(uAmb*(.55+.45*vN2.y)+uLuz*(l*.95+tras)); gl_FragColor=vec4(cor,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`.replace(/; #include/g,`;
#include`)}),u=new Mt({uniforms:l,side:wt,vertexShader:c(!0),fragmentShader:`#include <packing>
uniform sampler2D tA; varying vec2 vUv; void main(){ if(texture2D(tA,vUv).a<.4) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`}),f=new Qe(n,h);f.customDepthMaterial=u,f.castShadow=!0,f.frustumCulled=!1,this.cena.add(f),this.arv=f}danos(){let e=[],t=[],n=[],i=[];for(let a of this.t.listaDanos){let c=a.tipo===0?a.r*1.28:a.r*(a.tipo===2?1:1.12),l=Math.cos(a.ang),h=Math.sin(a.ang),u=a.tipo===0?yn(a.x*91|0)*4|0:a.tipo===1?4+(yn(a.x*91|0)*3|0):7,f=e.length/3,d=3;for(let p=0;p<=d;p++)for(let x=0;x<=d;x++){let g=x/d*2-1,m=p/d*2-1,_=a.x+(g*l-m*h)*c,y=a.z+(g*h+m*l)*c;e.push(_,this.t.relevo(_,y)+.012,y),t.push((u%4+(g*.5+.5)*.992+.004)/4,(1-(u/4|0)+(.5-m*.5)*.992+.004)/2),i.push(l,h)}for(let p=0;p<d;p++)for(let x=0;x<d;x++){let g=f+p*(d+1)+x;n.push(g,g+d+1,g+1,g+1,g+d+1,g+d+2)}}let s=new rt;s.setAttribute("position",new Je(e,3)),s.setAttribute("aU",new Je(t,2)),s.setAttribute("aT",new Je(i,2)),s.setIndex(n),s.computeVertexNormals();let o=new Qe(s,this.material("vec4 c=texture2D(tD,vU); vec3 n=texture2D(tDn,vU).rgb*2.-1.; cor=c.rgb*(.8+.4*fbm(vP.xz*2.)); alfa=c.a; vec2 q=vec2(n.x,-n.y)*1.5; rel=vec2(q.x*vT.x-q.y*vT.y,q.x*vT.y+q.y*vT.x); asp=.9; if(uCores>.001){ vec3 mm=vec3(0.,medido(vP.xz),0.); cor=mix(cor,(mm.y<.05?vec3(.06):corTremor(mm.y)*.45),uCores*.7); }",{uniforms:{tD:{value:this.tex.danos},tDn:{value:this.tex.danos_n}},decl:"uniform sampler2D tD,tDn; varying vec2 vU; varying vec2 vT;",vert:"attribute vec2 aU; attribute vec2 aT; varying vec2 vU; varying vec2 vT;",vertCorpo:"vU=aU; vT=aT;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));o.receiveShadow=!0,o.renderOrder=1,this.cena.add(o)}pintura(){this.pinta(!1),this.pinta(!0)}pinta(e){let t=gt(this.d.pintura,Float32Array),n=[],i=[];for(let a=0;a<t.length;a+=5){let[c,l,h,u,f]=t.subarray(a,a+5),d=Math.hypot(h-c,u-l);if(d<.05||Math.abs(f-.13)<.004!==e||this.t.tipoPiso((c+h)/2,(l+u)/2))continue;let p=-(u-l)/d*f/2,x=(h-c)/d*f/2,g=Math.max(1,Math.ceil(d/2));for(let m=0;m<=g;m++){let _=m/g,y=c+(h-c)*_,v=l+(u-l)*_,T=n.length/3;for(let E of[1,-1])n.push(y+p*E,this.t.relevo(y+p*E,v+x*E)+.014,v+x*E);m<g&&i.push(T,T+2,T+1,T+1,T+2,T+3)}}for(let a=0;a<i.length;a+=3){let[c,l,h]=[i[a]*3,i[a+1]*3,i[a+2]*3];(n[l+2]-n[c+2])*(n[h]-n[c])-(n[l]-n[c])*(n[h+2]-n[c+2])<0&&([i[a+1],i[a+2]]=[i[a+2],i[a+1]])}if(!i.length)return;let s=new rt;s.setAttribute("position",new Je(n,3)),s.setIndex(i),s.computeVertexNormals();let o=new Qe(s,this.material(`vec2 p=vP.xz; float r=mapa(p).y; cor=${e?"vec3(.80,.60,.16)":"vec3(.74,.74,.71)"}*(.75+.35*fbm(p*3.)); float g1=texture2D(tA,p*.28).r; alfa=smoothstep(.30,.62,fbm(p*2.3)+.28*(g1-.4)+.22-.16*clamp(r,0.,1.2))*.92; asp=.75;`,{uniforms:{tA:{value:this.tex.asfalto}},decl:"uniform sampler2D tA;",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));o.receiveShadow=!0,o.renderOrder=2,this.cena.add(o)}semaforos(){let e=new Lt({color:2895665,roughness:.6}),t=new lo(.1,16);this.luzes=[];for(let[n,i,s,o]of this.d.semaforos){let a=new dt,c=Math.min(o*.6+.7,6),l=this.t.relevo(n,i);a.add(new Qe(ws([new Sn(.07,.09,6,8).translate(0,3,0),new Sn(.05,.06,c,8).rotateZ(Hp/2).translate(c/2,5.8,0),new pn(.34,1,.22).translate(c,5.5,0),new pn(.34,1,.22).translate(0,3,0)]),e)),a.children[0].castShadow=!0;let h=[16722458,16756736,1703818].map((u,f)=>{let d=new Kt({color:u}),p=[[c,5.82-f*.32],[0,3.32-f*.32]].map(([x,g])=>{let m=new Qe(t,d);return m.position.set(x,g,.115),m});return a.add(...p),d});this.luzes.push([h,yn(n*3|0)*20]),a.position.set(n,l,i),a.rotation.y=s,this.cena.add(a)}}tempo(e){this.u.uTempo.value=e;for(let[t,n]of this.luzes||[]){let i=(e+n)%24,s=i<13?2:i<15?1:0;t.forEach((o,a)=>{o.color.setHex([16722458,16756736,1703818][a]).multiplyScalar(a===s?3:.05)})}}};var D1=(r,e,t)=>Math.max(e,Math.min(t,r)),vl=class{constructor(){this.on=!1}liga(){if(this.c){this.c.resume(),this.on=!0,this.m.gain.setTargetAtTime(.8,this.c.currentTime,.1);return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.on=!0;let n=this.m=t.createGain(),i=t.createBiquadFilter(),s=t.createDynamicsCompressor();n.gain.value=.8,i.type="lowpass",i.frequency.value=1500,s.threshold.value=-12,s.knee.value=6,s.ratio.value=12,s.attack.value=.003,s.release.value=.2;let o=t.createGain();o.gain.value=1.8,n.connect(i).connect(s).connect(o).connect(t.destination);let a=this.ru=t.createBuffer(1,t.sampleRate*3,t.sampleRate),c=a.getChannelData(0),l=0;for(let d=0;d<c.length;d++)l=l*.97+(Math.random()*2-1)*.03,c[d]=l*6;let h=(d,p,x)=>{let g=t.createBufferSource(),m=t.createBiquadFilter(),_=t.createGain();return g.buffer=a,g.loop=!0,m.type=d,m.frequency.value=p,m.Q.value=x,_.gain.value=0,g.connect(m).connect(_).connect(n),g.start(0,Math.random()*2),{k:m,g:_}};this.pneu=h("lowpass",110,.5),this.vento=h("lowpass",260,.3),this.derr=h("bandpass",820,4);let u=this.mg=t.createGain(),f=this.mf=t.createBiquadFilter();f.type="lowpass",f.frequency.value=220,u.gain.value=0,f.connect(u).connect(n),this.os=[[.5,"triangle",.42],[1,"sawtooth",.26],[1.5,"triangle",.14]].map(([d,p,x])=>{let g=t.createOscillator(),m=t.createGain();return g.type=p,m.gain.value=x,g.connect(m).connect(f),g.start(),[g,d]}),this.rpm=850,this.marcha=1,this.lados=[-.35,.35].map(d=>{let p=t.createStereoPanner();return p.pan.value=d,p.connect(n),p})}desliga(){this.on=!1,this.m?.gain.setTargetAtTime(0,this.c.currentTime,.08)}quadro(e,t,n,i,s,o){if(!this.c||!this.on)return;let a=this.tipo==="moto",c=this.c.currentTime,l=a?[8.6,5.4,4,3.2,2.7]:[3.7,2.1,1.4,1.02,.8],h=Math.abs(e),u=x=>h/.33*9.55*l[x-1]*4.1;u(this.marcha)>(a?4700+t*2900:2500+t*1900)&&this.marcha<5?this.marcha++:this.marcha>1&&u(this.marcha)<(a?3e3+t*1300:1250+t*700)&&this.marcha--;let f=Math.max((a?1300:850)+t*900*Math.max(0,1-h/4),u(this.marcha));this.rpm+=(f-this.rpm)*Math.min(1,o*7);let d=this.rpm/(a?60:30);for(let[x,g]of this.os)x.frequency.setTargetAtTime(d*g,c,.02);this.mf.frequency.setTargetAtTime((a?260:s?150:190)+t*260,c,.05),this.mg.gain.setTargetAtTime(a?.045+t*.06:.04+t*.06,c,.05);let p=Math.min(1,h/22);this.pneu.g.gain.setTargetAtTime(p*(.03+Math.min(.1,n*.035)),c,.08),this.vento.g.gain.setTargetAtTime(Math.min(.08,(h/38)**2*(a?.2:.08)),c,.2),this.derr.g.gain.setTargetAtTime(Math.min(.2,Math.max(0,i-2.6)*.08),c,.04)}pancada(e,t=0){if(!this.c||!this.on)return;let n=this.c,i=n.currentTime,s=this.tipo==="moto",o=this.lados[t<0?0:1],a=D1(e,0,1)**1.3,c=(d,p,x,g)=>{let m=n.createOscillator(),_=n.createGain();m.frequency.setValueAtTime(d,i),m.frequency.exponentialRampToValueAtTime(p,i+g*.5),_.gain.setValueAtTime(1e-4,i),_.gain.linearRampToValueAtTime(x,i+.006),_.gain.exponentialRampToValueAtTime(1e-4,i+g),m.connect(_).connect(o),m.start(i),m.stop(i+g+.02)},l=.92+Math.random()*.16;c((s?125:98)*l,(s?58:44)*l,.12+a*.85,.16+a*.16);let h=n.createBufferSource(),u=n.createBiquadFilter(),f=n.createGain();h.buffer=this.ru,u.type="lowpass",u.frequency.value=260+a*420,f.gain.setValueAtTime(.15+a*.9,i),f.gain.exponentialRampToValueAtTime(.001,i+.05+a*.05),h.connect(u).connect(f).connect(o),h.start(i,Math.random()*2,.14),a>.35&&(c(188*l,176*l,a*.13,.2),c(307*l,296*l,a*.06,.13))}};var Xo=(r,e,t)=>Math.max(e,Math.min(t,r));var Yo=class{constructor(e,t,n,i){this.w=e*2*Math.PI,this.z=t,this.k=n,this.max=i,this.x=this.v=0}passo(e,t){this.v+=(e*this.k-this.w*this.w*this.x-2*this.z*this.w*this.v)*t,this.x=Xo(this.x+this.v*t,-this.max,this.max)}},_l=class{constructor(){this.forca=1,this.limpa()}limpa(){this.sobe=new Yo(5.5,.22,10,.07),this.cabeceia=new Yo(7.5,.2,7,.035),this.rola=new Yo(6.2,.2,9,.035)}passo(e,t,n){let i=this.forca;this.sobe.passo(-e*i,n),this.cabeceia.passo(e*i,n),this.rola.passo(t*4*i,n)}},yl=class{constructor(){this.limpa()}limpa(){this.media=.3,this.antes=0,this.espera=.5,this.lado=0}passo(e,t){let n=(e.C.massa/e.rodas.length+e.C.roda)*9.81,i=0,s=0;for(let c of e.rodas){let l=Math.abs(c.carga-n)/n;l>i&&(i=l,s=c.s)}this.media+=(i-this.media)*Math.min(1,t/1.2),this.espera-=t;let o=i<this.antes&&this.antes>Math.max(.5,this.media*1.9)&&this.espera<=0,a=this.antes;return this.antes=i,o?(this.espera=.13,this.lado=s,Xo((a-.35)/1.5,.08,1)):0}},Ml=class{constructor(){this.t=0,this.golpe=0}bate(e){this.golpe=Math.max(this.golpe,e)}quadro(e,t,n,i){if(this.t-=i,this.t>0)return;this.t=.09;let s=this.golpe,o=t?Xo((e-.25)*.28,0,.6):0;if(this.golpe=0,s+o<.04)return;navigator.getGamepads?.()[0]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:110,strongMagnitude:Xo(s*1.1+o*.4,0,1),weakMagnitude:Xo(o+s*.4,0,1)})?.catch?.(()=>{}),n&&navigator.vibrate?.(Math.round(s>.1?18+s*60:o*30))}};var Gp=260,bl=class{constructor(e,t,n,i,s,o=[],a=null){if(this.c=e,this.tem=new Set(t),this.caras=new Set(o),this.tex=n,this.q=i,this.baixa=s,this.raio=i==="leve"?560:760,this.Q=new Map,this.fila=new Set,this.falhas=new Map,this.cena=new dt,this.solidos=new Map,this.viad=a,this.emCima=!1,this.yRef=0,this.yPadrao=0,this.u={uCores:{value:0},uTempo:{value:0},uRuido:{value:gl()}},this.sc=new Dr(Lr),this.faixas=null,a){this.cena.add(a.monta(Vp(n,i,this.u,this.sc),n));for(let[l,h]of a.pilares)Qu(this.solidos,this.chave.bind(this),{x:l,z:h,r:.55})}let c=this;this.arv={get visible(){return!0},set visible(l){for(let h of c.Q.values())h.mundo?.arv&&(h.mundo.arv.visible=l)}}}ij(e,t){return[Math.floor((e+this.c.cx-this.c.ox)/this.c.lado),Math.floor((this.c.cy-t-this.c.oy)/this.c.lado)]}centro(e,t){return[this.c.ox+(e+.5)*this.c.lado-this.c.cx,this.c.cy-(this.c.oy+(t+.5)*this.c.lado)]}existe(e,t){let[n,i]=this.ij(e,t);return this.tem.has(n+"_"+i)}aqui(e,t){let[n,i]=this.ij(e,t),s=this.Q.get(n+"_"+i);return s?.ter?s:null}nivel(e,t,n){this.yRef=e,t!==void 0&&(this.emCima=!!this.deck(t,n),this.rampas=this.viad?.entrando(t,n))}deck(e,t,n=0){return this.viad?this.viad.em(e,t,this.yRef,this.relevo(e,t),n):null}andar(e,t,n){let i=this.relevo(e,t),s=null;for(let o of this.viad?.todos(e,t)||[]){let a=o.d,c=a.x[o.i+1]-a.x[o.i],l=a.z[o.i+1]-a.z[o.i];o.h>i&&Math.abs(c*Math.sin(n)+l*Math.cos(n))/(Math.hypot(c,l)||1)>.85&&(!s||o.m>s.m)&&(s=o)}this.yRef=(s?s.h:i)+.5,this.emCima=!!s}temDeck(e,t){return!!this.viad?.cobre(e,t,1)}relevo(e,t){let n=this.aqui(e,t);return n?n.ter.relevo(e-n.x,t-n.z)+n.y:this.yPadrao}altura(e,t){let n=this.deck(e,t);if(n)return n.h+.02;let i=this.aqui(e,t);return i?this.yPadrao=i.ter.altura(e-i.x,t-i.z)+i.y:this.yPadrao}borda(e,t){if(this.deck(e,t))return 3;let n=this.aqui(e,t);return n?n.ter.borda(e-n.x,t-n.z):-6}obstaculo(e,t){let n=this.emCima===!1&&this.viad?.muro(e,t,this.rampas,this.yRef-.5)<0?null:this.deck(e,t,1.5);if(n)return n.lado;let i=this.aqui(e,t),s=i?i.ter.obstaculo(e-i.x,t-i.z):0;return this.viad&&!this.emCima?Math.min(s,this.viad.muro(e,t,this.rampas,this.yRef-.5)):s}medido(e,t){if(this.deck(e,t))return 0;let n=this.aqui(e,t);return n?n.ter.medido(e-n.x,t-n.z):0}tipoPiso(e,t){if(this.deck(e,t))return 0;let n=this.aqui(e,t);return n?n.ter.tipoPiso(e-n.x,t-n.z):0}chave(e,t){return(Math.floor(e/4)+8e3)*2e4+Math.floor(t/4)+8e3}perto(e,t,n){return this.viad&&this.deck(t,n)?void 0:e.get(this.chave(t,n))}atualiza(e,t,n=0,i=0,s=!1){let o=e+n*4,a=t+i*4,c=this.raio,[l,h]=this.ij(o,a),u=Math.ceil(c/this.c.lado)+1,f=[];for(let p=l-u;p<=l+u;p++)for(let x=h-u;x<=h+u;x++){let g=p+"_"+x;if(!this.tem.has(g)||this.Q.has(g)||this.falhas.get(g)?.[1]>performance.now())continue;let[m,_]=this.centro(p,x),y=Math.max(0,Math.hypot(m-o,_-a)-this.c.lado*.7);y<c&&f.push([y,p,x])}for(let[p,x]of this.Q){if(!x.mundo)continue;Math.hypot(x.x-e,x.z-t)-this.c.lado*.7>c+Gp&&this.descarta(p)}f.sort((p,x)=>p[0]-x[0]);let d=f.slice(0,s?f.length:Math.max(0,2-this.fila.size)).map(([,p,x])=>this.carrega(p,x,s));return Promise.all(d)}async carrega(e,t,n=!1){let i=e+"_"+t;if(this.Q.has(i))return;let s={i:e,j:t};this.Q.set(i,s),this.fila.add(i);try{let[o,a,c]=await Promise.all([this.baixa(`q/${i}.json.gz`).then(jo),this.baixa(`q/${i}.png`).then(x=>createImageBitmap(x,{premultiplyAlpha:"none",colorSpaceConversion:"none"})),this.caras.has(i)?this.baixa(`q/${i}.cara.json.gz`).then(jo):null]);if(this.Q.get(i)!==s)return;o.cara=c;let l=new OffscreenCanvas(a.width,a.height),h=l.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});h.drawImage(a,0,0);let u=h.getImageData(0,0,a.width,a.height).data,f=new qt(new Uint8Array(u.buffer),a.width,a.height);f.minFilter=f.magFilter=Nt,f.needsUpdate=!0;let d=o.quadrado;s.x=d.x,s.z=d.z,s.y=d.y,s.dados=o,s.mapa=f,this.faixas||=o.faixas,this.viad&&(o.pilares=[],delete o.malhas.viaduto),s.ter=new Sr(o,u),s.mundo=new Is(o,s.ter,{...this.tex,mapa:f},this.q,{desl:new U(s.x,s.y,s.z),u:this.u,sc:this.sc,semBorda:!0,aos:!0,viad:this.viad}),s.sol=[],s.sol=[];let p=new Set;for(let x of s.ter.solidos.values())for(let g of x){if(p.has(g)||(p.add(g),pl(g.x+s.x,g.z+s.z)||this.viad?.cobre(g.x+s.x,g.z+s.z,.5)))continue;let m={x:g.x+s.x,z:g.z+s.z,r:g.r};s.sol.push(m),Qu(this.solidos,this.chave.bind(this),m)}if(c)for(let x of Np(s.mundo)){let g={x:x.x+s.x,z:x.z+s.z,r:x.r};s.sol.push(g),Qu(this.solidos,this.chave.bind(this),g)}s.nomes=o.nomes,s.pn=gt(o.pn,Int16Array);for(let x of s.mundo.partes){if(!n&&(await new Promise(g=>requestAnimationFrame(g)),this.Q.get(i)!==s))return;x()}s.mundo.cena.updateMatrixWorld(!0),s.mundo.cena.updateMatrixWorld=()=>{},this.cena.add(s.mundo.cena),s.pronto=!0,this.falhas.delete(i)}catch(o){console.warn("quadrado",i,o),this.Q.get(i)===s&&(s.mundo?this.descarta(i):this.Q.delete(i));let a=(this.falhas.get(i)?.[0]||0)+1;this.falhas.set(i,[a,performance.now()+Math.min(30,2**a)*1e3])}finally{this.fila.delete(i)}}descarta(e){let t=this.Q.get(e);if(t&&(this.Q.delete(e),!!t.mundo)){this.cena.remove(t.mundo.cena),t.mundo.cena.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose();for(let i of[n.material,n.customDepthMaterial].flat())i?.dispose?.()}),t.mapa.dispose(),t.mundo.piso?.dispose();for(let n of t.sol){let i=this.solidos.get(this.chave(n.x,n.z));if(i){let s=i.indexOf(n);s>=0&&i.splice(s,1)}}for(let n of t.sol)for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=this.solidos.get(this.chave(n.x+i*4,n.z+s*4));if(o){let a=o.indexOf(n);a>=0&&o.splice(a,1)}}}}pronto(e,t){return!!this.aqui(e,t)}montados(){return[...this.Q].filter(([,e])=>e.pronto).map(([e])=>e)}tempo(e){this.u.uTempo.value=e}corta(e){this.viad?.corta(e,this.raio+Gp);for(let t of this.Q.values())t.mundo&&(t.mundo.corta(e),t.mundo.arv&&(t.mundo.arv.visible=Math.hypot(t.x-e.x,t.z-e.z)<(this.q==="leve"?520:800)))}ruaAqui(e,t){let n=900,i="";for(let s of this.Q.values()){if(!s.pn||Math.abs(s.x-e)>300||Math.abs(s.z-t)>300)continue;let o=s.pn;for(let a=0;a<o.length;a+=3){let c=o[a]/20+s.x-e,l=o[a+1]/20+s.z-t,h=c*c+l*l;h<n&&(n=h,i=s.nomes[o[a+2]])}}return i}};function Qu(r,e,t){let n=new Set;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=t.x+i*t.r,a=t.z+s*t.r;n.add(e(o,a))}for(let i of n)(r.get(i)||r.set(i,[]).get(i)).push(t)}async function jo(r){let e=new Uint8Array(await r.slice(0,2).arrayBuffer()),t=e[0]===31&&e[1]===139?r.stream().pipeThrough(new DecompressionStream("gzip")):r.stream();return JSON.parse(await new Response(t).text())}var L1=2,N1=[2.6,2.6,2.6,2,1.7,1.6,1.4,1.2],Wp=5,Sl=class{constructor(e,t=()=>!0,n=null){this.chao=n,this.parado=this.re=this.tentou=this.livre=0,this.N=gt(e.n,Int16Array),this.P=gt(e.p,Int16Array);let i=gt(e.e,Int32Array);this.nomes=e.nomes,this.pode=t,this.E=[],this.sai=new Map,this.grade=new Map;for(let s=0;s<i.length;s+=7){let o={a:i[s],b:i[s+1],mao:i[s+2],cl:i[s+3],nome:i[s+4],p0:i[s+5],p1:i[s+6],id:s/7};this.E.push(o),(this.sai.get(o.a)||this.sai.set(o.a,[]).get(o.a)).push([o,1]),o.mao||(this.sai.get(o.b)||this.sai.set(o.b,[]).get(o.b)).push([o,-1]);for(let a=o.p0;a<o.p1;a++){let c=this.cel(this.P[2*a]/2,this.P[2*a+1]/2),l=this.grade.get(c)||this.grade.set(c,[]).get(c);l.at(-1)!==o&&l.push(o)}}this.pil=new Tr([]),this.rota=[],this.i=0,this.ultima=null}cel(e,t){return Math.floor(e/50)*1e5+Math.floor(t/50)}get pts(){return this.pil.pts}linha(e,t){let n=[];for(let i=e.p0;i<e.p1;i++)n.push([this.P[2*i]/2,this.P[2*i+1]/2]);return t>0?n:n.reverse()}perto(e,t,n,i=1,s=null){let o=1e9,a=null,c=Math.sin(n),l=Math.cos(n);for(let h=-i;h<=i;h++)for(let u=-i;u<=i;u++)for(let f of this.grade.get(this.cel(e+h*50,t+u*50))||[])if(!(s&&!s(f)))for(let d=f.p0;d<f.p1-1;d++){let p=this.P[2*d]/2,x=this.P[2*d+1]/2,g=this.P[2*d+2]/2,m=this.P[2*d+3]/2,_=g-p,y=m-x,v=_*_+y*y||1,T=Math.max(0,Math.min(1,((e-p)*_+(t-x)*y)/v)),E=Math.hypot(p+_*T-e,x+y*T-t),A=(_*c+y*l)/Math.sqrt(v),I=A>=0||f.mao?1:-1,M=E+(f.mao&&A<0?40:0)+(1-Math.abs(A))*4;M<o&&(o=M,a={a:f,s:I,p:d,t:T})}return a}chama(e){let t=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),n=t(e);return i=>t(this.nomes[i.nome]||"")===n}ruaPerto(e,t,n){let i=n&&this.chama(n);for(let[s,o]of[...i?[[1,i],[3,i]]:[],[1],[3],[8],[30]]){let a=this.perto(e,t,0,s,o);if(!a)continue;let c=this.P,l=a.p,h=[c[2*l]/2,c[2*l+1]/2],u=[c[2*l+2]/2,c[2*l+3]/2],f=[h[0]+(u[0]-h[0])*a.t,h[1]+(u[1]-h[1])*a.t];if(this.pode(...f))return f}return null}inicia(e,t,n,i){let s=i&&this.perto(e,t,n,1,this.chama(i))||this.perto(e,t,n);if(!s)return!1;let o=this.linha(s.a,s.s),a=s.s>0?s.p-s.a.p0:s.a.p1-2-s.p;return this.rota=[],this.ultima=[s.a,s.s],this.junta(o.slice(Math.max(0,a)),s.a,s.s),this.i=0,this.estende(),this.monta(),!0}junta(e,t,n){let i=t.mao?t.cl<Wp&&t.cl>1?.8:0:N1[t.cl],s=[];for(let a=0;a<e.length-1;a++){let[c,l]=e[a],[h,u]=e[a+1],f=Math.hypot(h-c,u-l);if(f<.01)continue;let d=Math.max(1,Math.round(f/L1)),p=-(u-l)/f,x=(h-c)/f;for(let g=0;g<d;g++)s.push([c+(h-c)*g/d+p*i,l+(u-l)*g/d+x*i,t.cl,p,x])}this.centra(s);let o=this.rota.length;this.rota.push(...s);for(let a=0;a<3;a++)for(let c=Math.max(1,o-6);c<Math.min(this.rota.length-1,o+6);c++){let l=this.rota[c-1],h=this.rota[c+1];this.rota[c]=[(l[0]+h[0]+2*this.rota[c][0])/4,(l[1]+h[1]+2*this.rota[c][1])/4,this.rota[c][2]]}}centra(e){let t=this.chao;if(!t)return;let n=(s,o)=>Math.min(t.borda(s,o),1.7)+Math.min(t.obstaculo(s,o),1.7),i=e.map(([s,o,,a,c])=>{if(!t.pronto(s,o)||t.temDeck(s,o))return 0;let l=n(s,o),h=0;if(l>=3.3)return 0;for(let u=.5;u<=5;u+=.5)for(let f of[u,-u]){let d=n(s+a*f,o+c*f)-.15*u;d>l+.05&&(l=d,h=f)}return h});for(let s=0;s<2;s++)i=i.map((o,a)=>{let c=0,l=0;for(let h=Math.max(0,a-2);h<=Math.min(i.length-1,a+2);h++)c+=i[h],l++;return c/l});e.forEach((s,o)=>{s[0]+=s[3]*i[o],s[1]+=s[4]*i[o]})}destrava(e,t){let n=Ct*8;if(this.re>0)return this.re-=n,{dir:-Math.sign(t.dir||1)*Math.min(1,Math.abs(t.dir)*2),gas:.55,freio:0,mao:0,re:1};if(Math.abs(e.vel)>2)return this.parado=0,(this.livre+=n)>4&&(this.tentou=0),t;if(this.livre=0,(this.parado+=n)<1.2)return t;if(this.parado=0,++this.tentou<=2)return this.re=1.3,t;this.tentou=0;let[i,s,o]=this.ponto(Math.min(this.rota.length-3,this.i+7));return e.poe(i,s,o,3),t}proxima(){let[e,t]=this.ultima,n=t>0?e.b:e.a,i=this.linha(e,t),[s,o]=i.at(-2)||i[0],[a,c]=i.at(-1),l=Math.atan2(a-s,c-o),h=(this.sai.get(n)||[]).filter(([d])=>d!==e);if(h=h.filter(([d,p])=>{let x=this.linha(d,p),g=x[Math.min(x.length-1,3)];return this.pode(g[0],g[1])}),!h.length)return this.pode(s,o)?[e,-t]:null;let u=h.map(([d,p])=>{let x=this.linha(d,p),[g,m]=x[0],[_,y]=x[Math.min(x.length-1,2)],v=Math.atan2(_-g,y-m)-l;return v=Math.atan2(Math.sin(v),Math.cos(v)),Math.exp(-v*v/.9)*(1+(6-d.cl)*.12)+.12}),f=Math.random()*u.reduce((d,p)=>d+p,0);for(let d=0;d<h.length;d++)if(f-=u[d],f<=0)return h[d];return h.at(-1)}estende(){let e=!1;for(;this.rota.length-this.i<150;){let t=this.proxima();if(!t)break;this.ultima=t,this.junta(this.linha(t[0],t[1]),t[0],t[1]),e=!0}return this.i>100&&(this.rota.splice(0,this.i-20),this.i=20,e=!0),e}monta(){let e=new Float32Array(this.rota.length*2);this.rota.forEach(([t,n],i)=>{e[2*i]=t,e[2*i+1]=n}),this.pil.pts=e,this.pil.i=this.i}classe(){return this.rota[Math.min(this.rota.length-1,this.i+5)]?.[2]??6}nome(){return this.nomes[this.ultima?.[0].nome]||""}acha(e,t){let n=this.pil.acha(e,t);return this.i=this.pil.i,n}ponto(e){return this.pil.ponto(e)}comando(e,t){(this.pil.pts.length<8||this.acha(e.p[0],e.p[2])>14)&&this.inicia(e.p[0],e.p[2],e.rumo),this.estende()&&this.monta();let n=this.classe()>=Wp?Math.min(t,32):t,i=this.pil.comando(e,n);return this.i=this.pil.i,this.destrava(e,i)}};var Zo=.9,U1=.85,Tl=.5,El=2.6,Zi=10,F1=5,ef=(r,e)=>(Math.floor(r/Zi)+3e3)*8e3+Math.floor(e/Zi)+3e3,Al=class{constructor(e){this.grade=new Map,this.pilares=[],this.passarelas=e.a||[];for(let t=0;t<e.t.length;t+=4)this.pilares.push(e.t.slice(t,t+4));this.l=e.v.map(t=>{let n=gt(t.p,Int16Array),i=n.length/6,s=(a,c,l=0)=>Float64Array.from({length:i},(h,u)=>n[6*u+a]/c+l),o={n:i,x:s(0,20,t.o[0]),z:s(1,20,t.o[1]),h:s(2,50),g:s(3,50),e:s(4,50),d:s(5,50),lig:[!!(t.f&1),!!(t.f&2)]};for(let a=0;a<i-1;a++){let c=Math.max(o.e[a],o.d[a],o.e[a+1],o.d[a+1])+F1,l=Math.min(o.x[a],o.x[a+1])-c,h=Math.max(o.x[a],o.x[a+1])+c,u=Math.min(o.z[a],o.z[a+1])-c,f=Math.max(o.z[a],o.z[a+1])+c;for(let d=Math.floor(l/Zi);d<=Math.floor(h/Zi);d++)for(let p=Math.floor(u/Zi);p<=Math.floor(f/Zi);p++){let x=ef(d*Zi,p*Zi);(this.grade.get(x)||this.grade.set(x,[]).get(x)).push([o,a])}}return o})}pedaco(e,t,n,i){let s=e.x[t+1]-e.x[t],o=e.z[t+1]-e.z[t],a=s*s+o*o||1,c=n-e.x[t],l=i-e.z[t],h=(c*s+l*o)/a,u=Math.max(0,Math.min(1,h)),f=h<0&&t===0&&!e.lig[0]||h>1&&t===e.n-2&&!e.lig[1],d=c*o-l*s>0,p=d?e.e:e.d,x=p[t]+u*(p[t+1]-p[t]),g=Math.hypot(c-s*u,l-o*u),m=e.h[t]+u*(e.h[t+1]-e.h[t]);return{d:e,i:t,h:m,f:m-e.g[t]-u*(e.g[t+1]-e.g[t]),m:f?-Math.max(.01,g):x-g}}todos(e,t,n=0){let i=this.grade.get(ef(e,t)),s=[];if(!i)return s;for(let[o,a]of i){let c=this.pedaco(o,a,e,t);if(c.m<-n)continue;let l=s.findIndex(h=>h.d===o&&Math.abs(h.h-c.h)<2);l<0?s.push(c):c.m>s[l].m&&(s[l]=c)}return s}em(e,t,n,i,s=0){let o=null,a=[];for(let u of this.todos(e,t,s))n<u.h-.9||i>u.h||(a.push(u),(!o||u.m>=0>(o.m>=0)||u.m>=0==o.m>=0&&Math.abs(n-u.h)<Math.abs(n-o.h))&&(o=u));if(!o)return null;let c=0,l=0,h=-9;for(let u of a)if(Math.abs(u.h-o.h)<1.6){let f=Math.max(u.m,0)+.001;c+=u.h*f,l+=f,h=Math.max(h,u.f<Tl?9:u.m)}return{d:o.d,h:c/l,lado:h}}muro(e,t,n=null,i=-1e4){let s=this.grade.get(ef(e,t)),o=99;if(!s)return o;for(let[a,c]of s){if(n?.includes(a))continue;let l=Math.min(a.h[c]-a.g[c],a.h[c+1]-a.g[c+1]),h=Math.max(a.h[c]-a.g[c],a.h[c+1]-a.g[c+1]);if(l<Tl||l>El)continue;let u=this.pedaco(a,c,e,t);h<El+1&&u.h-i>.35&&(o=Math.min(o,-u.m))}return o}entrando(e,t){return this.todos(e,t).filter(n=>n.f<Tl).map(n=>n.d)}cobre(e,t,n=0){return this.todos(e,t,n).length>0}geometrias(){let e=new Map,t=(i,s)=>{let o=Math.floor(i/500)+"_"+Math.floor(s/500);return e.get(o)||e.set(o,{x:(Math.floor(i/500)+.5)*500,z:(Math.floor(s/500)+.5)*500,pista:qp(),concreto:qp()}).get(o)};for(let i of this.l){let s=Array.from({length:i.n},(h,u)=>{let f=Math.max(0,u-1),d=Math.min(i.n-1,u+1),p=i.x[d]-i.x[f],x=i.z[d]-i.z[f],g=Math.hypot(p,x)||1;return[x/g,-p/g]}),o=[0];for(let h=1;h<i.n;h++)o.push(o[h-1]+Math.hypot(i.x[h]-i.x[h-1],i.z[h]-i.z[h-1]));let a=(h,u,f)=>[i.x[h]+s[h][0]*u,f,i.z[h]+s[h][1]*u],c=h=>i.h[h]-i.g[h],l=[1,-1].map(h=>Array.from({length:i.n},(u,f)=>{if(c(f)<Tl)return!0;let[d,,p]=a(f,h*((h>0?i.e:i.d)[f]-.1),0);return this.todos(d,p).some(x=>x.d!==i&&x.m>.3&&Math.abs(x.h-i.h[f])<1.6)}));for(let h=0;h<i.n-1;h++){let u=t(i.x[h],i.z[h]),f=h+1,d=.02,p=(_,y,v,T,E,A)=>wl(_,y,v,T,E,A);p(u.pista,a(h,i.e[h],i.h[h]+d),a(h,-i.d[h],i.h[h]+d),a(f,-i.d[f],i.h[f]+d),a(f,i.e[f],i.h[f]+d),[[o[h],0,i.e[h]+i.d[h]],[o[h],i.e[h]+i.d[h],i.e[h]+i.d[h]],[o[f],i.e[f]+i.d[f],i.e[f]+i.d[f]],[o[f],0,i.e[f]+i.d[f]]]);let x=Math.min(c(h),c(f))<El,g=_=>x?i.g[_]-1.2:i.h[_]-Zo;x||p(u.concreto,a(h,-i.d[h],i.h[h]-Zo),a(h,i.e[h],i.h[h]-Zo),a(f,i.e[f],i.h[f]-Zo),a(f,-i.d[f],i.h[f]-Zo),[[o[h],0],[o[h],6],[o[f],6],[o[f],0]]),[1,-1].forEach((_,y)=>{let v=_>0?i.e:i.d,T=l[y][h]||l[y][f],E=I=>i.h[I]+(T?0:U1),A=I=>[[o[I],g(I)],[o[I],E(I)]];if(p(u.concreto,a(h,_*v[h],g(h)),a(h,_*v[h],E(h)),a(f,_*v[f],E(f)),a(f,_*v[f],g(f)),[A(h)[0],A(h)[1],A(f)[1],A(f)[0]]),!T){let I=M=>_*(v[M]-.22);p(u.concreto,a(h,I(h),i.h[h]),a(h,I(h),E(h)),a(f,I(f),E(f)),a(f,I(f),i.h[f]),[[o[h],i.h[h]],[o[h],E(h)],[o[f],E(f)],[o[f],i.h[f]]]),p(u.concreto,a(h,I(h),E(h)),a(h,_*v[h],E(h)),a(f,_*v[f],E(f)),a(f,I(f),E(f)),[[o[h],0],[o[h],.22],[o[f],.22],[o[f],0]])}});let m=h>0&&Math.min(c(h-1),c(h))<El;h>0&&m!==x&&p(u.concreto,a(h,-i.d[h],i.g[h]-1.2),a(h,i.e[h],i.g[h]-1.2),a(h,i.e[h],i.h[h]-.02),a(h,-i.d[h],i.h[h]-.02),[[0,i.g[h]],[i.e[h]+i.d[h],i.g[h]],[i.e[h]+i.d[h],i.h[h]],[0,i.h[h]]])}for(let[h,u]of[[0,0],[i.n-1,1]])if(i.lig[u]){let f=t(i.x[h],i.z[h]),d=Math.min(i.e[h],i.d[h]),p=i.h[h]+.005;for(let x=0;x<12;x++){let g=m=>[i.x[h]+d*Math.cos(m*Math.PI/6),p,i.z[h]+d*Math.sin(m*Math.PI/6)];wl(f.pista,[i.x[h],p,i.z[h]],g(x),g(x+1),g(x+1),[[0,9,99],[0,9,99],[0,9,99],[0,9,99]])}}}for(let[i,s,o,a]of this.pilares){let c=t(i,s).concreto;for(let l=0;l<12;l++){let h=(u,f)=>[i+.55*Math.cos(u*Math.PI/6),f,s+.55*Math.sin(u*Math.PI/6)];wl(c,h(l,o),h(l,a),h(l+1,a),h(l+1,o),[[l*.29,o],[l*.29,a],[l*.29+.29,a],[l*.29+.29,o]])}}let n=this.passarelas;for(let i=0;i<n.length;i+=9){let s=t(n[i],n[i+2]).concreto,o=[0,3,6].map(a=>[n[i+a],n[i+a+1],n[i+a+2]]);wl(s,o[0],o[1],o[2],o[2],o.map(a=>[a[0]+a[2],a[1]]).concat([[0,0]]))}return[...e.values()]}monta(e,t){this.cena=new dt,this.blocos=[];let n={vert:"attribute vec3 aV; varying vec3 vV;",vertCorpo:"vV=aV;"},i=a=>Object.fromEntries(Object.entries(a).map(([c,l])=>[c,{value:t[l]}])),s=e.material(`
      vec2 p=vP.xz; vec4 a=tx(tA,p*.28); vec3 an=tx(tAn,p*.28).rgb; float gr=fbm(p*.35+40.); cor=a.rgb*vec3(.50,.50,.505)*(.80+.42*gr); rel=(an.rg-.5)*vec2(1.3,-1.3); asp=.86;
      float w=vV.z, l=vV.y, aa=fwidth(l)+.01; float junta=smoothstep(.10,.04,abs(mod(vV.x,27.)-13.5)); cor*=1.-.6*junta*step(w,90.);
      float n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx; float linha=smoothstep(.07+aa,.07,min(abs(l-.45),abs(w-.45-l)));
      float meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.06+aa,.06,meio); cor=mix(cor,vec3(.62,.62,.60)*(.7+.5*a.r),max(linha,d0)*.85*step(w,90.));
    `,{...n,vert:n.vert,uniforms:i({tA:"asfalto",tAn:"asfalto_n"}),decl:"varying vec3 vV; uniform sampler2D tA,tAn;",side:wt}),o=e.material("vec2 u=vV.xy; vec4 c=tx(tC,u*.2); cor=c.rgb*vec3(1.9,2.0,2.1); cor*=.62+.6*fbm(vec2(u.x*.8,u.y*.15)); cor*=1.-.25*smoothstep(.03,.0,abs(mod(u.x,6.)-3.)); asp=.92; relN=vec3(0.,(texture2D(tCn,u*.2).g-.5)*.6,0.);",{...n,uniforms:i({tC:"concreto",tCn:"concreto_n"}),decl:"varying vec3 vV; uniform sampler2D tC,tCn;",side:wt});for(let a of this.geometrias())for(let[c,l]of[[a.pista,s],[a.concreto,o]])if(c.p.length){let h=new rt;h.setAttribute("position",new Je(c.p.map((f,d)=>d%3===0?f-a.x:d%3===2?f-a.z:f),3)),h.setAttribute("normal",new Je(c.n,3)),h.setAttribute("aV",new Je(c.v,3));let u=new Qe(h,l);u.position.set(a.x,0,a.z),u.updateMatrix(),u.matrixAutoUpdate=!1,u.castShadow=u.receiveShadow=!0,this.blocos.push(u),this.cena.add(u)}return this.cena}corta(e,t){for(let n of this.blocos||[])n.visible=Math.hypot(n.position.x-e.x,n.position.z-e.z)<t+350}},qp=()=>({p:[],n:[],v:[]});function wl(r,e,t,n,i,s){let o=(a,c,l,h)=>{let u=c[0]-a[0],f=c[1]-a[1],d=c[2]-a[2],p=l[0]-a[0],x=l[1]-a[1],g=l[2]-a[2],m=[f*g-d*x,d*p-u*g,u*x-f*p],_=Math.hypot(...m);if(!(_<1e-6)){m=m.map(y=>y/_),m[1]<-.5&&r.cima&&(m=m.map(y=>-y));for(let[y,v]of[[a,h[0]],[c,h[1]],[l,h[2]]])r.p.push(...y),r.n.push(...m),r.v.push(v[0],v[1],v[2]??0)}};o(e,t,n,s),o(e,n,i,[s[0],s[2],s[3]])}var Ds=(r,e,t)=>Math.min(t,Math.max(e,r)),Xp=r=>Math.atan2(Math.sin(r),Math.cos(r));var O1={fora:[1/0,-.22,1.2],dentro:[2.5,-.7,.8],capo:[1.5,-.5,.6]},Rl=class{constructor(e=()=>null,t=()=>{}){this.guarda=e,this.avisa=t,this.visao="fora",this.alvoG=this.alvoA=this.giro=this.alt=0,this.parada=99,this.tras=!1,this.preso=!1,this.folga=1,this.alvoZ=this.z=Ds(+e("camdist")||1,.55,3)}gira(e,t,n=1){let[i,s,o]=O1[this.visao];this.alvoG=Ds(this.alvoG-e*.0032*n,-i,i),this.alvoA=Ds(this.alvoA+t*.0032*.8*n,s,o),this.parada=0}zoom(e){this.alvoZ=Ds(this.alvoZ*e,.55,3),this.guarda("camdist",this.alvoZ.toFixed(2))}centra(){this.giro=Xp(this.giro),this.alvoG=this.alvoA=0}muda(e){this.visao=e,this.giro=this.alt=this.alvoG=this.alvoA=0}quadro(e,t,n,i){let s=a=>Math.abs(a||0)>.14?a:0;if(i&&i.axes.length>3&&(s(i.axes[2])||s(i.axes[3]))&&this.gira(s(i.axes[2])*e*800,s(i.axes[3])*e*600),(this.parada+=e)>3&&!this.segura&&!n&&t>3&&(this.alvoG||this.alvoA)){if(Math.abs(this.alvoG)>Math.PI){let c=Xp(this.alvoG);this.giro+=c-this.alvoG,this.alvoG=c}let a=Math.exp(-e*1.6);this.alvoG*=a,this.alvoA*=a,Math.abs(this.alvoG)+Math.abs(this.alvoA)<.002&&(this.alvoG=this.alvoA=0)}let o=1-Math.exp(-e*22);this.giro+=(this.alvoG-this.giro)*o,this.alt+=(this.alvoA-this.alt)*o,this.z+=(this.alvoZ-this.z)*(1-Math.exp(-e*12))}get olhar(){return this.tras?Math.PI:this.giro}get altura(){return this.tras?0:this.alt}livre(e,t,n,i){let s=1,o=i.distanceTo(n),a=Math.ceil(o/.4);if(i.y-n.y<9&&!t.deck?.(n.x,n.z))for(let c=1;c<=a;c++){let l=c/a;if(l*o>1.2&&t.obstaculo(n.x+(i.x-n.x)*l,n.z+(i.z-n.z)*l)<.45){s=Math.min(1,Math.max(2.6/o,(c-1)/a));break}}return this.folga=s<this.folga?s:this.folga+(s-this.folga)*(1-Math.exp(-e*3)),this.folga}liga(e,t){let n=null,i=0,s=0,o=0,a=()=>{n=null,this.segura=!1,e.classList.remove("arrasta")};e.addEventListener("contextmenu",c=>c.preventDefault()),addEventListener("wheel",c=>{e.contains(c.target)&&(c.preventDefault(),t()&&this.zoom(Math.exp(Ds(c.deltaY*(c.deltaMode?30:1),-120,120)*.0014)))},{passive:!1}),e.addEventListener("pointerdown",c=>{if(!(n!==null||!t())){if(c.button===1)return c.preventDefault(),this.centra();n=c.pointerId,i=c.clientX,s=c.clientY,o=0,this.segura=!0,this.preso||e.classList.add("arrasta")}}),addEventListener("pointermove",c=>{if(this.preso){c.pointerType==="mouse"&&this.gira(Ds(c.movementX,-200,200),Ds(c.movementY,-200,200),.8);return}if(c.pointerId!==n)return;let l=c.clientX-i,h=c.clientY-s;i=c.clientX,s=c.clientY,o+=Math.hypot(l,h),this.gira(l,h,c.pointerType==="mouse"?1.3:1.9)}),addEventListener("pointerup",c=>{if(c.pointerId===n&&(a(),!(c.pointerType!=="mouse"||c.button!==0))){if(this.preso)document.exitPointerLock();else if(o<5)try{e.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}),addEventListener("pointercancel",c=>{c.pointerId===n&&a()}),addEventListener("blur",()=>{a(),this.tras=!1}),document.addEventListener("pointerlockchange",()=>{this.preso=document.pointerLockElement===e,this.avisa(this.preso)})}};var B1=new Set(["de","da","do","das","dos","e","mg","minas","gerais","brasil","no","numero","belo","horizonte","bh"]),$o=new Set(["rua","avenida","praca","alameda","travessa","rodovia","estrada","beco","viaduto","largo","bairro"]),z1={r:"rua",av:"avenida",ave:"avenida",pc:"praca",pca:"praca",al:"alameda",tv:"travessa",trav:"travessa",rod:"rodovia",est:"estrada",bc:"beco",dr:"doutor",dra:"doutora",prof:"professor",profa:"professora",sta:"santa",sto:"santo",cel:"coronel",pres:"presidente",gov:"governador",eng:"engenheiro",pe:"padre",gal:"general",cap:"capitao",sen:"senador",dep:"deputado",des:"desembargador",min:"ministro",vl:"vila",jd:"jardim"},k1=r=>r.replace(/ph/g,"f").replace(/th/g,"t").replace(/z/g,"s").replace(/y/g,"i").replace(/([a-z])\1/g,"$1"),H1=r=>r.replace(/\b\d{5}-?\d{3}\b/g," ").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(e=>z1[e]??e),tf=r=>{let e=H1(r),t=e.filter(n=>!B1.has(n));return(t.length?t:e).map(n=>$o.has(n)?n:k1(n))};function V1(r){let e=[],t=0,n=0,i=0;for(let s=0;s<r.length;s+=3)t+=r[s],n+=r[s+1],i+=r[s+2],e.push({num:t,x:n,z:i});return e}function G1(r,e){let t=[...r.nome],n=0,i=0,s=null;for(let o of e){let a=/^\d+$/.test(o),c=t.indexOf(o),l=c>=0||a?c:t.findIndex(h=>h.startsWith(o));if(l>=0)t.splice(l,1),n+=c>=0?10:6,i++;else if(r.tipos.includes(o))n+=4;else if(a)s??=+o;else if($o.has(o))n-=4;else if(r.lugar.some(h=>h.startsWith(o)))n+=3;else return null}return i?{pontos:n-3*t.length,pedido:s}:null}function nf(r,e=[]){let t=(i,s,o,a)=>{let c=tf(s);return{tipo:i,n:s,sub:o,d:a,tipos:i==="bairro"?["bairro"]:c.filter(l=>$o.has(l)),nome:c.filter(l=>!$o.has(l)),lugar:i==="rua"?tf(o):[]}},n=[...e.map(([i,s,o])=>t("bairro",i,"bairro",[s,o])),...(r?.lugares||[]).map(([i,s,o,a])=>t("lugar",i,s,[o,a])),...(r?.ruas||[]).map(([i,s,o])=>t("rua",i,s,o))];return i=>{let s=tf(i);if(!s.some(a=>a.length>=2&&!$o.has(a)))return[];let o=[];for(let a of n){let c=G1(a,s);!c||c.pedido!==null&&a.tipo!=="rua"||o.push({it:a,pedido:c.pedido,pontos:c.pontos+(a.tipo==="rua"?Math.min(2,a.d.length/600):a.tipo==="lugar"?3.5:3)})}return o.sort((a,c)=>c.pontos-a.pontos).slice(0,500).map(({it:a,pedido:c,pontos:l})=>{if(a.tipo!=="rua")return{nome:a.n,sub:a.sub,x:a.d[0],z:a.d[1],pontos:l};let h=V1(a.d),u=c===null?h[h.length>>1]:h.reduce((p,x)=>Math.abs(x.num-c)<Math.abs(p.num-c)?x:p),f=c===null?0:Math.abs(u.num-c),d=[f?u.num?`o ${c} n\xE3o aparece; o mais perto \xE9 o ${u.num}`:"rua sem numera\xE7\xE3o":"",a.sub].filter(Boolean).join(" \xB7 ");return{nome:a.n+(c!==null&&u.num?", "+u.num:""),sub:d,x:u.x,z:u.z,rua:a.n,pontos:l-(f?2+Math.min(5,f/50):0)}}).sort((a,c)=>c.pontos-a.pontos).slice(0,7)}}var Yp=[4,4,3.4,3,2.6,2,1.6,1.3],W1=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],q1=4,jp=9,X1=`#mapao{position:fixed;inset:0;z-index:20;background:#1d2026;pointer-events:auto;opacity:1}#mapao canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#mapao canvas:active{cursor:grabbing}
#mapao .topo{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:12px;right:12px;display:flex;gap:8px;max-width:560px;margin:0 auto}#mapao .busca{flex:1;min-width:0;position:relative}
#mapao input{width:100%;height:48px;padding:0 14px;border:0;border-radius:10px;font:700 16px Overpass,system-ui,sans-serif;background:#fff;color:#111214;user-select:text;-webkit-user-select:text}#mapao input::placeholder{color:#5c616b;opacity:1}#mapao input:focus-visible{outline:3px solid var(--lar,#ff6a13)}
#mapao button{min-width:48px;height:48px;padding:0 14px;border-radius:10px;background:#0b0d11;color:#fff;pointer-events:auto}
#mapao ul{position:absolute;top:54px;left:0;right:0;margin:0;padding:0;list-style:none;background:#fff;color:#111214;border-radius:10px;overflow:auto;max-height:min(420px,calc(100dvh - 90px));box-shadow:0 8px 30px rgba(0,0,0,.5)}#mapao li{min-height:48px;padding:8px 14px;cursor:pointer;font-weight:700;line-height:1.25}#mapao li+li{border-top:1px solid #e4e6ea}#mapao li small{display:block;font-weight:500;font-size:14px;color:#4b505a}#mapao li[aria-selected=true]{background:#ffe3d1}#mapao li.nada{cursor:default;font-weight:500}
#mapao .zoom{position:absolute;right:12px;bottom:calc(env(safe-area-inset-bottom) + 16px);display:grid;gap:8px}#mapao .zoom button{font-size:24px;padding:0}#mapao .zoom svg{width:22px;height:22px;display:block;margin:auto}
@media(max-width:560px){#mapao .topo{left:8px;right:8px}}`,Bn=(r,e={},...t)=>{let n=Object.assign(document.createElement(r),e);return n.append(...t),n},Cl=class{constructor({nav:e,cid:t,indice:n,bairros:i,vai:s,enderecos:o,seta:a}){Object.assign(this,{nav:e,cid:t,bairros:i,vai:s,enderecos:o,seta:a,tela:null,busca:null}),document.head.append(Bn("style",{textContent:X1}));let c=t;this.lim=[c.ox-c.cx,c.cy-c.y1,c.x1-c.cx,c.cy-c.oy],this.quads=n.map(h=>{let[u,f]=h.split("_").map(Number);return[c.ox+u*c.lado-c.cx,c.cy-c.oy-(f+1)*c.lado]});let l=e.P;this.ar=Yp.map(()=>[]);for(let h of e.E){let u=1e9,f=1e9,d=-1e9,p=-1e9;for(let x=h.p0;x<h.p1;x++){let g=l[2*x]/2,m=l[2*x+1]/2;u=Math.min(u,g),d=Math.max(d,g),f=Math.min(f,m),p=Math.max(p,m)}this.ar[Math.min(7,h.cl)].push({a:h,x0:u,z0:f,x1:d,z1:p})}}abre(e){if(this.tela)return;this.onde=e,this.cv=Bn("canvas",{title:"Toque onde quer dirigir"}),this.cx=this.cv.getContext("2d"),this.campo=Bn("input",{type:"search",placeholder:"Rua e n\xFAmero, bairro ou lugar",autocomplete:"off",spellcheck:!1,enterKeyHint:"go"}),this.lista=Bn("ul",{id:"achados",hidden:!0});for(let[c,l]of Object.entries({role:"combobox","aria-label":"Buscar endere\xE7o, bairro ou lugar","aria-controls":"achados","aria-expanded":"false"}))this.campo.setAttribute(c,l);this.lista.setAttribute("role","listbox");let t=(c,l,h)=>{let u=Bn("button",{type:"button",innerHTML:c,onclick:h});return u.setAttribute("aria-label",l),u},n=c=>this.zoom(c,innerWidth/2,innerHeight/2);this.tela=Bn("div",{id:"mapao"},this.cv,Bn("div",{className:"zoom"},t("+","Aproximar",()=>n(1.8)),t("\u2212","Afastar",()=>n(1/1.8)),t('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="6"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/></svg>',"Onde estou",()=>{[this.x,this.z]=this.onde,this.s=Math.max(this.s,.35),this.pede()})),Bn("div",{className:"topo"},Bn("div",{className:"busca"},this.campo,this.lista),t("Fechar","Fechar o mapa",()=>this.fecha()))),document.body.append(this.tela),this.gestos(),this.digita(),this.redim=()=>this.ajusta(),addEventListener("resize",this.redim);let[i,s,o,a]=this.lim;this.x=(i+o)/2,this.z=(s+a)/2,this.s=0,this.ajusta(),this.enderecos().then(c=>this.busca=nf(c,this.bairros)).catch(()=>this.busca=nf(null,this.bairros)).then(()=>{this.tela&&this.campo.value&&this.mostra()})}fecha(){if(!this.tela)return;let e=this.tela;this.tela=null,removeEventListener("resize",this.redim),cancelAnimationFrame(this.raf),this.raf=0,e.remove()}ajusta(){let e=this.dpr=Math.min(2,devicePixelRatio||1),[t,n,i,s]=this.lim;this.W=innerWidth,this.H=innerHeight,this.cv.width=this.W*e,this.cv.height=this.H*e,this.min=Math.min((this.W-24)/(i-t),(this.H-96)/(s-n)),this.s=Math.max(this.s,this.min),this.pede()}mundo(e,t){return[this.x+(e-this.W/2)/this.s,this.z+(t-this.H/2)/this.s]}zoom(e,t,n){let[i,s]=this.mundo(t,n);this.s=Math.min(q1,Math.max(this.min,this.s*e)),this.x=i-(t-this.W/2)/this.s,this.z=s-(n-this.H/2)/this.s,this.pede()}gestos(){let e=this.cv,t=new Map,n=0;e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Math.exp(-Math.max(-120,Math.min(120,s.deltaY*(s.deltaMode?30:1)))*.0032),s.clientX,s.clientY)},{passive:!1}),e.addEventListener("pointerdown",s=>{e.setPointerCapture(s.pointerId),t.size||(n=0),t.set(s.pointerId,[s.clientX,s.clientY]),t.size>1&&(n=99),this.campo.blur(),this.lista.hidden=!0}),e.addEventListener("pointermove",s=>{let o=t.get(s.pointerId);if(!o)return;let a=[s.clientX,s.clientY],c=a[0]-o[0],l=a[1]-o[1];if(n+=Math.hypot(c,l),t.size===1){t.set(s.pointerId,a),n>jp&&(this.x-=c/this.s,this.z-=l/this.s,this.pede());return}let h=[...t].find(([d])=>d!==s.pointerId)[1],u=Math.hypot(o[0]-h[0],o[1]-h[1]),f=Math.hypot(a[0]-h[0],a[1]-h[1]);t.set(s.pointerId,a),this.x-=c/2/this.s,this.z-=l/2/this.s,u>5&&this.zoom(f/u,(a[0]+h[0])/2,(a[1]+h[1])/2)});let i=s=>{if(!t.delete(s.pointerId)||t.size||s.type!=="pointerup"||n>jp)return;let[o,a]=this.mundo(s.clientX,s.clientY);this.vaiPara({x:o,z:a})};for(let s of["pointerup","pointercancel"])e.addEventListener(s,i)}vaiPara(e){this.fecha(),this.vai(e.x,e.z,e)}digita(){let e=this.campo,t;e.addEventListener("input",()=>{clearTimeout(t),t=setTimeout(()=>this.tela&&this.mostra(),90)}),e.addEventListener("focus",()=>{e.value&&this.mostra()});for(let n of["keyup","keypress"])e.addEventListener(n,i=>i.stopPropagation());e.addEventListener("keydown",n=>{if(n.stopPropagation(),n.key==="Escape")return this.fecha();if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let i=this.achados?.length||0;i&&this.marca((this.sel+(n.key==="ArrowDown"?1:i-1))%i)}if(n.key==="Enter"){clearTimeout(t);let i=this.sel;this.mostra();let s=this.achados?.[i]||this.achados?.[0];s&&this.vaiPara(s)}})}mostra(){let e=this.campo.value.trim(),t=this.lista,n=i=>t.replaceChildren(Bn("li",{className:"nada",textContent:i}));if(this.achados=[],this.sel=0,t.hidden=e.length<2,this.campo.setAttribute("aria-expanded",!t.hidden),!t.hidden){if(!this.busca)return n("Carregando os endere\xE7os\u2026");if(this.achados=this.busca(e),!this.achados.length)return n("N\xE3o achei. Confira o nome ou toque no mapa.");t.replaceChildren(...this.achados.map((i,s)=>{let o=Bn("li",{id:"ach"+s,onclick:()=>this.vaiPara(i)},i.nome,Bn("small",{textContent:i.sub}));return o.setAttribute("role","option"),o})),this.marca(0)}}marca(e){this.sel=e,[...this.lista.children].forEach((t,n)=>t.setAttribute("aria-selected",n===e)),this.campo.setAttribute("aria-activedescendant","ach"+e),this.lista.children[e]?.scrollIntoView({block:"nearest"})}pede(e=!1){this.tela&&(clearTimeout(this.fim),e||(this.fim=setTimeout(()=>this.pede(!0),140)),this.raf||=requestAnimationFrame(()=>{this.raf=0,this.tela&&this.desenha(e)}))}desenha(e){let[t,n,i,s]=this.lim;this.x=Math.min(i,Math.max(t,this.x)),this.z=Math.min(s,Math.max(n,this.z)),this.s<=this.min*1.001&&(this.x=(t+i)/2,this.z=(n+s)/2-30/this.s);let o=this.cx,a=this.dpr,c=this.s,l=c*a,h=this.nav.P,[u,f]=this.mundo(0,0),[d,p]=this.mundo(this.W,this.H),x=T=>T.x1>u&&T.x0<d&&T.z1>f&&T.z0<p,g=this.cid.lado;o.setTransform(1,0,0,1,0,0),o.fillStyle="#1d2026",o.fillRect(0,0,this.cv.width,this.cv.height),o.fillStyle="#34383f";for(let[T,E]of this.quads)T+g>u&&T<d&&E+g>f&&E<p&&o.fillRect((T-u)*l,(E-f)*l,g*l+1,g*l+1);o.lineCap=o.lineJoin="round";let m=Math.min(1,Math.max(0,Math.log(c/.03)/Math.log(40)));for(let T=7;T>=0;T--)if(!(!e&&c<.12&&T>4)){o.strokeStyle=W1[T],o.globalAlpha=T<5?.95:.45+.5*m,o.lineWidth=Math.max(.6,Yp[T]*(.35+1.1*m)*a,(T<5?9:6)*l*m),o.beginPath();for(let E of this.ar[T])if(x(E))for(let A=E.a.p0;A<E.a.p1;A++){let I=(h[2*A]/2-u)*l,M=(h[2*A+1]/2-f)*l;A===E.a.p0?o.moveTo(I,M):o.lineTo(I,M)}o.stroke()}o.globalAlpha=1,o.textAlign="center",o.textBaseline="middle";let _=[],y=(T,E,A,I)=>_.some(M=>Math.abs(M[0]-T)<M[2]+A&&Math.abs(M[1]-E)<M[3]+I)?!1:(_.push([T,E,A,I]),!0),v=(T,E,A,I=0)=>{o.save(),o.translate(E,A),o.rotate(I),o.strokeStyle="rgba(16,18,22,.88)",o.lineWidth=3.5*a,o.strokeText(T,0,0),o.fillText(T,0,0),o.restore()};if(this.onde&&this.seta(o,(this.onde[0]-u)*l,(this.onde[1]-f)*l,this.onde[2],10*a),o.fillStyle="#fff",o.font=`700 ${Math.round((12+4*m)*a)}px Overpass, system-ui, sans-serif`,c<1.2)for(let[T,E,A,I]of this.bairros){if(Math.sqrt(I)*100*c<24)break;let M=(E-u)*l,S=(A-f)*l,P=o.measureText(T).width/2+5*a;M>P&&M<this.cv.width-P&&S>0&&S<this.cv.height&&y(M,S,P,10*a)&&v(T,M,S)}if(c>.3&&e){o.font=`500 ${13*a}px Overpass, system-ui, sans-serif`,o.fillStyle="#ffe9c9";let T=new Map;this.ar.forEach((E,A)=>{if(c>(A<5?.3:.7))for(let I of E)x(I)&&this.nomeDaRua(I,o,l,u,f,T,y,v)})}}nomeDaRua({a:e},t,n,i,s,o,a,c){let l=this.nav.nomes[e.nome];if(!l)return;let h=this.nav.P,u=this.dpr,f=0,d=0;for(let E=e.p0;E<e.p1-1;E++){let A=Math.hypot(h[2*E+2]-h[2*E],h[2*E+3]-h[2*E+1]);A>f&&(f=A,d=E)}let p=t.measureText(l).width;if(f/2*n<p*.8)return;let x=((h[2*d]+h[2*d+2])/4-i)*n,g=((h[2*d+1]+h[2*d+3])/4-s)*n,m=o.get(l)||[];if(m.some(([E,A])=>Math.hypot(E-x,A-g)<320*u))return;let _=Math.atan2(h[2*d+3]-h[2*d+1],h[2*d+2]-h[2*d]);_>Math.PI/2&&(_-=Math.PI),_<-Math.PI/2&&(_+=Math.PI);let y=Math.abs(Math.cos(_)),v=Math.abs(Math.sin(_)),T=8*u;a(x,g,p/2*y+T*v,p/2*v+T*y)&&(o.set(l,[...m,[x,g]]),c(l,x,g,_))}};var Pl=[130,220,380,650,1100],Zp=[4,4,3.4,3,2.6,2,1.6,1.3],Y1=["#ffd27a","#ffd27a","#f4f1ea","#f4f1ea","#d8d4cc","#b9b5ad","#a19d96","#8f8b85"],Il=class{constructor(e,t,n,i,s,o,a){this.nav=e,this.t=9,this.guarda=a,this.z=Pl[+a("zoom")]&&a("zoom")!==null?+a("zoom"):2,this.mapa=new Cl({nav:e,cid:t,indice:n,bairros:s,vai:i,enderecos:o,seta:$p});let c=matchMedia("(pointer: coarse)").matches,l=c?104:168;this.cv=Object.assign(document.createElement("canvas"),{width:l*2,height:l*2,title:"Abrir o mapa de BH"}),Object.assign(this.cv.style,{position:"fixed",width:l+"px",height:l+"px",borderRadius:"50%",cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.45)",border:"2px solid rgba(255,255,255,.75)",background:"#2b2f36",...c?{left:"12px",top:"calc(env(safe-area-inset-top) + 64px)"}:{right:"16px",bottom:"16px"}}),this.cv.className="ui",this.cv.addEventListener("click",()=>this.mapa.abre(this.ultimo)),this.cv.addEventListener("wheel",f=>{f.preventDefault(),Math.abs(this.roda=(this.roda||0)+f.deltaY)>60&&(this.zoom(Math.sign(this.roda)),this.roda=0)},{passive:!1});let h=document.getElementById("aviso");h?h.before(this.cv):document.body.append(this.cv),this.cx=this.cv.getContext("2d");let u=document.createElement("div");u.className="ui",Object.assign(u.style,{position:"fixed",display:"grid",gap:"6px",...c?{left:l+20+"px",top:"calc(env(safe-area-inset-top) + 70px)"}:{right:l+26+"px",bottom:"52px"}}),this.bts=[["+","Aproximar o mapa",-1],["\u2212","Afastar o mapa",1]].map(([f,d,p])=>{let x=Object.assign(document.createElement("button"),{type:"button",textContent:f,onclick:()=>{this.zoom(p),x.blur()}});return x.setAttribute("aria-label",d),Object.assign(x.style,{width:"44px",height:"44px",borderRadius:"50%",background:"rgba(12,14,18,.72)",fontSize:"22px",padding:0}),u.append(x),x}),this.cv.before(u),this.zoom(0)}zoom(e){this.z=Math.min(Pl.length-1,Math.max(0,this.z+e)),this.t=9,e&&this.guarda("zoom",this.z),this.bts.forEach((t,n)=>t.style.opacity=this.z===(n?Pl.length-1:0)?.4:1)}quadro(e,t,n,i){if((this.t+=e)<1/6)return;this.t=0;let s=Pl[this.z],o=this.cx,a=this.cv.width,c=a/2/s,l=Math.min(1.5,Math.max(.55,(380/s)**.6)),h=this.nav.P;o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(a/2,a/2,a/2,0,7),o.clip(),o.fillStyle="#2b2f36",o.fillRect(0,0,a,a),o.lineCap=o.lineJoin="round";let u=new Set,f=Zp.map(()=>[]);for(let d=-s;d<=s+50;d+=50)for(let p=-s;p<=s+50;p+=50)for(let x of this.nav.grade.get(this.nav.cel(t+d,n+p))||[])u.has(x.id)||(u.add(x.id),f[Math.min(7,x.cl)].push(x));for(let d=7;d>=0;d--){o.strokeStyle=Y1[d],o.lineWidth=Zp[d]*l*a/200,o.beginPath();for(let p of f[d])for(let x=p.p0;x<p.p1;x++){let g=a/2+(h[2*x]/2-t)*c,m=a/2+(h[2*x+1]/2-n)*c;x===p.p0?o.moveTo(g,m):o.lineTo(g,m)}o.stroke()}$p(o,a/2,a/2,i,a/18),o.restore()}onde(e,t,n){this.ultimo=[e,t,n],this.mapa.onde=this.ultimo}some(e){this.cv.style.display=e?"none":""}};function $p(r,e,t,n,i){let s=Math.sin(n),o=Math.cos(n);r.beginPath(),r.moveTo(e+s*i*1.3,t+o*i*1.3),r.lineTo(e-s*i*.8+o*i*.8,t-o*i*.8-s*i*.8),r.lineTo(e-s*i*.35,t-o*i*.35),r.lineTo(e-s*i*.8-o*i*.8,t-o*i*.8+s*i*.8),r.closePath(),r.fillStyle="#ff7a1a",r.strokeStyle="#fff",r.lineWidth=i/4,r.fill(),r.stroke()}var Dl=class{constructor(e,t){let[n,i]=e.n,s=gt(e.h,Int16Array),o=new Float32Array(n*i*3),a=new Uint32Array((n-1)*(i-1)*6);for(let d=0;d<i;d++)for(let p=0;p<n;p++){let x=d*n+p;o[3*x]=e.x0+p*e.passo,o[3*x+1]=s[x]/10-1,o[3*x+2]=e.z0+d*e.passo}let c=0;for(let d=0;d<i-1;d++)for(let p=0;p<n-1;p++){let x=d*n+p,g=x+1,m=x+n,_=m+1;a.set([x,m,g,g,m,_],c),c+=6}let l=16,h=[];for(let d=0;d<i-1;d+=l)for(let p=0;p<n-1;p+=l)h.push([d,p]);let u=new rt;u.setAttribute("position",new yt(o,3)),u.setIndex(new yt(a,1)),u.computeVertexNormals(),this.c=t,this.nx=Math.round((t.x1-t.ox)/t.lado),this.ny=Math.round((t.y1-t.oy)/t.lado),this.mask=new qt(new Uint8Array(this.nx*this.ny),this.nx,this.ny,qi),this.mask.needsUpdate=!0;let f=new ki({color:8157807});f.onBeforeCompile=d=>{Object.assign(d.uniforms,{uMask:{value:this.mask},uGrade:{value:new at(t.cx-t.ox,t.cy-t.oy,t.lado,0)},uN:{value:new Re(this.nx,this.ny)}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMundo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMundo = (modelMatrix * vec4(position, 1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMundo; uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN;`).replace("void main() {",`void main() {
  vec2 q = floor(vec2(vMundo.x + uGrade.x, uGrade.y - vMundo.z) / uGrade.z);
  if (texture2D(uMask, (q + .5) / uN).r > .5) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .85 + .3 * fract(sin(dot(floor(vMundo.xz / 37.), vec2(12.9898, 78.233))) * 43758.5453);`)},f.customProgramCacheKey=()=>"horizonte",this.cena=new dt,this.chaves="";for(let[d,p]of h){let x=[],g=new Gt,m=new U;for(let v=d;v<Math.min(i-1,d+l);v++){let T=(v*(n-1)+p)*6,E=(v*(n-1)+Math.min(n-1,p+l))*6;for(let A=T;A<E;A++)x.push(a[A]),g.expandByPoint(m.fromArray(o,a[A]*3))}let _=new rt;_.setAttribute("position",u.attributes.position),_.setAttribute("normal",u.attributes.normal),_.setIndex(new yt(new Uint32Array(x),1)),_.boundingBox=g,_.boundingSphere=g.getBoundingSphere(new Wt);let y=new Qe(_,f);y.renderOrder=-1,y.matrixAutoUpdate=!1,this.cena.add(y)}}atualiza(e){let t=e.slice().sort().join();if(t===this.chaves)return;this.chaves=t;let n=this.mask.image.data;n.fill(0);for(let i of e){let[s,o]=i.split("_").map(Number);s>=0&&o>=0&&s<this.nx&&o<this.ny&&(n[o*this.nx+s]=255)}this.mask.needsUpdate=!0}},Ll=class{constructor(e,t,n,i=2600){let s=gt(e.d,Int16Array),o=n?350:0,a=new We,c=new $t,l=new U(0,1,0),h=new Le,u=[];for(let g=0;g<s.length;g+=7)s[g+5]>=o&&u.push(g);let f=new pn(1,1,1).translate(0,.5,0),d=new ki,p=t.c;d.onBeforeCompile=g=>{Object.assign(g.uniforms,{uMask:{value:t.mask},uGrade:{value:new at(p.cx-p.ox,p.cy-p.oy,p.lado,i)},uN:{value:new Re(t.nx,t.ny)}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D uMask; uniform vec4 uGrade; uniform vec2 uN; varying float vAndar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 cIn = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; vec2 q = floor(vec2(cIn.x + uGrade.x, uGrade.y - cIn.z) / uGrade.z);
  vAndar = transformed.y * instanceMatrix[1][1] / 3.1;
  if (texture2D(uMask, (q + .5) / uN).r > .5 || distance(cIn, cameraPosition) > uGrade.w) transformed = vec3(0.);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vAndar;`).replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= .82 + .18 * step(.35, fract(vAndar));`)},d.customProgramCacheKey=()=>"silhuetas";let x=new Map;for(let g of u){let m=Math.floor(s[g]/1e3)*4096+Math.floor(s[g+1]/1e3);(x.get(m)||x.set(m,[]).get(m)).push(g)}this.cena=new dt,this.longe=i;for(let g of x.values()){let m=new Yn(f,d,g.length);g.forEach((_,y)=>{c.setFromAxisAngle(l,s[_+4]/100),a.compose(new U(s[_],s[_+6]/10-.5,s[_+1]),c,new U(Math.max(4,s[_+2]/10),s[_+5]/10+.5,Math.max(4,s[_+3]/10))),m.setMatrixAt(y,a);let v=Math.sin(_*12.9898)*43758.5453%1;h.setHSL(.09+.05*v,.08+.1*Math.abs(v),.55+.2*Math.abs(v)),m.setColorAt(y,h)}),m.computeBoundingSphere(),m.matrixAutoUpdate=!1,this.cena.add(m)}}corta(e){for(let t of this.cena.children)t.visible=t.boundingSphere.center.distanceTo(e)-t.boundingSphere.radius<this.longe}};var qe=r=>document.querySelector(r),Ln=new URLSearchParams(location.search),sf=matchMedia("(pointer:coarse)").matches,Ls=U,Nl=(r,e,t)=>Math.min(t,Math.max(e,r)),an=(r,e)=>{try{if(e===void 0)return localStorage.getItem("tbh-"+r);localStorage.setItem("tbh-"+r,e)}catch{return null}},En=Ln.get("q")||an("q")||(sf?"leve":"alta"),Zn={alta:{dpr:1.5,sombra:4096,ao:!0,bloom:!0,msaa:4,longe:4500},media:{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3},leve:{dpr:1.25,min:.65,sombra:1536,ao:!1,bloom:!1,msaa:0,longe:3e3}}[En]||(En="media",{dpr:1,sombra:2048,ao:!1,bloom:!0,msaa:4,longe:4e3}),j1=()=>{try{let r=document.createElement("canvas").getContext("webgl"),e=r.getExtension("WEBGL_debug_renderer_info"),t=e?r.getParameter(e.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER);return r.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}};Ln.has("fraco")&&an("fraco",Ln.get("fraco"));var Ns=En==="leve"&&(an("fraco")==="1"||an("fraco")!=="0"&&kp(j1(),navigator.deviceMemory));Ns&&Object.assign(Zn,{dpr:1,min:.55,sombra:1024,longe:2400});var Qt=Ln.get("v")||an("v")||"carro";Ar[Qt]||(Qt="carro");var Ki={livre:{nome:"Centro de BH",botao:"BH livre",tam:[9e3,0]},teresa:{nome:"Teresa Cristina",tam:[7730,2752]},antonio:{nome:"Ant\xF4nio Carlos",tam:[7557,2334]},cristiano:{nome:"Cristiano Machado",tam:[6696,2201]},amazonas:{nome:"Amazonas",tam:[6352,2348]}},wn=Ln.get("av")||an("av")||"teresa";Ki[wn]||(wn="teresa");an("av",wn);var Pt=wn==="livre",Ul={mundo:`mundo-${wn}.json`,mapa:`mapa-${wn}.png`};qe("#capa h1").textContent=Pt?"Dirija por BH":"Dirija na "+Ki[wn].nome;Pt&&(qe("#capa p").textContent="Belo Horizonte inteira, rua por rua, com o asfalto tremendo onde um celular j\xE1 mediu. Toque no mapa redondo para escolher o bairro.",qe("#br").textContent="Voltar \xE0 rua");document.title=Pt?"Tremor BH, dirija por BH":"Tremor BH, dirija na "+Ki[wn].nome;for(let[r,e]of Object.entries(Ki)){let t=document.createElement("button");t.textContent=e.botao||e.nome,t.dataset.av=r,t.setAttribute("aria-pressed",r===wn),t.onclick=()=>{if(r===wn)return;an("av",r);let n=new URLSearchParams(location.search);n.set("av",r),location.search=n},qe("#avs").append(t)}var VT={[Ul.mundo]:Ki[wn].tam[0],[Ul.mapa]:Ki[wn].tam[1],"ceu.jpg":411},rf={},Z1=5910+Ki[wn].tam[0]+Ki[wn].tam[1]+(Qt==="moto"?4500:2200),$1=()=>{let r=Object.values(rf).reduce((e,t)=>e+t,0)/1024;qe("#barra i").style.width=Math.min(98,r/Z1*100)+"%",qe("#carga").textContent=`Carregando ${Pt?"BH":"a avenida"}: ${(r/1024).toFixed(1).replace(".",",")} MB`};async function $i(r){let e=await fetch(r);if(!e.ok)throw new Error(r+" "+e.status);let t=e.body.getReader(),n=[];for(;;){let{done:i,value:s}=await t.read();if(i)break;n.push(s),rf[r]=(rf[r]||0)+s.length,$1()}return new Blob(n)}async function Pi(r,e={}){let t={premultiplyAlpha:"none",colorSpaceConversion:"none"},n=await createImageBitmap(await $i(r),{imageOrientation:e.vira===!1?"none":"flipY",...t});if(Ns&&n.width>=1024){let s=n;n=await createImageBitmap(s,{resizeWidth:s.width/2,resizeHeight:s.height/2,resizeQuality:"medium",...t}),s.close()}let i=new Ut(n);return i.flipY=!1,i.colorSpace=e.cor?Rt:jn,i.wrapS=i.wrapT=Zt,i.anisotropy=Ns?2:En==="leve"?4:12,i.needsUpdate=!0,i}var Kp=new Map,K1=URL.createObjectURL.bind(URL),J1=Hi.prototype.load;URL.createObjectURL=r=>{let e=K1(r);return Kp.set(e,r),e};Hi.prototype.load=function(r,e,t,n){let i=Kp.get(r);if(!i)return J1.call(this,r,e,t,n);createImageBitmap(i,{...this.options,colorSpaceConversion:"none"}).then(e,n)};async function Q1(){En==="leve"&&Op();let r=new Zc({antialias:!Zn.bloom,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,Zn.dpr)),r.shadowMap.enabled=!0,r.shadowMap.type=Ya,r.toneMapping=fr,r.toneMappingExposure=.95,qe("#tela").append(r.domElement);let e=["asfalto","rachado","calcada","concreto","reboco","telha","grama"],t={},n=Pt?Promise.all(["q/cidade.json","q/indice.json","q/grafo.json","q/horizonte.json","q/silhuetas.json","q/bairros.json","q/caras.json","q/viadutos.json.gz"].map(N=>$i(N).then(J=>/gz$/.test(N)?jo(J):J.text().then(JSON.parse)).catch(J=>{if(/horizonte|silhuetas|bairros|caras|viadutos/.test(N))return null;throw J}))):Promise.all([$i(Ul.mundo).then(N=>N.text()).then(JSON.parse),$i(Ul.mapa).then(N=>createImageBitmap(N,{premultiplyAlpha:"none",colorSpaceConversion:"none"}))]),[[i,s,o,a,c,l,h,u],f]=await Promise.all([n,$i(Ar[Qt].arquivo).then(N=>N.text()),...e.flatMap(N=>[Pi(N+".jpg",{cor:1}).then(J=>t[N]=J),Pi(N+"_n.jpg").then(J=>t[N+"_n"]=J)]),Pi("metal_n.jpg").then(N=>t.metal_n=N),...["arvores","fachada","danos"].map(N=>Pi(N+".webp",{cor:1}).then(J=>t[N]=J)),Pi("fachada_n.webp").then(N=>t.fachada_n=N),...Pt?[Pi("predios.webp",{cor:1}).then(N=>t.predios=N),Pi("predios_n.webp").then(N=>t.predios_n=N)]:[],Pi("danos_n.webp").then(N=>t.danos_n=N),Pi("ceu.jpg",{cor:1}).then(N=>t.ceu=N)]);qe("#carga").textContent="Montando pr\xE9dios, postes e buracos",await new Promise(N=>setTimeout(N,30));let d,p,x,g;if(Pt){p=d=new bl(i,s,t,En,$i,h||[],u&&new Al(u)),Ns&&(p.raio=400),x=new Sl(o,(Me,De)=>p.existe(Me,De),p);let[N,J]=[i.praca_sete[0]-i.cx,i.cy-i.praca_sete[1]];qe("#carga").textContent="Carregando o Centro",await p.atualiza(N,J,0,0,!0),x.inicia(N,J,-.75),g=x.ponto(2)}else{let N=new OffscreenCanvas(s.width,s.height),J=N.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});J.drawImage(s,0,0);let Me=J.getImageData(0,0,s.width,s.height).data;t.mapa=new qt(new Uint8Array(Me.buffer),s.width,s.height),t.mapa.minFilter=t.mapa.magFilter=Nt,t.mapa.needsUpdate=!0,d=new Sr(i,Me)}let m=N=>{if(Pt)return 0;let J=i.rotas[N].p,Me=0,De=0;for(let Se=0;Se<J.length;Se+=20)De++,d.medido(J[Se]/20,J[Se+1]/20)>.05&&Me++;return Me/Math.max(1,De)},_={ida:m("ida"),volta:m("volta")},y=N=>(N==="volta"?"Pista de volta: ":"Pista de ida: ")+(_[N]>.8?"toda medida por celular.":_[N]>.3?"parte medida por celular.":"quase ningu\xE9m mediu este lado ainda."),v=new io,T=Pt?p:new Is(i,d,t,En);v.add(T.cena);let E=Pt&&a&&new Dl(a,i),A;E&&(v.add(E.cena),E.atualiza(p.montados()),c&&v.add((A=new Ll(c,E,En==="leve",Ns?1700:2600)).cena)),t.ceu.mapping=dr,v.background=t.ceu;let I=new yr(r);v.environment=I.fromEquirectangular(t.ceu).texture,v.backgroundIntensity=2.6,v.environmentIntensity=2.9,v.fog=new no(11123917,Pt?En==="leve"?.0019:.0015:52e-5);let M=new ms(16772562,7.4),S=En==="leve"?60:85;M.castShadow=!0,M.shadow.mapSize.setScalar(Zn.sombra),Object.assign(M.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:10,far:420}),M.shadow.bias=-25e-5,M.shadow.normalBias=.035,v.add(M,M.target);let P=new Bt(62,1,.12,Zn.longe);v.add(P);let R=document.createElement("canvas");R.width=384,R.height=216;let L=R.getContext("2d"),O=new vi(R);O.colorSpace=Rt;let B={},Y={[Qt]:f},W,V,q=al[an("cor")]?an("cor"):"prata",te=async N=>B[N]||=await vp(N,Y[N]||=await $i(Ar[N].arquivo).then(J=>J.text()),O),re=new Float32Array(240),j=new Go(d,Ar[Qt].fisica),Oe=new sl,oe=new vl,ie=new _l,z=new yl,X=new Ml,Q=Pt?{livre:x}:Object.fromEntries(Object.entries(i.rotas).map(([N,J])=>[N,new Tr(J.p)])),de=Pt?"livre":"ida",ae=de,xe=!0,Ue=!1,D=Ln.get("cam")||"fora",Ze=!1,Fe=0,Ie=0,pe=0,Ve,be=!1,ze=()=>Ve={km:0,s:[],m:[],pior:null,media:[]};ze();let tt=(N,J=6)=>{ae=N;let Me=Q[N],[De,Se,He]=Me.ponto(J);Pt&&p.andar(De,Se,He),j.poe(De,Se,He,xe?8:0),Me.acha(De,Se),Oe.limpa(),ie.limpa(),z.limpa(),re.fill(0),ut.set(De-Math.sin(He)*6,j.p[1]+2.2,Se-Math.cos(He)*6),ee=He,ne=j.p[1]},ut=new Ls,C=new Ls,b={p:new Ls,q:new $t},k={p:new Ls,q:new $t},ee=0,ne=0,Z={},ye={e:0,d:0,gas:0,freio:0,emp:0},ce={c:()=>Ce(),v:()=>le(),p:()=>_e(!xe),r:()=>Ae(),m:()=>we(),t:()=>qe("#bm").click(),f:()=>ge.centra(),q:()=>ge.tras=!0};addEventListener("keydown",N=>{if(N.repeat){/Arrow| /.test(N.key)&&N.preventDefault();return}let J=N.key.toLowerCase();/arrow| /.test(J)&&N.preventDefault(),Z[J]=1,Ue&&(ce[J]?.(),xe&&/^(w|a|s|d|arrow.*)$/.test(J)&&_e(!1))}),addEventListener("keyup",N=>{Z[N.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let N in Z)Z[N]=0});for(let[N,J]of[["#be","e"],["#bd","d"],["#bg","gas"],["#bf","freio"],["#bw","emp"]]){let Me=qe(N),De=Se=>He=>{He.preventDefault(),ye[J]=Se,Me.classList.toggle("ativo",!!Se),Se&&xe&&_e(!1)};Me.addEventListener("pointerdown",Se=>{Me.setPointerCapture(Se.pointerId),De(1)(Se)});for(let Se of["pointerup","pointercancel","lostpointercapture"])Me.addEventListener(Se,De(0));Me.addEventListener("contextmenu",Se=>Se.preventDefault())}let ge=new Rl(an,N=>F(N?"Mouse preso: mova para olhar em volta. Esc ou um clique solta.":"Mouse solto. Clique na tela para prender de novo."));ge.muda(D),ge.liga(qe("#tela"),()=>Ue),addEventListener("keyup",N=>{N.key.toLowerCase()==="q"&&(ge.tras=!1)});let Ce=()=>{D={fora:"dentro",dentro:"capo",capo:"fora"}[D],ge.muda(D),li()},le=()=>{Ze=!Ze,qe("#bv").setAttribute("aria-pressed",Ze),qe("#legenda").hidden=!Ze},_e=N=>{xe=N,qe("#bp").setAttribute("aria-pressed",N),N&&Q[ae].acha(j.p[0],j.p[2])},we=()=>{oe.on?oe.desliga():oe.liga(),qe("#bs").setAttribute("aria-pressed",oe.on)},Ae=()=>{if(Pt){x.inicia(j.p[0],j.p[2],j.rumo);let De=xe;xe=!1,tt("livre",1),xe=De;return}let N=1e9,J=ae;for(let De in Q){let Se=Q[De].acha(j.p[0],j.p[2]);Se<N&&(N=Se,J=De)}let Me=xe;xe=!1,tt(J,Q[J].i),xe=Me};Pt&&document.body.classList.add("livre"),qe("#rec").onclick=()=>{let N=document.body.classList.toggle("enxuto");qe("#rec").setAttribute("aria-expanded",!N),qe("#rec").setAttribute("aria-label",N?"Mostrar medi\xE7\xF5es":"Esconder medi\xE7\xF5es")},qe("#nx").onclick=()=>document.body.classList.add("semaviso"),qe("#bc").onclick=Ce,qe("#bx").onclick=()=>{let N=document.body.classList.toggle("menu");qe("#bx").textContent=N?"Fechar":"Mais",qe("#bx").setAttribute("aria-expanded",N)},qe("#bv").onclick=le,qe("#bp").onclick=()=>_e(!xe),qe("#br").onclick=Ae,qe("#bs").onclick=we,qe("#bq").value=En,qe("#bq").onchange=N=>{an("q",N.target.value),an("q")===N.target.value?location.reload():location.search="?q="+N.target.value};let ve=N=>{Ue=!0,_e(N),document.body.classList.add("jogando"),oe.liga(),qe("#bs").setAttribute("aria-pressed",oe.on),ze(),tt(de),F(N?"O piloto autom\xE1tico anda a 45 km/h. Aperte qualquer dire\xE7\xE3o para assumir.":sf?"Use os bot\xF5es para acelerar e virar."+(Qt==="moto"?" Empina + acelera levanta a frente; dose o acelerador para equilibrar.":""):"Setas ou WASD dirigem, espa\xE7o \xE9 o freio de m\xE3o. Clique na tela para olhar com o mouse; a roda aproxima."+(Qt==="moto"?" Segure E e acelere para empinar; dose o acelerador para equilibrar.":""))};qe("#dirigir").onclick=()=>ve(!1),qe("#olhar").onclick=()=>ve(!0);let je,F=N=>{let J=qe("#aviso");J.textContent=N,J.classList.add("ve"),clearTimeout(je),je=setTimeout(()=>J.classList.remove("ve"),5200)};r.domElement.addEventListener("webglcontextlost",()=>{F("A placa de v\xEDdeo ficou sem mem\xF3ria. Feche outras abas, recarregue a p\xE1gina e, se repetir, escolha a imagem leve."),clearTimeout(je)});let he=null,me=Pt&&new Il(x,i,s,async(N,J,Me={})=>{let De=x.ruaPerto(N,J,Me.rua);if(!De||([N,J]=De,F(Me.nome?`Indo para ${Me.nome}\u2026`:"Indo para l\xE1\u2026"),await p.atualiza(N,J,0,0,!0),!x.inicia(N,J,j.rumo,Me.rua)))return F("N\xE3o achei rua ali perto. Escolha outro ponto do mapa.");let Se=xe;xe=!1,tt("livre",1),xe=Se,F(Me.nome?`Chegou: ${Me.nome}. Bora rodar.`:"Chegou. Bora rodar.")},l||[],()=>he||=$i("q/enderecos.json.gz").then(jo).catch(N=>{throw console.warn("endere\xE7os",N),he=null,N}),an),Ne=()=>{if(xe)return Q[ae].comando(j,Ln.get("kmh")||45);let N=navigator.getGamepads?.()[0],J=N&&Math.abs(N.axes[0])>.12?-N.axes[0]:0,Me=N?.buttons[7]?.value||0,De=N?.buttons[6]?.value||0,Se=Nl((Z.a||Z.arrowleft?1:0)-(Z.d||Z.arrowright?1:0)+ye.e-ye.d+J,-1,1),He=Math.max(Z.s||Z.arrowdown?1:0,ye.freio,De),St=Math.max(Z.w||Z.arrowup?1:0,ye.gas,Me),pt=He&&j.vel<.6;return{dir:Se,gas:pt?He*.6:St,freio:pt?0:He,re:pt?1:0,mao:Z[" "]?1:0,empina:Z.e||ye.emp||N?.buttons[0]?.pressed?1:0}},ue=Pt?p.faixas:i.faixas,se=N=>ue.find(J=>J[0]===null||N<J[0])||ue.at(-1),ke=["#22c55e","#a3e635","#f59e0b","#ef4444","#ff3fae"],Ke=N=>ke[ue.indexOf(se(N))],xt=N=>se(N)[2].split(" (")[0],it=(N,J=2)=>N.toFixed(J).replace(".",","),Mn=Pt?new Int16Array(0):gt(i.pn,Int16Array),cn=qe("#sismo"),Nr=cn.getContext("2d"),An=0,Ji="",Ur=0,Fl=null,Fr=0,Ko=()=>{if(Pt)return p.ruaAqui(j.p[0],j.p[2])||x.nome()||"Belo Horizonte";let N=900,J=-1;for(let Me=0;Me<Mn.length;Me+=3){let De=Mn[Me]/20-j.p[0],Se=Mn[Me+1]/20-j.p[2],He=De*De+Se*Se;He<N&&(N=He,J=Mn[Me+2])}return J<0?"Belo Horizonte":i.nomes[J]},Qi=(N,J,Me,De,Se)=>{N.lineWidth=Se,N.lineJoin="round";let He=re.length;for(let St=1;St<He;St++){let pt=re[(An+St-1)%He],tn=re[(An+St)%He];N.strokeStyle=Ke(Math.abs(tn)*.55),N.beginPath(),N.moveTo((St-1)/He*J,Me/2-Nl(pt*De,-Me/2+2,Me/2-2)),N.lineTo(St/He*J,Me/2-Nl(tn*De,-Me/2+2,Me/2-2)),N.stroke()}},Us=()=>{qe("#kmh").textContent=Math.round(Math.abs(j.vel)*3.6);let N=d.medido(j.p[0],j.p[2]),J=d.borda(j.p[0],j.p[2])>0,Me=Ko();Me!==Ji&&(Ji=Me,qe("#rua").textContent=Me);let De=qe("#medido"),Se=Math.sqrt(Oe.trecho),He=N>.05&&J;N>.05&&J?(De.innerHTML=`<b style="color:${Ke(N)}">${it(N)}</b><span>${xt(N)}</span>`,qe("#nmed").hidden=!0):(De.innerHTML='<b class="nada">sem medi\xE7\xE3o</b>',qe("#nmed").hidden=!J),qe("#sentido").innerHTML=Math.abs(j.vel)*3.6<15?'<b class="nada">acima de 15 km/h</b>':He?Qt==="moto"?`<b>${it(Se)}</b><span>${it(Se/N,1)}\xD7 o carro</span>`:`<b style="color:${Ke(Se)}">${it(Se)}</b><span>${xt(Se)}</span>`:`<b class="nada">${pu[d.tipoPiso(j.p[0],j.p[2])].nome||"asfalto"} ${d.tipoPiso(j.p[0],j.p[2])?"(estimado)":"inventado"}</b>`;let St=cn.width=cn.clientWidth*1.5,pt=cn.height=cn.clientHeight*1.5;Nr.clearRect(0,0,St,pt),Qi(Nr,St,pt,pt/9,2.6),D!=="fora"&&(L.fillStyle="#0b0d11",L.fillRect(0,0,384,216),L.save(),L.translate(0,78),Qi(L,384,138,15,4),L.restore(),L.fillStyle=He&&Qt!=="moto"?Ke(Se):"#d5d8de",L.font="900 64px Overpass, sans-serif",L.fillText(He?it(Se):"?",16,66),L.fillStyle="#fff",L.font="700 32px Overpass, sans-serif",L.fillText(He?Qt==="moto"?"na moto":xt(Se):"ningu\xE9m mediu",He?170:80,60),O.needsUpdate=!0)},ln=null,Jo;if(Zn.bloom){let N=new Ft(4,4,{type:sn,samples:Zn.msaa});if(ln=new Qc(r,N),ln.addPass(new el(v,P)),Zn.ao){let J=new Ho(v,P,4,4);J.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:10}),J.blendIntensity=.85;let Me=J.setSize.bind(J);J.setSize=(He,St)=>Me(Math.ceil(He/2),Math.ceil(St/2));let De=J._overrideVisibility.bind(J);J._overrideVisibility=()=>{De(),T.arv.visible&&(J._arv=!0,T.arv.visible=!1)};let Se=J._restoreVisibility.bind(J);J._restoreVisibility=()=>{Se(),J._arv&&(T.arv.visible=!0,J._arv=!1)},ln.addPass(J)}Jo=new br(new Re(4,4),.16,.5,1.1),ln.addPass(Jo),ln.addPass(new tl)}let li=()=>{let N=innerWidth,J=innerHeight,Me=J>N;r.setSize(N,J),ln?.setPixelRatio(r.getPixelRatio()),ln?.setSize(N,J),P.aspect=N/J,P.fov=D==="dentro"?Me?82:66:Me?74:56,P.updateProjectionMatrix()};addEventListener("resize",li),li();let Qo=new bn,Ol=new $t,Vt=new Ls,Bl=new Ls,w=0,H=!1,K=0,$=N=>{N.p.fromArray(j.p),N.q.fromArray(j.q)},G=0;function fe(N){let[J,Me,De]=j.p;if(!p.existe(J,De)||p.pronto(J,De)){if(G){G=0;let Se=Me-p.relevo(J,De);(Se<-1||Se>15)&&Ae()}return!1}return G||F("Carregando esta parte de BH\u2026"),(G+=N)>.4&&(G=.01,p.atualiza(J,De)),!0}function Ee(N){if(Pt&&fe(N))return;Ie+=Math.min(N,.1);let J=0;for(;Ie>=Ct&&J++<60;){if((J===1||J%8===0)&&(j.cmd=Ne()),$(b),j.passo(),Ie-=Ct,++w%4===0){let Se=j.rodas.reduce((pt,tn)=>pt+tn.s*tn.carga,0)/(j.C.massa*9.81);ie.passo(j.ac-Oe.g,Se,Ct*4);let He=Oe.amostra(j.ac,j.vel,Ct*4),St=d.medido(j.p[0],j.p[2]);if(Ve.m.push(St),He){let pt=Ve.m.filter(tn=>tn>.05);Ve.s.push(He.rms),pt.length>Ve.m.length*.8&&Ve.media.push([He.rms,pt.reduce((tn,ea)=>tn+ea,0)/pt.length]),(!Ve.pior||He.rms>Ve.pior[0])&&(Ve.pior=[He.rms,Ji]),Ve.m=[]}w%8===0&&(re[An]=j.ac-Oe.g,An=(An+1)%re.length)}let De=Math.abs(j.vel)>1?z.passo(j,Ct):0;De&&(oe.pancada(De,z.lado),X.bate(De))}if(Ve.km+=Math.abs(j.vel)*N/1e3,$(k),j.batida>2&&(oe.pancada(1),X.bate(1)),j.batida=0,j.caiu&&(j.caiu=0,oe.pancada(1),X.bate(1),F("Passou do ponto: a moto virou para tr\xE1s.")),(!isFinite(j.p[0])||j.M[4]<.2||(Pt?!p.existe(j.p[0],j.p[2]):Math.abs(j.p[0])>i.lx/2-12||Math.abs(j.p[2])>i.lz/2-12))&&Ae(),Pt){me.quadro(N,j.p[0],j.p[2],j.rumo),me.onde(j.p[0],j.p[2],j.rumo),(K+=N)>.4&&(K=0,p.atualiza(j.p[0],j.p[2],j.v[0],j.v[2]),E?.atualiza(p.montados()));return}let Me=Q[ae];if(!xe){let De=1e9;for(let Se in Q){let He=Q[Se].acha(j.p[0],j.p[2]);He<De&&(De=He,ae=Se)}}!H&&Me.i>Me.pts.length/2-22&&j.vel>1&&Math.abs(Me.ponto(Me.i)[0]-j.p[0])<12&&Be()}function Be(){H=!0;let N=Ve,J=qe("#fim"),Me=N.media.length?N.media.reduce((He,St)=>He+St[0],0)/N.media.length:0,De=N.media.length?N.media.reduce((He,St)=>He+St[1],0)/N.media.length:0,Se=ae==="ida"?"volta":"ida";qe("#fim p").textContent=Ue?De?`Em ${it(N.km,1)} km, o celular do jogo sentiu ${it(Me)} em m\xE9dia. O celular de verdade mediu ${it(De)} nesses mesmos trechos.`:_[ae]<.3?`Voc\xEA andou ${it(N.km,1)} km numa pista que quase ningu\xE9m mediu.`:`Voc\xEA andou ${it(N.km,1)} km.`:"",qe("#escuro").classList.add("ve"),Ue&&J.classList.add("ve"),setTimeout(()=>{ze(),tt(Se),qe("#escuro").classList.remove("ve"),Ue&&F(y(Se)),setTimeout(()=>{J.classList.remove("ve"),H=!1},3800)},900)}function Pe(N){let J=Ie/Ct;V.position.lerpVectors(b.p,k.p,J),V.quaternion.slerpQuaternions(b.q,k.q,J),W.quadro(j,D,N),V.updateMatrixWorld(!0);let Me=j.rumo,De=Math.abs(j.vel),Se=Me-ee;Se=Math.atan2(Math.sin(Se),Math.cos(Se)),ee+=Se*Math.min(1,N*(2.2+De*.14)),ge.quadro(N,De,xe,navigator.getGamepads?.()[0]);let He=ge.olhar,St=ge.altura;if(D==="fora"){let tn=ee+He,ea=W.T.dist*(innerHeight>innerWidth?1.2:1)+De*.035,of=W.T.alt-W.T.mira,af=Nl(Math.atan2(of,ea)+St,-.12,1.35),zl=Math.hypot(ea,of)*ge.z,ta=Math.cos(af);ne+=(V.position.y-ne)*Math.min(1,N*9),C.set(V.position.x,ne+W.T.mira-W.C.cg,V.position.z),Vt.set(C.x-Math.sin(tn)*zl*ta,C.y+zl*Math.sin(af),C.z-Math.cos(tn)*zl*ta),Vt.lerpVectors(C,Vt,ge.livre(N,d,C,Vt)),Vt.y=Math.max(Vt.y,d.relevo(Vt.x,Vt.z)+.5),ut.copy(Vt),P.position.copy(ut);let cf=2.5*ta*ta*Math.min(1,ge.z);C.x+=Math.sin(tn)*cf,C.z+=Math.cos(tn)*cf,P.lookAt(C),P.position.y+=ie.sobe.x,P.rotation.z+=ie.rola.x,P.rotation.x+=ie.cabeceia.x}else P.position.copy(W.olho(D,Vt,ie.sobe.x*.6)),Qo.set((D==="dentro"?W.T.incl:-.05)-St+ie.cabeceia.x*1.25,ey+He+j.volante*.25,-j.deita*.4+ie.rola.x*1.25,"YXZ"),P.quaternion.copy(V.quaternion).multiply(Ol.setFromEuler(Qo));let pt=2*S/Zn.sombra*8;Vt.copy(V.position).addScaledVector(Bl.set(Math.sin(Me),0,Math.cos(Me)),S*.55),Vt.set(Math.round(Vt.x/pt)*pt,Math.round(Vt.y/pt)*pt,Math.round(Vt.z/pt)*pt),M.target.position.copy(Vt),M.position.copy(Vt).addScaledVector(Lr,220),T.u.uCores.value+=((Ze?1:0)-T.u.uCores.value)*Math.min(1,N*5),T.tempo(pe),oe.quadro(j.vel,j.cmd.gas,Math.sqrt(Oe.vivo),Math.max(...j.rodas.map(tn=>tn.slip)),D==="dentro",N),Ue&&X.quadro(Math.sqrt(Oe.vivo),Math.abs(j.vel)>2,sf,N)}let Xe=async N=>{if(W?.tipo===N)return;document.body.classList.add("trocando");let J=await te(N).finally(()=>document.body.classList.remove("trocando")),Me=j.vel,[De,,Se]=j.p,He=j.rumo,St=!W;W&&v.remove(W.corpo),W=J,V=W.corpo,Qt=N,an("v",N),W.cor(q),v.add(V),oe.tipo=N,St||(j=new Go(d,W.C),j.poe(De,Se,He,Math.max(0,Me)),Oe.limpa(),ie.limpa(),z.limpa(),re.fill(0),$(b),$(k),window.__jogo.car=j),En==="leve"&&(T.sc.veiculo(N),V.traverse(pt=>pt.castShadow=!1)),Ge(),li()},$e=N=>{q=N,an("cor",N),W.cor(N),Ge()},Ge=()=>{document.querySelectorAll("[data-v]").forEach(N=>N.setAttribute("aria-pressed",N.dataset.v===Qt)),document.querySelectorAll("[data-cor]").forEach(N=>N.setAttribute("aria-pressed",N.dataset.cor===q)),qe("#bm").textContent=Qt==="moto"?"Ir de carro":"Ir de moto",qe("#bw").hidden=Qt!=="moto",qe("#onde").textContent=Qt==="moto"?"Sentido na moto":"Sentido no jogo"};document.querySelectorAll("[data-v]").forEach(N=>N.onclick=()=>Xe(N.dataset.v)),document.querySelectorAll("[data-cor]").forEach(N=>N.onclick=()=>$e(N.dataset.cor)),qe("#bm").onclick=()=>Xe(Qt==="moto"?"carro":"moto"),await Xe(Qt),tt(de,Pt?2:Ln.get("i")?+Ln.get("i"):60),Ln.get("lado")&&tt(Ln.get("lado"),+Ln.get("i")||60),$(b),$(k),Ln.get("cores")&&le(),li();let st=Math.min(devicePixelRatio,Zn.dpr),ct=new ml(st,Math.min(st,Zn.min||.75),N=>{r.setPixelRatio(N),li()}),At=En==="leve",Tt=At?.1:.05;Ns?ct.pula=2:At&&(ct.socorro=()=>{an("fraco","1"),p&&(p.raio=400),F("Este celular est\xE1 no limite: deixei a cidade mais leve. Recarregue a p\xE1gina para aliviar mais.")});let vt=new Ls(1e9,0,0),Ye=N=>{if(requestAnimationFrame(Ye),be||!ct.bate(N))return;let J=Math.min(.1,(N-Fe)/1e3||.016);if(Fe=N,pe+=J,Ee(J),Pe(J),Ue&&(Ur+=J)>Tt&&(Ur=0,Us()),At){T.sc.quadro(j,V.position);let Me=vt.distanceTo(M.target.position)>12;Me&&vt.copy(M.target.position),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=Me}T.corta(P.position),A?.corta(P.position),ln?ln.render(J):r.render(v,P),en.n++,en.t+=J},bt=[];qe("#vel").addEventListener("pointerdown",N=>{if(bt=[...bt.filter(Me=>N.timeStamp-Me<900),N.timeStamp],bt.length<3)return;bt=[];let J=qe("#diag");J.hidden=!J.hidden});let ft=r.getContext(),hn=ft.getExtension("WEBGL_debug_renderer_info"),Ii=hn?ft.getParameter(hn.UNMASKED_RENDERER_WEBGL):"?";setInterval(()=>{let N=qe("#diag");N.hidden||(N.textContent=`${ct.qps.toFixed(0)} quadros/s | tela ${ct.hz} Hz | nitidez ${ct.esc.toFixed(2)}${ct.pula>1?" | modo 30":""} | ${En}${Ns?" fraco":""} | ${r.domElement.width}\xD7${r.domElement.height} | ${Ii}`)},500);let en={n:0,t:0};matchMedia("(prefers-reduced-motion: reduce)").matches&&(ie.forca=.3),window.__jogo={desenha:()=>ln?ln.render(.016):r.render(v,P),som:oe,mm:me,get ritmo(){return ct},fisica:N=>Ee(N),quadro:N=>Pe(N),painel:()=>Us(),bal:ie,car:j,rend:r,med:en,cam:P,cena:v,mundo:T,sol:M,ter:d,anda:N=>{for(let J=0;J<N*60;J++)Ee(1/60),pe+=1/60,Pe(1/60);Us(),ln?ln.render(.016):r.render(v,P)},pausa:N=>be=N,comeca:ve,poe:tt,rotas:Q,troca:Ce,pinta:le,piloto:_e,usa:Xe,get V(){return W},olhar:ge,visao:N=>{D=N,ge.muda(N),li()}},document.addEventListener("visibilitychange",()=>{document.hidden?oe.desliga():Ue&&qe("#bs").getAttribute("aria-pressed")==="true"&&oe.liga()}),await r.compileAsync?.(v,P),qe("#barra i").style.width="100%",document.body.classList.add("pronto"),requestAnimationFrame(Ye)}var ey=Math.PI;Q1().catch(r=>{console.error(r),document.body.classList.add("erro"),qe("#carga").textContent="O jogo n\xE3o abriu neste aparelho ("+r.message+"). Tente no computador ou atualize o navegador."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
