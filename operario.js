(()=>{async function Lo(l){let t=new Uint8Array(await l.slice(0,2).arrayBuffer());return new Response(t[0]===31&&t[1]===139?l.stream().pipeThrough(new DecompressionStream("gzip")):l.stream())}var En=async l=>JSON.parse(await(await Lo(l)).text());async function js(l){let t=new Uint8Array(await l.arrayBuffer()),e=new DataView(t.buffer),n=[],i=0,s=0,r=3;for(let o=8;o+8<=t.length;){let u=e.getUint32(o),f=String.fromCharCode(...t.subarray(o+4,o+8));if(f==="IEND")break;if(f==="IHDR"){if(i=e.getUint32(o+8),s=e.getUint32(o+12),r={2:3,6:4}[t[o+17]],t[o+16]!==8||!r||t[o+20])throw new Error("PNG de um tipo que n\xE3o sei ler")}else f==="IDAT"&&n.push(t.subarray(o+8,o+8+u));o+=u+12}let a=new Uint8Array(await new Response(new Blob(n).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),h=i*r,c=new Uint8Array(h*s);if(!i||a.length<(h+1)*s)throw new Error("PNG cortado");for(let o=0;o<s;o++){let u=a[o*(h+1)],f=o*(h+1)+1,p=o*h,d=o?p-h:-1;for(let m=0;m<h;m++){let g=m>=r?c[p+m-r]:0,_=d<0?0:c[d+m],v=0;if(u===1)v=g;else if(u===2)v=_;else if(u===3)v=g+_>>1;else if(u===4){let y=m>=r&&d>=0?c[d+m-r]:0,x=g+_-y,M=Math.abs(x-g),S=Math.abs(x-_),b=Math.abs(x-y);v=M<=S&&M<=b?g:S<=b?_:y}c[p+m]=a[f+m]+v}}return{px:c,w:i,h:s,n:r}}function Qs(l,t,e=0,n=0){let i=l.length/3,s=4,r=(s+1)**2,a=new Float32Array(i*r*3),h=new Float32Array(i*r*2),c=new Uint16Array(i*s*s*6),o=new Float32Array(i*3),u=new Float32Array(i*r),f=new Float32Array(i),p=8.5,d=0,m=0;for(let g=0;g<i;g++){let _=-l[3*g+2]/1e3,v=l[3*g]/20+Math.cos(_)*2.6,y=l[3*g+1]/20-Math.sin(_)*2.6;o.set([v,t(l[3*g]/20,l[3*g+1]/20)+7.95,y],3*g);let x=f[g]=No(l[3*g]/20+e,l[3*g+1]/20+n,_);u.fill(x,g*r,(g+1)*r);for(let M=0;M<=s;M++)for(let S=0;S<=s;S++,d++){let b=S/s*2-1,A=M/s*2-1;if(a[3*d]=v+b*p,a[3*d+1]=t(v+b*p,y+A*p)+.05,a[3*d+2]=y+A*p,h[2*d]=b,h[2*d+1]=A,M<s&&S<s)for(let C of[0,s+1,1,1,s+1,s+2])c[m++]=d+C}}return{P:a,U:h,I:c,B:o,T:u,TB:f}}var Oi=Math.PI/12,Do=120,Uo=.38;function No(l,t,e){let n=(e%Math.PI+Math.PI)%Math.PI,i=Math.round(n/Oi)%12,s=l*Math.cos(i*Oi)-t*Math.sin(i*Oi),r=Math.floor(s/Do),a=Math.imul(i+1,374761393)+Math.imul(r,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296<Uo?1:0}var qn=0,xr=1,He=2;var rs=1;var os=100;var as=204,cs=205;var As=0,Ts=1,ws=2,nn=3,Rs=4,Cs=5,Is=6,Ps=7,vr=0;var Ls=300;var ls=1e3,Qe=1001,hs=1002;var yr=1006;var Mr=1008;var Sr=1009;var br=1015;var Er=1023;var sn=2300,Yn=2301,Wn=2302,us=2400,fs=2401,ds=2402;var Ds="",Mt="srgb",ps="srgb-linear",ms="linear",Xn="srgb";var me=7680;var gs=519;var _s=35044;var tn=2e3,xs=2001;var ge=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},at=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,Fo=180/Math.PI;function dn(){let l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(at[l&255]+at[l>>8&255]+at[l>>16&255]+at[l>>24&255]+"-"+at[t&255]+at[t>>8&255]+"-"+at[t>>16&15|64]+at[t>>24&255]+"-"+at[e&63|128]+at[e>>8&255]+"-"+at[e>>16&255]+at[e>>24&255]+at[n&255]+at[n>>8&255]+at[n>>16&255]+at[n>>24&255]).toLowerCase()}function H(l,t,e){return Math.max(t,Math.min(e,l))}function Oo(l,t){return(l%t+t)%t}function Bi(l,t,e){return(1-e)*l+e*t}function Ze(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function gt(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var K=class l{constructor(t=0,e=0){l.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(H(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let h=n[i+0],c=n[i+1],o=n[i+2],u=n[i+3],f=s[r+0],p=s[r+1],d=s[r+2],m=s[r+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=o,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=d,t[e+3]=m;return}if(u!==m||h!==f||c!==p||o!==d){let g=1-a,_=h*f+c*p+o*d+u*m,v=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,_*v);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let x=a*v;if(h=h*g+f*x,c=c*g+p*x,o=o*g+d*x,u=u*g+m*x,g===1-a){let M=1/Math.sqrt(h*h+c*c+o*o+u*u);h*=M,c*=M,o*=M,u*=M}}t[e]=h,t[e+1]=c,t[e+2]=o,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],h=n[i+1],c=n[i+2],o=n[i+3],u=s[r],f=s[r+1],p=s[r+2],d=s[r+3];return t[e]=a*d+o*u+h*p-c*f,t[e+1]=h*d+o*f+c*u-a*p,t[e+2]=c*d+o*p+a*f-h*u,t[e+3]=o*d-a*u-h*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,h=Math.sin,c=a(n/2),o=a(i/2),u=a(s/2),f=h(n/2),p=h(i/2),d=h(s/2);switch(r){case"XYZ":this._x=f*o*u+c*p*d,this._y=c*p*u-f*o*d,this._z=c*o*d+f*p*u,this._w=c*o*u-f*p*d;break;case"YXZ":this._x=f*o*u+c*p*d,this._y=c*p*u-f*o*d,this._z=c*o*d-f*p*u,this._w=c*o*u+f*p*d;break;case"ZXY":this._x=f*o*u-c*p*d,this._y=c*p*u+f*o*d,this._z=c*o*d+f*p*u,this._w=c*o*u-f*p*d;break;case"ZYX":this._x=f*o*u-c*p*d,this._y=c*p*u+f*o*d,this._z=c*o*d-f*p*u,this._w=c*o*u+f*p*d;break;case"YZX":this._x=f*o*u+c*p*d,this._y=c*p*u+f*o*d,this._z=c*o*d-f*p*u,this._w=c*o*u-f*p*d;break;case"XZY":this._x=f*o*u-c*p*d,this._y=c*p*u-f*o*d,this._z=c*o*d+f*p*u,this._w=c*o*u+f*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],h=e[9],c=e[2],o=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(o-h)*p,this._y=(s-c)*p,this._z=(r-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(o-h)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(h+o)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(r-i)/p,this._x=(s+c)/p,this._y=(h+o)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(H(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,h=e._y,c=e._z,o=e._w;return this._x=n*o+r*a+i*c-s*h,this._y=i*o+r*h+s*a-n*c,this._z=s*o+r*c+n*h-i*a,this._w=r*o-n*a-i*h-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(h),o=Math.atan2(c,a),u=Math.sin((1-e)*o)/c,f=Math.sin(e*o)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class l{constructor(t=0,e=0,n=0){l.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,h=t.w,c=2*(r*i-a*n),o=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+h*c+r*u-a*o,this.y=n+h*o+a*c-s*u,this.z=i+h*u+s*o-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this.z=H(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this.z=H(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,h=e.z;return this.x=i*h-s*a,this.y=s*r-n*h,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zi.copy(this).projectOnVector(t),this.sub(zi)}reflect(t){return this.sub(zi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(H(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zi=new R,tr=new Tt,z=class l{constructor(t,e,n,i,s,r,a,h,c){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,h,c)}set(t,e,n,i,s,r,a,h,c){let o=this.elements;return o[0]=t,o[1]=i,o[2]=a,o[3]=e,o[4]=s,o[5]=h,o[6]=n,o[7]=r,o[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],h=n[6],c=n[1],o=n[4],u=n[7],f=n[2],p=n[5],d=n[8],m=i[0],g=i[3],_=i[6],v=i[1],y=i[4],x=i[7],M=i[2],S=i[5],b=i[8];return s[0]=r*m+a*v+h*M,s[3]=r*g+a*y+h*S,s[6]=r*_+a*x+h*b,s[1]=c*m+o*v+u*M,s[4]=c*g+o*y+u*S,s[7]=c*_+o*x+u*b,s[2]=f*m+p*v+d*M,s[5]=f*g+p*y+d*S,s[8]=f*_+p*x+d*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],h=t[6],c=t[7],o=t[8];return e*r*o-e*a*c-n*s*o+n*a*h+i*s*c-i*r*h}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],h=t[6],c=t[7],o=t[8],u=o*r-a*c,f=a*h-o*s,p=c*s-r*h,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=u*m,t[1]=(i*c-o*n)*m,t[2]=(a*n-i*r)*m,t[3]=f*m,t[4]=(o*e-i*h)*m,t[5]=(i*s-a*e)*m,t[6]=p*m,t[7]=(n*h-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*r+c*a)+r+t,-i*c,i*h,-i*(-c*r+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ki.makeScale(t,e)),this}rotate(t){return this.premultiply(ki.makeRotation(-t)),this}translate(t,e){return this.premultiply(ki.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ki=new z;function Ar(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function vs(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}var er={};function ys(l){l in er||(er[l]=!0,console.warn(l))}var nr=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ir=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bo(){let l={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Xn&&(i.r=Wt(i.r),i.g=Wt(i.g),i.b=Wt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Xn&&(i.r=Fe(i.r),i.g=Fe(i.g),i.b=Fe(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ds?ms:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return l.define({[ps]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:t,whitePoint:n,transfer:Xn,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),l}var Et=Bo();function Wt(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Fe(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var Te,Zn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Te===void 0&&(Te=vs("canvas")),Te.width=t.width,Te.height=t.height;let i=Te.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Te}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Wt(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wt(e[n]/255)*255):e[n]=Wt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zo=0,Jn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zo++}),this.uuid=dn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Vi(i[r].image)):s.push(Vi(i[r]))}else s=Vi(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Vi(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Zn.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ko=0,Hi=new R,Oe=class l extends ge{constructor(t=l.DEFAULT_IMAGE,e=l.DEFAULT_MAPPING,n=Qe,i=Qe,s=yr,r=Mr,a=Er,h=Sr,c=l.DEFAULT_ANISOTROPY,o=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ko++}),this.uuid=dn(),this.name="",this.source=new Jn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hi).x}get height(){return this.source.getSize(Hi).y}get depth(){return this.source.getSize(Hi).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ls)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Qe:t.x=t.x<0?0:1;break;case hs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Qe:t.y=t.y<0?0:1;break;case hs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Ls;Oe.DEFAULT_ANISOTROPY=1;var Be=class l{constructor(t=0,e=0,n=0,i=1){l.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,h=t.elements,c=h[0],o=h[4],u=h[8],f=h[1],p=h[5],d=h[9],m=h[2],g=h[6],_=h[10];if(Math.abs(o-f)<.01&&Math.abs(u-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(o+f)<.1&&Math.abs(u+m)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,M=(_+1)/2,S=(o+f)/4,b=(u+m)/4,A=(d+g)/4;return y>x&&y>M?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=b/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=A/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=b/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-m)*(u-m)+(f-o)*(f-o));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-m)/v,this.z=(f-o)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=H(this.x,t.x,e.x),this.y=H(this.y,t.y,e.y),this.z=H(this.z,t.z,e.z),this.w=H(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=H(this.x,t,e),this.y=H(this.y,t,e),this.z=H(this.z,t,e),this.w=H(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var se=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(It.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(It.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=It.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,It):It.fromBufferAttribute(s,r),It.applyMatrix4(t.matrixWorld),this.expandByPoint(It);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),An.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),An.copy(n.boundingBox)),An.applyMatrix4(t.matrixWorld),this.union(An)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,It),It.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Je),Tn.subVectors(this.max,Je),we.subVectors(t.a,Je),Re.subVectors(t.b,Je),Ce.subVectors(t.c,Je),jt.subVectors(Re,we),Qt.subVectors(Ce,Re),fe.subVectors(we,Ce);let e=[0,-jt.z,jt.y,0,-Qt.z,Qt.y,0,-fe.z,fe.y,jt.z,0,-jt.x,Qt.z,0,-Qt.x,fe.z,0,-fe.x,-jt.y,jt.x,0,-Qt.y,Qt.x,0,-fe.y,fe.x,0];return!Gi(e,we,Re,Ce,Tn)||(e=[1,0,0,0,1,0,0,0,1],!Gi(e,we,Re,Ce,Tn))?!1:(wn.crossVectors(jt,Qt),e=[wn.x,wn.y,wn.z],Gi(e,we,Re,Ce,Tn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,It).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(It).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zt=[new R,new R,new R,new R,new R,new R,new R,new R],It=new R,An=new se,we=new R,Re=new R,Ce=new R,jt=new R,Qt=new R,fe=new R,Je=new R,Tn=new R,wn=new R,de=new R;function Gi(l,t,e,n,i){for(let s=0,r=l.length-3;s<=r;s+=3){de.fromArray(l,s);let a=i.x*Math.abs(de.x)+i.y*Math.abs(de.y)+i.z*Math.abs(de.z),h=t.dot(de),c=e.dot(de),o=n.dot(de);if(Math.max(-Math.max(h,c,o),Math.min(h,c,o))>a)return!1}return!0}var Vo=new se,$e=new R,Wi=new R,rn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vo.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$e.subVectors(t,this.center);let e=$e.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($e,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($e.copy(t.center).add(Wi)),this.expandByPoint($e.copy(t.center).sub(Wi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kt=new R,Xi=new R,Rn=new R,te=new R,qi=new R,Cn=new R,Yi=new R,$n=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kt.copy(this.origin).addScaledVector(this.direction,e),kt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xi.copy(t).add(e).multiplyScalar(.5),Rn.copy(e).sub(t).normalize(),te.copy(this.origin).sub(Xi);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Rn),a=te.dot(this.direction),h=-te.dot(Rn),c=te.lengthSq(),o=Math.abs(1-r*r),u,f,p,d;if(o>0)if(u=r*h-a,f=r*a-h,d=s*o,u>=0)if(f>=-d)if(f<=d){let m=1/o;u*=m,f*=m,p=u*(u+r*f+2*a)+f*(r*u+f+2*h)+c}else f=s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*h)+c;else f=-s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*h)+c;else f<=-d?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-h),s),p=-u*u+f*(f+2*h)+c):f<=d?(u=0,f=Math.min(Math.max(-s,-h),s),p=f*(f+2*h)+c):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-h),s),p=-u*u+f*(f+2*h)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xi).addScaledVector(Rn,f),p}intersectSphere(t,e){kt.subVectors(t.center,this.origin);let n=kt.dot(this.direction),i=kt.dot(kt)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,h=n+r;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,h,c=1/this.direction.x,o=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),o>=0?(s=(t.min.y-f.y)*o,r=(t.max.y-f.y)*o):(s=(t.max.y-f.y)*o,r=(t.min.y-f.y)*o),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kt)!==null}intersectTriangle(t,e,n,i,s){qi.subVectors(e,t),Cn.subVectors(n,t),Yi.crossVectors(qi,Cn);let r=this.direction.dot(Yi),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;te.subVectors(this.origin,t);let h=a*this.direction.dot(Cn.crossVectors(te,Cn));if(h<0)return null;let c=a*this.direction.dot(qi.cross(te));if(c<0||h+c>r)return null;let o=-a*te.dot(Yi);return o<0?null:this.at(o/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class l{constructor(t,e,n,i,s,r,a,h,c,o,u,f,p,d,m,g){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,h,c,o,u,f,p,d,m,g)}set(t,e,n,i,s,r,a,h,c,o,u,f,p,d,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=h,_[2]=c,_[6]=o,_[10]=u,_[14]=f,_[3]=p,_[7]=d,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ie.setFromMatrixColumn(t,0).length(),s=1/Ie.setFromMatrixColumn(t,1).length(),r=1/Ie.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),o=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*o,p=r*u,d=a*o,m=a*u;e[0]=h*o,e[4]=-h*u,e[8]=c,e[1]=p+d*c,e[5]=f-m*c,e[9]=-a*h,e[2]=m-f*c,e[6]=d+p*c,e[10]=r*h}else if(t.order==="YXZ"){let f=h*o,p=h*u,d=c*o,m=c*u;e[0]=f+m*a,e[4]=d*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*o,e[9]=-a,e[2]=p*a-d,e[6]=m+f*a,e[10]=r*h}else if(t.order==="ZXY"){let f=h*o,p=h*u,d=c*o,m=c*u;e[0]=f-m*a,e[4]=-r*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=r*o,e[9]=m-f*a,e[2]=-r*c,e[6]=a,e[10]=r*h}else if(t.order==="ZYX"){let f=r*o,p=r*u,d=a*o,m=a*u;e[0]=h*o,e[4]=d*c-p,e[8]=f*c+m,e[1]=h*u,e[5]=m*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*h,e[10]=r*h}else if(t.order==="YZX"){let f=r*h,p=r*c,d=a*h,m=a*c;e[0]=h*o,e[4]=m-f*u,e[8]=d*u+p,e[1]=u,e[5]=r*o,e[9]=-a*o,e[2]=-c*o,e[6]=p*u+d,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*h,p=r*c,d=a*h,m=a*c;e[0]=h*o,e[4]=-u,e[8]=c*o,e[1]=f*u+m,e[5]=r*o,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*o,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ho,t,Go)}lookAt(t,e,n){let i=this.elements;return vt.subVectors(t,e),vt.lengthSq()===0&&(vt.z=1),vt.normalize(),ee.crossVectors(n,vt),ee.lengthSq()===0&&(Math.abs(n.z)===1?vt.x+=1e-4:vt.z+=1e-4,vt.normalize(),ee.crossVectors(n,vt)),ee.normalize(),In.crossVectors(vt,ee),i[0]=ee.x,i[4]=In.x,i[8]=vt.x,i[1]=ee.y,i[5]=In.y,i[9]=vt.y,i[2]=ee.z,i[6]=In.z,i[10]=vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],h=n[8],c=n[12],o=n[1],u=n[5],f=n[9],p=n[13],d=n[2],m=n[6],g=n[10],_=n[14],v=n[3],y=n[7],x=n[11],M=n[15],S=i[0],b=i[4],A=i[8],C=i[12],P=i[1],w=i[5],E=i[9],T=i[13],I=i[2],L=i[6],F=i[10],q=i[14],Y=i[3],D=i[7],U=i[11],O=i[15];return s[0]=r*S+a*P+h*I+c*Y,s[4]=r*b+a*w+h*L+c*D,s[8]=r*A+a*E+h*F+c*U,s[12]=r*C+a*T+h*q+c*O,s[1]=o*S+u*P+f*I+p*Y,s[5]=o*b+u*w+f*L+p*D,s[9]=o*A+u*E+f*F+p*U,s[13]=o*C+u*T+f*q+p*O,s[2]=d*S+m*P+g*I+_*Y,s[6]=d*b+m*w+g*L+_*D,s[10]=d*A+m*E+g*F+_*U,s[14]=d*C+m*T+g*q+_*O,s[3]=v*S+y*P+x*I+M*Y,s[7]=v*b+y*w+x*L+M*D,s[11]=v*A+y*E+x*F+M*U,s[15]=v*C+y*T+x*q+M*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],h=t[9],c=t[13],o=t[2],u=t[6],f=t[10],p=t[14],d=t[3],m=t[7],g=t[11],_=t[15];return d*(+s*h*u-i*c*u-s*a*f+n*c*f+i*a*p-n*h*p)+m*(+e*h*p-e*c*f+s*r*f-i*r*p+i*c*o-s*h*o)+g*(+e*c*u-e*a*p-s*r*u+n*r*p+s*a*o-n*c*o)+_*(-i*a*o-e*h*u+e*a*f+i*r*u-n*r*f+n*h*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],h=t[6],c=t[7],o=t[8],u=t[9],f=t[10],p=t[11],d=t[12],m=t[13],g=t[14],_=t[15],v=u*g*c-m*f*c+m*h*p-a*g*p-u*h*_+a*f*_,y=d*f*c-o*g*c-d*h*p+r*g*p+o*h*_-r*f*_,x=o*m*c-d*u*c+d*a*p-r*m*p-o*a*_+r*u*_,M=d*u*h-o*m*h-d*a*f+r*m*f+o*a*g-r*u*g,S=e*v+n*y+i*x+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return t[0]=v*b,t[1]=(m*f*s-u*g*s-m*i*p+n*g*p+u*i*_-n*f*_)*b,t[2]=(a*g*s-m*h*s+m*i*c-n*g*c-a*i*_+n*h*_)*b,t[3]=(u*h*s-a*f*s-u*i*c+n*f*c+a*i*p-n*h*p)*b,t[4]=y*b,t[5]=(o*g*s-d*f*s+d*i*p-e*g*p-o*i*_+e*f*_)*b,t[6]=(d*h*s-r*g*s-d*i*c+e*g*c+r*i*_-e*h*_)*b,t[7]=(r*f*s-o*h*s+o*i*c-e*f*c-r*i*p+e*h*p)*b,t[8]=x*b,t[9]=(d*u*s-o*m*s-d*n*p+e*m*p+o*n*_-e*u*_)*b,t[10]=(r*m*s-d*a*s+d*n*c-e*m*c-r*n*_+e*a*_)*b,t[11]=(o*a*s-r*u*s-o*n*c+e*u*c+r*n*p-e*a*p)*b,t[12]=M*b,t[13]=(o*m*i-d*u*i+d*n*f-e*m*f-o*n*g+e*u*g)*b,t[14]=(d*a*i-r*m*i-d*n*h+e*m*h+r*n*g-e*a*g)*b,t[15]=(r*u*i-o*a*i+o*n*h-e*u*h-r*n*f+e*a*f)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,h=t.z,c=s*r,o=s*a;return this.set(c*r+n,c*a-i*h,c*h+i*a,0,c*a+i*h,o*a+n,o*h-i*r,0,c*h-i*a,o*h+i*r,s*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,h=e._w,c=s+s,o=r+r,u=a+a,f=s*c,p=s*o,d=s*u,m=r*o,g=r*u,_=a*u,v=h*c,y=h*o,x=h*u,M=n.x,S=n.y,b=n.z;return i[0]=(1-(m+_))*M,i[1]=(p+x)*M,i[2]=(d-y)*M,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(f+_))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(d+y)*b,i[9]=(g-v)*b,i[10]=(1-(f+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ie.set(i[0],i[1],i[2]).length(),r=Ie.set(i[4],i[5],i[6]).length(),a=Ie.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pt.copy(this);let c=1/s,o=1/r,u=1/a;return Pt.elements[0]*=c,Pt.elements[1]*=c,Pt.elements[2]*=c,Pt.elements[4]*=o,Pt.elements[5]*=o,Pt.elements[6]*=o,Pt.elements[8]*=u,Pt.elements[9]*=u,Pt.elements[10]*=u,e.setFromRotationMatrix(Pt),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=tn,h=!1){let c=this.elements,o=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,m;if(h)d=s/(r-s),m=r*s/(r-s);else if(a===tn)d=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===xs)d=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=o,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=tn,h=!1){let c=this.elements,o=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,m;if(h)d=1/(r-s),m=r/(r-s);else if(a===tn)d=-2/(r-s),m=-(r+s)/(r-s);else if(a===xs)d=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=o,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ie=new R,Pt=new lt,Ho=new R(0,0,0),Go=new R(1,1,1),ee=new R,In=new R,vt=new R,sr=new lt,rr=new Tt,ze=class l{constructor(t=0,e=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],h=i[1],c=i[5],o=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-o,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-H(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(H(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(H(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-H(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-o,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rr.setFromEuler(this),this.setFromQuaternion(rr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ze.DEFAULT_ORDER="XYZ";var Kn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wo=0,or=new R,Pe=new Tt,Vt=new lt,Pn=new R,Ke=new R,Xo=new R,qo=new Tt,ar=new R(1,0,0),cr=new R(0,1,0),lr=new R(0,0,1),hr={type:"added"},Yo={type:"removed"},Le={type:"childadded",child:null},Zi={type:"childremoved",child:null},Xt=class l extends ge{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wo++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let t=new R,e=new ze,n=new Tt,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new z}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.multiply(Pe),this}rotateOnWorldAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.premultiply(Pe),this}rotateX(t){return this.rotateOnAxis(ar,t)}rotateY(t){return this.rotateOnAxis(cr,t)}rotateZ(t){return this.rotateOnAxis(lr,t)}translateOnAxis(t,e){return or.copy(t).applyQuaternion(this.quaternion),this.position.add(or.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ar,t)}translateY(t){return this.translateOnAxis(cr,t)}translateZ(t){return this.translateOnAxis(lr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pn.copy(t):Pn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ke.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vt.lookAt(Ke,Pn,this.up):Vt.lookAt(Pn,Ke,this.up),this.quaternion.setFromRotationMatrix(Vt),i&&(Vt.extractRotation(i.matrixWorld),Pe.setFromRotationMatrix(Vt),this.quaternion.premultiply(Pe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hr),Le.child=t,this.dispatchEvent(Le),Le.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yo),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hr),Le.child=t,this.dispatchEvent(Le),Le.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ke,t,Xo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ke,qo,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,o=h.length;c<o;c++){let u=h[c];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(t.materials,this.material[h]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(t.animations,h))}}if(e){let a=r(t.geometries),h=r(t.materials),c=r(t.textures),o=r(t.images),u=r(t.shapes),f=r(t.skeletons),p=r(t.animations),d=r(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),o.length>0&&(n.images=o),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function r(a){let h=[];for(let c in a){let o=a[c];delete o.metadata,h.push(o)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Xt.DEFAULT_UP=new R(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=new R,Ht=new R,Ji=new R,Gt=new R,De=new R,Ue=new R,ur=new R,$i=new R,Ki=new R,ji=new R,Qi=new Be,ts=new Be,es=new Be,ie=class l{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Lt.subVectors(t,e),i.cross(Lt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Lt.subVectors(i,e),Ht.subVectors(n,e),Ji.subVectors(t,e);let r=Lt.dot(Lt),a=Lt.dot(Ht),h=Lt.dot(Ji),c=Ht.dot(Ht),o=Ht.dot(Ji),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*h-a*o)*f,d=(r*o-a*h)*f;return s.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gt)===null?!1:Gt.x>=0&&Gt.y>=0&&Gt.x+Gt.y<=1}static getInterpolation(t,e,n,i,s,r,a,h){return this.getBarycoord(t,e,n,i,Gt)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Gt.x),h.addScaledVector(r,Gt.y),h.addScaledVector(a,Gt.z),h)}static getInterpolatedAttribute(t,e,n,i,s,r){return Qi.setScalar(0),ts.setScalar(0),es.setScalar(0),Qi.fromBufferAttribute(t,e),ts.fromBufferAttribute(t,n),es.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Qi,s.x),r.addScaledVector(ts,s.y),r.addScaledVector(es,s.z),r}static isFrontFacing(t,e,n,i){return Lt.subVectors(n,e),Ht.subVectors(t,e),Lt.cross(Ht).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Lt.subVectors(this.c,this.b),Ht.subVectors(this.a,this.b),Lt.cross(Ht).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return l.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return l.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return l.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return l.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return l.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;De.subVectors(i,n),Ue.subVectors(s,n),$i.subVectors(t,n);let h=De.dot($i),c=Ue.dot($i);if(h<=0&&c<=0)return e.copy(n);Ki.subVectors(t,i);let o=De.dot(Ki),u=Ue.dot(Ki);if(o>=0&&u<=o)return e.copy(i);let f=h*u-o*c;if(f<=0&&h>=0&&o<=0)return r=h/(h-o),e.copy(n).addScaledVector(De,r);ji.subVectors(t,s);let p=De.dot(ji),d=Ue.dot(ji);if(d>=0&&p<=d)return e.copy(s);let m=p*c-h*d;if(m<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Ue,a);let g=o*d-p*u;if(g<=0&&u-o>=0&&p-d>=0)return ur.subVectors(s,i),a=(u-o)/(u-o+(p-d)),e.copy(i).addScaledVector(ur,a);let _=1/(g+m+f);return r=m*_,a=f*_,e.copy(n).addScaledVector(De,r).addScaledVector(Ue,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ne={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function ns(l,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?l+(t-l)*6*e:e<1/2?t:e<2/3?l+(t-l)*6*(2/3-e):l}var tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Et.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Et.workingColorSpace){return this.r=t,this.g=e,this.b=n,Et.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Et.workingColorSpace){if(t=Oo(t,1),e=H(e,0,1),n=H(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ns(r,s,t+1/3),this.g=ns(r,s,t),this.b=ns(r,s,t-1/3)}return Et.colorSpaceToWorking(this,i),this}setStyle(t,e=Mt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mt){let n=Tr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wt(t.r),this.g=Wt(t.g),this.b=Wt(t.b),this}copyLinearToSRGB(t){return this.r=Fe(t.r),this.g=Fe(t.g),this.b=Fe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mt){return Et.workingToColorSpace(ct.copy(this),t),Math.round(H(ct.r*255,0,255))*65536+Math.round(H(ct.g*255,0,255))*256+Math.round(H(ct.b*255,0,255))}getHexString(t=Mt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Et.workingColorSpace){Et.workingToColorSpace(ct.copy(this),e);let n=ct.r,i=ct.g,s=ct.b,r=Math.max(n,i,s),a=Math.min(n,i,s),h,c,o=(a+r)/2;if(a===r)h=0,c=0;else{let u=r-a;switch(c=o<=.5?u/(r+a):u/(2-r-a),r){case n:h=(i-s)/u+(i<s?6:0);break;case i:h=(s-n)/u+2;break;case s:h=(n-i)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=o,t}getRGB(t,e=Et.workingColorSpace){return Et.workingToColorSpace(ct.copy(this),e),t.r=ct.r,t.g=ct.g,t.b=ct.b,t}getStyle(t=Mt){Et.workingToColorSpace(ct.copy(this),t);let e=ct.r,n=ct.g,i=ct.b;return t!==Mt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ne),this.setHSL(ne.h+t,ne.s+e,ne.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ne),t.getHSL(Ln);let n=Bi(ne.h,Ln.h,e),i=Bi(ne.s,Ln.s,e),s=Bi(ne.l,Ln.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ct=new tt;tt.NAMES=Tr;var Zo=0,jn=class extends ge{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zo++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=rs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=as,this.blendDst=cs,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=me,this.stencilZFail=me,this.stencilZPass=me,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==as&&(n.blendSrc=this.blendSrc),this.blendDst!==cs&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==me&&(n.stencilFail=this.stencilFail),this.stencilZFail!==me&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==me&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let h=s[a];delete h.metadata,r.push(h)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Q=new R,Dn=new K,Jo=0,At=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jo++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_s,this.updateRanges=[],this.gpuType=br,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXY(e,Dn.x,Dn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Q.fromBufferAttribute(this,e),Q.applyMatrix3(t),this.setXYZ(e,Q.x,Q.y,Q.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Q.fromBufferAttribute(this,e),Q.applyMatrix4(t),this.setXYZ(e,Q.x,Q.y,Q.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Q.fromBufferAttribute(this,e),Q.applyNormalMatrix(t),this.setXYZ(e,Q.x,Q.y,Q.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Q.fromBufferAttribute(this,e),Q.transformDirection(t),this.setXYZ(e,Q.x,Q.y,Q.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ze(e,this.array)),e}setX(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ze(e,this.array)),e}setY(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ze(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ze(e,this.array)),e}setW(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_s&&(t.usage=this.usage),t}};var ti=class extends At{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ei=class extends At{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ht=class extends At{constructor(t,e,n){super(new Float32Array(t),e,n)}},$o=0,bt=new lt,is=new Xt,Ne=new R,yt=new se,je=new se,it=new R,wt=class l extends ge{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$o++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ar(t)?ei:ti)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new z().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bt.makeRotationFromQuaternion(t),this.applyMatrix4(bt),this}rotateX(t){return bt.makeRotationX(t),this.applyMatrix4(bt),this}rotateY(t){return bt.makeRotationY(t),this.applyMatrix4(bt),this}rotateZ(t){return bt.makeRotationZ(t),this.applyMatrix4(bt),this}translate(t,e,n){return bt.makeTranslation(t,e,n),this.applyMatrix4(bt),this}scale(t,e,n){return bt.makeScale(t,e,n),this.applyMatrix4(bt),this}lookAt(t){return is.lookAt(t),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ne).negate(),this.translate(Ne.x,Ne.y,Ne.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];yt.setFromBufferAttribute(s),this.morphTargetsRelative?(it.addVectors(this.boundingBox.min,yt.min),this.boundingBox.expandByPoint(it),it.addVectors(this.boundingBox.max,yt.max),this.boundingBox.expandByPoint(it)):(this.boundingBox.expandByPoint(yt.min),this.boundingBox.expandByPoint(yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(yt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];je.setFromBufferAttribute(a),this.morphTargetsRelative?(it.addVectors(yt.min,je.min),yt.expandByPoint(it),it.addVectors(yt.max,je.max),yt.expandByPoint(it)):(yt.expandByPoint(je.min),yt.expandByPoint(je.max))}yt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)it.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(it));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],h=this.morphTargetsRelative;for(let c=0,o=a.count;c<o;c++)it.fromBufferAttribute(a,c),h&&(Ne.fromBufferAttribute(t,c),it.add(Ne)),i=Math.max(i,n.distanceToSquared(it))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],h=[];for(let A=0;A<n.count;A++)a[A]=new R,h[A]=new R;let c=new R,o=new R,u=new R,f=new K,p=new K,d=new K,m=new R,g=new R;function _(A,C,P){c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,C),d.fromBufferAttribute(s,P),o.sub(c),u.sub(c),p.sub(f),d.sub(f);let w=1/(p.x*d.y-d.x*p.y);isFinite(w)&&(m.copy(o).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(w),g.copy(u).multiplyScalar(p.x).addScaledVector(o,-d.x).multiplyScalar(w),a[A].add(m),a[C].add(m),a[P].add(m),h[A].add(g),h[C].add(g),h[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,C=v.length;A<C;++A){let P=v[A],w=P.start,E=P.count;for(let T=w,I=w+E;T<I;T+=3)_(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new R,x=new R,M=new R,S=new R;function b(A){M.fromBufferAttribute(i,A),S.copy(M);let C=a[A];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),x.crossVectors(S,C);let w=x.dot(h[A])<0?-1:1;r.setXYZW(A,y.x,y.y,y.z,w)}for(let A=0,C=v.length;A<C;++A){let P=v[A],w=P.start,E=P.count;for(let T=w,I=w+E;T<I;T+=3)b(t.getX(T+0)),b(t.getX(T+1)),b(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new R,s=new R,r=new R,a=new R,h=new R,c=new R,o=new R,u=new R;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.subVectors(r,s),u.subVectors(i,s),o.cross(u),a.fromBufferAttribute(n,d),h.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(o),h.add(o),c.add(o),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),o.subVectors(r,s),u.subVectors(i,s),o.cross(u),n.setXYZ(f+0,o.x,o.y,o.z),n.setXYZ(f+1,o.x,o.y,o.z),n.setXYZ(f+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)it.fromBufferAttribute(t,e),it.normalize(),t.setXYZ(e,it.x,it.y,it.z)}toNonIndexed(){function t(a,h){let c=a.array,o=a.itemSize,u=a.normalized,f=new c.constructor(h.length*o),p=0,d=0;for(let m=0,g=h.length;m<g;m++){a.isInterleavedBufferAttribute?p=h[m]*a.data.stride+a.offset:p=h[m]*o;for(let _=0;_<o;_++)f[d++]=c[p++]}return new At(f,o,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new l,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],c=t(h,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let o=0,u=c.length;o<u;o++){let f=c[o],p=t(f,n);h.push(p)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,h=r.length;a<h;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],o=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];o.push(p.toJSON(t.data))}o.length>0&&(i[h]=o,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let o=i[c];this.setAttribute(c,o.clone(e))}let s=t.morphAttributes;for(let c in s){let o=[],u=s[c];for(let f=0,p=u.length;f<p;f++)o.push(u[f].clone(e));this.morphAttributes[c]=o}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,o=r.length;c<o;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=new lt,pe=new $n,Un=new rn,dr=new R,Nn=new R,Fn=new R,On=new R,ss=new R,Bn=new R,pr=new R,zn=new R,on=class extends Xt{constructor(t=new wt,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Bn.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let o=a[h],u=s[h];o!==0&&(ss.fromBufferAttribute(u,t),r?Bn.addScaledVector(ss,o):Bn.addScaledVector(ss.sub(e),o))}e.add(Bn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Un.copy(n.boundingSphere),Un.applyMatrix4(s),pe.copy(t.ray).recast(t.near),!(Un.containsPoint(pe.origin)===!1&&(pe.intersectSphere(Un,dr)===null||pe.origin.distanceToSquared(dr)>(t.far-t.near)**2))&&(fr.copy(s).invert(),pe.copy(t.ray).applyMatrix4(fr),!(n.boundingBox!==null&&pe.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pe)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,o=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let d=0,m=f.length;d<m;d++){let g=f[d],_=r[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,M=y;x<M;x+=3){let S=a.getX(x),b=a.getX(x+1),A=a.getX(x+2);i=kn(this,_,t,n,c,o,u,S,b,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=d,_=m;g<_;g+=3){let v=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);i=kn(this,r,t,n,c,o,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(h!==void 0)if(Array.isArray(r))for(let d=0,m=f.length;d<m;d++){let g=f[d],_=r[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,M=y;x<M;x+=3){let S=x,b=x+1,A=x+2;i=kn(this,_,t,n,c,o,u,S,b,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),m=Math.min(h.count,p.start+p.count);for(let g=d,_=m;g<_;g+=3){let v=g,y=g+1,x=g+2;i=kn(this,r,t,n,c,o,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Ko(l,t,e,n,i,s,r,a){let h;if(t.side===xr?h=n.intersectTriangle(r,s,i,!0,a):h=n.intersectTriangle(i,s,r,t.side===qn,a),h===null)return null;zn.copy(a),zn.applyMatrix4(l.matrixWorld);let c=e.ray.origin.distanceTo(zn);return c<e.near||c>e.far?null:{distance:c,point:zn.clone(),object:l}}function kn(l,t,e,n,i,s,r,a,h,c){l.getVertexPosition(a,Nn),l.getVertexPosition(h,Fn),l.getVertexPosition(c,On);let o=Ko(l,t,e,n,Nn,Fn,On,pr);if(o){let u=new R;ie.getBarycoord(pr,Nn,Fn,On,u),i&&(o.uv=ie.getInterpolatedAttribute(i,a,h,c,u,new K)),s&&(o.uv1=ie.getInterpolatedAttribute(s,a,h,c,u,new K)),r&&(o.normal=ie.getInterpolatedAttribute(r,a,h,c,u,new R),o.normal.dot(n.direction)>0&&o.normal.multiplyScalar(-1));let f={a,b:h,c,normal:new R,materialIndex:0};ie.getNormal(Nn,Fn,On,f.normal),o.face=f,o.barycoord=u}return o}function wr(l){let t={};for(let e in l){t[e]={};for(let n in l[e]){let i=l[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ut(l){let t={};for(let e=0;e<l.length;e++){let n=wr(l[e]);for(let i in n)t[i]=n[i]}return t}var an=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ke=class l extends wt{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let o=[],u=[],f=[],p=[],d=0,m=[],g=n/2,_=0;v(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(o),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function v(){let x=new R,M=new R,S=0,b=(e-t)/n;for(let A=0;A<=s;A++){let C=[],P=A/s,w=P*(e-t)+t;for(let E=0;E<=i;E++){let T=E/i,I=T*h+a,L=Math.sin(I),F=Math.cos(I);M.x=w*L,M.y=-P*n+g,M.z=w*F,u.push(M.x,M.y,M.z),x.set(L,b,F).normalize(),f.push(x.x,x.y,x.z),p.push(T,1-P),C.push(d++)}m.push(C)}for(let A=0;A<i;A++)for(let C=0;C<s;C++){let P=m[C][A],w=m[C+1][A],E=m[C+1][A+1],T=m[C][A+1];(t>0||C!==0)&&(o.push(P,w,T),S+=3),(e>0||C!==s-1)&&(o.push(w,E,T),S+=3)}c.addGroup(_,S,0),_+=S}function y(x){let M=d,S=new K,b=new R,A=0,C=x===!0?t:e,P=x===!0?1:-1;for(let E=1;E<=i;E++)u.push(0,g*P,0),f.push(0,P,0),p.push(.5,.5),d++;let w=d;for(let E=0;E<=i;E++){let I=E/i*h+a,L=Math.cos(I),F=Math.sin(I);b.x=C*F,b.y=g*P,b.z=C*L,u.push(b.x,b.y,b.z),f.push(0,P,0),S.x=L*.5+.5,S.y=F*.5*P+.5,p.push(S.x,S.y),d++}for(let E=0;E<i;E++){let T=M+E,I=w+E;x===!0?o.push(I,I+1,T):o.push(I+1,I,T),A+=3}c.addGroup(_,A,x===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class l extends ke{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new l(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function jo(l,t,e=2){let n=t&&t.length,i=n?t[0]*e:l.length,s=Rr(l,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,h,c;if(n&&(s=ia(l,t,s,e)),l.length>80*e){a=1/0,h=1/0;let o=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let p=l[f],d=l[f+1];p<a&&(a=p),d<h&&(h=d),p>o&&(o=p),d>u&&(u=d)}c=Math.max(o-a,u-h),c=c!==0?32767/c:0}return ln(s,r,e,a,h,c,0),r}function Rr(l,t,e,n,i){let s;if(i===pa(l,t,e,n)>0)for(let r=t;r<e;r+=n)s=mr(r/n|0,l[r],l[r+1],s);else for(let r=e-n;r>=t;r-=n)s=mr(r/n|0,l[r],l[r+1],s);return s&&Ve(s,s.next)&&(un(s),s=s.next),s}function _e(l,t){if(!l)return l;t||(t=l);let e=l,n;do if(n=!1,!e.steiner&&(Ve(e,e.next)||$(e.prev,e,e.next)===0)){if(un(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ln(l,t,e,n,i,s,r){if(!l)return;!r&&s&&ca(l,n,i,s);let a=l;for(;l.prev!==l.next;){let h=l.prev,c=l.next;if(s?ta(l,n,i,s):Qo(l)){t.push(h.i,l.i,c.i),un(l),l=c.next,a=c.next;continue}if(l=c,l===a){r?r===1?(l=ea(_e(l),t),ln(l,t,e,n,i,s,2)):r===2&&na(l,t,e,n,i,s):ln(_e(l),t,e,n,i,s,1);break}}}function Qo(l){let t=l.prev,e=l,n=l.next;if($(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,h=e.y,c=n.y,o=Math.min(i,s,r),u=Math.min(a,h,c),f=Math.max(i,s,r),p=Math.max(a,h,c),d=n.next;for(;d!==t;){if(d.x>=o&&d.x<=f&&d.y>=u&&d.y<=p&&en(i,a,s,h,r,c,d.x,d.y)&&$(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ta(l,t,e,n){let i=l.prev,s=l,r=l.next;if($(i,s,r)>=0)return!1;let a=i.x,h=s.x,c=r.x,o=i.y,u=s.y,f=r.y,p=Math.min(a,h,c),d=Math.min(o,u,f),m=Math.max(a,h,c),g=Math.max(o,u,f),_=Ms(p,d,t,e,n),v=Ms(m,g,t,e,n),y=l.prevZ,x=l.nextZ;for(;y&&y.z>=_&&x&&x.z<=v;){if(y.x>=p&&y.x<=m&&y.y>=d&&y.y<=g&&y!==i&&y!==r&&en(a,o,h,u,c,f,y.x,y.y)&&$(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=m&&x.y>=d&&x.y<=g&&x!==i&&x!==r&&en(a,o,h,u,c,f,x.x,x.y)&&$(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=m&&y.y>=d&&y.y<=g&&y!==i&&y!==r&&en(a,o,h,u,c,f,y.x,y.y)&&$(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=m&&x.y>=d&&x.y<=g&&x!==i&&x!==r&&en(a,o,h,u,c,f,x.x,x.y)&&$(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ea(l,t){let e=l;do{let n=e.prev,i=e.next.next;!Ve(n,i)&&Ir(n,e,e.next,i)&&hn(n,i)&&hn(i,n)&&(t.push(n.i,e.i,i.i),un(e),un(e.next),e=l=i),e=e.next}while(e!==l);return _e(e)}function na(l,t,e,n,i,s){let r=l;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ua(r,a)){let h=Pr(r,a);r=_e(r,r.next),h=_e(h,h.next),ln(r,t,e,n,i,s,0),ln(h,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==l)}function ia(l,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,h=s<r-1?t[s+1]*n:l.length,c=Rr(l,a,h,n,!1);c===c.next&&(c.steiner=!0),i.push(ha(c))}i.sort(sa);for(let s=0;s<i.length;s++)e=ra(i[s],e);return e}function sa(l,t){let e=l.x-t.x;if(e===0&&(e=l.y-t.y,e===0)){let n=(l.next.y-l.y)/(l.next.x-l.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ra(l,t){let e=oa(l,t);if(!e)return t;let n=Pr(e,l);return _e(n,n.next),_e(e,e.next)}function oa(l,t){let e=t,n=l.x,i=l.y,s=-1/0,r;if(Ve(l,e))return e;do{if(Ve(l,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,h=r.x,c=r.y,o=1/0;e=r;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Cr(i<c?n:s,i,h,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);hn(e,l)&&(u<o||u===o&&(e.x>r.x||e.x===r.x&&aa(r,e)))&&(r=e,o=u)}e=e.next}while(e!==a);return r}function aa(l,t){return $(l.prev,l,t.prev)<0&&$(t.next,l,l.next)<0}function ca(l,t,e,n){let i=l;do i.z===0&&(i.z=Ms(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==l);i.prevZ.nextZ=null,i.prevZ=null,la(i)}function la(l){let t,e=1;do{let n=l,i;l=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let h=e;for(;a>0||h>0&&r;)a!==0&&(h===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,h--),s?s.nextZ=i:l=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return l}function Ms(l,t,e,n,i){return l=(l-e)*i|0,t=(t-n)*i|0,l=(l|l<<8)&16711935,l=(l|l<<4)&252645135,l=(l|l<<2)&858993459,l=(l|l<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,l|t<<1}function ha(l){let t=l,e=l;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==l);return e}function Cr(l,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(l-r)*(s-a)&&(l-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function en(l,t,e,n,i,s,r,a){return!(l===r&&t===a)&&Cr(l,t,e,n,i,s,r,a)}function ua(l,t){return l.next.i!==t.i&&l.prev.i!==t.i&&!fa(l,t)&&(hn(l,t)&&hn(t,l)&&da(l,t)&&($(l.prev,l,t.prev)||$(l,t.prev,t))||Ve(l,t)&&$(l.prev,l,l.next)>0&&$(t.prev,t,t.next)>0)}function $(l,t,e){return(t.y-l.y)*(e.x-t.x)-(t.x-l.x)*(e.y-t.y)}function Ve(l,t){return l.x===t.x&&l.y===t.y}function Ir(l,t,e,n){let i=Hn($(l,t,e)),s=Hn($(l,t,n)),r=Hn($(e,n,l)),a=Hn($(e,n,t));return!!(i!==s&&r!==a||i===0&&Vn(l,e,t)||s===0&&Vn(l,n,t)||r===0&&Vn(e,l,n)||a===0&&Vn(e,t,n))}function Vn(l,t,e){return t.x<=Math.max(l.x,e.x)&&t.x>=Math.min(l.x,e.x)&&t.y<=Math.max(l.y,e.y)&&t.y>=Math.min(l.y,e.y)}function Hn(l){return l>0?1:l<0?-1:0}function fa(l,t){let e=l;do{if(e.i!==l.i&&e.next.i!==l.i&&e.i!==t.i&&e.next.i!==t.i&&Ir(e,e.next,l,t))return!0;e=e.next}while(e!==l);return!1}function hn(l,t){return $(l.prev,l,l.next)<0?$(l,t,l.next)>=0&&$(l,l.prev,t)>=0:$(l,t,l.prev)<0||$(l,l.next,t)<0}function da(l,t){let e=l,n=!1,i=(l.x+t.x)/2,s=(l.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==l);return n}function Pr(l,t){let e=Ss(l.i,l.x,l.y),n=Ss(t.i,t.x,t.y),i=l.next,s=t.prev;return l.next=t,t.prev=l,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function mr(l,t,e,n){let i=Ss(l,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function un(l){l.next.prev=l.prev,l.prev.next=l.next,l.prevZ&&(l.prevZ.nextZ=l.nextZ),l.nextZ&&(l.nextZ.prevZ=l.prevZ)}function Ss(l,t,e){return{i:l,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pa(l,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(l[r]-l[s])*(l[s+1]+l[r+1]),r=s;return i}var bs=class{static triangulate(t,e,n=2){return jo(t,e,n)}},qt=class l{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return l.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];gr(t),_r(n,t);let r=t.length;e.forEach(gr);for(let h=0;h<e.length;h++)i.push(r),r+=e[h].length,_r(n,e[h]);let a=bs.triangulate(n,i);for(let h=0;h<a.length;h+=3)s.push(a.slice(h,h+3));return s}};function gr(l){let t=l.length;t>2&&l[t-1].equals(l[0])&&l.pop()}function _r(l,t){for(let e=0;e<t.length;e++)l.push(t[e].x),l.push(t[e].y)}function Gn(l,t){return!l||l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function ma(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}var xe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ni=class extends xe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:us,endingEnd:us}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],h=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case fs:s=t,a=2*e-n;break;case ds:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case fs:r=t,h=2*n-e;break;case ds:r=1,h=n+i[1]-i[0];break;default:r=t-1,h=e}let c=(n-e)*.5,o=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-n),this._offsetPrev=s*o,this._offsetNext=r*o}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,o=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),m=d*d,g=m*d,_=-f*g+2*f*m-f*d,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*d+1,y=(-1-p)*g+(1.5+p)*m+.5*d,x=p*g-p*m;for(let M=0;M!==a;++M)s[M]=_*r[o+M]+v*r[c+M]+y*r[h+M]+x*r[u+M];return s}},ii=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,o=(n-e)/(i-e),u=1-o;for(let f=0;f!==a;++f)s[f]=r[c+f]*u+r[h+f]*o;return s}},si=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},St=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gn(e,this.TimeBufferType),this.values=Gn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gn(t.times,Array),values:Gn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new si(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ii(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ni(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sn:e=this.InterpolantFactoryMethodDiscrete;break;case Yn:e=this.InterpolantFactoryMethodLinear;break;case Wn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sn;case this.InterpolantFactoryMethodLinear:return Yn;case this.InterpolantFactoryMethodSmooth:return Wn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,r),t=!1;break}r=h}if(i!==void 0&&ma(i))for(let a=0,h=i.length;a!==h;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wn,s=t.length-1,r=1;for(let a=1;a<s;++a){let h=!1,c=t[a],o=t[a+1];if(c!==o&&(a!==1||c!==t[0]))if(i)h=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let m=e[u+d];if(m!==e[f+d]||m!==e[p+d]){h=!0;break}}}if(h){if(a!==r){t[r]=t[a];let u=a*n,f=r*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,h=r*n,c=0;c!==n;++c)e[h+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};St.prototype.ValueTypeName="";St.prototype.TimeBufferType=Float32Array;St.prototype.ValueBufferType=Float32Array;St.prototype.DefaultInterpolation=Yn;var re=class extends St{constructor(t,e,n){super(t,e,n)}};re.prototype.ValueTypeName="bool";re.prototype.ValueBufferType=Array;re.prototype.DefaultInterpolation=sn;re.prototype.InterpolantFactoryMethodLinear=void 0;re.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};ri.prototype.ValueTypeName="color";var oi=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};oi.prototype.ValueTypeName="number";var ai=class extends xe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,h=(n-e)/(i-e),c=t*a;for(let o=c+a;c!==o;c+=4)Tt.slerpFlat(s,0,r,c-a,r,c,h);return s}},fn=class extends St{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ai(this.times,this.values,this.getValueSize(),t)}};fn.prototype.ValueTypeName="quaternion";fn.prototype.InterpolantFactoryMethodSmooth=void 0;var oe=class extends St{constructor(t,e,n){super(t,e,n)}};oe.prototype.ValueTypeName="string";oe.prototype.ValueBufferType=Array;oe.prototype.DefaultInterpolation=sn;oe.prototype.InterpolantFactoryMethodLinear=void 0;oe.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends St{constructor(t,e,n,i){super(t,e,n,i)}};ci.prototype.ValueTypeName="vector";var li=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(o){a++,s===!1&&i.onStart!==void 0&&i.onStart(o,r,a),s=!0},this.itemEnd=function(o){r++,i.onProgress!==void 0&&i.onProgress(o,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(o){i.onError!==void 0&&i.onError(o)},this.resolveURL=function(o){return h?h(o):o},this.setURLModifier=function(o){return h=o,this},this.addHandler=function(o,u){return c.push(o,u),this},this.removeHandler=function(o){let u=c.indexOf(o);return u!==-1&&c.splice(u,2),this},this.getHandler=function(o){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(o))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lr=new li,hi=class{constructor(t){this.manager=t!==void 0?t:Lr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us="\\[\\]\\.:\\/",ga=new RegExp("["+Us+"]","g"),Ns="[^"+Us+"]",_a="[^"+Us.replace("\\.","")+"]",xa=/((?:WC+[\/:])*)/.source.replace("WC",Ns),va=/(WCOD+)?/.source.replace("WCOD",_a),ya=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ns),Ma=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ns),Sa=new RegExp("^"+xa+va+ya+Ma+"$"),ba=["material","materials","bones","map"],Es=class{constructor(t,e,n){let i=n||Z.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Z=class l{constructor(t,e,n){this.path=e,this.parsedPath=n||l.parseTrackName(e),this.node=l.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new l.Composite(t,e,n):new l(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ga,"")}static parseTrackName(t){let e=Sa.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ba.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=l.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===c){c=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Z.Composite=Es;Z.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Z.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Z.prototype.GetterByBindingType=[Z.prototype._getValue_direct,Z.prototype._getValue_array,Z.prototype._getValue_arrayElement,Z.prototype._getValue_toArray];Z.prototype.SetterByBindingTypeAndVersioning=[[Z.prototype._setValue_direct,Z.prototype._setValue_direct_setNeedsUpdate,Z.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_array,Z.prototype._setValue_array_setNeedsUpdate,Z.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_arrayElement,Z.prototype._setValue_arrayElement_setNeedsUpdate,Z.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Z.prototype._setValue_fromArray,Z.prototype._setValue_fromArray_setNeedsUpdate,Z.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Pa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,La=`#ifdef USE_ALPHAHASH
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
#endif`,Da=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ua=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Na=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oa=`#ifdef USE_AOMAP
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
#endif`,Ba=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,za=`#ifdef USE_BATCHING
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
#endif`,ka=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Va=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ha=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ga=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wa=`#ifdef USE_IRIDESCENCE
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
#endif`,Xa=`#ifdef USE_BUMPMAP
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
#endif`,qa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ya=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Za=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ja=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$a=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ka=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ja=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qa=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tc=`#define PI 3.141592653589793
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
} // validated`,ec=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nc=`vec3 transformedNormal = objectNormal;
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
#endif`,ic=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ac="gl_FragColor = linearToOutputTexel( gl_FragColor );",cc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uc=`#ifdef USE_ENVMAP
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
#endif`,fc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_c=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xc=`#ifdef USE_GRADIENTMAP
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
}`,vc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sc=`uniform bool receiveShadow;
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
#endif`,bc=`#ifdef USE_ENVMAP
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
#endif`,Ec=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rc=`PhysicalMaterial material;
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
#endif`,Cc=`struct PhysicalMaterial {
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
}`,Ic=`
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
#endif`,Pc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kc=`#if defined( USE_POINTS_UV )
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
#endif`,Vc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qc=`#ifdef USE_MORPHTARGETS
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
#endif`,Yc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qc=`#ifdef USE_NORMALMAP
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
#endif`,tl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,el=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,il=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ol=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,al=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ul=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ml=`float getShadowMask() {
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
}`,gl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_l=`#ifdef USE_SKINNING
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
#endif`,xl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vl=`#ifdef USE_SKINNING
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
#endif`,yl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ml=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,El=`#ifdef USE_TRANSMISSION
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
#endif`,Al=`#ifdef USE_TRANSMISSION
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
#endif`,Tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Il=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pl=`uniform sampler2D t2D;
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
}`,Ll=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ul=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fl=`#include <common>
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
}`,Ol=`#if DEPTH_PACKING == 3200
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
}`,Bl=`#define DISTANCE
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
}`,zl=`#define DISTANCE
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
}`,kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hl=`uniform float scale;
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
}`,Gl=`uniform vec3 diffuse;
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
}`,Wl=`#include <common>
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
}`,Xl=`uniform vec3 diffuse;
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
}`,ql=`#define LAMBERT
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
}`,Yl=`#define LAMBERT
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
}`,Zl=`#define MATCAP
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
}`,Jl=`#define MATCAP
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
}`,$l=`#define NORMAL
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
}`,Kl=`#define NORMAL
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
}`,jl=`#define PHONG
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
}`,Ql=`#define PHONG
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
}`,th=`#define STANDARD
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
}`,eh=`#define STANDARD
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
}`,nh=`#define TOON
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
}`,ih=`#define TOON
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
}`,sh=`uniform float size;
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
}`,rh=`uniform vec3 diffuse;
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
}`,oh=`#include <common>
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
}`,ah=`uniform vec3 color;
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
}`,ch=`uniform float rotation;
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
}`,lh=`uniform vec3 diffuse;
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
}`,V={alphahash_fragment:Pa,alphahash_pars_fragment:La,alphamap_fragment:Da,alphamap_pars_fragment:Ua,alphatest_fragment:Na,alphatest_pars_fragment:Fa,aomap_fragment:Oa,aomap_pars_fragment:Ba,batching_pars_vertex:za,batching_vertex:ka,begin_vertex:Va,beginnormal_vertex:Ha,bsdfs:Ga,iridescence_fragment:Wa,bumpmap_pars_fragment:Xa,clipping_planes_fragment:qa,clipping_planes_pars_fragment:Ya,clipping_planes_pars_vertex:Za,clipping_planes_vertex:Ja,color_fragment:$a,color_pars_fragment:Ka,color_pars_vertex:ja,color_vertex:Qa,common:tc,cube_uv_reflection_fragment:ec,defaultnormal_vertex:nc,displacementmap_pars_vertex:ic,displacementmap_vertex:sc,emissivemap_fragment:rc,emissivemap_pars_fragment:oc,colorspace_fragment:ac,colorspace_pars_fragment:cc,envmap_fragment:lc,envmap_common_pars_fragment:hc,envmap_pars_fragment:uc,envmap_pars_vertex:fc,envmap_physical_pars_fragment:bc,envmap_vertex:dc,fog_vertex:pc,fog_pars_vertex:mc,fog_fragment:gc,fog_pars_fragment:_c,gradientmap_pars_fragment:xc,lightmap_pars_fragment:vc,lights_lambert_fragment:yc,lights_lambert_pars_fragment:Mc,lights_pars_begin:Sc,lights_toon_fragment:Ec,lights_toon_pars_fragment:Ac,lights_phong_fragment:Tc,lights_phong_pars_fragment:wc,lights_physical_fragment:Rc,lights_physical_pars_fragment:Cc,lights_fragment_begin:Ic,lights_fragment_maps:Pc,lights_fragment_end:Lc,logdepthbuf_fragment:Dc,logdepthbuf_pars_fragment:Uc,logdepthbuf_pars_vertex:Nc,logdepthbuf_vertex:Fc,map_fragment:Oc,map_pars_fragment:Bc,map_particle_fragment:zc,map_particle_pars_fragment:kc,metalnessmap_fragment:Vc,metalnessmap_pars_fragment:Hc,morphinstance_vertex:Gc,morphcolor_vertex:Wc,morphnormal_vertex:Xc,morphtarget_pars_vertex:qc,morphtarget_vertex:Yc,normal_fragment_begin:Zc,normal_fragment_maps:Jc,normal_pars_fragment:$c,normal_pars_vertex:Kc,normal_vertex:jc,normalmap_pars_fragment:Qc,clearcoat_normal_fragment_begin:tl,clearcoat_normal_fragment_maps:el,clearcoat_pars_fragment:nl,iridescence_pars_fragment:il,opaque_fragment:sl,packing:rl,premultiplied_alpha_fragment:ol,project_vertex:al,dithering_fragment:cl,dithering_pars_fragment:ll,roughnessmap_fragment:hl,roughnessmap_pars_fragment:ul,shadowmap_pars_fragment:fl,shadowmap_pars_vertex:dl,shadowmap_vertex:pl,shadowmask_pars_fragment:ml,skinbase_vertex:gl,skinning_pars_vertex:_l,skinning_vertex:xl,skinnormal_vertex:vl,specularmap_fragment:yl,specularmap_pars_fragment:Ml,tonemapping_fragment:Sl,tonemapping_pars_fragment:bl,transmission_fragment:El,transmission_pars_fragment:Al,uv_pars_fragment:Tl,uv_pars_vertex:wl,uv_vertex:Rl,worldpos_vertex:Cl,background_vert:Il,background_frag:Pl,backgroundCube_vert:Ll,backgroundCube_frag:Dl,cube_vert:Ul,cube_frag:Nl,depth_vert:Fl,depth_frag:Ol,distanceRGBA_vert:Bl,distanceRGBA_frag:zl,equirect_vert:kl,equirect_frag:Vl,linedashed_vert:Hl,linedashed_frag:Gl,meshbasic_vert:Wl,meshbasic_frag:Xl,meshlambert_vert:ql,meshlambert_frag:Yl,meshmatcap_vert:Zl,meshmatcap_frag:Jl,meshnormal_vert:$l,meshnormal_frag:Kl,meshphong_vert:jl,meshphong_frag:Ql,meshphysical_vert:th,meshphysical_frag:eh,meshtoon_vert:nh,meshtoon_frag:ih,points_vert:sh,points_frag:rh,shadow_vert:oh,shadow_frag:ah,sprite_vert:ch,sprite_frag:lh},N={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},Dr={basic:{uniforms:ut([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:ut([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new tt(0)}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:ut([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:ut([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:ut([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new tt(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:ut([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:ut([N.points,N.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:ut([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:ut([N.common,N.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:ut([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:ut([N.sprite,N.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distanceRGBA:{uniforms:ut([N.common,N.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distanceRGBA_vert,fragmentShader:V.distanceRGBA_frag},shadow:{uniforms:ut([N.lights,N.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};Dr.physical={uniforms:ut([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag};var ve=(1+Math.sqrt(5))/2,Ge=1/ve,rg=[new R(-ve,Ge,0),new R(ve,Ge,0),new R(-Ge,0,ve),new R(Ge,0,ve),new R(0,ve,-Ge),new R(0,ve,Ge),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];var og=new Float32Array(16),ag=new Float32Array(9),cg=new Float32Array(4);var lg={[As]:Ts,[ws]:Is,[Rs]:Ps,[nn]:Cs,[Ts]:As,[Is]:ws,[Ps]:Rs,[Cs]:nn};var Ur={teresa:[1.07,1.09,1.09,1.06,1.06,1.17,1.34,1.37,1.29,1.23,1.12,1,.94,.87,.86,.98,1.11,1.24,1.49,1.44,.99,.71,.73,1.03,1.14,1.11,1.06,1.01,.88,.82,.82,.83,.88,1.02,1.01,.57,.21,.2,.2,.2,.2,.2,.2,.28,.56,.68,.78,.89,1.23,1.53,1.45,1.19,1.1,1.02,.97,1.03,1.19,1.2,1.05,.96,1.03,1.26,1.17,.7,.47,.56,.94,1.11,1.12,1.14,1.12,1.08,1.07,1.08,1.07,1.05,.98,.98,1.09,1.21,1.21,1.14,1.08,.95,.87,.91,1.05,1.09,1.1,1.09,1.1,1.15,1.12,.96,.85,.92,1.19,1.27,1.19,1.08,.64,.2,.2,.2,.2,.3,.95,1.29,.98,.77,.8,1,.93,.53,.32,.27,.28,.32,.56,.93,1.07,1.14,1.16,1.15,1.14,1.14,1.2,1.22,1.21,1.17,1.21,1.35,1.35,1.15,1,.98,1.02,1.02,1.01,1,1,1],antonio:[.2,.2,.2,.45,1.63,.84,.33,.29,.44,.59,.89,1.38,1.44,1.16,.91,.48,.24,.28,.82,1.29,1.31,1.29,1.36,1.6,1.6,1.21,.89,.88,1.09,1.22,1.31,1.39,1.41,1.39,1.37,1.22,1.05,1.03,1.15,1.18,1.05,.9,.93,1.17,1.3,1.34,1.39,1.41,1.45,1.25,.65,.31,.34,.8,1.17,1.31,1.45,1.4,1.16,1.06,1.03,1,1.07,1.36,1.47,1.34,1.21,1.15,1.08,1.07,1.17,1.28,1.29,1.22,1.17,1.07,.96,.98,1.14,1.23,1.25,1.25,1.29,1.42,1.42,1.12,.81,.79,.97,1.08,1.13,1.17,1.19,1.22,1.23,1.2,1.17,1.18,1.26,1.25,1.03,.8,.81,1.06,1.23,1.25,1.25,1.25,1.26,1.24,1.13,1,1.02,1.22,1.34,1.37,1.39,1.36,1.24,1.19,1.21,1.22,1.2,1.17,1.14,1.02,.88,.96,1.46,1.53,.91,.49,.5,.95,1.28,1.23,1.12,1.11,1.15,1.16,1.13,1.09,1.06,.99,1.02,1.4,2.1,.73,.2,.2,.2,.2,.2,.2,.5,1,1,1],amazonas:[1.46,1.46,1.43,1.32,1.25,1.18,1.1,1.1,1.19,1.25,1.3,1.35,1.35,1.28,1.24,1.2,1.15,1.15,1.2,1.23,1.26,1.29,1.21,.99,.9,.98,1.12,1.15,1.12,1.12,1.19,1.31,1.3,1.2,1.16,1.22,1.31,1.33,1.3,1.27,1.23,1.17,1.16,1.17,1.19,1.2,1.21,1.21,1.17,1.03,.98,.98,1.02,1.18,1.25,1.2,1.13,1.13,1.19,1.21,1.19,1.18,1.11,.9,.86,1.03,1.27,1.19,.81,.71,.91,1.23,1.26,1.07,1.01,1.04,1.08,1.09,1.11,1.15,1.24,1.34,1.32,1.19,1.16,1.23,1.32,1.25,1,.93,1.01,1.11,1.15,1.19,1.22,1.3,1.4,1.21,.73,.65,.89,1.27,1.33,1.17,1.13,1.22,1.33,1.29,1.09,1.02,1.02,1.03,1.09,1.29,1.34,1.14,.95,.97,1.16,1.17,.87,.59,.27,.2,.2,.2,1.32,.27,.2,.2,.2,.38,1.39,1.18,1.03,1,1,1,1,1,1,1,1,1,1.02,1.06,1.06,1.12,1.32,1.45,1.36,1.08,1,1,1],cristiano:[1.05,1.09,1.15,1.29,1.32,1.25,1.18,1.14,1.09,1.07,1.07,1.07,1.1,1.18,1.2,1.08,.94,.96,1.16,1.27,1.28,1.26,1.24,1.18,1.16,1.16,1.17,1.16,1.11,1.09,1.14,1.2,1.17,1,.94,1.05,1.22,1.25,1.19,1.16,1.18,1.21,1.19,1.09,1.05,1.09,1.15,1.19,1.23,1.26,1.27,1.26,1.28,1.35,1.37,1.25,1.06,1.03,1.1,1.15,1.18,1.22,1.2,1.09,1.04,1.05,1.08,1.04,.91,.86,.97,1.18,1.21,1.09,1.05,1.13,1.28,1.12,.65,.49,.62,.95,1.08,1.05,1,.86,.69,.65,.66,.68,.76,.87,.94,1.08,1.19,1.27,1.38,1.39,1.31,1.27,1.25,1.24,1.19,1.08,1.02,1.05,1.12,1.14,1.14,1.15,1.29,1.54,1.19,.42,.25,.44,1.31,1.05,.2,.2,.2,1.24,1.18,.2,.2,.2,.59,1.02,1.25,1.33,.94,.52,.45,.5,.56,.74,1.11,1.22,1.11,1.04,1.08,1.21,1.27,1.34,1.34,1.2,1.04,1.04,1.22,1.33,1.31,1.24,1.22,1.23,1.22,1.1,.95,.93,.97,1,1.07,1.19,1.19,1.05,.98,1.05,1.18,1.23,1.18,1.04,1,1]};var X=(l,t)=>{let e=atob(l),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new t(n.buffer)},hh=.46,ye=.15,Nr={k:.0145,base:.07},uh=[{rms:hh,ganho:1},{rms:1,ganho:.84,nome:"pedra"},{rms:.78,ganho:1.5,nome:"cimento"},{rms:1.1,ganho:1.36,nome:"terra"},{rms:.6,ganho:.97,nome:"bloquete"}],ae=512,Fs=.125,Zt=new Float32Array(ae*ae);{let l=1234567,t=()=>(l=Math.imul(l^l>>>15,2246822519)+2654435769|0,((l^l>>>13)>>>0)/4294967296);for(let n of[64,32,16,8,4,2]){let i=ae/n,s=Float32Array.from({length:i*i},()=>t()*2-1),r=Math.sqrt(n*Fs);for(let a=0;a<ae;a++)for(let h=0;h<ae;h++){let c=h/n,o=a/n,u=c|0,f=o|0,p=c-u,d=o-f;p=p*p*(3-2*p),d=d*d*(3-2*d);let m=(u+1)%i,g=(f+1)%i;Zt[a*ae+h]+=r*((s[f*i+u]*(1-p)+s[f*i+m]*p)*(1-d)+(s[g*i+u]*(1-p)+s[g*i+m]*p)*d)}}let e=0;for(let n of Zt)e+=n*n;e=Math.sqrt(e/Zt.length);for(let n=0;n<Zt.length;n++)Zt[n]/=e}function Yt(l,t){l/=Fs,t/=Fs;let e=Math.floor(l),n=Math.floor(t),i=l-e,s=t-n,r=e&511,a=e+1&511,h=(n&511)*ae,c=(n+1&511)*ae;return(Zt[h+r]*(1-i)+Zt[h+a]*i)*(1-s)+(Zt[c+r]*(1-i)+Zt[c+a]*i)*s}var fh=[(l,t)=>Yt(l,t),(l,t)=>Yt(l,t)*.5+Yt(l*3,t*3)*.9,(l,t)=>Yt(l,t),(l,t)=>Yt(l,t)*(.6+.5*Math.min(2,Math.abs(Yt(l*.13+9,t*.13)))),(l,t)=>Yt(l,t)*.6+Yt(l*4,t*4)*.7],fi=class l{constructor(t,e,n=4){this.lx=t.lx,this.lz=t.lz,this.p=t.passo,[this.nx,this.nz]=t.h.n,this.h=X(t.h.d,Uint16Array),this.esc=t.esc||200,t.liso&&(this.h=Float32Array.from(this.h,(r,a)=>r+t.liso[a]*this.esc/100)),this.w=t.lx,this.hh=t.lz;let i=this.w*this.hh;this.sd=new Uint8Array(i),this.rm=new Uint8Array(i),this.ob=new Uint8Array(i);for(let r=0;r<i;r++)this.sd[r]=e[r*n],this.rm[r]=e[r*n+1],this.ob[r]=e[r*n+2];this.piso=t.cara?.p?X(t.cara.p,Uint8Array):null,this.rota=t.rotas.ida.p,this.ajusta(Ur[t.avenida?.id??"teresa"]||[]),this.leDanos(X(t.danos,Float32Array)),this.solidos=new Map;let s=X(t.solidos,Int16Array);for(let r=0;r<s.length;r+=2)this.poe(this.solidos,{x:s[r]/20,z:s[r+1]/20,r:.2},.2);for(let[r,a]of t.pilares||[])this.poe(this.solidos,{x:r,z:a,r:.5},.5)}static pronto(t){let{danos:e,...n}=t,i=Object.assign(Object.create(l.prototype),n,{aj:null,solidos:new Map});return i.leDanos(e),i}listas(){let{lx:t,lz:e,p:n,nx:i,nz:s,h:r,esc:a,w:h,hh:c,sd:o,rm:u,ob:f,piso:p,crus:d}=this;return{lx:t,lz:e,p:n,nx:i,nz:s,h:r,esc:a,w:h,hh:c,sd:o,rm:u,ob:f,piso:p,danos:d}}leDanos(t){this.crus=t,this.danos=new Map,this.listaDanos=[];for(let e=0;e<t.length;e+=6){let n={x:t[e],z:t[e+1],r:t[e+2],prof:t[e+3],ang:t[e+4],tipo:t[e+5]};this.listaDanos.push(n),this.poe(this.danos,n,n.r)}}ajusta(t){this.aj=null;let e=this.rota;if(!t.length||!e.length)return;this.aj=new Uint8Array(this.w*this.hh).fill(100);let n=new Map;for(let i=0;i<e.length/2;i++){let s=Math.min(t.length-1.001,i/10),r=s|0,a=(t[r]*(1-(s-r))+t[r+1]*(s-r))*100,h=Math.round(e[2*i]/20+this.lx/2),c=Math.round(e[2*i+1]/20+this.lz/2);for(let o=c-9;o<=c+9;o++)for(let u=h-9;u<=h+9;u++){let f=(u-h)**2+(o-c)**2,p=o*this.w+u;f<81&&f<(n.get(p)??1e9)&&u>=0&&o>=0&&u<this.w&&o<this.hh&&(n.set(p,f),this.aj[p]=Math.min(255,a))}}}poe(t,e,n){for(let i=Math.floor((e.x-n)/4);i<=Math.floor((e.x+n)/4);i++)for(let s=Math.floor((e.z-n)/4);s<=Math.floor((e.z+n)/4);s++){let r=i*4096+s;(t.get(r)||t.set(r,[]).get(r)).push(e)}}perto(t,e,n){return t.get(Math.floor(e/4)*4096+Math.floor(n/4))}amostra(t,e,n){let i=e+this.lx/2-.5,s=n+this.lz/2-.5;i=Math.min(Math.max(i,0),this.w-1.001),s=Math.min(Math.max(s,0),this.hh-1.001);let r=i|0,a=s|0,h=i-r,c=s-a,o=a*this.w+r,u=this.w;return(t[o]*(1-h)+t[o+1]*h)*(1-c)+(t[o+u]*(1-h)+t[o+u+1]*h)*c}relevo(t,e){let n=(t+this.lx/2)/this.p,i=(e+this.lz/2)/this.p;n=Math.min(Math.max(n,0),this.nx-1.001),i=Math.min(Math.max(i,0),this.nz-1.001);let s=n|0,r=i|0,a=n-s,h=i-r,c=r*this.nx+s,o=this.h;return((o[c]*(1-a)+o[c+1]*a)*(1-h)+(o[c+this.nx]*(1-a)+o[c+this.nx+1]*a)*h)/this.esc}correcao(t,e,n){let i=(e+this.lx/2)/this.p,s=(n+this.lz/2)/this.p;i=Math.min(Math.max(i,0),this.nx-1.001),s=Math.min(Math.max(s,0),this.nz-1.001);let r=i|0,a=s|0,h=i-r,c=s-a,o=a*this.nx+r;return((t[o]*(1-h)+t[o+1]*h)*(1-c)+(t[o+this.nx]*(1-h)+t[o+this.nx+1]*h)*c)/100}borda(t,e){return(this.amostra(this.sd,t,e)-128)/16}naPista(t,e){return this.borda(t,e)>-.3}obstaculo(t,e){return this.amostra(this.ob,t,e)/16}medido(t,e){let n=Math.round(t+this.lx/2-.5),i=Math.round(e+this.lz/2-.5);return n<0||i<0||n>=this.w||i>=this.hh?0:this.rm[i*this.w+n]/100}tipoPiso(t,e){let n=this.piso;if(!n)return 0;let i=Math.floor(t/2+125),s=Math.floor(e/2+125);return n[(s<0?0:s>249?249:s)*250+(i<0?0:i>249?249:i)]}aspereza(t,e,n,i){let s=uh[t];return fh[t](e,n)*Math.max(0,Math.max(i||s.rms,.2)-Nr.base)*Nr.k*s.ganho}rua(t,e){let n=this.medido(t,e);if(!this.piso)return this.aspereza(0,t,e,n);let i=this.tipoPiso(t-1,e-1),s=this.tipoPiso(t+1,e-1),r=this.tipoPiso(t-1,e+1),a=this.tipoPiso(t+1,e+1);if(i===s&&i===r&&i===a)return this.aspereza(i,t,e,n);let h=t/2-.5,c=e/2-.5,o=h-Math.floor(h),u=c-Math.floor(c);return(1-o)*(1-u)*this.aspereza(i,t,e,n)+o*(1-u)*this.aspereza(s,t,e,n)+(1-o)*u*this.aspereza(r,t,e,n)+o*u*this.aspereza(a,t,e,n)}dano(t,e){let n=0,i=this.perto(this.danos,t,e);if(i)for(let s of i){let r=Math.hypot(t-s.x,e-s.z)/s.r;if(!(r>=1))if(s.tipo===0){let a=Math.min(1,(1-r)/.38);n-=s.prof*a*a*(3-2*a)}else n+=s.prof*Math.min(1,(1-r)/.12)}return n}altura(t,e){let n=this.borda(t,e),i=this.relevo(t,e);return n<.08&&(i+=ye*Math.min(1,(.08-n)/.16)),i+(n>0?(this.aj?this.rua(t,e)*this.amostra(this.aj,t,e)/100:this.rua(t,e))+this.dano(t,e):Yt(t*.7,e*.7)*.012)}};var Fr=2,di=class{constructor(t,e){this.Q=new Map,this.celulas=new Set;for(let[n,i,s,r,a,h]of t.l){let c=X(s,Int16Array),o=c.length/2,u=Array.from({length:o},(d,m)=>[n+c[2*m]/20,i+c[2*m+1]/20]),f=u.map((d,m)=>{let g=u[Math.max(0,m-1)],_=u[Math.min(o-1,m+1)],v=_[0]-g[0],y=_[1]-g[1],x=Math.hypot(v,y)||1;return[y/x,-v/x]}),p=0;for(let d=0;d+1<o;d++){let m=u[d],g=u[d+1],_=Math.hypot(g[0]-m[0],g[1]-m[1]);if(_<.05)continue;let v=e((m[0]+g[0])/2,(m[1]+g[1])/2).join("_");(this.Q.get(v)||this.Q.set(v,[]).get(v)).push({a:m,c:g,na:f[d],nc:f[d+1],s:p,L:_,larg:r,dupla:a,tachao:h}),p+=_;for(let y=0;y<1;y+=1/Math.ceil(_))for(let x of[-r/2,0,r/2])this.celulas.add(this.chave(m[0]+(g[0]-m[0])*y+f[d][0]*x,m[1]+(g[1]-m[1])*y+f[d][1]*x))}}}chave(t,e){return(Math.floor(t/Fr)+2e4)*5e4+Math.floor(e/Fr)+2e4}em(t,e){return this.celulas.has(this.chave(t,e))}geometria(t,e,n,i=()=>!1){let s=this.Q.get(t);if(!s)return null;let r=[],a=[],h=[],c=(u,f)=>{let p=e.borda(u,f);return e.relevo(u,f)+(p<.08?ye*Math.min(1,(.08-p)/.16):0)+.035};for(let u of s){if(i((u.a[0]+u.c[0])/2,(u.a[1]+u.c[1])/2))continue;let f=r.length/3,p=Math.max(1,Math.ceil(u.L/1.6)),d=3;for(let m=0;m<=p;m++)for(let g=0;g<=d;g++){let _=m/p,v=(g/d-.5)*u.larg,y=u.na[0]+(u.nc[0]-u.na[0])*_,x=u.na[1]+(u.nc[1]-u.na[1])*_,M=u.a[0]+(u.c[0]-u.a[0])*_+y*v-n.x,S=u.a[1]+(u.c[1]-u.a[1])*_+x*v-n.z;r.push(M,c(M,S),S),a.push(u.s+u.L*_,v,u.larg,u.dupla+2*u.tachao)}for(let m=0;m<p;m++)for(let g=0;g<d;g++){let _=f+m*(d+1)+g,v=_+d+1;h.push(_,_+1,v,v,_+1,v+1)}}if(!h.length)return null;for(let u=0;u<h.length;u+=3){let[f,p,d]=[h[u]*3,h[u+1]*3,h[u+2]*3];(r[p+2]-r[f+2])*(r[d]-r[f])-(r[p]-r[f])*(r[d+2]-r[f+2])<0&&([h[u+1],h[u+2]]=[h[u+2],h[u+1]])}let o=new wt;return o.setAttribute("position",new ht(r,3)),o.setAttribute("aK",new ht(a,4)),o.setIndex(h),o.computeVertexNormals(),o}};var Me=.9,dh=.85,pi=.5,mi=2.6,ce=10,ph=5,pn=(l,t)=>(Math.floor(l/ce)+3e3)*8e3+Math.floor(t/ce)+3e3,gi=Object.freeze([]),xi=class{constructor(t,e=null){this.grade=new Map,this.aterro=new Map,this.pilares=[],this.passarelas=t.a||[];for(let n of[t.t,t.ta||[]])for(let i=0;i<n.length;i+=4)this.pilares.push(n.slice(i,i+4));this.l=t.v.map(n=>{let i=X(n.p,Int16Array),s=i.length/6,r=(h,c,o=0)=>Float64Array.from({length:s},(u,f)=>i[6*f+h]/c+o),a={n:s,x:r(0,20,n.o[0]),z:r(1,20,n.o[1]),h:r(2,50),g:r(3,50),e:r(4,50),d:r(5,50),lig:[!!(n.f&1),!!(n.f&2)]};return this.poe(a),a}),this.tuneis=(e?.t||[]).map(n=>{let i=X(n.p,Int16Array),s=i.length/4,r=(c,o,u)=>Float64Array.from({length:s},(f,p)=>i[4*p+c]/o+u),a=new Float64Array(s).fill(n.w),h={n:s,x:r(0,20,n.o[0]),z:r(1,20,n.o[1]),h:r(2,50,n.y0),g:r(3,50,n.y0),e:a,d:a,lig:[!1,!1],tunel:n.nome,boca:n.boca};return this.poe(h),h}),this.corte=new Map(Object.entries(e?.corte||{}))}poe(t){for(let e=0;e<t.n-1;e++){let n=Math.max(t.e[e],t.d[e],t.e[e+1],t.d[e+1])+ph,i=Math.min(t.x[e],t.x[e+1])-n,s=Math.max(t.x[e],t.x[e+1])+n,r=Math.min(t.z[e],t.z[e+1])-n,a=Math.max(t.z[e],t.z[e+1])+n;for(let h=Math.floor(i/ce);h<=Math.floor(s/ce);h++)for(let c=Math.floor(r/ce);c<=Math.floor(a/ce);c++){let o=pn(h*ce,c*ce);(this.grade.get(o)||this.grade.set(o,[]).get(o)).push([t,e]),this.eMuro(t,e)&&(this.aterro.get(o)||this.aterro.set(o,[]).get(o)).push([t,e])}}}eMuro(t,e){let n=t.h[e]-t.g[e],i=t.h[e+1]-t.g[e+1],s=Math.min(n,i);return!t.tunel&&s>=pi&&s<=mi&&Math.max(n,i)<mi+1}tem(t,e){return this.grade.has(pn(t,e))}furo(t,e){for(let[n,i]of this.grade.get(pn(t,e))||[]){if(!n.tunel)continue;let s=this.pedaco(n,i,t,e),r=i>=n.boca[0]&&i<n.boca[1];if(s.m<(r?-.1:.25)||s.f<-6.8)continue;let a=n.n-1,h=(c,o)=>(t-n.x[c])*(n.x[o]-n.x[c])+(e-n.z[c])*(n.z[o]-n.z[c])<0;if(!h(0,1)&&!h(a,a-1))return!0}return!1}tunel(t,e,n){for(let i of this.todos(t,e))if(i.d.tunel&&n>i.h-1.6&&n<i.h+5.5)return i;return null}pedaco(t,e,n,i,s=1/0){let r=t.x[e],a=t.z[e],h=t.x[e+1]-r,c=t.z[e+1]-a,o=h*h+c*c||1,u=n-r,f=i-a,p=(u*h+f*c)/o,d=p<0?0:p>1?1:p,m=u-h*d,g=f-c*d,_=Math.sqrt(m*m+g*g),v=p<0&&e===0&&!t.lig[0]||p>1&&e===t.n-2&&!t.lig[1],y=u*c-f*h>0?t.e:t.d,x=v?-Math.max(.01,_):y[e]+d*(y[e+1]-y[e])-_;if(x<-s)return null;let M=t.h[e]+d*(t.h[e+1]-t.h[e]);return{d:t,i:e,h:M,f:M-t.g[e]-d*(t.g[e+1]-t.g[e]),m:x}}todos(t,e,n=0){let i=this.grade.get(pn(t,e));if(!i)return gi;let s=gi;for(let r=0;r<i.length;r++){let a=i[r][0],h=this.pedaco(a,i[r][1],t,e,n);if(!h)continue;let c=0;for(;c<s.length&&(s[c].d!==a||Math.abs(s[c].h-h.h)>=2);)c++;c<s.length?h.m>s[c].m&&(s[c]=h):s===gi?s=[h]:s.push(h)}return s}em(t,e,n,i,s=0){let r=this.todos(t,e,s);if(!r.length)return null;let a=f=>!(f.d.tunel?n<f.h-1.6||n>f.h+5.5:n<f.h-.9||i>f.h),h=null;for(let f of r)a(f)&&(!h||f.m>=0>(h.m>=0)||f.m>=0==h.m>=0&&Math.abs(n-f.h)<Math.abs(n-h.h))&&(h=f);if(!h)return null;let c=0,o=0,u=-9;for(let f of r)if(a(f)&&Math.abs(f.h-h.h)<1.6){let p=Math.max(f.m,0)+.001;c+=f.h*p,o+=p,u=Math.max(u,(f.d.tunel?f.f>-1.5:f.f<pi)?9:f.m)}return{d:h.d,h:c/o,lado:u}}muro(t,e,n=null,i=-1e4){let s=this.aterro.get(pn(t,e)),r=99;if(!s)return r;for(let[a,h]of s){if(n?.includes(a))continue;let c=this.pedaco(a,h,t,e);c.h-i>.35&&(r=Math.min(r,-c.m))}return r}entrando(t,e){let n=this.todos(t,e);return n.length?n.filter(i=>i.f<pi).map(i=>i.d):gi}cobre(t,e,n=0){return this.todos(t,e,n).some(i=>!i.d.tunel||i.f>-8)}geometrias(){let t=new Map,e=(i,s)=>{let r=Math.floor(i/500)+"_"+Math.floor(s/500);return t.get(r)||t.set(r,{x:(Math.floor(i/500)+.5)*500,z:(Math.floor(s/500)+.5)*500,pista:_i(),concreto:_i(),chao:_i(),galeria:_i()}).get(r)};for(let i of this.l){let s=Array.from({length:i.n},(o,u)=>{let f=Math.max(0,u-1),p=Math.min(i.n-1,u+1),d=i.x[p]-i.x[f],m=i.z[p]-i.z[f],g=Math.hypot(d,m)||1;return[m/g,-d/g]}),r=[0];for(let o=1;o<i.n;o++)r.push(r[o-1]+Math.hypot(i.x[o]-i.x[o-1],i.z[o]-i.z[o-1]));let a=(o,u,f)=>[i.x[o]+s[o][0]*u,f,i.z[o]+s[o][1]*u],h=o=>i.h[o]-i.g[o],c=[1,-1].map(o=>Array.from({length:i.n},(u,f)=>{if(h(f)<pi)return!0;let[p,,d]=a(f,o*((o>0?i.e:i.d)[f]-.1),0);return this.todos(p,d).some(m=>m.d!==i&&m.m>.3&&Math.abs(m.h-i.h[f])<1.6)}));for(let o=0;o<i.n-1;o++){let u=e(i.x[o],i.z[o]),f=o+1,p=.02,d=(v,y,x,M,S,b)=>Dt(v,y,x,M,S,b);d(u.pista,a(o,i.e[o],i.h[o]+p),a(o,-i.d[o],i.h[o]+p),a(f,-i.d[f],i.h[f]+p),a(f,i.e[f],i.h[f]+p),[[r[o],0,i.e[o]+i.d[o]],[r[o],i.e[o]+i.d[o],i.e[o]+i.d[o]],[r[f],i.e[f]+i.d[f],i.e[f]+i.d[f]],[r[f],0,i.e[f]+i.d[f]]]);let m=Math.min(h(o),h(f))<mi,g=v=>m?i.g[v]-1.2:i.h[v]-Me;m||d(u.concreto,a(o,-i.d[o],i.h[o]-Me),a(o,i.e[o],i.h[o]-Me),a(f,i.e[f],i.h[f]-Me),a(f,-i.d[f],i.h[f]-Me),[[r[o],0],[r[o],6],[r[f],6],[r[f],0]]),[1,-1].forEach((v,y)=>{let x=v>0?i.e:i.d,M=c[y][o]||c[y][f],S=A=>i.h[A]+(M?0:dh),b=A=>[[r[A],g(A)],[r[A],S(A)]];if(d(u.concreto,a(o,v*x[o],g(o)),a(o,v*x[o],S(o)),a(f,v*x[f],S(f)),a(f,v*x[f],g(f)),[b(o)[0],b(o)[1],b(f)[1],b(f)[0]]),!M){let A=C=>v*(x[C]-.22);d(u.concreto,a(o,A(o),i.h[o]),a(o,A(o),S(o)),a(f,A(f),S(f)),a(f,A(f),i.h[f]),[[r[o],i.h[o]],[r[o],S(o)],[r[f],S(f)],[r[f],i.h[f]]]),d(u.concreto,a(o,A(o),S(o)),a(o,v*x[o],S(o)),a(f,v*x[f],S(f)),a(f,A(f),S(f)),[[r[o],0],[r[o],.22],[r[f],.22],[r[f],0]])}});let _=o>0&&Math.min(h(o-1),h(o))<mi;o>0&&_!==m&&d(u.concreto,a(o,-i.d[o],i.g[o]-1.2),a(o,i.e[o],i.g[o]-1.2),a(o,i.e[o],i.h[o]-.02),a(o,-i.d[o],i.h[o]-.02),[[0,i.g[o]],[i.e[o]+i.d[o],i.g[o]],[i.e[o]+i.d[o],i.h[o]],[0,i.h[o]]])}for(let[o,u]of[[0,0],[i.n-1,1]])if(i.lig[u]){let f=e(i.x[o],i.z[o]),p=Math.min(i.e[o],i.d[o]),d=i.h[o]+.005;for(let m=0;m<12;m++){let g=_=>[i.x[o]+p*Math.cos(_*Math.PI/6),d,i.z[o]+p*Math.sin(_*Math.PI/6)];Dt(f.pista,[i.x[o],d,i.z[o]],g(m),g(m+1),g(m+1),[[0,9,99],[0,9,99],[0,9,99],[0,9,99]])}}}for(let i of this.tuneis)this.galeria(i,e);for(let[i,s,r,a]of this.pilares){let h=e(i,s).concreto;for(let c=0;c<12;c++){let o=(u,f)=>[i+.55*Math.cos(u*Math.PI/6),f,s+.55*Math.sin(u*Math.PI/6)];Dt(h,o(c,r),o(c,a),o(c+1,a),o(c+1,r),[[c*.29,r],[c*.29,a],[c*.29+.29,a],[c*.29+.29,r]])}}let n=this.passarelas;for(let i=0;i<n.length;i+=9){let s=e(n[i],n[i+2]).concreto,r=[0,3,6].map(a=>[n[i+a],n[i+a+1],n[i+a+2]]);Dt(s,r[0],r[1],r[2],r[2],r.map(a=>[a[0]+a[2],a[1]]).concat([[0,0]]))}return[...t.values()]}galeria(t,e){let n=t.e[0],[i,s]=t.boca,r=Array.from({length:t.n},(o,u)=>{let f=Math.max(0,u-1),p=Math.min(t.n-1,u+1),d=t.x[p]-t.x[f],m=t.z[p]-t.z[f],g=Math.hypot(d,m)||1;return[m/g,-d/g]}),a=(o,u,f)=>[t.x[o]+r[o][0]*u,t.h[o]+f,t.z[o]+r[o][1]*u],h=[[n,-.1],[n,1.1],[n,3.6],...Array.from({length:9},(o,u)=>[n*Math.cos((u+1)*Math.PI/10),3.6+2.6*Math.sin((u+1)*Math.PI/10)]),[-n,3.6],[-n,1.1],[-n,-.1]],c=0;for(let o=0;o<t.n-1;o++){let u=o+1,f=Math.hypot(t.x[u]-t.x[o],t.z[u]-t.z[o]),p=o>=i&&o<s,d=e(t.x[o],t.z[o]),m=p?d.chao:d.pista,g=2*n;if(Dt(m,a(o,n,.03),a(o,-n,.03),a(u,-n,.03),a(u,n,.03),[[c,0,g],[c,g,g],[c+f,g,g],[c+f,0,g]]),p)for(let _=0;_+1<h.length;_++){let[v,y]=h[_],[x,M]=h[_+1];Dt(d.galeria,a(o,v,y),a(u,v,y),a(u,x,M),a(o,x,M),[[c,y,v/n],[c+f,y,v/n],[c+f,M,x/n],[c,M,x/n]])}c+=f}for(let[o,u]of[[0,i],[s,t.n-1]])for(let f=o;f<u;f++){let p=f+1,d=e(t.x[f],t.z[f]),m=n+1.3,g=(y,x,M)=>[y[0]+(t.x[x]-t.x[f+p-x])/3*M,y[1],y[2]+(t.z[x]-t.z[f+p-x])/3*M],_=f===0?.8:0,v=p===t.n-1?.8:0;Dt(d.concreto,g(a(f,m,-.1),f,_),g(a(f,-m,-.1),f,_),g(a(p,-m,-.1),p,v),g(a(p,m,-.1),p,v),[[0,0],[2*m,0],[2*m,3],[0,3]])}for(let[o,u]of[[i,-1],[s,1]]){let f=e(t.x[o],t.z[o]),p=[-r[o][1]*u,r[o][0]*u],d=(b,A,C)=>{let P=a(o,b,A);return[P[0]+p[0]*C,P[1],P[2]+p[1]*C]},m=n+4.5,g=8.6,_=([b,A])=>A<=3.6?[Math.sign(b)*m,A<0?-2.5:A]:[b/n*m,g],v=b=>[b[0],b[1]],y=f.concreto,x=[...h.slice(0,3),...h.slice(3,-3),...h.slice(-3)],M=[m,g],S=[-m,g];for(let b of[1.2])for(let A=0;A+1<x.length;A++){let C=x[A],P=x[A+1],w=_(C),E=_(P);Dt(y,d(...C,b),d(...P,b),d(...E,b),d(...w,b),[v(C),v(P),v(E),v(w)]),Dt(y,d(...C,0),d(...P,0),d(...P,b),d(...C,b),[[C[0],0],[P[0],0],[P[0],b],[C[0],b]])}for(let[b,A]of[[M,2],[S,x.length-4]]){let C=x[A],P=x[A+1],w=_(C),E=_(P);Dt(y,d(...w,1.2),d(...E,1.2),d(...b,1.2),d(...b,1.2),[v(w),v(E),b,b])}for(let[b,A]of[[[m,-2.5],[m,g]],[[m,g],[-m,g]],[[-m,g],[-m,-2.5]]])Dt(y,d(...b,1.2),d(...A,1.2),d(...A,-8),d(...b,-8),[[0,b[1]],[0,A[1]],[9.2,A[1]],[9.2,b[1]]])}}monta(t,e){this.cena=new an,this.cena.matrixAutoUpdate=!1,this.blocos=[];let n={vert:"attribute vec3 aV; varying vec3 vV;",vertCorpo:"vV=aV;"},i=u=>Object.fromEntries(Object.entries(u).map(([f,p])=>[f,{value:e[p]}])),s=t.material(`
      vec2 p=vP.xz; vec4 a=tx(tA,p*.28); vec3 an=tx(tAn,p*.28).rgb; float gr=fbm(p*.35+40.); cor=a.rgb*vec3(.50,.50,.505)*(.80+.42*gr); rel=(an.rg-.5)*vec2(1.3,-1.3); asp=.86;
      float w=vV.z, l=vV.y, aa=fwidth(l)+.01; float junta=smoothstep(.10,.04,abs(mod(vV.x,27.)-13.5)); cor*=1.-.6*junta*step(w,90.);
      float n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx; float linha=smoothstep(.07+aa,.07,min(abs(l-.45),abs(w-.45-l)));
      float meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.06+aa,.06,meio); cor=mix(cor,vec3(.62,.62,.60)*(.7+.5*a.r),max(linha,d0)*.85*step(w,90.));
    `,{...n,vert:n.vert,uniforms:i({tA:"asfalto",tAn:"asfalto_n"}),decl:"varying vec3 vV; uniform sampler2D tA,tAn;",side:He}),r=t.material("vec2 u=vV.xy; vec4 c=tx(tC,u*.2); cor=c.rgb*vec3(1.9,2.0,2.1); cor*=.62+.6*fbm(vec2(u.x*.8,u.y*.15)); cor*=1.-.25*smoothstep(.03,.0,abs(mod(u.x,6.)-3.)); asp=.92; relN=vec3(0.,(texture2D(tCn,u*.2).g-.5)*.6,0.);",{...n,uniforms:i({tC:"concreto",tCn:"concreto_n"}),decl:"varying vec3 vV; uniform sampler2D tC,tCn;",side:He}),a="float lm=abs(mod(vV.x,9.)-4.5); float cl=.34+.66*exp(-lm*lm*.22);",h=u=>{let f=u.onBeforeCompile;u.onBeforeCompile=(d,m)=>{f.call(u,d,m),d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=brilho;
#include <opaque_fragment>`).replace("void main() {",`vec3 brilho=vec3(0.);
void main() {`)};let p=u.customProgramCacheKey();return u.customProgramCacheKey=()=>"tunel"+p,u},c=h(t.material(`${a} vec4 c=tx(tC,vV.xy*.2); cor=c.rgb*vec3(1.5,1.45,1.35); vec2 az=abs(fract(vV.xy/vec2(.6,.3))-.5); if(vV.y<3.2){ cor=vec3(.62,.60,.54)*(.85+.3*fbm(vV.xy*.4)); cor*=1.-.25*smoothstep(.46,.49,max(az.x,az.y)); } if(vV.y<1.1&&vV.y>.95) cor=vec3(.75,.45,.05); cor*=.75+.35*fbm(vV.xy*vec2(.1,.5));
      float lu=step(abs(abs(vV.z)-.55),.045)*step(lm,.75)*step(4.,vV.y); brilho=mix(cor*vec3(1.,.80,.55)*cl*.62,vec3(1.6,1.25,.8),lu);`,{...n,uniforms:i({tC:"concreto"}),decl:"varying vec3 vV; uniform sampler2D tC;",side:He})),o=h(t.material(`${a} vec4 a=tx(tA,vP.xz*.28); cor=a.rgb*vec3(.55,.54,.52)*(.8+.4*fbm(vP.xz*.35)); float w=vV.z, l=vV.y, n=max(1.,floor((w-.8)/3.1)), fx=(w-.9)/n, k=(l-.45)/fx, aa=fwidth(l)+.01; float linha=smoothstep(.08+aa,.08,min(abs(l-.45),abs(w-.45-l))), meio=abs(fract(k+.5)-.5)*fx, d0=step(.5,k)*step(k,n-.5)*step(mod(vV.x,8.),3.)*smoothstep(.07+aa,.07,meio);
      cor=mix(cor,vec3(.70),max(linha,d0)*.85); brilho=cor*vec3(1.,.82,.6)*cl*1.5;`,{...n,uniforms:i({tA:"asfalto"}),decl:"varying vec3 vV; uniform sampler2D tA;",side:He}));for(let u of this.geometrias())for(let[f,p]of[[u.pista,s],[u.concreto,r],[u.chao,o],[u.galeria,c]])if(f.p.length){let d=new wt;d.setAttribute("position",new ht(f.p.map((g,_)=>_%3===0?g-u.x:_%3===2?g-u.z:g),3)),d.setAttribute("normal",new ht(f.n,3)),d.setAttribute("aV",new ht(f.v,3));let m=new on(d,p);m.position.set(u.x,0,u.z),m.updateMatrix(),m.matrixAutoUpdate=!1,m.castShadow=m.receiveShadow=!0,this.blocos.push(m),this.cena.add(m)}return this.cena}corta(t,e){for(let n of this.blocos||[])n.visible=Math.hypot(n.position.x-t.x,n.position.z-t.z)<e+350}},_i=()=>({p:[],n:[],v:[]});function Dt(l,t,e,n,i,s){let r=(a,h,c,o)=>{let u=h[0]-a[0],f=h[1]-a[1],p=h[2]-a[2],d=c[0]-a[0],m=c[1]-a[1],g=c[2]-a[2],_=[f*g-p*m,p*d-u*g,u*m-f*d],v=Math.hypot(..._);if(!(v<1e-6)){_=_.map(y=>y/v),_[1]<-.5&&l.cima&&(_=_.map(y=>-y));for(let[y,x]of[[a,o[0]],[h,o[1]],[c,o[2]]])l.p.push(...y),l.n.push(..._),l.v.push(x[0],x[1],x[2]??0)}};r(t,e,n,s),r(t,n,i,[s[0],s[2],s[3]])}var Ft=[611366.9,77969395e-1],Mi=[611570.9,77970557e-1],Or=Math.hypot(Mi[0]-Ft[0],Mi[1]-Ft[1]),Nt=[(Mi[0]-Ft[0])/Or,(Mi[1]-Ft[1])/Or],Os=(l,t)=>[Ft[0]+Nt[0]*l-Nt[1]*t,Ft[1]+Nt[1]*l+Nt[0]*t],vi=134,yi=226,mh=[[[[611544.4,77971421e-1],[611541.5,77971311e-1],[611528.3,77970801e-1],[611523.6,77970621e-1],[611516.9,77970375e-1],[611525.4,77970195e-1]],4.2],[[[611525.4,77970195e-1],[611559,77970388e-1],[611561.5,77970423e-1],[611561.1,77970463e-1],[611559.9,77970483e-1],[611553.8,77970584e-1],[611528.3,77970801e-1]],4.2]],gh=(l,t,e)=>{let n=e[0]-t[0],i=e[1]-t[1],s=Math.max(0,Math.min(1,((l[0]-t[0])*n+(l[1]-t[1])*i)/(n*n+i*i)));return Math.hypot(l[0]-t[0]-n*s,l[1]-t[1]-i*s)},Br=(l,t)=>mh.every(([e,n])=>e.slice(1).every((i,s)=>gh(l,e[s],i)>n+t)),_h=[142,151,160,169,187,196,205,213],We=3.5,Se=4,zr=[[.8,.14,.16],[.92,.74,.12],[.14,.55,.25],[.15,.4,.78],[.85,.4,.1],[.6,.22,.7],[.9,.9,.88],[.12,.7,.7]],Bs=class{constructor(){this.p=[],this.n=[],this.u=[]}quad(t,e,n,i,s,r,a,h,c){let o=e.map((d,m)=>d-t[m]),u=i.map((d,m)=>d-t[m]),f=[o[1]*u[2]-o[2]*u[1],o[2]*u[0]-o[0]*u[2],o[0]*u[1]-o[1]*u[0]],p=Math.hypot(...f)||1;for(let[d,m,g]of[[t,r,a],[e,h,a],[n,h,c],[t,r,a],[n,h,c],[i,r,c]])this.p.push(...d),this.n.push(f[0]/p,f[1]/p,f[2]/p),this.u.push(m,g,s)}caixa(t,e,n,i,s,r,a,h){let c=[-s[1],s[0]],o=(p,d,m)=>[t+s[0]*r/2*p+c[0]*a/2*d,m,e+s[1]*r/2*p+c[1]*a/2*d],u=(i-n)/Se;[[[-1,1],[1,1],r],[[1,1],[1,-1],a],[[1,-1],[-1,-1],r],[[-1,-1],[-1,1],a]].forEach(([[p,d],[m,g],_],v)=>{let y=(v*.37+t*.11)%1;this.quad(o(p,d,n),o(m,g,n),o(m,g,i),o(p,d,i),h[v%h.length],y,0,y+_/Se,u)})}peca(){let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=this.p;for(let n=0;n<e.length;n++){let i=n%3;e[n]<t[i]&&(t[i]=e[n]),e[n]>t[i+3]&&(t[i+3]=e[n])}return{m:"baixio",s:3,c:t,a:{position:[Float32Array.from(e),3],normal:[Float32Array.from(this.n),3],aU:[Float32Array.from(this.u),3]}}}};function zs(l,t,e,n,i,s,r,a=!0,h=.035){let[c,o,u,f]=i,p=[],d=[],m=[],g=(x,M)=>{let S=l.t.borda(x,M);return l.t.relevo(x,M)+(S<.08?ye*Math.min(1,(.08-S)/.16):0)+h},{lx:_,lz:v}=l.d;for(let x=c;x<u;x+=s)for(let M=o;M<f;M+=s){let[S,b]=t([x+s/2,M+s/2],e);if(a&&(Math.abs(S)>_/2||Math.abs(b)>v/2)||!n(x+s/2,M+s/2)||a&&l.t.naPista(S,b))continue;let A=[[x,M],[x+s,M],[x+s,M+s],[x,M+s]].map(C=>{let[P,w]=t(C,e);return[P,g(P,w),w]});for(let C of[0,1,2,0,2,3])p.push(...A[C]),d.push(0,1,0),m.push(...r)}if(!p.length)return null;let y=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let x=0;x<p.length;x++){let M=x%3;y[M]=Math.min(y[M],p[x]),y[M+3]=Math.max(y[M+3],p[x])}return{m:"esplanada",s:2,c:y,a:{position:[Float32Array.from(p),3],normal:[Float32Array.from(d),3],color:[Float32Array.from(m),3]}}}function kr(l,t,e,n,i){let s=l.viad,r={pecas:[],sol:[]};if(!s||!i(Os(181,0)))return r;let a=(g,_)=>e(Os(g,_),n),h=(g,_)=>l.t.relevo(g,_),c=g=>{let[_,v]=a(g,0),y=h(_,v),x=s.todos(_+n.x,v+n.z).filter(M=>M.h-n.y-y>3).sort((M,S)=>M.h-S.h)[0];return x?{y:x.h-n.y-Me,w:[x.d.d[x.i],x.d.e[x.i]]}:null},o=(g,_,v)=>Br(Os(g,_),v),u=[Nt[0],-Nt[1]],f=[-u[1],u[0]],p=new Bs;for(let g of _h){let _=c(g);if(_)for(let v of[-4.6,4.6]){if(!o(g,v,1))continue;let[y,x]=a(g,v);p.caixa(y,x,h(y,x),_.y,u,.8,.8,g%2?[0,4,1,4]:[4,1,0,2]),r.sol.push({x:y,z:x,r:.6})}}for(let g=vi;g<=yi;g+=We){let _=c(g),v=c(g+We);if(!_||!v)continue;let y=-_.w[0]+.1,x=_.w[1]-.1,M=a(g,y),S=a(g,x),b=a(g+We,x),A=a(g+We,y);p.quad([M[0],_.y-.02,M[1]],[S[0],_.y-.02,S[1]],[b[0],v.y-.02,b[1]],[A[0],v.y-.02,A[1]],0,0,g/Se,(x-y)/Se,(g+We)/Se);let[C,P]=a(g,(y+x)/2),w=Math.round(g/We)%9===4;if(p.caixa(C,P,_.y-.7,_.y-.02,f,x-y,.35,w?[7,7,7,7]:[0,1,0,1]),w){let E=p.u.length-72;for(let T=E;T<p.u.length;T+=3)p.u[T+1]=.42+(p.u[T+1]>.1?.16:0)}}for(let g of[-4.6,4.6])for(let _=vi;_<yi;_+=9){let v=c(_+4.5);if(!v)continue;let[y,x]=a(_+4.5,g);p.caixa(y,x,v.y-.9,v.y-.02,u,9,.45,[0,1,0,1])}{let g=a(197,1.5),_=4,v=14,y=Math.atan2(u[1],u[0])+Math.PI/2;if(o(197,1.5,_+.5)){let x=h(g[0],g[1])-.05;for(let M=0;M<v;M++){let S=y+Math.PI*M/v,b=y+Math.PI*(M+1)/v,A=(E,T,I)=>[g[0]+Math.cos(E)*T,I,g[1]+Math.sin(E)*T],C=_*Math.PI*M/v/Se,P=_*Math.PI*(M+1)/v/Se;p.quad(A(b,_,x),A(S,_,x),A(S,_,x+.95),A(b,_,x+.95),6,P,.3,C,.62),p.quad(A(S,_-.4,x),A(b,_-.4,x),A(b,_-.4,x+.95),A(S,_-.4,x+.95),1,C,.1,P,.34),p.quad(A(S,_-.4,x+.95),A(b,_-.4,x+.95),A(b,_,x+.95),A(S,_,x+.95),0,C,.9,P,1);let w=A((S+b)/2,_-.2,0);r.sol.push({x:w[0],z:w[2],r:.45})}}}for(let g of[-5.8,0,5.8])for(let _=vi+3;_<yi-2;_+=g?2.6:5.2){if(!o(_,g,.6)||!g&&Math.abs(_-197)<6)continue;let[v,y]=a(_,g),x=Math.round(_*7)+(g>0?3:0);xh(t,v,h(v,y)+.37,y,.27,x%4?null:zr[x%zr.length])}p.p.length&&r.pecas.push(p.peca());let m=zs(l,e,n,(g,_)=>{let v=(g-Ft[0])*Nt[0]+(_-Ft[1])*Nt[1],y=-(g-Ft[0])*Nt[1]+(_-Ft[1])*Nt[0];return v>vi-2&&v<yi+2&&Math.abs(y)<8&&Br([g,_],.3)},[611450,7796960,611580,7797080],1.5,[.5,.49,.47],!1,.1);return m&&r.pecas.push(m),r}function xh(l,t,e,n,i,s){let r=(h,c)=>{let o=h/8*2*Math.PI,u=c/6*Math.PI-Math.PI/2;return[t+Math.cos(u)*Math.cos(o)*i,e+Math.sin(u)*i,n+Math.cos(u)*Math.sin(o)*i]},a=[.55,.53,.5];for(let h=0;h<8;h++)for(let c=0;c<6;c++)l.quad(r(h,c),r(h,c+1),r(h+1,c+1),r(h+1,c),s?(h+c)%3?s:[.85,.84,.8]:a.map(o=>o*(.9+.1*((h*3+c)%3))))}var qe={a:[606860.05,779418115e-2],b:[606867.2,77941728e-1],fundo:7.4},Vr=[.045,.045,.05],ks=[.8,.58,.07],mn=[.36,.35,.32],Hr=[.06,.055,.05],Si=[.07,.045,.03],Gr=[.66,.66,.63],bi=[.03,.035,.04],le=[.56,.035,.05],Xe=[.03,.09,.42],Ei=[.74,.62,.07],Wr=[.03,.2,.1],vh=[.3,.36,.46],be=l=>{let t=Math.sin(l*127.1+3.7)*43758.5453;return t-Math.floor(t)};function Xr(l){let t=l(qe.a),e=l(qe.b),n=Math.hypot(e[0]-t[0],e[1]-t[1]),i=[(e[0]-t[0])/n,(e[1]-t[1])/n];return{A:t,d:i,f:[-i[1],i[0]],L:n}}function qr(l){let{A:t,d:e,f:n,L:i}=Xr(l),s=.7,r=qe.fundo,a=(c,o)=>({x:t[0]+e[0]*c+n[0]*o,z:t[1]+e[1]*c+n[1]*o,r:s}),h=[];for(let c=s;c<=i-s+.01;c+=(i-2*s)/10)h.push(a(c,-s),a(c,-r+s));for(let c=s;c<=r-s;c+=1)h.push(a(s,-c),a(i-s,-c));return h}function Yr(l,{local:t,rel:e,cara:n}){let{A:i,d:s,f:r,L:a}=Xr(t),h=qe.fundo,c=(E,T)=>[i[0]+s[0]*E+r[0]*T,i[1]+s[1]*E+r[1]*T],o=E=>e(...c(E,.3)),u=o(2.8)+.06,f=Math.min(o(0),o(a),e(...c(0,-h)),e(...c(a,-h)))-.6,p=(E,T,I,L,F,q,Y)=>{let[D,U]=c((E+T)/2,(I+L)/2);l.caixa(D,U,F,s,T-E,q,Math.abs(L-I),Y)},d=(E,T,I)=>{let[L,F]=c(E,T);return[L,I,F]};p(0,a,-h,-.12,f,u+3.95-f,[.42,.41,.38]);let m=[[1.5,4.15],[6.8,9.05]],g=[[0,1.5],[4.15,6.8],[9.05,a]];for(let[E,T]of g)p(E,T,-.14,.06,f,u+2.15-f,Vr),p(E,T,-.14,.05,u+2.15,1.85,ks);for(let[E,T]of m){p(E,T,-.14,.06,f,u-f,Vr),p(E,T,-.14,.05,u+2.85,1.15,ks);for(let L=0;L<2.85;L+=.095)p(E,T,-.12,-.06+(L/.095&1)*.018,u+L,.095,L/.095&1?Gr:Gr.map(F=>F*.82));for(let L of[E,(E+T)/2,T-.05])p(L,L+.05,-.05,.05,u,2.45,bi);for(let L of[0,1.1,2.4])p(E,T,-.04,.05,u+L,.05,bi);let I=E+(T-E)*.33;p(E,I,-.03,.02,u,2.4,[.05,.05,.055]);for(let L=I;L<T;L+=.13)p(L,L+.022,-.02,.02,u,2.4,bi);for(let L=.25;L<2.4;L+=.27)p(I,T,-.02,.03,u+L,.022,bi)}p(-.02,a+.02,-.2,.08,u+3.95,.62,ks);let _=46,v=u+3.86,y=u+3.34,x=1,M=(a+.5)/_;for(let E=0;E<_;E++){let T=-.25+E*M,I=.75+.4*be(E),L=[.34*I,.13*I,.075*I],F=L.map(q=>q*.55);for(let q=0;q<4;q++){let Y=q/4,D=(q+1)/4,U=(G,k,W)=>d(G,.05+x*k,v+(y-v)*k+W),O=.85+.3*be(E*7+q),B=L.map(G=>G*O);l.quad(U(T,D,.02),U(T+M*.5,D,.1),U(T+M*.5,Y,.06),U(T,Y,0),B),l.quad(U(T+M*.5,D,.1),U(T+M,D,.02),U(T+M,Y,0),U(T+M*.5,Y,.06),F)}}l.quad(d(-.25,.05,v-.06),d(a+.25,.05,v-.06),d(a+.25,1.05,y-.06),d(-.25,1.05,y-.06),Si),p(-.25,a+.25,1.02,1.1,y-.09,.1,[.5,.5,.48]);for(let E of[.25,1.3,4.35,5.6,6.75,9.25,a-.25]){p(E-.045,E+.045,.05,.14,u+2.2,1.45,Si);for(let T of[-.04,.04])l.quad(d(E+T,.12,u+2.62),d(E+T,.12,u+2.48),d(E+T,.85,y-.02),d(E+T,.85,y+.12),Si);l.quad(d(E-.04,.12,u+2.48),d(E+.04,.12,u+2.48),d(E+.04,.85,y-.02),d(E-.04,.85,y-.02),Si)}let S=u+4.5,b=u+6.95;p(0,.42,-h,.05,u+3.95,b-u-3.95,mn),p(a-.42,a,-h,.05,u+3.95,b-u-3.95,mn),p(0,a,-h,-h+.2,u+3.95,b-u-3.95,mn),p(0,a,-h,.1,b,.42,mn.map(E=>E*.9)),p(5.42,5.7,-.3,.03,S,b-S,mn),p(.42,a-.42,-3.2,-3.1,S,b-S,Hr),p(.42,a-.42,-3.1,-.2,S-.3,.3,Hr);let A=.43,C=.315,P=(E,T,I,L)=>{p(E+.01,E+A-.012,I-.34,I,S+T*C,C-.014,L);let[F,q,Y]=[E+.13,E+A-.13,S+T*C+C*.62];l.quad(d(F,I+.004,Y),d(q,I+.004,Y),d(q,I+.004,Y+.055),d(F,I+.004,Y+.055),L.map(D=>D*.2));for(let D of[.08,C-.06])l.quad(d(E+.02,I+.003,S+T*C+D),d(E+A-.03,I+.003,S+T*C+D),d(E+A-.03,I+.003,S+T*C+D+.02),d(E+.02,I+.003,S+T*C+D+.02),L.map(U=>U*.6))};[[le,5],[Xe,5],[Ei,5],[Xe,5],[le,3],[le,2],[Wr,5],[le,2],[le,2],[Ei,7],[Xe,4]].forEach(([E,T],I)=>{for(let L=0;L<T;L++)P(.52+I*A,L,-.12-.12*be(I),I>3&&L<2?le:be(I*13+L)<.68?E:[Ei,Xe,le][be(I+L*5)*3|0])});for(let E=0;E<11;E++)for(let T=0;T<(E>9?3:7);T++){let I=be(E*31+T*7.3);P(5.78+E*A,T,-.1-.08*be(E+50),E<2?I<.5?vh:Xe:I<.33?le:I<.66?Xe:I<.95?Ei:Wr)}if(n){let E=(I,L,F=0)=>d(I,.08+F-.14,L),T=c(a/2,0);n.placa(n.bloco(...T),E,s,r,a/2,u+4.26-3.05,"MERCEARIA MANHUMIRIM",.5,2.9,[null,[.03,.03,.03]])}}var Ot=[.5,.48,.43],Ut=[.58,.56,.51],Hs=[.1,.1,.1],Zr=[.1,.26,.05],Rt=[.7,.7,.68],st=(l,t)=>l.map(e=>e*t),gn={p:[607721,7803024],a:110,b:139,eixo:[.124,.992],e:2},Ti={p:[607553,7803463],a:74,b:74,eixo:[0,1],e:2},wi={p:[603202,7795960],a:100,b:119,eixo:[.553,.833],e:3.4};function Ai({p:l,a:t,b:e,eixo:[n,i],e:s},r,a=0){let h=Math.cos(r),c=Math.sin(r),o=p=>Math.sign(p)*Math.abs(p)**(2/s),u=o(h)*(t+a),f=o(c)*(e+a);return[l[0]+i*u+n*f,l[1]-n*u+i*f]}function $r({p:l,a:t,b:e,eixo:[n,i],e:s},r,a,h=0){let c=r-l[0],o=a-l[1],u=c*i-o*n,f=c*n+o*i;return Math.abs(u/(t+h))**s+Math.abs(f/(e+h))**s<1}function Kr(l,t){let e=[],n=null;for(let i=0;i<3e3;i++){let s=Ai(l,i/3e3*2*Math.PI,-2);if(n&&Math.hypot(s[0]-n[0],s[1]-n[1])<4.5)continue;n=s;let[r,a]=t(s);e.push({x:r,z:a,r:3})}return e}function j(l,t,e,n,i,s,r,a,h){for(let c=0;c<n;c++){let o=c/n*2*Math.PI,u=(c+1)/n*2*Math.PI,f=(p,d,m)=>{let[g,_]=e(Ai(t,p,d));return[g,m,_]};l.quad(f(o,i,s),f(u,i,s),f(u,r,a),f(o,r,a),typeof h=="function"?h(c):h)}}function Gs(l,t,e,n,i,s,r){let a=e(Ai(t,n,0)),h=e(Ai(t,n,1)),c=Math.hypot(h[0]-a[0],h[1]-a[1]),o=[(h[0]-a[0])/c,(h[1]-a[1])/c],u=[-o[1]*s/2,o[0]*s/2],f=([d,m],g)=>[a[0]+o[0]*d+u[0]*g,m,a[1]+o[1]*d+u[1]*g],p=i.length;for(let d=1;d<p-1;d++)l.tri(f(i[0],1),f(i[d],1),f(i[d+1],1),r),l.tri(f(i[0],-1),f(i[d+1],-1),f(i[d],-1),r);for(let d=0;d<p;d++){let m=i[d],g=i[(d+1)%p];l.quad(f(m,1),f(m,-1),f(g,-1),f(g,1),st(r,.85))}}function jr(l,t,e,n){let{p:i,eixo:[s,r]}=t,a=(c,o,u=0)=>{let[f,p]=e([i[0]+r*c+s*o,i[1]-s*c+r*o]);return[f,n+u,p]},h=(c,o,u,f,p,d)=>l.quad(a(c,u,p),a(o,u,p),a(o,f,p),a(c,f,p),d);h(-42,42,-60,60,0,st(Zr,.8));for(let c=0;c<14;c++)h(-34,34,-52.5+c*7.5,-45+c*7.5,.05,st(Zr,c&1?1:1.25));for(let[c,o,u,f]of[[-34,34,-52.5,-52.3],[-34,34,52.3,52.5],[-34,34,-.1,.1],[-34,-33.8,-52.5,52.5],[33.8,34,-52.5,52.5],[-20,20,-36.1,-35.9],[-20,20,35.9,36.1]])h(c,o,u,f,.1,Rt)}function Qr(l,{local:t,chao:e,leve:n}){let i=gn,s=88,r=e,a=r+28;j(l,i,t,s,-5,r-8,-5,r+10,Hs),j(l,i,t,s,-.5,r+9,1.2,r+21,c=>st(Ut,.92+.08*(c*7%5)/4)),j(l,i,t,s,-5,r+10,-.5,r+9,st(Ot,.6));for(let c=0;c<s;c++)Gs(l,i,t,c/s*2*Math.PI,[[-5,r-2],[-.2,r-2],[4.2,a],[-13,r+21.5],[-5,r+17]],.9,Ut);j(l,i,t,s,1.2,r+21,-13,r+22,Ot),j(l,i,t,s,-13,r+22,-42,r+24.5,Rt),j(l,i,t,s,-42,r+23.6,-13,r+21.2,st(Ot,.8)),j(l,i,t,s,-42,r+23.6,-42,r+24.5,Ut);let h=n?3:8;for(let c=0;c<h;c++)j(l,i,t,s,-14-40*c/h,r+16-18*c/h,-14-40*(c+1)/h,r+16-18*(c+1)/h,o=>o%11?st([.34,.36,.4],c&1?1:.8):Ot);jr(l,i,t,r-2.4)}function to(l,t,e,n,i){for(let s=0;s<t.length;s++){let r=t[s],a=t[(s+1)%t.length];l.quad([r[0],e,r[1]],[a[0],e,a[1]],[a[0],n+1.1,a[1]],[r[0],n+1.1,r[1]],st(Ot,.9))}i(t,n,st(Ut,.8))}function eo(l,{local:t,chao:e}){let n=Ti,i=60,s=e;j(l,n,t,i,-9,s-8,-9,s+9,Hs),j(l,n,t,i,-9,s+9,0,s+12,st(Ot,.7)),j(l,n,t,i,0,s+12,1,s+19,r=>st(Ot,r&1?1:.93));for(let r=0;r<i;r+=2)Gs(l,n,t,r/i*2*Math.PI,[[-11,s-8],[-8,s-8],[1.6,s+12],[1.6,s+20.5],[-6,s+20.5],[-4,s+11]],1.5,st(Ot,.95));for(let r=0;r<6;r++){let a=c=>1-75*c,h=c=>s+19+9*(1-(1-c)**2);j(l,n,t,i,a(r/6),h(r/6),a((r+1)/6),h((r+1)/6),c=>st([.62,.63,.63],c+r&1?1:.96))}}function no(l,{local:t,chao:e,leve:n}){let i=wi,s=96,r=e,a=[.045,.047,.05];j(l,i,t,s,-6,r-16,-6,r+6,st(Ot,.8)),j(l,i,t,s,-6,r+6,0,r+7,Hs);for(let[h,c]of[[7,17],[18,28],[29,37]])j(l,i,t,s,0,r+h,.6,r+c,a),j(l,i,t,s,1.4,r+c,1.4,r+c+1,Rt),j(l,i,t,s,.4,r+c,1.4,r+c,Ut),j(l,i,t,s,1.4,r+c+1,.4,r+c+1,Ut);for(let h=0;h<s;h+=n?2:1)Gs(l,i,t,(h+.5)/s*2*Math.PI,[[.4,r+7],[1.5,r+7],[2.1,r+37],[.4,r+37]],.35,h%3?[.42,.43,.45]:Rt);j(l,i,t,s,1.4,r+38,-20,r+42,Rt),j(l,i,t,s,-20,r+42,-50,r+40,h=>st(Rt,h&1?1:.94)),j(l,i,t,s,-50,r+39,-4,r+37,st(Ot,.5)),j(l,i,t,s,-50,r+39,-50,r+40,Ut);for(let[h,c,o,u]of[[-8,31,-28,17],[-22,15,-56,1]])j(l,i,t,s,h,r+c,o,r+u,f=>st(f%8?[.09,.09,.1]:[.5,.5,.5],1));jr(l,i,t,r+.4)}var Vs={fundo:[606896.6,7803860],frente:[606908,7803879],torre:[606911.4,78038852e-1]},yh=[.1,.24,.52],Mh=[.5,.64,.72],Jr=[.2,.11,.06];function io(l,{local:t,y:e}){let n=t(Vs.fundo),i=t(Vs.frente),s=Math.hypot(i[0]-n[0],i[1]-n[1]),r=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-r[1],r[0]],h=(v,y,x)=>[n[0]+r[0]*v+a[0]*y,e+x,n[1]+r[1]*v+a[1]*y],c=18,o=(v,y,x,M,S,b,A,C)=>{for(let P=0;P<c;P++){let w=(I,L,F,q)=>h(L,x+(I-.5)*F,q*(1-(2*I-1)**2)),E=P/c,T=(P+1)/c;l.quad(w(E,v,M,S),w(E,y,b,A),w(T,y,b,A),w(T,v,M,S),C)}},u=(v,y,x,M,S,b=8)=>{for(let A=0;A<c;A++){let C=A/c,P=(A+1)/c,w=E=>M*(1-(2*E-1)**2);for(let E=0;E<b;E++)l.quad(h(v,y+(C-.5)*x,w(C)*E/b),h(v,y+(P-.5)*x,w(P)*E/b),h(v,y+(P-.5)*x,w(P)*(E+1)/b),h(v,y+(C-.5)*x,w(C)*(E+1)/b),S(A,E))}};o(2,s,0,11,9.4,14.5,8.2,Mh),o(-4,4.5,0,9.6,9.6,9.6,9.6,Rt);for(let[v,y,x]of[[-7.1,4.8,5.2],[-10.9,3.6,4],[7.1,4.8,5.2],[10.9,3.6,4]])o(-4,4,v,y,x,y,x,Rt);let f=(v,y)=>{let x=Math.sin(v*12.9+y*78.2)*43758.5,M=x-Math.floor(x);return M<.38?yh:M<.6?[.3,.45,.68]:[.74,.8,.84]};for(let[v,y,x]of[[0,9.4,9.4],[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(-3.6,v,y,x,f,14);for(let[v,y,x]of[[-7.1,4.6,5],[-10.9,3.4,3.8],[7.1,4.6,5],[10.9,3.4,3.8]])u(3.7,v,y,x,()=>Rt,1);u(s-1,0,14.1,7.9,(v,y)=>y>3?v&1?Jr:[.34,.21,.12]:[.06,.08,.1]);let p=t(Vs.torre),d=h(s+3.2,0,0),m=[p[0]-d[0],p[1]-d[2]],g=Math.hypot(...m),_=[m[0]/g,m[1]/g];l.caixa((d[0]+p[0])/2,(d[2]+p[1])/2,e+3.1,_,g+3,.22,5.2,Rt),l.caixa(d[0],d[2],e+3.1,a,13,.22,5,Rt);for(let v of[-6,6]){let y=h(s+5,v,0);l.tronco(y[0],y[2],e,3.1,.09,.09,6,Ut)}for(let v=0;v<4;v++){let y=Math.PI/4+v*Math.PI/2,x=y+Math.PI/2,M=(S,b,A)=>[p[0]+Math.cos(S)*b,e+A,p[1]+Math.sin(S)*b];for(let S=0;S<9;S++){let b=(S+.25)/9,A=(S+.75)/9,C=(P,w,E)=>P.map((T,I)=>T+(w[I]-T)*E);l.quad(C(M(y,1.2,0),M(x,1.2,0),b),C(M(y,1.2,0),M(x,1.2,0),A),C(M(y,2.3,16),M(x,2.3,16),A),C(M(y,2.3,16),M(x,2.3,16),b),Jr)}}l.caixa(p[0],p[1],e+16,r,3.3,.3,3.3,Rt),l.caixa(p[0],p[1],e,r,1.7,.4,1.7,Ut),l.caixa(p[0],p[1],e+16.3,r,.1,2,.1,Ut),l.caixa(p[0],p[1],e+17.5,r,.9,.1,.1,Ut)}var _n=609e3,xn=7797500,J=(l,t)=>[l[0]-_n-t.x,xn-l[1]-t.z],Ws=[.8,.72,.56],he=[.56,.54,.51],Xs=[.42,.17,.1],Jt=[.2,.21,.23],ft=[.07,.08,.1],Ee=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i){let s=e.map((c,o)=>c-t[o]),r=n.map((c,o)=>c-t[o]),a=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],h=Math.hypot(...a)||1;for(let c of[t,e,n])this.p.push(...c),this.n.push(a[0]/h,a[1]/h,a[2]/h),this.c.push(...i)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(t,n,i,s)}tronco(t,e,n,i,s,r,a,h,c=0){let o=(u,f,p)=>[t+Math.cos(c+f/a*2*Math.PI)*u,p,e+Math.sin(c+f/a*2*Math.PI)*u];for(let u=0;u<a;u++)this.quad(o(s,u+1,n),o(s,u,n),o(r,u,n+i),o(r,u+1,n+i),h),this.tri([t,n+i,e],o(r,u+1,n+i),o(r,u,n+i),h)}caixa(t,e,n,i,s,r,a,h){let c=[-i[1],i[0]],o=(f,p,d)=>[t+i[0]*s*f+c[0]*a*d,n+r*p,e+i[1]*s*f+c[1]*a*d],u=.5;this.quad(o(-u,0,u),o(u,0,u),o(u,1,u),o(-u,1,u),h),this.quad(o(u,0,-u),o(-u,0,-u),o(-u,1,-u),o(u,1,-u),h),this.quad(o(u,0,u),o(u,0,-u),o(u,1,-u),o(u,1,u),h),this.quad(o(-u,0,-u),o(-u,0,u),o(-u,1,u),o(-u,1,-u),h),this.quad(o(-u,1,u),o(u,1,u),o(u,1,-u),o(-u,1,-u),h),this.quad(o(-u,0,-u),o(u,0,-u),o(u,0,u),o(-u,0,u),h)}telhado(t,e,n,i,s,r,a,h,c){let o=[-i[1],i[0]],u=(p,d,m)=>[t+i[0]*s*p+o[0]*r*d,m,e+i[1]*s*p+o[1]*r*d],f=.5;this.quad(u(-f,f,n),u(f,f,n),u(f,0,n+a),u(-f,0,n+a),h),this.quad(u(f,-f,n),u(-f,-f,n),u(-f,0,n+a),u(f,0,n+a),h);for(let p of[-f,f])this.tri(u(p,-f,n),u(p,f,n),u(p,0,n+a),c)}anel(t,e,n,i,s){let r=t.length,a=t.map((c,o)=>{let u=t[(o+1)%r],f=Math.hypot(u[0]-c[0],u[1]-c[1])||1;return[-(u[1]-c[1])/f,(u[0]-c[0])/f]}),h=t.map((c,o)=>{let u=a[(o+r-1)%r],f=a[o],p=[u[0]+f[0],u[1]+f[1]],d=Math.hypot(...p)||1,m=e/Math.max(.55,(p[0]*f[0]+p[1]*f[1])/d)/d;return[c[0]+p[0]*m,c[1]+p[1]*m]});for(let c=0;c<r;c++){let o=(c+1)%r,[u,f,p,d]=[h[c],h[o],t[o],t[c]];this.quad([u[0],n,u[1]],[f[0],n,f[1]],[f[0],n+i,f[1]],[u[0],n+i,u[1]],s),this.quad([u[0],n+i,u[1]],[f[0],n+i,f[1]],[p[0],n+i,p[1]],[d[0],n+i,d[1]],s),this.quad([f[0],n,f[1]],[u[0],n,u[1]],[d[0],n,d[1]],[p[0],n,p[1]],s)}}peca(){let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=this.p;for(let n=0;n<e.length;n++){let i=n%3;e[n]<t[i]&&(t[i]=e[n]),e[n]>t[i+3]&&(t[i+3]=e[n])}return{m:"marco",s:3,c:t,a:{position:[Float32Array.from(e),3],normal:[Float32Array.from(this.n),3],color:[Float32Array.from(this.c),3]}}}},Sh=l=>l.map((t,e)=>{let n=l[(e+1)%l.length],i=Math.hypot(n[0]-t[0],n[1]-t[1]),s=[(n[0]-t[0])/i,(n[1]-t[1])/i];return[t,i,s,[-s[1],s[0]]]}),bh=[[607836.9,7804295],[607834.3,78042956e-1],[607830.1,78042953e-1],[607826.1,78042935e-1],[607823.1,78042906e-1],[607821.2,78042868e-1],[607820.8,78042837e-1],[607821.4,78042795e-1],[607823.7,78042755e-1],[607827.2,78042727e-1],[607831.3,78042713e-1],[607834.7,78042713e-1],[607839,78042727e-1],[607843.5,7804277],[607845.2,7804285],[607844.7,78042947e-1],[607841.3,78042941e-1]],Eh=[[607843.5,7804277],[607849.1,78042918e-1],[607852,78042968e-1],[607855.9,78042979e-1],[607859.8,78042976e-1],[607869.1,78043018e-1],[607873.9,78043015e-1],[607875.4,7804299],[607876.1,78042936e-1],[607878.7,78042942e-1],[607877.1,78043018e-1],[607873.6,78043048e-1],[607870.1,78043057e-1],[607859.9,78043011e-1],[607852.1,78043008e-1],[607844.7,78042947e-1]],Ah=[[607848.6,78042788e-1],[607838.4,7804272],[607830.3,78042701e-1],[607821.3,78042737e-1],[607816.5,78042819e-1],[607816.8,78042906e-1],[607823,78042985e-1],[607831.4,78043002e-1],[607840.7,78042999e-1],[607852.5,78043069e-1],[607856.4,78043069e-1],[607864.9,78043109e-1],[607872.5,78043123e-1],[607878.1,7804310],[607881.5,78043055e-1],[607882.9,78042962e-1],[607881.2,78042886e-1],[607876.4,7804283],[607871.1,78042822e-1],[607863.8,78042836e-1],[607854.2,78042819e-1],[607852.3,78042804e-1],[607850.4,78042795e-1]],Th=[[607850.4,78042795e-1],[607857,78042611e-1]];function qs(l,t,e,n,i){let s=t.map(a=>new K(...a)),r=qt.area(s);for(let[a,h,c]of qt.triangulateShape(s,[])){let[o,u,f]=r>0?[a,h,c]:[a,c,h],p=(d,m)=>[t[d][0],m,t[d][1]];l.tri(p(o,e+n),p(f,e+n),p(u,e+n),i),l.tri(p(o,e),p(u,e),p(f,e),i)}l.anel(t,0,e,n,i)}function wh(l,t,e){let n=bh.map(d=>J(d,t)),i=Eh.map(d=>J(d,t)),s=[.86,.85,.81],r=[.16,.2,.22],a=n.length,h=Ah.map(d=>J(d,t)),[c,o]=Th.map(d=>J(d,t)),u=Math.hypot(o[0]-c[0],o[1]-c[1]),f=[(o[0]-c[0])/u,(o[1]-c[1])/u],p=[-f[1],f[0]];qs(l,h,e-1.6,1.6,[.19,.28,.1]),l.anel(h,.3,e-1.6,1.35,[.52,.5,.46]),l.caixa(c[0]+f[0]*u/2,c[1]+f[1]*u/2,e-.25,f,u+2,.3,2.4,s);for(let d of[1,-1])l.caixa(c[0]+f[0]*u/2+p[0]*d*1.15,c[1]+f[1]*u/2+p[1]*d*1.15,e+.05,f,u+2,1,.08,s);for(let d=0;d<a;d++){let m=n[d],g=n[(d+1)%a],_=(v,y,x,M,S)=>l.quad([v[0],x,v[1]],[y[0],x,y[1]],[y[0],M,y[1]],[v[0],M,v[1]],S);_(m,g,e,e+1,s),_(m,g,e+1,e+3.1,r),_(m,g,e+3.1,e+3.6,s),_(g,m,e,e+3.6,s)}qs(l,n,e+3.6,.25,s),l.anel(n,.6,e+3.35,.3,s),qs(l,i,e+2.9,.22,s);for(let d=1;d<8;d++){let m=i[d],g=i[i.length-d];l.tronco((m[0]+g[0])/2,(m[1]+g[1])/2,e,2.9,.12,.12,6,s)}}function so(l,t,e,n,i,s){let r=J(n,t),a=J(i,t),h=Math.hypot(a[0]-r[0],a[1]-r[1]),c=[(a[0]-r[0])/h,(a[1]-r[1])/h],o=[-c[1],c[0]],u=(I,L=0)=>[r[0]+c[0]*I+o[0]*L,r[1]+c[1]*I+o[1]*L],f=(I,L,F,q,Y,D,U)=>l.caixa(...u(I,L),F,c,q,Y,D,U),{larg:p,alto:d,topo:m,cor:g,friso:_,telha:v,transepto:y,rotunda:x}=s,M=x?x*.8:0,S=p*.45,b=(p-S)/2,A=Math.atan2(c[1],c[0]);x&&(l.tronco(...u(0),e,d*.6,x,x,16,g),l.tronco(...u(0),e+d*.6,x*.45,x+.4,x*.3,16,v),l.tronco(...u(0),e+d*.6,1.2,x+.5,x+.5,16,_));let C=(M+h-3)/2,P=h-3-M;f(C,0,e,P,d,S,g),l.telhado(...u(C),e+d,c,P+.6,S+.8,S*.55,v,g);for(let I of[1,-1]){let L=I*(S+b)/2;f(C,L,e,P,d*.58,b,g),f(C,L,e+d*.58,P+.2,.45,b+.3,_);for(let F=M+3;F<h-5;F+=3.6)f(F,I*(p/2+.02),e+2.2,1.1,d*.34,.1,ft),f(F,I*S/2,e+d*.66,1,d*.22,.1,ft),f(F+1.8,I*(p/2+.3),e,.7,d*.58+.3,.6,_),l.tronco(...u(F+1.8,I*(p/2+.3)),e+d*.58+.3,2.6,.35,.02,4,_,A+Math.PI/4)}if(y){let[I,L]=y;f(I,0,e,L,d,p+4,g),l.telhado(...u(I),e+d,o,p+4.6,L+.6,L*.5,v,g);for(let F of[1,-1])f(I,F*(p/2+2.02),e+d*.35,L*.4,d*.45,.1,ft)}let w=h-3;f(h-1.2,0,e,2.4,d+3,p,g);for(let I of[1,-1])f(h-1.2,I*(p/2-1),e,2.6,d+5,2,_),l.tronco(...u(h-1.2,I*(p/2-1)),e+d+5,4.5,1,.04,4,_,A+Math.PI/4);let E=Math.min(7.2,S*.9),T=Math.max(d+8,m*.62);f(w,0,e,E,T,E,g);for(let I of[d*.6,d+3,T-.5])f(w,0,e+I,E+.5,.5,E+.5,_);f(h+.02,0,e,.12,6.5,3.4,[.22,.12,.07]),f(h+.03,0,e+6.5,.14,2.2,2.4,_);for(let I of[-1,1])for(let[L,F,q]of[[E/2+.02,0,0],[-E/2-.02,0,0],[0,E/2+.02,1],[0,-E/2-.02,1]])q?f(w+I*1.2,F,e+T-5.5,.9,4,.12,ft):f(w+L,I*1.2,e+T-5.5,.12,4,.9,ft);for(let I of[1,-1])for(let L of[1,-1])l.tronco(...u(w+I*(E/2-.3),L*(E/2-.3)),e+T,4,.5,.03,4,_,A+Math.PI/4);l.tronco(...u(w),e+T,m-T-1.2,E*.5,.06,8,s.agulha||v,A+Math.PI/8),f(w,0,e+m-1.4,.12,1.4,.12,he),f(w,0,e+m-.8,.12,.12,.8,he);for(let[I,L]of[[2.6,1],[1.8,1],[1,1]])f(h+.03,0,e+d*.62+(2.6-I)*.7,.12,L*1.4,I,ft)}var ro=245-.001,Rh=[{nome:"Mineir\xE3o",p:gn.p,some:!0,quem:(l,t)=>Math.abs(l.length-64)<1,faz(l,{D:t,leve:e}){Qr(l,{local:n=>J(n,t),chao:ro-t.y,leve:e})}},{nome:"Mineir\xE3o (anel de dentro)",p:gn.p,some:!0,quem:l=>Math.abs(l.length-59)<1,faz(){}},{nome:"Esplanada do Mineir\xE3o",p:[607850,7803e3],some:!0,faz(l,{P:t,D:e,b:n}){to(l,t,n-14,ro-e.y,(i,s,r)=>{let a=i.map(h=>new K(...h));for(let h of qt.triangulateShape(a,[])){let c=h.map(u=>[i[u][0],s,i[u][1]]),o=(c[1][2]-c[0][2])*(c[2][0]-c[0][0])-(c[1][0]-c[0][0])*(c[2][2]-c[0][2])>0;l.tri(c[0],o?c[1]:c[2],o?c[2]:c[1],r)}})}},{nome:"Igrejinha da Pampulha",p:[606897,7803861],some:!0,faz(l,{D:t,rel:e}){io(l,{local:n=>J(n,t),y:e(...J([606902,7803868],t))})}},{nome:"Igrejinha da Pampulha (marquise)",p:[606902,78038835e-1],some:!0,faz(){}},{nome:"Mercearia Manhumirim",p:[606867,77941756e-1],some:!0,faz(l,{D:t,rel:e,cara:n}){Yr(l,{local:i=>J(i,t),rel:e,cara:n})}},{nome:"Edif\xEDcio Niemeyer",p:[611210,7795615],tipo:7,tinta:[.3,.29,.27],sorte:.5,faz(l,{P:t,b:e,h:n,leve:i}){let s=i?2.1:1.05;for(let r=e+5;r<e+n-.3;r+=s)l.anel(t,.95,r,.34,[.8,.78,.72]);l.anel(t,1.15,e+n-.2,.6,[.8,.78,.72])}},{nome:"Edif\xEDcio Acaiaca",p:[611212,7796968],tipo:6,tinta:[.7,.6,.45],faz(l,{P:t,b:e,h:n}){let i=[.76,.66,.5],s=null,r=-9;for(let u of Sh(t)){let[f,p,d,m]=u;for(let _=.3;_<p;_+=3)l.caixa(f[0]+d[0]*_+m[0]*.2,f[1]+d[1]*_+m[1]*.2,e+6.5,d,.55,n-5.2,.5,i);let g=(m[0]*.74-m[1]*.67)*Math.min(p,12);g>r&&(r=g,s=u)}l.anel(t,.6,e+5.9,.6,i),l.anel(t,.5,e+n*.8,.5,i),l.anel(t,.5,e+n-.3,1.1,i);let[a,h,c,o]=s;for(let u of[.2,.8]){let f=(d,m,g,_,v)=>l.caixa(a[0]+c[0]*h*u+o[0]*(.4+_/2),a[1]+c[1]*h*u+o[1]*(.4+_/2),e+d,c,m,g,_,v),p=[.62,.5,.36];f(7.4,1.5,1.1,.8,p),f(8.4,2.1,3,1.2,p),f(9.5,.5,1,1.7,p),f(11.2,2.7,.6,1.3,i),[-1.1,-.55,0,.55,1.1].forEach((d,m)=>l.caixa(a[0]+c[0]*(h*u+d)+o[0]*.9,a[1]+c[1]*(h*u+d)+o[1]*.9,e+11.8,c,.42,2+.5*(2-Math.abs(m-2)),.9,i))}}},{nome:"Igreja S\xE3o Jos\xE9",p:[611090,7796857],some:!0,faz(l,{D:t,b:e}){let n=J([611069.9,77968611e-1],t),i=J([611107.3,77968514e-1],t),s=Math.hypot(i[0]-n[0],i[1]-n[1]),r=[(i[0]-n[0])/s,(i[1]-n[1])/s],a=[-r[1],r[0]],h=(d,m=0)=>[n[0]+r[0]*d+a[0]*m,n[1]+r[1]*d+a[1]*m],c=[.74,.56,.36],o=[.5,.2,.12],u=e-1,f=(d,m,g,_,v,y,x)=>l.caixa(...h(d,m),g,r,_,v,y,x);f(s/2-2,0,u,s-4,14.5,12,c),l.telhado(...h(s/2-2),u+14.5,r,s-3.4,13,7,Xs,c);for(let d of[1,-1]){f(s/2-2,d*8.2,u,s-8,8.5,5,c),f(s/2-2,d*8.4,u+8.5,s-7.6,.5,5.6,o);for(let m=5;m<s-7;m+=4.2)f(m,d*10.75,u+2.6,1.3,3.6,.12,ft),f(m,d*10.8,u+6.2,1.7,.35,.2,o),f(m+2.1,d*10.9,u,.7,9,.8,c),f(m,d*6.05,u+10,1.2,2.6,.12,ft)}f(10,0,u,9,14.5,23,c),l.telhado(...h(10),u+14.5,a,23.6,9.6,6,Xs,c);let p=s-1.5;f(p,0,u,7.4,27,7.4,c);for(let d of[9,14.5,20.5,26.6])f(p,0,u+d,8,.55,8,o);for(let d of[1,-1])f(p-.5,d*6.2,u,5.6,12.5,5,c),l.tronco(...h(p-.5,d*6.2),u+12.5,6,3.4,.1,4,Jt,Math.atan2(r[1],r[0])+Math.PI/4),f(p+2.4,d*6.2,u+3,.14,4,1.3,ft);f(p+3.74,0,u+1,.14,5.2,3,[.22,.12,.07]),f(p+3.8,0,u+6.2,.2,.5,3.8,o);for(let[d,m]of[[0,2.4]])f(p+3.74,d,u+10.3,.14,3.2,m,ft);for(let[d,m,g]of[[3.74,0,0],[-3.74,0,0],[0,3.74,1],[0,-3.74,1]])for(let _ of[-1.3,1.3])g?f(p+_,m,u+21.8,1.1,4,.14,ft):f(p+d,_,u+21.8,.14,4,1.1,ft);for(let d of[1,-1])for(let m of[1,-1])l.tronco(...h(p+d*3.3,m*3.3),u+27.1,5,.8,.05,4,c,.4);l.tronco(...h(p),u+27.1,17,3.7,.08,8,Jt,Math.atan2(r[1],r[0])+Math.PI/8),f(p,0,u+44,.12,2,.12,he),f(p,0,u+45.1,.12,.14,1.1,he)}},{nome:"Bas\xEDlica de Lourdes",p:[611038,7796063],some:!0,faz(l,{D:t,b:e,h:n}){so(l,t,e-1,[611033.8,77960625e-1],[611066.9,77960538e-1],{larg:15.2,alto:16,topo:n+1,cor:[.74,.68,.56],friso:[.86,.83,.76],telha:Jt,transepto:null,rotunda:12.5})}},{nome:"Igreja da Boa Viagem",p:[611470,7796074],some:!0,faz(l,{D:t,b:e,h:n}){so(l,t,e-1,[611494.4,779606635e-2],[611444.2,77960784e-1],{larg:20,alto:15,topo:n+1,cor:[.8,.76,.69],friso:[.9,.88,.83],telha:Xs,agulha:Jt,transepto:[12,9],rotunda:0})}},{nome:"Casa do Baile",p:[607832,7804283],some:!0,faz(l,{D:t,b:e}){wh(l,t,e+1.1)}},{nome:"Pal\xE1cio da Liberdade",p:[611093,7795505],tipo:9,tinta:[.8,.7,.52],sorte:"arco",pe:1.75,faz(l,{P:t,D:e,b:n,h:i}){for(let[h,c]of[[.02,.5],[.25,.4],[.5,.4],[.985,.9]])l.anel(t,c*.8,n+i*h,c,[.86,.8,.68]);for(let h of[[611080.5,77955233e-1],[611109.5,77955158e-1]]){let[c,o]=J(h,e);l.tronco(c,o,n+i,1,3.9,3.7,14,Ws),l.tronco(c,o,n+i+1,2.4,3.6,1.6,14,Jt),l.tronco(c,o,n+i+3.4,1.8,1,.1,10,Jt)}let[s,r]=J([611095.5,7795522],e),a=[.967,.255];l.caixa(s,r,n+i,a,14,2.4,6,Ws),l.tronco(s,r,n+i+2.4,3.6,6.6,4,4,Jt,Math.atan2(a[1],a[0])+Math.PI/4),l.caixa(s,r,n+i+6,a,.12,6,.12,he)}},{nome:"Esta\xE7\xE3o Central (Museu de Artes e Of\xEDcios)",p:[611650,7797400],tipo:9,tinta:[.78,.56,.24],sorte:"arco",pe:1.75,faz(l,{P:t,D:e,b:n,h:i}){let s=[.86,.82,.72];for(let[u,f]of[[.45,.4],[.96,.8]])l.anel(t,f*.7,n+i*u,f,s);let[r,a]=J([611649,77974065e-1],e),h=[.24,-.97],c=[.78,.56,.24];l.caixa(r,a,n,h,11,i+4,10,c),l.caixa(r,a,n+i+4,h,11.8,.7,10.8,s),l.caixa(r,a,n+i+4.7,h,6.4,9.5,6.4,c),l.caixa(r,a,n+i+14.2,h,7.4,.7,7.4,s);let o=[-h[1],h[0]];for(let[u,f]of[[h,o],[o,h],[[-h[0],-h[1]],o],[[-o[0],-o[1]],h]])l.caixa(r+u[0]*3.26,a+u[1]*3.26,n+i+9.4,f,3.2,3.2,.16,[.9,.88,.82]),l.caixa(r+u[0]*3.36,a+u[1]*3.36,n+i+11,f,.16,1.3,.1,ft),l.caixa(r+u[0]*3.36+f[0]*.4,a+u[1]*3.36+f[1]*.4,n+i+10.95,f,.9,.16,.1,ft),l.caixa(r+u[0]*3.22,a+u[1]*3.22,n+i+5.4,f,1.6,3.2,.1,ft);l.tronco(r,a,n+i+14.9,2.6,3.4,2.5,12,Jt),l.tronco(r,a,n+i+17.5,1.6,2.5,.7,12,Jt),l.tronco(r,a,n+i+19.1,3,.5,.25,8,[.3,.42,.36])}},{nome:"Mercado Central",p:[610609,7796740],tipo:8,tinta:[.6,.34,.22],sorte:"cobogo",letreiro:"MERCADO CENTRAL",faz(l,{P:t,b:e,h:n}){l.anel(t,.5,e+n-.4,1,[.62,.6,.56]),l.anel(t,.4,e+4,.5,[.62,.6,.56])}},{nome:"Centro Cultural Banco do Brasil",p:[611221,7795679],tipo:9,tinta:[.66,.48,.3],sorte:"arco",pe:1.75,faz(l,{P:t,b:e,h:n}){for(let[i,s]of[[.2,.5],[.8,.5],[.985,1]])l.anel(t,s*.7,e+n*i,s,Ws)}}],Ch=(l,t,e)=>{let n=!1;for(let i=0,s=l.length-1;i<l.length;s=i++)l[i][1]>e!=l[s][1]>e&&t<(l[s][0]-l[i][0])*(e-l[i][1])/(l[s][1]-l[i][1])+l[i][0]&&(n=!n);return n},ao=(l,t)=>Rh.find(e=>{let[n,i]=J(e.p,t);return Math.abs(n-l[0][0])<320&&Math.abs(i-l[0][1])<320&&Ch(l,n,i)&&(!e.quem||e.quem(l,t))}),rt={a:[611117,77955995e-1],b:[611165,77957815e-1],meia:12},Ih=(l,t,e=rt.meia)=>{let n=rt.b[0]-rt.a[0],i=rt.b[1]-rt.a[1],s=Math.hypot(n,i),r=((l-rt.a[0])*n+(t-rt.a[1])*i)/s,a=((l-rt.a[0])*-i+(t-rt.a[1])*n)/s;return r>-4&&r<s+4&&Math.abs(a)<e},Ri=[[611573.5,77974616e-1],[611654.1,77974411e-1],[611639.7,77973914e-1],[611638.5,77973826e-1],[611644.2,77973806e-1],[611635.6,77973461e-1],[611632.5,77973352e-1],[611631,77973288e-1],[611629,77973202e-1],[611623.7,77973222e-1],[611618.3,77973237e-1],[611613.1,77973251e-1],[611604.4,7797287],[611601.9,7797278],[611530.1,77972987e-1]],co=[[611597.9,77974394e-1],[611573.4,77973895e-1],[611565.3,7797353]],Ph=[[611581.3,77972957e-1],[611574.9,77972975e-1],[611555.8,7797303],[611549.4,77973049e-1],[611543.4,77973066e-1],[611622.9,77974278e-1],[611616.6,77974297e-1],[611610.2,77974315e-1],[611591.1,7797437],[611584.7,77974388e-1],[611578.6,77974405e-1]],oo={p:[611573.9,77973715e-1],eixo:[3.3,13.9]},lo=(l,t,e)=>{let n=!1;for(let i=0,s=l.length-1;i<l.length;s=i++)l[i][1]>e!=l[s][1]>e&&t<(l[s][0]-l[i][0])*(e-l[i][1])/(l[s][1]-l[i][1])+l[i][0]&&(n=!n);return n},Ci=(l,t)=>Ih(l+_n,xn-t)||lo(Ri,l+_n,xn-t)||[gn,Ti,wi].some(e=>$r(e,l+_n,xn-t,6));function ho(l){let t=l.desl,{lx:e,lz:n}=l.d,i=p=>{let[d,m]=J(p,t);return Math.abs(d)<=e/2&&Math.abs(m)<=n/2?[d,m]:null},s=new Ee,r=[],a=(p,d)=>l.t.relevo(p,d);i(qe.b)&&r.push(...qr(p=>J(p,t)));for(let[p,d,m]of[[Ti,eo,224],[wi,no,328]])i(p.p)&&(d(s,{local:g=>J(g,t),chao:m-t.y,leve:l.leve}),r.push(...Kr(p,g=>J(g,t))));let h=i([611087,77971195e-1]);if(h){let[p,d]=h,m=[.74,.67],g=a(p,d),_=Math.atan2(m[1],m[0])+Math.PI/4;[[5.4,.3],[4.4,.3],[3.4,.35]].reduce((v,[y,x])=>(s.caixa(p,d,v,m,y,x,y,he),v+x),g-.1),s.caixa(p,d,g+.85,m,2.3,2.3,2.3,[.6,.58,.55]),s.caixa(p,d,g+3.15,m,2.7,.3,2.7,he),s.tronco(p,d,g+3.45,9.1,1.06,.68,4,[.66,.64,.6],_),s.tronco(p,d,g+12.55,1.1,.68,.02,4,[.66,.64,.6],_);for(let v of[1,-1])for(let y of[1,-1])s.caixa(p+m[0]*v*2.4-m[1]*y*2.4,d+m[1]*v*2.4+m[0]*y*2.4,g,m,.3,1.1,.3,he);r.push({x:p,z:d,r:2.6})}{let p=l.viad,d=J([611563.4,77970514e-1],t),m=J([611610.3,77970781e-1],t),g=(v,y)=>p?.todos(v+t.x,y+t.z)[0],_=i([611563.4,77970514e-1])&&g(...d);if(_){let M=I=>{let L=d[0]+(m[0]-d[0])*I/54,F=d[1]+(m[1]-d[1])*I/54;return[L,F,(g(L,F)||_).h-t.y]},S=[.36,.34,.31],b=26,A=M(0),C=M(54),P=Math.hypot(C[0]-A[0],C[1]-A[1]),w=[(C[0]-A[0])/P,(C[1]-A[1])/P],E=[-w[1],w[0]],T=I=>11*(1-(2*I-1)**2)-.8;for(let I of[1,-1]){let L=I*6.75,F=null;for(let q=0;q<=b;q++){let Y=q/b,D=M(0+54*Y),U=D[0]+E[0]*L,O=D[1]+E[1]*L,B=D[2]+T(Y),G=[[U-E[0]*.4,B,O-E[1]*.4],[U+E[0]*.4,B,O+E[1]*.4],[U+E[0]*.4,B+1.15,O+E[1]*.4],[U-E[0]*.4,B+1.15,O-E[1]*.4]];if(F)for(let k=0;k<4;k++)s.quad(F[k],F[(k+1)%4],G[(k+1)%4],G[k],S);F=G,q%2===0&&T(Y)>1&&s.caixa(U,O,D[2],w,.34,T(Y)+.2,.34,S)}}for(let I of[.34,.5,.66]){let L=M(0+54*I);s.caixa(L[0],L[1],L[2]+T(I)+.3,w,.5,.6,12.6+1,S)}}}{let p=kr(l,s,J,t,i);for(let d of p.pecas)l.poe(d);r.push(...p.sol)}{let p=Ri.map(g=>g[0]),d=Ri.map(g=>g[1]),m=zs(l,J,t,(g,_)=>lo(Ri,g,_),[Math.min(...p),Math.min(...d),Math.max(...p),Math.max(...d)],2,[.7,.58,.55]);m&&l.poe(m)}{let p=[.96,-.28];for(let d of Ph){let m=i(d);m&&(s.caixa(m[0],m[1],a(...m)-.2,p,.9,14.2,.9,[.52,.36,.29]),r.push({x:m[0],z:m[1],r:.7}))}}{let p=i(oo.p);if(p){let[d,m]=p,[g,_]=oo.eixo,v=Math.hypot(g,_),y=[g/v,-_/v],x=[-y[1],y[0]],M=a(d,m)-.15,S=[.66,.63,.58],b=[.24,.2,.14];s.caixa(d,m,M,y,14.3,.7,4,S),s.caixa(d,m,M+.7,y,10.5,.8,3,S),s.caixa(d,m,M+1.5,y,5,2,2.6,S);for(let P of[1,-1])s.caixa(d+x[0]*P*1.31,m+x[1]*P*1.31,M+1.85,y,2.6,1.3,.04,b);s.caixa(d,m,M+3.5,y,2.2,3.4,2,S),s.caixa(d,m,M+6.9,y,2.7,.45,2.5,S),s.tronco(d,m,M+7.35,1.8,.42,.3,6,b),s.tronco(d,m,M+9.15,.45,.25,.02,6,b);let A=d+x[0]*.55,C=m+x[1]*.55;s.tronco(A,C,M+7.35,4.2,.05,.04,4,b),s.caixa(A+y[0]*.8,C+y[1]*.8,M+10.4,y,1.6,1,.06,b),r.push({x:d,z:m,r:2.2},{x:d+y[0]*5,z:m+y[1]*5,r:2},{x:d-y[0]*5,z:m-y[1]*5,r:2})}}let c=[],o=rt.b[0]-rt.a[0],u=rt.b[1]-rt.a[1],f=Math.hypot(o,u);for(let p=5;p<f-3;p+=8.5)for(let d of[-9.5,-5,5,9.5]){let m=i([rt.a[0]+o/f*p-u/f*d,rt.a[1]+u/f*p+o/f*d]);m&&l.t.borda(...m)<-1.2&&(c.push(m),r.push({x:m[0],z:m[1],r:.4}))}if(c.length){for(let _=1;_<f-1;_+=2){let v=(y,x)=>{let[M,S]=J([rt.a[0]+o/f*y-u/f*x,rt.a[1]+u/f*y+o/f*x],t);return[M,a(M,S)+.07,S]};for(let[y,x]of[[-3.6,-1.2],[-1.2,1.2],[1.2,3.6]]){let M=v(_+1,(y+x)/2);i([M[0]+t.x+_n,xn-M[2]-t.z])&&l.t.borda(M[0],M[2])<-.4&&s.quad(v(_,y),v(_,x),v(_+2,x),v(_+2,y),[.62,.52,.38])}}let p=new lt,d=new lt,m=new Float32Array(c.length*16),g=[1e9,1e9,1e9,-1e9,-1e9,-1e9];c.forEach(([_,v],y)=>{let x=.9+.25*(y*37%11/11),M=a(_,v)-.1;p.makeScale(x,x,x).premultiply(d.makeRotationY(y*1.7)).setPosition(_,M,v).toArray(m,y*16),[_-5,M,v-5].forEach((S,b)=>g[b]=Math.min(g[b],S)),[_+5,M+22,v+5].forEach((S,b)=>g[b+3]=Math.max(g[b+3],S))}),l.poe({m:"palmeira",g:"palmeira",n:c.length,mt:m,s:1,c:g})}return s.p.length&&l.poe(s.peca()),r}var Lh=5;var uo={1:[[.46,.2,.11],[.52,.25,.15],[.42,.2,.13]],2:[[.47,.49,.47],[.29,.37,.46],[.58,.54,.44],[.49,.18,.09]],3:[[.71,.68,.57],[.79,.64,.35],[.72,.47,.24],[.39,.55,.58],[.51,.61,.42],[.75,.5,.38],[.74,.74,.71],[.66,.25,.13]],4:[[.71,.63,.47],[.66,.52,.33],[.7,.68,.63],[.58,.39,.25],[.56,.59,.52],[.7,.56,.43]],5:[[.73,.71,.65],[.66,.59,.45],[.54,.35,.21],[.7,.63,.52],[.4,.31,.26],[.57,.6,.63],[.76,.72,.62],[.48,.25,.15]],6:[[.58,.53,.43],[.49,.45,.39],[.66,.59,.43],[.44,.37,.29],[.53,.53,.53],[.68,.65,.58],[.46,.4,.26]],7:[[.16,.23,.31],[.13,.22,.22],[.27,.2,.13]],8:[[.69,.65,.55],[.8,.58,.2],[.39,.52,.59],[.72,.42,.25],[.74,.74,.71],[.52,.59,.39],[.7,.29,.18],[.55,.51,.48]],9:[[.75,.68,.51],[.7,.7,.66],[.67,.5,.26],[.66,.56,.46]]},po=(l,t)=>uo[l][t*uo[l].length|0],Dh=(l,t)=>l&&(l[t*3]||l[t*3+1]||l[t*3+2])?[0,1,2].map(e=>(l[t*3+e]/255)**2):null,Uh=l=>{let t=Math.floor((l-.5)/3);return[t,(l-t*3)/2]},ue=l=>l-Math.floor(l),Nh=(l,t)=>{let e=ue(l*123.34),n=ue(t*456.21),i=e*(e+45.32)+n*(n+45.32);return ue((e+i)*(n+i))},Fh=l=>({x:l[0],z:l[1]}),Oh=l=>{for(let t=0;t<=11;t+=.5)if(l(t)<1.9)return Math.max(0,t-.5);return 0},Bh=l=>ue(l*7),zh=(l,t)=>Math.min(l,t-1-l)%2===(t>2?1:0),kh=l=>Math.floor(Bh(l)*3.99),mo={arco:.88/7,cobogo:.975/7};var Ii=class{constructor(){this.mt=[],this.cr=[],this.c=[1e9,1e9,1e9,-1e9,-1e9,-1e9]}get n(){return this.mt.length/16}por(t,e,n,i,s,r,a){this.mt.push(e[0]*i,0,e[1]*i,0,0,s,0,0,n[0]*r,0,n[1]*r,0,t[0],t[1],t[2],1);for(let c=0;c<3;c++)this.cr.push(Math.round(Math.min(1,a[c])*255));this.cr.push(255);let h=this.c;for(let c of[0,1]){let o=e[c]*i,u=n[c]*r,f=c*2;h[f]=Math.min(h[f],t[f]+Math.min(0,o)+Math.min(0,u)),h[f+3]=Math.max(h[f+3],t[f]+Math.max(0,o)+Math.max(0,u))}h[1]=Math.min(h[1],t[1]),h[4]=Math.max(h[4],t[1]+s)}peca(t,e){return{m:"cara",g:"caixote",n:this.n,mt:Float32Array.from(this.mt),cr:Uint8Array.from(this.cr),s:t,d:e,c:this.c}}};var fo=[[[.86,.1,.08],[1,1,1]],[[.96,.78,.1],[.62,.04,.04]],[[.06,.2,.52],[1,1,1]],[[.95,.95,.93],[.12,.12,.14]],[[.06,.38,.2],[1,1,1]],[[.1,.1,.11],[.96,.84,.5]],[[.95,.95,.93],[.72,.08,.1]],[[.86,.36,.06],[1,1,1]],[[.36,.1,.34],[1,1,1]],[[.12,.46,.56],[1,1,1]]],Vh=(l,t)=>fo[/DROG|FARMA/.test(l)?6:/LANCH|PASTEL|REST|BAR |PIZZ|ACOUG/.test(l)?t<.5?0:1:/OTICA|BANCO|LOTER/.test(l)?2:t*fo.length|0],Pi=class{constructor(t,e,n){this.letras=n,this.T=X(t.t,Uint8Array),this.k=t.k?X(t.k,Uint8Array):null,this.w=t.w?X(t.w,Uint8Array):null,this.leve=e,this.porPredio=new Map;for(let i of t.l){let s=i[0]*1e3+i[1];(this.porPredio.get(s)||this.porPredio.set(s,[]).get(s)).push(i)}this.K=new Map,this.fixo=new Ii}tipo(t){return this.T[t]&15}loja(t){return this.T[t]>>4&1}corReal(t){return Dh(this.k,t)}bloco(t,e){let n=this.leve?"":Math.floor(t/125)+"_"+Math.floor(e/125);return this.K.get(n)||this.K.set(n,{fixo:this.fixo,fino:new Ii,lp:[],ln:[],lu:[],lc:[],li:[]}).get(n)}parede(t,e,n,i,s,r,a,h,c,o=this.tipo(t),u){let f=Math.hypot(i[0]-n[0],i[1]-n[1]),p=[(i[0]-n[0])/f,(i[1]-n[1])/f],d=[-p[1],p[0]],[m,g]=Uh(f);if(m<1)return;let _=this.bloco((n[0]+i[0])/2,(n[1]+i[1])/2),v=(x,M,S=0)=>[n[0]+p[0]*x+d[0]*S,M,n[1]+p[1]*x+d[1]*S],y=[.6,.58,.54];if(this.loja(t)&&c>1.6&&o!==7&&r-s>3.6&&_.fixo.por(v(0,s+3.55),p,d,f,.22,Math.min(1.5,c-.5),o>6?h.map(x=>x*.8):y),o===Lh&&m>1&&!this.leve){let x=kh(a),M=Math.floor((r-s+.75)/3),S=x===0?[.34,.46,.48]:x===2?[.16,.16,.17]:h.map(A=>Math.min(1,A*1.06)),b=Math.min(1.15,Math.max(.5,c-.3));for(let A=0;A<m;A++)if(zh(A,m))for(let C=1;C<M;C++){let P=g+A*3+.08,w=s+C*3;_.fino.por(v(P,w-.06),p,d,2.84,.14,b,y),_.fino.por(v(P,w+(x===2?.98:.08),b-.06),p,d,2.84,x===2?.06:1,.06,S);for(let E of[0,2.78])_.fino.por(v(P+E,w+.08),p,d,.06,1,b,S)}}u&&f>25&&this.placa(_,v,p,d,f/2,s+8,u,a,4);for(let[,,x,M]of this.porPredio.get(t*1e3+e)||[])this.placa(_,v,p,d,x/10,s,M,a)}muro(t,e,n,i,s,r){let a=this.w?.[t],h=Math.hypot(n[0]-e[0],n[1]-e[1]),c=[];if(!a||h<4)return c;let o=[(n[0]-e[0])/h,(n[1]-e[1])/h],u=[-o[1],o[0]],f=Oh(S=>Math.min(...[.1,.5,.9].map(b=>-i.borda(e[0]+o[0]*h*b+u[0]*S,e[1]+o[1]*h*b+u[1]*S))));if(f<1.2)return c;let p=(S,b=0)=>[e[0]+o[0]*S+u[0]*(f+b),e[1]+o[1]*S+u[1]*(f+b)];for(let S of[.02,.25,.5,.75,.98])if(i.obstaculo(...p(h*S))<.5)return c;let d=Math.max(1,Math.round(h/2.6)),m=h/d,g=d>1?Math.floor(s*13%1*d):-1,_=1.9+.7*ue(s*29),v=a===1?_:a===3?.75:.18,y=ue(s*17)<.6?r.map(S=>S*.92):[.5,.48,.43],x=ue(s*19)<.5?[.07,.07,.08]:[.42,.43,.43],M=this.bloco(...p(h/2));for(let S=0;S<d;S++){let b=p(S*m),A=p((S+.5)*m),C=i.relevo(...A),P=[b[0],C-.4,b[1]];if(c.push({x:A[0],z:A[1],r:.55}),m>1.6&&c.push({...Fh(p((S+1)*m)),r:.55}),S===g){let T=[[.07,.07,.08],[.55,.55,.53],[.24,.25,.26],[.22,.12,.07],[.52,.46,.34]][ue(s*37)*5|0];M.fino.por([b[0],C+.05,b[1]],o,u,m-.1,_+.15,.05,T.map(I=>I*.75));for(let I=0,L=this.leve?3:8;I<L;I++){let F=p(S*m+(m-.1)*(I+.15)/L,.05);M.fino.por([F[0],C+.05,F[1]],o,u,(m-.1)/L*.7,_+.15,.03,T)}continue}if(M.fino.por(P,o,u,m,v+.4,.16,y),a===1)continue;let w=Math.max(_,1.9),E=this.leve?4:9;for(let T=0;T<E;T++){let I=p((S+(T+.5)/E)*m,.05);M.fino.por([I[0],C+v,I[1]],o,u,this.leve?.05:.03,w-v,.03,x)}M.fino.por([p(S*m,.04)[0],C+w-.1,p(S*m,.04)[1]],o,u,m,.05,.05,x)}return c}placa(t,e,n,i,s,r,a,h,c=1,o){let u=Nh(h*31+s,a.length+a.charCodeAt(0)),[f,p]=o||Vh(a,u),{L:d,q:m}=this.letras;f&&t.fino.por(e(s-1.42*c,r+3.05-.39*c),n,i,2.84*c,.78*c,.14,f);let g=[...a].reduce((x,M)=>x+(d[M]||d[" "])[2],0),_=Math.min(.66,2.64/g)*c,v=s-g*_/2,y=r+3.05-_*.5;for(let x of a){let M=d[x]||d[" "];if(x!==" "){let S=e(v,y,.155),b=e(v+M[2]*_,y,.155),A=M[0]*65535,C=(M[0]+M[2]*m)*65535,P=M[1]*65535,w=(M[1]+m)*65535,E=t.lp.length/3;t.lp.push(S[0],S[1],S[2],b[0],b[1],b[2],b[0],b[1]+_,b[2],S[0],S[1]+_,S[2]),t.lu.push(A,P,C,P,C,w,A,w);for(let T=0;T<4;T++)t.ln.push(i[0],0,i[1]),t.lc.push(p[0]*255,p[1]*255,p[2]*255,255);t.li.push(E,E+1,E+2,E,E+2,E+3)}v+=M[2]*_}}topo(t,e,n,i,s,r,a){let h=0,c=[1,0];for(let g=0;g<e.length;g++){let _=e[g],v=e[(g+1)%e.length],y=Math.hypot(v[0]-_[0],v[1]-_[1]);y>h&&(h=y,c=[(v[0]-_[0])/y,(v[1]-_[1])/y])}let o=Math.min(7,h*.4),u=Math.min(4.5,h*.28),f=[-c[1],c[0]],p=this.bloco(n,i).fixo,d=a.map(g=>g*.92),m=(g,_,v)=>[n-c[0]*g/2-f[0]*_/2,v,i-c[1]*g/2-f[1]*_/2];p.por(m(o,u,s),c,f,o,2.8+r*1.6,u,d),r>.35&&p.por(m(o*.55,u*.8,s+2.8+r*1.6),c,f,o*.55,1.9,u*.8,d)}monta(t){this.fixo.n&&t.poe(this.fixo.peca(3));for(let e of this.K.values())e.fino.n&&t.poe(e.fino.peca(this.leve?2:3,110)),e.lp.length&&t.poe({m:"letreiro",s:2,d:70,a:{position:[Float32Array.from(e.lp),3],normal:[Int8Array.from(e.ln.flatMap((n,i)=>i%3===2?[Math.round(n*127),0]:[Math.round(n*127)])),4,!0],uv:[Uint16Array.from(e.lu,Math.round),2,!0],color:[Uint8Array.from(e.lc,Math.round),4,!0]},i:e.lp.length/3>65535?Uint32Array.from(e.li):Uint16Array.from(e.li)});this.K.clear()}};function Li(l,t=!1){let e=l[0].index!==null,n=new Set(Object.keys(l[0].attributes)),i=new Set(Object.keys(l[0].morphAttributes)),s={},r={},a=l[0].morphTargetsRelative,h=new wt,c=0;for(let o=0;o<l.length;++o){let u=l[o],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+o+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,p,o),c+=p}}if(e){let o=0,u=[];for(let f=0;f<l.length;++f){let p=l[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+o);o+=l[f].attributes.position.count}h.setIndex(u)}for(let o in s){let u=go(s[o]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+o+" attribute."),null;h.setAttribute(o,u)}for(let o in r){let u=r[o][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[o]=[];for(let f=0;f<u;++f){let p=[];for(let m=0;m<r[o].length;++m)p.push(r[o][m][f]);let d=go(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+o+" morphAttribute."),null;h.morphAttributes[o].push(d)}}return h}function go(l){let t,e,n,i=-1,s=0;for(let c=0;c<l.length;++c){let o=l[c];if(t===void 0&&(t=o.array.constructor),t!==o.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=o.itemSize),e!==o.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=o.normalized),n!==o.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=o.gpuType),i!==o.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=o.count*e}let r=new t(s),a=new At(r,e,n),h=0;for(let c=0;c<l.length;++c){let o=l[c];if(o.isInterleavedBufferAttribute){let u=h/e;for(let f=0,p=o.count;f<p;f++)for(let d=0;d<e;d++){let m=o.getComponent(f,d);a.setComponent(f+u,d,m)}}else r.set(o.array,h);h+=o.count*e}return i!==void 0&&(a.gpuType=i),a}var Ye={x:2516.5,z:-2294.5,altura:17,r:.85},_o=l=>()=>(l=Math.imul(l^l>>>15,2246822519)+2654435769|0,((l^l>>>13)>>>0)/4294967296);function Hh(){let l=_o(20261216),t=[],e=[],n=(h,c,o)=>new R(h,c,o),i=(h,c,o,u,f)=>{let p=f===0?5:3,d=h.clone(),m=c.clone(),g=u;for(let y=0;y<p;y++){let x=g*(f===0?.9:.84),M=d.clone().addScaledVector(m,o/p);t.push([d.clone(),M.clone(),g,x]),d=M,g=x,m.add(n((l()-.5)*.22,f>1?.05:.03,(l()-.5)*.22)).normalize(),f>=3&&e.push(d.clone())}if(f===4){e.push(d.clone());return}let _=f===0?5:f<3?3:2,v=l()*6.28;for(let y=0;y<_;y++){let x=v+y/_*6.2832+(l()-.5)*.7,M=f===0?.62+l()*.25:.5+l()*.4,S=n(Math.cos(x),0,Math.sin(x)),b=S.sub(m.clone().multiplyScalar(S.dot(m))).normalize();i(d,m.clone().multiplyScalar(Math.cos(M)).addScaledVector(b,Math.sin(M)).normalize(),o*(f===0?.62:.74)*(.85+l()*.3),g*(f===0?.62:.64),f+1)}};i(n(0,-.4,0),n(.04,1,.02).normalize(),7.6,.84,0);let s=Math.max(...e.map(h=>h.y)),r=(Ye.altura-1.2)/s,a=n(r*1.2,r,r*1.2);for(let h of t)h[0].multiply(a),h[1].multiply(a);for(let h of e)h.multiply(a);return{G:t,pontas:e}}function xo({leve:l,relevo:t}){let{G:e,pontas:n}=Hh(),i=_o(99),s=new R(0,1,0),r=new lt,a=new Tt,h=Ye.altura*.8,c=[-h,-4,-h,h,Ye.altura+2,h],o=Li(e.filter(w=>!l||w[2]>.05).map(([w,E,T,I])=>{let L=E.clone().sub(w),F=L.length();return new ke(I,T,F*1.04,T>.3?14:T>.1?8:5,1,!0).applyMatrix4(r.compose(w.clone().addScaledVector(L,.5),a.setFromUnitVectors(s,L.normalize()),new R(1,1,1)))})),u=Li([0,1,2,3,4,5].map(w=>new cn(.34,2.6,7,1,!0).rotateZ(.42).translate(.72,.75,0).rotateY(w*1.047+.3))),f=Li([o,u]),p=l?5:14,d=n.length*p,m=new Float32Array(d*16),g=new Float32Array(d*3),_=n.reduce((w,E)=>w.add(E),new R).multiplyScalar(1/n.length),v=new R(0,0,1),y=new R,x=new R,M=new R,S=0;for(let w of n)for(let E=0;E<p;E++){y.copy(w).add(M.set((i()-.5)*2.6,(i()-.35)*1.9,(i()-.5)*2.6)),x.copy(y).sub(_).normalize().add(M.set(i()-.5,i()-.2,i()-.5)).normalize();let T=(l?1.9:1.25)*(.7+i()*.7);r.compose(y,a.setFromUnitVectors(v,x).multiply(new Tt().setFromAxisAngle(v,i()*6.28)),M.set(T,T,T)).toArray(m,S*16);let I=.74+.34*i()+.12*Math.min(1,Math.max(0,(y.y-_.y)/8));g.set([I,I*(.9+.1*i()),I],3*S++)}let b=l?240:800,A=new Float32Array(b*16);for(let w=0;w<b;w++){let E=i()*6.283,T=1+Math.pow(i(),.8)*11,I=Math.cos(E)*T,L=Math.sin(E)*T,F=.6+i()*.9;r.compose(y.set(I,t(I,L)+.03,L),a.setFromAxisAngle(s,i()*6.28),M.set(F,1,F*.7)).toArray(A,w*16)}let{position:C,normal:P}=f.attributes;return[{m:"ipe-casca",s:3,c,a:{position:[C.array,3],normal:[P.array,3]},i:f.index.array},{m:"ipe-copa",g:"cartao",n:d,mt:m,cr:g,s:l?0:1,c},{m:"ipe-petala",g:"petala",n:b,mt:A,s:2,c}]}var Bg=new R(Math.cos(.5975)*Math.cos(.8353),Math.sin(.8353),Math.sin(.5975)*Math.cos(.8353));var dt=(l,t=0)=>{let e=Math.imul(l+1,374761393)+Math.imul(t+1,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Gh=l=>{let t=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let e=0;e<l.length;e+=3)for(let n=0;n<3;n++){let i=l[e+n];i<t[n]&&(t[n]=i),i>t[n+3]&&(t[n+3]=i)}return t},vn=(l,t=Int8Array)=>{let e=l.length/3,n=new t(e*4),i=t===Int8Array?127:32767;for(let s=0;s<e;s++)for(let r=0;r<3;r++)n[4*s+r]=Math.round(l[3*s+r]*i);return n},vo=(l,t=1)=>{let e=l.length/3,n=new Uint8Array(e*4).fill(255);for(let i=0;i<e;i++)for(let s=0;s<3;s++)n[4*i+s]=Math.round(Math.sqrt(Math.min(1,l[3*i+s]/t))*255);return n},yn=(l,t)=>t>65535?Uint32Array.from(l):Uint16Array.from(l);function Wh(l,t){let e=new Float32Array(l.length);for(let n=0;n<t.length;n+=3){let i=t[n]*3,s=t[n+1]*3,r=t[n+2]*3,a=l[r]-l[s],h=l[r+1]-l[s+1],c=l[r+2]-l[s+2],o=l[i]-l[s],u=l[i+1]-l[s+1],f=l[i+2]-l[s+2],p=h*f-c*u,d=c*o-a*f,m=a*u-h*o;e[i]+=p,e[i+1]+=d,e[i+2]+=m,e[s]+=p,e[s+1]+=d,e[s+2]+=m,e[r]+=p,e[r+1]+=d,e[r+2]+=m}for(let n=0;n<e.length;n+=3){let i=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=i,e[n+1]/=i,e[n+2]/=i}return e}var yo=(l,t)=>{for(let e=0;e<t.length;e+=3){let n=t[e]*3,i=t[e+1]*3,s=t[e+2]*3;if((l[i+2]-l[n+2])*(l[s]-l[n])-(l[i]-l[n])*(l[s+2]-l[n+2])<-1e-6){let r=t[e+1];t[e+1]=t[e+2],t[e+2]=r}}return t};function Xh(l,t,e,n,i,s=4.1){let r=Array.from(l),a=[],h=[],c=new Map,o=(g,_)=>g<_?g*4194304+_:_*4194304+g,u=new Map;if(i)for(let g=0;g<r.length;g+=3)r[g+1]+=r[g+1]-n(r[g],r[g+2])<.05?-.12:.012;else for(let g=0;g<t.length;g+=3)for(let _=0;_<3;_++){let v=o(t[g+_],t[g+(_+1)%3]);u.set(v,(u.get(v)||0)+1)}let f=(g,_)=>i||u.get(o(g,_))===1?Math.hypot(r[g*3]-r[_*3],r[g*3+2]-r[_*3+2]):0,p=(g,_)=>{let v=o(g,_),y=c.get(v);if(y===void 0){let x=g*3,M=_*3,S=(r[x]+r[M])/2,b=(r[x+2]+r[M+2])/2,A=(r[x+1]-n(r[x],r[x+2])+r[M+1]-n(r[M],r[M+2]))/2;y=r.length/3,r.push(S,n(S,b)+A,b),c.set(v,y),i||(u.set(o(g,y),1),u.set(o(y,_),1))}return y},d=(g,_,v)=>{let y=[f(g,_),f(_,v),f(v,g)],x=Math.max(...y);if(x<=s)return a.push(g,_,v);let[M,S,b]=x===y[0]?[g,_,v]:x===y[1]?[_,v,g]:[v,g,_],A=p(M,S);d(M,A,b),d(A,S,b)},m=0;for(let g of e){let _=a.length;for(let v=m*3;v<(m+g)*3;v+=3)d(t[v],t[v+1],t[v+2]);m+=g,h.push((a.length-_)/3)}return{P:Float32Array.from(r),I:Uint32Array.from(a),grupos:h}}function qh(l,t,e,n,i=.7){let s=Array.from(l),r=[],a=[],h=new Map,c=(d,m)=>Math.hypot(s[d*3]-s[m*3],s[d*3+2]-s[m*3+2]),o=(d,m)=>{let g=d<m?d*4194304+m:m*4194304+d,_=h.get(g);if(_===void 0){_=s.length/3;for(let v=0;v<3;v++)s.push((s[d*3+v]+s[m*3+v])/2);h.set(g,_)}return _},u=(d,m,g)=>{let _=0;for(let v=0;v<=4;v++)for(let y=0;v+y<=4;y++){let x=v/4,M=y/4,S=1-x-M;_+=n(s[d*3]*S+s[m*3]*x+s[g*3]*M,s[d*3+2]*S+s[m*3+2]*x+s[g*3+2]*M)}return _},f=(d,m,g)=>{let _=u(d,m,g);if(!_)return r.push(d,m,g);if(_===15)return;let v=[c(d,m),c(m,g),c(g,d)],y=Math.max(...v);if(y<i){_<8&&r.push(d,m,g);return}let[x,M,S]=y===v[0]?[d,m,g]:y===v[1]?[m,g,d]:[g,d,m],b=o(x,M);f(x,b,S),f(b,M,S)},p=0;for(let d of e){let m=r.length;for(let g=p*3;g<(p+d)*3;g+=3)f(t[g],t[g+1],t[g+2]);p+=d,a.push((r.length-m)/3)}return{P:Float32Array.from(s),I:Uint32Array.from(r),grupos:a}}var Yh=(l,t)=>l!==1?l:t<.1?3:t<.16?4:t<.21?5:1,Zh=(l,t,e)=>e===3?11:e>3?l[1]:l[t],Jh=[[.8,.78,.73],[.83,.81,.78],[.74,.66,.5],[.79,.7,.55],[.7,.5,.38],[.6,.64,.6],[.58,.66,.72],[.76,.74,.62],[.62,.6,.57],[.72,.58,.52],[.5,.56,.46],[.84,.83,.8]],Di=class{constructor(t,e,n){this.d=t,this.t=e,this.pecas=[],Object.assign(this,n),this.grafites||=[],this.chao(),this.muretas(),this.predios(),this.postes(),this.arvores(),this.ipeGigante(),this.danos(),this.pintura(),this.ciclovias(),this.pichacoes()}poe(t){t.c||(t.c=Gh(t.a.position[0])),this.pecas.push(t)}poeChao(t,e,n,i={},s={}){this.poe({m:t,s:2,...i,a:{position:[e,3],normal:[vn(Wh(e,n),Int16Array),4,!0],...s},i:yn(n,e.length/3)})}malha(t,e,n){let i=this.d.malhas[t];if(!i)return;let s=X(i.v,Int16Array),r=X(i.y,Uint16Array),a=s.length/3,h=new Float32Array(a*3),c=X(i.i,i.i16?Uint16Array:Uint32Array),o=i.g;for(let u=0;u<a;u++)h[3*u]=s[3*u]/20,h[3*u+1]=(r[u]-2e3)/(this.d.esc||200),h[3*u+2]=s[3*u+2]/20;if(this.d.liso&&t!=="agua"&&t!=="viaduto")for(let u=0;u<a;u++)h[3*u+1]+=this.t.correcao(this.d.liso,h[3*u],h[3*u+2]);(t==="fio"||t==="bloco")&&({P:h,I:c,grupos:o}=Xh(h,c,o,(u,f)=>this.t.relevo(u,f),t==="fio")),this.viad?.corte.has(this.quadra)&&/^(rua|bloco|fio)$/.test(t)&&({P:h,I:c,grupos:o}=qh(h,c,o,(u,f)=>this.viad.furo(u+this.desl.x,f+this.desl.z))),this.poeChao(e,h,yo(h,c),n)}chao(){this.malha("rua","rua",{mapa:!0}),this.malha("bloco","bloco",{mapa:!0}),this.malha("fio","conc|vec3(2.5,2.6,2.75)|.6",{d:330}),this.malha("canal","conc|vec3(1.75,1.85,1.9)|.22"),this.malha("viaduto","conc|vec3(2.1,2.25,2.4)|.2",{s:3}),this.malha("agua","agua");let t=new Ee;for(let[e,n,i,s]of this.d.pilares||[])t.tronco(e,n,i,s-i,.5,.5,16,[1,1,1]);if(t.p.length){let{color:e,...n}=t.peca().a;this.poe({m:"conc|vec3(2.1,2.25,2.4)|.21",s:3,a:n})}}muretas(){let t=this.d.mureta.filter(h=>h.length>4);if(!t.length)return;let e=new Ee,n=.85,i=.16/2,s=ye-.05;for(let h of t){let c=null,o=h.length/2;for(let u=0;u<o;u++){let f=h[2*u]/20,p=h[2*u+1]/20,d=Math.max(0,u-1),m=Math.min(o-1,u+1),g=h[2*m]-h[2*d],_=h[2*m+1]-h[2*d+1],v=Math.hypot(g,_)||1;g/=v,_/=v;let y=this.t.relevo(f,p)+s,x=[[1,0],[1,n],[-1,n],[-1,0]].map(([M,S])=>[f-_*i*M,y+S,p+g*i*M]);if(c)for(let M=0;M<3;M++)e.tri(c[M],x[M],c[M+1],[1,1,1]),e.tri(c[M+1],x[M],x[M+1],[1,1,1]);c=x}}let{color:r,...a}=e.peca().a;this.poe({m:"conc|vec3(2.3,2.45,2.55)|.35",s:3,a})}predios(){let t=this.d,e=X(t.predios.c,Uint16Array),n=X(t.predios.v,Int16Array),i={p:[],n:[],u:[],a:[],c:[],i:[]},s={p:[],n:[],u:[],c:[],i:[]},r=[],a=t.cara&&new Pi(t.cara,this.leve,this.letras),h=0,c=null;for(let o=0;o<e.length/5;o++){let[u,f,p,d,m]=e.subarray(o*5,o*5+5),g=u/20,_=f/20,v=[];for(let D=0;D<d;D++,h+=2)v.push([n[h]/20,n[h+1]/20]);let y=0;for(let D=0;D<d;D++){let U=v[D],O=v[(D+1)%d];y+=U[0]*O[1]-O[0]*U[1]}y>0&&v.reverse();let x=null;if(m){x=[];for(let D=0;D<4;D++,h+=2)x.push([n[h]/20,n[h+1]/20])}let M=v.reduce((D,U)=>D+U[0],0)/d,S=v.reduce((D,U)=>D+U[1],0)/d,b=a&&ao(v,this.desl),A=mo[b?.sorte]??b?.sorte??dt(o,7);if(b&&(c||=new Ee,b.faz(c,{P:v,D:this.desl,b:g,h:_,leve:this.leve,cara:a,rel:(D,U)=>this.t.relevo(D,U)}),b.some))continue;let C=b?.tipo||(a?a.tipo(o):0),P=!C&&p<2&&_<12&&dt(o,3)<.15,w=b?.tinta||a?.corReal(o)||(C?po(C,dt(o,5)):P?[.52,.25,.15]:p===2?[[.62,.63,.62],[.44,.52,.6],[.72,.7,.64],[.55,.3,.22]][dt(o,5)*4|0]:Jh[dt(o,5)*12|0]),E=p===0&&_>4?.55:0,T=p===1?_-.9:_,I=C>2&&a.loja(o)?2:0,L=b?.pe||1,F=(D,U,O,B,G,k,W=g)=>{let pt=U[1]-D[1],_t=D[0]-U[0],Bt=Math.hypot(pt,_t)||1,ot=i.p.length/3,xt=(O-W)/L,et=(B-W)/L,nt=G/L;i.p.push(D[0],O,D[1],U[0],O,U[1],U[0],B,U[1],D[0],B,D[1]),i.u.push(0,xt,nt,xt,nt,et,0,et);for(let Ct=0;Ct<4;Ct++)i.n.push(-pt/Bt,0,-_t/Bt),i.a.push(A+I,k,(T-(W-g))/L,nt),i.c.push(w[0],w[1],w[2]);i.i.push(ot,ot+1,ot+2,ot,ot+2,ot+3)},q=C||(P?1:p===2?2:0);for(let D=0;D<d;D++){let U=v[D],O=v[(D+1)%d],B=Math.hypot(O[0]-U[0],O[1]-U[1]);if(B<.15)continue;let G=(U[0]+O[0])/2,k=(U[1]+O[1])/2,W=-(O[1]-U[1])/B,pt=(O[0]-U[0])/B,_t=this.t.borda(G+W*7,k+pt*7)>-2?1:0,Bt=!_t&&this.t.obstaculo(G+W*2.2,k+pt*2.2)<.6?1:0,ot=this.grafites.find(et=>et[0]===o&&et[1]===D),xt=C&&_t?Math.max(g,Math.min(g+T-2.8,this.t.relevo(G+W*.6,k+pt*.6))):g;if(F(U,O,g-1.5,g+T,B,q+_t*10+(Bt||ot?20:0),xt),ot){(this.pichos||=[]).push({A:U,d:[(O[0]-U[0])/B,(O[1]-U[1])/B],n:[W,pt],u:ot[2],w:ot[3],topo:g+T});continue}if(C&&_t){let et=0;for(;et<4&&this.t.borda(G+W*et,k+pt*et)<-.2;)et+=.5;if(a.parede(o,D,U,O,xt,g+T,A,w,et,C,b?.letreiro),!b)for(let nt of a.muro(o,U,O,this.t,A,w))(this.muros||=[]).push(nt)}}C&&_>17&&!b&&a.topo(o,v,M,S,g+_-E,A,w);let Y=(D,U,O,B)=>{let[G,k,W]=D,pt=k[0]-G[0],_t=k[1]-G[1],Bt=k[2]-G[2],ot=W[0]-G[0],xt=W[1]-G[1],et=W[2]-G[2],nt=[_t*et-Bt*xt,Bt*ot-pt*et,pt*xt-_t*ot],Ct=Math.hypot(...nt)||1,Mn=nt[1]<0?-1:1,mt=s.p.length/3;nt=nt.map(Ae=>Ae/Ct*Mn);for(let Ae of D)s.p.push(...Ae),s.n.push(...nt),s.c.push(...B);s.u.push(0,0,p,U,0,p,U,O,p,0,O,p),Mn>0?s.i.push(mt,mt+1,mt+2,mt,mt+2,mt+3):s.i.push(mt,mt+2,mt+1,mt,mt+3,mt+2)};if(p&&x){let[D,U,O,B]=x;Math.hypot(D[0]-U[0],D[1]-U[1])<Math.hypot(U[0]-O[0],U[1]-O[1])&&([D,U,O,B]=[U,O,B,D]);let G=Math.hypot(U[0]-D[0],U[1]-D[1]),k=Math.hypot(B[0]-D[0],B[1]-D[1]),W=p===1?.45:.25,pt=(U[0]-D[0])/G,_t=(U[1]-D[1])/G,Bt=(B[0]-D[0])/k,ot=(B[1]-D[1])/k,xt=p===1?.3:.13,et=(k/2+W)*xt,nt=g+T-W*xt,Ct=($t,Kt,Sn)=>[D[0]+pt*$t+Bt*Kt,Sn,D[1]+_t*$t+ot*Kt],Mn=Ct(-W,-W,nt),mt=Ct(G+W,-W,nt),Ae=Ct(-W,k/2,nt+et),Ys=Ct(G+W,k/2,nt+et),wo=Ct(-W,k+W,nt),Ro=Ct(G+W,k+W,nt),Zs=(k/2+W)*Math.hypot(1,xt),Js=p===1?Array(3).fill(.75+.4*dt(o,11)):[[.75,.77,.78],[.5,.42,.36],[.62,.66,.7]][dt(o,12)*3|0];Y([Mn,mt,Ys,Ae],G,Zs,Js),Y([wo,Ro,Ys,Ae],G,Zs,Js);for(let[$t,Kt,Sn]of[[D,B,0],[U,O,1]]){let Co=[($t[0]+Kt[0])/2,($t[1]+Kt[1])/2],Ni=[pt*(Sn?1:-1),0,_t*(Sn?1:-1)],Io=-(Kt[1]-$t[1])*Ni[0]+(Kt[0]-$t[0])*Ni[2]>0,bn=[[$t,0,0],[Kt,0,k],[Co,et-W*xt,k/2]],Fi=i.p.length/3;for(let[$s,Ks,Po]of Io?bn:[bn[1],bn[0],bn[2]])i.p.push($s[0],g+T+Ks,$s[1]),i.n.push(...Ni),i.u.push(Po,T+Ks),i.a.push(A,q+20,0,k),i.c.push(w[0],w[1],w[2]);i.i.push(Fi,Fi+1,Fi+2)}}else{let D=g+_-E,U=dt(o,13)*.25+.8,O=s.p.length/3;for(let B of v)s.p.push(B[0],D,B[1]),s.n.push(0,1,0),s.u.push(B[0],B[1],p),s.c.push(U,U,U);for(let[B,G,k]of qt.triangulateShape(v.map(W=>new K(W[0],W[1])),[]))(v[G][1]-v[B][1])*(v[k][0]-v[B][0])-(v[G][0]-v[B][0])*(v[k][1]-v[B][1])<0?s.i.push(O+B,O+k,O+G):s.i.push(O+B,O+G,O+k);_<14&&v.length<12&&dt(o,21)<.5&&r.push([M,D,S,.75+dt(o,22)*.5])}}if(i.p.length&&this.poe({m:"parede",s:3,a:{position:[Float32Array.from(i.p),3],normal:[vn(i.n),4,!0],aU:[Float32Array.from(i.u),2],aA:[Float32Array.from(i.a),4],aC:[vo(i.c),4,!0]},i:yn(i.i,i.p.length/3)}),s.p.length&&this.poe({m:"telhado",s:3,a:{position:[Float32Array.from(s.p),3],normal:[vn(s.n),4,!0],aU:[Float32Array.from(s.u),3],aC:[vo(s.c,1.5),4,!0]},i:yn(s.i,s.p.length/3)}),a?.monta(this),c?.p.length&&this.poe(c.peca()),r.length){let o=new Float32Array(r.length*16);r.forEach(([u,f,p,d],m)=>o.set([d,0,0,0,0,d,0,0,0,0,d,0,u,f,p,1],m*16)),this.poe({m:"caixa-longe",g:"caixa-longe",perto:"caixa",n:r.length,mt:o,s:0,d:260,c:Mo(o,1.5,2)})}}postes(){let t=X(this.d.postes,Int16Array),e=X(this.d.fios,Uint16Array),n=t.length/3,i=new Float32Array(n),s=new Float32Array(n*16);if(!n)return;for(let h=0;h<n;h++){let c=t[3*h]/20,o=t[3*h+1]/20,u=-t[3*h+2]/1e3,f=Math.cos(u),p=Math.sin(u);i[h]=this.t.relevo(c,o),s.set([f,0,-p,0,0,1,0,0,p,0,f,0,c,i[h],o,1],h*16)}this.poe({m:"poste-longe",g:"poste-longe",perto:"poste",n,mt:s,s:0,d:420,c:Mo(s,3,10)});let r=[],a=[];for(let h=0;h<e.length;h+=2){let c=e[h],o=e[h+1],u=t[3*c]/20,f=t[3*c+1]/20,p=t[3*o]/20,d=t[3*o+1]/20,m=Math.hypot(p-u,d-f),g=-(d-f)/m,_=(p-u)/m;for(let[v,y,x]of[[-.8,9.1,.016],[-.1,9.1,.018],[.8,9.1,.015],[.12,6.9,.022],[.14,6.2,.026],[.1,5.9,.03],[.16,5.75,.022]])for(let M=0;M<=8;M++){let S=M/8,b=r.length/3;r.push(u+(p-u)*S+g*v,i[c]*(1-S)+i[o]*S+y-4*x*m*S*(1-S),f+(d-f)*S+_*v),M&&a.push(b-1,b)}}a.length&&this.poe({m:"fio",linha:!0,s:0,d:290,a:{position:[Float32Array.from(r),3]},i:yn(a,r.length/3)})}arvores(){let t=X(this.d.arvores,Int16Array);{let a=[];for(let h=0;h<t.length;h+=4){let c=t[h]/20,o=t[h+1]/20;!this.t.naPista(c,o)&&!Ci(c+this.desl.x,o+this.desl.z)&&!this.viad?.cobre(c+this.desl.x,o+this.desl.z,1.5)&&!this.ciclo?.em(c+this.desl.x,o+this.desl.z)&&a.push(t[h],t[h+1],t[h+2],t[h+3])}for(let[h,c]of co){let o=h-609e3-this.desl.x,u=7797500-c-this.desl.z;Math.abs(o)<=this.d.lx/2&&Math.abs(u)<=this.d.lz/2&&a.push(o*20,u*20,0,108)}t=a}let e=t.length/4,n=new Float32Array(e*4),i=new Float32Array(e*2),s=[33.27*.42,6.78*1.25,7.21*1.05],r=[1e9,1e9,1e9,-1e9,-1e9,-1e9];if(e){for(let a=0;a<e;a++){let h=t[4*a]/20,c=t[4*a+1]/20,o=Yh(t[4*a+2],dt(a,31)),u=this.t.relevo(h,c)+.08,f=Zh(s,t[4*a+2],o)*t[4*a+3]/100*(.85+.35*dt(a,1)),p=f*.55;n.set([h,u,c,f],a*4),i.set([o,dt(a,2)*8],a*2),r[0]=Math.min(r[0],h-p),r[1]=Math.min(r[1],u),r[2]=Math.min(r[2],c-p),r[3]=Math.max(r[3],h+p),r[4]=Math.max(r[4],u+f),r[5]=Math.max(r[5],c+p)}this.poe({m:"arvore",ms:"arvore-sombra",g:"figura",n:e,s:1,c:r,ai:{iA:[n,4],iB:[i,2]}})}}ipeGigante(){let t=Ye.x-this.desl.x,e=Ye.z-this.desl.z;if(Math.abs(t)>this.d.lx/2||Math.abs(e)>this.d.lz/2)return;let n=this.t.altura(t,e);for(let i of xo({leve:this.leve,relevo:(s,r)=>this.t.altura(t+s,e+r)-n}))this.poe({...i,em:[t,n,e]})}danos(){let t=this.t.listaDanos,e=3,n=(e+1)**2,i=new Float32Array(t.length*n*3),s=new Float32Array(t.length*n*2),r=new Float32Array(t.length*n*2),a=[],h=0;if(t.length){for(let c of t){let o=c.tipo===0?c.r*1.28:c.r*(c.tipo===2?1:1.12),u=Math.cos(c.ang),f=Math.sin(c.ang),p=c.tipo===0?dt(c.x*91|0)*4|0:c.tipo===1?4+(dt(c.x*91|0)*3|0):7,d=h;for(let m=0;m<=e;m++)for(let g=0;g<=e;g++,h++){let _=g/e*2-1,v=m/e*2-1,y=c.x+(_*u-v*f)*o,x=c.z+(_*f+v*u)*o;i[3*h]=y,i[3*h+1]=this.t.relevo(y,x)+.012,i[3*h+2]=x,s[2*h]=(p%4+(_*.5+.5)*.992+.004)/4,s[2*h+1]=(1-(p/4|0)+(.5-v*.5)*.992+.004)/2,r[2*h]=u,r[2*h+1]=f}for(let m=0;m<e;m++)for(let g=0;g<e;g++){let _=d+m*(e+1)+g;a.push(_,_+e+1,_+1,_+1,_+e+1,_+e+2)}}this.poeChao("danos",i,a,{o:1,mapa:!0},{aU:[s,2],aT:[r,2]})}}pichacoes(){for(let{A:t,d:e,n,u:i,w:s,topo:r}of this.pichos||[]){let a=s*347/512,h=(p,d)=>[t[0]+e[0]*p+n[0]*d,t[1]+e[1]*p+n[1]*d],c=Math.max(...[-.5,0,.5].map(p=>this.t.relevo(...h(i+p*s,.5)))),o=c+Math.min(.75,(r-c-a)*.5),u=[],f=[];for(let[p,d]of[[0,0],[1,0],[1,1],[0,1]]){let[m,g]=h(i+(p-.5)*s,.03);u.push(m,o+d*a,g),f.push(p,d)}this.poe({m:"grafite",s:2,o:2,a:{position:[Float32Array.from(u),3],normal:[vn(Array(4).fill([n[0],0,n[1]]).flat()),4,!0],aU:[Float32Array.from(f),2]},i:Uint16Array.from([0,1,2,0,2,3])})}}ciclovias(){let t=this.ciclo?.geometria(this.quadra,this.t,this.desl,(s,r)=>!!this.viad?.cobre(s,r));if(!t)return;let{position:e,normal:n,aK:i}=t.attributes;this.poe({m:"ciclovia",s:2,o:2,a:{position:[e.array,3],normal:[vn(n.array,Int16Array),4,!0],aK:[i.array,4]},i:yn(t.index.array,e.count)})}pintura(){let t=X(this.d.pintura,Float32Array),e=[],n=[],i=[],s=this.viad?.corte.has(this.quadra);for(let r=0;r<t.length;r+=5){let[a,h,c,o,u]=t.subarray(r,r+5),f=Math.hypot(c-a,o-h);if(f<.05||this.t.tipoPiso((a+c)/2,(h+o)/2)||s&&this.viad.furo((a+c)/2+this.desl.x,(h+o)/2+this.desl.z))continue;let p=Math.abs(u-.13)<.004?255:0,d=-(o-h)/f*u/2,m=(c-a)/f*u/2,g=Math.max(1,Math.ceil(f/2));for(let _=0;_<=g;_++){let v=_/g,y=a+(c-a)*v,x=h+(o-h)*v,M=e.length/3;for(let S of[1,-1])e.push(y+d*S,this.t.relevo(y+d*S,x+m*S)+.014,x+m*S),i.push(p,0,0,0);_<g&&n.push(M,M+2,M+1,M+1,M+2,M+3)}}if(n.length){let r=Float32Array.from(e);this.poeChao("pintura",r,yo(r,n),{o:2,mapa:!0},{aY:[Uint8Array.from(i),4,!0]})}}},Mo=(l,t,e)=>{let n=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=12;i<l.length;i+=16){let s=l[i],r=l[i+1],a=l[i+2];n[0]=Math.min(n[0],s-t),n[1]=Math.min(n[1],r-.5),n[2]=Math.min(n[2],a-t),n[3]=Math.max(n[3],s+t),n[4]=Math.max(n[4],r+e),n[5]=Math.max(n[5],a+t)}return n};var So=(l,t,e)=>[Math.floor((t+l.cx-l.ox)/l.lado),Math.floor((l.cy-e-l.oy)/l.lado)],Ui=class{constructor(t,e={}){this.o=t,this.caras=new Set(t.caras),this.lisos=new Set(t.lisos),this.viad=e.viad??(t.viad&&new xi(t.viad,t.tuneis)),this.ciclo=e.ciclo??(t.ciclo&&new di(t.ciclo,(n,i)=>So(t.cid,n,i)))}async faz(t,e){let{viad:n,ciclo:i}=this,[s,r,a,h]=await Promise.all([e(`q/${t}.json.gz`).then(En),e(`q/${t}.png`).then(js),this.caras.has(t)?e(`q/${t}.cara.json.gz`).then(En):null,this.lisos.has(t)?e(`q/${t}.liso.gz`).then(En):null]);s.cara=a,s.liso=h&&X(h.d,Int8Array);let c=n?.corte.get(t);if(c){let P=X(c,Int16Array);s.liso=Float32Array.from(P,(w,E)=>w+(s.liso?s.liso[E]:0))}n&&(s.pilares=[],delete s.malhas.viaduto);let{x:o,y:u,z:f}=s.quadrado,p={x:o,y:u,z:f},d=new fi(s,r.px,r.n),m=new Di(s,d,{leve:this.o.leve,desl:p,quadra:t,viad:n,ciclo:i,grafites:this.o.grafites?.[t],letras:this.o.letras}),g=[],_=(P,w,E)=>g.push(P+o,w+f,E),v=new Set,y=X(s.arvores,Int16Array),x=new Set;for(let P=0;P<y.length;P+=4)x.add(y[P]+"_"+y[P+1]);for(let P of d.solidos.values())for(let w of P)v.has(w)||(v.add(w),x.has(Math.round(w.x*20)+"_"+Math.round(w.z*20))&&(d.naPista(w.x,w.z)||i?.em(w.x+o,w.z+f))||Ci(w.x+o,w.z+f)||n?.cobre(w.x+o,w.z+f,.5))||_(w.x,w.z,w.r);if(a)for(let P of ho(m))_(P.x,P.z,P.r);for(let P of m.muros||[])_(P.x,P.z,P.r);let{w:M,h:S,n:b,px:A}=r,C=new Uint8Array(M*S*4);for(let P=0,w=0;P<S;P++)for(let E=0;E<M;E++,w++)C[4*w]=A[b*w],C[4*w+1]=A[b*w+1],C[4*w+2]=A[b*w+2],C[4*w+3]=d.piso?d.piso[(P>>1)*250+(E>>1)]:0;return{k:t,x:o,y:u,z:f,ter:d.listas(),mapa:C,pecas:m.pecas,sol:Float32Array.from(g),nomes:s.nomes,pn:X(s.pn,Int16Array),traco:X(s.pintura,Float32Array),luzes:Qs(X(s.postes,Int16Array),(P,w)=>d.relevo(P,w),o,f),faixas:s.faixas,lojas:a?$h(s):[]}}};function $h(l){let t=X(l.predios.c,Uint16Array),e=X(l.predios.v,Int16Array),n=new Map,i=[];for(let r of l.cara.l)(n.get(r[0])||n.set(r[0],[]).get(r[0])).push(r[3]);let s=0;for(let r=0;r<t.length/5;r++){let a=t[5*r+3];if(n.has(r)){let h=0,c=0;for(let o=0;o<a;o++)h+=e[s+2*o]/20/a,c+=e[s+2*o+1]/20/a;i.push([n.get(r),h,c])}s+=2*a+(t[5*r+4]?8:0)}return i}function bo(l){let t=new Set,e=n=>{if(ArrayBuffer.isView(n))t.add(n.buffer);else if(n&&typeof n=="object")for(let i in n)e(n[i])};return e(l),[...t]}var Kh=25e3,Eo=(l,t)=>async e=>{let n=await fetch(l+e,{signal:AbortSignal.timeout?.(Kh)});if(!n.ok)throw new Error(e+" "+n.status);let i=await n.blob();return t(i.size),i};var Ao=null,To=null;self.onmessage=async({data:l})=>{if(l.inicio){try{Ao=new Ui(l.inicio),To=Eo(l.inicio.base,t=>self.postMessage({bytes:t}))}catch(t){self.postMessage({quebrou:String(t?.message||t)})}return}try{let t=l.pre||{},e=await Ao.faz(l.k,n=>t[n]?Promise.resolve(t[n]):To(n));self.postMessage({k:l.k,r:e},bo(e))}catch(t){self.postMessage({k:l.k,erro:String(t?.message||t)})}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
