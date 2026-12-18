import{s as Tr}from"./index-BsHLN7cy.js";const Uc="180",Nf=0,Tl=1,Uf=2,Fc=1,Ff=2,Yn=3,Qn=0,Kt=1,Vt=2,di=0,hs=1,Ni=2,El=3,wl=4,Of=5,Ci=100,Bf=101,kf=102,zf=103,Hf=104,Vf=200,Gf=201,Wf=202,Xf=203,Na=204,Ua=205,jf=206,qf=207,Yf=208,Kf=209,Zf=210,Jf=211,$f=212,Qf=213,ed=214,Fa=0,Oa=1,Ba=2,ps=3,ka=4,za=5,Ha=6,Va=7,Oc=0,td=1,nd=2,pi=0,id=1,sd=2,rd=3,gu=4,od=5,ad=6,cd=7,Al="attached",ld="detached",_u=300,ms=301,gs=302,go=303,Ga=304,Io=306,rn=1e3,fi=1001,_o=1002,Gt=1003,vu=1004,qs=1005,It=1006,ao=1007,En=1008,hd=1008,Fn=1009,xu=1010,yu=1011,sr=1012,Bc=1013,Ui=1014,wn=1015,Es=1016,kc=1017,zc=1018,rr=1020,Mu=35902,Su=35899,bu=1021,Tu=1022,nn=1023,or=1026,ar=1027,Hc=1028,Vc=1029,Eu=1030,Gc=1031,Wc=1033,co=33776,lo=33777,ho=33778,uo=33779,Wa=35840,Xa=35841,ja=35842,qa=35843,Ya=36196,Ka=37492,Za=37496,Ja=37808,$a=37809,Qa=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,_c=36286,cr=2300,lr=2301,ko=2302,Rl=2400,Cl=2401,Pl=2402,ud=2500,fd=0,wu=1,vc=2,dd=3200,pd=3201,Xc=0,md=1,Kn="",gt="srgb",Wt="srgb-linear",vo="linear",ct="srgb",zi=7680,Il=519,gd=512,_d=513,vd=514,Au=515,xd=516,yd=517,Md=518,Sd=519,xc=35044,bd=35048,Ll="300 es",Un=2e3,xo=2001;class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dl=1234567;const Zs=Math.PI/180,_s=180/Math.PI;function pn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function jc(r,e){return(r%e+e)%e}function Td(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ed(r,e,t){return r!==e?(t-r)/(e-r):0}function Js(r,e,t){return(1-t)*r+t*e}function wd(r,e,t,n){return Js(r,e,1-Math.exp(-t*n))}function Ad(r,e=1){return e-Math.abs(jc(r,e*2)-e)}function Rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Cd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Pd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Id(r,e){return r+Math.random()*(e-r)}function Ld(r){return r*(.5-Math.random())}function Dd(r){r!==void 0&&(Dl=r);let e=Dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nd(r){return r*Zs}function Ud(r){return r*_s}function Fd(r){return(r&r-1)===0&&r!==0}function Od(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Bd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function kd(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*p,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*p,a*l);break;case"ZYZ":r.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Fi={DEG2RAD:Zs,RAD2DEG:_s,generateUUID:pn,clamp:Je,euclideanModulo:jc,mapLinear:Td,inverseLerp:Ed,lerp:Js,damp:wd,pingpong:Ad,smoothstep:Rd,smootherstep:Cd,randInt:Pd,randFloat:Id,randFloatSpread:Ld,seededRandom:Dd,degToRad:Nd,radToDeg:Ud,isPowerOfTwo:Fd,ceilPowerOfTwo:Od,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:kd,normalize:st,denormalize:Tn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],p=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*v,T=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const A=Math.sqrt(M),E=Math.atan2(A,m*T);g=Math.sin(g*E)/A,a=Math.sin(a*E)/A}const _=a*T;if(c=c*g+f*_,l=l*g+d*_,h=h*g+p*_,u=u*g+v*_,g===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zo.copy(this).projectOnVector(e),this.sub(zo)}reflect(e){return this.sub(zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zo=new k,Nl=new Rt;class Ze{constructor(e,t,n,i,s,o,a,c,l){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],T=i[1],M=i[4],_=i[7],A=i[2],E=i[5],P=i[8];return s[0]=o*v+a*T+c*A,s[3]=o*g+a*M+c*E,s[6]=o*m+a*_+c*P,s[1]=l*v+h*T+u*A,s[4]=l*g+h*M+u*E,s[7]=l*m+h*_+u*P,s[2]=f*v+d*T+p*A,s[5]=f*g+d*M+p*E,s[8]=f*m+d*_+p*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ho.makeScale(e,t)),this}rotate(e){return this.premultiply(Ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ho=new Ze;function Ru(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zd(){const r=hr("canvas");return r.style.display="block",r}const Ul={};function ur(r){r in Ul||(Ul[r]=!0,console.warn(r))}function Hd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Fl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const r={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?vo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Wt]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Fl,fromXYZ:Ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),r}const et=Vd();function $n(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function us(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Hi;class Gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=hr("canvas")),Hi.width=e.width,Hi.height=e.height;const i=Hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$n(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class qc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Vo(i[o].image)):s.push(Vo(i[o]))}else s=Vo(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Vo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const Go=new k;class bt extends ws{constructor(e=bt.DEFAULT_IMAGE,t=bt.DEFAULT_MAPPING,n=fi,i=fi,s=It,o=En,a=nn,c=Fn,l=bt.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=pn(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=_u;bt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,_=(d+1)/2,A=(m+1)/2,E=(h+f)/4,P=(u+v)/4,I=(p+g)/4;return M>_&&M>A?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=P/n):_>A?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=E/i,s=I/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=P/s,i=I/s),this.set(n,i,s,t),this}let T=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends ws{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new bt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new qc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cu extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class On{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),wr.subVectors(this.max,Ds),Vi.subVectors(e.a,Ds),Gi.subVectors(e.b,Ds),Wi.subVectors(e.c,Ds),ti.subVectors(Gi,Vi),ni.subVectors(Wi,Gi),vi.subVectors(Vi,Wi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!Wo(t,Vi,Gi,Wi,wr)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Vi,Gi,Wi,wr))?!1:(Ar.crossVectors(ti,ni),t=[Ar.x,Ar.y,Ar.z],Wo(t,Vi,Gi,Wi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new k,new k,new k,new k,new k,new k,new k,new k],vn=new k,Er=new On,Vi=new k,Gi=new k,Wi=new k,ti=new k,ni=new k,vi=new k,Ds=new k,wr=new k,Ar=new k,xi=new k;function Wo(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){xi.fromArray(r,s);const a=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Yd=new On,Ns=new k,Xo=new k;class Rn{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Xo)),this.expandByPoint(Ns.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vn=new k,jo=new k,Rr=new k,ii=new k,qo=new k,Cr=new k,Yo=new k;class Lo{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jo.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(jo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Rr),a=ii.dot(this.direction),c=-ii.dot(Rr),l=ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=s*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jo).addScaledVector(Rr,f),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){qo.subVectors(t,e),Cr.subVectors(n,e),Yo.crossVectors(qo,Cr);let o=this.direction.dot(Yo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,e);const c=a*this.direction.dot(Cr.crossVectors(ii,Cr));if(c<0)return null;const l=a*this.direction.dot(qo.cross(ii));if(l<0||c+l>o)return null;const h=-a*ii.dot(Yo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,p,v,g){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,p,v,g)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Zd)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),si.crossVectors(n,$t),si.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),si.crossVectors(n,$t)),si.normalize(),Pr.crossVectors($t,si),i[0]=si.x,i[4]=Pr.x,i[8]=$t.x,i[1]=si.y,i[5]=Pr.y,i[9]=$t.y,i[2]=si.z,i[6]=Pr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],T=n[3],M=n[7],_=n[11],A=n[15],E=i[0],P=i[4],I=i[8],x=i[12],y=i[1],w=i[5],b=i[9],S=i[13],N=i[2],H=i[6],z=i[10],$=i[14],V=i[3],Q=i[7],B=i[11],D=i[15];return s[0]=o*E+a*y+c*N+l*V,s[4]=o*P+a*w+c*H+l*Q,s[8]=o*I+a*b+c*z+l*B,s[12]=o*x+a*S+c*$+l*D,s[1]=h*E+u*y+f*N+d*V,s[5]=h*P+u*w+f*H+d*Q,s[9]=h*I+u*b+f*z+d*B,s[13]=h*x+u*S+f*$+d*D,s[2]=p*E+v*y+g*N+m*V,s[6]=p*P+v*w+g*H+m*Q,s[10]=p*I+v*b+g*z+m*B,s[14]=p*x+v*S+g*$+m*D,s[3]=T*E+M*y+_*N+A*V,s[7]=T*P+M*w+_*H+A*Q,s[11]=T*I+M*b+_*z+A*B,s[15]=T*x+M*S+_*$+A*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],T=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,M=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,_=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,A=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,E=t*T+n*M+i*_+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=T*P,e[1]=(v*f*s-u*g*s-v*i*d+n*g*d+u*i*m-n*f*m)*P,e[2]=(a*g*s-v*c*s+v*i*l-n*g*l-a*i*m+n*c*m)*P,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*P,e[4]=M*P,e[5]=(h*g*s-p*f*s+p*i*d-t*g*d-h*i*m+t*f*m)*P,e[6]=(p*c*s-o*g*s-p*i*l+t*g*l+o*i*m-t*c*m)*P,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*P,e[8]=_*P,e[9]=(p*u*s-h*v*s-p*n*d+t*v*d+h*n*m-t*u*m)*P,e[10]=(o*v*s-p*a*s+p*n*l-t*v*l-o*n*m+t*a*m)*P,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*P,e[12]=A*P,e[13]=(h*v*i-p*u*i+p*n*f-t*v*f-h*n*g+t*u*g)*P,e[14]=(p*a*i-o*v*i-p*n*c+t*v*c+o*n*g-t*a*g)*P,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,p=s*u,v=o*h,g=o*u,m=a*u,T=c*l,M=c*h,_=c*u,A=n.x,E=n.y,P=n.z;return i[0]=(1-(v+m))*A,i[1]=(d+_)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(f+m))*E,i[6]=(g+T)*E,i[7]=0,i[8]=(p+M)*P,i[9]=(g-T)*P,i[10]=(1-(f+v))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Xi.set(i[0],i[1],i[2]).length();const o=Xi.set(i[4],i[5],i[6]).length(),a=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);const l=1/s,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Un,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,v;if(c)p=s/(o-s),v=o*s/(o-s);else if(a===Un)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===xo)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Un,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,v;if(c)p=1/(o-s),v=o/(o-s);else if(a===Un)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===xo)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xi=new k,xn=new je,Kd=new k(0,0,0),Zd=new k(1,1,1),si=new k,Pr=new k,$t=new k,Bl=new je,kl=new Rt;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Pu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jd=0;const zl=new k,ji=new Rt,Gn=new je,Ir=new k,Us=new k,$d=new k,Qd=new Rt,Hl=new k(1,0,0),Vl=new k(0,1,0),Gl=new k(0,0,1),Wl={type:"added"},e0={type:"removed"},qi={type:"childadded",child:null},Ko={type:"childremoved",child:null};class ut extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new k,t=new gn,n=new Rt,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new Ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Hl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Us,Ir,this.up):Gn.lookAt(Ir,Us,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Gn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),qi.child=e,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,$d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new k(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new k,Wn=new k,Zo=new k,Xn=new k,Yi=new k,Ki=new k,Xl=new k,Jo=new k,$o=new k,Qo=new k,ea=new nt,ta=new nt,na=new nt;class dn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),yn.subVectors(e,t),i.cross(yn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){yn.subVectors(i,t),Wn.subVectors(n,t),Zo.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Wn),c=yn.dot(Zo),l=Wn.dot(Wn),h=Wn.dot(Zo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ea,s.x),o.addScaledVector(ta,s.y),o.addScaledVector(na,s.z),o}static isFrontFacing(e,t,n,i){return yn.subVectors(n,t),Wn.subVectors(e,t),yn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Yi.subVectors(i,n),Ki.subVectors(s,n),Jo.subVectors(e,n);const c=Yi.dot(Jo),l=Ki.dot(Jo);if(c<=0&&l<=0)return t.copy(n);$o.subVectors(e,i);const h=Yi.dot($o),u=Ki.dot($o);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Yi,o);Qo.subVectors(e,s);const d=Yi.dot(Qo),p=Ki.dot(Qo);if(p>=0&&d<=p)return t.copy(s);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ki,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Xl.subVectors(s,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Xl,a);const m=1/(g+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(Yi,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ia(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=jc(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ia(o,s,e+1/3),this.g=ia(o,s,e),this.b=ia(o,s,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return et.workingToColorSpace(Nt.copy(this),e),Math.round(Je(Nt.r*255,0,255))*65536+Math.round(Je(Nt.g*255,0,255))*256+Math.round(Je(Nt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Nt.copy(this),t);const n=Nt.r,i=Nt.g,s=Nt.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=gt){et.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,i=Nt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Lr);const n=Js(ri.h,Lr.h,t),i=Js(ri.s,Lr.s,t),s=Js(ri.l,Lr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Oe;Oe.NAMES=Iu;let t0=0;class mn extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=hs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Ua,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ft extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zn=n0();function n0(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function i0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Je(r,-65504,65504),Zn.floatView[0]=r;const e=Zn.uint32View[0],t=e>>23&511;return Zn.baseTable[t]+((e&8388607)>>Zn.shiftTable[t])}function s0(r){const e=r>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[e]+(r&1023)]+Zn.exponentTable[e],Zn.floatView[0]}class Dr{static toHalfFloat(e){return i0(e)}static fromHalfFloat(e){return s0(e)}}const yt=new k,Nr=new ge;let r0=0;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}}class Yc extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lu extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xe extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let o0=0;const cn=new je,sa=new ut,Zi=new k,Qt=new On,Fs=new On,wt=new k;class dt extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?Lu:Yc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(Qt.min,Fs.min),Qt.expandByPoint(wt),wt.addVectors(Qt.max,Fs.max),Qt.expandByPoint(wt)):(Qt.expandByPoint(Fs.min),Qt.expandByPoint(Fs.max))}Qt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wt.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(e,l),wt.add(Zi)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new k,c[I]=new k;const l=new k,h=new k,u=new k,f=new ge,d=new ge,p=new ge,v=new k,g=new k;function m(I,x,y){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,x),p.fromBufferAttribute(s,y),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const w=1/(d.x*p.y-p.x*d.y);isFinite(w)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(w),a[I].add(v),a[x].add(v),a[y].add(v),c[I].add(g),c[x].add(g),c[y].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,x=T.length;I<x;++I){const y=T[I],w=y.start,b=y.count;for(let S=w,N=w+b;S<N;S+=3)m(e.getX(S+0),e.getX(S+1),e.getX(S+2))}const M=new k,_=new k,A=new k,E=new k;function P(I){A.fromBufferAttribute(i,I),E.copy(A);const x=a[I];M.copy(x),M.sub(A.multiplyScalar(A.dot(x))).normalize(),_.crossVectors(E,x);const w=_.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,w)}for(let I=0,x=T.length;I<x;++I){const y=T[I],w=y.start,b=y.count;for(let S=w,N=w+b;S<N;S+=3)P(e.getX(S+0)),P(e.getX(S+1)),P(e.getX(S+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new k,s=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new je,yi=new Lo,Ur=new Rn,ql=new k,Fr=new k,Or=new k,Br=new k,ra=new k,kr=new k,Yl=new k,zr=new k;class ot extends ut{constructor(e=new dt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){kr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(ra.fromBufferAttribute(u,e),o?kr.addScaledVector(ra,h):kr.addScaledVector(ra.sub(t),h))}t.add(kr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),yi.copy(e.ray).recast(e.near),!(Ur.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ur,ql)===null||yi.origin.distanceToSquared(ql)>(e.far-e.near)**2))&&(jl.copy(s).invert(),yi.copy(e.ray).applyMatrix4(jl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,A=M;_<A;_+=3){const E=a.getX(_),P=a.getX(_+1),I=a.getX(_+2);i=Hr(this,m,e,n,l,h,u,E,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const T=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);i=Hr(this,o,e,n,l,h,u,T,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],T=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,A=M;_<A;_+=3){const E=_,P=_+1,I=_+2;i=Hr(this,m,e,n,l,h,u,E,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const T=g,M=g+1,_=g+2;i=Hr(this,o,e,n,l,h,u,T,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function a0(r,e,t,n,i,s,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Qn,a),c===null)return null;zr.copy(a),zr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(zr);return l<t.near||l>t.far?null:{distance:l,point:zr.clone(),object:r}}function Hr(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,Fr),r.getVertexPosition(c,Or),r.getVertexPosition(l,Br);const h=a0(r,e,t,n,Fr,Or,Br,Yl);if(h){const u=new k;dn.getBarycoord(Yl,Fr,Or,Br,u),i&&(h.uv=dn.getInterpolatedAttribute(i,a,c,l,u,new ge)),s&&(h.uv1=dn.getInterpolatedAttribute(s,a,c,l,u,new ge)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new k,materialIndex:0};dn.getNormal(Fr,Or,Br,f.normal),h.face=f,h.barycoord=u}return h}class ei extends dt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function p(v,g,m,T,M,_,A,E,P,I,x){const y=_/P,w=A/I,b=_/2,S=A/2,N=E/2,H=P+1,z=I+1;let $=0,V=0;const Q=new k;for(let B=0;B<z;B++){const D=B*w-S;for(let j=0;j<H;j++){const ce=j*y-b;Q[v]=ce*T,Q[g]=D*M,Q[m]=N,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(j/P),u.push(1-B/I),$+=1}}for(let B=0;B<I;B++)for(let D=0;D<P;D++){const j=f+D+H*B,ce=f+D+H*(B+1),_e=f+(D+1)+H*(B+1),le=f+(D+1)+H*B;c.push(j,ce,le),c.push(ce,_e,le),V+=6}a.addGroup(d,V,x),d+=V,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(r){const e={};for(let t=0;t<r.length;t++){const n=vs(r[t]);for(const i in n)e[i]=n[i]}return e}function c0(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Du(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const l0={clone:vs,merge:Ht};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nu extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new k,Kl=new ge,Zl=new ge;class At extends Nu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Zl),t.subVectors(Zl,Kl)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ji=-90,$i=1;class f0 extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new At(Ji,$i,e,t);i.layers=this.layers,this.add(i);const s=new At(Ji,$i,e,t);s.layers=this.layers,this.add(s);const o=new At(Ji,$i,e,t);o.layers=this.layers,this.add(o);const a=new At(Ji,$i,e,t);a.layers=this.layers,this.add(a);const c=new At(Ji,$i,e,t);c.layers=this.layers,this.add(c);const l=new At(Ji,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Uu extends bt{constructor(e=[],t=ms,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d0 extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Uu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ei(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:di});s.uniforms.tEquirect.value=t;const o=new ot(i,s),a=t.minFilter;return t.minFilter===En&&(t.minFilter=It),new f0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class sn extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Kc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yc extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new k;class fr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yo extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qi;const Os=new k,es=new k,ts=new k,ns=new ge,Bs=new ge,Ou=new je,Vr=new k,ks=new k,Gr=new k,Jl=new ge,aa=new ge,$l=new ge;class Mc extends ut{constructor(e=new yo){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fu(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new fr(n,3,0,!1)),Qi.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ts.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Wr(Vr.set(-.5,-.5,0),ts,o,es,i,s),Wr(ks.set(.5,-.5,0),ts,o,es,i,s),Wr(Gr.set(.5,.5,0),ts,o,es,i,s),Jl.set(0,0),aa.set(1,0),$l.set(1,1);let a=e.ray.intersectTriangle(Vr,ks,Gr,!1,Os);if(a===null&&(Wr(ks.set(-.5,.5,0),ts,o,es,i,s),aa.set(0,1),a=e.ray.intersectTriangle(Vr,Gr,ks,!1,Os),a===null))return;const c=e.ray.origin.distanceTo(Os);c<e.near||c>e.far||t.push({distance:c,point:Os.clone(),uv:dn.getInterpolation(Os,Vr,ks,Gr,Jl,aa,$l,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wr(r,e,t,n,i,s){ns.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Bs.x=s*ns.x-i*ns.y,Bs.y=i*ns.x+s*ns.y):Bs.copy(ns),r.copy(e),r.x+=Bs.x,r.y+=Bs.y,r.applyMatrix4(Ou)}const Xr=new k,Ql=new k;class m0 extends ut{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Xr.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(Xr);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Xr.setFromMatrixPosition(e.matrixWorld),Ql.setFromMatrixPosition(this.matrixWorld);const n=Xr.distanceTo(Ql)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,s=n.length;i<s;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const eh=new k,th=new nt,nh=new nt,g0=new k,ih=new je,jr=new k,ca=new Rn,sh=new je,la=new Lo;class Sc extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Al,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingBox.expandByPoint(jr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jr),this.boundingSphere.expandByPoint(jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1&&(sh.copy(i).invert(),la.copy(e.ray).applyMatrix4(sh),!(this.boundingBox!==null&&la.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;th.fromBufferAttribute(i.attributes.skinIndex,e),nh.fromBufferAttribute(i.attributes.skinWeight,e),eh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=nh.getComponent(s);if(o!==0){const a=th.getComponent(s);ih.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(g0.copy(eh).applyMatrix4(ih),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zc extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bi extends bt{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Gt,h=Gt,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rh=new je,_0=new je;class Do{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:_0;rh.multiplyMatrices(a,t[s]),rh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Do(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Bi(t,e,e,nn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Zc),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class bc extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const is=new je,oh=new je,qr=[],ah=new On,v0=new je,zs=new ot,Hs=new Rn;class Tc extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,v0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),ah.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(ah)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),Hs.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,is),oh.multiplyMatrices(n,is),zs.matrixWorld=oh,zs.raycast(e,qr);for(let o=0,a=qr.length;o<a;o++){const c=qr[o];c.instanceId=s,c.object=this,t.push(c)}qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(i*this.count),i,this.count,Hc,wn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ha=new k,x0=new k,y0=new Ze;class Ai{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ha.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ha),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||y0.getNormalMatrix(e),i=this.coplanarPoint(ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Rn,M0=new ge(.5,.5),Yr=new k;class Jc{constructor(e=new Ai,t=new Ai,n=new Ai,i=new Ai,s=new Ai,o=new Ai){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],T=s[12],M=s[13],_=s[14],A=s[15];if(i[0].setComponents(l-o,d-h,m-p,A-T).normalize(),i[1].setComponents(l+o,d+h,m+p,A+T).normalize(),i[2].setComponents(l+a,d+u,m+v,A+M).normalize(),i[3].setComponents(l-a,d-u,m-v,A-M).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,m-g,A-_).normalize();else if(i[4].setComponents(l-c,d-f,m-g,A-_).normalize(),t===Un)i[5].setComponents(l+c,d+f,m+g,A+_).normalize();else if(t===xo)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=M0.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Yr.x=i.normal.x>0?e.max.x:e.min.x,Yr.y=i.normal.y>0?e.max.y:e.min.y,Yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bu extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new k,So=new k,ch=new je,Vs=new Lo,Kr=new Rn,ua=new k,lh=new k;class $c extends ut{constructor(e=new dt,t=new Bu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Mo.fromBufferAttribute(t,i-1),So.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mo.distanceTo(So);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,e.ray.intersectsSphere(Kr)===!1)return;ch.copy(i).invert(),Vs.copy(e.ray).applyMatrix4(ch);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),T=h.getX(v+1),M=Zr(this,e,Vs,c,m,T,v);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Zr(this,e,Vs,c,v,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=Zr(this,e,Vs,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Zr(this,e,Vs,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zr(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(Mo.fromBufferAttribute(a,i),So.fromBufferAttribute(a,s),t.distanceSqToSegment(Mo,So,ua,lh)>n)return;ua.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ua);if(!(l<e.near||l>e.far))return{distance:l,point:lh.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const hh=new k,uh=new k;class S0 extends $c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hh.distanceTo(uh);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class b0 extends $c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ku extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fh=new je,Ec=new Lo,Jr=new Rn,$r=new k;class zu extends ut{constructor(e=new dt,t=new ku){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=s,e.ray.intersectsSphere(Jr)===!1)return;fh.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(fh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);$r.fromBufferAttribute(u,g),dh($r,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)$r.fromBufferAttribute(u,p),dh($r,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dh(r,e,t,n,i,s,o){const a=Ec.distanceSqToPoint(r);if(a<t){const c=new k;Ec.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class As extends bt{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hu extends bt{constructor(e,t,n=Ui,i,s,o,a=Gt,c=Gt,l,h=or,u=1){if(h!==or&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vu extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xs extends dt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;T(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function T(){const _=new k,A=new k;let E=0;const P=(t-e)/n;for(let I=0;I<=s;I++){const x=[],y=I/s,w=y*(t-e)+e;for(let b=0;b<=i;b++){const S=b/i,N=S*c+a,H=Math.sin(N),z=Math.cos(N);A.x=w*H,A.y=-y*n+g,A.z=w*z,u.push(A.x,A.y,A.z),_.set(H,P,z).normalize(),f.push(_.x,_.y,_.z),d.push(S,1-y),x.push(p++)}v.push(x)}for(let I=0;I<i;I++)for(let x=0;x<s;x++){const y=v[x][I],w=v[x+1][I],b=v[x+1][I+1],S=v[x][I+1];(e>0||x!==0)&&(h.push(y,w,S),E+=3),(t>0||x!==s-1)&&(h.push(w,b,S),E+=3)}l.addGroup(m,E,0),m+=E}function M(_){const A=p,E=new ge,P=new k;let I=0;const x=_===!0?e:t,y=_===!0?1:-1;for(let b=1;b<=i;b++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),p++;const w=p;for(let b=0;b<=i;b++){const N=b/i*c+a,H=Math.cos(N),z=Math.sin(N);P.x=x*z,P.y=g*y,P.z=x*H,u.push(P.x,P.y,P.z),f.push(0,y,0),E.x=H*.5+.5,E.y=z*.5*y+.5,d.push(E.x,E.y),p++}for(let b=0;b<i;b++){const S=A+b,N=w+b;_===!0?h.push(N,N+1,S):h.push(N+1,N,S),I+=3}l.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qc extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const M=new k,_=new k,A=new k;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],_),d(t[E+2],A),c(M,_,A,T)}function c(T,M,_,A){const E=A+1,P=[];for(let I=0;I<=E;I++){P[I]=[];const x=T.clone().lerp(_,I/E),y=M.clone().lerp(_,I/E),w=E-I;for(let b=0;b<=w;b++)b===0&&I===E?P[I][b]=x:P[I][b]=x.clone().lerp(y,b/w)}for(let I=0;I<E;I++)for(let x=0;x<2*(E-I)-1;x++){const y=Math.floor(x/2);x%2===0?(f(P[I][y+1]),f(P[I+1][y]),f(P[I][y])):(f(P[I][y+1]),f(P[I+1][y+1]),f(P[I+1][y]))}}function l(T){const M=new k;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(T),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const T=new k;for(let M=0;M<s.length;M+=3){T.x=s[M+0],T.y=s[M+1],T.z=s[M+2];const _=g(T)/2/Math.PI+.5,A=m(T)/Math.PI+.5;o.push(_,1-A)}p(),u()}function u(){for(let T=0;T<o.length;T+=6){const M=o[T+0],_=o[T+2],A=o[T+4],E=Math.max(M,_,A),P=Math.min(M,_,A);E>.9&&P<.1&&(M<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),A<.2&&(o[T+4]+=1))}}function f(T){s.push(T.x,T.y,T.z)}function d(T,M){const _=T*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){const T=new k,M=new k,_=new k,A=new k,E=new ge,P=new ge,I=new ge;for(let x=0,y=0;x<s.length;x+=9,y+=6){T.set(s[x+0],s[x+1],s[x+2]),M.set(s[x+3],s[x+4],s[x+5]),_.set(s[x+6],s[x+7],s[x+8]),E.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),A.copy(T).add(M).add(_).divideScalar(3);const w=g(A);v(E,y+0,T,w),v(P,y+2,M,w),v(I,y+4,_,w)}}function v(T,M,_,A){A<0&&T.x===1&&(o[M]=T.x-1),_.x===0&&_.z===0&&(o[M]=A/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.vertices,e.indices,e.radius,e.details)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new ge:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,i=[],s=[],o=[],a=new k,c=new je;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Je(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class el extends Bn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class T0 extends el{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tl(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const Qr=new k,fa=new tl,da=new tl,pa=new tl;class Gu extends Bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Qr.subVectors(i[0],i[1]).add(i[0]),l=Qr);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Qr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),da.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),pa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),da.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),pa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(fa.calc(c),da.calc(c),pa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ph(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function E0(r,e){const t=1-r;return t*t*e}function w0(r,e){return 2*(1-r)*r*e}function A0(r,e){return r*r*e}function $s(r,e,t,n){return E0(r,e)+w0(r,t)+A0(r,n)}function R0(r,e){const t=1-r;return t*t*t*e}function C0(r,e){const t=1-r;return 3*t*t*r*e}function P0(r,e){return 3*(1-r)*r*r*e}function I0(r,e){return r*r*r*e}function Qs(r,e,t,n,i){return R0(r,e)+C0(r,t)+P0(r,n)+I0(r,i)}class Wu extends Bn{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,s.x,o.x,a.x),Qs(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class L0 extends Bn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,s.x,o.x,a.x),Qs(e,i.y,s.y,o.y,a.y),Qs(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xu extends Bn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class D0 extends Bn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ju extends Bn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set($s(e,i.x,s.x,o.x),$s(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends Bn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set($s(e,i.x,s.x,o.x),$s(e,i.y,s.y,o.y),$s(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yu extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ph(a,c.x,l.x,h.x,u.x),ph(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ge().fromArray(i))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:T0,CatmullRomCurve3:Gu,CubicBezierCurve:Wu,CubicBezierCurve3:L0,EllipseCurve:el,LineCurve:Xu,LineCurve3:D0,QuadraticBezierCurve:ju,QuadraticBezierCurve3:qu,SplineCurve:Yu});class N0 extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new bo[i.type]().fromJSON(i))}return this}}class mh extends N0{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new ju(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Wu(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Yu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){const l=new el(e,t,n,i,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ku extends mh{constructor(e){super(e),this.uuid=pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new mh().fromJSON(i))}return this}}function U0(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Zu(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=z0(r,e,s,t)),r.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){const d=r[f],p=r[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return dr(s,o,t,a,c,l,0),o}function Zu(r,e,t,n,i){let s;if(i===J0(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=gh(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=gh(o/n|0,r[o],r[o+1],s);return s&&ys(s,s.next)&&(mr(s),s=s.next),s}function Oi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||_t(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&X0(r,n,i,s);let a=r;for(;r.prev!==r.next;){const c=r.prev,l=r.next;if(s?O0(r,n,i,s):F0(r)){e.push(c.i,r.i,l.i),mr(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=B0(Oi(r),e),dr(r,e,t,n,i,s,2)):o===2&&k0(r,e,t,n,i,s):dr(Oi(r),e,t,n,i,s,1);break}}}function F0(r){const e=r.prev,t=r,n=r.next;if(_t(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,s,o),u=Math.min(a,c,l),f=Math.max(i,s,o),d=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ys(i,a,s,c,o,l,p.x,p.y)&&_t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function O0(r,e,t,n){const i=r.prev,s=r,o=r.next;if(_t(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),m=wc(d,p,e,t,n),T=wc(v,g,e,t,n);let M=r.prevZ,_=r.nextZ;for(;M&&M.z>=m&&_&&_.z<=T;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Ys(a,h,c,u,l,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ys(a,h,c,u,l,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Ys(a,h,c,u,l,f,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Ys(a,h,c,u,l,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function B0(r,e){let t=r;do{const n=t.prev,i=t.next.next;!ys(n,i)&&$u(n,t,t.next,i)&&pr(n,i)&&pr(i,n)&&(e.push(n.i,t.i,i.i),mr(t),mr(t.next),t=r=i),t=t.next}while(t!==r);return Oi(t)}function k0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y0(o,a)){let c=Qu(o,a);o=Oi(o,o.next),c=Oi(c,c.next),dr(o,e,t,n,i,s,0),dr(c,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function z0(r,e,t,n){const i=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:r.length,l=Zu(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(q0(l))}i.sort(H0);for(let s=0;s<i.length;s++)t=V0(i[s],t);return t}function H0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function V0(r,e){const t=G0(r,e);if(!t)return e;const n=Qu(t,r);return Oi(n,n.next),Oi(t,t.next)}function G0(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,o;if(ys(r,t))return t;do{if(ys(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ju(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);pr(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&W0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function W0(r,e){return _t(r.prev,r,e.prev)<0&&_t(e.next,r,r.next)<0}function X0(r,e,t,n){let i=r;do i.z===0&&(i.z=wc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,j0(i)}function j0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function wc(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function q0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ju(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Ys(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Ju(r,e,t,n,i,s,o,a)}function Y0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!K0(r,e)&&(pr(r,e)&&pr(e,r)&&Z0(r,e)&&(_t(r.prev,r,e.prev)||_t(r,e.prev,e))||ys(r,e)&&_t(r.prev,r,r.next)>0&&_t(e.prev,e,e.next)>0)}function _t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ys(r,e){return r.x===e.x&&r.y===e.y}function $u(r,e,t,n){const i=to(_t(r,e,t)),s=to(_t(r,e,n)),o=to(_t(t,n,r)),a=to(_t(t,n,e));return!!(i!==s&&o!==a||i===0&&eo(r,t,e)||s===0&&eo(r,n,e)||o===0&&eo(t,r,n)||a===0&&eo(t,e,n))}function eo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function to(r){return r>0?1:r<0?-1:0}function K0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function pr(r,e){return _t(r.prev,r,r.next)<0?_t(r,e,r.next)>=0&&_t(r,r.prev,e)>=0:_t(r,e,r.prev)<0||_t(r,r.next,e)<0}function Z0(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Qu(r,e){const t=Ac(r.i,r.x,r.y),n=Ac(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gh(r,e,t,n){const i=Ac(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ac(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J0(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class $0{static triangulate(e,t,n=2){return U0(e,t,n)}}class cs{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return cs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];_h(e),vh(n,e);let o=e.length;t.forEach(_h);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,vh(n,t[c]);const a=$0.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function _h(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function vh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class nl extends dt{constructor(e=new Ku([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Q0;let M,_=!1,A,E,P,I;m&&(M=m.getSpacedPoints(h),_=!0,f=!1,A=m.computeFrenetFrames(h,!1),E=new k,P=new k,I=new k),f||(g=0,d=0,p=0,v=0);const x=a.extractPoints(l);let y=x.shape;const w=x.holes;if(!cs.isClockWise(y)){y=y.reverse();for(let K=0,ee=w.length;K<ee;K++){const te=w[K];cs.isClockWise(te)&&(w[K]=te.reverse())}}function S(K){const te=10000000000000001e-36;let ne=K[0];for(let de=1;de<=K.length;de++){const fe=de%K.length,xe=K[fe],Ve=xe.x-ne.x,ze=xe.y-ne.y,O=Ve*Ve+ze*ze,C=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ne.x),Math.abs(ne.y)),J=te*C*C;if(O<=J){K.splice(fe,1),de--;continue}ne=xe}}S(y),w.forEach(S);const N=w.length,H=y;for(let K=0;K<N;K++){const ee=w[K];y=y.concat(ee)}function z(K,ee,te){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ee,te)}const $=y.length;function V(K,ee,te){let ne,de,fe;const xe=K.x-ee.x,Ve=K.y-ee.y,ze=te.x-K.x,O=te.y-K.y,C=xe*xe+Ve*Ve,J=xe*O-Ve*ze;if(Math.abs(J)>Number.EPSILON){const oe=Math.sqrt(C),ue=Math.sqrt(ze*ze+O*O),ae=ee.x-Ve/oe,Pe=ee.y+xe/oe,Se=te.x-O/ue,Le=te.y+ze/ue,Ie=((Se-ae)*O-(Le-Pe)*ze)/(xe*O-Ve*ze);ne=ae+xe*Ie-K.x,de=Pe+Ve*Ie-K.y;const pe=ne*ne+de*de;if(pe<=2)return new ge(ne,de);fe=Math.sqrt(pe/2)}else{let oe=!1;xe>Number.EPSILON?ze>Number.EPSILON&&(oe=!0):xe<-Number.EPSILON?ze<-Number.EPSILON&&(oe=!0):Math.sign(Ve)===Math.sign(O)&&(oe=!0),oe?(ne=-Ve,de=xe,fe=Math.sqrt(C)):(ne=xe,de=Ve,fe=Math.sqrt(C/2))}return new ge(ne/fe,de/fe)}const Q=[];for(let K=0,ee=H.length,te=ee-1,ne=K+1;K<ee;K++,te++,ne++)te===ee&&(te=0),ne===ee&&(ne=0),Q[K]=V(H[K],H[te],H[ne]);const B=[];let D,j=Q.concat();for(let K=0,ee=N;K<ee;K++){const te=w[K];D=[];for(let ne=0,de=te.length,fe=de-1,xe=ne+1;ne<de;ne++,fe++,xe++)fe===de&&(fe=0),xe===de&&(xe=0),D[ne]=V(te[ne],te[fe],te[xe]);B.push(D),j=j.concat(D)}let ce;if(g===0)ce=cs.triangulateShape(H,w);else{const K=[],ee=[];for(let te=0;te<g;te++){const ne=te/g,de=d*Math.cos(ne*Math.PI/2),fe=p*Math.sin(ne*Math.PI/2)+v;for(let xe=0,Ve=H.length;xe<Ve;xe++){const ze=z(H[xe],Q[xe],fe);W(ze.x,ze.y,-de),ne===0&&K.push(ze)}for(let xe=0,Ve=N;xe<Ve;xe++){const ze=w[xe];D=B[xe];const O=[];for(let C=0,J=ze.length;C<J;C++){const oe=z(ze[C],D[C],fe);W(oe.x,oe.y,-de),ne===0&&O.push(oe)}ne===0&&ee.push(O)}}ce=cs.triangulateShape(K,ee)}const _e=ce.length,le=p+v;for(let K=0;K<$;K++){const ee=f?z(y[K],j[K],le):y[K];_?(P.copy(A.normals[0]).multiplyScalar(ee.x),E.copy(A.binormals[0]).multiplyScalar(ee.y),I.copy(M[0]).add(P).add(E),W(I.x,I.y,I.z)):W(ee.x,ee.y,0)}for(let K=1;K<=h;K++)for(let ee=0;ee<$;ee++){const te=f?z(y[ee],j[ee],le):y[ee];_?(P.copy(A.normals[K]).multiplyScalar(te.x),E.copy(A.binormals[K]).multiplyScalar(te.y),I.copy(M[K]).add(P).add(E),W(I.x,I.y,I.z)):W(te.x,te.y,u/h*K)}for(let K=g-1;K>=0;K--){const ee=K/g,te=d*Math.cos(ee*Math.PI/2),ne=p*Math.sin(ee*Math.PI/2)+v;for(let de=0,fe=H.length;de<fe;de++){const xe=z(H[de],Q[de],ne);W(xe.x,xe.y,u+te)}for(let de=0,fe=w.length;de<fe;de++){const xe=w[de];D=B[de];for(let Ve=0,ze=xe.length;Ve<ze;Ve++){const O=z(xe[Ve],D[Ve],ne);_?W(O.x,O.y+M[h-1].y,M[h-1].x+te):W(O.x,O.y,u+te)}}}R(),U();function R(){const K=i.length/3;if(f){let ee=0,te=$*ee;for(let ne=0;ne<_e;ne++){const de=ce[ne];G(de[2]+te,de[1]+te,de[0]+te)}ee=h+g*2,te=$*ee;for(let ne=0;ne<_e;ne++){const de=ce[ne];G(de[0]+te,de[1]+te,de[2]+te)}}else{for(let ee=0;ee<_e;ee++){const te=ce[ee];G(te[2],te[1],te[0])}for(let ee=0;ee<_e;ee++){const te=ce[ee];G(te[0]+$*h,te[1]+$*h,te[2]+$*h)}}n.addGroup(K,i.length/3-K,0)}function U(){const K=i.length/3;let ee=0;Y(H,ee),ee+=H.length;for(let te=0,ne=w.length;te<ne;te++){const de=w[te];Y(de,ee),ee+=de.length}n.addGroup(K,i.length/3-K,1)}function Y(K,ee){let te=K.length;for(;--te>=0;){const ne=te;let de=te-1;de<0&&(de=K.length-1);for(let fe=0,xe=h+g*2;fe<xe;fe++){const Ve=$*fe,ze=$*(fe+1),O=ee+ne+Ve,C=ee+de+Ve,J=ee+de+ze,oe=ee+ne+ze;se(O,C,J,oe)}}}function W(K,ee,te){c.push(K),c.push(ee),c.push(te)}function G(K,ee,te){Re(K),Re(ee),Re(te);const ne=i.length/3,de=T.generateTopUV(n,i,ne-3,ne-2,ne-1);F(de[0]),F(de[1]),F(de[2])}function se(K,ee,te,ne){Re(K),Re(ee),Re(ne),Re(ee),Re(te),Re(ne);const de=i.length/3,fe=T.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);F(fe[0]),F(fe[1]),F(fe[3]),F(fe[1]),F(fe[2]),F(fe[3])}function Re(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function F(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bo[i.type]().fromJSON(i)),new nl(n,e.options)}}const Q0={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ge(s,o),new ge(a,c),new ge(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-u),new ge(f,1-p),new ge(v,1-m)]:[new ge(a,1-c),new ge(h,1-u),new ge(d,1-p),new ge(g,1-m)]}};function ep(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class il extends Qc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new il(e.radius,e.detail)}}class An extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const T=m*f-o;for(let M=0;M<l;M++){const _=M*u-s;p.push(_,-T,0),v.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let T=0;T<a;T++){const M=T+l*m,_=T+l*(m+1),A=T+1+l*(m+1),E=T+1+l*m;d.push(M,_,E),d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}class sl extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new k,p=new ge;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=s+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const T=m+g,M=T,_=T+n+1,A=T+n+2,E=T+1;a.push(M,_,E),a.push(_,A,E)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rl extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new k,f=new k,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const T=[],M=m/n;let _=0;m===0&&o===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const E=A/t;u.x=-e*Math.cos(i+E*s)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+E*s)*Math.sin(o+M*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+_,1-M),T.push(l++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){const M=h[m][T+1],_=h[m][T],A=h[m+1][T],E=h[m+1][T+1];(m!==0||o>0)&&d.push(M,_,E),(m!==n-1||c<Math.PI)&&d.push(_,A,E)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ol extends dt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,T=(i+1)*d+p;o.push(v,g,T),o.push(g,m,T)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class al extends dt{constructor(e=new qu(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,c=new k,l=new ge;let h=new k;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function v(){for(let M=0;M<t;M++)g(M);g(s===!1?t:0),T(),m()}function g(M){h=e.getPointAt(M/t,h);const _=o.normals[M],A=o.binormals[M];for(let E=0;E<=i;E++){const P=E/i*Math.PI*2,I=Math.sin(P),x=-Math.cos(P);c.x=x*_.x+I*A.x,c.y=x*_.y+I*A.y,c.z=x*_.z+I*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){const A=(i+1)*(M-1)+(_-1),E=(i+1)*M+(_-1),P=(i+1)*M+_,I=(i+1)*(M-1)+_;p.push(A,E,I),p.push(E,P,I)}}function T(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)l.x=M/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new al(new bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ot extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ui extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tp extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class np extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function no(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ip(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function sp(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function ef(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class yr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rp extends yr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cl:s=e,a=2*t-n;break;case Pl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:o=e,c=2*n-t;break;case Pl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,T=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let A=0;A!==a;++A)s[A]=m*o[h+A]+T*o[l+A]+M*o[c+A]+_*o[u+A];return s}}class op extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}}class ap extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ip(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=lr;class Rs extends Cn{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=cr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class tf extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}tf.prototype.ValueTypeName="color";class Ms extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Ms.prototype.ValueTypeName="number";class cp extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)Rt.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Ss extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new cp(this.times,this.values,this.getValueSize(),e)}}Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends Cn{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=cr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}bs.prototype.ValueTypeName="vector";class lp{constructor(e="",t=-1,n=[],i=ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(up(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Cn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=sp(c);c=xh(c,1,h),l=xh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ms(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,v){if(d.length!==0){const g=[],m=[];ef(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let T=0;T!==f[p].morphTargets.length;++T){const M=f[p];g.push(M.time),m.push(M.morphTarget===v?1:0)}i.push(new Ms(".morphTargetInfluence["+v+"]",g,m))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(bs,d+".position",f,"pos",i),n(Ss,d+".quaternion",f,"rot",i),n(bs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function hp(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ms;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return tf;case"quaternion":return Ss;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function up(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=hp(r.type);if(r.times===void 0){const t=[],n=[];ef(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Jn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class fp{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const dp=new fp;class Ps{constructor(e){this.manager=e!==void 0?e:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class pp extends Error{constructor(e,t){super(e),this.response=t}}class nf extends Ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Jn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=jn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const g=new ReadableStream({start(m){T();function T(){u.read().then(({done:M,value:_})=>{if(M)m.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,P=h.length;E<P;E++){const I=h[E];I.onProgress&&I.onProgress(A)}m.enqueue(_),T()}},M=>{m.error(M)})}}});return new Response(g)}else throw new pp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Jn.add(`file:${e}`,l);const h=jn[e];delete jn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=jn[e];if(h===void 0)throw this.manager.itemError(e),l;delete jn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ss=new WeakMap;class mp extends Ps{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Jn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=ss.get(o);u===void 0&&(u=[],ss.set(o,u)),u.push({onLoad:t,onError:i})}return o}const a=hr("img");function c(){h(),t&&t(this);const u=ss.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ss.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Jn.remove(`image:${e}`);const f=ss.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}ss.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jn.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class cl extends Ps{constructor(e){super(e)}load(e,t,n,i){const s=new bt,o=new mp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class No extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sf extends No{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ma=new je,yh=new k,Mh=new k;class ll{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),Mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mh),t.updateMatrixWorld(),ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gp extends ll{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_s*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class _p extends No{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sh=new je,Gs=new k,ga=new k;class vp extends ll{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gs),ga.copy(n.position),ga.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ga),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,n.coordinateSystem,n.reversedDepth)}}class xp extends No{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uo extends Nu{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yp extends ll{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ts extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class er{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const _a=new WeakMap;class Mp extends Ps{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Jn.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(_a.has(o)===!0)i&&i(_a.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Jn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),_a.set(c,l),Jn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Sp extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const hl="\\[\\]\\.:\\/",bp=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",Tp="[^"+hl.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",ul),wp=/(WCOD+)?/.source.replace("WCOD",Tp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),Cp=new RegExp("^"+Ep+wp+Ap+Rp+"$"),Pp=["material","materials","bones","map"];class Ip{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){const t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Pp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Ip;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function bh(r,e,t,n){const i=Lp(n);switch(t){case bu:return r*e;case Hc:return r*e/i.components*i.byteLength;case Vc:return r*e/i.components*i.byteLength;case Eu:return r*e*2/i.components*i.byteLength;case Gc:return r*e*2/i.components*i.byteLength;case Tu:return r*e*3/i.components*i.byteLength;case nn:return r*e*4/i.components*i.byteLength;case Wc:return r*e*4/i.components*i.byteLength;case co:case lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xa:case qa:return Math.max(r,16)*Math.max(e,8)/4;case Wa:case ja:return Math.max(r,8)*Math.max(e,8)/2;case Ya:case Ka:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case uc:case fc:case dc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case gc:case _c:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(r){switch(r){case Fn:case xu:return{byteLength:1,components:1};case sr:case yu:case Es:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case Ui:case Bc:case wn:return{byteLength:4,components:1};case Mu:case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);function rf(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Dp(r){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,t1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,o1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Hp,batching_pars_vertex:Vp,batching_vertex:Gp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:jp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:cm,emissivemap_pars_fragment:lm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:wm,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:vm,fog_fragment:xm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:Vm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:jm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Km,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:cg,premultiplied_alpha_fragment:lg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:wg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:kg,depth_frag:zg,distanceRGBA_vert:Hg,distanceRGBA_frag:Vg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:jg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Kg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:$g,meshnormal_vert:Qg,meshnormal_frag:e1,meshphong_vert:t1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:o1,points_vert:a1,points_frag:c1,shadow_vert:l1,shadow_frag:h1,sprite_vert:u1,sprite_frag:f1},Ee={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Nn={basic:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ht([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ht([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ht([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ht([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ht([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ht([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ht([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ht([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Ht([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Ht([Ee.lights,Ee.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:Ht([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const io={r:0,b:0,g:0},Si=new gn,d1=new je;function p1(r,e,t,n,i,s,o){const a=new Oe(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const A=p(M);A===null?m(a,c):A&&A.isColor&&(m(A,1),_=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,_){const A=p(_);A&&(A.isCubeTexture||A.mapping===Io)?(h===void 0&&(h=new ot(new ei(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:vs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(_.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Si)),h.material.toneMapped=et.getTransfer(A.colorSpace)!==ct,(u!==A||f!==A.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ot(new An(2,2),new _n({name:"BackgroundMaterial",uniforms:vs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(A.colorSpace)!==ct,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(io,Du(r)),n.buffers.color.setClear(io.r,io.g,io.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:v,addToRenderList:g,dispose:T}}function m1(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,w,b,S,N){let H=!1;const z=u(S,b,w);s!==z&&(s=z,l(s.object)),H=d(y,S,b,N),H&&p(y,S,b,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(y,w,b,S),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return r.createVertexArray()}function l(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,w,b){const S=b.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let H=N[w.id];H===void 0&&(H={},N[w.id]=H);let z=H[S];return z===void 0&&(z=f(c()),H[S]=z),z}function f(y){const w=[],b=[],S=[];for(let N=0;N<t;N++)w[N]=0,b[N]=0,S[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:S,object:y,attributes:{},index:null}}function d(y,w,b,S){const N=s.attributes,H=w.attributes;let z=0;const $=b.getAttributes();for(const V in $)if($[V].location>=0){const B=N[V];let D=H[V];if(D===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(D=y.instanceColor)),B===void 0||B.attribute!==D||D&&B.data!==D.data)return!0;z++}return s.attributesNum!==z||s.index!==S}function p(y,w,b,S){const N={},H=w.attributes;let z=0;const $=b.getAttributes();for(const V in $)if($[V].location>=0){let B=H[V];B===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(B=y.instanceColor));const D={};D.attribute=B,B&&B.data&&(D.data=B.data),N[V]=D,z++}s.attributes=N,s.attributesNum=z,s.index=S}function v(){const y=s.newAttributes;for(let w=0,b=y.length;w<b;w++)y[w]=0}function g(y){m(y,0)}function m(y,w){const b=s.newAttributes,S=s.enabledAttributes,N=s.attributeDivisors;b[y]=1,S[y]===0&&(r.enableVertexAttribArray(y),S[y]=1),N[y]!==w&&(r.vertexAttribDivisor(y,w),N[y]=w)}function T(){const y=s.newAttributes,w=s.enabledAttributes;for(let b=0,S=w.length;b<S;b++)w[b]!==y[b]&&(r.disableVertexAttribArray(b),w[b]=0)}function M(y,w,b,S,N,H,z){z===!0?r.vertexAttribIPointer(y,w,b,N,H):r.vertexAttribPointer(y,w,b,S,N,H)}function _(y,w,b,S){v();const N=S.attributes,H=b.getAttributes(),z=w.defaultAttributeValues;for(const $ in H){const V=H[$];if(V.location>=0){let Q=N[$];if(Q===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const B=Q.normalized,D=Q.itemSize,j=e.get(Q);if(j===void 0)continue;const ce=j.buffer,_e=j.type,le=j.bytesPerElement,R=_e===r.INT||_e===r.UNSIGNED_INT||Q.gpuType===Bc;if(Q.isInterleavedBufferAttribute){const U=Q.data,Y=U.stride,W=Q.offset;if(U.isInstancedInterleavedBuffer){for(let G=0;G<V.locationSize;G++)m(V.location+G,U.meshPerAttribute);y.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let G=0;G<V.locationSize;G++)g(V.location+G);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let G=0;G<V.locationSize;G++)M(V.location+G,D/V.locationSize,_e,B,Y*le,(W+D/V.locationSize*G)*le,R)}else{if(Q.isInstancedBufferAttribute){for(let U=0;U<V.locationSize;U++)m(V.location+U,Q.meshPerAttribute);y.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let U=0;U<V.locationSize;U++)g(V.location+U);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let U=0;U<V.locationSize;U++)M(V.location+U,D/V.locationSize,_e,B,D*le,D/V.locationSize*U*le,R)}}else if(z!==void 0){const B=z[$];if(B!==void 0)switch(B.length){case 2:r.vertexAttrib2fv(V.location,B);break;case 3:r.vertexAttrib3fv(V.location,B);break;case 4:r.vertexAttrib4fv(V.location,B);break;default:r.vertexAttrib1fv(V.location,B)}}}}T()}function A(){I();for(const y in n){const w=n[y];for(const b in w){const S=w[b];for(const N in S)h(S[N].object),delete S[N];delete w[b]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const b in w){const S=w[b];for(const N in S)h(S[N].object),delete S[N];delete w[b]}delete n[y.id]}function P(y){for(const w in n){const b=n[w];if(b[y.id]===void 0)continue;const S=b[y.id];for(const N in S)h(S[N].object),delete S[N];delete b[y.id]}}function I(){x(),o=!0,s!==i&&(s=i,l(s.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function g1(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==nn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Fn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wn&&!I)}function c(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function v1(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Ai,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):l();else{const T=s?0:n,M=T*4;let _=m.clippingState||null;c.value=_,_=h(p,f,M,d);for(let A=0;A!==M;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=d;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function x1(r){let e=new WeakMap;function t(o,a){return a===go?o.mapping=ms:a===Ga&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===go||a===Ga)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new d0(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ls=4,Th=[.125,.215,.35,.446,.526,.582],Pi=20,va=new Uo,Eh=new Oe;let xa=null,ya=0,Ma=0,Sa=!1;const Ri=(1+Math.sqrt(5))/2,rs=1/Ri,wh=[new k(-Ri,rs,0),new k(Ri,rs,0),new k(-rs,0,Ri),new k(rs,0,Ri),new k(0,Ri,-rs),new k(0,Ri,rs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],y1=new k;class Rc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=y1}=s;xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xa,ya,Ma),this._renderer.xr.enabled=Sa,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Es,format:nn,colorSpace:Wt,depthBuffer:!1},i=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(s)),this._blurMaterial=S1(s,e,t)}return i}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,n,i,s){const c=new At(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Eh),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Ft({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new ot(new ei,v);let m=!1;const T=e.background;T?T.isColor&&(v.color.copy(T),e.background=null,m=!0):(v.color.copy(Eh),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const A=this._cubeSize;so(i,_*A,M>2?A:0,A,A),u.setRenderTarget(i),m&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ms||e.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;so(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,va)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wh[(i-s-1)%wh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ot(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):Pi;g>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);const m=[];let T=0;for(let P=0;P<Pi;++P){const I=P/v,x=Math.exp(-I*I/2);m.push(x),P===0?T+=x:P<g&&(T+=2*x)}for(let P=0;P<m.length;P++)m[P]=m[P]/T;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const _=this._sizeLods[i],A=3*_*(i>M-ls?i-M+ls:0),E=4*(this._cubeSize-_);so(t,A,E,3*_,2*_),c.setRenderTarget(t),c.render(u,va)}}function M1(r){const e=[],t=[],n=[];let i=r;const s=r-ls+1+Th.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-ls?c=Th[o-r+ls-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,T=new Float32Array(v*p*d),M=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let E=0;E<d;E++){const P=E%3*2/3-1,I=E>2?0:-1,x=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];T.set(x,v*p*E),M.set(f,g*p*E);const y=[E,E,E,E,E,E];_.set(y,m*p*E)}const A=new dt;A.setAttribute("position",new Lt(T,v)),A.setAttribute("uv",new Lt(M,g)),A.setAttribute("faceIndex",new Lt(_,m)),e.push(A),i>ls&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(r,e,t){const n=new mi(r,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function S1(r,e,t){const n=new Float32Array(Pi),i=new k(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Rh(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ch(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function b1(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===go||c===Ga,h=c===ms||c===gs;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Rc(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Rc(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function T1(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function E1(r,e,t,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const T=d.array;v=d.version;for(let M=0,_=T.length;M<_;M+=3){const A=T[M+0],E=T[M+1],P=T[M+2];f.push(A,E,E,P,P,A)}}else if(p!==void 0){const T=p.array;v=p.version;for(let M=0,_=T.length/3-1;M<_;M+=3){const A=M+0,E=M+1,P=M+2;f.push(A,E,E,P,P,A)}}else return;const g=new(Ru(f)?Lu:Yc)(f,1);g.version=v;const m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function w1(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let T=0;T<p;T++)m+=d[T]*v[T];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A1(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R1(r,e,t){const n=new WeakMap,i=new nt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let x=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const E=new Float32Array(_*A*4*u),P=new Cu(E,_,A,u);P.type=wn,P.needsUpdate=!0;const I=M*4;for(let y=0;y<u;y++){const w=g[y],b=m[y],S=T[y],N=_*A*4*y;for(let H=0;H<w.count;H++){const z=H*I;d===!0&&(i.fromBufferAttribute(w,H),E[N+z+0]=i.x,E[N+z+1]=i.y,E[N+z+2]=i.z,E[N+z+3]=0),p===!0&&(i.fromBufferAttribute(b,H),E[N+z+4]=i.x,E[N+z+5]=i.y,E[N+z+6]=i.z,E[N+z+7]=0),v===!0&&(i.fromBufferAttribute(S,H),E[N+z+8]=i.x,E[N+z+9]=i.y,E[N+z+10]=i.z,E[N+z+11]=S.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new ge(_,A)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function C1(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const of=new bt,Ph=new Hu(1,1),af=new Cu,cf=new qd,lf=new Uu,Ih=[],Lh=[],Dh=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function Is(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Ih[i];if(s===void 0&&(s=new Float32Array(i),Ih[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Et(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fo(r,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function P1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function I1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2fv(this.addr,e),Et(t,e)}}function L1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;r.uniform3fv(this.addr,e),Et(t,e)}}function D1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4fv(this.addr,e),Et(t,e)}}function N1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Uh.set(n),r.uniformMatrix2fv(this.addr,!1,Uh),Et(t,n)}}function U1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Nh.set(n),r.uniformMatrix3fv(this.addr,!1,Nh),Et(t,n)}}function F1(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Dh.set(n),r.uniformMatrix4fv(this.addr,!1,Dh),Et(t,n)}}function O1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function B1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2iv(this.addr,e),Et(t,e)}}function k1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3iv(this.addr,e),Et(t,e)}}function z1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4iv(this.addr,e),Et(t,e)}}function H1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function V1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2uiv(this.addr,e),Et(t,e)}}function G1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3uiv(this.addr,e),Et(t,e)}}function W1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4uiv(this.addr,e),Et(t,e)}}function X1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ph.compareFunction=Au,s=Ph):s=of,t.setTexture2D(e||s,i)}function j1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cf,i)}function q1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||lf,i)}function Y1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||af,i)}function K1(r){switch(r){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return H1;case 36294:return V1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function Z1(r,e){r.uniform1fv(this.addr,e)}function J1(r,e){const t=Is(e,this.size,2);r.uniform2fv(this.addr,t)}function $1(r,e){const t=Is(e,this.size,3);r.uniform3fv(this.addr,t)}function Q1(r,e){const t=Is(e,this.size,4);r.uniform4fv(this.addr,t)}function e_(r,e){const t=Is(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function t_(r,e){const t=Is(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function n_(r,e){const t=Is(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function i_(r,e){r.uniform1iv(this.addr,e)}function s_(r,e){r.uniform2iv(this.addr,e)}function r_(r,e){r.uniform3iv(this.addr,e)}function o_(r,e){r.uniform4iv(this.addr,e)}function a_(r,e){r.uniform1uiv(this.addr,e)}function c_(r,e){r.uniform2uiv(this.addr,e)}function l_(r,e){r.uniform3uiv(this.addr,e)}function h_(r,e){r.uniform4uiv(this.addr,e)}function u_(r,e,t){const n=this.cache,i=e.length,s=Fo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||of,s[o])}function f_(r,e,t){const n=this.cache,i=e.length,s=Fo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||cf,s[o])}function d_(r,e,t){const n=this.cache,i=e.length,s=Fo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||lf,s[o])}function p_(r,e,t){const n=this.cache,i=e.length,s=Fo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||af,s[o])}function m_(r){switch(r){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return Q1;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}class g_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}}class v_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function Fh(r,e){r.seq.push(e),r.map[e.id]=e}function x_(r,e,t){const n=r.name,i=n.length;for(ba.lastIndex=0;;){const s=ba.exec(n),o=ba.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fh(t,l===void 0?new g_(a,r,e):new __(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new v_(a),Fh(t,u)),t=u}}}class fo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);x_(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Oh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const y_=37297;let M_=0;function S_(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bh=new Ze;function b_(r){et._getMatrix(Bh,et.workingColorSpace,r);const e=`mat3( ${Bh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(r)){case vo:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function kh(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+S_(r.getShaderSource(e),a)}else return s}function T_(r,e){const t=b_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E_(r,e){let t;switch(e){case id:t="Linear";break;case sd:t="Reinhard";break;case rd:t="Cineon";break;case gu:t="ACESFilmic";break;case ad:t="AgX";break;case cd:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ro=new k;function w_(){et.getLuminanceCoefficients(ro);const r=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function R_(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ks(r){return r!==""}function zh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(r){return r.replace(P_,L_)}const I_=new Map;function L_(r,e){let t=Ke[e];if(t===void 0){const n=I_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cc(t)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(r){return r.replace(D_,N_)}function N_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Gh(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function U_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function F_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O_(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function B_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case td:e="ENVMAP_BLENDING_MIX";break;case nd:e="ENVMAP_BLENDING_ADD";break}return e}function k_(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=U_(t),l=F_(t),h=O_(t),u=B_(t),f=k_(t),d=A_(t),p=R_(s),v=i.createProgram();let g,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ks).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ks).join(`
`),m.length>0&&(m+=`
`)):(g=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==pi?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Cc(o),o=zh(o,t),o=Hh(o,t),a=Cc(a),a=zh(a,t),a=Hh(a,t),o=Vh(o),a=Vh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=T+g+o,_=T+m+a,A=Oh(i,i.VERTEX_SHADER,M),E=Oh(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,E),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function P(w){if(r.debug.checkShaderErrors){const b=i.getProgramInfoLog(v)||"",S=i.getShaderInfoLog(A)||"",N=i.getShaderInfoLog(E)||"",H=b.trim(),z=S.trim(),$=N.trim();let V=!0,Q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,A,E);else{const B=kh(i,A,"vertex"),D=kh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+B+`
`+D)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||$==="")&&(Q=!1);Q&&(w.diagnostics={runnable:V,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:$,prefix:m}})}i.deleteShader(A),i.deleteShader(E),I=new fo(i,v),x=C_(i,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,y_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let H_=0;class V_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new G_(e),t.set(e,n)),n}}class G_{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}}function W_(r,e,t,n,i,s,o){const a=new Pu,c=new V_,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,w,b,S){const N=b.fog,H=S.geometry,z=x.isMeshStandardMaterial?b.environment:null,$=(x.isMeshStandardMaterial?t:e).get(x.envMap||z),V=$&&$.mapping===Io?$.image.height:null,Q=p[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const B=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,D=B!==void 0?B.length:0;let j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let ce,_e,le,R;if(Q){const it=Nn[Q];ce=it.vertexShader,_e=it.fragmentShader}else ce=x.vertexShader,_e=x.fragmentShader,c.update(x),le=c.getVertexShaderID(x),R=c.getFragmentShaderID(x);const U=r.getRenderTarget(),Y=r.state.buffers.depth.getReversed(),W=S.isInstancedMesh===!0,G=S.isBatchedMesh===!0,se=!!x.map,Re=!!x.matcap,F=!!$,K=!!x.aoMap,ee=!!x.lightMap,te=!!x.bumpMap,ne=!!x.normalMap,de=!!x.displacementMap,fe=!!x.emissiveMap,xe=!!x.metalnessMap,Ve=!!x.roughnessMap,ze=x.anisotropy>0,O=x.clearcoat>0,C=x.dispersion>0,J=x.iridescence>0,oe=x.sheen>0,ue=x.transmission>0,ae=ze&&!!x.anisotropyMap,Pe=O&&!!x.clearcoatMap,Se=O&&!!x.clearcoatNormalMap,Le=O&&!!x.clearcoatRoughnessMap,Ie=J&&!!x.iridescenceMap,pe=J&&!!x.iridescenceThicknessMap,Te=oe&&!!x.sheenColorMap,Ge=oe&&!!x.sheenRoughnessMap,Fe=!!x.specularMap,we=!!x.specularColorMap,Ye=!!x.specularIntensityMap,X=ue&&!!x.transmissionMap,Me=ue&&!!x.thicknessMap,be=!!x.gradientMap,De=!!x.alphaMap,ve=x.alphaTest>0,he=!!x.alphaHash,Ue=!!x.extensions;let qe=pi;x.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(qe=r.toneMapping);const ht={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:_e,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:R,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:G,batchingColor:G&&S._colorsTexture!==null,instancing:W,instancingColor:W&&S.instanceColor!==null,instancingMorph:W&&S.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:U===null?r.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Wt,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:Re,envMap:F,envMapMode:F&&$.mapping,envMapCubeUVHeight:V,aoMap:K,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:f&&de,emissiveMap:fe,normalMapObjectSpace:ne&&x.normalMapType===md,normalMapTangentSpace:ne&&x.normalMapType===Xc,metalnessMap:xe,roughnessMap:Ve,anisotropy:ze,anisotropyMap:ae,clearcoat:O,clearcoatMap:Pe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Le,dispersion:C,iridescence:J,iridescenceMap:Ie,iridescenceThicknessMap:pe,sheen:oe,sheenColorMap:Te,sheenRoughnessMap:Ge,specularMap:Fe,specularColorMap:we,specularIntensityMap:Ye,transmission:ue,transmissionMap:X,thicknessMap:Me,gradientMap:be,opaque:x.transparent===!1&&x.blending===hs&&x.alphaToCoverage===!1,alphaMap:De,alphaTest:ve,alphaHash:he,combine:x.combine,mapUv:se&&v(x.map.channel),aoMapUv:K&&v(x.aoMap.channel),lightMapUv:ee&&v(x.lightMap.channel),bumpMapUv:te&&v(x.bumpMap.channel),normalMapUv:ne&&v(x.normalMap.channel),displacementMapUv:de&&v(x.displacementMap.channel),emissiveMapUv:fe&&v(x.emissiveMap.channel),metalnessMapUv:xe&&v(x.metalnessMap.channel),roughnessMapUv:Ve&&v(x.roughnessMap.channel),anisotropyMapUv:ae&&v(x.anisotropyMap.channel),clearcoatMapUv:Pe&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(x.sheenRoughnessMap.channel),specularMapUv:Fe&&v(x.specularMap.channel),specularColorMapUv:we&&v(x.specularColorMap.channel),specularIntensityMapUv:Ye&&v(x.specularIntensityMap.channel),transmissionMapUv:X&&v(x.transmissionMap.channel),thicknessMapUv:Me&&v(x.thicknessMap.channel),alphaMapUv:De&&v(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ne||ze),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!H.attributes.uv&&(se||De),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:S.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:j,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:qe,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vt,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ue&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&x.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function m(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)y.push(w),y.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(T(y,x),M(y,x),y.push(r.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function T(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){const y=p[x.type];let w;if(y){const b=Nn[y];w=l0.clone(b.uniforms)}else w=x.uniforms;return w}function A(x,y){let w;for(let b=0,S=h.length;b<S;b++){const N=h[b];if(N.cacheKey===y){w=N,++w.usedTimes;break}}return w===void 0&&(w=new z_(r,y,x,s),h.push(w)),w}function E(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function P(x){c.remove(x)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:I}}function X_(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function j_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xh(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,g){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),e++,m}function a(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(u,f,d,p,v,g){const m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||j_),n.length>1&&n.sort(f||Wh),i.length>1&&i.sort(f||Wh)}function h(){for(let u=e,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function q_(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Xh,r.set(n,[o])):i>=s.length?(o=new Xh,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Y_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function K_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Z_=0;function J_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $_(r){const e=new Y_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const i=new k,s=new je,o=new je;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,T=0,M=0,_=0,A=0,E=0,P=0;l.sort(J_);for(let x=0,y=l.length;x<y;x++){const w=l[x],b=w.color,S=w.intensity,N=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=b.r*S,u+=b.g*S,f+=b.b*S;else if(w.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(w.sh.coefficients[z],S);P++}else if(w.isDirectionalLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const $=w.shadow,V=t.get(w);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=w.shadow.matrix,T++}n.directional[d]=z,d++}else if(w.isSpotLight){const z=e.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(b).multiplyScalar(S),z.distance=N,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,n.spot[v]=z;const $=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,$.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[v]=$.matrix,w.castShadow){const V=t.get(w);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=H,_++}v++}else if(w.isRectAreaLight){const z=e.get(w);z.color.copy(b).multiplyScalar(S),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=z,g++}else if(w.isPointLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const $=w.shadow,V=t.get(w);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=w.shadow.matrix,M++}n.point[p]=z,p++}else if(w.isHemisphereLight){const z=e.get(w);z.skyColor.copy(w.color).multiplyScalar(S),z.groundColor.copy(w.groundColor).multiplyScalar(S),n.hemi[m]=z,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,I.directionalLength=d,I.pointLength=p,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=P,n.version=Z_++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,T=l.length;m<T;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function jh(r){const e=new $_(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Q_(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new jh(r),e.set(i,[a])):s>=o.length?(a=new jh(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`;function nv(r,e,t){let n=new Jc;const i=new ge,s=new ge,o=new nt,a=new tp({depthPacking:pd}),c=new np,l={},h=t.maxTextureSize,u={[Qn]:Kt,[Kt]:Qn,[Vt]:Vt},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new dt;p.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ot(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let m=this.type;this.render=function(E,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const x=r.getRenderTarget(),y=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),b=r.state;b.setBlending(di),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const S=m!==Yn&&this.type===Yn,N=m===Yn&&this.type!==Yn;for(let H=0,z=E.length;H<z;H++){const $=E[H],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const Q=V.getFrameExtents();if(i.multiply(Q),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,V.mapSize.y=s.y)),V.map===null||S===!0||N===!0){const D=this.type!==Yn?{minFilter:Gt,magFilter:Gt}:{};V.map!==null&&V.map.dispose(),V.map=new mi(i.x,i.y,D),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const B=V.getViewportCount();for(let D=0;D<B;D++){const j=V.getViewport(D);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),b.viewport(o),V.updateMatrices($,D),n=V.getFrustum(),_(P,I,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Yn&&T(V,I),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(x,y,w)};function T(E,P){const I=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(P,null,I,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(P,null,I,d,v,null)}function M(E,P,I,x){let y=null;const w=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)y=w;else if(y=I.isPointLight===!0?c:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const b=y.uuid,S=P.uuid;let N=l[b];N===void 0&&(N={},l[b]=N);let H=N[S];H===void 0&&(H=y.clone(),N[S]=H,P.addEventListener("dispose",A)),y=H}if(y.visible=P.visible,y.wireframe=P.wireframe,x===Yn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const b=r.properties.get(y);b.light=I}return y}function _(E,P,I,x,y){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const S=e.update(E),N=E.material;if(Array.isArray(N)){const H=S.groups;for(let z=0,$=H.length;z<$;z++){const V=H[z],Q=N[V.materialIndex];if(Q&&Q.visible){const B=M(E,Q,x,y);E.onBeforeShadow(r,E,P,I,S,B,V),r.renderBufferDirect(I,null,S,B,E,V),E.onAfterShadow(r,E,P,I,S,B,V)}}}else if(N.visible){const H=M(E,N,x,y);E.onBeforeShadow(r,E,P,I,S,H,null),r.renderBufferDirect(I,null,S,H,E,null),E.onAfterShadow(r,E,P,I,S,H,null)}}const b=E.children;for(let S=0,N=b.length;S<N;S++)_(b[S],P,I,x,y)}function A(E){E.target.removeEventListener("dispose",A);for(const I in l){const x=l[I],y=E.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const iv={[Fa]:Oa,[Ba]:Ha,[ka]:Va,[ps]:za,[Oa]:Fa,[Ha]:Ba,[Va]:ka,[za]:ps};function sv(r,e){function t(){let X=!1;const Me=new nt;let be=null;const De=new nt(0,0,0,0);return{setMask:function(ve){be!==ve&&!X&&(r.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){X=ve},setClear:function(ve,he,Ue,qe,ht){ht===!0&&(ve*=qe,he*=qe,Ue*=qe),Me.set(ve,he,Ue,qe),De.equals(Me)===!1&&(r.clearColor(ve,he,Ue,qe),De.copy(Me))},reset:function(){X=!1,be=null,De.set(-1,0,0,0)}}}function n(){let X=!1,Me=!1,be=null,De=null,ve=null;return{setReversed:function(he){if(Me!==he){const Ue=e.get("EXT_clip_control");he?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Me=he;const qe=ve;ve=null,this.setClear(qe)}},getReversed:function(){return Me},setTest:function(he){he?U(r.DEPTH_TEST):Y(r.DEPTH_TEST)},setMask:function(he){be!==he&&!X&&(r.depthMask(he),be=he)},setFunc:function(he){if(Me&&(he=iv[he]),De!==he){switch(he){case Fa:r.depthFunc(r.NEVER);break;case Oa:r.depthFunc(r.ALWAYS);break;case Ba:r.depthFunc(r.LESS);break;case ps:r.depthFunc(r.LEQUAL);break;case ka:r.depthFunc(r.EQUAL);break;case za:r.depthFunc(r.GEQUAL);break;case Ha:r.depthFunc(r.GREATER);break;case Va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}De=he}},setLocked:function(he){X=he},setClear:function(he){ve!==he&&(Me&&(he=1-he),r.clearDepth(he),ve=he)},reset:function(){X=!1,be=null,De=null,ve=null,Me=!1}}}function i(){let X=!1,Me=null,be=null,De=null,ve=null,he=null,Ue=null,qe=null,ht=null;return{setTest:function(it){X||(it?U(r.STENCIL_TEST):Y(r.STENCIL_TEST))},setMask:function(it){Me!==it&&!X&&(r.stencilMask(it),Me=it)},setFunc:function(it,zn,Pn){(be!==it||De!==zn||ve!==Pn)&&(r.stencilFunc(it,zn,Pn),be=it,De=zn,ve=Pn)},setOp:function(it,zn,Pn){(he!==it||Ue!==zn||qe!==Pn)&&(r.stencilOp(it,zn,Pn),he=it,Ue=zn,qe=Pn)},setLocked:function(it){X=it},setClear:function(it){ht!==it&&(r.clearStencil(it),ht=it)},reset:function(){X=!1,Me=null,be=null,De=null,ve=null,he=null,Ue=null,qe=null,ht=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,T=null,M=null,_=null,A=null,E=null,P=new Oe(0,0,0),I=0,x=!1,y=null,w=null,b=null,S=null,N=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=$>=2);let Q=null,B={};const D=r.getParameter(r.SCISSOR_BOX),j=r.getParameter(r.VIEWPORT),ce=new nt().fromArray(D),_e=new nt().fromArray(j);function le(X,Me,be,De){const ve=new Uint8Array(4),he=r.createTexture();r.bindTexture(X,he),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ue=0;Ue<be;Ue++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Me,0,r.RGBA,1,1,De,0,r.RGBA,r.UNSIGNED_BYTE,ve):r.texImage2D(Me+Ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ve);return he}const R={};R[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),R[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),R[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(r.DEPTH_TEST),o.setFunc(ps),te(!1),ne(Tl),U(r.CULL_FACE),K(di);function U(X){h[X]!==!0&&(r.enable(X),h[X]=!0)}function Y(X){h[X]!==!1&&(r.disable(X),h[X]=!1)}function W(X,Me){return u[X]!==Me?(r.bindFramebuffer(X,Me),u[X]=Me,X===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Me),X===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Me),!0):!1}function G(X,Me){let be=d,De=!1;if(X){be=f.get(Me),be===void 0&&(be=[],f.set(Me,be));const ve=X.textures;if(be.length!==ve.length||be[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Ue=ve.length;he<Ue;he++)be[he]=r.COLOR_ATTACHMENT0+he;be.length=ve.length,De=!0}}else be[0]!==r.BACK&&(be[0]=r.BACK,De=!0);De&&r.drawBuffers(be)}function se(X){return p!==X?(r.useProgram(X),p=X,!0):!1}const Re={[Ci]:r.FUNC_ADD,[Bf]:r.FUNC_SUBTRACT,[kf]:r.FUNC_REVERSE_SUBTRACT};Re[zf]=r.MIN,Re[Hf]=r.MAX;const F={[Vf]:r.ZERO,[Gf]:r.ONE,[Wf]:r.SRC_COLOR,[Na]:r.SRC_ALPHA,[Zf]:r.SRC_ALPHA_SATURATE,[Yf]:r.DST_COLOR,[jf]:r.DST_ALPHA,[Xf]:r.ONE_MINUS_SRC_COLOR,[Ua]:r.ONE_MINUS_SRC_ALPHA,[Kf]:r.ONE_MINUS_DST_COLOR,[qf]:r.ONE_MINUS_DST_ALPHA,[Jf]:r.CONSTANT_COLOR,[$f]:r.ONE_MINUS_CONSTANT_COLOR,[Qf]:r.CONSTANT_ALPHA,[ed]:r.ONE_MINUS_CONSTANT_ALPHA};function K(X,Me,be,De,ve,he,Ue,qe,ht,it){if(X===di){v===!0&&(Y(r.BLEND),v=!1);return}if(v===!1&&(U(r.BLEND),v=!0),X!==Of){if(X!==g||it!==x){if((m!==Ci||_!==Ci)&&(r.blendEquation(r.FUNC_ADD),m=Ci,_=Ci),it)switch(X){case hs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ni:r.blendFunc(r.ONE,r.ONE);break;case El:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ni:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}T=null,M=null,A=null,E=null,P.set(0,0,0),I=0,g=X,x=it}return}ve=ve||Me,he=he||be,Ue=Ue||De,(Me!==m||ve!==_)&&(r.blendEquationSeparate(Re[Me],Re[ve]),m=Me,_=ve),(be!==T||De!==M||he!==A||Ue!==E)&&(r.blendFuncSeparate(F[be],F[De],F[he],F[Ue]),T=be,M=De,A=he,E=Ue),(qe.equals(P)===!1||ht!==I)&&(r.blendColor(qe.r,qe.g,qe.b,ht),P.copy(qe),I=ht),g=X,x=!1}function ee(X,Me){X.side===Vt?Y(r.CULL_FACE):U(r.CULL_FACE);let be=X.side===Kt;Me&&(be=!be),te(be),X.blending===hs&&X.transparent===!1?K(di):K(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const De=X.stencilWrite;a.setTest(De),De&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),fe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?U(r.SAMPLE_ALPHA_TO_COVERAGE):Y(r.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){y!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),y=X)}function ne(X){X!==Nf?(U(r.CULL_FACE),X!==w&&(X===Tl?r.cullFace(r.BACK):X===Uf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Y(r.CULL_FACE),w=X}function de(X){X!==b&&(z&&r.lineWidth(X),b=X)}function fe(X,Me,be){X?(U(r.POLYGON_OFFSET_FILL),(S!==Me||N!==be)&&(r.polygonOffset(Me,be),S=Me,N=be)):Y(r.POLYGON_OFFSET_FILL)}function xe(X){X?U(r.SCISSOR_TEST):Y(r.SCISSOR_TEST)}function Ve(X){X===void 0&&(X=r.TEXTURE0+H-1),Q!==X&&(r.activeTexture(X),Q=X)}function ze(X,Me,be){be===void 0&&(Q===null?be=r.TEXTURE0+H-1:be=Q);let De=B[be];De===void 0&&(De={type:void 0,texture:void 0},B[be]=De),(De.type!==X||De.texture!==Me)&&(Q!==be&&(r.activeTexture(be),Q=be),r.bindTexture(X,Me||R[X]),De.type=X,De.texture=Me)}function O(){const X=B[Q];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function C(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(X){ce.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ce.copy(X))}function Ge(X){_e.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),_e.copy(X))}function Fe(X,Me){let be=l.get(Me);be===void 0&&(be=new WeakMap,l.set(Me,be));let De=be.get(X);De===void 0&&(De=r.getUniformBlockIndex(Me,X.name),be.set(X,De))}function we(X,Me){const De=l.get(Me).get(X);c.get(Me)!==De&&(r.uniformBlockBinding(Me,De,X.__bindingPointIndex),c.set(Me,De))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,B={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,T=null,M=null,_=null,A=null,E=null,P=new Oe(0,0,0),I=0,x=!1,y=null,w=null,b=null,S=null,N=null,ce.set(0,0,r.canvas.width,r.canvas.height),_e.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:U,disable:Y,bindFramebuffer:W,drawBuffers:G,useProgram:se,setBlending:K,setMaterial:ee,setFlipSided:te,setCullFace:ne,setLineWidth:de,setPolygonOffset:fe,setScissorTest:xe,activeTexture:Ve,bindTexture:ze,unbindTexture:O,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:Ie,texImage3D:pe,updateUBOMapping:Fe,uniformBlockBinding:we,texStorage2D:Se,texStorage3D:Le,texSubImage2D:oe,texSubImage3D:ue,compressedTexSubImage2D:ae,compressedTexSubImage3D:Pe,scissor:Te,viewport:Ge,reset:Ye}}function rv(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,C){return d?new OffscreenCanvas(O,C):hr("canvas")}function v(O,C,J){let oe=1;const ue=ze(O);if((ue.width>J||ue.height>J)&&(oe=J/Math.max(ue.width,ue.height)),oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ae=Math.floor(oe*ue.width),Pe=Math.floor(oe*ue.height);u===void 0&&(u=p(ae,Pe));const Se=C?p(ae,Pe):u;return Se.width=ae,Se.height=Pe,Se.getContext("2d").drawImage(O,0,0,ae,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Pe+")."),Se}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function g(O){return O.generateMipmaps}function m(O){r.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(O,C,J,oe,ue=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ae=C;if(C===r.RED&&(J===r.FLOAT&&(ae=r.R32F),J===r.HALF_FLOAT&&(ae=r.R16F),J===r.UNSIGNED_BYTE&&(ae=r.R8)),C===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(ae=r.R8UI),J===r.UNSIGNED_SHORT&&(ae=r.R16UI),J===r.UNSIGNED_INT&&(ae=r.R32UI),J===r.BYTE&&(ae=r.R8I),J===r.SHORT&&(ae=r.R16I),J===r.INT&&(ae=r.R32I)),C===r.RG&&(J===r.FLOAT&&(ae=r.RG32F),J===r.HALF_FLOAT&&(ae=r.RG16F),J===r.UNSIGNED_BYTE&&(ae=r.RG8)),C===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(ae=r.RG8UI),J===r.UNSIGNED_SHORT&&(ae=r.RG16UI),J===r.UNSIGNED_INT&&(ae=r.RG32UI),J===r.BYTE&&(ae=r.RG8I),J===r.SHORT&&(ae=r.RG16I),J===r.INT&&(ae=r.RG32I)),C===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(ae=r.RGB8UI),J===r.UNSIGNED_SHORT&&(ae=r.RGB16UI),J===r.UNSIGNED_INT&&(ae=r.RGB32UI),J===r.BYTE&&(ae=r.RGB8I),J===r.SHORT&&(ae=r.RGB16I),J===r.INT&&(ae=r.RGB32I)),C===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(ae=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(ae=r.RGBA16UI),J===r.UNSIGNED_INT&&(ae=r.RGBA32UI),J===r.BYTE&&(ae=r.RGBA8I),J===r.SHORT&&(ae=r.RGBA16I),J===r.INT&&(ae=r.RGBA32I)),C===r.RGB&&(J===r.UNSIGNED_INT_5_9_9_9_REV&&(ae=r.RGB9_E5),J===r.UNSIGNED_INT_10F_11F_11F_REV&&(ae=r.R11F_G11F_B10F)),C===r.RGBA){const Pe=ue?vo:et.getTransfer(oe);J===r.FLOAT&&(ae=r.RGBA32F),J===r.HALF_FLOAT&&(ae=r.RGBA16F),J===r.UNSIGNED_BYTE&&(ae=Pe===ct?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(ae=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(ae=r.RGB5_A1)}return(ae===r.R16F||ae===r.R32F||ae===r.RG16F||ae===r.RG32F||ae===r.RGBA16F||ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(O,C){let J;return O?C===null||C===Ui||C===rr?J=r.DEPTH24_STENCIL8:C===wn?J=r.DEPTH32F_STENCIL8:C===sr&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ui||C===rr?J=r.DEPTH_COMPONENT24:C===wn?J=r.DEPTH_COMPONENT32F:C===sr&&(J=r.DEPTH_COMPONENT16),J}function A(O,C){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Gt&&O.minFilter!==It?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function E(O){const C=O.target;C.removeEventListener("dispose",E),I(C),C.isVideoTexture&&h.delete(C)}function P(O){const C=O.target;C.removeEventListener("dispose",P),y(C)}function I(O){const C=n.get(O);if(C.__webglInit===void 0)return;const J=O.source,oe=f.get(J);if(oe){const ue=oe[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&x(O),Object.keys(oe).length===0&&f.delete(J)}n.remove(O)}function x(O){const C=n.get(O);r.deleteTexture(C.__webglTexture);const J=O.source,oe=f.get(J);delete oe[C.__cacheKey],o.memory.textures--}function y(O){const C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let ue=0;ue<C.__webglFramebuffer[oe].length;ue++)r.deleteFramebuffer(C.__webglFramebuffer[oe][ue]);else r.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)r.deleteFramebuffer(C.__webglFramebuffer[oe]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const J=O.textures;for(let oe=0,ue=J.length;oe<ue;oe++){const ae=n.get(J[oe]);ae.__webglTexture&&(r.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(J[oe])}n.remove(O)}let w=0;function b(){w=0}function S(){const O=w;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),w+=1,O}function N(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function H(O,C){const J=n.get(O);if(O.isVideoTexture&&xe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){const oe=O.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(J,O,C);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+C)}function z(O,C){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){R(J,O,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+C)}function $(O,C){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){R(J,O,C);return}t.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+C)}function V(O,C){const J=n.get(O);if(O.version>0&&J.__version!==O.version){U(J,O,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+C)}const Q={[rn]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[_o]:r.MIRRORED_REPEAT},B={[Gt]:r.NEAREST,[vu]:r.NEAREST_MIPMAP_NEAREST,[qs]:r.NEAREST_MIPMAP_LINEAR,[It]:r.LINEAR,[ao]:r.LINEAR_MIPMAP_NEAREST,[En]:r.LINEAR_MIPMAP_LINEAR},D={[gd]:r.NEVER,[Sd]:r.ALWAYS,[_d]:r.LESS,[Au]:r.LEQUAL,[vd]:r.EQUAL,[Md]:r.GEQUAL,[xd]:r.GREATER,[yd]:r.NOTEQUAL};function j(O,C){if(C.type===wn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===It||C.magFilter===ao||C.magFilter===qs||C.magFilter===En||C.minFilter===It||C.minFilter===ao||C.minFilter===qs||C.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Q[C.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Q[C.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Q[C.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,B[C.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,B[C.minFilter]),C.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,D[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Gt||C.minFilter!==qs&&C.minFilter!==En||C.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ce(O,C){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",E));const oe=C.source;let ue=f.get(oe);ue===void 0&&(ue={},f.set(oe,ue));const ae=N(C);if(ae!==O.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[ae].usedTimes++;const Pe=ue[O.__cacheKey];Pe!==void 0&&(ue[O.__cacheKey].usedTimes--,Pe.usedTimes===0&&x(C)),O.__cacheKey=ae,O.__webglTexture=ue[ae].texture}return J}function _e(O,C,J){return Math.floor(Math.floor(O/J)/C)}function le(O,C,J,oe){const ae=O.updateRanges;if(ae.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,J,oe,C.data);else{ae.sort((pe,Te)=>pe.start-Te.start);let Pe=0;for(let pe=1;pe<ae.length;pe++){const Te=ae[Pe],Ge=ae[pe],Fe=Te.start+Te.count,we=_e(Ge.start,C.width,4),Ye=_e(Te.start,C.width,4);Ge.start<=Fe+1&&we===Ye&&_e(Ge.start+Ge.count-1,C.width,4)===we?Te.count=Math.max(Te.count,Ge.start+Ge.count-Te.start):(++Pe,ae[Pe]=Ge)}ae.length=Pe+1;const Se=r.getParameter(r.UNPACK_ROW_LENGTH),Le=r.getParameter(r.UNPACK_SKIP_PIXELS),Ie=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let pe=0,Te=ae.length;pe<Te;pe++){const Ge=ae[pe],Fe=Math.floor(Ge.start/4),we=Math.ceil(Ge.count/4),Ye=Fe%C.width,X=Math.floor(Fe/C.width),Me=we,be=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,X),t.texSubImage2D(r.TEXTURE_2D,0,Ye,X,Me,be,J,oe,C.data)}O.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Se),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ie)}}function R(O,C,J){let oe=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=r.TEXTURE_3D);const ue=ce(O,C),ae=C.source;t.bindTexture(oe,O.__webglTexture,r.TEXTURE0+J);const Pe=n.get(ae);if(ae.version!==Pe.__version||ue===!0){t.activeTexture(r.TEXTURE0+J);const Se=et.getPrimaries(et.workingColorSpace),Le=C.colorSpace===Kn?null:et.getPrimaries(C.colorSpace),Ie=C.colorSpace===Kn||Se===Le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let pe=v(C.image,!1,i.maxTextureSize);pe=Ve(C,pe);const Te=s.convert(C.format,C.colorSpace),Ge=s.convert(C.type);let Fe=M(C.internalFormat,Te,Ge,C.colorSpace,C.isVideoTexture);j(oe,C);let we;const Ye=C.mipmaps,X=C.isVideoTexture!==!0,Me=Pe.__version===void 0||ue===!0,be=ae.dataReady,De=A(C,pe);if(C.isDepthTexture)Fe=_(C.format===ar,C.type),Me&&(X?t.texStorage2D(r.TEXTURE_2D,1,Fe,pe.width,pe.height):t.texImage2D(r.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Te,Ge,null));else if(C.isDataTexture)if(Ye.length>0){X&&Me&&t.texStorage2D(r.TEXTURE_2D,De,Fe,Ye[0].width,Ye[0].height);for(let ve=0,he=Ye.length;ve<he;ve++)we=Ye[ve],X?be&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,we.width,we.height,Te,Ge,we.data):t.texImage2D(r.TEXTURE_2D,ve,Fe,we.width,we.height,0,Te,Ge,we.data);C.generateMipmaps=!1}else X?(Me&&t.texStorage2D(r.TEXTURE_2D,De,Fe,pe.width,pe.height),be&&le(C,pe,Te,Ge)):t.texImage2D(r.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Te,Ge,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){X&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,Fe,Ye[0].width,Ye[0].height,pe.depth);for(let ve=0,he=Ye.length;ve<he;ve++)if(we=Ye[ve],C.format!==nn)if(Te!==null)if(X){if(be)if(C.layerUpdates.size>0){const Ue=bh(we.width,we.height,C.format,C.type);for(const qe of C.layerUpdates){const ht=we.data.subarray(qe*Ue/we.data.BYTES_PER_ELEMENT,(qe+1)*Ue/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,qe,we.width,we.height,1,Te,ht)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,pe.depth,Te,we.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,Fe,we.width,we.height,pe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,pe.depth,Te,Ge,we.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,Fe,we.width,we.height,pe.depth,0,Te,Ge,we.data)}else{X&&Me&&t.texStorage2D(r.TEXTURE_2D,De,Fe,Ye[0].width,Ye[0].height);for(let ve=0,he=Ye.length;ve<he;ve++)we=Ye[ve],C.format!==nn?Te!==null?X?be&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,Fe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?be&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,we.width,we.height,Te,Ge,we.data):t.texImage2D(r.TEXTURE_2D,ve,Fe,we.width,we.height,0,Te,Ge,we.data)}else if(C.isDataArrayTexture)if(X){if(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,Fe,pe.width,pe.height,pe.depth),be)if(C.layerUpdates.size>0){const ve=bh(pe.width,pe.height,C.format,C.type);for(const he of C.layerUpdates){const Ue=pe.data.subarray(he*ve/pe.data.BYTES_PER_ELEMENT,(he+1)*ve/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,he,pe.width,pe.height,1,Te,Ge,Ue)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,Ge,pe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Fe,pe.width,pe.height,pe.depth,0,Te,Ge,pe.data);else if(C.isData3DTexture)X?(Me&&t.texStorage3D(r.TEXTURE_3D,De,Fe,pe.width,pe.height,pe.depth),be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,Ge,pe.data)):t.texImage3D(r.TEXTURE_3D,0,Fe,pe.width,pe.height,pe.depth,0,Te,Ge,pe.data);else if(C.isFramebufferTexture){if(Me)if(X)t.texStorage2D(r.TEXTURE_2D,De,Fe,pe.width,pe.height);else{let ve=pe.width,he=pe.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,Fe,ve,he,0,Te,Ge,null),ve>>=1,he>>=1}}else if(Ye.length>0){if(X&&Me){const ve=ze(Ye[0]);t.texStorage2D(r.TEXTURE_2D,De,Fe,ve.width,ve.height)}for(let ve=0,he=Ye.length;ve<he;ve++)we=Ye[ve],X?be&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Te,Ge,we):t.texImage2D(r.TEXTURE_2D,ve,Fe,Te,Ge,we);C.generateMipmaps=!1}else if(X){if(Me){const ve=ze(pe);t.texStorage2D(r.TEXTURE_2D,De,Fe,ve.width,ve.height)}be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te,Ge,pe)}else t.texImage2D(r.TEXTURE_2D,0,Fe,Te,Ge,pe);g(C)&&m(oe),Pe.__version=ae.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function U(O,C,J){if(C.image.length!==6)return;const oe=ce(O,C),ue=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+J);const ae=n.get(ue);if(ue.version!==ae.__version||oe===!0){t.activeTexture(r.TEXTURE0+J);const Pe=et.getPrimaries(et.workingColorSpace),Se=C.colorSpace===Kn?null:et.getPrimaries(C.colorSpace),Le=C.colorSpace===Kn||Pe===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ie=C.isCompressedTexture||C.image[0].isCompressedTexture,pe=C.image[0]&&C.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!Ie&&!pe?Te[he]=v(C.image[he],!0,i.maxCubemapSize):Te[he]=pe?C.image[he].image:C.image[he],Te[he]=Ve(C,Te[he]);const Ge=Te[0],Fe=s.convert(C.format,C.colorSpace),we=s.convert(C.type),Ye=M(C.internalFormat,Fe,we,C.colorSpace),X=C.isVideoTexture!==!0,Me=ae.__version===void 0||oe===!0,be=ue.dataReady;let De=A(C,Ge);j(r.TEXTURE_CUBE_MAP,C);let ve;if(Ie){X&&Me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,De,Ye,Ge.width,Ge.height);for(let he=0;he<6;he++){ve=Te[he].mipmaps;for(let Ue=0;Ue<ve.length;Ue++){const qe=ve[Ue];C.format!==nn?Fe!==null?X?be&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,0,0,qe.width,qe.height,Fe,qe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,0,0,qe.width,qe.height,Fe,we,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue,Ye,qe.width,qe.height,0,Fe,we,qe.data)}}}else{if(ve=C.mipmaps,X&&Me){ve.length>0&&De++;const he=ze(Te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,De,Ye,he.width,he.height)}for(let he=0;he<6;he++)if(pe){X?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Fe,we,Te[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Te[he].width,Te[he].height,0,Fe,we,Te[he].data);for(let Ue=0;Ue<ve.length;Ue++){const ht=ve[Ue].image[he].image;X?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,0,0,ht.width,ht.height,Fe,we,ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,Ye,ht.width,ht.height,0,Fe,we,ht.data)}}else{X?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Fe,we,Te[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Fe,we,Te[he]);for(let Ue=0;Ue<ve.length;Ue++){const qe=ve[Ue];X?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,0,0,Fe,we,qe.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue+1,Ye,Fe,we,qe.image[he])}}}g(C)&&m(r.TEXTURE_CUBE_MAP),ae.__version=ue.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Y(O,C,J,oe,ue,ae){const Pe=s.convert(J.format,J.colorSpace),Se=s.convert(J.type),Le=M(J.internalFormat,Pe,Se,J.colorSpace),Ie=n.get(C),pe=n.get(J);if(pe.__renderTarget=C,!Ie.__hasExternalTextures){const Te=Math.max(1,C.width>>ae),Ge=Math.max(1,C.height>>ae);ue===r.TEXTURE_3D||ue===r.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Le,Te,Ge,C.depth,0,Pe,Se,null):t.texImage2D(ue,ae,Le,Te,Ge,0,Pe,Se,null)}t.bindFramebuffer(r.FRAMEBUFFER,O),fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,ue,pe.__webglTexture,0,de(C)):(ue===r.TEXTURE_2D||ue>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,ue,pe.__webglTexture,ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(O,C,J){if(r.bindRenderbuffer(r.RENDERBUFFER,O),C.depthBuffer){const oe=C.depthTexture,ue=oe&&oe.isDepthTexture?oe.type:null,ae=_(C.stencilBuffer,ue),Pe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=de(C);fe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,ae,C.width,C.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,ae,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ae,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,O)}else{const oe=C.textures;for(let ue=0;ue<oe.length;ue++){const ae=oe[ue],Pe=s.convert(ae.format,ae.colorSpace),Se=s.convert(ae.type),Le=M(ae.internalFormat,Pe,Se,ae.colorSpace),Ie=de(C);J&&fe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,Le,C.width,C.height):fe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie,Le,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Le,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function G(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(C.depthTexture);oe.__renderTarget=C,(!oe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);const ue=oe.__webglTexture,ae=de(C);if(C.depthTexture.format===or)fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0);else if(C.depthTexture.format===ar)fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function se(O){const C=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const oe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){const ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",ue)};oe.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=oe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const oe=O.texture.mipmaps;oe&&oe.length>0?G(C.__webglFramebuffer[0],O):G(C.__webglFramebuffer,O)}else if(J){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=r.createRenderbuffer(),W(C.__webglDepthbuffer[oe],O,!1);else{const ue=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=C.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,ae)}}else{const oe=O.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),W(C.__webglDepthbuffer,O,!1);else{const ue=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,ae)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(O,C,J){const oe=n.get(O);C!==void 0&&Y(oe.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&se(O)}function F(O){const C=O.texture,J=n.get(O),oe=n.get(C);O.addEventListener("dispose",P);const ue=O.textures,ae=O.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=C.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[Se]=[];for(let Le=0;Le<C.mipmaps.length;Le++)J.__webglFramebuffer[Se][Le]=r.createFramebuffer()}else J.__webglFramebuffer[Se]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Se=0;Se<C.mipmaps.length;Se++)J.__webglFramebuffer[Se]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let Se=0,Le=ue.length;Se<Le;Se++){const Ie=n.get(ue[Se]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=r.createTexture(),o.memory.textures++)}if(O.samples>0&&fe(O)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){const Le=ue[Se];J.__webglColorRenderbuffer[Se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Se]);const Ie=s.convert(Le.format,Le.colorSpace),pe=s.convert(Le.type),Te=M(Le.internalFormat,Ie,pe,Le.colorSpace,O.isXRRenderTarget===!0),Ge=de(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge,Te,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,J.__webglColorRenderbuffer[Se])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),W(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ae){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),j(r.TEXTURE_CUBE_MAP,C);for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)Y(J.__webglFramebuffer[Se][Le],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le);else Y(J.__webglFramebuffer[Se],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let Se=0,Le=ue.length;Se<Le;Se++){const Ie=ue[Se],pe=n.get(Ie);let Te=r.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Te=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),j(Te,Ie),Y(J.__webglFramebuffer,O,Ie,r.COLOR_ATTACHMENT0+Se,Te,0),g(Ie)&&m(Te)}t.unbindTexture()}else{let Se=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Se=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Se,oe.__webglTexture),j(Se,C),C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)Y(J.__webglFramebuffer[Le],O,C,r.COLOR_ATTACHMENT0,Se,Le);else Y(J.__webglFramebuffer,O,C,r.COLOR_ATTACHMENT0,Se,0);g(C)&&m(Se),t.unbindTexture()}O.depthBuffer&&se(O)}function K(O){const C=O.textures;for(let J=0,oe=C.length;J<oe;J++){const ue=C[J];if(g(ue)){const ae=T(O),Pe=n.get(ue).__webglTexture;t.bindTexture(ae,Pe),m(ae),t.unbindTexture()}}}const ee=[],te=[];function ne(O){if(O.samples>0){if(fe(O)===!1){const C=O.textures,J=O.width,oe=O.height;let ue=r.COLOR_BUFFER_BIT;const ae=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=n.get(O),Se=C.length>1;if(Se)for(let Ie=0;Ie<C.length;Ie++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Le=O.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<C.length;Ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=r.STENCIL_BUFFER_BIT)),Se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const pe=n.get(C[Ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,pe,0)}r.blitFramebuffer(0,0,J,oe,0,0,J,oe,ue,r.NEAREST),c===!0&&(ee.length=0,te.length=0,ee.push(r.COLOR_ATTACHMENT0+Ie),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ee.push(ae),te.push(ae),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,te)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Se)for(let Ie=0;Ie<C.length;Ie++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const pe=n.get(C[Ie]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,pe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const C=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function de(O){return Math.min(i.maxSamples,O.samples)}function fe(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(O){const C=o.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function Ve(O,C){const J=O.colorSpace,oe=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Wt&&J!==Kn&&(et.getTransfer(J)===ct?(oe!==nn||ue!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=b,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Re,this.setupRenderTarget=F,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=fe}function ov(r,e){function t(n,i=Kn){let s;const o=et.getTransfer(i);if(n===Fn)return r.UNSIGNED_BYTE;if(n===kc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return r.BYTE;if(n===yu)return r.SHORT;if(n===sr)return r.UNSIGNED_SHORT;if(n===Bc)return r.INT;if(n===Ui)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===Es)return r.HALF_FLOAT;if(n===bu)return r.ALPHA;if(n===Tu)return r.RGB;if(n===nn)return r.RGBA;if(n===or)return r.DEPTH_COMPONENT;if(n===ar)return r.DEPTH_STENCIL;if(n===Hc)return r.RED;if(n===Vc)return r.RED_INTEGER;if(n===Eu)return r.RG;if(n===Gc)return r.RG_INTEGER;if(n===Wc)return r.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===ja||n===qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Ka||n===Za)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ya||n===Ka)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Za)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===$a||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ja)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===uc)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===gc||n===_c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:av,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hv extends ws{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new lv,m={},T=t.getContextAttributes();let M=null,_=null;const A=[],E=[],P=new ge;let I=null;const x=new At;x.viewport=new nt;const y=new At;y.viewport=new nt;const w=[x,y],b=new Sp;let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let U=A[R];return U===void 0&&(U=new oa,A[R]=U),U.getTargetRaySpace()},this.getControllerGrip=function(R){let U=A[R];return U===void 0&&(U=new oa,A[R]=U),U.getGripSpace()},this.getHand=function(R){let U=A[R];return U===void 0&&(U=new oa,A[R]=U),U.getHandSpace()};function H(R){const U=E.indexOf(R.inputSource);if(U===-1)return;const Y=A[U];Y!==void 0&&(Y.update(R.inputSource,R.frame,l||o),Y.dispatchEvent({type:R.type,data:R.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",$);for(let R=0;R<A.length;R++){const U=E[R];U!==null&&(E[R]=null,A[R].disconnect(U))}S=null,N=null,g.reset();for(const R in m)delete m[R];e.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){s=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(R){l=R},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(R){if(i=R,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",$),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,W=null,G=null;T.depth&&(G=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=T.stencil?ar:or,W=T.stencil?rr:Ui);const se={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(se),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new mi(f.textureWidth,f.textureHeight,{format:nn,type:Fn,depthTexture:new Hu(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new mi(d.framebufferWidth,d.framebufferHeight,{format:nn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(R){for(let U=0;U<R.removed.length;U++){const Y=R.removed[U],W=E.indexOf(Y);W>=0&&(E[W]=null,A[W].disconnect(Y))}for(let U=0;U<R.added.length;U++){const Y=R.added[U];let W=E.indexOf(Y);if(W===-1){for(let se=0;se<A.length;se++)if(se>=E.length){E.push(Y),W=se;break}else if(E[se]===null){E[se]=Y,W=se;break}if(W===-1)break}const G=A[W];G&&G.connect(Y)}}const V=new k,Q=new k;function B(R,U,Y){V.setFromMatrixPosition(U.matrixWorld),Q.setFromMatrixPosition(Y.matrixWorld);const W=V.distanceTo(Q),G=U.projectionMatrix.elements,se=Y.projectionMatrix.elements,Re=G[14]/(G[10]-1),F=G[14]/(G[10]+1),K=(G[9]+1)/G[5],ee=(G[9]-1)/G[5],te=(G[8]-1)/G[0],ne=(se[8]+1)/se[0],de=Re*te,fe=Re*ne,xe=W/(-te+ne),Ve=xe*-te;if(U.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Ve),R.translateZ(xe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),G[10]===-1)R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const ze=Re+xe,O=F+xe,C=de-Ve,J=fe+(W-Ve),oe=K*F/O*ze,ue=ee*F/O*ze;R.projectionMatrix.makePerspective(C,J,oe,ue,ze,O),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function D(R,U){U===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(U.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(i===null)return;let U=R.near,Y=R.far;g.texture!==null&&(g.depthNear>0&&(U=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),b.near=y.near=x.near=U,b.far=y.far=x.far=Y,(S!==b.near||N!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,N=b.far),b.layers.mask=R.layers.mask|6,x.layers.mask=b.layers.mask&3,y.layers.mask=b.layers.mask&5;const W=R.parent,G=b.cameras;D(b,W);for(let se=0;se<G.length;se++)D(G[se],W);G.length===2?B(b,x,y):b.projectionMatrix.copy(x.projectionMatrix),j(R,b,W)};function j(R,U,Y){Y===null?R.matrix.copy(U.matrixWorld):(R.matrix.copy(Y.matrixWorld),R.matrix.invert(),R.matrix.multiply(U.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrixInverse.copy(U.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=_s*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(R){c=R,f!==null&&(f.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(R){return m[R]};let ce=null;function _e(R,U){if(h=U.getViewerPose(l||o),p=U,h!==null){const Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let W=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,W=!0);for(let F=0;F<Y.length;F++){const K=Y[F];let ee=null;if(d!==null)ee=d.getViewport(K);else{const ne=u.getViewSubImage(f,K);ee=ne.viewport,F===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let te=w[F];te===void 0&&(te=new At,te.layers.enable(F),te.viewport=new nt,w[F]=te),te.matrix.fromArray(K.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(K.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ee.x,ee.y,ee.width,ee.height),F===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),W===!0&&b.cameras.push(te)}const G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const F=u.getDepthInformation(Y[0]);F&&F.isValid&&F.texture&&g.init(F,i.renderState)}if(G&&G.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<Y.length;F++){const K=Y[F].camera;if(K){let ee=m[K];ee||(ee=new Vu,m[K]=ee);const te=u.getCameraImage(K);ee.sourceTexture=te}}}}for(let Y=0;Y<A.length;Y++){const W=E[Y],G=A[Y];W!==null&&G!==void 0&&G.update(W,U,l||o)}ce&&ce(R,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),p=null}const le=new rf;le.setAnimationLoop(_e),this.setAnimationLoop=function(R){ce=R},this.dispose=function(){}}}const bi=new gn,uv=new je;function fv(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Du(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,T,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,T,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const T=e.get(m),M=T.envMap,_=T.envMapRotation;M&&(g.envMap.value=M,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,T,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,T){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dv(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,M){const _=M.program;n.uniformBlockBinding(T,_)}function l(T,M){let _=i[T.id];_===void 0&&(p(T),_=h(T),i[T.id]=_,T.addEventListener("dispose",g));const A=M.program;n.updateUBOMapping(T,A);const E=e.render.frame;s[T.id]!==E&&(f(T),s[T.id]=E)}function h(T){const M=u();T.__bindingPointIndex=M;const _=r.createBuffer(),A=T.__size,E=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,A,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const M=i[T.id],_=T.uniforms,A=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,P=_.length;E<P;E++){const I=Array.isArray(_[E])?_[E]:[_[E]];for(let x=0,y=I.length;x<y;x++){const w=I[x];if(d(w,E,x,A)===!0){const b=w.__offset,S=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let H=0;H<S.length;H++){const z=S[H],$=v(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,b+N,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,b,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(T,M,_,A){const E=T.value,P=M+"_"+_;if(A[P]===void 0)return typeof E=="number"||typeof E=="boolean"?A[P]=E:A[P]=E.clone(),!0;{const I=A[P];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return A[P]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(T){const M=T.uniforms;let _=0;const A=16;for(let P=0,I=M.length;P<I;P++){const x=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,w=x.length;y<w;y++){const b=x[y],S=Array.isArray(b.value)?b.value:[b.value];for(let N=0,H=S.length;N<H;N++){const z=S[N],$=v(z),V=_%A,Q=V%$.boundary,B=V+Q;_+=Q,B!==0&&A-B<$.storage&&(_+=A-B),b.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=_,_+=$.storage}}}const E=_%A;return E>0&&(_+=A-E),T.__size=_,T.__cache={},this}function v(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function g(T){const M=T.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function m(){for(const T in i)r.deleteBuffer(i[T]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}class pv{constructor(e={}){const{canvas:t=zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=gt;let E=0,P=0,I=null,x=-1,y=null;const w=new nt,b=new nt;let S=null;const N=new Oe(0);let H=0,z=t.width,$=t.height,V=1,Q=null,B=null;const D=new nt(0,0,z,$),j=new nt(0,0,z,$);let ce=!1;const _e=new Jc;let le=!1,R=!1;const U=new je,Y=new k,W=new nt,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Re(){return I===null?V:1}let F=n;function K(L,q){return t.getContext(L,q)}try{const L={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uc}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){const q="webgl2";if(F=K(q,L),F===null)throw K(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ee,te,ne,de,fe,xe,Ve,ze,O,C,J,oe,ue,ae,Pe,Se,Le,Ie,pe,Te,Ge,Fe,we,Ye;function X(){ee=new T1(F),ee.init(),Fe=new ov(F,ee),te=new _1(F,ee,e,Fe),ne=new sv(F,ee),te.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),de=new A1(F),fe=new X_,xe=new rv(F,ee,ne,fe,te,Fe,de),Ve=new x1(_),ze=new b1(_),O=new Dp(F),we=new m1(F,O),C=new E1(F,O,de,we),J=new C1(F,C,O,de),pe=new R1(F,te,xe),Se=new v1(fe),oe=new W_(_,Ve,ze,ee,te,we,Se),ue=new fv(_,fe),ae=new q_,Pe=new Q_(ee),Ie=new p1(_,Ve,ze,ne,J,d,c),Le=new nv(_,J,te),Ye=new dv(F,de,te,ne),Te=new g1(F,ee,de),Ge=new w1(F,ee,de),de.programs=oe.programs,_.capabilities=te,_.extensions=ee,_.properties=fe,_.renderLists=ae,_.shadowMap=Le,_.state=ne,_.info=de}X();const Me=new hv(_,F);this.xr=Me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const L=ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(z,$,!1))},this.getSize=function(L){return L.set(z,$)},this.setSize=function(L,q,ie=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,$=q,t.width=Math.floor(L*V),t.height=Math.floor(q*V),ie===!0&&(t.style.width=L+"px",t.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(z*V,$*V).floor()},this.setDrawingBufferSize=function(L,q,ie){z=L,$=q,V=ie,t.width=Math.floor(L*ie),t.height=Math.floor(q*ie),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(D)},this.setViewport=function(L,q,ie,re){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,q,ie,re),ne.viewport(w.copy(D).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,q,ie,re){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,q,ie,re),ne.scissor(b.copy(j).multiplyScalar(V).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(L){ne.setScissorTest(ce=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,ie=!0){let re=0;if(L){let Z=!1;if(I!==null){const ye=I.texture.format;Z=ye===Wc||ye===Gc||ye===Vc}if(Z){const ye=I.texture.type,Ae=ye===Fn||ye===Ui||ye===sr||ye===rr||ye===kc||ye===zc,Ne=Ie.getClearColor(),Ce=Ie.getClearAlpha(),He=Ne.r,We=Ne.g,Be=Ne.b;Ae?(p[0]=He,p[1]=We,p[2]=Be,p[3]=Ce,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=He,v[1]=We,v[2]=Be,v[3]=Ce,F.clearBufferiv(F.COLOR,0,v))}else re|=F.COLOR_BUFFER_BIT}q&&(re|=F.DEPTH_BUFFER_BIT),ie&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ie.dispose(),ae.dispose(),Pe.dispose(),fe.dispose(),Ve.dispose(),ze.dispose(),J.dispose(),we.dispose(),Ye.dispose(),oe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Pn),Me.removeEventListener("sessionend",vl),gi.stop()};function be(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const L=de.autoReset,q=Le.enabled,ie=Le.autoUpdate,re=Le.needsUpdate,Z=Le.type;X(),de.autoReset=L,Le.enabled=q,Le.autoUpdate=ie,Le.needsUpdate=re,Le.type=Z}function ve(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function he(L){const q=L.target;q.removeEventListener("dispose",he),Ue(q)}function Ue(L){qe(L),fe.remove(L)}function qe(L){const q=fe.get(L).programs;q!==void 0&&(q.forEach(function(ie){oe.releaseProgram(ie)}),L.isShaderMaterial&&oe.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,ie,re,Z,ye){q===null&&(q=G);const Ae=Z.isMesh&&Z.matrixWorld.determinant()<0,Ne=Rf(L,q,ie,re,Z);ne.setMaterial(re,Ae);let Ce=ie.index,He=1;if(re.wireframe===!0){if(Ce=C.getWireframeAttribute(ie),Ce===void 0)return;He=2}const We=ie.drawRange,Be=ie.attributes.position;let Qe=We.start*He,at=(We.start+We.count)*He;ye!==null&&(Qe=Math.max(Qe,ye.start*He),at=Math.min(at,(ye.start+ye.count)*He)),Ce!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Ce.count)):Be!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,Be.count));const vt=at-Qe;if(vt<0||vt===1/0)return;we.setup(Z,re,Ne,ie,Ce);let ft,lt=Te;if(Ce!==null&&(ft=O.get(Ce),lt=Ge,lt.setIndex(ft)),Z.isMesh)re.wireframe===!0?(ne.setLineWidth(re.wireframeLinewidth*Re()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(Z.isLine){let ke=re.linewidth;ke===void 0&&(ke=1),ne.setLineWidth(ke*Re()),Z.isLineSegments?lt.setMode(F.LINES):Z.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else Z.isPoints?lt.setMode(F.POINTS):Z.isSprite&&lt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ke=Z._multiDrawStarts,pt=Z._multiDrawCounts,tt=Z._multiDrawCount,Zt=Ce?O.get(Ce).bytesPerElement:1,ki=fe.get(re).currentProgram.getUniforms();for(let Jt=0;Jt<tt;Jt++)ki.setValue(F,"_gl_DrawID",Jt),lt.render(ke[Jt]/Zt,pt[Jt])}else if(Z.isInstancedMesh)lt.renderInstances(Qe,vt,Z.count);else if(ie.isInstancedBufferGeometry){const ke=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,pt=Math.min(ie.instanceCount,ke);lt.renderInstances(Qe,vt,pt)}else lt.render(Qe,vt)};function ht(L,q,ie){L.transparent===!0&&L.side===Vt&&L.forceSinglePass===!1?(L.side=Kt,L.needsUpdate=!0,br(L,q,ie),L.side=Qn,L.needsUpdate=!0,br(L,q,ie),L.side=Vt):br(L,q,ie)}this.compile=function(L,q,ie=null){ie===null&&(ie=L),m=Pe.get(ie),m.init(q),M.push(m),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),L!==ie&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();const re=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ye=Z.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const Ne=ye[Ae];ht(Ne,ie,Z),re.add(Ne)}else ht(ye,ie,Z),re.add(ye)}),m=M.pop(),re},this.compileAsync=function(L,q,ie=null){const re=this.compile(L,q,ie);return new Promise(Z=>{function ye(){if(re.forEach(function(Ae){fe.get(Ae).currentProgram.isReady()&&re.delete(Ae)}),re.size===0){Z(L);return}setTimeout(ye,10)}ee.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let it=null;function zn(L){it&&it(L)}function Pn(){gi.stop()}function vl(){gi.start()}const gi=new rf;gi.setAnimationLoop(zn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(L){it=L,Me.setAnimationLoop(L),L===null?gi.stop():gi.start()},Me.addEventListener("sessionstart",Pn),Me.addEventListener("sessionend",vl),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,q,I),m=Pe.get(L,M.length),m.init(q),M.push(m),U.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),_e.setFromProjectionMatrix(U,Un,q.reversedDepth),R=this.localClippingEnabled,le=Se.init(this.clippingPlanes,R),g=ae.get(L,T.length),g.init(),T.push(g),Me.enabled===!0&&Me.isPresenting===!0){const ye=_.xr.getDepthSensingMesh();ye!==null&&Oo(ye,q,-1/0,_.sortObjects)}Oo(L,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,B),se=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,se&&Ie.addToRenderList(g,L),this.info.render.frame++,le===!0&&Se.beginShadows();const ie=m.state.shadowsArray;Le.render(ie,L,q),le===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=g.opaque,Z=g.transmissive;if(m.setupLights(),q.isArrayCamera){const ye=q.cameras;if(Z.length>0)for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++){const Ce=ye[Ae];yl(re,Z,L,Ce)}se&&Ie.render(L);for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++){const Ce=ye[Ae];xl(g,L,Ce,Ce.viewport)}}else Z.length>0&&yl(re,Z,L,q),se&&Ie.render(L),xl(g,L,q);I!==null&&P===0&&(xe.updateMultisampleRenderTarget(I),xe.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(_,L,q),we.resetDefaultState(),x=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],le===!0&&Se.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Oo(L,q,ie,re){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)ie=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||_e.intersectsSprite(L)){re&&W.setFromMatrixPosition(L.matrixWorld).applyMatrix4(U);const Ae=J.update(L),Ne=L.material;Ne.visible&&g.push(L,Ae,Ne,ie,W.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||_e.intersectsObject(L))){const Ae=J.update(L),Ne=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),W.copy(L.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),W.copy(Ae.boundingSphere.center)),W.applyMatrix4(L.matrixWorld).applyMatrix4(U)),Array.isArray(Ne)){const Ce=Ae.groups;for(let He=0,We=Ce.length;He<We;He++){const Be=Ce[He],Qe=Ne[Be.materialIndex];Qe&&Qe.visible&&g.push(L,Ae,Qe,ie,W.z,Be)}}else Ne.visible&&g.push(L,Ae,Ne,ie,W.z,null)}}const ye=L.children;for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++)Oo(ye[Ae],q,ie,re)}function xl(L,q,ie,re){const Z=L.opaque,ye=L.transmissive,Ae=L.transparent;m.setupLightsView(ie),le===!0&&Se.setGlobalState(_.clippingPlanes,ie),re&&ne.viewport(w.copy(re)),Z.length>0&&Sr(Z,q,ie),ye.length>0&&Sr(ye,q,ie),Ae.length>0&&Sr(Ae,q,ie),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function yl(L,q,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new mi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Es:Fn,minFilter:En,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ye=m.state.transmissionRenderTarget[re.id],Ae=re.viewport||w;ye.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);const Ne=_.getRenderTarget(),Ce=_.getActiveCubeFace(),He=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(N),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),se&&Ie.render(ie);const We=_.toneMapping;_.toneMapping=pi;const Be=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),le===!0&&Se.setGlobalState(_.clippingPlanes,re),Sr(L,ie,re),xe.updateMultisampleRenderTarget(ye),xe.updateRenderTargetMipmap(ye),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let at=0,vt=q.length;at<vt;at++){const ft=q[at],lt=ft.object,ke=ft.geometry,pt=ft.material,tt=ft.group;if(pt.side===Vt&&lt.layers.test(re.layers)){const Zt=pt.side;pt.side=Kt,pt.needsUpdate=!0,Ml(lt,ie,re,ke,pt,tt),pt.side=Zt,pt.needsUpdate=!0,Qe=!0}}Qe===!0&&(xe.updateMultisampleRenderTarget(ye),xe.updateRenderTargetMipmap(ye))}_.setRenderTarget(Ne,Ce,He),_.setClearColor(N,H),Be!==void 0&&(re.viewport=Be),_.toneMapping=We}function Sr(L,q,ie){const re=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,ye=L.length;Z<ye;Z++){const Ae=L[Z],Ne=Ae.object,Ce=Ae.geometry,He=Ae.group;let We=Ae.material;We.allowOverride===!0&&re!==null&&(We=re),Ne.layers.test(ie.layers)&&Ml(Ne,q,ie,Ce,We,He)}}function Ml(L,q,ie,re,Z,ye){L.onBeforeRender(_,q,ie,re,Z,ye),L.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(_,q,ie,re,L,ye),Z.transparent===!0&&Z.side===Vt&&Z.forceSinglePass===!1?(Z.side=Kt,Z.needsUpdate=!0,_.renderBufferDirect(ie,q,re,Z,L,ye),Z.side=Qn,Z.needsUpdate=!0,_.renderBufferDirect(ie,q,re,Z,L,ye),Z.side=Vt):_.renderBufferDirect(ie,q,re,Z,L,ye),L.onAfterRender(_,q,ie,re,Z,ye)}function br(L,q,ie){q.isScene!==!0&&(q=G);const re=fe.get(L),Z=m.state.lights,ye=m.state.shadowsArray,Ae=Z.state.version,Ne=oe.getParameters(L,Z.state,ye,q,ie),Ce=oe.getProgramCacheKey(Ne);let He=re.programs;re.environment=L.isMeshStandardMaterial?q.environment:null,re.fog=q.fog,re.envMap=(L.isMeshStandardMaterial?ze:Ve).get(L.envMap||re.environment),re.envMapRotation=re.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,He===void 0&&(L.addEventListener("dispose",he),He=new Map,re.programs=He);let We=He.get(Ce);if(We!==void 0){if(re.currentProgram===We&&re.lightsStateVersion===Ae)return bl(L,Ne),We}else Ne.uniforms=oe.getUniforms(L),L.onBeforeCompile(Ne,_),We=oe.acquireProgram(Ne,Ce),He.set(Ce,We),re.uniforms=Ne.uniforms;const Be=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Be.clippingPlanes=Se.uniform),bl(L,Ne),re.needsLights=Pf(L),re.lightsStateVersion=Ae,re.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.directionalShadowMap.value=Z.state.directionalShadowMap,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotShadowMap.value=Z.state.spotShadowMap,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMap.value=Z.state.pointShadowMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),re.currentProgram=We,re.uniformsList=null,We}function Sl(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=fo.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function bl(L,q){const ie=fe.get(L);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function Rf(L,q,ie,re,Z){q.isScene!==!0&&(q=G),xe.resetTextureUnits();const ye=q.fog,Ae=re.isMeshStandardMaterial?q.environment:null,Ne=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Wt,Ce=(re.isMeshStandardMaterial?ze:Ve).get(re.envMap||Ae),He=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Be=!!ie.morphAttributes.position,Qe=!!ie.morphAttributes.normal,at=!!ie.morphAttributes.color;let vt=pi;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(vt=_.toneMapping);const ft=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,lt=ft!==void 0?ft.length:0,ke=fe.get(re),pt=m.state.lights;if(le===!0&&(R===!0||L!==y)){const Bt=L===y&&re.id===x;Se.setState(re,L,Bt)}let tt=!1;re.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==pt.state.version||ke.outputColorSpace!==Ne||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==Ce||re.fog===!0&&ke.fog!==ye||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Se.numPlanes||ke.numIntersection!==Se.numIntersection)||ke.vertexAlphas!==He||ke.vertexTangents!==We||ke.morphTargets!==Be||ke.morphNormals!==Qe||ke.morphColors!==at||ke.toneMapping!==vt||ke.morphTargetsCount!==lt)&&(tt=!0):(tt=!0,ke.__version=re.version);let Zt=ke.currentProgram;tt===!0&&(Zt=br(re,q,Z));let ki=!1,Jt=!1,Ls=!1;const mt=Zt.getUniforms(),on=ke.uniforms;if(ne.useProgram(Zt.program)&&(ki=!0,Jt=!0,Ls=!0),re.id!==x&&(x=re.id,Jt=!0),ki||y!==L){ne.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",L.projectionMatrix),mt.setValue(F,"viewMatrix",L.matrixWorldInverse);const Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(F,Y.setFromMatrixPosition(L.matrixWorld)),te.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&mt.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Jt=!0,Ls=!0)}if(Z.isSkinnedMesh){mt.setOptional(F,Z,"bindMatrix"),mt.setOptional(F,Z,"bindMatrixInverse");const Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),mt.setValue(F,"boneTexture",Bt.boneTexture,xe))}Z.isBatchedMesh&&(mt.setOptional(F,Z,"batchingTexture"),mt.setValue(F,"batchingTexture",Z._matricesTexture,xe),mt.setOptional(F,Z,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",Z._indirectTexture,xe),mt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",Z._colorsTexture,xe));const an=ie.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&pe.update(Z,ie,Zt),(Jt||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,mt.setValue(F,"receiveShadow",Z.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(on.envMap.value=Ce,on.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&q.environment!==null&&(on.envMapIntensity.value=q.environmentIntensity),Jt&&(mt.setValue(F,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Cf(on,Ls),ye&&re.fog===!0&&ue.refreshFogUniforms(on,ye),ue.refreshMaterialUniforms(on,re,V,$,m.state.transmissionRenderTarget[L.id]),fo.upload(F,Sl(ke),on,xe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(fo.upload(F,Sl(ke),on,xe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&mt.setValue(F,"center",Z.center),mt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),mt.setValue(F,"normalMatrix",Z.normalMatrix),mt.setValue(F,"modelMatrix",Z.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Bt=re.uniformsGroups;for(let Xt=0,Bo=Bt.length;Xt<Bo;Xt++){const _i=Bt[Xt];Ye.update(_i,Zt),Ye.bind(_i,Zt)}}return Zt}function Cf(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Pf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,q,ie){const re=fe.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),fe.get(L.texture).__webglTexture=q,fe.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){const ie=fe.get(L);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};const If=F.createFramebuffer();this.setRenderTarget=function(L,q=0,ie=0){I=L,E=q,P=ie;let re=!0,Z=null,ye=!1,Ae=!1;if(L){const Ce=fe.get(L);if(Ce.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(Ce.__webglFramebuffer===void 0)xe.setupRenderTarget(L);else if(Ce.__hasExternalTextures)xe.rebindTextures(L,fe.get(L.texture).__webglTexture,fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Be=L.depthTexture;if(Ce.__boundDepthTexture!==Be){if(Be!==null&&fe.has(Be)&&(L.width!==Be.image.width||L.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(L)}}const He=L.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);const We=fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[q])?Z=We[q][ie]:Z=We[q],ye=!0):L.samples>0&&xe.useMultisampledRTT(L)===!1?Z=fe.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[ie]:Z=We,w.copy(L.viewport),b.copy(L.scissor),S=L.scissorTest}else w.copy(D).multiplyScalar(V).floor(),b.copy(j).multiplyScalar(V).floor(),S=ce;if(ie!==0&&(Z=If),ne.bindFramebuffer(F.FRAMEBUFFER,Z)&&re&&ne.drawBuffers(L,Z),ne.viewport(w),ne.scissor(b),ne.setScissorTest(S),ye){const Ce=fe.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,ie)}else if(Ae){const Ce=q;for(let He=0;He<L.textures.length;He++){const We=fe.get(L.textures[He]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+He,We.__webglTexture,ie,Ce)}}else if(L!==null&&ie!==0){const Ce=fe.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,ie)}x=-1},this.readRenderTargetPixels=function(L,q,ie,re,Z,ye,Ae,Ne=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){ne.bindFramebuffer(F.FRAMEBUFFER,Ce);try{const He=L.textures[Ne],We=He.format,Be=He.type;if(!te.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-re&&ie>=0&&ie<=L.height-Z&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne),F.readPixels(q,ie,re,Z,Fe.convert(We),Fe.convert(Be),ye))}finally{const He=I!==null?fe.get(I).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(L,q,ie,re,Z,ye,Ae,Ne=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(q>=0&&q<=L.width-re&&ie>=0&&ie<=L.height-Z){ne.bindFramebuffer(F.FRAMEBUFFER,Ce);const He=L.textures[Ne],We=He.format,Be=He.type;if(!te.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne),F.readPixels(q,ie,re,Z,Fe.convert(We),Fe.convert(Be),0);const at=I!==null?fe.get(I).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,at);const vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Hd(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.deleteBuffer(Qe),F.deleteSync(vt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,ie=0){const re=Math.pow(2,-ie),Z=Math.floor(L.image.width*re),ye=Math.floor(L.image.height*re),Ae=q!==null?q.x:0,Ne=q!==null?q.y:0;xe.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,Ae,Ne,Z,ye),ne.unbindTexture()};const Lf=F.createFramebuffer(),Df=F.createFramebuffer();this.copyTextureToTexture=function(L,q,ie=null,re=null,Z=0,ye=null){ye===null&&(Z!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Z,Z=0):ye=0);let Ae,Ne,Ce,He,We,Be,Qe,at,vt;const ft=L.isCompressedTexture?L.mipmaps[ye]:L.image;if(ie!==null)Ae=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,Ce=ie.isBox3?ie.max.z-ie.min.z:1,He=ie.min.x,We=ie.min.y,Be=ie.isBox3?ie.min.z:0;else{const an=Math.pow(2,-Z);Ae=Math.floor(ft.width*an),Ne=Math.floor(ft.height*an),L.isDataArrayTexture?Ce=ft.depth:L.isData3DTexture?Ce=Math.floor(ft.depth*an):Ce=1,He=0,We=0,Be=0}re!==null?(Qe=re.x,at=re.y,vt=re.z):(Qe=0,at=0,vt=0);const lt=Fe.convert(q.format),ke=Fe.convert(q.type);let pt;q.isData3DTexture?(xe.setTexture3D(q,0),pt=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(xe.setTexture2DArray(q,0),pt=F.TEXTURE_2D_ARRAY):(xe.setTexture2D(q,0),pt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);const tt=F.getParameter(F.UNPACK_ROW_LENGTH),Zt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ki=F.getParameter(F.UNPACK_SKIP_PIXELS),Jt=F.getParameter(F.UNPACK_SKIP_ROWS),Ls=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,He),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Be);const mt=L.isDataArrayTexture||L.isData3DTexture,on=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){const an=fe.get(L),Bt=fe.get(q),Xt=fe.get(an.__renderTarget),Bo=fe.get(Bt.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bo.__webglFramebuffer);for(let _i=0;_i<Ce;_i++)mt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fe.get(L).__webglTexture,Z,Be+_i),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fe.get(q).__webglTexture,ye,vt+_i)),F.blitFramebuffer(He,We,Ae,Ne,Qe,at,Ae,Ne,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||fe.has(L)){const an=fe.get(L),Bt=fe.get(q);ne.bindFramebuffer(F.READ_FRAMEBUFFER,Lf),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Df);for(let Xt=0;Xt<Ce;Xt++)mt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,Z,Be+Xt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,Z),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.__webglTexture,ye,vt+Xt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bt.__webglTexture,ye),Z!==0?F.blitFramebuffer(He,We,Ae,Ne,Qe,at,Ae,Ne,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(pt,ye,Qe,at,vt+Xt,He,We,Ae,Ne):F.copyTexSubImage2D(pt,ye,Qe,at,He,We,Ae,Ne);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(pt,ye,Qe,at,vt,Ae,Ne,Ce,lt,ke,ft.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(pt,ye,Qe,at,vt,Ae,Ne,Ce,lt,ft.data):F.texSubImage3D(pt,ye,Qe,at,vt,Ae,Ne,Ce,lt,ke,ft):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Qe,at,Ae,Ne,lt,ke,ft.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Qe,at,ft.width,ft.height,lt,ft.data):F.texSubImage2D(F.TEXTURE_2D,ye,Qe,at,Ae,Ne,lt,ke,ft);F.pixelStorei(F.UNPACK_ROW_LENGTH,tt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Zt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ki),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ls),ye===0&&q.generateMipmaps&&F.generateMipmap(pt),ne.unbindTexture()},this.initRenderTarget=function(L){fe.get(L).__webglFramebuffer===void 0&&xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?xe.setTextureCube(L,0):L.isData3DTexture?xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?xe.setTexture2DArray(L,0):xe.setTexture2D(L,0),ne.unbindTexture()},this.resetState=function(){E=0,P=0,I=null,ne.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function mv(r){const n=new Uint16Array(131072);for(let a=0;a<128;a++)for(let c=0;c<256;c++){const l=((c+.5)/256-.5)*2*Math.PI,h=((a+.5)/128-.5)*Math.PI,u=Math.cos(l)*Math.cos(h),f=Math.sin(h),d=Math.sin(l)*Math.cos(h),p=Math.abs(u)/Math.max(.001,f),v=f>.25&&(p>.12&&p<.38||p>.82&&p<1.25),g=Math.abs(u)>.67&&f>.16&&f<.41,m=Math.pow(Math.max(0,-.532*u+.77*f-.354*d),140)*18,M=(v||g)&&Math.abs(Math.sin(21*d/(f+.001)))>.15?3.65:f>0?.14:.28,_=4*(a*256+c);n[_]=Dr.toHalfFloat(M*(f>0?.91:1)+m),n[_+1]=Dr.toHalfFloat(M*(f>0?1:.84)+m*.79),n[_+2]=Dr.toHalfFloat(M*(f>0?1.09:.63)+m*.52),n[_+3]=Dr.toHalfFloat(1)}const i=new Bi(n,256,128,nn,Es);i.mapping=go,i.needsUpdate=!0;const s=new Rc(r),o=s.fromEquirectangular(i);return s.dispose(),i.dispose(),o}async function gv(r){const e=new URL(""+new URL("deck-D8NvSv64.png",import.meta.url).href,import.meta.url).href,t=await new cl().loadAsync(e);t.colorSpace=Kn;const n=r.ground;n.onBeforeCompile=i=>{i.uniforms.uDeck={value:t},i.vertexShader=`varying vec3 hallPosition;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 hallPosition=position;`),i.fragmentShader=`uniform sampler2D uDeck; varying vec3 hallPosition;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec3 baked = texture2D(uDeck,vec2(.5)+hallPosition.xz*vec2(.025,-1./56.)).rgb;
      float floorMask = 1.0 - smoothstep(.01,.10,abs(hallPosition.y));
      baked = mix(vec3(1.,.29,.5), baked, floorMask);
      diffuseColor.rgb *= .71+.53*baked.b;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + .22*(baked.b-.55),.32,1.);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      reflectedLight.indirectDiffuse *= baked.r * (vec3(.67,.75,.84)+baked.g*vec3(1.55,1.04,.60));
      reflectedLight.directDiffuse *= mix(.58,1.,baked.r);
      reflectedLight.directSpecular *= baked.r;
      // Broad reflected skylights on burnished areas of the concrete.
      vec3 refl = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float roof = abs(hallPosition.x + refl.x*11./max(.13,refl.y));
      float glass = max(1.-smoothstep(.7,3.1,abs(roof-3.)),1.-smoothstep(1.,3.3,abs(roof-11.4)));
      float fresnel = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      reflectedLight.indirectSpecular += floorMask*vec3(.11,.132,.156)*baked.r*glass*fresnel*
         smoothstep(.05,.28,refl.y)*(1.-roughnessFactor);`)},n.needsUpdate=!0}function _v(r){let e=799;const t=()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296,n=[];for(let a=0;a<680;a++){const c=.28+t()*8;n.push([-11.3,-3,3][a%3]+.69*(11.4-c)+(t()-.5)*2.7,c,t()*49-24.5)}const i=new dt;i.setAttribute("position",new Xe(n,3));const s={value:0},o=new zu(i,new _n({transparent:!0,blending:Ni,depthWrite:!1,uniforms:{clock:s},vertexShader:`uniform float clock; varying float opacity;
    void main(){
      vec3 p=position;
      float a=clock*.44+position.z*11.;
      p+=vec3(.23*sin(a),.15*cos(a*1.3),.28*cos(a*.7));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      float d=-eye.z;
      opacity=(.09+.055*sin(a))*smoothstep(.8,2.5,d)*(1.-smoothstep(6.,17.,d));
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(8./max(d,1.),1.,3.5);
    }`,fragmentShader:`varying float opacity;
    void main(){gl_FragColor=vec4(1.,.90,.71,opacity*(1.-smoothstep(.16,.5,length(gl_PointCoord-.5))));}`}));return o.name="Dust in clerestory light",r.add(o),{dust:o,time:s}}function hf(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new dt;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=qh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=qh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function qh(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Lt(o,t,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Yh(r,e){if(e===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===vc||e===wu){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===vc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function vv(r,e){const t=[],n=[],i=[],s=[],o=[];function a(l,h,u,f,d=.45,p=f*.52){const v=t.length/3;for(let g=0;g<4;g++){const m=g&1,T=g>>1;t.push(l,h,u),n.push((m-.5)*f,(T-.5)*p),i.push(d),s.push(m,T)}o.push(v,v+1,v+2,v+2,v+1,v+3)}function c(){const l=new dt;l.setIndex(o),l.setAttribute("position",new Xe(t,3)),l.setAttribute("uv",new Xe(s,2)),l.setAttribute("weight",new Xe(i,1)),l.setAttribute("corner",new Xe(n,2));const h=new _n({transparent:!0,blending:Ni,depthWrite:!1,uniforms:{halo:{value:e}},vertexShader:`attribute vec2 corner;attribute float weight;varying vec2 tc;varying float a;
        void main(){
          tc=uv;vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=corner;
          a=weight*smoothstep(1.,5.,-p.z);gl_Position=projectionMatrix*p;
        }`,fragmentShader:`uniform sampler2D halo;varying vec2 tc;varying float a;
        void main(){gl_FragColor=vec4(1.,.89,.70,a*texture2D(halo,tc).a);}`}),u=new ot(l,h);u.name="Apron light",r.add(u)}return{glow:a,build:c}}function xv(r){const e=new Map;for(const t of r.children){if(t.name!=="Terminal 08 / static"||!(t instanceof ot)||t.material.transparent)continue;const n=e.get(t.material)??[];n.push(t),e.set(t.material,n)}for(const t of e.values()){if(t.length<2)continue;const n=hf(t.map(i=>i.geometry));if(n){for(const i of t)i.geometry.dispose(),i!==t[0]&&r.remove(i);t[0].geometry=n}}}const To=Ke.shadowmap_pars_fragment,dl=To.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),uf=To.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",dl),yv=To.slice(0,dl)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 texel=1./shadowMapSize;
  vec2 f=fract(shadowCoord.xy*shadowMapSize-.5);
  vec2 origin=shadowCoord.xy-f*texel;
  float a=texture2DCompare(shadowMap,origin,shadowCoord.z);
  float b=texture2DCompare(shadowMap,origin+vec2(texel.x,0.),shadowCoord.z);
  float c=texture2DCompare(shadowMap,origin+vec2(0.,texel.y),shadowCoord.z);
  float d=texture2DCompare(shadowMap,origin+texel,shadowCoord.z);
  shadow=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  `+To.slice(uf);function Mv(r,e,t){const n=new Set;r.traverse(i=>{if(!(i instanceof ot)||Array.isArray(i.material))return;const s=i.material;if(!n.has(s)){n.add(s);for(const o of[s.map,s.normalMap,s.roughnessMap]){if(!o||o.wrapS!==rn)continue;const a=o===s.map?t:Math.min(2,t);o.anisotropy!==a&&(o.anisotropy=a,o.needsUpdate=!0)}if(!(dl<0||uf<0||!s.isMeshStandardMaterial&&s.type!=="MeshLambertMaterial")){if(s.userData.fullPCF===void 0){const o=s.onBeforeCompile.bind(s),a=s.customProgramCacheKey();s.customProgramCacheKey=()=>a+"-terminal-"+s.userData.fullPCF,s.onBeforeCompile=(c,l)=>{o(c,l),s.userData.fullPCF||(c.fragmentShader=c.fragmentShader.replace("#include <shadowmap_pars_fragment>",yv))}}s.userData.fullPCF!==e&&(s.userData.fullPCF=e,s.needsUpdate=!0)}}})}class Kh{x=0;y=0;z=0;eye=0;phase=0;speed=0;crouch=0;land=0;run=0;focus=0;vy=0;yaw=0;pitch=0;out=!1;copy(e){this.x=e.x,this.y=e.y,this.z=e.z,this.eye=e.eye,this.phase=e.phase,this.speed=e.speed,this.crouch=e.crouch,this.land=e.land,this.run=e.run,this.focus=e.focus,this.vy=e.vy,this.yaw=e.yaw,this.pitch=e.pitch,this.out=!!e.out}sample(e,t,n){if(e.out!==!!t.out||(e.x-t.x)**2+(e.z-t.z)**2>1||n>=1){this.copy(t);return}const i=1-n;this.x=e.x*i+t.x*n,this.z=e.z*i+t.z*n,this.y=e.y*i+t.y*n,this.eye=e.eye*i+t.eye*n,this.phase=e.phase*i+t.phase*n,this.speed=e.speed*i+t.speed*n,this.crouch=e.crouch*i+t.crouch*n,this.land=t.land>e.land?t.land:e.land*i+t.land*n,this.run=e.run*i+t.run*n,this.focus=e.focus*i+t.focus*n,this.vy=e.vy*i+t.vy*n;const s=t.yaw-e.yaw;this.yaw=t.id?e.yaw+Math.atan2(Math.sin(s),Math.cos(s))*n:t.yaw,this.pitch=t.id?e.pitch*i+t.pitch*n:t.pitch,this.out=!!t.out}}class Sv{previous=Array.from({length:8},()=>new Kh);current=Array.from({length:8},()=>new Kh);remember(e){for(let t=0;t<e.players.length;t++)this.previous[t].copy(e.players[t])}sample(e,t){for(let n=0;n<e.players.length;n++)this.current[n].sample(this.previous[n],e.players[n],t);return this.current}}class bv{constructor(e){this.gl=e,this.ext=e.getExtension("EXT_disjoint_timer_query_webgl2")}gl;history=new Float32Array(480);cursor=0;count=0;start=0;cpu=0;gpu=null;active=null;pending=[];ext;reset(){this.cursor=this.count=this.cpu=0,this.gpu=null;for(const e of this.pending)this.gl.deleteQuery(e);this.pending.length=0}begin(e,t){if(this.start=performance.now(),e>0&&Number.isFinite(e)&&(this.history[this.cursor++]=e*1e3,this.cursor%=this.history.length,this.count=Math.min(this.count+1,this.history.length)),!t||!this.ext)return;const n=this.gl,i=this.ext;if(n.getParameter(i.GPU_DISJOINT_EXT)){for(const s of this.pending)n.deleteQuery(s);this.pending.length=0,this.gpu=null}for(;this.pending.length&&n.getQueryParameter(this.pending[0],n.QUERY_RESULT_AVAILABLE);){const s=this.pending.shift();this.gpu=n.getQueryParameter(s,n.QUERY_RESULT)/1e6,n.deleteQuery(s)}this.pending.length<4&&this.cursor%6===0&&(this.active=n.createQuery(),this.active&&n.beginQuery(i.TIME_ELAPSED_EXT,this.active))}end(){this.active&&this.ext&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.active),this.active=null);const e=performance.now()-this.start;this.cpu=this.cpu===0?e:this.cpu*.92+e*.08}summary(){const e=this.history.slice(0,this.count).sort(),t=e.length,n=e.reduce((o,a)=>o+a,0),i=Math.max(1,Math.ceil(t*.01)),s=performance.memory?.usedJSHeapSize;return{frames:t,avgFPS:n?1e3*t/n:0,lowFPS:t<100?null:1e3*i/e.slice(-i).reduce((o,a)=>o+a,0),meanMs:t?n/t:0,p95Ms:e[Math.ceil(.95*t)-1]??0,cpuMs:this.cpu,gpuMs:this.gpu,jsHeapBytes:s??null}}}function jt(r,e=r){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d")}function os(r){const e=new As(r.canvas);return e.colorSpace=gt,e.wrapS=e.wrapT=rn,e.anisotropy=4,e}function Zh(r,e){const{width:t,height:n}=r.canvas,i=r.getImageData(0,0,t,n).data,s=new Uint8Array(i.length),o=e/76;for(let c=0;c<n;c++){const l=(c-1&n-1)*t*4,h=c*t*4,u=(c+1&n-1)*t*4;for(let f=0;f<t;f++){const d=f*4,p=(f-1&t-1)*4,v=(f+1&t-1)*4,g=i[l+p],m=i[l+v],T=i[u+p],M=i[u+v],_=(g+T+2*i[h+p]-m-M-2*i[h+v])*o,A=(T+M+2*i[u+d]-g-m-2*i[l+d])*o,E=127/Math.sqrt(1+_*_+A*A);s[h+d]=128+_*E,s[h+d+1]=128+A*E,s[h+d+2]=128+E,s[h+d+3]=255}}const a=new Bi(s,t,n);return a.wrapS=a.wrapT=rn,a.flipY=!0,a.magFilter=It,a.minFilter=En,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}function Tv(){let r=484;const e=()=>((r=Math.imul(1664525,r)+1013904223|0)>>>0)/4294967296,t=jt(1024);for(let x=4;x<=1024;x*=2){const y=jt(x+2),w=y.createImageData(x+2,x+2),b=Array.from({length:x*x},()=>e()*255);for(let S=0;S<x+2;S++)for(let N=0;N<x+2;N++){const H=(S*(x+2)+N)*4,z=b[S%x*x+N%x];w.data[H]=w.data[H+1]=w.data[H+2]=z,w.data[H+3]=255}y.putImageData(w,0,0),t.globalAlpha=x===4?1:x>=512?.25:.2,t.drawImage(y.canvas,1,1,x,x,0,0,1024,1024)}function n(x,y=1){const w=x.canvas.width,b=x.canvas.height;x.save(),x.globalCompositeOperation="overlay",x.globalAlpha=y,x.drawImage(t.canvas,0,0,w,b),x.globalCompositeOperation="source-over";for(let S=0;S<w*b/128;S++)x.fillStyle=S%3?"#2d2117":"#fff6d1",x.globalAlpha=e()*.26*y,x.fillRect(e()*w,e()*b,1+e()**5*10,1+e()**8*4);x.restore()}function i(x,y,w,b,S,N){for(let H=0;H<N;H++){const z=y+e()*b,$=1+e()**3*12,V=S*e()**2,Q=x.createLinearGradient(z,w,z,w+V);Q.addColorStop(0,"rgba(42,29,17,"+(.02+e()*.34)+")"),Q.addColorStop(1,"rgba(40,29,22,0)"),x.fillStyle=Q,x.fillRect(z,w,$,V)}}function s(x,y,w,b,S,N){x.fillStyle=y,x.fillRect(w,b,S,N)}function o(x,y,w,b,S,N){const H=x.createLinearGradient(y,w,y+b,w);N.forEach((z,$)=>H.addColorStop($/(N.length-1),z)),x.fillStyle=H,x.fillRect(y,w,b+.25,S)}function a(x,y,w,b,S,N){x.font="700 "+S+'px "Barlow Condensed", Impact, sans-serif',x.fillStyle=N,x.fillText(y,w,b)}function c(x,y=0,w=0){const b=os(x),S=new Ot({map:b,roughness:.83-w*.4,metalness:w,vertexColors:!0});return y&&x.canvas.width>=1024?S.normalMap=Zh(x,y):y&&(S.bumpMap=b,S.bumpScale=y),S}function l(x){const y=jt(1024);if(s(y,x?"#c1bcb1":"#97958e",0,0,1024,1024),x){s(y,"#33545b",0,600,1024,424),s(y,"#d2a357",0,560,1024,22),s(y,"#525150",0,966,1024,58);for(let S=0;S<1024;S+=512)for(let N=0;N<1024;N+=256){s(y,"#524b433e",S,N,512,3),s(y,"#f5f6e973",S,N+3,512,2),s(y,"#524b433e",S,N,3,256),s(y,"#f5f6e95c",S+3,N,2,256),i(y,S,N,512,180,39);for(const H of[S+40,S+472])for(const z of[N+42,N+214])y.beginPath(),y.arc(H,z,6,0,Math.PI*2),y.fillStyle="#20212566",y.fill()}const b=y.createLinearGradient(0,0,0,1024);b.addColorStop(0,"#1f1c176e"),b.addColorStop(.27,"#1f1c1700"),b.addColorStop(.8,"#1f1c1700"),b.addColorStop(1,"#100e0ac4"),y.fillStyle=b,y.fillRect(0,0,1024,1024)}else{for(let b=0;b<2;b++){y.save(),b&&(y.translate(1024,0),y.rotate(Math.PI/2)),s(y,"#29272238",0,0,1024,9),s(y,"#292722c0",0,0,1024,3),s(y,"#f4edd993",0,4,1024,2);for(let S=0;S<150;S++){const N=e()*1024;s(y,"#29272255",N,0,e()*9,e()*11)}for(let S=0;S<3;S++){let N=e()*1024,H=0;y.strokeStyle="#19171480";for(let z=0;z<20;z++)y.lineWidth=(1-z/20)*2.7,y.beginPath(),y.moveTo(N,H),N+=e()*32-16,H+=e()*20-3,y.lineTo(N,H),y.stroke()}y.restore()}for(let b=0;b<680;b++){const S=e()*1024,N=e()*1024;y.strokeStyle=b%2?"#1010141a":"#ffffff30",y.lineWidth=.5+e()*1.8,y.beginPath(),y.moveTo(S,N),y.lineTo(S+e()*85-42,N+e()*160-80),y.stroke()}for(let b=0;b<42;b++){const S=e()*1024,N=e()*1024,H=y.createRadialGradient(S,N,1,S,N,e()*86+4);H.addColorStop(0,"#352c1f35"),H.addColorStop(1,"#25211f00"),y.fillStyle=H,y.fillRect(S-95,N-95,190,190)}}n(y,.87);const w=c(y,x?.13:.086);return x||(w.roughness=.69),w}function h(){const x=jt(512);for(let y=0;y<512;y+=32){o(x,y,0,32,512,["#5c5b56","#91918b","#b9b9b4","#b9b9b4","#b9b9b4","#82827b","#646361"]);for(const w of[14,491])s(x,"#31261d94",y+13,w,4,4)}return i(x,0,0,512,462,210),n(x),c(x,.17,.19)}function u(){const x=jt(512);return s(x,"#d6d3d0",0,0,512,512),i(x,0,0,512,160,115),n(x),c(x,.07,.32)}function f(x){const y=jt(1024,512);s(y,x?"#48616a":"#98573d",0,0,1024,512);const w=y.createLinearGradient(0,0,0,512);w.addColorStop(0,"#170f0a87"),w.addColorStop(.1,"#6345340d"),w.addColorStop(.69,"#2815050d"),w.addColorStop(1,"#24140794"),y.fillStyle=w,y.fillRect(0,0,1024,512);for(let S=0;S<25;S++){const N=12+40*S;o(y,N,10,40,492,["#10070009","#10070033","#210c0020","#210c0020","#210c0020","#ffffff28","#00000005","#00000000","#00000000"]),s(y,"#30231569",N+4,10,20,6),s(y,"#ffe0a44d",N+4,496,20,4)}const b="#fffbe8ce";y.save(),y.translate(82,170),y.transform(.94,0,-.18,1,0,0);for(let S=0;S<3;S++)s(y,b,S*31,-81,22,80);a(y,x?"BALTIC":"KOVAN",112,0,116,b),y.restore(),a(y,x?"NORTH  MARITIME  GROUP":"FREIGHT  SERVICES",182,210,22,b),a(y,x?"BTNU  520916  8":"KVNU  740611  3",721,60,27,b),a(y,"22G1",721,92,26,b),s(y,"#ffbe27",857,144,64,59),a(y,"2.6",866,185,29,"#1d1a19");for(let S=0;S<2;S++)i(y,0,0,1024,450,360),y.translate(1024,512),y.rotate(Math.PI);for(let S=0;S<4200;S++){const N=Math.floor(25*e())*40+12+(e()<.5?1:23)+e()*7,H=e()<.65?e()**3*475:512-e()**3*195,z=1+e()**4*3,$=1+e()**5*18;s(y,"#e1ccb454",N+.6,H+1,z,$),s(y,S%2?"#4c2119a3":"#35251ca2",N,H,z,$)}return n(y,.58),c(y,.042,.21)}function d(){const x=jt(512);for(let y=0;y<512;y+=64){s(x,["#ae8355","#af906a","#b89264","#bf976e"][e()*4|0],0,y,512,64);for(let w=0;w<130;w++)s(x,w%3?"#2512091c":"#fff6d121",e()*512-55,y+e()*64,e()*190,1+e()**5*3);s(x,"#412b1c",0,y,512,3),s(x,"#e7c893",0,y+4,512,2)}return n(x),c(x,.2)}const p=jt(1024);function v(x,y,w,b){s(p,y,0,x,1024,256),a(p,w,38,x+128+b*.35,b,"#f7efd9")}v(0,"#21383d","08",260),a(p,"TERMINAL",411,110,88,"#ffbf5f"),a(p,"INTERMODAL",412,202,75,"#e8e0ce"),v(256,"#ab441b","OVERHEAD   /   08",99),v(512,"#1d393e","TRANSFER    ››",115),s(p,"#e4a52f",0,768,1024,256),p.fillStyle="#262722";for(let x=-240;x<1024;x+=240)p.beginPath(),p.moveTo(x,1024),p.lineTo(x+120,1024),p.lineTo(x+310,768),p.lineTo(x+190,768),p.fill();n(p,.92);for(let x=0;x<6800;x++){const y=e()*1024,w=e()<.5?768+e()**3*243:1024-e()**3*237;s(p,x%2?"#665945a8":"#918577b8",y,w,e()*12+1,e()**4*17+1)}const g=jt(512);s(g,"#d2a355",0,0,512,512),g.globalCompositeOperation="destination-out";for(let x=0;x<14900;x++){const y=e()**2*258;s(g,"#000000ee",e()*512,e()<.5?y:512-y,1+e()**6*10,1+e()**6*33)}const m=jt(128);for(let x=0;x<64;x++)m.fillStyle="rgba(13,10,6,"+(.033+x*x*22e-6)+")",m.beginPath(),m.roundRect(x,x,128-2*x,128-2*x,Math.max(1,24-x)),m.fill();const T=jt(128),M=T.createRadialGradient(64,64,0,64,64,64);M.addColorStop(0,"#fffce99f"),M.addColorStop(.24,"#fffce934"),M.addColorStop(1,"#fffce900"),T.fillStyle=M,T.fillRect(0,0,128,128);const _=jt(1024);for(const x of[49,166])for(let y=0;y<104;y++){const w=y*9.8;_.save(),_.translate(w,x+24*Math.sin(3.6*w/1024)),_.globalAlpha=Math.sin(Math.PI*y/104)*(.17+e()*.21);for(let b=0;b<3;b++)s(_,"#201c16",0,b*9,11,8),s(_,"#16120c",1,b*9,6,8);_.restore()}function A(x,y,w,b,S){for(let N=0;N<b;N++){const H=w+e()*1.53-.765,z=x+Math.cos(H)*9,$=y+Math.sin(H)*9;if(z<2||z>1020||$<264||$>505)return;for(let V=1;V>=0;V--)_.strokeStyle=V?"#e1d8cb78":"#2e2b24ca",_.lineWidth=Math.max(.4,S*(1-N/b)),_.beginPath(),_.moveTo(x,y+V*2),_.lineTo(z,$+V*2),_.stroke();e()<.074&&S>1.3&&A(x,y,w+(e()<.5?-1:1)*.85,16,S*.5),x=z,y=$}}A(473,374,0,68,3.42),A(473,374,Math.PI,68,3.42);for(let x=0;x<375;x++){const y=512+(e()+e()-1)*396,w=640+(e()+e()-1)*89;_.fillStyle=x<300?"#1b171011":"#261e128c",_.beginPath(),_.ellipse(y,w,x<300?12+e()*64:e()*5,1+e()*(x<300?21:2),e()*.28,0,Math.PI*2),_.fill()}a(_,"08  /  TRANSFER",36,936,112,"#fbf5dad6"),_.globalCompositeOperation="destination-out";for(let x=0;x<15e3;x++)s(_,"#000000b2",e()*1024,e()*1024,e()*8+1,e()*2+1);const E=jt(512);s(E,"#a0afa9",0,0,512,512);for(let x=0;x<4;x++)for(let y=0;y<7;y++){const w=y*512/7,b=x*128;s(E,["#abb8bc","#72888e","#bfbfb1","#96a8aa","#c3c8c6","#8b9e9d"][e()*6|0],w,b,74,128);const S=E.createLinearGradient(w,b,w+10,b+128);S.addColorStop(0,"#362e2687"),S.addColorStop(.14,"#6c614b11"),S.addColorStop(.63,"#f5f3d230"),S.addColorStop(1,"#57422d75"),E.fillStyle=S,E.fillRect(w,b,74,128);for(let N=0;N<8;N++)s(E,"#443e302c",w+N,b,1,128)}const P=jt(512);s(P,"#f5f2ec",0,0,512,512);for(let x=0;x<512;x+=3)s(P,"#57534528",x,0,1,512),s(P,"#342d2424",0,x,512,1);i(P,0,0,512,168,57),n(P,.88);const I=c(P);I.normalMap=Zh(P,.09),n(E,.87);for(let x=0;x<4;x++)i(E,0,x*128,512,80,99),s(E,"#746f6561",0,x*128,512,5),s(E,"#574d3e23",0,x*128+122,512,6);return{canvas:I,wall:l(!0),ground:l(!1),sheet:h(),steel:u(),cargo:[f(!1),f(!0)],wood:d(),sign:c(p),lightMap:os(T),line:new ui({map:os(g),alphaTest:.45,vertexColors:!0}),ao:new Ft({map:os(m),depthWrite:!1,transparent:!0,opacity:.8}),wear:new ui({map:os(_),depthWrite:!1,transparent:!0}),bright:new Ft({vertexColors:!0}),glass:new Ft({map:os(E),vertexColors:!0,side:Vt})}}function pl(r){const e=new Map,t=new ei,n=new An,i=new Map,s=new Oe,o=new Rt,a=new gn,c=new k,l=new k,h=new k(0,1,0);function u(A,E,P,I,x,y,w,b,S,N,H,z=0){e.has(E)||e.set(E,{pos:[],norm:[],uv:[],color:[],idx:[]});const{pos:$,norm:V,uv:Q,color:B,idx:D}=e.get(E),j=$.length/3,ce=A.attributes;s.set(P);const _e=ce.position.count;for(let le=0;le<_e;le++){c.set(ce.position.getX(le)*w,ce.position.getY(le)*b,ce.position.getZ(le)*S).applyQuaternion(o),l.set(ce.normal.getX(le),ce.normal.getY(le),ce.normal.getZ(le)).applyQuaternion(o),$.push(c.x+I,c.y+x,c.z+y),V.push(l.x,l.y,l.z),Q.push(ce.uv.getX(le)*N,ce.uv.getY(le)*H+z);const R=E.type==="MeshStandardMaterial"?(.66+.34*Math.min(1,Math.max(0,(c.y+x)/1.1)))*(.9+l.y*.1):1;B.push(s.r*R,s.g*R,s.b*R)}for(let le=0;le<A.index.count;le++)D.push(j+A.index.getX(le))}function f(A,E,P,I,x,y,w,b,S=0,N=1,H=1,z=0,$=0){o.setFromEuler(a.set($,S,z,"YXZ")),u(t,A,E,P,I,x,y,w,b,N,H)}function d(A,E,P,I,x,y,w,b=0,S=1,N=1,H=0,z=0,$=0){o.setFromEuler(a.set(z,b,$,"YXZ")),u(n,A,E,P,I,x,y,w,1,S,N,H)}const p=new An(1,1,100,1),v=p.getAttribute("position");for(let A=0;A<v.count;A++){const E=A%101,P=((E>>2)*40+[12,17,31,36][E%4])/1024,I=E===0?0:E===100?1:P;v.setXYZ(A,(I-.5)*5.88,v.getY(A)*2.39,E%4===1||E%4===2?-.021:.016),p.attributes.uv.setX(A,I)}p.computeVertexNormals();function g(A,E,P,I,x){o.setFromEuler(a.set(0,x,0)),u(p,A,16777215,E,P,I,1,1,1,1,1)}function m(A,E,P,I,x,y,w){c.set(x[0]-I[0],x[1]-I[1],x[2]-I[2]);const b=c.length();o.setFromUnitVectors(h,c.normalize()),u(A,E,P,(I[0]+x[0])/2,(I[1]+x[1])/2,(I[2]+x[2])/2,y,b,w,1,Math.max(1,b/4))}function T(A,E,P,I,x,y=x){m(t,A,E,P,I,x,y)}function M(A,E,P,I,x,y=10){y===10&&x<.05&&(y=6),i.has(y)||i.set(y,new xs(1,1,1,y)),m(i.get(y),A,E,P,I,x,x)}function _(){for(const[A,E]of e){const P=new dt;P.setAttribute("position",new Xe(E.pos,3)),P.setAttribute("normal",new Xe(E.norm,3)),P.setAttribute("uv",new Xe(E.uv,2)),P.setAttribute("color",new Xe(E.color,3)),P.setIndex(E.idx);const I=new ot(P,A);I.castShadow=A.type==="MeshStandardMaterial",I.receiveShadow=A.type!=="MeshBasicMaterial",I.matrixAutoUpdate=!1,I.name="Terminal 08 / static",r.add(I)}e.clear()}return{box:f,face:d,tube:M,bar:T,flush:_,cladding:g}}const Ev=""+new URL("concrete_floor_worn_001_diff-BBLiOlyM.jpg",import.meta.url).href,wv=""+new URL("concrete_floor_worn_001_nor_gl-CXvJtMJ2.jpg",import.meta.url).href,Av=""+new URL("concrete_floor_worn_001_rough-BYlVzqU9.jpg",import.meta.url).href,Rv=""+new URL("concrete_wall_007_diff-ByYU_6U_.jpg",import.meta.url).href,Cv=""+new URL("concrete_wall_007_nor_gl-Bb6OZbpF.jpg",import.meta.url).href,Pv=""+new URL("concrete_wall_007_rough-B843EbYt.jpg",import.meta.url).href,Iv=""+new URL("rusty_metal_04_diff-O7NrTTU6.jpg",import.meta.url).href,Lv=""+new URL("rusty_metal_04_nor_gl-BGwlv__r.jpg",import.meta.url).href,Dv=""+new URL("rusty_metal_04_rough-DulCR1Fu.jpg",import.meta.url).href,Nv=""+new URL("weathered_brown_planks_diff-Ct6MKE1C.jpg",import.meta.url).href,Uv=""+new URL("weathered_brown_planks_nor_gl-Clg1GjXj.jpg",import.meta.url).href,Fv=""+new URL("weathered_brown_planks_rough-C9edf-i7.jpg",import.meta.url).href,Ov=()=>new Promise(r=>requestAnimationFrame(()=>r()));async function Bv(r,e){const t=Object.assign({"../generated/scans/concrete_floor_worn_001_diff.jpg":Ev,"../generated/scans/concrete_floor_worn_001_nor_gl.jpg":wv,"../generated/scans/concrete_floor_worn_001_rough.jpg":Av,"../generated/scans/concrete_wall_007_diff.jpg":Rv,"../generated/scans/concrete_wall_007_nor_gl.jpg":Cv,"../generated/scans/concrete_wall_007_rough.jpg":Pv,"../generated/scans/rusty_metal_04_diff.jpg":Iv,"../generated/scans/rusty_metal_04_nor_gl.jpg":Lv,"../generated/scans/rusty_metal_04_rough.jpg":Dv,"../generated/scans/weathered_brown_planks_diff.jpg":Nv,"../generated/scans/weathered_brown_planks_nor_gl.jpg":Uv,"../generated/scans/weathered_brown_planks_rough.jpg":Fv}),n=new cl,i=[[r.ground,"concrete_floor_worn_001",.75,.57,.65],[r.wood,"weathered_brown_planks",.81,.69,.83],[r.wall,"concrete_wall_007",.46,.67,.85],[r.steel,"rusty_metal_04",.24,.32,.85]];for(const[s,o,a,c,l]of i){try{const[h,u,f]=await Promise.all(["diff","nor_gl","rough"].map(m=>n.loadAsync(t["../generated/scans/"+o+"_"+m+".jpg"]))),d=s.map,p=document.createElement("canvas");p.width=p.height=h.image.width;const v=p.getContext("2d");v.drawImage(d.image,0,0,p.width,p.height),v.globalAlpha=a,v.drawImage(h.image,0,0);const g=new As(p);g.colorSpace=gt;for(const m of[g,u,f])m.wrapS=m.wrapT=rn,m.anisotropy=m===g?4:2,m.needsUpdate=!0;d.dispose(),s.normalMap?.dispose(),h.dispose(),s.map=g,s.normalMap=u,s.normalScale.setScalar(c),s.roughnessMap=f,s.roughness=l,s.bumpMap=null,s.needsUpdate=!0,e()}catch{console.warn("Using the base surface for "+o)}await Ov()}}function kv(r){const{box:e,face:t,tube:n,bar:i,flush:s}=pl(r);let o=73121;const a=()=>((o=Math.imul(o,1664525)+1013904223|0)>>>0)/4294967296,c=Math.PI/2,l=16777215;function h(S,N){const H=document.createElement("canvas");return H.width=S,H.height=N,H.getContext("2d")}function u(S,N=!1){const H=new As(S.canvas);return H.colorSpace=gt,H.anisotropy=4,N&&(H.wrapS=H.wrapT=rn),H}const f=h(512,1536);for(let S=0;S<6;S++){let N=function(B,D,j,ce,_e){f.fillStyle=B,f.fillRect(D,j,ce,_e)},H=function(B,D,j,ce,_e,le){f.font="900 "+_e+"px Arial, sans-serif",f.textAlign="center",f.fillStyle=B,f.fillText(D,j,ce,le)};f.save(),f.translate(0,S*256);const z="#1e2826",$="#f8f3db",V="#eeb33c",Q="#a4331d";if(S<4){const B=S===0||S===3,D=B?V:$,j=B?z:S===2?"#1a504d":Q;N(D,0,0,512,256),f.strokeStyle=z,f.lineWidth=6,f.strokeRect(9,9,494,238),N(j,17,17,478,89),H(D,["CAUTION","DANGER","NOTICE","WARNING"][S],256,89,84,432),H(z,["FORKLIFT TRAFFIC","HIGH VOLTAGE","DISPATCH OFFICE","MOVING CRANE"][S],256,171,61,448),H(z,["KEEP TO MARKED WALKWAYS","AUTHORISED ACCESS ONLY","SIGN IN BEFORE ENTRY","KEEP LOADING BAY CLEAR"][S],256,217,35,445);for(const ce of[23,489])for(const _e of[25,231])N("#503725",ce-3,_e-4,8,10),N("#939487",ce-2,_e-3,6,5)}else if(S===4){N("#e7dfc2",0,0,512,256),H(z,"WAYBILL    /    08   24B",256,41,28,417);for(let B=0;B<13;B++){N("#878478",29,52+B*14,450,2);for(let D=0;D<4;D++)a()<.68&&N("#625e58",34+D*109,56+B*14,22+a()*62,6)}f.translate(381,144),f.rotate(-.16),f.strokeStyle=Q,f.lineWidth=4,f.strokeRect(-85,-26,170,52),H(Q,"RECEIVED",0,14,34,153)}else{N("#977551",0,0,512,256);for(let B=0;B<256;B+=4)N("#7d5f42",0,B,512,1);N("#b89b75",141,0,58,256),N("#e1d6ba",274,42,149,112);for(let B=0;B<38;B++)N(z,287+B*3,62,a()*2+.7,54);H(z,"703-885-08",349,138,20,123)}f.restore()}for(let S=0;S<27e3;S++){const N=a()*512,H=a()*1536,z=Math.min(N,512-N,H%256,256-H%256);f.fillStyle=a()<.64?"#3f382f4c":"#fcf4d936";const $=(z<12?13:3)*a();f.fillRect(N,H,$,a()*$)}const d=new ui({map:u(f),vertexColors:!0}),p=new ui({vertexColors:!0}),v=h(256,128);v.fillStyle="#cab797",v.fillRect(0,0,256,128);for(let S=0;S<1500;S++)v.fillStyle=a()<.4?"#fff1c831":"#36291a32",v.fillRect(a()*300-50,a()*128,a()*53,.3+a()*1.8);const g=new ui({map:u(v),vertexColors:!0});function m(S,N,H,z,$,V){t(d,l,N,H,z,V,V*.5,$,1,.165,(5-S)/6+8e-4)}const T=h(256,256);for(const S of[-1,1])for(let N=-256;N<=512;N+=64)T.beginPath(),T.moveTo(N,0),T.lineTo(N+S*256,256),T.strokeStyle="#212621",T.lineWidth=3.2,T.stroke(),T.strokeStyle="#777e76",T.lineWidth=1,T.stroke();const M=new Ft({map:u(T,!0),vertexColors:!0,transparent:!0,depthWrite:!1}),_=h(512,256);for(let S=0;S<290;S++){const N=59+a()*394,H=(N-256)*.18+(a()-.5)*43,z=(.45+.52*a())*(209-95*Math.abs(N-256)/205),$=["#443e27","#616033","#8b8144","#b3a864","#7c8042","#65693c"][a()*6|0];_.strokeStyle=$,_.lineWidth=a()*2+1,_.beginPath(),_.moveTo(N,256),_.quadraticCurveTo(N,256-z*.62,N+H,256-z),_.stroke(),_.fillStyle=$;for(let V=0;V<7;V++){const Q=.24+V*.112,B=N+H*Q*Q,D=256-z*Q,j=V%2?1:-1;_.beginPath(),_.moveTo(B,D),_.lineTo(B+7*j,D-4),_.lineTo(B+(11+a()*12)*j,D-19),_.lineTo(B+3*j,D-9),_.fill()}}const A=new ui({map:u(_),vertexColors:!0,alphaTest:.46,side:Vt}),E=h(64,64),P=E.createRadialGradient(32,32,2,32,32,32);P.addColorStop(0,"#241f15bb"),P.addColorStop(.6,"#241f1566"),P.addColorStop(1,"#241f1500"),E.fillStyle=P,E.fillRect(0,0,64,64);const I=new Ft({map:u(E),transparent:!0,depthWrite:!1,vertexColors:!0}),x=h(512,512);x.fillStyle="#ab9575",x.fillRect(0,0,512,512);for(let S=0;S<18e3;S++){const N=S<600?8+a()*25:a()*3;x.fillStyle=a()<.5?"#6c654540":"#eeddb144",x.beginPath(),x.ellipse(512*a(),512*a(),N,N*.56,a()*6,0,Math.PI*2),x.fill()}const y=new ui({map:u(x,!0),vertexColors:!0}),w=6052690,b=2368543;for(const S of[-1,1]){const N=-S*c,H=S<0?0:Math.PI;for(const V of[-1,1]){m(V===1?2:1,S*18.276,1.67,8.12*V,N,.79),m(V===1?3:0,S*18.275,1.82,V*21.24,N,1.27),m(0,V*6.93,1.59,S*26.39,H,1.01),m(V>0?3:1,V*15.68,2.48,S*26.39,H,1.34),e(p,4738633,V*15.68,1.25,S*26.29,1.04,1.23,.22),e(p,7830121,V*15.68,1.25,S*26.159,.99,1.16,.05);for(let B=0;B<6;B++)e(p,b,V*15.68,.75+B*.041,S*26.127,.71,.015,.016);for(const B of[15.39,15.5])n(p,w,[B*V,1.86,S*26.26],[B*V,4.97,S*26.26],.038,6);m(1,V*15.68,1.43,S*26.122,H,.48);const Q=22.93*V;for(const B of[-1,1])e(g,9864824,S*17.67,.047,Q+B*.41,.83,.086,.077,c);for(let B=-2;B<=2;B++){const D=B===V*S;e(g,D?13742220:12957612,S*(17.68+B*.16),.103,Q+(D?.28:0),D?.51:1.13,.046,.136,c+(D?.13:.012))}e(g,11905692,S*17.32,.147,Q+.32,.87,.037,.107,c+V*.38)}for(const[V,Q]of[[-10,-14],[2,12.5],[-4,2.45],[9.1,14.7],[-16.6,1.2],[16,6.4],[2,24.8],[-13.1,19.8],[11.8,-5.4]])for(let B=0;B<4;B++){const D=B===0&&a()<.78,j=D?.33+a()*.29:.127+a()*.19,ce=V*S+a()*1.39-.7,_e=Q*S+a()*1.39-.7,le=a()*6.28;t(p,5327933,ce+.008,.017+B*.002,_e+.007,j*1.03,j*.711,le,1,1,0,-c),t(d,D?11840927:13947339,ce,.018+B*.002,_e,j,j*.697,le,1,.163,(D?0:1)/6+.001,-c)}t(y,14013129,S*38.4,-.035,0,33,58,0,8,14,0,-c);const z=S*24.3;t(M,l,z,1.11,0,36,2.21,N,58,3.56);for(let V=-6;V<=6;V++)n(p,w,[z,-.05,3*V],[z,2.26,3*V],.046,7),i(p,w,[z,2.19,3*V],[z+S*.25,2.53,3*V],.045),V%3===0&&i(p,w,[z,.1,3*V],[z,2.2,3*V+2.91],.056);for(const V of[.11,2.18,2.36,2.51]){const Q=z+Math.max(0,V-2.19)*.71*S;i(p,w,[Q,V,-18],[Q,V,18],V>2.2?.011:.039)}for(const V of[-7.51,4.48])m(1,z-S*.074,1.56,V,N,.82);for(let V=0;V<58;V++){const Q=a()*32-16,B=S*(V<30?23.5+a()*1.6:31.1+a()*4),D=(V<30?.32:1)+a()*(V<30?1.04:2.88),j=D*(.53+a()*.54),ce=D*(1.32+.6*a());for(const _e of[-1,1])t(A,a()<.4?14407867:10005636,B,j*.48-.05,Q,ce,j,N+_e*a()*.9);t(I,l,B,-.029,Q,ce*1.1,ce*1.3,N,1,1,0,-c)}const $=S*30.95;for(const V of[-17,-2,13]){n(p,6378824,[$,-.05,V],[$,6.86,V],.128,9);for(const Q of[5.2,6.47]){e(p,w,$,Q,V,2.18,.11,.13);for(const B of[-1,1]){i(p,b,[$,Q-.64,V],[$+B*.74,Q,V],.055);for(const j of[.115,.204])e(p,9277304,$+B*.91,Q+j,V,.15,.071,.15);if(V===13)continue;const D=j=>[$+B*.91,Q+.21-4*j*(1-j)*(.76+.14*B),V+15*j];for(let j=0;j<11;j++)i(p,b,D(j/11),D((j+1)/11),.026)}}}}s()}const ml=[{x:0,z:0,w:6.08,d:2.44,h:2.58,kind:"freight",style:0}];for(const r of[-1,1]){const e=(t,n,i,s,o,a,c=0)=>ml.push({kind:t,x:n*r,z:i*r,w:s,d:o,h:a,style:c});e("freight",-6,-16.45,6.08,2.44,2.58,r===1?0:1),e("crates",-10.04,-16.22,2,1.92,1.14),e("barrier",4.9,-16.5,4.5,1.08,1.08),e("crates",12.62,-17.55,3.55,1.74,2.36),e("drums",14.91,-17.34,1.1,1.1,.98,r===1?0:1),e("freight",-13.65,-9.55,2.44,6.08,5.16,r===1?1:0),e("drums",-11.75,-8.2,1.25,2.4,.98),e("crates",-.62,-10.25,3.64,1.84,2.38),e("crates",1.99,-10.13,1.57,1.56,1.16),e("freight",10,-9.16,2.44,6.08,2.58,1),e("crates",4.85,-5.45,3.45,1.77,1.17),e("crates",-6.42,-5.05,3.48,1.75,2.35),e("drums",-4.18,-5.06,.94,.94,.98,1),e("barrier",13.65,0,4.5,1.08,1.08),e("crates",-.65,-2.04,1.44,1.53,1.16)}const ff=ml.map(({x:r,z:e,w:t,d:n,h:i})=>({x:r,z:e,w:t,d:n,h:i}));class zv extends Ps{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xv(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=er.extractUrlBase(e);o=er.resolveURL(l,this.path)}else o=er.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new nf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===df){try{o[$e.KHR_BINARY_GLTF]=new ox(e)}catch(u){i&&i(u);return}s=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new xx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new Gv;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new ax(s,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new cx;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new lx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Hv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vv{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Wt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xp(h),l.distance=u;break;case"spot":l=new _p(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ln(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Gv{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){const i=[];e.color=new Oe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(i)}}class Wv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Xv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(s)}}class jv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class qv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Yv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Kv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Zv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],Wt),Promise.all(s)}}class Jv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class $v{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(s)}}class Qv{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class ex{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class tx{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class nx{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class ix{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class sx{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class rx{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==fn.TRIANGLES&&l.mode!==fn.TRIANGLE_STRIP&&l.mode!==fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const v=new je,g=new k,m=new Rt,T=new k(1,1,1),M=new Tc(p.geometry,p.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&T.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,v.compose(g,m,T));for(const _ in c)if(_==="_COLOR_0"){const A=c[_];M.instanceColor=new bc(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,c[_]);ut.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const df="glTF",Ws=12,Jh={JSON:1313821514,BIN:5130562};class ox{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==df)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ws,s=new DataView(e,Ws);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Jh.JSON){const l=new Uint8Array(e,Ws+o,a);this.content=n.decode(l)}else if(c===Jh.BIN){const l=Ws+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ax{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Pc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Pc[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=fs[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(d)},a,l,Wt,f)})})}}class cx{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class lx{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class pf extends yr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,v=p-l,g=-2*d+3*f,m=d-f,T=1-g,M=m-f+u;for(let _=0;_!==a;_++){const A=o[v+_+a],E=o[v+_+c]*h,P=o[p+_+a],I=o[p+_]*h;s[_]=T*A+M*E+g*P+m*I}return s}}const hx=new Rt;class ux extends pf{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return hx.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$h={9728:Gt,9729:It,9984:vu,9985:ao,9986:qs,9987:En},Qh={33071:fi,33648:_o,10497:rn},Ta={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fx={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},Ea={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),r.DefaultMaterial}function Ti(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ln(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function px(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function mx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gx(r){let e;const t=r.extensions&&r.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wa(t.attributes):e=r.indices+":"+wa(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+wa(r.targets[n]);return e}function wa(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ic(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _x(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const vx=new je;class xx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Hv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new cl(this.options.manager):this.textureLoader=new Mp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ti(s,a,i),Ln(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(er.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ta[i.type],a=fs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Lt(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Ta[i.type],l=fs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(d&&d!==u){const m=Math.floor(f/d),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(T);M||(v=new l(a,m*d,i.count*d/h),M=new Fu(v,d/h),t.cache.add(T,M)),g=new fr(M,c,f%d/h,p)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new Lt(v,c,p);if(i.sparse!==void 0){const m=Ta.SCALAR,T=fs[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new T(o[1],M,i.sparse.count*m),E=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,I=A.length;P<I;P++){const x=A[P];if(g.setX(x,E[P*c]),c>=2&&g.setY(x,E[P*c+1]),c>=3&&g.setZ(x,E[P*c+2]),c>=4&&g.setW(x,E[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=$h[f.magFilter]||It,h.minFilter=$h[f.minFilter]||En,h.wrapS=Qh[f.wrapS]||rn,h.wrapT=Qh[f.wrapT]||rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==It,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){const g=new bt(v);g.needsUpdate=!0,f(g)}),t.load(er.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ln(u,o),u.userData.mimeType=o.mimeType||_x(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[$e.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ku,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Bu,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ot}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){const u=i[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Vt);const h=s.alphaMode||Ea.OPAQUE;if(h===Ea.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ea.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ge(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ft){const u=s.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],Wt)}return s.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,gt)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Ln(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ti(i,u,s),u})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return eu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=gx(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=eu(new dt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?dx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],g=o[d];let m;const T=l[d];if(g.mode===fn.TRIANGLES||g.mode===fn.TRIANGLE_STRIP||g.mode===fn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Sc(v,T):new ot(v,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===fn.TRIANGLE_STRIP?m.geometry=Yh(m.geometry,wu):g.mode===fn.TRIANGLE_FAN&&(m.geometry=Yh(m.geometry,vc));else if(g.mode===fn.LINES)m=new S0(v,T);else if(g.mode===fn.LINE_STRIP)m=new $c(v,T);else if(g.mode===fn.LINE_LOOP)m=new b0(v,T);else if(g.mode===fn.POINTS)m=new zu(v,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mx(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ln(m,s),g.extensions&&Ti(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Ti(i,u[0],s),u[0];const f=new sn;s.extensions&&Ti(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Fi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Uo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ln(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new je;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,T=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",T)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let M=0,_=f.length;M<_;M++){const A=f[M],E=d[M],P=p[M],I=v[M],x=g[M];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const y=n._createAnimationTracks(A,E,P,I,x);if(y)for(let w=0;w<y.length;w++)m.push(y[w])}const T=new lp(s,void 0,m);return Ln(T,i),T})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vx)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Zc:l.length>1?h=new sn:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ln(h,s),s.extensions&&Ti(n,h,s),s.matrix!==void 0){const u=new je;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new sn;n.name&&(s.name=i.createUniqueName(n.name)),Ln(s,n),n.extensions&&Ti(t,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof mn||f instanceof bt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];ai[s.path]===ai.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ai[s.path]){case ai.weights:l=Ms;break;case ai.rotation:l=Ss;break;case ai.translation:case ai.scale:l=bs;break;default:n.itemSize===1?l=Ms:l=bs;break}const h=i.interpolation!==void 0?fx[i.interpolation]:lr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+ai[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ic(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ss?ux:pf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function yx(r,e,t){const n=e.attributes,i=new On;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){const h=Ic(fs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new k,c=new k;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=Ic(fs[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function eu(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=Pc[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return et.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Ln(r,e),yx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?px(r,e.targets,t):r})}const Lc=Math.PI/2;function Mx(){const r=document.createElement("canvas");r.width=1024,r.height=2048;const e=r.getContext("2d"),t="#ede5cb",n="#253936",i="#bc522a";function s(a,c,l,h,u,f=t){e.font="bold "+h+'px "Barlow Condensed",Arial,sans-serif',e.fillStyle=f,e.fillText(a,c,l,u)}for(let a=0;a<8;a++){if(e.save(),e.translate(0,256*a),e.fillStyle=a<2?a?i:n:a===2?"#d79b33":a===3?"#625847":t,e.fillRect(0,0,1024,256),a<2)e.strokeStyle=t,e.lineWidth=6,e.strokeRect(14,14,996,228),s(a?"B":"A",47,205,212,144),s(a?"DISPATCH":"RECEIVING",221,137,133,553),s(a?"SOUTH DOCK   /   05 – 08":"NORTH DOCK   /   01 – 04",227,207,52,527),e.fillStyle=t,e.beginPath(),e.moveTo(820,112),e.lineTo(905,42),e.lineTo(985,112),e.lineTo(945,112),e.lineTo(945,207),e.lineTo(865,207),e.lineTo(865,112),e.fill();else if(a===2)s("CLEARANCE",32,111,104,367,n),s("AT BRIDGE",33,212,98,342,n),s("4.2 m",450,208,219,540,n);else if(a===3)s("08",25,222,260,227),s("TRANSFER HALL",283,145,135,706),s("PORT AUTHORITY     •     2004",287,219,56,687,"#ffcf79");else{e.fillStyle=n,e.fillRect(0,0,190,256),s(["↑↑","08","↑↑","04"][a-4],15,187,128,153),s(["NO STEP","HANDLE WITH CARE","INSPECTED","KEEP DRY"][a-4],214,112,104,541,n),s("T08    /    04-0"+a+"    •    "+(83126+113*a),220,203,59,524,n);for(let c=0;c<39;c++)e.fillRect(770+c*6,39,2+c%4,168)}e.restore()}for(let a=0;a<21e3;a++){const c=a*171.323%1024,l=(a*67.57+a*a*.096)%2048;e.fillStyle=a%2?"#54453151":"#f5dcab3e",e.fillRect(c,l,(a%17===0?16:2)+a%4,1+a%3)}const o=new As(r);return o.colorSpace=gt,o.anisotropy=4,new ui({map:o,vertexColors:!0})}function Sx(r,e,t){const{box:n,face:i,tube:s,bar:o,flush:a}=pl(r),c=e.steel,l=4278342,h=14062908,u=2370088;function f(g,m,T,M,_,A=0,E=_/4){i(t,16777215,m,T,M,_,E,A,1,.123,(7-g)/8+.001)}const d=-8.35,p=.007,v=new Ot({color:4678241,metalness:.33,roughness:.26,vertexColors:!0,emissive:792599});n(c,l,d,4.67,p,2.46,.18,2.18),n(c,h,d,5.06,p,2.25,.68,2.03),n(v,12178648,d,6.035,p,2.16,1.37,1.98),n(c,h,d,6.73,p,2.43,.15,2.17),n(c,u,d,6.84,p,2.52,.084,2.3);for(const g of[-1,1]){for(const m of[-1,1])n(c,h,d+g*1.09,6.03,p+m*.99,.115,1.42,.104),n(c,l,d+g*.395,6.03,p+m*1,.061,1.36,.068),s(c,u,[d+g*1.05,4.4,p+m*.91],[d+g*1.05,4.62,p+m*.91],.058);f(2,d,5.067,p+g*1.021,2.025,g<0?Math.PI:0),n(c,h,d+g*1.09,6.03,p,.065,1.35,.07),n(c,l,d,5.39,p+g*1.027,2.29,.073,.094),o(c,l,[d+.57*g,6.85,p+.79],[d+.57*g,7.71,-1.12],.145),s(c,l,[d+1.37,4.52,p+.31*g],[d+1.37,7.97,p+.31*g],.045)}for(let g=0;g<11;g++)s(c,10001298,[d+1.37,4.7+g*.29,p-.31],[d+1.37,4.7+g*.29,p+.31],.029);for(let g=0;g<12;g++){const m=1.35*g-16,T=M=>[m+M*1.35,6.52-4*M*(1-M)*(.76+.24*Math.cos(g)),-3.51];for(let M=0;M<8;M++)s(c,u,T(M/8),T((M+1)/8),.024,6)}for(const g of[-1,1]){const m=g>0?Math.PI:0;for(const M of[-1,1]){const _=M*(g<0?11.6:11.1),A=g*9.65;if(g===M){for(const P of[-1,1])s(c,u,[_+P*1.59,6.43,A],[_+P*1.59,8.96,A],.025,6);n(c,u,_,5.97,A,4.29,1.17,.124);for(const P of[-1,1])f(g>0?1:0,_,5.97,A+P*.066,4.17,P<0?Math.PI:0,1.06)}f(3,18.007*g,3.48,16.24*M,4.36,-g*Lc,1.22);const E=M*4.82;n(c,l,E,10.07,g*26.12,2.63,2.48,.21),s(c,u,[E,10.07,g*26.02],[E,10.07,g*25.94],1.156,32);for(let P=-4;P<5;P++){const I=Math.sqrt(1.23-(P*.24)**2);o(c,7762538,[E-I,10.07+P*.24,g*25.604],[E+I,10.07+P*.24,g*25.604],.023)}}for(let M=0;M<2;M++){const _=(M?1:-1)*3.25,A=g*18.28;for(let E=0;E<8;E++)n(c,10395282,A-g*.166,3.84+.126*E,_,.092,.022,6.33)}for(let M=-4;M<=4;M++){const _=g*(43+Math.abs(M)*1.95);n(e.sheet,11578016,_,3.08,M*7.3,4.7,6.16,7.31,0,2,1),n(c,6710879,_,6.22,M*7.3,5.15,.19,7.4),n(v,10265754,_-g*2.38,4.57,M*7.3,.1,1.31,7.07);for(let A=-3;A<=3;A++)n(c,l,_-g*2.48,4.57,M*7.3+A*.98,.09,1.4,.062)}for(const M of[-1,1]){const _=g*21.21,A=-g*1.95;i(e.ao,16777215,_+M*.15,.012,A,2.18,4.22,g*.26,1,1,0,-Lc)}const T=g>0?-1:1;for(let M=0;M<8;M++)n(c,l,g*19.43,.004,M*.74*T,.24,.013,.633);for(let M=0;M<5;M++){const _=3.78*g+.38*M;n(e.wood,12888720,g*21,.24,_,2.1,.45,.36),M<4&&n(e.wood,12494992,g*21.1,.699,_,1.87,.458,.352)}f(3,0,5.97,g*25.721,9.94,m,2.48)}a()}async function bx(r,e,t){const n=new URL(""+new URL("depot-BiDdBj9t.glb",import.meta.url).href,import.meta.url).href,{scene:i}=await new zv().loadAsync(n),s=A=>{const E=i.getObjectByName(A),P=E.geometry;return P.userData.factor=E.scale.x,Array.isArray(E.material)||E.material.dispose(),P},o=s("YardLift"),a=s("Impeller"),c=new Ot({vertexColors:!0,map:t.canvas.map,normalMap:t.canvas.normalMap,roughness:.61,metalness:.24}),l=new Ot({vertexColors:!0,side:Vt,roughness:.66,metalness:.26}),h=[];for(const A of[-1,1]){const E=new ot(o,c);E.name="Yard lift",E.scale.setScalar(o.userData.factor*1.13),E.position.set(A*21.21,.016,-A*1.95),E.rotation.y=A*Lc+.23,E.castShadow=E.receiveShadow=!0,r.add(E);for(const P of[-1,1]){const I=new ot(a,l);I.name="Extractor",I.scale.setScalar(a.userData.factor*1.08),I.position.set(P*4.82,10.07,A*25.787),I.rotation.y=A>0?Math.PI:0,h.push(I),r.add(I)}}const u=new je,f=new Oe,d=new Ot({vertexColors:!0,roughness:.94,map:t.canvas.map,normalMap:t.canvas.normalMap});d.normalScale.setScalar(.46);const p=["WaxedCanvas","WaxedCanvasFar"].map(A=>{const E=new Tc(s(A),d,e.length);return E.name=A,E.castShadow=!1,E.receiveShadow=!0,E.instanceMatrix.setUsage(bd),r.add(E),E}),v=new Tc(new ei,new Ft({colorWrite:!1,depthWrite:!1}),e.length);v.name="Canvas shadows",v.castShadow=!0,e.forEach(({x:A,z:E,base:P,w:I,h:x,d:y},w)=>v.setMatrixAt(w,u.makeScale(I*.93,x,y*.93).setPosition(A,P+x/2,E))),r.add(v);const g=[8618346,7370851,10392443,6844264];let m=1/0,T=1/0,M=-1;function _(A,E,P,I){for(let x=0;x<h.length;x++)h[x].rotateZ(I*(x%2?-.8:1.15));if(!(Math.abs(A-m)+Math.abs(E-T)<.78&&M===P)){m=A,T=E,M=P;for(const x of p)x.count=0;for(const x of e){const y=Math.hypot(x.x-A,x.z-E)<[5,9,13,17][P],w=p[y?0:1],b=w.geometry.userData.factor;u.makeScale(b*x.w,b*x.h,b*x.d).setPosition(x.x,x.base,x.z),w.setMatrixAt(w.count,u),w.setColorAt(w.count,f.setHex(g[x.variant%4])),w.count++}for(const x of p)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0,x.computeBoundingSphere())}}_(10,20,2,0),r.userData.updateDepot=_}function Tx(r,e=()=>{}){const{box:t,face:n,bar:i,tube:s,flush:o,cladding:a}=pl(r),c=Tv(),l=Mx(),h=[],u=Math.PI,f=u/2,d=6976371,p=3554105,v=16381415,g=9453097,m=14721585,T=3039340,M=16777215,_=c.steel,A=new k(-.69,1,-.46);r.background=new Oe(14869463),r.fog=new Kc(11842727,.0165),r.add(new sf(14149372,12891032,2.32));const E=new Ts(16768417,6.8);E.name="Afternoon / terminal",E.position.copy(A).multiplyScalar(42),E.castShadow=!0,Object.assign(E.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:114}),E.shadow.camera.updateProjectionMatrix(),E.shadow.mapSize.set(2048,2048),E.shadow.normalBias=.026,E.shadow.bias=-11e-5,E.shadow.radius=1.35,r.add(E);const P=new Ts(14084351,.62);P.position.set(.65,1,.69),r.add(P);function I(R,U,Y,W,G=.015){n(c.ao,M,R,G,U,Y+.82,W+.82,0,1,1,0,-f)}const{glow:x,build:y}=vv(r,c.lightMap);n(c.ground,M,0,0,0,40,56,0,10,14,0,-f);function w(R,U,Y,W,G,se){n(c.wear,M,U,.012,Y,G,se,W,1,.246,.752-R*.25,-f)}for(const R of[-1,1]){w(0,R*1.22,R*16.35,-f+R*.19,15.6,3.7),w(0,R*11.2,R*2.62,R*.27,13.1,3.8),w(0,R*13.45,-R*10.58,f+R*.18,10.4,3.31),w(0,-R*4.78,R*21.44,.06,11.5,3.39),w(3,R*5.74,R*19.1,R>0?0:u,4.38,1.1);for(let U=0;U<10;U++)w(1,R*(U*7.324%15),-22+U*14.2%44,U*.79+R,3.7+U%3,1.33);for(const[U,Y,W]of[[8,17.9,.15],[4.4,8.21,.92],[-3.48,2.15,-.84],[13.59,2.47,.23],[-1.5,19.55,.35],[-14.39,15.74,-.39],[-16.4,6.5,.47]])w(2,R*U,R*Y,W,4.38,1.56);for(const U of[3.12,8.04,15.86])n(c.line,v,R*U,.007,0,.105,52,0,1,12,0,-f);for(let U=-23;U<=23;U+=2.5)n(c.line,14077875,R*11.42,.005,U,.11,1.33,0,1,1,0,-f);for(const U of[20,23.6])n(c.line,v,0,.008,R*U,31.8,.14,0,8,1,0,-f);for(let U=-5;U<=5;U++)n(c.line,15261635,U*.59,.009,R*21.8,.27,2.78,0,1,1,0,-f);for(let U=-2;U<=2;U++)I(R*18,U*10.4,1.8,11.6),I(U*7.2,R*26,9,1.5);for(const U of[-19,-3,5.6,19]){t(c.steel,4473917,R*16.35,.01,U,.35,.02,1.6);for(let Y=0;Y<24;Y++)t(c.steel,1448215,R*16.35,.025,U-.74+.065*Y,.27,.01,.032)}}function b(R,U,Y,W,G){const se=W?4679543:11162421,Re=G?f:0;function F(K,ee,te,ne,de,fe,xe=se){t(_,xe,R+(G?te:K),Y+ee,U+(G?-K:te),ne,de,fe,Re)}F(0,1.29,0,6,2.52,2.246);for(const K of[-1,1]){a(c.cargo[W],R+(G?1.176*K:0),Y+1.29,U+(G?0:1.176*K),Re+(K<0?u:0));for(const ee of[.105,2.49])F(0,ee,1.167*K,6.04,.15,.108);for(const ee of[-1,1]){F(2.966*K,1.29,1.14*ee,.135,2.55,.135);for(const te of[.085,2.5])F(2.96*K,te,1.14*ee,.16,.16,.16,p),F(2.959*K,te,1.224*ee,.087,.055,.006,1185557);F(3.011*K,1.29,.53*ee,.05,2.34,1.03,p),F(3.04*K,1.29,.53*ee,.045,2.27,.97);for(const te of[.41,.94,1.49,2.07])F(3.061*K,te,.55*ee,.038,.108,.89,W?2641504:11223846),F(3.07*K,te,1.028*ee,.067,.063,.28,d);for(const te of[.27,.81]){F(3.09*K,1.29,te*ee,.045,2.47,.04,11581103);for(const ne of[.16,.77,1.88,2.41])F(3.112*K,ne,te*ee,.034,.093,.102,d);F(3.127*K,1.06,te*ee,.035,.055,.23,12566967)}}F(3.069*K,1.74,-.53,.015,.21,.27,v),F(3.069*K,.65,.54,.014,.25,.23,m)}for(let K=-2.88;K<=2.88;K+=.23)F(K,2.55,0,.09,.05,2.23)}function S(R,U,Y,W,G,se){const Re=[16379358,15454628,14670026,15982264][Math.floor(17*Math.abs(R)+8*Math.abs(U))%4];for(const K of[-1,0,1])t(c.wood,11772301,R+K*W*.419,Y+.07,U,.13,.14,se);t(c.wood,Re,R,Y+.15,U,W,.065,se);const F=Y+G*.5+.085;t(c.wood,Re,R,F,U,W-.105,G-.18,se-.105);for(const K of[-1,1]){for(const te of[Y+.215,Y+G-.049])t(c.wood,Re,R,te,U+K*(se/2-.025),W,.099,.05),t(c.wood,Re,R+K*(W/2-.025),te,U,.051,.1,se);for(const te of[-1,1])t(c.wood,Re,R+te*(W/2-.066),F,U+K*(se/2-.034),.135,G-.36,.074),t(c.wood,Re,R+K*(W/2-.035),F,U+te*(se/2-.065),.07,G-.36,.12);i(c.wood,Re,[R-W*.425,Y+.26,U+K*(se/2-.03)],[R+W*.425,Y+G-.09,U+K*(se/2-.03)],.103,.045),i(c.wood,Re,[R+K*(W/2-.03),Y+.26,U-se*.425],[R+K*(W/2-.03),Y+G-.09,U+se*.425],.046,.105),t(_,p,R+K*W*.286,F,U,.043,G-.145,se+.008),t(c.wood,15128256,R+K*W*.37,Y+G-.032,U,.11,.063,se);const ee=Math.floor(Math.abs(R*5+U+K))%4;n(l,M,R-.11*W*K,Y+G-.266,U+K*(se/2+.006),.47,.137,K<0?u:0,1,.122,(3-ee)/8+.001);for(const te of[-1,1])t(_,9602937,R+te*W*.286,Y+.325,U+K*(se/2+.014),.062,.096,.023),t(_,p,R+te*W*.286,Y+.325,U+K*(se/2+.026),.038,.052,.012)}}function N(R,U,Y,W){s(_,W,[R,.025,U],[R,.96,U],Y,20);for(const G of[.025,.32,.66,.94])s(_,p,[R,G-.018,U],[R,G+.018,U],Y+.013,20);s(_,v,[R,.398,U],[R,.582,U],Y+.004,20),s(_,d,[R+Y*.57,.956,U],[R+Y*.57,.983,U],.041)}for(const R of ml){const{x:U,z:Y,w:W,h:G,d:se,style:Re}=R;if(I(U,Y,W*.85,se*.85),R.kind==="freight")b(U,Y,0,Re,W<se),G>4&&b(U,Y,2.58,1-Re,W<se);else if(R.kind==="crates"){const F=W>3?2:1,K=G>2?2:1;for(let ee=0;ee<F;ee++)for(let te=0;te<K;te++){const ne=U-W/2+(ee+.5)*W/F,de=te*G/K,fe=Math.abs(Math.round(U*37+Y*12))+ee;if(te===K-1&&(ee===(Y>0?0:1)||F===1)){h.push({x:ne,z:Y,base:de,w:W/F-.02,h:G/K,d:se,variant:fe});for(const xe of[-1,1])t(_,5852728,ne,de+G/K*.634,Y+xe*se*.466,.526,.166,se*.075),n(l,14931379,ne,de+G/K*.634,Y+xe*se*.505,.477,.119,xe<0?u:0,1,.122,(3-fe%4)/8+.001)}else S(ne,Y,de,W/F-.02,G/K,se)}}else if(R.kind==="drums"){const F=W>1.15?2:1,K=se>2?3:1;for(let ee=0;ee<K;ee++)for(let te=0;te<F;te++)N(U+(te-(F-1)/2)*.64,Y+(ee-(K-1)/2)*.79,F===2?.294:.378,(Re+te)%2?g:T)}else{t(c.ground,M,U,.55,Y,W,1.06,.42,0,1,.3),t(c.ground,M,U,.165,Y,W,.33,1.02,0,1,.1);for(const F of[-1,1]){t(c.ground,M,U,.37,Y+F*.29,W,.515,.201,0,1,.18,0,-F*.68),n(c.sign,12497301,U,.833,Y+F*.214,W-.123,.213,F<0?u:0,3,.244,.002),n(l,14473158,U,.831,Y+F*.217,.88,.22,F<0?u:0,1,.122,.626);for(let K=-2;K<=2;K++){const ee=U+K*.89;s(_,5592147,[ee,.588,Y+F*.208],[ee,.588,Y+F*.216],.034,8),s(_,2631976,[ee,.588,Y+F*.217],[ee,.588,Y+F*.221],.021,8)}for(const K of[-1,1])t(_,p,U+K*1.35,.065,Y+F*.51,.31,.128,.012)}}}o();const H=new Oe(1.4,1.32,1.1),z=new Oe(1.05,1.21,1.34),$=new Oe(1.98,2.03,2.07);for(const R of[-1,1]){const U=-R*f;for(let W=0;W<8;W++){const G=-22.75+W*6.5;if(W!==3&&W!==4){if(n(c.wall,M,R*18.32,2.5,G,6.5,5,U,1,1),t(_,p,R*18.48,2.48,G,.18,5,6.5),W===1||W===6){n(c.sign,M,R*18.27,3.42,G,4,.99,U,1,.241,.251);for(const se of[-1,1]){s(_,7235161,[R*18.11,.06,G+se*2.4],[R*18.11,5,G+se*2.4],.11);for(let Re=.5;Re<5;Re+=1.8)s(_,d,[R*18.11,Re,G+se*2.4],[R*18.11,Re+.1,G+se*2.4],.13)}}(W===2||W===5)&&(t(_,p,R*18.23,1.32,G,.18,2.65,1.49),t(_,T,R*18.11,1.245,G,.09,2.49,1.3),t(c.glass,z,R*18.057,1.81,G,.023,.52,.52),t(_,10987938,R*18.01,1.09,G+.32,.09,.08,.38),t(_,p,R*18.1,2.95,G,.4,.17,1.83),t(c.bright,$,R*18.03,2.87,G,.28,.051,1.48),x(R*17.9,2.81,G,2))}else{t(_,d,R*18.37,4.83,G,.52,.32,6.5),t(c.sheet,v,R*18.26,4.3,G,.1,1.12,6.38,0,2,.35),t(_,p,R*18.21,3.74,G,.13,.13,6.42);for(const se of[.54,1.01])s(_,m,[R*18.14,se,G-3.24],[R*18.14,se,G+3.24],.04);for(let se=-2;se<=2;se++)s(_,m,[R*18.14,0,G+se*1.27],[R*18.14,1.06,G+se*1.27],.062),s(_,p,[R*18.14,0,G+se*1.27],[R*18.14,.23,G+se*1.27],.088);t(_,T,R*18.19,.12,G,.19,.24,6.5)}R===-1&&x(-17.91,6.75,G,10.3,.47,6.5),n(c.glass,R<0?$:z,R*18.36,6.9,G,6.5,3.8,U);for(let se=-3;se<=3;se++)t(_,d,R*18.265,6.85,G+se*.92,.097,3.96,.066);for(const se of[5.09,5.97,6.85,7.73,8.61])t(_,d,R*18.28,se,G,.12,.063,6.52);for(let se=-2;se<3;se++)(W+se*2+3*R)%3===0&&n(c.glass,R>0?new Oe(.66,.71,.76):H,R*18.31,5.53+W%4*.88,G+se*.92+.46,.921,.89,U);W%2===0&&(i(_,p,[R*18.1,5.08,G-3.16],[R*18.1,8.62,G+3.16],.083),i(_,p,[R*18.09,5.08,G+3.16],[R*18.09,8.62,G-3.16],.083))}for(let W=0;W<=8;W++){const G=-26+W*6.5;t(_,d,R*18.12,4.57,G,.48,9.14,.144);for(const se of[17.9,18.35])t(_,d,R*se,4.57,G,.065,9.14,.44);t(c.ground,v,R*18.13,.86,G,.63,1.72,.69,0,.23,.48),t(_,p,R*18.13,1.75,G,.58,.1,.57),t(_,m,R*18.13,.96,G,.654,.45,.702),n(c.sign,M,R*17.794,.96,G,.704,.44,U,1,.247,.001),i(_,p,[R*17.92,6.79,G],[R*14.48,9,G],.19,.18),t(_,p,R*17.42,6.88,G,1.1,.26,.32),i(_,p,[R*17.95,5.75,G],[R*16.91,6.93,G],.17)}for(const W of[5,8.91])t(_,p,R*18.2,W,0,.54,.243,52.5),t(_,d,R*18.2,W-.14,0,.59,.063,52.5);for(const W of[4.26,4.56]){s(_,W>4.5?g:d,[R*17.74,W,-26],[R*17.74,W,26],.086);for(let G=0;G<8;G++)s(_,p,[R*17.74,W,G*6.5-23.7],[R*17.74,W,G*6.5-23.5],.109)}t(_,d,R*17.1,7.38,0,.115,.72,52);for(const W of[7.02,7.74])t(_,p,R*17.1,W,0,.546,.096,52);const Y=R<0?0:u;t(_,p,0,4.48,R*26.58,36.74,9,.2),n(c.wall,M,0,2.53,R*26.44,36.6,5.06,Y,6),n(c.sheet,14212053,0,7.28,R*26.37,36.6,4.5,Y,9,1);for(let W=-8;W<=8;W++){const G=3.96-.23*Math.abs(W*2.08);t(c.sheet,12960958,W*2.08,9+G/2,R*26.4,2.1,G+.38,.21,0,.61,G/3)}for(const W of[5.08,8.94])t(_,d,0,W,R*26.18,36,.23,.34);for(let W=-3;W<=3;W++)t(_,d,W*5.85,4.53,R*26.2,.26,9.06,.44),t(_,p,W*5.85,4.53,R*25.98,.39,9.06,.059);for(const W of[-1,1]){const G=W*11.23;t(_,p,G,2.25,R*26.13,6.23,4.51,.18),t(_,R<0?T:g,G,2.19,R*25.98,5.88,4.38,.13);for(let se=.22;se<4.3;se+=.23)t(_,p,G,se,R*25.9,5.9,.031,.049);for(const se of[-1,1])t(_,m,G+se*3.02,1.18,R*25.86,.19,2.34,.28),n(c.sign,M,G+se*3.02,1.18,R*25.703,2.21,.18,Y,3,.249,0,0,f);t(_,d,G,4.72,R*25.98,6.63,.51,.59),t(c.bright,$,G,4.66,R*25.667,3.5,.109,.073),x(G,4.61,R*25.52,4.7),t(_,p,G,6.57,R*25.94,8.54,2.7,.62),t(c.glass,W===R?z:H,G,6.61,R*25.61,8.26,2.11,.081),t(_,p,G,6.94,R*25.55,8.37,.067,.118);for(let se=-4;se<=4;se++)t(_,p,G+se*.917,6.58,R*25.55,.075,2.39,.113);t(_,d,G,5.19,R*25.07,9.2,.24,1.69);for(let se=-4;se<=4;se+=2)i(_,p,[G+se,4.59,R*25.92],[G+se,5.15,R*24.36],.116),s(_,m,[G+se,5.3,R*24.28],[G+se,6.3,R*24.28],.041);for(const se of[5.78,6.3])s(_,m,[G-4.55,se,R*24.28],[G+4.55,se,R*24.28],.034)}t(_,p,0,5.96,R*25.85,10.23,2.85,.19);for(const W of[-3,0,3])i(_,d,[W,7.56,R*26.12],[W,7.56,R*25.12],.079),t(_,d,W,7.55,R*25.1,1.23,.17,.35),t(c.bright,H,W,7.45,R*25.1,1.16,.062,.32);n(c.ground,M,R*38,-.046,0,40,83,0,9,18,0,-f);for(let W=-3;W<=3;W++){const G=9+W*W%4*2;t(c.sheet,12566978,R*(51+Math.abs(W*1.91)),G/2,W*8,11,G,8,0,2,2),s(_,12171181,[R*39,0,W*8],[R*39,G+4,W*8],2.45,16);for(const se of[G,G+2])s(_,g,[R*39,se,W*8],[R*39,se+.76,W*8],2.48,16)}for(const W of[-1,1]){b(28*R,8.16*W,0,R*W>0?1:0,!0),W===1&&b(28*R,8.16*W,2.58,1,!0),s(_,p,[R*32,0,W*4.58],[R*32,9,W*4.58],.15);for(const G of[7.66,7.95,8.24])s(_,p,[R*32,G,W*4.58],[R*32,G-.44,0],.025)}}o();const V=R=>13.16-.229*Math.abs(R);for(const R of[-1,1])for(const[U,Y]of[[0,1.34],[1.34,4.58],[4.58,9.41],[9.41,13.29],[13.29,18.84]]){const W=R*(U+Y)/2,G=V(W),se=(Y-U)*1.026,Re=U===1.34||U===9.41;if(t(Re?c.glass:c.sheet,Re?$:12239811,W,G,0,se,.085,53.22,0,se/3.2,14,-R*.225),Re){for(let F=-32;F<=32;F++)t(_,d,W,G-.11,F*.8125,se,.071,.051,0,1,1,-R*.225);t(_,d,W,G-.12,0,.081,.12,52.6)}t(_,p,R*U,V(U)-.16,0,.09,.29,52.7),t(_,d,R*U,V(U)-.31,0,.224,.049,52.7)}for(let R=0;R<=8;R++){const U=-26+R*6.5;t(_,d,0,8.95,U,36.7,.22,.24,0,7,1),t(_,p,0,8.78,U,36.85,.08,.315,0,7,1);for(const Y of[-1,1]){i(_,p,[0,12.78,U],[18.35*Y,8.64,U],.26,.31);for(let W=0;W<5;W++){const G=Y*W*3.38;(W||Y===1)&&t(_,d,G,(V(G)+8.5)*.5,U,.117,V(G)-9.29,.153),i(_,d,[G,8.98,U],[G+Y*3.38,V(G+3.38*Y)-.32,U],.141,.165),t(_,d,G,9.01,U,.49,.41,.204)}}}for(const R of[-12.3,-5.6,5.6,12.3])for(const U of[-19.5,-6.5,6.5,19.5]){for(const Y of[-1,1])i(_,p,[R+Y*.88,8.86,U],[R+Y*.88,8.12,U],.025);t(_,p,R,8.16,U,2.41,.18,.39),t(c.bright,$,R,8.047,U,2.32,.081,.35),x(R,7.97,U,3.2,.4)}const Q=-2.65;for(const R of[-1,1]){const U=Q+R*1.52;t(_,14973224,0,7.18,U,33.21,.93,.38,0,7);for(const W of[6.67,7.69])t(_,16752435,0,W,U,33.29,.12,.61,0,7);for(let W=-10;W<=10;W++)t(_,12212254,W*1.57,7.18,U,.071,.94,.55);const Y=R<0?u:0;n(c.sign,M,0,7.18,U+R*.3,4.1,.916,Y,1,.246,.502);for(const W of[-1,1])n(c.sign,M,14.4*W,7.18,U+R*.299,3.9,.92,Y,1,.247,0);t(_,13987872,16.51*R,7.87,Q,1.15,.46,4.09);for(const W of[-1,1])s(_,p,[16.26*R,7.97,Q+W*1.39],[17.34*R,7.97,Q+W*1.39],.24);for(let W=-8;W<=8;W++)s(_,15115342,[W*1.91,7.7,U+R*.3],[W*1.91,8.48,U+R*.3],.024);for(const W of[8.08,8.48])s(_,16233276,[-16.5,W,U+R*.3],[16.5,W,U+R*.3],.027)}t(_,p,1.85,6.51,Q,2.39,.33,3.56);for(const R of[-1,1]){s(_,d,[1.85+R*.53,6.22,Q-.64],[1.85+R*.53,6.22,Q+.64],.32,16);for(const U of[-1,1])s(_,p,[1.85+R*.69,6.27,Q+U*.19],[1.85+R*.19,4.36,Q+U*.13],.019);s(_,m,[1.85,4.45,Q+.23*R],[1.85,4.45,Q+.28*R],.31,12),n(c.sign,M,1.85,4.42,Q+.293*R,.55,.24,R<0?u:0,.46,.247,0)}t(_,p,1.85,4.46,Q,.53,.49,.45),s(_,p,[1.85,4.29,Q],[1.85,4.04,Q],.092);for(let R=0;R<12;R++){const U=u*.5+R*.416,Y=U+.416;s(_,p,[1.85+.187*Math.cos(U),3.89+.187*Math.sin(U),Q],[1.85+.187*Math.cos(Y),3.89+.187*Math.sin(Y),Q],.063-R*.0028)}o();const B=[],D=[];function j(R,U,Y,W,G,se){const Re=[R-G*W,U,Y-se*W],F=[R+G*W,U,Y+se*W],K=ee=>[ee[0]-A.x*U,.08,ee[2]-A.z*U];B.push(...Re,...K(Re),...K(F),...Re,...K(F),...F),D.push(0,1,0,0,1,0,0,1,1,0,1,1)}for(let R=0;R<8;R++){const U=-22.75+R*6.5;for(const Y of[-11.37,-2.86,2.88])j(Y,V(Y)-.32,U,1.88,1,0),j(Y,V(Y)-.32,U+.3,3.32,0,1);j(-18,8.6,U,3.24,0,1)}const ce=new dt;ce.setAttribute("position",new Xe(B,3)),ce.setAttribute("uv",new Xe(D,2));const _e=new _n({transparent:!0,blending:Ni,side:Vt,depthWrite:!1,vertexShader:`varying vec2 p; varying float dist;
    void main(){p=uv;vec4 v=modelViewMatrix*vec4(position,1.0);
      dist=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 p; varying float dist;
    void main(){
      float f=smoothstep(0.,.36,min(p.x,1.-p.x))*smoothstep(.0,.85,p.y);
      f*=smoothstep(.2,3.,dist)*(1.-smoothstep(15.,34.,dist));
      gl_FragColor=vec4(1.,.882,.68,.128*f);
    }`});_e.forceSinglePass=!0;const le=new ot(ce,_e);le.name="Skylight scatter",r.add(le);for(let R=-4;R<=4;R++){const Y=R*6.5;x(-2.86,V(-2.86)-.42,Y,10,.46,5.7)}return y(),kv(r),Sx(r,c,l),Promise.all([Bv(c,e),gv(c).catch(R=>console.warn("Slab lighting unavailable",R)),bx(r,h,c).catch(R=>{console.warn("Could not load depot pack, using timber freight",R);for(const U of h)S(U.x,U.z,U.base,U.w,U.h,U.d);o()})]).then(()=>{xv(r),e()})}const me=(r=0,e=0,t=0)=>new k(r,e,t),po=2*Math.PI,tu=me(0,-1,0),Ex=me(0,1,0),Sn=Fi.clamp;let Aa;function nu(){if(Aa)return Aa;let r=1709;const e=()=>((r=Math.imul(r,1664525)+1013904223|0)>>>0)/4294967296,t=512,n=1024,i=new Uint8Array(t*n*4),s=new Uint8Array(i.length),o=Float32Array.from({length:65536},e),a=(h,u)=>o[(h&255)+256*(u&255)],c=(h,u)=>{const f=Math.floor(h),d=Math.floor(u),p=h-f,v=u-d;return(a(f,d)*(1-p)+a(f+1,d)*p)*(1-v)+(a(f,d+1)*(1-p)+a(f+1,d+1)*p)*v};for(let h=0;h<n;h++)for(let u=0;u<t;u++){const f=4*(u+t*h),d=h<512,p=h&255,v=e()-.5,g=h>=768?0:c(u/37,h/23)*.52+c(u/16,h/9)*.33+c(u/6,h/5)*.15,m=h<256?g<.395?.38:g<.518?.83:g<.6?.55:1:.57+g*.42,T=((u+h)%3===1?.11:0)+(u%13===0||h%12===0?.11:0),M=.108*Math.sin(u*.075+6*c(u/140,h/58)+h*.053)+.095*Math.cos(u*.13-h*.11),_=e()>.995?.42:0,A=p/256,E=h>=768?.03+A*.16+.18*Math.exp(-Math.pow((A-.68)*10,2))+.33*Math.pow(Math.abs(Math.sin(u*.037)),16)*A+(A>.6?.18:0):d?m+v*.39-T+_+M:.76+g*.28+v*.14-_,P=Math.round(255*Sn(E,0,1));i[f]=i[f+1]=i[f+2]=P,i[f+3]=255;const I=h>=768?43:d?220:143+v*49;s[f]=s[f+2]=s[f+3]=255,s[f+1]=I}function l(h){const u=new Bi(h,t,n);return u.minFilter=hd,u.magFilter=It,u.generateMipmaps=!0,u.needsUpdate=!0,u}return Aa=new Ot({map:l(i),roughnessMap:l(s),vertexColors:!0,roughness:1,metalness:.06})}const mf=.941,wx=.514,gf=.447,_f=.438,vf=.316,Ax=.284;function Rx(){const r=[];function e(a,c,l=0,h=0,u=0){const f=new Zc;return f.name=a,f.position.set(l,h,u),c&&c.add(f),r.push(f),f}const t=e("Pelvis",void 0,0,mf,0),n=e("Spine",t,0,.04,0),i=e("Head",n,0,.518,-.017),s=e("Tag unit",n,.093,.431,-.14),o=[-1,1].map(a=>{const c=a>0?".R":".L",l=e("Thigh"+c,t,.098*a,0,0),h=e("Shin"+c,l,0,-gf,0),u=e("Boot"+c,h,0,-_f,0),f=e("Sleeve"+c,n,.206*a,wx,0),d=e("Forearm"+c,f,0,-vf,0),p=e("Glove"+c,s,a>0?.006:-.019,a>0?-.084:-.053,a>0?-.154:-.333);return{s:a,leg:l,knee:h,foot:u,arm:f,elbow:d,hand:p}});return t.updateMatrixWorld(!0),{hips:t,spine:n,head:i,reader:s,sides:o,bones:r}}const iu=new Map;function su(r,e,t=!1){const n=r+(t?2:0),i=iu.get(n);if(i)return i;const{hips:s,spine:o,head:a,reader:c,sides:l,bones:h}=e,u=r?11310968:7831154,f=r?10060641:6713457,d=r?7760202:4739924,p=r?5720367:2831415,v=r?11821621:4352887,g=r?10585688:6583415,m=2237734,T=1185047,M=5527634,_=8816514,A=[],E=[],P=[],I=[],x=[],y=[];let w=s;function b(B,D,j,ce=12,_e=1,le=1,R,U){t&&(ce=Math.min(ce,8),j.length>6&&(j=j.filter((ne,de)=>de%2===0||de===j.length-1)));const Y=A.length/3,W=h.indexOf(w),G=new Oe(B),se=j[0][0],Re=j[j.length-1][0]-se,F=Y*17%71/140,K=ne=>Math.abs(ne)<1e-6?0:Math.sign(ne)*Math.pow(Math.abs(ne),_e),ee=me();for(let ne=0;ne<j.length;ne++){const[de,fe,xe,Ve=0,ze=0,O=1,C=0]=j[ne],J=(de-se)/Re,oe=U?Sn((de-U[1])*U[2],0,.5):0,ue=U?h.indexOf(U[0]):0;for(let ae=0;ae<=ce;ae++){const Pe=ae*po/ce,Se=Math.sin(Pe),Le=Math.cos(Pe),Ie=C*(.76*Math.sin(Pe*3+ne*.8)+.36*Math.cos(Pe*5+ne));ee.set(Ve+K(Se)*(fe+Ie),de+C*(Se*1.68+Le*.86)*Math.cos(ne*.94),ze+K(Le)*(xe+Ie)),R&&ee.applyQuaternion(R),ee.add(D).applyMatrix4(w.matrixWorld),A.push(ee.x,ee.y,ee.z),P.push(W,ue,0,0),I.push(1-oe,oe,0,0);const pe=O*(1+Ie*22);if(E.push(G.r*pe,G.g*pe,G.b*pe),x.push(.004+.992*ae/ce,(le+.025+.95*(le===3?J:F+J*.48))/4),ne>0&&ae>0){const Te=Y+ne*(ce+1)+ae;y.push(Te-ce-2,Te-ce-1,Te-1,Te-1,Te-ce-1,Te)}}}const te=Y+(j.length-1)*(ce+1);for(let ne=1;ne<ce-1;ne++)y.push(Y,Y+ne+1,Y+ne,te,te+ne,te+ne+1)}function S(B,D,j,ce,_e,le,R,U=1,Y){const W=Math.min(_e,le,R)*.21,G=_e/2,se=le/2,Re=R/2;if(t){if(B!==v&&_e*le+_e*R+le*R<.006)return;b(B,me(D,j,ce),[[-se,G,Re,0,0,.72],[se,G,Re]],8,.15,U,Y);return}b(B,me(D,j,ce),[[-se,G-W,Re-W,0,0,.61],[-se+W,G,Re,0,0,.82],[se-W,G,Re],[se,G-W,Re-W,0,0,1.17]],8,.14,U,Y)}function N(B,D,j,ce,_e,le=1){const R=D.clone().lerp(j,.5),U=new Rt().setFromUnitVectors(Ex,j.clone().sub(D).normalize());S(B,R.x,R.y,R.z,ce,D.distanceTo(j),_e,le,U)}const H=B=>new Rt().setFromAxisAngle(me(1,0,0),B),z=B=>new Rt().setFromAxisAngle(me(0,0,1),B);function $(B,D,j,ce,_e,le,R=1){b(d,me(B,D,j),[[-_e*.51,ce*.42,le*.43,0,0,.48],[-_e*.43,ce*.49,le*.49,0,0,.81,.003],[-_e*.15,ce*.495,le*.54,0,0,.9,.004],[_e*.04,ce*.49,le*.51,0,0,.57,.003],[_e*.34,ce*.47,le*.48,0,0,.86],[_e*.47,ce*.42,le*.39]],10,.35),S(f,B,D+_e*.24,j+R*le*.39,ce*.99,_e*.44,le*.38),t||S(d,B,D+_e*.07,j+R*le*.574,ce*.95,.004,.004),S(p,B,D+.004,j+R*le*.575,ce*.26,_e*.62,.013),S(M,B,D-_e*.034,j+R*le*.66,ce*.39,_e*.12,.008,2)}b(u,me(),[[-.098,.077,.059,0,0,.5],[-.05,.164,.115],[.028,.172,.128],[.116,.148,.108]],16,.85,0),b(p,me(),[[.002,.17,.126],[.014,.187,.139],[.066,.183,.133],[.071,.17,.121]],16,.73),S(m,0,.037,-.14,.085,.06,.023,2),S(M,0,.038,-.155,.059,.034,.009,2),S(p,0,.038,-.162,.037,.016,.009,2);for(const B of[-1,1])S(d,.096*B,.04,-.128,.036,.067,.023),$(.178*B,.006,.013,.082,.137,.116),$(.097*B,.008,.127,.103,.106,.063),$(.128*B,.032,-.121,.075,.094,.071,-1);w=o,b(u,me(),[[.014,.162,.122,0,0,.42],[.035,.172,.131,0,0,1,.008],[.047,.163,.124,0,0,.54,.007],[.057,.175,.135,.003,0,.98,.01],[.074,.165,.122,0,0,.48,.009],[.086,.177,.126,.008,0,1,.009],[.101,.16,.116,-.003,0,.52,.006],[.115,.173,.125,0,0,.79,.009],[.21,.167,.119],[.35,.189,.136],[.458,.207,.123],[.492,.212,.104],[.535,.149,.089],[.552,.107,.078]],16,.87,0),b(d,me(),[[.104,.155,.12,0,0,.43],[.117,.176,.143],[.127,.178,.146,0,0,.84,.003],[.247,.185,.149,0,0,.86,.004],[.323,.19,.151],[.416,.17,.155],[.485,.14,.122],[.531,.117,.109]],16,.72);for(const B of[-1,1])for(let D=0;D<4;D++)S(f,0,.175+D*.05,.148*B,.263-D*.009,.026,.013);for(const B of[-1,1]){N(f,me(.087*B,.355,-.151),me(.138*B,.526,-.093),.067,.036),N(d,me(.138*B,.522,-.094),me(.134*B,.532,.063),.072,.043),N(f,me(.134*B,.533,.062),me(.093*B,.404,.14),.073,.03),S(m,B*.113,.432,-.142,.069,.046,.02,2,z(-B*.27)),S(M,B*.113,.431,-.155,.051,.019,.011,2,z(-B*.27));for(let D=0;D<4;D++)if(S(f,.181*B,.151+D*.046,.008,.021,.024,.171),!t)for(const j of[-1,0,1])S(p,.192*B,.151+D*.046,j*.057,.003,.024,.006);$(B*.135,.206,-.142,.075,.139,.074,-1),$(B*.045,.21,-.159,.088,.146,.081,-1)}S(p,0,.397,-.159,.157,.08,.019),S(v,0,.401,-.171,.126,.037,.009);for(let B=0;B<3;B++)S(T,.022*(B-1),.4,-.18,.011,.041,.005,2,z(-.32));$(-.103,.341,-.17,.078,.108,.04,-1),N(m,me(-.138,.316,-.18),me(-.144,.55,-.126),.009,.009,2),b(p,me(0,0,.171),[[.119,.112,.043],[.134,.144,.061],[.245,.156,.067],[.388,.15,.065],[.467,.14,.057],[.491,.101,.041]],16,.39),S(d,0,.326,.234,.26,.308,.081,0);for(let B=0;B<3;B++)S(f,0,.274+.028*B,.272,.226,.017,.022);S(f,0,.399,.271,.225,.107,.033),S(p,0,.401,.289,.189,.056,.012),S(v,0,.401,.296,.153,.035,.008);for(let B=0;B<3;B++)S(T,.022*(B-1),.402,.301,.012,.036,.005,2,z(.32));for(const B of[-1,1])N(p,me(.086*B,.133,.249),me(.086*B,.453,.282),.026,.026),S(m,.086*B,.28,.271,.039,.046,.027,2),$(B*.062,.202,.279,.106,.11,.028);b(d,me(),[[.46,.079,.082],[.487,.124,.123,0,-.027,.9,.009],[.501,.111,.128,0,-.024,.51,.009],[.516,.138,.131,0,-.02,1.11,.008],[.536,.119,.115,0,-.016,.63,.01],[.559,.121,.107,0,-.012,1.11,.007],[.579,.107,.094,0,-.01,.71,.008],[.591,.099,.094,0,-.011,1.1,.006],[.605,.089,.086],[.644,.066,.07]],20,.89,0),w=a,b(m,me(),[[.023,.069,.072],[.061,.074,.098,0,-.018,.63],[.102,.086,.112,0,-.011],[.149,.093,.109,0,-.003],[.232,.09,.09],[.259,.05,.053]],16,.86,1),b(f,me(),[[.037,.057,.065,0,-.047,.41],[.058,.074,.088,0,-.041,.68,.005],[.065,.074,.086,0,-.041,.44,.004],[.073,.079,.089,0,-.043,.8,.004],[.088,.082,.09,0,-.038,.46,.004],[.097,.082,.099,0,-.036,.74,.003],[.108,.083,.101,0,-.032,.58,.004],[.116,.088,.109,0,-.031,.88,.003],[.136,.091,.114,0,-.028,.53],[.163,.085,.106,0,-.02,.26]],20,.87,1),N(d,me(0,.052,-.127),me(0,.135,-.143),.004,.005);for(const B of[-1,1])N(m,me(B*.096,.157,0),me(B*.045,.045,-.091),.017,.015),N(p,me(B*.075,.061,-.073),me(B*.069,.139,-.111),.011,.012),N(d,me(B*.093,.118,-.043),me(B*.072,.096,-.096),.021,.022);b(f,me(0,0,-.126),[[.094,.022,.014,0,0,.43],[.113,.034,.028,0,0,.84,.002],[.125,.029,.035],[.144,.016,.029],[.156,.011,.013]],12,.83);for(const B of[-1,1]){const D=new Rt().setFromAxisAngle(me(0,1,0),-.39*B);N(m,me(B*.089,.156,-.112),me(B*.113,.158,.008),.014,.041),S(T,B*.106,.161,-.075,.019,.044,.036,2),S(M,B*.114,.16,-.073,.008,.025,.023,2),b(T,me(B*.053,0,-.12),[[.122,.028,.019],[.128,.04,.022],[.149,.053,.027],[.176,.055,.027],[.187,.049,.024],[.19,.041,.022]],16,.65,2,D),b(g,me(B*.06,0,-.135),[[.132,.023,.011],[.138,.032,.014],[.153,.041,.017],[.172,.045,.015],[.18,.039,.011],[.182,.035,.008]],16,.74,3,D),N(d,me(B*.01,.13,-.156),me(B*.057,.105,-.12),.006,.004)}b(m,me(0,0,-.148),[[.136,.012,.009],[.154,.013,.015],[.173,.022,.013],[.182,.021,.01]],8,.7,2),b(u,me(),[[.169,.11,.115,0,.018,.5],[.197,.125,.149,0,.001],[.211,.128,.148],[.249,.122,.142,0,0,1,.002],[.277,.105,.124,0,0,.96,.002],[.294,.077,.093],[.306,.045,.058],[.311,.015,.02]],24,.96,0),b(p,me(),[[.185,.122,.142],[.193,.13,.153],[.204,.129,.151],[.207,.126,.148]],24,.97),b(d,me(),[[.215,.128,.151],[.22,.128,.151],[.24,.125,.146],[.245,.126,.145]],24,.97),b(p,me(),[[.239,.127,.148],[.244,.126,.147]],24,.97),S(m,0,.248,-.139,.063,.068,.023,2,H(-.22)),S(M,0,.248,-.154,.045,.039,.016,2,H(-.22)),S(T,0,.249,-.165,.029,.023,.009,2);for(const B of[-1,1]){S(p,.112*B,.228,-.015,.025,.043,.154,2);for(let D=0;D<4;D++)S(f,.127*B,.226,-.065+.025*D,.009,.026,.013,2);if(S(f,.112*B,.24,.062,.012,.023,.047),!t){N(f,me(.048*B,.248,-.129),me(.038*B,.297,-.068),.017,.012),N(f,me(.038*B,.297,-.068),me(.031*B,.309,-.004),.016,.011),N(f,me(.031*B,.309,-.004),me(.051*B,.293,.077),.018,.012),N(f,me(.051*B,.293,.077),me(.061*B,.235,.129),.017,.012);for(let D=0;D<2;D++)S(_,B*.124,.211,-.036+D*.055,.009,.009,.008,2)}S(T,.102*B,.135,.008,.047,.114,.093,2),S(d,.126*B,.135,.01,.029,.091,.079,2,H(-.12)),S(M,.142*B,.144,.01,.008,.04,.055,2);for(let D=0;D<3;D++)S(m,.147*B,.144,.01+(D-1)*.013,.003,.027,.006,2,H(-.22));N(m,me(.13*B,.16,.018),me(.121*B,.212,.039),.014,.018)}N(T,me(-.129,.124,.003),me(-.112,.081,-.103),.009,.009,2),N(T,me(-.112,.081,-.103),me(-.058,.083,-.14),.009,.009,2),S(m,-.049,.084,-.142,.04,.023,.024,2);for(const{s:B,leg:D,knee:j,foot:ce,arm:_e,elbow:le,hand:R}of l){w=D,b(u,me(),[[-.492,.068,.067,0,.006,.61],[-.462,.079,.086],[-.426,.088,.093,0,-.004,.89,.004],[-.39,.073,.083,0,.008,.65,.007],[-.365,.085,.093,.003,0,.99,.008],[-.347,.081,.086,.002,0,.72,.006],[-.313,.089,.094,0,0,.84,.007],[-.244,.093,.103,0,-.005,.92,.006],[-.15,.097,.119,0,-.004,.91,.005],[-.085,.099,.126,0,0,.83,.007],[-.053,.093,.119,0,.006,.68,.006],[.015,.087,.105,0,0,.54]],16,.92,0,void 0,[j,-.377,-5.25]),S(f,B*.088,-.214,.015,.058,.159,.151,0,H(.08)),S(d,B*.114,-.17,.013,.024,.073,.156,1,H(.08));for(const U of[-1,1])S(p,B*.128,-.186,.013+.04*U,.009,.041,.019);b(p,me(),[[-.36,.089,.094],[-.324,.091,.099]],12),w=j,b(u,me(),[[-.319,.063,.064],[-.304,.086,.081,0,0,.88,.006],[-.288,.083,.078,0,0,.64,.005],[-.258,.089,.083,0,0,.94,.008],[-.232,.074,.078,0,0,.65,.006],[-.213,.078,.088,0,.009,1,.01],[-.159,.082,.089,0,.01,1,.005],[-.111,.074,.079,0,.011,.78,.004],[-.067,.078,.08,0,.009,.88,.005],[-.044,.07,.073,0,.004,.72,.004],[.003,.079,.079],[.047,.06,.075]],14,.95,0,void 0,[D,-.071,5]),b(p,me(),[[-.126,.081,.088,0,.01],[-.089,.081,.086,0,.01]],12),b(d,me(0,0,-.062),[[-.132,.039,.026],[-.086,.063,.048],[.001,.073,.055],[.05,.054,.043]],12,.65),b(m,me(0,0,-.087),[[-.098,.04,.018],[-.061,.054,.033],[.003,.059,.035],[.032,.043,.024]],12,.66,2);for(let U=0;U<3;U++)S(M,0,-.023*U,-.121,.077-U*.006,.006,.008,2);b(p,me(),[[-.474,.061,.066],[-.421,.072,.086],[-.384,.066,.08],[-.344,.066,.073],[-.308,.074,.08],[-.288,.068,.066]],12,.85,1),S(m,0,-.371,-.076,.074,.119,.022,1,H(-.12));for(let U=0;U<5;U++)S(d,0,-.323-.022*U,-.085-.002*U,.075,.009,.012,1,z(U%2?.22:-.22));w=ce,b(m,me(),[[-.097,.067,.145,0,-.055],[-.093,.075,.151,0,-.055],[-.061,.074,.151,0,-.055],[-.048,.071,.147,0,-.055]],16,.6,2),b(p,me(),[[-.055,.071,.145,0,-.055],[-.023,.073,.144,0,-.055],[.009,.07,.121,0,-.039],[.045,.067,.09,0,-.003],[.075,.06,.071]],16,.72,1),b(m,me(0,0,-.138),[[-.053,.073,.067],[-.026,.073,.064],[.007,.064,.047,0,.008]],12,.78,2);for(let U=0;U<5;U++)S(T,0,-.083,-.143+U*.045,.152,.019,.021,2);w=_e,b(u,me(),[[-.352,.057,.056],[-.31,.069,.076,0,0,.81,.004],[-.285,.07,.073,0,0,1,.005],[-.268,.065,.071,0,0,.77,.009],[-.252,.075,.077,0,0,.91,.007],[-.232,.079,.081,0,0,.96,.009],[-.225,.072,.073,0,0,.56,.006],[-.195,.077,.079],[-.175,.081,.083],[-.163,.079,.08,0,0,.59,.008],[-.147,.084,.086,0,0,1,.009],[-.135,.081,.081,0,0,.67,.01],[-.119,.084,.085,0,0,.97,.011],[-.084,.08,.086,0,0,.8,.009],[-.064,.088,.095,0,0,1,.009],[-.046,.082,.091,0,0,.63,.01],[-.026,.088,.097,0,0,1,.009],[.005,.082,.087,0,0,.93,.008],[.042,.062,.077,-.013*B,0,.98,.003],[.069,.035,.045,-.023*B]],16,.93,0,void 0,[le,-.254,-5]),b(d,me(),[[-.223,.081,.084],[-.176,.085,.086]],12),b(v,me(),[[-.217,.083,.086],[-.185,.086,.088]],12),S(f,.077*B,-.104,.004,.036,.127,.123),S(p,.096*B,-.104,.004,.014,.093,.101),S(f,.104*B,-.104,.004,.008,.06,.08);for(const U of[-1,1])S(p,.109*B,-.099,.004+.013*U,.005,.013,.039,1,H(.65*U));w=le,b(u,me(),[[-.26,.047,.051],[-.222,.061,.066,0,0,.81,.005],[-.198,.054,.055,0,0,.62,.006],[-.177,.062,.066,0,0,1,.007],[-.153,.062,.063,0,0,.8,.007],[-.129,.069,.074,0,0,1,.006],[-.091,.073,.079,0,0,1,.004],[-.043,.067,.072,0,0,.75,.008],[-.029,.074,.076,0,0,1,.006],[.018,.069,.07],[.044,.046,.057]],14,.93,0,void 0,[_e,-.066,5]),b(m,me(),[[-.293,.041,.044],[-.264,.052,.056],[-.232,.055,.059]],12),b(d,me(),[[-.261,.057,.063],[-.218,.057,.062]],12),S(p,.061*B,-.082,.012,.04,.128,.088),S(d,.085*B,-.08,.014,.013,.088,.058),w=R,b(p,me(.021*B,0,.003),[[-.056,.019,.033],[-.047,.03,.045],[-.021,.04,.05,0,0,.88,.004],[.029,.038,.049,0,0,1,.003],[.046,.03,.047],[.054,.022,.036]],12,.72),S(d,.053*B,.007,.006,.02,.071,.073);for(let U=0;U<4;U++){const Y=.033-.022*U;b(d,me(.002*B,Y,-.043),[[-.012,.029,.009],[-.009,.041,.014],[0,.045,.018],[.009,.041,.014],[.012,.029,.009]],8,.65,1,z(.075*B)),S(m,.05*B,Y,-.033,.02,.017,.027,1)}S(d,-B*.036,.041,-.011,.042,.048,.088,1,H(-.3))}w=c,S(m,0,-.006,-.225,.082,.096,.336,2),S(d,0,-.015,-.071,.092,.121,.123,2),S(p,0,.018,-.176,.114,.116,.137,2),S(T,0,.06,-.171,.076,.043,.111,2),S(v,0,.06,-.112,.049,.024,.008,2),S(M,0,.022,-.286,.098,.087,.129,2);for(const B of[-1,1]){S(v,.055*B,-.011,-.192,.009,.016,.072,2);for(let D=0;D<5;D++)S(T,.049*B,.029,-.243-D*.019,.009,.041,.009,2,H(-.18));N(M,me(.055*B,.066,-.092),me(.047*B,.041,-.048),.01,.009,2)}const V=H(-Math.PI/2);b(m,me(0,.009,0),[[.316,.042,.042],[.351,.053,.053],[.411,.053,.053],[.424,.05,.05],[.431,.052,.052],[.452,.052,.052],[.46,.048,.048]],20,1,2,V),b(v,me(0,.009,0),[[.391,.054,.054],[.402,.054,.054]],20,1,2,V),b(M,me(0,.009,0),[[.46,.045,.045],[.466,.043,.043]],20,1,2,V),b(T,me(0,.009,0),[[.466,.038,.038],[.472,.035,.035]],20,1,2,V),b(v,me(0,.009,0),[[.472,.026,.026],[.476,.023,.023],[.48,.015,.015,0,0,2]],20,1,3,V);const Q=new dt;return Q.setIndex(y),Q.setAttribute("position",new Xe(A,3)),Q.setAttribute("skinIndex",new Yc(P,4)),Q.setAttribute("skinWeight",new Xe(I,4)),Q.setAttribute("color",new Xe(E,3)),Q.setAttribute("uv",new Xe(x,2)),Q.computeVertexNormals(),Q.computeBoundingSphere(),iu.set(n,Q),Q}const Ei=me(),ru=me(),Ra=me(),ou=me(),as=me(),Xs=me(),Cx=new Rt;function au(r,e,t,n,i,s){Ei.copy(t).sub(r.position);const o=i+s-.039,a=Math.max(Ei.length(),Math.abs(i-s)+.001),c=a<o?a:o+.038*(1-Math.exp(-(a-o)/.038));Ei.normalize();const l=(i*i+c*c-s*s)/(2*c);ru.copy(n).addScaledVector(Ei,-n.dot(Ei)).normalize(),Ra.copy(Ei).multiplyScalar(l).addScaledVector(ru,Math.sqrt(Math.max(0,i*i-l*l))),ou.copy(Ei).multiplyScalar(c).sub(Ra).normalize(),r.quaternion.setFromUnitVectors(tu,Ra.normalize()),e.quaternion.copy(r.quaternion).invert().multiply(Cx.setFromUnitVectors(tu,ou))}let Ca;function Px(){if(!Ca){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){const s=((i-31.5)**2+(n-31.5)**2)/1024;e[(64*n+i)*4+3]=Math.round(121*Math.max(0,1-s)**3)}const t=new Bi(e,64,64);t.magFilter=It,t.needsUpdate=!0,Ca=new Ft({map:t,depthWrite:!1,transparent:!0})}const r=new ot(new An(1.44,1.01),Ca);return r.rotation.x=-Math.PI/2,r.position.y=.009,r.name="Contact",r}function cu(r,e){const t=new sn,n=Rx(),{hips:i,spine:s,head:o,reader:a,sides:c,bones:l}=n,h=new Sc(su(r,n),nu()),u=new Sc(su(r,n,!0),nu());h.name="Runner",h.add(i),h.bind(new Do(l)),h.boundingSphere=new Rn(me(0,.92,0),1.24),h.castShadow=!1,h.receiveShadow=!0,u.name="Runner distant",u.bind(h.skeleton,h.bindMatrix),u.boundingSphere=h.boundingSphere,u.castShadow=!1,u.receiveShadow=!0;const f=new m0;f.addLevel(h,0),f.addLevel(u,10,.13);const d=Px();t.add(f,d);let p=e*1.408,v=e*2.6,g=0,m=0,T=0,M=0,_=0,A=0,E=0,P=!0,I=0;const x=new Rt,y=new Rt,w=Math.sin(e*5.71);function b(S,N,H,z,$,V){S=Sn(S,0,.1),p+=S;const Q=P?1:1-Math.exp(-S*15);g+=(Sn(N,0,7)-g)*Q,m+=(H-m)*Q,T+=((z?1:0)-T)*Q,_+=(Sn($,-1.25,1.25)-_)*Q,M=Math.max(Sn(V,0,1),M*Math.exp(-S*14)),I+=(Math.min(1,M*4)-I)*(1-Math.exp(-S*(M>.1?18:6)));const B=t.rotation.y,D=P?0:B-A;E=Sn(E*Math.exp(-S*10)-Math.atan2(Math.sin(D),Math.cos(D))*.72,-.57,.57),A=B,P=!1;const j=Sn(g/.98,0,1)*(1-T),ce=Sn((g-2.2)/3.3,0,1),_e=(.12+.047*g)*(1-.34*m)*j;v=(v+S*po*(.55+.31*g)*Sn(g*1.55,0,1))%po;const le=Math.sin(v)*j,R=Math.cos(v*2)*j,U=Math.sin(p*2.37)*.004*(1-j),Y=.056+.184*ce+.26*m+.089*T,W=U-(.014+.023*ce)*R-.043*j;i.position.set(.022*le,mf+W-.306*m+.03*T,.034+.123*m),i.rotation.set(0,E+.115*le,0),s.rotation.set(-Y+_*.28,-.7*E-.213*le+.012*Math.sin(p*1.42),-.04*le+.03*E,"YXZ"),o.rotation.set(Y*.73+_*.53+.012*Math.sin(p*3.1),-.3*E+.09*le+.04*(1-j)+.032*Math.sin(p*.91),.025*le+.01*w+.035,"YXZ"),a.rotation.set(_*.72+Y-.26+.19*I-.24*ce*(1-I)+.046*M+.014*R,.044*le+.059*ce+.15*(1-I),-.113*ce-.04*le+.05),a.position.set(.084+.012*le,.415+U+.013*R-.034*ce+.054*I,-.17+.026*M+.042*ce),d.visible=!z,x.copy(i.quaternion).invert();for(const{s:G,leg:se,knee:Re,foot:F,arm:K,elbow:ee,hand:te}of c){const ne=(v/po+(G<0?.5:0))%1,de=.595-.19*ce,fe=Sn((ne-de)/(1-de),0,1),xe=ne<de?2*ne/de-1:Math.cos(Math.PI*fe),Ve=(.099+.137*ce)*Math.sin(Math.PI*fe)*j,ze=_e*xe+G*(.126-.082*j+.104*T);as.set(G*(.164+.052*m+.015*w),.097+Ve+T*(G===1?.149:.046),ze),as.sub(i.position).applyQuaternion(x),Xs.set(G*(.213+.312*m),0,-1),au(se,Re,as,Xs,gf,_f),y.multiplyQuaternions(se.quaternion,Re.quaternion).invert().multiply(x),F.rotation.set(Ve*1.74+.249*T,-G*.164,0),F.quaternion.premultiply(y),as.copy(te.position).add(Xs.set(.033*G,-.007,.051)),as.applyQuaternion(a.quaternion).add(a.position),Xs.set(G*(.61+.25*ce),-1,.31),au(K,ee,as,Xs,vf,Ax)}}return b(0,0,0,!1,0,0),{root:t,update:b}}const js=new k;function ln(r,e,t,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;js.copy(e),js[n]=0,js.normalize();const l=.5*o/(o+a),h=1-js.angleTo(r)/c;return Math.sign(js[t])===1?h*l:a/(o+a)+l+l*(1-h)}class gr extends ei{constructor(e=1,t=1,n=1,i=2,s=.1){const o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new k,l=new k,h=new k(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new k,g=.5/o;for(let m=0,T=0;m<u.length;m+=3,T+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[T+0]=ln(v,l,"z","y",s,n),d[T+1]=1-ln(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[T+0]=1-ln(v,l,"z","y",s,n),d[T+1]=1-ln(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[T+0]=1-ln(v,l,"x","z",s,e),d[T+1]=ln(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[T+0]=1-ln(v,l,"x","z",s,e),d[T+1]=1-ln(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[T+0]=1-ln(v,l,"x","y",s,e),d[T+1]=1-ln(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[T+0]=ln(v,l,"x","y",s,e),d[T+1]=1-ln(v,l,"y","x",s,t);break}}static fromJSON(e){return new gr(e.width,e.height,e.depth,e.segments,e.radius)}}const Ix=["Assault","Compact","Sidearm","Close range","Heavy","Precision","Standard rifle","Special"],Lx=[["Relay 08",1,26,8.5,30,1.65,.01,25,"#ffae51"],["Halcyon",3,22,10.2,32,1.5,.008,21,"#7edbce"],["Signal 17",8,35,5.8,24,1.9,.013,27,"#ff745a"],["Picket",1,19,13.2,36,1.4,.021,15,"#ffe36d"],["Orbit 6",5,23,11.1,32,1.3,.018,17,"#62dbff"],["Slipstream",9,16,15.6,48,1.7,.024,14,"#f89860"],["Quill 12",1,27,7.5,16,.88,.013,19,"#86e1db"],["Pocket Sun",2,37,5.2,12,1.05,.009,22,"#fac157"],["Relay Mini",7,21,10.5,18,1.1,.018,16,"#ff845a"],["Foghorn",1,62,3.6,8,1.8,.025,9,"#fda64e"],["Kickoff",4,43,6.1,12,1.7,.029,11,"#ff7c62"],["Jetty 2",10,85,2.4,6,1.35,.019,8,"#8fdff5"],["Turntable",1,24,9.5,64,2.65,.018,21,"#aedc85"],["Freight 33",6,30,7.5,54,2.9,.014,23,"#ffac49"],["Breakwater",11,18,12.3,80,3.1,.02,20,"#6ee3db"],["Solstice",1,72,2.2,9,1.95,.001,48,"#90e5ff"],["Pinpoint",5,52,3.1,14,2.1,.003,40,"#ffdb76"],["Vantage 91",12,94,1.6,6,2.15,6e-4,56,"#ff967c"],["Traverse",1,36,5.6,22,1.8,.007,30,"#ffdc8a"],["Boundary",4,44,4.6,18,1.6,.006,34,"#7fdccd"],["Summit 24",8,29,7.3,26,1.65,.009,29,"#ff9666"],["Prism Loop",1,50,3.9,12,1.75,.014,17,"#89eece"],["Arc Light",7,15,16.7,45,2.25,.015,18,"#c9abff"],["Aurora 3",12,68,2.8,10,2.05,.01,25,"#ff8d6a"]],Ut=Lx.map(([r,e,t,n,i,s,o,a,c],l)=>({name:r,category:Ix[Math.floor(l/3)],level:e,power:t,rate:n,capacity:i,recovery:s,spread:o,reach:a,color:c})),xf=["#c6a25d","#889888","#aa7045","#bd974d","#849395","#a36d52"],_r=Math.PI/2,vr=2*Math.PI,St=[0,0,0],li=[_r,0,0],wi=[0,0,_r];function Eo(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t.getContext("2d")}function wo(r){const e=new As(r.canvas);return e.colorSpace=gt,e.anisotropy=4,e}let tr,yf,Mf,Dc,Sf;function lu(r,e){const t=r.getImageData(0,0,512,512).data,n=(o,a)=>t[4*((a&511)*512+(o&511))+1],i=new Uint8Array(512*512*4);for(let o=0,a=0;o<512;o++)for(let c=0;c<512;c++,a+=4){const l=(n(c-1,o)-n(c+1,o))*e,h=(n(c,o-1)-n(c,o+1))*e,u=127/Math.sqrt(1+l*l+h*h);i[a]=128+l*u,i[a+1]=128+h*u,i[a+2]=128+u,i[a+3]=255}const s=new Bi(i,512,512);return s.flipY=!0,s.generateMipmaps=!0,s.minFilter=En,s.magFilter=It,s.wrapS=s.wrapT=rn,s.anisotropy=4,s.needsUpdate=!0,s}function Dx(){if(tr)return;let r=9271;const e=()=>((r=Math.imul(r,1664525)+1013904223|0)>>>0)/4294967296;for(const i of[!1,!0]){const s=Eo(512,512),o=s.createImageData(512,512);for(let c=0,l=0;c<512;c++)for(let h=0;h<512;h++,l+=4){const u=((h>>2^c>>2)&1?h:c)%4;let d=(i?232+(u===0?-49:u===3?10:1):251)-e()*(i?40:35);e()<.009&&(d*=.34+e()*.54),o.data[l]=o.data[l+1]=o.data[l+2]=d,o.data[l+3]=255}if(s.putImageData(o,0,0),i)for(let c=0;c<242;c++){const l=512*e(),h=512*e(),u=1+e()**2*76;s.fillStyle=["#32322716","#2a332520","#fffde122","#755c381f"][c%4],s.beginPath();for(let f=0;f<26;f++){const d=f*vr/26,p=u*(.51+e()*.53);s.lineTo(l+p*Math.cos(d)*1.3,h+p*Math.sin(d)*.68)}s.fill()}else{for(let c=0;c<1200;c++){const l=512*e(),h=512*e();s.strokeStyle=e()>.42?"#00000066":"#ffffffca",s.lineWidth=.28+e()*.88,s.beginPath(),s.moveTo(l,h),s.lineTo(l+(e()-.25)*e()*52,h+(e()-.49)*e()*20),s.stroke()}for(let c=0;c<182;c++){const l=512*e(),h=512*e(),u=.5+e()**2*65,f=s.createRadialGradient(l,h,0,l,h,u);f.addColorStop(0,"#25170538"),f.addColorStop(1,"#25170500"),s.fillStyle=f,s.fillRect(l-u,h-u,u*2,u*2);for(let d=0;d<14;d++){const p=l+(e()-.5)*u,v=h+(e()-.5)*u;s.fillStyle="#322d28a0",s.fillRect(p,v,.25+2.4*e(),.55+1.5*e()),s.fillStyle="#f8f8f591",s.fillRect(p+.35,v+1.15,1.3,1)}}}if(i)for(let c=0;c<90;c++){s.fillStyle=["#383f3238","#67633623","#2e2b2039","#b9a99147"][c%4];const l=e()*512,h=e()*512;s.beginPath();for(let u=0;u<28;u++){const f=vr*u/28,d=19+35*e();s.lineTo(l+Math.cos(f)*d*1.6,h+Math.sin(f)*d)}s.fill()}const a=wo(s);a.wrapS=a.wrapT=rn,i?(yf=a,Sf=lu(s,.005)):(tr=a,Dc=lu(s,.0052))}const t=Eo(128,128),n=t.createRadialGradient(64,64,0,64,64,64);for(const[i,s]of[[0,1],[.08,.93],[.2,.45],[.4,.16],[1,0]])n.addColorStop(i,"rgba(255,255,255,"+s+")");t.fillStyle=n,t.fillRect(0,0,128,128),Mf=wo(t)}function Nx(r){const e=Ut[r],t=Eo(512,224);t.fillStyle="#292d2c",t.fillRect(0,0,512,224),t.globalAlpha=.65,t.fillStyle=xf[r%6],t.fillRect(12,13,488,43),t.fillStyle="#111618",t.font="900 32px Arial, sans-serif",t.fillText("SL  /  FIELD OPTICS",23,46);for(let n=325;n<480;n+=32)t.beginPath(),t.moveTo(n,13),t.lineTo(n+16,13),t.lineTo(n-6,56),t.lineTo(n-22,56),t.fill();t.globalAlpha=.82,t.fillStyle="#d1cdbd",t.font="700 65px Arial, sans-serif",t.fillText(e.name.toUpperCase(),16,133,472),t.font="bold 33px monospace",t.fillText("04    "+(1008+r*3)+"-B",13,199);for(let n=322;n<499;n+=5+n*23%5)t.fillRect(n,164,1+n*7%5,38);t.strokeStyle="#b8b49a",t.lineWidth=2,t.strokeRect(4,4,504,216);for(let n=0;n<3100;n++){const i=n*213.7%512,s=(n*n*214.39+17)%224;t.fillStyle=n%3?"#2a241c8c":"#c4c0ae42",t.fillRect(i,s,1+n%4,.7+n%3)}return wo(t)}class Ux{parts={shell:[],steel:[],cloth:[],light:[]};add(e,t,n,i,s,o=!1){const a=e.index?e.toNonIndexed():e;a!==e&&e.dispose(),a.rotateX(i[0]),a.rotateY(i[1]),a.rotateZ(i[2]),a.translate(...t);const{position:c,normal:l,uv:h}=a.attributes,u=new Oe(n),f=new Float32Array(c.count*3),d=s==="cloth"?4.3:3.8;for(let p=0;p<c.count;p++){const v=Math.abs(l.getX(p)),g=Math.abs(l.getY(p)),m=Math.abs(l.getZ(p)),T=c.getX(p),M=c.getY(p),_=c.getZ(p);if(!o){const I=p-p%3,x=Math.abs(l.getX(I)+l.getX(I+1)+l.getX(I+2)),y=Math.abs(l.getY(I)+l.getY(I+1)+l.getY(I+2)),w=Math.abs(l.getZ(I)+l.getZ(I+1)+l.getZ(I+2));h.setXY(p,(x>y&&x>w?_:T)*d,(y>x&&y>w?_:M)*d)}const A=s==="light"?1:Fi.clamp(.95+M*1.25+.2*l.getY(p),.44,1.17),E=.4+.6*Math.abs(Math.sin((T+2*_)*115+M*80)),P=s==="shell"?.14*(1-Math.max(v,g,m))*E:0;f[p*3]=u.r*A+P,f[p*3+1]=u.g*A+P,f[p*3+2]=u.b*A+P}a.setAttribute("color",new Lt(f,3)),this.parts[s].push(a)}plate(e,t,n,i=.002,s=St,o="shell"){const c=Math.min(...e)<.0045&&Math.max(...e)<.1?new ei(...e):new gr(...e,1,i);this.add(c,t,n,s,o)}profile(e,t,n,i,s=.003,o="shell"){const a=new Ku(e.map(l=>new ge(-l[0],l[1]))),c=new nl(a,{depth:t-2*s,bevelEnabled:!0,bevelSegments:2,bevelSize:s,bevelThickness:s});this.add(c,[n-t/2+s,0,0],i,[0,_r,0],o)}disc(e,t,n,i,s=li,o="steel",a=20,c=t){this.add(new xs(t,c,n,a),e,i,s,o)}band(e,t,n,i,s=St,o="shell"){this.add(new ol(t,n,7,26),e,i,s,o)}path(e,t,n,i="shell"){const s=new Gu(e.map(o=>new k(...o)));this.add(new al(s,Math.max(e.length*2,9),t,t<.003?5:8,!1),St,n,St,i)}bead(e,t,n,i=St,s="cloth"){const o=new rl(1,12,8);this.add(o.scale(...t),e,n,i,s)}finish(e,t){for(const n of Object.keys(this.parts)){const i=this.parts[n];if(!i.length)continue;const s=hf(i);e.add(new ot(s,t[n]));for(const o of i)o.dispose();i.length=0}}}const xt=3158316,qt=1382423,Mt=5592914,oo=10265248,Dn=2631978,Fx=[5724483,4478555,7698797,6450005,7832454,9068613,6649468,9143665,8080957,6773581,8935749,6319480,7829593,10056778,5664105,7635590,8944999,8739657,7695708,5464673,6908766,4149580,5593167,7624262];function Ox(r,e,t){const n=Math.floor(r/3),i=r%3;Ut[r];const s=new Ux,o=n===2,a=n===4,c=n===5,l=[.32,.224,.142,.28,.34,.436,.375,.286][n]+[0,.018,-.016][i],h=[.252,.192,.143,.235,.266,.26,.245,.23][n]-[0,.014,.008][i],u=a?.063:o?.043:n===3?.058:.052,f=Fx[r],d=xf[r%6],p=a?.062:o?.043:.053,v=-l*(n===7?.52:c?.49:.79),g=h-.062,m=o?.054:.094,T=new Ot({map:t,roughness:.74,metalness:.15}),M=(D,j,ce,_e,le=.005)=>{s.disc([D,j,ce],le,.003,oo,wi,"steel",12),s.disc([D+_e*.0018,j,ce],le*.57,.001,qt,wi,"shell",6)};s.profile([[v+.02,p-.004],[v-.006,.01],[v+.018,-p],[g,-p],[h,-.003],[h-.01,p-.014],[g,p]],u*2,0,xt,.006),s.profile([[g-.01,p-.004],[h-.006,p-.018],[h+.005,-.003],[g,-p],[g-.028,-p]],u*2+.013,0,Dn,.004);const _=h+.007;s.plate([u*2+.003,.052,.014],[0,.007,_],Mt,.004,[-.13,0,0]),s.plate([u*1.52,.044,.012],[0,.007,_+.005],qt,.003,[-.13,0,0]);for(let D=0;D<4;D++)s.plate([u*1.38,.004,.006],[0,.021-D*.009,_+.011+D*.0012],D===0?f:xt,.001,[-.4,0,0]);for(const D of[-1,1])s.disc([D*u*.88,.009,_+.008],.004,.003,oo,li,"steel",12),s.disc([D*u*.88,.009,_+.01],.0025,.002,qt,li,"shell",6),s.plate([.01,.068,.018],[D*(u+.004),.011,h-.01],xt,.004,[-.22,0,0]);for(let D=0;D<5;D++)s.plate([u*1.79,.005,.005],[0,p+.001-D*.0026,g+D*.012],D===2?f:Mt,.001);const A=o?-.166:-.18;s.profile([[m-.033,-.035],[m+.034,-.035],[m+.067,A+.017],[m+.051,A],[m-.012,A],[m-.018,-.096]],.058,0,Dn,.006),s.plate([.077,.019,.079],[0,A,m+.025],xt,.004,[-.08,0,0]);for(const D of[-1,1]){s.profile([[m-.024,-.058],[m+.022,-.053],[m+.049,A+.016],[m+.001,A+.012]],.006,.031*D,Mt,.002);for(let U=0;U<6;U++)s.plate([.004,.005,.042],[.036*D,-.079-U*.013,m+.004+U*.0028],Dn,.001,[.15,0,0]);const j=g+.013,ce=Math.max(v+.01,o?-.095:-.125);s.profile([[ce+.012,p-.005],[j-.014,p-.005],[j,.009],[j-.027,-p+.006],[ce+.026,-p+.006],[ce-.004,-.02]],.009,D*(u+.003),f,.003),s.profile([[j-.058,p-.004],[j-.037,p-.004],[j-.063,-p+.008],[j-.084,-p+.008]],.003,D*(u+.01),qt,6e-4),s.profile([[j-.051,p-.004],[j-.039,p-.004],[j-.065,-p+.008],[j-.077,-p+.008]],.003,D*(u+.012),d,4e-4);const _e=(j-.081+ce+.026)/2,le=Math.min(.096,j-.106-ce);s.plate([.006,le*.47,le+.006],[(u+.009)*D,.003,_e],qt,.002);const R=new ot(new An(le,le*.4375),T);if(R.position.set((u+.0124)*D,.003,_e),R.rotation.y=D*_r,e.add(R),M(D*(u+.009),.007,j-.02,D),M(D*(u+.009),.012,ce+.017,D),!o){for(const U of[-1,1]){const Y=_e+U*(le*.5+.015);M(D*(u+.009),.021,Y,D,.004),M(D*(u+.009),-.016,Y,D,.004)}s.plate([.003,.004,.114],[(u+.009)*D,.036,_e],xt,.001),s.plate([.004,.002,.112],[(u+.01)*D,.034,_e],oo,4e-4),s.plate([.007,.006,.09],[(u+.011)*D,-.035,_e],Mt);for(let U=0;U<6;U++)s.plate([.004,.006,.009],[D*(u+.015),-.035,_e-.039+.015*U],U<4?d:qt,8e-4,St,U<4?"light":"shell")}}const P=(n===3?.061:o?.032:c?.021:n===7?.035:.039)*[1,1.12,.93][i],I=-l;s.disc([0,.002,(v+I)/2],P*.76,v-I+.05,Mt);const x=[4,2,6][i];for(let D=0;D<x;D++){const j=D/(x-1),ce=Fi.lerp(v+.008,I+.011,j);s.disc([0,.002,ce],P*(D%2?.86:.96),(v-I)/(x*1.45),D===0?f:xt,li,"shell",12),D===x-2&&s.band([0,.002,ce],P*.96,.003,d,St,"light")}const y=i===1?.035:.022;if(s.disc([0,.002,I],P,y,qt,li,"steel",i===0?12:i===1?24:8,P*1.1),s.disc([0,.002,I-y/2],P*.84,.004,oo),s.disc([0,.002,I-y/2-.001],P*.74,.005,1588550),s.band([0,.002,I-y/2-.004],P*.55,.003,d,St,"light"),s.disc([0,.002,I-y/2-.005],P*.21,.003,7569017,li,"light"),i===2)for(const D of[-1,1])s.profile([[I-.028,-P*.63],[I+.025,-P],[I+.047,P*.78],[I-.019,P*.73]],.01,D*(P+.006),f,.003),s.plate([.004,P*.42,.043],[D*(P+.012),P*.1,I+.007],qt,.001),s.plate([.003,P*.15,.037],[D*(P+.015),P*.1,I+.007],d,.001,St,"light"),s.path([[D*.031,-.028,g-.02],[D*.049,-.013,h],[D*.043,.044,h-.015],[D*.045,p+.02,g-.011]],.007,xt);else if(i===1)for(const D of[-1,1]){const j=a?-.093:-.061;s.path([[D*.024,j,v+.043],[D*.038,j-.04,v+.048],[D*.038,j-.066,.023],[D*.025,-.088,m]],.009,xt),s.disc([D*.037,j-.045,v+.056],.011,.026,f,[-.64,0,0])}else if(!o){s.plate([.083,.034,.053],[0,p*.73,v+.036],f,.006);for(let D=0;D<3;D++)s.plate([.062,.004,.007],[0,p*.73+.017,v+.018+D*.017],qt,.001)}if(n===0||n===6||n===1){const D=v-.018,j=n===1?-.058:-.083;s.profile([[D+.02,.06],[j,.06],[j+.018,.001],[j-.01,-.062],[D+.017,-.061],[D,-.02]],2*u+.014,0,n===6?f:Mt,.005);const ce=n===1?5:n===6?11:8;for(const _e of[-1,1]){for(let le=0;le<ce;le++){const R=D+.022+(j-D-.04)*le/(ce-1);s.plate([.006,.034,.009],[(u+.009)*_e,.023,R],qt,.002,[n===1?.25:-.28,0,0]),s.plate([.007,.007,.009],[(u+.009)*_e,.03,R-.001],i===1?d:xt,.002,St,i===1?"light":"shell")}s.plate([.012,.028,j-D-.022],[(u+.012)*_e,-.022,(D+j)/2],Dn,.004);for(let le=0;le<5;le++)s.plate([.01,.026,.007],[(u+.019)*_e,-.022,D+.022+le*(j-D-.044)/4],Mt,.003)}n===0&&s.plate([.073,.092,.11],[0,-.077,-.026],f,.011,[.06,0,0]),n===1&&s.path([[-.016,-.062,-.094],[-.012,-.131,-.067],[0,-.143,.018],[.018,-.101,.09]],.011,xt),n===6&&s.disc([0,-.072,-.035],.056,.087,xt,wi)}if(n===2){s.plate([.099,.038,.112],[0,-.031,-.071],f,.008);for(let D=0;D<4;D++)s.plate([.103,.021,.006],[0,-.033,-.109+D*.019],qt,.002)}if(n===3){s.disc([0,.002,-.197],.071,.127,f,li,"shell",16);for(let D=0;D<8;D++){const j=vr*D/8;s.disc([.066*Math.sin(j),.066*Math.cos(j)+.002,-.197],.012,.098,xt)}for(let D=0;D<2;D++)s.band([0,.002,-.249+D*.104],.072,.007,Mt);s.plate([.095,.048,.138],[0,-.076,-.068],xt,.008)}if(n===4){for(const D of[-1,1])s.disc([.052*D,-.089,-.022],.086,.066,f,wi,"shell",16),s.band([.086*D,-.089,-.022],.065,.007,xt,[0,_r,0]),s.disc([.088*D,-.089,-.022],.048,.013,qt,wi),s.disc([.095*D,-.089,-.022],.04,.007,Mt,wi,"steel",10),M(.099*D,-.089,-.022,D,.012),s.path([[.064*D,-.089,-.079],[.091*D,-.056,-.149],[.086*D,.014,-.19],[.024*D,.049,-.248]],.008,xt);for(let D=0;D<7;D++)s.plate([.151,.113,.012],[0,.004,-.282+D*.021],D%2?Mt:xt,.005)}if(n===5){for(const D of[-1,1])s.profile([[v+.018,-.04],[-.12,-.073],[-.08,-.039],[-.12,.03],[v,.025]],.011,.058*D,f,.003),s.path([[.042*D,-.026,-.137],[.05*D,-.02,-.229],[.035*D,-.017,-.33],[.019*D,-.012,I]],.006,xt);s.disc([0,.049,-.208],.016,.26,Mt),s.disc([0,.049,-.311],.026,.074,f,li,"shell")}if(n===7){const D=3+i;for(let j=0;j<D;j++){const ce=Fi.lerp(I+.024,v+.012,j/(D-1));s.band([0,.002,ce],.065-j*.005,.012,Mt),s.band([0,.002,ce-.006],.056-j*.005,.004,d,St,"light")}for(const j of[-1,1])s.path([[.024*j,.03,I],[.065*j,.045,-.21],[.068*j,-.02,-.12],[.04*j,-.067,-.064],[.024*j,-.027,.057]],.008,f)}const w=o?.055:a?.076:.069;s.plate([u*1.47,.018,g-v-.02],[0,p+.002,(g+v)*.5],Dn,.005);for(let D=0;D<10;D++){const j=v+.022+(g-v-.05)*D/9;s.plate([u*1.52,.009,.009],[0,p+.013,j],D===0?f:Mt,.002)}const b=o?.001:n===3?-.02:c?-.049:.019,S=w+.052;if(s.plate([.094,.025,o?.067:.094],[0,w+.009,b],xt,.004),c||n===7||i===1){const D=c?.139:n===7?.046:.032;for(const j of[-1,1])s.band([0,S,b+j*D/2],.037,.008,qt),s.band([0,S,b+j*D/2+.005],.037,.003,Mt),s.band([0,S,b+j*D/2+.006],.033,.0012,d,St,"light");for(let j=0;j<10;j++){const ce=vr*j/10;s.disc([Math.sin(ce)*.036,S+Math.cos(ce)*.036,b],.007,D,Mt)}}else{const D=o?.032:.04;s.profile([[b-.021,S-.027],[b+.02,S-.044],[b+.008,S+.021],[b-.013,S+.028]],.009,D,xt,.002),s.profile([[b-.021,S-.027],[b+.02,S-.044],[b+.008,S+.021],[b-.013,S+.028]],.009,-D,xt,.002),s.plate([2*D+.007,.009,.032],[0,S+.027,b],Mt,.004);for(const j of[-1,1])s.plate([.005,.013,.002],[j*D,S,b+.016],d,5e-4,St,"light"),M(j*(D+.005),S-.016,b,j)}const N=o?.058:g-.043,H=new sn;H.position.set(0,w+.011,N),H.rotation.x=-.62,e.add(H),s.plate([.074,.021,.054],[0,w-.006,N+.001],Dn,.003),s.plate([.086,.052,.037],[0,w+.011,N],f,.006,[-.62,0,0]);const z=Eo(512,256);z.fillStyle="#282a24",z.fillRect(0,0,512,256),z.fillStyle="#b0a688",z.fillRect(11,13,490,230),z.fillStyle="#e5dfbd",z.fillRect(18,20,476,215),z.fillStyle="#3a3a31",z.font="700 38px Arial",z.fillText("CELL",202,152),z.font="700 29px monospace",z.fillText("E",49,196),z.fillText("F",436,196),z.fillStyle="#a23516",z.fillRect(38,206,69,15);for(let D=0;D<=24;D++)z.save(),z.translate(256,304),z.rotate((D/24-.5)*1.69),z.fillStyle=D<4?"#a23516":"#242725",z.fillRect(-3,-259,D%6===0?9:5,D%6===0?49:24),z.restore();for(const D of[28,484])for(const j of[29,226])z.fillStyle="#646254",z.fillRect(D-6,j-6,12,12);const $=wo(z),V=new ot(new An(.073,.0365),new Ot({map:$,roughness:.45,metalness:.09}));V.position.z=.0188;const Q=new sn;Q.position.set(0,-.016,.0191);const B=new ot(new An(.0016,.025),new Ft({color:9514007}));B.position.y=.0125,Q.add(B),H.add(V,Q);for(const D of[-1,1]){s.disc([D*.045,w+.008,N],.014,.012,Mt,wi),M(D*.051,w+.008,N,D,.008);for(let j=0;j<5;j++)s.plate([.009,.003,.022],[D*.04,w-.001+.005*j,N+.018-.003*j],Dn,.001,[-.62,0,0])}if(!o){s.path([[-u-.006,.046,g-.019],[-u-.018,.069,g-.027],[-u-.03,.073,g-.075],[-u-.02,.051,g-.115],[-u-.012,.042,g-.131]],.004,2500384,"cloth");for(let D=0;D<3;D++)s.plate([.016,.009,.028],[-u+.008,.052,g-.043-.039*D],3684917,.002)}return{b:s,f:l,eye:S,w:u,mount:m,pivot:Q,dial:$}}function hu(r,e,t,n){const i=new k(...e),s=new k(...t),o=s.clone().sub(i).normalize(),a=o.clone().cross(new k(0,1,0)).normalize(),c=o.clone().cross(a),l=6841937,h=[[0,.082],[.12,.088],[.23,.074],[.27,.073],[.32,.084],[.37,.071],[.413,.075],[.44,.072],[.467,.062],[.512,.073],[.56,.065],[.59,.066],[.62,.071],[.68,.064],[.689,.06],[.72,.068],[.738,.064],[.77,.058],[.8,.065],[.83,.058],[.85,.056],[.89,.046],[1,.042]],u=[],f=[],d=[],p=32;function v(A,E,P){const I=A<.85?.009*Math.sin(2*P+7*A)+.006*Math.cos(P*4+14*A):0,x=E*(1+.065*Math.sin(3*P+A*8)+.04*Math.sin(P*7+A*14)+.028*Math.sin(4*P-A*37));return i.clone().lerp(s,A).addScaledVector(a,Math.sin(P)*x).addScaledVector(c,Math.cos(P)*x).addScaledVector(o,I)}for(let A=0;A<h.length;A++){const[E,P]=h[A];for(let I=0;I<=p;I++){const x=vr*I/p,y=v(E,P,x);if(u.push(y.x,y.y,y.z),d.push(E*1.55,I/p*2),A!==0&&I<p){const w=(A-1)*(p+1)+I,b=w+1;f.push(w,w+p+1,b,b,w+p+1,b+p+1)}}}const g=new dt;g.setAttribute("position",new Xe(u,3)),g.setAttribute("uv",new Xe(d,2)),g.setIndex(f),g.computeVertexNormals(),r.add(g,St,l,St,"cloth",!0);for(const A of[2.72,2.84]){const E=[];for(let P=2;P<h.length-2;P++){const[I,x]=h[P],y=v(I,x+5e-4,A);E.push(y.toArray())}r.path(E,.00135,3553583,"cloth");for(let P=0;P<E.length-1;P++){const I=new k(...E[P]),x=new k(...E[P+1]),y=I.clone().lerp(x,.34);y.addScaledVector(c,-.0013),r.disc(y.toArray(),7e-4,.0036,10064765,[1.4,-.82,0],"cloth",5)}}const m=i.clone().lerp(s,.938),T=new Rt().setFromUnitVectors(new k(0,1,0),o);r.add(new xs(.047,.053,.058,18).applyQuaternion(T),m.toArray(),qt,St,"cloth");for(const A of[-.02,.012,.017])r.add(new xs(.053,.052,.003,18).applyQuaternion(T),m.clone().addScaledVector(o,A).toArray(),Mt,St,"cloth");const M=m.clone().addScaledVector(c,-.045).addScaledVector(a,.013*n),_=new Rt().setFromRotationMatrix(new je().makeBasis(a,o,c.clone().negate()));r.add(new gr(.045,.036,.013,1,.002).applyQuaternion(_),M.toArray(),xt,St,"shell");for(let A=0;A<4;A++){const E=M.clone().addScaledVector(c,-.007).addScaledVector(a,.009*(A-1.5));r.add(new gr(.004,.022,.003,1,7e-4).applyQuaternion(_),E.toArray(),A===1?8159602:Mt,St,"cloth")}}function Bx(r,e,t,n,i){const l=Math.floor(i/3)===2?-.045:-Math.min(.184,t*.53),h=Math.floor(i/3)===4?.022:0,u=[-e-.073-h,-.124,l+.048];hu(r,[-.445,-.218,l+.266],u,-1),r.bead([-e-.034-h,-.099,l+.015],[.064,.046,.067],4078645,[.16,.13,.75]),r.bead([-e-.026-h,-.064,l+.008],[.042,.053,.062],5262918,[.12,.17,.34]);for(let p=0;p<4;p++){const v=l-.043+p*.027,g=.0148-p*5e-4;r.path([[-e-.033-h,-.067,v],[-e-.014,-.093-h,v],[.014,-.084-h,v],[e-.002,-.069-h,v],[e+.014,-.043-h,v]],g,4078645,"cloth"),r.bead([e+.014,-.043-h,v],[g,g,g],5262918),r.bead([-e-.047-h,-.072,v],[.019,.021,.013],Dn)}const f=-e-.038-h;r.path([[f,-.075,l+.041],[f-.012,-.036,l+.018],[f-.003,-.012,l-.019],[f+.012,-.006,l-.056]],.019,5262918,"cloth"),r.bead([f+.012,-.006,l-.055],[.019,.02,.023],4078645),r.bead([f-.003,.004,l-.022],[.015,.007,.023],Dn,[.19,-.28,.2],"shell"),r.path([[f-.029,-.036,l+.031],[f-.021,-.005,l-.011],[f-.008,.006,l-.05]],.00115,10194806,"cloth"),r.path([[f-.028,-.096,l+.049],[f-.035,-.064,l+.041],[f-.032,-.026,l+.012]],.00135,10194806,"cloth"),r.bead([f-.014,-.068,l+.041],[.022,.036,.021],4078645,[.19,.17,.45]);for(let p=0;p<4;p++){r.bead([f-.03+p*.003,-.044+.01*p,l+.023-.008*p],[.009,.004,.017],Dn,[.39,-.25,.3],"shell");const v=-.081+p*.008,g=l+.054-p*.001;r.path([[f-.034,v,g-.004],[f-.027,v+.002,g+.005],[f-.016,v+.003,g+.009]],.0018,2434857,"cloth")}const d=[.086,-.121,n+.103];hu(r,[.275,-.247,.46],d,1),r.bead([.048,-.11,n+.043],[.049,.075,.051],4078645,[-.35,.3,-.2]),r.path([[.028,-.087,n+.066],[-.02,-.069,n+.059],[-.042,-.066,n+.022],[-.045,-.06,n-.013]],.019,5262918,"cloth"),r.bead([-.045,-.06,n-.013],[.019,.019,.02],5262918);for(let p=0;p<4;p++){const v=-.077-.024*p,g=n+.005*p;r.path([[.064,v,g+.031],[.053,v,g-.022],[.019,v,g-.042],[-.024,v,g-.036]],.0135,5262918,"cloth"),r.bead([-.024,v,g-.036],[.014,.014,.014],4078645)}}function uu(r,e){Dx();const t=Ut[r],n=Math.floor(r/3),i=r%3,s=new sn,o=new sn;s.name=t.name,s.add(o);const a=Nx(r),{b:c,f:l,eye:h,w:u,mount:f,pivot:d,dial:p}=Ox(r,o,a),v=new Ot({vertexColors:!0,map:tr,roughness:.64,metalness:.17}),g={shell:new Ot({vertexColors:!0,map:tr,normalMap:Dc,roughness:.62,metalness:.21}),steel:new Ot({vertexColors:!0,map:tr,normalMap:Dc,roughness:.43,metalness:.57}),cloth:new Ot({vertexColors:!0,map:yf,normalMap:Sf,roughness:.96,metalness:0}),light:v};e&&Bx(c,u,l,f,r),c.finish(o,g);const m=new Mc(new yo({map:Mf,color:16767900,depthWrite:!1,blending:Ni,toneMapped:!1}));if(m.position.set(0,.018,-l-.039),m.visible=!1,e)o.add(m);else{const y=new On().setFromObject(o);o.position.copy(y.getCenter(new k)).negate();const w=Math.min(.86/(y.max.z-y.min.z),.64/(y.max.y-y.min.y));o.position.multiplyScalar(w),o.scale.setScalar(w)}let T=0,M=0,_=0;const A=n===2?.86:n===4?1.06:1,E=[-.072,-.035,-.098][i];let P=1;function I(y,w,b,S,N,H,z,$=1,V=1){P=Fi.damp(P,$,17,y),d.rotation.z=(.5-P)*1.73,T+=y;const Q=Math.sin(Math.PI*H);if(v.color.setScalar(.69),!e)return;const B=N*N;m.visible=B>.014,m.material.opacity=Math.min(.45,B*.55),m.scale.setScalar((.09+.09*B)*A);const D=1-S;_=Fi.damp(_,Math.min(1,w/4),13,y),M+=y*w*1.11;const j=Math.sin(M)*_*V,ce=Math.cos(M*2)*_*V,_e=Math.sin(T*1.92)*V,le=Q*Q,R=V*B*(.007+t.power*11e-5);s.position.set(D*(.175*A+j*(.009+.011*b)+.002*Math.cos(T*1.35)*V)-.052*b-.025*le+.095*z,-h+D*(h-.185*A+.0026*_e+ce*(.006+.004*b))-b*.087+R-.074*le-.32*z,-.485+.055*(n===2?1:0)-.036*S+.021*b+.014*j*D+.018*B+.059*le+.1*z),s.rotation.set(D*(.102+.007*ce+.005*_e)+R*1.9-.036*b+.16*le-.49*z,D*(.194+.018*j)+b*.49+le*(.22+i*.054)-z*.32,D*(E+.015*j)-.43*b-(.73+i*.09)*le-.18*z+R*.4,"YXZ")}function x(){s.removeFromParent();const y=new Set(Object.values(g));s.traverse(w=>{w instanceof ot&&(w.geometry.dispose(),y.add(w.material))});for(const w of y)w.dispose();m.material.dispose(),a.dispose(),p.dispose()}return I(0,0,0,0,0,0,0),{root:s,update:I,dispose:x}}const Ao={Forward:"KeyW",Back:"KeyS",Left:"KeyA",Right:"KeyD",Sprint:"ShiftLeft",Jump:"Space",Crouch:"KeyC",Pulse:"Mouse0",Focus:"Mouse2",Recharge:"KeyR",Utility:"KeyQ",Swap:"KeyF",Scoreboard:"Tab"},nr=r=>Math.min(12,1+Math.floor(r/650)),Nc=["Recruit","Scout","Runner","Pathfinder","Corporal","Tracker","Sergeant","Warden","Lieutenant","Captain","Commander","Marshal"],Ii=r=>String(r).padStart(2,"0"),mo=r=>Math.floor(Math.ceil(r)/60)+":"+Ii(Math.ceil(r)%60),ir=r=>r.replace("Key","").replace("Digit","").replace("Mouse0","LMB").replace("Mouse1","MMB").replace("Mouse2","RMB").replace(/(Shift|Control|Alt)(Left|Right)/,"$1 $2"),xr=[{name:"Echo",help:"Reveal rivals on your map for 7 seconds.",color:13743206},{name:"Mist",help:"Break sight lines in a cloud for 8 seconds.",color:15201791},{name:"Mend",help:"Restore nearby teammates’ shields for 9 seconds.",color:10928558}],bf=()=>({xp:0,tags:0,outs:0,wins:0,matches:0,streak:0,hits:0,shots:0,seconds:0,rewards:[],slot:0,kits:[{primary:0,backup:6,util:0},{primary:3,backup:9,util:1},{primary:15,backup:18,util:2}],settings:{difficulty:1,quality:2,adapt:!0,resolution:100,shadows:0,detail:0,cap:0,filtering:0,atmosphere:!0,reflection:!0,motion:60,ambient:65,fov:71,sensitivity:50,volume:60,showFPS:!1,team:0,duration:180,keys:{...Ao}}}),Tf=[["On the clock","Complete a match",1,r=>r.matches],["Clean run","Tag three in one life",3,r=>r.streak],["Signal lock","Land 50 pulses",50,r=>r.hits],["Shift lead","Win five matches",5,r=>r.wins],["Regular","Tag 100 opponents",100,r=>r.tags]],Ef="shiftline-profile-v1";let Ro=!0;function kx(){const r=bf();try{const e=JSON.parse(localStorage.getItem(Ef)??"null");if(e&&e.kits?.length===3&&e.kits.every(t=>Ut[t.primary]&&Ut[t.backup]&&xr[t.util]))return{...r,...e,settings:{...r.settings,...e.settings,keys:{...Ao,...e.settings.keys}}}}catch{Ro=!1}return r}function hi(r){try{localStorage.setItem(Ef,JSON.stringify(r)),Ro=!0}catch{Ro=!1}}function fu(r,e,t){const n=nr(r.xp);r.xp+=e,Tf.forEach(([i,,s,o],a)=>{!r.rewards.includes(a)&&o(r)>=s&&(r.rewards.push(a),r.xp+=200,t(i+"  /  +200 XP"))}),nr(r.xp)>n&&t("Rank up  /  "+Nc[nr(r.xp)-1]),hi(r)}const Yt=(r,e,t)=>Math.max(e,Math.min(t,r)),bn=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),gl=ff.map(r=>({l:r.x-r.w*.5,r:r.x+r.w*.5,n:r.z-r.d*.5,s:r.z+r.d*.5,h:r.h}));function du(r,e=.36){for(let t=0;t<2;t++){for(const n of gl){if(r.x<=n.l-e||r.x>=n.r+e||r.z<=n.n-e||r.z>=n.s+e)continue;const i=r.x-Yt(r.x,n.l,n.r),s=r.z-Yt(r.z,n.n,n.s),o=i*i+s*s;if(o>0&&o<e*e){const a=e/Math.sqrt(o)-1;r.x+=i*a,r.z+=s*a}else if(!o){const a=Math.min(r.x-n.l,n.r-r.x,r.z-n.n,n.s-r.z);a===r.x-n.l?r.x=n.l-e:a===n.r-r.x?r.x=n.r+e:a===r.z-n.n?r.z=n.n-e:r.z=n.s+e}}r.x=Yt(r.x,-18+e,18-e),r.z=Yt(r.z,-26+e,26-e)}}function Li(r,e,t,n,i,s,o,a=0){const c=1/(n||1e-10),l=1/(s||1e-10),h=1/(i||1e-10);let u=Math.min(o,((n>=0?18:-18)-r)*c,((s>=0?26:-26)-t)*l,((i>=0?12:0)-e)*h);for(const f of gl){const d=(f.l-a-r)*c,p=(f.r+a-r)*c,v=(f.n-a-t)*l,g=(f.s+a-t)*l,m=Math.max(0,Math.min(d,p),Math.min(v,g),i<0?(f.h-e)*h:0);if(m>=u)continue;const T=Math.min(Math.max(d,p),Math.max(v,g),i>=0?(f.h-e)*h:u);m<=T&&(u=m)}return Math.max(0,u)}const tn=72,wf=104,Mr=tn*wf,ds=new Uint8Array(Mr),Pa=new Int32Array(Mr),ci=new Int32Array(Mr);function Co(r){return r%tn*.5-17.75}function Po(r){return(r/tn|0)*.5-25.75}for(let r=0;r<Mr;r++){const e=Co(r),t=Po(r);Math.abs(e)>17.56||Math.abs(t)>25.56||(ds[r]=+!gl.some(n=>e>n.l-.43&&e<n.r+.43&&t>n.n-.43&&t<n.s+.43))}function pu(r,e){const t=Yt(Math.floor((r+18)*2),1,tn-2)+tn*Yt(Math.floor((e+26)*2),1,wf-2);if(ds[t])return t;let n=t,i=1/0;for(let s=0;s<Mr;s++)if(ds[s]){const o=(Co(s)-r)**2+(Po(s)-e)**2;o<i&&(i=o,n=s)}return n}const zx=[1,-1,tn,-tn,tn+1,tn-1,-tn+1,-tn-1];function Hx(r,e,t,n){const i=pu(r,e),s=pu(t,n);ci.fill(-1),ci[i]=i,Pa[0]=i;let o=0,a=1;for(;o<a&&ci[s]===-1;){const l=Pa[o++];for(const h of zx){const u=l+h;if(!(!ds[u]||ci[u]!==-1)){if(Math.abs(h)>1&&Math.abs(h)!==tn){const f=Math.sign(h)*tn;if(!ds[l+f]||!ds[u-f])continue}ci[u]=l,Pa[a++]=u}}}let c=ci[s]===-1?i:s;for(;c!==i;){const l=Co(c)-r,h=Po(c)-e,u=Math.hypot(l,h);if(ci[c]===i||Li(r,.3,e,l/u,0,h/u,u,.355)>=u-.001)break;c=ci[c]}return{x:Co(c),z:Po(c)}}function mu(){const r=new yc,e=new Ts(16771263,3.4),t=new Ts(14940927,4.7);return e.position.set(-3,4,2),t.position.set(2,2,-2),r.add(new sf(15069439,10983820,1.65),e,t),r}const Vx=()=>{const r=document.createElement("canvas");r.width=r.height=64;const e=r.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(const[n,i]of[[0,1],[.08,1],[.23,.46],[.55,.12],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new As(r)},Gx=[.66,.85,1,1.18],Wx=[1024,1536,2048,4096];class Xx{constructor(e){this.p=e;const t=this.renderer;t.autoClear=!1,t.info.autoReset=!1,t.shadowMap.enabled=!0,t.shadowMap.type=Fc,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,t.toneMapping=gu,t.toneMappingExposure=1,this.ready=Tx(this.world,()=>{this.cacheDirty=!0}).then(()=>{this.materialsReady=!0,t.shadowMap.needsUpdate=!0,this.cacheDirty=!0}),this.sun=this.world.children.find(i=>i instanceof Ts&&i.castShadow),this.ring.rotation.x=-Math.PI/2,this.utility.add(this.puck,this.ring,...this.mist),this.utility.visible=!1,this.world.add(this.utility);const n=new _n({uniforms:{frame:{value:this.layer.texture},px:{value:new ge}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D frame;uniform vec2 px;
      void main(){
        vec3 col=texture2D(frame,v).rgb*.17;
        for(int i=0;i<12;i++){
          float a=float(i)*2.4;
          col+=texture2D(frame,v+vec2(cos(a),sin(a))*sqrt(float(i)+1.)*px).rgb*.06916666;
        }
        col=mix(col,vec3(dot(col,vec3(.25,.65,.10))),.28);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.quad.add(new ot(new An(2,2),n)),this.quality(),addEventListener("resize",()=>this.resize())}p;canvas=document.querySelector("#world");renderer=new pv({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1});world=new yc;motion=new Sv;profile=new bv(this.renderer.getContext());air=_v(this.world);ready;probe;prepared=new Map;previewAngle=0;lean=0;lobby=new At(54,1,.052,135);camera=new At(60,1,.052,135);itemCamera=new At(65,1,.009,8);actorCamera=new At(36,1,.04,9);actor=mu();display=mu();hero=[];rigs=[];hand;handId=-1;item;itemId=-1;rot=0;menuTime=0;sun;layer=new mi(1,1,{colorSpace:gt});quad=new yc;orth=new Uo(-1,1,1,-1,0,1);cacheDirty=!0;materialsReady=!1;scale=1;fps=0;count=0;sample=0;running=!1;adapt=1;slow=0;fast=0;width=1;height=1;glow=Vx();trails=Array.from({length:16},()=>{const e=new Mc(new yo({map:this.glow,transparent:!0,blending:Ni,depthWrite:!1}));return this.world.add(e),e.visible=!1,{point:e}});utility=new sn;puck=new ot(new il(.112,1),new Ot({metalness:.52,roughness:.38}));ring=new ot(new sl(.976,1,80),new Ft({side:Vt,transparent:!0,opacity:.3,depthWrite:!1}));mist=Array.from({length:32},()=>new Mc(new yo({map:this.glow,transparent:!0,depthWrite:!1,color:12240073})));pos=new k;lastYaw=0;lastPitch=0;turnLag=0;pitchLag=0;daylight=0;quality(){this.adapt=1;const e=this.p.settings,t=e.quality,n=this.sun.shadow,i=Wx[e.shadows?e.shadows-1:t];if(this.slow=this.fast=0,e.reflection&&t>0&&!this.probe){const o=this.renderer.getContext();(o.getExtension("EXT_color_buffer_float")||o.getExtension("EXT_color_buffer_half_float"))&&(this.probe=mv(this.renderer))}const s=e.reflection&&t>0?this.probe?.texture??null:null;for(const o of[this.actor,this.display])o.environment=s,o.environmentIntensity=.48;this.air.dust.visible=e.atmosphere&&t>0;for(const o of this.world.children)(o.name==="Skylight scatter"||o.name==="Apron light")&&(o.visible=e.atmosphere);if(this.materialsReady){const o=e.filtering?2**(e.filtering-1):[1,2,4,8][t];Mv(this.world,i>=4096,Math.min(o,this.renderer.capabilities.getMaxAnisotropy()))}n.mapSize.x!==i&&(n.map?.dispose(),n.map=null,n.mapSize.set(i,i)),this.renderer.shadowMap.needsUpdate=!0,this.resize()}resize(){this.width=window.innerWidth,this.height=window.innerHeight;const e=this.renderer,t=this.width/this.height,n=this.p.settings.quality;this.scale=Math.min(Math.min(devicePixelRatio,1.4)*Gx[n]*this.adapt*this.p.settings.resolution*.01,Math.sqrt([98e4,164e4,265e4,415e4][n]/(this.width*this.height)));const i=Math.round(this.width*this.scale),s=Math.round(this.height*this.scale);(this.canvas.width!==i||this.canvas.height!==s)&&e.setSize(i,s,!1);for(const l of[this.camera,this.itemCamera,this.actorCamera,this.lobby])l.aspect=t,l.updateProjectionMatrix();const o=Math.min(1350,this.width),a=Math.round(o/t);this.layer.setSize(o,a),this.quad.children[0].material.uniforms.px.value.set(.95/o,.95/a),this.cacheDirty=!0}sampleFrame(e){if(this.count++,this.sample+=e,!(this.sample<1.25)){if(this.fps=this.count/this.sample,this.running&&this.p.settings.adapt){const t=this.p.settings.cap===1;this.slow=this.fps<(t?26:51)?this.slow+1:0,this.fast=this.fps>(t?29:58.5)?this.fast+1:0;const n=Yt(this.adapt+(this.slow>=2?-.095:this.fast>=5?.04:0),.63,1);n!==this.adapt&&(this.adapt=n,this.slow=this.fast=0,this.resize())}this.count=this.sample=0}}async prepare(){for(let e=0;e<2;e++){const t=cu(e,e);this.hero.push(t),this.actor.add(t.root)}this.world.userData.updateDepot?.(10,20,this.p.settings.quality,0),this.quality(),this.renderer.extensions.has("KHR_parallel_shader_compile")?await this.renderer.compileAsync(this.world,this.camera):this.renderer.compile(this.world,this.camera),this.prepareKit()}prepareKit(){const e=this.p.kits[this.p.slot];for(const[t,n]of this.prepared)t!==e.primary&&t!==e.backup&&(n.dispose(),this.prepared.delete(t));for(const t of[e.primary,e.backup])if(!this.prepared.has(t)){const n=uu(t,!0);n.root.visible=!1,this.prepared.set(t,n),this.display.add(n.root)}this.renderer.compile(this.display,this.itemCamera)}menu(e,t=-1){this.running=!1,this.menuTime+=e;const n=this.renderer,i=this.actorCamera;if(n.info.reset(),this.cacheDirty){for(const s of this.rigs)s.root.visible=!1;for(const s of this.trails)s.point.visible=!1;this.utility.visible=!1,this.lobby.position.set(8,3.1,15),this.lobby.lookAt(-6,3.68,-1),n.setRenderTarget(this.layer),n.clear(),n.render(this.world,this.lobby),n.setRenderTarget(null),this.cacheDirty=!1}if(n.clear(),n.render(this.quad,this.orth),n.clearDepth(),t>=0){const[s,o,a]=this.display.children;s.intensity=1.65,o.intensity=3.4,a.intensity=4.7,o.position.set(-3,4,2),this.itemId!==t&&(this.item?.dispose(),this.item=uu(t,!1),this.itemId=t,this.rot=this.previewAngle=0,this.display.add(this.item.root));const c=this.item;c.update(e,0,0,0,0,0,0),this.previewAngle=bn(this.previewAngle,this.rot,10,e),c.root.rotation.set(.11,1.29+this.previewAngle+Math.sin(this.menuTime*.5)*.09,-.045,"YXZ"),i.position.set(0,.19,Math.max(1.75,3.65/i.aspect)),i.lookAt(0,0,0),i.setViewOffset(this.width,this.height,-this.width*.185,this.height*.035,this.width,this.height),n.render(this.display,i)}else{const s=this.p.settings.team;for(let a=0;a<2;a++)this.hero[a].root.visible=a===s;const o=this.hero[s];o.root.rotation.y=2.59+Math.sin(this.menuTime*.28)*.035,o.update(e,0,0,!1,-.15,0),i.position.set(0,1.38,Math.max(2.19,2.42/i.aspect)),i.lookAt(0,1.325,0),i.setViewOffset(this.width,this.height,-this.width*.147,0,this.width,this.height),n.render(this.actor,i)}}newGame(e){this.cacheDirty=!0;for(const t of e.players.slice(1)){const n=this.rigs[t.id-1];if(n&&n.root.userData.team===t.team)continue;n&&(n.root.removeFromParent(),n.root.getObjectByName("Runner").skeleton.dispose());const i=cu(t.team,t.id);i.root.userData.team=t.team,this.rigs[t.id-1]=i,this.world.add(i.root)}this.hand=void 0,this.handId=-1,this.motion.remember(e),this.lean=this.daylight=0,this.profile.reset(),(!this.prepared.has(e.kit.primary)||!this.prepared.has(e.kit.backup))&&this.prepareKit(),this.sample=this.count=this.slow=this.fast=0,this.camera.fov=this.p.settings.fov,this.camera.updateProjectionMatrix(),this.lastPitch=e.me.pitch,this.lastYaw=e.me.yaw,this.turnLag=this.pitchLag=0}play(e,t,n=1){this.running=!0;const i=this.motion.sample(e,n),s=i[0],o=this.renderer,a=this.camera,c=this.p.settings;o.info.reset();const l=c.motion/100,h=Math.min(1,s.speed/4)*(1-s.focus*.8)*(s.y?.18:1),u=e.me.vx*Math.cos(s.yaw)-e.me.vz*Math.sin(s.yaw);this.lean=bn(this.lean,-u*.0014,12,t),a.rotation.set(s.pitch-(s.out?.13:0)+e.me.fire*.002*l,s.yaw,l*(.005*h*Math.cos(s.phase/2)+this.lean),"YXZ");const f=s.eye+l*(h*.022*Math.sin(s.phase)-.048*Math.sin(s.land*Math.PI));a.position.set(s.x,s.out?1.04:f,s.z);const d=bn(a.fov,c.fov+5*l*s.run-(e.spec.category==="Precision"?34:17)*s.focus,18,t);Math.abs(d-a.fov)>1e-4&&(a.fov=d,a.updateProjectionMatrix()),a.updateMatrixWorld(),this.air.time.value+=t,this.world.userData.updateDepot?.(s.x,s.z,c.detail?c.detail-1:c.quality,t);for(let y=1;y<i.length;y++){const w=i[y],b=this.rigs[y-1],S=Math.hypot(w.x-s.x,w.z-s.z),N=S>5&&Li(s.x,f,s.z,(w.x-s.x)/S,0,(w.z-s.z)/S,S)<S-.5;b.root.visible=!w.out&&!(N&&Li(s.x,Math.max(f,w.eye+.2),s.z,(w.x-s.x)/S,0,(w.z-s.z)/S,S)<S-.5),b.root.visible&&(b.root.position.set(w.x,w.y,w.z),b.root.rotation.y=w.yaw,b.update(t,w.speed,w.crouch,w.y>0,w.pitch,e.players[y].fire))}for(let y=0;y<this.trails.length;y++){const w=e.flashes[y],{point:b}=this.trails[y];b.visible=!!w,w&&(b.material.color.setHex(w.hit?16039801:14867136),b.position.set(w.tx,w.ty,w.tz),b.scale.setScalar((w.hit?.34:.21)+w.age*.85),b.material.opacity=.78*(1-w.age*8))}const p=e.orb;if(this.utility.visible=!!p,p){const y=xr[p.type].color;this.puck.position.set(p.x,p.y,p.z),this.puck.material.color.setHex(y),this.puck.material.emissive.setHex(y).multiplyScalar(.08),this.ring.visible=p.live,this.ring.material.color.setHex(y),this.ring.position.set(p.x,.04,p.z),this.ring.scale.setScalar(p.type===0?p.age%1*7:p.type===2?4.5:3.2),this.mist.forEach((w,b)=>{if(w.visible=p.live&&p.type===1,!w.visible)return;const S=b*2.4+p.age*.27,N=Math.sqrt(b)*.38;w.position.set(p.x+Math.cos(S)*N,.45+b%8*.33,p.z+Math.sin(S)*N),w.scale.setScalar(4.7),w.material.opacity=Math.min(.82,p.age*2,8-p.age)})}if(o.clear(),o.render(this.world,a),s.out)return;const v=e.device!==this.handId&&this.handId>=0&&e.swap>.5;!v&&e.device!==this.handId&&(this.hand=this.prepared.get(e.device),this.handId=e.device);const g=v?2*(1-e.swap):Math.min(1,2*e.swap),m=g*g*(3-2*g);this.item&&(this.item.root.visible=!1),this.hand.root.visible=!0,this.hand.update(t,s.speed,s.run,s.focus,e.me.fire,e.charge?1-e.charge/e.spec.recovery:0,m,e.ammo[e.selected]/e.spec.capacity,l);const T=(1-s.focus*.94)*l;this.turnLag=Yt(this.turnLag*Math.exp(-t*14)+s.yaw-this.lastYaw,-.15,.15),this.pitchLag=Yt(this.pitchLag*Math.exp(-t*14)+s.pitch-this.lastPitch,-.12,.12),this.lastYaw=s.yaw,this.lastPitch=s.pitch;const M=this.hand.root;M.position.x+=T*(this.turnLag*.095+.017-.035*s.run),M.position.y-=T*(this.pitchLag*.135+.006*s.vy+.029*Math.sin(Math.PI*s.land)),M.rotation.z-=this.turnLag*.32*T,M.rotation.y-=this.turnLag*.31*T;const _=s.x-.69*(13.16-f),A=Math.abs(_/(1-Math.sign(_)*.69*.229)),E=A>1.34&&A<4.58||A>9.41&&A<13.29||s.x<-13&&Math.abs(s.z)<6.5;this.daylight=bn(this.daylight,+E,11,t);const[P,I,x]=this.display.children;P.intensity=1.23+this.daylight*.42,I.position.set(-.69,1,-.46).transformDirection(a.matrixWorldInverse),I.intensity=1.05+this.daylight*3.85,x.intensity=1.36+this.daylight*.66,o.clearDepth(),o.render(this.display,this.itemCamera),this.hand.root.visible=!1,this.item&&(this.item.root.visible=!0)}}const _l=["Harbor","Forge"],jx=["You","Kestrel","Patch","Flint","Cinder","Locke","Rook","Atlas"];class qx{constructor(e,t){this.id=e,this.team=t,this.name=jx[e]}id;team;x=0;z=0;y=0;vx=0;vy=0;vz=0;yaw=0;pitch=0;speed=0;crouch=0;run=0;focus=0;phase=0;step=0;land=0;hp=100;out=0;safe=0;hit=0;fire=0;cool=0;seen=0;tags=0;outs=0;streak=0;best=0;target=-1;think=0;wait=0;pathTime=0;dest={x:0,z:0};strafe=1;change=0;name;get eye(){return this.y+1.59-this.crouch*.49}}class Yx{constructor(e,t,n){this.p=e,this.audio=t,this.notify=n,this.time=e.settings.duration,this.limit=this.time===60?12:this.time===180?30:50,this.initXP=e.xp,this.kit={...e.kits[e.slot]};for(let i=0;i<8;i++){const s=new qx(i,i<4?e.settings.team:1-e.settings.team);this.players.push(s),this.spawn(s,!0)}}p;audio;notify;players=[];scores=[0,0];time;limit;elapsed=0;done=!1;shots=0;hits=0;initXP;kit;selected=0;ammo=[0,0];charge=0;swap=0;utilWait=0;orb=null;flashes=[];feed=[];keys=new Set;taps=new Set;marker=0;tagMessage="";messageTime=0;ouch=0;incoming=0;lastTagger="";get me(){return this.players[0]}get device(){return this.selected===0?this.kit.primary:this.kit.backup}get spec(){return Ut[this.device]}get echo(){return this.orb?.live&&this.orb.type===0}spawn(e,t){const n=e.team===0?1:-1;if(e.x=[-1.96,-5,5,10][e.id%4]*n,e.z=22*n,!t){let i=-1;for(const s of[-14,-9,-5,0,5,9,14]){let o=Math.random()*5,a=40;for(const c of this.players)if(c!==e&&!c.out){const l=Math.hypot(c.x-s,c.z-e.z);l<1.4&&(o-=30),e.team!==c.team&&(a=Math.min(a,l))}o+a>i&&(e.x=s,i=o+a)}}du(e),e.yaw=e.team===0?0:Math.PI,e.vx=e.vy=e.vz=e.y=e.pitch=e.hit=e.cool=e.crouch=e.run=e.focus=e.fire=e.phase=e.land=e.seen=0,e.think=.08*e.id,e.target=-1,e.pathTime=0,e.change=0,e.safe=1.9,e.hp=100,e.id||(this.selected=0,this.charge=this.utilWait=0,this.swap=.36,this.ammo=[Ut[this.kit.primary].capacity,Ut[this.kit.backup].capacity])}look(e,t){const n=this.me;if(n.out||this.done)return;const i=45e-6*this.p.settings.sensitivity*(1-.42*n.focus);n.yaw-=e*i,n.pitch=Yt(n.pitch-t*i,-1.36,1.36)}press(e){this.keys.has(e)||this.taps.add(e),this.keys.add(e)}clear(){this.keys.clear(),this.taps.clear()}canSee(e,t){const n=t.x-e.x,i=t.z-e.z,s=t.eye-.18-e.eye,o=Math.hypot(n,s,i);if(!o||Li(e.x,e.eye,e.z,n/o,s/o,i/o,o)<o-.03)return!1;const a=this.orb;if(a?.live&&a.type===1){const c=Yt(((a.x-e.x)*n+(a.z-e.z)*i)/(n*n+i*i),0,1);if((e.x+c*n-a.x)**2+(e.z+c*i-a.z)**2<10)return!1}return!0}move(e,t,n,i){const s=e.y>0?3:t||n?17:22;e.vx=bn(e.vx,t,s,i),e.vz=bn(e.vz,n,s,i);const o=e.x,a=e.z;e.x+=e.vx*i,e.z+=e.vz*i;for(const c of this.players)if(c!==e&&!c.out){const l=e.x-c.x,h=e.z-c.z,u=Math.hypot(l,h);if(u>0&&u<.76){const f=(.76-u)/u*(e.id?.65:.38);e.x+=l*f,e.z+=h*f}}du(e),e.speed=Math.min(7,Math.hypot(e.x-o,e.z-a)/i),e.y>0||e.vy>0?(e.vy-=17*i,e.y+=e.vy*i,e.y<=0&&(e.y=e.vy=0,e.land=1,e.id||this.audio.play("land"))):(e.phase+=e.speed*i*2.22,e.step-=e.speed*i,e.step<=0&&e.speed>.5&&(e.step=e.run>.5?1.65:1.36,e.id?Math.hypot(e.x-this.me.x,e.z-this.me.z)<13&&this.audio.play("step",e.x,e.z):this.audio.play("step")))}input(e,t){const n=u=>this.keys.has(u)||this.taps.has(u),i=+n("Right")-+n("Left"),s=+n("Forward")-+n("Back");this.taps.has("Swap")&&!this.swap&&(this.selected=1-this.selected,this.swap=1,this.charge=0,this.audio.play("click")),this.swap=Math.max(0,this.swap-3.65*t);const o=this.spec;this.charge>0&&(this.charge=Math.max(0,this.charge-t),this.charge||(this.ammo[this.selected]=o.capacity)),!this.charge&&!this.swap&&(this.taps.has("Recharge")||!this.ammo[this.selected])&&this.ammo[this.selected]<o.capacity&&(this.charge=o.recovery,this.audio.play("charge"));const a=s>0&&n("Sprint")&&!n("Crouch")&&!n("Focus")&&!n("Pulse")&&!this.charge;e.run=bn(e.run,+a,11,t),e.focus=bn(e.focus,+(n("Focus")&&!this.charge&&!this.swap),16,t),e.crouch=bn(e.crouch,+n("Crouch"),15,t);const c=(4+2.35*e.run-1.95*e.crouch)*(1-.36*e.focus)/Math.max(1,Math.hypot(i,s));this.taps.has("Jump")&&!e.y&&!n("Crouch")&&(e.vy=4.5,this.audio.play("jump"));const l=Math.sin(e.yaw),h=Math.cos(e.yaw);if(this.move(e,(h*i-l*s)*c,(-l*i-h*s)*c,t),this.audio.listener(e.x,e.z,e.yaw),n("Pulse")&&e.cool<=0&&!this.charge&&!this.swap&&this.ammo[this.selected]){this.ammo[this.selected]--,this.shots++,this.p.shots++,e.cool=1/o.rate+Math.max(-t,e.cool);const u=o.spread*(1.05+e.speed*.08-.76*e.focus-.17*e.crouch);this.pulse(e,e.yaw+u*(2*Math.random()-1),e.pitch+u*(2*Math.random()-1),o.power,o.reach)}this.taps.has("Utility")&&!this.utilWait&&!this.orb&&(this.orb={x:e.x,y:e.eye-.1,z:e.z,vx:-l*12,vy:3+Math.sin(e.pitch)*9,vz:-h*12,age:0,type:this.kit.util,live:!1},this.audio.play("utility"),this.utilWait=23)}utility(e){this.utilWait=Math.max(0,this.utilWait-e);const t=this.orb;if(t)if(t.age+=e,t.live){if(t.type===2)for(const n of this.players)n.team===this.me.team&&!n.out&&Math.hypot(t.x-n.x,t.z-n.z)<4.5&&(n.hp=Math.min(100,n.hp+32*e));t.age>=7+t.type&&(this.orb=null)}else{t.vy-=15*e;const n=Math.hypot(t.vx,t.vy,t.vz),i=Li(t.x,t.y,t.z,t.vx/n,t.vy/n,t.vz/n,n*e,.08);t.x+=t.vx*i/n,t.y+=t.vy*i/n,t.z+=t.vz*i/n,(i<n*e||t.age>1.5)&&(t.live=!0,t.age=0,t.y=Math.max(.12,t.y),this.audio.play("utility",t.x,t.z))}}bot(e,t){const n=e.team===this.me.team?1:this.p.settings.difficulty;e.think-=t,e.pathTime-=t,e.wait-=t,e.change-=t;let i=this.players[e.target];if(e.think<=0||i?.out){e.think=.13+Math.random()*.09;let d=1/0,p=-1;for(const v of this.players){if(v.out||v.team===e.team)continue;const m=Math.hypot(e.x-v.x,e.z-v.z)+(this.canSee(e,v)?0:38)+(v.safe?20:0)-(v.id===e.target?2:0);m<d&&(d=m,p=v.id)}p!==e.target&&(e.wait=.47-.105*n+Math.random()*.26,e.pathTime=0),e.target=p,i=this.players[p]}if(!i){this.move(e,0,0,t);return}const s=i.x-e.x,o=i.z-e.z,a=Math.max(.01,Math.hypot(s,o)),c=a<31&&this.canSee(e,i);e.change<=0&&(e.change=.85+Math.random()*1.7,e.strafe=Math.random()<.5?-1:1,!c&&Math.random()<.085&&!e.y&&(e.vy=4.2)),e.crouch=bn(e.crouch,+(c&&e.change>1.65&&a>9),10,t);let l=s,h=o;c||((e.pathTime<=0||Math.hypot(e.dest.x-e.x,e.dest.z-e.z)<.27)&&(e.pathTime=.42+Math.random()*.18,e.dest=Hx(e.x,e.z,i.x,i.z)),l=e.dest.x-e.x,h=e.dest.z-e.z);const u=Math.atan2(-l,-h),f=Math.atan2(Math.sin(u-e.yaw),Math.cos(u-e.yaw));if(e.yaw+=Yt(f,-t*5,t*5),e.pitch=bn(e.pitch,c?Math.atan2(i.eye-.32-e.eye,a):0,9,t),c){if(e.wait<=0&&e.cool<=0&&Math.abs(f)<.11){const v=[.122,.071,.039][n]*(.54+Math.min(1,a/9));this.pulse(e,e.yaw+(Math.random()-.5)*v*2,e.pitch+(Math.random()-.5)*v*1.65,[14,18,21][n],21),e.cool=.19+Math.random()*.135-.034*n}const d=Yt((a-8)*.42,-1.6,2.6),p=e.strafe*(e.crouch>.4?.35:1.42);l=(s*d-o*p)/a,h=(o*d+s*p)/a}else{const d=(3.6+e.id%3*.35)/Math.max(.12,Math.hypot(l,h));l*=d,h*=d;for(const p of this.players)if(p!==e&&!p.out){const v=e.x-p.x,g=e.z-p.z,m=v*v+g*g;m<2.5&&(l+=v/(m+.02)*1.4-g*.65,h+=g/(m+.02)*1.4+v*.65)}}this.move(e,l,h,t)}pulse(e,t,n,i,s){const o=-Math.sin(t)*Math.cos(n),a=Math.sin(n),c=-Math.cos(t)*Math.cos(n),l=e.eye;let h=Li(e.x,l,e.z,o,a,c,68),u;for(const p of this.players){if(p.out||p.team===e.team)continue;const v=p.x-e.x,g=p.z-e.z,m=(v*o+g*c)/(o*o+c*c);if(m<=0||m>h+.12)continue;const T=l+m*a-p.y,M=T>p.eye-p.y-.13?.245:.369;T<0||T>p.eye-p.y+.23||(v-o*m)**2+(g-c*m)**2>M*M||(h=m,u=p)}e.safe=0,e.fire=1,e.seen=1.25,e.id?this.audio.play("pulse",e.x,e.z,e.id):this.audio.play("pulse",void 0,void 0,this.device);const f=e.team===0?8182015:16748622;if(this.flashes.push({x:e.x+o*.62,y:l-.25,z:e.z+c*.62,tx:e.x+o*h,ty:l+a*h,tz:e.z+c*h,color:e.id?f:parseInt(this.spec.color.slice(1),16),age:0,local:!e.id,hit:!!u}),!u||u.safe)return;const d=u;d.hp=Math.max(0,d.hp-i*Yt(s/h,.4,1)),d.hit=3.3,e.id||(this.marker=.16,this.hits++,this.p.hits++,this.audio.play("hit")),d.id||(this.incoming=Math.atan2(e.x-d.x,d.z-e.z)+d.yaw,this.ouch=.64,this.audio.play("ouch")),d.hp||(d.out=2.7,d.outs++,d.streak=0,e.tags++,e.streak++,e.best=Math.max(e.streak,e.best),this.scores[e.team]++,this.feed.unshift({by:e.id,to:d.id,until:this.elapsed+4}),this.feed.length=Math.min(this.feed.length,4),e.id||(this.p.tags++,this.p.streak=Math.max(this.p.streak,e.streak),this.tagMessage=d.name,this.messageTime=1.6,this.audio.play("tag"),fu(this.p,100,this.notify)),d.id||(this.p.outs++,this.lastTagger=e.name,hi(this.p)))}tick(e){if(!this.done){this.elapsed+=e,this.time=Math.max(0,this.time-e),this.p.seconds+=e,this.marker=Math.max(0,this.marker-e),this.messageTime=Math.max(0,this.messageTime-e),this.ouch=Math.max(0,this.ouch-e),this.utility(e);for(let t=this.flashes.length-1;t>=0;t--)(this.flashes[t].age+=e)>.125&&this.flashes.splice(t,1);for(const t of this.players){if(t.out){t.out=Math.max(0,t.out-e),t.out||this.spawn(t,!1);continue}if(t.land=Math.max(0,t.land-e*5),t.safe=Math.max(0,t.safe-e),t.fire=Math.max(0,t.fire-e*8),t.cool-=e,t.seen=Math.max(0,t.seen-e),t.hit=Math.max(0,t.hit-e),t.hit||(t.hp=Math.min(100,t.hp+24*e)),t.id?this.bot(t,e):this.input(t,e),this.scores.includes(this.limit))break}if(this.taps.clear(),!this.time||this.scores.includes(this.limit)){this.done=!0,this.p.matches++;const t=this.scores[this.me.team]>this.scores[1-this.me.team];t&&this.p.wins++,fu(this.p,t?400:250,this.notify),this.audio.play("end")}}}}const Kx=""+new URL("hall-DrM6I9Lx.wav",import.meta.url).href;function Zx(r,e,t){const i=new Float32Array(24e3);let s=0,o=28383+t;const a=()=>((o=Math.imul(1664525,o)+1013904223|0)>>>0)/2147483648-1;function c(h,u,f,d,p,v,g){const m=Math.round(h*24e3),T=Math.round(24e3*u);let M=0,_=0,A=0;for(let E=0;E<T;E++){const P=E/T,I=v+(p-v)*(1-P)**3,x=Math.min(.94,I*5/24e3),y=E/24e3;M+=Math.PI*2*I/24e3,_+=(a()-_)*x,A+=(_-A)*x*.19;const w=Math.sin(M)*(1-g)+(_-A)*g*2.1/Math.sqrt(x),b=Math.min(1,y/f)*(1-P)**2;i[m+E]+=d*b*w}s=Math.max(m+T,s)}switch(e){case"hover":c(0,.042,.002,.08,1900,550,.88);break;case"click":c(0,.064,.001,.22,1200,500,.54),c(.021,.074,.001,.14,2650,194,.91);break;case"pulse":{const h=Math.floor(t/3),u=[740,1340,1560,480,510,1970,807,2470][h]*[1,1.19,.76][t%3],f=[.21,.137,.17,.26,.225,.34,.25,.28][h];c(0,.078,.001,.31,4700,640,.85),c(.002,f,.002,.3,u*.69,130,.92),c(0,f*.93,.004,.33,187,64,.16),c(.035,f,.016,.112,2e3,477,.93);break}case"hit":c(0,.091,.001,.38,3470,1400,.44),c(.02,.065,.002,.25,5900,1400,.97);break;case"tag":c(0,.125,.001,.39,2030,236,.38),c(.045,.28,.002,.28,6100,380,.92),c(.049,.21,.004,.29,155,69,.18);break;case"ouch":c(0,.4,.002,.54,169,47,.39),c(0,.235,.002,.24,640,118,1);break;case"step":c(0,.135,.002,.2,192,85,.63),c(.014,.17,.01,.096,2110,820,1),c(.065,.107,.01,.067,575,160,.98);break;case"jump":c(0,.29,.068,.12,470,1540,1),c(.014,.16,.01,.094,180,78,.78);break;case"land":c(0,.32,.006,.34,163,71,.56),c(.021,.23,.019,.157,2540,462,1);break;case"charge":c(0,.133,.002,.19,2063,413,.8),c(.068,.51,.04,.144,653,260,.996),c(.39,.21,.002,.15,3420,513,.88);break;case"utility":c(0,.39,.021,.31,560,88,.87),c(.066,.56,.009,.24,2640,238,.79);break;case"end":c(0,.96,.04,.49,111,33,.49),c(0,.71,.003,.24,4200,296,.97);break;case"rank":c(0,.42,.051,.27,418,3430,.98),c(.16,.43,.003,.26,2167,813,.59),c(.16,.33,.008,.25,117,59,.28);break}const l=r.createBuffer(1,s,24e3);return l.copyToChannel(i.subarray(0,s),0),l}class Jx{ctx;master;room;wash;clips=new Map;active=!1;level=.75;atmosphere=.65;gate;open=-1;voices=0;lastHover=-1;start(){if(!(typeof AudioContext>"u")){if(!this.ctx){let e;try{e=new AudioContext({latencyHint:"interactive"})}catch{return}this.ctx=e;const t=this.master=e.createGain(),n=this.room=e.createGain(),i=this.wash=e.createGain();t.gain.value=this.level;const s=e.createDynamicsCompressor();s.threshold.value=-10,s.ratio.value=7,s.attack.value=.002,s.release.value=.14,t.connect(s).connect(e.destination),i.gain.value=this.atmosphere*(this.active?.49:.29);const o=this.gate=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1100,o.Q.value=.35,i.connect(o).connect(t),n.connect(t);for(const a of[-1,1]){const c=e.createDelay(.18),l=e.createBiquadFilter(),h=e.createGain(),u=e.createStereoPanner();c.delayTime.value=a<0?.049:.097,l.frequency.value=2639,h.gain.value=a<0?.22:.145,u.pan.value=.66*a,n.connect(c).connect(l).connect(h).connect(u).connect(t)}fetch(Kx).then(a=>a.arrayBuffer()).then(a=>e.decodeAudioData(a)).then(a=>{const c=e.createBufferSource();c.buffer=a,c.loop=!0,c.connect(i),c.start()}).catch(()=>{})}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}volume(e){this.level=Math.min(1,Math.max(0,e)),this.ctx&&this.master.gain.setTargetAtTime(this.level,this.ctx.currentTime,.02)}ambience(e){this.atmosphere=e,this.match(this.active)}match(e){this.active=e,this.open=-1,this.ctx&&this.wash.gain.setTargetAtTime(this.atmosphere*(e?.49:.29),this.ctx.currentTime,.36)}listener(e,t,n){if(!this.ctx)return;const i=Math.max(0,Math.min(1,(Math.abs(e)-10)/8,1-Math.max(0,Math.abs(t)-4)/5));this.gate&&Math.abs(i-this.open)>.035&&(this.open=i,this.gate.frequency.setTargetAtTime(1100+i*5100,this.ctx.currentTime,.15),this.wash.gain.setTargetAtTime(this.atmosphere*(.49+i*.33),this.ctx.currentTime,.23));const s=this.ctx.listener;s.positionX?(s.positionX.value=e,s.positionZ.value=t,s.forwardX.value=-Math.sin(n),s.forwardZ.value=-Math.cos(n)):(s.setPosition(e,0,t),s.setOrientation(-Math.sin(n),0,-Math.cos(n),0,1,0))}play(e,t,n,i=0){const s=this.ctx;if(!s||this.level<=0||this.voices>=32)return;const o=t!==void 0&&n!==void 0;if(o&&this.voices>=24)return;if(e==="hover"){if(s.currentTime-this.lastHover<.046)return;this.lastHover=s.currentTime}const a=e==="pulse"?Math.min(23,Math.max(0,i|0)):0,c=e+a;let l=this.clips.get(c);l||(l=Zx(s,e,a),this.clips.set(c,l));const h=s.createBufferSource();h.buffer=l;const u=e==="step"?165:e==="pulse"?54:12;h.detune.value=(Math.random()-.5)*u;let f;o?(f=s.createPanner(),f.panningModel="equalpower",f.distanceModel="inverse",f.refDistance=2.5,f.rolloffFactor=.88,f.setPosition(t,0,n),h.connect(f).connect(this.room)):h.connect(e==="pulse"||e==="utility"||e==="land"?this.room:this.master),this.voices++,h.onended=()=>{this.voices--,h.disconnect(),f?.disconnect()},h.start()}}const $x={play:"M6 3L20 12L6 21Z",kit:"M3 8H21V20H3ZM8 8V4H16V8M3 13H21M8 11V15M16 11V15",rank:"M2 6L12 11L22 6M2 11L12 16L22 11M2 16L12 21L22 16M12 2L14 5L12 7L10 5Z",stats:"M3 20V13H7V20ZM10 20V4H14V20ZM17 20V9H21V20Z",settings:"M2 6H6M10 6H22M6 4H10V8H6ZM2 12H14M18 12H22M14 10H18V14H14ZM2 18H8M12 18H22M8 16H12V20H8Z",arrow:"M3 12H20M14 5L21 12L14 19",back:"M21 12H4M10 5L3 12L10 19",full:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",sound:"M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",mute:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9",map:"M12 22Q4 14 4 9A8 8 0 0 1 20 9Q20 14 12 22ZM9 9A3 3 0 1 0 15 9A3 3 0 1 0 9 9",lock:"M5 11H19V21H5ZM8 11V8A4 4 0 0 1 16 8V11M12 14V18",shield:"M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 11L11 14L17 8",close:"M4 4L20 20M20 4L4 20",mark:"M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22",refresh:"M20 9A8.5 8.5 0 1 0 20 16M20 3V9H14",check:"M3 12L9 18L21 5",turn:"M3 12C3 5 21 5 21 12S3 19 3 12M3 7V12H8",pause:"M6 3H9V21H6ZM15 3H18V21H15Z"},Di=r=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" stroke-width="1.8" stroke-linejoin="round"><path d="'+$x[r]+'"/></svg>',Qx='<svg class="logo" viewBox="0 0 42 31" fill="currentColor" aria-hidden="true"><path d="M14 0H42L38 8H10ZM9 11H35L31 19H5ZM4 22H26L22 30H0Z"/></svg>',ey=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) Barlow-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.


Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.


Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLight.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Light.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-LightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Regular.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Italic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Medium.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-MediumItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Bold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-BoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.


The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


Photographic materials by Poly Haven (CC0)
https://polyhaven.com/a/concrete_floor_worn_001
https://polyhaven.com/a/concrete_wall_007
https://polyhaven.com/a/weathered_brown_planks
https://polyhaven.com/a/rusty_metal_04`,ty={home:"Main menu",play:"Play",kits:"Loadouts",progress:"Progression",stats:"Statistics",options:"Settings",pause:"Paused",result:"Match summary",game:"",licenses:"Licenses"},Pt=(r,e,t="",n="")=>'<button class="'+n+'" data-action="'+r+'">'+(t?Di(t):"")+"<span>"+e+"</span></button>",In=(r,e,t,n=!1)=>Pt(r,e+Di("arrow"),t,"menurow "+(n?"primary":"")),Ct=(r,e,t)=>'<div class="segments">'+r.map((n,i)=>Pt(t+"-"+i,n,"",e===i?"active":"")).join("")+"</div>",Ia=r=>'<div class="bar"><i style="width:'+Math.min(100,100*r)+'%"></i></div>',un=r=>'<div class="small">'+r+"</div>",hn=(r,e)=>'<div class="stat">'+un(r)+"<strong>"+e+"</strong></div>",qn=r=>"<h2>"+r+"</h2>",en=(r,e)=>'<div class="group">'+un(r)+e+"</div>",La=r=>'<div class="actions">'+r.join("")+"</div>",Da=(r,e)=>(e?Math.round(100*r/e):0)+"%",ny=r=>r.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Af(r){return'<div class="tables">'+[r.me.team,1-r.me.team].map(e=>{const t=r.players.filter(n=>n.team===e).sort((n,i)=>i.tags-n.tags||n.outs-i.outs);return'<div class="team t'+e+'"><h3>'+_l[e]+" <b>"+r.scores[e]+'</b></h3><div class="tr"><span>Player</span><span>Tags</span><span>Outs</span><span>Best</span></div>'+t.map(n=>'<div class="tr '+(n.id?"":"you")+'"><span>'+n.name+"</span><b>"+n.tags+"</b><b>"+n.outs+"</b><b>"+n.best+"</b></div>").join("")+"</div>"}).join("")+"</div>"}class iy{constructor(e){this.p=e}p;page="home";bind=null;tab=0;focusSlot=0;inspect=0;target=document.querySelector("#ui");match=null;show(e=this.page){this.page=e;const t=this.p,n=t.settings,i=nr(t.xp),s=t.kits[t.slot],o=this.match;if(document.body.dataset.page=e,e==="game"){this.target.innerHTML="";return}const a="<header><div>"+Qx+"<em></em>"+ty[e]+'</div><div class="profile">'+Di("rank")+"<div>"+Nc[i-1]+" &nbsp; <b>LV "+Ii(i)+"</b>"+Ia(i===12?1:t.xp%650/650)+"</div></div></header>",c="<footer><div>"+(e==="home"?Pt("full","Fullscreen","full")+Pt("sound",n.volume?"Sound on":"Sound off",n.volume?"sound":"mute"):Pt("back","Back","back")+"<kbd>Esc</kbd>")+'</div><div class="status"><i></i>'+(Ro?"Local profile":"Progress won’t save")+"</div></footer>";let l="";if(e==="home")l='<main class="home"><h1>SHIFT<span>LINE</span></h1><div class="subtitle"><i></i>4 V 4 &nbsp; / &nbsp; TEAM TAG</div><nav>'+In("play","Play","play",!0)+In("kits","Loadouts","kit")+In("progress","Progression","rank")+In("stats","Statistics","stats")+In("options","Settings","settings")+'</nav></main><aside class="location">'+Di("map")+"<div>"+un("South Quay &nbsp;·&nbsp; 2004")+"Transfer Hall 08</div></aside>";else if(e==="play")l='<main class="side">'+un("Transfer Hall 08 &nbsp; / &nbsp; 4 v 4")+qn("Team tag")+"<p>Tag rivals to score for your team. First to "+(n.duration===60?12:n.duration===180?30:50)+" wins, or lead when time runs out.</p>"+en("Your team",Ct(_l,n.team,"team"))+en("Bot difficulty",Ct(["Rookie","Regular","Veteran"],n.difficulty,"difficulty"))+en("Time limit",Ct(["1 min","3 min","5 min"],[60,180,300].indexOf(n.duration),"duration"))+en("Loadout",Ct(t.kits.map(h=>Ut[h.primary].name),t.slot,"slot"))+In("start","Start match","play",!0)+'</main><aside class="tip">'+un("Controls")+["Forward","Sprint","Jump","Crouch","Pulse","Focus","Swap","Utility","Recharge","Scoreboard"].map(h=>"<div><kbd>"+(h==="Forward"?[n.keys.Forward,n.keys.Left,n.keys.Back,n.keys.Right].map(ir).join(" "):ir(n.keys[h]))+"</kbd>"+(h==="Forward"?"Move":h)+"</div>").join("")+"</aside>";else if(e==="kits"){const h=Ut[this.inspect],u=[s.primary,s.backup][this.focusSlot],f=Ut.map((d,p)=>({g:d,i:p})).filter(d=>d.g.category===h.category);l='<main class="side kits">'+qn("Loadouts")+en("Active kit",Ct(["Kit 01","Kit 02","Kit 03"],t.slot,"slot"))+en("Device slot",Ct([Ut[s.primary].name,Ut[s.backup].name],this.focusSlot,"focus"))+'<div class="categories">'+Ut.filter((d,p)=>p%3===0).map((d,p)=>Pt("category-"+p,d.category,"",h.category===d.category?"active":"")).join("")+'</div><div class="devices">'+f.map(({i:d,g:p})=>Pt("inspect-"+d,p.name+"<small>"+(p.level>i?Di("lock")+" LV "+p.level:d===u?"Equipped":"")+"</small>","",d===this.inspect?"current":"")).join("")+"</div>"+en("Throwable utility",Ct(xr.map(d=>d.name),s.util,"util"))+"<p>"+xr[s.util].help+'</p></main><aside class="itemname">'+un(h.category+" &nbsp; / &nbsp; "+Ii(this.inspect+1))+qn(h.name)+'</aside><div class="turn">'+Pt("rotate","Rotate","turn")+'</div><aside class="info"><div class="metrics">'+[["Power",h.power/100],["Rate",h.rate/17],["Reach",h.reach/56],["Charge",h.capacity/80]].map(([d,p])=>"<div>"+un(String(d))+Ia(+p)+"</div>").join("")+"</div>"+(h.level>i?Pt("locked","Unlocks at level "+h.level,"lock","locked"):u===this.inspect?Pt("locked","Equipped","check","equipped"):Pt("equip","Equip device","check","primary"))+"</aside>"}else if(e==="options"){const h=(u,f,d,p)=>"<label>"+f+'<input type="range" min="'+d+'" max="'+p+'" value="'+n[u]+'" data-setting="'+u+'"><output>'+n[u]+"</output></label>";l='<main class="panel options">'+qn("Settings")+Ct(["General","Controls","Display","Sound & motion"],this.tab,"tab")+(this.tab===0?en("Graphics quality",Ct(["Low","Medium","High","Ultra"],n.quality,"quality"))+h("fov","Field of view",65,105)+h("sensitivity","Mouse sensitivity",5,100)+h("volume","Volume",0,100)+'<div class="toggle">Adaptive resolution'+Ct(["Off","On"],+n.adapt,"adapt")+'</div><div class="toggle">Frame counter'+Ct(["Off","On"],+n.showFPS,"fps")+"</div>"+La([Pt("licenses","Licenses"),Pt("reset","Reset settings","refresh")]):this.tab===2?h("resolution","Render scale (%)",60,120)+en("Shadow detail",Ct(["Auto","Low","Medium","High","Ultra"],n.shadows,"shadows"))+en("Scene detail",Ct(["Auto","Low","Medium","High","Ultra"],n.detail,"detail"))+en("Texture filtering",Ct(["Auto","1×","2×","4×","8×"],n.filtering,"filtering"))+en("Frame limit",Ct(["Display","30","60","120"],n.cap,"cap"))+'<div class="toggle">Sun shafts & dust'+Ct(["Off","On"],+n.atmosphere,"atmosphere")+'</div><div class="toggle">Studio reflections'+Ct(["Off","On"],+n.reflection,"reflection")+"</div>":this.tab===3?h("volume","Master volume",0,100)+h("ambient","Hall ambience",0,100)+h("motion","Camera motion",0,100)+"<p>Lower camera motion to reduce sway, landing bounce and sprint zoom. Turning stays direct.</p>":"<p>"+(this.bind?"Press a key or mouse button for "+this.bind+". Esc cancels.":"Select an action to rebind its key or mouse button.")+'</p><div class="keygrid">'+Object.keys(n.keys).map(u=>Pt("bind-"+u,u+"<kbd>"+(this.bind===u?"…":ir(n.keys[u]))+"</kbd>","",this.bind===u?"active":"")).join("")+"</div>"+La([Pt("resetkeys","Reset controls","refresh")]))+"</main>"}else if(e==="progress"){const h=Ut.filter(u=>u.level===i+1).map(u=>u.name);l='<main class="panel">'+un("Level "+Ii(i)+" / 12")+qn(Nc[i-1])+'<div class="spread"><b>'+t.xp.toLocaleString()+" XP</b>"+un(i===12?"Maximum rank":650-t.xp%650+" XP to next rank")+"</div>"+Ia(i===12?1:t.xp%650/650)+"<p>"+(h.length?"Next unlocks &nbsp; "+h.join(" · "):"All devices unlocked")+"</p>"+en("Challenges &nbsp; / &nbsp; 200 XP each",Tf.map(([u,f,d,p],v)=>'<div class="challenge '+(t.rewards.includes(v)?"completed":"")+'"><b>'+u+"</b><span>"+f+"</span><strong>"+Math.min(d,p(t))+" / "+d+"</strong></div>").join(""))+"</main>"}else if(e==="stats")l='<main class="panel">'+un("Local profile")+qn("Career record")+'<div class="grid">'+hn("Matches",t.matches)+hn("Wins",t.wins)+hn("Win rate",Da(t.wins,t.matches))+hn("Tags",t.tags)+hn("Outs",t.outs)+hn("Best streak",t.streak)+hn("Accuracy",Da(t.hits,t.shots))+hn("Time played",mo(t.seconds))+hn("Total XP",t.xp)+"</div></main>";else if(e==="pause")l='<main class="side">'+un("Team tag &nbsp; / &nbsp; "+mo(o.time))+qn("Paused")+In("resume","Resume","play",!0)+In("options","Settings","settings")+In("start","Restart match","refresh")+In("leave","Leave match","back")+"</main>";else if(e==="result"&&o){const h=o.scores[o.me.team]-o.scores[1-o.me.team];l='<main class="panel result">'+un("Transfer Hall 08 &nbsp; / &nbsp; "+mo(o.elapsed))+qn(h===0?"Draw":h>0?"Victory":"Defeat")+Af(o)+'<div class="grid">'+hn("Accuracy",Da(o.hits,o.shots))+hn("Best streak",o.me.best)+hn("XP earned","+"+(t.xp-o.initXP))+"</div>"+La([Pt("leave","Main menu","back"),Pt("start","Play again","refresh","primary")])+"</main>"}else e==="licenses"&&(l='<main class="panel">'+qn("Licenses")+"<pre>"+ny(ey)+"</pre></main>");this.target.innerHTML='<div class="shade"></div>'+a+l+c}}const zt=r=>document.getElementById(r);function Mn(r,e){const t=zt(r);t.textContent!==e&&(t.textContent=e)}class sy{root=zt("hud");map;next=0;log="";nextStats=0;constructor(){this.root.innerHTML=`<div id="shadow"></div><div id="impact"><div></div></div>
      <div class="matchtime"><div class="seal">${Di("rank")}</div><div class="time"><strong id="timer"></strong><small id="goal"></small></div><div id="blue"></div><div id="red"></div></div>
      <div class="radar"><canvas id="radar" width="260" height="260"></canvas><div>Transfer Hall 08</div></div>
      <div id="feed"></div><div id="labels">${Array.from({length:7},(e,t)=>'<div id="player'+(t+1)+'"></div>').join("")}</div>
      <div id="cross"><i></i><i></i><i></i><i></i><b></b></div>
      <div id="mark">×</div><div id="tag"></div>
      <div id="hint"></div>
      <div class="vitals">${Di("shield")}<div><div id="vitalText"></div><div class="bar"><i></i></div></div></div>
      <div class="device"><div id="util"></div><div><div id="device"></div><div id="ammo"></div></div></div>
      <div id="out"></div><div id="board" hidden></div><div id="perf"></div>`,this.map=zt("radar").getContext("2d")}radar(e){const t=e.me,n=this.map;n.clearRect(0,0,260,260),n.save(),n.translate(130,130),n.rotate(t.yaw),n.scale(7.25,7.25),n.translate(-t.x,-t.z),n.fillStyle="#81998782",n.fillRect(-18,-26,36,52),n.strokeStyle="#b0c7b939",n.lineWidth=.083;for(let s=-18;s<18;s+=4)for(let o=-26;o<26;o+=4)n.strokeRect(s,o,4,4);n.strokeStyle="#deeed8b8",n.lineWidth=.26,n.strokeRect(-18,-26,36,52),n.fillStyle="#1b2528d4";for(const s of ff)n.fillRect(s.x-s.w/2,s.z-s.d/2,s.w,s.d),n.strokeRect(s.x-s.w/2,s.z-s.d/2,s.w,s.d);for(const s of e.players)!s.id||s.out||s.team!==t.team&&!e.echo&&!s.seen||(s.team===t.team?(n.save(),n.translate(s.x,s.z),n.rotate(-s.yaw),n.fillStyle="#b3dae3",n.strokeStyle="#243828",n.beginPath(),n.moveTo(0,-1.1),n.lineTo(.73,.7),n.lineTo(0,.43),n.lineTo(-.73,.7),n.closePath(),n.fill(),n.stroke(),n.restore()):(n.fillStyle="#ff8136",n.beginPath(),n.arc(s.x,s.z,.75,0,Math.PI*2),n.fill()));n.restore(),n.fillStyle="#fff9d9",n.beginPath(),n.moveTo(130,116),n.lineTo(140,139),n.lineTo(130,135),n.lineTo(120,139),n.fill();const i=n.createLinearGradient(0,130,0,15);i.addColorStop(0,"#ffffdf65"),i.addColorStop(1,"#ffffdf00"),n.fillStyle=i,n.beginPath(),n.moveTo(130,120),n.lineTo(21,10),n.lineTo(239,10),n.fill()}update(e,t,n){const i=e.me,s=e.p.settings,o=e.keys.has("Scoreboard");if(this.root.hidden=!1,zt("board").hidden=!o,this.next<=e.elapsed||this.next>e.elapsed+.2){this.next=e.elapsed+.075,this.radar(e),Mn("timer",mo(e.time)),Mn("goal","First to "+e.limit);for(const h of[0,1]){const u=zt(h?"red":"blue"),f="<span>"+_l[h]+"</span><b>"+Ii(e.scores[h])+'</b><i style="width:'+Math.max(.26,e.scores[h]/e.limit*6.5)+'rem"></i>';u.innerHTML!==f&&(u.innerHTML=f)}o&&(zt("board").innerHTML=Af(e));const l=e.feed.filter(h=>h.until>e.elapsed).map(h=>'<div><span class="t'+e.players[h.by].team+'">'+e.players[h.by].name+'</span> › <span class="t'+e.players[h.to].team+'">'+e.players[h.to].name+"</span></div>").join("");if(this.log!==l&&(this.log=l,zt("feed").innerHTML=l),Mn("util",ir(s.keys.Utility)+"  /  "+xr[e.kit.util].name+"   "+(e.utilWait?Math.ceil(e.utilWait)+"s":"READY")),!s.showFPS)Mn("perf","");else if(e.elapsed>=this.nextStats||this.nextStats>e.elapsed+.55){this.nextStats=e.elapsed+.5;const h=t.profile.summary(),u=h.lowFPS===null?"":"  ·  1% LOW "+Math.round(h.lowFPS);Mn("perf",Math.round(h.avgFPS)+" FPS"+u+"  ·  "+Math.round(t.scale*100)+"%")}}for(let l=1;l<e.players.length;l++){const h=e.players[l],u=zt("player"+l),f=t.motion.current[l],d=t.pos.set(f.x,f.eye+.43,f.z).project(t.camera),p=Math.hypot(h.x-i.x,h.z-i.z),v=h.team===i.team,g=!h.out&&d.z<1&&d.z>0&&Math.abs(d.x)<1&&Math.abs(d.y)<1&&(v||p<23||e.echo)&&Li(i.x,i.eye,i.z,(h.x-i.x)/p,(h.eye-i.eye)/p,(h.z-i.z)/p,p)>=p-.15;u.hidden=!g,g&&(u.style.left=50+d.x*50+"%",u.style.top=50-d.y*50+"%",u.className=v?"ally":"rival",Mn(u.id,v?h.name:"◆"))}zt("impact").style.opacity=String(e.ouch),zt("impact").firstElementChild.style.transform="rotate("+e.incoming+"rad)",zt("cross").hidden=!!i.out||!!e.charge,zt("cross").style.setProperty("--gap",4+(1-i.focus)*(4+i.speed*1.1+i.fire*4)+"px"),zt("mark").style.opacity=String(e.marker*9),Mn("tag",e.messageTime?"+100 XP   /   "+e.tagMessage.toUpperCase()+" TAGGED":""),Mn("hint",i.out?"":e.charge?"RECHARGING  "+Math.ceil(e.charge*10)/10+"s":n?e.ammo[e.selected]<e.spec.capacity*.2?ir(s.keys.Recharge)+"   RECHARGE":i.safe?"SPAWN SHIELD":"":"Click to capture mouse  /  Arrow keys to look"),Mn("out",i.out?"Tagged by "+e.lastTagger+"   /   Returning in "+Math.ceil(i.out):""),Mn("vitalText","SHIELD   "+Math.ceil(i.hp));const a=this.root.querySelector(".bar i");a.style.width=i.hp+"%",a.style.background=i.hp<35?"#ff975b":"var(--accent)",Mn("device",e.spec.name);const c=Ii(e.ammo[e.selected])+"<small> / "+Ii(e.spec.capacity)+"</small>";zt("ammo").innerHTML!==c&&(zt("ammo").innerHTML=c)}}async function oy(){const r=kx(),e=r.settings,t=new iy(r),n=new Jx,i=new sy;n.volume(e.volume*.01),n.ambience(e.ambient*.01),await Tr("BUILDING THE WAREHOUSE",41),await document.fonts.load('700 48px "Barlow Condensed"').catch(()=>[]);const s=new Xx(r);await Tr("LOADING FREIGHT & SURFACES",58),await s.ready,await Tr("PREPARING TEAMS & MATERIALS",78),await s.prepare(),await Tr("OPENING TRANSFER HALL",94),s.menu(.016),await document.fonts.ready;let o=performance.now(),a=0,c=0,l=0,h=!1;const u=new Set;let f=0;const d=[];function p(b){const S=document.getElementById("notice");if(S.textContent){d.push(b);return}b&&(S.textContent=b,n.play("rank"),clearTimeout(f),f=window.setTimeout(()=>{S.textContent="",p(d.shift()||"")},2450))}let v=!0;const g=()=>document.pointerLockElement===s.canvas;function m(){if(!g())try{s.canvas.requestPointerLock?.()?.catch(()=>{})}catch{}}function T(b){t.bind=null,t.match?.clear(),u.clear(),b!=="game"&&(g()&&document.exitPointerLock(),h=!1,i.root.hidden=!0),b==="home"&&(t.match=null,s.adapt!==1&&s.quality()),b==="kits"&&(t.focusSlot=0,t.inspect=r.kits[r.slot].primary),b==="options"&&(t.tab=0),b==="play"&&s.prepareKit(),t.show(b),l=0,n.match(b==="game"),hi(r)}function M(b=!1){b&&(t.match=new Yx(r,n,p)),T("game"),m(),b?s.newGame(t.match):s.motion.remember(t.match),c=0,o=performance.now(),a=o}function _(){if(t.bind){t.bind=null,t.show();return}t.page==="game"?T("pause"):t.page==="pause"?M():t.page==="licenses"?T("options"):t.page==="options"&&t.match?T("pause"):t.page!=="home"&&T("home")}const A=Object.keys(Ao),E=b=>A.find(S=>e.keys[S]===b);function P(b){if(!t.bind)return;if(["KeyP","Escape","MetaLeft","MetaRight","F5","F11","F12"].includes(b)){p("Reserved control");return}const S=E(b);S&&(e.keys[S]=e.keys[t.bind]),e.keys[t.bind]=b,t.bind=null,t.show(),hi(r)}function I(b){const[S,N]=b.split("-"),H=Number(N),z=r.kits[r.slot];switch(n.start(),n.play("click"),S){case"back":return _();case"leave":return T("home");case"resume":return M();case"start":return M(!0);case"play":case"kits":case"progress":case"options":case"stats":case"licenses":return T(S);case"team":e.team=H;break;case"duration":e.duration=[60,180,300][H];break;case"difficulty":e.difficulty=H;break;case"quality":e.quality=H,s.quality();break;case"adapt":e.adapt=!!H,s.quality();break;case"shadows":case"filtering":case"detail":case"cap":e[S]=H,s.quality();break;case"atmosphere":case"reflection":e[S]=!!H,s.quality();break;case"fps":e.showFPS=!!H;break;case"tab":t.tab=H;break;case"reset":{const $=bf().settings;Object.assign(e,$,{keys:e.keys,duration:e.duration,team:e.team,difficulty:e.difficulty}),n.ambience(.01*e.ambient),n.volume(.01*e.volume),s.quality();break}case"resetkeys":e.keys={...Ao};break;case"bind":t.bind=N;break;case"slot":r.slot=H,t.page==="play"&&s.prepareKit(),t.focusSlot=0,t.inspect=r.kits[H].primary;break;case"focus":t.focusSlot=H,t.inspect=H===0?z.primary:z.backup;break;case"category":t.inspect=H*3;break;case"inspect":t.inspect=H;break;case"rotate":s.rot+=Math.PI;return;case"util":z.util=H;break;case"equip":if(Ut[t.inspect].level<=nr(r.xp)){const $=t.focusSlot?"backup":"primary",V=t.focusSlot?"primary":"backup";z[V]===t.inspect&&(z[V]=z[$]),z[$]=t.inspect}break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>p("Fullscreen unavailable")):p("Fullscreen unavailable");return;case"sound":e.volume=e.volume?0:60,n.volume(e.volume*.01);break;default:return}t.show(),hi(r),l=0}t.target.addEventListener("click",b=>{const S=b.target.closest("button");S?.dataset.action&&!t.bind&&I(S.dataset.action)}),t.target.addEventListener("mouseover",b=>{const S=b.target.closest("button");S&&!S.contains(b.relatedTarget)&&n.play("hover")}),t.target.addEventListener("input",b=>{const S=b.target,N=S.dataset.setting;N&&(e[N]=Number(S.value),S.nextElementSibling.textContent=S.value,N==="resolution"&&s.resize(),N==="ambient"&&n.ambience(e.ambient*.01),n.start(),n.volume(e.volume*.01),hi(r))}),document.addEventListener("pointerlockchange",()=>{g()?(h=!0,v=!0):h&&t.page==="game"&&T("pause")}),addEventListener("contextmenu",b=>b.preventDefault()),addEventListener("mousedown",b=>{if(t.bind){b.preventDefault(),P("Mouse"+b.button);return}if(t.page!=="game")return;b.preventDefault(),!g()&&b.button===0&&m();const S=E("Mouse"+b.button);S&&t.match.press(S)}),addEventListener("mouseup",b=>{const S=E("Mouse"+b.button);S&&t.match?.keys.delete(S)}),addEventListener("mousemove",b=>{if(t.page!=="game")return;const S=b.movementX,N=b.movementY;if(!(!S&&!N)){if(g()){if(!h||v&&(v=!1,(Math.hypot(S+b.clientX,N+b.clientY)<2||Math.hypot(S+b.screenX,N+b.screenY)<2)&&Math.hypot(S,N)>64))return}else if(!b.buttons)return;t.match.look(S,N)}}),addEventListener("keydown",b=>{if(b.code==="Escape"){b.preventDefault(),b.repeat||_();return}if(t.bind){b.preventDefault(),b.repeat||P(b.code);return}if(t.page!=="game")return;if(b.code==="KeyP"){b.repeat||T("pause");return}const S=E(b.code);S?(b.preventDefault(),t.match.press(S)):b.code.startsWith("Arrow")&&(b.preventDefault(),u.add(b.code))}),addEventListener("keyup",b=>{const S=E(b.code);S&&t.match?.keys.delete(S),u.delete(b.code)}),addEventListener("blur",()=>{t.page==="game"&&T("pause")}),addEventListener("pagehide",()=>hi(r)),s.canvas.addEventListener("webglcontextlost",b=>{b.preventDefault(),hi(r),p("Graphics interrupted. Refresh to restart.")}),Object.defineProperty(window,"shiftline",{value:()=>{const b=t.match;if(!b)return null;const S=b.me;return{x:S.x,y:S.y,z:S.z,yaw:S.yaw,pitch:S.pitch,crouch:S.crouch,focus:S.focus,device:b.device,ammo:b.ammo[b.selected],hp:S.hp,score:[...b.scores],elapsed:b.elapsed,time:b.time,fps:s.fps,performance:s.profile.summary(),resources:{...s.renderer.info.memory},depotReady:!!s.world.userData.updateDepot,draws:s.renderer.info.render.calls,triangles:s.renderer.info.render.triangles,scale:s.scale,locked:g(),utility:!!b.orb,charge:b.charge,paused:t.page!=="game",materialsReady:s.materialsReady,bots:b.players.slice(1).map(N=>({x:N.x,z:N.z,tags:N.tags}))}}});const y=1/90;function w(b){if(t.page==="game"&&e.cap){const H=1e3/[0,30,60,120][e.cap];if(b<a-.7){requestAnimationFrame(w);return}a=b-a>H?b+H:a+H}const S=Math.max(0,(b-o)*.001);o=b;const N=t.match;if(t.page==="game"&&N){for(s.profile.begin(S,e.showFPS),s.sampleFrame(S),c+=Math.min(S,.25);c>=y&&!N.done;){const H=+u.has("ArrowRight")-+u.has("ArrowLeft"),z=+u.has("ArrowDown")-+u.has("ArrowUp");(H||z)&&N.look(H*850*y,z*690*y),s.motion.remember(N),N.tick(y),c-=y}N.done?T("result"):(s.play(N,Math.min(.1,S),c/y),i.update(N,s,g())),s.profile.end()}else t.page!=="home"&&(!l||s.cacheDirty||(t.page==="play"||t.page==="kits")&&b-l>=1e3/30-.5)&&(s.menu(Math.min(.066,(b-l)*.001),t.page==="kits"?t.inspect:-1),l=b);requestAnimationFrame(w)}T("home"),requestAnimationFrame(w)}export{oy as boot};
